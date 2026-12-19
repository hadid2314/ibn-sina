import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Menopause and perimenopause. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const menopausePerimenopause: TopicPage = {
  slug: "menopause-perimenopause",
  vignette: {
    text:
      "A 49-year-old teacher has had eight months of sudden waves of heat across her chest and face, drenching sweats that wake her most nights, and periods that now come anywhere from three to nine weeks apart. She feels flat and forgetful at work and finds sex uncomfortable. She has not had a hysterectomy, does not smoke and has no history of breast cancer or blood clots.",
    question: "What is driving these symptoms, does she need a blood test to confirm it, and what must any hormone treatment include for her?",
    reveal:
      "Perimenopause. Her ovaries are running out of responsive follicles, so oestradiol is falling and swinging from cycle to cycle. Over the age of 45 with typical symptoms the diagnosis is clinical and no hormone test is needed. Hormone replacement therapy (HRT) is the most effective treatment for the flushes; because she has a uterus it must include a progestogen as well as oestrogen, and she still needs contraception.",
  },
  summary: {
    beginner:
      "The ovaries hold a fixed store of eggs. In the late forties the store runs low, the ovaries make less of the hormone oestrogen, and periods become irregular and then stop. Low oestrogen causes hot flushes, night sweats, poor sleep, low mood and a dry vagina, and over years it thins the bones. Replacing the hormone relieves the symptoms for most women.",
    student:
      "Menopause is the permanent end of menstruation from loss of ovarian follicular activity, diagnosed after 12 months of amenorrhoea; the average age in the UK is about 51. Perimenopause is the years of irregular cycles and symptoms leading up to it. Menopause before 40 is premature ovarian insufficiency (POI). Oestradiol and inhibin fall, so follicle-stimulating hormone (FSH) rises. Features: vasomotor symptoms, sleep and mood disturbance, joint aches, genitourinary symptoms; later osteoporosis. Diagnose clinically in women over 45 with typical symptoms. Hormone replacement therapy (HRT): oestrogen alone after hysterectomy, oestrogen plus a progestogen if the uterus is present (sequential in perimenopause, continuous combined after the menopause). Transdermal oestrogen avoids the rise in venous thromboembolism risk seen with oral. Vaginal oestrogen for genitourinary symptoms. HRT is not contraception.",
    advanced:
      "The simple model of steadily falling oestrogen fits the postmenopause but not the perimenopause, where a shrinking follicle pool with less inhibin B lets FSH rise and drive erratic, sometimes very high, oestradiol peaks with anovulatory cycles and low progesterone. That is why a single FSH is unreliable and why symptoms fluctuate. Flushes appear to arise from hypothalamic kisspeptin, neurokinin B and dynorphin neurones that become overactive without oestrogen feedback and narrow the thermoneutral zone, which is the basis of neurokinin receptor antagonists. The balance of benefit and harm from HRT depends on age, time since menopause, route and progestogen.",
  },
  normal: {
    beginner: "Each month the brain signals the ovary to ripen an egg. The ripening follicle makes oestrogen, and after the egg is released it makes progesterone. These hormones build and then shed the womb lining.",
    student:
      "FSH recruits follicles whose granulosa cells make oestradiol and inhibin; both feed back on the pituitary and hypothalamus to restrain FSH. After ovulation the corpus luteum makes progesterone, which stabilises the endometrium. Oestrogen also maintains bone mass, urogenital epithelium and central thermoregulation.",
    advanced: "Follicle number falls from birth by atresia; anti-Mullerian hormone from small follicles tracks the remaining pool and falls years before cycles change.",
  },
  keyPoints: [
    "Menopause: 12 months without a period; average age about 51. Before 40 is premature ovarian insufficiency.",
    "Over 45 with typical symptoms: clinical diagnosis, no FSH needed.",
    "Uterus present: oestrogen must be combined with a progestogen to protect the endometrium.",
    "Transdermal oestrogen does not carry the clot risk of oral oestrogen.",
    "HRT is not contraception: continue contraception for 2 years after the last period if under 50, 1 year if over 50.",
    "Bleeding after the menopause needs urgent assessment for endometrial cancer.",
  ],
  mechanism: [
    {
      id: "depletion",
      kind: "trigger",
      label: "Ovarian follicle pool runs out with age",
      why: {
        beginner: "A woman is born with all her eggs. By the late forties few are left.",
        student: "Atresia exhausts the follicle pool. Earlier with smoking, chemotherapy, pelvic radiotherapy, oophorectomy, autoimmune disease and some genetic causes (for example Turner syndrome).",
      },
      claims: ["GYN-MENO-010"],
    },
    {
      id: "oestradiol",
      kind: "process",
      label: "Oestradiol and inhibin fall",
      from: [{ id: "depletion", verb: "leaves fewer granulosa cells, so", type: "causes" }],
      why: {
        beginner: "Fewer follicles means less oestrogen.",
        student: "Granulosa cells are the source of oestradiol and inhibin. Postmenopausal oestrogen is mainly oestrone made in fat from adrenal androgens.",
      },
      claims: ["GYN-MENO-010"],
    },
    {
      id: "fsh",
      kind: "lab",
      label: "Raised FSH and LH",
      from: [{ id: "oestradiol", verb: "removes negative feedback, shown by", type: "reveals" }],
      predict: "Oestradiol and inhibin normally hold the pituitary back. What happens to FSH when they fall?",
      why: {
        beginner: "The brain shouts louder at an ovary that can no longer answer.",
        student: "Loss of inhibin and oestradiol feedback raises FSH more than luteinising hormone (LH). Levels swing in the perimenopause, so one result can mislead.",
      },
      claims: ["GYN-MENO-010"],
    },
    {
      id: "cycles",
      kind: "symptom",
      label: "Irregular periods, then amenorrhoea",
      from: [{ id: "depletion", verb: "causes anovulatory cycles and", type: "causes" }],
      why: {
        beginner: "Without regular egg release the periods become unpredictable and then stop.",
        student: "Anovulatory cycles lack progesterone, so bleeding may be heavy, light, frequent or delayed before it ceases.",
      },
      claims: ["GYN-MENO-010"],
    },
    {
      id: "vasomotor",
      kind: "symptom",
      label: "Hot flushes and night sweats",
      from: [{ id: "oestradiol", verb: "unsettles the hypothalamic thermostat, causing", type: "causes" }],
      why: {
        beginner: "The body's thermostat becomes jumpy and triggers sudden heat and sweating.",
        student: "Oestrogen withdrawal narrows the thermoneutral zone, so small rises in core temperature trigger vasodilatation and sweating. Broken sleep adds to low mood and poor concentration.",
      },
      claims: ["GYN-MENO-010"],
    },
    {
      id: "urogenital",
      kind: "sign",
      label: "Thin, dry vaginal and urethral epithelium",
      from: [{ id: "oestradiol", verb: "over months to years causes", type: "causes" }],
      why: {
        beginner: "The lining of the vagina and bladder opening needs oestrogen to stay thick and moist.",
        student: "Loss of glycogen-rich epithelium and lactobacilli raises vaginal pH: dryness, dyspareunia, urgency and recurrent urinary infection (genitourinary syndrome of menopause). Unlike flushes this does not settle with time.",
      },
      claims: ["GYN-MENO-010"],
    },
    {
      id: "bone",
      kind: "complication",
      label: "Accelerated bone loss and osteoporosis",
      from: [{ id: "oestradiol", verb: "releases osteoclasts from restraint, leading to", type: "risk" }],
      why: {
        beginner: "Oestrogen slows the cells that dissolve bone. Without it bone thins faster.",
        student: "Bone resorption outpaces formation, fastest in the first years after the menopause: fragility fractures of wrist, spine and hip.",
      },
      claims: ["GYN-MENO-010"],
    },
    {
      id: "cardio",
      kind: "complication",
      label: "Rising cardiovascular risk",
      from: [{ id: "oestradiol", verb: "is associated with", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "Heart disease becomes commoner after the menopause.",
        student: "Lipid profile and fat distribution change after the menopause. How much is due to oestrogen loss rather than ageing is debated; early menopause is the clearest risk.",
      },
      claims: ["GYN-MENO-010"],
    },
  ],
  mindMap: [
    { label: "Definitions", items: ["Perimenopause", "Menopause: 12 months of amenorrhoea", "Premature ovarian insufficiency: under 40", "Early menopause: 40 to 44"] },
    { label: "Symptoms", items: ["Hot flushes", "Night sweats", "Poor sleep", "Low mood and anxiety", "Poor concentration", "Joint and muscle aches", "Vaginal dryness", "Reduced libido"] },
    { label: "Long-term effects", items: ["Osteoporosis", "Cardiovascular disease", "Genitourinary syndrome"] },
    { label: "HRT choices", items: ["Oestrogen only (no uterus)", "Sequential combined (perimenopause)", "Continuous combined (postmenopause)", "Transdermal or oral", "Levonorgestrel intrauterine system as the progestogen", "Vaginal oestrogen"] },
    { label: "HRT risks", items: ["Breast cancer (combined HRT)", "Venous thromboembolism (oral)", "Stroke (oral, small)", "Endometrial cancer (unopposed oestrogen)"] },
    { label: "Non-hormonal", items: ["Cognitive behavioural therapy", "Lifestyle measures", "SSRI or SNRI", "Clonidine", "Gabapentin", "Vaginal moisturisers and lubricants"] },
  ],
  presentation: {
    symptoms: [
      { text: "Hot flushes and night sweats", node: "vasomotor", presents: ["menopause-perimenopause-presentation", "night-sweats"] },
      { text: "Irregular periods, then none", node: "cycles", presents: ["amenorrhoea", "abnormal-vaginal-bleeding"] },
      { text: "Low mood, anxiety, poor sleep and poor concentration", node: "vasomotor", presents: ["altered-mood", "sleep-problems"] },
      { text: "Vaginal dryness, painful intercourse, urinary urgency and recurrent urinary infection", node: "urogenital", presents: ["painful-sexual-intercourse", "urinary-symptoms"] },
      { text: "Joint aches and reduced libido", node: "oestradiol", presents: ["sexual-dysfunction"] },
    ],
    signs: [
      { text: "Often none", node: "oestradiol" },
      { text: "Pale, thin, dry vaginal epithelium with loss of rugae", node: "urogenital" },
      { text: "Loss of height or kyphosis from vertebral fractures (late)", node: "bone" },
    ],
    labs: [
      { text: "Raised FSH (useful only in selected women)", node: "fsh", claims: ["GYN-MENO-001"] },
      { text: "Low bone density on DXA in those assessed for fracture risk", node: "bone" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis from age, symptoms and menstrual history",
        shows: {
          beginner: "In a woman over 45 the story is enough. Blood tests add nothing.",
          student: "Over 45: perimenopause if vasomotor symptoms with irregular periods; menopause after 12 months of amenorrhoea (or symptoms alone after hysterectomy). No laboratory test is needed.",
        },
        node: "cycles",
        claims: ["GYN-MENO-001"],
      },
      { test: "Pregnancy test and thyroid function where the picture is not typical", shows: "Pregnancy, thyroid disease and other causes of amenorrhoea, sweats or mood change are excluded when the history does not fit.", node: "cycles", claims: ["GYN-MENO-020"] },
    ],
    confirmatory: [
      {
        test: "Serum FSH",
        shows: {
          beginner: "A high level of the brain's ovary-stimulating hormone supports the diagnosis in younger women.",
          student: "Consider in women aged 40 to 45 with symptoms and a change in cycle, and in women under 40 in whom POI is suspected (two raised results 4 to 6 weeks apart; never a single test). Unreliable on combined hormonal contraception or high-dose progestogen.",
        },
        node: "fsh",
        claims: ["GYN-MENO-001"],
      },
    ],
    definitive: [
      { test: "Assessment before and on HRT: blood pressure, body mass index, breast and clot history; bone health advice at reviews; fracture risk assessment and DXA where indicated", shows: "Identifies contraindications and the safest route, and finds osteoporosis that needs treatment.", node: "bone", claims: ["GYN-MENO-001", "GYN-MENO-020"] },
      { test: "Transvaginal ultrasound and endometrial sampling for postmenopausal or persistent unscheduled bleeding", shows: "Endometrial thickness and histology, to exclude hyperplasia and cancer.", node: "cycles", claims: ["GYN-MENO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the stages, the likely course and the options; give lifestyle advice (exercise, weight, alcohol, smoking, sleep, light clothing)", claims: ["GYN-MENO-020"] },
      { action: "Share information on contraception: HRT is not contraceptive; continue for 2 years after the last period if under 50 and 1 year if over 50", claims: ["GYN-MENO-020"] },
    ],
    firstLine: [
      { action: "Offer HRT for vasomotor symptoms after discussing benefits and risks, at the lowest effective dose: oestrogen alone after total hysterectomy, combined HRT with a uterus; menopause-specific CBT can be added or used instead", claims: ["GYN-MENO-001"] },
      { action: "Choose the regimen: sequential combined while still having periods, continuous combined once postmenopausal; consider transdermal rather than oral oestrogen with raised clot risk, including BMI over 30, and haematology advice with thrombophilia or a strong family history", claims: ["GYN-MENO-001", "GYN-MENO-020"] },
      { action: "Offer vaginal oestrogen for genitourinary symptoms, alone or with systemic HRT and with moisturisers or lubricants; after breast cancer, moisturisers first, then consider vaginal oestrogen (with the specialist if on an aromatase inhibitor); no vaginal laser outside trials", claims: ["GYN-MENO-001"] },
    ],
    definitive: [
      { action: "If HRT is unsuitable or declined: menopause-specific CBT; fezolinetant for moderate to severe flushes when HRT is unsuitable. SSRIs, SNRIs and clonidine are not routinely first line for vasomotor symptoms alone", claims: ["GYN-MENO-001"] },
      { action: "Review at 3 months and then yearly; bleeding is common in the first 6 months of HRT or within 3 months of a change, but unscheduled bleeding beyond that needs prompt assessment", claims: ["GYN-MENO-001"] },
    ],
    escalation: [
      { action: "Premature ovarian insufficiency (under 40, symptoms with raised FSH on 2 samples 4 to 6 weeks apart): offer HRT or a combined hormonal contraceptive until at least the usual age of menopause, explaining that HRT is not a contraceptive; refer if the diagnosis is in doubt", claims: ["GYN-MENO-001"] },
      { action: "Refer to a menopause specialist when treatment fails, there is a history of hormone-dependent cancer, or risks are complex; urgent suspected cancer referral for postmenopausal bleeding", claims: ["GYN-MENO-001", "GYN-MENO-020"] },
    ],
  },
  reasoning: [
    { answer: "Ovarian follicles make oestradiol and inhibin, which drive the menstrual cycle, restrain FSH and maintain bone, urogenital tissue and temperature control." },
    { answer: "The follicle pool runs out, so oestradiol falls (erratically at first) and ovulation fails." },
    { answer: "FSH rises, periods become irregular and stop, the hypothalamic thermostat becomes unstable, urogenital tissue thins and bone is lost." },
    { answer: "A woman in her late forties with flushes, night sweats, poor sleep, mood change and irregular periods; later vaginal dryness and urinary symptoms." },
    { answer: "Pregnancy, thyrotoxicosis, depression or anxiety, hyperprolactinaemia, medicines; for sweats also infection, lymphoma and phaeochromocytoma." },
    { answer: "Bleeding after the menopause, symptoms before 40, and sweats with weight loss or lymph nodes are not explained by simple menopause." },
    { answer: "Replace oestrogen to treat symptoms, add a progestogen to protect the endometrium if there is a uterus, and pick the route that minimises clot risk." },
    { answer: "Age under 40, a uterus, clot or breast cancer history, and whether periods have stopped each change the regimen or rule HRT out." },
  ],
  twist: {
    change: "The same symptoms occur in a 36-year-old whose periods stopped five months ago.",
    consequence: "This is not normal menopause. Premature ovarian insufficiency must be confirmed with repeated FSH, a cause sought, and hormones replaced at least until the usual age of menopause to protect bone and cardiovascular health.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why FSH rises at the menopause and why a single FSH result is unreliable in the perimenopause.",
      prompt: "Think about feedback and about how the remaining follicles behave.",
      keyPoints: ["Follicle depletion", "Less oestradiol and inhibin", "Loss of negative feedback raises FSH", "Residual follicles respond erratically, so levels swing between cycles"],
      model: "With few follicles left, granulosa cells make less oestradiol and inhibin, so negative feedback on the pituitary is lost and FSH rises. In the perimenopause some cycles still recruit a follicle and produce plenty of oestradiol, so FSH can be normal one month and high the next.",
      rule: "Less inhibin and oestradiol, more FSH.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old whose last period was six years ago has two days of light vaginal bleeding. She takes no hormones.",
      prompt: "What does this need?",
      keyPoints: ["Bleeding more than 12 months after the last period", "Endometrial cancer until proven otherwise", "Urgent suspected cancer referral", "Transvaginal ultrasound for endometrial thickness, then sampling"],
      model: "Postmenopausal bleeding needs an urgent suspected cancer referral with transvaginal ultrasound and endometrial biopsy as indicated. Atrophy is the commonest cause, but cancer must be excluded first.",
      answerLabel: "Urgent referral for postmenopausal bleeding",
      rule: "Postmenopausal bleeding is cancer until excluded.",
    },
    q3: {
      kind: "management",
      stem: "A 52-year-old whose last period was 18 months ago has troublesome flushes. She has a uterus, a body mass index of 34 kg/m2 and no other history. She wants HRT without monthly bleeds.",
      lead: "Which regimen is most appropriate?",
      options: [
        { text: "Transdermal oestrogen with a continuous progestogen", why: "Correct. Postmenopausal, so continuous combined; transdermal avoids the added clot risk in obesity." },
        { text: "Transdermal oestrogen alone", why: "Unopposed oestrogen with a uterus causes endometrial hyperplasia and cancer.", errorType: "mechanism" },
        { text: "Oral oestrogen with a cyclical progestogen", why: "Cyclical regimens give monthly bleeds and oral oestrogen raises clot risk.", errorType: "application" },
        { text: "Vaginal oestrogen alone", why: "Treats genitourinary symptoms, not flushes.", errorType: "knowledge" },
        { text: "Combined oral contraceptive pill", why: "Not appropriate at this age and weight; it is not HRT for a postmenopausal woman.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Uterus present means a progestogen is needed; more than a year since the last period allows a bleed-free continuous regimen; obesity favours the transdermal route.",
      rule: "Uterus: add progestogen. Clot risk: go through the skin.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old with six months of flushes and periods every two to three months asks for a blood test to prove it is the menopause. She uses condoms.",
      lead: "What is the most appropriate test?",
      options: [
        { text: "No hormone test; diagnose clinically", why: "Correct. Over 45 with typical symptoms the diagnosis is clinical." },
        { text: "Serum FSH", why: "Fluctuates in the perimenopause and does not change management over 45.", errorType: "threshold" },
        { text: "Serum oestradiol", why: "Swings widely and is not diagnostic.", errorType: "knowledge" },
        { text: "Anti-Mullerian hormone", why: "Not used to diagnose menopause in this setting.", errorType: "knowledge" },
        { text: "Pelvic ultrasound", why: "Does not diagnose menopause; used for abnormal bleeding.", errorType: "application" },
      ],
      correct: 0,
      explanation: "FSH is reserved for women aged 40 to 45 with symptoms and for suspected premature ovarian insufficiency under 40.",
      rule: "Over 45 and typical: no test.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 47-year-old has drenching night sweats for two months. Her periods are regular. She has lost 6 kg and has a firm 3 cm lymph node above the left clavicle.",
      lead: "What is the most likely explanation for the sweats?",
      options: [
        { text: "Lymphoma or another malignancy", why: "Correct. Weight loss and lymphadenopathy with regular cycles do not fit perimenopause." },
        { text: "Perimenopause", why: "Regular periods and systemic features argue against it.", errorType: "discrimination" },
        { text: "Generalised anxiety disorder", why: "Does not cause weight loss with a supraclavicular node.", errorType: "discrimination" },
        { text: "Thyrotoxicosis", why: "Causes sweating and weight loss but not a firm supraclavicular node; check thyroid function anyway.", errorType: "reading" },
        { text: "Premature ovarian insufficiency", why: "She is over 40 and her cycles are regular.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Night sweats at menopausal age are not always menopausal: look for fever, weight loss and nodes.",
      rule: "Sweats plus weight loss or nodes: look beyond the ovaries.",
    },
  },
  levels: {
    "Ovarian follicle pool runs out with age": { beginner: "The store of eggs runs out" },
    "Oestradiol and inhibin fall": { beginner: "Oestrogen falls" },
    "Raised FSH and LH": { beginner: "The brain's signal to the ovary rises" },
    "Irregular periods, then amenorrhoea": { beginner: "Periods become irregular, then stop" },
    "Hot flushes and night sweats": { beginner: "Hot flushes and night sweats" },
    "Thin, dry vaginal and urethral epithelium": { beginner: "Dry, thin vaginal lining" },
    "Accelerated bone loss and osteoporosis": { beginner: "Bones thin faster" },
    "Rising cardiovascular risk": { beginner: "Heart disease becomes more likely" },
  },
  enquiry: {
    opening: "Low oestrogen is lifelong after the menopause, yet flushes usually fade while vaginal dryness does not.",
    questions: [
      {
        question: "Why does a fall in an ovarian hormone make the brain misread body temperature?",
        status: "emerging",
        answer: {
          beginner: "Oestrogen calms a group of nerve cells in the brain's thermostat. Without it they fire too readily and switch on the body's cooling system when it is not needed.",
          student: "Hypothalamic neurones that make kisspeptin, neurokinin B and dynorphin are restrained by oestrogen. After the menopause they enlarge and become overactive, and they project to the heat-loss centre, so tiny rises in core temperature trigger vasodilatation and sweating.",
          advanced: "The model is supported by the effect of neurokinin 3 receptor antagonists on flush frequency, but it does not explain why some women never flush, why symptoms last years in some and months in others, or why flushes eventually settle despite persistent oestrogen deficiency.",
        },
        discriminate: "If the neurokinin pathway is the main route, blocking it should reduce flushes without changing oestrogen levels; if not, flushes should persist.",
        limits: "Much of the mechanistic work is from animal and small human studies. Long-term safety data for newer non-hormonal medicines are still limited.",
        claims: ["GYN-MENO-010"],
      },
    ],
  },
  sources: [S.ng23, S.ukGuidance, S.textbook],
  claims: [
    { id: "GYN-MENO-010", text: "Follicle depletion, loss of oestradiol and inhibin feedback with rising FSH, erratic hormone levels in the perimenopause, hypothalamic thermoregulatory mechanism of vasomotor symptoms, genitourinary atrophy, postmenopausal bone loss, the debated cardiovascular link, and causes of premature ovarian insufficiency. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GYN-MENO-001", text: "Identify perimenopause and menopause clinically at 45 or over without tests; no AMH, inhibin, oestradiol or ovarian imaging; no FSH on combined contraception; FSH only at 40 to 45 or under 40; POI diagnosis on 2 FSH samples 4 to 6 weeks apart and hormone replacement until natural menopause age; information on contraception and bone health; offer HRT for vasomotor symptoms, combined with a uterus and oestrogen-only after hysterectomy, lowest dose; menopause-specific CBT; fezolinetant when HRT unsuitable; no routine SSRI, SNRI or clonidine first line; vaginal oestrogen and breast cancer rules; transdermal HRT with raised VTE risk; bleeding expectations; review at 3 months then yearly; referral when treatment fails or HRT is contraindicated.", source: "nice-ng23", locator: "Recommendations 1.2.3, 1.2.4, 1.3.1 to 1.3.6, 1.5.1 to 1.5.20, 1.5.26 to 1.5.29, 1.7.2 to 1.7.7, 1.8.1 to 1.8.4, 1.9.2, 1.9.3", review: "unreviewed" },
    { id: "GYN-MENO-020", text: "Pregnancy and thyroid tests when atypical; investigation of postmenopausal bleeding; the 2-year and 1-year contraception rule; sequential versus continuous combined regimens by menopausal stage. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
