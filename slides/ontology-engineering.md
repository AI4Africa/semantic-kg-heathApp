---
theme: seriph
title: Introduction to Ontology Engineering
info: |
  ## Introduction to Ontology Engineering
  Formalising knowledge as ontologies, with health examples.

  English adaptation (December 2026) of two French courses:
  C. Roussey, S. Bernard, G. Atemezing, "Introduction à la formalisation des connaissances
  sous forme d'ontologies", INRAE, November 2023 (slides 1–20);
  G. Atemezing, "Introduction au Web sémantique", Master 2, Université de Paris, 2021–2022
  (selected material). Figures are redrawn; examples are adapted to health.
author: Catherine Roussey, Ghislain Atemezing
keywords: ontology engineering, RDF, Linked Data, NeOn, LOT, SAMOD, ACIMOV, FAIR, health
transition: slide-left
mdc: true
# Hash URLs (/#/5) so deep links work on static hosting such as GitHub Pages.
routerMode: hash
colorSchema: light
highlighter: shiki
lineNumbers: false
layout: cover
background: "#eef3f9"
class: text-center
---

<KgMotif class="w-108 mx-auto mb-3" />

# Introduction to Ontology Engineering

## Formalising knowledge as ontologies, with health examples

<div class="pt-8 text-lg">
Catherine Roussey · Ghislain Atemezing
</div>
<div class="pt-2 text-sm opacity-70">
INRAE · European Union Agency for Railways
</div>
<div class="pt-8 text-xs opacity-60">
English adaptation, December 2026, of two French courses: <i>Introduction à la formalisation des connaissances sous forme d'ontologies</i> (INRAE, November 2023) and <i>Introduction au Web sémantique</i> (Master 2, Université de Paris, 2021–2022). Figures redrawn; examples adapted to health.
</div>

<!--
This deck merges two French courses into one English module.
The ontology-engineering course (INRAE, 2023) gives the backbone: definitions, Semantic Web technologies, LOD, FAIR, methodologies.
The Semantic Web course (Université de Paris, 2021–22) adds the "Web of Data" part: URIs, Linked Data principles, content negotiation, RDF, blank nodes, the open world, syntaxes and interlinking.
The original examples were agricultural or general; here they come from health, mostly malaria surveillance, so they connect with the hands-on session.
-->

---

# Outline

<div class="grid grid-cols-2 gap-8 pt-4">
<div>

### <ph-stack class="part-ic" /> 1 · From data to knowledge
Data, information, knowledge · what an ontology is

### <ph-globe class="part-ic" /> 2 · The Web of Data
URIs and HTTP · Linked Data principles · RDF · blank nodes · the open world · syntaxes

</div>
<div>

### <ph-share-network class="part-ic" /> 3 · Ontologies and knowledge graphs on the Web
The technology stack · ontology or vocabulary? · knowledge graphs · interlinking · LOD cloud · 5-star data · FAIR

### <ph-wrench class="part-ic" /> 4 · Ontology engineering
NeOn · LOT · SAMOD · ACIMOV · design patterns · where to find ontologies

</div>
</div>

<div class="mt-6 p-3 rounded bg-[#eef3f9] text-sm">
<b>Running example:</b> malaria surveillance in a health district: patients, tests, health facilities and sensors. <b>Next:</b> publishing sensor data on the Web of Linked Data, then the <a href="../hands-on/index.html">hands-on session</a>. <b>At the end:</b> a <a href="../quiz/">20-question quiz</a>.
</div>

<!--
Four parts. Parts 1, 3 and 4 follow the INRAE course; part 2 comes from the Semantic Web course and fills in what the INRAE course assumed: how the Web names and links things.
The original course went on with three use cases (sensor data on the LOD, COSWOT, D2KAB); this deck stops at the bridge to the first one.
-->

---

# Data, information, knowledge

<div class="text-sm italic opacity-80 mb-3">
"Data is information that can be recorded, processed, analysed or communicated, whatever its nature. Data that has not yet been processed or contextualised is called raw data." — Irstea, practical guide to research data management (translated)
</div>

<div class="grid grid-cols-2 gap-6">
<div class="text-sm">

**Data**: an item of information
- perceivable by humans, processable by machines
- `38.9`

**Information** = data + meaning
- for humans, *context*: "axillary temperature of patient P-017 at 10:00"
- for machines, a *type*, i.e. a data structure: `xsd:decimal`, unit °C

**Knowledge** = information formalised in a language…
- …so that **new knowledge can be inferred**

</div>
<div>

```turtle
@prefix ex:  <https://example.org/health#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .

# "interacts with" is a symmetric relation
ex:interactsWith a owl:SymmetricProperty .

ex:rifampicin ex:interactsWith ex:nevirapine .
```

<div class="text-sm mt-2">A reasoner infers the triple nobody wrote:</div>

```turtle
ex:nevirapine ex:interactsWith ex:rifampicin .
```

<div class="text-xs opacity-60">Illustrative drug–drug interaction; check clinical sources before any clinical use.</div>
</div>
</div>

<!--
The original slide used "married to" as the symmetric relation; a drug–drug interaction makes the same point in health.
Data alone is a number. Information adds meaning: context for people, a type for machines. Knowledge is information written in a formal language so that a machine can derive facts nobody wrote down.
-->

---

# The data → information → knowledge continuum

