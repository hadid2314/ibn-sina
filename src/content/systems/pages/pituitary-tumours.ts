import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pituitary tumours (adenomas): hormone excess, mass effect and hypopituitarism. Teaching draft, not clinically
 * reviewed. Written from general UK teaching. Investigation and management points have not yet been checked
 * against NICE or other UK guidance and are flagged as such.
 */
export const pituitaryTumours: TopicPage = {
  slug: "pituitary-tumours",
  vignette: {
    text:
      "A 41-year-old man has clipped the kerb twice while driving and says cars seem to appear from nowhere at the sides. He has had dull frontal headaches for a year, shaves less often than he used to and has lost interest in sex. On testing with a red pin he cannot see it in the outer half of the visual field of either eye. His prolactin is very high.",
    question: "Where must a single lesion sit to remove the outer half of vision in both eyes, and why is his libido low?",
    reveal:
      "A pituitary macroadenoma secreting prolactin. Growing upwards out of the pituitary fossa it presses on the optic chiasm, where the fibres from the nasal half of each retina cross, causing bitemporal hemianopia. Prolactin suppresses gonadotrophin release, lowering testosterone. A prolactinoma is treated first with a dopamine agonist such as cabergoline, which lowers prolactin and shrinks the tumour; most other pituitary tumours that need treatment are removed by transsphenoidal surgery.",
  },
  summary: {
    beginner:
      "The pituitary is a pea-sized gland under the brain that controls most other hormone glands. A tumour there is almost always benign. It causes trouble in three ways: by making too much of one hormone, by pressing on the nerves of sight just above it, and by squashing the rest of the gland so that other hormones run low.",
    student:
      "Most pituitary tumours are benign adenomas of the anterior pituitary: microadenomas are under 1 cm and macroadenomas 1 cm or more. They present with hormone excess (prolactinoma, the commonest functioning type; growth hormone causing acromegaly; adrenocorticotrophic hormone (ACTH) causing Cushing's disease), with mass effect (headache, bitemporal hemianopia from chiasmal compression, cranial nerve palsies), with hypopituitarism, or as an incidental finding. Assess with a full pituitary hormone profile, formal visual fields and pituitary MRI. Prolactinomas are treated first with a dopamine agonist; other tumours needing treatment have transsphenoidal surgery, with medical therapy and radiotherapy as adjuncts. Replace deficient hormones, cortisol before thyroxine. Pituitary apoplexy is the emergency.",
    advanced:
      "Any large sellar mass can raise prolactin modestly by compressing the stalk and interrupting dopamine delivery, so the degree of hyperprolactinaemia relative to tumour size distinguishes a prolactinoma from a non-functioning adenoma. Assays can mislead: macroprolactin gives a falsely high result and very high concentrations can read falsely low (the hook effect). Hormone axes tend to fail in a recognised order, with growth hormone and gonadotrophins early and ACTH late.",
  },
  normal: {
    beginner: "The pituitary sends hormone signals to the thyroid, adrenals, ovaries or testes and breast, and controls growth. The brain above tells it what to do.",
    student:
      "Hypothalamic releasing hormones reach the anterior pituitary through the portal vessels of the stalk and stimulate growth hormone, ACTH, thyroid-stimulating hormone (TSH), luteinising hormone (LH) and follicle-stimulating hormone (FSH). Prolactin is different: it is held down by hypothalamic dopamine. The gland sits in the sella turcica below the optic chiasm, with the cavernous sinuses on each side.",
    advanced: "The posterior pituitary stores vasopressin and oxytocin made in the hypothalamus; anterior adenomas rarely impair vasopressin unless there has been surgery, apoplexy or a different pathology.",
  },
  keyPoints: [
    "Three presentations: hormone excess, mass effect, hormone deficiency.",
    "Bitemporal hemianopia means chiasmal compression.",
    "Prolactinoma: dopamine agonist first, even when large.",
    "Other tumours needing treatment: transsphenoidal surgery.",
    "Replace cortisol before levothyroxine.",
    "Sudden headache with visual loss in a known tumour: pituitary apoplexy.",
  ],
  mechanism: [
    {
      id: "adenoma",
      kind: "trigger",
      label: "Benign adenoma of anterior pituitary cells",
      why: {
        beginner: "One group of gland cells multiplies and forms a lump. It is hardly ever cancer.",
        student: "A monoclonal expansion of one cell type. Most are sporadic; a few occur in syndromes such as multiple endocrine neoplasia type 1.",
      },
      claims: ["EN-PIT-010"],
    },
    {
      id: "excess",
      kind: "process",
      label: "Excess prolactin, growth hormone or ACTH",
      from: [{ id: "adenoma", verb: "if functioning, secretes", type: "causes" }],
      why: {
        beginner: "Some tumours pour out one hormone and ignore the body's signals to stop.",
        student: "Lactotroph adenomas secrete prolactin; somatotroph adenomas cause acromegaly through growth hormone and insulin-like growth factor 1 (IGF-1); corticotroph adenomas cause Cushing's disease. Many adenomas are non-functioning.",
      },
      claims: ["EN-PIT-010"],
    },
    {
      id: "gonadal",
      kind: "symptom",
      label: "Amenorrhoea, galactorrhoea, low libido, infertility",
      from: [{ id: "excess", verb: "of prolactin suppresses gonadotrophins, causing", type: "causes" }],
      why: {
        beginner: "High prolactin switches off the monthly cycle or lowers testosterone, and can make the breasts produce milk.",
        student: "Prolactin inhibits pulsatile gonadotrophin-releasing hormone, lowering LH and FSH. Women present earlier with menstrual change; men present later, often with a macroadenoma.",
      },
      claims: ["EN-PIT-010"],
    },
    {
      id: "growth",
      kind: "process",
      label: "Tumour expands beyond the sella",
      from: [{ id: "adenoma", verb: "enlarges into a macroadenoma, so", type: "causes" }],
      why: {
        beginner: "The lump outgrows its bony pocket and pushes on what lies around it.",
        student: "Upward extension reaches the optic chiasm; lateral extension enters the cavernous sinus (cranial nerves III, IV and VI). Stretching of the dura causes headache.",
      },
      claims: ["EN-PIT-010"],
    },
    {
      id: "fields",
      kind: "sign",
      label: "Bitemporal hemianopia",
      from: [{ id: "growth", verb: "compresses the optic chiasm, causing", type: "causes" }],
      predict: "Fibres from the nasal half of each retina cross in the chiasm. Which part of the visual field do those fibres serve?",
      why: {
        beginner: "The outer half of the view is lost in both eyes, like wearing blinkers.",
        student: "Crossing nasal retinal fibres carry the temporal fields. Compression from below affects the upper temporal quadrants first.",
      },
      claims: ["EN-PIT-010"],
    },
    {
      id: "hypopit",
      kind: "complication",
      label: "Hypopituitarism",
      from: [{ id: "growth", verb: "crushes normal gland and stalk, causing", type: "risk" }],
      why: {
        beginner: "The healthy part of the gland is squashed and its other hormones run low.",
        student: "Deficiency of gonadotrophins and growth hormone usually comes first, then TSH and ACTH. Stalk compression removes dopamine inhibition and raises prolactin modestly.",
      },
      claims: ["EN-PIT-010"],
    },
    {
      id: "profile",
      kind: "lab",
      label: "Abnormal pituitary hormone profile and a mass on MRI",
      from: [
        { id: "excess", verb: "is shown by", type: "reveals" },
        { id: "hypopit", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show which hormones are too high or too low, and a scan shows the lump.",
        student: "Raised prolactin or IGF-1, or low target hormones with inappropriately low or normal pituitary hormones (for example low free T4 without a raised TSH). MRI defines the size and extension.",
      },
      claims: ["EN-PIT-010"],
    },
    {
      id: "apoplexy",
      kind: "complication",
      label: "Pituitary apoplexy",
      from: [{ id: "growth", verb: "can bleed or infarct suddenly, causing", type: "risk" }],
      why: {
        beginner: "The tumour can suddenly bleed, causing a severe headache, loss of vision and collapse.",
        student: "Haemorrhage or infarction of the adenoma: sudden headache, vomiting, visual loss, ophthalmoplegia and acute cortisol deficiency with hypotension. It can mimic subarachnoid haemorrhage or meningitis.",
      },
      claims: ["EN-PIT-010"],
    },
  ],
  mindMap: [
    { label: "Functioning tumours", items: ["Prolactinoma", "Acromegaly (growth hormone)", "Cushing's disease (ACTH)", "TSH-secreting adenoma (rare)"] },
    { label: "Mass effects", items: ["Headache", "Bitemporal hemianopia", "Cranial nerve III, IV, VI palsy", "Raised prolactin from stalk compression"] },
    { label: "Hormone deficiency", items: ["Low gonadotrophins", "Growth hormone deficiency", "Secondary hypothyroidism", "Secondary adrenal insufficiency"] },
    { label: "Assessment", items: ["Prolactin", "IGF-1", "9 am cortisol", "TSH and free T4", "LH, FSH, testosterone or oestradiol", "Visual fields", "Pituitary MRI"] },
    { label: "Treatment", items: ["Dopamine agonist", "Transsphenoidal surgery", "Somatostatin analogue", "Radiotherapy", "Hormone replacement"] },
  ],
  presentation: {
    symptoms: [
      { text: "Absent or infrequent periods", node: "gonadal", presents: ["amenorrhoea"] },
      { text: "Milky nipple discharge", node: "gonadal", presents: ["nipple-discharge"] },
      { text: "Low libido, erectile dysfunction, infertility", node: "gonadal", presents: ["sexual-dysfunction", "infertility-subfertility-presentation"] },
      { text: "Headache", node: "growth", presents: ["headache"] },
      { text: "Loss of peripheral vision, bumping into things", node: "fields", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Tiredness, cold intolerance, dizziness", node: "hypopit", presents: ["fatigue"] },
    ],
    signs: [
      { text: "Bitemporal hemianopia on confrontation", node: "fields" },
      { text: "Acromegaly: large hands and feet, coarse features, prominent jaw, sweating", node: "excess" },
      { text: "Cushing's disease: central obesity, thin skin, bruising, purple striae, proximal weakness", node: "excess", presents: ["weight-gain"] },
      { text: "Pallor, loss of body hair, small testes", node: "hypopit" },
      { text: "Double vision or ptosis from cavernous sinus involvement", node: "growth", presents: ["diplopia", "ptosis"] },
    ],
    labs: [
      { text: "Raised prolactin", node: "profile" },
      { text: "Low free T4 with a TSH that is not raised", node: "profile" },
      { text: "Low sodium from cortisol deficiency", node: "hypopit", presents: ["electrolyte-abnormalities"] },
      { text: "Pituitary lesion found on a scan done for another reason", node: "adenoma", presents: ["incidental-findings"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Pituitary hormone profile: prolactin, IGF-1, 9 am cortisol, TSH with free T4, LH, FSH, and testosterone or oestradiol",
        shows: {
          beginner: "Which hormones are too high and which are too low.",
          student: "Screens for excess and deficiency together. Pituitary hormones must be read against their target hormones: a 'normal' TSH or LH is inappropriate when free T4 or testosterone is low. Exclude pregnancy and medicines (antipsychotics, metoclopramide) as causes of raised prolactin.",
        },
        node: "profile",
        claims: ["EN-PIT-020"],
      },
      { test: "Formal visual field testing (perimetry) and acuity", shows: "Documents chiasmal compression and gives a baseline for follow-up.", node: "fields", claims: ["EN-PIT-020"] },
    ],
    confirmatory: [
      { test: "MRI of the pituitary with contrast", shows: "Size of the tumour and its relation to the chiasm and cavernous sinuses.", node: "growth", claims: ["EN-PIT-020"] },
    ],
    definitive: [
      { test: "Dynamic tests chosen by the suspected hormone", shows: "Failure of growth hormone to suppress after an oral glucose load confirms acromegaly; failure of cortisol to suppress after dexamethasone supports Cushing's syndrome; stimulation tests assess ACTH reserve.", node: "excess", claims: ["EN-PIT-020"] },
      { test: "Histology after surgery", shows: "Cell type and hormone staining of the resected tumour.", node: "adenoma", claims: ["EN-PIT-020"] },
    ],
  },
  management: {
    immediate: [
      {
        action: "Suspected pituitary apoplexy: resuscitate, give intravenous hydrocortisone without waiting for results, arrange urgent MRI and neurosurgical, endocrine and ophthalmology review",
        claims: ["EN-PIT-020"],
      },
      { action: "Suspected cortisol deficiency in any unwell patient with pituitary disease: give hydrocortisone first and investigate afterwards", claims: ["EN-PIT-020"] },
    ],
    firstLine: [
      { action: "Prolactinoma: dopamine agonist (cabergoline is usually preferred, or bromocriptine), including for macroadenomas with visual field loss, with close monitoring of fields and prolactin", claims: ["EN-PIT-020"] },
      { action: "Small non-functioning tumours without visual or hormonal effects: surveillance with interval MRI and hormone tests", claims: ["EN-PIT-020"] },
    ],
    definitive: [
      { action: "Transsphenoidal surgery for acromegaly, Cushing's disease, and non-functioning macroadenomas that threaten vision", claims: ["EN-PIT-020"] },
      { action: "Replace deficient hormones: hydrocortisone first, then levothyroxine, sex steroids and, in selected adults, growth hormone", detail: "Starting levothyroxine before cortisol can precipitate an adrenal crisis. People on hydrocortisone need sick-day rules and a steroid emergency card.", claims: ["EN-PIT-020"] },
    ],
    escalation: [
      { action: "Residual or recurrent disease: medical therapy (for example a somatostatin analogue in acromegaly), repeat surgery or pituitary radiotherapy, decided by a pituitary multidisciplinary team", claims: ["EN-PIT-020"] },
      { action: "After surgery, monitor fluid balance and sodium for vasopressin deficiency (cranial diabetes insipidus) and delayed hyponatraemia; reassess all hormone axes", claims: ["EN-PIT-020"] },
    ],
  },
  reasoning: [
    { answer: "The anterior pituitary, driven by the hypothalamus, controls the thyroid, adrenals, gonads, growth and lactation; dopamine restrains prolactin." },
    { answer: "A benign adenoma secretes one hormone autonomously, or grows silently until it compresses its surroundings." },
    { answer: "Hormone excess syndromes, loss of vision from chiasmal compression, and deficiency of the other pituitary hormones." },
    { answer: "Menstrual change, galactorrhoea or low libido; headache with bitemporal field loss; features of acromegaly or Cushing's disease; or an incidental finding." },
    { answer: "Medicine-induced or physiological hyperprolactinaemia, craniopharyngioma, meningioma, primary hypothyroidism, and other causes of visual field loss." },
    { answer: "Sudden headache with visual loss or collapse suggests apoplexy; any acute illness with possible cortisol deficiency needs steroid cover." },
    { answer: "Shrink prolactinomas with a dopamine agonist, remove other significant tumours through the sphenoid sinus, and replace what is missing." },
    { answer: "Tumour type, visual threat, the wish for fertility and which axes have failed decide between medicine, surgery, radiotherapy and observation." },
  ],
  twist: {
    change: "The same man's prolactin is only mildly raised despite a 3 cm tumour touching the chiasm.",
    consequence: "A large tumour with a modest prolactin is probably a non-functioning adenoma raising prolactin by stalk compression, not a prolactinoma (the laboratory should exclude a falsely low reading by diluting the sample). A dopamine agonist will not shrink it, so the treatment for his vision is transsphenoidal surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a pituitary macroadenoma that does not secrete prolactin can still cause a raised prolactin.",
      prompt: "How does the hypothalamus normally control prolactin?",
      keyPoints: ["Prolactin is under tonic inhibition by dopamine", "Dopamine travels down the pituitary stalk", "A large mass compresses the stalk", "Loss of inhibition raises prolactin modestly"],
      model: "Unlike the other anterior pituitary hormones, prolactin is held down by hypothalamic dopamine delivered through the portal vessels of the stalk. A large mass compresses the stalk, less dopamine reaches the lactotrophs and prolactin rises. The rise is modest, much less than expected from a prolactinoma of the same size.",
      rule: "Big tumour, small prolactin rise: stalk effect.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old man with a known pituitary macroadenoma develops a sudden severe headache with vomiting. He has double vision, a drooping right eyelid, reduced vision and a blood pressure of 84/50 mmHg.",
      prompt: "What has happened and what is the first treatment?",
      keyPoints: ["Sudden headache in a known macroadenoma", "Visual loss and third nerve palsy", "Hypotension from acute cortisol deficiency", "Immediate intravenous hydrocortisone"],
      model: "Pituitary apoplexy: haemorrhage or infarction of the tumour with sudden expansion into the chiasm and cavernous sinus and acute loss of ACTH. Give intravenous hydrocortisone and fluids immediately and arrange urgent imaging and neurosurgical review.",
      answerLabel: "Pituitary apoplexy",
      rule: "Thunderclap headache plus eye signs plus shock: apoplexy, give steroids.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old woman has amenorrhoea and galactorrhoea. She is not pregnant and takes no medicines. Her prolactin is very high and MRI shows a 1.4 cm pituitary tumour with early bitemporal field loss.",
      lead: "Which is the most appropriate first treatment?",
      options: [
        { text: "Cabergoline", why: "Correct. Dopamine agonists lower prolactin and shrink prolactinomas, often restoring vision, so they come before surgery." },
        { text: "Transsphenoidal surgery", why: "Reserved for intolerance or resistance to dopamine agonists; first line for other tumour types.", errorType: "sequencing" },
        { text: "Pituitary radiotherapy", why: "Slow to act and causes hypopituitarism; a late option.", errorType: "sequencing" },
        { text: "Octreotide", why: "A somatostatin analogue used in acromegaly.", errorType: "knowledge" },
        { text: "Combined oral contraceptive pill alone", why: "Would restore bleeding but does not treat the tumour or protect vision.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Prolactinoma is the pituitary tumour treated medically first, even when it is large and compressing the chiasm, with careful monitoring of visual fields.",
      rule: "Prolactinoma: tablets before theatre.",
    },
    q4: {
      kind: "management",
      stem: "A 55-year-old woman with a non-functioning pituitary macroadenoma has a low 9 am cortisol and a low free T4 with a low TSH.",
      lead: "Which replacement should be started first?",
      options: [
        { text: "Hydrocortisone", why: "Correct. Cortisol deficiency must be corrected before thyroid hormone is given." },
        { text: "Levothyroxine", why: "Raising metabolic rate increases cortisol clearance and demand and can precipitate an adrenal crisis if given first.", errorType: "sequencing" },
        { text: "Fludrocortisone", why: "Aldosterone is controlled by the renin-angiotensin system and is preserved in pituitary disease.", errorType: "mechanism" },
        { text: "Growth hormone", why: "Considered later in selected adults, never first.", errorType: "sequencing" },
        { text: "Oestrogen replacement", why: "Important but not urgent.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "In hypopituitarism the order of replacement matters: steroid first, then thyroxine.",
      rule: "Cortisol before thyroxine.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 27-year-old woman has galactorrhoea and irregular periods. Prolactin is moderately raised. She started risperidone four months ago. A pregnancy test is negative.",
      lead: "Which is the most likely cause of the raised prolactin?",
      options: [
        { text: "Dopamine receptor blockade by her antipsychotic", why: "Correct. Dopamine antagonists remove the inhibition of prolactin secretion." },
        { text: "Macroprolactinoma", why: "Possible, but the timing with a dopamine antagonist makes a medicine effect far more likely, and prolactin would usually be much higher.", errorType: "discrimination" },
        { text: "Pregnancy", why: "Excluded by the test.", errorType: "reading" },
        { text: "Primary hyperthyroidism", why: "It is primary hypothyroidism, through raised TRH, that raises prolactin.", errorType: "mechanism" },
        { text: "Cushing's disease", why: "Does not cause galactorrhoea.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Before imaging the pituitary, exclude pregnancy, medicines, primary hypothyroidism and renal impairment as causes of hyperprolactinaemia. Changes to an antipsychotic are made with the psychiatric team.",
      rule: "High prolactin: pregnancy and medicines first.",
    },
  },
  levels: {
    "Benign adenoma of anterior pituitary cells": { beginner: "A benign lump in the pituitary" },
    "Excess prolactin, growth hormone or ACTH": { beginner: "Too much of one hormone" },
    "Amenorrhoea, galactorrhoea, low libido, infertility": { beginner: "Periods stop, breast milk, low sex drive" },
    "Tumour expands beyond the sella": { beginner: "The lump outgrows its pocket" },
    "Bitemporal hemianopia": { beginner: "Loss of side vision in both eyes" },
    "Hypopituitarism": { beginner: "Other hormones run low" },
    "Abnormal pituitary hormone profile and a mass on MRI": { beginner: "Blood tests and a scan show it" },
    "Pituitary apoplexy": { beginner: "Sudden bleed into the tumour" },
  },
  enquiry: {
    opening: "Scans of the head done for unrelated reasons quite often show a small pituitary lesion in a person who feels entirely well.",
    questions: [
      {
        question: "If small pituitary adenomas are common in people without symptoms, why do so few ever cause disease?",
        status: "unknown",
        answer: {
          beginner: "Most tiny pituitary lumps never grow and never make enough hormone to matter. Nobody can yet say reliably which ones will.",
          student: "Post-mortem and imaging studies find small adenomas in a noticeable minority of adults, far more than present clinically. Most are non-functioning microadenomas that stay the same size for years. Practice is to check hormone function, check the visual fields if the lesion is near the chiasm, and watch.",
          advanced: "Adenomas are monoclonal, yet most show low proliferation and something close to growth arrest. The molecular reasons for that restraint, and for the few that become invasive, are incompletely understood, and no validated marker predicts behaviour in an individual incidental lesion.",
        },
        discriminate: "Do lesions that later grow differ at first detection in size, imaging appearance or hormone staining from those that stay unchanged?",
        limits: "Prevalence figures depend heavily on scan resolution and on how a lesion is defined; follow-up studies are small.",
        claims: ["EN-PIT-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-PIT-010", text: "Anatomy of the pituitary and its relation to the optic chiasm and cavernous sinus; hypothalamic control including dopamine inhibition of prolactin; adenoma types and the syndromes of prolactin, growth hormone and ACTH excess; mass effects including bitemporal hemianopia and stalk-effect hyperprolactinaemia; hypopituitarism; pituitary apoplexy; the frequency and natural history of incidental adenomas. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-PIT-020", text: "Assessment by pituitary hormone profile, formal visual fields and contrast MRI; dynamic tests for acromegaly, Cushing's syndrome and ACTH reserve; dopamine agonist as first-line treatment of prolactinoma; surveillance of small non-functioning lesions; transsphenoidal surgery for other tumours needing treatment; hormone replacement with hydrocortisone before levothyroxine; adjunctive medical therapy and radiotherapy; postoperative monitoring; emergency hydrocortisone and urgent review in apoplexy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
