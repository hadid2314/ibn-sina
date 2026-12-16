"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { allEntries, conditionsIn, entrySystems, getSystem, hasStudyPage, hrefFor, mlaName, presentationsIn, systems } from "@/content/mla";
import Icon from "./Icon";
import { BubbleStage } from "./Depth";

/** Choose a body system, or search every condition and presentation at once. */
export default function SystemsHome() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const hits = useMemo(() => {
    if (q.length < 2) return [];
    return allEntries
      .filter((e) => q.split(/\s+/).every((w) => `${e.title} ${mlaName(e)}`.toLowerCase().includes(w)))
      .slice(0, 40);
  }, [q]);
  const nConditions = allEntries.filter((e) => e.kind === "condition").length;
  const nPresentations = allEntries.length - nConditions;

  return (
    <>
      <div className="wrap ex-hero">
        <div className="hero-centre">
          <BubbleStage icon="body" size="md" />
          <h1>Choose a system</h1>
          <p className="lede" style={{ marginTop: "1rem" }}>
            Every condition and presentation that UK medical graduates are expected to know, filed by body system. Pick a system, then start from a condition or from a presentation.
          </p>
          <p className="meta">
            {systems.length} systems, {nConditions} conditions and {nPresentations} presentations. Pages without a full study page are outlines for now.
          </p>
        </div>
      </div>

      <div className="controls">
        <div className="wrap">
          <div className="search">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <label htmlFor="sq" className="sr-only">
              Search every condition and presentation
            </label>
            <input id="sq" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search everything: asthma, chest pain, sepsis" autoComplete="off" />
          </div>
        </div>
      </div>

      <main id="main" className="wrap grid-section">
        {q.length >= 2 ? (
          <section aria-labelledby="hits-h">
            <h2 id="hits-h">
              Results <small>{hits.length === 40 ? "first 40" : hits.length}</small>
            </h2>
            <p className="sr-only" aria-live="polite">
              {hits.length} results
            </p>
            {hits.length === 0 ? (
              <div className="empty">
                <p>Nothing matches “{query}”. Try one word, such as “cough” or “thyroid”.</p>
              </div>
            ) : (
              <ul className="mlist">
                {hits.map((e) => (
                  <li key={`${e.kind}-${e.slug}`}>
                    <Link href={hrefFor(e)} className="mrow">
                      <span className={`tag${e.kind === "presentation" ? " pres" : ""}`}>{e.kind === "condition" ? "Condition" : "Presentation"}</span>
                      <b>{mlaName(e)}</b>
                      <small>{entrySystems(e).map((s) => getSystem(s)?.short).join(", ")}</small>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ) : (
          <ul className="systems-grid">
            {systems.map((s) => {
              const c = conditionsIn(s.slug);
              const p = presentationsIn(s.slug);
              const studies = [...c, ...p].filter((e) => hasStudyPage(e.slug)).length;
              return (
                <li key={s.slug}>
                  <Link href={`/systems/${s.slug}`} className="system-tile" data-tilt>
                    <span className="icon-well">
                      <Icon name={s.icon} size={48} />
                    </span>
                    <span className="system-text">
                      <h2>{s.short}</h2>
                      <small>
                        {c.length} conditions, {p.length} presentations
                        {studies ? `, ${studies} study pages` : ""}
                      </small>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </main>
    </>
  );
}
