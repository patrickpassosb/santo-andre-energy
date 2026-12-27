#!/usr/bin/env python3
"""
Harmonize ANEEL distribution interruption Parquets (2018-2026) for Santo André, SP (Enel SP):
  - Handles the breaking Jan 2026 schema change cleanly (2018-2025 vs 2026 column names).
  - Deduplicates via SELECT DISTINCT * BEFORE projection (preserves distinct multi-feeder
    rows in 2024 while fixing ANEEL's exact 2.00x full-row duplication in 2025.parquet).
  - Strictly excludes planned maintenance ('Programada'), Santo André PB (2513851), and
    24-city mega-cluster 3549.
  - RETAINS all ANEEL expurgated rows (Situação de Emergência / Dia Crítico).
  - Separates upstream transmission / external grid faults ('upstream_transmission') from
    'third_party_other'.
  - Extracts ALL official 2026 Enel SP Emergency Situations (ISE 01..07) directly from
    2026.parquet CodEvento reconciled with evento-situacao-emergencia.csv (decoded UTF-8).
  - Reports BOTH customer-weighted average duration (CAIDI = CHI / customer-interruptions)
    AND per-ticket median/P90, plus both row-share and CHI-share inside Santo André (3547809).
"""
from __future__ import annotations

import csv
import io
import json
import sys
import unicodedata
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import duckdb
import numpy as np
import pandas as pd

from src.config import (
    ALL10_CLUSTERS,
    ANEEL_YEARS,
    CLUSTER_NEIGHBORHOODS_EN,
    CLUSTER_NEIGHBORHOODS_PT,
    CORE5_CLUSTERS,
    DATA_PROC,
    DATA_RAW,
    ENEL_SP_CNPJ,
    EXCLUDED_MEGA_CLUSTERS,
    EXCLUSIVE_CLUSTERS,
    SANTO_ANDRE_IBGE,
    TEST_END,
)


def strip_accents_upper(text: str | None) -> str:
    if not text:
        return ""
    nfkd = unicodedata.normalize("NFKD", str(text))
    return "".join(c for c in nfkd if not unicodedata.combining(c)).upper().strip()


def classify_cause(cause_norm: str, expurgo_norm: str = "") -> str:
    """Map normalized ANEEL cause text into 5 transparent physical buckets."""
    if cause_norm.startswith("EXTERNA;") or expurgo_norm == "8" or "ORIGEM EXTERNA" in expurgo_norm:
        return "upstream_transmission"
    if any(k in cause_norm for k in (
        "VENTO", "ARVORE", "VEGETACAO", "DESCARGA ATMOSFERICA",
        "CHUVA", "INUNDACAO", "TEMPORAL", "GRANIZO", "MEIO AMBIENTE",
    )):
        if "ANIMAIS" in cause_norm or "QUEIMA" in cause_norm or "INCENDIO" in cause_norm:
            return "third_party_other"
        return "weather_tree_lightning"
    if "SOBRECARGA" in cause_norm:
        return "overload"
    if any(k in cause_norm for k in (
        "FALHA DE MATERIAL", "EQUIPAMENTO", "FALHA OPERACIONAL",
        "ERRO DE OPERACAO", "SERVICO MAL EXECUTADO", "MANUTENCAO EMERGENCIAL",
    )):
        return "equipment_failure"
    return "third_party_other"


