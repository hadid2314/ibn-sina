import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hypertension (essential or secondary) in adults. Teaching draft, not clinically reviewed.
 * NICE NG136 recommendations 1.1.1 to 1.5.3 read 2026-12-17. Mechanism, secondary causes and the stage
 * definitions rest on textbook teaching and a part of NG136 not re-read here (pending).
 */
export const hypertensionEssentialOrSecondary: TopicPage = {
  slug: "hypertension-essential-or-secondary",
  vignette: {
    text:
      "A 58-year-old man has a blood pressure of 162/98 mmHg at a routine check, similar in both arms. He feels entirely well. His urine dipstick shows a trace of protein and his ECG shows tall left-sided voltages.",
    question: "He has no symptoms. Why does this reading still matter, and how should it be confirmed?",
    reveal:
      "Raised pressure silently loads the heart and damages small vessels in the kidney, eye and brain for years before symptoms appear; the protein and the ECG changes suggest that damage has begun. A clinic reading between 140/90 and 180/120 mmHg should be confirmed with ambulatory blood pressure monitoring (ABPM), or home monitoring if ABPM is unsuitable, while target organ damage and cardiovascular risk are assessed.",
  },
  summary: {
    beginner:
      "High blood pressure means the blood pushes too hard on the walls of the arteries. It usually causes no symptoms, but over years it strains the heart and damages the brain, kidneys and eyes. It is confirmed with a monitor worn for a day or with readings at home, then treated with lifestyle changes and, often, tablets.",
    student:
      "Clinic BP 140/90 mmHg or higher: offer ABPM (HBPM if unsuitable) to confirm when between 140/90 and 180/120; hypertension is confirmed by a daytime ABPM or HBPM average of 135/85 or higher. Assess target organ damage (urine ACR, haematuria, HbA1c, U&E, creatinine, eGFR, lipids, fundi, 12-lead ECG) and cardiovascular risk. Step 1: ACE inhibitor or ARB if type 2 diabetes, or under 55 and not of Black African or African-Caribbean family origin; calcium-channel blocker if 55 or over, or of Black African or African-Caribbean family origin, without type 2 diabetes. Step 4 (resistant): spironolactone if potassium is 4.5 mmol/L or less. Most hypertension is essential; consider secondary causes in the young, the resistant and the sudden.",
    advanced:
      "Mean arterial pressure is the product of cardiac output and systemic vascular resistance; sustained hypertension is largely a resistance disorder with a rightward shift of the renal pressure-natriuresis curve. Arteriolar remodelling, renin-angiotensin-aldosterone activity, sympathetic tone and sodium handling interact. Low-renin physiology is one explanation offered for age and ancestry differences in drug response, but the evidence base for ancestry-based choice is debated.",
  },
  normal: {
    beginner: "The heart pumps blood into elastic arteries. Small arteries tighten or relax to keep pressure steady, and the kidneys set how much salt and water stay in the body.",
    student:
      "Blood pressure = cardiac output x systemic vascular resistance. Baroreceptors correct it over seconds; the renin-angiotensin-aldosterone system and renal sodium excretion set it over days.",
    advanced: "Pressure natriuresis gives the kidney the dominant long-term role: any sustained rise in pressure should increase sodium excretion unless the curve has shifted.",
  },
  keyPoints: [
    "Usually silent: the damage is the presentation.",
    "Confirm clinic readings of 140/90 to 180/120 mmHg with ABPM (or HBPM).",
    "Diagnosis: daytime ABPM or HBPM average of 135/85 mmHg or higher.",
    "Step 1 depends on age, type 2 diabetes and family origin.",
    "180/120 mmHg or higher with retinal haemorrhage, papilloedema or life-threatening symptoms: same-day referral.",
  ],
  mechanism: [
    {
      id: "drivers",
      kind: "trigger",
      label: "Genes, age, salt, weight, alcohol",
      why: {
        beginner: "No single cause is found in most people. Family history, getting older, a salty diet, extra weight and alcohol all push pressure up.",
        student: "Essential (primary) hypertension: polygenic susceptibility plus sodium intake, obesity, alcohol, inactivity and arterial stiffening with age.",
      },
      claims: ["CV-HTN-010"],
    },
    {
      id: "secondary",
      kind: "trigger",
      label: "A secondary cause",
      why: {
        beginner: "Sometimes another illness is driving the pressure up, such as kidney disease or a hormone problem.",
        student: "Renal parenchymal disease, renal artery stenosis, primary hyperaldosteronism, phaeochromocytoma, Cushing's syndrome, coarctation, obstructive sleep apnoea, drugs (NSAIDs, corticosteroids, combined oral contraceptive).",
      },
      claims: ["CV-HTN-010"],
    },
    {
      id: "resistance",
      kind: "process",
      label: "Raised vascular resistance and sodium retention",
      from: [
        { id: "drivers", verb: "over years lead to", type: "causes" },
        { id: "secondary", verb: "directly drives", type: "causes" },
      ],
      predict: "If small arteries stay narrowed, what must the left ventricle do to keep output the same?",
      why: {
        beginner: "The small arteries stay tighter and the kidneys hold on to more salt and water.",
        student: "Arteriolar constriction and remodelling raise resistance; the kidney excretes sodium only at a higher pressure.",
      },
      claims: ["CV-HTN-010"],
    },
    {
      id: "pressure",
      kind: "lab",
      label: "Sustained high blood pressure",
      from: [{ id: "resistance", verb: "is measured as", type: "reveals" }],
      why: "Clinic 140/90 mmHg or higher, confirmed by ABPM or HBPM average of 135/85 or higher.",
      claims: ["CV-HTN-001"],
    },
    {
      id: "lvh",
      kind: "process",
      label: "Left ventricular hypertrophy",
      from: [{ id: "resistance", verb: "raises afterload, causing", type: "causes" }],
      why: {
        beginner: "The heart muscle thickens because it is pushing against more resistance.",
        student: "Concentric hypertrophy; stiff ventricle, later heart failure and atrial fibrillation. Seen on ECG or echocardiography.",
      },
      claims: ["CV-HTN-010"],
    },
    {
      id: "vessels",
      kind: "process",
      label: "Small and large vessel damage",
      from: [{ id: "resistance", verb: "injures vessel walls, causing", type: "causes" }],
      why: {
        beginner: "Years of high pressure scar small vessels and speed up furring of large ones.",
        student: "Arteriolosclerosis in kidney, retina and brain; accelerated atherosclerosis in coronary, carotid and peripheral arteries.",
      },
      claims: ["CV-HTN-010"],
    },
    {
      id: "organs",
      kind: "complication",
      label: "Stroke, heart disease, kidney disease, retinopathy",
      from: [
        { id: "vessels", verb: "raises the risk of", type: "risk" },
        { id: "lvh", verb: "raises the risk of", type: "risk" },
      ],
      why: "Target organ damage is looked for at diagnosis because it changes when treatment starts.",
      claims: ["CV-HTN-002"],
    },
    {
      id: "emergency",
      kind: "complication",
      label: "Accelerated hypertension",
      from: [{ id: "pressure", verb: "when very high can cause", type: "risk" }],
      why: {
        beginner: "Very high pressure can make vessels in the eye and brain leak. This is an emergency.",
        student: "180/120 mmHg or higher with retinal haemorrhage or papilloedema, or life-threatening symptoms (new confusion, chest pain, heart failure, acute kidney injury): same-day specialist review.",
      },
      claims: ["CV-HTN-005"],
    },
  ],
  mindMap: [
    { label: "Secondary causes", items: ["Kidney disease", "Renal artery stenosis", "Primary hyperaldosteronism", "Phaeochromocytoma", "Cushing's syndrome", "Coarctation of the aorta", "Sleep apnoea", "Medicines"] },
    { label: "Target organs", items: ["Heart", "Brain", "Kidney", "Retina", "Arteries"] },
    { label: "Tests", items: ["ABPM or HBPM", "Urine ACR", "Haematuria dipstick", "HbA1c", "U&E, creatinine, eGFR", "Lipids", "Fundoscopy", "12-lead ECG"] },
    { label: "Medicines", items: ["ACE inhibitor", "ARB", "Calcium-channel blocker", "Thiazide-like diuretic", "Spironolactone", "Alpha-blocker", "Beta-blocker"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: found on routine measurement", node: "pressure", presents: ["high-blood-pressure"], claims: ["CV-HTN-001"] },
      { text: "Headache, visual disturbance, confusion or chest pain when severe", node: "emergency", presents: ["headache", "chest-pain"], claims: ["CV-HTN-005"] },
      { text: "Episodic headache, sweating and palpitations (phaeochromocytoma)", node: "secondary", presents: ["palpitations"], claims: ["CV-HTN-005"] },
    ],
    signs: [
      { text: "Raised clinic blood pressure, checked in both arms", node: "pressure", claims: ["CV-HTN-001"] },
      { text: "Retinal haemorrhages or papilloedema on fundoscopy", node: "emergency", claims: ["CV-HTN-005"] },
      { text: "Radio-femoral delay, renal bruit or Cushingoid features point to a secondary cause", node: "secondary", claims: ["CV-HTN-010"] },
    ],
    labs: [
      { text: "Raised urine albumin:creatinine ratio or reduced eGFR", node: "organs", claims: ["CV-HTN-002"] },
      { text: "ECG evidence of left ventricular hypertrophy", node: "lvh", claims: ["CV-HTN-002"] },
      { text: "Low potassium may suggest hyperaldosteronism", node: "secondary", claims: ["CV-HTN-010"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Ambulatory blood pressure monitoring (home monitoring if unsuitable)",
        shows: {
          beginner: "A cuff worn through the day shows whether pressure is truly high away from the clinic.",
          student: "Offer when clinic BP is between 140/90 and 180/120 mmHg. Confirms hypertension when the daytime ABPM or HBPM average is 135/85 mmHg or higher; excludes white-coat effect.",
        },
        node: "pressure",
        claims: ["CV-HTN-001"],
      },
      { test: "Lying or seated and standing blood pressure where indicated", shows: "Postural hypotension: a fall of 20 mmHg systolic or 10 mmHg diastolic or more after standing for at least 1 minute.", node: "pressure", claims: ["CV-HTN-001"] },
    ],
    confirmatory: [
      { test: "Urine albumin:creatinine ratio and dipstick for haematuria", shows: "Kidney damage.", node: "organs", claims: ["CV-HTN-002"] },
      { test: "HbA1c, electrolytes, creatinine, eGFR, total and HDL cholesterol", shows: "Diabetes, kidney function and cardiovascular risk.", node: "organs", claims: ["CV-HTN-002"] },
      { test: "Fundoscopy and 12-lead ECG", shows: "Hypertensive retinopathy and left ventricular hypertrophy.", node: "lvh", claims: ["CV-HTN-002"] },
    ],
    definitive: [
      { test: "Specialist tests for a secondary cause where suspected", shows: "Considered in adults under 40, and in resistant or sudden hypertension (specific tests are textbook teaching).", node: "secondary", claims: ["CV-HTN-003", "CV-HTN-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "180/120 mmHg or higher with retinal haemorrhage, papilloedema or life-threatening symptoms, or suspected phaeochromocytoma: same-day specialist referral", claims: ["CV-HTN-005"] },
      { action: "180/120 mmHg or higher without those features: test for target organ damage promptly; treat at once if found, otherwise repeat the measurement within 7 days", claims: ["CV-HTN-005"] },
    ],
    firstLine: [
      { action: "Lifestyle advice: diet, exercise, alcohol, salt, smoking (not calcium, magnesium or potassium supplements to lower pressure)", claims: ["CV-HTN-003"] },
      { action: "Offer drug treatment for stage 2; discuss it for stage 1 under 80 with target organ damage, cardiovascular or renal disease, diabetes or a 10-year risk of 10% or more", claims: ["CV-HTN-003"] },
      { action: "Step 1: ACE inhibitor or ARB if type 2 diabetes, or under 55 and not of Black African or African-Caribbean family origin; otherwise a calcium-channel blocker. Never an ACE inhibitor with an ARB", claims: ["CV-HTN-004"] },
    ],
    definitive: [
      { action: "Step 2: combine an ACE inhibitor or ARB with a calcium-channel blocker or a thiazide-like diuretic. Step 3: all three classes", claims: ["CV-HTN-004"] },
      { action: "Targets: clinic below 140/90 mmHg under 80; below 150/90 mmHg at 80 and over", claims: ["CV-HTN-003"] },
    ],
    escalation: [
      { action: "Step 4 (resistant): confirm with ABPM or HBPM, check for postural hypotension and adherence; add spironolactone if potassium is 4.5 mmol/L or less, an alpha- or beta-blocker if higher; seek specialist advice if still uncontrolled on four drugs", claims: ["CV-HTN-004"] },
    ],
  },
  reasoning: [
    { answer: "Pressure is output times resistance; the kidney sets it long term through sodium excretion." },
    { answer: "Resistance rises and the kidney's sodium set point shifts, usually without one identifiable cause." },
    { answer: "Afterload thickens the left ventricle; vessel walls in brain, kidney and retina are injured." },
    { answer: "Usually no symptoms; findings are the raised reading and evidence of organ damage." },
    { answer: "White-coat effect, a secondary cause, pain or anxiety, and measurement error such as the wrong cuff size." },
    { answer: "180/120 mmHg or higher with retinal haemorrhage, papilloedema or life-threatening symptoms needs same-day referral." },
    { answer: "Confirm out of clinic, assess organs and risk, lifestyle, then stepwise drugs to target." },
    { answer: "If pressure stays high on three drugs, check adherence and the measurement before adding a fourth." },
  ],
  twist: {
    change: "The patient is 32, has a potassium of 3.1 mmol/L on no medicines, and his pressure is 170/104 mmHg.",
    consequence: "Young age and unprovoked low potassium point to a secondary cause such as primary hyperaldosteronism. NICE advises considering specialist evaluation for secondary causes in adults under 40; the choice of tests is textbook teaching.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why long-standing hypertension causes left ventricular hypertrophy.",
      prompt: "What does the ventricle pump against?",
      keyPoints: ["Raised systemic vascular resistance", "Higher afterload", "Wall stress rises", "Muscle thickens (concentric hypertrophy)"],
      model: "Narrowed arterioles raise the resistance the left ventricle must overcome. Wall stress rises with each beat, and the muscle thickens to normalise it. The thick ventricle is stiff, fills poorly and needs more oxygen.",
      rule: "More afterload, more muscle.",
    },
    q2: {
      kind: "recognition",
      stem: "A 49-year-old woman has a clinic blood pressure of 152/94 mmHg on two readings.",
      prompt: "How should the diagnosis be confirmed?",
      keyPoints: ["Between 140/90 and 180/120", "Offer ABPM", "HBPM if ABPM unsuitable", "135/85 or higher confirms"],
      model: "Offer ambulatory blood pressure monitoring; hypertension is confirmed if the daytime average is 135/85 mmHg or higher.",
      answerLabel: "Ambulatory monitoring",
      rule: "Clinic suggests, ABPM confirms.",
    },
    q3: {
      kind: "management",
      stem: "A 62-year-old white man without diabetes has confirmed stage 2 hypertension.",
      lead: "First-line medicine?",
      options: [
        { text: "Calcium-channel blocker", why: "Correct. NG136 1.4.35: aged 55 or over without type 2 diabetes." },
        { text: "ACE inhibitor", why: "Step 1 for under 55 or type 2 diabetes.", errorType: "threshold" },
        { text: "Beta-blocker", why: "Reserved for step 4 when potassium is above 4.5 mmol/L.", errorType: "sequencing" },
        { text: "Spironolactone", why: "A step 4 option.", errorType: "sequencing" },
        { text: "ACE inhibitor plus ARB", why: "Do not combine.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Age 55 or over without type 2 diabetes: calcium-channel blocker.",
      rule: "55 and over: CCB.",
    },
    q4: {
      kind: "management",
      stem: "A 45-year-old man of Black Caribbean family origin with type 2 diabetes has confirmed hypertension.",
      lead: "First-line medicine?",
      options: [
        { text: "Angiotensin receptor blocker", why: "Correct. Type 2 diabetes: ACE inhibitor or ARB at any age or family origin (1.4.32); an ARB is preferred in this group (1.4.30)." },
        { text: "Calcium-channel blocker", why: "Would be step 1 without type 2 diabetes.", errorType: "discrimination" },
        { text: "Thiazide-like diuretic", why: "Used if a calcium-channel blocker is unsuitable, or at step 2.", errorType: "sequencing" },
        { text: "Beta-blocker", why: "Not a step 1 choice.", errorType: "knowledge" },
        { text: "No medicine until 55", why: "Age does not delay treatment.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Diabetes overrides age and family origin at step 1.",
      rule: "Type 2 diabetes: ACE inhibitor or ARB first.",
    },
    q5: {
      kind: "discrimination",
      stem: "Blood pressure is 196/124 mmHg. Which finding makes same-day referral necessary?",
      lead: "Choose one.",
      options: [
        { text: "Papilloedema on fundoscopy", why: "Correct. NG136 1.5.2." },
        { text: "A body mass index of 33 kg/m2", why: "A risk factor, not an emergency sign.", errorType: "discrimination" },
        { text: "A family history of hypertension", why: "Does not change urgency.", errorType: "application" },
        { text: "Age over 60", why: "Not a criterion.", errorType: "knowledge" },
        { text: "Mild ankle swelling on amlodipine", why: "A medicine side effect.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Retinal haemorrhage or papilloedema, or life-threatening symptoms, with 180/120 mmHg or higher: same-day referral.",
      rule: "High pressure plus the eye or the brain: today.",
    },
  },
  levels: {
    "Genes, age, salt, weight, alcohol": { beginner: "Family, age, salt and weight" },
    "A secondary cause": { beginner: "Another illness behind it" },
    "Raised vascular resistance and sodium retention": { beginner: "Tighter arteries, more salt and water" },
    "Sustained high blood pressure": { beginner: "Pressure stays high" },
    "Left ventricular hypertrophy": { beginner: "The heart muscle thickens" },
    "Small and large vessel damage": { beginner: "Blood vessels are scarred" },
    "Stroke, heart disease, kidney disease, retinopathy": { beginner: "Harm to brain, heart, kidneys and eyes" },
    "Accelerated hypertension": { beginner: "Dangerously high pressure" },
  },
  enquiry: {
    opening: "The first tablet chosen depends partly on a person's age and family origin. How good is the reasoning behind that?",
    questions: [
      {
        question: "Should the first medicine be chosen by age and family origin, or by measuring the individual's biology?",
        status: "debated",
        answer: {
          beginner: "On average, some groups respond better to certain tablets, but individuals vary a lot, so the rule is a starting point.",
          student: "Older people and people of Black African or African-Caribbean family origin more often have low-renin hypertension, where drugs blocking the renin-angiotensin system lower pressure less on average. Critics argue family origin is a crude proxy.",
          advanced: "Within-group variation in response exceeds between-group differences in several analyses; renin-guided or crossover-based personalised selection has been proposed but is not standard UK practice.",
        },
        discriminate: "Would a measured renin level predict an individual's response better than age and family origin do?",
        limits: "Trials were not designed to compare selection strategies, and self-reported origin mixes ancestry with environment.",
        claims: ["CV-HTN-010"],
      },
    ],
  },
  sources: [S.ng136, S.textbook],
  claims: [
    { id: "CV-HTN-001", text: "Measure in both arms; if clinic BP is 140/90 mmHg or higher and below 180/120, offer ABPM (HBPM if unsuitable or not tolerated) to confirm; confirm hypertension with clinic 140/90 or higher and daytime ABPM or HBPM average 135/85 or higher. Postural hypotension: fall of 20 mmHg systolic or 10 mmHg diastolic or more after standing at least 1 minute.", source: "nice-ng136", locator: "Recommendations 1.1.1 to 1.1.6, 1.2.3, 1.2.4, 1.2.8", review: "unreviewed" },
    { id: "CV-HTN-002", text: "For all with hypertension offer: urine ACR and haematuria dipstick; HbA1c, electrolytes, creatinine, eGFR, total and HDL cholesterol; fundal examination; 12-lead ECG. Assess cardiovascular risk and target organ damage.", source: "nice-ng136", locator: "Recommendations 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "CV-HTN-003", text: "Lifestyle advice; no calcium, magnesium or potassium supplements to reduce BP. Offer drugs for stage 2 at any age; discuss drugs for stage 1 under 80 with target organ damage, established cardiovascular disease, renal disease, diabetes or 10-year risk 10% or more; consider under 60 with risk below 10%; consider over 80 if clinic BP over 150/90; under 40 consider specialist evaluation for secondary causes. Targets: under 80 clinic below 140/90 (ABPM or HBPM below 135/85); 80 and over below 150/90 (below 145/85).", source: "nice-ng136", locator: "Recommendations 1.4.1 to 1.4.7, 1.4.9, 1.4.10, 1.4.12 to 1.4.14, 1.4.20 to 1.4.22", review: "unreviewed" },
    { id: "CV-HTN-004", text: "Step 1: ACE inhibitor or ARB if type 2 diabetes (any age or family origin) or under 55 and not of Black African or African-Caribbean family origin; CCB if 55 or over or of Black African or African-Caribbean family origin without type 2 diabetes; consider ARB in preference to ACE inhibitor for Black African or African-Caribbean family origin; do not combine ACE inhibitor and ARB; thiazide-like diuretic such as indapamide if a diuretic is used. Step 2: add CCB or thiazide-like diuretic to ACE inhibitor or ARB, or ACE inhibitor, ARB or thiazide-like diuretic to CCB. Step 3: ACE inhibitor or ARB plus CCB plus thiazide-like diuretic. Step 4: confirm resistant hypertension with ABPM or HBPM, assess postural hypotension and adherence; consider low-dose spironolactone if potassium 4.5 mmol/L or less, alpha- or beta-blocker if above 4.5; specialist advice if uncontrolled on 4 drugs.", source: "nice-ng136", locator: "Recommendations 1.4.30, 1.4.32, 1.4.34, 1.4.35, 1.4.38, 1.4.41, 1.4.42, 1.4.45 to 1.4.47, 1.4.49, 1.4.51, 1.4.52", review: "unreviewed" },
    { id: "CV-HTN-005", text: "Clinic BP 180/120 mmHg or higher: same-day specialist referral if retinal haemorrhage or papilloedema (accelerated hypertension) or life-threatening symptoms such as new confusion, chest pain, signs of heart failure or acute kidney injury; same-day referral if suspected phaeochromocytoma (for example labile or postural hypotension, headache, palpitations, pallor, abdominal pain or diaphoresis). Otherwise investigate target organ damage as soon as possible: if found, consider starting treatment immediately; if not, repeat clinic BP within 7 days.", source: "nice-ng136", locator: "Recommendations 1.5.1 to 1.5.3", review: "unreviewed" },
    { id: "CV-HTN-010", text: "Cardiac output and resistance, pressure natriuresis, arteriolar remodelling, left ventricular hypertrophy, target organ pathology, the list and features of secondary causes and their tests, low-renin hypertension and the debate on ancestry-based prescribing. Stage 1 and stage 2 definitions come from NG136's 'terms used' section, not re-read on this check. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
