import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Dysmenorrhoea (painful periods): how prostaglandins released at menstruation cause cramping pain, and how primary
 * dysmenorrhoea is told apart from secondary causes (endometriosis, adenomyosis, pelvic infection, fibroids).
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and
 * have not yet been checked against UK guidance.
 */
export const dysmenorrhea: TopicPage = {
  slug: "dysmenorrhea",
  vignette: {
    text:
      "A 16-year-old girl has cramping lower abdominal pain with every period. It began about a year after her first period, starts a few hours before bleeding and lasts 2 days, spreading to her back and thighs, with nausea. She misses school on the first day. Her cycle is regular, she is not sexually active and she has no pain at other times. Abdominal examination is normal.",
    question: "What is the most likely cause, and what is the first treatment?",
    reveal:
      "Primary dysmenorrhoea: no pelvic disease, just excess prostaglandin released from the shedding endometrium, which drives strong, painful uterine contractions and reduces blood flow to the muscle. The timing (soon after menarche, once ovulatory cycles begin, pain only at bleeding) fits. The first treatment is a non-steroidal anti-inflammatory drug (NSAID) started at or just before the onset of pain, which blocks prostaglandin synthesis. If this is not enough, a hormonal method such as the combined pill is added. Pain that becomes progressive, occurs outside periods or comes with deep pain during sex suggests a secondary cause.",
  },
  summary: {
    beginner:
      "Period pain is very common. In most young people it comes from chemicals called prostaglandins that make the womb squeeze hard. This is primary dysmenorrhoea and responds to anti-inflammatory painkillers. Pain that gets worse over the years, starts later in life, or comes with pain during sex, bleeding between periods or difficulty getting pregnant can mean an underlying condition such as endometriosis.",
    student:
      "Primary dysmenorrhoea: cramping lower abdominal pain at menstruation without pelvic pathology, usually starting within a few years of menarche once cycles are ovulatory. Mechanism: progesterone withdrawal releases endometrial prostaglandin F2-alpha (PGF2a), causing high-pressure myometrial contractions and ischaemia. Secondary dysmenorrhoea is due to pathology: endometriosis (cyclical pain, deep dyspareunia, dyschezia, subfertility), adenomyosis (heavy painful periods, bulky tender uterus, often in older parous women), pelvic inflammatory disease (PID), fibroids, or an intrauterine device. Treat primary dysmenorrhoea with an NSAID and/or paracetamol, or hormonal contraception if she does not want to conceive. Suspect secondary disease when there are red flags, examination abnormalities or treatment fails.",
    advanced:
      "Endometriosis pain correlates poorly with the visible extent of disease: deep infiltrating lesions with nerve involvement and central sensitisation can produce severe pain with small lesions, while extensive superficial disease may be painless. Diagnosis is often delayed because period pain is normalised. A normal transvaginal ultrasound does not exclude endometriosis, so many women are treated empirically with hormones without surgical confirmation.",
  },
  normal: {
    beginner: "At the end of each cycle, the womb lining breaks down and releases chemicals that make the womb muscle squeeze to push it out.",
    student:
      "Progesterone withdrawal at the end of the luteal phase increases endometrial prostaglandin synthesis via cyclo-oxygenase. Prostaglandins constrict spiral arterioles and stimulate myometrial contraction, helping to shed the functional layer. Normal contractions cause mild discomfort.",
    advanced: "Ovulatory cycles produce a secretory endometrium with greater prostaglandin capacity than anovulatory cycles, which is why primary dysmenorrhoea typically begins once ovulation is established and is suppressed by methods that inhibit ovulation.",
  },
  keyPoints: [
    "Primary dysmenorrhoea: pain with bleeding, starting near menarche, normal examination.",
    "Mechanism: excess prostaglandin causes strong contractions and uterine ischaemia.",
    "First line: an NSAID and/or paracetamol, or hormonal contraception if she does not wish to conceive.",
    "Red flags for secondary causes: progressive pain, deep dyspareunia, intermenstrual or postcoital bleeding, subfertility, pelvic mass, fever or discharge.",
    "A normal ultrasound does not exclude endometriosis.",
  ],
  mechanism: [
    {
      id: "pg",
      kind: "trigger",
      label: "Progesterone withdrawal releases endometrial prostaglandins",
      why: {
        beginner: "As a period starts, the womb lining releases chemicals that make the muscle squeeze.",
        student: "Falling progesterone increases cyclo-oxygenase activity and prostaglandin (PGF2a and PGE2) release from the shedding secretory endometrium.",
      },
      claims: ["GYP-DYS-010"],
    },
    {
      id: "primary",
      kind: "process",
      label: "Excess prostaglandin drives high-pressure contractions and uterine ischaemia",
      from: [{ id: "pg", verb: "in excess causes", type: "causes" }],
      predict: "Why do NSAIDs work better if started before the pain is established?",
      why: {
        beginner: "Too much of the chemical makes the womb squeeze so hard that its own blood supply is squeezed off, causing cramps.",
        student: "Raised PGF2a increases resting tone and contraction amplitude, reducing myometrial blood flow; ischaemic metabolites stimulate pain fibres. Prostaglandins entering the circulation cause nausea, diarrhoea and headache.",
      },
      claims: ["GYP-DYS-010"],
    },
    {
      id: "endo",
      kind: "process",
      label: "Endometrial tissue outside the uterus bleeds and inflames each cycle (endometriosis)",
      from: [{ id: "pg", verb: "is amplified when", type: "causes" }],
      why: {
        beginner: "Tissue like the womb lining grows outside the womb and reacts to each cycle, causing inflammation and scarring.",
        student: "Ectopic endometrial glands and stroma (ovaries, pouch of Douglas, uterosacral ligaments) respond to hormones, bleed and cause inflammation, adhesions and nerve sensitisation. Retrograde menstruation is one proposed origin.",
      },
      claims: ["GYP-DYS-010"],
    },
    {
      id: "adeno",
      kind: "process",
      label: "Endometrial glands within the myometrium (adenomyosis)",
      from: [{ id: "pg", verb: "is amplified when", type: "causes" }],
      why: {
        beginner: "Lining tissue grows into the wall of the womb, making it bulky and painful.",
        student: "Ectopic endometrium in the myometrium bleeds and causes smooth muscle hypertrophy; the uterus becomes diffusely enlarged and tender, with heavy painful periods, typically in parous women in their 40s.",
      },
      claims: ["GYP-DYS-010"],
    },
    {
      id: "other",
      kind: "process",
      label: "Pelvic infection, fibroids or an intrauterine device",
      from: [{ id: "pg", verb: "is worsened when", type: "causes" }],
      why: {
        beginner: "Infection, growths in the womb or a copper coil can also make periods painful.",
        student: "Pelvic inflammatory disease causes pelvic pain with fever, discharge and cervical motion tenderness. Submucosal fibroids and the copper IUD increase prostaglandin release and bleeding.",
      },
      claims: ["GYP-DYS-010"],
    },
    {
      id: "cramp",
      kind: "symptom",
      label: "Cramping suprapubic pain starting with bleeding, lasting 1 to 3 days",
      from: [{ id: "primary", verb: "is felt as", type: "causes" }],
      why: "Colicky lower abdominal pain radiating to the back and thighs, beginning just before or with the flow and easing over 2 to 3 days. Pain outside menstruation, deep dyspareunia or pain on opening the bowels suggests a secondary cause.",
      claims: ["GYP-DYS-010"],
    },
    {
      id: "exam",
      kind: "sign",
      label: "Fixed retroverted uterus, uterosacral nodules, or a bulky tender uterus",
      from: [
        { id: "endo", verb: "is suggested by", type: "reveals" },
        { id: "adeno", verb: "is suggested by", type: "reveals" },
      ],
      why: "Endometriosis: tenderness and nodularity in the posterior fornix, a fixed retroverted uterus, an adnexal mass (endometrioma). Adenomyosis: uniformly enlarged boggy tender uterus. Primary dysmenorrhoea: normal examination.",
      claims: ["GYP-DYS-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Ultrasound shows endometrioma, adenomyosis or fibroids; STI tests positive in PID",
      from: [
        { id: "endo", verb: "may be seen as", type: "reveals" },
        { id: "other", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A scan can show cysts or growths, but a normal scan does not rule out endometriosis.",
        student: "Transvaginal ultrasound detects endometriomas, adenomyosis and fibroids but often misses superficial peritoneal endometriosis. Chlamydia and gonorrhoea testing supports PID. Laparoscopy is the definitive test for endometriosis.",
      },
      claims: ["GYP-DYS-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Adhesions, subfertility and chronic pelvic pain",
      from: [
        { id: "endo", verb: "over time causes", type: "risk" },
        { id: "other", verb: "after PID can cause", type: "risk" },
      ],
      why: "Endometriosis and PID cause tubal and ovarian adhesions and subfertility; PID also raises ectopic pregnancy risk. Repeated pain can lead to central sensitisation and chronic pelvic pain.",
      claims: ["GYP-DYS-010"],
    },
  ],
  mindMap: [
    { label: "Primary", items: ["Prostaglandin excess, no pathology"] },
    { label: "Secondary: uterine", items: ["Adenomyosis", "Fibroids", "Copper intrauterine device", "Cervical stenosis"] },
    { label: "Secondary: pelvic", items: ["Endometriosis", "Pelvic inflammatory disease", "Adhesions", "Ovarian cyst"] },
    { label: "Red flags", items: ["Progressive pain", "Pain outside periods", "Deep dyspareunia", "Intermenstrual or postcoital bleeding", "Fever and discharge", "Pelvic mass", "Subfertility"] },
    { label: "Key tests", items: ["Pregnancy test", "STI swabs", "Transvaginal ultrasound", "Diagnostic laparoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cramping pain with bleeding, starting near menarche", node: "cramp", claims: ["GYP-DYS-001"] },
      { text: "Nausea, diarrhoea, headache during periods", node: "primary", presents: ["nausea", "diarrhoea"] },
      { text: "Progressive pain, pain before periods, deep pain during sex, pain on opening bowels", node: "endo", presents: ["painful-sexual-intercourse", "pelvic-pain"] },
      { text: "Heavy painful periods in a woman in her 40s", node: "adeno", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Fever, vaginal discharge, new partner", node: "other", presents: ["vaginal-discharge", "fever"] },
      { text: "Difficulty getting pregnant", node: "harm", presents: ["infertility-subfertility-presentation"] },
    ],
    signs: [
      { text: "Normal abdominal and pelvic examination (primary)", node: "cramp" },
      { text: "Posterior fornix tenderness and nodules, fixed retroverted uterus, adnexal mass", node: "exam", presents: ["pelvic-mass"] },
      { text: "Bulky, tender, uniformly enlarged uterus", node: "exam" },
      { text: "Cervical motion tenderness and adnexal tenderness with fever", node: "other" },
    ],
    labs: [
      { text: "Positive chlamydia or gonorrhoea test", node: "imaging", claims: ["GYP-DYS-020"] },
      { text: "Endometrioma, adenomyosis or fibroids on transvaginal ultrasound", node: "imaging", claims: ["GYP-DYS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of pain pattern and red flags; abdominal examination; pregnancy test if sexually active",
        shows: {
          beginner: "Tells typical period pain apart from pain that suggests another problem.",
          student: "A typical history in an adolescent with normal abdominal examination needs no further tests before a trial of NSAIDs. Pelvic examination when sexually active or red flags are present.",
        },
        node: "cramp",
        claims: ["GYP-DYS-001"],
      },
      { test: "Swabs for chlamydia and gonorrhoea if at risk of STI", shows: "Supports pelvic inflammatory disease.", node: "other", claims: ["GYP-DYS-020"] },
    ],
    confirmatory: [
      { test: "Transvaginal (or transabdominal) pelvic ultrasound for suspected secondary dysmenorrhoea", shows: "Endometrioma, deep endometriosis nodules, adenomyosis, fibroids; may be normal in endometriosis.", node: "imaging", claims: ["GYP-DYS-020"] },
    ],
    definitive: [
      { test: "Diagnostic laparoscopy, with biopsy and treatment of lesions", shows: "Confirms and stages endometriosis and adhesions.", node: "endo", claims: ["GYP-DYS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Severe pain with fever, peritonism or a positive pregnancy test: assess same day for PID, ovarian torsion or ectopic pregnancy", claims: ["GYP-DYS-001"] },
    ],
    firstLine: [
      { action: "Primary dysmenorrhoea: NSAID (for example ibuprofen, naproxen or mefenamic acid) started at or just before onset and taken regularly through the first days; paracetamol if NSAIDs are unsuitable; local heat", claims: ["GYP-DYS-001", "GYP-DYS-020"] },
      { action: "Hormonal contraception (combined pill, LNG-IUS or other progestogen methods): an alternative first line if she does not want to conceive; heat and TENS may also help; refer to gynaecology if severe and not responding within 3 to 6 months", claims: ["GYP-DYS-001"] },
    ],
    definitive: [
      { action: "Suspected endometriosis: analgesia and hormonal treatment; refer to gynaecology if symptoms persist, fertility is a priority, or deep disease or endometrioma is suspected; laparoscopic excision or ablation", claims: ["GYP-DYS-020"] },
      { action: "Adenomyosis: LNG-IUS, NSAIDs and tranexamic acid; hysterectomy if family is complete and treatment fails. PID: antibiotics and partner notification", claims: ["GYP-DYS-020"] },
    ],
    escalation: [
      { action: "Refer when initial treatment fails, examination is abnormal, red flags are present, or there is subfertility; specialist endometriosis centre for deep disease", claims: ["GYP-DYS-001", "GYP-DYS-020"] },
    ],
  },
  reasoning: [
    { answer: "Progesterone withdrawal releases endometrial prostaglandins that make the myometrium contract to shed the lining." },
    { answer: "Excess prostaglandin (primary), or ectopic endometrium, adenomyosis, infection or fibroids (secondary) amplify contraction, inflammation and nerve sensitisation." },
    { answer: "Missed school or work; for secondary causes, adhesions, subfertility, chronic pelvic pain and ectopic pregnancy risk." },
    { answer: "Timing relative to bleeding, age at onset, progression, dyspareunia, dyschezia, heavy or irregular bleeding, discharge and fertility." },
    { answer: "Most likely: primary dysmenorrhoea. Common secondary: endometriosis, adenomyosis, fibroids. Must not miss: PID, ectopic pregnancy or ovarian torsion presenting as period pain." },
    { answer: "Progressive or non-cyclical pain, deep dyspareunia, intermenstrual or postcoital bleeding, fever and discharge, a pelvic mass, subfertility, positive pregnancy test." },
    { answer: "Block prostaglandin synthesis, then suppress ovulation or the endometrium; investigate and refer when the pattern or response suggests a secondary cause." },
    { answer: "Red flags or examination findings change the path to imaging and referral; a wish for pregnancy changes hormonal treatment; PID requires antibiotics and partner management." },
  ],
  twist: {
    change: "The girl is now 27. Her period pain has worsened every year despite the combined pill, she has deep pain during sex and has not conceived after 14 months of trying. The posterior fornix is tender and nodular.",
    consequence: "This is likely endometriosis. Arrange transvaginal ultrasound and refer to gynaecology for diagnostic laparoscopy, treatment of lesions and fertility assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how primary dysmenorrhoea causes pain and why NSAIDs relieve it.",
      prompt: "What does prostaglandin F2-alpha do to the myometrium and its blood supply?",
      keyPoints: ["Progesterone withdrawal", "Endometrial prostaglandin release", "High-pressure myometrial contractions", "Reduced uterine blood flow and ischaemia", "NSAIDs block cyclo-oxygenase"],
      model: "At the end of an ovulatory cycle, falling progesterone increases prostaglandin synthesis in the endometrium. Excess PGF2a raises uterine tone and contraction pressure, compressing vessels and making the myometrium ischaemic, which is painful. NSAIDs inhibit cyclo-oxygenase, reducing prostaglandin production.",
      rule: "Too much prostaglandin, too much squeeze.",
    },
    q2: {
      kind: "recognition",
      stem: "A 22-year-old woman with a new partner has lower abdominal pain worse than her usual period pain, deep pain during sex, a temperature of 38.3 C and purulent vaginal discharge. Pregnancy test is negative. There is cervical motion tenderness.",
      prompt: "What is the most important diagnosis to treat now?",
      keyPoints: ["New partner", "Fever", "Purulent discharge", "Cervical motion tenderness", "Pelvic inflammatory disease"],
      model: "Pelvic inflammatory disease. Take swabs, start empirical antibiotics without waiting for results, arrange partner notification, and admit if she is systemically unwell or a tubo-ovarian abscess is suspected. Untreated PID causes infertility and ectopic pregnancy.",
      answerLabel: "Pelvic inflammatory disease",
      rule: "Pelvic pain, fever, discharge, motion tenderness: treat PID.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 44-year-old woman with three children has increasingly heavy, painful periods. The uterus is uniformly enlarged, soft and tender. Pregnancy test is negative.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Adenomyosis", why: "Correct. Heavy painful periods with a uniformly bulky tender uterus in a parous woman in her 40s." },
        { text: "Endometriosis", why: "Usually a fixed retroverted uterus with adnexal or posterior fornix tenderness, not a diffusely bulky uterus.", errorType: "discrimination" },
        { text: "Primary dysmenorrhoea", why: "Starts near menarche with a normal examination.", errorType: "discrimination" },
        { text: "Uterine fibroids", why: "Usually an irregular firm uterus and are less often tender.", errorType: "discrimination" },
        { text: "Pelvic inflammatory disease", why: "No fever, discharge or infection risk.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Endometrial glands within the myometrium produce a diffusely enlarged, boggy, tender uterus with heavy painful periods.",
      rule: "Bulky boggy tender uterus in the 40s: adenomyosis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 26-year-old woman has worsening cyclical pelvic pain, deep dyspareunia and pain on opening her bowels during periods. Pregnancy test is negative.",
      lead: "What is the most appropriate first imaging investigation?",
      options: [
        { text: "Transvaginal ultrasound", why: "Correct. First-line imaging; detects endometrioma and some deep disease, though a normal scan does not exclude endometriosis." },
        { text: "CT abdomen and pelvis", why: "Radiation and poor soft-tissue detail for endometriosis.", errorType: "application" },
        { text: "Serum CA-125", why: "Not a diagnostic test for endometriosis; it lacks specificity.", errorType: "knowledge" },
        { text: "Hysteroscopy", why: "Looks inside the uterine cavity, not at pelvic endometriosis.", errorType: "knowledge" },
        { text: "Plain abdominal radiograph", why: "No role.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Ultrasound comes first; laparoscopy confirms the diagnosis when needed.",
      rule: "Suspected endometriosis: scan first, scope to confirm.",
    },
    q5: {
      kind: "management",
      stem: "A 15-year-old girl has cramping period pain on the first 2 days of each cycle, starting a year after menarche. Examination is normal. She has asthma that is not worsened by NSAIDs.",
      lead: "What is the most appropriate first treatment?",
      options: [
        { text: "An NSAID such as mefenamic acid or ibuprofen, started at the onset of pain", why: "Correct. First line for primary dysmenorrhoea; blocks prostaglandin synthesis." },
        { text: "Diagnostic laparoscopy", why: "Not indicated for a typical primary history with normal examination.", errorType: "sequencing" },
        { text: "Codeine", why: "Opioids are not first line and cause constipation and dependence.", errorType: "application" },
        { text: "Gonadotrophin-releasing hormone analogue", why: "Specialist treatment for endometriosis, not primary dysmenorrhoea.", errorType: "sequencing" },
        { text: "Pelvic ultrasound before any treatment", why: "Not needed when the history is typical and examination normal.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A typical history allows a direct trial of NSAIDs; hormonal contraception is an alternative first line if she does not want to conceive.",
      rule: "Primary period pain: NSAID first.",
    },
  },
  levels: {
    "Progesterone withdrawal releases endometrial prostaglandins": { beginner: "The lining releases squeezing chemicals" },
    "Excess prostaglandin drives high-pressure contractions and uterine ischaemia": { beginner: "The womb squeezes too hard" },
    "Endometrial tissue outside the uterus bleeds and inflames each cycle (endometriosis)": { beginner: "Lining tissue grows outside the womb" },
    "Endometrial glands within the myometrium (adenomyosis)": { beginner: "Lining tissue grows into the womb wall" },
    "Pelvic infection, fibroids or an intrauterine device": { beginner: "Infection, growths or a coil" },
    "Cramping suprapubic pain starting with bleeding, lasting 1 to 3 days": { beginner: "Cramps with the period" },
    "Fixed retroverted uterus, uterosacral nodules, or a bulky tender uterus": { beginner: "Examination finds a problem" },
    "Ultrasound shows endometrioma, adenomyosis or fibroids; STI tests positive in PID": { beginner: "Scan or swab finds the cause" },
    "Adhesions, subfertility and chronic pelvic pain": { beginner: "Scarring and difficulty getting pregnant" },
  },
  enquiry: {
    opening: "Some women with extensive endometriosis have little pain, while others with tiny lesions are disabled by it.",
    questions: [
      {
        question: "Why does the severity of endometriosis pain match the amount of visible disease so poorly?",
        status: "debated",
        answer: {
          beginner: "Pain depends not only on how much tissue there is but on where it is and how sensitive the nerves have become.",
          student: "Deep lesions near nerves, nerve fibre growth into lesions, local inflammatory mediators and central sensitisation all contribute, so surgical staging predicts pain poorly.",
          advanced: "Evidence supports peripheral neurogenesis in lesions and altered central pain processing in some women, but which mechanism dominates in an individual, and whether early treatment prevents sensitisation, remain open questions.",
        },
        discriminate: "Do measures of central sensitisation predict pain after complete surgical excision better than lesion stage?",
        limits: "Studies use different staging systems and pain scales, and surgical cohorts are selected.",
        claims: ["GYP-DYS-010"],
      },
    ],
  },
  sources: [S.cksDysmenorrhoea, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-DYS-010", text: "Prostaglandin release at menstruation and its effects on myometrial contraction and blood flow; primary dysmenorrhoea and ovulatory cycles; mechanisms and features of endometriosis, adenomyosis, pelvic inflammatory disease, fibroids and the copper IUD; examination findings; adhesions, subfertility and chronic pelvic pain; pain and lesion extent in endometriosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-DYS-001", text: "Primary dysmenorrhoea has no pelvic pathology and is attributed to uterine prostaglandins; it usually starts 6 to 12 months after menarche, begins shortly before bleeding and lasts up to 72 hours, with a normal pelvic examination. Secondary dysmenorrhoea (endometriosis, fibroids, PID, IUD) often starts after years of painless periods, may persist beyond menstruation and comes with dyspareunia. Serious features: positive pregnancy test with bleeding, ascites or a non-fibroid mass, abnormal cervix, persistent intermenstrual or postcoital bleeding. Primary: NSAID such as ibuprofen and/or paracetamol, or hormonal contraception as an alternative first line if not wishing to conceive; heat and TENS may help; refer to gynaecology if severe and not responding within 3 to 6 months or diagnosis is in doubt. Secondary: refer to secondary care.", source: "nice-cks-dysmenorrhoea", locator: "Summary", review: "unreviewed" },
    { id: "GYP-DYS-020", text: "STI swabs; transvaginal ultrasound; diagnostic laparoscopy for endometriosis; same-day assessment for possible PID, torsion or ectopic pregnancy; NSAID timing; treatment of endometriosis and adenomyosis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
