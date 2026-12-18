# Writing a study page (fast pass, 2026-12-17)

The editor asked for every content map condition and presentation to have a study page quickly. Big exam topics get
their management checked against NICE (read through the editor's laptop browser); everything else is written from
general UK teaching and **flagged as unchecked** until a later checking pass. This file is the brief for that fast pass.

## Where and what
- One file per entry: `src/content/systems/pages/<slug>.ts`, where `<slug>` is the content map slug exactly
  (see `src/content/mla/contentMap.ts`). Export one `TopicPage` constant in camelCase of the slug.
- Copy the shape of `src/content/systems/pages/ischaemic-heart-disease.ts` (a complete, valid example). Types are in
  `src/content/gastro/types.ts`. Aim for the same depth and length (roughly 230 to 280 lines).
- Do **not** edit any other file (no `sources.ts`, no `index.ts`, no `names.ts`), do not run `register.py`, and do not
  use git. Another process integrates the pages.
- Check each file with `npx tsx tools/content/check-one.ts src/content/systems/pages/<slug>.ts` and fix every problem
  it prints. Do not run `tsc` or the build (other pages are being written at the same time).

## Sources and claims (the honesty rules)
- `sources: [S.ukGuidance, S.textbook]` unless told otherwise.
- Claim IDs are `<SYS>-<CODE>-NNN` (SYS is given in your task; CODE is 2 to 4 capitals you choose for the condition).
  Every claim has `review: "unreviewed"`. Every claim must be used somewhere, and every claim used must exist.
- `<SYS>-<CODE>-010`: `source: "physiology-text"`. Text lists what mechanism and clinical teaching the page relies on and
  ends "Textbook verification pending."
- `<SYS>-<CODE>-020`: `source: "uk-guidance-unchecked"`, no `locator`. Text summarises the investigation and management
  points the page makes and ends "Not yet checked against NICE or other UK guidance." Attach this claim to every
  investigation and management item that reflects guideline-type advice.
- Never write a guideline number, recommendation number, page number, trial name with results, reviewer or approval
  from memory. Never write "NICE recommends" on these pages: say "standard UK teaching" or just state the point.
- Prefer principles to numbers. Give a threshold, time window or dose only when it is core exam knowledge you are
  confident of, and no drug doses beyond a universally taught emergency dose (for example adrenaline in anaphylaxis).
  When unsure, describe the step without the number.
- Enquiry (Curiosity) questions: label honestly as established, emerging, debated or unknown. No invented studies,
  quotations or history.

## Content rules
- British English and UK terms (oesophagus, anaemia, haemorrhage, oedema, paracetamol, adrenaline), generic medicine
  names, SI units. Define abbreviations on first use in the summary.
- The vignette is an invented patient with no "fictional" label, no identifiers, and it must not name the diagnosis.
- `summary`, `normal`: all three levels (beginner in everyday words, student exam-ready, advanced adds where the simple
  model breaks down).
- `mechanism`: 7 to 9 steps, Calgary style. The first step is a `trigger`. Every non-trigger step has `from` pointing
  at an earlier step, with a verb. Include at least one symptom or sign, one lab or test finding and one complication.
  Give `why` as `{ beginner, student }` for most steps. One step has a `predict` question.
- `presentation`: findings link to a mechanism `node`. `presents` may only contain presentation slugs that exist in
  `src/content/mla/contentMap.ts` (the `presentations` list, for example "chest-pain", "breathlessness"); grep to check.
- `investigations` (initial, confirmatory, definitive) and `management` (immediate, firstLine, definitive, escalation):
  at least one item in each.
- `reasoning`: exactly 8 answers, in this order: 1 normal function; 2 what goes wrong; 3 consequences; 4 how it
  presents; 5 differentials; 6 red flags or emergencies; 7 management logic; 8 what changes the plan.
- `questions`: q1 mechanism (open), q2 recognition (open), q3 to q5 single best answer with exactly 5 options; every
  wrong option needs an `errorType` (knowledge, mechanism, discrimination, sequencing, threshold, reading, application,
  guessing) and a `why`. Put the correct option at index 0.
- `levels`: a beginner label for every mechanism step, keyed by the step's exact `label`.
- `enquiry`: an opening line and one or two questions with `status`, three-level `answer`, `discriminate`, `limits`.
- Presentations (pages for a symptom or sign): the mechanism explains how the symptom is produced and branches to
  the main causes; investigations and management cover the first-hour approach and red flags; questions test telling
  causes apart.
- Nothing on a page may say or hint that it was written by an AI.

## Working rules for a writer on the fast pass
- Read this file, then `src/content/systems/pages/ischaemic-heart-disease.ts` (a complete valid example), and skim
  `src/content/gastro/types.ts`. Look up each slug's official title in `src/content/mla/contentMap.ts` so the page
  covers what the title names.
- Only create the files you were given. Do not edit any other file; do not run register.py, tsc, the build or git.
  Other writers are creating other files in the same folder at the same time; ignore files that are not yours.
- Write each file with a Bash heredoc (`cat > file <<'EOF'`). Keep each to about 250 to 290 lines, one enquiry question.
- After each file run `npx tsx tools/content/check-one.ts src/content/systems/pages/<slug>.ts` and fix everything it
  reports until it prints ok.
- Accurate medicine above all. When unsure of a number, leave the number out.
- Psychiatric and behavioural topics: build the mechanism on the biopsychosocial model and mark uncertain links
  `uncertain: true`. Self-harm, suicide and overdose are written clinically (assessment, safety, treatment principles)
  with no method detail or quantities.
- Final reply, briefly: the files that pass the check, any slug not completed and why, and a short list of the
  specific numbers or doses included from memory (to be verified later).

## Presentation pages (symptoms, signs, results, situations)
- Same file location, shape and rules; the slug is the presentation slug from the `presentations` list.
- Vignette: a patient with the presentation; the question asks what is causing it and what to do first.
- `mechanism`: start with the normal physiology that produces the symptom or sign (trigger), then branch into the
  main mechanisms or causes (3 to 5 branches, as `process` steps with verbs), each ending at a finding that tells them
  apart, plus one or two dangerous complications. 7 to 9 steps in all.
- `presentation`: what to ask, look for and find; use `presents` only for other presentation slugs.
- `investigations` and `management`: the first-hour approach, red flags, and when to escalate or refer.
- `mindMap`: causes grouped by system or mechanism, red flags, key tests.
- `reasoning`: the same eight steps, with step 5 listing the differential in order of likelihood and danger.
- `questions`: q1 explains how the symptom arises; q2 recognises the most dangerous cause; q3 to q5 test telling the
  causes apart, the first investigation and the first management step.
- Situational presentations (for example fit notes, fitness to drive, death and dying, wellbeing checks): build the
  `mechanism` as the decision pathway (what triggers the encounter, what must be assessed, the decision points and
  outcomes, and what goes wrong if missed), keeping the same node kinds. Legal and regulatory points are stated in
  general terms and attached to the -020 unchecked claim.
- Safeguarding presentations (child abuse, domestic abuse, elder abuse, sexual abuse): clinical recognition, safe
  enquiry, documentation, safeguarding referral and support, in general UK terms. No graphic detail.
