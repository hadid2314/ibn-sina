"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { catalogue, displayName, regionLabel, regions } from "@/content/gastro/catalogue";
import { studySlugs } from "@/content/gastro/topics";
import type { CatalogueEntry, Region } from "@/content/gastro/types";
import { useProgress, useToday } from "@/lib/useLocal";
import { nextTopic, ragLabel, isDue } from "@/lib/progress";
import Icon from "./Icon";
import { BubbleStage } from "./Depth";

/** Abbreviations and everyday words people search with. */
const synonyms: Record<string, string[]> = {
  gord: ["gord", "reflux", "heartburn", "barrett"],
  ibd: ["ibd", "crohn", "colitis", "uc"],
  "gi-bleeding": ["gi bleed", "ugib", "upper gi", "lower gi", "bleed", "haematemesis", "melaena"],
  "peptic-ulcer-disease": ["pud", "ulcer", "h pylori", "helicobacter", "gastritis", "nsaid"],
  ibs: ["ibs", "irritable"],
  masld: ["nafld", "fatty liver", "masld", "steatosis"],
  "chronic-liver-disease": ["cirrhosis", "cld", "decompensation"],
  jaundice: ["yellow", "bilirubin", "icterus", "lft"],
  "acute-pancreatitis": ["pancreatitis", "amylase", "lipase"],
  "infectious-colitis": ["c diff", "c difficile", "clostridium", "clostridioides"],
  "swallowing-problems": ["dysphagia", "swallow"],
  "variceal-disease": ["varices", "portal hypertension"],
  "hepatocellular-carcinoma": ["hcc", "liver cancer"],
  "colorectal-cancer": ["bowel cancer", "crc"],
  ascites: ["sbp", "spontaneous bacterial peritonitis"],
};

const study = new Set(studySlugs);

