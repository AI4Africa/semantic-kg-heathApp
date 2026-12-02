# 02 · Why Linked Data matters in eHealth

**Time:** about 20 minutes. **Goal.** See the real problem that Linked Data helps with, where it fits, and where it does not.

All facts below come from the project report, [Healthcare semantic interoperability and KGs](../reports/Healthcare%20semantic%20interoperability%20and%20KGs.md) (state as of October 2026). Each claim names the report section in *italics*. We did not add figures of our own. The report marks some claims as "not re-verified" or "conflict"; check the report before you quote a number in public.

---

## 1. The problem: one idea, many codes

Take one clinical idea: *malaria caused by* Plasmodium falciparum. Different systems write it in different ways.

| System | What it holds | How it writes "falciparum malaria" |
|---|---|---|
| A clinic's own dictionary | Local or interface terminology | A local code, e.g. `MAL-F` (invented in our examples) |
| CIEL (in OpenMRS) | Multilingual interface terminology, default OpenMRS concept source | A CIEL concept ID |
| ICD-10 | WHO classification, still the working classification for reporting | A code in the malaria range `B50`-`B54` (we verified only `B50.0`, cerebral malaria) |
| ICD-11 | WHO classification in force since January 2022 | `1F40` in the MMS linearization |
| SNOMED CT | Clinical terminology with a formal model | A numeric concept ID (licensed) |
| MeSH | NLM subject headings, used for literature | `D016778` |

*Report: "Terminologies split the world into licensed and unlicensed reasoning" and "Terminology adoption: ICD-10 for reporting, CIEL at the point of care, SNOMED arriving".*