def load_year_events(con: duckdb.DuckDBPyConnection, yr: int, cluster_ids: list[int]) -> tuple[pd.DataFrame, dict]:
    pq = DATA_RAW / f"interrupcoes-energia-eletrica-{yr}.parquet"
    cid_csv = ",".join(str(c) for c in cluster_ids)

    if yr <= 2025:
        raw_count = con.execute(f"""
            SELECT COUNT(*)
            FROM read_parquet('{pq}')
            WHERE CAST(NumCPFCNPJ AS BIGINT) = {int(ENEL_SP_CNPJ)}
              AND CAST(IdeConjuntoUnidadeConsumidora AS BIGINT) IN ({cid_csv})
              AND DscTipoInterrupcao = 'Não Programada'
        """).fetchone()[0]

        # SELECT DISTINCT * BEFORE projection preserves distinct multi-feeder rows while
        # removing exact full-row duplicates (e.g., ANEEL 2025 2.00x publication duplication)!
        df = con.execute(f"""
            WITH dedup AS (
                SELECT DISTINCT *
                FROM read_parquet('{pq}')
                WHERE CAST(NumCPFCNPJ AS BIGINT) = {int(ENEL_SP_CNPJ)}
                  AND CAST(IdeConjuntoUnidadeConsumidora AS BIGINT) IN ({cid_csv})
                  AND DscTipoInterrupcao = 'Não Programada'
                  AND DatInicioInterrupcao IS NOT NULL
                  AND DatFimInterrupcao IS NOT NULL
            )
            SELECT
                CAST(NumOrdemInterrupcao AS VARCHAR) AS order_id,
                CAST(IdeConjuntoUnidadeConsumidora AS BIGINT) AS cluster_id,
                TRIM(CAST(DscConjuntoUnidadeConsumidora AS VARCHAR)) AS cluster_name,
                CAST(NULL AS VARCHAR) AS ibge_muni,
                DatInicioInterrupcao AS start_ts,
                DatFimInterrupcao AS end_ts,
                CAST(NumUnidadeConsumidora AS DOUBLE) AS affected_uc,
                CAST(NumConsumidorConjunto AS DOUBLE) AS active_uc,
                CAST(DscFatoGeradorInterrupcao AS VARCHAR) AS cause_raw,
                CAST(IdeMotivoInterrupcao AS VARCHAR) AS expurgo_raw,
                CAST(NULL AS VARCHAR) AS event_code
            FROM dedup
        """).df()
    else:
        raw_count = con.execute(f"""
            SELECT COUNT(*)
            FROM read_parquet('{pq}')
            WHERE CAST(NumCNPJDistribuidora AS BIGINT) = {int(ENEL_SP_CNPJ)}
              AND (
                  CAST(CodConjUnidadeConsumidora AS BIGINT) IN ({cid_csv})
                  OR CAST(CodMunicipioIBGE AS VARCHAR) = '{SANTO_ANDRE_IBGE}'
              )
              AND DscFatoGeradorTipo = 'Não Programada'
        """).fetchone()[0]

        df = con.execute(f"""
            WITH dedup AS (
                SELECT DISTINCT *
                FROM read_parquet('{pq}')
                WHERE CAST(NumCNPJDistribuidora AS BIGINT) = {int(ENEL_SP_CNPJ)}
                  AND (
                      CAST(CodConjUnidadeConsumidora AS BIGINT) IN ({cid_csv})
                      OR CAST(CodMunicipioIBGE AS VARCHAR) = '{SANTO_ANDRE_IBGE}'
                  )
                  AND DscFatoGeradorTipo = 'Não Programada'
                  AND DatInicioInterrupcao IS NOT NULL
                  AND DatFimInterrupcao IS NOT NULL
            )
            SELECT
                CAST(CodInterrupcao AS VARCHAR) AS order_id,
                CAST(CodConjUnidadeConsumidora AS BIGINT) AS cluster_id,
                TRIM(CAST(DscConjuntoUnidadeConsumidora AS VARCHAR)) AS cluster_name,
                CAST(CodMunicipioIBGE AS VARCHAR) AS ibge_muni,
                DatInicioInterrupcao AS start_ts,
                DatFimInterrupcao AS end_ts,
                CAST(QtdConsumidoresAfetados AS DOUBLE) AS affected_uc,
                CAST(QtdConsumidoresAtivos AS DOUBLE) AS active_uc,
                CONCAT_WS(';', COALESCE(DscFatoGeradorOrigem,''), COALESCE(DscFatoGeradorTipo,''),
                          COALESCE(DscFatoGeradorCausa,''), COALESCE(DscFatoGeradorDetalhe,'')) AS cause_raw,
                CAST(DscMotivoExpurgo AS VARCHAR) AS expurgo_raw,
                CAST(CodEvento AS VARCHAR) AS event_code
            FROM dedup
        """).df()

    df["start_ts"] = pd.to_datetime(df["start_ts"])
    df["end_ts"] = pd.to_datetime(df["end_ts"])
    dur_s = (df["end_ts"] - df["start_ts"]).dt.total_seconds()
    bad_dur = int((dur_s < 0).sum())
    df["dur_hours"] = np.clip(dur_s / 3600.0, 0.0, None)
    df["affected_uc"] = df["affected_uc"].fillna(0.0).clip(lower=0.0)
    df["active_uc"] = df["active_uc"].fillna(0.0).clip(lower=0.0)
    df["chi"] = df["affected_uc"] * df["dur_hours"]
    df["date"] = df["start_ts"].dt.strftime("%Y-%m-%d")
    df["year"] = df["start_ts"].dt.year
    df["cause_norm"] = df["cause_raw"].map(strip_accents_upper)
    df["expurgo_norm"] = df["expurgo_raw"].map(strip_accents_upper)
    df["cause_bucket"] = [classify_cause(c, e) for c, e in zip(df["cause_norm"], df["expurgo_norm"])]
    df["is_expurgo_extreme"] = df["expurgo_norm"].isin({"3", "6"}) | df["expurgo_norm"].str.contains("EMERG|CRITIC", regex=True)

    df = df[(df["year"] == yr) & (df["date"] <= TEST_END)].copy()

    audit = {
        "year": yr,
        "schema": "aneel_v1_2018_2025" if yr <= 2025 else "aneel_v2_2026",
        "raw_unplanned_rows": int(raw_count),
        "dedup_rows": int(len(df)),
        "dedup_ratio": round(raw_count / max(1, len(df)), 3),
        "negative_duration_rows_clamped": bad_dur,
        "expurgo_extreme_rows_retained": int(df["is_expurgo_extreme"].sum()),
        "min_date": str(df["date"].min()) if len(df) else None,
        "max_date": str(df["date"].max()) if len(df) else None,
    }
    print(
        f"[aneel {yr}] raw={audit['raw_unplanned_rows']:6d} -> dedup={audit['dedup_rows']:6d} "
        f"({audit['dedup_ratio']:.2f}x) | expurgo_retained={audit['expurgo_extreme_rows_retained']:5d} "
        f"| {audit['min_date']}..{audit['max_date']}",
        flush=True,
    )
    return df, audit


