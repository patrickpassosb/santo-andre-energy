# Santo André Power Outages (`santo-andre-energy`)

[![Santo André power outage monitor and 9-year Enel SP reliability map](docs/figures/web-desktop.png)](https://patrickpassosb.github.io/santo-andre-energy/web/?lang=en)

Can we warn Santo André 24 to 48 hours before a major Enel SP power outage using only public weather forecasts and federal outage archives?

This repository answers that question for **Santo André, SP, Brazil** (`IBGE 3547809`, 369,650 active Enel SP customers) as an open seed project for [Tokens4Humanity Discussion #1](https://github.com/orgs/Tokens4Humanity/discussions/1). Every number comes from observed federal records (`ANEEL 2018–2026`) and archived pre-event weather forecasts (`Open-Meteo 2024–2026`), with no synthetic counts and no hindsight weather leakage.

- [Open interactive viewer (English)](https://patrickpassosb.github.io/santo-andre-energy/web/?lang=en)
- [Abrir painel interativo (Português)](https://patrickpassosb.github.io/santo-andre-energy/web/?lang=pt)

The live page checks current `GFS` and `ICON` forecasts in your browser to score tomorrow's and the day-after's outage risk, alongside Enel SP's latest municipal count and a 9-year neighborhood reliability map. It is for situational awareness and research; follow Defesa Civil and Enel SP for emergency instructions.

---

## What we found

**1. Major windstorms can be spotted 24 to 48 hours early, but complex models do not yet clearly beat a simple wind rule.**

Because Open-Meteo's archive of real pre-event forecasts begins on `2024-01-20`, we have two storm seasons to train and test without cheating with hindsight weather (`2024` tested on unseen `2025`; `2024–2025` tested on unseen Jan–Oct `2026`).

- **Unseen full-year 2025** (365 days, 8 major outage days across 4 storm episodes — 5 of those days in a single Dec 9–13 storm): when capped at the same budget of **10 alerts per year**, our multi-feature models (`GFS + ICON + thunderstorm energy + 14-day prior rainfall`) and a simple `GFS` wind-only rule **tied exactly**, each catching **4 of 8** major outage days (**2 of 4** storms) with **6 false alarms**. Adding true ERA5 soil moisture added no improvement over prior rainfall.
- **Unseen 2026 (Jan–Oct)** (304 days; excludes the Nov–Dec storm peak): 5 of the 7 official 2026 ANEEL emergency storms (`ISE 01..07`) caused heavy outages in Santo André (`>= 15,000` customer-hours in the 5 core areas). At 24 hours ahead, High Alert caught **2 of 5** (`Sep 1` and `Sep 11`, with 4.8 false alarms/year) compared to **1 of 5** for wind alone (`Sep 1`). At 48 hours ahead (or 24h Watch), it caught **3 of 5**, adding the severe `Jan 19` storm.
- **Honest verdict:** Multi-feature models show slight directional gains (logistic regression caught 3 of 22 elevated 2026 days at 24h and 4 of 22 at 48h under a 10-alert budget, vs. 1 of 22 for wind alone), but across two years and one city, every confidence interval on the improvement over a simple `GFS >= 51 km/h` wind rule crosses zero. We do not call it proven. *(Full 6-model tables, confidence intervals, Brier scores, and a 1-year `2024` Fold-4 leverage note are in [`experiments/registry.md`](experiments/registry.md).)*

**2. What 24-hour weather forecasts cannot catch.**

Of 22 heavily disrupted days in Santo André during Jan–Oct 2026, 20 did not trigger a 24-hour High Alert:

- **Dry-day grid and transmission failures (5 of 22 days):** Zero weather-model recall. For example, on `2026-03-17`, repeated 8–24 minute upstream transmission trips caused 58,581 customer-hours lost (237,854 customer-interruptions) under clear skies (`0.3%` weather).
- **Small local summer downbursts (13–15 of 22 days):** Intense 2–5 km storms (such as `2026-01-27`, when convective energy was high but 24h `GFS` predicted only `14.4 km/h` gusts) fall below global weather-grid resolution and require 1–3 hour Doppler radar.

**3. Where power actually fails in Santo André (2018–2026).**

Utilities in Brazil legally exclude ("expurgate") declared emergency and critical storm days from their official reliability score (`DEC`). Putting those storm days back in reveals where the burden really sits.

Across Santo André's 5 core areas (`320,586` customers, `>= 75%` inside city limits), residents lost an average of **5.25 million customer-hours per year** in `2024–2025`. **80%** came from wind and trees (`4.19M` customer-hours/year), and **61%** (`3.18M` customer-hours/year) happened on just 6 to 7 major storm days a year.

| Area | Share in Santo André (Rows / CHI) | Avg Hours Out per Customer / Year (`2024–2025`) | Wind & Trees Share | Avg Outage per Affected Customer (`CAIDI`) | Worst-10% Individual Tickets (`P90`) |
|---|---:|---:|---:|---:|---:|
| **Utinga** *(core)* | 80.5% / 78.9% | **20.0 h/yr** | 75% | 2.7 h | 21.8 h |
| **Vitória** *(core)* | 77.4% / 81.7% | **18.3 h/yr** | 61% | 2.9 h | 22.1 h |
| **Santo André / Centro** *(100% SA)* | 100.0% / 100.0% | **15.6 h/yr** | 75% | 2.2 h | 20.3 h |
| **Capuava** *(core)* | 82.7% / 90.2% | **13.3 h/yr** | 63% | 3.0 h | 21.3 h |
| **Campestre** *(core)* | 75.7% / 78.9% | **12.2 h/yr** | 75% | 3.9 h | 20.9 h |
| *Rio Grande / Paranapiacaba (border)* | *29.5% / 33.3%* | *32.6 h/yr* | *71%* | *2.4 h* | *22.3 h* |

*(Full 10-area table including border clusters Silvestre `17.6 h/yr`, Meninos `15.8 h/yr`, Nações `14.9 h/yr`, and Sertãozinho `10.0 h/yr` is in the interactive viewer and `data/processed/santo_andre_cluster_vulnerability.csv`.)*

---

## Three public data traps caught during audit

Anyone building energy tools with Brazilian federal archives or Open-Meteo should watch for these:

1. **ANEEL's `2025.parquet` duplicates every row exactly twice** (`66,492` raw rows → `33,246` unique rows via `SELECT DISTINCT *`). Naive counts double Brazil's 2025 outages. (`2017.parquet` has zero Enel SP rows.)
2. **Open-Meteo's archive API defaults to `ecmwf_ifs`, not ERA5.** An `ecmwf_ifs` upgrade on `2024-11-12` caused an overnight drop in modeled soil moisture (`0.426 → 0.273`), which poisoned our first draft's `2024 → 2025` alert thresholds. Pinning `&models=era5` explicitly fixes continuity (`0.427–0.455` across `2017–2026`).
3. **Geography and emergency-file mismatches.** ANEEL's municipality table includes a homonym city (`Santo André, Paraíba — 2513851`) and a 24-city mega-bucket (`3549`), both excluded here. ANEEL's Nov-1 emergency CSV also omits `ISE 07` (`Oct 2026`), which appears in `2026.parquet`.

---

## Reproduce from scratch

Requires Python 3.12+ and [`uv`](https://docs.astral.sh/uv/):

```bash
uv sync
uv run python scripts/fetch_aneel.py        # Download ANEEL 2017-2026 Parquets -> data/raw/
uv run python scripts/fetch_weather.py      # Download Open-Meteo Previous Runs + &models=era5
uv run python scripts/build_outage_panel.py # Build 2018-2026 daily panel, cluster map & 7 ISEs
uv run python src/train_and_evaluate.py     # Train on <=2025, evaluate unseen 2025 & 2026
uv run python scripts/export_web_data.py    # Export static bundle -> web/data.js
uv run pytest -q && uv run python scripts/verify_pipeline.py
```

Open `web/index.html` directly, or run `python3 -m http.server 8000` and visit `http://localhost:8000/web/?lang=en`.

## Documentation & License

- [`RESEARCH_CHARTER.md`](RESEARCH_CHARTER.md) — Epistemic rules, pre-registration, and Protocol Amendment Log
- [`docs/SOURCES.md`](docs/SOURCES.md) — Primary URLs, `2018–2025` vs `2026` schema map, and known quirks
- [`experiments/registry.md`](experiments/registry.md) — All 6 models across 2025 & 2026, 95% CIs, matched budgets, and 22-day post-mortem
- [`AGENTS.md`](AGENTS.md) — Zero-leakage and verification invariants

Code and documentation are licensed under [Apache-2.0](LICENSE). Upstream datasets remain under their respective public licenses (see [NOTICE](NOTICE)).
