#!/usr/bin/env python3
"""Build the "Run" links in README.md from the .rq files.

README.md contains markers like:
    <!-- RUN wikidata/02-disease-id-crosswalk -->...<!-- /RUN -->
This script rewrites whatever is between the two markers with a link that opens the
query pre-filled in the endpoint's web page. Run it again after you edit any .rq file.

    python make_run_links.py            # rewrite README.md
    python make_run_links.py --check    # also request every link and print the HTTP status
"""
import re
import sys
from pathlib import Path
from urllib.parse import quote

HERE = Path(__file__).resolve().parent
README = HERE / "README.md"
QUERY_DIR = HERE / "queries"


def strip_header(text: str) -> str:
    """Remove the leading comment block (title, endpoint ...) but keep #defaultView lines."""
    out, in_header = [], True
    for line in text.splitlines():
        if in_header and line.startswith("#") and not line.startswith("#defaultView"):
            continue
        if in_header and line.startswith("#defaultView"):
            out.append(line)
            continue
        in_header = False
        out.append(line)
    return "\n".join(out).strip() + "\n"


def run_url(endpoint: str, query: str) -> str:
    q = quote(query, safe="")
    if "query.wikidata.org" in endpoint:
        return f"https://query.wikidata.org/#{q}"  # Wikidata UI reads the query from the URL fragment
    if "sparql.uniprot.org" in endpoint:
        return f"https://sparql.uniprot.org/sparql/?query={q}"  # UniProt page shows the query and runs it
    if "id.nlm.nih.gov" in endpoint:
        return f"https://id.nlm.nih.gov/mesh/sparql?query={q}&format=JSON&limit=100"  # results as JSON
    if "orkg.org" in endpoint:
        return f"https://orkg.org/triplestore/sparql?query={q}&format=text%2Fhtml"  # results as HTML table
    raise ValueError(f"no UI recipe for {endpoint}")


def link_for(name: str) -> tuple[str, str]:
    text = (QUERY_DIR / f"{name}.rq").read_text(encoding="utf-8")
    endpoint = re.search(r"^#\s*endpoint:\s*(\S+)", text, re.M).group(1)
    return endpoint, run_url(endpoint, strip_header(text))


def main():
    check = "--check" in sys.argv
    readme = README.read_text(encoding="utf-8")
    urls = []

    def repl(m):
        name = m.group(1)
        _, url = link_for(name)
        urls.append((name, url))
        return f"<!-- RUN {name} -->[▶ Run]({url})<!-- /RUN -->"

    new = re.sub(r"<!-- RUN (\S+) -->.*?<!-- /RUN -->", repl, readme)
    README.write_text(new, encoding="utf-8")
    print(f"updated {len(urls)} links in README.md")
    if check:
        import requests
        for name, url in urls:
            r = requests.get(url, headers={"User-Agent": "semantic-kg-health-handson/0.1 (training material)"}, timeout=60)
            print(f"  HTTP {r.status_code}  {name}  ({len(url)} chars)")


if __name__ == "__main__":
    main()
