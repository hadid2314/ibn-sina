import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Arginine vasopressin deficiency and resistance (formerly cranial and nephrogenic diabetes insipidus).
 * Teaching draft, not clinically reviewed. Investigation and management are written from general UK teaching
 * and have not been checked against guidance.
 */
export const arginineVasopressinDeficiencyResistanceDiabetesInsipidus: TopicPage = {
  slug: "arginine-vasopressin-deficiency-resistance-diabetes-insipidus",
  vignette: {
    text:
      "A 34-year-old man had surgery for a craniopharyngioma three weeks ago. Since then he has been passing large volumes of pale urine day and night, waking five or six times, and keeps a two-litre bottle of iced water by the bed. A 24-hour collection measures 7 litres. Capillary glucose is 5.2 mmol/L, calcium and potassium are normal, and serum sodium is 146 mmol/L.",
    question: "Why can he not concentrate his urine, and what keeps his sodium from climbing much higher?",
    reveal:
      "Arginine vasopressin deficiency. Damage to the hypothalamus or pituitary stalk has stopped vasopressin release, so the collecting ducts stay impermeable to water and dilute urine pours out. His thirst is intact and he drinks enough to keep up, which is why his sodium is only at the top of the range. After excluding glucose, calcium and potassium causes, the diagnosis is confirmed by showing dilute urine despite concentrated plasma that concentrates after desmopressin. Treatment is desmopressin, with care to avoid hyponatraemia.",
  },
  summary: {
    beginner:
      "A hormone called vasopressin tells the kidneys to save water. If the brain stops making it, or the kidneys stop listening to it, the person passes huge amounts of watery urine and is constantly thirsty. It has nothing to do with sugar diabetes. If the hormone is missing it can be replaced; if the kidneys do not respond, the cause is treated.",
    student:
      "Arginine vasopressin (AVP, antidiuretic hormone) deficiency (AVP-D, formerly cranial diabetes insipidus) is failure of hypothalamic-posterior pituitary AVP release: idiopathic, pituitary surgery, head injury, tumours such as craniopharyngioma, and infiltrative disease. AVP resistance (AVP-R, formerly nephrogenic diabetes insipidus) is failure of the collecting duct to respond: lithium, hypercalcaemia, hypokalaemia and inherited receptor or aquaporin defects. Both cause polyuria (more than 3 L a day), nocturia and polydipsia with inappropriately dilute urine and a high-normal or raised sodium. Exclude diabetes mellitus, hypercalcaemia and hypokalaemia; confirm with paired osmolalities and a supervised water deprivation test with desmopressin. Treat AVP-D with desmopressin; treat AVP-R by removing the cause, with a low-salt diet, thiazide and sometimes a non-steroidal anti-inflammatory drug.",
    advanced:
      "The main differential is primary polydipsia, in which chronic over-drinking suppresses AVP and washes out the medullary gradient, so water deprivation results can be indeterminate. Copeptin, the stable C-terminal fragment of the AVP precursor, measured after osmotic stimulation, separates the three more reliably where available. Hypernatraemia develops only when thirst is impaired or water is inaccessible. Cortisol deficiency can mask AVP-D, which appears when glucocorticoid is replaced. The renaming avoids dangerous confusion with diabetes mellitus, after patients in hospital were denied desmopressin.",
  },
  normal: {
    beginner:
      "When the blood becomes slightly too concentrated, the brain releases vasopressin and makes you thirsty. Vasopressin opens water channels in the kidney so water returns to the blood and the urine becomes dark and small in volume.",
    student:
      "Hypothalamic osmoreceptors sense plasma osmolality. AVP made in the supraoptic and paraventricular nuclei travels down the stalk and is released from the posterior pituitary. It binds V2 receptors on collecting duct principal cells, inserting aquaporin-2 channels so water moves into the hypertonic medulla.",
    advanced: "Urine can be concentrated to about four times plasma osmolality, but only if the medullary gradient is intact. Large falls in blood volume or pressure also stimulate AVP, independent of osmolality.",
  },
  keyPoints: [
    "Polyuria and polydipsia with normal glucose: check calcium and potassium, then think vasopressin.",
    "Dilute urine with concentrated plasma is the hallmark.",
    "Water deprivation, then desmopressin: urine concentrates in AVP deficiency, not in AVP resistance.",
    "Lithium is the commonest drug cause of AVP resistance.",
    "Desmopressin must never be omitted in hospital in AVP deficiency; its main risk is hyponatraemia.",
    "Anyone who cannot drink freely (unconscious, confused, nil by mouth) is at risk of severe hypernatraemia.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Hypothalamic-pituitary damage, or a kidney that cannot respond",
      why: {
        beginner: "Either the brain stops releasing vasopressin, for example after pituitary surgery, or the kidney ignores it, most often because of lithium.",
        student: "AVP-D: idiopathic or autoimmune, surgery, trauma, craniopharyngioma, germinoma, metastases, sarcoidosis, histiocytosis. AVP-R: lithium, hypercalcaemia, hypokalaemia, inherited V2 receptor (X-linked) or aquaporin-2 defects.",
      },
      claims: ["EN-AVP-010"],
    },
    {
      id: "noaction",
      kind: "process",
      label: "No vasopressin action on the collecting duct",
      from: [{ id: "cause", verb: "results in", type: "causes" }],
      why: {
        beginner: "The water channels in the kidney's final tubes stay shut.",
        student: "Without V2 signalling aquaporin-2 is not inserted into the luminal membrane and the collecting duct remains impermeable to water.",
      },
      claims: ["EN-AVP-010"],
    },
    {
      id: "polyuria",
      kind: "symptom",
      label: "Polyuria and nocturia",
      from: [{ id: "noaction", verb: "lets dilute urine escape, causing", type: "causes" }],
      why: "Large volumes of pale urine are passed day and night; in children this may appear as bed-wetting, and in infants as irritability, fever and poor growth.",
      claims: ["EN-AVP-010"],
    },
    {
      id: "osm",
      kind: "lab",
      label: "Dilute urine with high-normal plasma osmolality and sodium",
      from: [{ id: "polyuria", verb: "loses free water, shown as", type: "reveals" }],
      predict: "The kidney is losing water without salt. What happens to the plasma sodium, and what should healthy urine look like in response?",
      why: {
        beginner: "The blood becomes slightly concentrated while the urine stays watery, the opposite of what a healthy kidney would do.",
        student: "Urine osmolality is inappropriately low for the plasma osmolality. In primary polydipsia, by contrast, plasma sodium tends to be low-normal.",
      },
      claims: ["EN-AVP-010"],
    },
    {
      id: "thirst",
      kind: "compensation",
      label: "Thirst and polydipsia",
      from: [{ id: "osm", verb: "stimulates osmoreceptors, driving", type: "compensates" }],
      why: {
        beginner: "Thirst makes the person drink enough to replace the loss, often preferring cold water.",
        student: "An intact thirst mechanism keeps plasma osmolality near normal at the cost of constant drinking.",
      },
      claims: ["EN-AVP-010"],
    },
    {
      id: "nowater",
      kind: "process",
      label: "Water intake cannot keep up",
      from: [{ id: "thirst", verb: "fails when drinking is prevented or thirst is absent, so", type: "worsens" }],
      why: "Anaesthesia, reduced consciousness, confusion, nil-by-mouth orders, omitted desmopressin, or hypothalamic damage that also abolishes thirst.",
      claims: ["EN-AVP-010"],
    },
    {
      id: "hyperna",
      kind: "complication",
      label: "Hypernatraemic dehydration",
      from: [{ id: "nowater", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The blood becomes dangerously concentrated, causing confusion, fits and coma.",
        student: "Water moves out of brain cells: irritability, confusion, seizures and coma. Correction must be gradual because the brain has adapted.",
      },
      claims: ["EN-AVP-010"],
    },
    {
      id: "response",
      kind: "lab",
      label: "Response to desmopressin separates deficiency from resistance",
      from: [{ id: "noaction", verb: "is characterised by", type: "reveals" }],
      why: "If the hormone is missing, giving a synthetic version concentrates the urine. If the kidney cannot respond, it does not.",
      claims: ["EN-AVP-010"],
    },
    {
      id: "hypona",
      kind: "complication",
      label: "Hyponatraemia from desmopressin with continued drinking",
      from: [{ id: "response", verb: "when treated carries the risk of", type: "risk" }],
      why: "Desmopressin fixes water retention at a constant level; fluid taken beyond need cannot be excreted and dilutes the plasma.",
      claims: ["EN-AVP-010"],
    },
  ],
  mindMap: [
    { label: "AVP deficiency", items: ["Idiopathic", "Pituitary surgery", "Head injury", "Craniopharyngioma", "Sarcoidosis", "Histiocytosis", "Metastases"] },
    { label: "AVP resistance", items: ["Lithium", "Hypercalcaemia", "Hypokalaemia", "Inherited V2 receptor defect", "Aquaporin-2 defect"] },
    { label: "Other causes of polyuria", items: ["Diabetes mellitus", "Primary polydipsia", "Diuretics", "Chronic kidney disease"] },
    { label: "Tests", items: ["Glucose", "Calcium and potassium", "Paired osmolalities", "Water deprivation test", "Copeptin", "Pituitary MRI"] },
    { label: "Treatment", items: ["Free access to water", "Desmopressin", "Treat the cause", "Low-salt diet", "Thiazide"] },
  ],
  presentation: {
    symptoms: [
      { text: "Passing large volumes of pale urine, day and night", node: "polyuria", presents: ["urinary-symptoms"], claims: ["EN-AVP-010"] },
      { text: "Intense thirst, often for cold water", node: "thirst", presents: ["polydipsia-thirst"] },
      { text: "New bed-wetting in a previously dry child", node: "polyuria", presents: ["nocturnal-enuresis"] },
      { text: "Headache or visual disturbance from an underlying pituitary or hypothalamic lesion", node: "cause", presents: ["headache"] },
      { text: "Confusion or drowsiness when unable to drink", node: "hyperna", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Often normal examination if drinking freely", node: "thirst" },
      { text: "Dry mucous membranes, tachycardia and postural hypotension when intake fails", node: "hyperna", presents: ["dehydration"] },
      { text: "Visual field defect or signs of other pituitary hormone loss", node: "cause" },
    ],
    labs: [
      { text: "Sodium high-normal or raised", node: "osm", presents: ["electrolyte-abnormalities"] },
      { text: "Low urine osmolality alongside high plasma osmolality", node: "osm" },
    ],
  },
  investigations: {
    initial: [
      { test: "Confirm polyuria with a measured 24-hour urine volume or fluid chart", shows: "Separates true polyuria from frequency of small volumes, as in bladder or prostate disease.", node: "polyuria", claims: ["EN-AVP-020"] },
      {
        test: "Glucose, calcium, potassium, urea and electrolytes; medication review",
        shows: {
          beginner: "Rules out sugar diabetes and salt problems that also make people pass a lot of urine.",
          student: "Excludes osmotic diuresis from hyperglycaemia and the reversible causes of AVP resistance. Ask about lithium and diuretics.",
        },
        node: "cause",
        claims: ["EN-AVP-020"],
      },
      { test: "Paired plasma and urine osmolality with serum sodium", shows: "Dilute urine with concentrated plasma strongly suggests a vasopressin disorder; both dilute suggests primary polydipsia.", node: "osm", claims: ["EN-AVP-020"] },
    ],
    confirmatory: [
      {
        test: "Supervised water deprivation test followed by desmopressin",
        shows: {
          beginner: "Fluids are withheld under close watch. Healthy kidneys make concentrated urine; here it stays dilute. A dose of synthetic hormone then shows whether the kidney can respond.",
          student: "Urine fails to concentrate during deprivation. After desmopressin it concentrates in AVP-D and does not in AVP-R. In primary polydipsia urine concentrates, at least partly, with deprivation alone. Weight, sodium and osmolality are monitored and the test is stopped if weight loss or sodium rise is excessive.",
        },
        node: "response",
        claims: ["EN-AVP-020"],
      },
    ],
    definitive: [
      { test: "Pituitary MRI and anterior pituitary hormone profile in AVP deficiency", shows: "A structural or infiltrative cause and any associated hormone deficiencies.", node: "cause", claims: ["EN-AVP-020"] },
      { test: "Stimulated copeptin, where available", shows: "A low value after osmotic stimulation supports AVP deficiency; a high baseline value supports AVP resistance.", node: "response", claims: ["EN-AVP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Ensure free access to water; if unable to drink, give fluid by another route with strict fluid balance and frequent sodium checks", claims: ["EN-AVP-001"] },
      { action: "In known AVP deficiency treat desmopressin as a critical medicine that must not be delayed or omitted; make sure the whole team knows this is not diabetes mellitus", claims: ["EN-AVP-001"] },
      { action: "Hypernatraemia: replace the water deficit gradually with close monitoring and senior advice", claims: ["EN-AVP-001", "EN-AVP-020"] },
    ],
    firstLine: [
      { action: "AVP deficiency: desmopressin (oral, sublingual or intranasal) at the lowest dose that controls symptoms", detail: "Advise drinking to thirst only. Check sodium after starting and after dose changes.", claims: ["EN-AVP-020"] },
      { action: "AVP resistance: remove the cause where possible (review lithium with psychiatry, correct calcium and potassium)", claims: ["EN-AVP-020"] },
    ],
    definitive: [
      { action: "Persistent AVP resistance: low-salt diet with a thiazide diuretic, sometimes with a non-steroidal anti-inflammatory drug, under specialist supervision", detail: "Mild volume depletion increases proximal reabsorption, so less water reaches the collecting duct.", claims: ["EN-AVP-020"] },
      { action: "Treat the underlying pituitary or hypothalamic disease and replace other deficient hormones", claims: ["EN-AVP-020"] },
    ],
    escalation: [
      { action: "Endocrine referral for all confirmed cases; medical alert identification and an inpatient alert for desmopressin dependence", claims: ["EN-AVP-001", "EN-AVP-020"] },
      { action: "Absent thirst with AVP deficiency: fixed daily fluid intake, daily weights and regular sodium monitoring under specialist care", claims: ["EN-AVP-001", "EN-AVP-020"] },
    ],
  },
  reasoning: [
    { answer: "A rise in plasma osmolality releases vasopressin, which inserts water channels in the collecting duct so the urine concentrates; thirst is the second defence." },
    { answer: "Either vasopressin is not released (deficiency) or the collecting duct does not respond to it (resistance)." },
    { answer: "Free water is lost in dilute urine, plasma osmolality rises and thirst compensates; when drinking fails, hypernatraemia follows." },
    { answer: "Polyuria of several litres a day, nocturia and constant thirst, with a normal glucose." },
    { answer: "Diabetes mellitus, primary polydipsia, hypercalcaemia, hypokalaemia, diuretics, chronic kidney disease, and urinary frequency without polyuria." },
    { answer: "Reduced consciousness, inability to drink, a rising sodium, or a missed desmopressin dose in hospital are emergencies; new AVP deficiency needs a search for a pituitary or hypothalamic lesion." },
    { answer: "Give back the hormone if it is missing; if the kidney cannot respond, remove the cause and reduce the water delivered to the collecting duct. Always protect access to water." },
    { answer: "The desmopressin response decides between the two types; a low-normal sodium with a psychiatric history suggests primary polydipsia, where desmopressin is dangerous." },
  ],
  twist: {
    change: "The polyuric patient is instead a 52-year-old woman who has taken lithium for bipolar disorder for 15 years, and after water deprivation her urine does not concentrate even after desmopressin.",
    consequence: "This is AVP resistance from lithium. Desmopressin will not help. Lithium levels, kidney function and calcium should be checked and the lithium reviewed jointly with psychiatry, not stopped abruptly; a low-salt diet with a thiazide may reduce urine volume, but thiazides raise lithium levels and need close monitoring.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how the water deprivation test with desmopressin distinguishes AVP deficiency, AVP resistance and primary polydipsia.",
      prompt: "What should each kidney do when water is withheld, and then when the hormone is supplied?",
      keyPoints: ["Deprivation raises plasma osmolality, the normal stimulus for AVP", "Primary polydipsia: urine concentrates with deprivation", "AVP deficiency: stays dilute, then concentrates after desmopressin", "AVP resistance: stays dilute before and after desmopressin"],
      model: "Withholding water raises plasma osmolality and should release vasopressin. In primary polydipsia the axis is intact, so urine concentrates. In AVP deficiency no hormone is released, so urine stays dilute until desmopressin is given, when it concentrates. In AVP resistance the kidney cannot respond, so urine stays dilute throughout.",
      rule: "Withhold water, then give the hormone: who concentrates, and when?",
    },
    q2: {
      kind: "recognition",
      stem: "Two days after a severe head injury a patient on the neurosurgical ward passes 400 mL of urine an hour. Sodium has risen from 139 to 151 mmol/L and the urine is very dilute.",
      prompt: "What has happened and what is the treatment?",
      keyPoints: ["Trauma to the hypothalamus or pituitary stalk", "AVP deficiency", "Cannot drink to thirst", "Desmopressin and careful fluid replacement", "Frequent sodium monitoring"],
      model: "Acute AVP deficiency from hypothalamic or stalk injury. The patient cannot drink to compensate, so sodium is rising. Give desmopressin, replace the water deficit carefully and monitor fluid balance and sodium closely.",
      answerLabel: "AVP deficiency after head injury",
      rule: "Polyuria with rising sodium after brain injury or pituitary surgery: AVP deficiency.",
    },
    q3: {
      kind: "investigation",
      stem: "A 27-year-old woman passes about 5 litres of urine a day and drinks constantly. Examination is normal.",
      lead: "Which is the most appropriate first investigation?",
      options: [
        { text: "Blood glucose, calcium, potassium and paired osmolalities", why: "Correct. Common and reversible causes are excluded before dynamic testing." },
        { text: "Water deprivation test", why: "Done after simple causes are excluded, and only under supervision.", errorType: "sequencing" },
        { text: "Pituitary MRI", why: "Imaging follows a biochemical diagnosis of AVP deficiency.", errorType: "sequencing" },
        { text: "Trial of desmopressin", why: "Dangerous if she has primary polydipsia: severe hyponatraemia can follow.", errorType: "application" },
        { text: "Renal ultrasound", why: "Does not explain a water diuresis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Diabetes mellitus, hypercalcaemia and hypokalaemia are far commoner causes of polyuria than vasopressin disorders and are found on simple bloods.",
      rule: "Polyuria: glucose, calcium, potassium first.",
    },
    q4: {
      kind: "management",
      stem: "A man with long-standing AVP deficiency on desmopressin is admitted with a fractured hip. He is confused and nil by mouth. The drug chart has desmopressin marked as omitted because he is fasting.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Give desmopressin by a suitable route now and monitor fluid balance and sodium", why: "Correct. Omission causes rapid, life-threatening hypernatraemia in someone who cannot drink." },
        { text: "Withhold desmopressin until he is eating and drinking", why: "He cannot compensate by drinking, so sodium will rise quickly.", errorType: "application" },
        { text: "Start a variable-rate insulin infusion", why: "Confuses this condition with diabetes mellitus.", errorType: "discrimination" },
        { text: "Restrict fluids to prevent hyponatraemia", why: "Fluid restriction without desmopressin accelerates hypernatraemia.", errorType: "mechanism" },
        { text: "Replace desmopressin with a thiazide diuretic", why: "Thiazides have a role in AVP resistance, not as a substitute for the missing hormone.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Desmopressin is a critical medicine in AVP deficiency. Nil by mouth applies to food and drink, not to this treatment, which can be given by another route.",
      rule: "Never omit desmopressin in AVP deficiency.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 41-year-old man with schizophrenia drinks 8 litres a day. Sodium is 131 mmol/L, plasma osmolality is low and urine osmolality is low. With supervised water deprivation his urine concentrates.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Primary polydipsia", why: "Correct. Low sodium and plasma osmolality with urine that concentrates on deprivation indicate excess intake." },
        { text: "AVP deficiency", why: "Sodium would be high-normal and urine would stay dilute until desmopressin.", errorType: "discrimination" },
        { text: "AVP resistance", why: "Urine would not concentrate with deprivation or desmopressin.", errorType: "discrimination" },
        { text: "Syndrome of inappropriate antidiuresis", why: "Urine would be inappropriately concentrated, without polyuria.", errorType: "mechanism" },
        { text: "Diabetes mellitus", why: "Glucose would be raised and plasma osmolality would not be low.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The direction of the sodium is the clue: water loss pushes it up, water excess pushes it down.",
      rule: "Polyuria with low sodium: too much water in, not too much out.",
    },
  },
  levels: {
    "Hypothalamic-pituitary damage, or a kidney that cannot respond": { beginner: "No vasopressin, or a kidney that ignores it" },
    "No vasopressin action on the collecting duct": { beginner: "Kidney water channels stay shut" },
    "Polyuria and nocturia": { beginner: "Lots of pale urine, day and night" },
    "Dilute urine with high-normal plasma osmolality and sodium": { beginner: "Watery urine, slightly concentrated blood" },
    "Thirst and polydipsia": { beginner: "Constant thirst and drinking" },
    "Water intake cannot keep up": { beginner: "Unable to drink enough" },
    "Hypernatraemic dehydration": { beginner: "Dangerously concentrated blood" },
    "Response to desmopressin separates deficiency from resistance": { beginner: "A dose of the hormone shows which type it is" },
    "Hyponatraemia from desmopressin with continued drinking": { beginner: "Too much water held back on treatment" },
  },
  enquiry: {
    opening: "The standard test for this condition asks a thirsty person to stop drinking for hours, and it still often fails to give a clear answer.",
    questions: [
      {
        question: "Why does the water deprivation test so often give an unclear result?",
        status: "established",
        answer: {
          beginner: "Years of passing huge volumes of urine wash out the salty inner part of the kidney that is needed to concentrate urine. So even people whose hormone system works may not concentrate their urine fully during the test.",
          student: "Chronic polyuria of any cause washes out the medullary concentration gradient and down-regulates aquaporin-2, so primary polydipsia and partial AVP deficiency both give intermediate urine osmolalities with partial responses to desmopressin.",
          advanced: "Direct AVP assay is technically unreliable. Copeptin, co-secreted with AVP and stable in plasma, measured after hypertonic saline or arginine stimulation, has shown better diagnostic accuracy than indirect water deprivation in prospective comparisons and is entering practice, though hypertonic saline needs close sodium monitoring.",
        },
        discriminate: "A stimulated copeptin level: low in AVP deficiency, appropriately raised in primary polydipsia.",
        limits: "Copeptin assays and stimulation protocols are not available in every hospital, and cut-offs depend on the protocol used.",
        claims: ["EN-AVP-010", "EN-AVP-020"],
      },
    ],
  },
  sources: [S.sfeCdi, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-AVP-010", text: "Osmoregulation, vasopressin synthesis and release, V2 receptor and aquaporin-2 action; causes of vasopressin deficiency and resistance; mechanism of polyuria, compensatory thirst and hypernatraemia; primary polydipsia and medullary washout; desmopressin response and risk of hyponatraemia; rationale for the change of name; copeptin as a surrogate marker. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-AVP-001", text: "Society for Endocrinology (adult inpatients with known cranial diabetes insipidus, now AVP deficiency): identify every patient on admission, alert the endocrine team, and keep desmopressin available on every ward 24 hours a day; omission causes life-threatening dehydration. If alert and able to drink, give easy access to water and the prescribed desmopressin. If unable to manage fluids or nil by mouth, give standard maintenance fluid with the prescribed desmopressin, monitor input and output, and check sodium at least every 12 hours (every 24 hours on IV fluids if drinking); move to oral or nasogastric water as soon as safe. Hypernatraemia (mild 146 to 149, moderate 150 to 159, severe over 160 mmol/L) is a medical emergency for level 2 to 3 care: restore circulating volume with 0.9% sodium chloride first, check sodium every 4 hours during resuscitation, give IV or IM desmopressin 1 to 2 micrograms for excessive dilute urine, and correct sodium by no more than 10 mmol/L in 24 hours (0.5 mmol/L/h if few symptoms; up to 5 mmol/L in the first hour for symptomatic acute hypernatraemia). Discuss all admitted patients with the endocrine team.", source: "sfe-inpatient-cdi-2018", locator: "Organisational guidance and inpatient pathways (whole document)", review: "unreviewed" },
    { id: "EN-AVP-020", text: "Confirming polyuria; excluding hyperglycaemia, hypercalcaemia, hypokalaemia and drug causes; paired osmolalities; supervised water deprivation test with desmopressin; copeptin; pituitary MRI and hormone profile; desmopressin for deficiency as a critical medicine with sodium monitoring; treating the cause, low-salt diet, thiazide and NSAID for resistance; gradual correction of hypernatraemia; specialist referral and inpatient alerts. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
