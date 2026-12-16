"use client";

import Link from "next/link";
import { useState } from "react";
import { displayName, getEntry } from "@/content/gastro/catalogue";
import { habits, habitSources } from "@/content/curiosity/habits";
import { useAllQuestions, useLog } from "@/lib/useLocal";
import { BubbleStage } from "./Depth";
import { LogForm, LogList, LogPatterns, PrivacyNote, logKeyMatches, type LogKey } from "./PatientLog";

const sections = [
  { id: "log", label: "Patient log" },
  { id: "patterns", label: "Patterns" },
  { id: "questions", label: "Open questions" },
  { id: "habits", label: "How he learned" },
] as const;
type Section = (typeof sections)[number]["id"];

/** The learner's own space for discovery, across every topic. Everything stays in this browser. */
export default function CuriosityView() {
  const [log, updateLog] = useLog();
  const questions = useAllQuestions();
  const [section, setSection] = useState<Section>("log");
  const [active, setActive] = useState<LogKey | null>(null);

  const exportAll = () => {
    const blob = new Blob([JSON.stringify({ log, questions }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "curiosity-log.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <main id="main" className="wrap curiosity">
      <header className="hero-centre cur-hero">
        <BubbleStage icon="eye" size="md" />
        <h1>Curiosity</h1>
        <p className="lede">Notice something. Ask why it is like that. Log what you see on the wards, tag it, and let the patterns show you the questions nobody has answered yet.</p>
      </header>

      <nav aria-label="Curiosity sections">
        <ol className="stage-bar">
          {sections.map((s, i) => (
            <li key={s.id}>
              <button type="button" aria-current={section === s.id ? "step" : undefined} onClick={() => setSection(s.id)}>
                <span className="stage-n">{i + 1}</span> {s.label}
                {s.id === "log" && log.length > 0 && <span className="count-pill num">{log.length}</span>}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <section className="stack cur-section" aria-label={sections.find((s) => s.id === section)?.label}>
        {section === "log" && (
          <>
            <h2 className="stage-title">Your patient log</h2>
            <p className="stage-lede">One entry per patient or moment. Tag the conditions and presentations it touches, plus anything you noticed yourself, so entries connect across topics.</p>
            <PrivacyNote />
            <LogForm onSave={(e) => updateLog((l) => [e, ...l])} questions={questions.flatMap((q) => q.questions.map((x) => x.text))} />
            <h3 className="card-title">Entries ({log.length})</h3>
            <LogList entries={log} onDelete={(id) => updateLog((l) => l.filter((x) => x.id !== id))} onPick={(k) => { setActive(k); setSection("patterns"); }} />
            {log.length > 0 && (
              <div className="stage-nav">
                <button type="button" className="btn ghost small" onClick={exportAll}>
                  Download my log (JSON)
                </button>
              </div>
            )}
          </>
        )}

        {section === "patterns" && (
          <>
            <h2 className="stage-title">Patterns</h2>
            <p className="stage-lede">What keeps turning up, and what turns up together. Select a tag to follow it across your log.</p>
            <LogPatterns entries={log} onPick={setActive} active={active} />
            {active && (
              <>
                <h3 className="card-title">Entries with this tag</h3>
                <LogList entries={log.filter((e) => logKeyMatches(e, active))} onDelete={(id) => updateLog((l) => l.filter((x) => x.id !== id))} onPick={setActive} active={active} />
                {(active.startsWith("c:") || active.startsWith("p:")) && getEntry(active.slice(2)) && (
                  <p>
                    <Link href={`/gastro/${active.slice(2)}`}>Open {displayName(getEntry(active.slice(2))!)}</Link>
                  </p>
                )}
              </>
            )}
          </>
        )}

        {section === "questions" && (
          <>
            <h2 className="stage-title">Open questions</h2>
            <p className="stage-lede">Every question you have written on a topic&rsquo;s Curiosity tab. Pick one, decide what you would need to see, and go and look.</p>
            {questions.length === 0 ? (
              <div className="card">
                <p>
                  No questions yet. Open a study page, for example <Link href="/gastro/acute-pancreatitis#curiosity">acute pancreatitis</Link>, and write one on its Curiosity tab.
                </p>
              </div>
            ) : (
              questions.map(({ slug, questions: qs }) => (
                <section key={slug} className="card">
                  <h3 className="card-title">
                    <Link href={`/gastro/${slug}#curiosity`}>{getEntry(slug) ? displayName(getEntry(slug)!) : slug}</Link>
                  </h3>
                  <ul className="key-points">
                    {qs.map((q) => (
                      <li key={q.id}>
                        {q.text}
                        {q.method ? <span className="level-hint"> How: {q.method}</span> : null}
                      </li>
                    ))}
                  </ul>
                </section>
              ))
            )}
          </>
        )}

        {section === "habits" && (
          <>
            <h2 className="stage-title">How he learned: eight habits</h2>
            <p className="stage-lede">
              Each habit is drawn from Ibn Sina&rsquo;s own account or al-Juzjani&rsquo;s biography of him. Open one to see the evidence and how you might use it today. The modern advice is our interpretation, not his words.
            </p>
            <ol className="habits">
              {habits.map((h, i) => (
                <li key={h.title}>
                  <details className="card habit">
                    <summary>
                      <span className="stage-n">{i + 1}</span>
                      <span>
                        <b>{h.title}</b>
                        <small>{h.hook}</small>
                      </span>
                    </summary>
                    <div className="habit-body">
                      <h4>The evidence</h4>
                      <p>{h.evidence}</p>
                      {h.paraphrase && <p className="level-hint">{h.paraphrase}</p>}
                      <h4>Use it today</h4>
                      <ul className="key-points">
                        {h.today.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
            <section className="card">
              <h3 className="card-title">Sources</h3>
              <ul className="key-points">
                {habitSources.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <p className="level-hint" style={{ marginTop: "0.5rem" }}>
                Accounts of his life are given as he and his pupil told them. Unreviewed teaching draft.
              </p>
            </section>
          </>
        )}
      </section>
    </main>
  );
}
