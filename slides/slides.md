---
theme: seriph
title: Semantic Interoperability & Knowledge Graphs for Healthcare
info: |
  ## Semantic Interoperability & Knowledge Graphs for Healthcare
  State of the art and the African context (30-minute talk).

  Ghislain Atemezing, 2026.
  Content sources: "Healthcare semantic interoperability and KGs" research report (October 2026);
  ARIMA and Episciences journal harvest (research notes, 28 October 2026);
  ORKG and UniProt addendum (2 December 2026).
author: Ghislain Atemezing
keywords: semantic interoperability, knowledge graphs, FHIR, SNOMED CT, Africa, digital health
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

# Semantic Interoperability & Knowledge Graphs for Healthcare

## State of the Art and the African Context

<div class="pt-10 text-lg">
Ghislain Atemezing<br/>
<span class="opacity-70">Semantic Web &amp; ontology engineering · 2026</span>
</div>

<!--
[0:30 | running 0:30 — Intro budget 3 min]
Welcome. 30 minutes: global state of the art, then Africa, then a research and action agenda.
All facts come from an October 2026 research report, plus a harvest of the ARIMA and Episciences journals for the African-venues slides and a December 2026 addendum on ORKG and UniProt. When a figure is contested or comes from a secondary or vendor source, the slide says so (yellow badge).
-->

---

# Why this matters now

<v-clicks>

- The question has moved from *"which standard wins?"* to *"how do we compose them, with mappings we can trace?"*
- **FHIR exchanges, openEHR persists, OMOP analyses**; SNOMED CT, LOINC and ICD-11 supply meaning
- LLMs make terminologies and KGs **more** important: generating codes fails, selecting them works
- Africa already runs a coherent open "global goods" stack
- 2025–2026: funding shock and data-for-aid deals made **sovereignty an engineering requirement**

</v-clicks>

<div class="cite">Report synthesis (Oct 2026). Coding figure: Soroush et al., NEJM AI 2024.</div>

<!--
[1:30 | running 2:00]
Five ideas frame the talk.
1. The field no longer argues about one standard. It composes several, with formal but lossy bridges (FHIR-to-OMOP IG, the SNOMED–LOINC Ontology).
2. Each standard has a layer: FHIR R4 for exchange, openEHR for persistence, OMOP CDM v5.4 for analytics, terminologies for meaning.
3. LLMs: GPT-4 scored 33.9% exact match on ICD-10-CM when generating codes from memory. Tool-based selection does far better. More on that later.
4. Africa: DHIS2, OpenMRS 3, OpenHIE/OpenHIM, OCL/CIEL.
5. The USAID shutdown and the bilateral compacts made data sovereignty a concrete operational problem.
-->

---

# Agenda

<div class="grid grid-cols-3 gap-6 pt-6">
<div>

### Part I · Global
- Interoperability layers
- Standards & terminologies
- Data models
- Semantic Web in production
- Policy (EHDS, TEFCA)
- Biomedical KGs
- Scholarly & protein KGs
- LLM + KG

</div>
<div>

### Part II · Africa
- Continental policy
- Open-source stack & OpenHIE
- Country snapshot
- SMART Guidelines, terminologies
- Data sovereignty
- African research
- ARIMA & Episciences venues
- Challenges

</div>
<div>

### Closing
- Take-home messages
- Research & action agenda
- References · Q&A

</div>
</div>

<div class="pt-8 text-sm opacity-70">
<span class="warn">⚠ figures vary</span> = sources conflict · <span class="warn">secondary / vendor / unverified</span> = not from a primary source · † = not re-verified against the primary paper
</div>

<!--
[1:00 | running 3:00 — end of Intro]
Time split: Part I about 12 minutes, Part II about 11, closing about 4.
Explain the badge legend once: yellow means conflicting, secondary or vendor figures. A dagger means a background figure that was not re-checked against the primary source.
-->

---
layout: section
---

# Part I
## The global state of the art

<!--
[transition, no time | Part I budget 12 min, target running time 15:00 at the end]
-->

---

# Interoperability is a stack; semantics is thin

<div class="gap-6 items-center" style="display:grid;grid-template-columns:3fr 2fr">
<div>

```mermaid {scale: 0.55}
flowchart TB
  O["<b>Organizational</b><br/>governance · law · policy<br/>EHDS · TEFCA · national acts"]
  S["<b>Semantic</b><br/>shared meaning<br/>SNOMED CT · LOINC · ICD-11 · mappings"]
  St["<b>Structural</b><br/>syntax<br/>FHIR · openEHR · OMOP"]
  F["<b>Foundational</b><br/>connectivity"]
  O --- S --- St --- F
  KG(["Knowledge graph<br/>mappings · provenance · validation"]) -.-> S
  classDef sem fill:#e7f0fb,stroke:#1d4f8a,stroke-width:2px;
  classDef kg fill:#fff3cd,stroke:#b38b00;
  class S sem;
  class KG kg;
```

</div>
<div>

- HIMSS (2019): four levels
- EU ReEIF (2015): six layers; semantics sits in the "information" layer †
- A KG works **mainly at the semantic layer**
- It cannot replace FHIR/openEHR plumbing or governance

</div>
</div>

<div class="cite">HIMSS 2019 (via TechTarget, Healthcare IT News); eHealth Network ReEIF 2015 †; ISO 13606 †.</div>

<!--
[1:00 | running 4:00]
HIMSS levels: foundational, structural, semantic, organizational.
ISO/HL7 definition of semantic interoperability: the receiver can process data automatically, with the meaning the sender intended.
Main point: a knowledge graph aligns code systems, information models and mappings. That is semantic-layer work. It does not replace the structural layer or the governance layer. Keep this framing in mind for the rest of the talk.
-->

---

# FHIR: R4 runs production, R6 makes RDF normative

<div class="grid grid-cols-2 gap-6">
<div>

- **R4 (4.0.1)** is the workhorse: US Core, TEFCA, most national IGs
- R5 (2023) saw limited uptake
- R6: ballot4 in Jan 2026 <span class="warn">final publication not confirmed, Oct 2026</span>
- **FHIR RDF is Normative in the R6 build** (R4: Trial Use)
- `fhir.shex` is normative; **no HL7-normative SHACL**
- HL7 warns that FHIR RDF encodes *records*, not facts about the world

</div>
<div>

```turtle
# R6-style FHIR RDF (illustrative)
<Patient/1> a fhir:Patient ;
  fhir:nodeRole fhir:treeRoot ;
  fhir:birthDate [
    fhir:v "1970-01-01"^^xsd:date
  ] .
```

<div class="text-sm pt-2">

**R4-era SPARQL will break**: `fhir:v` is the only literal holder, `fhir:l` replaces `fhir:link`, repeats become ordered RDF lists.

</div>
</div>
</div>

<div class="cite">HL7 FHIR R6 ballot4; build.fhir.org/rdf.html; Infoway forum 2026; Prud'hommeaux et al., JBI 2021 †. R6 release date "late 2026 / early 2027" is a vendor prediction.</div>

<!--
[1:15 | running 5:15]
R6: three draft ballots, then the first full ballot (6.0.0-ballot4) in January 2026. Infoway describes that package as the final normative content. As of October 2026 we could not confirm formal publication; the CI build is "6.0.0-snapshot1". A vendor predicts late 2026 or early 2027, with US Core R6-only from 2028 or later. Present that as a vendor forecast.
For this audience: FHIR RDF is normative in the R6 build. It is co-maintained by HL7 ITS and the W3C HCLS Interest Group.
The graph shape changes, so existing SPARQL queries need migration.
ShEx conformance does not prove full FHIR validity. The OWL ontology has normative meaning but an informative expression, and RDF lists cause OWL 2 problems.
Validation split: HL7 uses ShEx; EU metadata profiles (DCAT-AP, HealthDCAT-AP) use SHACL.
-->

---

# Terminologies split the world into licensed and unlicensed reasoning

- **SNOMED CT**: stated logic as OWL 2 EL axioms †; ECL for queries
- **Global Patient Set** (CC-BY 4.0): IDs + terms, **no IS-A or attribute relationships**, so no subsumption for non-members
- **LOINC Ontology** (SNOMED × Regenstrief): v1.0 Mar 2025 (35k+ concepts), v2.0 Sep 2025, further release Mar 2026; **royalty-free**
- **ICD-11** in force since 2022 <span class="warn">⚠ figures vary</span>: 132 states "at various stages" (Jul 2025) · 72 started + 60 piloting · ≈14 in active use (May 2024)
- Free scientific backbone: OBO, MONDO (SSSOM mappings), HPO / Phenopackets †

