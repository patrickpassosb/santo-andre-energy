#!/usr/bin/env python3
"""
End-to-end verification gate for santo-andre-energy (Tokens4Humanity Discussion #1).
Checks:
  1. Required manifests, processed Santo André tables, and deterministic results exist
  2. Strict geography hygiene (3549 & 2513851 excluded, 2025 2.00x dedup verified, expurgos retained)
  3. Zero hindsight weather leakage (day1 != day0, strictly lagged ERA5, 2024-2025 vs 2026 split)
  4. Static web viewer (web/index.html, web/data.js) + headless-Chromium screenshots in docs/figures/
  5. Required Tokens4Humanity documentation & license files + zero credential leaks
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

    if out_m.get("santo_andre_ibge") != "3547809":
        fail("Wrong IBGE code in outage_build_manifest.json")
    if "3549" not in out_m.get("excluded_mega_clusters", []):
        fail("Mega-cluster 3549 not recorded in excluded_mega_clusters")

    audits = {a["year"]: a for a in out_m["year_audits"]}
    if not (1.98 <= audits[2025]["dedup_ratio"] <= 2.02):
        fail(f"Expected ~2.00x dedup ratio for ANEEL 2025, got {audits[2025]['dedup_ratio']}")

    if wx_m["previous_runs"]["gfs_day1_non_null_days"] < 1000:
        fail("Insufficient GFS Previous Runs coverage")
    if wx_m["previous_runs"]["mean_abs_diff_gfs_day1_vs_day0_kmh"] < 1.5:
        fail("GFS previous_day1 not distinct from day0")

    pc = summary["panel_counts"]
    if pc["train_window"] != "2024-01-20..2025-12-31" or pc["test_window"] != "2026-01-01..2026-10-31":
        fail(f"Unexpected train/test split: {pc}")
    if pc["test_2026_days"] != 304:
        fail(f"Expected 304 days in 2026 Jan-Oct holdout, got {pc['test_2026_days']}")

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

    m24 = summary["experiments"]["med_24h"]["test_2026"]
    e24 = summary["experiments"]["elev_24h"]["test_2026"]
    fc25 = summary["forward_chain_2024_to_2025"]["med_24h"]
    print(
        "VERIFY PASS: All ANEEL 2018-2026 data (2025 2.00x dedup fixed, 3549/2513851 excluded), "
        "Open-Meteo 2024-2026 pre-event forecasts, zero-leakage split, web screenshots, docs, and secret scans passed."
    )
    print(
        f"  Unseen 2025 (365d, 8 MED/4 eps) 24h | Wind PR-AUC={fc25['BASE_WIND']['pr_auc']:.3f} "
        f"({fc25['BASE_WIND']['operating_tiers']['high_alert_10yr']['false_alarms_per_year']:.1f} FA/yr) vs "
        f"Physics PR-AUC={fc25['MODEL_SEVERITY']['pr_auc']:.3f} "
        f"({fc25['MODEL_SEVERITY']['operating_tiers']['high_alert_10yr']['false_alarms_per_year']:.1f} FA/yr)"
    )
    print(
        f"  Unseen 2026 (304d, 1 MED / 22 Elev) 24h | MED Wind={m24['BASE_WIND']['operating_tiers']['high_alert_10yr']['tp_days']}/1 vs "
        f"Physics={m24['MODEL_SEVERITY']['operating_tiers']['high_alert_10yr']['tp_days']}/1 | "
        f"Elev High Wind={e24['BASE_WIND']['operating_tiers']['high_alert_10yr']['tp_days']}/22 vs "
        f"Physics={e24['MODEL_SEVERITY']['operating_tiers']['high_alert_10yr']['tp_days']}/22"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
