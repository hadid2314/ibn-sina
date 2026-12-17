import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Diverticular disease and diverticulitis. Teaching draft, not clinically reviewed.
 * NICE NG147 read on 2026-12-17.
 */
export const diverticularDisease: TopicPage = {
  slug: "diverticular-disease",
  vignette: {
    text:
      "A 67-year-old man has had constant, severe pain in his left lower abdomen for 2 days. His temperature is 38.1°C. He is tender in the left iliac fossa but the rest of his abdomen is soft. He had a colonoscopy 3 years ago that showed 'pouches' in his sigmoid colon. His CRP is 140 mg/L.",
    question: "Why does left-sided pain in an older adult so often mean diverticulitis, and when does it become an emergency?",
    reveal:
      "Diverticula form where vessels pierce the sigmoid wall under high pressure. One becomes inflamed: acute diverticulitis. With fever and raised inflammatory markers he needs assessment; contrast CT within 24 hours if complicated disease is suspected. Rigidity, a mass, sepsis, fistula symptoms or obstruction suggest complications.",
  },
  summary: {
    beginner:
      "As we age, small pouches can bulge out of the wall of the large bowel. Most cause no problems. Sometimes they cause pain or bleeding, and if one becomes infected and inflamed, that is diverticulitis.",
    student:
      "Diverticulosis is the presence of diverticula (usually sigmoid) without symptoms. Diverticular disease means symptoms such as intermittent left lower quadrant pain, altered bowel habit or occasional large rectal bleeds. Acute diverticulitis is inflammation with constant pain, fever and tenderness. Complications include abscess, perforation with peritonitis, fistula (colovesical, colovaginal), obstruction and bleeding. Systemically well diverticulitis can be managed without antibiotics; unwell or complicated disease needs antibiotics and imaging.",
    advanced:
      "Diverticula are pulsion pseudodiverticula of mucosa and submucosa herniating through the circular muscle at the points where vasa recta penetrate. Segmentation generates high intraluminal pressures in the narrow sigmoid (Laplace). The role of low fibre is supported by older ecological data and is now debated; obesity, smoking, NSAIDs and inactivity are risk factors.",
  },
  normal: {
    beginner: "The large bowel wall has muscle layers that squeeze stool along. Small blood vessels pass through the wall to reach the lining.",
    student:
      "The colon wall has inner circular and outer longitudinal (taenia coli) muscle. Vasa recta pierce the circular muscle between taeniae, leaving weak points. The sigmoid has the narrowest lumen and generates the highest pressures.",
    advanced: "By Laplace's law, wall tension equals pressure times radius, so a narrow segment needs higher pressure to move stool, loading the weak points.",
  },
  keyPoints: [
    "Diverticulosis needs no treatment; healthy diet, no need to avoid seeds or nuts.",
    "Diverticular disease: no antibiotics; avoid NSAIDs and opioids if possible.",
    "Systemically well diverticulitis: consider no antibiotics, paracetamol, safety netting.",
    "Complicated diverticulitis: same-day hospital assessment, IV antibiotics, contrast CT within 24 hours.",
    "Abscess over 3 cm: consider percutaneous drainage or surgery.",
  ],
  mechanism: [
    {
      id: "pressure",
      kind: "trigger",
      label: "High pressure in the narrow sigmoid colon",
      why: {
        beginner: "The bowel squeezes hard to push stool through its narrowest part.",
        student: "Segmental contractions generate high intraluminal pressure, especially with hard stool and age-related weakening of the wall.",
      },
      claims: ["GI-DD-010"],
    },
    {
      id: "pouches",
      kind: "process",
      label: "Diverticula herniate at weak points",
      from: [{ id: "pressure", verb: "pushes mucosa out through", type: "causes" }],
      predict: "If these pouches sit next to the vessels that pierce the wall, what complication could happen besides infection?",
      why: "Mucosa bulges through gaps where vasa recta pierce the muscle (diverticulosis, usually symptomless).",
      claims: ["GI-DD-001", "GI-DD-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Intermittent left lower quadrant pain and altered bowel habit",
      from: [{ id: "pouches", verb: "with spasm causes", type: "causes" }],
      why: "Diverticular disease: pain triggered by eating and relieved by passing stool or flatus; constipation or diarrhoea.",
      claims: ["GI-DD-002"],
    },
    {
      id: "bleed",
      kind: "complication",
      label: "Painless large rectal bleed",
      from: [{ id: "pouches", verb: "stretches and erodes the vasa recta", type: "risk" }],
      why: "The vessel draped over a diverticulum can rupture into the lumen.",
      claims: ["GI-DD-002", "GI-DD-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Obstruction and inflammation of a diverticulum",
      from: [{ id: "pouches", verb: "traps faeces in", type: "causes" }],
      why: "A blocked diverticulum becomes inflamed with micro-perforation into the surrounding fat.",
      claims: ["GI-DD-010"],
    },
    {
      id: "diverticulitis",
      kind: "symptom",
      label: "Constant left lower quadrant pain with fever",
      from: [{ id: "inflammation", verb: "irritates local peritoneum", type: "causes" }],
      why: "Acute diverticulitis: constant, usually severe pain with fever, tenderness or a mass. In some people, including people of Asian origin, pain may be right-sided.",
      claims: ["GI-DD-003"],
    },
    {
      id: "abscess",
      kind: "complication",
      label: "Abscess",
      from: [{ id: "inflammation", verb: "walls off into", type: "risk" }],
      why: "A mass or peri-rectal fullness. Abscesses over 3 cm: consider percutaneous drainage or surgery.",
      claims: ["GI-DD-004", "GI-DD-005"],
    },
    {
      id: "perforation",
      kind: "complication",
      label: "Perforation and peritonitis",
      from: [{ id: "inflammation", verb: "ruptures into the peritoneum", type: "risk" }],
      why: "Rigidity and guarding. Generalised peritonitis: laparoscopic lavage or resection; faecal peritonitis needs resection.",
      claims: ["GI-DD-004", "GI-DD-005"],
    },
    {
      id: "fistula",
      kind: "complication",
      label: "Fistula into bladder or vagina",
      from: [{ id: "inflammation", verb: "erodes into", type: "risk" }],
      why: "Air or faeces in urine, recurrent urine infections, or faeces through the vagina.",
      claims: ["GI-DD-004"],
    },
  ],
  mindMap: [
    { label: "Terms", items: ["Diverticulosis: pouches, no symptoms", "Diverticular disease: symptoms", "Diverticulitis: inflammation"] },
    { label: "Risks", items: ["Age", "Obesity", "Smoking", "Inactivity", "NSAIDs and opioids"] },
    { label: "Complications", items: ["Abscess", "Perforation", "Fistula", "Obstruction", "Bleeding", "Sepsis"] },
    { label: "Tests", items: ["FBC, U&E, CRP", "Contrast CT within 24 hours", "Colonoscopy or CT colonography later"] },
    { label: "Treatment", items: ["Fibre, fluids", "Paracetamol", "No antibiotics if well", "Co-amoxiclav orally if unwell", "IV antibiotics if complicated", "Drainage or surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Left lower quadrant pain", node: "diverticulitis", presents: ["abdominal-pain"], claims: ["GI-DD-002", "GI-DD-003"] },
      { text: "Constipation or diarrhoea", node: "symptoms", presents: ["bowel-habit-change", "constipation-presentation", "diarrhoea"], claims: ["GI-DD-002"] },
      { text: "Occasional large rectal bleed", node: "bleed", presents: ["bleeding-per-rectum"], claims: ["GI-DD-002"] },
      { text: "Colicky pain, vomiting, distension, absolute constipation", node: "inflammation", presents: ["vomiting", "abdominal-distension"], claims: ["GI-DD-004"] },
    ],
    signs: [
      { text: "Fever and left iliac fossa tenderness", node: "diverticulitis", claims: ["GI-DD-003"] },
      { text: "Mass or peri-rectal fullness", node: "abscess", presents: ["abdominal-mass"], claims: ["GI-DD-004"] },
      { text: "Rigidity and guarding", node: "perforation", claims: ["GI-DD-004"] },
    ],
    labs: [
      { text: "Raised CRP and white cell count", node: "inflammation", claims: ["GI-DD-005"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "FBC, urea and electrolytes, CRP",
        shows: {
          beginner: "Blood tests show inflammation and check the kidneys.",
          student: "Offered in hospital for suspected complicated diverticulitis. If inflammatory markers are not raised, think of other diagnoses.",
        },
        node: "inflammation",
        claims: ["GI-DD-005"],
      },
    ],
    confirmatory: [
      { test: "Contrast CT within 24 hours of admission", shows: "Confirms diverticulitis and shows abscess, perforation or fistula; non-contrast CT, MRI or ultrasound if contrast is contraindicated.", node: "abscess", claims: ["GI-DD-005"] },
    ],
    definitive: [
      { test: "Endoscopic or radiological investigation for diverticular disease", shows: "Can usually be arranged from primary care; refer on a cancer pathway if criteria are met, as symptoms overlap with cancer.", node: "pouches", claims: ["GI-DD-002"] },
    ],
  },
  management: {
    immediate: [
      { action: "Uncontrolled pain with features of complications (mass, rigidity, sepsis, fistula, obstruction): same-day hospital assessment", claims: ["GI-DD-004"] },
      { action: "Suspected complicated diverticulitis: IV antibiotics (for example co-amoxiclav), review within 48 hours or after scan", claims: ["GI-DD-005"] },
    ],
    firstLine: [
      { action: "Systemically well diverticulitis: consider no antibiotics, offer paracetamol, advise to re-present if worse", claims: ["GI-DD-003"] },
      { action: "Systemically unwell, immunosuppressed or significant comorbidity: antibiotics; oral co-amoxiclav for 5 days if not needing referral", claims: ["GI-DD-003"] },
      { action: "Diverticular disease: no antibiotics; avoid NSAIDs and opioids if possible; fibre, bulk-forming laxatives, paracetamol, antispasmodic for cramps", claims: ["GI-DD-002"] },
    ],
    definitive: [
      { action: "Abscess over 3 cm: percutaneous drainage if feasible or surgery; under 3 cm switch to oral antibiotics where possible", claims: ["GI-DD-005"] },
      { action: "Perforation with generalised peritonitis: laparoscopic lavage or resection after discussion; faecal peritonitis needs resection", claims: ["GI-DD-005"] },
    ],
    escalation: [
      { action: "Sepsis: manage in line with suspected sepsis guidance", claims: ["GI-DD-005"] },
      { action: "Persistent or unresponsive symptoms: think of other causes, including cancer", claims: ["GI-DD-002"] },
    ],
  },
  reasoning: [
    { answer: "Vessels pierce the colonic muscle at weak points; the narrow sigmoid generates the highest pressure." },
    { answer: "High pressure pushes mucosa out to form diverticula; a blocked diverticulum becomes inflamed." },
    { answer: "Spasm gives intermittent pain; inflammation gives constant pain and fever; eroded vessels give painless bleeds." },
    { answer: "Older adult, constant left lower quadrant pain, fever, tenderness, raised CRP, known diverticula." },
    { answer: "Colorectal cancer, colitis, IBS, ovarian or urinary causes, appendicitis if right-sided." },
    { answer: "Mass, rigidity, sepsis, fistula symptoms or obstruction mean complicated disease and same-day assessment." },
    { answer: "Well: no antibiotics and paracetamol. Unwell: oral co-amoxiclav. Complicated: IV antibiotics, CT, drainage or surgery." },
    { answer: "Do not give antibiotics for uncomplicated diverticular disease; avoid NSAIDs and opioids; exclude cancer later." },
  ],
  twist: {
    change: "Same man, but now he notices bubbles in his urine and has had three urine infections in 2 months.",
    consequence: "Pneumaturia with recurrent infection suggests a colovesical fistula from diverticulitis. NICE lists fistula among the complicated features needing hospital assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why diverticula form mostly in the sigmoid colon.",
      prompt: "Use pressure and radius.",
      keyPoints: ["The sigmoid is the narrowest segment", "Segmentation generates high pressure there", "Weak points where vasa recta pierce the muscle", "Mucosa herniates through them"],
      model: "The sigmoid has the narrowest lumen, so it must generate high pressure to move stool. Under that pressure, mucosa herniates through the weak points where vessels pierce the circular muscle, forming diverticula.",
      rule: "Narrow tube, high pressure, weak points.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman has known diverticula and 2 days of constant left lower quadrant pain. She is systemically well, eating and drinking, with mild tenderness only.",
      prompt: "How should she be managed?",
      keyPoints: ["Uncomplicated acute diverticulitis", "Systemically well", "Consider no antibiotic prescribing strategy", "Paracetamol and safety netting"],
      model: "Probable uncomplicated acute diverticulitis in a systemically well person. NICE suggests considering no antibiotics, offering paracetamol and advising her to come back if symptoms persist or worsen.",
      answerLabel: "Uncomplicated diverticulitis: no antibiotics, analgesia, safety net",
      rule: "Well diverticulitis may not need antibiotics.",
    },
    q3: {
      kind: "investigation",
      stem: "A man admitted with suspected complicated diverticulitis has a CRP of 180 mg/L.",
      lead: "Which imaging should be offered?",
      options: [
        { text: "Contrast CT within 24 hours of admission", why: "Correct. NG147 1.3.5." },
        { text: "Urgent colonoscopy", why: "Risk of perforation in acute inflammation; not the diagnostic test.", errorType: "sequencing" },
        { text: "Barium enema", why: "Not recommended acutely.", errorType: "knowledge" },
        { text: "Plain abdominal X-ray only", why: "Does not show abscess or inflammation well.", errorType: "knowledge" },
        { text: "No imaging needed", why: "Raised markers with suspected complications need imaging.", errorType: "application" },
      ],
      correct: 0,
      explanation: "If contrast CT is contraindicated, use non-contrast CT, MRI or ultrasound.",
      rule: "Complicated diverticulitis: CT within 24 hours.",
    },
    q4: {
      kind: "management",
      stem: "A woman has intermittent left lower quadrant pain and bloating; colonoscopy showed diverticula and no other cause. She has no fever.",
      lead: "Which is NOT recommended?",
      options: [
        { text: "A course of antibiotics", why: "Correct. NG147 1.2.4: do not offer antibiotics for diverticular disease." },
        { text: "High-fibre diet maintained for life", why: "Recommended if tolerated.", errorType: "knowledge" },
        { text: "Bulk-forming laxatives if fibre not tolerated", why: "Recommended.", errorType: "knowledge" },
        { text: "Paracetamol as needed", why: "Recommended.", errorType: "knowledge" },
        { text: "Antispasmodic for cramping", why: "Can be considered.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Diverticular disease is not an infection.",
      rule: "Symptoms without inflammation: no antibiotics.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with diverticulitis has a 5 cm pericolic abscess on CT.",
      lead: "What should be considered?",
      options: [
        { text: "Percutaneous drainage if anatomically feasible, or surgery", why: "Correct. NG147 1.3.22: abscess over 3 cm." },
        { text: "Oral antibiotics at home", why: "For abscesses under 3 cm, after IV treatment.", errorType: "threshold" },
        { text: "No antibiotics", why: "An abscess needs antibiotics.", errorType: "application" },
        { text: "Colonoscopy now", why: "Not acute management.", errorType: "sequencing" },
        { text: "Laparoscopic lavage", why: "For perforation with generalised peritonitis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Send pus for culture to tailor antibiotics; re-image if no improvement.",
      rule: "Over 3 cm: drain.",
    },
  },
  levels: {
    "High pressure in the narrow sigmoid colon": { beginner: "High pressure in the narrow part of the bowel" },
    "Diverticula herniate at weak points": { beginner: "Little pouches bulge out" },
    "Intermittent left lower quadrant pain and altered bowel habit": { beginner: "On-off pain low on the left and toilet changes" },
    "Painless large rectal bleed": { beginner: "Sudden painless bleeding from the bottom" },
    "Obstruction and inflammation of a diverticulum": { beginner: "A pouch gets blocked and inflamed" },
    "Constant left lower quadrant pain with fever": { beginner: "Constant pain low on the left with a temperature" },
    Abscess: { beginner: "A pocket of pus" },
    "Perforation and peritonitis": { beginner: "A hole and infection inside the tummy" },
    "Fistula into bladder or vagina": { beginner: "A tunnel into the bladder or vagina" },
  },
  enquiry: {
    opening: "For decades every patient with diverticulitis got antibiotics. Trials changed that. Other old beliefs are being tested too.",
    questions: [
      {
        question: "Does a low-fibre diet cause diverticula?",
        status: "debated",
        answer: {
          beginner: "Scientists used to think so. Newer studies give mixed answers.",
          student: "The idea came from comparing countries with different diets. Some cohort studies link high fibre to fewer complications, while others find no link with diverticula forming.",
          advanced: "Colonoscopy-based cross-sectional studies have even linked higher fibre and more frequent stools to more diverticula; confounding and reverse causation make this hard to settle.",
        },
        discriminate: "Would people randomly assigned a high-fibre diet develop fewer new diverticula over years?",
        limits: "Diverticula take decades to form, so long randomised trials are hard to run.",
        claims: ["GI-DD-001"],
      },
      {
        question: "Why can uncomplicated diverticulitis settle without antibiotics?",
        status: "emerging",
        answer: "Trials suggest that in well people the inflammation is often contained and resolves on its own; NICE reflects this with a no antibiotic strategy for systemically well people.",
        claims: ["GI-DD-003"],
      },
    ],
  },
  sources: [S.ng147, S.textbook],
  claims: [
    { id: "GI-DD-001", text: "Diverticulosis is asymptomatic and needs no specific treatment; healthy balanced diet; no need to avoid seeds, nuts, popcorn or fruit skins; exercise, weight loss and stopping smoking reduce risk of diverticulitis.", source: "nice-ng147", locator: "Recommendations 1.1.1, 1.1.2, 1.1.5", review: "unreviewed" },
    { id: "GI-DD-002", text: "Suspect diverticular disease with intermittent left lower quadrant pain with constipation, diarrhoea or occasional large rectal bleeds; no antibiotics; avoid NSAIDs and opioids; fibre, bulk-forming laxatives, paracetamol, antispasmodic; refer on cancer pathway if criteria met; think of alternative causes.", source: "nice-ng147", locator: "Recommendations 1.2.1 to 1.2.5, 1.2.8 to 1.2.11", review: "unreviewed" },
    { id: "GI-DD-003", text: "Suspect acute diverticulitis with constant, usually severe left lower quadrant pain with fever, bowel change and bleeding, or tenderness or mass; right-sided in a minority and in people of Asian origin; if systemically well consider no antibiotics and offer paracetamol; antibiotics if unwell, immunosuppressed or comorbid; oral co-amoxiclav 500/125 mg three times daily for 5 days.", source: "nice-ng147", locator: "Recommendations 1.3.1, 1.3.7 to 1.3.9, table 2", review: "unreviewed" },
    { id: "GI-DD-004", text: "Complicated diverticulitis (uncontrolled pain plus mass or peri-rectal fullness, rigidity, sepsis features, faecaluria or pneumaturia, or obstruction): refer for same-day hospital assessment.", source: "nice-ng147", locator: "Recommendation 1.3.2 and table 1", review: "unreviewed" },
    { id: "GI-DD-005", text: "Hospital: FBC, U&E, CRP; contrast CT within 24 hours if markers raised; IV antibiotics reviewed within 48 hours; abscess over 3 cm drainage or surgery, under 3 cm oral antibiotics; perforation with generalised peritonitis lavage or resection, resection for faecal peritonitis; sepsis guidance.", source: "nice-ng147", locator: "Recommendations 1.3.4 to 1.3.6, 1.3.10, 1.3.11, 1.3.15, 1.3.22, 1.3.24, 1.3.26", review: "unreviewed" },
    { id: "GI-DD-010", text: "Mechanism: pulsion pseudodiverticula at vasa recta entry points, high sigmoid pressure (Laplace), vessel erosion causing bleeding, obstruction and micro-perforation causing diverticulitis.", source: "physiology-text", review: "unreviewed" },
  ],
};
