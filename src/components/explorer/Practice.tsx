"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { ErrorType, OpenQuestion, SbaQuestion, TopicPage } from "@/content/gastro/types";
import { getEntry, displayName } from "@/content/gastro/catalogue";
import { studySlugs } from "@/content/gastro/topics/slugs";
import {
  loadProgress,
  nextTopic,
  ragLabel,
  recordAttempt,
  type AnswerRecord,
  type Confidence,
  type TopicRecord,
} from "@/lib/progress";

const errorTypes: ErrorType[] = ["knowledge", "mechanism", "discrimination", "sequencing", "threshold", "reading", "application", "guessing"];
const errorHelp: Record<ErrorType, string> = {
  knowledge: "a fact I did not know",
  mechanism: "a broken causal link",
  discrimination: "mixed up two similar conditions",
  sequencing: "right step, wrong order",
  threshold: "a cut-off or number",
  reading: "misread the question",
  application: "knew it but did not apply it",
  guessing: "guessed",
};
const qTitles = [
  "Q1. Rebuild the mechanism",
  "Q2. Recognise an unfamiliar case",
  "Q3. Investigation or interpretation",
  "Q4. Management",
  "Q5. Discrimination or transfer",
];
const confidenceLabels: Record<Confidence, string> = { C: "Confident", U: "Unsure", G: "Guessed" };
const confidenceMeaning: Record<Confidence, string> = {
  C: "I knew it and could explain why.",
  U: "I narrowed it down, but I could be wrong.",
  G: "I had no real reason for my answer.",
};
const confidenceMark: Record<Confidence, string> = { C: "✓", U: "~", G: "?" };
const letters = ["A", "B", "C", "D", "E"];

type Answer = {
  text: string;
  chosen: number | null;
  confidence: Confidence | null;
  submitted: boolean;
  ticks: boolean[];
  score: number | null;
  errorType: ErrorType | "";
};

const blank = (n: number): Answer => ({ text: "", chosen: null, confidence: null, submitted: false, ticks: Array(n).fill(false), score: null, errorType: "" });

