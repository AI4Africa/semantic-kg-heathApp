# 03 · Medical examples

This folder holds small RDF files about malaria, sickle cell disease, tuberculosis and HIV. You read them, query them and validate them. Everything runs on your laptop. **All patient data is fictitious.**

## Files

| File | What it is |
|---|---|
| [`patient-example.ttl`](patient-example.ttl) | One fictitious child: an encounter, two diagnoses, two haemoglobin results and one medication. Uses a small teaching vocabulary `ex:` with SKOS concepts for the codes. |
| [`terminology-mappings.ttl`](terminology-mappings.ttl) | Mappings between ICD-10, ICD-11, MeSH, SNOMED CT and one invented local code, using SKOS mapping properties. |
| [`terminology-mappings.sssom.tsv`](terminology-mappings.sssom.tsv) | The same mappings in SSSOM (Simple Standard for Sharing Ontological Mappings) format. |
| [`shapes.ttl`](shapes.ttl) | SHACL shapes: what a valid lab observation and a valid diagnosis look like. |
| [`patient-invalid.ttl`](patient-invalid.ttl) | Deliberately invalid records, to see SHACL violations. |
| [`queries/`](queries/) | Six local SPARQL queries. |
| [`run_local.py`](run_local.py) | Loads the files with rdflib, runs the queries, runs SHACL if `pyshacl` is installed. |

### Why not FHIR RDF?

FHIR RDF is the right format for real exchange (see [`../02-why-it-matters-ehealth.md`](../02-why-it-matters-ehealth.md)). It is also long and hard to read for a first lesson: every value sits inside `fhir:v`, and lists are nested. We use a tiny `ex:` vocabulary so you can see the triples. A real project would use FHIR RDF and validate it with the FHIR ShEx schema. This file is **not** FHIR RDF and is not validated against `fhir.shex`.

## Run it

```bash
python -m venv venv && source venv/bin/activate     # optional
pip install rdflib pyshacl                           # pyshacl is optional
python run_local.py
```

Without `pyshacl` the script prints a notice and skips the validation step. Everything else still runs.

Browser-only option: upload the folder to a hosted notebook such as Google Colab, run `!pip install rdflib pyshacl` in a cell, then `!python run_local.py`. If that is not possible, follow on the facilitator's screen and read the files in the browser.

## Code verification (read this)

Every real code in these files was checked on **2 December 2026**.

| Code type | Where it was checked | Result |
|---|---|---|
| ICD-10, ICD-11 (MMS and Foundation), SNOMED CT ID, MeSH | Wikidata Query Service, properties P494, P7329, P7807, P5806, P486, on the items listed below | Values copied from Wikidata |
| MeSH IDs and labels | NLM MeSH SPARQL endpoint `https://id.nlm.nih.gov/mesh/sparql` | All 9 IDs found with the expected labels |
| LOINC 718-7 (Hemoglobin [Mass/volume] in Blood) | Wikidata item Q10431462, property P4338 | Found |
| ATC P01BF01 (artemether/lumefantrine) | Wikidata item Q2981100, property P267 | Found |
| **CIEL concept IDs** | OCL API `https://api.openconceptlab.org/orgs/CIEL/sources/CIEL/concepts/?q=malaria` | **Not verified.** The API now answers HTTP 403 "Anonymous API access is disabled". No CIEL code is used. |

Because CIEL could not be checked, the "local code" `loc:MAL-F` is **invented** and labelled as such. It stands in for the point-of-care dictionary of a clinic (in real OpenMRS sites this role is played by CIEL). If you have an OCL account, you can look up the real CIEL concept for malaria and add it as another `skos:closeMatch`.

Codes read from Wikidata:

| Wikidata item | ICD-10 | ICD-11 MMS | ICD-11 Foundation | SNOMED CT | MeSH |
|---|---|---|---|---|---|
| Q12156 malaria | – | – | 1439886552 | – | D008288 |
| Q18554672 Plasmodium falciparum malaria | – | 1F40 | 579583286 | – | D016778 |
| Q2822915 cerebral malaria | B50.0 | 1F40.0 | 1143114898 | – | D016779 |
| Q12204 tuberculosis | A15-A19 (a block) | – | 2072728114 | – | D014376 |
| Q13046587 pulmonary tuberculosis | – | 1B10 | 882244568 | – | D014397 |
| Q185034 sickle-cell disease | – | 3A51 | 975559344 | – | D000755 |
| Q7916864 vaso-occlusive crisis | D57.0 | 3A51.2 | 55071409 | – | D000098644 |
| Q12199 HIV/AIDS | (value `B2424.` is malformed, left out) | (1C62.3 left out, unclear) | 1858812010 | 62479008 | D000163 |
| Q18556697 HIV infection | – | – | 1000704511 | 86406008 | D015658 |

