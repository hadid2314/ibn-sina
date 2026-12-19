import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Chronic kidney disease as a presentation: a low eGFR or albuminuria found on testing, and the approach to it. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const chronicKidneyDiseasePresentation: TopicPage = {
  slug: "chronic-kidney-disease-presentation",
  vignette: {
    text:
      "A 66-year-old man with type 2 diabetes for 15 years and treated hypertension attends his annual review. He feels well apart from getting up twice a night to pass urine. His estimated glomerular filtration rate (eGFR) is 41 mL/min/1.73 m², similar to a result four months ago, and his urine albumin to creatinine ratio (ACR) is 48 mg/mmol. Blood pressure is 148/88 mmHg.",
    question: "What do these results mean, and which steps change his future most?",
    reveal:
      "Chronic kidney disease: reduced kidney function lasting more than three months, with heavy albuminuria (stage G3b A3), most likely from diabetic kidney disease. The aims are to slow decline and cut cardiovascular risk: blood pressure control with an ACE inhibitor or angiotensin receptor blocker at the highest tolerated dose, an SGLT2 inhibitor, a statin, review of medicines and glycaemic control, and referral to nephrology given the level of albuminuria.",
  },
  summary: {
    beginner:
      "Chronic kidney disease means the kidneys have been working less well for at least three months, or are leaking protein. Most people feel nothing until it is advanced, so it is usually found on a blood or urine test. The main causes are diabetes and high blood pressure. Treatment slows the damage and protects the heart.",
    student:
      "Chronic kidney disease (CKD) is an eGFR below 60 mL/min/1.73 m² or markers of kidney damage (albuminuria, haematuria of renal origin, structural abnormality) persisting for more than 3 months. It is classified by GFR category (G1 to G5) and albuminuria category (A1 to A3), which together predict kidney failure and cardiovascular risk. Common causes: diabetes, hypertension, glomerulonephritis, polycystic kidney disease, obstruction and reflux. Symptoms appear late: tiredness, itch, nausea, nocturia, oedema. Complications: anaemia, CKD mineral and bone disorder, metabolic acidosis, hyperkalaemia, hypertension and cardiovascular disease. Management: treat the cause, control blood pressure, renin-angiotensin blockade for albuminuria, SGLT2 inhibitor where indicated, statin, medicine review, and plan for kidney failure in time.",
    advanced:
      "Most people with CKD die of cardiovascular disease rather than reach kidney failure, and albuminuria predicts both outcomes independently of eGFR. eGFR equations assume stable creatinine and average muscle mass, so they mislead in amputees, very muscular people and the frail; cystatin C can help. Validated risk equations combining age, sex, eGFR and ACR estimate the chance of kidney failure over 5 years and guide referral better than eGFR alone.",
  },
  normal: {
    beginner: "Healthy kidneys clean the blood, keep the right balance of salt and water, and make hormones for blood and bones.",
    student:
      "About a million nephrons per kidney filter plasma, adjust salt, water, potassium and acid, activate vitamin D and make erythropoietin. Reserve is large: one healthy kidney maintains normal life.",
    advanced: "GFR declines slowly with age; a modest fall in an older person without albuminuria carries much less risk than the same eGFR with heavy albuminuria.",
  },
  keyPoints: [
    "CKD: eGFR below 60 or markers of damage, for more than 3 months.",
    "Classify by G and A categories; albuminuria matters as much as eGFR.",
    "Diabetes and hypertension cause most CKD in the UK.",
    "ACE inhibitor or ARB for albuminuria; SGLT2 inhibitor and statin where indicated.",
    "Most people with CKD are at greater risk of heart disease than of kidney failure.",
  ],
  mechanism: [
    {
      id: "nephrons",
      kind: "trigger",
      label: "Nephrons filter blood and make renal hormones",
      why: {
        beginner: "Millions of tiny filters clean the blood and make hormones.",
        student: "Filtration, tubular balance of electrolytes and acid, vitamin D activation and erythropoietin production all depend on nephron mass.",
      },
      claims: ["KIP-CKD-010"],
    },
    {
      id: "dm",
      kind: "process",
      label: "Diabetes and hypertension damage glomeruli and vessels",
      from: [{ id: "nephrons", verb: "are lost when", type: "causes" }],
      why: {
        beginner: "High sugar and high pressure slowly scar the filters.",
        student: "Hyperfiltration, basement membrane thickening and mesangial expansion in diabetes; arteriolar sclerosis in hypertension.",
      },
      claims: ["KIP-CKD-010"],
    },
    {
      id: "other",
      kind: "process",
      label: "Glomerulonephritis, cysts, obstruction or reflux destroy nephrons",
      from: [{ id: "nephrons", verb: "are also lost when", type: "causes" }],
      why: {
        beginner: "Other diseases inflame the filters, replace them with cysts or back up urine into them.",
        student: "IgA nephropathy and other glomerulonephritides, autosomal dominant polycystic kidney disease, chronic obstruction and reflux nephropathy; some medicines, such as lithium and long-term NSAIDs.",
      },
      claims: ["KIP-CKD-010"],
    },
    {
      id: "hyper",
      kind: "process",
      label: "Surviving nephrons hyperfilter and scar",
      from: [
        { id: "dm", verb: "leaves fewer nephrons, so", type: "causes" },
        { id: "other", verb: "leaves fewer nephrons, so", type: "causes" },
      ],
      predict: "Why might a drug that lowers pressure inside the glomerulus slow progression even when blood pressure is normal?",
      why: {
        beginner: "The remaining filters overwork and wear out too.",
        student: "Raised glomerular pressure in remaining nephrons causes proteinuria and further sclerosis; renin-angiotensin blockade and SGLT2 inhibitors lower it.",
      },
      claims: ["KIP-CKD-010"],
    },
    {
      id: "egfr",
      kind: "lab",
      label: "Falling eGFR and rising albuminuria",
      from: [{ id: "hyper", verb: "shows up as", type: "reveals" }],
      why: {
        beginner: "Blood tests show less filtering and urine tests show protein.",
        student: "Confirm chronicity over more than 3 months; classify G1 to G5 and A1 to A3.",
      },
      claims: ["KIP-CKD-010", "KIP-CKD-020"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Late tiredness, itch, nausea, nocturia, oedema",
      from: [{ id: "egfr", verb: "when advanced produces", type: "causes" }],
      why: "Retained solutes, anaemia, salt and water retention and loss of concentrating ability; often absent until eGFR is very low.",
      claims: ["KIP-CKD-010"],
    },
    {
      id: "hormones",
      kind: "process",
      label: "Erythropoietin and vitamin D activation fall",
      from: [{ id: "hyper", verb: "with loss of renal mass causes", type: "causes" }],
      why: {
        beginner: "The kidney stops making enough of the hormones that build blood and keep bones strong.",
        student: "Less erythropoietin gives normocytic anaemia; less calcitriol and phosphate retention drive secondary hyperparathyroidism.",
      },
      claims: ["KIP-CKD-010"],
    },
    {
      id: "minbone",
      kind: "lab",
      label: "Anaemia, high phosphate and parathyroid hormone, acidosis",
      from: [{ id: "hormones", verb: "shows up as", type: "reveals" }],
      why: "Checked more often as GFR falls; potassium and bicarbonate also become abnormal.",
      claims: ["KIP-CKD-010", "KIP-CKD-020"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Cardiovascular disease and kidney failure",
      from: [
        { id: "egfr", verb: "raises the risk of", type: "risk" },
        { id: "minbone", verb: "adds vascular calcification to", type: "worsens" },
      ],
      why: {
        beginner: "Damaged kidneys raise the chance of heart attack and stroke, and some people need dialysis or a transplant.",
        student: "Cardiovascular events are the commonest outcome; kidney failure (G5) needs dialysis, transplant or conservative care.",
      },
      claims: ["KIP-CKD-010", "KIP-CKD-020"],
    },
  ],
  mindMap: [
    { label: "Common causes", items: ["Diabetes", "Hypertension", "Renovascular disease"] },
    { label: "Other causes", items: ["Glomerulonephritis", "Polycystic kidney disease", "Obstruction", "Reflux nephropathy", "Lithium, NSAIDs"] },
    { label: "Complications", items: ["Anaemia", "Mineral and bone disorder", "Acidosis", "Hyperkalaemia", "Fluid overload", "Cardiovascular disease"] },
    { label: "Red flags", items: ["Rapid fall in eGFR", "Hyperkalaemia", "Haematuria with proteinuria", "Uraemic symptoms", "Resistant hypertension"] },
    { label: "Key tests", items: ["eGFR repeated over 3 months", "ACR", "Urine dipstick for blood", "Renal ultrasound", "FBC, bone profile"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: found on routine bloods or urine", node: "egfr" },
      { text: "Tiredness and breathlessness from anaemia", node: "minbone", presents: ["fatigue", "anaemia-presentation"] },
      { text: "Itch, nausea, poor appetite", node: "symptoms", presents: ["pruritus", "nausea"] },
      { text: "Getting up at night to pass urine", node: "symptoms", presents: ["urinary-symptoms"] },
      { text: "Ask about diabetes, hypertension, family history, medicines, urinary symptoms", node: "nephrons", claims: ["KIP-CKD-010"] },
    ],
    signs: [
      { text: "Raised blood pressure", node: "dm", presents: ["high-blood-pressure"] },
      { text: "Oedema", node: "symptoms", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Pallor", node: "minbone", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Ballotable kidneys (polycystic disease), palpable bladder", node: "other", presents: ["abdominal-mass"] },
    ],
    labs: [
      { text: "eGFR below 60 for more than 3 months", node: "egfr", claims: ["KIP-CKD-020"] },
      { text: "Raised ACR", node: "egfr", presents: ["abnormal-urinalysis"] },
      { text: "Normocytic anaemia, high phosphate, high PTH", node: "minbone" },
      { text: "High potassium, low bicarbonate", node: "minbone", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Repeat U&E with eGFR and compare with previous results",
        shows: {
          beginner: "Shows whether the fall is new or has lasted months.",
          student: "A first low eGFR is repeated to exclude AKI; CKD needs persistence for more than 3 months.",
        },
        node: "egfr",
        claims: ["KIP-CKD-020"],
      },
      { test: "Urine ACR and dipstick for blood", shows: "Albuminuria category; haematuria with proteinuria suggests glomerular disease.", node: "egfr", claims: ["KIP-CKD-020"] },
      { test: "HbA1c, lipids, blood pressure", shows: "Cause and cardiovascular risk.", node: "dm", claims: ["KIP-CKD-020"] },
    ],
    confirmatory: [
      { test: "Renal tract ultrasound", shows: "Small kidneys (chronic), cysts, obstruction or asymmetry; indicated for rapid decline, visible haematuria, obstructive symptoms or a family history of polycystic disease.", node: "other", claims: ["KIP-CKD-001", "KIP-CKD-020"] },
      { test: "FBC, bone profile, PTH, bicarbonate as GFR falls", shows: "Complications of CKD.", node: "minbone", claims: ["KIP-CKD-020"] },
    ],
    definitive: [
      { test: "Nephrology assessment, with glomerular screen or biopsy if indicated", shows: "Cause when it is not clear, and planning for kidney failure.", node: "other", claims: ["KIP-CKD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "A new low eGFR: exclude AKI (repeat soon, review medicines, volume status and obstruction)", claims: ["KIP-CKD-020"] },
      { action: "Hyperkalaemia with ECG changes or uraemic emergency: treat as for AKI and contact nephrology", claims: ["KIP-CKD-020"] },
    ],
    firstLine: [
      { action: "Blood pressure control; ACE inhibitor or ARB titrated to the highest tolerated dose when there is significant albuminuria or diabetes with albuminuria; check potassium and creatinine after starting", claims: ["KIP-CKD-001", "KIP-CKD-020"] },
      { action: "SGLT2 inhibitor where indicated (for example CKD with type 2 diabetes and albuminuria); statin for cardiovascular prevention", claims: ["KIP-CKD-001", "KIP-CKD-020"] },
      { action: "Medicine review and dose adjustment; avoid NSAIDs; sick day guidance; stop smoking", claims: ["KIP-CKD-020"] },
    ],
    definitive: [
      { action: "Treat the cause and complications: anaemia, mineral and bone disorder, acidosis", claims: ["KIP-CKD-020"] },
      { action: "Advanced CKD: shared planning for dialysis, transplant or conservative care", claims: ["KIP-CKD-020"] },
    ],
    escalation: [
      { action: "Refer to nephrology for a 5-year kidney failure risk above 5%, ACR 70 mg/mmol or more, haematuria with proteinuria, a sustained rapid fall in eGFR, hypertension uncontrolled on several drugs, or a suspected genetic or rare cause", claims: ["KIP-CKD-001", "KIP-CKD-020"] },
    ],
  },
  reasoning: [
    { answer: "Nephrons filter blood, balance electrolytes and acid, and make erythropoietin and active vitamin D." },
    { answer: "Diabetes, hypertension and other diseases destroy nephrons; the survivors hyperfilter and scar." },
    { answer: "Excretion, hormone production and blood pressure control fail gradually; cardiovascular risk rises." },
    { answer: "Usually silent and found on testing; late tiredness, itch, nausea, nocturia and oedema." },
    { answer: "In order of likelihood: diabetic and hypertensive kidney disease, renovascular disease, glomerulonephritis, polycystic disease, obstruction; do not miss AKI mistaken for CKD." },
    { answer: "Rapid decline, hyperkalaemia, haematuria with proteinuria, uraemic symptoms, fluid overload." },
    { answer: "Slow progression (pressure control, renin-angiotensin blockade, SGLT2 inhibitor), prevent cardiovascular disease, treat complications, plan ahead." },
    { answer: "Kidney failure risk, albuminuria, speed of decline and the person's wishes decide referral and preparation for replacement therapy." },
  ],
  twist: {
    change: "Six months later his eGFR has fallen from 41 to 24 and he has visible blood in his urine.",
    consequence: "A rapid fall with haematuria is not the usual course of diabetic kidney disease: look for another cause (obstruction, glomerulonephritis, urothelial cancer) and refer urgently.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why CKD tends to progress even after the original cause is controlled.",
      prompt: "What happens to the nephrons that remain?",
      keyPoints: ["Nephron loss", "Remaining nephrons hyperfilter", "Raised glomerular pressure", "Proteinuria and sclerosis", "Further nephron loss"],
      model: "As nephrons are lost, the survivors increase their filtration under higher glomerular pressure. This causes proteinuria and glomerular scarring, so more nephrons are lost and the cycle continues; lowering intraglomerular pressure slows it.",
      rule: "Overwork wears out the survivors.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with an eGFR of 38 last year now has an eGFR of 18 after starting a new medicine. He is drowsy, with potassium 7.0 mmol/L.",
      prompt: "What is happening and what comes first?",
      keyPoints: ["Acute on chronic kidney injury", "Life-threatening hyperkalaemia", "ECG and intravenous calcium", "Stop the culprit medicine, involve nephrology"],
      model: "Acute kidney injury on CKD, with dangerous hyperkalaemia. Record an ECG and treat the potassium (calcium, then insulin with glucose), stop the culprit and contact nephrology.",
      answerLabel: "Acute on chronic kidney injury",
      rule: "A sudden drop in CKD is AKI until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "Which finding best suggests a kidney problem is chronic rather than acute?",
      lead: "Choose one.",
      options: [
        { text: "Small kidneys on ultrasound", why: "Correct. Shrunken kidneys reflect long-standing scarring (diabetes and polycystic disease can keep size normal or large)." },
        { text: "High potassium", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Raised urea", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Low urine output", why: "More typical of AKI.", errorType: "knowledge" },
        { text: "A single eGFR of 45", why: "Chronicity needs persistence over 3 months.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Previous results and kidney size are the best discriminators.",
      rule: "Look back at old results.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old has an eGFR of 52 on a routine test. She has no previous result.",
      lead: "What is the best next step?",
      options: [
        { text: "Repeat the eGFR and measure ACR", why: "Correct. Confirms persistence and classifies albuminuria." },
        { text: "Diagnose CKD stage G3a now", why: "Needs persistence over 3 months.", errorType: "threshold" },
        { text: "Kidney biopsy", why: "Premature.", errorType: "sequencing" },
        { text: "CT with contrast", why: "Not indicated and adds risk.", errorType: "application" },
        { text: "Reassure and discharge", why: "An unexplained low eGFR needs confirming.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Repeat to exclude AKI and confirm chronicity; ACR completes the classification.",
      rule: "Repeat, and measure ACR.",
    },
    q5: {
      kind: "management",
      stem: "A woman with CKD G3a, type 2 diabetes and ACR 40 mg/mmol takes amlodipine only.",
      lead: "Which change most protects her kidneys?",
      options: [
        { text: "Add an ACE inhibitor or ARB at the highest tolerated dose", why: "Correct. Reduces intraglomerular pressure and albuminuria." },
        { text: "Add a thiazide diuretic first", why: "Does not target albuminuria in the same way.", errorType: "sequencing" },
        { text: "Combine an ACE inhibitor with an ARB", why: "Dual blockade is avoided because of hyperkalaemia and AKI.", errorType: "knowledge" },
        { text: "Restrict protein severely", why: "Not standard and risks malnutrition.", errorType: "application" },
        { text: "No change while eGFR is above 30", why: "Albuminuria needs treating at any eGFR.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Renin-angiotensin blockade plus, where indicated, an SGLT2 inhibitor slows progression in albuminuric diabetic CKD.",
      rule: "Albuminuria: block angiotensin.",
    },
  },
  levels: {
    "Nephrons filter blood and make renal hormones": { beginner: "Tiny filters clean the blood" },
    "Diabetes and hypertension damage glomeruli and vessels": { beginner: "Sugar and pressure scar the filters" },
    "Glomerulonephritis, cysts, obstruction or reflux destroy nephrons": { beginner: "Other diseases destroy filters" },
    "Surviving nephrons hyperfilter and scar": { beginner: "Remaining filters overwork" },
    "Falling eGFR and rising albuminuria": { beginner: "Tests show less filtering and protein leak" },
    "Late tiredness, itch, nausea, nocturia, oedema": { beginner: "Tired, itchy, sick, swollen, up at night" },
    "Erythropoietin and vitamin D activation fall": { beginner: "Blood and bone hormones drop" },
    "Anaemia, high phosphate and parathyroid hormone, acidosis": { beginner: "Low blood count and bone chemistry upset" },
    "Cardiovascular disease and kidney failure": { beginner: "Heart disease or kidney failure" },
  },
  enquiry: {
    opening: "SGLT2 inhibitors were made to lower blood sugar, yet they protect kidneys in people without diabetes.",
    questions: [
      {
        question: "How does a drug that makes the kidney lose glucose slow kidney disease?",
        status: "emerging",
        answer: {
          beginner: "The drug seems to take pressure off the kidney filters, so they wear out more slowly.",
          student: "Blocking proximal sodium-glucose reabsorption delivers more sodium to the macula densa, which constricts the afferent arteriole and lowers glomerular pressure (tubuloglomerular feedback).",
          advanced: "Haemodynamic unloading explains the early dip in eGFR, but metabolic, anti-inflammatory and oxygen-sparing effects may also contribute; their relative weight is not established.",
        },
        discriminate: "Measuring glomerular pressure and tubular oxygen use in people on and off the drug would separate haemodynamic from metabolic effects.",
        limits: "Direct glomerular pressure cannot be measured in humans; much evidence is from animals.",
        claims: ["KIP-CKD-010"],
      },
    ],
  },
  sources: [S.ng203, S.ukGuidance, S.textbook],
  claims: [
    { id: "KIP-CKD-010", text: "Nephron functions including erythropoietin and vitamin D activation; diabetic and hypertensive nephropathy; other causes of CKD; hyperfiltration and progressive sclerosis; mechanisms of anaemia, mineral and bone disorder and acidosis; cardiovascular risk in CKD; limitations of eGFR equations; tubuloglomerular feedback as a proposed SGLT2 inhibitor mechanism. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KIP-CKD-001", text: "Renal ultrasound indications; BP targets by ACR (below 140/90 if ACR under 70, below 130/80 if 70 or more); ACE inhibitor or ARB thresholds (diabetes ACR 3 or more; no diabetes ACR 70 or more; hypertension with ACR above 30); potassium and eGFR checks before and 1 to 2 weeks after; potassium above 5.0 do not routinely start, 6.0 stop; accept eGFR fall under 25% or creatinine rise under 30%; no dual RAS blockade; SGLT2 inhibitor criteria; finerenone; antiplatelets for secondary prevention; referral criteria including the Kidney Failure Risk Equation above 5% at 5 years.", source: "nice-ng203", locator: "Recommendations 1.2.5, 1.5.5, 1.6.1 to 1.6.23", review: "unreviewed" },
    { id: "KIP-CKD-020", text: "CKD definition (eGFR below 60 or markers of damage for more than 3 months) and G and A classification; repeat testing to exclude AKI; ACR and haematuria testing; ultrasound indications; monitoring complications; ACE inhibitor or ARB for albuminuria, SGLT2 inhibitor where indicated, statin, avoiding dual renin-angiotensin blockade and NSAIDs; nephrology referral criteria (5-year kidney failure risk above 5%, ACR 70 mg/mmol or more, haematuria with proteinuria, rapid decline, uncontrolled hypertension, rare causes); planning for kidney failure. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
