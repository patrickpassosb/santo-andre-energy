"""
Canonical constants & scientific pre-registration lock for santo-andre-energy.
All region boundaries, exclusions, and temporal splits are locked BEFORE modeling
or inspecting 2026 holdout predictions.
"""
from __future__ import annotations

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_RAW = ROOT / "data" / "raw"
DATA_PROC = ROOT / "data" / "processed"
RESULTS_DIR = ROOT / "results"
WEB_DIR = ROOT / "web"
DOCS_DIR = ROOT / "docs"
FIG_DIR = DOCS_DIR / "figures"

# Exact geography & utility identifiers (verified live 2026-12-27 from ANEEL)
SANTO_ANDRE_IBGE = "3547809"        # Santo André, SP (NEVER match Santo André PB 2513851)
SANTO_ANDRE_PB_IBGE = "2513851"
ENEL_SP_CNPJ = "61695227000193"     # Eletropaulo / Enel Distribuição São Paulo
EXCLUDED_MEGA_CLUSTERS = frozenset({"3549"})  # 24-city Enel SP concession-wide bucket

# Santo André Enel SP distribution clusters (verified via ANEEL indqual-municipio.csv + 2026 IBGE overlap)
# Lens A (Primary): 5 Core Santo André-dominant clusters (>= 75% inside SA, ~321k active UCs, continuous 2018-2026)
CORE5_CLUSTERS: dict[int, str] = {
    12973: "SANTO ANDRÉ",   # 100.0% inside Santo André (Centro / Casa Branca / Paraíso / Jardim)
    12874: "CAPUAVA",       # 82.7% inside Santo André (Capuava / Pq. Capuava / Cid. São Jorge)
    12987: "UTINGA",        # 80.5% inside Santo André (Utinga / Santa Teresinha / Camilópolis)
    13000: "VITÓRIA",       # 77.4% inside Santo André (Vila Vitória / Vila Pires / Jd. Santo André)
    12866: "CAMPESTRE",     # 75.7% inside Santo André (Campestre / Bairro Jardim / Figueiras)
}

# Lens B (Strict 100%-exclusive Santo André cluster)
EXCLUSIVE_CLUSTERS: tuple[int, ...] = (12973,)

# Lens C (Broader 10 Santo André-serving clusters >= 25% in SA, capturing ~95% of SA outages)
SECONDARY5_CLUSTERS: dict[int, str] = {
    12936: "MENINOS",       # 48.2% inside Santo André (Vila Sacadura Cabral / border)
    12976: "SILVESTRE",     # 36.9% inside Santo André (Jardim Silvestre / Vila Luzita)
    16606: "SERTÃOZINHO",   # 36.2% inside Santo André (Sertãozinho / Mauá border, active 2020+)
    12947: "NAÇÕES",        # 29.9% inside Santo André (Parque das Nações / Oratório)
    12968: "RIO GRANDE",    # 29.5% inside Santo André (Paranapiacaba / Pq. Andreense / Rio Grande)
}
ALL10_CLUSTERS: dict[int, str] = {**CORE5_CLUSTERS, **SECONDARY5_CLUSTERS}

# Plain-language neighborhood descriptions for the Santo André cluster accountability view
CLUSTER_NEIGHBORHOODS_PT: dict[int, str] = {
    12973: "Centro, Casa Branca, Paraíso, Vila Assunção",
    12874: "Capuava, Parque Capuava, Cidade São Jorge",
    12987: "Utinga, Santa Teresinha, Camilópolis, Bangú",
    13000: "Vila Vitória, Vila Pires, Jardim Santo André",
    12866: "Campestre, Bairro Jardim, Figueiras",
    12936: "Vila Sacadura Cabral e divisa Rudge Ramos",
    12976: "Jardim Silvestre, Vila Linda, Vila Luzita",
    16606: "Sertãozinho e divisa com Mauá",
    12947: "Parque das Nações, Oratório, Pq. Novo Oratório",
    12968: "Paranapiacaba, Parque Andreense, Rio Grande",
}
CLUSTER_NEIGHBORHOODS_EN: dict[int, str] = {
    12973: "Centro, Casa Branca, Paraíso, Vila Assunção",
    12874: "Capuava, Parque Capuava, Cidade São Jorge",
    12987: "Utinga, Santa Teresinha, Camilópolis, Bangú",
    13000: "Vila Vitória, Vila Pires, Jardim Santo André",
    12866: "Campestre, Bairro Jardim, Figueiras",
    12936: "Vila Sacadura Cabral & border",
    12976: "Jardim Silvestre, Vila Linda, Vila Luzita",
    16606: "Sertãozinho & Mauá border",
    12947: "Parque das Nações, Oratório, Pq. Novo Oratório",
    12968: "Paranapiacaba, Parque Andreense, Rio Grande",
}

# Santo André coordinates (Paço Municipal / central urban corridor)
SANTO_ANDRE_LAT = -23.6639
SANTO_ANDRE_LON = -46.5383
SANTO_ANDRE_TZ = "America/Sao_Paulo"

# Clean continuous ANEEL years for Enel SP (2017 has 0 Enel SP rows in ANEEL Parquet)
ANEEL_YEARS = tuple(range(2018, 2027))

# Strict chronological splits (ZERO random splitting; ZERO 2026 leakage)
IEEE_CALIB_START = "2020-01-01"   # 6-year historical window (2020-2025) for IEEE 1366 2.5-beta T_MED
IEEE_CALIB_END = "2025-12-31"
TRAIN_START = "2024-01-20"        # First complete non-null day in Open-Meteo Previous Runs (GFS + ICON)
TRAIN_END = "2025-12-31"          # 712 training days (2 full summer storm seasons)
TEST_START = "2026-01-01"         # Unseen holdout year (never touched during training or threshold tuning)
TEST_END = "2026-10-31"           # Last complete reporting month in ANEEL 2026.parquet (304 exact days)

# IEEE Std 1366 Beta method multiplier (standard 2.5*beta)
IEEE_BETA_MULT = 2.5

# Plain-language secondary threshold (Protocol Amendment A2; original charter 10k CHI also evaluated):
# >= 15,000 Customer-Hours Interrupted (CHI) in a single BRT day across core5 (~321k customers)
# ≈ equivalent to 5,000 customer-interruptions lasting 3 hours (SAIDI ≈ 2.8 min/day, ~10x normal day).
PLAIN_CHI_THRESHOLD = 15_000.0

# 14-day exponentially decayed Antecedent Precipitation Index (API) decay constant per day
API_DECAY = 0.85
