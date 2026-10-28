# LLMs + Knowledge Graphs, Ontologies and Terminologies for Healthcare Semantic Interoperability (2023 - late 2026)

Research date: 2026-10-28. About 19 search/fetch calls. Items marked **[prior knowledge, not re-verified]** come from the researcher's background knowledge, not from a source fetched in this session. Check them before putting them on slides.

## KG-augmented retrieval for medical LLMs (GraphRAG, MedGraphRAG, KG-RAG/SPOKE, KGARevion, MedRAG)

### Takeaway
Grounding medical LLMs in retrieved text or KG facts consistently helps. The largest gains go to smaller and open models: +71% for Llama-2 with SPOKE KG-RAG, and up to +18% with MedRAG. Frontier models gain less: GPT-4 went from 73.4% to 80.0% on MIRAGE. KG-specific methods (KGARevion, MedGraphRAG) add a further ~5-10 points on knowledge-intensive QA and give provenance. However, hallucination reduction is mostly claimed rather than measured with standard metrics.

### Cited Findings
- **MedRAG / MIRAGE (Xiong, Jin, Lu, Zhang; Findings of ACL 2024, pp. 6233-6251; DOI 10.18653/v1/2024.findings-acl.372).** MIRAGE has 7,663 questions from 5 medical QA datasets. With MedRAG, accuracy of 6 LLMs improved by up to 18% over chain-of-thought prompting; one summary gives the range as 1-18%. GPT-4 average accuracy went from 73.44% to 79.97%. MedRAG raised GPT-3.5 and Mixtral to roughly GPT-4 level. Combining corpora and retrievers worked best. The authors also observed log-linear scaling and "lost-in-the-middle" effects in medical RAG. — [arXiv 2402.13178](https://www.arxiv.org/abs/2402.13178); [ACL Anthology](https://preview.aclanthology.org/setup/2024.findings-acl.372); [summary of the 1-18% range](https://liner.com/review/benchmarking-retrievalaugmented-generation-for-medicine)
- **KG-RAG over SPOKE (Soman et al., Bioinformatics, 17 Sep 2024, DOI 10.1093/bioinformatics/btae560; Baranzini Lab, UCSF).** It uses a minimal graph schema for context extraction plus embedding-based context pruning, which cut token use by more than 50% with no loss in accuracy. On human-curated biomedical multiple-choice questions, Llama-2-13b improved by 71%; GPT-3.5 and GPT-4 also improved. Answers carry provenance and statistical evidence from SPOKE, which integrates more than 40 public biomedical sources. Reported SPOKE size varies: 27M nodes / 53M edges in the paper and repo versus 3M / 15M in older descriptions. The code and BiomixQA benchmark are at github.com/BaranziniLab/KG_RAG. — [PMC11441322](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11441322/); [eScholarship](https://escholarship.org/uc/item/1nc6k3m1)
- **KGARevion (Su, Wang, ..., Zitnik; ICLR 2025; arXiv 2410.04660).** An agent with four actions: Generate (the LLM proposes triplets), Review (each triplet is checked against a KG), Revise (wrong triplets are corrected), and Answer. It handles multiple-choice and open-ended questions. It improved accuracy by more than 5.2% over 15 models on medical QA benchmarks, and by 10.4% on 3 new datasets the authors curated. It was also tested zero-shot on **AfriMed-QA** to probe generalization to under-represented medical contexts. — [arXiv 2410.04660](https://arxiv.org/pdf/2410.04660); [ICLR 2025 proceedings](https://proceedings.iclr.cc/paper_files/paper/2025/hash/64c43928ae2d9ccea03d893a5edd9cb2-Abstract-Conference.html); [Zitnik lab project page](https://zitniklab.hms.harvard.edu/projects/KGARevion/)
- **MedGraphRAG (Wu, Zhu, Qi, Chen, Xu, Menolascina, Grau).** First posted on arXiv in Aug 2024 and published at **ACL 2025** (long paper 1381, pp. 28443-28467) as "Medical Graph RAG: Evidence-based Medical LLM via Graph Retrieval-Augmented Generation". It uses a "triple-linked" graph connecting user documents to medical sources and controlled vocabularies (UMLS-style definitions). Evaluation covered 9 medical QA benchmarks (incl. PubMedQA, MedMCQA, USMLE), 2 health fact-checking sets and 1 long-form generation set. The authors claim it "consistently outperforms state-of-the-art models across all benchmarks" while giving credible source documentation. Per-benchmark numbers were not retrieved. — [arXiv 2408.04187](https://arxiv.org/abs/2408.04187v2); [ACL Anthology 2025.acl-long.1381](https://aclanthology.org/2025.acl-long.1381)
- **Microsoft GraphRAG (Edge et al., 2024)** is the generic method: it builds an LLM-extracted entity graph plus community summaries for query-focused summarization. MedGraphRAG and many 2025 clinical GraphRAG variants build on it. **[prior knowledge, not re-verified]** — [arXiv 2404.16130](https://arxiv.org/abs/2404.16130)
- **KG-based evaluation and debugging tools are emerging (2025-2026).** MedKGEval is a KG-based multi-turn evaluation framework for open-ended patient interactions with clinical LLMs (arXiv 2510.12224). VeriLLMed offers interactive visual debugging of medical LLMs with KGs (arXiv 2604.23356). — [MedKGEval](https://arxiv.org/pdf/2510.12224); [VeriLLMed](https://arxiv.org/pdf/2604.23356)

### Inferences
- The size of the gain shrinks as base models get stronger. For frontier models, KGs may matter more for **provenance, auditability and terminology-grounded answers** than for raw MCQ accuracy.
- KGARevion's verify-against-KG loop is a reusable neuro-symbolic pattern: the LLM generates, the KG validates. The same pattern underlies tool-augmented coding (see below).
- Most "hallucination reduction" claims are qualitative or MCQ-accuracy proxies. Few papers report a faithfulness or citation-accuracy metric.

### Gaps
- Per-benchmark MedGraphRAG accuracy numbers: the full paper was not fetched.
- No head-to-head benchmark of GraphRAG vs vector RAG vs KG-RAG on the same clinical tasks was found in this session.
- No standardized hallucination metrics for KG-RAG in medicine were found.

## LLMs for semantic interoperability tasks (coding, normalization, ontology matching, LOINC/OMOP mapping, FHIR generation, text-to-query)

### Takeaway
Asked to produce codes from memory, LLMs are unreliable: GPT-4 got only 34% exact match on ICD-10-CM and often invented non-existent codes. Once the LLM is constrained by retrieval over the terminology, or given tools for it, accuracy rises sharply. Ontology matching with LLM-as-oracle reaches top OAEI Bio-ML ranks. Free-text-to-FHIR conversion is still the weak link (Note2FHIR scores of 0.36 or lower; 78-82% on unstructured notes).

### Cited Findings
**Automated coding (ICD/CPT)**
- **Soroush et al., "Large Language Models Are Poor Medical Coders - Benchmarking of Medical Code Querying", NEJM AI 2024;1(5), April 2024 (Mount Sinai).** The study tested GPT-4, GPT-3.5, Gemini Pro and Llama2-70b on generating codes from code descriptions, using real Mount Sinai code usage. GPT-4 was best, with exact match of 45.9% for ICD-9-CM, **33.9% for ICD-10-CM** and 49.8% for CPT; every model scored below 50%. The models frequently produced **non-existent codes**, which the authors attribute to the sparse alphanumeric space of ICD-10-CM. — [Healthcare IT News](https://www.healthcareitnews.com/news/llms-are-not-ready-automate-clinical-coding-says-mount-sinai-study); [Medical Economics](https://medicaleconomics.com/view/study-ai-struggles-as-medical-coder); [PDF copy](https://www.rama.mahidol.ac.th/ceb/sites/default/files/public/pdf/journal_club/2025/LLMs%20Are%20Poor%20Medical%20Coders.pdf)
- **Rebuttal: Kwan, "Large language models are good medical coders, if provided with tools", arXiv 2407.12849 (July 2024).** A Retrieve-Rank system reached **100%** accuracy on 100 single-term ICD-10-CM conditions, against **6%** for direct generation with GPT-3.5-turbo. The test set is small and uses single terms, not real clinical notes. — [arXiv 2407.12849](https://arxiv.org/abs/2407.12849)
- **Boyle et al. 2023, "Automated clinical coding using off-the-shelf LLMs".** The LLM navigates the ICD-10 hierarchy (tree search) instead of generating codes, an early example of terminology-constrained coding. **[prior knowledge, not re-verified]** — [arXiv 2310.06552](https://arxiv.org/abs/2310.06552)

**Concept normalization / SNOMED CT / LOINC / OMOP**
- **JMIR Med Inform 2024 scoping review, "Use of SNOMED CT in LLMs".** Medical concept normalization was the most common end task. The lack of standardized evaluation and complete performance reporting prevents firm conclusions about whether SNOMED CT integration helps LLMs. — [PMC11494256](https://pmc.ncbi.nlm.nih.gov/articles/PMC11494256/)
- **bioRxiv preprint, Sept 2026, comparative benchmark of biomedical LMs for concept normalization.** Best transformer (SapBERT) reached 63.8% Top-5 accuracy for SNOMED CT; adding an instruction-tuned LLM as a correction layer raised it to 69.4%. Not peer-reviewed. — [bioRxiv 2026.09.19.752843](https://www.biorxiv.org/content/10.64898/2026.09.19.752843v1.full)
- **Mavridis et al. 2025, as cited by a vendor blog.** GPT-4o reached 93.75% precision mapping terms to SNOMED CT versus 19.19% for Llama 3.3 70B; both were weakest on composite, multi-parameter measurements of the kind LOINC covers. **UNVERIFIED secondary source; the primary paper was not found.** — [John Snow Labs blog](https://www.johnsnowlabs.com/why-mapping-clinical-notes-to-icd-10-cpt-loinc-and-snomed-codes-takes-more-than-entity-recognition/)
- **JAMIA Open 2025 pilot, nursing flowsheets to OMOP.** About 56% of flowsheet values could be mapped to SNOMED CT or LOINC. This is a coverage study, not an LLM study, but it shows the terminology-coverage ceiling that any automation faces. — [JAMIA Open ooaf168](https://academic.oup.com/jamiaopen/article/8/6/ooaf168/8379721)
- **Systematic review of automatic mapping of clinical terminologies (2026).** — [ScienceDirect S2590005626000585](https://www.sciencedirect.com/science/article/pii/S2590005626000585) (abstract-level only; numbers not extracted)

**Ontology matching (OAEI Bio-ML)**
- **He et al. 2023, "Exploring LLMs for Ontology Alignment".** Tested LLMs on hard Bio-ML subsets (NCIT-DOID, SNOMED-FMA body), whose ground truth is human-curated from Mondo and UMLS. — [arXiv 2309.07172](https://arxiv.org/pdf/2309.07172)
- **LLMs4OM (Babaei Giglou et al., 2024)** used retrieval plus an LLM across 20 OAEI tasks, 5 of them Bio-ML. Zero-shot results were mixed: SNOMED-FMA (body) got F1 25.64 versus 78.50 for the best OAEI 2023 system; NCIT-DOID got F1 83.01 versus 90.80. — [arXiv 2404.10317](https://arxiv.org/pdf/2404.10317)
- **LogMap with an LLM oracle (City St George's / Manchester et al., 2025; arXiv 2508.08500).** An LLM validates only LogMap's uncertain mappings. It ranked **top-2 overall in the OAEI 2025 Bio-ML track** and did best on anatomy and Bio-ML with Gemini 2.5 Flash. The authors note their F-scores differ from the official Bio-ML results because the track does not use the complete ground truth. — [arXiv 2508.08500](https://arxiv.org/pdf/2508.08500); [City Research Online](https://openaccess.city.ac.uk/id/eprint/36838/)
- **GenOM (2025).** The LLM generates concept definitions, an embedding model retrieves candidates, and an LLM judges them. Competitive on OAEI Bio-ML and better than many baselines. — [arXiv 2508.10703](https://arxiv.org/html/2508.10703v2)
- A related LLM ontology-alignment paper appeared at **EACL 2026** (long paper 110). — [ACL Anthology 2026.eacl-long.110](https://aclanthology.org/2026.eacl-long.110)

**FHIR resource generation from free text**
- **Li et al. 2023, "Enhancing Health Data Interoperability with LLMs: A FHIR Study" (FHIR-GPT; medRxiv/arXiv Oct 2023).** Converts free-text medication information into FHIR MedicationStatement. Reported >90% accuracy and element-level F1 >0.96, with strong sensitivity to prompt wording. Evaluated on 3,671 snippets. — [arXiv 2310.12989](https://arxiv.org/pdf/2310.12989); [medRxiv](https://medrxiv.org/content/10.1101/2023.10.17.23297028.full.pdf)
- **FHIR Workbench (JMIR 2025).** Models did well on FHIR multiple-choice and resource-ID tasks but struggled on **Note2FHIR**, with scores from very low up to about 0.36. — [JMIR 2025 e73540](https://www.jmir.org/2025/1/e73540/PDF)
- **Infherno (arXiv 2507.12261, July 2025).** An agent that pairs an LLM with code execution, terminology lookup and the `fhir.resources` validator to enforce schema conformance. Reports lower hallucination than baseline annotators; exact numbers were not retrieved. — [arXiv 2507.12261](https://arxiv.org/html/2507.12261v1)
- **LINK-FHIR (2025, IOS Press SHTI).** About 96% conversion accuracy for structured data versus about 78-82% for unstructured notes. — [SHTI250793](https://journals.sagepub.com/doi/10.3233/SHTI250793)

**Text-to-query over clinical data**
- **EHRSQL 2024 shared task (ClinicalNLP @ NAACL 2024; MIMIC-IV).** More than 100 applicants; 8 teams finished. The primary metric, RS(10), rewards correct answers and penalizes both errors and answering unanswerable questions. Winner: LG AI Research & KAIST (PLUQ, self-training on pseudo-labelled unanswerable questions). 2nd: PromptMind (ensemble of LLMs). 3rd: ProbGate. Also: KU-DMIS, and AIRI (T5-3B plus logistic regression). — [Overview arXiv 2405.06673](https://arxiv.org/pdf/2405.06673); [LG AI Research blog](https://www.lgresearch.ai/blog/view?seq=430); [PromptMind](https://arxiv.org/html/2405.08839v1); [AIRI](https://aclanthology.org/2024.clinicalnlp-1.43/)
- **CBR-to-SQL (2026).** Case-based-reasoning retrieval for healthcare text-to-SQL. — [arXiv 2603.05569](https://arxiv.org/pdf/2603.05569)

### Inferences
- The consistent lesson across coding, normalization and FHIR is that **LLMs should select from, not generate, codes**. Terminology servers, validators and KGs serve as the symbolic guardrail.
- "Abstention" is now a first-class metric: EHRSQL's RS(N) penalizes answering the unanswerable. This should carry over to coding and mapping evaluations.
- OAEI evidence suggests LLMs work best as **oracles or validators on the uncertain residue** of a classical matcher, not as end-to-end matchers.

### Gaps
- No peer-reviewed, end-to-end LLM-assisted OMOP ETL evaluation was found; vendor claims such as 92-96% for RxNorm normalization are unverified.
- No primary LLM-based LOINC mapping study with numbers was retrieved.
- Official OAEI 2024/2025 Bio-ML leaderboard numbers and OLaLa / LLMap / MILA results were not retrieved; see liseda-lab.github.io/OAEI-Bio-ML.
- No dedicated text-to-SPARQL or text-to-Cypher clinical benchmark was retrieved in this session. KG-RAG over SPOKE (Neo4j/Cypher) is the closest example.

## LLMs for KG construction / curation and ontology engineering in biomedicine

### Takeaway
LLM-assisted ontology engineering is mature enough to accelerate curation: SPIRES/OntoGPT does schema-driven, ontology-grounded extraction, and DRAGON-AI does RAG-based term generation across 10 ontologies. Precision is still below logic-based reasoning and human definitions, so experts must stay in the loop.

### Cited Findings
- **SPIRES / OntoGPT (Caufield et al., Monarch Initiative; arXiv 2304.02711, 2023; published 2024).** Uses LLMs to fill user-defined LinkML schemas from text zero-shot, then **grounds extracted elements to existing ontologies** (via OAK). Accuracy is roughly comparable to mid-range relation-extraction methods, with the benefit of easy customization. OntoGPT now supports many providers via litellm, including local models through Ollama. Outputs are non-deterministic. — [arXiv 2304.02711](https://arxiv.org/abs/2304.02711v1); [PMC10924283](https://pmc.ncbi.nlm.nih.gov/articles/PMC10924283); [PyPI ontogpt](https://pypi.org/project/ontogpt/0.3.2)
- **DRAGON-AI (Toro, Mungall et al., J Biomed Semantics 15:19, Oct 2024; DOI 10.1186/s13326-024-00320-3).** Generated new terms across **10 diverse ontologies**, with extensive manual evaluation. Precision for relationship generation was high but slightly below logic-based reasoning. Generated definitions were comparable to, but lower than, human definitions. Expert evaluators were better at spotting subtle flaws. The authors stress that curators must drive the process. — [arXiv 2312.10904](https://arxiv.org/abs/2312.10904v1); [DOAJ](https://doaj.org/article/d2e5c04897b04c518fa065aab65ad77e)
- **Review, "LLMs in Bio-Ontology Research" (PMC, Nov 2025).** LLM-assisted alignment of ontologies with KGs bridges unstructured and structured data, but **needs symbolic reasoning validation and can produce spurious relations without ontology constraints**. — [PMC12649945](https://pmc.ncbi.nlm.nih.gov/articles/PMC12649945/)

### Inferences
- The recurring architecture is LLM proposes, then the ontology, reasoner or validator disposes, then a human curates. This matches the "SHACL/reasoner as guardrail" pattern for RDF pipelines.

### Gaps
- No quantitative DRAGON-AI precision figures were extracted (abstract-level only).
- 2025-2026 LLM ontology-generation benchmarks such as the LLMs4OL challenge were not covered in this session.

## Agentic systems and Model Context Protocol (MCP) over FHIR, terminology servers and KGs (2025-2026)

### Takeaway
Since mid-2025, MCP has quickly become the integration layer between LLM agents and FHIR servers and terminology services. Peer-reviewed quantitative evaluation is still thin, and MCP servers bring new security exposure.

### Cited Findings
- **Ahn, Wen, Wang, Jia, Yue, Fu, Liu (Hongfang Liu group), "An Agentic Model Context Protocol Framework for Medical Concept Standardization", arXiv 2509.03828, Sept 2025.** An MCP server for mapping to OMOP-recommended standard vocabularies: SNOMED for conditions, RxNorm for drugs, LOINC for measurements. It was evaluated on 48 terms with MCP on and off. The abstract claims it "significantly improves efficiency and accuracy with minimal effort"; numbers are not in the abstract. — [arXiv 2509.03828](https://arxiv.org/abs/2509.03828)
- **MCP-FHIR framework (arXiv 2506.13800, June 2025).** An open-source MCP-FHIR framework for clinical decision support and EHR insights. — [arXiv 2506.13800](https://arxiv.org/pdf/2506.13800)
- **Open-source FHIR MCP Server (Momentum).** CRUD operations on FHIR resources through natural language, with automatic LOINC code resolution. Not peer-reviewed. — [themomentum.ai](https://www.themomentum.ai/open-source/fhir-mcp-server)
- **Security.** A 2026 large-scale dynamic assessment of internet-facing MCP servers documents broad exposure, which matters for PHI-bearing FHIR MCP deployments. — [arXiv 2608.00150](https://arxiv.org/pdf/2608.00150)
- **MedAgentBench (Jiang et al., Stanford; NEJM AI 2025).** A FHIR-compliant virtual EHR environment (~300 clinician-written tasks, 100 patient profiles) for benchmarking LLM agents. The best model in the original evaluation succeeded on roughly 70% of tasks. **[prior knowledge, not re-verified; check exact numbers]** — [arXiv 2501.14654](https://arxiv.org/abs/2501.14654)

### Inferences
- MCP fits the "tools over generation" lesson from coding research: exposing `$lookup`, `$validate-code`, `$translate` (FHIR terminology operations) and SPARQL endpoints as MCP tools is the natural way to prevent hallucinated codes.
- Quantitative evidence lags well behind adoption. The literature is dominated by architecture papers and small (n≈48) evaluations.

### Gaps
- No quantitative results were retrieved for the MCP terminology paper (PDF not fetched).
- No peer-reviewed evaluation of MCP over SPARQL or biomedical KG endpoints was found.

## Multilingual / low-resource aspects (terminology translation, cross-lingual linking, African languages)

### Takeaway
AfriMed-QA (ACL 2025, Best Social Impact award) is the main African benchmark, but it is English-only. Systematic evaluation of LLM-based medical terminology translation and cross-lingual concept linking for African languages is scarce.

### Cited Findings
- **AfriMed-QA (ACL 2025 long paper 96; Best Social Impact award).** Consumer questions and medical-school exam questions from 60 medical schools across 16 African countries. **English only**; the authors list extending to native and official non-English languages as future work. Open data and evaluation code. Used in training MedGemma (Google Research). — [ACL Anthology](https://aclanthology.org/2025.acl-long.96/); [Google Research blog](https://research.google/blog/afrimed-qa-benchmarking-large-language-models-for-global-health/); [Georgia Tech note](https://www.irfanessa.gatech.edu/acl-2025-paper-on-afrimed-qa-a-pan-african-multi-specialty-medical-question-answering-benchmark-dataset/); [HF dataset v2](https://huggingface.co/datasets/intronhealth/afrimedqa_v2)
- KGARevion was evaluated zero-shot on AfriMed-QA, an example of a KG agent applied to an under-represented context. — [arXiv 2410.04660](https://arxiv.org/pdf/2410.04660)
- **LexiMCH (OpenReview).** A bilingual medical lexicon for maternal and child health. It states that systematic evaluations of LLM-assisted translation of African medical terminology "remain scarce", and that speech, image and video resources are needed for low-literacy users. — [OpenReview LexiMCH](https://openreview.net/pdf?id=IONpURn3uY)
- **MMed-Bench-IR (2026).** A heterogeneous benchmark for multilingual medical information retrieval. — [arXiv 2606.24200](https://arxiv.org/pdf/2606.24200)

### Inferences
- Multilingual terminologies (SNOMED CT national extensions, UMLS non-English sources, ICD-11 multilingual) could be used as KG anchors for cross-lingual RAG in African settings. This opportunity appears largely unexplored in the literature found.

### Gaps
- No study found on SNOMED CT or UMLS concept linking for African languages (Swahili, Hausa, Yoruba, Amharic, French/English-African clinical text).
- No quantitative LLM medical terminology translation benchmarks (e.g., SNOMED CT translation quality) were retrieved in this session.

## Evaluation benchmarks and reported limitations / safety / regulation

### Takeaway
Benchmarks span QA (MedQA, PubMedQA, MedMCQA, MIRAGE, BioASQ, AfriMed-QA), text-to-SQL (EHRSQL), FHIR tasks (FHIR Workbench, MedAgentBench) and ontology matching (OAEI Bio-ML). The key documented failure is fabricated or invalid codes. Under the EU AI Act, medical-device AI is high-risk, with the Annex I deadline moved to Aug 2028 (per secondary sources). As of Nov 2025, the FDA had authorized no generative-AI device among more than 1,200 AI-enabled devices.

### Cited Findings
- **Hallucinated codes.** LLMs often generate codes that do not exist; GPT-4 managed only 33.9% exact match on ICD-10-CM. — [Healthcare IT News](https://www.healthcareitnews.com/news/llms-are-not-ready-automate-clinical-coding-says-mount-sinai-study)
- **Note2FHIR** remains the hardest FHIR task (≤0.36). — [JMIR 2025](https://www.jmir.org/2025/1/e73540/PDF)
- **Medical RAG failure modes:** "lost-in-the-middle" and corpus or retriever sensitivity. — [MIRAGE](https://www.arxiv.org/abs/2402.13178)
- **The OAEI Bio-ML ground truth is incomplete**, so reported F-scores are not directly comparable across papers. — [arXiv 2508.08500](https://arxiv.org/pdf/2508.08500)
- **EU AI Act.** AI in or acting as an MDR/IVDR device is automatically high-risk and needs CE marking under both regimes. MDCG 2025-6 covers the interplay between the AI Act and MDR/IVDR. Per secondary sources, the **Digital Omnibus on AI** (cited as Regulation (EU) 2026/1744, in force 27 July 2026) moves the Annex I high-risk deadline from 2 Aug 2027 to **2 Aug 2028**. Article 50 transparency applies from 2 Aug 2026, GPAI obligations from Aug 2025, and Article 5 prohibitions from Feb 2025. **The regulation number and date were not verified against the Official Journal.** — [Atta Systems blog](https://blog.atta.systems/eu-ai-act-omnibus-medical-device-software/); [Healthseed](https://www.healthseed.vc/insights/vital-signs-ai-healthcare-august-2026); [IntuitionLabs](https://intuitionlabs.ai/articles/eu-ai-act-pharma-medical-device-compliance); [arXiv 2505.07875](https://arxiv.org/pdf/2505.07875)
- **FDA.** The Digital Health Advisory Committee met on 20 Nov 2024 on GenAI-enabled devices; at that point nearly 1,000 AI devices were authorized and none used generative or adaptive AI. A second meeting in Nov 2025 covered GenAI mental-health devices, using a hypothetical LLM therapy chatbot for depression; still none authorized among more than 1,200 AI devices. Discussion centred on risk-scaled premarket evidence and postmarket monitoring. — [MedTech Dive](https://www.medtechdive.com/news/fda-digital-health-advisory-committee-gen-ai/735371/); [Orrick](https://www.orrick.com/en/insights/2025/11/fdas-digital-health-advisory-committee-considers-generative-ai-therapy-chatbots-for-depression); [Hogan Lovells](https://hlc.com/en/publications/fdas-digital-health-advisory-committee-weighs-guardrails-for-generative-ai-in-mental-health-devices); [FDA document](https://www.fda.gov/media/189391/download)

### Inferences
- KG and terminology grounding with provenance directly supports the AI Act's traceability, data-governance and transparency requirements. This is a regulatory argument for neuro-symbolic designs beyond accuracy.

### Gaps
- BioASQ 2024-2026 LLM results were not retrieved.
- Whether any LLM-based device has been FDA-authorized after Nov 2025 is unverified.
- No FDA final guidance specific to LLMs was found.

## Key surveys 2024-2026 on LLM+KG in medicine

### Takeaway
The anchor survey is Xu et al., KDD 2025, on unifying LLMs and KGs for biomedicine and healthcare. Complementary reviews cover LLMs in bio-ontology research (2025), SNOMED CT in LLMs (2024) and medical LLM reasoning (2025). The generic roadmap is Pan et al. (TKDE 2024).

### Cited Findings
- **Xu, Ran et al., "A Survey on Unifying Large Language Models and Knowledge Graphs for Biomedicine and Healthcare", KDD 2025 (Aug 2025), Emory.** — [PDF (Emory)](https://www.cs.emory.edu/~jyang71/files/medklm.pdf); [ResearchGate](https://www.researchgate.net/publication/394261248_A_Survey_on_Unifying_Large_Language_Models_and_Knowledge_Graphs_for_Biomedicine_and_Healthcare)
- **"Large Language Models in Bio-Ontology Research: A Review" (PMC, Nov 2025).** — [PMC12649945](https://pmc.ncbi.nlm.nih.gov/articles/PMC12649945/)
- **"Use of SNOMED CT in LLMs: Scoping Review" (JMIR Med Inform 2024).** — [PMC11494256](https://pmc.ncbi.nlm.nih.gov/articles/PMC11494256/)
- **"Reasoning with LLMs in medicine: a systematic review" (Health Inf Sci Syst, Springer, 26 Nov 2025).** Lists symbolic integration and context-aware reasoning as open problems. — [Springer s13755-025-00403-0](https://link.springer.com/article/10.1007/s13755-025-00403-0)
- **KG background surveys:** Cui et al., "A Review on KGs for Healthcare" (arXiv 2306.04802), and Lu et al. on biomedical KGs (arXiv 2501.11632). — [arXiv 2306.04802](https://arxiv.org/abs/2306.04802); [arXiv 2501.11632](https://arxiv.org/abs/2501.11632)
- **Generic roadmap:** Pan et al., "Unifying LLMs and KGs: A Roadmap", IEEE TKDE 2024. **[prior knowledge, not re-verified]** — [arXiv 2306.08302](https://arxiv.org/abs/2306.08302)

### Inferences
- **Research directions** common to the sources: (1) verify-and-revise agents over KGs (KGARevion); (2) terminology-constrained generation through tools and MCP; (3) LLM-as-oracle for the hard residue of matching; (4) abstention and reliability metrics (EHRSQL RS(N)); (5) multilingual and low-resource terminology grounding; (6) provenance for regulatory compliance; (7) standardized evaluation, which the SNOMED review flags as missing.

### Gaps
- The full taxonomy and quantitative synthesis of the Xu et al. KDD 2025 survey were not extracted.
