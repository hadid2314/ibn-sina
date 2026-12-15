"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";
import { steps, type Level, type Path, type PlateState } from "@/content/renal/lesson";

export const STORAGE = {
  level: "ibn-sina:level",
  progress: "ibn-sina:renal:progress",
  bookmarks: "ibn-sina:renal:bookmarks",
  notebook: "ibn-sina:renal:notebook",
  answers: "ibn-sina:renal:answers",
} as const;

export type Bookmark = { step: number; path: Path | null; label: string; at: string };

export type LessonState = {
  level: Level;
  step: number;
  path: Path | null;
  /** In the disturbance step the change is shown only after the learner predicts. */
  revealed: boolean;
  compareView: PlateState;
  playing: boolean;
  slow: boolean;
  restartToken: number;
  whyOpen: boolean;
  hydrated: boolean;
};

type Action =
  | { type: "hydrate"; level?: Level; progress?: Partial<LessonState>; reduceMotion: boolean }
  | { type: "level"; level: Level }
  | { type: "go"; step: number }
  | { type: "choose"; path: Path }
  | { type: "reveal" }
  | { type: "compare"; view: PlateState }
  | { type: "play"; playing: boolean }
  | { type: "slow"; slow: boolean }
  | { type: "restart" }
  | { type: "why"; open: boolean }
  | { type: "reset" }
  | { type: "jump"; step: number; path: Path | null };

const initial: LessonState = {
  level: "beginner",
  step: 0,
  path: null,
  revealed: false,
  compareView: "healthy",
  playing: false,
  slow: false,
  restartToken: 0,
  whyOpen: false,
  hydrated: false,
};

const last = steps.length - 1;

function reducer(s: LessonState, a: Action): LessonState {
  switch (a.type) {
    case "hydrate":
      return { ...s, ...a.progress, level: a.level ?? s.level, playing: !a.reduceMotion, hydrated: true };
    case "level":
      // Changing level changes only the words. Step, branch, playback and open panes stay as they are.
      return { ...s, level: a.level };
    case "go": {
      const step = Math.max(0, Math.min(last, a.step));
      if (step >= 2 && !s.path) return { ...s, step: 1, whyOpen: false };
      return { ...s, step, whyOpen: false, revealed: step > 1 ? true : step === 1 ? s.revealed : false, compareView: step === last ? (s.path ?? "healthy") : s.compareView };
    }
    case "choose":
      return { ...s, step: 1, path: a.path, revealed: false, whyOpen: false };
    case "reveal":
      return { ...s, revealed: true, restartToken: s.restartToken + 1 };
    case "compare":
      return { ...s, compareView: a.view };
    case "play":
      return { ...s, playing: a.playing };
    case "slow":
      return { ...s, slow: a.slow };
    case "restart":
      return { ...s, restartToken: s.restartToken + 1, playing: true };
    case "why":
      return { ...s, whyOpen: a.open };
    case "reset":
      // Back to healthy physiology instantly. Level and playback preferences stay.
      return { ...s, step: 0, path: null, revealed: false, compareView: "healthy", whyOpen: false, restartToken: s.restartToken + 1 };
    case "jump":
      return { ...s, step: a.step, path: a.path, revealed: a.step >= 1 && !!a.path, whyOpen: false, compareView: a.path ?? "healthy" };
  }
}

export function plateStateOf(s: LessonState): PlateState {
  if (s.step === last) return s.compareView;
  if (s.step === 0 || !s.path) return "healthy";
  if (s.step === 1 && !s.revealed) return "healthy";
  return s.path;
}

const Ctx = createContext<{ state: LessonState; dispatch: (a: Action) => void; jumpTo: (step: number, path: Path | null) => void } | null>(null);

function read<T>(key: string): T | undefined {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : undefined;
  } catch {
    return undefined;
  }
}

export function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function forgetDevice() {
  try {
    Object.values(STORAGE).forEach((k) => localStorage.removeItem(k));
  } catch {
    /* storage unavailable: nothing to clear */
  }
}

export function LessonProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const stageRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const level = read<Level>(STORAGE.level);
    const progress = read<Pick<LessonState, "step" | "path" | "revealed" | "compareView">>(STORAGE.progress);
    dispatch({ type: "hydrate", level, progress, reduceMotion });
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    write(STORAGE.level, state.level);
    write(STORAGE.progress, { step: state.step, path: state.path, revealed: state.revealed, compareView: state.compareView });
  }, [state.hydrated, state.level, state.step, state.path, state.revealed, state.compareView]);

  const jumpTo = useCallback((step: number, path: Path | null) => {
    dispatch({ type: "jump", step, path });
    stageRef.current = document.getElementById("lesson");
    stageRef.current?.scrollIntoView({ block: "start" });
    (document.getElementById("step-heading") as HTMLElement | null)?.focus({ preventScroll: true });
  }, []);

  const value = useMemo(() => ({ state, dispatch, jumpTo }), [state, jumpTo]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLesson() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLesson must be used inside LessonProvider");
  return v;
}
