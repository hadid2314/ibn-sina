"use client";

import Link from "next/link";
import { useState } from "react";
import { displayName, getEntry } from "@/content/gastro/catalogue";
import { studySlugs } from "@/content/gastro/topics/slugs";
import { useProgress, useToday } from "@/lib/useLocal";
import { clearProgress, isDue, nextTopic, ragLabel } from "@/lib/progress";

/** Revision records kept in this browser, with export and a two-step clear. */
export default function ProgressView() {
  const progress = useProgress();
  const [confirming, setConfirming] = useState(false);
  const rows = Object.values(progress.topics).sort((a, b) => a.nextReview.localeCompare(b.nextReview));
  const on = useToday();
  const next = on ? nextTopic(progress, studySlugs, on) : null;
  const nextEntry = next ? getEntry(next.slug) : undefined;

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ibn-sina-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main id="main" className="wrap" style={{ paddingBlock: "clamp(2rem, 1rem + 3vw, 4rem) 5rem" }}>
      <h1 style={{ fontSize: "clamp(2.75rem, 1.5rem + 4.5vw, 5rem)" }}>My progress</h1>
      <p className="panel-intro" style={{ marginTop: "0.8rem" }}>
        Stored only in this browser on this device. Nothing is sent anywhere. Scores are from the five-question sets: Green 4 to 5, Amber 3 to 3.5, Red 0 to 2.5. A Green is provisional until you pass a delayed review.
      </p>

      {nextEntry && next && (
        <div className="up-next" style={{ maxWidth: "40rem", marginBottom: "2rem" }}>
          <h2>Up next for you</h2>
          <Link className="next-title" href={`/gastro/${nextEntry.slug}#overview`}>
            {displayName(nextEntry)}
          </Link>
          <p className="reason">{next.reason}</p>
        </div>
      )}

      {rows.length === 0 ? (
        <div className="empty">
          <h2 style={{ fontSize: "1.75rem" }}>No attempts yet</h2>
          <p style={{ marginTop: "0.5rem" }}>Open a study page and finish its five questions to see your rating and review dates here.</p>
          <Link className="btn" href="/systems" style={{ marginTop: "1rem" }}>
            Go to the explorer
          </Link>
        </div>
      ) : (
        <div className="table-scroll">
          <table>
            <caption className="sr-only">Your revision records</caption>
            <thead>
              <tr>
                <th scope="col">Topic</th>
                <th scope="col">Rating</th>
                <th scope="col">Last score</th>
                <th scope="col">SBA accuracy</th>
                <th scope="col">Main error</th>
                <th scope="col">Last review</th>
                <th scope="col">Next review</th>
                <th scope="col">Delayed retrieval</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const e = getEntry(r.slug);
                const last = r.attempts[r.attempts.length - 1];
                const totalSba = r.attempts.reduce((s, a) => s + a.sbaCorrect, 0);
                const delayed = r.attempts.filter((a) => a.delayed);
                return (
                  <tr key={r.slug}>
                    <td>
                      <Link href={`/gastro/${r.slug}#practice`}>{e ? displayName(e) : r.slug}</Link>
                      {r.safetyFlag && <div style={{ color: "var(--crimson)", fontWeight: 700 }}>Safety point to revisit</div>}
                    </td>
                    <td>
                      <span className={`rag ${r.rag}`}>{ragLabel[r.rag]}</span>
                      {r.provisional && <div className="level-hint">provisional</div>}
                    </td>
                    <td className="num">{last.understanding}/5</td>
                    <td className="num">
                      {totalSba}/{r.attempts.length * 3}
                    </td>
                    <td>{r.mainError ?? "none"}</td>
                    <td className="num">{r.lastReview}</td>
                    <td className="num">
                      {r.nextReview}
                      {(on !== null && isDue(r, on)) && <div style={{ fontWeight: 700, color: "var(--rose)" }}>due</div>}
                    </td>
                    <td className="num">{delayed.length ? `${delayed[delayed.length - 1].understanding}/5` : "not yet"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="mech-controls" style={{ marginTop: "2rem" }}>
        <button type="button" className="btn ghost" onClick={exportJson} disabled={rows.length === 0}>
          Export as a file
        </button>
        {!confirming ? (
          <button type="button" className="btn ghost" onClick={() => setConfirming(true)} disabled={rows.length === 0}>
            Clear all progress
          </button>
        ) : (
          <>
            <span>Delete every record in this browser? This cannot be undone.</span>
            <button
              type="button"
              className="btn"
              style={{ background: "var(--crimson)", borderColor: "var(--crimson)" }}
              onClick={() => {
                clearProgress();
                setConfirming(false);
              }}
            >
              Yes, clear it
            </button>
            <button type="button" className="btn ghost" onClick={() => setConfirming(false)}>
              Keep my progress
            </button>
          </>
        )}
      </div>
    </main>
  );
}
