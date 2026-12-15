/**
 * The atlas contents. Navigation is derived from this list, so only chapters
 * that exist are linked. Add a chapter here when its route is published.
 */
export type ChapterEntry = {
  numeral: string;
  slug: string;
  href: string;
  title: string;
  question: string;
  status: string;
};

export const atlasChapters: ChapterEntry[] = [
  { numeral: "I", slug: "renal", href: "/renal", title: "The kidney", question: "Why does creatinine rise?", status: "Teaching draft" },
  { numeral: "II", slug: "heart-failure", href: "/heart-failure", title: "Heart failure", question: "How does a failing heart rescue itself?", status: "Early sample, not yet in the Ibn Sina format" },
];

/** The four masthead destinations. They point into the renal chapter, the only chapter with practice, discovery and sources so far. */
export const destinations = [
  { key: "atlas", label: "Atlas", href: "/renal#lesson" },
  { key: "practice", label: "Practice", href: "/renal#practice" },
  { key: "discovery", label: "Discovery", href: "/renal#discovery" },
  { key: "sources", label: "Sources", href: "/renal#sources" },
] as const;
