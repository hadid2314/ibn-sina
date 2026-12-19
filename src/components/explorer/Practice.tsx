"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ErrorType, SbaQuestion, TopicPage } from "@/content/gastro/types";
import type { QuickQuestion, QuickSet } from "@/content/gastro/topics/quick";
import { studySlugs } from "@/content/gastro/topics/slugs";
import { confidenceLabels, loadProgress, nextTopic, ragLabel, recordAttempt, type AnswerRecord, type Confidence, type TopicRecord } from "@/lib/progress";
import { topicLink } from "@/lib/topicLink";
import ScoreRing from "./ScoreRing";

const qTitles = ["Rebuild the mechanism", "Recognise the case", "Investigation or interpretation", "Management", "Tell them apart"];
const confidenceKeys: Record<string, Confidence> = { s: "C", u: "U", g: "G" };
const letters = ["A", "B", "C", "D", "E"];

type Option = { text: string; why: string; errorType?: ErrorType };
type Item = {
  title: string;
  stem: string;
  lead: string;
  chain?: (string | null)[];
  options: Option[];
  correct: number;
  explanation: string;
  rule: string;
  safetyCritical?: boolean;
};
type Answer = { chosen: number | null; confidence: Confidence | null };

const fromSba = (title: string, q: SbaQuestion): Item => ({ title, stem: q.stem, lead: q.lead, options: q.options, correct: q.correct, explanation: q.explanation, rule: q.rule, safetyCritical: q.safetyCritical });
const fromQuick = (title: string, stem: string, model: string, rule: string, q: QuickQuestion): Item => ({ title, stem, lead: q.lead, chain: q.chain, options: q.options, correct: q.correct, explanation: model, rule });

const blank = (): Answer[] => Array.from({ length: 5 }, () => ({ chosen: null, confidence: null }));

/**
 * The five assessed questions. Every one is a single tap, then a confidence tap that
 * locks the answer in and marks it at once. No typing and no self-marking.
 */
