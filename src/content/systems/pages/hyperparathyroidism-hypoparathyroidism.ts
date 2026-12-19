import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperparathyroidism (primary, secondary, tertiary) and hypoparathyroidism. Teaching draft, not
 * clinically reviewed. Written from general UK teaching; investigation and management have not been
 * checked against guidance.
 */
export const hyperparathyroidismHypoparathyroidism: TopicPage = {
  slug: "hyperparathyroidism-hypoparathyroidism",
  vignette: {
    text:
      "A 62-year-old woman is seen after her second kidney stone in three years. She has felt tired and low for months, is constipated, and gets up twice a night to pass urine. Last winter she broke her wrist slipping on a kerb. Her adjusted calcium is 2.84 mmol/L on two occasions, phosphate is low, kidney function is normal and vitamin D is adequate. She takes no regular medicines.",
    question: "Which hormone would you measure next, and what result would explain the stones, the fracture and the mood?",
    reveal:
      "Primary hyperparathyroidism. Parathyroid hormone (PTH) is raised, or in the normal range when it should be suppressed by the high calcium. A benign adenoma of one gland is the usual cause: it takes calcium from bone, loads the urine with calcium and leaves the blood level high. She has end-organ damage, so she should be referred for parathyroid surgery, which cures it.",
  },
  summary: {
    beginner:
      "Four tiny glands behind the thyroid keep blood calcium steady using parathyroid hormone. If one overworks, calcium is pulled out of the bones and the blood level rises, causing thirst, constipation, low mood, kidney stones and thin bones. If the glands are lost, often after neck surgery, calcium falls and nerves and muscles become twitchy, with tingling and cramps.",
    student:
      "Primary hyperparathyroidism (usually a single adenoma) gives raised calcium with a raised or inappropriately normal parathyroid hormone (PTH) and low phosphate; it is the commonest cause of hypercalcaemia in the community. Secondary hyperparathyroidism is an appropriate rise in PTH in response to low calcium, from chronic kidney disease or vitamin D deficiency. Tertiary is autonomous secretion with high calcium after prolonged secondary disease. Parathyroidectomy cures primary disease and is indicated for symptoms, end-organ damage or markedly raised calcium. Hypoparathyroidism, most often after thyroid or parathyroid surgery, gives low calcium, high phosphate and low PTH, with tetany, seizures and a long QT interval; treat acute symptomatic hypocalcaemia with intravenous calcium gluconate and long-term with calcium and an active vitamin D analogue.",
    advanced:
      "Always read PTH against the calcium at the same moment: a PTH in the reference range with hypercalcaemia is abnormal. Familial hypocalciuric hypercalcaemia mimics primary hyperparathyroidism and is separated by a low urinary calcium excretion; surgery does not help. Low magnesium blocks PTH release and action and causes a functional hypoparathyroidism that will not correct until magnesium is replaced. In pseudohypoparathyroidism the tissues resist PTH, so calcium is low with a high PTH.",
  },
  normal: {
    beginner: "When blood calcium dips, the parathyroid glands release their hormone. It takes calcium from bone, tells the kidneys to keep calcium and lose phosphate, and switches on vitamin D so the gut absorbs more.",
    student:
      "Chief cells sense ionised calcium through the calcium-sensing receptor. PTH increases bone resorption, distal tubular calcium reabsorption and phosphate excretion, and stimulates renal 1-alpha-hydroxylation of vitamin D, which raises gut absorption of calcium and phosphate.",
    advanced: "About half of plasma calcium is ionised and active; the rest is bound, mainly to albumin, hence adjusted calcium. Alkalosis increases binding and lowers ionised calcium without changing the total.",
  },
  keyPoints: [
    "High calcium with PTH that is not suppressed: primary hyperparathyroidism.",
    "High PTH with low or normal calcium: secondary, from kidney disease or vitamin D deficiency.",
    "Low calcium, high phosphate, low PTH: hypoparathyroidism, usually after neck surgery.",
    "Check urinary calcium to exclude familial hypocalciuric hypercalcaemia before surgery.",
    "Tetany, seizures or a long QT with low calcium: intravenous calcium gluconate.",
  ],
  mechanism: [
    {
      id: "adenoma",
      kind: "trigger",
      label: "Parathyroid adenoma or hyperplasia",
      why: {
        beginner: "A benign overgrowth of one gland, most often in women after the menopause.",
        student: "A single adenoma in most; four-gland hyperplasia in a minority, sometimes as part of multiple endocrine neoplasia type 1 or 2A; carcinoma is rare.",
      },
      claims: ["EN-PTH-010"],
    },
    {
      id: "pth",
      kind: "process",
      label: "PTH secreted despite high calcium",
      from: [{ id: "adenoma", verb: "resets the calcium sensor, so", type: "causes" }],
      why: {
        beginner: "The overgrown gland ignores the signal that there is already plenty of calcium.",
        student: "The set point of the calcium-sensing receptor is shifted and cell mass is increased, so secretion continues at calcium levels that should suppress it.",
      },
      claims: ["EN-PTH-010"],
    },
    {
      id: "actions",
      kind: "process",
      label: "Bone resorption, renal calcium retention, phosphate loss",
      from: [{ id: "pth", verb: "acts on bone, kidney and gut, causing", type: "causes" }],
      predict: "PTH makes the kidney hold on to calcium. Why, then, is there too much calcium in the urine?",
      why: {
        beginner: "Calcium is taken from bone and absorbed from food, and phosphate is lost in the urine.",
        student: "Osteoclast activity rises, tubular calcium reabsorption and calcitriol synthesis increase, and phosphate reabsorption falls. The filtered calcium load is so high that urinary calcium still rises.",
      },
      claims: ["EN-PTH-010"],
    },
    {
      id: "highca",
      kind: "lab",
      label: "Raised calcium, low phosphate, PTH raised or inappropriately normal",
      from: [{ id: "actions", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "The blood shows high calcium and a hormone level that has not switched off.",
        student: "Any detectable PTH in the upper half of the range with hypercalcaemia is inappropriate. Alkaline phosphatase may be raised when bone turnover is high.",
      },
      claims: ["EN-PTH-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Thirst, polyuria, constipation, fatigue, low mood",
      from: [{ id: "highca", verb: "dulls nerve and muscle and impairs urine concentration, causing", type: "causes" }],
      why: {
        beginner: "High calcium slows the gut and the mind and makes the kidneys pass too much water. Many people have no symptoms at all.",
        student: "Hypercalcaemia reduces neuromuscular excitability and causes nephrogenic diabetes insipidus. Most cases are found incidentally on routine bloods.",
      },
      claims: ["EN-PTH-010"],
    },
    {
      id: "endorgan",
      kind: "complication",
      label: "Kidney stones, osteoporosis and fragility fractures",
      from: [{ id: "actions", verb: "over years leads to", type: "risk" }],
      why: {
        beginner: "Calcium-laden urine forms stones and bones that keep giving up calcium become thin.",
        student: "Hypercalciuria causes stones and nephrocalcinosis. Bone loss is mainly cortical (distal forearm); subperiosteal resorption and brown tumours are now rare.",
      },
      claims: ["EN-PTH-010"],
    },
    {
      id: "loss",
      kind: "trigger",
      label: "Parathyroid tissue removed or destroyed",
      why: {
        beginner: "The glands are tiny and share a blood supply with the thyroid, so they can be damaged in neck operations. Less often the immune system destroys them or they never formed.",
        student: "Thyroid or parathyroid surgery is the commonest cause; others are autoimmune disease, DiGeorge syndrome (22q11 deletion), infiltration, and low magnesium, which blocks PTH release.",
      },
      claims: ["EN-PTH-010"],
    },
    {
      id: "lowca",
      kind: "lab",
      label: "Low calcium, high phosphate, low PTH",
      from: [{ id: "loss", verb: "removes PTH, shown as", type: "reveals" }],
      why: {
        beginner: "Without the hormone, calcium is not taken from bone or kept by the kidney, and phosphate builds up.",
        student: "Reduced bone resorption, renal calcium loss, phosphate retention and low calcitriol. A PTH that is low or normal with hypocalcaemia is inappropriate.",
      },
      claims: ["EN-PTH-010"],
    },
    {
      id: "tetany",
      kind: "sign",
      label: "Tingling, carpopedal spasm, seizures, long QT",
      from: [{ id: "lowca", verb: "makes nerve and muscle membranes over-excitable, causing", type: "causes" }],
      why: {
        beginner: "Low calcium makes nerves fire too easily: pins and needles round the mouth and in the fingers, cramps, and spasm of the hands.",
        student: "Low ionised calcium lowers the threshold for depolarisation: perioral paraesthesia, tetany, Chvostek and Trousseau signs, laryngospasm, seizures and QT prolongation.",
      },
      claims: ["EN-PTH-010"],
    },
  ],
  mindMap: [
    { label: "Hyperparathyroidism", items: ["Primary: adenoma, high calcium", "Secondary: kidney disease or low vitamin D, calcium low or normal", "Tertiary: autonomous after long secondary disease"] },
    { label: "High calcium features", items: ["Kidney stones", "Bone pain and fractures", "Abdominal pain and constipation", "Low mood and poor concentration", "Thirst and polyuria", "Short QT interval"] },
    { label: "Low calcium features", items: ["Perioral tingling", "Cramps and carpopedal spasm", "Chvostek sign", "Trousseau sign", "Seizures", "Long QT interval"] },
    { label: "Causes of hypoparathyroidism", items: ["Neck surgery", "Autoimmune", "DiGeorge syndrome", "Low magnesium", "Infiltration"] },
    { label: "Treatment", items: ["Parathyroidectomy", "Cinacalcet", "Bisphosphonate for bone", "Intravenous calcium gluconate", "Calcium with alfacalcidol"] },
  ],
  presentation: {
    symptoms: [
      { text: "Often none: raised calcium on a routine blood test", node: "highca", presents: ["incidental-findings"] },
      { text: "Thirst, passing a lot of urine, constipation, abdominal pain", node: "symptoms", presents: ["polydipsia-thirst", "constipation-presentation", "abdominal-pain"] },
      { text: "Tiredness, low mood, poor concentration", node: "symptoms", presents: ["fatigue", "altered-mood"] },
      { text: "Loin pain from a kidney stone; bone pain or a low-impact fracture", node: "endorgan", presents: ["loin-pain", "bone-pain"] },
      { text: "Hypoparathyroidism: tingling round the mouth and in the fingers, muscle cramps", node: "tetany", presents: ["altered-sensation-numbness-and-tingling", "muscle-pain-myalgia"] },
    ],
    signs: [
      { text: "Usually no signs in primary hyperparathyroidism; a palpable neck mass suggests carcinoma", node: "adenoma" },
      { text: "Chvostek sign (facial twitch on tapping the facial nerve) and Trousseau sign (carpal spasm with an inflated cuff)", node: "tetany" },
      { text: "Seizures or stridor from laryngospasm in severe hypocalcaemia", node: "tetany", presents: ["fits-seizures", "stridor"] },
      { text: "A recent neck scar", node: "loss" },
    ],
    labs: [
      { text: "Hyperparathyroidism: raised adjusted calcium, low phosphate, PTH not suppressed", node: "highca", presents: ["electrolyte-abnormalities"] },
      { text: "Hypoparathyroidism: low adjusted calcium, raised phosphate, low or inappropriately normal PTH", node: "lowca" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Adjusted serum calcium (repeated), phosphate, PTH, vitamin D, magnesium and renal function",
        shows: {
          beginner: "Whether calcium is truly high or low and whether the parathyroid hormone is behaving as it should.",
          student: "Calcium and PTH read together give the diagnosis. Vitamin D deficiency and kidney disease point to secondary hyperparathyroidism; a low magnesium explains a low PTH.",
        },
        node: "highca",
        claims: ["EN-PTH-001", "EN-PTH-020"],
      },
      { test: "ECG in significant hypercalcaemia or hypocalcaemia", shows: "A short QT interval with high calcium and a prolonged QT with low calcium.", node: "tetany", claims: ["EN-PTH-020"] },
    ],
    confirmatory: [
      { test: "Urinary calcium excretion (calcium to creatinine clearance ratio)", shows: "A low value suggests familial hypocalciuric hypercalcaemia, which does not need surgery.", node: "highca", claims: ["EN-PTH-001"] },
      { test: "DXA scan and renal tract imaging", shows: "Osteoporosis and stones or nephrocalcinosis: end-organ damage that favours surgery.", node: "endorgan", claims: ["EN-PTH-001"] },
    ],
    definitive: [
      { test: "Neck ultrasound and sestamibi scan once surgery is planned", shows: "Which gland is abnormal, to guide the operation. Imaging localises; it does not make the diagnosis.", node: "adenoma", claims: ["EN-PTH-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Severe or symptomatic hypercalcaemia (above about 3.5 mmol/L): admit, intravenous 0.9% sodium chloride, then an intravenous bisphosphonate", claims: ["EN-PTH-020"] },
      { action: "Symptomatic hypocalcaemia (tetany, seizures, laryngospasm, long QT): intravenous calcium gluconate 10% given slowly with cardiac monitoring, then an infusion; correct low magnesium", claims: ["EN-PTH-020"] },
    ],
    firstLine: [
      { action: "Primary hyperparathyroidism: refer for parathyroidectomy when there are symptoms, stones, osteoporosis or fragility fracture, or a calcium of 2.85 mmol/L or above; consider it for others", claims: ["EN-PTH-001"] },
      { action: "If not for surgery: monitor calcium, renal function and bone density; keep well hydrated, replace vitamin D if deficient, avoid thiazides", claims: ["EN-PTH-001", "EN-PTH-020"] },
    ],
    definitive: [
      { action: "Hypoparathyroidism: oral calcium with an active vitamin D analogue (alfacalcidol or calcitriol), aiming for a calcium in the low-normal range", claims: ["EN-PTH-020"] },
      { action: "Secondary hyperparathyroidism: treat the cause (replace vitamin D; in kidney disease control phosphate and use active vitamin D under renal team guidance)", claims: ["EN-PTH-020"] },
    ],
    escalation: [
      { action: "Cinacalcet to lower calcium when surgery is declined or unsuitable, and a bisphosphonate to reduce fracture risk", claims: ["EN-PTH-001"] },
      { action: "After parathyroidectomy check calcium closely: a fall with tingling suggests hungry bone syndrome or hypoparathyroidism. Tertiary hyperparathyroidism is referred for surgery", claims: ["EN-PTH-020"] },
    ],
  },
  reasoning: [
    { answer: "PTH raises blood calcium through bone, kidney and vitamin D, and is switched off by calcium." },
    { answer: "An adenoma secretes PTH regardless of calcium; loss of the glands leaves no PTH at all." },
    { answer: "Excess causes hypercalcaemia, stones and bone loss; deficiency causes hypocalcaemia and neuromuscular irritability." },
    { answer: "High calcium found incidentally or with stones, fractures and low mood; low calcium with tingling, cramps and spasm after neck surgery." },
    { answer: "Malignancy, familial hypocalciuric hypercalcaemia, thiazides and lithium for high calcium; vitamin D deficiency, kidney disease and low magnesium for low calcium." },
    { answer: "Calcium above about 3.5 mmol/L, confusion or arrhythmia; and tetany, laryngospasm, seizures or a long QT with low calcium." },
    { answer: "Cure primary disease with surgery when it is causing harm; replace calcium and active vitamin D when PTH is absent." },
    { answer: "A suppressed PTH with high calcium means look for cancer; a low urinary calcium means no surgery." },
  ],
  twist: {
    change: "The same calcium of 2.84 mmol/L is found in a 62-year-old woman with weight loss and back pain, but her PTH is undetectable.",
    consequence: "The parathyroids are responding normally to a calcium load from elsewhere. Malignancy (bone metastases, myeloma or PTH-related peptide from a solid tumour) must be sought; this is not hyperparathyroidism and parathyroid surgery has no place.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why phosphate is low in primary hyperparathyroidism but high in hypoparathyroidism.",
      prompt: "What does PTH do to phosphate in the kidney?",
      keyPoints: ["PTH reduces proximal tubular phosphate reabsorption", "Excess PTH causes phosphaturia and low phosphate", "No PTH means phosphate is retained", "Calcium and phosphate move in opposite directions in parathyroid disease"],
      model: "PTH inhibits phosphate reabsorption in the proximal tubule. With excess PTH more phosphate is lost in urine and plasma phosphate falls while calcium rises. Without PTH phosphate is retained and rises while calcium falls. Opposite movement of calcium and phosphate points to the parathyroids.",
      rule: "PTH: calcium up, phosphate down.",
    },
    q2: {
      kind: "recognition",
      stem: "The evening after a total thyroidectomy a woman reports tingling round her lips and in her fingers. When the nurse inflates a blood pressure cuff her hand cramps into a claw.",
      prompt: "What has happened and what should be checked at once?",
      keyPoints: ["Recent neck surgery", "Perioral and finger paraesthesia", "Trousseau sign", "Adjusted calcium and ECG"],
      model: "Acute hypocalcaemia from hypoparathyroidism: the parathyroid glands have been removed, bruised or deprived of their blood supply. Check adjusted calcium urgently and record an ECG for QT prolongation; she is likely to need intravenous calcium.",
      answerLabel: "Post-surgical hypoparathyroidism",
      rule: "Tingling after neck surgery is low calcium until proved otherwise.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old man has a mildly raised calcium and a PTH in the upper part of the reference range. He has no symptoms. His mother and sister have 'slightly high calcium' and have never been unwell.",
      lead: "Which test is most useful before referring for parathyroid surgery?",
      options: [
        { text: "Urinary calcium to creatinine clearance ratio", why: "Correct. A low ratio indicates familial hypocalciuric hypercalcaemia, where surgery is of no benefit." },
        { text: "Sestamibi scan", why: "Localises a gland before surgery; it does not distinguish the two conditions.", errorType: "sequencing" },
        { text: "Serum calcitonin", why: "A marker of medullary thyroid cancer, not a test of calcium regulation.", errorType: "knowledge" },
        { text: "PTH-related peptide", why: "Relevant to malignancy, where PTH would be suppressed.", errorType: "discrimination" },
        { text: "Bone biopsy", why: "Not part of the assessment.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Familial hypocalciuric hypercalcaemia is a benign autosomal dominant condition of the calcium-sensing receptor. Biochemistry resembles primary hyperparathyroidism except that urinary calcium is low.",
      rule: "Family of mild high calcium: measure urine calcium first.",
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old woman has a generalised seizure on the ward two days after thyroid surgery. Adjusted calcium is 1.62 mmol/L and the ECG shows a prolonged QT interval.",
      lead: "What is the most appropriate immediate treatment?",
      options: [
        { text: "Intravenous calcium gluconate with cardiac monitoring", why: "Correct. Severe symptomatic hypocalcaemia is an emergency." },
        { text: "Oral calcium carbonate", why: "Too slow for seizures and QT prolongation.", errorType: "threshold" },
        { text: "Oral colecalciferol", why: "Needs PTH-dependent activation and takes days to act.", errorType: "mechanism" },
        { text: "Intravenous bisphosphonate", why: "Lowers calcium; used for hypercalcaemia.", errorType: "reading" },
        { text: "Long-term antiepileptic medicine", why: "The seizure is provoked by low calcium; correct the cause.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Give intravenous calcium gluconate slowly with monitoring, follow with an infusion, check and correct magnesium, and start oral calcium with an active vitamin D analogue.",
      rule: "Low calcium with seizures or long QT: calcium into a vein.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A man with long-standing chronic kidney disease has a calcium of 2.08 mmol/L (low), a raised phosphate and a PTH five times the upper limit of normal.",
      lead: "Which diagnosis fits?",
      options: [
        { text: "Secondary hyperparathyroidism", why: "Correct. The glands are responding appropriately to low calcium and high phosphate." },
        { text: "Primary hyperparathyroidism", why: "Calcium would be high and phosphate low.", errorType: "discrimination" },
        { text: "Tertiary hyperparathyroidism", why: "Calcium would be high because secretion has become autonomous.", errorType: "discrimination" },
        { text: "Hypoparathyroidism", why: "PTH would be low.", errorType: "reading" },
        { text: "Familial hypocalciuric hypercalcaemia", why: "Calcium would be raised.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "In kidney disease phosphate is retained and calcitriol falls, lowering calcium and driving PTH up. If the glands later secrete autonomously and calcium becomes high, that is tertiary disease.",
      rule: "High PTH: read the calcium to name the type.",
    },
  },
  levels: {
    "Parathyroid adenoma or hyperplasia": { beginner: "An overgrown parathyroid gland" },
    "PTH secreted despite high calcium": { beginner: "The hormone will not switch off" },
    "Bone resorption, renal calcium retention, phosphate loss": { beginner: "Calcium taken from bone, phosphate lost" },
    "Raised calcium, low phosphate, PTH raised or inappropriately normal": { beginner: "High calcium on blood tests" },
    "Thirst, polyuria, constipation, fatigue, low mood": { beginner: "Thirsty, constipated, tired and low" },
    "Kidney stones, osteoporosis and fragility fractures": { beginner: "Stones and thin bones" },
    "Parathyroid tissue removed or destroyed": { beginner: "The glands are lost" },
    "Low calcium, high phosphate, low PTH": { beginner: "Low calcium on blood tests" },
    "Tingling, carpopedal spasm, seizures, long QT": { beginner: "Tingling, cramps and spasms" },
  },
  enquiry: {
    opening: "Most people with primary hyperparathyroidism today feel well and are found by a routine blood test, which makes the decision to operate less obvious than it once was.",
    questions: [
      {
        question: "Should people with mild primary hyperparathyroidism and no symptoms have surgery?",
        status: "debated",
        answer: {
          beginner: "An operation cures the condition, but many people with a slightly high calcium stay well for years. Doctors weigh age, bone strength, the kidneys and the person's own wishes.",
          student: "Surgery improves bone density and removes the risk of stones, and is advised when there is end-organ damage, younger age or a higher calcium. For mild disease without these, monitoring is a reasonable alternative; a proportion progress over time and are then referred.",
          advanced: "Whether surgery improves quality of life, mood, cognition or cardiovascular outcomes in mild disease is uncertain: observational studies suggest benefit, randomised trials have shown small or no differences.",
        },
        discriminate: "Long-term randomised follow-up reporting fractures and cardiovascular events would answer the question.",
        limits: "Trials are small and many observed patients cross over to surgery.",
        claims: ["EN-PTH-020"],
      },
      {
        question: "Why does a low magnesium cause a low calcium that will not correct?",
        status: "established",
        answer: {
          beginner: "The parathyroid glands need magnesium to release their hormone, so when magnesium is very low the body behaves as if the glands were missing.",
          student: "Severe hypomagnesaemia impairs PTH secretion and causes resistance to its action. Calcium replacement alone fails until magnesium is restored. Causes include alcohol excess, diarrhoea, diuretics and proton pump inhibitors.",
        },
        discriminate: "PTH is low or inappropriately normal and rises promptly once magnesium is replaced.",
        limits: "Serum magnesium reflects total body stores poorly.",
        claims: ["EN-PTH-010"],
      },
    ],
  },
  sources: [S.ng132, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-PTH-010", text: "Actions of PTH on bone, kidney and vitamin D; the calcium-sensing receptor; primary, secondary and tertiary hyperparathyroidism and their biochemistry; clinical effects of hypercalcaemia and end-organ damage; causes and biochemistry of hypoparathyroidism; neuromuscular features of hypocalcaemia; familial hypocalciuric hypercalcaemia, pseudohypoparathyroidism and the effect of low magnesium. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-PTH-001", text: "NICE NG132: measure albumin-adjusted calcium for symptoms of hypercalcaemia, osteoporosis or fragility fracture, a renal stone or an incidental calcium of 2.6 mmol/L or above; do not measure ionised calcium; repeat a result of 2.6 or above (or 2.5 or above with features). Measure PTH with a concurrent calcium if calcium is 2.6 or above twice, or 2.5 or above twice with suspicion; seek specialist advice if PTH is above the midpoint of the reference range, or below the midpoint with calcium 2.6 or above; a PTH below the reference range points to another cause such as malignancy. In secondary care measure vitamin D and replace if needed, exclude familial hypocalciuric hypercalcaemia by urinary calcium excretion, and do eGFR, DXA of spine, radius and hip, and renal tract ultrasound. Refer for surgery if there are symptoms, end-organ disease (stones, fragility fracture, osteoporosis) or calcium of 2.85 mmol/L or above; consider it for others. Preoperative imaging is usually ultrasound then sestamibi; proceed with 4-gland exploration even if imaging finds no adenoma. Consider cinacalcet if surgery fails, is unsuitable or declined and calcium is 2.85 or above with symptoms or 3.0 or above; consider a bisphosphonate for fracture risk but not for the chronic hypercalcaemia.", source: "nice-ng132", locator: "Recommendations 1.1 to 1.5", review: "unreviewed" },
    { id: "EN-PTH-020", text: "Magnesium and renal function alongside calcium; ECG; monitoring details when surgery is not done; emergency treatment of severe hypercalcaemia and of symptomatic hypocalcaemia; long-term calcium and active vitamin D in hypoparathyroidism; treatment of secondary and tertiary disease; post-operative calcium monitoring. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
