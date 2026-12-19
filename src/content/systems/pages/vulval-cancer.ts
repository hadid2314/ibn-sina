import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vulval cancer. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked
 * against NICE or other UK guidance.
 */
export const vulvalCancer: TopicPage = {
  slug: "vulval-cancer",
  vignette: {
    text:
      "A 76-year-old woman has had an itchy vulva for many years, treated on and off with steroid ointment for a condition that made the skin white and thin. Over three months she has noticed a sore area on the right labium majus that has become a firm lump, stings when she passes urine and has bled onto her underwear. On examination the vulval skin is pale and atrophic with loss of the labia minora, and there is a 2 cm raised ulcer with a hard, rolled edge. A firm node is palpable in the right groin.",
    question: "What links years of itching to this new ulcer, and why is the groin examined?",
    reveal:
      "Vulval squamous cell carcinoma arising on lichen sclerosus. Long-standing inflammation and scarring of the vulval skin can give rise to abnormal cells and then an invasive cancer. It spreads first through lymphatics to the groin nodes. She needs an urgent suspected cancer referral, a biopsy that includes the edge of the lesion, and assessment of the groin nodes; treatment is mainly surgical.",
  },
  summary: {
    beginner:
      "Vulval cancer is an uncommon cancer of the skin around the opening of the vagina, mostly in older women. It shows as a lump, sore or ulcer that does not heal, often with itching, pain or bleeding. It can grow from long-term skin conditions of the vulva or from infection with human papillomavirus. It spreads first to the glands in the groin. It is usually treated with an operation, sometimes with radiotherapy.",
    student:
      "About nine in ten vulval cancers are squamous cell carcinomas; the rest include melanoma, basal cell carcinoma, Bartholin gland carcinoma and invasive disease arising in Paget disease. Two pathways: human papillomavirus (HPV)-associated, through high-grade vulval intraepithelial neoplasia (VIN) in younger women with smoking or immunosuppression as cofactors; and HPV-independent, through lichen sclerosus and differentiated VIN in older women. Presents with a lump, ulcer, itch, pain or bleeding, most often on the labia majora, sometimes with inguinal lymphadenopathy. Refer on the urgent suspected cancer pathway; diagnose by incisional biopsy; stage with examination and imaging. Treatment is wide local excision with groin node assessment (sentinel node biopsy or inguinofemoral lymphadenectomy), and radiotherapy or chemoradiotherapy for node-positive or advanced disease. Nodal status is the main prognostic factor.",
    advanced:
      "The two pathways differ biologically: HPV-associated tumours are driven by viral oncoproteins that inactivate p53 and Rb and stain strongly for p16, while HPV-independent tumours usually carry TP53 mutations and tend to behave worse. Differentiated VIN is subtle histologically and progresses quickly, so the 'precursor' stage is often missed. Lymphatic drainage of midline structures is bilateral, which is why laterality of the lesion determines how the groins are assessed.",
  },
  normal: {
    beginner:
      "The vulva is the skin and folds around the openings of the vagina and urethra: the outer and inner lips, the clitoris and the perineum. Its fluid drains to the glands in the groin.",
    student:
      "The vulva is covered by keratinised stratified squamous epithelium on the labia majora, thinning towards the vestibule. Lymph drains to the superficial inguinal nodes, then the deep femoral and pelvic nodes; lateral lesions drain to the same side, midline structures to both.",
    advanced:
      "Squamous epithelium is renewed from a basal layer under p53 and Rb control of the cell cycle. Chronic inflammation with oxidative damage, or HPV oncoproteins, remove those checks.",
  },
  keyPoints: [
    "A vulval lump, ulcer or bleeding that is unexplained needs urgent suspected cancer referral.",
    "Most are squamous cell carcinomas in older women.",
    "Two routes: lichen sclerosus with differentiated VIN, and HPV with high-grade VIN.",
    "Biopsy before treatment; do not treat a persistent lesion blindly with creams.",
    "Spread is to the groin nodes; nodal status drives prognosis.",
    "Surgery is the mainstay; groin surgery risks lymphoedema.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Lichen sclerosus, or HPV with smoking or immunosuppression",
      why: {
        beginner: "Either a long-term scarring skin condition of the vulva, or a virus that is passed on through skin contact, starts the change. Age adds to the risk.",
        student: "Lichen sclerosus carries a small lifetime risk of squamous carcinoma. High-risk HPV (mainly type 16) causes the other pathway, with smoking and immunosuppression (HIV, transplant) as cofactors and often cervical or anal neoplasia too.",
      },
      claims: ["GYN-VUL-010"],
    },
    {
      id: "vin",
      kind: "process",
      label: "Vulval intraepithelial neoplasia",
      from: [{ id: "risk", verb: "drives abnormal epithelial growth:", type: "causes" }],
      why: {
        beginner: "Cells in the surface layer become abnormal but have not yet broken through into deeper tissue.",
        student: "Differentiated VIN arises on lichen sclerosus and is HPV-independent; usual-type VIN (high-grade squamous intraepithelial lesion) is HPV-driven, often multifocal and pigmented or warty.",
      },
      claims: ["GYN-VUL-010"],
    },
    {
      id: "invasion",
      kind: "process",
      label: "Invasive squamous cell carcinoma",
      from: [{ id: "vin", verb: "breaches the basement membrane to become", type: "causes" }],
      predict: "The tumour now reaches dermal lymphatics. Where should you look for the first spread?",
      why: {
        beginner: "The abnormal cells break through into the tissue beneath and form a growing lump or ulcer.",
        student: "Depth of stromal invasion is the key measurement: once beyond the most superficial invasion, lymphatic spread becomes possible.",
      },
      claims: ["GYN-VUL-010"],
    },
    {
      id: "lesion",
      kind: "sign",
      label: "Lump or non-healing ulcer, usually on the labium majus",
      from: [{ id: "invasion", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "A firm lump, a wart-like growth or a sore with a hard edge that does not heal.",
        student: "Raised, ulcerated or exophytic; may be on a background of white atrophic skin or pigmented plaques. Clitoral and perineal sites also occur.",
      },
      claims: ["GYN-VUL-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Itch, soreness, bleeding, pain on passing urine",
      from: [{ id: "invasion", verb: "ulcerates and irritates nerve endings, causing", type: "causes" }],
      why: {
        beginner: "The area itches, burns or bleeds, and urine stings the raw surface.",
        student: "Pruritus is the commonest symptom and often long-standing from the underlying dermatosis; change in a known lesion is the warning. Embarrassment commonly delays presentation.",
      },
      claims: ["GYN-VUL-010"],
    },
    {
      id: "biopsy",
      kind: "lab",
      label: "Biopsy: invasive squamous carcinoma with depth of invasion",
      from: [{ id: "invasion", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A small piece taken under local anaesthetic is examined under the microscope to prove the diagnosis.",
        student: "An incisional or punch biopsy that includes the edge with adjacent skin gives type, grade and depth, with p16 and p53 staining indicating the pathway. Excision before diagnosis hampers planning.",
      },
      claims: ["GYN-VUL-020"],
    },
    {
      id: "nodes",
      kind: "complication",
      label: "Spread to inguinofemoral, then pelvic lymph nodes",
      from: [{ id: "invasion", verb: "enters dermal lymphatics, leading to", type: "risk" }],
      why: {
        beginner: "Cancer cells travel in fluid channels to the glands in the groin, which may become enlarged and hard.",
        student: "Superficial inguinal, then deep femoral, then pelvic nodes. Midline tumours can spread to both groins. Nodal involvement is the strongest predictor of survival.",
      },
      claims: ["GYN-VUL-010"],
    },
    {
      id: "local",
      kind: "complication",
      label: "Local invasion of urethra, vagina and anus; distant spread late",
      from: [{ id: "invasion", verb: "extends directly to cause", type: "risk" }],
      why: {
        beginner: "Left alone, the growth spreads into the nearby openings and, late on, to the lungs or other organs.",
        student: "Involvement of urethra, vagina or anus raises the stage and may need chemoradiotherapy or exenterative surgery. Haematogenous spread is uncommon and late.",
      },
      claims: ["GYN-VUL-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Squamous cell carcinoma", "Melanoma", "Basal cell carcinoma", "Bartholin gland carcinoma", "Paget disease with invasion"] },
    { label: "Risk factors", items: ["Increasing age", "Lichen sclerosus", "HPV", "Vulval intraepithelial neoplasia", "Smoking", "Immunosuppression"] },
    { label: "Features", items: ["Lump", "Ulcer", "Itch", "Pain", "Bleeding", "Groin node"] },
    { label: "Work-up", items: ["Urgent referral", "Incisional biopsy", "Examine cervix, vagina and anus", "Imaging of groins and pelvis", "Staging"] },
    { label: "Treatment", items: ["Wide local excision", "Sentinel node biopsy", "Inguinofemoral lymphadenectomy", "Radiotherapy", "Chemoradiotherapy", "Reconstruction"] },
    { label: "After treatment", items: ["Lymphoedema", "Wound breakdown", "Sexual and body image effects", "Local recurrence", "Treat lichen sclerosus"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent vulval itch or soreness, often for years, then a change", node: "symptoms", presents: ["vulval-itching-lesion", "pruritus"] },
      { text: "A lump or a sore that does not heal", node: "lesion", presents: ["vulval-vaginal-lump", "skin-ulcer-s"] },
      { text: "Bleeding or discharge from the lesion", node: "symptoms", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Pain on passing urine or on intercourse", node: "symptoms", presents: ["painful-sexual-intercourse"] },
      { text: "A lump in the groin", node: "nodes", presents: ["lump-in-groin"] },
    ],
    signs: [
      { text: "Firm raised, warty or ulcerated lesion with an indurated edge", node: "lesion" },
      { text: "Background lichen sclerosus (white, thin, scarred skin with loss of architecture) or multifocal plaques of VIN", node: "vin" },
      { text: "Firm, enlarged or fixed inguinal nodes", node: "nodes", presents: ["lymphadenopathy"] },
      { text: "Extension to urethra, vagina or anus", node: "local" },
    ],
    labs: [
      { text: "Histology: invasive squamous cell carcinoma; depth of invasion reported", node: "biopsy", claims: ["GYN-VUL-020"] },
      { text: "Imaging may show enlarged groin or pelvic nodes", node: "nodes" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full vulval, vaginal, cervical, perianal and groin examination; urgent suspected cancer referral for an unexplained vulval lump, ulceration or bleeding",
        shows: {
          beginner: "Looks for the lesion, any other affected areas and enlarged glands, and gets a specialist opinion quickly.",
          student: "Defines site, size, laterality and involvement of adjacent structures; HPV-related disease may be multicentric, so the cervix, vagina and anus are inspected.",
        },
        node: "lesion",
        claims: ["GYN-VUL-020"],
      },
    ],
    confirmatory: [
      { test: "Incisional (punch or wedge) biopsy including the lesion edge, under local anaesthetic", shows: "Histological type, grade and depth of invasion. Small lesions are not excised until the diagnosis and plan are agreed.", node: "biopsy", claims: ["GYN-VUL-020"] },
      { test: "Biopsy of any suspicious area in known lichen sclerosus or VIN that changes or fails to respond to treatment", shows: "Early invasive disease or differentiated VIN.", node: "vin", claims: ["GYN-VUL-020"] },
    ],
    definitive: [
      { test: "Staging: cross-sectional imaging of the groins, pelvis and beyond (CT, MRI or PET-CT as indicated), with groin node assessment by ultrasound-guided sampling or sentinel node biopsy", shows: "Tumour extent and nodal status. Staging is completed surgically and pathologically.", node: "nodes", claims: ["GYN-VUL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer urgently on the suspected cancer pathway; do not continue topical treatment for a persistent or changing lesion without a biopsy", claims: ["GYN-VUL-001"] },
    ],
    firstLine: [
      { action: "Management in a gynaecological cancer centre by a multidisciplinary team", claims: ["GYN-VUL-020"] },
      { action: "Radical wide local excision of the primary with a margin of normal tissue, preserving the clitoris, urethra and anus where safe", claims: ["GYN-VUL-020"] },
      {
        action: "Groin node assessment unless the tumour is very small and only superficially invasive: sentinel lymph node biopsy for small unifocal tumours with clinically negative groins, otherwise inguinofemoral lymphadenectomy",
        detail: "Lateral tumours need the same-side groin assessed; midline tumours need both.",
        claims: ["GYN-VUL-020"],
      },
    ],
    definitive: [
      { action: "Adjuvant radiotherapy, with or without chemotherapy, to the groins and pelvis for involved nodes, and to the vulva for close or involved margins when re-excision is not possible", claims: ["GYN-VUL-020"] },
      { action: "After treatment: regular follow-up for local recurrence, ongoing treatment of lichen sclerosus with a potent topical steroid, lymphoedema care and psychosexual support", claims: ["GYN-VUL-020"] },
    ],
    escalation: [
      { action: "Locally advanced disease involving urethra, vagina or anus: primary or neoadjuvant chemoradiotherapy to shrink the tumour and avoid a stoma, or exenterative surgery with reconstruction in selected women", claims: ["GYN-VUL-020"] },
      { action: "Metastatic or unresectable recurrent disease: palliative radiotherapy or systemic therapy, symptom control and early palliative care involvement", claims: ["GYN-VUL-020"] },
    ],
  },
  reasoning: [
    { answer: "Vulval squamous epithelium renews under cell-cycle control and drains to the inguinal nodes." },
    { answer: "Chronic inflammation from lichen sclerosus or HPV oncoproteins remove growth control, producing VIN and then invasion." },
    { answer: "The tumour ulcerates, invades nearby structures and spreads through lymphatics to the groin and pelvis." },
    { answer: "An older woman with a long history of itch who develops a lump or non-healing ulcer, sometimes with a groin node." },
    { answer: "Lichen sclerosus or lichen planus, VIN, genital warts, herpes or syphilitic ulcer, Bartholin cyst or abscess, melanoma, Paget disease." },
    { answer: "Any unexplained vulval lump, ulcer or bleeding, or a change within lichen sclerosus." },
    { answer: "Prove the diagnosis by biopsy, stage it, excise the primary and assess the groin nodes, adding radiotherapy for nodal or marginal disease." },
    { answer: "Tumour size and depth, laterality, nodal status, involvement of urethra or anus, and frailty change the extent of surgery and the use of chemoradiotherapy." },
  ],
  twist: {
    change: "The same ulcer is found at a much earlier stage: under 2 cm, with biopsy showing invasion of only a fraction of a millimetre and no palpable nodes.",
    consequence: "At this most superficial stage the risk of nodal spread is negligible, so wide local excision alone is adequate and groin surgery, with its risk of lymphoedema, can be avoided.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Describe the two pathways by which vulval squamous cell carcinoma develops.",
      prompt: "Which precursor lesion goes with which cause?",
      keyPoints: ["HPV-independent: lichen sclerosus, differentiated VIN, older women", "HPV-associated: high-risk HPV, usual-type VIN, younger women", "Cofactors: smoking and immunosuppression", "Both end in invasion and lymphatic spread to groin nodes"],
      model: "In older women chronic inflammation in lichen sclerosus leads to differentiated VIN, usually with TP53 mutation, and then invasive carcinoma without HPV. In younger women high-risk HPV, helped by smoking or immunosuppression, causes usual-type VIN that is often multifocal and can progress to invasion. Both invade the stroma and spread via lymphatics to the inguinofemoral nodes.",
      rule: "Two roads to the same cancer: scarring skin or HPV.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old with lichen sclerosus controlled for years on clobetasol reports that one patch has become thickened, sore and bleeds on wiping. There is a 1 cm firm, eroded nodule within the white skin.",
      prompt: "What must be suspected and what is the next step?",
      keyPoints: ["Change within lichen sclerosus", "Squamous cell carcinoma or differentiated VIN", "Urgent referral", "Biopsy, not more steroid"],
      model: "Squamous cell carcinoma arising in lichen sclerosus. She needs urgent suspected cancer referral and a biopsy of the nodule, not a stronger or longer course of steroid.",
      answerLabel: "Vulval squamous cell carcinoma",
      rule: "A changing patch in lichen sclerosus is biopsied.",
    },
    q3: {
      kind: "investigation",
      stem: "A 68-year-old has a 3 cm ulcerated lesion on the left labium majus that has been present for four months.",
      lead: "Which investigation establishes the diagnosis?",
      options: [
        { text: "Incisional biopsy including the edge of the lesion", why: "Correct. Histology with depth of invasion is needed before treatment is planned." },
        { text: "Viral swab for herpes simplex and a trial of aciclovir", why: "A four-month ulcer in an older woman is not treated as infection without histology.", errorType: "discrimination" },
        { text: "Cervical screening sample", why: "Samples the cervix, not the vulva.", errorType: "knowledge" },
        { text: "CT of the abdomen and pelvis", why: "Staging follows a tissue diagnosis.", errorType: "sequencing" },
        { text: "Complete excision in primary care", why: "Removing the lesion before diagnosis and planning compromises margins and node assessment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Tissue first: a representative biopsy that shows the junction with normal skin.",
      rule: "Persistent vulval ulcer: biopsy the edge.",
    },
    q4: {
      kind: "management",
      stem: "A fit 65-year-old has a 2.5 cm unifocal squamous cell carcinoma on the right labium majus, well away from the midline. The groins are normal on examination and imaging.",
      lead: "Which treatment plan is most appropriate?",
      options: [
        { text: "Wide local excision with right-sided sentinel lymph node biopsy", why: "Correct. Excise the primary and assess the draining groin with the least morbid adequate method." },
        { text: "Wide local excision alone", why: "A tumour of this size has a real risk of nodal spread, so the groin must be assessed.", errorType: "threshold" },
        { text: "Primary chemoradiotherapy", why: "Reserved for locally advanced disease where surgery would sacrifice urethra or anus.", errorType: "application" },
        { text: "Topical imiquimod", why: "Used for some VIN, not invasive carcinoma.", errorType: "discrimination" },
        { text: "Radical vulvectomy with bilateral pelvic lymphadenectomy", why: "Far more extensive than needed, with heavy morbidity.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Surgery is tailored: adequate local excision plus groin assessment on the draining side.",
      rule: "Excise the primary, stage the groin.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 60-year-old has porcelain-white, thin, crinkled skin in a figure-of-eight around the vulva and anus, with fusion of the labia minora and intense itch. There is no lump, ulcer or thickened area.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Lichen sclerosus", why: "Correct. A scarring dermatosis; it needs potent topical steroid and surveillance because of a small cancer risk." },
        { text: "Vulval squamous cell carcinoma", why: "There is no mass or ulcer; cancer is the complication to watch for, not the current picture.", errorType: "discrimination" },
        { text: "Vulvovaginal candidiasis", why: "Causes redness and discharge, not white atrophy and architectural loss.", errorType: "discrimination" },
        { text: "Genital warts", why: "Exophytic papules, not atrophic plaques.", errorType: "knowledge" },
        { text: "Atrophic vaginitis alone", why: "Explains dryness but not the white plaques and scarring.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Know the background condition so that a new lump or ulcer within it is recognised as different.",
      rule: "White scarred itch: lichen sclerosus; a lump within it: biopsy.",
    },
  },
  levels: {
    "Lichen sclerosus, or HPV with smoking or immunosuppression": { beginner: "A scarring skin condition, or a virus" },
    "Vulval intraepithelial neoplasia": { beginner: "Abnormal cells in the surface layer" },
    "Invasive squamous cell carcinoma": { beginner: "Cancer grows into deeper tissue" },
    "Lump or non-healing ulcer, usually on the labium majus": { beginner: "A lump or sore that does not heal" },
    "Itch, soreness, bleeding, pain on passing urine": { beginner: "Itching, soreness and bleeding" },
    "Biopsy: invasive squamous carcinoma with depth of invasion": { beginner: "A sample proves the diagnosis" },
    "Spread to inguinofemoral, then pelvic lymph nodes": { beginner: "Spread to glands in the groin" },
    "Local invasion of urethra, vagina and anus; distant spread late": { beginner: "Growth into nearby openings" },
  },
  enquiry: {
    opening: "Only a small minority of women with lichen sclerosus ever develop cancer, yet most HPV-independent vulval cancers arise on it.",
    questions: [
      {
        question: "Does treating lichen sclerosus well lower the risk of vulval cancer?",
        status: "emerging",
        answer: {
          beginner: "Probably. Keeping the skin calm with steroid ointment seems to reduce the chance of cancer, but this has not been proved in the strictest way.",
          student: "Observational studies suggest that women who use topical steroids regularly and keep the disease controlled have fewer cancers than those who do not. The proposed link is less chronic inflammation and scarring, and so less drive towards differentiated VIN.",
          advanced: "The evidence is from cohorts in which adherent and non-adherent women differ in other ways, and a randomised trial withholding treatment would not be ethical. Whether control prevents the initiating TP53 mutation or only slows progression is not known, and there is no agreed marker to pick out the women at highest risk.",
        },
        discriminate: "If inflammation is causal, cancer risk should fall with duration of good control and not merely with closer surveillance and earlier biopsy.",
        limits: "Cancer is rare, follow-up must be long, and well-controlled women are also examined more often.",
        claims: ["GYN-VUL-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-VUL-010", text: "Histological types; HPV-associated and HPV-independent pathways with their precursor lesions and molecular features; risk factors; clinical features; lymphatic drainage and pattern of spread; nodal status as the main prognostic factor; relationship of lichen sclerosus to cancer risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-VUL-001", text: "NICE NG12 (updated April 2026): consider a suspected cancer pathway referral for an unexplained vulval lump, ulceration or bleeding.", source: "nice-ng12", locator: "Recommendation 1.5.17", review: "unreviewed" },
    { id: "GYN-VUL-020", text: "Incisional biopsy before treatment; examination of other lower genital tract sites; staging imaging and groin node assessment; wide local excision; sentinel node biopsy for small unifocal tumours with clinically negative groins and lymphadenectomy otherwise; omission of groin surgery for the most superficially invasive small tumours; adjuvant radiotherapy or chemoradiotherapy; treatment of advanced disease; follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
