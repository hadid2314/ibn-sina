"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { allEntries, getMlaEntry, hrefFor, mlaName } from "@/content/mla";
import { breakdown, type Finding, type Reading } from "@/lib/logParse";
import { identifierWarnings, useToday, type LogEntry } from "@/lib/useLocal";

const settings = ["Ward", "Clinic", "GP surgery", "Emergency department", "Theatre or endoscopy", "Other"];
const uid = () => Math.random().toString(36).slice(2, 10);
const short = (name: string) => name.split(" (")[0];
const entryName = (slug: string) => {
  const e = getMlaEntry(slug);
  return e ? short(mlaName(e)) : slug;
};
const optionLabel = (e: (typeof allEntries)[number]) => `${short(mlaName(e))} (${e.kind})`;

export function PrivacyNote() {
  return (
    <div className="card privacy" role="note">
      <b>Never record anything that could identify a patient.</b> No names, initials, dates of birth, NHS or hospital numbers, bed numbers, postcodes or rare details that point to one person.
      Write &ldquo;a man in his 60s&rdquo;, not who he is. Follow your medical school&rsquo;s confidentiality rules.
    </div>
  );
}
/** Add any condition or presentation from the content map by typing its name. Only an exact choice from the list is added. */
function AddTag({ onAdd }: { onAdd: (slug: string) => void }) {
  const id = useId();
  const [text, setText] = useState("");
  const add = (t: string) => {
    const hit = allEntries.find((o) => optionLabel(o).toLowerCase() === t.trim().toLowerCase());
    if (hit) {
      onAdd(hit.slug);
      setText("");
    }
  };
  return (
    <div className="picker">
      <label htmlFor={id} className="field-label">
        Add a condition or presentation yourself
      </label>
      <input
        id={id}
        type="text"
        list={`${id}-list`}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (allEntries.some((o) => optionLabel(o) === e.target.value)) add(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            add(text);
          }
        }}
        placeholder="Start typing, then choose from the list"
      />
      <datalist id={`${id}-list`}>
        {allEntries.map((o) => (
          <option key={`${o.kind}-${o.slug}`} value={optionLabel(o)} />
        ))}
      </datalist>
    </div>
  );
}

const FLAG_TEXT: Record<string, string> = { high: "High", low: "Low", abnormal: "Abnormal", positive: "Positive" };
const readingText = (r: { label: string; value: string; flag?: string }) => `${r.label} ${r.value}${r.flag && FLAG_TEXT[r.flag] ? ` (${FLAG_TEXT[r.flag].toLowerCase()})` : ""}`;

