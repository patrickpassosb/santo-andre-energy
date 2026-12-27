# Santo André Civic AI — Context Handoff & Deep Research Brief for Energy Predictor (`Tokens4Humanity #1`)

**Saved:** 2026-12-27 (BRT)  
**Owner:** Patrick Passos (Santo André, SP, Brazil)  
**Companion memory:** Also saved in Renor MCP (`patrick-smoke` workspace, scopes `global`, `project:santo-andre-traffic`, `project:santo-andre-energy`).

---

## 1. Completed Project #1 — `santo-andre-traffic` (`Tokens4Humanity Discussion #2`)

Everything below is **finished, audited, live, and pushed** — ready for Mayor Gilvan's return on **2027-01-10** and DET's LAI reply by **2027-01-26**:

- **Local repo:** `/home/patrickpassos/code/santo-andre-traffic` (branch `main`, commit `e650467`, clean working tree)
- **GitHub repo:** `https://github.com/patrickpassosb/santo-andre-traffic`
- **Live PT-BR viewer (simplified, zero-jargon):** `https://patrickpassosb.github.io/santo-andre-traffic/web/?lang=pt`
- **Live EN viewer:** `https://patrickpassosb.github.io/santo-andre-traffic/web/?lang=en`
- **Tokens4Humanity Discussion #2 comment:** `https://github.com/Tokens4Humanity/.github/discussions/2#discussioncomment-20773717` *(updated pitch draft ready in `docs/DISCUSSION_2_PITCH.md` if Patrick wants to post a follow-up)*
- **Official Santo André LAI / e-SIC request:**
  - **Protocol:** `12001820269` (filed `2026-12-26`, deadline **`2027-01-26`**, 20 business days)
  - **Requested from DET:** PlanMob 51 classified count stations, Av. Pereira Barreto enforcement sensor hourly series (1 typical non-vacation week), and live signal timing plans (cycles, phases, offsets) for peak hours.
- **Mayor Gilvan Ferreira (`@gilvanferreira.sa`) status:**
  - Replied `2026-12-26`: on vacation until **`2027-01-10`**, asked to simulate so the **trolleybus (Corredor ABD) does not lose efficiency**, and asked for Patrick's WhatsApp (Patrick sent it).
  - Simplified PT-BR page verified live (`HTTP 200`) and short message drafted to send.
- **Verified audited results (`v0.5.1`, 180 SUMO runs, 20 seeds `42..61`, audited 3× read-only by Claude Opus 5.5 High — 0 critical, 0 serious, 0 code bugs):**
  - **`EXP-02` (Pure Win / ~R$ 0 roadwork — 40 km/h NB Green Wave on 9 active signals):**
    - `−24.6%` vehicle-hours (`−26.7%` person-hours across low/mid/high occupancy)
    - **Corredor ABD segregated NB:** **`+7.4%` faster** (`19.5 → 20.9 km/h`) — zero efficiency loss
    - Cars NB: `9m 56s → 8m 04s` (`−1m 51s` over 2.4 km)
    - Side-street max queue: `−6.6%`; pedestrian wait across all 8 pure-signalized crossings: **unchanged** (`+0.7 ± 1.8 s`, null)
  - **`EXP-06` (No roadwork — Wave + TSP + shifting 15% of core-peak corridor cars `≈ 9.8%` by 15 min):**
    - `−51.6%` vehicle-hours (`−39.5%` person-hours), cars NB `9m 56s → 5m 14s`, Corredor ABD NB `+7.0%` (`20.9 km/h`), side-street queue `−5.7%`, pedestrians `+3.3 s` (`+5.1%`).
  - **Honest caveats disclosed prominently:** Hypothetical unsynced 150s baseline (`S05` spends ~63s/cycle on ITE intergreens), uncalibrated car/ped volumes awaiting DET LAI `#12001820269`, OSM omits SB ABD busway north of `S08`, `138/140` clean on fresh holdout seeds `62–81` (`~1.4%` residual rate).

---

## 2. Hard-Won Lessons & Patrick's Standing Preferences (Carry Into Project #2!)

