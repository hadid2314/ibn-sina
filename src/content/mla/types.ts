import type { IconName } from "@/content/gastro/types";

/** A body system as Appendix A of the GMC MLA content map names it. */
export type MlaSystem = {
  slug: string;
  /** The content map's own heading. */
  label: string;
  /** A shorter name for tiles and navigation. */
  short: string;
  icon: IconName;
  /** One plain sentence on what the system covers. Ours, unreviewed. */
  blurb: string;
};

export type MlaCondition = {
  slug: string;
  /** Domain 6 A-Z wording, word for word. */
  title: string;
  /** The Appendix A system it is listed under. */
  system: string;
  /** Set only where Appendix A spells it differently from the A-Z list. */
  appendixWording?: string;
  /** True when the gastroenterology explorer already has a page for it. */
  gastro?: boolean;
};

export type MlaPresentation = {
  slug: string;
  /** Domain 5 A-Z wording, word for word. */
  title: string;
  /** Our grouping: the content map does not file presentations under systems. */
  systems: string[];
  gastro?: boolean;
};

export type MlaEntry =
  | ({ kind: "condition" } & MlaCondition)
  | ({ kind: "presentation" } & MlaPresentation);
