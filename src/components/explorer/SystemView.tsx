"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { conditionsIn, hasStudyPage, hrefFor, mlaHook, mlaName, presentationsIn, type MlaSystem } from "@/content/mla";
import { BubbleStage } from "./Depth";

type Row = { slug: string; title: string; gastro?: boolean };

/** One body system: its conditions and its presentations, conditions first. */
export default function SystemView({ system }: { system: MlaSystem }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | "condition" | "presentation">("all");
  const q = query.trim().toLowerCase();
  const match = (e: Row) => !q || q.split(/\s+/).every((w) => `${e.title} ${mlaName(e)}`.toLowerCase().includes(w));
  const conds = useMemo(() => conditionsIn(system.slug).filter(match), [system.slug, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const pres = useMemo(() => presentationsIn(system.slug).filter(match), [system.slug, q]); // eslint-disable-line react-hooks/exhaustive-deps
  const gastroSystem = system.slug === "gi" || system.slug === "liver";

  const list = (rows: Row[], k: "condition" | "presentation") => (
    <ul className="mtiles">
      {rows.map((e) => {
        const study = hasStudyPage(e.slug);
        const hook = mlaHook(e);
        return (
          <li key={e.slug}>
            <Link href={hrefFor(e)} className={`mtile${study ? " is-study" : ""}${k === "presentation" ? " pres" : ""}`}>
              <b>{mlaName(e)}</b>
              {hook && <small>{hook}</small>}
              <span className={study ? "tag" : "tag outline"}>{study ? "Study page" : "Outline"}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <div className="wrap ex-hero">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/systems">All systems</Link>
        </nav>
        <div className="hero-centre">
          <BubbleStage icon={system.icon} size="md" />
          <h1>{system.short}</h1>
          <p className="lede" style={{ marginTop: "1rem" }}>
            {system.blurb}
          </p>
          {system.short !== system.label && <p className="meta">Content map heading: {system.label}</p>}
          {gastroSystem && (
            <p className="meta">
              <Link href="/gastro">Open the gastroenterology explorer</Link> for regions, progress and review dates.
            </p>
          )}
        </div>
      </div>

      <div className="controls">
        <div className="wrap">
          <div className="search">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <label htmlFor="q" className="sr-only">
              Search {system.short}
            </label>
            <input id="q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${system.short.toLowerCase()}`} autoComplete="off" />
          </div>
          <div className="seg" role="group" aria-label="Show">
            {(
              [
                ["all", "Both"],
                ["condition", "Conditions"],
                ["presentation", "Presentations"],
              ] as const
            ).map(([k, label]) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main id="main" className="wrap grid-section">
        <p className="sr-only" aria-live="polite">
          {conds.length + pres.length} results
        </p>
        <div className="stack" style={{ gap: "2.5rem" }}>
          {kind !== "presentation" && (
            <section aria-labelledby="h-conditions">
              <h2 id="h-conditions">
                Conditions <small>{conds.length}</small>
              </h2>
              {conds.length ? list(conds, "condition") : <p className="empty-line">No conditions match.</p>}
            </section>
          )}
          {kind !== "condition" && (
            <section aria-labelledby="h-presentations">
              <h2 id="h-presentations">
                Presentations <small>{pres.length}. Our grouping: the content map lists presentations A to Z, not by system, so some appear under more than one.</small>
              </h2>
              {pres.length ? list(pres, "presentation") : <p className="empty-line">No presentations match.</p>}
            </section>
          )}
        </div>
      </main>
    </>
  );
}