<div class="cite">SNOMED GPS docs; BfArM affiliate licence; SNOMED/Regenstrief 2025; loinc.org; WHO ICD-11 deck (UZIS 2025); Wikipedia ICD-11 (secondary); OBO Foundry †.</div>

<!--
[1:00 | running 6:15]
Licensing is the structural barrier. Countries that are not SNOMED members need an Affiliate licence to use full SNOMED. The free GPS gives identifiers but no hierarchy, so you cannot do subsumption queries.
The LOINC Ontology is the key development of the period. It extends SNOMED's concept model, it is free, and it has two releases a year. For the first time, labs and clinical findings sit in a single OWL EL hierarchy.
ICD-11 adoption: the sources conflict, so I give all three figures. WHO allows countries to stay on ICD-10 "as long as necessary"; the US and Canada are undecided.
ICD-11 Foundation: more than 85k entities, multi-parent, served through a URI-based API (CC BY-ND 3.0 IGO) †.
SNOMED membership in 2026: South Africa (May), Latvia, Costa Rica.
-->

---

# Data models: complementary layers with formal (lossy) bridges

<div class="grid grid-cols-2 gap-8">
<div>

### Marfoglia et al. 2026 (JBI, in press) <span class="warn">secondary</span>
- 99 studies, 2021–2024
- **OMOP 57% · FHIR 39% · openEHR 8%**
- 87% in research settings
- **Only 27% report source-data coverage**
- ETL is the dominant cost

</div>
<div>

### HL7 FHIR-to-OMOP IG
- 1.0.0-ballot (Sep 2025, Informative); 2.0.0-ballot in progress
- Targets OMOP CDM **v5.4** (v6.0 halted 2022)
- Says plainly that mappings are **lossy**: keep "clinical meaning … over mechanical one-to-one correspondence"
- openEHR / ISO 13606 = persistence layer †

</div>
</div>

<div class="cite">Marfoglia et al., JBI 2026 (figures via secondary summary); HL7 FHIR-OMOP IG 2025Sep; Tsafnat et al., JMIR 2024 †.</div>

<!--
[1:00 | running 7:15]
Marfoglia: FHIR suffers from extension fragmentation and 80/20 detail loss. OMOP loses clinical detail and performs poorly in real time. Conclusion: the models are complementary. Caveat: these figures come from a secondary summary of a paper that is still in press.
FHIR-to-OMOP IG: implementers must document what is lost. This is where KG-style explicit mapping semantics pays off.
Tsafnat et al. make the explicit "layer, don't choose" argument.
-->

---

# Semantic Web tech is in production, in specific places

| Technology | In production (2026) | Status |
|---|---|---|
| **OWL 2 EL** | SNOMED CT, LOINC Ontology, OBO, FHIR RDF ontology | Production |
| **ShEx** | FHIR RDF validation (`fhir.shex`) | Normative (R6 build) |
| **SHACL** | DCAT-AP / HealthDCAT-AP; academic FHIR shapes | Not HL7-normative <span class="warn">HealthDCAT-AP unverified</span> |
| **SSSOM** | MONDO / OBO mapping exchange (v1.1.0a3, Oct 2025) | Emerging |
| **FHIR terminology ops** | `$expand` `$validate-code` `$lookup` `$translate` `$subsumes` | Production † |
| **Terminology servers** | Snowstorm, Ontoserver, **OCL**, HAPI, Firely | Production † |

<div class="pt-3 text-sm">

Runtime terminology work goes through **FHIR terminology servers, not SPARQL**. RDF earns its place as the **mapping and provenance hub**.

</div>

<div class="cite">build.fhir.org/rdf.html; Matentzoglu et al. 2022 (SSSOM); HL7 terminology service †; Amar, April &amp; Abran, JMIR 2024.</div>

<!--
[0:30 | running 7:45]
The reference stack below is the researchers' synthesis, not a published blueprint: FHIR resources to FHIR RDF, validated with ShEx or SHACL; SNOMED OWL loaded and classified; cross-system mappings as SSSOM with PROV-O provenance; dataset metadata in DCAT-AP.
Amar et al. reviewed 68 FHIR studies and found many semantic-interoperability solutions to be ontology- or RDF-based.
-->

---

# Policy mandates the structural layer, not the semantic one

<div class="grid grid-cols-2 gap-8">
<div>

### EU · EHDS (Reg. 2025/327)
- In force 26 Mar 2025; applies from 26 Mar 2027
- EEHRxF: patient summary → **HL7 IPS**; ePrescription → HL7 Europe MPD
- Compliance target 2029 ("ambitious")
- <span class="warn">EEHRxF implementing act not confirmed, Oct 2026</span>
- Semantic Web enters through **HealthDCAT-AP** (secondary use)

</div>
<div>

### US · TEFCA
- Live since Dec 2023; ≈500M records by Feb 2026
- FHIR exchange via SSRAA IG + US Core since Jan 2026
- Document exchange still dominates <span class="warn">secondary</span>

### Global · IPS 2.0
- HL7 IG 2.0.1 + ISO 27269 2.0 <span class="warn">ISO status conflict</span>
- Where EU, US and WHO efforts **converge**

</div>
</div>

<div class="cite">European Commission; EP OEIL; Frontiers 2025; EC @ IHE EU 2026; Becker's 2026; RCE/Sequoia; international-patient-summary.net; HL7 IPS IG.</div>

<!--
[0:45 | running 8:30]
EHDS: one law-firm note says 25 March. Official sources say 26 March, which I use.
TEFCA: 8 designated QHINs according to secondary sources.
IPS 2.0 adds "Patient Story" and "Alerts" to the existing 14 sections. HL7 says ISO 27269 2.0 was "not finalized" when IG 2.0 was released and calls its ISO mappings "preliminary". So IPS 2.0 status depends on whether you mean HL7 or ISO.
The free SNOMED subset for IPS (2019 HL7–SNOMED agreement) became the Global Patient Set.
IPS is the natural target for any demonstrator, including an African one; I come back to this in the agenda.
-->

---

# Biomedical KGs: tens of millions of nodes, and the version matters

<div class="text-xs">

| KG | Reported size | Note |
|---|---|---|
| Hetionet v1.0 (2017) | 47,031 nodes · 2.25M edges † | Drug discovery reference |
| PrimeKG (2023) | 129,375 nodes · 4.05M edges | Basis of TxGNN |
| SPOKE (2023) | ≈27M nodes · ≈53M edges | <span class="warn">⚠ older: 3M / 15M</span> |
| CKG (2022) | >16M nodes · ≈220M relations | <span class="warn">⚠ ≈20M nodes (secondary)</span> |
| RTX-KG2 (KG2.7.3) | 6.4M nodes · 39.3M edges; Biolink | <span class="warn">⚠ 10.2M pre-canonical; 4.1M (v2.10.0)</span> |
| Monarch KG v0.5.0 (2025) | ≈1.12M nodes · ≈8.91M edges | <span class="warn">⚠ 862K / 11.4M</span> |
| iKraph (2025) | 10.7M entities · ≈31M relations | PubMed, causal direction |
| PubTator3 (2024) | >1.6B annotations · 33M relations | Literature-derived |
| SemMedDB VER31 | 93.9M predications | <span class="warn">⚠ >130M (unverified)</span> |
| OREGANO (2023) | 88,937 nodes · 824,231 links; SPARQL | <span class="warn">⚠ 2021: 362,186 nodes</span> |

</div>

<div class="cite">eLife 2017; Sci Data 2023; Bioinformatics 2023; Nat Biotechnol 2022; BMC Bioinf 2022; Every Cure; arXiv 2509.18050; Nat Mach Intell 2025; NAR 2024; NLM; Zenodo.</div>

<!--
[0:45 | running 9:15]
Main point: always cite the version and build. Node counts for the same KG vary several-fold between sources.
Not shown: DRKG (97,238 entities, 5.87M triples †) and Bio2RDF R2 (≈11B triples, 2013 †).
Licence inheritance (UMLS, DrugBank, OMIM) is why the redistributable "open" builds are smaller than the research builds.
-->

---

# Two ecosystems, four ways to build a KG

<div class="grid grid-cols-2 gap-8">
<div>

### Ecosystems
- **NCATS Translator / Biolink / KG-Hub / Monarch**: property graphs, KGX, TRAPI; provenance via `infores` + `knowledge_source`
- **Linked Data**: Bio2RDF, Wikidata, OREGANO SPARQL, FHIR RDF
- ML KGs (PrimeKG, DRKG, Hetionet) ship as **flat files**
- Mapping between the two ecosystems is an **open opportunity**

