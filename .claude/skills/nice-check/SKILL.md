---
name: nice-check
description: Check UK clinical statements against live official NICE guidance
---
Input: $ARGUMENTS. Default to the renal chapter at /renal (content in src/content/renal/lesson.ts, plate in src/components/renal/RenalPlate.tsx, evidence in content/evidence.json).
Return claim, scope, official link, numbered recommendation, date checked, status and revision. If offline mark inaccessible. Never issue clinical sign-off.
MEDICAL EVIDENCE AND UK GUIDELINE CHECKS

Treat the medical editorial system as part of the product from the outset. Split the text into individually checkable claims. A sentence combining mechanism, diagnosis and treatment may require three separate records. Assign a permanent identifier such as REN-GFR-001. Link each claim to the exact passage, figure, arrow, question, answer rationale or simulation assumption that uses it. Do this for all three levels. A simpler explanation can introduce a new error even when the professional version is correct.

For UK clinical recommendations, search the official NICE website directly. Identify the relevant guideline, title, publication date, last update, scope, population, exclusions, numbered recommendation and any linked update or replacement notice. Read the surrounding section and neighbouring recommendations. Follow important footnotes. Check whether the page is current final guidance, draft consultation material, a quality standard, an evidence review or a historical document. Record the day you actually performed the check.

Preserve the strength of the original recommendation. The words offer, consider, discuss, avoid and do not have different meanings. Verify the direction of every inequality, time interval, age range, dose, route, unit and exception. Distinguish an adult criterion from a paediatric criterion. If NICE delegates to another professional body, follow that link and identify the issuing organisation. Avoid silently merging different UK jurisdictions. State when guidance applies specifically to England.

For the renal pilot, begin at https://www.nice.org.uk/guidance/ng148 and locate recommendation 1.3.1 on detecting acute kidney injury. Confirm whether it is still current. Verify the creatinine-change criteria and the separate urine-output criteria in their proper populations. If discussing only the creatinine portion, label it explicitly as a selection and provide a direct link to the complete recommendation. Never imply that an isolated raised result proves a particular aetiology.

Use NICE for the recommendations it makes. Use appropriate physiology references for membrane transport, pressures and filtration. Use suitable pharmacology sources for medicine targets and current recognised UK prescribing references for prescribing details. Consult MHRA safety communications where applicable. If sources disagree, preserve the distinction and send it to clinical review. Never force a mechanism to fit a convenient guideline summary.

Build a guideline review report showing the original wording of our own claim, the official source and locator, what the source supports, what changed, the proposed revision, the affected places and the unresolved risk. Use categories such as supported, partly supported, contradicted, superseded, inaccessible and needs specialist review. A page that merely returns HTTP 200 has only passed a link check.

For future monitoring, design an optional scheduled task that checks official update histories and permitted public sources. Compare the relevant recommendation with its previously approved version. Separate editorial punctuation from meaningful changes to thresholds, investigations, treatment order, emergencies, contraindications and medicines. Provide a reviewer-facing change summary and identify affected chapters. Never publish rewritten clinical recommendations automatically. If access fails, retain the last known review date and flag the failure prominently. Do not set up notifications to other people without approval.
