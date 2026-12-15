# Hands-on: Linked Data and SPARQL for health data

A half-day session (about 3 hours) on Linked Data, health terminologies and SPARQL. Participants only need a browser.

Context: this material accompanies the state-of-the-art report and the talk in this repository.
- Report: [`../reports/Healthcare semantic interoperability and KGs.md`](../reports/Healthcare%20semantic%20interoperability%20and%20KGs.md)
- Research notes: [`../research_notes/`](../research_notes/)
- Slides to present this session: [`../slides/hands-on.md`](../slides/hands-on.md), published at `/hands-on-slides/` on the site · see [`../slides/README.md`](../slides/README.md) for how to run them
- The talk and the course: [`../slides/`](../slides/)

## Audience

Researchers, students and digital-health practitioners, many from Africa. They know basic data and IT ideas (tables, files, web, simple SQL helps). They are new to Linked Data and RDF. No Semantic Web knowledge is assumed.

## Learning objectives

After the session, a participant can:

1. State the four Linked Data rules and explain what an IRI, a triple and a graph are.
2. Read a small Turtle file about a patient, a diagnosis and a lab result.
3. Explain why one clinical idea has several codes (local/CIEL, ICD-10, ICD-11, SNOMED CT, MeSH) and how SKOS and SSSOM mappings record the link.
4. Explain, in one sentence each, the difference between meaning (RDFS/OWL) and validation (SHACL), and name where Linked Data does *not* fit.
5. Write and run a SPARQL query with `SELECT`, `OPTIONAL`, `FILTER`, aggregates and one `SERVICE` call, in a browser, on open health data.

## Prerequisites

- **Required:** a modern web browser and a connection to the internet.
- **Optional:** Python 3.10 or newer, to run the scripts on your own machine:

  ```bash
  python -m venv venv && source venv/bin/activate     # Windows: venv\Scripts\activate
  pip install rdflib requests
  pip install pyshacl          # optional, only for the SHACL step
  ```

  No Python? You can do every exercise in the browser. For the local examples in part 03, either follow on the facilitator's screen or use a hosted notebook.

## Agenda (about 3 hours)

| Time | Block | Material |
|---|---|---|
| 0:00 – 0:45 | **Crash course**: Linked Data, RDF, Turtle, vocabularies, SPARQL basics, FAIR | [01-crash-course-linked-data.md](01-crash-course-linked-data.md) |
| 0:45 – 1:05 | **Why it matters in eHealth**: codes, layers, Africa, honest limits | [02-why-it-matters-ehealth.md](02-why-it-matters-ehealth.md) |
| 1:05 – 1:25 | **Medical examples**: patient record, mappings, SHACL | [03-medical-examples/](03-medical-examples/README.md) |
| 1:25 – 1:35 | *Break* | |
| 1:35 – 2:50 | **Practical SPARQL** on Wikidata, UniProt, MeSH, ORKG, one federated query | [04-practical-sparql/](04-practical-sparql/README.md) |
| 2:50 – 3:00 | **Wrap-up**: what to remember, next steps, questions | see below |

Suggested use of the practical block (75 min): 10 min to explain the UIs, 50 min of exercises 1-12 (pairs), 10 min for the federated queries as a demo, 5 min to compare answers.

## How this folder is organised

```
hands-on/
  README.md                         this guide
  01-crash-course-linked-data.md    concepts and first queries
  02-why-it-matters-ehealth.md      the problem, the layers, the limits
  03-medical-examples/              local files, run offline
    README.md                       walkthrough and exercises
    patient-example.ttl             fictitious patient record
    patient-invalid.ttl             deliberately invalid records
    terminology-mappings.ttl        SKOS mappings
    terminology-mappings.sssom.tsv  the same mappings in SSSOM
    shapes.ttl                      SHACL shapes
    queries/                        6 local .rq queries
    run_local.py                    runs queries and SHACL with rdflib / pyshacl
  04-practical-sparql/              live public endpoints
    README.md                       exercises with "Run" links
    queries/<endpoint>/NN-name.rq   one query per file; these are also the solutions
    run_queries.py                  runs all queries, writes results/*.csv
    make_run_links.py               regenerates the Run links in README.md
    results/                        CSV snapshots of a test run (fallback)
```