</div>
<div>

### Construction routes
- Ontology-driven integration (SPOKE 11 ontologies, RTX-KG2 → 77 Biolink predicates)
- Literature mining (SemRep, PubTator3, iKraph)
- Canonicalization (Node Normalization)
- EHR → KG: **FHIR-Ontop-OMOP** (virtual FHIR RDF) or statistical (**ARCH**, 12.5M VA patients)

</div>
</div>

<div class="cite">Biolink Model (arXiv 2203.13906); KG-Hub; Every Cure docs; FHIR-Ontop-OMOP (PMC9561043); Chytas et al., MIE 2024; ARCH (PubMed 39863245).</div>

<!--
[0:30 | running 9:45]
Translator's infores identifiers and edge-level knowledge_source attributes do the job PROV-O and nanopublications do on the Semantic Web side.
FHIR-Ontop-OMOP: over 100 mappings, and SPARQL counts match SQL counts on MIMIC. This is an important pattern for sovereignty later: a virtual graph, so the data does not move.
Chytas et al. (MIE 2024): no actively maintained full OMOP-to-RDF mapping existed.
ARCH: 60,000+ concepts, AUC 0.81–0.93 against curated concept pairs.
-->

---

# Applications: drug repurposing yes, bedside CDS not yet

<div class="grid grid-cols-2 gap-8">
<div>

### What works
- **Drug repurposing** is the most validated use
- TxGNN (R-GCN over PrimeKG): zero-shot indications and contraindications †
- Translator 2025: rare disease, 900 → 6 candidates
- Federated CDS: harmonise each site to OMOP, reason locally, share intermediate findings

</div>
<div>

### What's weak
- **KG-based CDS embedded in clinical workflows is rare** in the peer-reviewed literature
- Methods: TransE / ComplEx / RotatE, R-GCN; path-based explanations
- Random splits inflate scores, so use disease-held-out or continual splits
- KGE reproducibility is "a significant challenge"

</div>
</div>

<div class="cite">TxGNN, Nat Med 2024 †; Translator, Clin Transl Sci 2025; Shang et al., JMIR 2024; PrimeKG-CL 2026; CEUR Text2KG.</div>

<!--
[0:45 | running 10:30]
Deliberately not on the slide: TxGNN's +49.2% / +35.1% figures come from a secondary review that was not checked against the primary paper. About one-third of iKraph's early COVID predictions were later supported, but that claim is also secondary.
Translator: 4 of 6 suggested drugs affected a CAMSAP1 model-organism phenotype.
Clinical examples: ARCH Alzheimer's subgroups; Montefiore PALM (2018) predicting prolonged ventilation.
A vendor blog claims the NHS runs a "federated knowledge graph"; this is unverified, so I don't cite it.
OWL reasoning tends to happen upstream, in terminology closure, not inside multi-million-node property graphs.
-->

---

# Scholarly and protein KGs: ORKG and UniProt

<div class="grid grid-cols-2 gap-8 text-sm">
<div>

### ORKG (TIB): papers as data
- **70,395 papers · 4,325 comparisons** (API, 2 Dec 2026)
- REST API, Python client, SPARQL endpoint, RDF dump
- **ORKG Ask** (LLM search, ≈80M OA papers <span class="warn">secondary</span>); SciQA
- Health: TIB's COVID-19 observatory is a *demo* (31 papers)
- **Health Information Engineering**, Univ. Yaoundé I: **802 papers, 122 comparisons**
- No PICO or risk-of-bias fields; no SNOMED/MONDO links found

</div>
<div>

### UniProt: the protein hub
- Release 2026_04: **154.2M entries, 576K reviewed** (Swiss-Prot)
- TrEMBL now limited to reference proteomes: **always cite the release**
- SPARQL on QLever: **265.9B triples**, CC BY 4.0 <span class="warn">⚠ 190B on an undated page</span>
- **85,164 curated human variants**, 33,390 (likely) pathogenic
- SIB text-to-SPARQL: retrieval + VoID validation, F1 0.91 on 13 questions <span class="tag">Preliminary</span>

</div>
</div>

<div class="cite">orkg.org/api, retrieved 2 Dec 2026; Oelen, Jaradeh &amp; Auer, arXiv 2512.16425; Auer et al., Sci Rep 2023 (SciQA); UniProt release notes &amp; humsavar 2026_04; sparql.uniprot.org VoID; UniProt Consortium, NAR 2025; Emonet et al., arXiv 2410.06062; Smeros et al., arXiv 2512.14277.</div>

<!--
[1:00 | running 11:30]
Added in December 2026, after the rest of the talk was researched; every figure on this slide was checked on 2 December 2026.
ORKG describes what papers contribute, not just that they exist. Its recent work is LLM-centred: ORKG Ask (a neuro-symbolic search system; the 80M corpus figure comes from the Ask about page and a 2024 announcement), SciQA (about 2,565 question-SPARQL pairs) and "reborn" machine-readable articles.
Health use is thin. TIB's own COVID-19 observatory is labelled a demonstration. The interesting finding is African: the Health Information Engineering observatory is registered to the Department of Computer Science at Yaoundé I, with 802 papers. I did not check who curates it or how its comparisons are built. The University of Uyo co-runs a Semantic Web observatory too.
UniProt: the entry count fell by about 50M between releases 2026_01 and 2026_04, which matches the announced plan to cut TrEMBL back to reference proteomes (the release notes do not state the cause). A UniProt size without a release number is therefore meaningless. The endpoint's own VoID page names QLever and gives 265.9B triples in 21 graphs, 219B of them UniParc. Cross-references from UniProt's disease vocabulary to OMIM or MONDO were not confirmed.
SIB's assistant is the "propose, constrain, check" pattern we will see again on the coding slide. SPARQL-LLM, its follow-up, reports up to 59% higher F1 than the runner-up at under $0.01 per question.
-->

---

# LLM + KG: grounding helps, especially weaker models

- **MedRAG / MIRAGE** (7,663 Qs): up to +18% over CoT; GPT-4 73.4% → 80.0% <span class="warn">range 1–18%</span>
- **KG-RAG over SPOKE**: Llama-2-13b +71% on MCQ, over 50% fewer tokens, provenance attached
- **KGARevion** (ICLR 2025): LLM proposes triples, KG reviews; >5.2% over 15 models; tested on AfriMed-QA
- MedGraphRAG (ACL 2025): links answers to controlled vocabularies
- ⚠ **Gains shrink with frontier models**: the value shifts to *provenance and auditability*
- ⚠ Hallucination reduction is mostly **claimed, not measured**

<div class="cite">MedRAG, arXiv 2402.13178; Soman et al., Bioinformatics 2024; KGARevion, arXiv 2410.04660; MedGraphRAG, ACL 2025; GraphRAG, arXiv 2404.16130 †.</div>

<!--
[1:00 | running 12:30]
MedRAG: six LLMs improved by up to 18%. One summary gives the range as 1–18%.
KGARevion: +10.4% on new datasets. It was tested zero-shot on AfriMed-QA, which links to Part II.
MedGraphRAG claims state-of-the-art results across 9 QA benchmarks; the per-benchmark figures were not retrieved.
Two cautions. First, the gains shrink as base models improve. Second, no head-to-head comparison of GraphRAG, vector RAG and KG-RAG on the same clinical tasks was found.
-->

---

# Coding & mapping: LLMs should *select*, not *generate*

```mermaid {scale: 0.5}
flowchart LR
  N[Clinical text] --> L[LLM extracts<br/>mention]
  L --> T["Terminology server<br/>lookup · translate"]
  T --> S[LLM selects code<br/>+ justifies]
  S --> V{"KG / shape<br/>check"}
  V -- pass --> O[Coded output<br/>+ provenance]
  V -- uncertain --> A[Abstain:<br/>human review]
  classDef ok fill:#e7f0fb,stroke:#1d4f8a;
  classDef hold fill:#fff3cd,stroke:#b38b00;
  class T,V ok;
  class A hold;
```

<div class="text-xs opacity-60 text-center -mt-2 pb-2">Pattern synthesised from the evidence, not a single published system</div>

<div class="grid grid-cols-2 gap-8">
<div>

- GPT-4 generating from memory: **33.9% exact on ICD-10-CM**, with invented codes
- Retrieve-and-rank tool: **100% vs 6%** (100 single-term conditions only)
- Coverage caps automation: ≈56% of nursing values were mappable at all

</div>
<div>

