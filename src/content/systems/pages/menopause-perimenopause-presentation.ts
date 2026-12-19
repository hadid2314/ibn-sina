import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Menopause and perimenopause as a presentation: how follicle depletion and falling oestrogen produce vasomotor,
 * genitourinary, psychological and skeletal effects, how to recognise the transition and its mimics, and how to
 * approach symptom treatment, including hormone replacement therapy (HRT). Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK
 * guidance.
 */
export const menopausePerimenopausePresentation: TopicPage = {
  slug: "menopause-perimenopause-presentation",
  vignette: {
    text:
      "A 51-year-old teacher has had irregular periods for a year, and her last period was 5 months ago. She wakes drenched in sweat several times a night, has sudden waves of heat in the day, feels low and irritable, forgets words in class and finds sex uncomfortable because of dryness. She has a uterus, no personal or family history of breast cancer or clots, and blood pressure is normal.",
    question: "What is the most likely explanation, and what does she need first?",
    reveal:
      "Perimenopause: the ovaries are running out of follicles, so oestrogen falls and fluctuates. Hot flushes and night sweats come from a narrowed thermoregulatory zone in the hypothalamus; dryness from oestrogen loss in the vulvovaginal tissues; mood, sleep and concentration change too. Over 45 with typical symptoms, the diagnosis is clinical and no blood test is needed. She needs an explanation, a discussion of the benefits and risks of HRT (oestrogen with a progestogen, because she has a uterus), vaginal oestrogen for dryness, lifestyle measures, and advice that she still needs contraception.",
  },
  summary: {
    beginner:
      "The menopause is when periods stop for good because the ovaries have run out of eggs. It usually happens around the early fifties. In the years before (the perimenopause), periods become irregular and hormone levels swing, causing hot flushes, night sweats, poor sleep, low mood, poor concentration and vaginal dryness. Hormone replacement therapy (HRT) is the most effective treatment for most people.",
    student:
      "Menopause is the final menstrual period, recognised after 12 months without periods; the average UK age is about 51. Perimenopause is the preceding phase of irregular cycles and symptoms. Diagnose clinically over 45 with typical symptoms; consider follicle-stimulating hormone (FSH) from 40 to 45 with atypical features; under 40, suspect premature ovarian insufficiency (POI). Symptoms: vasomotor, sleep, mood, cognitive, joint pains, genitourinary syndrome of menopause (GSM). Long term: bone loss and fracture, cardiovascular risk. HRT: oestrogen alone after hysterectomy; oestrogen with a progestogen if there is a uterus (to protect the endometrium); transdermal oestrogen when venous thromboembolism (VTE) risk is raised. Vaginal oestrogen treats GSM. Contraception continues for 2 years after the last period under 50, 1 year over 50.",
    advanced:
      "Perimenopausal FSH and oestradiol fluctuate widely, so a single result can mislead; this is why the diagnosis is clinical. Vasomotor symptoms are driven by kisspeptin-neurokinin B-dynorphin neurones in the hypothalamus that become hyperactive when oestrogen falls, the basis for neurokinin receptor antagonists. HRT risks depend on the regimen, route and age at starting: combined HRT is associated with a small increase in breast cancer risk with duration; oral oestrogen raises VTE risk, transdermal at standard doses appears not to.",
  },
  normal: {
    beginner: "The ovaries are born with a fixed store of eggs. Each month some are used up, and the follicles around them make oestrogen.",
    student:
      "Granulosa cells of developing follicles make oestradiol and inhibin B, which feed back to restrain FSH. As follicle numbers fall, inhibin B falls first and FSH rises; cycles shorten, then become irregular and anovulatory; finally oestradiol production stops and periods end.",
    advanced: "After the menopause, oestrogen comes mainly from peripheral aromatisation of adrenal androgens in adipose tissue, which is why body fat modifies symptoms and endometrial cancer risk.",
  },
  keyPoints: [
    "Menopause: 12 months without periods; average UK age about 51.",
    "Over 45 with typical symptoms: diagnose clinically, no FSH test needed.",
    "Under 40: think premature ovarian insufficiency.",
    "HRT with a uterus needs a progestogen; transdermal oestrogen if VTE risk is raised.",
    "Postmenopausal bleeding, or unexpected bleeding on HRT, needs urgent assessment.",
  ],
  mechanism: [
    {
      id: "deplete",
      kind: "trigger",
      label: "Ovarian follicles run out, so inhibin and oestradiol fall and FSH rises",
      why: {
        beginner: "As the egg supply runs low, the ovaries make less oestrogen and the brain pushes harder with its own hormone.",
        student: "Falling inhibin B lifts FSH; cycles become irregular and anovulatory; oestradiol fluctuates and then falls permanently.",
      },
      claims: ["GYP-MEN-010"],
    },
    {
      id: "bleedpat",
      kind: "process",
      label: "Anovulatory cycles make periods irregular, then stop",
      from: [{ id: "deplete", verb: "first causes", type: "causes" }],
      why: {
        beginner: "Periods come closer together, then further apart, sometimes heavier, before stopping.",
        student: "Without regular ovulation, progesterone is absent in some cycles and the endometrium sheds irregularly; heavy or prolonged bleeding is common in the perimenopause.",
      },
      claims: ["GYP-MEN-010"],
    },
    {
      id: "vaso",
      kind: "process",
      label: "Thermoregulatory zone in the hypothalamus narrows",
      from: [{ id: "deplete", verb: "through oestrogen loss causes", type: "causes" }],
      predict: "Why does a small rise in core temperature trigger a full hot flush in the perimenopause?",
      why: {
        beginner: "The brain's thermostat becomes oversensitive, so small changes in body heat set off a flush.",
        student: "Oestrogen withdrawal makes hypothalamic neurokinin B-signalling neurones hyperactive and narrows the thermoneutral zone; small rises in core temperature trigger peripheral vasodilatation and sweating.",
      },
      claims: ["GYP-MEN-010"],
    },
    {
      id: "gsm",
      kind: "process",
      label: "Oestrogen-dependent vulvovaginal and urinary tissues thin",
      from: [{ id: "deplete", verb: "through oestrogen loss causes", type: "causes" }],
      why: {
        beginner: "Tissues of the vagina and bladder become thinner and drier.",
        student: "Loss of oestrogen reduces epithelial thickness, glycogen, lactobacilli and lubrication, raising vaginal pH: dryness, dyspareunia, urgency and recurrent urinary infection (genitourinary syndrome of menopause).",
      },
      claims: ["GYP-MEN-010"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Oestrogen fluctuation affects mood, sleep and cognition",
      from: [{ id: "deplete", verb: "can cause", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Changing hormones and broken sleep can bring low mood, anxiety and poor concentration.",
        student: "Oestrogen modulates serotonergic and other pathways; night sweats fragment sleep. Life stressors at this age contribute, so the relative weight of hormonal and other factors varies.",
      },
      claims: ["GYP-MEN-010"],
    },
    {
      id: "flush",
      kind: "symptom",
      label: "Hot flushes, night sweats, low mood, poor sleep and vaginal dryness",
      from: [
        { id: "vaso", verb: "is felt as", type: "causes" },
        { id: "gsm", verb: "is felt as", type: "causes" },
      ],
      why: "Sudden heat spreading over the upper body and face lasting minutes, often with sweating and palpitations; drenching night sweats; dryness and pain with sex; urinary urgency. Symptoms usually last several years, longer in some.",
      claims: ["GYP-MEN-010"],
    },
    {
      id: "fsh",
      kind: "lab",
      label: "Raised FSH (needed only under 45 or when the picture is unclear)",
      from: [{ id: "deplete", verb: "is reflected in", type: "reveals" }],
      why: {
        beginner: "A blood test can show the brain hormone is high, but it is usually not needed after 45.",
        student: "FSH fluctuates in the perimenopause and is suppressed by combined hormonal contraception, so it is unreliable in those settings. Used in women aged 40 to 45 with atypical symptoms and in suspected POI.",
      },
      claims: ["GYP-MEN-020"],
    },
    {
      id: "bone",
      kind: "complication",
      label: "Accelerated bone loss and raised cardiovascular risk",
      from: [{ id: "deplete", verb: "over years causes", type: "risk" }],
      why: "Oestrogen restrains osteoclasts; its loss speeds bone resorption, especially in the first years, raising fracture risk. Lipid profile and vascular function change, increasing cardiovascular risk; this is greatest after early menopause or POI.",
      claims: ["GYP-MEN-010"],
    },
    {
      id: "pmb",
      kind: "complication",
      label: "Endometrial hyperplasia or cancer presenting as postmenopausal bleeding",
      from: [{ id: "bleedpat", verb: "must be told apart from", type: "risk" }],
      why: "Bleeding after 12 months without periods, or unexpected bleeding on HRT, may be from endometrial hyperplasia or cancer, especially with unopposed oestrogen (oestrogen without a progestogen in a woman with a uterus) or obesity.",
      claims: ["GYP-MEN-010"],
    },
  ],
  mindMap: [
    { label: "Symptoms", items: ["Hot flushes and night sweats", "Irregular periods", "Low mood, anxiety, irritability", "Poor sleep and concentration", "Joint and muscle aches", "Vaginal dryness and dyspareunia", "Urinary urgency and infections"] },
    { label: "Long-term effects", items: ["Osteoporosis and fracture", "Cardiovascular disease"] },
    { label: "Mimics of flushes or amenorrhoea", items: ["Pregnancy", "Thyrotoxicosis", "Medicines (tamoxifen, GnRH analogues)", "Infection or lymphoma (night sweats)", "Carcinoid and phaeochromocytoma (rare)"] },
    { label: "Red flags", items: ["Postmenopausal bleeding", "Unexpected bleeding on HRT", "Onset under 40", "Weight loss or fever with night sweats", "Breast lump"] },
    { label: "Key tests", items: ["Clinical diagnosis over 45", "FSH if 40 to 45 or under 40", "TSH if features suggest", "Pregnancy test if in doubt", "Blood pressure and BMI before HRT"] },
  ],
  presentation: {
    symptoms: [
      { text: "Irregular periods, sometimes heavier, then stopping", node: "bleedpat", presents: ["amenorrhoea", "abnormal-vaginal-bleeding"] },
      { text: "Hot flushes and night sweats", node: "flush", claims: ["GYP-MEN-020"], presents: ["night-sweats"] },
      { text: "Low mood, anxiety, irritability, poor sleep, forgetfulness", node: "brain", presents: ["altered-mood", "sleep-problems", "memory-loss"] },
      { text: "Vaginal dryness, pain with sex, urinary urgency", node: "gsm", presents: ["painful-sexual-intercourse", "urinary-symptoms"] },
      { text: "Bleeding after 12 months without periods", node: "pmb" },
      { text: "Fracture after a minor fall", node: "bone", presents: ["falls"] },
    ],
    signs: [
      { text: "Usually normal general examination; check blood pressure and BMI", node: "flush" },
      { text: "Pale, thin vaginal mucosa with loss of rugae and petechiae", node: "gsm" },
      { text: "Tremor, tachycardia or goitre suggest thyrotoxicosis instead", node: "vaso" },
    ],
    labs: [
      { text: "Raised FSH on 2 tests 4 to 6 weeks apart under 40; considered at 40 to 45", node: "fsh", claims: ["GYP-MEN-001"] },
      { text: "Low bone mineral density on DEXA scan in those at risk", node: "bone", claims: ["GYP-MEN-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from age and symptoms over 45; menstrual and medical history; blood pressure and BMI",
        shows: {
          beginner: "In most women the story is enough; no blood test is needed.",
          student: "Over 45 with typical vasomotor symptoms and irregular or absent periods, diagnose perimenopause or menopause without FSH. Ask about breast cancer, VTE, cardiovascular and liver disease before HRT.",
        },
        node: "flush",
        claims: ["GYP-MEN-001", "GYP-MEN-020"],
      },
      { test: "FSH (2 samples 4 to 6 weeks apart) under 40, and considered from 40 to 45 with symptoms and a cycle change", shows: "Raised FSH supports POI or early menopause; unreliable on combined hormonal contraception.", node: "fsh", claims: ["GYP-MEN-001"] },
    ],
    confirmatory: [
      { test: "TSH, pregnancy test or other tests when the picture is atypical", shows: "Excludes thyrotoxicosis, pregnancy and other causes of flushing or amenorrhoea.", node: "vaso", claims: ["GYP-MEN-020"] },
    ],
    definitive: [
      { test: "Transvaginal ultrasound and endometrial sampling for postmenopausal or unexpected bleeding on HRT; DEXA scan for fracture risk", shows: "Endometrial thickness and histology; bone mineral density.", node: "pmb", claims: ["GYP-MEN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Postmenopausal bleeding, or persistent unexpected bleeding on HRT: urgent suspected cancer referral for endometrial assessment", claims: ["GYP-MEN-020"] },
    ],
    firstLine: [
      { action: "Explain the transition; discuss benefits and risks of HRT individually. With a uterus: oestrogen plus a progestogen (cyclical if still having periods, continuous after); after hysterectomy: oestrogen alone", claims: ["GYP-MEN-001", "GYP-MEN-020"] },
      { action: "Consider transdermal oestrogen when VTE risk is raised, including BMI over 30 (haematology advice if thrombophilia or strong family history); vaginal oestrogen for genitourinary symptoms, which can be used alongside systemic HRT", claims: ["GYP-MEN-001"] },
      { action: "Lifestyle: sleep, exercise, weight, smoking and alcohol; menopause-specific CBT can help vasomotor symptoms, sleep and low mood", claims: ["GYP-MEN-001", "GYP-MEN-020"] },
    ],
    definitive: [
      { action: "When HRT is contraindicated or declined (for example after breast cancer): menopause-specific CBT, fezolinetant when HRT is unsuitable, and specialist advice (SSRIs, SNRIs and clonidine are not routinely first line for flushes alone); vaginal moisturisers and lubricants", claims: ["GYP-MEN-001", "GYP-MEN-020"] },
      { action: "Contraception until 2 years after the last period if under 50, or 1 year if over 50; bone health assessment; review treatment at 3 months, then yearly", claims: ["GYP-MEN-001", "GYP-MEN-020"] },
    ],
    escalation: [
      { action: "Specialist menopause service for POI, treatment failure, complex medical history or contraindications; oncology input after hormone-sensitive cancer", claims: ["GYP-MEN-001", "GYP-MEN-020"] },
    ],
  },
  reasoning: [
    { answer: "Ovarian follicles make oestradiol and inhibin, which keep FSH in check and drive regular cycles." },
    { answer: "Follicle depletion lowers inhibin and oestradiol; FSH rises; cycles become anovulatory and then stop." },
    { answer: "Vasomotor symptoms, genitourinary syndrome, mood, sleep and cognitive change, bone loss and raised cardiovascular risk." },
    { answer: "Irregular then absent periods with flushes, sweats, sleep and mood change, and vaginal dryness, typically in the late forties or early fifties." },
    { answer: "Most likely: perimenopause or menopause. Consider: thyroid disease, pregnancy, medicines, depression. Important: POI if under 40. Dangerous: endometrial cancer when there is bleeding, lymphoma or infection when night sweats come with weight loss or fever." },
    { answer: "Postmenopausal bleeding, unexpected bleeding on HRT, onset under 40, night sweats with weight loss or fever, a breast lump." },
    { answer: "Diagnose clinically over 45, individualise HRT (progestogen if a uterus, transdermal if VTE risk), treat genitourinary symptoms locally, offer non-hormonal options and protect bone." },
    { answer: "Age under 40 or 45, hysterectomy, VTE or breast cancer history, and new bleeding change the tests and the treatment." },
  ],
  twist: {
    change: "The same woman, 2 years later on continuous combined HRT, has had three episodes of vaginal bleeding over the past month. She has gained weight.",
    consequence: "Unexpected bleeding after settling on continuous combined HRT needs urgent assessment for endometrial hyperplasia or cancer with transvaginal ultrasound and, if indicated, endometrial biopsy or hysteroscopy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hot flushes occur around the menopause.",
      prompt: "What happens to the hypothalamic thermoneutral zone when oestrogen falls?",
      keyPoints: ["Follicle depletion lowers oestradiol", "Hypothalamic neurokinin B signalling becomes overactive", "Thermoneutral zone narrows", "Small core temperature rises trigger heat loss", "Vasodilatation and sweating"],
      model: "Falling oestrogen disinhibits hypothalamic neurones that use neurokinin B, narrowing the range of core temperature the body tolerates. A small rise in core temperature then triggers heat-loss responses: skin vasodilatation (flushing), sweating and a rise in heart rate, followed by chills as heat is lost.",
      rule: "Less oestrogen, twitchier thermostat.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old woman has been on continuous combined HRT for 3 years without bleeding. She now has intermittent vaginal bleeding for 6 weeks. BMI is 36.",
      prompt: "What must be excluded and how quickly?",
      keyPoints: ["Settled on continuous combined HRT", "New unexpected bleeding", "Obesity raises endometrial cancer risk", "Endometrial cancer must be excluded", "Urgent suspected cancer referral"],
      model: "Endometrial hyperplasia or cancer. She needs an urgent suspected cancer referral for transvaginal ultrasound and endometrial sampling or hysteroscopy.",
      answerLabel: "Endometrial cancer",
      rule: "New bleeding after the menopause or on settled HRT: assess the endometrium urgently.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 49-year-old woman has frequent sweating and feeling hot, weight loss despite a good appetite, palpitations and a fine tremor. Her periods are lighter but regular.",
      lead: "What is the most likely cause of her symptoms?",
      options: [
        { text: "Thyrotoxicosis", why: "Correct. Heat intolerance with weight loss, tremor and palpitations suggests hyperthyroidism." },
        { text: "Perimenopause", why: "Flushes are episodic and do not cause weight loss or a tremor.", errorType: "discrimination" },
        { text: "Premature ovarian insufficiency", why: "She is 49, and her periods are regular.", errorType: "threshold" },
        { text: "Phaeochromocytoma", why: "Possible but rare; episodic headache and hypertension would be expected.", errorType: "discrimination" },
        { text: "Generalised anxiety disorder", why: "Does not explain weight loss with increased appetite.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Check thyroid function before attributing heat intolerance to the menopause when there are features of hypermetabolism.",
      rule: "Hot, thin and shaky: check the thyroid.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old woman has irregular periods, hot flushes and night sweats for 8 months. She has no other symptoms and examination is normal.",
      lead: "What investigation is needed to diagnose perimenopause?",
      options: [
        { text: "None; it is a clinical diagnosis at this age", why: "Correct. Over 45 with typical symptoms, the diagnosis is clinical." },
        { text: "Serum FSH", why: "Fluctuates in the perimenopause and is not needed over 45.", errorType: "application" },
        { text: "Serum oestradiol", why: "Fluctuates and does not confirm the diagnosis.", errorType: "knowledge" },
        { text: "Anti-Mullerian hormone", why: "Not recommended to diagnose menopause.", errorType: "knowledge" },
        { text: "Pelvic ultrasound", why: "Not needed without abnormal bleeding.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Hormone levels vary from day to day in the perimenopause; age and symptoms are more reliable.",
      rule: "Over 45 with classic symptoms: no FSH needed.",
    },
    q5: {
      kind: "management",
      stem: "A 52-year-old woman with a uterus has troublesome vasomotor symptoms. Her last period was 18 months ago. BMI is 34. She has no history of breast cancer or VTE.",
      lead: "What is the most appropriate HRT regimen?",
      options: [
        { text: "Transdermal oestrogen with continuous progestogen", why: "Correct. A progestogen protects the endometrium; transdermal oestrogen avoids the raised VTE risk of the oral route with obesity." },
        { text: "Oral oestrogen alone", why: "Unopposed oestrogen with a uterus causes endometrial hyperplasia and cancer.", errorType: "mechanism" },
        { text: "Vaginal oestrogen alone", why: "Treats genitourinary symptoms, not vasomotor ones.", errorType: "application" },
        { text: "Cyclical combined HRT", why: "Cyclical regimens suit perimenopausal women still having periods; over a year after the last period, continuous is usual.", errorType: "sequencing" },
        { text: "Combined oral contraceptive", why: "Not the treatment of choice in a 52-year-old with obesity.", errorType: "application" },
      ],
      correct: 0,
      explanation: "With a uterus, oestrogen always needs a progestogen; route and regimen follow risk factors and menopausal status.",
      rule: "Uterus means progestogen; risk means patch or gel.",
    },
  },
  levels: {
    "Ovarian follicles run out, so inhibin and oestradiol fall and FSH rises": { beginner: "The ovaries run out of eggs" },
    "Anovulatory cycles make periods irregular, then stop": { beginner: "Periods become irregular, then stop" },
    "Thermoregulatory zone in the hypothalamus narrows": { beginner: "The body's thermostat becomes sensitive" },
    "Oestrogen-dependent vulvovaginal and urinary tissues thin": { beginner: "Vaginal and bladder tissues thin" },
    "Oestrogen fluctuation affects mood, sleep and cognition": { beginner: "Mood, sleep and memory change" },
    "Hot flushes, night sweats, low mood, poor sleep and vaginal dryness": { beginner: "Flushes, sweats and dryness" },
    "Raised FSH (needed only under 45 or when the picture is unclear)": { beginner: "A blood test, sometimes" },
    "Accelerated bone loss and raised cardiovascular risk": { beginner: "Weaker bones and heart risk" },
    "Endometrial hyperplasia or cancer presenting as postmenopausal bleeding": { beginner: "Bleeding after the menopause needs checking" },
  },
  enquiry: {
    opening: "Some women have no flushes at all, while others have them for well over a decade.",
    questions: [
      {
        question: "Why do vasomotor symptoms differ so much in severity and duration between women?",
        status: "emerging",
        answer: {
          beginner: "Genes, body weight, smoking and ethnicity all seem to play a part, but the full reason is not known.",
          student: "Longer duration has been linked with earlier onset, smoking, higher BMI around the transition, and ethnicity; variants near the neurokinin B receptor gene have been associated with symptom risk.",
          advanced: "Genetic association studies support a role for the neurokinin 3 receptor pathway, consistent with the effect of its antagonists, but how genetic, metabolic and social factors combine in an individual is not established.",
        },
        discriminate: "Does genotype at the neurokinin 3 receptor locus predict response to receptor antagonists or to HRT?",
        limits: "Symptom reporting is subjective and varies with culture, and most cohort data are observational.",
        claims: ["GYP-MEN-010"],
      },
    ],
  },
  sources: [S.ng23, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYP-MEN-010", text: "Follicle depletion, inhibin, FSH and oestradiol changes across the menopausal transition; definition and average age of menopause; anovulatory bleeding; hypothalamic mechanism of vasomotor symptoms; genitourinary syndrome of menopause; mood, sleep and cognitive change; bone loss and cardiovascular risk; postmenopausal oestrogen sources and endometrial cancer risk; variation in vasomotor symptoms. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYP-MEN-001", text: "Clinical identification at 45 or over; FSH only at 40 to 45 with symptoms and cycle change or under 40, on 2 samples 4 to 6 weeks apart for POI; HRT type by uterus; transdermal route with raised VTE risk; menopause-specific CBT; fezolinetant when HRT is unsuitable; SSRIs, SNRIs and clonidine not routine first line; review at 3 months then yearly; specialist referral.", source: "nice-ng23", locator: "Recommendations 1.3.1, 1.3.6, 1.5.1 to 1.5.4, 1.5.24, 1.5.26, 1.5.28, 1.5.29, 1.7.2, 1.8.1, 1.9.2", review: "unreviewed" },
    { id: "GYP-MEN-020", text: "Clinical diagnosis over 45; FSH from 40 to 45 with atypical features and under 40; TSH and pregnancy tests when atypical; urgent referral for postmenopausal or unexpected bleeding on HRT with ultrasound and endometrial sampling; DEXA scan; individual HRT counselling; oestrogen plus progestogen with a uterus and oestrogen alone after hysterectomy; cyclical versus continuous regimens; transdermal route when VTE risk is raised; vaginal oestrogen; CBT and lifestyle; non-hormonal options; contraception for 2 years after the last period under 50 and 1 year over 50; annual review; specialist referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