/** The five assessed questions, one at a time, with confidence and corrective feedback. */
export default function Practice({ topic }: { topic: TopicPage }) {
  const qs = [topic.questions.q1, topic.questions.q2, topic.questions.q3, topic.questions.q4, topic.questions.q5];
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(() => qs.map((q) => blank("keyPoints" in q ? q.keyPoints.length : 0)));
  const [saved, setSaved] = useState<{ record: TopicRecord; verified: boolean } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const a = answers[i];
  const set = (patch: Partial<Answer>) => setAnswers((all) => all.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const focusHeading = () => requestAnimationFrame(() => heading.current?.focus());

  const submitSba = (q: SbaQuestion) => {
    if (a.chosen === null) return;
    const right = a.chosen === q.correct;
    const errorType = right ? (a.confidence === "G" ? "guessing" : "") : q.options[a.chosen].errorType ?? "knowledge";
    set({ submitted: true, score: right ? 1 : 0, errorType });
  };
  const submitOpen = () => set({ submitted: true });

  const suggested = (ticks: boolean[]) => {
    const n = ticks.filter(Boolean).length;
    return n === ticks.length ? 1 : n >= Math.ceil(ticks.length / 2) ? 0.5 : 0;
  };

  const finish = (all: Answer[]) => {
    const records: AnswerRecord[] = all.map((x, k) => ({
      q: (k + 1) as AnswerRecord["q"],
      score: x.score ?? 0,
      confidence: x.confidence ?? "G",
      errorType: x.errorType || undefined,
      safetyCritical: k >= 2 ? Boolean((qs[k] as SbaQuestion).safetyCritical) : undefined,
    }));
    const record = recordAttempt(topic.slug, records);
    const check = loadProgress().topics[topic.slug];
    setSaved({ record, verified: Boolean(check && check.attempts.length === record.attempts.length) });
  };

  const goNext = () => {
    if (i < 4) {
      setI(i + 1);
      focusHeading();
    } else {
      finish(answers);
      setI(5);
      focusHeading();
    }
  };

  const restart = () => {
    setAnswers(qs.map((q) => blank("keyPoints" in q ? q.keyPoints.length : 0)));
    setSaved(null);
    setI(0);
    focusHeading();
  };

  const readyForNext = a?.submitted && a.score !== null && (a.score === 1 || a.errorType !== "");

  if (i === 5 && saved) {
    const r = saved.record;
    const last = r.attempts[r.attempts.length - 1];
    const next = nextTopic(loadProgress(), studySlugs.filter((s) => s !== topic.slug).concat(topic.slug));
    const nextEntry = next ? getEntry(next.slug) : undefined;
    return (
      <div className="stack" style={{ maxWidth: "52rem" }}>
        <h3 ref={heading} tabIndex={-1}>
          Result
        </h3>
        <div className="result-big">
          <div>
            <div className="figure num">{last.understanding}/5</div>
            <div className="cap">Understanding score</div>
          </div>
          <div>
            <div className="figure num">{last.sbaCorrect}/3</div>
            <div className="cap">Single best answers, strict marking</div>
          </div>
          <div>
            <span className={`rag ${r.rag}`} style={{ fontSize: "1.25rem", height: "2.6rem", minWidth: "6rem" }}>
              {ragLabel[r.rag]}
            </span>
            <div className="cap">{r.provisional ? "Provisional until a delayed review" : last.delayed ? "Delayed retrieval" : "Rating"}</div>
          </div>
        </div>
        {r.safetyFlag && (
          <p className="card" style={{ borderColor: "var(--crimson)", borderWidth: 2 }}>
            A safety-critical question was answered wrongly. This topic stays flagged for early review, whatever the score.
          </p>
        )}
        <p>
          Main error type: <b>{r.mainError ?? "none recorded"}</b>. Suggested next review: <b className="num">{r.nextReview}</b>.
        </p>
        <p className="level-hint">
          {saved.verified ? "Saved in this browser only. Nothing is sent anywhere." : "This browser did not keep the record (storage may be blocked). Nothing was saved."}
        </p>
        <div className="mech-controls">
          {nextEntry && next && next.slug !== topic.slug ? (
            <Link className="btn" href={`/gastro/${next.slug}#overview`} autoFocus>
              Next up: {displayName(nextEntry)}
            </Link>
          ) : (
            <Link className="btn" href="/systems">
              Back to the explorer
            </Link>
          )}
          <button type="button" className="btn ghost" onClick={restart}>
            Try these questions again
          </button>
          <Link className="btn ghost" href="/progress">
            See all progress
          </Link>
        </div>
        {next && next.slug !== topic.slug && <p className="level-hint">Picked for you: {next.reason}.</p>}
      </div>
    );
  }

  const q = qs[i];
  const isOpen = (x: OpenQuestion | SbaQuestion): x is OpenQuestion => "keyPoints" in x;

  return (
    <div>
      <ol className="q-progress" aria-label="Question progress">
        {qs.map((_, k) => {
          const s = answers[k].submitted ? answers[k].score : null;
          const cls = k === i ? "current" : s === 1 ? "done-1" : s === 0.5 ? "done-half" : s === 0 ? "done-0" : "";
          return (
            <li key={k} className={cls} aria-current={k === i ? "step" : undefined}>
              Q{k + 1}
              <span className="sr-only">{s === null ? (k === i ? " current" : " not answered") : ` scored ${s}`}</span>
            </li>
          );
        })}
      </ol>

      <form
        className="question"
        onSubmit={(e) => {
          e.preventDefault();
          if (a.submitted) return;
          if (isOpen(q)) submitOpen();
          else submitSba(q);
        }}
      >
        <p className="q-type">{qTitles[i]}</p>
        <h3 ref={heading} tabIndex={-1} className="stem" style={{ fontFamily: "var(--body)", fontWeight: 400 }}>
          {q.stem}
        </h3>

        {isOpen(q) ? (
          <>
            <label htmlFor={`ans-${i}`} className="lead">
              {q.prompt}
            </label>
            <textarea
              id={`ans-${i}`}
              rows={5}
              value={a.text}
              disabled={a.submitted}
              onChange={(e) => set({ text: e.target.value })}
              placeholder="Write it your way. Informal language and voice typing are fine."
            />
          </>
        ) : (
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="lead" style={{ marginBottom: "0.6rem" }}>
              {q.lead}
            </legend>
            <ul className="options">
              {q.options.map((o, k) => {
                const state = a.submitted ? (k === q.correct ? "right" : k === a.chosen ? "wrong" : "") : "";
                return (
                  <li key={k}>
                    <label className={`option ${state}`}>
                      <input type="radio" name={`q${i}`} checked={a.chosen === k} disabled={a.submitted} onChange={() => set({ chosen: k })} />
                      <span className="letter" aria-hidden="true">
                        {letters[k]}
                      </span>
                      <span>
                        {o.text}
                        {a.submitted && (k === q.correct || k === a.chosen) && <span className="opt-why"> {o.why}</span>}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </fieldset>
        )}

        <fieldset className="confidence" disabled={a.submitted}>
          <legend>How sure are you?</legend>
          {(["C", "U", "G"] as Confidence[]).map((c) => (
            <label key={c} className={`conf-${c}`}>
              <input type="radio" name={`conf-${i}`} checked={a.confidence === c} onChange={() => set({ confidence: c })} />
              <span className="conf-mark" aria-hidden="true">
                {confidenceMark[c]}
              </span>
              <span className="conf-text">
                <span className="conf-name">{confidenceLabels[c]}</span>
                <span className="conf-meaning">{confidenceMeaning[c]}</span>
              </span>
            </label>
          ))}
          <p className="conf-note">A guess that turns out right still counts as not yet secure. A confident wrong answer brings the topic back tomorrow.</p>
        </fieldset>

        {!a.submitted && (
          <div>
            <button type="submit" className="btn" disabled={!a.confidence || (isOpen(q) ? a.text.trim().length === 0 : a.chosen === null)}>
              Check my answer
            </button>
            <p className="level-hint" style={{ marginTop: "0.5rem" }}>
              No hints before you answer. Choose your confidence first.
            </p>
          </div>
        )}
      </form>

      {a.submitted && (
        <div className="feedback" style={{ maxWidth: "52rem", marginTop: "1.25rem" }} role="region" aria-label="Feedback">
          {isOpen(q) ? (
            <OpenFeedback q={q} a={a} set={set} suggested={suggested} />
          ) : (
            <SbaFeedback q={q} a={a} />
          )}
          <div>
            <button type="button" className="btn" onClick={goNext} disabled={!readyForNext}>
              {i < 4 ? "Next question" : "See my result"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function OpenFeedback({ q, a, set, suggested }: { q: OpenQuestion; a: Answer; set: (p: Partial<Answer>) => void; suggested: (t: boolean[]) => number }) {
  const got = q.keyPoints.filter((_, k) => a.ticks[k]);
  const missed = q.keyPoints.filter((_, k) => !a.ticks[k]);
  const toggle = (k: number) => {
    const ticks = a.ticks.map((t, j) => (j === k ? !t : t));
    const score = suggested(ticks);
    set({ ticks, score, errorType: score === 1 ? "" : a.errorType || (q.kind === "mechanism" ? "mechanism" : "discrimination") });
  };
  return (
    <>
      {q.answerLabel && (
        <p className="verdict ok" style={{ color: "var(--ink)" }}>
          Answer: {q.answerLabel}
        </p>
      )}
      <div>
        <p style={{ fontWeight: 700 }}>Tick each point your answer included. Meaning matters, not wording.</p>
        <ul className="checklist">
          {q.keyPoints.map((p, k) => (
            <li key={k}>
              <label>
                <input type="checkbox" checked={a.ticks[k]} onChange={() => toggle(k)} />
                {p}
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className="score-row" role="group" aria-label="Your understanding score">
        <span style={{ fontWeight: 700 }}>Score:</span>
        {[1, 0.5, 0].map((s) => (
          <button
            key={s}
            type="button"
            className="btn ghost small"
            aria-pressed={a.score === s}
            onClick={() => set({ score: s, errorType: s === 1 ? (a.confidence === "G" ? "guessing" : "") : a.errorType || (q.kind === "mechanism" ? "mechanism" : "discrimination") })}
          >
            {s}
          </button>
        ))}
        <span className="level-hint">Suggested from your ticks: {suggested(a.ticks)}</span>
      </div>
      {a.score === null && <p className="level-hint">Choose a score to see your feedback and continue.</p>}
      <dl>
        {a.score !== null && (
        <div>
          <dt>What you got right</dt>
          <dd>{got.length ? got.join("; ") : "None of the key points yet."}</dd>
        </div>
        )}
        {a.score !== null && missed.length > 0 && (
          <div>
            <dt>The exact gap</dt>
            <dd>{missed.join("; ")}</dd>
          </div>
        )}
        <div>
          <dt>The missing link, in full</dt>
          <dd>{q.model}</dd>
        </div>
      </dl>
      <p className="rule">Rule for next time: {q.rule}</p>
      {a.score !== null && a.score < 1 && (
        <ErrorPicker value={a.errorType} onChange={(e) => set({ errorType: e })} />
      )}
    </>
  );
}

function SbaFeedback({ q, a }: { q: SbaQuestion; a: Answer }) {
  const right = a.chosen === q.correct;
  const chosen = a.chosen !== null ? q.options[a.chosen] : null;
  return (
    <>
      <p className={`verdict ${right ? "ok" : "no"}`}>{right ? "Correct" : `Not quite. The answer is ${letters[q.correct]}.`}</p>
      <dl>
        <div>
          <dt>What you got right</dt>
          <dd>{right ? q.options[q.correct].why : "You committed to an answer before seeing hints, which is what makes the feedback useful."}</dd>
        </div>
        {!right && chosen && (
          <div>
            <dt>The exact error</dt>
            <dd>{chosen.why}</dd>
          </div>
        )}
        <div>
          <dt>{right ? "Why it works" : "The missing link"}</dt>
          <dd>{q.explanation}</dd>
        </div>
        {(!right || a.errorType) && (
          <div>
            <dt>Error type</dt>
            <dd>{a.errorType ? `${a.errorType} (${errorHelp[a.errorType as ErrorType]})` : "none"}</dd>
          </div>
        )}
      </dl>
      {right && a.confidence === "G" && (
        <p className="card">You guessed correctly. Say the mechanism in your own words before moving on: why are the other options worse?</p>
      )}
      {!right && a.confidence === "C" && <p className="card">Confidently wrong. This topic will come back for review tomorrow.</p>}
      <p className="rule">Rule for next time: {q.rule}</p>
    </>
  );
}

function ErrorPicker({ value, onChange }: { value: string; onChange: (e: ErrorType) => void }) {
  return (
    <div>
      <label htmlFor="err" style={{ fontWeight: 700, display: "block", marginBottom: "0.4rem" }}>
        What kind of error was it?
      </label>
      <select id="err" value={value} onChange={(e) => onChange(e.target.value as ErrorType)}>
        {errorTypes.map((t) => (
          <option key={t} value={t}>
            {t}: {errorHelp[t]}
          </option>
        ))}
      </select>
    </div>
  );
}
