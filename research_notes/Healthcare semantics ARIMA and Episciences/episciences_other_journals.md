# Episciences journals other than ARIMA: semantic interoperability, ontologies, KGs, FAIR, and health informatics

Method note (applies to all sections): rather than relying on per-journal search pages, the complete Episciences OAI-PMH feed (`https://oai.episciences.org/?verb=ListRecords&metadataPrefix=oai_dc&set=journal`) was harvested on 2026-10-28. It contained 8,328 records across 41 journals with published papers (47 OAI sets / 47 journals in `https://api.episciences.org/api/journals/`). Titles, subjects and abstracts were then filtered with English and French keyword sets. ARIMA (281 records) was excluded as instructed. Every paper below was seen in that metadata, and each URL is the Episciences landing page. DOIs come from the OAI `dc:identifier`. Note that Episciences DOIs use the *paperid*, which can differ from the landing-page *docid* (for example, page /9998 has DOI 10.46298/jdmdh.9251). Earlier notes in `research_notes/Healthcare semantic interoperability and KGs/` contain no mention of Episciences, ARIMA, JDMDH, JIMIS or LMCS, so nothing here duplicates them.

## Q1. Which Episciences journals publish in this area?

### Takeaway
Outside ARIMA, Episciences has **no dedicated semantic-web or health-informatics journal**. Relevant work is spread thinly across six venues. **JDMDH** covers applied ontologies, KGs and linked data, mostly in digital humanities. **LMCS** covers description-logic and ontology-mediated-query theory. **Transformations (DARIAH)**, **ElPub** and **Data & Corpus** cover FAIR, Wikidata/Wikibase and metadata infrastructure. **JIMIS** covers research-data infrastructure and Africa digital agriculture. Three journals are health-oriented: PSPA, FAJPC (primary care) and RASPA (African animal health). None of these three publishes semantic or terminology work.

