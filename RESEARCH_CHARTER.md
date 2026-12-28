# Research Charter — Santo André Power Outage Early Warning (`Tokens4Humanity #1`, v0.2.1)

## 1. Research Question

> **Can we predict major Enel SP power outage days in Santo André 24 to 48 hours before they happen using strictly public pre-event weather forecasts and strictly causal completed-day antecedent conditions — and beat a simple wind-only rule?**

## 2. Epistemic Taxonomy (Tokens4Humanity Standard)

Every quantitative claim in this repository carries an explicit status:
- **`Observed`**: Direct measurements from primary government/meteorological archives (ANEEL `2017–2026` interruption Parquets, `indqual-municipio.csv`, `evento-situacao-emergencia.csv`, Open-Meteo Previous Runs & true `&models=era5` archive, live Enel SP feed).
- **`Measured`**: Deterministic aggregates computed directly from observed inputs (9-year Santo André cluster outage hours, daily SAIDI/CHI, customer-weighted CAIDI, IEEE 1366 `2.5-beta` `T_MED`).
- **`Demonstrated (Out-of-Sample)`**: Strict future-holdout (`2025` forward-chain and `2026` holdout) backtest performance of models and thresholds frozen strictly on prior history.
- **`Hypothesized`**: Physical or operational mechanisms not directly measured by ANEEL (e.g., individual street-tree root failure vs. feeder aging).
- **`Falsified`**: Approaches tested and shown to fail or add no reliable skill over the simple wind-only baseline (including clear-day upstream transmission/equipment failures, and adding true ERA5 soil moisture over 14-day rainfall API).
- **`Unknown`**: Variables missing from public records (e.g., Enel SP internal crew staffing, feeder switching topology, or tree-pruning schedules).

## 3. Pre-Registered Protocol (v0.1 Original) & Explicit Protocol Amendment Log (v0.2)

### Original v0.1 Charter Specification (Before Inspecting `2026` Outcomes)
1. **Region:** Santo André, SP (`IBGE 3547809`, Enel SP CNPJ `61695227000193`), originally targeting the **18** Santo André-serving Enel SP distribution clusters (excluding 24-city mega-cluster `3549` and Santo André/PB `2513851`), with sensitivity on the **3** exclusive clusters (`11129`, `11130`, `12973`) and `2026` direct `CodMunicipioIBGE == 3547809`.
2. **Event Definition:** Unplanned interruptions (`Não Programada`), retaining ALL ANEEL emergency/critical-day expurgated rows (`Situação de Emergência`, `Dia Crítico`), aggregated by BRT onset day into daily Customer-Hours Interrupted (`CHI`) and daily `SAIDI` (minutes/active customer).
   - **Primary Major Outage Day (`MED`):** IEEE Std 1366 `2.5-beta` $T_{\text{MED}} = \exp(\alpha + 2.5\beta)$ computed strictly on `2020–2025` positive daily SAIDI (`<= 2025`).
   - **Plain-Language Target:** Originally daily `CHI >= 10,000` across the 18 clusters.
3. **Chronological Split:** Train & calibrate on `2024-01-20..2025-12-31` (blocked temporal CV); single-shot unseen test on `2026-01-01..last complete month` (`2026-10-31`).
4. **Baselines & Metrics:** `BASE_WIND` (`gfs_day{L}_gust_max`), `BASE_CLIM` (monthly base rate from `<= 2025`); report `24h` and `48h` PR-AUC, ROC-AUC, Brier, BSS, caught/missed events, false alarms/year, and 7-day block-bootstrap 95% CIs.

### Protocol Amendment Log (Logged Explicitly After Data Hygiene & `v0.1` Adversarial Review)
- **Amendment A1 (Geographic Lens Refinement — `CORE5` / `EXCL1` / `ALL10` / `IBGE26`):** Empirical inspection of `2017–2026` ANEEL files revealed that two listed exclusive clusters (`11129`, `11130`) have **`0` rows across all 10 years**, and 8 of the remaining 16 clusters serve `<15%` Santo André customers (primarily neighboring ABC municipalities). To avoid diluting Santo André outages with neighboring cities, the active lenses are **`core5`** (5 clusters with `>=75%` SA share: `12973, 12874, 12987, 13000, 12866`), **`excl1`** (`12973`, `100%` SA), **`all10`** (10 clusters `>=25%` SA), and **`ibge26`** (exact `2026` `CodMunicipioIBGE == 3547809`). *Disclosure:* cluster share cutoffs (`>=75%` / `>=25%`) were determined from static `2026` municipality-to-cluster metadata (`CodMunicipioIBGE`), with zero outage outcome peeking.
- **Amendment A2 (Elevated Disruption Target — `15k` Primary + `10k` Charter Sensitivity):** Because `core5` aggregates ~321k active customers, `CHI >= 15,000` (≈5,000 customer-interruptions × 3h) was adopted as the plain elevated-day lens (`n=22` in `2026`), while the original charter **`CHI >= 10,000`** (`elev10k_24h`, `n=44`) and exact municipal **`ibge26 >= 15,000`** (`n=26`) are BOTH retained and reported in full in `experiments/registry.md`.
- **Amendment A3 (True `&models=era5`, Completed-Day Lags `<= D - L - 1`, Rainfall `API` + Matched `Top-10/yr`):** `v0.1` adversarial review discovered an Open-Meteo default `ecmwf_ifs` Cycle 49r1 soil step break on `2024-11-12` and intra-day `D-1` evening rain overlap in `lag1`. `v0.2` pins `&models=era5`, lags all antecedent variables strictly to completed calendar days `<= D - L - 1` (`shift=2` for 24h, `shift=3` for 48h), uses 14-day exponentially decayed `API` (`decay=0.85`) as the live-deployable wetness feature (with true ERA5 soil moisture tested as an explicit ablation `MODEL_SEVERITY_SOIL`), guards block-bootstrap CIs for `n_pos < 5`, and reports **exact matched-budget `Top-10/yr` & `Top-25/yr` tiers** alongside frozen OOF cutoffs.
