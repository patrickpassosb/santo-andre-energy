# AGENTS.md — Engineering Invariants for `santo-andre-energy`

This repository answers [Tokens4Humanity Discussion #1 (Energy)](https://github.com/orgs/Tokens4Humanity/discussions/1) for **Santo André, SP, Brazil (`IBGE 3547809`, Enel SP)**.

## Validation Gate (Run After Every Change)

```bash
uv run pytest -q && uv run python scripts/verify_pipeline.py
```

## Non-Negotiable Engineering Invariants

1. **No reward-hacking:** Never delete, skip, weaken, or silently tune tests, thresholds, or features to improve `2026` holdout metrics. All model selection, hyperparameter tuning, and alert-threshold calibration MUST use strictly `<= 2025` training data.
2. **Zero hindsight weather leakage:** Every feature predicting target day `D` at lead time `L ∈ {1, 2}` days MUST come strictly from Open-Meteo `previous-runs-api` (`_previous_day{L}`) or observed ERA5 soil moisture/rainfall strictly lagged `<= D - L`. Never use `day0` forecasts, same-day ERA5, or post-event utility flags as features.
3. **Strict geography & schema hygiene:**
   - Filter strictly by **`CodMunicipio == 3547809`** (Santo André, SP) — NEVER match Santo André / PB (`2513851`).
   - Exclude 24-city mega-cluster **`3549`** from Santo André counts.
   - Harmonize ANEEL `2017–2025` vs `2026` schemas explicitly and keep ALL ANEEL expurgated rows (`Situação de Emergência` / `Dia Crítico`) — never drop extreme blackouts.
   - Report `2026` holdout results across all three geographic lenses: (a) 18 Santo André-serving clusters, (b) 3 Santo André-exclusive clusters (`11129`, `11130`, `12973`), and (c) `2026` direct `CodMunicipioIBGE == 3547809`.
4. **Honest baselines & negative results:** Always report lead time (`24h` vs `48h`), caught events, named missed events (with root cause — weather vs non-weather equipment failure), false alarms/year, PR-AUC, Brier Skill Score, and block-bootstrap 95% CIs head-to-head against a simple wind-gust-only baseline (`Baseline 0`) and seasonal climatology (`Baseline 1`).
5. **Simple, zero-jargon public UI:** Keep `web/index.html` pure static HTML/CSS/JS (zero build step, zero runtime CDN deps), bilingual PT-BR (native comma decimals) + EN, leading with clear plain-language cards (live 48h risk, honest `2026` caught/missed proof, and 10-year worst Santo André Enel clusters) while collapsing full technical tables and caveats into a bottom `<details>` drawer. Visually inspect desktop & mobile screenshots whenever `web/` changes.
6. **Clean repo & zero secrets:** Keep large raw national ANEEL Parquets gitignored under `data/raw/`; commit only compact processed Santo André artifacts and deterministic results. Never commit credentials or personal data.
