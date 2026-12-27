"""
Automated scientific-integrity & zero-leakage test suite for santo-andre-energy (v0.2).
Verifies:
  1. ANEEL geography exclusions (no mega-cluster 3549, no Santo André PB 2513851),
     exact 2025 2.00x full-row deduplication, retention of expurgated emergency/critical days,
     and clean UTF-8 reconciliation of all 7 official 2026 ANEEL ISE events (ISE 01..07).
  2. True &models=era5 continuity (zero Nov-2024 ecmwf_ifs Cycle 49r1 soil step collapse!).
  3. Strict zero weather hindsight leakage: completed-day antecedent lag (<= D - L - 1),
     genuine day1 != day0 forecast distinctiveness, and zero day0 / unlagged ERA5 / outage features.
  4. Pre-registered IEEE 1366 2.5-beta T_MED calibrated strictly on 2020-2025 (zero 2026 use).
  5. Strict chronological train/test separation & guarded bootstrap CIs (None when n_pos < 5).
  6. Exported live-browser model weights (standardized Ridge + standardized Platt) reproduce
     Python 2026 predictions to < 1e-4 across all 304 days.
  7. Fast vectorized AP helper matches sklearn.metrics.average_precision_score exactly.
"""
from __future__ import annotations

import json
import math

import numpy as np
import pandas as pd
from sklearn.metrics import average_precision_score

from src.config import (
    ALL10_CLUSTERS,
    CORE5_CLUSTERS,
    DATA_PROC,
    EXCLUDED_MEGA_CLUSTERS,
    IEEE_BETA_MULT,
    IEEE_CALIB_END,
    IEEE_CALIB_START,
    RESULTS_DIR,
    SANTO_ANDRE_IBGE,
    SANTO_ANDRE_PB_IBGE,
    TEST_END,
    TEST_START,
    TRAIN_END,
    TRAIN_START,
)
from src.train_and_evaluate import _fast_ap, feature_columns_for_lead


def test_geography_dedup_and_ise_hygiene() -> None:
    manifest = json.loads((DATA_PROC / "outage_build_manifest.json").read_text(encoding="utf-8"))
    assert manifest["santo_andre_ibge"] == SANTO_ANDRE_IBGE
    assert SANTO_ANDRE_PB_IBGE != SANTO_ANDRE_IBGE
    assert "3549" in manifest["excluded_mega_clusters"]
    assert not (set(str(k) for k in ALL10_CLUSTERS) & EXCLUDED_MEGA_CLUSTERS)
    assert not (set(str(k) for k in CORE5_CLUSTERS) & EXCLUDED_MEGA_CLUSTERS)

    audits = {a["year"]: a for a in manifest["year_audits"]}
    assert set(audits.keys()) == set(range(2018, 2027))
    assert 1.99 <= audits[2025]["dedup_ratio"] <= 2.01, f"Unexpected 2025 dedup ratio: {audits[2025]}"
    for yr in (2018, 2019, 2020, 2021, 2022, 2023, 2024, 2026):
        assert 0.999 <= audits[yr]["dedup_ratio"] <= 1.001, f"Unexpected {yr} dedup ratio: {audits[yr]}"
    for yr, a in audits.items():
        assert a["expurgo_extreme_rows_retained"] > 0, f"Expurgated extreme rows dropped in {yr}"

    # Verify all 7 official 2026 ISE events reconciled from 2026.parquet & zero UTF-8 mojibake (C2, Minor 1)
    emerg_raw = (DATA_PROC / "enel_sp_emergency_events.json").read_text(encoding="utf-8")
    assert "NÃ£o" not in emerg_raw, "UTF-8 mojibake detected in enel_sp_emergency_events.json"
    emerg = json.loads(emerg_raw)
    codes = [e["event_code"] for e in emerg]
    assert len(codes) >= 7, f"Expected all 7 2026 ISE events including ISE 07, got {codes}"
    assert any("ISE 07" in c for c in codes), f"Missing ISE 07 from 2026.parquet: {codes}"

    daily = pd.read_parquet(DATA_PROC / "santo_andre_daily_outages.parquet")
    expected_cal = pd.date_range("2018-01-01", TEST_END, freq="D").strftime("%Y-%m-%d").tolist()
    assert daily["date"].tolist() == expected_cal
    assert daily["core5_chi_total"].ge(0).all()
    assert daily["core5_saidi_min"].ge(0).all()


