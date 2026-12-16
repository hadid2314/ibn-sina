"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { MechanismNode } from "@/content/gastro/types";
import type { Plate, PlateStage } from "@/content/gastro/plates/acute-pancreatitis";
import { LevelText, levelNames, levels } from "@/components/explorer/Levelled";
import { kindLabel } from "@/components/explorer/Mechanism";
import { useLevel } from "@/lib/useLocal";
import dynamic from "next/dynamic";
import PancreatitisArt from "./PancreatitisArt";
import Patient from "./Patient";

const Organs3D = dynamic(() => import("./Organs3D"), {
  ssr: false,
  loading: () => <p className="o3-loading">Loading the 3D view…</p>,
});
const Patient3D = dynamic(() => import("@/components/patient3d/Patient3D"), {
  ssr: false,
  loading: () => <p className="o3-loading">Loading the 3D patient…</p>,
});
const webglOk = () => {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
};
const noop = () => () => {};
const useWebgl = () => useSyncExternalStore(noop, webglOk, () => false);
const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const m = window.matchMedia(reducedQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useReduced = () => useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => true);

const PLAY_MS = 7000;
const narrowQuery = "(max-width: 900px)";
const subscribeNarrow = (cb: () => void) => {
  const m = window.matchMedia(narrowQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useNarrow = () => useSyncExternalStore(subscribeNarrow, () => window.matchMedia(narrowQuery).matches, () => false);

function Frame({ stage, prev, label, uid, crop }: { stage: PlateStage; prev?: PlateStage; label: string; uid: string; crop?: boolean }) {
  const show = useMemo(() => new Set<string>(stage.show), [stage]);
  const fresh = useMemo(() => new Set<string>(prev ? stage.show.filter((l) => !prev.show.includes(l)) : []), [stage, prev]);
  const focus = useMemo(() => new Set(stage.focus), [stage]);
  return <PancreatitisArt show={show} fresh={fresh} focus={focus} uid={uid} title={label} desc={stage.changed} crop={crop} />;
}

export function PlateKey({ plate }: { plate: Plate }) {
  return (
    <ul className="plate-key" aria-label="Key to the marks in the plate">
      {plate.key.map((k) => (
        <li key={k.mark}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" className="plate-svg">
            {k.mark === "granule" && <circle cx="12" cy="12" r="8" className="granule" />}
            {k.mark === "trypsin" && (
              <>
                <circle cx="12" cy="12" r="8" className="trypsin" />
                <path d="M7,12 L17,12 M12,7 L12,17" className="spark" />
              </>
            )}
            {k.mark === "enzyme" && <path d="M12,4 L20,12 L12,20 L4,12 Z" className="enzyme" />}
            {k.mark === "cyto" && <path d="M12,4 L20,19 L4,19 Z" className="cyto" />}
            {k.mark === "rbc" && <ellipse cx="12" cy="12" rx="10" ry="6" className="rbc" />}
            {k.mark === "drop" && <path d="M12,4 c-7,9 -7,16 0,16 c7,0 7,-7 0,-16 Z" className="drop" />}
            {k.mark === "ca" && <circle cx="12" cy="12" r="5" className="ca" />}
            {k.mark === "force" && <path d="M3,12 L19,12 M14,7 L20,12 L14,17" className="force" fill="none" />}
            {k.mark === "dashed" && <path d="M2,12 L22,12" className="force dashed" />}
          </svg>
          <span>{k.meaning}</span>
        </li>
      ))}
    </ul>
  );
}

type Props = { plate: Plate; nodes: MechanismNode[] };

/**
 * Steps through a stage plate. The drawing stays fixed; each step switches on
 * the overlays for one mechanism node, and the newly added ones fade in.
 * "Healthy" restores normal physiology at once. Level changes keep the step.
 */
export default function StagePlate({ plate, nodes }: Props) {
  const uid = useId().replace(/:/g, "");
  const [level, setLevel] = useLevel();
  // -1 is the healthy state.
  const [index, setIndex] = useState(-1);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [playRequested, setPlaying] = useState(false);
  const [board, setBoard] = useState(false);
  const [whole, setWhole] = useState(false);
  const narrow = useNarrow();
  const reduced = useReduced();
  const [view, setView] = useState<"drawing" | "3d">("drawing");
  // Motion is off by default for people who prefer reduced motion; anyone can switch it.
  const [motionChoice, setMotionChoice] = useState<boolean | null>(null);
  const moving = motionChoice ?? !reduced;
  const webgl = useWebgl();
  // "See inside" follows the stage (on when organs are involved) until the reader chooses.
  const [xrayChoice, setXray] = useState<boolean | null>(null);
  const figRef = useRef<HTMLDivElement>(null);

  const ordered = useMemo(
    () => nodes.map((n) => ({ node: n, stage: plate.stages.find((s) => s.node === n.id)! })).filter((x) => x.stage),
    [nodes, plate],
  );
  const last = ordered.length - 1;
  const playing = playRequested && index < last;

  const go = useCallback(
    (i: number) => {
      const target = Math.max(-1, Math.min(last, i));
      setPrevIndex(index);
      setIndex(target);
    },
    [index, last],
  );

  // Autoplay. Stops at the end. Pauses while the figure is off screen or the tab is hidden.
  useEffect(() => {
    if (!playing) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (figRef.current) io.observe(figRef.current);
    const t = window.setTimeout(() => {
      if (visible && !document.hidden) go(index + 1);
      else setPlaying(false);
    }, PLAY_MS);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [playing, index, last, go]);

  const current = index < 0 ? null : ordered[index];
  const autoXray = (index < 0 ? plate.healthy : ordered[index]?.stage)?.organs.length ? true : false;
  const xray = xrayChoice ?? autoXray;
  const stage = current ? current.stage : plate.healthy;
  const prev = prevIndex === null ? undefined : prevIndex < 0 ? plate.healthy : ordered[prevIndex]?.stage;
  const figNo = index < 0 ? `${plate.figure}.0` : `${plate.figure}.${index + 1}`;
  const label = current ? current.node.label : "Healthy pancreas";

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div className="plates">
      <div className="plate-bar">
        <div className="level-switch" role="group" aria-label="Explanation level">
          {levels.map((l) => (
            <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>
              {levelNames[l]}
            </button>
          ))}
        </div>
        <div className="plate-mode" role="group" aria-label="View">
          <button type="button" aria-pressed={!board} onClick={() => setBoard(false)}>
            One stage
          </button>
          <button type="button" aria-pressed={board} onClick={() => setBoard(true)}>
            All stages
          </button>
          <button type="button" className="ghost" onClick={() => window.print()}>
            Print with key
          </button>
        </div>
      </div>

      {!board && (
        <section className="plate-stage" aria-label="Stage plate" onKeyDown={onKey}>
          <div className="plate-fig" ref={figRef}>
            <div className="fig-switch" role="group" aria-label="Figure">
              <button type="button" aria-pressed={view === "drawing"} onClick={() => setView("drawing")}>
                Stage drawing
              </button>
              <button type="button" aria-pressed={view === "3d"} onClick={() => setView("3d")}>
                3D organs
              </button>
              <button type="button" className="ghost" aria-pressed={!moving} onClick={() => setMotionChoice(!moving)}>
                {moving ? "Pause motion" : "Play motion"}
              </button>
            </div>
            {view === "3d" ? (
              <figure className="o3">
                <div className="o3-canvas" aria-hidden="true">
                  <Organs3D focus={stage.organs} turning={moving} />
                </div>
                <figcaption>
                  <b>3D view.</b> Drag to turn it. Glowing: {stage.organs.length ? stage.organs.join(", ") : "nothing yet, this is the healthy state"}. Shapes are simplified, not anatomical data. The pancreas lies at the back, in front of the spine, which is why its pain is felt in the back.
                </figcaption>
              </figure>
            ) : (
            <figure>
              <Frame stage={stage} prev={prev} label={`${figNo}: ${label}`} uid={`${uid}-main`} crop={narrow && !whole} />
              {narrow && (
                <button type="button" className="linkish zoom-toggle" onClick={() => setWhole(!whole)}>
                  {whole ? "Zoom to this stage" : `Showing panel ${stage.focus.join(" and ")}. Show the whole figure`}
                </button>
              )}
              <figcaption>
                <b>Fig. {figNo}</b> {label}. Schematic, not to scale. Unreviewed draft.
              </figcaption>
            </figure>
            )}
          </div>

          <div className="plate-text">
            <div className="plate-controls">
              <button type="button" className="btn ghost small" onClick={() => go(-1)} aria-pressed={index < 0}>
                Healthy
              </button>
              <button type="button" className="btn ghost small" onClick={() => go(index - 1)} disabled={index < 0}>
                Back
              </button>
              <button type="button" className="btn" onClick={() => go(index + 1)} disabled={index >= last}>
                {index < 0 ? "Start the disease" : "Next stage"}
              </button>
              <button type="button" className="btn ghost small" onClick={() => setPlaying(!playing)} disabled={index >= last}>
                {playing ? "Pause" : "Play"}
              </button>
              <span className="count num" aria-live="polite">
                {index < 0 ? "Healthy" : `Stage ${index + 1} of ${ordered.length}`}
              </span>
            </div>

            <section className="patient-card" aria-label="The patient at this stage">
              {webgl ? (
                <div className="patient3d">
                  <div className="p3-canvas" role="img" aria-label={`3D patient: ${stage.patient.tags.join(", ") || "well"}. Drag to turn.`}>
                    <Patient3D look={stage.patient} organs={plate.patientOrgans} focus={stage.organs} xray={xray} moving={moving} />
                  </div>
                  <div className="p3-side">
                    <button type="button" className="btn ghost small" aria-pressed={xray} onClick={() => setXray(!xray)}>
                      {xray ? "Hide the inside" : "See inside"}
                    </button>
                    {stage.patient.tags.length > 0 && (
                      <ul className="patient-tags">
                        {stage.patient.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    )}
                    <p className="small-print">Drag to turn. A teaching figure, not a real patient.</p>
                  </div>
                </div>
              ) : (
                <Patient look={stage.patient} paused={!moving} label={`Cartoon patient: ${stage.patient.tags.join(", ") || "well"}`} />
              )}
            </section>
            <div className="card explain" aria-live="polite">
              <p className="kind-label">{current ? kindLabel[current.node.kind] : "Normal physiology"}</p>
              <h3>{label}</h3>
              <p className="changed">
                <b>In the picture: </b>
                {stage.changed}
              </p>
              {current && <LevelText text={current.node.why} level={level} />}
              {current?.node.uncertain && <p className="uncertain-note">This link is uncertain or debated.</p>}
              {current?.node.from?.length ? (
                <p className="because">
                  Arrives from:{" "}
                  {current.node.from.map((f, i) => (
                    <span key={f.id}>
                      {i > 0 && "; "}
                      <button type="button" className="linkish" onClick={() => go(ordered.findIndex((o) => o.node.id === f.id))}>
                        {nodes.find((m) => m.id === f.id)?.label}
                      </button>{" "}
                      ({f.verb})
                    </span>
                  ))}
                </p>
              ) : null}
            </div>

            <ol className="plate-steps" aria-label="Jump to a stage">
              {ordered.map((o, i) => (
                <li key={o.node.id}>
                  <button type="button" aria-current={i === index ? "step" : undefined} onClick={() => go(i)} className={`k-${o.node.kind}`}>
                    <span className="num">{i + 1}</span> {o.node.label}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className={`storyboard${board ? "" : " print-only"}`} aria-label="All stages as numbered frames">
        <h2>All stages</h2>
        <ol>
          {[{ stage: plate.healthy, label: "Healthy pancreas", kind: null as null | string, n: 0 }, ...ordered.map((o, i) => ({ stage: o.stage, label: o.node.label, kind: kindLabel[o.node.kind], n: i + 1 }))].map((f, i, all) => (
            <li key={f.stage.node}>
              <figure>
                <Frame stage={f.stage} prev={i > 0 ? all[i - 1].stage : undefined} label={`${plate.figure}.${f.n}: ${f.label}`} uid={`${uid}-b${f.n}`} />
                <figcaption>
                  <b>
                    Fig. {plate.figure}.{f.n}
                  </b>{" "}
                  {f.kind ? `${f.kind}: ` : ""}
                  {f.label}
                  <span>{f.stage.changed}</span>
                  <button type="button" className="linkish no-print" onClick={() => { setBoard(false); setPrevIndex(null); setIndex(f.n - 1); }}>
                    Open this stage large
                  </button>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </section>

      <section className="plate-notes" aria-label="Key and simplifications">
        <div>
          <h2>Key</h2>
          <PlateKey plate={plate} />
          <p className="small-print">A rose outline means the newest change. Dimmed panels are not involved at this stage but stay in place.</p>
        </div>
        <div>
          <h2>What the drawing simplifies</h2>
          <ul>
            {plate.simplifications.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
