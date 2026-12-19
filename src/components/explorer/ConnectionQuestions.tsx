"use client";

import { useState } from "react";
import type { ConnectionQuestion } from "@/content/links/questions";

const letters = ["A", "B", "C", "D", "E"];

function One({ q, n, onFollow }: { q: ConnectionQuestion; n: number; onFollow: (step: string) => void }) {
  const [chosen, setChosen] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  return (
    <form
      className="question card cq"
      onSubmit={(e) => {
        e.preventDefault();
        if (chosen !== null) setChecked(true);
      }}
    >
      <p className="q-type">
        Connection {n} · {q.route === "typical" ? "typical route" : "atypical route"}
      </p>
      <p className="stem">{q.stem}</p>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="lead" style={{ marginBottom: "0.6rem" }}>
          {q.lead}
        </legend>
        <ul className="options">
          {q.options.map((o, k) => {
            const state = checked ? (k === q.correct ? "right" : k === chosen ? "wrong" : "") : "";
            return (
              <li key={k}>
                <label className={`option ${state}`}>
                  <input type="radio" name={q.id} checked={chosen === k} disabled={checked} onChange={() => setChosen(k)} />
                  <span className="letter" aria-hidden="true">
                    {letters[k]}
                  </span>
                  <span>
                    {o.text}
                    {checked && (k === q.correct || k === chosen) && <span className="opt-why"> {o.why}</span>}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>
      <div className="bp-actions">
        {!checked ? (
          <button type="submit" className="btn" disabled={chosen === null}>
            Check
          </button>
        ) : (
          <>
            <p className="level-hint" role="status">
              {chosen === q.correct ? "Right." : "Not this time."} Explain the branch to yourself in one sentence before moving on.
            </p>
            <button type="button" className="btn ghost" onClick={() => onFollow(q.link.step)}>
              See the step on the mechanism
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setChosen(null);
                setChecked(false);
              }}
            >
              Try again
            </button>
          </>
        )}
      </div>
    </form>
  );
}

/** Unscored questions that ask which mechanism step branched into another condition. */
export default function ConnectionQuestions({ questions, onFollow }: { questions: ConnectionQuestion[]; onFollow: (step: string) => void }) {
  if (!questions.length) return null;
  return (
    <section className="cq-set" aria-labelledby="cq-head">
      <h2 id="cq-head">Connection questions</h2>
      <p className="panel-intro">
        Not scored. Each asks which step in the mechanism has branched into another condition. Cases are fictional; the questions are teaching drafts awaiting clinical review.
      </p>
      <div className="stack">
        {questions.map((q, i) => (
          <One key={q.id} q={q} n={i + 1} onFollow={onFollow} />
        ))}
      </div>
    </section>
  );
}
