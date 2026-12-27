# Experiment Registry — `santo-andre-energy` (v0.1)

All experiments enforce strict causal pre-event inputs (`previous-runs-api` `_previous_day{L}` + ERA5 soil/rainfall strictly lagged `<= D - L`), zero `2026` leakage, and identical `2024–2025` alert-budget quantiles (`High Alert ≈ 10/yr`, `Watch ≈ 25/yr`).

---

## 1. Pre-Registered Target Thresholds (Frozen Strictly on `2020–2025`)

| Lens | Clusters Included | Calibration Window | `alpha` (`ln SAIDI`) | `beta` (`ln SAIDI`) | `T_MED` (`min/day`) | Median Day (`min/day`) | MED Days (`2020–2025`) | MED Days (`2024–2025`) |
|---|---|---|---:|---:|---:|---:|---:|---:|
| **`core5` (Primary)** | `SANTO ANDRÉ, CAPUAVA, UTINGA, VITÓRIA, CAMPESTRE` (`≥75%` SA, ~321k UCs) | `2020-01-01..2025-12-31` | `-0.689` | `1.310` | **`13.28`** | `0.50` | `23` | `13` (`7` eps) |
| **`excl1`** | `12973 SANTO ANDRÉ` (`100%` SA, ~54k UCs) | `2020-01-01..2025-12-31` | `-1.699` | `2.153` | **`39.75`** | `0.15` | `9` | `5` |
| **`all10`** | All 10 SA clusters (`≥25%` SA) | `2020-01-01..2025-12-31` | `-0.379` | `1.138` | **`11.78`** | `0.66` | `29` | `15` |
| **`ibge26` (Exact `2026` Muni)** | All Enel SP rows with `CodMunicipioIBGE == 3547809` | Frozen from `core5` `T_MED` | — | — | **`13.28`** | — | — | — |
| **Plain Elevated (`core5`)** | Daily `CHI >= 15,000` (≈ 5,000 homes out for 3h) | Pre-registered | — | — | `~2.80` | `0.50` | `181` | `77` (`54` eps) |

---

## 2. Strict Chronological Out-of-Sample Results

### A. Unseen Full Year `2025` Forward-Chain (`Train 2024-01-20..2024-12-31` → `Test 2025-01-01..2025-12-31`, `365` days, `8` MED days / `4` episodes, `T_MED_2024 = 12.40 min/day`)

| Lead | Model | PR-AUC | ROC-AUC | Brier | BSS vs Wind | High Alert (`TP/FN` · `FA/yr` · `Ep Onset`) | Watch Alert (`TP/FN` · `FA/yr` · `Ep Onset`) |
|---|---|---:|---:|---:|---:|---|---|
| **24h** | `BASE_WIND` (GFS gust only) | `0.455` | `0.849` | `0.0159` | `0.000` | `4/4` · `11.0 FA/yr` · `2/4` | `5/3` · `22.0 FA/yr` · `3/4` |
| **24h** | **`MODEL_SEVERITY`** (GFS+ICON+CAPE+Soil) | **`0.503`** | **`0.900`** | `0.0212` | `-0.335` | **`3/5` · `1.0 FA/yr` · `2/4`** | `4/4` · `13.0 FA/yr` · `2/4` |
| **48h** | `BASE_WIND` (GFS gust only) | `0.437` | `0.920` | `0.0169` | `0.000` | `4/4` · `12.0 FA/yr` · `2/4` | `6/2` · `19.0 FA/yr` · `3/4` |
| **48h** | **`MODEL_SEVERITY`** (GFS+ICON+CAPE+Soil) | **`0.557`** | `0.914` | `0.0213` | `-0.262` | **`4/4` · `6.0 FA/yr` · `2/4`** | `5/3` · `13.0 FA/yr` · `2/4` |

*(Honest disclosure: On the 1-year `2024` training set, Platt probability calibration slightly over-estimated probabilities on `2025`, worsening Brier even while improving PR-AUC and cutting High-Alert false alarms by 2×–11×.)*

### B. Unseen `2026` Holdout (`Train 2024–2025` → `Test 2026-01-01..2026-10-31`, `304` days — excludes Nov–Dec 2026 peak storm season)

