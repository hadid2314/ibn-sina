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
