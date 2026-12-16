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

## Changes from live review (2026-12-16)
- Levels now differ in structure, not just wording. Beginner: the mechanism is a vertical chain in plain words, no claim codes, four reasoning steps first. Student: the map is built step by step, and reasoning answers are hidden until you press Show answer. Advanced: the whole map opens at once, with a table of every link, its kind and its claim, notes on where the model breaks down, and all reasoning answers open.
- Why? opens in place under the finding (the path from the trigger plus the explanation). "See this step on the full map" opens Mechanism with a Back button that returns to the same finding.
- The mechanism map is more compact, with the explanation beside it instead of over it. "Print map and key" prints the whole map and key on one landscape page, then every step written out.
- The confidence scale uses three distinct cards (Confident, Unsure, Guessed), each with what it means.
- The word UKMLA no longer appears on the site; topic pages say "Curriculum name".
- Fixed the Next.js dev warning about `params` on `/gastro/[slug]` (`export const instant = false`).

## Round 2 changes (2026-12-16)
- Vignettes and question stems no longer start with "Fictional case." Cases are still invented; the footer says "Patient cases are made up for teaching and do not describe real people." `validateTopic` now guards against identifiers (NHS number, date of birth) instead.
- Levels change wording everywhere. Each topic has `levels/<slug>.ts` with a `LevelOverlay` keyed by the Student wording, giving Beginner and Advanced versions of map labels, explanations, mind map items, findings, tests, management and key points. `LevelProvider` / `useLv()` apply it. The validator fails if an overlay key no longer matches on-page text.
- The mechanism map fits the screen (CSS scale, "Actual size" toggle); wires are measured with the scale factor.
- New "Ibn Sina enquiry" tab: questions labelled established, emerging, debated or unknown, a note box saved in this browser, a "Compare with our explanation" reveal, what would discriminate between explanations, and a discovery note. Questions are not attributed to the historical Ibn Sina. All of it is an unreviewed teaching draft.
- `suppressHydrationWarning` on `<html>`/`<body>` for browser-extension attribute mismatches (the dev "1 issue" badge).

## Round 3 changes (2026-12-16)
- Presentation findings link to presentation pages (`Finding.presents`). A presentation page lists "Conditions that can cause this", built by `causesOf()` from study-page findings plus catalogue `related` links. `validateTopic` checks every link points at a presentation.
- The Ibn Sina enquiry has five stages: puzzles; your own questions (starters, prompts generated from the mechanism map, optional AI partner); how to find out (route, what to record, what would prove you wrong); an anonymous patient diary; patterns and a next step. Stored in the browser under `ibnsina.enquiry.v1`. `identifierWarnings()` blocks saving diary text that looks like a name with title, NHS or record number, date of birth, full date, bed number or postcode. It is a guard, not a guarantee.
- AI partner: `src/app/api/enquiry/route.ts`, using `@anthropic-ai/sdk` with structured output. Off unless the server has `ANTHROPIC_API_KEY` (model from `ENQUIRY_MODEL`, default `claude-opus-5-5`). Sends only the topic name, level and the learner's own questions, never the diary. Enabling it means paid API use: ask the editor first.
- Look: centred layout, frosted glass surfaces over soft coloured light, glossy bubble icons, cards that tilt toward the pointer (`DepthField`, off for touch and reduced motion), a bubble cluster in the hero (`BubbleStage`), and a slot on each study page's Overview for the coming 3D patient model.

## Round 4 changes (2026-12-16)

- "Ibn Sina enquiry" is now **Curiosity**: the second tab on every topic, and a page of its own at `/curiosity` in the top bar.
- `/curiosity` holds a global **patient log** (`ibnsina.log.v1`, browser only). Each entry is tagged with catalogue conditions, presentations and the learner's own tags. Patterns show the most frequent tags and the tags that occur together (pairs seen two or more times). Saving is blocked when text looks like a patient identifier. The topic Curiosity tab reads and writes the same log, filtered to that topic.
- "How he learned: eight habits" (`src/content/curiosity/habits.ts`) was checked against Arberry's translation of the autobiography. Corrections are listed in the file header. Quotations are paraphrased until checked word for word against Gohlman 1974 (editorial task).
- Tabs wrap instead of scrolling sideways; the level and tab bar is solid. Past the Overview the topic heading shrinks.
- Beginner mechanism is a grid of numbered step cards with the explanation in a side pane on wide screens.
- Mind map: one colour per branch, chips at Beginner (max 4 per branch) and Student, lists at Advanced plus "Where the model breaks".
- Print: the mind map prints on one landscape page with a title strip per level; the mechanism prints every step (not only the ones revealed) plus "What each step means", and at Advanced the link table with claim IDs.
- Findings are no longer underlined; small presentation chips link to the presentation pages.
- On phones the first item of the Overview aside (the patient) comes before the vignette.

## All systems (2026-12-16)

- `/systems` lists the 24 body systems of Appendix A of the MLA content map (September 2026 update) with search across everything; `/systems/<system>` lists its conditions, then presentations; `/topics/<slug>` is an outline page for every entry without a gastro page. Gastro entries link to `/gastro/<slug>` and `/topics/<gastro slug>` redirects there.
- Data: `src/content/mla/contentMap.ts`, generated by `tools/mla/gen.py` (see `tools/mla/README.md`). Presentations by system are our grouping, shown as such.
- The September 2026 update did not change the gastro lists.
- The header's "Gastroenterology" link became "Systems"; the gastro explorer sits under it.
