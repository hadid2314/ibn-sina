"use client";

import { useEffect, useMemo, useState } from "react";
import type { Enquiry as EnquiryData, MechanismNode, Settledness } from "@/content/gastro/types";
import { identifierWarnings, useEnquiryBook, useNotebook, useToday, type DiaryEntry, type MyQuestion } from "@/lib/useLocal";
import { useLevelCtx, useLv } from "./LevelContext";
import { LevelText } from "./Levelled";
import ClaimChips from "./ClaimChips";

export const settledName: Record<Settledness, string> = {
  established: "Established",
  emerging: "Emerging evidence",
  debated: "Debated",
  unknown: "Still unknown",
};
const settledHint: Record<Settledness, string> = {
  established: "Well supported and widely accepted. The answer is known; it is hidden here only so you can try first.",
  emerging: "Newer evidence points one way, but it is not settled.",
  debated: "Serious explanations disagree.",
  unknown: "An open research question. Nobody knows the full answer yet.",
};

const stages = [
  { id: "puzzles", label: "Puzzles" },
  { id: "ask", label: "Your questions" },
  { id: "plan", label: "How to find out" },
  { id: "diary", label: "Patient diary" },
  { id: "patterns", label: "Patterns and next step" },
] as const;
type Stage = (typeof stages)[number]["id"];

const methods = ["Read the evidence", "Watch patients and keep a diary", "Measure or compare results", "Ask someone who knows", "Test a prediction"];
const settings = ["Ward", "Clinic", "GP surgery", "Emergency department", "Theatre or endoscopy", "Other"];
const starters = ["Why does", "Why doesn't", "What happens first when", "Who doesn't fit the pattern of", "What would change if", "How would I know that"];
const guessName: Record<MyQuestion["guess"], string> = { known: "Someone knows", unsure: "Not sure", unknown: "Maybe nobody knows" };
const nextSteps = [
  "Follow one patient from admission to discharge and note what changed each day.",
  "Compare two patients with the same diagnosis who looked different.",
  "Ask a registrar which part of this they find least explained.",
  "Find one review article that addresses my top question and note what it leaves open.",
  "Write down a prediction before the next result comes back.",
];

const uid = () => Math.random().toString(36).slice(2, 10);

type Suggestion = { question: string; status: Settledness; howToFindOut: string; dataToCollect: string };

/** Questions drawn from the mechanism, so brainstorming works with no AI at all. */
function promptsFrom(nodes: MechanismNode[], title: string, lv: (s: string) => string): string[] {
  const label = new Map(nodes.map((n) => [n.id, lv(n.label)]));
  const groups: string[][] = [[], [], [], []];
  const stopped = new Set<string>();
  for (const n of nodes)
    for (const f of n.from ?? []) {
      const p = label.get(f.id);
      const c = lv(n.label);
      if (!p) continue;
      if (n.uncertain) groups[0].push(`The link from "${p}" to "${c}" is uncertain. What observation would settle it?`);
      groups[1].push(`Why does "${p}" lead to "${c}" in some people but not in others?`);
      groups[2].push(`If "${c}" were just starting, what would you notice first, and how early could you measure it?`);
      if (!stopped.has(p)) {
        stopped.add(p);
        groups[3].push(`If you could stop "${p}", which later steps would disappear and which would carry on?`);
      }
    }
  const out = [
    `Which patients with ${title.toLowerCase()} don't fit the usual story? What is different about them?`,
    `What do patients say about ${title.toLowerCase()} that the textbook leaves out?`,
  ];
  // Take one from each kind in turn, so neighbouring prompts ask different things.
  for (let i = 0; groups.some((g) => i < g.length); i++) for (const g of groups) if (i < g.length) out.push(g[i]);
  return out;
}

