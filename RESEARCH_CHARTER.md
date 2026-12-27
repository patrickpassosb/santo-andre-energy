# Research Charter — Santo André Power Outage Early Warning (`Tokens4Humanity #1`)

## 1. Research Question

> **Can we predict major Enel SP power outage days in Santo André 24 to 48 hours before they happen using strictly public pre-event weather forecasts and observed antecedent soil/rainfall conditions — and beat a simple wind-only rule?**

## 2. Epistemic Taxonomy (Tokens4Humanity Standard)

Every quantitative claim in this repository carries an explicit status:
- **`Observed`**: Direct measurements from primary government/meteorological archives (ANEEL `2017–2026` interruption Parquets, `indqual-municipio.csv`, `evento-situacao-emergencia.csv`, Open-Meteo Previous Runs & ERA5 archives, live Enel SP feed).
- **`Measured`**: Deterministic aggregates computed directly from observed inputs (10-year Santo André cluster outage hours, daily SAIDI/CHI, IEEE 1366 `2.5-beta` `T_MED`).
- **`Demonstrated (Out-of-Sample)`**: Strict future-holdout (`2026`) backtest performance of models and thresholds frozen on `<= 2025` history.
- **`Hypothesized`**: Physical or operational mechanisms not directly measured by ANEEL (e.g., individual street-tree root failure vs. feeder aging).
- **`Falsified`**: Approaches tested and shown to fail or add no reliable skill over the simple weather-only baseline (including clear-day non-weather equipment failures).
- **`Unknown`**: Variables missing from public records (e.g., Enel SP internal crew staffing, feeder switching topology, or tree-pruning schedules).

## 3. Pre-Registered Protocol (Locked Before Inspecting `2026` Test Results)

1. **Region:** Santo André, SP (`IBGE 3547809`, Enel SP CNPJ `61695227000193`).
   - Primary historical continuity lens (`2017–2026`): the **18** Santo André-serving Enel SP distribution clusters (explicitly excluding the 24-city mega-bucket `3549` and Santo André / PB `2513851`).
   - Sensitivity lenses: (i) the **3** 100%-exclusive Santo André clusters (`11129`, `11130`, `12973`), and (ii) `2026`'s direct equipment-level `CodMunicipioIBGE == 3547809`.
2. **Event Definition:** Unplanned interruptions (`Não Programada`), retaining ALL ANEEL emergency/critical-day expurgated rows (`Situação de Emergência`, `Dia Crítico`), aggregated by BRT onset day into daily Customer-Hours Interrupted (`CHI`) and daily `SAIDI` (minutes per active customer).
   - **Primary Major Outage Day (`MED`):** IEEE Std 1366 `2.5-beta` threshold $T_{\text{MED}} = \exp(\alpha + 2.5\beta)$ computed strictly on `2020–2025` positive daily SAIDI (`<= 2025`).
   - **Plain-Language Sensitivity Target:** Daily `CHI >= 10,000` customer-hours in the 18 Santo André clusters (≈ 5,000 households out for 2 hours).
3. **Chronological Split:**
   - **Train & threshold calibration:** `2024-01-20` through `2025-12-31` (blocked temporal cross-validation only).
   - **Single-shot unseen holdout test:** `2026-01-01` through the last complete reporting month in ANEEL `2026.parquet` (trailing partial reporting days dropped automatically so reporting lag never corrupts labels).
4. **Baselines & Metrics:**
   - **Baseline 0 (Simple weather-only):** `gfs_day1_gust_max >= T_gust` (threshold chosen strictly on `2024–2025`).
   - **Baseline 1 (Climatology):** Monthly historical base rate from `<= 2025`.
   - Report at both **24h (`day1`)** and **48h (`day2`)** lead times: caught events, named missed events (with root cause), false alarms/year, Precision, Recall, F1, PR-AUC, Brier Score, Brier Skill Score vs. baselines, and 7-day block-bootstrap 95% confidence intervals.
