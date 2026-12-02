# Open Research Knowledge Graph (ORKG) and Scholarly Knowledge Graphs for Health Evidence (late 2026)

Scope note: covers what ORKG is, recent work (2023-2026), health and life-science use, its relation to biomedical ontologies and other scholarly KGs, and African use. Research date: 2026-12-02. Evidence tags: "[not re-verified this session]" = stated from memory or not opened; "[secondary]" = news, blog or search-snippet summary; "[vendor]" = vendor page; "[unverified]" = claim not confirmed; "[conflict]" = sources disagree (both values given). Several orkg.org pages (statistics, observatories) render client-side and returned no figures to the fetch tool, so no live counts are reported.

## 1. What ORKG is in 2026

### Takeaway
ORKG is a TIB-hosted, openly accessible infrastructure that describes research contributions as structured, machine-readable statements instead of PDF text. It exposes a REST API, a Python package, a SPARQL endpoint and an N-Triples dump. The web statistics page did not render, but the REST API did: on 2026-12-02 it reported 70,395 papers, 104,646 contributions and 4,325 comparisons.

### Cited Findings
- ORKG describes itself as aiming "to describe research papers in a structured manner"; the web app reports software version 0.193.0 (date not shown), is co-funded by the EU Horizon 2020 programme, with partners TIB, Leibniz University Hannover, L3S Research Center and InfAI, and is listed on the EOSC marketplace [vendor]. [orkg.org/about](https://orkg.org/about/1/Introduction)
- Data access is offered four ways: REST API, Python package (PyPI wrapper of the API), SPARQL endpoint (visual editor and Virtuoso editor), and a full RDF dump in N-Triples; the page keywords mention a CC0 licence (the licence statement itself was not displayed, so the CC0 claim is [unverified]). [orkg.org/data](https://orkg.org/data)
- Addendum (same day, via the ORKG REST API, which returns JSON and does not need JavaScript): `/api/statistics/content-types/paper-count` = 70,395; `contribution-count` = 104,646; `comparison-count` = 4,325 (retrieved 2026-12-02) — [ORKG statistics API](https://orkg.org/api/statistics/content-types). `/api/observatories?size=300` lists 46 observatories — [ORKG observatories API](https://orkg.org/api/observatories?size=300).
- The ORKG statistics page lists the tracked entity types (Papers, Comparisons, Comparison versions, Visualizations, Research fields, Templates, Reviews, Lists, Users, Organizations, Observatories, Benchmarks, Research problems, Resources, Properties, Statements, Literals, Classes), but figures did not load. [orkg.org/stats](https://orkg.org/stats)
- Observatories are community-run spaces that organise research in one research field and are tied to a single research field; creating one requires contacting the ORKG team [secondary]. [ORKG Academy: observatories](https://academy.orkg.org/concepts/observatories.html)
- Older snapshot, undated and from a search-result summary: more than 10,000 papers, more than 1,000 comparisons, 224 templates, about 1,000 users [secondary, undated]. [ORKG-related result list](https://labs.tib.eu/orkg)
- At SciQA construction time (paper published May 2023) the ORKG held roughly 170,000 resources from about 15,000 papers across 709 fields [secondary]. [Scientific Reports 13:7240](https://doi.org/10.1038/s41598-023-33607-z)

### Inferences
- The data model (resources, predicates, classes, templates, comparisons) follows an RDF-style graph; this is my reading of the stats categories and the SPARQL/N-Triples exports, not a statement taken from a specification page.
- Because a CC0 dump and SPARQL endpoint exist, ORKG data can be federated with the report's other RDF assets with little friction (licence still to be confirmed).

### Gaps
- Contributor counts: not retrieved (paper, contribution and comparison counts are now in Cited Findings). Governance details (NFDI role, TIB funding lines after Horizon 2020): not found. Template and comparison semantics: not verified against documentation. Licence page text: not opened.

## 2. Recent work 2023-2026

### Takeaway
Recent ORKG work is dominated by LLM-based tools: the ORKG Ask search and question-answering system, the SciQA benchmark, LLM-based extraction of structured contribution summaries, and the "ORKG reborn" articles proposal.

### Cited Findings
- ORKG Ask: Oelen, Jaradeh and Auer, "Introducing ORKG ASK: an AI-driven Scholarly Literature Search and Exploration System Taking a Neuro-Symbolic Approach", arXiv:2512.16425, submitted 18 Dec 2025 (v1). It combines vector search, LLMs and knowledge graphs with retrieval-augmented generation; evaluation was a usability and usefulness study reporting the system is user-friendly (no quantitative detail seen). [arXiv:2512.16425](https://arxiv.org/abs/2512.16425)
- ORKG Ask corpus: about 80 million open-access publications, built on the CORE dataset [secondary]; a 2024 announcement described Nomic embeddings, a Qdrant vector DB and Mistral 7B [secondary]. The 2025 paper page itself did not state the corpus size. [W3C public-lod 2024](https://lists.w3.org/Archives/Public/public-lod/2024Jun/0004.html); [About ORKG Ask](https://ask.orkg.org/pages/about)
- SciQA: Auer et al., Scientific Reports 13, 7240 (May 2023), DOI 10.1038/s41598-023-33607-z; 100 hand-written questions with SPARQL plus 2,465 template-generated ones (about 2,565 pairs; Hugging Face release CC BY 4.0, 70/10/20 split); used in the Scholarly QALD challenge at ISWC 2023 [secondary]. [PubMed 37142627](https://www.pubmed.gov/37142627/); [HF dataset](https://huggingface.co/datasets/orkg/SciQA)
- ORKG reborn: Ghaemi, Snyder, Stocker, "Advancing Scientific Knowledge Retrieval and Reuse with a Novel Digital Library for Machine-Readable Knowledge", arXiv:2511.08476, 11 Nov 2025 (v1); proposes "reborn (born-reusable) articles" linking statements to data and code, tested on articles from computer science to soil science. [arXiv:2511.08476](https://arxiv.org/abs/2511.08476)
- LLM extraction: Shamsabadi, D'Souza, Auer, "Large Language Models for Scientific Information Extraction: An Empirical Study for Virology", arXiv:2401.10040 (18 Jan 2024), Findings of EACL 2024; structured contribution summaries, fine-tuned FLAN-T5 competitive with much larger models. The fetched abstract did not name ORKG, though a search summary linked it to ORKG's property-value comparison model [conflict: ORKG link unconfirmed]. [arXiv:2401.10040](https://arxiv.org/abs/2401.10040)

### Inferences
- The trend is from manual curation toward LLM-assisted extraction with human curation, which matters for health because curated evidence tables are expensive.
- ORKG Ask is a retrieval and summarisation tool over full text; it is not itself a health KG.

### Gaps
- Not found or not opened: peer-reviewed venue for the ORKG Ask paper (a Springer DOI was mentioned but not named); a quantitative Ask evaluation; property-recommendation papers; ORKG release notes for 2025-2026; the CEUR-WS Ask workshop paper (Vol-3759) [not re-verified this session].

## 3. ORKG in health and life sciences

### Takeaway
The clearest health example is the COVID-19 basic reproduction number (R0) comparison from 2020, a demonstration rather than a validated evidence synthesis. The API lists a TIB-run COVID-19 observatory (a demonstration) and an African-run Health Information Engineering observatory (Université de Yaoundé I) with 802 papers. No systematic-review evaluation or clinical/pharmacology comparison study was confirmed.

### Cited Findings
- TIB blog, 8 Apr 2020 (Oelen, Stocker): structures COVID-19 R0 estimates (estimate, 95% confidence interval, time frame, location, optional methods) as an ORKG comparison linked to Jupyter notebooks; the number of papers is not stated. This is a blog demonstration, not a peer-reviewed paper [secondary]. [TIB blog](https://blog.tib.eu/?p=14001)
- A mailing-list post cites the R0 comparison as ORKG comparison R12251 [secondary; ID from a search summary]. [semantic-web list 2020](https://lists.w3.org/Archives/Public/semantic-web/2020Mar/0060.html)
- A later TIB blog post describes reading the R0 and case-fatality-rate comparisons into dataframes with the ORKG Python client [secondary]. [TIB blog](https://blog.tib.eu/?p=14879)
- Addendum (same day, via the ORKG REST API, which returns JSON and does not need JavaScript): health-related observatories among the 46 listed: **COVID-19** (research field Virology; organisation TIB; description "Demonstration observatory with research problems and comparisons related to COVID-19"; 31 papers, 11 comparisons); **Health Information Engineering** (research field Artificial Intelligence; organisation "Department of Computer Science, University of Yaounde I"; description "organize scholarly resources related to the acquisition, processing, storage and use of health information"; 802 papers, 122 comparisons); **Bioassays** (Life Sciences; 26 papers, 3 comparisons); **Microbiology** (ZB MED; "in the planning phase"; 1 paper, 4 comparisons). Counts from `paper-count`/`comparison-count` with `observatory_id`, retrieved 2026-12-02 — [ORKG observatories API](https://orkg.org/api/observatories?size=300); [ORKG statistics API](https://orkg.org/api/statistics/content-types). Observatory members are not exposed by the API (`users` returned an empty list).
- A search for ORKG health or medicine observatories and systematic-review use returned no ORKG-specific result; an ecology example (Invasion Biology observatory in the Hi Knowledge project) appeared, which is not health. [Hi Knowledge thesis](https://mediatum.ub.tum.de/doc/1748662/1748662.pdf)

### Inferences
- R0 and CFR comparisons show the pattern (numeric estimate plus interval, setting, method) that evidence synthesis needs, but without PICO-style templates or risk-of-bias fields they fall short of systematic-review standards.

### Gaps
- Health observatories: found through the API (see Cited Findings); their curators and the quality of their comparisons were not checked. Peer-reviewed evaluation of ORKG for clinical evidence: not found. Pharmacology comparisons: not found. Other life-science ORKG papers (e.g., on virology or biodiversity) from memory only [not re-verified this session].

## 4. Relation to biomedical ontologies and other scholarly KGs

### Takeaway
No source opened this session shows ORKG reusing SNOMED, MONDO or similar ontologies. The TIB Terminology Service, itself an OLS fork, is the natural link, but the ORKG connection was not confirmed.

### Cited Findings
- The TIB Terminology Service is built on the EMBL-EBI Ontology Lookup Service, reports more than 100 ontologies, 1.1 million terms and over 16,000 properties, and has a REST API [secondary]. [TIB Terminology Service](https://projects.tib.eu/bits/tib-terminology-service)
- No result tied ORKG templates or properties to the TIB Terminology Service or to Wikidata; ORKG's use of Wikidata and DBpedia-style links, and an OLS/ontology lookup field in the UI, are recalled from memory [not re-verified this session].
- ORKG supports reuse via SPARQL and a CC0 RDF dump [vendor] (see Section 1); DCAT or FAIR Digital Object alignment: not found.

### Inferences
- Versus OpenAIRE Graph, SemOpenAlex and Wikidata/Scholia, which are bibliographic or citation graphs, ORKG is the only one of these centred on structured statements about contribution content (values, methods), so it complements them for evidence extraction but covers far fewer papers.
- For the report's stack, ORKG statements could be typed with SNOMED CT, MONDO or LOINC codes via a mapping layer; this is a proposal, not an existing feature.

### Gaps
- ORKG-to-ontology mapping mechanism, Wikidata alignment, SNOMED/MONDO links, DCAT export: not verified. No comparative coverage figures for OpenAIRE Graph, SemOpenAlex or Scholia were gathered.

## 5. African use and contributors

### Takeaway
Found through the API, not through web search. The Health Information Engineering observatory is registered to the Department of Computer Science, Université de Yaoundé I (Cameroon), and the University of Uyo (Nigeria) runs or co-runs two observatories.

### Cited Findings
- Addendum (same day, via the ORKG REST API, which returns JSON and does not need JavaScript): Health Information Engineering → organisation "Department of Computer Science, University of Yaounde I" (homepage uy1.uninet.cm), 802 papers, 122 comparisons. University of Uyo (homepage uniuyo.edu.ng) runs "Counselling for Wellness" (research field: plant cultivation and agricultural technology; 10 papers) and co-runs "Knowledge Representation and Reasoning for Semantic Web" with Shodh Guru Innovation and Research Labs (871 papers, 84 comparisons) — [ORKG observatories API](https://orkg.org/api/observatories?size=300).
- A targeted web search returned only general ORKG papers and an unrelated Frontiers research topic on open science in Africa that does not mention ORKG [secondary]. [Frontiers research topic](https://frontiersin.org/research-topics/26829/open-science-in-africa)

### Inferences
- The Yaoundé I observatory is a concrete, existing starting point for the report's Africa chapter: structured comparisons of African health-informatics papers could be extended with terminology-coded properties. This is a proposal, not a described feature.

### Gaps
- Contributor countries beyond observatory organisations: not retrieved. The curators of the Yaoundé I observatory and the content of its comparisons were not checked.
