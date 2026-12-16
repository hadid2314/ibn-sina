"use client";

import "./patient.css";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { MechanismNode } from "@/content/gastro/types";
import type { Plate } from "@/content/gastro/plates/acute-pancreatitis";
import { useReduced, useWebgl } from "@/lib/browserCaps";
import Patient from "@/components/plates/Patient";

const Patient3D = dynamic(() => import("./Patient3D"), {
  ssr: false,
  loading: () => <p className="pv-loading">Loading the 3D patient…</p>,
});

type Props = {
  plate: Plate;
  nodes: MechanismNode[];
  /** Link to the full stage-by-stage page. */
  stagesHref?: string;
  /** When set, the figure follows this mechanism step and hides its own stepper. */
  nodeId?: string | null;
  /** Level-aware wording for a node label. */
  labelFor?: (label: string) => string;
};

/**
 * The 3D patient for a condition, compact enough for a study page. It steps
 * through the mechanism on its own, or follows a step chosen elsewhere
 * (the Mechanism tab). Falls back to the 2D figure without WebGL.
 */
export default function PatientViewer({ plate, nodes, stagesHref, nodeId, labelFor = (t) => t }: Props) {
  const ordered = nodes
    .map((n) => ({ node: n, stage: plate.stages.find((s) => s.node === n.id) }))
    .filter((x): x is { node: MechanismNode; stage: NonNullable<typeof x.stage> } => !!x.stage);
  const last = ordered.length - 1;
  const [own, setOwn] = useState(-1);
  const controlled = nodeId !== undefined;
  const index = controlled ? ordered.findIndex((o) => o.node.id === nodeId) : own;
  const current = index >= 0 ? ordered[index] : null;
  const stage = current ? current.stage : plate.healthy;

  const reduced = useReduced();
  const webgl = useWebgl();
  const [motionChoice, setMotion] = useState<boolean | null>(null);
  const moving = motionChoice ?? !reduced;
  // Stop drawing while the figure is scrolled out of view or its tab is hidden.
  const box = useRef<HTMLElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const el = box.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // "See inside" follows the stage until the reader chooses; the choice resets when the stage changes.
  const [xrayFor, setXrayFor] = useState<{ index: number; on: boolean } | null>(null);
  const autoXray = (stage.organs?.length ?? 0) > 0;
  const xray = xrayFor && xrayFor.index === index ? xrayFor.on : autoXray;
  const tags = stage.patient.tags;
  const title = current ? labelFor(current.node.label) : "Before the illness";

  return (
    <figure ref={box} className="patient-viewer" aria-label="The patient, in 3D">
      <div className="pv-head">
        <b>The patient</b>
        <span className="pv-count" aria-live="polite">
          {index < 0 ? "Healthy" : `Stage ${index + 1} of ${ordered.length}`}
        </span>
      </div>
      <p className="pv-title">{title}</p>
      {webgl ? (
        <div className="pv-canvas" role="img" aria-label={`3D patient: ${tags.join(", ") || "well"}. Drag to turn.`}>
          <Patient3D look={stage.patient} organs={plate.patientOrgans} focus={stage.organs} xray={xray} moving={moving && onScreen} />
        </div>
      ) : (
        <Patient look={stage.patient} paused={!moving} label={`Patient: ${tags.join(", ") || "well"}`} />
      )}
      {tags.length > 0 && (
        <ul className="pv-tags">
          {tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      <div className="pv-controls">
        {!controlled && (
          <>
            <button type="button" className="pv-btn" onClick={() => setOwn(-1)} disabled={own < 0} aria-label="Healthy">
              Healthy
            </button>
            <button type="button" className="pv-btn" onClick={() => setOwn(Math.max(-1, own - 1))} disabled={own < 0} aria-label="Previous stage">
              Back
            </button>
            <button type="button" className="pv-btn strong" onClick={() => setOwn(Math.min(last, own + 1))} disabled={own >= last} aria-label="Next stage of the patient">
              {own < 0 ? "Start" : "Next"}
            </button>
          </>
        )}
        {webgl && (
          <button type="button" className="pv-btn" aria-pressed={xray} onClick={() => setXrayFor({ index, on: !xray })}>
            {xray ? "Hide inside" : "See inside"}
          </button>
        )}
        <button type="button" className="pv-btn" onClick={() => setMotion(!moving)}>
          {moving ? "Pause" : "Play"}
        </button>
      </div>
      <figcaption className="pv-note">
        {controlled ? "Follows the step you select in the map. " : ""}Drag to turn. A teaching figure, not a real patient.
        {stagesHref && (
          <>
            {" "}
            <Link href={stagesHref}>See every stage drawn</Link>
          </>
        )}
      </figcaption>
    </figure>
  );
}
