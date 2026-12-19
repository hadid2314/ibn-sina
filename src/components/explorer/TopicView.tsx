"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import type { CatalogueEntry, Finding, Level, MechanismNode, TopicPage } from "@/content/gastro/types";
import { displayName, regionLabel } from "@/content/gastro/catalogue";
import { getMlaEntry, hrefFor, mlaName } from "@/content/mla";
import { useConnections, useLevel, useProgress } from "@/lib/useLocal";
import { ragLabel } from "@/lib/progress";
import Icon from "./Icon";
import { BubbleStage } from "./Depth";
import { LevelText, levelNames, levels } from "./Levelled";
import { LevelProvider, useLv } from "./LevelContext";
import Enquiry from "./Enquiry";
import ClaimChips from "./ClaimChips";
import Mechanism, { kindLabel } from "./Mechanism";
import MindMap from "./MindMap";
import Practice from "./Practice";
import { plates } from "@/content/gastro/plates";
import PatientViewer from "@/components/patient3d/PatientViewer";
import LinkingMechanisms from "./LinkingMechanisms";
import type { LinkGraph } from "@/content/links";
import { branchTrial } from "@/content/links/types";
import { connectionQuestionsFor } from "@/content/links/questions";
import BranchPoint from "./BranchPoint";
import ConnectionQuestions from "./ConnectionQuestions";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "mechanism", label: "Mechanism" },
  { id: "links", label: "Linking mechanisms" },
  { id: "mind-map", label: "Mind map" },
  { id: "presentation", label: "Presentation" },
  { id: "investigations", label: "Investigations" },
  { id: "management", label: "Management" },
  { id: "reasoning", label: "Reasoning" },
  { id: "practice", label: "Practice" },
  { id: "sources", label: "Sources" },
  { id: "curiosity", label: "Curiosity" },
] as const;
type TabId = (typeof tabs)[number]["id"];
const isTab = (s: string): s is TabId => tabs.some((t) => t.id === s);

const subscribeHash = (cb: () => void) => {
  window.addEventListener("popstate", cb);
  window.addEventListener("hashchange", cb);
  window.addEventListener("ibnsina-tab", cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("ibnsina-tab", cb);
  };
};
const readHash = () => window.location.hash.slice(1);
const readSearch = () => window.location.search;
/** Query string, read in the browser only so pages stay static. */
const useSearch = () => new URLSearchParams(useSyncExternalStore(subscribeHash, readSearch, () => ""));

/** The open section lives in the URL hash, so back and forward return to the exact section. */
function useTab(): [TabId, (t: TabId) => void] {
  const hash = useSyncExternalStore(subscribeHash, readHash, () => "");
  const tab = isTab(hash) ? hash : "overview";
  const set = (t: TabId) => {
    if (t === tab) return;
    window.history.pushState(null, "", `#${t}`);
    window.dispatchEvent(new Event("ibnsina-tab"));
  };
  return [tab, set];
}

const reasoningQuestions = [
  "What is normally happening?",
  "What changes?",
  "Why does that produce the presentation?",
  "What would investigations show?",
  "Which alternative looks similar?",
  "Which detail changes the decision?",
  "What is the next best action?",
  "Why are the alternatives less appropriate?",
];

const levelPromise: Record<Level, string> = {
  beginner: "Plain words, one step at a time, no codes.",
  student: "The full causal map built link by link, with the detail you are examined on.",
  advanced: "The whole map at once, every link listed with its evidence, and where the model breaks down.",
};

/** The path from the trigger to a box, following the first arrow into each step. */
function pathTo(nodes: MechanismNode[], id: string): MechanismNode[] {
  const out: MechanismNode[] = [];
  let cur = nodes.find((n) => n.id === id);
  const seen = new Set<string>();
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id);
    out.unshift(cur);
    const parent = cur.from?.[0]?.id;
    cur = parent ? nodes.find((n) => n.id === parent) : undefined;
  }
  return out;
}

