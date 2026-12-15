"use client";

import { useRef, useState } from "react";
import { chapter, commonCaption, levels, plateCaptions, steps, type Path, type PlateState } from "@/content/renal/lesson";
import { Markers, Paras } from "./Evidence";
import ForceBalance from "./ForceBalance";
import { plateStateOf, STORAGE, useLesson, write, type Bookmark } from "./LessonState";
import RenalPlate from "./RenalPlate";

const pathLabel: Record<Path, string> = { loss: "Severe fluid loss", obstruction: "Obstruction downstream" };
const viewLabel: Record<PlateState, string> = { healthy: "Healthy", loss: "Reduced perfusion", obstruction: "Obstruction" };

const predictions: Record<Path, string> = {
  loss: "Before you look: if much less blood reaches the kidney and its compensation fails, which force across the filter changes, and in which direction?",
  obstruction: "Before you look: if urine cannot drain further down the urinary tract, which force across the filter changes, and in which direction?",
};

const kindLabel: Record<string, string> = {
  causation: "Causes",
  compensation: "Compensates",
  inhibition: "Inhibits",
  association: "Is associated with",
  risk: "Raises the risk of",
  "diagnostic clue": "Points towards",
  "unresolved hypothesis": "Unresolved hypothesis",
};

export default function LessonStage() {
  const { state, dispatch } = useLesson();
  const step = steps[state.step];
  const plate = plateStateOf(state);
  const caption = plateCaptions[plate];
  const isLast = state.step === steps.length - 1;
  const highlight = state.step === 1 && state.path && !state.revealed ? (state.path === "loss" ? "afferent" : "outlet") : null;
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Detour and bookmark flags belong to one step; moving on resets them.
  const here = `${state.step}-${state.path}`;
  const [detourAt, setDetourAt] = useState<string | null>(null);
  const [bookmarkedAt, setBookmarkedAt] = useState<string | null>(null);
  const detour = detourAt === here;
  const bookmarked = bookmarkedAt === here;
  const [zoom, setZoom] = useState(false);
  const setDetour = (on: boolean) => setDetourAt(on ? here : null);
  const why = step.why(state.path);
  const body = step.body(state.path)[state.level];
  const canAdvance = state.step !== 1 || (state.path && state.revealed);

  const go = (n: number) => {
    dispatch({ type: "go", step: n });
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };

  const next = () => {
    if (isLast) {
      document.getElementById("practice")?.scrollIntoView({ block: "start" });
      (document.querySelector("#practice h2") as HTMLElement | null)?.focus({ preventScroll: true });
    } else go(state.step + 1);
  };

  const bookmark = () => {
    let list: Bookmark[] = [];
    try {
      list = JSON.parse(localStorage.getItem(STORAGE.bookmarks) ?? "[]");
    } catch {}
    const label = `${step.title}${state.path && state.step > 0 ? ` (${pathLabel[state.path].toLowerCase()})` : ""}: why?`;
    if (!list.some((b) => b.step === state.step && b.path === state.path)) list.push({ step: state.step, path: state.path, label, at: new Date().toISOString().slice(0, 10) });
    write(STORAGE.bookmarks, list);
    window.dispatchEvent(new Event("ibn-sina:bookmarks"));
    setBookmarkedAt(here);
  };

  return (
    <section id="lesson" className="stage" aria-label="Lesson" data-step={step.id} data-level={state.level} data-path={state.path ?? "none"}>
      <div className="stage-head">
        <fieldset className="levels">
          <legend>Explanation level</legend>
          {levels.map((l) => (
            <label key={l.id} className="level-option">
              <input type="radio" name="level" value={l.id} checked={state.level === l.id} onChange={() => dispatch({ type: "level", level: l.id })} />
              <span>{l.label}</span>
            </label>
          ))}
        </fieldset>
        <h1 className={state.step === 0 ? "question" : "question question-compact"}>{chapter.question}</h1>
        {state.step === 0 && (
          <>
            <p className="observation">{chapter.observation}</p>
            <button type="button" className="go hero-action" onClick={next}>
              {step.next}
            </button>
          </>
        )}
      </div>

      <figure className="stage-figure" aria-labelledby="plate-caption">
        <div className="plate-head">
          <p className="plate-number">
            {chapter.figure}.{state.step + 1}
          </p>
          <p className="plate-title">{caption.title}</p>
        </div>
        <p className="plate-key" aria-live="polite">
          {caption.force}
        </p>
        <button type="button" className="text-button zoom-toggle" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? "Fit figure to screen" : "Enlarge figure"}
        </button>
        <div className={zoom ? "plate-wrap plate-wrap-zoom" : "plate-wrap"} tabIndex={zoom ? 0 : undefined} role={zoom ? "region" : undefined} aria-label={zoom ? "Enlarged figure, scroll sideways" : undefined}>
          <RenalPlate
            state={plate}
            playing={state.playing}
            slow={state.slow}
            restartToken={state.restartToken}
            highlight={highlight}
            title={`${chapter.figure}: ${caption.title}. Schematic, not to scale.`}
            description={caption.alt}
          />
        </div>
        <ul className="legend" aria-label="Key">
          <li>
            <span className="swatch swatch-blood" aria-hidden="true" /> Blood cells, staying in the vessels
          </li>
          <li>
            <span className="swatch swatch-filtrate" aria-hidden="true" /> Water and small solutes, including creatinine
          </li>
          <li>
            <span className="swatch swatch-push" aria-hidden="true" /> Pressure pushing fluid out
          </li>
          <li>
            <span className="swatch swatch-back" aria-hidden="true" /> Pressure pushing back
          </li>
        </ul>
        <div className="controls" role="group" aria-label="Animation controls">
          <button type="button" onClick={() => dispatch({ type: "play", playing: !state.playing })} aria-pressed={!state.playing} data-control="pause">
            {state.playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={() => dispatch({ type: "slow", slow: !state.slow })} aria-pressed={state.slow}>
            Slow motion
          </button>
          <button type="button" onClick={() => dispatch({ type: "restart" })}>
            Restart
          </button>
          <button type="button" onClick={next} disabled={!canAdvance}>
            Next step
          </button>
          <button type="button" onClick={() => dispatch({ type: "reset" })}>
            Reset to healthy
          </button>
        </div>
        <ForceBalance state={plate} />
        <figcaption id="plate-caption" className="plate-caption">
          {chapter.figure}.{state.step + 1}. {caption.title}. {isLast && plate !== "healthy" ? commonCaption : caption.force} Schematic: the number and speed of
          moving markers are illustrative, not measured data.
        </figcaption>
      </figure>

      <div className="stage-body" id={step.anchor}>
        <h2 id="step-heading" ref={headingRef} tabIndex={-1} className="step-title">
          {step.title}
        </h2>

        {state.step === 1 && (
          <div className="branch" role="group" aria-label="Choose a disturbance">
            {(["loss", "obstruction"] as Path[]).map((p) => (
              <button key={p} type="button" className="choice" aria-pressed={state.path === p} onClick={() => dispatch({ type: "choose", path: p })}>
                {pathLabel[p]}
              </button>
            ))}
          </div>
        )}

        {state.step === 1 && !state.path && <p className="hint">Pick one disturbance. You can come back for the other.</p>}

        {state.step === 1 && state.path && !state.revealed && (
          <div className="predict">
            <label htmlFor="prediction">{predictions[state.path]}</label>
            <textarea id="prediction" rows={3} placeholder="My prediction" />
            <p className="hint">The highlighted part of the plate is where the change begins.</p>
            <button type="button" className="go" onClick={() => dispatch({ type: "reveal" })}>
              Show the change
            </button>
          </div>
        )}

        {(state.step !== 1 || (state.path && state.revealed)) && (
          <div className="step-text" aria-live="polite">
            <Paras paras={body} scope={`${step.id}-${state.path ?? "x"}-${state.level}`} />
          </div>
        )}

        {isLast && (
          <div className="compare" role="radiogroup" aria-label="Compare states">
            {(["healthy", "loss", "obstruction"] as PlateState[]).map((v) => (
              <label key={v} className="level-option">
                <input type="radio" name="compare" value={v} checked={state.compareView === v} onChange={() => dispatch({ type: "compare", view: v })} />
                <span>{viewLabel[v]}</span>
              </label>
            ))}
          </div>
        )}

        {(state.step !== 1 || state.revealed) && (
          <div className="why">
            <button type="button" className="why-button" aria-expanded={state.whyOpen} aria-controls="why-pane" onClick={() => dispatch({ type: "why", open: !state.whyOpen })}>
              Why?
            </button>
            {state.whyOpen && (
              <div id="why-pane" className="why-pane" role="region" aria-label="The missing step">
                {!detour ? (
                  <>
                    <p className="why-kind">Link type: {kindLabel[why.kind]}</p>
                    <ol className="why-chain">
                      <li>
                        <span className="why-label">Before</span> {why.previous}
                      </li>
                      <li>
                        <span className="why-label">The link</span> {why.link}
                      </li>
                      <li>
                        <span className="why-label">So</span> {why.consequence}
                      </li>
                    </ol>
                    <p>
                      <span className="why-label">Only if</span> {why.conditions}
                    </p>
                    {why.exception && (
                      <p>
                        <span className="why-label">But</span> {why.exception}
                      </p>
                    )}
                    <p className="why-refs">
                      Evidence <Markers refs={why.refs} scope={`why-${step.id}-${state.path}`} />
                    </p>
                    <div className="why-actions">
                      {why.prerequisite && (
                        <button type="button" className="text-button" onClick={() => setDetour(true)}>
                          Help first: {why.prerequisite.label}
                        </button>
                      )}
                      <button type="button" className="text-button" onClick={bookmark} disabled={bookmarked}>
                        {bookmarked ? "Bookmarked in your notebook" : "Bookmark this question"}
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="why-kind">Detour: {why.prerequisite?.label}</p>
                    <p>{why.prerequisite?.text}</p>
                    <button type="button" className="text-button" onClick={() => setDetour(false)} autoFocus>
                      Back to “{step.title}”
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        <nav className="step-nav" aria-label="Lesson steps">
          <ol className="progress">
            {steps.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  aria-current={state.step === i ? "step" : undefined}
                  disabled={i >= 2 && !state.path}
                  onClick={() => go(i)}
                  aria-label={`Step ${i + 1}: ${s.title}`}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ol>
          <div className="step-buttons">
            <button type="button" onClick={() => go(state.step - 1)} disabled={state.step === 0}>
              Back
            </button>
            <button type="button" className="go" onClick={next} disabled={!canAdvance}>
              {step.next}
            </button>
          </div>
        </nav>
      </div>
    </section>
  );
}
