# 04 · Practical SPARQL on open health endpoints

You will now run real queries against public SPARQL endpoints. You only need a browser. Python is optional.

## 1. The endpoints

| Endpoint | What it holds | Web page | Notes |
|---|---|---|---|
| **Wikidata Query Service** `https://query.wikidata.org/sparql` | A general knowledge graph. Diseases, drugs, genes, hospitals, with identifiers from ICD, SNOMED CT, MeSH, ATC and more. | https://query.wikidata.org | Has a map view and a chart view. Data is crowd-edited, so coverage is uneven. |
| **UniProt** `https://sparql.uniprot.org/sparql` | Protein sequences and annotations, including disease annotations and cross-references to OMIM. Uses the UniProt core ontology (`up:`). | https://sparql.uniprot.org | Documentation: https://sparql.uniprot.org and https://www.uniprot.org/help. |
| **MeSH RDF (NLM)** `https://id.nlm.nih.gov/mesh/sparql` | The Medical Subject Headings vocabulary: descriptors, tree numbers, broader/narrower links. | https://id.nlm.nih.gov/mesh/query | Good for a hierarchy that is easy to read. |
| **ORKG** `https://orkg.org/triplestore/sparql` | The Open Research Knowledge Graph: research papers and structured research contributions. | https://orkg.org/triplestore | Virtuoso server. Optional exercise. |
| **Rhea** `https://sparql.rhea-db.org/sparql` | Biochemical reactions. Used only through federation (exercise 14). | https://sparql.rhea-db.org | |

All five answered on 2 December 2026. The Wikidata federation to UniProt (exercise 13) and the UniProt federation to Rhea (exercise 14) both ran.

**Not used:** the Open Concept Lab (OCL) API, which hosts CIEL, now refuses anonymous requests (HTTP 403, "Anonymous API access is disabled"). We therefore have no live CIEL query. See [`../03-medical-examples/README.md`](../03-medical-examples/README.md).

## 2. How to run a query in each web page

- **Wikidata.** Click the "▶ Run" link. The query opens in the editor. Press the blue play button at the bottom left. Results show as a table. Use the "Display" menu (bottom right) to switch to Map or Graph view if the query supports it.
- **UniProt.** The link opens the UniProt SPARQL page with the query already in the editor and shows the results. To edit, change the text in the box and press "Execute".
- **MeSH.** The link opens the raw result as JSON. To edit a query, paste it into the box at https://id.nlm.nih.gov/mesh/query and press "Run Query".
- **ORKG.** The link opens the result as an HTML table. To edit, paste the query into https://orkg.org/triplestore.

Public endpoints have limits. If you see "429 Too Many Requests" or a timeout, wait a minute and retry. Do not remove the `LIMIT` lines.

**If an endpoint is down:** open the saved CSV in [`results/`](results/). Each exercise below has one with the same name.

## 3. Exercises

The "Run" links are generated from the `.rq` files by [`make_run_links.py`](make_run_links.py). The `.rq` files are also the **solutions**: each one has a header with the title, endpoint, expected row count and test date, and the full query. Try the exercise before you open it.

### Exercise 1 · Count the diseases that have an ICD-11 code (Easy)

