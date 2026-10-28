# ARIMA Journal (Revue Africaine de Recherche en Informatique et Mathématiques Appliquées): Semantic Technologies, Ontologies, Knowledge Graphs and Health Information Systems

Scope and method note (compiled 2026-10-28):
- I harvested the **complete** Episciences OAI-PMH set `journal:arima`: 281 records across 43 volumes, 2002-2026. It matches the Episciences API exactly (`hydra:totalItems: 281`). Volumes 26 and 44 do not exist in the Episciences volume list.
- I cross-checked against HAL (289 records with journal title "Revue Africaine de Recherche en Informatique et Mathématiques Appliquées"), which added 11 HAL-only items.
- I screened every title and abstract by keyword (FR+EN), then read manually. I downloaded and text-searched five full-text PDFs (EPICAM, KG outlier, semantic e-learning, ontology-guided mining, Mediev'Enl).
- The legacy site arima.inria.fr returned **HTTP 403**, so any legacy-only papers not imported into Episciences or HAL are not covered. DBLP was blocked by an anti-bot wall.
- Maturity labels: **[Theoretical]**, **[Survey]**, **[Prototype]**, **[Pilot]**, **[Deployed]**.
- Sources: [Episciences OAI-PMH](https://oai.episciences.org/?verb=ListRecords&metadataPrefix=oai_dc&set=journal:arima); [Episciences API papers](https://api.episciences.org/api/papers/?rvcode=arima); [ARIMA on Episciences](https://arima.episciences.org).

## Q1. Which ARIMA papers deal with ontologies, the semantic web, knowledge graphs, semantic interoperability or data mediation?

### Takeaway
Only **about 8 of 281 papers (about 3%)** are substantively semantic-web, ontology or KG work, and **none of them is in health**. The corpus has one explicitly semantic-web special issue: Vol. 35 (2022), guest-edited by Ghislain Atemezing, Gaoussou Camara, Idrissa Sarr and Bruce Watson. It published only **one** semantic paper, a KG outlier-detection paper on DBpedia. The strongest African lineage is Université Gaston Berger (UGB, Saint-Louis, Senegal), which runs from P2P semantic mediation (2006) through RDF storage (2012), ontology-guided mining (2016) and KG quality (2022).

### Cited Findings

**A. Core semantic-web, ontology and KG papers (published in ARIMA)**

- **Diop, Bara; Diop, Cheikh Talibouya; Diop, Lamine (2022).** "A Semantic Measure for Outlier Detection in Knowledge Graph" / "Une mesure sémantique pour la détection de valeurs aberrantes dans un graphe de connaissances".
  - Venue: Vol. 35, Special issue *Data Intelligibility, Business Intelligence and Semantic Web* (2022), published 2022-04-11. DOI 10.46298/arima.8679. HAL hal-03415728.
  - Affiliations: Université Gaston Berger de Saint-Louis (Senegal) and Université de Tours / LIFAT (France).
  - Contribution: defines a semantic measure that scores entities wrongly typed in a class, such as groups returned under `dbo:Person` in DBpedia. Inliers score positive and outliers negative, and the measure is refined with frequent and rare itemset mining. The authors report that it outperforms FPOF. A KG is formalised as an RDF dataset with TBox and ABox, and the experiments use DBpedia classes (e.g. Artist).
  - Domain: general (DBpedia), not health. **[Prototype / experimental algorithm]**
  - Sources: [arima.episciences.org/9331](https://arima.episciences.org/9331); [HAL hal-03415728](https://inria.hal.science/hal-03415728v3)
- **Traore, Yaya; Diop, Cheikh Talibouya; Malo, Sadouanouan; Lo, Moussa; Ouaro, Stanislas (2016).** "Découverte de motifs fréquents guidée par une ontologie" / "Discovering frequent patterns guided by an ontology".
  - Venue: Vol. 25, Special issue **CNRIA 2015**, pp. 75-92. DOI 10.46298/arima.2558. In French.
  - Affiliations: Univ. Joseph Ki-Zerbo (Ouagadougou), Univ. Nazi Boni (Bobo-Dioulasso), Burkina Faso; UGB, Senegal.
  - Contribution: uses a domain ontology as "semantic pruning" during Apriori. In the worked example this cut the frequent patterns from 21 to 13. Experiments use **UniProt** protein keyword data, which makes this the only biology/life-science dataset among the corpus's semantic papers. **[Prototype]**
  - Sources: [arima.episciences.org/2558](https://arima.episciences.org/2558); [HAL hal-01310985](https://hal.science/hal-01310985v3)
- **Faye, David C.; Curé, Olivier; Blin, Guillaume (2012).** "A survey of RDF storage approaches".
  - Venue: Vol. 15, 2012. DOI 10.46298/arima.1956.
  - Affiliations: UGB (Senegal); LIGM, Univ. Paris-Est Marne-la-Vallée (France).
  - Contribution: an overview of RDF storage and query-processing techniques for scalable, schema-less semantic-web data. **[Survey]**
  - Sources: [arima.episciences.org/1956](https://arima.episciences.org/1956); [HAL hal-01299496](https://inria.hal.science/hal-01299496v1)
- **Faye, David C.; Nachouki, Gilles; Valduriez, Patrick (2006).** "SenPeer : un système pair-à-pair de médiation de données".
  - Venue: Vol. 4, 2006. DOI 10.46298/arima.1847.
  - Affiliations: LANI / UGB (Senegal); LINA / Univ. Nantes and Inria (France).
  - Contribution: a super-peer P2P data-mediation system for experts working on the **Senegal River** development. Peers expose XML, relational or object data in a common semantically enriched graph formalism. Mappings are discovered with fuzzy similarity measures, and the resulting "semantic topology" drives query routing.
  - Notes: an early semantic-interoperability system in an African development context. It is pre-RDF and keyword-based. **[Prototype]**
  - Sources: [arima.episciences.org/1847](https://arima.episciences.org/1847); [HAL hal-00482197](https://inria.hal.science/hal-00482197v2)
- **Temglit, N.; Aliane, H.; Ahmed Nacer, M. (2009).** "Un modèle de composition des services web sémantiques".
  - Venue: Vol. 11, Special Issue **CARI 2008**. DOI 10.46298/arima.1928.
  - Affiliations: CERIST and USTHB (Algiers, Algeria).
  - Contribution: a semantic web-service composition model based on a semantic representation of domain concepts (operations and static concepts), with abstract and concrete composition plans and reuse of earlier plans. **[Theoretical / model]**
  - Sources: [arima.episciences.org/1928](https://arima.episciences.org/1928); [HAL hal-01286645](https://inria.hal.science/hal-01286645v1)
- **Sabeima, Massra; Lamolle, Myriam; Anghour, Azziz; Nanne, Mohamedade Farouk (2022/2023).** "Vers une plateforme sémantique pour l'apprentissage adaptatif et collaboratif en ligne" / "Towards a semantic platform for adaptive and collaborative e-learning".
  - Venue: Vol. 37 (2022), online 2023-01-10. DOI 10.46298/arima.8396.
  - Affiliations: Univ. de Nouakchott Al-Aasriya (Mauritania); LIASD, Université Paris 8 (France).
  - Contribution: an ontology-based architecture orchestrated by a multi-agent system, for adaptive learning paths and synchronous collaborative learning.
  - Technology: the full text says the interface uses **OWL API** and **DL-Query**, and positions the ontologies relative to **IEEE LOM, xAPI/SCORM and IMS SS**. A first prototype was tested on bakery/pastry vocational training. **[Prototype]**
  - Sources: [arima.episciences.org/10797](https://arima.episciences.org/10797); [HAL hal-03322271](https://hal.science/hal-03322271v5)
- **Diarra, Djibril; Clouzot, Martine; Nicolle, Christophe (2025).** "Mediev'Enl - Une ontologie de domaine des entités du patrimoine culturel : cas des enluminures médiévales du duc de Bourgogne".
  - Venue: Vol. 43, 2025, published 2025-01-14 (Episciences date 2025-01-29). DOI 10.46298/arima.14035.
  - Affiliations: IUDT / USSGB, Bamako (Mali); ARTEHIS and CIAD, Université de Bourgogne (France).
  - Contribution: a formal **OWL-DL** ontology with **SWRL** rules, built in Protégé and queryable with **SPARQL**, covering explicit visual items and implicit symbolic messages in illuminations commissioned by Philip the Good. The full text discusses **CIDOC-CRM** and LOD as related work. I did not verify whether it formally reuses CIDOC-CRM.
  - Domain: cultural heritage; the first author is Malian. **[Prototype ontology]**
  - Sources: [arima.episciences.org/15160](https://arima.episciences.org/15160); [HAL hal-04663225](https://hal.science/hal-04663225v3)
- **El Dabaghi, F.; Bechchi, M.; Henine, Hocine (2006).** "Système d'Information Intégré Adaptatif sous Web pour la gestion et la modélisation des ressources hydriques".
  - Venue: Vol. 5, Special Issue **TAM TAM'05**. DOI 10.46298/arima.1854.
  - Affiliations: Inria Rocquencourt (France); EMI (Morocco); ENP Alger (Algeria).
  - Contribution: an adaptive web information system (AIISW, extending IISW-WADI) for water resources, with a search and indexing engine using a **domain ontology and thesaurus**, user profiles, simulators and GIS. Ontology use is a component, not the core contribution. **[Prototype]**
  - Sources: [arima.episciences.org/1854](https://arima.episciences.org/1854); [HAL hal-01263449](https://inria.hal.science/hal-01263449v1)

**B. HAL-only item submitted under the ARIMA journal title (not published on Episciences)**

- **Diallo, Abdoulaye; Thiam, Mouhamadou (2021).** "Etat de l'art sur l'alignement des ontologies" / "State of the art on the alignment of ontologies".
  - Affiliation: Université Iba Der Thiam de Thiès (Senegal).
  - Contribution: a survey of ontology alignment, covering syntactic, terminological, conceptual and pragmatic heterogeneity and OAEI, with proposals for improvement. **[Survey]**
  - Status: HAL deposit dated 2021-08-31 with journal set to ARIMA but `docType_s = UNDEFINED`, i.e. a preprint or working paper. It does **not** appear among the 281 Episciences publications, so treat it as **submitted / not confirmed published**. I saw the metadata only, not the full text.
  - Source: [HAL hal-03330388](https://inria.hal.science/hal-03330388v1)

**C. Adjacent data-integration, metadata and interoperability papers (not RDF/OWL, but methodologically relevant)**

- **Tongo, Landry; Kouamou, Georges-Edouard; Tchudjo, Gilbert Armand (2014).** "Une approche d'implémentation des dictionnaires de métadonnées pour la fédération de données géographiques multisource".
  - Venue: Vol. 18. DOI 10.46298/arima.1975.
  - Affiliations: ENSP / Univ. Yaoundé I and Institut National de Cartographie (Cameroon).
  - Contribution: a canonical language unifying the major geographic metadata standards, mapped to LDAP object classes in an SOA for spatial data federation. The abstract does not name the standards. **[Prototype]**
  - Sources: [arima.episciences.org/1975](https://arima.episciences.org/1975); [HAL hal-01300089](https://inria.hal.science/hal-01300089v1)
- **Bame, Ndiouma; Naacke, Hubert; Sarr, Idrissa; Ndiaye, Samba (2014, 2015).** Two papers:
  - "Algorithmes de traitement de requêtes de biodiversité dans un environnement distribué", Vol. 18 (2014), DOI 10.46298/arima.1976.
  - "Optimisation de requêtes dynamiques pour l'analyse de la biodiversité", Vol. 21, Special issue **CARI 2014**, DOI 10.46298/arima.1998.
  - Affiliations: UCAD Dakar (Senegal); LIP6 / UPMC (France).
  - Contribution: a decentralised cloud architecture for querying federated **GBIF** biodiversity data, with dynamic replication. This is a big-data federation paper, not a semantic-web one. **[Prototype]**
  - Sources: [arima.episciences.org/1976](https://arima.episciences.org/1976); [arima.episciences.org/1998](https://arima.episciences.org/1998)
- **Bah, Abdramane; André, Pascal; Attiogbé, Christian; Konaté, Jacqueline (2021).** "Service Promotion in a Federation of Security Domains".
  - Venue: Vol. 34, Special Issue **CARI 2020**. DOI 10.46298/arima.6757.
  - Affiliations: USTTB Bamako (Mali); LS2N Nantes (France).
  - Contribution: federated SOA access control, translating domain-specific authorisation attributes across a federation of security domains. This is an attribute-level interoperability problem, not an ontology one. **[Theoretical / model]**
  - Source: [arima.episciences.org/8610](https://arima.episciences.org/8610)
- **Desmoulin, Alexandra; Viho, César (2008).** "Interoperability test generation: formal definitions and algorithm".
  - Venue: Vol. 8, Special Issue **CARI'06**. DOI 10.46298/arima.1884. Affiliation: IRISA/Inria Rennes (France).
  - Scope: protocol-level, not semantic, interoperability. **[Theoretical]**
  - Source: [arima.episciences.org/1884](https://arima.episciences.org/1884)
- **Kpekpassi, Digonaou; Faye, David (2025).** "NoSQL databases: A survey".
  - Venue: Vol. 43. DOI 10.46298/arima.13970. Affiliation: UGB (Senegal).
  - Scope: reviews NoSQL design approaches; graph stores are in scope as a NoSQL family. **[Survey]**
  - Source: [arima.episciences.org/17120](https://arima.episciences.org/17120)
- **Behaz, Amel; Djoudi, Mahieddine (2005).** "Génération dynamique de documents hypermédias adaptatifs dans un environnement numérique de travail" (MEDYNA).
  - Venue: Vol. 3, Special Issue **CARI'04**. DOI 10.46298/arima.1839.
  - Affiliations: Univ. Batna (Algeria); Univ. Poitiers (France).
  - Contribution: a metadata/XML-based document model for e-learning. **[Prototype]**
  - Source: [arima.episciences.org/1839](https://arima.episciences.org/1839)

**D. Language resources and NLP for African languages (useful for multilingual terminology work; none is health-specific)**

- **Mbouopda, Michael Franklin; Melatagia Yonta, Paulin (2020).** "Named Entity Recognition in Low-resource Languages using Cross-lingual distributional word representation".
  - Venue: Vol. 33, Special issue **CRI 2019**. DOI 10.46298/arima.6439. Affiliation: Univ. Yaoundé I (Cameroon).
  - Contribution: described as the first **Ewondo** NER, built by annotation projection from English. **[Prototype]**
  - Source: [arima.episciences.org/6810](https://arima.episciences.org/6810)
- **Djionang Pindoh, Prestilien; Melatagia Yonta, Paulin (2025).** "Self-supervised and multilingual learning applied to the Wolof, Swahili and Fongbe".
  - Venue: Vol. 41-42, Special issue **CRI 2023**. DOI 10.46298/arima.13416. Affiliation: Univ. Yaoundé I.
  - Contribution: speech representation learning with CPC, wav2vec and a bidirectional CPC, combined with multilingual learning. **[Prototype]**
  - Source: [arima.episciences.org/15225](https://arima.episciences.org/15225)
- **Nzeuhang Yannick Yomie; Melatagia Yonta, Paulin; Lecouteux, Benjamin (2024).** "Application of the multilingual acoustic representation model XLSR for the transcription of Ewondo".
  - Venue: Vol. 41-42, **CRI 2023**. DOI 10.46298/arima.13621.
  - Affiliations: Univ. Yaoundé I; Univ. Grenoble Alpes.
  - Data: 11 minutes of speech from 103 read sentences. **[Prototype]**
  - Source: [arima.episciences.org/14398](https://arima.episciences.org/14398)
- **Soh, Mathurin; Youbi Ouambo, Michel Aimé; Kouesso, Jean Romain (2021).** "Analyse de la vitalité des langues camerounaises à l'aide de techniques d'intelligence artificielle".
  - Affiliation: Univ. Dschang (Cameroon).
  - Status: HAL type ART with journal set to ARIMA, but it is **not among the Episciences 281** and no volume was given, so the metadata are partial.
  - Source: [HAL hal-03410112](https://hal.science/hal-03410112v1)
- **Flambeau Jiechieu Kameni, Florentin; Tsopze, Norbert (2019).** "Approche hiérarchique d'extraction des compétences dans des CVs en format PDF".
  - Venue: Vol. 32. DOI 10.46298/arima.4964. Affiliations: Univ. Yaoundé I and UMMISCO.
  - Contribution: skill extraction by multi-label classification, with no explicit ontology such as ESCO in the abstract. **[Prototype]**
  - Source: [arima.episciences.org/5802](https://arima.episciences.org/5802)

**E. The semantic-web special issue (Vol. 35, 2022)**

- Call for papers posted to the W3C semantic-web list.
  - Title: "Data Intelligibility, Business Intelligence, and Semantic Web".
  - Guest editors: **Ghislain Atemezing (Mondeca, France), Gaoussou Camara (Univ. Alioune Diop, Senegal), Idrissa Sarr (UCAD, Senegal), Bruce Watson (Stellenbosch, South Africa)**.
  - Topics: ontology engineering, knowledge representation, graph structures, data integration, and "healthcare and Bioinformatics" under applications, with an emphasis on solutions for African contexts.
  - Deadline 31 Aug 2021. The call states that ARIMA is indexed by MathSciNet and DBLP.
  - Source: [W3C semantic-web list, Feb 2021](https://lists.w3.org/Archives/Public/semantic-web/2021Feb/0055.html)
- The Episciences volume API lists only **2 papers** in Vol. 35: the KG outlier paper above and an unrelated TSP ant-colony paper. The KG paper's PDF header lists editors "Ghislain Atemezing, Gaoussou Camara, Bruce Watson". — [Episciences API volumes](https://api.episciences.org/api/volumes?rvcode=arima&pagination=false); [arima.episciences.org/9331](https://arima.episciences.org/9331)

**Corpus-level facts**

- The 281 Episciences records are spread over 43 volumes. Special issues include CARI'04, '06, 2008, '10, '12, 2014, 2016, 2018, 2020 and 2022; CRI 2013, 2015, 2019, 2021 and 2023; TAM-TAM'05 and '09; CNRIA 2015; LEM2I 2016; MADEV 2017 (health and energy); JRI 2023; plus mathematics festschrifts (Lobry 2007, Benoît 2015). — [Episciences OAI-PMH](https://oai.episciences.org/?verb=ListRecords&metadataPrefix=oai_dc&set=journal:arima)

### Inferences
- ARIMA is primarily an **applied-mathematics and numerical-analysis venue**. A large share of its 281 papers are PDEs, control, chemostat and population dynamics. Semantic technologies are marginal, at roughly 8 core papers, with about 1 every 2 to 3 years since 2006.
- The **Vol. 35 special issue under-delivered** relative to its call, with one semantic paper. This suggests African semantic-web researchers send their work to other venues, such as CARI proceedings, IC/EGC, RIA, Springer LNICST/AFRICOMM, or ESWC/ISWC workshops, rather than to the ARIMA journal.
- UGB Saint-Louis (David Faye, Cheikh Talibouya Diop, Moussa Lo) is the most persistent ARIMA contributor on semantic topics, from 2006 to 2025.

### Gaps
- Papers that exist only on the legacy **arima.inria.fr** site (HTTP 403) could not be checked. Older volumes on Episciences are small (2 to 13 papers each), so some legacy papers may not have been imported. Exception: Vol. 5 has 25 and Vol. 9 has 29.
- **CARI conference proceedings** (as opposed to ARIMA special issues) were not covered systematically. They are a separate publication: HAL-hosted volumes and, for CARI 2024, an AGRIS-listed proceedings record. They may contain more ontology and health papers than the journal.
- DBLP's ARIMA listing (`journals/arima`) could not be fetched because of an anti-bot wall. I could not cross-check it.

## Q2. Which ARIMA papers concern health specifically?

### Takeaway
Health is well represented, but **almost entirely as mathematical epidemiology and within-host modelling**: malaria, HIV, HBV, bilharzia, arboviruses, cancer and chemotherapy. Medical image or signal analysis adds a handful of papers. The **only health-information-system paper** is the EPICAM tuberculosis-surveillance paper (Cameroon, 2023), and it is model-driven engineering, not ontology-based. **No ARIMA paper covers medical ontologies, traditional medicine, FHIR/HL7, DHIS2/OpenMRS, clinical terminologies, or semantic interoperability of health data.**

### Cited Findings

**A. Health information systems and digital health (the closest to scope)**

- **Jiomekong, Azanzi; Tapamo, Hippolyte; Camara, Gaoussou (2023).** "Combining Scrum and Model Driven Architecture for the development of an epidemiological surveillance software".
  - Venue: Vol. 39, 2023, submitted 2022-07-31 and published 2023-06-21. DOI 10.46298/arima.9873. Full text 45 pp.
  - Affiliations: UMMISCO, Faculty of Sciences, **Univ. Yaoundé I (Cameroon)**; EIR-IMTICE, **Univ. Alioune Diop de Bambey (Senegal)**.
  - Contribution: an empirical study (survey, case study and action research) of developing **TB epidemiological surveillance software** for Cameroon's National Tuberculosis Control Program (NTCP).
  - Project context: the EPICAM project. Partners were Univ. Yaoundé I, "fifty hospitals in Cameroon", Centre Pasteur du Cameroun (Epidemiology and Public Health dept.), NTCP and MEDES (France).
  - Implementation: built on the **Imogene** MDA platform (Eclipse EMF/Ecore, with code generation from class diagrams designed in Dia).
  - Findings: the approach was easy to use and useful when the MDA tool generates complete code, with positive effects on productivity, cost and timelines. The modelling UI must be simple enough for non-IT experts.
  - Post-intervention phase: deployment, training and vulgarisation, with a deployment meeting organised by the NTCP.
  - Semantic aspect: no ontology is used in this paper. The authors' related ontology work is cited, e.g. Azanzi, Camara and Tchuenté, "Extracting ontological knowledge from Java source code using HMMs", *Open Computer Science* 2019.
  - Maturity: **[Pilot → deployed within the NTCP]**. The paper describes the deployment phase, but I did not verify current national scale.
  - Sources: [arima.episciences.org/11537](https://arima.episciences.org/11537); [HAL hal-03739311](https://hal.science/hal-03739311v3)
- **Moffo, Fabien Mouomene; Noumsi Woguia, Auguste Vigny; Mvogo Ngono, Joseph; Bowong, Samuel (2025).** "Analysis of COVID-19 Coughs: From the Mildest to the Most Severe Form, a Realistic Classification Using Deep Learning".
  - Venue: Vol. 41-42, Special issue **CRI 2023**. DOI 10.46298/arima.13343.
  - Affiliations: Univ. Douala and IUT Douala (Cameroon).
  - Contribution: deep-learning cough-sound classification using the authors' own lab data plus COUGHVID. **[Prototype / experimental]**
  - Source: [arima.episciences.org/14864](https://arima.episciences.org/14864)
- **Ahouandjinou, Arnaud; Ezin, Eugène C.; Motamed, Cina (2015).** "Temporal and Hierarchical HMM for Activity Recognition Applied in Visual Medical Monitoring using a Multi-Camera System".
  - Venue: Vol. 21, Special issue **CARI 2014**. DOI 10.46298/arima.1999.
  - Affiliations: IMSP / **Univ. Abomey-Calavi (Benin)**; LISIC, ULCO (France).
  - Contribution: ICU activity recognition, with experiments in a hospital cardiology section. **[Prototype / in-hospital experiment]**
  - Source: [arima.episciences.org/1999](https://arima.episciences.org/1999)
- **Tahiri Alaoui, M.; Farssi, S.M.; Touzani, K.; Bunel, P. (2005).** "Caractérisation de texture : application sur les images échographiques du rein".
  - Venue: Vol. 3, Special Issue **CARI'04**. DOI 10.46298/arima.1841.
  - Affiliations: Univ. Mohammed V Rabat (Morocco); ESP / UCAD Dakar (Senegal); Paris 12.
  - Contribution: computer-aided diagnosis on renal ultrasound. **[Prototype]**
  - Source: [arima.episciences.org/1841](https://arima.episciences.org/1841)
- **Assogba, Kokou; Bouaoune, Yasmina; Bunel, Philippe (2002).** "Classification par division/fusion pour la détection des rétinopathies vasculaires en angiographie rétinienne en fluorescence".
  - Venue: Vol. 1, 2002. DOI 10.46298/arima.1502.
  - Affiliations: LERTI / Collège Polytechnique Universitaire, Cotonou (Benin); Paris 12. **[Prototype]**
  - Source: [arima.episciences.org/1502](https://arima.episciences.org/1502)
- **El-Badia, A.; Farah, M.; Ha-Duong, T.; Pavan, V. (2006).** "Résolution d'un Problème de Cauchy en EEG".
  - Venue: Vol. 5, TAM TAM'05. DOI 10.46298/arima.1858. Affiliation: France.
  - Scope: inverse problem for EEG source localisation. **[Theoretical]**
  - Source: [arima.episciences.org/1858](https://arima.episciences.org/1858)

**B. Mathematical epidemiology and biomedical modelling (health-relevant, with no data integration or semantics)**

- Bowong, Dimi, Kamgang, Mbang & Tewa (2008), "Survey of recent results of multi-compartments intra-host models of malaria and HIV".
  - Venue: Vol. 9 (Lobry festschrift). DOI 10.46298/arima.1893.
  - Network: LIRIMA / Inria with Yaoundé I, UGB, Ouagadougou and other affiliations. **[Survey / Theoretical]**
  - Source: [arima.episciences.org/1893](https://arima.episciences.org/1893)
- Riveau, Sallet & Tendeng (2011), "A transmission model of Bilharzia". Vol. 14, **CARI'10**. DOI 10.46298/arima.1954. **[Theoretical]** — [arima.episciences.org/1954](https://arima.episciences.org/1954)
- Djidjou Demasse, Tewa & Bowong (2014), "Analysis of an Age-structured SIL model with demographics process and vertical transmission". Vol. 17, **CARI'12**. DOI 10.46298/arima.1966. **[Theoretical]** — [arima.episciences.org/1966](https://arima.episciences.org/1966)
- Tchinda Mouofo, Tewa, Mewoli & Bowong (2015), "Mathematical analysis of the effect of a pulse vaccination to an HBV mutation". Vol. 21, **CARI 2014**. DOI 10.46298/arima.1997. Cameroon. **[Theoretical]** — [arima.episciences.org/1997](https://arima.episciences.org/1997)
- Sallet & Silva (2015), "Monotone dynamical systems and some models of Wolbachia in Aedes aegypti populations". Vol. 20. DOI 10.46298/arima.1992. France and Brazil. — [arima.episciences.org/1992](https://arima.episciences.org/1992)
- Khouaja, Ben Miled & Hbid (2016), "Population dynamics modelling: Impact of climate change on tick populations". Vol. 22. DOI 10.46298/arima.2553. Tunisia and Morocco, inferred from the authors (HAL country field empty). — [arima.episciences.org/2553](https://arima.episciences.org/2553)
- Charif, Helal & Lakmeche (2016), "Chemotherapy models". Vol. 23, LEM2I 2016. DOI 10.46298/arima.1493. Algeria. — [arima.episciences.org/2613](https://arima.episciences.org/2613)
- Douanla Lontsi, Coudière & Pierre (2018), "Efficient high order schemes for stiff ODEs in cardiac electrophysiology". Vol. 28. DOI 10.46298/arima.2668. — [arima.episciences.org/4462](https://arima.episciences.org/4462)
- **MADEV 2017 "Health and Energy" special issue**, Vol. 29-30 (2019). Editorial by Lamnabhi-Lagarrigue, Yousfi & Gmati. Health papers:
  - Fractional HIV model (Bachraoui, Hattaf, Yousfi; Morocco)
  - HBV with CTL response (Besbassi et al.; Morocco)
  - Chronic myeloid leukaemia pulsed treatment (Helal et al.; Algeria)
  - Growth hormone and glucose homeostasis (Boutayeb et al.; Morocco and UAE)
  - Sources: [Editorial](https://arima.episciences.org/5556); [HIV](https://arima.episciences.org/5477); [HBV](https://arima.episciences.org/5437); [CML](https://arima.episciences.org/5467); [glucose](https://arima.episciences.org/5471)
- Kouchéré, Abboubakar & Damakoa (2021), "Analysis of a mosquito life cycle model". Vol. 34, **CARI 2020**. DOI 10.46298/arima.6697. Cameroon. — [arima.episciences.org/7593](https://arima.episciences.org/7593)
- Ndiaye & Ndongo (2022), "Assessing Maintenance of Arboviruses in Nature via Aedes Mosquitoes by Positive semigroup". Vol. 37. DOI 10.46298/arima.8714. Senegal. — [arima.episciences.org/9784](https://arima.episciences.org/9784)
- Kanyou, Kouokam & Emvudu (2023), "Epidemic threshold: A new spectral and structural approach of prediction". Vol. 38, **CARI 2022**. DOI 10.46298/arima.11186. Cameroon. — [arima.episciences.org/12642](https://arima.episciences.org/12642)
- HAL-only, type UNDEFINED, i.e. not confirmed as published:
  - Kouilily et al. (2018), "Mathematical model of hearing loss caused by viral infection" (Hassan II Casablanca) — [HAL hal-01720128](https://inria.hal.science/hal-01720128v1)
  - Ben Rhila, Rachik & Rachid (2018), "Optimal Control of an SIR Model with delayed State variable" — [HAL hal-01720238](https://hal.science/hal-01720238v1)

**C. Overlap with existing project notes**

- The existing note `africa_semantic_kg_research.md` cites a "Cameroon tuberculosis surveillance platform built with UMMISCO, MEDES, Institut Pasteur du Cameroun and the national TB programme" from DICAMES, with an unknown ontology status. **This is the same EPICAM project.** The ARIMA paper now settles that question: it is an MDA/Imogene system, **not** ontology-based. — [DICAMES](https://dicames.online/jspui/handle/20.500.12177/7901); [arima.episciences.org/11537](https://arima.episciences.org/11537)
- The African Traditional Medicine ontology lineage in the existing notes (Atemezing & Pavón 2008; Tekemetieu/Fotso, Yaoundé I and IUT Douala; ontoMEDTRAD; the UGB 2018 thesis) has **no ARIMA publication** in the Episciences or HAL corpus.

**D. Resolved conflict on a claimed 2023 ARIMA infectious-disease ontology paper**

- A search-engine summary claimed DBLP lists a 2023 ARIMA paper by Kindo, Malo, Camara et al. on domain and process ontologies for infectious-disease propagation. **I could not confirm this.** No such title is among the 281 Episciences records or the 289 HAL ARIMA records.
- The real paper appears to be **Camara, Desprès, Lo & Djedidi**, "Construction d'une ontologie de domaine et d'une ontologie des processus de la propagation des maladies infectieuses", *Revue d'Intelligence Artificielle* 28(2-3): 167-190 (2014). That is RIA, not ARIMA, and it is known only via a DBLP listing seen in a search snippet.
- Related HAL items:
  - IC 2012, "Vers une ontologie des processus de propagation des maladies infectieuses" — [HAL hal-00719970](https://hal.science/hal-00719970v1)
  - IC 2014, **IDOSCHISTO**, an IDO-Core extension for schistosomiasis — [HAL hal-01015104](https://inria.hal.science/hal-01015104v1)
  - RFIA 2014, formalisation of epidemiological watch processes — [HAL hal-00989220](https://hal.science/hal-00989220v1)
- A UASZ (Ziguinchor) thesis repository holds related theses on ontologies for infectious-disease simulation models. — [UASZ 2346](https://rivieresdusud.uasz.sn/xmlui/handle/123456789/2346); [UASZ 2050](https://rivieresdusud.uasz.sn/xmlui/handle/123456789/2050)

### Inferences
- The infectious-disease *modelling* community in ARIMA (Bowong, Tewa, Sallet, Yousfi/Hattaf; the Yaoundé I, LIRIMA and Moroccan groups) and the *ontology* community (Camara, Lo, Desprès; UGB, UADB, UASZ) are disconnected in this journal. The ontology community publishes its health ontology work (IDO extensions, propagation-process ontologies) in French AI/KE venues (IC, RIA, RFIA), not in ARIMA.
- There is an opportunity, and an untouched niche in ARIMA, for papers linking compartmental epidemic models to IDO/OBO ontologies and to surveillance data (DHIS2/FHIR). Gaoussou Camara spans both the EPICAM HIS paper and the IDO ontology work, which makes him a natural bridge.

### Gaps
- I did not verify EPICAM's current deployment scale (number of health facilities, whether it is still in use in 2026) or any later migration to DHIS2.
- No ARIMA paper was found on telemedicine, EHRs, OpenMRS/DHIS2, clinical decision support, pharmacovigilance or medical NLP in African languages.

## Q3. Which institutions, countries and research groups appear?

### Takeaway
On semantic topics the African side is dominated by **Senegal**: UGB Saint-Louis, plus UCAD, UADB Bambey and UIDT Thiès. **Cameroon** (Univ. Yaoundé I / UMMISCO, Douala, Dschang) leads on health-IS, NLP and epidemiological modelling. Burkina Faso, Mali, Mauritania, Benin and the Maghreb (Algeria, Morocco, Tunisia) appear sporadically. Almost every semantic paper is **co-authored with a French institution** (Tours, Paris-Est, Nantes/Inria, Paris 8, Bourgogne, LIP6).

### Cited Findings
- **Senegal**
  - UGB Saint-Louis: SenPeer 2006, RDF survey 2012, ontology-guided mining 2016, KG outliers 2022, NoSQL survey 2025.
  - UCAD Dakar: GBIF federation 2014-15; Vol. 35 guest editor Idrissa Sarr.
  - UADB Bambey: Gaoussou Camara, co-author on EPICAM and Vol. 35 guest editor.
  - UIDT Thiès: ontology-alignment preprint 2021.
  - Sources: [9331](https://arima.episciences.org/9331), [1956](https://arima.episciences.org/1956), [1847](https://arima.episciences.org/1847), [2558](https://arima.episciences.org/2558), [1976](https://arima.episciences.org/1976), [11537](https://arima.episciences.org/11537), [hal-03330388](https://inria.hal.science/hal-03330388v1), [17120](https://arima.episciences.org/17120)
- **Cameroon**
  - Univ. Yaoundé I / UMMISCO: EPICAM 2023, Ewondo NER and ASR, Wolof/Swahili/Fongbe speech, CV skills, geographic metadata federation (with ENSP and INC), plus heavy epidemiological modelling (Bowong, Tewa, Emvudu).
  - Univ. Douala: COVID cough classification. Univ. Dschang: language vitality.
  - Sources: [11537](https://arima.episciences.org/11537), [6810](https://arima.episciences.org/6810), [15225](https://arima.episciences.org/15225), [1975](https://arima.episciences.org/1975), [14864](https://arima.episciences.org/14864), [hal-03410112](https://hal.science/hal-03410112v1)
- **Burkina Faso**: Univ. Joseph Ki-Zerbo and Univ. Nazi Boni (ontology-guided mining); Univ. Norbert Zongo Koudougou (education mediation tool). — [2558](https://arima.episciences.org/2558); [10106](https://arima.episciences.org/10106)
- **Mali**: USSGB/IUDT Bamako (Mediev'Enl ontology); USTTB (federated security domains). — [15160](https://arima.episciences.org/15160); [8610](https://arima.episciences.org/8610)
- **Mauritania**: Univ. de Nouakchott Al-Aasriya (semantic e-learning). — [10797](https://arima.episciences.org/10797)
- **Benin**: Univ. Abomey-Calavi / IMSP (ICU monitoring); CPU Cotonou (retinopathy). — [1999](https://arima.episciences.org/1999); [1502](https://arima.episciences.org/1502)
- **Maghreb**
  - Algeria: CERIST/USTHB (semantic web-service composition); Batna (e-learning); Oran group (cancer and chemotherapy models).
  - Morocco: EMI (water IS with ontology/thesaurus); Hassan II Casablanca (HIV/HBV models, MADEV).
  - Tunisia: Manouba, Sfax (information retrieval).
  - Sources: [1928](https://arima.episciences.org/1928), [1854](https://arima.episciences.org/1854), [5477](https://arima.episciences.org/5477), [5390](https://arima.episciences.org/5390)
- **Not found in the semantic or health-IS subset**: Gabon, Côte d'Ivoire, Madagascar (Madagascar appears only in a land-use Markov paper), anglophone East and Southern Africa (except one South African data-mining paper in the 2007 ARIMA/SACJ joint issue), and Nigeria. — [arima.episciences.org/1875](https://arima.episciences.org/1875)

### Inferences
- The geography mirrors ARIMA's francophone, Inria/IRD-linked network (CARI is co-organised with Inria, IRD and LIRIMA). Anglophone African semantic-health work (H3ABioNet/SCDO, VODAN-Africa, UCT/Keet) is entirely absent. It is published elsewhere, as documented in `africa_semantic_kg_research.md`.

### Gaps
- Author-level affiliations come from HAL `structName_s` and from PDF headers for five papers. For older papers, HAL structure lists include lab-network umbrellas such as LIRIMA, so the country lists can overstate the actual author spread.

## Q4. How do these works relate to global standards (FHIR, SNOMED, ICD, OWL, SKOS, SPARQL)?

### Takeaway
W3C semantic-web standards appear (RDF, OWL-DL, SWRL, SPARQL, DBpedia, OWL API), but **only in non-health papers**. **No ARIMA paper uses or cites FHIR, HL7, SNOMED CT, ICD, LOINC, openEHR, DHIS2 or OpenMRS**, and SKOS is not used either. The single health-IS paper (EPICAM) relies on OMG MDA/Eclipse EMF, not on health interoperability standards.

### Cited Findings
- RDF/KG: the KG outlier paper formalises a KG as an RDF dataset (TBox and ABox) and experiments on **DBpedia** (`dbo:`/`dbr:` namespaces). — [arima.episciences.org/9331](https://arima.episciences.org/9331)
- RDF storage and query: the 2012 survey covers RDF stores and query processing. — [arima.episciences.org/1956](https://arima.episciences.org/1956)
- OWL-DL, SWRL, SPARQL and Protégé are used in Mediev'Enl (2025), which cites CIDOC-CRM and LOD as related work. — [arima.episciences.org/15160](https://arima.episciences.org/15160)
- OWL API and DL-Query appear in the semantic e-learning platform (2022), aligned conceptually with IEEE LOM, xAPI/SCORM and IMS SS e-learning standards. — [arima.episciences.org/10797](https://arima.episciences.org/10797)
- Ontology alignment and OAEI: the 2021 HAL preprint. — [HAL hal-03330388](https://inria.hal.science/hal-03330388v1)
- Geographic metadata standards are unified into a canonical language and mapped to LDAP. The abstract does not name the standards (e.g. ISO 19115), and I did not verify them. — [arima.episciences.org/1975](https://arima.episciences.org/1975)
- EPICAM uses OMG MDA (CIM/PIM/PSM) via Imogene on Eclipse EMF/Ecore. It cites Gasevic et al., *Model Driven Engineering and Ontology Development*, but no health data standard. The full text matched no "FHIR", "DHIS" or "OpenMRS" terms. — [arima.episciences.org/11537](https://arima.episciences.org/11537)

### Inferences
- For a project on semantic interoperability and KGs for African health, ARIMA provides **methodological building blocks**: KG quality checking, ontology-guided mining, ontology alignment, P2P semantic mediation, RDF storage, and MDA for evolving surveillance systems. It provides **no prior art** on clinical terminologies or FHIR.
- EPICAM's MDA metamodel (Ecore) is a natural candidate for model-to-ontology transformation (Ecore → OWL/SHACL) to expose TB surveillance data as a KG. The same authors' ontology-learning-from-code work points in this direction.

### Gaps
- I did not read full texts beyond five PDFs, so minor mentions of standards (e.g. ICD in passing) in other health-modelling papers cannot be excluded. Their abstracts contain no such terms.

## Q5. Trends over time and gaps

### Takeaway
There are three phases:
1. **2005-2009**: early CARI/TAM-TAM work on mediation, thesauri and semantic web services, mostly Maghreb and Senegal with French partners.
2. **2012-2016**: RDF storage and ontology-guided mining (UGB and Burkina).
3. **2022-2025**: KGs, ontology-based e-learning and heritage ontologies.

Health informatics remains rare: one HIS paper (2023) and a few imaging/ML papers. Volume is low and flat, and the corpus says more about **where African semantic-health research does *not* publish** than about the field itself.

### Cited Findings
- Timeline of the core semantic papers: 2006 SenPeer → 2006 water IS with ontology/thesaurus → 2009 semantic web-service composition (CARI 2008) → 2012 RDF storage survey → 2016 ontology-guided pattern mining (CNRIA 2015) → [2021 ontology-alignment preprint] → 2022 KG outlier detection (Vol. 35) → 2022/23 semantic e-learning platform → 2025 Mediev'Enl ontology. — [1847](https://arima.episciences.org/1847), [1854](https://arima.episciences.org/1854), [1928](https://arima.episciences.org/1928), [1956](https://arima.episciences.org/1956), [2558](https://arima.episciences.org/2558), [9331](https://arima.episciences.org/9331), [10797](https://arima.episciences.org/10797), [15160](https://arima.episciences.org/15160)
- Health-informatics timeline: 2002 retinopathy imaging (Benin) → 2005 renal ultrasound (Morocco/Senegal) → 2015 ICU video monitoring (Benin) → 2023 EPICAM TB surveillance software (Cameroon/Senegal) → 2025 COVID cough DL (Cameroon). — [1502](https://arima.episciences.org/1502), [1841](https://arima.episciences.org/1841), [1999](https://arima.episciences.org/1999), [11537](https://arima.episciences.org/11537), [14864](https://arima.episciences.org/14864)
- From 2019 onward, African-language NLP and speech appears (Ewondo, Wolof, Swahili, Fongbe; Yaoundé I), but with no health or terminology applications. — [6810](https://arima.episciences.org/6810), [15225](https://arima.episciences.org/15225), [14398](https://arima.episciences.org/14398)
- Annual output is small. Recent volumes contain 1 to 7 papers each: Vol. 39 (2023) has 3, Vol. 40 (2024) has 4, Vol. 43 (2025) has 5, Vol. 46 (2026) has 1. — [Episciences API volumes](https://api.episciences.org/api/volumes?rvcode=arima&pagination=false)

### Inferences
- **Gaps that a new contribution could fill in ARIMA**:
  1. Health ontologies or KGs grounded in African data, such as IDO/OBO extensions for TB, malaria or NTDs, and traditional medicine.
  2. FHIR/DHIS2/OpenMRS semantic interoperability (terminology binding, ConceptMaps, SKOS mappings between national data dictionaries and WHO SMART/DAK).
  3. Linking compartmental epidemic models with surveillance KGs, bridging ARIMA's strong mathematical-epidemiology community with semantic data.
  4. Multilingual health terminologies (SKOS-XL/OntoLex) for Ewondo, Wolof, Fongbe and Swahili, building on the Yaoundé I NLP group.
  5. SHACL-based data-quality validation for health KGs, a natural follow-on to the UGB KG-outlier work.
- ARIMA's mathematical identity and low throughput suggest a project like this should treat it as a secondary, francophone-audience venue. It suits a methodological paper or a CARI special issue, especially with the established editorial network (Atemezing, Camara, Sarr, Watson; Tchuenté, Gmati, Roche).

### Gaps
- The trend analysis covers Episciences and HAL only. CARI proceedings, the legacy ARIMA site and theses (UGB, UASZ, Yaoundé I) were not systematically inventoried. They likely hold more ontology and health work by the same groups.
- No citation counts or downstream-impact data were collected for any ARIMA paper.
