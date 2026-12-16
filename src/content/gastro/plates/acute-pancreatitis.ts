import type { PancreatitisLayer, Panel } from "@/components/plates/PancreatitisArt";
import type { OrganSpec } from "@/components/patient3d/Patient3D";

/** How the animated patient looks at a stage. Only signs the mechanism text supports. */
export type PatientLook = {
  pose: "upright" | "clutch" | "forward";
  face: "calm" | "uneasy" | "wince" | "nausea" | "unwell" | "grave";
  skin: "normal" | "flushed" | "pale";
  breath: "normal" | "fast";
  pulse: "normal" | "fast";
  props: ("pain-back" | "bowl" | "sweat" | "oxygen" | "drip" | "thermometer")[];
  /** Small labelled tags beside the patient, at most three. */
  tags: string[];
};

/** Which parts glow in the 3D organ view. */
export type OrganFocus = ("stone" | "pancreas" | "duct" | "spine" | "fat" | "necrosis" | "collection" | "kidneys" | "duodenum" | "gallbladder")[];

export type PlateStage = {
  /** The mechanism node this frame illustrates, or "healthy". */
  node: string;
  /** Panels in full colour. The others are dimmed but stay in place. */
  focus: Panel[];
  /** Overlay layers switched on. Anatomy is always on. */
  show: PancreatitisLayer[];
  /** What changed in the picture, in one or two plain sentences. Also the frame's text alternative. */
  changed: string;
  patient: PatientLook;
  organs: OrganFocus;
};

