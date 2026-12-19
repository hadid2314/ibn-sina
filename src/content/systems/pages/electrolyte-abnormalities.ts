import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Electrolyte abnormalities: how water, sodium, potassium and calcium are normally held steady, the main ways each
 * goes wrong, and the emergencies (hyperkalaemia, severe hyponatraemia, severe hypercalcaemia). Teaching draft, not
 * clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const electrolyteAbnormalities: TopicPage = {
  slug: "electrolyte-abnormalities",
  vignette: {
    text:
      "A 74-year-old man with chronic kidney disease and heart failure is seen on the ward because routine bloods show a potassium of 7.1 mmol/L. He feels weak but is otherwise well. His medicines include ramipril, spironolactone and recently started trimethoprim. The sample was not haemolysed. Heart rate 52 per minute, blood pressure 118/70 mmHg.",
    question: "What is happening, and what is the very first step?",
    reveal:
      "Severe hyperkalaemia from reduced renal potassium excretion, made worse by three medicines that block it (an ACE inhibitor, a mineralocorticoid antagonist and trimethoprim). The slow pulse is a warning that the heart is affected. The first step is a 12-lead ECG and continuous cardiac monitoring; if there are ECG changes, give IV calcium to stabilise the myocardium, then insulin with glucose to shift potassium into cells, stop the culprit drugs and plan removal of potassium from the body.",
  },
  summary: {
    beginner:
      "Salts such as sodium, potassium and calcium have to stay within narrow limits for nerves, muscles and the heart to work. The kidneys, hormones and the gut keep them steady. When the levels drift too high or too low people may feel weak, confused or sick, and some changes, especially a high potassium, can stop the heart.",
    student:
      "Sodium concentration reflects water balance more than sodium content: hyponatraemia is assessed by volume status, serum and urine osmolality and urine sodium (causes include diuretics, the syndrome of inappropriate antidiuretic hormone (SIADH), heart failure, cirrhosis, hypothyroidism and adrenal insufficiency). Potassium is mostly intracellular: hyperkalaemia comes from reduced renal excretion (acute kidney injury (AKI), chronic kidney disease, ACE inhibitors, potassium-sparing diuretics), shift out of cells (acidosis, tissue breakdown) or a false result (haemolysis); hypokalaemia from gut or renal loss and shifts into cells. Calcium is controlled by parathyroid hormone (PTH) and vitamin D: hypercalcaemia is usually primary hyperparathyroidism or malignancy. Always check the ECG with a dangerous potassium.",
    advanced:
      "Correcting chronic hyponatraemia too fast risks osmotic demyelination, because brain cells have already shed osmolytes to adapt; acute symptomatic hyponatraemia carries the opposite risk of cerebral oedema. Potassium levels correlate imperfectly with ECG changes, and a normal ECG does not make severe hyperkalaemia safe. Low magnesium makes hypokalaemia and hypocalcaemia hard to correct, because magnesium is needed for renal potassium conservation and PTH secretion.",
  },
  normal: {
    beginner: "The kidneys keep or let go of water and salts as needed, guided by hormones, so blood levels stay steady.",
    student:
      "Antidiuretic hormone (ADH) controls water reabsorption to keep plasma osmolality steady; aldosterone drives sodium reabsorption and potassium excretion in the distal nephron; insulin and beta-agonists move potassium into cells; PTH and activated vitamin D raise calcium through bone, kidney and gut.",
    advanced: "Plasma osmolality is roughly twice the sodium plus glucose plus urea (all in mmol/L), so sodium is the main determinant; non-osmotic ADH release in hypovolaemia overrides osmotic control.",
  },
  keyPoints: [
    "High potassium: ECG first; IV calcium protects the heart, insulin with glucose shifts potassium, then remove it.",
    "Sodium is a water problem: assess volume status, serum and urine osmolality and urine sodium.",
    "Correct chronic hyponatraemia slowly to avoid osmotic demyelination.",
    "Hypercalcaemia is mostly primary hyperparathyroidism or malignancy; check PTH.",
    "Check magnesium when potassium or calcium is low; exclude a haemolysed sample.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Kidneys and hormones hold water and electrolytes steady",
      why: {
        beginner: "The kidneys and hormones balance how much water and salt are kept or lost.",
        student: "ADH controls water, aldosterone controls sodium and potassium, insulin shifts potassium, and PTH and vitamin D control calcium. Disturbance comes from intake, loss, shift between compartments or failed control.",
      },
      claims: ["EDP-ELY-010"],
    },
    {
      id: "water",
      kind: "process",
      label: "Water held or lost out of proportion to sodium (hypo- or hypernatraemia)",
      from: [{ id: "balance", verb: "is upset when", type: "causes" }],
      why: {
        beginner: "Too much water dilutes the blood's salt; too little water concentrates it.",
        student: "Hyponatraemia: hypovolaemic (diuretics, vomiting, diarrhoea, adrenal insufficiency), euvolaemic (SIADH, hypothyroidism), hypervolaemic (heart failure, cirrhosis, nephrotic syndrome). Hypernatraemia: water loss without access to water (older or unwell people, diabetes insipidus).",
      },
      claims: ["EDP-ELY-010"],
    },
    {
      id: "kplus",
      kind: "process",
      label: "Potassium excretion fails or potassium leaves cells (hyperkalaemia)",
      from: [{ id: "balance", verb: "is upset when", type: "causes" }],
      predict: "Why does insulin with glucose lower the serum potassium without removing any potassium from the body?",
      why: {
        beginner: "The kidneys cannot get rid of potassium, or potassium leaks out of cells into the blood.",
        student: "AKI and chronic kidney disease, ACE inhibitors, angiotensin receptor blockers, potassium-sparing diuretics, trimethoprim, adrenal insufficiency; shift from acidosis, rhabdomyolysis and tumour lysis; false rise from haemolysis or delayed processing.",
      },
      claims: ["EDP-ELY-010"],
    },
    {
      id: "kminus",
      kind: "process",
      label: "Potassium lost from gut or kidney, or driven into cells (hypokalaemia)",
      from: [{ id: "balance", verb: "is upset when", type: "causes" }],
      why: {
        beginner: "Vomiting, diarrhoea or water tablets wash potassium out.",
        student: "Loop and thiazide diuretics, vomiting, diarrhoea, laxatives, hyperaldosteronism; shift into cells with insulin, beta-agonists and alkalosis. Low magnesium prevents correction.",
      },
      claims: ["EDP-ELY-010"],
    },
    {
      id: "calcium",
      kind: "process",
      label: "PTH, vitamin D or bone turnover push calcium up or down",
      from: [{ id: "balance", verb: "is upset when", type: "causes" }],
      why: {
        beginner: "Glands in the neck, vitamin D and the bones decide calcium levels; tumours can push it up.",
        student: "Hypercalcaemia: primary hyperparathyroidism (PTH raised or inappropriately normal), malignancy (PTH suppressed; bone metastases, PTH-related peptide, myeloma), vitamin D excess, sarcoidosis. Hypocalcaemia: vitamin D deficiency, chronic kidney disease, hypoparathyroidism (after neck surgery), low magnesium.",
      },
      claims: ["EDP-ELY-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Confusion, weakness, cramps, thirst or polyuria",
      from: [
        { id: "water", verb: "causes", type: "causes" },
        { id: "calcium", verb: "causes", type: "causes" },
      ],
      why: {
        beginner: "People may feel confused, weak, sick, thirsty or crampy, or have nothing at all.",
        student: "Hyponatraemia: nausea, headache, confusion, seizures. Hypercalcaemia: thirst, polyuria, constipation, abdominal pain, confusion. Hypocalcaemia: perioral tingling, tetany, Chvostek and Trousseau signs. Potassium disorders: weakness and palpitations.",
      },
      claims: ["EDP-ELY-010"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "ECG and paired serum and urine tests",
      from: [
        { id: "kplus", verb: "is shown by", type: "reveals" },
        { id: "water", verb: "is sorted by", type: "reveals" },
      ],
      why: {
        beginner: "A heart tracing shows whether the heart is affected, and blood and urine tests show the cause.",
        student: "Hyperkalaemia: tall tented T waves, flattened P waves, broad QRS, sine wave. Hypokalaemia: flat T waves, U waves. Hyponatraemia: serum osmolality, urine osmolality and urine sodium with volume status. Calcium: adjusted calcium, PTH, vitamin D, phosphate.",
      },
      claims: ["EDP-ELY-020"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Arrhythmia and cardiac arrest",
      from: [
        { id: "kplus", verb: "can cause", type: "risk" },
        { id: "kminus", verb: "can cause", type: "risk" },
      ],
      why: "Both high and low potassium alter the resting membrane potential of cardiac cells, causing bradycardia, ventricular arrhythmias and arrest; hyperkalaemia is a reversible cause of cardiac arrest.",
      claims: ["EDP-ELY-010"],
    },
    {
      id: "brain",
      kind: "complication",
      label: "Cerebral oedema or osmotic demyelination",
      from: [{ id: "water", verb: "can cause", type: "risk" }],
      why: "Acute severe hyponatraemia swells brain cells (seizures, coma); correcting chronic hyponatraemia too quickly shrinks adapted cells and can cause osmotic demyelination, with weakness, swallowing difficulty and locked-in states days later.",
      claims: ["EDP-ELY-010"],
    },
  ],
  mindMap: [
    { label: "Sodium", items: ["Diuretics", "SIADH", "Heart failure, cirrhosis", "Adrenal insufficiency", "Hypothyroidism", "Dehydration (high sodium)", "Diabetes insipidus"] },
    { label: "Potassium high", items: ["Acute kidney injury", "Chronic kidney disease", "ACE inhibitors, ARBs, spironolactone", "Trimethoprim", "Acidosis, rhabdomyolysis", "Haemolysed sample"] },
    { label: "Potassium low", items: ["Diuretics", "Vomiting and diarrhoea", "Hyperaldosteronism", "Insulin, beta-agonists", "Low magnesium"] },
    { label: "Calcium", items: ["Primary hyperparathyroidism", "Malignancy", "Vitamin D deficiency", "Hypoparathyroidism after surgery", "Chronic kidney disease"] },
    { label: "Red flags", items: ["ECG changes", "Seizures or reduced consciousness", "Arrhythmia", "Tetany or laryngospasm", "Severe dehydration", "Rapid change in sodium"] },
    { label: "Key tests", items: ["12-lead ECG", "U&E, magnesium, glucose", "Serum and urine osmolality, urine sodium", "Adjusted calcium, PTH, vitamin D", "Blood gas"] },
  ],
  presentation: {
    symptoms: [
      { text: "Confusion, headache, nausea or seizures", node: "symptoms", presents: ["confusion-acute-and-chronic", "fits-seizures", "nausea"] },
      { text: "Thirst, passing lots of urine, constipation, abdominal pain", node: "symptoms", presents: ["polydipsia-thirst", "constipation-presentation"] },
      { text: "Muscle weakness, cramps or palpitations", node: "kplus", presents: ["palpitations", "limb-weakness"] },
      { text: "Tingling around the mouth and fingers, spasm of the hands", node: "calcium", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Vomiting, diarrhoea, new diuretic, ACE inhibitor or other drug", node: "kminus", presents: ["vomiting", "diarrhoea"] },
    ],
    signs: [
      { text: "Volume status: dry mucous membranes and postural drop, or oedema and raised jugular venous pressure", node: "water", claims: ["EDP-ELY-010"] },
      { text: "Bradycardia or irregular pulse", node: "arrest" },
      { text: "Chvostek and Trousseau signs (hypocalcaemia)", node: "calcium" },
      { text: "Reduced consciousness or focal deficit", node: "brain", presents: ["decreased-loss-of-consciousness"] },
    ],
    labs: [
      { text: "Peaked T waves, broad QRS (high potassium); flat T and U waves (low potassium)", node: "ecg", claims: ["EDP-ELY-020"] },
      { text: "Low serum osmolality with inappropriately concentrated urine and high urine sodium in a euvolaemic patient (SIADH pattern)", node: "ecg", claims: ["EDP-ELY-020"] },
      { text: "High calcium with raised or unsuppressed PTH (primary hyperparathyroidism) or suppressed PTH (malignancy)", node: "calcium", claims: ["EDP-ELY-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "12-lead ECG and cardiac monitoring for any significant potassium or calcium abnormality",
        shows: {
          beginner: "Shows whether the salt problem is affecting the heart right now.",
          student: "ECG changes with hyperkalaemia mean emergency treatment regardless of the exact value.",
        },
        node: "ecg",
        claims: ["EDP-ELY-020"],
      },
      { test: "Repeat urea and electrolytes if haemolysis or delay is possible (while treating if the ECG is abnormal); venous blood gas; glucose; magnesium; phosphate; adjusted calcium", shows: "Confirms the result, shows acidosis and a quick potassium, and finds linked abnormalities.", node: "ecg", claims: ["EDP-ELY-020"] },
      { test: "Clinical volume assessment and medication review", shows: "Divides hyponatraemia into hypovolaemic, euvolaemic and hypervolaemic; finds culprit drugs.", node: "water", claims: ["EDP-ELY-001", "EDP-ELY-020"] },
    ],
    confirmatory: [
      { test: "Serum osmolality, urine osmolality and urine sodium", shows: "True hypotonic hyponatraemia; whether ADH is acting (concentrated urine) and whether the kidney is losing sodium.", node: "water", claims: ["EDP-ELY-001", "EDP-ELY-020"] },
      { test: "Thyroid function and a cortisol test before labelling SIADH", shows: "Excludes hypothyroidism and adrenal insufficiency.", node: "water", claims: ["EDP-ELY-001", "EDP-ELY-020"] },
      { test: "PTH, vitamin D, renal function; myeloma screen and imaging if PTH is suppressed", shows: "Separates hyperparathyroidism from malignancy and other causes.", node: "calcium", claims: ["EDP-ELY-020"] },
    ],
    definitive: [
      { test: "Investigation of the underlying cause (for example chest imaging in SIADH, renin and aldosterone in unexplained hypokalaemia)", shows: "Lung cancer or other SIADH causes; hyperaldosteronism.", node: "kminus", claims: ["EDP-ELY-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Hyperkalaemia with ECG changes or severe level: IV calcium to stabilise the myocardium, IV insulin with glucose (monitor glucose), consider nebulised salbutamol; stop potassium-raising drugs", claims: ["EDP-ELY-020"] },
      { action: "Severe symptomatic hyponatraemia (seizures, reduced consciousness): senior-led hypertonic saline with frequent sodium checks", claims: ["EDP-ELY-001", "EDP-ELY-020"] },
    ],
    firstLine: [
      { action: "Remove potassium from the body: treat the cause, potassium binders, and dialysis if refractory or in severe AKI", claims: ["EDP-ELY-020"] },
      { action: "Hyponatraemia by type: fluid for hypovolaemia, fluid restriction for SIADH, treat heart failure or cirrhosis; limit the rise in chronic hyponatraemia to about 10 mmol/L in 24 hours", claims: ["EDP-ELY-001", "EDP-ELY-020"] },
      { action: "Hypokalaemia: oral or IV potassium (IV at a controlled rate with monitoring), and replace magnesium", claims: ["EDP-ELY-002", "EDP-ELY-020"] },
    ],
    definitive: [
      { action: "Hypercalcaemia: IV fluid rehydration, then a bisphosphonate if needed; treat the cause (parathyroidectomy for primary hyperparathyroidism when indicated)", claims: ["EDP-ELY-020"] },
      { action: "Hypocalcaemia: IV calcium for tetany or ECG changes; oral calcium and vitamin D for milder cases; correct magnesium", claims: ["EDP-ELY-020"] },
    ],
    escalation: [
      { action: "Critical care or renal team for refractory hyperkalaemia, dialysis needs, severe hyponatraemia needing hypertonic saline, or arrhythmia; endocrinology for complex sodium and calcium disorders", claims: ["EDP-ELY-020"] },
    ],
  },
  reasoning: [
    { answer: "ADH controls water, aldosterone controls sodium and potassium, insulin shifts potassium into cells, PTH and vitamin D control calcium." },
    { answer: "Intake, loss, shift between cells and blood, or failure of renal or hormonal control pushes a level out of range." },
    { answer: "Arrhythmia and arrest with potassium disorders; cerebral oedema or osmotic demyelination with sodium; tetany, confusion and renal stones with calcium." },
    { answer: "Often found on routine bloods; otherwise confusion, weakness, cramps, thirst, polyuria, tingling or palpitations." },
    { answer: "Hyperkalaemia: AKI and drugs, then chronic kidney disease, acidosis, tissue breakdown and false results. Hyponatraemia: diuretics, SIADH, heart failure and cirrhosis, then adrenal insufficiency and hypothyroidism. Hypercalcaemia: hyperparathyroidism, then malignancy." },
    { answer: "ECG changes, arrhythmia, seizures, reduced consciousness, tetany and a sodium that has changed quickly." },
    { answer: "Protect the heart and brain first, then correct at a safe rate while finding and treating the cause." },
    { answer: "ECG changes make hyperkalaemia an emergency; chronicity sets the safe sodium correction rate; PTH directs the calcium work-up." },
  ],
  twist: {
    change: "The same potassium of 7.1 mmol/L is reported, but the sample sat in a GP surgery overnight before processing, the patient is well and his ECG is normal.",
    consequence: "A false rise from delayed processing is likely. Repeat the sample urgently (with a blood gas for a quick potassium) rather than giving emergency treatment, while staying ready to treat if the repeat confirms it.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why intravenous calcium is given first in hyperkalaemia with ECG changes, even though it does not lower the potassium.",
      prompt: "What does a high potassium do to the cardiac membrane, and what does calcium do?",
      keyPoints: ["High extracellular potassium makes the resting potential less negative", "Sodium channels become inactivated and conduction slows", "Arrhythmia risk rises", "Calcium raises the threshold potential", "Restores excitability margin within minutes but does not shift potassium"],
      model: "Raised extracellular potassium makes the cardiac resting membrane potential less negative, inactivating sodium channels and slowing conduction, which predisposes to arrhythmia. Calcium raises the threshold potential, restoring the gap between resting and threshold potentials and stabilising the membrane within minutes. It buys time while insulin and other treatments lower the potassium.",
      rule: "Calcium protects, insulin shifts, the kidney or dialysis removes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman on a thiazide diuretic is brought in after a seizure. She has been drinking large amounts of water during a heatwave. Sodium is 112 mmol/L.",
      prompt: "What is the most dangerous problem and its immediate treatment?",
      keyPoints: ["Severe hyponatraemia", "Symptomatic with seizure", "Risk of cerebral oedema", "Senior-led hypertonic saline with close monitoring", "Avoid overcorrection afterwards"],
      model: "Severe symptomatic hyponatraemia with cerebral oedema. She needs senior-led treatment with hypertonic saline, frequent sodium measurement and a cap on the total rise in the first 24 hours to avoid osmotic demyelination; stop the thiazide.",
      answerLabel: "Severe symptomatic hyponatraemia",
      rule: "Fitting with a low sodium: hypertonic saline, carefully.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 64-year-old smoker has a sodium of 124 mmol/L. He appears euvolaemic. Serum osmolality is low, urine osmolality is high and urine sodium is high. Thyroid function and cortisol are normal. He takes no diuretics.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "SIADH", why: "Correct. Euvolaemic, hypotonic, with inappropriately concentrated urine and high urine sodium, after excluding thyroid and adrenal causes." },
        { text: "Heart failure", why: "Hypervolaemic, with low urine sodium as the kidneys retain sodium.", errorType: "discrimination" },
        { text: "Diarrhoea", why: "Hypovolaemic with low urine sodium.", errorType: "reading" },
        { text: "Primary polydipsia", why: "Urine is maximally dilute, not concentrated.", errorType: "mechanism" },
        { text: "Pseudohyponatraemia from hyperlipidaemia", why: "Serum osmolality would be normal.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Concentrated urine despite low serum osmolality means ADH is acting inappropriately; in a smoker, look for lung cancer.",
      rule: "Euvolaemic, concentrated urine, high urine sodium: SIADH.",
    },
    q4: {
      kind: "investigation",
      stem: "A 59-year-old woman has thirst, constipation and confusion. Adjusted calcium is high.",
      lead: "Which test best separates the two commonest causes?",
      options: [
        { text: "Parathyroid hormone", why: "Correct. Raised or unsuppressed in primary hyperparathyroidism; suppressed in malignancy." },
        { text: "Vitamin D", why: "Helpful later but does not separate the main causes.", errorType: "sequencing" },
        { text: "Serum phosphate", why: "Low in hyperparathyroidism but not decisive.", errorType: "discrimination" },
        { text: "Bone scan", why: "Looks for metastases after PTH points to malignancy.", errorType: "sequencing" },
        { text: "Urine calcium", why: "Used for specific questions such as familial hypocalciuric hypercalcaemia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "PTH tells you whether the parathyroids are driving the calcium up or appropriately switched off.",
      rule: "High calcium: check the PTH.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old man on the ward has a potassium of 6.9 mmol/L and broad QRS complexes on his ECG.",
      lead: "What is the first treatment?",
      options: [
        { text: "IV calcium", why: "Correct. Stabilises the myocardium within minutes when the ECG shows changes." },
        { text: "IV insulin with glucose", why: "Needed next to shift potassium, but calcium protects the heart first.", errorType: "sequencing" },
        { text: "Oral potassium binder", why: "Too slow for an emergency.", errorType: "sequencing" },
        { text: "Repeat the potassium and review in the morning", why: "ECG changes mean this is an emergency now.", errorType: "threshold" },
        { text: "IV furosemide alone", why: "Unreliable and slow in this setting.", errorType: "application" },
      ],
      correct: 0,
      explanation: "With ECG changes, protect the heart with IV calcium, then shift potassium with insulin and glucose, then remove it.",
      rule: "Broad QRS and high potassium: calcium now.",
      safetyCritical: true,
    },
  },
  levels: {
    "Kidneys and hormones hold water and electrolytes steady": { beginner: "Kidneys keep salts steady" },
    "Water held or lost out of proportion to sodium (hypo- or hypernatraemia)": { beginner: "Too much or too little water for the salt" },
    "Potassium excretion fails or potassium leaves cells (hyperkalaemia)": { beginner: "Potassium builds up" },
    "Potassium lost from gut or kidney, or driven into cells (hypokalaemia)": { beginner: "Potassium is lost" },
    "PTH, vitamin D or bone turnover push calcium up or down": { beginner: "Calcium goes up or down" },
    "Confusion, weakness, cramps, thirst or polyuria": { beginner: "Confusion, weakness, thirst" },
    "ECG and paired serum and urine tests": { beginner: "Heart tracing and blood and urine tests" },
    "Arrhythmia and cardiac arrest": { beginner: "The heart can stop" },
    "Cerebral oedema or osmotic demyelination": { beginner: "The brain swells or is damaged" },
  },
  enquiry: {
    opening: "A low sodium that develops over weeks may cause few symptoms, while the same value reached in hours can cause seizures.",
    questions: [
      {
        question: "Is mild chronic hyponatraemia truly harmless in older people?",
        status: "emerging",
        answer: {
          beginner: "Probably not entirely: older people with a slightly low sodium seem to fall more and have more broken bones, though it is not certain the sodium causes this.",
          student: "Observational studies associate mild chronic hyponatraemia with gait instability, attention problems, falls and fractures, and possibly bone loss. Whether correcting it reduces these harms is less clear.",
          advanced: "Low sodium may act on bone through osteoclast activity and on the brain through subtle cellular adaptation, but confounding by frailty, drugs and illness is substantial. Controlled trials showing that correction improves falls or fractures are limited.",
        },
        discriminate: "Does correcting mild hyponatraemia reduce falls in a randomised comparison?",
        limits: "Mostly observational data with strong confounding by illness and medication.",
        claims: ["EDP-ELY-010"],
      },
    ],
  },
  sources: [S.cksHypoK, S.cksHypoNa, S.ukGuidance, S.textbook],
  claims: [
    { id: "EDP-ELY-010", text: "Control of water, sodium, potassium and calcium by ADH, aldosterone, insulin, PTH and vitamin D; causes and classification of hypo- and hypernatraemia, hyper- and hypokalaemia, hyper- and hypocalcaemia; clinical features; cardiac membrane effects of potassium; cerebral oedema and osmotic demyelination; associations of mild chronic hyponatraemia with falls and fractures. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EDP-ELY-001", text: "Hyponatraemia is serum sodium below 135 mmol/L: mild 130 to 135, moderate 125 to 129, severe below 125; acute if under 48 hours, chronic if 48 hours or more. It is classified by osmolality (hypertonic, isotonic pseudo-hyponatraemia, hypotonic) and hypotonic cases by volume status. Causes are often multiple: medicines (most commonly thiazides), SIADH, heart, kidney and liver disease. Complications: cerebral oedema in severe or acute cases, osmotic demyelination from over-rapid correction of chronic hyponatraemia, fractures and falls. Most people are asymptomatic; severe or rapid changes cause vomiting, headache, drowsiness, seizures and coma. Assess history, medicines and volume status; investigations include repeat sodium, U&E, serum osmolality, and urine osmolality and sodium. Admit acute, severe or symptomatic hyponatraemia or hypovolaemia; discuss asymptomatic moderate hyponatraemia with endocrinology; stop or reduce contributing medicines; monitor.", source: "nice-cks-hyponatraemia", locator: "CKS Hyponatraemia: Summary", review: "unreviewed" },
    { id: "EDP-ELY-002", text: "Hypokalaemia is serum potassium below 3.5 mmol/L: mild 3.0 to 3.4, moderate 2.5 to 2.9, severe below 2.5; clinical severity depends on symptoms and ECG changes. Features include weakness, cramps, paralysis, respiratory failure, constipation and ileus, polyuria and arrhythmias. Causes: diuretics, beta-agonists, insulin, corticosteroids, hyperaldosteronism, Cushing, hypomagnesaemia, vomiting and diarrhoea, alcohol, alkalosis, thyrotoxicosis and poor intake. Assess with medicines review, blood pressure, volume status and ECG. Admit immediately for potassium below 2.5 mmol/L, symptoms (especially arrhythmia, paralysis, respiratory failure or severe weakness), hypovolaemia, DKA, HHS, thyrotoxic crisis, acid-base disturbance, or severe (below 0.5 mmol/L) or symptomatic hypomagnesaemia. Discuss asymptomatic moderate hypokalaemia, high-risk comorbidity or unclear cause with a specialist. Otherwise treat the cause, stop culprit medicines, consider oral potassium, correct magnesium and recheck after 2 weeks.", source: "nice-cks-hypokalaemia", locator: "CKS Hypokalaemia: Summary", review: "unreviewed" },
    { id: "EDP-ELY-020", text: "ECG and monitoring for significant potassium and calcium disorders; repeat sample and blood gas; volume assessment and drug review; serum and urine osmolality and urine sodium; thyroid and cortisol tests before SIADH; PTH, vitamin D and malignancy work-up; IV calcium, insulin with glucose, salbutamol, binders and dialysis for hyperkalaemia; hypertonic saline for severe symptomatic hyponatraemia; type-specific hyponatraemia treatment with a limited correction rate of about 10 mmol/L in 24 hours; potassium and magnesium replacement; fluids and bisphosphonate for hypercalcaemia; calcium and vitamin D for hypocalcaemia; escalation to critical care, renal and endocrinology teams. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