def test_true_era5_soil_continuity_no_ifs_break() -> None:
    """Regression test for C1: ensure &models=era5 is pinned and no Nov-2024 Cycle 49r1 soil drop exists."""
    w_man = json.loads((DATA_PROC / "weather_manifest.json").read_text(encoding="utf-8"))
    assert w_man["era5_archive"]["model"] == "era5"

    era5 = pd.read_parquet(DATA_PROC / "weather_era5_daily.parquet").set_index("date")
    s11 = float(era5.loc["2024-11-11", "era5_soil_0_7_mean"])
    s13 = float(era5.loc["2024-11-13", "era5_soil_0_7_mean"])
    assert abs(s13 - s11) < 0.12, f"Unphysical Nov-2024 soil step detected: {s11:.4f} -> {s13:.4f}"
    mean_2025 = float(era5.loc["2025-01-01":"2025-12-31", "era5_soil_0_7_mean"].mean())
    assert mean_2025 >= 0.30, f"2025 ERA5 soil mean suspiciously low ({mean_2025:.4f} — IFS break?)"


def test_zero_weather_hindsight_leakage() -> None:
    for lead in (1, 2):
        for use_soil in (False, True):
            feats = feature_columns_for_lead(lead, use_era5_soil=use_soil)
            for f in feats:
                assert "day0" not in f, f"day0 leaked into lead={lead}: {f}"
                assert "saidi" not in f and "chi" not in f and "affected" not in f, f"Outage col leaked: {f}"
                if f.startswith("era5_"):
                    assert f.endswith(f"_clag{lead}"), f"ERA5 must use strictly completed-day lag clag{lead}: {f}"
                if f.startswith(("gfs_", "icon_", "ens_")):
                    assert f"_day{lead}_" in f, f"Forecast feature must match lead={lead}: {f}"
                if lead == 2:
                    assert "_day1_" not in f and "_clag1" not in f, f"1-day info leaked into 48h model: {f}"

    fc = pd.read_parquet(DATA_PROC / "weather_forecasts_daily.parquet")
    assert float(np.nanmean(np.abs(fc["gfs_day1_gust_max"] - fc["gfs_day0_gust_max"]))) > 1.5
    assert float(np.nanmean(np.abs(fc["gfs_day2_gust_max"] - fc["gfs_day1_gust_max"]))) > 1.5

    # Verify completed-day lags: clag1 uses strictly <= D - 2 (shift=2); clag2 uses strictly <= D - 3 (shift=3)
    era5 = pd.read_parquet(DATA_PROC / "weather_era5_daily.parquet").sort_values("date").reset_index(drop=True)
    for idx in (100, 1000, 2500, 3200):
        assert np.isclose(era5.loc[idx, "era5_soil_0_7_clag1"], era5.loc[idx - 2, "era5_soil_0_7_mean"])
        assert np.isclose(era5.loc[idx, "era5_soil_0_7_clag2"], era5.loc[idx - 3, "era5_soil_0_7_mean"])
        assert np.isclose(era5.loc[idx, "era5_api_14d_clag1"], era5.loc[idx - 2, "era5_api_14d"])
        assert np.isclose(era5.loc[idx, "era5_rain_7d_clag1"], float(era5.loc[idx - 8 : idx - 2, "era5_precip_sum"].sum()), atol=1e-6)
        assert np.isclose(era5.loc[idx, "era5_rain_7d_clag2"], float(era5.loc[idx - 9 : idx - 3, "era5_precip_sum"].sum()), atol=1e-6)


