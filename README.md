# Santo André Power Outage Early Warning (`santo-andre-energy`)

Open, reproducible power-outage early-warning study for **Santo André, SP, Brazil (`IBGE 3547809`, Enel Distribuição São Paulo)** built for [Tokens4Humanity Discussion #1 (Energy)](https://github.com/orgs/Tokens4Humanity/discussions/1).

- **Live interactive viewer (PT-BR):** https://patrickpassosb.github.io/santo-andre-energy/web/?lang=pt
- **Live interactive viewer (EN):** https://patrickpassosb.github.io/santo-andre-energy/web/?lang=en
- **Data status:** **100% real primary public data** (`Observed`) — zero synthetic volumes, zero hindsight weather leakage.

![Santo André Energy Web Viewer (Desktop)](docs/figures/web-desktop.png)

---

## Key Findings (Strict Out-of-Sample Evaluation)

1. **Major windstorm blackouts CAN be warned 24h–48h early — and adding a second weather model (`ICON`) + thunderstorm energy (`CAPE`) + observed prior wet soil (`<= D - L`) beats a simple wind-only rule:**
   - **Unseen full-year `2025` (`365` days, `8` IEEE 1366 Major Event Days / `4` episodes, trained strictly on `2024`):**
     - **24h lead:** `MODEL_SEVERITY` raises PR-AUC from `0.455 → 0.503` (ROC `0.849 → 0.900`) and cuts High-Alert false alarms **11×** (`1.0` false alarm/year vs. `11.0` for GFS wind-only, catching `3/8` MED days / `2/4` episodes).
     - **48h lead:** PR-AUC rises from `0.437 → 0.557` with **half the false alarms** (`6.0` vs. `12.0` FA/year, catching `4/8` days / `2/4` episodes).
     - *Honest calibration note:* When trained on only 1 year (`2024`), 1D Platt probabilities slightly degraded Brier score on `2025` (`0.0212` vs `0.0159`) despite superior ranking and far fewer false alarms.
   - **Unseen `2026` holdout (`2026-01-01..2026-10-31`, `304` days, trained strictly on `2024–2025`):**
     - **Strict IEEE 1366 `2.5-beta` MED (`T_MED = 13.28 min/day`, `n = 1` day — Jan–Oct omits Nov–Dec peak storm season):** `MODEL_SEVERITY` & `MODEL_LOGREG` caught **`1/1`** (`2026-01-19`, `26,150` homes, `91%` weather) at High Alert (`8.4` FA/yr) at both 24h and 48h, while `BASE_WIND` missed it (`0/1` at High Alert, because GFS predicted only `44.6 km/h` while ICON saw `50.0 km/h` + `CAPE 660` + saturated soil `0.41`). *Note: `n = 1` alone is not statistically significant.*
     - **Elevated disruption days (`>= 15,000 CHI` ≈ 5,000 homes out for 3h, `n = 22` days / `21` episodes):** At High Alert (`6.0` FA/yr), `MODEL_SEVERITY` caught **`3 of 4` official 2026 ANEEL Emergency storms that hit Santo André** (`2026-01-19`, `2026-09-01`, `2026-09-11` — `50,504` homes!; missed `ISE 01` on `2026-01-08`) vs. **`1 of 4`** for `BASE_WIND`.
2. **Honest Negative Results — What 24h Weather Forecasts CANNOT Predict:**
   - **Clear-sky grid / third-party faults (`5 of 22` elevated 2026 days):** e.g., **`2026-03-17` (`237,854` homes, `0%` weather)** and **`2026-07-27` (`61,354` homes, `0%` weather)** — `0%` recall for any weather model.
   - **Localized 2–5 km summer microbursts (`13–14` elevated 2026 days):** e.g., `2026-01-27` (`17,784` homes, `CAPE 1,780`, `GFS 14.4 km/h`) fall below 13–25 km global weather grids 24h out and require 1–3h Doppler radar nowcasting.
3. **Actionable 9-Year Santo André Enel SP Cluster Accountability Map (`2018–2026`):**
   - **61%–75%** of all lost customer-hours in Santo André's 5 core clusters come from wind and trees, with 90th-percentile restoration exceeding **20–22 hours**.
   - Worst recent full-year (`2024–2025`) unplanned outage burden (including critical storm days Enel excludes from regulatory DEC): **Rio Grande / Paranapiacaba** (`32.6 h/yr`), **Utinga** (`20.0 h/yr`, `80.5%` SA), **Vitória** (`18.3 h/yr`, `77.4%` SA), and **Santo André / Centro** (`15.6 h/yr`, `100%` exclusive SA).
4. **Two Real-World ANEEL Data Traps Caught & Fixed:**
   - ANEEL's national `interrupcoes-energia-eletrica-2025.parquet` duplicates every row **exactly `2.00×`** (`66,492 raw → 33,245 unique` in Santo André); fixed deterministically across all years.
   - ANEEL's `indqual-municipio.csv` includes both **Santo André / SP (`3547809`)** and **Santo André / PB (`2513851`)**, plus a 24-city concession-wide bucket (`3549`) — both strictly excluded.

---

## Quick Reproduction

```bash
uv sync
uv run python scripts/fetch_aneel.py        # Sequential ANEEL 2017-2026 Parquets -> data/raw/
uv run python scripts/fetch_weather.py      # Open-Meteo Previous Runs (2024-2026) + ERA5 (2017-2026)
uv run python scripts/build_outage_panel.py # Harmonized 2018-2026 daily panel + cluster ranking
uv run python src/train_and_evaluate.py     # Strict <=2025 training + unseen 2026 & 2025 eval
uv run python scripts/export_web_data.py    # Static bundle -> web/data.js
uv run pytest -q && uv run python scripts/verify_pipeline.py
```

Open `web/index.html` locally (or `python3 -m http.server 8000` → `http://localhost:8000/web/?lang=pt`).

---

## Documentation

- [`RESEARCH_CHARTER.md`](RESEARCH_CHARTER.md) — Epistemic taxonomy and pre-registered protocol
- [`docs/SOURCES.md`](docs/SOURCES.md) — Primary URLs, schema reconciliation (`2018–2025` vs `2026`), and data quirks
- [`experiments/registry.md`](experiments/registry.md) — Full experiment ledger, baselines, and 2026 missed-event post-mortem
- [`docs/DISCUSSION_1_PITCH.md`](docs/DISCUSSION_1_PITCH.md) — Ready-to-post summary for Tokens4Humanity Discussion #1
- [`AGENTS.md`](AGENTS.md) — Non-negotiable engineering & zero-leakage invariants

## License

Code & documentation: [Apache-2.0](LICENSE). Upstream datasets remain under their respective public licenses (see [NOTICE](NOTICE)).
