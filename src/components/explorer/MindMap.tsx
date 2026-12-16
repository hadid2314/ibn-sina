"use client";

import { useRef } from "react";
import type { MindBranch } from "@/content/gastro/types";
import { useWires } from "./useWires";
import { useLevelCtx, useLv } from "./LevelContext";

const spots = [
  [1, 1], [2, 1], [3, 1],
  [1, 2], [3, 2],
  [1, 3], [2, 3], [3, 3],
];

/** The whole topic on one page: a hub with up to eight branches. A summary, not a lesson. */
export default function MindMap({ title, branches }: { title: string; branches: MindBranch[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const lv = useLv();
  const { level } = useLevelCtx();
  const edges = branches.map((b) => ({ key: b.label, from: "hub", to: `b-${b.label}` }));
  const wires = useWires(ref, edges, `${branches.length}|${level}`, "radial");
  return (
    <div className="mind" ref={ref}>
      <svg className="wires" aria-hidden="true">
        {wires.map((w) => (
          <path key={w.key} d={w.d} />
        ))}
      </svg>
      <div className="hub" data-wire="hub">
        {title}
      </div>
      {branches.slice(0, 8).map((b, i) => (
        <section
          key={b.label}
          className="branch"
          data-wire={`b-${b.label}`}
          style={{ "--c": spots[i][0], "--r": spots[i][1], "--i": i } as React.CSSProperties}
          aria-label={b.label}
        >
          <h3>{b.label}</h3>
          <ul>
            {b.items.map((it) => (
              <li key={it}>{lv(it)}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
