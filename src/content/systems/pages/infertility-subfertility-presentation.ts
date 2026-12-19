import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Infertility and subfertility: what natural conception requires (ovulation, sperm, patent tubes, a receptive
 * uterus, timed intercourse) and how ovulatory, tubal, uterine and male factors prevent it; initial assessment of
 * both partners. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const infertilitySubfertilityPresentation: TopicPage = {
  slug: "infertility-subfertility-presentation",
  vignette: {
    text:
      "A couple come to their GP after 18 months of regular unprotected sex without a pregnancy. She is 32, with periods every 35 to 60 days since her teens, acne and excess facial hair, and a body mass index of 31. He is 34, well, and has never had a semen test. Neither has children.",
    question: "What is the most likely reason for the delay, and how should the couple be assessed first?",
    reveal:
      "She probably has anovulatory cycles from polycystic ovary syndrome (PCOS): irregular long cycles with signs of excess androgen and raised weight. Without ovulation there is no egg to fertilise. But subfertility is a problem of the couple, and a male factor is present in a large share of cases, so both are assessed together: semen analysis for him; for her, hormone tests (follicle-stimulating hormone, luteinising hormone, testosterone, prolactin, thyroid function), and tests of tubal patency before ovulation induction. Weight loss can restore ovulation in PCOS.",
  },
  summary: {
    beginner:
      "Subfertility means a couple has not conceived after about a year of regular sex without contraception. Pregnancy needs an egg to be released, healthy sperm, open fallopian tubes and a womb ready for implantation. Problems with egg release, blocked tubes, sperm, or the womb are the main causes, and sometimes no cause is found. Both partners are checked.",
    student:
      "Offer assessment after 1 year of regular unprotected intercourse, or earlier if the woman is 36 or older or there is a known cause (amenorrhoea, previous pelvic inflammatory disease (PID), chemotherapy, undescended testes). Main causes: male factor, ovulatory disorders (PCOS, hypothalamic, hyperprolactinaemia, premature ovarian insufficiency), tubal damage (PID, endometriosis, surgery), uterine factors, and unexplained. First-line tests: semen analysis; mid-luteal progesterone to confirm ovulation in regular cycles; FSH, LH, prolactin, thyroid and testosterone in irregular cycles; chlamydia testing; tubal assessment by hysterosalpingography (HSG) or hysterosalpingo-contrast-sonography (HyCoSy), or laparoscopy if there is pelvic disease. Treatment matches the cause: ovulation induction, tubal surgery, assisted conception (intrauterine insemination, in vitro fertilisation (IVF) or intracytoplasmic sperm injection (ICSI)).",
    advanced:
      "Female age is the strongest single predictor of success, natural or assisted, because oocyte number and quality decline, especially from the mid-thirties. Ovarian reserve tests (anti-Mullerian hormone, antral follicle count) predict response to stimulation better than they predict natural conception. 'Unexplained' reflects the limits of current tests, not the absence of a cause.",
  },
  normal: {
    beginner: "Each month one egg is released and travels down a tube. If healthy sperm meet it there, the fertilised egg moves to the womb and settles in its lining.",
    student:
      "The mid-cycle LH surge triggers ovulation; the fimbriae capture the oocyte; fertilisation occurs in the ampulla of the fallopian tube within about a day; the embryo implants in a progesterone-primed secretory endometrium about a week later. Sperm production needs FSH (Sertoli cells) and LH-driven testosterone (Leydig cells) and takes about 3 months.",
    advanced: "Corpus luteum progesterone peaks about a week after ovulation, which is why a progesterone sample taken 7 days before the expected period confirms that ovulation happened.",
  },
  keyPoints: [
    "Investigate after 1 year of trying; sooner if the woman is 36 or over or a cause is known.",
    "Always assess both partners: semen analysis is a first-line test.",
    "Confirm ovulation with mid-luteal progesterone in regular cycles; irregular cycles suggest anovulation.",
    "Previous PID or endometriosis raises suspicion of tubal damage: test tubal patency.",
    "Female age is the strongest predictor of success; lifestyle (weight, smoking, alcohol) and folic acid matter.",
  ],
  mechanism: [
    {
      id: "conceive",
      kind: "trigger",
      label: "Conception needs ovulation, healthy sperm, patent tubes and a receptive endometrium",
      why: {
        beginner: "An egg, sperm, open tubes and a ready womb lining all have to come together at the right time.",
        student: "Regular intercourse through the fertile window, a released oocyte, adequate motile sperm, patent tubes with functioning fimbriae, and a receptive endometrium.",
      },
      claims: ["GYP-INF-010"],
    },
    {
      id: "ovul",
      kind: "process",
      label: "Ovulation fails (PCOS, hypothalamic, prolactin, thyroid, ovarian insufficiency)",
      from: [{ id: "conceive", verb: "fails when", type: "causes" }],
      predict: "Why does a mid-luteal progesterone test not help in a woman with cycles every 60 days?",
      why: {
        beginner: "If no egg is released there is nothing for sperm to fertilise.",
        student: "PCOS (raised LH and insulin drive androgen excess and follicle arrest), hypothalamic suppression (low weight, exercise), hyperprolactinaemia, thyroid disease, and premature ovarian insufficiency (high FSH).",
      },
      claims: ["GYP-INF-010"],
    },
    {
      id: "tube",
      kind: "process",
      label: "Tubes blocked or damaged (PID, endometriosis, surgery)",
      from: [{ id: "conceive", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Scarring from infection or endometriosis can block the tubes so the egg and sperm cannot meet.",
        student: "Chlamydia and gonorrhoea cause salpingitis, tubal occlusion and hydrosalpinx; endometriosis and previous pelvic surgery cause adhesions that distort tubo-ovarian anatomy.",
      },
      claims: ["GYP-INF-010"],
    },
    {
      id: "male",
      kind: "process",
      label: "Sperm too few, poorly motile or blocked (male factor)",
      from: [{ id: "conceive", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The man may make too few healthy sperm, or the sperm cannot get out.",
        student: "Testicular causes (varicocele, undescended testes, orchitis, Klinefelter syndrome, chemotherapy), hypogonadotrophic hypogonadism or anabolic steroid use, obstruction (vasectomy, congenital absence of the vas deferens in cystic fibrosis), erectile or ejaculatory problems, and heat, smoking and alcohol.",
      },
      claims: ["GYP-INF-010"],
    },
    {
      id: "uterus",
      kind: "process",
      label: "Implantation impaired by uterine cavity disease, or no cause found",
      from: [{ id: "conceive", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Growths or scarring inside the womb can stop an embryo settling; sometimes no cause can be found.",
        student: "Submucosal fibroids, polyps, intrauterine adhesions (Asherman syndrome) and congenital uterine anomalies. Unexplained subfertility is diagnosed when standard tests are normal.",
      },
      claims: ["GYP-INF-010"],
    },
    {
      id: "irreg",
      kind: "symptom",
      label: "Irregular or absent periods, or signs of androgen excess",
      from: [{ id: "ovul", verb: "shows as", type: "reveals" }],
      why: "Irregular or long cycles strongly suggest anovulation. Hirsutism and acne point to PCOS, galactorrhoea to hyperprolactinaemia, hot flushes to ovarian insufficiency, low BMI to hypothalamic causes.",
      claims: ["GYP-INF-010"],
    },
    {
      id: "prog",
      kind: "lab",
      label: "Low mid-luteal progesterone; abnormal FSH, LH, prolactin or androgens",
      from: [{ id: "ovul", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A blood test a week before the expected period shows whether an egg was released.",
        student: "Mid-luteal progesterone (about 7 days before the expected period) confirms ovulation in regular cycles. In irregular cycles, FSH and LH, prolactin, thyroid function and testosterone identify the cause.",
      },
      claims: ["GYP-INF-020"],
    },
    {
      id: "semen",
      kind: "lab",
      label: "Abnormal semen analysis: low count, motility or morphology, or azoospermia",
      from: [{ id: "male", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A sperm test counts the sperm and checks how well they swim.",
        student: "An abnormal result is repeated after an interval because sperm production takes about 3 months. Azoospermia with raised FSH suggests testicular failure; with normal FSH and normal testes, obstruction.",
      },
      claims: ["GYP-INF-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Ectopic pregnancy, ovarian hyperstimulation and psychological distress",
      from: [
        { id: "tube", verb: "raises the risk of", type: "risk" },
        { id: "ovul", verb: "under treatment risks", type: "risk" },
      ],
      why: "Damaged tubes increase the risk of ectopic pregnancy. Ovarian stimulation can cause ovarian hyperstimulation syndrome (fluid shift, ascites, thrombosis) and multiple pregnancy. Subfertility causes considerable stress for both partners.",
      claims: ["GYP-INF-010"],
    },
  ],
  mindMap: [
    { label: "Ovulatory", items: ["Polycystic ovary syndrome", "Hypothalamic amenorrhoea", "Hyperprolactinaemia", "Thyroid disease", "Premature ovarian insufficiency"] },
    { label: "Tubal and pelvic", items: ["Pelvic inflammatory disease", "Endometriosis", "Previous pelvic surgery", "Previous ectopic pregnancy"] },
    { label: "Uterine", items: ["Submucosal fibroids", "Polyps", "Asherman syndrome", "Congenital anomalies"] },
    { label: "Male", items: ["Varicocele", "Undescended testes", "Klinefelter syndrome", "Anabolic steroids", "Obstruction or vasectomy", "Erectile or ejaculatory dysfunction"] },
    { label: "Red flags and urgency", items: ["Woman 36 or older", "Amenorrhoea", "Known pelvic disease", "Previous cancer treatment", "Testicular mass"] },
    { label: "Key tests", items: ["Semen analysis", "Mid-luteal progesterone", "FSH, LH, prolactin, TSH, testosterone", "Chlamydia test", "HSG or HyCoSy", "Laparoscopy and dye", "Pelvic ultrasound"] },
  ],
  presentation: {
    symptoms: [
      { text: "No pregnancy after a year of regular unprotected sex", node: "conceive" },
      { text: "Irregular or absent periods", node: "irreg", presents: ["amenorrhoea"] },
      { text: "Excess hair and acne", node: "irreg", presents: ["excess-hair"] },
      { text: "Previous pelvic infection, painful periods or deep pain during sex", node: "tube", presents: ["dysmenorrhea", "painful-sexual-intercourse"] },
      { text: "Heavy periods or previous uterine surgery", node: "uterus", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Erectile or ejaculatory difficulty, testicular surgery, steroid use", node: "male", presents: ["sexual-dysfunction"] },
    ],
    signs: [
      { text: "High or low BMI; hirsutism; galactorrhoea", node: "irreg" },
      { text: "Fixed retroverted uterus or adnexal tenderness", node: "tube" },
      { text: "Small testes, varicocele, absent vas deferens, reduced secondary sexual characteristics", node: "male", presents: ["scrotal-testicular-pain-and-or-lump-swelling"] },
    ],
    labs: [
      { text: "Low mid-luteal progesterone", node: "prog", claims: ["GYP-INF-020"] },
      { text: "Raised LH and testosterone (PCOS); raised FSH (ovarian insufficiency); raised prolactin", node: "prog", claims: ["GYP-INF-020"] },
      { text: "Low count, poor motility or no sperm on semen analysis", node: "semen", claims: ["GYP-INF-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination of both partners; semen analysis",
        shows: {
          beginner: "Looks for clues in both partners, and checks the sperm.",
          student: "Duration, frequency of intercourse, menstrual history, previous pregnancies, PID, surgery, medicines, lifestyle. Repeat abnormal semen analysis after an interval.",
        },
        node: "semen",
        claims: ["GYP-INF-001"],
      },
      { test: "Mid-luteal progesterone (regular cycles); FSH, LH, prolactin, TSH and testosterone (irregular cycles)", shows: "Confirms ovulation or finds the cause of anovulation.", node: "prog", claims: ["GYP-INF-001"] },
      { test: "Chlamydia testing; cervical screening status", shows: "Treats infection before uterine instrumentation; up-to-date screening.", node: "tube", claims: ["GYP-INF-020"] },
    ],
    confirmatory: [
      { test: "Tubal patency: HSG or HyCoSy if no known pelvic disease; laparoscopy and dye if there is", shows: "Tubal blockage or hydrosalpinx; laparoscopy also shows endometriosis and adhesions.", node: "tube", claims: ["GYP-INF-020"] },
      { test: "Transvaginal pelvic ultrasound", shows: "Polycystic ovaries, fibroids, polyps, endometriomas.", node: "uterus", claims: ["GYP-INF-020"] },
    ],
    definitive: [
      { test: "Specialist tests: ovarian reserve (anti-Mullerian hormone, antral follicle count); male hormone profile, karyotype or cystic fibrosis testing if azoospermic", shows: "Guides assisted conception and identifies genetic causes.", node: "male", claims: ["GYP-INF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Positive pregnancy test with pain or bleeding after previous tubal disease, or abdominal distension and breathlessness after ovarian stimulation: same-day assessment for ectopic pregnancy or ovarian hyperstimulation", claims: ["GYP-INF-020"] },
    ],
    firstLine: [
      { action: "Advise both partners: regular intercourse every 2 to 3 days, stop smoking, limit alcohol, aim for a healthy weight, folic acid supplementation before conception, review medicines", claims: ["GYP-INF-001", "GYP-INF-020"] },
      { action: "Refer to fertility services after initial tests, or earlier if the woman is 36 or over or a cause is identified", claims: ["GYP-INF-001", "GYP-INF-020"] },
    ],
    definitive: [
      { action: "Anovulation: treat the cause (weight change, dopamine agonist for hyperprolactinaemia); ovulation induction in PCOS (for example letrozole or clomifene) with ultrasound monitoring", claims: ["GYP-INF-001", "GYP-INF-020"] },
      { action: "Tubal disease: tubal surgery in selected cases or IVF; hydrosalpinx removed before IVF", claims: ["GYP-INF-001", "GYP-INF-020"] },
      { action: "Male factor: treat reversible causes (stop anabolic steroids); intrauterine insemination, IVF or ICSI; surgical sperm retrieval for obstruction. Unexplained: IVF after a period of trying", claims: ["GYP-INF-001", "GYP-INF-020"] },
    ],
    escalation: [
      { action: "Specialist reproductive medicine for assisted conception; urology or andrology for male factor; psychological support and counselling throughout", claims: ["GYP-INF-020"] },
    ],
  },
  reasoning: [
    { answer: "Conception requires ovulation, adequate sperm, patent tubes, a receptive endometrium and intercourse in the fertile window." },
    { answer: "Anovulation, tubal damage, male factor, uterine cavity disease, or a combination, stops one of those steps; some cases remain unexplained." },
    { answer: "No pregnancy and distress; higher ectopic risk with tubal damage; treatment risks such as hyperstimulation and multiple pregnancy." },
    { answer: "Duration of trying, cycle regularity, PID or pelvic surgery, dysmenorrhoea and dyspareunia, male history, lifestyle and medicines." },
    { answer: "Common: male factor, ovulatory disorders (especially PCOS), unexplained, tubal damage. Less common: uterine factors. Most time-sensitive: female age and ovarian insufficiency." },
    { answer: "Woman 36 or older, amenorrhoea, known pelvic disease or previous PID, previous cancer treatment, testicular abnormalities." },
    { answer: "Assess both partners in parallel, optimise lifestyle, then treat the identified cause or move to assisted conception." },
    { answer: "Female age, ovarian reserve, tubal status and semen quality decide between ovulation induction, surgery, insemination, IVF and ICSI." },
  ],
  twist: {
    change: "The same couple's tests show regular ovulation after weight loss, patent tubes, and azoospermia in the man with small firm testes and raised FSH and LH.",
    consequence: "This points to primary testicular failure, possibly Klinefelter syndrome. He needs a karyotype and andrology referral; options include surgical sperm retrieval with ICSI or donor sperm.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why polycystic ovary syndrome causes subfertility.",
      prompt: "What do high LH and insulin do to ovarian follicles?",
      keyPoints: ["Raised LH and insulin", "Increased ovarian androgen production", "Follicles arrest before dominance", "No LH surge-triggered ovulation", "Irregular or absent ovulation"],
      model: "In PCOS, raised LH and insulin stimulate theca cells to make androgens. Local androgen excess arrests follicles at an early stage, so no dominant follicle forms and ovulation is irregular or absent. Without ovulation there is no oocyte to fertilise.",
      rule: "PCOS: many follicles, no egg.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman had an egg collection for IVF 5 days ago. She now has abdominal swelling, nausea, breathlessness and is passing little urine. Her abdomen is distended and her haematocrit is raised.",
      prompt: "What is the most likely diagnosis?",
      keyPoints: ["Recent ovarian stimulation", "Abdominal distension and ascites", "Breathlessness", "Oliguria and haemoconcentration", "Ovarian hyperstimulation syndrome"],
      model: "Severe ovarian hyperstimulation syndrome: increased vascular permeability shifts fluid into the abdomen and chest, causing haemoconcentration, oliguria and thrombosis risk. Admit, monitor fluid balance, give thromboprophylaxis and involve the fertility team.",
      answerLabel: "Ovarian hyperstimulation syndrome",
      rule: "After stimulation, swelling plus breathlessness plus oliguria: OHSS.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 33-year-old man's semen analysis shows no sperm on two samples. He has small, firm testes, sparse body hair, raised FSH and LH and low testosterone.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Primary testicular failure such as Klinefelter syndrome", why: "Correct. Raised gonadotrophins with low testosterone and small testes mean the testis itself has failed." },
        { text: "Obstruction of the vas deferens", why: "Testes and hormones are usually normal in obstruction.", errorType: "discrimination" },
        { text: "Anabolic steroid use", why: "Suppresses FSH and LH rather than raising them.", errorType: "mechanism" },
        { text: "Hypogonadotrophic hypogonadism", why: "FSH and LH would be low.", errorType: "reading" },
        { text: "Retrograde ejaculation", why: "Volume is low but testicular function and hormones are normal.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "High FSH and LH with low testosterone locate the problem in the testis (hypergonadotrophic hypogonadism).",
      rule: "High FSH, no sperm, small testes: testicular failure.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old woman with regular 28-day cycles has not conceived after 14 months. Her partner's semen analysis is normal.",
      lead: "Which test confirms that she is ovulating?",
      options: [
        { text: "Serum progesterone about 7 days before the expected period", why: "Correct. A raised mid-luteal progesterone shows a corpus luteum has formed." },
        { text: "Serum FSH on day 21", why: "FSH is measured in the early follicular phase and assesses ovarian reserve, not ovulation.", errorType: "knowledge" },
        { text: "Basal body temperature charts", why: "Unreliable and not recommended.", errorType: "knowledge" },
        { text: "Serum LH on day 2", why: "Does not confirm that ovulation occurred.", errorType: "knowledge" },
        { text: "Hysterosalpingography", why: "Tests tubal patency, not ovulation.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "In a 28-day cycle, progesterone on about day 21 reflects corpus luteum function after ovulation.",
      rule: "Ovulation check: progesterone a week before the period.",
    },
    q5: {
      kind: "management",
      stem: "A 29-year-old woman with PCOS and a BMI of 33 has anovulatory cycles. Her partner's semen analysis and her tubal patency tests are normal.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Support weight loss, then ovulation induction if ovulation does not return", why: "Correct. Modest weight loss can restore ovulation and improves the safety and success of induction." },
        { text: "Immediate IVF", why: "Ovulation induction comes first in anovulatory PCOS with patent tubes and normal semen.", errorType: "sequencing" },
        { text: "Laparoscopic ovarian drilling as first line", why: "A second-line option after medical induction fails.", errorType: "sequencing" },
        { text: "Combined oral contraceptive", why: "Prevents ovulation; it does not help conception.", errorType: "application" },
        { text: "Intracytoplasmic sperm injection", why: "For significant male factor.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Lifestyle and weight change come first; ovulation induction (for example letrozole or clomifene) follows if needed.",
      rule: "PCOS subfertility: weight, then induction.",
    },
  },
  levels: {
    "Conception needs ovulation, healthy sperm, patent tubes and a receptive endometrium": { beginner: "Egg, sperm, tubes and womb must work" },
    "Ovulation fails (PCOS, hypothalamic, prolactin, thyroid, ovarian insufficiency)": { beginner: "No egg is released" },
    "Tubes blocked or damaged (PID, endometriosis, surgery)": { beginner: "The tubes are blocked" },
    "Sperm too few, poorly motile or blocked (male factor)": { beginner: "A problem with sperm" },
    "Implantation impaired by uterine cavity disease, or no cause found": { beginner: "The womb, or no cause found" },
    "Irregular or absent periods, or signs of androgen excess": { beginner: "Irregular periods" },
    "Low mid-luteal progesterone; abnormal FSH, LH, prolactin or androgens": { beginner: "Hormone tests show no egg was released" },
    "Abnormal semen analysis: low count, motility or morphology, or azoospermia": { beginner: "The sperm test is abnormal" },
    "Ectopic pregnancy, ovarian hyperstimulation and psychological distress": { beginner: "Risks of the cause and of treatment" },
  },
  enquiry: {
    opening: "About one couple in several who are investigated has no cause found, yet many of them go on to conceive.",
    questions: [
      {
        question: "What explains 'unexplained' subfertility?",
        status: "unknown",
        answer: {
          beginner: "Standard tests check the main steps, but they cannot see everything, such as how well an egg and sperm actually work together.",
          student: "Proposed explanations include subtle problems with egg quality, sperm function not captured by semen analysis, tubal function despite patency, mild endometriosis and endometrial receptivity.",
          advanced: "Each proposed mechanism has some supporting evidence, but none explains most cases, and tests for them are not validated for routine use. The diagnosis may group several different problems together.",
        },
        discriminate: "Do markers of sperm DNA integrity or endometrial receptivity predict conception in unexplained subfertility beyond female age and duration?",
        limits: "Spontaneous conception still occurs, so untreated control groups are essential and often missing.",
        claims: ["GYP-INF-010"],
      },
    ],
  },
  sources: [S.ng257, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-INF-010", text: "Physiology of ovulation, fertilisation, implantation and spermatogenesis; mechanisms of ovulatory disorders including PCOS, tubal damage from PID and endometriosis, uterine factors, and male factors including testicular failure and obstruction; ectopic pregnancy risk, ovarian hyperstimulation syndrome and psychological effects; female age and ovarian reserve; unexplained subfertility. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-INF-001", text: "NICE NG257 (2026): over 80% of couples conceive within 1 year (woman under 40); intercourse every 2 to 3 days. Offer assessment of both partners after 1 year without a known cause; refer at presentation if the woman is 36 or over or there is a known cause or predisposing history; expedite referral before treatment that may cause infertility. Mid-luteal progesterone to confirm ovulation; FSH and LH if cycles are irregular; prolactin only with an ovulatory disorder, galactorrhoea or pituitary tumour; thyroid tests only with symptoms; AMH or antral follicle count to predict response to assisted conception, not spontaneous pregnancy. Semen analysis against WHO reference values, repeated ideally after 3 months if abnormal (sooner if gross deficiency), with examination and hormone tests after 2 abnormal results. HSG (or HyCoSy) if no known comorbidity, laparoscopy and dye if comorbidity. Rubella status and chlamydia screening before uterine instrumentation. Weight advice for BMI 30 or over or under 18.5; cabergoline for hyperprolactinaemia; gonadotrophins or GnRH for hypogonadotropic hypogonadism, with ultrasound monitoring for multiple pregnancy and ovarian hyperstimulation; laparoscopic salpingectomy or tubal occlusion for hydrosalpinges before IVF; surgical sperm retrieval or correction for azoospermia; no androgens for semen abnormalities. Unexplained: 2 years, then IUI or IVF. IVF under 42; 3 full cycles under 40, 1 cycle at 40 or 41 if no previous IVF.", source: "nice-ng257", locator: "Recommendations 1.4.1, 1.5.1, 1.16.5, 1.16.8, 1.16.9, 1.17.1, 1.17.3 to 1.17.5, 1.18.4, 1.18.7, 1.18.10 to 1.18.15, 1.20.1, 1.22.1, 1.9.1, 1.10.1, 1.24.3, 1.25.1, 1.25.2, 1.30.2, 1.32.1, 1.33.1, 1.33.2, 1.34.1, 1.34.3, 1.38.1 to 1.38.3, 1.39.3, 1.39.6, 1.39.9", review: "unreviewed" },
    { id: "GYP-INF-020", text: "Assessment after 1 year of regular unprotected intercourse, earlier if the woman is 36 or over or a cause is known; assess both partners; semen analysis repeated if abnormal; mid-luteal progesterone; FSH, LH, prolactin, TSH and testosterone in irregular cycles; chlamydia testing; HSG, HyCoSy or laparoscopy and dye; pelvic ultrasound; ovarian reserve and male specialist tests; lifestyle advice and folic acid; referral; ovulation induction; tubal surgery or IVF; IUI, IVF and ICSI; same-day assessment for ectopic pregnancy or hyperstimulation; counselling. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