<style>
.dik { display: grid; grid-template-columns: 7rem 1fr 18rem; gap: 0.45rem 1rem; align-items: center; }
.dik .proc { text-align: right; font-size: 0.8rem; color: #1d4f8a; font-weight: 600; }
.dik .lvl { margin: 0 auto; text-align: center; color: white; font-weight: 600; padding: 0.55rem 0; border-radius: 0.3rem; background: #1d4f8a; }
.dik .ex { font-size: 0.72rem; line-height: 1.25; }
</style>

<div class="dik mt-6">
  <div class="proc">Decision ↑</div><div class="lvl" style="width:30%;background:#0f2f57">Action</div><div class="ex">Treat according to national guidelines; notify the case to the district health information system</div>
  <div class="proc">Synthesis ↑</div><div class="lvl" style="width:50%;background:#173f70">Knowledge</div><div class="ex">A positive parasitological test (microscopy or rapid diagnostic test) confirms a malaria case (WHO case definition)</div>
  <div class="proc">Annotation ↑</div><div class="lvl" style="width:72%">Information</div><div class="ex">"Axillary temperature 38.9 °C; malaria RDT positive" — patient P-017, health facility HF-42, 30 Nov 2026</div>
  <div class="proc">Observation ↑</div><div class="lvl" style="width:94%;background:#4a78ad">Data</div><div class="ex"><code>38.9</code> · <code>positive</code> · <code>2026-11-30</code></div>
</div>

<div class="mt-6 text-sm">Each step adds meaning: <b>observation</b> produces data, <b>annotation</b> gives it context and type, <b>synthesis</b> relates it to shared knowledge, and that knowledge supports a <b>decision</b>.</div>

<!--
Redrawn from the DIK pyramid of the original course, with a malaria case at each level.
Ontologies live at the annotation and synthesis steps: they give data a shared meaning, and they encode the general knowledge (here, the WHO case definition) that turns information into a conclusion.
-->

---

# Ontology: a short history

<div class="text-sm">

- **Once upon a time:** expert systems, a branch of Artificial Intelligence
- **1990s:** knowledge-based systems separate *problem-solving* knowledge from *domain* knowledge
- **Ontology** = the formalisation of domain knowledge that is **consensual and stable**

</div>

<div class="grid grid-cols-2 gap-6 mt-4 text-sm">
<div class="p-3 rounded bg-[#eef3f9]">

"An ontology is an **explicit specification of a conceptualization**." — Gruber, 1993

<div class="mt-2 text-[#a12a2a]">Problem: specification + conceptualisation = … a UML class diagram?</div>
</div>
<div class="p-3 rounded bg-[#eef3f9]">

"An ontology is a **formal**, explicit specification of a **shared** conceptualisation." — Studer, Benjamins & Fensel, 1998

<div class="mt-2"><b>formal</b>: machine-readable, with a logical semantics<br/><b>shared</b>: agreed by a community</div>
</div>
</div>

<div class="mt-5 text-sm"><b>Web ontology:</b> a data schema formalised in one of the Semantic Web languages (RDFS, OWL).</div>

<div class="cite">Gruber T.R. (1993) Knowledge Acquisition 5(2):199–220, doi:10.1006/knac.1993.1008 · Studer R., Benjamins V.R., Fensel D. (1998) Data &amp; Knowledge Engineering 25(1–2):161–197, doi:10.1016/S0169-023X(97)00056-6</div>

<!--
Gruber's definition is famous but too loose: a UML diagram is also an explicit specification of a conceptualisation.
Studer and colleagues add two words. "Formal" means a machine can reason with it; "shared" means it records a community's agreement, not one developer's view. In health, "shared" is the hard part: a hospital's local codes are explicit but not shared.
On the Web, an ontology is simply a schema written in RDFS or OWL. Part 2 explains the Web those schemas live on.
-->

---
layout: section
---

<div class="sec-icon"><ph-globe /></div>

# Part 2 · The Web of Data

The Semantic Web is, first of all, the Web

<!--
This part comes from the Semantic Web course. Before ontologies, we need the Web they live on: resources, URIs, HTTP, Linked Data and RDF.
-->

---

# From linked machines to linked things

<div class="grid grid-cols-5 gap-6">
<div class="col-span-3">

| Era | What is linked | Named by | Network |
|---|---|---|---|
| **~1970 · Internet** | **machines** | IP addresses | hardware; addressing logistics |
| **~1990 · Web** | **documents** | URLs | software; exchange protocols (HTTP, HTML) |
| **~2001 · Semantic Web** | **things**: entities, concepts | URIs / IRIs | conceptual; a logical architecture |

<div class="text-xs mt-2">The Web was proposed at CERN in 1989; CERN put it in the public domain in April 1993; W3C was founded in 1994. The Semantic Web also goes by Web of Data, Linked Data, knowledge graphs or Web 3.0.</div>

<IllusEras class="mt-3" />
</div>
<div class="col-span-2 text-sm p-3 rounded bg-[#eef3f9]">

**The 2001 vision**<br/>
<span class="text-xs opacity-70">Berners-Lee, Hendler &amp; Lassila, <i>Scientific American</i>, May 2001</span>

- software **agents** act on our behalf
- pages carry **annotations machines can interpret**, so we can work better with machines
- a network of knowledge emerges by **linking** its parts: just follow the links
- **Hendler hypothesis:** "a little semantics goes a long way"

</div>
</div>

<div class="cite">Berners-Lee T., Hendler J., Lassila O. (2001) The Semantic Web. Scientific American 284(5):34–43, doi:10.1038/scientificamerican0501-34</div>

<!--
Each generation of the network names a new kind of thing. The Internet names machines, the Web names documents, the Semantic Web names the things those documents talk about: a disease, a drug, a health facility.
Correction to the French slides: W3C was founded in 1994, not 1991.
Hendler's hypothesis matters in health: you do not need a full ontology of medicine to gain value; shared identifiers for a few hundred indicators and facilities already change what you can do.
-->

---

# Things, not strings

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

**The Web becomes "thing-centric"**

- **1995 · Wiki:** one name = one URI = one topic. A semantic technology before the name; simple and robust
- **2001 · Wikipedia** spreads the wiki: its URIs become *subject references*; interwiki links give one subject in many languages
- **2007 · DBpedia** republishes Wikipedia infoboxes as RDF and becomes the hub of the Linked Open Data cloud
- **2012 · Google Knowledge Graph**: "things, not strings", built partly on Freebase and Wikipedia
- **2012 · Wikidata**: structured data in a wiki. Freebase closed in 2016 and Google offered its data to Wikidata

</div>
<div>

**What a knowledge graph promised search (Google, 2012)**

- **find the right thing**: understand entities and their meaning, "the way you do"
- **get the best summary**: key facts about that thing
- **go deeper and broader**: discover connections you did not ask for

<div class="mt-3 p-3 rounded bg-[#eef3f9]">
<IllusStrings />
<div class="text-xs mt-2"><b>In health:</b> English, French, Wolof and Hausa labels; one thing. Linking data about the thing, not the word, is what makes cross-language and cross-system integration possible.</div>
</div>
</div>
</div>

<div class="cite">Singhal A. (16 May 2012) Introducing the Knowledge Graph: things, not strings. Google blog · DBpedia: Auer et al., ISWC 2007</div>

<!--
Corrections to the French slides: the first wiki (WikiWikiWeb) dates from 1995, DBpedia's first release from 2007, and Google announced its Knowledge Graph in May 2012.
The labels are Wikidata's labels for Q12156 (checked 2 December 2026); the point is that labels vary by language while the identifier does not.
-->

---

# Resources, URIs and HTTP

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

**The initial, slightly simplistic vision**

- machines are located somewhere → no need to know where: **the IP address is enough**
- documents are stored on machines → no need to know which: **the URL is enough**
- entities are described in documents → no need to know which: **the URI is enough**

<div class="mt-3 p-3 rounded bg-[#eef3f9]">A URI identifies a <b>resource</b>… described somewhere in a "document"… stored somewhere on a machine.</div>
</div>
<div>

**In practice, it is a little more complicated**

- a URI is dereferenced through a **protocol**, typically HTTP
- the request is handled by many machines (databases, services, style sheets) and the answer is **assembled** for the client
- fewer and fewer static documents: the answer depends on server state, client parameters and time

**In short**

- a resource is whatever a URI **identifies or denotes**
- the referent of a URI should not depend on context: an implicit agreement among its users
- HTTP exchanges **representations** of resources, which depend on the client–server context

</div>
</div>

<!--
The key distinction for the rest of the deck: a URI names a resource (a disease, a hospital); HTTP gives you a representation of it (an HTML page, a Turtle file). The resource is not the document.
-->

---

# What makes a good URI?

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

**"Cool URIs don't change"** (Berners-Lee, 1998)
- the URI persists and stays stable
- the protocol's answer persists
- the **referent** persists: it keeps meaning the same thing

**A consistent namespace structure**
- follow established practice; avoid over-complicated URIs
- no technology, session or query noise: not `…/cgi-bin/case.php?id=17&sid=…`

**Natural-language fragments?**
- handy for the humans who read them, but humans speak many languages…
- …and people read the name instead of the description

</div>
<div>

**Opaque identifiers are simpler**

| Source | URI of malaria |
|---|---|
| Wikidata | `http://www.wikidata.org/entity/Q12156` |
| MeSH | `http://id.nlm.nih.gov/mesh/D008288` |
| Disease Ontology | `http://purl.obolibrary.org/obo/DOID_12365` |
| DBpedia | `http://dbpedia.org/resource/Malaria` |

<div class="mt-3">Terminologies do the same: SNOMED CT (<code>http://snomed.info/id/…</code>) and ICD-11 (<code>http://id.who.int/icd/entity/…</code>) use numeric codes. For your own data, a redirect service such as <a href="https://w3id.org/">w3id.org</a> keeps URIs stable when servers move.</div>
</div>
</div>

<div class="cite">Berners-Lee T. (1998) Cool URIs don't change, w3.org/Provider/Style/URI · original course reference: Datalift deliverable D3.1, resource identification policy</div>

<!--
Three of the four malaria URIs are opaque; only DBpedia uses the English name, and its French counterpart uses "Paludisme". Opaque identifiers survive renaming and translation, which matters for code systems that are relabelled every release.
-->

---

# The four Linked Data principles

<div class="text-xs opacity-70 mb-2">Tim Berners-Lee, <i>Linked Data</i>, Design Issues, 2006</div>

| # | Principle | Malaria, in practice |
|---|---|---|
| 1 | **Use URIs as names for things**: anything, not just documents | the disease itself is `wd:Q12156` |
| 2 | **Use HTTP URIs** so that people can look up those names: globally unique names, distributed ownership | anyone can open `http://www.wikidata.org/entity/Q12156` |
| 3 | **When someone looks up a URI, provide useful information**, using the standards (RDF, SPARQL) | the server returns RDF about malaria |
| 4 | **Include links to other URIs**, so that they can discover more things | Wikidata links malaria to MeSH `D008288` and Disease Ontology `DOID:12365` |

<div class="mt-5 text-sm">The four rules turn separate databases into one graph you can browse and query. They are also the entry criteria of the LOD cloud (Part 3).</div>

<div class="cite">Berners-Lee T. (2006) Linked Data, w3.org/DesignIssues/LinkedData.html</div>

<!--
The wording follows Berners-Lee's Design Issues note. Principle 4 is what makes it a Web: without links, you have open data, but not linked data.
-->

---

# The thing and its description: content negotiation

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

**DBpedia names three resources for malaria** (all under `http://dbpedia.org`)

<IllusConneg class="my-3" />

**HTTP chooses the representation** from the client's `Accept` header. A **303 See Other** says: "what you asked for is not a document; here is a document that describes it".

</div>
<div>

```http
GET /resource/Malaria HTTP/1.1
Host: dbpedia.org
Accept: text/turtle

HTTP/1.1 303 See Other
Location: http://dbpedia.org/data/Malaria.ttl
```

<div class="text-xs mt-2">Checked on 2 December 2026. Wikidata does the same: <code>https://www.wikidata.org/entity/Q12156</code> with <code>Accept: text/turtle</code> returns Turtle.</div>

<div class="mt-3 p-3 rounded bg-[#eef3f9] text-xs">Try it: <code>curl -I -H "Accept: text/turtle" https://dbpedia.org/resource/Malaria</code></div>
</div>
</div>

<div class="cite">Sauermann L., Cyganiak R. (2008) Cool URIs for the Semantic Web, W3C Interest Group Note, w3.org/TR/cooluris/ (303 URIs and hash URIs)</div>

<!--
This is principle 3 in action. A browser asks for HTML and lands on the page; a program asks for Turtle and gets data, from the same URI of the thing.
Hash URIs (…/vocab#Malaria) are the other recipe in "Cool URIs for the Semantic Web": the fragment is never sent to the server, so no 303 is needed.
-->

---

# RDF: the triple model

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

**R**esource: pages, images, videos… and patients, diseases, hospitals: **anything that can have a URI**<br/>
**D**escription: attributes, features and relations of resources<br/>
**F**ramework: the model, languages and syntaxes for these descriptions

Every statement is a **triple** (subject, predicate, object), read as (thing, property, value) or (subject, verb, complement):

| Position | Can be |
|---|---|
| subject | IRI or blank node |
| predicate | IRI |
| object | IRI, blank node or **literal** |

- a triple is a labelled arc; a set of triples is a **graph**, with no order
- properties are resources too: they have IRIs
- an **abstract model**, independent of any syntax or storage

</div>
<div>

```mermaid {scale: 0.75}
flowchart LR
  A(("ex:amina")) -->|ex:worksAt| H(("ex:hospital42"))
  A -->|foaf:name| N["&quot;Amina&quot;"]
  H -->|ex:treats| M(("wd:Q12156<br/>malaria"))
```

<div class="text-xs mt-2">Round nodes are IRIs; rectangles are literals. The Turtle below adds a blank node, <code>[ ex:city "Garoua" ]</code> (next slide).</div>

```turtle
ex:amina    ex:worksAt ex:hospital42 ;
            foaf:name  "Amina" .
ex:hospital42 ex:treats wd:Q12156 ;
            ex:address [ ex:city "Garoua" ] .
```
</div>
</div>

<div class="cite">Triple positions after Libkin L., Semantic Web data / RDF / SPARQL, lecture slides, Beijing 2018 · W3C RDF 1.1 Concepts and Abstract Syntax (2014)</div>

<!--
Every element of a description (identifiers, names, typed attributes, relations) is written the same way: as triples, with one formal semantics and several syntaxes. Each "molecule" (triple) has a meaning on its own.
RDF 1.2, in progress at W3C, adds triple terms so that statements can be made about statements; RDF 1.1 is enough for this course.
-->

---

# Blank nodes: anonymous resources

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

- a resource may be **anonymous**: no URI, written `_:xyz`, or inline between square brackets
- it reads as **"there exists"**: there exists an address of hospital 42, in the city of Garoua
- blank nodes **break the graph**: nobody outside can refer to them, so nobody can link to them, and merging datasets duplicates them

<div class="mt-4 p-3 rounded bg-[#eef3f9]"><b>Advice:</b> name your resources, and reuse existing names as much as possible.</div>

<div class="mt-3"><b>In health:</b> an observation stored as a blank node cannot be corrected, cited or given provenance later. Give observations their own IRIs.</div>
</div>
<div>

```turtle
# Anonymous address
ex:hospital42 ex:address [
    ex:city    "Garoua" ;
    ex:country wd:Q1009        # Cameroon
] .

# The same, with a named blank node
ex:hospital42 ex:address _:a .
_:a ex:city "Garoua" ; ex:country wd:Q1009 .

# Better when others need to point at it
ex:hospital42 ex:address ex:hospital42-address .
```
</div>
</div>

<!--
The Semantic Web course's point: blank nodes are convenient for structured values (an address, a quantity with a unit), but every blank node is a dead end for linking.
-->

---

# RDFS: a schema, and what a reasoner adds

<div class="grid grid-cols-2 gap-6">
<div>

```turtle
# Schema (RDFS)
ex:HealthWorker rdfs:subClassOf ex:Person .
ex:Nurse        rdfs:subClassOf ex:HealthWorker .
ex:Hospital     rdfs:subClassOf ex:HealthFacility .

ex:worksAt rdfs:domain ex:HealthWorker ;
           rdfs:range  ex:HealthFacility .
ex:headNurseOf rdfs:subPropertyOf ex:worksAt ;
           rdfs:domain ex:Nurse ;
           rdfs:range  ex:Hospital .

# Data: one asserted triple
ex:amina ex:headNurseOf ex:hospital42 .
```
</div>
<div class="text-sm">

**Inferred by RDFS entailment**

| New triple | Because of |
|---|---|
| `ex:amina ex:worksAt ex:hospital42` | `rdfs:subPropertyOf` |
| `ex:amina a ex:Nurse` | domain of `headNurseOf` |
| `ex:amina a ex:HealthWorker , ex:Person` | `rdfs:subClassOf` chain |
| `ex:hospital42 a ex:Hospital` | range of `headNurseOf` |
| `ex:hospital42 a ex:HealthFacility` | `rdfs:subClassOf` (and range of `worksAt`) |

<div class="mt-3 p-3 rounded bg-[#fff3cd] text-xs"><b>Domain and range are inference rules, not checks.</b> State <code>ex:amina ex:headNurseOf ex:pharmacy7</code> and the reasoner concludes that the pharmacy is a hospital. It reports no error.</div>
</div>
</div>

<div class="cite">Redrawn with a health example from the "Messi / soccer team" figure in Libkin L., Beijing 2018 lecture slides</div>

<!--
One asserted triple, six inferred ones. This is the "knowledge = information + inference" idea from the first slides, made concrete.
The yellow box leads into the next slide: RDFS and OWL never reject data; they add conclusions. Detecting mistakes is a validation job (SHACL).
-->

---

# The open-world assumption

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

RDF and OWL assume an **open world**, unlike the closed world of classical databases.

**The absence of a triple is not significant.**

`(image.jpg, creator, Ghislain)` does not mean that image.jpg has **one** creator. It means it has **at least one**. If no other triple names an author, that does not mean there is none.

**No unique-name assumption either:** two IRIs may denote the same patient unless the data says otherwise.

<IllusWorlds class="mt-4" />

</div>
<div>

| Question | Closed world (SQL) | Open world (RDF/OWL) |
|---|---|---|
| No triple says P-017 is allergic to penicillin. Allergic? | **No** | **Unknown** |
| One `creator` triple. How many creators? | exactly 1 | at least 1 |

<div class="mt-4 p-3 rounded bg-[#eef3f9]">
<b>In health, this is a safety issue.</b> "No known allergy" must be <i>stated</i>, e.g. with SNOMED CT <code>716186003</code> "No known allergy", not inferred from silence. When an application needs a closed world (completeness, cardinalities), validate with <b>SHACL</b>, as in the hands-on session.
</div>
</div>
</div>

<!--
The image/creator example is from the Semantic Web course. The allergy example shows why it matters clinically: missing data is not negative data.
OWL is for what is true in the domain; SHACL is for what this application requires of a record. The hands-on SHACL shapes do exactly this.
-->

---

# One graph, many syntaxes

<div class="grid grid-cols-5 gap-5">
<div class="col-span-2 text-xs">

| Syntax | Notes |
|---|---|
| **Turtle** `.ttl` `text/turtle` | human-friendly; W3C Recommendation 2014; a subset of N3 and a superset of N-Triples (by Dave Beckett) |
| **N-Triples** | one triple per line: dumps, streaming |
| **RDF/XML** | the only syntax of the 1999 specification; hard to read, slowed adoption |
| **RDFa 1.1** | RDF inside HTML attributes, e.g. schema.org markup |
| **JSON-LD 1.1** | JSON plus a `@context`; for Web developers and APIs (W3C Recommendation 2020) |

<div class="mt-2">HL7 FHIR also defines an RDF (Turtle) representation of its resources.</div>
</div>
<div class="col-span-3">

```turtle
@prefix schema: <http://schema.org/> .

<https://data.example.org/id/facility/HF-42>
    a schema:Hospital ;
    schema:name "District Hospital 42" ;
    schema:address [ schema:addressLocality "Garoua" ] .
```

```json
{
  "@context": { "@vocab": "http://schema.org/" },
  "@id": "https://data.example.org/id/facility/HF-42",
  "@type": "Hospital",
  "name": "District Hospital 42",
  "address": { "addressLocality": "Garoua" }
}
```

<div class="text-xs">Both encode the same four triples.</div>
</div>
</div>

<!--
"Too many syntaxes" was a complaint in the course; the good news is that they all share one data model, so tools convert between them losslessly.
Recommend Turtle for people, JSON-LD for APIs, N-Triples for dumps. Avoid writing RDF/XML by hand.
-->

---
layout: section
---

<div class="sec-icon"><ph-share-network /></div>

# Part 3 · Ontologies and knowledge graphs on the Web

<!--
With URIs, RDF and the open world in place, we can place ontologies in the Semantic Web stack and define knowledge graphs.
-->

---

# The Semantic Web technology stack

<style>
.cake { display: grid; grid-template-columns: 1fr 1fr 5.5rem; gap: 0.28rem; font-size: 0.68rem; line-height: 1.15; }
.cake div { border-radius: 0.25rem; padding: 0.3rem 0.5rem; text-align: center; }
.cake b { display: block; }
.fn { display: block; font-size: 0.58rem; opacity: 0.75; font-style: italic; }
</style>

<div class="grid grid-cols-3 gap-5">
<div class="col-span-2">
<div class="cake">
  <div style="grid-column:1/3;background:#d9d9d9"><b>Smart (cognitive) applications &amp; services</b><span class="fn">interaction</span></div>
  <div style="grid-row:2/8;grid-column:3;background:#ead7f5;display:flex;align-items:center;justify-content:center"><span><b>Transmission security</b>crypto<br/><span class="fn">trust</span></span></div>
  <div style="grid-column:1/3;background:#f6c6ef"><b>Trust · Proof · Unifying logic (first-order logic)</b><span class="fn">trust, reasoning</span></div>
  <div style="background:#fff2a8"><b>Rules &amp; constraints</b>SWRL, SPIN, R2RML, SHACL<span class="fn">reasoning, validation</span></div>
  <div style="background:#ffd28a"><b>Dictionaries (ontologies)</b>RDFS, OWL, SKOS, schema.org<span class="fn">reasoning</span></div>
  <div style="grid-column:1/3;background:#c9d3f2"><b>Query</b>SPARQL<span class="fn">query</span></div>
  <div style="grid-column:1/3;background:#f9c4b6"><b>Abstract language</b>RDF subject → predicate → object sentences<span class="fn">representation</span></div>
  <div style="grid-column:1/3;background:#f7a35c"><b>Sentence part identifiers</b>HTTP IRIs &amp; URIs<span class="fn">identification</span></div>
  <div style="grid-column:1/4;background:#b9c8f5"><b>Document types</b>Turtle, N-Triples, RDF/XML, JSON-LD, RDFa…<span class="fn">representation</span></div>
  <div style="grid-column:1/4;background:#bdbdbd"><b>Semantic Web of Linked Data</b></div>
</div>
</div>
<div class="text-xs">

**Where health standards sit**

- **identifiers:** `http://snomed.info/id/…`, `http://id.who.int/icd/entity/…`, Wikidata Q-IDs
- **dictionaries:** SNOMED CT (OWL), MeSH (RDF), ICD-11, LOINC
- **query:** SPARQL on Wikidata, UniProt, MeSH (hands-on, part 4)
- **constraints:** SHACL shapes for patient records (hands-on, part 3)
- **document types:** FHIR RDF in Turtle, JSON-LD

<div class="mt-3 opacity-80">The six functions in italics (identification, representation, query, reasoning, trust, interaction) come from the W3C stack as presented in the Semantic Web course.</div>
</div>
</div>

<div class="cite">Redrawn from Idehen K.U., "Semantic Web Layer Cake Tweak, Explained", OpenLink Software blog (Medium) · Semantic Web course, Université de Paris</div>

<!--
Read the cake bottom-up: name things (IRIs), state facts about them (RDF in some syntax), give the terms shared meaning (ontologies), query, validate and reason, and only then build trusted applications.
Idehen places SHACL among the rules; strictly, SHACL is a constraint (validation) language, which is why the box says "rules & constraints".
-->

---

# Ontology or vocabulary?

<div class="text-xs p-3 rounded bg-[#eef3f9]">
"On the Semantic Web, vocabularies define the concepts and relationships (also referred to as 'terms') used to describe and represent an area of concern. […] There is no clear division between what is referred to as 'vocabularies' and 'ontologies'. The trend is to use the word 'ontology' for more complex, and possibly quite formal collection of terms, whereas 'vocabulary' is used when such strict formalism is not necessarily used or only in a very loose sense."
<span class="opacity-70">— W3C, Semantic Web standards, "Vocabularies" (archived page)</span>
</div>

<IllusSpectrum class="mt-3" />

<div class="grid grid-cols-5 gap-6 mt-1">
<div class="col-span-3 text-sm">

"Ontology" signals constraints such as **necessary and/or sufficient conditions** for class membership:

```turtle
ex:ConfirmedMalariaCase owl:equivalentClass [
  owl:intersectionOf ( ex:MalariaCase
    [ a owl:Restriction ;
      owl:onProperty ex:hasTestResult ;
      owl:someValuesFrom ex:PositiveParasitologicalTest ] ) ] .
```
</div>
<div class="col-span-2 text-xs italic opacity-80 pt-1">
The same W3C page chose health care as its example: "Medical professionals use them to represent knowledge about symptoms, diseases, and treatments. Pharmaceutical companies use them to represent information about drugs, dosages, and allergies."
</div>
</div>

<div class="cite">Spectrum after Lassila O., McGuinness D.L. (2001) The Role of Frame-Based Representation on the Semantic Web, Stanford KSL-01-02; health examples (in italics) added</div>

<!--
Vocabulary versus ontology is a continuum, not a boundary. A SKOS list of indicators is a vocabulary; the OWL definition on the left, which lets a reasoner classify a case as confirmed, is ontology territory.
-->

---

# Ontologies at work, and knowledge graphs

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

**An ontology serves to** (after W3C)

- **normalise** the terms of a domain: give each an identifier (URI), a label and a meaning
- **type** the terms to define a documented, reusable schema: classes, properties…
- **integrate** data from many sources
- **organise** domain knowledge: publish resources and their descriptive metadata on the Web (Linked Data)
- produce **inferences**

<div class="mt-4 p-3 rounded bg-[#eef3f9]">The ontology gives the meaning; the graph holds the facts; the Linked Data principles connect graphs to each other.</div>

</div>
<div>

**A knowledge graph** is the set of facts described with an ontology and published on the Web.

<IllusKgLayers class="my-2" />

<div class="p-2 rounded bg-[#eef3f9] text-xs">
A broader, widely cited definition: "a graph of data intended to accumulate and convey knowledge of the real world, whose nodes represent entities of interest and whose edges represent relations between these entities."
<span class="opacity-70">— Hogan et al., ACM Computing Surveys, 2021</span>
</div>
</div>
</div>

<div class="cite">Hogan A. et al. (2021) Knowledge Graphs. ACM Computing Surveys 54(4):71, doi:10.1145/3447772</div>

<!--
The course definition is deliberately Web-centred. Hogan et al. accept graphs that are not on the Web and not in RDF (property graphs, for example); the Semantic Web flavour adds global identifiers, formal semantics and links.
The Semantic Web course exercise asked students to pick a definition of a knowledge graph from a list; the Hogan definition is a safe pick today.
-->

---

# Interlinking: many URIs for one thing

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

**Several URIs for the same thing?** Unavoidable in an open world: independent actors mint URIs on their own.

**Good or bad?** Multiplying identifiers needlessly is not a good idea. But several URIs built on the same code are fine: they offer different viewpoints on the same object.

**Several URIs denote the same thing?** Declare it afterwards in RDF: `owl:sameAs`.

**Beware of identity abuse.** Two URIs may identify *roughly* the same thing while their descriptions are inconsistent in detail. `owl:sameAs` merges **everything** said about both.

</div>
<div>

```turtle
# Same individual, two encyclopaedic graphs
wd:Q12156  owl:sameAs  dbr:Malaria .

# Concept-to-concept mappings between terminologies
wd:Q12156  skos:exactMatch  mesh:D008288 ,
                            obo:DOID_12365 .
```

<div class="mt-2 p-3 rounded bg-[#eef3f9] text-xs">For terminologies, prefer SKOS mapping properties (<code>exactMatch</code>, <code>closeMatch</code>, <code>broadMatch</code>) and publish mapping sets with their justification (SSSOM), as in the hands-on session.</div>

<div class="mt-3 p-3 rounded bg-[#fff3cd] text-xs"><b>Exercise (from the course):</b> find the URI of malaria in Wikipedia, Wikidata, DBpedia and MeSH. What do you notice?</div>
</div>
</div>

<!--
Exercise answer: four different URIs. Wikipedia and DBpedia use the name and change with language (fr: Paludisme); Wikidata and MeSH are opaque codes. Wikidata itself stores the MeSH and DOID links as external identifiers (P486, P699) rather than owl:sameAs.
In health, owl:sameAs between "malaria" in one code system and "malaria" in another is risky: their scopes differ (for instance, whether congenital malaria is included).
-->

---

# The Linked Open Data cloud

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

**A map of datasets published as Linked Data**, maintained since May 2007 at [lod-cloud.net](https://lod-cloud.net/)

| Release | Datasets | Links |
|---|---|---|
| May 2007 | 12 | – |
| May 2020 | 1,260 | 16,187 |
| 23 Nov 2026 | **1,678** | **17,943** |

**Life sciences** is now the largest domain: 381 datasets, including UniProt, Bio2RDF and Wikidata's neighbours. Life-science datasets entered the cloud in 2009.

</div>
<div>

**To enter the cloud, a dataset must**

- use resolvable `http(s)` URIs that return RDF (with or without content negotiation)
- contain **at least 1,000 triples**
- have **at least 50 RDF links** to a dataset already in the cloud
- be accessible as a whole: by **RDF crawling**, an **RDF dump** or a **SPARQL endpoint**

<div class="mt-4 text-xs">
<b>Watch:</b> Europeana, "Linked Open Data – What is it?" (<a href="https://vimeo.com/36752317">English</a>, <a href="https://vimeo.com/49231111">French</a>) · Kate Ray, "Web 3.0" documentary (<a href="https://vimeo.com/11529540">vimeo.com/11529540</a>)
</div>
</div>
</div>

<div class="cite">lod-cloud.net, catalogue release clouds-2026-11-23 (counted from lod-data.json) · May 2020 figures as reported in the Semantic Web course · Criteria: lod-cloud.net, "Contributing to the diagram"</div>

<!--
The criteria are the Linked Data principles turned into a checklist. The 2007 diagram had 12 datasets around DBpedia; today's catalogue has 1,678, a fifth of them in the life sciences.
-->

---

# 5-star open data

| Stars | Rule | Malaria surveillance example |
|---|---|---|
| ★ | Make your data available on the Web, in any format, under an **open licence** | the monthly bulletin as a PDF |
| ★★ | Make it available as **structured data** | an Excel table of cases per district |
| ★★★ | Use a **non-proprietary format** | the same table as CSV |
| ★★★★ | Use **URIs to denote things**, so that people can point at your data | RDF in which each district, month and indicator has an IRI |
| ★★★★★ | **Link** your data to other data to provide context | districts linked to Wikidata or GeoNames; malaria to ICD-11 and MeSH |

<div class="mt-4 p-3 rounded bg-[#fff3cd] text-sm">Only <b>aggregated</b> surveillance data can be open. Patient-level data must not be published: it can still be <b>FAIR</b> (next slide).</div>

<div class="cite">After Tim Berners-Lee's 5-star scheme, 5stardata.info</div>

<!--
Stars four and five are the Linked Data principles again. Most health ministries publish at one or two stars; even three stars (CSV with a data dictionary) is a big step.
-->

---

# FAIR data

| | Principles (Wilkinson et al., 2016) | In health |
|---|---|---|
| **F**indable | persistent identifiers · rich metadata · metadata include the data's identifier · indexed in a searchable resource | dataset DOIs; entries in a data catalogue (DCAT) |
| **A**ccessible | retrievable by identifier with a standard, open, free protocol · **authentication and authorisation where necessary** · metadata stay available even when the data are not | patient data behind access control; metadata public |
| **I**nteroperable | a formal, shared knowledge-representation language · vocabularies that are themselves FAIR · qualified references to other (meta)data | RDF/OWL; ICD-11, LOINC, SNOMED CT; typed links |
| **R**eusable | many accurate attributes · a clear usage licence · detailed provenance · domain community standards | licence; PROV-O provenance; HL7 FHIR, OMOP |

<div class="mt-4 p-3 rounded bg-[#eef3f9] text-sm"><b>FAIR ≠ open.</b> Principle A1.2 allows authentication and authorisation, so health data can be FAIR without being open. I2 asks for FAIR vocabularies: <i>where do we find FAIR ontologies?</i> (end of Part 4).</div>

<div class="cite">Wilkinson M.D. et al. (2016) Sci Data 3:160018, doi:10.1038/sdata.2016.18 · tile labels from "FAIR in a nutshell", ARDC 2018, CC BY 4.0</div>

<!--
The original slide showed the ARDC "FAIR in a nutshell" tiles; the table keeps their labels.
FAIR is about machine-actionability, not openness. That is why FAIR is the right target for health data.
-->

---
layout: section
---

<div class="sec-icon"><ph-wrench /></div>

# Part 4 · Ontology engineering

Methods, patterns and places to reuse from

<!--
Back to the INRAE course: how do we build an ontology that is formal, explicit and shared? With a method.
-->

---

# The NeOn methodology: a set of scenarios

<div class="text-xs mb-2">Every scenario feeds the same core: <b>specification &amp; scheduling → conceptualisation → formalisation → implementation</b>. Scenarios can be combined.</div>

| # | Scenario | Health example |
|---|---|---|
| 1 | From specification to implementation, without reuse | a new ontology for a community-health-worker visit app |
| 2 | Reuse and re-engineer **non-ontological** resources: glossaries, thesauri, classification schemes, spreadsheets | turn a national essential-medicines list into SKOS |
| 3 | Reuse ontological resources | import SOSA, or terms from the Disease Ontology |
| 4 | Reuse and re-engineer ontological resources | adapt an existing module to local clinical practice |
| 5 | Reuse and merge ontological resources (align, merge) | align local diagnosis codes with ICD-11 |
| 6 | Reuse, merge and re-engineer ontological resources | merge two hospitals' code systems, then restructure |
| 7 | Reuse **ontology design patterns** | the SOSA Observation pattern for vital signs |
| 8 | Restructure: prune, extend, specialise, modularise | prune a large ontology down to a malaria module |
| 9 | Localise ontological resources | add French, Hausa or Swahili labels |

<div class="cite">Suárez-Figueroa M.C., Gómez-Pérez A., Fernández-López M. (2012) The NeOn Methodology for Ontology Engineering. In: Ontology Engineering in a Networked World, Springer, doi:10.1007/978-3-642-24794-1_2</div>

<!--
NeOn is not one process but a set of methods, one per scenario. The original figure drew the nine scenarios as arrows from knowledge resources into the core pipeline; the table gives each a health example.
Scenario 9 matters in Africa: labels in local languages are often the first thing users ask for.
-->

---

# Combining NeOn scenarios 7 and 2

<style>
.lane { border: 2px solid #8bb174; border-radius: 0.4rem; padding: 0.45rem; margin-bottom: 0.5rem; }
.lane-title { font-size: 0.65rem; font-weight: 700; color: #4d7a33; margin-bottom: 0.25rem; }
.steps { display: flex; align-items: center; gap: 0.25rem; flex-wrap: nowrap; }
.step { flex: 1; font-size: 0.6rem; line-height: 1.15; border: 1.5px solid #1d4f8a; border-radius: 0.3rem; padding: 0.25rem; text-align: center; background: white; }
.step.add { border-style: dashed; }
.step.dec { border-color: #4a78ad; background: #eef3f9; border-radius: 1rem; }
.arr { font-size: 0.8rem; color: #1d4f8a; }
</style>

<div class="lane"><div class="lane-title">Scenario 7 · reuse ontology design patterns</div>
<div class="steps">
<div class="step">1 · Initiate the project, define its scope</div><span class="arr">→</span>
<div class="step">2 · Identify pattern catalogues</div><span class="arr">→</span>
<div class="step">3 · Specify needs by collecting stories</div><span class="arr">→</span>
<div class="step dec">Select a story</div><span class="arr">→</span>
<div class="step">4 · Enrich the requirements</div><span class="arr">→</span>
<div class="step dec">Select competency questions</div><span class="arr">→</span>
<div class="step">5 · Select patterns</div><span class="arr">→</span>
<div class="step">6 · Import and merge patterns</div><span class="arr">⇣</span>
</div></div>

<div class="lane"><div class="lane-title">Scenario 2 · reuse non-ontological resources (runs between steps 6 and 7 of scenario 7)</div>
<div class="steps">
<div class="step">1 · Search for sources</div><span class="arr">→</span>
<div class="step">2 · Evaluate candidate sources</div><span class="arr">→</span>
<div class="step add">3 · Select the most suitable sources</div><span class="arr">→</span>
<div class="step add">4 · Specify the source transformation</div><span class="arr">→</span>
<div class="step">5 · Transform the sources</div><span class="arr">→</span>
<div class="step add">6 · Merge and integrate the sources</div><span class="arr">→</span>
<div class="step">7 · Test the knowledge base</div><span class="arr">→</span>
<div class="step">8 · Publish the knowledge base</div><span class="arr">↺</span>
</div></div>

<div class="grid grid-cols-3 gap-4 text-xs mt-2">
<div class="col-span-2"><b>Pipeline:</b> sources → source analysis → transform each source into a source knowledge base → merge the source knowledge bases → final knowledge base. Dashed steps were added by Amarger; ↺ returns to "select a story".</div>
<div class="p-2 rounded bg-[#eef3f9]"><b>In health:</b> build a malaria knowledge base from WHO treatment tables, the national medicines list and ICD-11.</div>
</div>

<div class="cite">Amarger F. (2015) Vers un système intelligent de capitalisation de connaissances pour l'agriculture durable : construction d'ontologies agricoles par transformation de sources existantes. PhD thesis, Université Toulouse 2</div>

<!--
Amarger's thesis built agricultural ontologies (for example the AgronomicTaxon pattern) by combining pattern reuse with the transformation of existing sources. Steps 7 and 8 of scenario 7 (test, publish) close the loop after the sources have been merged.
The same recipe works for health: most "ontologies" a ministry needs already exist as spreadsheets and PDFs.
-->

---

# Linked Open Terms (LOT)

<style>
.lot { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.6rem 0.9rem; text-align: center; font-size: 0.72rem; }
.lot .actor { border: 1.5px dashed #6b7a8f; border-radius: 0.3rem; padding: 0.3rem; }
.lot .act { background: #1d4f8a; color: white; font-weight: 700; border-radius: 0.3rem; padding: 0.55rem 0.3rem; }
.lot .out { border: 1.5px solid #1d4f8a; border-radius: 0.3rem; padding: 0.4rem 0.3rem; }
.lot .tools { font-size: 0.62rem; opacity: 0.85; }
</style>

<div class="lot mt-3">
  <div class="actor">ontology developers · users · domain experts</div>
  <div class="actor">ontology developers</div>
  <div class="actor">ontology developers</div>
  <div class="actor">ontology developers · users · domain experts</div>
  <div class="act">1 · Ontological requirements specification</div>
  <div class="act">2 · Ontology implementation</div>
  <div class="act">3 · Ontology publication</div>
  <div class="act">4 · Ontology maintenance</div>
  <div class="out">Competency questions (requirements document)</div>
  <div class="out">The ontology, with tests</div>
  <div class="out">The online ontology and its documentation</div>
  <div class="out">An issue tracker</div>
  <div class="tools">e.g. a CQ table agreed with clinicians</div>
  <div class="tools">e.g. Protégé or Chowlk diagrams; OOPS! pitfall scan; Themis tests</div>
  <div class="tools">e.g. Widoco documentation; permanent IRIs (w3id.org); content negotiation</div>
  <div class="tools">e.g. GitHub issues; new requirements feed step 1</div>
</div>

<div class="mt-5 text-sm">A lightweight, industry-oriented method from the Ontology Engineering Group (UPM): four activities in a loop, each with a tangible output. Maintenance feeds new requirements back into step 1.</div>

<div class="cite">Espinoza-Arias P., Poveda-Villalón M., Corcho O. (2020) Using LOT methodology to develop a noise pollution ontology: a Spanish use case. J Ambient Intell Human Comput 11:4557–4568, doi:10.1007/s12652-019-01561-2 · lot.linkeddata.es</div>

<!--
Redrawn from the LOT figure: actors on top, activities in the middle, outputs below. The tool row is an addition (examples, not a prescription); most of them come from the same group at UPM.
-->

---

# SAMOD: a simplified agile methodology

<style>
.flow { display: flex; align-items: stretch; gap: 0.35rem; }
.flow .box { flex: 1; border: 1.5px solid #1d4f8a; border-radius: 0.35rem; padding: 0.45rem 0.35rem; font-size: 0.7rem; line-height: 1.2; text-align: center; background: white; display: flex; align-items: center; justify-content: center; }
.flow .box.main { background: #1d4f8a; color: white; font-weight: 600; }
.flow .box.round { border-radius: 1.2rem; background: #eef3f9; }
.flow .gate { display: flex; flex-direction: column; justify-content: center; align-items: center; font-size: 0.6rem; color: #2e7d32; min-width: 3.4rem; text-align: center; }
.flow .gate b { font-size: 0.95rem; color: #1d4f8a; }
</style>

<div class="flow mt-2">
  <div class="box round">New motivating scenario</div>
  <div class="gate"><b>→</b></div>
  <div class="box main"><span>1 · Collect requirements and develop a <i>modelet</i>, with its test case</span></div>
  <div class="gate"><b>→</b>model, data, query tests ✓</div>
  <div class="box main">2 · Merge the modelet into the current model</div>
  <div class="gate"><b>→</b>tests ✓</div>
  <div class="box main">3 · Refactor the current model, reusing existing knowledge</div>
  <div class="gate"><b>→</b>tests ✓</div>
  <div class="box round">Another scenario?<br/>yes ↺ step 1 · no → end</div>
</div>
<div class="text-xs mt-2 text-center text-[#a12a2a]">✗ A failed test sends you back to the previous milestone. In the first iteration, the modelet simply becomes the current model.</div>

<div class="grid grid-cols-3 gap-5 mt-4 text-xs">
<div>

**A test case** bundles a motivating scenario, informal competency questions, a glossary of terms, a TBox, an ABox exemplar and SPARQL queries.
</div>
<div>

**Three tests** at each milestone:
- **model test**: the ontology is consistent and well formed
- **data test**: the exemplar data are accepted
- **query test**: the SPARQL queries answer the competency questions
</div>
<div>

**Who:** ontology engineers collect information with domain experts and formalise it.

**In health:** one modelet per scenario, e.g. "a community health worker records a malaria rapid test".
</div>
</div>

<div class="cite">Peroni S. (2017) A Simplified Agile Methodology for Ontology Development. OWLED/ORE 2016, LNCS 10161, Springer, doi:10.1007/978-3-319-54627-8_5 · essepuntato.it/samod</div>

<!--
Ontology engineers work with domain experts, build one small model (a modelet) per scenario, merge it, then refactor, with tests at every milestone. The first modelet simply becomes the current model.
-->

---

# ACIMOV: SAMOD for modular ontologies

<style>
.ac { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.45rem; font-size: 0.66rem; line-height: 1.2; text-align: center; }
.ac div { border: 1.5px solid #1d4f8a; border-radius: 0.35rem; padding: 0.35rem; background: white; }
.ac .all { background: #1d4f8a; color: white; font-weight: 600; }
.ac .ext { border-style: dashed; }
.ac .note { border: none; background: none; color: #1d4f8a; font-size: 0.62rem; text-align: left; }
</style>

<div class="ac mt-2">
  <div class="ext">1a · DE + PO: collect use-case requirements</div>
  <div class="ext">1b · OE: identify reference ontologies</div>
  <div class="all" style="grid-column: span 2">2 · Review meeting (all): prioritise requirements · validate reference ontologies · build a shared understanding · validate ontology artefacts</div>
  <div class="note">→ end, when no use case is left<br/>⇢ back to 1a to extend the use cases</div>
  <div>3 · OE: select relevant modules from reference ontologies</div>
  <div>4 · OE: manage the modelet backlog (asynchronous)</div>
  <div>5 · Modelet development meeting (OE): plan the backlog, validate modelets</div>
  <div>6 · OE: develop and test modelets, in parallel</div>
  <div>7 · OE: integrate modelets and release ontology artefacts</div>
</div>
<div class="text-xs mt-2 text-center"><b>Main cycle</b> 2 → 3 → 4 → 5 → 6 → 7 → 2 · <b>backlog cycle</b> 6 and 7 → 4 · <b>use-case extension</b> 2 ⇢ 1a (dashed)</div>

<div class="grid grid-cols-3 gap-5 mt-4 text-xs">
<div>

**ACIMOV extends SAMOD** to stay **aligned with chosen reference ontologies**, plan **modules** by their dependencies and specialise them per domain, and work with **git and continuous integration** (agile and DevOps practice).
</div>
<div>

**Roles:** DE domain expert · PO product owner · OE ontology engineer.

Developed in the COSWOT project (smart agriculture).
</div>
<div>

**In health:** the reference ontologies could be SOSA/SSN, FHIR RDF and BFO-based OBO ontologies; each module (observations, facilities, medicines) gets its own backlog.
</div>
</div>

<div class="cite">Hannou F.-Z., Charpenay V., Lefrançois M., Roussey C., Zimmermann A., Gandon F. (2023) The ACIMOV Methodology: Agile and Continuous Integration for Modular Ontologies and Vocabularies. 2nd Workshop on Modular Knowledge, JOWO 2023, CEUR-WS Vol-3637, paper 25 · acimov.gitlab.io</div>

<!--
ACIMOV keeps SAMOD's modelets and tests but adds what large projects need: reference ontologies, modules, a backlog, and CI on git so that every change is tested and released.
-->

---

# Ontology design patterns (ODPs)

<div class="grid grid-cols-2 gap-6 text-sm">
<div>

**A design pattern is a small model that solves a precise, recurring modelling problem.**

ODPs appear:
- in **foundational** ontologies such as BFO or DOLCE
- in **core domain** ontologies such as the Semantic Sensor Network ontology (SSN/SOSA)

A dedicated site, [ontologydesignpatterns.org](http://ontologydesignpatterns.org/), and an associated workshop series.

They go by different names and shapes:
- the **AgronomicTaxon** module in Amarger's thesis
- the **modelet** in SAMOD and ACIMOV

</div>
<div>

**The SOSA Observation pattern** <span class="text-xs opacity-70">(terms in the <code>sosa:</code> namespace; example in italics)</span>

<IllusSosa class="mt-2" />

<div class="text-xs mt-2">One pattern, many uses: a thermometer measuring a patient's body temperature, or a rain gauge measuring a district's daily rainfall (next slide).</div>
</div>
</div>

<div class="cite">W3C &amp; OGC (2017) Semantic Sensor Network Ontology, w3.org/TR/vocab-ssn/ · ontologydesignpatterns.org</div>

<!--
Reusing a pattern is NeOn scenario 7. SOSA is small, standard and used across domains, which makes it the obvious pattern for any measurement: vital signs, lab results, environmental sensors.
-->

---

# Where to find FAIR ontologies?

<div class="grid grid-cols-3 gap-5 text-sm">
<div>

**<ph-seal-check class="col-ic" /> Standards bodies**
- **W3C** [w3.org](https://www.w3.org/): RDF, OWL, SKOS, SHACL, SOSA/SSN, PROV-O, DCAT
- **ETSI** [etsi.org](https://www.etsi.org/): SAREF
- **OGC**: GeoSPARQL
- *Health:* **HL7** FHIR RDF [hl7.org/fhir/rdf.html](https://hl7.org/fhir/rdf.html); **WHO** ICD-11 API [icd.who.int](https://icd.who.int/icdapi); SNOMED International (licence required)

</div>
<div>

**<ph-magnifying-glass class="col-ic" /> Repositories and look-up services**
- **LOV**, Linked Open Vocabularies [lov.linkeddata.es](https://lov.linkeddata.es/dataset/lov/vocabs): general Web vocabularies
- **EMBL-EBI OLS** [ebi.ac.uk/ols4](https://www.ebi.ac.uk/ols4/): biomedical
- **BioPortal** [bioportal.bioontology.org](https://bioportal.bioontology.org/): biomedical
- **AgroPortal** [agroportal.lirmm.fr](https://agroportal.lirmm.fr/): agriculture, environment, INRAE
- **FAIRsharing** [fairsharing.org](https://fairsharing.org/): registry of standards

</div>
<div>

**<ph-users-three class="col-ic" /> Communities of practice**
- **OBO Foundry** [obofoundry.org](https://obofoundry.org/): shared principles for biomedical ontologies
- **Crop Ontology** [cropontology.org](https://cropontology.org/)
- **Basic Formal Ontology** [basic-formal-ontology.org](https://basic-formal-ontology.org/)

<div class="mt-4 p-2 rounded bg-[#eef3f9] text-xs">Search before you model: reuse is scenarios 3 to 7 of NeOn, step 1b of ACIMOV and FAIR principle I2.</div>
</div>
</div>

<div class="cite">Links checked on 2 December 2026. Since the 2023 course, OLS moved to /ols4/ and AgroPortal to https://agroportal.lirmm.fr/.</div>

<!--
The original list was W3C, ETSI, LOV, OLS, AgroPortal, Crop Ontology and BFO. Health additions: HL7, WHO, BioPortal, OBO Foundry and FAIRsharing.
-->

---

# Next: sensor data on the Web of Linked Data

<div class="grid grid-cols-2 gap-6">
<div>

```turtle
@prefix sosa: <http://www.w3.org/ns/sosa/> .
@prefix qudt: <http://qudt.org/schema/qudt/> .
@prefix unit: <http://qudt.org/vocab/unit/> .
@prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .
@prefix ex:   <https://example.org/health#> .

ex:obs-ws12-2026-11-30 a sosa:Observation ;
  sosa:madeBySensor         ex:raingauge-ws12 ;
  sosa:observedProperty     ex:dailyRainfall ;
  sosa:hasFeatureOfInterest ex:district-garoua ;
  sosa:hasResult [ a qudt:QuantityValue ;
      qudt:numericValue 12.4 ;
      qudt:unit unit:MilliM ] ;
  sosa:resultTime "2026-11-30T23:59:00Z"^^xsd:dateTime .
```
</div>
<div class="text-sm">

Rainfall and temperature drive malaria transmission, and environmental observations **can be open**. As 5-star Linked Data, they can be joined with aggregated case counts for early warning.

The same pattern describes a patient's vital signs, but those stay in **access-controlled**, FAIR graphs.

**Coming up**
- Part 2 of the original course: sensor data on the Linked Data Web, then the COSWOT and D2KAB projects
- In this repository: the <a href="../hands-on/index.html">hands-on session</a>, with RDF, SHACL and SPARQL on medical examples and open endpoints

</div>
</div>

<!--
The original course's next section published agricultural sensor data on the LOD. The health equivalent is environmental data for malaria early warning.
Note the named observation IRI (no blank node) and the QUDT unit: the lessons of Part 2 applied.
-->

---

# Key takeaways

<div class="text-sm">

1. **Knowledge is information formalised so that machines can infer.** An ontology is a formal, explicit specification of a shared conceptualisation.
2. **The Web of Data names things with HTTP URIs**, describes them in RDF and links them. Content negotiation separates the thing from its descriptions.
3. **RDF and OWL reason in an open world.** Missing data is not negative data; use SHACL when an application needs closed-world checks.
4. **Name and link**: avoid blank nodes for anything others must cite; use `owl:sameAs` sparingly and SKOS mappings for terminologies.
5. **Reuse before you build**: LOV, OLS, BioPortal, OBO Foundry, and patterns such as SOSA.
6. **Choose a method that fits the team**: NeOn scenarios for reuse, LOT for a light lifecycle, SAMOD and ACIMOV for agile, test-driven, modular work.
7. **FAIR ≠ open**: health data can be FAIR behind access control.

</div>

<div class="mt-5 grid grid-cols-2 gap-4 text-center">
<a class="p-3 rounded bg-[#1d4f8a] !text-white !border-0" href="../quiz/">Test yourself: 20-question quiz →</a>
<a class="p-3 rounded bg-[#eef3f9] !border-0" href="../hands-on/index.html">Practise: hands-on session →</a>
</div>

<!--
Seven takeaways, one per major idea. Then the quiz (about 15 minutes, answers explained with links back to the slides) and the hands-on session.
-->

---

# References

<div class="refs">

#### Sources of this deck
<p>Roussey C., Bernard S., Atemezing G. Introduction à la formalisation des connaissances sous forme d'ontologies. INRAE course, November 2023 (slides 1–20).</p>
<p>Atemezing G. Introduction au Web sémantique. Master 2 course, Université de Paris, 2021–2022.</p>

#### Foundations
<p>Gruber T.R. (1993) A translation approach to portable ontology specifications. Knowledge Acquisition 5(2):199–220. doi:10.1006/knac.1993.1008</p>
<p>Studer R., Benjamins V.R., Fensel D. (1998) Knowledge engineering: principles and methods. Data &amp; Knowledge Engineering 25(1–2):161–197. doi:10.1016/S0169-023X(97)00056-6</p>
<p>Berners-Lee T., Hendler J., Lassila O. (2001) The Semantic Web. Scientific American 284(5):34–43. doi:10.1038/scientificamerican0501-34</p>
<p>Berners-Lee T. (1998) Cool URIs don't change. w3.org/Provider/Style/URI</p>
<p>Berners-Lee T. (2006) Linked Data. w3.org/DesignIssues/LinkedData.html</p>
<p>Sauermann L., Cyganiak R. (2008) Cool URIs for the Semantic Web. W3C IG Note. w3.org/TR/cooluris/</p>
<p>Singhal A. (2012) Introducing the Knowledge Graph: things, not strings. Google blog.</p>
<p>Auer S. et al. (2007) DBpedia: a nucleus for a Web of open data. ISWC 2007.</p>
<p>W3C (2014) RDF 1.1 Concepts and Abstract Syntax; Turtle. W3C (2020) JSON-LD 1.1.</p>
<p>Hogan A. et al. (2021) Knowledge Graphs. ACM Computing Surveys 54(4):71. doi:10.1145/3447772</p>
<p>Lassila O., McGuinness D.L. (2001) The Role of Frame-Based Representation on the Semantic Web. Stanford KSL-01-02.</p>
<p>W3C. Semantic Web standards: Vocabularies (archived page).</p>
<p>Idehen K.U. Semantic Web Layer Cake Tweak, Explained. OpenLink Software blog.</p>
<p>Libkin L. (2018) Semantic Web data / RDF / SPARQL. Lecture slides, Beijing.</p>

#### Linked and FAIR data
<p>lod-cloud.net, release clouds-2026-11-23; contribution criteria.</p>
<p>Berners-Lee T. 5-star open data. 5stardata.info</p>
<p>Wilkinson M.D. et al. (2016) The FAIR Guiding Principles. Sci Data 3:160018. doi:10.1038/sdata.2016.18</p>
<p>ARDC (2018) FAIR in a nutshell. CC BY 4.0.</p>

#### Methods and patterns
<p>Suárez-Figueroa M.C., Gómez-Pérez A., Fernández-López M. (2012) The NeOn Methodology for Ontology Engineering. Springer. doi:10.1007/978-3-642-24794-1_2</p>
<p>Amarger F. (2015) Construction d'ontologies agricoles par transformation de sources existantes. PhD thesis, Université Toulouse 2.</p>
<p>Espinoza-Arias P., Poveda-Villalón M., Corcho O. (2020) Using LOT methodology… J Ambient Intell Human Comput 11:4557–4568. doi:10.1007/s12652-019-01561-2</p>
<p>Peroni S. (2017) A Simplified Agile Methodology for Ontology Development. LNCS 10161. doi:10.1007/978-3-319-54627-8_5</p>
<p>Hannou F.-Z. et al. (2023) The ACIMOV Methodology. MK 2023, JOWO, CEUR-WS Vol-3637, paper 25.</p>
<p>W3C &amp; OGC (2017) Semantic Sensor Network Ontology. w3.org/TR/vocab-ssn/</p>

#### Illustrations
<p>Drawn for this deck; icons from Phosphor Icons (MIT licence), phosphoricons.com.</p>

</div>

<!--
All URLs and DOIs were checked on 2 December 2026, except the Medium post (blocked to automated checks) and the Datalift deliverable (its host, gforge.inria.fr, has closed).
-->
