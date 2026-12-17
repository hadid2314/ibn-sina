import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Intestinal obstruction and ileus. Teaching draft, not clinically reviewed.
 * NICE NG151 1.3.1 and 1.3.2 (malignant left-sided obstruction) read 2026-12-17.
 * General management rests on textbook teaching (check pending).
 */
export const intestinalObstruction: TopicPage = {
  slug: "intestinal-obstruction",
  vignette: {
    text:
      "A 64-year-old woman who had a hysterectomy 10 years ago has had colicky central abdominal pain since yesterday, coming in waves every few minutes. She has vomited green fluid 6 times and has not passed wind since this morning. Her abdomen is distended with high-pitched, tinkling bowel sounds. She looks dry.",
    question: "Why does a blockage in the gut make someone so dehydrated, even though the gut is full of fluid?",
    reveal:
      "Small bowel obstruction, most likely from adhesions after her operation. The gut above the block keeps secreting litres of fluid a day but cannot absorb it, and she vomits the rest: fluid is trapped or lost, not in her circulation. Drip and suck (IV fluids, nasogastric decompression), correct electrolytes, CT to find the cause, and watch for strangulation.",
  },
  summary: {
    beginner:
      "Bowel obstruction means something stops food and fluid moving through the gut. It causes cramping tummy pain, swelling, vomiting and not passing wind or poo. Ileus is when the gut stops moving without a physical blockage.",
    student:
      "Mechanical obstruction: small bowel (adhesions, hernias, Crohn strictures, tumours) or large bowel (colorectal cancer, volvulus, diverticular stricture). Ileus is functional failure of motility (after surgery, electrolyte disturbance, sepsis, drugs). Cardinal features: colicky pain, vomiting (early in proximal obstruction), distension, absolute constipation (early in distal). Strangulation (constant pain, fever, tachycardia, peritonism, raised lactate) is a surgical emergency. Investigate with bloods, VBG/lactate, abdominal X-ray and CT. Manage with IV fluids, nasogastric decompression, analgesia, correcting electrolytes, and surgery for strangulation, closed-loop or failure to resolve.",
    advanced:
      "A closed loop (volvulus, or a large bowel obstruction with a competent ileocaecal valve) cannot decompress, so pressure rises fastest; by Laplace's law the caecum, the widest part, is most at risk of perforation.",
  },
  normal: {
    beginner: "Several litres of fluid from drinks and digestive juices pass through the gut each day, and almost all is taken back into the body.",
    student:
      "Peristalsis moves contents aborally. Saliva, gastric, biliary, pancreatic and intestinal secretions add several litres a day, nearly all reabsorbed in the small bowel and colon.",
    advanced: "Bowel wall perfusion depends on the gradient between capillary and intraluminal pressure; rising luminal pressure first obstructs venous outflow.",
  },
  keyPoints: [
    "Pain, vomiting, distension, absolute constipation.",
    "Small bowel: adhesions and hernias. Large bowel: cancer and volvulus.",
    "Strangulation signs: constant pain, fever, tachycardia, peritonism, raised lactate.",
    "Drip and suck: IV fluids, NG tube, correct electrolytes.",
    "Malignant left-sided obstruction: stent or emergency surgery.",
  ],
  mechanism: [
    {
      id: "block",
      kind: "trigger",
      label: "Mechanical blockage or failed motility",
      why: {
        beginner: "Scar tissue, a hernia, a tumour or a twist blocks the gut, or the gut stops moving.",
        student: "Adhesions and hernias cause most small bowel obstruction; colorectal cancer and volvulus most large bowel obstruction; ileus is functional.",
      },
      claims: ["GI-OBS-010", "GI-OBS-001"],
    },
    {
      id: "proximal",
      kind: "process",
      label: "Fluid and gas build up above the block",
      from: [{ id: "block", verb: "stops forward flow, so", type: "causes" }],
      predict: "If secretions keep coming but cannot be absorbed, where does the body's fluid go?",
      why: "Secretions continue; swallowed air and bacterial gas accumulate.",
      claims: ["GI-OBS-010"],
    },
    {
      id: "colic",
      kind: "symptom",
      label: "Colicky pain and distension",
      from: [{ id: "proximal", verb: "provokes stronger peristalsis against", type: "causes" }],
      why: "Waves of contraction against the block cause colic; tinkling bowel sounds early.",
      claims: ["GI-OBS-010"],
    },
    {
      id: "vomit",
      kind: "symptom",
      label: "Vomiting and absolute constipation",
      from: [{ id: "proximal", verb: "backs up and empties upwards", type: "causes" }],
      why: "Early vomiting in proximal obstruction; early absolute constipation in distal obstruction.",
      claims: ["GI-OBS-010"],
    },
    {
      id: "dehydration",
      kind: "complication",
      label: "Hypovolaemia and electrolyte loss",
      from: [
        { id: "proximal", verb: "sequesters fluid in the lumen", type: "causes" },
        { id: "vomit", verb: "loses fluid and potassium", type: "causes" },
      ],
      why: "Third-space loss and vomiting cause dehydration, hypokalaemia and acute kidney injury.",
      claims: ["GI-OBS-010"],
    },
    {
      id: "strangulation",
      kind: "complication",
      label: "Strangulation, ischaemia and perforation",
      from: [{ id: "proximal", verb: "raises wall pressure until", type: "risk" }],
      why: "Venous then arterial compromise: constant pain, fever, tachycardia, peritonism, raised lactate. Emergency surgery.",
      claims: ["GI-OBS-010"],
    },
  ],
  mindMap: [
    { label: "Small bowel causes", items: ["Adhesions", "Hernias", "Crohn stricture", "Tumour", "Gallstone ileus"] },
    { label: "Large bowel causes", items: ["Colorectal cancer", "Volvulus", "Diverticular stricture", "Faecal impaction"] },
    { label: "Ileus causes", items: ["After surgery", "Low potassium", "Sepsis", "Opioids", "Pancreatitis"] },
    { label: "Management", items: ["IV fluids", "NG tube", "Electrolytes", "Analgesia", "CT", "Surgery if strangulated", "Stent for malignant LBO"] },
  ],
  presentation: {
    symptoms: [
      { text: "Colicky abdominal pain", node: "colic", presents: ["abdominal-pain"] },
      { text: "Vomiting, sometimes bilious or faeculent", node: "vomit", presents: ["vomiting", "nausea"] },
      { text: "Not passing wind or stool", node: "vomit", presents: ["constipation-presentation", "bowel-habit-change"] },
      { text: "Abdominal swelling", node: "colic", presents: ["abdominal-distension"] },
    ],
    signs: [
      { text: "Distension, tinkling bowel sounds", node: "colic" },
      { text: "Hernia or surgical scars", node: "block", presents: ["lump-in-groin"] },
      { text: "Tachycardia, fever, peritonism in strangulation", node: "strangulation" },
    ],
    labs: [
      { text: "Raised urea and creatinine, low potassium", node: "dehydration" },
      { text: "Raised lactate in ischaemia", node: "strangulation" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bloods, venous gas with lactate",
        shows: {
          beginner: "Blood tests show dehydration and whether the bowel is short of blood.",
          student: "U&E, FBC, CRP, lactate; electrolytes guide replacement.",
        },
        node: "dehydration",
      },
      { test: "Abdominal X-ray", shows: "Dilated loops with valvulae conniventes (small bowel) or haustra (large bowel).", node: "proximal" },
    ],
    confirmatory: [
      { test: "CT abdomen and pelvis with contrast", shows: "Level, cause, closed loop and signs of ischaemia.", node: "strangulation" },
    ],
    definitive: [
      { test: "Water-soluble contrast follow-through in adhesional obstruction", shows: "Predicts resolution and may help it (textbook point).", node: "block" },
    ],
  },
  management: {
    immediate: [
      { action: "Resuscitate: IV fluids, correct potassium, catheter and fluid balance", claims: ["GI-OBS-010"] },
      { action: "Nasogastric tube to decompress; analgesia and antiemetic", claims: ["GI-OBS-010"] },
    ],
    firstLine: [
      { action: "Adhesional small bowel obstruction without strangulation: conservative management with review", claims: ["GI-OBS-010"] },
      { action: "Acute left-sided malignant obstruction: stenting or emergency surgery if curative treatment suitable; consider stenting if palliative", claims: ["GI-OBS-001"] },
    ],
    definitive: [
      { action: "Emergency surgery for strangulation, closed loop, perforation, irreducible hernia or failure to resolve", claims: ["GI-OBS-010"] },
    ],
    escalation: [
      { action: "Ileus: treat the cause, correct electrolytes, minimise opioids", claims: ["GI-OBS-010"] },
    ],
  },
  reasoning: [
    { answer: "The gut moves and reabsorbs several litres of secretions daily." },
    { answer: "A block traps fluid and gas above it; motility fights against it; wall pressure rises." },
    { answer: "Colic, distension, vomiting, absolute constipation, dehydration; strangulation if blood supply fails." },
    { answer: "Previous surgery or a hernia with colicky pain, vomiting and distension." },
    { answer: "Ileus, pseudo-obstruction, volvulus, constipation, gastroenteritis." },
    { answer: "Constant pain, fever, tachycardia, peritonism or lactate rise: strangulation." },
    { answer: "Drip and suck, CT, surgery if strangulated or not resolving; stent or surgery for malignant LBO." },
    { answer: "Always examine hernial orifices; do not miss strangulation behind opioid analgesia." },
  ],
  twist: {
    change: "A 76-year-old man has 5 days of increasing distension, no flatus and only late vomiting, with weeks of looser stools and weight loss.",
    consequence: "Large bowel obstruction, probably from a left-sided colorectal cancer. CT, then stenting or emergency surgery depending on intent of treatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why patients with small bowel obstruction become dehydrated.",
      prompt: "Where is the fluid going?",
      keyPoints: ["Secretions continue above the block", "They cannot be reabsorbed", "Fluid is trapped in the lumen and lost by vomiting", "Circulating volume falls"],
      model: "The gut keeps secreting litres of fluid each day, but above the obstruction it cannot be absorbed. Fluid is trapped in dilated loops and lost by vomiting, so circulating volume and electrolytes fall.",
      rule: "Fluid in the gut is not in the blood.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with adhesional obstruction treated conservatively develops constant pain, fever, pulse 120 and lactate 4.5 mmol/L.",
      prompt: "What has changed?",
      keyPoints: ["Colic became constant", "Fever and tachycardia", "Raised lactate", "Strangulation: emergency surgery"],
      model: "Strangulation: the bowel's blood supply is failing. Constant pain, fever, tachycardia and raised lactate mean emergency surgery.",
      answerLabel: "Strangulated obstruction",
      rule: "Colic to constant: strangulation.",
    },
    q3: {
      kind: "investigation",
      stem: "Which test best shows the level and cause of obstruction?",
      lead: "Choose one.",
      options: [
        { text: "CT abdomen and pelvis with contrast", why: "Correct." },
        { text: "Barium enema", why: "Not first line and risky if perforated.", errorType: "knowledge" },
        { text: "Colonoscopy", why: "Not the diagnostic test acutely.", errorType: "sequencing" },
        { text: "Ultrasound", why: "Limited by gas.", errorType: "knowledge" },
        { text: "Erect chest X-ray alone", why: "Shows perforation, not level or cause.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "CT also shows closed loops and ischaemia.",
      rule: "CT for level and cause.",
    },
    q4: {
      kind: "management",
      stem: "A woman with adhesional small bowel obstruction is stable with no signs of strangulation.",
      lead: "What is first-line management?",
      options: [
        { text: "IV fluids, nasogastric decompression, electrolytes, close review", why: "Correct." },
        { text: "Immediate laparotomy", why: "Not needed without strangulation or failure to resolve.", errorType: "threshold" },
        { text: "Oral laxatives", why: "Harmful in obstruction.", errorType: "mechanism" },
        { text: "Send home", why: "Needs admission.", errorType: "application" },
        { text: "Loperamide", why: "Wrong direction entirely.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Many adhesional obstructions settle with drip and suck.",
      rule: "Drip and suck, then reassess.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man 3 days after a hip replacement has distension and vomiting, quiet bowel sounds, low potassium and no pain colic.",
      lead: "What is most likely?",
      options: [
        { text: "Paralytic ileus", why: "Correct. Functional failure after surgery, worsened by low potassium and opioids." },
        { text: "Strangulated hernia", why: "Would cause pain and peritonism.", errorType: "discrimination" },
        { text: "Sigmoid volvulus", why: "Possible but quiet bowel sounds and context point to ileus.", errorType: "discrimination" },
        { text: "Appendicitis", why: "Does not fit.", errorType: "discrimination" },
        { text: "Gastroenteritis", why: "No diarrhoea.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Ileus has quiet bowel sounds; mechanical obstruction is often noisy early.",
      rule: "Quiet gut after surgery: ileus.",
    },
  },
  levels: {
    "Mechanical blockage or failed motility": { beginner: "A blockage, or the gut stops moving" },
    "Fluid and gas build up above the block": { beginner: "Fluid and gas pile up" },
    "Colicky pain and distension": { beginner: "Cramping pain and swelling" },
    "Vomiting and absolute constipation": { beginner: "Being sick and not passing wind or poo" },
    "Hypovolaemia and electrolyte loss": { beginner: "Drying out" },
    "Strangulation, ischaemia and perforation": { beginner: "The bowel loses its blood supply" },
  },
  enquiry: {
    opening: "Most adhesional obstructions settle without surgery. Knowing which ones will not is still hard.",
    questions: [
      {
        question: "Does water-soluble contrast speed up the resolution of adhesional obstruction, or only predict it?",
        status: "debated",
        answer: {
          beginner: "A special drink shown on X-ray helps doctors decide whether surgery is needed. Whether it also helps the bowel recover is less clear.",
          student: "Contrast reaching the colon predicts resolution; some trials suggest shorter stays, possibly from its osmotic effect.",
          advanced: "Trials vary in design and timing; its therapeutic effect is plausible (hyperosmolar contrast drawing fluid into the lumen) but not settled.",
        },
        discriminate: "Would an equally hyperosmolar but invisible solution shorten hospital stay as much?",
        limits: "Blinding is difficult, and surgeons' decisions are influenced by seeing the X-ray.",
      },
    ],
  },
  sources: [S.ng151, S.textbook],
  claims: [
    { id: "GI-OBS-001", text: "Acute left-sided large bowel obstruction: consider stenting if palliative; offer stenting or emergency surgery if potentially curative treatment is suitable.", source: "nice-ng151", locator: "Recommendations 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GI-OBS-010", text: "Causes, mechanism and general management of obstruction and ileus: adhesions, hernias, tumours, volvulus; fluid sequestration; strangulation features; drip and suck; CT; surgery indications. Not covered by a NICE guideline; textbook or ASGBI/WSES verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
