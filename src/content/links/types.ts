/**
 * Linking mechanisms: how one step in a condition's mechanism can set off
 * another condition or problem. One record per link, kept per body system
 * (src/content/links/<system>.ts) and gathered in ./index.ts.
 *
 * Every link is a teaching draft that needs clinical review. Nothing here
 * says how often a link happens in a given patient, and nothing here is
 * clinically validated.
 */

/**
 * What kind of link this is.
 * - causation: this step directly produces the other condition when it happens.
 * - complication: a recognised harm that can develop during this condition's course.
 * - risk: raises the chance over months or years; most people never develop it.
 * - association: seen together more often than chance; the shared cause or direction is not settled.
 */
export type LinkKind = "causation" | "complication" | "risk" | "association";

/** Teaching grouping for branch points. Not a measured frequency. */
export type LinkRoute = "typical" | "atypical";

export type ConditionLink = {
  /** Slug of the condition whose mechanism holds the step. Needs a full study page. */
  from: string;
  /** Mechanism node id on that page: the step that sets the link off. */
  step: string;
  /** Slug of the condition or presentation it can lead to (MLA content map). */
  to: string;
  kind: LinkKind;
  /** The arrow's verb, read as "step <verb> target". */
  verb: string;
  /** Beginner wording: one or two plain sentences. */
  plain: string;
  /** Student wording: the causal step, what moves or changes, and why. */
  via: string;
  /** What a clinician or learner would notice when this link is happening. */
  watch?: string;
  /** Where the link breaks down, how often it happens, or what is debated. Shown at Advanced. */
  caveat?: string;
  /** True when the link itself is uncertain or debated. Drawn dashed. */
  uncertain?: boolean;
  /**
   * Trial (branch points): "typical" is a route most learners should expect
   * from this step; "atypical" is a rarer or easy-to-miss route. A teaching
   * grouping only: it states no frequency. Left empty on links not yet sorted.
   */
  route?: LinkRoute;
  /** Never filled by Claude. A qualified reviewer changes this when they sign it off. */
  review: "needs-clinical-review";
};

export const linkKindLabel: Record<LinkKind, string> = {
  causation: "Causes",
  complication: "Complication",
  risk: "Raises the risk",
  association: "Association",
};

export const linkKindMeaning: Record<LinkKind, string> = {
  causation: "This step directly produces the other condition when it happens.",
  complication: "A recognised harm that can develop during this condition's course. Not every patient gets it.",
  risk: "Raises the chance over months or years. Most people with this condition never develop it.",
  association: "Seen together more often than chance. The shared cause or the direction is not settled.",
};

/**
 * Branch point trial: conditions whose mechanism shows "other conditions can
 * arise here" panels. One condition until the editor approves a rollout.
 * Kept here, not in ./index.ts, so client code can import it without the study pages.
 */
export const branchTrial: string[] = ["gallstones"];
