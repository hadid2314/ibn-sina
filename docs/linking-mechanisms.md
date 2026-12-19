# Linking mechanisms

A tab on every study page (`#links`, after Mechanism; Curiosity stays last) that shows how a step in one condition's mechanism can set off another condition, and lets the learner follow the chain from condition to condition and walk back.

## Data
- `src/content/links/types.ts`: the `ConditionLink` record. Each link names `from` (a condition with a study page), `step` (a mechanism node id on that page), `to` (any MLA content map slug), `kind`, a `verb` for the arrow, `plain` (Beginner) and `via` (Student and Advanced) wording, optional `watch`, `caveat` (Advanced) and `uncertain`.
- Kinds: `causation` (the step directly produces it), `complication` (a recognised harm during the course; not every patient), `risk` (raises the chance over months or years), `association` (seen together; shared cause or direction not settled).
- `review` is always `"needs-clinical-review"`. Only a qualified reviewer may change it. Claude never does.
- `src/content/links/gastro.ts`: 128 gastro, liver, biliary and pancreas links, written 2026-12-17 from the page mechanisms. Textbook verification pending for all.
- `src/content/links/index.ts`: `allLinks`, `graphFor(slug)` (forward chain from a topic plus links into it) and `validateLinks()`.

## Adding another system
1. Write `src/content/links/<system>.ts` exporting an array of links.
2. Add it to `allLinks` in `index.ts`.
3. Run `npx tsx tools/content/validate.ts`. It fails on an unknown step, an unknown target, a duplicate or a changed review status.
Links into a condition appear automatically under "What can lead here" on that condition's tab.

## Limits
- A link says a path exists, not how often it happens in a given patient.
- Non-gastro targets open their outline pages until those systems get study pages; their steps are unknown, so the chain stops there.

## Branch points (trial, gallstones only, 2026-12-19)

The editor asked for learners to be told, while working through a mechanism,
that "from this point other conditions can arise", with typical and atypical
routes. Trial on one condition before any rollout; the editor approves first.

- `branchTrial` in `src/content/links/types.ts` lists the conditions that show
  branch points (only `gallstones`). Steps with outgoing links get an orange dot
  on the Mechanism map; selecting one opens a panel under the explanation
  (`src/components/explorer/BranchPoint.tsx`).
- First pass: predict (Student and Advanced), then reveal routes grouped
  Typical and Atypical. Later passes show a collapsed button. Beginners see the
  routes without the prediction step.
- `route: "typical" | "atypical"` on a link is a teaching grouping, never a
  measured frequency. Two atypical drafts added: gallstone ileus
  (cholecystitis step to intestinal obstruction) and Mirizzi syndrome (meal
  step to jaundice). Textbook verification pending, clinical review needed.
- "Follow this route" opens the target at `#mechanism` with
  `?from=<slug>&step=<step>`; the target shows a "Back to" banner that returns
  to `?at=<step>`, which opens the source mechanism on that step.
- "Save the connection" keeps a list in this browser only
  (`ibnsina.connections.v1`); it is shown as My connections on the Linking
  mechanisms tab. Syncing it to accounts needs a database change (the
  `user_store` key check), so it is not synced yet.
- Two unscored connection questions sit under Practice
  (`src/content/links/questions.ts`); `validateLinks` checks each rests on a
  real link.
