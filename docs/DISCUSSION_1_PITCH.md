# Draft Reply for Tokens4Humanity Discussion #1 (Energy) — `v0.2.1`

**Target thread:** https://github.com/orgs/Tokens4Humanity/discussions/1

---

Hi everyone — I built and adversarially audited an open, 100%-real-data seed implementation (`v0.2.1`) for **Santo André, SP, Brazil (`IBGE 3547809`, Enel Distribuição São Paulo — 369,650 active customers)** following the Discussion #1 protocol (pre-registered threshold, strictly archived pre-event forecasts, unseen later test periods, matched alert-budget comparisons, 7-day block-bootstrap 95% CIs, and honest negative results against a simple wind-only baseline).

- **Repo (Apache-2.0):** `https://github.com/patrickpassosb/santo-andre-energy`
- **Live bilingual viewer (EN / PT-BR):** `https://patrickpassosb.github.io/santo-andre-energy/web/?lang=en`

### 1. Public Data Pairing & Three Real-World Traps Caught

1. **Outages (`Observed`, `2018–2026`):** ANEEL's national Parquet archive (`interrupcoes-de-energia-eletrica-{2018..2026}.parquet`, updated `2026-12-14`, covering `2026` through Oct 31) + `indqual-municipio.csv` + `evento-situacao-emergencia.csv` + `geowatch`'s live Enel SP feed.
   - **Trap 1 (`2025` `2.00×` duplication):** ANEEL's `2025.parquet` duplicates every row exactly `2.00×` (`66,492 → 33,246` unique rows via `SELECT DISTINCT *`, preserving all `28,816` distinct `2024` multi-feeder rows). `2017.parquet` has `0` Enel SP rows.
   - **Trap 2 (Geography & expurgos):** `indqual-municipio.csv` mixes `Santo André / SP (3547809)` with `Santo André / PB (2513851)` and a 24-city mega-cluster (`3549`) — both excluded. All ANEEL expurgated storm rows (`Dia Crítico` / `Situação de Emergência`) are **retained**.
2. **Pre-Event Weather (`Observed`, `2024-01-20`–present):** Open-Meteo's **Previous Model Runs API** (`gfs_seamless` + `icon_seamless` `_previous_day1` and `_previous_day2`, mean `|day1 - day0| = 3.69 km/h`) + true **`&models=era5`** rainfall/soil archive lagged strictly to **completed calendar days `<= D - L - 1`** (so morning forecasts never peek at `D-1` evening rain).
   - **Trap 3 (Open-Meteo default `ecmwf_ifs` soil break):** Calling `archive-api` without `&models=era5` defaults to `ecmwf_ifs`, whose Cycle 49r1 upgrade on `2024-11-12` caused an overnight soil drop (`0.426 → 0.273`) that artificially skewed `2024→2025` alert thresholds in our `v0.1` draft. Catching this in adversarial review, pinning `&models=era5` (`0.427–0.455` steady across `2017–2026`), and switching to a 14-day rainfall Antecedent Precipitation Index (`API`) with matched `Top-10/yr` comparisons fixed the artifact completely.

### 2. Honest Out-of-Sample Verdict (`v0.2.1`)

**Headline conclusion:** Major synoptic windstorms **are** predictable 24h–48h early (`ROC-AUC 0.85–0.98` on major `MED` days), **but on 2 years of archived forecasts, multi-feature models are NOT yet statistically proven superior to a simple GFS wind-only threshold (`BASE_WIND`)** — every multi-feature model's 7-day block-bootstrap 95% CI on `ΔPR-AUC` spans zero (while no-weather `BASE_CLIM` is significantly worse than `BASE_WIND` at 48h in `2025`: `[-0.741, -0.012]`):