export default function Explorer() {
  const progress = useProgress();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<"all" | "condition" | "presentation">("all");
  const [region, setRegion] = useState<Region | null>(null);
  const [studyOnly, setStudyOnly] = useState(false);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogue.filter((e) => {
      if (kind !== "all" && e.kind !== kind) return false;
      if (region && e.region !== region) return false;
      if (studyOnly && !study.has(e.slug)) return false;
      if (!q) return true;
      const hay = [e.title, e.short, e.hook, regionLabel(e.region), ...(synonyms[e.slug] ?? [])].join(" ").toLowerCase();
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
  }, [query, kind, region, studyOnly]);

  const on = useToday();
  const next = on ? nextTopic(progress, studySlugs, on) : null;
  const nextEntry = next ? catalogue.find((e) => e.slug === next.slug) : undefined;
  const records = Object.values(progress.topics);
  const counts = { red: 0, amber: 0, green: 0 };
  records.forEach((r) => counts[r.rag]++);
  const due = records.filter((r) => (on !== null && isDue(r, on))).length;

  const conditions = matches.filter((e) => e.kind === "condition");
  const presentations = matches.filter((e) => e.kind === "presentation");

  const reset = () => {
    setQuery("");
    setKind("all");
    setRegion(null);
    setStudyOnly(false);
  };

  const tiles = (items: CatalogueEntry[], offset: number) => (
    <ul className="tiles draw">
      {items.map((e, n) => {
        const rec = progress.topics[e.slug];
        const isStudy = study.has(e.slug);
        return (
          <li key={e.slug} style={{ "--i": n + offset } as React.CSSProperties}>
            <Link href={`/gastro/${e.slug}`} className={`tile${isStudy ? " is-study" : ""}`} data-tilt>
              <div className="tile-top">
                <span className="icon-well">
                  <Icon name={e.icon} size={48} />
                </span>
                {rec ? (
                  <span className={`rag ${rec.rag}`} aria-label={`Your rating: ${ragLabel[rec.rag]}`}>
                    {ragLabel[rec.rag][0]}
                  </span>
                ) : null}
              </div>
              <div>
                <h3>{displayName(e)}</h3>
                <p style={{ marginTop: "0.35rem" }}>{e.hook}</p>
              </div>
              <div className="tile-foot">
                {isStudy ? <span className="tag">Study page</span> : <span className="tag outline">Outline</span>}
                <span style={{ color: "var(--ink-2)", fontWeight: 600 }}>{regionLabel(e.region).split(",")[0]}</span>
              </div>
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
          <BubbleStage icon="stomach" size="md" />
          <h1>
            Gastro&shy;enterology
          </h1>
          <p className="lede" style={{ marginTop: "1rem" }}>
            Every condition of the gut, liver, gallbladder and pancreas that UK medical graduates are expected to know, plus the common ways they present. Open one to see how it works, how it presents and what to do.
          </p>
          <p className="meta">
            {catalogue.filter((e) => e.kind === "condition").length} conditions and {catalogue.filter((e) => e.kind === "presentation").length} presentations. {studySlugs.length} full study pages so far; the rest are outlines.
          </p>
        </div>
        <section className="up-next" aria-labelledby="up-next-h">
          <h2 id="up-next-h">Up next for you</h2>
          {nextEntry && next ? (
            <>
              <Link href={`/gastro/${nextEntry.slug}#overview`} className="next-title">
                {displayName(nextEntry)}
              </Link>
              <p className="reason">{next.reason}</p>
            </>
          ) : (
            <p>Start with any study page.</p>
          )}
          <div className="rag-strip" aria-label="Your ratings">
            <span>
              <span className="rag red">R</span> {counts.red}
            </span>
            <span>
              <span className="rag amber">A</span> {counts.amber}
            </span>
            <span>
              <span className="rag green">G</span> {counts.green}
            </span>
            <span>{due} due for review</span>
          </div>
        </section>
      </div>

      <div className="controls">
        <div className="wrap">
          <div className="search">
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <label htmlFor="q" className="sr-only">
              Search conditions and presentations
            </label>
            <input id="q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search: jaundice, varices, GORD, lipase" autoComplete="off" />
          </div>
          <div className="seg" role="group" aria-label="Show">
            {(
              [
                ["all", "All"],
                ["condition", "Conditions"],
                ["presentation", "Presentations"],
              ] as const
            ).map(([k, label]) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                {label}
              </button>
            ))}
          </div>
          <label className="toggle">
            <input type="checkbox" checked={studyOnly} onChange={(e) => setStudyOnly(e.target.checked)} />
            Study pages only
          </label>
          <div className="chips" role="group" aria-label="Region">
            {regions.map((r) => (
              <button key={r.id} type="button" className="chip" aria-pressed={region === r.id} onClick={() => setRegion(region === r.id ? null : r.id)}>
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main id="main" className="wrap grid-section">
        <p className="sr-only" aria-live="polite">
          {matches.length} results
        </p>
        {matches.length === 0 ? (
          <div className="empty">
            <h2 style={{ fontSize: "1.75rem" }}>Nothing matches “{query}”</h2>
            <p style={{ marginTop: "0.6rem" }}>Try a shorter word, a symptom such as “vomiting”, or a test such as “lipase”. Filters may also be hiding results.</p>
            <button type="button" className="btn" style={{ marginTop: "1rem" }} onClick={reset}>
              Clear search and filters
            </button>
          </div>
        ) : (
          <div className="stack" style={{ gap: "2.5rem" }}>
            {conditions.length > 0 && (
              <section aria-labelledby="h-conditions">
                <h2 id="h-conditions">
                  Conditions <small>{conditions.length}</small>
                </h2>
                {tiles(conditions, 0)}
              </section>
            )}
            {presentations.length > 0 && (
              <section aria-labelledby="h-presentations">
                <h2 id="h-presentations">
                  Presentations <small>{presentations.length}. Our selection: the content map does not group presentations by system.</small>
                </h2>
                {tiles(presentations, conditions.length)}
              </section>
            )}
          </div>
        )}
      </main>
    </>
  );
}
