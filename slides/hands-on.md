---
theme: seriph
title: "Hands-on: Linked Data and SPARQL for health data"
info: |
  ## Hands-on: Linked Data and SPARQL for health data
  Slides for the half-day session (about 3 hours) in hands-on/: a Linked Data crash course,
  why it matters in eHealth, medical examples (a fictitious patient record, mappings, SHACL)
  and practical SPARQL on Wikidata, UniProt, MeSH and ORKG. Participants only need a browser.
  All patient data is fictitious.
author: Ghislain Atemezing
keywords: Linked Data, RDF, Turtle, SPARQL, SKOS, SSSOM, SHACL, PROV-O, FAIR, Wikidata, UniProt, MeSH, ORKG, health
transition: slide-left
mdc: true
# Hash URLs (/#/5) so deep links work on static hosting such as GitHub Pages.
routerMode: hash
colorSchema: light
highlighter: shiki
lineNumbers: false
# Images are referenced as ./assets/…; preloading them would request paths the build does not serve.
preloadImages: false
layout: cover
background: "#eef3f9"
class: text-center
---

<KgMotif class="w-108 mx-auto mb-3" />

# Linked Data and SPARQL for health data

## Hands-on session · about 3 hours · just a browser

<div class="pt-8 text-lg">
Ghislain Atemezing
</div>
<div class="pt-8 text-xs opacity-60">
All patient data in this session is fictitious. Material: the <code>hands-on/</code> folder of the repository, published at ai4africa.github.io/semantic-kg-heathApp/hands-on/
</div>

<!--
Welcome. Three hours, four blocks: a crash course on Linked Data, why it matters in eHealth, a small fictitious patient record that we read, query, map and validate, and then practical SPARQL on open health endpoints.
Everyone only needs a browser. Python is optional.
-->

---

# Before we start

<div class="grid grid-cols-12 gap-8 pt-2">
<div class="col-span-8 text-sm">

<div class="ch mb-3"><ph-browser class="ch-ic" /><div><b>You need a browser and the internet.</b> Python 3.10 or newer is optional: <code>pip install rdflib requests</code>, plus <code>pyshacl</code> for the SHACL step. No Python? Every exercise also works in the browser.</div></div>

<div class="ch mb-3"><ph-shield-warning class="ch-ic" /><div><b>All patient data here is fictitious.</b> Never paste real patient data into a public query service.</div></div>

<div class="ch"><ph-users-three class="ch-ic" /><div><b>Work in pairs.</b> Public endpoints have limits: if you see "429 Too Many Requests", wait a minute; keep the <code>LIMIT</code> lines; do not run the same query in a loop.</div></div>

</div>
<div class="col-span-4 ho-qr pt-4">
<img src="./assets/hands-on/qr-materials.svg" alt="QR code for the hands-on material" />
<div><b>The material</b><br/>ai4africa.github.io/<br/>semantic-kg-heathApp/hands-on/</div>
<div class="opacity-70">Run links, solutions and saved results</div>
</div>
</div>

