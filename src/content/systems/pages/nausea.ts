import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Nausea (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const nausea: TopicPage = {
  slug: "nausea",
  vignette: {
    text:
      "A 67-year-old woman has felt sick for a week and vomited twice today. She was started on morphine for back pain from bone metastases ten days ago. She is constipated, thirsty and more drowsy than usual. She takes no other new medicines. Her abdomen is soft and not distended, with normal bowel sounds.",
    question: "What is causing her nausea, and what should be done first?",
    reveal:
      "Nausea from chemical stimulation of the chemoreceptor trigger zone, with two likely culprits: the new opioid and hypercalcaemia from bone metastases (thirst, constipation and drowsiness fit both). Check calcium, renal function and glucose, look for bowel obstruction, rehydrate, and choose an antiemetic that acts on the trigger zone, such as haloperidol or metoclopramide, while treating any hypercalcaemia.",
  },
  summary: {
    beginner:
      "Nausea is the unpleasant feeling of being about to be sick. It is a warning signal from the brain, which gets messages from the gut, the balance organs, the blood and the brain itself. Common causes are stomach bugs, medicines, pregnancy and motion sickness. Nausea with severe pain, a swollen tummy, headache or confusion can signal something serious.",
    student:
      "Nausea: a subjective urge to vomit, generated when the brainstem vomiting centre (nucleus tractus solitarius and related nuclei) is activated. Four input pathways: the chemoreceptor trigger zone in the area postrema (drugs such as opioids and chemotherapy, uraemia, hypercalcaemia, ketoacidosis, pregnancy hormones), gut vagal afferents via 5-HT3 receptors (gastroenteritis, obstruction, gastroparesis, gut distension), the vestibular system (motion sickness, labyrinthitis, Ménière disease) and the cortex and raised intracranial pressure (anxiety, smells, meningitis, tumours). The history and a few tests (pregnancy test, urea and electrolytes, calcium, glucose and ketones) find most causes. Antiemetic choice follows the mechanism: cyclizine (vestibular, raised intracranial pressure), metoclopramide (gastric stasis; avoid in complete obstruction), haloperidol (chemical causes), ondansetron (chemotherapy, postoperative).",
    advanced:
      "Each input uses dominant receptors: dopamine D2 and 5-HT3 at the chemoreceptor trigger zone, 5-HT3 on gut vagal afferents, histamine H1 and muscarinic receptors in the vestibular pathway, and neurokinin-1 receptors at the final common pathway. Antiemetics that target the wrong pathway fail, and many causes act through more than one input, which is why combinations are used. Metoclopramide and dopamine antagonists can cause extrapyramidal reactions, especially in the young.",
  },
  normal: {
    beginner: "Nausea is a protective alarm. If something harmful is swallowed, the brain makes you feel sick so you stop eating and may vomit it out.",
    student:
      "The area postrema lies outside the blood-brain barrier and samples blood and cerebrospinal fluid for toxins. Gut enterochromaffin cells release serotonin onto vagal afferents when the mucosa is irritated or stretched. The vestibular nuclei signal motion mismatch. All converge on the vomiting centre, which coordinates salivation, gastric relaxation, retching and vomiting.",
    advanced: "Nausea is a conscious sensation involving cortical processing, whereas vomiting is a brainstem motor reflex; drugs can suppress one more than the other.",
  },
  keyPoints: [
    "Four inputs: chemoreceptor trigger zone, gut, vestibular system, cortex and raised intracranial pressure.",
    "Always do a pregnancy test in a woman of childbearing age.",
    "Check urea and electrolytes, calcium, glucose and ketones; review medicines.",
    "Nausea with abdominal distension and absolute constipation: bowel obstruction; avoid prokinetics.",
    "Match the antiemetic to the mechanism.",
  ],
  mechanism: [
    {
      id: "centre",
      kind: "trigger",
      label: "Brainstem vomiting centre integrates warning signals",
      why: {
        beginner: "A control area in the brainstem listens for signs of poison or trouble and produces the feeling of sickness.",
        student: "Nucleus tractus solitarius and nearby nuclei receive inputs from the chemoreceptor trigger zone, vagus, vestibular nuclei and cortex.",
      },
      claims: ["GIP-NAU-010"],
    },
    {
      id: "ctz",
      kind: "process",
      label: "Chemical: drugs, toxins and metabolic upset hit the trigger zone",
      from: [{ id: "centre", verb: "is activated when blood-borne chemicals reach", type: "causes" }],
      predict: "Why does a raised calcium or urea make people feel sick?",
      why: {
        beginner: "Some medicines and chemical imbalances in the blood are detected by a sensor in the brain.",
        student: "Area postrema (outside the blood-brain barrier, D2 and 5-HT3 receptors): opioids, chemotherapy, digoxin, alcohol, uraemia, hypercalcaemia, diabetic ketoacidosis, pregnancy.",
      },
      claims: ["GIP-NAU-010"],
    },
    {
      id: "gut",
      kind: "process",
      label: "Gut: irritation or stretch fires vagal afferents",
      from: [{ id: "centre", verb: "is activated when the gut sends", type: "causes" }],
      why: {
        beginner: "An upset, blocked or stretched gut sends warning messages along nerves to the brain.",
        student: "Serotonin from enterochromaffin cells acts on 5-HT3 receptors on vagal afferents: gastroenteritis, gastritis, bowel obstruction, gastroparesis, constipation, biliary and pancreatic disease, myocardial infarction (inferior).",
      },
      claims: ["GIP-NAU-010"],
    },
    {
      id: "vestibular",
      kind: "process",
      label: "Vestibular: balance mismatch",
      from: [{ id: "centre", verb: "is activated when the inner ear sends", type: "causes" }],
      why: {
        beginner: "When the balance organs and eyes disagree, as in a moving car, the brain feels sick.",
        student: "H1 and muscarinic pathways: motion sickness, vestibular neuritis, labyrinthitis, Ménière disease, BPPV. Nausea comes with vertigo and movement worsens it.",
      },
      claims: ["GIP-NAU-010"],
    },
    {
      id: "cortical",
      kind: "process",
      label: "Cortical or raised intracranial pressure",
      from: [{ id: "centre", verb: "is activated from above by", type: "causes" }],
      why: {
        beginner: "Worry, bad smells or pressure inside the skull can also make people feel sick.",
        student: "Anxiety, pain, anticipatory nausea; raised intracranial pressure (tumour, bleed, meningitis) with headache worse on lying, early-morning vomiting and papilloedema.",
      },
      claims: ["GIP-NAU-010"],
    },
    {
      id: "nausea",
      kind: "symptom",
      label: "Nausea, with clues to the pathway",
      from: [
        { id: "ctz", verb: "with drug or metabolic clues gives", type: "causes" },
        { id: "gut", verb: "with pain, distension or diarrhoea gives", type: "causes" },
        { id: "vestibular", verb: "with vertigo gives", type: "causes" },
        { id: "cortical", verb: "with headache or anxiety gives", type: "causes" },
      ],
      why: {
        beginner: "What comes with the nausea points to its cause.",
        student: "Timing with meals or drugs, vertigo, headache, abdominal pain, bowel habit, last menstrual period and associated symptoms localise the input.",
      },
      claims: ["GIP-NAU-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Pregnancy test, urea and electrolytes, calcium, glucose and ketones",
      from: [{ id: "nausea", verb: "is explained by", type: "reveals" }],
      why: {
        beginner: "Simple tests find pregnancy, kidney problems, high calcium and high sugar.",
        student: "Urine or serum hCG, urea and creatinine, sodium and potassium, calcium, glucose and ketones, liver function, amylase or lipase if pain; drug levels (digoxin, lithium) if relevant; ECG if cardiac features.",
      },
      claims: ["GIP-NAU-020"],
    },
    {
      id: "dehydration",
      kind: "complication",
      label: "Dehydration, hypokalaemia and metabolic alkalosis",
      from: [{ id: "nausea", verb: "with vomiting leads to", type: "risk" }],
      why: {
        beginner: "Being sick for a long time dries people out and upsets their salts.",
        student: "Loss of gastric acid and fluid causes hypochloraemic, hypokalaemic metabolic alkalosis and pre-renal acute kidney injury.",
      },
      claims: ["GIP-NAU-010"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "A serious cause missed",
      from: [
        { id: "gut", verb: "may hide obstruction or myocardial infarction:", type: "risk" },
        { id: "cortical", verb: "may hide raised intracranial pressure:", type: "risk" },
      ],
      why: {
        beginner: "Nausea can be the first sign of a blocked bowel, a heart attack or swelling in the brain.",
        student: "Bowel obstruction, inferior myocardial infarction, diabetic ketoacidosis, raised intracranial pressure, ectopic pregnancy and sepsis can all present with nausea.",
      },
      claims: ["GIP-NAU-010"],
    },
  ],
  mindMap: [
    { label: "Chemical", items: ["Opioids", "Chemotherapy", "Digoxin toxicity", "Alcohol", "Uraemia", "Hypercalcaemia", "Diabetic ketoacidosis", "Pregnancy"] },
    { label: "Gut", items: ["Gastroenteritis", "Bowel obstruction", "Gastroparesis", "Constipation", "Biliary colic and pancreatitis", "Hepatitis"] },
    { label: "Vestibular", items: ["Motion sickness", "Vestibular neuritis", "Ménière disease", "BPPV"] },
    { label: "Central", items: ["Raised intracranial pressure", "Migraine", "Meningitis", "Anxiety", "Anticipatory nausea"] },
    { label: "Red flags", items: ["Abdominal distension and absolute constipation", "Severe headache or confusion", "Chest pain", "Ketones with high glucose", "Positive pregnancy test with pain", "Weight loss"] },
    { label: "Antiemetics by mechanism", items: ["Cyclizine", "Metoclopramide", "Haloperidol", "Ondansetron", "Prochlorperazine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset, timing with meals or drugs, vomiting, last menstrual period", node: "nausea", presents: ["vomiting"], claims: ["GIP-NAU-010"] },
      { text: "Missed period or possible pregnancy", node: "ctz", presents: ["hyperemesis"] },
      { text: "Vertigo, worse with head movement", node: "vestibular", presents: ["vertigo", "dizziness"] },
      { text: "Headache worse lying down or in the morning, confusion", node: "cortical", presents: ["headache", "confusion-acute-and-chronic"] },
      { text: "Abdominal pain, distension, no stool or flatus", node: "gut", presents: ["abdominal-pain", "abdominal-distension", "constipation-presentation"] },
      { text: "Diarrhoea and fever after a food exposure", node: "gut", presents: ["diarrhoea", "fever"] },
      { text: "New medicines, alcohol, thirst and polyuria", node: "ctz", presents: ["polydipsia-thirst"] },
    ],
    signs: [
      { text: "Dry mucous membranes, tachycardia, postural hypotension", node: "dehydration", presents: ["dehydration"] },
      { text: "Distended abdomen with tinkling bowel sounds or hernia", node: "missed" },
      { text: "Nystagmus", node: "vestibular" },
      { text: "Papilloedema or neck stiffness", node: "missed" },
      { text: "Ketotic breath and deep breathing", node: "ctz" },
    ],
    labs: [
      { text: "Positive pregnancy test", node: "tests" },
      { text: "Raised calcium, urea or glucose with ketones", node: "tests", presents: ["electrolyte-abnormalities"] },
      { text: "Low potassium and chloride with raised bicarbonate after prolonged vomiting", node: "dehydration" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, medicine review, observations, abdominal and neurological examination",
        shows: {
          beginner: "The story and examination point to which signal is making the person sick.",
          student: "Identifies the pathway, red flags and dehydration; drug causes are common and easily missed.",
        },
        node: "nausea",
        claims: ["GIP-NAU-020"],
      },
      { test: "Pregnancy test, urea and electrolytes, calcium, glucose and ketones, liver function", shows: "Pregnancy, kidney injury, electrolyte and metabolic causes.", node: "tests", claims: ["GIP-NAU-002", "GIP-NAU-020"] },
    ],
    confirmatory: [
      { test: "ECG and troponin if chest or epigastric discomfort in an at-risk patient", shows: "Myocardial infarction presenting with nausea.", node: "missed", claims: ["GIP-NAU-020"] },
      { test: "Abdominal X-ray or CT if obstruction is suspected", shows: "Dilated bowel loops and the level of obstruction.", node: "missed", claims: ["GIP-NAU-020"] },
    ],
    definitive: [
      { test: "CT head if raised intracranial pressure is suspected; upper GI endoscopy or gastric emptying study for persistent unexplained symptoms", shows: "Space-occupying lesion or bleed; mucosal disease or gastroparesis.", node: "cortical", claims: ["GIP-NAU-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat dehydration and electrolyte loss with oral or intravenous fluids and potassium replacement", claims: ["GIP-NAU-020"] },
      { action: "Suspected obstruction: nil by mouth, nasogastric decompression, surgical review; avoid prokinetics such as metoclopramide", claims: ["GIP-NAU-020"] },
    ],
    firstLine: [
      { action: "Treat or remove the cause: stop or reduce offending drugs, treat hypercalcaemia, ketoacidosis or infection", claims: ["GIP-NAU-020"] },
      { action: "Choose an antiemetic by mechanism: cyclizine for vestibular causes or raised intracranial pressure; metoclopramide for gastric stasis; haloperidol for chemical causes; ondansetron for chemotherapy and postoperative nausea", claims: ["GIP-NAU-020"] },
    ],
    definitive: [
      { action: "Pregnancy: dietary advice, then antiemetics considered safe in pregnancy; assess severity for hyperemesis gravidarum", claims: ["GIP-NAU-001", "GIP-NAU-020"] },
    ],
    escalation: [
      { action: "Refer urgently for red flags (obstruction, raised intracranial pressure, myocardial infarction, ketoacidosis); combine antiemetics acting on different pathways if one fails", claims: ["GIP-NAU-020"] },
    ],
  },
  reasoning: [
    { answer: "Nausea is a protective alarm generated by the brainstem vomiting centre from four inputs." },
    { answer: "The trigger zone senses chemicals, the gut sends vagal signals, the vestibular system signals mismatch, or the cortex and raised pressure act from above." },
    { answer: "Reduced intake and vomiting cause dehydration, hypokalaemia and alkalosis; a serious underlying cause may be missed." },
    { answer: "Nausea with features of its pathway: drug or metabolic clues, abdominal symptoms, vertigo or headache." },
    { answer: "Common: gastroenteritis, drugs, pregnancy, motion sickness, migraine. Dangerous: obstruction, myocardial infarction, ketoacidosis, raised intracranial pressure, ectopic pregnancy." },
    { answer: "Distension with absolute constipation, severe headache or confusion, chest pain, high glucose with ketones, pregnancy with pain." },
    { answer: "Rehydrate, find and treat the cause, and choose an antiemetic that acts on the responsible pathway." },
    { answer: "Pregnancy, obstruction, Parkinson disease (avoid dopamine antagonists that cross into the brain) and palliative care change the antiemetic choice." },
  ],
  twist: {
    change: "A 22-year-old with type 1 diabetes has nausea and abdominal pain for a day. She has stopped her insulin because she is not eating. Capillary glucose is 24 mmol/L with ketones.",
    consequence: "Diabetic ketoacidosis: an emergency managed with intravenous fluids, fixed-rate insulin and potassium, not antiemetics alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why opioids and hypercalcaemia cause nausea, and why cyclizine might not be the best antiemetic for them.",
      prompt: "Which input to the vomiting centre do they act on?",
      keyPoints: ["Area postrema lies outside the blood-brain barrier", "Senses blood-borne chemicals", "Dopamine D2 receptors dominate", "Haloperidol or metoclopramide target D2; cyclizine targets H1 (vestibular)"],
      model: "Opioids and raised calcium are detected by the chemoreceptor trigger zone in the area postrema, which lies outside the blood-brain barrier and signals through dopamine D2 receptors to the vomiting centre. A D2 antagonist such as haloperidol targets this pathway; cyclizine acts mainly on H1 and muscarinic receptors in the vestibular pathway, so it is less suited.",
      rule: "Chemical nausea: block the trigger zone.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old man has nausea, vomiting, a distended abdomen and has not passed stool or wind for two days. He has an old laparotomy scar.",
      prompt: "What is the dangerous cause and which antiemetic should be avoided?",
      keyPoints: ["Distension and absolute constipation", "Previous surgery: adhesions", "Small bowel obstruction", "Avoid metoclopramide"],
      model: "Bowel obstruction, probably from adhesions. Keep nil by mouth, pass a nasogastric tube, give fluids and get a surgical review. Avoid metoclopramide, which increases gut motility against the obstruction.",
      answerLabel: "Bowel obstruction",
      rule: "Obstruction: decompress, do not push.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old has sudden severe vertigo, nausea and vomiting with horizontal nystagmus after a cold. Hearing is normal and the neurological examination is otherwise normal.",
      lead: "What is the most likely cause of the nausea?",
      options: [
        { text: "Vestibular neuritis", why: "Correct. Acute vertigo with nausea after a viral illness, normal hearing." },
        { text: "Raised intracranial pressure", why: "Headache and papilloedema would be expected.", errorType: "discrimination" },
        { text: "Gastroenteritis", why: "Does not cause nystagmus or vertigo.", errorType: "reading" },
        { text: "Opioid toxicity", why: "No opioid exposure.", errorType: "reading" },
        { text: "Labyrinthitis", why: "Labyrinthitis also affects hearing.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Vertigo-led nausea points to the vestibular pathway; normal hearing favours vestibular neuritis over labyrinthitis. Posterior circulation stroke must be considered when features are atypical.",
      rule: "Vertigo first, nausea second: vestibular.",
    },
    q4: {
      kind: "investigation",
      stem: "A 27-year-old woman has had nausea and vomiting for a week. She has no abdominal pain and her observations are normal.",
      lead: "Which test should be done first?",
      options: [
        { text: "Pregnancy test", why: "Correct. A common, easily missed cause that changes management." },
        { text: "CT head", why: "No neurological features.", errorType: "threshold" },
        { text: "Upper GI endoscopy", why: "Not first without red flags.", errorType: "sequencing" },
        { text: "Gastric emptying study", why: "For persistent unexplained symptoms, not first.", errorType: "sequencing" },
        { text: "Abdominal ultrasound", why: "No pain or signs to direct it.", errorType: "application" },
      ],
      correct: 0,
      explanation: "In any woman of childbearing age with nausea, check for pregnancy first.",
      rule: "Nausea in a woman of childbearing age: pregnancy test.",
    },
    q5: {
      kind: "management",
      stem: "A man with known Parkinson disease is nauseated after surgery.",
      lead: "Which antiemetic is most appropriate?",
      options: [
        { text: "Ondansetron", why: "Correct. A 5-HT3 antagonist without dopamine blockade." },
        { text: "Metoclopramide", why: "Central dopamine blockade worsens parkinsonism.", errorType: "knowledge" },
        { text: "Haloperidol", why: "Strong D2 antagonist; worsens parkinsonism.", errorType: "knowledge" },
        { text: "Prochlorperazine", why: "Phenothiazine D2 antagonist; worsens parkinsonism.", errorType: "knowledge" },
        { text: "No antiemetic; wait for it to settle", why: "Postoperative nausea should be treated.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Avoid dopamine antagonists that cross the blood-brain barrier in Parkinson disease; domperidone or a 5-HT3 antagonist are alternatives.",
      rule: "Parkinson disease: no metoclopramide or haloperidol.",
      safetyCritical: true,
    },
  },
  levels: {
    "Brainstem vomiting centre integrates warning signals": { beginner: "A brain area makes you feel sick" },
    "Chemical: drugs, toxins and metabolic upset hit the trigger zone": { beginner: "Medicines or blood chemicals trigger it" },
    "Gut: irritation or stretch fires vagal afferents": { beginner: "An upset or blocked gut signals the brain" },
    "Vestibular: balance mismatch": { beginner: "Balance organs signal motion" },
    "Cortical or raised intracranial pressure": { beginner: "Worry or pressure in the head" },
    "Nausea, with clues to the pathway": { beginner: "Feeling sick, with other clues" },
    "Pregnancy test, urea and electrolytes, calcium, glucose and ketones": { beginner: "Simple blood and urine tests" },
    "Dehydration, hypokalaemia and metabolic alkalosis": { beginner: "Drying out and losing salts" },
    "A serious cause missed": { beginner: "A serious cause can hide behind nausea" },
  },
  enquiry: {
    opening: "Ondansetron is very effective for nausea after chemotherapy but often does little for motion sickness.",
    questions: [
      {
        question: "Why does an antiemetic that works well in one situation fail in another?",
        status: "established",
        answer: {
          beginner: "Different causes send their warning through different routes, and each medicine blocks only some routes.",
          student: "Chemotherapy releases serotonin from gut enterochromaffin cells onto 5-HT3 receptors on vagal afferents, which ondansetron blocks. Motion sickness travels through vestibular H1 and muscarinic pathways, which ondansetron does not block, so antihistamines and hyoscine work better.",
          advanced: "Delayed chemotherapy-induced nausea relies more on substance P at neurokinin-1 receptors, which is why NK1 antagonists add benefit; the pathway map is a useful simplification of overlapping networks.",
        },
        discriminate: "Compare antiemetics head to head in provoked motion sickness and in chemotherapy with the same outcome measures.",
        limits: "Nausea is subjective and placebo responses are large, so trials need careful blinding.",
        claims: ["GIP-NAU-010"],
      },
    ],
  },
  sources: [S.jbdsDka, S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-NAU-010", text: "The vomiting centre and its four inputs (chemoreceptor trigger zone in the area postrema, gut vagal afferents and 5-HT3, vestibular H1 and muscarinic pathways, cortex and raised intracranial pressure) with their receptors; causes in each group; dehydration and hypochloraemic hypokalaemic alkalosis from vomiting; serious causes presenting with nausea; antiemetic pharmacology by receptor, including extrapyramidal effects and NK1 antagonists. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-NAU-001", text: "NICE NG201: reassure that mild to moderate nausea and vomiting are common and usually settle by 16 to 20 weeks; suggest ginger for those preferring a non-drug option; offer an antiemetic chosen with the woman (NICE table 1 sets out the options); for moderate to severe symptoms consider intravenous fluids, ideally as an outpatient, and acupressure as an adjunct; consider inpatient care if vomiting is severe and not responding, including hyperemesis gravidarum, following the RCOG guideline, and assess venous thromboembolism risk after any admission.", source: "nice-ng201", locator: "Recommendations 1.4.1 to 1.4.7", review: "unreviewed" },
    { id: "GIP-NAU-002", text: "Diagnosis: capillary glucose above 11 mmol/L, ketones above 3 mmol/L (or urine ketones ++), venous pH below 7.3 and/or bicarbonate below 15 mmol/L; 0.9% sodium chloride (500 mL over 10 to 15 minutes if SBP below 90, else 1 L over 60 minutes, then 1 L over 2 h, 2 h, 4 h, 4 h, 6 h); FRIII 0.1 units/kg/hour; continue long-acting insulin; potassium by level (over 5.5 nil, 3.5 to 5.5 40 mmol/L, below 3.5 senior review); 10% glucose 125 mL/hour below 14 mmol/L with optional reduction to 0.05 units/kg/hour; targets ketones falling 0.5 mmol/L/hour, bicarbonate rising and glucose falling 3 mmol/L/hour; precipitant investigations; LMWH thromboprophylaxis; resolution ketones below 0.6 mmol/L and pH above 7.3; stop FRIII 30 minutes after subcutaneous insulin; specialist team review; paediatric (BSPED) protocol for those under paediatric care. NICE NG17 agrees: isotonic saline, IV insulin infusion, glucose-containing fluids at 10 to 15 mmol/L, early potassium, no routine bicarbonate or phosphate.", source: "jbds-dka-2023", locator: "JBDS 02 single page treatment pathway (March 2023, updated), boxes 1 to 6; NICE NG17 recommendations 1.10.2 to 1.10.12", review: "unreviewed" },
    { id: "GIP-NAU-020", text: "History, medicine review and examination; pregnancy test, urea and electrolytes, calcium, glucose and ketones, liver function; ECG and troponin when relevant; imaging for suspected obstruction or raised intracranial pressure; endoscopy or gastric emptying for persistent symptoms; fluid and potassium replacement; nil by mouth, nasogastric decompression and no prokinetics in obstruction; treating the cause; mechanism-based antiemetic choice; nausea in pregnancy; urgent referral for red flags; combining antiemetics. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
