#!/usr/bin/env python3
"""
Export compact, deterministic JSON bundle into web/data.js so web/index.html works
offline via file:// and on static GitHub Pages with zero backend or runtime CDN deps.
Also captures a real, dated 24h/48h Open-Meteo forecast snapshot scored by the exact
frozen MODEL_SEVERITY weights so offline viewing never displays placeholder risk labels.
"""
from __future__ import annotations

import json
import math
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import numpy as np

from src.config import DATA_PROC, RESULTS_DIR, SANTO_ANDRE_LAT, SANTO_ANDRE_LON, SANTO_ANDRE_TZ, WEB_DIR


def score_model(model: dict, fmap: dict[str, float | None]) -> dict:
    raw = float(model["ridge_intercept"])
    for i, f in enumerate(model["features"]):
        v = fmap.get(f)
        if v is None or (isinstance(v, float) and math.isnan(v)):
            v = float(model["train_medians"][i])
        z = (float(v) - float(model["scaler_mean"][i])) / float(model["scaler_scale"][i])
        raw += z * float(model["ridge_coef"][i])
    prob = 1.0 / (1.0 + math.exp(-(float(model["platt_coef"]) * raw + float(model["platt_intercept"]))))
    tier = "low"
    if raw >= float(model["cutoffs"]["high_alert_10yr"]):
        tier = "high"
    elif raw >= float(model["cutoffs"]["watch_alert_25yr"]):
        tier = "watch"
    return {"raw": round(raw, 4), "prob": round(prob, 4), "tier": tier}


def fetch_dated_live_snapshot(live_models: dict) -> dict | None:
    try:
        base = (
            f"https://api.open-meteo.com/v1/forecast?latitude={SANTO_ANDRE_LAT}&longitude={SANTO_ANDRE_LON}"
            f"&timezone={SANTO_ANDRE_TZ}&past_days=8&forecast_days=4"
        )
        gfs = json.loads(urllib.request.urlopen(
            base + "&models=gfs_seamless&hourly=wind_gusts_10m,precipitation,temperature_2m,cape,soil_moisture_0_to_10cm,soil_moisture_10_to_40cm",
            timeout=20,
        ).read().decode("utf-8"))["hourly"]
        icon = json.loads(urllib.request.urlopen(
            base + "&models=icon_seamless&hourly=wind_gusts_10m,precipitation,temperature_2m",
            timeout=20,
        ).read().decode("utf-8"))["hourly"]

        by_date: dict[str, dict[str, list]] = {}
        for i, ts in enumerate(gfs["time"]):
            d = ts[:10]
            slot = by_date.setdefault(d, {"gGust": [], "gPr": [], "gT": [], "gCape": [], "soil0": [], "soil7": [], "iGust": [], "iPr": []})
            slot["gGust"].append(gfs["wind_gusts_10m"][i])
            slot["gPr"].append(gfs["precipitation"][i])
            slot["gT"].append(gfs["temperature_2m"][i])
            slot["gCape"].append(gfs["cape"][i] if "cape" in gfs else None)
            slot["soil0"].append(gfs["soil_moisture_0_to_10cm"][i] if "soil_moisture_0_to_10cm" in gfs else None)
            slot["soil7"].append(gfs["soil_moisture_10_to_40cm"][i] if "soil_moisture_10_to_40cm" in gfs else None)
        for i, ts in enumerate(icon["time"]):
            d = ts[:10]
            if d in by_date:
                by_date[d]["iGust"].append(icon["wind_gusts_10m"][i])
                by_date[d]["iPr"].append(icon["precipitation"][i])

        dates = sorted(by_date.keys())
        now_brt = datetime.now(ZoneInfo(SANTO_ANDRE_TZ))
        today_str = now_brt.strftime("%Y-%m-%d")
        if today_str not in dates:
            return None
        t_idx = dates.index(today_str)
        if t_idx < 7 or t_idx + 2 >= len(dates):
            return None

        def amax(xs):
            v = [x for x in xs if x is not None]
            return float(max(v)) if v else None

        def asum(xs):
            v = [x for x in xs if x is not None]
            return float(sum(v)) if v else None

        def amean(xs):
            v = [x for x in xs if x is not None]
            return float(np.mean(v)) if v else None

        def eval_day(lead: int) -> dict:
            d_str = dates[t_idx + lead]
            cur = by_date[d_str]
            lag_d = by_date[dates[t_idx]]
            rain3 = sum((asum(by_date[dates[t_idx - k]]["gPr"]) or 0.0) for k in range(3))
            rain7 = sum((asum(by_date[dates[t_idx - k]]["gPr"]) or 0.0) for k in range(7))
            g_max, i_max = amax(cur["gGust"]), amax(cur["iGust"])
            ens_max = max(x for x in (g_max, i_max) if x is not None) if (g_max is not None or i_max is not None) else None
            soil0, soil7 = amean(lag_d["soil0"]), amean(lag_d["soil7"])
            doy = datetime.strptime(d_str, "%Y-%m-%d").timetuple().tm_yday
            tag, lag = f"day{lead}", f"lag{lead}"
            fmap = {
                f"gfs_{tag}_gust_max": g_max,
                f"icon_{tag}_gust_max": i_max,
                f"ens_{tag}_gust_max": ens_max,
                f"ens_{tag}_gust_spread": abs(g_max - i_max) if (g_max is not None and i_max is not None) else None,
                f"gfs_{tag}_gust_h45": float(sum(1 for x in cur["gGust"] if x is not None and x >= 45.0)),
                f"gfs_{tag}_precip_sum": asum(cur["gPr"]),
                f"icon_{tag}_precip_sum": asum(cur["iPr"]),
                f"ens_{tag}_precip_1h_max": max(amax(cur["gPr"]) or 0.0, amax(cur["iPr"]) or 0.0),
                f"gfs_{tag}_cape_max": amax(cur["gCape"]),
                f"gfs_{tag}_temp_max": amax(cur["gT"]),
                f"era5_soil_0_7_{lag}": soil0,
                f"era5_soil_7_28_{lag}": soil7,
                f"era5_rain_3d_{lag}": rain3,
                f"era5_rain_7d_{lag}": rain7,
                f"gust_x_soil_{tag}": (ens_max * soil0) if (ens_max is not None and soil0 is not None) else None,
                "sin_doy": math.sin(2.0 * math.pi * doy / 365.25),
                "cos_doy": math.cos(2.0 * math.pi * doy / 365.25),
            }
            sc = score_model(live_models["day1_24h" if lead == 1 else "day2_48h"], fmap)
            return {
                "date": d_str,
                "ensGust": round(ens_max, 1) if ens_max is not None else 0.0,
                "rainSum": round(max(asum(cur["gPr"]) or 0.0, asum(cur["iPr"]) or 0.0), 1),
                "rain7": round(rain7, 1),
                **sc,
            }

        return {
            "issued_brt": now_brt.strftime("%d/%m/%Y %H:%M"),
            "d1": eval_day(1),
            "d2": eval_day(2),
        }
    except Exception as exc:
        print(f"[warn] forecast_snapshot failed: {exc}", flush=True)
        return None