function Readings({ title, items, hideEmpty }: { title: string; items: Reading[]; hideEmpty?: boolean }) {
  if (hideEmpty && !items.length) return null;
  return (
    <div className="bd-group">
      <h3 className="bd-h">{title}</h3>
      {items.length ? (
        <dl>
          {items.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd className="num">
                {r.value}
                {r.flag && (
                  <span className={`flag ${r.flag}`} title={r.range ? `Typical range: ${r.range}` : undefined}>
                    {FLAG_TEXT[r.flag]}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="level-hint">None found yet.</p>
      )}
    </div>
  );
}

function Findings({ items }: { items: Finding[] }) {
  if (!items.length) return null;
  return (
    <div className="bd-group">
      <h3 className="bd-h">Findings</h3>
      <ul className="bd-list">
        {items.map((f) => (
          <li key={f.label} title={f.because}>
            {f.label}
            {f.status === "suspected" ? " (query)" : ""} <span className="level-hint">{f.group}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Words({ title, items, hint }: { title: string; items: string[]; hint?: string }) {
  if (!items.length) return null;
  return (
    <div className="bd-group">
      <h3 className="bd-h">{title}</h3>
      <p className="bd-words">{items.join(", ")}</p>
      {hint && <p className="level-hint">{hint}</p>}
    </div>
  );
}

export function LogForm({
  onSave,
  topic,
  defaultConditions = [],
  questions = [],
}: {
  onSave: (e: LogEntry) => void;
  topic?: string;
  defaultConditions?: string[];
  questions?: string[];
}) {
  const today = useToday();
  const [date, setDate] = useState("");
  const [setting, setSetting] = useState(settings[0]);
  const [noticed, setNoticed] = useState("");
  const [removed, setRemoved] = useState<string[]>([]);
  const [added, setAdded] = useState<string[]>(defaultConditions);
  const [tags, setTags] = useState("");
  const [question, setQuestion] = useState("");
  const [tried, setTried] = useState(false);
  const warnings = identifierWarnings(`${noticed} ${tags}`);
  const parsed = useMemo(() => breakdown(noticed), [noticed]);
  const picked = useMemo(() => {
    const slugs = [...parsed.suggestions.map((x) => x.slug), ...added].filter((s, i, a) => a.indexOf(s) === i && !removed.includes(s));
    return slugs.map((slug) => {
      const s = parsed.suggestions.find((x) => x.slug === slug);
      return { slug, kind: getMlaEntry(slug)?.kind ?? "condition", because: s?.because, status: s?.status, detail: s?.detail };
    });
  }, [parsed, added, removed]);

  const save = () => {
    setTried(true);
    if (!noticed.trim() || warnings.length) return;
    onSave({
      id: uid(),
      date: date || today || "",
      setting,
      noticed: noticed.trim(),
      patient: parsed.patient,
      obs: parsed.obs,
      bloods: parsed.bloods,
      urine: parsed.urine,
      signs: parsed.signs.map((s) => s.label),
      negatives: parsed.negatives,
      conditions: picked.filter((p) => p.kind === "condition").map((p) => p.slug),
      presentations: picked.filter((p) => p.kind === "presentation").map((p) => p.slug),
      tags: tags
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      topic,
      question: question || undefined,
    });
    setNoticed("");
    setTags("");
    setRemoved([]);
    setAdded(defaultConditions);
    setTried(false);
  };

  return (
    <div className="card stack log-form">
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
        {questions.length > 0 && (
          <label className="field-label">
            Linked question
            <select value={question} onChange={(e) => setQuestion(e.target.value)}>
              <option value="">None</option>
              {questions.map((q) => (
                <option key={q} value={q}>
                  {q.slice(0, 70)}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <label className="field-label" htmlFor="log-noticed">
        What did you see?
      </label>
      <p className="level-hint" id="log-noticed-hint">
        Write it as you would say it on the ward. Shorthand and long hand both work: &ldquo;SOB&rdquo;, &ldquo;HR 110&rdquo; or &ldquo;heart rate 110 bpm&rdquo;, &ldquo;CRT 3s&rdquo;, &ldquo;sats 92% on 2L&rdquo;, &ldquo;Na 128&rdquo;, &ldquo;raised CRP&rdquo;, &ldquo;bibasal creps&rdquo;, &ldquo;no CP&rdquo;, &ldquo;?PE&rdquo;, &ldquo;PMH T2DM&rdquo;.
      </p>
      <textarea
        id="log-noticed"
        aria-describedby="log-noticed-hint"
        rows={4}
        value={noticed}
        onChange={(e) => setNoticed(e.target.value)}
        placeholder="Woman in her 40s, epigastric pain for 6 hours, eased leaning forward. HR 112, BP 104/66, sats 96%. Lipase high, CRP 150."
      />

      {noticed.trim() && (
        <section className="breakdown" aria-label="Your note, broken down">
          <Readings title="Patient" items={parsed.patient} />
          <Readings title="Observations" items={parsed.obs} />
          <Readings title="Bloods and tests" items={parsed.bloods} />
          <Readings title="Urine" items={parsed.urine} hideEmpty />
          <Findings items={parsed.signs} />
          <Words title="Not present" items={parsed.negatives} hint="Pertinent negatives. Not tagged." />
          <Words title="Family history" items={parsed.family} hint="Not tagged as this patient's." />
          <div className="bd-group bd-tags">
            <h3 className="bd-h">Tags</h3>
            {picked.length ? (
              <ul className="picked">
                {picked.map((p) => (
                  <li key={p.slug}>
                    <span className={`lt ${p.kind === "condition" ? "cond" : "pres"}`} title={p.because}>
                      {entryName(p.slug)}
                    </span>
                    {(p.detail || p.status) && (
                      <span className="lt-note">{[p.detail, p.status === "suspected" ? "query" : p.status === "history" ? "past history" : undefined].filter(Boolean).join(", ")}</span>
                    )}
                    <button type="button" className="x" aria-label={`Remove tag ${entryName(p.slug)}`} onClick={() => setRemoved((r) => [...r, p.slug])}>
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="level-hint">No tags found. Add one below.</p>
            )}
            <p className="level-hint">Suggested from your words and numbers. They are starting points to read about, not a diagnosis. Remove any that do not fit.</p>
          </div>
          <p className="level-hint bd-note">
            High and low compare with typical UK adult ranges, shown when you point at a flag. Your laboratory&rsquo;s range, the patient&rsquo;s age and pregnancy change them. A learning aid, not a clinical tool.
          </p>
        </section>
      )}

      <details className="more-tags">
        <summary>Add more tags</summary>
        <AddTag
          onAdd={(slug) => {
            setAdded((a) => (a.includes(slug) ? a : [...a, slug]));
            setRemoved((r) => r.filter((x) => x !== slug));
          }}
        />
        <label className="field-label" htmlFor="log-tags">
          Your own tags, separated by commas
        </label>
        <input id="log-tags" type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="leaning forward eases, after a fatty meal" />
      </details>
      {warnings.length > 0 && (
        <p className="warn" role="status">
          This looks like it could identify someone: {warnings.join(", ")}. Remove it before saving.
        </p>
      )}
      {tried && !noticed.trim() && <p className="warn">Write what you saw first.</p>}
      <div>
        <button type="button" className="btn" onClick={save} disabled={warnings.length > 0}>
          Save to my log
        </button>
      </div>
    </div>
  );
}

type Key = `c:${string}` | `p:${string}` | `t:${string}`;
const keysOf = (e: LogEntry): Key[] => [...e.conditions.map((s) => `c:${s}` as Key), ...e.presentations.map((s) => `p:${s}` as Key), ...e.tags.map((t) => `t:${t}` as Key)];
const nameOf = (k: Key) => {
  const v = k.slice(2);
  return k.startsWith("t:") ? v : entryName(v);
};
const toneOf = (k: Key) => (k.startsWith("c:") ? "cond" : k.startsWith("p:") ? "pres" : "own");

function KeyChip({ k, onPick, active }: { k: Key; onPick?: (k: Key) => void; active?: boolean }) {
  return onPick ? (
    <button type="button" className={`lt ${toneOf(k)}`} aria-pressed={active} onClick={() => onPick(k)}>
      {nameOf(k)}
    </button>
  ) : (
    <span className={`lt ${toneOf(k)}`}>{nameOf(k)}</span>
  );
}

function DeleteMenu({ onDelete }: { onDelete: () => void }) {
  const [ask, setAsk] = useState(false);
  return (
    <details className="entry-menu" onToggle={(e) => !(e.currentTarget as HTMLDetailsElement).open && setAsk(false)}>
      <summary aria-label="Entry options">
        <span aria-hidden="true">•••</span>
      </summary>
      <div className="entry-menu-pop">
        {ask ? (
          <>
            <p>Delete this entry for good? It cannot be undone.</p>
            <div className="entry-menu-acts">
              <button type="button" className="btn danger sm" onClick={onDelete}>
                Delete
              </button>
              <button type="button" className="btn ghost sm" onClick={() => setAsk(false)}>
                Keep it
              </button>
            </div>
          </>
        ) : (
          <button type="button" className="menu-item" onClick={() => setAsk(true)}>
            Delete entry…
          </button>
        )}
      </div>
    </details>
  );
}

export function LogList({ entries, onDelete, onPick, active }: { entries: LogEntry[]; onDelete?: (id: string) => void; onPick?: (k: Key) => void; active?: Key | null }) {
  if (!entries.length) return <p className="level-hint">No entries yet.</p>;
  return (
    <ul className="diary-list">
      {entries.map((d) => {
        const from = d.topic ? getMlaEntry(d.topic) : undefined;
        return (
          <li key={d.id} className="card log-entry">
            <div className="log-entry-head">
              <p className="level-hint">
                {d.date} at {d.setting}
                {from ? (
                  <>
                    {", from "}
                    <Link href={`${hrefFor(from)}#curiosity`}>{entryName(from.slug)}</Link>
                  </>
                ) : null}
              </p>
              {onDelete && <DeleteMenu onDelete={() => onDelete(d.id)} />}
            </div>
            <p className="log-seen">{d.noticed}</p>
            {(d.patient?.length || d.obs?.length || d.bloods?.length || d.urine?.length || d.signs?.length || d.negatives?.length) ? (
              <div className="log-readings">
                {d.patient?.length ? (
                  <p>
                    <b>Patient</b> {d.patient.map((r) => `${r.label} ${r.value}`).join(" · ")}
                  </p>
                ) : null}
                {d.obs?.length ? (
                  <p>
                    <b>Obs</b> {d.obs.map(readingText).join(" · ")}
                  </p>
                ) : null}
                {d.bloods?.length ? (
                  <p>
                    <b>Bloods</b> {d.bloods.map(readingText).join(" · ")}
                  </p>
                ) : null}
                {d.urine?.length ? (
                  <p>
                    <b>Urine</b> {d.urine.map(readingText).join(" · ")}
                  </p>
                ) : null}
                {d.signs?.length ? (
                  <p>
                    <b>Findings</b> {d.signs.join(" · ")}
                  </p>
                ) : null}
                {d.negatives?.length ? (
                  <p>
                    <b>Not present</b> {d.negatives.join(" · ")}
                  </p>
                ) : null}
              </div>
            ) : null}
            {d.question && <p className="level-hint">Question: {d.question}</p>}
            {keysOf(d).length > 0 && (
              <p className="tag-row">
                {keysOf(d).map((k) =>
                  k.startsWith("t:") || onPick ? (
                    <KeyChip key={k} k={k} onPick={onPick} active={active === k} />
                  ) : (
                    <Link key={k} className={`lt ${toneOf(k)}`} href={getMlaEntry(k.slice(2)) ? hrefFor(getMlaEntry(k.slice(2))!) : "/systems"}>
                      {nameOf(k)}
                    </Link>
                  ),
                )}
              </p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Counts and co-occurrence across the log. Select any tag to follow it. */
export function LogPatterns({ entries, onPick, active }: { entries: LogEntry[]; onPick: (k: Key | null) => void; active: Key | null }) {
  const counts = useMemo(() => {
    const m = new Map<Key, number>();
    entries.forEach((e) => keysOf(e).forEach((k) => m.set(k, (m.get(k) ?? 0) + 1)));
    return [...m].sort((a, b) => b[1] - a[1]);
  }, [entries]);
  const pairs = useMemo(() => {
    const m = new Map<string, { a: Key; b: Key; n: number }>();
    entries.forEach((e) => {
      const ks = [...new Set(keysOf(e))].sort();
      for (let i = 0; i < ks.length; i++)
        for (let j = i + 1; j < ks.length; j++) {
          const id = `${ks[i]}|${ks[j]}`;
          const cur = m.get(id) ?? { a: ks[i], b: ks[j], n: 0 };
          cur.n++;
          m.set(id, cur);
        }
    });
    return [...m.values()].filter((p) => p.n >= 2 && (!active || p.a === active || p.b === active)).sort((x, y) => y.n - x.n);
  }, [entries, active]);
  const max = counts[0]?.[1] ?? 1;
  if (!entries.length) return <p className="level-hint">Patterns appear here once you have logged a few patients.</p>;
  return (
    <div className="two-col">
      <section className="card">
        <h3 className="card-title">What you have seen most</h3>
        <p className="level-hint">Select one to see only those entries and what goes with it.</p>
        <ul className="bars">
          {counts.slice(0, 14).map(([k, n]) => (
            <li key={k}>
              <KeyChip k={k} onPick={(x) => onPick(active === x ? null : x)} active={active === k} />
              <span className="bar" style={{ width: `${(n / max) * 100}%` }} aria-hidden="true" />
              <span className="num">{n}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="card">
        <h3 className="card-title">{active ? <>Seen with {nameOf(active)}</> : "Often seen together"}</h3>
        {pairs.length === 0 ? (
          <p className="level-hint">Nothing has come up together twice yet. Keep logging.</p>
        ) : (
          <ul className="pairs">
            {pairs.slice(0, 10).map((p) => (
              <li key={`${p.a}|${p.b}`}>
                <KeyChip k={p.a} onPick={(x) => onPick(x)} active={active === p.a} />
                <span aria-hidden="true">+</span>
                <KeyChip k={p.b} onPick={(x) => onPick(x)} active={active === p.b} />
                <span className="num pair-n">{p.n} times</span>
              </li>
            ))}
          </ul>
        )}
        <p className="level-hint" style={{ marginTop: "0.6rem" }}>
          These are your own counts from {entries.length} {entries.length === 1 ? "entry" : "entries"}. They show what you noticed, which is not the same as what is common or what causes what. Turn a pattern into a question, then check it against the evidence.
        </p>
      </section>
    </div>
  );
}

export const logKeyMatches = (e: LogEntry, k: Key | null) => !k || keysOf(e).includes(k);
export type LogKey = Key;
