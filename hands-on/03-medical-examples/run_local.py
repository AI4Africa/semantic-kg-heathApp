#!/usr/bin/env python3
"""Run the local examples with rdflib. Works offline.

    pip install rdflib            # required
    pip install pyshacl           # optional: enables the SHACL validation step

Steps:
  1. Check that every .ttl file parses.
  2. Run every query in queries/*.rq and print a table (or true/false, or the new triples).
     A line "# Files: a.ttl + b.ttl" in a query says which files to load for it.
  3. If pyshacl is installed, validate patient-example.ttl (should conform)
     and patient-invalid.ttl (should show violations) against shapes.ttl.
"""
import re
import sys
from pathlib import Path

from rdflib import Graph, Literal, URIRef

HERE = Path(__file__).resolve().parent
TTL_FILES = ["patient-example.ttl", "terminology-mappings.ttl", "shapes.ttl", "patient-invalid.ttl"]


def short(term, graph, width=48):
    if term is None:
        return ""
    if isinstance(term, URIRef):
        text = graph.namespace_manager.normalizeUri(term)
    elif isinstance(term, Literal):
        text = str(term)
    else:
        text = str(term)
    return text if len(text) <= width else text[: width - 1] + "…"


def print_table(variables, rows, graph):
    cells = [[short(v, graph) for v in row] for row in rows]
    widths = [max([len(str(h))] + [len(r[i]) for r in cells]) for i, h in enumerate(variables)]
    print("  " + " | ".join(str(h).ljust(w) for h, w in zip(variables, widths)))
    print("  " + "-+-".join("-" * w for w in widths))
    for r in cells:
        print("  " + " | ".join(c.ljust(w) for c, w in zip(r, widths)))
    print(f"  ({len(cells)} rows)")


def check_syntax():
    print("== 1. Syntax check")
    ok = True
    for name in TTL_FILES:
        g = Graph()
        try:
            g.parse(HERE / name, format="turtle")
            print(f"  OK    {name}: {len(g)} triples")
        except Exception as exc:
            ok = False
            print(f"  ERROR {name}: {exc}")
    return ok


def run_queries():
    print("\n== 2. Local SPARQL queries")
    for path in sorted((HERE / "queries").glob("*.rq")):
        text = path.read_text(encoding="utf-8")
        m = re.search(r"^#\s*Files:\s*(.+)$", text, re.M)
        files = [f.strip() for f in m.group(1).split("+")] if m else ["patient-example.ttl"]
        g = Graph()
        for f in files:
            g.parse(HERE / f, format="turtle")
        g.bind("ex", "https://example.org/hands-on/vocab#")
        g.bind("pat", "https://example.org/hands-on/patient/")
        print(f"\n--- {path.name}   (data: {', '.join(files)})")
        q = re.search(r"^#\s*Question.*?:\s*(.+)$", text, re.M)
        if q:
            print(f"  {q.group(1)}")
        result = g.query(text)
        if result.type == "ASK":
            print(f"  answer: {result.askAnswer}")
        elif result.type == "CONSTRUCT":
            out = Graph()
            for t in result.graph:
                out.add(t)
            out.bind("summary", "https://example.org/hands-on/summary#")
            print("  " + out.serialize(format="turtle").strip().replace("\n", "\n  "))
        else:
            print_table([str(v) for v in result.vars], [list(r) for r in result], g)


def run_shacl():
    print("\n== 3. SHACL validation")
    try:
        from pyshacl import validate
    except ImportError:
        print("  pyshacl is not installed, so this step is skipped.")
        print("  Install it with:  pip install pyshacl   and run this script again.")
        return
    shapes = Graph().parse(HERE / "shapes.ttl", format="turtle")
    for name in ["patient-example.ttl", "patient-invalid.ttl"]:
        data = Graph().parse(HERE / name, format="turtle")
        conforms, report_graph, report_text = validate(data, shacl_graph=shapes, inference="none")
        print(f"\n--- {name}: conforms = {conforms}")
        if not conforms:
            sh = "http://www.w3.org/ns/shacl#"
            for r in report_graph.subjects(URIRef("http://www.w3.org/1999/02/22-rdf-syntax-ns#type"), URIRef(sh + "ValidationResult")):
                node = report_graph.value(r, URIRef(sh + "focusNode"))
                path = report_graph.value(r, URIRef(sh + "resultPath"))
                msg = report_graph.value(r, URIRef(sh + "resultMessage"))
                print(f"  - {short(node, data)}  {short(path, data)}: {msg}")


if __name__ == "__main__":
    good = check_syntax()
    if not good:
        sys.exit("Fix the syntax errors first.")
    run_queries()
    run_shacl()