def aggregate_lens_daily(
    events: pd.DataFrame,
    calendar_dates: pd.Series,
    lens_name: str,
    fixed_active_uc_by_year: dict[int, float] | None = None,
) -> pd.DataFrame:
    if len(events) == 0:
        raise ValueError(f"Empty events for lens {lens_name}")

    if fixed_active_uc_by_year is None:
        yr_cluster_act = events.groupby(["year", "cluster_id"])["active_uc"].max().reset_index()
        act_by_year = yr_cluster_act.groupby("year")["active_uc"].sum().to_dict()
    else:
        act_by_year = fixed_active_uc_by_year

    e = events.copy()
    e["chi_weather"] = np.where(e["cause_bucket"] == "weather_tree_lightning", e["chi"], 0.0)
    e["chi_overload"] = np.where(e["cause_bucket"] == "overload", e["chi"], 0.0)
    e["chi_equip"] = np.where(e["cause_bucket"] == "equipment_failure", e["chi"], 0.0)
    e["chi_upstream"] = np.where(e["cause_bucket"] == "upstream_transmission", e["chi"], 0.0)
    e["chi_other"] = np.where(e["cause_bucket"] == "third_party_other", e["chi"], 0.0)

    grp = e.groupby("date", sort=True)
    agg = pd.DataFrame({
        "date": grp.size().index,
        f"{lens_name}_n_events": grp.size().values,
        # Note: sum of customer-interruptions across outage rows (NOT unique households when feeders re-trip)
        f"{lens_name}_affected_uc_sum": grp["affected_uc"].sum().values,
        f"{lens_name}_chi_total": grp["chi"].sum().values,
        f"{lens_name}_chi_weather": grp["chi_weather"].sum().values,
        f"{lens_name}_chi_overload": grp["chi_overload"].sum().values,
        f"{lens_name}_chi_equip": grp["chi_equip"].sum().values,
        f"{lens_name}_chi_upstream": grp["chi_upstream"].sum().values,
        f"{lens_name}_chi_other": grp["chi_other"].sum().values,
        f"{lens_name}_med_dur_min": (grp["dur_hours"].median().values * 60.0),
        f"{lens_name}_max_dur_h": grp["dur_hours"].max().values,
        f"{lens_name}_n_expurgo_extreme": grp["is_expurgo_extreme"].sum().values,
    })

    cause_cols = [
        f"{lens_name}_chi_weather", f"{lens_name}_chi_overload",
        f"{lens_name}_chi_equip", f"{lens_name}_chi_upstream", f"{lens_name}_chi_other",
    ]
    cause_names = ["weather_tree_lightning", "overload", "equipment_failure", "upstream_transmission", "third_party_other"]
    vals = agg[cause_cols].to_numpy()
    dom_idx = np.argmax(vals, axis=1)
    agg[f"{lens_name}_dominant_cause"] = [
        cause_names[i] if vals[r, i] > 0 else "none" for r, i in enumerate(dom_idx)
    ]

    full = pd.DataFrame({"date": calendar_dates})
    full = full.merge(agg, on="date", how="left")
    num_cols = [c for c in full.columns if c not in ("date", f"{lens_name}_dominant_cause")]
    full[num_cols] = full[num_cols].fillna(0.0)
    full[f"{lens_name}_dominant_cause"] = full[f"{lens_name}_dominant_cause"].fillna("none")

    years = full["date"].str.slice(0, 4).astype(int)
    fallback_act = float(np.median(list(act_by_year.values())))
    full[f"{lens_name}_active_uc"] = years.map(lambda y: act_by_year.get(y, fallback_act))
    full[f"{lens_name}_saidi_min"] = 60.0 * full[f"{lens_name}_chi_total"] / full[f"{lens_name}_active_uc"]
    full[f"{lens_name}_weather_chi_share"] = np.where(
        full[f"{lens_name}_chi_total"] > 0,
        full[f"{lens_name}_chi_weather"] / full[f"{lens_name}_chi_total"],
        0.0,
    )
    return full


