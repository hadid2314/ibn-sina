# Stage plates

A stage plate is one fixed, layered SVG drawing for a condition, with overlays that switch on one mechanism step at a time. First example: acute pancreatitis at `/gastro/acute-pancreatitis/stages` (figure GI-PAN-P, frames .0 healthy to .13).

## Why vector plates, not AI image generation
Chosen by the editor on 2026-12-16 after comparing:

| Option | Cost | Accuracy risk | Fit |
|---|---|---|---|
| Claude-drawn layered SVG (chosen) | Free | Schematic; labels and anatomy exact and checkable | Same drawing every step, prints, editable, testable |
| Servier Medical Art (smart.servier.com) | Free, CC BY 4.0 with credit | Professional drawings; style differs, few disease stages | Possible later for organ detail |
| BioRender | Paid plan needed to publish on a website or book | Accurate icons | Licence limits; not code-driven |
| Image models (Gemini image via K-Dense "scientific-schematics" skill, GPT Image, etc.) | Paid per image | Invented or fused anatomy, garbled labels, frames drift | Raster only; every frame needs full review |

Evidence for the image-model risk: Muhr et al., "Evaluating Text-to-Image Generated Photorealistic Images of Human Anatomy", Cureus 2024;16(11):e74193, https://pmc.ncbi.nlm.nih.gov/articles/PMC11663238/ (configuration errors such as fused or displaced parts were the commonest). BioRender licence terms: https://help.biorender.com/hc/en-gb/articles/17605388551197 (read 2026-12-16).

## How it works
- `src/content/gastro/plates/<slug>.ts` maps each mechanism node to panels in focus, overlay layers and a `changed` sentence (also the text alternative and print caption). `validatePlate` hides the plate if a node lacks a stage.
- Viewer: one-stage view (figure sticky beside the text on desktop; cropped to the panels in use on phones, with a "Show the whole figure" toggle), Healthy reset, Back/Next, Play (7 s per stage, stops off screen), level switch that keeps the stage, "All stages" storyboard and "Print with key".
- Reduced motion: no fade-in; nothing moves anyway.
- To add a condition: run the `/stage-plates <slug>` skill.

## Review status
Unreviewed draft drawing. A clinician or medical illustrator must check it before public use. Points to check: the common channel at the ampulla (anatomy varies); the lysosome-zymogen co-localisation drawn for a debated step; fat necrosis drawn round the body and tail only; organ pictograms are symbols, not anatomy.

## Animated patient and 3D organ view (added 2026-12-16)
Studied biomedexplorer.org (structure only): a React + Vite app using Framer Motion, SVG condition characters with mood variants per step, a three.js anatomy viewer loading gzipped mesh files (part IDs look like BodyParts3D, which is CC BY-SA), and pre-rendered MP4 lesson films. Its server handles sign-in, AI chat, feedback and analytics only.

Ours, all original and free:
- `src/components/plates/Patient.tsx`: cartoon patient whose pose, face, skin, breathing, pulse and props come from each stage's `patient` field. CSS motion only; "Pause motion" freezes it; off by default with reduced motion.
- `src/components/plates/Organs3D.tsx`: pancreas, duodenum, ducts, gallbladder, kidneys and spine built from primitives (react-three-fiber, already a dependency), loaded only when "3D organs" is opened. Each stage's `organs` field picks the glowing parts. Schematic, not anatomical data.
- Using BodyParts3D meshes would look more real, but its share-alike licence needs the editor's decision first.

## 3D patient (added 2026-12-16)
Studied theerasproject.com (behaviour only): a static three.js page that builds "vinyl toy" figures from small rounded cubes, lights them with a studio environment, sways them gently and turns them with the pointer. No server.

Ours, original and free:
- `src/lib/voxelPatient.ts` builds a figure from simple shapes (sphere head, oval torso, capsule limbs), keeps only the outer shell of cubes, and turns organ paths into small cubes (`tubeCells`).
- `src/components/patient3d/Patient3D.tsx` draws it with instanced rounded cubes, a glossy material, soft studio light and a contact shadow. Drag to turn. The pose (upright, leaning forward), face, skin, pulse, sweat and props (bowl, oxygen mask, drip) come from each stage's `patient` field. "See inside" makes the body see-through so the organs in that stage's `organs` list glow; it turns on by itself when a stage involves organs and the reader can override it.
- Falls back to the 2D cartoon (`Patient.tsx`) where WebGL is missing. Motion pauses with "Pause motion" and is off by default with reduced motion (rendering then runs on demand only).
- Reuse for another condition: add `patientOrgans` (organ id, label, colour, path points in body coordinates, radius, optional `onlyWhenFocused`) to the condition's plate, and give each stage a `patient` look and an `organs` list. No new drawing code is needed unless a new prop is.
- Organ positions are schematic. A clinician or medical illustrator should check them before public use.
- On study pages (`/gastro/<slug>`), `PatientViewer` shows the 3D patient in the Overview with its own Healthy/Back/Next buttons, and beside the map in the Mechanism tab (wide screens), where it follows the selected box through Mechanism's `onStep`. Topics without a plate keep the placeholder.
- 3D labels go through `TagLayer` (`Tag3D` inside `TagStage`), not drei's `Html` directly: drei's default target is the canvas wrapper React owns, which threw "removeChild" on unmount in production builds.
