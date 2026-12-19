import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Breast lump: how lumps arise in the breast (fibroadenoma, cyst, carcinoma, inflammation and fat necrosis) and how
 * triple assessment separates them. Teaching draft, not clinically reviewed. Investigation and referral points come
 * from general UK teaching and have not yet been checked against UK guidance.
 */
export const breastLump: TopicPage = {
  slug: "breast-lump",
  vignette: {
    text:
      "A 57-year-old woman noticed a lump in her right breast while showering three weeks ago. It is painless and has not changed with her cycle; she is post-menopausal. On examination there is a hard, irregular 2 cm lump in the upper outer quadrant that moves little over the underlying tissue, with slight dimpling of the overlying skin when she raises her arms. There is a firm node in the right axilla.",
    question: "What is the most likely cause, and what should happen first?",
    reveal:
      "This is suspicious for breast carcinoma: a hard, irregular, painless lump with skin tethering and an axillary node in a post-menopausal woman. She needs an urgent suspected cancer referral to a breast clinic for triple assessment on the same visit: clinical examination, imaging (mammography with ultrasound) and tissue sampling by core needle biopsy, with ultrasound-guided sampling of the axillary node. Reassurance from examination alone is never enough.",
  },
  summary: {
    beginner:
      "Most breast lumps are not cancer. Young women often have smooth, movable lumps of overgrown gland tissue, and women in their forties often have fluid-filled sacs. Cancer tends to be hard, irregular and stuck down. Every new lump is checked with the same three steps: an examination, a scan and a sample of tissue.",
    student:
      "The common causes change with age: fibroadenoma in young women, cysts in the decade or so before the menopause, and carcinoma rising with age, especially after the menopause. Fat necrosis follows trauma, and abscess occurs mainly in lactation. A new discrete lump needs triple assessment: clinical examination, imaging (ultrasound in younger women, mammography plus ultrasound in older women) and tissue sampling (core needle biopsy; aspiration for a simple cyst). The three are scored together and must agree; any discordance leads to further sampling or excision.",
    advanced:
      "Clinical features overlap: a phyllodes tumour can look like a fibroadenoma but grows fast; fat necrosis can be hard, irregular and tethered and mimic carcinoma on imaging; lobular carcinoma may present as thickening rather than a discrete lump. Dense breast tissue in younger women lowers mammographic sensitivity, which is why ultrasound leads there. Concordance across the three arms, not any single test, carries the diagnostic weight.",
  },
  normal: {
    beginner: "The breast is made of milk glands and ducts sitting in fat and supporting tissue, and it changes each month with hormones.",
    student:
      "The functional unit is the terminal duct lobular unit (TDLU), lined by luminal epithelium and myoepithelium and set in fibrous and fatty stroma. Oestrogen and progesterone drive cyclical proliferation, so normal breasts feel lumpier and more tender before a period. Lymph drains mainly to the axillary nodes.",
    advanced: "With age, lobules involute and fat replaces glandular stroma, so breasts become less dense and lumps stand out more on mammography; this is one reason imaging choice depends on age.",
  },
  keyPoints: [
    "Every new discrete breast lump gets triple assessment: examination, imaging and tissue sampling.",
    "Hard, irregular, fixed, painless lump with skin or nipple changes or axillary nodes: suspect cancer.",
    "Smooth, mobile, rubbery lump in a young woman: likely fibroadenoma, still assessed.",
    "Cysts are smooth and may appear quickly; aspirate and re-image if they recur or the fluid is bloody.",
    "Refer suspected cancer urgently; never reassure on examination alone.",
  ],
  mechanism: [
    {
      id: "tdlu",
      kind: "trigger",
      label: "Hormone-responsive lobules and ducts in fibrofatty stroma",
      why: {
        beginner: "Breast glands grow and shrink with hormones, and anything that overgrows or fills up can be felt as a lump.",
        student: "The terminal duct lobular unit and its stroma respond to oestrogen and progesterone; a lump forms when epithelium or stroma proliferates, a lobule fills with fluid, or inflammation or malignancy produces a mass.",
      },
      claims: ["BRP-LMP-010"],
    },
    {
      id: "fibro",
      kind: "process",
      label: "Stroma and epithelium overgrow together (fibroadenoma)",
      from: [{ id: "tdlu", verb: "can produce, when", type: "causes" }],
      why: {
        beginner: "A small bundle of gland and supporting tissue grows into a neat, smooth ball.",
        student: "A benign biphasic proliferation of lobular stroma and epithelium, common in young women; well circumscribed, so it moves freely ('breast mouse'). Most stay the same size or shrink.",
      },
      claims: ["BRP-LMP-010"],
    },
    {
      id: "cyst",
      kind: "process",
      label: "Lobules dilate and fill with fluid (cyst)",
      from: [{ id: "tdlu", verb: "can produce, when", type: "causes" }],
      why: {
        beginner: "A milk gland fills with fluid like a small balloon.",
        student: "Part of benign involutional change around the perimenopause: dilated acini fill with fluid, giving a smooth, sometimes tender lump that can appear quickly. Ultrasound shows a simple anechoic cyst.",
      },
      claims: ["BRP-LMP-010"],
    },
    {
      id: "ca",
      kind: "process",
      label: "Malignant epithelium invades the stroma (carcinoma)",
      from: [{ id: "tdlu", verb: "can produce, when", type: "causes" }],
      predict: "Why does an invasive cancer pull the overlying skin into a dimple?",
      why: {
        beginner: "Cancer cells grow out of the ducts into the surrounding tissue and pull on it as they spread.",
        student: "Invasive ductal (no special type) and lobular carcinoma arise from TDLU epithelium. Invasion provokes a fibrous (desmoplastic) reaction that shortens suspensory ligaments, causing skin tethering and nipple retraction. Risk rises with age, oestrogen exposure, family history and BRCA variants.",
      },
      claims: ["BRP-LMP-010"],
    },
    {
      id: "infl",
      kind: "process",
      label: "Infection or injured fat causes an inflammatory mass (abscess, fat necrosis)",
      from: [{ id: "tdlu", verb: "can produce, when", type: "causes" }],
      why: {
        beginner: "An infection or a bruise deep in the fatty tissue can form a lump.",
        student: "Lactational abscess follows mastitis; non-lactational periductal abscess is linked to smoking. Fat necrosis follows trauma or surgery and heals with fibrosis that can be hard and tethered.",
      },
      claims: ["BRP-LMP-010"],
    },
    {
      id: "benignsign",
      kind: "sign",
      label: "Smooth, mobile, well-defined lump",
      from: [
        { id: "fibro", verb: "is felt as", type: "causes" },
        { id: "cyst", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "A lump that is smooth and slips under the fingers is more often harmless.",
        student: "Rubbery and very mobile suggests fibroadenoma; smooth, fluctuant or tense, sometimes tender, suggests a cyst. Benign features lower suspicion but do not remove the need for imaging and, where indicated, sampling.",
      },
      claims: ["BRP-LMP-010"],
    },
    {
      id: "malsign",
      kind: "sign",
      label: "Hard, irregular, fixed lump with skin or nipple change",
      from: [{ id: "ca", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A hard, craggy lump that is stuck down, with puckered skin or a pulled-in nipple, is worrying.",
        student: "Fixation to skin or chest wall, dimpling, peau d'orange (lymphatic obstruction), new nipple inversion and palpable axillary nodes all raise suspicion of carcinoma. Fat necrosis can mimic these features.",
      },
      claims: ["BRP-LMP-010"],
    },
    {
      id: "triple",
      kind: "lab",
      label: "Triple assessment: examination, imaging and core biopsy",
      from: [
        { id: "ca", verb: "is confirmed by", type: "reveals" },
        { id: "fibro", verb: "is characterised by", type: "reveals" },
      ],
      why: {
        beginner: "A doctor examines, a scan looks inside and a needle takes a small sample to look at under a microscope.",
        student: "Each arm is graded for suspicion; histology from core biopsy gives the diagnosis, and for carcinoma the type, grade and receptor status (oestrogen receptor, progesterone receptor, HER2) that guide treatment.",
      },
      claims: ["BRP-LMP-020"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Spread to axillary nodes and distant organs",
      from: [{ id: "ca", verb: "can progress to", type: "risk" }],
      why: "Carcinoma spreads by lymphatics to the axilla and by blood to bone, liver, lung and brain; a delayed diagnosis can mean a higher stage at presentation. Bone pain, breathlessness, jaundice or neurological symptoms with a breast lump suggest metastases.",
      claims: ["BRP-LMP-010"],
    },
  ],
  mindMap: [
    { label: "Benign proliferation", items: ["Fibroadenoma", "Phyllodes tumour (usually benign, can recur)", "Intraductal papilloma", "Fibrocystic change"] },
    { label: "Fluid", items: ["Simple cyst", "Galactocele (lactation)"] },
    { label: "Inflammatory and traumatic", items: ["Lactational abscess", "Periductal abscess", "Fat necrosis"] },
    { label: "Malignant", items: ["Invasive ductal (no special type) carcinoma", "Invasive lobular carcinoma", "Inflammatory breast cancer", "Lymphoma or metastasis (rare)"] },
    { label: "Not breast tissue", items: ["Lipoma", "Sebaceous cyst", "Chest wall or rib lesion"] },
    { label: "Red flags", items: ["Hard, irregular or fixed lump", "Skin dimpling or peau d'orange", "New nipple inversion or bloody discharge", "Axillary lump", "Lump in a man", "Bone pain or weight loss"] },
    { label: "Key tests", items: ["Clinical breast examination", "Ultrasound", "Mammography", "Core needle biopsy", "Cyst aspiration"] },
  ],
  presentation: {
    symptoms: [
      { text: "When it was noticed, whether it has grown, and whether it changes with the menstrual cycle", node: "tdlu" },
      { text: "Painless lump that has grown steadily", node: "ca", claims: ["BRP-LMP-010"] },
      { text: "Painful, red, hot lump during breastfeeding, with fever", node: "infl", presents: ["breast-tenderness-pain", "fever"] },
      { text: "Nipple discharge, especially bloody, or a new inverted nipple", node: "malsign", presents: ["nipple-discharge"] },
      { text: "Family history of breast or ovarian cancer, previous breast disease, hormone therapy", node: "ca", presents: ["family-history-of-possible-genetic-disorder"] },
      { text: "Bone pain, breathlessness or weight loss", node: "spread", presents: ["bone-pain", "weight-loss"] },
    ],
    signs: [
      { text: "Smooth, rubbery, highly mobile lump in a young woman", node: "benignsign" },
      { text: "Smooth, fluctuant or tense lump, sometimes tender", node: "benignsign" },
      { text: "Hard, irregular lump fixed to skin or chest wall; dimpling or peau d'orange", node: "malsign", presents: ["skin-lesion"] },
      { text: "Palpable axillary or supraclavicular nodes", node: "spread", presents: ["lymphadenopathy"] },
    ],
    labs: [
      { text: "Ultrasound: solid well-defined mass, simple cyst, or irregular hypoechoic mass with shadowing", node: "triple", claims: ["BRP-LMP-020"] },
      { text: "Mammography: spiculated mass or microcalcification", node: "triple", claims: ["BRP-LMP-020"] },
      { text: "Core biopsy histology and receptor status", node: "triple", claims: ["BRP-LMP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full breast and axillary examination of both sides, with a chaperone offered",
        shows: {
          beginner: "Feels the lump and checks the other breast and the armpits.",
          student: "Size, position, consistency, mobility, skin and nipple changes, and regional nodes; graded for suspicion as the clinical arm of triple assessment.",
        },
        node: "benignsign",
        claims: ["BRP-LMP-020"],
      },
      { test: "Urgent suspected cancer referral to a breast clinic when the lump is unexplained or suspicious", shows: "Gives same-visit triple assessment at a one-stop clinic.", node: "malsign", claims: ["BRP-LMP-001"] },
    ],
    confirmatory: [
      { test: "Ultrasound (first imaging in younger women); mammography plus ultrasound in older women", shows: "Solid or cystic; benign or suspicious features; axillary nodes.", node: "triple", claims: ["BRP-LMP-020"] },
      { test: "Core needle biopsy (image guided) of a solid lesion; aspiration of a symptomatic cyst", shows: "Histological diagnosis; cyst fluid that is bloody or a lump that persists after aspiration needs further assessment.", node: "triple", claims: ["BRP-LMP-020"] },
    ],
    definitive: [
      { test: "Multidisciplinary team review of combined results; staging imaging for proven cancer when indicated", shows: "Concordant benign results allow discharge; discordance leads to repeat biopsy or excision; staging defines spread.", node: "spread", claims: ["BRP-LMP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Take a focused history and examine both breasts and axillae; refer urgently to a breast clinic if the lump is unexplained or has suspicious features", claims: ["BRP-LMP-001", "BRP-LMP-020"] },
      { action: "Suspected abscess with systemic illness: same-day surgical or breast assessment for drainage and antibiotics", claims: ["BRP-LMP-020"] },
    ],
    firstLine: [
      { action: "Fibroadenoma confirmed on triple assessment: reassurance and observation; excision if large, growing or the patient prefers", claims: ["BRP-LMP-020"] },
      { action: "Simple cyst: aspirate if symptomatic; re-image and sample if blood-stained fluid, a residual mass or rapid recurrence", claims: ["BRP-LMP-020"] },
    ],
    definitive: [
      { action: "Breast cancer: treatment planned by the breast multidisciplinary team (surgery, with radiotherapy, endocrine therapy, chemotherapy or targeted therapy according to stage and receptor status)", claims: ["BRP-LMP-020"] },
    ],
    escalation: [
      { action: "Consider referral for genetic assessment when the family history suggests an inherited cancer risk; offer specialist breast care nurse support after a cancer diagnosis", claims: ["BRP-LMP-020"] },
    ],
  },
  reasoning: [
    { answer: "Breast lobules and ducts sit in fibrous and fatty stroma and change cyclically under oestrogen and progesterone." },
    { answer: "Benign overgrowth (fibroadenoma), fluid filling (cyst), malignant invasion (carcinoma) or inflammation and injured fat produce a palpable mass." },
    { answer: "Benign lumps cause anxiety or discomfort; carcinoma spreads to the axilla and beyond if diagnosis is delayed." },
    { answer: "Age, onset, growth, pain, cyclical change, nipple and skin changes, axillary lumps and risk factors such as family history." },
    { answer: "Common: fibroadenoma in young women, cysts around the perimenopause, fibrocystic change. Dangerous: carcinoma (rising with age), inflammatory cancer mimicking infection. Also abscess, fat necrosis, lipoma." },
    { answer: "Hard, irregular, fixed lump; skin dimpling or peau d'orange; nipple inversion or bloody discharge; axillary nodes; any lump in a man; symptoms of metastasis." },
    { answer: "Every new discrete lump goes to triple assessment; benign concordant results allow reassurance, while suspicion leads to biopsy and multidisciplinary planning." },
    { answer: "Discordance between examination, imaging and histology; pregnancy or lactation; a strong family history; and signs of spread change the plan." },
  ],
  twist: {
    change: "The patient is instead a 23-year-old woman with a smooth, rubbery, very mobile 2 cm lump and no skin or nodal changes.",
    consequence: "A fibroadenoma becomes the most likely cause. She still needs assessment with ultrasound, and core biopsy if imaging is not clearly benign or she is older; once triple assessment is concordant and benign, reassurance and observation are reasonable.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an invasive breast carcinoma causes dimpling of the overlying skin.",
      prompt: "What happens to the tissue around invading tumour cells?",
      keyPoints: ["Tumour invades the stroma", "Desmoplastic fibrous reaction", "Fibrosis shortens suspensory (Cooper's) ligaments", "Ligaments pull the skin inward", "Dimpling, worse on arm raising"],
      model: "Invasive carcinoma provokes a fibrous desmoplastic reaction in the stroma. The fibrosis involves and shortens the suspensory ligaments that attach the breast to the skin, so the skin is drawn inward and dimples, especially when the arms are raised. Blocked dermal lymphatics add peau d'orange.",
      rule: "Fibrosis pulls skin in: think cancer.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman has a red, swollen, warm breast for three weeks that has not improved with antibiotics. The skin looks like orange peel and there is no fever.",
      prompt: "What dangerous diagnosis must be excluded?",
      keyPoints: ["Not breastfeeding", "No fever, no response to antibiotics", "Peau d'orange from dermal lymphatic invasion", "Inflammatory breast cancer", "Urgent breast clinic referral"],
      model: "Inflammatory breast cancer, in which tumour blocks dermal lymphatics and mimics infection. She needs urgent referral for triple assessment with skin and tissue biopsy.",
      answerLabel: "Inflammatory breast cancer",
      rule: "Mastitis that does not settle in an older woman: think cancer.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 46-year-old woman has a smooth, slightly tender lump that appeared over a week. Ultrasound shows an anechoic, thin-walled lesion with posterior acoustic enhancement.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Simple breast cyst", why: "Correct. Perimenopausal age, rapid onset and classic ultrasound appearance." },
        { text: "Fibroadenoma", why: "Solid on ultrasound and typical of younger women.", errorType: "reading" },
        { text: "Invasive ductal carcinoma", why: "Usually an irregular solid hypoechoic mass with shadowing, not anechoic.", errorType: "reading" },
        { text: "Fat necrosis", why: "Follows trauma and is usually solid or oily, often with irregular features.", errorType: "discrimination" },
        { text: "Lactational abscess", why: "Occurs during breastfeeding with fever and inflammation.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A smooth lump of quick onset around the perimenopause with an anechoic, thin-walled lesion on ultrasound is a simple cyst.",
      rule: "Black, smooth and behind it bright: simple cyst.",
    },
    q4: {
      kind: "investigation",
      stem: "A 61-year-old woman at a one-stop breast clinic has a 1.5 cm hard, irregular lump. Mammography shows a spiculated mass.",
      lead: "What is the next investigation to establish the diagnosis?",
      options: [
        { text: "Image-guided core needle biopsy", why: "Correct. Gives histology, grade and receptor status." },
        { text: "Repeat mammography in 6 months", why: "Delays diagnosis of a likely cancer.", errorType: "application" },
        { text: "Serum tumour markers", why: "Not diagnostic for a breast lump.", errorType: "knowledge" },
        { text: "Whole-body CT before tissue diagnosis", why: "Staging follows, not replaces, histological diagnosis.", errorType: "sequencing" },
        { text: "Fine needle aspiration of the lump as the definitive test", why: "Cytology cannot reliably show invasion or give receptor status; core biopsy is preferred.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The tissue arm of triple assessment for a solid suspicious lump is image-guided core biopsy.",
      rule: "Solid and suspicious: core it.",
    },
    q5: {
      kind: "management",
      stem: "A 52-year-old woman tells her GP about a new, painless lump in her left breast. The GP feels a firm 2 cm lump with no skin changes.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent suspected cancer referral to a breast clinic", why: "Correct. An unexplained lump in a woman of this age needs urgent triple assessment." },
        { text: "Review after her next period", why: "She is likely peri- or post-menopausal, and waiting delays a possible cancer diagnosis.", errorType: "threshold" },
        { text: "Reassure because there are no skin changes", why: "Absence of skin change does not exclude cancer.", errorType: "reading" },
        { text: "Course of antibiotics", why: "No features of infection.", errorType: "application" },
        { text: "Request a GP-arranged mammogram and review the report", why: "The breast clinic performs full triple assessment; imaging alone delays diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "An unexplained breast lump in an adult woman, particularly over 30 and certainly at 52, should be referred urgently for triple assessment.",
      rule: "New lump in an older woman: refer urgently.",
      safetyCritical: true,
    },
  },
  levels: {
    "Hormone-responsive lobules and ducts in fibrofatty stroma": { beginner: "Breast glands change with hormones" },
    "Stroma and epithelium overgrow together (fibroadenoma)": { beginner: "A smooth harmless overgrowth" },
    "Lobules dilate and fill with fluid (cyst)": { beginner: "A gland fills with fluid" },
    "Malignant epithelium invades the stroma (carcinoma)": { beginner: "Cancer cells spread into tissue" },
    "Infection or injured fat causes an inflammatory mass (abscess, fat necrosis)": { beginner: "Infection or a deep bruise" },
    "Smooth, mobile, well-defined lump": { beginner: "Smooth lump that moves" },
    "Hard, irregular, fixed lump with skin or nipple change": { beginner: "Hard lump stuck down" },
    "Triple assessment: examination, imaging and core biopsy": { beginner: "Examine, scan and sample" },
    "Spread to axillary nodes and distant organs": { beginner: "Cancer spreads further" },
  },
  enquiry: {
    opening: "Fibroadenomas are common in young women and most stay the same or shrink; only a small minority of lumps in this age group are malignant.",
    questions: [
      {
        question: "Why do some fibroadenomas shrink after the menopause while carcinomas keep growing?",
        status: "established",
        answer: {
          beginner: "Fibroadenomas depend on the body's hormones, so when hormone levels fall they shrink; cancers grow on their own.",
          student: "Fibroadenoma stroma and epithelium respond to oestrogen and progesterone like normal lobules, so they can enlarge in pregnancy and involute after the menopause. Carcinoma has acquired genetic changes that let it proliferate autonomously, though many cancers remain oestrogen-sensitive, which endocrine therapy exploits.",
          advanced: "Recurrent mutations in stromal genes (MED12 in particular) are found in many fibroadenomas and phyllodes tumours, suggesting a stromal driver that remains hormonally regulated; why only some phyllodes tumours progress is less well understood.",
        },
        discriminate: "Do stromal mutation profiles predict which fibroepithelial lesions will grow or recur?",
        limits: "Molecular findings come from surgical series and may not represent lumps that are simply observed.",
        claims: ["BRP-LMP-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "BRP-LMP-010", text: "Breast terminal duct lobular unit structure and hormonal responsiveness; mechanisms and clinical features of fibroadenoma, phyllodes tumour, cysts, fat necrosis, abscess and invasive carcinoma; skin tethering and peau d'orange; lymphatic and haematogenous spread; hormonal dependence of fibroadenoma and stromal mutations in fibroepithelial lesions. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "BRP-LMP-001", text: "NICE NG12 (read 2026-12-19): refer on a suspected cancer pathway for breast cancer at 30 and over with an unexplained breast lump with or without pain, or at 50 and over with discharge, retraction or other concerning change in one nipple only; consider suspected cancer referral for skin changes suggesting breast cancer or an unexplained axillary lump at 30 and over; consider non-urgent referral under 30 with an unexplained breast lump.", source: "nice-ng12", locator: "Recommendations 1.4.1 to 1.4.3", review: "unreviewed" },
    { id: "BRP-LMP-020", text: "Bilateral breast and axillary examination; urgent suspected cancer referral for an unexplained or suspicious lump; one-stop triple assessment with ultrasound in younger women and mammography plus ultrasound in older women; image-guided core biopsy and cyst aspiration; multidisciplinary review and staging; management of fibroadenoma, cysts and abscess; multidisciplinary cancer treatment by stage and receptor status; genetic referral for significant family history. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
