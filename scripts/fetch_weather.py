#!/usr/bin/env python3
"""
Fetch strictly causal meteorological archives for Santo André, SP (-23.6639, -46.5383):
  1. Open-Meteo Previous Model Runs API (2024-01-20 through 2026-12-27):
       - gfs_seamless: wind_gusts_10m, precipitation, cape, temperature_2m at
         lead 1 day (_previous_day1, 24-48h) and lead 2 days (_previous_day2, 48-72h)
       - icon_seamless: wind_gusts_10m, precipitation, temperature_2m at
         lead 1 day (_previous_day1) and lead 2 days (_previous_day2)
     (We also save day0 for audit/verification of forecast distinctiveness, NEVER used as
      a 24h or 48h predictor feature.)
  2. Open-Meteo ERA5 Reanalysis Archive API (2017-01-01 through 2026-12-25):
       - Observed hourly precipitation, wind_gusts_10m, soil_moisture_0_to_7cm,
         soil_moisture_7_to_28cm, temperature_2m.
     Used strictly with lag >= L days (observed BEFORE forecast issuance — zero leakage!)
     for antecedent soil saturation & prior cumulative rainfall.
  3. Live Enel SP snapshot for Santo André (IBGE 3547809) for offline web fallback.

Saves deterministic daily Parquet/CSV tables under data/processed/weather_*.parquet
and metadata to data/processed/weather_manifest.json.
"""
from __future__ import annotations

import html as html_mod
import json
import re
import time
import urllib.request
from datetime import date, datetime, timezone
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
PROC_DIR = ROOT / "data" / "processed"

LAT = -23.6639
LON = -46.5383
TZ = "America/Sao_Paulo"

PREV_START = "2024-01-20"
PREV_END = "2026-12-26"
ERA5_START = "2017-01-01"
ERA5_END = "2026-12-22"  # ERA5 lags real time by ~5 days

ENEL_SP_URL = "https://www.enel.com.br/content/enel-br/pt-saopaulo/megamenu/Informativos/mapa-falta-de-luz.html"


def fetch_json(url: str, retries: int = 5) -> dict:
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "santo-andre-energy/0.1 (Tokens4Humanity)"})
            with urllib.request.urlopen(req, timeout=60) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as exc:
            if attempt == retries:
                raise
            print(f"[warn] fetch attempt {attempt} failed ({exc}); retrying...", flush=True)
            time.sleep(2 * attempt)
    raise RuntimeError("unreachable")


def fetch_previous_runs_chunked(model: str, hourly_vars: list[str], start: str, end: str) -> pd.DataFrame:
    """Fetch in yearly chunks to stay polite and avoid URL/payload limits."""
    s_yr = int(start[:4])
    e_yr = int(end[:4])
    frames = []
    for yr in range(s_yr, e_yr + 1):
        c_start = start if yr == s_yr else f"{yr}-01-01"
        c_end = end if yr == e_yr else f"{yr}-12-31"
        url = (
            "https://previous-runs-api.open-meteo.com/v1/forecast"
            f"?latitude={LAT}&longitude={LON}"
            f"&start_date={c_start}&end_date={c_end}"
            f"&hourly={','.join(hourly_vars)}"
            f"&timezone={TZ}&models={model}"
        )
        print(f"[fetch] previous-runs {model} {c_start}..{c_end}", flush=True)
        obj = fetch_json(url)
        df = pd.DataFrame(obj["hourly"])
        df["time"] = pd.to_datetime(df["time"])
        frames.append(df)
        time.sleep(0.5)
    out = pd.concat(frames, ignore_index=True).drop_duplicates(subset=["time"]).sort_values("time")
    return out


def fetch_era5_chunked(hourly_vars: list[str], start: str, end: str) -> pd.DataFrame:
    s_yr = int(start[:4])
    e_yr = int(end[:4])
    frames = []
    for yr in range(s_yr, e_yr + 1):
        c_start = start if yr == s_yr else f"{yr}-01-01"
        c_end = end if yr == e_yr else f"{yr}-12-31"
        url = (
            "https://archive-api.open-meteo.com/v1/archive"
            f"?latitude={LAT}&longitude={LON}"
            f"&start_date={c_start}&end_date={c_end}"
            f"&hourly={','.join(hourly_vars)}"
            f"&timezone={TZ}"
        )
        print(f"[fetch] era5 {c_start}..{c_end}", flush=True)
        obj = fetch_json(url)
        df = pd.DataFrame(obj["hourly"])
        df["time"] = pd.to_datetime(df["time"])
        frames.append(df)
        time.sleep(0.5)
    out = pd.concat(frames, ignore_index=True).drop_duplicates(subset=["time"]).sort_values("time")
    return out


