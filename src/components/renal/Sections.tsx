"use client";

import { useEffect, useId, useState } from "react";
import { caseStudy, confusables, discovery, practice, transfer } from "@/content/renal/lesson";
import { dependentsOf, editorialTasks, sources } from "@/lib/evidence";
import { Markers, Paras } from "./Evidence";
import { forgetDevice, STORAGE, useLesson, write, type Bookmark } from "./LessonState";

/* ---------- Fictional case ---------- */

export function CaseStudy() {
  const [answer, setAnswer] = useState("");
  const [shown, setShown] = useState(false);
  const id = useId();
  return (
    <section id={caseStudy.anchor} className="section case" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>Alex’s first blood test</h2>
      <p className="tag">{caseStudy.label}</p>
      <p className="lede">{caseStudy.intro}</p>
      <table className="results">
        <caption>Serum creatinine ({caseStudy.unit}). {caseStudy.note}</caption>
        <tbody>
          {caseStudy.results.map((r) => (
            <tr key={r.when}>
              <th scope="row">{r.when}</th>
              <td className="num">{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <label htmlFor={`${id}-a`} className="prompt">
        {caseStudy.prompt}
      </label>
      <textarea id={`${id}-a`} rows={4} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="In my own words…" />
      <button type="button" className="go" onClick={() => setShown(true)} aria-expanded={shown} aria-controls={`${id}-model`}>
        {answer.trim() ? "Compare with a model answer" : "Show a model answer"}
      </button>
      <div id={`${id}-model`} hidden={!shown} className="model">
        <h3>A model answer</h3>
        <Paras paras={caseStudy.model} scope="case-model" />
        <fieldset className="self-check">
          <legend>Check your own answer. No answer is sent anywhere.</legend>
          {caseStudy.selfCheck.map((s) => (
            <label key={s}>
              <input type="checkbox" /> {s}
            </label>
          ))}
        </fieldset>
      </div>
      <aside className="guidance" aria-label="UK guidance">
        <h3>UK guidance: detecting acute kidney injury</h3>
        <Paras paras={caseStudy.guidance} scope="case-guidance" />
        <p className="small">
          <a href={caseStudy.guidanceLink}>Read NICE NG148 recommendation 1.3.1 in full</a>. Checked against the NICE website on {caseStudy.checked}. NICE guidance is written for England; other UK nations may differ.
        </p>
      </aside>
    </section>
  );
}

/* ---------- Easy to confuse ---------- */

export function Confusables() {
  return (
    <section id={confusables.anchor} className="section" aria-labelledby="confusables-h">
      <h2 id="confusables-h">{confusables.title}</h2>
      <p className="lede">{confusables.intro}</p>
      <dl className="confusables">
        {confusables.items.map((c) => (
          <div key={c.term}>
            <dt>{c.term}</dt>
            <dd>
              {c.what}
              <Markers refs={c.refs} scope={`conf-${c.term}`} />
            </dd>
            <dd className="cannot">{c.cannot}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ---------- Practice ---------- */

export function Practice() {
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [own, setOwn] = useState(false);
  const [done, setDone] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);
  const q = practice[qi];
  const chosen = picked !== null ? q.options[picked] : null;

  const nextQ = () => {
    if (qi === practice.length - 1) setDone(true);
    else setQi(qi + 1);
    setPicked(null);
    setOwn(false);
  };
  const restart = () => {
    setQi(0);
    setPicked(null);
    setDone(false);
    setOwn(false);
    setShowTransfer(false);
  };

  return (
    <section id="practice" className="section practice" aria-labelledby="practice-h">
      <h2 id="practice-h" tabIndex={-1}>
        Test your reasoning
      </h2>
      {!done ? (
        <div className="question-card" data-question={q.id}>
          <p className="counter">
            Question {qi + 1} of {practice.length}
          </p>
          <h3>{q.prompt}</h3>
          <div className="options" role="group" aria-label="Answers">
            {q.options.map((o, i) => (
              <button
                key={i}
                type="button"
                className="option"
                aria-pressed={picked === i}
                disabled={!!chosen?.correct}
                data-correct={o.correct ? "true" : undefined}
                onClick={() => setPicked(i)}
              >
                {o.text}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="feedback">
            {chosen && (
              <>
                <p className={chosen.correct ? "right" : "wrong"}>
                  <strong>{chosen.correct ? "Correct." : "Not quite."}</strong> {chosen.feedback}
                  <Markers refs={q.refs} scope={`q-${q.id}`} />
                </p>
                {!chosen.correct && (
                  <button type="button" onClick={() => setPicked(null)}>
                    Try again
                  </button>
                )}
                {chosen.correct && (
                  <>
                    <p className="small">Picked it for the right reason? Explain the mechanism without the options.</p>
                    {!own ? (
                      <button type="button" className="text-button" onClick={() => setOwn(true)}>
                        Explain it in my own words
                      </button>
                    ) : (
                      <>
                        <label className="sr-only" htmlFor={`own-${q.id}`}>
                          Your explanation
                        </label>
                        <textarea id={`own-${q.id}`} rows={3} placeholder="Because…" />
                        <p className="small">Short version: {q.explain}</p>
                      </>
                    )}
                    <button type="button" className="go" onClick={nextQ}>
                      {qi === practice.length - 1 ? "Finish" : "Next question"}
                    </button>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="question-card">
          <h3>A different case</h3>
          <p className="tag">{transfer.label}</p>
          <p>{transfer.text}</p>
          <label htmlFor="transfer-a" className="prompt">
            {transfer.prompt}
          </label>
          <textarea id="transfer-a" rows={4} />
          <button type="button" className="go" onClick={() => setShowTransfer(true)} aria-expanded={showTransfer}>
            Show a model answer
          </button>
          {showTransfer && (
            <div className="model">
              <Paras paras={transfer.model} scope="transfer" />
            </div>
          )}
          <button type="button" onClick={restart}>
            Repeat the practice
          </button>
        </div>
      )}
    </section>
  );
}

/* ---------- Discovery and notebook ---------- */

type Notebook = { prediction: string; evidence: string; revised: string; open: string };
const emptyNotebook: Notebook = { prediction: "", evidence: "", revised: "", open: "" };
const notebookFields: { key: keyof Notebook; label: string }[] = [
  { key: "prediction", label: "My first prediction" },
  { key: "evidence", label: "Evidence I looked at" },
  { key: "revised", label: "My revised explanation" },
  { key: "open", label: "A question I still have" },
];

function readJSON<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function Discovery() {
  const { state } = useLesson();
  return (
    <section id={discovery.anchor} className="section discovery" aria-labelledby="discovery-h">
      <h2 id="discovery-h">{discovery.title}</h2>
      <div className="evidence-levels">
        <p>
          <span className="status-label">Established</span> {discovery.established.text}
          <Markers refs={discovery.established.refs} scope="disc-est" />
        </p>
        <p>
          <span className="status-label">Proposed by one group</span> {discovery.proposed.text}
          <Markers refs={discovery.proposed.refs} scope="disc-prop" />
        </p>
        <p>
          <span className="status-label">Your question</span> {discovery.open}
        </p>
      </div>
      <h3>Your notebook</h3>
      {/* Stored notes exist only in the browser, so the notebook renders once the page has loaded there. */}
      {state.hydrated ? <NotebookPanel /> : <p className="small">Loading your notebook…</p>}
    </section>
  );
}

function NotebookPanel() {
  const { jumpTo } = useLesson();
  const [nb, setNb] = useState<Notebook>(() => ({ ...emptyNotebook, ...readJSON<Partial<Notebook>>(STORAGE.notebook, {}) }));
  const [marks, setMarks] = useState<Bookmark[]>(() => readJSON<Bookmark[]>(STORAGE.bookmarks, []));
  const [status, setStatus] = useState("Saved only in this browser on this device.");

  useEffect(() => {
    const load = () => setMarks(readJSON<Bookmark[]>(STORAGE.bookmarks, []));
    window.addEventListener("ibn-sina:bookmarks", load);
    return () => window.removeEventListener("ibn-sina:bookmarks", load);
  }, []);

  const update = (k: keyof Notebook, v: string) => {
    const next = { ...nb, [k]: v };
    setNb(next);
    setStatus(write(STORAGE.notebook, next) ? "Saved in this browser." : "This browser is not allowing storage, so notes will be lost when you leave.");
  };

  const exportNotes = () => {
    const text = [
      "The Foundations of Pathophysiology: renal notebook",
      `Exported ${new Date().toISOString().slice(0, 10)}`,
      "",
      ...notebookFields.flatMap((f) => [f.label, nb[f.key] || "(empty)", ""]),
      "Bookmarked questions",
      ...(marks.length ? marks.map((m) => `- ${m.label} (${m.at})`) : ["(none)"]),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "renal-notebook.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const clear = () => {
    forgetDevice();
    setNb(emptyNotebook);
    setMarks([]);
    setStatus("Everything this chapter stored on this device has been cleared, including your level and place in the lesson.");
  };

  return (
    <>
      <p className="small" aria-live="polite">
        {status} Nothing leaves your device. Do not write anything about real patients here.
      </p>
      <div className="notebook">
        {notebookFields.map((f) => (
          <label key={f.key}>
            <span>{f.label}</span>
            <textarea rows={3} value={nb[f.key]} onChange={(e) => update(f.key, e.target.value)} />
          </label>
        ))}
      </div>
      {marks.length > 0 && (
        <>
          <h4>Bookmarked questions</h4>
          <ul className="bookmarks">
            {marks.map((m) => (
              <li key={`${m.step}-${m.path}`}>
                {m.label}{" "}
                <button type="button" className="text-button" onClick={() => jumpTo(m.step, m.path)}>
                  Return to this step
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="row">
        <button type="button" onClick={exportNotes}>
          Download my notes
        </button>
        <button type="button" onClick={() => window.print()}>
          Print reading notes
        </button>
        <button type="button" onClick={clear}>
          Clear everything stored on this device
        </button>
      </div>
      <div className="print-only notebook-print">
        {notebookFields.map((f) => (
          <p key={f.key}>
            <strong>{f.label}:</strong> {nb[f.key]}
          </p>
        ))}
      </div>
    </>
  );
}

/* ---------- Sources: forward and reverse index ---------- */

const stepFor: Record<string, { step: number; path: "loss" | "obstruction" | null } | undefined> = {
  "step-healthy": { step: 0, path: null },
  "step-filtration": { step: 2, path: "loss" },
  "step-creatinine": { step: 3, path: "loss" },
};

export function Sources() {
  const { jumpTo } = useLesson();
  return (
    <section id="sources" className="section sources" aria-labelledby="sources-h">
      <h2 id="sources-h">Sources</h2>
      <p className="lede">
        Every numbered marker in the chapter opens its claim and source. Below, each source lists every claim and place that depends on it. A record here shows that a
        source was opened and where; it is not clinical sign-off.
      </p>
      <ol className="source-list">
        {sources.map((s) => (
          <li key={s.id} id={`src-${s.id}`}>
            <p className="source-title">
              <a href={s.url}>{s.title}</a>
            </p>
            <p className="small">
              {[s.authors, s.issuer, s.published && `Published ${s.published}`, s.updated && `Updated ${s.updated}`, s.doi && `doi:${s.doi}`].filter(Boolean).join(". ")}.
              Opened {s.accessed}.{" "}
              {s.status === "inaccessible" ? <strong>Could not be read: {s.access_note}</strong> : null}
            </p>
            <ul className="dependents">
              {dependentsOf(s.id).map(({ claim, usages }) => (
                <li key={claim.id}>
                  <span className="cite-id">{claim.id}</span> {claim.text}
                  <span className="small usage">
                    {" "}
                    Used in: {usages.map((u) => `${u.component} (${u.level})`).join("; ")}.
                    {usages.map((u, i) => {
                      const target = u.anchor === "step-disturbance" ? { step: 1, path: claim.id.startsWith("REN-OBS") ? ("obstruction" as const) : ("loss" as const) } : stepFor[u.anchor];
                      return target ? (
                        <button key={i} type="button" className="text-button" onClick={() => jumpTo(target.step, target.path)}>
                          Go to step {target.step + 1}
                        </button>
                      ) : (
                        <a key={i} href={`#${u.anchor}`} className="text-button">
                          Go to section
                        </a>
                      );
                    })}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <h3>Open editorial tasks</h3>
      <ul className="tasks">
        {editorialTasks().map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </section>
  );
}
