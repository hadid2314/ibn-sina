import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Polyendocrine metabolic ovarian syndrome (PMOS), the content map's name for the condition long taught as
 * polycystic ovary syndrome (PCOS). Teaching draft, not clinically reviewed. Written from general UK teaching
 * on the fast pass; investigation and management are not yet checked against NICE or other UK guidance.
 */
export const polyendocrineMetabolicOvarianSyndromePmos: TopicPage = {
  slug: "polyendocrine-metabolic-ovarian-syndrome-pmos",
  vignette: {
    text:
      "A 24-year-old woman has had only four periods in the past year; they have been irregular since her teens. She has coarse dark hair on her chin and lower abdomen, persistent acne and has gained weight steadily. Her body mass index is 33 kg/m2 and there is dark, velvety skin in her armpits. A pregnancy test is negative. Prolactin and thyroid function are normal; total testosterone is slightly raised and sex hormone-binding globulin is low.",
    question: "How can one process explain infrequent periods, excess hair and the skin change in her armpits?",
    reveal:
      "Polyendocrine metabolic ovarian syndrome, long known as polycystic ovary syndrome. Insulin resistance raises insulin, which drives the ovary to make androgens and lowers the liver's binding protein, so more free testosterone circulates. Androgens cause the hair and acne and stall follicles before ovulation, so periods are infrequent. The velvety skin is acanthosis nigricans, a marker of high insulin. Care covers cycle control with protection of the womb lining, hair and skin, metabolic risk and, when wanted, fertility.",
  },
  summary: {
    beginner:
      "This is a common hormone condition in which the ovaries make more male-type hormone than usual and often do not release an egg each month. Periods become infrequent, and there may be extra hair, acne and difficulty getting pregnant. It is linked to the body responding poorly to insulin, which raises the risk of diabetes. Healthy weight, hormonal treatment and fertility treatment all help.",
    student:
      "Polyendocrine metabolic ovarian syndrome (PMOS) is the newer name for polycystic ovary syndrome (PCOS). Diagnosis needs two of three features after other causes are excluded: infrequent or absent ovulation (oligomenorrhoea or amenorrhoea), clinical or biochemical hyperandrogenism (hirsutism, acne, raised free androgen index), and polycystic ovarian morphology on ultrasound. Typical bloods: normal or mildly raised testosterone, low sex hormone-binding globulin (SHBG), sometimes a raised luteinising hormone (LH) to follicle-stimulating hormone (FSH) ratio. Exclude pregnancy, thyroid disease, hyperprolactinaemia, non-classical congenital adrenal hyperplasia, Cushing syndrome and androgen-secreting tumours. Manage by goal: lifestyle and weight; combined hormonal contraception for cycles and hirsutism; regular progestogen-induced bleeds or a levonorgestrel intrauterine device to protect the endometrium; ovulation induction (letrozole or clomifene) for fertility; screening for diabetes and cardiovascular risk.",
    advanced:
      "The syndrome is a heterogeneous endpoint, not one disease: lean women with normal insulin sensitivity can meet the criteria, the ovarian 'cysts' are arrested antral follicles and are neither necessary nor sufficient, and polycystic morphology is common in healthy young women. Ovarian theca cells remain insulin sensitive while muscle and fat are resistant, which is why hyperinsulinaemia amplifies androgen production. Anti-Mullerian hormone reflects the follicle pool and is increasingly used in adults in place of ultrasound.",
  },
  normal: {
    beginner:
      "Each month the brain signals the ovary to ripen one egg. The ovary releases it, then makes progesterone. If no pregnancy follows, progesterone falls and the womb lining is shed as a period.",
    student:
      "Pulsatile gonadotrophin-releasing hormone drives LH and FSH. LH stimulates theca cells to make androgens; FSH drives granulosa cells to convert them to oestradiol and selects a dominant follicle. Ovulation forms a corpus luteum, and progesterone withdrawal sheds the endometrium. SHBG from the liver binds testosterone and limits its free fraction.",
    advanced:
      "Insulin acts as a co-gonadotrophin on theca cells and suppresses hepatic SHBG synthesis; follicle selection depends on a narrow FSH window that is easily disturbed by a high local androgen and anti-Mullerian hormone environment.",
  },
  keyPoints: [
    "Two of three: ovulatory dysfunction, hyperandrogenism, polycystic ovarian morphology, with other causes excluded.",
    "Insulin resistance and androgen excess reinforce each other.",
    "Infrequent bleeds mean unopposed oestrogen: protect the endometrium.",
    "Rapid virilisation or a very high testosterone suggests a tumour, not this syndrome.",
    "Treat by the woman's goal: cycles, hair and skin, fertility, metabolic health.",
    "Screen for type 2 diabetes, cardiovascular risk, sleep apnoea and low mood.",
  ],
  mechanism: [
    {
      id: "predisposition",
      kind: "trigger",
      label: "Genetic predisposition, weight gain, insulin resistance",
      why: {
        beginner: "It runs in families and is brought out or made worse by weight gain, which makes the body respond less well to insulin.",
        student: "Polygenic susceptibility with an intrinsic tendency of theca cells to overproduce androgens; obesity worsens insulin resistance but is not required.",
      },
      claims: ["GYN-PMOS-010"],
    },
    {
      id: "insulin",
      kind: "process",
      label: "Hyperinsulinaemia",
      from: [{ id: "predisposition", verb: "forces the pancreas into", type: "causes" }],
      why: {
        beginner: "Because muscle and fat respond poorly, the body makes extra insulin to keep blood sugar normal.",
        student: "Compensatory hyperinsulinaemia. The ovary and liver remain responsive to insulin even though muscle and fat are resistant.",
      },
      claims: ["GYN-PMOS-010"],
    },
    {
      id: "androgens",
      kind: "process",
      label: "Ovarian androgen excess, low SHBG",
      from: [
        { id: "insulin", verb: "stimulates theca cells and lowers SHBG, giving", type: "causes" },
        { id: "predisposition", verb: "with raised LH drive adds to", type: "causes" },
      ],
      predict: "Total testosterone is often normal. If the binding protein falls, what happens to the active fraction?",
      why: {
        beginner: "Insulin pushes the ovary to make more male-type hormone and lowers the protein that normally mops it up, so more is active.",
        student: "Insulin and LH act together on theca cells; low SHBG raises free testosterone, so the free androgen index is raised even when total testosterone is normal.",
      },
      claims: ["GYN-PMOS-010"],
    },
    {
      id: "arrest",
      kind: "process",
      label: "Follicular arrest and anovulation",
      from: [{ id: "androgens", verb: "disturbs follicle selection, causing", type: "causes" }],
      why: {
        beginner: "Many small egg sacs start to grow but none matures, so no egg is released.",
        student: "Excess androgen and anti-Mullerian hormone with relatively low FSH stall follicles at the small antral stage: the 'string of pearls' on ultrasound.",
      },
      claims: ["GYN-PMOS-010"],
    },
    {
      id: "periods",
      kind: "symptom",
      label: "Oligomenorrhoea and subfertility",
      from: [{ id: "arrest", verb: "is experienced as", type: "causes" }],
      why: {
        beginner: "Without egg release there is no monthly progesterone fall, so periods are infrequent and conceiving is harder.",
        student: "No corpus luteum means no progesterone withdrawal bleed. Cycles are long and unpredictable; ovulation is infrequent rather than absent.",
      },
      claims: ["GYN-PMOS-010"],
    },
    {
      id: "hirsutism",
      kind: "sign",
      label: "Hirsutism, acne, acanthosis nigricans",
      from: [
        { id: "androgens", verb: "acts on hair follicles and sebaceous glands, causing", type: "causes" },
        { id: "insulin", verb: "thickens flexural skin, seen as", type: "causes" },
      ],
      why: {
        beginner: "Male-type hormone coarsens hair on the face and body and makes skin oilier. High insulin darkens and thickens skin in the folds.",
        student: "Terminal hair in a male pattern, acne and sometimes scalp hair thinning. Acanthosis nigricans marks hyperinsulinaemia. Clitoromegaly, voice change or rapid onset are not expected.",
      },
      claims: ["GYN-PMOS-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Raised free androgen index, low SHBG, raised LH:FSH",
      from: [{ id: "androgens", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "Blood tests show more active male-type hormone and less of its binding protein.",
        student: "Testosterone is normal or mildly raised. The LH:FSH ratio may be raised but is not part of the diagnosis. Prolactin, thyroid function and 17-hydroxyprogesterone exclude mimics.",
      },
      claims: ["GYN-PMOS-020"],
    },
    {
      id: "endometrium",
      kind: "complication",
      label: "Endometrial hyperplasia and cancer",
      from: [{ id: "arrest", verb: "leaves oestrogen unopposed, risking", type: "risk" }],
      why: {
        beginner: "The womb lining keeps being built up by oestrogen but is not shed, so over years it can overgrow.",
        student: "Chronic anovulation gives oestrogen without progesterone; adipose aromatisation adds oestrone. Hyperplasia can progress to endometrioid carcinoma.",
      },
      claims: ["GYN-PMOS-010"],
    },
    {
      id: "metabolic",
      kind: "complication",
      label: "Type 2 diabetes and cardiovascular risk",
      from: [{ id: "insulin", verb: "over years leads to", type: "risk" }],
      why: {
        beginner: "When the pancreas can no longer keep up, blood sugar rises. Blood fats and blood pressure also tend to be worse.",
        student: "Impaired glucose tolerance, type 2 diabetes, gestational diabetes, dyslipidaemia, hypertension, fatty liver and obstructive sleep apnoea are all more common.",
      },
      claims: ["GYN-PMOS-010"],
    },
  ],
  mindMap: [
    { label: "Diagnostic features", items: ["Infrequent or absent ovulation", "Clinical or biochemical hyperandrogenism", "Polycystic ovarian morphology", "Other causes excluded"] },
    { label: "Exclude", items: ["Pregnancy", "Thyroid disease", "Hyperprolactinaemia", "Non-classical congenital adrenal hyperplasia", "Cushing syndrome", "Androgen-secreting tumour"] },
    { label: "Cycle and endometrium", items: ["Combined hormonal contraception", "Cyclical progestogen", "Levonorgestrel intrauterine device"] },
    { label: "Hair and skin", items: ["Combined hormonal contraception", "Hair removal", "Topical eflornithine", "Specialist anti-androgens"] },
    { label: "Fertility", items: ["Weight loss", "Letrozole or clomifene", "Metformin", "Gonadotrophins", "Laparoscopic ovarian drilling", "In vitro fertilisation"] },
    { label: "Long-term risks", items: ["Type 2 diabetes", "Cardiovascular disease", "Endometrial cancer", "Sleep apnoea", "Depression and anxiety"] },
  ],
  presentation: {
    symptoms: [
      { text: "Infrequent, irregular or absent periods since adolescence", node: "periods", presents: ["amenorrhoea"] },
      { text: "Difficulty conceiving", node: "periods", presents: ["infertility-subfertility-presentation"] },
      { text: "Excess facial and body hair, acne, thinning scalp hair", node: "hirsutism", presents: ["excess-hair", "hair-loss"] },
      { text: "Weight gain, often central", node: "predisposition", presents: ["weight-gain"] },
      { text: "Low mood, anxiety and poor body image", node: "hirsutism", presents: ["altered-mood"] },
      { text: "Heavy, prolonged or erratic bleeding after long gaps", node: "endometrium", presents: ["abnormal-vaginal-bleeding"] },
    ],
    signs: [
      { text: "Male-pattern terminal hair (chin, upper lip, chest, lower abdomen)", node: "hirsutism" },
      { text: "Acanthosis nigricans in the axillae and neck", node: "hirsutism" },
      { text: "Raised body mass index and waist circumference; raised blood pressure", node: "metabolic" },
      { text: "Virilisation (clitoromegaly, deep voice, rapid onset) points away from this diagnosis", node: "androgens" },
    ],
    labs: [
      { text: "Testosterone normal or mildly raised; low SHBG; raised free androgen index", node: "bloods", claims: ["GYN-PMOS-020"] },
      { text: "LH:FSH ratio may be raised; prolactin normal or slightly raised", node: "bloods" },
      { text: "Raised HbA1c or impaired glucose tolerance in some", node: "metabolic", claims: ["GYN-PMOS-020"] },
    ],
  },
  investigations: {
    initial: [
      { test: "Pregnancy test", shows: "Pregnancy is the commonest cause of missed periods and must be excluded first.", node: "periods", claims: ["GYN-PMOS-020"] },
      {
        test: "Total testosterone, SHBG and free androgen index",
        shows: {
          beginner: "Shows whether active male-type hormone is raised.",
          student: "Biochemical hyperandrogenism. A markedly raised testosterone needs investigation for an adrenal or ovarian tumour.",
        },
        node: "bloods",
        claims: ["GYN-PMOS-001", "GYN-PMOS-020"],
      },
      { test: "LH, FSH, prolactin, thyroid-stimulating hormone; 17-hydroxyprogesterone if indicated", shows: "Excludes premature ovarian insufficiency, hyperprolactinaemia, thyroid disease and non-classical congenital adrenal hyperplasia.", node: "bloods", claims: ["GYN-PMOS-001", "GYN-PMOS-020"] },
    ],
    confirmatory: [
      { test: "Pelvic ultrasound (transvaginal where acceptable)", shows: "20 or more follicles in at least one ovary. Not used in adolescents; not needed if the other two criteria are met, and unreliable in the years soon after menarche.", node: "arrest", claims: ["GYN-PMOS-001"] },
      { test: "HbA1c or oral glucose tolerance test; lipid profile; blood pressure", shows: "Baseline metabolic risk, repeated at intervals.", node: "metabolic", claims: ["GYN-PMOS-020"] },
    ],
    definitive: [
      { test: "Endometrial assessment: ultrasound for thickness, then sampling if thickened or bleeding is abnormal", shows: "Hyperplasia or carcinoma in women with prolonged amenorrhoea or abnormal bleeding.", node: "endometrium", claims: ["GYN-PMOS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exclude pregnancy and red flags for another cause: rapid onset, virilisation, very high testosterone, features of Cushing syndrome", claims: ["GYN-PMOS-020"] },
    ],
    firstLine: [
      { action: "Lifestyle support: diet, physical activity and weight loss where body mass index is raised; even modest loss can restore ovulation and improve insulin sensitivity", claims: ["GYN-PMOS-001", "GYN-PMOS-020"] },
      { action: "Not seeking pregnancy: combined hormonal contraception regulates bleeding, raises SHBG and improves hirsutism and acne", claims: ["GYN-PMOS-020"] },
      {
        action: "Protect the endometrium if bleeds are infrequent: combined hormonal contraception, a cyclical progestogen to induce a withdrawal bleed at least every three months, or a levonorgestrel intrauterine device",
        claims: ["GYN-PMOS-020"],
      },
    ],
    definitive: [
      { action: "Hirsutism: cosmetic hair removal, topical eflornithine for facial hair, combined hormonal contraception; anti-androgens such as spironolactone under specialist advice with reliable contraception", claims: ["GYN-PMOS-020"] },
      { action: "Seeking pregnancy: optimise weight, then ovulation induction with letrozole or clomifene in a fertility clinic; metformin may be added", claims: ["GYN-PMOS-020"] },
      { action: "Long-term: periodic screening for diabetes and cardiovascular risk; ask about sleep apnoea, mood and eating; metformin for metabolic features under specialist guidance", claims: ["GYN-PMOS-001", "GYN-PMOS-020"] },
    ],
    escalation: [
      { action: "Ovulation not achieved with oral agents: gonadotrophins with ultrasound monitoring, laparoscopic ovarian drilling or in vitro fertilisation, with care to avoid ovarian hyperstimulation and multiple pregnancy", claims: ["GYN-PMOS-020"] },
      { action: "Suspected tumour, Cushing syndrome or congenital adrenal hyperplasia: refer to endocrinology", claims: ["GYN-PMOS-020"] },
    ],
  },
  reasoning: [
    { answer: "LH drives thecal androgen, FSH converts it to oestradiol and selects one follicle; ovulation gives progesterone, whose fall brings a period." },
    { answer: "Insulin resistance and an intrinsic thecal tendency raise ovarian androgens and lower SHBG; follicles stall and ovulation fails." },
    { answer: "Unopposed oestrogen acts on the endometrium, androgens act on skin and hair, and hyperinsulinaemia progresses towards diabetes." },
    { answer: "Irregular periods from adolescence with hirsutism or acne, often with weight gain and subfertility." },
    { answer: "Pregnancy, thyroid disease, hyperprolactinaemia, hypothalamic amenorrhoea, premature ovarian insufficiency, congenital adrenal hyperplasia, Cushing syndrome, androgen-secreting tumour." },
    { answer: "Rapid onset or virilisation, very high testosterone, and abnormal bleeding after prolonged amenorrhoea." },
    { answer: "There is no single cure: treat the feature that matters to the woman, always protect the endometrium and reduce metabolic risk." },
    { answer: "A wish for pregnancy switches treatment from hormonal suppression to ovulation induction; contraindications to oestrogen move cycle control to progestogens." },
  ],
  twist: {
    change: "The same woman's hair growth appeared over four months, her voice has deepened, and her testosterone is several times the upper limit of normal.",
    consequence: "This is virilisation, not the slow adolescent-onset picture of the syndrome. An androgen-secreting ovarian or adrenal tumour must be excluded urgently with imaging and specialist referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how insulin resistance leads to both hirsutism and infrequent periods.",
      prompt: "Which tissues stay sensitive to insulin?",
      keyPoints: ["Compensatory hyperinsulinaemia", "Insulin stimulates thecal androgen production with LH", "Insulin lowers hepatic SHBG, raising free testosterone", "Androgen excess arrests follicles, so no ovulation and no progesterone withdrawal"],
      model: "Resistance in muscle and fat raises insulin. The ovary and liver stay sensitive: insulin acts with LH on theca cells to increase androgen output and suppresses SHBG, so free testosterone rises and causes hirsutism. The androgen-rich environment stalls follicle development, ovulation fails, and without a corpus luteum there is no progesterone withdrawal bleed.",
      rule: "High insulin, high free androgen, stalled follicles.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old has had six periods a year since menarche, with acne and coarse hair on her chin. Pregnancy test, prolactin and thyroid function are normal. Free androgen index is raised. No ultrasound has been done.",
      prompt: "Can the diagnosis be made, and what is it?",
      keyPoints: ["Ovulatory dysfunction", "Hyperandrogenism", "Two of three criteria met", "Other causes excluded; ultrasound not required"],
      model: "Yes. She has ovulatory dysfunction and hyperandrogenism with mimics excluded, which meets two of the three criteria for polyendocrine metabolic ovarian syndrome (polycystic ovary syndrome). Ultrasound is not needed.",
      answerLabel: "Polyendocrine metabolic ovarian syndrome",
      rule: "Two of three is enough.",
    },
    q3: {
      kind: "management",
      stem: "A 28-year-old with the syndrome has had no period for seven months. She does not want to conceive and has no contraindication to any hormone. Pregnancy test is negative.",
      lead: "Why is she offered regular hormonal treatment?",
      options: [
        { text: "To oppose oestrogen and prevent endometrial hyperplasia", why: "Correct. Anovulation leaves oestrogen unopposed; progestogen exposure protects the endometrium." },
        { text: "To cure the underlying insulin resistance", why: "Hormonal contraception does not treat insulin resistance.", errorType: "mechanism" },
        { text: "To increase bone density", why: "Oestrogen is not deficient in this syndrome, unlike hypothalamic amenorrhoea.", errorType: "discrimination" },
        { text: "To shrink the ovarian cysts", why: "The follicles are not pathological cysts and need no treatment.", errorType: "knowledge" },
        { text: "To restore ovulation", why: "Combined contraception suppresses ovulation.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Long gaps between bleeds mean prolonged unopposed oestrogen; induce regular shedding or thin the lining with a progestogen.",
      rule: "No bleeds: protect the endometrium.",
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old with the syndrome and a body mass index of 27 kg/m2 has been trying to conceive for 18 months. Her partner's semen analysis is normal and her tubes are patent. She ovulates rarely.",
      lead: "Which treatment is most appropriate to induce ovulation?",
      options: [
        { text: "Letrozole", why: "Correct. An oral ovulation induction agent used first line, as is clomifene." },
        { text: "Combined oral contraceptive pill", why: "Regulates bleeding but prevents ovulation.", errorType: "application" },
        { text: "Spironolactone", why: "An anti-androgen that is contraindicated when trying to conceive.", errorType: "knowledge" },
        { text: "In vitro fertilisation straight away", why: "Reserved for failure of simpler ovulation induction.", errorType: "sequencing" },
        { text: "Cyclical norethisterone", why: "Induces bleeds without inducing ovulation.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Anovulatory subfertility is treated by oral ovulation induction after lifestyle optimisation, stepping up only if that fails.",
      rule: "Wants pregnancy: induce ovulation.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 26-year-old distance runner with a body mass index of 18 kg/m2 has had no periods for a year. She has no hirsutism or acne. LH, FSH and oestradiol are all low; prolactin is normal. Ultrasound shows multiple small follicles in both ovaries.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Functional hypothalamic amenorrhoea", why: "Correct. Low gonadotrophins and oestradiol with low weight and heavy exercise; multifollicular ovaries are common and do not make the diagnosis." },
        { text: "Polyendocrine metabolic ovarian syndrome", why: "Ultrasound appearance alone is one criterion, there is no hyperandrogenism and oestrogen is low.", errorType: "discrimination" },
        { text: "Premature ovarian insufficiency", why: "FSH would be high.", errorType: "reading" },
        { text: "Prolactinoma", why: "Prolactin is normal.", errorType: "reading" },
        { text: "Androgen-secreting tumour", why: "There are no androgenic features.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The syndrome is an oestrogen-replete, androgen-excess state. Low gonadotrophins and low oestradiol point to the hypothalamus.",
      rule: "Follicles on a scan are not a diagnosis.",
    },
  },
  levels: {
    "Genetic predisposition, weight gain, insulin resistance": { beginner: "Family tendency and poor response to insulin" },
    "Hyperinsulinaemia": { beginner: "The body makes extra insulin" },
    "Ovarian androgen excess, low SHBG": { beginner: "More active male-type hormone" },
    "Follicular arrest and anovulation": { beginner: "Eggs start to ripen but are not released" },
    "Oligomenorrhoea and subfertility": { beginner: "Few periods and harder to conceive" },
    "Hirsutism, acne, acanthosis nigricans": { beginner: "Extra hair, spots and dark skin folds" },
    "Raised free androgen index, low SHBG, raised LH:FSH": { beginner: "Blood tests show the hormone pattern" },
    "Endometrial hyperplasia and cancer": { beginner: "The womb lining can overgrow" },
    "Type 2 diabetes and cardiovascular risk": { beginner: "Higher risk of diabetes and heart disease" },
  },
  enquiry: {
    opening: "The condition was named after ovarian cysts that are not cysts and that many affected women do not have.",
    questions: [
      {
        question: "Which comes first: the insulin resistance or the androgen excess?",
        status: "debated",
        answer: {
          beginner: "Nobody is sure. Each makes the other worse, like a loop, and different women may enter the loop at different points.",
          student: "Hyperinsulinaemia increases ovarian androgen output and lowers SHBG; androgens in turn favour central fat and worsen insulin resistance. Lean women with the syndrome suggest a primary ovarian or neuroendocrine drive in some, while improvement with weight loss suggests a metabolic driver in others.",
          advanced: "Candidate primary defects include intrinsic thecal steroidogenic overactivity, rapid gonadotrophin-releasing hormone pulsatility favouring LH, and post-receptor insulin signalling defects. Genetic studies point to several pathways, supporting the view that the label covers distinct subtypes with a shared final picture, which is part of the reasoning behind renaming it.",
        },
        discriminate: "If insulin resistance were primary, lowering insulin should normalise androgens in most women; if ovarian, androgens should stay high despite normal insulin.",
        limits: "Most studies are cross-sectional and use differing diagnostic criteria, so cause and effect are hard to separate.",
        claims: ["GYN-PMOS-010"],
      },
    ],
  },
  sources: [S.cksPCOS, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-PMOS-010", text: "Insulin resistance and compensatory hyperinsulinaemia, thecal androgen excess with LH, low SHBG and raised free androgen, follicular arrest and anovulation, unopposed oestrogen and endometrial risk, metabolic complications, clinical features, and the heterogeneity of the syndrome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-PMOS-001", text: "PCOS combines hyperandrogenism, ovulatory dysfunction and polycystic ovarian morphology. Complications: infertility, cardiovascular disease, impaired glucose tolerance and type 2 diabetes, sleep apnoea, anxiety and depression, pregnancy complications, endometrial cancer and fatty liver. Investigations: free androgen index; LH, FSH, prolactin and TSH to exclude other causes of oligo- or amenorrhoea; ultrasound in adults unless the diagnosis is clear clinically and biochemically (polycystic ovaries are 20 or more follicles in at least one ovary), but not in adolescents. Adults: diagnose with two of hyperandrogenism, ovulatory dysfunction and polycystic morphology after excluding other causes; adolescents need both hyperandrogenism and irregular cycles, and those not meeting criteria are reassessed by 8 years after menarche. Management: treat features, screen cardiovascular risk, advise healthy lifestyle and weight loss where appropriate, and assess for complications.", source: "nice-cks-polycystic-ovary-syndrome", locator: "CKS Polycystic ovary syndrome: Summary", review: "unreviewed" },
    { id: "GYN-PMOS-020", text: "Pregnancy test and red flags for androgen-secreting tumours; 17-hydroxyprogesterone; endometrial assessment; combined hormonal contraception and progestogen withdrawal bleeds; hirsutism treatments; ovulation induction with letrozole or clomifene and metformin; gonadotrophins, drilling and IVF; endocrine referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
