# Knowledge Graphs for Healthcare and Biomedical Applications: State of the Art (late 2026)

Scope note: covers major KGs, construction methods, applications, methods, evaluation, deployments, challenges, and surveys. LLM+KG integration is out of scope (covered by another researcher), apart from LLM-based KG construction. Research date: 2026-10-28. Items marked "[not re-verified this session]" come from well-known primary publications whose URLs are given, but the specific numbers were not re-checked against the live source during this research pass. The report writer should treat them as lower confidence or spot-check them.

## 1. Major biomedical and clinical KGs and their characteristics

### Takeaway
Biomedical KGs range from small curated integrative graphs (Hetionet, about 47K nodes) through precision-medicine graphs (PrimeKG, about 129K nodes and 4M edges) to very large integrations (SPOKE, about 27M nodes and 53M edges; CKG, about 16-20M nodes and 220M edges) and literature-mined graphs (PubTator3, SemMedDB, iKraph). Since about 2020 the field has converged on the Biolink Model and NCATS Translator as the main interoperability layer in the US. Sizes are highly version-dependent and sources often disagree, so always cite a version.

### Cited Findings

**Summary table (verify version when citing)**

| KG | Reference | Size (as reported) | Sources / schema | Notes |
|---|---|---|---|---|
| Hetionet v1.0 | Himmelstein et al., eLife 2017 | 47,031 nodes (11 types), 2,250,197 edges (24 types) [not re-verified this session] | 29 public resources | Project Rephetio; drug repurposing; CC0/open ETL |
| SPOKE | Morris et al., Bioinformatics 2023 | ~27M nodes (21 types), ~53M edges (55 types) | 41 databases, 11 ontologies, weekly updates | UCSF; earlier versions about 3M nodes |
| PrimeKG | Chandak, Huang, Zitnik, Sci Data 2023 | 129,375 nodes, 4,050,249 relationships, 17,080 diseases | 20 resources, 10 biological scales | Basis of TxGNN |
| CKG | Santos et al., Nat Biotechnol 2022 | >16M nodes (one summary says ~20M), ~220M relationships | 9 ontologies, 26 databases | Clinical proteomics; Neo4j |
| RTX-KG2 (KG2.7.3) | Wood et al., BMC Bioinformatics 2022 | 10.2M nodes and 54.0M edges pre-canonical [not re-verified this session]; canonicalized 6.4M nodes, 39.3M edges | 70 knowledge sources; Biolink, 77 predicate types | Translator knowledge provider for ARAX |
| DRKG | Ioannidis et al. 2020 (GitHub gnn4dr/DRKG) | 97,238 entities (13 types), 5,874,261 triples (107 relation types) [not re-verified this session] | DrugBank, Hetionet, GNBR, STRING, IntAct, DGIdb + COVID-19 literature | Amazon/AWS; COVID-19 repurposing |
| OREGANO | Boudin et al., Sci Data 2023 | 88,937 nodes, 824,231 links (Zenodo); an earlier 2021 version had 362,186 nodes and 802,949 relations | 11 node types, 19 link types | Natural compounds; SPARQL endpoint |
| iKraph | Zhang et al., Nat Mach Intell 2025 | ~10.7M entities, ~31M unique relations from PubMed abstracts | Plus 40 public DBs and genomics data | LitCoin 2022 winning pipeline; causal direction |
| PubTator3 | Wei et al., NAR 2024 | >1.6B entity annotations (4.6M unique IDs), 33M relations (8.8M unique pairs), 12 relation types | ~36M abstracts and ~6M PMC OA full texts | NCBI; literature-derived |
| SemMedDB | Kilicoglu et al., Bioinformatics 2012 | 57.6M predications (2012); 93.9M from 27.9M citations (VER31, 2017); >130M claimed by a secondary source (unverified) | SemRep over PubMed, UMLS-typed | NLM |
| Monarch KG | Putman et al., NAR 2024; arXiv 2025 | v0.5.0 (Feb 2025): ~1.12M nodes (17 types), ~8.91M edges (32 types) | ~33 resources; cross-species G2P | Rare disease |
| Bio2RDF R2 | Callahan et al., ESWC 2013 | ~11B triples, 19 datasets [not re-verified this session] | Linked Data / SPARQL | Early RDF integration |

**Per-KG details**

