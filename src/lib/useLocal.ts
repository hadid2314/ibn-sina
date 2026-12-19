"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { LEVEL_KEY, loadProgress, type ProgressStore } from "./progress";
import type { Level } from "@/content/gastro/types";

const PROGRESS_KEY = "ibnsina.progress.v1";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener("ibnsina-progress", cb);
  window.addEventListener("ibnsina-level", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("ibnsina-progress", cb);
    window.removeEventListener("ibnsina-level", cb);
  };
}

const read = (key: string) => () => window.localStorage.getItem(key);
const server = () => null;

/** Revision records from this browser. Empty on the server and on first paint. */
export function useProgress(): ProgressStore {
  const raw = useSyncExternalStore(subscribe, read(PROGRESS_KEY), server);
  return useMemo(() => (raw === null ? { version: 1, topics: {} } : loadProgress()), [raw]);
}

const levels: Level[] = ["beginner", "student", "advanced"];

/** The reader's chosen level, kept on this device. Defaults to Student. */
export function useLevel(): [Level, (l: Level) => void] {
  const raw = useSyncExternalStore(subscribe, read(LEVEL_KEY), server);
  const level = levels.includes(raw as Level) ? (raw as Level) : "student";
  const set = useCallback((l: Level) => {
    window.localStorage.setItem(LEVEL_KEY, l);
    window.dispatchEvent(new Event("ibnsina-level"));
  }, []);
  return [level, set];
}

const never = () => () => {};
/** Today's date (ISO), read only in the browser so prerendering stays static. Null on the server. */
export function useToday(): string | null {
  return useSyncExternalStore(never, () => new Date().toISOString().slice(0, 10), () => null);
}

const NOTES_KEY = "ibnsina.notebook.v1";
function subscribeNotes(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener("ibnsina-notes", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("ibnsina-notes", cb);
  };
}

