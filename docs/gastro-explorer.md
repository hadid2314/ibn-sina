# Gastroenterology explorer

Built 2026-12-15 after the editor asked to restructure the site as a browsable explorer (structure inspired by biomedexplorer.org/medicines; design, icons, copy and code are original), starting with gastroenterology conditions and presentations, scoped to the UKMLA content map.

## What exists
- `/gastro`: 43 conditions (GMC MLA content map, Appendix A, "Gastrointestinal tract" and "Liver pancreas biliary system", wording kept) and 21 presentations (Domain 5 does not map presentations to systems, so the GI selection is ours). Search with synonyms, filter by kind, region and study pages, RAG badges, "Up next".
- Four full study pages: acute pancreatitis, gastrointestinal bleeding (upper GI only so far), coeliac disease, jaundice. Every other entry is an honest outline.
- Each study page: Beginner, Student and Advanced levels (with "Go deeper" in place), and nine sections: Overview (blind vignette first), Mechanism (Calgary-style causal map revealed one link at a time with prediction prompts), Mind map, Presentation (each finding has Why? back to the mechanism), Investigations (initial, confirmatory, definitive), Management (immediate, first-line, definitive, escalation), Reasoning (the editor's eight steps plus a one-detail change), Practice (Q1 to Q5 with C/U/G confidence, corrective feedback and error types), Sources.
- `/progress`: RAG (Green 4 to 5, Amber 3 to 3.5, Red 0 to 2.5), provisional Green until a delayed review, safety flags, review on days 1/3/7/14/28 (confidently wrong answers come back the next day), export and two-step clear. Stored only in localStorage.

## Sources read on 2026-12-15 (through the editor's own browser; NICE and GMC block the cloud container)
- NICE NG104 Pancreatitis, recommendations chapter (published 2018-09-05, updated 2020-12-16).
- NICE CG141 Acute upper GI bleeding in over 16s, recommendations chapter (published 2012-06-13, updated 2016-08-25).
- NICE NG20 Coeliac disease, recommendations chapter (published 2015-09-02).
- NICE NG12 Suspected cancer, section 1.2 (updated 2026-04-15).
- GMC MLA content map: Appendix A and Domain 5.

## Unresolved
- Mechanism claims (GI-PAN-012, GI-PAN-015, GI-BLD-014, GI-COE-012, GI-JAU-005) rely on standard teaching: textbook verification pending.
- Not yet read: NICE CG174 (IV fluids, delegated to by NG104 1.2.4); revised Atlanta classification (Banks 2013); any source for cholecystectomy and ERCP timing, Helicobacter pylori eradication after ulcer bleeding, or Blatchford components.
- Lower GI bleeding is not written.
- No clinical review of anything. Claim records keep `review: "unreviewed"`.
- GI claims live in the topic files, not yet in `content/evidence.json`; `check_refs.py` only scans REN- identifiers.
- Condition pages show the diagnosis in the title, so the overview vignette is only partly blind. A "blind review" mode from Up next is a candidate next task.

## Next testable task
Write the next study page (suggested: variceal disease or chronic liver disease, which link to the GI bleeding page), then move GI claims into `content/evidence.json` and extend `check_refs.py` to GI- identifiers.