### Cited Findings
- The Episciences API lists 47 journals: dmtcs, jdmdh, jips, hrj, jimis, lmcs, epiga, arima, slovo, societes-plurielles, arcs, elpub, jnsao, epidemes, mos, gcc, jtcam, cst, asrm, fi, mna, eid, ocnmp, theoretics, jpe, cm, entics, pspa, rdm, ops, raspa, afm, mbj, compositionality, transformations, jodakiss, dc, jsedi, toc, jsat, jonas, jfp, mss, detours, jft, fajpc and mscs — [Episciences API journals](https://api.episciences.org/api/journals/?pagination=false)
- Several candidate venues named in the brief are not on Episciences. "Revue Ouverte d'Intelligence Artificielle (ROIA)", any TAL/NLP journal and any epidemiology/biostatistics journal are absent from the API list. The only African-titled journals are ARIMA and **RASPA – Revue africaine de santé et de productions animales** — [Episciences API journals](https://api.episciences.org/api/journals/?pagination=false)
- The JDMDH API reports 178 items (publication years 2014–2026), which matches the OAI harvest — [Episciences API papers?rvcode=jdmdh](https://api.episciences.org/api/papers/?rvcode=jdmdh&itemsPerPage=1)
- Record counts per journal in the OAI harvest:
  - dmtcs 2,255; lmcs 1,683; eid 622; mbj 508; cst 462; cm 302; arima 281
  - jdmdh 178; fi 154; entics 90; theoretics 86; jimis 72; elpub 70; jips 42
  - pspa 36; raspa 26; transformations 24; fajpc 21; dc 17; jodakiss 5
  - Source: [Episciences OAI-PMH](https://oai.episciences.org/?verb=ListSets)
- Approximate counts of semantic or FAIR keyword hits per journal (ontology/KG/linked data/RDF/OWL/SPARQL/DL/interoperability/FAIR/metadata/thesaurus/terminology, after removing obvious false positives):
  - LMCS ~25 (DL/OMQ theory)
  - JDMDH ~15
  - Transformations ~14
  - ElPub ~12
  - Data & Corpus 7
  - JIMIS 1
  - Note: JPE matches refer to philosophical "ontology" only, so they are not relevant.
  - Source: [Episciences OAI-PMH](https://oai.episciences.org/)
- **There were zero hits for SNOMED, FHIR, HL7, ICD, "electronic health record" as an informatics topic, "clinical knowledge graph", or "biomedical ontology" as a primary topic** in any non-ARIMA journal. The sole biomedical-ontology mention is the motivation sentence in LMCS "Unification in the Description Logic EL" — [LMCS 1106](https://lmcs.episciences.org/1106)
- Health-themed journals exist but are clinical or social-science oriented:
  - [PSPA – Le Partenariat de soin avec le patient](https://pspa.episciences.org/14152): 36 records on patient partnership.
  - [FAJPC – French Academic Journal of Primary Care](https://fajpc.episciences.org/18613): 21 records from 2026.
  - [RASPA](https://raspa.episciences.org/15345): 26 records on veterinary and animal health in Africa.
  - [EID – Environnement, Ingénierie & Développement](https://eid.episciences.org/): 622 records, including African hospital-waste and environmental-health studies. That EID URL is the journal home and was not opened. A record example is the 2016 hospital-waste study in Kinshasa (RDC) found in the OAI harvest.

### Inferences
- Taken together, the Episciences diamond-OA ecosystem has a gap for health semantic-interoperability research. ARIMA is the only venue there combining African informatics with potential health or semantic content. JDMDH and LMCS are the realistic secondary venues for KG/ontology methods and DL reasoning papers respectively.
- RASPA and FAJPC/PSPA are possible *application-side* venues, for One Health surveillance and primary care. They currently carry no data-standards content, so a semantic paper submitted there would be novel but may be out of scope for reviewers.

### Gaps
- The harvest covers only papers published on Episciences. Submissions under review and papers in journals that left Episciences (for example, earlier JDMDH-era volumes hosted elsewhere) are not included.
- The OAI `dc:date` may reflect the Episciences publication date rather than the original HAL or arXiv deposit date.
- Author affiliations are not in the OAI metadata. They were checked only for the African-relevant items noted below.

## Q2. Which papers address health ontologies, clinical/biomedical KGs, FHIR/SNOMED/ICD, health data integration, epidemiological surveillance, FAIR health data, medical NLP or terminology?

### Takeaway
No paper outside ARIMA addresses FHIR, SNOMED, ICD or clinical KGs directly. The closest health-relevant items are:
- (a) LMCS formal verification of interoperable medical-device timing;
- (b) JDMDH text mining and annotation of historical plague outbreak reports, a proto-surveillance corpus;
- (c) a Tunisian JIPS paper on a KDD-based decision-support system against nosocomial infections;
- (d) an ElPub design for publishing patient-curated private health data;
- (e) a PSPA qualitative study of EHR (*Dossier Médical Partagé*) use with migrants.

### Cited Findings (inventory)

| # | Journal | Title | Authors | Year | URL / DOI | Summary | Maturity | Africa |
|---|---|---|---|---|---|---|---|---|
| H1 | LMCS | Specification and Verification of Timing Properties in Interoperable Medical Systems | Zarneshan, Ghassemi, Khamespanah, Sirjani, Hatcliff | 2022 | [lmcs/9639](https://lmcs.episciences.org/9639), doi:10.46298/lmcs-18(2:13)2022 | Addresses dynamic point-of-care composition of medical devices and apps using communication patterns. Local timing properties are formally specified in Timed Rebeca to check their interaction with network latency. This is interoperability at the device and middleware level, not the semantic level. | prototype (formal model) | no |
| H2 | JDMDH | Plague Dot Text: Text mining and annotation of outbreak reports of the Third Plague Pandemic (1894-1952) | Casey, Bennett, Tobin, Grover, Walker, Engelmann, Alex | 2021 | [jdmdh/7105](https://jdmdh.episciences.org/7105), doi:10.46298/jdmdh.6071 | Builds a corpus of more than 100 historical outbreak reports with improved OCR, entity identification and manual annotation, searchable via Solr. The aim is "structured accounts" of epidemiological concepts such as causation. This is historical medical NLP that is relevant to surveillance-text structuring. | prototype (exploratory corpus) | partial (the reports are global, but there is no African focus in the abstract) |
| H3 | JIPS | Démarche centrée utilisateur pour la conception de SIAD basés sur un processus d'ECD, application dans le domaine de la santé | Ltifi, Ben Ayed, Kolski, Alimi | 2014 | [jips/57](https://jips.episciences.org/57), doi:10.46298/jips.57 | Integrates knowledge-discovery-from-data (KDD) steps into a user-centred "U-model" for developing a decision support system (DSS). The application is fighting nosocomial infections in hospital. The affiliations are REGIM Sfax and ENIS Sfax (Tunisia) plus LAMIH/Lille (France). | prototype | **yes (Tunisia)** |
| H4 | ElPub | Publishing Authentic, Private, Personal Data About Service Quality of Healthcare for Pain | Pennefather, Suhanic, Lakha, Fels | 2018 | [elpub/4623](https://elpub.episciences.org/4623), doi:10.4000/proceedings.elpub.2018.15 | Proposes an inclusive systemic design: a patient-owned "digital scrapbook" of pain-care records, stored and analysed via distributed ledgers. Derived data would be published as a common-pool resource under polycentric governance. | theoretical/design | no |
| H5 | PSPA | Implementation of the Shared Medical Record in access to care and support for migrants in general practice | Dupety, Hurpez, Barbaroux | 2021 | [pspa/14152](https://pspa.episciences.org/14152), doi:10.46298/pspa.14152 | A qualitative study (24 participants) of migrants and GPs in France on use of the EHR (DMP). Participants saw it as beneficial but hard to use given the realities of migrant life. Socio-technical, not semantic. | empirical study (deployed system) | no (France; migrant population) |
| H6 | ARCS | Social network analysis applied to healthcare data: inventory, discussion and perspectives | Gandré | 2019 | [arcs/9168](https://arcs.episciences.org/9168), doi:10.46298/arcs.9168 | Report of the Araqnée study day on network analysis applied to health data (graph analytics on health data, non-semantic). Companion item: [arcs/9171](https://arcs.episciences.org/9171) on health-care provider networks (Sunbelt 2018). | report | no |
| H7 | PSPA | Patient partnership and new technologies: towards improved medical care? | Claessens, Verkest, Erbstein | 2025 | [pspa/16698](https://pspa.episciences.org/16698), doi:10.46298/pspa.15685 | A SWOT-style matrix analysis of e-health, AI and health platforms with respect to patient engagement. Calls for regulation and digital literacy. | theoretical | no |
| H8 | PSPA | Patient participation: challenges and issues of co-innovation in connected health | Mbanza | 2022 | [pspa/14154](https://pspa.episciences.org/14154), doi:10.46298/pspa.14154 | A sociological review of obstacles to patient participation in "intelligent" connected-health innovation, including opacity of networked solutions. | theoretical | no |
| H9 | RASPA | Use of epidemiological tools in the evaluation of six empirical methods of pregnancy diagnosis in mares in Senegal: a pilot study | Diouf N.D., Barro, Diouf O.C., Diarra M., Ndiaye, Ba, Faye, Akakpo | 2025 | [raspa/15345](https://raspa.episciences.org/15345), doi:10.46298/raspa.13534 | Sensitivity and specificity of six traditional diagnosis methods against ultrasound on 100 mares (Kebemer, Senegal). Veterinary epidemiology with no data-standards content. Included as an example of RASPA's One Health / African animal-health scope. | pilot | **yes (Senegal)** |

- RASPA also publishes African veterinary-epidemiology field studies:
  - Crimean-Congo haemorrhagic fever in Mauritania: [raspa/16296](https://raspa.episciences.org/16296)
  - African swine fever in Central African Republic: [raspa/16804](https://raspa.episciences.org/16804)
  - Bovine brucellosis in Togo: [raspa/15551](https://raspa.episciences.org/15551)
  - *M. bovis*-infected meat risk in Saint-Louis, Senegal: [raspa/17364](https://raspa.episciences.org/17364)
  - None involves surveillance-data interoperability. Titles come from OAI metadata, and these pages were not opened individually.
- Two FAIR / research-data-infrastructure papers are relevant as methodological analogues for FAIR health data. Neither is health-specific.
  - JIMIS: "Managing and sharing multidisciplinary information in human-environment observatories: feedbacks and recommendations from the French DRIIHM network" by Arnaud, Lerigoleur et al. (2020). It describes the Research Data Infrastructure built for 13 Human-Environment Observatories, including tools, standards, user surveys and recommendations. Maturity: deployed. — [jimis/6657](https://jimis.episciences.org/6657), doi:10.18713/JIMIS-120620-6-3
  - JDMDH: "Notebook and Open science: toward more FAIR play" by Le Béchec, Gruson-Daniel, Lascombes and Schultz (2024). A review of computational notebooks as a vector for FAIR principles. Maturity: theoretical/review. — [jdmdh/14949](https://jdmdh.episciences.org/14949), doi:10.46298/jdmdh.13428

### Inferences
- H2 (Plague Dot Text) is the only Episciences item, outside ARIMA, close to "epidemiological surveillance + NLP/knowledge structuring". Its pipeline (OCR → entity annotation → concept structuring) fits historical African outbreak archives, but it does not produce RDF or ontology output.
- H3 is the only Africa-affiliated (Tunisian) health-informatics paper found outside ARIMA. It sits at the KDD/HCI layer, not the semantic layer.

### Gaps
- No Episciences paper outside ARIMA was found on FHIR, SNOMED CT, ICD-10/11, HL7, OMOP, DHIS2, OpenMRS, clinical terminologies or biomedical KGs. This is a verified absence over titles, subjects and abstracts in the full harvest. Full texts were not searched.
- FAJPC (21 records, all from 2026) is a new journal. None of its titles concern data standards, but future issues may.

## Q3. Which description-logic, ontology-reasoning or KG methods papers are notable for healthcare use (e.g., EL / SNOMED reasoning)?

### Takeaway
LMCS holds a solid body of DL and ontology-mediated-query (OMQ) theory. Several papers are directly relevant to SNOMED-style EL ontologies or to the validation stack, in particular:
- EL unification and disunification (Baader et al.), whose stated use is detecting redundancies in large biomedical EL ontologies;
- data complexity of OMQs with closed predicates for DL-Lite/EL, which matters for mixing open- and closed-world patient data;
- SHACL expressiveness;
- querying inconsistent DL KBs probabilistically.

All of these are theoretical. None is evaluated on health data in the abstract.

### Cited Findings (inventory)

| # | Title | Authors | Year | URL / DOI | Summary and health relevance | Maturity | Africa |
|---|---|---|---|---|---|---|---|
| L1 | Unification in the Description Logic EL | Baader, Morawska | 2010 | [lmcs/1106](https://lmcs.episciences.org/1106), doi:10.2168/LMCS-6(3:17)2010 | Notes that "EL is used to define large biomedical ontologies". Proves EL-unification is NP-complete and of unification type zero. Unification is proposed to detect redundant concepts, i.e. the same concept modelled differently, as happens in SNOMED-like ontologies. | theoretical | no |
| L2 | Extending Unification in EL to Disunification: Dismatching and Local Disunification | Baader, Borgwardt, Morawska | 2017 (LMCS 12(4)) | [lmcs/2063](https://lmcs.episciences.org/2063), doi:10.2168/LMCS-12(4:1)2016 | Adds negative constraints to avoid unwanted unifiers, with NP-completeness for dismatching and local disunification. This refines redundancy detection in EL ontologies. | theoretical | no |
| L3 | The Data Complexity of Ontology-Mediated Queries with Closed Predicates | Lutz, Seylan, Wolter | 2019 | [lmcs/5723](https://lmcs.episciences.org/5723), doi:10.23638/LMCS-15(3:23)2019 | Dichotomies for DL-Lite (FO-rewritable vs coNP) and EL (PTime vs coNP) when some predicates are closed. This is relevant to OBDA over clinical databases where some tables, such as code lists, are complete. | theoretical | no |
| L4 | The Data Complexity of Description Logic Ontologies | Lutz, Wolter | 2017 | [lmcs/4060](https://lmcs.episciences.org/4060), doi:10.23638/LMCS-13(4:7)2017 | A non-uniform analysis of the complexity of each ALC-family ontology: PTime/coNP dichotomy for ALCFI depth one and for ALC/ALCI, but undecidability for ALCF. | theoretical | no |
| L5 | Rewritability in Monadic Disjunctive Datalog, MMSNP, and Expressive Description Logics | Feier, Kuusisto, Lutz | 2019 | [lmcs/5502](https://lmcs.episciences.org/5502), doi:10.23638/LMCS-15(2:15)2019 | Decidability (2NExpTime-complete) of rewriting OMQs for ALC-family DLs into FO/(M)Datalog. Rewritability is the basis for SQL/SPARQL-based OBDA deployment. | theoretical | no |
| L6 | Type-elimination-based reasoning for the description logic SHIQbs using decision diagrams and disjunctive datalog | Rudolph, Krötzsch, Hitzler | 2012 | [lmcs/806](https://lmcs.episciences.org/806), doi:10.2168/LMCS-8(1:12)2012 | Compiles the TBox to an OBDD and then to disjunctive Datalog for combined TBox+ABox reasoning, worst-case optimal. Covers OWL-like expressive DLs with DL-safe rules. | theoretical + method | no |
| L7 | Expressiveness of SHACL Features and Extensions for Full Equality and Disjointness Tests | Bogaerts, Jakubowski, Van den Bussche | 2024 | [lmcs/13143](https://lmcs.episciences.org/13143), doi:10.46298/lmcs-20(1:16)2024 | Shows SHACL equality, disjointness and closure features are primitive, i.e. not expressible by others, and that target restrictions are inessential. This is relevant to SHACL validation of health KGs and connects to DLs. | theoretical | no |
| L8 | Exploiting Uncertainty for Querying Inconsistent Description Logics Knowledge Bases | Zese, Lamma, Riguzzi | 2025 | [lmcs/16292](https://lmcs.episciences.org/16292), doi:10.46298/lmcs-21(3:14)2025 | Uses DISPONTE probabilistic semantics to query inconsistent multi-source Semantic Web KBs without repair. Implemented in TRILL and BUNDLE and compared with repair semantics. Relevant to integrating contradictory health sources. | prototype (implemented reasoners) | no |
| L9 | Answer Counting under Guarded TGDs | Feier, Lutz, Przybyłko | 2023 | [lmcs/12272](https://lmcs.episciences.org/12272), doi:10.46298/lmcs-19(3:16)2023 | A parameterised-complexity classification of counting answers to OMQs, relevant to cohort-count queries over ontology-enriched data. | theoretical | no |
| L10 | Querying the Guarded Fragment | Bárány, Gottlob, Otto | 2014 | [lmcs/675](https://lmcs.episciences.org/675), doi:10.2168/LMCS-10(2:3)2014 | Finite controllability, and 2EXPTIME-completeness of CQ answering over guarded theories. A foundation for DL and OMQ query answering. | theoretical | no |
| L11 | The Dichotomy of Evaluating Homomorphism-Closed Queries on Probabilistic Graphs | Amarilli, Ceylan | 2022 | [lmcs/8938](https://lmcs.episciences.org/8938), doi:10.46298/lmcs-18(1:2)2022 | #P-hardness of all unbounded homomorphism-closed queries on probabilistic graphs. This covers OMQ and Datalog fragments and is relevant to uncertain KGs. | theoretical | no |
| L12 | Modular Path Queries with Arithmetic | Michaliszyn, Otop, Wieczorek | 2021 | [lmcs/8503](https://lmcs.episciences.org/8503), doi:10.46298/lmcs-17(3:27)2021 | Graph-database queries over shortest and most-valuable paths using "labelling-generating ontologies", answerable in NL (nondeterministic logarithmic space). | theoretical | no |
| L13 | Exploring Non-Regular Extensions of PDL with Description-Logics Features | Bednarczyk | 2024 | [lmcs/13581](https://lmcs.episciences.org/13581), doi:10.46298/lmcs-20(2:7)2024 | Undecidability frontiers for ALCvpl with Self and nominals. | theoretical | no |
| L14 | Decidability of Querying First-Order Theories via Countermodels of Finite Width | Feller, Lyon, Ostropolski-Nalewaja, Rudolph | 2025 | [lmcs/15535](https://lmcs.episciences.org/15535), doi:10.46298/lmcs-21(2:7)2025 | A generic decidability framework, covering existential rules and DLs, based on partitionwidth. | theoretical | no |
| L15 | Expressive Path Queries on Graph with Data | Barceló, Fontaine, Lin | 2015 | [lmcs/1602](https://lmcs.episciences.org/1602), doi:10.2168/LMCS-11(4:1)2015 | Walk logic vs regular expressions with memory. Proposes register logic for querying the interaction between data values and graph topology, citing the Semantic Web as a motivation. | theoretical | no |

- No KG-embedding, GNN-for-KG or EL-embedding papers were found in LMCS, FI, ENTICS or TheoretiCS. The closest is TheoretiCS "The Descriptive Complexity of Graph Neural Networks" (2024), which is logic/GNN theory and not about KGs — [theoretics/14889](https://theoretics.episciences.org/14889)

### Inferences
- For a healthcare KG project, L1–L3 and L7 are the citable Episciences anchors:
  - L1–L2 for SNOMED-style redundancy and quality assurance;
  - L3 for open- vs closed-world handling, which supports the CLAUDE.md principle of keeping closed-world validation in SHACL rather than OWL;
  - L7 for the formal expressiveness of SHACL as the constraint layer.
- All LMCS items are European/Israeli/US theory. None is Africa-linked.

### Gaps
- No Episciences paper benchmarks DL reasoners on SNOMED CT, GALEN or GO. That evidence lives in other venues (JAR, JWS, DL workshop), which are out of scope here.
- The DL hits may be incomplete: a few more LMCS DL papers may exist that use terms like "concept inclusion" or "TBox" in full text only. The abstract-level search covered "description logic", "ontology", "TBox/ABox", "DL-Lite", "EL", "ontology-mediated" and "existential rules".

## Q4. Other ontology / KG / linked-data / FAIR papers (non-health) and any African authors, institutions or case studies

### Takeaway
Outside ARIMA, the Africa-linked semantic work on Episciences is small. Three items have verified North-African (Tunisian or Moroccan) institutional authorship: the Tunisian LingOnto ontology, the Moroccan ontology-based data integration paper, and the Tunisian health DSS (H3 above). Several Africa or Global South data papers exist: Igbo spoken corpus, Malian Twitter dataset, Moroccan Arabic sentiment, NAHAN North-African heritage platform (FAIR), JIMIS "Digital Agriculture in Africa" issue, African Open Science Platform. None of these is a health KG.

### Cited Findings (inventory: ontology / KG / linked data / FAIR)

| # | Journal | Title | Authors | Year | URL / DOI | Summary | Maturity | Africa |
|---|---|---|---|---|---|---|---|---|
| S1 | JDMDH | An Ontology based Smart Management of Linguistic Knowledge | Neji, Ghorbel, Gargouri, Mimouni, Métais | 2022 | [jdmdh/9998](https://jdmdh.episciences.org/9998), doi:10.46298/jdmdh.9251 | LingOnto is a multilingual (French/English/**Arabic**) linguistic-domain OWL ontology with reasoning to assist building NLP pipelines. LingGraph is a SPARQL-pattern-based visualisation tool for novices. The ontology is evaluated on identifying valid NLP pipelines. Affiliations are MIRACL, University of Sfax (Tunisia) and CEDRIC/Cnam (France) per [HAL hal-03618012](https://api.archives-ouvertes.fr/search/?q=halId_s:hal-03618012&fl=structName_s,structCountry_s,authFullName_s). | prototype | **yes (Tunisia)** |
| S2 | JDMDH | Applying ontologies to data integration systems for bank credit risk management | Elhassouni, Bazzi, El Qadi, El Haziti | 2018 | [jdmdh/4110](https://jdmdh.episciences.org/4110), doi:10.46298/jdmdh.3138 | A global-as-local ontology integration model: one global credit-risk process ontology plus two local ontologies (credit granting, monitoring), with an ontology-matching technique. The integration pattern transfers to health information systems (HIS). Affiliations are LRIT Rabat, LIAD/FSAC Hassan II University and EST Meknès (Morocco). | prototype / conceptual | **yes (Morocco)** |
| S3 | JDMDH | Causal reasoning and symbolic relationships in Medieval Illuminations | Diarra, Clouzot, Nicolle | 2019 | [jdmdh/5574](https://jdmdh.episciences.org/5574), doi:10.46298/jdmdh.4459 | Models illuminations as KGs using ontologies plus logical reasoning rules to interpret symbolic meaning. | prototype | no (European case; author affiliation not verified) |
| S4 | JDMDH | From Books to Knowledge Graphs | Kokash, Romanello, Suyver, Colavizza | 2023 | [jdmdh/11062](https://jdmdh.episciences.org/11062), doi:10.46298/jdmdh.9380 | An open-source pipeline that extracts bibliographies and indexes from humanities books, then disambiguates, normalises and exports them as linked data, so publishers can build their own KGs. Tested on Brill's Classics collection. | prototype (released code) | no |
| S5 | JDMDH | Leveraging Concepts in Open Access Publications | Bertino, Foppiano, Romary, Mounier | 2020 | [jdmdh/5303](https://jdmdh.episciences.org/5303), doi:10.46298/jdmdh.5081 | Integrates the entity-fishing NERD service, which links to Wikipedia and Wikidata and is deployed in DARIAH/Huma-Num, into five OA monograph platforms as part of HIRMEOS. | deployed | no |
| S6 | JDMDH | Mapping the Bentham Corpus: Concept-based Navigation | Ruiz, Poibeau | 2019 | [jdmdh/5257](https://jdmdh.episciences.org/5257), doi:10.46298/jdmdh.5044 | Entity linking of a historical corpus against DBpedia, plus keyphrase networks for navigation. Evaluated by domain experts and discusses the mismatch with a contemporary KB. | prototype | no |
| S7 | JDMDH | Computer-Assisted Processing of Intertextuality in Ancient Languages | Hedges, Jordanous, Lawrence, Roueché, Tupman | 2017 | [jdmdh/3905](https://jdmdh.episciences.org/3905), doi:10.46298/jdmdh.1375 | Semantic-web/LOD ecosystem of Greek and **Arabic** gnomologia (sayings collections), with relations and annotations. | prototype | no |
| S8 | JDMDH | Construction of Chinese Traditional Cultural Nouns Knowledge Base | Lin, Wu, Feng, He | 2025 | [jdmdh/15781](https://jdmdh.episciences.org/15781), doi:10.46298/jdmdh.13272 | A KB of 3,512 nouns: classified with HowNet into a thesaurus, interpretations modelled with CIDOC-CRM, shown as a knowledge map. Used for education. | prototype | no (Global South: China) |
| S9 | JDMDH | Publishing open-access bibliographical data on Ancient Greek and Latin texts | Giovacchini, Capron | 2021 | [jdmdh/8546](https://jdmdh.episciences.org/8546), doi:10.46298/jdmdh.7530 | The IPhiS-CIRIS project's choices for structuring and opening bibliographic data, with semantic-web orientation. | deployed | no |
| S10 | Transformations | Adding Every Arabic Periodical Published Before 1930 to Wikidata (Jarāʾid) | Grallert | 2025 | [transformations/16095](https://transformations.episciences.org/16095), doi:10.46298/transformations.14749 | Moves a crowd-sourced dataset (more than 3,000 Arabic periodicals, about 2,700 editors, about 350 holding institutions) into Wikidata as FAIR / five-star LOD. Frames this as countering the "epistemic violence" of Northern catalogues. | deployed | partial (Arab world incl. North Africa; Global South framing) |
| S11 | Transformations | The Wikibase Ecosystem in DH and GLAM | Lindemann, Candela et al. (DARIAH DHwiki WG) | 2026 | [transformations/19057](https://transformations.episciences.org/19057), doi:10.46298/transformations.17200 | A white paper or guide to Wikidata, Wikibase and Wikibase.cloud for researchers and GLAM institutions. Relevant as a low-cost KG hosting option. | review/guide | no |
| S12 | ElPub | Availability of Cultural Heritage Structured Metadata in the World Wide Web | Freire, Calado, Martins | 2018 | [elpub/4608](https://elpub.episciences.org/4608), doi:10.4000/proceedings.elpub.2018.20 | Studies how cultural-heritage institutions apply Web-wide interoperability technologies such as linked data and schema.org, as an alternative to Europeana-style aggregation. | empirical study | no |
| S13 | ElPub | Towards Semantic Digital Games for Semantic Digital Libraries | Sacco, Yannakakis | 2020 | [elpub/6305](https://elpub.episciences.org/6305), doi:10.4000/proceedings.elpub.2020.3 | Position paper on using Semantic Web / linked datasets to generate personalised games for digital libraries. | theoretical | no |
| S14 | ElPub | An Expertise Recommender System Based on Data from an Institutional Repository (DiVA) | Angelova, Devagiri, Boeva, Linde, Lavesson | 2018 | [elpub/4605](https://elpub.episciences.org/4605), doi:10.4000/proceedings.elpub.2018.17 | Builds an ontology from DiVA classification terms to profile supervisors and recommend experts. | prototype | no |
| S15 | Data & Corpus | Tributes at universities. Creation of a database of honorary doctorates in France | Beaudouin, Machefert, Montagne, Noûs | 2026 | [dc/18821](https://dc.episciences.org/18821), doi:10.46298/dc.16514 | A data paper on more than 5,000 awards from about 100 institutions (1918–2025), built on and with Wikidata. | deployed dataset | no |
| S16 | Data & Corpus | NAHAN platform, a tool for promoting North African archaeological heritage | Tricoche | 2026 | [dc/18812](https://dc.episciences.org/18812), doi:10.46298/dc.16892 | An international network platform aggregating North-African heritage archives under a single unified metadata schema, following FAIR and open-science principles. | deployed | **yes (North Africa case)** |
| S17 | JIMIS | Managing and sharing multidisciplinary information in human-environment observatories (DRIIHM) | Arnaud et al. | 2020 | [jimis/6657](https://jimis.episciences.org/6657) | See Q2. A FAIR research-data infrastructure across 13 observatories. | deployed | no |

### Cited Findings (Africa / Global South data and infrastructure, non-semantic or weakly semantic)
- **Igbo**: "Spoken word corpus and dictionary definition for an African language" by Nganga and Achebe (JDMDH 2020). A methodology for a digital dialectal Igbo dictionary built from thousands of hours of transcribed speech, compiled into an XML-encoded corpus. Proposed as a blueprint for other under-resourced African languages. Maturity: deployed / ongoing. Africa: yes. — [jdmdh/6953](https://jdmdh.episciences.org/6953), doi:10.46298/jdmdh.6703
- **Mali**: "Social media in the Global South: A Network Dataset of the Malian Twittersphere" by Schroeder, de Bruijn, Bruls, Moges, Badji, Fritz, Cissé, Langguth, Mutsvairo and Orgeret (JDMDH 2023). A tweet and user dataset collected in June 2022 during the Malian conflict. Maturity: dataset. Africa: yes. — [jdmdh/12505](https://jdmdh.episciences.org/12505), doi:10.46298/jdmdh.11246
- **Moroccan Arabic sentiment**: "Evaluating ChatGPT-4 and Machine Learning Models for Sentiment Analysis on a Multi-Script Moroccan Arabic Corpus" by Hannani, Soudi and Van Laerhoven (JDMDH 2025). Compares ChatGPT-4, fine-tuned BERT, FastText and classical ML on the MAC (X) and MYC (YouTube) corpora. Performance is lower than on MSA because of dialect variability and limited data. Maturity: experimental. Africa: yes. — [jdmdh/15316](https://jdmdh.episciences.org/15316), doi:10.46298/jdmdh.15092
- **Arabic dialect normalisation**: "Normalization of Arabic Dialects into Modern Standard Arabic using BERT and GPT-2" by Alnajjar and Hämäläinen (JDMDH 2024) reports 46% fully correct and 26% almost-correct normalisation. Relevant to multilingual clinical NLP in North Africa. Africa: partial. — [jdmdh/13454](https://jdmdh.episciences.org/13454)
- **Burkina Faso food security**: "Suivi de la sécurité alimentaire en Afrique de l'Ouest…" by Deléglise, Bégué, Interdonato, Maître d'Hôtel and Teisseire (JIMIS 2021). Inventories heterogeneous data for an early-warning system in Burkina Faso and compares machine learning with spatio-temporal pattern mining. Maturity: theoretical / prototype. Africa: yes. It is a surveillance-system analogue with no semantic layer. — [jimis/7063](https://jimis.episciences.org/7063), doi:10.18713/JIMIS-120221-8-3
- **Digital agriculture in Africa**: JIMIS Vol. 8, "Digital Agriculture in Africa", introduced by Bonnet, Roche and Kirchner (2021). Also includes:
  - "CoLAB…" by Souare and Oumouri: [jimis/7074](https://jimis.episciences.org/7074)
  - "Communication Network Systems for White Spot Areas" (Senegal) by Seye, Diallo, Gueye and Cambier: [jimis/7071](https://jimis.episciences.org/7071)
  - A banana-pest control model by Tankam Chedjou, Grognard, Tewa and Touzeau: [jimis/7068](https://jimis.episciences.org/7068)
  - Source for the issue introduction: [jimis/7273](https://jimis.episciences.org/7273), doi:10.18713/JIMIS-120221-8-0
- **African Open Science Platform**: "Data Driving Sustainability—the African Open Science Platform Project" by Smith and Veldsman (ElPub 2018). Argues that least economically developed countries (LEDCs) risk exclusion from big- and open-data research (including health care) and presents AOSP to narrow the divide. Maturity: programme description. Africa: yes. — [elpub/4610](https://elpub.episciences.org/4610)
- **Open access in Africa**: "Open access and research dissemination in Africa" by Wilson, Kiuna, Lamptey, Veldsman et al. (ElPub 2020). COKI analysis following a 2019 Mauritius workshop, covering Ghana, Rwanda and South Africa repositories and OA output. Africa: yes. — [elpub/6288](https://elpub.episciences.org/6288)
- **Kenya**: "The Extent of Adoption of e-Publishing by University Presses in Kenya" (ElPub 2019). Africa: yes. Title and metadata only. — [elpub/5526](https://elpub.episciences.org/5526)
- **Indigenous data and knowledge engineering (Māori)**: "Indigenous frameworks for data-intensive humanities…" by Shep, Frean, Owen, Pope, Reihana and Chan (JDMDH 2021). Culturally embedded data harmonisation across fragmented sources, with a decolonising stance. Not Africa, but a relevant Global-South / indigenous data-sovereignty analogue. — [jdmdh/7018](https://jdmdh.episciences.org/7018)

### Inferences
- Verified African institutional authorship of ontology papers outside ARIMA comes from the Maghreb only: Sfax (S1, H3) and Rabat/Casablanca/Meknès (S2). No sub-Saharan-affiliated ontology or KG paper was found outside ARIMA. Sub-Saharan presence appears through data and corpus papers (Igbo, Mali) and the JIMIS Africa digital-agriculture issue.
- A plausible synthesis theme is that the Episciences non-ARIMA literature gives *reusable building blocks* for an African health KG rather than health KGs themselves:
  - ontology-based data integration patterns (S2);
  - multilingual Arabic/French ontologies (S1);
  - Wikidata/Wikibase as a low-cost KG hosting option (S10, S11, S15);
  - FAIR metadata platforms for North Africa (S16);
  - under-resourced-language corpora (Igbo, Moroccan Arabic) for local-language clinical NLP;
  - DL/SHACL theory for terminology QA and validation (L1–L3, L7).
- Maturity profile of the ~45 inventoried items:
  - LMCS items are all theoretical;
  - JDMDH and ElPub items are mostly prototypes;
  - deployed systems are infrastructural (entity-fishing, DRIIHM RDI, NAHAN, Jarāʾid on Wikidata, honorary-doctorates dataset);
  - no deployed health semantic system appears.

### Gaps
- Affiliations were verified for S1, S2 and H3 only (Episciences landing pages and HAL). Africa relevance for other items comes from the case-study content, not author nationality. Djibril Diarra (S3) and others were deliberately not classified as African-affiliated without evidence.
- The search did not cover full texts, so papers that mention ontologies or FHIR only in the body would be missed.
- Some older JDMDH material (pre-2014 or published outside Episciences) may not be in the harvest.
- The ElPub Kenya paper and the RASPA titles were assessed from OAI metadata only; their landing pages were not opened.
