import type { ConditionLink, LinkKind } from "./types";
import { gastroLinks } from "./gastro";
import { connectionQuestions } from "./questions";
import { topicPages } from "@/content/gastro/topics";
import { getEntry as getGastroEntry, displayName } from "@/content/gastro/catalogue";
import { getMlaEntry, hrefFor, mlaName } from "@/content/mla";
import type { NodeKind } from "@/content/gastro/types";

export type { ConditionLink, LinkKind, LinkRoute } from "./types";
export { linkKindLabel, linkKindMeaning, branchTrial } from "./types";

/** Every link, all systems. A new system adds its own file and one line here. */
export const allLinks: ConditionLink[] = [...gastroLinks];

export type GraphStep = { id: string; kind: NodeKind; label: string };
export type GraphNode = {
  slug: string;
  name: string;
  href: string;
  kind: "condition" | "presentation";
  /** Mechanism steps, when the topic has a full study page. */
  steps?: GraphStep[];
};
/** What the Linking mechanisms tab needs: the links around one topic and the topics they touch. */
export type LinkGraph = { root: string; nodes: Record<string, GraphNode>; links: ConditionLink[] };

const kinds: LinkKind[] = ["causation", "complication", "risk", "association"];

function nodeFor(slug: string): GraphNode | undefined {
  const g = getGastroEntry(slug);
  const m = getMlaEntry(slug);
  if (!g && !m) return undefined;
  const page = topicPages[slug];
  return {
    slug,
    name: g ? displayName(g) : mlaName(m!),
    href: g ? `/gastro/${slug}` : hrefFor(m!),
    kind: (g?.kind ?? m!.kind) as GraphNode["kind"],
    steps: page?.mechanism.map((n) => ({ id: n.id, kind: n.kind, label: n.label })),
  };
}

/**
 * The links reachable forward from a topic (so a learner can follow a chain
 * several conditions deep) plus the links that lead into it.
 */
export function graphFor(root: string, links: ConditionLink[] = allLinks): LinkGraph {
  const keep = new Set<ConditionLink>();
  const seen = new Set<string>([root]);
  const queue = [root];
  while (queue.length) {
    const s = queue.shift()!;
    for (const l of links) {
      if (l.from !== s) continue;
      keep.add(l);
      if (!seen.has(l.to)) {
        seen.add(l.to);
        queue.push(l.to);
      }
    }
  }
  for (const l of links) if (l.to === root) keep.add(l);
  const kept = links.filter((l) => keep.has(l));
  const nodes: Record<string, GraphNode> = {};
  for (const l of kept)
    for (const s of [l.from, l.to]) {
      if (!nodes[s]) {
        const n = nodeFor(s);
        if (n) nodes[s] = n;
      }
    }
  if (!nodes[root]) {
    const n = nodeFor(root);
    if (n) nodes[root] = n;
  }
  return { root, nodes, links: kept };
}

/**
 * Structural checks. A clean result means every link points at a real step
 * and a real topic, not that the link is medically right.
 */
export function validateLinks(links: ConditionLink[] = allLinks): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const l of links) {
    const id = `${l.from} ${l.step} -> ${l.to}`;
    if (seen.has(id)) problems.push(`${id}: duplicate link`);
    seen.add(id);
    const page = topicPages[l.from];
    if (!page) problems.push(`${id}: "${l.from}" has no study page`);
    else if (!page.mechanism.some((n) => n.id === l.step)) problems.push(`${id}: step "${l.step}" is not on the ${l.from} mechanism`);
    if (!getGastroEntry(l.to) && !getMlaEntry(l.to)) problems.push(`${id}: "${l.to}" is not a known topic`);
    if (l.from === l.to) problems.push(`${id}: links to itself`);
    if (!kinds.includes(l.kind)) problems.push(`${id}: unknown kind "${l.kind}"`);
    if (!l.verb.trim() || !l.plain.trim() || !l.via.trim()) problems.push(`${id}: verb, plain and via are all required`);
    if (l.review !== "needs-clinical-review") problems.push(`${id}: review status may only be changed by a qualified reviewer`);
    if (l.route !== undefined && l.route !== "typical" && l.route !== "atypical") problems.push(`${id}: route must be typical or atypical`);
  }
  for (const q of connectionQuestions) {
    if (!links.some((l) => l.from === q.from && l.step === q.link.step && l.to === q.link.to))
      problems.push(`question ${q.id}: rests on a link that does not exist (${q.from} ${q.link.step} -> ${q.link.to})`);
    if (q.correct < 0 || q.correct >= q.options.length) problems.push(`question ${q.id}: correct answer out of range`);
  }
  return problems;
}
