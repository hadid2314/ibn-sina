import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Excess hair: hirsutism (androgen-dependent male-pattern hair in women) and hypertrichosis (androgen-independent
 * excess hair), with polycystic ovary syndrome as the commonest cause and androgen-secreting tumours and Cushing
 * syndrome as the dangerous ones. Teaching draft, not clinically reviewed. Investigation and management points come
 * from general UK teaching and have not yet been checked against UK guidance.
 */
export const excessHair: TopicPage = {
  slug: "excess-hair",
  vignette: {
    text:
      "A 24-year-old woman asks for help with dark coarse hair on her upper lip, chin and lower abdomen that has slowly increased since her late teens. Her periods come every 6 to 10 weeks. She has acne and has gained weight. She has no deepening of her voice and the change has been gradual. Body mass index 31 kg/m2; blood pressure normal.",
    question: "What is the most likely cause, and what are the first tests?",
    reveal:
      "Hirsutism from polycystic ovary syndrome (PCOS): ovarian androgen excess, often amplified by insulin resistance, converts fine vellus hair to coarse terminal hair in androgen-sensitive areas, and disrupted ovulation causes infrequent periods. First tests are total testosterone with sex hormone-binding globulin, and tests to exclude other causes of irregular periods (pregnancy test, prolactin, thyroid function). A slow course since puberty and no virilisation make an androgen-secreting tumour unlikely.",
  },
  summary: {
    beginner:
      "Hair growth depends partly on male-type hormones (androgens), which women make in small amounts. If a woman makes more androgen, or her hair follicles respond more strongly, she grows thick dark hair on the face, chest and tummy. The commonest reason is polycystic ovary syndrome. Rarely, a tumour making hormones causes fast hair growth and a deep voice, which needs urgent tests.",
    student:
      "Hirsutism is androgen-dependent terminal hair in a male pattern in women; hypertrichosis is generalised excess hair independent of androgens (drugs such as ciclosporin, minoxidil and phenytoin, anorexia nervosa, hypothyroidism, porphyria). Causes of hirsutism: PCOS (most), idiopathic hirsutism (normal androgens and cycles), non-classic congenital adrenal hyperplasia (CAH), Cushing syndrome, hyperprolactinaemia, androgen-secreting ovarian or adrenal tumours and exogenous androgens. Red flags are rapid onset, virilisation (clitoromegaly, deep voice, male-pattern balding, increased muscle bulk) and a very high testosterone.",
    advanced:
      "The degree of hirsutism correlates poorly with serum androgen levels because follicular 5-alpha-reductase activity and androgen receptor sensitivity vary between people and ethnic groups; scoring systems such as the modified Ferriman-Gallwey score depend on ethnicity and prior hair removal. Free androgen depends on sex hormone-binding globulin, which insulin and obesity lower, so a normal total testosterone does not exclude androgen excess.",
  },
  normal: {
    beginner: "Fine, pale body hair turns into thick, dark hair in some places when male-type hormones act on the hair roots.",
    student:
      "Vellus hair is fine and unpigmented; androgens (testosterone converted to dihydrotestosterone by 5-alpha-reductase in the follicle) convert vellus to terminal hair in androgen-sensitive areas. Women make androgens in the ovaries and adrenal glands; most testosterone is bound to sex hormone-binding globulin.",
    advanced: "Scalp hair behaves differently: androgens shrink scalp follicles in genetically susceptible people, so the same hormone excess can cause hirsutism and female-pattern hair loss together.",
  },
  keyPoints: [
    "Hirsutism is androgen-dependent; hypertrichosis is not.",
    "PCOS is the commonest cause; idiopathic hirsutism is next.",
    "Rapid onset or virilisation means an androgen-secreting tumour until proven otherwise.",
    "First tests: testosterone with SHBG, plus tests for other causes of irregular periods.",
    "Treatment: weight loss where relevant, cosmetic measures, combined hormonal contraception, then antiandrogens with reliable contraception.",
  ],
  mechanism: [
    {
      id: "follicle",
      kind: "trigger",
      label: "Androgens convert vellus to terminal hair in sensitive follicles",
      why: {
        beginner: "Male-type hormones make fine hair grow thick and dark in some areas.",
        student: "Testosterone is converted to dihydrotestosterone in the follicle; androgen-sensitive areas are the face, chest, abdomen, back and inner thighs. Excess hair follows either more androgen or more follicle sensitivity.",
      },
      claims: ["EDP-HIR-010"],
    },
    {
      id: "pcos",
      kind: "process",
      label: "Ovarian androgen excess with insulin resistance (PCOS)",
      from: [{ id: "follicle", verb: "is driven by", type: "causes" }],
      predict: "Why might weight loss reduce hirsutism in PCOS even without any medicine?",
      why: {
        beginner: "The ovaries make too much male-type hormone, often made worse by the body not responding well to insulin.",
        student: "Theca cells overproduce androgens under LH and insulin stimulation; high insulin also lowers sex hormone-binding globulin (SHBG), raising free testosterone. Anovulation causes infrequent periods.",
      },
      claims: ["EDP-HIR-010"],
    },
    {
      id: "adrenal",
      kind: "process",
      label: "Adrenal androgen excess (non-classic CAH, Cushing syndrome)",
      from: [{ id: "follicle", verb: "is driven by", type: "causes" }],
      why: {
        beginner: "The adrenal glands above the kidneys can also make too much male-type hormone.",
        student: "Partial 21-hydroxylase deficiency diverts steroid precursors to androgens; Cushing syndrome raises adrenal androgens alongside cortisol, with central obesity, purple striae, easy bruising and proximal weakness.",
      },
      claims: ["EDP-HIR-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Androgen-secreting ovarian or adrenal tumour",
      from: [{ id: "follicle", verb: "is driven by", type: "causes" }],
      why: {
        beginner: "Rarely, a growth in an ovary or adrenal gland pours out male-type hormone.",
        student: "Autonomous androgen secretion causes rapid progression over months and virilisation. Exogenous androgens (anabolic steroids, testosterone gel used by a partner) mimic this.",
      },
      claims: ["EDP-HIR-010"],
    },
    {
      id: "hypert",
      kind: "process",
      label: "Androgen-independent hair growth (hypertrichosis)",
      from: [{ id: "follicle", verb: "is bypassed in", type: "causes" }],
      why: {
        beginner: "Some medicines and illnesses make hair grow all over the body, not just in male areas.",
        student: "Generalised, non-sexual pattern growth from drugs (ciclosporin, minoxidil, phenytoin), anorexia nervosa (lanugo), hypothyroidism, porphyria or rarely malignancy. Androgens are normal.",
      },
      claims: ["EDP-HIR-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "Male-pattern terminal hair, acne and irregular periods",
      from: [{ id: "pcos", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Thick hair on the face, chest or tummy, spots and irregular periods.",
        student: "Gradual hirsutism from around puberty, acne, oligomenorrhoea and often acanthosis nigricans or raised body mass index point to PCOS.",
      },
      claims: ["EDP-HIR-010"],
    },
    {
      id: "virile",
      kind: "sign",
      label: "Virilisation: clitoromegaly, deep voice, balding, muscle bulk",
      from: [{ id: "tumour", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Signs that male hormones are very high: a deeper voice, hair loss at the temples and bigger muscles.",
        student: "Virilisation reflects very high androgen levels and is a red flag for a tumour or exogenous androgen, especially with rapid onset.",
      },
      claims: ["EDP-HIR-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Testosterone with SHBG, then targeted hormone tests",
      from: [
        { id: "pcos", verb: "is shown by", type: "reveals" },
        { id: "tumour", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A blood test for male-type hormone shows whether levels are a little high or very high.",
        student: "Mildly raised testosterone or free androgen index fits PCOS; very high testosterone or dehydroepiandrosterone sulfate (DHEAS) suggests a tumour. 17-hydroxyprogesterone screens for non-classic CAH; prolactin, thyroid function and Cushing screening as indicated.",
      },
      claims: ["EDP-HIR-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Metabolic disease, missed tumour and psychological distress",
      from: [
        { id: "pcos", verb: "carries", type: "risk" },
        { id: "tumour", verb: "can be missed, causing", type: "risk" },
      ],
      why: "PCOS raises the risk of type 2 diabetes, dyslipidaemia and endometrial hyperplasia from unopposed oestrogen; a missed tumour may be malignant; hirsutism itself causes substantial distress and low self-esteem.",
      claims: ["EDP-HIR-010"],
    },
  ],
  mindMap: [
    { label: "Ovarian", items: ["Polycystic ovary syndrome", "Ovarian androgen-secreting tumour", "Ovarian hyperthecosis"] },
    { label: "Adrenal", items: ["Non-classic congenital adrenal hyperplasia", "Cushing syndrome", "Adrenal tumour"] },
    { label: "Other hormonal", items: ["Hyperprolactinaemia", "Hypothyroidism", "Idiopathic hirsutism"] },
    { label: "Drugs and hypertrichosis", items: ["Anabolic steroids or testosterone", "Ciclosporin", "Minoxidil", "Phenytoin", "Anorexia nervosa"] },
    { label: "Red flags", items: ["Rapid onset over months", "Virilisation", "Very high testosterone or DHEAS", "Abdominal or pelvic mass", "Onset after menopause", "Cushingoid features"] },
    { label: "Key tests", items: ["Testosterone and SHBG", "Pregnancy test, prolactin, TFT", "17-hydroxyprogesterone", "Pelvic ultrasound", "Cushing screen", "Adrenal or ovarian imaging"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual increase in coarse dark hair on face, chest or abdomen since puberty", node: "pattern" },
      { text: "Infrequent or absent periods, difficulty conceiving", node: "pcos", presents: ["amenorrhoea", "infertility-subfertility-presentation"] },
      { text: "Rapid hair growth over months, deepening voice, scalp hair loss", node: "virile", presents: ["hair-loss", "hoarseness-and-voice-change"] },
      { text: "Weight gain, easy bruising, weak thighs", node: "adrenal", presents: ["weight-gain", "bruising"] },
      { text: "Medicines, supplements or anabolic steroid use; partner using testosterone gel", node: "tumour" },
    ],
    signs: [
      { text: "Distribution and extent of terminal hair (male pattern versus generalised), acne, acanthosis nigricans", node: "pattern", claims: ["EDP-HIR-010"] },
      { text: "Clitoromegaly, male-pattern balding, increased muscle bulk", node: "virile" },
      { text: "Purple striae, proximal weakness, thin skin, hypertension", node: "adrenal" },
      { text: "Pelvic or abdominal mass", node: "tumour", presents: ["pelvic-mass", "abdominal-mass"] },
      { text: "Fine generalised hair with low weight, or signs of hypothyroidism", node: "hypert" },
    ],
    labs: [
      { text: "Testosterone mildly raised, low SHBG (PCOS); very high testosterone or DHEAS (tumour)", node: "labs", claims: ["EDP-HIR-020"] },
      { text: "Raised 17-hydroxyprogesterone (non-classic CAH)", node: "labs", claims: ["EDP-HIR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of tempo, menstrual pattern, drugs and family history; examination for virilisation and Cushing features",
        shows: {
          beginner: "How fast the hair came and whether there are other signs of very high hormones.",
          student: "Gradual onset with irregular periods suggests PCOS; rapid onset or virilisation shifts to tumour work-up.",
        },
        node: "virile",
        claims: ["EDP-HIR-001"],
      },
      { test: "Total testosterone with SHBG (free androgen index)", shows: "Mild excess in PCOS; a very high level demands urgent imaging.", node: "labs", claims: ["EDP-HIR-001", "EDP-HIR-020"] },
      { test: "Pregnancy test, prolactin, thyroid function, LH and FSH where periods are irregular", shows: "Other causes of anovulation.", node: "pcos", claims: ["EDP-HIR-020"] },
    ],
    confirmatory: [
      { test: "17-hydroxyprogesterone", shows: "Raised in non-classic CAH.", node: "adrenal", claims: ["EDP-HIR-020"] },
      { test: "Pelvic ultrasound", shows: "Polycystic ovarian morphology, or an ovarian mass.", node: "pcos", claims: ["EDP-HIR-020"] },
      { test: "Screening for Cushing syndrome if clinical features are present; glucose tolerance or HbA1c and lipids in PCOS", shows: "Cortisol excess; metabolic risk.", node: "harm", claims: ["EDP-HIR-020"] },
    ],
    definitive: [
      { test: "DHEAS and adrenal or ovarian cross-sectional imaging when androgens are very high or virilisation is present", shows: "Locates an androgen-secreting tumour.", node: "tumour", claims: ["EDP-HIR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent referral for sudden onset and rapid progression, virilisation or an abdominal or pelvic mass (possible androgen-secreting tumour); refer to endocrinology if total testosterone is above 4 nmol/L, or if treatment fails after at least 6 months", claims: ["EDP-HIR-001"] },
    ],
    firstLine: [
      { action: "Weight loss where body mass index is raised; cosmetic measures (shaving, waxing, laser or electrolysis); topical eflornithine for facial hair", claims: ["EDP-HIR-001"] },
      { action: "Combined hormonal contraception if no contraindication: suppresses ovarian androgens and raises SHBG", claims: ["EDP-HIR-001"] },
    ],
    definitive: [
      { action: "Specialist antiandrogen (for example spironolactone or cyproterone-containing preparations) with reliable contraception because of risks to a male fetus", claims: ["EDP-HIR-001", "EDP-HIR-020"] },
      { action: "Treat the cause: surgery for a tumour, management of Cushing syndrome or CAH, stopping a culprit drug", claims: ["EDP-HIR-020"] },
    ],
    escalation: [
      { action: "Endocrinology for suspected tumour, CAH or Cushing syndrome; psychological support where distress is marked", claims: ["EDP-HIR-001", "EDP-HIR-020"] },
    ],
  },
  reasoning: [
    { answer: "Androgens, acting through dihydrotestosterone in sensitive follicles, convert fine vellus hair into coarse terminal hair." },
    { answer: "Excess ovarian or adrenal androgen, increased follicle sensitivity, exogenous androgens, or androgen-independent hypertrichosis." },
    { answer: "Distress, acne and irregular periods; metabolic disease in PCOS; a missed malignant tumour." },
    { answer: "Coarse dark hair in male-pattern areas, with or without irregular periods, acne, weight gain or virilisation." },
    { answer: "Common: PCOS, idiopathic hirsutism. Less common: non-classic CAH, hyperprolactinaemia, drugs. Dangerous: androgen-secreting tumours, Cushing syndrome." },
    { answer: "Rapid onset, virilisation, very high testosterone or DHEAS, a pelvic or abdominal mass, onset after menopause." },
    { answer: "Find the source of androgen, treat the cause, then reduce androgen effect (weight, contraceptive pill, antiandrogen) alongside cosmetic hair removal." },
    { answer: "Virilisation or very high androgens trigger tumour imaging; wish to conceive changes the hormonal options; drugs causing hypertrichosis are stopped." },
  ],
  twist: {
    change: "The same woman's hair growth began only 4 months ago, her voice has deepened and she has noticed hair loss at her temples.",
    consequence: "An androgen-secreting ovarian or adrenal tumour (or exogenous androgen) becomes likely. Check testosterone and DHEAS urgently and arrange imaging and specialist referral rather than starting the contraceptive pill.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why insulin resistance can worsen hirsutism in polycystic ovary syndrome.",
      prompt: "What does insulin do to ovarian theca cells and to SHBG?",
      keyPoints: ["High insulin stimulates theca cell androgen production with LH", "Insulin lowers hepatic SHBG production", "Lower SHBG raises free testosterone", "More free androgen reaches follicles", "More terminal hair"],
      model: "Hyperinsulinaemia acts with LH to increase androgen production by ovarian theca cells and suppresses hepatic production of sex hormone-binding globulin. Both raise free testosterone, which reaches hair follicles and converts vellus to terminal hair. Weight loss lowers insulin and can reduce hirsutism.",
      rule: "More insulin, less SHBG, more free androgen.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old postmenopausal woman has rapidly increasing facial hair over 5 months, a deeper voice and clitoromegaly. Testosterone is markedly raised.",
      prompt: "What is the most important diagnosis to exclude?",
      keyPoints: ["Rapid onset", "Virilisation", "Postmenopausal onset", "Markedly raised testosterone", "Androgen-secreting ovarian or adrenal tumour"],
      model: "An androgen-secreting ovarian or adrenal tumour. She needs urgent imaging of the ovaries and adrenals, DHEAS and specialist referral.",
      answerLabel: "Androgen-secreting tumour",
      rule: "Fast hair, deep voice: find the tumour.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old man after a kidney transplant notices thick hair growing on his forehead, back and arms over several months.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Ciclosporin", why: "Correct. A recognised cause of androgen-independent hypertrichosis." },
        { text: "Polycystic ovary syndrome", why: "Applies to women and causes male-pattern hirsutism.", errorType: "knowledge" },
        { text: "Adrenal carcinoma", why: "Unlikely; the pattern and drug history fit a drug effect.", errorType: "discrimination" },
        { text: "Non-classic CAH", why: "Would not appear newly in middle age after transplant.", errorType: "discrimination" },
        { text: "Hyperprolactinaemia", why: "Not a cause of generalised hair growth in men.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Generalised excess hair after starting ciclosporin is hypertrichosis, not androgen-driven hirsutism.",
      rule: "Hair everywhere on a new drug: hypertrichosis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old woman has gradual hirsutism since age 16, acne and periods every 2 to 3 months. There is no virilisation.",
      lead: "What is the most useful first blood test?",
      options: [
        { text: "Total testosterone with SHBG", why: "Correct. Confirms androgen excess and screens for very high levels." },
        { text: "Dexamethasone suppression test", why: "Only if Cushing features are present.", errorType: "application" },
        { text: "Adrenal CT", why: "For a suspected tumour, not a gradual typical story.", errorType: "sequencing" },
        { text: "Karyotype", why: "Not indicated for hirsutism with irregular periods.", errorType: "knowledge" },
        { text: "Serum cortisol at midnight", why: "A specialist Cushing test, not first-line here.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Testosterone with SHBG shows androgen excess and a very high level would redirect the work-up; add tests for other causes of irregular periods.",
      rule: "Hirsute: start with testosterone and SHBG.",
    },
    q5: {
      kind: "management",
      stem: "A 26-year-old woman with PCOS is distressed by hirsutism. She does not want to conceive, has a body mass index of 24 kg/m2 and no contraindication to oestrogen.",
      lead: "What is the most appropriate first-line medical treatment?",
      options: [
        { text: "Combined hormonal contraception", why: "Correct. Suppresses ovarian androgen and raises SHBG; also regulates bleeding." },
        { text: "Spironolactone alone", why: "Second-line and needs reliable contraception because of fetal risk.", errorType: "sequencing" },
        { text: "Metformin alone", why: "Modest effect on hirsutism; not first-line for hair.", errorType: "application" },
        { text: "Clomifene", why: "Used for ovulation induction when trying to conceive.", errorType: "application" },
        { text: "Testosterone gel", why: "Would worsen hirsutism.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "The combined pill lowers ovarian androgen output and raises SHBG; effects on hair take months, so combine with cosmetic measures.",
      rule: "PCOS hair: the combined pill first.",
    },
  },
  levels: {
    "Androgens convert vellus to terminal hair in sensitive follicles": { beginner: "Hormones make fine hair thick" },
    "Ovarian androgen excess with insulin resistance (PCOS)": { beginner: "Ovaries make too much male hormone" },
    "Adrenal androgen excess (non-classic CAH, Cushing syndrome)": { beginner: "Adrenal glands make too much" },
    "Androgen-secreting ovarian or adrenal tumour": { beginner: "A hormone-making growth" },
    "Androgen-independent hair growth (hypertrichosis)": { beginner: "Hair grows everywhere for other reasons" },
    "Male-pattern terminal hair, acne and irregular periods": { beginner: "Hair on face, spots, irregular periods" },
    "Virilisation: clitoromegaly, deep voice, balding, muscle bulk": { beginner: "Strong male-type changes" },
    "Testosterone with SHBG, then targeted hormone tests": { beginner: "Blood test for male hormone" },
    "Metabolic disease, missed tumour and psychological distress": { beginner: "Diabetes risk, missed growths, upset" },
  },
  enquiry: {
    opening: "Two women with the same testosterone level can have very different amounts of body hair.",
    questions: [
      {
        question: "Why does hirsutism correlate so poorly with blood androgen levels?",
        status: "established",
        answer: {
          beginner: "Hair roots differ in how strongly they respond to the same hormone, partly because of family background.",
          student: "Local conversion of testosterone to dihydrotestosterone by 5-alpha-reductase and androgen receptor sensitivity differ between individuals and ethnic groups, and serum levels miss androgens made and used within the skin.",
          advanced: "Serum testosterone assays in women are also imprecise at low concentrations, and free androgen depends on SHBG. Variation in androgen receptor genes has been proposed to explain part of the sensitivity difference, but its size is not settled.",
        },
        discriminate: "Do markers of skin 5-alpha-reductase activity predict hirsutism better than serum testosterone?",
        limits: "Assay imprecision and subjective hair scoring limit studies.",
        claims: ["EDP-HIR-010"],
      },
    ],
  },
  sources: [S.cksHirsutism, S.ukGuidance, S.textbook],
  claims: [
    { id: "EDP-HIR-010", text: "Androgen action on hair follicles via dihydrotestosterone; hirsutism versus hypertrichosis; PCOS with insulin resistance and low SHBG; non-classic CAH; Cushing syndrome; androgen-secreting tumours and exogenous androgens; drug-induced hypertrichosis; virilisation; metabolic and endometrial risks of PCOS; variation in follicle sensitivity. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EDP-HIR-001", text: "Hirsutism is excess terminal hair in androgen-dependent areas in women. PCOS causes over 70%; about half of mild cases have no cause; rarer causes are androgen-secreting tumours, adrenal hyperplasia, Cushing syndrome, acromegaly, hyperprolactinaemia, thyroid disease and drugs. Isolated local hair growth with a normal hirsutism score and no hyperandrogenic signs needs no tests unless it progresses; otherwise check total testosterone, and refer to endocrinology if above 4 nmol/L. Premenopausal women: weight loss, hair removal, eflornithine cream for facial hair (aged 19 and over) and a combined oral contraceptive if no contraindication; postmenopausal: cosmetic measures, eflornithine and weight loss. Refer urgently for features of an adrenal or ovarian tumour (sudden onset, rapid progression, virilisation, abdominal or pelvic mass); refer for other endocrine causes or if treatment fails after at least 6 months. Specialists may use anti-androgens (cyproterone, finasteride, spironolactone, flutamide), insulin sensitisers or GnRH analogues.", source: "nice-cks-hirsutism", locator: "Summary", review: "unreviewed" },
    { id: "EDP-HIR-020", text: "SHBG and free androgen index; pregnancy test, prolactin, thyroid function, LH and FSH; 17-hydroxyprogesterone; pelvic ultrasound; Cushing screening; DHEAS and imaging; contraception with anti-androgens; psychological support. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
