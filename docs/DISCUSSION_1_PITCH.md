# Tokens4Humanity Discussion #1 (Energy) — Plain-English Post

**Target thread:** https://github.com/orgs/Tokens4Humanity/discussions/1

---

I tested this for **Santo André, SP, Brazil** (`IBGE 3547809`, Enel SP — 369,650 customers) using 9 years of federal outage records (`ANEEL 2018–2026`) and real archived pre-event weather forecasts (`Open-Meteo GFS + ICON`, which start `2024-01-20`).

- **Repository (Apache-2.0):** https://github.com/patrickpassosb/santo-andre-energy
- **Interactive viewer (EN / PT-BR):** https://patrickpassosb.github.io/santo-andre-energy/web/?lang=en
- **Full tables, 95% confidence intervals & missed-day post-mortem:** [experiments/registry.md](https://github.com/patrickpassosb/santo-andre-energy/blob/main/experiments/registry.md)

### What worked — and what did not

- **Big windstorms can be spotted 24–48 hours ahead, but complex models are not yet clearly better than a simple wind rule.** In unseen full-year **2025** (8 major outage days across 4 storms, trained strictly on 2024), when capped at the same **10 alerts per year**, our multi-feature models and a simple `GFS` wind-only rule **tied exactly**: each caught **4 of 8** major outage days (**2 of 4** storms) with **6 false alarms**. Adding true ERA5 soil moisture gave no gain over 14-day prior rainfall.
- **In unseen 2026 (Jan–Oct, missing the Nov–Dec peak):** 5 of 7 official ANEEL emergencies caused heavy disruption in Santo André (`>= 15,000` customer-hours in the 5 core areas). At 24h ahead, High Alert caught **2 of 5** (`Sep 1` and `Sep 11`, 4.8 false alarms/yr) vs. **1 of 5** for wind alone; at 48h ahead (or 24h Watch), it caught **3 of 5** (adding `Jan 19`). Logistic regression caught **3 of 22** elevated days at 24h and **4 of 22** at 48h under a 10-alert budget (vs. **1 of 22** for wind alone) — encouraging, but on two years and one city, every confidence interval on the improvement over a simple `GFS >= 51 km/h` rule still crosses zero.
- **Hard ceiling of 24-hour global weather:** 20 of 22 heavily disrupted days in 2026 did not trigger a 24h High Alert — **5** were dry-day upstream transmission or equipment faults (zero weather recall, e.g. `2026-03-17`), and **13–15** were 2–5 km summer downbursts below global forecast-grid resolution (requiring 1–3h Doppler radar).

### Three real-world data traps we caught

1. **ANEEL `2025.parquet` duplicates every row exactly twice** (`66,492 → 33,246` unique rows via `SELECT DISTINCT *`). Naive counts double 2025 outages nationwide.
2. **Open-Meteo's archive API defaults to `ecmwf_ifs`, not ERA5.** An `ecmwf_ifs` update on `2024-11-12` caused an overnight drop in modeled soil moisture (`0.426 → 0.273`) that artificially starved 2025 alerts in our first draft; pinning **`&models=era5`** eliminates it.
3. **Hidden storms and boundary traps:** ANEEL's municipality map mixes `Santo André/SP (3547809)` with `Santo André/PB (2513851)` and a 24-city mega-bucket (`3549`), and its Nov-1 emergency CSV omits `ISE 07` (present in `2026.parquet`). Keeping ANEEL's expurgated emergency days is critical — they account for **61%** of Santo André's lost customer-hours.

### What is already useful today

Putting Enel SP's expurgated storm days back into 9 years of ANEEL records (`2018–2026`) gives a clear neighborhood accountability map: **80%** of Santo André's recent lost hours (`4.19M` of `5.25M` customer-hours/yr across the 5 core areas) come from wind and trees — led by **Utinga** (`20.0 h/yr`), **Vitória** (`18.3 h/yr`), and **Santo André/Centro** (`15.6 h/yr`, 100% inside the city), with average outages of **2.2–3.9 h** per affected customer and worst-10% individual tickets exceeding **20 h**.

The code is reproducible (`uv run pytest` + independent read-only adversarial audit passed with 0 critical/serious/moderate findings). If you open a repository for this question, I am happy to expand the same pipeline across **all 24 Enel SP municipalities** (~10× more storm episodes to test whether multi-feature models genuinely beat wind alone) and align live ingestion with `Tokens4Humanity/geowatch`.
