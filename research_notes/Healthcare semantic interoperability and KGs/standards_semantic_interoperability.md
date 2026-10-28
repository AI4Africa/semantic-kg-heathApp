# Standards and Approaches for Semantic Interoperability in Healthcare (state as of Oct 2026)

> Research notes for the report writer. Verification legend:
> - **[V]** = checked in this session against the cited page (search snippets or a full fetch, Oct 2026).
> - **[BG]** = background knowledge with a canonical URL, *not re-fetched in this session*. Check before putting it on a slide.
> Dates in brackets mark older facts.

## 1. Levels of interoperability and the definition of "semantic interoperability"

### Takeaway
Two layered frameworks dominate. HIMSS has four levels (foundational, structural, semantic, organizational). The EU Refined eHealth European Interoperability Framework (ReEIF) has six (legal, policy, care process, information, applications, IT infrastructure). In both, semantic interoperability means a receiver can interpret exchanged data with the same meaning the sender intended. In practice this rests on shared terminologies (SNOMED CT, LOINC, ICD) bound to shared information models.

### Cited Findings
- HIMSS defines four levels **[V]**:
  - *Foundational*: connectivity for sending and receiving data. It does not guarantee correct interpretation.
  - *Structural*: format and syntax, so data can be interpreted at the field level. FHIR is the usual example.
  - *Semantic*: shared meaning through terminologies such as SNOMED CT, ICD and LOINC.
  - *Organizational*: "governance, policy, social, legal, and organizational considerations".
  - Sources: [TechTarget/EHRIntelligence summary](https://www.techtarget.com/searchhealthit/feature/What-Are-the-Four-Levels-of-Health-Data-Interoperability); [Healthcare IT News, "HIMSS writes new definition of interoperability" (2019)](https://www.healthcareitnews.com/news/himss-writes-new-definition-interoperability)
- The HIMSS definition dates from 2019 and was first circulated as a proposal [older fact] **[V]** — [Healthcare IT News 2019](https://www.healthcareitnews.com/news/himss-writes-new-definition-interoperability)
- ReEIF (eHealth Network, 2015) defines six layers: legal & regulatory, policy, care process, information, applications, IT infrastructure. Its "information" layer is where semantic interoperability sits. It builds on the generic European Interoperability Framework (EIF 2017: legal, organisational, semantic, technical). [older fact] **[BG]** — [eHealth Network ReEIF (2015)](https://health.ec.europa.eu/system/files/2016-11/ev_20151123_co03_en_0.pdf); [EIF 2017](https://ec.europa.eu/isa2/eif_en)
- The ISO/HL7 tradition defines semantic interoperability as the ability of a receiving system to process exchanged information *automatically* with the meaning intended by the sender. This is the definition behind ISO 13606 and the openEHR "two-level modelling" literature. **[BG]** — [ISO/TR 20514; ISO 13606 overview](https://www.iso.org/standard/67868.html)

### Inferences
- In RDF terms: FHIR or openEHR supply the *structural* layer, terminologies supply the *semantic* layer, and governance (EHDS, TEFCA) is the *organizational* layer. A knowledge graph helps most at the semantic layer, by aligning code systems, models and mappings. It does not replace the structural or organizational layers.

### Gaps
- I did not fetch the current HIMSS web page to confirm the final 2019+ wording, or the ReEIF PDF itself.

## 2. HL7 FHIR status (R4, R5, R6), FHIR RDF, terminology services and IPS

### Takeaway
R4 (4.0.1) is still the production workhorse. US Core, TEFCA and most national IGs require it. R5 (2023) is a stepping stone with limited uptake. R6 moved through draft ballots in 2024–2025 to a first *full* normative/trial-use ballot, v6.0.0-ballot4, in January 2026. I could not confirm a final publication as of October 2026; the CI build is labelled "6.0.0-snapshot1".

The RDF representation (Turtle, ShEx, OWL) is now marked **Normative** in the R6 build. It is maintained jointly with the W3C HCLS Interest Group. IPS 2.0 (HL7 STU2, v2.0.1) and ISO 27269 2.0 have both been published.

### Cited Findings
- **R6 ballot history** **[V]**:
  - Three draft ballots ([R6 Ballot 3rd Draft intro](https://hl7.org/fhir/6.0.0-ballot3/ballot-intro.html)), then "R6 Ballot (1st Full Ballot)" v6.0.0-ballot4 ([hl7.org/fhir/6.0.0-ballot4](https://hl7.org/fhir/6.0.0-ballot4/ansi.html)).
  - An Infoway forum post says the January 2026 ballot package contains the final normative content for R6 ([Infoway InfoCentral](https://infocentral.infoway-inforoute.ca/en/forum/266-fhir-implementations/6863-hl7-international-jan-2026-ballot-package-for-download)).
- **R6 release date** **[V, low authority]**: a vendor blog predicts a final release in "late 2026 or early 2027". It also reports that US Core plans R4+R6 support for 2026–2027 and R6-only support from 2028 or later — [Nirmitee blog](https://nirmitee.io/blog/fhir-r6-whats-new-changes-skip-r5-developer-guide/)
- **Current FHIR CI build** **[V]**: labelled "v6.0.0-snapshot1" — [build.fhir.org/rdf.html](https://build.fhir.org/rdf.html)
- **FHIR RDF** **[V]** (all from [build.fhir.org/rdf.html (R6 CI)](https://build.fhir.org/rdf.html) and [hl7.org/fhir/R4/rdf.html](https://www.hl7.org/fhir/R4/rdf.html)):
  - *Status and maintainers*: Normative in the R6 build. Owned by the Implementable Technology Specifications (ITS) Work Group and maintained jointly with the **W3C Semantic Web Health Care and Life Sciences (HCLS) Interest Group**.
  - *Format*: media type `application/fhir+turtle`. Resources round-trip losslessly between XML, JSON and RDF.
  - *Changes since R4*:
    - `fhir:v` holds the literal value of each primitive. It is the only property that directly holds a literal.
    - `fhir:l` replaces R4's `fhir:link`.
    - Repeating elements use RDF lists to keep their order.
    - `fhir:nodeRole fhir:treeRoot` marks the focal resource.
  - *ShEx*: `fhir.shex` is normative for validation, except for modifier extensions. Data that conflicts with it is invalid, but conforming to it does not prove full FHIR validity. The schema's own expression is informative.
  - *OWL*: the OWL ontology `fhir.ttl` has normative logical meaning but an informative expression. RDF lists can cause problems in OWL 2, so a conversion script is provided. The W5 and RIM ontologies are informative and "have not been well vetted".
  - *Caveat in the spec*: FHIR/RDF was built for EHR exchange, so it "should not be directly interpreted as stating facts" without transformation.
- **R4 RDF maturity** **[V]**: the R4 RDF page showed Maturity Level 3, Trial Use [older fact] — [hl7.org/fhir/R4/rdf.html](https://www.hl7.org/fhir/R4/rdf.html)
- **Academic background** **[BG]**: Prud'hommeaux E, Collins J, Booth D, Peterson KJ, Solbrig HR, Jiang G. "Development of a FHIR RDF data transformation and validation framework and its evaluation." *J Biomed Inform* 2021;117:103755 — [doi:10.1016/j.jbi.2021.103755](https://doi.org/10.1016/j.jbi.2021.103755)
- **FHIR terminology services** **[BG]**: the CodeSystem, ValueSet and ConceptMap resources, with operations `$expand`, `$validate-code`, `$lookup`, `$translate` and `$subsumes`. HL7 positions FHIR as the successor to CTS2 (OMG/HL7, about 2012–2015) [older fact] — [hl7.org/fhir/terminology-service.html](https://hl7.org/fhir/terminology-service.html)
- **IPS 2.0** **[V]**:
  - HL7 FHIR IPS IG v2.0.1 is STU2 on FHIR R4, Maturity Level 3, Trial Use ([HL7 IPS IG mapping page](https://hl7.org/fhir/uv/ips/StructureDefinition-IPSSectionsLM-mappings.html)).
  - ISO and HL7 have both published 2.0 versions. Each adds two sections, "Patient Story" and "Alerts", to the 14 existing ones ([international-patient-summary.net](https://international-patient-summary.net/updated-ips-standards-are-now-available/)).
  - **Conflict**: the HL7 IG page says ISO 27269 2.0 was "not finalized" when IPS IG 2.0 was released, and its ISO mappings are "preliminary" ([HL7 IPS IG](https://hl7.org/fhir/uv/ips/StructureDefinition-IPSSectionsLM-mappings.html)).
  - ISO 27269 first appeared in April 2021 and replaced CEN EN 17269 as EN ISO 27269 [older fact] ([NEN](https://ehealth-standards.wpn.acceptatie.nen.nl/2022/03/04/replacing-en-17269-with-iso-27269-the-international-patient-summary/)).
- **IPS terminology** **[V]**: HL7 and SNOMED International agreed in 2019 on a free set of SNOMED CT terms for use in IPS; this became the IPS Terminology / Global Patient Set [older fact] — [SNOMED news](https://www.snomed.org/news/hl7-and-snomed-international-announce-agreement-for-free-set-of-terms-for-use-in-the-international-patient-summary)

### Inferences
- With RDF Normative in R6, FHIR-as-RDF is a stable target for KG pipelines (for example FHIR to Turtle to a triple store, with ShEx or SHACL validation). Most tooling still works natively in JSON, though. The `fhir:v` and `fhir:l` changes break R4-era SPARQL queries, so migration is needed.
- Validation is ShEx-first in the spec. SHACL shapes for FHIR are community or academic work, not HL7-normative (see Gaps).

### Gaps
- I could not confirm whether FHIR R6 was formally published by October 2026.
- I found no HL7-normative SHACL for FHIR. Academic SHACL work exists but was not verified in this session.
- I did not verify the exact R5 RDF changes, i.e. whether `fhir:v` was introduced in R5 or only in R6.

## 3. Terminologies and classifications (SNOMED CT, LOINC, ICD-11, RxNorm, ATC, UMLS, OBO)

### Takeaway
- **SNOMED CT** remains the reference clinical terminology. Its logic is described in OWL EL via the OWL Axiom refset. Membership keeps growing: South Africa (May 2026), Latvia (March 2026) and Costa Rica (2026) joined.
- **Licensing** is still the main barrier for non-members. The free CC-BY Global Patient Set (GPS) gives identifiers and terms only, with no hierarchy.
- **SNOMED and LOINC** now co-produce the **LOINC Ontology**: v1.0 in March 2025 (more than 35k concepts), v2.0 in September 2025, a March 2026 release, all royalty-free.
- **ICD-11** (in force since 1 January 2022): 132 WHO member states are at some stage of implementation (July 2025), but far fewer use it in production.

### Cited Findings
- **SNOMED membership, Africa** **[V]**: South Africa (more than 63 million people) joined SNOMED International, announced 14 May 2026. This follows its 2024 decision to introduce SNOMED CT in its national health information system — [SNOMED news](https://www.snomed.org/news/major-milestone-for-africa:-south-africa-adopts-snomed-ct-to-drive-digital-health-transformation); [South Africa member page](https://www.snomed.org/members/south-africa)
- **Other 2026 joiners** **[V]**: Costa Rica ([SNOMED forum](https://forums.snomed.org/t/costa-rica-joins-snomed-international-advancing-digital-health-strategy/1494)); Latvia (March 2026, per a news listing on [snomed.org](https://www.snomed.org/))
- **Total membership** **[V, secondary]**: Wikipedia lists 51 member countries/territories (2025), which predates the 2026 joiners — [Wikipedia IHTSDO](https://en.wikipedia.org/wiki/International_Health_Terminology_Standards_Development_Organisation)
- **Global Patient Set (GPS)** **[V]** ([GPS content](https://docs.snomed.org/implementation-guides/gps-implementation-guide/global-patient-set-content); [GPS use cases](https://docs.snomed.org/implementation-guides/gps-implementation-guide/use-cases); [snomed.org/gps](https://www.snomed.org/gps)):
  - *Licence*: CC BY 4.0. No membership or affiliate licence needed. Downloaded via MLDS.
  - *Content*: concept ID, status, FSN and US English preferred term.
  - *Omitted*: IS-A and attribute relationships, i.e. no ontology structure.
  - *Permitted uses*: exchange, storage, display and validation of identifiers, in all jurisdictions including non-members.
- **Full SNOMED CT outside member countries** **[V]**: needs an Affiliate licence. In non-member countries SNOMED International charges the licence fee — [BfArM affiliate licence page](https://www.bfarm.de/EN/Code-systems/Terminologies/SNOMED-CT/affiliate-licence/_node.html)
- **SNOMED CT and OWL** **[BG]**:
  - Since 2018–2019 the International Edition distributes stated logic as OWL 2 EL functional-syntax axioms in the OWL Axiom Refset. It is classified with ELK/Snorocket via the SNOMED OWL Toolkit, which can produce an OWL ontology file.
  - Concrete domains (numeric values for drug strength) were added around 2020–2021.
  - Expression Constraint Language (ECL) is used for querying.
  - Sources: [SNOMED OWL Toolkit](https://github.com/IHTSDO/snomed-owl-toolkit); [ECL spec](https://docs.snomed.org/snomed-ct-specifications/snomed-ct-expression-constraint-language)
- **LOINC Ontology** **[V]**:
  - Renewed SNOMED–Regenstrief agreement on 11 March 2025. The cooperative agreement was originally signed in 2022.
  - First production release in late March 2025: more than 35,000 concepts, including quantitative lab tests. It extends SNOMED CT's concept model, is owned by Regenstrief, and releases twice a year (March/September).
  - Sources: [SNOMED news](https://www.snomed.org/news/snomed-international-and-loinc%C2%AE-announce-renewed-collaboration-agreement-and-upcoming-production-release-of-the-loinc-ontology); [loinc.org Ontology intro](https://loinc.org/kb/ontology/introduction)
- **LOINC Ontology 2.0** **[V]**: released 29 September 2025, free under the LOINC royalty-free licence. Distributed at loincsnomed.org; the latest listed release is March 2026 (the "2.82" label in a search snippet probably refers to the LOINC version and should be checked) — [Regenstrief](https://www.regenstrief.org/article/loinc-ontology-2-0/); [loinc.org](https://loinc.org/?p=484691)
- **ICD-11 adoption** **[V]**:
  - Growth: 35 countries "using" ICD-11 (February 2022), then 64 "in different stages" (February 2023), then 132 member states at various stages (July 2025) ([Wikipedia ICD-11](https://en.wikipedia.org/wiki/ICD-11)).
  - A WHO 2025 deck splits this into 72 countries that have started implementation, including translations, and 60 that are piloting or collecting data ([UZIS/Klasifikon 2025, WHO presentation](https://www.uzis.cz/res/file/akce/20250923-klasifikon/3-01-krpelanova.pdf)).
  - Only about 14 countries were reported as actively using ICD-11 in May 2024 [older fact] ([Wikipedia ICD-11](https://en.wikipedia.org/wiki/ICD-11)).
- **WHO ICD-11 policy** **[V]**: no penalty for missing the implementation timeline, and countries may keep ICD-10 "as long as necessary" (FAQ updated February 2025) — [WHO ICD-11 Implementation FAQ](https://www.who.int/standards/classifications/frequently-asked-questions/icd-11-implementation)
- **ICD-11 in specific countries** **[V]**:
  - The US remains exploratory ([ICD10monitor 2025](https://icd10monitor.medlearn.com/icd-11-in-2025-evolution-global-progress-and-what-to-watch)).
  - Canada (CIHI) has not decided on health-system use ([CIHI](https://www.cihi.ca/en/book/export/html/11682)).
- **ICD-11 ontology aspects** **[BG]**:
  - *Foundation Component*: a semantic network of more than 85k entities with multiple parenting.
  - *Linearizations* (e.g. MMS, for mortality and morbidity statistics) are mono-hierarchical tabular views derived from the Foundation.
  - *Coding*: post-coordination through stem codes plus extension codes ("clustering" with `&` and `/`).
  - *Access*: the ICD API with JSON-LD-style URIs (`http://id.who.int/icd/entity/...`), and the ICD-11 FHIR CodeSystem.
  - *Licence*: CC BY-ND 3.0 IGO.
  - The SNOMED–WHO harmonisation of the ICD-11 "common ontology" was not fully realised [older fact].
  - Sources: [icd.who.int](https://icd.who.int/); [ICD API](https://icd.who.int/icdapi)
- **RxNorm, ATC, UMLS** **[BG]**:
  - *RxNorm* (NLM): US normalized clinical drug names. Monthly releases, free with a UMLS licence.
  - *ATC/DDD* (WHO Collaborating Centre, Oslo): drug classification, updated every year.
  - *UMLS Metathesaurus* (NLM): more than 200 source vocabularies, twice-yearly releases. A UMLS licence is free, but some sources carry restrictions (e.g. SNOMED CT outside member countries).
  - Sources: [nlm.nih.gov/research/umls/rxnorm](https://www.nlm.nih.gov/research/umls/rxnorm/index.html); [atcddd.fhi.no](https://atcddd.fhi.no/); [UMLS](https://www.nlm.nih.gov/research/umls/index.html)
- **OBO Foundry** **[BG]**:
  - *DOID*: Disease Ontology.
  - *HPO*: Human Phenotype Ontology, adopted for rare disease and by GA4GH Phenopackets (ISO 4454:2022).
  - *MONDO*: a unified disease ontology that merges OMIM, Orphanet, DOID, NCIt and others, with equivalence axioms and mappings published as SSSOM. All are OWL and open-licensed.
  - Sources: [obofoundry.org](https://obofoundry.org/); [Vasilevsky et al., "Mondo: Unifying diseases for the world, by the world", medRxiv 2022](https://doi.org/10.1101/2022.04.13.22273750); [Jacobsen et al., Phenopackets, Nat Biotechnol 2022](https://doi.org/10.1038/s41587-022-01357-4)

### Inferences
- **Licensing** splits the world in two. Member countries can run full SNOMED CT reasoning in a KG. Non-members (most of Africa except South Africa; check the member list for others) can only use the GPS, which has no hierarchy, so subsumption queries are impossible with it alone.
- Free resources (ICD-11 Foundation, LOINC, the LOINC Ontology, OBO ontologies) are therefore strategically important for open health KGs in low- and middle-income countries.
- The LOINC Ontology allows a single OWL EL classification over SNOMED and LOINC. This removes a long-standing source of lab-mapping ambiguity.

### Gaps
- I did not verify an official 2026 total SNOMED member count or the full list of African members.
- I did not verify ICD-11 adoption per African country (left to the Africa researcher).
- I did not check the current versions of RxNorm, UMLS or ATC (2026 releases) or the details of MONDO's SSSOM mappings.

## 4. Information and data models (openEHR, OMOP CDM, CDISC, i2b2/PCORnet, ISO 13606) and their convergence

### Takeaway
The 2026 consensus treats the models as **complementary layers**:
- **openEHR**: persistence, i.e. the clinical data repository.
- **FHIR**: exchange and APIs.
- **OMOP CDM v5.4**: observational analytics.
- **CDISC**: regulated clinical trials.

Formal bridges now exist. The main one is HL7's "FHIR to OMOP" IG from the Vulcan accelerator (1.0.0-ballot, September 2025; 2.0.0-ballot in progress), alongside openEHR↔FHIR and openEHR→OMOP mapping work.

### Cited Findings
- **Marfoglia A, Arcobelli VA, Moscato S, et al. (2026)**, "Challenges of health data standard adoption and usage: a systematic review", *Journal of Biomedical Informatics* (in press) — [ScienceDirect S1532046426000468](https://www.sciencedirect.com/science/article/pii/S1532046426000468), summarised in [HealthManagement.org](https://healthmanagement.org/c/it/News/data-standards-adoption-gaps-in-healthcare) **[V via secondary summary]**:
  - *Corpus*: 99 studies from 2021–2024.
  - *Standards*: OMOP-CDM 57%, FHIR 39%, openEHR 8%.
  - *Settings and purposes*: research settings 87%. Purposes were data reuse 47% and CDS 23%.
  - *Reporting*: only 27% reported standard coverage, and ETL and extension practices were poorly reported.
  - *FHIR issues*: extension fragmentation, weak complex search, and detail lost under the 80/20 principle.
  - *OMOP issues*: ETL is the costliest step, clinical detail is lost, and real-time use is poor.
  - *openEHR*: limited uptake.
  - *Conclusion*: the three standards are complementary.
- **HL7 FHIR to OMOP IG** **[V]** ([hl7.org/fhir/uv/omop/2025Sep](https://hl7.org/fhir/uv/omop/2025Sep/); [CI build](https://build.fhir.org/ig/HL7/fhir-omop-ig/en/)):
  - *Versions*: 1.0.0-ballot (Informative 1), September 2025, based on FHIR R5. A 2.0.0-ballot Trial-use build also exists.
  - *Target*: OMOP CDM v5.4. OHDSI stopped developing v6.0 in 2022 because it made `*_datetime` mandatory, and new implementations should use v5.4.
  - *Contents*: code-mapping patterns, plus a recommendation to use OMOP type concepts for provenance.
  - *Data loss*: some FHIR data has no OMOP home (e.g. the witnessed time of a medication administration), and implementers should document such losses.
- **Earlier FHIR/OMOP comparison (2022)** **[V]**: the JMIR review found OMOP CDM can be used together with FHIR. Vorisek CN et al., "Fast Healthcare Interoperability Resources (FHIR) for Interoperability in Health Research: Systematic Review", *JMIR Med Inform* 2022;10(7):e35724 [older] — [medinform.jmir.org/2022/7/e35724](https://medinform.jmir.org/2022/7/e35724/PDF)
- **openEHR** **[BG]**:
  - Two-level modelling: Reference Model plus archetypes (ADL 1.4/2) and templates.
  - The international Clinical Knowledge Manager (CKM) holds the archetypes, and the Archetype Query Language (AQL) queries the data.
  - ISO 13606 (EN/ISO 13606-1..5, revised 2019) is the formal standard for EHR communication that shares archetype roots with openEHR.
  - Sources: [openehr.org](https://openehr.org/); [ckm.openehr.org](https://ckm.openehr.org/); [ISO 13606-1:2019](https://www.iso.org/standard/67868.html)
- **CDISC, i2b2, PCORnet** **[BG]**:
  - *CDISC*: SDTM, ADaM, CDASH and the Controlled Terminology maintained with NCI EVS. There is a CDISC–HL7 FHIR-to-CDISC Joint Mapping IG.
  - *i2b2/TranSMART* and the *PCORnet CDM* (v6.x/7.0) are other research CDMs. PCORnet and OMOP mappings exist.
  - Sources: [cdisc.org](https://www.cdisc.org/); [PCORnet CDM](https://pcornet.org/data/); [i2b2](https://www.i2b2.org/)

### Inferences
- In a layered architecture an RDF/OWL KG can act as the *semantic hub*. Terminology and ConceptMap content, SSSOM mapping sets, and FHIR-RDF or OMOP-as-RDF instance data can all sit in one graph, with provenance in PROV-O. This addresses the reported lack of transparency in ETL and coverage reporting.
- OMOP's Standardized Vocabularies (Athena) are themselves a large concept graph (concept, concept_relationship, concept_ancestor), which converts naturally to SKOS/OWL.

### Gaps
- I did not verify the current status of openEHR's FHIR bridge or the openEHR→OMOP tooling (e.g. "Eos", or the HiGHmed/German MII work).
- I did not check whether OHDSI released an OMOP CDM v5.5 or v6.x roadmap in 2026.
- I did not check the CDISC 360i status.

## 5. Semantic Web technologies applied (OWL in SNOMED, ShEx/SHACL for FHIR, terminology servers, CTS2, SSSOM)

### Takeaway
- **OWL**: in production in SNOMED CT (OWL 2 EL axioms), the LOINC Ontology, OBO ontologies and the FHIR RDF ontology.
- **Validation**: ShEx is HL7's normative validation language for FHIR RDF. SHACL is the wider Semantic Web and EU (DCAT-AP, HealthDCAT-AP) choice.
- **Runtime terminology**: most implementations use FHIR terminology servers rather than SPARQL. The main ones are Snowstorm (SNOMED, open source), Ontoserver (CSIRO, commercial), OCL (open source, OpenMRS/LMIC focus), HAPI and Firely.
- **Mappings**: SSSOM is the emerging standard for publishing mappings with justification and confidence metadata.

### Cited Findings
- **FHIR ShEx and OWL** are normative for validation and logic respectively in the R6 build **[V]** — see section 2 and [build.fhir.org/rdf.html](https://build.fhir.org/rdf.html)
- **SSSOM** **[V]**:
  - *Paper*: Matentzoglu N, Balhoff JP, Bello SM, et al. (Mungall CJ, corresponding author; 40+ authors), "A Simple Standard for Sharing Ontological Mappings (SSSOM)", *Database* 2022:baac035, published 25 May 2022.
  - *Design*: a TSV plus metadata format that integrates with Linked Data. It makes mapping precision (equivalent vs related) and justification explicit, in line with FAIR.
  - *Links*: spec at w3id.org/sssom/spec; software release v1.1.0a3 on Zenodo (October 2025).
  - Sources: [arXiv 2112.07051](https://arxiv.org/pdf/2112.07051); [Zenodo](https://zenodo.org/records/17467180); [GitHub mapping-commons/sssom](https://github.com/mapping-commons/sssom)
- **Terminology servers** **[BG]**:
  - *Snowstorm*: SNOMED International's open-source server, built on Elasticsearch. It has a FHIR terminology API and ECL support.
  - *Ontoserver*: CSIRO, used nationally in Australia (NCTS), in UK NHS deployments and in several EU countries.
  - *Open Concept Lab (OCL)*: open source, with a FHIR API, used by OpenMRS, PEPFAR/CIEL and many LMIC programmes (Africa-relevant).
  - *CTS2* (HL7/OMG, about 2012–2015) has largely been superseded by FHIR terminology services [older fact].
  - Sources: [github.com/IHTSDO/snowstorm](https://github.com/IHTSDO/snowstorm); [ontoserver.csiro.au](https://ontoserver.csiro.au/); [openconceptlab.org](https://openconceptlab.org/); [OMG CTS2](https://www.omg.org/spec/CTS2/)
- **Evidence on FHIR semantic interoperability** **[V]**: Amar F, April A, Abran A (2024), "Electronic Health Record and Semantic Issues Using FHIR: Systematic Mapping Review", *J Med Internet Res* 26:e45209. It covers 68 FHIR studies from 2012–2022 and classifies semantic-interoperability solutions, many of them ontology- or RDF-based — [JMIR 2024 e45209](https://jmir.org/2024/1/e45209/PDF); [PMC10865191](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10865191/)

### Inferences
- A practical KG stack in 2026 looks like this:
  - FHIR R4 JSON is converted to FHIR RDF, validated with ShEx or SHACL, and loaded into a triple store.
  - Terminology is resolved via a FHIR terminology server, or SNOMED OWL is loaded into the graph and classified.
  - Cross-system mappings are kept as SSSOM.
  - Dataset metadata uses DCAT-AP or HealthDCAT-AP (relevant to EHDS secondary use).

### Gaps
- I did not verify the current SHACL-for-FHIR projects, the status of HealthDCAT-AP (the EHDS secondary-use metadata profile), or Ontoserver and OCL deployment counts in Africa.

## 6. FAIR, EHDS (EU), TEFCA (US) and the global IPS

### Takeaway
- **EHDS**: Regulation (EU) 2025/327 entered into force on 26 March 2025 and generally applies from 26 March 2027. Interoperability obligations are phased. Implementing acts for the **European EHR Exchange Format (EEHRxF)** are due by March 2027. The first priority categories (patient summary, ePrescription/eDispensation) reference HL7 IPS and the HL7 Europe MPD IG, with specifications prepared by the Xt-EHR Joint Action.
- **TEFCA** (US): live since December 2023, with about 8 designated QHINs and about 500 million records exchanged by February 2026. FHIR is being phased in (SSRAA FHIR IG, US Core) but document exchange still dominates.

### Cited Findings
- **EHDS dates** **[V]** ([European Commission EHDS page](https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en); [EP OEIL summary](https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1805726)):
  - *Publication*: Official Journal, 5 March 2025.
  - *Entry into force*: 26 March 2025. One law-firm note says 25 March; the official sources say 26 March.
  - *General application*: 26 March 2027.
- **EHDS requirements on EHR systems** **[V]**: EHR systems must comply with EEHRxF specifications and meet interoperability and security criteria, with manufacturer certification — [EC EHDS page](https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en)
- **EEHRxF timeline (2025 policy analysis)** **[V]**: stable specifications are not expected until 2027, with an "ambitious" compliance date of 2029. Phases running to 2031 for further categories appear only in vendor blogs and are unverified — [Frontiers in Medicine 2025, 10.3389/fmed.2025.1648170](https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2025.1648170/full)
- **EEHRxF priority categories** **[V]** ([Frontiers 2025](https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2025.1648170/full); [HL7 Europe MPD (Xt-EHR)](https://hl7.eu/fhir/mpd/xtehr/); [HL7 Europe Patient Summary](https://build.fhir.org/ig/hl7-eu/eps/branches/master/index.html); [Xt-EHR logical models](https://build.fhir.org/ig/Xt-EHR/xt-ehr-common/artifacts.html)):
  - *Patient summary*: the referenced specification is HL7 IPS v1.1.0.
  - *ePrescription*: HL7 Europe Medication Prescription and Dispense v0.1.0-ballot.
  - *Other categories*: medical imaging, lab results and discharge reports follow.
  - *Xt-EHR (2023–2026)*: provides the technical specifications and EHDS logical information models, but does not draft the legal acts.
- **EEHRxF implementing-act status** **[V]**: at IHE EU 2026 the Commission reported that the first implementing act (on the EHDS Board, Art. 92) had full Member State support. Other acts were still in comitology — [EC presentation, IHE EU Experience Days 2026](https://connectathon.ihe-europe.net/sites/ihe-cat2014.org/files/IHE_EU_EXP_DAYS_2026_Fulvia_Raffaelli_European_Commission.pdf)
- **TEFCA** **[V]**:
  - *Go-live*: December 2023 ([ASTP/ONC TEFCA history](https://healthit.gov/resources/data-liquidity-affordability-and-access-the-history-growth-of-tefca/)).
  - *Scale*: about 500 million records exchanged by February 2026. The Social Security Administration connected via the eHealth Exchange QHIN in spring 2026 ([Becker's 2026](https://www.beckershospitalreview.com/healthcare-information-technology/ehrs/whats-new-with-tefca-in-2026-3-updates/)).
  - *FHIR roadmap*: four stages, from FHIR content over IHE protocols, to facilitated FHIR, to QHIN-to-QHIN FHIR, to end-to-end FHIR ([HealthIT.gov FHIR Roadmap v2](https://healthit.gov/blog/interoperability/fhir-roadmap-for-tefca-exchange-v-2-fhir-apis-are-on-their-way-into-tefca-exchange/)).
  - *FHIR rules*: from 1 January 2026, FHIR exchange must use the HL7 SSRAA FHIR IG 1.0.0 and US Core ([RCE / Sequoia](https://rce.sequoiaproject.org/)).
- **TEFCA, lower-authority claims** **[V, low authority]**:
  - 8 designated QHINs as of March 2026 ([Nirmitee 2026](https://nirmitee.io/blog/tefca-explained-healthcare-developer-cto-guide-2026)).
  - FHIR is "not yet the norm" across QHINs, and document exchange still dominates ([Substack analysis](https://reeset.substack.com/p/tefca-at-the-crossroads-adoption)).
  - Claims that FHIR is mandatory for Treatment queries in 2026 are unverified, and vendor sources contradict each other.
- **FAIR** **[BG]**: Wilkinson MD et al., "The FAIR Guiding Principles for scientific data management and stewardship", *Sci Data* 2016;3:160018 [older, foundational]. EHDS secondary use has HealthDCAT-AP metadata and Health Data Access Bodies — [doi:10.1038/sdata.2016.18](https://doi.org/10.1038/sdata.2016.18)

### Inferences
- **EHDS** makes FHIR (IPS-based EU profiles) the *de facto* EU primary-use exchange format in practice, though the regulation itself is formally technology-neutral. Its secondary-use pillar relies on DCAT-AP-style RDF metadata, so Semantic Web technology enters EHDS mainly through metadata and catalogues, not clinical payloads.
- **IPS** is the main point of convergence between EHDS, US and global efforts (including the WHO SMART Guidelines and the Global Digital Health Certification Network). This makes it a high-value target for any KG demonstrator, including in Africa.

### Gaps
- I could not confirm the adopted text or adoption date of the EEHRxF implementing act as of October 2026.
- I did not verify the HealthDCAT-AP version or its adoption.
- I did not check the 2026 WHO SMART Guidelines / IPS status, or African IPS pilots.

## 7. Key challenges reported in the literature and notable recent surveys (2022–2026)

### Takeaway
The same problems recur across reviews:
- mapping ambiguity and information loss (FHIR's 80/20 principle, OMOP ETL);
- unreported coverage and ETL provenance;
- fragmentation through extensions and local profiles;
- terminology licensing (SNOMED for non-members);
- versioning (FHIR R4/R5/R6 coexisting; terminology releases);
- pre- versus post-coordination (SNOMED expressions, ICD-11 clustering);
- governance capacity.

### Cited Findings
- **Marfoglia et al. 2026, JBI** **[V]**: coverage was reported in only 27% of studies. ETL is the dominant cost. FHIR extensions reduce cross-deployment consistency, and the 80/20 principle loses clinical detail — [JBI 2026](https://www.sciencedirect.com/science/article/pii/S1532046426000468); [summary](https://healthmanagement.org/c/it/News/data-standards-adoption-gaps-in-healthcare)
- **HL7 FHIR→OMOP IG** **[V]**: the guide recommends "preserving clinical meaning... over mechanical one-to-one correspondence" and documenting unavoidable losses, which concedes that mappings are lossy — [hl7.org/fhir/uv/omop](https://hl7.org/fhir/uv/omop/2025Sep/StrategiesBestPractices.html)
- **SSSOM paper** **[V]**: the authors argue that ontology mappings often lack precision metadata (equivalent vs related) and justification, which makes them hard to reuse — [Matentzoglu et al. 2022](https://arxiv.org/pdf/2112.07051)
- **Licensing** **[V]**: the GPS omits hierarchies and relationships, so non-members cannot do subsumption-based semantic querying without a paid licence — [SNOMED GPS docs](https://docs.snomed.org/implementation-guides/gps-implementation-guide/global-patient-set-content)
- **Uneven ICD-11 rollout** **[V]**: 132 countries at "various stages" contrasts with about 14 in active use (May 2024). The US and Canada are undecided — [Wikipedia ICD-11](https://en.wikipedia.org/wiki/ICD-11); [CIHI](https://www.cihi.ca/en/book/export/html/11682)
- **Recent surveys and systematic reviews to cite**:
  - Marfoglia A, Arcobelli VA, Moscato S, et al. "Challenges of health data standard adoption and usage: a systematic review." *J Biomed Inform* 2026 (in press). [link](https://www.sciencedirect.com/science/article/pii/S1532046426000468) **[V]**
  - Amar F, April A, Abran A. "Electronic Health Record and Semantic Issues Using FHIR: Systematic Mapping Review." *J Med Internet Res* 2024;26:e45209. [link](https://jmir.org/2024/1/e45209/PDF) **[V]**
  - Vorisek CN, et al. "FHIR for Interoperability in Health Research: Systematic Review." *JMIR Med Inform* 2022;10(7):e35724. [link](https://medinform.jmir.org/2022/7/e35724/PDF) **[V]**
  - Frontiers in Medicine 2025, policy analysis of EEHRxF implementation (10.3389/fmed.2025.1648170). [link](https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2025.1648170/full) **[V]**. Authors not captured.
  - Tsafnat G, Dunscombe R, Gabriel D, Grieve G, Reich C. "Converge or Collide? Making Sense of a Plethora of Open Data Standards in Health Care." *J Med Internet Res* 2024;26:e55779. Argues that FHIR, openEHR and OMOP should be layered. [doi:10.2196/55779](https://doi.org/10.2196/55779) **[BG]**: check before citing.
  - Prud'hommeaux E, et al. FHIR RDF transformation and validation framework. *J Biomed Inform* 2021;117:103755. [older] **[BG]**

### Inferences
- The literature has shifted from "which standard wins" to "how to compose standards with traceable, lossless-where-possible mappings". This is where KGs add the most: explicit mapping semantics (SSSOM), provenance (PROV-O), validation (ShEx/SHACL), and reasoning over open ontologies.
- Licensing and capacity constraints weigh most on LMICs, including most of Africa. This argues for KG designs built on free code systems (ICD-11, LOINC, OBO, the GPS) with an optional SNOMED layer.

### Gaps
- I did not run a dedicated search for 2025–2026 IMIA Yearbook, *Journal of Biomedical Semantics* or *Semantic Web Journal* surveys on health KGs. These should be added from another researcher's notes if available.
- I did not verify Tsafnat et al. 2024 in this session.
- I found no quantitative 2025–2026 study on terminology licensing cost.
