import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abdominal mass (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const abdominalMass: TopicPage = {
  slug: "abdominal-mass",
  vignette: {
    text:
      "A 72-year-old woman sees her GP with tiredness and a stone of weight loss over four months. Her haemoglobin is low with small red cells. In the right iliac fossa there is a firm, irregular, non-tender mass about the size of a plum that does not move with breathing. Her bowel habit has been looser than usual.",
    question: "Which organ is the mass likely to arise from, what is it likely to be, and what should happen next?",
    reveal:
      "A right iliac fossa mass with iron deficiency anaemia and weight loss in an older person is a caecal or ascending colon cancer until proven otherwise. Refer on the urgent suspected-cancer pathway for colonoscopy (or CT colonography if unfit) and staging CT.",
  },
  summary: {
    beginner:
      "A lump in the tummy can come from any organ inside it. Where it is, whether it moves with breathing, whether it pulses, and whether it hurts all help work out what it is. A scan is usually the next step.",
    student:
      "Abdominal mass: localise by region, then ask which organ lives there. Key features: moves with respiration (liver, spleen, kidney), ballotable (kidney), notch and cannot get above it (spleen), pulsatile and expansile (aortic aneurysm), dull and cannot get below it (pelvic: bladder, uterus, ovary). Red flags: weight loss, anaemia, change in bowel habit, jaundice. Ultrasound is a good first test; CT stages; tissue or endoscopy confirms. A tender pulsatile mass with hypotension is a ruptured aneurysm until proven otherwise.",
    advanced:
      "Examination localises less reliably than teaching implies, especially in obesity; masses can be mobile on a mesentery or arise retroperitoneally. A right iliac fossa mass in a young person with Crohn's disease is usually inflammatory, while the same mass in an older person is a caecal cancer until proven otherwise, so age and context shift the prior more than the feel of the mass.",
  },
  normal: {
    beginner: "Normally you cannot feel most of the organs inside the tummy. A slim person may feel the edge of the liver or the pulse of the main artery.",
    student:
      "In health, palpable structures are few: sometimes the liver edge on inspiration, the lower pole of the right kidney, the aortic pulsation in thin people, faeces in the sigmoid, and a full bladder.",
    advanced: "Abdominal wall lesions (lipoma, hernia, rectus sheath haematoma) become more prominent when the patient tenses the wall; intra-abdominal masses become less palpable.",
  },
  keyPoints: [
    "Localise by region, then name the organs that live there.",
    "Pulsatile and expansile: aortic aneurysm. Painful with shock: rupture.",
    "Moves with breathing: liver, spleen or kidney.",
    "Ballotable, can get above it: kidney. Notch, cannot get above it: spleen.",
    "Mass with weight loss or anaemia: urgent suspected-cancer pathway.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Organs sit in fixed regions of the abdomen",
      why: {
        beginner: "Each part of the tummy has its own organs, so where the lump is points to what it is.",
        student: "Nine regions or four quadrants map to the underlying organs; a mass appears when a structure enlarges past the costal margin or pelvic brim.",
      },
      claims: ["GIP-AM-010"],
    },
    {
      id: "neoplasm",
      kind: "process",
      label: "Tumour grows from bowel, organ or ovary",
      from: [{ id: "normal", verb: "when cells grow unchecked,", type: "causes" }],
      why: {
        beginner: "A cancer or a non-cancer growth forms a hard lump.",
        student: "Colorectal, gastric, pancreatic, renal, ovarian and hepatic tumours; lymphoma. Hard, irregular, often painless; weight loss and anaemia suggest malignancy.",
      },
      claims: ["GIP-AM-010"],
    },
    {
      id: "organomegaly",
      kind: "process",
      label: "Liver, spleen or kidney enlarges",
      from: [{ id: "normal", verb: "when an organ swells,", type: "causes" }],
      predict: "How would you tell an enlarged spleen from an enlarged left kidney?",
      why: {
        beginner: "An organ grows from congestion, infection, cysts or blood disease.",
        student: "Hepatomegaly: congestion, fatty liver, metastases. Splenomegaly: portal hypertension, haematological disease, infection. Renal: polycystic kidneys, tumour, hydronephrosis.",
      },
      claims: ["GIP-AM-010"],
    },
    {
      id: "inflammatory",
      kind: "process",
      label: "Inflammatory mass or abscess",
      from: [{ id: "normal", verb: "when inflammation walls off,", type: "causes" }],
      why: {
        beginner: "Infection or inflammation glues loops of bowel together into a tender lump.",
        student: "Appendix mass, Crohn's disease in the terminal ileum, diverticular abscess, pancreatic pseudocyst. Tender, with fever and raised CRP.",
      },
      claims: ["GIP-AM-010"],
    },
    {
      id: "aneurysm",
      kind: "process",
      label: "Aortic wall dilates",
      from: [{ id: "normal", verb: "when the vessel wall weakens,", type: "causes" }],
      why: {
        beginner: "The main artery balloons out and you can feel it pulse sideways as well as up.",
        student: "Abdominal aortic aneurysm: an expansile pulsatile mass above the umbilicus, often in an older male smoker.",
      },
      claims: ["GIP-AM-010"],
    },
    {
      id: "features",
      kind: "sign",
      label: "Site, edge, movement and pulsation",
      from: [
        { id: "neoplasm", verb: "is told apart by", type: "reveals" },
        { id: "organomegaly", verb: "is told apart by", type: "reveals" },
        { id: "aneurysm", verb: "is told apart by", type: "reveals" },
      ],
      why: {
        beginner: "Feeling where the lump is, how it moves and whether it pulses narrows down the cause.",
        student: "Moves with respiration, ballotable, notched, can or cannot get above or below it, percussion note, pulsatile and expansile versus transmitted.",
      },
      claims: ["GIP-AM-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Ultrasound or CT defines the organ of origin",
      from: [{ id: "features", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A scan shows exactly where the lump comes from.",
        student: "Ultrasound for liver, kidney, pelvis and aorta; CT for staging and retroperitoneal masses; endoscopy or biopsy for tissue.",
      },
      claims: ["GIP-AM-020"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Aneurysm rupture with shock",
      from: [{ id: "aneurysm", verb: "can rupture, causing", type: "risk" }],
      why: {
        beginner: "A burst artery bleeds inside the body and is a life-threatening emergency.",
        student: "Abdominal or back pain, collapse and a tender pulsatile mass; resuscitate cautiously and call vascular surgery at once.",
      },
      claims: ["GIP-AM-010", "GIP-AM-020"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Obstruction, bleeding or metastasis",
      from: [{ id: "neoplasm", verb: "if untreated leads to", type: "risk" }],
      why: "Tumours obstruct bowel or bile ducts, bleed and cause anaemia, and spread to liver and peritoneum.",
      claims: ["GIP-AM-010"],
    },
  ],
  mindMap: [
    { label: "Right upper quadrant", items: ["Hepatomegaly", "Gallbladder", "Right kidney", "Hepatic flexure tumour"] },
    { label: "Epigastric and left upper", items: ["Gastric cancer", "Pancreatic cancer or pseudocyst", "Aortic aneurysm", "Splenomegaly", "Left kidney"] },
    { label: "Iliac fossae", items: ["Caecal cancer", "Appendix mass", "Crohn's disease", "Sigmoid cancer", "Diverticular mass", "Faeces"] },
    { label: "Pelvic", items: ["Distended bladder", "Pregnant uterus", "Fibroids", "Ovarian tumour"] },
    { label: "Red flags", items: ["Pulsatile and tender", "Weight loss", "Iron deficiency anaemia", "Jaundice", "Change in bowel habit"] },
    { label: "Key tests", items: ["Ultrasound", "CT", "FBC and ferritin", "Pregnancy test", "Colonoscopy", "Biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weight loss, tiredness and reduced appetite", node: "neoplasm", presents: ["weight-loss", "fatigue", "appetite-change"], claims: ["GIP-AM-010"] },
      { text: "Change in bowel habit or rectal bleeding", node: "neoplasm", presents: ["bowel-habit-change", "bleeding-per-rectum"] },
      { text: "Pain and fever with a tender lump", node: "inflammatory", presents: ["abdominal-pain", "fever"] },
      { text: "Sudden abdominal or back pain with collapse", node: "rupture", presents: ["back-pain", "shock-presentation"] },
      { text: "Yellow skin and dark urine", node: "spread", presents: ["jaundice"] },
    ],
    signs: [
      { text: "Mass moving with respiration, liver or spleen edge", node: "organomegaly", presents: ["organomegaly"] },
      { text: "Ballotable flank mass", node: "organomegaly" },
      { text: "Pulsatile, expansile mass above the umbilicus", node: "aneurysm" },
      { text: "Hard, irregular, fixed mass", node: "neoplasm" },
      { text: "Dull suprapubic mass you cannot get below", node: "features", presents: ["pelvic-mass"] },
      { text: "Lymph nodes, including the left supraclavicular fossa", node: "spread", presents: ["lymphadenopathy"] },
    ],
    labs: [
      { text: "Iron deficiency anaemia", node: "neoplasm", presents: ["anaemia-presentation"] },
      { text: "Raised CRP and white cells", node: "inflammatory" },
      { text: "Deranged liver tests", node: "spread" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "FBC, ferritin, U&E, LFT, CRP, calcium, pregnancy test, urinalysis",
        shows: {
          beginner: "Blood tests look for anaemia, infection, liver or kidney problems, and pregnancy.",
          student: "Iron deficiency suggests a bleeding gut tumour; raised CRP an inflammatory mass; abnormal liver tests infiltration or obstruction.",
        },
        node: "neoplasm",
        claims: ["GIP-AM-020"],
      },
      { test: "Abdominal and pelvic ultrasound", shows: "Organ of origin, solid or cystic, aortic diameter, hydronephrosis.", node: "imaging", claims: ["GIP-AM-001", "GIP-AM-020"] },
    ],
    confirmatory: [
      { test: "CT abdomen and pelvis (CT chest for staging)", shows: "Defines the mass, retroperitoneum and spread.", node: "imaging", claims: ["GIP-AM-020"] },
      { test: "Tumour markers only to support, not to diagnose (for example CA125 in a pelvic mass)", shows: "Supportive, never diagnostic alone.", node: "neoplasm", claims: ["GIP-AM-020"] },
    ],
    definitive: [
      { test: "Endoscopy or image-guided biopsy", shows: "Tissue diagnosis, which guides treatment.", node: "neoplasm", claims: ["GIP-AM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Pulsatile mass with pain or shock: call the vascular team at once, large-bore access, crossmatch, cautious fluid resuscitation; do not delay theatre for imaging if unstable", claims: ["GIP-AM-020"] },
    ],
    firstLine: [
      { action: "Suspected cancer: refer on the urgent suspected-cancer pathway for the relevant organ", claims: ["GIP-AM-001", "GIP-AM-020"] },
      { action: "Inflammatory mass or abscess: antibiotics, analgesia, and drainage if a collection is confirmed", claims: ["GIP-AM-020"] },
    ],
    definitive: [
      { action: "Treat the cause after multidisciplinary team review: surgery, oncology, haematology or vascular repair", claims: ["GIP-AM-020"] },
    ],
    escalation: [
      { action: "Obstruction, perforation, jaundice with cholangitis or haemodynamic instability: urgent surgical or specialist review", claims: ["GIP-AM-020"] },
    ],
  },
  reasoning: [
    { answer: "Organs occupy fixed regions and are mostly impalpable." },
    { answer: "A tumour grows, an organ enlarges, inflammation forms a mass, or a vessel dilates." },
    { answer: "The mass compresses, obstructs, bleeds, spreads or ruptures." },
    { answer: "A lump found by the patient or on examination, with weight loss, pain, anaemia or a change in function." },
    { answer: "Most likely depends on site and age: faeces, distended bladder, hepatomegaly, colorectal cancer. Most dangerous: ruptured aortic aneurysm, then malignancy and abscess." },
    { answer: "Pulsatile mass with pain or shock; weight loss or anaemia; obstruction; jaundice; fever with a tender mass." },
    { answer: "Stabilise if unstable, localise with imaging, then get tissue and stage." },
    { answer: "Instability goes straight to theatre; a tissue diagnosis and staging decide curative or palliative treatment." },
  ],
  twist: {
    change: "The mass is in the right iliac fossa but the patient is 22, with diarrhoea, fever and a known diagnosis of Crohn's disease.",
    consequence: "An inflammatory mass or abscess is now far more likely than cancer: CRP, imaging for a collection, antibiotics and gastroenterology and surgical review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an enlarged spleen and an enlarged left kidney feel different on examination.",
      prompt: "Think about position, attachments and what lies in front.",
      keyPoints: ["Spleen lies under the left costal margin and enlarges towards the right iliac fossa", "Spleen has a notch and you cannot get above it", "Kidney is retroperitoneal and ballotable", "Colon lies in front of the kidney so it is resonant"],
      model: "The spleen is intraperitoneal under the ribs, enlarges diagonally towards the right iliac fossa, has a notch and you cannot get above it; it is dull to percussion. The kidney is retroperitoneal, ballotable, you can get above it, and overlying colon makes it resonant.",
      rule: "Notch and no space above: spleen. Ballotable: kidney.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man who smokes collapses with sudden back and abdominal pain. His blood pressure is 80/50 mmHg and there is a tender pulsatile mass above the umbilicus.",
      prompt: "What is the diagnosis and what is the priority?",
      keyPoints: ["Ruptured abdominal aortic aneurysm", "Call vascular surgery immediately", "Large-bore access and crossmatch", "Permissive approach to fluids", "Do not delay theatre for imaging if unstable"],
      model: "Ruptured abdominal aortic aneurysm. Call the vascular surgeon at once, place large-bore cannulae, crossmatch blood, resuscitate cautiously, and transfer to theatre without delay.",
      answerLabel: "Ruptured aneurysm",
      rule: "Pain, shock, pulsatile mass: theatre.",
    },
    q3: {
      kind: "discrimination",
      stem: "A left upper quadrant mass moves down on inspiration, is dull to percussion, has a notch on its medial border, and you cannot get above it.",
      lead: "What is it most likely to be?",
      options: [
        { text: "Spleen", why: "Correct. Notch, dull, cannot get above it." },
        { text: "Left kidney", why: "Ballotable, you can get above it, resonant over the colon.", errorType: "discrimination" },
        { text: "Gastric tumour", why: "Does not have a notch or move this way.", errorType: "discrimination" },
        { text: "Descending colon faeces", why: "Indentable and in the flank, not under the ribs.", errorType: "reading" },
        { text: "Pancreatic pseudocyst", why: "Epigastric and fixed.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The splenic notch and the inability to get above it distinguish the spleen.",
      rule: "Notch: spleen.",
    },
    q4: {
      kind: "investigation",
      stem: "A 65-year-old woman has a firm suprapubic mass that is dull and you cannot get below it. She is not in urinary retention.",
      lead: "Which test is most useful first?",
      options: [
        { text: "Pelvic and abdominal ultrasound with CA125", why: "Correct. Characterises an ovarian or uterine mass." },
        { text: "Colonoscopy", why: "The mass is pelvic, not colonic, on these features.", errorType: "discrimination" },
        { text: "Abdominal X-ray", why: "Does not characterise soft-tissue masses.", errorType: "knowledge" },
        { text: "Serum amylase", why: "Not relevant to a pelvic mass.", errorType: "guessing" },
        { text: "Immediate laparotomy", why: "Imaging first in a stable patient.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Catheterise if retention is possible; otherwise image the pelvis and check CA125.",
      rule: "Pelvic mass in an older woman: ultrasound and CA125.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old man has an incidental, non-tender, pulsatile, expansile mass. He is well with normal observations.",
      lead: "What is the next step?",
      options: [
        { text: "Ultrasound to measure the aortic diameter and refer to vascular surgery according to size", why: "Correct. Size guides surveillance or repair." },
        { text: "Emergency laparotomy", why: "He is stable and the mass is not tender.", errorType: "threshold" },
        { text: "Reassure: aortic pulsation is normal", why: "An expansile mass is not normal pulsation.", errorType: "reading" },
        { text: "Colonoscopy", why: "Wrong organ.", errorType: "discrimination" },
        { text: "Start anticoagulation", why: "Not a treatment for aneurysm.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Measure, then surveillance or repair depending on diameter, growth and symptoms.",
      rule: "Expansile mass: measure it.",
    },
  },
  levels: {
    "Organs sit in fixed regions of the abdomen": { beginner: "Each organ has its own place" },
    "Tumour grows from bowel, organ or ovary": { beginner: "A growth forms" },
    "Liver, spleen or kidney enlarges": { beginner: "An organ gets bigger" },
    "Inflammatory mass or abscess": { beginner: "Inflammation makes a lump" },
    "Aortic wall dilates": { beginner: "The main artery balloons" },
    "Site, edge, movement and pulsation": { beginner: "How the lump feels" },
    "Ultrasound or CT defines the organ of origin": { beginner: "A scan shows where it comes from" },
    "Aneurysm rupture with shock": { beginner: "The artery bursts" },
    "Obstruction, bleeding or metastasis": { beginner: "The growth blocks, bleeds or spreads" },
  },
  enquiry: {
    opening: "Students learn many signs for telling masses apart, but scans now arrive quickly.",
    questions: [
      {
        question: "How accurate is examination at identifying the organ an abdominal mass comes from?",
        status: "debated",
        answer: {
          beginner: "Feeling the tummy helps, but it can be wrong, especially in larger people.",
          student: "Examination is reasonably good at detecting large organs and aneurysms in slim patients but less accurate for small or deep masses and in obesity. It still decides urgency and which scan to request.",
          advanced: "Reported sensitivity for palpable aneurysm rises with diameter and falls with girth; spleen and liver size are often misjudged. Examination is a triage tool rather than a diagnosis.",
        },
        discriminate: "Compare examination findings with same-day imaging across body sizes and mass types.",
        limits: "Studies vary in examiner experience and reference standards.",
        claims: ["GIP-AM-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-AM-010", text: "Regional anatomy of abdominal masses; distinguishing liver, spleen, kidney, pelvic masses and aortic aneurysm on examination; neoplastic, inflammatory, organomegaly and vascular causes; complications of tumours and aneurysm rupture; accuracy of examination. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-AM-001", text: "NICE NG12 (read 2026-12-19): refer to a gynaecological cancer service on a suspected cancer pathway if examination finds ascites or a pelvic or abdominal mass not obviously fibroids; consider suspected cancer referral for an upper abdominal mass consistent with stomach cancer; offer FIT to guide colorectal referral in adults with an abdominal mass (refer if at least 10 micrograms haemoglobin per gram); consider an urgent ultrasound for an unexplained enlarging lump (soft tissue sarcoma).", source: "nice-ng12", locator: "Recommendations 1.5.1, 1.2.6, 1.3.1, 1.3.2, 1.11.4", review: "unreviewed" },
    { id: "GIP-AM-020", text: "Blood tests including FBC, ferritin and pregnancy test; ultrasound first, CT for staging, tissue by endoscopy or biopsy; tumour markers supportive only; ruptured aneurysm managed with immediate vascular referral, crossmatch, cautious resuscitation and theatre without delay; urgent suspected-cancer referral; drainage and antibiotics for abscess; aneurysm surveillance or repair by size. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
