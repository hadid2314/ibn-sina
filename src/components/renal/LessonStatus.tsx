"use client";

import { levels, steps } from "@/content/renal/lesson";
import { useLesson } from "./LessonState";

const pathName = { loss: "severe fluid loss", obstruction: "obstruction" } as const;

/** The reader's place in the lesson, shown in the spine so it is visible from anywhere in the chapter. */
export default function LessonStatus() {
  const { state, jumpTo } = useLesson();
  if (!state.hydrated) return null;
  const step = steps[state.step];
  const level = levels.find((l) => l.id === state.level)?.label;
  return (
    <div className="lesson-status">
      <p className="status-line">
        Your place: step {state.step + 1} of {steps.length}, {step.title.toLowerCase()}
        {state.path && state.step > 0 ? `, ${pathName[state.path]}` : ""}. Reading as {level?.toLowerCase()}.
      </p>
      <button type="button" className="text-button" onClick={() => jumpTo(state.step, state.path)}>
        Return to this step
      </button>
    </div>
  );
}
