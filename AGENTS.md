# AGENTS.md — Engineering Invariants for `santo-andre-energy` (v0.2.1)

This repository answers [Tokens4Humanity Discussion #1 (Energy)](https://github.com/orgs/Tokens4Humanity/discussions/1) for **Santo André, SP, Brazil (`IBGE 3547809`, Enel SP)**.

## Validation Gate (Run After Every Change)

```bash
uv run pytest -q && uv run python scripts/verify_pipeline.py
```

## Non-Negotiable Engineering Invariants

1. **No reward-hacking:** Never delete, skip, weaken, or silently tune tests, thresholds, or features to improve `2026` holdout metrics. All model selection, hyperparameter tuning, and alert-threshold calibration MUST use strictly prior training data (`<= 2025` for `2026` holdout; `2024` for `2025` forward-chain).
2. **Zero hindsight weather leakage & true ERA5 continuity:**
   - Every forecast feature predicting target day `D` at lead time `L ∈ {1, 2}` days MUST come strictly from Open-Meteo `previous-runs-api` (`_previous_day{L}`). Never use `day0` forecasts or post-event utility flags.
   - Historical archive queries MUST explicitly pin **`&models=era5`** (never Open-Meteo `best_match` / `ecmwf_ifs`) and pass the Nov-2024 soil continuity test.
   - All antecedent rainfall/soil/API features MUST be strictly completed calendar days **`<= D - L - 1`** (`shift=2` for `24h` lead, `shift=3` for `48h` lead; `todayIdx - 1` in live inference so zero future hours of "today" ever enter).
3. **Strict geography & schema hygiene:**
   - Filter strictly by **`CodMunicipio == 3547809`** (Santo André, SP) — NEVER match Santo André / PB (`2513851`).
   - Exclude 24-city mega-cluster **`3549`** from Santo André counts.
   - Deduplicate ANEEL Parquets via **`SELECT DISTINCT *`** before projection (fixing `2025`'s exact `2.00×` full-row duplication without collapsing distinct multi-feeder rows), decode `evento-situacao-emergencia.csv` as UTF-8, and retain ALL expurgated extreme rows (`Situação de Emergência` / `Dia Crítico`).
   - Report `2026` holdout sensitivity across `core5`, `excl1` (`12973`), `all10`, exact `ibge26` (`CodMunicipioIBGE == 3547809`, both MED and `>= 15,000 CHI`), and original charter `CHI >= 10,000` (see Protocol Amendment Log in `RESEARCH_CHARTER.md`).
4. **Complete, honest reporting & negative results:**
   - Always publish **ALL 6 models** (`BASE_CLIM`, `BASE_WIND`, `MODEL_SEVERITY`, `MODEL_SEVERITY_SOIL`, `MODEL_LOGREG`, `MODEL_HGB`) in every benchmark table — never drop losing rows.
   - Always report BOTH frozen OOF alert cutoffs AND **exact matched-budget `Top-10/yr` tiers**, 7-day block-bootstrap 95% CIs (guarded to `None` when `n_pos < 5`), programmatic reconciliation of **ALL 7 official 2026 ISE events (`ISE 01..07`)**, customer-interruptions (not "homes"), and customer-weighted `CAIDI` alongside per-ticket P90.
5. **Simple, zero-jargon public UI:** Keep `web/index.html` pure static HTML/CSS/JS (zero build step, zero runtime CDN deps), bilingual PT-BR + EN, dynamically driven from `web/data.js` (zero hardcoded event counts or dates, guarded against failed live snapshots), with full technical audit collapsed in `<details>`. Visually inspect desktop & mobile screenshots whenever `web/` changes.
6. **Clean repo & zero secrets:** Keep large raw national ANEEL Parquets gitignored under `data/raw/`; commit only compact processed Santo André artifacts and deterministic results. Never commit credentials or personal data.
