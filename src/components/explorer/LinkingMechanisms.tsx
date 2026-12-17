"use client";

import Link from "next/link";
import { useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { Level } from "@/content/gastro/types";
import type { ConditionLink, LinkGraph, LinkKind } from "@/content/links";
import { linkKindLabel, linkKindMeaning } from "@/content/links/types";
import { kindLabel } from "./Mechanism";
import { useLv } from "./LevelContext";

const kinds: LinkKind[] = ["causation", "complication", "risk", "association"];

const narrowQuery = "(max-width: 899px)";
const subscribeNarrow = (cb: () => void) => {
  const m = window.matchMedia(narrowQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useNarrow = () => useSyncExternalStore(subscribeNarrow, () => window.matchMedia(narrowQuery).matches, () => false);

const intro: Record<Level, string> = {
  beginner:
    "One problem in the body can set off another. Pick a step on the left to see what it can lead to, then follow the chain as far as you like.",
  student:
    "Each link starts at a named step in this condition's mechanism. Pick a step, predict where it leads, then follow the chain into the next condition. Use “What can lead here” to walk backwards.",
  advanced:
    "Each link is tied to the mechanism step that produces it and typed as causation, complication, risk or association. Caveats show where the link weakens or is debated. The full list sits below.",
};

type Wire = { key: string; d: string };

/** Curved connectors from the chosen step to each target card, measured from the layout. */
function useFan(root: React.RefObject<HTMLElement | null>, from: string | null, to: string[], on: boolean) {
  const [wires, setWires] = useState<Wire[]>([]);
  const sig = `${from}|${to.join(",")}|${on}`;
  useLayoutEffect(() => {
    const el = root.current;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!el || !on || !from) return setWires([]);
        const box = el.getBoundingClientRect();
        const a = el.querySelector<HTMLElement>(`[data-fan="step:${CSS.escape(from)}"]`)?.getBoundingClientRect();
        if (!a) return setWires([]);
        const ax = a.right - box.left;
        const ay = a.top + a.height / 2 - box.top;
        const out: Wire[] = [];
        for (const t of to) {
          const b = el.querySelector<HTMLElement>(`[data-fan="to:${CSS.escape(t)}"]`)?.getBoundingClientRect();
          if (!b) continue;
          const bx = b.left - box.left - 4;
          const by = b.top + Math.min(34, b.height / 2) - box.top;
          const c = Math.max(30, (bx - ax) / 2);
          out.push({ key: t, d: `M${ax},${ay} C${ax + c},${ay} ${bx - c},${by} ${bx},${by}` });
        }
        setWires(out);
      });
    };
    measure();
    if (!el) return () => cancelAnimationFrame(frame);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root, sig]);
  return wires;
}