def build_cluster_vulnerability(all_events: pd.DataFrame) -> list[dict]:
    """9-year (2018-2026) accountability ranking for all 10 Santo André-serving clusters."""
    ev26 = all_events[all_events["year"] == 2026]
    sa_row_share: dict[int, float] = {}
    sa_chi_share: dict[int, float] = {}
    for cid in ALL10_CLUSTERS:
        sub = ev26[ev26["cluster_id"] == cid]
        if len(sub) > 0:
            is_sa = sub["ibge_muni"] == SANTO_ANDRE_IBGE
            sa_row_share[cid] = round(100.0 * float(is_sa.mean()), 1)
            tot_c = float(sub["chi"].sum())
            sa_chi_share[cid] = round(100.0 * float(sub.loc[is_sa, "chi"].sum()) / max(1.0, tot_c), 1)
        else:
            sa_row_share[cid] = 0.0
            sa_chi_share[cid] = 0.0

    rows = []
    for cid, cname in ALL10_CLUSTERS.items():
        sub = all_events[all_events["cluster_id"] == cid]
        active_uc_2026 = float(sub[sub["year"] == 2026]["active_uc"].max()) if (sub["year"] == 2026).any() else float(sub["active_uc"].max())
        total_chi = float(sub["chi"].sum())
        total_cust_int = float(sub["affected_uc"].sum())

        # Exact full-calendar-year unplanned SAIDI (2018-2025 & 2024-2025)
        full_sub = sub[sub["year"] <= 2025]
        yr_saidi_h = [
            float(g["chi"].sum()) / float(g["active_uc"].max())
            for _, g in full_sub.groupby("year") if float(g["active_uc"].max()) > 0
        ]
        mean_annual_saidi_h = float(np.mean(yr_saidi_h)) if yr_saidi_h else 0.0
        saidi_2024_2025_h = float(np.mean([
            float(g["chi"].sum()) / float(g["active_uc"].max())
            for _, g in full_sub[full_sub["year"] >= 2024].groupby("year") if float(g["active_uc"].max()) > 0
        ]))
        sub26 = sub[sub["year"] == 2026]
        saidi_2026_10m_h = (
            float(sub26["chi"].sum()) / float(sub26["active_uc"].max())
            if len(sub26) > 0 and float(sub26["active_uc"].max()) > 0 else 0.0
        )

        # Customer-weighted mean restoration duration (CAIDI = CHI / customer-interruptions)
        caidi_2018_2026_h = total_chi / max(1.0, total_cust_int)
        sub_recent = sub[sub["year"] >= 2024]
        caidi_2024_2026_h = float(sub_recent["chi"].sum()) / max(1.0, float(sub_recent["affected_uc"].sum()))

        weather_chi = float(sub[sub["cause_bucket"] == "weather_tree_lightning"]["chi"].sum())
        equip_chi = float(sub[sub["cause_bucket"] == "equipment_failure"]["chi"].sum())
        weather_share_pct = round(100.0 * weather_chi / max(1.0, total_chi), 1)
        equip_share_pct = round(100.0 * equip_chi / max(1.0, total_chi), 1)

        rows.append({
            "cluster_id": int(cid),
            "cluster_name": cname,
            "is_core5": cid in CORE5_CLUSTERS,
            "is_exclusive_sa": cid in EXCLUSIVE_CLUSTERS,
            "sa_2026_row_share_pct": sa_row_share[cid],
            "sa_2026_chi_share_pct": sa_chi_share[cid],
            "neighborhoods_pt": CLUSTER_NEIGHBORHOODS_PT[cid],
            "neighborhoods_en": CLUSTER_NEIGHBORHOODS_EN[cid],
            "active_customers_2026": int(round(active_uc_2026)),
            "full_years_observed_2018_2025": int(full_sub["year"].nunique()),
            "total_unplanned_events_2018_2026": int(len(sub)),
            "annual_chi_hours_2018_2025": round(float(full_sub["chi"].sum()) / max(1, full_sub["year"].nunique()), 1),
            "mean_annual_saidi_hours_2018_2025": round(mean_annual_saidi_h, 2),
            "recent_2024_2025_saidi_hours_per_cust": round(saidi_2024_2025_h, 2),
            "observed_2026_jan_oct_saidi_hours": round(saidi_2026_10m_h, 2),
            "caidi_customer_weighted_hours_2024_2026": round(caidi_2024_2026_h, 2),
            "caidi_customer_weighted_hours_2018_2026": round(caidi_2018_2026_h, 2),
            "median_ticket_restore_hours": round(float(sub["dur_hours"].median()), 2),
            "p90_ticket_restore_hours": round(float(sub["dur_hours"].quantile(0.90)), 2),
            "weather_tree_chi_share_pct": weather_share_pct,
            "equipment_chi_share_pct": equip_share_pct,
        })

    rows.sort(key=lambda r: r["recent_2024_2025_saidi_hours_per_cust"], reverse=True)
    for rank, r in enumerate(rows, start=1):
        r["vulnerability_rank"] = rank
    return rows


