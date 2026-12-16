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
