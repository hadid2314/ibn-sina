import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abnormal vaginal bleeding: how the normal menstrual cycle controls bleeding, and how pregnancy, structural uterine
 * disease, anovulation and local or bleeding-tendency causes disturb it (heavy, intermenstrual, postcoital and
 * postmenopausal bleeding). Teaching draft, not clinically reviewed. Investigation and management points come from
 * general UK teaching and have not yet been checked against UK guidance.
 */
export const abnormalVaginalBleeding: TopicPage = {
  slug: "abnormal-vaginal-bleeding",
  vignette: {
    text:
      "A 44-year-old woman has had increasingly heavy periods for a year. She passes large clots, has to change protection every hour on the heaviest days and has stopped going to work on those days. She feels tired and breathless on stairs. Her cycle is regular. Abdominal examination finds a firm, irregular mass arising from the pelvis.",
    question: "What is the most likely cause, and what should be done first?",
    reveal:
      "Heavy menstrual bleeding from uterine fibroids (leiomyomas), with symptoms of iron deficiency anaemia. Fibroids enlarge and distort the uterine cavity, increasing the bleeding surface and impairing contraction of the myometrium. First check a pregnancy test and a full blood count, then arrange pelvic ultrasound to confirm the fibroids and their position. Treat anaemia with oral iron and offer treatment for the bleeding according to fibroid size and position and her wishes about fertility.",
  },
  summary: {
    beginner:
      "Vaginal bleeding is abnormal when periods are too heavy, come between periods, follow sex, or happen after the menopause or in pregnancy. Causes include pregnancy problems, growths in the womb, hormone imbalance, problems with the neck of the womb and, less often, cancer. A pregnancy test and a blood count come first; bleeding after the menopause always needs checking for cancer.",
    student:
      "First, is she pregnant? A positive human chorionic gonadotrophin (hCG) test with bleeding means miscarriage or ectopic pregnancy until proven otherwise. Otherwise classify by pattern: heavy menstrual bleeding (HMB), intermenstrual (IMB), postcoital (PCB) or postmenopausal bleeding (PMB). The PALM-COEIN scheme groups causes as structural (polyp, adenomyosis, leiomyoma, malignancy or hyperplasia) and non-structural (coagulopathy, ovulatory dysfunction, endometrial, iatrogenic, not yet classified). Assess haemodynamic state, check full blood count, examine the abdomen and cervix, and arrange transvaginal ultrasound when structural disease is suspected. PMB needs an urgent suspected cancer pathway. HMB without structural cause is often treated first with a levonorgestrel intrauterine system (LNG-IUS).",
    advanced:
      "Ovulatory dysfunction causes bleeding through unopposed oestrogen: the endometrium proliferates without progesterone-driven stabilisation and sheds unpredictably, and long exposure leads to hyperplasia and endometrial carcinoma, which is why obesity, polycystic ovary syndrome and tamoxifen raise risk. Inherited bleeding disorders, especially von Willebrand disease, are an under-recognised cause of HMB from menarche. Measured blood loss correlates poorly with perceived loss, so impact on quality of life defines HMB clinically.",
  },
  normal: {
    beginner: "Each month the lining of the womb thickens and then, if there is no pregnancy, comes away in a controlled bleed that stops by itself.",
    student:
      "Oestrogen drives endometrial proliferation; after ovulation, progesterone from the corpus luteum makes the endometrium secretory and stable. When the corpus luteum regresses, progesterone falls, spiral arterioles constrict, the functional layer breaks down and sheds. Bleeding stops through platelet plugs, vasoconstriction, myometrial contraction and oestrogen-driven repair.",
    advanced: "Prostaglandins and local fibrinolysis regulate menstrual flow; women with HMB have more endometrial fibrinolytic activity, which is the rationale for tranexamic acid.",
  },
  keyPoints: [
    "Always do a pregnancy test: bleeding in early pregnancy means miscarriage or ectopic until proven otherwise.",
    "Classify the pattern: heavy, intermenstrual, postcoital, postmenopausal.",
    "Postmenopausal bleeding needs an urgent suspected cancer referral for endometrial assessment.",
    "Postcoital bleeding needs the cervix examined, whatever the screening history.",
    "Check full blood count for anaemia; treat the anaemia as well as the bleeding.",
  ],
  mechanism: [
    {
      id: "cycle",
      kind: "trigger",
      label: "Progesterone withdrawal sheds an oestrogen-primed endometrium",
      why: {
        beginner: "A normal period happens when hormone levels fall and the lining of the womb comes away in a controlled way.",
        student: "Falling progesterone causes spiral arteriole constriction and shedding of the functional layer; haemostasis and repair limit the duration and volume of flow.",
      },
      claims: ["GYP-AVB-010"],
    },
    {
      id: "preg",
      kind: "process",
      label: "Pregnancy fails or implants outside the uterus",
      from: [{ id: "cycle", verb: "is replaced by bleeding when", type: "causes" }],
      why: {
        beginner: "Bleeding can be the first sign that a pregnancy is being lost or is growing in the wrong place.",
        student: "Miscarriage, ectopic pregnancy and, rarely, gestational trophoblastic disease. Ectopic pregnancy may bleed little vaginally while bleeding heavily inside the abdomen.",
      },
      claims: ["GYP-AVB-010"],
    },
    {
      id: "struct",
      kind: "process",
      label: "Structural lesions enlarge or disrupt the endometrium (polyp, fibroid, adenomyosis, cancer)",
      from: [{ id: "cycle", verb: "is made heavier or irregular when", type: "causes" }],
      why: {
        beginner: "Growths in or on the womb make the lining bigger or more fragile, so it bleeds more or at the wrong time.",
        student: "Submucosal fibroids increase cavity surface and impair myometrial contraction; polyps bleed between periods; adenomyosis gives heavy painful periods and a bulky uterus; endometrial hyperplasia and carcinoma bleed irregularly.",
      },
      claims: ["GYP-AVB-010"],
    },
    {
      id: "anov",
      kind: "process",
      label: "Anovulation leaves oestrogen unopposed by progesterone",
      from: [{ id: "cycle", verb: "is disrupted when", type: "causes" }],
      predict: "Why does long-standing anovulation raise the risk of endometrial cancer?",
      why: {
        beginner: "If no egg is released, the hormone that steadies the lining is missing, so it grows thick and sheds unpredictably.",
        student: "Common around menarche and the perimenopause and in polycystic ovary syndrome, thyroid disease and hyperprolactinaemia. Without progesterone the endometrium proliferates and breaks down irregularly.",
      },
      claims: ["GYP-AVB-010"],
    },
    {
      id: "local",
      kind: "process",
      label: "Cervical lesion, infection, bleeding tendency or medicines",
      from: [{ id: "cycle", verb: "is overridden when", type: "causes" }],
      why: {
        beginner: "Problems on the neck of the womb, infections, blood-thinning medicines, hormone contraception or a bleeding disorder can all cause extra bleeding.",
        student: "Cervical ectropion, polyp, cervicitis (chlamydia) or cancer cause postcoital and intermenstrual bleeding. Anticoagulants, von Willebrand disease and breakthrough bleeding on hormonal contraception are non-structural causes.",
      },
      claims: ["GYP-AVB-010"],
    },
    {
      id: "pattern",
      kind: "symptom",
      label: "Heavy, intermenstrual, postcoital or postmenopausal bleeding",
      from: [
        { id: "struct", verb: "presents as", type: "causes" },
        { id: "local", verb: "presents as", type: "causes" },
      ],
      why: "Heavy regular bleeding suggests fibroids, adenomyosis or a non-structural cause; intermenstrual bleeding suggests polyps, infection or contraception; postcoital bleeding points to the cervix; postmenopausal bleeding is endometrial cancer until shown otherwise.",
      claims: ["GYP-AVB-010"],
    },
    {
      id: "hcg",
      kind: "lab",
      label: "Positive pregnancy test",
      from: [{ id: "preg", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "A simple urine test shows whether pregnancy is involved.",
        student: "A positive urine or serum hCG redirects to the early pregnancy pathway: transvaginal ultrasound and, when location is unclear, serial serum hCG.",
      },
      claims: ["GYP-AVB-020"],
    },
    {
      id: "anaemia",
      kind: "lab",
      label: "Iron deficiency anaemia on full blood count",
      from: [
        { id: "struct", verb: "drains iron, causing", type: "causes" },
        { id: "anov", verb: "can cause", type: "causes" },
      ],
      why: "Chronic heavy loss causes microcytic anaemia with low ferritin: tiredness, breathlessness and pallor.",
      claims: ["GYP-AVB-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Haemorrhagic shock or endometrial cancer",
      from: [
        { id: "preg", verb: "can rupture, causing", type: "risk" },
        { id: "anov", verb: "over years can cause", type: "risk" },
      ],
      why: "Ruptured ectopic pregnancy and heavy miscarriage bleed fast; prolonged unopposed oestrogen causes hyperplasia and endometrial carcinoma.",
      claims: ["GYP-AVB-010"],
    },
  ],
  mindMap: [
    { label: "Pregnancy", items: ["Miscarriage", "Ectopic pregnancy", "Gestational trophoblastic disease"] },
    { label: "Structural (PALM)", items: ["Endometrial or cervical polyp", "Adenomyosis", "Fibroids", "Endometrial hyperplasia or cancer", "Cervical cancer"] },
    { label: "Non-structural (COEIN)", items: ["Von Willebrand disease, anticoagulants", "Anovulation (PCOS, thyroid, perimenopause)", "Endometrial", "Hormonal contraception, intrauterine device", "Not yet classified"] },
    { label: "Local", items: ["Cervical ectropion", "Cervicitis, chlamydia", "Atrophic vaginitis"] },
    { label: "Red flags", items: ["Positive pregnancy test with pain or collapse", "Postmenopausal bleeding", "Postcoital bleeding", "Haemodynamic instability", "Pelvic mass"] },
    { label: "Key tests", items: ["Pregnancy test", "Full blood count", "Speculum examination", "Chlamydia testing", "Transvaginal ultrasound", "Endometrial biopsy or hysteroscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Heavy periods with clots, flooding, and tiredness or breathlessness", node: "anaemia", presents: ["anaemia-presentation", "fatigue"] },
      { text: "Bleeding between periods or after sex", node: "local" },
      { text: "Any bleeding after the menopause", node: "danger" },
      { text: "Missed period with bleeding and lower abdominal pain or shoulder tip pain", node: "preg", presents: ["abdominal-pain", "pelvic-pain"] },
      { text: "Painful heavy periods", node: "struct", presents: ["dysmenorrhea"] },
      { text: "Easy bruising, nosebleeds or heavy bleeding since the first period", node: "local", presents: ["bruising"] },
    ],
    signs: [
      { text: "Pallor, tachycardia; hypotension if bleeding is acute", node: "danger", presents: ["shock-presentation"] },
      { text: "Enlarged irregular uterus (fibroids) or bulky tender uterus (adenomyosis)", node: "struct", presents: ["pelvic-mass"] },
      { text: "Cervical ectropion, polyp or a friable irregular cervix on speculum", node: "local" },
      { text: "Signs of polycystic ovary syndrome or thyroid disease", node: "anov" },
    ],
    labs: [
      { text: "Positive urine or serum hCG", node: "hcg", claims: ["GYP-AVB-020"] },
      { text: "Microcytic anaemia, low ferritin", node: "anaemia", claims: ["GYP-AVB-020"] },
      { text: "Thickened endometrium or a fibroid on transvaginal ultrasound", node: "struct", claims: ["GYP-AVB-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Pregnancy test in anyone who could be pregnant, with observations",
        shows: {
          beginner: "Checks first whether a pregnancy is involved and whether she is bleeding dangerously.",
          student: "Positive hCG with pain, bleeding or instability means the early pregnancy or emergency pathway. Tachycardia and hypotension need resuscitation first.",
        },
        node: "hcg",
        claims: ["GYP-AVB-020"],
      },
      { test: "Full blood count; ferritin; coagulation and von Willebrand screen if heavy bleeding since menarche; thyroid tests if clinically suggested", shows: "Anaemia and iron stores; a bleeding disorder; an endocrine cause.", node: "anaemia", claims: ["GYP-AVB-001", "GYP-AVB-020"] },
      { test: "Abdominal, speculum and bimanual examination; chlamydia testing; check cervical screening status", shows: "Uterine size, cervical lesions, infection.", node: "local", claims: ["GYP-AVB-020"] },
    ],
    confirmatory: [
      { test: "Transvaginal pelvic ultrasound", shows: "Fibroids, polyps, adenomyosis, endometrial thickness; pregnancy location if hCG positive.", node: "struct", claims: ["GYP-AVB-001", "GYP-AVB-020"] },
    ],
    definitive: [
      { test: "Hysteroscopy with endometrial biopsy", shows: "Polyps and submucosal fibroids directly; histology for hyperplasia or cancer, especially with postmenopausal bleeding or risk factors.", node: "danger", claims: ["GYP-AVB-001", "GYP-AVB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unstable or heavy acute bleeding: ABCDE, large-bore IV access, crossmatch, fluids and blood, and urgent gynaecology review; suspected ruptured ectopic goes to theatre", claims: ["GYP-AVB-020"] },
      { action: "Postmenopausal bleeding, or a suspicious cervix: urgent suspected cancer referral", claims: ["GYP-AVB-020"] },
    ],
    firstLine: [
      { action: "Heavy menstrual bleeding without significant structural disease: LNG-IUS first; alternatives are tranexamic acid, an NSAID such as mefenamic acid, the combined hormonal contraceptive or a progestogen", claims: ["GYP-AVB-001", "GYP-AVB-020"] },
      { action: "Iron deficiency: oral iron and recheck haemoglobin", claims: ["GYP-AVB-020"] },
      { action: "Treat the specific cause: antibiotics for chlamydia, review contraception or anticoagulants", claims: ["GYP-AVB-020"] },
    ],
    definitive: [
      { action: "Fibroids: medical treatment for small fibroids; myomectomy, uterine artery embolisation or hysterectomy by size, symptoms and fertility wishes", claims: ["GYP-AVB-001", "GYP-AVB-020"] },
      { action: "Polyps: hysteroscopic removal. Endometrial ablation or hysterectomy when medical treatment fails and fertility is not wanted", claims: ["GYP-AVB-020"] },
    ],
    escalation: [
      { action: "Endometrial hyperplasia with atypia or cancer: gynaecological oncology. Suspected bleeding disorder: haematology. Persistent intermenstrual bleeding or treatment failure: gynaecology for hysteroscopy", claims: ["GYP-AVB-020"] },
    ],
  },
  reasoning: [
    { answer: "Progesterone withdrawal sheds an oestrogen-primed endometrium; vasoconstriction, platelets, myometrial contraction and repair stop the bleed." },
    { answer: "Pregnancy complications, structural lesions, anovulation, cervical lesions, bleeding disorders and medicines each disturb that control." },
    { answer: "Anaemia, disruption to work and life, haemorrhagic shock in pregnancy, and hyperplasia or cancer with long unopposed oestrogen." },
    { answer: "Pattern (heavy, intermenstrual, postcoital, postmenopausal), timing in relation to the cycle, pregnancy, pain, and symptoms of anaemia." },
    { answer: "Most likely: anovulation, fibroids, polyps, contraception-related bleeding, ectropion. Most dangerous: ectopic pregnancy, endometrial or cervical cancer, coagulopathy with major loss." },
    { answer: "Positive pregnancy test with pain or collapse, haemodynamic instability, postmenopausal bleeding, postcoital bleeding with an abnormal cervix, pelvic mass." },
    { answer: "Exclude pregnancy and shock, then classify the pattern; refer possible cancer urgently; treat heavy bleeding medically first unless structural disease or wishes direct otherwise." },
    { answer: "Pregnancy changes the pathway entirely; age and risk factors lower the threshold for endometrial biopsy; fertility wishes shape fibroid treatment; anticoagulation changes options." },
  ],
  twist: {
    change: "The same patient is 61, has not had a period for 9 years, and has had two episodes of light bleeding. She has type 2 diabetes and a high body mass index.",
    consequence: "This is postmenopausal bleeding with risk factors for endometrial cancer. She needs an urgent suspected cancer referral for transvaginal ultrasound and, if the endometrium is thickened, biopsy or hysteroscopy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why anovulatory cycles cause irregular, sometimes heavy bleeding.",
      prompt: "What does progesterone normally do to the endometrium?",
      keyPoints: ["No ovulation means no corpus luteum", "No progesterone", "Oestrogen keeps the endometrium proliferating", "Unstable endometrium breaks down unpredictably", "Long exposure risks hyperplasia"],
      model: "Without ovulation there is no corpus luteum and no progesterone. Oestrogen continues to stimulate endometrial growth without secretory stabilisation, so the thickened lining outgrows its blood supply and sheds irregularly and sometimes heavily, rather than in a coordinated withdrawal bleed.",
      rule: "No egg, no progesterone, no orderly period.",
    },
    q2: {
      kind: "recognition",
      stem: "A 26-year-old woman has 7 weeks of amenorrhoea, light vaginal bleeding and left iliac fossa pain. She feels faint, with shoulder tip pain. Pulse 118 per minute, blood pressure 88/54 mmHg.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Missed period", "Pain and light bleeding", "Shoulder tip pain from blood under the diaphragm", "Shock", "Ruptured ectopic pregnancy"],
      model: "Ruptured ectopic pregnancy with haemoperitoneum. Resuscitate, confirm pregnancy with a urine test, call senior gynaecology and anaesthetics, and take her to theatre without waiting for imaging if unstable.",
      answerLabel: "Ruptured ectopic pregnancy",
      rule: "Woman of reproductive age with pain and shock: ectopic until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 64-year-old woman has a single episode of vaginal bleeding 12 years after her last period. She has obesity and takes no hormone treatment.",
      lead: "Which cause must be excluded first?",
      options: [
        { text: "Endometrial carcinoma", why: "Correct. Postmenopausal bleeding with obesity (peripheral oestrogen) is endometrial cancer until proven otherwise." },
        { text: "Atrophic vaginitis", why: "Common, but a diagnosis made only after cancer is excluded.", errorType: "sequencing" },
        { text: "Uterine fibroids", why: "Fibroids shrink after the menopause and rarely cause new bleeding.", errorType: "mechanism" },
        { text: "Anovulatory bleeding", why: "There is no ovarian cycle after the menopause.", errorType: "mechanism" },
        { text: "Cervical ectropion", why: "Driven by oestrogen and uncommon after the menopause.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Any postmenopausal bleeding needs urgent assessment of the endometrium; obesity raises the risk through peripheral aromatisation of androgens to oestrogen.",
      rule: "Bleeding after the menopause: endometrium first.",
    },
    q4: {
      kind: "investigation",
      stem: "A 23-year-old woman presents with 10 days of irregular vaginal bleeding and lower abdominal cramping. Her periods are usually regular. She is haemodynamically stable.",
      lead: "What is the first investigation?",
      options: [
        { text: "Urine pregnancy test", why: "Correct. Pregnancy-related bleeding must be identified first; it changes every next step." },
        { text: "Transvaginal ultrasound", why: "Useful, but the pregnancy test decides which pathway the scan belongs to.", errorType: "sequencing" },
        { text: "Coagulation screen", why: "Relevant to lifelong heavy bleeding, not first here.", errorType: "sequencing" },
        { text: "Thyroid function tests", why: "A cause of irregular cycles, but not first.", errorType: "sequencing" },
        { text: "Endometrial biopsy", why: "Not indicated in a young woman without risk factors.", errorType: "application" },
      ],
      correct: 0,
      explanation: "In anyone who could be pregnant, the pregnancy test comes before everything else in abnormal bleeding.",
      rule: "Bleeding in a woman of reproductive age: pregnancy test first.",
    },
    q5: {
      kind: "management",
      stem: "A 38-year-old woman has heavy regular periods affecting her work. Examination and ultrasound are normal. She does not want to become pregnant in the next few years and has no contraindications.",
      lead: "What is the most appropriate first-line treatment?",
      options: [
        { text: "Levonorgestrel intrauterine system", why: "Correct. First-line for heavy menstrual bleeding without significant structural pathology, and also contraceptive." },
        { text: "Hysterectomy", why: "Major surgery is not first line for HMB with a normal uterus.", errorType: "sequencing" },
        { text: "Endometrial ablation", why: "Considered after medical treatment, and only when fertility is not wanted.", errorType: "sequencing" },
        { text: "Oral iron alone", why: "Treats anaemia but not the bleeding.", errorType: "application" },
        { text: "Gonadotrophin-releasing hormone analogue", why: "Used short term before fibroid surgery, not first line.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The LNG-IUS thins the endometrium locally and reduces loss substantially, while providing contraception.",
      rule: "Heavy periods, normal uterus: LNG-IUS first.",
    },
  },
  levels: {
    "Progesterone withdrawal sheds an oestrogen-primed endometrium": { beginner: "A normal period" },
    "Pregnancy fails or implants outside the uterus": { beginner: "A pregnancy is going wrong" },
    "Structural lesions enlarge or disrupt the endometrium (polyp, fibroid, adenomyosis, cancer)": { beginner: "Growths in the womb bleed" },
    "Anovulation leaves oestrogen unopposed by progesterone": { beginner: "No egg, no steadying hormone" },
    "Cervical lesion, infection, bleeding tendency or medicines": { beginner: "Cervix, infection, clotting or medicines" },
    "Heavy, intermenstrual, postcoital or postmenopausal bleeding": { beginner: "The bleeding pattern" },
    "Positive pregnancy test": { beginner: "The pregnancy test is positive" },
    "Iron deficiency anaemia on full blood count": { beginner: "Blood count is low" },
    "Haemorrhagic shock or endometrial cancer": { beginner: "Dangerous bleeding or cancer" },
  },
  enquiry: {
    opening: "Two women can lose the same volume of blood each month: one calls it normal, the other cannot leave the house.",
    questions: [
      {
        question: "Why do some women have heavy menstrual bleeding with a structurally normal uterus?",
        status: "emerging",
        answer: {
          beginner: "Even when the womb looks normal, the chemical signals that stop bleeding may not work as well in some women.",
          student: "Proposed mechanisms include increased local fibrinolysis, altered prostaglandin balance favouring vasodilatation, impaired endometrial repair and undiagnosed bleeding disorders such as von Willebrand disease.",
          advanced: "Local endometrial factors (inflammatory mediators, angiogenic signals, hypoxia-driven repair) differ between women with and without HMB in tissue studies, but it is unclear which differences are causes and which are consequences of heavier bleeding.",
        },
        discriminate: "Do endometrial markers of repair predict response to tranexamic acid versus hormonal treatment?",
        limits: "Studies are small, tissue is sampled at varying cycle days, and blood loss is hard to measure objectively.",
        claims: ["GYP-AVB-010"],
      },
    ],
  },
  sources: [S.ng88, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-AVB-010", text: "Hormonal control of the endometrium and menstrual haemostasis; PALM-COEIN classification; mechanisms of bleeding from pregnancy complications, fibroids, polyps, adenomyosis, anovulation and unopposed oestrogen, cervical lesions, bleeding disorders and medicines; patterns of HMB, IMB, PCB and PMB; iron deficiency; endometrial hyperplasia and cancer risk; mechanisms of HMB with a normal uterus. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-AVB-001", text: "NICE NG88: full blood count for all women with heavy menstrual bleeding; examination before investigations or LNG-IUS fitting; pelvic ultrasound if the uterus is palpable, a pelvic mass is suggested or examination is difficult; outpatient hysteroscopy if submucosal fibroids, polyps or endometrial pathology are suspected, with biopsy only at hysteroscopy for those at high risk; ultrasound before embolisation or myomectomy, with MRI if more detail is needed. No pathology or fibroids under 3 cm without cavity distortion: consider an LNG-IUS first, otherwise tranexamic acid, NSAIDs, combined hormonal contraception or cyclical oral progestogens; hysteroscopic removal of submucosal fibroids. Fibroids 3 cm or more: consider specialist referral, with tranexamic acid and/or NSAIDs meanwhile; options include GnRH antagonists (technology appraisals), second-generation ablation, myomectomy, uterine artery embolisation or hysterectomy; ulipristal acetate only intermittently when surgery and embolisation are unsuitable, because of serious liver injury. Consider GnRH analogue pretreatment before hysterectomy or myomectomy for an enlarged or distorted uterus; embolisation or myomectomy may preserve fertility.", source: "nice-ng88", locator: "Recommendations 1.2.5, 1.2.6, 1.3.4, 1.3.10 to 1.3.12, 1.4.5, 1.5.2, 1.5.3, 1.5.7 to 1.5.11, 1.5.13 to 1.5.17, 1.5.19", review: "unreviewed" },
    { id: "GYP-AVB-020", text: "Pregnancy test first; resuscitation and urgent surgery for unstable bleeding or ruptured ectopic; full blood count, ferritin, coagulation and thyroid tests when indicated; speculum examination, chlamydia testing and screening status; transvaginal ultrasound; hysteroscopy and endometrial biopsy; urgent suspected cancer referral for PMB or a suspicious cervix; LNG-IUS first for HMB without significant structural disease, with tranexamic acid, NSAIDs, combined hormonal contraception or progestogens as alternatives; oral iron; fibroid and polyp treatments; ablation or hysterectomy; referral to oncology or haematology. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
