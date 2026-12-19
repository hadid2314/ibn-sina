import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Syndrome of inappropriate antidiuretic hormone secretion (SIADH). Teaching draft, not clinically reviewed.
 * Written from general UK teaching. Diagnostic values, correction limits and management points have not yet
 * been checked against NICE or other UK guidance and are flagged as such.
 */
export const syndromeOfInappropriateAntidiureticHormoneSecretionSiadh: TopicPage = {
  slug: "syndrome-of-inappropriate-antidiuretic-hormone-secretion-siadh",
  vignette: {
    text:
      "A 67-year-old man who has smoked for 45 years is brought in by his daughter because he has become muddled and unsteady over a week and has fallen twice. He feels sick and has a headache. He has had a cough and lost weight over three months. His mucous membranes are moist, his blood pressure does not fall when he stands, and there is no ankle swelling. Sodium is 118 mmol/L. His urine is concentrated and contains plenty of sodium. He takes no diuretics.",
    question: "His blood is dilute, yet his kidneys are making concentrated urine. What does that tell you?",
    reveal:
      "Antidiuretic hormone is being released when it should be switched off, here probably by a small cell lung cancer. The kidneys keep reabsorbing water, which dilutes the plasma sodium, while sodium excretion continues so he does not become overloaded. Treatment is to find and treat the cause and restrict fluid; hypertonic saline is reserved for severe symptoms, and sodium must not be raised too quickly.",
  },
  summary: {
    beginner:
      "A hormone called ADH tells the kidneys to hold on to water. Normally it switches off when the blood is too dilute. In SIADH it stays switched on, so the body keeps too much water and the salt level in the blood falls. Mild cases cause few symptoms; severe cases cause confusion and fits. The main treatments are dealing with the cause and drinking less.",
    student:
      "SIADH is hyponatraemia caused by antidiuretic hormone (ADH, vasopressin) acting when plasma osmolality is low and there is no volume stimulus. Diagnosis rests on: low plasma osmolality; inappropriately concentrated urine (osmolality above 100 mOsm/kg); urinary sodium above 30 mmol/L; clinical euvolaemia; normal thyroid and adrenal function; and no recent diuretic use. Causes: malignancy (especially small cell lung cancer), lung disease (pneumonia, tuberculosis), central nervous system disease (stroke, haemorrhage, infection, trauma), medicines (selective serotonin reuptake inhibitors, carbamazepine, antipsychotics, opioids, some chemotherapy), and pain, nausea or surgery. Treat the cause and restrict fluid; second-line options under specialist advice include tolvaptan, urea or oral sodium with a loop diuretic. Severe symptoms (seizures, reduced consciousness) need hypertonic saline in a monitored setting. Limit the rise in sodium to about 10 mmol/L in the first 24 hours to avoid osmotic demyelination.",
    advanced:
      "Patients are in sodium balance at a new steady state: water retention expands volume slightly, which provokes natriuresis and downregulates aquaporin-2 ('vasopressin escape'), so sodium concentration stabilises rather than falling indefinitely. Isotonic saline can worsen the hyponatraemia when urine osmolality exceeds that of the infusate, because the sodium is excreted and the water kept. Brain cells adapt to chronic hyponatraemia by shedding osmolytes, which is why chronic cases tolerate very low values and why rapid correction is dangerous.",
  },
  normal: {
    beginner: "When the blood becomes too concentrated, the brain releases ADH and the kidneys save water. When the blood is dilute, ADH switches off and the extra water is passed as dilute urine.",
    student:
      "Hypothalamic osmoreceptors control ADH release from the posterior pituitary. ADH binds V2 receptors on collecting duct cells, inserting aquaporin-2 water channels so water is reabsorbed into the hypertonic medulla. Below a plasma osmolality of roughly 280 mOsm/kg ADH is suppressed and urine becomes maximally dilute. A large fall in circulating volume or pressure also releases ADH.",
    advanced: "Plasma sodium concentration reflects the ratio of exchangeable sodium and potassium to total body water; it is a measure of water balance, not of sodium stores.",
  },
  keyPoints: [
    "Euvolaemic hyponatraemia with low plasma osmolality.",
    "Urine inappropriately concentrated, urinary sodium above 30 mmol/L.",
    "Exclude hypothyroidism, cortisol deficiency and diuretics first.",
    "Look for the cause: chest, brain, medicines, cancer.",
    "Fluid restriction first; hypertonic saline only for severe symptoms.",
    "Correct slowly: rapid rises risk osmotic demyelination.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Tumour, lung or brain disease, medicines, pain or nausea",
      why: {
        beginner: "A cancer can make ADH itself. Illness in the chest or brain, some medicines, pain and sickness can make the brain release too much.",
        student: "Ectopic secretion (small cell lung cancer), or excess pituitary release triggered by pulmonary or intracranial disease, medicines, or non-osmotic stimuli such as pain, nausea and surgery.",
      },
      claims: ["EN-SIAD-010"],
    },
    {
      id: "adh",
      kind: "process",
      label: "ADH acts despite dilute plasma",
      from: [{ id: "cause", verb: "releases", type: "causes" }],
      why: {
        beginner: "The hormone stays on even though the blood is already too watery.",
        student: "ADH is not suppressed by low osmolality. V2 receptor activation inserts aquaporin-2 channels in the collecting duct.",
      },
      claims: ["EN-SIAD-010"],
    },
    {
      id: "urine",
      kind: "lab",
      label: "Concentrated urine: osmolality above 100 mOsm/kg",
      from: [{ id: "adh", verb: "makes the collecting duct reabsorb water, shown by", type: "reveals" }],
      why: {
        beginner: "The urine is stronger than it should be when the blood is dilute.",
        student: "With ADH suppressed, urine osmolality should fall below about 100 mOsm/kg. Anything higher in the face of low plasma osmolality means ADH is acting.",
      },
      claims: ["EN-SIAD-010"],
    },
    {
      id: "water",
      kind: "process",
      label: "Retained water dilutes plasma sodium",
      from: [{ id: "adh", verb: "prevents water excretion, so", type: "causes" }],
      why: {
        beginner: "Water that is drunk cannot be passed out, so it waters down the salt in the blood.",
        student: "Free water intake exceeds excretion. Total body water rises while total body sodium is unchanged or slightly reduced.",
      },
      claims: ["EN-SIAD-010"],
    },
    {
      id: "natriuresis",
      kind: "compensation",
      label: "Sodium is excreted, keeping volume near normal",
      from: [{ id: "water", verb: "slightly expands volume, triggering", type: "compensates" }],
      predict: "The patient has retained water but has no oedema and a normal blood pressure. What must the kidneys be doing with sodium?",
      why: {
        beginner: "The body senses it is slightly overfilled and passes out salt, which stops swelling but lowers blood sodium further.",
        student: "Mild volume expansion suppresses renin and aldosterone and releases natriuretic peptides, so urinary sodium is above 30 mmol/L and the patient appears euvolaemic. Urate and urea are low for the same reason.",
      },
      claims: ["EN-SIAD-010"],
    },
    {
      id: "lowna",
      kind: "lab",
      label: "Low sodium, low plasma osmolality, urinary sodium above 30 mmol/L",
      from: [
        { id: "water", verb: "is measured as", type: "reveals" },
        { id: "natriuresis", verb: "adds", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show low salt and dilute blood; the urine still contains salt.",
        student: "True hypotonic hyponatraemia. Glucose, lipids and protein are checked to exclude other causes of a low measured sodium.",
      },
      claims: ["EN-SIAD-010"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Water moves into brain cells",
      from: [{ id: "lowna", verb: "creates an osmotic gradient, so", type: "causes" }],
      why: {
        beginner: "Water moves from the dilute blood into brain cells, which swell inside the rigid skull.",
        student: "Cerebral oedema is worst when sodium falls quickly (under 48 hours). Over days cells extrude electrolytes and organic osmolytes and return towards normal volume.",
      },
      claims: ["EN-SIAD-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Nausea, headache, confusion, unsteadiness",
      from: [{ id: "brain", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A swollen or struggling brain causes sickness, headache, muddled thinking and falls.",
        student: "Severity depends on the rate of fall as much as the level. Chronic mild hyponatraemia causes subtle gait and attention deficits and falls in older people.",
      },
      claims: ["EN-SIAD-010"],
    },
    {
      id: "severe",
      kind: "complication",
      label: "Seizures, coma, and osmotic demyelination if corrected too fast",
      from: [
        { id: "brain", verb: "when acute or severe causes", type: "risk" },
        { id: "lowna", verb: "raised too quickly causes", type: "risk" },
      ],
      why: {
        beginner: "Very low sodium can cause fits and coma. Putting it right too fast can also damage the brain.",
        student: "Acute severe hyponatraemia causes brain herniation. In chronic hyponatraemia adapted cells cannot regain osmolytes quickly, so a rapid rise in sodium shrinks them and injures myelin, classically in the pons, days after correction.",
      },
      claims: ["EN-SIAD-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Small cell lung cancer", "Pneumonia", "Tuberculosis", "Stroke", "Subarachnoid haemorrhage", "Meningitis or encephalitis", "Head injury", "Pain, nausea, surgery"] },
    { label: "Medicines", items: ["Selective serotonin reuptake inhibitors", "Carbamazepine", "Antipsychotics", "Opioids", "Cyclophosphamide", "Desmopressin"] },
    { label: "Diagnostic criteria", items: ["Low plasma osmolality", "Urine osmolality above 100 mOsm/kg", "Urinary sodium above 30 mmol/L", "Euvolaemia", "Normal thyroid and cortisol", "No diuretics"] },
    { label: "Mimics", items: ["Diuretics", "Adrenal insufficiency", "Hypothyroidism", "Heart failure", "Cirrhosis", "Vomiting and diarrhoea", "Primary polydipsia"] },
    { label: "Treatment", items: ["Treat the cause", "Stop the offending medicine", "Fluid restriction", "Tolvaptan", "Hypertonic saline for severe symptoms", "Slow correction"] },
  ],
  presentation: {
    symptoms: [
      { text: "Often none: found on routine blood tests", node: "lowna", presents: ["incidental-findings"] },
      { text: "Nausea and vomiting", node: "symptoms", presents: ["nausea", "vomiting"] },
      { text: "Headache", node: "symptoms", presents: ["headache"] },
      { text: "Confusion, poor concentration, drowsiness", node: "symptoms", presents: ["confusion-acute-and-chronic"] },
      { text: "Unsteadiness and falls", node: "symptoms", presents: ["falls", "unsteadiness"] },
      { text: "Seizures", node: "severe", presents: ["fits-seizures"] },
    ],
    signs: [
      { text: "Euvolaemic: moist mucous membranes, no postural drop, no oedema", node: "natriuresis" },
      { text: "Reduced consciousness in severe cases", node: "severe", presents: ["decreased-loss-of-consciousness"] },
      { text: "Signs of the cause: chest signs, focal neurology, weight loss", node: "cause" },
    ],
    labs: [
      { text: "Low sodium with low plasma osmolality", node: "lowna", presents: ["electrolyte-abnormalities"], claims: ["EN-SIAD-001", "EN-SIAD-020"] },
      { text: "Urine osmolality above 100 mOsm/kg", node: "urine", claims: ["EN-SIAD-020"] },
      { text: "Urinary sodium above 30 mmol/L", node: "lowna", claims: ["EN-SIAD-020"] },
      { text: "Low urea and urate", node: "natriuresis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment of symptoms, volume status and medicines",
        shows: {
          beginner: "How unwell the person is, whether they are dry, overloaded or neither, and whether a medicine could be responsible.",
          student: "Severity of symptoms decides urgency. Volume status divides hyponatraemia into hypovolaemic, euvolaemic and hypervolaemic groups; SIADH is the main euvolaemic cause. Review diuretics and all recently started medicines.",
        },
        node: "natriuresis",
        claims: ["EN-SIAD-001", "EN-SIAD-020"],
      },
      { test: "Paired plasma osmolality, urine osmolality and urinary sodium, with glucose", shows: "Confirms hypotonic hyponatraemia with inappropriately concentrated urine and continued sodium excretion.", node: "urine", claims: ["EN-SIAD-001", "EN-SIAD-020"] },
    ],
    confirmatory: [
      { test: "Thyroid function and 9 am cortisol (or a short Synacthen test)", shows: "SIADH is a diagnosis of exclusion: hypothyroidism and cortisol deficiency give the same biochemical picture and must be ruled out.", node: "adh", claims: ["EN-SIAD-020"] },
    ],
    definitive: [
      { test: "Search for the cause: chest radiograph, then CT of the chest, abdomen and pelvis or brain imaging as indicated", shows: "Lung cancer, pneumonia, or intracranial disease.", node: "cause", claims: ["EN-SIAD-020"] },
    ],
  },
  management: {
    immediate: [
      {
        action: "Severe symptoms (seizures, reduced consciousness, repeated vomiting): senior help, a monitored bed and small boluses of hypertonic saline with frequent sodium checks",
        detail: "The aim is a small early rise to relieve cerebral oedema, not a normal sodium. Follow the local protocol for concentration and volume.",
        claims: ["EN-SIAD-020"],
      },
      { action: "Limit the rise in sodium to about 10 mmol/L in the first 24 hours (lower targets apply in people at high risk of demyelination); if it overshoots, seek specialist advice about re-lowering", claims: ["EN-SIAD-020"] },
    ],
    firstLine: [
      { action: "Treat the underlying cause and stop any causative medicine where possible", claims: ["EN-SIAD-001", "EN-SIAD-020"] },
      { action: "Fluid restriction, with regular sodium monitoring", detail: "Less likely to work when the urine is very concentrated.", claims: ["EN-SIAD-020"] },
    ],
    definitive: [
      { action: "If fluid restriction fails: second-line treatment under specialist advice, such as tolvaptan (a vasopressin V2 receptor antagonist), urea, or oral sodium chloride with a loop diuretic", detail: "Tolvaptan is started in hospital with close sodium monitoring because it can raise sodium too quickly.", claims: ["EN-SIAD-020"] },
    ],
    escalation: [
      { action: "Involve endocrinology for severe, resistant or recurrent hyponatraemia, and critical care when hypertonic saline is needed", claims: ["EN-SIAD-001", "EN-SIAD-020"] },
      { action: "Avoid isotonic saline unless hypovolaemia is likely; if given as a trial and sodium falls, stop", claims: ["EN-SIAD-020"] },
    ],
  },
  reasoning: [
    { answer: "ADH is released when plasma is concentrated and switched off when it is dilute, so the kidney can excrete excess water." },
    { answer: "ADH keeps acting despite dilute plasma, so water is retained." },
    { answer: "Dilutional hyponatraemia with continued sodium excretion; water enters brain cells." },
    { answer: "Often incidental; otherwise nausea, headache, confusion and falls, or seizures when severe or acute, in a person who looks euvolaemic." },
    { answer: "Diuretics, adrenal insufficiency, hypothyroidism, gastrointestinal losses, heart failure, cirrhosis, primary polydipsia and low solute intake." },
    { answer: "Seizures or reduced consciousness need hypertonic saline; over-rapid correction risks osmotic demyelination." },
    { answer: "Remove the stimulus for ADH and limit water intake; block the hormone's effect or increase solute excretion if that fails." },
    { answer: "Severity and speed of onset set the urgency; volume status and cortisol or thyroid results may change the diagnosis altogether." },
  ],
  twist: {
    change: "The same man is dizzy on standing with a postural drop in blood pressure, looks tanned although it is winter, and has a potassium at the top of the reference range.",
    consequence: "Hypovolaemia with pigmentation and a high-normal potassium points to primary adrenal insufficiency, not SIADH. He needs cortisol testing and hydrocortisone with intravenous saline; fluid restriction would be harmful.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why urinary sodium is high in SIADH even though the plasma sodium is low.",
      prompt: "What does retained water do to the circulating volume and to the hormones that control sodium?",
      keyPoints: ["ADH causes water retention", "Slight volume expansion", "Renin and aldosterone suppressed, natriuretic peptides released", "Sodium excretion continues and matches intake"],
      model: "Retained water slightly expands the extracellular volume. The kidney responds as it would to any volume expansion: renin and aldosterone fall, natriuretic peptides rise and sodium is excreted. The patient therefore stays clinically euvolaemic, and urinary sodium reflects dietary intake, typically above 30 mmol/L, despite the low plasma concentration.",
      rule: "Low plasma sodium is a water problem, not a salt shortage.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old woman started sertraline three weeks ago. She has had two falls and is mildly confused. She appears euvolaemic. Sodium is 122 mmol/L, plasma osmolality is low, urine osmolality is 420 mOsm/kg and urinary sodium is 48 mmol/L. Thyroid function and cortisol are normal.",
      prompt: "What is the diagnosis and the likely cause?",
      keyPoints: ["Euvolaemic hypotonic hyponatraemia", "Inappropriately concentrated urine with sodium above 30 mmol/L", "Thyroid and adrenal causes excluded", "Recently started selective serotonin reuptake inhibitor"],
      model: "SIADH caused by sertraline. All the diagnostic criteria are met and the medicine was started recently. Review the antidepressant with the prescriber, restrict fluid and monitor the sodium.",
      answerLabel: "SIADH due to an SSRI",
      rule: "New hyponatraemia in an older person: check the medicine list.",
    },
    q3: {
      kind: "investigation",
      stem: "A 60-year-old man has a sodium of 124 mmol/L with low plasma osmolality. He is euvolaemic and takes no diuretics. Urine osmolality is 380 mOsm/kg and urinary sodium is 52 mmol/L.",
      lead: "Which further tests are needed before SIADH can be diagnosed?",
      options: [
        { text: "Thyroid function and 9 am cortisol", why: "Correct. Hypothyroidism and cortisol deficiency produce the same picture and must be excluded." },
        { text: "Plasma ADH level", why: "Not part of the diagnosis; the assay is impractical and the result does not change management.", errorType: "knowledge" },
        { text: "Water deprivation test", why: "Investigates polyuria and suspected vasopressin deficiency, and would be dangerous here.", errorType: "application" },
        { text: "Renal biopsy", why: "The kidneys are responding normally to ADH.", errorType: "mechanism" },
        { text: "24-hour urinary free cortisol", why: "A test for cortisol excess, not deficiency.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "SIADH is a diagnosis of exclusion. Missing adrenal insufficiency is dangerous, and it is treated with steroids, not fluid restriction.",
      rule: "Before calling it SIADH: thyroid and cortisol.",
    },
    q4: {
      kind: "management",
      stem: "A 55-year-old woman with SIADH from a chest infection has a sodium of 126 mmol/L. She has mild nausea and is alert and orientated.",
      lead: "Which is the most appropriate first-line treatment, alongside treating the infection?",
      options: [
        { text: "Fluid restriction", why: "Correct. Limiting water intake below output allows sodium to rise gradually." },
        { text: "Hypertonic saline bolus", why: "Reserved for severe symptoms such as seizures or reduced consciousness.", errorType: "threshold" },
        { text: "Intravenous 0.9% sodium chloride", why: "In SIADH the sodium is excreted and the water retained, so sodium may fall further.", errorType: "mechanism" },
        { text: "Tolvaptan", why: "A second-line option under specialist advice if fluid restriction fails.", errorType: "sequencing" },
        { text: "Desmopressin", why: "A vasopressin analogue: it would worsen water retention.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Mild or moderate symptoms: treat the cause and restrict fluid. Escalate only if this fails or symptoms become severe.",
      rule: "Mild symptoms: restrict water and treat the cause.",
    },
    q5: {
      kind: "management",
      stem: "A 48-year-old man with chronic hyponatraemia and alcohol dependence is treated for a sodium of 108 mmol/L. Twenty-four hours later it is 128 mmol/L and he is improving. Four days later he develops slurred speech, difficulty swallowing and weakness of all four limbs.",
      lead: "Which is the most likely explanation?",
      options: [
        { text: "Osmotic demyelination from over-rapid correction", why: "Correct. A rise of 20 mmol/L in 24 hours in chronic hyponatraemia, with alcohol dependence as an added risk, followed by delayed brainstem signs." },
        { text: "Cerebral oedema from untreated hyponatraemia", why: "That occurs while sodium is low or falling, not days after it has risen.", errorType: "sequencing" },
        { text: "Wernicke's encephalopathy", why: "Causes confusion, ataxia and eye signs, not quadriparesis and bulbar palsy; it remains a consideration in alcohol dependence.", errorType: "discrimination" },
        { text: "Alcohol withdrawal", why: "Presents earlier with tremor, agitation and seizures.", errorType: "discrimination" },
        { text: "Recurrence of hyponatraemia", why: "Would cause drowsiness or seizures, not a delayed focal brainstem syndrome.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Brain cells that have adapted to chronic hyponatraemia shrink when sodium rises quickly, damaging myelin. Malnutrition, alcohol dependence, hypokalaemia and very low starting sodium increase the risk.",
      rule: "Chronic hyponatraemia: correct slowly.",
      safetyCritical: true,
    },
  },
  levels: {
    "Tumour, lung or brain disease, medicines, pain or nausea": { beginner: "A cancer, chest or brain illness, or a medicine" },
    "ADH acts despite dilute plasma": { beginner: "The water-saving hormone stays on" },
    "Concentrated urine: osmolality above 100 mOsm/kg": { beginner: "Urine is stronger than it should be" },
    "Retained water dilutes plasma sodium": { beginner: "Extra water dilutes the blood's salt" },
    "Sodium is excreted, keeping volume near normal": { beginner: "Salt is passed out, so no swelling" },
    "Low sodium, low plasma osmolality, urinary sodium above 30 mmol/L": { beginner: "Low blood salt, salt still in the urine" },
    "Water moves into brain cells": { beginner: "Brain cells swell with water" },
    "Nausea, headache, confusion, unsteadiness": { beginner: "Sick, headache, muddled, unsteady" },
    "Seizures, coma, and osmotic demyelination if corrected too fast": { beginner: "Fits and coma; harm if fixed too fast" },
  },
  enquiry: {
    opening: "If ADH stays switched on and the person keeps drinking, the sodium ought to fall without limit. It does not.",
    questions: [
      {
        question: "Why does plasma sodium settle at a new low level in SIADH and not keep falling?",
        status: "established",
        answer: {
          beginner: "After a while the kidneys become less sensitive to the hormone and pass out more water again, so the salt level steadies.",
          student: "Sustained ADH exposure with volume expansion reduces the number of aquaporin-2 channels in the collecting duct, so urine becomes somewhat less concentrated and water excretion rises ('vasopressin escape'). Together with natriuresis this produces a new steady state in which water and sodium output match intake.",
          advanced: "The molecular signals that downregulate aquaporin-2 despite continued V2 receptor stimulation are only partly characterised, and the completeness of escape varies between patients, which may partly explain why fluid restriction succeeds in some and fails in others.",
        },
        discriminate: "Does urine osmolality measured over time fall in patients whose sodium stabilises, compared with those whose sodium continues to drop?",
        limits: "Much of the mechanistic detail comes from animal models.",
        claims: ["EN-SIAD-010"],
      },
    ],
  },
  sources: [S.cksHypoNa, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-SIAD-010", text: "Osmotic and non-osmotic control of ADH; V2 receptors and aquaporin-2; water retention with secondary natriuresis and clinical euvolaemia; vasopressin escape; causes of SIADH; why isotonic saline can worsen hyponatraemia; cerebral oedema, brain adaptation to chronic hyponatraemia and the mechanism of osmotic demyelination. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-SIAD-001", text: "Hyponatraemia is serum sodium below 135 mmol/L: mild 130 to 135, moderate 125 to 129, severe below 125; acute if under 48 hours, chronic if 48 hours or more. It is classified by osmolality (hypertonic, isotonic pseudo-hyponatraemia, hypotonic) and hypotonic cases by volume status. Causes are often multiple: medicines (most commonly thiazides), SIADH, heart, kidney and liver disease. Complications: cerebral oedema in severe or acute cases, osmotic demyelination from over-rapid correction of chronic hyponatraemia, fractures and falls. Most people are asymptomatic; severe or rapid changes cause vomiting, headache, drowsiness, seizures and coma. Assess history, medicines and volume status; investigations include repeat sodium, U&E, serum osmolality, and urine osmolality and sodium. Admit acute, severe or symptomatic hyponatraemia or hypovolaemia; discuss asymptomatic moderate hyponatraemia with endocrinology; stop or reduce contributing medicines; monitor.", source: "nice-cks-hyponatraemia", locator: "CKS Hyponatraemia: Summary", review: "unreviewed" },
    { id: "EN-SIAD-020", text: "Assessment of hyponatraemia by symptoms and volume status; paired plasma and urine osmolality and urinary sodium; diagnostic criteria for SIADH (low plasma osmolality, urine osmolality above 100 mOsm/kg, urinary sodium above 30 mmol/L, euvolaemia, normal thyroid and adrenal function, no diuretics); search for the cause; fluid restriction first line; tolvaptan and other second-line options under specialist advice; hypertonic saline for severe symptoms in a monitored setting; limiting the rise in sodium to about 10 mmol/L in the first 24 hours; caution with isotonic saline. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
