import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Fibroadenoma. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE or other UK guidance.
 */
export const fibroadenoma: TopicPage = {
  slug: "fibroadenoma",
  vignette: {
    text:
      "A 22-year-old student found a lump in her right breast while showering. It does not hurt and has not changed over two months and two periods. She has no family history of breast disease. The lump is about 2 cm across, firm, smooth and rubbery, with a clear edge, and it slides away from the examining fingers. The skin, nipple and axilla are normal.",
    question: "Why does this lump move so freely, and how sure can anyone be that it is harmless?",
    reveal:
      "A benign overgrowth of a single breast lobule. Glandular and fibrous tissue grow together as a rounded mass that pushes the surrounding breast aside instead of invading it, so it has a smooth capsule-like edge and is not anchored. Examination alone is not enough: she needs triple assessment, with ultrasound as the imaging at her age and a core biopsy where local policy or any doubt requires it. If all agree, she can be reassured and the lump left alone.",
  },
  summary: {
    beginner:
      "A fibroadenoma is a harmless lump made of normal breast gland and fibrous tissue that has overgrown. It is the commonest breast lump in women in their teens and twenties. It feels smooth, firm and rubbery and moves easily under the skin. It is not cancer and does not become cancer. A scan, and sometimes a needle sample, confirms what it is. Most can be left alone; large or growing ones are removed.",
    student:
      "A fibroadenoma is a benign fibroepithelial tumour arising from the terminal duct lobular unit, made of proliferating stroma and epithelium. It is the commonest breast lump in women under 30, is hormone responsive (may enlarge in pregnancy and usually involutes after the menopause) and can be multiple. It presents as a painless, firm, smooth, well-defined, highly mobile lump. Diagnosis is by triple assessment: examination, ultrasound (mammography is added in older women) and core biopsy; in very young women with typical findings some units omit biopsy. Confirmed fibroadenomas can be left: many stay the same size, some shrink and a minority grow. Excision is offered for large lumps (commonly taught as over 3 cm), growth, symptoms, patient preference or any uncertainty in the biopsy. The main differential is a phyllodes tumour, which is also fibroepithelial but grows rapidly, occurs later in life and must be excised with a margin.",
    advanced:
      "Fibroadenoma and phyllodes tumour form a spectrum of fibroepithelial lesions separated by stromal cellularity, atypia, mitoses and the character of the border; core biopsy samples only part of the lesion and cannot always tell a cellular fibroadenoma from a benign phyllodes tumour, which is one reason growing lesions are excised. Complex fibroadenomas (with cysts, sclerosing adenosis, calcification or papillary apocrine change) are associated with a small increase in later breast cancer risk; simple ones are not.",
  },
  normal: {
    beginner: "The breast is made of milk glands and ducts set in supporting fibrous tissue and fat. In young women this tissue is active and responds to monthly hormones.",
    student:
      "The terminal duct lobular unit has acini and a terminal duct lined by luminal and myoepithelial cells, surrounded by specialised, hormone-responsive intralobular stroma. Lobules develop from puberty to the mid-twenties under oestrogen and progesterone.",
    advanced: "Intralobular stroma differs from the dense interlobular stroma: it is loose, cellular and carries hormone receptors, and it is the tissue from which fibroepithelial tumours arise.",
  },
  keyPoints: [
    "Commonest breast lump under 30: firm, smooth, rubbery and very mobile.",
    "Benign overgrowth of the stroma and epithelium of one lobule.",
    "Triple assessment; ultrasound is the imaging in young women.",
    "Confirmed and small: reassure and leave.",
    "Excise if large, growing, symptomatic, uncertain on biopsy, or the woman prefers.",
    "Rapid growth: think phyllodes tumour.",
  ],
  mechanism: [
    {
      id: "hormone",
      kind: "trigger",
      label: "Oestrogen-responsive lobule in a young woman",
      why: {
        beginner: "In the years after puberty, hormones are making the breast glands grow. In one small area the growth overshoots.",
        student: "Incidence peaks in the late teens and twenties; lesions can enlarge in pregnancy or with oestrogen and regress after the menopause. Why a particular lobule responds excessively is not fully understood.",
      },
      uncertain: true,
      claims: ["BR-FA-010"],
    },
    {
      id: "stroma",
      kind: "process",
      label: "Intralobular stroma proliferates and carries the epithelium with it",
      from: [{ id: "hormone", verb: "drives", type: "causes" }],
      why: {
        beginner: "The supporting tissue of one gland multiplies, and the gland lining grows along with it.",
        student: "The stromal component is the neoplastic element; the epithelium is stretched into slit-like or rounded ducts with an intact myoepithelial layer.",
      },
      claims: ["BR-FA-010"],
    },
    {
      id: "mass",
      kind: "process",
      label: "Well-circumscribed nodule that pushes tissue aside without invading",
      from: [{ id: "stroma", verb: "forms", type: "causes" }],
      predict: "This mass expands as a ball and compresses its surroundings instead of infiltrating them. How will it feel compared with a cancer?",
      why: {
        beginner: "The lump grows as a neat ball, squeezing the nearby breast into a thin shell around it. It does not send roots into the tissue.",
        student: "Expansile growth compresses adjacent tissue into a pseudocapsule. There is no desmoplastic reaction and no infiltration of ligaments, skin or lymphatics.",
      },
      claims: ["BR-FA-010"],
    },
    {
      id: "lump",
      kind: "sign",
      label: "Firm, smooth, rubbery, highly mobile lump",
      from: [{ id: "mass", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Because it is not attached to anything, it slips about under the fingers. It is sometimes called a breast mouse.",
        student: "Discrete, non-tender, usually 1 to 3 cm, with no skin tethering, nipple change or nodes. Up to a fifth are multiple or bilateral.",
      },
      claims: ["BR-FA-010"],
    },
    {
      id: "notice",
      kind: "symptom",
      label: "Painless lump noticed by the woman",
      from: [{ id: "lump", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Most are found by chance while washing or dressing. They rarely hurt, though the worry they cause is real.",
        student: "Occasionally tender before periods. Anxiety about cancer is the main burden and shapes the choice between observation and excision.",
      },
      claims: ["BR-FA-010"],
    },
    {
      id: "us",
      kind: "lab",
      label: "Ultrasound: oval, well-defined, solid, wider than tall",
      from: [{ id: "mass", verb: "appears on imaging as", type: "reveals" }],
      why: {
        beginner: "The scan shows a solid, egg-shaped lump with a sharp edge lying flat in the breast.",
        student: "A hypoechoic, homogeneous, oval mass with smooth or gently lobulated margins, parallel to the skin. In older women, involuted fibroadenomas show coarse popcorn calcification on mammography.",
      },
      claims: ["BR-FA-010"],
    },
    {
      id: "histo",
      kind: "lab",
      label: "Core biopsy: benign fibroepithelial lesion",
      from: [{ id: "stroma", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A needle sample under the microscope shows normal-looking gland and fibrous tissue in an overgrown pattern.",
        student: "Stroma of low cellularity without atypia surrounding compressed or open ducts. Increased stromal cellularity, mitoses or leaf-like architecture raise the question of a phyllodes tumour.",
      },
      claims: ["BR-FA-010"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Growth with distortion of the breast; phyllodes tumour missed",
      from: [{ id: "mass", verb: "in a minority leads to", type: "risk" }],
      why: {
        beginner: "A few keep growing and change the shape of the breast, especially in teenagers. Rarely, a lump thought to be a fibroadenoma is a faster-growing relative that needs wider surgery.",
        student: "Giant or juvenile fibroadenomas (over about 5 cm) cause asymmetry. A phyllodes tumour can be under-called on core biopsy; it may recur locally and, when malignant, spreads by blood, not to axillary nodes.",
      },
      claims: ["BR-FA-010"],
    },
  ],
  mindMap: [
    { label: "Who", items: ["Late teens and twenties", "Can occur up to the menopause", "May be multiple"] },
    { label: "Lump features", items: ["Firm", "Smooth", "Rubbery", "Highly mobile", "Painless"] },
    { label: "Variants", items: ["Simple", "Complex", "Juvenile", "Giant"] },
    { label: "Reasons to excise", items: ["Large size", "Growth", "Symptoms", "Uncertain biopsy", "Patient preference"] },
    { label: "Differentials", items: ["Phyllodes tumour", "Breast cyst", "Breast cancer", "Fat necrosis", "Lipoma"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless breast lump found by chance", node: "notice", presents: ["breast-lump"] },
      { text: "Mild tenderness before periods in some", node: "notice", presents: ["breast-tenderness-pain"] },
      { text: "Enlargement during pregnancy", node: "hormone" },
      { text: "Rapid growth or visible asymmetry of the breast", node: "comp" },
    ],
    signs: [
      { text: "Discrete, smooth, firm, rubbery lump that moves freely", node: "lump", presents: ["breast-lump"] },
      { text: "No skin tethering, nipple change or axillary nodes", node: "mass" },
      { text: "More than one lump, or lumps in both breasts", node: "lump" },
    ],
    labs: [
      { text: "Ultrasound: oval, well-defined, solid hypoechoic mass, wider than tall", node: "us" },
      { text: "Mammography in older women: smooth density, sometimes coarse popcorn calcification", node: "us" },
      { text: "Core biopsy: benign fibroepithelial lesion", node: "histo" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of both breasts and axillae",
        shows: {
          beginner: "The doctor checks how the lump feels and moves, and looks for anything that does not fit a harmless lump.",
          student: "First part of triple assessment. Typical features are reassuring but do not replace imaging.",
        },
        node: "lump",
        claims: ["BR-FA-020"],
      },
    ],
    confirmatory: [
      { test: "Breast ultrasound; mammography is added in older women", shows: "Confirms a solid, well-defined, oval lesion. Dense breast tissue makes mammography less useful in young women.", node: "us", claims: ["BR-FA-020"] },
    ],
    definitive: [
      { test: "Core biopsy", shows: "Confirms a benign fibroepithelial lesion. In very young women with entirely typical clinical and ultrasound findings some units do not biopsy; practice follows local policy.", node: "histo", claims: ["BR-FA-020"] },
      { test: "Excision biopsy when the lesion is growing, large or the core biopsy cannot exclude a phyllodes tumour", shows: "Examines the whole lesion.", node: "comp", claims: ["BR-FA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer for breast clinic assessment: urgent suspected cancer pathway for an unexplained lump at age 30 or over; non-urgent referral is considered for women under 30", claims: ["BR-FA-001", "BR-FA-020"] },
    ],
    firstLine: [
      { action: "Confirmed fibroadenoma: explain that it is benign, does not become cancer and can safely be left; no routine follow-up is needed for a small, typical lesion", claims: ["BR-FA-020"] },
      { action: "Advise her to return if the lump grows, changes or a new lump appears", claims: ["BR-FA-020"] },
    ],
    definitive: [
      { action: "Offer surgical excision for a large lump (commonly over 3 cm), documented growth, pain, cosmetic distortion or patient preference", claims: ["BR-FA-020"] },
      { action: "Vacuum-assisted excision under ultrasound guidance is an alternative to open surgery for suitable smaller lesions", claims: ["BR-FA-020"] },
    ],
    escalation: [
      { action: "Rapid growth or biopsy features suggesting a phyllodes tumour: surgical excision with a margin of normal tissue; axillary surgery is not needed", claims: ["BR-FA-020"] },
      { action: "Discordant triple assessment (any element suspicious): repeat biopsy or excise", claims: ["BR-FA-020"] },
    ],
  },
  reasoning: [
    { answer: "Breast lobules of glandular epithelium and specialised hormone-responsive stroma develop under oestrogen and progesterone after puberty." },
    { answer: "The stroma of one lobule overgrows, with its epithelium, into a benign fibroepithelial nodule." },
    { answer: "A rounded mass expands and compresses the surrounding breast without invading; most then stay stable or regress, a few enlarge." },
    { answer: "A woman under 30 with a painless, firm, smooth, rubbery lump that is very mobile." },
    { answer: "Phyllodes tumour (older, rapid growth), breast cyst (perimenopausal, fluid on ultrasound), breast cancer (hard, irregular, tethered), fat necrosis, lipoma." },
    { answer: "Rapid growth, large size, irregular or fixed lump, skin or nipple change, axillary nodes, or any disagreement between examination, imaging and biopsy." },
    { answer: "Establish that the lump is benign by triple assessment, then leave it; remove it only when size, growth, symptoms, uncertainty or the woman's wishes justify surgery." },
    { answer: "Age, size and growth, ultrasound and biopsy concordance, cellular stroma on biopsy, and how the woman feels about living with the lump." },
  ],
  twist: {
    change: "A 45-year-old woman has a similar smooth, mobile lump, but it has grown from 2 cm to 6 cm in four months and the core biopsy reports a cellular fibroepithelial lesion.",
    consequence: "Rapid growth at this age points to a phyllodes tumour. Observation is no longer appropriate: the lesion is excised with a margin so that the whole tumour can be graded.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a fibroadenoma is smooth and mobile whereas a breast cancer is irregular and fixed.",
      prompt: "Compare how each grows in relation to the surrounding tissue.",
      keyPoints: ["Fibroadenoma grows by expansion", "Compresses surrounding tissue into a pseudocapsule", "No invasion of ligaments or skin", "Cancer infiltrates and provokes a fibrous reaction", "Infiltration tethers the tumour to ligaments, skin and chest wall"],
      model: "A fibroadenoma grows by expansion, pushing breast tissue aside and compressing it into a pseudocapsule, so it has a smooth outline and no attachments and moves freely. A carcinoma infiltrates the surrounding tissue and provokes a dense fibrous reaction that anchors it to ligaments, skin or chest wall, giving an irregular, fixed lump.",
      rule: "Benign pushes; malignant invades.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old woman has a painless 1.5 cm breast lump that is firm, smooth and slips away from the fingers. Ultrasound shows an oval, well-defined solid mass lying parallel to the skin.",
      prompt: "What is the diagnosis and the usual management?",
      keyPoints: ["Young woman", "Smooth, rubbery, highly mobile", "Solid oval lesion on ultrasound", "Fibroadenoma", "Reassure; no excision needed if small and typical"],
      model: "A fibroadenoma. Once triple assessment is concordant she can be reassured and the lump left, with advice to return if it grows.",
      answerLabel: "Fibroadenoma",
      rule: "Young, rubbery, mobile: fibroadenoma.",
    },
    q3: {
      kind: "investigation",
      stem: "A 26-year-old woman has a discrete, mobile 2 cm breast lump.",
      lead: "Which imaging investigation is most appropriate first?",
      options: [
        { text: "Breast ultrasound", why: "Correct. Dense breast tissue in young women makes ultrasound the imaging of choice." },
        { text: "Mammography", why: "Less sensitive in dense young breasts and involves radiation; used as the main imaging in older women.", errorType: "application" },
        { text: "MRI of both breasts", why: "Reserved for selected problems and high-risk screening.", errorType: "sequencing" },
        { text: "CT of the chest", why: "Not a breast imaging test.", errorType: "knowledge" },
        { text: "No imaging; examination is enough", why: "Triple assessment requires imaging.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Ultrasound distinguishes solid from cystic lumps and characterises the margins without radiation.",
      rule: "Young breast: ultrasound.",
    },
    q4: {
      kind: "management",
      stem: "A 24-year-old woman has a 1.8 cm fibroadenoma confirmed by examination, ultrasound and core biopsy. It causes no symptoms and she is not anxious about it.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Reassure and leave the lump", why: "Correct. A small, confirmed, asymptomatic fibroadenoma does not need removal." },
        { text: "Wide local excision with sentinel node biopsy", why: "Cancer surgery, not appropriate for a benign lesion.", errorType: "discrimination" },
        { text: "Tamoxifen", why: "Not a treatment for fibroadenoma.", errorType: "knowledge" },
        { text: "Needle aspiration", why: "The lump is solid, not a cyst.", errorType: "mechanism" },
        { text: "Routine surgical excision of every fibroadenoma", why: "Excision is for large, growing or symptomatic lumps or patient preference.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Many fibroadenomas remain stable or regress. Excision is offered for size (commonly over 3 cm), growth, symptoms, uncertainty or preference.",
      rule: "Small and proven: leave it.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 47-year-old woman has a smooth, mobile breast lump that has doubled in size over three months and now measures 7 cm, stretching the skin. There are no axillary nodes.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Phyllodes tumour", why: "Correct. A rapidly enlarging fibroepithelial tumour in a woman in her forties." },
        { text: "Simple fibroadenoma", why: "Typically small and stable in a younger woman; rapid growth to this size needs excision.", errorType: "discrimination" },
        { text: "Simple breast cyst", why: "Would be fluid-filled and collapses on aspiration.", errorType: "discrimination" },
        { text: "Lipoma", why: "Soft and slow growing.", errorType: "knowledge" },
        { text: "Fat necrosis", why: "Follows trauma and does not enlarge progressively.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Phyllodes tumours resemble fibroadenomas but grow quickly and present later. They are excised with a margin; nodes are not usually involved.",
      rule: "Fast-growing fibroadenoma-like lump: phyllodes.",
    },
  },
  levels: {
    "Oestrogen-responsive lobule in a young woman": { beginner: "Hormones act on a young breast" },
    "Intralobular stroma proliferates and carries the epithelium with it": { beginner: "Supporting tissue and gland overgrow together" },
    "Well-circumscribed nodule that pushes tissue aside without invading": { beginner: "A neat ball that does not invade" },
    "Firm, smooth, rubbery, highly mobile lump": { beginner: "A rubbery lump that slips about" },
    "Painless lump noticed by the woman": { beginner: "A painless lump found by chance" },
    "Ultrasound: oval, well-defined, solid, wider than tall": { beginner: "A scan shows a solid, egg-shaped lump" },
    "Core biopsy: benign fibroepithelial lesion": { beginner: "A needle sample shows harmless tissue" },
    "Growth with distortion of the breast; phyllodes tumour missed": { beginner: "A few keep growing or are something else" },
  },
  enquiry: {
    opening: "A fibroadenoma looks like an exaggeration of normal breast development, but it also behaves like a small tumour.",
    questions: [
      {
        question: "Is a fibroadenoma a true neoplasm or an overgrowth of normal tissue?",
        status: "emerging",
        answer: {
          beginner: "For a long time it was thought of as normal tissue that had grown a bit too much. Newer work suggests the supporting cells in many of these lumps share a gene change, which would make it a true, though harmless, tumour.",
          student: "Fibroadenomas were classed as aberrations of normal development and involution because they are so common in young women and are hormone dependent. Sequencing studies have since reported recurrent mutations in the stromal cells of many fibroadenomas, in a gene also altered in phyllodes tumours, supporting a clonal, neoplastic stroma with a non-neoplastic epithelium.",
          advanced: "The shared stromal mutation suggests a common origin for fibroepithelial tumours, with additional genetic events in phyllodes tumours. Whether a fibroadenoma can progress to a phyllodes tumour, or whether the two diverge from the start, is not settled, and the mutation is not found in every lesion.",
        },
        discriminate: "Comparing mutations in paired lesions from women who had a fibroadenoma and later a phyllodes tumour at the same site would test whether one arises from the other.",
        limits: "Sequenced series are modest in size, and molecular findings do not yet change management.",
        claims: ["BR-FA-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "BR-FA-010", text: "Structure of the terminal duct lobular unit and its stroma; fibroadenoma as a benign fibroepithelial tumour with hormone responsiveness; expansile growth and pseudocapsule; clinical features, age distribution and multiplicity; ultrasound, mammographic and histological appearances; natural history; simple, complex, juvenile and giant variants; phyllodes tumour and its behaviour; reported stromal mutations. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "BR-FA-001", text: "NICE NG12 (read 2026-12-19): refer on a suspected cancer pathway for breast cancer at 30 and over with an unexplained breast lump with or without pain, or at 50 and over with discharge, retraction or other concerning change in one nipple only; consider suspected cancer referral for skin changes suggesting breast cancer or an unexplained axillary lump at 30 and over; consider non-urgent referral under 30 with an unexplained breast lump.", source: "nice-ng12", locator: "Recommendations 1.4.1 to 1.4.3", review: "unreviewed" },
    { id: "BR-FA-020", text: "Referral of breast lumps by age (urgent suspected cancer pathway from age 30; non-urgent referral considered under 30); triple assessment with ultrasound as first imaging in young women and mammography in older women; core biopsy, with omission in very young women by local policy; reassurance and no routine follow-up for small confirmed lesions; excision for large (commonly over 3 cm), growing or symptomatic lumps, uncertain biopsy or patient preference; vacuum-assisted excision; excision with a margin for suspected phyllodes tumour; action on discordant assessment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
