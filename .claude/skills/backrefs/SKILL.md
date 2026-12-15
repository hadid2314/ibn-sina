---
name: backrefs
description: Check citation links and trace all uses of a medical source
---
Input: $ARGUMENTS. Default to the renal chapter at /renal (content in src/content/renal/lesson.ts, plate in src/components/renal/RenalPlate.tsx, evidence in content/evidence.json).
Run `npm run check:refs` (python3 tools/evidence/check_refs.py content/evidence.json). `npm run check:refs:fixture` must fail on tests/fixtures/evidence-broken.json. Inspect real usages too. Report omissions, stale content and impacted views. Never issue clinical sign-off.
FORWARD AND REVERSE REFERENCING

Implement two directions of navigation. A learner selecting the source marker beside a sentence should see the relevant source, location, short paraphrase of its support, limitations and date checked. An editor selecting a source should see every location that depends on it. For example, a change to the renal detection criteria should find the clinical sidebar, answer feedback, flashcards and corresponding print section. It should leave the underlying glomerular pressure illustration alone unless that illustration uses the changed criterion.

Maintain separate records for claims, sources, evidence links and usage locations. Source fields should include source ID, type, title, author or issuing body, edition or version, canonical URL or ISBN, publication date, last update, access date and rights status. Evidence links should include claim ID, source ID, locator, scope, supporting rationale, assessment and reviewer status. A usage record needs the lesson, level, component, anchor and output format. Keep dates in ISO format. Never fill unknown metadata with plausible guesses.

Generate the bibliography and reverse index from these records. Avoid manually maintaining independent lists that will drift apart. Provide a short human-readable report and a machine-readable export. Validate duplicate identifiers, dangling links, missing locators, unused sources, claims without evidence and clinical claims supported only by unrelated mechanism references. Mark a changed source as needing renewed review across its dependent content. Maintain a history of who approved a change and when. Leave those fields empty until there is a real approval.

Provide a small local test fixture containing a valid claim, an intentionally missing reference and a superseded source. Store test fixtures away from production material. Prove that the checker catches the failures. Separate a structurally valid record from a medically supported statement in both the interface and the tests. The software can check the presence of a page number. A reader must still check that the page supports the claim.
