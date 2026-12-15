"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { Level, MechanismNode, NodeKind } from "@/content/gastro/types";
import { LevelText } from "./Levelled";
import ClaimChips from "./ClaimChips";
import { useWires, type Edge } from "./useWires";

export const kindLabel: Record<NodeKind, string> = {
  trigger: "Trigger",
  process: "Process",
  compensation: "Compensation",
  symptom: "Symptom",
  sign: "Sign",
  lab: "Test finding",
  complication: "Complication",
};

const wideQuery = "(min-width: 760px)";
const subscribeWide = (cb: () => void) => {
  const m = window.matchMedia(wideQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useWide = () => useSyncExternalStore(subscribeWide, () => window.matchMedia(wideQuery).matches, () => true);

export function Legend() {
  const kinds: NodeKind[] = ["trigger", "process", "compensation", "symptom", "sign", "lab", "complication"];
  return (
    <ul className="legend" aria-label="Key to the boxes">
      {kinds.map((k) => (
        <li key={k}>
          <span className={`sw k-${k}`} aria-hidden="true" />
          {kindLabel[k]}
        </li>
      ))}
      <li>
        <span className="sw dashed" aria-hidden="true" />
        Uncertain or debated link
      </li>
    </ul>
  );
}

type Props = {
  nodes: MechanismNode[];
  level: Level;
  /** Open with this step revealed and selected (from a "Why?" link). */
  initialFocus?: string;
  onClaim: (id: string) => void;
};

/**
 * A Calgary-style causal map revealed one link at a time. The layout of every box
 * is fixed from the start (hidden boxes keep their place), so the map never
 * reflows as it grows. On narrow screens the same map is a vertical chain with
 * each arrow written out in words.
 */
export default function Mechanism({ nodes, level, initialFocus, onClaim }: Props) {
  const focusIndex = initialFocus ? nodes.findIndex((n) => n.id === initialFocus) : -1;
  const [revealed, setRevealed] = useState(focusIndex >= 0 ? focusIndex + 1 : 1);
  const [selected, setSelected] = useState(focusIndex >= 0 ? nodes[focusIndex].id : nodes[0].id);
  const [predicting, setPredicting] = useState(false);
  const [prediction, setPrediction] = useState("");
  const [lastNew, setLastNew] = useState<string | null>(null);
  const wide = useWide();
  const mapRef = useRef<HTMLDivElement>(null);

  const rows = useMemo(() => {
    const depth: Record<string, number> = {};
    for (const n of nodes) depth[n.id] = n.from?.length ? Math.max(...n.from.map((f) => (depth[f.id] ?? 0) + 1)) : 0;
    const byDepth: MechanismNode[][] = [];
    nodes.forEach((n) => (byDepth[depth[n.id]] ??= []).push(n));
    // Order each row under its parents (barycentre) so arrows cross as little as possible.
    const x: Record<string, number> = {};
    return byDepth.filter(Boolean).map((row) => {
      const score = (n: MechanismNode) => {
        const xs = (n.from ?? []).map((f) => x[f.id]).filter((v) => v !== undefined);
        return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : nodes.indexOf(n);
      };
      const sorted = [...row].sort((a, b) => score(a) - score(b) || nodes.indexOf(a) - nodes.indexOf(b));
      sorted.forEach((n, i) => (x[n.id] = (i + 0.5) / sorted.length));
      return sorted;
    });
  }, [nodes]);

  const visible = new Set(nodes.slice(0, revealed).map((n) => n.id));
  const edges: Edge[] = nodes.flatMap((n) => (n.from ?? []).filter((f) => visible.has(n.id) && visible.has(f.id)).map((f) => ({ key: `${f.id}>${n.id}`, from: f.id, to: n.id })));
  const wires = useWires(mapRef, wide ? edges : [], `${revealed}|${wide}|${level}`);
  const edgeMeta = Object.fromEntries(nodes.flatMap((n) => (n.from ?? []).map((f) => [`${f.id}>${n.id}`, f])));

  const current = nodes.find((n) => n.id === selected) ?? nodes[0];
  const next = nodes[revealed];
  const done = revealed >= nodes.length;

  const reveal = (count: number) => {
    const target = Math.min(count, nodes.length);
    setRevealed(target);
    setSelected(nodes[target - 1].id);
    setLastNew(nodes[target - 1].id);
    setPredicting(false);
    setPrediction("");
    // Keep the newest box in view, above the explanation panel that rides along the bottom.
    const id = nodes[target - 1].id;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = mapRef.current?.querySelector<HTMLElement>(`[data-wire="${CSS.escape(id)}"]`) ?? document.querySelector<HTMLElement>(`.chain [data-wire="${CSS.escape(id)}"]`);
        if (!el) return;
        const pane = document.querySelector<HTMLElement>(".why-pane");
        const paneTop = pane && wide ? pane.getBoundingClientRect().top : window.innerHeight;
        const r = el.getBoundingClientRect();
        const topLimit = 190;
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (r.bottom > paneTop - 16) window.scrollBy({ top: r.bottom - (paneTop - 16) + 24, behavior: smooth ? "smooth" : "auto" });
        else if (r.top < topLimit) window.scrollBy({ top: r.top - topLimit, behavior: smooth ? "smooth" : "auto" });
      }),
    );
  };
  const step = () => {
    if (done) return;
    if (next.predict && !predicting) {
      setPredicting(true);
      return;
    }
    reveal(revealed + 1);
  };

  const nodeButton = (n: MechanismNode, extra = "") => {
    const shown = visible.has(n.id);
    return (
      <button
        key={n.id}
        type="button"
        data-wire={n.id}
        className={`node k-${n.kind}${n.uncertain ? " uncertain" : ""}${shown ? "" : " ghost"}${lastNew === n.id ? " is-new" : ""} ${extra}`}
        aria-pressed={selected === n.id}
        aria-hidden={shown ? undefined : true}
        tabIndex={shown ? 0 : -1}
        onClick={() => setSelected(n.id)}
      >
        <span className="sr-only">{kindLabel[n.kind]}: </span>
        {n.label}
      </button>
    );
  };

  const predictBox = next?.predict ? (
    <div className="predict">
      <p className="label">Predict before you reveal</p>
      <p>{next.predict}</p>
      <label className="sr-only" htmlFor="predict-box">
        Your prediction (optional, not marked)
      </label>
      <textarea id="predict-box" rows={3} value={prediction} onChange={(e) => setPrediction(e.target.value)} placeholder="Type or say your guess. Spelling does not matter." />
      <button type="button" className="btn" onClick={() => reveal(revealed + 1)}>
        Reveal the next step
      </button>
    </div>
  ) : null;

  const explanation = (
    <div className="card explain" aria-live="polite">
      <p className="kind-label">{kindLabel[current.kind]}</p>
      <h3>{current.label}</h3>
      <LevelText text={current.why} level={level} />
      {current.uncertain && <p className="uncertain-note">This link is uncertain or debated, so it is drawn dashed.</p>}
      {current.from?.length ? (
        <p className="because">
          Arrives from:{" "}
          {current.from.map((f, i) => (
            <span key={f.id}>
              {i > 0 && "; "}
              <button type="button" className="linkish" onClick={() => setSelected(f.id)}>
                {nodes.find((m) => m.id === f.id)?.label}
              </button>{" "}
              ({f.verb})
            </span>
          ))}
        </p>
      ) : (
        <p className="because">This is where the chain starts.</p>
      )}
      <p>
        <ClaimChips ids={current.claims} onOpen={onClaim} />
      </p>
    </div>
  );

  return (
    <div>
      <Legend />
      <div className="mech-controls">
        <button type="button" className="btn" onClick={step} disabled={done}>
          {done ? "Map complete" : predicting ? "Reveal the next step" : "Next step"}
        </button>
        <button type="button" className="btn ghost small" onClick={() => reveal(Math.max(1, revealed - 1))} disabled={revealed <= 1}>
          Back a step
        </button>
        <button type="button" className="btn ghost small" onClick={() => reveal(nodes.length)} disabled={done}>
          Show the whole map
        </button>
        <button type="button" className="btn ghost small" onClick={() => reveal(1)} disabled={revealed <= 1}>
          Start again
        </button>
        <span className="count num" aria-live="polite">
          Step {revealed} of {nodes.length}
        </span>
      </div>

      <div className="mech-layout">
        {wide ? (
          <div className="map" ref={mapRef}>
            <svg className="wires" aria-hidden="true">
              <defs>
                <marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
                </marker>
              </defs>
              {wires.map((w, wi) => {
                const meta = edgeMeta[w.key];
                const active = w.key.endsWith(`>${selected}`);
                const touching = active || w.key.startsWith(`${selected}>`);
                const isNew = lastNew !== null && w.key.endsWith(`>${lastNew}`);
                return (
                  <g key={w.key} style={{ color: active ? "var(--rose)" : "var(--ink-2)" }}>
                    <path d={w.d} className={`${meta?.type ?? "causes"}${active ? " is-active" : ""}${isNew ? " is-new" : ""}`} markerEnd="url(#arrowhead)" />
                    {meta && touching && (
                      <text x={w.mx} y={w.my + (w.key.startsWith(`${selected}>`) && wires.filter((x, xi) => xi < wi && x.key.startsWith(`${selected}>`)).length % 2 ? 15 : 0)} textAnchor="middle" dominantBaseline="middle" className={active ? "is-active" : undefined}>
                        {meta.verb}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
            <div className="map-rows">
              {rows.map((row, i) => (
                <div className="map-row" key={i}>
                  {row.map((n) => nodeButton(n))}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <ol className="chain" aria-label="Causal chain">
            {nodes.slice(0, revealed).map((n, idx) => (
              <li key={n.id}>
                {n.from?.length ? (
                  <p className="from">
                    <span aria-hidden="true">↓ </span>
                    {n.from.map((f, i) => {
                      const right = idx > 0 && nodes[idx - 1].id === f.id && n.from!.length === 1;
                      return (
                        <span key={f.id}>
                          {i > 0 && "; "}
                          {right ? <span className="sr-only">{nodes.find((m) => m.id === f.id)?.label} </span> : <b>{nodes.find((m) => m.id === f.id)?.label} </b>}
                          {f.verb}
                        </span>
                      );
                    })}
                  </p>
                ) : null}
                {nodeButton(n)}
                {selected === n.id && <div style={{ marginTop: "0.6rem" }}>{explanation}</div>}
              </li>
            ))}
          </ol>
        )}

        {(wide || predicting) && (
          <aside className="why-pane stack" aria-label="Explanation of the selected step">
            {predicting && next?.predict && predictBox}
            {wide && explanation}
          </aside>
        )}
      </div>
    </div>
  );
}
