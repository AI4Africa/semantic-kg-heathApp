# 01 · Crash course: Linked Data in 45 minutes

**Goal.** By the end you can read a Turtle file, write a basic SPARQL query, and explain why Linked Data helps with health data. All examples are about health.

**How to use this page.** Read it with the facilitator. Every code block is small. You will run SPARQL for real in [part 04](04-practical-sparql/README.md).

---

## 1. The problem Linked Data tries to solve

A clinic records "malaria". A national report says "paludisme". A lab system says "MAL-F", a local code. A research database says "D008288". These are the same idea in four labels or codes. A computer cannot know that unless someone writes it down in a shared, machine-readable way.

**Linked Data** is a way to publish data on the web so that things have global names, facts are written in a common simple structure, and one dataset can point to another.

## 2. The four Linked Data rules

Tim Berners-Lee set out four rules in 2006:

1. **Use IRIs as names for things.** An IRI (Internationalized Resource Identifier) is like a web address (URL) but for any thing: a disease, a patient, a hospital.
2. **Use HTTP IRIs, so people can look them up.** Anyone can paste the name into a browser.
3. **When someone looks up an IRI, return useful information**, using standards such as RDF and SPARQL.
4. **Include links to other IRIs**, so people can discover more things.

Example: the IRI `http://id.nlm.nih.gov/mesh/D008288` names the MeSH concept "Malaria". Open it in a browser and NLM returns information about it. Rule 4 means that your data can say "my concept is the same as that one".

## 3. The RDF data model

**RDF** (Resource Description Framework) is the data model. All data is made of **triples**: subject, predicate, object. Think of one short sentence.

> *Patient 001* **has diagnosis** *falciparum malaria*.

| Part | Role | What it can be |
|---|---|---|
| Subject | The thing we describe | IRI or blank node |
| Predicate | The kind of link or property | IRI |
| Object | The value or the other thing | IRI, blank node or literal |

A set of triples is a **graph**: things are nodes, predicates are the arrows.

### 3.1 The building blocks

- **IRI.** A global name. Example: `<http://id.nlm.nih.gov/mesh/D008288>` (malaria).
- **Literal.** A plain value: text, a number, a date.
- **Datatype.** A literal can carry a type, such as `"7.2"^^xsd:decimal` or `"2026-03-14"^^xsd:date`. The types come from XML Schema (`xsd:`). Without a datatype, a literal is a string.
- **Language tag.** Text can say which language it is in: `"Malaria"@en`, `"Paludisme"@fr`.
- **Blank node.** A thing without a global name, used when you only need a local connector. Written `_:b1` or `[ ... ]`. Use blank nodes sparingly: you cannot link to them from outside.
- **Named graph.** A group of triples with a name of its own. It lets you say "these triples came from clinic A". Named graphs are part of RDF Datasets, written in formats such as TriG.

### 3.2 A first file in Turtle

**Turtle** is the easiest text format for RDF. A line ends with a full stop. `;` repeats the subject. `,` repeats subject and predicate. `a` is short for `rdf:type`.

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

`@prefix` is a shortcut. After `@prefix mesh: <http://id.nlm.nih.gov/mesh/> .`, the text `mesh:D016778` means `<http://id.nlm.nih.gov/mesh/D016778>`.

A blank node and a named graph (TriG):

```trig
@prefix ex:  <https://example.org/hands-on/vocab#> .
@prefix pat: <https://example.org/hands-on/patient/> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

pat:clinicA-batch1 {                         # a named graph: the name is the IRI before the braces
    pat:p001 ex:labResult [                  # [ ... ] is a blank node
        ex:test "Hemoglobin" ;
        ex:value "7.2"^^xsd:decimal ;
        ex:unit "g/dL"
    ] .
}
```

### 3.3 RDF is not a file format

RDF is the model. Turtle, RDF/XML, JSON-LD and N-Triples are ways to write it. Programs that read RDF treat them the same. JSON-LD is often the easiest to give to web developers.

## 4. Vocabularies you will meet

A **vocabulary** (or ontology) is a set of IRIs for classes and properties that many people agree to reuse. Reuse before you invent.

| Vocabulary | Prefix | Use it to say | Health example |
|---|---|---|---|
| **RDFS** | `rdfs:` | Labels, comments, classes, subclasses, domain and range | `ex:Malaria rdfs:subClassOf ex:InfectiousDisease` |
| **OWL 2** | `owl:` | Richer meaning: equivalent classes, restrictions, `owl:sameAs` | A class `MalariaCase` is a case with an infection by a *Plasmodium* |
| **SKOS** | `skos:` | Concept schemes: preferred and alternative labels, broader/narrower, mappings between schemes | `skos:exactMatch` between an ICD-11 and a MeSH concept |
| **DCTERMS** | `dcterms:` | Dublin Core metadata: title, creator, date, licence, source | The licence of a dataset |
| **PROV-O** | `prov:` | Provenance: who or what produced data, and from what | A diagnosis `prov:wasAttributedTo` a clinic |

