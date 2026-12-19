"use client";

import Link from "next/link";
import { useState } from "react";
import type { Level } from "@/content/gastro/types";
import type { ConditionLink, LinkGraph } from "@/content/links";
import { linkKindLabel } from "@/content/links/types";
import { useBranchSeen, useConnections } from "@/lib/useLocal";

const predictPrompt: Record<Level, string> = {
  beginner: "Before you look: what do you think could go wrong next from here?",
  student: "Before you look: name one route you would expect from this step, and one you might miss.",
  advanced: "Before you look: list the routes from this step, typical and atypical, and what you would see first in each.",
};

/**
 * A branch point: shown under a mechanism step from which other conditions can
 * arise. The learner predicts, reveals the typical and atypical routes, then
 * keeps going, follows a route into the next condition, or saves the connection.
 */
export default function BranchPoint({
  graph,
  step,
  level,
}: {
  graph: LinkGraph;
  step: string;
  level: Level;
}) {
  const from = graph.root;
  const links = graph.links.filter((l) => l.from === from && l.step === step);
  const key = `${from}|${step}`;
  const [seen, markSeen] = useBranchSeen();
  const [saved, save, remove, connId] = useConnections();
  const firstPass = !seen[key];
  const [open, setOpen] = useState<boolean | null>(null);
  const isOpen = open ?? firstPass;
  const [guess, setGuess] = useState("");
  // Beginners see the routes straight away; a learner who has been here before is not asked to predict again.
  const [revealed, setRevealed] = useState(level === "beginner" || !firstPass);
  if (!links.length) return null;

  const reveal = () => {
    setOpen(true);
    setRevealed(true);
    markSeen(key);
  };
  const close = () => {
    setOpen(false);
    markSeen(key);
  };
  const n = links.length;
  const typical = links.filter((l) => l.route !== "atypical");
  const atypical = links.filter((l) => l.route === "atypical");

  const item = (l: ConditionLink) => {
    const to = graph.nodes[l.to];
    if (!to) return null;
    const id = connId(l);
    const isSaved = Boolean(saved[id]);
    return (
      <li key={id} className={`bp-route lk-${l.kind}`}>
        <p className="bp-route-head">
          <span className="bp-kind">{linkKindLabel[l.kind]}</span>
          <b>{to.name}</b>
        </p>
        <p>{level === "beginner" ? l.plain : l.via}</p>
        {l.watch && level !== "beginner" && (
          <p className="bp-watch">
            <b>Watch for:</b> {l.watch}
          </p>
        )}
        {l.caveat && level === "advanced" && <p className="bp-caveat">{l.caveat}</p>}
        <div className="bp-actions">
          <Link className="btn ghost" href={`${to.href}?from=${encodeURIComponent(from)}&step=${encodeURIComponent(step)}#mechanism`}>
            Follow this route
          </Link>
          <button
            type="button"
            className="btn ghost"
            aria-pressed={isSaved}
            onClick={() => (isSaved ? remove(id) : save({ from, step, to: l.to }))}
          >
            {isSaved ? "Saved to my connections" : "Save the connection"}
          </button>
        </div>
      </li>
    );
  };

  return (
    <section className={`branch-point${isOpen ? " open" : ""}`} aria-label="Branch point">
      <p className="bp-kicker">Branch point</p>
      <p className="bp-lead">
        From here, {n === 1 ? "one other condition" : `${n} other conditions`} can arise.
      </p>
      {!isOpen ? (
        <button type="button" className="btn ghost" onClick={() => setOpen(true)}>
          Show {n === 1 ? "the route" : `the ${n} routes`} from here
        </button>
      ) : !revealed ? (
        <div className="bp-predict">
          <label htmlFor={`bp-guess-${step}`}>{predictPrompt[level]}</label>
          <textarea
            id={`bp-guess-${step}`}
            rows={2}
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Optional, not marked. Spelling does not matter."
          />
          <div className="bp-actions">
            <button type="button" className="btn" onClick={reveal}>
              Reveal the routes
            </button>
            <button type="button" className="btn ghost" onClick={close}>
              Keep going
            </button>
          </div>
        </div>
      ) : (
        <>
          {guess.trim() && (
            <p className="bp-yours">
              <b>Your guess:</b> {guess}
            </p>
          )}
          {typical.length > 0 && (
            <div className="bp-group">
              <h4>Typical</h4>
              <ul>{typical.map(item)}</ul>
            </div>
          )}
          {atypical.length > 0 && (
            <div className="bp-group bp-atypical">
              <h4>
                Atypical <span>rarer, easy to miss</span>
              </h4>
              <ul>{atypical.map(item)}</ul>
            </div>
          )}
          <p className="bp-note">
            Typical and atypical are a teaching grouping, not measured frequencies. Every route is a draft awaiting clinical review.
          </p>
          <div className="bp-actions">
            <button type="button" className="btn" onClick={close}>
              Keep going
            </button>
          </div>
        </>
      )}
    </section>
  );
}
