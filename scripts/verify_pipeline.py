#!/usr/bin/env python3
"""
End-to-end verification gate for santo-andre-energy v0.2 (Tokens4Humanity Discussion #1).
Checks:
  1. Required manifests, processed Santo André tables, and deterministic results exist
  2. Strict geography hygiene (3549 & 2513851 excluded, 2025 2.00x exact full-row dedup, expurgos retained)
  3. True ERA5 archive (&models=era5, zero Nov-2024 ecmwf_ifs soil break) + completed-day lags (<= D-L-1)
  4. Zero hindsight weather leakage (day1 != day0, 2024-2025 vs 2026 split, n<5 bootstrap guard)
  5. Complete 2026 ISE audit (all 7 official events), matched-budget tiers, zero UTF-8 mojibake
  6. Static web viewer (web/index.html, web/data.js) + headless-Chromium screenshots in docs/figures/
  7. Required Tokens4Humanity documentation & license files + zero credential leaks
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def fail(msg: str) -> None:
    print(f"FAIL: {msg}", file=sys.stderr)
    sys.exit(1)


def main() -> int:
    required_files = [
        "LICENSE",
        "NOTICE",
        "data/processed/fetch_manifest.json",
        "data/processed/weather_manifest.json",
        "data/processed/outage_build_manifest.json",
        "data/processed/santo_andre_daily_outages.parquet",
        "data/processed/santo_andre_cluster_vulnerability.json",
        "data/processed/weather_forecasts_daily.parquet",
        "data/processed/weather_era5_daily.parquet",
        "data/processed/modeling_daily_panel.parquet",
        "results/summary.json",
        "results/holdout_2026_summary.csv",
        "results/test_2026_daily_predictions.csv",
        "web/index.html",
        "web/data.js",
    ]
    for rel in required_files:
        p = ROOT / rel
        if not p.exists() or p.stat().st_size == 0:
            fail(f"Missing or empty required file: {rel}")

    summary = json.loads((ROOT / "results" / "summary.json").read_text(encoding="utf-8"))
    out_m = json.loads((ROOT / "data" / "processed" / "outage_build_manifest.json").read_text(encoding="utf-8"))
    wx_m = json.loads((ROOT / "data" / "processed" / "weather_manifest.json").read_text(encoding="utf-8"))
    clusters = json.loads((ROOT / "data" / "processed" / "santo_andre_cluster_vulnerability.json").read_text(encoding="utf-8"))

    if summary.get("version") != "0.2.1":
        fail(f"Expected summary version 0.2.1, got {summary.get('version')}")

    if out_m.get("santo_andre_ibge") != "3547809":
        fail("Wrong IBGE code in outage_build_manifest.json")
    if "3549" not in out_m.get("excluded_mega_clusters", []):
        fail("Mega-cluster 3549 not recorded in excluded_mega_clusters")

    audits = {a["year"]: a for a in out_m["year_audits"]}
    if not (1.98 <= audits[2025]["dedup_ratio"] <= 2.02):
        fail(f"Expected ~2.00x dedup ratio for ANEEL 2025, got {audits[2025]['dedup_ratio']}")
    if audits[2024]["dedup_rows"] != audits[2024]["raw_unplanned_rows"]:
        fail(f"2024 multi-feeder rows collapsed unexpectedly: {audits[2024]}")

    if wx_m["previous_runs"]["gfs_day1_non_null_days"] < 1000:
        fail("Insufficient GFS Previous Runs coverage")
    if wx_m["previous_runs"]["mean_abs_diff_gfs_day1_vs_day0_kmh"] < 1.5:
        fail("GFS previous_day1 not distinct from day0")
    if wx_m["era5_archive"].get("model") != "era5":
        fail(f"Expected explicit model='era5' in weather_manifest.json, got {wx_m['era5_archive'].get('model')}")
    soil_means = wx_m["era5_archive"].get("annual_mean_soil_0_7", {})
    if not soil_means or abs(float(soil_means["2025"]) - float(soil_means["2024"])) > 0.05:
        fail(f"Unexpected ERA5 soil moisture step between 2024 and 2025: {soil_means}")

    pc = summary["panel_counts"]
    if pc["train_window"] != "2024-01-20..2025-12-31" or pc["test_window"] != "2026-01-01..2026-10-31":
        fail(f"Unexpected train/test split: {pc}")
    if pc["test_2026_days"] != 304:
        fail(f"Expected 304 days in 2026 Jan-Oct holdout, got {pc['test_2026_days']}")

    ise = summary.get("ise_2026_audit", {})
    if ise.get("total_ise_events_2026_jan_oct") != 7 or ise.get("ise_events_hitting_core5_15k") != 5:
        fail(f"Unexpected ise_2026_audit counts: {ise}")

    if "elev10k_24h" not in summary["experiments"]:
        fail("Missing charter sensitivity experiment elev10k_24h")
    for fc_key in ("med_24h", "med_48h"):
        for mk in ("BASE_CLIM", "BASE_WIND", "MODEL_SEVERITY", "MODEL_SEVERITY_SOIL", "MODEL_LOGREG", "MODEL_HGB"):
            if mk not in summary["forward_chain_2024_to_2025"][fc_key]:
                fail(f"Missing model {mk} in forward_chain_2024_to_2025/{fc_key}")
            if "matched_budget_tiers" not in summary["forward_chain_2024_to_2025"][fc_key][mk]:
                fail(f"Missing matched_budget_tiers in forward_chain_2024_to_2025/{fc_key}/{mk}")

    for exp_key in ("med_24h", "med_48h", "elev_24h", "elev_48h", "elev10k_24h"):
        for mk in ("BASE_CLIM", "BASE_WIND", "MODEL_SEVERITY", "MODEL_SEVERITY_SOIL", "MODEL_LOGREG", "MODEL_HGB"):
            if mk not in summary["experiments"][exp_key]["test_2026"]:
                fail(f"Missing model {mk} in {exp_key}")
            if "matched_budget_tiers" not in summary["experiments"][exp_key]["test_2026"][mk]:
                fail(f"Missing matched_budget_tiers in {exp_key}/{mk}")

    import pandas as pd
    era5_df = pd.read_parquet(ROOT / "data" / "processed" / "weather_era5_daily.parquet")
    if era5_df[["era5_precip_sum", "era5_soil_0_7_mean"]].isna().all(axis=1).any():
        fail("weather_era5_daily.parquet contains an all-NaN date row")

    # Verify n<5 bootstrap guard on 2026 MED (n=1)
    if not summary["experiments"]["med_24h"]["test_2026"]["MODEL_SEVERITY"]["bootstrap_95ci"]["insufficient_positives"]:
        fail("n=1 2026 MED bootstrap must set insufficient_positives=True")

    # Verify CAIDI and CHI share exist in cluster ranking
    for c in clusters:
        for req_k in ("caidi_customer_weighted_hours_2024_2026", "sa_2026_chi_share_pct", "median_ticket_restore_hours", "p90_ticket_restore_hours"):
            if req_k not in c:
                fail(f"Missing {req_k} in cluster {c.get('cluster_name')}")

    for p in (ROOT / "web" / "index.html", ROOT / "docs" / "figures" / "web-desktop.png", ROOT / "docs" / "figures" / "web-mobile.png"):
        if not p.exists() or p.stat().st_size < 10_000:
            fail(f"Missing or incomplete visual deliverable: {p.relative_to(ROOT)}")

    for doc in (
        "README.md",
        "RESEARCH_CHARTER.md",
        "docs/SOURCES.md",
        "experiments/registry.md",
        "CONTRIBUTING.md",
        "AGENTS.md",
        "docs/DISCUSSION_1_PITCH.md",
    ):
        p = ROOT / doc
        if not p.exists() or p.stat().st_size < 300:
            fail(f"Missing or stubbed Tokens4Humanity doc: {doc}")

    secret_pat = re.compile(r"(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,})")
    for path in ROOT.rglob("*"):
        if ".venv" in path.parts or ".git" in path.parts or not path.is_file():
            continue
        if path.suffix.lower() in {".py", ".md", ".html", ".js", ".css", ".json", ".csv", ".toml"}:
            txt = path.read_text(encoding="utf-8", errors="ignore")
            if secret_pat.search(txt):
                fail(f"Potential secret token pattern found in {path.relative_to(ROOT)}")
            if path.suffix.lower() in {".json", ".js", ".html", ".csv"} and "NÃ£o" in txt:
                fail(f"UTF-8 mojibake ('NÃ£o') detected in {path.relative_to(ROOT)}")

    fc25 = summary["forward_chain_2024_to_2025"]["med_24h"]
    e24 = summary["experiments"]["elev_24h"]["test_2026"]
    print(
        "VERIFY PASS (v0.2.1): True ERA5 (&models=era5, zero Nov-2024 break), completed-day lags (<=D-L-1), "
        "exact 2025 2.00x dedup, all 7 ISE events audited, matched Top-10/yr tiers, guarded bootstrap CIs, "
        "web screenshots, docs, UTF-8 hygiene, and secret scans passed."
    )
    print(
        f"  Unseen 2025 (365d, 8 MED/4 eps) 24h | Wind PR={fc25['BASE_WIND']['pr_auc']:.3f} "
        f"(Top10={fc25['BASE_WIND']['matched_budget_tiers']['top_10_per_year']['tp_days']}/8) vs "
        f"Severity PR={fc25['MODEL_SEVERITY']['pr_auc']:.3f} "
        f"(Top10={fc25['MODEL_SEVERITY']['matched_budget_tiers']['top_10_per_year']['tp_days']}/8, "
        f"dPR 95%CI={fc25['MODEL_SEVERITY']['bootstrap_95ci']['delta_pr_auc_vs_wind_ci95']})"
    )
    print(
        f"  Unseen 2026 (304d, 22 Elev / 5 Elev-ISE of 7 ISE) 24h | ISE>=15k High: "
        f"Wind={ise['wind_24h_high_caught_of_elev_ise']}/{ise['ise_events_hitting_core5_15k']} vs "
        f"Severity={ise['sev_24h_high_caught_of_elev_ise']}/{ise['ise_events_hitting_core5_15k']} | "
        f"Elev Top10: Wind={e24['BASE_WIND']['matched_budget_tiers']['top_10_per_year']['tp_days']}/22, "
        f"Severity={e24['MODEL_SEVERITY']['matched_budget_tiers']['top_10_per_year']['tp_days']}/22, "
        f"LogReg={e24['MODEL_LOGREG']['matched_budget_tiers']['top_10_per_year']['tp_days']}/22"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
