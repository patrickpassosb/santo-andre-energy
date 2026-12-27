#!/usr/bin/env python3
"""
Pre-registered, strictly causal training (2024-01-20..2025-12-31) and single-shot unseen
holdout evaluation (2026-01-01..2026-10-31) for Santo André Power Outage Early Warning
(Tokens4Humanity Discussion #1).

Anti-leakage guarantees enforced in code and verified by tests/test_pipeline.py:
  1. Target threshold T_MED (IEEE Std 1366 2.5-beta) is computed strictly on 2020-2025 (<= 2025).
  2. Every predictor feature at lead L in {1, 2} days comes strictly from:
       - Open-Meteo Previous Runs _previous_day{L} (GFS + ICON)
       - Observed ERA5 soil moisture / prior rainfall strictly lagged <= D - L
       - Calendar day-of-year (sin/cos)
     ZERO day0 forecasts, ZERO same-day ERA5, ZERO lagged ANEEL outage counts!
  3. All hyperparameters, calibration maps (Platt scaling), and alert cutoffs (High ~10/yr,
     Watch ~25/yr) are locked strictly via blocked temporal CV inside 2024-2025 before
     scoring the unseen 2026 holdout period once.
"""
from __future__ import annotations

import json
import math
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import numpy as np
import pandas as pd
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.linear_model import LogisticRegression, Ridge
from sklearn.metrics import average_precision_score, brier_score_loss, roc_auc_score
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

from src.config import (
    DATA_PROC,
    IEEE_BETA_MULT,
    IEEE_CALIB_END,
    IEEE_CALIB_START,
    PLAIN_CHI_THRESHOLD,
    RESULTS_DIR,
    TEST_END,
    TEST_START,
    TRAIN_END,
    TRAIN_START,
)


def feature_columns_for_lead(lead: int) -> list[str]:
    """Return the exact causal feature column list for lead L in {1, 2} days."""
    assert lead in (1, 2), f"Unsupported lead: {lead}"
    tag = f"day{lead}"
    lag = f"lag{lead}"
    return [
        f"gfs_{tag}_gust_max",
        f"icon_{tag}_gust_max",
        f"ens_{tag}_gust_max",
        f"ens_{tag}_gust_spread",
        f"gfs_{tag}_gust_h45",
        f"gfs_{tag}_precip_sum",
        f"icon_{tag}_precip_sum",
        f"ens_{tag}_precip_1h_max",
        f"gfs_{tag}_cape_max",
        f"gfs_{tag}_temp_max",
        f"era5_soil_0_7_{lag}",
        f"era5_soil_7_28_{lag}",
        f"era5_rain_3d_{lag}",
        f"era5_rain_7d_{lag}",
        f"gust_x_soil_{tag}",
        "sin_doy",
        "cos_doy",
    ]


def build_modeling_table() -> tuple[pd.DataFrame, dict]:
    """Join daily outages, archived pre-event forecasts, and lagged ERA5 cleanly."""
    outages = pd.read_parquet(DATA_PROC / "santo_andre_daily_outages.parquet")
    fc = pd.read_parquet(DATA_PROC / "weather_forecasts_daily.parquet")
    era5 = pd.read_parquet(DATA_PROC / "weather_era5_daily.parquet")

    # 1. Pre-register IEEE 1366 2.5-beta T_MED strictly on 2020-2025 (ZERO 2026 rows!)
    calib_df = outages[(outages["date"] >= IEEE_CALIB_START) & (outages["date"] <= IEEE_CALIB_END)].copy()
    thresholds: dict[str, dict] = {}
    for lens in ("core5", "excl1", "all10"):
        s = calib_df[f"{lens}_saidi_min"]
        pos = s[s > 0]
        alpha = float(np.log(pos).mean())
        beta = float(np.log(pos).std(ddof=1))
        t_med = float(np.exp(alpha + IEEE_BETA_MULT * beta))
        thresholds[lens] = {
            "calib_window": f"{IEEE_CALIB_START}..{IEEE_CALIB_END}",
            "n_positive_days": int(len(pos)),
            "alpha_ln_saidi": round(alpha, 6),
            "beta_ln_saidi": round(beta, 6),
            "t_med_saidi_min": round(t_med, 4),
            "median_daily_saidi_min": round(float(s.median()), 4),
            "p95_daily_saidi_min": round(float(s.quantile(0.95)), 4),
            "med_days_in_calib": int((s > t_med).sum()),
        }
    # For exact 2026 IBGE municipal ground truth, apply the exact same pre-registered core5 T_MED
    # (never fit a threshold on 2026!)
    thresholds["ibge26"] = {
        "calib_window": "frozen from core5 2020-2025 T_MED (zero 2026 calibration)",
        "t_med_saidi_min": thresholds["core5"]["t_med_saidi_min"],
    }

    # Monthly seasonal climatology strictly on 2020-2025 (for Baseline 1)
    calib_df["month"] = pd.to_datetime(calib_df["date"]).dt.month
    calib_df["is_med_core5"] = (calib_df["core5_saidi_min"] > thresholds["core5"]["t_med_saidi_min"]).astype(int)
    calib_df["is_elev_core5"] = (calib_df["core5_chi_total"] >= PLAIN_CHI_THRESHOLD).astype(int)
    # Laplace-smoothed monthly base rates (alpha=0.5) so zero-event winter months have sensible nonzero prob
    clim_med = {}
    clim_elev = {}
    for m in range(1, 13):
        sub = calib_df[calib_df["month"] == m]
        clim_med[m] = float((sub["is_med_core5"].sum() + 0.25) / (len(sub) + 12.0))
        clim_elev[m] = float((sub["is_elev_core5"].sum() + 0.5) / (len(sub) + 6.0))

    # 2. Merge outages + pre-event forecasts + strictly lagged ERA5 (2024-01-20..2026-10-31)
    era5_lag_cols = ["date"] + [c for c in era5.columns if c.endswith(("_lag1", "_lag2"))]
    df = (
        outages[(outages["date"] >= TRAIN_START) & (outages["date"] <= TEST_END)]
        .merge(fc, on="date", how="inner")
        .merge(era5[era5_lag_cols], on="date", how="inner")
        .sort_values("date")
        .reset_index(drop=True)
    )

    dt = pd.to_datetime(df["date"])
    doy = dt.dt.day_of_year.astype(float)
    df["month"] = dt.dt.month
    df["sin_doy"] = np.sin(2.0 * np.pi * doy / 365.25)
    df["cos_doy"] = np.cos(2.0 * np.pi * doy / 365.25)
    df["clim_med_prob"] = df["month"].map(clim_med)
    df["clim_elev_prob"] = df["month"].map(clim_elev)

    # Physical windthrow interaction: forecasted wind gust * lagged observed soil moisture
    for lead in (1, 2):
        df[f"gust_x_soil_day{lead}"] = df[f"ens_day{lead}_gust_max"] * df[f"era5_soil_0_7_lag{lead}"]

    # Binary targets across all 4 lenses (frozen T_MED!)
    df["y_med_core5"] = (df["core5_saidi_min"] > thresholds["core5"]["t_med_saidi_min"]).astype(int)
    df["y_med_excl1"] = (df["excl1_saidi_min"] > thresholds["excl1"]["t_med_saidi_min"]).astype(int)
    df["y_med_all10"] = (df["all10_saidi_min"] > thresholds["all10"]["t_med_saidi_min"]).astype(int)
    df["y_med_ibge26"] = (df["ibge26_saidi_min"].fillna(0.0) > thresholds["ibge26"]["t_med_saidi_min"]).astype(int)
    df["y_elev_core5"] = (df["core5_chi_total"] >= PLAIN_CHI_THRESHOLD).astype(int)
    df["y_log_saidi_core5"] = np.log1p(df["core5_saidi_min"].to_numpy())

    # Split tag
    df["split"] = np.where(df["date"] <= TRAIN_END, "train_2024_2025", "test_2026")

    return df, {
        "thresholds": thresholds,
        "plain_chi_threshold": PLAIN_CHI_THRESHOLD,
        "monthly_climatology_med": {str(k): round(v, 5) for k, v in clim_med.items()},
        "monthly_climatology_elev": {str(k): round(v, 5) for k, v in clim_elev.items()},
    }