def aggregate_daily_forecast(df: pd.DataFrame, prefix: str, has_cape: bool) -> pd.DataFrame:
    df = df.copy()
    df["date"] = df["time"].dt.strftime("%Y-%m-%d")

    def agg_lead(lead_suffix: str, tag: str) -> pd.DataFrame:
        g_col = f"wind_gusts_10m{lead_suffix}"
        p_col = f"precipitation{lead_suffix}"
        t_col = f"temperature_2m{lead_suffix}"
        c_col = f"cape{lead_suffix}"

        grp = df.groupby("date", sort=True)
        res = pd.DataFrame({
            "date": grp.size().index,
            f"{prefix}_{tag}_n_hours": grp[g_col].count().values,
            f"{prefix}_{tag}_gust_max": grp[g_col].max().values,
            f"{prefix}_{tag}_gust_p90": grp[g_col].quantile(0.90).values,
            f"{prefix}_{tag}_gust_h45": grp[g_col].apply(lambda s: int((s >= 45.0).sum())).values,
            f"{prefix}_{tag}_gust_h55": grp[g_col].apply(lambda s: int((s >= 55.0).sum())).values,
            f"{prefix}_{tag}_precip_sum": grp[p_col].sum(min_count=1).values,
            f"{prefix}_{tag}_precip_max1h": grp[p_col].max().values,
            f"{prefix}_{tag}_temp_max": grp[t_col].max().values,
        })
        if has_cape and c_col in df.columns:
            res[f"{prefix}_{tag}_cape_max"] = grp[c_col].max().values
            res[f"{prefix}_{tag}_cape_mean"] = grp[c_col].mean().values
        return res

    d0 = agg_lead("", "day0")
    d1 = agg_lead("_previous_day1", "day1")
    d2 = agg_lead("_previous_day2", "day2")
    merged = d0.merge(d1, on="date", how="outer").merge(d2, on="date", how="outer")
    return merged


def aggregate_daily_era5(df: pd.DataFrame) -> pd.DataFrame:
    df = df.copy()
    df["date"] = df["time"].dt.strftime("%Y-%m-%d")
    grp = df.groupby("date", sort=True)
    daily = pd.DataFrame({
        "date": grp.size().index,
        "era5_gust_max": grp["wind_gusts_10m"].max().values,
        "era5_precip_sum": grp["precipitation"].sum(min_count=1).values,
        "era5_precip_max1h": grp["precipitation"].max().values,
        "era5_soil_0_7_mean": grp["soil_moisture_0_to_7cm"].mean().values,
        "era5_soil_7_28_mean": grp["soil_moisture_7_to_28cm"].mean().values,
        "era5_temp_max": grp["temperature_2m"].max().values,
    }).sort_values("date").reset_index(drop=True)

    # Compute strictly causal lagged antecedent features for lead L=1 (<= D-1) and L=2 (<= D-2)!
    # Note: rolling(k).sum().shift(L) uses ONLY days [D-L-k+1 .. D-L] — ZERO information from day D!
    for lag, tag in [(1, "lag1"), (2, "lag2")]:
        daily[f"era5_soil_0_7_{tag}"] = daily["era5_soil_0_7_mean"].shift(lag)
        daily[f"era5_soil_7_28_{tag}"] = daily["era5_soil_7_28_mean"].shift(lag)
        daily[f"era5_rain_3d_{tag}"] = daily["era5_precip_sum"].rolling(3, min_periods=1).sum().shift(lag)
        daily[f"era5_rain_7d_{tag}"] = daily["era5_precip_sum"].rolling(7, min_periods=1).sum().shift(lag)
        daily[f"era5_rain_14d_{tag}"] = daily["era5_precip_sum"].rolling(14, min_periods=1).sum().shift(lag)
        daily[f"era5_gust_prev_{tag}"] = daily["era5_gust_max"].shift(lag)
    return daily


def fetch_enel_live_snapshot() -> dict:
    try:
        req = urllib.request.Request(ENEL_SP_URL, headers={"User-Agent": "Mozilla/5.0"})
        raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", errors="ignore")
        m = re.search(r'id="faltaEnergiaTableData"\s+value="([^"]+)"', raw)
        if not m:
            return {"status": "unavailable", "reason": "attribute_not_found"}
        obj = json.loads(html_mod.unescape(m.group(1)))
        updated = obj.get("Operacao", {}).get("DataDaAtualizacao")
        for c in obj.get("MapaClientes", []):
            if str(c.get("IdMunicipio")) == "3547809":
                return {
                    "status": "ok",
                    "source_url": ENEL_SP_URL,
                    "updated_brt": updated,
                    "ibge_muni": 3547809,
                    "municipality": c.get("NomeMunicipio"),
                    "active_customers": int(c.get("ClientesTotais", 0)),
                    "customers_without_power": int(c.get("ClientesSemLuz", 0)),
                    "pct_without_power": c.get("PercentualDesenergizados"),
                }
        return {"status": "unavailable", "reason": "muni_not_found"}
    except Exception as exc:
        return {"status": "error", "reason": str(exc)}