```turtle
@prefix ex:   <https://example.org/hands-on/vocab#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
@prefix mesh: <http://id.nlm.nih.gov/mesh/> .
@prefix icd11: <http://id.who.int/icd/entity/> .
@prefix dcterms: <http://purl.org/dc/terms/> .
@prefix prov: <http://www.w3.org/ns/prov#> .
@prefix pat:  <https://example.org/hands-on/patient/> .
@prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .

ex:FalciparumMalaria rdfs:subClassOf ex:Malaria ;                 # RDFS
                     rdfs:label "Falciparum malaria"@en .

icd11:579583286 skos:prefLabel "Plasmodium falciparum malaria"@en ;  # SKOS
                skos:exactMatch mesh:D016778 .

pat:dx001 prov:wasAttributedTo pat:clinicA ;                       # PROV-O
          prov:generatedAtTime "2026-03-14T09:30:00Z"^^xsd:dateTime ;
          dcterms:source pat:clinicA-register .                    # DCTERMS
```

### 4.1 Two jobs that people mix up

Keep these two jobs apart:

1. **Meaning (semantics).** What do the terms mean? RDFS and OWL do this. They support **inference**: from "falciparum malaria is a kind of malaria" and "patient 1 has falciparum malaria", a reasoner can infer "patient 1 has malaria". OWL works under the **open-world assumption**: if a fact is missing, it is *unknown*, not false.
2. **Validation (data quality).** Does this record have what my application needs? **SHACL** (Shapes Constraint Language, a W3C standard) does this. It is **closed-world** for the data you give it: a missing value is a violation.

> **OWL is not a validation language.** If you write "every lab observation has a unit" in OWL, a record with no unit will *not* be rejected. A reasoner will simply assume the unit exists somewhere. For rules like this, use SHACL.

A small SHACL shape (full version in [`03-medical-examples/shapes.ttl`](03-medical-examples/shapes.ttl)):

```turtle
@prefix sh:  <http://www.w3.org/ns/shacl#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .
@prefix ex:  <https://example.org/hands-on/vocab#> .

ex:LabObservationShape a sh:NodeShape ;
    sh:targetClass ex:LabObservation ;
    sh:property [ sh:path ex:unit ; sh:minCount 1 ; sh:maxCount 1 ; sh:datatype xsd:string ] .
```

**SHACL or ShEx?** Both check RDF against shapes. **SHACL** is a W3C Recommendation (2017) and is widely supported (e.g. pySHACL, TopBraid, Jena). **ShEx** (Shape Expressions) is a community specification with a compact syntax. HL7 uses ShEx for FHIR RDF (`fhir.shex`). See [part 02](02-why-it-matters-ehealth.md). Pick the one your tools and partners use.

## 5. SPARQL 1.1 basics

**SPARQL** (SPARQL Protocol and RDF Query Language) is the query language for RDF. It is SQL-like in feel. It matches **graph patterns**: you write triples with variables (`?x`), and the engine finds every way the variables fit the data.

### 5.1 The first query: PREFIX, SELECT, triple patterns

Find all diagnoses of patient 001 (data from section 3.2):

```sparql
PREFIX ex:   <https://example.org/hands-on/vocab#>
PREFIX pat:  <https://example.org/hands-on/patient/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?disease ?label
WHERE {
  pat:p001 ex:diagnosis ?disease .      # triple pattern: subject predicate ?object
  ?disease rdfs:label ?label .          # a second pattern joins on ?disease
}
```

Each line ending in a full stop is a **triple pattern**. A variable that appears in two patterns joins them, as a foreign key would in SQL.

### 5.2 OPTIONAL

`OPTIONAL` keeps a row even if the extra pattern has no match. Real health data is full of gaps.

```sparql
PREFIX ex:   <https://example.org/hands-on/vocab#>
PREFIX pat:  <https://example.org/hands-on/patient/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?disease ?label ?frenchLabel
WHERE {
  pat:p001 ex:diagnosis ?disease .
  OPTIONAL { ?disease rdfs:label ?label . FILTER(LANG(?label) = "en") }
  OPTIONAL { ?disease rdfs:label ?frenchLabel . FILTER(LANG(?frenchLabel) = "fr") }
}
```

### 5.3 FILTER and language filters

`FILTER` removes rows that fail a test. Use `LANG()` for language tags, `LANGMATCHES` for ranges, `CONTAINS`, `STRSTARTS`, `REGEX`, and comparisons on numbers and dates.

```sparql
PREFIX ex:  <https://example.org/hands-on/vocab#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

SELECT ?patient ?value
WHERE {
  ?patient ex:lastHaemoglobin ?value .
  FILTER(?value < 8.0)                  # low haemoglobin (exercise value only)
}
```

