# Draft Reply for Tokens4Humanity Discussion #1 (Energy) — `v0.2.1`

**Target thread:** https://github.com/orgs/Tokens4Humanity/discussions/1

---

Hi everyone — I built an open, 100%-real-data seed implementation for **Santo André, SP, Brazil (`IBGE 3547809`, Enel SP — 369,650 customers)** following the Discussion #1 protocol (pre-registered IEEE `2.5-beta` threshold, strictly archived `GFS + ICON` pre-event forecasts, unseen `2025` and `2026` test periods, matched alert budgets, and adversarial audit).

- **Repo (Apache-2.0):** https://github.com/patrickpassosb/santo-andre-energy
- **Live viewer (EN / PT-BR):** https://patrickpassosb.github.io/santo-andre-energy/web/?lang=en
- **Full 6-model tables, 95% CIs & 2026 post-mortem:** [experiments/registry.md](https://github.com/patrickpassosb/santo-andre-energy/blob/main/experiments/registry.md)

### Honest Bottom Line

- **Big windstorms can be warned 24–48h early (`ROC-AUC 0.85–0.98` on major `MED` days)** — in unseen `2026` (`Jan–Oct`), 24h High Alert caught **2/5** official ANEEL emergency storms hitting Santo André (`3/5` at 48h High / 24h Watch) vs. **1/5** for a simple wind rule.
- **Simple wind rules are hard to beat on 2 years × 1 city (Open-Meteo's archived forecast API starts Jan 2024):** Across unseen `2025` (`365d`, `8` MED days / `4` episodes) and `2026` (`304d`, `22` elevated days), **no multi-feature model is yet statistically proven better than a simple `GFS >= 51 km/h` wind baseline** (all multi-feature `ΔPR-AUC` 95% CIs span zero, and matched `Top-10/yr` budgets tied `4/8` in `2025`). True ERA5 soil moisture also added no gain over a 14-day rainfall index.
- **Hard physical limits of 24h global weather:** Missed `20/22` elevated `2026` days at 24h High Alert — `5` were clear-sky upstream transmission / grid faults (`0%` recall, e.g. `2026-03-17`), and `13–15` were 2–5 km summer microbursts below global weather-grid resolution (needs 1–3h Doppler radar).

### 3 Public Data Traps Caught (Useful for Anyone Working on Brazil / Open-Meteo)

1. **ANEEL `2025.parquet` duplicates every row exactly `2.00×`** (`66,492 → 33,246` unique rows via `SELECT DISTINCT *`) — naive counts overstate 2025 Brazil outages by 100%.
2. **Open-Meteo's archive API defaults to `ecmwf_ifs`**, which has an overnight Cycle 49r1 soil-moisture drop on `2024-11-12` (`0.426 → 0.273`); pinning **`&models=era5`** eliminates it completely.
3. **Geography & hidden storms:** ANEEL's municipality table mixes `Santo André/SP (3547809)` with `Santo André/PB (2513851)` and a 24-city mega-bucket (`3549`), and its Nov-1 emergency CSV misses `ISE 07` (present in `2026.parquet`). Retaining ANEEL's expurgated emergency days is essential — they represent **`61%`** of Santo André's lost customer-hours.

### Immediately Useful Civic Output

From 9 years of ANEEL data (`2018–2026`), **`80%`** of Santo André's recent lost customer-hours (`4.19M` of `5.25M` customer-hours/yr in the 5 core areas) come from wind and trees — heavily concentrated in **Utinga (`20.0 h/yr`)**, **Vitória (`18.3 h/yr`)**, and **Santo André/Centro (`15.6 h/yr`, 100% SA)** (with customer-weighted `CAIDI 2.2–3.9h`, individual ticket `P90 > 20h`).

Happy to scale this across **all 24 Enel SP municipalities** (~10× more storm events to resolve the sample-size bottleneck, or pull historical NOAA GFS/GEFS GRIB2 archives) and plug directly into `Tokens4Humanity/geowatch` if this looks like a useful base.