- **Unseen Full Year `2025` (`365d`, `8` IEEE 1366 MED days / `4` episodes — 5 of 8 in Dec 9–13; trained strictly on `2024`):**
  - **24h:** `MODEL_SEVERITY` (`GFS + ICON + CAPE + 14d API`) lifts `ROC 0.849 → 0.920` and `PR-AUC 0.455 → 0.504` (`ΔPR 95% CI [-0.030, +0.126]`, `BSS = -0.319`), `MODEL_LOGREG` reaches `PR 0.513` (`[-0.055, +0.159]`, the only model with positive `BSS = +0.017`), and `MODEL_HGB` trails (`0.254`). At **matched `Top-10/yr` budgets, `BASE_WIND`, `MODEL_SEVERITY`, `MODEL_SEVERITY_SOIL`, and `MODEL_LOGREG` all tie (`4/8` days · `2/4` episodes · `6.0 FA/yr`)**.
  - **48h:** `MODEL_SEVERITY` reaches `PR-AUC 0.569` (`ΔPR 95% CI [-0.103, +0.397]`, `BSS = -0.254`) and `MODEL_LOGREG` `0.539` (`[-0.074, +0.333]`, `BSS = +0.023`) vs `BASE_WIND` `0.437`; **matched `Top-10/yr` again ties (`4/8` days · `2/4` episodes · `6.0 FA/yr`)** while `MODEL_HGB` trails (`0.290`, `3/8`). Adding true ERA5 soil moisture (`MODEL_SEVERITY_SOIL`) gave zero gain over 14-day rainfall `API`.
- **Unseen `2026` Holdout (`2026-01-01..2026-10-31`, `304d` — excludes Nov–Dec storm peak; trained strictly on `2024–2025`):**
  - **All `7` official `2026` ANEEL ISE events (`ISE 01..07`, reconciled from `2026.parquet` `CodEvento`):** `5` exceeded `15,000` `core5` CHI (`ISE 01, 02, 05, 06, 07`). At `24h` High Alert, `MODEL_SEVERITY` caught **`2/5`** (`ISE 05` Sep 1 + `ISE 06` Sep 11; `2/7` all ISE) vs **`1/5`** for `BASE_WIND` (`ISE 05` only); at `48h` High Alert (`12.0 FA/yr` vs `13.2` wind) and `24h` Watch, it caught **`3/5`** (adding `ISE 02` on `2026-01-19`, the sole `2026` MED day [`n=1`, CI guarded]).
  - **Elevated disruption days (`>= 15k CHI`, `n = 22` / `21` eps):** `MODEL_LOGREG` showed the strongest directional gain (`24h PR 0.188` vs `0.155`, `ΔPR CI [-0.027, +0.106]`, `Top-10/yr = 3/22` vs `1/22`; `48h PR 0.214` vs `0.150`, `ΔPR CI [-0.038, +0.172]`, `Top-10/yr = 4/22` vs `1/22`). On the original charter `>= 10k CHI` target (`n = 44`), `MODEL_LOGREG` reached `PR 0.275` vs `0.217` (`ΔPR CI [-0.005, +0.156]`, `BSS = +0.050`, `Top-10/yr = 4/44` vs `1/44`).

### 3. Honest Failure Analysis & Immediately Useful Accountability Artifact

- **Where 24h global weather stops working (`20/22` elevated `2026` days missed at 24h High Alert):**
  - **`5/22` non-weather faults (`0%` weather recall):** e.g., `2026-03-17` (`58.6k` CHI, `237.9k` customer-interruptions from repeated `8–24 min` upstream transmission trips, `0.3%` weather) and `2026-07-27` (`61.4k` customer-interruptions, `0.1%` weather).
  - **`13–15/22` localized 2–5 km summer microbursts & aftermath tails:** e.g., `2026-01-27` (`CAPE 1,780`, `GFS 14.4 km/h`), `ISE 01` (`Jan 8`), `ISE 07` (`Oct 9`) — below 13–25 km global NWP grids 24h out (requires 1–3h Doppler radar nowcasting).
- **What IS already 100% solid & actionable (`Observed`, `2018–2026`):** A 9-year Enel SP cluster vulnerability ranking for Santo André showing `61%–75%` of lost hours in the 5 core clusters (`>=75%` SA) come from wind/trees, led by **Utinga (`20.0 h/yr`, `CAIDI 2.66h`)**, **Vitória (`18.3 h/yr`, `CAIDI 2.88h`)**, and **Santo André/Centro (`15.6 h/yr`, `100%` SA, `CAIDI 2.23h`)** (with border cluster Rio Grande at `32.6 h/yr`, `33.3%` SA CHI) — useful immediately for proactive tree pruning and utility accountability.

Happy to scale this across all 24 Enel SP municipalities (which would multiply sample size ~10× to resolve the statistical-power bottleneck!) and integrate directly with `Tokens4Humanity/geowatch` if this is a helpful foundation.
