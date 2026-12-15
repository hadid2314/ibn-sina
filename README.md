# Ibn Sina

An interactive pathophysiology textbook. Each chapter shows disease in four dimensions: the three of anatomy, plus time.
The renal chapter at `/renal` ("Why does creatinine rise?") is stage one of the brief in `docs/brief.md`; see
`docs/renal-stage-one.md` for what it does, what was checked and what is still open. The heart failure sample chapter at `/` ties a beating 3D ventricle, a Frank–Starling graph, the CO equation and a
disease pathway to one time slider.

## Run it

```bash
npm install
cp .env.example .env.local   # add Supabase keys when you have them
npm run dev                  # http://localhost:3000
```

## Tech stack

| Tool | Package | Used for | Where |
|---|---|---|---|
| Three.js | `three` | 3D anatomy | `src/components/Heart3D.tsx` |
| React Three Fiber | `@react-three/fiber`, `@react-three/drei` | 3D scenes as React components, orbit controls | `src/components/Heart3D.tsx` |
| React Flow | `@xyflow/react` | Disease pathways | `src/components/Pathway.tsx` |
| D3.js | `d3` | Physiological graphs | `src/components/FrankStarling.tsx` |
| Motion | `motion` | Interface animation | `src/components/ChapterFigures.tsx` |
| KaTeX | `katex` | Equations | `src/components/Equation.tsx` |
| Supabase | `@supabase/supabase-js`, `@supabase/ssr` | Sign-in and database | `src/lib/supabase/` |
| Next.js | `next` | App framework (App Router, TypeScript, Tailwind) | `src/app/` |
| Zotero | `@citation-js/core` + CSL/BibTeX plugins | References | `src/lib/citations.ts`, `src/data/references.json` |

## Tests

```bash
npx playwright install chromium   # once
npm run test:e2e                  # Playwright browser tests + axe-core accessibility checks
# If a Chromium is already installed elsewhere: PW_CHROMIUM_PATH=/path/to/chrome npm run test:e2e
npm run check:refs                # structural checks on content/evidence.json
npm run check:refs:fixture        # must FAIL: proves the checker catches a missing reference and a superseded source
```

The browser tests run on a desktop and a phone viewport. They check that every figure loads without console errors,
that the time slider moves all figures to the same stage (by mouse and keyboard), that reduced motion works, and that
axe-core finds no WCAG 2.2 A/AA violations on the chapter and on the prototype pages. axe-core catches only part of
what a manual accessibility review would. CI runs all of this on every pull request.

The evidence checker is structural only: it can confirm a claim has a source and a locator, not that the source
supports the claim.

## Claude Code skills

`.claude/skills/` holds the skills every Claude Code session in this repo can use. See `.claude/skills/THIRD_PARTY.md`
for sources, commits and licences.

| Skill | What it's for |
|---|---|
| `/impeccable` | Design critique, typography, layout and motion polish |
| `/frontend-design` | Distinctive, original UI |
| `/citation-management` | Look up and verify references (PubMed, Crossref, OpenAlex) and tidy BibTeX |
| `/atlas-motion` | Review and build teaching animation |
| `/nice-check` | Check UK clinical statements against current NICE guidance |
| `/pathophys-check` | Audit causal steps and diagrams against sources |
| `/backrefs` | Trace every use of a source and find missing references |

Project rules for Claude live in `CLAUDE.md`. The full editorial and design brief is `docs/brief.md`.

## The original prototype

`prototype/` keeps the static renal plate, prospectus and kit pages from the Ibn Sina kit. Next.js does not serve
them. Preview locally only:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory prototype
```

## Zotero

Zotero is a desktop app, so there is nothing to install from npm. The site reads a CSL JSON export of your library:

1. Install the [Better BibTeX](https://retorque.re/zotero-better-bibtex/) plugin in Zotero.
2. Right-click the collection for this book, choose **Export Collection**, pick **Better CSL JSON**, and tick **Keep updated**.
3. Save it as `src/data/references.json` in this repo.

Zotero then rewrites the file whenever you add or edit a reference. Cite by citation key in a page:

```tsx
const refs = bibliography(["patterson1914", "mcdonagh2021"]); // Vancouver style by default
```

A key that is missing from the export fails the build with a message naming it, so broken citations never ship.

## Supabase

`src/lib/supabase/client.ts` is for Client Components, `src/lib/supabase/server.ts` for Server Components and actions.
Add your project URL and anon key to `.env.local`. Nothing uses the database yet; reading progress and notes are the
natural first tables.

## The teaching model

`src/lib/model.ts` holds the numbers behind the heart failure chapter. They are illustrative values in textbook ranges,
not fitted to patient data.
