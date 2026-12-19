import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acromegaly. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const acromegaly: TopicPage = {
  slug: "acromegaly",
  vignette: {
    text:
      "A 46-year-old lorry driver sees his GP about tingling in both hands at night. He mentions that his wedding ring had to be cut off last year and that he has gone up two shoe sizes since his thirties. His partner says he snores loudly and sweats through his shirts. An old driving licence photograph shows a noticeably finer jaw and nose. His blood pressure is 158/96 mmHg.",
    question: "What single hormone excess could explain the hands, the feet, the face, the sweating and the snoring?",
    reveal:
      "Growth hormone excess from a pituitary tumour. In an adult the long bones can no longer lengthen, so the excess thickens soft tissue and widens bone instead: larger hands, feet and jaw, a thick tongue that obstructs the airway in sleep, and swollen tissue that squeezes the median nerve. The screening test is serum IGF-1; the diagnosis is confirmed when growth hormone fails to fall during an oral glucose tolerance test, followed by pituitary MRI.",
  },
  summary: {
    beginner:
      "A small, non-cancerous lump in the pituitary gland at the base of the brain makes too much growth hormone. In an adult this slowly enlarges the hands, feet, jaw and tongue over years, so slowly that the person and their family often do not notice. It also raises blood pressure and blood sugar. Surgery to remove the lump is the main treatment.",
    student:
      "Acromegaly is growth hormone (GH) excess in adults, almost always from a pituitary somatotroph adenoma. GH acts largely through insulin-like growth factor 1 (IGF-1) made in the liver. Features: enlarging hands and feet, coarse facial features, prognathism, macroglossia, sweating, carpal tunnel syndrome, obstructive sleep apnoea, hypertension, impaired glucose tolerance and tumour effects (headache, bitemporal hemianopia, hypopituitarism). Screen with serum IGF-1; confirm with failure of GH to suppress during an oral glucose tolerance test (OGTT); then pituitary MRI, visual fields and the other pituitary hormones. First line is trans-sphenoidal surgery; somatostatin analogues, a GH receptor antagonist (pegvisomant), dopamine agonists and radiotherapy are used when surgery does not cure.",
    advanced:
      "A random GH is unhelpful because secretion is pulsatile and rises with stress, sleep and fasting; IGF-1 integrates GH exposure over days. Glucose normally suppresses GH through somatostatin, and an autonomous adenoma escapes this. Excess mortality is mainly cardiovascular and respiratory and falls towards the population rate when GH and IGF-1 are controlled, but established bony change does not reverse. Excess before the epiphyses fuse causes gigantism instead. Rarely the cause is ectopic GH-releasing hormone, or a familial syndrome such as multiple endocrine neoplasia type 1.",
  },
  normal: {
    beginner:
      "The pituitary releases growth hormone in bursts, mostly during sleep. In children it makes bones grow longer. In adults it helps maintain muscle, bone and the balance of sugar and fat.",
    student:
      "Hypothalamic GH-releasing hormone stimulates and somatostatin inhibits pituitary GH release. GH stimulates hepatic IGF-1, which mediates most growth effects and feeds back on the hypothalamus and pituitary. GH itself opposes insulin, raising glucose and promoting lipolysis.",
    advanced:
      "GH is secreted in pulses with very low troughs, so a single value says little. Ghrelin, sleep, exercise, amino acids and hypoglycaemia stimulate release; glucose and IGF-1 suppress it.",
  },
  keyPoints: [
    "Slow change in hands, feet and face with sweating, snoring and carpal tunnel syndrome: think acromegaly; compare old photographs.",
    "Screen with IGF-1, not a random growth hormone.",
    "Confirm with an oral glucose tolerance test: growth hormone fails to suppress.",
    "Pituitary MRI, formal visual fields and a full pituitary hormone profile follow the biochemical diagnosis.",
    "Trans-sphenoidal surgery is first line; medical treatment and radiotherapy are for residual disease.",
    "Look for and treat hypertension, diabetes, sleep apnoea, cardiomyopathy and colonic polyps.",
  ],
  mechanism: [
    {
      id: "adenoma",
      kind: "trigger",
      label: "Pituitary somatotroph adenoma",
      why: {
        beginner: "A benign lump grows from the pituitary cells that make growth hormone.",
        student: "A benign monoclonal tumour of somatotrophs, usually a macroadenoma by the time of diagnosis because the onset is so gradual.",
      },
      claims: ["EN-ACRO-010"],
    },
    {
      id: "gh",
      kind: "process",
      label: "Autonomous growth hormone secretion",
      from: [{ id: "adenoma", verb: "secretes", type: "causes" }],
      why: {
        beginner: "The lump ignores the body's signals to stop and keeps releasing growth hormone.",
        student: "Secretion escapes somatostatin and IGF-1 feedback, so GH is no longer switched off by glucose.",
      },
      claims: ["EN-ACRO-010"],
    },
    {
      id: "igf",
      kind: "lab",
      label: "Raised IGF-1; GH not suppressed by glucose",
      from: [{ id: "gh", verb: "drives the liver to make", type: "reveals" }],
      predict: "Growth hormone is released in pulses. Which blood test would reflect the average exposure over days?",
      why: {
        beginner: "The liver turns the growth hormone signal into a steadier hormone called IGF-1, which is easier to measure.",
        student: "IGF-1 has a long half-life and reflects integrated GH secretion. In the OGTT a normal pituitary suppresses GH; an adenoma does not.",
      },
      claims: ["EN-ACRO-010"],
    },
    {
      id: "growth",
      kind: "sign",
      label: "Soft tissue and bony overgrowth",
      from: [{ id: "igf", verb: "stimulates", type: "causes" }],
      why: {
        beginner: "Bones widen and soft tissue thickens, so hands, feet, jaw, nose and tongue get bigger.",
        student: "Spade-like hands, wide feet, frontal bossing, prognathism with widely spaced teeth, macroglossia, thick oily skin and sweating. Fused epiphyses prevent any gain in height.",
      },
      claims: ["EN-ACRO-010"],
    },
    {
      id: "compress",
      kind: "symptom",
      label: "Carpal tunnel syndrome, snoring and joint pain",
      from: [{ id: "growth", verb: "crowds nerves, airway and joints, causing", type: "causes" }],
      why: {
        beginner: "Swollen tissue squeezes the nerve at the wrist, narrows the throat during sleep and wears the joints.",
        student: "Median nerve compression, obstructive sleep apnoea from macroglossia and pharyngeal soft tissue, and arthropathy from cartilage overgrowth.",
      },
      claims: ["EN-ACRO-010"],
    },
    {
      id: "metabolic",
      kind: "complication",
      label: "Diabetes, hypertension and cardiomyopathy",
      from: [{ id: "gh", verb: "opposes insulin and retains sodium, causing", type: "causes" }],
      why: {
        beginner: "Growth hormone works against insulin and makes the body hold salt, so sugar and blood pressure rise and the heart muscle thickens.",
        student: "Insulin resistance, sodium retention and direct myocardial effects produce impaired glucose tolerance or diabetes, hypertension, left ventricular hypertrophy and later heart failure.",
      },
      claims: ["EN-ACRO-010"],
    },
    {
      id: "mass",
      kind: "symptom",
      label: "Headache and bitemporal visual field loss",
      from: [{ id: "adenoma", verb: "enlarges and presses on the optic chiasm, causing", type: "causes" }],
      why: {
        beginner: "The lump sits just under the crossing of the eye nerves, so as it grows the outer half of vision on each side fades.",
        student: "Suprasellar extension compresses the decussating nasal fibres at the chiasm, giving bitemporal hemianopia, often upper quadrants first.",
      },
      claims: ["EN-ACRO-010"],
    },
    {
      id: "hypopit",
      kind: "complication",
      label: "Hypopituitarism",
      from: [{ id: "adenoma", verb: "compresses normal gland, causing", type: "risk" }],
      why: "Gonadotrophins are often lost first (low libido, amenorrhoea, erectile dysfunction); stalk compression can raise prolactin modestly, and some adenomas co-secrete prolactin.",
      claims: ["EN-ACRO-010"],
    },
    {
      id: "colon",
      kind: "complication",
      label: "Colonic polyps and cancer risk",
      from: [{ id: "igf", verb: "promotes epithelial growth, raising", type: "risk" }],
      why: "Colonic polyps are more common in acromegaly, which is why colonoscopy is part of standard UK follow-up.",
      uncertain: true,
      claims: ["EN-ACRO-010"],
    },
  ],
  mindMap: [
    { label: "Appearance", items: ["Large hands and feet", "Coarse facial features", "Prognathism", "Macroglossia", "Spaced teeth", "Thick oily skin", "Sweating"] },
    { label: "Tumour effects", items: ["Headache", "Bitemporal hemianopia", "Hypopituitarism", "Raised prolactin"] },
    { label: "Complications", items: ["Hypertension", "Diabetes", "Cardiomyopathy", "Obstructive sleep apnoea", "Carpal tunnel syndrome", "Arthropathy", "Colonic polyps"] },
    { label: "Tests", items: ["IGF-1", "OGTT with growth hormone", "Pituitary MRI", "Visual fields", "Pituitary profile"] },
    { label: "Treatment", items: ["Trans-sphenoidal surgery", "Somatostatin analogue", "Pegvisomant", "Dopamine agonist", "Radiotherapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Rings, gloves or shoes no longer fit", node: "growth", claims: ["EN-ACRO-010"] },
      { text: "Excessive sweating and oily skin", node: "growth" },
      { text: "Tingling in the hands at night", node: "compress", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Loud snoring and daytime sleepiness", node: "compress", presents: ["snoring"] },
      { text: "Joint pain", node: "compress", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Headache", node: "mass", presents: ["headache"] },
      { text: "Loss of peripheral vision", node: "mass", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Low libido, erectile dysfunction or absent periods", node: "hypopit", presents: ["amenorrhoea", "sexual-dysfunction"] },
    ],
    signs: [
      { text: "Large, doughy hands; wide feet", node: "growth" },
      { text: "Prominent brow, large nose, protruding lower jaw, gaps between the teeth, large tongue", node: "growth" },
      { text: "Bitemporal hemianopia on confrontation", node: "mass" },
      { text: "Raised blood pressure", node: "metabolic", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Raised IGF-1 for age and sex", node: "igf" },
      { text: "Raised glucose or HbA1c", node: "metabolic" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Serum IGF-1",
        shows: {
          beginner: "A steady marker of how much growth hormone the body has seen. It is high in acromegaly.",
          student: "Screening test of choice, interpreted against age- and sex-specific ranges. A random GH is not useful because secretion is pulsatile.",
        },
        node: "igf",
        claims: ["EN-ACRO-020"],
      },
      { test: "Glucose or HbA1c, blood pressure, ECG", shows: "Metabolic and cardiovascular complications present at diagnosis.", node: "metabolic", claims: ["EN-ACRO-020"] },
    ],
    confirmatory: [
      {
        test: "Oral glucose tolerance test with growth hormone measurements",
        shows: {
          beginner: "A sugar drink normally switches growth hormone off. In acromegaly it stays on.",
          student: "Failure of GH to suppress after a glucose load confirms autonomous secretion; a paradoxical rise may occur. The test also shows glucose intolerance.",
        },
        node: "igf",
        claims: ["EN-ACRO-020"],
      },
    ],
    definitive: [
      { test: "Pituitary MRI with contrast", shows: "Locates the adenoma and shows its size and any extension towards the chiasm or cavernous sinus.", node: "adenoma", claims: ["EN-ACRO-020"] },
      { test: "Formal visual field testing and a full pituitary hormone profile", shows: "Chiasmal compression and any deficiency of cortisol, thyroid or sex hormones, with prolactin.", node: "mass", claims: ["EN-ACRO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer to an endocrine service with a pituitary multidisciplinary team; urgent assessment if vision is affected", claims: ["EN-ACRO-020"] },
      { action: "Replace any deficient pituitary hormones, cortisol first", claims: ["EN-ACRO-020"] },
    ],
    firstLine: [
      { action: "Trans-sphenoidal surgery to remove the adenoma", detail: "Often curative for small tumours; larger or invasive tumours are debulked and frequently need further treatment.", claims: ["EN-ACRO-020"] },
    ],
    definitive: [
      { action: "Persistent disease after surgery: somatostatin analogue (octreotide or lanreotide)", detail: "Reduces GH secretion and may shrink the tumour. Common adverse effects are gastrointestinal upset and gallstones.", claims: ["EN-ACRO-020"] },
      { action: "Pegvisomant (a GH receptor antagonist) or a dopamine agonist such as cabergoline in selected patients", detail: "Pegvisomant normalises IGF-1 but does not lower GH or shrink the tumour, so IGF-1 is the marker to follow.", claims: ["EN-ACRO-020"] },
      { action: "Pituitary radiotherapy for residual or recurrent tumour", detail: "Slow to work and carries a long-term risk of hypopituitarism.", claims: ["EN-ACRO-020"] },
    ],
    escalation: [
      { action: "Long-term follow-up: IGF-1, pituitary function, blood pressure, glucose, sleep apnoea assessment, echocardiography where indicated and colonoscopy screening", claims: ["EN-ACRO-020"] },
    ],
  },
  reasoning: [
    { answer: "Growth hormone is released in pulses, acts mainly through IGF-1 from the liver, and is switched off by glucose and by IGF-1 feedback." },
    { answer: "A pituitary adenoma secretes growth hormone autonomously, so IGF-1 stays high and glucose no longer suppresses GH." },
    { answer: "Soft tissue and bone overgrow, insulin is opposed and sodium retained, and the enlarging tumour presses on the chiasm and the normal gland." },
    { answer: "Very gradual change in hands, feet and face with sweating, snoring, carpal tunnel syndrome, headache and sometimes visual field loss." },
    { answer: "Familial coarse features, hypothyroidism, obesity with sleep apnoea, isolated carpal tunnel syndrome, and pachydermoperiostosis are the main alternatives; IGF-1 separates them." },
    { answer: "Visual field loss, sudden severe headache with visual loss or collapse (pituitary apoplexy), and features of cortisol deficiency need urgent action." },
    { answer: "Remove the source by surgery, control residual hormone excess medically or with radiotherapy, replace missing hormones and treat the complications." },
    { answer: "Residual tumour or a raised IGF-1 after surgery moves the plan to medical treatment; an invasive macroadenoma makes surgical cure less likely." },
  ],
  twist: {
    change: "The same man develops a sudden, severe headache with vomiting, double vision and a rapid fall in vision.",
    consequence: "This is pituitary apoplexy (haemorrhage or infarction of the adenoma) until proven otherwise: urgent imaging, intravenous hydrocortisone because acute cortisol deficiency is the immediate danger, and urgent neurosurgical and endocrine review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why acromegaly is screened for with IGF-1 and confirmed with a glucose tolerance test, not with a single growth hormone level.",
      prompt: "Think about how growth hormone is normally released and switched off.",
      keyPoints: ["GH secretion is pulsatile", "A random value can be high in health or low in disease", "IGF-1 reflects average GH exposure", "Glucose normally suppresses GH", "An adenoma fails to suppress"],
      model: "Growth hormone is released in pulses and rises with stress, sleep and fasting, so one sample cannot separate health from disease. IGF-1 is made in the liver in response to GH, has a long half-life and reflects exposure over days. A glucose load normally suppresses GH through somatostatin; an autonomous adenoma does not respond, so GH stays measurable.",
      rule: "Pulsatile hormone: measure its stable product, then try to suppress it.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old woman has new type 2 diabetes, hypertension, bilateral carpal tunnel syndrome and says her shoes and rings have become too small.",
      prompt: "What is the likely unifying diagnosis and the first test?",
      keyPoints: ["Several common conditions with one cause", "Change in hand and foot size", "Acromegaly", "Serum IGF-1"],
      model: "Acromegaly. Diabetes, hypertension and carpal tunnel syndrome are each common, but together with enlarging hands and feet they point to growth hormone excess. Measure serum IGF-1.",
      answerLabel: "Acromegaly; IGF-1",
      rule: "Bigger rings and shoes in an adult: check IGF-1.",
    },
    q3: {
      kind: "investigation",
      stem: "A 44-year-old man has coarse facial features, large hands and a raised IGF-1.",
      lead: "Which test confirms the diagnosis?",
      options: [
        { text: "Oral glucose tolerance test with growth hormone measurements", why: "Correct. Failure of GH to suppress after glucose confirms autonomous secretion." },
        { text: "Random serum growth hormone", why: "Pulsatile secretion makes a single value unreliable.", errorType: "knowledge" },
        { text: "Insulin tolerance test", why: "This stimulation test looks for GH or cortisol deficiency, not excess.", errorType: "mechanism" },
        { text: "Overnight dexamethasone suppression test", why: "This tests for cortisol excess.", errorType: "discrimination" },
        { text: "Pituitary MRI", why: "Imaging follows biochemical confirmation; small incidental pituitary lesions are common.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Confirm hormone excess biochemically before imaging: suppression tests for suspected excess, stimulation tests for suspected deficiency.",
      rule: "Too much: suppress. Too little: stimulate.",
    },
    q4: {
      kind: "management",
      stem: "A 39-year-old woman has confirmed acromegaly and a pituitary macroadenoma touching the optic chiasm. She is fit for surgery.",
      lead: "What is the first-line treatment?",
      options: [
        { text: "Trans-sphenoidal surgery", why: "Correct. Surgery is first line and decompresses the chiasm." },
        { text: "Pituitary radiotherapy", why: "Slow to act; used for residual or recurrent disease.", errorType: "sequencing" },
        { text: "Pegvisomant", why: "Blocks the GH receptor but does not shrink the tumour, so the chiasm stays at risk.", errorType: "mechanism" },
        { text: "Cabergoline alone", why: "Modest effect in acromegaly; first line in prolactinoma, not here.", errorType: "discrimination" },
        { text: "Observation with annual IGF-1", why: "Untreated disease shortens life and the chiasm is threatened.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Surgery offers the chance of cure and relieves pressure on the chiasm. Medical therapy and radiotherapy follow if GH and IGF-1 remain raised.",
      rule: "Acromegaly: surgery first. Prolactinoma: dopamine agonist first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 35-year-old woman has a pituitary macroadenoma, absent periods, milky nipple discharge and a very high prolactin. Her hands, feet and face are unchanged and IGF-1 is normal.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Prolactinoma", why: "Correct. A very high prolactin with a macroadenoma and normal IGF-1 indicates a prolactin-secreting tumour." },
        { text: "Acromegaly", why: "IGF-1 is normal and there is no change in body features.", errorType: "discrimination" },
        { text: "Non-functioning adenoma with stalk compression", why: "Stalk compression raises prolactin only modestly.", errorType: "threshold" },
        { text: "Cushing disease", why: "No features of cortisol excess, and corticotroph tumours are usually small.", errorType: "knowledge" },
        { text: "Primary hypothyroidism", why: "Can raise prolactin a little but does not explain a macroadenoma with a very high level.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The degree of prolactin rise helps: very high levels mean a prolactinoma, modest rises may be stalk effect. Every pituitary mass needs prolactin and IGF-1 measured.",
      rule: "Pituitary mass: always measure prolactin and IGF-1.",
    },
  },
  levels: {
    "Pituitary somatotroph adenoma": { beginner: "A benign lump in the pituitary gland" },
    "Autonomous growth hormone secretion": { beginner: "Too much growth hormone, all the time" },
    "Raised IGF-1; GH not suppressed by glucose": { beginner: "Blood tests show the excess" },
    "Soft tissue and bony overgrowth": { beginner: "Hands, feet, jaw and tongue enlarge" },
    "Carpal tunnel syndrome, snoring and joint pain": { beginner: "Tingling hands, snoring, sore joints" },
    "Diabetes, hypertension and cardiomyopathy": { beginner: "High sugar, high pressure, strained heart" },
    "Headache and bitemporal visual field loss": { beginner: "Headache and loss of side vision" },
    "Hypopituitarism": { beginner: "Other pituitary hormones run low" },
    "Colonic polyps and cancer risk": { beginner: "More bowel polyps" },
  },
  enquiry: {
    opening: "People with acromegaly often live with it for years before anyone names it, though the evidence is in every photograph.",
    questions: [
      {
        question: "Why is acromegaly usually diagnosed years after it starts?",
        status: "established",
        answer: {
          beginner: "The changes are so slow that people who see the person every day do not notice. Each problem, such as snoring or tingling hands, is also very common on its own.",
          student: "Onset is insidious, the individual features (hypertension, diabetes, carpal tunnel syndrome, sleep apnoea, joint pain) are common in the general population and are managed by different services, and no single symptom is specific. Diagnosis often follows a new clinician or dentist seeing the pattern at once.",
          advanced: "Delay matters because cardiovascular, respiratory and joint damage accrue with duration of exposure and bony change is irreversible. Proposals to shorten delay include testing IGF-1 when several associated conditions cluster, and automated analysis of facial photographs, which remains a research tool.",
        },
        discriminate: "Does measuring IGF-1 in people with a cluster of associated conditions find cases earlier than waiting for a change in appearance?",
        limits: "The condition is rare, so any screening approach produces many false positives; IGF-1 also varies with age, nutrition, liver disease and oral oestrogen.",
        claims: ["EN-ACRO-010"],
      },
      {
        question: "Does acromegaly truly cause bowel cancer, or only more polyps?",
        status: "debated",
        answer: {
          beginner: "People with acromegaly have more bowel polyps. Whether this leads to many more cancers is less certain, so doctors offer camera tests to be safe.",
          student: "An increased prevalence of colonic adenomas is consistently reported; the size of any increase in colorectal cancer incidence and mortality is less certain. UK practice offers colonoscopy, with repeat intervals guided by findings and disease activity.",
          advanced: "IGF-1 is mitogenic and anti-apoptotic in colonic epithelium, giving biological plausibility, but observational studies differ in design and in the comparison population, and closer surveillance in acromegaly could itself inflate the detection of polyps.",
        },
        discriminate: "Cancer incidence in people with controlled versus uncontrolled IGF-1, compared with matched people having the same colonoscopy schedule.",
        limits: "Rarity of the disease makes adequately powered studies difficult.",
        claims: ["EN-ACRO-010", "EN-ACRO-020"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-ACRO-010", text: "Growth hormone and IGF-1 physiology, pulsatile secretion and glucose suppression; somatotroph adenoma as the usual cause; clinical features from soft tissue and bony overgrowth, insulin antagonism and sodium retention; mass effects on the chiasm and normal pituitary; pituitary apoplexy; association with colonic polyps; reasons for diagnostic delay. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-ACRO-020", text: "IGF-1 as the screening test and oral glucose tolerance test with growth hormone as confirmation; pituitary MRI, visual fields and pituitary profile; trans-sphenoidal surgery first line; somatostatin analogues, pegvisomant, dopamine agonists and radiotherapy for residual disease; hormone replacement; long-term follow-up including cardiovascular, sleep apnoea and colonoscopy surveillance. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
