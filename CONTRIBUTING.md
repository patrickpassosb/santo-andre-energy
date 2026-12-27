# Contributing to `santo-andre-energy`

This repository follows [Tokens4Humanity](https://github.com/Tokens4Humanity/.github/blob/main/CONTRIBUTING.md) open-science conventions under **Apache-2.0**.

## Core Scientific Rules

1. **Zero hindsight leakage:** Any predictive feature for target day `D` at lead time `L` days MUST have been publicly issued or observed strictly on or before `D - L`. Never use same-day (`day0`) forecasts, same-day ERA5 reanalysis, or post-event utility reports as model inputs.
2. **Pre-registered targets & strict chronological holdout:** Target thresholds (`T_MED`, plain CHI cutoff) and alert thresholds MUST be calibrated strictly on `<= 2025` training history before evaluating the unseen `2026` holdout period.
3. **Never drop ANEEL expurgated rows:** Rows flagged `Situação de Emergência` (`3`) or `Dia Crítico` (`6`) are excluded from utility regulatory KPIs — they ARE the extreme blackouts we are trying to predict.
4. **Honest negative results:** Always publish missed events (especially clear-day equipment failures), false alarms per year, and cases where a complex model fails to beat the simple weather-only baseline.
5. **Reproducible validation:** Run `uv run pytest -q && uv run python scripts/verify_pipeline.py` before opening a pull request.