export type Plate = {
  figure: string;
  title: string;
  healthy: PlateStage;
  stages: PlateStage[];
  key: { mark: string; meaning: string }[];
  /** Organs drawn inside the 3D patient, in body coordinates. Schematic positions. */
  patientOrgans: OrganSpec[];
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
    patient: { pose: "upright", face: "calm", skin: "normal", breath: "normal", pulse: "normal", props: [], tags: [] },
    organs: [],
  },
  stages: [
    {
      node: "trigger",
      focus: ["A"],
      show: ["stone", "pressure", "alcohol", "granules", "ca-normal"],
      changed:
        "A gallstone lodges at the ampulla and blocks the exit of the pancreatic duct, so pressure builds behind it. Alcohol, the other common cause, acts on the acinar cells directly.",
      patient: { pose: "upright", face: "uneasy", skin: "normal", breath: "normal", pulse: "normal", props: [], tags: ["Gallstone or alcohol"] },
      organs: ["stone", "duct", "gallbladder"],
    },
    {
      node: "activation",
      focus: ["B"],
      show: ["stone", "alcohol", "granules", "activation", "ca-normal"],
      changed:
        "Inside the acinar cell, some trypsinogen becomes active trypsin (marked with a cross) while still inside the gland, next to a lysosome. The exact order of these early events is debated.",
      patient: { pose: "upright", face: "uneasy", skin: "normal", breath: "normal", pulse: "normal", props: [], tags: ["Inside the cells: no signs yet"] },
      organs: ["pancreas"],
    },
    {
      node: "autodigestion",
      focus: ["B"],
      show: ["granules", "activation", "cascade", "ca-normal"],
      changed: "Trypsin switches on other enzymes (diamonds): lipase, elastase and phospholipase A₂. They begin to digest the cell.",
      patient: { pose: "clutch", face: "uneasy", skin: "normal", breath: "normal", pulse: "normal", props: [], tags: ["Pain starting"] },
      organs: ["pancreas"],
    },
    {
      node: "inflammation",
      focus: ["A", "B"],
      show: ["inflamed", "granules", "activation", "injury", "ca-normal"],
      changed: "The acinar cell membrane breaks and neutrophils arrive. At organ scale the whole gland swells and inflames.",
      patient: { pose: "clutch", face: "wince", skin: "normal", breath: "normal", pulse: "normal", props: ["pain-back"], tags: ["Upper abdomen tender"] },
      organs: ["pancreas"],
    },
    {
      node: "enzymes-blood",
      focus: ["B", "C"],
      show: ["inflamed", "granules", "activation", "injury", "leakout", "enzymes", "ca-normal"],
      changed: "Enzymes leak out of the broken cells and reach the blood, where lipase and amylase can be measured.",
      patient: { pose: "clutch", face: "wince", skin: "normal", breath: "normal", pulse: "normal", props: ["pain-back"], tags: ["Blood test: lipase high"] },
      organs: ["pancreas"],
    },
    {
      node: "pain",
      focus: ["A"],
      show: ["inflamed", "nerve", "granules", "ca-normal"],
      changed: "The inflamed gland, which lies at the back of the abdomen, irritates nearby nerves. Pain is felt in the upper abdomen and through to the back.",
      patient: { pose: "forward", face: "wince", skin: "normal", breath: "normal", pulse: "normal", props: ["pain-back"], tags: ["Pain through to the back", "Sitting forward may ease it"] },
      organs: ["pancreas", "spine"],
    },
    {
      node: "vomiting",
      focus: ["A"],
      show: ["inflamed", "gut", "granules", "ca-normal"],
      changed: "The duodenum and stomach next to the inflamed gland slow down (a local ileus), with nausea and vomiting.",
      patient: { pose: "forward", face: "nausea", skin: "normal", breath: "normal", pulse: "normal", props: ["bowl"], tags: ["Nausea and vomiting"] },
      organs: ["pancreas", "duodenum"],
    },
    {
      node: "systemic",
      focus: ["B", "C"],
      show: ["inflamed", "granules", "injury", "cytokine", "cytokine-c", "ca-normal"],
      changed: "Inflammatory cells release cytokines (triangles), which travel in the blood to vessels everywhere.",
      patient: { pose: "clutch", face: "unwell", skin: "flushed", breath: "fast", pulse: "fast", props: ["thermometer", "sweat"], tags: ["Fever", "Pulse rising"] },
      organs: ["pancreas"],
    },
    {
      node: "leak",
      focus: ["C"],
      show: ["granules", "cytokine-c", "leak", "ca-normal"],
      changed: "Vessel walls become leaky and plasma moves out into the tissues. Circulating volume falls although total body water has not.",
      patient: { pose: "clutch", face: "unwell", skin: "pale", breath: "fast", pulse: "fast", props: ["sweat"], tags: ["Thirsty, dry", "Blood volume falling"] },
      organs: ["pancreas", "collection"],
    },
    {
      node: "baroreflex",
      focus: ["C"],
      show: ["granules", "leak", "heart", "ca-normal"],
      changed: "The heart beats faster to hold blood pressure while circulating volume is low. This is compensation, not the cause.",
      patient: { pose: "clutch", face: "unwell", skin: "pale", breath: "fast", pulse: "fast", props: ["sweat"], tags: ["Fast pulse", "Blood pressure held, for now"] },
      organs: ["pancreas"],
    },
    {
      node: "organ-failure",
      focus: ["C"],
      show: ["granules", "cytokine-c", "leak", "heart", "organs", "ca-normal"],
      changed: "If the leak outruns compensation, or inflammation injures lung capillaries, the lungs, kidneys and circulation begin to fail.",
      patient: { pose: "upright", face: "grave", skin: "pale", breath: "fast", pulse: "fast", props: ["oxygen", "drip", "sweat"], tags: ["Low oxygen", "Little urine", "Oxygen and IV fluids (treatment)"] },
      organs: ["pancreas", "kidneys"],
    },
    {
      node: "calcium",
      focus: ["A", "C"],
      show: ["fat", "granules", "ca-low"],
      changed: "Lipase splits the fat round the pancreas. The fatty acids bind calcium as chalky soaps, so fewer free calcium ions remain in blood.",
      patient: { pose: "clutch", face: "unwell", skin: "normal", breath: "normal", pulse: "normal", props: [], tags: ["Blood test: calcium low"] },
      organs: ["pancreas", "fat"],
    },
    {
      node: "local",
      focus: ["A"],
      show: ["inflamed", "necrosis", "granules", "ca-normal"],
      changed: "In some people, parts of the gland die (dark patches) and a fluid collection forms beside it over days to weeks. Either can become infected.",
      patient: { pose: "upright", face: "uneasy", skin: "normal", breath: "normal", pulse: "normal", props: [], tags: ["Days to weeks later", "Scan: collection or necrosis"] },
      organs: ["necrosis", "collection"],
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
  patientOrgans: [
    { id: "pancreas", label: "Pancreas", colour: "#e8b98f", radius: 0.95, labelAt: [5.6, 9.6, -1.6], points: [[-2.4, 7.3, 0.3], [-1.6, 7.6, 0], [-0.4, 8.2, -0.6], [1.8, 8.8, -1.2], [3.9, 9.4, -1.6]] },
    { id: "duodenum", label: "Duodenum", colour: "#e4b7a0", radius: 0.6, labelAt: [-5.6, 6.6, 1.0], points: [[0.6, 9.7, 1.0], [-2.2, 9.9, 1.2], [-3.7, 8.5, 1.2], [-3.8, 6.6, 1.0], [-2.6, 5.5, 0.8], [-0.4, 5.3, 0.6], [1.2, 5.8, 0.4]] },
    { id: "gallbladder", label: "Gallbladder", colour: "#b9cf86", radius: 0.75, labelAt: [-5.8, 11.8, 1.8], points: [[-3.9, 12.0, 1.8], [-3.4, 10.8, 1.5]] },
    { id: "spine", label: "Spine", colour: "#ece6d6", radius: 0.7, labelAt: [0, 0.4, -3.2], points: [[0, 0.5, -2.9], [0, 14, -2.9]] },
    { id: "kidneys", label: "Kidneys", colour: "#a65a4e", radius: 0.85, labelAt: [5.6, 6.0, -2.2], points: [[-3.7, 6.8, -2.1], [-3.7, 8.8, -2.1]] },
    { id: "kidneys", label: "", colour: "#a65a4e", radius: 0.85, points: [[3.7, 7.2, -2.1], [3.7, 9.2, -2.1]] },
    { id: "lungs", label: "Lungs", colour: "#e3c0c6", radius: 1.5, labelAt: [5.8, 13.6, 0], points: [[-3.0, 10.8, 0], [-3.0, 13.2, 0]] },
    { id: "lungs", label: "", colour: "#e3c0c6", radius: 1.5, points: [[3.0, 10.8, 0], [3.0, 13.2, 0]] },
    { id: "stone", label: "Gallstone", colour: "#d4a52b", radius: 0.5, onlyWhenFocused: true, labelAt: [-6.0, 8.0, 1.5], points: [[-3.3, 7.6, 1.0], [-3.25, 7.65, 1.0]] },
    { id: "fat", label: "Fat necrosis", colour: "#f2dc8c", radius: 0.6, onlyWhenFocused: true, labelAt: [6.2, 8.0, 0], points: [[3.0, 8.0, 0.2], [4.0, 8.6, -0.4]] },
    { id: "necrosis", label: "Necrosis", colour: "#4a3a35", radius: 0.55, onlyWhenFocused: true, labelAt: [3.0, 11.2, -1.2], points: [[1.2, 8.7, -1.0], [2.0, 9.0, -1.2]] },
    { id: "collection", label: "Fluid collection", colour: "#7fb1de", radius: 1.1, onlyWhenFocused: true, labelAt: [4.6, 5.6, 1.4], points: [[1.4, 6.8, 1.2], [1.8, 6.9, 1.2]] },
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
