# UniProt and SIB Semantic Web Tools for the Health Domain: State of the Art (late 2026)

Scope note: covers UniProt (UniProtKB, UniRef, UniParc, proteomes) as a protein knowledge base and Semantic Web resource, its health-relevant content, and tools built around UniProt and SIB knowledge graphs. Research date: 2026-12-02. The entry point https://www.uniprot.org/help is a JavaScript application: fetched pages returned only a "fallback" message, and the REST help endpoint returned HTTP 500, so help-page text could not be read. Release facts were therefore taken from the UniProt FTP release notes, the SPARQL endpoint pages, the RDF README, the NAR 2025 paper and arXiv. Tags: "[not re-verified this session]" = from memory or not opened; "[secondary]" = news/blog/aggregator summary; "[vendor]" = vendor page; "[unverified]" = could not confirm; "[conflict]" = sources disagree (both values given).

## 1. UniProt in 2026: components, release, counts, licence

### Takeaway
Release 2026_04 (04-Nov-2026) holds 154,222,205 UniProtKB entries, of which only 576,073 are curated Swiss-Prot. TrEMBL has fallen sharply since 2025 (203M in 2026_01 to 153.6M in 2026_04), consistent with the announced plan to limit TrEMBL to reference proteomes. Data are CC BY 4.0.