- **LogMap + LLM oracle** on uncertain pairs: top-2 at OAEI 2025 Bio-ML
- Text → FHIR remains weak (Note2FHIR ≤ 0.36)
- EHRSQL 2024: **abstention** is a first-class metric

</div>
</div>

<div class="cite">Soroush et al., NEJM AI 2024; Kwan, arXiv 2407.12849; JAMIA Open 2025; arXiv 2508.08500; FHIR Workbench, JMIR 2025; EHRSQL 2024.</div>

<!--
[1:15 | running 13:45]
This is the most practical lesson in Part I.
Soroush: 45.9% on ICD-9-CM and 49.8% on CPT; GPT-4 frequently invented codes that do not exist.
Kwan's rebuttal used tool-based retrieve-and-rank: 100% versus 6%, but on 100 single-term conditions, not real clinical notes.
SNOMED concept normalization (a non-peer-reviewed Sept 2026 preprint): SapBERT 63.8% Top-5, 69.4% with an LLM correction layer.
I'm not quoting the widely repeated "93.75% SNOMED precision for GPT-4o". It comes from a vendor blog and the primary paper was not found.
End-to-end LLM matchers are mixed (LLMs4OM F1 25.64 vs 78.50 on SNOMED-FMA body). LLM as oracle on the uncertain cases works better. Caveat: Bio-ML ground truth is incomplete.
LINK-FHIR: ≈96% on structured data, 78–82% on unstructured notes.
EHRSQL 2024 made abstention a first-class metric, hence the "abstain" branch in the diagram.
-->

---

# Agents, ontology engineering and regulation

<div class="grid grid-cols-2 gap-8">
<div>

### Tools & agents
- **MCP** is the agent-to-FHIR and agent-to-terminology layer (since mid-2025)
- MCP for OMOP vocab standardisation (48 terms); MCP-FHIR for CDS
- ⚠ Broad security exposure among internet-facing MCP servers (2026)
- SPIRES/OntoGPT, DRAGON-AI speed up curation; **humans still make the final calls**

</div>
<div>

### Regulation favours symbolic grounding
- EU AI Act: medical-device AI is high-risk; Annex I deadline 2 Aug 2028 <span class="warn">secondary, OJ not verified</span>
- FDA: **no generative-AI device** among 1,200+ AI-enabled devices (Nov 2025)
- KG and terminology grounding provide the **traceability** regulators ask for

</div>
</div>

<div class="cite">arXiv 2509.03828; arXiv 2506.13800; arXiv 2608.00150; SPIRES (PMC10924283); DRAGON-AI, JBMS 2024; MedTech Dive; Orrick 2025; Xu et al., KDD 2025.</div>

<!--
[0:30 | running 14:15]
MedAgentBench: a FHIR virtual EHR with about 300 tasks; the best model reached roughly 70% †.
DRAGON-AI: relationship precision slightly below logic-based reasoning, definitions below human ones. A 2025 review warns of "spurious relations without ontology constraints".
On the AI Act omnibus, I give the date as reported by secondary sources; the regulation number was not verified against the Official Journal.
Quantitative evidence on MCP lags its adoption.
-->

---

# Global open problems

<div class="grid grid-cols-2 gap-8">
<div>

- **Lossy mappings, unreported coverage** (27%)
- **Poor mapping metadata**: exact or only related? why? (hence SSSOM)
- **Fragmentation**: FHIR extensions, local profiles
- **Version churn**: R4, R5 and R6 coexist; RDF changes break queries

</div>
<div>

- **Pre- vs post-coordination** mismatch (SNOMED ↔ ICD-11)
- **Licensing** keeps reasoning-grade SNOMED from non-members
- **Weak validation evidence** for KG and LLM systems in real care

</div>
</div>

<div class="pt-8 text-center text-lg">

From *"which standard?"* to **"how do we compose standards with explicit, auditable mapping semantics?"**

</div>

<div class="cite">Report synthesis across Marfoglia 2026, HL7 FHIR-OMOP IG, Matentzoglu 2022 and reviews. No quantitative 2025–26 study of licensing costs was found.</div>

<!--
[0:45 | running 15:00 — end of Part I]
Seven problems. The shift in the bottom line favours RDF-based KGs, which bring explicit mapping semantics (SSSOM/SKOS), provenance (PROV-O), validation (ShEx/SHACL) and reasoning over open ontologies.
Transition: what does this look like on the African continent?
-->

---
layout: section
---

# Part II
## The African context

<!--
[transition | Part II budget 11 min, target running time 26:00 at the end]
-->

---

# Continental policy: firm on data, draft on health standards

<div class="grid grid-cols-2 gap-8">
<div>

### In force / strategic
- AU Data Policy Framework (Feb 2022)
- **Malabo Convention** in force 8 Jun 2023 <span class="warn">⚠ 15 vs 16 ratifications</span>
- Africa CDC Digital Transformation Strategy (2023); being refreshed
- PHC digitalisation goal: **≥90% by 2035** (Dec 2025 call); framework validated Apr 2026
- WHO: 38 African countries with national digital health strategies

</div>
<div>

### Still draft
- **AU HIE Policy & Standards**: no dated adoption decision found
- **Continental Health Data Governance Framework**: validation slated Sep 2026 (outcome not confirmed), adoption targeted at the **2027 AU Summit**
- ⇒ **No AU-mandated terminology or FHIR profile set yet**

</div>
</div>

<div class="cite">Digital Policy Alert; EJIL:Talk!; Wikipedia (secondary); Gavi; GIZ; AllAfrica Dec 2025 &amp; Jul 2025; EMPHNET; AU REOI; WHO WSIS 2025; CIPESA 2026.</div>

<!--
[1:00 | running 16:00]
South Africa has not ratified Malabo.
In March 2026 Kaseya proposed a smartphone with DHIS2 Tracker for every community health worker, which signals reliance on the existing global goods.
A June 2026 CIPESA brief writes as though the governance framework already exists; it is probably describing the draft.
WHO AFRO: average HIS maturity 58% ("early") across 37 countries in 2024. A Regional Health Data Hub launched in August 2026 with 53 datasets and 7,965 indicators.
WHO extended its global digital health strategy to 2027; the 2028–2033 successor is being drafted, with an African-region consultation.
-->

---

# A global-goods stack, ready for a semantic layer

<div class="gap-4 items-center" style="display:grid;grid-template-columns:2fr 3fr">
<div>

- **DHIS2**: MoH in 90+ countries, 75 at national scale <span class="warn">⚠ "133" elsewhere</span>
- **OpenMRS 3**: 13 → ≈1,400 facilities (2023–24)
- **OpenHIE** template, from Rwanda's RHEA (2009)
- **OCL + CIEL**: CIEL is **mapped to SNOMED CT**, used in 40+ countries
- CIEL mappings in OCL = Africa's **de facto terminology bridge**

</div>
<div>

```mermaid {scale: 0.62}
flowchart LR
  EMR["OpenMRS 3 /<br/>KenyaEMR"] --> HIM
  CHW["Community<br/>apps"] --> HIM
  HIM[["OpenHIM<br/>interoperability<br/>layer"]]
  HIM --> REG["Registries<br/>client · facility ·<br/>health worker"]
  HIM --> SHR[("Shared health<br/>record")]
  HIM --> TS["Terminology service<br/>OCL + CIEL"]
  HIM --> HMIS[("DHIS2 HMIS")]
  SEM["Proposed semantic layer<br/>FHIR RDF · SSSOM · SKOS"] -.-> TS
  SEM -.-> HMIS
  classDef new fill:#fff3cd,stroke:#b38b00,stroke-dasharray:4 3;
  classDef term fill:#e7f0fb,stroke:#1d4f8a,stroke-width:2px;
  class SEM new;
  class TS term;
```

<div class="text-xs opacity-60 text-center">OpenHIE pattern; dashed box = speaker's proposal</div>
</div>
</div>

<div class="cite">HISP UiO 2025; OpenMRS wiki (self-reported); OpenHIE wiki; SNOMED: CIEL; Botswana HIE docs.</div>

<!--
[1:15 | running 17:15]
DHIS2: the "133 countries" figure from HISP's 2025 report summary probably counts all uses, not MoH national HMIS. End-2022 figures were 75+ LMICs, 69 at national scale.
OpenHIE: interoperability layer, client, facility and health-worker registries, a shared health record and a terminology service. In Botswana's HIE the terminology service is built on OCL.
Before May 2026, African systems got SNOMED semantics mostly through CIEL mappings rather than national licences. Whether CIEL's redistribution terms formally cover non-member LMICs was not confirmed.
If asked: WHO AFRO embedded an ICD-11-based cause-of-death tool in DHIS2; OpenMRS self-reports 80+ countries; around the core sit SORMAS, Ethiopia's eCHIS and Zambia's SmartCare Pro (facility counts conflict).
The yellow box is my proposal, not an existing component: build the semantic layer on top of this stack, not beside it.
-->

