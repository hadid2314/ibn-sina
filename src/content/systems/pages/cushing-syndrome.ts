import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cushing syndrome. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const cushingSyndrome: TopicPage = {
  slug: "cushing-syndrome",
  vignette: {
    text:
      "A 38-year-old teacher has gained 12 kg in a year, almost all around her abdomen and face, while her arms and legs have become thinner. She struggles to rise from a low chair and bruises at the slightest knock. Her periods have stopped. On examination she has a round, flushed face, wide purple stretch marks on her abdomen and a blood pressure of 164/102 mmHg. HbA1c is 56 mmol/mol. She takes no regular medicines, creams or inhalers.",
    question: "Which hormone, in excess, builds fat on the trunk while breaking down skin, muscle and bone?",
    reveal:
      "Cortisol. Excess glucocorticoid breaks down protein in skin, muscle and bone, redistributes fat to the face and trunk, opposes insulin and raises blood pressure. Having excluded steroid medicines, the first step is to prove cortisol excess with an overnight dexamethasone suppression test, 24-hour urinary free cortisol or late-night salivary cortisol. Only then is ACTH measured to find whether the source is the pituitary, an ectopic tumour or the adrenal gland.",
  },
  summary: {
    beginner:
      "Cushing syndrome is what happens when the body is exposed to too much cortisol, or to steroid medicines that act like it, for a long time. Fat gathers on the face and tummy, while skin thins, muscles weaken and bones become fragile. Blood pressure and blood sugar rise. The commonest cause is steroid treatment; otherwise a small tumour is usually responsible and is removed.",
    student:
      "Cushing syndrome is the clinical state of chronic glucocorticoid excess. The commonest cause is exogenous glucocorticoid. Endogenous causes are adrenocorticotrophic hormone (ACTH) dependent, namely a pituitary corticotroph adenoma (Cushing disease, the majority) or ectopic ACTH from tumours such as small cell lung cancer and carcinoids, or ACTH independent, namely adrenal adenoma, carcinoma or hyperplasia. Discriminating features: easy bruising, thin skin, wide purple striae, proximal myopathy and facial plethora, with central obesity, hypertension, diabetes, osteoporosis, mood change and infection. Confirm hypercortisolism with an overnight 1 mg dexamethasone suppression test, 24-hour urinary free cortisol or late-night salivary cortisol; then measure plasma ACTH and localise. Treat by surgical removal of the source; metyrapone or ketoconazole control cortisol meanwhile.",
    advanced:
      "Ectopic ACTH from an aggressive tumour may present without the classical habitus: rapid onset, weight loss, pigmentation, profound hypokalaemic alkalosis and hyperglycaemia, because very high cortisol saturates renal 11-beta-hydroxysteroid dehydrogenase type 2 and acts on the mineralocorticoid receptor. Pituitary corticotroph adenomas are often too small to see on MRI while incidental pituitary lesions are common, which is why inferior petrosal sinus sampling is used. Alcohol excess, severe depression and obesity can cause mild hypercortisolism (pseudo-Cushing). After curative surgery the suppressed axis leaves the patient cortisol deficient for months.",
  },
  normal: {
    beginner:
      "Cortisol is the body's main stress hormone. The pituitary gland sends a signal called ACTH to the adrenal glands to make it. Levels peak in the morning and are very low at midnight.",
    student:
      "Corticotrophin-releasing hormone drives ACTH, which drives adrenal cortisol; cortisol feeds back to suppress both. Cortisol promotes gluconeogenesis and protein catabolism, supports vascular tone and restrains inflammation. Secretion follows a circadian rhythm with a midnight nadir.",
    advanced: "The kidney inactivates cortisol to cortisone to protect the mineralocorticoid receptor. Most circulating cortisol is bound to cortisol-binding globulin, which oestrogen increases.",
  },
  keyPoints: [
    "Always ask about steroid medicines first: tablets, inhalers, creams, injections and nasal sprays.",
    "Bruising, thin skin, purple striae and proximal weakness discriminate best from simple obesity.",
    "Step 1: prove cortisol excess. Step 2: measure ACTH. Step 3: localise. Do not image first.",
    "Low ACTH: adrenal source. Normal or high ACTH: pituitary or ectopic.",
    "Rapid onset with hypokalaemia and pigmentation: think ectopic ACTH.",
    "After successful surgery, glucocorticoid replacement is needed until the axis recovers.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Steroid medicines, or a pituitary, ectopic or adrenal tumour",
      why: {
        beginner: "Either steroid treatment taken for another illness, or a tumour that makes cortisol or the signal that drives it.",
        student: "Exogenous glucocorticoid; pituitary corticotroph adenoma; ectopic ACTH (small cell lung cancer, bronchial and other neuroendocrine tumours); adrenal adenoma or carcinoma.",
      },
      claims: ["EN-CUSH-010"],
    },
    {
      id: "excess",
      kind: "process",
      label: "Sustained cortisol excess with loss of daily rhythm",
      from: [{ id: "source", verb: "produces", type: "causes" }],
      why: {
        beginner: "Cortisol stays high all day and night and no longer switches off when the body has enough.",
        student: "Autonomous secretion resists negative feedback, and the midnight nadir is lost. These two features are what the screening tests detect.",
      },
      claims: ["EN-CUSH-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Cortisol not suppressed by dexamethasone; raised urinary and late-night cortisol",
      from: [{ id: "excess", verb: "is shown by", type: "reveals" }],
      predict: "A small dose of dexamethasone at night should switch off a healthy pituitary. What will the morning cortisol be if a tumour is in control?",
      why: "Dexamethasone normally suppresses ACTH and so the next morning's cortisol. Failure to suppress, raised 24-hour urinary free cortisol or a raised late-night salivary cortisol confirms hypercortisolism.",
      claims: ["EN-CUSH-010"],
    },
    {
      id: "catabolic",
      kind: "sign",
      label: "Thin skin, bruising, purple striae, proximal myopathy",
      from: [{ id: "excess", verb: "breaks down protein, causing", type: "causes" }],
      why: {
        beginner: "Cortisol breaks down the protein in skin and muscle, so skin tears and bruises and the thigh and shoulder muscles waste.",
        student: "Collagen loss thins the dermis so vessels show through as wide violaceous striae and bruise easily; type 2 muscle fibre atrophy weakens the proximal limbs.",
      },
      claims: ["EN-CUSH-010"],
    },
    {
      id: "fat",
      kind: "sign",
      label: "Central obesity, round face, dorsal fat pad",
      from: [{ id: "excess", verb: "redistributes fat, causing", type: "causes" }],
      why: "Fat is deposited on the trunk, face and upper back while limb fat and muscle are lost, giving thin limbs with a large abdomen. Facial plethora and, in women, hirsutism and acne may accompany it.",
      claims: ["EN-CUSH-010"],
    },
    {
      id: "metabolic",
      kind: "complication",
      label: "Diabetes and hypertension",
      from: [{ id: "excess", verb: "opposes insulin and raises vascular tone, causing", type: "causes" }],
      why: {
        beginner: "Cortisol pushes sugar into the blood and tightens blood vessels.",
        student: "Increased gluconeogenesis and insulin resistance; hypertension from mineralocorticoid receptor activation and enhanced pressor responses. Cardiovascular disease and venous thromboembolism are major causes of death.",
      },
      claims: ["EN-CUSH-010"],
    },
    {
      id: "bone",
      kind: "complication",
      label: "Osteoporosis and fragility fracture",
      from: [{ id: "excess", verb: "suppresses bone formation, causing", type: "risk" }],
      why: "Osteoblast inhibition, reduced calcium absorption and increased renal loss cause vertebral and rib fractures.",
      claims: ["EN-CUSH-010"],
    },
    {
      id: "mind",
      kind: "symptom",
      label: "Low mood, poor sleep, menstrual disturbance and infections",
      from: [{ id: "excess", verb: "acts on brain, gonadal axis and immunity, causing", type: "causes" }],
      why: "Depression, irritability and insomnia are common; gonadotrophins are suppressed; immune suppression allows infection and delays wound healing.",
      claims: ["EN-CUSH-010"],
    },
    {
      id: "ectopic",
      kind: "lab",
      label: "Hypokalaemia and pigmentation when ACTH is very high",
      from: [{ id: "source", verb: "if ectopic and aggressive gives", type: "reveals" }],
      why: "Very high cortisol overwhelms its renal inactivation and acts as a mineralocorticoid, causing hypokalaemic alkalosis; very high ACTH pigments the skin.",
      claims: ["EN-CUSH-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Glucocorticoid medicines", "Pituitary adenoma (Cushing disease)", "Ectopic ACTH", "Adrenal adenoma", "Adrenal carcinoma"] },
    { label: "Discriminating signs", items: ["Easy bruising", "Thin skin", "Purple striae", "Proximal myopathy", "Facial plethora"] },
    { label: "Complications", items: ["Hypertension", "Diabetes", "Osteoporosis", "Infection", "Venous thromboembolism", "Depression"] },
    { label: "Tests", items: ["Overnight dexamethasone suppression", "Urinary free cortisol", "Late-night salivary cortisol", "Plasma ACTH", "Pituitary MRI", "Adrenal CT", "Petrosal sinus sampling"] },
    { label: "Mimics", items: ["Obesity", "Alcohol excess", "Depression", "Polycystic ovary syndrome"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weight gain around the trunk and face", node: "fat", presents: ["weight-gain"], claims: ["EN-CUSH-010"] },
      { text: "Difficulty climbing stairs or rising from a chair", node: "catabolic", presents: ["limb-weakness"] },
      { text: "Easy bruising", node: "catabolic", presents: ["bruising"] },
      { text: "Low mood, irritability, poor sleep", node: "mind", presents: ["altered-mood", "sleep-problems"] },
      { text: "Irregular or absent periods; reduced libido", node: "mind", presents: ["amenorrhoea"] },
      { text: "Excess facial or body hair in women", node: "fat", presents: ["excess-hair"] },
    ],
    signs: [
      { text: "Round, plethoric face; supraclavicular and dorsal fat pads; thin limbs", node: "fat" },
      { text: "Wide purple striae, thin skin, bruises", node: "catabolic" },
      { text: "Proximal muscle weakness", node: "catabolic" },
      { text: "Raised blood pressure", node: "metabolic", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Raised glucose or HbA1c", node: "metabolic" },
      { text: "Hypokalaemia, especially with ectopic ACTH", node: "ectopic", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      { test: "Full medication history including inhaled, topical, injected and nasal steroids", shows: "Exogenous glucocorticoid, the commonest cause; no dynamic testing is then needed.", node: "source", claims: ["EN-CUSH-001"] },
      {
        test: "Overnight 1 mg dexamethasone suppression test, 24-hour urinary free cortisol or late-night salivary cortisol",
        shows: {
          beginner: "Three ways of proving cortisol is too high: it does not switch off after a small steroid tablet, too much spills into the urine, or it is still high at bedtime.",
          student: "First-line tests of hypercortisolism. A random cortisol is not useful. Oral oestrogen and enzyme-inducing drugs cause false positive suppression tests.",
        },
        node: "tests",
        claims: ["EN-CUSH-001"],
      },
    ],
    confirmatory: [
      { test: "Repeat or second first-line test; 48-hour low-dose dexamethasone suppression test", shows: "Confirms true hypercortisolism before any search for a cause, and helps exclude pseudo-Cushing states.", node: "tests", claims: ["EN-CUSH-020"] },
      { test: "Plasma ACTH", shows: "Suppressed: adrenal source. Normal or raised: pituitary or ectopic source.", node: "source", claims: ["EN-CUSH-020"] },
    ],
    definitive: [
      { test: "ACTH suppressed: adrenal CT", shows: "Adrenal adenoma or carcinoma.", node: "source", claims: ["EN-CUSH-020"] },
      { test: "ACTH not suppressed: pituitary MRI, with inferior petrosal sinus sampling if imaging is negative or equivocal; CT of chest and abdomen if an ectopic source is suspected", shows: "Separates pituitary from ectopic ACTH and locates the tumour.", node: "ectopic", claims: ["EN-CUSH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat the dangerous consequences: severe hypokalaemia, hyperglycaemia, hypertension, infection and psychosis; consider thromboprophylaxis", claims: ["EN-CUSH-020"] },
      { action: "Refer to endocrinology for confirmation and localisation", claims: ["EN-CUSH-001"] },
    ],
    firstLine: [
      { action: "Exogenous: reduce glucocorticoid to the lowest effective dose and taper slowly where the underlying disease allows; never stop abruptly", claims: ["EN-CUSH-001"] },
      { action: "Cushing disease: trans-sphenoidal removal of the pituitary adenoma", claims: ["EN-CUSH-020"] },
      { action: "Adrenal tumour: adrenalectomy. Ectopic ACTH: remove the tumour where possible", claims: ["EN-CUSH-020"] },
    ],
    definitive: [
      { action: "Cortisol-lowering medicine (metyrapone or ketoconazole) before surgery or when surgery is not possible or not curative", claims: ["EN-CUSH-020"] },
      { action: "Glucocorticoid replacement after curative surgery until the suppressed axis recovers, with sick day rules", claims: ["EN-CUSH-020"] },
    ],
    escalation: [
      { action: "Persistent or recurrent Cushing disease: repeat surgery, pituitary radiotherapy or bilateral adrenalectomy", detail: "Bilateral adrenalectomy cures the cortisol excess but requires lifelong glucocorticoid and mineralocorticoid replacement and risks growth of the pituitary tumour with pigmentation (Nelson syndrome).", claims: ["EN-CUSH-020"] },
      { action: "Assess and treat bone density, cardiovascular risk and mood during follow-up", claims: ["EN-CUSH-001", "EN-CUSH-020"] },
    ],
  },
  reasoning: [
    { answer: "ACTH drives adrenal cortisol, which feeds back on the pituitary and follows a daily rhythm with a midnight low." },
    { answer: "Glucocorticoid is supplied from outside, or a pituitary, ectopic or adrenal tumour produces it without regard to feedback or time of day." },
    { answer: "Protein in skin, muscle and bone is broken down, fat moves to the trunk and face, and glucose and blood pressure rise." },
    { answer: "Central weight gain with thin limbs, bruising, purple striae, proximal weakness, hypertension, diabetes and mood change." },
    { answer: "Simple obesity, metabolic syndrome, polycystic ovary syndrome, alcohol excess and depression (pseudo-Cushing)." },
    { answer: "Rapid onset, severe hypokalaemia, marked weakness, psychosis, sepsis or a virilising adrenal mass suggest ectopic ACTH or adrenal carcinoma and need urgent work-up." },
    { answer: "Prove cortisol excess first, then find the source with ACTH and imaging, then remove it; control cortisol medically meanwhile." },
    { answer: "The ACTH level sends the search to the adrenal or to the pituitary and chest; a steroid history removes the need for it altogether." },
  ],
  twist: {
    change: "The patient is instead a 66-year-old man who smokes, with eight weeks of weight loss, profound weakness, pigmented skin, a potassium of 2.4 mmol/L and new diabetes, but no striae or central obesity.",
    consequence: "This pattern suggests ectopic ACTH from an aggressive tumour such as small cell lung cancer: the onset is too rapid for the classical habitus to develop. He needs urgent potassium replacement, cortisol-lowering treatment and chest imaging.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with Cushing syndrome has a large abdomen but thin limbs, thin skin and weak thighs.",
      prompt: "What does cortisol do to fat and to protein?",
      keyPoints: ["Cortisol is catabolic to protein", "Collagen loss thins skin; vessels bruise and show as purple striae", "Proximal muscle fibres atrophy", "Fat is redistributed to trunk and face", "Insulin resistance adds to visceral fat"],
      model: "Cortisol breaks down protein to supply substrate for gluconeogenesis. Loss of dermal collagen thins the skin so it bruises and stretches into wide purple striae, and proximal muscle wastes, giving thin weak limbs. At the same time fat is redistributed to the trunk, face and upper back.",
      rule: "Cortisol builds the trunk and breaks down the rest.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old woman with severe asthma has taken prednisolone most days for three years. She has a round face, bruised forearms and a vertebral fracture.",
      prompt: "What is the cause of her appearance and what should not be done?",
      keyPoints: ["Exogenous glucocorticoid", "Commonest cause of Cushing syndrome", "Her own axis is suppressed", "Do not stop steroids abruptly", "Bone protection"],
      model: "Iatrogenic Cushing syndrome from long-term prednisolone. Her own adrenal axis is suppressed, so the steroid must not be stopped suddenly; the dose is reduced gradually if her asthma allows, with bone protection and sick day advice.",
      answerLabel: "Iatrogenic Cushing syndrome",
      rule: "Cushingoid on steroids: taper, never stop.",
    },
    q3: {
      kind: "investigation",
      stem: "A 35-year-old woman has central obesity, purple striae, bruising and hypertension. She takes no steroid medicines and does not drink alcohol.",
      lead: "Which is the most appropriate first investigation?",
      options: [
        { text: "Overnight dexamethasone suppression test", why: "Correct. A first-line test to prove cortisol excess." },
        { text: "Random serum cortisol", why: "Varies through the day and with stress; cannot diagnose excess.", errorType: "knowledge" },
        { text: "Pituitary MRI", why: "Incidental pituitary lesions are common; image only after biochemical proof and an ACTH result.", errorType: "sequencing" },
        { text: "Plasma ACTH", why: "The second step, once hypercortisolism is confirmed.", errorType: "sequencing" },
        { text: "Short Synacthen test", why: "A stimulation test for adrenal insufficiency.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The sequence is fixed: confirm hypercortisolism, then ACTH, then imaging directed by the ACTH result.",
      rule: "Prove it, then place it.",
    },
    q4: {
      kind: "discrimination",
      stem: "A woman has confirmed hypercortisolism. Her plasma ACTH is undetectable.",
      lead: "Where is the most likely source?",
      options: [
        { text: "Adrenal tumour", why: "Correct. Autonomous adrenal cortisol suppresses pituitary ACTH." },
        { text: "Pituitary adenoma", why: "ACTH would be normal or raised.", errorType: "mechanism" },
        { text: "Small cell lung cancer", why: "Ectopic ACTH gives high, often very high, ACTH.", errorType: "mechanism" },
        { text: "Bronchial carcinoid", why: "Another ectopic ACTH source, with raised ACTH.", errorType: "discrimination" },
        { text: "Hypothalamic tumour", why: "Would act through raised ACTH.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A suppressed ACTH means the pituitary has been switched off by cortisol from the adrenal (or by exogenous steroid). The next test is adrenal CT.",
      rule: "Low ACTH: look at the adrenals.",
    },
    q5: {
      kind: "management",
      stem: "A 41-year-old man has had successful trans-sphenoidal removal of an ACTH-secreting pituitary adenoma. The next morning his cortisol is very low.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Start glucocorticoid replacement and teach sick day rules", why: "Correct. The remaining normal corticotrophs are suppressed and take months to recover." },
        { text: "No treatment; a low cortisol shows cure", why: "It does suggest cure, but he is now cortisol deficient and at risk of crisis.", errorType: "application" },
        { text: "Start metyrapone", why: "Would lower cortisol further.", errorType: "mechanism" },
        { text: "Arrange pituitary radiotherapy", why: "For persistent disease, which a low cortisol argues against.", errorType: "reading" },
        { text: "Start fludrocortisone alone", why: "Aldosterone is intact; the deficiency is glucocorticoid.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Long-standing cortisol excess suppresses normal corticotrophs. After the tumour is removed the patient has secondary adrenal insufficiency until the axis recovers.",
      rule: "Cured Cushing disease becomes temporary adrenal insufficiency.",
    },
  },
  levels: {
    "Steroid medicines, or a pituitary, ectopic or adrenal tumour": { beginner: "Steroid medicines or a hormone-making tumour" },
    "Sustained cortisol excess with loss of daily rhythm": { beginner: "Too much cortisol, day and night" },
    "Cortisol not suppressed by dexamethasone; raised urinary and late-night cortisol": { beginner: "Tests prove cortisol is too high" },
    "Thin skin, bruising, purple striae, proximal myopathy": { beginner: "Thin skin, bruises, weak thighs" },
    "Central obesity, round face, dorsal fat pad": { beginner: "Fat on the tummy and face" },
    "Diabetes and hypertension": { beginner: "High sugar and high blood pressure" },
    "Osteoporosis and fragility fracture": { beginner: "Fragile bones" },
    "Low mood, poor sleep, menstrual disturbance and infections": { beginner: "Low mood, missed periods, infections" },
    "Hypokalaemia and pigmentation when ACTH is very high": { beginner: "Low potassium and darker skin" },
  },
  enquiry: {
    opening: "Finding a pituitary tumour a few millimetres across can be harder than proving that it exists.",
    questions: [
      {
        question: "If the ACTH is raised, why not just scan the pituitary to see whether the tumour is there?",
        status: "established",
        answer: {
          beginner: "The tumours that cause Cushing disease are often too small for a scan to see, and many healthy people have small harmless pituitary lumps. A scan can therefore both miss the real cause and point to the wrong one.",
          student: "Corticotroph adenomas are usually microadenomas and a substantial minority are invisible on MRI, while incidental pituitary lesions are common in the general population. Sampling ACTH from the inferior petrosal sinuses, which drain the pituitary, and comparing it with peripheral blood shows whether the pituitary is the source.",
          advanced: "A central-to-peripheral ACTH gradient, enhanced by corticotrophin-releasing hormone stimulation, indicates pituitary disease; its absence directs the search to the chest and abdomen. Sampling is invasive, needs an experienced centre and is less reliable for telling which side of the gland holds the tumour.",
        },
        discriminate: "An ACTH gradient between petrosal sinus and peripheral blood: present in pituitary disease, absent in ectopic ACTH.",
        limits: "Ectopic tumours can also be very small and may remain hidden for years despite repeated imaging.",
        claims: ["EN-CUSH-010", "EN-CUSH-020"],
      },
    ],
  },
  sources: [S.cksCushing, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-CUSH-010", text: "Hypothalamic-pituitary-adrenal axis, feedback and circadian rhythm; exogenous, pituitary, ectopic and adrenal causes of glucocorticoid excess; catabolic, fat-redistributing, metabolic, skeletal, psychiatric and immune effects of cortisol; mineralocorticoid action and pigmentation in ectopic ACTH; pseudo-Cushing states; axis suppression after cure; rationale for petrosal sinus sampling. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-CUSH-001", text: "Cushing syndrome results from prolonged glucocorticoid excess; exogenous (therapeutic corticosteroids by any route) is the most common cause, and Cushing disease (ACTH-secreting pituitary tumour) is the most common endogenous cause. Deaths are mainly cardiovascular, infective and thromboembolic. Discriminating features include proximal myopathy, facial plethora, violaceous striae, easy bruising, recurrent infection, poor healing and early osteoporosis. Suspect it with features unusual for age, multiple progressive features or an adrenal incidentaloma; in children, slowing growth with weight gain or atypical puberty. Exogenous: no routine cortisol tests; reduce glucocorticoid gradually. Endogenous: urgent specialist advice in pregnancy or childhood; in adults, first-line screening with an overnight dexamethasone suppression test, 24-hour urinary free cortisol or late-night salivary cortisol, and refer to endocrinology after any abnormal result or with persisting suspicion. Long-term follow-up for hypertension, lipids, diabetes, osteoporosis and mental health.", source: "nice-cks-cushings-syndrome", locator: "CKS Cushing's syndrome: Summary", review: "unreviewed" },
    { id: "EN-CUSH-020", text: "Confirmatory and localising tests (low-dose dexamethasone test, ACTH, adrenal CT, pituitary MRI, petrosal sinus sampling); treating dangerous metabolic consequences and thromboprophylaxis; surgery for pituitary, adrenal and ectopic causes; metyrapone or ketoconazole; post-operative glucocorticoid replacement; radiotherapy or bilateral adrenalectomy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