| Experiment | Model | PR-AUC | ROC-AUC | Brier | BSS vs Wind | High Alert (`TP/FN` · `FA/yr` · `Ep`) | Watch Alert (`TP/FN` · `FA/yr` · `Ep`) |
|---|---|---:|---:|---:|---:|---|---|
| **`med_24h`** (`n=1`) | `BASE_CLIM` (monthly rate) | `0.008` | `0.647` | `0.0033` | `+0.440` | `0/1` · `0.0` · `0/1` | `0/1` · `0.0` · `0/1` |
| **`med_24h`** (`n=1`) | `BASE_WIND` (GFS 24h gust) | `0.050` | `0.937` | `0.0060` | `0.000` | `0/1` · `8.4` · `0/1` | `1/0` · `33.6` · `1/1` |
| **`med_24h`** (`n=1`) | **`MODEL_SEVERITY`** | **`0.125`** | **`0.977`** | `0.0041` | **`+0.313`** | **`1/0` · `8.4` · `1/1`** | **`1/0` · `25.2` · `1/1`** |
| **`med_24h`** (`n=1`) | `MODEL_LOGREG` | `0.111` | `0.974` | `0.0051` | `+0.140` | `1/0` · `10.8` · `1/1` | `1/0` · `20.4` · `1/1` |
| **`med_24h`** (`n=1`) | `MODEL_HGB` | `0.071` | `0.957` | `0.0046` | `+0.221` | `0/1` · `13.2` · `0/1` | `1/0` · `22.8` · `1/1` |
| **`med_48h`** (`n=1`) | `BASE_WIND` (GFS 48h gust) | `0.036` | `0.916` | `0.0055` | `0.000` | `0/1` · `13.2` · `0/1` | `1/0` · `37.2` · `1/1` |
| **`med_48h`** (`n=1`) | **`MODEL_SEVERITY`** | `0.100` | `0.970` | `0.0042` | `+0.237` | **`1/0` · `13.2` · `1/1`** | `1/0` · `38.4` · `1/1` |
| **`med_48h`** (`n=1`) | `MODEL_LOGREG` | **`0.125`** | **`0.977`** | `0.0047` | `+0.145` | **`1/0` · `9.6` · `1/1`** | `1/0` · `28.8` · `1/1` |
| **`elev_24h`** (`n=22`) | `BASE_CLIM` | `0.102` | `0.636` | `0.0666` | `+0.052` | `1/21` · `32.4` · `1/21` *(monthly tie)* | `1/21` · `32.4` · `1/21` |
| **`elev_24h`** (`n=22`) | `BASE_WIND` (GFS 24h gust) | `0.155` | `0.599` | `0.0702` | `0.000` | `1/21` · `7.2` · `1/21` | `4/18` · `30.0` · `4/21` |
| **`elev_24h`** (`n=22`) | **`MODEL_SEVERITY`** | `0.171` | `0.618` | `0.0727` | `-0.036` | **`3/19` · `6.0` · `3/21`** | `4/18` · `21.6` · `4/21` |
| **`elev_24h`** (`n=22`) | **`MODEL_LOGREG`** | **`0.177`** | `0.626` | `0.0700` | `+0.003` | **`3/19` · `7.2` · `3/21`** | `4/18` · `18.0` · `4/21` |
| **`elev_48h`** (`n=22`) | `BASE_WIND` (GFS 48h gust) | `0.150` | `0.585` | `0.0726` | `0.000` | `1/21` · `12.0` · `1/21` | `4/18` · `33.6` · `4/21` |
| **`elev_48h`** (`n=22`) | `MODEL_LOGREG` | **`0.173`** | `0.607` | `0.0798` | `-0.100` | **`4/18` · `9.6` · `4/21`** | `5/17` · `28.8` · `5/21` |

*(Geographic sensitivity on `2026` `med_24h`: identical results on `core5_primary` [`n=1`], `all10_abc` [`n=1`], and exact municipal `ibge26_exact_muni` [`n=1`, `2026-01-19` `SAIDI = 21.6 min`]; `excl1_100pct_sa` had `0` days above its `39.75 min` `T_MED` during Jan–Oct 2026.)*

---

## 3. Honest Negative Results & `2026` Missed-Event Post-Mortem

Of the **22** elevated outage days (`>= 15,000 CHI`) in `2026` (`Jan–Oct`), **17** were weather-dominated (`>= 50%` weather CHI) and **5** were non-weather faults:
- **3 of 4 official 2026 ANEEL Emergency storms that hit Santo André — CAUGHT 24h early at High Alert (`6.0 FA/yr`) by `MODEL_SEVERITY` (vs. `1 of 4` by `BASE_WIND`; missed `ISE 01` on `2026-01-08` with `6,380` homes, `CAPE 1,240`, `GFS 36.4`):**
  - `2026-01-19` (`26,150` homes, `91%` weather, `GFS 44.6 / ICON 50.0 / CAPE 660 / soil 0.41`) — **missed by GFS wind-only at High Alert**
  - `2026-09-01` (`18,711` homes, `99%` weather, `GFS 83.5 / ICON 69.1 / soil 0.40`) — caught by both
  - `2026-09-11` (`50,504` homes, `89%` weather, `GFS 50.0 / ICON 60.8 / CAPE 1,620 / soil 0.41`) — **missed by GFS wind-only at High Alert**
- **Clear-sky / non-weather blackouts (`5/22`, inherently unpredictable from weather — `0%` recall):**
  - `2026-03-17` (`237,854` homes, `0%` weather, `GFS 17.6`), `2026-07-27` (`61,354` homes, `0%` weather), `2026-09-26` (`28%` weather), `2026-03-04` (`equipment_failure`), `2026-10-14` (`overload`, `5%` weather).
- **Localized summer microbursts & storm-aftermath days (`14/22`, global 13–25 km NWP resolution ceiling):**
  - E.g. `2026-01-27` (`17,784` homes, `97%` weather, `CAPE 1,780`, `GFS 14.4 km/h`), `2026-01-08` (`CAPE 1,240`), `2026-10-24` (`CAPE 1,000`), and `2026-01-20` (aftermath continuation of the Jan 19 storm). Global 24h NWP models cannot pinpoint 2–5 km convective downbursts; closing that gap requires 1–3h Doppler radar nowcasting.