/** A "Why?" answer opened in place, under the finding, so the reader never loses their spot. */
function WhyInline({ nodes, id, onMap }: { nodes: MechanismNode[]; id: string; onMap: () => void }) {
  const lv = useLv();
  const path = pathTo(nodes, id);
  const node = path[path.length - 1];
  if (!node) return null;
  return (
    <div className="why-inline">
      <ol className="why-path" aria-label="How we get here">
        {path.map((n, i) => (
          <li key={n.id} className={`k-${n.kind}`}>
            {i > 0 && <span className="verb">{n.from?.[0]?.verb}</span>}
            <span className="step-label">{lv(n.label)}</span>
          </li>
        ))}
      </ol>
      <p className="why-text">
        <b>{kindLabel[node.kind]}.</b> {lv(node.why)}
      </p>
      <button type="button" className="linkish" onClick={onMap}>
        See this step on the full map
      </button>
    </div>
  );
}

const shownCount: Record<Level, number> = { beginner: 4, student: 8, advanced: 8 };

/** Where the page sits: its system for the breadcrumb and the tag beside "Condition". Gastro pages default to their region. */
export type TopicPlace = { systemLabel: string; systemHref: string; tag: string };

export default function TopicView({ topic, entry, place, graph }: { topic: TopicPage; entry: CatalogueEntry; place?: TopicPlace; graph?: LinkGraph }) {
  const [level, setLevel] = useLevel();
  const [tab, setTab] = useTab();
  const [focus, setFocus] = useState<{ id?: string; nonce: number }>({ nonce: 0 });
  const [attempt, setAttempt] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [openWhys, setOpenWhys] = useState<Set<string>>(new Set());
  const [cameFrom, setCameFrom] = useState<{ tab: TabId; anchor: string } | null>(null);
  const [shownAnswers, setShownAnswers] = useState<Set<number>>(new Set());
  const [allSteps, setAllSteps] = useState(false);
  const [mechStep, setMechStep] = useState<string | null>(null);
  const query = useSearch();
  // ?at=<step> opens the mechanism on that step (the way back from a followed route).
  const at = query.get("at") ?? undefined;
  const atStep = at && topic.mechanism.some((n) => n.id === at) ? at : undefined;
  // ?from=<slug>&step=<step> says the reader followed a branch point here from another condition.
  const routeFrom = query.get("from");
  const routeStep = query.get("step");
  const fromNode = routeFrom ? graph?.nodes[routeFrom] : undefined;
  const fromStepLabel = fromNode?.steps?.find((x) => x.id === routeStep)?.label;
  const branching = Boolean(graph && branchTrial.includes(topic.slug));
  const branchIds = branching ? [...new Set(graph!.links.filter((l) => l.from === topic.slug).map((l) => l.step))] : undefined;
  const renderBranch = branching
    ? (id: string) => (
        <BranchPoint key={id} graph={graph!} step={id} level={level} />
      )
    : undefined;
  const [connections, , removeConnection, connKey] = useConnections();
  const myConnections = Object.entries(connections).filter(([, c]) => c.from === topic.slug || c.to === topic.slug);
  const showClaims = level !== "beginner";
  const overlay = topic.levels ?? {};
  const lv = (t: string) => (level === "student" ? t : (overlay[t]?.[level] ?? t));
  const toggleWhy = (key: string) =>
    setOpenWhys((s) => {
      const n = new Set(s);
      if (n.has(key)) n.delete(key);
      else n.add(key);
      return n;
    });
  const progress = useProgress();
  const record = progress.topics[topic.slug];

  const openMap = (node: string, anchor: string) => {
    setCameFrom({ tab, anchor });
    setFocus((f) => ({ id: node, nonce: f.nonce + 1 }));
    setTab("mechanism");
    requestAnimationFrame(() => document.getElementById("panel")?.scrollIntoView({ block: "start" }));
  };
  const goBack = () => {
    if (!cameFrom) return;
    const { tab: t, anchor } = cameFrom;
    setCameFrom(null);
    setTab(t);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = document.getElementById(anchor);
        el?.scrollIntoView({ block: "center" });
        el?.focus();
      }),
    );
  };
  const whyButton = (node: string | undefined, key: string, text: string) =>
    node ? (
      <button type="button" className="why-btn" aria-expanded={openWhys.has(key)} onClick={() => toggleWhy(key)} aria-label={`${openWhys.has(key) ? "Hide why" : "Why?"} ${text}`}>
        {openWhys.has(key) ? "Hide why" : "Why?"}
      </button>
    ) : null;
  const whyBody = (node: string | undefined, key: string) =>
    node && openWhys.has(key) ? <WhyInline nodes={topic.mechanism} id={node} onMap={() => openMap(node, key)} /> : null;
  const anchorId = (s: string) => `f-${s.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 48)}`;
  const openClaim = (id: string) => {
    setTab("sources");
    requestAnimationFrame(() => {
      const el = document.getElementById(`claim-${id}`);
      el?.scrollIntoView({ block: "center" });
      el?.focus();
    });
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const n = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + dir + tabs.length) % tabs.length;
    setTab(tabs[n].id);
    requestAnimationFrame(() => document.getElementById(`tab-${tabs[n].id}`)?.focus());
  };

  const findingList = (title: string, items: Finding[] | undefined) =>
    items?.length ? (
      <section className="card tier">
        <h3>{title}</h3>
        <ul className="items">
          {items.map((f) => {
            const key = anchorId(f.text);
            return (
              <li key={f.text} id={key} tabIndex={-1}>
                <span className="item-title">{lv(f.text)}</span>
                {whyButton(f.node, key, lv(f.text))}
                {f.presents && f.presents.length > 0 && (
                  <span className="pres-also">
                    {f.presents.map((s) => {
                      const e = getMlaEntry(s);
                      return e ? (
                        <Link key={s} href={hrefFor(e)} className="pres-pill" aria-label={`Presentation page: ${mlaName(e)}`}>
                          {mlaName(e)}
                        </Link>
                      ) : null;
                    })}
                  </span>
                )}
                {showClaims && <ClaimChips ids={f.claims} onOpen={openClaim} />}
                {f.detail && (
                  <div className="item-body">
                    <LevelText text={f.detail} level={level} />
                  </div>
                )}
                {whyBody(f.node, key)}
              </li>
            );
          })}
        </ul>
      </section>
    ) : null;

  return (
    <LevelProvider level={level} overlay={overlay}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/systems">All systems</Link>
          <span aria-hidden="true">/</span>
          <Link href={place?.systemHref ?? "/systems/gi"}>{place?.systemLabel ?? "Gastroenterology"}</Link>
          <span aria-hidden="true">/</span>
          <span>{entry.kind === "condition" ? "Conditions" : "Presentations"}</span>
        </nav>
        <header className={`topic-head${tab === "overview" ? "" : " compact"}`}>
          <div className="icon-well">
            <Icon name={entry.icon} />
          </div>
          <div className="head-text">
            <div className="kind">
              <span className={`tag${entry.kind === "presentation" ? " pres" : ""}`}>{entry.kind === "condition" ? "Condition" : "Presentation"}</span>
              <span className="tag outline">{place?.tag ?? regionLabel(entry.region)}</span>
              {record ? (
                <span className={`rag ${record.rag}`} title="Your last rating">
                  {ragLabel[record.rag]}
                  {record.provisional ? " (provisional)" : ""}
                </span>
              ) : (
                <span className="rag none">Not yet practised</span>
              )}
            </div>
            <h1>{displayName(entry)}</h1>
            {entry.short && <p className="official">Curriculum name: {entry.title}</p>}
          </div>
        </header>
      </div>

      <div className="level-bar">
        <div className="wrap">
          <div className="level-row">
            <div className="level-switch" role="group" aria-label="Explanation level">
              {levels.map((l) => (
                <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>
                  {levelNames[l]}
                </button>
              ))}
            </div>
            <span className="level-hint level-promise" aria-live="polite">
              <b>{levelNames[level]}:</b> {levelPromise[level]}
            </span>
          </div>
          <div className="tabs" role="tablist" aria-label="Sections">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                aria-controls="panel"
                tabIndex={tab === t.id ? 0 : -1}
                onClick={() => {
                  setCameFrom(null);
                  setTab(t.id);
                }}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main id="main" className="wrap">
        <section id="panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="panel" key={tab}>
          {tab === "overview" && (
            <div className="split overview-split">
              <div className="stack">
                <div className="card case">
                  <p className="label">Try this first</p>
                  <p style={{ marginTop: "0.4rem" }}>{topic.vignette.text}</p>
                  <p style={{ fontWeight: 700, marginTop: "0.8rem" }}>{topic.vignette.question}</p>
                  {!revealed ? (
                    <div className="stack" style={{ marginTop: "0.9rem", gap: "0.75rem" }}>
                      <label htmlFor="vignette-answer" className="sr-only">
                        Your answer
                      </label>
                      <textarea id="vignette-answer" rows={3} value={attempt} onChange={(e) => setAttempt(e.target.value)} placeholder="Have a go in your own words. It is not marked." />
                      <div>
                        <button type="button" className="btn" onClick={() => setRevealed(true)}>
                          Reveal the answer
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div style={{ marginTop: "0.9rem" }}>
                      {attempt.trim() && (
                        <p className="level-hint">
                          You wrote: <i>{attempt}</i>
                        </p>
                      )}
                      <p style={{ marginTop: "0.5rem" }}>
                        <b>Answer:</b> {topic.vignette.reveal}
                      </p>
                      <p className="level-hint" style={{ marginTop: "0.6rem" }}>
                        Got it fully? Go straight to Practice. Partly? Open Mechanism. Not at all? Start at Mechanism step 1 on Beginner.
                      </p>
                    </div>
                  )}
                </div>
                {level === "advanced" && topic.advanced?.length ? (
                  <section className="stack">
                    <h3>Where the simple model breaks down</h3>
                    {topic.advanced.map((n) => (
                      <div key={n.title} className="card">
                        <h4 className="card-title">{n.title}</h4>
                        <p>
                          {n.body}
                          <ClaimChips ids={n.claims} onOpen={openClaim} />
                        </p>
                      </div>
                    ))}
                  </section>
                ) : null}
                <section>
                  <h2 style={{ marginBottom: "0.75rem" }}>In short</h2>
                  <div className="reading">
                    <LevelText text={topic.summary} level={level} />
                  </div>
                </section>
                <section>
                  <h3 style={{ marginBottom: "0.5rem" }}>What normally happens</h3>
                  <div className="reading">
                    <LevelText text={topic.normal} level={level} />
                  </div>
                </section>
                {level === "beginner" && topic.advanced?.length ? null : level === "student" && topic.advanced?.length ? (
                  <p className="level-hint">Advanced level adds {topic.advanced.length} notes on where the simple model breaks down.</p>
                ) : null}
              </div>
              <aside className="stack">
                {plates[topic.slug] ? (
                  <PatientViewer plate={plates[topic.slug]} nodes={topic.mechanism} labelFor={lv} stagesHref={`/gastro/${topic.slug}/stages`} />
                ) : (
                  <figure className="patient-slot">
                    <BubbleStage icon={entry.icon} size="md" />
                    <figcaption>
                      <b>The patient, in 3D</b>
                      <span>A model of the patient you can turn, showing what changes in their body, will appear here.</span>
                    </figcaption>
                  </figure>
                )}
                <div className="card ink">
                  <h3>Key points</h3>
                  <ul className="key-points">
                    {topic.keyPoints.map((k) => (
                      <li key={k}>{lv(k)}</li>
                    ))}
                  </ul>
                </div>
                <div className="card">
                  <h3>Where to go next</h3>
                  <ul className="items">
                    <li>
                      <button type="button" className="linkish" onClick={() => setTab("mechanism")}>
                        Mechanism
                      </button>
                      <div className="item-body">The causal map, one link at a time.</div>
                    </li>
                    <li>
                      <button type="button" className="linkish" onClick={() => setTab("mind-map")}>
                        Mind map
                      </button>
                      <div className="item-body">The whole topic on one screen.</div>
                    </li>
                    <li>
                      <button type="button" className="linkish" onClick={() => setTab("reasoning")}>
                        Reasoning
                      </button>
                      <div className="item-body">Eight questions from normal to the next best action.</div>
                    </li>
                    <li>
                      <button type="button" className="linkish" onClick={() => setTab("practice")}>
                        Practice
                      </button>
                      <div className="item-body">Five assessed questions with confidence and a RAG rating.</div>
                    </li>
                  </ul>
                </div>
                <p className="draft-note">Teaching draft. Not clinically reviewed. Check every recommendation against its source before relying on it.</p>
              </aside>
            </div>
          )}

          {tab === "mechanism" && (
            <>
              <h2>How it happens</h2>
              <p className="panel-intro">
                {level === "beginner"
                  ? "One step at a time, in plain words. Press Next step, and read how each step leads to the next."
                  : level === "student"
                    ? "Press Next step to add one causal link at a time. Where there is a question, predict before you reveal. Select any box to read why it follows."
                    : "The whole map is open. Select any box for its explanation, or use the table below it to check every link and its evidence."}
              </p>
              <p className="print-only mind-print-head">
                <b>{displayName(entry)}</b> <span>{levelNames[level]}: how it happens</span>
              </p>
              {fromNode && routeStep && (
                <div className="route-banner card">
                  <p>
                    You came here from <b>{fromNode.name}</b>
                    {fromStepLabel ? (
                      <>
                        {" "}
                        at the step <b>{lv(fromStepLabel)}</b>
                      </>
                    ) : null}
                    . Work through how {displayName(entry).toLowerCase()} unfolds, then go back to where you branched off.
                  </p>
                  <Link className="btn ghost" href={`${fromNode.href}?at=${encodeURIComponent(routeStep)}#mechanism`}>
                    Back to {fromNode.name}
                  </Link>
                </div>
              )}
              {branching && (
                <p className="panel-intro branch-hint">
                  <span className="bp-dot" aria-hidden="true" />
                  Steps with an orange dot are branch points: other conditions can arise there. Select one to predict where it leads.
                </p>
              )}
              {plates[topic.slug] && (
                <p className="panel-intro">
                  <Link href={`/gastro/${topic.slug}/stages`}>See each stage drawn as a picture</Link>
                </p>
              )}
              {plates[topic.slug] ? (
                <div className="mech-with-patient">
                  <div>
                  <Mechanism
                    key={`${focus.nonce}-${level === "advanced" ? "a" : "b"}-${atStep ?? ""}`}
                    nodes={topic.mechanism}
                    level={level}
                    initialFocus={focus.id ?? atStep}
                    onClaim={openClaim}
                    onStep={setMechStep}
                    branchIds={branchIds}
                    renderBranch={renderBranch}
                    back={cameFrom ? { label: tabs.find((t) => t.id === cameFrom.tab)?.label ?? "where you were", onBack: goBack } : undefined}
                  />
                  </div>
                  <div className="pv-side">
                    <PatientViewer plate={plates[topic.slug]} nodes={topic.mechanism} labelFor={lv} nodeId={mechStep} />
                  </div>
                </div>
              ) : (
                <Mechanism
                  key={`${focus.nonce}-${level === "advanced" ? "a" : "b"}-${atStep ?? ""}`}
                  nodes={topic.mechanism}
                  level={level}
                  initialFocus={focus.id ?? atStep}
                  onClaim={openClaim}
                  branchIds={branchIds}
                  renderBranch={renderBranch}
                  back={cameFrom ? { label: tabs.find((t) => t.id === cameFrom.tab)?.label ?? "where you were", onBack: goBack } : undefined}
                />
              )}
            </>
          )}

          {tab === "links" && (
            <>
              <h2>Linking mechanisms</h2>
              {graph && graph.links.length > 0 ? (
                <>
                  <LinkingMechanisms graph={graph} level={level} />
                  {myConnections.length > 0 && (
                    <section className="card my-connections" aria-labelledby="myconn-head">
                      <h3 id="myconn-head">My connections</h3>
                      <p className="level-hint">Saved on this device from branch points.</p>
                      <ul>
                        {myConnections.map(([id, c]) => {
                          const f = graph.nodes[c.from];
                          const t = graph.nodes[c.to];
                          const st = f?.steps?.find((x) => x.id === c.step)?.label;
                          return (
                            <li key={id}>
                              <span>
                                <b>{f?.name ?? c.from}</b>
                                {st ? <> ({lv(st)})</> : null} → <b>{t?.name ?? c.to}</b>
                              </span>
                              <button type="button" className="linkish" onClick={() => removeConnection(connKey(c))}>
                                Remove
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  )}
                </>
              ) : (
                <p className="panel-intro">No links written for this condition yet.</p>
              )}
            </>
          )}

          {tab === "mind-map" && (
            <>
              <h2>Mind map</h2>
              <p className="panel-intro">Everything on one screen, for revision. The Mechanism section explains each link.</p>
              <MindMap title={displayName(entry)} branches={topic.mindMap} limits={topic.advanced?.map((a) => a.title)} />
            </>
          )}

          {tab === "presentation" && (
            <>
              <h2>How it presents</h2>
              <p className="panel-intro">Press Why? beside a finding to see the chain that produces it, right here. The small blue tags open the presentation page, with the other conditions that cause it.</p>
              <div className="tiers">
                {findingList("What the patient notices", topic.presentation.symptoms)}
                {findingList("What you find on examination", topic.presentation.signs)}
                {findingList("What the tests show", topic.presentation.labs)}
              </div>
            </>
          )}

          {tab === "investigations" && (
            <>
              <h2>Investigations</h2>
              <p className="panel-intro">In the order you would use them: the first test, the one that confirms, and the one that settles it or guides definitive care.</p>
              <div className="tiers">
                {(
                  [
                    ["Initial", topic.investigations.initial],
                    ["Confirmatory", topic.investigations.confirmatory],
                    ["Definitive", topic.investigations.definitive],
                  ] as const
                ).map(([name, items], n) => (
                  <section key={name} className="card tier">
                    <h3>
                      <span className="step num">{n + 1}</span>
                      {name}
                    </h3>
                    <ul className="items">
                      {items.map((x) => {
                        const key = anchorId(x.test);
                        return (
                          <li key={x.test} id={key} tabIndex={-1}>
                            <span className="item-title">{lv(x.test)}</span>
                            {whyButton(x.node, key, lv(x.test))}
                            {showClaims && <ClaimChips ids={x.claims} onOpen={openClaim} />}
                            <div className="item-body">
                              <LevelText text={x.shows} level={level} />
                            </div>
                            {whyBody(x.node, key)}
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            </>
          )}

          {tab === "management" && (
            <>
              <h2>Management</h2>
              <p className="panel-intro">Immediate, first-line and definitive steps, then the points at which to escalate. Educational summary only: follow local protocols and current prescribing references.</p>
              <div className="tiers">
                {(
                  [
                    ["Immediate", topic.management.immediate, ""],
                    ["First-line", topic.management.firstLine, ""],
                    ["Definitive", topic.management.definitive, ""],
                    ["Escalate when", topic.management.escalation, "escalate"],
                  ] as const
                ).map(([name, items, cls], n) => (
                  <section key={name} className={`card tier ${cls}`}>
                    <h3>
                      <span className="step num">{n < 3 ? n + 1 : "!"}</span>
                      {name}
                    </h3>
                    <ul className="items">
                      {items.map((x) => (
                        <li key={x.action}>
                          <span className="item-title">{lv(x.action)}</span>
                          {showClaims && <ClaimChips ids={x.claims} onOpen={openClaim} />}
                          {x.detail && (
                            <div className="item-body">
                              <LevelText text={x.detail} level={level} />
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </>
          )}

          {tab === "reasoning" && (
            <>
              <h2>Clinical reasoning in eight steps</h2>
              <p className="panel-intro">
                {level === "advanced" ? "All eight answers are open for quick review." : "Say each answer aloud, then press Show answer to check it."}
              </p>
              {level === "student" && shownAnswers.size < 8 && (
                <p style={{ marginBottom: "0.9rem" }}>
                  <button type="button" className="btn ghost small" onClick={() => setShownAnswers(new Set([0, 1, 2, 3, 4, 5, 6, 7]))}>
                    Show all answers
                  </button>
                </p>
              )}
              <ol className={`reason-list${level === "advanced" ? " dense" : ""}`}>
                {topic.reasoning.slice(0, allSteps ? 8 : shownCount[level]).map((r, n) => {
                  const open = level === "advanced" || shownAnswers.has(n);
                  return (
                    <li key={n}>
                      <div>
                        <h3>{reasoningQuestions[n]}</h3>
                        {open ? (
                          <LevelText text={r.answer} level={level} />
                        ) : (
                          <button type="button" className="btn ghost small" onClick={() => setShownAnswers((s) => new Set(s).add(n))}>
                            Show answer
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
              {!allSteps && shownCount[level] < 8 && (
                <div className="card" style={{ maxWidth: "60rem", marginTop: "1rem" }}>
                  <p>These four steps explain what is going on. The next four are about telling it apart and deciding what to do.</p>
                  <button type="button" className="btn small" style={{ marginTop: "0.6rem" }} onClick={() => setAllSteps(true)}>
                    Show the other four steps
                  </button>
                </div>
              )}
              <div className="card twist" style={{ maxWidth: "60rem", marginTop: "1.25rem" }}>
                <h3>Change one detail</h3>
                <p>{topic.twist.change}</p>
                <p style={{ marginTop: "0.6rem" }}>
                  <b>What changes:</b> {topic.twist.consequence}
                </p>
              </div>
            </>
          )}

          {tab === "curiosity" && (
            <>
              <h2>Curiosity</h2>
              <p className="panel-intro">
                Find what nobody has explained to you yet, then go and find out: watch patients, log what you see, and look for patterns. Your log for every topic lives on the <Link href="/patient-log">Patient log</Link> page.
              </p>
              {topic.enquiry ? <Enquiry enquiry={topic.enquiry} slug={topic.slug} title={displayName(entry)} mechanism={topic.mechanism} onClaim={openClaim} /> : <p>No enquiry written for this topic yet.</p>}
            </>
          )}

          {tab === "practice" && (
            <>
              <h2>Five assessed questions</h2>
              <p className="panel-intro">One at a time. Rate your confidence before you check. Q1 and Q2 you mark yourself against a checklist; Q3 to Q5 are marked strictly.</p>
              <Practice topic={topic} />
              <ConnectionQuestions questions={connectionQuestionsFor(topic.slug)} onFollow={(step) => openMap(step, "cq-head")} />
            </>
          )}

          {tab === "sources" && (
            <>
              <h2>Sources and claims</h2>
              <p className="panel-intro">
                Each statement marked with an identifier is listed here with the source it relies on. A listed source shows where to check; it does not mean the statement has been clinically reviewed. No statement on this page has had clinical review yet.
              </p>
              <div className="stack">
                {topic.sources.map((s) => (
                  <article key={s.id} className="card">
                    <h3 style={{ fontSize: "1.3rem" }}>{s.url ? <a href={s.url}>{s.title}</a> : s.title}</h3>
                    <p className="level-hint">
                      {s.issuer}
                      {s.version ? `. ${s.version}` : ""}
                    </p>
                    <p style={{ marginTop: "0.4rem" }}>
                      <b>
                        {s.status === "read" ? `Read on ${s.checked}` : s.status === "not-yet-read" ? "Not yet read in this project" : "Textbook verification pending"}
                      </b>
                      {s.note ? `. ${s.note}` : ""}
                    </p>
                    <ul className="items" style={{ marginTop: "0.9rem" }}>
                      {topic.claims
                        .filter((c) => c.source === s.id)
                        .map((c) => (
                          <li key={c.id} id={`claim-${c.id}`} tabIndex={-1}>
                            <span className="item-title num">{c.id}</span> {c.text}
                            <div className="item-body">{c.locator ? `Locator: ${c.locator}.` : "No locator yet."} Clinical review: not yet.</div>
                          </li>
                        ))}
                    </ul>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </LevelProvider>
  );
}
