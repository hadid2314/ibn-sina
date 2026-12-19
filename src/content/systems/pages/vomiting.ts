import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vomiting. Presentation page.
 * Teaching draft from general UK teaching, not checked against NICE or other UK guidance and not clinically reviewed.
 */
export const vomiting: TopicPage = {
  slug: "vomiting",
  vignette: {
    text:
      "A 72-year-old woman has vomited eight times since yesterday, first food and now green fluid. Her abdomen is swollen and crampy, she has not opened her bowels or passed wind for two days, and she had a hysterectomy years ago. Her abdomen is distended and tympanic with high-pitched bowel sounds. Pulse 108, blood pressure 104/66 mmHg.",
    question: "What is causing her vomiting, and what should be done in the first hour?",
    reveal:
      "Adhesional small bowel obstruction: bowel stuck by scar tissue cannot move its contents on, so fluid builds up, distends the gut and is vomited back. She is dehydrated. First: ABCDE assessment, IV access, bloods including a venous blood gas, IV fluids with potassium replacement, a nasogastric tube to decompress the stomach, nil by mouth, analgesia, a CT scan and surgical review. Avoid prokinetic antiemetics such as metoclopramide in complete obstruction.",
  },
  summary: {
    beginner:
      "Vomiting is a reflex controlled by the brainstem. It can be set off by a problem in the gut, by toxins or medicines in the blood, by the balance organ in the ear, or by raised pressure in the head. Most vomiting is from a short-lived stomach bug, but vomiting can be a sign of blocked bowel, diabetes out of control, pregnancy or a problem in the brain. Losing a lot of fluid can make people dehydrated and upset their salts.",
    student:
      "The vomiting centre in the medulla integrates input from the gut (vagal afferents: gastroenteritis, obstruction, gastroparesis, biliary or pancreatic disease), the chemoreceptor trigger zone in the area postrema (drugs such as opioids and chemotherapy, uraemia, hypercalcaemia, ketoacidosis, pregnancy), the vestibular system (motion sickness, labyrinthitis) and higher centres (raised intracranial pressure, migraine, anxiety). Character helps: bilious vomiting suggests obstruction distal to the ampulla, faeculent vomiting late distal obstruction, non-bilious projectile vomiting gastric outlet obstruction, early morning vomiting with headache raised intracranial pressure. Check capillary glucose and ketones, a pregnancy test, U&E, calcium and a venous gas. Prolonged vomiting causes dehydration, hypokalaemic hypochloraemic metabolic alkalosis, acute kidney injury and Mallory-Weiss tears. Choose antiemetics by mechanism and avoid prokinetics in obstruction.",
    advanced:
      "Alkalosis is maintained by the kidney: volume depletion drives aldosterone, which promotes sodium reabsorption at the cost of potassium and hydrogen ion loss, causing paradoxical aciduria; it corrects only when chloride and volume are replaced. Antiemetic choice follows receptor pharmacology: dopamine D2 at the chemoreceptor trigger zone, histamine H1 and muscarinic receptors in vestibular pathways, 5-HT3 receptors on vagal afferents and in the area postrema.",
  },
  normal: {
    beginner: "Vomiting protects the body by getting rid of something harmful in the stomach. The brainstem decides when to do it.",
    student:
      "The vomiting centre (nucleus tractus solitarius and related brainstem nuclei) coordinates nausea, retching and expulsion: the glottis closes, the diaphragm and abdominal muscles contract against a relaxed stomach and lower oesophageal sphincter.",
    advanced: "The area postrema lies outside the blood-brain barrier, so it can sample blood-borne toxins directly.",
  },
  keyPoints: [
    "Four inputs: gut, chemoreceptor trigger zone, vestibular system, higher centres.",
    "Bilious vomiting with distension and absolute constipation: bowel obstruction.",
    "Always check capillary glucose and ketones and a pregnancy test in women of childbearing age.",
    "Early morning vomiting with headache or neurological signs: raised intracranial pressure.",
    "Prolonged vomiting: hypokalaemic hypochloraemic metabolic alkalosis and AKI.",
  ],
  mechanism: [
    {
      id: "centre",
      kind: "trigger",
      label: "Brainstem vomiting centre receives inputs from four sources",
      why: {
        beginner: "A control centre in the brainstem triggers vomiting when it gets warning signals.",
        student: "Inputs from vagal gut afferents, the chemoreceptor trigger zone, the vestibular nuclei and the cortex.",
      },
      claims: ["GIP-VOMT-010"],
    },
    {
      id: "gut",
      kind: "process",
      label: "Gut irritation or distension signals through the vagus",
      from: [{ id: "centre", verb: "is activated when", type: "causes" }],
      why: {
        beginner: "An upset, inflamed or blocked gut sends signals up the nerves to the brain.",
        student: "Gastroenteritis, bowel obstruction, gastric outlet obstruction, gastroparesis, cholecystitis, pancreatitis, appendicitis.",
      },
      claims: ["GIP-VOMT-010"],
    },
    {
      id: "obstruction",
      kind: "sign",
      label: "Bilious vomiting, distension, absolute constipation",
      from: [{ id: "gut", verb: "if the bowel is blocked, shows", type: "reveals" }],
      predict: "Why would vomit contain bile in small bowel obstruction but not in pyloric stenosis?",
      why: {
        beginner: "Green vomit, a swollen tummy and no wind or stool suggest a blockage.",
        student: "Bile enters below the ampulla, so bilious vomiting implies obstruction beyond it; gastric outlet obstruction gives non-bilious vomiting.",
      },
      claims: ["GIP-VOMT-010"],
    },
    {
      id: "ctz",
      kind: "process",
      label: "Blood-borne toxins act on the chemoreceptor trigger zone",
      from: [{ id: "centre", verb: "is activated when", type: "causes" }],
      why: {
        beginner: "Medicines, poisons and chemical imbalances in the blood are sensed directly by the brain.",
        student: "Opioids, chemotherapy, digoxin, alcohol; uraemia, hypercalcaemia, diabetic ketoacidosis (DKA); pregnancy hormones.",
      },
      claims: ["GIP-VOMT-010"],
    },
    {
      id: "chemlab",
      kind: "lab",
      label: "Raised glucose and ketones, urea or calcium; positive pregnancy test",
      from: [{ id: "ctz", verb: "is found by", type: "reveals" }],
      why: {
        beginner: "Simple bedside and blood tests find the chemical cause.",
        student: "Capillary glucose and ketones, venous gas, U&E, calcium, LFTs, drug levels where relevant, urine pregnancy test.",
      },
      claims: ["GIP-VOMT-010", "GIP-VOMT-020"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Vestibular disturbance or raised intracranial pressure",
      from: [{ id: "centre", verb: "is activated when", type: "causes" }],
      why: {
        beginner: "Problems with the balance organ or pressure inside the skull also trigger vomiting.",
        student: "Labyrinthitis, motion sickness, Meniere disease; raised intracranial pressure from tumour, haemorrhage or meningitis; migraine.",
      },
      claims: ["GIP-VOMT-010"],
    },
    {
      id: "headache",
      kind: "symptom",
      label: "Vomiting with vertigo, or with headache and neurological signs",
      from: [{ id: "brain", verb: "is accompanied by", type: "causes" }],
      why: {
        beginner: "The room spinning points to the ear; headache, drowsiness or weakness point to the brain.",
        student: "Vertigo with nystagmus suggests vestibular cause; early morning headache, papilloedema or focal signs suggest raised intracranial pressure.",
      },
      claims: ["GIP-VOMT-010"],
    },
    {
      id: "alkalosis",
      kind: "complication",
      label: "Dehydration, hypokalaemic metabolic alkalosis, AKI",
      from: [{ id: "centre", verb: "if prolonged, vomiting causes", type: "risk" }],
      why: {
        beginner: "Losing fluid and stomach acid dries the body out and upsets salts.",
        student: "Loss of hydrochloric acid and volume; aldosterone drives renal potassium loss; prerenal acute kidney injury (AKI).",
      },
      claims: ["GIP-VOMT-010"],
    },
    {
      id: "tear",
      kind: "complication",
      label: "Mallory-Weiss tear or aspiration",
      from: [{ id: "centre", verb: "forceful or repeated retching causes", type: "risk" }],
      why: {
        beginner: "Hard retching can tear the gullet lining or send vomit into the lungs.",
        student: "Haematemesis after retching; aspiration if conscious level is reduced; rarely oesophageal rupture (Boerhaave), with chest pain and surgical emphysema.",
      },
      claims: ["GIP-VOMT-010"],
    },
  ],
  mindMap: [
    { label: "Gut", items: ["Gastroenteritis", "Bowel obstruction", "Gastric outlet obstruction", "Gastroparesis", "Pancreatitis", "Cholecystitis", "Appendicitis"] },
    { label: "Chemical and drugs", items: ["Opioids", "Chemotherapy", "Digoxin toxicity", "Alcohol", "DKA", "Uraemia", "Hypercalcaemia", "Pregnancy and hyperemesis"] },
    { label: "Vestibular", items: ["Labyrinthitis", "Motion sickness", "Meniere disease"] },
    { label: "Central", items: ["Raised intracranial pressure", "Meningitis", "Migraine", "Anxiety"] },
    { label: "Do not miss", items: ["Myocardial infarction", "Sepsis", "Testicular or ovarian torsion"] },
    { label: "Red flags", items: ["Bilious or faeculent", "Haematemesis", "Peritonism", "Headache with neurological signs", "Severe dehydration", "Ketones"] },
    { label: "Antiemetics by mechanism", items: ["Cyclizine (vestibular)", "Ondansetron (5-HT3)", "Metoclopramide (prokinetic, avoid in obstruction)", "Haloperidol (chemical)", "Prochlorperazine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bilious or faeculent vomiting with colicky pain and no flatus", node: "obstruction", presents: ["abdominal-pain", "abdominal-distension", "constipation-presentation"] },
      { text: "Vomiting with diarrhoea and contacts unwell", node: "gut", presents: ["diarrhoea"] },
      { text: "Thirst, polyuria and abdominal pain", node: "chemlab", presents: ["polydipsia-thirst"] },
      { text: "Missed period or known pregnancy", node: "chemlab", presents: ["hyperemesis"] },
      { text: "Room spinning", node: "headache", presents: ["vertigo"] },
      { text: "Headache worse in the morning, drowsiness", node: "headache", presents: ["headache", "decreased-loss-of-consciousness"] },
      { text: "Blood in the vomit after retching", node: "tear", presents: ["haematemesis"] },
      { text: "Ask: medicines (opioids, digoxin), alcohol, cannabis, previous surgery", node: "ctz" },
    ],
    signs: [
      { text: "Tachycardia, dry mucous membranes, reduced urine output", node: "alkalosis", presents: ["dehydration"] },
      { text: "Distension, tinkling bowel sounds, hernia or surgical scars", node: "obstruction" },
      { text: "Peritonism or localised tenderness", node: "gut" },
      { text: "Nystagmus; papilloedema or focal neurology; neck stiffness", node: "headache" },
    ],
    labs: [
      { text: "Low potassium and chloride, raised bicarbonate, raised urea and creatinine", node: "alkalosis", presents: ["electrolyte-abnormalities", "acute-kidney-injury-presentation"] },
      { text: "Raised glucose and ketones, calcium or urea; positive pregnancy test", node: "chemlab" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE with observations, capillary glucose and ketones, urine pregnancy test",
        shows: {
          beginner: "Checks how unwell the person is and rules out high sugar and pregnancy quickly.",
          student: "Identifies shock, sepsis, DKA and pregnancy at the bedside.",
        },
        node: "chemlab",
        claims: ["GIP-VOMT-001", "GIP-VOMT-020"],
      },
      { test: "Venous blood gas, FBC, U&E, CRP, LFTs, amylase or lipase, calcium, magnesium", shows: "Dehydration, electrolyte disturbance, AKI, pancreatitis, hypercalcaemia.", node: "alkalosis", claims: ["GIP-VOMT-020"] },
      { test: "ECG", shows: "Myocardial infarction can present with vomiting; hypokalaemia changes; digoxin effect.", node: "ctz", claims: ["GIP-VOMT-020"] },
    ],
    confirmatory: [
      { test: "CT abdomen and pelvis (abdominal X-ray in some settings)", shows: "Bowel obstruction, its level and cause; other surgical pathology.", node: "obstruction", claims: ["GIP-VOMT-020"] },
      { test: "CT head when headache with neurological signs or reduced consciousness", shows: "Mass, haemorrhage or hydrocephalus.", node: "headache", claims: ["GIP-VOMT-020"] },
    ],
    definitive: [
      { test: "OGD for persistent vomiting with weight loss, dysphagia or haematemesis; gastric emptying study for suspected gastroparesis", shows: "Gastric outlet obstruction, cancer or ulcer; delayed emptying.", node: "gut", claims: ["GIP-VOMT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Resuscitate: IV fluids, replacing potassium as guided by blood results; monitor fluid balance and urine output", claims: ["GIP-VOMT-020"] },
      { action: "Bowel obstruction: nil by mouth, nasogastric tube on free drainage, IV fluids, analgesia, surgical review", claims: ["GIP-VOMT-002", "GIP-VOMT-020"] },
      { action: "Reduced consciousness: recovery position and airway protection to prevent aspiration", claims: ["GIP-VOMT-020"] },
    ],
    firstLine: [
      { action: "Treat the cause (for example DKA protocol, stop the offending drug, treat hypercalcaemia)", claims: ["GIP-VOMT-001", "GIP-VOMT-020"] },
      { action: "Choose an antiemetic by mechanism: cyclizine for vestibular causes, ondansetron after surgery or chemotherapy, haloperidol for chemical causes, metoclopramide for gastric stasis", claims: ["GIP-VOMT-020"] },
    ],
    definitive: [
      { action: "Adhesional obstruction: conservative management first if no signs of strangulation; surgery if strangulation is suspected or it fails to settle", claims: ["GIP-VOMT-020"] },
      { action: "Gastric outlet obstruction: endoscopic assessment, then dilatation, stenting or surgery depending on cause", claims: ["GIP-VOMT-020"] },
    ],
    escalation: [
      { action: "Signs of strangulation, peritonitis or perforation: urgent surgery", claims: ["GIP-VOMT-020"] },
      { action: "Raised intracranial pressure: urgent neurosurgical or neurology discussion", claims: ["GIP-VOMT-020"] },
      { action: "Avoid metoclopramide and haloperidol in Parkinson's disease, and metoclopramide in complete bowel obstruction", claims: ["GIP-VOMT-020"] },
    ],
  },
  reasoning: [
    { answer: "A brainstem reflex that expels harmful stomach contents, fed by gut, blood-borne, vestibular and cortical inputs." },
    { answer: "One of those inputs is triggered: gut irritation or obstruction, toxins or metabolic upset, vestibular disease or raised intracranial pressure." },
    { answer: "Loss of fluid, acid and potassium causes dehydration, metabolic alkalosis and AKI; retching can tear the oesophagus or cause aspiration." },
    { answer: "Its timing and content (bilious, faeculent, blood, morning) and the company it keeps (pain, vertigo, headache, diarrhoea)." },
    { answer: "Most likely: gastroenteritis, drugs, pregnancy. Do not miss: bowel obstruction, DKA, raised intracranial pressure, myocardial infarction, sepsis, hypercalcaemia." },
    { answer: "Bilious or faeculent vomit, haematemesis, peritonism, ketones, headache with neurological signs, shock or severe dehydration." },
    { answer: "Resuscitate and correct electrolytes, find and treat the cause, decompress obstruction, and pick an antiemetic for the mechanism." },
    { answer: "Strangulation, a neurological cause, pregnancy, Parkinson's disease or frailty change the tests, the antiemetic and the urgency." },
  ],
  twist: {
    change: "Instead the patient is a 19-year-old with type 1 diabetes who has vomited for a day, is breathing deeply and has capillary ketones of 4.5 mmol/L.",
    consequence: "Vomiting here is driven by ketoacidosis acting on the chemoreceptor trigger zone, not obstruction: she needs a venous gas and the DKA protocol (fluids, fixed-rate insulin, potassium) rather than a nasogastric tube and CT.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how prolonged vomiting leads to a hypokalaemic, hypochloraemic metabolic alkalosis.",
      prompt: "Include what the kidney does.",
      keyPoints: ["Loss of hydrochloric acid", "Volume depletion", "Aldosterone rises", "Kidney retains sodium, loses potassium and hydrogen ions", "Paradoxical aciduria", "Corrected by saline and potassium"],
      model: "Vomit removes hydrochloric acid and water, raising bicarbonate. Volume depletion activates renin-angiotensin-aldosterone, so the kidney reabsorbs sodium and excretes potassium and hydrogen ions, which worsens hypokalaemia and sustains the alkalosis. Replacing volume, chloride and potassium allows the kidney to excrete bicarbonate.",
      rule: "Lose acid and volume; the kidney trades potassium for sodium.",
    },
    q2: {
      kind: "recognition",
      stem: "A 65-year-old man with an old laparotomy scar has bilious vomiting, colicky pain, distension and has not passed flatus for 36 hours.",
      prompt: "What is the diagnosis and first management?",
      keyPoints: ["Small bowel obstruction", "Adhesions", "Nil by mouth", "Nasogastric decompression", "IV fluids and electrolytes", "Imaging and surgical review"],
      model: "Adhesional small bowel obstruction. Drip and suck: nil by mouth, nasogastric tube, IV fluids with potassium, analgesia, CT and surgical review, watching for strangulation.",
      answerLabel: "Small bowel obstruction",
      rule: "Green vomit, swollen belly, no wind: obstruction.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 6-week-old boy has forceful, non-bilious vomiting after every feed and is hungry straight afterwards.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Pyloric stenosis", why: "Correct. Projectile non-bilious vomiting in a hungry young infant: gastric outlet obstruction." },
        { text: "Malrotation with volvulus", why: "Causes bilious vomiting and is a surgical emergency.", errorType: "discrimination" },
        { text: "Gastroenteritis", why: "Usually with diarrhoea and illness, not persistent projectile vomiting.", errorType: "discrimination" },
        { text: "Raised intracranial pressure", why: "Possible, but other signs would be expected and this pattern fits outlet obstruction.", errorType: "application" },
        { text: "Gastro-oesophageal reflux", why: "Effortless posseting, not forceful projectile vomiting.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Obstruction above the ampulla gives non-bilious vomiting; bile in the vomit points below it.",
      rule: "No bile: above the ampulla.",
    },
    q4: {
      kind: "investigation",
      stem: "A 24-year-old woman presents with two days of vomiting and mild lower abdominal discomfort.",
      lead: "Which bedside test is most important early?",
      options: [
        { text: "Urine pregnancy test (with capillary glucose and ketones)", why: "Correct. Pregnancy, including ectopic, changes everything that follows." },
        { text: "Abdominal X-ray", why: "Not first; radiation and low yield without obstruction features.", errorType: "sequencing" },
        { text: "Serum amylase alone", why: "Pancreatitis is less likely; does not address the commonest important cause.", errorType: "application" },
        { text: "Stool culture", why: "No diarrhoea described.", errorType: "reading" },
        { text: "CT head", why: "No neurological features.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "In women of childbearing age a pregnancy test is a first-line bedside test in vomiting and abdominal pain.",
      rule: "Vomiting woman: test for pregnancy.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old man with Parkinson's disease has nausea and vomiting after surgery.",
      lead: "Which antiemetic is most appropriate?",
      options: [
        { text: "Ondansetron", why: "Correct. A 5-HT3 antagonist that does not block dopamine." },
        { text: "Metoclopramide", why: "Dopamine antagonist; worsens parkinsonism.", errorType: "mechanism" },
        { text: "Haloperidol", why: "Dopamine antagonist; worsens parkinsonism.", errorType: "mechanism" },
        { text: "Prochlorperazine", why: "Dopamine antagonist; avoid in Parkinson's disease.", errorType: "mechanism" },
        { text: "No antiemetic; wait", why: "Vomiting risks dehydration and missed Parkinson's medicines.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Avoid centrally acting dopamine antagonists in Parkinson's disease; domperidone acts peripherally and is an alternative in some settings.",
      rule: "Parkinson's: avoid dopamine blockers.",
    },
  },
  levels: {
    "Brainstem vomiting centre receives inputs from four sources": { beginner: "The brain's vomiting control centre" },
    "Gut irritation or distension signals through the vagus": { beginner: "The gut sends warning signals" },
    "Bilious vomiting, distension, absolute constipation": { beginner: "Green vomit and a blocked bowel" },
    "Blood-borne toxins act on the chemoreceptor trigger zone": { beginner: "Chemicals in the blood trigger it" },
    "Raised glucose and ketones, urea or calcium; positive pregnancy test": { beginner: "Tests find the chemical cause" },
    "Vestibular disturbance or raised intracranial pressure": { beginner: "Ear or brain problems trigger it" },
    "Vomiting with vertigo, or with headache and neurological signs": { beginner: "Spinning, or headache and brain signs" },
    "Dehydration, hypokalaemic metabolic alkalosis, AKI": { beginner: "Dehydration and upset salts" },
    "Mallory-Weiss tear or aspiration": { beginner: "A torn gullet or vomit in the lungs" },
  },
  enquiry: {
    opening: "Some people who use cannabis heavily develop repeated bouts of vomiting relieved by hot showers.",
    questions: [
      {
        question: "Why would cannabis, which can suppress nausea, cause cyclical vomiting in heavy users?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. Long-term heavy use may change how the body's own cannabis-like signals work in the gut and brain.",
          student: "Proposed explanations include downregulation of cannabinoid receptors with chronic exposure and effects on temperature regulation, which might explain relief from hot showers. Stopping cannabis usually resolves the episodes.",
          advanced: "Candidate mechanisms involve CB1 receptor desensitisation and TRPV1 signalling; none is established, and why only some heavy users are affected is unexplained.",
        },
        discriminate: "Measuring receptor function in affected and unaffected heavy users with similar exposure would test the downregulation idea.",
        limits: "Evidence is largely case series; diagnosis relies on history and resolution after stopping.",
        claims: ["GIP-VOMT-010"],
      },
    ],
  },
  sources: [S.ng151, S.jbdsDka, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-VOMT-010", text: "Vomiting centre and its four inputs, chemoreceptor trigger zone outside the blood-brain barrier, bilious versus non-bilious vomiting and the ampulla, causes by mechanism, pathophysiology of hypokalaemic hypochloraemic metabolic alkalosis and paradoxical aciduria, Mallory-Weiss and Boerhaave, antiemetic receptor pharmacology, and proposed mechanisms of cannabinoid hyperemesis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-VOMT-001", text: "Diagnosis: capillary glucose above 11 mmol/L, ketones above 3 mmol/L (or urine ketones ++), venous pH below 7.3 and/or bicarbonate below 15 mmol/L; 0.9% sodium chloride (500 mL over 10 to 15 minutes if SBP below 90, else 1 L over 60 minutes, then 1 L over 2 h, 2 h, 4 h, 4 h, 6 h); FRIII 0.1 units/kg/hour; continue long-acting insulin; potassium by level (over 5.5 nil, 3.5 to 5.5 40 mmol/L, below 3.5 senior review); 10% glucose 125 mL/hour below 14 mmol/L with optional reduction to 0.05 units/kg/hour; targets ketones falling 0.5 mmol/L/hour, bicarbonate rising and glucose falling 3 mmol/L/hour; precipitant investigations; LMWH thromboprophylaxis; resolution ketones below 0.6 mmol/L and pH above 7.3; stop FRIII 30 minutes after subcutaneous insulin; specialist team review; paediatric (BSPED) protocol for those under paediatric care. NICE NG17 agrees: isotonic saline, IV insulin infusion, glucose-containing fluids at 10 to 15 mmol/L, early potassium, no routine bicarbonate or phosphate.", source: "jbds-dka-2023", locator: "JBDS 02 single page treatment pathway (March 2023, updated), boxes 1 to 6; NICE NG17 recommendations 1.10.2 to 1.10.12", review: "unreviewed" },
    { id: "GIP-VOMT-002", text: "Acute left-sided large bowel obstruction: consider stenting if palliative; offer stenting or emergency surgery if potentially curative treatment is suitable.", source: "nice-ng151", locator: "Recommendations 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GIP-VOMT-020", text: "ABCDE, capillary glucose and ketones, pregnancy test, venous gas and bloods, ECG; CT abdomen for obstruction and CT head for neurological features; OGD and gastric emptying for persistent symptoms; IV fluids with potassium; nil by mouth and nasogastric decompression for obstruction with surgical review; antiemetic choice by mechanism; avoid metoclopramide in complete obstruction and dopamine antagonists in Parkinson's disease; conservative then surgical management of adhesional obstruction. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
