"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import FrankStarling from "./FrankStarling";
import Pathway from "./Pathway";
import Equation from "./Equation";
import { heartState, stageAt, stages } from "@/lib/model";

// WebGL only exists in the browser, so the 3D scene is never server-rendered.
const Heart3D = dynamic(() => import("./Heart3D"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-sm opacity-60">Loading 3D heart</div>,
});

export default function ChapterFigures() {
  const [t, setT] = useState(0);
  const reduce = useReducedMotion();
  const s = heartState(t);
  const stage = stageAt(t);

  return (
    <>
      <section className="specimen" aria-labelledby="timeline-label">
        <div className="specimen-canvas" role="img" aria-label="3D left ventricle. It enlarges and beats less forcefully as heart failure progresses. Drag to rotate.">
          <Heart3D t={t} />
        </div>
        <div className="specimen-controls">
          <label id="timeline-label" htmlFor="timeline" className="font-display text-lg">
            Time
          </label>
          <input
            id="timeline"
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={t}
            onChange={(e) => setT(Number(e.target.value))}
            aria-valuetext={stage.name}
            className="timeline"
          />
          <ol className="timeline-stops" aria-hidden>
            {stages.map((st) => (
              <li key={st.name} style={{ left: `${st.at * 100}%` }} className={t >= st.at ? "is-past" : undefined} />
            ))}
          </ol>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={stage.name}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              aria-live="polite"
            >
              <p className="font-display text-2xl">{stage.name}</p>
              <p className="mt-1 text-[0.95rem] leading-relaxed">{stage.text}</p>
            </motion.div>
          </AnimatePresence>
          <dl className="vitals">
            <div><dt>Heart rate</dt><dd>{s.hr.toFixed(0)}<small> /min</small></dd></div>
            <div><dt>Stroke volume</dt><dd>{s.sv.toFixed(0)}<small> mL</small></dd></div>
            <div><dt>Ejection fraction</dt><dd>{(s.ef * 100).toFixed(0)}<small> %</small></dd></div>
            <div><dt>Cardiac output</dt><dd>{s.co.toFixed(1)}<small> L/min</small></dd></div>
          </dl>
        </div>
      </section>

      <figure className="figure">
        <Equation tex={String.raw`\text{CO} = \text{HR} \times \text{SV} \qquad \text{EF} = \frac{\text{SV}}{\text{EDV}}`} />
        <Equation
          tex={String.raw`${s.co.toFixed(1)}\ \text{L/min} = ${s.hr.toFixed(0)}\ \text{min}^{-1} \times ${s.sv.toFixed(0)}\ \text{mL}`}
        />
        <figcaption>Cardiac output and ejection fraction, with the values at the current point in time.</figcaption>
      </figure>

      <figure className="figure">
        <FrankStarling t={t} />
        <figcaption>
          Frank–Starling relationship. The dashed curve is the healthy heart; the solid curve flattens as contractility is lost.
          The marker shows where this heart is working.
        </figcaption>
      </figure>

      <figure className="figure">
        <Pathway t={t} />
        <figcaption>From injury to congestion. Drag the steps to rearrange them; they light up as time moves on.</figcaption>
      </figure>
    </>
  );
}
