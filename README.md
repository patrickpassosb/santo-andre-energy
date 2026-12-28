# Santo André Power Outage Early Warning (`santo-andre-energy`, v0.2.1)

Open, reproducible power-outage early-warning study for **Santo André, SP, Brazil (`IBGE 3547809`, Enel Distribuição São Paulo)** built for [Tokens4Humanity Discussion #1 (Energy)](https://github.com/orgs/Tokens4Humanity/discussions/1).

- **Live interactive viewer (PT-BR):** https://patrickpassosb.github.io/santo-andre-energy/web/?lang=pt
- **Live interactive viewer (EN):** https://patrickpassosb.github.io/santo-andre-energy/web/?lang=en
- **Data status:** **100% real primary public data (`Observed`)** — zero synthetic counts, true `&models=era5` archive (zero Nov-2024 `ecmwf_ifs` soil break), and strictly completed-day causal lags (`<= D - L - 1`).

![Santo André Energy Web Viewer (Desktop)](docs/figures/web-desktop.png)

---

## Honest Key Findings (`v0.2.1` — Strict Out-of-Sample Evaluation)

1. **Major windstorms CAN be warned 24h–48h early (`ROC-AUC 0.85–0.98` on major `MED` days), BUT on 2 years of archived forecasts multi-feature models are NOT yet statistically proven superior to a simple GFS wind-only baseline (`BASE_WIND`):**
   - **Every multi-feature model's 7-day block-bootstrap 95% CI on `ΔPR-AUC` vs. `BASE_WIND` spans zero across both unseen `2025` and unseen `2026`** (while no-weather `BASE_CLIM` is significantly worse than `BASE_WIND` at 48h in `2025`: `[-0.741, -0.012]`).
   - **Unseen full-year `2025` (`365` days, `8` IEEE 1366 Major Event Days / `4` episodes — 5 of 8 days in the Dec 9–13 episode; trained strictly on `2024-01-20..2024-12-31`):**
     - **24h lead:** `MODEL_SEVERITY` (`GFS + ICON + CAPE + 14d rainfall API`) lifts `ROC-AUC 0.849 → 0.920` and `PR-AUC 0.455 → 0.504` (`ΔPR 95% CI [-0.030, +0.126]`), while `MODEL_LOGREG` reaches `PR-AUC 0.513` (`[-0.055, +0.159]`, the only model with positive Brier Skill vs. Wind `+0.017`) and `MODEL_HGB` loses (`0.254`). At **matched `Top-10/yr` alert budgets, `BASE_WIND`, `MODEL_SEVERITY`, `MODEL_SEVERITY_SOIL`, and `MODEL_LOGREG` all tie (`4/8` days · `2/4` episodes · `6.0 FA/yr`)**. *(Why `MODEL_SEVERITY`'s frozen OOF cutoff fired only 4 alerts in `2025` [`3/8` at `1.0 FA/yr`] AND degraded Brier [`0.0210` vs `0.0159`, `BSS = -0.319`]: on 1-year `2024` 5-fold CV, a single Fold-4 leverage spike on `2024-10-25` [`gfs_day1_gust_h45 = 14h`, `z = +18.51 SD`] pushed `oof_raw` to `3.15`, concentrating all 10/10 OOF High Alerts in Fold 4, inflating `cut_sev`, and flattening Platt calibration — `2025` itself actually had stronger storm gusts than `2024`. The 2-year `2024–2025` model for `2026` does not exhibit this blowup.)*
     - **48h lead:** `MODEL_SEVERITY` reaches `PR-AUC 0.569` (`ΔPR 95% CI [-0.103, +0.397]`, `BSS = -0.254`) and `MODEL_LOGREG` `0.539` (`[-0.074, +0.333]`, `BSS = +0.023`) vs `BASE_WIND` `0.437`; **matched `Top-10/yr` again ties (`4/8` days · `2/4` episodes · `6.0 FA/yr`)** across all four linear/wind models while `MODEL_HGB` trails (`0.290`, `Top-10 = 3/8`).
     - **True ERA5 soil ablation (`MODEL_SEVERITY_SOIL`):** Adding true `&models=era5` soil moisture (`24h PR=0.472`, `48h PR=0.568`) gives **no gain** over rainfall-based 14-day `API`.
   - **Unseen `2026` holdout (`2026-01-01..2026-10-31`, `304` days — excludes Nov–Dec peak storm season; trained strictly on `2024–2025`):**
     - **All `7` official `2026` ANEEL Emergency Situations (`ISE 01..07`):** `5` of `7` exceeded `15,000` `core5` CHI on at least one day (`ISE 01, 02, 05, 06, 07`). At `24h` High Alert, `MODEL_SEVERITY` caught **`2/5`** (`ISE 05` Sep 1 + `ISE 06` Sep 11; `2/7` across all 7 ISEs) vs **`1/5`** for `BASE_WIND` (`ISE 05` only). At `24h` Watch and `48h` High Alert, `MODEL_SEVERITY` caught **`3/5`** (adding `ISE 02` on `2026-01-19`, the sole `2026` `MED` day [`n=1`, bootstrap CI guarded for `n<5`]; `48h` High `FA/yr` = `12.0` for `MODEL_SEVERITY`, `9.6` for `MODEL_LOGREG`, `13.2` for `BASE_WIND`).
     - **Elevated disruption days (`>= 15,000 CHI`, `n = 22` / `21` episodes):** `MODEL_LOGREG` showed the strongest directional gain (`24h PR=0.188` vs `0.155` wind, `ΔPR CI [-0.027, +0.106]`, `Top-10/yr = 3/22` vs `1/22`; `48h PR=0.214` vs `0.150`, `ΔPR CI [-0.038, +0.172]`, `Top-10/yr = 4/22` vs `1/22`), while `MODEL_SEVERITY` had `24h PR=0.148` (`Top-10/yr = 2/22`) and `48h PR=0.143` (`Top-10/yr = 2/22`). On the original charter `CHI >= 10,000` target (`n = 44`), `MODEL_LOGREG` reached `PR=0.275` vs `0.217` (`ΔPR CI [-0.005, +0.156]`, `BSS = +0.050`, `Top-10/yr = 4/44` vs `1/44`).
2. **Honest Negative Results — What 24h Weather Forecasts CANNOT Predict:**
   - **Clear-sky / upstream-transmission / equipment faults (`5 of 22` elevated 2026 days, `0%` weather-model recall):** e.g., **`2026-03-17` (`58,581` core5 CHI, `237,854` customer-interruptions — repeated `8–24 min` upstream transmission trips, `0.3%` weather)** and **`2026-07-27` (`16,190` CHI, `61,354` customer-interruptions, `0.1%` weather)**. *(Note: ANEEL counts are customer-interruptions, not unique homes.)*
   - **Localized 2–5 km summer microbursts (`13–14` elevated 2026 days):** e.g., `2026-01-27` (`25,098` CHI, `CAPE 1,780`, `GFS 14.4 km/h`) fall below 13–25 km global NWP grids 24h out and require 1–3h Doppler radar nowcasting.
3. **Actionable 9-Year Santo André Enel SP Cluster Accountability Map (`2018–2026`, `Observed`):**
   - **61%–75%** of lost customer-hours in Santo André's 5 core clusters (`>=75%` SA) come from wind and trees. Customer-weighted mean outage duration (**`CAIDI`, 2024–2026**) is **`2.2h–3.9h`** per affected customer, while worst-10% individual service-drop tickets exceed **`20–22h`**.
   - Recent `2024–2025` unplanned burden (including emergency days Enel excludes from regulatory DEC):
     - **5 Core Santo André clusters (`>=75%` SA):** **Utinga** (`20.0 h/yr`, `80.5%` rows / `78.9%` CHI SA, `CAIDI 2.66h`), **Vitória** (`18.3 h/yr`, `77.4%` / `81.7%`, `CAIDI 2.88h`), **Santo André / Centro** (`15.6 h/yr`, `100%` exclusive SA, `CAIDI 2.23h`), **Capuava** (`13.3 h/yr`, `82.7%` / `90.2%`, `CAIDI 2.96h`), **Campestre** (`12.2 h/yr`, `75.7%` / `78.9%`, `CAIDI 3.89h`).
     - **Border clusters (`25–74%` SA, shown under "All 10"):** **Rio Grande / Paranapiacaba** (`32.6 h/yr` — only `29.5%` rows / `33.3%` CHI in SA), **Silvestre** (`17.6 h/yr`, `36.9%` / `36.1%`), **Meninos** (`15.8 h/yr`, `48.2%` / `64.3%`), **Nações** (`14.9 h/yr`, `29.9%` / `21.3%`), **Sertãozinho** (`10.0 h/yr`, `36.2%` / `31.8%`).
4. **Real-World Data Traps Caught & Fixed:**
   - ANEEL `2025.parquet` duplicates every row **exactly `2.00×`** (`66,492 → 33,246` via `SELECT DISTINCT *`, preserving all `28,816` distinct `2024` multi-feeder rows).
   - ANEEL `indqual-municipio.csv` mixes **Santo André / SP (`3547809`)** with **Santo André / PB (`2513851`)** and 24-city mega-cluster `3549` — both strictly excluded.
   - Open-Meteo `archive-api` without `&models=era5` defaults to `ecmwf_ifs` (which had a `2024-11-12` Cycle 49r1 soil step break); pinning `&models=era5` fixes continuity (`0.427–0.455` across `2017–2026`), caught in `v0.1` adversarial review and locked by regression test.

---

## Quick Reproduction

```bash
uv sync
uv run python scripts/fetch_aneel.py        # Sequential ANEEL 2017-2026 Parquets -> data/raw/
uv run python scripts/fetch_weather.py      # Open-Meteo Previous Runs + true &models=era5
uv run python scripts/build_outage_panel.py # Harmonized 2018-2026 panel + cluster ranking + 7 ISEs
uv run python src/train_and_evaluate.py     # Strict <=2025 training + unseen 2026 & 2025 eval
uv run python scripts/export_web_data.py    # Static bundle + dated live snapshot -> web/data.js
uv run pytest -q && uv run python scripts/verify_pipeline.py
```

Open `web/index.html` locally (or `python3 -m http.server 8000` → `http://localhost:8000/web/?lang=pt`).

---

## Documentation

- [`RESEARCH_CHARTER.md`](RESEARCH_CHARTER.md) — Epistemic taxonomy, pre-registered protocol & Protocol Amendment Log
- [`docs/SOURCES.md`](docs/SOURCES.md) — Primary URLs, schema reconciliation (`2018–2025` vs `2026`), and data quirks
- [`experiments/registry.md`](experiments/registry.md) — Complete ledger (all 6 models, 95% CIs, matched Top-10/yr, all 7 ISEs & 22-day post-mortem)
- [`docs/DISCUSSION_1_PITCH.md`](docs/DISCUSSION_1_PITCH.md) — Ready-to-post summary for Tokens4Humanity Discussion #1
- [`AGENTS.md`](AGENTS.md) — Non-negotiable engineering & zero-leakage invariants

## License

Code & documentation: [Apache-2.0](LICENSE). Upstream datasets remain under their respective public licenses (see [NOTICE](NOTICE)).
