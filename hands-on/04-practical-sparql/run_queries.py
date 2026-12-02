#!/usr/bin/env python3
"""Run every .rq file in queries/ against the endpoint named in its header.

Each query file must contain a line like:   # endpoint: https://query.wikidata.org/sparql

Usage:
    python run_queries.py                  # run all queries
    python run_queries.py wikidata         # only the queries/wikidata folder
    python run_queries.py wikidata/03      # only files whose path contains this text

Results are written to results/<folder>-<name>.csv (a fallback if an endpoint is down).
Needs:  pip install requests
"""
import csv
import re
import sys
import time
from pathlib import Path

import requests

HERE = Path(__file__).resolve().parent
QUERY_DIR = HERE / "queries"
RESULT_DIR = HERE / "results"
HEADERS = {
    "Accept": "application/sparql-results+json",
    "User-Agent": "semantic-kg-health-handson/0.1 (training material)",
}
TIMEOUT = 60  # seconds; the queries are written to finish in about 30 s or less


def endpoint_of(text: str) -> str:
    m = re.search(r"^#\s*endpoint:\s*(\S+)", text, re.M)
    if not m:
        raise ValueError("no '# endpoint:' line")
    return m.group(1)


def run(query: str, endpoint: str) -> dict:
    # POST is safer for long queries.
    for attempt in range(3):
        r = requests.post(endpoint, data={"query": query}, headers=HEADERS, timeout=TIMEOUT)
        if r.status_code == 429:  # rate limited: wait as asked, then retry
            wait = int(r.headers.get("Retry-After", "10"))
            print(f"  rate limited, waiting {wait} s")
            time.sleep(wait)
            continue
        r.raise_for_status()
        return r.json()
    raise RuntimeError("still rate limited after 3 tries")


def short(value: str, width: int = 38) -> str:
    return value if len(value) <= width else value[: width - 1] + "…"


def main(argv):
    pattern = argv[1] if len(argv) > 1 else ""
    files = sorted(p for p in QUERY_DIR.rglob("*.rq") if pattern in str(p.relative_to(QUERY_DIR)))
    RESULT_DIR.mkdir(exist_ok=True)
    summary = []
    for path in files:
        rel = path.relative_to(QUERY_DIR)
        name = f"{rel.parent.name}-{path.stem}"
        text = path.read_text(encoding="utf-8")
        print(f"\n=== {rel}")
        try:
            endpoint = endpoint_of(text)
            t0 = time.time()
            data = run(text, endpoint)
            secs = time.time() - t0
        except Exception as exc:  # keep going: one failure must not stop the session
            print(f"  FAILED: {exc}")
            summary.append((str(rel), "FAILED", 0, 0.0))
            continue
        cols = data["head"]["vars"]
        rows = [[b.get(c, {}).get("value", "") for c in cols] for b in data["results"]["bindings"]]
        with open(RESULT_DIR / f"{name}.csv", "w", newline="", encoding="utf-8") as fh:
            writer = csv.writer(fh)
            writer.writerow(cols)
            writer.writerows(rows)
        print(f"  {len(rows)} rows in {secs:.1f} s  ->  results/{name}.csv")
        print("  " + " | ".join(cols))
        for row in rows[:5]:
            print("  " + " | ".join(short(v) for v in row))
        summary.append((str(rel), "OK" if rows else "EMPTY", len(rows), secs))
        time.sleep(1)  # be polite to public endpoints
    print("\n=== Summary")
    for rel, status, n, secs in summary:
        print(f"  {status:6} {n:5} rows {secs:5.1f}s  {rel}")


if __name__ == "__main__":
    main(sys.argv)
