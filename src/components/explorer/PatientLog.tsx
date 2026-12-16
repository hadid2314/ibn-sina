"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { catalogue, displayName, getEntry } from "@/content/gastro/catalogue";
import { identifierWarnings, useToday, type LogEntry } from "@/lib/useLocal";

const settings = ["Ward", "Clinic", "GP surgery", "Emergency department", "Theatre or endoscopy", "Other"];
const uid = () => Math.random().toString(36).slice(2, 10);
const conditions = catalogue.filter((e) => e.kind === "condition");
const presentations = catalogue.filter((e) => e.kind === "presentation");

export function PrivacyNote() {
  return (
    <div className="card privacy" role="note">
      <b>Never record anything that could identify a patient.</b> No names, initials, dates of birth, NHS or hospital numbers, bed numbers, postcodes or rare details that point to one person.
      Write &ldquo;a man in his 60s&rdquo;, not who he is. Follow your medical school&rsquo;s confidentiality rules. The log stays in this browser only.
    </div>
  );
}

/** Pick catalogue entries by typing; each pick becomes a removable chip. */
function Picker({ label, options, value, onChange, tone }: { label: string; options: typeof catalogue; value: string[]; onChange: (v: string[]) => void; tone: "cond" | "pres" }) {
  const id = useId();
  const [text, setText] = useState("");
  const add = (t: string) => {
    const hit = options.find((o) => displayName(o).toLowerCase() === t.trim().toLowerCase() || o.title.toLowerCase() === t.trim().toLowerCase());
    if (hit && !value.includes(hit.slug)) onChange([...value, hit.slug]);
    if (hit) setText("");
  };
  return (
    <div className="picker">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="picker-row">
        <input
          id={id}
          type="text"
          list={`${id}-list`}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (options.some((o) => displayName(o) === e.target.value)) add(e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(text);
            }
          }}
          placeholder="Start typing, then choose"
        />
        <datalist id={`${id}-list`}>
          {options.map((o) => (
            <option key={o.slug} value={displayName(o)} />
          ))}
        </datalist>
      </div>
      {value.length > 0 && (
        <ul className="picked">
          {value.map((s) => (
            <li key={s}>
              <span className={`lt ${tone}`}>{getEntry(s) ? displayName(getEntry(s)!) : s}</span>
              <button type="button" className="x" aria-label={`Remove ${getEntry(s) ? displayName(getEntry(s)!) : s}`} onClick={() => onChange(value.filter((v) => v !== s))}>
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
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
  const [conds, setConds] = useState<string[]>(defaultConditions);
  const [pres, setPres] = useState<string[]>([]);
  const [tags, setTags] = useState("");
  const [question, setQuestion] = useState("");
  const [tried, setTried] = useState(false);
  const warnings = identifierWarnings(`${noticed} ${tags}`);

  const save = () => {
    setTried(true);
    if (!noticed.trim() || warnings.length) return;
    onSave({
      id: uid(),
      date: date || today || "",
      setting,
      noticed: noticed.trim(),
      conditions: conds,
      presentations: pres,
      tags: tags
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean),
      topic,
      question: question || undefined,
    });
    setNoticed("");
    setTags("");
    setPres([]);
    setConds(defaultConditions);
    setTried(false);
  };

  return (
    <div className="card stack log-form" style={{ gap: "0.75rem" }}>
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
        What did you notice?
      </label>
      <textarea id="log-noticed" rows={3} value={noticed} onChange={(e) => setNoticed(e.target.value)} placeholder="A woman in her 40s with epigastric pain for 6 hours; it eased when she leant forward; lipase came back high." />
      <div className="form-row">
        <Picker label="Conditions" options={conditions} value={conds} onChange={setConds} tone="cond" />
        <Picker label="Presentations" options={presentations} value={pres} onChange={setPres} tone="pres" />
      </div>
      <label className="field-label" htmlFor="log-tags">
        Your own tags, separated by commas
      </label>
      <input id="log-tags" type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="leaning forward eases, after a fatty meal" />
      {warnings.length > 0 && (
        <p className="warn" role="status">
          This looks like it could identify someone: {warnings.join(", ")}. Remove it before saving.
        </p>
      )}
      {tried && !noticed.trim() && <p className="warn">Write what you noticed first.</p>}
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
  return k.startsWith("t:") ? v : getEntry(v) ? displayName(getEntry(v)!) : v;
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

export function LogList({ entries, onDelete, onPick, active }: { entries: LogEntry[]; onDelete: (id: string) => void; onPick?: (k: Key) => void; active?: Key | null }) {
  if (!entries.length) return <p className="level-hint">No entries yet.</p>;
  return (
    <ul className="diary-list">
      {entries.map((d) => (
        <li key={d.id} className="card">
          <p className="level-hint">
            {d.date} at {d.setting}
            {d.topic && getEntry(d.topic) ? (
              <>
                {", from "}
                <Link href={`/gastro/${d.topic}#curiosity`}>{displayName(getEntry(d.topic)!)}</Link>
              </>
            ) : null}
          </p>
          <p>{d.noticed}</p>
          {d.question && <p className="level-hint">Question: {d.question}</p>}
          {keysOf(d).length > 0 && (
            <p className="tag-row">
              {keysOf(d).map((k) => (
                <KeyChip key={k} k={k} onPick={onPick} active={active === k} />
              ))}
            </p>
          )}
          <button type="button" className="linkish" onClick={() => onDelete(d.id)}>
            Delete entry
          </button>
        </li>
      ))}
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