def test_pre_registered_tmed_and_bootstrap_guard() -> None:
    daily = pd.read_parquet(DATA_PROC / "santo_andre_daily_outages.parquet")
    summary = json.loads((RESULTS_DIR / "summary.json").read_text(encoding="utf-8"))
    cal = daily[(daily["date"] >= IEEE_CALIB_START) & (daily["date"] <= IEEE_CALIB_END)]
    for lens in ("core5", "excl1", "all10"):
        pos = cal[f"{lens}_saidi_min"][cal[f"{lens}_saidi_min"] > 0]
        t_med = float(np.exp(np.log(pos).mean() + IEEE_BETA_MULT * np.log(pos).std(ddof=1)))
        stored = float(summary["pre_registration"]["thresholds"][lens]["t_med_saidi_min"])
        assert math.isclose(t_med, stored, rel_tol=1e-4, abs_tol=1e-3)

    # C3 guard: n_pos=1 on 2026 med_24h must emit insufficient_positives=True and None CIs!
    b26 = summary["experiments"]["med_24h"]["test_2026"]["MODEL_SEVERITY"]["bootstrap_95ci"]
    assert b26["insufficient_positives"] is True
    assert b26["delta_pr_auc_vs_wind_ci95"] == [None, None]
    # While n_pos=22 on 2026 elev_24h must emit real numeric CIs
    be26 = summary["experiments"]["elev_24h"]["test_2026"]["MODEL_SEVERITY"]["bootstrap_95ci"]
    assert be26["insufficient_positives"] is False
    assert be26["delta_pr_auc_vs_wind_ci95"][0] is not None


def test_strict_chronological_split_and_no_2026_overlap() -> None:
    panel = pd.read_parquet(DATA_PROC / "modeling_daily_panel.parquet")
    tr = panel[panel["split"] == "train_2024_2025"]
    te = panel[panel["split"] == "test_2026"]
    assert tr["date"].min() == TRAIN_START
    assert tr["date"].max() == TRAIN_END
    assert te["date"].min() == TEST_START
    assert te["date"].max() == TEST_END
    assert set(tr["date"]).isdisjoint(set(te["date"]))
    assert len(te) == 304
    preds = pd.read_csv(RESULTS_DIR / "test_2026_daily_predictions.csv")
    assert preds["date"].tolist() == te["date"].tolist()


def test_live_browser_model_weights_match_python_predictions() -> None:
    summary = json.loads((RESULTS_DIR / "summary.json").read_text(encoding="utf-8"))
    panel = pd.read_parquet(DATA_PROC / "modeling_daily_panel.parquet")
    te = panel[panel["split"] == "test_2026"].reset_index(drop=True)
    preds = pd.read_csv(RESULTS_DIR / "test_2026_daily_predictions.csv")

    for lead, key in ((1, "day1_24h"), (2, "day2_48h")):
        m = summary["live_browser_models"][key]
        feats = m["features"]
        X = te[feats].to_numpy(dtype=float).copy()
        medians = np.array(m["train_medians"], dtype=float)
        for j in range(X.shape[1]):
            X[np.isnan(X[:, j]), j] = medians[j]
        mean = np.array(m["scaler_mean"], dtype=float)
        scale = np.array(m["scaler_scale"], dtype=float)
        coef = np.array(m["ridge_coef"], dtype=float)
        raw = ((X - mean) / scale) @ coef + float(m["ridge_intercept"])
        raw_std = (raw - float(m["platt_scaler_mean"])) / float(m["platt_scaler_scale"])
        logits = float(m["platt_coef"]) * raw_std + float(m["platt_intercept"])
        probs = 1.0 / (1.0 + np.exp(-logits))
        assert float(np.max(np.abs(raw - preds[f"raw_sev_d{lead}"].to_numpy()))) < 1e-4
        assert float(np.max(np.abs(probs - preds[f"p_sev_d{lead}"].to_numpy()))) < 1e-4


def test_fast_ap_matches_sklearn() -> None:
    rng = np.random.default_rng(123)
    for _ in range(20):
        y = rng.integers(0, 2, size=80)
        if y.sum() == 0:
            y[0] = 1
        s = rng.choice([0.1, 0.2, 0.2, 0.5, 0.8, 0.8, 0.95], size=80)
        assert abs(_fast_ap(y, s) - float(average_precision_score(y, s))) < 1e-12
