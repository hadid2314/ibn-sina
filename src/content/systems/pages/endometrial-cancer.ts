import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Endometrial cancer. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 * Cervical and ovarian cancer have their own pages.
 */
export const endometrialCancer: TopicPage = {
  slug: "endometrial-cancer",
  vignette: {
    text:
      "A 62-year-old woman, whose periods stopped ten years ago, has noticed light red bleeding on her underwear three times in the past month. She has type 2 diabetes, a body mass index of 38 and has never been pregnant. She takes no hormone replacement therapy. Speculum examination shows a healthy cervix and vagina.",
    question: "Why does bleeding a decade after the last period need urgent investigation, and why is her weight relevant?",
    reveal:
      "Postmenopausal bleeding is endometrial cancer until proven otherwise. Fat tissue converts adrenal androgens to oestrogen, and after the menopause there is no progesterone to oppose it, so the lining is driven to grow, first to hyperplasia and then to cancer. She needs an urgent suspected cancer referral, a transvaginal ultrasound to measure endometrial thickness and an endometrial biopsy.",
  },
  summary: {
    beginner:
      "Endometrial cancer is cancer of the lining of the womb. It mostly affects women after the menopause and the first sign is usually bleeding from the vagina when periods have stopped. The main cause is the lining being pushed to grow by the hormone oestrogen for many years without the balancing hormone progesterone. Because bleeding comes early, most cases are found early and cured by removing the womb.",
    student:
      "Endometrial cancer is most often an endometrioid adenocarcinoma arising from oestrogen-driven endometrial hyperplasia. Risk factors are those of unopposed oestrogen: obesity, nulliparity, early menarche, late menopause, polycystic ovary syndrome (PCOS), oestrogen-only hormone replacement therapy (HRT) and tamoxifen, plus diabetes and Lynch syndrome. The combined pill and pregnancy protect. It presents with postmenopausal bleeding (PMB): refer on a suspected cancer pathway, measure endometrial thickness by transvaginal ultrasound (TVUS) and take an endometrial biopsy (outpatient sampling or hysteroscopy). Treatment is total hysterectomy with bilateral salpingo-oophorectomy, with adjuvant radiotherapy or chemotherapy according to stage and grade.",
    advanced:
      "The oestrogen model explains the common low-grade endometrioid tumours, which arise through atypical hyperplasia and carry PTEN and mismatch repair defects. It does not explain serous and clear cell carcinomas, which arise in atrophic endometrium in older, often slim women, carry TP53 mutations and behave aggressively. A molecular classification (POLE-mutated, mismatch repair deficient, p53-abnormal and no specific profile) now predicts outcome better than histological type alone.",
  },
  normal: {
    beginner:
      "Each month oestrogen thickens the womb lining and progesterone, made after an egg is released, steadies it. If there is no pregnancy, progesterone falls and the lining is shed as a period. After the menopause both hormones are low and the lining stays thin.",
    student:
      "Oestradiol drives endometrial proliferation in the follicular phase; progesterone from the corpus luteum stops proliferation and induces secretory change, and its withdrawal causes menstruation. After the menopause the endometrium is atrophic and thin on ultrasound.",
    advanced:
      "After the menopause oestrogen comes chiefly from aromatisation of adrenal androstenedione to oestrone in adipose tissue; low sex hormone binding globulin in obesity and insulin resistance raises the free fraction further.",
  },
  keyPoints: [
    "Postmenopausal bleeding is endometrial cancer until proven otherwise.",
    "Risk follows lifetime exposure to oestrogen unopposed by progesterone: obesity is the most important.",
    "First test is transvaginal ultrasound for endometrial thickness; diagnosis is by endometrial biopsy.",
    "Atypical hyperplasia is the precursor and is usually treated by hysterectomy.",
    "Most present at stage I and are cured by hysterectomy with bilateral salpingo-oophorectomy.",
  ],
  mechanism: [
    {
      id: "oestrogen",
      kind: "trigger",
      label: "Unopposed oestrogen: obesity, anovulation, tamoxifen, oestrogen-only HRT",
      why: {
        beginner: "Anything that gives the womb lining oestrogen without progesterone keeps telling it to grow.",
        student: "Peripheral aromatisation in fat, anovulatory cycles (PCOS), a long reproductive life without pregnancy, oestrogen-only HRT and the partial agonist effect of tamoxifen on the endometrium. Lynch syndrome adds an inherited route.",
      },
      claims: ["GYN-EC-010"],
    },
    {
      id: "proliferation",
      kind: "process",
      label: "Continuous endometrial proliferation",
      from: [{ id: "oestrogen", verb: "drives", type: "causes" }],
      predict: "Progesterone normally stops the lining growing each month. What happens to the glands if that brake never comes?",
      why: {
        beginner: "Without the monthly brake and shedding, the lining keeps thickening.",
        student: "Oestrogen is mitogenic to endometrial glands; without progesterone there is no secretory differentiation and no organised shedding.",
      },
      claims: ["GYN-EC-010"],
    },
    {
      id: "hyperplasia",
      kind: "process",
      label: "Endometrial hyperplasia, then atypia",
      from: [{ id: "proliferation", verb: "over time produces", type: "causes" }],
      why: {
        beginner: "The glands become crowded, and some cells start to look abnormal.",
        student: "Hyperplasia without atypia often regresses with progestogen. Atypical hyperplasia is a true precursor with a high chance of progressing to, or coexisting with, carcinoma.",
      },
      claims: ["GYN-EC-010"],
    },
    {
      id: "carcinoma",
      kind: "process",
      label: "Endometrioid adenocarcinoma",
      from: [{ id: "hyperplasia", verb: "acquires mutations and becomes", type: "causes" }],
      why: {
        beginner: "Abnormal cells start to invade: this is cancer.",
        student: "Loss of PTEN and mismatch repair function are typical. Serous and clear cell cancers arise separately in atrophic endometrium and are not oestrogen driven.",
      },
      claims: ["GYN-EC-010"],
    },
    {
      id: "bleeding",
      kind: "symptom",
      label: "Postmenopausal bleeding",
      from: [{ id: "carcinoma", verb: "is fragile and bleeds, causing", type: "causes" }, { id: "hyperplasia", verb: "can also cause", type: "causes" }],
      why: {
        beginner: "The tumour surface is fragile and bleeds easily, so blood appears from the vagina.",
        student: "Friable tumour vessels bleed into the cavity. Before the menopause the same process shows as intermenstrual or heavier, irregular bleeding.",
      },
      claims: ["GYN-EC-010"],
    },
    {
      id: "thick",
      kind: "lab",
      label: "Thickened endometrium on ultrasound, cancer on biopsy",
      from: [{ id: "carcinoma", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows the lining is thicker than it should be after the menopause, and a small sample shows the cancer cells.",
        student: "A thin postmenopausal endometrium makes cancer very unlikely; a thick or irregular one needs histology from outpatient sampling or hysteroscopy.",
      },
      claims: ["GYN-EC-020"],
    },
    {
      id: "invasion",
      kind: "complication",
      label: "Myometrial invasion and spread to cervix, nodes and beyond",
      from: [{ id: "carcinoma", verb: "if untreated leads to", type: "risk" }],
      why: {
        beginner: "The cancer grows into the muscle of the womb and can then travel to glands and other organs.",
        student: "Depth of myometrial invasion and grade predict lymphatic spread to pelvic and para-aortic nodes. Later spread is to adnexa, vagina, peritoneum and lung.",
      },
      claims: ["GYN-EC-010"],
    },
    {
      id: "anaemia",
      kind: "complication",
      label: "Iron deficiency anaemia; pyometra",
      from: [{ id: "bleeding", verb: "if prolonged causes", type: "risk" }],
      why: "Chronic blood loss depletes iron. A tumour obstructing the cervical canal can trap blood or pus in the cavity.",
      claims: ["GYN-EC-010"],
    },
  ],
  mindMap: [
    { label: "Raise risk", items: ["Obesity", "Nulliparity", "Early menarche, late menopause", "PCOS", "Oestrogen-only HRT", "Tamoxifen", "Diabetes", "Lynch syndrome"] },
    { label: "Lower risk", items: ["Combined oral contraceptive", "Pregnancy", "Progestogen-containing intrauterine system"] },
    { label: "Presentation", items: ["Postmenopausal bleeding", "Intermenstrual or heavy irregular bleeding", "Blood-stained discharge", "Late: pain, weight loss"] },
    { label: "Tests", items: ["Transvaginal ultrasound", "Endometrial sampling", "Hysteroscopy and biopsy", "MRI or CT for staging"] },
    { label: "Treatment", items: ["Hysterectomy and bilateral salpingo-oophorectomy", "Radiotherapy", "Chemotherapy", "Progestogen if unfit for surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bleeding after the menopause", node: "bleeding", presents: ["abnormal-vaginal-bleeding", "menopause-perimenopause-presentation"], claims: ["GYN-EC-010"] },
      { text: "Before the menopause: intermenstrual, heavier or irregular bleeding", node: "bleeding", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Watery or blood-stained vaginal discharge", node: "bleeding", presents: ["vaginal-discharge"] },
      { text: "Late: pelvic pain, weight loss", node: "invasion", presents: ["pelvic-pain", "weight-loss"] },
    ],
    signs: [
      { text: "Examination is usually normal; speculum excludes vaginal and cervical causes", node: "bleeding" },
      { text: "Raised body mass index", node: "oestrogen" },
      { text: "Bulky uterus or pelvic mass in advanced disease", node: "invasion", presents: ["pelvic-mass"] },
      { text: "Pallor", node: "anaemia", presents: ["pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Thickened postmenopausal endometrium on transvaginal ultrasound", node: "thick", claims: ["GYN-EC-020"] },
      { text: "Low haemoglobin and ferritin if bleeding is prolonged", node: "anaemia", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, abdominal, speculum and bimanual examination",
        shows: {
          beginner: "Checks where the blood is coming from: vulva, vagina, cervix or inside the womb.",
          student: "Excludes atrophic vaginitis, cervical polyps and cervical cancer as the source and looks for a mass. A normal examination does not remove the need for imaging.",
        },
        node: "bleeding",
        claims: ["GYN-EC-020"],
      },
      {
        test: "Transvaginal ultrasound for endometrial thickness",
        shows: {
          beginner: "Measures the womb lining. After the menopause it should be thin.",
          student: "First-line test for postmenopausal bleeding. A thin, regular endometrium (commonly taught cut-off under 4 mm) has a high negative predictive value; a thicker or irregular lining needs biopsy. Women on tamoxifen often have a thick lining on scan, so go to hysteroscopy.",
        },
        node: "thick",
        claims: ["GYN-EC-020"],
      },
    ],
    confirmatory: [
      { test: "Outpatient endometrial sampling (for example Pipelle biopsy)", shows: "Histology: hyperplasia with or without atypia, or carcinoma with type and grade. A blind sample can miss a focal lesion.", node: "thick", claims: ["GYN-EC-020"] },
      { test: "Hysteroscopy with directed biopsy", shows: "Direct view of the cavity when sampling fails, is insufficient, or bleeding persists despite a negative sample; identifies polyps and focal tumours.", node: "carcinoma", claims: ["GYN-EC-020"] },
    ],
    definitive: [
      { test: "Staging: MRI of the pelvis and CT of chest, abdomen and pelvis as indicated", shows: "Depth of myometrial invasion, cervical involvement, nodes and distant spread. Final staging is surgical and pathological.", node: "invasion", claims: ["GYN-EC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent suspected cancer referral for postmenopausal bleeding at 55 and over when not explained by HRT; consider it under 55", claims: ["GYN-EC-001"] },
      { action: "Treat anaemia and review any oestrogen-only HRT or tamoxifen with the prescribing team", claims: ["GYN-EC-020"] },
    ],
    firstLine: [
      { action: "Total hysterectomy with bilateral salpingo-oophorectomy, usually laparoscopic, with peritoneal washings; care planned by a gynaecological cancer multidisciplinary team", claims: ["GYN-EC-020"] },
    ],
    definitive: [
      { action: "Adjuvant radiotherapy (vaginal brachytherapy or external beam) and chemotherapy according to stage, grade and histological type", claims: ["GYN-EC-020"] },
      { action: "Hyperplasia without atypia: address risk factors and give a progestogen, preferably a levonorgestrel intrauterine system, with repeat biopsy. Atypical hyperplasia: hysterectomy", claims: ["GYN-EC-020"] },
    ],
    escalation: [
      { action: "Advanced or recurrent disease: chemotherapy, radiotherapy, hormonal treatment with high-dose progestogen and palliative care; progestogen is also used for women unfit for surgery or, with specialist counselling, to preserve fertility", claims: ["GYN-EC-020"] },
    ],
  },
  reasoning: [
    { answer: "Oestrogen grows the endometrium and progesterone differentiates it; after the menopause the lining is thin and inactive." },
    { answer: "Prolonged oestrogen without progesterone drives hyperplasia, then atypia, then endometrioid carcinoma." },
    { answer: "A friable tumour bleeds early, invades the myometrium and later spreads to nodes, adnexa and lung." },
    { answer: "Postmenopausal bleeding in an older woman, often obese, diabetic or nulliparous; irregular or intermenstrual bleeding before the menopause." },
    { answer: "Atrophic vaginitis (the most common cause of postmenopausal bleeding), endometrial or cervical polyps, bleeding on HRT, endometrial hyperplasia, cervical, vulval or ovarian cancer." },
    { answer: "Any postmenopausal bleeding, a thick endometrium, persistent bleeding after a normal test, and bleeding on tamoxifen all need tissue diagnosis." },
    { answer: "Scan, then biopsy, then stage; surgery removes the uterus, tubes and ovaries, and adjuvant treatment is matched to the risk of recurrence." },
    { answer: "Atypia on biopsy, high-grade or non-endometrioid histology, deep invasion, fitness for surgery and a wish for fertility each change the plan." },
  ],
  twist: {
    change: "The same bleeding occurs in a 58-year-old who has taken tamoxifen for four years after breast cancer, and her ultrasound reports an endometrium that is thick and cystic.",
    consequence: "Tamoxifen acts as an oestrogen on the endometrium and commonly thickens it, so ultrasound thickness is unreliable. She needs hysteroscopy with biopsy rather than reassurance or repeat scanning.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why obesity increases the risk of endometrial cancer after the menopause.",
      prompt: "Where does the oestrogen come from, and what is missing?",
      keyPoints: ["Adipose aromatase converts adrenal androgens to oestrone", "No ovulation, so no progesterone", "Continuous proliferation without shedding", "Hyperplasia, atypia, then carcinoma"],
      model: "After the menopause the ovaries make little oestrogen, but aromatase in fat converts adrenal androgens to oestrone, and more fat makes more. With no ovulation there is no progesterone to stop proliferation or trigger shedding, so the endometrium is stimulated continuously, becomes hyperplastic, acquires atypia and can progress to endometrioid adenocarcinoma.",
      rule: "Oestrogen grows, progesterone protects.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old woman reports a single episode of vaginal spotting. Her last period was at 51. Examination is normal.",
      prompt: "What is the working diagnosis to exclude and the first investigation?",
      keyPoints: ["Postmenopausal bleeding", "Endometrial cancer until proven otherwise", "Urgent suspected cancer referral", "Transvaginal ultrasound for endometrial thickness"],
      model: "A single episode still counts as postmenopausal bleeding. Endometrial cancer must be excluded by urgent referral, with transvaginal ultrasound to measure endometrial thickness and biopsy if it is thickened.",
      answerLabel: "Endometrial cancer to exclude",
      rule: "One bleed is enough.",
    },
    q3: {
      kind: "investigation",
      stem: "A 60-year-old woman with postmenopausal bleeding has a transvaginal ultrasound showing an endometrial thickness of 11 mm.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Endometrial biopsy", why: "Correct. A thickened postmenopausal endometrium needs histology." },
        { text: "Repeat ultrasound in three months", why: "Delays a tissue diagnosis when the scan is already abnormal.", errorType: "sequencing" },
        { text: "Serum CA125", why: "A marker used in ovarian cancer; it does not diagnose endometrial cancer.", errorType: "discrimination" },
        { text: "Topical vaginal oestrogen and review", why: "Treats atrophy, which cannot be assumed with a thick endometrium.", errorType: "application" },
        { text: "Cervical screening test", why: "Screening for cervical disease does not assess the endometrium.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Ultrasound triages; biopsy diagnoses. Sampling can be done in the outpatient clinic or at hysteroscopy.",
      rule: "Thick lining after the menopause: biopsy.",
    },
    q4: {
      kind: "discrimination",
      stem: "Four women ask about their risk of endometrial cancer.",
      lead: "Which factor lowers the risk?",
      options: [
        { text: "Past use of the combined oral contraceptive pill", why: "Correct. The progestogen component opposes oestrogen and protection lasts for years." },
        { text: "Polycystic ovary syndrome", why: "Anovulation means oestrogen without progesterone.", errorType: "mechanism" },
        { text: "Tamoxifen", why: "An oestrogen antagonist in breast but a partial agonist in endometrium.", errorType: "mechanism" },
        { text: "Late menopause", why: "More years of oestrogen exposure.", errorType: "knowledge" },
        { text: "Nulliparity", why: "Pregnancy is a progesterone-dominant state; never being pregnant removes that protection.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Risk rises with unopposed oestrogen and falls with progestogen exposure.",
      rule: "Progestogen protects the lining.",
    },
    q5: {
      kind: "management",
      stem: "A fit 59-year-old woman has a biopsy showing grade 1 endometrioid adenocarcinoma. MRI suggests disease confined to the inner half of the myometrium.",
      lead: "What is the standard treatment?",
      options: [
        { text: "Total hysterectomy with bilateral salpingo-oophorectomy", why: "Correct. Surgery is curative for most early disease and completes staging." },
        { text: "Levonorgestrel intrauterine system alone", why: "Reserved for hyperplasia without atypia, or selected women who cannot have surgery.", errorType: "application" },
        { text: "Endometrial ablation", why: "Leaves the uterus and tumour in place and hides later bleeding.", errorType: "mechanism" },
        { text: "Primary chemotherapy", why: "Used for advanced disease, not as first treatment for stage I.", errorType: "sequencing" },
        { text: "Large loop excision of the transformation zone", why: "A treatment for cervical precancer.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The ovaries are removed because they may hold metastases or a synchronous tumour and are a source of oestrogen.",
      rule: "Early endometrial cancer: remove uterus, tubes and ovaries.",
    },
  },
  levels: {
    "Unopposed oestrogen: obesity, anovulation, tamoxifen, oestrogen-only HRT": { beginner: "Oestrogen without progesterone for years" },
    "Continuous endometrial proliferation": { beginner: "The womb lining keeps growing" },
    "Endometrial hyperplasia, then atypia": { beginner: "The lining becomes overgrown, then abnormal" },
    "Endometrioid adenocarcinoma": { beginner: "Cancer of the womb lining" },
    "Postmenopausal bleeding": { beginner: "Bleeding after periods have stopped" },
    "Thickened endometrium on ultrasound, cancer on biopsy": { beginner: "Scan shows a thick lining; a sample shows cancer" },
    "Myometrial invasion and spread to cervix, nodes and beyond": { beginner: "The cancer grows into the womb wall and can spread" },
    "Iron deficiency anaemia; pyometra": { beginner: "Low blood count from bleeding; infection trapped in the womb" },
  },
  enquiry: {
    opening: "Two women can have tumours that look the same under the microscope and yet do very differently.",
    questions: [
      {
        question: "Why do some endometrial cancers of the same type and grade behave so differently?",
        status: "emerging",
        answer: {
          beginner: "Cancers that look alike can have different faults in their genes. Some faults make a tumour easier for the immune system to control, and others make it more aggressive.",
          student: "Molecular grouping divides tumours into POLE-mutated (excellent outlook), mismatch repair deficient (linked to Lynch syndrome and responsive to immunotherapy), p53-abnormal (poor outlook) and those with no specific molecular profile. These groups cut across histological type.",
          advanced: "POLE proofreading and mismatch repair defects give a very high mutation burden and many neoantigens, which may explain immune control; p53-abnormal tumours are copy-number driven and resemble serous carcinoma. How far adjuvant treatment should be reduced or intensified by molecular group is still being tested.",
        },
        discriminate: "Do outcomes within one histological grade separate by molecular group when treatment is the same?",
        limits: "Much of the evidence comes from retrospective analysis of tumour samples; trials that allocate treatment by molecular group are not yet mature.",
        claims: ["GYN-EC-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-EC-010", text: "Endometrial response to oestrogen and progesterone, peripheral aromatisation, risk and protective factors, the hyperplasia to carcinoma sequence, oestrogen-driven and non-oestrogen-driven tumour types, patterns of spread, causes of postmenopausal bleeding, the endometrial effect of tamoxifen, and molecular classification. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-EC-001", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway at 55 and over with unexplained postmenopausal bleeding that cannot be attributed to HRT, and consider referral under 55. Consider urgent direct access ultrasound at 55 and over with unexplained vaginal discharge presenting for the first time or with thrombocytosis or haematuria, or with visible haematuria plus low haemoglobin, thrombocytosis or high blood glucose. Unscheduled bleeding on HRT follows British Menopause Society guidance.", source: "nice-ng12", locator: "Recommendations 1.5.12 to 1.5.15", review: "unreviewed" },
    { id: "GYN-EC-020", text: "Transvaginal ultrasound first with a commonly taught endometrial thickness cut-off of 4 mm; outpatient endometrial sampling and hysteroscopy with biopsy; hysteroscopy for women on tamoxifen; MRI and CT staging; total hysterectomy with bilateral salpingo-oophorectomy; adjuvant radiotherapy and chemotherapy by risk; progestogen (levonorgestrel intrauterine system) for hyperplasia without atypia and hysterectomy for atypical hyperplasia; progestogen for women unfit for surgery. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