The codes for ICD-11 and MeSH above are the ones in [`03-medical-examples/terminology-mappings.ttl`](03-medical-examples/terminology-mappings.ttl). We left out the CIEL and SNOMED CT codes for malaria because we could not verify them (see that folder's README).

### 1.1 Aggregate reports versus patient records

The report describes a semantic architecture with three layers in Africa:

1. **WHO-FIC classifications** (ICD-10, moving to ICD-11) for aggregate and mortality reporting in **DHIS2**. DHIS2 is the dominant health management information system: ministries of health in more than 90 countries, 75 at national scale (April 2025).
2. **CIEL** (and SNOMED CT in South Africa) at the **point of care**, in patient-level systems such as OpenMRS.
3. **Explicit crosswalks** between ICD-10, ICD-11, SNOMED and CIEL, which are needed to connect the two worlds.

*Report: "Africa runs on a global-goods stack that is ready for a semantic layer" and "Terminology adoption…".*

In plain words: a patient record says "falciparum malaria" in a point-of-care code. The monthly DHIS2 report counts "malaria cases" in an aggregate category. Somewhere, someone has to map one to the other, and that mapping usually lives in a spreadsheet or in code. Linked Data asks that the mapping be a **shared, explicit, versioned object**.

## 2. The four layers of interoperability

The report uses the HIMSS (2019) four levels *("Interoperability is a stack, and semantics is the thinnest layer")*:

| Layer | Question | Typical tools | Where Linked Data helps |
|---|---|---|---|
| **Foundational** | Can the systems connect? | HTTP, secure transport | Little. HTTP IRIs reuse the web, but connection is not the main issue. |
| **Structural** | Do both sides use the same data format? | HL7 FHIR, openEHR, OMOP | FHIR has an RDF form. RDF can hold data from several models side by side. |
| **Semantic** | Do both sides mean the same thing? | SNOMED CT, ICD, LOINC | **This is the main contribution**: shared identifiers, explicit mappings, provenance. |
| **Organisational** | Are policy, law and governance aligned? | National acts, EU Health Data Space, data-sharing agreements | None directly. Provenance and FAIR metadata can support audit. |

The report's own conclusion: *"a knowledge graph contributes mainly at the semantic layer."* It cannot replace the plumbing (FHIR, openEHR) or the governance.

## 3. Where Linked Data helps

### 3.1 Global identifiers
An HTTP IRI names a concept once, for everyone. `http://id.nlm.nih.gov/mesh/D016778` means the same thing in every dataset that uses it. Reuse an IRI and you have a free join key. In [part 04](04-practical-sparql/README.md) the MeSH ID connects Wikidata and the MeSH endpoint.

### 3.2 Explicit mappings: SKOS and SSSOM
Mappings are the weak point of health data. The report lists the open problems: mappings are **lossy**, coverage is rarely reported (only 27% of the studies in one systematic review did), and **mapping metadata is poor**. *("The global open problems are lossy mappings, licences and missing evidence")*

- **SKOS** mapping properties say how close two concepts are: `exactMatch`, `closeMatch`, `broadMatch`.
- **SSSOM** (Simple Standard for Sharing Ontological Mappings) adds *why* and *who*: a justification, a confidence, a date, a provider. The report lists SSSOM as an emerging standard used by MONDO and OBO.

See both in [`03-medical-examples/`](03-medical-examples/README.md).

### 3.3 Provenance with PROV-O
Every diagnosis and mapping can say who made it and when. This is cheap to add and hard to add later. The report's reference stack keeps "cross-system mappings kept as SSSOM with provenance in PROV-O". *("Semantic Web technology is in production, but in specific places")* Note: the report calls this "the researchers' synthesis of a 2026 reference stack, not a published blueprint".

### 3.4 Integration without a fixed schema
RDF stores facts as triples. You can add a new property or a new source without redesigning tables. This is why a knowledge graph can sit between FHIR, OMOP and openEHR. The report finds that the three models are complementary, and that the extract-transform-load (ETL) work between them is the dominant cost. *("Information models converge as complementary layers with formal bridges")*

### 3.5 Federated queries and "data visiting"
With `SERVICE`, one query can reach several endpoints (you will do this in part 04). For patient data, the stronger idea is **data visiting**: the data stays where it is, and the algorithm travels to it. VODAN-Africa applies this with local FAIR Data Points. *("FAIR and VODAN-Africa: sovereignty built into the architecture")*

### 3.6 FHIR RDF
The report notes that **FHIR RDF is Normative in the R6 build**, maintained by HL7 and the W3C HCLS group. R4 is the production workhorse today. The serialization changed: `fhir:v` is now the only property that holds a primitive literal, and R4-era SPARQL queries will break and need migration. The ShEx schema `fhir.shex` is the normative validation. *("FHIR R4 runs production while R6 makes RDF normative")* The report could not confirm that R6 had been formally published by October 2026.

### 3.7 Auditability for AI
The report finds that large language models (LLMs) make terminologies and graphs **more** important:

- GPT-4 scored **33.9% exact match** on ICD-10-CM codes and often invented codes that do not exist (Soroush et al., NEJM AI 2024).
- The lesson in the report: **LLMs should select codes, not generate them.** A knowledge graph or terminology provides the list to choose from, and provenance for the answer.
- For stronger models, the value of the graph lies more in **provenance and auditability** than in raw accuracy.

*Report: "LLMs need terminologies and graphs as guardrails, not the other way round".*

## 4. Honest limits

1. **Licensing.** SNOMED CT is licensed. The free Global Patient Set gives concept IDs and terms, but **omits IS-A and attribute relationships**, so a non-member country cannot run subsumption queries without a licence. Our example files hold SNOMED CT *identifiers* only, never SNOMED content. *(Report: "Terminologies split the world…")*
2. **Runtime terminology work does not go through SPARQL.** The report says: *"runtime terminology work happens through FHIR terminology servers, not SPARQL."* Operations such as `$expand`, `$validate-code`, `$lookup`, `$translate` and `$subsumes` are served by FHIR terminology servers (Snowstorm, Ontoserver, OCL, HAPI, Firely). RDF earns its place as the **integration and mapping hub**. *("Semantic Web technology is in production…")*
3. **Mappings are lossy.** A `closeMatch` is not an `exactMatch`. Pre-coordinated SNOMED expressions and ICD-11 clusters do not line up one-to-one. Keep the match type; do not flatten it.
4. **Performance.** Public endpoints are rate-limited and time out on large scans. Open endpoints are for learning and exploration. For production, host your own triple store, or keep RDF for the semantic layer and use FHIR or SQL for runtime queries.
5. **Skills.** The report finds that the barriers in Africa are mainly *governance, sustainability and semantics, not missing software*, and FHIR skills are the main barrier in places such as Uganda. Linked Data adds another skill set to learn. *("African challenges, as the evidence states them" and the national table)*
6. **Data quality of open sources.** In part 04 you will see Wikidata return a malformed ICD-10 value and many empty cells. Check before you rely on any open source.
7. **Evidence is still thin.** The report says the strongest validated use of biomedical knowledge graphs is **drug repurposing**; clinical decision support inside care workflows is still mostly at pilot stage.

<a id="africa"></a>

## 5. Africa

*(Report Part II, "The African context".)*

- **DHIS2.** The dominant HMIS. National instances stayed online in 2025 when many project-funded systems shut down. WHO AFRO embedded an ICD-11-based electronic cause-of-death certification tool in DHIS2. DHIS2 country counts differ by source: 75 at national scale by HISP's April 2025 count; "133 countries" in a secondary summary, which probably counts all uses.
- **OpenMRS.** Point-of-care records. OpenMRS 3 grew from 13 facilities (September 2023) to about 1,400 (November 2024). The OpenMRS project's own figures (80+ countries, 8,100+ facilities) are self-reported.
- **OpenHIE.** The architectural template for national health information exchanges: an interoperability layer (OpenHIM), registries, a shared health record and a terminology service. Kenya, Rwanda, Nigeria and Botswana converge on it. Most national FHIR implementation guides are early drafts.
- **OCL and CIEL.** Open Concept Lab hosts CIEL, a multilingual interface terminology mapped to SNOMED CT and others, used in more than 40 countries and the default OpenMRS concept source. The report calls CIEL-to-SNOMED/ICD/LOINC mappings in OCL "Africa's working terminology bridge". Botswana's HIE terminology service is built on OCL. The report could not confirm whether CIEL's redistribution terms cover non-member low- and middle-income countries. *Note for the session:* when we tested on 2 December 2026, the OCL API refused anonymous requests, so this course does not query CIEL live.
- **SNOMED CT in Africa.** South Africa joined SNOMED International in 2026 and is setting up a National Release Centre and a mapping service. ICD-10 remains the working classification; ICD-11 is at pilot or planning stage in the countries the report names.
- **VODAN-Africa and FAIR Data Points.** FAIR, RDF-based records from outpatient, antenatal and COVID-19 data are kept in local FAIR Data Points and "visited" by algorithms. Reported scale differs by source (88 facilities in 8 countries; 9 countries in a 2021 list). The report could not find the 2025–2026 status of these data points.
- **Sickle Cell Disease Ontology (SCDO).** An African-led, OBO-style ontology linked to SNOMED, ICD and OMIM; the latest BioPortal release is from April 2021, so ask who maintains it.
- **Sovereignty.** After the 2025 funding cuts, systems hosted by outside partners were lost or switched off in some countries. The report calls data sovereignty an engineering requirement.

## 6. Discussion questions

1. In your system, where does a diagnosis get its code? Who maintains the mapping to the report categories?
2. Which of your questions needs a patient-level answer, and which needs only counts? Which data must never leave the site?
3. If you could publish one mapping table openly, which would help your region most?

Next: [03 · Medical examples](03-medical-examples/README.md).
