# The Foundations of Pathophysiology

Site name since 2026-12-16 (formerly "The Ibn Sina Method"; the repo keeps the old name). The Curiosity page is now the Patient log (`/patient-log`; `/curiosity` redirects there) and no longer mentions Ibn Sina. The whole site uses a dark theme on screen (tokens in the "Calm (round 5)" blocks at the end of `explorer.css` and `landing.css`); drawings and 3D scenes keep their light paper, and print stays light.

Private prototype of an interactive pathophysiology atlas and future illustrated textbook, by a final-year UK medical student (the founding editor). The full brief is `docs/brief.md`; read the sections relevant to a task before starting it.

## Layout
- `src/` Next.js app (App Router, TypeScript). `/` is the dark landing page with sign-up and the About section (see `docs/accounts.md`). Navigation: Systems, Patient log, My progress, Account. Retired pages redirect in `next.config.ts`: `/atlas` and `/gastro` to Systems, `/renal` to the kidney system, `/heart-failure` to its outline, `/curiosity` to `/patient-log` (2026-12-16, at the editor's request; the renal and heart failure code is in git history). Accounts (Supabase) are optional: anonymous readers must always reach every chapter. `/join`, `/signin`, `/account`, `/auth/callback`. Gastro study pages at `/gastro/<slug>`; every other entry has an outline at `/topics/<slug>`. Progress at `/progress`. Signed-in readers' progress, patient log, notebook and level sync to Supabase table `user_store` (`supabase/migrations/`, `src/lib/sync.ts`, `src/components/auth/AccountSync.tsx`). The patient log reads obs, bloods, urine, findings, negatives and suggested tags from free text in the browser (`src/lib/logParse.ts`, vocabulary and typical ranges in `src/lib/logLexicon.ts`, unit tests `npm run test:unit`). Sticky bars slide away on scroll down (`src/components/site/ScrollDirection.tsx`).
- `src/content/gastro/` explorer content: `catalogue.ts` (every UKMLA content map entry, with icon and one-line hook), `types.ts` (data model), `topics/*.ts` (one full study page each, with its own sources and GI-* claim records) and `topics/index.ts` (registry plus `validateTopic`, which hides a page that fails structural checks). See `docs/gastro-explorer.md`.
- `src/components/explorer/` explorer UI: grid, topic view with levels and tabs, step-by-step causal map, mind map, five-question practice. `src/app/explorer.css` holds its design tokens. `src/lib/progress.ts` RAG scoring and review scheduling (browser storage only).
- `src/app/atlas.css` the codex shell (spine, folio, rubrics) and design tokens; `src/components/codex/Spine.tsx` the shared navigation; `src/content/atlas.ts` the chapter list that navigation is derived from.
- `src/content/renal/lesson.ts` renal chapter content, kept apart from rendering. Paragraphs list the claim IDs they rely on.
- `src/components/renal/` renal stage, Plate I (layered SVG), mass balance, practice, notebook and source index.
- `prototype/` the original static renal plate, prospectus and kit pages, kept for reference. Superseded by `/renal`. Not served by Next. Preview with `python3 -m http.server 8000 --bind 127.0.0.1 --directory prototype`.
- `content/evidence.json` (schema `ibn-sina-evidence/2`) separate records for sources, claims, evidence links and usages. `tools/evidence/check_refs.py` checks it and scans `src/` for claim IDs in both directions.
- `src/data/references.json` Zotero (Better BibTeX CSL JSON) export for formatted bibliographies.
- `tests/e2e/` Playwright + axe-core. `tests/fixtures/` test-only data, never production content.

## Commands
- `npm run dev`, `npm run build`, `npm run lint`
- `npm run test:e2e` browser and accessibility tests
- `npm run test:unit` patient log reader tests (node:test via tsx)
- `npm run check:refs` structural evidence checks; `npm run check:refs:fixture` must fail

## Editorial rules
- British English, UK clinical terminology, generic medicine names, SI units. Define abbreviations locally.
- Never attribute the six teaching principles, invented quotations or modern concepts to the historical Ibn Sina.
- Teaching cases are fictional and labelled fictional. No patient records.
- Never make a demonstration look clinically validated. Label illustrative numbers as illustrative.
- Never invent page numbers, locators, reviewers or approvals. Unknown metadata stays empty and becomes an editorial task.
- Do not commit or upload licensed textbooks. Keep private reference material outside the repo.
- Claude is never a named medical reviewer and no skill grants clinical sign-off.

## Design and motion
- Motion teaches: stable orientation, one change at a time, play/pause/step/reset, honour `prefers-reduced-motion`.
- Reserve 3D for a real spatial problem.
- Use the `impeccable` and `frontend-design` skills for UI work; don't layer competing design instructions over a finished screen.

## Ask first
Spending money, enabling paid services, sending private material to external services, replacing a deployment, or publishing publicly.