### Cited Findings
- UniProt Knowledgebase Release 2026_04, dated 04-Nov-2026: 154,222,205 entries; Swiss-Prot (reviewed) 576,073; TrEMBL (unreviewed) 153,646,132; UniRef100 227,086,028, UniRef90 125,724,408, UniRef50 41,243,524 clusters. The UniParc count was garbled in the fetched text and is not reported here — [UniProt relnotes.txt](https://ftp.uniprot.org/pub/databases/uniprot/current_release/relnotes.txt).
- Release 2026_01 (announced 28-Jan-2026): 203,130,941 entries; 574,627 Swiss-Prot; 202,556,314 TrEMBL — [DDBJ mirror relnotes](https://ddbj.nig.ac.jp/public/mirror_database/uniprot/relnotes.txt) [secondary: search-result snippet, page not opened].
- Plan stated in the NAR 2025 paper: "limit the unreviewed sequences in UniProtKB/TrEMBL to only those derived from reference proteomes", with exceptions (e.g. entries with a 3D structure or community requests); redundant proteomes stay available through UniParc — [UniProt Consortium (author attribution not checked), "UniProt: the Universal Protein Knowledgebase in 2025", NAR 53(D1):D609-D617, doi:10.1093/nar/gkae1010](https://pmc.ncbi.nlm.nih.gov/articles/PMC11701636).
- Same paper: release 2024_04 had about 246M sequence records and 231,709 reviewed records; releases appear every 8 weeks; UniRef clusters at several identity levels; UniParc stores all unique sequences including obsolete ones — [PMC11701636](https://pmc.ncbi.nlm.nih.gov/articles/PMC11701636).
- Rollout notice: reorganisation began with release 2025_04; about 253M accessions expected to fall to about 141M by 2026_02; 160,292 proteomes to be removed from "Other"/"Redundant" categories — [EFI Tools notice, 2 Oct 2025](https://efi.igb.illinois.edu/uniprot_changes.php) [secondary: third-party notice, seen only as a search snippet].
- Licence: copyrightable parts of UniProt databases are under CC BY 4.0 (copyright UniProt Consortium); the disclaimer says no correctness warranty, some data may be covered by patents or other rights, and medical or genetic information is for research and education only — [UniProt RDF README (DDBJ mirror)](https://ddbj.nig.ac.jp/public/mirror_database/uniprot/rdf/README). The SPARQL endpoint's VoID description also lists CC BY 4.0 for every named graph — [sparql.uniprot.org VoID](https://sparql.uniprot.org/.well-known/void).
- Older third-party sources (Wikipedia infobox, a Creative Commons case study) still say CC BY-NoDerivs — [CC case study](https://wiki.creativecommons.org/Case_Studies/Uniprot) [secondary; [conflict] with CC BY 4.0, which is the official current statement].

### Inferences
- The 2026_01 to 2026_04 drop of about 50M TrEMBL entries matches the restructuring plan, but the release notes I could read do not explain it. Treat the causal link as my inference.
- Any report figure for "UniProt size" must name the release, because the number fell in 2025-2026 while UniParc and the RDF triple count kept growing.

### Gaps
- UniProt help pages (help/downloads, help/license, release statistics) could not be read; the "Licence statement" page loaded empty.
- No 2026 NAR database-issue paper found ("UniProt in 2026" not located; may not exist yet).
- UniParc entry count and proteome counts for 2026_04 not obtained.
- Whether the final TrEMBL restructuring was completed as scheduled is not confirmed by a UniProt announcement.

## 2. UniProt as a Semantic Web resource

### Takeaway
UniProt is distributed as RDF/XML with an OWL core ontology (up: namespace, purl.uniprot.org/core) and is queryable at sparql.uniprot.org, now at about 266 billion triples. The backend appears to have moved from Virtuoso to QLever in 2025 and the SIB LLM tooling uses its VoID description.

### Cited Findings
- RDF distribution: UniProtKB, UniRef and UniParc split into many files (UniProtKB files by top-level taxonomy, up to 1M entries each); supporting datasets for citations, diseases, taxonomy, keywords, GO, enzymes, pathways, locations, tissues, linked databases, proteomes; RDF/XML compressed with xz; `core.owl` defines the classes and properties; Rhea RDF is downloaded separately from Expasy — [RDF README](https://ddbj.nig.ac.jp/public/mirror_database/uniprot/rdf/README).
- Endpoint: powered by QLever; current release 2026_04; 265,898,303,071 triples in the default graph; 21 named graphs; query timeout 45 minutes — [sparql.uniprot.org](https://sparql.uniprot.org/).
- Named-graph sizes in the VoID description (date shown 2026-11-04): uniparc 219.4B, uniprot 38.0B, uniref 5.5B, obsolete 2.5B, proteomes 45.9M, diseases 91,174, rhea 2.1M, chebi 3.8M, go 652,803, core 2,835, sparql-examples 2,196. The `rhea` graph is attributed to sparql.rhea-db.org and `core` to purl.uniprot.org/core. No SHACL or shapes were referenced — [VoID](https://sparql.uniprot.org/.well-known/void).
- The endpoint page lists 15-16 example queries, including human genes with disease annotations, human variants annotated with loss of function, Tyr-to-Phe variants, UniProtKB to PDB cross-references, and a CONSTRUCT of "HumanProtein" triples — [sparql.uniprot.org](https://sparql.uniprot.org/).
- Expasy describes it as "the world's largest public SPARQL endpoint with 190 billion triples", under CC BY 4.0, developed by the Swiss-Prot group with EMBL-EBI and PIR — [Expasy resource page](https://expasy.org/resources/uniprot-sparql-endpoint) [vendor/institutional; [conflict] 190B (Expasy, undated) vs 265.9B (endpoint, release 2026_04); the Expasy figure is probably older].
- Backend change: a Wikipedia QLever article says the SIB-hosted UniProt endpoint switched from Virtuoso to QLever in 2025 (a mirror says June 2025) — [QLever, Wikipedia](https://en.wikipedia.org/wiki/QLever) [secondary; no primary UniProt announcement found]. The endpoint page itself now names QLever (above).
- Federation with other SIB resources: Emonet et al. state their system covers UniProt, Bgee and OMA, and relies on each endpoint's VoID description to validate federated queries — [arXiv 2410.06062](https://arxiv.org/html/2410.06062v4). Rhea is already a named graph attributed to its own endpoint (VoID above). Federation with SwissLipids: not found.

### Inferences
- The endpoint is dominated by UniParc (about 83% of triples), so queries that touch only UniProtKB involve a much smaller graph (about 38B triples). This follows from the VoID counts.
- Absence of SHACL in the VoID description does not mean no SHACL exists elsewhere; I only read this one document.

### Gaps
- Official UniProt statement of the Virtuoso-to-QLever migration (date, reasons) not found.
- UniProt RDF help page (help/sparql, RDF documentation) not readable.
- SwissLipids federation and any published SHACL/ShEx shapes for UniProt: not found.
- The VoID page gives date 2026-11-04 for "2026_04"; the release label and date were consistent with the FTP notes, only the fetch tool's summary flagged a mismatch (not examined).

## 3. Health-relevant content and role in biomedical KGs

### Takeaway
UniProt is a hub for protein-centred health data: curated disease involvement, 85,164 curated single amino acid variants with clinical-significance classes, and cross-references to structures and drug databases. In the KGs already covered, only SPOKE clearly uses UniProt as its protein source in what I could confirm.

### Cited Findings
- humsavar release 2026_04 (04-Nov-2026): 85,164 single amino acid variants: likely pathogenic/pathogenic 33,390; likely benign/benign 39,976; uncertain significance 11,798 — [humsavar.txt](https://ftp.uniprot.org/pub/databases/uniprot/current_release/knowledgebase/variants/humsavar.txt).
- The SPARQL examples include human proteins with disease annotations and variants annotated with loss of function; a `diseases` named graph of 91,174 triples exists — [sparql.uniprot.org](https://sparql.uniprot.org/); [VoID](https://sparql.uniprot.org/.well-known/void).
- Historical: UniProtKB did not use standard medical vocabularies for disease comments; a 2008 study mapped Swiss-Prot disease comments to MeSH via curated OMIM links, and only about a quarter of 200 benchmark disease names (52) mapped to a similar-meaning MeSH term — [Mapping proteins to disease terminologies: from UniProt to MeSH, BMC Bioinformatics 2008](https://pmc.ncbi.nlm.nih.gov/articles/PMC2367626/).
- NAR 2025: UniProtKB has 28,259,857 sequences linked to 12,501 Rhea reactions; variant view moved to its own tab; community curation 3,967 submissions updating 3,504 proteins (release 2024_04) — [PMC11701636](https://pmc.ncbi.nlm.nih.gov/articles/PMC11701636).
- SPOKE retrieves both Swiss-Prot and TrEMBL proteins (about 24.8M protein nodes from UniProt in one table), linking genes to proteins by "encodes" edges — [Morris et al., Bioinformatics 2023](https://academic.oup.com/bioinformatics/article/39/2/btad080/7033465) [secondary: via search summary, text not opened].
- RTX-KG2 lists UniProtKB among its 70 sources — [Wood et al., BMC Bioinformatics 2022](https://bmcbioinformatics.biomedcentral.com/articles/10.1186/s12859-022-04932-3) [secondary: via search summary]. PrimeKG gene/protein sample rows carried NCBI-style identifiers, not UniProt accessions — [PrimeKG, Sci Data 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC9893183) [secondary; sample rows only].
- Humsavar licence line, cross-reference lists (OMIM, MONDO, MedGen), ChEMBL/DrugBank links, "pharmaceutical use" annotation and AlphaFold DB links: [not re-verified this session] — believed to exist from prior knowledge, not confirmed in sources opened.

### Inferences
- The 2008 mapping difficulty suggests that linking UniProt disease terms to MONDO or MeSH needs the OMIM bridge; this is my reading, not a UniProt statement.
- Hetionet and CKG probably use UniProt identifiers for proteins, but I did not confirm this [unverified].

### Gaps
- Contents of the UniProt disease vocabulary file (cross-references, current count of diseases) not found; MONDO/MedGen coverage unconfirmed.
- Drug/target, pharmaceutical-use and AlphaFold DB cross-reference statements need a UniProt help-page citation.
- UniProt role in Hetionet, CKG, PrimeKG (beyond sample rows) not confirmed.

## 4. Tools for health and life-science use around UniProt and SIB KGs

### Takeaway
The main Semantic Web tool is SIB's retrieval-augmented text-to-SPARQL assistant (Expasy chat), with a 2025-2026 follow-up, SPARQL-LLM. Several unofficial MCP servers wrap the UniProt REST API. UniProt's own AI annotation is ProtNLM.

### Cited Findings
- Emonet, Bolleman, Duvaud, Mendes de Farias, Sima, "LLM-based SPARQL Query Generation from Natural Language over Federated Knowledge Graphs", ISWC 2024 special session; RAG over KG metadata (query examples, schema) with a validation step that corrects queries. Preliminary suite of 13 questions, each run 3 times; models gpt-4o, gpt-4o-mini, Mixtral 8x22B, Llama3.1 8B; best F1 0.91 (gpt-4o with RAG and validation); without RAG every model scored 0.0 to 0.08; 34 of 39 gpt-4o validated runs successful — [arXiv 2410.06062 (v4)](https://arxiv.org/html/2410.06062v4); [abstract](https://arxiv.org/abs/2410.06062).
- System is online at the Expasy chat and its code is in the SIB repositories — [sib-swiss/sparql-llm](https://github.com/sib-swiss/sparql-llm); [expasy-chat](https://github.com/sib-swiss/expasy-chat); [About ExpasyGPT](https://expasy.org/about-chat) [secondary: seen via search results, pages not opened].
- Follow-up: Smeros, Emonet, Wang, Sima, Mendes de Farias, "SPARQL-LLM: Real-Time SPARQL Query Generation from Natural Language Questions", arXiv 2512.14277 (v1 16 Dec 2025, v2 23 Sep 2026), reference "2026 ACM TWEB". Open source, triplestore-agnostic; evaluated on a multilingual challenge and on three bioinformatics KGs; the abstract reports up to 59% F1 improvement over the second-best challenge system, up to 27x faster, and at most $0.01 per question; English, Spanish, German — [arXiv 2512.14277](https://arxiv.org/abs/2512.14277). No absolute F1 given in the abstract.
- MCP: unofficial servers exist, e.g. `uniprot-mcp-server` on PyPI (self-described 41 tools, covering entries, search, sequences, AlphaFold, InterPro, disease associations), plus smaller servers (TakumiY235, josefdc). None found to be an official UniProt product — [PyPI uniprot-mcp-server](https://pypi.org/project/uniprot-mcp-server) [vendor/self-reported; [unverified] claims].
- ProtNLM (Google Research) predicts protein function descriptions; used to annotate more than 28 million previously uncharacterised proteins as of 2024_04; an LLM "first-pass" summarisation is still in pilot; per-protein and per-residue embeddings are provided for Swiss-Prot and some reference proteomes — [PMC11701636](https://pmc.ncbi.nlm.nih.gov/articles/PMC11701636).
- REST API and ID mapping (rest.uniprot.org) are in use (the stream endpoint returned the accession list) but their documentation pages could not be read — [rest.uniprot.org](https://rest.uniprot.org/uniprotkb/stream?query=reviewed:true&size=1&format=list).

### Inferences
- Because the validation step relies on VoID descriptions, endpoints without VoID gain little from this approach. The paper reports using ShEx-style class schemas rather than SHACL; this is relevant to the report's SHACL discussion.
- The 13-question suite is small, so F1 0.91 should be cited as preliminary.

### Gaps
- Evidence labelling of ProtNLM predictions (e.g. ECO codes, "automatic assertion" tags in UniProt) not confirmed from a source.
- Expasy chat evaluation beyond 2410.06062 and SPARQL-LLM not checked; benchmark questions in SPARQL-LLM not opened.
- REST API / ID mapping help pages not read; no version numbers recorded.
- Whether UniProt or SIB publishes an official MCP server: not found.

## 5. African use

### Takeaway
Nothing was found that ties UniProt or SIB KG tooling to African projects. This is "not found", not evidence of absence.

### Cited Findings
- H3ABioNet is the pan-African bioinformatics network of H3Africa, established 2012, with 27 nodes in 16 countries, running internships, short courses, hackathons and online courses, with FAIR training materials — [Frontiers in Education 2021](https://www.frontiersin.org/article/10.3389/feduc.2021.725702); [PMC5582980](https://pmc.ncbi.nlm.nih.gov/articles/PMC5582980). The searches returned no UniProt-specific item; one node description mentions SNP-linked protein structure analysis — [Genome Research 2016](https://genome.cshlp.org/content/26/2/271).

### Inferences
- UniProt is likely used as a reference resource in African bioinformatics curricula, but this is my assumption [unverified].

### Gaps
- No African project using UniProt RDF, SPARQL or the SIB assistant found; not searched: African pathogen proteomics, SIB-Africa training, ELIXIR links.
