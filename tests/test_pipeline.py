"""
Automated scientific-integrity & zero-leakage test suite for santo-andre-energy (v0.1).
Verifies:
  1. ANEEL geography exclusions (no mega-cluster 3549, no Santo André PB 2513851),
     exact 2025 2.00x deduplication, and retention of expurgated emergency/critical days.
  2. Strict zero weather hindsight leakage: causal feature lists, genuine day1 != day0
     forecast distinctiveness, and exact lagged ERA5 soil/rainfall alignment (<= D - L).
  3. Pre-registered IEEE 1366 2.5-beta T_MED calibrated strictly on 2020-2025 (zero 2026 use).
  4. Strict chronological train/test separation (2024-01-20..2025-12-31 vs 2026-01-01..2026-10-31).
  5. Exported live-browser model coefficients reproduce Python 2026 predictions to < 1e-4.
  6. Fast vectorized AP helper matches sklearn.metrics.average_precision_score exactly.
"""
from __future__ import annotations

import json
import math
from pathlib import Path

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


def test_geography_and_dedup_hygiene() -> None:
    manifest = json.loads((DATA_PROC / "outage_build_manifest.json").read_text(encoding="utf-8"))
    assert manifest["santo_andre_ibge"] == SANTO_ANDRE_IBGE
    assert SANTO_ANDRE_PB_IBGE != SANTO_ANDRE_IBGE
    assert "3549" in manifest["excluded_mega_clusters"]
    assert not (set(str(k) for k in ALL10_CLUSTERS) & EXCLUDED_MEGA_CLUSTERS)
    assert not (set(str(k) for k in CORE5_CLUSTERS) & EXCLUDED_MEGA_CLUSTERS)

    audits = {a["year"]: a for a in manifest["year_audits"]}
    assert set(audits.keys()) == set(range(2018, 2027))
    # Confirm ANEEL 2025 exact 2.00x publication duplication was detected and deduplicated
    assert 1.98 <= audits[2025]["dedup_ratio"] <= 2.02, f"Unexpected 2025 dedup ratio: {audits[2025]}"
    for yr in (2018, 2019, 2020, 2021, 2022, 2023, 2024, 2026):
        assert 0.99 <= audits[yr]["dedup_ratio"] <= 1.01, f"Unexpected {yr} dedup ratio: {audits[yr]}"
    # Confirm expurgated emergency/critical-day rows are RETAINED every single year (never dropped!)
    for yr, a in audits.items():
        assert a["expurgo_extreme_rows_retained"] > 0, f"Expurgated extreme rows dropped in {yr}"

    daily = pd.read_parquet(DATA_PROC / "santo_andre_daily_outages.parquet")
    expected_cal = pd.date_range("2018-01-01", TEST_END, freq="D").strftime("%Y-%m-%d").tolist()
    assert daily["date"].tolist() == expected_cal
    assert daily["core5_chi_total"].ge(0).all()
    assert daily["core5_saidi_min"].ge(0).all()


