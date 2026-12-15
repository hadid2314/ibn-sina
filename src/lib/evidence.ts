import data from "../../content/evidence.json";

export type Source = (typeof data.sources)[number] & { doi?: string; access_note?: string };
export type Claim = (typeof data.claims)[number];
export type EvidenceLink = (typeof data.links)[number];
export type Usage = (typeof data.usages)[number];

export const sources = data.sources as Source[];
export const claims = data.claims;
export const links = data.links;
export const usages = data.usages;

const sourceById = new Map(sources.map((s) => [s.id, s]));
const claimById = new Map(claims.map((c) => [c.id, c]));

export function claim(id: string) {
  const c = claimById.get(id);
  if (!c) throw new Error(`Claim ${id} is not in content/evidence.json`);
  return c;
}

export function source(id: string) {
  return sourceById.get(id);
}

/** Forward direction: the evidence behind one claim. */
export function evidenceFor(id: string) {
  return links.filter((l) => l.claim === id).map((l) => ({ ...l, source: sourceById.get(l.source)! }));
}

/** Reverse direction: every claim, and every place it is shown, that depends on a source. */
export function dependentsOf(sourceId: string) {
  const ids = [...new Set(links.filter((l) => l.source === sourceId).map((l) => l.claim))];
  return ids.map((id) => ({ claim: claimById.get(id)!, usages: usages.filter((u) => u.claim === id) }));
}

/** Short stable number for a claim marker, in record order. */
export function claimNumber(id: string) {
  return claims.findIndex((c) => c.id === id) + 1;
}

export function editorialTasks() {
  const tasks: string[] = [];
  for (const s of sources) if (s.status === "inaccessible") tasks.push(`${s.title}: could not be read on ${s.accessed}. ${s.access_note ?? ""}`.trim());
  for (const l of links) {
    if (!l.locator) tasks.push(`${l.claim}: no locator yet in ${sourceById.get(l.source)?.title}.`);
    if (l.assessment === "not yet checked") tasks.push(`${l.claim}: support not yet checked against the source.`);
  }
  tasks.push("No claim has had human clinical review. Reviewer fields are empty by design until a named reviewer signs off.");
  tasks.push("Textbook verification pending for every mechanism claim (no licensed textbook edition has been inspected).");
  tasks.push("Plate I needs review by a clinician or medical illustrator before public release.");
  return tasks;
}
