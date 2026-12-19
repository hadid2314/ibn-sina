/**
 * One-tap versions of Q1 and Q2, so all five questions can be marked automatically.
 *
 * Q1 (mechanism): the chain of key points with one link hidden. The learner picks the
 * missing link from four steps; the three wrong ones are links from other conditions'
 * mechanisms in the same body system.
 * Q2 (recognition): the case with four possible answers; the three wrong ones are the
 * answers to other cases in the same body system, of the same kind (a diagnosis next to
 * diagnoses, an action next to actions).
 *
 * An author can replace the generated wrong options with `distractors` on the question.
 * Built on the server only: it reads every study page, which the browser never loads.
 * The options are generated, not reviewed: a wrong option can occasionally also be
 * defensible, which is why each explanation names where the option came from.
 */
import type { ErrorType, OpenQuestion, TopicPage } from "../types";
import { topicPages } from "./index";
import { entrySystems, getMlaEntry, mlaName } from "@/content/mla";

export type QuickOption = { text: string; why: string; errorType?: ErrorType };
export type QuickQuestion = {
  lead: string;
  /** Q1 only: the chain, with null where the missing link goes. */
  chain?: (string | null)[];
  options: QuickOption[];
  correct: number;
};
export type QuickSet = { q1: QuickQuestion; q2: QuickQuestion };

const STOP = new Set(
  "the and with from that this into than then they their there which when where while what about after before over under more less most very also only both each such been being have has had does done were will would could should causes cause caused leads lead".split(" "),
);
const words = (s: string) => new Set(s.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter((w) => w.length >= 4 && !STOP.has(w)));
const overlap = (a: string, b: string) => {
  const A = words(a);
  const B = words(b);
  if (!A.size || !B.size) return 0;
  let n = 0;
  for (const w of A) if (B.has(w)) n++;
  return n / Math.min(A.size, B.size);
};