## Wrap-up (last 10 minutes)

Five things to remember:

1. Give things **global names** (IRIs) and reuse existing vocabularies.
2. Keep **mappings explicit** (SKOS, SSSOM) and record who made them (PROV-O).
3. **Meaning** goes in RDFS/OWL. **Validation** goes in SHACL.
4. SPARQL is good for **integration and exploration**. Runtime code lookups use FHIR terminology servers.
5. Open data has **gaps**. Check, and say where your data came from.

Next steps: pick one mapping in your own system and write it as a SKOS or SSSOM row; read the report's Part II for the African context; try the exercises on a dataset from your own institution (public, de-identified data only).

## Facilitator checklist

**The day before**
- [ ] Run `python 04-practical-sparql/run_queries.py` and check that every query still returns rows. Endpoints change. Compare with the files in `04-practical-sparql/results/`.
- [ ] Run `python 04-practical-sparql/make_run_links.py --check` to test the "Run" links.
- [ ] Open the Wikidata, UniProt, MeSH and ORKG pages from the venue network. Some networks block them.
- [ ] Run `python 03-medical-examples/run_local.py`. Check the SHACL step works (needs `pyshacl`).
- [ ] Re-check the Wikidata codes in the mapping files if they matter to you. Wikidata is edited all the time.
- [ ] Print or share the `results/*.csv` files and screenshots of each query result.

**On the day**
- [ ] Share the repository or a zip of `hands-on/` before the session starts.
- [ ] Have a **fallback**: if an endpoint is down, show the matching CSV in `results/`. Queries 13 and 14 (federated) are the most fragile; treat them as demos.
- [ ] Warn participants about rate limits (HTTP 429). Ask them not to run the same query in a loop.
- [ ] Tell participants in advance that all patient data is fictitious, and that they must not paste real patient data into public query services.
- [ ] Keep the exercises in pairs. Ask early finishers to try the "Try next" line.

**Known issues (written 2 December 2026, re-checked 15 December 2026)**
- **Wikidata is moving to a new query service.** [query-next.wikidata.org](https://query-next.wikidata.org/), based on QLever, opened on 23 November 2026, and query.wikidata.org now shows a banner about the move. The banner says the old address "will soon redirect" to the new one, and that queries will need updating; the queries in this session do not. Tell participants about the banner before they open the first Run link.
  - The exercises still use the old service. The [migration guide](https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service/WDQS_backend_update/Migrate) keeps it available until 30 June 2027, with possible slowdowns from February 2027.
  - The six Wikidata queries and exercise 13 (federated, to UniProt) also run on the new service, unchanged, and faster. On 15 December six of these seven gave the same rows on both services; Rwanda gave 58 rows on the new one instead of 59.
  - **Fallback** if query.wikidata.org is slow or down: in a Run link, replace `query.wikidata.org` with `query-next.wikidata.org`; the query opens the same way. For `run_queries.py`, change the `# endpoint:` line of the query to `https://query-next.wikidata.org/sparql` (`make_run_links.py` only knows the old address, so do not regenerate the links after that change).
- The OCL API (home of CIEL) refuses anonymous requests (HTTP 403 on 15 December), so there is no live CIEL query and no CIEL code in the mapping files.
- Wikidata has gaps and at least one malformed value (HIV/AIDS ICD-10, `B2424.`). This is useful to discuss, not a bug in the exercises.
- The "Run" links work in a browser (checked on 15 December). Wikidata opens the query in its editor: press the blue Run button. UniProt and ORKG show a table of results, and MeSH returns the results as JSON.
