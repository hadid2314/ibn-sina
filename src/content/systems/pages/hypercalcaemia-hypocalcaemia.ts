import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hypercalcaemia and hypocalcaemia. The mechanism map follows hypercalcaemia; hypocalcaemia is covered in the
 * summary, findings, management and questions. Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const hypercalcaemiaHypocalcaemia: TopicPage = {
  slug: "hypercalcaemia-hypocalcaemia",
  vignette: {
    text:
      "A 69-year-old man who has smoked for fifty years has become muddled over two weeks. His wife says he drinks constantly, is up all night passing urine, has not opened his bowels for five days and has lost weight. He is dry and drowsy. His adjusted calcium is 3.6 mmol/L, creatinine 168 micromol/L and parathyroid hormone is undetectable.",
    question: "How does one abnormal blood salt explain thirst, constipation and confusion together, and where is the calcium coming from?",
    reveal:
      "Severe hypercalcaemia with a suppressed parathyroid hormone, which points to malignancy, here probably a squamous cell lung cancer releasing parathyroid hormone-related protein. High calcium stops the kidney concentrating urine, so he passes large volumes and becomes dry, which in turn stops the kidney excreting calcium. It also dampens nerve and muscle activity, slowing the gut and the brain. He needs intravenous 0.9% sodium chloride first, then an intravenous bisphosphonate, and a search for the tumour.",
  },
  summary: {
    beginner:
      "Calcium in the blood is kept within a narrow range by the parathyroid glands, vitamin D, bone and the kidneys. Too much makes people thirsty, constipated, sick and confused; the usual causes are an overactive parathyroid gland or cancer. Too little makes nerves and muscles twitchy, with tingling, cramps and spasms; it often follows neck surgery, severe vitamin D lack or kidney failure.",
    student:
      "Use adjusted (albumin-corrected) calcium; the usual reference range is about 2.2 to 2.6 mmol/L. Hypercalcaemia: 90% is primary hyperparathyroidism (well outpatient, parathyroid hormone, PTH, raised or inappropriately normal) or malignancy (unwell inpatient, PTH suppressed). Others: sarcoidosis, vitamin D excess, thiazides, lithium, thyrotoxicosis, immobility, familial hypocalciuric hypercalcaemia. Features: 'stones, bones, abdominal groans and psychic moans', polyuria and a short QT interval. Treat severe or symptomatic cases with intravenous 0.9% sodium chloride then an intravenous bisphosphonate. Hypocalcaemia: hypoparathyroidism (usually after neck surgery), vitamin D deficiency, chronic kidney disease, hypomagnesaemia, acute pancreatitis. Features: perioral and finger tingling, cramps, tetany, Chvostek and Trousseau signs, seizures, laryngospasm and a long QT interval. Severe or symptomatic cases need intravenous calcium gluconate with cardiac monitoring; correct magnesium and vitamin D.",
    advanced:
      "Only ionised calcium is active. Albumin adjustment is unreliable in critical illness and when pH changes: alkalosis increases protein binding and can cause tetany at a normal total calcium. In hypercalcaemia a PTH within the reference range is not normal, because it should be suppressed. Familial hypocalciuric hypercalcaemia mimics primary hyperparathyroidism and is separated by low urinary calcium excretion; surgery does not help it.",
  },
  normal: {
    beginner: "Most of the body's calcium is in bone. A small, tightly controlled amount in the blood lets nerves fire, muscles contract and blood clot. The parathyroid glands raise it when it dips.",
    student:
      "PTH raises calcium by releasing it from bone, increasing renal tubular reabsorption and activating vitamin D, which increases gut absorption. PTH also increases phosphate excretion. About half of plasma calcium is ionised; most of the rest is bound to albumin.",
    advanced: "The parathyroid calcium-sensing receptor sets the level; the same receptor in the thick ascending limb reduces sodium and calcium reabsorption when calcium is high, and extracellular calcium raises the threshold of voltage-gated sodium channels.",
  },
  keyPoints: [
    "Always interpret adjusted calcium, and check it with PTH.",
    "High calcium with PTH not suppressed: primary hyperparathyroidism. PTH suppressed: malignancy until excluded.",
    "Severe hypercalcaemia: fluids first, then a bisphosphonate.",
    "Hypocalcaemia causes neuromuscular excitability; hypercalcaemia causes neuromuscular depression.",
    "Hypocalcaemia that will not correct: check magnesium.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Excess PTH, PTH-related protein or bone destruction",
      why: {
        beginner: "An overactive parathyroid gland, or a cancer that either imitates its hormone or eats into bone.",
        student: "Parathyroid adenoma; tumour secretion of PTH-related protein (classically squamous cell cancers); osteolytic metastases and myeloma; or excess active vitamin D in granulomatous disease and lymphoma.",
      },
      claims: ["KID-CAL-010"],
    },
    {
      id: "influx",
      kind: "process",
      label: "Calcium enters blood from bone, kidney and gut",
      from: [{ id: "source", verb: "drives", type: "causes" }],
      why: {
        beginner: "Calcium is pulled out of bone and the kidneys hold on to more of it.",
        student: "Osteoclastic bone resorption and increased distal tubular reabsorption; active vitamin D adds gut absorption.",
      },
      claims: ["KID-CAL-010"],
    },
    {
      id: "level",
      kind: "lab",
      label: "Raised adjusted calcium; PTH shows the cause",
      from: [{ id: "influx", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "A blood test confirms the high calcium, and the parathyroid hormone level shows whether the glands are to blame.",
        student: "PTH raised or inappropriately normal: parathyroid-driven. PTH suppressed: malignancy, vitamin D or another non-parathyroid cause.",
      },
      claims: ["KID-CAL-010"],
    },
    {
      id: "polyuria",
      kind: "symptom",
      label: "Polyuria and thirst",
      from: [{ id: "influx", verb: "impairs urinary concentration, causing", type: "causes" }],
      predict: "He is losing large volumes of dilute urine. What will happen to his kidney's ability to excrete calcium?",
      why: {
        beginner: "High calcium stops the kidneys saving water, so large amounts of urine are passed and thirst follows.",
        student: "Calcium acting on the loop of Henle and collecting duct reduces sodium reabsorption and the response to antidiuretic hormone: a nephrogenic diabetes insipidus.",
      },
      claims: ["KID-CAL-010"],
    },
    {
      id: "aki",
      kind: "complication",
      label: "Dehydration and kidney injury raise calcium further",
      from: [{ id: "polyuria", verb: "with vomiting causes volume loss, leading to", type: "worsens" }],
      why: {
        beginner: "As he dries out the kidneys filter less and hold on to even more calcium, so the level climbs: a vicious circle.",
        student: "Volume depletion lowers glomerular filtration and increases proximal sodium and calcium reabsorption, so calcium excretion falls. This is why saline comes first.",
      },
      claims: ["KID-CAL-010"],
    },
    {
      id: "neuro",
      kind: "symptom",
      label: "Constipation, nausea, weakness and confusion",
      from: [{ id: "influx", verb: "depresses nerve and muscle excitability, causing", type: "causes" }],
      why: {
        beginner: "High calcium calms nerves and muscles too much, so the gut slows, muscles weaken and thinking becomes muddled.",
        student: "Extracellular calcium stabilises excitable membranes: smooth muscle hypomotility, proximal weakness, low mood, drowsiness and eventually coma.",
      },
      claims: ["KID-CAL-010"],
    },
    {
      id: "heart",
      kind: "complication",
      label: "Short QT interval and arrhythmia",
      from: [{ id: "influx", verb: "shortens repolarisation, risking", type: "risk" }],
      why: "The plateau of the cardiac action potential shortens; severe hypercalcaemia can cause heart block and cardiac arrest.",
      claims: ["KID-CAL-010"],
    },
    {
      id: "stones",
      kind: "complication",
      label: "Kidney stones and bone loss",
      from: [{ id: "influx", verb: "if long-standing causes", type: "risk" }],
      why: {
        beginner: "Over months to years, extra calcium in the urine forms stones and bones become thin.",
        student: "Hypercalciuria causes stones and nephrocalcinosis; sustained PTH excess causes osteoporosis and bone pain, mainly in chronic primary hyperparathyroidism.",
      },
      claims: ["KID-CAL-010"],
    },
  ],
  mindMap: [
    { label: "Hypercalcaemia: PTH not suppressed", items: ["Primary hyperparathyroidism", "Tertiary hyperparathyroidism", "Familial hypocalciuric hypercalcaemia", "Lithium"] },
    { label: "Hypercalcaemia: PTH suppressed", items: ["PTH-related protein from a tumour", "Bone metastases", "Myeloma", "Sarcoidosis", "Vitamin D excess", "Thiazides", "Thyrotoxicosis", "Immobility"] },
    { label: "Hypocalcaemia: causes", items: ["Post-surgical hypoparathyroidism", "Vitamin D deficiency", "Chronic kidney disease", "Hypomagnesaemia", "Acute pancreatitis", "Denosumab and bisphosphonates", "Massive transfusion"] },
    { label: "Hypocalcaemia: features", items: ["Perioral tingling", "Carpopedal spasm", "Chvostek sign", "Trousseau sign", "Seizures", "Laryngospasm", "Long QT interval"] },
    { label: "Treatment", items: ["Intravenous 0.9% sodium chloride", "Intravenous bisphosphonate", "Parathyroidectomy", "Intravenous calcium gluconate", "Oral calcium and vitamin D", "Magnesium replacement"] },
  ],
  presentation: {
    symptoms: [
      { text: "Polyuria and thirst", node: "polyuria", presents: ["polydipsia-thirst", "urinary-symptoms"] },
      { text: "Constipation, nausea, weakness and confusion", node: "neuro", presents: ["constipation-presentation", "confusion-acute-and-chronic", "nausea"] },
      { text: "Abdominal pain, low mood and fatigue", node: "neuro", presents: ["abdominal-pain", "fatigue"] },
      { text: "Loin pain from stones; bone pain", node: "stones", presents: ["loin-pain", "bone-pain"] },
      { text: "Low calcium: tingling round the mouth and in the fingers, muscle cramps and spasms", presents: ["altered-sensation-numbness-and-tingling", "muscle-pain-myalgia"], detail: "Low extracellular calcium lowers the threshold of nerve and muscle membranes, so they fire spontaneously.", claims: ["KID-CAL-010"] },
    ],
    signs: [
      { text: "Dehydration; often few other signs", node: "aki", presents: ["dehydration"] },
      { text: "Signs of malignancy: weight loss, lymph nodes, a mass", node: "source", presents: ["weight-loss"] },
      { text: "Low calcium: Chvostek sign (facial twitch on tapping the facial nerve) and Trousseau sign (carpal spasm with an inflated cuff)", claims: ["KID-CAL-010"] },
      { text: "Low calcium: seizures, stridor from laryngospasm", presents: ["fits-seizures", "stridor"], claims: ["KID-CAL-010"] },
    ],
    labs: [
      { text: "Raised adjusted calcium; PTH shows the cause", node: "level", presents: ["electrolyte-abnormalities"] },
      { text: "Short QT interval when calcium is high; long QT interval when it is low", node: "heart" },
      { text: "Low calcium with high phosphate: hypoparathyroidism or kidney disease; with low phosphate: vitamin D deficiency", claims: ["KID-CAL-010"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Adjusted calcium (repeat to confirm), phosphate, magnesium, renal function and albumin",
        shows: {
          beginner: "Confirms the level is truly high or low and checks the kidneys and related salts.",
          student: "Confirms the abnormality on an uncuffed repeat sample, shows renal impairment, and gives the phosphate and magnesium needed to interpret the cause.",
        },
        node: "level",
        claims: ["KID-CAL-020"],
      },
      { test: "PTH", shows: "The branch point for both high and low calcium: appropriate or inappropriate for the calcium level.", node: "level", claims: ["KID-CAL-001", "KID-CAL-020"] },
      { test: "ECG", shows: "QT interval and arrhythmia.", node: "heart", claims: ["KID-CAL-020"] },
    ],
    confirmatory: [
      { test: "If PTH is suppressed: chest radiograph, myeloma screen, vitamin D, serum ACE, thyroid function and further imaging for malignancy", shows: "The non-parathyroid cause.", node: "source", claims: ["KID-CAL-020"] },
      { test: "If PTH is not suppressed: vitamin D and urinary calcium excretion", shows: "Separates primary hyperparathyroidism from familial hypocalciuric hypercalcaemia.", node: "source", claims: ["KID-CAL-001", "KID-CAL-020"] },
    ],
    definitive: [
      { test: "Parathyroid localisation (ultrasound and sestamibi scan) before surgery; bone density scan and renal imaging", shows: "The site of an adenoma for the surgeon, and end-organ damage that supports the decision to operate.", node: "stones", claims: ["KID-CAL-001", "KID-CAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Severe or symptomatic hypercalcaemia: intravenous 0.9% sodium chloride to restore volume and urine output, with monitoring for fluid overload", detail: "Standard UK teaching treats an adjusted calcium above 3.5 mmol/L, or lower levels with significant symptoms, as an emergency.", claims: ["KID-CAL-020"] },
      { action: "Severe or symptomatic hypocalcaemia (tetany, seizures, laryngospasm, long QT interval): slow intravenous calcium gluconate with ECG monitoring, followed by an infusion if needed", claims: ["KID-CAL-020"] },
    ],
    firstLine: [
      { action: "Hypercalcaemia after rehydration: intravenous bisphosphonate (for example zoledronic acid); stop thiazides, lithium if possible, and calcium or vitamin D supplements", detail: "Bisphosphonates inhibit osteoclasts; the calcium falls over two to four days.", claims: ["KID-CAL-020"] },
      { action: "Hypocalcaemia: correct magnesium, replace vitamin D, and give oral calcium", claims: ["KID-CAL-020"] },
    ],
    definitive: [
      { action: "Primary hyperparathyroidism: parathyroidectomy for symptoms, end-organ damage or calcium of 2.85 mmol/L or above; otherwise monitoring", claims: ["KID-CAL-001"] },
      { action: "Malignancy: treat the cancer; corticosteroids for hypercalcaemia of sarcoidosis, myeloma and lymphoma", claims: ["KID-CAL-020"] },
      { action: "Hypoparathyroidism: long-term activated vitamin D (alfacalcidol or calcitriol) with calcium", claims: ["KID-CAL-020"] },
    ],
    escalation: [
      { action: "Resistant hypercalcaemia: calcitonin for a rapid short-lived effect, denosumab, or dialysis in kidney failure, with specialist advice; palliative care discussion where the cause is advanced cancer", claims: ["KID-CAL-020"] },
    ],
  },
  reasoning: [
    { answer: "PTH and vitamin D hold ionised calcium steady through bone, kidney and gut." },
    { answer: "Calcium floods in through excess PTH, tumour products or vitamin D; or falls when PTH, vitamin D or magnesium is lacking." },
    { answer: "High calcium causes polyuria, dehydration and depressed nerve and muscle function; low calcium causes excitability, spasm and seizures." },
    { answer: "High: thirst, constipation, confusion, stones. Low: tingling, cramps, tetany." },
    { answer: "Sort by PTH: appropriate or inappropriate for the calcium. Then look for malignancy, vitamin D, kidney function and magnesium." },
    { answer: "Calcium above 3.5 mmol/L, reduced consciousness, arrhythmia; or tetany, seizures, laryngospasm and a long QT interval." },
    { answer: "For high calcium, refill the circulation then stop bone resorption; for low calcium, give calcium, then correct what is missing." },
    { answer: "The PTH result: it decides between a surgical cure and a search for cancer." },
  ],
  twist: {
    change: "A 52-year-old woman is tingling round the mouth and has cramps in her hands the morning after a total thyroidectomy. Adjusted calcium is 1.82 mmol/L.",
    consequence: "The opposite problem: the parathyroid glands have been removed or bruised, PTH has fallen and calcium with it. She needs calcium replacement now (intravenous if she has spasm or ECG changes) with activated vitamin D, and close monitoring.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why intravenous saline is the first treatment for severe hypercalcaemia.",
      prompt: "What has high calcium done to the kidney, and what does that do to calcium?",
      keyPoints: ["High calcium impairs urinary concentration", "Polyuria and vomiting cause volume depletion", "Low GFR and avid proximal reabsorption retain calcium", "Vicious circle", "Saline restores filtration and calcium excretion"],
      model: "Hypercalcaemia causes a nephrogenic diabetes insipidus and nausea, so patients become volume depleted. Glomerular filtration falls and the proximal tubule reabsorbs more sodium and with it calcium, so less calcium is excreted and the level rises further. Saline restores volume and filtration and increases urinary calcium loss.",
      rule: "Dry kidneys keep calcium; fill them first.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old woman has an adjusted calcium of 2.84 mmol/L found on routine bloods. She feels well apart from a kidney stone last year. Phosphate is low and PTH is at the upper end of the reference range.",
      prompt: "What is the diagnosis, and why is the PTH result abnormal?",
      keyPoints: ["Mild chronic hypercalcaemia", "Well outpatient", "Low phosphate", "PTH should be suppressed", "Primary hyperparathyroidism"],
      model: "Primary hyperparathyroidism. With a raised calcium, healthy parathyroid glands switch off, so a PTH that is 'normal' is inappropriately high. Low phosphate and a previous stone support it.",
      answerLabel: "Primary hyperparathyroidism",
      rule: "A normal PTH with a high calcium is not normal.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 66-year-old man has back pain, anaemia, a creatinine of 210 micromol/L, adjusted calcium 3.1 mmol/L and a suppressed PTH. Alkaline phosphatase is normal.",
      lead: "Which diagnosis best explains the picture?",
      options: [
        { text: "Myeloma", why: "Correct. Bone pain, anaemia, renal impairment and hypercalcaemia with a normal alkaline phosphatase." },
        { text: "Primary hyperparathyroidism", why: "PTH would not be suppressed.", errorType: "discrimination" },
        { text: "Vitamin D deficiency", why: "Causes low or normal calcium with a raised PTH.", errorType: "mechanism" },
        { text: "Chronic kidney disease alone", why: "Causes low calcium with a raised PTH.", errorType: "mechanism" },
        { text: "Familial hypocalciuric hypercalcaemia", why: "Lifelong, symptomless, with PTH normal or slightly raised.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Myeloma destroys bone without osteoblast activity, so alkaline phosphatase stays normal. Request serum and urine protein electrophoresis and serum free light chains.",
      rule: "Calcium, renal, anaemia, bone: myeloma.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old man with alcohol dependence and chronic diarrhoea has carpopedal spasm. Adjusted calcium is 1.78 mmol/L and remains low after two days of calcium replacement. PTH is low-normal.",
      lead: "Which test is most likely to explain the failure to respond?",
      options: [
        { text: "Serum magnesium", why: "Correct. Low magnesium impairs PTH release and action; calcium will not correct until it is replaced." },
        { text: "Serum sodium", why: "Does not influence calcium handling in this way.", errorType: "knowledge" },
        { text: "Thyroid function", why: "Not a cause of refractory hypocalcaemia.", errorType: "guessing" },
        { text: "Serum amylase", why: "He has no features of pancreatitis.", errorType: "application" },
        { text: "Urinary calcium", why: "Does not explain a PTH that is inappropriately low.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Alcohol excess, diarrhoea, diuretics and proton pump inhibitors cause hypomagnesaemia, giving a functional hypoparathyroidism.",
      rule: "Calcium will not stay up: check magnesium.",
    },
    q5: {
      kind: "management",
      stem: "A woman with metastatic breast cancer has an adjusted calcium of 3.7 mmol/L and is drowsy and dry. She has had four litres of intravenous saline over 24 hours and is now well hydrated. Calcium is 3.4 mmol/L.",
      lead: "What is the most appropriate next treatment?",
      options: [
        { text: "Intravenous bisphosphonate", why: "Correct. Inhibits osteoclastic bone resorption once the patient is rehydrated." },
        { text: "Oral calcium and vitamin D", why: "Would raise calcium.", errorType: "mechanism" },
        { text: "A thiazide diuretic", why: "Thiazides reduce urinary calcium excretion.", errorType: "mechanism" },
        { text: "Parathyroidectomy", why: "The parathyroids are not the cause.", errorType: "discrimination" },
        { text: "Continue saline alone for a further week", why: "Saline rarely normalises calcium in malignancy and risks fluid overload.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Rehydrate, then give a bisphosphonate; the effect appears over a few days. Check renal function before dosing.",
      rule: "Fluids, then bisphosphonate.",
    },
  },
  levels: {
    "Excess PTH, PTH-related protein or bone destruction": { beginner: "An overactive gland or a cancer" },
    "Calcium enters blood from bone, kidney and gut": { beginner: "Calcium pours into the blood" },
    "Raised adjusted calcium; PTH shows the cause": { beginner: "Blood tests show high calcium and why" },
    "Polyuria and thirst": { beginner: "Passing lots of urine and very thirsty" },
    "Dehydration and kidney injury raise calcium further": { beginner: "Drying out makes it worse" },
    "Constipation, nausea, weakness and confusion": { beginner: "Constipated, sick, weak and muddled" },
    "Short QT interval and arrhythmia": { beginner: "The heart rhythm is disturbed" },
    "Kidney stones and bone loss": { beginner: "Kidney stones and thin bones" },
  },
  enquiry: {
    opening: "Many people with primary hyperparathyroidism feel entirely well, and the question of whether to operate on them has not gone away.",
    questions: [
      {
        question: "Should a person with mild primary hyperparathyroidism and no symptoms have a parathyroidectomy?",
        status: "debated",
        answer: {
          beginner: "Surgery cures the high calcium, but if someone feels well and has no stones or bone thinning, it is less clear that an operation makes their life better or longer.",
          student: "Surgery is accepted when there are symptoms, stones, osteoporosis or fragility fracture, or a markedly raised calcium. For mild symptomless disease, surgery improves bone density and lowers calcium, but improvements in quality of life, fractures, cardiovascular events and survival have been harder to demonstrate, so monitoring is a reasonable alternative.",
          advanced: "Deciding who is truly without symptoms is itself difficult, since fatigue and low mood are common and non-specific. Observational studies suggest associations with cardiovascular risk that trials of surgery have not clearly reversed; follow-up in trials is long but numbers are modest.",
        },
        discriminate: "In people randomised to surgery or observation, do fracture rates and patient-reported outcomes diverge over long follow-up?",
        limits: "Trials are small relative to the rarity of hard outcomes, and thresholds for surgery differ between guidelines.",
        claims: ["KID-CAL-010", "KID-CAL-020"],
      },
    ],
  },
  sources: [S.ng132, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-CAL-010", text: "Calcium homeostasis by PTH and vitamin D, ionised and protein-bound calcium and the effect of pH, causes of hypercalcaemia and hypocalcaemia and their sorting by PTH, renal effects of hypercalcaemia and the dehydration cycle, neuromuscular and cardiac effects of high and low calcium, Chvostek and Trousseau signs, phosphate patterns, hypomagnesaemia and PTH, myeloma, familial hypocalciuric hypercalcaemia, and the evidence on surgery for symptomless primary hyperparathyroidism. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-CAL-001", text: "NICE NG132: measure albumin-adjusted calcium for symptoms of hypercalcaemia, osteoporosis or fragility fracture, a renal stone or an incidental calcium of 2.6 mmol/L or above; do not measure ionised calcium; repeat a result of 2.6 or above (or 2.5 or above with features). Measure PTH with a concurrent calcium if calcium is 2.6 or above twice, or 2.5 or above twice with suspicion; seek specialist advice if PTH is above the midpoint of the reference range, or below the midpoint with calcium 2.6 or above; a PTH below the reference range points to another cause such as malignancy. In secondary care measure vitamin D and replace if needed, exclude familial hypocalciuric hypercalcaemia by urinary calcium excretion, and do eGFR, DXA of spine, radius and hip, and renal tract ultrasound. Refer for surgery if there are symptoms, end-organ disease (stones, fragility fracture, osteoporosis) or calcium of 2.85 mmol/L or above; consider it for others. Preoperative imaging is usually ultrasound then sestamibi; proceed with 4-gland exploration even if imaging finds no adenoma. Consider cinacalcet if surgery fails, is unsuitable or declined and calcium is 2.85 or above with symptoms or 3.0 or above; consider a bisphosphonate for fracture risk but not for the chronic hypercalcaemia.", source: "nice-ng132", locator: "Recommendations 1.1 to 1.5", review: "unreviewed" },
    { id: "KID-CAL-020", text: "Cause-directed further tests when PTH is suppressed; emergency treatment of hypercalcaemia above 3.5 mmol/L or with significant symptoms using intravenous 0.9% sodium chloride followed by an intravenous bisphosphonate; stopping contributing medicines; corticosteroids, calcitonin and denosumab in selected cases; intravenous calcium gluconate with ECG monitoring for severe hypocalcaemia; magnesium, vitamin D and oral calcium replacement; activated vitamin D in hypoparathyroidism. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
