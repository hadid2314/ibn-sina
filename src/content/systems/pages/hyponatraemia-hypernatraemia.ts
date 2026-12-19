import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyponatraemia and hypernatraemia. The mechanism map follows hyponatraemia from inappropriate antidiuretic
 * hormone secretion; hypernatraemia is covered in the summary, findings, management and questions.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching
 * and have not yet been checked against UK guidance.
 */
export const hyponatraemiaHypernatraemia: TopicPage = {
  slug: "hyponatraemia-hypernatraemia",
  vignette: {
    text:
      "A 78-year-old woman was started on sertraline three weeks ago. Her daughter says she has become unsteady, nauseated and forgetful, and fell yesterday. She is not dry and has no oedema; her blood pressure does not drop on standing. Sodium is 119 mmol/L, serum osmolality 250 mOsm/kg, urine osmolality 430 mOsm/kg and urine sodium 52 mmol/L. Thyroid function and morning cortisol are normal.",
    question: "She has not lost salt and is not overloaded with fluid. Why is her sodium low, and why is it affecting her brain?",
    reveal:
      "Syndrome of inappropriate antidiuretic hormone secretion (SIADH), here caused by an SSRI. Antidiuretic hormone is being released although her blood is already dilute, so the kidneys retain water and the sodium is diluted. The urine is concentrated when it should be as dilute as possible. Water moves into brain cells, which swell, causing nausea, unsteadiness and confusion. Stop the medicine and restrict fluid; the sodium must come up slowly, because brain cells that have adapted are damaged by rapid correction.",
  },
  summary: {
    beginner:
      "The sodium level in the blood mostly tells you about water, not salt. A low sodium usually means too much water for the amount of salt; a high sodium means too little water. Brain cells swell when sodium is low and shrink when it is high, so both cause confusion, drowsiness and fits. Both must be corrected slowly.",
    student:
      "Normal sodium is about 133 to 146 mmol/L. Hyponatraemia: confirm low serum osmolality, then assess volume status with urine osmolality and urine sodium. Hypovolaemic: diuretics, vomiting and diarrhoea, adrenal insufficiency. Euvolaemic: syndrome of inappropriate antidiuretic hormone secretion (SIADH; medicines such as SSRIs, carbamazepine and thiazides, small cell lung cancer, chest and brain disease), hypothyroidism, glucocorticoid deficiency, excess water intake. Hypervolaemic: heart failure, cirrhosis, nephrotic syndrome. Seizures or reduced consciousness need hypertonic saline under senior supervision; otherwise treat the cause (fluid restriction in SIADH, 0.9% saline if hypovolaemic). Limit the rise to about 10 mmol/L in the first 24 hours to avoid osmotic demyelination. Hypernatraemia: water loss with inadequate intake (dehydration in frail or unwell people, diabetes insipidus, osmotic diuresis) or, rarely, sodium excess. Replace water slowly, by mouth where possible.",
    advanced:
      "The plasma sodium concentration reflects total exchangeable sodium plus potassium divided by total body water, which is why giving potassium raises sodium and why isotonic saline can worsen SIADH: the salt is excreted in concentrated urine and the water is kept. The greatest risk of over-correction is when the stimulus to antidiuretic hormone suddenly disappears (volume restored, a thiazide stopped, cortisol replaced) and a water diuresis follows. Clinical assessment of volume status is unreliable, so the urine results carry more weight.",
  },
  normal: {
    beginner: "The brain senses how concentrated the blood is. If it is too concentrated you feel thirsty and a hormone tells the kidneys to save water; if too dilute, the hormone switches off and the kidneys pass the extra water.",
    student:
      "Hypothalamic osmoreceptors regulate thirst and antidiuretic hormone (ADH, vasopressin). ADH inserts aquaporin-2 channels in the collecting duct so water is reabsorbed. Sodium balance, by contrast, is regulated by the renin-angiotensin-aldosterone system and sets extracellular volume, not concentration.",
    advanced: "A large fall in circulating volume releases ADH regardless of osmolality: volume is defended at the expense of tonicity, which explains hyponatraemia in hypovolaemia, heart failure and cirrhosis.",
  },
  keyPoints: [
    "Sodium concentration is a water problem; sodium content is a volume problem.",
    "Hyponatraemia: serum osmolality, volume status, urine osmolality and urine sodium.",
    "SIADH is a diagnosis of exclusion: euvolaemic, dilute blood, concentrated urine, normal thyroid and adrenal function.",
    "Seizures or coma: hypertonic saline with senior help.",
    "Correct slowly in both directions: too fast risks osmotic demyelination (low sodium) or cerebral oedema (high sodium).",
  ],
  mechanism: [
    {
      id: "adh",
      kind: "trigger",
      label: "ADH released despite dilute blood",
      why: {
        beginner: "A medicine, a tumour, or disease in the chest or brain makes the body release its water-saving hormone when it is not needed.",
        student: "Non-osmotic ADH secretion: medicines (SSRIs, carbamazepine, thiazides), ectopic production by small cell lung cancer, pneumonia, intracranial disease, pain and nausea.",
      },
      claims: ["KID-SOD-010"],
    },
    {
      id: "water",
      kind: "process",
      label: "Collecting duct reabsorbs water",
      from: [{ id: "adh", verb: "inserts aquaporins, so", type: "causes" }],
      why: {
        beginner: "The kidneys keep back water that should have been passed.",
        student: "Aquaporin-2 channels in the collecting duct allow water to follow the medullary gradient; free water cannot be excreted.",
      },
      claims: ["KID-SOD-010"],
    },
    {
      id: "sodium",
      kind: "lab",
      label: "Low sodium and low serum osmolality",
      from: [{ id: "water", verb: "dilutes the plasma, shown by", type: "reveals" }],
      why: {
        beginner: "The same amount of salt is now dissolved in more water, so the reading is low.",
        student: "Dilutional hyponatraemia. The slight volume expansion triggers natriuresis, so the patient looks euvolaemic and the urine sodium is not low.",
      },
      claims: ["KID-SOD-010"],
    },
    {
      id: "urine",
      kind: "lab",
      label: "Inappropriately concentrated urine with sodium in it",
      from: [{ id: "water", verb: "is confirmed by", type: "reveals" }],
      why: "With dilute plasma the urine should be maximally dilute. A urine osmolality above 100 mOsm/kg shows ADH is acting, and a urine sodium above about 30 mmol/L argues against hypovolaemia.",
      claims: ["KID-SOD-010"],
    },
    {
      id: "swelling",
      kind: "process",
      label: "Water moves into brain cells",
      from: [{ id: "sodium", verb: "creates an osmotic gradient, so", type: "causes" }],
      predict: "The brain is enclosed in a rigid skull. What follows if its cells swell quickly?",
      why: {
        beginner: "Water moves from the dilute blood into brain cells, which swell inside the skull.",
        student: "Extracellular fluid becomes hypotonic to cells and water enters them. In the brain the skull limits expansion, so pressure rises.",
      },
      claims: ["KID-SOD-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Nausea, headache, unsteadiness and confusion",
      from: [{ id: "swelling", verb: "causes", type: "causes" }],
      why: "Symptoms depend on speed as much as depth: a slow fall may cause only falls and poor concentration.",
      claims: ["KID-SOD-010"],
    },
    {
      id: "coning",
      kind: "complication",
      label: "Seizures, coma and brain herniation",
      from: [{ id: "swelling", verb: "if rapid or severe causes", type: "risk" }],
      why: {
        beginner: "If the sodium falls quickly the swelling can cause fits, unconsciousness and death.",
        student: "Acute hyponatraemia (developing within 48 hours) outpaces adaptation and causes cerebral oedema with raised intracranial pressure.",
      },
      claims: ["KID-SOD-010"],
    },
    {
      id: "adapt",
      kind: "compensation",
      label: "Brain cells shed solutes and return to size",
      from: [{ id: "swelling", verb: "over a day or two is countered as", type: "compensates" }],
      why: {
        beginner: "Over a couple of days brain cells get rid of some of their own contents so that they stop swelling.",
        student: "Cells export electrolytes and then organic osmolytes, restoring volume within about 48 hours. They are then vulnerable if the outside concentration rises quickly.",
      },
      claims: ["KID-SOD-010"],
    },
    {
      id: "demyelination",
      kind: "complication",
      label: "Osmotic demyelination if corrected too fast",
      from: [{ id: "adapt", verb: "leaves cells unable to cope with a rapid rise, risking", type: "risk" }],
      why: {
        beginner: "If the sodium is pushed up too quickly, the adapted brain cells shrink and are damaged, causing permanent disability some days later.",
        student: "Rapid correction of chronic hyponatraemia dehydrates adapted cells and damages myelin, classically in the pons: dysarthria, dysphagia, quadriparesis or locked-in syndrome appearing days later. Risk is higher with alcohol excess, malnutrition, hypokalaemia and very low starting sodium.",
      },
      claims: ["KID-SOD-010"],
    },
  ],
  mindMap: [
    { label: "Low sodium: hypovolaemic", items: ["Thiazide and loop diuretics", "Vomiting and diarrhoea", "Adrenal insufficiency", "Salt-wasting kidney disease"] },
    { label: "Low sodium: euvolaemic", items: ["SIADH", "Hypothyroidism", "Glucocorticoid deficiency", "Excess water intake", "Low solute intake"] },
    { label: "Low sodium: hypervolaemic", items: ["Heart failure", "Cirrhosis", "Nephrotic syndrome", "Advanced kidney disease"] },
    { label: "Causes of SIADH", items: ["SSRIs", "Carbamazepine", "Small cell lung cancer", "Pneumonia", "Head injury, stroke and meningitis", "Pain and nausea after surgery"] },
    { label: "High sodium", items: ["Poor intake in frailty or illness", "Diarrhoea and vomiting", "Fever and burns", "Cranial diabetes insipidus", "Nephrogenic diabetes insipidus", "Hyperosmolar hyperglycaemic state", "Excess hypertonic sodium"] },
  ],
  presentation: {
    symptoms: [
      { text: "Nausea, headache, unsteadiness and confusion", node: "symptoms", presents: ["confusion-acute-and-chronic", "nausea", "headache", "unsteadiness"] },
      { text: "Falls and poor concentration when the fall has been slow", node: "symptoms", presents: ["falls"] },
      { text: "Seizures or reduced consciousness", node: "coning", presents: ["fits-seizures", "decreased-loss-of-consciousness"] },
      { text: "High sodium: thirst, weakness, irritability, then drowsiness", presents: ["polydipsia-thirst"], detail: "Brain cells shrink as water leaves them. Thirst may be absent in older or unwell people, which is how the problem arises.", claims: ["KID-SOD-010"] },
      { text: "High sodium with large volumes of dilute urine: diabetes insipidus", presents: ["urinary-symptoms"], claims: ["KID-SOD-010"] },
    ],
    signs: [
      { text: "Volume status: dry with postural hypotension, normal, or oedematous", node: "sodium", presents: ["dehydration", "peripheral-oedema-and-ankle-swelling"], detail: "This sorts the causes, though bedside assessment is imperfect." },
      { text: "Signs of the cause: chest signs, pigmentation of adrenal insufficiency, features of hypothyroidism", node: "adh" },
      { text: "Days after correction: slurred speech, swallowing difficulty, limb weakness", node: "demyelination", presents: ["limb-weakness", "speech-and-language-problems"] },
    ],
    labs: [
      { text: "Low sodium and low serum osmolality", node: "sodium", presents: ["electrolyte-abnormalities"] },
      { text: "Inappropriately concentrated urine with sodium in it", node: "urine" },
      { text: "High sodium: raised serum osmolality; urine concentrated in dehydration, dilute in diabetes insipidus", claims: ["KID-SOD-010"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Serum sodium, osmolality, glucose, urea and electrolytes",
        shows: {
          beginner: "Confirms the sodium is truly low or high and checks for sugar and kidney problems that change the picture.",
          student: "Low osmolality confirms true hyponatraemia. A normal or high osmolality suggests hyperglycaemia, or an artefact from very high lipids or protein.",
        },
        node: "sodium",
        claims: ["KID-SOD-001", "KID-SOD-020"],
      },
      { test: "Paired urine osmolality and urine sodium, with clinical assessment of volume status", shows: "Urine osmolality shows whether ADH is acting; urine sodium separates renal from extra-renal loss and supports SIADH when it is not low. Interpret with care on diuretics.", node: "urine", claims: ["KID-SOD-001", "KID-SOD-020"] },
    ],
    confirmatory: [
      { test: "Thyroid function and morning cortisol", shows: "Hypothyroidism and adrenal insufficiency must be excluded before diagnosing SIADH.", node: "adh", claims: ["KID-SOD-020"] },
      { test: "Medicines review and chest radiograph; further imaging of chest or brain as indicated", shows: "The cause of SIADH.", node: "adh", claims: ["KID-SOD-001", "KID-SOD-020"] },
    ],
    definitive: [
      { test: "Frequent repeat sodium during correction", shows: "The rate of rise, so that over-correction is caught and reversed early.", node: "demyelination", claims: ["KID-SOD-020"] },
      { test: "In hypernatraemia with polyuria: water deprivation test with desmopressin, in a specialist setting", shows: "Urine that concentrates only after desmopressin indicates cranial diabetes insipidus; no response indicates nephrogenic.", claims: ["KID-SOD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Hyponatraemia with seizures, coma or other severe symptoms: get senior or critical care help and give boluses of hypertonic sodium chloride, rechecking sodium after each", detail: "The aim is a small early rise to relieve cerebral oedema, not a normal sodium.", claims: ["KID-SOD-001", "KID-SOD-020"] },
      { action: "Hypernatraemia with shock: restore circulating volume with isotonic fluid first, then correct the water deficit", claims: ["KID-SOD-020"] },
    ],
    firstLine: [
      { action: "Treat by cause. Hypovolaemic: 0.9% sodium chloride. SIADH: stop the causative medicine, treat the underlying illness and restrict fluid. Hypervolaemic: fluid and salt restriction and treatment of the underlying condition", claims: ["KID-SOD-001", "KID-SOD-020"] },
      { action: "Limit the rise in sodium to about 10 mmol/L in the first 24 hours, with a lower limit for those at high risk of demyelination", claims: ["KID-SOD-020"] },
      { action: "Hypernatraemia: replace water by mouth or enterally where possible, otherwise with hypotonic intravenous fluid, lowering sodium by no more than about 10 mmol/L in 24 hours", claims: ["KID-SOD-020"] },
    ],
    definitive: [
      { action: "SIADH not responding to fluid restriction: specialist options such as tolvaptan, urea or sodium chloride tablets", claims: ["KID-SOD-020"] },
      { action: "Adrenal insufficiency: hydrocortisone. Cranial diabetes insipidus: desmopressin", claims: ["KID-SOD-020"] },
    ],
    escalation: [
      { action: "If sodium is rising too fast: stop active treatment and seek urgent specialist advice about re-lowering it with hypotonic fluid or desmopressin; critical care for reduced consciousness", claims: ["KID-SOD-020"] },
    ],
  },
  reasoning: [
    { answer: "Thirst and ADH keep plasma concentration constant by adjusting water; aldosterone adjusts sodium to control volume." },
    { answer: "Water is retained out of proportion to sodium (low), or lost and not replaced (high)." },
    { answer: "Cells swell or shrink; in the skull this disturbs brain function, and adapted cells are injured by rapid reversal." },
    { answer: "Nausea, unsteadiness, confusion and falls; seizures and coma when severe or rapid; thirst and drowsiness when sodium is high." },
    { answer: "Sort low sodium by volume status and urine results; sort high sodium by whether the urine is concentrated or dilute." },
    { answer: "Seizures, reduced consciousness, a rapidly falling sodium, or a sodium rising faster than planned during treatment." },
    { answer: "Treat severe symptoms at once with a small rise; otherwise correct the cause and let the sodium return slowly." },
    { answer: "Speed of onset: acute hyponatraemia can and should be corrected promptly, chronic hyponatraemia must not be." },
  ],
  twist: {
    change: "A 24-year-old collapses with a seizure at the end of a marathon after drinking water at every station. Sodium is 117 mmol/L. She was well this morning.",
    consequence: "This is acute hyponatraemia, hours old, with cerebral oedema and no time for the brain to adapt. The danger is herniation, not demyelination, so she needs hypertonic saline immediately; slow correction would be the wrong plan here.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why chronic hyponatraemia must be corrected slowly.",
      prompt: "What have the brain cells done over the preceding days?",
      keyPoints: ["Low plasma tonicity draws water into brain cells", "Cells export electrolytes and organic osmolytes to regain volume", "Adapted cells cannot rapidly re-accumulate solutes", "A rapid rise in sodium shrinks them", "Osmotic demyelination, classically pontine"],
      model: "When sodium falls, water enters brain cells. Over about two days they adapt by losing electrolytes and organic osmolytes and return to normal size. If plasma sodium is then raised quickly, water leaves the cells faster than they can regain solutes; they shrink and myelin is damaged, classically in the pons, with symptoms appearing days later.",
      rule: "Slow to fall, slow to fix.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old man with a recent diagnosis of small cell lung cancer has a sodium of 122 mmol/L. He is euvolaemic. Serum osmolality is low, urine osmolality 480 mOsm/kg, urine sodium 60 mmol/L. Thyroid and adrenal function are normal and he takes no diuretics.",
      prompt: "What is the diagnosis and the first-line treatment?",
      keyPoints: ["Hypotonic hyponatraemia", "Euvolaemic", "Concentrated urine with sodium in it", "Thyroid and adrenal normal", "SIADH: fluid restriction and treat the tumour"],
      model: "SIADH from ectopic ADH secretion by the tumour. Restrict fluid, treat the cancer, and monitor sodium; specialist options are added if restriction fails.",
      answerLabel: "SIADH",
      rule: "Dilute blood, concentrated urine, normal volume: SIADH.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old woman has weeks of tiredness, dizziness on standing, weight loss and darkening of her palmar creases. Sodium 124 mmol/L, potassium 5.8 mmol/L, glucose 3.4 mmol/L.",
      lead: "What is the most likely cause of her hyponatraemia?",
      options: [
        { text: "Primary adrenal insufficiency", why: "Correct. Low sodium with high potassium, postural symptoms, hypoglycaemia and pigmentation." },
        { text: "SIADH", why: "Patients are euvolaemic with a normal potassium.", errorType: "discrimination" },
        { text: "Primary polydipsia", why: "Does not cause hyperkalaemia or pigmentation.", errorType: "discrimination" },
        { text: "Heart failure", why: "Would cause fluid overload, not postural dizziness and pigmentation.", errorType: "reading" },
        { text: "Primary hyperaldosteronism", why: "Causes hypertension and low potassium.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Lack of aldosterone loses sodium and retains potassium; lack of cortisol raises ADH. If she is unwell, hydrocortisone is given without waiting for confirmation.",
      rule: "Low sodium, high potassium: think adrenal.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 68-year-old man with chronic alcohol excess is admitted with a sodium of 108 mmol/L and mild confusion. After treatment his sodium is 123 mmol/L 12 hours later and he is passing large volumes of dilute urine.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Stop sodium-raising treatment and get urgent specialist advice about re-lowering the sodium", why: "Correct. The rise far exceeds the safe limit in a patient at high risk of osmotic demyelination." },
        { text: "Continue treatment until sodium reaches 135 mmol/L", why: "Further rapid correction increases the risk.", errorType: "threshold" },
        { text: "Give a further bolus of hypertonic saline", why: "Would raise sodium further.", errorType: "mechanism" },
        { text: "Discharge because the sodium is improving", why: "Demyelination appears days after over-correction.", errorType: "application" },
        { text: "Start a loop diuretic", why: "Increases free water loss and raises sodium faster.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "A brisk water diuresis signals that ADH has switched off and the sodium will overshoot. Specialists may give hypotonic fluid or desmopressin to bring it back within the limit.",
      rule: "Rising too fast: stop, and bring it back.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A 35-year-old man passes six litres of urine a day after a head injury and is always thirsty. Sodium 149 mmol/L, glucose normal, urine osmolality 110 mOsm/kg. After desmopressin, urine osmolality rises to 620 mOsm/kg.",
      lead: "What is the diagnosis?",
      options: [
        { text: "Cranial diabetes insipidus", why: "Correct. Dilute urine despite concentrated plasma, corrected by replacing ADH." },
        { text: "Nephrogenic diabetes insipidus", why: "The kidney would not respond to desmopressin.", errorType: "discrimination" },
        { text: "Primary polydipsia", why: "Sodium would be low or low-normal, not raised.", errorType: "discrimination" },
        { text: "SIADH", why: "Causes low sodium with concentrated urine.", errorType: "mechanism" },
        { text: "Diabetes mellitus", why: "Glucose is normal.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Head injury, pituitary surgery and tumours damage ADH production. Lithium and hypercalcaemia cause the nephrogenic form.",
      rule: "Responds to desmopressin: the problem is in the head.",
    },
  },
  levels: {
    "ADH released despite dilute blood": { beginner: "The water-saving hormone is switched on wrongly" },
    "Collecting duct reabsorbs water": { beginner: "The kidneys hold on to water" },
    "Low sodium and low serum osmolality": { beginner: "The blood becomes too dilute" },
    "Inappropriately concentrated urine with sodium in it": { beginner: "The urine is strong when it should be weak" },
    "Water moves into brain cells": { beginner: "Brain cells take in water and swell" },
    "Nausea, headache, unsteadiness and confusion": { beginner: "Sick, unsteady and muddled" },
    "Seizures, coma and brain herniation": { beginner: "Fits and unconsciousness" },
    "Brain cells shed solutes and return to size": { beginner: "Brain cells slowly adjust" },
    "Osmotic demyelination if corrected too fast": { beginner: "Fixing it too fast damages the brain" },
  },
  enquiry: {
    opening: "Fluid restriction is the first treatment taught for SIADH, yet in practice it often fails and it has rarely been tested properly.",
    questions: [
      {
        question: "What is the best treatment for SIADH when fluid restriction is not enough?",
        status: "debated",
        answer: {
          beginner: "Drinking less is simple and safe but hard to keep up and often does not raise the sodium much. Other treatments work faster but cost more or carry their own risks, and experts disagree on which to use.",
          student: "Fluid restriction works poorly when the urine is very concentrated, because little free water is being excreted. Alternatives are tolvaptan, which blocks the ADH receptor and can raise sodium too quickly, urea, which increases water excretion as an osmotic load, and salt tablets with a loop diuretic. Guidance from different specialist groups ranks them differently.",
          advanced: "Trials of vasopressin antagonists show reliable rises in sodium but have not shown clear improvement in outcomes that matter to patients, and there is concern about over-correction and liver toxicity. It also remains uncertain how far mild chronic hyponatraemia itself causes the falls, fractures and cognitive problems associated with it, or simply marks frailty and illness.",
        },
        discriminate: "Does raising sodium in mild chronic hyponatraemia reduce falls and improve cognition compared with leaving it alone?",
        limits: "Most trials use the sodium level as the endpoint and are short.",
        claims: ["KID-SOD-010", "KID-SOD-020"],
      },
    ],
  },
  sources: [S.cksHypoNa, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-SOD-010", text: "Osmoregulation by thirst and ADH versus volume regulation, non-osmotic ADH release, causes of hyponatraemia by volume status, causes and laboratory features of SIADH, cerebral cell swelling and adaptation, acute versus chronic hyponatraemia, osmotic demyelination and its risk factors, adrenal insufficiency, causes and features of hypernatraemia, cranial and nephrogenic diabetes insipidus, and uncertainty over second-line treatment of SIADH. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-SOD-001", text: "Hyponatraemia is serum sodium below 135 mmol/L: mild 130 to 135, moderate 125 to 129, severe below 125; acute if under 48 hours, chronic if 48 hours or more. It is classified by osmolality (hypertonic, isotonic pseudo-hyponatraemia, hypotonic) and hypotonic cases by volume status. Causes are often multiple: medicines (most commonly thiazides), SIADH, heart, kidney and liver disease. Complications: cerebral oedema in severe or acute cases, osmotic demyelination from over-rapid correction of chronic hyponatraemia, fractures and falls. Most people are asymptomatic; severe or rapid changes cause vomiting, headache, drowsiness, seizures and coma. Assess history, medicines and volume status; investigations include repeat sodium, U&E, serum osmolality, and urine osmolality and sodium. Admit acute, severe or symptomatic hyponatraemia or hypovolaemia; discuss asymptomatic moderate hyponatraemia with endocrinology; stop or reduce contributing medicines; monitor.", source: "nice-cks-hyponatraemia", locator: "CKS Hyponatraemia: Summary", review: "unreviewed" },
    { id: "KID-SOD-020", text: "Thyroid function and cortisol; repeat sodium during correction; hypernatraemia assessment, water deprivation test and treatment; hypertonic saline boluses; correction limit of about 10 mmol/L in 24 hours and re-lowering; fluid restriction, tolvaptan and urea in SIADH; hydrocortisone and desmopressin. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
