# Experiment Registry — `santo-andre-energy` (`v0.2.1`)

All `v0.2.1` experiments enforce:
1. True **`&models=era5`** historical reanalysis (`3,642` complete days `2017-01-01..2026-12-21`, eliminating the `v0.1` Nov-2024 `ecmwf_ifs` Cycle 49r1 soil step break).
2. Strict **completed-day antecedent lags `<= D - L - 1`** (`shift=2` for 24h lead `_clag1`, `shift=3` for 48h lead `_clag2`) so morning forecasts never peek at `D-1` evening rain.
3. Live-deployable 14-day exponentially decayed **Antecedent Precipitation Index (`API`, `decay=0.85`)** as primary wetness feature, plus an explicit true-ERA5 soil ablation (`MODEL_SEVERITY_SOIL`).
4. Symmetric standardized 1D Platt calibration (`alpha=1e-4`), **ALL 6 models published in every benchmark table (both `2025` and `2026`)**, 7-day block-bootstrap 95% CIs (guarded to `n<5` when positives `< 5`), and **exact matched-budget `Top-10/yr` tiers** alongside frozen OOF cutoffs.

*(Window note: Full `2024–2025` contains `14` `core5` MED days, while the `2024-01-20..2025-12-31` training panel contains `13` because `2024-01-08` [`31.9 min` SAIDI, `166.6k` CHI] precedes the `2024-01-20` Open-Meteo Previous Runs wind-gust archive start.)*

---

## 1. Pre-Registered Target Thresholds (Frozen Strictly on `2020–2025`)

| Lens | Clusters Included | Calibration Window | `alpha` (`ln SAIDI`) | `beta` (`ln SAIDI`) | `T_MED` (`min/day`) | Median Day (`min/day`) | Pos Days (`2020–2025`) | Pos Days (`Train 2024-01-20..2025`) | Pos Days (`Test 2026 Jan–Oct`) |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| **`core5` MED (Primary)** | `SANTO ANDRÉ, CAPUAVA, UTINGA, VITÓRIA, CAMPESTRE` (`≥75%` SA, ~321k UCs) | `2020-01-01..2025-12-31` | `-0.689` | `1.310` | **`13.28`** | `0.50` | `23` | `13` (`7` eps) | `1` (`1` ep) |
| **`excl1` MED** | `12973 SANTO ANDRÉ` (`100%` SA, ~54k UCs) | `2020-01-01..2025-12-31` | `-1.699` | `2.153` | **`39.75`** | `0.15` | `9` | `5` | `0` |
| **`all10` MED** | All 10 SA clusters (`≥25%` SA) | `2020-01-01..2025-12-31` | `-0.379` | `1.138` | **`11.78`** | `0.66` | `29` | `15` | `1` |
| **`ibge26` MED** | Exact `CodMunicipioIBGE == 3547809` (`2026`) | Frozen from `core5` | — | — | **`13.28`** | — | — | — | `1` |
| **`core5` Elev (`≥15k CHI`)** | Daily `CHI >= 15,000` (≈5k customer-interruptions × 3h) | Amendment A2 | — | — | `~2.81` | `0.50` | `181` | `77` (`54` eps) | `22` (`21` eps) |
| **`core5` Elev (`≥10k CHI`)** | Original charter threshold `CHI >= 10,000` | Pre-registered | — | — | `~1.87` | `0.50` | `301` | `121` (`84` eps) | `44` (`34` eps) |
| **`ibge26` Elev (`≥15k CHI`)** | Exact `CodMunicipioIBGE == 3547809`, `CHI >= 15,000` | Sensitivity (M2) | — | — | `~2.43` | — | — | — | `26` |

---

## 2. Strict Chronological Out-of-Sample Results (ALL 6 Models · 95% CIs · Matched Top-10/yr)

### A. Unseen Full Year `2025` Forward-Chain (`Train 2024-01-20..2024-12-31` → `Test 2025-01-01..2025-12-31`, `365d`, `8` MED days / `4` episodes, `T_MED_2024 = 12.40 min/day`)