/** Small seeded random numbers, so a page always shows the same options in the same order. */
function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle<T>(xs: T[], rand: () => number) {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ACTION = /^(offer|refer|urgent|admit|start|stop|give|arrange|check|measure|repeat|echo|ct|mri|ultrasound|x-ray|biopsy|treat|explain|reassure|assess|discuss|test|same|immediate|emergency|colposcopy|endoscopy|do not|avoid|withhold|switch|increase|reduce|continue|safeguard|escalate|call|contact|review|monitor|image|scan|send|take|perform|request)\b/i;
type LabelKind = "compound" | "action" | "diagnosis";
const labelKind = (s: string): LabelKind => (/[;:]/.test(s) ? "compound" : ACTION.test(s) || /\bwithin\b|\bweeks?\b|\bhours?\b|\bsame day\b/i.test(s) ? "action" : "diagnosis");

type PoolItem = { slug: string; systems: string[]; name: string; links: string[]; label?: string; kind?: LabelKind };
let pool: PoolItem[] | null = null;
function getPool() {
  if (pool) return pool;
  pool = Object.values(topicPages).map((t) => {
    const e = getMlaEntry(t.slug);
    const label = t.questions?.q2?.answerLabel;
    return {
      slug: t.slug,
      systems: e ? entrySystems(e) : ["gi"],
      name: ownName(t),
      links: t.questions?.q1?.keyPoints ?? [],
      label,
      kind: label ? labelKind(label) : undefined,
    };
  });
  return pool;
}

const ownName = (t: TopicPage) => {
  const e = getMlaEntry(t.slug);
  return e ? mlaName(e) : t.slug.replace(/-/g, " ");
};

const lengthFit = (a: string, b: string) => {
  const r = a.length / Math.max(1, b.length);
  return r > 1 ? r : 1 / r;
};

/** Pick three wrong options: same system first, never close to anything already on the page. */
function pickDistractors(
  topic: TopicPage,
  correct: string,
  avoid: string[],
  candidates: (same: boolean) => { text: string; from: string }[],
  rand: () => number,
): { text: string; from: string }[] {
  const chosen: { text: string; from: string }[] = [];
  const ok = (c: { text: string }) =>
    overlap(c.text, correct) < 0.5 &&
    !avoid.some((x) => overlap(c.text, x) >= 0.5) &&
    !chosen.some((x) => overlap(c.text, x.text) >= 0.4 || x.text.toLowerCase() === c.text.toLowerCase()) &&
    !c.text.toLowerCase().includes(ownName(topic).toLowerCase());
  for (const same of [true, false]) {
    const list = shuffle(candidates(same), rand).sort((a, b) => Math.round(lengthFit(a.text, correct) * 2) - Math.round(lengthFit(b.text, correct) * 2));
    for (const c of list) {
      if (chosen.length >= 3) break;
      if (ok(c)) chosen.push(c);
    }
    if (chosen.length >= 3) break;
  }
  return chosen;
}

function assemble(correct: QuickOption, wrong: QuickOption[], rand: () => number) {
  const options = shuffle([correct, ...wrong], rand);
  return { options, correct: options.indexOf(correct) };
}

function missingLink(topic: TopicPage, q: OpenQuestion, rand: () => number, kind: "q1" | "q2"): QuickQuestion {
  const pts = q.keyPoints;
  const blank = Math.floor((pts.length - 1) / 2);
  const answer = pts[blank];
  const mine = getPool().find((p) => p.slug === topic.slug);
  const wrong: QuickOption[] = q.distractors?.length
    ? q.distractors.slice(0, 4).map((text) => ({ text, why: "Not a step in this chain.", errorType: "mechanism" }))
    : pickDistractors(
        topic,
        answer,
        pts,
        (same) =>
          getPool()
            .filter((p) => p.slug !== topic.slug && (!same || p.systems.some((s) => mine?.systems.includes(s))))
            .flatMap((p) => p.links.map((text) => ({ text, from: p.name }))),
        rand,
      ).map((c) => ({ text: c.text, why: `That is a step in ${c.from}, not in this chain.`, errorType: "mechanism" as ErrorType }));
  return {
    lead: kind === "q1" ? "Which link is missing from this chain?" : "Which point is missing?",
    chain: pts.map((p, i) => (i === blank ? null : p)),
    ...assemble({ text: answer, why: "" }, wrong, rand),
  };
}

/** The one-tap Q1 and Q2 for a study page. */
export function quickQuestions(topic: TopicPage): QuickSet {
  const rand = rng(topic.slug);
  const { q1, q2 } = topic.questions;
  const mine = getPool().find((p) => p.slug === topic.slug);

  let quick2: QuickQuestion;
  if (q2.answerLabel) {
    const label = q2.answerLabel;
    const kind = labelKind(label);
    const clues = q2.keyPoints.filter((k) => overlap(k, label) < 0.5).slice(0, 3);
    const clueText = clues.length ? ` The clues: ${clues.join("; ")}.` : "";
    const wrong: QuickOption[] = q2.distractors?.length
      ? q2.distractors.slice(0, 4).map((text) => ({ text, why: `Not the best fit for this case.${clueText}`, errorType: "discrimination" }))
      : pickDistractors(
          topic,
          label,
          [label],
          (same) =>
            getPool()
              .filter((p) => p.slug !== topic.slug && p.label && p.kind === kind && (!same || p.systems.some((s) => mine?.systems.includes(s))))
              .map((p) => ({ text: p.label!, from: p.name })),
          rand,
        ).map((c) => ({ text: c.text, why: `That is the answer to a different case, in ${c.from}.${clueText}`, errorType: "discrimination" as ErrorType }));
    quick2 = {
      lead: kind === "diagnosis" ? "What is the most likely diagnosis?" : "Which answer fits this case best?",
      ...assemble({ text: label, why: `Correct.${clueText}` }, wrong, rand),
    };
  } else {
    quick2 = missingLink(topic, q2, rand, "q2");
  }

  return { q1: missingLink(topic, q1, rand, "q1"), q2: quick2 };
}