def main() -> int:
    PROC_DIR.mkdir(parents=True, exist_ok=True)

    gfs_vars = [
        "wind_gusts_10m", "wind_gusts_10m_previous_day1", "wind_gusts_10m_previous_day2",
        "precipitation", "precipitation_previous_day1", "precipitation_previous_day2",
        "temperature_2m", "temperature_2m_previous_day1", "temperature_2m_previous_day2",
        "cape", "cape_previous_day1", "cape_previous_day2",
    ]
    icon_vars = [
        "wind_gusts_10m", "wind_gusts_10m_previous_day1", "wind_gusts_10m_previous_day2",
        "precipitation", "precipitation_previous_day1", "precipitation_previous_day2",
        "temperature_2m", "temperature_2m_previous_day1", "temperature_2m_previous_day2",
    ]
    era5_vars = [
        "wind_gusts_10m", "precipitation", "soil_moisture_0_to_7cm",
        "soil_moisture_7_to_28cm", "temperature_2m",
    ]

    gfs_hourly = fetch_previous_runs_chunked("gfs_seamless", gfs_vars, PREV_START, PREV_END)
    icon_hourly = fetch_previous_runs_chunked("icon_seamless", icon_vars, PREV_START, PREV_END)
    era5_hourly = fetch_era5_chunked(era5_vars, ERA5_START, ERA5_END)

    gfs_daily = aggregate_daily_forecast(gfs_hourly, "gfs", has_cape=True)
    icon_daily = aggregate_daily_forecast(icon_hourly, "icon", has_cape=False)
    era5_daily = aggregate_daily_era5(era5_hourly)

    # Combine daily forecasts (2024-01-20..2026-12-26) with strictly lagged ERA5 antecedent features
    fc = gfs_daily.merge(icon_daily, on="date", how="outer").sort_values("date").reset_index(drop=True)
    for tag in ("day0", "day1", "day2"):
        fc[f"ens_{tag}_gust_max"] = np.nanmax(
            np.vstack([fc[f"gfs_{tag}_gust_max"].to_numpy(), fc[f"icon_{tag}_gust_max"].to_numpy()]), axis=0
        )
        fc[f"ens_{tag}_gust_mean"] = np.nanmean(
            np.vstack([fc[f"gfs_{tag}_gust_max"].to_numpy(), fc[f"icon_{tag}_gust_max"].to_numpy()]), axis=0
        )
        fc[f"ens_{tag}_gust_spread"] = np.abs(fc[f"gfs_{tag}_gust_max"] - fc[f"icon_{tag}_gust_max"])
        fc[f"ens_{tag}_precip_max"] = np.nanmax(
            np.vstack([fc[f"gfs_{tag}_precip_sum"].to_numpy(), fc[f"icon_{tag}_precip_sum"].to_numpy()]), axis=0
        )
        fc[f"ens_{tag}_precip_1h_max"] = np.nanmax(
            np.vstack([fc[f"gfs_{tag}_precip_max1h"].to_numpy(), fc[f"icon_{tag}_precip_max1h"].to_numpy()]), axis=0
        )

    fc_out = PROC_DIR / "weather_forecasts_daily.parquet"
    era5_out = PROC_DIR / "weather_era5_daily.parquet"
    fc.to_parquet(fc_out, index=False)
    era5_daily.to_parquet(era5_out, index=False)

    enel_live = fetch_enel_live_snapshot()
    (PROC_DIR / "enel_live_snapshot.json").write_text(
        json.dumps(enel_live, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    # Verify day1 != day0 (anti-leakage check that archived runs are genuinely distinct forecasts!)
    d_diff = float(np.nanmean(np.abs(fc["gfs_day1_gust_max"] - fc["gfs_day0_gust_max"])))
    manifest = {
        "fetched_at_utc": datetime.now(timezone.utc).isoformat(),
        "location": {"name": "Santo André, SP", "lat": LAT, "lon": LON, "timezone": TZ},
        "previous_runs": {
            "start": PREV_START,
            "end": PREV_END,
            "days": int(len(fc)),
            "gfs_day1_non_null_days": int(fc["gfs_day1_gust_max"].notna().sum()),
            "icon_day1_non_null_days": int(fc["icon_day1_gust_max"].notna().sum()),
            "gfs_day2_non_null_days": int(fc["gfs_day2_gust_max"].notna().sum()),
            "icon_day2_non_null_days": int(fc["icon_day2_gust_max"].notna().sum()),
            "mean_abs_diff_gfs_day1_vs_day0_kmh": round(d_diff, 3),
        },
        "era5_archive": {
            "start": ERA5_START,
            "end": ERA5_END,
            "days": int(len(era5_daily)),
        },
        "enel_live_snapshot": enel_live,
    }
    (PROC_DIR / "weather_manifest.json").write_text(
        json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    print(json.dumps(manifest, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
