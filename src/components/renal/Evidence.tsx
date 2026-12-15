"use client";

import { createContext, Fragment, useContext, useId, useState, type ReactNode } from "react";
import Equation from "@/components/Equation";
import { claim, claimNumber, evidenceFor } from "@/lib/evidence";
import type { Para } from "@/content/renal/lesson";

/** Only one evidence note is open at a time, so notes never stack. */
const OpenNote = createContext<{ open: string | null; setOpen: (k: string | null) => void }>({ open: null, setOpen: () => {} });

export function EvidenceProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<string | null>(null);
  return <OpenNote.Provider value={{ open, setOpen }}>{children}</OpenNote.Provider>;
}

const assessmentLabel: Record<string, string> = {
  supported: "Source read: supports the claim",
  "partly supported": "Source read: supports part of the claim",
  "not yet checked": "Not yet checked against the source",
};

/** Turns "P_GC" into P with a GC subscript. */
export function Symbolic({ text }: { text: string }) {
  const parts = text.split(/([A-Za-zπσ]_[A-Za-z]+)/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^([A-Za-zπσ])_([A-Za-z]+)$/);
        return m ? (
          <Fragment key={i}>
            <i>{m[1]}</i>
            <sub>{m[2]}</sub>
          </Fragment>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}

export function Markers({ refs, scope }: { refs?: string[]; scope: string }) {
  const { open, setOpen } = useContext(OpenNote);
  const uid = useId();
  if (!refs?.length) return null;
  const key = (id: string) => `${scope}:${id}`;
  const current = refs.find((id) => open === key(id));
  return (
    <>
      {refs.map((id) => {
        const k = key(id);
        const expanded = open === k;
        return (
          <button
            key={id}
            type="button"
            className="cite"
            aria-expanded={expanded}
            aria-controls={`${uid}-note`}
            aria-label={`Evidence for claim ${claimNumber(id)} (${id})`}
            onClick={() => setOpen(expanded ? null : k)}
          >
            {claimNumber(id)}
          </button>
        );
      })}
      <span id={`${uid}-note`} className="cite-note-slot">
        {current && <EvidenceNote id={current} onClose={() => setOpen(null)} />}
      </span>
    </>
  );
}

function EvidenceNote({ id, onClose }: { id: string; onClose: () => void }) {
  const c = claim(id);
  const ev = evidenceFor(id);
  return (
    <span className="cite-note" role="note" aria-label={`Evidence for ${id}`}>
      <span className="cite-note-head">
        <span className="cite-id">{id}</span>
        <button type="button" className="text-button" onClick={onClose}>
          Close
        </button>
      </span>
      <span className="cite-claim">{c.text}</span>
      {ev.map((e, i) => (
        <span key={i} className="cite-source">
          <a href={e.source.url} target="_blank" rel="noreferrer">
            {e.source.title}
          </a>
          <span className="cite-meta">
            {e.source.issuer}
            {e.locator ? `. Location: ${e.locator}.` : ". Location not yet recorded."}
          </span>
          {e.rationale && <span className="cite-meta">What it supports: {e.rationale}</span>}
          <span className="cite-meta">
            {assessmentLabel[e.assessment] ?? e.assessment}. Opened {e.source.accessed}
            {e.source.status === "inaccessible" ? " (could not be read)" : ""}. Clinical review: pending.
          </span>
        </span>
      ))}
      <a className="cite-index" href={`#src-${ev[0]?.source.id}`}>
        See everything that uses this source
      </a>
    </span>
  );
}

export function Paras({ paras, scope }: { paras: Para[]; scope: string }) {
  return (
    <>
      {paras.map((p, i) => (
        <Fragment key={i}>
          <p>
            <Symbolic text={p.text} />
            <Markers refs={p.refs} scope={`${scope}-${i}`} />
          </p>
          {p.tex && (
            <div className="equation">
              <Equation tex={p.tex} />
            </div>
          )}
        </Fragment>
      ))}
    </>
  );
}
