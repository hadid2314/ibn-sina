# Five questions, marked automatically (2026-12-19)

The editor found the old set too much effort (typing Q1 and Q2, ticking a checklist, picking a score and an error type). Every question is now:

1. Tap an answer.
2. Tap how sure you are: **Sure**, **Unsure** or **Guessing**. That locks the answer in and marks it at once.
3. Read the feedback and tap **Next question**.

Keys on a computer: A to E choose, S / U / G for how sure, N for next. On a phone the "How sure?" buttons stick to the bottom of the screen.

## Where Q1 and Q2 come from

Q3 to Q5 were already single best answers written by hand. Q1 and Q2 were free text, so `src/content/gastro/topics/quick.ts` turns them into one-tap questions on the server:

- **Q1, rebuild the mechanism**: the page's own key points as a numbered chain with the middle link hidden. The three wrong options are links from other conditions' mechanisms in the same body system.
- **Q2, recognise the case**: the hidden answer (`answerLabel`) beside three answers to other cases in the same system, of the same kind (diagnosis with diagnoses, action with actions).

Options are chosen with a fixed seed, so a page always shows the same set. Options that share words with anything already on the page are skipped.

**Limitation, needs editorial review:** the wrong options are generated, not reviewed. A wrong option can sometimes be too easy (an obviously unrelated step) or, rarely, also defensible. To replace them on one page, add `distractors: ["…", "…", "…"]` to that page's `q1` or `q2`; hand-written options always win.

## Scoring

Each question is 1 or 0. Score out of 5 and a percentage; Green 4 to 5, Amber 3, Red 0 to 2. Confidence is kept on every answer: sure-but-wrong brings the topic back the next day, and a right guess is recorded as "guessing". Error types are set from the option chosen (Q1 mechanism, Q2 discrimination, Q3 to Q5 from the option's own error type). Old records with self-marked 0.5 scores still load; they count as not right in the totals.

## Progress page

`/progress` shows: overall % right (ring), questions right out of answered, topics done, due for review; how often you were right when Sure, Unsure and Guessing; up next; one line per topic with its last %, five dots (filled when right, letter for confidence) and the review date. Export and a two-step clear stay at the bottom.

## Ideas for an API later (not built)

The site works fully without any key. With a paid model API (such as Claude's), and only after the editor approves the spend:

1. **Mark a typed or spoken answer.** An optional "explain it in my own words" box on Q1, marked against the page's key points, saying which link was missing. The one-tap question stays the default.
2. **Write and review wrong options.** Draft better distractors for Q1 and Q2 for every page, each tied to a named misconception, for the editor to approve into `distractors`. Nothing goes live without review.
3. **"Why was I wrong?" follow-up.** One short question back to the learner after a sure-but-wrong answer, then a pointer to the exact mechanism step.
4. **Fresh cases for spaced review.** A new vignette on the same mechanism for day 3, 7, 14 and 28 reviews, so a review is not just memory of the same wording.
5. **Weekly summary.** From the progress record: weakest systems, most common error type, overconfident topics.

Any of these must answer only from the page's own approved text and sources, say when it lacks a source, and stay out of individual diagnosis and prescribing (brief section 14). The existing `/api/enquiry` route shows the pattern: built, but off until a key is approved.