1. **Simple, zero-jargon UI upfront — ALWAYS:**
   - Never bloat the main web page with experiment IDs (`EXP-02`), statistical acronyms (`IC 95%`, `veh-h`, `TraCI`), or walls of caveats before showing the answer.
   - Lead immediately with **plain-language value** (what it predicts / how early it warns / how much it saves / what it costs), a clean interactive visual, a 1-line honesty note, and put the **entire technical audit, tables, baselines, and failure modes inside a collapsed `<details>` drawer** at the bottom.
   - Support **PT-BR** (with native comma decimals, e.g., `7,4%`) and **EN** (`?lang=pt` / `?lang=en`), pure static HTML/CSS/JS (zero build step, zero runtime CDN deps), verified via desktop + mobile headless Chromium screenshots.
2. **Adversarial review discipline:**
   - Before sharing publicly with Igor or Mayor Gilvan, run an independent read-only adversarial audit on a different model family (e.g., Claude Opus 5.5 High) to catch data leakage, baseline gaming, schema edge cases, or overclaims.
3. **Tokens4Humanity rigor conventions:**
   - Apache-2.0 (`LICENSE`, `NOTICE`), `README.md`, `RESEARCH_CHARTER.md`, `docs/SOURCES.md`, `experiments/registry.md`, `CONTRIBUTING.md`, `AGENTS.md`, `docs/DISCUSSION_1_PITCH.md`.
   - Strict epistemic tags (`Observed`, `Measured`, `Demonstrated`, `Hypothesized`, `Falsified`, `Unknown`).
   - Publish negative results & missed storms / false alarms honestly.

---

## 3. Tokens4Humanity Discussions Audit for Santo André (`2026-12-27`)

All 7 open discussions in `https://github.com/orgs/Tokens4Humanity/discussions`:
1. **#1 Energy (`0 comments`) — NEXT PROJECT:** *Can we predict major power outages before they happen using public data?* **10/10 fit for Santo André** (Enel SP + 10 yrs public ANEEL Parquet data + archived pre-event weather forecasts; huge value for Defesa Civil, Gilvan, and Igor's `geowatch`).
2. **#2 Traffic (`1 comment` — Patrick's) — DONE:** `santo-andre-traffic` (`v0.5.1`).
3. **#7 Cost of living (`0 comments`) — DEFERRED:** *Predict 5 grocery prices 90 days ahead.* Fits Santo André via CRAISA (2024–2026 weekly 34-item local basket) + DIEESE/CEPEA, but noisier signal and much lower City Hall leverage.
4. **#3 Political spectrum test, #4 Fourier/LIGO, #5 Moon landing, #6 Reconstructing 9/11:** Not city-specific.
*(Existing Tokens4Humanity repos `geowatch` and `taxdaq` also cover Brazil and may be useful references/integration targets.)*

---

## 4. Project #2 — Santo André Power Outage Early Warning (`Tokens4Humanity Discussion #1`)

