---
name: stage-plates
description: Draw a stage-by-stage medical illustration (layered SVG "stage plate") for a condition's mechanism in the explorer, one frame per mechanism step. Use for "illustrate the stages of X", "make the pictures for X's mechanism", or /stage-plates <slug>.
---

# /stage-plates <topic-slug>

Turns the mechanism of a gastro explorer topic (`src/content/gastro/topics/<slug>.ts`) into one fixed, layered SVG drawing whose overlays switch on stage by stage. The working example is acute pancreatitis:

- Drawing: `src/components/plates/PancreatitisArt.tsx`
- Stage data: `src/content/gastro/plates/acute-pancreatitis.ts` (one `PlateStage` per mechanism node, plus `healthy`, `key`, `simplifications`)
- Registry: `src/content/gastro/plates/index.ts`
- Viewer: `src/components/plates/StagePlate.tsx`, route `/gastro/<slug>/stages`, styles `src/app/plates.css`
- Tests: `tests/e2e/plates.spec.ts`

## Inputs
- A topic slug with a full study page (its `mechanism` array). If the topic has no mechanism, stop and say so.
- Optional: which scales to draw. Default to three panels: A organ, B cell or tissue, C body or circulation. Use fewer if the mechanism never leaves one scale.

## Steps
1. Read the topic's mechanism nodes, their `why` text at every level, `uncertain` flags and claims. The plate illustrates those words; it must not add claims they do not make. If the drawing needs a fact the text lacks, add it to the text with a claim record first, or leave it out.
2. Plan a stage table before drawing: node id, panels in focus, overlay layers on, the one thing that is new. Each stage should change one thing a learner could point to. Keep anatomy identical in every stage.
3. Draw the anatomy once, in a 1200 by 760 viewBox, as named groups (`data-layer`). Anatomy, labels and overlays are separate groups. Use continuous anatomical paths (ducts join where they really join; blood markers stay in vessels unless the stage is about leaving them). Use the shared classes in `plates.css` so the symbol language is consistent across conditions: rose arrow = pressure or movement caused by disease, dashed = uncertain or debated, blue = compensation, crimson = failure.
4. Labels: at least 22 units for names and callouts in the 1200-wide canvas, plain words first with the medical term after, 24 characters or fewer per line in side columns. Check that callouts never overlap (one slot per region; stages that show two overlays in one panel must use different slots).
5. Write `changed` for each stage in plain British English: what the picture now shows. It doubles as the frame's text alternative and print caption.
6. Add `key` entries for every mark and `simplifications` (scale, illustrative counts, anatomical variants, "unreviewed draft").
7. Register the plate and run `validatePlate` (built into the route): every mechanism node needs exactly one stage.
8. 3D patient: give each stage a `patient` look (pose, face, skin, breath, pulse, props, plain-word tags) and an `organs` list, and add the condition's `patientOrgans` (schematic paths in body coordinates; see `docs/stage-plates.md`). Organs only appear in the stages that name them; mark lesions such as a stone with `onlyWhenFocused`.
9. Verify in a browser: screenshot every stage at 1440 and 375 px wide, check the cropped phone view, the "All stages" storyboard and a printed PDF (`page.pdf`). Fix overlaps you see. Add or extend Playwright tests.

## Output
- Changed files, the stage table, screenshots of each stage, and a list of drawing choices a clinician or medical illustrator should check (anatomical simplifications, anything drawn for a debated link).

## Failure conditions
- Topic or mechanism missing: report blocked.
- A stage would need a mechanism the text does not state, or sources disagree: draw nothing for it, report it as an editorial task.
- Never present the plate as clinically reviewed. No skill grants sign-off. Image-generation services are not used here: they cost money and invent anatomy; ask the editor before using any.
