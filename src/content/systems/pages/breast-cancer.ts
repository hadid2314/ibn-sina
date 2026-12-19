import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Breast cancer. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; referral, investigation and management not yet checked against NICE or other UK guidance.
 */
export const breastCancer: TopicPage = {
  slug: "breast-cancer",
  vignette: {
    text:
      "A 61-year-old woman found a lump in the upper outer part of her right breast three weeks ago. It does not hurt. Her periods stopped at 55 and she has taken combined hormone replacement therapy for six years. The lump is hard, irregular and about 2 cm across. When she raises her arms the skin over it dimples. There is a firm, mobile node in the right axilla.",
    question: "Why is this lump hard and irregular, and why does the skin pull in over it?",
    reveal:
      "Invasive breast cancer. Malignant cells from the lining of a duct have broken through into the surrounding tissue and provoked a dense, scar-like reaction, which makes the lump hard and irregular and shortens the ligaments that run from the breast to the skin. She needs an urgent suspected cancer referral for triple assessment: examination, mammography with ultrasound, and a core biopsy that also reports hormone and HER2 receptor status. The axillary node is assessed by ultrasound and biopsy.",
  },
  summary: {
    beginner:
      "Breast cancer starts in the cells lining the milk ducts or milk glands. The usual sign is a hard lump that does not hurt; others are a change in the skin or nipple. It is the commonest cancer in women in the UK. It is diagnosed by examination, a scan and a needle sample, and treated with surgery together with radiotherapy, hormone-blocking tablets, chemotherapy or targeted drugs, chosen to fit the type of cancer. Screening with mammograms finds many cancers before they can be felt.",
    student:
      "Breast cancer is an adenocarcinoma arising in the terminal duct lobular unit. Most are invasive carcinoma of no special type (ductal); invasive lobular carcinoma is the next commonest. Ductal carcinoma in situ (DCIS) is the non-invasive precursor, usually found as microcalcification on screening. Risk factors: increasing age, family history and BRCA1 or BRCA2 variants, longer oestrogen exposure (early menarche, late menopause, nulliparity, late first pregnancy), combined hormone replacement therapy (HRT), obesity after the menopause, alcohol and previous chest radiotherapy. It presents as a hard, irregular, painless lump, skin tethering, nipple inversion or bloodstained discharge, or an axillary lump, or through the NHS screening programme (mammography every three years from 50 until the 71st birthday). Diagnosis is by triple assessment. Tumours are tested for oestrogen receptor (ER), progesterone receptor (PR) and human epidermal growth factor receptor 2 (HER2). Treatment combines surgery (wide local excision with radiotherapy, or mastectomy) with sentinel lymph node biopsy (SLNB), and systemic therapy by receptor status: tamoxifen before the menopause or an aromatase inhibitor after it for ER-positive disease, trastuzumab for HER2-positive disease, and chemotherapy for higher-risk disease.",
    advanced:
      "Receptor status is a practical stand-in for intrinsic molecular subtypes (luminal A and B, HER2-enriched, basal-like), and the two do not map exactly. Lobular carcinoma loses E-cadherin, grows in single files without much stromal reaction, and so can be impalpable and occult on mammography. ER-positive disease can relapse decades later, which is why the simple idea of a five-year cure does not hold. Screening also finds lesions that would never have caused harm, so overdiagnosis is part of the balance.",
  },
  normal: {
    beginner: "The breast is made of milk glands, the ducts that drain them to the nipple, and supporting fat and fibrous tissue. Hormones make the glands grow and settle each month.",
    student:
      "The functional unit is the terminal duct lobular unit, lined by an inner luminal epithelium and an outer myoepithelial layer on a basement membrane. Oestrogen drives ductal growth and progesterone lobular development. Suspensory (Cooper) ligaments run from the deep fascia to the skin. Most lymph drains to the axillary nodes, some to the internal mammary chain.",
    advanced: "Each menstrual cycle brings a round of epithelial proliferation and apoptosis; lifetime number of cycles is one explanation for the link between reproductive history and risk.",
  },
  keyPoints: [
    "A hard, irregular, painless lump with skin or nipple change is cancer until shown otherwise.",
    "Triple assessment: examination, imaging and core biopsy.",
    "ER, PR and HER2 status decide systemic treatment.",
    "Tamoxifen before the menopause; an aromatase inhibitor after it.",
    "Wide local excision is followed by radiotherapy; the axilla is staged by sentinel node biopsy.",
    "Screening: mammography every three years from 50 until the 71st birthday.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Age, oestrogen exposure, inherited BRCA variants",
      why: {
        beginner: "Risk rises with age, with more years of exposure to the body's own or prescribed hormones, and in families that carry certain faulty genes.",
        student: "Oestrogen drives proliferation of luminal cells, so mutations accumulate with more cycles. BRCA1 and BRCA2 are needed for repair of double-strand DNA breaks; inherited loss of one copy raises lifetime risk of breast and ovarian cancer. Breastfeeding is modestly protective.",
      },
      claims: ["BR-CA-010"],
    },
    {
      id: "insitu",
      kind: "process",
      label: "Carcinoma in situ within the duct",
      from: [{ id: "risk", verb: "lead by accumulated mutations to", type: "causes" }],
      why: {
        beginner: "Abnormal cells multiply inside a duct but stay within its wall. They cannot spread at this stage.",
        student: "DCIS fills the duct but the myoepithelial layer and basement membrane are intact. Central necrosis calcifies, giving the microcalcification seen on mammography. Not all DCIS progresses.",
      },
      claims: ["BR-CA-010"],
    },
    {
      id: "invasive",
      kind: "process",
      label: "Invasive carcinoma breaches the basement membrane",
      from: [{ id: "insitu", verb: "progresses to", type: "causes" }],
      why: {
        beginner: "The cells break out of the duct into the surrounding breast, where they can reach lymph and blood vessels.",
        student: "Invasion provokes a fibrous (desmoplastic) stromal response. Grade, size, node status and receptor expression determine behaviour.",
      },
      claims: ["BR-CA-010"],
    },
    {
      id: "lump",
      kind: "sign",
      label: "Hard, irregular, painless lump",
      from: [{ id: "invasive", verb: "with its fibrous reaction forms", type: "causes" }],
      why: {
        beginner: "The cancer and the scar-like tissue around it make a hard lump with an uneven edge that is fixed in the breast.",
        student: "Desmoplasia gives the stony, ill-defined mass and the spiculated outline on mammography. Fixation to the chest wall or skin indicates local advance.",
      },
      claims: ["BR-CA-010"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Skin tethering, nipple inversion, peau d'orange",
      from: [{ id: "invasive", verb: "shortens ligaments and blocks dermal lymphatics, causing", type: "causes" }],
      predict: "The ligaments of the breast run from deep fascia to skin. What will you see if a tumour shortens them, and what if it blocks the lymphatics of the skin?",
      why: {
        beginner: "The growth pulls on the fibres that tie the breast to the skin, so the skin dimples or the nipple turns in. Blocked drainage makes the skin swell and look like orange peel.",
        student: "Infiltration of Cooper ligaments tethers skin; involvement of ducts retracts the nipple; dermal lymphatic obstruction causes oedema pitted at hair follicles (peau d'orange). Paget disease of the nipple is an eczema-like change from malignant cells in the epidermis.",
      },
      claims: ["BR-CA-010"],
    },
    {
      id: "receptors",
      kind: "lab",
      label: "Core biopsy: carcinoma with ER, PR and HER2 status",
      from: [{ id: "invasive", verb: "is characterised by", type: "reveals" }],
      why: {
        beginner: "A needle sample shows the cancer under the microscope and which signals it uses to grow. Those signals can be blocked by specific medicines.",
        student: "ER and PR positive tumours respond to endocrine therapy. HER2 overexpression predicts faster growth and response to trastuzumab. Tumours negative for all three (triple negative) are more often high grade, commoner with BRCA1, and rely on chemotherapy.",
      },
      claims: ["BR-CA-010"],
    },
    {
      id: "nodes",
      kind: "complication",
      label: "Spread to axillary lymph nodes",
      from: [{ id: "invasive", verb: "enters lymphatics and reaches", type: "causes" }],
      why: {
        beginner: "Cancer cells travel first to the glands in the armpit. Whether they are involved is one of the best guides to outlook.",
        student: "The sentinel node is the first to receive drainage from the tumour; if it is clear, the rest of the axilla is very likely clear. Node status is a major prognostic factor.",
      },
      claims: ["BR-CA-010"],
    },
    {
      id: "mets",
      kind: "complication",
      label: "Metastases to bone, liver, lung and brain",
      from: [{ id: "invasive", verb: "spreads by blood to", type: "risk" }, { id: "nodes", verb: "signals a higher risk of", type: "risk" }],
      why: {
        beginner: "Cells can settle in the bones, liver, lungs or brain, sometimes years later. At that stage treatment controls the disease but does not usually cure it.",
        student: "Bone is the commonest site: pain, pathological fracture, hypercalcaemia and spinal cord compression. Others are pleural effusion, liver capsule pain and jaundice, and seizures or focal deficit from brain metastases.",
      },
      claims: ["BR-CA-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Increasing age", "Family history, BRCA1 and BRCA2", "Early menarche, late menopause", "Nulliparity", "Combined HRT", "Obesity after menopause", "Alcohol"] },
    { label: "Types", items: ["Invasive carcinoma of no special type", "Invasive lobular", "DCIS", "Inflammatory", "Paget disease of the nipple"] },
    { label: "Triple assessment", items: ["Clinical examination", "Mammography and ultrasound", "Core biopsy"] },
    { label: "Receptors", items: ["ER", "PR", "HER2", "Triple negative"] },
    { label: "Local treatment", items: ["Wide local excision", "Mastectomy", "Sentinel node biopsy", "Axillary clearance", "Radiotherapy"] },
    { label: "Systemic treatment", items: ["Tamoxifen", "Aromatase inhibitor", "Trastuzumab", "Chemotherapy", "Bisphosphonate"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless breast lump", node: "lump", presents: ["breast-lump"] },
      { text: "Nipple inversion, bloodstained discharge or a scaly, eczema-like nipple", node: "skin", presents: ["nipple-discharge"] },
      { text: "Change in the shape or skin of the breast", node: "skin" },
      { text: "Lump in the axilla", node: "nodes", presents: ["lymphadenopathy"] },
      { text: "No symptoms: abnormality on screening mammography", node: "insitu", presents: ["incidental-findings"] },
      { text: "Bone pain, breathlessness, weight loss or confusion in metastatic disease", node: "mets", presents: ["bone-pain", "back-pain", "weight-loss"] },
    ],
    signs: [
      { text: "Hard, irregular lump, sometimes fixed to skin or chest wall", node: "lump", presents: ["breast-lump"] },
      { text: "Skin dimpling on raising the arms, peau d'orange, ulceration", node: "skin" },
      { text: "Firm axillary or supraclavicular nodes", node: "nodes" },
      { text: "Arm swelling after axillary treatment (lymphoedema)", node: "nodes", presents: ["swollen-limb-s"] },
    ],
    labs: [
      { text: "Mammography: spiculated mass or clustered microcalcification", node: "insitu" },
      { text: "Core biopsy: invasive carcinoma, grade, ER, PR and HER2", node: "receptors" },
      { text: "Raised calcium or alkaline phosphatase with bone metastases", node: "mets" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of both breasts, axillae and supraclavicular fossae",
        shows: {
          beginner: "The doctor looks and feels for a lump, skin or nipple changes and swollen glands.",
          student: "First part of triple assessment. Each part is scored for suspicion and all three must agree before a lump is called benign.",
        },
        node: "lump",
        claims: ["BR-CA-001", "BR-CA-020"],
      },
      { test: "Imaging: mammography, with ultrasound of the lump and axilla; ultrasound alone is usual in younger women with dense breasts", shows: "A spiculated mass, distortion or microcalcification on mammography; an irregular solid mass on ultrasound. Magnetic resonance imaging is used selectively, for example in lobular cancer or high-risk screening.", node: "insitu", claims: ["BR-CA-001", "BR-CA-020"] },
    ],
    confirmatory: [
      { test: "Image-guided core biopsy of the lesion, and needle sampling of abnormal axillary nodes", shows: "Confirms invasive or in situ carcinoma and gives type, grade and receptor status.", node: "receptors", claims: ["BR-CA-001"] },
    ],
    definitive: [
      { test: "Sentinel lymph node biopsy at surgery when the axilla is clinically and radiologically clear", shows: "Stages the axilla with less arm morbidity than clearance.", node: "nodes", claims: ["BR-CA-001"] },
      { test: "Staging CT or bone scan only for locally advanced disease or symptoms that suggest metastases", shows: "Distant spread. Not routine in early breast cancer.", node: "mets", claims: ["BR-CA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent suspected cancer referral for an unexplained breast lump in people aged 30 and over, and for unilateral nipple discharge, retraction or other concerning nipple change in people aged 50 and over; consider it for skin changes that suggest cancer or an unexplained axillary lump", claims: ["BR-CA-020"] },
      { action: "Emergencies of metastatic disease: treat hypercalcaemia, and arrange urgent whole-spine MRI for suspected spinal cord compression", claims: ["BR-CA-020"] },
    ],
    firstLine: [
      { action: "Plan treatment at a breast multidisciplinary team meeting, with a named breast care nurse", claims: ["BR-CA-001"] },
      { action: "Surgery to the breast: wide local excision followed by radiotherapy, or mastectomy with the offer of reconstruction", detail: "Mastectomy is favoured for multifocal disease, a large tumour in a small breast, or patient choice. Breast-conserving surgery with radiotherapy gives equivalent survival for suitable tumours.", claims: ["BR-CA-001", "BR-CA-020"] },
      { action: "Surgery to the axilla: sentinel node biopsy if clinically node negative; further axillary treatment (clearance or radiotherapy) if nodes are involved", claims: ["BR-CA-001"] },
    ],
    definitive: [
      { action: "ER-positive disease: adjuvant endocrine therapy for at least 5 years; after the menopause an aromatase inhibitor (anastrozole, letrozole) for medium or high recurrence risk and tamoxifen for low risk; before the menopause a shared decision between tamoxifen alone and ovarian function suppression with tamoxifen or an aromatase inhibitor", detail: "Tamoxifen raises the risk of venous thromboembolism and endometrial cancer and causes hot flushes. Aromatase inhibitors cause joint pain and bone loss, so bone density is assessed.", claims: ["BR-CA-001", "BR-CA-020"] },
      { action: "HER2-positive disease: trastuzumab with chemotherapy, with monitoring of cardiac function", claims: ["BR-CA-001"] },
      { action: "Chemotherapy before or after surgery for higher-risk, triple negative or HER2-positive disease; radiotherapy to the chest wall or nodes for higher-risk disease after mastectomy", claims: ["BR-CA-001"] },
    ],
    escalation: [
      { action: "Metastatic disease: systemic treatment chosen by receptor status, bone-protecting treatment and radiotherapy for painful bone metastases, and early palliative care", claims: ["BR-CA-020"] },
      { action: "Strong family history or a known BRCA variant: refer to genetics; options include enhanced surveillance, risk-reducing medicines and risk-reducing surgery", claims: ["BR-CA-020"] },
      { action: "After treatment: annual mammography, lymphoedema care, and support with menopausal symptoms, body image and fear of recurrence", claims: ["BR-CA-001"] },
    ],
  },
  reasoning: [
    { answer: "Ducts and lobules lined by hormone-responsive epithelium on a basement membrane, supported by fibrous ligaments and drained mainly to the axilla." },
    { answer: "Luminal cells accumulate mutations, grow within the duct as carcinoma in situ, then invade through the basement membrane." },
    { answer: "A hard fibrous mass that tethers skin and nipple, spreads to axillary nodes and then by blood to bone, liver, lung and brain." },
    { answer: "A painless hard lump, skin dimpling, nipple change or an axillary node, usually in a woman over 50, or an abnormal screening mammogram." },
    { answer: "Fibroadenoma (young, mobile), cyst (smooth, perimenopausal), fat necrosis (after trauma; can mimic cancer), abscess, duct ectasia and duct papilloma for nipple discharge." },
    { answer: "Hard irregular fixed lump, skin or nipple change, bloodstained discharge, axillary nodes; a red swollen breast that does not respond to antibiotics; and new back pain, leg weakness or confusion in someone with known breast cancer." },
    { answer: "Prove the diagnosis by triple assessment, control the breast and axilla with surgery and radiotherapy, and lower the risk of distant relapse with systemic treatment matched to receptors." },
    { answer: "Receptor status, menopausal status, tumour size relative to breast size, node involvement, metastases, inherited risk, fitness and the woman's own priorities." },
  ],
  twist: {
    change: "The same lump is found in a 38-year-old woman who is still having periods, and the biopsy shows an ER-positive cancer.",
    consequence: "Endocrine treatment changes from an aromatase inhibitor to tamoxifen. Aromatase inhibitors block oestrogen made in peripheral tissue and do not work alone while the ovaries are active. Her age also prompts a family history and referral for genetic assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an aromatase inhibitor treats ER-positive breast cancer after the menopause but is not used alone before it.",
      prompt: "Where does oestrogen come from before and after the menopause?",
      keyPoints: ["ER-positive tumours grow in response to oestrogen", "After the menopause oestrogen comes from aromatisation of androgens in fat and other tissues", "Aromatase inhibitors block that conversion", "Before the menopause the ovaries make most oestrogen and respond to falling levels by making more", "Tamoxifen blocks the receptor in the breast whatever the source"],
      model: "ER-positive cancers depend on oestrogen. After the menopause the ovaries have stopped and oestrogen is made by aromatase converting androgens in fat, muscle and the tumour, so an aromatase inhibitor removes most of it. Before the menopause the ovaries are the main source and are not blocked; the fall in feedback raises gonadotrophins and ovarian output. Tamoxifen, which blocks the receptor in breast tissue, is used instead.",
      rule: "Ovaries working: tamoxifen. Ovaries stopped: aromatase inhibitor.",
    },
    q2: {
      kind: "recognition",
      stem: "A 67-year-old woman has a three-month history of a red, crusted, itchy area on one nipple that has not responded to steroid cream. The other nipple is normal.",
      prompt: "What should be suspected and what is needed?",
      keyPoints: ["Unilateral eczema-like nipple change", "No response to topical steroid", "Paget disease of the nipple", "Underlying in situ or invasive carcinoma", "Urgent referral, imaging and biopsy"],
      model: "Paget disease of the nipple, caused by malignant cells in the nipple epidermis and usually associated with an underlying DCIS or invasive cancer. She needs urgent referral for imaging and a biopsy of the nipple.",
      answerLabel: "Paget disease of the nipple",
      rule: "One-sided nipple eczema: biopsy.",
    },
    q3: {
      kind: "investigation",
      stem: "A 55-year-old woman attends the breast clinic with a 2 cm hard lump. Mammography and ultrasound show an irregular mass.",
      lead: "Which investigation completes the triple assessment?",
      options: [
        { text: "Image-guided core biopsy", why: "Correct. Gives histology, grade and receptor status." },
        { text: "Serum CA 15-3", why: "Tumour markers are not used for diagnosis.", errorType: "knowledge" },
        { text: "CT of the chest, abdomen and pelvis", why: "Staging, and only for advanced disease or symptoms.", errorType: "sequencing" },
        { text: "Excision biopsy of the lump", why: "Diagnosis should be made before definitive surgery is planned.", errorType: "sequencing" },
        { text: "Repeat mammography in six months", why: "A suspicious mass needs tissue now.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Triple assessment is examination, imaging and needle biopsy. Core biopsy shows whether disease is invasive and allows receptor testing.",
      rule: "Examine, image, biopsy.",
    },
    q4: {
      kind: "management",
      stem: "A 64-year-old woman has had a wide local excision and radiotherapy for a node-negative, ER-positive, HER2-negative cancer. Her last period was 12 years ago.",
      lead: "Which adjuvant endocrine treatment is most appropriate?",
      options: [
        { text: "Anastrozole", why: "Correct. An aromatase inhibitor is used after the menopause." },
        { text: "Tamoxifen as the first choice", why: "The usual choice before the menopause; used after it mainly when an aromatase inhibitor is unsuitable.", errorType: "application" },
        { text: "Trastuzumab", why: "For HER2-positive disease.", errorType: "discrimination" },
        { text: "Combined hormone replacement therapy", why: "Oestrogen stimulates ER-positive cancer.", errorType: "mechanism" },
        { text: "No systemic treatment", why: "Endocrine therapy lowers the risk of relapse in ER-positive disease.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "After the menopause oestrogen comes from peripheral aromatisation, which aromatase inhibitors block. Bone health is checked because they cause bone loss.",
      rule: "Postmenopausal and ER positive: aromatase inhibitor.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 72-year-old woman treated for breast cancer four years ago has two weeks of worsening thoracic back pain, and since yesterday her legs feel weak and she has difficulty passing urine.",
      lead: "What is the most important next step?",
      options: [
        { text: "Urgent MRI of the whole spine", why: "Correct. Metastatic spinal cord compression must be confirmed and treated within hours." },
        { text: "Plain radiograph of the thoracic spine and review in a week", why: "Does not show the cord and loses time.", errorType: "sequencing" },
        { text: "Physiotherapy referral", why: "Treats mechanical back pain, not cord compression.", errorType: "discrimination" },
        { text: "Routine bone scan", why: "Shows bone metastases but not the cord.", errorType: "application" },
        { text: "Increase analgesia and reassure", why: "Misses a neurological emergency.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Back pain with leg weakness or sphincter disturbance in someone with a history of cancer is cord compression until excluded. Bone is the commonest site of breast metastases.",
      rule: "Cancer, back pain, weak legs: MRI spine now.",
      safetyCritical: true,
    },
  },
  levels: {
    "Age, oestrogen exposure, inherited BRCA variants": { beginner: "Age, hormones and family genes" },
    "Carcinoma in situ within the duct": { beginner: "Abnormal cells stay inside a duct" },
    "Invasive carcinoma breaches the basement membrane": { beginner: "Cells break out of the duct" },
    "Hard, irregular, painless lump": { beginner: "A hard lump that does not hurt" },
    "Skin tethering, nipple inversion, peau d'orange": { beginner: "Skin dimples, nipple turns in" },
    "Core biopsy: carcinoma with ER, PR and HER2 status": { beginner: "A needle sample shows the cancer type" },
    "Spread to axillary lymph nodes": { beginner: "Spread to armpit glands" },
    "Metastases to bone, liver, lung and brain": { beginner: "Spread to bones and other organs" },
  },
  enquiry: {
    opening: "Screening finds small cancers early, yet some of what it finds might never have harmed the woman.",
    questions: [
      {
        question: "If ductal carcinoma in situ cannot spread, why is it treated, and does every case need to be?",
        status: "debated",
        answer: {
          beginner: "Some of these early changes turn into invasive cancer and some never do. Doctors cannot yet tell them apart reliably, so most are treated, which means some women have treatment they did not need.",
          student: "DCIS is a precursor, but progression is not inevitable, especially for low-grade lesions. Standard treatment is excision, often with radiotherapy. Because the natural history of untreated low-grade DCIS is poorly known, screening carries a risk of overdiagnosis and overtreatment alongside its reduction in breast cancer deaths.",
          advanced: "Trials comparing active monitoring with surgery for low-risk DCIS have been set up to answer this; long-term outcomes are still being gathered. Grade, necrosis and molecular markers predict progression only imperfectly.",
        },
        discriminate: "Long follow-up of women with low-risk DCIS managed by monitoring versus surgery, with invasive cancer in the same breast as the outcome.",
        limits: "Progression can take many years, biopsy samples only part of a lesion, and women who accept monitoring may differ from those who do not.",
        claims: ["BR-CA-010"],
      },
    ],
  },
  sources: [S.ng101, S.ukGuidance, S.textbook],
  claims: [
    { id: "BR-CA-010", text: "Breast anatomy, the terminal duct lobular unit and lymphatic drainage; risk factors including oestrogen exposure and BRCA variants; progression from carcinoma in situ to invasive carcinoma; ductal and lobular types; mechanisms of the lump, skin tethering, nipple change, peau d'orange and Paget disease; meaning of ER, PR and HER2 status; nodal and distant spread and their complications; sources of oestrogen before and after the menopause; uncertainty about the natural history of DCIS. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "BR-CA-001", text: "NICE NG101: pretreatment axillary ultrasound with needle sampling of abnormal nodes; no routine breast MRI before surgery; ER, PR and HER2 status on every invasive cancer at diagnosis; BRCA testing for women under 50 with triple-negative cancer; a named clinical nurse specialist. Re-excision or mastectomy if cancer is at the margin. Sentinel node biopsy (dual isotope and blue dye) if the axilla is clear on ultrasound or needle biopsy; axillary clearance if needle biopsy shows nodal metastases; further axillary treatment for 1 or more sentinel node macrometastases, not for micrometastases. Offer reconstruction, including immediate reconstruction, after mastectomy. Adjuvant chemotherapy with a taxane and an anthracycline; adjuvant trastuzumab every 3 weeks for 1 year for T1c and above HER2-positive cancer, with caution if LVEF is 55% or less. Adjuvant endocrine therapy for ER-positive cancer: aromatase inhibitor after the menopause for medium or high risk, tamoxifen for low risk, extended therapy discussed past 5 years. Bisphosphonates for postmenopausal women with node-positive cancer. Whole-breast radiotherapy after breast-conserving surgery (usually 26 Gy in 5 fractions); postmastectomy radiotherapy for node-positive cancer or involved margins. Annual mammography for 5 years, and lymphoedema information with compression as first-line management.", source: "nice-ng101", locator: "Recommendations 1.1.1, 1.2.1, 1.2.2, 1.3.1, 1.3.6, 1.4.3, 1.4.9 to 1.4.14, 1.5.1, 1.5.4, 1.7.1, 1.9.5, 1.9.7, 1.11.6, 1.11.8, 1.11.14, 1.12.1, 1.13.3, 1.13.10, 1.13.13, 1.14.1, 1.14.9, 1.15.1", review: "unreviewed" },
    { id: "BR-CA-020", text: "Urgent suspected cancer referral criteria (see NG12); NHS breast screening ages and interval; triple assessment of a new lump; staging imaging; adverse effects of endocrine therapy; management of metastatic disease and its emergencies; genetic referral for family history. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
