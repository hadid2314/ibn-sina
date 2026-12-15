---
name: pathophys-check
description: Audit causal steps and illustrations against supplied textbook editions
---
Input: $ARGUMENTS. Default to the renal chapter at /renal (content in src/content/renal/lesson.ts, plate in src/components/renal/RenalPlate.tsx, evidence in content/evidence.json).
Return a table per arrow with locator, evidence, gaps and corrected wording. Without the actual edition mark textbook verification pending. Never issue clinical sign-off.
PATHOPHYSIOLOGY TEXTBOOK CHECKER

Create a second workflow for evaluating biological explanations. Begin with sources the editor is entitled to use. These might include a specified edition of Guyton and Hall Textbook of Medical Physiology, Boron and Boulpaep Medical Physiology, Robbins and Cotran Pathologic Basis of Disease or an appropriate specialist textbook. These titles are candidate references. Listing a book is not evidence that you have inspected it.

Ask for the specific edition or accessible excerpt only when genuinely needed. Search available project references before asking. For each source, record the verified title, edition, chapter, section, page or figure, publisher, publication year and stable identifier when available. Distinguish printed page numbers from PDF viewer positions. For reflowable electronic books, use a chapter, exact heading and stable location. Never invent page numbers. A bibliography entry or search result cannot establish what a paragraph says.

If a commercial textbook is unavailable, say “Textbook verification pending” and identify the unsupported claim. Use open sources as a separate line of evidence when available. For the renal chapter, possible starting points include https://www.ncbi.nlm.nih.gov/books/NBK500032/ for filtration physiology and https://pmc.ncbi.nlm.nih.gov/articles/PMC9269622/ for low-flow acute kidney injury. Read relevant sections, assess limitations and identify where the chapter goes beyond them. The source https://pmc.ncbi.nlm.nih.gov/articles/PMC9360530/ can be used to examine creatinine kinetics. Distinguish an author's proposed approach from accepted practice.

For every mechanism, run a causal audit. Identify the starting compartment, driving force, direction of movement, barrier, controlling process, time scale and downstream effect. Check that an increase in concentration has not been mistaken for an increase in total amount. Check whether the reasoning confuses production with clearance, pressure with flow, compensation with cause, an injury marker with organ function, or association with causation. Identify hidden assumptions and any intermediate steps that a beginner would otherwise have to guess.

Perform a separate visual audit. Read the diagram without the surrounding paragraph. Verify the direction of each arrow, what each colour represents, which side of the membrane a particle occupies and whether later frames contradict earlier ones. Compare the diagram to the spoken narration, text alternative and quiz. A correct paragraph cannot rescue an inaccurate animation.

For each disputed statement, include the smallest corrected wording that preserves the intended teaching point. Explain why the correction matters. Require qualified human review for uncertain, clinically consequential or disputed material. Never present Claude as a named medical reviewer. Do not upload licensed textbooks to external services, commit them to the repository or reproduce long copyrighted passages. Keep local private reference material outside the public build.