### Exact Prompt from Discussion #1
> **Can we predict major power outages before they happen using public data?**
> Choose one region and define a major outage before looking at the results. Match historical outage reports to weather forecasts that were available before each event. Use [Geowatch's source notes](https://github.com/Tokens4Humanity/geowatch/blob/main/docs/SOURCES.md) as a starting point.
> Test on a later period. Report warning time, missed events and false alarms against a simple weather-only baseline. Which region has a reliable archive of both outages and forecasts?

### Verified Live Primary Data Sources (Checked `2026-12-27` — 100% Real Data, Zero Waiting on City Hall!)

1. **ANEEL Open Data — Real Distribution Power Outages (`2017–2026`, 22 resources):**
   - CKAN API verified live: `https://dadosabertos.aneel.gov.br/api/3/action/package_show?id=interrupcoes-de-energia-eletrica-nas-redes-de-distribuicao`
   - Direct annual Parquet files for **every year 2017 through 2026** (`interrupcoes-energia-eletrica-2026.parquet` updated `2026-12-14`, ~73–424 MB/year nationwide) + both official PDF data dictionaries (`dados até dez/2025` and `dados a partir de jan/2026` — **must inspect schema differences!**).
   - Covers **Enel Distribuição São Paulo (Enel SP)** and its electrical clusters (*conjuntos elétricos*) for **Santo André** (and optionally neighboring Grande ABC / RMSP if we want regional context or transfer testing).
2. **Open-Meteo Previous Runs API — True Pre-Event Historical Forecasts (Zero Hindsight Leakage!):**
   - Verified live (`HTTP 200`, 1.7 ms) at Santo André `(-23.6639, -46.5383)`:
     `https://previous-runs-api.open-meteo.com/v1/forecast?latitude=-23.6639&longitude=-46.5383&start_date=2024-10-10&end_date=2024-10-12&hourly=wind_gusts_10m_previous_day1,precipitation_previous_day1&timezone=America/Sao_Paulo`
   - Supplies the **actual forecasts issued 1, 2, 3, 4, 5 days BEFORE each day** (`_previous_day1` .. `_previous_day5`), directly satisfying Discussion #1's core anti-leakage requirement!
3. **Igor's `Tokens4Humanity/geowatch` Reference (`docs/SOURCES.md`):**
   - Already tracks Brazil live feeds: Enel, Copel, CPFL, CEMADEN rain gauges, Defesa Civil CAP warnings (`https://idapfile.mdr.gov.br/idap/api/rss/cap`), INMET weather warnings (`https://avisos.inmet.gov.br/`), and SACE rivers.

### Key Deep-Research Questions to Resolve BEFORE Writing Any Model Code

1. **Exact ANEEL Schema & Santo André Geography Mapping:**
   - What exact column names and values identify **Enel SP** (`SigAgente` / `NumCNPJ`) and **Santo André's electrical clusters (*conjuntos elétricos*)** (`IdeConjUndConsumidoras` / `DscConjUndConsumidoras`) in both the pre-2025 and Jan-2026 Parquet schemas?
   - Do Santo André's ANEEL *conjuntos elétricos* map cleanly to Santo André neighborhoods (or spill slightly into Mauá/SBC/SCS)? Check ANEEL's official **BDGD / Conjuntos Elétricos GeoJSON/shapefile** (`dadosabertos.aneel.gov.br`)!
   - How does ANEEL encode planned maintenance (`Programada`) vs. unplanned faults (`Não Programada`), internal vs. external causes, and overlapping records (avoid double-counting simultaneous consumer-unit interrupts!)?
2. **Exact Historical Forecast Archive Depth & Coverage:**
   - How far back does Open-Meteo `previous-runs-api.open-meteo.com` have continuous non-null data for Santo André (`wind_gusts_10m_previous_day1`, `_day2`, `precipitation_previous_day1`, `cape_previous_day1`, `soil_moisture` / antecedent rain)? (Open-Meteo Previous Runs typically starts around early 2024 — check exact start date! If it starts Jan 2024, check alternative real archived forecasts like **NOAA GEFS/GFS Hindcast/AWS S3 (`noaa-gfs-bdp-pds`)**, **ECMWF Open Data**, **INMET archived warnings**, or **Defesa Civil CAP archive** so we have multi-year train + strict future test split!)
3. **Pre-Registered Definition of "Major Outage" (MUST lock BEFORE looking at test results!):**
   - Inspect training-period distribution ONLY (e.g., 2017–2024 or 2022–2024) to set a principled, transparent, city-meaningful threshold (e.g., `>= 5,000` or `>= 10,000` consumer units interrupted in a 6h/24h window in Santo André, or `>= 1%` / `>= 5%` of Santo André's ~300k consumer units, or top-1% customer-hours lost — compare standard IEEE 1366 Major Event Day `2.5-beta` methodology vs. plain household-count threshold!).
   - Verify whether famous real blackouts (Nov 3, 2023; Oct 11, 2024; Dec 2024 / 2025–2026 storms) show up clearly in ANEEL's Santo André records.
4. **Honest Baselines & Strict Leakage-Free Evaluation:**
   - **Baseline 0 (Simple weather-only threshold, required by Discussion #1):** e.g., warn whenever 24h-ahead forecasted `wind_gusts_10m >= X km/h` (tuned strictly on train split only!).
   - **Baseline 1 (Official alert baseline, if archived):** INMET / Defesa Civil storm alerts.
   - **Candidate models (trained strictly on earlier years, tested strictly on a later unseen year such as 2025–2026):** Logistic regression / Gradient-boosted trees / Physics-informed features combining:
     - **Pre-event forecast weather** (peak wind gusts, sustained wind, 1h/3h/24h rain rate, CAPE/convective gusts, wind direction)
     - **Antecedent soil saturation & wet-canopy state** (real observed rain over the prior 3–14 days — available BEFORE the storm! Wet soil + heavy gusts = fallen trees on Enel overhead wires!)
     - **Grid / cluster vulnerability** (historical feeder/cluster fault rate, urban tree-canopy density from public satellite/OSM data, seasonality/temperature load stress).
   - **Mandatory evaluation metrics (per Discussion #1):**
     - **Warning lead time** (hours before outage onset: 6h / 12h / 24h / 48h)
     - **Detection rate (recall) & Missed major events** (list every missed major outage explicitly!)
     - **False alarm rate / precision / false alarms per year**
     - **Proper scoring rules** (PR-AUC, Brier score, Skill Score vs. simple weather-only baseline)
     - **Negative results:** explicitly report non-weather outages (equipment failure on clear days) that NO weather model can predict!
5. **Dual Audience Deliverable (Igor + Mayor Gilvan / Citizens of Santo André):**
   - **For Tokens4Humanity (#1):** Fully reproducible Python (`uv`) pipeline + locked pre-registered threshold + chronological train/test backtest + honest baseline comparison + `geowatch` compatibility.
   - **For Santo André / Mayor Gilvan:** Ultra-simple, zero-jargon bilingual PT-BR/EN static web page showing:
     1. **48-hour live Enel outage risk card** (powered by live Open-Meteo forecast for Santo André!)
     2. **Neighborhood / electrical-cluster vulnerability map** (which Santo André areas suffer the most Enel outages & longest restoration times from real 2017–2026 ANEEL data — actionable for tree-pruning & generator staging!)
     3. **Simple backtest proof** (*"How many real Santo André blackouts we caught 24h early vs. missed vs. false alarms"*)
     4. Full technical audit, schemas, and failure log collapsed at the bottom.

---

## 5. Ready-to-Paste Starter Prompt for the Next Chat

Copy-paste this into a new conversation whenever you're ready to start:

```text
/deep-research Read /home/patrickpassos/code/santo-andre-energy/HANDOFF.md first.

Let's do a deep research pass to design the **Santo André Power Outage Early Warning Predictor** (`santo-andre-energy`) for Tokens4Humanity Discussion #1 (https://github.com/orgs/Tokens4Humanity/discussions/1).

Verify directly from primary sources (no guessing):
1. Inspect ANEEL's real Parquet schema (both pre-2025 and Jan-2026 data dictionaries + sample rows from 2024–2026) and find the exact Enel SP agent code and Santo André electrical clusters (conjuntos elétricos + official ANEEL GeoJSON boundaries if available).
2. Check how far back Open-Meteo `previous-runs-api.open-meteo.com` has continuous non-null forecast history for Santo André (-23.6639, -46.5383), and check backup archived pre-event forecast sources (e.g., NOAA GFS/GEFS on AWS S3, INMET/Defesa Civil archives) so we have a clean multi-year chronological train/test split with ZERO hindsight weather leakage.
3. Review IEEE 1366 Major Event Day vs. household-count definitions so we can pre-register an honest "major outage" threshold BEFORE touching the holdout test year.
4. Inspect `Tokens4Humanity/geowatch` to see how our predictor and Santo André neighborhood failure map can align cleanly with Igor's ecosystem.

Deliver a concise Deep Research report + a `/goal` loop blueprint to build, audit, and publish the repo with a dead-simple, zero-jargon PT-BR/EN web page (full technical audit collapsed at the bottom).
```
