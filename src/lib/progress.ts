/**
 * Local revision records: stored only in this browser (localStorage), never sent anywhere.
 *
 * Scoring follows the editor's own method:
 * - Five questions, each a single tap marked automatically 1 or 0 (since 2026-12-19).
 *   Q1 picks the missing link in the mechanism, Q2 the answer to the case, Q3 to Q5
 *   are single best answers. Older records may hold self-marked 0.5 scores for Q1 and Q2.
 * - Every answer carries a confidence: C sure, U unsure, G guessing.
 * - Total out of 5. Green 4 to 5, Amber 3 to 3.5, Red 0 to 2.5.
 * - SBA accuracy is recorded separately with strict binary marking.
 * - An immediate Green is provisional until a delayed retrieval confirms it.
 * - A wrong answer on a safety-critical question flags the topic whatever the score.
 * - Suggested review days: 1, 3, 7, 14, 28 after the attempt.
 */

export type Rag = "red" | "amber" | "green";
export type Confidence = "C" | "U" | "G";

export type AnswerRecord = {
  q: 1 | 2 | 3 | 4 | 5;
  score: number;
  confidence: Confidence;
  errorType?: string;
  safetyCritical?: boolean;
};

export type Attempt = {
  date: string; // ISO date and time
  understanding: number; // 0 to 5
  sbaCorrect: number; // 0 to 3
  answers: AnswerRecord[];
  delayed: boolean;
};

export type TopicRecord = {
  slug: string;
  attempts: Attempt[];
  rag: Rag;
  provisional: boolean;
  safetyFlag: boolean;
  mainError?: string;
  lastReview: string;
  nextReview: string;
  /** Index into REVIEW_DAYS for the next interval. */
  step: number;
};

export type ProgressStore = { version: 1; topics: Record<string, TopicRecord> };

export const REVIEW_DAYS = [1, 3, 7, 14, 28];
const KEY = "ibnsina.progress.v1";
export const LEVEL_KEY = "ibnsina.level";

export function ragFor(score: number): Rag {
  if (score >= 4) return "green";
  if (score >= 3) return "amber";
  return "red";
}

export const confidenceLabels: Record<Confidence, string> = { C: "Sure", U: "Unsure", G: "Guessing" };

export const ragLabel: Record<Rag, string> = { red: "Red", amber: "Amber", green: "Green" };

const empty = (): ProgressStore => ({ version: 1, topics: {} });

export function loadProgress(): ProgressStore {
  if (typeof window === "undefined") return empty();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as ProgressStore;
    return parsed?.version === 1 && parsed.topics ? parsed : empty();
  } catch {
    return empty();
  }
}

export function saveProgress(store: ProgressStore) {
  window.localStorage.setItem(KEY, JSON.stringify(store));
  window.dispatchEvent(new Event("ibnsina-progress"));
}

export function clearProgress() {
  window.localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("ibnsina-progress"));
}

const addDays = (from: Date, days: number) => {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
};

export const today = () => new Date().toISOString().slice(0, 10);

/** True when a scheduled review is on or before today. */
export const isDue = (r: TopicRecord, on = today()) => r.nextReview <= on;

/**
 * Record a completed five-question attempt and schedule the next review.
 * Red goes back to day 1. Amber repeats the current interval. Green moves on.
 */
