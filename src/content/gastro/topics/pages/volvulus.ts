import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Volvulus. Teaching draft, not clinically reviewed.
 * No NICE guideline covers volvulus; all clinical content is textbook teaching awaiting verification.
 */
export const volvulus: TopicPage = {
  slug: "volvulus",
  vignette: {
    text:
      "An 82-year-old man in a nursing home, with Parkinson disease and long-standing constipation, has a hugely swollen abdomen that came on over 2 days. He has not passed wind and is uncomfortable but not peritonitic. The abdominal X-ray shows a single enormous loop of bowel rising out of the pelvis towards the right upper quadrant.",
    question: "How does a loop of bowel twist on itself, and why is that more dangerous than a simple blockage?",
    reveal:
      "Sigmoid volvulus. A long, redundant sigmoid colon on a narrow mesentery twists around its own base, closing both ends of the loop and kinking its blood vessels. A closed loop cannot decompress, so pressure and ischaemia rise quickly. Without peritonitis, endoscopic decompression with a flatus tube is usually tried first; surgery is needed for ischaemia, perforation or recurrence.",
  },
  summary: {
    beginner:
      "Volvulus is when a loop of bowel twists around itself, blocking it and its blood supply. It usually affects the lower large bowel in older people with long-term constipation. It is an emergency.",
    student:
      "Volvulus is torsion of a bowel segment around its mesentery, causing closed-loop obstruction and risk of ischaemia. Sigmoid volvulus is commonest (older, institutionalised, chronic constipation, neurological disease, antipsychotic or anticholinergic drugs); caecal volvulus affects younger adults with a mobile caecum; midgut volvulus with malrotation affects infants (bilious vomiting). Abdominal X-ray may show a 'coffee bean' sign; CT confirms the whirl of the mesentery. Uncomplicated sigmoid volvulus is decompressed endoscopically; caecal volvulus and any ischaemia or perforation need surgery.",
    advanced:
      "A long loop on a narrow mesenteric base acts like a pivot; both ends are occluded, so the loop fills with gas from bacterial fermentation and cannot vent. Recurrence after endoscopic decompression is common, so elective sigmoid resection is often considered in fit patients.",
  },
  normal: {
    beginner: "The bowel is held in place by a fan of tissue carrying its blood vessels.",
    student:
      "The sigmoid colon is mobile on its mesocolon; the caecum is usually fixed retroperitoneally. The midgut rotates and fixes during fetal development.",
    advanced: "A wide mesenteric base resists torsion; a long loop with approximated limbs on a narrow base favours it.",
  },
  keyPoints: [
    "Sigmoid volvulus: older, constipated, neurological disease, institutional care.",
    "Massive distension, absolute constipation, late vomiting.",
    "X-ray: large inverted U loop; CT confirms the mesenteric whirl.",
    "Uncomplicated sigmoid: endoscopic decompression. Ischaemia or perforation: surgery.",
    "Bilious vomiting in an infant: think midgut volvulus, an emergency.",
  ],
  mechanism: [
    {
      id: "anatomy",
      kind: "trigger",
      label: "Long, redundant loop on a narrow mesentery",
      why: {
        beginner: "A long floppy loop of bowel with a narrow base can twist easily.",
        student: "Chronic constipation and laxative use elongate the sigmoid; a mobile caecum or malrotation predisposes at other sites.",
      },
      claims: ["GI-VOL-010"],
    },
    {
      id: "twist",
      kind: "process",
      label: "Loop twists around its mesenteric axis",
      from: [{ id: "anatomy", verb: "allows torsion of", type: "causes" }],
      predict: "If both ends of the loop are closed, what happens to gas made inside it?",
      why: "Both ends are occluded: a closed loop.",
      claims: ["GI-VOL-010"],
    },
    {
      id: "closedloop",
      kind: "process",
      label: "Closed-loop obstruction fills with gas",
      from: [{ id: "twist", verb: "traps gas and fluid in", type: "causes" }],
      why: "Bacterial fermentation inflates the loop, which cannot decompress.",
      claims: ["GI-VOL-010"],
    },
    {
      id: "distension",
      kind: "symptom",
      label: "Massive distension, absolute constipation",
      from: [{ id: "closedloop", verb: "swells the abdomen and blocks", type: "causes" }],
      why: "Distension can be dramatic; vomiting is often late in sigmoid volvulus.",
      claims: ["GI-VOL-010"],
    },
    {
      id: "ischaemia",
      kind: "complication",
      label: "Ischaemia, gangrene, perforation",
      from: [
        { id: "twist", verb: "kinks the mesenteric vessels", type: "causes" },
        { id: "closedloop", verb: "raises wall tension", type: "worsens" },
      ],
      why: "Constant pain, peritonism, fever, raised lactate: emergency surgery.",
      claims: ["GI-VOL-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Sigmoid (commonest)", "Caecal", "Midgut (infants, malrotation)", "Gastric (rare)"] },
    { label: "Risks", items: ["Chronic constipation", "Older age", "Neurological disease", "Psychiatric medicines", "Institutional care"] },
    { label: "Tests", items: ["Abdominal X-ray", "CT with mesenteric whirl", "Lactate"] },
    { label: "Treatment", items: ["Resuscitate", "Flexible sigmoidoscopy and flatus tube", "Surgery if ischaemic or caecal", "Consider elective resection"] },
  ],
  presentation: {
    symptoms: [
      { text: "Rapidly increasing abdominal swelling", node: "distension", presents: ["abdominal-distension"] },
      { text: "No flatus or stool", node: "distension", presents: ["constipation-presentation"] },
      { text: "Colicky then constant pain", node: "ischaemia", presents: ["abdominal-pain"] },
      { text: "Bilious vomiting in an infant (midgut)", node: "twist", presents: ["vomiting"] },
    ],
    signs: [
      { text: "Tympanic, grossly distended abdomen", node: "closedloop" },
      { text: "Peritonism, tachycardia if ischaemic", node: "ischaemia" },
    ],
    labs: [
      { text: "Raised lactate suggests ischaemia", node: "ischaemia" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Abdominal X-ray",
        shows: {
          beginner: "An X-ray shows one huge swollen loop of bowel.",
          student: "A large inverted U (coffee bean) loop from the pelvis in sigmoid volvulus.",
        },
        node: "closedloop",
        claims: ["GI-VOL-010"],
      },
    ],
    confirmatory: [
      { test: "CT abdomen", shows: "Whirl sign of twisted mesentery; signs of ischaemia or perforation.", node: "twist", claims: ["GI-VOL-010"] },
    ],
    definitive: [
      { test: "Flexible sigmoidoscopy", shows: "Confirms, decompresses and assesses mucosal viability.", node: "ischaemia", claims: ["GI-VOL-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Resuscitate: IV fluids, electrolytes, analgesia, NG tube if vomiting", claims: ["GI-VOL-010"] },
    ],
    firstLine: [
      { action: "Uncomplicated sigmoid volvulus: endoscopic decompression with a flatus tube", claims: ["GI-VOL-010"] },
    ],
    definitive: [
      { action: "Surgery for ischaemia, perforation, failed decompression or caecal volvulus", claims: ["GI-VOL-010"] },
      { action: "Consider elective sigmoid resection after decompression in fit patients because recurrence is common", claims: ["GI-VOL-010"] },
    ],
    escalation: [
      { action: "Infant with bilious vomiting: emergency paediatric surgical assessment for malrotation with volvulus", claims: ["GI-VOL-010"] },
    ],
  },
  reasoning: [
    { answer: "Bowel loops are held by a mesentery carrying their blood vessels." },
    { answer: "A long loop on a narrow base twists, closing both ends and kinking its vessels." },
    { answer: "A gas-filled closed loop causes massive distension; vessel kinking causes ischaemia." },
    { answer: "Older constipated person, huge distension, characteristic X-ray loop." },
    { answer: "Pseudo-obstruction, malignant large bowel obstruction, faecal impaction, toxic megacolon." },
    { answer: "Constant pain, peritonism or raised lactate means ischaemia: surgery." },
    { answer: "Resuscitate, decompress endoscopically if viable, operate if not or if caecal." },
    { answer: "Plan for recurrence; never ignore bilious vomiting in a baby." },
  ],
  twist: {
    change: "A 3-week-old baby starts vomiting bright green fluid and becomes drowsy.",
    consequence: "Bilious vomiting in an infant suggests malrotation with midgut volvulus until proven otherwise: emergency paediatric surgical referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why volvulus becomes ischaemic faster than a simple obstruction.",
      prompt: "Think about the vessels and the closed loop.",
      keyPoints: ["The twist kinks mesenteric vessels directly", "Both ends are closed", "Gas cannot escape, so pressure rises", "Raised wall tension compromises perfusion further"],
      model: "The twist kinks the mesenteric vessels directly, and because both ends of the loop are closed, gas cannot escape and wall tension rises. Both effects reduce blood flow, so ischaemia comes faster than in a simple open-ended obstruction.",
      rule: "Twisted vessels plus closed loop: fast ischaemia.",
    },
    q2: {
      kind: "recognition",
      stem: "An 85-year-old care home resident on antipsychotics has massive distension and an X-ray showing a huge inverted U-shaped loop.",
      prompt: "What is it and what is first-line treatment if there is no peritonism?",
      keyPoints: ["Sigmoid volvulus", "Typical risk profile", "Endoscopic decompression with flatus tube", "Surgery if ischaemic"],
      model: "Sigmoid volvulus. If there are no signs of ischaemia or perforation, first-line treatment is endoscopic decompression with a flatus tube after resuscitation.",
      answerLabel: "Sigmoid volvulus: endoscopic decompression",
      rule: "Coffee bean, no peritonism: scope and tube.",
    },
    q3: {
      kind: "investigation",
      stem: "Which imaging sign supports volvulus on CT?",
      lead: "Choose one.",
      options: [
        { text: "Whirl sign of twisted mesentery", why: "Correct." },
        { text: "Free fluid only", why: "Non-specific.", errorType: "reading" },
        { text: "Gallstones", why: "Unrelated.", errorType: "knowledge" },
        { text: "Thickened appendix", why: "Appendicitis.", errorType: "discrimination" },
        { text: "Pneumatosis without dilatation", why: "Ischaemia from another cause.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The whirl is the mesentery twisted around its axis.",
      rule: "Look for the whirl.",
    },
    q4: {
      kind: "management",
      stem: "A man with sigmoid volvulus has peritonism, fever and lactate 5 mmol/L.",
      lead: "What is needed?",
      options: [
        { text: "Emergency surgery", why: "Correct. Signs of ischaemia or perforation." },
        { text: "Flatus tube and observe", why: "Not with ischaemia.", errorType: "threshold" },
        { text: "Laxatives", why: "Harmful.", errorType: "mechanism" },
        { text: "Barium enema", why: "Dangerous.", errorType: "knowledge" },
        { text: "Discharge with review", why: "Life-threatening.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Gangrenous bowel must be resected.",
      rule: "Ischaemic loop: operate.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 35-year-old woman has acute distension with a dilated loop in the left upper quadrant arising from the right iliac fossa.",
      lead: "Which type of volvulus is most likely?",
      options: [
        { text: "Caecal volvulus", why: "Correct. Younger, mobile caecum; usually needs surgery." },
        { text: "Sigmoid volvulus", why: "Typically older and arises from the pelvis.", errorType: "discrimination" },
        { text: "Midgut volvulus", why: "Typically infants.", errorType: "discrimination" },
        { text: "Gastric volvulus", why: "Rare, upper abdominal, with retching.", errorType: "discrimination" },
        { text: "Toxic megacolon", why: "Requires colitis and toxicity.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Caecal volvulus is usually managed surgically rather than endoscopically (textbook point).",
      rule: "Young, right-sided origin: caecal.",
    },
  },
  levels: {
    "Long, redundant loop on a narrow mesentery": { beginner: "A long floppy loop of bowel" },
    "Loop twists around its mesenteric axis": { beginner: "The loop twists" },
    "Closed-loop obstruction fills with gas": { beginner: "The trapped loop fills with gas" },
    "Massive distension, absolute constipation": { beginner: "A hugely swollen tummy, nothing passing" },
    "Ischaemia, gangrene, perforation": { beginner: "The bowel dies and can burst" },
  },
  enquiry: {
    opening: "Sigmoid volvulus is common in some parts of the world and rare in others. Diet, altitude and anatomy have all been proposed.",
    questions: [
      {
        question: "Why does sigmoid volvulus cluster in certain regions?",
        status: "debated",
        answer: {
          beginner: "Scientists think diet and body shape may explain it, but they are not sure.",
          student: "High-fibre diets producing bulky stools, a long sigmoid (dolichosigmoid) and high altitude have all been suggested.",
          advanced: "Evidence is mostly from case series; anatomical studies suggest a long, narrow-based sigmoid mesocolon is common in high-incidence populations.",
        },
        discriminate: "Would people who migrate from a high-incidence region keep their risk or take on the new region's risk?",
        limits: "Volvulus is uncommon, so large studies are rare.",
      },
    ],
  },
  sources: [S.textbook],
  claims: [
    { id: "GI-VOL-010", text: "All volvulus content (anatomy, closed-loop mechanism, sigmoid, caecal and midgut types, imaging signs, endoscopic decompression, surgical indications, elective resection) is textbook teaching; no NICE guideline covers volvulus. Verification against a named textbook or ASCRS/WSES guidance pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
