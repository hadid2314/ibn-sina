import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Nipple discharge: how milk-producing and ductal processes produce discharge (galactorrhoea from raised prolactin,
 * duct ectasia, intraductal papilloma, carcinoma, infection) and which features need urgent assessment. Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const nippleDischarge: TopicPage = {
  slug: "nipple-discharge",
  vignette: {
    text:
      "A 47-year-old woman has noticed spots of blood on her bra from her left nipple for three weeks. The discharge appears without squeezing and comes from one opening on the nipple. She is not pregnant or breastfeeding and takes no regular medicines. Examination shows no palpable lump, no skin change and no axillary nodes; gentle pressure at one point at the edge of the areola produces a bead of blood-stained fluid from a single duct.",
    question: "What is the likely cause, and what should happen next?",
    reveal:
      "Spontaneous, single-duct, blood-stained discharge points to an intraductal lesion. The commonest cause is a benign intraductal papilloma, but ductal carcinoma in situ (DCIS) or invasive carcinoma must be excluded. She needs referral to a breast clinic for assessment with imaging (mammography and ultrasound) and, depending on findings, biopsy or excision of the affected duct. Bilateral milky discharge from many ducts would instead point to raised prolactin.",
  },
  summary: {
    beginner:
      "Fluid from the nipple is common and is usually harmless. Milky fluid from both breasts usually means a hormone called prolactin is high, from pregnancy, medicines or a small pituitary growth. Thick, greenish fluid from several openings is usually from widened ducts in older women. Blood, fluid from just one opening, fluid that comes out on its own, a lump or a man with discharge need checking for cancer.",
    student:
      "Classify discharge by colour, laterality, number of ducts, whether spontaneous, and associated lump. Bilateral milky discharge from multiple ducts (galactorrhoea) reflects hyperprolactinaemia: pregnancy, dopamine antagonist medicines, prolactinoma, hypothyroidism, chronic kidney disease. Multi-duct green, cream or thick discharge suggests duct ectasia; purulent discharge suggests periductal mastitis. Single-duct, spontaneous, serous or blood-stained discharge suggests intraductal papilloma, but carcinoma (especially DCIS) must be excluded with imaging and tissue diagnosis. Any discharge in a man needs assessment.",
    advanced:
      "Blood in discharge is neither necessary nor sufficient for malignancy: papillomas commonly bleed, and a minority of cancers present with clear discharge. Normal imaging does not exclude a small intraductal lesion, so persistent single-duct spontaneous discharge may need duct excision for diagnosis. Macroprolactin, a large inactive prolactin complex, can raise measured prolactin without symptoms of excess.",
  },
  normal: {
    beginner: "Each nipple has several tiny openings from milk ducts. A small amount of fluid can be squeezed out of many normal breasts.",
    student:
      "Each breast drains through a number of lactiferous ducts opening on the nipple. Prolactin from the anterior pituitary drives milk production and is held down by hypothalamic dopamine; oestrogen and progesterone block lactation in pregnancy until they fall after delivery.",
    advanced: "Physiological discharge after squeezing, from several ducts and in both breasts, is common in women who are not pregnant and is not itself a sign of disease.",
  },
  keyPoints: [
    "Bilateral, milky, multi-duct: galactorrhoea; check pregnancy, medicines, prolactin and thyroid.",
    "Unilateral, single duct, spontaneous, blood-stained or clear: refer for breast assessment.",
    "Thick green or cream discharge from several ducts in an older woman: usually duct ectasia.",
    "Discharge with a lump, skin change or in a man: urgent suspected cancer referral.",
    "Galactorrhoea with headache or visual field loss: think pituitary macroadenoma.",
  ],
  mechanism: [
    {
      id: "ducts",
      kind: "trigger",
      label: "Lactiferous ducts drain lobules under prolactin control",
      why: {
        beginner: "Milk glands empty through small tubes to the nipple, and a pituitary hormone switches milk making on.",
        student: "Discharge arises when prolactin drives inappropriate lactation, or when a duct is dilated, inflamed or contains a lesion that bleeds or secretes.",
      },
      claims: ["BRP-NIP-010"],
    },
    {
      id: "prl",
      kind: "process",
      label: "Raised prolactin switches on milk production (galactorrhoea)",
      from: [{ id: "ducts", verb: "secrete when", type: "causes" }],
      predict: "Why do antipsychotics and metoclopramide cause milky nipple discharge?",
      why: {
        beginner: "Too much prolactin makes the breasts produce milk outside pregnancy.",
        student: "Prolactin rises when dopamine inhibition is lost (dopamine antagonists, stalk compression), with prolactinoma, pregnancy, primary hypothyroidism (thyrotrophin-releasing hormone stimulates prolactin) and chronic kidney disease (reduced clearance). High prolactin also suppresses gonadotrophins, causing amenorrhoea.",
      },
      claims: ["BRP-NIP-010"],
    },
    {
      id: "ectasia",
      kind: "process",
      label: "Subareolar ducts dilate and fill with debris (duct ectasia)",
      from: [{ id: "ducts", verb: "discharge when", type: "causes" }],
      why: {
        beginner: "With age, ducts behind the nipple widen and collect thick fluid.",
        student: "Dilated ducts with periductal inflammation and fibrosis give thick green, brown or cream discharge from several ducts, sometimes with slit-like nipple retraction. Periductal mastitis, linked to smoking, adds infection and abscess.",
      },
      claims: ["BRP-NIP-010"],
    },
    {
      id: "papilloma",
      kind: "process",
      label: "A benign papillary growth in one duct bleeds (intraductal papilloma)",
      from: [{ id: "ducts", verb: "discharge when", type: "causes" }],
      why: {
        beginner: "A small wart-like growth inside one duct can bleed.",
        student: "A fibrovascular papillary lesion in a large duct near the nipple, usually solitary; its fragile stalk bleeds, giving spontaneous serous or blood-stained single-duct discharge. Some papillomas contain atypia.",
      },
      claims: ["BRP-NIP-010"],
    },
    {
      id: "ca",
      kind: "process",
      label: "Malignant cells fill and erode a duct (DCIS or invasive carcinoma)",
      from: [{ id: "ducts", verb: "discharge when", type: "causes" }],
      why: {
        beginner: "Rarely, cancer cells growing inside a duct cause bleeding from the nipple.",
        student: "DCIS and invasive carcinoma can cause spontaneous single-duct discharge, more often with blood, increasing age, a palpable lump or mammographic microcalcification. Paget's disease of the nipple presents with eczema-like change rather than discharge.",
      },
      claims: ["BRP-NIP-010"],
    },
    {
      id: "milky",
      kind: "symptom",
      label: "Bilateral milky discharge from many ducts",
      from: [{ id: "prl", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Milky fluid from both nipples, often with missed periods.",
        student: "Multi-duct, bilateral, white discharge; ask about pregnancy, medicines, periods, libido, headache and vision.",
      },
      claims: ["BRP-NIP-010"],
    },
    {
      id: "single",
      kind: "sign",
      label: "Spontaneous single-duct blood-stained or clear discharge",
      from: [
        { id: "papilloma", verb: "is seen as", type: "causes" },
        { id: "ca", verb: "is seen as", type: "causes" },
      ],
      why: {
        beginner: "Fluid, sometimes bloody, coming on its own from just one opening.",
        student: "Pressing around the areola to find the trigger point localises the affected duct; this pattern needs specialist imaging and possibly duct excision.",
      },
      claims: ["BRP-NIP-010"],
    },
    {
      id: "prllab",
      kind: "lab",
      label: "Pregnancy test, raised serum prolactin, thyroid and renal function",
      from: [{ id: "prl", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Blood tests show whether prolactin is high and why.",
        student: "Exclude pregnancy; a raised prolactin is repeated and medicines and hypothyroidism are considered before pituitary MRI. Very high levels suggest prolactinoma.",
      },
      claims: ["BRP-NIP-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Missed breast cancer or a pituitary mass compressing the optic chiasm",
      from: [
        { id: "ca", verb: "can be missed, causing", type: "risk" },
        { id: "prl", verb: "can come from a tumour, causing", type: "risk" },
      ],
      why: "Dismissing single-duct bloody discharge can delay diagnosis of DCIS or invasive cancer. A pituitary macroadenoma causing galactorrhoea can compress the optic chiasm (bitemporal field loss) and cause headache and hypopituitarism.",
      claims: ["BRP-NIP-010"],
    },
  ],
  mindMap: [
    { label: "Physiological and hormonal", items: ["Pregnancy and lactation", "Physiological discharge on squeezing", "Prolactinoma", "Dopamine antagonist medicines", "Primary hypothyroidism", "Chronic kidney disease"] },
    { label: "Ductal benign", items: ["Duct ectasia", "Intraductal papilloma", "Fibrocystic change"] },
    { label: "Inflammatory", items: ["Periductal mastitis", "Subareolar abscess", "Lactational mastitis"] },
    { label: "Malignant", items: ["DCIS", "Invasive carcinoma", "Paget's disease of the nipple (with skin change)"] },
    { label: "Red flags", items: ["Blood-stained", "Single duct and spontaneous", "Associated lump", "Skin or nipple change", "Any discharge in a man", "Headache or visual field loss with galactorrhoea"] },
    { label: "Key tests", items: ["Breast examination and trigger point", "Pregnancy test", "Prolactin, thyroid and renal function", "Mammography and ultrasound", "Pituitary MRI if prolactinoma suspected", "Duct excision for diagnosis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Colour, one or both sides, one or several ducts, spontaneous or only on squeezing", node: "single" },
      { text: "Missed periods, possible pregnancy, reduced libido", node: "milky", presents: ["amenorrhoea"] },
      { text: "Antipsychotics, metoclopramide, domperidone or other dopamine antagonists", node: "prl" },
      { text: "Headache or bumping into things on one side", node: "harm", presents: ["headache", "vision-change-loss-acute-and-gradual"] },
      { text: "Tiredness, weight gain and cold intolerance", node: "prllab", presents: ["fatigue", "weight-gain"] },
      { text: "A lump or pain near the nipple, or a smoker with recurrent infection", node: "ectasia", presents: ["breast-lump", "breast-tenderness-pain"] },
    ],
    signs: [
      { text: "Milky discharge from several ducts in both breasts", node: "milky" },
      { text: "Blood-stained or clear discharge from a single duct with a trigger point", node: "single" },
      { text: "Thick green or cream discharge with slit-like nipple retraction", node: "ectasia" },
      { text: "Palpable lump, skin change, eczema-like nipple or axillary nodes", node: "ca", presents: ["skin-lesion", "lymphadenopathy"] },
      { text: "Bitemporal visual field defect", node: "harm" },
    ],
    labs: [
      { text: "Positive pregnancy test or raised prolactin", node: "prllab", claims: ["BRP-NIP-020"] },
      { text: "Raised thyroid-stimulating hormone or impaired renal function", node: "prllab" },
      { text: "Microcalcification or an intraductal mass on imaging", node: "single", claims: ["BRP-NIP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Breast examination including the trigger point, axillae; pregnancy test",
        shows: {
          beginner: "Looks for a lump and finds which opening the fluid comes from.",
          student: "Separates bilateral multi-duct from single-duct discharge and identifies a lump or skin change; testing the fluid for blood can support the history.",
        },
        node: "single",
        claims: ["BRP-NIP-020"],
      },
      { test: "Galactorrhoea: serum prolactin, thyroid function and renal function, with a medicine review", shows: "Hyperprolactinaemia and its secondary causes.", node: "prllab", claims: ["BRP-NIP-020"] },
    ],
    confirmatory: [
      { test: "Breast clinic imaging for single-duct, spontaneous, blood-stained discharge or any red flag: mammography (age dependent) and ultrasound", shows: "Intraductal mass, dilated duct, microcalcification or a solid lesion for biopsy.", node: "papilloma", claims: ["BRP-NIP-020"] },
      { test: "Pituitary MRI and visual field assessment if prolactin is raised without another cause", shows: "Microadenoma or macroadenoma and chiasmal compression.", node: "harm", claims: ["BRP-NIP-020"] },
    ],
    definitive: [
      { test: "Core biopsy of an imaged lesion, or excision of the affected duct when discharge persists with normal imaging", shows: "Papilloma, atypia, DCIS or invasive carcinoma.", node: "ca", claims: ["BRP-NIP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Discharge with a lump, skin change, or in a man: urgent suspected cancer referral; galactorrhoea with visual loss: urgent assessment for pituitary macroadenoma", claims: ["BRP-NIP-001", "BRP-NIP-020"] },
    ],
    firstLine: [
      { action: "Single-duct, spontaneous or blood-stained discharge: refer to a breast clinic for assessment", claims: ["BRP-NIP-001", "BRP-NIP-020"] },
      { action: "Physiological multi-duct discharge on squeezing with normal examination: reassure and advise against repeated expression", claims: ["BRP-NIP-020"] },
    ],
    definitive: [
      { action: "Galactorrhoea: stop or switch a causative medicine where safe, treat hypothyroidism; prolactinoma is usually treated first with a dopamine agonist under endocrinology", claims: ["BRP-NIP-020"] },
      { action: "Papilloma or persistent duct discharge: duct excision; duct ectasia: reassurance, smoking cessation, surgery if troublesome; carcinoma: multidisciplinary treatment", claims: ["BRP-NIP-020"] },
    ],
    escalation: [
      { action: "Refer to endocrinology for unexplained hyperprolactinaemia and to breast surgery for persistent single-duct discharge despite normal imaging", claims: ["BRP-NIP-020"] },
    ],
  },
  reasoning: [
    { answer: "Lactiferous ducts drain lobules to the nipple; prolactin drives milk production under dopamine inhibition." },
    { answer: "Raised prolactin, dilated inflamed ducts, a bleeding papilloma or intraductal carcinoma cause discharge." },
    { answer: "Galactorrhoea comes with menstrual and pituitary effects; ductal lesions bleed or discharge; carcinoma can spread if missed." },
    { answer: "Colour, laterality, number of ducts, spontaneous or expressed, lump, skin change, menstrual history, medicines, headache and vision." },
    { answer: "Common: physiological, duct ectasia, intraductal papilloma, medicine-induced galactorrhoea, pregnancy. Dangerous: DCIS or invasive carcinoma, pituitary macroadenoma. Also periductal mastitis, hypothyroidism, chronic kidney disease." },
    { answer: "Blood-stained or single-duct spontaneous discharge, a lump, skin or nipple change, discharge in a man, and visual field loss or headache." },
    { answer: "Milky bilateral: find the cause of raised prolactin. Single-duct or bloody: imaging and tissue diagnosis. Red flags: urgent referral." },
    { answer: "Pregnancy, causative medicines, an imaging abnormality or persistent discharge with normal imaging change the plan." },
  ],
  twist: {
    change: "The patient is instead a 28-year-old woman with milky discharge from both breasts, six months without a period and a negative pregnancy test; she takes no medicines and has recently noticed she bumps into door frames.",
    consequence: "Hyperprolactinaemia from a pituitary macroadenoma compressing the optic chiasm becomes likely. Check prolactin and other pituitary hormones, arrange formal visual fields and pituitary MRI, and refer urgently to endocrinology.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an antipsychotic medicine can cause milky nipple discharge and missed periods.",
      prompt: "What normally keeps prolactin low?",
      keyPoints: ["Hypothalamic dopamine tonically inhibits prolactin", "Antipsychotics block D2 receptors on lactotrophs", "Prolactin rises", "Prolactin drives lactation", "Prolactin suppresses GnRH, causing amenorrhoea"],
      model: "Prolactin secretion is held down by dopamine from the hypothalamus acting on D2 receptors on pituitary lactotrophs. Antipsychotics block these receptors, so prolactin rises and stimulates milk production. High prolactin also suppresses gonadotrophin-releasing hormone, reducing LH and FSH and causing amenorrhoea.",
      rule: "Block dopamine, release prolactin.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old woman has spontaneous blood-stained discharge from one duct of her right nipple and a 1 cm firm area just beneath the areola.",
      prompt: "What diagnosis must be excluded?",
      keyPoints: ["Older age", "Spontaneous", "Single duct", "Blood-stained", "Palpable mass: carcinoma or DCIS must be excluded urgently"],
      model: "Breast carcinoma (DCIS or invasive). Although a papilloma is possible, her age, blood and a palpable mass need urgent suspected cancer referral for triple assessment.",
      answerLabel: "Breast carcinoma",
      rule: "Bloody, one duct, plus a lump: cancer until proved otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 55-year-old woman who smokes has thick, greenish discharge from several ducts of both nipples and a slit-like retraction of the left nipple. Examination shows no lump.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Duct ectasia", why: "Correct. Thick, coloured multi-duct discharge with slit-like retraction in an older woman." },
        { text: "Prolactinoma", why: "Galactorrhoea is milky, not thick and green.", errorType: "discrimination" },
        { text: "Intraductal papilloma", why: "Usually single-duct, serous or blood-stained.", errorType: "discrimination" },
        { text: "Paget's disease of the nipple", why: "Presents with eczema-like nipple change, not multi-duct discharge.", errorType: "knowledge" },
        { text: "Physiological discharge", why: "Retraction and thick coloured discharge are not physiological.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Duct ectasia causes multi-duct coloured discharge and slit-like (not circumferential) retraction; new retraction still warrants assessment.",
      rule: "Thick, green, many ducts: ectasia.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old woman has milky discharge from both nipples and irregular periods. She takes no medicines.",
      lead: "What is the first investigation?",
      options: [
        { text: "Pregnancy test", why: "Correct. Pregnancy is the commonest cause of raised prolactin and must be excluded first." },
        { text: "Pituitary MRI", why: "Only after raised prolactin is confirmed and other causes are excluded.", errorType: "sequencing" },
        { text: "Mammography", why: "Not indicated for bilateral milky discharge in a young woman.", errorType: "application" },
        { text: "Duct excision", why: "Surgery is for single-duct discharge, not galactorrhoea.", errorType: "application" },
        { text: "Cytology of the discharge", why: "Of little value in galactorrhoea.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Exclude pregnancy, then check prolactin, thyroid and renal function before imaging the pituitary.",
      rule: "Milky discharge: pregnant until proved otherwise.",
    },
    q5: {
      kind: "management",
      stem: "A 44-year-old woman has spontaneous clear discharge from a single duct of one nipple for two months. Examination shows no lump and a pregnancy test is negative.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Referral to a breast clinic for imaging and assessment", why: "Correct. Spontaneous single-duct discharge needs specialist assessment, whatever the colour." },
        { text: "Reassure, as the discharge is not bloody", why: "Clear discharge can still come from papilloma or carcinoma.", errorType: "threshold" },
        { text: "Start a dopamine agonist", why: "This is not galactorrhoea and prolactin has not been measured.", errorType: "application" },
        { text: "Course of antibiotics", why: "No features of infection.", errorType: "application" },
        { text: "Repeat examination in a year", why: "Delays diagnosis of a possible intraductal lesion.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Single-duct spontaneous discharge is a ductal problem until shown otherwise and needs imaging and, if persistent, duct excision.",
      rule: "One duct, on its own: refer.",
    },
  },
  levels: {
    "Lactiferous ducts drain lobules under prolactin control": { beginner: "Ducts carry milk to the nipple" },
    "Raised prolactin switches on milk production (galactorrhoea)": { beginner: "Too much milk hormone" },
    "Subareolar ducts dilate and fill with debris (duct ectasia)": { beginner: "Widened ducts with thick fluid" },
    "A benign papillary growth in one duct bleeds (intraductal papilloma)": { beginner: "A small growth in a duct bleeds" },
    "Malignant cells fill and erode a duct (DCIS or invasive carcinoma)": { beginner: "Cancer in a duct" },
    "Bilateral milky discharge from many ducts": { beginner: "Milky fluid from both sides" },
    "Spontaneous single-duct blood-stained or clear discharge": { beginner: "Fluid from one opening on its own" },
    "Pregnancy test, raised serum prolactin, thyroid and renal function": { beginner: "Blood tests for milk hormone" },
    "Missed breast cancer or a pituitary mass compressing the optic chiasm": { beginner: "Missed cancer or pituitary tumour" },
  },
  enquiry: {
    opening: "Most single-duct bloody discharge comes from benign papillomas, yet the same symptom is how some early cancers first show themselves.",
    questions: [
      {
        question: "Can a non-invasive test reliably tell a papilloma from carcinoma in single-duct nipple discharge?",
        status: "emerging",
        answer: {
          beginner: "Not yet: scans and fluid tests help, but sometimes the duct has to be removed to be sure.",
          student: "Discharge cytology has low sensitivity. Ultrasound and mammography can miss small intraductal lesions; contrast-enhanced breast MRI and ductoscopy are being used in some centres to find lesions and avoid unnecessary surgery.",
          advanced: "The role of MRI and ductoscopy in reducing diagnostic duct excision is being studied, but definitions of a negative work-up and the threshold for surgery vary between services; a normal MRI may allow surveillance in selected women.",
        },
        discriminate: "In women with pathological discharge and normal standard imaging, does a negative MRI reliably exclude malignancy at follow-up?",
        limits: "Studies are mostly single-centre with variable follow-up and reference standards.",
        claims: ["BRP-NIP-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "BRP-NIP-010", text: "Lactiferous duct anatomy and prolactin control by dopamine; causes of hyperprolactinaemia and galactorrhoea; duct ectasia and periductal mastitis; intraductal papilloma; DCIS and invasive carcinoma presenting with discharge; Paget's disease of the nipple; pituitary macroadenoma and chiasmal compression; limits of cytology and imaging in pathological discharge. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "BRP-NIP-001", text: "NICE NG12 (read 2026-12-19): refer on a suspected cancer pathway for breast cancer at 30 and over with an unexplained breast lump with or without pain, or at 50 and over with discharge, retraction or other concerning change in one nipple only; consider suspected cancer referral for skin changes suggesting breast cancer or an unexplained axillary lump at 30 and over; consider non-urgent referral under 30 with an unexplained breast lump.", source: "nice-ng12", locator: "Recommendations 1.4.1 to 1.4.3", review: "unreviewed" },
    { id: "BRP-NIP-020", text: "Breast examination with trigger point; pregnancy test; prolactin, thyroid and renal function and medicine review for galactorrhoea; breast clinic mammography and ultrasound for single-duct, spontaneous or blood-stained discharge; pituitary MRI and visual fields; core biopsy or duct excision; urgent referral for lump, skin change or discharge in a man; reassurance for physiological discharge; dopamine agonist for prolactinoma under endocrinology; management of duct ectasia; endocrine and breast surgical referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
