import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperprolactinaemia. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management have not been checked against guidance.
 */
export const hyperprolactinaemia: TopicPage = {
  slug: "hyperprolactinaemia",
  vignette: {
    text:
      "A 29-year-old woman has had no periods for eight months after stopping the combined pill, and she and her partner are hoping to conceive. For several weeks she has noticed a milky discharge from both nipples. She has occasional headaches but no change in vision. She takes no medicines. A pregnancy test is negative, thyroid function is normal, and her serum prolactin is about fifteen times the upper limit of normal on two samples.",
    question: "How does a single raised hormone explain both the breast discharge and the absent periods?",
    reveal:
      "A prolactin-secreting pituitary adenoma (prolactinoma). Prolactin stimulates milk production and, at high levels, switches off the hypothalamic pulse generator that drives the ovaries, so oestrogen falls and periods stop. MRI of the pituitary defines the tumour and visual fields are checked. A dopamine agonist such as cabergoline lowers prolactin, shrinks the tumour and usually restores periods and fertility.",
  },
  summary: {
    beginner:
      "Prolactin is the hormone that makes breast milk. The brain normally holds it down with a chemical called dopamine. If a small benign pituitary growth makes too much, or a medicine blocks dopamine, prolactin rises. This can cause milk from the nipples, stop periods, lower sex drive and reduce fertility. Tablets that copy dopamine usually put it right.",
    student:
      "Hyperprolactinaemia is caused by physiological states (pregnancy, breastfeeding, stress), medicines that block dopamine (antipsychotics, metoclopramide, domperidone), prolactinoma, compression of the pituitary stalk by another mass, primary hypothyroidism and chronic kidney disease. It suppresses gonadotrophin-releasing hormone (GnRH), giving oligomenorrhoea or amenorrhoea, infertility, low libido and erectile dysfunction, with galactorrhoea in some; macroadenomas (10 mm or more) add headache, bitemporal hemianopia and hypopituitarism. Exclude pregnancy, review medicines, check thyroid and renal function, then image the pituitary. Dopamine agonists (cabergoline) are first line even for large prolactinomas; surgery is for resistance or intolerance.",
    advanced:
      "The degree of elevation guides the cause: very high values indicate a prolactinoma, while a large pituitary mass with only a modest rise suggests stalk compression by a non-functioning tumour, which will not shrink with a dopamine agonist. Two assay artefacts matter: macroprolactin, a biologically inactive complex that gives a falsely high result, and the high-dose hook effect, which gives a falsely low result with very large tumours unless the sample is diluted.",
  },
  normal: {
    beginner: "The pituitary gland makes prolactin, and the brain keeps a constant brake on it. Pregnancy and suckling release the brake so that milk is made.",
    student:
      "Lactotrophs are under tonic inhibition by hypothalamic dopamine delivered down the pituitary stalk, acting on D2 receptors. Oestrogen, thyrotrophin-releasing hormone (TRH), suckling and stress raise prolactin.",
    advanced: "Prolactin is the only anterior pituitary hormone under predominantly inhibitory control, so anything that interrupts hypothalamic delivery raises it while lowering the others.",
  },
  keyPoints: [
    "Exclude pregnancy first; then medicines, hypothyroidism and kidney disease.",
    "Prolactin suppresses GnRH: absent periods, infertility, low libido, erectile dysfunction.",
    "Antipsychotics and antiemetics that block dopamine are common causes.",
    "Dopamine agonists shrink prolactinomas: tablets before surgery.",
    "Visual field loss or sudden severe headache needs urgent assessment.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Prolactinoma, dopamine-blocking medicine or stalk compression",
      why: {
        beginner: "Either a growth makes prolactin on its own account, or something stops the brain's braking signal reaching the gland.",
        student: "Lactotroph adenoma; D2 antagonists (antipsychotics, metoclopramide, domperidone); a mass or lesion interrupting the stalk; also raised TRH in primary hypothyroidism and reduced clearance in kidney disease.",
      },
      claims: ["EN-PRL-010"],
    },
    {
      id: "brake",
      kind: "process",
      label: "Dopamine inhibition lost or overridden",
      from: [{ id: "cause", verb: "removes the brake, so", type: "causes" }],
      why: {
        beginner: "With the brake off, the cells that make prolactin run freely.",
        student: "Lactotrophs secrete prolactin by default; release from D2 inhibition, or autonomous secretion by an adenoma, raises output.",
      },
      claims: ["EN-PRL-010"],
    },
    {
      id: "prl",
      kind: "lab",
      label: "Raised serum prolactin",
      from: [{ id: "brake", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "A blood test shows a high prolactin. How high it is gives a clue to the cause.",
        student: "Mild rises occur with stress, venepuncture, medicines and stalk effect; values many times the upper limit point to a prolactinoma. Confirm on a second sample and ask the laboratory about macroprolactin.",
      },
      claims: ["EN-PRL-010"],
    },
    {
      id: "gnrh",
      kind: "process",
      label: "GnRH pulses suppressed: low LH and FSH",
      from: [{ id: "prl", verb: "acts on the hypothalamus, causing", type: "causes" }],
      predict: "Breastfeeding mothers often have no periods. What does that tell you prolactin does to the reproductive axis?",
      why: {
        beginner: "High prolactin tells the brain that this is not the time for another pregnancy, so the signals to the ovaries or testes are turned down.",
        student: "Prolactin inhibits hypothalamic kisspeptin neurones and GnRH pulsatility, producing hypogonadotrophic hypogonadism.",
      },
      claims: ["EN-PRL-010"],
    },
    {
      id: "gonad",
      kind: "symptom",
      label: "Absent or infrequent periods, infertility, low libido, erectile dysfunction",
      from: [{ id: "gnrh", verb: "lowers oestrogen or testosterone, causing", type: "causes" }],
      why: {
        beginner: "Ovulation stops, so periods stop and pregnancy does not happen. In men, sex drive and erections suffer.",
        student: "Anovulation with oligomenorrhoea or amenorrhoea in women; reduced libido, erectile dysfunction and reduced sperm count in men, who often present later.",
      },
      claims: ["EN-PRL-010"],
    },
    {
      id: "milk",
      kind: "sign",
      label: "Galactorrhoea",
      from: [{ id: "prl", verb: "stimulates breast alveoli, producing", type: "causes" }],
      why: {
        beginner: "Prolactin tells the breast to make milk even though there is no baby.",
        student: "Milky discharge, usually bilateral and from several ducts; it needs oestrogen-primed breast tissue, so it is less common in men and after the menopause.",
      },
      claims: ["EN-PRL-010"],
    },
    {
      id: "bone",
      kind: "complication",
      label: "Low bone density",
      from: [{ id: "gonad", verb: "if prolonged leads to", type: "risk" }],
      why: {
        beginner: "Bones need sex hormones to stay strong. Years without them thins the bones.",
        student: "Chronic oestrogen or testosterone deficiency accelerates bone loss, a reason to treat even when fertility is not wanted.",
      },
      claims: ["EN-PRL-010"],
    },
    {
      id: "mass",
      kind: "complication",
      label: "Mass effect: headache, bitemporal hemianopia, hypopituitarism",
      from: [{ id: "cause", verb: "when a large tumour expands, causes", type: "risk" }],
      why: {
        beginner: "A large growth presses on the nerves of sight that cross just above the gland, and on the rest of the gland itself.",
        student: "Suprasellar extension compresses the optic chiasm, giving bitemporal field loss starting in the upper quadrants; compression of normal pituitary causes other hormone deficiencies. Sudden haemorrhage into the tumour is pituitary apoplexy.",
      },
      claims: ["EN-PRL-010"],
    },
  ],
  mindMap: [
    { label: "Physiological", items: ["Pregnancy", "Breastfeeding", "Stress", "Sleep", "Nipple stimulation"] },
    { label: "Medicines", items: ["Antipsychotics, especially risperidone", "Metoclopramide", "Domperidone", "Opioids", "Oestrogens", "Some antidepressants"] },
    { label: "Disease", items: ["Prolactinoma", "Stalk compression", "Primary hypothyroidism", "Chronic kidney disease", "Polycystic ovary syndrome", "Chest wall injury or shingles"] },
    { label: "Effects", items: ["Amenorrhoea", "Infertility", "Galactorrhoea", "Low libido", "Erectile dysfunction", "Osteoporosis"] },
    { label: "Treatment", items: ["Cabergoline", "Bromocriptine", "Review the causative medicine", "Trans-sphenoidal surgery", "Radiotherapy rarely"] },
  ],
  presentation: {
    symptoms: [
      { text: "Infrequent or absent periods", node: "gonad", presents: ["amenorrhoea"] },
      { text: "Difficulty conceiving", node: "gonad", presents: ["infertility-subfertility-presentation"] },
      { text: "Milky nipple discharge", node: "milk", presents: ["nipple-discharge"] },
      { text: "Low libido and erectile dysfunction in men", node: "gonad", presents: ["sexual-dysfunction"] },
      { text: "Headache and bumping into things at the sides", node: "mass", presents: ["headache", "vision-change-loss-acute-and-gradual"] },
    ],
    signs: [
      { text: "Expressible milky discharge from several ducts of both breasts", node: "milk" },
      { text: "Bitemporal hemianopia on confrontation testing", node: "mass" },
      { text: "Reduced body hair, small testes or gynaecomastia in men", node: "gonad", presents: ["gynaecomastia"] },
    ],
    labs: [
      { text: "Raised prolactin on repeat testing", node: "prl" },
      { text: "Low or normal LH and FSH with low oestradiol or testosterone", node: "gnrh" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Pregnancy test, medicine review and repeat serum prolactin",
        shows: {
          beginner: "Pregnancy and medicines are the commonest reasons for a high prolactin, and one stressful blood test can give a falsely raised result.",
          student: "Excludes physiological and drug causes and confirms a persistent rise. Ask the laboratory to screen for macroprolactin.",
        },
        node: "prl",
        claims: ["EN-PRL-020"],
      },
      { test: "Thyroid function and renal function", shows: "Primary hypothyroidism and chronic kidney disease, both of which raise prolactin and are treated in their own right.", node: "cause", claims: ["EN-PRL-020"] },
    ],
    confirmatory: [
      { test: "MRI of the pituitary with contrast", shows: "A microadenoma (under 10 mm), a macroadenoma, or another mass compressing the stalk.", node: "cause", claims: ["EN-PRL-020"] },
    ],
    definitive: [
      { test: "Formal visual field testing and remaining pituitary hormones (cortisol, free T4, LH, FSH, sex steroid, IGF-1) when there is a macroadenoma", shows: "Chiasmal compression and associated hypopituitarism.", node: "mass", claims: ["EN-PRL-020"] },
      { test: "DXA scan in prolonged hypogonadism", shows: "Bone density.", node: "bone", claims: ["EN-PRL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden severe headache, vomiting, visual loss or ophthalmoplegia with a pituitary tumour: treat as pituitary apoplexy with urgent hydrocortisone, imaging and neurosurgical review", claims: ["EN-PRL-020"] },
      { action: "New visual field defect: urgent endocrine and ophthalmic assessment", claims: ["EN-PRL-020"] },
    ],
    firstLine: [
      { action: "Prolactinoma: a dopamine agonist, usually cabergoline, which lowers prolactin, shrinks the tumour and restores gonadal function", claims: ["EN-PRL-020"] },
      { action: "Counsel about side effects: nausea, postural dizziness, and impulse control problems such as gambling or hypersexuality", claims: ["EN-PRL-020"] },
    ],
    definitive: [
      { action: "Medicine-induced: do not stop an antipsychotic without the prescriber; discuss a dose change or a switch to a prolactin-sparing agent such as aripiprazole", claims: ["EN-PRL-020"] },
      { action: "Treat an underlying cause (levothyroxine for hypothyroidism). If symptom-free with a microadenoma or not wanting fertility, sex hormone replacement to protect bone is an alternative", claims: ["EN-PRL-020"] },
    ],
    escalation: [
      { action: "Trans-sphenoidal surgery for tumours resistant to or intolerant of dopamine agonists, or with visual loss that does not improve promptly; radiotherapy rarely", claims: ["EN-PRL-020"] },
      { action: "Pregnancy: specialist advice on stopping the dopamine agonist and on monitoring symptoms and visual fields, especially with a macroadenoma", claims: ["EN-PRL-020"] },
    ],
  },
  reasoning: [
    { answer: "Hypothalamic dopamine holds prolactin down; prolactin rises physiologically in pregnancy and breastfeeding." },
    { answer: "An adenoma secretes prolactin autonomously, or dopamine is blocked or cannot reach the gland." },
    { answer: "Prolactin suppresses GnRH, giving hypogonadism, and stimulates the breast; a large tumour compresses its neighbours." },
    { answer: "Amenorrhoea, infertility and galactorrhoea in women; low libido and erectile dysfunction, often late with a large tumour, in men." },
    { answer: "Pregnancy, medicines, hypothyroidism, kidney disease, polycystic ovary syndrome, non-functioning pituitary tumour, macroprolactin." },
    { answer: "Visual field loss, sudden severe headache with visual symptoms, and features of cortisol deficiency." },
    { answer: "Remove the cause where possible; otherwise restore the dopamine brake with a dopamine agonist." },
    { answer: "A large mass with only a mild rise in prolactin is not a prolactinoma and needs surgery, not tablets." },
  ],
  twist: {
    change: "The same symptoms occur in a woman who started risperidone four months ago for schizophrenia, and her prolactin is four times the upper limit.",
    consequence: "A dopamine-blocking medicine is the likely cause. Pituitary imaging is not the first step: the plan is made with her psychiatrist, and a dopamine agonist is generally avoided because it may worsen psychosis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "A tumour compressing the pituitary stalk lowers most anterior pituitary hormones but raises prolactin. Explain why.",
      prompt: "How is prolactin's control different from the others?",
      keyPoints: ["Other hormones depend on releasing hormones from the hypothalamus", "Prolactin is under tonic inhibition by dopamine", "Stalk compression interrupts delivery of both", "Loss of inhibition raises prolactin"],
      model: "The other anterior pituitary hormones need hypothalamic releasing hormones delivered down the portal vessels of the stalk, so interruption lowers them. Prolactin is held down by dopamine travelling the same route; when delivery is cut, lactotrophs are disinhibited and prolactin rises modestly.",
      rule: "Prolactin is the one hormone on a brake, not an accelerator.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old man has had low libido and erectile dysfunction for three years. He now has headaches and has clipped his car wing mirrors twice. Testosterone is low with low LH and FSH.",
      prompt: "What should be measured, and what is the likely diagnosis?",
      keyPoints: ["Hypogonadotrophic hypogonadism", "Headache", "Bitemporal visual field loss", "Serum prolactin and pituitary MRI"],
      model: "Measure prolactin and arrange pituitary MRI and formal visual fields: a macroprolactinoma is likely. Men have no menstrual signal, so they tend to present late with a large tumour and mass effects.",
      answerLabel: "Macroprolactinoma",
      rule: "Low testosterone with low gonadotrophins: check prolactin.",
    },
    q3: {
      kind: "investigation",
      stem: "A 26-year-old woman has had no period for three months and has noticed milky nipple discharge. Her prolactin is raised.",
      lead: "Which test should be done first?",
      options: [
        { text: "Pregnancy test", why: "Correct. Pregnancy is the commonest cause of amenorrhoea with a raised prolactin." },
        { text: "MRI of the pituitary", why: "Indicated only after physiological, drug and metabolic causes are excluded.", errorType: "sequencing" },
        { text: "Mammography", why: "Milky bilateral discharge is hormonal, not a sign of breast cancer.", errorType: "discrimination" },
        { text: "Formal visual fields", why: "Needed once a macroadenoma is suspected or shown.", errorType: "sequencing" },
        { text: "Serum cortisol", why: "Part of a pituitary profile later, not the first step.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Work from the common and simple to the rare: pregnancy, medicines, thyroid and kidney function, then imaging.",
      rule: "Amenorrhoea: pregnancy test before anything else.",
    },
    q4: {
      kind: "management",
      stem: "A 34-year-old man has a 22 mm pituitary tumour with a very high prolactin and a bitemporal upper quadrant field defect. Cortisol and thyroid function are normal.",
      lead: "What is the most appropriate initial treatment?",
      options: [
        { text: "Cabergoline", why: "Correct. Dopamine agonists shrink prolactinomas and often improve vision within days to weeks." },
        { text: "Immediate trans-sphenoidal surgery", why: "Reserved for failure of or intolerance to medical treatment.", errorType: "sequencing" },
        { text: "Pituitary radiotherapy", why: "Slow to act and rarely needed.", errorType: "application" },
        { text: "Testosterone replacement alone", why: "Does not treat the tumour or protect vision.", errorType: "mechanism" },
        { text: "Octreotide", why: "A somatostatin analogue used in acromegaly.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Prolactinomas are the pituitary tumours treated medically first, even when large and affecting vision, with close monitoring of visual fields.",
      rule: "Prolactinoma: tablets shrink it.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 48-year-old woman has a 25 mm pituitary mass with headaches. Her prolactin is about twice the upper limit of normal, and the result is unchanged when the laboratory repeats the assay on a diluted sample.",
      lead: "What is the most likely explanation for the raised prolactin?",
      options: [
        { text: "Stalk compression by a non-functioning adenoma", why: "Correct. A large mass with only a mild rise suggests loss of dopamine delivery, not prolactin secretion by the tumour." },
        { text: "Macroprolactinoma", why: "A prolactinoma of this size would produce a far higher level.", errorType: "threshold" },
        { text: "Macroprolactin", why: "An assay artefact that does not explain a pituitary mass.", errorType: "discrimination" },
        { text: "Hook effect", why: "Excluded by the unchanged result on dilution.", errorType: "reading" },
        { text: "Pregnancy", why: "Would not explain a 25 mm mass, though it should always be excluded.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Prolactin from a prolactinoma is roughly in proportion to tumour size. Disproportion means stalk effect, and the mass will not shrink with a dopamine agonist, so surgery is usually needed.",
      rule: "Big tumour, small prolactin: stalk effect.",
    },
  },
  levels: {
    "Prolactinoma, dopamine-blocking medicine or stalk compression": { beginner: "A pituitary growth or a medicine" },
    "Dopamine inhibition lost or overridden": { beginner: "The brake on prolactin comes off" },
    "Raised serum prolactin": { beginner: "High prolactin on a blood test" },
    "GnRH pulses suppressed: low LH and FSH": { beginner: "Signals to ovaries or testes turned down" },
    "Absent or infrequent periods, infertility, low libido, erectile dysfunction": { beginner: "Periods stop, fertility and sex drive fall" },
    "Galactorrhoea": { beginner: "Milk from the nipples" },
    "Low bone density": { beginner: "Thinner bones" },
    "Mass effect: headache, bitemporal hemianopia, hypopituitarism": { beginner: "A large growth presses on sight and the gland" },
  },
  enquiry: {
    opening: "A laboratory can report a high prolactin in someone who is entirely well, and a deceptively modest one in someone with a very large tumour.",
    questions: [
      {
        question: "When does the prolactin result mislead?",
        status: "established",
        answer: {
          beginner: "Sometimes prolactin is stuck to an antibody in a large clump that the test counts but the body ignores. And very rarely there is so much prolactin that the test is swamped and reads low.",
          student: "Macroprolactin is prolactin bound to immunoglobulin: it is cleared slowly, registers in the assay and has little biological activity, so the person has no symptoms. The hook effect occurs when an extreme concentration saturates both antibodies of a two-site assay; dilution reveals the true value.",
          advanced: "Laboratories screen for macroprolactin by precipitation with polyethylene glycol. Both artefacts argue for interpreting prolactin against the clinical picture and the imaging, and for speaking to the laboratory when they disagree.",
        },
        discriminate: "Symptoms and gonadal function are normal with macroprolactin; a diluted sample rises many-fold with the hook effect.",
        limits: "The proportion of results affected varies between assays.",
        claims: ["EN-PRL-010"],
      },
      {
        question: "Can a dopamine agonist ever be stopped?",
        status: "debated",
        answer: {
          beginner: "Sometimes. If the prolactin has been normal for a couple of years and the growth has shrunk away, a careful trial off tablets may be offered, but the problem can return.",
          student: "Withdrawal can be tried after prolonged normal prolactin and marked tumour shrinkage, with close follow-up. Recurrence is common, more so with larger tumours, and some microprolactinomas remit after the menopause.",
        },
        discriminate: "Prolactin measured at intervals after stopping shows whether remission holds.",
        limits: "Reported remission rates vary widely between studies and selection criteria.",
        claims: ["EN-PRL-020"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-PRL-010", text: "Tonic dopamine inhibition of prolactin, physiological, drug and pathological causes of hyperprolactinaemia, suppression of GnRH with hypogonadism, galactorrhoea, bone loss, mass effects of macroadenomas, the stalk effect, macroprolactin and the hook effect. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-PRL-020", text: "Pregnancy test, medicine review and repeat prolactin; thyroid and renal function; pituitary MRI; visual fields and pituitary profile for macroadenomas; dopamine agonists as first-line treatment with their side effects; shared management of antipsychotic-induced hyperprolactinaemia; indications for surgery; management in pregnancy; withdrawal of treatment; emergency management of apoplexy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