export default function Practice({ topic, quick }: { topic: TopicPage; quick: QuickSet }) {
  const { q1, q2, q3, q4, q5 } = topic.questions;
  const items: Item[] = [
    fromQuick(qTitles[0], q1.stem, q1.model, q1.rule, quick.q1),
    fromQuick(qTitles[1], q2.stem, q2.model, q2.rule, quick.q2),
    fromSba(qTitles[2], q3),
    fromSba(qTitles[3], q4),
    fromSba(qTitles[4], q5),
  ];
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(blank);
  const [saved, setSaved] = useState<{ record: TopicRecord; verified: boolean } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);

  const a = answers[i];
  const item = items[i];
  const done = a ? a.confidence !== null : false;

  const set = (patch: Partial<Answer>) => setAnswers((all) => all.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const focusHeading = () => requestAnimationFrame(() => heading.current?.focus({ preventScroll: false }));

  const choose = (k: number) => {
    if (done) return;
    set({ chosen: k });
  };
  const lockIn = (c: Confidence) => {
    if (done || a.chosen === null) return;
    set({ confidence: c });
    requestAnimationFrame(() => nextBtn.current?.focus());
  };

  const finish = (all: Answer[]) => {
    const records: AnswerRecord[] = all.map((x, k) => {
      const right = x.chosen === items[k].correct;
      const errorType = right ? (x.confidence === "G" ? "guessing" : undefined) : (x.chosen !== null ? items[k].options[x.chosen].errorType : undefined) ?? (k === 0 ? "mechanism" : k === 1 ? "discrimination" : "knowledge");
      return { q: (k + 1) as AnswerRecord["q"], score: right ? 1 : 0, confidence: x.confidence ?? "G", errorType, safetyCritical: k >= 2 ? Boolean(items[k].safetyCritical) : undefined };
    });
    const record = recordAttempt(topic.slug, records);
    const check = loadProgress().topics[topic.slug];
    setSaved({ record, verified: Boolean(check && check.attempts.length === record.attempts.length) });
  };

  const goNext = useCallback(() => {
    if (i < 4) setI(i + 1);
    else {
      finish(answers);
      setI(5);
    }
    focusHeading();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, answers]);

  const restart = () => {
    setAnswers(blank());
    setSaved(null);
    setI(0);
    focusHeading();
  };

  // Keyboard: A to E choose, S / U / G lock in with a confidence, Enter or N moves on.
  useEffect(() => {
    if (i > 4) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.metaKey || e.ctrlKey || e.altKey || (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))) return;
      if (!document.getElementById("practice-root")?.offsetParent) return;
      const key = e.key.toLowerCase();
      if (!done) {
        const idx = letters.findIndex((l) => l.toLowerCase() === key);
        if (idx >= 0 && idx < item.options.length) {
          e.preventDefault();
          choose(idx);
          return;
        }
        if (confidenceKeys[key] && a.chosen !== null) {
          e.preventDefault();
          lockIn(confidenceKeys[key]);
        }
      } else if (key === "n") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (i === 5 && saved) {
    const r = saved.record;
    const last = r.attempts[r.attempts.length - 1];
    const right = last.answers.filter((x) => x.score === 1).length;
    const pct = Math.round((last.understanding / 5) * 100);
    const sureWrong = last.answers.filter((x) => x.score === 0 && x.confidence === "C").length;
    const luckyGuess = last.answers.filter((x) => x.score === 1 && x.confidence !== "C").length;
    const next = nextTopic(loadProgress(), studySlugs.filter((s) => s !== topic.slug).concat(topic.slug));
    const nextLink = next && next.slug !== topic.slug ? topicLink(next.slug) : null;
    return (
      <div id="practice-root" className="result-card">
        <h3 ref={heading} tabIndex={-1} className="sr-only">
          Result
        </h3>
        <div className="result-top">
          <ScoreRing pct={pct} rag={r.rag} size={148} />
          <div className="result-words">
            <p className="result-count">
              <b className="num">{right}</b> of 5 right
            </p>
            <p className="result-sub">
              <span className={`rag ${r.rag}`}>{ragLabel[r.rag]}</span>
              {r.provisional ? " Provisional until your next review." : last.delayed ? " A delayed review." : ""}
            </p>
            <p className="result-sub">
              Next review <b className="num">{r.nextReview}</b>
            </p>
          </div>
        </div>

        <ol className="answer-strip" aria-label="Each question">
          {last.answers.map((x, k) => (
            <li key={k} className={x.score === 1 ? "ok" : "no"}>
              <span className="as-q">Q{k + 1}</span>
              <span className="as-mark" aria-hidden="true">{x.score === 1 ? "✓" : "✗"}</span>
              <span className="sr-only">{x.score === 1 ? "right" : "wrong"},</span>
              <span className={`as-conf conf-${x.confidence}`}>{confidenceLabels[x.confidence]}</span>
            </li>
          ))}
        </ol>

        {(sureWrong > 0 || luckyGuess > 0) && (
          <p className="result-note">
            {sureWrong > 0 && `${sureWrong} sure but wrong: this topic comes back tomorrow. `}
            {luckyGuess > 0 && `${luckyGuess} right without being sure: worth saying why out loud.`}
          </p>
        )}
        {r.safetyFlag && <p className="result-note warn">A safety-critical question was answered wrongly. This topic stays flagged for early review, whatever the score.</p>}

        <div className="mech-controls">
          {nextLink ? (
            <Link className="btn" href={`${nextLink.href}#overview`} autoFocus>
              Next up: {nextLink.name}
            </Link>
          ) : (
            <Link className="btn" href="/systems">
              Back to the explorer
            </Link>
          )}
          <button type="button" className="btn ghost" onClick={restart}>
            Try again
          </button>
          <Link className="btn ghost" href="/progress">
            My progress
          </Link>
        </div>
        <p className="level-hint">{saved.verified ? "Saved in this browser. Nothing is sent anywhere unless you sign in." : "This browser did not keep the record (storage may be blocked)."}</p>
      </div>
    );
  }

  const right = done && a.chosen === item.correct;
  const chosen = a.chosen !== null ? item.options[a.chosen] : null;

  return (
    <div id="practice-root">
      <ol className="q-progress" aria-label="Question progress">
        {items.map((_, k) => {
          const x = answers[k];
          const s = x.confidence === null ? null : x.chosen === items[k].correct ? 1 : 0;
          const cls = k === i ? "current" : s === 1 ? "done-1" : s === 0 ? "done-0" : "";
          return (
            <li key={k} className={cls} aria-current={k === i ? "step" : undefined}>
              Q{k + 1}
              <span className="sr-only">{s === null ? (k === i ? " current" : " not answered") : s === 1 ? " right" : " wrong"}</span>
            </li>
          );
        })}
      </ol>

      <div className="question">
        <p className="q-type">
          Q{i + 1}. {item.title}
        </p>
        <h3 ref={heading} tabIndex={-1} className="stem" style={{ fontFamily: "var(--body)", fontWeight: 400 }}>
          {item.stem}
        </h3>
        {item.chain && (
          <ol className="gap-chain" aria-label="The chain, with one link missing">
            {item.chain.map((c, k) => (
              <li key={k} className={c === null ? "gap" : ""}>
                {c === null ? (done ? <b>{item.options[item.correct].text}</b> : <span aria-label="missing link">?</span>) : c}
              </li>
            ))}
          </ol>
        )}
        <p className="lead" id={`lead-${i}`}>
          {item.lead}
        </p>
        <ul className="options tap" role="list" aria-labelledby={`lead-${i}`}>
          {item.options.map((o, k) => {
            const state = done ? (k === item.correct ? "right" : k === a.chosen ? "wrong" : "dim") : a.chosen === k ? "chosen" : "";
            return (
              <li key={k}>
                <button type="button" className={`option ${state}`} aria-pressed={a.chosen === k} disabled={done} onClick={() => choose(k)}>
                  <span className="letter" aria-hidden="true">
                    {letters[k]}
                  </span>
                  <span>
                    {o.text}
                    {done && (k === item.correct || k === a.chosen) && o.why && <span className="opt-why">{o.why}</span>}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {!done && (
          <div className="sure-row" role="group" aria-label="How sure are you? Choosing one checks your answer">
            <span className="sure-q">{a.chosen === null ? "Pick an answer, then say how sure you are." : "How sure are you?"}</span>
            {(["C", "U", "G"] as Confidence[]).map((c) => (
              <button key={c} type="button" className={`sure conf-${c}`} disabled={a.chosen === null} onClick={() => lockIn(c)}>
                {confidenceLabels[c]}
              </button>
            ))}
          </div>
        )}
      </div>

      {done && (
        <div className="feedback" style={{ marginTop: "1.25rem" }} role="region" aria-label="Feedback">
          <p className={`verdict ${right ? "ok" : "no"}`} aria-live="polite">
            {right ? "Correct" : `Not quite. The answer is ${letters[item.correct]}.`}
            <span className={`verdict-conf conf-${a.confidence}`}>You said: {confidenceLabels[a.confidence!]}</span>
          </p>
          {right && a.confidence === "G" && <p>Right, but a guess. Say why the other options are worse before moving on.</p>}
          {!right && a.confidence === "C" && <p>Sure but wrong. This topic will come back for review tomorrow.</p>}
          {!right && chosen && <p className="why-wrong">{chosen.why}</p>}
          <details className="why-more" open={!right}>
            <summary>{right ? "Show the full explanation" : "The full explanation"}</summary>
            <p>{item.explanation}</p>
          </details>
          <p className="rule">Rule for next time: {item.rule}</p>
          <div>
            <button ref={nextBtn} type="button" className="btn" onClick={goNext}>
              {i < 4 ? "Next question" : "See my score"}
            </button>
          </div>
        </div>
      )}
      <p className="level-hint key-hint">Keys: A to E to choose, S, U or G for how sure, N for next.</p>
    </div>
  );
}
