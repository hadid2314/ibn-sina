import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Gynaecomastia: how an imbalance between oestrogen and androgen action enlarges male breast glandular tissue, the
 * physiological, drug, hypogonadal and oestrogen-excess causes, and the features that point to a testicular tumour or
 * male breast cancer. Teaching draft, not clinically reviewed. Investigation and management points come from general
 * UK teaching and have not yet been checked against UK guidance.
 */
export const gynaecomastia: TopicPage = {
  slug: "gynaecomastia",
  vignette: {
    text:
      "A 24-year-old man has noticed tender swelling under both nipples over the last two months. He is otherwise well and takes no prescribed medicines; he denies anabolic steroids. Examination shows a firm, rubbery disc of tissue about 3 cm across under each areola. His right testis is enlarged and feels hard and irregular. There are no other abnormalities.",
    question: "What is causing his breast swelling, and what must be done first?",
    reveal:
      "Bilateral gynaecomastia (true glandular tissue, not fat) of recent onset in a young adult, with a hard testicular mass. The most likely explanation is a testicular germ cell tumour secreting human chorionic gonadotrophin (hCG), which drives testicular and peripheral oestrogen production. He needs an urgent scrotal ultrasound and blood tests including hCG, alpha-fetoprotein and lactate dehydrogenase, with urgent referral to urology on the suspected cancer pathway.",
  },
  summary: {
    beginner:
      "Gynaecomastia is a benign growth of breast gland tissue in males. It is common and normal in newborns, during puberty and in older age. It happens when the effect of oestrogen outweighs the effect of testosterone. Medicines, liver disease, low testosterone and, rarely, hormone-producing tumours can cause it. A hard lump to one side of the nipple in a man could be breast cancer and needs urgent checking.",
    student:
      "Gynaecomastia is proliferation of male breast glandular tissue from an increased oestrogen-to-androgen ratio. Causes: physiological (neonatal, pubertal, older age), medicines (spironolactone, anti-androgens and 5-alpha-reductase inhibitors, anabolic steroids, digoxin, some antipsychotics through raised prolactin, cannabis and alcohol), reduced androgen (primary hypogonadism including Klinefelter syndrome, secondary hypogonadism), increased oestrogen (cirrhosis, hyperthyroidism, hCG-secreting or oestrogen-secreting tumours), and chronic kidney disease or refeeding. Examination separates a concentric subareolar disc from fat (pseudogynaecomastia) and from an eccentric hard lump suggestive of carcinoma. Examine the testes in every case.",
    advanced:
      "Pubertal gynaecomastia reflects a transient rise in oestradiol relative to testosterone early in puberty and usually resolves within a few years. In older men, rising adiposity increases aromatase activity while testosterone falls and sex hormone-binding globulin rises, lowering free testosterone. Long-standing gynaecomastia becomes fibrotic, which is why medical treatment works only early.",
  },
  normal: {
    beginner: "Males have a small amount of breast tissue that stays small because testosterone keeps it in check.",
    student:
      "Oestrogen stimulates ductal epithelial and stromal proliferation; androgens inhibit it. In men, most oestradiol comes from peripheral aromatisation of androgens in adipose tissue, with a small amount secreted by the testes. Sex hormone-binding globulin (SHBG) binds testosterone more avidly than oestradiol, so a rise in SHBG shifts the free balance towards oestrogen.",
    advanced: "Luteinising hormone (LH) and hCG both stimulate Leydig cell aromatase, so any state raising them can increase testicular oestradiol output.",
  },
  keyPoints: [
    "Gynaecomastia is glandular, concentric and subareolar; pseudogynaecomastia is fat without a disc.",
    "Common physiological peaks: newborns, puberty and older age.",
    "Always take a medicine and substance history and examine the testes.",
    "Hard, eccentric, fixed lump, skin change or nipple discharge in a man: urgent referral for male breast cancer.",
    "Recent onset in an adult with no obvious cause: check hormones including hCG and look for a testicular tumour.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Oestrogen stimulates and androgen restrains male breast tissue",
      why: {
        beginner: "Male breast tissue grows when oestrogen's effect becomes stronger than testosterone's.",
        student: "Glandular proliferation follows any rise in oestrogen action, fall in androgen action, or both: the free oestrogen-to-androgen ratio is what matters.",
      },
      claims: ["BRP-GYN-010"],
    },
    {
      id: "physio",
      kind: "process",
      label: "Physiological shifts in the ratio (newborn, puberty, older age)",
      from: [{ id: "balance", verb: "is tipped by", type: "causes" }],
      why: {
        beginner: "At birth, in early teenage years and in older age the hormone balance naturally shifts for a while.",
        student: "Maternal oestrogens affect the newborn; early puberty has a relative oestradiol rise; ageing brings more adipose aromatase, falling testosterone and rising SHBG.",
      },
      claims: ["BRP-GYN-010"],
    },
    {
      id: "drug",
      kind: "process",
      label: "Medicines and substances block androgen or add oestrogen",
      from: [{ id: "balance", verb: "is tipped by", type: "causes" }],
      predict: "Why does spironolactone cause gynaecomastia while eplerenone rarely does?",
      why: {
        beginner: "Some tablets and drugs, such as certain water tablets, prostate treatments and body-building steroids, upset the balance.",
        student: "Spironolactone blocks androgen receptors; anti-androgens and 5-alpha-reductase inhibitors reduce androgen action; anabolic steroids are aromatised to oestrogen and suppress testicular function; dopamine antagonists raise prolactin; alcohol and cannabis are also implicated.",
      },
      claims: ["BRP-GYN-010"],
    },
    {
      id: "lowandro",
      kind: "process",
      label: "Testes make too little testosterone (hypogonadism)",
      from: [{ id: "balance", verb: "is tipped by", type: "causes" }],
      why: {
        beginner: "If the testes do not make enough testosterone, oestrogen's effect wins.",
        student: "Primary hypogonadism (Klinefelter syndrome, orchitis, trauma, chemotherapy) gives low testosterone with high LH and FSH; secondary hypogonadism (pituitary disease, hyperprolactinaemia) gives low testosterone with low or normal gonadotrophins.",
      },
      claims: ["BRP-GYN-010"],
    },
    {
      id: "highoest",
      kind: "process",
      label: "Oestrogen is overproduced or poorly cleared (tumours, cirrhosis, thyrotoxicosis)",
      from: [{ id: "balance", verb: "is tipped by", type: "causes" }],
      why: {
        beginner: "Liver disease, an overactive thyroid or rare hormone-making tumours raise oestrogen.",
        student: "hCG-secreting germ cell tumours and Leydig or Sertoli cell tumours increase testicular oestradiol; adrenal tumours are rare sources; cirrhosis increases aromatisation and SHBG; hyperthyroidism raises SHBG and aromatase.",
      },
      claims: ["BRP-GYN-010"],
    },
    {
      id: "disc",
      kind: "sign",
      label: "Rubbery, concentric disc of tissue under the areola",
      from: [
        { id: "physio", verb: "is felt as", type: "causes" },
        { id: "drug", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "A firm, sometimes tender button of tissue directly under the nipple, often on both sides.",
        student: "Palpate with the patient lying down, fingers moving inward from the periphery: true gynaecomastia gives a firm disc concentric with the nipple; pseudogynaecomastia gives soft fat with no disc. Recent growth is often tender.",
      },
      claims: ["BRP-GYN-010"],
    },
    {
      id: "hormones",
      kind: "lab",
      label: "Hormone profile: testosterone, LH, FSH, oestradiol, hCG, prolactin",
      from: [
        { id: "lowandro", verb: "is shown by", type: "reveals" },
        { id: "highoest", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show which hormone is out of balance and can point to a hidden tumour.",
        student: "Raised hCG suggests a germ cell tumour; low testosterone with high LH suggests primary hypogonadism; low testosterone with low LH suggests secondary; high oestradiol with suppressed LH suggests an oestrogen-secreting tumour. Liver, kidney and thyroid function complete the screen.",
      },
      claims: ["BRP-GYN-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Missed testicular tumour or male breast cancer",
      from: [
        { id: "highoest", verb: "can hide", type: "risk" },
        { id: "balance", verb: "is mimicked by", type: "risk" },
      ],
      why: "A hormone-secreting testicular tumour can first show itself as gynaecomastia. Male breast cancer is uncommon but is often eccentric, hard and painless, sometimes with nipple retraction, discharge or skin ulceration; Klinefelter syndrome and BRCA2 variants raise its risk.",
      claims: ["BRP-GYN-010"],
    },
  ],
  mindMap: [
    { label: "Physiological", items: ["Neonatal", "Pubertal", "Older age"] },
    { label: "Medicines and substances", items: ["Spironolactone", "Anti-androgens and 5-alpha-reductase inhibitors", "Anabolic steroids", "Digoxin", "Dopamine antagonists (raised prolactin)", "Alcohol and cannabis"] },
    { label: "Reduced androgen", items: ["Klinefelter syndrome", "Primary testicular failure", "Secondary hypogonadism", "Hyperprolactinaemia"] },
    { label: "Increased oestrogen", items: ["hCG-secreting germ cell tumour", "Leydig or Sertoli cell tumour", "Adrenal tumour", "Cirrhosis", "Hyperthyroidism"] },
    { label: "Other", items: ["Chronic kidney disease", "Refeeding after weight loss", "Pseudogynaecomastia (fat)"] },
    { label: "Red flags", items: ["Hard, eccentric or fixed lump", "Skin change, nipple retraction or bloody discharge", "Axillary nodes", "Testicular mass", "Rapid recent growth in an adult"] },
    { label: "Key tests", items: ["Testicular examination", "Testosterone, LH, FSH, oestradiol, prolactin", "hCG and alpha-fetoprotein", "Liver, renal and thyroid function", "Testicular ultrasound", "Breast ultrasound or mammography and biopsy if suspicious"] },
  ],
  presentation: {
    symptoms: [
      { text: "Age, duration and speed of growth; tenderness; one or both sides", node: "disc" },
      { text: "Full medicine, supplement, alcohol, cannabis and anabolic steroid history", node: "drug" },
      { text: "Reduced libido, erectile dysfunction, reduced shaving or infertility", node: "lowandro", presents: ["sexual-dysfunction", "infertility-subfertility-presentation"] },
      { text: "Testicular swelling or a lump in the scrotum", node: "highoest", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
      { text: "Weight loss, heat intolerance and palpitations; or jaundice and alcohol excess", node: "highoest", presents: ["weight-loss", "palpitations", "jaundice"] },
    ],
    signs: [
      { text: "Firm, rubbery disc concentric with the nipple; soft fat without a disc suggests pseudogynaecomastia", node: "disc" },
      { text: "Hard, eccentric, fixed lump; nipple retraction, discharge or ulceration; axillary nodes", node: "danger", presents: ["breast-lump", "nipple-discharge", "lymphadenopathy"] },
      { text: "Small testes, tall stature, reduced body hair", node: "lowandro" },
      { text: "Testicular mass; or stigmata of chronic liver disease; or tremor and goitre", node: "highoest" },
    ],
    labs: [
      { text: "Raised hCG or alpha-fetoprotein", node: "hormones", claims: ["BRP-GYN-020"] },
      { text: "Low testosterone with high or low LH and FSH; raised oestradiol or prolactin", node: "hormones", claims: ["BRP-GYN-020"] },
      { text: "Abnormal liver, renal or thyroid function", node: "hormones" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examination of both breasts, axillae and testes; medicine review",
        shows: {
          beginner: "Checks whether the swelling is gland or fat, looks for a worrying lump and checks the testicles.",
          student: "Separates true from pseudogynaecomastia, identifies features of carcinoma, and finds testicular masses or signs of hypogonadism, liver or thyroid disease.",
        },
        node: "disc",
        claims: ["BRP-GYN-020"],
      },
      { test: "Typical pubertal gynaecomastia with normal testes: no tests needed, review over time", shows: "Most pubertal gynaecomastia resolves without treatment.", node: "physio", claims: ["BRP-GYN-020"] },
    ],
    confirmatory: [
      { test: "Adults without an obvious cause: testosterone, LH, FSH, oestradiol, prolactin, SHBG, hCG, alpha-fetoprotein, liver, renal and thyroid function", shows: "Identifies hypogonadism, oestrogen excess, tumour markers and systemic disease.", node: "hormones", claims: ["BRP-GYN-020"] },
      { test: "Testicular ultrasound if a mass is felt or hCG or oestradiol is raised", shows: "Testicular tumour, which may be impalpable.", node: "highoest", claims: ["BRP-GYN-020"] },
    ],
    definitive: [
      { test: "Breast imaging (ultrasound, mammography) and core biopsy for any lump with suspicious features", shows: "Excludes or diagnoses male breast cancer.", node: "danger", claims: ["BRP-GYN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Hard, eccentric lump or other suspicious breast features: urgent suspected cancer referral to a breast clinic; testicular mass: urgent urology referral", claims: ["BRP-GYN-020"] },
    ],
    firstLine: [
      { action: "Pubertal or age-related gynaecomastia with normal examination: explanation, reassurance and review; address psychological impact", claims: ["BRP-GYN-020"] },
      { action: "Stop or switch a causative medicine where possible (for example spironolactone to an alternative) and advise stopping anabolic steroids, alcohol excess and cannabis", claims: ["BRP-GYN-020"] },
    ],
    definitive: [
      { action: "Treat the cause: testosterone replacement for confirmed hypogonadism, treatment of thyrotoxicosis, liver disease or tumours", claims: ["BRP-GYN-020"] },
      { action: "Persistent, distressing gynaecomastia: specialist consideration of medical treatment early in its course, or surgery for long-standing fibrotic tissue", claims: ["BRP-GYN-020"] },
    ],
    escalation: [
      { action: "Refer to endocrinology for unexplained gynaecomastia in an adult with abnormal hormones, rapid growth or suspected hypogonadism; to clinical genetics or breast services where a familial cancer risk is suspected", claims: ["BRP-GYN-020"] },
    ],
  },
  reasoning: [
    { answer: "Oestrogen stimulates and androgen restrains male breast glandular tissue; most male oestrogen comes from aromatisation in fat." },
    { answer: "The free oestrogen-to-androgen ratio rises through physiological shifts, medicines, reduced testosterone or increased oestrogen." },
    { answer: "Glandular tissue proliferates beneath the areola, often tender while growing, and becomes fibrotic if it persists." },
    { answer: "Age, onset and speed, tenderness, medicines and substances, sexual symptoms, testicular, liver and thyroid symptoms, and examination of breasts and testes." },
    { answer: "Common: pubertal, age-related, medicines, obesity with pseudogynaecomastia, alcohol-related liver disease. Dangerous: testicular tumour, male breast cancer, adrenal tumour. Also hypogonadism, Klinefelter syndrome, thyrotoxicosis, kidney disease." },
    { answer: "Hard, eccentric or fixed lump; nipple or skin change; axillary nodes; a testicular mass; rapid recent growth in an adult." },
    { answer: "Exclude malignancy and testicular tumour first, then find and remove the hormonal driver; reassure for physiological causes." },
    { answer: "Abnormal hormones or tumour markers, a suspicious breast lump, a causative medicine and long duration (fibrosis) change the plan." },
  ],
  twist: {
    change: "The patient is instead a 14-year-old boy in mid-puberty with tender bilateral subareolar discs, normal testes for his pubertal stage and no medicines.",
    consequence: "This is physiological pubertal gynaecomastia. No blood tests are needed; reassure him and his family that it usually resolves within a few years, and review if it persists, grows quickly or causes distress.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a testicular germ cell tumour secreting hCG can cause gynaecomastia.",
      prompt: "What does hCG do to Leydig cells?",
      keyPoints: ["hCG acts on LH receptors", "Leydig cell aromatase is stimulated", "Testicular oestradiol output rises", "Oestrogen-to-androgen ratio rises", "Breast glandular proliferation"],
      model: "hCG shares a receptor with LH. It stimulates Leydig cells and their aromatase, so the testis secretes more oestradiol relative to testosterone. The higher oestrogen-to-androgen ratio drives proliferation of male breast glandular tissue.",
      rule: "Gynaecomastia in a young man: feel the testes, check hCG.",
    },
    q2: {
      kind: "recognition",
      stem: "A 67-year-old man has a painless, hard 2 cm lump to one side of his left nipple, with slight nipple retraction. His father's sister had breast cancer.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Eccentric, not concentric", "Hard and painless", "Nipple retraction", "Family history", "Male breast cancer: urgent referral"],
      model: "Male breast cancer. Unlike gynaecomastia, it is typically eccentric, hard and painless with skin or nipple changes. He needs urgent referral for triple assessment, and his family history may warrant genetic assessment.",
      answerLabel: "Male breast cancer",
      rule: "Off-centre and hard in a man: cancer until proved otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 58-year-old man has bilateral tender breast enlargement starting a few months after a new medicine was added for heart failure. His testes are normal.",
      lead: "Which medicine is most likely responsible?",
      options: [
        { text: "Spironolactone", why: "Correct. Androgen receptor blockade is a well-known cause of gynaecomastia." },
        { text: "Bisoprolol", why: "Beta-blockers are not a typical cause.", errorType: "knowledge" },
        { text: "Ramipril", why: "ACE inhibitors are not a typical cause.", errorType: "knowledge" },
        { text: "Furosemide", why: "Loop diuretics do not have anti-androgen effects.", errorType: "discrimination" },
        { text: "Atorvastatin", why: "Statins are not a recognised common cause.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Spironolactone has anti-androgen activity; switching to a more selective mineralocorticoid receptor antagonist is often considered.",
      rule: "Heart failure and new breasts: spironolactone.",
    },
    q4: {
      kind: "investigation",
      stem: "A 32-year-old man has bilateral gynaecomastia of 3 months' duration. He takes no medicines or substances, and examination of his testes is normal.",
      lead: "What is the most appropriate first investigation?",
      options: [
        { text: "Hormone profile including testosterone, LH, FSH, oestradiol, prolactin and hCG, with liver, renal and thyroid function", why: "Correct. Recent unexplained gynaecomastia in an adult needs a hormonal and systemic screen." },
        { text: "No tests; reassure as physiological", why: "He is outside the physiological age peaks and has no explanation.", errorType: "threshold" },
        { text: "Bilateral mastectomy", why: "Treatment comes after cause is found.", errorType: "sequencing" },
        { text: "Chromosome analysis alone", why: "Klinefelter syndrome is one cause; hormones guide whether karyotype is needed.", errorType: "sequencing" },
        { text: "CT of chest, abdomen and pelvis", why: "Not first-line; imaging is guided by hormone results.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A normal testicular examination does not exclude a small tumour; hCG and oestradiol help decide on testicular ultrasound.",
      rule: "Unexplained adult gynaecomastia: hormones and hCG.",
    },
    q5: {
      kind: "management",
      stem: "A 15-year-old boy has a tender 2 cm disc under one nipple for 6 months. He is in mid-puberty, has normal testes and takes nothing. He is embarrassed.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Explain it is common in puberty and usually resolves, offer support and review", why: "Correct. Physiological pubertal gynaecomastia." },
        { text: "Urgent breast clinic referral for suspected cancer", why: "Concentric, tender disc in puberty with no red flags.", errorType: "threshold" },
        { text: "Surgical excision now", why: "Most resolve; surgery is for persistent, distressing cases.", errorType: "sequencing" },
        { text: "Testosterone injections", why: "He is not hypogonadal and it may worsen gynaecomastia through aromatisation.", errorType: "mechanism" },
        { text: "Full hormone profile and testicular ultrasound", why: "Not needed with a typical history and normal examination.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Typical pubertal gynaecomastia needs reassurance and follow-up, with attention to its psychological impact.",
      rule: "Puberty plus a tender disc: reassure and review.",
    },
  },
  levels: {
    "Oestrogen stimulates and androgen restrains male breast tissue": { beginner: "Hormone balance controls breast tissue" },
    "Physiological shifts in the ratio (newborn, puberty, older age)": { beginner: "Normal hormone changes with age" },
    "Medicines and substances block androgen or add oestrogen": { beginner: "Medicines upset the balance" },
    "Testes make too little testosterone (hypogonadism)": { beginner: "Too little testosterone" },
    "Oestrogen is overproduced or poorly cleared (tumours, cirrhosis, thyrotoxicosis)": { beginner: "Too much oestrogen" },
    "Rubbery, concentric disc of tissue under the areola": { beginner: "Firm button under the nipple" },
    "Hormone profile: testosterone, LH, FSH, oestradiol, hCG, prolactin": { beginner: "Blood tests for hormones" },
    "Missed testicular tumour or male breast cancer": { beginner: "A hidden cancer can be missed" },
  },
  enquiry: {
    opening: "Many older men have some palpable breast tissue, yet only a few notice it or seek help.",
    questions: [
      {
        question: "Why does gynaecomastia become more common with age?",
        status: "established",
        answer: {
          beginner: "As men get older they make less testosterone and often carry more fat, which turns testosterone into oestrogen.",
          student: "Ageing brings lower testosterone production, rising SHBG (which lowers free testosterone more than free oestradiol), more adipose tissue with aromatase, and more medicines and illnesses that affect the balance.",
          advanced: "The relative contribution of each factor varies between individuals, and much age-related gynaecomastia is asymptomatic and found on examination or imaging; separating physiological from medicine-related or disease-related cases in older men relies on the history rather than any single test.",
        },
        discriminate: "In older men, does the free oestradiol-to-testosterone ratio predict symptomatic gynaecomastia better than adiposity alone?",
        limits: "Cross-sectional data, varied definitions and confounding by medicines and obesity limit conclusions.",
        claims: ["BRP-GYN-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "BRP-GYN-010", text: "Oestrogen and androgen control of male breast tissue, aromatisation and SHBG; physiological, medicine-induced, hypogonadal and oestrogen-excess causes of gynaecomastia including hCG-secreting tumours, cirrhosis and hyperthyroidism; pseudogynaecomastia; features and risk factors of male breast cancer; age-related changes. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "BRP-GYN-020", text: "Examination of breasts, axillae and testes and medicine review; no tests for typical pubertal gynaecomastia; hormone profile, tumour markers and liver, renal and thyroid function in unexplained adult cases; testicular ultrasound; breast imaging and biopsy for suspicious lumps; urgent referral for suspected breast or testicular cancer; reassurance, stopping causative medicines, treating the cause, specialist medical or surgical treatment; endocrinology and genetics referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