---

# National HIEs converge on OpenHIE; FHIR profiles are mostly drafts

<div class="text-xs">

| Country | HIE / legal anchor | FHIR / terminology | Maturity |
|---|---|---|---|
| **Kenya** | Digital Health Act 2023; Exchange Regs 2025 | FHIR mandated for HIE; Kenya Core IG in development | <span class="tag">Production</span> HIE · <span class="tag">Draft</span> IG |
| **Rwanda** | RHIES on OpenHIM; registries live | FHIR "advised, not strictly mandated" <span class="warn">secondary</span> | <span class="tag">Production/Pilot</span> |
| **Nigeria** | NDHI (2024), NDHA build-out | Nigeria Core FHIR R4 IG (draft) | <span class="tag">Draft</span> |
| **Uganda** | Exchange-standard regulations | Most mature national base FHIR IG | Skills are the barrier |
| **South Africa** | HPRS for NHI; revised HNSF | **SNOMED member (May 2026)**; NRC being set up | Governance emerging |
| **Ethiopia** | eCHIS + DHIS2 | Base IG in development | <span class="tag">Pilot/scale-up</span> |
| **Tanzania** | Health Info Mediator; >100 eMR solutions | No base IG | Fragmented |
| **Zimbabwe / Botswana** | Botswana OpenHIE + OCL | Zimbabwe Core IG v0.1.0 | <span class="tag">Draft</span> |
| **Senegal, CIV, Burkina** | DHIS2-centred platforms | No technical standards docs found | Patient-level exchange early |

</div>

<div class="cite">Kenya Law; packages.fhir.org (self-reported); OpenHIE; build.fhir.org; CSIR; SNOMED 2026; JMIR 2024; Swiss TPH; WHA78/79 statements.</div>

<!--
[1:00 | running 18:15]
Two patterns; don't read the table row by row.
1. Anglophone East and West Africa (Kenya, Rwanda, Nigeria, Botswana) converge on the OpenHIE pattern, but most national IGs are v0.x drafts, and the registry profiles are self-reported.
2. Francophone countries extend DHIS2 as the integration backbone instead of deploying a separate mediator. They lag on patient-level exchange: "silos with vertical tools that do not communicate".
If asked: Burkina's One Health platform covers 60+ diseases; Senegal's DPI is in 51 facilities in phase 1; Tanzania had eMRs in 31.9% of public facilities in 2022.
-->

---

# WHO SMART Guidelines: the channel for computable semantics

- Pathway: **DAK → FHIR IG + CQL → reference apps**
- Rwanda & Zambia: ANC adaptation with WHO since 2018
- 5-country study (ET, GH, MW, ZM, ZW): national adaptation needs **country-specific requirements**
- SMART ANC FHIR IG: working draft, "not tested or validated for production" <span class="tag">Draft standard</span>
- **WHO EmCare** (FHIR-native, CQL, Open Health Stack): piloted in **Cameroon** from 2023 <span class="tag">Pilot</span>

<div class="cite">Tunçalp et al. 2022; Utrecht DAK contextualisation study; build.fhir.org smart-anc; Google Open Health Stack; WHO EmCare newsletter.</div>

<!--
[0:45 | running 19:00]
SMART Guidelines are the main route by which computable clinical semantics reach African programmes.
EmCare was also piloted in Iraq.
Gap: other African SMART pilots (immunization or HIV DAKs, ANC in Malawi or Kenya) were not verified, so I don't claim them.
The DAK data dictionaries could serve as a shared vocabulary, which is item 3 of the agenda.
-->

---

# Terminology: ICD-10 for reporting, CIEL at point of care, SNOMED arriving

<div class="grid grid-cols-2 gap-8">
<div>

- **South Africa: first African SNOMED member** (14 May 2026)
- National Release Centre + **Terminological Mapping Service** being set up
- No other African member found (a fee schedule is not membership)
- **ICD-10** is still the working classification; ICD-11 at pilot or planning stage
- **No source found on LOINC in African labs**

</div>
<div>

### Three layers to connect
1. **WHO-FIC** (ICD-10 → ICD-11): aggregate and mortality reporting in DHIS2
2. **CIEL** (+ SNOMED in South Africa): point of care
3. **Explicit crosswalks** ICD-10 ↔ ICD-11 ↔ SNOMED ↔ CIEL, which need to be built

</div>
</div>

<div class="cite">SNOMED International news &amp; member page (2026); SNOMED fee schedule; WHO AFRO Namibia; SAMRC.</div>

<!--
[1:00 | running 20:00]
South Africa's membership covers public and private providers, academia, research and civil society. A Clinical Coding Advisory Technical Working Group coordinates it alongside WHO-FIC codes.
The SNOMED fee schedule names Algeria, Angola, Senegal, Sierra Leone and South Sudan. That is a price list, not evidence of membership.
ICD-11: Namibia held transition planning, Angola requested the eMCCOD tool, SAMRC runs bilingual webinars. A Zanzibar training identified human and infrastructure gaps.
The missing LOINC evidence is notable, because the LOINC Ontology is now free.
-->

---

# 2025–26 funding shock: sovereignty is now an engineering requirement

<div class="grid grid-cols-2 gap-8">
<div>

### What survived
- National **DHIS2 instances stayed online** with local staff
- Partner-hosted systems went dark; PEPFAR DATIM "turned off overnight"
- **Kenya** lost its national EMR and registries (Mar 2025); began repatriating data (Jun 2025)

</div>
<div>

### Data-for-aid compacts
- Bilateral deals reportedly require access to epidemiological data <span class="warn">⚠ compact counts vary</span>
- **Kenya High Court suspended** the data-sharing provisions (Dec 2025)
- Ghana reportedly rejected a deal; HRW cites 7 countries
- Data-protection laws: 40 / 44 / 46 of 54 <span class="warn">⚠ figures vary</span>

</div>
</div>

<div class="pt-4 text-center">

**MoH-owned and MoH-hosted systems survived; partner-hosted ones did not.**

</div>

<div class="cite">HISP UiO 2025; ICTworks; AllAfrica Jun 2025; TechCabal; Carnegie; The East African; JURIST; Africanews; HRW; CHR Pretoria; IAPP.</div>

<!--
[1:00 | running 21:00]
Kenya estimated the cut at USD 403.8M of its health budget. TB data collection stopped where staff were paid from US funds.
America First Global Health Strategy (18 Sep 2025): compacts reportedly require open access to national epidemiological databases for about five years, plus specimen sharing. Counts conflict (14 or 22 African countries; 32 deals worldwide per the State Department), so I don't give one number.
If asked: Africa CDC modelled up to 4M additional deaths per year (a projection, not an observed figure); Kenya's deal is reported at USD 1.6–2.5B over 7 years (figures vary).
Engineering consequence: control over hosting, credentials and datasets. That argues for MoH-owned interop layers, open standards, and machine-readable agreements and consent (ODRL, W3C DPV).
-->

---

# VODAN-Africa: FAIR Data Points and "data visiting"

- CEDAR templates → **FAIR, RDF-based records** (outpatient, ANC, COVID-19)
- Data stay in local **FAIR Data Points**; algorithms *visit* the data
- Scale: 80–88 facilities in 8 countries, or 9 countries in 2021 <span class="warn">⚠ figures vary</span>
- **FAIR equivalency analyses** with national law (Uganda, Ethiopia)
- Privacy architecture: "a reference implementation in development"
- <span class="tag">Pilot</span> **Status in 2025–26 not found**; no independent evaluation

<div class="cite">GO FAIR 2022; LUMC 2024; LUMC Global; Advanced Genetics 2021; Data Intelligence 4(4) 2022; Tilburg; SWAT4HCLS 2022; FAIR Connect.</div>

<!--
[0:45 | running 21:45]
VODAN-Africa is the flagship African use of Semantic Web technology at the point of care: data stay "in residence", "without loss of ownership".
The FAIR equivalency work ties FAIR to national regulatory frameworks. It gets too little attention and matters directly for sovereignty.
Open question: are the FDPs still running, or have ministries taken them over?
-->

---

# Ontologies built in, for and about Africa

