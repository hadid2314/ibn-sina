import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Gastrointestinal perforation. Teaching draft, not clinically reviewed.
 * NICE CG184 (peptic ulcer, 1.7.1 to 1.7.2) and NG147 (diverticular perforation, 1.3.26) read 2026-12-16/17.
 * No NICE guideline covers perforation as a whole; general mechanism and management are textbook teaching (check pending).
 */
export const giPerforation: TopicPage = {
  slug: "gi-perforation",
  vignette: {
    text:
      "A 58-year-old man who takes ibuprofen most days for back pain has sudden, severe upper abdominal pain that began while he was watching television. Within an hour the pain is everywhere. He lies completely still with his knees drawn up, his abdomen is rigid like a board, and he is tachycardic. An erect chest X-ray shows a thin crescent of gas under the right hemidiaphragm.",
    question: "Why does a hole in the stomach make the whole abdomen rigid within an hour?",
    reveal:
      "A perforated peptic ulcer. Acid and gastric contents pour into the peritoneal cavity and cause a chemical peritonitis, then a bacterial one. The inflamed peritoneum makes the abdominal wall muscles contract reflexly (guarding and rigidity), and any movement hurts. Gas escaping from the gut rises under the diaphragm. Resuscitate, give antibiotics and arrange emergency surgery.",
  },
  summary: {
    beginner:
      "A perforation is a hole right through the wall of the gut. Gut contents leak into the belly and inflame its lining. It causes sudden severe pain and needs emergency treatment, usually an operation.",
    student:
      "Perforation is full-thickness loss of the gut wall with leakage into the peritoneal cavity (or retroperitoneum). Causes: peptic ulcer (NSAIDs, Helicobacter pylori), diverticulitis, appendicitis, obstruction with a closed loop or caecal distension, toxic megacolon, malignancy, ischaemia, trauma and endoscopy. Presents with sudden pain, generalised peritonitis and sepsis. Erect chest X-ray may show free gas; CT is more sensitive and finds the site. Management: resuscitation, nil by mouth, analgesia, IV antibiotics, sepsis care and emergency surgical repair or resection; selected contained perforations are managed without surgery.",
    advanced:
      "Gastroduodenal perforation causes an initial chemical peritonitis with relatively few organisms; colonic perforation causes early faecal, polymicrobial peritonitis with worse outcomes. Older or immunosuppressed patients and those on steroids may show little rigidity.",
  },
  normal: {
    beginner: "The gut wall has several layers that keep its contents, acid and bacteria inside.",
    student:
      "The gut wall has mucosa, submucosa, muscularis propria and serosa. The peritoneal cavity is normally sterile, with a small amount of lubricating fluid.",
    advanced: "Mucosal defences (mucus, bicarbonate, prostaglandins, blood flow) protect against acid; the serosa and omentum can wall off a small leak.",
  },
  keyPoints: [
    "Sudden severe pain becoming generalised, lying still, rigid abdomen: think perforation.",
    "Free gas under the diaphragm on erect chest X-ray; CT is more sensitive.",
    "Resuscitate, antibiotics, emergency surgical review.",
    "Common causes: peptic ulcer, diverticulitis, appendicitis, obstruction.",
    "Older or immunosuppressed people may have few signs.",
  ],
  mechanism: [
    {
      id: "wall",
      kind: "trigger",
      label: "Gut wall breaks down",
      why: {
        beginner: "Ulcers, inflammation, stretching or poor blood supply wear a hole through the wall.",
        student: "Peptic ulceration (NSAIDs, H pylori), diverticulitis, appendicitis, distension, ischaemia, malignancy or trauma.",
      },
      claims: ["GI-GIP-002", "GI-GIP-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Gut contents and gas leak into the peritoneum",
      from: [{ id: "wall", verb: "lets out", type: "causes" }],
      predict: "Where will the gas go when the patient sits upright?",
      why: "Acid, bile, food and bacteria enter the sterile peritoneal cavity; gas rises.",
      claims: ["GI-GIP-010"],
    },
    {
      id: "freegas",
      kind: "lab",
      label: "Free gas under the diaphragm",
      from: [{ id: "leak", verb: "is seen on imaging as", type: "reveals" }],
      why: "An erect chest X-ray can miss small amounts; CT is more sensitive.",
      claims: ["GI-GIP-010"],
    },
    {
      id: "peritonitis",
      kind: "process",
      label: "Chemical then bacterial peritonitis",
      from: [{ id: "leak", verb: "inflames the lining, causing", type: "causes" }],
      why: "Upper GI leaks start as chemical inflammation; colonic leaks are faecal and infected from the start.",
      claims: ["GI-GIP-010"],
    },
    {
      id: "rigidity",
      kind: "sign",
      label: "Rigidity, guarding, lying still",
      from: [{ id: "peritonitis", verb: "triggers reflex muscle spasm and pain on movement as", type: "causes" }],
      why: "Inflamed parietal peritoneum is sensitive to stretch and movement.",
      claims: ["GI-GIP-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis and fluid shift",
      from: [{ id: "peritonitis", verb: "drives", type: "worsens" }],
      why: "Inflamed peritoneum leaks fluid and absorbs bacterial products: hypotension, tachycardia, organ dysfunction.",
      claims: ["GI-GIP-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Peptic ulcer", "Diverticulitis", "Appendicitis", "Obstruction", "Toxic megacolon", "Ischaemia", "Cancer", "Iatrogenic"] },
    { label: "Features", items: ["Sudden pain", "Generalised peritonitis", "Rigidity", "Tachycardia", "Shoulder-tip pain"] },
    { label: "Tests", items: ["Erect chest X-ray", "CT abdomen and pelvis", "Lactate", "FBC, CRP, U&E, amylase"] },
    { label: "Management", items: ["Resuscitation", "Antibiotics", "Emergency surgery", "Selected non-operative care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe abdominal pain becoming generalised", node: "peritonitis", presents: ["abdominal-pain"], claims: ["GI-GIP-010"] },
      { text: "Nausea and vomiting", node: "peritonitis", presents: ["vomiting", "nausea"] },
      { text: "Shoulder-tip pain from diaphragmatic irritation", node: "leak" },
    ],
    signs: [
      { text: "Board-like rigidity, guarding, lying still", node: "rigidity", claims: ["GI-GIP-010"] },
      { text: "Tachycardia, hypotension, fever", node: "sepsis" },
    ],
    labs: [
      { text: "Raised white cells and CRP, raised lactate in sepsis", node: "sepsis" },
      { text: "Free gas on erect chest X-ray or CT", node: "freegas", claims: ["GI-GIP-010"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Erect chest X-ray",
        shows: {
          beginner: "A crescent of air under the diaphragm means gas has escaped from the gut.",
          student: "Free subdiaphragmatic gas; a negative film does not exclude perforation.",
        },
        node: "freegas",
        claims: ["GI-GIP-010"],
      },
      { test: "FBC, CRP, U&E, amylase or lipase, lactate, group and save", shows: "Sepsis, kidney function, and helps exclude pancreatitis.", node: "sepsis" },
    ],
    confirmatory: [
      { test: "CT abdomen and pelvis with contrast", shows: "Small volumes of free gas and fluid, and the likely site.", node: "leak", claims: ["GI-GIP-010"] },
    ],
    definitive: [
      { test: "Findings at operation", shows: "Confirms the site and cause.", node: "wall" },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment, IV access, fluids, analgesia, nil by mouth, catheter, sepsis care", claims: ["GI-GIP-010"] },
      { action: "Broad-spectrum IV antibiotics and urgent senior surgical review", claims: ["GI-GIP-010"] },
    ],
    firstLine: [
      { action: "Perforated peptic ulcer: emergency surgical repair (for example omental patch)", claims: ["GI-GIP-010"] },
      { action: "Diverticular perforation with generalised peritonitis: laparoscopic lavage or resection after discussion; resection if faecal peritonitis", claims: ["GI-GIP-001"] },
    ],
    definitive: [
      { action: "After an ulcer: stop NSAIDs where possible, acid suppression, test for and eradicate H pylori", claims: ["GI-GIP-002"] },
    ],
    escalation: [
      { action: "Critical care for septic shock or organ failure", claims: ["GI-GIP-010"] },
      { action: "Selected small contained leaks: non-operative care with close surgical review", claims: ["GI-GIP-010"] },
    ],
  },
  reasoning: [
    { answer: "The gut wall keeps acid, contents and bacteria out of a sterile peritoneum." },
    { answer: "A full-thickness hole lets contents and gas leak out." },
    { answer: "Chemical, then bacterial peritonitis; fluid shift and sepsis." },
    { answer: "Sudden severe pain becoming generalised, rigid abdomen, NSAID or ulcer history." },
    { answer: "Pancreatitis, ruptured aneurysm, myocardial infarction, ischaemia, cholecystitis." },
    { answer: "Hypotension, rising lactate, older age and delay worsen outcome." },
    { answer: "Resuscitate, antibiotics, emergency surgery; treat the cause afterwards." },
    { answer: "A normal erect chest X-ray does not exclude perforation; steroids can mask signs." },
  ],
  twist: {
    change: "An 80-year-old on long-term prednisolone has vague abdominal pain, mild tenderness and is confused, with no rigidity.",
    consequence: "Steroids and age blunt peritonism. Get a CT early rather than waiting for classic signs.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a perforated duodenal ulcer causes a rigid abdomen and free gas.",
      prompt: "Follow what leaves the gut.",
      keyPoints: ["Hole through the wall", "Acid and contents enter peritoneum", "Peritonitis causes reflex muscle spasm", "Gas rises under the diaphragm"],
      model: "The ulcer erodes through the wall. Acid and contents spill into the peritoneum, causing chemical then bacterial peritonitis; inflamed parietal peritoneum triggers reflex spasm of the abdominal wall (rigidity). Escaped gas rises to sit under the diaphragm.",
      rule: "Leak, inflame, spasm; gas rises.",
    },
    q2: {
      kind: "recognition",
      stem: "A man on daily ibuprofen has sudden severe epigastric pain, lies still and has a rigid abdomen.",
      prompt: "What is the likely diagnosis and first test?",
      keyPoints: ["Perforated peptic ulcer", "Erect chest X-ray or CT", "Resuscitate", "Urgent surgical review"],
      model: "Perforated peptic ulcer. Resuscitate and get an erect chest X-ray (or CT) while calling the surgical team.",
      answerLabel: "Perforated peptic ulcer",
      rule: "NSAID plus sudden pain plus rigidity: perforation.",
    },
    q3: {
      kind: "investigation",
      stem: "Suspected perforation, but the erect chest X-ray shows no free gas.",
      lead: "What next?",
      options: [
        { text: "CT abdomen and pelvis", why: "Correct. More sensitive for small volumes of free gas." },
        { text: "Discharge with analgesia", why: "A negative X-ray does not exclude perforation.", errorType: "reading" },
        { text: "Repeat X-ray in 1 week", why: "Too slow.", errorType: "threshold" },
        { text: "Barium swallow", why: "Barium in the peritoneum is harmful.", errorType: "knowledge" },
        { text: "Colonoscopy", why: "Insufflation could worsen a perforation.", errorType: "application" },
      ],
      correct: 0,
      explanation: "CT finds small amounts of gas and the site of the leak.",
      rule: "Negative film, high suspicion: CT.",
    },
    q4: {
      kind: "management",
      stem: "Diverticular perforation with generalised faecal peritonitis.",
      lead: "Which operation?",
      options: [
        { text: "Resection", why: "Correct. NG147 1.3.26: resection if faecal peritonitis." },
        { text: "Laparoscopic lavage alone", why: "Not for faecal peritonitis.", errorType: "discrimination" },
        { text: "Oral antibiotics at home", why: "Far too little.", errorType: "threshold" },
        { text: "Colonoscopy", why: "Not a treatment for this.", errorType: "application" },
        { text: "Bowel preparation", why: "Not relevant.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Faecal contamination needs the perforated segment removed.",
      rule: "Faecal peritonitis: resect.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature most suggests perforation over uncomplicated biliary colic?",
      lead: "Choose one.",
      options: [
        { text: "Rigid abdomen and pain on any movement", why: "Correct. Generalised peritonitis." },
        { text: "Pain after a fatty meal", why: "Typical of biliary colic.", errorType: "discrimination" },
        { text: "Pain lasting 2 hours then settling", why: "Typical of colic.", errorType: "discrimination" },
        { text: "Restlessness during pain", why: "Colic makes people move about.", errorType: "discrimination" },
        { text: "Normal observations", why: "Against perforation.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Peritonitis keeps people still; colic makes them restless.",
      rule: "Still and rigid: peritonitis.",
    },
  },
  levels: {
    "Gut wall breaks down": { beginner: "A hole wears through the gut" },
    "Gut contents and gas leak into the peritoneum": { beginner: "Gut contents leak into the belly" },
    "Free gas under the diaphragm": { beginner: "Air shows up under the breathing muscle" },
    "Chemical then bacterial peritonitis": { beginner: "The belly lining becomes inflamed" },
    "Rigidity, guarding, lying still": { beginner: "A hard belly; moving hurts" },
    "Sepsis and fluid shift": { beginner: "The body becomes very unwell" },
  },
  enquiry: {
    opening: "Some small perforations seal themselves with omentum. Who can safely avoid an operation?",
    questions: [
      {
        question: "Which patients with a perforated peptic ulcer can be managed without surgery?",
        status: "debated",
        answer: {
          beginner: "Sometimes the body plugs a small hole by itself, but it is hard to know who will be safe.",
          student: "A contained leak in a stable patient may be managed with antibiotics, acid suppression and close observation, but failure needs urgent surgery.",
          advanced: "Selection criteria vary between centres; older age and delay to surgery after failed non-operative care are associated with worse outcome.",
        },
        discriminate: "Would a water-soluble contrast study showing no ongoing leak predict success better than clinical signs alone?",
        limits: "Small numbers and selection bias in published series.",
        claims: ["GI-GIP-010"],
      },
    ],
  },
  sources: [S.ng147, S.cg184, S.textbook],
  claims: [
    { id: "GI-GIP-001", text: "Offer laparoscopic lavage or resectional surgery for diverticular perforation with generalised peritonitis after discussing risks and benefits; proceed to resection if faecal peritonitis.", source: "nice-ng147", locator: "Recommendation 1.3.26 and table 3", review: "unreviewed" },
    { id: "GI-GIP-002", text: "NSAID users with peptic ulcer: stop NSAIDs where possible; full-dose PPI or H2RA for 8 weeks; then eradication if H pylori present. Offer eradication to H pylori-positive people with peptic ulcer.", source: "nice-cg184", locator: "Recommendations 1.7.1 and 1.7.2", review: "unreviewed" },
    { id: "GI-GIP-010", text: "Causes and mechanism of perforation, peritonitis and free gas, sensitivity of erect chest X-ray versus CT, resuscitation, antibiotics and surgical repair of perforated ulcer, non-operative care of contained leaks. No NICE guideline covers perforation as a whole; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