*(Accounting & OOF-leverage notes: (1) Multi-day outage durations are attributed to onset day, and `5` of the `8` MED days in `2025` belong to a single Dec 9–13 storm episode, so episode-level recall [`4` episodes] is reported alongside day-level recall. (2) On 1-year `2024` 5-fold blocked CV, zero-inflated `gfs_day1_gust_h45` [Folds 0–3 `mean=0.13, sd=0.75`] spikes to `14.0h` on `2024-10-25` in Fold 4 [`z = +18.51 SD`], driving `oof_raw = 3.15` [48h: `4.57`] vs. full-train max `1.52`; that single leverage outlier concentrates all `10/10` 2024 OOF High Alerts in Fold 4, inflating `cut_sev` [`1.18 → 1.50`, starving `2025` to 4 alerts] and flattening Platt scaling [`BSS = -0.319` / `-0.254`]. `2025` itself had stronger forecast gusts than `2024`. The 2-year `2024–2025` model for `2026` does not suffer this Fold-4 blowup.)*

| Lead | Model | PR-AUC (95% CI) | ΔPR vs Wind (95% CI) | ROC | Brier (`BSS vs Wind`) | Frozen High (`TP/FN` · `FA/yr` · `Ep`) | **Matched Top-10/yr (`TP/FN` · `FA/yr` · `Ep`)** | Watch (`TP/FN` · `FA/yr`) |
|---|---|---:|---:|---:|---:|---|---|---|
| **24h** | `BASE_CLIM` | `0.038 [0.009, 0.105]` | `[-0.805, +0.006]` | `0.679` | `0.0215 (-0.349)` | `0/8` · `30.0` · `0/4` | `0/8` · `10.0` · `0/4` | `0/8` · `30.0` |
| **24h** | `BASE_WIND` (GFS 24h gust) | `0.455 [0.022, 0.834]` | `ref` | `0.849` | `0.0159 (0.000)` | `4/4` · `11.0` · `2/4` | **`4/4` · `6.0` · `2/4`** | `5/3` · `22.0` |
| **24h** | `MODEL_SEVERITY` (API) | `0.504 [0.037, 0.869]` | `[-0.030, +0.126]` | `0.920` | `0.0210 (-0.319)` | `3/5` · `1.0` · `2/4` | **`4/4` · `6.0` · `2/4`** | `4/4` · `14.0` |
| **24h** | `MODEL_SEVERITY_SOIL` (ERA5 soil) | `0.472 [0.036, 0.833]` | `[-0.079, +0.097]` | `0.917` | `0.0210 (-0.318)` | `3/5` · `1.0` · `2/4` | **`4/4` · `6.0` · `2/4`** | `5/3` · `14.0` |
| **24h** | `MODEL_LOGREG` (API) | `0.513 [0.042, 0.857]` | `[-0.055, +0.159]` | `0.899` | `0.0156 (+0.017)` | `5/3` · `15.0` · `3/4` | **`4/4` · `6.0` · `2/4`** | `6/2` · `24.0` |
| **24h** | `MODEL_HGB` (API) | `0.254 [0.039, 0.710]` | `[-0.430, +0.073]` | `0.875` | `0.0205 (-0.291)` | `2/6` · `10.0` · `2/4` | `2/6` · `8.0` · `2/4` | `2/6` · `19.0` |
| **48h** | `BASE_CLIM` | `0.038 [0.009, 0.105]` | `[-0.741, -0.012]` | `0.679` | `0.0215 (-0.273)` | `0/8` · `30.0` · `0/4` | `0/8` · `10.0` · `0/4` | `0/8` · `30.0` |
| **48h** | `BASE_WIND` (GFS 48h gust) | `0.437 [0.040, 0.783]` | `ref` | `0.920` | `0.0169 (0.000)` | `4/4` · `12.0` · `2/4` | **`4/4` · `6.0` · `2/4`** | `6/2` · `19.0` |
| **48h** | `MODEL_SEVERITY` (API) | `0.569 [0.041, 0.864]` | `[-0.103, +0.397]` | `0.924` | `0.0211 (-0.254)` | `4/4` · `6.0` · `2/4` | **`4/4` · `6.0` · `2/4`** | `6/2` · `14.0` |
| **48h** | `MODEL_SEVERITY_SOIL` (ERA5 soil) | `0.568 [0.040, 0.864]` | `[-0.105, +0.397]` | `0.922` | `0.0211 (-0.254)` | `4/4` · `6.0` · `2/4` | **`4/4` · `6.0` · `2/4`** | `6/2` · `13.0` |
| **48h** | `MODEL_LOGREG` (API) | `0.539 [0.036, 0.863]` | `[-0.074, +0.333]` | `0.904` | `0.0165 (+0.023)` | `5/3` · `7.0` · `2/4` | **`4/4` · `6.0` · `2/4`** | `6/2` · `30.0` |
| **48h** | `MODEL_HGB` (API) | `0.290 [0.031, 0.699]` | `[-0.423, +0.282]` | `0.897` | `0.0203 (-0.203)` | `3/5` · `13.0` · `2/4` | `3/5` · `7.0` · `2/4` | `3/5` · `28.0` |

