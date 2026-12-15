"use client";

import { chapter, plateCaptions, steps, type PlateState } from "@/content/renal/lesson";
import { Paras } from "./Evidence";
import { useLesson } from "./LessonState";
import RenalPlate from "./RenalPlate";

/**
 * The printed equivalent of the interactive sequence: ordered static frames
 * with the same figure numbers, and every step's text at the reader's level.
 * Hidden on screen.
 */
export default function PrintFrames() {
  const { state } = useLesson();
  const frames: PlateState[] = ["healthy", "loss", "obstruction"];
  return (
    <section className="print-only print-frames">
      <h2>{chapter.figure} in print</h2>
      {frames.map((f, i) => (
        <figure key={f} className="print-frame">
          <RenalPlate state={f} playing={false} slow={false} still title={plateCaptions[f].title} description={plateCaptions[f].alt} idPrefix={`print-${f}`} />
          <figcaption>
            {chapter.figure}.{["a", "b", "c"][i]}. {plateCaptions[f].title}. {plateCaptions[f].force} {plateCaptions[f].alt}
          </figcaption>
        </figure>
      ))}
      {steps.map((s) => (
        <div key={s.id} className="print-step">
          <h3>{s.title}</h3>
          {(s.id === "disturbance" ? (["loss", "obstruction"] as const) : ([state.path ?? "loss"] as const)).map((p) => (
            <Paras key={p} paras={s.body(p)[state.level]} scope={`print-${s.id}-${p}`} />
          ))}
        </div>
      ))}
    </section>
  );
}