<!--
Share the repository or a zip of hands-on/ before the session starts.
Facilitator checklist, the day before:
- run 04-practical-sparql/run_queries.py and check every query still returns rows (compare with results/);
- run make_run_links.py --check;
- open Wikidata, UniProt, MeSH and ORKG from the venue network (some networks block them);
- run 03-medical-examples/run_local.py and check the SHACL step (needs pyshacl);
- print or share the results/*.csv files and screenshots as a fallback.
On the day: query.wikidata.org shows a banner about the move to query-next.wikidata.org. Tell participants before the first Run link (see the "How to run a query" slide for the fallback).
-->

---

# What you will be able to do

<div class="grid grid-cols-2 gap-x-10 gap-y-4 pt-4 text-[0.95rem]">

<div class="ch"><ph-link class="ch-ic" /><div><b>1.</b> State the four Linked Data rules and explain what an <b>IRI</b>, a <b>triple</b> and a <b>graph</b> are.</div></div>

<div class="ch"><ph-file-text class="ch-ic" /><div><b>2.</b> Read a small <b>Turtle</b> file about a patient, a diagnosis and a lab result.</div></div>

<div class="ch"><ph-arrows-left-right class="ch-ic" /><div><b>3.</b> Explain why one clinical idea has <b>several codes</b> (local/CIEL, ICD-10, ICD-11, SNOMED CT, MeSH) and how <b>SKOS</b> and <b>SSSOM</b> mappings record the link.</div></div>

<div class="ch"><ph-scales class="ch-ic" /><div><b>4.</b> Tell <b>meaning</b> (RDFS/OWL) from <b>validation</b> (SHACL), and name where Linked Data does <i>not</i> fit.</div></div>

<div class="ch col-span-2"><ph-terminal-window class="ch-ic" /><div><b>5.</b> Write and run a <b>SPARQL</b> query with <code>SELECT</code>, <code>OPTIONAL</code>, <code>FILTER</code>, aggregates and one <code>SERVICE</code> call, in a browser, on open health data.</div></div>

</div>

<!--
Audience: researchers, students and digital-health practitioners, many from Africa. You know tables, files, the web; some SQL helps. No Semantic Web knowledge is assumed.
-->

---

# Agenda

| Time | Block | Material |
|---|---|---|
| 0:00 – 0:45 | <ph-graph class="part-ic" /> **1 · Crash course**: Linked Data, RDF, Turtle, vocabularies, SPARQL basics, FAIR | `01-crash-course-linked-data.md` |
| 0:45 – 1:05 | <ph-heartbeat class="part-ic" /> **2 · Why it matters in eHealth**: codes, layers, Africa, honest limits | `02-why-it-matters-ehealth.md` |
| 1:05 – 1:25 | <ph-first-aid-kit class="part-ic" /> **3 · Medical examples**: patient record, mappings, SHACL | `03-medical-examples/` |
| 1:25 – 1:35 | <ph-coffee class="part-ic" /> *Break* | |
| 1:35 – 2:50 | <ph-terminal-window class="part-ic" /> **4 · Practical SPARQL** on Wikidata, UniProt, MeSH, ORKG, one federated query | `04-practical-sparql/` |
| 2:50 – 3:00 | <ph-flag-checkered class="part-ic" /> **Wrap-up**: what to remember, next steps, questions | |

<div class="mt-6 text-sm opacity-80">The practical block (75 min): 10 min to explain the web pages, 50 min of exercises 1–12 in pairs, 10 min for the federated queries as a demo, 5 min to compare answers.</div>

<!--
Times are a guide. If the crash course runs long, shorten part 2: the discussion questions there can move to the wrap-up.
-->

---
layout: section
---

<div class="sec-icon"><ph-graph /></div>

# 1 · Crash course: Linked Data in 45 minutes

Read a Turtle file, write a basic SPARQL query, and see why Linked Data helps with health data

<!--
Every example in this part is about health. You will run SPARQL for real in part 4.
-->

---

# The problem Linked Data tries to solve

<div class="grid grid-cols-12 gap-8 items-center">
<div class="col-span-7">
<IllusManyCodes />
</div>
<div class="col-span-5 text-sm">

A clinic records "malaria". A national report says "paludisme". A lab system says "MAL-F", a local code. A research database says "D008288".

These are **the same idea** in four labels or codes. A computer cannot know that unless someone writes it down in a **shared, machine-readable** way.

<div class="mt-4 p-3 rounded bg-[#eef3f9]">

**Linked Data** publishes data on the web so that
- things have **global names**,
- facts are written in a **common, simple structure**,
- one dataset can **point to another**.

</div>
</div>
</div>

<!--
Ask the room: how many names or codes for malaria does your own system use? Who maintains the link between them?
-->

---

# The four Linked Data rules

<div class="grid grid-cols-2 gap-4 pt-2 text-sm">
<div class="ch"><ph-tag class="ch-ic" /><div><b>1 · Use IRIs as names for things.</b><br/>An IRI (Internationalized Resource Identifier) is like a web address, but for any thing: a disease, a patient, a hospital.</div></div>
<div class="ch"><ph-globe class="ch-ic" /><div><b>2 · Use HTTP IRIs, so people can look them up.</b><br/>Anyone can paste the name into a browser.</div></div>
<div class="ch"><ph-info class="ch-ic" /><div><b>3 · When someone looks up an IRI, return useful information,</b><br/>using standards such as RDF and SPARQL.</div></div>
<div class="ch"><ph-link class="ch-ic" /><div><b>4 · Include links to other IRIs,</b><br/>so people can discover more things.</div></div>
</div>

<div class="mt-5 p-3 rounded bg-[#eef3f9] text-sm">

**Example.** The IRI `http://id.nlm.nih.gov/mesh/D008288` names the MeSH concept "Malaria". Open it in a browser and NLM returns information about it. Rule 4 means that your data can say "my concept is the same as that one".

</div>

<div class="cite">Berners-Lee T. (2006) Linked Data. W3C Design Issues, w3.org/DesignIssues/LinkedData.html</div>

<!--
If the network allows it, open http://id.nlm.nih.gov/mesh/D008288 live in a browser: that is rule 3 at work.
-->

---

# RDF: everything is a triple

<div class="grid grid-cols-12 gap-8">
<div class="col-span-7">

<IllusTriple />

<div class="mt-3 text-sm">A set of triples is a <b>graph</b>: things are nodes, predicates are the arrows.</div>
</div>
<div class="col-span-5 text-sm">

**RDF** (Resource Description Framework) is the data model. A triple is one short sentence:

> *Patient 001* **has diagnosis** *falciparum malaria*.

| Part | Role | Can be |
|---|---|---|
| Subject | the thing we describe | IRI or blank node |
| Predicate | the kind of link or property | IRI |
| Object | the value or the other thing | IRI, blank node or literal |

</div>
</div>

<!--
Self-check question for later: "Patient 1 has malaria and a low haemoglobin" is two facts, so two triples.
-->

---

# The building blocks

<div class="grid grid-cols-3 gap-4 pt-2 text-sm">
<div class="ch"><ph-tag class="ch-ic" /><div><b>IRI</b>: a global name.<br/><code class="break-all">http://id.nlm.nih.gov/mesh/D008288</code> (malaria)</div></div>
<div class="ch"><ph-text-aa class="ch-ic" /><div><b>Literal</b>: a plain value: text, a number, a date.</div></div>
<div class="ch"><ph-hash class="ch-ic" /><div><b>Datatype</b>: <code>"7.2"^^xsd:decimal</code>, <code>"2026-03-14"^^xsd:date</code>. Types come from XML Schema (<code>xsd:</code>). No datatype: a string.</div></div>
<div class="ch"><ph-translate class="ch-ic" /><div><b>Language tag</b>: <code>"Malaria"@en</code>, <code>"Paludisme"@fr</code>.</div></div>
<div class="ch"><ph-circle-dashed class="ch-ic" /><div><b>Blank node</b>: a thing without a global name, a local connector. <code>_:b1</code> or <code>[ … ]</code>. Use sparingly: nobody can link to it from outside.</div></div>
<div class="ch"><ph-folder-simple class="ch-ic" /><div><b>Named graph</b>: a group of triples with its own name, e.g. "these came from clinic A". Part of RDF Datasets, written in TriG.</div></div>
</div>

<!--
The difference between "Malaria" and "Malaria"@en: the second carries a language tag. Multilingual labels matter in African settings: English, French, Portuguese, Hausa, Wolof…
-->

---

# A first file in Turtle

<div class="grid grid-cols-12 gap-6">
<div class="col-span-8 ho-code-sm">

```turtle
@prefix ex:   <https://example.org/hands-on/vocab#> .
@prefix pat:  <https://example.org/hands-on/patient/> .
@prefix mesh: <http://id.nlm.nih.gov/mesh/> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .

pat:p001 a ex:Patient ;                       # "a" means "is a"
    rdfs:label "Patient 001 (fictitious)"@en ;
    ex:diagnosis mesh:D016778 ;               # an IRI as object
    ex:lastHaemoglobin "7.2"^^xsd:decimal ;   # a typed literal
    ex:visitDate "2026-03-14"^^xsd:date .

mesh:D016778 rdfs:label "Malaria, Falciparum"@en ,   # two values, same predicate
                        "Paludisme à Plasmodium falciparum"@fr .
```

</div>
<div class="col-span-4 text-sm">

**Turtle** is the easiest text format for RDF.

- `.` ends a statement
- `;` repeats the **subject**
- `,` repeats subject **and** predicate
- `a` is short for `rdf:type`

`@prefix` is a shortcut: with the `mesh:` prefix above, `mesh:D016778` means
`<http://id.nlm.nih.gov/mesh/D016778>`.

</div>
</div>

<!--
Count the triples together: pat:p001 has five (type, label, diagnosis, haemoglobin, visit date) and mesh:D016778 has two labels. Seven triples.
-->

---

# Blank nodes, named graphs and formats

<div class="grid grid-cols-12 gap-6">
<div class="col-span-7 ho-code-sm">

```turtle
# TriG: Turtle plus named graphs
@prefix ex:  <https://example.org/hands-on/vocab#> .
@prefix pat: <https://example.org/hands-on/patient/> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

pat:clinicA-batch1 {          # the graph's name is the IRI before the braces
    pat:p001 ex:labResult [   # [ ... ] is a blank node
        ex:test "Hemoglobin" ;
        ex:value "7.2"^^xsd:decimal ;
        ex:unit "g/dL"
    ] .
}
```

</div>
<div class="col-span-5 text-sm">

**RDF is not a file format.** RDF is the model; Turtle, RDF/XML, JSON-LD and N-Triples are ways to write it. Programs that read RDF treat them the same.

<div class="mt-3 p-3 rounded bg-[#eef3f9]"><b>JSON-LD</b> is often the easiest to give to web developers.</div>

<div class="mt-3">The named graph lets you say where triples came from: here, a batch from clinic A.</div>

</div>
</div>

<!--
Use blank nodes sparingly: nobody can link to them from outside. JSON-LD is the usual bridge to web developers; Turtle is the easiest to read and write by hand.
-->

---

# Vocabularies you will meet

A **vocabulary** (or ontology) is a set of IRIs for classes and properties that many people agree to reuse. **Reuse before you invent.**

| Vocabulary | Prefix | Use it to say | Health example |
|---|---|---|---|
| **RDFS** | `rdfs:` | labels, comments, classes, subclasses, domain and range | `ex:Malaria rdfs:subClassOf ex:InfectiousDisease` |
| **OWL 2** | `owl:` | richer meaning: equivalent classes, restrictions, `owl:sameAs` | a class `MalariaCase` is a case with an infection by a *Plasmodium* |
| **SKOS** | `skos:` | concept schemes: preferred and alternative labels, broader/narrower, mappings between schemes | `skos:exactMatch` between an ICD-11 and a MeSH concept |
| **DCTERMS** | `dcterms:` | Dublin Core metadata: title, creator, date, licence, source | the licence of a dataset |
| **PROV-O** | `prov:` | provenance: who or what produced data, and from what | a diagnosis `prov:wasAttributedTo` a clinic |

<div class="ho-code-sm mt-3">

```turtle
icd11:579583286 skos:prefLabel "Plasmodium falciparum malaria"@en ;   # SKOS
                skos:exactMatch mesh:D016778 .
pat:dx001 prov:wasAttributedTo pat:clinicA ;                         # PROV-O
          prov:generatedAtTime "2026-03-14T09:30:00Z"^^xsd:dateTime .
```

</div>

<!--
Reuse before you invent. SKOS is the vocabulary we use most in part 3 (mappings), PROV-O the one that makes a mapping auditable.
The code excerpt leaves out its @prefix lines.
-->

---

# Two jobs that people mix up

<div class="grid grid-cols-2 gap-6 text-sm">
<div class="p-3 rounded bg-[#eef3f9]">

### <ph-brain class="col-ic" /> Meaning (semantics)
What do the terms mean? **RDFS and OWL.** They support **inference**: from "falciparum malaria is a kind of malaria" and "patient 1 has falciparum malaria", a reasoner infers "patient 1 has malaria".

**Open world:** a missing fact is *unknown*, not false.

</div>
<div class="p-3 rounded bg-[#fff6e6]">

### <ph-check-square class="col-ic" /> Validation (data quality)
Does this record have what my application needs? **SHACL** (W3C). **Closed world** for the data you give it: a missing value is a **violation**.

<div class="ho-code-xs">

```turtle
ex:LabObservationShape a sh:NodeShape ;
  sh:targetClass ex:LabObservation ;
  sh:property [ sh:path ex:unit ; sh:minCount 1 ;
                sh:maxCount 1 ; sh:datatype xsd:string ] .
```

</div>
</div>
</div>

<div class="grid grid-cols-12 gap-6 items-center mt-3">
<div class="col-span-6"><IllusWorlds /></div>
<div class="col-span-5 text-sm p-3 rounded bg-[#fbe3e8]"><b>OWL is not a validation language.</b> "Every lab observation has a unit" in OWL will <i>not</i> reject a record with no unit: a reasoner assumes the unit exists somewhere.</div>
</div>

<!--
SHACL or ShEx? Both check RDF against shapes. SHACL is a W3C Recommendation (2017), widely supported (pySHACL, TopBraid, Jena). ShEx is a community specification with a compact syntax; HL7 uses ShEx for FHIR RDF (fhir.shex). Pick the one your tools and partners use.
The full shapes file is 03-medical-examples/shapes.ttl; we run it in part 3.
-->

---

# SPARQL: your first query

<div class="grid grid-cols-12 gap-6">
<div class="col-span-7">

```sparql
PREFIX ex:   <https://example.org/hands-on/vocab#>
PREFIX pat:  <https://example.org/hands-on/patient/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?disease ?label
WHERE {
  pat:p001 ex:diagnosis ?disease .   # triple pattern
  ?disease rdfs:label ?label .       # joins on ?disease
}
```

</div>
<div class="col-span-5 text-sm">

**SPARQL** is the query language for RDF. It feels like SQL, but it matches **graph patterns**: triples with variables (`?x`). The engine finds every way the variables fit the data.

- each line ending in `.` is a **triple pattern**
- a variable in two patterns **joins** them, as a foreign key would in SQL
- `PREFIX` works like Turtle's `@prefix`

<div class="mt-3 p-3 rounded bg-[#eef3f9]">On the Turtle file from before, this returns <code>mesh:D016778</code> twice: once per label (English and French).</div>

</div>
</div>

<!--
Point at the join: ?disease appears in both patterns. That is all a join is in SPARQL.
-->

---

# OPTIONAL and FILTER

<div class="grid grid-cols-2 gap-6">
<div>

**OPTIONAL** keeps a row even if the extra pattern has no match. Real health data is full of gaps.

<div class="ho-code-sm">

```sparql
SELECT ?disease ?label ?frenchLabel
WHERE {
  pat:p001 ex:diagnosis ?disease .
  OPTIONAL { ?disease rdfs:label ?label .
             FILTER(LANG(?label) = "en") }
  OPTIONAL { ?disease rdfs:label ?frenchLabel .
             FILTER(LANG(?frenchLabel) = "fr") }
}
```

</div>
</div>
<div>

**FILTER** removes rows that fail a test: `LANG()`, `LANGMATCHES`, `CONTAINS`, `STRSTARTS`, `REGEX`, and comparisons on numbers and dates.

<div class="ho-code-sm">

```sparql
SELECT ?patient ?value
WHERE {
  ?patient ex:lastHaemoglobin ?value .
  FILTER(?value < 8.0)   # exercise value only
}
```

</div>
</div>
</div>

<div class="text-xs opacity-70 mt-4">PREFIX lines are left out on this slide and the next two; they are the same as on the previous slide.</div>

<!--
Self-check 3: OPTIONAL matters because records are incomplete, and you still want them in the result.
The cut-off of 8.0 is an exercise value only, not clinical guidance.
-->

---

# Sorting, limits and aggregates

<div class="grid grid-cols-2 gap-6">
<div>

<div class="ho-code-sm">

```sparql
SELECT DISTINCT ?patient ?visit
WHERE { ?patient ex:visitDate ?visit . }
ORDER BY DESC(?visit)   # newest first
LIMIT 10                # always use LIMIT on public endpoints
```

</div>

<div class="text-sm mt-3"><code>DISTINCT</code> removes duplicate rows; <code>ORDER BY</code> sorts; <code>LIMIT</code> protects you and the endpoint.</div>
</div>
<div>

<div class="ho-code-sm">

```sparql
SELECT ?disease (COUNT(?patient) AS ?cases)
WHERE { ?patient ex:diagnosis ?disease . }
GROUP BY ?disease
HAVING (COUNT(?patient) > 1)   # HAVING filters groups
ORDER BY DESC(?cases)
```

</div>

<div class="text-sm mt-3"><b>Aggregates:</b> <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code>, <code>MAX</code>, <code>GROUP_CONCAT</code>. Everything not aggregated must be listed in <code>GROUP BY</code>.</div>
</div>
</div>

<!--
Public endpoints are shared and rate-limited: keep a LIMIT on every exploratory query.
-->

---

# ASK, CONSTRUCT and property paths

<div class="grid grid-cols-3 gap-5 text-sm">
<div>

**ASK** returns **true or false**: is there any patient with a haemoglobin below 8?

<div class="ho-code-xs">

```sparql
ASK {
  ?patient ex:lastHaemoglobin ?v .
  FILTER(?v < 8.0)
}
```

</div>
</div>
<div>

**CONSTRUCT** returns **triples**: it builds a new graph, e.g. to convert data to another vocabulary.

<div class="ho-code-xs">

```sparql
CONSTRUCT {
  ?disease skos:inScheme
           ex:LocalMalariaList .
}
WHERE { ?patient ex:diagnosis ?disease . }
```

</div>
</div>
<div>

**Property paths** follow several links in one step. `rdfs:subClassOf*` means "zero or more steps up the class hierarchy".

<div class="ho-code-xs">

```sparql
SELECT ?disease
WHERE {
  ?disease rdfs:subClassOf* ex:Malaria .
}
```

</div>
</div>
</div>

<div class="mt-5 text-sm p-3 rounded bg-[#eef3f9]">Other path operators you will meet: <code>/</code> (sequence, e.g. <code>wdt:P31/wdt:P279*</code> on Wikidata), <code>|</code> (alternative), <code>^</code> (inverse), <code>+</code> (one or more).</div>

<!--
You meet all three again: ASK and CONSTRUCT on the local files in part 3 (queries 04 and 06), property paths in query 03 and on Wikidata in exercise 6.
-->

---

# SERVICE: one query, several endpoints

<div class="grid grid-cols-12 gap-6">
<div class="col-span-7 ho-code-sm">

```sparql
PREFIX up: <http://purl.uniprot.org/core/>

SELECT ?name
WHERE {
  SERVICE <https://sparql.uniprot.org/sparql> {
    <http://purl.uniprot.org/uniprot/P68871>   # haemoglobin subunit beta
        up:recommendedName/up:fullName ?name .
  }
}
```

</div>
<div class="col-span-5 text-sm">

`SERVICE` sends a part of the query to **another** SPARQL endpoint: one query, several datasets.

In part 4 you run one: **Wikidata** finds the genes linked to sickle cell disease, and **UniProt** gives the protein names.

<div class="mt-3 p-3 rounded bg-[#fff6e6]"><b>Limits.</b> Federation is slower, and many endpoints only allow calls to a short list of other endpoints.</div>

</div>
</div>

<!--
Exercise 13 does this from Wikidata to UniProt; it takes about 10 seconds. Exercise 14 goes from UniProt to Rhea.
-->

---

# FAIR principles (2016)

Data should be **F**indable, **A**ccessible, **I**nteroperable and **R**eusable, by humans **and** machines.

| Principle | In health data | Linked Data helps by… |
|---|---|---|
| **Findable** | a persistent identifier and rich metadata | HTTP IRIs, DCAT/DCTERMS metadata |
| **Accessible** | retrievable by a standard protocol, with authentication where needed | HTTP, SPARQL, metadata that stays when data is closed |
| **Interoperable** | shared vocabulary, qualified links to other data | RDF, SKOS/SSSOM mappings, standard vocabularies |
| **Reusable** | clear licence and provenance | DCTERMS licence, PROV-O |

<div class="grid grid-cols-2 gap-6 mt-4 text-sm">
<div class="p-3 rounded bg-[#fff6e6]"><b>FAIR is not the same as open.</b> Data can be FAIR and still access-controlled, which matters for patient data.</div>
<div class="p-3 rounded bg-[#eef3f9]">In Africa, <b>VODAN-Africa</b> applies FAIR to clinic records and keeps them in local FAIR Data Points (part 2).</div>
</div>

<div class="cite">Wilkinson M.D. et al. (2016) The FAIR Guiding Principles for scientific data management and stewardship. Scientific Data 3:160018, doi:10.1038/sdata.2016.18</div>

<!--
The access-control point matters most for patient data: the metadata can be open while the records stay closed. VODAN-Africa comes back in part 2 (data visiting).
-->

---

# Cheat sheet

<div class="grid grid-cols-12 gap-8">
<div class="col-span-7">

| I want to… | Use |
|---|---|
| name a thing globally | an HTTP IRI |
| write RDF by hand | Turtle |
| say "same meaning as" between code systems | `skos:exactMatch`, `skos:closeMatch`, SSSOM |
| say who made a statement | PROV-O |
| check that a record has a unit and a code | SHACL |
| say a class is a kind of another class | `rdfs:subClassOf` |
| ask a yes/no question | `ASK` |
| join two endpoints | `SERVICE` |

</div>
<div class="col-span-5 text-sm">

### <ph-question class="col-ic" /> Quick self-check

1. A triple: *"Patient 1 – hasDiagnosis – malaria"* or *"Patient 1 has malaria and a low haemoglobin"*?
2. `"Malaria"` versus `"Malaria"@en`?
3. Why does `OPTIONAL` matter for medical data?
4. A record has no unit. Which finds that: OWL or SHACL?
5. What does `SERVICE` do?

</div>
</div>

<!--
Answers: (1) the first; the second has two facts. (2) the second has a language tag. (3) records are incomplete, and you still want them in the result. (4) SHACL. (5) it runs part of the query on another endpoint.
-->

---
layout: section
---

<div class="sec-icon"><ph-heartbeat /></div>

# 2 · Why Linked Data matters in eHealth

The real problem, where Linked Data fits, and where it does not · about 20 minutes

<!--
All facts in this part come from the project report, "Healthcare semantic interoperability and KGs" (state as of October 2026). The report marks some claims as "not re-verified" or "conflict": check the report before you quote a number in public.
-->

---

# One clinical idea, many codes

*Malaria caused by* Plasmodium falciparum, as different systems write it:

| System | What it holds | "Falciparum malaria" |
|---|---|---|
| A clinic's own dictionary | local or interface terminology | a local code, e.g. `MAL-F` (invented in our examples) |
| CIEL (in OpenMRS) | multilingual interface terminology, default OpenMRS concept source | a CIEL concept ID |
| ICD-10 | WHO classification, still the working classification for reporting | a code in the malaria range `B50`–`B54` (we verified only `B50.0`, cerebral malaria) |
| ICD-11 | WHO classification in force since January 2022 | `1F40` in the MMS linearization |
| SNOMED CT | clinical terminology with a formal model | a numeric concept ID (licensed) |
| MeSH | NLM subject headings, used for literature | `D016778` |

<div class="text-sm mt-3">The CIEL and SNOMED CT codes for malaria are left out on purpose: we could not verify them.</div>

<div class="cite">Report: "Terminologies split the world into licensed and unlicensed reasoning"; "Terminology adoption: ICD-10 for reporting, CIEL at the point of care, SNOMED arriving"</div>

<!--
Ask the room which of these code systems their own systems use.
The ICD-11 and MeSH codes above are the ones in 03-medical-examples/terminology-mappings.ttl.
-->

---

# Aggregate reports versus patient records

<div class="grid grid-cols-12 gap-8 items-center">
<div class="col-span-6">
<IllusCrosswalks />
</div>
<div class="col-span-6 text-sm">

Three layers in Africa, as the report describes them:

1. **WHO-FIC classifications** (ICD-10, moving to ICD-11) for aggregate and mortality reporting in **DHIS2**: ministries of health in more than 90 countries, 75 at national scale (April 2025).
2. **CIEL** (and SNOMED CT in South Africa) at the **point of care**, in patient-level systems such as OpenMRS.
3. **Explicit crosswalks** between ICD-10, ICD-11, SNOMED and CIEL, needed to connect the two worlds.

<div class="mt-3 p-3 rounded bg-[#eef3f9]">A record says "falciparum malaria" in a point-of-care code; the monthly DHIS2 report counts "malaria cases". Someone maps one to the other, usually in a spreadsheet or in code. Linked Data asks that the mapping be a <b>shared, explicit, versioned object</b>.</div>

</div>
</div>

<div class="cite">Report: "Africa runs on a global-goods stack that is ready for a semantic layer"; "Terminology adoption…"</div>

<!--
DHIS2 country counts differ by source: 75 at national scale by HISP's April 2025 count; "133 countries" in a secondary summary, which probably counts all uses.
-->

---

# The four layers of interoperability

<div class="grid grid-cols-12 gap-6 items-center">
<div class="col-span-5">
<IllusInteropStack />
</div>
<div class="col-span-7">

| Layer | Question | Where Linked Data helps |
|---|---|---|
| **Foundational** | Can the systems connect? | little: connection is not the main issue |
| **Structural** | Same data format? (FHIR, openEHR, OMOP) | FHIR has an RDF form; RDF holds several models side by side |
| **Semantic** | Same meaning? (SNOMED CT, ICD, LOINC) | **the main contribution**: shared identifiers, explicit mappings, provenance |
| **Organisational** | Policy, law, governance aligned? | none directly; provenance and FAIR metadata support audit |

<div class="text-sm mt-3">The report: <i>"a knowledge graph contributes mainly at the semantic layer."</i> It cannot replace the plumbing (FHIR, openEHR) or the governance.</div>

</div>
</div>

<div class="cite">HIMSS (2019) four levels of interoperability, as used in the report: "Interoperability is a stack, and semantics is the thinnest layer"</div>

<!--
Semantics is the thinnest layer of the stack, and it is where a knowledge graph contributes. FHIR, openEHR and OMOP do the structural work; governance is the organisational layer.
-->

---

# Where Linked Data helps

<div class="grid grid-cols-2 gap-4 text-sm">
<div class="ch"><ph-fingerprint class="ch-ic" /><div><b>Global identifiers.</b> <code>http://id.nlm.nih.gov/mesh/D016778</code> means the same in every dataset that uses it. Reuse an IRI and you get a free join key: in part 4 the MeSH ID connects Wikidata and the MeSH endpoint.</div></div>
<div class="ch"><ph-arrows-left-right class="ch-ic" /><div><b>Explicit mappings.</b> Mappings are the weak point: they are <b>lossy</b>, coverage is rarely reported (27% of studies in one review), metadata is poor. <b>SKOS</b> says how close (<code>exactMatch</code>, <code>closeMatch</code>, <code>broadMatch</code>); <b>SSSOM</b> adds why and who.</div></div>
<div class="ch"><ph-clock-counter-clockwise class="ch-ic" /><div><b>Provenance with PROV-O.</b> Every diagnosis and mapping can say who made it and when: cheap to add now, hard to add later.</div></div>
<div class="ch"><ph-puzzle-piece class="ch-ic" /><div><b>Integration without a fixed schema.</b> Add a property or a source without redesigning tables. FHIR, OMOP and openEHR are complementary; the ETL between them is the dominant cost.</div></div>
</div>

<div class="cite">Report: "The global open problems are lossy mappings, licences and missing evidence"; "Information models converge as complementary layers with formal bridges"; "Semantic Web technology is in production, but in specific places"</div>

<!--
SSSOM (Simple Standard for Sharing Ontological Mappings) is listed in the report as an emerging standard used by MONDO and OBO.
The report's reference stack keeps "cross-system mappings kept as SSSOM with provenance in PROV-O"; the report calls this the researchers' synthesis of a 2026 reference stack, not a published blueprint.
-->

---

# Where Linked Data helps (continued)

<div class="grid grid-cols-2 gap-4 text-sm">
<div class="ch ho-tight"><ph-paper-plane-tilt class="ch-ic" /><div><b>Federated queries and data visiting.</b> With <code>SERVICE</code>, one query reaches several endpoints. For patient data the stronger idea is <b>data visiting</b>: the data stays, the algorithm travels (VODAN-Africa, local FAIR Data Points).</div></div>
<div class="ch ho-tight"><ph-file-code class="ch-ic" /><div><b>FHIR RDF</b> is Normative in the R6 build; R4 is today's production workhorse. <code>fhir:v</code> now holds every primitive value, so R4-era SPARQL needs migration. The ShEx schema <code>fhir.shex</code> is the normative validation.</div></div>
</div>

<IllusDataVisiting class="mt-2" />

<div class="ch ho-tight mt-2"><ph-robot class="ch-ic" /><div><b>Auditability for AI.</b> GPT-4 scored <b>33.9% exact match</b> on ICD-10-CM codes and often invented codes that do not exist. <b>LLMs should select codes, not generate them</b>: a terminology or graph gives the list to choose from, and provenance for the answer.</div></div>

<div class="cite">Report: "FAIR and VODAN-Africa"; "FHIR R4 runs production while R6 makes RDF normative" (R6 publication not confirmed by October 2026); "LLMs need terminologies and graphs as guardrails" · Soroush et al., NEJM AI 2024</div>

<!--
R4 is the production workhorse today; the report could not confirm that R6 had been formally published by October 2026.
For stronger models, the value of the graph lies more in provenance and auditability than in raw accuracy.
-->

---

# Honest limits

<div class="grid grid-cols-2 gap-x-6 gap-y-2 text-[0.8rem] leading-snug">
<div class="ch ho-tight"><ph-lock class="ch-ic" /><div><b>Licensing.</b> SNOMED CT is licensed. The free Global Patient Set omits IS-A and attribute relationships: no subsumption queries without a licence. Our files hold SNOMED CT <i>identifiers</i> only.</div></div>
<div class="ch ho-tight"><ph-hard-drives class="ch-ic" /><div><b>Runtime terminology work is not SPARQL.</b> <code>$expand</code>, <code>$validate-code</code>, <code>$lookup</code>, <code>$translate</code>, <code>$subsumes</code> run on FHIR terminology servers (Snowstorm, Ontoserver, OCL, HAPI, Firely). RDF is the integration and mapping hub.</div></div>
<div class="ch ho-tight"><ph-arrows-split class="ch-ic" /><div><b>Mappings are lossy.</b> A <code>closeMatch</code> is not an <code>exactMatch</code>; SNOMED expressions and ICD-11 clusters do not line up one-to-one. Keep the match type.</div></div>
<div class="ch ho-tight"><ph-gauge class="ch-ic" /><div><b>Performance.</b> Public endpoints are rate-limited and time out on large scans: use them to learn and explore. In production, host your own store, or use FHIR or SQL for runtime queries.</div></div>
<div class="ch ho-tight"><ph-student class="ch-ic" /><div><b>Skills.</b> In Africa the barriers are mainly governance, sustainability and semantics, not missing software. Linked Data is one more skill set.</div></div>
<div class="ch ho-tight"><ph-warning class="ch-ic" /><div><b>Open data has gaps.</b> In part 4, Wikidata returns a malformed ICD-10 value and many empty cells. Check before you rely on a source.</div></div>
<div class="ch ho-tight col-span-2"><ph-flask class="ch-ic" /><div><b>Evidence is still thin.</b> The strongest validated use of biomedical knowledge graphs is <b>drug repurposing</b>; clinical decision support inside care workflows is mostly at pilot stage.</div></div>
</div>

<div class="cite">Report: "Terminologies split the world…"; "Semantic Web technology is in production…"; "African challenges, as the evidence states them"</div>

<!--
Skills: the report's national table finds FHIR skills are the main barrier in places such as Uganda.
Keep the match type when you map: do not flatten a closeMatch into an exactMatch.
-->

---

# The African context

<div class="grid grid-cols-2 gap-6 text-[0.8rem] leading-snug">
<div>

- **DHIS2**, the dominant HMIS: national instances stayed online in 2025 when many project-funded systems shut down; WHO AFRO embedded an ICD-11-based cause-of-death certification tool. Counts differ: 75 countries at national scale (HISP, April 2025) vs "133 countries" in a secondary summary <span class="warn">conflict</span>
- **OpenMRS** at the point of care: OpenMRS 3 grew from 13 facilities (Sept 2023) to about 1,400 (Nov 2024)
- **OpenHIE**, the template for national exchanges (OpenHIM, registries, shared record, terminology service): Kenya, Rwanda, Nigeria and Botswana converge on it
- **OCL and CIEL**: CIEL, mapped to SNOMED CT and others, is used in more than 40 countries; the report calls its mappings "Africa's working terminology bridge"

</div>
<div>

- **SNOMED CT**: South Africa joined SNOMED International in 2026; ICD-10 remains the working classification; ICD-11 is at pilot or planning stage
- **VODAN-Africa**: FAIR, RDF-based records in local FAIR Data Points, "visited" by algorithms; reported scale differs by source <span class="warn">conflict</span>
- **Sickle Cell Disease Ontology (SCDO)**: African-led, linked to SNOMED, ICD and OMIM; latest BioPortal release April 2021, so ask who maintains it
- **Sovereignty**: after the 2025 funding cuts, systems hosted by outside partners were lost or switched off in some countries. Data sovereignty is an engineering requirement

</div>
</div>

<div class="cite">Report, Part II "The African context" · OCL API tested on 2 and 15 December 2026: anonymous requests refused, so this session does not query CIEL live</div>

<!--
OpenMRS's own figures (80+ countries, 8,100+ facilities) are self-reported.
Most national FHIR implementation guides are early drafts.
The report could not confirm whether CIEL's redistribution terms cover non-member low- and middle-income countries, nor the 2025–2026 status of the VODAN FAIR Data Points.
-->

---
layout: center
class: text-center
---

<div class="sec-icon"><ph-chats-circle /></div>

# Discussion

<div class="text-left max-w-3xl mx-auto mt-6 text-lg leading-relaxed">

1. In your system, where does a diagnosis get its code? Who maintains the mapping to the report categories?
2. Which of your questions needs a patient-level answer, and which needs only counts? Which data must never leave the site?
3. If you could publish one mapping table openly, which would help your region most?

</div>

<!--
Ten minutes if time allows; otherwise move these questions to the wrap-up.
-->

---
layout: section
---

<div class="sec-icon"><ph-first-aid-kit /></div>

# 3 · Medical examples

Read, query, map and validate a fictitious patient record · everything runs on your laptop

<!--
Malaria, sickle cell disease, tuberculosis and HIV. All patient data is fictitious.
Timing: the agenda gives this block 20 minutes, but the walkthrough in 03-medical-examples/README.md suggests 65 (A 10, B 20, C 15, D 20). In a 3-hour session, show B to D on screen and let pairs try one exercise from each.
-->

---

# The files

<div class="grid grid-cols-12 gap-6">
<div class="col-span-7">

| File | What it is |
|---|---|
| `patient-example.ttl` | one fictitious child: an encounter, two diagnoses, two haemoglobin results, one medication |
| `terminology-mappings.ttl` | mappings between ICD-10, ICD-11, MeSH, SNOMED CT and one invented local code, in SKOS |
| `terminology-mappings.sssom.tsv` | the same mappings in SSSOM |
| `shapes.ttl` | SHACL shapes: a valid lab observation, a valid diagnosis |
| `patient-invalid.ttl` | deliberately invalid records |
| `queries/` | six local SPARQL queries |
| `run_local.py` | runs the queries, and SHACL if `pyshacl` is installed |

```bash
pip install rdflib pyshacl     # pyshacl is optional
python run_local.py
```

</div>
<div class="col-span-5 text-sm">
<div class="p-3 rounded bg-[#eef3f9]">

**Why not FHIR RDF?** It is the right format for real exchange, but long and hard to read for a first lesson: every value sits inside `fhir:v`, and lists are nested. We use a tiny `ex:` vocabulary so you can see the triples. These files are **not** FHIR RDF.

</div>
<div class="mt-3 p-3 rounded bg-[#fff6e6]">

**No Python?** Upload the folder to a hosted notebook (e.g. Google Colab), run `!pip install rdflib pyshacl` then `!python run_local.py`, or follow on the facilitator's screen.

</div>
</div>
</div>

<!--
The files are small enough to read in full. run_local.py also checks the syntax of every file first.
-->

---

# Part A · Read the record

<IllusPatientGraph class="mt-1" />

<div class="grid grid-cols-2 gap-x-8 gap-y-1 text-[0.8rem] mt-3">
<div><b>1.</b> Find the three kinds of thing: the patient, the clinical facts, and the concepts (<code>skos:Concept</code>) that name the codes.</div>
<div><b>2.</b> <code>dx001</code> uses a <b>local</b> code, <code>dx002</code> an <b>ICD-11</b> code. Why is that a problem for a report that counts all malaria cases?</div>
<div><b>3.</b> Find the two <code>prov:</code> triples on each diagnosis. Who recorded it, and when?</div>
<div><b>4.</b> The observation has <code>ex:value 7.2</code>. Which datatype does Turtle give this number?</div>
</div>

<!--
About 10 minutes. The drawing leaves out the ex:encounter links from the diagnoses and the first observation to pat:enc001.
Answer to 4: xsd:decimal.
Answer to 3: prov:wasAttributedTo pat:clinicA and prov:generatedAtTime 2026-03-14T09:30 (dx001) / 09:40 (dx002).
-->

---

# The record in Turtle

<div class="grid grid-cols-12 gap-6">
<div class="col-span-8 ho-code-xs">

```turtle {7-8|15-16|all}
# dx001 uses only the clinic's LOCAL code. A mapping links it to ICD-11.
pat:dx001 a ex:Diagnosis ;
    ex:subject pat:p001 ;
    ex:encounter pat:enc001 ;
    ex:code loc:MAL-F ;
    rdfs:label "Falciparum malaria"@en ;
    prov:wasAttributedTo pat:clinicA ;
    prov:generatedAtTime "2026-03-14T09:30:00Z"^^xsd:dateTime .

# LOINC 718-7 = Hemoglobin [Mass/volume] in Blood
pat:obs001 a ex:LabObservation ;
    ex:subject pat:p001 ;
    ex:encounter pat:enc001 ;
    ex:code loinc:718-7 ;
    ex:value 7.2 ;                       # xsd:decimal
    ex:unit "g/dL" ;                     # UCUM unit code
    dcterms:date "2026-03-14"^^xsd:date .

loc:MAL-F a skos:Concept ;
    skos:notation "MAL-F" ;
    skos:prefLabel "Malaria, falciparum (clinic dictionary)"@en ;
    skos:note "Invented local code for teaching. Not a CIEL or any real dictionary ID."@en .
```

</div>
<div class="col-span-4 text-sm">

An excerpt of `patient-example.ttl`.

- **Provenance** on every diagnosis: who (`prov:wasAttributedTo`) and when (`prov:generatedAtTime`).
- A bare number such as `7.2` is an `xsd:decimal` in Turtle; the unit is a UCUM code.
- The codes are **concepts** too, so the file describes itself.

<div class="mt-3 p-3 rounded bg-[#fff6e6]">ICD-11, LOINC and ATC codes in the file are real. The local code <code>MAL-F</code> is <b>invented</b>.</div>

</div>
</div>

<!--
Click once to highlight the provenance triples, once more for the value and its unit.
-->

---

# Part B · Query it

<div class="grid grid-cols-12 gap-6">
<div class="col-span-8">

| Query | Teaches | Exercise |
|---|---|---|
| `01-diagnoses-and-codes` | basic pattern, `OPTIONAL`, language filter | add the French label (`"fr"`); only the local concept has one |
| `02-lab-results` | `ORDER BY`, joining a code to its label | add a column for the LOINC notation |
| `03-codes-via-mappings` | property paths over mappings | why does malaria reach MeSH, but not through a direct link? Add `skos:broadMatch` to the path |
| `04-ask-low-haemoglobin` | `ASK` | change the cut-off to 12: what does the answer say? |
| `05-mappings-per-predicate` | `GROUP BY` | which kind of match is most common? Is that a good sign? |
| `06-construct-patient-summary` | `CONSTRUCT`, `FILTER NOT EXISTS` | produce the *first* result instead of the latest |

</div>
<div class="col-span-4 text-sm">

Run `python run_local.py` and read the output next to each query in `queries/`.

<div class="ho-code-xs mt-2">

```text
--- 01-diagnoses-and-codes.rq
diagnosis | text                | notation
pat:dx001 | Falciparum malaria  | MAL-F
pat:dx002 | Sickle cell disease | 3A51

--- 02-lab-results.rq
date       | value | unit
2026-03-14 | 7.2   | g/dL
2026-03-28 | 10.8  | g/dL
```

</div>
<div class="text-xs opacity-70">Output shortened: some columns left out.</div>
</div>
</div>

<!--
Let each pair pick two of the six exercises, then compare.
-->

---

# Query 03 · From a local code to MeSH

<IllusMappingPath />

<div class="grid grid-cols-12 gap-6 mt-2">
<div class="col-span-7 ho-code-xs">

```sparql
SELECT ?diagnosisText ?recordedCode ?meshId ?meshLabel
WHERE {
  ?diagnosis a ex:Diagnosis ;
             rdfs:label ?diagnosisText ;
             ex:code ?recordedCode .
  ?recordedCode
      (skos:exactMatch|skos:closeMatch|^skos:exactMatch|^skos:closeMatch)+ ?target .
  FILTER(STRSTARTS(STR(?target), "http://id.nlm.nih.gov/mesh/"))
  ?target skos:notation ?meshId ;
          skos:prefLabel ?meshLabel .
}
```

</div>
<div class="col-span-5 text-[0.8rem]">

The **local** code has no direct MeSH link: the path reaches MeSH in **two steps**, through ICD-11. `+` means one or more steps; `^` follows a link backwards.

**Exercise.** Add `skos:broadMatch` to the path. What changes?

</div>
</div>

<!--
Answer, checked with rdflib: with skos:broadMatch in the path, falciparum malaria also reaches mesh:D008288 "Malaria", a wider concept, so the malaria diagnosis now gives two MeSH rows. Good for search, risky for counting: a broader match is not the same case definition.
-->

---

# ASK, GROUP BY and CONSTRUCT: the results

<div class="grid grid-cols-3 gap-5 text-sm">
<div class="p-3 rounded bg-[#eef3f9]">

**04 · ASK** Is there any haemoglobin result below 8 g/dL?

<div class="text-2xl font-bold mt-2 mb-2">true</div>

<div class="text-xs">The cut-off is for the exercise only, not clinical guidance.</div>

**Exercise:** change it to 12. ASK only says whether <i>any</i> result matches.

</div>
<div class="p-3 rounded bg-[#eef3f9]">

**05 · GROUP BY** Mappings of each kind:

| kind | mappings |
|---|---|
| `skos:closeMatch` | 7 |
| `skos:exactMatch` | 6 |
| `skos:broadMatch` | 2 |

More close than exact matches: is that a good sign for a mapping set?

</div>
<div class="p-3 rounded bg-[#eef3f9]">

**06 · CONSTRUCT** A new graph with each patient's latest haemoglobin:

<div class="ho-code-xs">

```turtle
pat:p001
  summary:latestHaemoglobin 10.8 ;
  summary:latestHaemoglobinDate
      "2026-03-28"^^xsd:date .
```

</div>

`FILTER NOT EXISTS` keeps the result with no later one.

</div>
</div>

<!--
Answer for the cut-off of 12, checked with rdflib: still true (both 7.2 and 10.8 are below 12). That is the point: ASK does not tell you how many or which.
Mapping counts: few exactMatch and many closeMatch means the set needs caution before you use it to count cases.
-->

---

# Part C · Mappings in SKOS and in SSSOM

<div class="grid grid-cols-2 gap-6">
<div>

**SKOS** (`terminology-mappings.ttl`)

<div class="ho-code-xs">

```turtle
loc:MAL-F a skos:Concept ;
    skos:prefLabel "Malaria, falciparum (clinic dictionary)"@en ;
    skos:closeMatch icd11:579583286 .  # curated by hand

icd11:579583286 a skos:Concept ;
    skos:notation "1F40" ;              # ICD-11 MMS code
    skos:prefLabel "Plasmodium falciparum malaria"@en ;
    skos:broadMatch mesh:D008288 ;
    skos:exactMatch mesh:D016778 .
```

</div>
</div>
<div>

**SSSOM** (`terminology-mappings.sssom.tsv`), one row per mapping:

<div class="text-[0.68rem]">

| field | value |
|---|---|
| subject_id | `LOCAL:MAL-F` |
| predicate_id | `skos:closeMatch` |
| object_id | `ICD11F:579583286` |
| mapping_justification | `semapv:ManualMappingCuration` |
| confidence | 0.8 |
| comment | Invented local code. Mapping written by hand for this exercise. |

</div>
</div>
</div>

<div class="grid grid-cols-2 gap-x-8 text-[0.8rem] mt-3">
<div><b>1.</b> Count the <code>skos:exactMatch</code> in both files: they must agree (6).<br/><b>2.</b> Find a row with a lower <code>confidence</code>; read its comment. Would you count cases with it?</div>
<div><b>3.</b> SSSOM has <code>mapping_justification</code> and <code>mapping_provider</code>; SKOS has neither. What do you lose with SKOS only?<br/><b>4.</b> Add a mapping row of your own. Leave a cell empty if you do not know.</div>
</div>

<!--
Question 2: the lowest confidence (0.6) is on the pulmonary tuberculosis row (ICD-11 1B10 may be wider than "pulmonary") and on the ICD-10 D57.0 to ICD-11 3A51.2 row (scope may differ).
Question 3: without the justification and provider you lose the audit trail: who made the mapping, how, and how sure they were.
-->

---

# Where the codes come from

<div class="grid grid-cols-12 gap-6 text-[0.8rem]">
<div class="col-span-7">

Every real code was checked on **2 December 2026**:

| Code type | Checked in | Result |
|---|---|---|
| ICD-10, ICD-11, SNOMED CT ID, MeSH | Wikidata (P494, P7329, P7807, P5806, P486) | values copied from Wikidata |
| MeSH IDs and labels | NLM MeSH SPARQL endpoint | all 9 found |
| LOINC 718-7 | Wikidata Q10431462, P4338 | found |
| ATC P01BF01 | Wikidata Q2981100, P267 | found |
| **CIEL concept IDs** | OCL API | **not verified**: HTTP 403, so no CIEL code |

</div>
<div class="col-span-5">

**Things to flag**

- Wikidata is crowd-edited: a **convenient source to check**, not an authority. For real mappings use the WHO ICD-11 browser and a licensed SNOMED CT browser.
- ICD-11 `1B10` may be wider than "pulmonary tuberculosis": marked `closeMatch`, low confidence.
- SNOMED CT appears as **numbers only**: names and relationships are licensed content.
- Pairs that only share a Wikidata item are justified as `semapv:UnspecifiedMatching`: nobody reviewed them clinically.

</div>
</div>

<!--
Cells that were empty in Wikidata were left empty on purpose. There is no SNOMED CT ID for malaria, tuberculosis or sickle cell disease in the files because Wikidata does not hold one for these items; we did not fill the gap from memory.
-->

---

# Part D · Validate with SHACL

<div class="grid grid-cols-12 gap-6">
<div class="col-span-6 ho-code-xs">

```turtle
shape:LabObservationShape a sh:NodeShape ;
    sh:targetClass ex:LabObservation ;
    sh:property [
        sh:path ex:code ;
        sh:minCount 1 ; sh:maxCount 1 ;   # exactly one code
        sh:nodeKind sh:IRI ;
        sh:pattern "^https://loinc\\.org/" ] ;
    sh:property [
        sh:path ex:value ;
        sh:minCount 1 ; sh:maxCount 1 ;
        sh:datatype xsd:decimal ] ;
    sh:property [
        sh:path ex:unit ;
        sh:minCount 1 ; sh:maxCount 1 ;
        sh:datatype xsd:string ] .
```

<div class="text-xs opacity-70">Excerpt of <code>shapes.ttl</code>: messages left out. <code>DiagnosisShape</code> asks for at least one code and exactly one patient.</div>
</div>
<div class="col-span-6 text-[0.8rem]">

`patient-example.ttl` **conforms**. `patient-invalid.ttl` does not:

<div class="ho-code-xs">

```text
conforms = False
- pat:obs900  ex:code:  needs exactly one code,
              and it must be a LOINC IRI
- pat:obs900  ex:value: needs exactly one
              numeric (xsd:decimal) value
- pat:obs900  ex:unit:  needs exactly one unit
- pat:dx900   ex:code:  needs at least one code
```

</div>

1. List the three rules of `LabObservationShape` in your own words.
2. For each violation, say which rule failed; fix `patient-invalid.ttl` until it conforms.
3. Add a rule: every diagnosis needs `dcterms:date` **or** `prov:generatedAtTime`. Use `sh:or`.

</div>
</div>

<!--
Messages shortened from the run_local.py output.
Discussion for the end of part 3: what did the mapping layer give us that the local code alone did not? Which of these checks could you do in OWL, and which only in SHACL? Why?
-->

---
layout: center
class: text-center
---

<div class="sec-icon"><ph-coffee /></div>

# Break · 10 minutes

<div class="grid grid-cols-2 gap-10 items-center max-w-2xl mx-auto mt-6 text-left">
<div class="text-base">

**Next: practical SPARQL** on open health endpoints.

Open the exercise page now: it has a **▶ Run** link for every query.

</div>
<div class="ho-qr">
<img src="./assets/hands-on/qr-practical.svg" alt="QR code for the practical SPARQL exercises" />
<div>…/semantic-kg-heathApp/hands-on/<br/>04-practical-sparql/</div>
</div>
</div>

<!--
Use the break to test one Run link per endpoint from the venue network.
-->

---
layout: section
---

<div class="sec-icon"><ph-terminal-window /></div>

# 4 · Practical SPARQL on open health endpoints

Real queries on Wikidata, UniProt, MeSH and ORKG, in your browser · 75 minutes

<!--
75 minutes: 10 to explain the web pages, 50 for exercises 1 to 12 in pairs, 10 for the federated queries as a demo, 5 to compare answers.
-->

---

# The endpoints

<div class="grid grid-cols-3 gap-3 text-[0.78rem] leading-snug">
<div class="ch ho-tight"><ph-globe-hemisphere-west class="ch-ic" /><div><b>Wikidata</b> · query.wikidata.org<br/>A general knowledge graph: diseases, drugs, genes, hospitals, with ICD, SNOMED CT, MeSH, ATC identifiers. Map and chart views. Crowd-edited: uneven coverage.</div></div>
<div class="ch ho-tight"><ph-dna class="ch-ic" /><div><b>UniProt</b> · sparql.uniprot.org<br/>Protein sequences and annotations, including disease annotations and cross-references to OMIM. Uses the UniProt core ontology (<code>up:</code>).</div></div>
<div class="ch ho-tight"><ph-tree-structure class="ch-ic" /><div><b>MeSH</b> (NLM) · id.nlm.nih.gov/mesh<br/>Medical Subject Headings: descriptors, tree numbers, broader/narrower links. A hierarchy that is easy to read.</div></div>
<div class="ch ho-tight"><ph-books class="ch-ic" /><div><b>ORKG</b> · orkg.org/triplestore<br/>The Open Research Knowledge Graph: papers and structured research contributions. Optional exercise.</div></div>
<div class="ch ho-tight"><ph-atom class="ch-ic" /><div><b>Rhea</b> · sparql.rhea-db.org<br/>Biochemical reactions. Used only through federation (exercise 14).</div></div>
<div class="ch ho-tight !bg-[#fff6e6] !border-[#e9d38a]"><ph-prohibit class="ch-ic" /><div><b>Not used: OCL / CIEL.</b> The Open Concept Lab API refuses anonymous requests (HTTP 403), so there is no live CIEL query.</div></div>
</div>

<div class="ch ho-tight mt-3 text-[0.78rem] !bg-[#eef4fb] !border-[#b9cfe6]"><ph-signpost class="ch-ic" /><div><b>Wikidata is moving to a new query service.</b> query-next.wikidata.org (based on QLever) opened on 23 November 2026, and query.wikidata.org now shows a banner about it. This session uses the old service, which stays until 30 June 2027. Our Wikidata queries also run on the new one, unchanged.</div></div>

<div class="text-sm mt-3">All five endpoints answered on <b>15 December 2026</b>, and both federated queries ran.</div>

<!--
Rhea is only reached through UniProt (exercise 14). The OCL refusal was tested on 2 and 15 December 2026.
Wikidata migration: the guide (wikidata.org/wiki/Wikidata:SPARQL_query_service/WDQS_backend_update/Migrate) keeps the old service until 30 June 2027, with possible slowdowns from February 2027. On 15 December the six Wikidata queries and exercise 13 ran on both services; six of the seven gave the same rows, and Rwanda (exercise 6) gave 58 rows on the new one instead of 59.
-->

---

# How to run a query

<div class="grid grid-cols-12 gap-6">
<div class="col-span-8 text-[0.82rem]">

- **Wikidata.** Click **▶ Run**: the query opens in the editor. Press the blue play button (bottom left). Use **Display** (bottom right) for the Map or Graph view. A banner announces the new query service: the queries still work here.
- **UniProt.** The link opens the SPARQL page with the query in the editor and shows the results. Edit the box and press **Execute**.
- **MeSH.** The link opens the raw result as JSON. To edit, paste the query at id.nlm.nih.gov/mesh/query and press **Run Query**.
- **ORKG.** The link opens an HTML table. To edit, paste the query at orkg.org/triplestore.

<div class="grid grid-cols-2 gap-3 mt-4">
<div class="ch ho-tight"><ph-hourglass-medium class="ch-ic" /><div>"429 Too Many Requests" or a timeout: wait a minute and retry. Keep the <code>LIMIT</code> lines.</div></div>
<div class="ch ho-tight"><ph-lifebuoy class="ch-ic" /><div>Endpoint down? Open the saved CSV in <code>results/</code>: one per exercise, same name.</div></div>
<div class="ch ho-tight col-span-2"><ph-signpost class="ch-ic" /><div>Wikidata slow or down? After clicking Run, change <code>query.wikidata.org</code> to <code class="whitespace-nowrap">query-next.wikidata.org</code> in the address bar: the same query opens on the new service.</div></div>
</div>

</div>
<div class="col-span-4 ho-qr">
<img src="./assets/hands-on/qr-practical.svg" alt="QR code for the practical SPARQL exercises" />
<div>Exercises with <b>▶ Run</b> links</div>
<div class="opacity-70">The <code>.rq</code> files are also the solutions: try first, then open them.</div>
</div>
</div>

<!--
Plan for the 75 minutes: 10 min to explain the web pages (now), 50 min of exercises 1–12 in pairs, 10 min for the federated queries 13 and 14 as a demo, 5 min to compare answers.
The Run links were checked in a browser on 15 December 2026: Wikidata opens the query in its editor, UniProt and ORKG show a table of results, MeSH returns JSON. Test one from the venue network first.
The query-next fallback works for the Wikidata links and for exercise 13 (federated, starts on Wikidata).
Early finishers: the "Try next" line on each exercise.
-->

---
class: ho-ex
title: "Exercise 1 · Diseases with an ICD-11 code"
---

# Exercise 1 · Diseases with an ICD-11 code <span class="ho-level ho-easy">Easy</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
SELECT (COUNT(?disease) AS ?withIcd11) WHERE {
  ?disease wdt:P7329 ?icd11mms .   # P7329 = ICD-11 ID (MMS)
}
```

<a class="ho-run" href="https://query.wikidata.org/#SELECT%20%28COUNT%28%3Fdisease%29%20AS%20%3FwithIcd11%29%20WHERE%20%7B%0A%20%20%3Fdisease%20wdt%3AP7329%20%3Ficd11mms%20.%20%20%20%23%20P7329%20%3D%20ICD-11%20ID%20%28MMS%29%0A%7D%0A" target="_blank" rel="noopener">▶ Run on Wikidata</a>
<div class="ho-sol">solution: <code>queries/wikidata/01-count-icd11-diseases.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> Count how many Wikidata items carry an ICD-11 (MMS) code.</p>
<p><b>Hints.</b> <code>COUNT</code> is an aggregate: it turns many rows into one number. <code>wdt:P7329</code> is the property "ICD-11 ID (MMS)".</p>
<p><b>Expected.</b> One row, one column <code>withIcd11</code>, a number in the thousands (8197 on 15 Dec 2026).</p>
<table class="ho-res"><thead><tr><th>withIcd11</th></tr></thead><tbody><tr><td>8197</td></tr></tbody></table><div class="ho-more">Saved result, 15 December 2026</div>
<p><b>Try next.</b> Change <code>P7329</code> to <code>P494</code> (ICD-10). Which count is larger? Why might that be?</p>
</div>
</div>

<!--
Count the diseases that have an ICD-11 code (Easy). Endpoint: https://query.wikidata.org/sparql
Expected on 15 December 2026: One row, one column `withIcd11`, a number in the thousands (8197 on 15 Dec 2026).
If the endpoint is down, open results/wikidata-01-count-icd11-diseases.csv (1 row) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 2 · Genes linked to sickle cell disease"
---

# Exercise 2 · Genes linked to sickle cell disease <span class="ho-level ho-easy">Easy</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
SELECT ?gene ?geneLabel ?hgnc WHERE {
  wd:Q185034 wdt:P2293 ?gene .
  OPTIONAL { ?gene wdt:P353 ?hgnc }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
```

<a class="ho-run" href="https://query.wikidata.org/#SELECT%20%3Fgene%20%3FgeneLabel%20%3Fhgnc%20WHERE%20%7B%0A%20%20wd%3AQ185034%20wdt%3AP2293%20%3Fgene%20.%0A%20%20OPTIONAL%20%7B%20%3Fgene%20wdt%3AP353%20%3Fhgnc%20%7D%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0A" target="_blank" rel="noopener">▶ Run on Wikidata</a>
<div class="ho-sol">solution: <code>queries/wikidata/04-sickle-cell-genes.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> List the genes that Wikidata links to sickle cell disease.</p>
<p><b>Hints.</b> <code>wd:Q185034</code> is sickle-cell disease. <code>wdt:P2293</code> is "genetic association". <code>OPTIONAL</code> keeps a gene even when it has no HGNC symbol. The <code>SERVICE wikibase:label</code> line adds readable labels.</p>
<p><b>Expected.</b> 3 rows (HBB, NPRL3, BCL11A) with the columns <code>gene</code>, <code>geneLabel</code>, <code>hgnc</code>.</p>
<table class="ho-res"><thead><tr><th>geneLabel</th><th>hgnc</th></tr></thead><tbody><tr><td>HBB</td><td>HBB</td></tr><tr><td>NPRL3</td><td>NPRL3</td></tr><tr><td>BCL11A</td><td>BCL11A</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026</div>
<p><b>Try next.</b> Replace <code>wd:Q185034</code> with <code>wd:Q12156</code> (malaria). What do you get? Does the data match what you know?</p>
</div>
</div>

<!--
Genes linked to sickle cell disease (Easy). Endpoint: https://query.wikidata.org/sparql
Expected on 2 December 2026: 3 rows (HBB, NPRL3, BCL11A) with the columns `gene`, `geneLabel`, `hgnc`.
If the endpoint is down, open results/wikidata-04-sickle-cell-genes.csv (3 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 3 · Malaria drugs and their ATC codes"
---

# Exercise 3 · Malaria drugs and their ATC codes <span class="ho-level ho-easy">Easy</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
SELECT ?drug ?drugLabel ?atc WHERE {
  wd:Q12156 wdt:P2176 ?drug .          # malaria -> treated with
  OPTIONAL { ?drug wdt:P267 ?atc }     # ATC code
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
ORDER BY ?atc ?drugLabel
LIMIT 100
```

<a class="ho-run" href="https://query.wikidata.org/#SELECT%20%3Fdrug%20%3FdrugLabel%20%3Fatc%20WHERE%20%7B%0A%20%20wd%3AQ12156%20wdt%3AP2176%20%3Fdrug%20.%20%20%20%20%20%20%20%20%20%20%23%20malaria%20-%3E%20treated%20with%0A%20%20OPTIONAL%20%7B%20%3Fdrug%20wdt%3AP267%20%3Fatc%20%7D%20%20%20%20%20%23%20ATC%20code%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0AORDER%20BY%20%3Fatc%20%3FdrugLabel%0ALIMIT%20100%0A" target="_blank" rel="noopener">▶ Run on Wikidata</a>
<div class="ho-sol">solution: <code>queries/wikidata/03-malaria-drugs-atc.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> List drugs linked to malaria by "drug or therapy used for treatment" (P2176) and show their ATC code when Wikidata has one.</p>
<p><b>Hints.</b> ATC is the WHO drug classification. The <code>OPTIONAL</code> block means rows without an ATC code stay in the result. Sort order puts empty codes first.</p>
<p><b>Expected.</b> About 18 rows. Several have an empty <code>atc</code> cell.</p>
<table class="ho-res"><thead><tr><th>drugLabel</th><th>atc</th></tr></thead><tbody><tr><td>cinchonidine</td><td></td></tr><tr><td>primaquine phosphate</td><td></td></tr><tr><td>doxycycline</td><td>A01AB22</td></tr><tr><td>quinidine</td><td>C01BA01</td></tr><tr><td>clindamycin</td><td>D10AF01</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026: first 5 of 18 rows</div>
<p><b>Try next.</b> Add <code>FILTER(BOUND(?atc))</code> to keep only drugs that have a code.</p>
</div>
</div>

<!--
Drugs used to treat malaria, with ATC codes (Easy). Endpoint: https://query.wikidata.org/sparql
Expected on 2 December 2026: About 18 rows. Several have an empty `atc` cell.
If the endpoint is down, open results/wikidata-03-malaria-drugs-atc.csv (18 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 4 · A disease identifier crosswalk"
---

# Exercise 4 · A disease identifier crosswalk <span class="ho-level ho-medium">Medium</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-xs">

```sparql
SELECT ?disease ?diseaseLabel
       (GROUP_CONCAT(DISTINCT ?icd10;   separator=", ") AS ?icd10s)
       (GROUP_CONCAT(DISTINCT ?icd11mms; separator=", ") AS ?icd11mmsCodes)
       (GROUP_CONCAT(DISTINCT ?snomedct; separator=", ") AS ?snomedctIds)
       (GROUP_CONCAT(DISTINCT ?mesh;    separator=", ") AS ?meshIds)
WHERE {
  VALUES ?disease {
    wd:Q12156     # malaria
    wd:Q18554672  # Plasmodium falciparum malaria
    wd:Q2822915   # cerebral malaria
    wd:Q12204     # tuberculosis
    wd:Q13046587  # pulmonary tuberculosis
    wd:Q185034    # sickle-cell disease
    wd:Q7916864   # vaso-occlusive crisis
    wd:Q12199     # HIV/AIDS
  }
  OPTIONAL { ?disease wdt:P494  ?icd10 }      # ICD-10
  OPTIONAL { ?disease wdt:P7329 ?icd11mms }   # ICD-11 MMS
  OPTIONAL { ?disease wdt:P5806 ?snomedct }   # SNOMED CT ID
  OPTIONAL { ?disease wdt:P486  ?mesh }       # MeSH descriptor ID
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
GROUP BY ?disease ?diseaseLabel
ORDER BY ?diseaseLabel
```

<a class="ho-run" href="https://query.wikidata.org/#SELECT%20%3Fdisease%20%3FdiseaseLabel%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3Ficd10%3B%20%20%20separator%3D%22%2C%20%22%29%20AS%20%3Ficd10s%29%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3Ficd11mms%3B%20separator%3D%22%2C%20%22%29%20AS%20%3Ficd11mmsCodes%29%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3Fsnomedct%3B%20separator%3D%22%2C%20%22%29%20AS%20%3FsnomedctIds%29%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3Fmesh%3B%20%20%20%20separator%3D%22%2C%20%22%29%20AS%20%3FmeshIds%29%0AWHERE%20%7B%0A%20%20VALUES%20%3Fdisease%20%7B%0A%20%20%20%20wd%3AQ12156%20%20%20%20%20%23%20malaria%0A%20%20%20%20wd%3AQ18554672%20%20%23%20Plasmodium%20falciparum%20malaria%0A%20%20%20%20wd%3AQ2822915%20%20%20%23%20cerebral%20malaria%0A%20%20%20%20wd%3AQ12204%20%20%20%20%20%23%20tuberculosis%0A%20%20%20%20wd%3AQ13046587%20%20%23%20pulmonary%20tuberculosis%0A%20%20%20%20wd%3AQ185034%20%20%20%20%23%20sickle-cell%20disease%0A%20%20%20%20wd%3AQ7916864%20%20%20%23%20vaso-occlusive%20crisis%0A%20%20%20%20wd%3AQ12199%20%20%20%20%20%23%20HIV%2FAIDS%0A%20%20%7D%0A%20%20OPTIONAL%20%7B%20%3Fdisease%20wdt%3AP494%20%20%3Ficd10%20%7D%20%20%20%20%20%20%23%20ICD-10%0A%20%20OPTIONAL%20%7B%20%3Fdisease%20wdt%3AP7329%20%3Ficd11mms%20%7D%20%20%20%23%20ICD-11%20MMS%0A%20%20OPTIONAL%20%7B%20%3Fdisease%20wdt%3AP5806%20%3Fsnomedct%20%7D%20%20%20%23%20SNOMED%20CT%20ID%0A%20%20OPTIONAL%20%7B%20%3Fdisease%20wdt%3AP486%20%20%3Fmesh%20%7D%20%20%20%20%20%20%20%23%20MeSH%20descriptor%20ID%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0AGROUP%20BY%20%3Fdisease%20%3FdiseaseLabel%0AORDER%20BY%20%3FdiseaseLabel%0A" target="_blank" rel="noopener">▶ Run on Wikidata</a>
<div class="ho-sol">solution: <code>queries/wikidata/02-disease-id-crosswalk.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> Show ICD-10, ICD-11, SNOMED CT and MeSH codes side by side for malaria, tuberculosis, sickle cell disease and HIV/AIDS.</p>
<p><b>Hints.</b> <code>VALUES</code> gives the list of diseases. Each <code>OPTIONAL</code> adds one code system. <code>GROUP_CONCAT</code> joins several codes into one cell. Look at the empty cells: they show where Wikidata has no mapping.</p>
<p><b>Expected.</b> 8 rows. Many cells are empty. For example, plain <code>malaria</code> has no ICD-10 and no SNOMED CT ID in Wikidata. The HIV/AIDS row has a badly formed ICD-10 value (<code>B2424.</code>): a data-quality problem you can discuss.</p>
<table class="ho-res"><thead><tr><th>diseaseLabel</th><th>icd10s</th><th>icd11mmsCodes</th><th>snomedctIds</th><th>meshIds</th></tr></thead><tbody><tr><td>HIV/AIDS</td><td>B2424.</td><td>1C62.3, 1C62.3Z</td><td>62479008</td><td>D000163</td></tr><tr><td>malaria</td><td></td><td></td><td></td><td>D008288</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026: 2 of 8 rows</div>
<p><b>Try next.</b> Add <code>wd:Q84263196</code> (COVID-19) to the <code>VALUES</code> list. Is it better covered?</p>
</div>
</div>

<!--
Disease identifier crosswalk (Medium). Endpoint: https://query.wikidata.org/sparql
Expected on 2 December 2026: 8 rows. Many cells are empty. For example, plain `malaria` has no ICD-10 and no SNOMED CT ID in Wikidata. The HIV/AIDS row has a badly formed ICD-10 value (`B2424.`): a data-quality problem you can discuss.
If the endpoint is down, open results/wikidata-02-disease-id-crosswalk.csv (8 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 5 · Neglected tropical diseases"
---

# Exercise 5 · Neglected tropical diseases <span class="ho-level ho-medium">Medium</span>

<div class="ho-code-sm">

```sparql
SELECT ?disease ?diseaseLabel ?icd11mms WHERE {
  ?disease wdt:P279 wd:Q929451 .            # subclass of: neglected tropical disease
  ?disease wdt:P7329 ?icd11mms .           # keep only items with an ICD-11 code (drops non-disease items)
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
ORDER BY ?diseaseLabel
LIMIT 200
```

</div>
<div class="grid grid-cols-2 gap-6 mt-2 ho-side">
<div>
<p><b>Goal.</b> List the diseases that Wikidata classes as a kind of neglected tropical disease and have an ICD-11 code.</p>
<p><b>Hints.</b> <code>wdt:P279</code> means "subclass of". Because the ICD-11 triple is not optional, items without a code are dropped. This also removes non-disease items such as articles.</p>
<a class="ho-run" href="https://query.wikidata.org/#SELECT%20%3Fdisease%20%3FdiseaseLabel%20%3Ficd11mms%20WHERE%20%7B%0A%20%20%3Fdisease%20wdt%3AP279%20wd%3AQ929451%20.%20%20%20%20%20%20%20%20%20%20%20%20%23%20subclass%20of%3A%20neglected%20tropical%20disease%0A%20%20%3Fdisease%20wdt%3AP7329%20%3Ficd11mms%20.%20%20%20%20%20%20%20%20%20%20%20%23%20keep%20only%20items%20with%20an%20ICD-11%20code%20%28drops%20non-disease%20items%29%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0AORDER%20BY%20%3FdiseaseLabel%0ALIMIT%20200%0A" target="_blank" rel="noopener">▶ Run on Wikidata</a>
<div class="ho-sol">solution: <code>queries/wikidata/05-neglected-tropical-diseases.rq</code></div>
</div>
<div>
<p><b>Expected.</b> About 18 rows, for example African trypanosomiasis (1F51) and Buruli ulcer (1B21.20).</p>
<table class="ho-res"><thead><tr><th>diseaseLabel</th><th>icd11mms</th></tr></thead><tbody><tr><td>African trypanosomiasis</td><td>1F51</td></tr><tr><td>Buruli ulcer disease</td><td>1B21.20</td></tr><tr><td>chikungunya</td><td>1D40</td></tr><tr><td>chromoblastomycosis</td><td>1F24</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026: first 4 of 18 rows</div>
<p><b>Try next.</b> Make the ICD-11 triple <code>OPTIONAL</code> again and see what extra rows appear.</p>
</div>
</div>

<!--
Neglected tropical diseases (Medium). Endpoint: https://query.wikidata.org/sparql
Expected on 2 December 2026: About 18 rows, for example African trypanosomiasis (1F51) and Buruli ulcer (1B21.20).
If the endpoint is down, open results/wikidata-05-neglected-tropical-diseases.csv (18 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 6 · Hospitals in Rwanda on a map"
---

# Exercise 6 · Hospitals in Rwanda on a map <span class="ho-level ho-medium">Medium</span>

<div class="ho-code-sm">

```sparql
#defaultView:Map
SELECT DISTINCT ?hospital ?hospitalLabel ?coord WHERE {
  ?hospital wdt:P31/wdt:P279* wd:Q16917 ;   # instance of hospital (or a subclass)
            wdt:P17 wd:Q1037 ;              # country: Rwanda
            wdt:P625 ?coord .               # coordinates
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en,fr". }
}
LIMIT 200
```

</div>
<div class="grid grid-cols-2 gap-6 mt-2 ho-side">
<div>
<p><b>Goal.</b> Plot Rwandan hospitals that have coordinates.</p>
<p><b>Hints.</b> <code>wdt:P31/wdt:P279*</code> is a property path: "instance of hospital or any subclass of hospital". The line <code>#defaultView:Map</code> tells Wikidata to draw a map. Click the Map view after the query runs. <code>DISTINCT</code> removes duplicate rows: a hospital typed both "hospital" and "district hospital" matches the path twice.</p>
<a class="ho-run" href="https://query.wikidata.org/#%23defaultView%3AMap%0ASELECT%20DISTINCT%20%3Fhospital%20%3FhospitalLabel%20%3Fcoord%20WHERE%20%7B%0A%20%20%3Fhospital%20wdt%3AP31%2Fwdt%3AP279%2A%20wd%3AQ16917%20%3B%20%20%20%23%20instance%20of%20hospital%20%28or%20a%20subclass%29%0A%20%20%20%20%20%20%20%20%20%20%20%20wdt%3AP17%20wd%3AQ1037%20%3B%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20country%3A%20Rwanda%0A%20%20%20%20%20%20%20%20%20%20%20%20wdt%3AP625%20%3Fcoord%20.%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20coordinates%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%2Cfr%22.%20%7D%0A%7D%0ALIMIT%20200%0A" target="_blank" rel="noopener">▶ Run on Wikidata</a>
<div class="ho-sol">solution: <code>queries/wikidata/06-hospitals-rwanda-map.rq</code></div>
</div>
<div>
<p><b>Expected.</b> About 59 rows with a <code>coord</code> column (a <code>Point(longitude latitude)</code> value). The map shows markers across Rwanda.</p>
<table class="ho-res"><thead><tr><th>hospitalLabel</th><th>coord</th></tr></thead><tbody><tr><td>BAHO International hospital.</td><td>Point(30.0534183 -1.9524793)</td></tr><tr><td>University Teaching Hospital of Kigali (CHUK)</td><td>Point(30.06053 -1.955594)</td></tr><tr><td>Kibagabaga District Hospital</td><td>Point(30.1105959 -1.930651)</td></tr></tbody></table><div class="ho-more">Saved result, 15 December 2026: first 3 of 59 rows</div>
<p><b>Try next.</b> Change <code>wd:Q1037</code> to another country: <code>wd:Q117</code> (Ghana), <code>wd:Q114</code> (Kenya). Compare how many hospitals each has.</p>
</div>
</div>

<!--
Hospitals in Rwanda on a map (Medium). Endpoint: https://query.wikidata.org/sparql
Expected on 15 December 2026: About 59 rows with a `coord` column (a `Point(longitude latitude)` value). The map shows markers across Rwanda.
If the endpoint is down, open results/wikidata-06-hospitals-rwanda-map.csv (59 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 7 · HBB and its diseases"
---

# Exercise 7 · HBB and its diseases <span class="ho-level ho-easy">Easy</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
PREFIX up:   <http://purl.uniprot.org/core/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
SELECT ?disease ?diseaseName ?comment WHERE {
  <http://purl.uniprot.org/uniprot/P68871> up:annotation ?ann .
  ?ann a up:Disease_Annotation ;
       up:disease ?disease .
  ?disease skos:prefLabel ?diseaseName .
  OPTIONAL { ?ann rdfs:comment ?comment }
}
LIMIT 20
```

<a class="ho-run" href="https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20rdfs%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0APREFIX%20skos%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2004%2F02%2Fskos%2Fcore%23%3E%0ASELECT%20%3Fdisease%20%3FdiseaseName%20%3Fcomment%20WHERE%20%7B%0A%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Funiprot%2FP68871%3E%20up%3Aannotation%20%3Fann%20.%0A%20%20%3Fann%20a%20up%3ADisease_Annotation%20%3B%0A%20%20%20%20%20%20%20up%3Adisease%20%3Fdisease%20.%0A%20%20%3Fdisease%20skos%3AprefLabel%20%3FdiseaseName%20.%0A%20%20OPTIONAL%20%7B%20%3Fann%20rdfs%3Acomment%20%3Fcomment%20%7D%0A%7D%0ALIMIT%2020%0A" target="_blank" rel="noopener">▶ Run on UniProt</a>
<div class="ho-sol">solution: <code>queries/uniprot/01-hbb-disease-annotations.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> Find the diseases that UniProt links to human haemoglobin subunit beta (P68871).</p>
<p><b>Hints.</b> UniProt describes a protein with annotations. A <code>up:Disease_Annotation</code> points to a disease with <code>up:disease</code>. <code>skos:prefLabel</code> gives the disease name.</p>
<p><b>Expected.</b> 4 rows, including Sickle cell disease and Beta-thalassemia.</p>
<table class="ho-res"><thead><tr><th>diseaseName</th></tr></thead><tbody><tr><td>Beta-thalassemia, dominant, inclusion body type</td></tr><tr><td>Beta-thalassemia</td></tr><tr><td>Sickle cell disease</td></tr><tr><td>Heinz body anemias</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026</div>
<p><b>Try next.</b> Replace <code>P68871</code> with <code>P69905</code> (haemoglobin subunit alpha). Which diseases appear?</p>
</div>
</div>

<!--
The HBB protein and its diseases (Easy). Endpoint: https://sparql.uniprot.org/sparql
Expected on 2 December 2026: 4 rows, including Sickle cell disease and Beta-thalassemia.
If the endpoint is down, open results/uniprot-01-hbb-disease-annotations.csv (4 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 8 · Human proteins and sickle cell disease"
---

# Exercise 8 · Human proteins and sickle cell disease <span class="ho-level ho-medium">Medium</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
PREFIX up:   <http://purl.uniprot.org/core/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX taxon: <http://purl.uniprot.org/taxonomy/>
SELECT ?protein ?mnemonic ?diseaseName WHERE {
  ?protein a up:Protein ;
           up:reviewed true ;
           up:organism taxon:9606 ;
           up:mnemonic ?mnemonic ;
           up:annotation ?ann .
  ?ann a up:Disease_Annotation ;
       up:disease ?disease .
  ?disease skos:prefLabel ?diseaseName .
  FILTER(CONTAINS(LCASE(?diseaseName), "sickle"))
}
LIMIT 20
```

<a class="ho-run" href="https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20skos%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2004%2F02%2Fskos%2Fcore%23%3E%0APREFIX%20taxon%3A%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Ftaxonomy%2F%3E%0ASELECT%20%3Fprotein%20%3Fmnemonic%20%3FdiseaseName%20WHERE%20%7B%0A%20%20%3Fprotein%20a%20up%3AProtein%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Areviewed%20true%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aorganism%20taxon%3A9606%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Amnemonic%20%3Fmnemonic%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aannotation%20%3Fann%20.%0A%20%20%3Fann%20a%20up%3ADisease_Annotation%20%3B%0A%20%20%20%20%20%20%20up%3Adisease%20%3Fdisease%20.%0A%20%20%3Fdisease%20skos%3AprefLabel%20%3FdiseaseName%20.%0A%20%20FILTER%28CONTAINS%28LCASE%28%3FdiseaseName%29%2C%20%22sickle%22%29%29%0A%7D%0ALIMIT%2020%0A" target="_blank" rel="noopener">▶ Run on UniProt</a>
<div class="ho-sol">solution: <code>queries/uniprot/02-human-proteins-sickle-cell.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> Search all reviewed human proteins for a disease name that contains "sickle".</p>
<p><b>Hints.</b> <code>up:organism taxon:9606</code> selects humans. <code>up:reviewed true</code> keeps expert-curated entries (Swiss-Prot). <code>FILTER(CONTAINS(LCASE(...)))</code> is a case-insensitive text match.</p>
<p><b>Expected.</b> 1 row: HBB_HUMAN.</p>
<table class="ho-res"><thead><tr><th>mnemonic</th><th>diseaseName</th></tr></thead><tbody><tr><td>HBB_HUMAN</td><td>Sickle cell disease</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026</div>
<p><b>Try next.</b> Change "sickle" to "thalassemia" and add <code>LIMIT 50</code>.</p>
</div>
</div>

<!--
Human proteins annotated with sickle cell disease (Medium). Endpoint: https://sparql.uniprot.org/sparql
Expected on 2 December 2026: 1 row: HBB_HUMAN.
If the endpoint is down, open results/uniprot-02-human-proteins-sickle-cell.csv (1 row) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 9 · From HBB to OMIM"
---

# Exercise 9 · From HBB to OMIM <span class="ho-level ho-medium">Medium</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-xs">

```sparql
PREFIX up:   <http://purl.uniprot.org/core/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
SELECT ?xref ?database WHERE {
  <http://purl.uniprot.org/uniprot/P68871> rdfs:seeAlso ?xref .
  ?xref up:database ?db .
  BIND(STRAFTER(STR(?db), "http://purl.uniprot.org/database/") AS ?database)
  FILTER(?database IN ("MIM", "OMIM"))
}
LIMIT 20
```

<a class="ho-run" href="https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20rdfs%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0ASELECT%20%3Fxref%20%3Fdatabase%20WHERE%20%7B%0A%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Funiprot%2FP68871%3E%20rdfs%3AseeAlso%20%3Fxref%20.%0A%20%20%3Fxref%20up%3Adatabase%20%3Fdb%20.%0A%20%20BIND%28STRAFTER%28STR%28%3Fdb%29%2C%20%22http%3A%2F%2Fpurl.uniprot.org%2Fdatabase%2F%22%29%20AS%20%3Fdatabase%29%0A%20%20FILTER%28%3Fdatabase%20IN%20%28%22MIM%22%2C%20%22OMIM%22%29%29%0A%7D%0ALIMIT%2020%0A" target="_blank" rel="noopener">▶ Run on UniProt</a>
<div class="ho-sol">solution: <code>queries/uniprot/03-hbb-omim-xrefs.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> List the MIM (OMIM) records that UniProt links to HBB.</p>
<p><b>Hints.</b> Cross-references are <code>rdfs:seeAlso</code> links. Each link has <code>up:database</code> that names the source. <code>STRAFTER</code> cuts the database name from its IRI.</p>
<p><b>Expected.</b> 6 rows, all in the <code>MIM</code> database (for example 140700).</p>
<table class="ho-res"><thead><tr><th>xref</th><th>database</th></tr></thead><tbody><tr><td>mim:140700</td><td>MIM</td></tr><tr><td>mim:141900</td><td>MIM</td></tr><tr><td>mim:603902</td><td>MIM</td></tr><tr><td>mim:603903</td><td>MIM</td></tr><tr><td>mim:611162</td><td>MIM</td></tr><tr><td>mim:613985</td><td>MIM</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026</div>
<p><b>Try next.</b> Remove the <code>FILTER</code> to see all databases linked to HBB. How many are there?</p>
</div>
</div>

<!--
Cross-references from HBB to OMIM (Medium). Endpoint: https://sparql.uniprot.org/sparql
Expected on 2 December 2026: 6 rows, all in the `MIM` database (for example 140700).
If the endpoint is down, open results/uniprot-03-hbb-omim-xrefs.csv (6 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 10 · Diseases that touch the most proteins"
---

# Exercise 10 · Diseases that touch the most proteins <span class="ho-level ho-harder">Harder</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
PREFIX up:   <http://purl.uniprot.org/core/>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX taxon: <http://purl.uniprot.org/taxonomy/>
SELECT ?diseaseName (COUNT(DISTINCT ?protein) AS ?proteins) WHERE {
  ?protein up:reviewed true ;
           up:organism taxon:9606 ;
           up:annotation ?ann .
  ?ann a up:Disease_Annotation ;
       up:disease ?disease .
  ?disease skos:prefLabel ?diseaseName .
}
GROUP BY ?diseaseName
ORDER BY DESC(?proteins)
LIMIT 15
```

<a class="ho-run" href="https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20skos%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2004%2F02%2Fskos%2Fcore%23%3E%0APREFIX%20taxon%3A%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Ftaxonomy%2F%3E%0ASELECT%20%3FdiseaseName%20%28COUNT%28DISTINCT%20%3Fprotein%29%20AS%20%3Fproteins%29%20WHERE%20%7B%0A%20%20%3Fprotein%20up%3Areviewed%20true%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aorganism%20taxon%3A9606%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aannotation%20%3Fann%20.%0A%20%20%3Fann%20a%20up%3ADisease_Annotation%20%3B%0A%20%20%20%20%20%20%20up%3Adisease%20%3Fdisease%20.%0A%20%20%3Fdisease%20skos%3AprefLabel%20%3FdiseaseName%20.%0A%7D%0AGROUP%20BY%20%3FdiseaseName%0AORDER%20BY%20DESC%28%3Fproteins%29%0ALIMIT%2015%0A" target="_blank" rel="noopener">▶ Run on UniProt</a>
<div class="ho-sol">solution: <code>queries/uniprot/04-proteins-per-disease-top15.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> Count human reviewed proteins per disease and show the 15 largest.</p>
<p><b>Hints.</b> <code>GROUP BY</code> plus <code>COUNT(DISTINCT ...)</code> and <code>ORDER BY DESC</code>. Always set a <code>LIMIT</code> on queries that scan many proteins.</p>
<p><b>Expected.</b> 15 rows. Type 2 diabetes mellitus and colorectal cancer are near the top.</p>
<table class="ho-res"><thead><tr><th>diseaseName</th><th>proteins</th></tr></thead><tbody><tr><td>Type 2 diabetes mellitus</td><td>21</td></tr><tr><td>Colorectal cancer</td><td>19</td></tr><tr><td>Breast cancer</td><td>13</td></tr><tr><td>Leukemia, acute myelogenous</td><td>11</td></tr><tr><td>Leber hereditary optic neuropathy</td><td>10</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026: first 5 of 15 rows</div>
<p><b>Try next.</b> Add <code>FILTER(CONTAINS(LCASE(?diseaseName), "anemia"))</code> before <code>GROUP BY</code> to restrict to anaemias.</p>
</div>
</div>

<!--
Which diseases touch the most proteins? (Harder). Endpoint: https://sparql.uniprot.org/sparql
Expected on 2 December 2026: 15 rows. Type 2 diabetes mellitus and colorectal cancer are near the top.
If the endpoint is down, open results/uniprot-04-proteins-per-disease-top15.csv (15 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 11 · Malaria in the MeSH hierarchy"
---

# Exercise 11 · Malaria in the MeSH hierarchy <span class="ho-level ho-easy">Easy</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
PREFIX meshv: <http://id.nlm.nih.gov/mesh/vocab#>
PREFIX mesh:  <http://id.nlm.nih.gov/mesh/>
PREFIX rdfs:  <http://www.w3.org/2000/01/rdf-schema#>
SELECT ?label ?tree WHERE {
  mesh:D008288 rdfs:label ?label ;
               meshv:treeNumber/rdfs:label ?tree .
}
```

<a class="ho-run" href="https://id.nlm.nih.gov/mesh/sparql?query=PREFIX%20meshv%3A%20%3Chttp%3A%2F%2Fid.nlm.nih.gov%2Fmesh%2Fvocab%23%3E%0APREFIX%20mesh%3A%20%20%3Chttp%3A%2F%2Fid.nlm.nih.gov%2Fmesh%2F%3E%0APREFIX%20rdfs%3A%20%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0ASELECT%20%3Flabel%20%3Ftree%20WHERE%20%7B%0A%20%20mesh%3AD008288%20rdfs%3Alabel%20%3Flabel%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20meshv%3AtreeNumber%2Frdfs%3Alabel%20%3Ftree%20.%0A%7D%0A&format=JSON&limit=100" target="_blank" rel="noopener">▶ Run on MeSH</a>
<div class="ho-sol">solution: <code>queries/mesh/01-malaria-tree-numbers.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> Read the MeSH descriptor D008288 (Malaria) and its tree numbers.</p>
<p><b>Hints.</b> MeSH is the NLM subject vocabulary. Its RDF uses the <code>meshv:</code> vocabulary. The result link opens JSON. To edit the query, paste it into https://id.nlm.nih.gov/mesh/query.</p>
<p><b>Expected.</b> 2 rows: tree numbers C01.920.852.750 and C01.610.752.530.</p>
<table class="ho-res"><thead><tr><th>label</th><th>tree</th></tr></thead><tbody><tr><td>Malaria</td><td>C01.920.852.750</td></tr><tr><td>Malaria</td><td>C01.610.752.530</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026</div>
<p><b>Try next.</b> Use <code>mesh:D000755</code> (sickle cell anemia descriptor in MeSH) and read its tree numbers.</p>
</div>
</div>

<!--
MeSH: where malaria sits in the hierarchy (Easy). Endpoint: https://id.nlm.nih.gov/mesh/sparql
Expected on 2 December 2026: 2 rows: tree numbers C01.920.852.750 and C01.610.752.530.
If the endpoint is down, open results/mesh-01-malaria-tree-numbers.csv (2 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 12 · Narrower terms below malaria"
---

# Exercise 12 · Narrower terms below malaria <span class="ho-level ho-medium">Medium</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
PREFIX meshv: <http://id.nlm.nih.gov/mesh/vocab#>
PREFIX mesh:  <http://id.nlm.nih.gov/mesh/>
PREFIX rdfs:  <http://www.w3.org/2000/01/rdf-schema#>
SELECT ?descriptor ?label WHERE {
  ?descriptor meshv:broaderDescriptor mesh:D008288 ;
              rdfs:label ?label .
}
ORDER BY ?label
LIMIT 50
```

<a class="ho-run" href="https://id.nlm.nih.gov/mesh/sparql?query=PREFIX%20meshv%3A%20%3Chttp%3A%2F%2Fid.nlm.nih.gov%2Fmesh%2Fvocab%23%3E%0APREFIX%20mesh%3A%20%20%3Chttp%3A%2F%2Fid.nlm.nih.gov%2Fmesh%2F%3E%0APREFIX%20rdfs%3A%20%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0ASELECT%20%3Fdescriptor%20%3Flabel%20WHERE%20%7B%0A%20%20%3Fdescriptor%20meshv%3AbroaderDescriptor%20mesh%3AD008288%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20rdfs%3Alabel%20%3Flabel%20.%0A%7D%0AORDER%20BY%20%3Flabel%0ALIMIT%2050%0A&format=JSON&limit=100" target="_blank" rel="noopener">▶ Run on MeSH</a>
<div class="ho-sol">solution: <code>queries/mesh/02-malaria-narrower-descriptors.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> Find descriptors directly below Malaria.</p>
<p><b>Hints.</b> <code>meshv:broaderDescriptor</code> points from a narrower descriptor to a broader one. Compare with exercise 4: the MeSH IDs D016778 and D016779 are the same ones Wikidata gave.</p>
<p><b>Expected.</b> 4 rows: Avian, Cerebral, Falciparum and Vivax malaria.</p>
<table class="ho-res"><thead><tr><th>descriptor</th><th>label</th></tr></thead><tbody><tr><td>mesh:D008289</td><td>Malaria, Avian</td></tr><tr><td>mesh:D016779</td><td>Malaria, Cerebral</td></tr><tr><td>mesh:D016778</td><td>Malaria, Falciparum</td></tr><tr><td>mesh:D016780</td><td>Malaria, Vivax</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026</div>
<p><b>Try next.</b> Why is the same MeSH ID in both Wikidata and MeSH useful? (Answer: it is the join key.)</p>
</div>
</div>

<!--
MeSH: narrower terms below malaria (Medium). Endpoint: https://id.nlm.nih.gov/mesh/sparql
Expected on 2 December 2026: 4 rows: Avian, Cerebral, Falciparum and Vivax malaria.
If the endpoint is down, open results/mesh-02-malaria-narrower-descriptors.csv (4 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 13 · Federated: Wikidata asks UniProt"
---

# Exercise 13 · Federated: Wikidata asks UniProt <span class="ho-level ho-harder">Harder</span>

<div class="ho-code-sm">

```sparql
PREFIX up: <http://purl.uniprot.org/core/>
SELECT ?geneLabel ?uniprotId ?fullName WHERE {
  wd:Q185034 wdt:P2293 ?gene .                 # sickle cell disease -> genetic association
  ?gene wdt:P688 ?protein .                    # gene encodes protein
  ?protein wdt:P352 ?uniprotId .               # UniProt protein ID
  BIND(IRI(CONCAT("http://purl.uniprot.org/uniprot/", ?uniprotId)) AS ?uniprotIri)
  SERVICE <https://sparql.uniprot.org/sparql> {
    ?uniprotIri up:recommendedName/up:fullName ?fullName .
  }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
}
```

</div>
<div class="grid grid-cols-2 gap-6 mt-2 ho-side">
<div>
<p><b>Goal.</b> Start from sickle cell disease in Wikidata, find the genes and their proteins, then ask UniProt for each protein's recommended name, all in one query.</p>
<p><b>Hints.</b> <code>SERVICE &lt;url&gt; { ... }</code> sends part of the query to another endpoint. Wikidata only allows calls to a whitelist of endpoints. The UniProt IRI is built with <code>IRI(CONCAT(...))</code> from the ID that Wikidata holds. This takes about 10 s.</p>
<a class="ho-run" href="https://query.wikidata.org/#PREFIX%20up%3A%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0ASELECT%20%3FgeneLabel%20%3FuniprotId%20%3FfullName%20WHERE%20%7B%0A%20%20wd%3AQ185034%20wdt%3AP2293%20%3Fgene%20.%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20sickle%20cell%20disease%20-%3E%20genetic%20association%0A%20%20%3Fgene%20wdt%3AP688%20%3Fprotein%20.%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20gene%20encodes%20protein%0A%20%20%3Fprotein%20wdt%3AP352%20%3FuniprotId%20.%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20UniProt%20protein%20ID%0A%20%20BIND%28IRI%28CONCAT%28%22http%3A%2F%2Fpurl.uniprot.org%2Funiprot%2F%22%2C%20%3FuniprotId%29%29%20AS%20%3FuniprotIri%29%0A%20%20SERVICE%20%3Chttps%3A%2F%2Fsparql.uniprot.org%2Fsparql%3E%20%7B%0A%20%20%20%20%3FuniprotIri%20up%3ArecommendedName%2Fup%3AfullName%20%3FfullName%20.%0A%20%20%7D%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0A" target="_blank" rel="noopener">▶ Run on Wikidata</a>
<div class="ho-sol">solution: <code>queries/federated/01-wikidata-to-uniprot-scd-proteins.rq</code></div>
</div>
<div>
<p><b>Expected.</b> 3 rows: HBB (Hemoglobin subunit beta), NPRL3, BCL11A with their UniProt IDs.</p>
<table class="ho-res"><thead><tr><th>geneLabel</th><th>uniprotId</th><th>fullName</th></tr></thead><tbody><tr><td>HBB</td><td>P68871</td><td>Hemoglobin subunit beta</td></tr><tr><td>NPRL3</td><td>Q12980</td><td>GATOR1 complex protein NPRL3</td></tr><tr><td>BCL11A</td><td>Q9H165</td><td>BCL11 transcription factor A</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026</div>
<p><b>Try next.</b> Think: which part of the data came from which endpoint?</p>
</div>
</div>

<!--
Federated: Wikidata asks UniProt (Harder). Endpoint: https://query.wikidata.org/sparql
Expected on 2 December 2026: 3 rows: HBB (Hemoglobin subunit beta), NPRL3, BCL11A with their UniProt IDs.
If the endpoint is down, open results/federated-01-wikidata-to-uniprot-scd-proteins.csv (3 rows) and discuss it instead.
-->

---

# Exercise 13 · Which part came from which endpoint?

<IllusFederation class="mt-2" />

<div class="grid grid-cols-2 gap-6 mt-4 text-sm">
<div class="p-3 rounded bg-[#eef3f9]"><b>Wikidata</b> runs the query: disease → genes → proteins → UniProt IDs. It builds each UniProt IRI with <code>BIND(IRI(CONCAT(…)))</code>.</div>
<div class="p-3 rounded bg-[#f3eefb]"><b>UniProt</b> answers only the <code>SERVICE</code> block: the recommended full name of each protein. Wikidata allows calls to a short list of endpoints only.</div>
</div>

<!--
The answer to exercise 13's "Try next". The shared identifier (the UniProt accession held in Wikidata) is what makes the join possible: the same lesson as the MeSH ID shared by Wikidata and MeSH.
-->

---
class: ho-ex
title: "Exercise 14 · Federated: UniProt asks Rhea"
---

# Exercise 14 · Federated: UniProt asks Rhea <span class="ho-level ho-harder">Harder</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
PREFIX up:   <http://purl.uniprot.org/core/>
PREFIX rhea: <http://rdf.rhea-db.org/>
SELECT ?protein ?reaction ?equation WHERE {
  BIND(<http://purl.uniprot.org/uniprot/P13922> AS ?protein)
  ?protein up:annotation ?ann .
  ?ann up:catalyticActivity/up:catalyzedReaction ?reaction .
  SERVICE <https://sparql.rhea-db.org/sparql> {
    ?reaction rhea:equation ?equation .
  }
}
```

<a class="ho-run" href="https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20rhea%3A%20%3Chttp%3A%2F%2Frdf.rhea-db.org%2F%3E%0ASELECT%20%3Fprotein%20%3Freaction%20%3Fequation%20WHERE%20%7B%0A%20%20BIND%28%3Chttp%3A%2F%2Fpurl.uniprot.org%2Funiprot%2FP13922%3E%20AS%20%3Fprotein%29%0A%20%20%3Fprotein%20up%3Aannotation%20%3Fann%20.%0A%20%20%3Fann%20up%3AcatalyticActivity%2Fup%3AcatalyzedReaction%20%3Freaction%20.%0A%20%20SERVICE%20%3Chttps%3A%2F%2Fsparql.rhea-db.org%2Fsparql%3E%20%7B%0A%20%20%20%20%3Freaction%20rhea%3Aequation%20%3Fequation%20.%0A%20%20%7D%0A%7D%0A" target="_blank" rel="noopener">▶ Run on UniProt</a>
<div class="ho-sol">solution: <code>queries/federated/02-uniprot-to-rhea-malaria-enzyme.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> Take the malaria parasite enzyme DRTS (P13922) and fetch the reaction equations from Rhea.</p>
<p><b>Hints.</b> UniProt links proteins to Rhea reactions. Rhea holds the chemical equations. The <code>SERVICE</code> block runs on the Rhea endpoint.</p>
<p><b>Expected.</b> 2 rows with long equations such as <code>dUMP + (6R)-5,10-methylene-...</code>.</p>
<table class="ho-res"><thead><tr><th>reaction</th><th>equation</th></tr></thead><tbody><tr><td>rhea:12104</td><td>dUMP + (6R)-5,10-methylene-5,6,7,8-tetrahydrofolate = 7,8-dihydrofolate + dTMP</td></tr><tr><td>rhea:15009</td><td>(6S)-5,6,7,8-tetrahydrofolate + NADP(+) = 7,8-dihydrofolate + NADPH + H(+)</td></tr></tbody></table><div class="ho-more">Saved result, 2 December 2026</div>
<p><b>Try next.</b> Replace <code>P13922</code> with another enzyme from the <i>Plasmodium falciparum</i> 3D7 proteome.</p>
</div>
</div>

<!--
Federated: UniProt asks Rhea (Harder). Endpoint: https://sparql.uniprot.org/sparql
Expected on 2 December 2026: 2 rows with long equations such as `dUMP + (6R)-5,10-methylene-...`.
If the endpoint is down, open results/federated-02-uniprot-to-rhea-malaria-enzyme.csv (2 rows) and discuss it instead.
-->

---
class: ho-ex
title: "Exercise 15 · ORKG: papers on malaria"
---

# Exercise 15 · ORKG: papers on malaria <span class="ho-level ho-easy">Easy</span>

<div class="grid grid-cols-12 gap-5">
<div class="col-span-7 ho-code-sm">

```sparql
PREFIX orkgc: <http://orkg.org/orkg/class/>
PREFIX rdfs:  <http://www.w3.org/2000/01/rdf-schema#>
SELECT ?paper ?title WHERE {
  ?paper a orkgc:Paper ;
         rdfs:label ?title .
  FILTER(CONTAINS(LCASE(?title), "malaria"))
}
ORDER BY ?title
LIMIT 10
```

<a class="ho-run" href="https://orkg.org/triplestore/sparql?query=PREFIX%20orkgc%3A%20%3Chttp%3A%2F%2Forkg.org%2Forkg%2Fclass%2F%3E%0APREFIX%20rdfs%3A%20%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0ASELECT%20%3Fpaper%20%3Ftitle%20WHERE%20%7B%0A%20%20%3Fpaper%20a%20orkgc%3APaper%20%3B%0A%20%20%20%20%20%20%20%20%20rdfs%3Alabel%20%3Ftitle%20.%0A%20%20FILTER%28CONTAINS%28LCASE%28%3Ftitle%29%2C%20%22malaria%22%29%29%0A%7D%0AORDER%20BY%20%3Ftitle%0ALIMIT%2010%0A&format=text%2Fhtml" target="_blank" rel="noopener">▶ Run on ORKG</a>
<div class="ho-sol">solution: <code>queries/orkg/01-malaria-papers.rq</code></div>

</div>
<div class="col-span-5 ho-side">
<p><b>Goal.</b> Find research papers in the Open Research Knowledge Graph whose title contains "malaria".</p>
<p><b>Hints.</b> ORKG stores papers as RDF resources of class <code>orkgc:Paper</code>. This is a text match, so some results will be loosely related. <code>ORDER BY</code> keeps the list stable: without it, <code>LIMIT 10</code> returns any 10 matches.</p>
<p><b>Expected.</b> 10 rows, sorted by title. The first title starts with a space, so it sorts before "A…".</p>
<table class="ho-res"><thead><tr><th>title</th></tr></thead><tbody><tr><td>Single-cell RNA-seq and computational analysis using temporal mixture modelling resolves Th1/Tfh fate bifurcation in malaria</td></tr><tr><td>A deep architecture based on attention mechanisms for effective end-to-end detection of early and mature malaria parasites in a realistic scenario</td></tr><tr><td>A mathematical model for the dynamics and control of malaria in Nigeria</td></tr></tbody></table><div class="ho-more">Saved result, 15 December 2026: first 3 of 10 rows</div>
<p><b>Try next.</b> Try "sickle" or "tuberculosis". Open a paper IRI in the browser to see its page.</p>
</div>
</div>

<!--
ORKG: papers on malaria (Easy). Endpoint: https://orkg.org/triplestore/sparql
Expected on 15 December 2026: 10 rows with a paper IRI and a title, sorted by title (the first title starts with a space, a small data-quality problem).
If the endpoint is down, open results/orkg-01-malaria-papers.csv (10 rows) and discuss it instead.
-->

---

# Things to notice

<div class="grid grid-cols-3 gap-5 pt-4 text-sm">
<div class="ch"><ph-puzzle-piece class="ch-ic" /><div><b>Gaps are normal.</b> Wikidata has an ICD-11 code for some diseases, an ICD-10 code for others, and a SNOMED CT ID for few. A crosswalk is only as good as its sources.</div></div>
<div class="ch"><ph-link class="ch-ic" /><div><b>Shared identifiers join graphs.</b> The MeSH ID <code>D016778</code> is in both Wikidata and MeSH. The UniProt ID in Wikidata lets one query reach UniProt.</div></div>
<div class="ch"><ph-compass class="ch-ic" /><div><b>Open endpoints are for exploration.</b> For daily clinical work you would use a terminology server (part 2).</div></div>
</div>

<div class="mt-6 text-sm p-3 rounded bg-[#fff6e6]">Seen in exercise 4: the HIV/AIDS row carries the malformed ICD-10 value <code>B2424.</code>. A data-quality problem to report, not a bug in the exercise.</div>

<!--
Use the last 5 minutes of the block to compare answers between pairs. Did anyone get a different count in exercise 1? Wikidata is edited all the time, so counts drift from the saved results.
-->

---
layout: section
---

<div class="sec-icon"><ph-flag-checkered /></div>

# Wrap-up

What to remember, next steps, questions · 10 minutes

---

# Five things to remember

<div class="grid grid-cols-1 gap-3 pt-2 max-w-4xl text-[0.95rem]">
<div class="ch !min-h-0 !py-3"><ph-tag class="ch-ic" /><div><b>1.</b> Give things <b>global names</b> (IRIs) and reuse existing vocabularies.</div></div>
<div class="ch !min-h-0 !py-3"><ph-arrows-left-right class="ch-ic" /><div><b>2.</b> Keep <b>mappings explicit</b> (SKOS, SSSOM) and record who made them (PROV-O).</div></div>
<div class="ch !min-h-0 !py-3"><ph-scales class="ch-ic" /><div><b>3.</b> <b>Meaning</b> goes in RDFS/OWL. <b>Validation</b> goes in SHACL.</div></div>
<div class="ch !min-h-0 !py-3"><ph-terminal-window class="ch-ic" /><div><b>4.</b> SPARQL is good for <b>integration and exploration</b>. Runtime code lookups use FHIR terminology servers.</div></div>
<div class="ch !min-h-0 !py-3"><ph-magnifying-glass class="ch-ic" /><div><b>5.</b> Open data has <b>gaps</b>. Check, and say where your data came from.</div></div>
</div>

<!--
One message per block of the day: names, mappings, meaning versus validation, where SPARQL fits, and data provenance.
-->

---

# Next steps

<div class="grid grid-cols-12 gap-8 pt-2">
<div class="col-span-8 text-base">

<div class="ch mb-3"><ph-table class="ch-ic" /><div>Pick <b>one mapping</b> in your own system and write it as a SKOS triple or an SSSOM row.</div></div>
<div class="ch mb-3"><ph-book-open class="ch-ic" /><div>Read the report's <b>Part II</b> for the African context.</div></div>
<div class="ch"><ph-buildings class="ch-ic" /><div>Try the exercises on a dataset from your own institution: <b>public, de-identified data only</b>.</div></div>

</div>
<div class="col-span-4 ho-qr pt-2">
<img src="./assets/hands-on/qr-materials.svg" alt="QR code for the hands-on material" />
<div><b>Everything from today</b><br/>ai4africa.github.io/<br/>semantic-kg-heathApp/hands-on/</div>
<div class="opacity-70">The report, the talk and the ontology engineering course are on the same site.</div>
</div>
</div>

---
layout: center
class: text-center
---

<KgMotif class="w-96 mx-auto mb-6" />

# Questions?

<div class="text-sm opacity-70 mt-6">All patient data in this session was fictitious. Thank you.</div>

---

# Sources

<div class="refs">

#### Session material
Hands-on folder: <code>hands-on/</code> (README, parts 01–04, queries, saved results of 2 and 15 December 2026)

Healthcare semantic interoperability and knowledge graphs (October 2026, addendum December 2026). Report in this repository: <code>reports/</code>

#### Standards and principles
Berners-Lee T. (2006) Linked Data. W3C Design Issues

W3C (2014) RDF 1.1 Concepts and Abstract Syntax; RDF 1.1 Turtle; RDF 1.1 TriG

W3C (2013) SPARQL 1.1 Query Language

W3C (2009) SKOS Reference · W3C (2013) PROV-O · DCMI Metadata Terms

W3C (2017) Shapes Constraint Language (SHACL)

Matentzoglu N. et al. (2022) A Simple Standard for Sharing Ontological Mappings (SSSOM). arXiv:2112.07051

Wilkinson M.D. et al. (2016) The FAIR Guiding Principles. Scientific Data 3:160018

HIMSS (2019) Definition of interoperability: four levels

Soroush et al. (2024) NEJM AI: GPT-4 and clinical coding, as cited in the report

#### Endpoints
Wikidata Query Service, query.wikidata.org (new service: <span class="whitespace-nowrap">query-next.wikidata.org</span>) · UniProt SPARQL, sparql.uniprot.org · NLM MeSH RDF, id.nlm.nih.gov/mesh · ORKG triplestore, orkg.org/triplestore · Rhea SPARQL, sparql.rhea-db.org

#### Codes
ICD-10 and ICD-11 (WHO) · SNOMED CT identifiers only (SNOMED International; content licensed) · LOINC 718-7 · ATC P01BF01 · MeSH descriptors. Codes read from Wikidata and checked in the MeSH endpoint on 2 December 2026

</div>

<!--
Illustrations in this deck are drawn for it (components/Illus*.vue); the world of codes, the record and the queries are those of hands-on/.
-->