**Honest takeaway on `2025`:** At matched `Top-10/yr` budgets, `BASE_WIND`, `MODEL_SEVERITY`, `MODEL_SEVERITY_SOIL`, and `MODEL_LOGREG` all tie (`4/8` days, `2/4` episodes, `6.0 FA/yr`) at both 24h and 48h, while `MODEL_HGB` underperforms (`2/8` and `3/8`); every multi-feature model's `ΔPR-AUC` 95% CI vs `BASE_WIND` spans zero (while no-weather `BASE_CLIM` is significantly worse than `BASE_WIND` at 48h: `[-0.741, -0.012]`); `MODEL_LOGREG` is the only model with positive Brier Skill vs Wind (`+0.017` / `+0.023`); and true ERA5 soil adds no improvement over 14-day rainfall `API`.

### B. Unseen `2026` Holdout (`Train 2024–2025` → `Test 2026-01-01..2026-10-31`, `304d` — excludes Nov–Dec storm season)

*(Note: `BASE_CLIM` has only 12 discrete monthly base rates, causing quantile ties: on `MED` its cutoff equals December [`0.0 FA/yr` in Jan–Oct]; on `elev` its cutoff equals February [`32.4 FA/yr` on both High and Watch]. Bootstrap CIs are suppressed [`n<5`] on `med_24h`/`med_48h` where `n=1`.)*

