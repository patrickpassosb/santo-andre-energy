# Sources, Schema Reconciliation & Known Data Quirks

Every primary source below was fetched and verified directly on **2026-12-27**. Code licensing (`Apache-2.0`) does not grant redistribution rights beyond each upstream dataset's license (see [`NOTICE`](../NOTICE)).

---

## 1. Observed Primary Data Sources

| Data Layer | Epistemic Label | Primary Source URL | Verified Snapshot (`2026-12-27`) | Known Quirks & Limitations |
|---|---|---|---|---|
| **Distribution Power Outages (`2017–2026`)** | `Observed` | [ANEEL Dados Abertos — Interrupções](https://dadosabertos.aneel.gov.br/dataset/interrupcoes-de-energia-eletrica-nas-redes-de-distribuicao) (CKAN API `package_show`) | 10 annual Parquet files (`73–424 MB` nationwide; `2026` updated `2026-12-14`, covering `2026-01-01..2026-10-31`) + official PDF data dictionaries (`<= 2025` and `>= 2026`). | **3 critical findings:** (1) `2017.parquet` contains `0` Enel SP rows (continuous archive starts `2018-01-01`); (2) `2025.parquet` duplicates every row **exactly `2.00×`** (`66,492 → 33,245` unique unplanned rows in our 10 clusters), fixed via deterministic deduplication; (3) ANEEL nginx returns `HTTP 503` on parallel HTTP range reads — download sequentially once via `scripts/fetch_aneel.py`. |
| **Municipality ↔ Cluster Map** | `Observed` | [ANEEL IndQual Município](https://dadosabertos.aneel.gov.br/dataset/db9c9f60-b3b5-4504-9dfe-2637922d53ce/resource/3f841488-80a8-42f2-a6ca-e0c593b228de/download/indqual-municipio.csv) | Updated `2026-12-05` (`2.18 MB`). Maps `CodMunicipio == 3547809` (Santo André, SP) to `19` cluster IDs. | Contains homonym `Santo André / PB (2513851)` (strictly excluded) and 24-city mega-cluster `3549` (strictly excluded). Of the 10 substantial Santo André clusters (`>= 25%` SA), `5` are core Santo André-dominant (`>= 75%` SA: `12973 SANTO ANDRÉ [100%]`, `12874 CAPUAVA [82.7%]`, `12987 UTINGA [80.5%]`, `13000 VITÓRIA [77.4%]`, `12866 CAMPESTRE [75.7%]`). |
| **Official Emergency Situations** | `Observed` | [ANEEL Evento Situação de Emergência](https://dadosabertos.aneel.gov.br/dataset/4788a5ec-3ce2-476d-b72a-337562e0d02d/resource/c45842cd-b870-4d81-82e3-c35d2f46855d/download/evento-situacao-emergencia.csv) | Confirms Enel SP CNPJ `61695227000193`, statutory threshold `VlrChiLimiteDistribuidora = 682,535.68` CHI, and 6 official Enel SP emergency blackouts in Jan–Sep 2026 (`ISE 01..06`). | Concession-wide Enel SP totals (24 cities); used strictly as external validation context, never as model input. |
| **Archived Pre-Event Weather Forecasts (`2024-01-20..2026-12-26`)** | `Observed` | [Open-Meteo Previous Model Runs API](https://open-meteo.com/en/docs/previous-runs-api) (`previous-runs-api.open-meteo.com`) | `1,072 / 1,072` non-null days at Santo André `(-23.6639, -46.5383)` for **`gfs_seamless`** (`wind_gusts_10m`, `precipitation`, `cape`, `temperature_2m`) and **`icon_seamless`** (`wind_gusts_10m`, `precipitation`, `temperature_2m`) at `_previous_day1` (24h) and `_previous_day2` (48h). | Non-null wind-gust archive begins **`2024-01-20`** (NOT `2024-01-01`); `ecmwf_ifs025` returns `0/24` wind gusts and is unused; `icon_day1_precip_sum` has `3/304` NaN days in 2026 (imputed strictly from 2024–2025 training median). Mean `|gfs_day1 - gfs_day0| = 3.69 km/h` proves genuine archived forecasts. |
| **Observed Antecedent Soil Moisture & Rainfall (`2017–2026`)** | `Observed` (Reanalysis) | [Open-Meteo ERA5 Archive API](https://open-meteo.com/en/docs/historical-weather-api) (`archive-api.open-meteo.com`) | `3,643` days (`2017-01-01..2026-12-22`) of hourly `soil_moisture_0_to_7cm`, `soil_moisture_7_to_28cm`, `precipitation`, `wind_gusts_10m`. | Strictly lagged `<= D - L` before forecast issuance (`lag1` for 24h, `lag2` for 48h). Note: ERA5 lags real time by ~5 days; live browser inference uses Open-Meteo's operational `past_days=8` soil/rainfall analysis (which has a minor distribution shift vs. ERA5 reanalysis — disclosed transparently). |
| **Live Current Outage Status** | `Observed` | [Enel SP Mapa de Falta de Luz](https://www.enel.com.br/content/enel-br/pt-saopaulo/megamenu/Informativos/mapa-falta-de-luz.html) (adapter from [`Tokens4Humanity/geowatch`](https://github.com/Tokens4Humanity/geowatch/blob/main/src/feeds.mjs)) | Snapshot `27/12/2026 18:00:31 BRT`: `IdMunicipio 3547809`, `369,650` active customers, `110` (`0.02%`) out. | Municipality-level current snapshot only; no historical archive on Enel's page. |

---

## 2. ANEEL Schema Reconciliation (`2018–2025` vs. `2026`)

| Harmonized Field | `2018–2025` Parquet | `2026` Parquet | Notes |
|---|---|---|---|
| Utility CNPJ | `NumCPFCNPJ` | `NumCNPJDistribuidora` | Normalized integer `61695227000193` (avoids trailing-space `SigAgente` quirks) |
| Cluster ID | `IdeConjuntoUnidadeConsumidora` | `CodConjUnidadeConsumidora` | `CORE5` = `{12973, 12874, 12987, 13000, 12866}`; `EXCL1` = `{12973}` |
| Municipality | *(absent; mapped via `indqual-municipio.csv`)* | `CodMunicipioIBGE` | `3547809` = Santo André, SP (used for exact 2026 municipal sensitivity check) |
| Interruption Type | `DscTipoInterrupcao == 'Não Programada'` | `DscFatoGeradorTipo == 'Não Programada'` | Excludes planned maintenance (`Programada`) |
| Affected / Active Customers | `NumUnidadeConsumidora` / `NumConsumidorConjunto` | `QtdConsumidoresAfetados` / `QtdConsumidoresAtivos` | Daily `CHI = sum(affected * dur_hours)`; `SAIDI_min = 60 * CHI / active` |
| Cause | `DscFatoGeradorInterrupcao` | `DscFatoGeradorOrigem/Tipo/Causa/Detalhe` | Accent-stripped & normalized into `weather_tree_lightning`, `overload`, `equipment_failure`, `third_party_other` |
| Extreme-Day Expurgo | `IdeMotivoInterrupcao` (`3`, `6`) | `DscMotivoExpurgo` + `CodEvento` | **Always retained** — expurgated emergency/critical days ARE the real blackouts! |

---

## 3. Peer-Reviewed Literature & Standards Cited

- **IEEE Std 1366 (`2.5-beta` Major Event Day Method):** $T_{\text{MED}} = \exp(\alpha + 2.5\beta)$ on 5+ years of positive daily $\ln(\text{SAIDI})$.
- **ANEEL PRODIST Módulo 8:** Regulatory definitions of `Dia Crítico`, `Situação de Emergência (ISE)`, `DEC`, `FEC`, and `DICRI`.
- **Manning et al. (*Communications Earth & Environment*):** Antecedent rainfall and soil saturation amplify wind-driven power outage risk **2× to 5×** via reduced tree root anchoring (windthrow).
- **Yang & Cerrai et al. (*Forecasting*) & MDPI (2026):** Lead-time NWP wind-gust and precipitation forecast error propagation into outage prediction models (lower lead dependence through 2–3 days, sharper degradation at 4–5 days).
