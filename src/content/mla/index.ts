import { conditions, presentations, systems, contentMapEdition } from "./contentMap";
import type { MlaEntry, MlaSystem } from "./types";
import { getEntry as getGastroEntry } from "@/content/gastro/catalogue";
import { studySlugs } from "@/content/gastro/topics/slugs";
import { shortNames } from "@/content/systems/names";

export { conditions, presentations, systems, contentMapEdition };
export type { MlaEntry, MlaSystem };

export const allEntries: MlaEntry[] = [
  ...conditions.map((c) => ({ ...c, kind: "condition" as const })),
  ...presentations.map((p) => ({ ...p, kind: "presentation" as const })),
];

export const getSystem = (slug: string) => systems.find((s) => s.slug === slug);
export const getMlaEntry = (slug: string) => allEntries.find((e) => e.slug === slug);
export const entrySystems = (e: MlaEntry) => (e.kind === "condition" ? [e.system] : e.systems);

export const conditionsIn = (system: string) => conditions.filter((c) => c.system === system);
export const presentationsIn = (system: string) => presentations.filter((p) => p.systems.includes(system));

const study = new Set(studySlugs);

/** Where an entry lives: the gastro explorer for its own topics, the all-systems outline page otherwise. */
export const hrefFor = (e: { slug: string; gastro?: boolean }) => (e.gastro ? `/gastro/${e.slug}` : `/topics/${e.slug}`);
export const hasStudyPage = (slug: string) => study.has(slug);

/** Short display name: the gastro explorer's short name where it has one, else the content map wording. */
export const mlaName = (e: { slug: string; title: string; gastro?: boolean }) => {
  const g = e.gastro ? getGastroEntry(e.slug) : undefined;
  return g?.short ?? shortNames[e.slug] ?? e.title;
};

/** Hook sentence, where the gastro explorer has written one. */
export const mlaHook = (e: { slug: string; gastro?: boolean }) => (e.gastro ? getGastroEntry(e.slug)?.hook : undefined);