def main() -> int:
    WEB_DIR.mkdir(parents=True, exist_ok=True)
    summary = json.loads((RESULTS_DIR / "summary.json").read_text(encoding="utf-8"))
    clusters = json.loads((DATA_PROC / "santo_andre_cluster_vulnerability.json").read_text(encoding="utf-8"))
    enel_live = json.loads((DATA_PROC / "enel_live_snapshot.json").read_text(encoding="utf-8"))
    emerg = json.loads((DATA_PROC / "enel_sp_emergency_events.json").read_text(encoding="utf-8"))
    outage_manifest = json.loads((DATA_PROC / "outage_build_manifest.json").read_text(encoding="utf-8"))
    weather_manifest = json.loads((DATA_PROC / "weather_manifest.json").read_text(encoding="utf-8"))

    forecast_snap = fetch_dated_live_snapshot(summary["live_browser_models"])

    bundle = {
        "summary": summary,
        "clusters": clusters,
        "enel_live_snapshot": enel_live,
        "forecast_snapshot": forecast_snap,
        "enel_sp_2026_emergencies": emerg,
        "outage_manifest": {
            "calendar_start": outage_manifest["calendar_start"],
            "calendar_end": outage_manifest["calendar_end"],
            "total_calendar_days": outage_manifest["total_calendar_days"],
            "year_audits": outage_manifest["year_audits"],
        },
        "weather_manifest": {
            "previous_runs": weather_manifest["previous_runs"],
            "era5_archive": weather_manifest["era5_archive"],
        },
    }

    out_path = WEB_DIR / "data.js"
    payload = "window.ENERGY_BUNDLE = " + json.dumps(bundle, indent=2, ensure_ascii=False) + ";\n"
    out_path.write_text(payload, encoding="utf-8")
    print(f"Exported {out_path} ({out_path.stat().st_size:,} bytes; forecast_snapshot={'ok' if forecast_snap else 'none'})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