export default function LinkingMechanisms({ graph, level }: { graph: LinkGraph; level: Level }) {
  const lvRoot = useLv();
  const narrow = useNarrow();
  const [current, setCurrent] = useState(graph.root);
  const [trail, setTrail] = useState<{ slug: string; step: string; via: string }[]>([]);
  const [filter, setFilter] = useState<LinkKind | "all">("all");
  const [predict, setPredict] = useState(false);
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const node = graph.nodes[current];
  const steps = useMemo(() => node?.steps ?? [], [node]);
  const out = useMemo(() => graph.links.filter((l) => l.from === current), [graph, current]);
  const into = useMemo(() => graph.links.filter((l) => l.to === current), [graph, current]);
  const firstLinked = steps.find((s) => out.some((l) => l.step === s.id))?.id ?? null;
  const [stepFor, setStepFor] = useState<Record<string, string>>({});
  const step = stepFor[current] ?? firstLinked;
  const shown = out.filter((l) => l.step === step && (filter === "all" || l.kind === filter));
  const layout = useRef<HTMLDivElement>(null);
  const wires = useFan(layout, step, shown.map((l) => l.to), !narrow);
  // Step labels are translated through the page's level overlay only on the page's own condition.
  const lv = (t: string) => (current === graph.root ? lvRoot(t) : t);
  const linkKey = (l: ConditionLink) => `${l.from}:${l.step}:${l.to}`;

  const top = useRef<HTMLDivElement>(null);
  /** After moving to another condition, bring its steps into view, without animation if the reader prefers. */
  const toTop = () =>
    requestAnimationFrame(() => {
      const el = top.current;
      if (!el || el.getBoundingClientRect().top >= 0) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
    });
  const choose = (id: string) => setStepFor((m) => ({ ...m, [current]: id }));
  const follow = (l: ConditionLink) => {
    setTrail((t) => [...t, { slug: current, step: l.step, via: l.verb }]);
    setCurrent(l.to);
    toTop();
  };
  const back = (i: number) => {
    const t = trail[i];
    setTrail((tr) => tr.slice(0, i));
    setCurrent(t.slug);
    setStepFor((m) => ({ ...m, [t.slug]: t.step }));
    toTop();
  };
  const goToSource = (l: ConditionLink) => {
    setTrail((t) => [...t, { slug: current, step: step ?? "", via: "came from" }]);
    setCurrent(l.from);
    setStepFor((m) => ({ ...m, [l.from]: l.step }));
    toTop();
  };

  if (!node) return null;
  const hasOut = (slug: string) => graph.links.some((l) => l.from === slug);
  const stepLabel = (slug: string, id: string) => graph.nodes[slug]?.steps?.find((s) => s.id === id)?.label ?? id;

  const targets = (
    <ul className="lk-targets" aria-label="Where this step can lead">
      {shown.map((l) => {
        const t = graph.nodes[l.to];
        const key = linkKey(l);
        const hidden = predict && !revealed.has(key);
        return (
          <li key={key} className={`lk-card lk-${l.kind}${l.uncertain ? " is-uncertain" : ""}`} data-fan={`to:${l.to}`}>
            <p className="lk-verb">
              <span className="lk-kind">{linkKindLabel[l.kind]}</span>
              {l.uncertain && <span className="lk-flag">Not settled</span>}
              {!hidden && <span className="lk-verb-text">{l.verb}</span>}
            </p>
            {hidden ? (
              <div className="lk-hidden">
                <p>Predict: where could this step lead? Say it to yourself, then check.</p>
                <button type="button" className="btn ghost sm" onClick={() => setRevealed((s) => new Set(s).add(key))}>
                  Reveal
                </button>
              </div>
            ) : (
              <>
                <h4 className="lk-name">{t?.name ?? l.to}</h4>
                <p className="lk-body">{level === "beginner" ? l.plain : l.via}</p>
                {level !== "beginner" && l.watch && (
                  <p className="lk-watch">
                    <b>What you would notice:</b> {l.watch}
                  </p>
                )}
                {level === "advanced" && l.caveat && (
                  <p className="lk-caveat">
                    <b>Where it breaks down:</b> {l.caveat}
                  </p>
                )}
                {level === "advanced" && <p className="lk-meaning">{linkKindMeaning[l.kind]}</p>}
                <div className="lk-acts">
                  {t?.steps && hasOut(l.to) && (
                    <button type="button" className="btn sm" onClick={() => follow(l)}>
                      Follow on from {t.name}
                    </button>
                  )}
                  {t && (
                    <Link className="lk-open" href={t.href}>
                      {t.steps ? "Open its study page" : "Open its outline"}
                    </Link>
                  )}
                </div>
                <p className="lk-review">Teaching draft. Needs clinical review.</p>
              </>
            )}
          </li>
        );
      })}
      {shown.length === 0 && <li className="lk-empty">{out.some((l) => l.step === step) ? "No links of this kind from this step." : "No links written for this step yet."}</li>}
    </ul>
  );

  return (
    <div className="lk">
      <p className="panel-intro">{intro[level]}</p>

      <div className="lk-bar" ref={top}>
        <div className="lk-filter" role="group" aria-label="Show links of kind">
          <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            All links
          </button>
          {kinds.map((k) => (
            <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)} className={`lk-f-${k}`}>
              <span className={`lk-line lk-${k}`} aria-hidden="true" />
              {linkKindLabel[k]}
            </button>
          ))}
        </div>
        {level !== "beginner" && (
          <label className="lk-predict">
            <input type="checkbox" checked={predict} onChange={(e) => { setPredict(e.target.checked); setRevealed(new Set()); }} /> Predict before I look
          </label>
        )}
      </div>

      {trail.length > 0 && (
        <nav className="lk-trail" aria-label="Your chain so far">
          <ol>
            {trail.map((t, i) => (
              <li key={`${t.slug}-${i}`}>
                <button type="button" className="linkish" onClick={() => back(i)}>
                  {graph.nodes[t.slug]?.name}
                </button>
                <span className="lk-trail-step">{stepLabel(t.slug, t.step)}</span>
              </li>
            ))}
            <li aria-current="step">
              <b>{node.name}</b>
            </li>
          </ol>
        </nav>
      )}

      <div className="lk-layout" ref={layout}>
        {!narrow && (
          <svg className="lk-wires" aria-hidden="true">
            {wires.map((w) => {
              const l = shown.find((x) => x.to === w.key);
              return <path key={`${step}-${w.key}`} d={w.d} className={`lk-${l?.kind ?? "causation"}`} />;
            })}
          </svg>
        )}
        <section className="lk-steps" aria-labelledby="lk-steps-h">
          <h3 id="lk-steps-h">
            {current === graph.root ? "Steps in this condition" : `Steps in ${node.name}`}
          </h3>
          <ol className="lk-spine">
            {steps.map((s) => {
              const ls = out.filter((l) => l.step === s.id);
              const on = s.id === step;
              return (
                <li key={s.id} className={on ? "is-on" : ""}>
                  <button
                    type="button"
                    className={`lk-step${ls.length ? "" : " is-quiet"}`}
                    aria-pressed={on}
                    disabled={!ls.length}
                    data-fan={`step:${s.id}`}
                    onClick={() => choose(s.id)}
                  >
                    <span className={`sw k-${s.kind}`} aria-hidden="true" />
                    <span className="lk-step-text">
                      <span className="lk-step-kind">{kindLabel[s.kind]}</span>
                      {lv(s.label)}
                    </span>
                    {ls.length > 0 && (
                      <span className="lk-dots" aria-label={`${ls.length} link${ls.length > 1 ? "s" : ""}`}>
                        {ls.map((l) => (
                          <span key={l.to} className={`lk-dot lk-${l.kind}`} />
                        ))}
                      </span>
                    )}
                  </button>
                  {narrow && on && targets}
                </li>
              );
            })}
          </ol>
          {steps.length === 0 && <p>This topic has no study page yet, so its mechanism steps are not written.</p>}
        </section>
        {!narrow && (
          <section className="lk-out" aria-live="polite" aria-labelledby="lk-out-h">
            <h3 id="lk-out-h">
              {step ? (
                <>
                  Where <span className="lk-q">{lv(stepLabel(current, step))}</span> can lead
                </>
              ) : (
                "No links written yet"
              )}
            </h3>
            {step && targets}
          </section>
        )}
      </div>

      <section className="lk-into" aria-labelledby="lk-into-h">
        <h3 id="lk-into-h">What can lead here</h3>
        {into.length ? (
          <ul>
            {into.map((l) => (
              <li key={linkKey(l)}>
                <span className={`lk-line lk-${l.kind}`} aria-hidden="true" />
                <span>
                  <b>{graph.nodes[l.from]?.name}</b>: {stepLabel(l.from, l.step)} <i>{l.verb}</i> {node.name.toLowerCase()}.{" "}
                  <span className="lk-kind-inline">{linkKindLabel[l.kind]}.</span>
                </span>
                <button type="button" className="btn ghost sm" onClick={() => goToSource(l)}>
                  See that step
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="level-hint">No other condition links here yet. Links are added as more systems are written.</p>
        )}
      </section>

      <section className={`lk-all${level === "advanced" ? "" : " print-only"}`} aria-labelledby="lk-all-h">
        <h3 id="lk-all-h">Every link from {node.name}</h3>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Step</th>
                <th scope="col">Link</th>
                <th scope="col">Leads to</th>
                <th scope="col">Caveat</th>
              </tr>
            </thead>
            <tbody>
              {out.map((l) => (
                <tr key={linkKey(l)}>
                  <td>{lv(stepLabel(l.from, l.step))}</td>
                  <td>
                    {linkKindLabel[l.kind]}
                    {l.uncertain ? " (not settled)" : ""}: {l.verb}
                  </td>
                  <td>{graph.nodes[l.to]?.name ?? l.to}</td>
                  <td>{l.caveat ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="draft-note">Every link here is a teaching draft. None has had clinical review, and textbook verification is pending.</p>
      </section>
    </div>
  );
}
