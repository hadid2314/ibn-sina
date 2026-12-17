import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Pancreatic cancer. Teaching draft, not clinically reviewed.
 * NICE NG85 and NG12 (1.2.4, 1.2.5) read on 2026-12-16 and re-read 2026-12-17.
 */
export const pancreaticCancer: TopicPage = {
  slug: "pancreatic-cancer",
  vignette: {
    text:
      "A 71-year-old man notices his eyes have turned yellow. He has no pain. His urine is dark, his stools are pale and his skin itches. He has lost 6 kg over 2 months and was told 6 weeks ago that he has diabetes. On examination a smooth, non-tender gallbladder can be felt.",
    question: "Why is this jaundice painless, and why does the gallbladder matter?",
    reveal:
      "A tumour in the head of the pancreas has slowly closed off the common bile duct. Slow obstruction stretches the bile duct and gallbladder without the sudden spasm that makes gallstones painful. NICE: refer anyone aged 40 or over with jaundice on a suspected cancer pathway, and get a pancreatic protocol CT before draining the bile duct.",
  },
  summary: {
    beginner:
      "Pancreatic cancer is a cancer of the gland behind the stomach. When it grows in the part next to the bile duct, it can block the bile and turn the skin yellow, often without pain. It is often found late.",
    student:
      "Most pancreatic cancers are ductal adenocarcinomas, and most arise in the head of the pancreas. Head tumours compress the distal common bile duct, giving painless obstructive jaundice; body and tail tumours present later with weight loss and back pain. New-onset diabetes in an older person with weight loss is a warning sign. NICE NG12 asks for a suspected cancer pathway referral at 40 and over with jaundice. Diagnosis and staging use a pancreatic protocol CT; a specialist multidisciplinary team decides care.",
    advanced:
      "Late presentation reflects retroperitoneal position, non-specific early symptoms and early perineural and vascular invasion. Resectability depends on the relationship to the superior mesenteric vessels and portal vein, which is why staging CT comes before any biliary stent that could blur the picture.",
  },
  normal: {
    beginner: "The pancreas lies behind the stomach. Its head sits in the curve of the duodenum, right next to the bile duct.",
    student:
      "The common bile duct runs through or behind the pancreatic head to join the pancreatic duct at the ampulla. The pancreas makes digestive enzymes (exocrine) and insulin and glucagon (endocrine). The coeliac plexus lies behind it.",
    advanced: "The pancreatic head is wrapped by the superior mesenteric vein and portal confluence; contact with these vessels decides whether a tumour is resectable, borderline or locally advanced.",
  },
  keyPoints: [
    "Painless obstructive jaundice in an older adult: think pancreatic head cancer.",
    "Aged 40 and over with jaundice: suspected cancer pathway referral.",
    "Aged 60 and over with weight loss plus new diabetes, back pain or bowel change: consider urgent direct access CT.",
    "Pancreatic protocol CT before draining the bile duct.",
    "Offer enteric-coated pancreatin for unresectable pancreatic cancer.",
  ],
  mechanism: [
    {
      id: "tumour",
      kind: "trigger",
      label: "Ductal adenocarcinoma in the pancreas",
      why: {
        beginner: "Cells lining the small tubes of the pancreas turn into cancer.",
        student: "Most are ductal adenocarcinomas. Risk factors include smoking, older age, chronic pancreatitis and inherited syndromes (for example BRCA2, PALB2, CDKN2A, Peutz-Jeghers, hereditary pancreatitis).",
      },
      claims: ["GI-PC-010", "GI-PC-005"],
    },
    {
      id: "cbd",
      kind: "process",
      label: "Head tumour compresses the common bile duct",
      from: [{ id: "tumour", verb: "narrows", type: "causes" }],
      predict: "If the bile duct closes slowly over weeks, what happens to the urine, the stools and the gallbladder?",
      why: "The distal common bile duct runs through the pancreatic head, so even a small head tumour can block it.",
      claims: ["GI-PC-010"],
    },
    {
      id: "jaundice",
      kind: "symptom",
      label: "Painless obstructive jaundice",
      from: [{ id: "cbd", verb: "backs up conjugated bilirubin", type: "causes" }],
      why: {
        beginner: "Bile cannot drain, so yellow pigment builds up in the blood: yellow eyes, dark urine, pale stools, itch.",
        student: "Conjugated bilirubin refluxes into blood and is excreted in urine (dark); none reaches the gut (pale stools); bile salts in skin cause itch. Slow obstruction rarely gives colic.",
      },
      claims: ["GI-PC-001", "GI-PC-010"],
    },
    {
      id: "gallbladder",
      kind: "sign",
      label: "Palpable, non-tender gallbladder",
      from: [{ id: "cbd", verb: "distends", type: "reveals" }],
      why: "Back pressure distends a healthy gallbladder. A gallbladder scarred by gallstones usually cannot stretch, so a palpable gallbladder with painless jaundice makes stones less likely (Courvoisier's law, a textbook rule with exceptions).",
      uncertain: true,
      claims: ["GI-PC-010"],
    },
    {
      id: "invasion",
      kind: "process",
      label: "Invasion of nerves and vessels",
      from: [{ id: "tumour", verb: "spreads along", type: "causes" }],
      why: "The tumour spreads early into the coeliac plexus nerves and around the mesenteric vessels.",
      claims: ["GI-PC-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Epigastric pain boring through to the back",
      from: [{ id: "invasion", verb: "irritates the coeliac plexus", type: "causes" }],
      why: "Perineural invasion gives constant pain into the back. NICE suggests considering a neurolytic coeliac plexus block when pain is uncontrolled.",
      claims: ["GI-PC-004"],
    },
    {
      id: "exocrine",
      kind: "process",
      label: "Pancreatic duct blocked: too little enzyme reaches the gut",
      from: [{ id: "tumour", verb: "obstructs the pancreatic duct", type: "causes" }],
      why: "Fat is poorly digested, so steatorrhoea and weight loss follow. NICE offers enteric-coated pancreatin in unresectable disease.",
      claims: ["GI-PC-004"],
    },
    {
      id: "weight",
      kind: "symptom",
      label: "Weight loss",
      from: [
        { id: "exocrine", verb: "reduces absorption", type: "causes" },
        { id: "tumour", verb: "drives cachexia", type: "causes" },
      ],
      why: "Malabsorption, poor appetite and cancer-related cachexia combine.",
      claims: ["GI-PC-010"],
    },
    {
      id: "diabetes",
      kind: "lab",
      label: "New-onset diabetes",
      from: [{ id: "tumour", verb: "disturbs islet function", type: "causes" }],
      why: "Diabetes can appear months before diagnosis. NG12 includes new-onset diabetes with weight loss at 60 and over as a reason to consider urgent CT.",
      uncertain: true,
      claims: ["GI-PC-001", "GI-PC-010"],
    },
    {
      id: "duodenum",
      kind: "complication",
      label: "Duodenal obstruction",
      from: [{ id: "tumour", verb: "grows into", type: "risk" }],
      why: "Vomiting from gastric outlet obstruction. NICE: relieve it if possible, by gastrojejunostomy or duodenal stent.",
      claims: ["GI-PC-003"],
    },
  ],
  mindMap: [
    { label: "Risks", items: ["Smoking", "Older age", "Chronic pancreatitis", "BRCA2, PALB2, CDKN2A", "Peutz-Jeghers", "Hereditary pancreatitis"] },
    { label: "Features", items: ["Painless jaundice", "Pale stools, dark urine, itch", "Weight loss", "Back pain", "New diabetes", "Palpable gallbladder"] },
    { label: "Tests", items: ["Pancreatic protocol CT", "FDG-PET/CT", "EUS with tissue sampling", "MRI for liver metastases"] },
    { label: "Treatment", items: ["Resection then adjuvant chemotherapy", "FOLFIRINOX if fit", "Gemcitabine", "Metal stents", "Pancreatin", "Coeliac plexus block"] },
    { label: "Complications", items: ["Biliary obstruction", "Duodenal obstruction", "Malnutrition", "Venous thromboembolism"] },
  ],
  presentation: {
    symptoms: [
      { text: "Yellow eyes and skin without pain", node: "jaundice", claims: ["GI-PC-001"] },
      { text: "Dark urine, pale stools, itch", node: "jaundice", presents: ["stool-colour-change"] },
      { text: "Weight loss", node: "weight", presents: ["weight-loss"], claims: ["GI-PC-001"] },
      { text: "Epigastric or back pain", node: "pain", presents: ["abdominal-pain"], claims: ["GI-PC-001"] },
      { text: "Diarrhoea, nausea, vomiting or constipation", node: "exocrine", presents: ["diarrhoea", "nausea", "vomiting"], claims: ["GI-PC-001"] },
    ],
    signs: [
      { text: "Jaundice and scratch marks", node: "jaundice" },
      { text: "Palpable non-tender gallbladder", node: "gallbladder", presents: ["abdominal-mass"] },
      { text: "Cachexia", node: "weight" },
    ],
    labs: [
      { text: "Raised bilirubin with an obstructive pattern (high ALP and GGT)", node: "jaundice" },
      { text: "New hyperglycaemia or raised HbA1c", node: "diabetes", claims: ["GI-PC-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urgent direct access CT (ultrasound if CT unavailable)",
        shows: {
          beginner: "A scan of the abdomen looks for a mass in the pancreas.",
          student: "NG12: consider at 60 and over with weight loss plus diarrhoea, back pain, abdominal pain, nausea, vomiting, constipation or new-onset diabetes.",
        },
        node: "tumour",
        claims: ["GI-PC-001"],
      },
      { test: "Liver function tests", shows: "Obstructive pattern: raised bilirubin, ALP and GGT.", node: "jaundice" },
    ],
    confirmatory: [
      {
        test: "Pancreatic protocol CT, before any bile duct drainage",
        shows: "Defines the mass and its relation to vessels. NG85 1.1.1: offer it before draining the bile duct.",
        node: "cbd",
        claims: ["GI-PC-002"],
      },
      { test: "FDG-PET/CT and/or EUS with tissue sampling", shows: "If the diagnosis is still unclear; EUS gives cytology or histology.", node: "tumour", claims: ["GI-PC-002"] },
    ],
    definitive: [
      { test: "Staging: CT chest, abdomen, pelvis; FDG-PET/CT for localised disease", shows: "Finds spread before surgery, radiotherapy or systemic therapy.", node: "invasion", claims: ["GI-PC-002"] },
      { test: "MRI, EUS or staging laparoscopy if needed", shows: "Liver metastases, nodal stage, small-volume peritoneal disease.", node: "invasion", claims: ["GI-PC-002"] },
    ],
  },
  management: {
    immediate: [
      { action: "Aged 40 and over with jaundice: suspected cancer pathway referral", claims: ["GI-PC-001"] },
      { action: "Specialist pancreatic cancer multidisciplinary team agrees care with the person", claims: ["GI-PC-002"] },
    ],
    firstLine: [
      { action: "Resectable with jaundice and fit: resection rather than preoperative biliary drainage (unless in a trial requiring it)", claims: ["GI-PC-003"] },
      { action: "After resection: adjuvant gemcitabine plus capecitabine; gemcitabine alone if not fit for combination", claims: ["GI-PC-003"] },
      { action: "Enteric-coated pancreatin for unresectable disease; consider before and after resection", claims: ["GI-PC-004"] },
    ],
    definitive: [
      { action: "Metastatic, ECOG 0 to 1: offer FOLFIRINOX; gemcitabine combination or gemcitabine alone if less fit", claims: ["GI-PC-003"] },
      { action: "Unresectable: endoscopic self-expanding metal stents rather than surgical bypass", claims: ["GI-PC-003"] },
    ],
    escalation: [
      { action: "Uncontrolled pain or opioid adverse effects: consider neurolytic coeliac plexus block", claims: ["GI-PC-004"] },
      { action: "Assess psychological impact of fatigue, pain, gut symptoms, nutrition, anxiety and depression throughout", claims: ["GI-PC-004"] },
    ],
  },
  reasoning: [
    { answer: "The bile duct runs through the pancreatic head to the duodenum; the coeliac plexus lies behind the pancreas." },
    { answer: "A head tumour slowly compresses the bile duct and pancreatic duct and invades nerves and vessels." },
    { answer: "Jaundice from bile backing up, pale stools from no bile reaching the gut, back pain from nerve invasion, weight loss from malabsorption and cachexia." },
    { answer: "Painless jaundice, weight loss, palpable gallbladder, new diabetes in an older person." },
    { answer: "Choledocholithiasis, cholangiocarcinoma, ampullary cancer, chronic pancreatitis, autoimmune pancreatitis." },
    { answer: "Age 40 and over with jaundice needs a suspected cancer pathway referral; CT before any stent." },
    { answer: "Specialist MDT: resection plus adjuvant chemotherapy if resectable, otherwise chemotherapy by fitness, stents and symptom care." },
    { answer: "Do not drain the bile duct before the pancreatic protocol CT; do not forget enzymes and pain control." },
  ],
  twist: {
    change: "Same man, but the jaundice came on suddenly with colicky right upper quadrant pain and fever, and his gallbladder is not palpable.",
    consequence: "Now gallstones in the bile duct with cholangitis are more likely: urgent sepsis care and biliary decompression. Pain and fever point to a sudden obstruction with infection.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a pancreatic head tumour causes pale stools and dark urine.",
      prompt: "Follow bilirubin after the liver conjugates it.",
      keyPoints: ["Liver conjugates bilirubin into bile", "The tumour blocks the common bile duct", "No bile reaches the gut, so stools are pale", "Conjugated bilirubin is water soluble, so it spills into urine"],
      model: "The liver conjugates bilirubin and excretes it in bile. The tumour blocks the common bile duct, so bile cannot reach the gut and stools lose their colour. Conjugated bilirubin backs up into the blood and, being water soluble, is excreted in urine, which darkens.",
      rule: "Blocked drain: pale stools, dark urine.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old woman has lost 7 kg, has new back pain and was diagnosed with diabetes last month. She is not jaundiced.",
      prompt: "What should you consider and why?",
      keyPoints: ["Age 60 and over", "Weight loss", "Plus back pain and new-onset diabetes", "Consider urgent direct access CT for pancreatic cancer"],
      model: "Pancreatic cancer, likely of the body or tail, which does not block the bile duct early. NG12 1.2.5: consider an urgent direct access CT in people aged 60 and over with weight loss and back pain or new-onset diabetes.",
      answerLabel: "Possible pancreatic body or tail cancer",
      rule: "Not all pancreatic cancer is jaundiced.",
    },
    q3: {
      kind: "investigation",
      stem: "A 70-year-old man has obstructive jaundice and a suspected pancreatic head mass on ultrasound.",
      lead: "What should happen before a stent is placed in the bile duct?",
      options: [
        { text: "Pancreatic protocol CT", why: "Correct. NG85 1.1.1." },
        { text: "ERCP with a plastic stent straight away", why: "Draining first can make staging harder; CT comes before drainage.", errorType: "sequencing" },
        { text: "CA 19-9 alone", why: "A tumour marker cannot stage or confirm the tumour alone.", errorType: "knowledge" },
        { text: "Plain abdominal X-ray", why: "Not useful for a pancreatic mass.", errorType: "knowledge" },
        { text: "Repeat ultrasound in 6 weeks", why: "Delays diagnosis of a suspected cancer.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Offer a pancreatic protocol CT before draining the bile duct.",
      rule: "Scan before stent.",
    },
    q4: {
      kind: "management",
      stem: "A 58-year-old man has metastatic pancreatic cancer. He is fully active (ECOG 0).",
      lead: "Which first-line treatment does NICE recommend offering?",
      options: [
        { text: "FOLFIRINOX", why: "Correct. NG85 1.9.4 (off-label in 2018)." },
        { text: "Gemcitabine alone", why: "For people not well enough for combination chemotherapy.", errorType: "threshold" },
        { text: "Pancreatoduodenectomy", why: "Metastatic disease is not resectable.", errorType: "application" },
        { text: "Neoadjuvant chemotherapy then surgery", why: "Neoadjuvant therapy only in trials, and not for metastatic disease.", errorType: "knowledge" },
        { text: "Best supportive care only", why: "He is fit; systemic treatment is offered.", errorType: "application" },
      ],
      correct: 0,
      explanation: "ECOG 0 to 1 with metastatic disease: offer FOLFIRINOX.",
      rule: "Fitness decides the regimen.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 74-year-old has unresectable pancreatic cancer and obstructive jaundice.",
      lead: "How should the bile duct be drained?",
      options: [
        { text: "Endoscopic self-expanding metal stent", why: "Correct. NG85 1.7.5: rather than surgical bypass." },
        { text: "Surgical biliary bypass", why: "Considered only when found unresectable during attempted resection.", errorType: "discrimination" },
        { text: "Plastic stent", why: "Not the stent NICE recommends here.", errorType: "knowledge" },
        { text: "No drainage", why: "Jaundice, itch and cholangitis risk justify drainage.", errorType: "application" },
        { text: "Cholecystectomy", why: "Removing the gallbladder does not relieve a duct obstruction.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Offer endoscopic self-expanding metal stents rather than surgical bypass for unresectable disease.",
      rule: "Unresectable: metal stent.",
    },
  },
  levels: {
    "Ductal adenocarcinoma in the pancreas": { beginner: "Cancer in the pancreas" },
    "Head tumour compresses the common bile duct": { beginner: "The tumour squeezes the bile tube" },
    "Painless obstructive jaundice": { beginner: "Yellow skin without pain" },
    "Palpable, non-tender gallbladder": { beginner: "A swollen gallbladder you can feel" },
    "Invasion of nerves and vessels": { beginner: "Spread into nerves and blood vessels" },
    "Epigastric pain boring through to the back": { beginner: "Upper tummy pain going through to the back" },
    "Pancreatic duct blocked: too little enzyme reaches the gut": { beginner: "Too little digestive juice reaches the gut" },
    "New-onset diabetes": { beginner: "Diabetes that has just started" },
    "Duodenal obstruction": { beginner: "Blocked gut below the stomach" },
  },
  enquiry: {
    opening: "Pancreatic cancer is usually found late. The question is whether earlier signals exist and how to read them.",
    questions: [
      {
        question: "Is new-onset diabetes an early warning of pancreatic cancer, or a coincidence?",
        status: "emerging",
        answer: {
          beginner: "Some people get diabetes a few months before their pancreatic cancer is found. Most people with new diabetes do not have cancer.",
          student: "Cohort studies suggest a small rise in risk after new-onset diabetes in older adults, especially with weight loss. NG12 uses this combination as a reason to consider CT.",
          advanced: "Distinguishing cancer-associated diabetes from type 2 diabetes (for example weight loss with rising glucose) is being studied; no screening model is in UK guidance.",
        },
        discriminate: "Would people whose diabetes came with weight loss be more likely to have cancer than those who gained weight?",
        limits: "Cancer is rare even in high-risk groups, so most positive screens would be false alarms.",
        claims: ["GI-PC-001"],
      },
    ],
  },
  sources: [S.ng85, S.ng12, S.textbook],
  claims: [
    { id: "GI-PC-001", text: "Suspected cancer pathway referral for pancreatic cancer at 40 and over with jaundice; consider urgent direct access CT (ultrasound if CT unavailable) at 60 and over with weight loss and any of diarrhoea, back pain, abdominal pain, nausea, vomiting, constipation or new-onset diabetes.", source: "nice-ng12", locator: "Recommendations 1.2.4 and 1.2.5", review: "unreviewed" },
    { id: "GI-PC-002", text: "Pancreatic protocol CT before draining the bile duct; FDG-PET/CT and/or EUS with tissue sampling if unclear; staging CT chest, abdomen, pelvis; FDG-PET/CT for localised disease; MRI, EUS or laparoscopy if more information needed; specialist MDT decides care.", source: "nice-ng85", locator: "Recommendations 1.1.1, 1.1.2, 1.2.1, 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "GI-PC-003", text: "Resection rather than preoperative biliary drainage if resectable and fit; self-expanding metal stents rather than surgical bypass if unresectable; relieve duodenal obstruction if possible; adjuvant gemcitabine plus capecitabine; FOLFIRINOX for metastatic disease at ECOG 0 to 1; gemcitabine if not fit for combination.", source: "nice-ng85", locator: "Recommendations 1.7.1, 1.7.5, 1.7.7, 1.8.6, 1.8.7, 1.9.4 to 1.9.6", review: "unreviewed" },
    { id: "GI-PC-004", text: "Offer enteric-coated pancreatin for unresectable disease, consider around resection; consider neurolytic coeliac plexus block for uncontrolled pain, opioid adverse effects or escalating analgesia; assess psychological impact throughout.", source: "nice-ng85", locator: "Recommendations 1.4.1, 1.5.1, 1.6.1, 1.6.2", review: "unreviewed" },
    { id: "GI-PC-005", text: "Offer surveillance for hereditary pancreatitis with PRSS1 mutation, BRCA1, BRCA2, PALB2 or CDKN2A mutation with a first-degree relative with pancreatic cancer, or Peutz-Jeghers syndrome.", source: "nice-ng85", locator: "Recommendation 1.1.15", review: "unreviewed" },
    { id: "GI-PC-010", text: "Mechanism: ductal adenocarcinoma, pancreatic head compressing the distal common bile duct, conjugated hyperbilirubinaemia, Courvoisier's law, perineural invasion, cachexia, cancer-associated diabetes; smoking as a risk factor.", source: "physiology-text", review: "unreviewed" },
  ],
};
