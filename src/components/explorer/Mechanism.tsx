"use client";

import {
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { Level, MechanismNode, NodeKind } from "@/content/gastro/types";
import { LevelText } from "./Levelled";
import { useLv } from "./LevelContext";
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
const useWide = () =>
  useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(wideQuery).matches,
    () => true,
  );

export function Legend() {
  const kinds: NodeKind[] = [
    "trigger",
    "process",
    "compensation",
    "symptom",
    "sign",
    "lab",
    "complication",
  ];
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
  /** Where the reader came from (a Why? link), so they can go straight back. */
  back?: { label: string; onBack: () => void };
  /** Told which step is selected, so a figure elsewhere (the 3D patient) can follow it. */
  onStep?: (nodeId: string) => void;
  /** Steps where other conditions can branch off (branch point trial). Marked on the map. */
  branchIds?: string[];
  /** Rendered under the selected step's explanation when that step is a branch point. */
  renderBranch?: (nodeId: string) => ReactNode;
};

/**
 * A Calgary-style causal map revealed one link at a time. The layout of every box
 * is fixed from the start (hidden boxes keep their place), so the map never
 * reflows as it grows. On narrow screens the same map is a vertical chain with
 * each arrow written out in words.
 */
export default function Mechanism({
  nodes,
  level,
  initialFocus,
  onClaim,
  back,
  onStep,
  branchIds,
  renderBranch,
}: Props) {
  const focusIndex = initialFocus
    ? nodes.findIndex((n) => n.id === initialFocus)
    : -1;
  // Advanced readers start with the whole map; the others build it one link at a time.
  const [revealed, setRevealed] = useState(
    focusIndex >= 0 ? focusIndex + 1 : level === "advanced" ? nodes.length : 1,
  );
  const [printing, setPrinting] = useState(false);
  const [selected, setSelected] = useState(
    focusIndex >= 0 ? nodes[focusIndex].id : nodes[0].id,
  );
  const [predicting, setPredicting] = useState(false);
  const [prediction, setPrediction] = useState("");
  const [lastNew, setLastNew] = useState<string | null>(null);
  const lv = useLv();
  const wideScreen = useWide();
  // Beginners always get the chain: one box under another, each arrow written as words.
  const wide = wideScreen && level !== "beginner";
  const showClaims = level !== "beginner";
  const mapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState(true);

  const rows = useMemo(() => {
    const depth: Record<string, number> = {};
    for (const n of nodes)
      depth[n.id] = n.from?.length
        ? Math.max(...n.from.map((f) => (depth[f.id] ?? 0) + 1))
        : 0;
    const byDepth: MechanismNode[][] = [];
    nodes.forEach((n) => (byDepth[depth[n.id]] ??= []).push(n));
    // Order each row under its parents (barycentre) so arrows cross as little as possible.
    const x: Record<string, number> = {};
    return byDepth.filter(Boolean).map((row) => {
      const score = (n: MechanismNode) => {
        const xs = (n.from ?? [])
          .map((f) => x[f.id])
          .filter((v) => v !== undefined);
        return xs.length
          ? xs.reduce((a, b) => a + b, 0) / xs.length
          : nodes.indexOf(n);
      };
      const sorted = [...row].sort(
        (a, b) => score(a) - score(b) || nodes.indexOf(a) - nodes.indexOf(b),
      );
      sorted.forEach((n, i) => (x[n.id] = (i + 0.5) / sorted.length));
      return sorted;
    });
  }, [nodes]);

  const visible = new Set(nodes.slice(0, revealed).map((n) => n.id));
  const edges: Edge[] = nodes.flatMap((n) =>
    (n.from ?? [])
      .filter((f) => visible.has(n.id) && visible.has(f.id))
      .map((f) => ({ key: `${f.id}>${n.id}`, from: f.id, to: n.id })),
  );
  const wires = useWires(
    mapRef,
    wide ? edges : [],
    `${revealed}|${wide}|${level}`,
  );
  const edgeMeta = Object.fromEntries(
    nodes.flatMap((n) => (n.from ?? []).map((f) => [`${f.id}>${n.id}`, f])),
  );

  const current = nodes.find((n) => n.id === selected) ?? nodes[0];
  useEffect(() => {
    onStep?.(selected);
  }, [selected, onStep]);
  const next = nodes[revealed];
  const done = revealed >= nodes.length;

  const reveal = (count: number) => {
    const target = Math.min(count, nodes.length);
    setRevealed(target);
    setSelected(nodes[target - 1].id);
    setLastNew(nodes[target - 1].id);
    setPredicting(false);
    setPrediction("");
    // Keep the newest box in view without jumping the page about.
    const id = nodes[target - 1].id;
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const smoothly = !window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches
          ? "smooth"
          : "auto";
        if (wide && fit) {
          // The map fits the window: line the controls up under the sticky bar once, then stay still.
          const bar =
            document
              .querySelector<HTMLElement>(".level-bar")
              ?.getBoundingClientRect().bottom ?? 0;
          const ctl =
            document
              .querySelector<HTMLElement>(".mech .mech-controls")
              ?.getBoundingClientRect().top ?? 0;
          if (Math.abs(ctl - bar - 12) > 4)
            window.scrollBy({ top: ctl - bar - 12, behavior: smoothly });
          return;
        }
        const el = document.querySelector<HTMLElement>(
          `.mech [data-wire="${CSS.escape(id)}"]`,
        );
        if (!el) return;
        const r = el.getBoundingClientRect();
        const topLimit = 170;
        if (r.top >= topLimit && r.bottom <= window.innerHeight - 16) return;
        const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches;
        const delta =
          r.top < topLimit
            ? r.top - topLimit
            : r.bottom - window.innerHeight + 48;
        window.scrollBy({ top: delta, behavior: smooth ? "smooth" : "auto" });
      }),
    );
  };
  // Print the map at its on-screen width, scaled to the page, so the arrows stay attached to their boxes.
  useEffect(() => {
    const fit = () => {
      const map = mapRef.current;
      // Measure the on-screen layout only; once print styles apply the numbers would describe the page instead.
      if (!map || window.matchMedia("print").matches) return;
      const w = map.offsetWidth + 34;
      const h = map.offsetHeight + 34;
      const host = frameRef.current?.parentElement ?? map;
      host.style.setProperty("--print-w", `${w}px`);
      host.style.setProperty("--print-h", `${h}px`);
      host.style.setProperty(
        "--print-zoom",
        String(Math.min(1, 1000 / w, 560 / h)),
      );
    };
    window.addEventListener("beforeprint", fit);
    return () => window.removeEventListener("beforeprint", fit);
  }, []);
  // Fit the whole map into the window below the sticky bar, so nobody has to scroll to follow it.
  useEffect(() => {
    const inner = mapRef.current;
    const frame = frameRef.current;
    if (!inner || !frame) return;
    const apply = () => {
      if (window.matchMedia("print").matches) return;
      const natural = inner.offsetHeight;
      if (!fit) {
        inner.style.transform = "";
        frame.style.height = "";
        return;
      }
      const bar =
        document
          .querySelector<HTMLElement>(".level-bar")
          ?.getBoundingClientRect().height ?? 0;
      const controls =
        frame
          .closest(".mech")
          ?.querySelector<HTMLElement>(".mech-controls")
          ?.getBoundingClientRect().height ?? 0;
      const available = window.innerHeight - bar - controls - 48;
      const k = Math.max(0.5, Math.min(1, available / natural));
      inner.style.transform = k < 1 ? `scale(${k})` : "";
      frame.style.height = k < 1 ? `${Math.ceil(natural * k) + 4}px` : "";
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(inner);
    window.addEventListener("resize", apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
    };
  }, [fit, wide]);
  const printMap = () => {
    setRevealed(nodes.length);
    setPrinting(true);
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        setTimeout(() => {
          window.print();
          setPrinting(false);
        }, 60),
      ),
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
    const branch = branchIds?.includes(n.id);
    return (
      <button
        key={n.id}
        type="button"
        data-wire={n.id}
        className={`node k-${n.kind}${n.uncertain ? " uncertain" : ""}${shown ? "" : " ghost"}${lastNew === n.id ? " is-new" : ""}${branch ? " has-branch" : ""} ${extra}`}
        aria-pressed={selected === n.id}
        aria-hidden={shown ? undefined : true}
        tabIndex={shown ? 0 : -1}
        onClick={() => setSelected(n.id)}
      >
        <span className="sr-only">{kindLabel[n.kind]}: </span>
        {lv(n.label)}
        {branch && (
          <span className="sr-only"> (other conditions can arise here)</span>
        )}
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
      <textarea
        id="predict-box"
        rows={3}
        value={prediction}
        onChange={(e) => setPrediction(e.target.value)}
        placeholder="Type or say your guess. Spelling does not matter."
      />
      <button
        type="button"
        className="btn"
        onClick={() => reveal(revealed + 1)}
      >
        Reveal the next step
      </button>
    </div>
  ) : null;

  const explanation = (
    <div className="card explain" aria-live="polite">
      <p className="kind-label">{kindLabel[current.kind]}</p>
      <h3>{lv(current.label)}</h3>
      <LevelText text={current.why} level={level} />
      {current.uncertain && (
        <p className="uncertain-note">
          This link is uncertain or debated, so it is drawn dashed.
        </p>
      )}
      {current.from?.length ? (
        <p className="because">
          Arrives from:{" "}
          {current.from.map((f, i) => (
            <span key={f.id}>
              {i > 0 && "; "}
              <button
                type="button"
                className="linkish"
                onClick={() => setSelected(f.id)}
              >
                {lv(nodes.find((m) => m.id === f.id)?.label)}
              </button>{" "}
              ({f.verb})
            </span>
          ))}
        </p>
      ) : (
        <p className="because">This is where the chain starts.</p>
      )}
      {showClaims && (
        <p>
          <ClaimChips ids={current.claims} onOpen={onClaim} />
        </p>
      )}
      {branchIds?.includes(current.id) && renderBranch?.(current.id)}
    </div>
  );

  const label = (id: string) => lv(nodes.find((m) => m.id === id)?.label);
  const typeName = {
    causes: "causes",
    compensates: "compensation",
    worsens: "makes worse",
    reveals: "shows up as",
    risk: "can lead to",
  } as const;

  return (
    <div className={`mech lvl-${level}${printing ? " printing" : ""}`}>
      {back && (
        <p className="back-link">
          <button
            type="button"
            className="btn ghost small"
            onClick={back.onBack}
          >
            <span aria-hidden="true">← </span>Back to {back.label}
          </button>
        </p>
      )}
      <Legend />
      <div className="mech-controls">
        <button type="button" className="btn" onClick={step} disabled={done}>
          {done
            ? "Map complete"
            : predicting
              ? "Reveal the next step"
              : "Next step"}
        </button>
        <button
          type="button"
          className="btn ghost small"
          onClick={() => reveal(Math.max(1, revealed - 1))}
          disabled={revealed <= 1}
        >
          Back a step
        </button>
        <button
          type="button"
          className="btn ghost small"
          onClick={() => reveal(nodes.length)}
          disabled={done}
        >
          Show the whole map
        </button>
        <button
          type="button"
          className="btn ghost small"
          onClick={() => reveal(1)}
          disabled={revealed <= 1}
        >
          Start again
        </button>
        {wide && (
          <button
            type="button"
            className="btn ghost small"
           
            onClick={() => setFit((f) => !f)}
          >
            {fit ? "Actual size" : "Fit to screen"}
          </button>
        )}
        <button type="button" className="btn ghost small" onClick={printMap}>
          {level === "beginner" ? "Print the steps" : "Print map and key"}
        </button>
        <span className="count num" aria-live="polite">
          Step {revealed} of {nodes.length}
        </span>
      </div>

      <div className="mech-layout">
        {wide ? (
          <div className="map-frame">
            <div className={`map${fit ? " is-fit" : ""}`} ref={frameRef}>
              <div className="map-inner" ref={mapRef}>
                <svg className="wires" aria-hidden="true">
                  <defs>
                    <marker
                      id="arrowhead"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
                    </marker>
                  </defs>
                  {wires.map((w, wi) => {
                    const meta = edgeMeta[w.key];
                    const active = w.key.endsWith(`>${selected}`);
                    const touching = active || w.key.startsWith(`${selected}>`);
                    const isNew =
                      lastNew !== null && w.key.endsWith(`>${lastNew}`);
                    return (
                      <g
                        key={w.key}
                        style={{
                          color: active ? "var(--rose)" : "var(--ink-2)",
                        }}
                      >
                        <path
                          d={w.d}
                          className={`${meta?.type ?? "causes"}${active ? " is-active" : ""}${isNew ? " is-new" : ""}`}
                          markerEnd="url(#arrowhead)"
                        />
                        {meta && touching && (
                          <text
                            x={w.mx}
                            y={
                              w.my +
                              (w.key.startsWith(`${selected}>`) &&
                              wires.filter(
                                (x, xi) =>
                                  xi < wi && x.key.startsWith(`${selected}>`),
                              ).length % 2
                                ? 15
                                : 0)
                            }
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={active ? "is-active" : undefined}
                          >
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
            </div>
          </div>
        ) : (
          <ol className="chain" aria-label="Causal chain">
            {nodes.map((n, idx) => (
              <li key={n.id} className={idx < revealed ? undefined : "chain-later"}>
                {n.from?.length ? (
                  <p className="from">
                    <span aria-hidden="true">↓ </span>
                    {n.from.map((f, i) => {
                      const right =
                        idx > 0 &&
                        nodes[idx - 1].id === f.id &&
                        n.from!.length === 1;
                      return (
                        <span key={f.id}>
                          {i > 0 && "; "}
                          {right ? (
                            <span className="sr-only">
                              {lv(nodes.find((m) => m.id === f.id)?.label)}{" "}
                            </span>
                          ) : (
                            <b>
                              {lv(nodes.find((m) => m.id === f.id)?.label)}{" "}
                            </b>
                          )}
                          {f.verb}
                        </span>
                      );
                    })}
                  </p>
                ) : null}
                <span className="chain-n num" aria-hidden="true">
                  {idx + 1}
                </span>
                {nodeButton(n)}
                {selected === n.id && !wideScreen && (
                  <div style={{ marginTop: "0.6rem" }}>{explanation}</div>
                )}
              </li>
            ))}
          </ol>
        )}

        {(wideScreen || predicting) && (
          <aside
            className="why-pane stack"
            aria-label="Explanation of the selected step"
          >
            {predicting && next?.predict && predictBox}
            {wideScreen && explanation}
          </aside>
        )}
      </div>

      {level === "advanced" && (
        <section className="link-table" aria-labelledby="links-h">
          <h3 id="links-h">Every link in the map</h3>
          <p className="level-hint">
            For checking the logic: what drives what, the kind of link, and the
            claim each step rests on.
          </p>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">From</th>
                  <th scope="col">Link</th>
                  <th scope="col">To</th>
                  <th scope="col">Kind of link</th>
                  <th scope="col">Evidence</th>
                </tr>
              </thead>
              <tbody>
                {nodes.flatMap((n) =>
                  (n.from ?? []).map((f) => (
                    <tr key={`${f.id}>${n.id}`}>
                      <td>{label(f.id)}</td>
                      <td>
                        <i>{f.verb}</i>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="linkish"
                          onClick={() => setSelected(n.id)}
                        >
                          {lv(n.label)}
                        </button>
                      </td>
                      <td>
                        {typeName[f.type ?? "causes"]}
                        {n.uncertain ? ", uncertain" : ""}
                      </td>
                      <td>
                        <ClaimChips ids={n.claims} onOpen={onClaim} />
                      </td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <h3 className="print-only print-steps-title">
        {level === "beginner" ? "What each step means" : level === "advanced" ? "Every step, with its evidence" : "Every step explained"}
      </h3>
      <ol className="print-steps" aria-hidden="true">
        {nodes.map((n) => (
          <li key={n.id}>
            <b>
              {level === "beginner" ? lv(n.label) : `${kindLabel[n.kind]}: ${lv(n.label)}`}
            </b>
            {n.from?.length ? (
              <span>
                {" "}
                (from{" "}
                {n.from.map((f) => `${label(f.id)}, ${f.verb}`).join("; ")})
              </span>
            ) : null}
            <span className="print-why"> {lv(n.why)}</span>
            {level === "advanced" && n.claims?.length ? <span className="print-claims"> [{n.claims.join(", ")}]</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