- **Hetionet**: integrates 29 public resources into 47,031 nodes of 11 types and 2,250,197 relationships of 24 types. Used to predict drug repurposing (Project Rephetio) — [Himmelstein et al., eLife 2017](https://elifesciences.org/articles/26726) [counts not re-verified this session]. A drug-discovery KG review found that "despite being the oldest resource, Hetionet remains the KG with the highest overall level of documentation quality" — [Biomedical Knowledge Composition: A Software Engineering Perspective, arXiv 2608.08927](https://arxiv.org/pdf/2608.08927). Its ETL pipelines are released under open licences — [same](https://arxiv.org/pdf/2608.08927).
- **SPOKE (Scalable Precision Medicine Open Knowledge Engine)**: about 27 million nodes of 21 types and 53 million edges of 55 types, from 41 databases. It is built on 11 ontologies and each source is refreshed weekly — [Morris et al., Bioinformatics 39(2):btad080, 2023](https://academic.oup.com/bioinformatics/article/39/2/btad080/7033465); [PMC9940622](https://pmc.ncbi.nlm.nih.gov/articles/PMC9940622/). Earlier versions had more than 3M nodes and more than 15M edges from 37 sources — [escholarship](https://escholarship.org/uc/item/12z7n7k5). It is explored through the Neighborhood Explorer — [spoke.rbvi.ucsf.edu](https://spoke.rbvi.ucsf.edu/docs).
- **PrimeKG**: integrates 20 resources to describe 17,080 diseases with 4,050,249 relationships across ten biological scales (129,375 nodes) — [Chandak, Huang & Zitnik, Scientific Data 2023](https://www.nature.com/articles/s41597-023-01960-3); [PMC9893183](https://pmc.ncbi.nlm.nih.gov/articles/PMC9893183/). It is distributed as static CSV files but can be rebuilt because all upstream sources are public — [arXiv 2608.08927](https://arxiv.org/pdf/2608.08927).
- **TxGNN (built on PrimeKG)**: an R-GCN-based model for zero-shot prediction of drug indications and contraindications on diseases with no known treatment — [commentary via Nat Biomed Eng s41551-025-01598-z](https://www.nature.com/articles/s41551-025-01598-z). A secondary review reports that 92% of the 17,080 diseases lack FDA-approved drugs, and that TxGNN improved on prior methods by 49.2% (indications) and 35.1% (contraindications) in the zero-shot setting. These figures were not verified against the primary paper — [wikidocs review](https://wikidocs.net/blog/@VeritasLab/23688/). The primary paper is Huang et al., "A foundation model for clinician-centered drug repurposing," Nature Medicine 2024 — [nature.com/articles/s41591-024-03233-x](https://www.nature.com/articles/s41591-024-03233-x) [venue known from the literature; not re-fetched this session].
- **CKG (Clinical Knowledge Graph)**: Santos, Colaço, Nielsen et al., "A knowledge graph to interpret clinical proteomics data," Nat Biotechnol 40:692-702 (2022) — [doi:10.1038/s41587-021-01145-6](https://www.nature.com/articles/s41587-021-01145-6). The Mendeley dataset page reports more than 16M nodes and 220M relationships from 9 ontologies and 26 databases — [Mendeley Data](https://data.mendeley.com/datasets/mrcf7f4tc2). A secondary summary says ~20M nodes — [biovizion](https://biovizion.substack.com/p/a-knowledge-graph-to-interpret-clinical). Note this discrepancy.
- **RTX-KG2 / NCATS Translator**: RTX-KG2 integrates 70 knowledge sources (core sources: UMLS, SemMedDB, ChEMBL, DrugBank, Reactome, SMPDB) using the Biolink schema. The canonicalized KG2.7.3 has 6.4M nodes, 39.3M edges and 77 Biolink relationship types — [Wood et al., BMC Bioinformatics 2022](https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-022-04932-3). A later Every Cure data page lists RTX-KG2 v2.10.0_validated with 4,109,861 nodes; this could not be reconciled with the 2022 figures — [Every Cure data](https://data.dev.everycure.org/versions/v0.15.37/evidence/Knowledge%20Graphs/rtx-kg2). ARAX is one of six reasoning engines (ARAs) in Translator and reaches about 40 knowledge providers — [RTXteam/RTX GitHub](https://www.github.com/RTXteam/RTX).
- **Translator public release (2025)**: "Announcing the Biomedical Data Translator: Initial Public Release," Fecho, Glusman et al., Clin Transl Sci 18(7):e70284 (2025). It integrates "hundreds of openly accessible, domain-specific data and knowledge sources" and offers a UI with five templated question types. In a rare-disease therapeutics use case, 900 results were filtered to 283 and then to 6. In a CAMSAP1 model-organism screen, 4 of 6 suggested drugs affected the mutant phenotype — [PMC12241707](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707). The paper gives no formal benchmark metrics — [same](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707).
- **Biolink Model**: an open upper-level data model used by the Translator Consortium for semantic harmonization and reasoning across knowledge sources — [Unni et al., "Biolink Model: A universal schema for knowledge graphs in clinical, biomedical, and translational science," Clin Transl Sci 2022; arXiv 2203.13906](https://arxiv.org/pdf/2203.13906).
- **DRKG (Drug Repurposing Knowledge Graph)**: 97,238 entities of 13 types and 5,874,261 triples of 107 relation types, built from DrugBank, Hetionet, GNBR, STRING, IntAct, DGIdb and COVID-19 literature. It ships with pretrained embeddings — [gnn4dr/DRKG GitHub](https://github.com/gnn4dr/DRKG) [counts not re-verified this session].
- **OREGANO**: Boudin, Diallo, Drancé, Mougin, Sci Data 2023 (doi:10.1038/s41597-023-02757-0). It has 11 node types, 19 link types, 88,937 nodes and 824,231 links, a SPARQL endpoint, and triple files for link prediction — [Zenodo 10103842](https://zenodo.org/records/10103842); [PMC10700660](https://pmc.ncbi.nlm.nih.gov/articles/PMC10700660/). The 2021 paper reported 362,186 nodes and 802,949 relations, probably an earlier version — [SciTePress 2021](https://www.scitepress.org/PublishedPapers/2021/107141/107141.pdf).
- **iKraph**: Zhang et al., "A comprehensive large-scale biomedical knowledge graph for AI-powered data-driven biomedical research," Nat Mach Intell 7(4):602-614 (2025). Authors are from Insilicom and Florida State University — [NSF PAR](https://par.nsf.gov/biblio/10589820-comprehensive-large-scale-biomedical-knowledge-graph-ai-powered-data-driven-biomedical-research). It was extracted from PubMed abstracts (May 2023 cutoff) with a model that predicts relation direction, giving a "causal" KG — [bioRxiv 2023.10.13.562216](https://www.biorxiv.org/content/10.1101/2023.10.13.562216.full.pdf). It has ~31M unique relations among 10.7M entities, enriched with 40 public databases. About one-third of its early-2020 COVID-19 repurposing predictions were later supported by trials or publications — [Bits in Bio summary](https://bitsinbio.substack.com/p/bits-in-bio-weekly-april-8th-2025). The extraction pipeline won the 2022 LitCoin NLP Challenge — [PMC10760044](https://pmc.ncbi.nlm.nih.gov/articles/PMC10760044).
- **PubTator3**: Wei et al., NAR 2024 (web server issue). More than 1.6 billion entity annotations (4.6M unique identifiers) and 33 million relations (8.8M unique pairs) over ~36M PubMed abstracts and ~6M PMC OA full texts, with 12 relation types — [PMC11223843](https://pmc.ncbi.nlm.nih.gov/articles/PMC11223843); [arXiv 2401.11048](https://arxiv.org/pdf/2401.11048).
- **SemMedDB**: SemRep-extracted subject-predicate-object predications. The 2012 paper reported ~57.6M predications from 21M citations — [Kilicoglu et al., Bioinformatics 2012, PMC3509487](https://pmc.ncbi.nlm.nih.gov/articles/PMC3509487). Release semmedVER31_R (to 31 Dec 2017) has 93,876,632 predications from 27,851,419 citations — [NLM SemMedDB download](https://ii.nlm.nih.gov/SemRep_SemMedDB_SKR/SemMedDB/SemMedDB_download.shtml.2019.10.22). A secondary source claims more than 130M predications from more than 37M citations (not verified against NLM). SemMedDB is a core input to RTX-KG2 — [Wood et al. 2022](https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-022-04932-3).
- **Monarch KG**: build v0.5.0 (Feb 2025) has ~1.12M nodes (17 types) and ~8.91M edges (32 types) — ["Why we need all the organisms…", arXiv 2509.18050](https://arxiv.org/pdf/2509.18050). An awesome-list entry gives 862,115 nodes and 11,412,471 edges from 33 resources with monthly updates (version unclear) — [ecosyste.ms awesome list](https://awesome.ecosyste.ms/projects/9641510). Overview: [monarchinitiative.org](https://monarchinitiative.org/overview).
- **KG-Hub and KG-COVID-19**: KG-Hub is a platform for building and exchanging biological KGs. It uses a Biolink-compliant ETL pattern with versioned builds and stable URLs, and covers COVID-19, drug repurposing and rare disease — [Caufield et al., Bioinformatics 2023; arXiv 2302.10800](https://arxiv.org/abs/2302.10800v1). KG-COVID-19 is a KG-Hub instance for COVID-19 response under BSD-3 — [LinkML registry](https://linkml.io/linkml-registry/details/Knowledge-Graph-Hub_kg-covid-19/). The original paper is Reese et al., "KG-COVID-19: a framework to produce customized knowledge graphs for COVID-19 response," Patterns 2021 — [doi:10.1016/j.patter.2020.100155](https://doi.org/10.1016/j.patter.2020.100155) [not re-verified this session].
- **Wikidata (life-sciences subset)**: Waagmeester et al., "Wikidata as a knowledge graph for the life sciences," eLife 2020 — [elifesciences.org/articles/52614](https://elifesciences.org/articles/52614) [not re-verified this session; no current counts gathered].
- **Bio2RDF**: Belleau et al., JBI 2008; Release 2 by Callahan et al., ESWC 2013 (~11B triples from 19 datasets) — [Bio2RDF](https://bio2rdf.org/) [not re-verified this session].
- **EHR-derived KGs**:
  - ARCH (Aggregated naRrative Codified Health): Gan, Cai, Lu, Cho, Liao et al., JBI 162:104761 (Feb 2025). Built from 12.5M VA patients, it covers more than 60,000 codified and NLP EHR concepts using sparse embedding regression to remove indirect links. AUCs for similar pairs: 0.926 (codified) and 0.861 (NLP); for related pairs: 0.810 (codified) and 0.843 (NLP). It stratified Alzheimer's patients into two subgroups with different mortality — [PubMed 39863245](https://pubmed.ncbi.nlm.nih.gov/39863245/); [medRxiv 2023.05.14.23289955](https://www.medrxiv.org/content/10.1101/2023.05.14.23289955v1).
  - KESER, the precursor method: Hong et al., npj Digital Medicine 2021 — [PMC10246054 / medRxiv listing](https://pmc.ncbi.nlm.nih.gov/articles/PMC10246054).
- **CTKG (Clinical Trials KG)**: a KG of ClinicalTrials.gov — [Chen et al., Sci Rep 2022, PMC8933553](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8933553/).

### Inferences
- Two interoperability "ecosystems" dominate: (a) the US NCATS Translator / Biolink / KG-Hub / Monarch family (property-graph and KGX TSV/JSON exchange), and (b) Semantic Web / Linked Data resources (Bio2RDF, Wikidata, OREGANO's SPARQL endpoint, FHIR RDF). Many ML-oriented KGs (PrimeKG, DRKG, Hetionet) are distributed as flat files for embedding training rather than as queryable RDF.
- Literature-derived KGs (PubTator3, SemMedDB, iKraph) are one to two orders of magnitude larger in relation count than curated KGs, but carry extraction noise. Curated KGs are smaller but more reliable.
- Node-count discrepancies (CKG 16M vs 20M; Monarch 1.12M vs 862K; RTX-KG2 10.2M vs 6.4M vs 4.1M) come from versioning and from whether a build is canonicalized (synonyms merged). Slides should always state the version and build.

### Gaps
- No verified up-to-date (2026) counts for RTX-KG2, SemMedDB, KG-COVID-19, Wikidata medical subset, or Bio2RDF.
- UMLS-as-graph: no figures gathered this session. UMLS Metathesaurus releases (e.g., 2024AA/2025AA) contain several million concepts; check the NLM release notes.
- The DRKG and Hetionet counts are from memory of the primary sources and were not re-fetched.

## 2. Construction approaches

### Takeaway
Construction combines (1) ontology- and schema-driven integration (Biolink Model, OBO ontologies, LinkML, KGX), (2) literature mining (NER/RE pipelines: SemRep, PubTator3, iKraph, now increasingly LLM-based), (3) identifier normalization and entity resolution (Translator Node Normalization, RTX-KG2 canonicalization), and (4) EHR-to-KG pipelines. The EHR pipelines are either standards-based (FHIR RDF, OMOP-to-RDF via R2RML/Ontop) or statistical (co-occurrence and embedding KGs such as ARCH/KESER).

### Cited Findings
- **Ontology-driven / schema alignment**: SPOKE is built on 11 ontologies — [Morris 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9940622/). CKG uses 9 ontologies — [Mendeley](https://data.mendeley.com/datasets/mrcf7f4tc2). RTX-KG2 maps its 70 sources onto the Biolink Model, giving 77 predicate types — [Wood 2022](https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-022-04932-3). KG-Hub uses a Biolink-compliant ETL pattern with versioned builds — [Caufield 2023](https://arxiv.org/abs/2302.10800v1).
- **Entity resolution / canonicalization**: RTX-KG2 is released in a pre-canonicalized form and a canonicalized form with synonyms merged (6.4M nodes after merging) — [Wood 2022](https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-022-04932-3). Translator lists Node Normalization as a core component — [Fecho et al. 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707).
- **NER/RE from literature**: PubTator3 runs AI models for 6 entity types and 12 relation types across about 42M documents — [PMC11223843](https://pmc.ncbi.nlm.nih.gov/articles/PMC11223843). SemMedDB uses SemRep's rule-based UMLS-typed predications — [PMC3509487](https://pmc.ncbi.nlm.nih.gov/articles/PMC3509487). iKraph uses the LitCoin-winning NER/RE pipeline plus a relation-direction (causal) model — [bioRxiv](https://www.biorxiv.org/content/10.1101/2023.10.13.562216.full.pdf); [PMC10760044](https://pmc.ncbi.nlm.nih.gov/articles/PMC10760044).
- **LLM-based extraction**: PubTator 3.0 is described as "AI-powered" and is used with GPT-4 to augment literature QA — [arXiv 2401.11048](https://arxiv.org/pdf/2401.11048). LLM-based KG construction is covered in the 2025 surveys — [Lu et al., arXiv 2501.11632](https://arxiv.org/pdf/2501.11632); [JBI 2025 review, doi:10.1016/j.jbi.2025.104861](https://vivo.weill.cornell.edu/display/pubid40712809). (Depth is deferred to the LLM+KG researcher.)
- **EHR-to-KG (standards-based)**:
  - FHIR-Ontop-OMOP (JBI 2022) exposes an OMOP CDM database as a virtual KG in FHIR RDF through Ontop OBDA. It implements more than 100 data-element mappings from 11 OMOP tables to 11 FHIR resources. RDF for 100 patients was fully conformant with FHIR RDF, and SPARQL counts matched SQL counts on MIMIC — [PMC9561043](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9561043/).
  - Chytas et al. (MIE 2024) map OMOP CDM v5.4 to RDF with R2RML (Turtle), tested on MIMIC-IV OMOP. They note that no actively maintained full OMOP-to-RDF mapping existed — [SHTI240674](https://ebooks.iospress.nl/pdf/doi/10.3233/SHTI240674); [AUTH](https://intelligence.csd.auth.gr/publication/mapping-omop-cdm-to-rdf-bringing-real-world-data-to-the-semantic-web-realm/).
  - The reverse direction, FHIR to OMOP with data lineage, follows the HL7 FHIR-to-OMOP IG — [OHDSI 2025 symposium, Berk et al.](https://www.ohdsi.org/wp-content/uploads/2025/10/110_berk_benjamin_fhir-omop-data-lineage_2025symposium_REPORT-Benjamin-Berk.pdf).
- **EHR-to-KG (statistical)**: ARCH builds a sparse KG of more than 60K concepts from co-occurrence embeddings over 12.5M VA patients — [PubMed 39863245](https://pubmed.ncbi.nlm.nih.gov/39863245/).
- **Provenance**: RTX-KG2 edges carry `knowledge_source` and `publications_info`, and nodes carry `provided_by` — [Wood 2022 tables](https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-022-04932-3/tables/5). Translator results come with supporting paths as evidence (for example, 9 supporting paths for etoposide in use case 1) — [Fecho 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707). Every Cure tracks primary knowledge sources ("infores") per edge — [Every Cure KG primary knowledge sources](https://docs.dev.everycure.org/releases/primary_knowledge_sources/).

### Inferences
- In practice, Biolink "infores" plus edge-level `knowledge_source` attributes play the role that PROV-O or nanopublications play in the Semantic Web stack. Mapping Biolink provenance to PROV-O is an interoperability opportunity relevant to this project.
- OMOP-to-RDF is still fragmented, with mostly research prototypes. Virtual KGs (OBDA/Ontop) avoid copying patient data and suit privacy-sensitive settings.

### Gaps
- No peer-reviewed figures were collected this session on nanopublication use in biomedical KGs (e.g., Kuhn et al.; the "Knowledge Pixels" / Nanodash work). These need a separate lookup.
- OMOP2OBO and PheKnowLator (Callahan et al.) are relevant ontology-grounded EHR-to-KG tools, but their details were not verified this session.

## 3. Applications

### Takeaway
Drug repurposing is the most mature and most validated application (Hetionet/Rephetio, DRKG, TxGNN on PrimeKG, iKraph, Translator, Every Cure). EHR-linked KGs support phenotyping and patient stratification (SPOKE with UCSF EHRs; ARCH). Rare-disease use (Monarch, Translator) and proteomics interpretation (CKG) are established. Real-world clinical decision support remains mostly at pilot stage.

### Cited Findings
- **Drug repurposing**: TxGNN does zero-shot indication and contraindication prediction for diseases without treatments — [Nat Biomed Eng commentary](https://www.nature.com/articles/s41551-025-01598-z); [Nature Medicine 2024](https://www.nature.com/articles/s41591-024-03233-x). About one-third of iKraph's early-2020 COVID-19 repurposing predictions were later supported — [Bits in Bio](https://bitsinbio.substack.com/p/bits-in-bio-weekly-april-8th-2025). OREGANO was designed for drug-target link prediction with natural compounds — [PMC10700660](https://pmc.ncbi.nlm.nih.gov/articles/PMC10700660/). Every Cure uses RTX-KG2 and other Translator KGs in its repurposing pipeline — [Every Cure data](https://data.dev.everycure.org/versions/v0.15.37/evidence/Knowledge%20Graphs/rtx-kg2).
- **Rare disease**: Translator's use case 1 suggested therapeutics for a rare disease (900 results filtered to 6) — [Fecho 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707). Monarch KG supports cross-species mechanism discovery — [arXiv 2509.18050](https://arxiv.org/pdf/2509.18050).
- **Model-organism validation**: in Translator's CAMSAP1 screen, 4 of 6 suggested drugs affected the mutant phenotype — [Fecho 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707).
- **Patient phenotyping / similarity**: ARCH classified Alzheimer's patients into two subgroups with different mortality — [PubMed 39863245](https://pubmed.ncbi.nlm.nih.gov/39863245/). SPOKE-EHR embedding ("SPOKEsigs") is used for prodromal MS detection (Nelson et al., JAMIA 2022) — [Baranzini lab data science](https://baranzinilab.ucsf.edu/data-science) [primary paper details not re-verified this session].
- **Clinical proteomics interpretation**: CKG — [Santos 2022](https://www.nature.com/articles/s41587-021-01145-6).
- **Clinical decision support**:
  - Shang et al. (JMIR 2024) built a multicenter EHR-oriented KG system in Chinese hospitals. Each site standardizes its data to the OMOP vocabulary, reasons locally and shares only intermediate findings — [PMC11259764](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11259764/); [JMIR 2024;26:e54263](https://www.jmir.org/2024/1/e54263).
  - The Montefiore PALM KG (with Franz Inc. and Intel) drew on more than 180 taxonomies. It predicted prolonged ventilation with more than 70% likelihood up to 48h ahead (2018 conference paper) — [CEUR Vol-2180 paper 78](https://ceur-ws.org/Vol-2180/paper-78.pdf).
- **Epidemic intelligence (COVID-19)**: KG-COVID-19 — [LinkML registry](https://linkml.io/linkml-registry/details/Knowledge-Graph-Hub_kg-covid-19/). DRKG includes COVID-19 literature edges — [DRKG GitHub](https://github.com/gnn4dr/DRKG).
- **Question answering / literature search**: PubTator3 search is augmented with GPT-4 — [arXiv 2401.11048](https://arxiv.org/pdf/2401.11048). Translator's UI offers five templated question types — [Fecho 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707).
- **Survey framing**: precision medicine, drug discovery and scientific research — [Lu et al. 2025](https://arxiv.org/pdf/2501.11632). Basic research, pharmaceutical R&D and clinical decision support — [JBI 2025 review](https://vivo.weill.cornell.edu/display/pubid40712809).

### Inferences
- The evidence for drug repurposing is mostly retrospective (literature or trial support of predictions) plus a few wet-lab or model-organism validations. Prospective clinical validation is rare.
- Pharmacovigilance and public-health surveillance applications exist in the literature but were not specifically sourced here.

### Gaps
- No sourced quantitative results this session for pharmacovigilance KGs (e.g., adverse drug event prediction) or public-health surveillance KGs.
- No verified TxGNN clinical case evaluations were fetched.

## 4. Methods (embeddings, GNNs, reasoning, federated querying, privacy)

### Takeaway
Link prediction with KG embeddings (TransE, ComplEx, RotatE, DistMult) and GNNs (R-GCN in TxGNN; DGL-KE for DRKG) dominates the ML side. Path-based and rule-based reasoning (Translator ARAs, Hetionet metapaths) supports explainability. Federated or privacy-preserving approaches are emerging, mainly as "reason locally, share intermediate results" or as virtual KGs over local databases.

### Cited Findings
- TxGNN uses R-GCN over PrimeKG for zero-shot inference — [Nat Biomed Eng s41551-025-01598-z](https://www.nature.com/articles/s41551-025-01598-z).
- Bonner et al. assessed five KGE models on two public drug-discovery KGs and released their code (astrazeneca/kgem-in-drug-discovery) — ["Understanding the Performance of Knowledge Graph Embeddings in Drug Discovery," arXiv 2105.10488](https://arxiv.org/abs/2105.10488v2).
- Translator architecture: Knowledge Providers (KPs) aggregate domain data, and Autonomous Relay Agents (ARAs) choose KPs, reason, rank and explain results. The components communicate through TRAPI using the Biolink Model — [Fecho 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707); [RTX GitHub](https://www.github.com/RTXteam/RTX).
- ARCH uses sparse embedding regression to remove indirect links when building an EHR KG — [PubMed 39863245](https://pubmed.ncbi.nlm.nih.gov/39863245/).
- Federated / privacy-preserving designs:
  - Shang et al.'s multicenter system reasons locally and shares only intermediate findings, never raw EHRs — [PMC11259764](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11259764/).
  - FHIR-Ontop-OMOP provides a virtual SPARQL-queryable KG without materializing triples — [PMC9561043](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9561043/).
  - OREGANO publishes a SPARQL endpoint, which makes federated SPARQL possible — [Zenodo](https://zenodo.org/records/10103842).
- Continual learning on evolving KGs: the PrimeKG-CL benchmark (2026) has a link-prediction track with filtered MRR over more than 129K entities, averaged over 5 seeds — [arXiv 2605.10529](https://arxiv.org/pdf/2605.10529).

### Inferences
- OWL-reasoner-based approaches are far less common in large biomedical KGs than in clinical terminologies (SNOMED CT), because KGs at the scale of millions of nodes are usually property graphs. Ontology reasoning tends to happen upstream (e.g., closure over class hierarchies in KGX/RTX-KG2).

### Gaps
- No sourced quantitative comparison this session of federated SPARQL performance on biomedical endpoints, or of federated learning over KGs.
- OWL reasoning at KG scale (e.g., ELK over SNOMED or OBO) was not sourced.

## 5. Evaluation, benchmarks, reproducibility, and real-world deployments

### Takeaway
Evaluation is mostly link-prediction metrics (MRR, Hits@k) on time-agnostic random splits, which inflates results. Newer work stresses zero-shot or disease-held-out splits (TxGNN), continual or temporal splits (PrimeKG-CL), and case-study validation (Translator). Reproducibility varies: Hetionet is the best documented; KGE reproducibility in general is weak. Peer-reviewed evidence of production deployments in health systems is thin.

### Cited Findings
- Hetionet has the highest documentation quality among the drug-discovery KGs reviewed. PrimeKG is in the middle: static CSVs, but rebuildable — [arXiv 2608.08927](https://arxiv.org/pdf/2608.08927).
- A review of drug-discovery KG datasets and their characteristics — [Bonner et al., "A Review of Biomedical Datasets Relating to Drug Discovery: A Knowledge Graph Perspective," Briefings in Bioinformatics 2022; arXiv 2102.10062](https://arxiv.org/pdf/2102.10062).
- A reproducibility study of four KGE models (CompGCN, NodePiece, PairRE, TorusE) concluded that reproducibility is a significant challenge — [CEUR Text2KG paper](https://ceurspt.wikidata.dbis.rwth-aachen.de/Vol-3447/Text2KG_Paper_5.cermine).
- PrimeKG-CL provides a continual-learning benchmark with open data, pipeline, baselines and splits — [arXiv 2605.10529](https://arxiv.org/pdf/2605.10529).
- The Translator 2025 release evaluates through use-case walkthroughs, not formal metrics — [PMC12241707](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707).
- ARCH reports AUC against curated concept-pair relationships: 0.926 / 0.861 for similar pairs and 0.810 / 0.843 for related pairs — [PubMed 39863245](https://pubmed.ncbi.nlm.nih.gov/39863245/).
- **Deployments**:
  - US VA: ARCH was built from 12.5M VA patients — [PubMed 39863245](https://pubmed.ncbi.nlm.nih.gov/39863245/).
  - UCSF: SPOKE is linked to UCSF EHRs — [Baranzini lab](https://baranzinilab.ucsf.edu/data-science).
  - Montefiore: PALM — [CEUR Vol-2180](https://ceur-ws.org/Vol-2180/paper-78.pdf).
  - Chinese multicenter CDS — [JMIR 2024](https://www.jmir.org/2024/1/e54263).
  - Rigshospitalet / University of Copenhagen: CKG, an affiliation of the Santos et al. authors — [research.regionh.dk](https://research.regionh.dk/da/publications/a-knowledge-graph-to-interpret-clinical-proteomics-data/).
  - Beijing Anding Hospital: DepressionKG, planned for psychiatric-ward deployment (a plan, not a result) — [VU research portal](https://research.vu.nl/en/publications/0a3a2ec2-6854-4833-9a2c-a93455e0e36f).
  - NHS: a vendor blog claims Palantir Foundry is used across the NHS as a "federated knowledge graph". This is unverified secondary material and should not be relied on — [metavert.io](https://metavert.io/knowledge-graphs-for-healthcare).
- A scoping review assessed how often KG findings had been tested or validated in the real world — [medRxiv 2023.12.13.23299844](https://www.medrxiv.org/content/10.1101/2023.12.13.23299844.full.pdf).

### Inferences
- Validated, peer-reviewed deployments of KG-based CDS integrated into clinical workflows are rare. Most "deployments" are research infrastructure (VA, UCSF) or pilots.

### Gaps
- No peer-reviewed KG deployment evidence was found for Mayo Clinic, Charité or Helsinki (HUS) in this pass. Targeted searches per institution are needed.
- Standard benchmark datasets (ogbl-biokg, OpenBioLink, BioKG, Hetionet splits) were not sourced quantitatively this session.

## 6. Open challenges

### Takeaway
Recurring challenges include version drift and inconsistent statistics, extraction noise in literature KGs, incompleteness and bias toward well-studied genes and diseases, weak reproducibility of embedding results, limited real-world validation, privacy constraints on patient-level KGs, mixed licensing of upstream sources, and the cost of keeping KGs current.

### Cited Findings
- **Currency and versioning**: SPOKE reloads sources weekly — [Morris 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9940622/). Monarch updates monthly — [awesome list](https://awesome.ecosyste.ms/projects/9641510). PrimeKG is static CSV — [arXiv 2608.08927](https://arxiv.org/pdf/2608.08927). PrimeKG-CL explicitly targets evolving KGs — [arXiv 2605.10529](https://arxiv.org/pdf/2605.10529).
- **Inconsistent reported statistics across versions**: see the CKG, Monarch, RTX-KG2 and OREGANO discrepancies in section 1 (sources cited there).
- **Data quality / extraction noise**: work characterizing "apparent contradictions" in SemMedDB — [Illinois Experts listing](https://experts.illinois.edu/en/publications/towards-a-characterization-of-apparent-contradictions-in-the-biom/). Vulnerability of medical AI and KGs to predatory-science literature — [arXiv 2203.06245](https://arxiv.org/pdf/2203.06245).
- **Reproducibility**: [CEUR Text2KG](https://ceurspt.wikidata.dbis.rwth-aachen.de/Vol-3447/Text2KG_Paper_5.cermine); the Bonner code repository needs manual environment setup — [arXiv 2608.08927](https://arxiv.org/pdf/2608.08927).
- **Privacy**: drives designs that keep raw EHRs local — [Shang et al. JMIR 2024](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11259764/).
- **Interoperability of OMOP and RDF**: no actively maintained full OMOP-to-RDF mapping — [Chytas et al. MIE 2024](https://ebooks.iospress.nl/pdf/doi/10.3233/SHTI240674).
- **Licensing**: KG-COVID-19 is BSD-3 — [LinkML registry](https://linkml.io/linkml-registry/details/Knowledge-Graph-Hub_kg-covid-19/). RTX-KG2 includes UMLS and DrugBank, which carry their own licence restrictions — [Wood 2022](https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-022-04932-3).
- **Survey-identified challenges**, including LLM synergy and open problems — [JBI 2025 review](https://vivo.weill.cornell.edu/display/pubid40712809); [Lu et al. 2025](https://arxiv.org/pdf/2501.11632).

### Inferences
- Because integrated KGs inherit restrictive licences (UMLS, DrugBank, OMIM), redistributable "open" subsets are often smaller than research builds. This is a key reason for the CSV-only and canonicalized variants.
- Explainability is addressed mainly through path-based evidence (Translator supporting paths; TxGNN explanations), not formal logical justification.

### Gaps
- No quantitative bias studies (e.g., gene-popularity bias in link prediction) were sourced this session.
- Scalability benchmarks for triple stores vs property graphs on biomedical KGs were not sourced.

## 7. Key recent surveys (2022-2026)

### Takeaway
Core recent reviews are the JBI 2025 healthcare KG review, Lu et al.'s 2025 biomedical KG survey (arXiv), the Bonner et al. drug-discovery KG dataset review (Brief Bioinform 2022), and a 2023 scoping review of real-world validation. A 2026 software-engineering view of KG composition adds reproducibility and documentation analysis.

### Cited Findings
- "A review on knowledge graphs for healthcare: Resources, applications, and promises," J Biomed Inform 169 (2025), doi:10.1016/j.jbi.2025.104861. It covers HKG construction, use, basic research, pharma R&D, CDS and the HKG+LLM synergy — [Weill Cornell VIVO](https://vivo.weill.cornell.edu/display/pubid40712809); preprint [arXiv 2306.04802](https://arxiv.org/html/2306.04802v5) (Cui et al.).
- Lu et al., "Biomedical Knowledge Graph: A Survey of Domains, Tasks, and Real-World Applications," arXiv Jan 2025 — [arXiv 2501.11632](https://arxiv.org/pdf/2501.11632).
- Bonner et al., "A Review of Biomedical Datasets Relating to Drug Discovery: A Knowledge Graph Perspective," Briefings in Bioinformatics 2022 — [arXiv 2102.10062](https://arxiv.org/pdf/2102.10062).
- Bonner et al., "Understanding the Performance of Knowledge Graph Embeddings in Drug Discovery," Artificial Intelligence in the Life Sciences 2022 — [arXiv 2105.10488](https://arxiv.org/abs/2105.10488v2).
- "Scoping review of knowledge graph applications in biomedical and healthcare sciences," medRxiv Dec 2023 — [medRxiv](https://www.medrxiv.org/content/10.1101/2023.12.13.23299844.full.pdf).
- "Biomedical Knowledge Composition: A Software Engineering Perspective," arXiv 2608.08927 (2026) — [arXiv](https://arxiv.org/pdf/2608.08927).
- Unni et al., Biolink Model, Clin Transl Sci 2022 — [arXiv 2203.13906](https://arxiv.org/pdf/2203.13906). Fecho, Glusman et al., Translator public release, Clin Transl Sci 2025 — [PMC12241707](https://pmc.ncbi.nlm.nih.gov/articles/PMC12241707).

### Inferences
- A 2026 survey on medical-KG applications appears on aggregator sites (chatpaper), but its date could not be verified, so it was excluded.

### Gaps
- No surveys from npj Digital Medicine or Semantic Web Journal (2022-2026) specifically on healthcare KGs were verified this session. Nicholson & Greene (CSBJ 2020) and MacLean (2021) are older background.
