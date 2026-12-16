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
