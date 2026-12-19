import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperkalaemia and hypokalaemia. The mechanism map follows hyperkalaemia; hypokalaemia is covered in the
 * summary, findings, management and questions. Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const hyperkalaemiaHypokalaemia: TopicPage = {
  slug: "hyperkalaemia-hypokalaemia",
  vignette: {
    text:
      "A 72-year-old man with chronic kidney disease and heart failure takes ramipril and spironolactone. Five days ago he was started on trimethoprim for a urinary infection. He now feels weak all over and found it hard to climb the stairs. His pulse is 48 a minute. His potassium is 7.2 mmol/L and the sample was not haemolysed. The ECG shows tall peaked T waves, no visible P waves and a broad QRS.",
    question: "Why has his potassium risen now, and why is the ECG the most urgent result in front of you?",
    reveal:
      "Severe hyperkalaemia with cardiac toxicity. Kidneys that were already struggling to excrete potassium were blocked further by three medicines that each reduce potassium secretion in the distal nephron. High potassium outside cells partly depolarises heart muscle, which slows conduction and can end in cardiac arrest within minutes. Give intravenous calcium at once to protect the heart, then insulin with glucose and nebulised salbutamol to move potassium into cells, stop the three medicines and arrange removal of potassium from the body.",
  },
  summary: {
    beginner:
      "Potassium is the main salt inside cells, and the small amount in the blood sets how easily heart and muscle cells fire. The kidneys control it. Too much, usually from kidney problems or certain medicines, can stop the heart with little warning. Too little, usually from water tablets, vomiting or diarrhoea, causes weakness, cramps and an irregular heartbeat.",
    student:
      "Normal plasma potassium is about 3.5 to 5.3 mmol/L. Hyperkalaemia is commonly graded mild (5.5 to 5.9), moderate (6.0 to 6.4) and severe (6.5 mmol/L or more). Causes: reduced excretion (acute kidney injury, chronic kidney disease, ACE inhibitors, angiotensin receptor blockers, spironolactone, trimethoprim, NSAIDs, adrenal insufficiency), shift out of cells (acidosis, insulin deficiency, rhabdomyolysis, tumour lysis) and excess intake; exclude a spurious result from haemolysis. ECG: peaked T waves, flat P waves, long PR, broad QRS, sine wave. Emergency treatment: intravenous calcium to stabilise the myocardium, insulin with glucose and salbutamol to shift potassium into cells, then removal by the kidneys, a potassium binder or dialysis. Hypokalaemia (below 3.5): diuretics, vomiting, diarrhoea, hyperaldosteronism, insulin and beta-agonists, hypomagnesaemia. ECG: flat T waves, U waves, ST depression. Replace orally if mild, by slow, dilute intravenous infusion if severe, and correct magnesium.",
    advanced:
      "Plasma potassium reflects distribution as much as total body content: a patient in diabetic ketoacidosis is hyperkalaemic yet potassium depleted. ECG changes correlate poorly with the level, so a normal ECG does not make a potassium of 6.5 mmol/L safe, and chronic hyperkalaemia is tolerated better than an acute rise. In hypokalaemia the urinary potassium separates renal from extra-renal loss, and blood pressure and acid-base status then narrow the cause.",
  },
  normal: {
    beginner: "Almost all the body's potassium is kept inside cells by tiny pumps. The kidneys pass the day's intake out in the urine, guided by the hormone aldosterone.",
    student:
      "About 98% of potassium is intracellular, held there by the sodium-potassium ATPase, which insulin and beta-2 stimulation activate. The ratio of intracellular to extracellular potassium sets the resting membrane potential. Excretion is by secretion in the principal cells of the collecting duct, driven by aldosterone, distal sodium delivery and urine flow.",
    advanced: "Because the extracellular pool is so small, a shift of a few per cent of cell potassium, or a modest failure of excretion, changes the plasma level greatly.",
  },
  keyPoints: [
    "Potassium of 6.5 mmol/L or more, or any ECG change, is an emergency.",
    "Calcium protects the heart but does not lower potassium.",
    "Insulin with glucose and salbutamol hide potassium in cells for a few hours; it must still be removed.",
    "Never give potassium as an intravenous bolus.",
    "Hypokalaemia that will not correct: replace magnesium.",
  ],
  mechanism: [
    {
      id: "excretion",
      kind: "trigger",
      label: "Kidney disease plus potassium-retaining medicines",
      why: {
        beginner: "Weak kidneys clear potassium slowly, and several common medicines slow it further.",
        student: "Reduced glomerular filtration and distal flow, with blockade of aldosterone production or action (ACE inhibitors, angiotensin receptor blockers, spironolactone) or of the sodium channel in the collecting duct (trimethoprim, amiloride).",
      },
      claims: ["KID-POT-010"],
    },
    {
      id: "retain",
      kind: "process",
      label: "Potassium secretion in the collecting duct falls",
      from: [{ id: "excretion", verb: "reduces", type: "causes" }],
      why: {
        beginner: "The part of the kidney that pushes potassium into the urine stops doing so.",
        student: "Potassium secretion by principal cells depends on sodium entering through the epithelial sodium channel under aldosterone. Without that, intake exceeds output.",
      },
      claims: ["KID-POT-010"],
    },
    {
      id: "level",
      kind: "lab",
      label: "Plasma potassium rises",
      from: [{ id: "retain", verb: "is measured as", type: "reveals" }],
      why: "A raised laboratory potassium, confirmed as real: haemolysis, a delayed sample or a very high platelet or white cell count can give a falsely high result.",
      claims: ["KID-POT-010"],
    },
    {
      id: "membrane",
      kind: "process",
      label: "Resting membrane potential becomes less negative",
      from: [{ id: "retain", verb: "raises extracellular potassium, so", type: "causes" }],
      predict: "The cell sits closer to its firing threshold. Would you expect it to be more excitable or less?",
      why: {
        beginner: "The electrical charge across heart and muscle cells depends on the difference in potassium inside and outside. With more outside, the charge is smaller.",
        student: "A smaller potassium gradient partly depolarises the cell. At first this brings it nearer threshold, but sustained depolarisation has the opposite effect on conduction.",
      },
      claims: ["KID-POT-010"],
    },
    {
      id: "channels",
      kind: "process",
      label: "Sodium channels inactivate and conduction slows",
      from: [{ id: "membrane", verb: "holds channels inactivated, so", type: "causes" }],
      why: {
        beginner: "The cell's 'firing' channels get stuck in the off position, so electrical signals travel slowly and weakly.",
        student: "Fewer sodium channels are available, so the action potential upstroke is slower and conduction through atria, node and ventricle is delayed; repolarisation is faster.",
      },
      claims: ["KID-POT-010"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "Peaked T waves, lost P waves, broad QRS",
      from: [{ id: "channels", verb: "is shown on the ECG as", type: "reveals" }],
      why: {
        beginner: "The heart tracing changes shape in a recognisable sequence as potassium rises.",
        student: "Tall tented T waves from rapid repolarisation, then flattening and loss of P waves, PR prolongation, QRS widening and finally a sine wave.",
      },
      claims: ["KID-POT-010"],
    },
    {
      id: "weakness",
      kind: "symptom",
      label: "Muscle weakness; often no symptoms",
      from: [{ id: "channels", verb: "in skeletal muscle causes", type: "causes" }],
      why: "Inexcitable muscle gives weakness or flaccid paralysis and sometimes paraesthesiae, but many patients feel nothing until the heart is affected.",
      claims: ["KID-POT-010"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Bradycardia, ventricular fibrillation or asystole",
      from: [{ id: "ecg", verb: "can progress within minutes to", type: "risk" }],
      why: {
        beginner: "The heart's rhythm can fail suddenly.",
        student: "Slow, fragmented conduction allows heart block, ventricular fibrillation or asystole. Calcium raises the threshold potential and restores the margin for normal firing.",
      },
      claims: ["KID-POT-010"],
    },
  ],
  mindMap: [
    { label: "High: reduced excretion", items: ["Acute kidney injury", "Chronic kidney disease", "ACE inhibitors and angiotensin receptor blockers", "Spironolactone and amiloride", "Trimethoprim", "NSAIDs", "Adrenal insufficiency"] },
    { label: "High: shift or load", items: ["Metabolic acidosis", "Insulin deficiency", "Rhabdomyolysis", "Tumour lysis", "Potassium supplements", "Haemolysed sample (spurious)"] },
    { label: "Low: losses", items: ["Loop and thiazide diuretics", "Vomiting", "Diarrhoea", "Primary hyperaldosteronism", "Cushing syndrome", "Renal tubular acidosis", "Hypomagnesaemia"] },
    { label: "Low: shift into cells", items: ["Insulin", "Salbutamol", "Alkalosis", "Refeeding"] },
    { label: "Low: features", items: ["Weakness and cramps", "Constipation and ileus", "Polyuria", "U waves", "Flat T waves", "Arrhythmia, worse with digoxin"] },
  ],
  presentation: {
    symptoms: [
      { text: "Muscle weakness; often no symptoms", node: "weakness", presents: ["neuromuscular-weakness"] },
      { text: "Palpitations, faintness or collapse", node: "arrest", presents: ["palpitations", "blackouts-and-faints"] },
      { text: "Symptoms of the cause: low urine output, vomiting, a new medicine", node: "excretion", presents: ["oliguria-anuria"] },
      { text: "Low potassium: weakness, cramps, constipation and passing a lot of urine", presents: ["muscle-pain-myalgia", "constipation-presentation", "fatigue"], detail: "Hyperpolarised muscle is harder to excite; the gut slows and the kidney loses concentrating ability.", claims: ["KID-POT-010"] },
    ],
    signs: [
      { text: "Bradycardia or an irregular pulse", node: "arrest" },
      { text: "Reduced power and reflexes in either disturbance", node: "weakness", presents: ["limb-weakness"] },
      { text: "Low potassium with hypertension: think hyperaldosteronism", presents: ["high-blood-pressure"], claims: ["KID-POT-010"] },
    ],
    labs: [
      { text: "Plasma potassium rises", node: "level", presents: ["electrolyte-abnormalities"] },
      { text: "Peaked T waves, lost P waves, broad QRS", node: "ecg" },
      { text: "Low potassium: flat T waves, prominent U waves, ST depression, long PR interval", claims: ["KID-POT-010"] },
      { text: "Raised creatinine, low bicarbonate", node: "excretion", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "12-lead ECG, at once",
        shows: {
          beginner: "Shows whether the heart is already affected, which decides how fast to act.",
          student: "ECG changes mandate immediate intravenous calcium whatever the level. A normal ECG does not exclude danger when potassium is severely raised.",
        },
        node: "ecg",
        claims: ["KID-POT-020"],
      },
      { test: "Repeat potassium urgently (a blood gas analyser gives a rapid result) with urea, creatinine, bicarbonate and glucose", shows: "Confirms a true result, and shows kidney function, acidosis and hyperglycaemia.", node: "level", claims: ["KID-POT-020"] },
    ],
    confirmatory: [
      { test: "Medicines review; creatine kinase, cortisol, full blood count as indicated", shows: "Causative medicines, rhabdomyolysis, adrenal insufficiency, and very high cell counts that cause a spurious result.", node: "excretion", claims: ["KID-POT-001", "KID-POT-020"] },
      { test: "In hypokalaemia: magnesium, bicarbonate, and urinary potassium", shows: "Hypomagnesaemia prevents correction; alkalosis suggests vomiting or diuretics; a high urinary potassium places the loss in the kidney.", claims: ["KID-POT-001", "KID-POT-020"] },
    ],
    definitive: [
      { test: "In hypokalaemia with hypertension: aldosterone to renin ratio", shows: "Screens for primary hyperaldosteronism.", claims: ["KID-POT-020"] },
      { test: "Serial potassium and glucose after treatment", shows: "Potassium rebounds as the shift wears off, and insulin can cause delayed hypoglycaemia.", node: "level", claims: ["KID-POT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Severe hyperkalaemia or ECG changes: intravenous calcium (gluconate or chloride) with cardiac monitoring, repeated if the ECG does not improve", detail: "Acts within minutes and lasts under an hour. It protects the heart and does not lower potassium.", claims: ["KID-POT-020"] },
      { action: "Shift potassium into cells: intravenous soluble insulin with glucose, and nebulised salbutamol; monitor capillary glucose for several hours", claims: ["KID-POT-020"] },
    ],
    firstLine: [
      { action: "Stop potassium-retaining medicines and supplements; treat the cause, including acute kidney injury, acidosis and obstruction", claims: ["KID-POT-020"] },
      { action: "Remove potassium from the body: restore urine output, and use a potassium binder (sodium zirconium cyclosilicate or patiromer) where appropriate", claims: ["KID-POT-020"] },
      { action: "Mild hypokalaemia (3.0 to 3.4 mmol/L): treat the cause, stop contributing medicines, consider oral potassium chloride, and recheck after about 2 weeks", claims: ["KID-POT-001", "KID-POT-020"] },
    ],
    definitive: [
      { action: "Severe or symptomatic hypokalaemia: intravenous potassium chloride, diluted and by infusion pump, never as a bolus; on a general ward the rate should not normally exceed 10 mmol an hour, and faster rates need cardiac monitoring in a high-dependency area", claims: ["KID-POT-001", "KID-POT-020"] },
      { action: "Replace magnesium when it is low; review diuretics, and consider a potassium-sparing diuretic if losses continue", claims: ["KID-POT-001", "KID-POT-020"] },
    ],
    escalation: [
      { action: "Hyperkalaemia that persists despite medical treatment, especially with oliguria: urgent haemodialysis through nephrology or critical care", claims: ["KID-POT-020"] },
    ],
  },
  reasoning: [
    { answer: "Cell pumps keep potassium inside, and the collecting duct excretes the daily intake under aldosterone." },
    { answer: "Excretion fails or potassium leaves cells (high); or it is lost from gut or kidney or driven into cells (low)." },
    { answer: "The membrane potential changes: high potassium slows cardiac conduction; low potassium delays repolarisation and promotes ectopic rhythms." },
    { answer: "Often silently, on a blood test or ECG; sometimes weakness, palpitations or collapse." },
    { answer: "Spurious result, kidney failure, medicines, cell shift, adrenal disease; for low potassium, gut loss, diuretics and mineralocorticoid excess." },
    { answer: "Potassium of 6.5 mmol/L or more, any ECG change, or severe hypokalaemia with arrhythmia or weakness." },
    { answer: "Protect the heart, shift potassium into cells, then remove it and stop the cause. For low potassium, replace slowly and correct magnesium." },
    { answer: "The ECG and the kidney: ECG changes mean calcium now, and no urine means dialysis is the only route out." },
  ],
  twist: {
    change: "A healthy 30-year-old has a potassium of 6.3 mmol/L on a sample taken at her GP surgery in the morning and analysed that evening. Her kidney function and ECG are normal and she takes no medicines.",
    consequence: "A spurious result is most likely: potassium leaks from red cells in a sample that is haemolysed or delayed. Repeat it promptly on a fresh sample before treating. A real unexplained result would still need urgent assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why intravenous calcium is given first in severe hyperkalaemia although it does not change the potassium level.",
      prompt: "Think about resting potential and threshold potential.",
      keyPoints: ["High extracellular potassium makes resting potential less negative", "Sodium channels inactivate and conduction slows", "Calcium raises the threshold potential", "Restores the gap between resting and threshold", "Works in minutes, lasts under an hour"],
      model: "Hyperkalaemia partly depolarises cardiac cells, inactivating sodium channels and slowing conduction. Calcium makes the threshold potential less negative, restoring the difference between resting and threshold potentials so that channels recover and conduction normalises. It acts within minutes but briefly, buying time for treatments that lower potassium.",
      rule: "Calcium guards the heart; it moves no potassium.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old woman on furosemide for heart failure has had diarrhoea for a week. She has leg cramps and palpitations. The ECG shows flattened T waves with an extra positive wave after each T wave.",
      prompt: "What is the abnormality, and which other electrolyte should be checked?",
      keyPoints: ["Loop diuretic and diarrhoea", "Cramps and palpitations", "Flat T waves and U waves", "Hypokalaemia", "Check magnesium"],
      model: "Hypokalaemia from renal and gut losses; the extra deflection is a U wave. Check magnesium, which is often low for the same reasons and must be replaced for the potassium to correct.",
      answerLabel: "Hypokalaemia with U waves",
      rule: "Diuretic plus diarrhoea: low potassium, and look at magnesium.",
    },
    q3: {
      kind: "management",
      stem: "A man with acute kidney injury has a potassium of 6.9 mmol/L. His ECG shows peaked T waves and a broad QRS.",
      lead: "Which treatment should be given first?",
      options: [
        { text: "Intravenous calcium gluconate", why: "Correct. Stabilises the myocardium within minutes while other treatments take effect." },
        { text: "Insulin with glucose", why: "Needed next, but takes longer to act and does not protect the heart directly.", errorType: "sequencing" },
        { text: "Nebulised salbutamol", why: "An adjunct to shift potassium; not first with ECG changes.", errorType: "sequencing" },
        { text: "Oral potassium binder", why: "Acts over hours.", errorType: "sequencing" },
        { text: "Intravenous furosemide", why: "Unreliable in kidney injury and far too slow.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Order of priority: protect, shift, remove.",
      rule: "ECG changes: calcium first.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 44-year-old woman has resistant hypertension and a potassium of 3.0 mmol/L while taking no diuretics. Bicarbonate is 31 mmol/L.",
      lead: "Which diagnosis best explains these findings?",
      options: [
        { text: "Primary hyperaldosteronism", why: "Correct. Aldosterone excess retains sodium and wastes potassium and hydrogen ions." },
        { text: "Adrenal insufficiency", why: "Causes low blood pressure and high potassium.", errorType: "mechanism" },
        { text: "Chronic kidney disease", why: "Tends to cause high potassium and acidosis.", errorType: "mechanism" },
        { text: "Chronic diarrhoea", why: "Causes hypokalaemia with acidosis and no hypertension.", errorType: "discrimination" },
        { text: "Excess dietary potassium", why: "Would not lower potassium.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Hypertension with hypokalaemic alkalosis suggests mineralocorticoid excess; screen with an aldosterone to renin ratio.",
      rule: "High pressure, low potassium, alkalosis: aldosterone.",
    },
    q5: {
      kind: "management",
      stem: "A woman on a surgical ward has a potassium of 2.4 mmol/L after days of vomiting, with weakness and frequent ventricular ectopics.",
      lead: "Which is the safest way to replace potassium?",
      options: [
        { text: "Dilute intravenous potassium chloride by infusion pump with cardiac monitoring", why: "Correct. Severe, symptomatic hypokalaemia needs controlled intravenous replacement and a magnesium check." },
        { text: "Undiluted potassium chloride by slow intravenous push", why: "Bolus potassium can cause fatal arrhythmia.", errorType: "knowledge" },
        { text: "Oral potassium alone", why: "Too slow and unreliable while she is vomiting and has arrhythmia.", errorType: "threshold" },
        { text: "Insulin with glucose", why: "Drives potassium into cells and lowers it further.", errorType: "mechanism" },
        { text: "Dietary advice and review in a week", why: "Unsafe with arrhythmia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Use pre-mixed dilute infusions, never a bolus, with frequent rechecks. Replace in sodium chloride, since glucose provokes insulin release.",
      rule: "Potassium is infused, never pushed.",
      safetyCritical: true,
    },
  },
  levels: {
    "Kidney disease plus potassium-retaining medicines": { beginner: "Weak kidneys plus certain medicines" },
    "Potassium secretion in the collecting duct falls": { beginner: "The kidneys stop passing potassium out" },
    "Plasma potassium rises": { beginner: "Potassium in the blood climbs" },
    "Resting membrane potential becomes less negative": { beginner: "Heart cells lose some of their charge" },
    "Sodium channels inactivate and conduction slows": { beginner: "Electrical signals slow down" },
    "Peaked T waves, lost P waves, broad QRS": { beginner: "The heart tracing changes shape" },
    "Muscle weakness; often no symptoms": { beginner: "Weak muscles, or nothing at all" },
    "Bradycardia, ventricular fibrillation or asystole": { beginner: "The heart can stop" },
  },
  enquiry: {
    opening: "Two patients have the same potassium of 6.8 mmol/L. One has a normal ECG and feels well; the other is in cardiac arrest.",
    questions: [
      {
        question: "Why does the same potassium level cause fatal arrhythmia in one person and nothing in another?",
        status: "emerging",
        answer: {
          beginner: "How fast the level rose matters as much as how high it is. People whose potassium has crept up over months, such as those on dialysis, seem to tolerate levels that would be dangerous if reached in a few hours.",
          student: "The speed of rise, coexisting acidosis, low calcium and low sodium, underlying heart disease and medicines all alter the cardiac effect. This is why the ECG is read alongside the number and why neither alone is trusted.",
          advanced: "The adaptation seen in chronic hyperkalaemia is observed clinically but its cellular basis is not well defined. Studies show ECG changes are an insensitive marker of severe hyperkalaemia, so arrhythmia can be the first sign.",
        },
        discriminate: "At a given potassium, do rate of rise and ionised calcium predict ECG change better than the potassium itself?",
        limits: "Evidence comes mainly from retrospective series; the potassium at the moment of arrhythmia is rarely known.",
        claims: ["KID-POT-010"],
      },
    ],
  },
  sources: [S.cksHypoK, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-POT-010", text: "Distribution of potassium and the sodium-potassium ATPase, renal secretion in the collecting duct under aldosterone, causes of hyperkalaemia and hypokalaemia including medicines and spurious results, effects on resting membrane potential and cardiac conduction, ECG changes in each, neuromuscular effects, the action of calcium on threshold potential, mineralocorticoid excess, the role of magnesium, and the poor correlation between potassium level and ECG change. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-POT-001", text: "Hypokalaemia is serum potassium below 3.5 mmol/L: mild 3.0 to 3.4, moderate 2.5 to 2.9, severe below 2.5; clinical severity depends on symptoms and ECG changes. Features include weakness, cramps, paralysis, respiratory failure, constipation and ileus, polyuria and arrhythmias. Causes: diuretics, beta-agonists, insulin, corticosteroids, hyperaldosteronism, Cushing, hypomagnesaemia, vomiting and diarrhoea, alcohol, alkalosis, thyrotoxicosis and poor intake. Assess with medicines review, blood pressure, volume status and ECG. Admit immediately for potassium below 2.5 mmol/L, symptoms (especially arrhythmia, paralysis, respiratory failure or severe weakness), hypovolaemia, DKA, HHS, thyrotoxic crisis, acid-base disturbance, or severe (below 0.5 mmol/L) or symptomatic hypomagnesaemia. Discuss asymptomatic moderate hypokalaemia, high-risk comorbidity or unclear cause with a specialist. Otherwise treat the cause, stop culprit medicines, consider oral potassium, correct magnesium and recheck after 2 weeks.", source: "nice-cks-hypokalaemia", locator: "CKS Hypokalaemia: Summary", review: "unreviewed" },
    { id: "KID-POT-020", text: "Hyperkalaemia grading, ECG, calcium, insulin with glucose, salbutamol, binders and dialysis; aldosterone to renin ratio; serial monitoring; intravenous potassium rate limits; potassium-sparing diuretics. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
