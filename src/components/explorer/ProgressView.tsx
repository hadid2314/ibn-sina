"use client";

import Link from "next/link";
import { useState } from "react";
import { studySlugs } from "@/content/gastro/topics/slugs";
import { useProgress, useToday } from "@/lib/useLocal";
import { clearProgress, confidenceLabels, isDue, nextTopic, ragLabel, summarise, type Confidence } from "@/lib/progress";
import { topicLink } from "@/lib/topicLink";
import ScoreRing from "./ScoreRing";

const confOrder: Confidence[] = ["C", "U", "G"];

/** Score, questions right and confidence, then one line per topic. Kept in this browser. */
export default function ProgressView() {
  const progress = useProgress();
  const [confirming, setConfirming] = useState(false);
  const on = useToday();
  const sum = summarise(progress, on ?? "");
  const rows = Object.values(progress.topics).sort(
    (a, b) => Number(on !== null && isDue(b, on)) - Number(on !== null && isDue(a, on)) || a.nextReview.localeCompare(b.nextReview),
  );
  const next = on ? nextTopic(progress, studySlugs, on) : null;
  const nextLink = next ? topicLink(next.slug) : null;

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main id="main" className="wrap prog" style={{ paddingBlock: "clamp(2rem, 1rem + 3vw, 4rem) 5rem" }}>
      <h1>My progress</h1>

      {rows.length === 0 ? (
        <div className="empty" style={{ marginTop: "1.5rem" }}>
          <h2 style={{ fontSize: "1.75rem" }}>Nothing yet</h2>
          <p style={{ marginTop: "0.5rem" }}>Answer the five questions on any study page. Your score and confidence show up here.</p>
          <Link className="btn" href="/systems" style={{ marginTop: "1rem" }}>
            Pick a topic
          </Link>
        </div>
      ) : (
        <>
          <section className="prog-hero" aria-label="Overall">
            <ScoreRing pct={sum.pct ?? 0} size={168} label="right" />
            <dl className="prog-stats">
              <div>
                <dt>Questions right</dt>
                <dd className="num">
                  {sum.right}
                  <small> / {sum.answered}</small>
                </dd>
              </div>
              <div>
                <dt>Topics done</dt>
                <dd className="num">{sum.topics}</dd>
              </div>
              <div>
                <dt>Due for review</dt>
                <dd className="num">{sum.due}</dd>
              </div>
            </dl>
          </section>

          <section className="prog-conf" aria-labelledby="conf-h">
            <h2 id="conf-h">How sure you were, and how often you were right</h2>
            <ul>
              {confOrder.map((c) => {
                const x = sum.byConfidence[c];
                const pct = x.n ? Math.round((x.right / x.n) * 100) : null;
                return (
                  <li key={c} className={`conf-${c}`}>
                    <span className="pc-name">{confidenceLabels[c]}</span>
                    <span className="pc-bar" aria-hidden="true">
                      <span style={{ width: `${pct ?? 0}%` }} />
                    </span>
                    <span className="pc-val num">{pct === null ? "none yet" : `${pct}% right`}</span>
                    <span className="pc-n num">
                      {x.right} of {x.n}
                    </span>
                  </li>
                );
              })}
            </ul>
            {sum.byConfidence.C.n > 0 && sum.byConfidence.C.right < sum.byConfidence.C.n && (
              <p className="level-hint">Answers you were sure about but got wrong come back the next day.</p>
            )}
          </section>

          {nextLink && next && (
            <Link className="prog-next" href={`${nextLink.href}#practice`}>
              <small>Up next · {next.reason}</small>
              <b>{nextLink.name}</b>
            </Link>
          )}

          <section aria-labelledby="topics-h">
            <h2 id="topics-h" className="prog-h2">
              Topics
            </h2>
            <ul className="prog-list">
              {rows.map((r) => {
                const t = topicLink(r.slug);
                const last = r.attempts[r.attempts.length - 1];
                const pct = Math.round((last.understanding / 5) * 100);
                const due = on !== null && isDue(r, on);
                return (
                  <li key={r.slug}>
                    <Link href={`${t.href}#practice`} className="pl-name">
                      {t.name}
                    </Link>
                    <span className={`pl-score num ${r.rag}`}>
                      {pct}%<small>{last.answers.filter((x) => x.score === 1).length}/5</small>
                    </span>
                    <span className="pl-dots" aria-label={last.answers.map((x, k) => `Q${k + 1} ${x.score === 1 ? "right" : "wrong"}, ${confidenceLabels[x.confidence]}`).join("; ")}>
                      {last.answers.map((x, k) => (
                        <span key={k} className={`dot ${x.score === 1 ? "ok" : "no"} conf-${x.confidence}`} title={`Q${k + 1}: ${x.score === 1 ? "right" : "wrong"}, ${confidenceLabels[x.confidence]}`}>
                          {x.confidence === "C" ? "S" : x.confidence}
                        </span>
                      ))}
                    </span>
                    <span className="pl-when">
                      {due ? <b className="due">Due now</b> : <>Review {r.nextReview}</>}
                      <span className="sr-only">, rated {ragLabel[r.rag]}</span>
                      {r.safetyFlag && <span className="pl-flag">Safety point</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="level-hint" style={{ marginTop: "0.6rem" }}>
              Dots: one per question, filled when right. S sure, U unsure, G guessing.
            </p>
          </section>
        </>
      )}

      <div className="prog-foot">
        <p className="level-hint">Kept in this browser. Signed-in readers also keep it in their account.</p>
        <div className="mech-controls">
          <button type="button" className="btn ghost small" onClick={exportJson} disabled={rows.length === 0}>
            Export
          </button>
          {!confirming ? (
            <button type="button" className="btn ghost small" onClick={() => setConfirming(true)} disabled={rows.length === 0}>
              Clear all
            </button>
          ) : (
            <>
              <span>Delete every record in this browser? This cannot be undone.</span>
              <button
                type="button"
                className="btn small"
                style={{ background: "var(--crimson)", borderColor: "var(--crimson)" }}
                onClick={() => {
                  clearProgress();
                  setConfirming(false);
                }}
              >
                Yes, clear it
              </button>
              <button type="button" className="btn ghost small" onClick={() => setConfirming(false)}>
                Keep it
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
