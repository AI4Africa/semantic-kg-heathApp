# Ontologies, Semantic Web, Knowledge Graphs and Semantic Interoperability for Health in African Contexts (c. 2010 - 2026)

Scope note: compiled 2026-10-28 from about 15 web searches (search-result snippets plus project and publisher landing pages). Most items were checked only at abstract or landing-page level, not full text. Maturity labels used: **[Research]** (a paper or prototype), **[Pilot]** (deployed at a limited number of sites), **[Production]** (routine national or programme use), **[Draft standard]**.

## FAIR data in Africa: VODAN-Africa, FAIR Data Points, data visiting

### Takeaway
VODAN-Africa is the flagship African FAIR-health effort. From 2020 to 2024 it deployed FAIR Data Points (FDPs) in clinics: reports say 80 to 88 facilities in about 8 countries. Data stays in residence and is "visited" by algorithms. The main publication set is the *Data Intelligence* 4(4) 2022 special issue. The work is well documented as pilot and proof-of-concept. I found no evidence of national production scale.

### Cited Findings
- VODAN-Africa curates patient data at the point of care, following the FAIR principles. A CEDAR-based system lets hospitals and clinics produce FAIR data from outpatient, antenatal and COVID-related records, and the data are stored in the local clinics and hospitals. Date: GO FAIR news, 21 Apr 2022. [Pilot] — [GO FAIR: VODAN Africa to deploy digital health systems across Africa](https://www.go-fair.org/2022/04/21/vodan-africa-to-deploy-digital-health-systems-across-africa/)
- Deployment scale, which sources report differently: one LUMC item says the system is "being deployed across 88 health facilities in 8 African countries". Another source says "over 80 clinics across 8 countries". — [LUMC Global news](https://lumcglobal.nl/news-updates/vodan-africa-health-system-is-being-deployed-across-88-health-facilities-in-8-african-countries/); [LUMC 2024: Learning from African health data without relocating it](https://www.lumc.nl/en/news/2024/learning-from-african-health-data-without-relocating-it)
- A 2021 *Advanced Genetics* paper lists the FAIR data architecture as deployed in Uganda, Ethiopia, Liberia, Nigeria, Kenya, Somalia, Tanzania, Zimbabwe and Tunisia. That is 9 countries, which conflicts with the "8 countries" figure above. — [Advanced Genetics (Jun 2021), DOAJ](https://doaj.org/article/336a5eda147c4f1b8856e511c804dd42)
- Data-visiting milestone: a "historic data visit" between Africa and Europe, run between two FAIR Data Points where the data stays stored "in-residence". Patient data visit across continents "without loss of ownership". The date was not visible in the snippet; it is probably 2022 to 2023. — [EEPA: VODAN Africa reaches a milestone](https://www.eepa.be/?p=4108)
- LUMC 2024 news describes learning from African health data "without relocating it", by running an algorithm across FDPs to produce aggregate results. — [LUMC 2024](https://www.lumc.nl/en/news/2024/learning-from-african-health-data-without-relocating-it)
- Mirjam van Reisen (Leiden University / LUMC / Tilburg University) is the international coordinator and global PI of VODAN Africa and Asia. Her stated position is that countries should keep ownership of the original data and not move it to a central location in another country. — [Leiden Univ. publications page](https://www.universiteitleiden.nl/en/staffmembers/mirjam-van-reisen/publications); [Leiden 2020 news](https://www.universiteitleiden.nl/en/preview/news/2020/03/data-science-can-play-a-key-role-in-combating-coronavirus)
- *Data Intelligence* (MIT Press / Chinese Academy of Sciences) vol. 4, no. 4 (2022), special issue on patient health records and VODAN-Africa. Papers I could identify from listings:
  - van Reisen & Mons, "Introduction to the Special Issue: Data Intelligence on Patient Health Records", DI 4(4): 671-672.
  - Basajja, van Reisen & Oladipo, "FAIR equivalency with regulatory framework for digital health in Uganda", DI 4(4): 771-797.
  - Taye et al., "FAIR equivalency with regulatory framework for digital health in Ethiopia", DI 4(4): 813-826.
  - Basajja et al., "Proof of concept and horizons on deployment of FAIR data points in the COVID-19 pandemic", DI 4(4): 917-937.
  - Jati et al., "Data access, control, and privacy protection in the VODAN-Africa architecture", DI 4(4): 938-954. The authors describe it as a "(first) practice, a reference implementation in development".
  - Source: [Leiden repository listing](https://scholarlypublications.universiteitleiden.nl/access/item%3A4309287/view); [Tilburg: Data access control and privacy protection](https://research.tilburguniversity.edu/en/publications/data-access-control-and-privacy-protection-in-the-vodan-africa-ar/)
- Other related VODAN publications from the listings: "Terminology for a FAIR framework for the Virus Outbreak Data Network" and "Design of a FAIR digital data health infrastructure in Africa". — [Tilburg: Terminology for a FAIR framework](https://research.tilburguniversity.edu/en/publications/terminology-for-a-fair-framework-for-the-virus-outbreak-data-netw/); [Tilburg: Design of a FAIR digital data health infrastructure](https://research.tilburguniversity.edu/en/publications/design-of-a-fair-digital-data-health-infrastructure-in-africa-for/)
- Francisca Oladipo (Nigeria; VODAN-Africa) presented the special issue at an AU-EU research conference (RAEE, 2022). The slides cover "critical issues for AU-EU collaboration on health and science". — [RAEE presentation PDF](https://raee.eu/wp-content/uploads/2022/02/RAEE-Presentation-Critical-Issues-for-AU-EU-Collaboration-on-Health-and-Science-OLADIPO.pdf)
- VODAN work appears in *FAIR Connect* 1(1) 2023, pp. 55-61 (IOS Press / SAGE), and in SWAT4HCLS 2022, a semantic-web life-sciences venue. — [FAIR Connect 10.3233/FC-221510](https://journals.sagepub.com/doi/reader/10.3233/FC-221510); [SWAT4HCLS 2022](https://swat4ls.org/?p=3454)
- LUMC Global pages cover "FAIR ethical patient data records deployment in health facilities in Africa" and "Semantic technology to ensure FAIR patient data in Africa". — [LUMC Global p=2442](https://lumcglobal.nl/?p=2442); [LUMC Global p=2891](https://lumcglobal.nl/?p=2891)
- The project's own news site is vodan-totafrica.info. — [VODAN news](https://vodan-totafrica.info/vodan-news-page.php?i=62)

### Inferences
- The FAIR Data Point model (CEDAR templates, then RDF, then FDP, then federated query or "data visiting") is the clearest African example of semantic-web technology used *at the clinic*. It is also framed as a data-sovereignty architecture, which makes it a strong talking point for slides on "sovereignty by design".
- The varying facility and country counts suggest the deployment changed over time. Slides should cite one dated figure, e.g. "88 facilities, 8 countries (LUMC)".
- The regulatory-equivalency papers (Uganda, Ethiopia) show FAIR being tied to national data-protection law, which is an under-recognised strand of the work.

### Gaps
- The 2025-2026 status of VODAN-Africa FDPs (whether they are still operating, or institutionalised by ministries) was not found.
- I did not open the per-country full texts for Kenya, Nigeria, Liberia or Tanzania. No dedicated Tanzania paper surfaced.
- Independent (non-VODAN) evaluations of the data-visiting model were not found.

## Ontologies for African health contexts (malaria, Ebola, HIV/TB, sickle cell, traditional medicine, MNCH, COVID)

### Takeaway
The most mature Africa-relevant ontologies are the **Sickle Cell Disease Ontology (SCDO)**, which is African-led (H3ABioNet/SADaCC) and backs a pan-African registry, and **IDOMAL** for malaria. African Traditional Medicine (ATM) ontologies are a long-running research thread, mostly in francophone Africa (Cameroon/Gabon, Senegal, West Africa), but they stay at research or prototype stage. Ebola resources were mostly built from outside Africa.

### Cited Findings
- **SCDO**: built by H3ABioNet with the Sickle Pan African Network (SPAN), and later with SADaCC and SPARCO. It standardises SCD terminology and links to SNOMED, ICD and OMIM. SADaCC "spearheaded" the SCDO, and the Pan-African SCD registry is built on it. — [OBO Foundry SCDO](https://obofoundry.org/ontology/scdo); [sickleinafrica.org](https://sickleinafrica.org/node/39184)
- The SCDO publication in *OMICS* (2020) is titled "Enabling collaborative research and co-designing of new planetary health applications". It reports a 4th SCDO workshop in Cape Town with 44 participants from 14 countries. — [PMC7549008](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7549008/); [Univ. of Ghana Pure](https://pure.ug.edu.gh/en/publications/the-sickle-cell-disease-ontology-enabling-collaborative-research--3/)
- A companion paper appeared in *Database* (OUP): "The Sickle Cell Disease Ontology: enabling universal sickle cell-based knowledge representation". — [DukeSpace](https://dukespace.lib.duke.edu/dspace/handle/10161/21575)
- BioPortal lists the latest SCDO release as 2021-04-15, with status Beta. **[Research → registry use]** — [BioPortal SCDO](https://bioportal.bioontology.org/ontologies/SCDO)
- **IDOMAL**: an application ontology covering the clinical, epidemiological and biological aspects of malaria plus control interventions. It is in the OBO Foundry library. — [OBO Foundry IDOMAL](https://obofoundry.org/ontology/idomal)
- **SIEMA**: a semantic framework for malaria surveillance that uses IDOMAL and other OWL ontologies with SADI semantic web services to link distributed data. **[Research]** — [OJPHI 2018](https://ojphi.jmir.org/2018/1/e62316/)
- **SDIDS**: an ontology-driven platform using SPARQL to integrate heterogeneous data. Its proof of concept used malaria surveillance data in **Uganda**, with plans to extend to under-5 mortality causes across Africa. **[Research/PoC]** — [OJPHI 2018](https://ojphi.jmir.org/2018/1/e62316/)
- Gates Grand Challenges grant: "Semantic framework to support evolution and interoperability" of malaria data across countries including Uganda and Gabon, using MARA data sources. The grant text notes that malaria data were "scattered in different formats across diverse organizations". — [Grand Challenges](https://gcgh.grandchallenges.org/grant/semantic-framework-support-evolution-and-interoperability)
- 2020 medRxiv review, "Applied Ontologies for Global Health Surveillance and Pandemic Intelligence". Malaria is its central case study. It covers the Vector Surveillance and Management Ontology (VSMO), PROV-O for provenance and explainability, and semantic data federation. — [medRxiv 2020.10.17.20214460](https://www.medrxiv.org/content/10.1101/2020.10.17.20214460.full.pdf)
- **Ebola**: "An Ebola virus-centered knowledge base" (Kamdar & Dumontier, *Database* 2015) is a Linked Data/SPARQL KB built during the West African epidemic. It focuses on viral and molecular biology, not surveillance. **[Research; non-African authors]** — [PMC4460400](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4460400/)
- The University of Pittsburgh MIDAS Ebola Epidemic Chronology provides machine-interpretable representations of 27 Ebola epidemics (23 historical, 4 ongoing). — [One Health Initiative](https://onehealthinitiative.com/a-one-health-related-ebola-epidemic-chronology-project-department-of-biomedical-informatics-university-of-pittsburgh-usa/)
- A Uganda 2012 Ebola outbreak dataset was encoded with the Apollo-SV ontology (Zenodo, 2017). — [Zenodo 572253](https://zenodo.org/record/572253)
- **African Traditional Medicine (ATM) ontologies**, in date order:
  - Atemezing & Pavón (2008/2009), "An ontology for African Traditional Medicine". It underpins a knowledge-management system controlled by a multi-agent system. — [UCM record](https://produccioncientifica.ucm.es/documentos/5de79c342999524dcbea6b38?lang=en); [Springer DCAI 2008](https://link.springer.com/doi/10.1007/978-3-540-85863-8_39)
  - Angole et al. (KES journal, 2012/2013): a methodology for structuring ATM knowledge as an extension of BFO. — [IOS Press KES-130263](https://content.iospress.com/articles/international-journal-of-knowledge-based-and-intelligent-engineering-systems/kes00263)
  - Tekemetieu, Koussoube & Fotso (2016), *Kybernetes* 45(?), doi 10.1108/K-02-2015-0053: a computer-aided diagnosis system on a "deep ontology" of ATM. It is a Java web platform with a JADE multi-agent system. The healers were from Gabon and Cameroon, and the authors acknowledge limited coverage. The first author is at IUT de Douala, Cameroon. — [Emerald](https://emerald.com/insight/content/doi/10.1108/K-02-2015-0053/full/html)
  - Earlier Cameroonian precursor: Fotso (1999), MEDITRA knowledge base on African traditional herbal medicine (Université de Yaoundé I). I saw only a citation. — [cited in Springer chapter](https://link.springer.com/doi/10.1007/978-3-540-85863-8_39)
  - **ontoMEDTRAD**: a formal ontology plus an icon-based visual representation of West African traditional-medicine recipes, for practitioners who are not literate in official languages. — [AfricArXiv/UbuntuNet](https://africarxiv.ubuntunet.net/handle/1/8812)
  - Senegal: a 2018 doctoral thesis at Université Gaston Berger (Saint-Louis), "Système de gestion de la médecine traditionnelle dans une plateforme web social et sémantique", based on a visual ontology. It is hosted on the Senegal health-information open data portal. — [informationsanitaire.sec.gouv.sn PDF](https://informationsanitaire.sec.gouv.sn/dataset/322b0f65-7c6a-44b1-9c6b-e64083ece98e/resource/730d15d4-d852-4054-be16-b70895b6d0fb/download/systeme-de-gestion-de-la-medecine-traditionnelle-dans-une-plateforme-web-social-et-sementique-un.pdf)
  - BioPortal hosts an "ATMO" (African Traditional Medicine Ontology) entry. — [purl.bioontology.org/ontology/ATMO](https://purl.bioontology.org/ontology/ATMO)
  - Gbenga et al. (2025) reviewed 20 studies on hybrid ontology plus machine-learning systems for ATM. Reported advances: ontology-driven KR, semantic interoperability and AI-enhanced diagnostic support. — [IDEAS/RePEc 2025](https://ideas.repec.org/a/bcp/journl/v9y2025issue-9p1031-1037.html)
- Cameroon tuberculosis surveillance platform built with UMMISCO, MEDES, Institut Pasteur du Cameroun and the national TB programme. The snippet does not say whether it uses ontologies. — [DICAMES repository](https://dicames.online/jspui/handle/20.500.12177/7901)

### Inferences
- ATM ontology work is a distinct, largely francophone and Central/West African research lineage, dating from 2008 to 2025. Its recurring design pattern is ontology plus multi-agent system, often with visual or iconic interfaces for non-literate users. It has not moved into production or clinical integration.
- SCDO is the best example of an *African-led OBO-style ontology tied to an operational registry*. It is a good model for other disease-specific ontologies, such as NTDs.
- For Ebola, the semantic assets (Ebola-KB, Apollo-SV datasets, MIDAS) came mainly from US/EU groups. This illustrates the "built about Africa vs built in Africa" tension.

### Gaps
- I found no specific Africa-led ontologies for **HIV, TB, NTDs or maternal/child health** in this session. Existing global resources (e.g. CIEL, IDO extensions, WHO SMART DAK data dictionaries) are likely the de facto vocabularies, but this was not verified.
- COVID-19 ontologies (e.g. CIDO, COVoc) used specifically in African deployments were not verified, beyond VODAN's CEDAR/WHO CRF-based templates.
- The ATMO BioPortal entry's authorship, date and maintenance status were not checked.
- The volume and issue for the Tekemetieu et al. 2016 *Kybernetes* paper were not confirmed.

## Semantic interoperability research in Africa (DHIS2/OpenMRS, FHIR, HIEs, surveillance, One Health)

### Takeaway
Interoperability in African HIS is mostly **syntactic and architectural**: OpenHIE/OpenHIM, OpenMRS-to-DHIS2 indicator exchange, and a gradual move to FHIR. Ontology-based semantic mediation shows up in research prototypes (malaria/SDIDS) rather than in national systems. WHO SMART Guidelines (DAK, then FHIR IG with CQL) are the main route by which computable semantics are entering African programmes. Rwanda and Zambia are early adopters.

### Cited Findings
- Kenya: a field test exchanged indicator data from KenyaEMR (OpenMRS) to DHIS2 at a health facility. It found that electronically transmitted data kept the accuracy and completeness needed for indicators. This was pre-FHIR. **[Pilot]** — [PMC5266757](https://pmc.ncbi.nlm.nih.gov/articles/PMC5266757)
- Kenya: the OpenHIE wiki lists HAPI FHIR work and a terminology service including a National Health Data Dictionary, marked as early implementation. — [OHIE wiki](https://wiki.ohie.org/x/fQGUC)
- Rwanda HIE: the OpenHIM-based interoperability layer handled exchange between OpenMRS, LabWare, NIDA (national ID) and DHIS2, with a client registry on HAPI FHIR. **[Production/Pilot]** — [OHIE: Creating a Health Information Exchange System in Rwanda](https://ohie.org/?p=44708)
- Rwanda FHIR status: FHIR is "advised but not strictly mandated", supports a few use cases and is at an early stage of adoption, per a State of FHIR 2026 jurisdiction summary. This is secondary, non-peer-reviewed. — [packages.fhir.org/jurisdictions/RW](https://packages.fhir.org/jurisdictions/RW); [simplifier.net/jurisdictions/RW](https://simplifier.net/jurisdictions/RW)
- WHO SMART Guidelines, antenatal care: Rwanda and Zambia have worked with WHO since 2018 to adapt the 2016 ANC recommendations through the Digital Adaptation Kit (DAK) approach (Tunçalp et al., 2022). **[Pilot]** — [PMC8814973](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8814973/)
- A multi-country DAK contextualisation study (Ethiopia, Ghana, Malawi, Zambia, Zimbabwe) found that national contextualisation needed specific requirements, and proposed refinements to the DAKs. — [Utrecht University repository](https://dspace.library.uu.nl/handle/1874/460848)
- The WHO SMART ANC FHIR Implementation Guide provides computable (FHIR/CQL) DAK artefacts. It is a working draft, "not tested or validated for production use". **[Draft standard]** — [build.fhir.org smart-anc](https://build.fhir.org/ig/WorldHealthOrganization/smart-anc/)
- WHO **EmCare**: an open-source, FHIR-native app supporting CQL (Google Open Health Stack), piloted in **Cameroon** (and Iraq) for newborn and child care in emergencies. **[Pilot]** — [Google Open Health Stack: EmCare](https://developers.google.com/open-health-stack/stories/emcare)
- A narrative review (Stud Health Technol Inform, 2024) lists CQL, FHIR Clinical Reasoning and CDS Hooks as the standards for turning guidelines into CDS. — [IOS Press SHTI240825](https://ebooks.iospress.nl/pdf/doi/10.3233/SHTI240825)
- OpenLMIS (supply chain) interoperability work, such as FHIR Location/registry integration, is documented on its wiki. — [OpenLMIS wiki](https://openlmis.atlassian.net/wiki/x/QARkHg)
- Senegal (francophone): national health information portal work (SNIS), and a 2012 eHealth platform project starting from national health-system architecture. These are news items, not semantic-web research. — [Osiris.sn](https://osiris.sn/vers-l-elaboration-d-un-portail-unique-de-l-information-sanitaire.html); [APA news](https://fr.apanews.net/news/senegal-lancement-dun-portail-dinformations-sur-les-donnees-sanitaires/)
- One Health / KG: Georgetown Global Health hosted an event on "Knowledge graphs for scalable data integration in global health". The content was not verified. — [Georgetown event](https://globalhealth.georgetown.edu/events/knowledge-graphs-for-scalable-data-integration-in-global-health)

### Inferences
- The realistic entry point for KGs in African HIS is **downstream of FHIR and DHIS2**: building a KG from FHIR resources and DHIS2 metadata (data elements, org-unit hierarchies), with SMART DAK data dictionaries as the shared vocabulary layer. That is more realistic than replacing these systems.
- DAK contextualisation findings (national adaptations needed) suggest a role for formal alignment, e.g. SKOS mappings between national data dictionaries and WHO DAK concepts.

### Gaps
- No peer-reviewed study was found that evaluates *semantic* (terminology/ontology-level) interoperability across OpenMRS/DHIS2/FHIR in Kenya, Uganda or Nigeria. The CIEL/OCL (Open Concept Lab) role in African OpenMRS deployments was not verified this session.
- SORMAS (outbreak surveillance used in Nigeria, Ghana and elsewhere): no semantic or ontology layer was verified.
- Pharmacovigilance KGs and health-insurance-claims KGs in Africa: no sources found.
- Africa CDC or AU-level interoperability frameworks (e.g. a digital health strategy referencing FHIR or terminology standards) were not verified.

## Genomics and biobanking: H3Africa, H3ABioNet, phenotype standards

### Takeaway
H3Africa/H3ABioNet built the continent's main **phenotype harmonisation and ontology-mapping capability**: a standard CRF, REDCap toolkits, mapping data elements to ontologies, and spinning off SCDO. They report gaps in existing ontologies for African phenotypes.

### Cited Findings
- The H3Africa Phenotype Harmonisation Working Group was set up in 2014. It catalogued core phenotypes measured in more than three studies and chose REDCap for data-collection toolkits because H3Africa already used it widely. — [H3Africa WG archive](https://h3africa.org/?p=3312); [H3Africa WG PDF (2018)](https://h3africa.org/wp-content/uploads/2018/10/20_Pheno_Harmon_WG.pdf)
- H3ABioNet and the WG built phenotype-specific data-collection toolkits aligned with global standards and adapted for African data. The H3Africa Standard CRF was adopted by cycle-2 studies. Post-hoc harmonisation was done across six cardiovascular studies. — [UCT ZivaHub: H3ABioNet/H3Africa Phenotype Standards Project](https://zivahub.uct.ac.za/projects/H3ABioNet_H3Africa_Phenotype_Standards_Project/149305); [CINECA webinar (2019)](https://www.cineca-project.eu/news-events-all/h3abionet-experiences-in-phenotype-data-harmonisation-and-standards-development)
- An ISMB 2018 Bio-Ontologies abstract describes H3ABioNet harmonising H3Africa data and mapping it to ontologies, and identifying gaps in existing ontologies, including the SCDO. In 2018, data covered more than 100,000 participants, intended for deposit in EGA. — [ISMB 2018 Bio-Ontologies](https://www.iscb.org/cms_addon/conferences/ismb2018/bioontologies.php)
- Zass, Johnston, Benkahla et al. (2023), "Developing clinical phenotype data collection standards for research in Africa", *Global Health, Epidemiology and Genomics*. — [DOAJ](https://doaj.org/article/871f65ab4c9c4f8aac3762bb1f326fd6); [PMC10522421](https://pmc.ncbi.nlm.nih.gov/articles/PMC10522421/)

### Inferences
- H3ABioNet's experience (CRF, then ontology mapping, then gap ontologies like SCDO) is the main African precedent for FAIR phenotype data. It complements VODAN's clinical FDP work, and the two could be combined in a pan-African health KG proposal.

### Gaps
- AfriGen-D, the African Genome Variation Project, and post-H3Africa (after 2022 funding) data-governance and ontology activities were not covered in this session.
- Whether H3Africa catalogue metadata are exposed as RDF/DCAT or via Beacon/GA4GH standards was not verified.

## NLP and language: African-language medical terminology, benchmarks, LLMs and chatbots

### Takeaway
AfriMed-QA (ACL 2025, Best Social Impact Paper) is the reference benchmark. It shows that LLMs underperform on African clinical questions compared with USMLE-style tests. Language-specific work is thin. Examples: isiZulu ontology verbalisation (Keet, UCT), Runyankore health NLG, Amharic/Tigrinya MT error taxonomies, and Swahili maternal-health LLMs (Jacaranda's UlizaLlama/UlizaMama). Terminology licensing and translation of SNOMED/ICD into African languages remain largely unaddressed in the literature I found.

### Cited Findings
- **AfriMed-QA**: the authors describe it as the first pan-African, multi-specialty medical QA dataset. It draws on 60+ medical schools, 16 countries (some versions say 15) and 32 specialties. v2 has about 15,275 English questions, including 4,000+ expert MCQs, short-answer questions and consumer queries. 30 LLMs were evaluated. MCQ performance lags MedQA/USMLE, biomedical LLMs underperform general models, and small edge models struggle to pass. Raters preferred LLM answers over clinician answers on consumer queries. License CC-BY-NC-SA 4.0, on Hugging Face as `intronhealth/afrimedqa_v2`. Venue: ACL 2025 (long), Best Social Impact Paper. — [arXiv 2411.15640](https://arxiv.org/html/2411.15640v4); [ACL Anthology 2025.acl-long.96](https://preview.aclanthology.org/setup/2025.acl-long.96); [Google Research](https://research.google/pubs/afrimed-qa-a-pan-african-multi-specialty-medical-question-answering-benchmark-dataset/)
- **Jacaranda Health (Kenya)**: UlizaLlama is described as the first Swahili health LLM and is open source. It was trained on messages from the PROMPTS SMS service, which receives 4,000 to 15,000 messages a day; 650,000 mothers were registered in 2024. Jacaranda estimates about 30% error, so humans take over when needed. The model triages and prioritises urgent messages. Swahili is preferred by 60% of PROMPTS users. Whisper fine-tuned for Swahili voice is planned. **[Production SMS service; LLM component pilot/early production]** — [IDRC story](https://idrc-crdi.ca/en/stories/technology-support-maternity); [AI4D blog](https://www.ai4d.ai/blog/revolutionizing-maternal-healthcare-with-ai); [Microsoft Research: Jacaranda PROMPTS](https://www.microsoft.com/en-us/research/project/jacaranda-prompts/); [The Standard (Kenya)](https://thestandard.ke/business/amp/health-science/article/2001503409/jacaranda-to-roll-out-ai-driven-initiatives-to-improve-healthcare-systems)
- The paper "Building Maternal Health LLMs for Low-Resource Settings" (Jacaranda with Google engineers) was reportedly presented at the NeurIPS 2025 GenAI for Health workshop. The source is a LinkedIn post, so it is unverified in proceedings. — [LinkedIn (S. Mbugua)](https://ke.linkedin.com/in/sylvia-mbugua)
- **Maria Keet (UCT)**: an LDK 2017 paper motivates isiZulu localisation of medical ontologies used in Sub-Saharan Africa. It analyses part-whole relations in isiZulu vs English and finds underspecification that challenges transitivity. Related work includes verbalisation patterns for part-whole relations (with L. Khumalo, INLG 2017) and OWLSIZ, an isiZulu controlled natural language for questions from ontologies (Mahlaza & Keet). — [UCT pubs eprint 1239](https://pubs.cs.uct.ac.za/id/eprint/1239/); [ACL Anthology: C. Maria Keet](https://preview.aclanthology.org/update-css-js/people/c/c-maria-keet); [Keet OE book slides on multilingual ontologies](https://people.cs.uct.ac.za/%7Emkeet/OEbook/slides/L9NLOE19.pdf)
- Byamugisha, Keet & DeRenzi: a Runyankore (Uganda) grammar engine evaluated for personalised healthcare messages. — [ACL Anthology: C. Maria Keet](https://preview.aclanthology.org/update-css-js/people/c/c-maria-keet)
- The Mafoko dataset paper (arXiv 2508.03529, 2025) says South African multilingual terminology is "fragmented, locked in non-machine-readable formats", and names isiZulu healthcare diagnostics as a target. It is not by Keet. — [arXiv 2508.03529](https://arxiv.org/pdf/2508.03529v3)
- Nigatu et al. (EMNLP 2025): a taxonomy of healthcare MT errors for Amharic and Tigrinya. Errors cluster around medical terminology and procedure descriptions. Pre-translation fixes did not reduce clinical risk when the base model was weak. — [ACL Anthology: Blen Gebremeskel](https://aclanthology.org/people/blen-gebremeskel/unverified/); [MBZUAI: Viability of MT for healthcare in low-resourced languages](https://irep.mbzuai.ac.ae/items/e5dffea1-5dc8-4b1f-b2cd-c23fdf518833)
- Swahili: research on translating non-lexicalised health-care terms finds that Swahili lags in lexicalising health terms, so translators adapt terms. — [NISC abstract](https://www.nisc.co.za/products/abstracts/38112/the-translation-of-non-lexicalised-terms-in-swahili-health-care-texts)
- A 2026 Bologna MA thesis on English-Swahili medical MT reported that NLLB had better semantic alignment and clinical-safety parity, while Google Translate scored higher on fluency. It is a student thesis, so treat it as low weight. — [AMS Laurea Bologna](https://amslaurea.unibo.it/id/eprint/38249/)
- An AfricaNLP 2025 review (Swahili, Yoruba, Hausa, Igbo) reports domain-adaptation failures, cultural and linguistic bias and limited explainability, and cites a Swahili chatbot misinterpreting prescriptions. The underlying claim, attributed to Adelani et al. 2021, was not checked. — [AfricaNLP 2025 paper](https://preview.aclanthology.org/vol-to-evt/2025.africanlp-1.32.pdf)

### Inferences
- There is a clear opening for **multilingual SKOS-XL / OntoLex-Lemon health vocabularies** in African languages. Keet's isiZulu work shows that ontology semantics (e.g. part-whole relations) do not map one-to-one across languages, so naive label translation of SNOMED/ICD is risky.
- AfriMed-QA is English-only. KG-grounded (RAG over ontologies) approaches for African-language health QA appear unexplored in the literature found.

### Gaps
- Masakhane health-specific datasets and the status of SNOMED CT/ICD-11 translation into African languages were not verified. Terminology licensing cost was not documented: SNOMED International membership status for African countries was not checked.
- Rwanda or Nigeria LLM health pilots (e.g. government-backed chatbots) were not covered this session.
- Wolof, Yoruba and Hausa clinical terminology resources were not found.

## Research groups, people, communities and venues

### Takeaway
The identifiable African or Africa-focused semantic-health actors are: the VODAN-Africa network (with Leiden/LUMC and Tilburg; Oladipo in Nigeria; Basajja in Uganda; Taye in Ethiopia), H3ABioNet (UCT/SADaCC; Mulder/Zass/Johnston), Maria Keet's group at UCT, francophone ATM-ontology researchers (Cameroon: IUT Douala, Univ. Yaoundé I; Senegal: Univ. Gaston Berger), and the AfriMed-QA consortium (Intron Health, Google Research and partners).

### Cited Findings
- VODAN-Africa authors and affiliations: van Reisen (Leiden/LUMC/Tilburg), Oladipo, Basajja, Taye, Jati. — [Leiden repository](https://scholarlypublications.universiteitleiden.nl/access/item%3A4309287/view); [RAEE slides](https://raee.eu/wp-content/uploads/2022/02/RAEE-Presentation-Critical-Issues-for-AU-EU-Collaboration-on-Health-and-Science-OLADIPO.pdf)
- H3ABioNet / UCT phenotype standards team (Zass, Johnston, Benkahla et al.). — [PMC10522421](https://pmc.ncbi.nlm.nih.gov/articles/PMC10522421/)
- SADaCC (Sickle Africa Data Coordinating Centre), SPAN and SPARCO for SCDO. — [sickleinafrica.org](https://sickleinafrica.org/node/40)
- C. Maria Keet, Associate Professor, Computer Science, UCT. Ontology engineering and isiZulu NLG, with Zola Mahlaza and Joan Byamugisha. — [UCT profile](https://sit.uct.ac.za/node/62686); [Ontolog Forum](https://ontologforum.org/index.php/MariaKeet)
- Cameroon: IUT de Douala (Tekemetieu) and Univ. Yaoundé I (Fotso) on ATM ontologies and knowledge bases. Senegal: Université Gaston Berger thesis on a semantic-web traditional-medicine platform. — [Emerald Kybernetes](https://emerald.com/insight/content/doi/10.1108/K-02-2015-0053/full/html); [Senegal thesis PDF](https://informationsanitaire.sec.gouv.sn/dataset/322b0f65-7c6a-44b1-9c6b-e64083ece98e/resource/730d15d4-d852-4054-be16-b70895b6d0fb/download/systeme-de-gestion-de-la-medecine-traditionnelle-dans-une-plateforme-web-social-et-sementique-un.pdf)
- UMMISCO (IRD-led international lab with African partners), MEDES and Institut Pasteur du Cameroun, on a TB surveillance platform in Cameroon. — [DICAMES](https://dicames.online/jspui/handle/20.500.12177/7901)
- AfriMed-QA consortium: Intron Health (Hugging Face host) and Google Research co-authors, among others. — [Google Research](https://research.google/pubs/afrimed-qa-a-pan-african-multi-specialty-medical-question-answering-benchmark-dataset/)
- AfricaNLP workshop (ACL venues) as a recurring venue for African health NLP. — [AfricaNLP 2025 paper](https://preview.aclanthology.org/vol-to-evt/2025.africanlp-1.32.pdf)

### Inferences
- Much semantic-web capacity for African health is co-produced with European (Leiden, Tilburg) or US (Stanford, Pittsburgh, Google) partners. African-led ontology engineering is strongest in South Africa (UCT) and in francophone ATM work.

### Gaps
- I did not verify current activity of CSIR/CAIR (South Africa) ontology research, Makerere/Mbarara/Jimma informatics groups, ESP Dakar, LIRIMA/Inria Africa, Deep Learning Indaba KG sessions, or any African Semantic Web or KG workshop series. These are plausible leads, but no sources were gathered.

## Applications, challenges and opportunities reported by authors

### Takeaway
Most deployed applications are non-semantic: SMS/LLM maternal-health services, DHIS2/OpenMRS, OpenHIE exchanges. Semantic and KG components are mostly pilots: VODAN FDPs, SMART DAK/CQL, malaria semantic frameworks. Recurring challenges are data scattered across formats and organisations, paper and low digitisation, multilingual terminology gaps, ownership and sovereignty concerns, uneven FHIR adoption and limited model accuracy.

### Cited Findings
- Fragmentation: malaria data "scattered in different formats across diverse organizations". — [Gates Grand Challenges](https://gcgh.grandchallenges.org/grant/semantic-framework-support-evolution-and-interoperability)
- Sovereignty and ownership: VODAN's founding premise is that countries keep ownership and data stays in residence. — [EEPA](https://www.eepa.be/?p=4108); [LUMC 2024](https://www.lumc.nl/en/news/2024/learning-from-african-health-data-without-relocating-it)
- Regulatory alignment: FAIR "equivalency" with national digital-health regulation was analysed for Uganda and Ethiopia. — [Leiden listing](https://scholarlypublications.universiteitleiden.nl/access/item%3A4309287/view)
- Standards adoption is immature. Rwanda's FHIR is "advised, not mandated", and progress on a national FHIR data model is slower than expected. — [packages.fhir.org RW](https://packages.fhir.org/jurisdictions/RW)
- Guideline localisation: SMART DAKs needed country-specific requirements in five African countries. — [Utrecht repository](https://dspace.library.uu.nl/handle/1874/460848)
- Ontology coverage gaps for African phenotypes (e.g. sickle cell), found during H3Africa harmonisation. — [ISMB 2018 Bio-Ontologies](https://www.iscb.org/cms_addon/conferences/ismb2018/bioontologies.php)
- Limited coverage and generalisability of locally elicited ATM knowledge (healers from only two countries). — [Kybernetes 2016](https://emerald.com/insight/content/doi/10.1108/K-02-2015-0053/full/html)
- Language: Swahili lacks lexicalised health terms. Amharic/Tigrinya MT errors concentrate in medical terminology. South African terminologies are locked in non-machine-readable formats. — [NISC](https://www.nisc.co.za/products/abstracts/38112/the-translation-of-non-lexicalised-terms-in-swahili-health-care-texts); [MBZUAI](https://irep.mbzuai.ac.ae/items/e5dffea1-5dc8-4b1f-b2cd-c23fdf518833); [arXiv 2508.03529](https://arxiv.org/pdf/2508.03529v3)
- AI reliability: about 30% self-estimated error for UlizaLlama, which requires a human in the loop. LLMs lag on African clinical MCQs. — [IDRC](https://idrc-crdi.ca/en/stories/technology-support-maternity); [arXiv 2411.15640](https://arxiv.org/html/2411.15640v4)
- Ontology-based surveillance roadmap ideas: semantic federation plus PROV-O for explainable pandemic intelligence. — [medRxiv 2020](https://www.medrxiv.org/content/10.1101/2020.10.17.20214460.full.pdf)

### Inferences
- A credible "KG for African health" roadmap would combine:
  1. VODAN-style FDPs and data visiting for sovereignty;
  2. WHO SMART DAK data dictionaries and FHIR as the shared schema;
  3. disease ontologies with African governance (the SCDO model) and H3Africa phenotype standards;
  4. multilingual lexical layers (OntoLex/SKOS-XL), informed by Keet's isiZulu findings;
  5. KG-grounded LLMs evaluated on AfriMed-QA-style benchmarks.
  
  This is my synthesis, not a roadmap stated in the sources.

### Gaps
- No source found quantifying paper-record prevalence, terminology licensing costs, or the sustainability of semantic pilots after funding ends.
- SORMAS, OpenLMIS semantic layers, telemedicine and insurance-claims KGs in Africa: no evidence gathered.
- No explicit published "African health KG roadmap" from Africa CDC, AU or WHO-AFRO was located.