export function recordAttempt(slug: string, answers: AnswerRecord[], now = new Date()): TopicRecord {
  const store = loadProgress();
  const prev = store.topics[slug];
  const understanding = answers.reduce((s, a) => s + a.score, 0);
  const sbaCorrect = answers.filter((a) => a.q >= 3 && a.score === 1).length;
  const delayed = Boolean(prev && prev.nextReview <= now.toISOString().slice(0, 10));
  const rag = ragFor(understanding);

  let step = prev?.step ?? 0;
  if (rag === "red") step = 0;
  else if (rag === "green") step = Math.min(step + (prev ? 1 : 0), REVIEW_DAYS.length - 1);

  // Prioritise confidently wrong answers: review them tomorrow.
  const confidentlyWrong = answers.some((a) => a.score === 0 && a.confidence === "C");
  const interval = confidentlyWrong ? 1 : REVIEW_DAYS[step];

  const errors = answers.filter((a) => a.errorType).map((a) => a.errorType as string);
  const mainError = errors.length
    ? Object.entries(errors.reduce<Record<string, number>>((m, e) => ({ ...m, [e]: (m[e] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1])[0][0]
    : undefined;

  const attempt: Attempt = { date: now.toISOString(), understanding, sbaCorrect, answers, delayed };
  const record: TopicRecord = {
    slug,
    attempts: [...(prev?.attempts ?? []), attempt],
    rag,
    provisional: rag === "green" && !delayed,
    safetyFlag: answers.some((a) => a.safetyCritical && a.score === 0),
    mainError,
    lastReview: now.toISOString().slice(0, 10),
    nextReview: addDays(now, interval),
    step,
  };
  store.topics[slug] = record;
  saveProgress(store);
  return record;
}

/**
 * Pick the next topic to study, without asking:
 * due reviews (safety flags and Red first), then never-attempted study pages,
 * then Amber, then the earliest upcoming review.
 */
export function nextTopic(store: ProgressStore, studySlugs: string[], on = today()): { slug: string; reason: string } | null {
  const records = Object.values(store.topics);
  const rank = (r: TopicRecord) => (r.safetyFlag ? 0 : r.rag === "red" ? 1 : r.rag === "amber" ? 2 : 3);
  const due = records.filter((r) => isDue(r, on)).sort((a, b) => rank(a) - rank(b) || a.nextReview.localeCompare(b.nextReview));
  if (due[0]) return { slug: due[0].slug, reason: due[0].safetyFlag ? "Review due, safety point to revisit" : `Review due (${ragLabel[due[0].rag]})` };
  const fresh = studySlugs.find((s) => !store.topics[s]);
  if (fresh) return { slug: fresh, reason: "Not started yet" };
  const amber = records.filter((r) => r.rag !== "green").sort((a, b) => rank(a) - rank(b))[0];
  if (amber) return { slug: amber.slug, reason: `${ragLabel[amber.rag]}: worth another go` };
  const soonest = records.sort((a, b) => a.nextReview.localeCompare(b.nextReview))[0];
  return soonest ? { slug: soonest.slug, reason: `Next review on ${soonest.nextReview}` } : null;
}

export type Summary = {
  topics: number;
  attempts: number;
  /** Questions answered and right, across every attempt. */
  answered: number;
  right: number;
  /** Percentage right, across every attempt; null before the first. */
  pct: number | null;
  /** How often each confidence was right. */
  byConfidence: Record<Confidence, { n: number; right: number }>;
  due: number;
  rag: Record<Rag, number>;
};

/** Totals for the progress page. Counts a 0.5 from an old self-marked answer as not right. */
export function summarise(store: ProgressStore, on: string): Summary {
  const records = Object.values(store.topics);
  const byConfidence: Summary["byConfidence"] = { C: { n: 0, right: 0 }, U: { n: 0, right: 0 }, G: { n: 0, right: 0 } };
  let answered = 0;
  let right = 0;
  let attempts = 0;
  for (const r of records)
    for (const a of r.attempts) {
      attempts++;
      for (const x of a.answers) {
        answered++;
        const ok = x.score === 1;
        if (ok) right++;
        const c = byConfidence[x.confidence] ?? byConfidence.G;
        c.n++;
        if (ok) c.right++;
      }
    }
  const rag: Record<Rag, number> = { red: 0, amber: 0, green: 0 };
  for (const r of records) rag[r.rag]++;
  return {
    topics: records.length,
    attempts,
    answered,
    right,
    pct: answered ? Math.round((right / answered) * 100) : null,
    byConfidence,
    due: records.filter((r) => isDue(r, on)).length,
    rag,
  };
}
