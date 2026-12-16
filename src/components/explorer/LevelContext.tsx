"use client";

import { createContext, useContext } from "react";
import type { Level, LevelOverlay, Levelled } from "@/content/gastro/types";

type Ctx = { level: Level; overlay: LevelOverlay };
const LevelCtx = createContext<Ctx>({ level: "student", overlay: {} });

export function LevelProvider({ level, overlay, children }: Ctx & { children: React.ReactNode }) {
  return <LevelCtx.Provider value={{ level, overlay }}>{children}</LevelCtx.Provider>;
}

/** The Student wording of a levelled text: the key for the overlay. */
export const baseText = (t: Levelled) => (typeof t === "string" ? t : t.student);

/** Text for a level: the text's own version, then the topic overlay, then Student wording. */
export function resolve(t: Levelled | undefined, level: Level, overlay: LevelOverlay): string {
  if (t === undefined) return "";
  if (typeof t !== "string" && level !== "student" && t[level]) return t[level]!;
  const base = baseText(t);
  if (level !== "student") return overlay[base]?.[level] ?? base;
  return base;
}

/** Returns a function that renders any text at the reader's level. */
export function useLv() {
  const { level, overlay } = useContext(LevelCtx);
  return (t: Levelled | undefined) => resolve(t, level, overlay);
}

export function useLevelCtx() {
  return useContext(LevelCtx);
}