- **Goal.** Count how many Wikidata items carry an ICD-11 (MMS) code.
- **Hints.** `COUNT` is an aggregate: it turns many rows into one number. `wdt:P7329` is the property "ICD-11 ID (MMS)".
- **Expected result.** One row, one column `withIcd11`, a number in the thousands (8197 on 15 Dec 2026).
- **Run.** <!-- RUN wikidata/01-count-icd11-diseases -->[▶ Run](https://query.wikidata.org/#SELECT%20%28COUNT%28%3Fdisease%29%20AS%20%3FwithIcd11%29%20WHERE%20%7B%0A%20%20%3Fdisease%20wdt%3AP7329%20%3Ficd11mms%20.%20%20%20%23%20P7329%20%3D%20ICD-11%20ID%20%28MMS%29%0A%7D%0A)<!-- /RUN --> · solution: [`queries/wikidata/01-count-icd11-diseases.rq`](queries/wikidata/01-count-icd11-diseases.rq)
- **Try next.** Change `P7329` to `P494` (ICD-10). Which count is larger? Why might that be?

### Exercise 2 · Genes linked to sickle cell disease (Easy)

- **Goal.** List the genes that Wikidata links to sickle cell disease.
- **Hints.** `wd:Q185034` is sickle-cell disease. `wdt:P2293` is "genetic association". `OPTIONAL` keeps a gene even when it has no HGNC symbol. The `SERVICE wikibase:label` line adds readable labels.
- **Expected result.** 3 rows (HBB, NPRL3, BCL11A) with the columns `gene`, `geneLabel`, `hgnc`.
- **Run.** <!-- RUN wikidata/04-sickle-cell-genes -->[▶ Run](https://query.wikidata.org/#SELECT%20%3Fgene%20%3FgeneLabel%20%3Fhgnc%20WHERE%20%7B%0A%20%20wd%3AQ185034%20wdt%3AP2293%20%3Fgene%20.%0A%20%20OPTIONAL%20%7B%20%3Fgene%20wdt%3AP353%20%3Fhgnc%20%7D%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0A)<!-- /RUN --> · solution: [`queries/wikidata/04-sickle-cell-genes.rq`](queries/wikidata/04-sickle-cell-genes.rq)
- **Try next.** Replace `wd:Q185034` with `wd:Q12156` (malaria). What do you get? Does the data match what you know?

### Exercise 3 · Drugs used to treat malaria, with ATC codes (Easy)

- **Goal.** List drugs linked to malaria by "drug or therapy used for treatment" (P2176) and show their ATC code when Wikidata has one.
- **Hints.** ATC is the WHO drug classification. The `OPTIONAL` block means rows without an ATC code stay in the result. Sort order puts empty codes first.
- **Expected result.** About 18 rows. Several have an empty `atc` cell.
- **Run.** <!-- RUN wikidata/03-malaria-drugs-atc -->[▶ Run](https://query.wikidata.org/#SELECT%20%3Fdrug%20%3FdrugLabel%20%3Fatc%20WHERE%20%7B%0A%20%20wd%3AQ12156%20wdt%3AP2176%20%3Fdrug%20.%20%20%20%20%20%20%20%20%20%20%23%20malaria%20-%3E%20treated%20with%0A%20%20OPTIONAL%20%7B%20%3Fdrug%20wdt%3AP267%20%3Fatc%20%7D%20%20%20%20%20%23%20ATC%20code%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0AORDER%20BY%20%3Fatc%20%3FdrugLabel%0ALIMIT%20100%0A)<!-- /RUN --> · solution: [`queries/wikidata/03-malaria-drugs-atc.rq`](queries/wikidata/03-malaria-drugs-atc.rq)
- **Try next.** Add `FILTER(BOUND(?atc))` to keep only drugs that have a code.

### Exercise 4 · Disease identifier crosswalk (Medium)

- **Goal.** Show ICD-10, ICD-11, SNOMED CT and MeSH codes side by side for malaria, tuberculosis, sickle cell disease and HIV/AIDS.
- **Hints.** `VALUES` gives the list of diseases. Each `OPTIONAL` adds one code system. `GROUP_CONCAT` joins several codes into one cell. Look at the empty cells: they show where Wikidata has no mapping.
- **Expected result.** 8 rows. Many cells are empty. For example, plain `malaria` has no ICD-10 and no SNOMED CT ID in Wikidata. The HIV/AIDS row has a badly formed ICD-10 value (`B2424.`): a data-quality problem you can discuss.
- **Run.** <!-- RUN wikidata/02-disease-id-crosswalk -->[▶ Run](https://query.wikidata.org/#SELECT%20%3Fdisease%20%3FdiseaseLabel%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3Ficd10%3B%20%20%20separator%3D%22%2C%20%22%29%20AS%20%3Ficd10s%29%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3Ficd11mms%3B%20separator%3D%22%2C%20%22%29%20AS%20%3Ficd11mmsCodes%29%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3Fsnomedct%3B%20separator%3D%22%2C%20%22%29%20AS%20%3FsnomedctIds%29%0A%20%20%20%20%20%20%20%28GROUP_CONCAT%28DISTINCT%20%3Fmesh%3B%20%20%20%20separator%3D%22%2C%20%22%29%20AS%20%3FmeshIds%29%0AWHERE%20%7B%0A%20%20VALUES%20%3Fdisease%20%7B%0A%20%20%20%20wd%3AQ12156%20%20%20%20%20%23%20malaria%0A%20%20%20%20wd%3AQ18554672%20%20%23%20Plasmodium%20falciparum%20malaria%0A%20%20%20%20wd%3AQ2822915%20%20%20%23%20cerebral%20malaria%0A%20%20%20%20wd%3AQ12204%20%20%20%20%20%23%20tuberculosis%0A%20%20%20%20wd%3AQ13046587%20%20%23%20pulmonary%20tuberculosis%0A%20%20%20%20wd%3AQ185034%20%20%20%20%23%20sickle-cell%20disease%0A%20%20%20%20wd%3AQ7916864%20%20%20%23%20vaso-occlusive%20crisis%0A%20%20%20%20wd%3AQ12199%20%20%20%20%20%23%20HIV%2FAIDS%0A%20%20%7D%0A%20%20OPTIONAL%20%7B%20%3Fdisease%20wdt%3AP494%20%20%3Ficd10%20%7D%20%20%20%20%20%20%23%20ICD-10%0A%20%20OPTIONAL%20%7B%20%3Fdisease%20wdt%3AP7329%20%3Ficd11mms%20%7D%20%20%20%23%20ICD-11%20MMS%0A%20%20OPTIONAL%20%7B%20%3Fdisease%20wdt%3AP5806%20%3Fsnomedct%20%7D%20%20%20%23%20SNOMED%20CT%20ID%0A%20%20OPTIONAL%20%7B%20%3Fdisease%20wdt%3AP486%20%20%3Fmesh%20%7D%20%20%20%20%20%20%20%23%20MeSH%20descriptor%20ID%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0AGROUP%20BY%20%3Fdisease%20%3FdiseaseLabel%0AORDER%20BY%20%3FdiseaseLabel%0A)<!-- /RUN --> · solution: [`queries/wikidata/02-disease-id-crosswalk.rq`](queries/wikidata/02-disease-id-crosswalk.rq)
- **Try next.** Add `wd:Q84263196` (COVID-19) to the `VALUES` list. Is it better covered?

### Exercise 5 · Neglected tropical diseases (Medium)

- **Goal.** List the diseases that Wikidata classes as a kind of neglected tropical disease and have an ICD-11 code.
- **Hints.** `wdt:P279` means "subclass of". Because the ICD-11 triple is not optional, items without a code are dropped. This also removes non-disease items such as articles.
- **Expected result.** About 18 rows, for example African trypanosomiasis (1F51) and Buruli ulcer (1B21.20).
- **Run.** <!-- RUN wikidata/05-neglected-tropical-diseases -->[▶ Run](https://query.wikidata.org/#SELECT%20%3Fdisease%20%3FdiseaseLabel%20%3Ficd11mms%20WHERE%20%7B%0A%20%20%3Fdisease%20wdt%3AP279%20wd%3AQ929451%20.%20%20%20%20%20%20%20%20%20%20%20%20%23%20subclass%20of%3A%20neglected%20tropical%20disease%0A%20%20%3Fdisease%20wdt%3AP7329%20%3Ficd11mms%20.%20%20%20%20%20%20%20%20%20%20%20%23%20keep%20only%20items%20with%20an%20ICD-11%20code%20%28drops%20non-disease%20items%29%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0AORDER%20BY%20%3FdiseaseLabel%0ALIMIT%20200%0A)<!-- /RUN --> · solution: [`queries/wikidata/05-neglected-tropical-diseases.rq`](queries/wikidata/05-neglected-tropical-diseases.rq)
- **Try next.** Make the ICD-11 triple `OPTIONAL` again and see what extra rows appear.

### Exercise 6 · Hospitals in Rwanda on a map (Medium)

- **Goal.** Plot Rwandan hospitals that have coordinates.
- **Hints.** `wdt:P31/wdt:P279*` is a property path: "instance of hospital or any subclass of hospital". The line `#defaultView:Map` tells Wikidata to draw a map. Click the Map view after the query runs. `DISTINCT` removes duplicate rows: a hospital typed both "hospital" and "district hospital" matches the path twice.
- **Expected result.** About 59 rows with a `coord` column (a `Point(longitude latitude)` value). The map shows markers across Rwanda.
- **Run.** <!-- RUN wikidata/06-hospitals-rwanda-map -->[▶ Run](https://query.wikidata.org/#%23defaultView%3AMap%0ASELECT%20DISTINCT%20%3Fhospital%20%3FhospitalLabel%20%3Fcoord%20WHERE%20%7B%0A%20%20%3Fhospital%20wdt%3AP31%2Fwdt%3AP279%2A%20wd%3AQ16917%20%3B%20%20%20%23%20instance%20of%20hospital%20%28or%20a%20subclass%29%0A%20%20%20%20%20%20%20%20%20%20%20%20wdt%3AP17%20wd%3AQ1037%20%3B%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20country%3A%20Rwanda%0A%20%20%20%20%20%20%20%20%20%20%20%20wdt%3AP625%20%3Fcoord%20.%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20coordinates%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%2Cfr%22.%20%7D%0A%7D%0ALIMIT%20200%0A)<!-- /RUN --> · solution: [`queries/wikidata/06-hospitals-rwanda-map.rq`](queries/wikidata/06-hospitals-rwanda-map.rq)
- **Try next.** Change `wd:Q1037` to another country: `wd:Q117` (Ghana), `wd:Q114` (Kenya). Compare how many hospitals each has.

### Exercise 7 · The HBB protein and its diseases (Easy)

- **Goal.** Find the diseases that UniProt links to human haemoglobin subunit beta (P68871).
- **Hints.** UniProt describes a protein with annotations. A `up:Disease_Annotation` points to a disease with `up:disease`. `skos:prefLabel` gives the disease name.
- **Expected result.** 4 rows, including Sickle cell disease and Beta-thalassemia.
- **Run.** <!-- RUN uniprot/01-hbb-disease-annotations -->[▶ Run](https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20rdfs%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0APREFIX%20skos%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2004%2F02%2Fskos%2Fcore%23%3E%0ASELECT%20%3Fdisease%20%3FdiseaseName%20%3Fcomment%20WHERE%20%7B%0A%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Funiprot%2FP68871%3E%20up%3Aannotation%20%3Fann%20.%0A%20%20%3Fann%20a%20up%3ADisease_Annotation%20%3B%0A%20%20%20%20%20%20%20up%3Adisease%20%3Fdisease%20.%0A%20%20%3Fdisease%20skos%3AprefLabel%20%3FdiseaseName%20.%0A%20%20OPTIONAL%20%7B%20%3Fann%20rdfs%3Acomment%20%3Fcomment%20%7D%0A%7D%0ALIMIT%2020%0A)<!-- /RUN --> · solution: [`queries/uniprot/01-hbb-disease-annotations.rq`](queries/uniprot/01-hbb-disease-annotations.rq)
- **Try next.** Replace `P68871` with `P69905` (haemoglobin subunit alpha). Which diseases appear?

### Exercise 8 · Human proteins annotated with sickle cell disease (Medium)

- **Goal.** Search all reviewed human proteins for a disease name that contains "sickle".
- **Hints.** `up:organism taxon:9606` selects humans. `up:reviewed true` keeps expert-curated entries (Swiss-Prot). `FILTER(CONTAINS(LCASE(...)))` is a case-insensitive text match.
- **Expected result.** 1 row: HBB_HUMAN.
- **Run.** <!-- RUN uniprot/02-human-proteins-sickle-cell -->[▶ Run](https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20skos%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2004%2F02%2Fskos%2Fcore%23%3E%0APREFIX%20taxon%3A%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Ftaxonomy%2F%3E%0ASELECT%20%3Fprotein%20%3Fmnemonic%20%3FdiseaseName%20WHERE%20%7B%0A%20%20%3Fprotein%20a%20up%3AProtein%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Areviewed%20true%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aorganism%20taxon%3A9606%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Amnemonic%20%3Fmnemonic%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aannotation%20%3Fann%20.%0A%20%20%3Fann%20a%20up%3ADisease_Annotation%20%3B%0A%20%20%20%20%20%20%20up%3Adisease%20%3Fdisease%20.%0A%20%20%3Fdisease%20skos%3AprefLabel%20%3FdiseaseName%20.%0A%20%20FILTER%28CONTAINS%28LCASE%28%3FdiseaseName%29%2C%20%22sickle%22%29%29%0A%7D%0ALIMIT%2020%0A)<!-- /RUN --> · solution: [`queries/uniprot/02-human-proteins-sickle-cell.rq`](queries/uniprot/02-human-proteins-sickle-cell.rq)
- **Try next.** Change "sickle" to "thalassemia" and add `LIMIT 50`.

### Exercise 9 · Cross-references from HBB to OMIM (Medium)

- **Goal.** List the MIM (OMIM) records that UniProt links to HBB.
- **Hints.** Cross-references are `rdfs:seeAlso` links. Each link has `up:database` that names the source. `STRAFTER` cuts the database name from its IRI.
- **Expected result.** 6 rows, all in the `MIM` database (for example 140700).
- **Run.** <!-- RUN uniprot/03-hbb-omim-xrefs -->[▶ Run](https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20rdfs%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0ASELECT%20%3Fxref%20%3Fdatabase%20WHERE%20%7B%0A%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Funiprot%2FP68871%3E%20rdfs%3AseeAlso%20%3Fxref%20.%0A%20%20%3Fxref%20up%3Adatabase%20%3Fdb%20.%0A%20%20BIND%28STRAFTER%28STR%28%3Fdb%29%2C%20%22http%3A%2F%2Fpurl.uniprot.org%2Fdatabase%2F%22%29%20AS%20%3Fdatabase%29%0A%20%20FILTER%28%3Fdatabase%20IN%20%28%22MIM%22%2C%20%22OMIM%22%29%29%0A%7D%0ALIMIT%2020%0A)<!-- /RUN --> · solution: [`queries/uniprot/03-hbb-omim-xrefs.rq`](queries/uniprot/03-hbb-omim-xrefs.rq)
- **Try next.** Remove the `FILTER` to see all databases linked to HBB. How many are there?

### Exercise 10 · Which diseases touch the most proteins? (Harder)

- **Goal.** Count human reviewed proteins per disease and show the 15 largest.
- **Hints.** `GROUP BY` plus `COUNT(DISTINCT ...)` and `ORDER BY DESC`. Always set a `LIMIT` on queries that scan many proteins.
- **Expected result.** 15 rows. Type 2 diabetes mellitus and colorectal cancer are near the top.
- **Run.** <!-- RUN uniprot/04-proteins-per-disease-top15 -->[▶ Run](https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20skos%3A%20%3Chttp%3A%2F%2Fwww.w3.org%2F2004%2F02%2Fskos%2Fcore%23%3E%0APREFIX%20taxon%3A%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Ftaxonomy%2F%3E%0ASELECT%20%3FdiseaseName%20%28COUNT%28DISTINCT%20%3Fprotein%29%20AS%20%3Fproteins%29%20WHERE%20%7B%0A%20%20%3Fprotein%20up%3Areviewed%20true%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aorganism%20taxon%3A9606%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20up%3Aannotation%20%3Fann%20.%0A%20%20%3Fann%20a%20up%3ADisease_Annotation%20%3B%0A%20%20%20%20%20%20%20up%3Adisease%20%3Fdisease%20.%0A%20%20%3Fdisease%20skos%3AprefLabel%20%3FdiseaseName%20.%0A%7D%0AGROUP%20BY%20%3FdiseaseName%0AORDER%20BY%20DESC%28%3Fproteins%29%0ALIMIT%2015%0A)<!-- /RUN --> · solution: [`queries/uniprot/04-proteins-per-disease-top15.rq`](queries/uniprot/04-proteins-per-disease-top15.rq)
- **Try next.** Add `FILTER(CONTAINS(LCASE(?diseaseName), "anemia"))` before `GROUP BY` to restrict to anaemias.

### Exercise 11 · MeSH: where malaria sits in the hierarchy (Easy)

- **Goal.** Read the MeSH descriptor D008288 (Malaria) and its tree numbers.
- **Hints.** MeSH is the NLM subject vocabulary. Its RDF uses the `meshv:` vocabulary. The result link opens JSON. To edit the query, paste it into https://id.nlm.nih.gov/mesh/query.
- **Expected result.** 2 rows: tree numbers C01.920.852.750 and C01.610.752.530.
- **Run.** <!-- RUN mesh/01-malaria-tree-numbers -->[▶ Run](https://id.nlm.nih.gov/mesh/sparql?query=PREFIX%20meshv%3A%20%3Chttp%3A%2F%2Fid.nlm.nih.gov%2Fmesh%2Fvocab%23%3E%0APREFIX%20mesh%3A%20%20%3Chttp%3A%2F%2Fid.nlm.nih.gov%2Fmesh%2F%3E%0APREFIX%20rdfs%3A%20%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0ASELECT%20%3Flabel%20%3Ftree%20WHERE%20%7B%0A%20%20mesh%3AD008288%20rdfs%3Alabel%20%3Flabel%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20meshv%3AtreeNumber%2Frdfs%3Alabel%20%3Ftree%20.%0A%7D%0A&format=JSON&limit=100)<!-- /RUN --> · solution: [`queries/mesh/01-malaria-tree-numbers.rq`](queries/mesh/01-malaria-tree-numbers.rq)
- **Try next.** Use `mesh:D000755` (sickle cell anemia descriptor in MeSH) and read its tree numbers.

### Exercise 12 · MeSH: narrower terms below malaria (Medium)

- **Goal.** Find descriptors directly below Malaria.
- **Hints.** `meshv:broaderDescriptor` points from a narrower descriptor to a broader one. Compare with exercise 4: the MeSH IDs D016778 and D016779 are the same ones Wikidata gave.
- **Expected result.** 4 rows: Avian, Cerebral, Falciparum and Vivax malaria.
- **Run.** <!-- RUN mesh/02-malaria-narrower-descriptors -->[▶ Run](https://id.nlm.nih.gov/mesh/sparql?query=PREFIX%20meshv%3A%20%3Chttp%3A%2F%2Fid.nlm.nih.gov%2Fmesh%2Fvocab%23%3E%0APREFIX%20mesh%3A%20%20%3Chttp%3A%2F%2Fid.nlm.nih.gov%2Fmesh%2F%3E%0APREFIX%20rdfs%3A%20%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0ASELECT%20%3Fdescriptor%20%3Flabel%20WHERE%20%7B%0A%20%20%3Fdescriptor%20meshv%3AbroaderDescriptor%20mesh%3AD008288%20%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20rdfs%3Alabel%20%3Flabel%20.%0A%7D%0AORDER%20BY%20%3Flabel%0ALIMIT%2050%0A&format=JSON&limit=100)<!-- /RUN --> · solution: [`queries/mesh/02-malaria-narrower-descriptors.rq`](queries/mesh/02-malaria-narrower-descriptors.rq)
- **Try next.** Why is the same MeSH ID in both Wikidata and MeSH useful? (Answer: it is the join key.)

### Exercise 13 · Federated: Wikidata asks UniProt (Harder)

- **Goal.** Start from sickle cell disease in Wikidata, find the genes and their proteins, then ask UniProt for each protein's recommended name, all in one query.
- **Hints.** `SERVICE <url> { ... }` sends part of the query to another endpoint. Wikidata only allows calls to a whitelist of endpoints. The UniProt IRI is built with `IRI(CONCAT(...))` from the ID that Wikidata holds. This takes about 10 s.
- **Expected result.** 3 rows: HBB (Hemoglobin subunit beta), NPRL3, BCL11A with their UniProt IDs.
- **Run.** <!-- RUN federated/01-wikidata-to-uniprot-scd-proteins -->[▶ Run](https://query.wikidata.org/#PREFIX%20up%3A%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0ASELECT%20%3FgeneLabel%20%3FuniprotId%20%3FfullName%20WHERE%20%7B%0A%20%20wd%3AQ185034%20wdt%3AP2293%20%3Fgene%20.%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20sickle%20cell%20disease%20-%3E%20genetic%20association%0A%20%20%3Fgene%20wdt%3AP688%20%3Fprotein%20.%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20gene%20encodes%20protein%0A%20%20%3Fprotein%20wdt%3AP352%20%3FuniprotId%20.%20%20%20%20%20%20%20%20%20%20%20%20%20%20%20%23%20UniProt%20protein%20ID%0A%20%20BIND%28IRI%28CONCAT%28%22http%3A%2F%2Fpurl.uniprot.org%2Funiprot%2F%22%2C%20%3FuniprotId%29%29%20AS%20%3FuniprotIri%29%0A%20%20SERVICE%20%3Chttps%3A%2F%2Fsparql.uniprot.org%2Fsparql%3E%20%7B%0A%20%20%20%20%3FuniprotIri%20up%3ArecommendedName%2Fup%3AfullName%20%3FfullName%20.%0A%20%20%7D%0A%20%20SERVICE%20wikibase%3Alabel%20%7B%20bd%3AserviceParam%20wikibase%3Alanguage%20%22en%22.%20%7D%0A%7D%0A)<!-- /RUN --> · solution: [`queries/federated/01-wikidata-to-uniprot-scd-proteins.rq`](queries/federated/01-wikidata-to-uniprot-scd-proteins.rq)
- **Try next.** Think: which part of the data came from which endpoint?

### Exercise 14 · Federated: UniProt asks Rhea (Harder)

- **Goal.** Take the malaria parasite enzyme DRTS (P13922) and fetch the reaction equations from Rhea.
- **Hints.** UniProt links proteins to Rhea reactions. Rhea holds the chemical equations. The `SERVICE` block runs on the Rhea endpoint.
- **Expected result.** 2 rows with long equations such as `dUMP + (6R)-5,10-methylene-...`.
- **Run.** <!-- RUN federated/02-uniprot-to-rhea-malaria-enzyme -->[▶ Run](https://sparql.uniprot.org/sparql/?query=PREFIX%20up%3A%20%20%20%3Chttp%3A%2F%2Fpurl.uniprot.org%2Fcore%2F%3E%0APREFIX%20rhea%3A%20%3Chttp%3A%2F%2Frdf.rhea-db.org%2F%3E%0ASELECT%20%3Fprotein%20%3Freaction%20%3Fequation%20WHERE%20%7B%0A%20%20BIND%28%3Chttp%3A%2F%2Fpurl.uniprot.org%2Funiprot%2FP13922%3E%20AS%20%3Fprotein%29%0A%20%20%3Fprotein%20up%3Aannotation%20%3Fann%20.%0A%20%20%3Fann%20up%3AcatalyticActivity%2Fup%3AcatalyzedReaction%20%3Freaction%20.%0A%20%20SERVICE%20%3Chttps%3A%2F%2Fsparql.rhea-db.org%2Fsparql%3E%20%7B%0A%20%20%20%20%3Freaction%20rhea%3Aequation%20%3Fequation%20.%0A%20%20%7D%0A%7D%0A)<!-- /RUN --> · solution: [`queries/federated/02-uniprot-to-rhea-malaria-enzyme.rq`](queries/federated/02-uniprot-to-rhea-malaria-enzyme.rq)
- **Try next.** Replace `P13922` with another enzyme from the *Plasmodium falciparum* 3D7 proteome.

### Exercise 15 · ORKG: papers on malaria (Easy)

- **Goal.** Find research papers in the Open Research Knowledge Graph whose title contains "malaria".
- **Hints.** ORKG stores papers as RDF resources of class `orkgc:Paper`. This is a text match, so some results will be loosely related. `ORDER BY ?title` keeps the list stable: without it, `LIMIT 10` returns any 10 matches, which change as papers are added.
- **Expected result.** 10 rows with a paper IRI and a title, sorted by title. The first title starts with a space, so it sorts before "A…": a small data-quality problem.
- **Run.** <!-- RUN orkg/01-malaria-papers -->[▶ Run](https://orkg.org/triplestore/sparql?query=PREFIX%20orkgc%3A%20%3Chttp%3A%2F%2Forkg.org%2Forkg%2Fclass%2F%3E%0APREFIX%20rdfs%3A%20%20%3Chttp%3A%2F%2Fwww.w3.org%2F2000%2F01%2Frdf-schema%23%3E%0ASELECT%20%3Fpaper%20%3Ftitle%20WHERE%20%7B%0A%20%20%3Fpaper%20a%20orkgc%3APaper%20%3B%0A%20%20%20%20%20%20%20%20%20rdfs%3Alabel%20%3Ftitle%20.%0A%20%20FILTER%28CONTAINS%28LCASE%28%3Ftitle%29%2C%20%22malaria%22%29%29%0A%7D%0AORDER%20BY%20%3Ftitle%0ALIMIT%2010%0A&format=text%2Fhtml)<!-- /RUN --> · solution: [`queries/orkg/01-malaria-papers.rq`](queries/orkg/01-malaria-papers.rq)
- **Try next.** Try "sickle" or "tuberculosis". Open a paper IRI in the browser to see its page.

## 4. Run everything from Python (optional)

```bash
pip install requests
python run_queries.py            # all queries
python run_queries.py wikidata   # one folder
python make_run_links.py --check # rebuild the Run links and test them
```

`run_queries.py` reads the `# endpoint:` line in each file, sends the query, prints the first rows and writes `results/<folder>-<name>.csv`.

## 5. Things to notice

1. **Gaps are normal.** Wikidata has an ICD-11 code for some diseases, an ICD-10 code for others, and a SNOMED CT ID for few. A crosswalk is only as good as its sources.
2. **Shared identifiers join graphs.** The MeSH ID `D016778` appears in both Wikidata and MeSH. The UniProt ID in Wikidata lets one query reach UniProt.
3. **Open endpoints are for exploration.** For daily clinical work you would use a terminology server (see [`../02-why-it-matters-ehealth.md`](../02-why-it-matters-ehealth.md)).