def build_enel_sp_2026_emergencies(all_events_2026: pd.DataFrame) -> list[dict]:
    """
    Reconcile ALL official 2026 Enel SP Emergency Situations (ISE 01..07) directly from
    2026.parquet CodEvento AND evento-situacao-emergencia.csv (decoded cleanly as UTF-8!).
    Fixes C2 (ISE 07 missing from Nov-1 CSV extract) and Minor 1 (UTF-8 mojibake).
    """
    path = DATA_RAW / "evento-situacao-emergencia.csv"
    try:
        raw = path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        raw = path.read_text(encoding="latin1")
    reader = csv.DictReader(io.StringIO(raw), delimiter=";")
    csv_meta: dict[str, dict] = {}
    for r in reader:
        cnpj = "".join(ch for ch in (r.get("NumCnpjDistribuidora") or "") if ch.isdigit()).zfill(14)
        if cnpj != ENEL_SP_CNPJ:
            continue
        code = (r.get("CodEventoSituacaoEmergencia") or "").strip()
        if not code or code in csv_meta:
            continue
        csv_meta[code] = {
            "csv_start_ts": r.get("DthInicioEvento"),
            "csv_end_ts": r.get("DthFimEvento"),
            "chi_limit_enel_sp": float((r.get("VlrChiLimiteDistribuidora") or "0").replace(",", ".")),
            "chi_total_enel_sp": float((r.get("VlrSomaChiEvento") or "0").replace(",", ".")),
            "contingency_activated": r.get("DscAcionamentoPlanoContingencia"),
            "origin": r.get("DscOrigemEvento"),
        }

    # Discover ALL non-NA CodEvento codes directly inside 2026.parquet (captures ISE 07 too!)
    ev = all_events_2026.copy()
    ev["ev_code"] = ev["event_code"].fillna("").astype(str).str.strip()
    valid_codes = sorted({c for c in ev["ev_code"].unique() if c and c.upper() != "NA" and c.upper() != "NONE"})
    all_codes = sorted(set(csv_meta.keys()) | set(valid_codes))

    out = []
    for code in all_codes:
        sub_all = ev[ev["ev_code"] == code]
        sub_sa = sub_all[sub_all["ibge_muni"] == SANTO_ANDRE_IBGE]
        sub_c5 = sub_all[sub_all["cluster_id"].isin(CORE5_CLUSTERS.keys())]
        meta = csv_meta.get(code, {})
        start_d = meta.get("csv_start_ts", "")[:10] if meta.get("csv_start_ts") else (str(sub_all["date"].min()) if len(sub_all) else None)
        end_d = meta.get("csv_end_ts", "")[:10] if meta.get("csv_end_ts") else (str(sub_all["date"].max()) if len(sub_all) else None)
        if len(sub_all) > 0:
            # Ensure date window covers actual parquet timestamps (e.g. ISE 02 extends to Jan 21 in parquet)
            start_d = min(d for d in (start_d, str(sub_all["date"].min())) if d)
            end_d = max(d for d in (end_d, str(sub_all["date"].max())) if d)

        out.append({
            "event_code": code,
            "in_aneel_emerg_csv": code in csv_meta,
            "in_2026_parquet": len(sub_all) > 0,
            "start_date": start_d,
            "end_date": end_d,
            "santo_andre_ibge_chi": round(float(sub_sa["chi"].sum()), 1),
            "santo_andre_ibge_rows": int(len(sub_sa)),
            "core5_ise_chi": round(float(sub_c5["chi"].sum()), 1),
            "chi_limit_enel_sp": meta.get("chi_limit_enel_sp"),
            "chi_total_enel_sp": meta.get("chi_total_enel_sp"),
            "contingency_activated": meta.get("contingency_activated"),
        })
    out.sort(key=lambda x: x["start_date"] or "")
    return out


