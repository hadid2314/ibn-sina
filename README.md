# Ibn Sina

An interactive pathophysiology textbook. Each chapter shows disease in four dimensions: the three of anatomy, plus time.
The first sample chapter, heart failure, ties a beating 3D ventricle, a Frank–Starling graph, the CO equation and a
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