/** Enquiry notebook entries, keyed by topic and question, kept only in this browser. */
export function useNotebook(): [Record<string, string>, (key: string, text: string) => void] {
  const raw = useSyncExternalStore(subscribeNotes, read(NOTES_KEY), server);
  const notes = useMemo<Record<string, string>>(() => {
    try {
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, [raw]);
  const set = useCallback((key: string, text: string) => {
    let all: Record<string, string> = {};
    try {
      all = JSON.parse(window.localStorage.getItem(NOTES_KEY) ?? "{}");
    } catch {}
    if (text) all[key] = text;
    else delete all[key];
    window.localStorage.setItem(NOTES_KEY, JSON.stringify(all));
    window.dispatchEvent(new Event("ibnsina-notes"));
  }, []);
  return [notes, set];
}

export type MyQuestion = { id: string; text: string; guess: "known" | "unsure" | "unknown"; method?: string; data?: string; disprove?: string };
export type DiaryEntry = { id: string; date: string; setting: string; noticed: string; tags: string[]; question?: string };
export type EnquiryBook = { questions: MyQuestion[]; diary: DiaryEntry[]; commit: string };
const BOOK_KEY = "ibnsina.enquiry.v1";
const emptyBook: EnquiryBook = { questions: [], diary: [], commit: "" };

/** The learner's own enquiry for one topic: questions, plans, an anonymous diary and a next step. Browser only. */
export function useEnquiryBook(slug: string): [EnquiryBook, (fn: (b: EnquiryBook) => EnquiryBook) => void, () => void] {
  const raw = useSyncExternalStore(subscribeNotes, read(BOOK_KEY), server);
  const book = useMemo<EnquiryBook>(() => {
    try {
      const all = raw ? JSON.parse(raw) : {};
      return { ...emptyBook, ...(all[slug] ?? {}) };
    } catch {
      return emptyBook;
    }
  }, [raw, slug]);
  const write = useCallback(
    (next: EnquiryBook | null) => {
      let all: Record<string, EnquiryBook> = {};
      try {
        all = JSON.parse(window.localStorage.getItem(BOOK_KEY) ?? "{}");
      } catch {}
      if (next) all[slug] = next;
      else delete all[slug];
      window.localStorage.setItem(BOOK_KEY, JSON.stringify(all));
      window.dispatchEvent(new Event("ibnsina-notes"));
    },
    [slug],
  );
  const update = useCallback(
    (fn: (b: EnquiryBook) => EnquiryBook) => {
      let all: Record<string, EnquiryBook> = {};
      try {
        all = JSON.parse(window.localStorage.getItem(BOOK_KEY) ?? "{}");
      } catch {}
      write(fn({ ...emptyBook, ...(all[slug] ?? {}) }));
    },
    [slug, write],
  );
  return [book, update, () => write(null)];
}

/**
 * Words that suggest a diary entry could identify a patient. Returns the reasons, or an empty list.
 * A guard, not a guarantee: the learner is still responsible for what they write.
 */
export function identifierWarnings(text: string): string[] {
  const out: string[] = [];
  if (/\b\d{3}[\s-]?\d{3}[\s-]?\d{4}\b/.test(text)) out.push("a 10-digit number (looks like an NHS number)");
  if (/\b(NHS|hospital|MRN|CHI)\s*(no|number|#)\b/i.test(text)) out.push("a record number");
  if (/\b(DOB|date of birth|born on)\b/i.test(text)) out.push("a date of birth");
  if (/\b\d{1,2}[/.-]\d{1,2}[/.-](19|20)\d{2}\b/.test(text)) out.push("a full date");
  if (/\b(Mr|Mrs|Ms|Miss|Mx)\.?\s+[A-Z][a-z]+/.test(text)) out.push("a title and name");
  if (/\b(bed|bay|room)\s*\d+/i.test(text)) out.push("a bed or bay number");
  if (/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/.test(text)) out.push("a postcode");
  return out;
}

/** One observation in the learner's patient log. Anonymous by design. */
export type LogEntry = {
  id: string;
  date: string;
  setting: string;
  noticed: string;
  /** Observations and results read from the note when it was saved. */
  patient?: { label: string; value: string }[];
  obs?: { label: string; value: string }[];
  bloods?: { label: string; value: string }[];
  /** Content map slugs. */
  conditions: string[];
  presentations: string[];
  /** Free tags, lower case. */
  tags: string[];
  /** The study page it was written from, if any. */
  topic?: string;
  /** Text of a linked question from that topic's curiosity list. */
  question?: string;
};
const LOG_KEY = "ibnsina.log.v1";

/** The patient log across every topic, kept only in this browser. */
export function useLog(): [LogEntry[], (fn: (l: LogEntry[]) => LogEntry[]) => void] {
  const raw = useSyncExternalStore(subscribeNotes, read(LOG_KEY), server);
  const log = useMemo<LogEntry[]>(() => {
    try {
      const v = raw ? JSON.parse(raw) : [];
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  }, [raw]);
  const update = useCallback((fn: (l: LogEntry[]) => LogEntry[]) => {
    let cur: LogEntry[] = [];
    try {
      cur = JSON.parse(window.localStorage.getItem(LOG_KEY) ?? "[]");
    } catch {}
    window.localStorage.setItem(LOG_KEY, JSON.stringify(fn(Array.isArray(cur) ? cur : [])));
    window.dispatchEvent(new Event("ibnsina-notes"));
  }, []);
  return [log, update];
}

/** Every topic's own curiosity questions, for the Curiosity page. */
export function useAllQuestions(): { slug: string; questions: MyQuestion[] }[] {
  const raw = useSyncExternalStore(subscribeNotes, read(BOOK_KEY), server);
  return useMemo(() => {
    try {
      const all: Record<string, EnquiryBook> = raw ? JSON.parse(raw) : {};
      return Object.entries(all)
        .map(([slug, b]) => ({ slug, questions: b.questions ?? [] }))
        .filter((x) => x.questions.length);
    } catch {
      return [];
    }
  }, [raw]);
}

/**
 * Connections a learner chose to keep from a branch point (trial on one
 * condition). Kept only in this browser for now: the account store's key list
 * would need a database change before it can sync.
 */
export type SavedConnection = { from: string; step: string; to: string; saved: string; note?: string };
const CONNECTIONS_KEY = "ibnsina.connections.v1";
const BRANCH_SEEN_KEY = "ibnsina.branchseen.v1";
const connId = (c: Pick<SavedConnection, "from" | "step" | "to">) => `${c.from}|${c.step}|${c.to}`;

function readJson<T>(key: string, fallback: T): T {
  try {
    return (JSON.parse(window.localStorage.getItem(key) ?? "") as T) ?? fallback;
  } catch {
    return fallback;
  }
}

export function useConnections(): [Record<string, SavedConnection>, (c: Omit<SavedConnection, "saved">) => void, (id: string) => void, typeof connId] {
  const raw = useSyncExternalStore(subscribeNotes, read(CONNECTIONS_KEY), server);
  const all = useMemo<Record<string, SavedConnection>>(() => {
    try {
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, [raw]);
  const save = useCallback((c: Omit<SavedConnection, "saved">) => {
    const cur = readJson<Record<string, SavedConnection>>(CONNECTIONS_KEY, {});
    cur[connId(c)] = { ...c, saved: new Date().toISOString().slice(0, 10) };
    window.localStorage.setItem(CONNECTIONS_KEY, JSON.stringify(cur));
    window.dispatchEvent(new Event("ibnsina-notes"));
  }, []);
  const remove = useCallback((id: string) => {
    const cur = readJson<Record<string, SavedConnection>>(CONNECTIONS_KEY, {});
    delete cur[id];
    window.localStorage.setItem(CONNECTIONS_KEY, JSON.stringify(cur));
    window.dispatchEvent(new Event("ibnsina-notes"));
  }, []);
  return [all, save, remove, connId];
}

/** Branch points this browser has already opened once, so later passes show a quiet marker instead. */
export function useBranchSeen(): [Record<string, true>, (id: string) => void] {
  const raw = useSyncExternalStore(subscribeNotes, read(BRANCH_SEEN_KEY), server);
  const seen = useMemo<Record<string, true>>(() => {
    try {
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, [raw]);
  const mark = useCallback((id: string) => {
    const cur = readJson<Record<string, true>>(BRANCH_SEEN_KEY, {});
    if (cur[id]) return;
    cur[id] = true;
    window.localStorage.setItem(BRANCH_SEEN_KEY, JSON.stringify(cur));
    window.dispatchEvent(new Event("ibnsina-notes"));
  }, []);
  return [seen, mark];
}
