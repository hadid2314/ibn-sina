import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Loin pain: how pain from the kidney and ureter is produced and how to separate colic, infection and dangerous mimics. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const loinPain: TopicPage = {
  slug: "loin-pain",
  vignette: {
    text:
      "A 38-year-old man arrives at 3 am with sudden severe pain in his right loin that comes in waves and spreads to his groin. He cannot keep still and has vomited twice. Temperature is 37.1 °C, heart rate 98, blood pressure 142/88 mmHg. His abdomen is soft. Urine dipstick shows blood 2+, no leucocytes or nitrites.",
    question: "What is causing the pain, what must you rule out, and what do you do first?",
    reveal:
      "Renal colic: a stone moving down the ureter blocks it, and the ureter contracts hard against the blockage, causing waves of pain felt along the nerve territory from loin to groin. Give an NSAID for pain (if not contraindicated), confirm with a non-contrast CT of the kidneys, ureters and bladder (CT KUB), and check for fever and kidney function. A fever with a blocked kidney would be an emergency needing drainage; in an older patient, a leaking aortic aneurysm can mimic colic.",
  },
  summary: {
    beginner:
      "Loin pain is pain in the back and side, between the bottom of the ribs and the hip. The kidneys sit there. The commonest causes are a kidney stone, which gives waves of severe pain spreading to the groin, and a kidney infection, which gives a constant ache with fever. A few causes are emergencies: a blocked and infected kidney, and a burst blood vessel in older people.",
    student:
      "Loin pain arises from distension of the renal capsule or pelvis, or from hyperperistalsis of an obstructed ureter, referred along lower thoracic and upper lumbar segments. Causes: ureteric colic from stones (commonest), acute pyelonephritis, infected obstructed kidney (pyonephrosis), pelviureteric junction obstruction, polycystic kidney cyst bleed or infection, renal infarction, renal tumour, and mimics (ruptured abdominal aortic aneurysm, musculoskeletal pain, shingles, biliary disease, appendicitis, ectopic pregnancy, lower lobe pneumonia). Colic: severe, wave-like, loin to groin, restless patient, non-visible haematuria. Pyelonephritis: fever, rigors, renal angle tenderness, leucocytes and nitrites. First steps: analgesia (NSAID first line), urinalysis, pregnancy test, U&E, FBC, CRP, and CT KUB for suspected stones.",
    advanced:
      "Ureteric obstruction raises pelvic pressure, initially increasing renal blood flow (prostaglandin-mediated) then reducing it, which is why NSAIDs both relieve pain and lower intrapelvic pressure, and why they need caution in reduced kidney function. Haematuria is absent in a minority of proven stones, so its absence does not exclude colic. Pain severity does not track stone size.",
  },
  normal: {
    beginner: "The kidneys make urine, which flows down thin tubes (ureters) to the bladder. Normally you feel nothing.",
    student:
      "Urine moves down the ureter by peristalsis. The renal capsule, pelvis and ureter carry visceral afferent fibres entering the cord at lower thoracic and upper lumbar levels, shared with the skin of the loin, flank and groin.",
    advanced: "Visceral pain is poorly localised and is referred to the dermatomes of the same segments, so a stone moving lower shifts the pain towards the groin and genitals.",
  },
  keyPoints: [
    "Loin to groin colic, restless patient, haematuria: ureteric stone.",
    "Fever plus obstruction: emergency drainage (nephrostomy or stent).",
    "Older patient with first 'renal colic': exclude ruptured abdominal aortic aneurysm.",
    "NSAID is first-line analgesia for colic unless contraindicated.",
    "Pregnancy test in every woman of childbearing age.",
  ],
  mechanism: [
    {
      id: "nerves",
      kind: "trigger",
      label: "Kidney and ureter pain travels in lower thoracic and upper lumbar nerves",
      why: {
        beginner: "Nerves from the kidney and its tube carry pain to the back, side and groin.",
        student: "Stretch of the capsule or pelvis, or forceful ureteric contraction, is felt in the loin, flank and groin.",
      },
      claims: ["KIP-LP-010"],
    },
    {
      id: "stone",
      kind: "process",
      label: "A stone blocks the ureter",
      from: [{ id: "nerves", verb: "are activated when", type: "causes" }],
      predict: "Why does a patient with a stone writhe about, while a patient with peritonitis lies still?",
      why: {
        beginner: "A stone sticks in the narrow tube and the tube squeezes hard to push it on.",
        student: "Obstruction at narrow points (pelviureteric junction, pelvic brim, vesicoureteric junction) causes hyperperistalsis and pelvic distension.",
      },
      claims: ["KIP-LP-010"],
    },
    {
      id: "colic",
      kind: "symptom",
      label: "Colicky loin to groin pain, restless",
      from: [{ id: "stone", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Severe pain in waves from the back to the groin; the person cannot keep still.",
        student: "Peritoneum is not inflamed, so movement does not worsen the pain; nausea and vomiting are common.",
      },
      claims: ["KIP-LP-010"],
    },
    {
      id: "ctkub",
      kind: "lab",
      label: "Non-visible haematuria; stone on CT KUB",
      from: [{ id: "stone", verb: "is shown by", type: "reveals" }],
      why: "Dipstick blood is usual but not universal. Non-contrast CT KUB shows the stone, its size and position, and any hydronephrosis; ultrasound in pregnancy and children.",
      claims: ["KIP-LP-010", "KIP-LP-020"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Infection ascends to the kidney",
      from: [{ id: "nerves", verb: "are activated when", type: "causes" }],
      why: {
        beginner: "Germs climb from the bladder to the kidney and make it swollen and sore.",
        student: "Acute pyelonephritis: inflamed, swollen kidney stretches its capsule; constant ache rather than colic.",
      },
      claims: ["KIP-LP-010"],
    },
    {
      id: "fever",
      kind: "sign",
      label: "Fever, rigors, renal angle tenderness",
      from: [{ id: "infect", verb: "shows as", type: "reveals" }],
      why: "Often with dysuria and frequency; leucocytes and nitrites on dipstick; send urine and blood cultures.",
      claims: ["KIP-LP-010", "KIP-LP-020"],
    },
    {
      id: "pyo",
      kind: "complication",
      label: "Infected obstructed kidney: urosepsis",
      from: [
        { id: "stone", verb: "with infection behind it causes", type: "risk" },
        { id: "infect", verb: "behind a blockage becomes", type: "worsens" },
      ],
      why: {
        beginner: "Infected urine trapped behind a stone cannot drain, and the infection spreads to the blood.",
        student: "Antibiotics cannot sterilise an undrained system; needs emergency decompression by nephrostomy or ureteric stent.",
      },
      claims: ["KIP-LP-020"],
    },
    {
      id: "aaa",
      kind: "process",
      label: "A leaking aortic aneurysm irritates retroperitoneal nerves",
      from: [{ id: "nerves", verb: "are mimicked when", type: "causes" }],
      why: {
        beginner: "A swollen main artery leaking blood near the kidney can feel like a stone.",
        student: "Retroperitoneal haematoma stretches tissues and nerves near the kidney; suspect in anyone over about 60 with no stone history, especially a male smoker.",
      },
      claims: ["KIP-LP-010"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Haemorrhagic shock",
      from: [{ id: "aaa", verb: "if missed progresses to", type: "risk" }],
      why: "Hypotension, pulsatile mass and collapse; immediate vascular surgical referral. Bedside ultrasound can show the aneurysm.",
      claims: ["KIP-LP-020"],
    },
  ],
  mindMap: [
    { label: "Renal and ureteric", items: ["Ureteric stone", "Pyelonephritis", "Infected obstructed kidney", "Pelviureteric junction obstruction", "Polycystic cyst bleed", "Renal infarction", "Renal tumour"] },
    { label: "Vascular", items: ["Ruptured or leaking aortic aneurysm", "Renal artery embolism"] },
    { label: "Other", items: ["Musculoskeletal back pain", "Shingles", "Biliary colic", "Appendicitis", "Ectopic pregnancy", "Lower lobe pneumonia"] },
    { label: "Red flags", items: ["Fever with obstruction", "Hypotension", "Age over 60 with no stone history", "Single kidney or bilateral stones", "Pregnancy", "Rising creatinine"] },
    { label: "Key tests", items: ["Urine dipstick and culture", "Pregnancy test", "U&E, FBC, CRP", "CT KUB", "Ultrasound"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe colicky loin pain radiating to groin or genitals", node: "colic", presents: ["abdominal-pain", "back-pain"], claims: ["KIP-LP-010"] },
      { text: "Nausea and vomiting", node: "colic", presents: ["vomiting"] },
      { text: "Constant loin ache with fever and rigors", node: "fever", presents: ["fever"] },
      { text: "Dysuria and frequency", node: "infect", presents: ["urinary-symptoms"] },
      { text: "Visible blood in urine", node: "ctkub", presents: ["haematuria"] },
      { text: "Ask: previous stones, last menstrual period, single kidney, anticoagulants, vascular risk", node: "nerves" },
    ],
    signs: [
      { text: "Restless, unable to lie still", node: "colic" },
      { text: "Renal angle tenderness and fever", node: "fever" },
      { text: "Hypotension, tachycardia, pulsatile abdominal mass", node: "rupture", presents: ["shock-presentation", "abdominal-mass"] },
      { text: "Vesicular rash in a dermatome (shingles)", node: "nerves", presents: ["skin-rash-acute-and-chronic"] },
    ],
    labs: [
      { text: "Non-visible haematuria", node: "ctkub", presents: ["abnormal-urinalysis"] },
      { text: "Leucocytes, nitrites, raised CRP and white cells", node: "fever" },
      { text: "Raised creatinine", node: "pyo", presents: ["acute-kidney-injury-presentation"] },
      { text: "Stone and hydronephrosis on CT KUB", node: "ctkub", claims: ["KIP-LP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick and culture, pregnancy test",
        shows: {
          beginner: "Looks for blood and infection and rules out pregnancy.",
          student: "Haematuria supports a stone; leucocytes and nitrites suggest infection; a positive pregnancy test changes imaging and raises ectopic pregnancy.",
        },
        node: "ctkub",
        claims: ["KIP-LP-020"],
      },
      { test: "U&E, FBC, CRP; blood cultures if febrile; calcium and urate for stones", shows: "Kidney function, infection and metabolic causes of stones.", node: "fever", claims: ["KIP-LP-020"] },
      { test: "Bedside ultrasound of the aorta in older patients", shows: "Excludes an aneurysm before attributing pain to a stone.", node: "aaa", claims: ["KIP-LP-020"] },
    ],
    confirmatory: [
      { test: "Urgent low-dose non-contrast CT KUB within 24 hours of presentation", shows: "Stone size and position, hydronephrosis, and alternative diagnoses. Ultrasound first in pregnancy and children.", node: "ctkub", claims: ["KIP-LP-001"] },
    ],
    definitive: [
      { test: "Stone analysis and metabolic screen after a stone has passed or been removed", shows: "Guides prevention of further stones.", node: "stone", claims: ["KIP-LP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia: NSAID first line if not contraindicated (intravenous paracetamol if NSAIDs are unsuitable, opioid if both are insufficient); antiemetic", claims: ["KIP-LP-001", "KIP-LP-020"] },
      { action: "Sepsis with suspected obstruction: antibiotics, fluids and emergency urology for decompression (nephrostomy or ureteric stent)", claims: ["KIP-LP-020"] },
      { action: "Suspected leaking aneurysm: resuscitate cautiously and call vascular surgery immediately", claims: ["KIP-LP-020"] },
    ],
    firstLine: [
      { action: "Small ureteric stones (under about 5 mm) usually pass: analgesia, fluids, consider an alpha-blocker for distal stones under 10 mm, and follow-up imaging", claims: ["KIP-LP-001", "KIP-LP-020"] },
      { action: "Pyelonephritis without obstruction: antibiotics per local guidance, adjusted after culture", claims: ["KIP-LP-020"] },
    ],
    definitive: [
      { action: "Stones unlikely to pass, uncontrolled pain or failing kidney function: ureteroscopy, shock wave lithotripsy or percutaneous nephrolithotomy (urology)", claims: ["KIP-LP-001", "KIP-LP-020"] },
      { action: "Prevent recurrence: fluid intake, dietary advice and treatment of metabolic causes", claims: ["KIP-LP-020"] },
    ],
    escalation: [
      { action: "Same-day urology for fever with obstruction, a single kidney, bilateral obstruction, AKI, pain uncontrolled by analgesia, or pregnancy", claims: ["KIP-LP-020"] },
    ],
  },
  reasoning: [
    { answer: "Urine flows down the ureter by peristalsis; kidney and ureter pain is carried in lower thoracic and upper lumbar nerves." },
    { answer: "A stone blocks the ureter, infection inflames the kidney, or a nearby structure such as the aorta causes similar pain." },
    { answer: "Obstruction causes colic and back pressure; infection behind a block causes sepsis; a leaking aneurysm causes shock." },
    { answer: "Colic from loin to groin in a restless patient, or a constant ache with fever and urinary symptoms." },
    { answer: "In order of likelihood: ureteric stone, pyelonephritis, musculoskeletal pain; dangerous: infected obstructed kidney, ruptured aortic aneurysm, ectopic pregnancy." },
    { answer: "Fever with obstruction, hypotension, older age with no stone history, single kidney, pregnancy, AKI." },
    { answer: "Relieve pain, test urine and pregnancy, image with CT KUB, decompress infected obstruction urgently." },
    { answer: "Stone size and position, infection, kidney function and pain control decide between watchful waiting and intervention." },
  ],
  twist: {
    change: "Twelve hours later he has a temperature of 38.9 °C with rigors. CT shows a 7 mm stone in the upper ureter with hydronephrosis.",
    consequence: "An infected obstructed kidney: start intravenous antibiotics and fluids and arrange emergency decompression (nephrostomy or stent). Definitive stone treatment waits until the infection has settled.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a ureteric stone causes pain that comes in waves and moves towards the groin.",
      prompt: "What is the ureter doing, and where is the pain referred?",
      keyPoints: ["Obstruction of the ureter", "Hyperperistalsis against the blockage", "Waves of smooth muscle contraction", "Visceral pain referred to shared dermatomes", "Lower stone, lower referral"],
      model: "The ureter contracts in waves to push the stone on; each contraction against the obstruction causes a surge of pain. Visceral afferents enter the cord at lower thoracic and upper lumbar levels, so the pain is referred to the loin and, as the stone descends, the groin and genitals.",
      rule: "Waves from the wall, place from the nerve.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old male smoker has sudden left loin pain radiating to the groin. Blood pressure is 92/60 mmHg. He has never had a stone.",
      prompt: "What must you rule out and how?",
      keyPoints: ["Older, no stone history", "Hypotension", "Ruptured abdominal aortic aneurysm", "Bedside ultrasound, immediate vascular referral"],
      model: "A ruptured or leaking abdominal aortic aneurysm. Examine for a pulsatile mass, do a bedside ultrasound, resuscitate cautiously and call vascular surgery immediately.",
      answerLabel: "Ruptured abdominal aortic aneurysm",
      rule: "First colic over 60: think aorta.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 26-year-old woman has a constant right loin ache, temperature 38.6 °C, rigors, dysuria and renal angle tenderness. Pregnancy test is negative.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Acute pyelonephritis", why: "Correct. Fever, rigors, dysuria and renal angle tenderness." },
        { text: "Uncomplicated ureteric colic", why: "Colic is wave-like and usually afebrile.", errorType: "discrimination" },
        { text: "Appendicitis", why: "Pain is in the right iliac fossa and urinary symptoms are less prominent.", errorType: "discrimination" },
        { text: "Musculoskeletal strain", why: "Does not cause fever and dysuria.", errorType: "reading" },
        { text: "Renal cell carcinoma", why: "Not an acute febrile illness of this kind.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Treat with antibiotics; image if she does not improve or obstruction is suspected.",
      rule: "Fever and loin tenderness: pyelonephritis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old man has suspected renal colic. He is not pregnant, not febrile and his creatinine is normal.",
      lead: "Which imaging is first choice?",
      options: [
        { text: "Non-contrast CT KUB", why: "Correct. Most sensitive for stones and shows alternative diagnoses." },
        { text: "Plain abdominal X-ray", why: "Misses many stones.", errorType: "knowledge" },
        { text: "Contrast-enhanced CT urography", why: "Contrast is not needed to see stones.", errorType: "application" },
        { text: "MRI", why: "Poor for stones and slower.", errorType: "knowledge" },
        { text: "Intravenous urogram", why: "Superseded by CT KUB.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "CT KUB is first choice in adults; ultrasound in pregnancy and children.",
      rule: "Stones: CT without contrast.",
    },
    q5: {
      kind: "management",
      stem: "A man with a 6 mm obstructing ureteric stone has a temperature of 39 °C and blood pressure 98/60 mmHg.",
      lead: "What is the definitive immediate management?",
      options: [
        { text: "Emergency decompression by nephrostomy or ureteric stent, with antibiotics", why: "Correct. An infected obstructed kidney must be drained." },
        { text: "Antibiotics alone and wait for the stone to pass", why: "Antibiotics cannot sterilise an undrained system.", errorType: "mechanism" },
        { text: "Shock wave lithotripsy today", why: "Definitive stone treatment is deferred during sepsis.", errorType: "sequencing" },
        { text: "Alpha-blocker and discharge", why: "Unsafe in sepsis with obstruction.", errorType: "application" },
        { text: "Repeat CT in 48 hours", why: "Delay risks death from sepsis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Drain first, treat the stone later.",
      rule: "Infection behind a stone: drain it.",
    },
  },
  levels: {
    "Kidney and ureter pain travels in lower thoracic and upper lumbar nerves": { beginner: "Kidney pain is felt in the back and side" },
    "A stone blocks the ureter": { beginner: "A stone blocks the tube" },
    "Colicky loin to groin pain, restless": { beginner: "Waves of pain to the groin" },
    "Non-visible haematuria; stone on CT KUB": { beginner: "Blood in urine; stone on the scan" },
    "Infection ascends to the kidney": { beginner: "Germs reach the kidney" },
    "Fever, rigors, renal angle tenderness": { beginner: "Fever, shivers, sore back" },
    "Infected obstructed kidney: urosepsis": { beginner: "Trapped infected urine" },
    "A leaking aortic aneurysm irritates retroperitoneal nerves": { beginner: "A leaking main artery mimics a stone" },
    "Haemorrhagic shock": { beginner: "Collapse from bleeding" },
  },
  enquiry: {
    opening: "Kidney stones have become more common in many countries over recent decades.",
    questions: [
      {
        question: "Why are kidney stones becoming more common?",
        status: "debated",
        answer: {
          beginner: "Changes in diet, body weight, how much we drink and possibly warmer weather may all play a part.",
          student: "Obesity, diabetes, high salt and animal protein intake raise urinary calcium and lower citrate; dehydration concentrates urine. Better imaging also finds more stones.",
          advanced: "Rising detection by CT, metabolic syndrome and climate (higher temperatures, more insensible water loss) are all proposed; how much each contributes is uncertain.",
        },
        discriminate: "Comparing stone incidence over time in populations with stable imaging practice, adjusted for body weight, diet and temperature.",
        limits: "Studies use different definitions and detection methods, so trends are hard to compare.",
        claims: ["KIP-LP-010"],
      },
    ],
  },
  sources: [S.ng118, S.ukGuidance, S.textbook],
  claims: [
    { id: "KIP-LP-010", text: "Visceral innervation of kidney and ureter and referred pain; ureteric hyperperistalsis and narrow points; features distinguishing colic from peritonitis and pyelonephritis; haematuria not universal in stones; prostaglandin effects of obstruction and NSAIDs; leaking aortic aneurysm as a mimic; differential of loin pain; proposed reasons for rising stone incidence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KIP-LP-001", text: "NG118: suspected renal colic, urgent (within 24 hours) low-dose non-contrast CT in adults; ultrasound in pregnancy and first in children. Analgesia: NSAID by any route first, IV paracetamol if not suitable or insufficient, then consider opioids; no antispasmodics. Consider alpha-blockers for distal ureteric stones under 10 mm. Ureteric stone with colic: surgical treatment within 48 hours if pain not tolerated or stone unlikely to pass. Tables: renal under 10 mm offer SWL; 10 to 20 mm consider URS or SWL; over 20 mm offer PCNL. Ureteric under 10 mm offer SWL; 10 to 20 mm offer URS. Watchful waiting for asymptomatic renal stones under 5 mm. Measure serum calcium; consider stone analysis. Prevention: 2.5 to 3 L water, lemon juice, avoid carbonated drinks, salt 6 g or less, normal calcium; potassium citrate or thiazide for recurrent calcium oxalate stones.", source: "nice-ng118", locator: "Recommendations 1.1.1 to 1.1.3, 1.2.1 to 1.2.4, 1.3.1, 1.5.1 to 1.5.5 (tables 1 and 2), 1.7.1, 1.7.2, 1.8.1 to 1.8.5", review: "unreviewed" },
    { id: "KIP-LP-020", text: "Urinalysis, pregnancy test, bloods and cultures in loin pain; non-contrast CT KUB within 24 hours as first imaging in adults, ultrasound in pregnancy and children; bedside aortic ultrasound in older patients; NSAID first-line analgesia with paracetamol and opioid alternatives; conservative management of small stones (under about 5 mm) and alpha-blocker for distal stones; emergency decompression of infected obstructed kidney; indications for intervention and same-day urology; stone analysis and prevention; vascular referral for suspected aneurysm. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
