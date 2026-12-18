import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Infertility / subfertility (the couple approach: ovulatory, tubal, uterine, male and unexplained causes).
 * Teaching draft, not clinically reviewed. Fast pass: written from general UK teaching, not checked against
 * NICE or other UK guidance.
 */
export const infertilitySubfertility: TopicPage = {
  slug: "infertility-subfertility",
  vignette: {
    text:
      "A 31-year-old woman and her 33-year-old male partner have been trying for a baby for 14 months, having sex two or three times a week. Her periods come every 6 to 10 weeks and she has acne and excess facial hair. Her body mass index is 33 kg/m2. He smokes and has no medical problems. Neither has had children before.",
    question: "What is the most likely reason they have not conceived, and what must be checked in both partners before treatment?",
    reveal:
      "Subfertility, most likely from anovulation due to polycystic ovary syndrome (irregular cycles and features of androgen excess). Both partners need assessment at the same time: confirm ovulation status and hormones in her, a semen analysis in him, and tubal assessment before treatment that depends on open tubes. Weight loss, stopping smoking and folic acid come first, then ovulation induction, with IVF if that fails or another factor is found.",
  },
  summary: {
    beginner:
      "Subfertility means a couple has not managed to get pregnant after about a year of regular unprotected sex. The cause can be in either partner or both: the egg may not be released, the tubes may be blocked, the womb may have a problem, or the sperm may be low or weak. Sometimes no cause is found. Many couples conceive with help.",
    student:
      "Subfertility is failure to conceive after one year of regular unprotected vaginal intercourse; investigate sooner if the woman is 36 or older or there is a known cause. Causes: ovulatory disorders (polycystic ovary syndrome (PCOS), hypothalamic amenorrhoea, hyperprolactinaemia, thyroid disease, premature ovarian insufficiency), tubal damage (pelvic inflammatory disease, endometriosis, surgery), uterine factors (fibroids, polyps, adhesions), male factor (abnormal semen) and unexplained. Assess both partners together: mid-luteal progesterone to confirm ovulation, FSH and LH if cycles are irregular, prolactin and TFTs if indicated, semen analysis, chlamydia testing, and tubal patency (hysterosalpingography (HSG) or hysterosalpingo-contrast sonography). Lifestyle advice for both. Treatment by cause: ovulation induction, tubal surgery, intrauterine insemination or in vitro fertilisation (IVF), with intracytoplasmic sperm injection (ICSI) for severe male factor.",
    advanced:
      "Fecundability falls with female age because oocyte number and quality decline, which is why age changes thresholds for referral and success of IVF more than any other factor. Ovarian reserve tests (anti-Mullerian hormone, antral follicle count) predict response to stimulation, not natural fertility. Unexplained subfertility is a diagnosis of exclusion and still carries a meaningful chance of natural conception over time.",
  },
  normal: {
    beginner: "Each month an egg is released and travels down a tube. If sperm meet it there, the fertilised egg moves to the womb and implants.",
    student:
      "Pulsatile GnRH drives FSH and LH; a dominant follicle produces oestradiol, the LH surge triggers ovulation, and the corpus luteum secretes progesterone to prepare the endometrium. Fertilisation occurs in the fallopian tube within about a day of ovulation; sperm survive several days in the reproductive tract.",
    advanced: "Spermatogenesis takes about three months, so a semen analysis reflects conditions over the previous quarter and should be repeated after that interval if abnormal.",
  },
  keyPoints: [
    "Subfertility: no conception after one year of regular unprotected intercourse; sooner if the woman is 36 or older or a cause is known.",
    "Investigate both partners together.",
    "Mid-luteal progesterone (about 7 days before the expected period) confirms ovulation.",
    "Semen analysis; repeat after about three months if abnormal.",
    "Lifestyle for both: healthy weight, stop smoking, limit alcohol; folic acid for her.",
  ],
  mechanism: [
    {
      id: "factors",
      kind: "trigger",
      label: "Female age, ovulatory, tubal, uterine or male factors",
      why: {
        beginner: "Age, problems releasing eggs, blocked tubes, problems in the womb or with sperm.",
        student: "PCOS, hypothalamic causes, hyperprolactinaemia, premature ovarian insufficiency; pelvic inflammatory disease and endometriosis; fibroids and adhesions; testicular failure, varicocele, obstruction, drugs; smoking, obesity and alcohol in either partner.",
      },
      claims: ["GM-INF-010"],
    },
    {
      id: "anovulation",
      kind: "process",
      label: "No regular ovulation",
      from: [{ id: "factors", verb: "disrupt the hypothalamic-pituitary-ovarian axis, causing", type: "causes" }],
      why: {
        beginner: "Eggs are not released every month.",
        student: "PCOS (raised LH and androgens, insulin resistance), low GnRH from low weight or excess exercise, high prolactin suppressing GnRH, or failing ovaries with high FSH.",
      },
      claims: ["GM-INF-010"],
    },
    {
      id: "tubal",
      kind: "process",
      label: "Tubes blocked or damaged; pelvic adhesions",
      from: [{ id: "factors", verb: "after infection, endometriosis or surgery cause", type: "causes" }],
      why: {
        beginner: "Scarring stops the egg and sperm from meeting.",
        student: "Chlamydia and gonorrhoea cause salpingitis and tubal scarring; endometriosis distorts pelvic anatomy.",
      },
      claims: ["GM-INF-010"],
    },
    {
      id: "sperm",
      kind: "process",
      label: "Low count, poor motility or abnormal sperm",
      from: [{ id: "factors", verb: "in the male cause", type: "causes" }],
      why: {
        beginner: "Too few sperm, or sperm that do not swim well.",
        student: "Primary testicular failure (Klinefelter syndrome, cryptorchidism, chemotherapy), hypogonadotrophic hypogonadism, obstruction, anabolic steroids, heat, smoking and alcohol.",
      },
      claims: ["GM-INF-010"],
    },
    {
      id: "noconception",
      kind: "symptom",
      label: "No pregnancy after a year of trying",
      from: [
        { id: "anovulation", verb: "leads to", type: "causes" },
        { id: "tubal", verb: "leads to", type: "causes" },
        { id: "sperm", verb: "leads to", type: "causes" },
      ],
      why: {
        beginner: "Months pass without a pregnancy, which is often very distressing.",
        student: "Most couples having regular intercourse conceive within a year; failure triggers assessment of both partners.",
      },
      claims: ["GM-INF-001"],
    },
    {
      id: "cycle",
      kind: "sign",
      label: "Irregular periods, hirsutism, galactorrhoea, pelvic pain",
      from: [{ id: "anovulation", verb: "may show as", type: "reveals" }],
      why: {
        beginner: "Clues in the history point to the cause.",
        student: "Oligomenorrhoea and hirsutism suggest PCOS; galactorrhoea suggests hyperprolactinaemia; hot flushes and amenorrhoea suggest ovarian insufficiency; dysmenorrhoea and deep dyspareunia suggest endometriosis.",
      },
      claims: ["GM-INF-001"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Low mid-luteal progesterone, abnormal semen, blocked tubes",
      from: [
        { id: "anovulation", verb: "is shown by", type: "reveals" },
        { id: "sperm", verb: "is shown by", type: "reveals" },
      ],
      predict: "Her cycle is 35 days long. On which day should the progesterone be taken?",
      why: {
        beginner: "Blood tests show whether an egg was released; a sperm test and a tube test check the other parts.",
        student: "Progesterone is taken about 7 days before the expected period (day 21 of a 28-day cycle, day 28 of a 35-day cycle). Semen analysis against reference values; HSG or HyCoSy for tubal patency.",
      },
      claims: ["GM-INF-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Psychological distress; ectopic pregnancy; treatment risks",
      from: [
        { id: "noconception", verb: "causes", type: "causes" },
        { id: "tubal", verb: "raises the risk of", type: "risk" },
      ],
      why: {
        beginner: "Trying for a long time is stressful; damaged tubes can let a pregnancy grow in the wrong place.",
        student: "Anxiety, depression and relationship strain; tubal damage predisposes to ectopic pregnancy; fertility treatment risks ovarian hyperstimulation syndrome and multiple pregnancy.",
      },
      claims: ["GM-INF-010"],
    },
  ],
  mindMap: [
    { label: "Ovulatory", items: ["PCOS", "Hypothalamic amenorrhoea", "Hyperprolactinaemia", "Thyroid disease", "Premature ovarian insufficiency"] },
    { label: "Tubal and pelvic", items: ["Pelvic inflammatory disease", "Endometriosis", "Previous surgery or ectopic"] },
    { label: "Uterine", items: ["Fibroids", "Polyps", "Intrauterine adhesions", "Congenital anomalies"] },
    { label: "Male", items: ["Low count", "Poor motility", "Obstruction", "Hypogonadism", "Varicocele", "Anabolic steroids"] },
    { label: "Treatments", items: ["Lifestyle", "Ovulation induction", "Tubal surgery", "Intrauterine insemination", "IVF", "ICSI", "Donor gametes"] },
  ],
  presentation: {
    symptoms: [
      { text: "No pregnancy after a year of regular unprotected intercourse", node: "noconception", presents: ["infertility-subfertility-presentation"], claims: ["GM-INF-001"] },
      { text: "Irregular or absent periods", node: "cycle", presents: ["amenorrhoea", "abnormal-vaginal-bleeding"], claims: ["GM-INF-001"] },
      { text: "Painful periods, pelvic pain or deep pain during sex", node: "tubal", presents: ["dysmenorrhea", "pelvic-pain", "painful-sexual-intercourse"] },
      { text: "Erectile or ejaculatory problems", node: "sperm", presents: ["sexual-dysfunction"] },
      { text: "Anxiety or low mood", node: "harm", presents: ["feeling-anxious", "altered-mood"] },
    ],
    signs: [
      { text: "Hirsutism, acne, raised BMI", node: "cycle", presents: ["excess-hair", "weight-gain"] },
      { text: "Galactorrhoea", node: "cycle", presents: ["nipple-discharge"] },
      { text: "Small testes, varicocele or absent vas deferens", node: "sperm", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
    ],
    labs: [
      { text: "Low mid-luteal progesterone (anovulation)", node: "tests", claims: ["GM-INF-020"] },
      { text: "Abnormal semen analysis", node: "tests", claims: ["GM-INF-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination of both partners; mid-luteal serum progesterone",
        shows: {
          beginner: "A blood test in the second half of the cycle shows whether an egg was released.",
          student: "Take about 7 days before the expected period; a raised level confirms ovulation. With irregular cycles add FSH and LH; prolactin if galactorrhoea or a pituitary cause is suspected; TFTs if symptomatic.",
        },
        node: "tests",
        claims: ["GM-INF-020"],
      },
      { test: "Semen analysis", shows: "Volume, count, motility and morphology; repeat after about three months if abnormal, or sooner if severely abnormal.", node: "sperm", claims: ["GM-INF-020"] },
      { test: "Chlamydia testing; rubella immunity; cervical screening up to date", shows: "Treats infection before uterine instrumentation and prepares for pregnancy.", node: "tubal", claims: ["GM-INF-020"] },
    ],
    confirmatory: [
      { test: "Tubal patency: HSG or hysterosalpingo-contrast sonography (HyCoSy) if no known pelvic disease", shows: "Blocked or abnormal tubes; uterine cavity outline.", node: "tubal", claims: ["GM-INF-020"] },
      { test: "Pelvic ultrasound", shows: "Polycystic ovarian morphology, fibroids, endometriomas, hydrosalpinx; antral follicle count.", node: "anovulation", claims: ["GM-INF-020"] },
    ],
    definitive: [
      { test: "Laparoscopy and dye test when pelvic disease (endometriosis, previous infection) is suspected", shows: "Tubal patency with direct view of adhesions and endometriosis, which can be treated at the same time.", node: "tubal", claims: ["GM-INF-020"] },
      { test: "Male: FSH, LH, testosterone, karyotype and genetic tests for severe male factor", shows: "Separates testicular failure, hypogonadotrophic hypogonadism and obstruction.", node: "sperm", claims: ["GM-INF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Lifestyle for both partners: healthy weight, stop smoking, limit alcohol, avoid recreational drugs and anabolic steroids, regular intercourse every two to three days; folic acid before conception for her; psychological support", claims: ["GM-INF-020"] },
    ],
    firstLine: [
      { action: "Anovulatory PCOS: weight loss if raised BMI, then ovulation induction (for example letrozole or clomifene) with ultrasound monitoring; second line gonadotrophins or laparoscopic ovarian drilling", claims: ["GM-INF-020"] },
      { action: "Treat specific causes: dopamine agonist for hyperprolactinaemia, correct thyroid disease, restore weight in hypothalamic amenorrhoea (pulsatile GnRH or gonadotrophins if needed)", claims: ["GM-INF-020"] },
    ],
    definitive: [
      { action: "Tubal disease: tubal surgery in selected cases or IVF; remove or occlude a hydrosalpinx before IVF", claims: ["GM-INF-020"] },
      { action: "Male factor: treat reversible causes; ICSI for severe abnormalities; surgical sperm retrieval for obstruction; donor sperm as an option", claims: ["GM-INF-020"] },
      { action: "Unexplained subfertility: continue trying, then IVF if not pregnant after about two years in total", claims: ["GM-INF-020"] },
    ],
    escalation: [
      { action: "Early specialist referral: woman 36 or older, amenorrhoea, known tubal or pelvic disease, previous cancer treatment, or known male factor; fertility preservation before gonadotoxic treatment", claims: ["GM-INF-020"] },
      { action: "Monitor for treatment complications: ovarian hyperstimulation syndrome (abdominal pain, distension, breathlessness after stimulation), multiple pregnancy, ectopic pregnancy", claims: ["GM-INF-020"] },
    ],
  },
  reasoning: [
    { answer: "Conception needs ovulation, open tubes, a receptive uterus and adequate sperm, timed together." },
    { answer: "One or more steps fail: anovulation, tubal damage, uterine abnormality, poor semen, or female age reducing egg quality." },
    { answer: "No pregnancy after a year; distress; higher risk of ectopic pregnancy with tubal disease." },
    { answer: "Usually only failure to conceive; clues from irregular cycles, hirsutism, galactorrhoea, pelvic pain or male history." },
    { answer: "Causes to separate: PCOS, hypothalamic, prolactin, thyroid, ovarian insufficiency, tubal, endometriosis, fibroids, male factor, unexplained; also infrequent intercourse or sexual dysfunction." },
    { answer: "After treatment: ovarian hyperstimulation syndrome, ectopic pregnancy; also a pituitary tumour with visual field loss in hyperprolactinaemia." },
    { answer: "Investigate both partners at once, correct lifestyle and reversible causes, then match treatment to the failed step." },
    { answer: "Female age 36 or older, a known cause or severe male factor speeds referral and favours IVF or ICSI." },
  ],
  twist: {
    change: "The same woman's cycles are regular and her progesterone confirms ovulation, but she had pelvic inflammatory disease at 22 and an HSG shows both tubes blocked.",
    consequence: "Tubal factor, not anovulation: ovulation induction will not help. The route is IVF (or tubal surgery in selected cases), and any future pregnancy carries a higher risk of ectopic implantation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how polycystic ovary syndrome leads to subfertility.",
      prompt: "Link insulin, LH and androgens to the follicle.",
      keyPoints: ["Insulin resistance and hyperinsulinaemia", "Raised LH", "Ovarian androgen excess", "Follicles arrest before dominance", "No regular ovulation"],
      model: "In PCOS, insulin resistance with high insulin and raised LH stimulate ovarian theca cells to produce excess androgen. Follicles start to develop but arrest before one becomes dominant, so ovulation is infrequent or absent. Without regular ovulation there are few chances to conceive.",
      rule: "PCOS subfertility is anovulation.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with a regular 32-day cycle is to have a blood test to confirm ovulation.",
      prompt: "When should it be taken, and what is measured?",
      keyPoints: ["Progesterone", "Mid-luteal phase", "About 7 days before the next period", "Day 25 of a 32-day cycle"],
      model: "Serum progesterone about 7 days before the expected period, which is day 25 in a 32-day cycle. A raised level confirms ovulation.",
      answerLabel: "Day 25 progesterone",
      rule: "Progesterone seven days before the period.",
    },
    q3: {
      kind: "investigation",
      stem: "A couple have not conceived after 13 months. She has regular cycles with confirmed ovulation and no history of pelvic disease.",
      lead: "Which test should be done in her partner?",
      options: [
        { text: "Semen analysis", why: "Correct. Male factor contributes in many couples; assess both partners together." },
        { text: "Testicular biopsy", why: "Only in specialist work-up of azoospermia.", errorType: "sequencing" },
        { text: "Serum testosterone alone", why: "Does not assess sperm; secondary test if semen is abnormal.", errorType: "discrimination" },
        { text: "No test until her tubes are checked", why: "Both partners should be investigated at the same time.", errorType: "sequencing" },
        { text: "Karyotype", why: "Reserved for severe male factor.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Semen analysis is a core first test; if abnormal, repeat after about three months.",
      rule: "Always test both partners.",
    },
    q4: {
      kind: "management",
      stem: "A 28-year-old with PCOS and a BMI of 34 kg/m2 has oligomenorrhoea and has not conceived after 18 months. Her partner's semen analysis and her tubal test are normal.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Weight loss support, then ovulation induction with ultrasound monitoring", why: "Correct. Weight loss can restore ovulation and improves response and pregnancy safety." },
        { text: "IVF straight away", why: "Not first line for anovulatory PCOS with open tubes and normal semen.", errorType: "sequencing" },
        { text: "Laparoscopic ovarian drilling as first treatment", why: "Second line after failed ovulation induction.", errorType: "sequencing" },
        { text: "Combined oral contraceptive", why: "Regulates bleeding but prevents ovulation.", errorType: "application" },
        { text: "Intrauterine insemination", why: "Does not treat anovulation.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "In anovulatory PCOS correct weight if raised, then induce ovulation; escalate to gonadotrophins, drilling or IVF if this fails.",
      rule: "Anovulation: induce ovulation.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 30-year-old has amenorrhoea and subfertility. FSH and LH are low, oestradiol is low and prolactin is normal. She runs long distances and her BMI is 17 kg/m2.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Hypothalamic amenorrhoea", why: "Correct. Low weight and exercise suppress GnRH, giving low gonadotrophins." },
        { text: "Premature ovarian insufficiency", why: "Would show high FSH.", errorType: "reading" },
        { text: "Polycystic ovary syndrome", why: "Usually normal or raised LH and normal oestrogen.", errorType: "discrimination" },
        { text: "Hyperprolactinaemia", why: "Prolactin is normal.", errorType: "reading" },
        { text: "Tubal blockage", why: "Does not cause amenorrhoea.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Low FSH and LH with low oestrogen points to a hypothalamic or pituitary cause; high FSH points to ovarian failure.",
      rule: "Low FSH: brain. High FSH: ovary.",
    },
  },
  levels: {
    "Female age, ovulatory, tubal, uterine or male factors": { beginner: "Age, eggs, tubes, womb or sperm" },
    "No regular ovulation": { beginner: "Eggs are not released" },
    "Tubes blocked or damaged; pelvic adhesions": { beginner: "Blocked tubes" },
    "Low count, poor motility or abnormal sperm": { beginner: "Fewer or weaker sperm" },
    "No pregnancy after a year of trying": { beginner: "No pregnancy after a year" },
    "Irregular periods, hirsutism, galactorrhoea, pelvic pain": { beginner: "Clues in the body" },
    "Low mid-luteal progesterone, abnormal semen, blocked tubes": { beginner: "Tests show the cause" },
    "Psychological distress; ectopic pregnancy; treatment risks": { beginner: "Stress and other risks" },
  },
  enquiry: {
    opening: "About a quarter of couples investigated for subfertility have no cause found, yet many of them later conceive without treatment.",
    questions: [
      {
        question: "What lies behind 'unexplained' subfertility?",
        status: "unknown",
        answer: {
          beginner: "Standard tests check the main steps but cannot see everything, such as how well an egg and sperm work together.",
          student: "Routine tests confirm ovulation, open tubes and semen numbers, but not egg quality, sperm function, fertilisation, embryo development or implantation. Mild endometriosis and age-related decline in egg quality may contribute.",
          advanced: "Candidate explanations include sperm DNA fragmentation, subtle tubal dysfunction, endometrial receptivity and embryo aneuploidy; none has a validated test that changes outcomes in routine practice.",
        },
        discriminate: "Observing fertilisation and embryo development during IVF can reveal problems invisible to routine tests.",
        limits: "Definitions of unexplained subfertility vary with how extensively couples are tested.",
        claims: ["GM-INF-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-INF-001", text: "Definition of subfertility as failure to conceive after a year of regular unprotected intercourse and the clinical clues to its causes (oligomenorrhoea and hirsutism in PCOS, galactorrhoea in hyperprolactinaemia, dysmenorrhoea and deep dyspareunia in endometriosis). Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-INF-010", text: "Normal hypothalamic-pituitary-ovarian axis, ovulation, fertilisation and spermatogenesis (about three months); causes of ovulatory, tubal, uterine and male factor subfertility; PCOS pathophysiology; gonadotrophin patterns separating hypothalamic from ovarian failure; effect of female age; ectopic pregnancy risk with tubal damage; psychological effects; possible explanations for unexplained subfertility. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-INF-020", text: "Investigation after one year, or sooner if the woman is 36 or older or there is a known cause; assessment of both partners; mid-luteal progesterone about 7 days before the expected period; FSH, LH, prolactin and TFTs when indicated; semen analysis repeated after about three months if abnormal; chlamydia testing and rubella immunity; HSG or HyCoSy if no known pelvic disease, laparoscopy and dye if suspected; lifestyle and folic acid; weight loss and ovulation induction in PCOS; cause-specific treatment; tubal surgery or IVF for tubal disease; ICSI for severe male factor; IVF for unexplained subfertility after about two years; monitoring for ovarian hyperstimulation syndrome and multiple pregnancy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
