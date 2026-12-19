import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Polydipsia (thirst): how plasma osmolality and volume drive thirst, and how to separate diabetes mellitus,
 * diabetes insipidus (arginine vasopressin deficiency or resistance), primary polydipsia, hypercalcaemia and dry
 * mouth. Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching
 * and have not yet been checked against UK guidance.
 */
export const polydipsiaThirst: TopicPage = {
  slug: "polydipsia-thirst",
  vignette: {
    text:
      "A 19-year-old woman sees her GP with 3 weeks of extreme thirst, getting up several times at night to pass urine and losing about 5 kg without trying. She feels tired and has had blurred vision. She takes no regular medicines. Capillary glucose is 'HI' on the meter. She looks dry; heart rate 108 per minute.",
    question: "What is the most likely cause, and what must be checked straight away?",
    reveal:
      "New type 1 diabetes: insulin deficiency raises blood glucose above the renal threshold, glucose drags water into the urine (osmotic diuresis), and the rising osmolality and falling volume drive thirst. Weight loss reflects fat and muscle breakdown without insulin. Check capillary or blood ketones and a venous blood gas now: if ketones are raised with acidosis she has diabetic ketoacidosis (DKA) and needs same-day hospital care. Even without DKA, suspected type 1 diabetes needs same-day specialist assessment.",
  },
  summary: {
    beginner:
      "Thirst is the body's alarm when the blood becomes too concentrated or when fluid volume falls. Being very thirsty and passing lots of urine together usually means the kidneys are losing water, most often because of high blood sugar (diabetes). Less common causes include a hormone problem that stops the kidneys holding water, a high calcium, some medicines and drinking large amounts as a habit.",
    student:
      "Polydipsia usually accompanies polyuria. Check glucose first: diabetes mellitus causes osmotic diuresis. If glucose is normal, separate arginine vasopressin (AVP) deficiency (cranial diabetes insipidus: pituitary surgery, trauma, tumours, idiopathic), AVP resistance (nephrogenic: lithium, hypercalcaemia, hypokalaemia, renal disease) and primary polydipsia (excess drinking suppressing AVP). Serum sodium and paired serum and urine osmolality help: high-normal sodium with dilute urine suggests diabetes insipidus; low-normal sodium suggests primary polydipsia. A water deprivation test with desmopressin, or copeptin-based testing, confirms the type. Also consider dry mouth from drugs (anticholinergics, diuretics) or Sjögren syndrome.",
    advanced:
      "The UK and international renaming of cranial and nephrogenic diabetes insipidus as AVP deficiency and AVP resistance aims to stop confusion with diabetes mellitus and to prevent missed desmopressin doses in hospital. Long-standing primary polydipsia washes out the renal medullary concentration gradient, so urine concentration after deprivation may be submaximal and overlap with partial diabetes insipidus; this is why stimulated copeptin is increasingly used. Hyperglycaemic hyperosmolar state can develop silently in older people whose thirst response is blunted.",
  },
  normal: {
    beginner: "A sensor in the brain notices when the blood is too salty or low in volume, makes you thirsty and tells the kidneys to keep water.",
    student:
      "Hypothalamic osmoreceptors respond to a small rise in plasma osmolality by triggering thirst and AVP (ADH) release from the posterior pituitary. AVP inserts aquaporin-2 channels in collecting duct cells to reabsorb water. Hypovolaemia also triggers thirst via baroreceptors and angiotensin II.",
    advanced: "Drinking rapidly reduces thirst before plasma osmolality falls, through oropharyngeal and gastric signals; loss of this anticipatory control contributes to overdrinking in some psychiatric illness.",
  },
  keyPoints: [
    "Thirst with polyuria: check glucose first, then ketones if glucose is high.",
    "Normal glucose: think AVP deficiency, AVP resistance (lithium, high calcium, low potassium) or primary polydipsia.",
    "Serum sodium and paired osmolalities point the way; water deprivation or copeptin testing confirms.",
    "Never fluid-restrict someone with diabetes insipidus without supervision: they can become dangerously dehydrated.",
    "Older people may not feel thirsty despite severe dehydration.",
  ],
  mechanism: [
    {
      id: "osmo",
      kind: "trigger",
      label: "Raised plasma osmolality or low volume triggers thirst and AVP release",
      why: {
        beginner: "When the blood gets too concentrated, the brain makes you thirsty and tells the kidneys to save water.",
        student: "Osmoreceptors in the hypothalamus drive thirst and AVP; baroreceptors and angiotensin II add a volume signal. Persistent thirst means ongoing water loss or a reset drive to drink.",
      },
      claims: ["EDP-PDX-010"],
    },
    {
      id: "glucose",
      kind: "process",
      label: "Glucose in the urine pulls water with it (diabetes mellitus)",
      from: [{ id: "osmo", verb: "is driven by", type: "causes" }],
      predict: "Why does glucose in the tubule cause the kidney to lose water?",
      why: {
        beginner: "Very high blood sugar spills into the urine and carries water out.",
        student: "Glucose exceeding the renal threshold stays in the tubule as an osmotically active solute, reducing water reabsorption (osmotic diuresis). Volume loss and rising osmolality drive thirst.",
      },
      claims: ["EDP-PDX-010"],
    },
    {
      id: "avpd",
      kind: "process",
      label: "Too little AVP made (AVP deficiency, cranial diabetes insipidus)",
      from: [{ id: "osmo", verb: "is driven by", type: "causes" }],
      why: {
        beginner: "The brain does not release enough water-saving hormone, so the kidneys pass lots of dilute urine.",
        student: "Damage to the hypothalamus or posterior pituitary: pituitary surgery, head injury, tumours (craniopharyngioma), infiltration (sarcoidosis, histiocytosis), or idiopathic. Desmopressin restores urine concentration.",
      },
      claims: ["EDP-PDX-010"],
    },
    {
      id: "avpr",
      kind: "process",
      label: "Kidney ignores AVP (AVP resistance, nephrogenic diabetes insipidus)",
      from: [{ id: "osmo", verb: "is driven by", type: "causes" }],
      why: {
        beginner: "The hormone is there but the kidneys do not respond to it.",
        student: "Lithium, hypercalcaemia, hypokalaemia, chronic kidney disease, relief of obstruction and rare inherited receptor or aquaporin defects. Desmopressin does not concentrate the urine.",
      },
      claims: ["EDP-PDX-010"],
    },
    {
      id: "primary",
      kind: "process",
      label: "Drinking too much suppresses AVP (primary polydipsia)",
      from: [{ id: "osmo", verb: "is overridden in", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Some people drink a great deal by habit or because of illness, and the kidneys correctly pass the extra water.",
        student: "Habitual or psychiatric overdrinking (and dry mouth from antipsychotics) lowers osmolality, switching off AVP; polyuria is the appropriate response. The drive to drink is not osmotic.",
      },
      claims: ["EDP-PDX-010"],
    },
    {
      id: "polyuria",
      kind: "symptom",
      label: "Large volumes of dilute urine, nocturia and constant thirst",
      from: [
        { id: "avpd", verb: "causes", type: "causes" },
        { id: "avpr", verb: "causes", type: "causes" },
      ],
      why: {
        beginner: "Passing lots of pale urine day and night and needing to drink all the time, often from the tap or fridge.",
        student: "Polyuria is usually defined as more than about 3 litres a day in adults; a preference for iced water and nocturia are common in diabetes insipidus.",
      },
      claims: ["EDP-PDX-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Glucose, sodium, calcium, potassium and paired osmolalities",
      from: [
        { id: "glucose", verb: "is shown by", type: "reveals" },
        { id: "primary", verb: "is separated by", type: "reveals" },
      ],
      why: {
        beginner: "Blood and urine tests show sugar, salts and how concentrated the urine is.",
        student: "High glucose and ketones mean diabetes mellitus. Normal glucose with dilute urine: high-normal or raised sodium suggests diabetes insipidus, low-normal sodium suggests primary polydipsia. Calcium and potassium identify nephrogenic causes.",
      },
      claims: ["EDP-PDX-020"],
    },
    {
      id: "dka",
      kind: "complication",
      label: "DKA or hyperosmolar state",
      from: [{ id: "glucose", verb: "can progress to", type: "risk" }],
      why: "Untreated insulin deficiency leads to ketoacidosis; in type 2 diabetes, especially in older people, severe hyperglycaemia and dehydration can cause a hyperosmolar state with confusion and thrombosis.",
      claims: ["EDP-PDX-010"],
    },
    {
      id: "dehyd",
      kind: "complication",
      label: "Severe dehydration and hypernatraemia (or hyponatraemia when overtreated)",
      from: [
        { id: "avpd", verb: "can cause", type: "risk" },
        { id: "primary", verb: "can cause", type: "risk" },
      ],
      why: "Diabetes insipidus without access to water (unconscious, after surgery, missed desmopressin) causes rapid hypernatraemia; excess water intake or desmopressin with continued drinking causes hyponatraemia.",
      claims: ["EDP-PDX-010"],
    },
  ],
  mindMap: [
    { label: "Osmotic diuresis", items: ["Type 1 diabetes", "Type 2 diabetes", "Hyperosmolar state", "SGLT2 inhibitors"] },
    { label: "AVP deficiency", items: ["Pituitary surgery", "Head injury", "Craniopharyngioma or other tumour", "Infiltration (sarcoidosis)", "Idiopathic"] },
    { label: "AVP resistance", items: ["Lithium", "Hypercalcaemia", "Hypokalaemia", "Chronic kidney disease", "Inherited"] },
    { label: "Drinking and dry mouth", items: ["Primary polydipsia", "Anticholinergic or antipsychotic drugs", "Diuretics", "Sjögren syndrome", "Hot weather or exercise"] },
    { label: "Red flags", items: ["Ketones or acidosis", "Weight loss in a young person", "Confusion or reduced consciousness", "Raised sodium", "Headache or visual field loss", "Recent pituitary surgery or head injury"] },
    { label: "Key tests", items: ["Capillary glucose and ketones", "U&E, calcium, glucose", "Serum and urine osmolality", "24-hour urine volume", "Water deprivation test", "Copeptin", "MRI pituitary"] },
  ],
  presentation: {
    symptoms: [
      { text: "Thirst with frequent urination, weight loss, tiredness, blurred vision", node: "glucose", presents: ["weight-loss", "fatigue", "urinary-symptoms"] },
      { text: "Vomiting, abdominal pain, fast breathing", node: "dka", presents: ["vomiting", "abdominal-pain"] },
      { text: "Large volumes of pale urine day and night, craving cold water", node: "polyuria" },
      { text: "Recent head injury or pituitary surgery; headache or visual change", node: "avpd", presents: ["head-injury", "headache"] },
      { text: "Taking lithium, diuretics or anticholinergic medicines; constipation and confusion (high calcium)", node: "avpr", presents: ["constipation-presentation"] },
      { text: "Long-standing heavy drinking of water with a psychiatric illness", node: "primary" },
    ],
    signs: [
      { text: "Dry mucous membranes, tachycardia, postural drop", node: "dehyd", presents: ["dehydration"], claims: ["EDP-PDX-010"] },
      { text: "Kussmaul breathing and ketotic breath", node: "dka" },
      { text: "Bitemporal visual field loss", node: "avpd" },
      { text: "Confusion or reduced consciousness", node: "dehyd", presents: ["confusion-acute-and-chronic"] },
    ],
    labs: [
      { text: "High glucose, with ketones and acidosis in DKA", node: "labs", claims: ["EDP-PDX-020"] },
      { text: "Dilute urine with high-normal or high sodium (diabetes insipidus) or low-normal sodium (primary polydipsia)", node: "labs", claims: ["EDP-PDX-020"] },
      { text: "Raised calcium or low potassium", node: "avpr", claims: ["EDP-PDX-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary glucose, then blood or urine ketones if glucose is high",
        shows: {
          beginner: "Finds diabetes, the commonest cause, in seconds.",
          student: "Hyperglycaemia with ketones in a young person suggests type 1 diabetes or DKA; check a venous blood gas.",
        },
        node: "glucose",
        claims: ["EDP-PDX-001", "EDP-PDX-020"],
      },
      { test: "Urea and electrolytes, calcium, glucose, HbA1c; urine dipstick", shows: "Sodium, renal function, calcium and potassium causes; glycosuria.", node: "labs", claims: ["EDP-PDX-020"] },
      { test: "Fluid intake and urine output chart (or 24-hour urine volume) with paired serum and urine osmolality", shows: "Confirms polyuria and whether the urine is inappropriately dilute.", node: "polyuria", claims: ["EDP-PDX-020"] },
    ],
    confirmatory: [
      { test: "Supervised water deprivation test with desmopressin, or copeptin-based testing (specialist)", shows: "Concentrates with deprivation: primary polydipsia. Concentrates only after desmopressin: AVP deficiency. Concentrates with neither: AVP resistance.", node: "avpd", claims: ["EDP-PDX-020"] },
      { test: "Lithium level and drug review", shows: "A common nephrogenic cause.", node: "avpr", claims: ["EDP-PDX-020"] },
    ],
    definitive: [
      { test: "MRI of the pituitary and hypothalamus, with anterior pituitary function, in AVP deficiency", shows: "Tumour, infiltration or loss of the posterior pituitary bright spot.", node: "avpd", claims: ["EDP-PDX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected type 1 diabetes or DKA: same-day hospital or specialist assessment; DKA is treated with IV fluids, fixed-rate insulin and potassium replacement", claims: ["EDP-PDX-001", "EDP-PDX-020"] },
      { action: "Known diabetes insipidus who is unwell or nil by mouth: ensure desmopressin is given and monitor sodium and fluid balance closely", claims: ["EDP-PDX-002"] },
    ],
    firstLine: [
      { action: "Diabetes mellitus: start treatment according to type and arrange education and follow-up", claims: ["EDP-PDX-020"] },
      { action: "Correct hypercalcaemia and hypokalaemia; review lithium with the psychiatric team", claims: ["EDP-PDX-020"] },
    ],
    definitive: [
      { action: "AVP deficiency: desmopressin, with sodium monitoring and advice about overdrinking; treat the underlying lesion", claims: ["EDP-PDX-020"] },
      { action: "AVP resistance: remove the cause; thiazide and low solute intake under specialist care. Primary polydipsia: gradual reduction of intake and psychiatric support", claims: ["EDP-PDX-020"] },
    ],
    escalation: [
      { action: "Endocrinology for suspected diabetes insipidus; critical care for DKA with severe acidosis, hyperosmolar state or severe hypernatraemia; urgent imaging for visual field loss", claims: ["EDP-PDX-020"] },
    ],
  },
  reasoning: [
    { answer: "Hypothalamic osmoreceptors and volume sensors drive thirst and AVP release; AVP makes the collecting duct reabsorb water." },
    { answer: "Glucose causes osmotic diuresis, AVP is lacking or ignored, or excess drinking suppresses AVP." },
    { answer: "Dehydration, hypernatraemia, DKA or hyperosmolar state; hyponatraemia with overdrinking or desmopressin." },
    { answer: "Thirst, polyuria and nocturia, with weight loss and tiredness in diabetes or headache and visual change with a pituitary lesion." },
    { answer: "Common: diabetes mellitus, drugs and dry mouth, primary polydipsia. Less common: hypercalcaemia, lithium, AVP deficiency after surgery or injury. Dangerous: DKA, hyperosmolar state, untreated diabetes insipidus without water access." },
    { answer: "Ketones or acidosis, rapid weight loss, confusion, raised sodium, visual field loss and recent pituitary surgery." },
    { answer: "Check glucose first; if normal, find the type of water loss with sodium and osmolalities, then treat the cause." },
    { answer: "Ketones send a young person to hospital the same day; a raised calcium or lithium level points to AVP resistance; a pituitary lesion needs imaging." },
  ],
  twist: {
    change: "The same young woman has a normal glucose, but has taken lithium for bipolar disorder for 8 years. Sodium is at the upper end of normal and her urine is very dilute.",
    consequence: "Lithium-induced AVP resistance (nephrogenic diabetes insipidus) becomes the leading cause. Check lithium level, calcium and renal function, and discuss with her psychiatric team; desmopressin will not help.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a lack of AVP produces both polyuria and thirst.",
      prompt: "What does AVP normally do in the collecting duct?",
      keyPoints: ["AVP inserts aquaporin-2 channels", "Without AVP the collecting duct is impermeable to water", "Large volumes of dilute urine", "Plasma osmolality rises", "Osmoreceptors trigger thirst"],
      model: "AVP acts on V2 receptors in the collecting duct to insert aquaporin-2 channels, allowing water reabsorption. Without it the duct stays impermeable, so large volumes of dilute urine are lost, plasma osmolality rises and hypothalamic osmoreceptors drive intense thirst.",
      rule: "No AVP, no water channels, dilute urine, thirst.",
    },
    q2: {
      kind: "recognition",
      stem: "A 16-year-old boy has 2 weeks of thirst and polyuria, then 1 day of vomiting and abdominal pain. He is breathing deeply. Capillary glucose is 28 mmol/L.",
      prompt: "What is the most dangerous likely diagnosis and the next test?",
      keyPoints: ["New type 1 diabetes", "Vomiting and deep breathing suggest acidosis", "Diabetic ketoacidosis", "Check ketones and venous blood gas", "Emergency hospital treatment"],
      model: "Diabetic ketoacidosis from new type 1 diabetes. Check blood ketones and a venous blood gas now; he needs emergency treatment with fluids, fixed-rate insulin and potassium.",
      answerLabel: "Diabetic ketoacidosis",
      rule: "Thirst, vomiting, deep breathing: check ketones.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 35-year-old woman with schizophrenia drinks several litres of water a day. Glucose and calcium are normal. Sodium is at the low end of normal and urine is dilute. During a water deprivation test her urine concentrates.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Primary polydipsia", why: "Correct. Low-normal sodium and urine that concentrates with deprivation." },
        { text: "AVP deficiency", why: "Urine would stay dilute until desmopressin is given.", errorType: "reading" },
        { text: "AVP resistance", why: "Urine would not concentrate with deprivation or desmopressin.", errorType: "reading" },
        { text: "Diabetes mellitus", why: "Glucose is normal.", errorType: "reading" },
        { text: "SIADH", why: "Causes concentrated urine and hyponatraemia, not polyuria.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "In primary polydipsia AVP release and kidney response are intact, so withholding water allows the urine to concentrate.",
      rule: "Concentrates when deprived: primary polydipsia.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old man has had thirst and polyuria for 2 months. He is otherwise well.",
      lead: "What is the first investigation?",
      options: [
        { text: "Capillary or plasma glucose", why: "Correct. Diabetes mellitus is the commonest cause and is found quickly." },
        { text: "Water deprivation test", why: "Only after diabetes, calcium and potassium causes are excluded.", errorType: "sequencing" },
        { text: "MRI pituitary", why: "Only once AVP deficiency is confirmed.", errorType: "sequencing" },
        { text: "Copeptin", why: "A specialist test after the common causes are excluded.", errorType: "sequencing" },
        { text: "Renal ultrasound", why: "Does not address the commonest cause.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Start with glucose, then electrolytes and calcium, before specialist testing for diabetes insipidus.",
      rule: "Thirsty: check the sugar.",
    },
    q5: {
      kind: "management",
      stem: "A 40-year-old woman had transsphenoidal pituitary surgery 2 days ago. She is passing large volumes of dilute urine and her sodium is rising.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Desmopressin with close fluid balance and sodium monitoring", why: "Correct. Post-operative AVP deficiency responds to desmopressin." },
        { text: "Fluid restriction", why: "Would worsen hypernatraemia.", errorType: "mechanism" },
        { text: "Bendroflumethiazide alone", why: "Used in AVP resistance, not first-line here.", errorType: "discrimination" },
        { text: "Stop all IV fluids and recheck tomorrow", why: "Risks dangerous hypernatraemia.", errorType: "threshold" },
        { text: "Insulin infusion", why: "Glucose is not the problem.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Surgery around the posterior pituitary often causes transient AVP deficiency; desmopressin replaces the missing hormone, and sodium must be watched for overcorrection.",
      rule: "After pituitary surgery with dilute polyuria: desmopressin.",
      safetyCritical: true,
    },
  },
  levels: {
    "Raised plasma osmolality or low volume triggers thirst and AVP release": { beginner: "Concentrated blood makes you thirsty" },
    "Glucose in the urine pulls water with it (diabetes mellitus)": { beginner: "Sugar in the urine takes water" },
    "Too little AVP made (AVP deficiency, cranial diabetes insipidus)": { beginner: "Too little water-saving hormone" },
    "Kidney ignores AVP (AVP resistance, nephrogenic diabetes insipidus)": { beginner: "Kidneys ignore the hormone" },
    "Drinking too much suppresses AVP (primary polydipsia)": { beginner: "Drinking too much by habit" },
    "Large volumes of dilute urine, nocturia and constant thirst": { beginner: "Lots of pale urine and thirst" },
    "Glucose, sodium, calcium, potassium and paired osmolalities": { beginner: "Blood and urine tests" },
    "DKA or hyperosmolar state": { beginner: "Dangerous high-sugar emergency" },
    "Severe dehydration and hypernatraemia (or hyponatraemia when overtreated)": { beginner: "Severe dehydration or salt imbalance" },
  },
  enquiry: {
    opening: "Thirst switches off within minutes of drinking, long before the water has been absorbed into the blood.",
    questions: [
      {
        question: "How does the brain know to stop thirst before the blood has changed?",
        status: "emerging",
        answer: {
          beginner: "Signals from the mouth, throat and stomach tell the brain that water is on its way, so thirst eases early.",
          student: "Oropharyngeal and gastrointestinal signals provide anticipatory feedback to thirst neurones in the hypothalamus and circumventricular organs, preventing overdrinking before osmolality corrects.",
          advanced: "Animal work has identified neurone populations that track swallowing and gut osmolality and rapidly silence thirst; how far these circuits map onto human disorders such as primary polydipsia is not yet known.",
        },
        discriminate: "Do people with primary polydipsia have weaker anticipatory satiety signals than matched controls?",
        limits: "Most mechanistic data come from animals; human studies are small.",
        claims: ["EDP-PDX-010"],
      },
    ],
  },
  sources: [S.sfeCdi, S.jbdsDka, S.ukGuidance, S.textbook],
  claims: [
    { id: "EDP-PDX-010", text: "Osmotic and volume control of thirst and AVP; AVP action through aquaporin-2; osmotic diuresis in diabetes mellitus; AVP deficiency and AVP resistance and their causes; primary polydipsia; definition of polyuria in adults (about 3 litres a day); DKA and hyperosmolar state; dehydration, hypernatraemia and hyponatraemia; anticipatory satiety of thirst. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EDP-PDX-001", text: "Diagnosis: capillary glucose above 11 mmol/L, ketones above 3 mmol/L (or urine ketones ++), venous pH below 7.3 and/or bicarbonate below 15 mmol/L; 0.9% sodium chloride (500 mL over 10 to 15 minutes if SBP below 90, else 1 L over 60 minutes, then 1 L over 2 h, 2 h, 4 h, 4 h, 6 h); FRIII 0.1 units/kg/hour; continue long-acting insulin; potassium by level (over 5.5 nil, 3.5 to 5.5 40 mmol/L, below 3.5 senior review); 10% glucose 125 mL/hour below 14 mmol/L with optional reduction to 0.05 units/kg/hour; targets ketones falling 0.5 mmol/L/hour, bicarbonate rising and glucose falling 3 mmol/L/hour; precipitant investigations; LMWH thromboprophylaxis; resolution ketones below 0.6 mmol/L and pH above 7.3; stop FRIII 30 minutes after subcutaneous insulin; specialist team review; paediatric (BSPED) protocol for those under paediatric care. NICE NG17 agrees: isotonic saline, IV insulin infusion, glucose-containing fluids at 10 to 15 mmol/L, early potassium, no routine bicarbonate or phosphate.", source: "jbds-dka-2023", locator: "JBDS 02 single page treatment pathway (March 2023, updated), boxes 1 to 6; NICE NG17 recommendations 1.10.2 to 1.10.12", review: "unreviewed" },
    { id: "EDP-PDX-002", text: "Society for Endocrinology (adult inpatients with known cranial diabetes insipidus, now AVP deficiency): identify every patient on admission, alert the endocrine team, and keep desmopressin available on every ward 24 hours a day; omission causes life-threatening dehydration. If alert and able to drink, give easy access to water and the prescribed desmopressin. If unable to manage fluids or nil by mouth, give standard maintenance fluid with the prescribed desmopressin, monitor input and output, and check sodium at least every 12 hours (every 24 hours on IV fluids if drinking); move to oral or nasogastric water as soon as safe. Hypernatraemia (mild 146 to 149, moderate 150 to 159, severe over 160 mmol/L) is a medical emergency for level 2 to 3 care: restore circulating volume with 0.9% sodium chloride first, check sodium every 4 hours during resuscitation, give IV or IM desmopressin 1 to 2 micrograms for excessive dilute urine, and correct sodium by no more than 10 mmol/L in 24 hours (0.5 mmol/L/h if few symptoms; up to 5 mmol/L in the first hour for symptomatic acute hypernatraemia). Discuss all admitted patients with the endocrine team.", source: "sfe-inpatient-cdi-2018", locator: "Organisational guidance and inpatient pathways (whole document)", review: "unreviewed" },
    { id: "EDP-PDX-020", text: "Capillary glucose and ketones first; U&E, calcium, HbA1c, urine dipstick; intake and output chart with paired osmolalities; water deprivation with desmopressin or copeptin testing; lithium level; MRI pituitary and pituitary function; same-day assessment for suspected type 1 diabetes; DKA treated with IV fluids, fixed-rate insulin and potassium; desmopressin continuity in hospital; correcting calcium and potassium; desmopressin for AVP deficiency; thiazide and low solute intake for AVP resistance; graded reduction of intake for primary polydipsia; escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
