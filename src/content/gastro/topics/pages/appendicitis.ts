import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Appendicitis. Teaching draft, not clinically reviewed.
 * NICE CKS Appendicitis summary (revised July 2025) read on 2026-12-17.
 */
export const appendicitis: TopicPage = {
  slug: "appendicitis",
  vignette: {
    text:
      "A 19-year-old man felt a vague ache around his belly button yesterday evening and lost his appetite. Overnight the pain moved to the lower right side and became sharp; it hurts when the car goes over bumps. He has vomited once. His temperature is 37.9°C and he is tender in the right iliac fossa.",
    question: "Why did the pain start in the middle and then move?",
    reveal:
      "Appendicitis. Early on, a distended appendix stimulates visceral afferents that enter the spinal cord at the same level as the midgut, so pain is felt vaguely around the umbilicus. When inflammation reaches the parietal peritoneum, which has precise somatic nerves, pain localises to the right iliac fossa and worsens with movement. Suspected appendicitis needs emergency admission.",
  },
  summary: {
    beginner:
      "Appendicitis is when the appendix, a small tube attached to the large bowel, becomes blocked and inflamed. It causes tummy pain that often starts in the middle and moves to the lower right side. It usually needs hospital treatment.",
    student:
      "Appendicitis is acute inflammation of the appendix, thought to follow luminal obstruction in about half of cases (faecolith, lymphoid hyperplasia, impacted stool, foreign body, rarely tumour). Typical features are periumbilical pain migrating to the right lower quadrant over 24 to 48 hours, anorexia, nausea, low-grade fever and right iliac fossa tenderness. Presentation may be atypical in young children, older adults and pregnancy. Suspected appendicitis needs emergency admission for imaging and operative or non-operative management.",
    advanced:
      "Obstruction raises intraluminal pressure, first impairing lymphatic and venous outflow, then arterial inflow; ischaemia and bacterial translocation lead to gangrene and perforation. Not every case progresses, which is the rationale behind trials of antibiotics-first treatment in selected uncomplicated cases.",
  },
  normal: {
    beginner: "The appendix is a narrow, finger-like tube attached to the start of the large bowel, low on the right side.",
    student:
      "The appendix (about 5 to 10 cm) arises from the caecum where the taeniae coli meet. It has abundant lymphoid tissue. Its visceral afferents travel with midgut sympathetic nerves (around T10); the overlying parietal peritoneum has somatic innervation.",
    advanced: "Its position varies (retrocaecal, pelvic, subhepatic), changing where pain and tenderness appear and which manoeuvres provoke them.",
  },
  keyPoints: [
    "Periumbilical pain migrating to the right lower quadrant over 24 to 48 hours.",
    "Anorexia, nausea, vomiting and low-grade fever.",
    "Guarding, rebound or absent bowel sounds suggest peritonitis.",
    "Atypical in the very young, older adults and pregnancy.",
    "Suspected appendicitis: emergency admission.",
  ],
  mechanism: [
    {
      id: "obstruction",
      kind: "trigger",
      label: "Luminal obstruction of the appendix",
      why: {
        beginner: "Something blocks the narrow tube, such as a hard lump of stool or swollen lymph tissue.",
        student: "Faecolith, lymphoid hyperplasia during infection, impacted stool, foreign body or rarely tumour; thought to explain about half of cases.",
      },
      claims: ["GI-APP-001"],
    },
    {
      id: "distension",
      kind: "process",
      label: "Mucus builds up and bacteria overgrow",
      from: [{ id: "obstruction", verb: "traps secretions so", type: "causes" }],
      why: "Pressure rises inside the closed tube.",
      claims: ["GI-APP-001"],
    },
    {
      id: "visceral",
      kind: "symptom",
      label: "Vague periumbilical pain, anorexia, nausea",
      from: [{ id: "distension", verb: "stretches visceral afferents", type: "causes" }],
      predict: "If visceral nerves from the appendix enter the cord with midgut nerves, where will the brain place the first pain?",
      why: "Visceral pain is poorly localised and referred to the midline dermatome shared by the midgut.",
      claims: ["GI-APP-002", "GI-APP-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Venous and lymphatic outflow fail, then ischaemia",
      from: [{ id: "distension", verb: "compresses vessels", type: "causes" }],
      why: "Impaired drainage leads to ischaemia, necrosis and possible perforation.",
      claims: ["GI-APP-001"],
    },
    {
      id: "parietal",
      kind: "sign",
      label: "Right iliac fossa pain and tenderness, worse with movement",
      from: [{ id: "ischaemia", verb: "inflames the overlying parietal peritoneum", type: "causes" }],
      why: "Somatic nerves localise pain precisely; movement, coughing or hopping hurts.",
      claims: ["GI-APP-002"],
    },
    {
      id: "fever",
      kind: "sign",
      label: "Low-grade fever and raised inflammatory markers",
      from: [{ id: "ischaemia", verb: "provokes a systemic response", type: "causes" }],
      why: "Suppurative inflammation releases cytokines.",
      claims: ["GI-APP-002"],
    },
    {
      id: "perforation",
      kind: "complication",
      label: "Perforation and peritonitis",
      from: [{ id: "ischaemia", verb: "progresses to necrosis and", type: "risk" }],
      why: "Guarding, rebound, distension or absent bowel sounds; abscess, sepsis, adhesions and obstruction can follow.",
      claims: ["GI-APP-001", "GI-APP-002"],
    },
    {
      id: "mass",
      kind: "complication",
      label: "Appendix mass or abscess",
      from: [{ id: "perforation", verb: "can be walled off as", type: "risk" }],
      why: "Omentum and bowel wrap the inflamed appendix; a mass may be felt and may need percutaneous drainage.",
      claims: ["GI-APP-002", "GI-APP-003"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Faecolith", "Lymphoid hyperplasia", "Impacted stool", "Foreign body", "Tumour (rare)"] },
    { label: "Features", items: ["Migrating pain", "Anorexia", "Nausea, vomiting", "Low-grade fever", "RIF tenderness"] },
    { label: "Differentials", items: ["Mesenteric adenitis", "Ectopic pregnancy", "Ovarian torsion or cyst", "UTI or renal colic", "Crohn disease", "Meckel diverticulum"] },
    { label: "Tests", items: ["Pregnancy test", "Urinalysis", "FBC, CRP", "Ultrasound or CT"] },
    { label: "Treatment", items: ["Emergency admission", "Appendicectomy", "Antibiotics in selected cases", "Drainage of abscess"] },
  ],
  presentation: {
    symptoms: [
      { text: "Periumbilical pain moving to the right lower quadrant", node: "parietal", presents: ["abdominal-pain"], claims: ["GI-APP-002"] },
      { text: "Loss of appetite, nausea, vomiting", node: "visceral", presents: ["nausea", "vomiting"], claims: ["GI-APP-002"] },
      { text: "Sometimes constipation or diarrhoea", node: "visceral", presents: ["bowel-habit-change"], claims: ["GI-APP-002"] },
    ],
    signs: [
      { text: "Right iliac fossa tenderness, worse on coughing or hopping", node: "parietal", claims: ["GI-APP-002"] },
      { text: "Guarding, rebound, absent bowel sounds", node: "perforation", claims: ["GI-APP-002"] },
      { text: "Palpable right iliac fossa mass", node: "mass", presents: ["abdominal-mass"], claims: ["GI-APP-002"] },
    ],
    labs: [
      { text: "Raised white cell count and CRP", node: "fever" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Pregnancy test in anyone who could be pregnant; urinalysis",
        shows: {
          beginner: "Simple tests rule out pregnancy problems and urine infection.",
          student: "Ectopic pregnancy and urinary causes are key differentials; pyuria can occur with a pelvic appendix.",
        },
        node: "parietal",
      },
      { test: "FBC and CRP", shows: "Support inflammation; normal results do not exclude appendicitis.", node: "fever" },
    ],
    confirmatory: [
      { test: "Ultrasound (children, young women, pregnancy) or CT (adults)", shows: "Specialist imaging after admission; choice depends on age and local practice (not checked against a guideline here).", node: "ischaemia", claims: ["GI-APP-003"] },
    ],
    definitive: [
      { test: "Histology of the removed appendix", shows: "Confirms appendicitis and occasionally finds an unexpected tumour.", node: "obstruction" },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected appendicitis: emergency admission for specialist assessment", claims: ["GI-APP-003"] },
      { action: "Analgesia, IV fluids, nil by mouth while assessed; sepsis care if unwell", claims: ["GI-APP-010"] },
    ],
    firstLine: [
      { action: "Appendicectomy (usually laparoscopic)", claims: ["GI-APP-003"] },
      { action: "Non-operative treatment with antibiotics in selected people, decided by the specialist team", claims: ["GI-APP-003"] },
    ],
    definitive: [
      { action: "Appendix abscess: percutaneous drainage", claims: ["GI-APP-003"] },
    ],
    escalation: [
      { action: "Appendicitis unlikely: consider other investigations and give clear advice on when to seek urgent review", claims: ["GI-APP-003"] },
    ],
  },
  reasoning: [
    { answer: "The appendix is a blind tube off the caecum with midgut visceral nerves and somatic nerves in the overlying peritoneum." },
    { answer: "Obstruction raises pressure, outflow fails, ischaemia and bacterial invasion follow." },
    { answer: "Visceral stretch gives central pain; parietal irritation localises it to the right iliac fossa." },
    { answer: "Migrating pain, anorexia, low-grade fever, RIF tenderness worse with movement." },
    { answer: "Ectopic pregnancy, ovarian pathology, mesenteric adenitis, renal colic, Crohn disease." },
    { answer: "Guarding, rebound or a mass suggests perforation or abscess." },
    { answer: "Emergency admission, imaging, appendicectomy or antibiotics, drainage of abscess." },
    { answer: "Always do a pregnancy test; remember atypical presentation in the young, old and pregnant." },
  ],
  twist: {
    change: "A 26-year-old woman with right iliac fossa pain, 7 weeks since her last period, with shoulder tip pain and dizziness.",
    consequence: "Ruptured ectopic pregnancy must be excluded first: urgent pregnancy test and gynaecology assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why early appendicitis pain is felt around the umbilicus.",
      prompt: "Compare visceral and somatic pain.",
      keyPoints: ["Distension stimulates visceral afferents", "They enter the cord with midgut nerves (around T10)", "Visceral pain is poorly localised and referred to that dermatome", "Later, parietal peritoneum gives localised pain"],
      model: "Early on the distended appendix stimulates visceral afferents that enter the spinal cord at the same level as other midgut structures, around T10. The brain refers this poorly localised pain to the periumbilical dermatome. Only when inflammation reaches the parietal peritoneum does pain localise to the right iliac fossa.",
      rule: "Visceral is vague; parietal points.",
    },
    q2: {
      kind: "recognition",
      stem: "An 82-year-old woman has 2 days of vague lower abdominal discomfort, confusion and a temperature of 37.6°C. Her abdomen is soft with mild right-sided tenderness.",
      prompt: "Why should appendicitis still be considered?",
      keyPoints: ["Atypical presentation in older adults", "Signs may be muted", "Higher risk of perforation", "Needs specialist assessment and imaging"],
      model: "Appendicitis can present atypically in older adults, with muted pain and signs, and perforation is more likely. Mild right-sided tenderness with fever and confusion warrants specialist assessment and imaging.",
      answerLabel: "Atypical appendicitis in an older adult",
      rule: "Old, young, pregnant: atypical.",
    },
    q3: {
      kind: "investigation",
      stem: "A 22-year-old woman has right iliac fossa pain and tenderness.",
      lead: "Which test must be done early?",
      options: [
        { text: "Pregnancy test", why: "Correct. Ectopic pregnancy is a must-not-miss differential." },
        { text: "Colonoscopy", why: "Not part of acute assessment.", errorType: "knowledge" },
        { text: "Barium enema", why: "Not used.", errorType: "knowledge" },
        { text: "Serum amylase only", why: "Does not address the key differential.", errorType: "application" },
        { text: "Faecal calprotectin", why: "Not for an acute abdomen.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Any person who could be pregnant with abdominal pain needs a pregnancy test.",
      rule: "Pregnancy test first.",
    },
    q4: {
      kind: "management",
      stem: "A GP suspects appendicitis in a 15-year-old with migrating pain and RIF tenderness.",
      lead: "What should happen?",
      options: [
        { text: "Emergency admission for specialist assessment", why: "Correct. CKS." },
        { text: "Oral antibiotics at home", why: "Non-operative treatment is decided by specialists after assessment.", errorType: "application" },
        { text: "Review in a week", why: "Delay risks perforation.", errorType: "threshold" },
        { text: "Routine ultrasound in 2 weeks", why: "Too slow.", errorType: "threshold" },
        { text: "Laxatives", why: "Wrong diagnosis and potentially harmful.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Suspected appendicitis needs emergency admission.",
      rule: "Suspect it, send them in.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with 5 days of right iliac fossa pain now has a tender mass there, fever and no peritonism.",
      lead: "What is the likely complication?",
      options: [
        { text: "Appendix mass or abscess", why: "Correct. A walled-off inflamed appendix." },
        { text: "Generalised peritonitis", why: "Would cause widespread guarding and rigidity.", errorType: "discrimination" },
        { text: "Caecal volvulus", why: "Would cause obstruction and distension.", errorType: "discrimination" },
        { text: "Inguinal hernia", why: "Would be in the groin, with a cough impulse.", errorType: "discrimination" },
        { text: "Uncomplicated early appendicitis", why: "A mass after 5 days suggests a complication.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A palpable mass may suggest an appendix mass or abscess; drainage may be needed.",
      rule: "Late with a mass: walled-off abscess.",
    },
  },
  levels: {
    "Luminal obstruction of the appendix": { beginner: "The appendix gets blocked" },
    "Mucus builds up and bacteria overgrow": { beginner: "Mucus and germs build up inside" },
    "Vague periumbilical pain, anorexia, nausea": { beginner: "Vague pain near the belly button, off food" },
    "Venous and lymphatic outflow fail, then ischaemia": { beginner: "Blood flow is squeezed off" },
    "Right iliac fossa pain and tenderness, worse with movement": { beginner: "Sharp pain low on the right, worse moving" },
    "Low-grade fever and raised inflammatory markers": { beginner: "A mild temperature" },
    "Perforation and peritonitis": { beginner: "The appendix bursts" },
    "Appendix mass or abscess": { beginner: "A lump or pocket of pus" },
  },
  enquiry: {
    opening: "For over a century, appendicitis meant surgery. Trials now ask whether antibiotics alone are enough for some people.",
    questions: [
      {
        question: "Which people with appendicitis can safely avoid surgery?",
        status: "debated",
        answer: {
          beginner: "Some people get better with antibiotics alone, but some later need the operation anyway.",
          student: "Trials of antibiotics for uncomplicated appendicitis show many avoid surgery, but a proportion return within years; a faecolith predicts failure.",
          advanced: "Long-term recurrence and quality of life trade-offs depend on patient preference; selection by imaging features is still being refined.",
        },
        discriminate: "Would people without a faecolith on CT do better with antibiotics than those with one?",
        limits: "People who agree to join such trials may differ from those who refuse.",
        claims: ["GI-APP-001"],
      },
    ],
  },
  sources: [S.cksAppendicitis, S.textbook],
  claims: [
    { id: "GI-APP-001", text: "Acute inflammation of the appendix; luminal obstruction in about 50% (faecolith, lymphoid hyperplasia, impacted stool, foreign body, rarely tumour); distension, bacterial overgrowth, impaired drainage, ischaemia, necrosis, perforation; complications abscess, peritonitis, sepsis, adhesions, obstruction; some resolve spontaneously.", source: "cks-appendicitis", locator: "Summary", review: "unreviewed" },
    { id: "GI-APP-002", text: "Suspect with periumbilical or epigastric pain migrating to the right lower quadrant over 24 to 48 hours, worse with movement; low-grade fever, malaise, anorexia; nausea, vomiting, sometimes constipation or diarrhoea; RIF tenderness; guarding, rebound or absent bowel sounds suggest peritonitis; mass suggests appendix mass or abscess; atypical in very young, elderly and pregnancy.", source: "cks-appendicitis", locator: "Summary: diagnosis", review: "unreviewed" },
    { id: "GI-APP-003", text: "Suspected appendicitis: emergency admission for imaging and non-operative (antibiotics) or operative management (appendicectomy, percutaneous drainage of abscess); if unlikely, consider other investigations and safety net.", source: "cks-appendicitis", locator: "Summary: management", review: "unreviewed" },
    { id: "GI-APP-010", text: "Mechanism and supportive care: visceral midgut afferents (around T10) refer pain to the umbilicus, parietal peritoneum localises it; analgesia, fluids and nil by mouth pending surgery.", source: "physiology-text", review: "unreviewed" },
  ],
};
