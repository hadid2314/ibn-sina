import type { Levelled, TopicPage } from "../types";
import { acutePancreatitis } from "./acute-pancreatitis";
import { giBleeding } from "./gi-bleeding";
import { coeliacDisease } from "./coeliac-disease";
import { jaundice } from "./jaundice";

/** Study pages written so far. Every other catalogue entry shows an outline. */
export const topicPages: Record<string, TopicPage> = Object.fromEntries(
  [acutePancreatitis, giBleeding, coeliacDisease, jaundice].map((t) => [t.slug, t]),
);

export const studySlugs = Object.keys(topicPages);

const texts = (l: Levelled | undefined) => (l === undefined ? [] : typeof l === "string" ? [l] : [l.beginner, l.student, l.advanced].filter(Boolean));

/**
 * Structural checks for a study page. Returns a list of problems; an empty list
 * means the page is well formed, not that it is medically correct.
 */
export function validateTopic(t: TopicPage): string[] {
  const problems: string[] = [];
  const nodeIds = new Set(t.mechanism.map((n) => n.id));
  const claimIds = new Set(t.claims.map((c) => c.id));
  const sourceIds = new Set(t.sources.map((s) => s.id));
  const usedClaims = new Set<string>();
  const useClaims = (where: string, ids?: string[]) =>
    ids?.forEach((id) => {
      usedClaims.add(id);
      if (!claimIds.has(id)) problems.push(`${where}: unknown claim ${id}`);
    });
  const useNode = (where: string, id?: string) => {
    if (id && !nodeIds.has(id)) problems.push(`${where}: unknown mechanism step ${id}`);
  };

  if (nodeIds.size !== t.mechanism.length) problems.push("duplicate mechanism step id");
  t.mechanism.forEach((n, i) => {
    useClaims(`mechanism ${n.id}`, n.claims);
    n.from?.forEach((f) => {
      const parent = t.mechanism.findIndex((m) => m.id === f.id);
      if (parent < 0) problems.push(`mechanism ${n.id}: unknown parent ${f.id}`);
      else if (parent >= i) problems.push(`mechanism ${n.id}: parent ${f.id} must come earlier`);
    });
    if (n.kind !== "trigger" && !n.from?.length) problems.push(`mechanism ${n.id}: no incoming arrow`);
    if (i === 0 && n.kind !== "trigger") problems.push("the first mechanism step must be a trigger");
  });
  const findings = [...t.presentation.symptoms, ...t.presentation.signs, ...(t.presentation.labs ?? [])];
  findings.forEach((f) => {
    useNode(`finding "${f.text}"`, f.node);
    useClaims(`finding "${f.text}"`, f.claims);
  });
  Object.values(t.investigations).flat().forEach((x) => {
    useNode(`investigation "${x.test}"`, x.node);
    useClaims(`investigation "${x.test}"`, x.claims);
  });
  Object.values(t.management).flat().forEach((x) => useClaims(`management "${x.action}"`, x.claims));
  t.advanced?.forEach((a) => useClaims(`advanced "${a.title}"`, a.claims));
  if (t.reasoning.length !== 8) problems.push(`reasoning has ${t.reasoning.length} steps, expected 8`);
  for (const q of [t.questions.q3, t.questions.q4, t.questions.q5]) {
    if (q.options.length !== 5) problems.push(`question "${q.lead}" has ${q.options.length} options, expected 5`);
    if (q.correct < 0 || q.correct >= q.options.length) problems.push(`question "${q.lead}" has no valid answer`);
    q.options.forEach((o, i) => {
      if (i !== q.correct && !o.errorType) problems.push(`question "${q.lead}": wrong option "${o.text}" needs an error type`);
    });
  }
  t.claims.forEach((c) => {
    if (c.source && !sourceIds.has(c.source)) problems.push(`claim ${c.id}: unknown source ${c.source}`);
    if (!usedClaims.has(c.id)) problems.push(`claim ${c.id} is never used`);
  });
  if (!/^Fictional case\./.test(t.vignette.text)) problems.push("vignette must be labelled as a fictional case");
  for (const q of [t.questions.q2, t.questions.q3, t.questions.q4, t.questions.q5]) {
    if (!/^Fictional case\./.test(q.stem)) problems.push(`question stem must be labelled fictional: "${q.stem.slice(0, 40)}"`);
  }
  // British spelling guard for the commonest slips.
  const allText = [t.summary, t.normal, ...t.reasoning.map((r) => r.answer), ...t.mechanism.map((m) => m.why)].flatMap(texts).join(" ");
  for (const us of [/\banemia\b/i, /\bedema\b/i, /\bfeces\b/i, /\bhemorrhage\b/i, /\besophag/i, /\bcolor\b/i]) {
    if (us.test(allText)) problems.push(`American spelling found: ${us}`);
  }
  return problems;
}