### 5.4 ORDER BY, LIMIT, DISTINCT

```sparql
PREFIX ex: <https://example.org/hands-on/vocab#>

SELECT DISTINCT ?patient ?visit
WHERE { ?patient ex:visitDate ?visit . }
ORDER BY DESC(?visit)       # newest first
LIMIT 10                    # always use LIMIT on public endpoints
```

### 5.5 Aggregates and GROUP BY

`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `GROUP_CONCAT`. Everything not aggregated must be listed in `GROUP BY`.

```sparql
PREFIX ex: <https://example.org/hands-on/vocab#>

SELECT ?disease (COUNT(?patient) AS ?cases)
WHERE { ?patient ex:diagnosis ?disease . }
GROUP BY ?disease
HAVING (COUNT(?patient) > 1)            # HAVING filters groups
ORDER BY DESC(?cases)
```

### 5.6 ASK and CONSTRUCT

- `ASK` returns **true or false**: "Is there any patient with a haemoglobin below 8?"
- `CONSTRUCT` returns **triples**: it builds a new graph. Useful to convert data to another vocabulary.

```sparql
PREFIX ex: <https://example.org/hands-on/vocab#>

ASK { ?patient ex:lastHaemoglobin ?v . FILTER(?v < 8.0) }
```

```sparql
PREFIX ex:   <https://example.org/hands-on/vocab#>
PREFIX skos: <http://www.w3.org/2004/02/skos/core#>

CONSTRUCT { ?disease skos:inScheme ex:LocalMalariaList . }
WHERE     { ?patient ex:diagnosis ?disease . }
```

### 5.7 Property paths

A path lets you follow several links in one step. `rdfs:subClassOf*` means "zero or more steps up the class hierarchy".

```sparql
PREFIX ex:   <https://example.org/hands-on/vocab#>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>

SELECT ?disease
WHERE { ?disease rdfs:subClassOf* ex:Malaria . }
```

### 5.8 SERVICE: federated queries

`SERVICE` sends a part of the query to **another** SPARQL endpoint. One query, several datasets. You will run one in part 04: Wikidata finds genes linked to sickle cell disease, and UniProt gives the protein names.

```sparql
PREFIX up: <http://purl.uniprot.org/core/>

SELECT ?name
WHERE {
  SERVICE <https://sparql.uniprot.org/sparql> {
    <http://purl.uniprot.org/uniprot/P68871> up:recommendedName/up:fullName ?name .   # haemoglobin subunit beta
  }
}
```

Limits: federation is slower, and many endpoints only allow calls to a short list of other endpoints.

## 6. FAIR principles

**FAIR** (2016) says data should be **F**indable, **A**ccessible, **I**nteroperable and **R**eusable. FAIR is about both humans and machines. It is *not* the same as "open": data can be FAIR and still access-controlled, which matters for patient data.

| Principle | In health data | Linked Data helps by... |
|---|---|---|
| **Findable** | A persistent identifier and rich metadata | HTTP IRIs, DCAT/DCTERMS metadata |
| **Accessible** | Retrievable by a standard protocol, with authentication where needed | HTTP, SPARQL, metadata that stays when data is closed |
| **Interoperable** | Shared vocabulary, qualified links to other data | RDF, SKOS/SSSOM mappings, standard vocabularies |
| **Reusable** | Clear licence and provenance | DCTERMS licence, PROV-O |

In Africa, the VODAN-Africa project applies FAIR to clinic records and keeps them in local FAIR Data Points. See [part 02](02-why-it-matters-ehealth.md#africa).

## 7. Cheat sheet

| I want to... | Use |
|---|---|
| Name a thing globally | An HTTP IRI |
| Write RDF by hand | Turtle |
| Say "same meaning as" between code systems | `skos:exactMatch`, `skos:closeMatch`, SSSOM |
| Say who made a statement | PROV-O |
| Check that a record has a unit and a code | SHACL |
| Say a class is a kind of another class | `rdfs:subClassOf` |
| Ask a yes/no question | `ASK` |
| Join two endpoints | `SERVICE` |

## 8. Quick self-check

1. Which of these is a triple: *"Patient 1 – hasDiagnosis – malaria"* or *"Patient 1 has malaria and a low haemoglobin"*?
2. What is the difference between `"Malaria"` and `"Malaria"@en`?
3. Why does `OPTIONAL` matter for medical data?
4. A record has no unit. Which tool finds that: OWL or SHACL?
5. What does `SERVICE` do?

Answers: (1) the first; the second has two facts. (2) the second has a language tag. (3) records are incomplete, and you still want them in the result. (4) SHACL. (5) it runs part of the query on another endpoint.

Next: [02 · Why it matters in eHealth](02-why-it-matters-ehealth.md).
