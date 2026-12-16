"use client";

import { useState } from "react";
import type { Enquiry as EnquiryData, Settledness } from "@/content/gastro/types";
import { useNotebook } from "@/lib/useLocal";
import { useLevelCtx } from "./LevelContext";
import { LevelText } from "./Levelled";
import ClaimChips from "./ClaimChips";

export const settledName: Record<Settledness, string> = {
  established: "Established",
  emerging: "Emerging evidence",
  debated: "Debated",
  unknown: "Still unknown",
};
const settledHint: Record<Settledness, string> = {
  established: "Well supported and widely accepted. The answer is known; it is hidden here only so you can try first.",
  emerging: "Newer evidence points one way, but it is not settled.",
  debated: "Serious explanations disagree.",
  unknown: "An open research question. Nobody knows the full answer yet.",
};

/**
 * The Ibn Sina enquiry: observe, ask why, try an explanation, then compare.
 * Notes stay in this browser only.
 */
export default function Enquiry({ enquiry, slug, onClaim }: { enquiry: EnquiryData; slug: string; onClaim: (id: string) => void }) {
  const { level } = useLevelCtx();
  const [open, setOpen] = useState<Set<number>>(new Set());
  const [notes, setNote] = useNotebook();
  const showClaims = level !== "beginner";

  return (
    <div className="enquiry stack">
      <p className="enquiry-opening">{enquiry.opening}</p>
      <ul className="settled-key" aria-label="How settled each answer is">
        {(Object.keys(settledName) as Settledness[]).map((s) => (
          <li key={s}>
            <span className={`settled s-${s}`}>{settledName[s]}</span> {settledHint[s]}
          </li>
        ))}
      </ul>
      <ol className="enquiry-list">
        {enquiry.questions.map((q, i) => {
          const key = `${slug}:${i}`;
          const isOpen = open.has(i);
          return (
            <li key={q.question} className="card enquiry-q">
              <div className="enquiry-head">
                <span className={`settled s-${q.status}`}>{settledName[q.status]}</span>
              </div>
              <h3>{q.question}</h3>
              <label className="sr-only" htmlFor={`note-${i}`}>
                Your explanation (saved in this browser only)
              </label>
              <textarea
                id={`note-${i}`}
                rows={2}
                value={notes[key] ?? ""}
                onChange={(e) => setNote(key, e.target.value)}
                placeholder="Your explanation first. What would you expect to see if you were right?"
              />
              {!isOpen ? (
                <div>
                  <button type="button" className="btn ghost small" onClick={() => setOpen((s) => new Set(s).add(i))}>
                    Compare with our explanation
                  </button>
                </div>
              ) : (
                <div className="enquiry-answer">
                  <LevelText text={q.answer} level={level} />
                  {q.discriminate && level !== "beginner" && (
                    <p>
                      <b>What would tell the explanations apart:</b> {q.discriminate}
                    </p>
                  )}
                  {q.limits && (
                    <p>
                      <b>Where this runs out:</b> {q.limits}
                    </p>
                  )}
                  {showClaims && <ClaimChips ids={q.claims} onOpen={onClaim} />}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {enquiry.discovery && (
        <section className="card discovery">
          <p className="kind-label">
            Discovery <span className={`settled s-${enquiry.discovery.status}`}>{settledName[enquiry.discovery.status]}</span>
          </p>
          <h3>{enquiry.discovery.title}</h3>
          <p>{enquiry.discovery.body}</p>
          {showClaims && <ClaimChips ids={enquiry.discovery.claims} onOpen={onClaim} />}
        </section>
      )}
      <p className="level-hint">
        Your explanations are saved in this browser only, so you can come back to them. Part of The Ibn Sina Method; the questions are this project&rsquo;s own and are not attributed to Ibn Sina.
      </p>
    </div>
  );
}