Cells with "–" were **empty in Wikidata** and were left out on purpose. There is no SNOMED CT ID for malaria, tuberculosis or sickle cell disease in this table because Wikidata does not hold one for these items. We did not fill the gap from memory.

Things to flag:

- Wikidata is crowd-edited. We treat it as a *convenient source to check*, not an authority. For real mappings use the WHO ICD-11 browser and a licensed SNOMED CT browser.
- `1B10` on the pulmonary tuberculosis item may be a wider ICD-11 category than "pulmonary". The mapping is marked `closeMatch` with low confidence and a comment.
- SNOMED CT identifiers are only numbers here. Names and relationships from SNOMED CT are licensed content and are not included.
- The mapping justification is `semapv:UnspecifiedMatching`: the pairs come from codes sitting on the same Wikidata item, and nobody reviewed them clinically.

## Walkthrough

### Part A · Read the data (10 min)

Open `patient-example.ttl`.

1. Find the three kinds of thing: the patient, the clinical facts (diagnosis, observation, medication) and the concepts (`skos:Concept`) that name the codes.
2. `pat:dx001` uses the **local** code `loc:MAL-F`. `pat:dx002` uses an **ICD-11** code. Why is this a problem for a report that counts all malaria cases?
3. Find the two `prov:` triples on each diagnosis. Who recorded it and when?
4. The observation has `ex:value 7.2`. Which datatype does Turtle give this number? (Answer: `xsd:decimal`.)

### Part B · Query it (20 min)

Run `python run_local.py` and read the output next to each query in [`queries/`](queries/).

| Query | Teaches | Exercise |
|---|---|---|
| `01-diagnoses-and-codes.rq` | Basic pattern, `OPTIONAL`, language filter | Add the French label (`"fr"`). Only the local concept has one. |
| `02-lab-results.rq` | `ORDER BY`, joining a code to its label | Add a column for the LOINC notation. |
| `03-codes-via-mappings.rq` | Property paths over mappings | Why does malaria reach MeSH but not through a direct link? Add `skos:broadMatch` to the path. What changes? |
| `04-ask-low-haemoglobin.rq` | `ASK` | Change the cut-off to 12. What does the answer say? |
| `05-mappings-per-predicate.rq` | `GROUP BY` | Which kind of match is most common? Is that a good sign for a mapping set? |
| `06-construct-patient-summary.rq` | `CONSTRUCT`, `FILTER NOT EXISTS` | Change it to produce the *first* result instead of the latest. |

### Part C · Mappings (15 min)

Open the `.ttl` and `.sssom.tsv` side by side.

1. Count the `skos:exactMatch` lines in the `.ttl` and the rows with `skos:exactMatch` in the TSV. They must agree (6).
2. In the TSV, find a row with a lower `confidence`. Read its `comment`. Would you use that mapping to count cases?
3. SSSOM has `mapping_justification` and `mapping_provider`. SKOS has neither. What would you lose if you kept only the SKOS version? (Think about audit and re-use.)
4. Add a new mapping row of your own for a concept you know. Use an empty cell if you do not know a field.

### Part D · Validate it (20 min)

OWL and RDFS describe meaning. They do not complain when data is missing. SHACL is the tool to check data against rules. Open `shapes.ttl`.

1. Read `LabObservationShape`. List its three rules in your own words.
2. Run `run_local.py` and find the SHACL section. `patient-example.ttl` conforms. `patient-invalid.ttl` has four violations.
3. For each violation, say which rule failed and fix `patient-invalid.ttl` until it conforms.
4. Add a new rule: every diagnosis needs `dcterms:date` or `prov:generatedAtTime`. Use `sh:or`.

### Discussion

- What did the mapping layer give us that the local code alone did not?
- Which of these checks could you do in OWL, and which only in SHACL? Why?