def main() -> int:
    DATA_PROC.mkdir(parents=True, exist_ok=True)
    con = duckdb.connect()
    assert not (set(str(k) for k in ALL10_CLUSTERS) & EXCLUDED_MEGA_CLUSTERS)

    cluster_ids = sorted(ALL10_CLUSTERS.keys())
    frames = []
    year_audits = []
    for yr in ANEEL_YEARS:
        df_yr, audit = load_year_events(con, yr, cluster_ids)
        frames.append(df_yr)
        year_audits.append(audit)

    all_events = pd.concat(frames, ignore_index=True)
    cal = pd.Series(pd.date_range("2018-01-01", TEST_END, freq="D").strftime("%Y-%m-%d"))

    ev_core5 = all_events[all_events["cluster_id"].isin(CORE5_CLUSTERS.keys())]
    ev_excl1 = all_events[all_events["cluster_id"].isin(EXCLUSIVE_CLUSTERS)]
    ev_all10 = all_events[all_events["cluster_id"].isin(ALL10_CLUSTERS.keys())]
    ev_2026 = all_events[all_events["year"] == 2026]
    ev_ibge26 = ev_2026[ev_2026["ibge_muni"] == SANTO_ANDRE_IBGE]

    d_core5 = aggregate_lens_daily(ev_core5, cal, "core5")
    d_excl1 = aggregate_lens_daily(ev_excl1, cal, "excl1")
    d_all10 = aggregate_lens_daily(ev_all10, cal, "all10")
    cal26 = pd.Series(pd.date_range("2026-01-01", TEST_END, freq="D").strftime("%Y-%m-%d"))
    d_ibge26 = aggregate_lens_daily(ev_ibge26, cal26, "ibge26", fixed_active_uc_by_year={2026: 369_650.0})

    daily = d_core5.merge(d_excl1, on="date", how="left").merge(d_all10, on="date", how="left").merge(d_ibge26, on="date", how="left")
    daily_out = DATA_PROC / "santo_andre_daily_outages.parquet"
    daily.to_parquet(daily_out, index=False)

    vuln = build_cluster_vulnerability(ev_all10)
    (DATA_PROC / "santo_andre_cluster_vulnerability.json").write_text(
        json.dumps(vuln, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    pd.DataFrame(vuln).to_csv(DATA_PROC / "santo_andre_cluster_vulnerability.csv", index=False)

    emerg = build_enel_sp_2026_emergencies(ev_2026)
    (DATA_PROC / "enel_sp_emergency_events.json").write_text(
        json.dumps(emerg, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    manifest = {
        "built_at_utc": datetime.now(timezone.utc).isoformat(),
        "santo_andre_ibge": SANTO_ANDRE_IBGE,
        "enel_sp_cnpj": ENEL_SP_CNPJ,
        "excluded_mega_clusters": sorted(EXCLUDED_MEGA_CLUSTERS),
        "core5_clusters": CORE5_CLUSTERS,
        "exclusive_clusters": list(EXCLUSIVE_CLUSTERS),
        "all10_clusters": ALL10_CLUSTERS,
        "calendar_start": str(cal.iloc[0]),
        "calendar_end": str(cal.iloc[-1]),
        "total_calendar_days": int(len(daily)),
        "year_audits": year_audits,
        "official_enel_sp_2026_emergencies": len(emerg),
    }
    (DATA_PROC / "outage_build_manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    print(f"\nSaved {daily_out} ({len(daily)} days, 2018-01-01..{TEST_END})")
    print(f"\n=== ALL {len(emerg)} OFFICIAL 2026 ENEL SP EMERGENCIES (RECONCILED WITH 2026.PARQUET CodEvento) ===")
    for em in emerg:
        print(
            f"  {em['event_code']:22s} ({em['start_date']}..{em['end_date']}) | "
            f"SA_IBGE_CHI={em['santo_andre_ibge_chi']:9,.1f} | csv={em['in_aneel_emerg_csv']} | cont={em['contingency_activated']}"
        )
    print("\n=== TOP 10 SANTO ANDRÉ CLUSTERS (2024-2025 SAIDI, CAIDI, ROW/CHI SHARE) ===")
    for r in vuln:
        tag = "CORE5" if r["is_core5"] else "BORDER"
        print(
            f"  #{r['vulnerability_rank']:2d} [{tag:6s}] {r['cluster_name']:14s} (SA row={r['sa_2026_row_share_pct']:5.1f}% CHI={r['sa_2026_chi_share_pct']:5.1f}%) | "
            f"2024-25={r['recent_2024_2025_saidi_hours_per_cust']:5.2f} h/yr | CAIDI(24-26)={r['caidi_customer_weighted_hours_2024_2026']:.2f}h | "
            f"ticket med={r['median_ticket_restore_hours']:.2f}h p90={r['p90_ticket_restore_hours']:.1f}h"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
