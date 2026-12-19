/**
 * Data model for the gastroenterology explorer.
 *
 * A topic is either a condition or a presentation from the UKMLA content map.
 * Every topic appears in the catalogue. Only topics with a `TopicPage` have a
 * full study page; the rest show an honest outline.
 */

export type Level = "beginner" | "student" | "advanced";

/**
 * Text written for one or more levels. A plain string is used at every level.
 * `student` is always present; beginner and advanced fall back to it.
 */
export type Levelled = string | { beginner?: string; student: string; advanced?: string };

export type TopicKind = "condition" | "presentation";

export type Region =
  | "oesophagus-stomach"
  | "small-bowel"
  | "colon-rectum-anus"
  | "liver"
  | "biliary-pancreas"
  | "whole-gut";

export type IconName =
  | "oesophagus"
  | "stomach"
  | "smallBowel"
  | "colon"
  | "anus"
  | "liver"
  | "gallbladder"
  | "pancreas"
  | "blood"
  | "microbe"
  | "obstruction"
  | "hernia"
  | "tumour"
  | "fluid"
  | "pain"
  | "vomit"
  | "eye"
  | "swallow"
  | "stool"
  | "scale"
  | "allergen"
  | "lump"
  | "nausea"
  // Body systems (all-systems explorer)
  | "skin"
  | "gland"
  | "heart"
  | "lungs"
  | "dna"
  | "uterus"
  | "pregnancy"
  | "male"
  | "brain"
  | "nerve"
  | "mind"
  | "ear"
  | "child"
  | "breast"
  | "kidney"
  | "bone"
  | "pill"
  | "body"
  | "book";

export type CatalogueEntry = {
  slug: string;
  /** Wording from the UKMLA content map. */
  title: string;
  /** A short display name for tiles, when the official wording is long. */
  short?: string;
  kind: TopicKind;
  region: Region;
  icon: IconName;
  /** One plain sentence that says what the topic is about. Unreviewed. */
  hook: string;
  /** Slugs of related catalogue entries. */
  related?: string[];
  /** True when the content map wording belongs to another area but we file it here. */
  ourGrouping?: boolean;
};

/** Kinds of box in a Calgary-style causal map. Colour and shape are keyed to these. */
export type NodeKind =
  | "trigger"
  | "process"
  | "compensation"
  | "symptom"
  | "sign"
  | "lab"
  | "complication";

/** What an arrow means. Arrows need verbs. */
export type LinkType = "causes" | "compensates" | "worsens" | "reveals" | "risk";

export type MechanismNode = {
  id: string;
  kind: NodeKind;
  label: string;
  /** The causal step: why the parent leads to this box. */
  why: Levelled;
  from?: { id: string; verb: string; type?: LinkType }[];
  /** Optional prediction prompt shown before this box is revealed. */
  predict?: string;
  /** Uncertain or debated link, shown with a dashed border. */
  uncertain?: boolean;
  claims?: string[];
};

export type Finding = {
  text: string;
  /** Mechanism node that explains it. The "Why?" link jumps there. */
  node?: string;
  detail?: Levelled;
  claims?: string[];
  /** Presentation pages this finding opens (catalogue slugs of kind "presentation"). */
  presents?: string[];
};

export type Investigation = {
  test: string;
  shows: Levelled;
  node?: string;
  claims?: string[];
};

export type Action = {
  action: string;
  detail?: Levelled;
  claims?: string[];
};

export type ReasoningStep = {
  /** Fixed order: the person's eight clinical reasoning questions. */
  answer: Levelled;
};

export type SbaOption = {
  text: string;
  /** For wrong options: the misconception it represents and which link failed. */
  why: string;
  errorType?: ErrorType;
};

export type ErrorType =
  | "knowledge"
  | "mechanism"
  | "discrimination"
  | "sequencing"
  | "threshold"
  | "reading"
  | "application"
  | "guessing";

export type OpenQuestion = {
  kind: "mechanism" | "recognition";
  stem: string;
  prompt: string;
  /** Key links a full answer contains. Used for self-marking. */
  keyPoints: string[];
  model: string;
  rule: string;
  /** Answer hidden for teaching, if this is a recognition question. */
  answerLabel?: string;
  /** Optional hand-written wrong options for the one-tap version; generated when absent. */
  distractors?: string[];
};

export type SbaQuestion = {
  kind: "investigation" | "management" | "discrimination";
  stem: string;
  lead: string;
  options: SbaOption[];
  /** Index into options. */
  correct: number;
  explanation: string;
  rule: string;
  safetyCritical?: boolean;
};

export type Source = {
  id: string;
  title: string;
  issuer: string;
  url: string;
  /** Published or last updated, as the source states it. */
  version?: string;
  /** ISO date this session actually read the page, or empty. */
  checked?: string;
  status: "read" | "not-yet-read" | "textbook-verification-pending";
  note?: string;
};

export type Claim = {
  id: string;
  text: string;
  source?: string;
  locator?: string;
  /** Only "unreviewed" until a qualified person signs it off. Never filled by Claude. */
  review: "unreviewed";
};

export type MindBranch = { label: string; items: string[] };

export type LevelOverlay = Record<string, { beginner?: string; advanced?: string }>;

/** How settled an answer is. Never present a hypothesis as established. */
export type Settledness = "established" | "emerging" | "debated" | "unknown";

export type EnquiryQuestion = {
  /** What we observe, phrased as a question that contains a puzzle. */
  question: string;
  status: Settledness;
  answer: Levelled;
  /** What observation or measurement would tell two explanations apart. */
  discriminate?: string;
  /** Where the explanation runs out or the evidence is weak. */
  limits?: string;
  claims?: string[];
};

export type Enquiry = {
  /** One sentence that opens the section. */
  opening: string;
  questions: EnquiryQuestion[];
  /** A short historical or research note. Only facts that can be checked; no invented quotations. */
  discovery?: { title: string; body: string; status: Settledness; claims?: string[] };
};

export type TopicPage = {
  slug: string;
  /** The opening case. Fictional and labelled so. Does not name the diagnosis. */
  vignette: { text: string; question: string; reveal: string };
  summary: Levelled;
  /** What normally happens. Step 1 of the reasoning frame, also used in Overview. */
  normal: Levelled;
  keyPoints: string[];
  mechanism: MechanismNode[];
  mindMap: MindBranch[];
  presentation: { symptoms: Finding[]; signs: Finding[]; labs?: Finding[] };
  investigations: { initial: Investigation[]; confirmatory: Investigation[]; definitive: Investigation[] };
  management: {
    immediate: Action[];
    firstLine: Action[];
    definitive: Action[];
    escalation: Action[];
  };
  /** Exactly eight, in the order of the reasoning frame. */
  reasoning: ReasoningStep[];
  /** One case where changing a single detail changes the correct answer. */
  twist: { change: string; consequence: string };
  questions: { q1: OpenQuestion; q2: OpenQuestion; q3: SbaQuestion; q4: SbaQuestion; q5: SbaQuestion };
  /** Optional depth that only appears at Advanced level. */
  advanced?: { title: string; body: string; claims?: string[] }[];
  /**
   * Beginner and Advanced wording for any string shown on the page, keyed by its Student wording.
   * One dictionary per topic keeps the three levels side by side and lets the checker catch drift.
   */
  levels?: LevelOverlay;
  /** The Ibn Sina enquiry: questions about what we observe and why, each labelled by how settled it is. */
  enquiry?: Enquiry;
  sources: Source[];
  claims: Claim[];
};
