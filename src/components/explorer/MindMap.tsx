"use client";

import { useRef } from "react";
import type { MindBranch } from "@/content/gastro/types";
import { useWires } from "./useWires";
import { useLevelCtx, useLv } from "./LevelContext";
import { levelNames } from "./Levelled";

const spots = [
  [1, 1], [2, 1], [3, 1],
  [1, 2], [3, 2],
  [1, 3], [2, 3], [3, 3],
];
/** One colour per branch, kept the same on screen and on paper. */
const hues = ["#b3304a", "#7a5000", "#2a5885", "#1f6b5c", "#6b3f8f", "#8f1d2c", "#3d6b2a", "#4a5560"];

/**
 * The whole topic on one page: a hub with up to eight branches. A summary, not a lesson.
 * Beginner: fewer, plainer items as chips. Student: every item as chips.
 * Advanced: every item as a list, plus where the simple model breaks down.
 */
export default function MindMap({ title, branches, limits }: { title: string; branches: MindBranch[]; limits?: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const lv = useLv();
  const { level } = useLevelCtx();
  const shown = [...branches.slice(0, level === "advanced" && limits?.length ? 7 : 8)];
  if (level === "advanced" && limits?.length) shown.push({ label: "Where the model breaks", items: limits });
  const edges = shown.map((b) => ({ key: b.label, from: "hub", to: `b-${b.label}` }));
  const wires = useWires(ref, edges, `${shown.length}|${level}`, "radial");
  const cap = level === "beginner" ? 4 : Infinity;
  return (
    <div className={`mind-wrap lvl-${level}`}>
      <div className="mind-tools">
        <button type="button" className="btn ghost small" onClick={() => window.print()}>
          Print this mind map
        </button>
      </div>
      <p className="print-only mind-print-head">
        <b>{title}</b> <span>{levelNames[level]} mind map</span>
      </p>
      <div className="mind" ref={ref}>
        <svg className="wires" aria-hidden="true">
          {wires.map((w, i) => (
            <path key={w.key} d={w.d} style={{ stroke: hues[i % hues.length] }} />
          ))}
        </svg>
        <div className="hub" data-wire="hub">
          {title}
        </div>
        {shown.map((b, i) => {
          const items = b.items.slice(0, cap);
          return (
            <section
              key={b.label}
              className="branch"
              data-wire={`b-${b.label}`}
              style={{ "--c": spots[i][0], "--r": spots[i][1], "--i": i, "--hue": hues[i % hues.length] } as React.CSSProperties}
              aria-label={b.label}
            >
              <h3>
                <span className="branch-dot" aria-hidden="true" />
                {b.label}
              </h3>
              {level === "advanced" ? (
                <ul className="branch-list">
                  {items.map((it) => (
                    <li key={it}>{lv(it)}</li>
                  ))}
                </ul>
              ) : (
                <ul className="branch-chips">
                  {items.map((it) => (
                    <li key={it}>{lv(it)}</li>
                  ))}
                </ul>
              )}
              {b.items.length > items.length && <p className="branch-more">+{b.items.length - items.length} more at Student level</p>}
            </section>
          );
        })}
      </div>
    </div>
  );
}