def blocked_cv_indices(n: int, n_folds: int = 5, purge_gap: int = 3) -> list[tuple[np.ndarray, np.ndarray]]:
    """Contiguous chronological blocks with a 3-day purge gap so multi-day storms never leak across folds."""
    fold_sizes = np.full(n_folds, n // n_folds, dtype=int)
    fold_sizes[: n % n_folds] += 1
    bounds = np.cumsum(np.r_[0, fold_sizes])
    splits = []
    idx = np.arange(n)
    for k in range(n_folds):
        val_start, val_end = bounds[k], bounds[k + 1]
        val_idx = idx[val_start:val_end]
        train_mask = (idx < max(0, val_start - purge_gap)) | (idx >= min(n, val_end + purge_gap))
        splits.append((idx[train_mask], val_idx))
    return splits


def fit_platt(raw_scores_oof: np.ndarray, y_train: np.ndarray) -> LogisticRegression:
    """Monotonic 1D Platt calibration mapping continuous scores -> probabilities on train OOF only."""
    cal = LogisticRegression(solver="lbfgs")
    cal.fit(raw_scores_oof.reshape(-1, 1), y_train)
    # Guard against accidental sign inversion on very small positive counts
    if cal.coef_[0, 0] < 0:
        cal.coef_[0, 0] = abs(cal.coef_[0, 0])
    return cal


def compute_episodes(dates: list[str], y_bin: np.ndarray, max_gap_days: int = 1) -> list[dict]:
    """Group consecutive positive days (within <= max_gap_days) into storm/outage episodes."""
    pos_idx = [i for i, v in enumerate(y_bin) if int(v) == 1]
    if not pos_idx:
        return []
    dts = pd.to_datetime(dates)
    episodes = []
    cur = [pos_idx[0]]
    for idx in pos_idx[1:]:
        if (dts[idx] - dts[cur[-1]]).days <= max_gap_days:
            cur.append(idx)
        else:
            episodes.append(cur)
            cur = [idx]
    episodes.append(cur)
    return [
        {
            "episode_id": k + 1,
            "start_date": dates[g[0]],
            "end_date": dates[g[-1]],
            "indices": g,
            "n_days": len(g),
        }
        for k, g in enumerate(episodes)
    ]


def _fast_ap(y_true: np.ndarray, y_score: np.ndarray) -> float:
    """Exact average precision matching sklearn.metrics.average_precision_score (step precision-recall)."""
    n_pos = int(y_true.sum())
    if n_pos == 0:
        return 0.0
    order = np.argsort(-y_score, kind="mergesort")
    y_sorted = y_true[order]
    s_sorted = y_score[order]
    # Handle ties identically to sklearn (evaluate at last index of each distinct score)
    distinct = np.r_[np.nonzero(np.diff(s_sorted))[0], len(s_sorted) - 1]
    tps = np.cumsum(y_sorted)[distinct]
    fps = (1 + distinct) - tps
    prec = tps / (tps + fps)
    rec = tps / n_pos
    rec_prev = np.r_[0.0, rec[:-1]]
    return float(np.sum((rec - rec_prev) * prec))


def block_bootstrap_ci(
    y_true: np.ndarray,
    p_model: np.ndarray,
    p_base: np.ndarray,
    block_len: int = 7,
    n_boot: int = 2000,
    seed: int = 42,
) -> dict:
    """7-day contiguous block bootstrap 95% CIs (accounts for multi-day weather/storm autocorrelation)."""
    rng = np.random.default_rng(seed)
    n = len(y_true)
    n_blocks = int(math.ceil(n / block_len))
    starts = np.arange(0, n - block_len + 1)

    ap_m, ap_b, dap = [], [], []
    bs_m, bs_b, dbs = [], [], []
    y_f = y_true.astype(float)
    for _ in range(n_boot):
        chosen = rng.choice(starts, size=n_blocks, replace=True)
        idx = np.concatenate([np.arange(s, s + block_len) for s in chosen])[:n]
        yt = y_true[idx]
        s_pos = int(yt.sum())
        if s_pos == 0 or s_pos == n:
            continue
        pm = p_model[idx]
        pb = p_base[idx]
        am = _fast_ap(yt, pm)
        ab = _fast_ap(yt, pb)
        yf = y_f[idx]
        bm = float(np.mean((yf - pm) ** 2))
        bb = float(np.mean((yf - pb) ** 2))
        ap_m.append(am); ap_b.append(ab); dap.append(am - ab)
        bs_m.append(bm); bs_b.append(bb); dbs.append(bm - bb)

    def ci(arr):
        if not arr:
            return [None, None]
        lo, hi = np.percentile(arr, [2.5, 97.5])
        return [round(float(lo), 4), round(float(hi), 4)]

    return {
        "block_len_days": block_len,
        "n_valid_draws": len(dap),
        "pr_auc_ci95": ci(ap_m),
        "delta_pr_auc_vs_wind_ci95": ci(dap),
        "brier_ci95": ci(bs_m),
        "delta_brier_vs_wind_ci95": ci(dbs),
    }


def evaluate_predictions(
    dates: list[str],
    y_true: np.ndarray,
    probs: np.ndarray,
    raw_scores: np.ndarray,
    p_base_wind: np.ndarray,
    p_clim: np.ndarray,
    cutoffs: dict[str, float],
    episodes: list[dict],
) -> dict:
    """Compute full Discussion #1 evaluation metrics (days + episodes + proper scoring)."""
    n_days = len(y_true)
    yr_scale = 365.25 / max(1, n_days)
    n_pos = int(y_true.sum())

    pr_auc = float(average_precision_score(y_true, probs)) if n_pos > 0 else 0.0
    roc_auc = float(roc_auc_score(y_true, probs)) if 0 < n_pos < n_days else 0.5
    brier = float(brier_score_loss(y_true, probs))
    brier_clim = float(brier_score_loss(y_true, p_clim))
    brier_wind = float(brier_score_loss(y_true, p_base_wind))
    bss_clim = 1.0 - (brier / brier_clim) if brier_clim > 0 else 0.0
    bss_wind = 1.0 - (brier / brier_wind) if brier_wind > 0 else 0.0

    tiers = {}
    for tier_name, thr in cutoffs.items():
        pred = (raw_scores >= thr).astype(int)
        tp = int(((pred == 1) & (y_true == 1)).sum())
        fp = int(((pred == 1) & (y_true == 0)).sum())
        fn = int(((pred == 0) & (y_true == 1)).sum())
        tn = int(((pred == 0) & (y_true == 0)).sum())
        prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
        rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
        f1 = 2 * prec * rec / (prec + rec) if (prec + rec) > 0 else 0.0
        far = fp / (tp + fp) if (tp + fp) > 0 else 0.0

        # Episode-level warning check: did an alert fire on the episode's ONSET day (or any day in the episode)?
        ep_onset_caught = 0
        ep_any_caught = 0
        for ep in episodes:
            if pred[ep["indices"][0]] == 1:
                ep_onset_caught += 1
            if any(pred[i] == 1 for i in ep["indices"]):
                ep_any_caught += 1

        tiers[tier_name] = {
            "score_threshold_frozen_from_train": round(float(thr), 5),
            "alerts_fired": int(pred.sum()),
            "alerts_per_year": round(float(pred.sum() * yr_scale), 1),
            "tp_days": tp,
            "fp_days": fp,
            "fn_days": fn,
            "tn_days": tn,
            "false_alarms_per_year": round(float(fp * yr_scale), 1),
            "precision": round(prec, 4),
            "recall_days": round(rec, 4),
            "f1_days": round(f1, 4),
            "false_alarm_ratio": round(far, 4),
            "episodes_total": len(episodes),
            "episodes_caught_at_onset": ep_onset_caught,
            "episodes_caught_any_day": ep_any_caught,
            "episode_onset_recall": round(ep_onset_caught / len(episodes), 4) if episodes else 0.0,
        }

    boot = block_bootstrap_ci(y_true, probs, p_base_wind)
    return {
        "n_days": n_days,
        "n_positive_days": n_pos,
        "n_episodes": len(episodes),
        "pr_auc": round(pr_auc, 4),
        "roc_auc": round(roc_auc, 4),
        "brier": round(brier, 5),
        "brier_skill_vs_clim": round(bss_clim, 4),
        "brier_skill_vs_wind": round(bss_wind, 4),
        "bootstrap_95ci": boot,
        "operating_tiers": tiers,
    }


def run_lead_experiment(df: pd.DataFrame, lead: int, target_col: str, target_name: str) -> tuple[dict, pd.DataFrame, dict]:
    """Train strictly on 2024-2025, freeze cutoffs on OOF, evaluate once on unseen 2026."""
    feats = feature_columns_for_lead(lead)
    wind_col = f"gfs_day{lead}_gust_max"
    clim_col = "clim_med_prob" if "med" in target_col else "clim_elev_prob"

    tr = df[df["split"] == "train_2024_2025"].copy().reset_index(drop=True)
    te = df[df["split"] == "test_2026"].copy().reset_index(drop=True)

    X_tr = tr[feats].to_numpy(dtype=float)
    X_te = te[feats].to_numpy(dtype=float)
    # Impute any rare missing values strictly from training medians (never test!)
    tr_medians = np.nanmedian(X_tr, axis=0)
    for j in range(X_tr.shape[1]):
        X_tr[np.isnan(X_tr[:, j]), j] = tr_medians[j]
        X_te[np.isnan(X_te[:, j]), j] = tr_medians[j]

    y_tr = tr[target_col].to_numpy(dtype=int)
    y_te = te[target_col].to_numpy(dtype=int)
    y_tr_reg = tr["y_log_saidi_core5"].to_numpy(dtype=float)

    cv_splits = blocked_cv_indices(len(tr), n_folds=5, purge_gap=3)

    # Alert budget quantiles frozen strictly on 2024-2025 OOF predictions:
    #   high_alert: ~10 alerts/year (2.74% of days -> 97.26th percentile)
    #   watch_alert: ~25 alerts/year (6.85% of days -> 93.15th percentile)
    Q_HIGH = 1.0 - (10.0 / 365.25)
    Q_WATCH = 1.0 - (25.0 / 365.25)

    def make_cutoffs(oof_scores: np.ndarray) -> dict[str, float]:
        return {
            "high_alert_10yr": float(np.quantile(oof_scores, Q_HIGH)),
            "watch_alert_25yr": float(np.quantile(oof_scores, Q_WATCH)),
        }

    # --- 1. Baseline 0: Simple Wind-Gust-Only Rule (Discussion #1 mandatory baseline) ---
    w_tr = tr[wind_col].to_numpy(dtype=float).reshape(-1, 1)
    w_te = te[wind_col].to_numpy(dtype=float).reshape(-1, 1)
    oof_wind_raw = w_tr.ravel().copy()
    oof_wind_p = np.zeros(len(tr))
    for i_tr, i_va in cv_splits:
        m = LogisticRegression(solver="lbfgs").fit(w_tr[i_tr], y_tr[i_tr])
        oof_wind_p[i_va] = m.predict_proba(w_tr[i_va])[:, 1]
    wind_cal = LogisticRegression(solver="lbfgs").fit(w_tr, y_tr)
    p_te_wind = wind_cal.predict_proba(w_te)[:, 1]
    cut_wind = make_cutoffs(oof_wind_raw)

    # --- 2. Baseline 1: Seasonal Climatology (no weather) ---
    p_te_clim = te[clim_col].to_numpy(dtype=float)
    cut_clim = make_cutoffs(tr[clim_col].to_numpy(dtype=float))

    # --- 3. MODEL_SEVERITY: Regularized Ridge on continuous log1p(SAIDI) + OOF Platt calibration ---
    best_alpha = 30.0
    best_cv_ap = -1.0
    for alpha in (3.0, 10.0, 30.0, 100.0, 300.0):
        oof_s = np.zeros(len(tr))
        for i_tr, i_va in cv_splits:
            pipe = Pipeline([("sc", StandardScaler()), ("reg", Ridge(alpha=alpha))])
            pipe.fit(X_tr[i_tr], y_tr_reg[i_tr])
            oof_s[i_va] = pipe.predict(X_tr[i_va])
        ap = float(average_precision_score(y_tr, oof_s))
        if ap > best_cv_ap:
            best_cv_ap = ap
            best_alpha = alpha

    oof_sev_raw = np.zeros(len(tr))
    for i_tr, i_va in cv_splits:
        pipe = Pipeline([("sc", StandardScaler()), ("reg", Ridge(alpha=best_alpha))])
        pipe.fit(X_tr[i_tr], y_tr_reg[i_tr])
        oof_sev_raw[i_va] = pipe.predict(X_tr[i_va])
    platt_sev = fit_platt(oof_sev_raw, y_tr)
    oof_sev_p = platt_sev.predict_proba(oof_sev_raw.reshape(-1, 1))[:, 1]

    sev_final = Pipeline([("sc", StandardScaler()), ("reg", Ridge(alpha=best_alpha))]).fit(X_tr, y_tr_reg)
    raw_te_sev = sev_final.predict(X_te)
    p_te_sev = platt_sev.predict_proba(raw_te_sev.reshape(-1, 1))[:, 1]
    cut_sev = make_cutoffs(oof_sev_raw)

    # Extract transparent live browser inference coefficients for MODEL_SEVERITY
    sc: StandardScaler = sev_final.named_steps["sc"]
    rg: Ridge = sev_final.named_steps["reg"]
    live_model_export = {
        "lead_days": lead,
        "target": target_name,
        "ridge_alpha": best_alpha,
        "features": feats,
        "train_medians": [round(float(x), 6) for x in tr_medians],
        "scaler_mean": [round(float(x), 6) for x in sc.mean_],
        "scaler_scale": [round(float(x), 6) for x in sc.scale_],
        "ridge_coef": [round(float(x), 6) for x in rg.coef_],
        "ridge_intercept": round(float(rg.intercept_), 6),
        "platt_coef": round(float(platt_sev.coef_[0, 0]), 6),
        "platt_intercept": round(float(platt_sev.intercept_[0]), 6),
        "cutoffs": {k: round(float(v), 6) for k, v in cut_sev.items()},
        "wind_baseline_cutoffs_kmh": {k: round(float(v), 2) for k, v in cut_wind.items()},
        "feature_importance_abs_std": sorted(
            [{"feature": f, "std_coef": round(float(c), 4)} for f, c in zip(feats, rg.coef_)],
            key=lambda z: abs(z["std_coef"]),
            reverse=True,
        ),
    }

    # --- 4. MODEL_LOGREG: Direct L2 Logistic Regression (binary target) ---
    best_alpha_lr = 10.0
    best_lr_ap = -1.0
    for alpha_lr in (100.0, 20.0, 10.0, 2.0, 1.0):
        oof_lr = np.zeros(len(tr))
        for i_tr, i_va in cv_splits:
            if y_tr[i_tr].sum() < 2:
                continue
            pipe = Pipeline([("sc", StandardScaler()), ("clf", LogisticRegression(alpha=alpha_lr, max_iter=500))])
            pipe.fit(X_tr[i_tr], y_tr[i_tr])
            oof_lr[i_va] = pipe.predict_proba(X_tr[i_va])[:, 1]
        ap = float(average_precision_score(y_tr, oof_lr))
        if ap > best_lr_ap:
            best_lr_ap = ap
            best_alpha_lr = alpha_lr

    oof_lr_p = np.zeros(len(tr))
    for i_tr, i_va in cv_splits:
        pipe = Pipeline([("sc", StandardScaler()), ("clf", LogisticRegression(alpha=best_alpha_lr, max_iter=500))])
        pipe.fit(X_tr[i_tr], y_tr[i_tr])
        oof_lr_p[i_va] = pipe.predict_proba(X_tr[i_va])[:, 1]
    lr_final = Pipeline([("sc", StandardScaler()), ("clf", LogisticRegression(alpha=best_alpha_lr, max_iter=500))]).fit(X_tr, y_tr)
    p_te_lr = lr_final.predict_proba(X_te)[:, 1]
    cut_lr = make_cutoffs(oof_lr_p)
    best_c = round(1.0 / best_alpha_lr, 4)

    # --- 5. MODEL_HGB: Shallow Regularized Gradient Boosting on log1p(SAIDI) + OOF Platt ---
    oof_hgb_raw = np.zeros(len(tr))
    for i_tr, i_va in cv_splits:
        m = HistGradientBoostingRegressor(
            max_depth=2, max_iter=60, learning_rate=0.05,
            min_samples_leaf=25, l2_regularization=10.0, random_state=42,
        )
        m.fit(X_tr[i_tr], y_tr_reg[i_tr])
        oof_hgb_raw[i_va] = m.predict(X_tr[i_va])
    platt_hgb = fit_platt(oof_hgb_raw, y_tr)
    oof_hgb_p = platt_hgb.predict_proba(oof_hgb_raw.reshape(-1, 1))[:, 1]
    hgb_final = HistGradientBoostingRegressor(
        max_depth=2, max_iter=60, learning_rate=0.05,
        min_samples_leaf=25, l2_regularization=10.0, random_state=42,
    ).fit(X_tr, y_tr_reg)
    raw_te_hgb = hgb_final.predict(X_te)
    p_te_hgb = platt_hgb.predict_proba(raw_te_hgb.reshape(-1, 1))[:, 1]
    cut_hgb = make_cutoffs(oof_hgb_raw)

    # Evaluate ALL 5 on 2024-2025 OOF (diagnostic) AND on unseen 2026 holdout!
    tr_dates = tr["date"].tolist()
    te_dates = te["date"].tolist()
    tr_eps = compute_episodes(tr_dates, y_tr)
    te_eps = compute_episodes(te_dates, y_te)

    model_specs = [
        ("BASE_CLIM", "Seasonal Climatology (No Weather)", tr[clim_col].to_numpy(), tr[clim_col].to_numpy(), p_te_clim, p_te_clim, cut_clim),
        ("BASE_WIND", f"Simple Wind-Only Rule (GFS {lead*24}h Gust)", oof_wind_p, oof_wind_raw, p_te_wind, w_te.ravel(), cut_wind),
        ("MODEL_SEVERITY", f"Physics Severity Ridge (GFS+ICON+CAPE+Soil, {lead*24}h)", oof_sev_p, oof_sev_raw, p_te_sev, raw_te_sev, cut_sev),
        ("MODEL_LOGREG", f"L2 Logistic Regression (GFS+ICON+CAPE+Soil, {lead*24}h)", oof_lr_p, oof_lr_p, p_te_lr, p_te_lr, cut_lr),
        ("MODEL_HGB", f"Shallow Gradient Boosting (GFS+ICON+CAPE+Soil, {lead*24}h)", oof_hgb_p, oof_hgb_raw, p_te_hgb, raw_te_hgb, cut_hgb),
    ]

    results = {
        "lead_days": lead,
        "lead_hours": lead * 24,
        "target_col": target_col,
        "target_name": target_name,
        "train_window": f"{tr_dates[0]}..{tr_dates[-1]}",
        "test_window": f"{te_dates[0]}..{te_dates[-1]}",
        "selected_hyperparams_from_train_cv": {"ridge_alpha": best_alpha, "logreg_C": best_c},
        "train_oof": {},
        "test_2026": {},
    }

    for mid, label, o_p, o_raw, t_p, t_raw, cuts in model_specs:
        results["train_oof"][mid] = {
            "label": label,
            **evaluate_predictions(tr_dates, y_tr, o_p, o_raw, oof_wind_p, tr[clim_col].to_numpy(), cuts, tr_eps),
        }
        results["test_2026"][mid] = {
            "label": label,
            **evaluate_predictions(te_dates, y_te, t_p, t_raw, p_te_wind, p_te_clim, cuts, te_eps),
        }

    # Sensitivity check on ALL 4 geographic lenses in 2026 using the EXACT SAME frozen core5 MODEL_SEVERITY vs BASE_WIND!
    geo_sensitivity = {}
    for lens_key, y_col in [
        ("core5_primary", "y_med_core5"),
        ("excl1_100pct_sa", "y_med_excl1"),
        ("all10_abc", "y_med_all10"),
        ("ibge26_exact_muni", "y_med_ibge26"),
    ]:
        yl = te[y_col].to_numpy(dtype=int)
        eps_l = compute_episodes(te_dates, yl)
        geo_sensitivity[lens_key] = {
            "n_positive_days": int(yl.sum()),
            "n_episodes": len(eps_l),
            "BASE_WIND": evaluate_predictions(te_dates, yl, p_te_wind, w_te.ravel(), p_te_wind, p_te_clim, cut_wind, eps_l),
            "MODEL_SEVERITY": evaluate_predictions(te_dates, yl, p_te_sev, raw_te_sev, p_te_wind, p_te_clim, cut_sev, eps_l),
        }
    results["test_2026_geo_sensitivity"] = geo_sensitivity

    # Save per-day 2026 predictions for full transparency & missed-event post-mortem
    pred_df = te[[
        "date", "core5_saidi_min", "core5_chi_total", "core5_affected_uc_sum",
        "core5_dominant_cause", "core5_weather_chi_share", "core5_n_expurgo_extreme",
        "ibge26_saidi_min", "ibge26_chi_total", "ibge26_affected_uc_sum",
        "y_med_core5", "y_med_excl1", "y_med_all10", "y_med_ibge26", "y_elev_core5",
        f"gfs_day{lead}_gust_max", f"icon_day{lead}_gust_max", f"ens_day{lead}_gust_max",
        f"gfs_day{lead}_cape_max", f"ens_day{lead}_precip_max", f"era5_soil_0_7_lag{lead}", f"era5_rain_7d_lag{lead}",
    ]].copy()
    pred_df[f"p_wind_d{lead}"] = np.round(p_te_wind, 5)
    pred_df[f"p_sev_d{lead}"] = np.round(p_te_sev, 5)
    pred_df[f"raw_sev_d{lead}"] = np.round(raw_te_sev, 5)
    pred_df[f"p_lr_d{lead}"] = np.round(p_te_lr, 5)
    pred_df[f"p_hgb_d{lead}"] = np.round(p_te_hgb, 5)
    pred_df[f"alert_wind_high_d{lead}"] = (w_te.ravel() >= cut_wind["high_alert_10yr"]).astype(int)
    pred_df[f"alert_wind_watch_d{lead}"] = (w_te.ravel() >= cut_wind["watch_alert_25yr"]).astype(int)
    pred_df[f"alert_sev_high_d{lead}"] = (raw_te_sev >= cut_sev["high_alert_10yr"]).astype(int)
    pred_df[f"alert_sev_watch_d{lead}"] = (raw_te_sev >= cut_sev["watch_alert_25yr"]).astype(int)

    return results, pred_df, live_model_export


def run_forward_chain_2024_to_2025(df: pd.DataFrame, lead: int) -> dict:
    """
    Strict forward-chaining check on a COMPLETE 12-month unseen year (2025, 365 days including
    Nov-Dec storm season): train strictly on 2024-01-20..2024-12-31, freeze T_MED on 2020-2024
    and cutoffs on 2024 OOF, evaluate once on unseen 2025!
    """
    outages = pd.read_parquet(DATA_PROC / "santo_andre_daily_outages.parquet")
    cal24 = outages[(outages["date"] >= IEEE_CALIB_START) & (outages["date"] <= "2024-12-31")]
    pos24 = cal24["core5_saidi_min"][cal24["core5_saidi_min"] > 0]
    t_med_2024 = float(np.exp(np.log(pos24).mean() + IEEE_BETA_MULT * np.log(pos24).std(ddof=1)))

    feats = feature_columns_for_lead(lead)
    wind_col = f"gfs_day{lead}_gust_max"
    sub = df[df["date"] <= "2025-12-31"].copy().reset_index(drop=True)
    sub["y_med_fc"] = (sub["core5_saidi_min"] > t_med_2024).astype(int)
    tr = sub[sub["date"] <= "2024-12-31"].reset_index(drop=True)
    te = sub[sub["date"] >= "2025-01-01"].reset_index(drop=True)

    X_tr = tr[feats].to_numpy(dtype=float)
    X_te = te[feats].to_numpy(dtype=float)
    meds = np.nanmedian(X_tr, axis=0)
    for j in range(X_tr.shape[1]):
        X_tr[np.isnan(X_tr[:, j]), j] = meds[j]
        X_te[np.isnan(X_te[:, j]), j] = meds[j]

    y_tr = tr["y_med_fc"].to_numpy(dtype=int)
    y_te = te["y_med_fc"].to_numpy(dtype=int)
    y_tr_reg = tr["y_log_saidi_core5"].to_numpy(dtype=float)
    cv_splits = blocked_cv_indices(len(tr), n_folds=5, purge_gap=3)

    Q_HIGH = 1.0 - (10.0 / 365.25)
    Q_WATCH = 1.0 - (25.0 / 365.25)

    def mk_cuts(s):
        return {"high_alert_10yr": float(np.quantile(s, Q_HIGH)), "watch_alert_25yr": float(np.quantile(s, Q_WATCH))}

    # Wind baseline
    w_tr = tr[wind_col].to_numpy(dtype=float).reshape(-1, 1)
    w_te = te[wind_col].to_numpy(dtype=float).reshape(-1, 1)
    p_te_wind = LogisticRegression(solver="lbfgs").fit(w_tr, y_tr).predict_proba(w_te)[:, 1]
    cut_wind = mk_cuts(w_tr.ravel())

    # Climatology strictly on 2020-2024
    c_df = cal24.copy()
    c_df["m"] = pd.to_datetime(c_df["date"]).dt.month
    c_df["y"] = (c_df["core5_saidi_min"] > t_med_2024).astype(int)
    cm = {m: float((c_df[c_df["m"] == m]["y"].sum() + 0.25) / (len(c_df[c_df["m"] == m]) + 12.0)) for m in range(1, 13)}
    p_te_clim = te["month"].map(cm).to_numpy(dtype=float)

    # MODEL_SEVERITY (alpha selected strictly on 2024 blocked CV)
    best_alpha, best_ap = 30.0, -1.0
    for a in (3.0, 10.0, 30.0, 100.0, 300.0):
        oof = np.zeros(len(tr))
        for itr, iva in cv_splits:
            oof[iva] = Pipeline([("sc", StandardScaler()), ("reg", Ridge(alpha=a))]).fit(X_tr[itr], y_tr_reg[itr]).predict(X_tr[iva])
        ap = float(average_precision_score(y_tr, oof))
        if ap > best_ap:
            best_ap, best_alpha = ap, a
    oof_sev = np.zeros(len(tr))
    for itr, iva in cv_splits:
        oof_sev[iva] = Pipeline([("sc", StandardScaler()), ("reg", Ridge(alpha=best_alpha))]).fit(X_tr[itr], y_tr_reg[itr]).predict(X_tr[iva])
    platt = fit_platt(oof_sev, y_tr)
    raw_te_sev = Pipeline([("sc", StandardScaler()), ("reg", Ridge(alpha=best_alpha))]).fit(X_tr, y_tr_reg).predict(X_te)
    p_te_sev = platt.predict_proba(raw_te_sev.reshape(-1, 1))[:, 1]
    cut_sev = mk_cuts(oof_sev)

    te_dates = te["date"].tolist()
    te_eps = compute_episodes(te_dates, y_te)
    return {
        "train_window": f"{tr['date'].iloc[0]}..{tr['date'].iloc[-1]}",
        "test_window": f"{te_dates[0]}..{te_dates[-1]}",
        "t_med_2020_2024_min": round(t_med_2024, 4),
        "n_test_days": len(te),
        "n_med_days_2025": int(y_te.sum()),
        "n_med_episodes_2025": len(te_eps),
        "BASE_WIND": evaluate_predictions(te_dates, y_te, p_te_wind, w_te.ravel(), p_te_wind, p_te_clim, cut_wind, te_eps),
        "MODEL_SEVERITY": evaluate_predictions(te_dates, y_te, p_te_sev, raw_te_sev, p_te_wind, p_te_clim, cut_sev, te_eps),
    }


def main() -> int:
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    df, meta = build_modeling_table()
    df.to_parquet(DATA_PROC / "modeling_daily_panel.parquet", index=False)

    res_d1_med, pred_d1, live_d1 = run_lead_experiment(df, lead=1, target_col="y_med_core5", target_name="IEEE_1366_MED")
    res_d2_med, pred_d2, live_d2 = run_lead_experiment(df, lead=2, target_col="y_med_core5", target_name="IEEE_1366_MED")
    res_d1_elev, _, _ = run_lead_experiment(df, lead=1, target_col="y_elev_core5", target_name="PLAIN_15K_CHI")
    res_d2_elev, _, _ = run_lead_experiment(df, lead=2, target_col="y_elev_core5", target_name="PLAIN_15K_CHI")
    fc_2025_d1 = run_forward_chain_2024_to_2025(df, lead=1)
    fc_2025_d2 = run_forward_chain_2024_to_2025(df, lead=2)

    # Combine 24h & 48h 2026 daily predictions into one clean audit CSV
    extra_d2 = [c for c in pred_d2.columns if c not in pred_d1.columns]
    pred_2026 = pred_d1.merge(pred_d2[["date"] + extra_d2], on="date", how="inner")
    pred_2026.to_csv(RESULTS_DIR / "test_2026_daily_predictions.csv", index=False)

    # Named post-mortem table of EVERY SINGLE 2026 Major Outage Day (IEEE 1366 MED on core5 + exact IBGE 2026!)
    med_2026_rows = []
    for _, r in pred_2026[(pred_2026["y_med_core5"] == 1) | (pred_2026["y_med_ibge26"] == 1)].iterrows():
        med_2026_rows.append({
            "date": r["date"],
            "is_med_core5": bool(r["y_med_core5"]),
            "is_med_ibge26_exact": bool(r["y_med_ibge26"]),
            "core5_saidi_min": round(float(r["core5_saidi_min"]), 2),
            "core5_chi": round(float(r["core5_chi_total"]), 0),
            "core5_affected_uc": int(round(float(r["core5_affected_uc_sum"]))),
            "ibge26_saidi_min": round(float(r["ibge26_saidi_min"]), 2),
            "ibge26_affected_uc": int(round(float(r["ibge26_affected_uc_sum"]))),
            "dominant_cause": r["core5_dominant_cause"],
            "weather_chi_share_pct": round(float(r["core5_weather_chi_share"]) * 100.0, 1),
            "aneel_expurgo_rows": int(r["core5_n_expurgo_extreme"]),
            "gfs_24h_gust_kmh": round(float(r["gfs_day1_gust_max"]), 1),
            "icon_24h_gust_kmh": round(float(r["icon_day1_gust_max"]), 1),
            "gfs_24h_cape": round(float(r["gfs_day1_cape_max"]), 0),
            "soil_lag1": round(float(r["era5_soil_0_7_lag1"]), 3),
            "p_sev_24h": round(float(r["p_sev_d1"]), 4),
            "p_sev_48h": round(float(r["p_sev_d2"]), 4),
            "caught_24h_high": bool(r["alert_sev_high_d1"]),
            "caught_24h_watch": bool(r["alert_sev_watch_d1"]),
            "caught_48h_watch": bool(r["alert_sev_watch_d2"]),
            "wind_baseline_24h_high": bool(r["alert_wind_high_d1"]),
            "wind_baseline_24h_watch": bool(r["alert_wind_watch_d1"]),
        })

    # Named 2024-2025 training MED events (for historical context)
    tr_df = df[df["split"] == "train_2024_2025"]
    train_med_dates = [
        {
            "date": r["date"],
            "core5_saidi_min": round(float(r["core5_saidi_min"]), 2),
            "core5_chi": round(float(r["core5_chi_total"]), 0),
            "core5_affected_uc": int(round(float(r["core5_affected_uc_sum"]))),
            "dominant_cause": r["core5_dominant_cause"],
            "weather_chi_share_pct": round(float(r["core5_weather_chi_share"]) * 100.0, 1),
        }
        for _, r in tr_df[tr_df["y_med_core5"] == 1].iterrows()
    ]

    # Full 22-day elevated disruption post-mortem in 2026 (>= 15,000 CHI in core5)
    elev_2026_rows = []
    for _, r in pred_2026[pred_2026["y_elev_core5"] == 1].sort_values("core5_chi_total", ascending=False).iterrows():
        elev_2026_rows.append({
            "date": r["date"],
            "is_med_core5": bool(r["y_med_core5"]),
            "core5_saidi_min": round(float(r["core5_saidi_min"]), 2),
            "core5_chi": round(float(r["core5_chi_total"]), 0),
            "core5_affected_uc": int(round(float(r["core5_affected_uc_sum"]))),
            "dominant_cause": r["core5_dominant_cause"],
            "weather_chi_share_pct": round(float(r["core5_weather_chi_share"]) * 100.0, 1),
            "gfs_24h_gust_kmh": round(float(r["gfs_day1_gust_max"]), 1),
            "icon_24h_gust_kmh": round(float(r["icon_day1_gust_max"]), 1),
            "gfs_24h_cape": round(float(r["gfs_day1_cape_max"]), 0),
            "soil_lag1": round(float(r["era5_soil_0_7_lag1"]), 3),
            "caught_24h_high": bool(r["alert_sev_high_d1"]),
            "caught_24h_watch": bool(r["alert_sev_watch_d1"]),
            "wind_baseline_24h_high": bool(r["alert_wind_high_d1"]),
            "wind_baseline_24h_watch": bool(r["alert_wind_watch_d1"]),
        })

    summary = {
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "project": "santo-andre-energy",
        "version": "0.1.0",
        "region": {
            "name": "Santo André, SP",
            "ibge_code": "3547809",
            "utility": "Enel Distribuição São Paulo (CNPJ 61695227000193)",
            "active_customers_enel_live": 369650,
            "excluded_mega_cluster": "3549",
            "excluded_pb_homonym": "2513851",
        },
        "pre_registration": meta,
        "panel_counts": {
            "train_days": int((df["split"] == "train_2024_2025").sum()),
            "test_2026_days": int((df["split"] == "test_2026").sum()),
            "train_window": f"{TRAIN_START}..{TRAIN_END}",
            "test_window": f"{TEST_START}..{TEST_END}",
            "train_med_core5_days": int(tr_df["y_med_core5"].sum()),
            "test_2026_med_core5_days": int(pred_2026["y_med_core5"].sum()),
            "test_2026_med_ibge26_days": int(pred_2026["y_med_ibge26"].sum()),
            "train_elev_core5_days": int(tr_df["y_elev_core5"].sum()),
            "test_2026_elev_core5_days": int(pred_2026["y_elev_core5"].sum()),
            "test_2026_elev_weather_dominated": int(sum(1 for x in elev_2026_rows if x["weather_chi_share_pct"] >= 50.0)),
            "test_2026_elev_non_weather": int(sum(1 for x in elev_2026_rows if x["weather_chi_share_pct"] < 50.0)),
        },
        "experiments": {
            "med_24h": res_d1_med,
            "med_48h": res_d2_med,
            "elev_24h": res_d1_elev,
            "elev_48h": res_d2_elev,
        },
        "forward_chain_2024_to_2025": {
            "med_24h": fc_2025_d1,
            "med_48h": fc_2025_d2,
        },
        "major_events_2026_postmortem": med_2026_rows,
        "elevated_events_2026_postmortem": elev_2026_rows,
        "major_events_2024_2025_train": train_med_dates,
        "live_browser_models": {
            "day1_24h": live_d1,
            "day2_48h": live_d2,
        },
    }

    out_json = RESULTS_DIR / "summary.json"
    out_json.write_text(json.dumps(summary, indent=2, ensure_ascii=False), encoding="utf-8")

    # Compact CSV summary table of all experiments x models on 2026 holdout
    rows = []
    for exp_key, exp_obj in summary["experiments"].items():
        for mid, m in exp_obj["test_2026"].items():
            hi = m["operating_tiers"]["high_alert_10yr"]
            wa = m["operating_tiers"]["watch_alert_25yr"]
            rows.append({
                "experiment": exp_key,
                "lead_h": exp_obj["lead_hours"],
                "target": exp_obj["target_name"],
                "model_id": mid,
                "pr_auc": m["pr_auc"],
                "roc_auc": m["roc_auc"],
                "brier": m["brier"],
                "bss_vs_wind": m["brier_skill_vs_wind"],
                "high_tp": hi["tp_days"],
                "high_fn": hi["fn_days"],
                "high_fp_yr": hi["false_alarms_per_year"],
                "high_ep_onset": f"{hi['episodes_caught_at_onset']}/{hi['episodes_total']}",
                "watch_tp": wa["tp_days"],
                "watch_fn": wa["fn_days"],
                "watch_fp_yr": wa["false_alarms_per_year"],
                "watch_ep_onset": f"{wa['episodes_caught_at_onset']}/{wa['episodes_total']}",
            })
    pd.DataFrame(rows).to_csv(RESULTS_DIR / "holdout_2026_summary.csv", index=False)

    print("=== UNSEEN 2026 HOLDOUT RESULTS (2026-01-01..2026-10-31, 304 DAYS) ===")
    for r in rows:
        print(
            f"  {r['experiment']:8s} | {r['model_id']:14s} | PR-AUC={r['pr_auc']:.3f} ROC={r['roc_auc']:.3f} "
            f"Brier={r['brier']:.4f} (BSS_w={r['bss_vs_wind']:+.3f}) | "
            f"High(~10/yr): {r['high_tp']}tp/{r['high_fn']}fn ({r['high_fp_yr']:4.1f} FA/yr, ep={r['high_ep_onset']}) | "
            f"Watch(~25/yr): {r['watch_tp']}tp/{r['watch_fn']}fn ({r['watch_fp_yr']:4.1f} FA/yr, ep={r['watch_ep_onset']})"
        )

    print(f"\n=== ALL 2026 MAJOR OUTAGE DAYS (POST-MORTEM, n={len(med_2026_rows)}) ===")
    for ev in med_2026_rows:
        print(
            f"  {ev['date']} | core5={ev['core5_saidi_min']:5.1f}m ({ev['core5_affected_uc']:6d} uc) ibge26={ev['ibge26_saidi_min']:5.1f}m | "
            f"{ev['dominant_cause']:22s} (wx={ev['weather_chi_share_pct']:4.0f}%) | "
            f"GFS24={ev['gfs_24h_gust_kmh']:4.1f} ICON24={ev['icon_24h_gust_kmh']:4.1f} CAPE={ev['gfs_24h_cape']:4.0f} soil={ev['soil_lag1']:.2f} | "
            f"Sev24(H/W)={int(ev['caught_24h_high'])}/{int(ev['caught_24h_watch'])} Wind24(H/W)={int(ev['wind_baseline_24h_high'])}/{int(ev['wind_baseline_24h_watch'])}"
        )

    print("\n=== FORWARD-CHAIN FULL 12-MONTH UNSEEN YEAR (TRAIN 2024 -> TEST 2025, 365 DAYS) ===")
    for k, obj in summary["forward_chain_2024_to_2025"].items():
        bw = obj["BASE_WIND"]
        ms = obj["MODEL_SEVERITY"]
        print(
            f"  {k} (n_med={obj['n_med_days_2025']} days / {obj['n_med_episodes_2025']} eps, T_MED_2024={obj['t_med_2020_2024_min']}m):"
        )
        for lbl, m in [("BASE_WIND     ", bw), ("MODEL_SEVERITY", ms)]:
            hi = m["operating_tiers"]["high_alert_10yr"]
            wa = m["operating_tiers"]["watch_alert_25yr"]
            print(
                f"    {lbl} | PR-AUC={m['pr_auc']:.3f} ROC={m['roc_auc']:.3f} Brier={m['brier']:.4f} (BSS_w={m['brier_skill_vs_wind']:+.3f}) | "
                f"High: {hi['tp_days']}tp/{hi['fn_days']}fn ({hi['false_alarms_per_year']:.1f} FA/yr, ep={hi['episodes_caught_at_onset']}/{hi['episodes_total']}) | "
                f"Watch: {wa['tp_days']}tp/{wa['fn_days']}fn ({wa['false_alarms_per_year']:.1f} FA/yr, ep={wa['episodes_caught_at_onset']}/{wa['episodes_total']})"
            )

    print("\n=== TOP FEATURE WEIGHTS (MODEL_SEVERITY 24h) ===")
    for f in live_d1["feature_importance_abs_std"][:8]:
        print(f"  {f['feature']:24s}: {f['std_coef']:+.4f}")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
