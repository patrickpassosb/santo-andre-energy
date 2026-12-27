#!/usr/bin/env python3
"""
Download official ANEEL public datasets sequentially (polite retries, single-stream HTTP
to avoid ANEEL nginx 503 rate limits on parallel range requests):
  1. indqual-municipio.csv (official municipality <-> electrical cluster map)
  2. evento-situacao-emergencia.csv (official declared Emergency Situations)
  3. interrupcoes-energia-eletrica-{2017..2026}.parquet (10 years of distribution outages)
Writes SHA-256 checksums and exact source URLs to data/processed/fetch_manifest.json.
"""
from __future__ import annotations

import hashlib
import json
import subprocess
import sys
import time
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / "data" / "raw"
PROC_DIR = ROOT / "data" / "processed"

CKAN_OUTAGES_URL = (
    "https://dadosabertos.aneel.gov.br/api/3/action/package_show"
    "?id=interrupcoes-de-energia-eletrica-nas-redes-de-distribuicao"
)
INDQUAL_URL = (
    "https://dadosabertos.aneel.gov.br/dataset/db9c9f60-b3b5-4504-9dfe-2637922d53ce"
    "/resource/3f841488-80a8-42f2-a6ca-e0c593b228de/download/indqual-municipio.csv"
)
EMERG_URL = (
    "https://dadosabertos.aneel.gov.br/dataset/4788a5ec-3ce2-476d-b72a-337562e0d02d"
    "/resource/c45842cd-b870-4d81-82e3-c35d2f46855d/download/evento-situacao-emergencia.csv"
)
YEARS = list(range(2017, 2027))


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def download_file(url: str, dest: Path, expected_size: int | None = None) -> dict:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 1000:
        if expected_size is None or dest.stat().st_size == expected_size:
            print(f"[skip] {dest.name} already downloaded ({dest.stat().st_size:,} bytes)", flush=True)
            return {
                "filename": dest.name,
                "url": url,
                "bytes": dest.stat().st_size,
                "sha256": sha256_file(dest),
            }

    for attempt in range(1, 7):
        print(f"[fetch attempt {attempt}] {dest.name} ...", flush=True)
        cmd = [
            "curl", "-fL", "--silent", "--show-error",
            "-C", "-",
            "--connect-timeout", "20",
            "--max-time", "600",
            "--retry", "3",
            "--retry-delay", "5",
            "-o", str(dest),
            url,
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True)
        if proc.returncode == 0 and dest.exists() and dest.stat().st_size > 1000:
            if expected_size is None or dest.stat().st_size == expected_size:
                print(f"[ok] {dest.name} ({dest.stat().st_size:,} bytes)", flush=True)
                return {
                    "filename": dest.name,
                    "url": url,
                    "bytes": dest.stat().st_size,
                    "sha256": sha256_file(dest),
                }
            print(
                f"[warn] {dest.name} partial size {dest.stat().st_size} != {expected_size}, retrying...",
                flush=True,
            )
        else:
            print(f"[warn] {dest.name} failed (rc={proc.returncode}): {proc.stderr.strip()}", flush=True)
            if dest.exists() and dest.stat().st_size < 10_000:
                dest.unlink(missing_ok=True)
        time.sleep(3 * attempt)

    raise RuntimeError(f"Failed to download {url} -> {dest}")


def main() -> int:
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    PROC_DIR.mkdir(parents=True, exist_ok=True)

    # Fetch CKAN metadata for exact current resource URLs and sizes
    pkg = json.loads(urllib.request.urlopen(CKAN_OUTAGES_URL, timeout=30).read().decode("utf-8"))
    resources = {}
    for r in pkg["result"]["resources"]:
        name = (r.get("name") or "").strip()
        if name.endswith(".parquet"):
            resources[name] = {
                "url": r["url"],
                "size": r.get("size"),
                "last_modified": r.get("last_modified"),
            }

    manifest = {
        "fetched_at_utc": datetime.now(timezone.utc).isoformat(),
        "ckan_api_url": CKAN_OUTAGES_URL,
        "files": [],
    }

    manifest["files"].append(download_file(INDQUAL_URL, RAW_DIR / "indqual-municipio.csv"))
    manifest["files"].append(download_file(EMERG_URL, RAW_DIR / "evento-situacao-emergencia.csv"))

    # Download newest years first (2026..2017) so we verify the schema and 2024-2026 modeling window fast
    for yr in reversed(YEARS):
        fname = f"interrupcoes-energia-eletrica-{yr}.parquet"
        if fname not in resources:
            raise RuntimeError(f"Missing expected ANEEL Parquet resource: {fname}")
        meta = resources[fname]
        entry = download_file(meta["url"], RAW_DIR / fname, expected_size=meta.get("size"))
        entry["aneel_last_modified"] = meta.get("last_modified")
        entry["year"] = yr
        manifest["files"].append(entry)
        time.sleep(1.0)

    out_manifest = PROC_DIR / "fetch_manifest.json"
    out_manifest.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved {out_manifest} ({len(manifest['files'])} verified files).", flush=True)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
