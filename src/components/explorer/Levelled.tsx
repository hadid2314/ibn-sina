"use client";

import type { Level, Levelled } from "@/content/gastro/types";

const order: Level[] = ["beginner", "student", "advanced"];
const names: Record<Level, string> = { beginner: "Beginner", student: "Student", advanced: "Advanced" };

/** Pick the text for a level, falling back to the student text. */
export function pick(text: Levelled | undefined, level: Level): string {
  if (text === undefined) return "";
  if (typeof text === "string") return text;
  return text[level] ?? text.student;
}

/**
 * Shows the text for the current level. If a deeper version exists, a "Go deeper"
 * disclosure shows it in place, without changing the reader's level.
 */
export function LevelText({ text, level, as: Tag = "p" }: { text: Levelled | undefined; level: Level; as?: "p" | "div" | "span" }) {
  if (text === undefined) return null;
  const shown = pick(text, level);
  let deeper: { level: Level; text: string } | null = null;
  if (typeof text !== "string") {
    for (const l of order.slice(order.indexOf(level) + 1)) {
      const t = text[l];
      if (t && t !== shown) {
        deeper = { level: l, text: t };
        break;
      }
    }
  }
  return (
    <>
      <Tag>{shown}</Tag>
      {deeper && (
        <details className="deeper">
          <summary>Go deeper ({names[deeper.level]} explanation)</summary>
          <div>{deeper.text}</div>
        </details>
      )}
    </>
  );
}

export const levelNames = names;
export const levels = order;
