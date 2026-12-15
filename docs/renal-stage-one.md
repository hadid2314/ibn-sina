# Renal chapter, stage one: delivery record

Route: `/renal`. Status: teaching draft. Not clinically reviewed. Not published.

## Run it

```bash
npm ci
npm run dev                 # http://localhost:3000/renal
npm run lint
npm run build
npm run check:refs          # structural evidence checks; exits 0
npm run check:refs:fixture  # must exit 1 (missing source, superseded source)
npm run test:e2e            # Playwright + axe-core, desktop and Pixel 7
```

`python3 tools/evidence/check_refs.py content/evidence.json --json report.json` also writes a machine-readable report.

## What is implemented

- **First screen.** Masthead with Atlas, Practice, Discovery, Sources. The question "Why does creatinine rise?", one observation from a fictional case and "Follow the mechanism", opposite Plate I with figure number, key observation and motion controls. About 45/55 split on desktop; question, plate, explanation and action in that order on phones.
- **Plate I.** Layered SVG renal corpuscle (`src/components/renal/RenalPlate.tsx`) with named layers: anatomy, blood markers, filtrate markers, pressure, highlight, labels. Anatomy never moves between states.
- **Sequence.** Five steps: healthy filter, disturbance (fluid loss or obstruction), filtration falls, creatinine accumulates, comparison. In the disturbance step the changing region is ringed and the learner writes a prediction before the change is shown.
- **Controls.** Play, pause, slow motion, restart, next step and reset to healthy. Reduced motion starts paused with a static labelled plate. Pause freezes every marker. Motion stops off screen and on unmount.
- **Three levels.** Beginner, Medical student, Professional. Changing level keeps step, branch, playback and the open Why pane (tested). Level and place are stored on this device with a clear-all button.
- **Why? pane.** One in-flow pane showing previous event, link, consequence, conditions, exception and link type. It has a prerequisite detour with a way back, and a bookmark that appears in the notebook.
- **Evidence markers.** Numbered markers open the claim, source, locator, what the source supports, the assessment, the date opened, and "Clinical review: pending". The source index lists every claim and place that depends on each source, and the open editorial tasks.
- **Fictional case** (Alex) with free-text answer, model answer and self-check, plus the NICE NG148 1.3.1 creatinine criterion labelled as a selection, linked in full.
- **Mass balance.** One-compartment model with units, a 0.25 h time step, a non-negative amount, a steady state and a time constant. Assumptions are listed and it is labelled "not a clinical calculator".
- **Three findings that are easy to confuse.** Creatinine, urine ACR and hydronephrosis.
- **Practice.** Three questions shown one at a time. Every wrong option is a named misconception, with a retry and an "explain in your own words" prompt. A fictional transfer case (Ruth) follows.
- **Discovery** labels what is established, what one group proposes and what is the learner's open question. The notebook (prediction, evidence, revised explanation, open question) can be downloaded and printed. Nothing leaves the device.
- **Print.** A print stylesheet with static Plate I frames (a, b, c) and every step's text at the reader's level. Controls are hidden.

## Plate state table

| Step | Plate | Changed force | Blood markers | Filtrate markers | Extra layers |
|---|---|---|---|---|---|
| 1 Healthy filter | healthy | none | 24 | 9 | none |
| 2 Disturbance, before reveal | healthy | none yet | 24 | 9 | gold ring on afferent arteriole or tubule outlet |
| 2 Fluid loss (severe) | loss | capillary pressure lower | 14 | 3 | shorter push arrows, "Less pressure arriving" |
| 2 Obstruction (early) | obstruction | Bowman's space pressure higher | 24 | 3, stopping at the urinary pole | back-pressure arrows, distant blockage symbol "beyond this view" |
| 3 to 4 | same as chosen branch | as above | as above | as above | as above |
| 5 Comparison | learner picks any of the three | caption names the force | as above | as above | as above |

Marker speed is the same in every state, so it does not stand for GFR.

## Checks performed (15 December 2026)