export default function Enquiry({
  enquiry,
  slug,
  title,
  mechanism,
  onClaim,
}: {
  enquiry: EnquiryData;
  slug: string;
  title: string;
  mechanism: MechanismNode[];
  onClaim: (id: string) => void;
}) {
  const { level } = useLevelCtx();
  const lv = useLv();
  const [stage, setStage] = useState<Stage>("puzzles");
  const [book, update, clearBook] = useEnquiryBook(slug);
  const showClaims = level !== "beginner";

  const go = (s: Stage) => {
    setStage(s);
    requestAnimationFrame(() => {
      const bar = document.querySelector(".stage-bar");
      const levelBar = document.querySelector(".level-bar");
      if (bar) window.scrollTo({ top: bar.getBoundingClientRect().top + window.scrollY - (levelBar?.getBoundingClientRect().height ?? 0) - 24 });
      document.getElementById("enquiry-stage")?.focus({ preventScroll: true });
    });
  };

  return (
    <div className="enquiry stack">
      <p className="enquiry-opening">{enquiry.opening}</p>
      <nav aria-label="Enquiry stages">
        <ol className="stage-bar">
          {stages.map((s, i) => (
            <li key={s.id}>
              <button type="button" aria-current={stage === s.id ? "step" : undefined} onClick={() => go(s.id)}>
                <span className="stage-n">{i + 1}</span> {s.label}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <section id="enquiry-stage" tabIndex={-1} className="stack enquiry-stage" aria-label={stages.find((s) => s.id === stage)?.label}>
        {stage === "puzzles" && <Puzzles enquiry={enquiry} slug={slug} showClaims={showClaims} onClaim={onClaim} />}
        {stage === "ask" && <Ask book={book} update={update} slug={slug} title={title} prompts={promptsFrom(mechanism, title, lv)} level={level} />}
        {stage === "plan" && <Plan book={book} update={update} onNeedQuestions={() => go("ask")} />}
        {stage === "diary" && <Diary book={book} update={update} />}
        {stage === "patterns" && <Patterns book={book} update={update} onClear={clearBook} />}
      </section>

      <div className="stage-nav">
        {stages.findIndex((s) => s.id === stage) > 0 && (
          <button type="button" className="btn ghost" onClick={() => go(stages[stages.findIndex((s) => s.id === stage) - 1].id)}>
            Previous stage
          </button>
        )}
        {stages.findIndex((s) => s.id === stage) < stages.length - 1 && (
          <button type="button" className="btn" onClick={() => go(stages[stages.findIndex((s) => s.id === stage) + 1].id)}>
            Next: {stages[stages.findIndex((s) => s.id === stage) + 1].label}
          </button>
        )}
      </div>

      {enquiry.discovery && (
        <section className="card discovery">
          <p className="kind-label">
            Discovery <span className={`settled s-${enquiry.discovery.status}`}>{settledName[enquiry.discovery.status]}</span>
          </p>
          <h3>{enquiry.discovery.title}</h3>
          <p>{enquiry.discovery.body}</p>
          {showClaims && <ClaimChips ids={enquiry.discovery.claims} onOpen={onClaim} />}
        </section>
      )}
      <p className="level-hint">
        Everything you write here stays in this browser. Part of The Ibn Sina Method; the questions are this project&rsquo;s own and are not attributed to Ibn Sina.
      </p>
    </div>
  );
}

function Puzzles({ enquiry, slug, showClaims, onClaim }: { enquiry: EnquiryData; slug: string; showClaims: boolean; onClaim: (id: string) => void }) {
  const { level } = useLevelCtx();
  const [open, setOpen] = useState<Set<number>>(new Set());
  const [notes, setNote] = useNotebook();
  return (
    <>
      <h3 className="stage-title">Start from a puzzle</h3>
      <p className="stage-lede">Write your own explanation first, then compare. Each puzzle says how settled the answer is.</p>
      <ul className="settled-key" aria-label="How settled each answer is">
        {(Object.keys(settledName) as Settledness[]).map((s) => (
          <li key={s}>
            <span className={`settled s-${s}`}>{settledName[s]}</span> {settledHint[s]}
          </li>
        ))}
      </ul>
      <ol className="enquiry-list">
        {enquiry.questions.map((q, i) => {
          const key = `${slug}:${i}`;
          return (
            <li key={q.question} className="card enquiry-q">
              <div className="enquiry-head">
                <span className={`settled s-${q.status}`}>{settledName[q.status]}</span>
              </div>
              <h4>{q.question}</h4>
              <label className="sr-only" htmlFor={`note-${i}`}>
                Your explanation (saved in this browser only)
              </label>
              <textarea
                id={`note-${i}`}
                rows={2}
                value={notes[key] ?? ""}
                onChange={(e) => setNote(key, e.target.value)}
                placeholder="Your explanation first. What would you expect to see if you were right?"
              />
              {!open.has(i) ? (
                <div>
                  <button type="button" className="btn ghost small" onClick={() => setOpen((s) => new Set(s).add(i))}>
                    Compare with our explanation
                  </button>
                </div>
              ) : (
                <div className="enquiry-answer">
                  <LevelText text={q.answer} level={level} />
                  {q.discriminate && level !== "beginner" && (
                    <p>
                      <b>What would tell the explanations apart:</b> {q.discriminate}
                    </p>
                  )}
                  {q.limits && (
                    <p>
                      <b>Where this runs out:</b> {q.limits}
                    </p>
                  )}
                  {showClaims && <ClaimChips ids={q.claims} onOpen={onClaim} />}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}

type BookProps = { book: ReturnType<typeof useEnquiryBook>[0]; update: ReturnType<typeof useEnquiryBook>[1] };

function Ask({ book, update, slug, title, prompts, level }: BookProps & { slug: string; title: string; prompts: string[]; level: string }) {
  const [draft, setDraft] = useState("");
  const [guess, setGuess] = useState<MyQuestion["guess"]>("unsure");
  const [page, setPage] = useState(0);
  const [ai, setAi] = useState<"checking" | "on" | "off">("checking");
  const [busy, setBusy] = useState(false);
  const [aiError, setAiError] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  useEffect(() => {
    let live = true;
    fetch("/api/enquiry")
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((j) => live && setAi(j.enabled ? "on" : "off"))
      .catch(() => live && setAi("off"));
    return () => {
      live = false;
    };
  }, [slug]);

  const add = (text: string, extra: Partial<MyQuestion> = {}) => {
    const t = text.trim();
    if (!t || book.questions.some((q) => q.text === t)) return;
    update((b) => ({ ...b, questions: [...b.questions, { id: uid(), text: t, guess, ...extra }] }));
  };
  const shown = prompts.slice((page * 4) % Math.max(prompts.length, 1), ((page * 4) % Math.max(prompts.length, 1)) + 4);

  const brainstorm = async () => {
    setBusy(true);
    setAiError("");
    try {
      const r = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ topic: title, level, questions: book.questions.map((q) => q.text) }),
      });
      const j = await r.json();
      if (!r.ok) setAiError(j.error ?? "The brainstorm partner is unavailable.");
      else setSuggestions(j.questions ?? []);
    } catch {
      setAiError("The brainstorm partner is unavailable.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <h3 className="stage-title">Find the questions nobody has answered for you</h3>
      <p className="stage-lede">
        Look at what you have seen and ask why it is like that. Aim for questions you cannot answer yet. Say whether you think anyone knows the answer.
      </p>

      <div className="card stack" style={{ gap: "0.8rem" }}>
        <label htmlFor="my-q" className="field-label">
          Your question
        </label>
        <div className="chips" aria-label="Question starters">
          {starters.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => setDraft((d) => (d.trim() ? d : `${s} `))}>
              {s}…
            </button>
          ))}
        </div>
        <textarea id="my-q" rows={2} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Why does…" />
        <fieldset className="guess">
          <legend>Do you think anyone knows the answer?</legend>
          {(Object.keys(guessName) as MyQuestion["guess"][]).map((g) => (
            <label key={g} className="chip" data-on={guess === g}>
              <input type="radio" name="guess" checked={guess === g} onChange={() => setGuess(g)} /> {guessName[g]}
            </label>
          ))}
        </fieldset>
        <div>
          <button
            type="button"
            className="btn"
            disabled={!draft.trim()}
            onClick={() => {
              add(draft);
              setDraft("");
            }}
          >
            Add to my questions
          </button>
        </div>
      </div>

      <div className="two-col">
        <section className="card">
          <h4 className="card-title">Prompts from the mechanism</h4>
          <p className="level-hint">Built from the causal map on this page. They work without any AI.</p>
          <ul className="prompt-list">
            {shown.map((p) => (
              <li key={p}>
                <span>{p}</span>
                <button type="button" className="btn ghost small" onClick={() => add(p)} aria-label={`Add: ${p}`}>
                  Add
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="linkish" onClick={() => setPage((n) => n + 1)}>
            Show other prompts
          </button>
        </section>

        <section className="card ai-card" aria-live="polite">
          <h4 className="card-title">Brainstorm with the AI partner</h4>
          {ai === "checking" && <p className="level-hint">Checking whether the AI partner is switched on…</p>}
          {ai === "off" && (
            <p className="level-hint">
              The AI partner is not switched on for this copy of the site. Everything else in this enquiry works without it; use the prompts beside this box.
            </p>
          )}
          {ai === "on" && (
            <>
              <p className="level-hint">
                It suggests questions you have not asked yet, says how settled each answer is, and how you could find out. Only the topic and your questions are sent, never your diary. Do not type patient details.
              </p>
              <div style={{ marginTop: "0.6rem" }}>
                <button type="button" className="btn" disabled={busy} onClick={brainstorm}>
                  {busy ? "Thinking…" : suggestions.length ? "Suggest more" : "Suggest questions"}
                </button>
              </div>
              {aiError && <p role="alert">{aiError}</p>}
              {suggestions.length > 0 && (
                <ul className="prompt-list">
                  {suggestions.map((s) => (
                    <li key={s.question} className="ai-suggestion">
                      <span>
                        <span className={`settled s-${s.status}`}>{settledName[s.status] ?? s.status}</span> {s.question}
                        <small>
                          <b>How to find out:</b> {s.howToFindOut} <b>Record:</b> {s.dataToCollect}
                        </small>
                      </span>
                      <button type="button" className="btn ghost small" onClick={() => add(s.question, { method: s.howToFindOut, data: s.dataToCollect })}>
                        Add
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              <p className="level-hint" style={{ marginTop: "0.6rem" }}>
                AI suggestions can be wrong. Treat them as questions to check, not answers.
              </p>
            </>
          )}
        </section>
      </div>

      <section>
        <h4 className="card-title">My questions ({book.questions.length})</h4>
        {book.questions.length === 0 ? (
          <p className="level-hint">None yet. Add one above, or take a prompt.</p>
        ) : (
          <ul className="my-questions">
            {book.questions.map((q) => (
              <li key={q.id} className="card">
                <span className="tag outline">{guessName[q.guess]}</span> <span>{q.text}</span>
                <button type="button" className="linkish" onClick={() => update((b) => ({ ...b, questions: b.questions.filter((x) => x.id !== q.id) }))} aria-label={`Remove: ${q.text}`}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function Plan({ book, update, onNeedQuestions }: BookProps & { onNeedQuestions: () => void }) {
  const set = (id: string, patch: Partial<MyQuestion>) => update((b) => ({ ...b, questions: b.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)) }));
  return (
    <>
      <h3 className="stage-title">Plan how you would find out</h3>
      <p className="stage-lede">The data you collect decides the patterns you can see. Choose it on purpose.</p>
      <div className="card guidance">
        <h4 className="card-title">How patterns are found</h4>
        <ul className="key-points">
          <li>One patient is a story. A pattern needs the same thing noticed again, in the same way.</li>
          <li>Record the same few things every time, so entries can be compared.</li>
          <li>Note people who do not have the feature too. Without a comparison you cannot tell a pattern from chance.</li>
          <li>Write down when things happened. Order and timing are often the clue.</li>
          <li>Write your prediction before you look, so you cannot bend it afterwards.</li>
          <li>Decide in advance what would show you were wrong.</li>
        </ul>
      </div>
      {book.questions.length === 0 ? (
        <div className="card">
          <p>You have no questions yet.</p>
          <button type="button" className="btn" style={{ marginTop: "0.6rem" }} onClick={onNeedQuestions}>
            Write a question first
          </button>
        </div>
      ) : (
        <ol className="plan-list">
          {book.questions.map((q, i) => (
            <li key={q.id} className="card stack" style={{ gap: "0.6rem" }}>
              <h4>{q.text}</h4>
              <label className="field-label" htmlFor={`m-${i}`}>
                How will you find out?
              </label>
              <select id={`m-${i}`} value={methods.includes(q.method ?? "") ? q.method : ""} onChange={(e) => set(q.id, { method: e.target.value })}>
                <option value="">Choose a route</option>
                {methods.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
              {q.method && !methods.includes(q.method) && <p className="level-hint">Suggested: {q.method}</p>}
              <label className="field-label" htmlFor={`d-${i}`}>
                What will you record each time?
              </label>
              <textarea id={`d-${i}`} rows={2} value={q.data ?? ""} onChange={(e) => set(q.id, { data: e.target.value })} placeholder="For example: time from first pain to arrival; lipase; whether they drink alcohol" />
              <label className="field-label" htmlFor={`x-${i}`}>
                What would show you were wrong?
              </label>
              <textarea id={`x-${i}`} rows={2} value={q.disprove ?? ""} onChange={(e) => set(q.id, { disprove: e.target.value })} />
            </li>
          ))}
        </ol>
      )}
    </>
  );
}

function Diary({ book, update }: BookProps) {
  const today = useToday();
  const [date, setDate] = useState("");
  const [setting, setSetting] = useState(settings[0]);
  const [noticed, setNoticed] = useState("");
  const [tags, setTags] = useState("");
  const [question, setQuestion] = useState("");
  const [tried, setTried] = useState(false);
  const warnings = identifierWarnings(noticed + " " + tags);

  const save = () => {
    setTried(true);
    if (!noticed.trim() || warnings.length) return;
    const entry: DiaryEntry = {
      id: uid(),
      date: date || today || "",
      setting,
      noticed: noticed.trim(),
      tags: tags
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      question: question || undefined,
    };
    update((b) => ({ ...b, diary: [entry, ...b.diary] }));
    setNoticed("");
    setTags("");
    setTried(false);
  };

  const exportDiary = () => {
    const blob = new Blob([JSON.stringify(book, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "enquiry-diary.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <>
      <h3 className="stage-title">Keep a patient diary</h3>
      <p className="stage-lede">Spend time with patients and write down what you notice, in the same way each time. Patterns appear only when you have the data.</p>
      <div className="card privacy" role="note">
        <b>Never record anything that could identify a patient.</b> No names, initials, dates of birth, NHS or hospital numbers, bed numbers, postcodes or rare details that point to one person. Write &ldquo;a man in his 60s&rdquo;, not who he is. Follow your medical school&rsquo;s confidentiality rules. The diary stays in this browser only.
      </div>
      <div className="card stack" style={{ gap: "0.7rem" }}>
        <div className="form-row">
          <label className="field-label">
            Date
            <input type="date" value={date || today || ""} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label className="field-label">
            Where
            <select value={setting} onChange={(e) => setSetting(e.target.value)}>
              {settings.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          {book.questions.length > 0 && (
            <label className="field-label">
              Linked question
              <select value={question} onChange={(e) => setQuestion(e.target.value)}>
                <option value="">None</option>
                {book.questions.map((q) => (
                  <option key={q.id} value={q.id}>
                    {q.text.slice(0, 60)}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
        <label className="field-label" htmlFor="diary-noticed">
          What did you notice?
        </label>
        <textarea id="diary-noticed" rows={3} value={noticed} onChange={(e) => setNoticed(e.target.value)} placeholder="A woman in her 40s with epigastric pain for 6 hours; pain eased leaning forward; lipase came back high." />
        <label className="field-label" htmlFor="diary-tags">
          Tags, separated by commas
        </label>
        <input id="diary-tags" type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="leaning forward eases, gallstones, high lipase" />
        {warnings.length > 0 && (
          <p className="warn" role="alert">
            This looks like it could identify someone: {warnings.join(", ")}. Remove it before saving.
          </p>
        )}
        {tried && !noticed.trim() && <p className="warn">Write what you noticed first.</p>}
        <div>
          <button type="button" className="btn" onClick={save} disabled={warnings.length > 0}>
            Save to diary
          </button>
        </div>
      </div>
      <section>
        <h4 className="card-title">Entries ({book.diary.length})</h4>
        {book.diary.length === 0 ? (
          <p className="level-hint">No entries yet.</p>
        ) : (
          <ul className="diary-list">
            {book.diary.map((d) => (
              <li key={d.id} className="card">
                <p className="level-hint">
                  {d.date} at {d.setting}
                </p>
                <p>{d.noticed}</p>
                {d.tags.length > 0 && (
                  <p className="tag-row">
                    {d.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </p>
                )}
                <button type="button" className="linkish" onClick={() => update((b) => ({ ...b, diary: b.diary.filter((x) => x.id !== d.id) }))}>
                  Delete entry
                </button>
              </li>
            ))}
          </ul>
        )}
        {book.diary.length > 0 && (
          <button type="button" className="btn ghost small" onClick={exportDiary} style={{ marginTop: "0.75rem" }}>
            Download my enquiry (JSON)
          </button>
        )}
      </section>
    </>
  );
}

function Patterns({ book, update, onClear }: BookProps & { onClear: () => void }) {
  const tagCounts = useMemo(() => {
    const m = new Map<string, number>();
    book.diary.forEach((d) => d.tags.forEach((t) => m.set(t, (m.get(t) ?? 0) + 1)));
    return [...m].sort((a, b) => b[1] - a[1]);
  }, [book.diary]);
  const max = tagCounts[0]?.[1] ?? 1;
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      <h3 className="stage-title">Look for patterns, then act</h3>
      <p className="stage-lede">What keeps coming up? A tag seen three or more times is worth turning into a question and checking against the evidence.</p>
      {tagCounts.length === 0 ? (
        <div className="card">
          <p>No diary entries with tags yet. Patterns show here once you have a few.</p>
        </div>
      ) : (
        <div className="card">
          <h4 className="card-title">What you have noticed most</h4>
          <ul className="bars" aria-label="Tags by how often you recorded them">
            {tagCounts.map(([t, n]) => (
              <li key={t}>
                <span className="bar-label">{t}</span>
                <span className="bar" style={{ width: `${(n / max) * 100}%` }} aria-hidden="true" />
                <span className="num">{n}</span>
              </li>
            ))}
          </ul>
          <p className="level-hint" style={{ marginTop: "0.6rem" }}>
            These are your own counts from {book.diary.length} {book.diary.length === 1 ? "entry" : "entries"}. They show what you noticed, which is not the same as what is common.
          </p>
        </div>
      )}
      <div className="card stack" style={{ gap: "0.6rem" }}>
        <label className="field-label" htmlFor="commit">
          Take the initiative. What will you do next?
        </label>
        <div className="chips">
          {nextSteps.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => update((b) => ({ ...b, commit: s }))}>
              {s}
            </button>
          ))}
        </div>
        <textarea id="commit" rows={2} value={book.commit} onChange={(e) => update((b) => ({ ...b, commit: e.target.value }))} placeholder="This week I will…" />
      </div>
      <div>
        {!confirm ? (
          <button type="button" className="linkish" onClick={() => setConfirm(true)}>
            Clear my questions, diary and next step for this topic
          </button>
        ) : (
          <p>
            This deletes them from this browser and cannot be undone.{" "}
            <button type="button" className="btn small" onClick={onClear}>
              Delete
            </button>{" "}
            <button type="button" className="btn ghost small" onClick={() => setConfirm(false)}>
              Keep them
            </button>
          </p>
        )}
      </div>
    </>
  );
}
