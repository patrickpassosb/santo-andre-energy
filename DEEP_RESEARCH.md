# Deep Research Report: Santo André Power Outage Early Warning (`Tokens4Humanity Discussion #1`)

> **Archival note:** This file preserves the initial pre-build `v0.1` research brief (`2026-12-27`). For the current `v0.2.1` protocol amendments (`A1–A3`, `&models=era5`, completed-day lags `<= D - L - 1`, and all 7 `2026` ISE events), see [`RESEARCH_CHARTER.md`](RESEARCH_CHARTER.md) and [`docs/SOURCES.md`](docs/SOURCES.md).

**Date:** 2026-12-27  
**Target Question:** https://github.com/orgs/Tokens4Humanity/discussions/1  
**Target Region:** Santo André, SP, Brazil (`IBGE 3547809`, concessionaire **Enel Distribuição São Paulo**, CNPJ `61695227000193`, **`369,650`** live active consumer units verified `2026-12-27`).

See the full canonical report & appendices in the session artifact, and follow every verified constraint below when executing the build:

## Key Verified Primary Facts (`2026-12-27`)
1. **ANEEL Outages (`2017–2026` Parquet):** `https://dadosabertos.aneel.gov.br/api/3/action/package_show?id=interrupcoes-de-energia-eletrica-nas-redes-de-distribuicao` (`2026` updated `2026-12-14`).
   - **Download rule:** ANEEL's nginx returns `HTTP 503` on parallel HTTP range reads (DuckDB `httpfs`); download each Parquet file **once sequentially** into gitignored `data/raw/` with polite retries, then query locally with DuckDB.
   - **Breaking schema shift in Jan 2026:** `2017–2025` uses `NumCPFCNPJ`, `IdeConjuntoUnidadeConsumidora`, `DscTipoInterrupcao`, `NumUnidadeConsumidora`, `NumConsumidorConjunto`, `FatGeradorInterrupcao`, `IdeMotivoExpurgo`; `2026` uses `NumCNPJDistribuidora`, `CodMunicipioIBGE` (`3547809`), `CodConjUnidadeConsumidora`, `DscConjuntoUnidadeConsumidora`, `DscFatoGeradorTipo/Origem/Causa/Detalhe`, `QtdConsumidoresAfetados`, `QtdConsumidoresAtivos`, `DscMotivoExpurgo`, `CodEvento`.
   - **Never drop expurgated rows (`IdeMotivoExpurgo` = `3` Emergência or `6` Dia Crítico):** those ARE the major blackouts.
2. **Geographic Boundary Hygiene (`indqual-municipio.csv`, `2026-12-05`):**
   - Filter strictly by **`CodMunicipio == 3547809`** (never by string `"Santo André"` — avoids `Santo André / PB 2513851`).
   - Exclude mega-cluster **`3549`** (24-city Enel SP concession-wide bucket).
   - Retain **18** Santo André-serving clusters: **3 exclusive to Santo André (`11129`, `11130`, `12973`)** + **15 Grande ABC border clusters**.
   - Evaluate `2026` holdout on **all three geographic lenses**: (a) 18 Santo André clusters (apples-to-apples continuity with `2024–2025`), (b) 3 Santo André-exclusive clusters, and (c) `2026` direct `CodMunicipioIBGE == 3547809`.
3. **Zero-Leakage Weather Inputs (`2024-01-20` through `2026-12-27`):**
   - **Pre-event archived forecasts:** `https://previous-runs-api.open-meteo.com/v1/forecast` at Santo André `(-23.6639, -46.5383)` for **`gfs_seamless`** (`wind_gusts_10m`, `precipitation`, `cape` at `_previous_day1` and `_previous_day2`) and **`icon_seamless`** (`wind_gusts_10m`, `precipitation` at `_previous_day1` and `_day2`). Starts **`2024-01-20`** (NOT `2024-01-01`; `ecmwf_ifs025` has `0/24` gusts — do not use it).
   - **Observed antecedent soil moisture & prior rainfall:** `https://archive-api.open-meteo.com/v1/archive` (`soil_moisture_0_to_7cm`, `soil_moisture_7_to_28cm`, `precipitation`) strictly lagged **`<= D - L`** (before forecast issue time — zero leakage!).
4. **Live Enel SP Feed (`geowatch` parity):** `https://www.enel.com.br/content/enel-br/pt-saopaulo/megamenu/Informativos/mapa-falta-de-luz.html` (`id="faltaEnergiaTableData"`, `IdMunicipio == 3547809`, `ClientesTotais == 369,650`).
5. **Pre-Registered Target & Strict Split:**
   - Compute IEEE Std 1366 `2.5-beta` Major Event Day threshold $T_{\text{MED}} = \exp(\alpha + 2.5\beta)$ **strictly on historical training years (`2017–2025`) BEFORE touching `2026`**, alongside a plain-language household/CHI sensitivity threshold.
   - Train & calibrate thresholds strictly on **`2024-01-20` – `2025-12-31`** (blocked temporal CV); test strictly once on unseen **`2026`** (verified to contain 6 official Enel SP emergency events in `evento-situacao-emergencia.csv`).
   - Compare every candidate model against **Baseline 0 (simple weather-only wind-gust threshold calibrated on `2024–2025`)** and **Baseline 1 (seasonal climatology)** on warning lead time (`24h` vs `48h`), caught vs. missed major events (named list with causes!), false alarms/year, precision/recall, PR-AUC, Brier Skill Score, and block-bootstrap 95% CIs.
6. **UX & Adversarial Review Rule:**
   - Pure static bilingual PT-BR/EN `web/index.html` (zero build step, zero runtime CDN deps, native PT-BR comma decimals): dead-simple upfront view (live/latest 48h Santo André risk + plain "how many real 2026 storms we caught 24h early vs missed vs false alarms" + 10-year worst Santo André Enel clusters ranking), with the complete technical audit, schema notes, every 2026 major event row, and failure analysis collapsed in a bottom `<details>` drawer.
   - Verify desktop & mobile headless Chromium screenshots visually, and run an independent read-only adversarial review before publishing!