def test_zero_weather_hindsight_leakage() -> None:
    # 1. Feature allowlists must NEVER contain day0, unlagged ERA5, or ANEEL outage columns
    for lead in (1, 2):
        feats = feature_columns_for_lead(lead)
        for f in feats:
            assert "day0" not in f, f"day0 leaked into lead={lead}: {f}"
            assert "saidi" not in f and "chi" not in f and "affected" not in f, f"Outage col leaked: {f}"
            if f.startswith("era5_"):
                assert f.endswith(f"_lag{lead}"), f"ERA5 feature must be strictly lagged by {lead}d: {f}"
            if f.startswith(("gfs_", "icon_", "ens_")):
                assert f"_day{lead}_" in f, f"Forecast feature must match lead={lead}: {f}"
            if lead == 2:
                assert "_day1_" not in f and "_lag1" not in f, f"1-day info leaked into 48h model: {f}"

    # 2. Archived Open-Meteo Previous Runs must be genuinely distinct from day0 (not reanalysis)
    fc = pd.read_parquet(DATA_PROC / "weather_forecasts_daily.parquet")
    diff_d1 = float(np.nanmean(np.abs(fc["gfs_day1_gust_max"] - fc["gfs_day0_gust_max"])))
    diff_d2 = float(np.nanmean(np.abs(fc["gfs_day2_gust_max"] - fc["gfs_day1_gust_max"])))
    assert diff_d1 > 1.5, f"gfs_day1 suspiciously close to day0 ({diff_d1:.3f} km/h)"
    assert diff_d2 > 1.5, f"gfs_day2 suspiciously close to day1 ({diff_d2:.3f} km/h)"
    assert int(fc["gfs_day1_gust_max"].notna().sum()) >= 1000
    assert int(fc["icon_day1_gust_max"].notna().sum()) >= 1000

    # 3. Verify lagged ERA5 soil moisture and rolling rainfall use STRICTLY days <= D - L
    era5 = pd.read_parquet(DATA_PROC / "weather_era5_daily.parquet").sort_values("date").reset_index(drop=True)
    for idx in (100, 1000, 2500, 3200):
        # lag1 must equal exact D-1 observed value
        assert np.isclose(era5.loc[idx, "era5_soil_0_7_lag1"], era5.loc[idx - 1, "era5_soil_0_7_mean"], equal_nan=True)
        assert np.isclose(era5.loc[idx, "era5_soil_0_7_lag2"], era5.loc[idx - 2, "era5_soil_0_7_mean"], equal_nan=True)
        expected_r7_lag1 = float(era5.loc[idx - 7 : idx - 1, "era5_precip_sum"].sum())
        expected_r7_lag2 = float(era5.loc[idx - 8 : idx - 2, "era5_precip_sum"].sum())
        assert np.isclose(era5.loc[idx, "era5_rain_7d_lag1"], expected_r7_lag1, atol=1e-6)
        assert np.isclose(era5.loc[idx, "era5_rain_7d_lag2"], expected_r7_lag2, atol=1e-6)


def test_pre_registered_tmed_ignores_2026() -> None:
    daily = pd.read_parquet(DATA_PROC / "santo_andre_daily_outages.parquet")
    summary = json.loads((RESULTS_DIR / "summary.json").read_text(encoding="utf-8"))
    cal = daily[(daily["date"] >= IEEE_CALIB_START) & (daily["date"] <= IEEE_CALIB_END)]
    assert cal["date"].max() <= "2025-12-31"
    for lens in ("core5", "excl1", "all10"):
        pos = cal[f"{lens}_saidi_min"][cal[f"{lens}_saidi_min"] > 0]
        t_med = float(np.exp(np.log(pos).mean() + IEEE_BETA_MULT * np.log(pos).std(ddof=1)))
        stored = float(summary["pre_registration"]["thresholds"][lens]["t_med_saidi_min"])
        assert math.isclose(t_med, stored, rel_tol=1e-4, abs_tol=1e-3), f"{lens}: {t_med} != {stored}"
    assert summary["pre_registration"]["thresholds"]["ibge26"]["t_med_saidi_min"] == summary["pre_registration"]["thresholds"]["core5"]["t_med_saidi_min"]


def test_strict_chronological_split_and_no_2026_overlap() -> None:
    panel = pd.read_parquet(DATA_PROC / "modeling_daily_panel.parquet")
    tr = panel[panel["split"] == "train_2024_2025"]
    te = panel[panel["split"] == "test_2026"]
    assert tr["date"].min() == TRAIN_START
    assert tr["date"].max() == TRAIN_END
    assert te["date"].min() == TEST_START
    assert te["date"].max() == TEST_END
    assert set(tr["date"]).isdisjoint(set(te["date"]))
    assert len(te) == 304  # Jan 1 .. Oct 31, 2026 (non-leap year)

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
        logits = float(m["platt_coef"]) * raw + float(m["platt_intercept"])
        probs = 1.0 / (1.0 + np.exp(-logits))
        max_raw_err = float(np.max(np.abs(raw - preds[f"raw_sev_d{lead}"].to_numpy())))
        max_prob_err = float(np.max(np.abs(probs - preds[f"p_sev_d{lead}"].to_numpy())))
        assert max_raw_err < 1e-4, f"Lead {lead} browser raw score mismatch: {max_raw_err}"
        assert max_prob_err < 1e-4, f"Lead {lead} browser probability mismatch: {max_prob_err}"


def test_fast_ap_matches_sklearn() -> None:
    rng = np.random.default_rng(123)
    for _ in range(20):
        y = rng.integers(0, 2, size=80)
        if y.sum() == 0:
            y[0] = 1
        # Include ties to stress-test exact sklearn tie handling
        s = rng.choice([0.1, 0.2, 0.2, 0.5, 0.8, 0.8, 0.95], size=80)
        assert abs(_fast_ap(y, s) - float(average_precision_score(y, s))) < 1e-12
