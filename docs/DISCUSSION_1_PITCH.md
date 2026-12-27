# Draft Reply for Tokens4Humanity Discussion #1 (Energy)

**Target thread:** https://github.com/orgs/Tokens4Humanity/discussions/1

---

Hi everyone — I built an open, 100%-real-data seed implementation for **Santo André, SP, Brazil (`IBGE 3547809`, Enel Distribuição São Paulo — 369,650 active customers)** following the exact Discussion #1 protocol (pre-registered threshold, strictly archived pre-event forecasts, unseen later test period, and honest missed-event / false-alarm reporting against a simple wind-only baseline).

- **Repo (Apache-2.0):** `https://github.com/patrickpassosb/santo-andre-energy`
- **Live bilingual interactive viewer (EN / PT-BR):** `https://patrickpassosb.github.io/santo-andre-energy/web/?lang=en`

### 1. Best Public Data Pairing Found (Zero Hindsight Leakage, Zero City Hall Wait)

1. **Outage Archive (Observed, `2018–2026`):** ANEEL's national Parquet archive (`interrupcoes-de-energia-eletrica-{2018..2026}.parquet`, updated `2026-12-14`, covering `2026` through Oct 31) + `indqual-municipio.csv` + `evento-situacao-emergencia.csv` + `geowatch`'s live Enel SP feed.
   - **Two major real-data traps caught & documented:**
     - ANEEL's `2025.parquet` duplicates every single row **exactly `2.00×`** (`66,492 → 33,245` unique unplanned rows in Santo André) — deduplicated deterministically.
     - ANEEL's municipality map has a Paraíba homonym (`Santo André / PB 2513851`) and a 24-city mega-cluster (`3549`) — both excluded, with sensitivity checked across 5 core Santo André clusters (`≥75%` SA), the 100%-exclusive cluster `12973`, and `2026`'s direct `CodMunicipioIBGE == 3547809`.
     - We explicitly **retain** ANEEL expurgated emergency/critical days (`Dia Crítico` / `Situação de Emergência`), since those are the real major blackouts.
2. **Archived Pre-Event Weather Forecasts (Observed, `2024-01-20` – present):** Open-Meteo's **Previous Model Runs API** (`gfs_seamless` + `icon_seamless` `_previous_day1` and `_previous_day2`, verified distinct from `day0` with mean `|day1 - day0| = 3.69 km/h`) + **ERA5 antecedent soil moisture & prior rainfall strictly lagged `<= D - L`** (wet soil weakens tree roots 2–5×).

### 2. Pre-Registered Target & Strict Chronological Results

Locked IEEE Std 1366 `2.5-beta` Major Event Day threshold strictly on `2020–2025` (`T_MED = 13.28 min/day`, ~70k customer-hours) plus a plain elevated-disruption threshold (`>= 15,000` customer-hours ≈ 5,000 homes out for 3h). All models and High/Watch alert cutoffs (`~10/yr` and `~25/yr` budgets) were frozen on training OOF before scoring unseen future years once:

- **Unseen Full Year `2025` (`365` days, `8` MED days / `4` episodes, trained on `2024`):**
  - **24h lead:** Multi-model physics Ridge (`GFS + ICON + CAPE + wet soil`) improved PR-AUC **`0.455 → 0.503`** (ROC `0.849 → 0.900`) and cut High-Alert false alarms **11×** (`1.0` FA/yr vs `11.0` FA/yr for GFS wind-only, catching `3/8` days / `2/4` episodes).
  - **48h lead:** PR-AUC improved **`0.437 → 0.557`** while cutting High-Alert false alarms in half (`6.0` vs `12.0` FA/yr, `4/8` days / `2/4` episodes).
  - *Honest caveat:* 1-year Platt probability scaling hurt Brier (`0.0212` vs `0.0159`) despite much better ranking and false-alarm efficiency.
- **Unseen `2026` Holdout (`2026-01-01..2026-10-31`, `304` days, trained on `2024–2025`):**
  - Strict `T_MED` had only **`n = 1`** day in Jan–Oct 2026 (`2026-01-19`, `26,150` homes, `91%` weather — missing Nov–Dec storm peak): our physics model caught it **`1/1`** at High Alert (`8.4` FA/yr) at both **24h and 48h**, while GFS wind-only missed it (`0/1` at High Alert).
  - Across all **`22` elevated 2026 days (`>= 15k CHI`)**, High Alert (`6.0` FA/yr) caught **`3 of 4` official 2026 ANEEL Emergency storms that hit Santo André** (`Jan 19`, `Sep 1`, `Sep 11` [50,504 homes]; missed `ISE 01` on `Jan 8`) vs **`1 of 4`** for wind-only.

### 3. Honest Failure Analysis (Where Weather Models Stop Working)

Of the `22` elevated days in `2026`, `18–19` did not fire High Alert 24h early:
- **`5` non-weather blackouts (`0%` recall):** e.g., `2026-03-17` (`237,854` homes, `0%` weather, clear sky) and `2026-07-27` (`61,354` homes, `0%` weather).
- **`13–14` localized summer microbursts / aftermath tails:** e.g., `2026-01-27` (`17,784` homes, `CAPE 1,780`, `GFS 14.4 km/h`) — 2–5 km convective cells below 13–25 km global weather grids 24h out (needs 1–3h radar nowcasting).

Happy to expand this across all 24 Enel SP municipalities (and align live ingestion directly with `Tokens4Humanity/geowatch`) if this looks like a strong starting point for a repo!
