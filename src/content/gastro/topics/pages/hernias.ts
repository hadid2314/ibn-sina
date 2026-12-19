import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Abdominal wall hernias. Teaching draft, not clinically reviewed.
 * No NICE guideline covers groin or abdominal wall hernia management; all clinical content is textbook teaching awaiting verification.
 */
export const hernias: TopicPage = {
  slug: "hernias",
  vignette: {
    text:
      "A 45-year-old builder has noticed a lump in his right groin for 6 months. It gets bigger when he lifts and disappears when he lies down. Today it came out while he was lifting, will not go back, is very tender, and he has vomited twice. He has not opened his bowels since yesterday.",
    question: "Why does a lump that used to slip back become an emergency once it gets stuck?",
    reveal:
      "An incarcerated, probably strangulated, inguinal hernia. Bowel has pushed through a weak point in the abdominal wall. When it is trapped at the narrow neck, swelling squeezes its veins first, then its arteries, so the trapped bowel obstructs and loses its blood supply. Tenderness, redness and vomiting mean emergency surgery.",
  },
  summary: {
    beginner:
      "A hernia is when part of the bowel or fat pushes through a weak spot in the belly wall, making a lump. Most can be pushed back. If it gets stuck and painful, it can lose its blood supply and needs urgent surgery.",
    student:
      "A hernia is protrusion of a viscus or part of it through a defect in the wall of its containing cavity. Types: inguinal (indirect through the deep ring, lateral to the inferior epigastric vessels; direct through the posterior wall, medial), femoral (below and lateral to the pubic tubercle, more common in women, high strangulation risk), umbilical, paraumbilical, incisional, epigastric. Reducible, irreducible (incarcerated), obstructed, strangulated. Diagnosis is clinical (cough impulse); ultrasound if uncertain. Elective mesh repair for symptomatic hernias; emergency surgery for strangulation.",
    advanced:
      "Femoral hernias pass through a narrow, rigid canal bounded by the inguinal ligament, lacunar ligament and pectineal line, which is why they strangulate more often. Richter hernia traps only part of the bowel wall, so strangulation can occur without obstruction.",
  },
  normal: {
    beginner: "The belly wall is made of layers of muscle and strong tissue that hold the organs in.",
    student:
      "The inguinal canal runs from the deep ring (midpoint of the inguinal ligament) to the superficial ring above the pubic tubercle, carrying the spermatic cord or round ligament. Muscle tone and the obliquity of the canal resist herniation.",
    advanced: "Hesselbach triangle (inferior epigastric vessels, rectus lateral border, inguinal ligament) is where direct hernias emerge.",
  },
  keyPoints: [
    "Lump with cough impulse that reduces on lying: hernia.",
    "Indirect: through deep ring; direct: through posterior wall.",
    "Femoral: below and lateral to the pubic tubercle; high strangulation risk.",
    "Tender, irreducible, red, vomiting: strangulation, emergency surgery.",
    "Most symptomatic hernias are repaired electively.",
  ],
  mechanism: [
    {
      id: "weakness",
      kind: "trigger",
      label: "Weak point in the abdominal wall",
      why: {
        beginner: "A gap that was there from birth, or wall weakened by age, surgery or strain.",
        student: "Patent processus vaginalis (indirect), posterior wall weakness (direct), femoral canal, scars (incisional).",
      },
      claims: ["GI-HER-010"],
    },
    {
      id: "pressure",
      kind: "trigger",
      label: "Raised abdominal pressure",
      why: "Lifting, coughing, constipation, obesity, pregnancy, ascites.",
      claims: ["GI-HER-010"],
    },
    {
      id: "sac",
      kind: "process",
      label: "Peritoneal sac with bowel or fat pushes through",
      from: [
        { id: "weakness", verb: "lets contents protrude as", type: "causes" },
        { id: "pressure", verb: "pushes contents out as", type: "worsens" },
      ],
      why: "A lump appears that enlarges with straining.",
      claims: ["GI-HER-010"],
    },
    {
      id: "lump",
      kind: "sign",
      label: "Lump with cough impulse, reducible",
      from: [{ id: "sac", verb: "is felt as", type: "reveals" }],
      predict: "If the neck is narrow, what happens when swollen bowel cannot slide back?",
      why: "Diagnosis is usually clinical.",
      claims: ["GI-HER-010"],
    },
    {
      id: "incarceration",
      kind: "process",
      label: "Trapped at a narrow neck",
      from: [{ id: "sac", verb: "can become stuck, causing", type: "risk" }],
      why: "Irreducible; bowel in the sac can obstruct.",
      claims: ["GI-HER-010"],
    },
    {
      id: "obstruction",
      kind: "symptom",
      label: "Bowel obstruction",
      from: [{ id: "incarceration", verb: "blocks the bowel lumen causing", type: "causes" }],
      why: "Vomiting, distension, colicky pain, absolute constipation.",
      claims: ["GI-HER-010"],
    },
    {
      id: "strangulation",
      kind: "complication",
      label: "Strangulation: venous then arterial occlusion",
      from: [{ id: "incarceration", verb: "squeezes the blood supply causing", type: "worsens" }],
      why: "Tender, hot, red lump; ischaemia, perforation and sepsis.",
      claims: ["GI-HER-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Indirect inguinal", "Direct inguinal", "Femoral", "Umbilical and paraumbilical", "Incisional", "Epigastric"] },
    { label: "Risks", items: ["Male sex (inguinal)", "Female sex (femoral)", "Heavy lifting", "Chronic cough", "Constipation", "Obesity", "Previous surgery"] },
    { label: "States", items: ["Reducible", "Irreducible", "Obstructed", "Strangulated"] },
    { label: "Management", items: ["Elective mesh repair", "Watchful waiting if minimal symptoms", "Emergency surgery if strangulated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Groin or abdominal lump, worse on straining", node: "lump", presents: ["lump-in-groin", "abdominal-mass"], claims: ["GI-HER-010"] },
      { text: "Dragging discomfort", node: "sac", presents: ["abdominal-pain"] },
      { text: "Vomiting and distension when obstructed", node: "obstruction", presents: ["vomiting", "abdominal-distension"] },
    ],
    signs: [
      { text: "Cough impulse; reducible lump", node: "lump", claims: ["GI-HER-010"] },
      { text: "Tender, irreducible, red, hot lump", node: "strangulation" },
    ],
    labs: [
      { text: "Raised lactate and white cells suggest strangulation", node: "strangulation" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination standing and lying",
        shows: {
          beginner: "The doctor feels the lump and asks you to cough to see if it pushes out.",
          student: "Cough impulse, reducibility, relation to the pubic tubercle; examine the other side and the scrotum.",
        },
        node: "lump",
        claims: ["GI-HER-010"],
      },
    ],
    confirmatory: [
      { test: "Ultrasound", shows: "Confirms an uncertain or occult hernia.", node: "sac" },
    ],
    definitive: [
      { test: "CT when obstruction or complications are suspected", shows: "Bowel within the sac, obstruction, ischaemia.", node: "obstruction", claims: ["GI-HER-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Strangulated or obstructed hernia: resuscitation, analgesia, nil by mouth and emergency surgery", claims: ["GI-HER-010"] },
    ],
    firstLine: [
      { action: "Symptomatic inguinal hernia: elective mesh repair (open or laparoscopic)", claims: ["GI-HER-010"] },
      { action: "Femoral hernia: prompt surgical referral because of strangulation risk", claims: ["GI-HER-010"] },
    ],
    definitive: [
      { action: "Minimally symptomatic inguinal hernia in some men: watchful waiting is an option", claims: ["GI-HER-010"] },
    ],
    escalation: [
      { action: "Bowel resection if non-viable at operation", claims: ["GI-HER-010"] },
    ],
  },
  reasoning: [
    { answer: "The abdominal wall and inguinal canal resist protrusion of contents." },
    { answer: "A weak point plus raised pressure lets a peritoneal sac push through." },
    { answer: "Reducible, then irreducible, obstructed and strangulated." },
    { answer: "Groin lump with cough impulse reducing on lying." },
    { answer: "Lymph node, saphena varix, hydrocele, femoral aneurysm, undescended testis." },
    { answer: "Tenderness, irreducibility, vomiting and systemic upset mean strangulation." },
    { answer: "Elective mesh repair; emergency surgery if strangulated." },
    { answer: "Always examine the hernial orifices in bowel obstruction." },
  ],
  twist: {
    change: "An 80-year-old woman presents with small bowel obstruction and no known hernia. A small tender lump lies below and lateral to the pubic tubercle.",
    consequence: "Strangulated femoral hernia. Femoral hernias are small and easily missed; examine the groins in every obstruction.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an incarcerated hernia becomes strangulated.",
      prompt: "Veins and arteries do not have the same wall.",
      keyPoints: ["Contents trapped at a narrow neck", "Thin-walled veins compressed first", "Oedema increases pressure", "Arterial inflow fails: ischaemia"],
      model: "Contents trapped at a tight neck compress thin-walled veins first. Venous congestion causes oedema, which raises pressure in the sac until arterial inflow is cut off and the bowel becomes ischaemic.",
      rule: "Veins first, then arteries.",
    },
    q2: {
      kind: "recognition",
      stem: "A man has a groin lump above and medial to the pubic tubercle with a cough impulse.",
      prompt: "What is it?",
      keyPoints: ["Inguinal hernia", "Above and medial to pubic tubercle", "Cough impulse", "Reduces lying"],
      model: "Inguinal hernia. Femoral hernias lie below and lateral to the pubic tubercle.",
      answerLabel: "Inguinal hernia",
      rule: "Above and medial: inguinal.",
    },
    q3: {
      kind: "investigation",
      stem: "A patient has groin pain on lifting but no palpable lump.",
      lead: "Best first imaging?",
      options: [
        { text: "Groin ultrasound", why: "Correct. Detects occult hernia." },
        { text: "Colonoscopy", why: "Not for abdominal wall.", errorType: "application" },
        { text: "Chest X-ray", why: "Not relevant.", errorType: "knowledge" },
        { text: "Barium enema", why: "Not relevant.", errorType: "knowledge" },
        { text: "No imaging, reassure", why: "Misses occult hernia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Dynamic ultrasound can show an occult hernia.",
      rule: "Occult hernia: ultrasound.",
    },
    q4: {
      kind: "management",
      stem: "A woman has an irreducible, tender lump below the inguinal ligament with vomiting.",
      lead: "Management?",
      options: [
        { text: "Emergency surgery", why: "Correct." },
        { text: "Routine outpatient referral", why: "Too slow.", errorType: "threshold" },
        { text: "Truss", why: "Not for strangulation.", errorType: "application" },
        { text: "Laxatives", why: "Wrong problem.", errorType: "knowledge" },
        { text: "Forceful reduction and discharge", why: "Can reduce dead bowel.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Strangulated femoral hernia needs urgent operation.",
      rule: "Tender, irreducible: operate.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which hernia carries the highest strangulation risk?",
      lead: "Choose one.",
      options: [
        { text: "Femoral", why: "Correct. Narrow, rigid neck." },
        { text: "Direct inguinal", why: "Wide neck.", errorType: "discrimination" },
        { text: "Umbilical in an infant", why: "Usually closes.", errorType: "discrimination" },
        { text: "Divarication of recti", why: "Not a true hernia.", errorType: "knowledge" },
        { text: "Small sliding hiatus hernia", why: "Mainly reflux.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The femoral canal is narrow and unyielding.",
      rule: "Femoral: refer promptly.",
    },
  },
  levels: {
    "Weak point in the abdominal wall": { beginner: "A weak spot in the belly wall" },
    "Raised abdominal pressure": { beginner: "Pressure inside the belly" },
    "Peritoneal sac with bowel or fat pushes through": { beginner: "Bowel or fat pushes out" },
    "Lump with cough impulse, reducible": { beginner: "A lump that pushes out on coughing" },
    "Trapped at a narrow neck": { beginner: "It gets stuck" },
    "Bowel obstruction": { beginner: "The bowel is blocked" },
    "Strangulation: venous then arterial occlusion": { beginner: "Its blood supply is cut off" },
  },
  enquiry: {
    opening: "Some people live for years with a hernia that never causes trouble. Who should have surgery?",
    questions: [
      {
        question: "Is watchful waiting safe for a painless inguinal hernia?",
        status: "debated",
        answer: {
          beginner: "Some people may wait safely, but many end up needing an operation later.",
          student: "In men with minimal symptoms, watchful waiting has a low emergency risk, but many cross over to surgery because of pain.",
          advanced: "Trials suggest crossover rises with time; preference, age and comorbidity shape the decision.",
        },
        discriminate: "Which features at diagnosis predict crossover or emergency presentation?",
        limits: "Follow-up length and populations differ between studies.",
        claims: ["GI-HER-010"],
      },
    ],
  },
  sources: [S.textbook],
  claims: [
    { id: "GI-HER-010", text: "Definition and types of abdominal wall hernia, inguinal canal and femoral canal anatomy, incarceration and strangulation mechanism, clinical diagnosis, ultrasound and CT, elective mesh repair, watchful waiting and emergency surgery. No NICE guideline covers hernia management; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