- **SCDO**: African-led, OBO-style, behind the Pan-African SCD registry; links to SNOMED, ICD, OMIM; latest release **2021-04-15 (Beta)**
- **Malaria**: IDOMAL; SIEMA (SADI services), SDIDS (SPARQL PoC on Ugandan data) <span class="tag">Research</span>
- **Traditional medicine (ATM)**, mostly francophone, 2008–2025: Atemezing & Pavón 2008; Angole et al. (BFO); Tekemetieu et al. 2016; ontoMEDTRAD; Senegal thesis; 2025 hybrid review
- Recurring design: ontology + multi-agent system + visual UI; **no clinical integration** <span class="tag">Research</span>
- Ebola resources built mostly by US/EU groups: *about* Africa vs *in* Africa
- **No Africa-led ontologies found for HIV, TB, MNCH**; for NTDs only IDOSCHISTO (schistosomiasis, 2014)

<div class="cite">OBO Foundry; OMICS 2020; BioPortal; OJPHI 2018; Springer DCAI 2008; IOS Press KES; Kybernetes 2016; AfricArXiv; IDEAS/RePEc 2025; PMC4460400.</div>

<!--
[1:00 | running 22:45]
SCDO was built by H3ABioNet with SPAN, SADaCC and SPARCO. Its fourth workshop drew 44 participants from 14 countries. The 2021 last release raises a maintenance question.
A Gates Grand Challenges grant (Uganda, Gabon) gives the canonical problem statement: malaria data "scattered in different formats across diverse organizations".
The ATM lineage includes an ontology driving a multi-agent knowledge system (Atemezing & Pavón, DCAI 2008), a BFO-based methodology, a "deep ontology" diagnosis system with healers from Gabon and Cameroon, and ontoMEDTRAD's icon-based representations for practitioners not literate in official languages. A BioPortal ATMO entry exists; its authorship and maintenance were not checked.
CIEL and the WHO DAK dictionaries are probably the de facto vocabularies for HIV, TB and MNCH; this was not verified.
IDOSCHISTO is an IDO-Core extension for schistosomiasis from the Senegalese infectious-disease ontology work (IC 2014, HAL hal-01015104). It comes up again on the ARIMA slide.
-->

---

# Genomics and language: benchmarks exist, multilingual terminology does not

<div class="grid grid-cols-2 gap-8">
<div>

### H3Africa
- Phenotype Harmonisation WG (2014): Standard CRF, REDCap toolkits
- Mapping 100k+ participants **revealed ontology gaps for African phenotypes** (SCDO was one result)

### AfriMed-QA (ACL 2025)
- ≈15,275 Qs, 60+ schools, 16 countries <span class="warn">⚠ 15 in some versions</span>
- **English-only**; used to train MedGemma

</div>
<div>

### Language
- **UlizaLlama** (Jacaranda PROMPTS, Kenya): ≈30% self-estimated error, humans take over when needed <span class="tag">LLM component early</span>
- isiZulu part-whole relations challenge transitivity, so **naive label translation can break ontology semantics**
- Amharic/Tigrinya MT errors cluster on medical terms
- **No SNOMED/UMLS linking study found** for African-language clinical text

</div>
</div>

<div class="cite">UCT ZivaHub; Zass et al. 2023; ISMB 2018; AfriMed-QA, arXiv 2411.15640; IDRC; Microsoft Research; Keet (UCT eprint 1239); MBZUAI EMNLP 2025; Mafoko 2025; LexiMCH.</div>

<!--
[0:45 | running 23:30]
AfriMed-QA won the ACL 2025 Best Social Impact Paper award. It covers 32 specialties and 30 LLMs were evaluated. Performance lags USMLE-style tests, and biomedical LLMs trail general models. The authors list African-language extension as future work.
Mafoko reports that South African terminologies are "locked in non-machine-readable formats". LexiMCH says evaluations of LLM-assisted translation of African medical terminology "remain scarce".
Not covered: post-2022 activity of AfriGen-D, and whether H3Africa metadata are exposed as DCAT or Beacon.
-->

---

# African venues: what ARIMA shows

<div class="gap-6" style="display:grid;grid-template-columns:2fr 3fr">
<div class="text-sm">

### Corpus
- **All 281 Episciences records**, 2002–2026, 43 volumes; HAL cross-check (289 records, 11 HAL-only) <span class="warn">legacy site not checked (HTTP 403)</span>

### Finding
- **≈8 semantic / ontology / KG papers (≈3%), none on health**
- Only health-IS paper: **EPICAM**, TB surveillance for Cameroon's NTCP (2023): model-driven engineering, **no ontology, no health standards**
- No FHIR, HL7, SNOMED, ICD, LOINC, DHIS2 or OpenMRS in the corpus

</div>
<div>

<div class="text-xs">

| Year | Notable semantic paper | Where |
|---|---|---|
| 2006 | **SenPeer**: P2P semantic data mediation (Senegal River experts) | UGB |
| 2012 | Survey of RDF storage approaches | UGB · Paris-Est |
| 2016 | Ontology-guided frequent-pattern mining (UniProt) | Burkina · UGB |
| 2022 | Semantic measure for **KG outlier detection** (DBpedia) | UGB · Tours |
| 2022/23 | Ontology + multi-agent adaptive e-learning (OWL API) | Nouakchott · Paris 8 |
| 2025 | **Mediev'Enl** heritage ontology (OWL-DL, SWRL, SPARQL) | Bamako · Bourgogne |

</div>

<div class="text-sm pt-3">

- **Senegal leads on semantics** (UGB, UCAD, UADB, UIDT); **Cameroon on health IS, NLP and epidemic modelling** (Yaoundé I / UMMISCO)
- Senegalese infectious-disease ontologies (**IDOSCHISTO**, propagation processes) went to **French AI venues** (IC, RIA, RFIA), not ARIMA

</div>
</div>
</div>