| Experiment | Model | PR-AUC (95% CI) | ΔPR vs Wind (95% CI) | ROC | Brier (`BSS vs Wind`) | Frozen High (`TP/FN` · `FA/yr`) | **Matched Top-10/yr (`TP/FN` · `FA/yr`)** | Watch (`TP/FN` · `FA/yr`) |
|---|---|---:|---:|---:|---:|---|---|---|
| **`med_24h`** (`n=1`) | `BASE_CLIM` | `0.008 (n<5)` | `n<5` | `0.647` | `0.0033 (+0.439)` | `0/1` · `0.0` | `0/1` · `9.6` | `0/1` · `0.0` |
| **`med_24h`** (`n=1`) | `BASE_WIND` | `0.050 (n<5)` | `ref` | `0.937` | `0.0059 (0.000)` | `0/1` · `8.4` | `0/1` · `9.6` | `1/0` · `33.6` |
| **`med_24h`** (`n=1`) | `MODEL_SEVERITY` | `0.111 (n<5)` | `n<5` | `0.974` | `0.0043 (+0.285)` | `0/1` · `7.2` | `0/1` · `9.6` | `1/0` · `20.4` |
| **`med_24h`** (`n=1`) | `MODEL_SEVERITY_SOIL` | `0.125 (n<5)` | `n<5` | `0.977` | `0.0042 (+0.290)` | `0/1` · `7.2` | `1/0` · `8.4` | `1/0` · `19.2` |
| **`med_24h`** (`n=1`) | `MODEL_LOGREG` | `0.111 (n<5)` | `n<5` | `0.974` | `0.0041 (+0.317)` | `0/1` · `9.6` | `0/1` · `9.6` | `1/0` · `18.0` |
| **`med_24h`** (`n=1`) | `MODEL_HGB` | `0.036 (n<5)` | `n<5` | `0.912` | `0.0051 (+0.141)` | `0/1` · `13.2` | `0/1` · `9.6` | `0/1` · `21.6` |
| **`med_48h`** (`n=1`) | `BASE_CLIM` | `0.008 (n<5)` | `n<5` | `0.647` | `0.0033 (+0.395)` | `0/1` · `0.0` | `0/1` · `9.6` | `0/1` · `0.0` |
| **`med_48h`** (`n=1`) | `BASE_WIND` | `0.036 (n<5)` | `ref` | `0.916` | `0.0055 (0.000)` | `0/1` · `13.2` | `0/1` · `9.6` | `1/0` · `37.2` |
| **`med_48h`** (`n=1`) | `MODEL_SEVERITY` | `0.100 (n<5)` | `n<5` | `0.970` | `0.0055 (+0.009)` | `1/0` · `12.0` | `0/1` · `9.6` | `1/0` · `37.2` |
| **`med_48h`** (`n=1`) | `MODEL_SEVERITY_SOIL` | `0.091 (n<5)` | `n<5` | `0.967` | `0.0043 (+0.216)` | `1/0` · `13.2` | `0/1` · `9.6` | `1/0` · `28.8` |
| **`med_48h`** (`n=1`) | `MODEL_LOGREG` | `0.125 (n<5)` | `n<5` | `0.977` | `0.0050 (+0.084)` | `1/0` · `9.6` | `1/0` · `8.4` | `1/0` · `28.8` |
| **`med_48h`** (`n=1`) | `MODEL_HGB` | `0.053 (n<5)` | `n<5` | `0.941` | `0.0047 (+0.146)` | `0/1` · `18.0` | `0/1` · `9.6` | `1/0` · `32.4` |
| **`elev_24h`** (`n=22`) | `BASE_CLIM` | `0.102 [0.063, 0.155]` | `[-0.195, +0.034]` | `0.636` | `0.0666 (+0.052)` | `1/21` · `32.4` | `0/22` · `9.6` | `1/21` · `32.4` |
| **`elev_24h`** (`n=22`) | `BASE_WIND` | `0.155 [0.063, 0.306]` | `ref` | `0.599` | `0.0702 (0.000)` | `1/21` · `7.2` | `1/21` · `8.4` | `4/18` · `30.0` |
| **`elev_24h`** (`n=22`) | `MODEL_SEVERITY` | `0.148 [0.071, 0.315]` | `[-0.063, +0.069]` | `0.626` | `0.0729 (-0.038)` | `2/20` · `4.8` | `2/20` · `7.2` | `4/18` · `16.8` |
| **`elev_24h`** (`n=22`) | `MODEL_SEVERITY_SOIL` | `0.150 [0.070, 0.320]` | `[-0.063, +0.075]` | `0.627` | `0.0726 (-0.034)` | `2/20` · `4.8` | `3/19` · `6.0` | `4/18` · `15.6` |
| **`elev_24h`** (`n=22`) | `MODEL_LOGREG` | `0.188 [0.071, 0.354]` | `[-0.027, +0.106]` | `0.598` | `0.0739 (-0.053)` | `3/19` · `4.8` | `3/19` · `6.0` | `4/18` · `18.0` |
| **`elev_24h`** (`n=22`) | `MODEL_HGB` | `0.191 [0.071, 0.321]` | `[-0.070, +0.095]` | `0.655` | `0.0741 (-0.056)` | `3/19` · `9.6` | `2/20` · `7.2` | `3/19` · `18.0` |
| **`elev_48h`** (`n=22`) | `BASE_CLIM` | `0.102 [0.063, 0.155]` | `[-0.188, +0.034]` | `0.636` | `0.0666 (+0.083)` | `1/21` · `32.4` | `0/22` · `9.6` | `1/21` · `32.4` |
| **`elev_48h`** (`n=22`) | `BASE_WIND` | `0.150 [0.064, 0.286]` | `ref` | `0.585` | `0.0726 (0.000)` | `1/21` · `12.0` | `1/21` · `8.4` | `4/18` · `33.6` |
| **`elev_48h`** (`n=22`) | `MODEL_SEVERITY` | `0.143 [0.073, 0.285]` | `[-0.074, +0.062]` | `0.621` | `0.0798 (-0.099)` | `3/19` · `9.6` | `2/20` · `7.2` | `5/17` · `32.4` |
| **`elev_48h`** (`n=22`) | `MODEL_SEVERITY_SOIL` | `0.142 [0.073, 0.285]` | `[-0.074, +0.062]` | `0.621` | `0.0795 (-0.095)` | `3/19` · `8.4` | `2/20` · `7.2` | `5/17` · `32.4` |
| **`elev_48h`** (`n=22`) | `MODEL_LOGREG` | `0.214 [0.083, 0.384]` | `[-0.038, +0.172]` | `0.603` | `0.0799 (-0.101)` | `4/18` · `7.2` | `4/18` · `4.8` | `5/17` · `25.2` |
| **`elev_48h`** (`n=22`) | `MODEL_HGB` | `0.144 [0.081, 0.286]` | `[-0.091, +0.096]` | `0.645` | `0.0753 (-0.037)` | `3/19` · `14.4` | `2/20` · `7.2` | `5/17` · `27.6` |
| **`elev10k_24h`** (`n=44`) | `BASE_CLIM` | `0.222 [0.139, 0.346]` | `[-0.100, +0.115]` | `0.670` | `0.1198 (+0.052)` | `2/42` · `31.2` | `0/44` · `9.6` | `2/42` · `31.2` |
| **`elev10k_24h`** (`n=44`) | `BASE_WIND` | `0.217 [0.132, 0.337]` | `ref` | `0.625` | `0.1264 (0.000)` | `1/43` · `7.2` | `1/43` · `8.4` | `6/38` · `27.6` |
| **`elev10k_24h`** (`n=44`) | `MODEL_SEVERITY` | `0.252 [0.153, 0.396]` | `[-0.011, +0.101]` | `0.684` | `0.1235 (+0.023)` | `2/42` · `4.8` | `2/42` · `7.2` | `6/38` · `14.4` |
| **`elev10k_24h`** (`n=44`) | `MODEL_SEVERITY_SOIL` | `0.251 [0.152, 0.396]` | `[-0.012, +0.100]` | `0.682` | `0.1235 (+0.023)` | `2/42` · `4.8` | `3/41` · `6.0` | `6/38` · `13.2` |
| **`elev10k_24h`** (`n=44`) | `MODEL_LOGREG` | `0.275 [0.166, 0.431]` | `[-0.005, +0.156]` | `0.683` | `0.1201 (+0.050)` | `2/42` · `2.4` | `4/40` · `4.8` | `8/36` · `14.4` |
| **`elev10k_24h`** (`n=44`) | `MODEL_HGB` | `0.272 [0.166, 0.385]` | `[-0.022, +0.115]` | `0.695` | `0.1281 (-0.014)` | `3/41` · `9.6` | `2/42` · `7.2` | `6/38` · `14.4` |

