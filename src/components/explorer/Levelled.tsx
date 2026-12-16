"use client";

import type { Level, Levelled } from "@/content/gastro/types";
import { resolve, useLevelCtx } from "./LevelContext";

const order: Level[] = ["beginner", "student", "advanced"];
const names: Record<Level, string> = { beginner: "Beginner", student: "Student", advanced: "Advanced" };

/** Pick the text for a level, falling back to the student text. Ignores the topic overlay; prefer useLv(). */
export function pick(text: Levelled | undefined, level: Level): string {
  if (text === undefined) return "";
  if (typeof text === "string") return text;
  return text[level] ?? text.student;
}

/**
 * Shows the text for the current level, using the topic's wording for that level where it exists.
 * At Beginner, a "More detail" disclosure shows the Student wording in place, without changing level.
 */
export function LevelText({ text, level, as: Tag = "p" }: { text: Levelled | undefined; level: Level; as?: "p" | "div" | "span" }) {
  const { overlay } = useLevelCtx();
  if (text === undefined) return null;
  const shown = resolve(text, level, overlay);
  const deeper = level === "beginner" ? resolve(text, "student", overlay) : null;
  return (
    <>
      <Tag>{shown}</Tag>
      {deeper && deeper !== shown && (
        <details className="deeper">
          <summary>More detail (Student wording)</summary>
          <div>{deeper}</div>
        </details>
      )}
    </>
  );
}

export const levelNames = names;
export const levels = order;