<div class="cite">Episciences OAI-PMH set journal:arima + API; HAL (harvest 28 Oct 2026). DOIs 10.46298/arima.: 1847 (SenPeer) · 1956 (RDF) · 2558 (mining) · 8679 (KG outliers) · 8396 (e-learning) · 14035 (Mediev'Enl) · 9873 (EPICAM). IDOSCHISTO: HAL hal-01015104.</div>

<!--
[1:00 | running 24:30]
Where does African research on these topics get published? I looked at ARIMA, the African journal of computer science and applied mathematics, now diamond open access on Episciences. I screened all 281 records by title and abstract and read five full texts.
ARIMA is mainly an applied-mathematics venue. Health is well represented, but as mathematical epidemiology: malaria, HIV, HBV, bilharzia, arboviruses.
EPICAM: Univ. Yaoundé I and Univ. Alioune Diop de Bambey, with the NTCP, Centre Pasteur du Cameroun and MEDES. Built on the Imogene MDA platform (Eclipse EMF/Ecore). Its Ecore metamodel is an obvious candidate for an Ecore-to-OWL/SHACL transformation; that is my inference, not something the paper does. Current deployment scale was not verified.
UGB Saint-Louis is the most persistent contributor on semantics, 2006 to 2025. Six of the eight semantic papers have a French co-author institution.
The 2022 Vol. 35 special issue (Data Intelligibility, Business Intelligence and Semantic Web) listed healthcare and bioinformatics among its applications but published one semantic paper, the KG-outlier one. Disclosure: I was one of its guest editors, with Gaoussou Camara, Idrissa Sarr and Bruce Watson.
The modelling community and the ontology community don't meet in this journal. The African traditional-medicine ontology lineage from the previous slides has no ARIMA paper either.
Not covered: CARI conference proceedings, theses, and legacy-only papers.
-->

---

# Beyond ARIMA: the Episciences library

<div class="text-sm pb-2">

Full harvest: **41 journals, 8,328 records**. Outside ARIMA, **no paper on FHIR, SNOMED, HL7, ICD or clinical KGs**; health journals (PSPA, FAJPC, RASPA) carry no data-standards work.

</div>

<div class="grid grid-cols-2 gap-6 text-sm compact">
<div>

### Reusable building blocks <span class="tag">Theory</span>
- **EL unification / disunification** (LMCS): find redundant concepts in SNOMED-style EL ontologies
- **Closed predicates in OMQs** (LMCS): open- vs closed-world patient data
- **SHACL expressiveness** (LMCS 2024): equality, disjointness and closure are primitive

### Maghreb ontology & health <span class="tag">Prototype</span>
- **LingOnto**: French/English/Arabic OWL ontology (Sfax, JDMDH)
- **Ontology-based data integration**, global + local ontologies (Rabat, JDMDH)
- **Nosocomial-infection DSS** built on KDD (Sfax, JIPS)

</div>
<div>

### Infrastructure & language
- **FAIR / Wikidata**: Arabic periodicals on Wikidata; Wikibase guide; NAHAN North-African heritage platform
- **African data & language resources**: Igbo spoken corpus, Malian Twitter dataset, Moroccan Arabic sentiment corpora

<div class="mt-4 p-3 rounded" style="background:#e7f0fb;border:1px solid #b9cfe9">

**Inference: the gap is an opportunity.** No diamond-OA Episciences journal publishes African health semantics yet. ARIMA is the only Episciences journal that combines African informatics with semantic or health scope.

</div>
</div>
</div>

<style>
.compact h3 { font-size: 1.15rem; line-height: 1.3; margin: 0.5rem 0 0.25rem; }
.compact li { line-height: 1.4; margin: 0.15rem 0; }
.compact p { line-height: 1.4; }
</style>

<div class="cite">Episciences OAI-PMH + API (harvest 28 Oct 2026; titles, subjects, abstracts only). LMCS: Baader &amp; Morawska 2010; Baader et al. 2016; Lutz et al. 2019; Bogaerts et al. 2024. JDMDH: Neji et al. 2022; Elhassouni et al. 2018; Nganga &amp; Achebe 2020. JIPS: Ltifi et al. 2014. DOIs on the references slide.</div>

<!--
[0:45 | running 25:15]
Other Episciences journals have no dedicated semantic-web or health-informatics venue. The only biomedical-ontology mention outside ARIMA is a motivation sentence in the EL-unification paper: "EL is used to define large biomedical ontologies". This is a verified absence at title, subject and abstract level; full texts were not searched.
The LMCS papers are European, Israeli and US theory, not evaluated on health data. They are still the citable anchors for terminology QA and for keeping closed-world validation in SHACL rather than OWL.
Verified African authorship of ontology papers outside ARIMA comes from the Maghreb only (Sfax, Rabat). Sub-Saharan Africa appears through data and corpus papers and the JIMIS "Digital Agriculture in Africa" issue.
The closing box is my inference from the harvest: a health-semantics paper from Africa would fill an empty niche. This feeds item 8 of the agenda.
-->

---

# African challenges: governance, sustainability, semantics

- **Fragmentation & "pilotitis"** (more than 100 eMR solutions in Tanzania)
- **Donor dependence**, exposed in 2025
- **Infrastructure** gaps (Ethiopia, East Africa; Zambia exploring Starlink)
- **Skills**: FHIR & terminology (Uganda), ICD-11 capacity, DAK localisation
- **Coverage & language** gaps for African phenotypes and languages
- **No published African health-KG roadmap** from Africa CDC, the AU or WHO AFRO

<div class="cite">Devex (Africa CDC chief digital adviser); AllAfrica Sep 2026; CIPESA Jun 2026; report synthesis.</div>

<!--
[0:45 | running 26:00 — end of Part II]
The barriers are mainly governance, sustainability and semantics, not missing software.
CIPESA (June 2026): turning continental commitments into enforceable national interoperability and cross-border rules "remains limited".
Evidence gap: no peer-reviewed study evaluating terminology-level interoperability across OpenMRS, DHIS2 and FHIR in Kenya, Uganda or Nigeria was found.
-->

---
layout: center
---

# Take-home messages

<div class="grid grid-cols-2 gap-x-10 gap-y-3 text-left text-[0.95rem]">
<v-clicks>

<div><b>1 · Compose, don't choose.</b> FHIR, openEHR, OMOP + terminologies; bridges are formal but lossy</div>
<div><b>2 · Licences limit reasoning.</b> GPS has no hierarchy, so free ICD-11, LOINC Ontology and OBO are strategic</div>
<div><b>3 · KG = mapping & provenance hub.</b> Cite KG versions; repurposing is the most validated use, bedside CDS is unproven</div>
<div><b>4 · With LLMs, the graph checks.</b> Select via tools, verify with the KG, keep provenance</div>
<div><b>5 · Africa: build on the stack.</b> DHIS2 · O3 · OpenHIE · OCL/CIEL · SMART; 2026 is a terminology turning point</div>
<div><b>6 · Sovereignty & language</b> are design requirements: data visiting, virtual KGs, multilingual lexical layers</div>

</v-clicks>
</div>

<!--
[1:30 | running 27:30 — Close budget 4 min]
These six condense the ten messages in the report.
1. Only 27% of studies report coverage.
2. Without SNOMED membership the GPS has no hierarchy, so the ICD-11 Foundation, the LOINC Ontology and OBO are what open KGs can reason over.
3. Node counts vary several-fold across sources for the same KG.
4. 33.9% from memory versus near-perfect with tools on simple tasks. Regulators want this provenance.
5. South Africa joined SNOMED, Kenya has a statute-backed HIE, Nigeria's NDHA is being built. Continental HIE standards and the governance framework are still drafts.
6. MoH-hosted systems survived 2025; data visiting and virtual KGs are the technical response. Language is the largest gap: isiZulu shows that label translation can break ontology semantics. African precedents (VODAN, SCDO, H3Africa, ATM ontologies, AfriMed-QA) mostly stalled at pilot stage.
-->

---

# A research & action agenda for Africa

<div class="text-xs opacity-80 pb-1">⚠ Speaker's synthesis from the report, not an AU / Africa CDC / WHO AFRO roadmap. Ordered from near-term to structural.</div>

<div class="text-xs">

| # | Action | Concrete deliverable |
|---|---|---|
| 1 | **Open, versioned crosswalks** | SSSOM sets (CIEL ↔ ICD-10/11 ↔ SNOMED ↔ LOINC) served from OCL and as RDF |
| 2 | **Free-terminology-first KGs** | Reference profile: ICD-11 Foundation, LOINC Ontology, OBO, GPS + pluggable SNOMED |
| 3 | **Semantic layer downstream of FHIR & DHIS2** | FHIR RDF + ShEx/SHACL; DHIS2 metadata as SKOS; R6 `fhir:v` migration; SKOS alignment to SMART DAKs |
| 4 | **Sovereignty by design** | FAIR Data Points, virtual KGs (Ontop) on MoH hosting; ODRL/DPV agreements; federated analytics |
| 5 | **African IPS demonstrator** | Cross-border IPS 2.0 (e.g., EAC) bound to free code systems + CIEL |
| 6 | **Ontologies & multilingual labels** | Extend the SCDO model to HIV, TB, NTDs, MNCH; OntoLex-Lemon / SKOS-XL labels validated by linguists |
| 7 | **LLMs only with tools, evaluated in Africa** | MCP access to OCL/FHIR `$lookup`/`$translate`; multilingual AfriMed-QA; abstention metrics |
| 8 | **Evidence & workforce** | Terminology-level interop evaluations; ORKG evidence tables (Yaoundé I observatory); release centres beyond South Africa; FHIR/RDF curricula; publish in African diamond-OA venues (ARIMA) |

</div>

<!--
[1:30 | running 29:00]
Emphasise that this is my synthesis of the report's inferences, not an official roadmap. The report's 11 actions (14 in the extended edition) are merged into 8 here; the Ecore-to-OWL and epidemic-model/KG ideas are left for Q&A.
Item 8 now also reflects the ARIMA/Episciences finding: African health-semantics work is missing from African diamond-OA venues.
Each item builds on something that exists: OCL/CIEL and South Africa's mapping service, LOINC Ontology 2.0, the Kenya, Nigeria and Uganda IGs, the five-country DAK study, VODAN data visiting and FHIR-Ontop-OMOP, IPS as the global convergence point, SCDO and IDOMAL, isiZulu findings and Mafoko, KGARevion and EHRSQL.
Four of the report's open questions that would most change this agenda:
(1) Is any other African country in SNOMED membership talks?
(2) Do the VODAN FDPs still run in 2026?
(3) Will the AU HIE Policy & Standards name specific terminologies and FHIR profiles?
(4) Will the 2027 Health Data Governance Framework include machine-readable policy requirements?
-->

---

# Key references (1/2)

<div class="refs">

#### Standards & terminologies
<p>HL7. FHIR R6 ballot4 (2026); FHIR RDF, build.fhir.org/rdf.html</p>
<p>Prud'hommeaux et al. FHIR RDF. JBI 2021, doi:10.1016/j.jbi.2021.103755 †</p>
<p>HL7 IPS IG 2.0.1; ISO 27269 2.0</p>
<p>SNOMED Intl. Global Patient Set; South Africa membership (May 2026)</p>
<p>SNOMED/Regenstrief. LOINC Ontology 2.0 (Sep 2025; Mar 2026 release)</p>
<p>WHO. ICD-11 implementation (UZIS deck 2025); ICD API</p>
<p>Matentzoglu et al. SSSOM. arXiv 2112.07051</p>

#### Models & policy
<p>Marfoglia et al. JBI 2026 (in press), S1532046426000468</p>
<p>HL7. FHIR-to-OMOP IG 1.0.0-ballot (Sep 2025)</p>
<p>Tsafnat et al. JMIR 2024, doi:10.2196/55779 †</p>
<p>Amar, April &amp; Abran. JMIR 2024, e45209</p>
<p>Regulation (EU) 2025/327 (EHDS)</p>
<p>Wilkinson et al. FAIR. Sci Data 2016</p>

#### Biomedical KGs
<p>Hetionet v1.0. eLife 2017 †</p>
<p>PrimeKG. Sci Data 2023</p>
<p>SPOKE. Bioinformatics 2023, PMC9940622</p>
<p>Wood et al. RTX-KG2. BMC Bioinf 2022</p>
<p>Translator public release. Clin Transl Sci 2025</p>
<p>FHIR-Ontop-OMOP, PMC9561043; ARCH, PubMed 39863245</p>
<p>Cui et al. Healthcare KG review, arXiv 2306.04802</p>
<p>Oelen, Jaradeh &amp; Auer. ORKG Ask, arXiv 2512.16425</p>
<p>UniProt Consortium. NAR 2025, doi:10.1093/nar/gkae1010</p>
<p>Emonet et al. Federated text-to-SPARQL, arXiv 2410.06062</p>

#### LLM + KG
<p>MedRAG/MIRAGE, arXiv 2402.13178</p>
<p>Soman et al. KG-RAG. Bioinformatics 2024</p>
<p>KGARevion. ICLR 2025, arXiv 2410.04660</p>
<p>Soroush et al. LLMs as coders. NEJM AI 2024</p>
<p>Kwan. LLM coders with tools, arXiv 2407.12849</p>
<p>LogMap + LLM oracle, OAEI 2025, arXiv 2508.08500</p>
<p>Xu et al. Medical KG+LM survey. KDD 2025</p>

#### Africa: policy & platforms
<p>AU HIE policy review, PMC9931258</p>
<p>HISP UiO. Invest in routine systems (2025)</p>
<p>OpenHIE wiki (RHEA); OCL/CIEL (SNOMED in action)</p>
<p>packages.fhir.org jurisdictions KE, RW, UG, ET, TZ</p>
<p>Tunçalp et al. SMART ANC, 2022, PMC8814973</p>
<p>Carnegie (Kenya compact); JURIST (Kenya High Court, Dec 2025)</p>
<p>CIPESA brief, Jun 2026</p>

#### Africa: research
<p>VODAN-Africa. Data Intelligence 4(4), 2022</p>
<p>SCDO. OMICS 2020, PMC7549008</p>
<p>IDOMAL / SDIDS. OJPHI 2018</p>
<p>Atemezing &amp; Pavón. ATM ontology. DCAI 2008</p>
<p>Zass et al. H3Africa phenotypes, PMC10522421</p>
<p>AfriMed-QA. ACL 2025, arXiv 2411.15640</p>
<p>Keet. isiZulu part-whole, UCT eprint 1239</p>

</div>

<div class="cite">Full annotated list with URLs and confidence tags: "Healthcare semantic interoperability and KGs" report, References section. † = not re-verified.</div>

<!--
[no time allocated, show while moving to Q&A]
The full reference list with URLs and evidence tags is in the report; share it after the talk.
-->

---

# Key references (2/2): African venues on Episciences

<div class="refs">

<div style="break-inside:avoid">
<h4>ARIMA: semantic papers</h4>
<p>Faye, Nachouki &amp; Valduriez. SenPeer: P2P data mediation. ARIMA 4, 2006, doi:10.46298/arima.1847</p>
<p>Temglit, Aliane &amp; Ahmed Nacer. Semantic web-service composition. ARIMA 11, 2009, doi:10.46298/arima.1928</p>
<p>Faye, Curé &amp; Blin. A survey of RDF storage approaches. ARIMA 15, 2012, doi:10.46298/arima.1956</p>
<p>Traore et al. Ontology-guided frequent-pattern discovery. ARIMA 25, 2016, doi:10.46298/arima.2558</p>
<p>Diop, Diop &amp; Diop. Semantic measure for KG outlier detection. ARIMA 35, 2022, doi:10.46298/arima.8679</p>
<p>Sabeima et al. Semantic platform for adaptive e-learning. ARIMA 37, 2022, doi:10.46298/arima.8396</p>
<p>Diarra, Clouzot &amp; Nicolle. Mediev'Enl ontology. ARIMA 43, 2025, doi:10.46298/arima.14035</p>

</div>
<div style="break-inside:avoid">
<h4>ARIMA: health &amp; related</h4>
<p>Jiomekong, Tapamo &amp; Camara. Scrum + MDA for TB surveillance software (EPICAM). ARIMA 39, 2023, doi:10.46298/arima.9873</p>
<p>IDOSCHISTO, IDO-Core extension for schistosomiasis. IC 2014, HAL hal-01015104</p>
<p>Camara, Desprès, Lo &amp; Djedidi. Infectious-disease propagation ontologies. RIA 28(2-3), 2014 (via DBLP listing) †</p>
<p>Corpus: Episciences OAI-PMH set journal:arima and API (281 records); HAL (289), harvest 28 Oct 2026</p>

</div>
<div style="break-inside:avoid">
<h4>Episciences: DL &amp; SHACL theory (LMCS)</h4>
<p>Baader &amp; Morawska. Unification in the DL EL. 2010, doi:10.2168/LMCS-6(3:17)2010</p>
<p>Baader, Borgwardt &amp; Morawska. EL disunification. 2016, doi:10.2168/LMCS-12(4:1)2016</p>
<p>Lutz, Seylan &amp; Wolter. OMQs with closed predicates. 2019, doi:10.23638/LMCS-15(3:23)2019</p>
<p>Bogaerts, Jakubowski &amp; Van den Bussche. SHACL expressiveness. 2024, doi:10.46298/lmcs-20(1:16)2024</p>

</div>
<div style="break-inside:avoid">
<h4>Episciences: ontologies, health, FAIR</h4>
<p>Neji et al. LingOnto. JDMDH 2022, doi:10.46298/jdmdh.9251</p>
<p>Elhassouni et al. Ontologies for data integration. JDMDH 2018, doi:10.46298/jdmdh.3138</p>
<p>Ltifi et al. KDD-based DSS against nosocomial infections. JIPS 2014, doi:10.46298/jips.57</p>
<p>Grallert. Arabic periodicals to Wikidata. Transformations 2025, doi:10.46298/transformations.14749</p>
<p>Lindemann, Candela et al. Wikibase ecosystem. Transformations 2026, doi:10.46298/transformations.17200</p>
<p>Tricoche. NAHAN platform. Data &amp; Corpus 2026, doi:10.46298/dc.16892</p>

</div>
<div style="break-inside:avoid">
<h4>Episciences: African data &amp; language</h4>
<p>Nganga &amp; Achebe. Igbo spoken corpus. JDMDH 2020, doi:10.46298/jdmdh.6703</p>
<p>Schroeder et al. Malian Twittersphere dataset. JDMDH 2023, doi:10.46298/jdmdh.11246</p>
<p>Hannani, Soudi &amp; Van Laerhoven. Moroccan Arabic sentiment. JDMDH 2025, doi:10.46298/jdmdh.15092</p>
<p>Corpus: Episciences OAI-PMH, all journals (8,328 records, 41 journals), harvest 28 Oct 2026</p>

</div>
</div>

<div class="cite">Episciences DOIs use the paper id, which can differ from the landing-page id. † = known only from a DBLP listing seen in a search snippet, not verified.</div>

<!--
[no time allocated, show while moving to Q&A]
These are the ARIMA and Episciences items cited on the two African-venues slides. Landing pages are on arima.episciences.org, lmcs.episciences.org and jdmdh.episciences.org.
-->

---
layout: center
class: text-center
---

# Thank you · Questions?

<div class="pt-6 text-lg">
Ghislain Atemezing
</div>

<div class="pt-8 text-sm opacity-70 max-w-xl mx-auto">

Open questions: Other African SNOMED members? Are the VODAN FDPs still running? Will AU HIE standards name terminologies and FHIR profiles? Will the 2027 framework be machine-readable?

</div>

<!--
[1:00 | running 30:00 — end]
Close by inviting collaboration on the near-term items: open crosswalks in SSSOM, free-terminology-first KG profiles, and multilingual lexical layers.
Q&A.
-->
