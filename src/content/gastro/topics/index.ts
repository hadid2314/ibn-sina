import type { Levelled, TopicPage } from "../types";
import { presentations as mlaPresentations } from "@/content/mla/contentMap";
import { acutePancreatitis } from "./acute-pancreatitis";
import { giBleeding } from "./gi-bleeding";
import { coeliacDisease } from "./coeliac-disease";
import { jaundice } from "./jaundice";
import * as pancreatitisLevels from "./levels/acute-pancreatitis";
import * as bleedingLevels from "./levels/gi-bleeding";
import * as coeliacLevels from "./levels/coeliac-disease";
import * as jaundiceLevels from "./levels/jaundice";
import { pages } from "./pages";
import { systemPages } from "@/content/systems/pages";

/** Study pages written so far. Every other catalogue entry shows an outline. */
export const topicPages: Record<string, TopicPage> = Object.fromEntries(
  [
    { ...acutePancreatitis, ...pancreatitisLevels },
    { ...giBleeding, ...bleedingLevels },
    { ...coeliacDisease, ...coeliacLevels },
    { ...jaundice, ...jaundiceLevels },
    ...pages,
    ...systemPages,
  ].map((t) => [t.slug, t]),
);

export { studySlugs } from "./slugs";

const presentationSlugs = new Set(mlaPresentations.map((p) => p.slug));

const texts = (l: Levelled | undefined) => (l === undefined ? [] : typeof l === "string" ? [l] : [l.beginner, l.student, l.advanced].filter(Boolean));

/**
 * Structural checks for a study page. Returns a list of problems; an empty list
 * means the page is well formed, not that it is medically correct.
 */
export function validateTopic(t: TopicPage): string[] {
  const problems: string[] = [];
  const nodeIds = new Set(t.mechanism.map((n) => n.id));
  const claimIds = new Set(t.claims.map((c) => c.id));
  if (claimIds.size !== t.claims.length) problems.push("duplicate claim id");
  const sourceIds = new Set(t.sources.map((s) => s.id));
  const usedClaims = new Set<string>();
  const collectClaims = (where: string, ids?: string[]) =>
    ids?.forEach((id) => {
      usedClaims.add(id);
      if (!claimIds.has(id)) problems.push(`${where}: unknown claim ${id}`);
    });
  const useNode = (where: string, id?: string) => {
    if (id && !nodeIds.has(id)) problems.push(`${where}: unknown mechanism step ${id}`);
  };

  if (nodeIds.size !== t.mechanism.length) problems.push("duplicate mechanism step id");
  t.mechanism.forEach((n, i) => {
    collectClaims(`mechanism ${n.id}`, n.claims);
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
    collectClaims(`finding "${f.text}"`, f.claims);
  });
  Object.values(t.investigations).flat().forEach((x) => {
    useNode(`investigation "${x.test}"`, x.node);
    collectClaims(`investigation "${x.test}"`, x.claims);
  });
  Object.values(t.management).flat().forEach((x) => collectClaims(`management "${x.action}"`, x.claims));
  t.advanced?.forEach((a) => collectClaims(`advanced "${a.title}"`, a.claims));
  [...t.presentation.symptoms, ...t.presentation.signs, ...(t.presentation.labs ?? [])].forEach((f) =>
    f.presents?.forEach((s) => {
      if (!presentationSlugs.has(s)) problems.push(`finding "${f.text}": ${s} is not a presentation page`);
    }),
  );
  if (t.reasoning.length !== 8) problems.push(`reasoning has ${t.reasoning.length} steps, expected 8`);
  for (const q of [t.questions.q3, t.questions.q4, t.questions.q5]) {
    if (q.options.length !== 5) problems.push(`question "${q.lead}" has ${q.options.length} options, expected 5`);
    if (q.correct < 0 || q.correct >= q.options.length) problems.push(`question "${q.lead}" has no valid answer`);
    q.options.forEach((o, i) => {
      if (i !== q.correct && !o.errorType) problems.push(`question "${q.lead}": wrong option "${o.text}" needs an error type`);
    });
  }
  t.enquiry?.questions.forEach((q) => collectClaims("enquiry", q.claims));
  collectClaims("enquiry", t.enquiry?.discovery?.claims);
  t.claims.forEach((c) => {
    if (c.source && !sourceIds.has(c.source)) problems.push(`claim ${c.id}: unknown source ${c.source}`);
    if (!usedClaims.has(c.id)) problems.push(`claim ${c.id} is never used`);
  });
  // Cases are invented; the site footer and Sources say so once, so the case text reads like a real presentation.
  if (/\b(NHS number|date of birth|DOB)\b/i.test(t.vignette.text)) problems.push("vignette must not contain patient identifiers");
  // Every Beginner or Advanced wording must point at Student wording that is really on the page.
  if (t.levels) {
    const base = (l: Levelled | undefined) => (l === undefined ? [] : [typeof l === "string" ? l : l.student]);
    const onPage = new Set<string>([
      ...t.mechanism.flatMap((n) => [n.label, ...base(n.why)]),
      ...t.mindMap.flatMap((b) => b.items),
      ...t.keyPoints,
      ...[...t.presentation.symptoms, ...t.presentation.signs, ...(t.presentation.labs ?? [])].flatMap((f) => [f.text, ...base(f.detail)]),
      ...[...t.investigations.initial, ...t.investigations.confirmatory, ...t.investigations.definitive].flatMap((x) => [x.test, ...base(x.shows)]),
      ...[...t.management.immediate, ...t.management.firstLine, ...t.management.definitive, ...t.management.escalation].flatMap((x) => [x.action, ...base(x.detail)]),
      ...t.reasoning.flatMap((r) => base(r.answer)),
      ...base(t.summary),
      ...base(t.normal),
    ]);
    for (const k of Object.keys(t.levels)) if (!onPage.has(k)) problems.push(`level wording points at text not on the page: "${k.slice(0, 50)}"`);
  }
  // British spelling guard for the commonest slips.
  const allText = [
    t.summary,
    t.normal,
    ...t.reasoning.map((r) => r.answer),
    ...t.mechanism.map((m) => m.why),
    ...Object.values(t.levels ?? {}).flatMap((v) => [v.beginner, v.advanced]),
    ...(t.enquiry?.questions.map((q) => q.answer) ?? []),
  ]
    .flatMap(texts)
    .join(" ");
  for (const us of [/\banemia\b/i, /\bedema\b/i, /\bfeces\b/i, /\bhemorrhage\b/i, /\besophag/i, /\bcolor\b/i]) {
    if (us.test(allText)) problems.push(`American spelling found: ${us}`);
  }
  return problems;
}

/**
 * Reverse index: for a presentation, every condition known to cause it, from the
 * findings of study pages and from the catalogue's related links.
 */
export function causesOf(presentation: string): { slug: string; via: string[] }[] {
  const out = new Map<string, Set<string>>();
  const add = (slug: string, via: string) => {
    if (slug === presentation) return;
    if (!out.has(slug)) out.set(slug, new Set());
    if (via) out.get(slug)!.add(via);
  };
  for (const t of Object.values(topicPages))
    for (const f of [...t.presentation.symptoms, ...t.presentation.signs, ...(t.presentation.labs ?? [])])
      if (f.presents?.includes(presentation)) add(t.slug, f.text);
  return [...out].map(([slug, via]) => ({ slug, via: [...via] }));
}