### C. Exact Municipal `2026` Geographic Sensitivity (`ibge26` vs `core5` / `excl1` / `all10`)
- **`MED` (`24h` / `48h`):** `core5` (`n=1`), `all10` (`n=1`), and exact `ibge26` (`n=1`, `2026-01-19`) yield identical metrics (`24h SEV PR=0.111 vs WIND 0.050`; `48h SEV PR=0.100, High 1/1 @ 12.0 FA vs WIND 0.036, High 0/1 @ 13.2 FA`); `excl1` (`12973`) had `0` days above `39.75 min` during Jan–Oct 2026.
- **Exact municipal `ibge26 >= 15,000 CHI` (`n=26` days in Jan–Oct 2026):**
  - `24h`: `BASE_WIND` `PR=0.208`, High `2/24 (6.0 FA/yr)`, Top-10 `2/24` vs `MODEL_SEVERITY` `PR=0.205` (`ΔPR CI [-0.073, +0.075]`), High `2/24 (4.8 FA/yr)`, Top-10 `2/24`.
  - `48h`: `BASE_WIND` `PR=0.200`, High `2/24 (10.8 FA/yr)`, Top-10 `2/24` vs `MODEL_SEVERITY` `PR=0.195` (`ΔPR CI [-0.074, +0.066]`), High `4/22 (8.4 FA/yr)`, Top-10 `2/24`.

---

## 3. Programmatic Audit of ALL 7 Official `2026` ANEEL ISE Events (`ISE 01..07`)

Reconciled directly from `2026.parquet` `CodEvento` + `evento-situacao-emergencia.csv` (`ISE 07` is in `2026.parquet` but not yet in the Nov-1 CSV extract):

