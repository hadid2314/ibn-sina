"use client";

import { useMemo } from "react";
import { ReactFlow, Background, MarkerType, type Edge, type Node } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

// `from` is the point on the timeline at which each step switches on.
const steps: { id: string; label: string; x: number; y: number; from: number }[] = [
  { id: "injury", label: "Myocardial injury", x: 0, y: 0, from: 0.2 },
  { id: "contract", label: "Contractility falls", x: 0, y: 90, from: 0.2 },
  { id: "co", label: "Cardiac output falls", x: 0, y: 180, from: 0.25 },
  { id: "sns", label: "Sympathetic activation", x: -230, y: 280, from: 0.45 },
  { id: "raas", label: "RAAS activation", x: 230, y: 280, from: 0.45 },
  { id: "hr", label: "Heart rate and afterload rise", x: -230, y: 380, from: 0.5 },
  { id: "fluid", label: "Salt and water retained", x: 230, y: 380, from: 0.5 },
  { id: "remodel", label: "Ventricle dilates and remodels", x: 0, y: 480, from: 0.7 },
  { id: "congest", label: "Pulmonary congestion", x: 0, y: 580, from: 0.9 },
];
const links: [string, string][] = [
  ["injury", "contract"], ["contract", "co"], ["co", "sns"], ["co", "raas"],
  ["sns", "hr"], ["raas", "fluid"], ["hr", "remodel"], ["fluid", "remodel"],
  ["remodel", "contract"], ["remodel", "congest"],
];

/** Disease pathway in React Flow. Steps light up as the timeline reaches them. */
export default function Pathway({ t }: { t: number }) {
  const nodes: Node[] = useMemo(
    () =>
      steps.map((s) => ({
        id: s.id,
        position: { x: s.x, y: s.y },
        data: { label: s.label },
        className: t >= s.from ? "pathway-node is-active" : "pathway-node",
        draggable: true,
      })),
    [t],
  );
  const on = (id: string) => t >= steps.find((s) => s.id === id)!.from;
  const edges: Edge[] = links.map(([a, b]) => ({
    id: `${a}-${b}`,
    source: a,
    target: b,
    animated: on(a) && on(b),
    type: a === "remodel" && b === "contract" ? "smoothstep" : "default",
    markerEnd: { type: MarkerType.ArrowClosed },
    className: on(a) && on(b) ? "is-active" : undefined,
  }));

  return (
    <div className="h-[560px] w-full" aria-label="Pathway diagram of systolic heart failure">
      <ReactFlow nodes={nodes} edges={edges} fitView proOptions={{ hideAttribution: true }} nodesConnectable={false} zoomOnScroll={false}>
        <Background gap={24} size={1} color="var(--rule)" />
      </ReactFlow>
    </div>
  );
}
