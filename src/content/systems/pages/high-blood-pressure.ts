import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * High blood pressure as a presentation: confirming a raised reading, separating essential from secondary hypertension,
 * assessing organ damage and recognising emergencies. Teaching draft, not clinically reviewed. Thresholds and the drug
 * sequence come from general UK teaching and have not yet been checked against UK guidance.
 */
export const highBloodPressure: TopicPage = {
  slug: "high-blood-pressure",
  vignette: {
    text:
      "A 34-year-old woman is found to have a blood pressure of 168/102 mmHg at a contraception review. A repeat at the end of the consultation is similar. She has no symptoms apart from occasional cramps and feeling tired. She takes no regular medicines. Blood tests from last month show sodium 143 mmol/L and potassium 3.1 mmol/L.",
    question: "What is the next step for the blood pressure, and what does her age and potassium suggest?",
    reveal:
      "She needs the reading confirmed out of clinic, with ambulatory or home blood pressure monitoring, and an assessment for organ damage. Hypertension at a young age with a low potassium suggests a secondary cause, most likely primary hyperaldosteronism: excess aldosterone retains sodium and water and wastes potassium. Check the aldosterone to renin ratio and refer to a specialist. Because she is under 40, she should be referred for assessment of secondary causes anyway.",
  },
  summary: {
    beginner:
      "Blood pressure is the force of blood pushing on artery walls. If it stays high for years it silently damages the heart, brain, kidneys and eyes. One high reading is not enough to diagnose it: it must be checked at home or with a 24-hour monitor. Most high blood pressure has no single cause, but in young people, or when blood tests are odd, doctors look for a hidden cause such as a hormone problem or narrowed kidney artery.",
    student:
      "Clinic blood pressure of 140/90 mmHg or more is confirmed with ambulatory (ABPM) or home monitoring (HBPM), where 135/85 mmHg or more confirms hypertension. Most is essential (primary). Secondary causes: renal (chronic kidney disease, renal artery stenosis), endocrine (primary hyperaldosteronism, Cushing syndrome, phaeochromocytoma, thyroid disease), coarctation of the aorta, medicines and substances (NSAIDs, combined oral contraceptive, steroids, alcohol, liquorice), obstructive sleep apnoea, and pre-eclampsia in pregnancy. Assess organ damage and risk: urine albumin to creatinine ratio (ACR) and dipstick for blood, renal function, HbA1c, lipids, ECG, fundoscopy and a cardiovascular risk score. Refer people under 40 and those with clues to a secondary cause. Clinic pressure of 180/120 mmHg or more with retinal haemorrhage, papilloedema or new organ damage needs same-day specialist assessment. Treatment: lifestyle, then stepwise drugs (ACE inhibitor or angiotensin receptor blocker, calcium-channel blocker, thiazide-like diuretic).",
    advanced:
      "Long-term blood pressure is set by the kidney: arterial pressure rises until sodium excretion matches intake (pressure natriuresis), so most chronic hypertension implies a shifted renal pressure-natriuresis relationship, whether from intrinsic renal disease, excess aldosterone, sympathetic activity or salt sensitivity. Primary hyperaldosteronism is more common than once thought, and potassium is often normal. White-coat and masked hypertension are the reason out-of-clinic measurement matters; ABPM also shows loss of the normal nocturnal dip, which carries independent risk.",
  },
  normal: {
    beginner: "Blood pressure depends on how much blood the heart pumps and how tight the arteries are. The kidneys and hormones keep it steady over days.",
    student:
      "Mean arterial pressure equals cardiac output times systemic vascular resistance. The baroreflex corrects moment-to-moment changes; the kidney, the renin-angiotensin-aldosterone system and sodium balance set the long-term level.",
    advanced: "Baroreceptors reset to a sustained higher pressure within days, which is why they cannot prevent chronic hypertension; the renal pressure-natriuresis curve determines the long-term set point.",
  },
  keyPoints: [
    "Confirm a raised clinic reading with ambulatory or home monitoring before diagnosing.",
    "Clinic 140/90 mmHg or more; ambulatory or home average 135/85 mmHg or more confirms hypertension.",
    "Young age, low potassium, resistant hypertension or sudden onset: look for a secondary cause.",
    "Assess organ damage: urine ACR, renal function, HbA1c, lipids, ECG, fundi.",
    "180/120 mmHg or more with retinal haemorrhage, papilloedema or organ damage: same-day referral.",
  ],
  mechanism: [
    {
      id: "set",
      kind: "trigger",
      label: "Cardiac output, vascular resistance and the kidney set blood pressure",
      why: {
        beginner: "Pressure depends on how much the heart pumps, how tight the arteries are and how much salt and water the kidneys keep.",
        student: "MAP = CO x SVR; long-term pressure is set by renal sodium handling and the renin-angiotensin-aldosterone system.",
      },
      claims: ["CVP-HBP-010"],
    },
    {
      id: "essential",
      kind: "process",
      label: "Essential hypertension: many small influences raise the set point",
      from: [{ id: "set", verb: "is raised gradually in", type: "causes" }],
      predict: "If salt intake rises but the kidney is healthy, what stops blood pressure rising for good?",
      why: {
        beginner: "Age, weight, salt, alcohol, inactivity and family genes slowly push the pressure up.",
        student: "Polygenic susceptibility with high salt intake, obesity, alcohol, inactivity and arterial stiffening with age; about nine in ten cases have no single cause.",
      },
      claims: ["CVP-HBP-010"],
    },
    {
      id: "renal",
      kind: "process",
      label: "Kidney disease or renal artery stenosis activates renin",
      from: [{ id: "set", verb: "is raised by", type: "causes" }],
      why: {
        beginner: "Damaged kidneys, or a narrowed artery to a kidney, hold on to salt and release a hormone that tightens arteries.",
        student: "CKD impairs sodium excretion; renal artery stenosis (atheroma in older people, fibromuscular dysplasia in young women) lowers renal perfusion and drives renin release. Clues: rising creatinine after an ACE inhibitor, flash pulmonary oedema, a renal bruit.",
      },
      claims: ["CVP-HBP-010"],
    },
    {
      id: "endocrine",
      kind: "process",
      label: "Hormone excess retains sodium or constricts vessels",
      from: [{ id: "set", verb: "is raised by", type: "causes" }],
      why: {
        beginner: "Too much of certain hormones makes the body keep salt or squeezes the arteries.",
        student: "Primary hyperaldosteronism (sodium retention, potassium loss), Cushing syndrome, phaeochromocytoma (episodic headache, sweating, palpitations), hyperthyroidism. Also coarctation, drugs (NSAIDs, oestrogens, steroids), sleep apnoea and pre-eclampsia.",
      },
      claims: ["CVP-HBP-010"],
    },
    {
      id: "raised",
      kind: "sign",
      label: "Sustained raised blood pressure on repeated or ambulatory readings",
      from: [
        { id: "essential", verb: "shows as", type: "reveals" },
        { id: "renal", verb: "shows as", type: "reveals" },
        { id: "endocrine", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "Usually no symptoms. The raised pressure is only found by measuring it, and must be confirmed outside the clinic.",
        student: "Usually asymptomatic. White-coat hypertension (high in clinic only) and masked hypertension (normal in clinic) are why ABPM or HBPM confirms the diagnosis.",
      },
      claims: ["CVP-HBP-020"],
    },
    {
      id: "clue",
      kind: "lab",
      label: "Low potassium, raised creatinine or abnormal urine suggests a secondary cause",
      from: [
        { id: "renal", verb: "may be revealed by", type: "reveals" },
        { id: "endocrine", verb: "may be revealed by", type: "reveals" },
      ],
      why: {
        beginner: "Some blood and urine tests point to a hidden cause such as a kidney or hormone problem.",
        student: "Hypokalaemia with raised aldosterone to renin ratio suggests hyperaldosteronism; proteinuria, haematuria and low eGFR suggest renal disease; plasma or urine metanephrines for phaeochromocytoma.",
      },
      claims: ["CVP-HBP-010", "CVP-HBP-020"],
    },
    {
      id: "organ",
      kind: "complication",
      label: "Target organ damage: heart, brain, kidneys, eyes",
      from: [{ id: "raised", verb: "over years causes", type: "risk" }],
      why: {
        beginner: "Years of high pressure strain the heart and damage arteries in the brain, kidneys and eyes.",
        student: "Left ventricular hypertrophy and heart failure, stroke (ischaemic and haemorrhagic), myocardial infarction, CKD with albuminuria, hypertensive retinopathy, peripheral arterial disease, vascular dementia.",
      },
      claims: ["CVP-HBP-010"],
    },
    {
      id: "emergency",
      kind: "complication",
      label: "Accelerated hypertension with retinal haemorrhage or papilloedema",
      from: [{ id: "raised", verb: "if severe and rapid causes", type: "risk" }],
      why: "Very high pressure overwhelms autoregulation, causing fibrinoid necrosis of arterioles: retinal haemorrhages and papilloedema, encephalopathy, acute kidney injury, heart failure or dissection.",
      claims: ["CVP-HBP-010", "CVP-HBP-020"],
    },
  ],
  mindMap: [
    { label: "Primary", items: ["Essential hypertension", "Age, salt, obesity, alcohol, inactivity, family history"] },
    { label: "Renal", items: ["Chronic kidney disease", "Renal artery stenosis", "Polycystic kidney disease", "Glomerulonephritis"] },
    { label: "Endocrine", items: ["Primary hyperaldosteronism", "Cushing syndrome", "Phaeochromocytoma", "Hyperthyroidism", "Acromegaly"] },
    { label: "Other", items: ["Coarctation of the aorta", "Obstructive sleep apnoea", "NSAIDs, oestrogens, steroids, liquorice", "Pre-eclampsia", "White-coat effect"] },
    { label: "Red flags", items: ["180/120 mmHg or more", "Retinal haemorrhage or papilloedema", "Confusion, chest pain, breathlessness", "Acute kidney injury", "Pregnancy over 20 weeks", "Under 40"] },
    { label: "Key tests", items: ["ABPM or HBPM", "Urine ACR and dipstick", "Renal function and electrolytes", "HbA1c and lipids", "ECG", "Fundoscopy", "Aldosterone to renin ratio"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: found on routine measurement", node: "raised" },
      { text: "Episodic headache, sweating and palpitations", node: "endocrine", presents: ["headache", "palpitations"] },
      { text: "Snoring with daytime sleepiness", node: "endocrine", presents: ["snoring"] },
      { text: "Severe headache, visual disturbance, confusion, chest pain or breathlessness", node: "emergency", presents: ["headache", "vision-change-loss-acute-and-gradual", "confusion-acute-and-chronic", "chest-pain"], claims: ["CVP-HBP-020"] },
    ],
    signs: [
      { text: "Raised blood pressure on repeated measurement in both arms", node: "raised", claims: ["CVP-HBP-001"] },
      { text: "Radio-femoral delay or weak femoral pulses (coarctation)", node: "endocrine" },
      { text: "Renal bruit, palpable kidneys", node: "renal" },
      { text: "Cushingoid features, tremor or goitre", node: "endocrine", presents: ["weight-gain", "tremor"] },
      { text: "Retinal changes, displaced apex beat, ankle swelling", node: "organ", presents: ["peripheral-oedema-and-ankle-swelling"] },
    ],
    labs: [
      { text: "Low potassium with raised aldosterone to renin ratio", node: "clue", presents: ["electrolyte-abnormalities"], claims: ["CVP-HBP-020"] },
      { text: "Raised creatinine, albuminuria or haematuria", node: "clue", presents: ["abnormal-urinalysis", "chronic-kidney-disease-presentation"] },
      { text: "Left ventricular hypertrophy on ECG", node: "organ" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Repeat clinic readings in both arms, then ABPM (or HBPM if ABPM is unsuitable)",
        shows: {
          beginner: "Checks whether the pressure is really high outside the clinic.",
          student: "Confirms hypertension and stage; excludes white-coat effect. Check standing pressure if postural symptoms, diabetes or older age.",
        },
        node: "raised",
        claims: ["CVP-HBP-001"],
      },
      { test: "Urine ACR and dipstick for blood; renal function and electrolytes; HbA1c; lipids; 12-lead ECG; fundoscopy", shows: "Organ damage, renal disease, potassium, diabetes and cardiovascular risk.", node: "clue", claims: ["CVP-HBP-002"] },
      { test: "Cardiovascular risk score", shows: "Ten-year risk to guide statin and treatment decisions.", node: "organ", claims: ["CVP-HBP-002"] },
    ],
    confirmatory: [
      { test: "Targeted tests for a secondary cause: aldosterone to renin ratio, metanephrines, renal imaging, cortisol tests, thyroid function, sleep study", shows: "Hyperaldosteronism, phaeochromocytoma, renal artery stenosis or renal disease, Cushing syndrome, thyroid disease, sleep apnoea.", node: "endocrine", claims: ["CVP-HBP-020"] },
    ],
    definitive: [
      { test: "Specialist investigation (adrenal imaging and venous sampling, renal angiography, echocardiography)", shows: "Localises an adrenal source or renal artery lesion; measures left ventricular mass and function.", node: "renal", claims: ["CVP-HBP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Clinic pressure 180/120 mmHg or more with retinal haemorrhage, papilloedema or life-threatening symptoms: same-day specialist referral; without these, test for organ damage urgently and consider starting treatment without waiting for ABPM", claims: ["CVP-HBP-005"] },
      { action: "Pregnant woman with raised pressure after 20 weeks: assess for pre-eclampsia the same day", claims: ["CVP-HBP-020"] },
    ],
    firstLine: [
      { action: "Lifestyle for everyone: less salt, weight loss, regular exercise, less alcohol and caffeine, stop smoking; stop or change causative medicines", claims: ["CVP-HBP-003", "CVP-HBP-020"] },
      { action: "Step 1 drug: ACE inhibitor or angiotensin receptor blocker if under 55 or with type 2 diabetes; calcium-channel blocker if 55 or over, or of Black African or African-Caribbean family origin without diabetes", claims: ["CVP-HBP-004"] },
    ],
    definitive: [
      { action: "Step 2 and 3: add the other class, then a thiazide-like diuretic; check adherence before escalating", claims: ["CVP-HBP-004"] },
      { action: "Resistant hypertension: confirm with ABPM, check adherence, then add low-dose spironolactone or an alpha- or beta-blocker guided by potassium, and seek specialist advice", claims: ["CVP-HBP-004", "CVP-HBP-020"] },
      { action: "Treat any secondary cause (for example adrenalectomy or a mineralocorticoid receptor antagonist in hyperaldosteronism)", claims: ["CVP-HBP-020"] },
    ],
    escalation: [
      { action: "Refer to a specialist if under 40 with hypertension, if a secondary cause is suspected, or if pressure stays uncontrolled on four drugs", claims: ["CVP-HBP-020"] },
    ],
  },
  reasoning: [
    { answer: "Pressure equals cardiac output times resistance; the kidney and hormones set its long-term level." },
    { answer: "Many small influences (essential) or a single renal, endocrine or drug cause shift the set point upwards." },
    { answer: "Years of raised pressure damage the heart, brain, kidneys and eyes; very high pressure causes acute organ injury." },
    { answer: "Usually found by chance; symptoms suggest a secondary cause or an emergency." },
    { answer: "Most likely: essential hypertension or white-coat effect. Next: CKD, hyperaldosteronism, drugs, sleep apnoea. Most dangerous: accelerated hypertension, pre-eclampsia, phaeochromocytoma, coarctation." },
    { answer: "180/120 mmHg or more with retinal haemorrhage or papilloedema, new confusion, chest pain, breathlessness, acute kidney injury, or raised pressure in pregnancy." },
    { answer: "Confirm out of clinic, assess organ damage and risk, look for secondary causes when there are clues, then lifestyle and stepwise drugs." },
    { answer: "Age under 40, abnormal potassium or renal tests, resistance to treatment or pregnancy changes the plan." },
  ],
  twist: {
    change: "The woman is 58, has a normal potassium and renal function, a clinic reading of 152/94 mmHg and an ambulatory average of 142/88 mmHg.",
    consequence: "This is essential hypertension, stage 1 on ambulatory readings. Assess organ damage and cardiovascular risk, offer lifestyle advice, and start a calcium-channel blocker if treatment is indicated, as she is over 55.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how excess aldosterone raises blood pressure and lowers potassium.",
      prompt: "What does aldosterone do in the collecting duct?",
      keyPoints: ["Aldosterone acts on principal cells", "More sodium channels and sodium reabsorption", "Water follows, expanding volume", "Lumen becomes more negative", "Potassium secreted into urine"],
      model: "Aldosterone increases epithelial sodium channels and the sodium pump in the collecting duct, so more sodium is reabsorbed and water follows, expanding plasma volume and raising pressure. Sodium reabsorption makes the lumen more negative, which drives potassium (and hydrogen ion) secretion, causing hypokalaemia and alkalosis.",
      rule: "Aldosterone: keep sodium, lose potassium.",
    },
    q2: {
      kind: "recognition",
      stem: "A 49-year-old man has a blood pressure of 224/132 mmHg, a severe headache and blurred vision. Fundoscopy shows flame haemorrhages and swollen optic discs.",
      prompt: "What is this and what do you do?",
      keyPoints: ["Severe hypertension", "Retinal haemorrhages and papilloedema", "Accelerated (malignant) hypertension", "Same-day specialist assessment", "Controlled, not abrupt, lowering"],
      model: "Accelerated (malignant) hypertension with retinopathy. Refer the same day for specialist care; assess for encephalopathy, kidney injury and heart failure; lower pressure in a controlled way, avoiding a sudden fall.",
      answerLabel: "Accelerated hypertension",
      rule: "Very high pressure plus swollen discs: same day.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 36-year-old man has hypertension needing three drugs, a potassium of 3.0 mmol/L off diuretics, and a high aldosterone to renin ratio.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Primary hyperaldosteronism", why: "Correct. Autonomous aldosterone with suppressed renin." },
        { text: "Renal artery stenosis", why: "Raises aldosterone through renin, so renin is high and the ratio is not raised.", errorType: "mechanism" },
        { text: "Phaeochromocytoma", why: "Episodic symptoms and raised metanephrines; potassium is usually normal.", errorType: "discrimination" },
        { text: "Essential hypertension", why: "Does not explain hypokalaemia with a raised ratio.", errorType: "discrimination" },
        { text: "Cushing syndrome", why: "Can lower potassium but has cushingoid features and does not raise the ratio.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "High aldosterone with low renin means the adrenal is driving aldosterone; high both means renin-driven (secondary) hyperaldosteronism.",
      rule: "High aldosterone, low renin: primary.",
    },
    q4: {
      kind: "investigation",
      stem: "A 52-year-old man has a clinic reading of 156/96 mmHg, repeated at 152/94 mmHg. He has no symptoms.",
      lead: "What is the next investigation to confirm the diagnosis?",
      options: [
        { text: "Ambulatory blood pressure monitoring", why: "Correct. Confirms sustained hypertension and excludes white-coat effect." },
        { text: "Renal artery imaging", why: "Only if a renovascular cause is suspected.", errorType: "sequencing" },
        { text: "Echocardiogram", why: "Not needed to diagnose hypertension.", errorType: "application" },
        { text: "Plasma metanephrines", why: "Only with features of phaeochromocytoma.", errorType: "application" },
        { text: "No test: start treatment on clinic readings", why: "Clinic readings alone risk overdiagnosis unless the pressure is severe.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Clinic readings of 140/90 mmHg or more are confirmed out of clinic, with organ damage tests done meanwhile.",
      rule: "Confirm outside the clinic.",
    },
    q5: {
      kind: "management",
      stem: "A 62-year-old white man without diabetes has confirmed stage 2 hypertension. Lifestyle advice has been given.",
      lead: "Which is the most appropriate first drug?",
      options: [
        { text: "Calcium-channel blocker (for example amlodipine)", why: "Correct. First step for those 55 or over without diabetes." },
        { text: "ACE inhibitor", why: "First choice under 55 or with type 2 diabetes.", errorType: "threshold" },
        { text: "Bendroflumethiazide", why: "Thiazide-like diuretics (such as indapamide) are a later step.", errorType: "sequencing" },
        { text: "Atenolol", why: "Beta-blockers are not a first step for uncomplicated hypertension.", errorType: "knowledge" },
        { text: "Spironolactone", why: "Reserved for resistant hypertension.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Age and diabetes status decide step 1: ACE inhibitor or ARB under 55 or with diabetes; calcium-channel blocker otherwise.",
      rule: "55 or over: calcium-channel blocker first.",
    },
  },
  levels: {
    "Cardiac output, vascular resistance and the kidney set blood pressure": { beginner: "Heart, arteries and kidneys set the pressure" },
    "Essential hypertension: many small influences raise the set point": { beginner: "Usual high blood pressure, with no single cause" },
    "Kidney disease or renal artery stenosis activates renin": { beginner: "A kidney problem raises the pressure" },
    "Hormone excess retains sodium or constricts vessels": { beginner: "A hormone problem raises the pressure" },
    "Sustained raised blood pressure on repeated or ambulatory readings": { beginner: "Pressure stays high when checked again" },
    "Low potassium, raised creatinine or abnormal urine suggests a secondary cause": { beginner: "Tests point to a hidden cause" },
    "Target organ damage: heart, brain, kidneys, eyes": { beginner: "Damage to heart, brain, kidneys and eyes" },
    "Accelerated hypertension with retinal haemorrhage or papilloedema": { beginner: "Dangerously high pressure damaging the eyes" },
  },
  enquiry: {
    opening: "Most hypertension is called essential, which really means that no single cause has been found.",
    questions: [
      {
        question: "Is essential hypertension a disorder of the kidney, the nervous system or the arteries?",
        status: "debated",
        answer: {
          beginner: "Probably all three, in different amounts in different people. Scientists still argue about which starts it.",
          student: "Kidney transplant experiments in animals suggest the kidney carries the tendency; sympathetic overactivity is prominent in young, obese people; arterial stiffening dominates in older people with isolated systolic hypertension.",
          advanced: "Pressure natriuresis theory says sustained hypertension requires a renal shift, but the trigger for that shift (inflammation, sympathetic tone, low nephron number from birth weight, salt sensitivity) may differ between people, which may explain why responses to drug classes vary with age and ancestry.",
        },
        discriminate: "Does renal denervation or blocking a specific pathway lower pressure only in people whose measured mechanism matches it?",
        limits: "Human evidence is largely associative; animal models do not capture the mix of causes in people.",
        claims: ["CVP-HBP-010"],
      },
    ],
  },
  sources: [S.ng136, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-HBP-010", text: "Determinants of blood pressure, baroreflex resetting and renal pressure natriuresis; contributors to essential hypertension; renal, endocrine and other secondary causes and their clues; aldosterone action in the collecting duct; target organ damage; pathophysiology of accelerated hypertension; and competing explanations of essential hypertension. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-HBP-001", text: "Measure in both arms; if clinic BP is 140/90 mmHg or higher and below 180/120, offer ABPM (HBPM if unsuitable or not tolerated) to confirm; confirm hypertension with clinic 140/90 or higher and daytime ABPM or HBPM average 135/85 or higher. Postural hypotension: fall of 20 mmHg systolic or 10 mmHg diastolic or more after standing at least 1 minute.", source: "nice-ng136", locator: "Recommendations 1.1.1 to 1.1.6, 1.2.3, 1.2.4, 1.2.8", review: "unreviewed" },
    { id: "CVP-HBP-002", text: "For all with hypertension offer: urine ACR and haematuria dipstick; HbA1c, electrolytes, creatinine, eGFR, total and HDL cholesterol; fundal examination; 12-lead ECG. Assess cardiovascular risk and target organ damage.", source: "nice-ng136", locator: "Recommendations 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "CVP-HBP-003", text: "Lifestyle advice; no calcium, magnesium or potassium supplements to reduce BP. Offer drugs for stage 2 at any age; discuss drugs for stage 1 under 80 with target organ damage, established cardiovascular disease, renal disease, diabetes or 10-year risk 10% or more; consider under 60 with risk below 10%; consider over 80 if clinic BP over 150/90; under 40 consider specialist evaluation for secondary causes. Targets: under 80 clinic below 140/90 (ABPM or HBPM below 135/85); 80 and over below 150/90 (below 145/85).", source: "nice-ng136", locator: "Recommendations 1.4.1 to 1.4.7, 1.4.9, 1.4.10, 1.4.12 to 1.4.14, 1.4.20 to 1.4.22", review: "unreviewed" },
    { id: "CVP-HBP-004", text: "Step 1: ACE inhibitor or ARB if type 2 diabetes (any age or family origin) or under 55 and not of Black African or African-Caribbean family origin; CCB if 55 or over or of Black African or African-Caribbean family origin without type 2 diabetes; consider ARB in preference to ACE inhibitor for Black African or African-Caribbean family origin; do not combine ACE inhibitor and ARB; thiazide-like diuretic such as indapamide if a diuretic is used. Step 2: add CCB or thiazide-like diuretic to ACE inhibitor or ARB, or ACE inhibitor, ARB or thiazide-like diuretic to CCB. Step 3: ACE inhibitor or ARB plus CCB plus thiazide-like diuretic. Step 4: confirm resistant hypertension with ABPM or HBPM, assess postural hypotension and adherence; consider low-dose spironolactone if potassium 4.5 mmol/L or less, alpha- or beta-blocker if above 4.5; specialist advice if uncontrolled on 4 drugs.", source: "nice-ng136", locator: "Recommendations 1.4.30, 1.4.32, 1.4.34, 1.4.35, 1.4.38, 1.4.41, 1.4.42, 1.4.45 to 1.4.47, 1.4.49, 1.4.51, 1.4.52", review: "unreviewed" },
    { id: "CVP-HBP-005", text: "Clinic BP 180/120 mmHg or higher: same-day specialist referral if retinal haemorrhage or papilloedema (accelerated hypertension) or life-threatening symptoms such as new confusion, chest pain, signs of heart failure or acute kidney injury; same-day referral if suspected phaeochromocytoma (for example labile or postural hypotension, headache, palpitations, pallor, abdominal pain or diaphoresis). Otherwise investigate target organ damage as soon as possible: if found, consider starting treatment immediately; if not, repeat clinic BP within 7 days.", source: "nice-ng136", locator: "Recommendations 1.5.1 to 1.5.3", review: "unreviewed" },
    { id: "CVP-HBP-020", text: "Diagnosis with clinic 140/90 mmHg confirmed by ABPM or HBPM of 135/85 mmHg or more; organ damage tests (urine ACR and dipstick, renal function, HbA1c, lipids, ECG, fundoscopy) and cardiovascular risk scoring; tests for secondary causes; same-day referral for 180/120 mmHg or more with retinal haemorrhage, papilloedema or life-threatening symptoms; same-day pre-eclampsia assessment in pregnancy; lifestyle measures; step 1 ACE inhibitor or ARB under 55 or with type 2 diabetes, calcium-channel blocker if 55 or over or of Black African or African-Caribbean origin without diabetes; then combination and a thiazide-like diuretic; spironolactone or alpha- or beta-blocker for resistant hypertension; specialist referral under 40 or with suspected secondary cause. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
