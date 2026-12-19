import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abdominal pain, acute and chronic (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const abdominalPain: TopicPage = {
  slug: "abdominal-pain",
  vignette: {
    text:
      "A 19-year-old student has had a vague ache around her umbilicus since yesterday evening. This morning it has moved to the lower right side and is sharp, worse when she coughs or the car goes over a bump. She has vomited once and does not want to eat. Her temperature is 37.9 °C and she is tender with guarding in the right iliac fossa. Her last period was five weeks ago.",
    question: "Why has the pain moved, what must be excluded first, and what are the first steps?",
    reveal:
      "Migratory pain from the umbilicus to the right iliac fossa suggests appendicitis: the early pain is visceral, the later sharp pain is from the inflamed parietal peritoneum. A pregnancy test comes first, because a late period with right iliac fossa pain could be an ectopic pregnancy. Then bloods, analgesia, fluids, nil by mouth and surgical review.",
  },
  summary: {
    beginner:
      "Tummy pain has many causes, from trapped wind to emergencies. Where it is, how it started, what it feels like and whether moving makes it worse all help. A pregnancy test, blood tests and a careful examination come first, and strong painkillers are fine.",
    student:
      "Abdominal pain: visceral pain is dull, poorly localised and midline by embryological origin (foregut epigastric, midgut periumbilical, hindgut suprapubic); parietal pain is sharp, localised and worse with movement; colic comes in waves from an obstructed tube. Exclude the extra-abdominal and the deadly first: ruptured aortic aneurysm, ectopic pregnancy, mesenteric ischaemia, perforation, myocardial infarction, diabetic ketoacidosis. Initial: observations, pregnancy test, urinalysis, FBC, U&E, LFT, CRP, amylase or lipase, lactate, venous gas, ECG; erect chest X-ray for perforation; CT abdomen and pelvis for most adults with an unclear surgical abdomen. Give analgesia early. Chronic pain: think irritable bowel syndrome, coeliac disease, inflammatory bowel disease, and red flags for cancer.",
    advanced:
      "Early analgesia, including opioids, does not mask surgical signs in a way that worsens diagnosis. Pain out of proportion to examination is the classic clue to mesenteric ischaemia because the visceral peritoneum signals ischaemia before the parietal peritoneum is involved. Older and immunosuppressed patients and those on steroids may show little peritonism despite perforation.",
  },
  normal: {
    beginner: "The gut does not feel cuts or burns, but it does feel stretching, cramping and loss of blood supply.",
    student:
      "Visceral afferents travel with sympathetic nerves and enter the cord bilaterally at the segment of the organ's embryological origin, so visceral pain is midline. Parietal peritoneum is supplied by somatic nerves and localises precisely.",
    advanced: "Convergence of visceral and somatic afferents on the same dorsal horn neurones produces referred pain (for example diaphragmatic irritation felt at the shoulder tip).",
  },
  keyPoints: [
    "Pregnancy test in anyone who could be pregnant.",
    "Visceral pain is midline and vague; parietal pain is sharp and localised.",
    "Pain out of proportion to signs: think mesenteric ischaemia.",
    "Older patient, back pain, collapse: think ruptured aortic aneurysm.",
    "Give analgesia early; it does not hide the diagnosis.",
  ],
  mechanism: [
    {
      id: "afferents",
      kind: "trigger",
      label: "Visceral and parietal nerves sense stretch, inflammation and ischaemia",
      why: {
        beginner: "The gut senses stretching and lack of blood; the lining of the belly senses sharp, local pain.",
        student: "Visceral afferents respond to distension, traction, inflammation and ischaemia; parietal peritoneum to inflammation and movement.",
      },
      claims: ["GIP-AP-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Inflammation spreads to the parietal peritoneum",
      from: [{ id: "afferents", verb: "in an inflamed organ,", type: "causes" }],
      predict: "Why does appendicitis pain start around the umbilicus and move to the right iliac fossa?",
      why: {
        beginner: "Pain starts vague in the middle, then becomes sharp over the sore organ when its lining is irritated.",
        student: "Appendicitis, cholecystitis, diverticulitis, pancreatitis: visceral pain first, then localised parietal pain with guarding when the overlying peritoneum is involved.",
      },
      claims: ["GIP-AP-010"],
    },
    {
      id: "colic",
      kind: "process",
      label: "A blocked tube contracts against an obstruction",
      from: [{ id: "afferents", verb: "in a blocked tube,", type: "causes" }],
      why: {
        beginner: "Muscle squeezes hard against a blockage, causing waves of pain that make people restless.",
        student: "Renal colic, biliary colic, small bowel obstruction. Restless patient, pain in waves. Biliary colic is often constant despite its name.",
      },
      claims: ["GIP-AP-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Blood supply to bowel or vessel fails",
      from: [{ id: "afferents", verb: "when perfusion fails,", type: "causes" }],
      why: {
        beginner: "Gut starved of blood hurts badly before the tummy becomes tender.",
        student: "Mesenteric ischaemia (atrial fibrillation, vascular disease), strangulated hernia, volvulus, ruptured or leaking aortic aneurysm.",
      },
      claims: ["GIP-AP-010"],
    },
    {
      id: "extra",
      kind: "process",
      label: "Pain from outside the gut",
      from: [{ id: "afferents", verb: "via shared nerve roots,", type: "causes" }],
      why: {
        beginner: "Problems in the heart, lungs, pelvis or blood chemistry can feel like tummy pain.",
        student: "Ectopic pregnancy, ovarian torsion, pyelonephritis, inferior myocardial infarction, lower lobe pneumonia, diabetic ketoacidosis, hypercalcaemia, testicular torsion.",
      },
      claims: ["GIP-AP-010"],
    },
    {
      id: "peritonism",
      kind: "sign",
      label: "Site, guarding, rebound and lying still",
      from: [
        { id: "inflammation", verb: "shows as", type: "reveals" },
        { id: "colic", verb: "contrasts with restlessness in", type: "reveals" },
      ],
      why: {
        beginner: "People with an inflamed lining lie still; people with colic cannot get comfortable.",
        student: "Peritonitis: lying still, pain on coughing, guarding, rebound or percussion tenderness. Generalised rigidity suggests perforation.",
      },
      claims: ["GIP-AP-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Pregnancy test, lactate, amylase and imaging",
      from: [
        { id: "ischaemia", verb: "is suggested by a raised lactate in", type: "reveals" },
        { id: "extra", verb: "is excluded by tests for", type: "reveals" },
      ],
      why: {
        beginner: "Simple tests quickly rule in or out the dangerous causes.",
        student: "Positive pregnancy test changes the pathway; raised lactate suggests ischaemia; lipase or amylase pancreatitis; ECG for infarction; free air under the diaphragm for perforation.",
      },
      claims: ["GIP-AP-010", "GIP-AP-020"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Perforation, peritonitis and sepsis",
      from: [
        { id: "inflammation", verb: "if untreated progresses to", type: "risk" },
        { id: "ischaemia", verb: "leads to gangrene and", type: "risk" },
      ],
      why: {
        beginner: "An inflamed or starved organ can burst and spill infection around the belly.",
        student: "Generalised peritonitis, septic shock and multi-organ failure; needs resuscitation, antibiotics and source control.",
      },
      claims: ["GIP-AP-010"],
    },
    {
      id: "haemorrhage",
      kind: "complication",
      label: "Internal bleeding and shock",
      from: [{ id: "extra", verb: "with a ruptured ectopic or aneurysm causes", type: "risk" }],
      why: "Ruptured ectopic pregnancy and ruptured aortic aneurysm cause rapid haemorrhagic shock and need immediate senior and surgical input.",
      claims: ["GIP-AP-010"],
    },
  ],
  mindMap: [
    { label: "Inflammatory", items: ["Appendicitis", "Cholecystitis", "Diverticulitis", "Pancreatitis", "Inflammatory bowel disease"] },
    { label: "Obstructive and colicky", items: ["Renal colic", "Biliary colic", "Small bowel obstruction", "Large bowel obstruction"] },
    { label: "Vascular", items: ["Mesenteric ischaemia", "Ruptured aortic aneurysm", "Strangulated hernia", "Volvulus"] },
    { label: "Outside the gut", items: ["Ectopic pregnancy", "Ovarian torsion", "Pyelonephritis", "Myocardial infarction", "Lower lobe pneumonia", "Diabetic ketoacidosis"] },
    { label: "Chronic", items: ["Irritable bowel syndrome", "Peptic ulcer", "Coeliac disease", "Chronic pancreatitis", "Malignancy"] },
    { label: "Key tests", items: ["Pregnancy test", "Urinalysis", "Lactate", "Lipase or amylase", "ECG", "Erect chest X-ray", "CT abdomen and pelvis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Periumbilical pain moving to the right iliac fossa", node: "inflammation", claims: ["GIP-AP-010"] },
      { text: "Waves of severe loin-to-groin pain, unable to keep still", node: "colic", presents: ["loin-pain"] },
      { text: "Vomiting, distension and no flatus", node: "colic", presents: ["vomiting", "abdominal-distension", "constipation-presentation"] },
      { text: "Severe pain with few signs in someone with atrial fibrillation", node: "ischaemia" },
      { text: "Missed period, pelvic pain or shoulder-tip pain", node: "extra", presents: ["pelvic-pain"] },
      { text: "Recurrent pain relieved by defecation with bloating", node: "afferents", presents: ["bowel-habit-change"] },
    ],
    signs: [
      { text: "Guarding, rebound and pain on coughing", node: "peritonism" },
      { text: "Rigid abdomen", node: "sepsis" },
      { text: "Tachycardia, hypotension or pallor", node: "haemorrhage", presents: ["shock-presentation", "low-blood-pressure"] },
      { text: "Pulsatile abdominal mass", node: "ischaemia", presents: ["abdominal-mass"] },
      { text: "Jaundice or fever", node: "inflammation", presents: ["jaundice", "fever"] },
    ],
    labs: [
      { text: "Positive pregnancy test", node: "extra" },
      { text: "Raised lactate", node: "ischaemia" },
      { text: "Raised CRP and white cells", node: "inflammation" },
      { text: "Raised lipase or amylase", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations, pregnancy test, urinalysis, capillary glucose and ketones, ECG",
        shows: {
          beginner: "Quick bedside tests catch pregnancy, infection, diabetes problems and heart attacks.",
          student: "Exclude pregnancy, urinary infection or stones, diabetic ketoacidosis and inferior myocardial infarction early.",
        },
        node: "extra",
        claims: ["GIP-AP-001", "GIP-AP-020"],
      },
      { test: "FBC, U&E, LFT, CRP, lipase or amylase, calcium, venous gas with lactate, group and save", shows: "Inflammation, pancreatitis, biliary disease, ischaemia and readiness for theatre.", node: "tests", claims: ["GIP-AP-020"] },
    ],
    confirmatory: [
      { test: "Erect chest X-ray", shows: "Free air under the diaphragm in perforation.", node: "sepsis", claims: ["GIP-AP-020"] },
      { test: "Ultrasound", shows: "Gallstones and cholecystitis, pelvic pathology, free fluid; bedside aortic scan in suspected aneurysm.", node: "inflammation", claims: ["GIP-AP-020"] },
    ],
    definitive: [
      { test: "CT abdomen and pelvis (CT angiography if ischaemia suspected; non-contrast CT for renal colic)", shows: "Defines most surgical causes in adults.", node: "ischaemia", claims: ["GIP-AP-002", "GIP-AP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE; large-bore access, fluids and blood if shocked; sepsis bundle if septic; early senior and surgical or gynaecology review", claims: ["GIP-AP-003", "GIP-AP-020"] },
      { action: "Analgesia early, including opioids if needed, with an antiemetic; nil by mouth if surgery is possible", claims: ["GIP-AP-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: antibiotics for intra-abdominal sepsis, NSAID for renal colic if not contraindicated, decompression for obstruction", claims: ["GIP-AP-002", "GIP-AP-020"] },
    ],
    definitive: [
      { action: "Source control: appendicectomy, cholecystectomy, laparotomy, endovascular or open aneurysm repair, or radiological drainage", claims: ["GIP-AP-020"] },
      { action: "Chronic pain: positive diagnosis of irritable bowel syndrome after coeliac serology, FBC and CRP; faecal calprotectin when inflammatory bowel disease is possible", claims: ["GIP-AP-020"] },
    ],
    escalation: [
      { action: "Shock, peritonitis, suspected ruptured aneurysm or ectopic, or rising lactate: immediate senior, theatre and critical care involvement", claims: ["GIP-AP-001", "GIP-AP-020"] },
    ],
  },
  reasoning: [
    { answer: "Visceral afferents sense stretch and ischaemia and give midline pain; parietal afferents localise pain precisely." },
    { answer: "Inflammation, obstruction, ischaemia, or disease outside the gut activates these nerves." },
    { answer: "Pain moves as inflammation reaches the peritoneum; unchecked disease perforates, bleeds or infarcts." },
    { answer: "Site, onset, character, radiation and response to movement point to the mechanism." },
    { answer: "Most likely: non-specific pain, appendicitis, biliary disease, renal colic, gastroenteritis, constipation. Most dangerous: ruptured aortic aneurysm, ectopic pregnancy, mesenteric ischaemia, perforation, myocardial infarction." },
    { answer: "Shock, peritonism, pain out of proportion to signs, positive pregnancy test with pain, older patient with back pain." },
    { answer: "Resuscitate and relieve pain first, exclude the deadly causes, then image and treat the source." },
    { answer: "Pregnancy, age, immunosuppression and instability change the tests and the urgency." },
  ],
  twist: {
    change: "The same young woman's pregnancy test is positive, she feels faint and has shoulder-tip pain.",
    consequence: "Ruptured ectopic pregnancy becomes the leading diagnosis: large-bore access, crossmatch, resuscitation and immediate gynaecology review for surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why appendicitis pain starts around the umbilicus and then moves to the right iliac fossa.",
      prompt: "Which nerves carry pain at each stage?",
      keyPoints: ["The appendix is midgut", "Visceral afferents enter the cord around T10 bilaterally", "Early pain is vague and periumbilical", "Inflammation reaches the parietal peritoneum, supplied by somatic nerves", "Later pain is sharp and localised"],
      model: "The appendix is a midgut structure, so early visceral pain is referred to the T10 dermatome around the umbilicus and is poorly localised. As inflammation reaches the overlying parietal peritoneum, somatic nerves localise sharp pain to the right iliac fossa, worse with movement.",
      rule: "Visceral first, parietal later.",
    },
    q2: {
      kind: "recognition",
      stem: "A 78-year-old man with atrial fibrillation has had severe abdominal pain for six hours. His abdomen is soft and only mildly tender. Lactate is raised.",
      prompt: "What is the most dangerous likely cause and what imaging is needed?",
      keyPoints: ["Acute mesenteric ischaemia", "Embolus from atrial fibrillation", "Pain out of proportion to signs", "CT angiography", "Urgent surgical and vascular input"],
      model: "Acute mesenteric ischaemia, probably embolic from atrial fibrillation. Pain out of proportion to examination and a raised lactate are the clues. Resuscitate and arrange urgent CT angiography with surgical and vascular review.",
      answerLabel: "Mesenteric ischaemia",
      rule: "Pain out of proportion: think ischaemia.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old man has sudden severe right loin pain radiating to the groin. He is writhing and cannot keep still. Urinalysis shows blood.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Renal colic", why: "Correct. Colicky loin-to-groin pain, restlessness and haematuria." },
        { text: "Appendicitis", why: "Patients with peritonitis lie still.", errorType: "discrimination" },
        { text: "Acute cholecystitis", why: "Right upper quadrant pain with fever and Murphy's sign.", errorType: "discrimination" },
        { text: "Ruptured aortic aneurysm", why: "Must be considered in older patients with loin pain, but haematuria and age favour a stone here.", errorType: "discrimination" },
        { text: "Pyelonephritis", why: "Fever and constant loin pain, less colicky.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Restlessness suggests colic; lying still suggests peritonitis. In older patients with a first episode, exclude aneurysm.",
      rule: "Writhing: colic. Still: peritonitis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 26-year-old woman has lower abdominal pain. She is haemodynamically stable.",
      lead: "Which test should be done first?",
      options: [
        { text: "Urine or serum pregnancy test", why: "Correct. Excludes ectopic pregnancy and changes the pathway." },
        { text: "CT abdomen and pelvis", why: "Radiation risk if pregnant; pregnancy test first.", errorType: "sequencing" },
        { text: "Serum amylase", why: "Pancreatitis rarely presents with lower pain.", errorType: "discrimination" },
        { text: "Abdominal X-ray", why: "Low yield and not first.", errorType: "knowledge" },
        { text: "Colonoscopy", why: "Not an acute test.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Every person who could be pregnant with abdominal pain needs a pregnancy test first.",
      rule: "Pregnancy test first.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A man with suspected appendicitis is in severe pain. The surgical team has not yet seen him.",
      lead: "What is the right approach to pain relief?",
      options: [
        { text: "Give analgesia now, including an opioid if needed", why: "Correct. Early analgesia does not impair diagnosis." },
        { text: "Withhold analgesia until the surgeon examines him", why: "An outdated belief; analgesia does not mask the diagnosis.", errorType: "knowledge" },
        { text: "Give only paracetamol", why: "Inadequate for severe pain.", errorType: "threshold" },
        { text: "Give antibiotics instead of analgesia", why: "Antibiotics do not treat pain.", errorType: "application" },
        { text: "Discharge with oral analgesia", why: "Suspected appendicitis needs surgical review.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Treat pain promptly and adequately while assessment continues.",
      rule: "Pain relief first.",
    },
  },
  levels: {
    "Visceral and parietal nerves sense stretch, inflammation and ischaemia": { beginner: "Nerves sense stretch, swelling and lack of blood" },
    "Inflammation spreads to the parietal peritoneum": { beginner: "Inflammation reaches the belly lining" },
    "A blocked tube contracts against an obstruction": { beginner: "A blocked tube cramps" },
    "Blood supply to bowel or vessel fails": { beginner: "The gut loses its blood supply" },
    "Pain from outside the gut": { beginner: "Pain from somewhere else" },
    "Site, guarding, rebound and lying still": { beginner: "How the tummy feels and how they lie" },
    "Pregnancy test, lactate, amylase and imaging": { beginner: "Quick tests and scans" },
    "Perforation, peritonitis and sepsis": { beginner: "A burst organ and infection" },
    "Internal bleeding and shock": { beginner: "Bleeding inside" },
  },
  enquiry: {
    opening: "Many people admitted with abdominal pain leave hospital without a clear diagnosis.",
    questions: [
      {
        question: "What is non-specific abdominal pain, and why is it so common?",
        status: "unknown",
        answer: {
          beginner: "Often the pain settles on its own and no cause is found. Doctors are good at ruling out danger but cannot always name the cause.",
          student: "It is a diagnosis of exclusion once serious causes are ruled out; proposed contributors include viral gastroenteritis, mesenteric adenitis, constipation and functional pain. Most settle.",
          advanced: "Its frequency falls as CT use rises, suggesting some cases are missed minor pathology, but a large group remains without an identifiable lesion. Older patients labelled this way have a higher rate of later cancer diagnosis, so follow-up matters.",
        },
        discriminate: "Follow up a cohort with and without early CT to see which diagnoses emerge later.",
        limits: "Definitions vary between studies and over time.",
        claims: ["GIP-AP-010"],
      },
    ],
  },
  sources: [S.ng253, S.ng118, S.cksAbdoPainAcute, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-AP-010", text: "Visceral, parietal and referred pain pathways and embryological pain localisation; inflammatory, obstructive, ischaemic and extra-abdominal causes of abdominal pain; peritonism versus colic; mesenteric ischaemia with pain out of proportion; ectopic pregnancy and aneurysm rupture; non-specific abdominal pain. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-AP-001", text: "CKS acute abdominal pain (under 7 days): causes are gastrointestinal, genitourinary, gynaecological or obstetric, hepatobiliary and pancreatic, or other; most common in primary care are gastroenteritis, IBS, urological causes and gastritis; appendicitis is among the commonest emergencies (lifetime risk 7 to 8%); non-specific abdominal pain makes up 13 to 40% of surgical admissions with abdominal pain; up to 10% in emergency departments have a severe cause or need surgery. Assess history, vital signs and examination guided by site (rectal, pelvic or testicular examination as appropriate) with appropriate investigations. Emergency admission for suspected life-threatening causes or severe illness; urgent referral for red flags; other referral by clinical judgement.", source: "nice-cks-abdominal-pain-acute", locator: "Summary", review: "unreviewed" },
    { id: "GIP-AP-002", text: "NG118: suspected renal colic, urgent (within 24 hours) low-dose non-contrast CT in adults; ultrasound in pregnancy and first in children. Analgesia: NSAID by any route first, IV paracetamol if not suitable or insufficient, then consider opioids; no antispasmodics. Consider alpha-blockers for distal ureteric stones under 10 mm. Ureteric stone with colic: surgical treatment within 48 hours if pain not tolerated or stone unlikely to pass. Tables: renal under 10 mm offer SWL; 10 to 20 mm consider URS or SWL; over 20 mm offer PCNL. Ureteric under 10 mm offer SWL; 10 to 20 mm offer URS. Watchful waiting for asymptomatic renal stones under 5 mm. Measure serum calcium; consider stone analysis. Prevention: 2.5 to 3 L water, lemon juice, avoid carbonated drinks, salt 6 g or less, normal calcium; potassium citrate or thiazide for recurrent calcium oxalate stones.", source: "nice-ng118", locator: "Recommendations 1.1.1 to 1.1.3, 1.2.1 to 1.2.4, 1.3.1, 1.5.1 to 1.5.5 (tables 1 and 2), 1.7.1, 1.7.2, 1.8.1 to 1.8.5", review: "unreviewed" },
    { id: "GIP-AP-003", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "GIP-AP-020", text: "Pregnancy test first in anyone who could be pregnant; bedside tests, bloods with lactate and group and save; ECG; erect chest X-ray, ultrasound and CT; early analgesia including opioids; resuscitation, sepsis care and source control; NSAID for renal colic; chronic pain work-up with coeliac serology, FBC, CRP and faecal calprotectin; senior, theatre and critical care escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
