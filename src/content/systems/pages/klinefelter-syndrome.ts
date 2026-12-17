import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Klinefelter syndrome (47,XXY). Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const klinefelterSyndrome: TopicPage = {
  slug: "klinefelter-syndrome",
  vignette: {
    text:
      "A 31-year-old man and his partner have been trying for a baby for two years. He is tall with long legs, has sparse facial hair and shaves once a week, and has mild breast enlargement that embarrassed him at school, where he also needed extra help with reading. His testes are small and firm, each about the size of a grape. Semen analysis shows no sperm. Testosterone is low with high luteinising hormone (LH) and follicle-stimulating hormone (FSH).",
    question: "Why are his gonadotrophins high when his testosterone is low, and what single test explains the whole picture?",
    reveal:
      "Klinefelter syndrome, karyotype 47,XXY. The extra X chromosome leads to progressive loss of germ cells and scarring of the seminiferous tubules from puberty, with failing Leydig cells. The testes cannot respond, so the pituitary, freed from negative feedback by testosterone and inhibin B, pushes LH and FSH up: primary (hypergonadotrophic) hypogonadism. A karyotype confirms it. Testosterone replacement treats the androgen deficiency; fertility may be possible through surgical sperm retrieval, which should be discussed before testosterone is started.",
  },
  summary: {
    beginner:
      "Boys usually have one X and one Y chromosome. In Klinefelter syndrome there is an extra X. The testes stay small and make little testosterone and few or no sperm, so puberty may be incomplete, breast tissue can develop and fathering children is difficult. Many men do not know they have it until they have fertility tests. Testosterone treatment helps energy, bones, muscles and sex drive.",
    student:
      "Klinefelter syndrome is the commonest sex chromosome aneuploidy in males: 47,XXY (occasionally mosaic 46,XY/47,XXY or higher-order variants), arising from meiotic non-disjunction in either parent. It causes primary hypogonadism: small firm testes, azoospermia and infertility, low or low-normal testosterone with raised LH and FSH, gynaecomastia, sparse body hair, and tall stature with disproportionately long legs. Language-based learning difficulties and social difficulties are common; intelligence is usually in the normal range. Associated risks include osteoporosis, type 2 diabetes and the metabolic syndrome, venous thromboembolism, breast cancer, autoimmune disease and mediastinal germ cell tumours. Diagnosis is by karyotype. Management is lifelong testosterone replacement from puberty when deficient, fertility counselling (microsurgical testicular sperm extraction with intracytoplasmic sperm injection), educational and psychological support, and surveillance of bone and metabolic health. Most cases are undiagnosed.",
    advanced:
      "The phenotype is thought to arise from genes that escape X-inactivation, so are over-expressed from the supernumerary X; an extra copy of SHOX in the pseudoautosomal region contributes to tall stature independently of androgen deficiency, which is why height is increased before puberty. Germ cell loss begins in fetal life and accelerates at puberty. Testosterone is often normal in early puberty and declines later, so a normal level in an adolescent does not exclude the diagnosis. The classical 'eunuchoid' description fits only a minority; the spectrum is wide and mosaics may be fertile.",
  },
  normal: {
    beginner: "The testes do two jobs: make sperm and make testosterone. The brain's pituitary gland drives them with two hormones and eases off when testosterone is high enough.",
    student:
      "Hypothalamic gonadotrophin-releasing hormone drives pituitary LH and FSH. LH stimulates Leydig cells to make testosterone; FSH with testosterone supports Sertoli cells and spermatogenesis in the seminiferous tubules, which make up most of testicular volume. Testosterone and Sertoli cell inhibin B feed back to suppress LH and FSH.",
    advanced: "In 46,XX females one X is largely inactivated, but a proportion of X-linked genes escape; dosage of these genes differs between XY and XXY males.",
  },
  keyPoints: [
    "47,XXY: the commonest genetic cause of male hypogonadism and infertility.",
    "Small firm testes are the most consistent sign.",
    "Low or low-normal testosterone with high LH and FSH: primary hypogonadism.",
    "Tall with long legs, gynaecomastia, sparse hair; often language-based learning difficulty.",
    "Karyotype confirms the diagnosis.",
    "Discuss fertility options before starting testosterone, which suppresses any remaining spermatogenesis.",
  ],
  mechanism: [
    {
      id: "nondisjunction",
      kind: "trigger",
      label: "Meiotic non-disjunction gives a 47,XXY karyotype",
      why: {
        beginner: "When the egg or sperm formed, the sex chromosomes failed to separate, so the baby received an extra X.",
        student: "Non-disjunction in maternal or paternal meiosis; risk rises modestly with maternal age. Not inherited in the usual sense, with low recurrence risk.",
      },
      claims: ["GEN-KS-010"],
    },
    {
      id: "dosage",
      kind: "process",
      label: "Excess dosage of X-linked genes that escape inactivation",
      from: [{ id: "nondisjunction", verb: "results in", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Most of the extra X is switched off, but some of its genes stay active and are over-produced.",
        student: "Genes escaping X-inactivation, including SHOX in the pseudoautosomal region, are expressed from both X chromosomes plus the Y homologue. Which genes drive testicular failure is not established.",
      },
      claims: ["GEN-KS-010"],
    },
    {
      id: "tubules",
      kind: "process",
      label: "Germ cell loss and hyalinisation of seminiferous tubules",
      from: [{ id: "dosage", verb: "from puberty causes", type: "causes" }],
      why: {
        beginner: "The sperm-making tubes scar and empty out during the teenage years.",
        student: "Accelerated germ cell depletion at puberty with tubular fibrosis and hyalinisation; Sertoli cell failure lowers inhibin B. Because tubules form most of the testis, volume stays small.",
      },
      claims: ["GEN-KS-010"],
    },
    {
      id: "leydig",
      kind: "process",
      label: "Leydig cell failure: falling testosterone",
      from: [{ id: "tubules", verb: "is accompanied by", type: "causes" }],
      why: {
        beginner: "The testosterone-making cells also struggle, so the level drifts down from late puberty.",
        student: "Leydig cells appear hyperplastic but function poorly; testosterone is often adequate to start puberty and then falls to low or low-normal.",
      },
      claims: ["GEN-KS-010"],
    },
    {
      id: "gonadotrophins",
      kind: "lab",
      label: "High FSH and LH with low or low-normal testosterone",
      from: [
        { id: "tubules", verb: "removes inhibin B feedback, raising FSH, shown as", type: "reveals" },
        { id: "leydig", verb: "removes testosterone feedback, raising LH, shown as", type: "reveals" },
      ],
      predict: "The testes are failing. What will the pituitary do to LH and FSH?",
      why: {
        beginner: "The pituitary shouts louder at testes that cannot respond, so its hormones are high.",
        student: "Hypergonadotrophic (primary) hypogonadism: FSH is typically raised more than LH. Contrast with low or inappropriately normal gonadotrophins in pituitary or hypothalamic disease.",
      },
      claims: ["GEN-KS-010", "GEN-KS-020"],
    },
    {
      id: "testes",
      kind: "sign",
      label: "Small firm testes and azoospermia",
      from: [{ id: "tubules", verb: "produces", type: "causes" }],
      why: {
        beginner: "The testes stay small and firm and release no sperm, so natural conception is unlikely.",
        student: "Testicular volume remains prepubertal or a little above; most non-mosaic men are azoospermic, though focal spermatogenesis may persist.",
      },
      claims: ["GEN-KS-010"],
    },
    {
      id: "androgen",
      kind: "symptom",
      label: "Gynaecomastia, sparse hair, low libido and long-limbed tall stature",
      from: [
        { id: "leydig", verb: "lowers androgen relative to oestrogen, causing", type: "causes" },
        { id: "dosage", verb: "adds extra SHOX, increasing leg length in", type: "causes" },
      ],
      why: {
        beginner: "With less testosterone there is less beard and muscle, lower sex drive and some breast growth; the legs grow long.",
        student: "A raised oestradiol-to-testosterone ratio causes gynaecomastia; androgen deficiency reduces virilisation, libido and muscle mass and delays epiphyseal fusion; SHOX excess adds to leg length.",
      },
      claims: ["GEN-KS-010"],
    },
    {
      id: "longterm",
      kind: "complication",
      label: "Osteoporosis, metabolic syndrome, thrombosis and breast cancer",
      from: [{ id: "leydig", verb: "over years contributes to", type: "risk" }],
      why: {
        beginner: "Low testosterone thins the bones and encourages weight gain and diabetes. Clots and, rarely, male breast cancer are more common.",
        student: "Reduced bone density, central adiposity, insulin resistance and type 2 diabetes; increased venous thromboembolism; breast cancer risk well above that of other men though still uncommon; mediastinal germ cell tumours and autoimmune disease are also over-represented.",
      },
      claims: ["GEN-KS-010"],
    },
  ],
  mindMap: [
    { label: "Genetics", items: ["47,XXY", "Mosaic 46,XY/47,XXY", "48,XXXY and other variants", "Meiotic non-disjunction"] },
    { label: "Hormones", items: ["Low or low-normal testosterone", "High FSH", "High LH", "Low inhibin B", "Raised oestradiol-to-testosterone ratio"] },
    { label: "Features", items: ["Small firm testes", "Infertility", "Gynaecomastia", "Tall with long legs", "Sparse facial and body hair", "Language and learning difficulties"] },
    { label: "Risks", items: ["Osteoporosis", "Type 2 diabetes", "Venous thromboembolism", "Breast cancer", "Mediastinal germ cell tumour", "Anxiety and depression"] },
    { label: "Management", items: ["Testosterone replacement", "Fertility counselling", "Testicular sperm extraction", "Speech and educational support", "Bone density assessment", "Psychological support"] },
    { label: "Differentials", items: ["Kallmann syndrome", "Pituitary disease", "Marfan syndrome", "Mumps orchitis", "Anabolic steroid use"] },
  ],
  presentation: {
    symptoms: [
      { text: "Infertility", node: "testes", presents: ["infertility-subfertility-presentation"] },
      { text: "Delayed or incomplete puberty", node: "leydig", presents: ["delayed-precocious-puberty"] },
      { text: "Breast enlargement", node: "androgen", presents: ["gynaecomastia"] },
      { text: "Low libido, erectile difficulty, tiredness", node: "androgen", presents: ["sexual-dysfunction", "fatigue"] },
      { text: "Speech delay, reading difficulty or shyness in childhood", node: "dosage", presents: ["speech-and-language-problems", "abnormal-development-developmental-delay"] },
    ],
    signs: [
      { text: "Small, firm testes", node: "testes" },
      { text: "Tall stature with long legs and arm span greater than height", node: "androgen" },
      { text: "Gynaecomastia, sparse facial, axillary and pubic hair, reduced muscle bulk", node: "androgen" },
    ],
    labs: [
      { text: "Raised FSH and LH with low or low-normal morning testosterone", node: "gonadotrophins" },
      { text: "Azoospermia on semen analysis", node: "testes" },
      { text: "Karyotype 47,XXY", node: "nondisjunction" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Morning testosterone, LH and FSH",
        shows: {
          beginner: "Low testosterone with high pituitary hormones shows the fault is in the testes themselves.",
          student: "Primary hypogonadism: raised gonadotrophins, FSH more than LH. Repeat a low morning testosterone to confirm.",
        },
        node: "gonadotrophins",
        claims: ["GEN-KS-020"],
      },
      { test: "Semen analysis", shows: "Azoospermia or severe oligozoospermia in a man presenting with infertility.", node: "testes", claims: ["GEN-KS-020"] },
    ],
    confirmatory: [
      { test: "Karyotype (chromosome analysis) on peripheral blood", shows: "47,XXY or a mosaic pattern confirms the diagnosis.", node: "nondisjunction", claims: ["GEN-KS-020"] },
    ],
    definitive: [
      { test: "Bone density scan, HbA1c and lipids", shows: "Baseline assessment of the long-term complications of androgen deficiency.", node: "longterm", claims: ["GEN-KS-020"] },
      { test: "Prolactin and pituitary assessment if gonadotrophins are not raised", shows: "A different diagnosis: secondary hypogonadism.", node: "gonadotrophins", claims: ["GEN-KS-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the diagnosis sensitively and offer genetic counselling and psychological support; refer to endocrinology", claims: ["GEN-KS-020"] },
    ],
    firstLine: [
      { action: "Testosterone replacement (gel or injection) for confirmed deficiency, from puberty onward, monitoring haematocrit, and prostate assessment in older men", claims: ["GEN-KS-020"] },
      { action: "Discuss fertility before starting testosterone: semen cryopreservation if any sperm are present, and referral to a fertility service", claims: ["GEN-KS-020"] },
    ],
    definitive: [
      { action: "Fertility: microsurgical testicular sperm extraction with intracytoplasmic sperm injection; donor sperm or adoption as alternatives", claims: ["GEN-KS-020"] },
      { action: "Childhood: speech and language therapy, educational support and physiotherapy as needed", claims: ["GEN-KS-020"] },
    ],
    escalation: [
      { action: "Persistent troublesome gynaecomastia after hormone optimisation: surgical referral; assess any discrete breast lump for cancer", claims: ["GEN-KS-020"] },
      { action: "Long-term surveillance and treatment of bone density, weight, glucose and cardiovascular risk", claims: ["GEN-KS-020"] },
    ],
  },
  reasoning: [
    { answer: "LH drives Leydig cell testosterone; FSH and testosterone drive spermatogenesis; testosterone and inhibin B feed back on the pituitary." },
    { answer: "An extra X chromosome causes progressive failure of the seminiferous tubules and Leydig cells." },
    { answer: "Azoospermia, androgen deficiency with raised gonadotrophins, and later bone and metabolic disease." },
    { answer: "A tall man with small firm testes, infertility, gynaecomastia and sparse hair; sometimes a boy with language delay or incomplete puberty." },
    { answer: "Secondary hypogonadism (Kallmann syndrome, pituitary tumour, hyperprolactinaemia), other testicular failure (mumps orchitis, chemotherapy, undescended testes), anabolic steroid use, and Marfan syndrome for tall stature." },
    { answer: "A hard or eccentric breast lump, unprovoked venous thrombosis, a fragility fracture, a mediastinal mass, and low mood with social isolation." },
    { answer: "Replace testosterone for wellbeing, sexual function, bone and muscle; address fertility separately and first; support learning and mental health." },
    { answer: "A wish for fertility delays testosterone; mosaicism improves fertility prospects; low or normal gonadotrophins point to a pituitary cause instead." },
  ],
  twist: {
    change: "The same man's LH and FSH come back low rather than high, and he has never had a sense of smell.",
    consequence: "This is secondary (hypogonadotrophic) hypogonadism such as Kallmann syndrome, not Klinefelter syndrome. The pituitary-hypothalamic axis needs investigation, and fertility can often be induced with gonadotrophins.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the hormone profile of Klinefelter syndrome.",
      prompt: "Link testicular failure to LH, FSH and testosterone.",
      keyPoints: ["Seminiferous tubule failure lowers inhibin B", "Leydig cell failure lowers testosterone", "Loss of negative feedback on the pituitary", "FSH and LH rise: primary hypogonadism"],
      model: "The extra X chromosome causes loss of germ cells and scarring of the seminiferous tubules, so Sertoli cells make less inhibin B, and Leydig cells make less testosterone. With both feedback signals reduced, the pituitary increases FSH and LH. The result is low or low-normal testosterone with raised gonadotrophins.",
      rule: "Failing testes, shouting pituitary.",
    },
    q2: {
      kind: "recognition",
      stem: "A 16-year-old boy is the tallest in his class with long legs, has had breast enlargement for two years, sparse pubic hair and testes that have not grown beyond early puberty size. He receives support for dyslexia.",
      prompt: "What is the likely diagnosis and the confirmatory test?",
      keyPoints: ["Tall with long legs", "Gynaecomastia", "Small testes with incomplete puberty", "Karyotype"],
      model: "Klinefelter syndrome. Confirm with a karyotype showing 47,XXY; LH and FSH will be raised.",
      answerLabel: "Klinefelter syndrome",
      rule: "Tall, small firm testes, gynaecomastia: karyotype.",
    },
    q3: {
      kind: "investigation",
      stem: "A 33-year-old man with infertility has azoospermia, small firm testes, low testosterone and raised FSH and LH.",
      lead: "Which test will confirm the most likely underlying cause?",
      options: [
        { text: "Karyotype", why: "Correct. Primary hypogonadism with small firm testes is most often 47,XXY." },
        { text: "MRI of the pituitary", why: "Indicated when gonadotrophins are low or inappropriately normal, not raised.", errorType: "discrimination" },
        { text: "Serum prolactin", why: "Hyperprolactinaemia causes secondary hypogonadism with low gonadotrophins.", errorType: "mechanism" },
        { text: "Testicular ultrasound", why: "May show small testes but does not give the cause.", errorType: "application" },
        { text: "Sweat test", why: "Cystic fibrosis causes obstructive azoospermia with normal testicular size and hormones.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "High gonadotrophins localise the fault to the testes; the karyotype explains why.",
      rule: "High FSH and LH, small testes: chromosomes.",
    },
    q4: {
      kind: "management",
      stem: "A 28-year-old man is newly diagnosed with Klinefelter syndrome and symptomatic testosterone deficiency. He and his partner hope to have children.",
      lead: "What should happen before testosterone replacement is started?",
      options: [
        { text: "Referral to discuss fertility options, including sperm retrieval", why: "Correct. Exogenous testosterone suppresses gonadotrophins and any residual spermatogenesis." },
        { text: "Nothing; testosterone improves sperm production", why: "It suppresses spermatogenesis through negative feedback.", errorType: "mechanism" },
        { text: "Bilateral orchidectomy", why: "Not indicated and would remove any chance of sperm retrieval.", errorType: "application" },
        { text: "A trial of clomifene for one year first", why: "Gonadotrophins are already high; this is not standard treatment.", errorType: "knowledge" },
        { text: "Mastectomy", why: "Gynaecomastia may improve with treatment and is not the priority.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Fertility planning comes first because treatment can close the window.",
      rule: "Fertility talk before testosterone.",
    },
    q5: {
      kind: "discrimination",
      stem: "A tall 19-year-old man with long limbs is referred. Which finding favours Klinefelter syndrome over Marfan syndrome?",
      lead: "Choose one.",
      options: [
        { text: "Small firm testes", why: "Correct. Gonadal function is normal in Marfan syndrome." },
        { text: "Arm span greater than height", why: "Seen in both.", errorType: "discrimination" },
        { text: "Lens dislocation", why: "A feature of Marfan syndrome.", errorType: "knowledge" },
        { text: "Aortic root dilatation", why: "A feature of Marfan syndrome.", errorType: "knowledge" },
        { text: "Pectus excavatum and arachnodactyly", why: "Skeletal features of Marfan syndrome.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Both are tall with long limbs; examine the testes, eyes and heart.",
      rule: "Tall man: check testes, lens and aorta.",
    },
  },
  levels: {
    "Meiotic non-disjunction gives a 47,XXY karyotype": { beginner: "An extra X chromosome from conception" },
    "Excess dosage of X-linked genes that escape inactivation": { beginner: "Some genes on the extra X are over-active" },
    "Germ cell loss and hyalinisation of seminiferous tubules": { beginner: "The sperm-making tubes scar and empty" },
    "Leydig cell failure: falling testosterone": { beginner: "Testosterone drifts down" },
    "High FSH and LH with low or low-normal testosterone": { beginner: "The pituitary's hormones are high, testosterone low" },
    "Small firm testes and azoospermia": { beginner: "Small firm testes and no sperm" },
    "Gynaecomastia, sparse hair, low libido and long-limbed tall stature": { beginner: "Breast growth, little body hair, low sex drive, long legs" },
    "Osteoporosis, metabolic syndrome, thrombosis and breast cancer": { beginner: "Thin bones, diabetes, clots and rarely breast cancer" },
  },
  enquiry: {
    opening: "Women carry two X chromosomes and silence one. A man with XXY also silences one, yet he is affected.",
    questions: [
      {
        question: "If the extra X is inactivated, why does it cause a syndrome at all?",
        status: "emerging",
        answer: {
          beginner: "The switch-off is not complete. A share of genes on the 'silent' X stay on, so the body gets a bigger dose of them than usual.",
          student: "A proportion of X-linked genes escape inactivation, including those in the pseudoautosomal regions shared with the Y. In 47,XXY these are expressed from three copies rather than two. SHOX over-dosage plausibly explains tall stature; the genes responsible for testicular and neurocognitive features are not firmly identified.",
          advanced: "Candidate explanations include dosage of escape genes, altered DNA methylation and gene expression across autosomes, and effects of the supernumerary X on meiotic pairing in germ cells, which may itself trigger germ cell loss. Phenotypic severity rises with each additional X in higher-order variants, supporting a dosage effect. Why the phenotype varies so widely among men with the same karyotype is unresolved.",
        },
        discriminate: "If germ cell loss is due to failed meiotic pairing rather than gene dosage in somatic cells, the rare sperm retrieved should mostly come from germ cells that have lost the extra X; data on this are suggestive but incomplete.",
        limits: "Human testicular tissue studies are small, and animal models do not reproduce all features.",
        claims: ["GEN-KS-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "GEN-KS-010", text: "47,XXY karyotype and non-disjunction; X-inactivation escape and SHOX dosage; seminiferous tubule hyalinisation and Leydig cell dysfunction; the hypothalamic-pituitary-testicular axis and hypergonadotrophic hypogonadism; clinical features; neurodevelopmental profile; associated risks including osteoporosis, diabetes, thrombosis, breast cancer and germ cell tumour; distinction from secondary hypogonadism and Marfan syndrome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEN-KS-020", text: "Morning testosterone with LH and FSH; semen analysis; karyotype for confirmation; baseline bone and metabolic assessment; testosterone replacement with monitoring; fertility counselling before testosterone and testicular sperm extraction with intracytoplasmic sperm injection; developmental, educational and psychological support; surgical referral for persistent gynaecomastia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
