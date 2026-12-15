# The Ibn Sina Method: An Atlas of Pathophysiology

Private prototype of an interactive pathophysiology atlas and future illustrated textbook, by a final-year UK medical student (the founding editor). The full brief is `docs/brief.md`; read the sections relevant to a task before starting it.

## Layout
- `src/` Next.js app (App Router, TypeScript). Sample heart failure chapter at `/`.
- `prototype/` the original static renal plate, prospectus and kit pages. Not served by Next. Preview with `python3 -m http.server 8000 --bind 127.0.0.1 --directory prototype`.
- `content/evidence.json` claims, sources and where each claim is used. `tools/evidence/check_refs.py` checks it.
- `src/data/references.json` Zotero (Better BibTeX CSL JSON) export for formatted bibliographies.
- `tests/e2e/` Playwright + axe-core. `tests/fixtures/` test-only data, never production content.

## Commands
- `npm run dev`, `npm run build`, `npm run lint`
- `npm run test:e2e` browser and accessibility tests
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
