---
name: atlas-motion
description: Review and implement purposeful renal teaching motion
---
Input: $ARGUMENTS. Default to the renal chapter at /renal (content in src/content/renal/lesson.ts, plate in src/components/renal/RenalPlate.tsx, evidence in content/evidence.json).
Return a state table, changed files, browser checks and remaining visual risks. Never issue clinical sign-off.
ANIMATION AS A TEACHING INSTRUMENT

Build the first illustration as an editable, layered SVG with named groups. Use a clear renal corpuscle schematic showing the afferent arteriole, glomerular capillary loops, efferent arteriole, Bowman’s capsule, urinary space and continuation towards the proximal tubule. Maintain anatomical continuity. Avoid random knots of tubing. A clinician or medical illustrator must check the drawing before public release.

Separate the anatomy from moving blood markers, water and small-solute markers, pressure arrows, highlighted regions, labels and interaction targets. Use smooth continuous paths. Red cell markers remain within the vascular compartment in the healthy model. Small teal markers can cross the barrier into the urinary space and continue towards the tubular outlet. Show that only part of the plasma is filtered. Avoid drawing a continuous red stream into the urine. Label the symbols and explain the visual simplification.

Make the animation tell a sequence. Begin in a stable normal state. Highlight the part about to change. Present one question. When the learner proceeds, make the local change visible, then follow its consequences. Maintain stable orientation throughout. Avoid frequent camera moves, morphing anatomy and motion that serves no explanatory purpose. Let the viewer pause for as long as needed.

In the fluid-loss pathway, explain that autoregulation can preserve filtration initially. Show an explicitly severe scenario in which compensation is insufficient. Reduce the visual indication of effective filtration drive. Show fewer filtrate markers crossing per unit of illustrative time. Do not imply that every minor reduction in intake causes an immediate fall in filtration. Avoid linking animation speed to a numerical GFR without a defensible model.

In the obstruction pathway, locate the blockage downstream. Make clear when a schematic symbol represents a distant obstruction outside the current field. Highlight rising upstream pressure using opposing arrows and a label. Preserve forward blood flow in the early illustrative state. Do not show creatinine being forced backwards from urine into blood. Explain why bilateral obstruction or obstruction affecting a solitary functioning kidney matters when teaching a rise in serum creatinine. A normal contralateral kidney changes the reasoning.

Create a final comparison view. Let the learner move between healthy, reduced perfusion and obstruction while keeping the organ aligned. A short caption should state which force changed and what the two abnormal states have in common. Use illustrative traces only when labelled qualitative. Do not invent patient values or imply that the number of moving marks is measured clinical data.

Provide play, pause, restart, slow motion, next step and reset. Honour prefers-reduced-motion by displaying a static labelled state on first load with optional manual playback. Ensure pause freezes every educational movement. If an animation is restarted, clean up old listeners and timelines. Pause work when off screen. Avoid expensive per-frame layout updates. Use native SVG motion, the Web Animations API or a carefully chosen animation library. Reserve 3D for a real spatial problem. Never add a large rendering engine solely to move a few arrows.

08   THE FIRST COMPLETE CHAPTER

Build a fictional case of an adult who has lost fluid during illness. Record a baseline observation, then introduce an apparent discrepancy between renal filtration and the timing of a blood result. Allow a learner to answer in their own words before proceeding. The full lesson must be usable without an AI key. Offer a model explanation and a structured self-check when semantic assessment is unavailable.

Start with the origin of creatinine in muscle creatine metabolism. Explain ongoing production, circulation, glomerular filtration and a contribution from tubular secretion. Separate the amount produced per unit time from the concentration measured in a sample. Explain why a decrease in excretion can allow accumulation even without increased production. Show what changes immediately and what takes time.

Use a simple mass-balance demonstration. Let the learner vary input and removal qualitatively. Explain why the amount in a compartment increases when input exceeds removal. If you implement arithmetic, display the units and the time step, account for concentration and volume, prevent negative amounts and state the assumptions. A kidney is more complex than a bucket. Explain how a higher plasma concentration can alter the filtered load and why a new steady state may develop. Never use this teaching model as a clinical calculator.

Now branch to obstruction. Reuse the same downstream explanation. Ask which pressure changed first and why the final blood result can be similar. Introduce the distinction between a filtration marker, urinary albumin loss and anatomical dilation. Explain what a urine albumin-to-creatinine ratio measures, what hydronephrosis describes and why these terms cannot be substituted for each other. Verify each new clinical statement against the appropriate sources before displaying it.

Conclude with three questions, shown one at a time. Ask the learner to identify the altered pressure, predict the order of events and interpret a raised creatinine without assuming a cause. Each wrong option must correspond to a plausible misconception. State exactly which link failed. Offer a retry and a short explanation. A learner who selects the right answer for the wrong reason should be encouraged to explain the mechanism independently. Finish with a different case requiring transfer.
