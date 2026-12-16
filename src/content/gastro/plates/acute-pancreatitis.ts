import type { PancreatitisLayer, Panel } from "@/components/plates/PancreatitisArt";

export type PlateStage = {
  /** The mechanism node this frame illustrates, or "healthy". */
  node: string;
  /** Panels in full colour. The others are dimmed but stay in place. */
  focus: Panel[];
  /** Overlay layers switched on. Anatomy is always on. */
  show: PancreatitisLayer[];
  /** What changed in the picture, in one or two plain sentences. Also the frame's text alternative. */
  changed: string;
};

export type Plate = {
  figure: string;
  title: string;
  healthy: PlateStage;
  stages: PlateStage[];
  key: { mark: string; meaning: string }[];
  simplifications: string[];
};

/**
 * Stage plates for acute pancreatitis. Each stage maps to one node of the
 * mechanism in topics/acute-pancreatitis.ts, so the words and the claim records
 * stay in one place. validatePlate checks the mapping.
 *
 * Status: unreviewed draft drawing. A clinician or medical illustrator must check
 * it before any public use.
 */
export const pancreatitisPlate: Plate = {
  figure: "GI-PAN-P",
  title: "Acute pancreatitis, one stage at a time",
  healthy: {
    node: "healthy",
    focus: ["A", "B", "C"],
    show: ["granules", "ca-normal"],
    changed:
      "Healthy state. Bile and pancreatic juice leave through the ampulla into the duodenum. Inside each acinar cell, digestive enzymes are stored switched off as trypsinogen in granules. Blood vessels hold their plasma.",
  },
  stages: [
    {
      node: "trigger",
      focus: ["A"],
      show: ["stone", "pressure", "alcohol", "granules", "ca-normal"],
      changed:
        "A gallstone lodges at the ampulla and blocks the exit of the pancreatic duct, so pressure builds behind it. Alcohol, the other common cause, acts on the acinar cells directly.",
    },
    {
      node: "activation",
      focus: ["B"],
      show: ["stone", "alcohol", "granules", "activation", "ca-normal"],
      changed:
        "Inside the acinar cell, some trypsinogen becomes active trypsin (marked with a cross) while still inside the gland, next to a lysosome. The exact order of these early events is debated.",
    },
    {
      node: "autodigestion",
      focus: ["B"],
      show: ["granules", "activation", "cascade", "ca-normal"],
      changed: "Trypsin switches on other enzymes (diamonds): lipase, elastase and phospholipase A₂. They begin to digest the cell.",
    },
    {
      node: "inflammation",
      focus: ["A", "B"],
      show: ["inflamed", "granules", "activation", "injury", "ca-normal"],
      changed: "The acinar cell membrane breaks and neutrophils arrive. At organ scale the whole gland swells and inflames.",
    },
    {
      node: "enzymes-blood",
      focus: ["B", "C"],
      show: ["inflamed", "granules", "activation", "injury", "leakout", "enzymes", "ca-normal"],
      changed: "Enzymes leak out of the broken cells and reach the blood, where lipase and amylase can be measured.",
    },
    {
      node: "pain",
      focus: ["A"],
      show: ["inflamed", "nerve", "granules", "ca-normal"],
      changed: "The inflamed gland, which lies at the back of the abdomen, irritates nearby nerves. Pain is felt in the upper abdomen and through to the back.",
    },
    {
      node: "vomiting",
      focus: ["A"],
      show: ["inflamed", "gut", "granules", "ca-normal"],
      changed: "The duodenum and stomach next to the inflamed gland slow down (a local ileus), with nausea and vomiting.",
    },
    {
      node: "systemic",
      focus: ["B", "C"],
      show: ["inflamed", "granules", "injury", "cytokine", "cytokine-c", "ca-normal"],
      changed: "Inflammatory cells release cytokines (triangles), which travel in the blood to vessels everywhere.",
    },
    {
      node: "leak",
      focus: ["C"],
      show: ["granules", "cytokine-c", "leak", "ca-normal"],
      changed: "Vessel walls become leaky and plasma moves out into the tissues. Circulating volume falls although total body water has not.",
    },
    {
      node: "baroreflex",
      focus: ["C"],
      show: ["granules", "leak", "heart", "ca-normal"],
      changed: "The heart beats faster to hold blood pressure while circulating volume is low. This is compensation, not the cause.",
    },
    {
      node: "organ-failure",
      focus: ["C"],
      show: ["granules", "cytokine-c", "leak", "heart", "organs", "ca-normal"],
      changed: "If the leak outruns compensation, or inflammation injures lung capillaries, the lungs, kidneys and circulation begin to fail.",
    },
    {
      node: "calcium",
      focus: ["A", "C"],
      show: ["fat", "granules", "ca-low"],
      changed: "Lipase splits the fat round the pancreas. The fatty acids bind calcium as chalky soaps, so fewer free calcium ions remain in blood.",
    },
    {
      node: "local",
      focus: ["A"],
      show: ["inflamed", "necrosis", "granules", "ca-normal"],
      changed: "In some people, parts of the gland die (dark patches) and a fluid collection forms beside it over days to weeks. Either can become infected.",
    },
  ],
  key: [
    { mark: "granule", meaning: "Granule of stored enzyme, switched off (trypsinogen)" },
    { mark: "trypsin", meaning: "Trypsin, switched on too early" },
    { mark: "enzyme", meaning: "Other active digestive enzymes, including lipase and amylase" },
    { mark: "cyto", meaning: "Cytokine (inflammatory signal)" },
    { mark: "rbc", meaning: "Red blood cell, stays inside the vessel" },
    { mark: "drop", meaning: "Plasma that has leaked into the tissues" },
    { mark: "ca", meaning: "Free calcium ion (Ca²⁺) in blood" },
    { mark: "force", meaning: "Rose arrow: a pressure or a movement caused by the disease" },
    { mark: "dashed", meaning: "Dashed: uncertain or debated link" },
  ],
  simplifications: [
    "Schematic, not to scale. Panel B enlarges one acinus about ten thousand times compared with panel A.",
    "Counts of marks are illustrative only. They are not measured values.",
    "Panel C stands for small vessels anywhere in the body, not one named vessel.",
    "The anatomy of the ducts varies between people; a common channel at the ampulla is drawn here.",
    "Unreviewed draft drawing. Needs checking by a clinician or medical illustrator before public use.",
  ],
};

/** Structural check: every stage names a real node, and every node has one stage. */
export function validatePlate(plate: Plate, nodeIds: string[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const s of plate.stages) {
    if (!nodeIds.includes(s.node)) problems.push(`Stage "${s.node}" does not match a mechanism step.`);
    if (seen.has(s.node)) problems.push(`Stage "${s.node}" appears twice.`);
    seen.add(s.node);
    if (!s.changed.trim()) problems.push(`Stage "${s.node}" has no description.`);
  }
  for (const id of nodeIds) if (!seen.has(id)) problems.push(`Mechanism step "${id}" has no stage plate.`);
  return problems;
}
