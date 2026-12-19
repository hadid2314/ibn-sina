import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Breast cysts. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE or other UK guidance.
 */
export const breastCysts: TopicPage = {
  slug: "breast-cysts",
  vignette: {
    text:
      "A 46-year-old woman noticed a lump in her left breast four days ago that she is sure was not there the week before. It is a little tender, more so now that her period is due. Her periods have become irregular over the last year. The lump is about 3 cm across, smooth, round and well defined, and moves slightly under the fingers. The skin and nipple are normal and there are no nodes in the axilla.",
    question: "How can a lump of this size appear within days, and what would prove what it is?",
    reveal:
      "A simple breast cyst. As the breast lobules shrink in the years before the menopause, the outlet of a lobule can block while its lining goes on secreting, so fluid collects and the lobule balloons into a smooth, tense sac that can fill quickly. Any new discrete lump still needs triple assessment. Ultrasound will show a thin-walled, fluid-filled space; if it is troublesome it can be drained with a needle, and if the lump disappears and the fluid is not bloodstained nothing more is needed.",
  },
  summary: {
    beginner:
      "A breast cyst is a small bag of fluid inside the breast. Cysts are very common in women in their late thirties and forties, in the years leading up to the menopause. They feel like smooth, round lumps, can appear quickly and may be tender. They are not cancer. A scan confirms the diagnosis, and a cyst that is uncomfortable can be emptied with a fine needle.",
    student:
      "Breast cysts are fluid-filled, epithelium-lined spaces formed from distended terminal duct lobular units. They are part of the benign changes of lobular involution, peak between about 35 and 50, are uncommon after the menopause unless the woman takes hormone replacement therapy (HRT), and are often multiple and bilateral. A cyst presents as a smooth, discrete, sometimes tender or fluctuant lump that may appear suddenly. Every discrete lump has triple assessment (examination, imaging, and needle sampling where indicated). Ultrasound of a simple cyst shows a well-defined, thin-walled, anechoic lesion with posterior acoustic enhancement. Asymptomatic simple cysts need no treatment. Symptomatic cysts are aspirated; fluid is discarded unless bloodstained. A residual lump, bloodstained fluid, a solid component on imaging or a cyst that keeps refilling needs core biopsy or further assessment. Simple cysts do not turn into cancer.",
    advanced:
      "Ultrasound grades cysts as simple, complicated (internal echoes or debris) or complex (thick wall, thick septa or a solid component); only the complex group carries a meaningful chance of malignancy and needs biopsy. The older label fibrocystic disease covered cysts, fibrosis and epithelial proliferation together; only proliferative change with atypia raises cancer risk appreciably, so the presence of cysts by itself should not be read as a risk marker.",
  },
  normal: {
    beginner: "The breast contains clusters of tiny milk glands, each draining into a duct. These respond to hormones through the monthly cycle and gradually shrink towards the menopause.",
    student:
      "The terminal duct lobular unit consists of acini draining into a terminal duct, lined by luminal and myoepithelial cells and set in hormone-responsive stroma. Oestrogen and progesterone cause cyclical proliferation and secretion. From the mid-thirties the lobules involute: acini and specialised stroma are gradually replaced by fat and fibrous tissue.",
    advanced: "Involution is patchy. When the stroma regresses faster than the epithelium, acini persist without support and can dilate into microcysts.",
  },
  keyPoints: [
    "Smooth, discrete, sometimes tender lump in a woman aged about 35 to 50, often of sudden onset.",
    "Every new discrete breast lump gets triple assessment.",
    "Ultrasound: thin-walled, anechoic, posterior acoustic enhancement.",
    "Aspirate if symptomatic; discard clear, straw or green fluid if the lump goes completely.",
    "Bloodstained fluid, a residual lump or a solid component: biopsy.",
    "Simple cysts are not premalignant.",
  ],
  mechanism: [
    {
      id: "hormones",
      kind: "trigger",
      label: "Perimenopausal hormonal change and lobular involution",
      why: {
        beginner: "In the years before the menopause, hormone levels swing and the milk glands begin to shrink.",
        student: "Cysts peak in the decade before the menopause and are seen later mainly in women taking HRT, pointing to a hormonal drive. The exact imbalance is not defined.",
      },
      uncertain: true,
      claims: ["BR-CYS-010"],
    },
    {
      id: "block",
      kind: "process",
      label: "Outlet of a lobule blocks while its lining keeps secreting",
      from: [{ id: "hormones", verb: "lead to", type: "causes" }],
      why: {
        beginner: "The tiny drainage duct of a gland gets pinched off by fibrous tissue, but the lining still makes fluid.",
        student: "Stromal fibrosis or epithelial overgrowth obstructs the terminal duct. The lining often shows apocrine metaplasia, which actively secretes.",
      },
      claims: ["BR-CYS-010"],
    },
    {
      id: "cyst",
      kind: "process",
      label: "Fluid distends the lobule into a cyst",
      from: [{ id: "block", verb: "traps fluid, so", type: "causes" }],
      predict: "A closed sac with a secreting lining fills with fluid. How will it feel, and how fast can it appear?",
      why: {
        beginner: "Fluid collects with nowhere to go and the gland swells into a round bag, anything from the size of a pinhead to several centimetres.",
        student: "Acini unfold and merge into a single cavity. Microcysts are extremely common; a minority enlarge enough to be felt. Rapid filling explains a lump that seems to appear overnight.",
      },
      claims: ["BR-CYS-010"],
    },
    {
      id: "lump",
      kind: "sign",
      label: "Smooth, discrete, mobile lump",
      from: [{ id: "cyst", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A fluid-filled bag feels round and smooth with a clear edge, quite unlike a hard, craggy cancer.",
        student: "A tense cyst can feel firm, even hard, so examination cannot reliably tell it from a solid lump. Lax cysts are fluctuant. Often there are several, in both breasts.",
      },
      claims: ["BR-CYS-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Breast tenderness, often worse before a period",
      from: [{ id: "cyst", verb: "stretches surrounding tissue, causing", type: "causes" }],
      why: {
        beginner: "A cyst that fills quickly stretches the breast and aches, particularly before a period when the breasts are fuller.",
        student: "Rapid distension and premenstrual stromal oedema cause pain. Many cysts are painless and found incidentally.",
      },
      claims: ["BR-CYS-010"],
    },
    {
      id: "us",
      kind: "lab",
      label: "Ultrasound: anechoic, thin-walled, posterior enhancement",
      from: [{ id: "cyst", verb: "is shown on imaging as", type: "reveals" }],
      why: {
        beginner: "Sound waves pass straight through clear fluid, so on the scan a cyst is a black circle with a bright band behind it.",
        student: "Fluid reflects no echoes and attenuates sound less than tissue, giving an anechoic lesion with posterior acoustic enhancement. On mammography a cyst is a smooth, round density, sometimes with a surrounding halo.",
      },
      claims: ["BR-CYS-010"],
    },
    {
      id: "fluid",
      kind: "lab",
      label: "Aspirate: clear, straw-coloured or green-brown fluid; lump disappears",
      from: [{ id: "cyst", verb: "on needling yields", type: "reveals" }],
      why: {
        beginner: "Drawing off the fluid with a needle makes the lump vanish, which is both the proof and the treatment.",
        student: "Colour varies from straw to dark green or brown and has no significance unless there is fresh or old blood. Complete collapse of the lump confirms the diagnosis.",
      },
      claims: ["BR-CYS-010"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Refilling, new cysts, infection; rarely a tumour in the wall",
      from: [{ id: "cyst", verb: "can be followed by", type: "risk" }],
      why: {
        beginner: "Cysts often come back or new ones form until the menopause. Rarely a cyst becomes infected. Very rarely a growth in the wall of a cyst bleeds into it.",
        student: "Recurrence and new cysts are common. An intracystic papilloma or papillary carcinoma is suggested by bloodstained aspirate, a mass that persists after aspiration or a solid mural nodule on ultrasound.",
      },
      claims: ["BR-CYS-010"],
    },
  ],
  mindMap: [
    { label: "Who", items: ["Age about 35 to 50", "Perimenopausal", "Postmenopausal on HRT"] },
    { label: "Features", items: ["Smooth and discrete", "Sudden onset", "May be tender", "Often multiple", "Often bilateral"] },
    { label: "Ultrasound type", items: ["Simple", "Complicated", "Complex"] },
    { label: "Reasons to biopsy", items: ["Bloodstained fluid", "Residual lump", "Solid component", "Repeated refilling"] },
    { label: "Other benign lumps", items: ["Fibroadenoma", "Fat necrosis", "Galactocoele", "Abscess", "Lipoma"] },
  ],
  presentation: {
    symptoms: [
      { text: "A lump that appeared over days", node: "cyst", presents: ["breast-lump"] },
      { text: "Localised breast pain or tenderness, often premenstrual", node: "pain", presents: ["breast-tenderness-pain"] },
      { text: "Several lumps, or lumps in both breasts, that come and go", node: "comp" },
      { text: "No symptoms: found on screening mammography", node: "us", presents: ["incidental-findings"] },
    ],
    signs: [
      { text: "Smooth, well-defined, mobile lump; soft and fluctuant or tense and firm", node: "lump", presents: ["breast-lump"] },
      { text: "Normal overlying skin and nipple; no axillary nodes", node: "lump" },
      { text: "Generalised nodularity of both breasts", node: "hormones" },
    ],
    labs: [
      { text: "Ultrasound: anechoic lesion with a thin wall and posterior acoustic enhancement", node: "us" },
      { text: "Mammography: round, well-defined density", node: "us" },
      { text: "Aspirate: non-bloodstained fluid with complete resolution of the lump", node: "fluid" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical examination of both breasts and axillae in a breast clinic",
        shows: {
          beginner: "The doctor feels the lump and checks the rest of both breasts and the armpits.",
          student: "First part of triple assessment. A tense cyst can feel solid, so imaging is always needed.",
        },
        node: "lump",
        claims: ["BR-CYS-020"],
      },
    ],
    confirmatory: [
      { test: "Breast ultrasound, with mammography according to age", shows: "Separates cystic from solid lumps and classifies a cyst as simple, complicated or complex. A simple cyst with no suspicious features needs no further test.", node: "us", claims: ["BR-CYS-020"] },
    ],
    definitive: [
      { test: "Needle aspiration of a symptomatic cyst", shows: "Non-bloodstained fluid with complete disappearance of the lump confirms a cyst; the fluid is discarded. Bloodstained fluid is sent for cytology.", node: "fluid", claims: ["BR-CYS-020"] },
      { test: "Core biopsy of any residual mass, solid component or complex cyst", shows: "Excludes an intracystic papilloma or carcinoma.", node: "comp", claims: ["BR-CYS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer a new discrete breast lump for assessment in a breast clinic; an unexplained lump in a woman aged 30 or over goes on the urgent suspected cancer pathway", claims: ["BR-CYS-001"] },
    ],
    firstLine: [
      { action: "Simple cyst without symptoms: explain the diagnosis and reassure; no treatment or routine follow-up is needed", claims: ["BR-CYS-020"] },
      { action: "Advise that cysts commonly recur or new ones appear, and that any new lump should still be checked", claims: ["BR-CYS-020"] },
    ],
    definitive: [
      { action: "Large or painful cyst: needle aspiration to dryness, usually under ultrasound guidance, then confirm that no lump remains", claims: ["BR-CYS-020"] },
      { action: "Simple analgesia and a well-fitting supportive bra for associated breast pain", claims: ["BR-CYS-020"] },
    ],
    escalation: [
      { action: "Bloodstained aspirate, a lump that persists after aspiration or a solid element on imaging: core biopsy, and excision if results are uncertain", claims: ["BR-CYS-020"] },
      { action: "A cyst that refills repeatedly at the same site: re-image and reassess; surgical excision is occasionally used", claims: ["BR-CYS-020"] },
      { action: "Red, hot, painful cyst: treat as infection with antibiotics and drainage", claims: ["BR-CYS-020"] },
    ],
  },
  reasoning: [
    { answer: "Breast lobules secrete and drain into ducts, respond to cyclical hormones, and gradually involute from the mid-thirties." },
    { answer: "During involution the outlet of a lobule blocks while its lining keeps secreting." },
    { answer: "Fluid distends the lobule into a cyst that can enlarge quickly, stretch the tissue and recur." },
    { answer: "A woman of about 35 to 50 with a smooth, discrete, sometimes tender lump of recent onset; often multiple or bilateral." },
    { answer: "Fibroadenoma (younger, solid, very mobile), breast cancer (hard, irregular, older), abscess (hot, red, febrile), fat necrosis (after trauma), galactocoele (during or after lactation)." },
    { answer: "Bloodstained aspirate, a mass left after aspiration, a solid or thick-walled component on ultrasound, skin or nipple change, or axillary nodes." },
    { answer: "Prove the lump is fluid with imaging, treat only if it causes symptoms, and investigate further only when something does not fit a simple cyst." },
    { answer: "Symptoms, the ultrasound class of the cyst, the appearance of the fluid, whether the lump fully resolves, and age or HRT use (a new cyst long after the menopause without HRT is unusual and deserves care)." },
  ],
  twist: {
    change: "When her cyst is aspirated the fluid is dark and bloodstained, and a small firm lump can still be felt afterwards.",
    consequence: "This no longer fits a simple cyst. The fluid is sent for cytology and the residual lump has imaging and a core biopsy to exclude an intracystic papilloma or carcinoma.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a palpable breast cyst forms in a woman approaching the menopause.",
      prompt: "Start with what happens to the lobules at this age.",
      keyPoints: ["Lobules involute under changing hormone levels", "Fibrosis or epithelial change blocks the terminal duct", "Lining continues to secrete", "Fluid accumulates and acini merge into a cavity", "Rapid filling gives a sudden, tense, smooth lump"],
      model: "As the lobules involute before the menopause, fibrosis or epithelial overgrowth can obstruct the terminal duct of a lobule. The lining, often with apocrine change, continues to secrete, so fluid accumulates, the acini distend and merge, and a fluid-filled cyst forms. It can fill quickly, giving a smooth, tense lump of sudden onset.",
      rule: "Blocked outlet plus secreting lining equals cyst.",
    },
    q2: {
      kind: "recognition",
      stem: "A 44-year-old woman has a smooth, round, slightly tender 2 cm breast lump that appeared within a week. Ultrasound shows a thin-walled anechoic lesion with posterior acoustic enhancement.",
      prompt: "What is the diagnosis and what treatment is needed?",
      keyPoints: ["Perimenopausal age", "Sudden onset", "Smooth discrete lump", "Anechoic with posterior enhancement", "Reassure; aspirate only if symptomatic"],
      model: "A simple breast cyst. It needs no treatment unless it is troublesome, in which case it can be aspirated.",
      answerLabel: "Simple breast cyst",
      rule: "Black, thin-walled, bright behind: simple cyst.",
    },
    q3: {
      kind: "management",
      stem: "A 48-year-old woman has a painful 4 cm simple cyst on ultrasound. It is aspirated: 20 mL of straw-coloured fluid is obtained and the lump disappears completely.",
      lead: "What should be done with the fluid?",
      options: [
        { text: "Discard it and reassure her", why: "Correct. Non-bloodstained fluid from a cyst that resolves fully needs no analysis." },
        { text: "Send it for cytology", why: "Only bloodstained fluid, or fluid from a cyst leaving a residual mass, is sent.", errorType: "threshold" },
        { text: "Send it for culture", why: "There are no features of infection.", errorType: "application" },
        { text: "Arrange a core biopsy of the cyst wall", why: "Not needed for a simple cyst that has collapsed.", errorType: "sequencing" },
        { text: "List her for excision of the cyst", why: "Simple cysts are not excised.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Cytology of clear cyst fluid is unhelpful and can give false alarms. The checks that matter are the absence of blood and complete resolution of the lump.",
      rule: "No blood, no lump: no cytology.",
    },
    q4: {
      kind: "investigation",
      stem: "A 52-year-old woman has a breast lump. Ultrasound shows a cyst with a thick wall and a solid nodule projecting into it.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Core biopsy of the solid component", why: "Correct. A complex cyst needs tissue diagnosis." },
        { text: "Reassure and discharge", why: "Appropriate only for a simple cyst.", errorType: "discrimination" },
        { text: "Aspirate and discard the fluid", why: "Misses the solid part, which is where a tumour would be.", errorType: "application" },
        { text: "Repeat ultrasound in a year", why: "Delays diagnosis of a possible intracystic tumour.", errorType: "sequencing" },
        { text: "Start antibiotics", why: "There is no sign of infection.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Thick walls, thick septa or a solid mural nodule make a cyst complex; papilloma or papillary carcinoma must be excluded.",
      rule: "Solid bit in a cyst: biopsy it.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 23-year-old woman has a painless, firm, rubbery 2 cm breast lump that slips away from the examining fingers. Ultrasound shows a well-defined, oval, solid lesion.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Fibroadenoma", why: "Correct. A solid, highly mobile lump in a young woman." },
        { text: "Simple breast cyst", why: "A cyst is fluid on ultrasound and is commoner later in life.", errorType: "reading" },
        { text: "Breast cancer", why: "Rare at this age, and typically hard, irregular and fixed.", errorType: "discrimination" },
        { text: "Breast abscess", why: "Would be hot, red, painful and associated with fever.", errorType: "discrimination" },
        { text: "Fat necrosis", why: "Follows trauma or surgery, usually in older women.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Age and ultrasound separate the two common benign lumps: solid and mobile in the young, fluid-filled around the menopause.",
      rule: "Twenties and solid: fibroadenoma. Forties and fluid: cyst.",
    },
  },
  levels: {
    "Perimenopausal hormonal change and lobular involution": { beginner: "Hormones change before the menopause" },
    "Outlet of a lobule blocks while its lining keeps secreting": { beginner: "A gland's drain blocks but it keeps making fluid" },
    "Fluid distends the lobule into a cyst": { beginner: "Fluid collects in a small bag" },
    "Smooth, discrete, mobile lump": { beginner: "A smooth, round lump" },
    "Breast tenderness, often worse before a period": { beginner: "The breast can ache" },
    "Ultrasound: anechoic, thin-walled, posterior enhancement": { beginner: "A scan shows a bag of clear fluid" },
    "Aspirate: clear, straw-coloured or green-brown fluid; lump disappears": { beginner: "A needle drains it and the lump goes" },
    "Refilling, new cysts, infection; rarely a tumour in the wall": { beginner: "Cysts can come back" },
  },
  enquiry: {
    opening: "Cysts are so common that they might be regarded as part of normal ageing of the breast, yet women with them often ask whether their cancer risk is higher.",
    questions: [
      {
        question: "Does having breast cysts raise a woman's risk of breast cancer?",
        status: "debated",
        answer: {
          beginner: "A simple cyst does not turn into cancer. Some studies find that women who have had cysts are slightly more likely to develop breast cancer later, but the difference is small and may be explained by other changes in the breast.",
          student: "Cysts are non-proliferative lesions and are not premalignant. Cohort studies of women with palpable cysts have reported a modestly increased later risk, but cysts often coexist with proliferative changes, which are the lesions that carry risk. Management does not change: no extra surveillance is offered for simple cysts.",
          advanced: "Whether the association is causal, a marker of hormonal environment, or the result of closer surveillance of women who attend breast clinics is unresolved. Attempts to stratify risk by cyst lining or cyst fluid composition have not entered practice.",
        },
        discriminate: "Cohorts with histology at baseline could separate women with cysts alone from those with cysts and proliferative change, and compare later cancer rates.",
        limits: "Most data are observational, from clinic populations, and gathered before modern imaging definitions of simple and complex cysts.",
        claims: ["BR-CYS-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "BR-CYS-010", text: "Structure and involution of the terminal duct lobular unit; formation of cysts by duct obstruction with continued secretion and apocrine change; age distribution and relation to HRT; clinical features; ultrasound and mammographic appearances and their physical basis; appearance of cyst fluid; simple, complicated and complex cysts; intracystic tumours; relation of cysts and proliferative change to cancer risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "BR-CYS-001", text: "NICE NG12 (read 2026-12-19): refer on a suspected cancer pathway for breast cancer at 30 and over with an unexplained breast lump with or without pain, or at 50 and over with discharge, retraction or other concerning change in one nipple only; consider suspected cancer referral for skin changes suggesting breast cancer or an unexplained axillary lump at 30 and over; consider non-urgent referral under 30 with an unexplained breast lump.", source: "nice-ng12", locator: "Recommendations 1.4.1 to 1.4.3", review: "unreviewed" },
    { id: "BR-CYS-020", text: "Referral of a new discrete breast lump, including the urgent suspected cancer pathway from age 30; triple assessment; ultrasound with mammography by age; reassurance and no follow-up for asymptomatic simple cysts; aspiration of symptomatic cysts with fluid discarded unless bloodstained; cytology and core biopsy for bloodstained fluid, residual mass, solid component or complex cyst; reassessment of repeatedly refilling cysts; treatment of infected cysts. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