| Event Code | Window | SA IBGE CHI | Peak Core5 Day · CHI | `≥15k` Core5? | `MODEL_SEVERITY` 24h (High / Watch) | `MODEL_SEVERITY` 48h High | `BASE_WIND` 24h (High / Watch) |
|---|---|---:|---|---:|---|---|---|
| `ISE 01 - 01/2026 - SP` | `2026-01-07..09` | `35,851` | `2026-01-08` · `25,109` | **YES** | no / no | no | no / no |
| `ISE 02 - 01/2026 - SP` | `2026-01-12..21` | `197,993` | `2026-01-19` · `81,973` *(MED)* | **YES** | no / **YES** | **YES** | no / **YES** |
| `ISE 03 - 02/2026 - SP` | `2026-02-01..04` | `9,855` | `2026-02-01` · `4,331` | no | no / no | no | no / no |
| `ISE 04 - 03/2026 - SP` | `2026-03-06..09` | `24,760` | `2026-03-08` · `12,990` | no | no / no | no | no / no |
| `ISE 05 - 08/2026 - SP` | `2026-08-30..09-08` | `52,386` | `2026-09-01` · `29,820` | **YES** | **YES** / **YES** | **YES** | **YES** / **YES** |
| `ISE 06 - 09/2026 - SP` | `2026-09-10..15` | `67,437` | `2026-09-11` · `21,187` | **YES** | **YES** / **YES** | **YES** | no / **YES** |
| `ISE 07 - 10/2026 - SP` | `2026-10-09..18` | `44,594` | `2026-10-09` · `19,520` | **YES** | no / no | no | no / no |
| **Total (`≥15k` Core5)** | **`5` of `7` ISEs** | — | — | **`5/7`** | **`2/5` High · `3/5` Watch** (`2/7` all) | **`3/5` High** | **`1/5` High · `3/5` Watch** (`1/7` all) |

---

## 4. Honest Failure Analysis (`2026` Elevated Days Post-Mortem)

Of the **22** elevated `core5` days (`>= 15,000 CHI`) in `2026` (`Jan–Oct`), **17** were weather-dominated (`>= 50%` weather CHI) and **5** were non-weather faults:
- **Caught at `24h` High Alert (`2/22`, `4.8 FA/yr`):** `2026-09-01` (`29,820` CHI, `18,711` customer-interruptions, `98.7%` weather, `GFS 83.5 / ICON 69.1`) and `2026-09-11` (`21,187` core5 / `43,183` IBGE CHI, `50,504` customer-interruptions, `88.7%` weather, `GFS 50.0 / ICON 60.8 / CAPE 1,620` — missed by GFS wind-only at High Alert).
- **Caught at `48h` High Alert & `24h` Watch:** `2026-01-19` (`81,973` core5 / `133,282` IBGE CHI, `26,150` customer-interruptions, `90.7%` weather, sole `MED` day — dropped just below the `24h` High cutoff after the combined `v0.2` `&models=era5` + `API` + completed-day lag overhaul, while `2026-01-02` also triggered `24h` Watch).
- **Clear-sky / non-weather blackouts (`5/22`, `0%` recall for any weather model):**
  - `2026-03-17` (`58,581` CHI, `237,854` customer-interruptions from repeated `8–24 min` `upstream_transmission` trips, `0.3%` weather), `2026-07-27` (`16,190` CHI, `61,354` customer-interruptions, `upstream_transmission`, `0.1%` weather), `2026-09-26` (`third_party_other`, `27.6%` weather), `2026-03-04` (`equipment_failure`, `28.0%` weather), `2026-10-14` (`overload`, `5.1%` weather).
- **Localized 2–5 km summer microbursts & storm-aftermath days (`14–15/22`, global NWP resolution ceiling):**
  - E.g. `2026-01-27` (`25,098` CHI, `CAPE 1,780`, `GFS 14.4 km/h`), `2026-01-08` (`ISE 01`, `CAPE 1,240`, `GFS 36.4`), `2026-10-09` (`ISE 07`, `CAPE 1,470`, `GFS 19.4`), `2026-10-24` (`CAPE 1,000`, `GFS 25.9`), and `2026-01-20` (aftermath continuation of the Jan 19 storm). Closing this gap requires 1–3h Doppler radar nowcasting rather than 24h global NWP grids.