- `npm run lint`, `npm run build`: pass.
- `npm run check:refs`: pass, with 23 editorial tasks listed. `npm run check:refs:fixture`: fails as intended.
- `npm run test:e2e`: 55 passed, 1 skipped (the heart chapter's desktop-only keyboard test on mobile). Renal tests cover: no console errors; predict before reveal; level change mid-obstruction keeps step, branch, paused state and Why pane; pause freezes markers; healthy then fluid loss leaves no obstruction layer, repeated three times with stable marker counts; comparison keeps the organ aligned; Why detour and return; evidence note and reverse index; wrong answer, retry, transfer and repeat; mass balance responds and labels itself; persistence and clearing; axe-core on three states; no sideways scrolling at 320, 375, 390, 768, 1024 and 1440 px; reduced motion; mass-balance arithmetic.
- Screens inspected by screenshot at 1440 and 375/390 px.
- `impeccable detect` on the changed UI files: no findings.

## References actually opened

| Source | Opened | What was read |
|---|---|---|
| NICE NG148, Recommendations page | 2026-12-15 | Recommendation 1.3.1 (tagged [2013]) and its criteria. The overview page shows last reviewed 16 October 2024. |
| NICE NG203, Recommendations page | 2026-12-15 | 1.1.11 to 1.1.15 and Table 1 ACR categories |
| StatPearls, Physiology, Glomerular Filtration Rate (NBK500032) | 2026-12-15 | Introduction, Issues of Concern |
| StatPearls, Creatinine Clearance (NBK544228) | 2026-12-15 | GFR Approximation Using Creatinine Clearance |
| Molitoris 2022, Low-Flow AKI, CJASN (PMC9269622) | 2026-12-15 | Prerenal AKI, Obstructive Uropathy and AKI, Figures 3 and 6 legends |
| Maciel et al. 2022, Front Med (PMC9360530) | 2026-12-15 | Introduction, Improving the interpretation of serum creatinine…, Discussion |
| StatPearls, Hydronephrosis and Hydroureter (NBK563217) | 2026-12-15 | **Not read**: the page returned a browser check |

Pages were read through an automated fetch that summarises them, not by a person. Each "supported" assessment in `content/evidence.json` means the summary matched the claim. A person still needs to read each locator.

## Unresolved editorial claims

- **REN-OBS-002** (a creatinine rise from obstruction needs both kidneys or a solitary kidney) has no readable source yet. Molitoris mentions bilateral or solitary-kidney obstruction only for post-obstructive diuresis.
- **REN-HYD-001** (hydronephrosis definition) has no readable source yet.
- **REN-CR-001**: the cited chapter supports muscle origin and dependence on muscle mass, but not "fairly constant" production.
- **REN-ACR-001**: NG203 supports how ACR is used and its categories. It does not define the measurement in words.
- **Textbook verification pending** for every mechanism claim. No licensed textbook has been inspected.
- No human clinical review has happened. Reviewer fields are empty by design.
- Plate I must be checked by a clinician or medical illustrator before any public release.
- The autoregulation threshold (about 70 mm Hg) is quoted from one review and labelled as approximate.

## Proposed, not implemented

- Search by finding, disease or mechanism. Not useful with one chapter.
- A design specimen page and a scheduled NICE change monitor.
- Tutor. The lesson works fully without an AI key.
- Moving `/renal` to `/` once PR 1's heart chapter has a new home.

## User testing: outstanding

No participants have been recruited, so there is no feedback to report. Use this script:

1. Beginner: "Without reading the caption, tell me what this picture shows and what moves where."
2. Medical student: "In your own words, explain how fluid loss and obstruction each lower filtration, and why the creatinine rise is late."
3. Clinician: "What is the most misleading simplification on this page?"
4. Everyone: "Change level halfway through. Did you lose your place?"

Record answers verbatim, with the date and the person's role (no names).

## External dependencies

These are new to this chapter. The rest is from PR 1.

- Source Serif 4 and IBM Plex Sans via `next/font/google`, both SIL Open Font License 1.1. They are self-hosted at build time.
- No new npm packages.
