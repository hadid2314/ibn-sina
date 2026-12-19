import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Reduced or changed fetal movements: why a healthy fetus moves, why a compromised fetus moves less, the other reasons
 * a mother may feel fewer movements, and the urgent assessment that separates them. Teaching draft, not clinically
 * reviewed. Investigation and management points come from general UK teaching and have not yet been checked against
 * UK guidance.
 */
export const reducedChangeInFoetalMovements: TopicPage = {
  slug: "reduced-change-in-foetal-movements",
  vignette: {
    text:
      "A 36-year-old woman at 35 weeks in her second pregnancy phones the maternity triage line in the evening. Her baby has usually been very active after meals, but since this morning she has felt only a few weak movements. She lay on her left side for an hour and drank something sweet, with little change. She smokes 10 cigarettes a day. Her last symphysis-fundal height measurement, 2 weeks ago, was lower than expected and a growth scan had been planned for next week.",
    question: "What is the concern, and what should happen now?",
    reveal:
      "A reduction in a previously regular pattern of movements can be the first sign that the fetus is short of oxygen, most often from placental insufficiency; smoking and a small fundal height make fetal growth restriction likely here. She should come in straight away rather than wait until the morning. The fetal heart is first confirmed by auscultation, then a cardiotocograph (CTG) assesses fetal wellbeing; because she has risk factors, she also needs an ultrasound for fetal growth, liquor volume and umbilical artery Doppler. An abnormal CTG or scan may mean the baby needs to be delivered.",
  },
  summary: {
    beginner:
      "Healthy babies move regularly in the womb, in a pattern each mother comes to know. If a baby moves less, or the pattern changes, it can be a warning that the baby is not getting enough oxygen, often because the afterbirth (placenta) is not working well. Often there is nothing wrong, but the only way to know is to check the baby's heartbeat and wellbeing the same day. Women should not wait or use home heartbeat monitors.",
    student:
      "Fetal movements are usually first felt between 16 and 24 weeks and do not normally decrease towards term, although their character changes. Reduced fetal movements (RFM) are a maternal perception of fewer or weaker movements or a change in pattern; there is no reliable count that defines them. Causes: fetal compromise from placental insufficiency and fetal growth restriction (FGR), acute events (placental abruption, cord compression, fetomaternal haemorrhage, infection), fetal sleep or maternal factors (anterior placenta, high body mass index, distraction, sedating medicines), and fetal death. From 28 weeks, standard UK teaching is to confirm the fetal heart, then perform a CTG, and to arrange ultrasound for growth and liquor when there are risk factors for stillbirth or FGR, or recurrent episodes. RFM is associated with stillbirth.",
    advanced:
      "The link between RFM and stillbirth is real but the positive predictive value of any single episode is low, and large trials of awareness and rapid-delivery packages have not clearly reduced stillbirth while raising intervention rates. Reduced movement is thought to reflect fetal energy conservation under chronic hypoxaemia, but acute hypoxia may first cause a burst of activity, which is why a sudden change, not only a reduction, matters.",
  },
  normal: {
    beginner: "A well baby moves, kicks, rolls and has quiet sleep times. Most mothers come to know their baby's usual pattern.",
    student:
      "Fetal behaviour is organised into sleep-wake cycles, with quiet sleep periods that usually last under an hour or so. Movements reflect an intact, well-oxygenated central nervous system and musculoskeletal system, and are modulated by time of day and maternal activity.",
    advanced: "Movements are also needed for normal joint and lung development; reduced movement from early pregnancy suggests a neuromuscular or structural problem rather than hypoxia.",
  },
  keyPoints: [
    "There is no normal kick count; a reduction or change in the usual pattern matters.",
    "Movements should not reduce towards term.",
    "Women should report reduced movements immediately and not use home Doppler devices.",
    "Confirm the fetal heart, then CTG; ultrasound if risk factors or recurrent episodes.",
    "No fetal heart heard on auscultation: urgent ultrasound to confirm or exclude fetal death.",
  ],
  mechanism: [
    {
      id: "move",
      kind: "trigger",
      label: "A well-oxygenated fetus moves in a regular sleep-wake pattern",
      why: {
        beginner: "A baby with enough oxygen and food moves in a regular rhythm that the mother can feel.",
        student: "Movements need an intact, well-perfused central nervous system and muscles; quiet sleep phases cause short periods with fewer movements.",
      },
      claims: ["OBP-RFM-010"],
    },
    {
      id: "chronic",
      kind: "process",
      label: "Placental insufficiency: the fetus moves less to save oxygen",
      from: [{ id: "move", verb: "declines when", type: "causes" }],
      predict: "Why would a fetus short of oxygen move less rather than more?",
      why: {
        beginner: "If the afterbirth does not supply enough oxygen, the baby saves energy by moving less.",
        student: "Chronic hypoxaemia from poor placentation (often with FGR, pre-eclampsia or smoking) leads to energy conservation: fewer movements, reduced heart rate variability and redistribution of blood to the brain.",
      },
      claims: ["OBP-RFM-010"],
    },
    {
      id: "acute",
      kind: "process",
      label: "Acute insult: abruption, cord compression, infection or fetal bleeding",
      from: [{ id: "move", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "A sudden problem, such as the afterbirth coming away or the cord being squeezed, can cut the baby's oxygen quickly.",
        student: "Placental abruption, cord compression or entanglement, chorioamnionitis and fetomaternal haemorrhage can cause acute hypoxia or anaemia; abruption may come with pain and bleeding.",
      },
      claims: ["OBP-RFM-010"],
    },
    {
      id: "perceive",
      kind: "process",
      label: "Maternal perception reduced without fetal compromise",
      from: [{ id: "move", verb: "may be felt less when", type: "causes" }],
      why: {
        beginner: "Sometimes the baby is well but the mother cannot feel the movements as easily.",
        student: "Anterior placenta, higher body mass index, being busy or upright, fetal sleep, sedating medicines, alcohol and polyhydramnios reduce perception. These are diagnoses made only after the fetus is shown to be well.",
      },
      claims: ["OBP-RFM-010"],
    },
    {
      id: "report",
      kind: "symptom",
      label: "Mother notices fewer, weaker or changed movements",
      from: [
        { id: "chronic", verb: "is felt as", type: "causes" },
        { id: "acute", verb: "is felt as", type: "causes" },
        { id: "perceive", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "The mother is the first and best monitor of her baby's movements.",
        student: "Any reduction or change in the woman's own perception of her baby's pattern counts; formal kick counts are not used.",
      },
      claims: ["OBP-RFM-010", "OBP-RFM-020"],
    },
    {
      id: "ctg",
      kind: "lab",
      label: "CTG: reduced variability, absent accelerations or decelerations",
      from: [{ id: "chronic", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A heart trace of the baby can show whether the baby is coping or under stress.",
        student: "A reassuring CTG has a normal baseline, normal variability and accelerations. Reduced variability, absent accelerations, decelerations or a sinusoidal pattern (fetal anaemia) suggest compromise.",
      },
      claims: ["OBP-RFM-020"],
    },
    {
      id: "small",
      kind: "sign",
      label: "Small fundal height, low liquor or abnormal Doppler on ultrasound",
      from: [{ id: "chronic", verb: "is suggested by", type: "reveals" }],
      why: "Symphysis-fundal height below expected, an estimated fetal weight or abdominal circumference below the 10th centile, reduced amniotic fluid and raised umbilical artery resistance point to placental insufficiency.",
      claims: ["OBP-RFM-010", "OBP-RFM-020"],
    },
    {
      id: "still",
      kind: "complication",
      label: "Stillbirth or hypoxic injury if compromise is missed",
      from: [
        { id: "chronic", verb: "if unrecognised can end in", type: "risk" },
        { id: "acute", verb: "can rapidly cause", type: "risk" },
      ],
      why: "Many stillbirths are preceded by a period of reduced movements; delayed reporting or false reassurance loses the chance to deliver a compromised baby.",
      claims: ["OBP-RFM-010"],
    },
  ],
  mindMap: [
    { label: "Fetal compromise", items: ["Placental insufficiency", "Fetal growth restriction", "Pre-eclampsia", "Placental abruption", "Cord compression", "Fetomaternal haemorrhage", "Infection"] },
    { label: "Reduced perception", items: ["Anterior placenta", "High body mass index", "Fetal sleep", "Busy or distracted", "Sedating medicines or alcohol", "Polyhydramnios"] },
    { label: "Fetal causes", items: ["Neuromuscular or structural anomaly", "Fetal death"] },
    { label: "Stillbirth risk factors", items: ["Smoking", "Fetal growth restriction", "Hypertension or diabetes", "Older maternal age", "Previous stillbirth", "Recurrent reduced movements"] },
    { label: "Red flags", items: ["No movements", "Recurrent episodes", "Pain or bleeding", "Small for dates", "Raised blood pressure", "Itching"] },
    { label: "Key tests", items: ["Auscultation of fetal heart", "CTG", "Ultrasound growth, liquor and Doppler", "Kleihauer test if fetomaternal haemorrhage suspected"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fewer, weaker or changed movements compared with her baby's usual pattern", node: "report", claims: ["OBP-RFM-020"] },
      { text: "No movements at all", node: "still", presents: ["intrauterine-death"] },
      { text: "Abdominal pain or vaginal bleeding with the change", node: "acute", presents: ["bleeding-antepartum", "abdominal-pain"] },
      { text: "Headache, visual disturbance or swelling (pre-eclampsia)", node: "chronic", presents: ["high-blood-pressure", "headache"] },
      { text: "Itching of hands and feet (obstetric cholestasis)", node: "chronic", presents: ["pruritus"] },
      { text: "Fever or offensive discharge (infection)", node: "acute", presents: ["fever"] },
    ],
    signs: [
      { text: "Fetal heart heard on auscultation, or not heard", node: "report", claims: ["OBP-RFM-020"] },
      { text: "Symphysis-fundal height smaller than expected", node: "small", presents: ["small-for-gestational-age-large-for-gestational-age"] },
      { text: "Tense, tender uterus (abruption)", node: "acute" },
      { text: "Raised maternal blood pressure or proteinuria", node: "chronic" },
    ],
    labs: [
      { text: "Non-reassuring or abnormal CTG", node: "ctg", claims: ["OBP-RFM-020"] },
      { text: "Estimated fetal weight below the 10th centile, reduced liquor, raised umbilical artery resistance", node: "small", claims: ["OBP-RFM-020"] },
      { text: "Raised fetal cells in maternal blood on Kleihauer testing (fetomaternal haemorrhage)", node: "acute" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and risk assessment, maternal observations and urine, and auscultation of the fetal heart",
        shows: {
          beginner: "Checks the baby has a heartbeat and looks for things that make a problem more likely.",
          student: "Gestation, duration and pattern of the change, previous episodes, and stillbirth risk factors (smoking, FGR, hypertension, diabetes, previous stillbirth); fundal height; blood pressure and proteinuria.",
        },
        node: "report",
        claims: ["OBP-RFM-020"],
      },
      { test: "CTG from 28 weeks", shows: "Fetal wellbeing now: baseline, variability, accelerations, decelerations.", node: "ctg", claims: ["OBP-RFM-020"] },
      { test: "Urgent ultrasound if no fetal heart is heard", shows: "Confirms or excludes fetal death.", node: "still", claims: ["OBP-RFM-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound for fetal growth, amniotic fluid and umbilical artery Doppler if risk factors, small fundal height, recurrent RFM or ongoing concern", shows: "Fetal growth restriction and placental insufficiency.", node: "small", claims: ["OBP-RFM-020"] },
    ],
    definitive: [
      { test: "Senior obstetric review of all results to decide between reassurance, further surveillance and delivery", shows: "The overall plan, including timing of birth.", node: "still", claims: ["OBP-RFM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Advise the woman to contact maternity services immediately about reduced movements, not to wait until the next day, and not to rely on a home Doppler device", claims: ["OBP-RFM-001", "OBP-RFM-020"] },
      { action: "Assess the same day: confirm the fetal heart, then CTG; if no heart is heard, urgent ultrasound", claims: ["OBP-RFM-001", "OBP-RFM-020"] },
    ],
    firstLine: [
      { action: "Normal CTG, no risk factors and movements now felt: reassure, explain that normal movements continue to term, and advise returning at once if they reduce again", claims: ["OBP-RFM-020"] },
      { action: "Risk factors, small fundal height or recurrent RFM: arrange ultrasound for growth, liquor and Doppler", claims: ["OBP-RFM-020"] },
    ],
    definitive: [
      { action: "Abnormal CTG or ultrasound: senior obstetric review, with delivery considered according to gestation and severity (with antenatal corticosteroids and magnesium sulfate for neuroprotection when preterm, as indicated)", claims: ["OBP-RFM-020"] },
    ],
    escalation: [
      { action: "Pathological CTG, suspected abruption or absent fetal heart: immediate senior obstetric and neonatal involvement; intrauterine death is managed with bereavement support", claims: ["OBP-RFM-020"] },
    ],
  },
  reasoning: [
    { answer: "A well-oxygenated fetus with a healthy nervous system moves in a regular sleep-wake pattern that the mother learns to recognise." },
    { answer: "Chronic hypoxaemia from placental insufficiency, an acute insult, or simply reduced maternal perception lowers the movements felt." },
    { answer: "A compromised fetus that is not recognised may die or suffer hypoxic injury; most episodes, however, are benign." },
    { answer: "The mother reports fewer, weaker or changed movements; the fundal height may be small and the CTG or scan abnormal." },
    { answer: "Most likely: reduced perception (anterior placenta, distraction, fetal sleep) with a well fetus. Most dangerous: fetal growth restriction with placental insufficiency, abruption, fetomaternal haemorrhage, intrauterine death." },
    { answer: "No movements, recurrent episodes, small for dates, pain or bleeding, raised blood pressure, or a non-reassuring CTG." },
    { answer: "Treat every report as urgent: confirm life, assess wellbeing by CTG, look for growth restriction when at risk, and deliver if the fetus is compromised." },
    { answer: "Gestation, risk factors, CTG and ultrasound findings decide between reassurance, closer surveillance and delivery." },
  ],
  twist: {
    change: "The same woman's CTG shows a normal baseline, good variability and accelerations, and she now feels the baby moving. She has no risk factors: she does not smoke and her fundal height is on the expected centile.",
    consequence: "She can be reassured and sent home with clear advice to return immediately if movements reduce again. Recurrent episodes would prompt an ultrasound for growth and liquor.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why reduced fetal movements can be an early sign of placental insufficiency.",
      prompt: "How does a fetus adapt to a chronically low oxygen supply?",
      keyPoints: ["Placenta supplies less oxygen and nutrients", "Fetus becomes chronically hypoxaemic", "It conserves energy by reducing movements", "Blood is redistributed to the brain, heart and adrenals", "Further decline leads to acidosis and death"],
      model: "When the placenta cannot supply enough oxygen, the fetus becomes hypoxaemic and adapts by conserving energy: it moves less and redistributes blood to the brain, heart and adrenal glands at the expense of the gut, kidneys and limbs. Reduced movements, reduced liquor and slowing growth can therefore come before acidosis and death, which gives a window for delivery.",
      rule: "A quiet baby may be saving oxygen.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman at 33 weeks reports reduced movements for a day and now constant abdominal pain with a small amount of dark vaginal bleeding. Her uterus is hard and tender. The CTG shows a fetal heart rate of 95 per minute.",
      prompt: "What is the most likely cause and what is needed?",
      keyPoints: ["Reduced movements with pain and bleeding", "Tense, tender uterus", "Fetal bradycardia", "Placental abruption", "Resuscitate the mother and expedite birth"],
      model: "Placental abruption with fetal compromise. She needs immediate obstetric, anaesthetic and neonatal involvement, maternal resuscitation and bloods (including crossmatch and clotting), and urgent delivery, usually by emergency caesarean section if the fetus is alive.",
      answerLabel: "Placental abruption",
      rule: "Reduced movements plus pain and a woody uterus: abruption.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 29-year-old woman at 30 weeks with a body mass index of 36 reports feeling fewer movements. Her CTG is reactive with normal variability, her fundal height is on the expected centile and a recent scan showed an anterior placenta with normal growth.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Reduced maternal perception (anterior placenta and higher body mass index) with a well fetus", why: "Correct. Normal CTG and normal growth, with two factors that dampen perception." },
        { text: "Fetal growth restriction", why: "Growth and fundal height are normal.", errorType: "reading" },
        { text: "Placental abruption", why: "No pain, bleeding or uterine tenderness and a normal CTG.", errorType: "discrimination" },
        { text: "Intrauterine fetal death", why: "The CTG shows a live, reactive fetus.", errorType: "reading" },
        { text: "Fetomaternal haemorrhage", why: "Would often give a sinusoidal or abnormal CTG.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Reduced perception is a diagnosis reached after confirming fetal wellbeing; she should still return at once if movements reduce again.",
      rule: "Blame the placenta's position only after the CTG is normal.",
    },
    q4: {
      kind: "investigation",
      stem: "A 32-year-old woman at 37 weeks attends triage with reduced movements since the morning. She is well.",
      lead: "What is the first investigation?",
      options: [
        { text: "Auscultation of the fetal heart with a handheld Doppler or Pinard stethoscope", why: "Correct. Confirms the fetus is alive before anything else." },
        { text: "Ultrasound growth scan", why: "Indicated with risk factors, but confirming the heartbeat and a CTG come first.", errorType: "sequencing" },
        { text: "Kleihauer test", why: "Only if fetomaternal haemorrhage is suspected.", errorType: "application" },
        { text: "Ask her to count 10 kicks at home first", why: "Formal kick counts are not recommended and delay assessment.", errorType: "knowledge" },
        { text: "Full blood count", why: "Does not assess fetal wellbeing.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Confirm the fetal heart first, then a CTG; if no heartbeat is heard, proceed straight to ultrasound.",
      rule: "First check the heart, then trace it.",
    },
    q5: {
      kind: "management",
      stem: "A 28-year-old woman at 34 weeks phones at 10 pm saying the baby has hardly moved since lunchtime. She asks if she can wait until her midwife appointment tomorrow.",
      lead: "What is the most appropriate advice?",
      options: [
        { text: "Come in for assessment now", why: "Correct. Reduced movements need same-day assessment, whatever the time." },
        { text: "Wait until the appointment tomorrow", why: "Delay loses the chance to detect and act on fetal compromise.", errorType: "sequencing" },
        { text: "Use a home Doppler device and come in only if no heartbeat", why: "Hearing a heartbeat at home gives false reassurance.", errorType: "application" },
        { text: "Drink something cold and count kicks for two hours", why: "Delays assessment; there is no safe kick threshold.", errorType: "knowledge" },
        { text: "Reassure her that movements reduce near term", why: "Movements do not normally reduce towards term.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Every episode of reduced fetal movements should be assessed promptly; home devices and waiting are unsafe.",
      rule: "Reduced movements: come in now.",
      safetyCritical: true,
    },
  },
  levels: {
    "A well-oxygenated fetus moves in a regular sleep-wake pattern": { beginner: "A healthy baby moves regularly" },
    "Placental insufficiency: the fetus moves less to save oxygen": { beginner: "A baby short of oxygen moves less" },
    "Acute insult: abruption, cord compression, infection or fetal bleeding": { beginner: "A sudden problem with the baby's supply" },
    "Maternal perception reduced without fetal compromise": { beginner: "Mum feels movements less" },
    "Mother notices fewer, weaker or changed movements": { beginner: "Mum notices fewer movements" },
    "CTG: reduced variability, absent accelerations or decelerations": { beginner: "Baby's heart trace looks worrying" },
    "Small fundal height, low liquor or abnormal Doppler on ultrasound": { beginner: "Scan shows a small baby" },
    "Stillbirth or hypoxic injury if compromise is missed": { beginner: "The baby could die or be harmed" },
  },
  enquiry: {
    opening: "Reduced movements come before many stillbirths, yet most women who report them go on to have healthy babies.",
    questions: [
      {
        question: "Does raising awareness of fetal movements prevent stillbirth?",
        status: "debated",
        answer: {
          beginner: "It is not clear. Teaching women to report changes seems sensible, but studies have not proved it saves babies, and it can lead to more early births.",
          student: "Large studies of awareness campaigns combined with care pathways have not shown a clear reduction in stillbirth, and some increased induction and caesarean rates. Reporting is still advised because reduced movements can be the only warning sign.",
          advanced: "Possible reasons include the low positive predictive value of a single episode, delays between perception and reporting, and the difficulty of improving outcomes when the compromise is already advanced. Which women benefit from which response remains uncertain.",
        },
        discriminate: "Does targeting ultrasound to women with reduced movements and specific risk factors lower stillbirth without increasing unnecessary early delivery?",
        limits: "Stillbirth is rare, so trials need very large numbers, and care pathways differ between units.",
        claims: ["OBP-RFM-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-RFM-010", text: "Normal fetal movement and sleep-wake cycles; timing of first perceived movements; fetal adaptation to chronic hypoxaemia by reduced movement and redistribution; acute causes (abruption, cord compression, infection, fetomaternal haemorrhage); factors reducing maternal perception; association of reduced movements with growth restriction and stillbirth; evidence on awareness strategies. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-RFM-001", text: "NICE NG201: first (booking) appointment by 10+0 weeks, within 2 weeks if contact is after 9+0 weeks; plan 10 routine appointments for nulliparous and 7 for parous women. Assess gestational diabetes risk at booking and offer an oral glucose tolerance test at 24+0 to 28+0 weeks if at risk. Assess pre-eclampsia risk at booking and in the second trimester and advise aspirin for those at risk; measure blood pressure and dipstick urine for protein at every routine appointment; over 20+0 weeks, first hypertension of 140/90 mmHg or more needs secondary care within 24 hours, and 160/110 mmHg or more the same day. Assess fetal growth restriction risk at booking and in the second trimester; symphysis fundal height at each appointment after 24+0 weeks (not more than every 2 weeks), plotted on a chart; scan if small (offer) or large (consider) for dates; no routine scans after 28 weeks in uncomplicated singleton pregnancies. After 24+0 weeks ask about fetal movements and advise contacting maternity services at any time with concerns.", source: "nice-ng201", locator: "NG201 1.1.4 to 1.1.8, 1.2.21 to 1.2.34", review: "unreviewed" },
    { id: "OBP-RFM-020", text: "No formal kick count; advise women to report reduced movements immediately and not to use home Doppler devices; history and stillbirth risk assessment; auscultation of the fetal heart first, then CTG from 28 weeks; urgent ultrasound if no heart is heard; ultrasound for growth, liquor and Doppler when there are risk factors, small fundal height or recurrent episodes; reassurance with return advice when normal; senior review and delivery planning with corticosteroids and magnesium sulfate when preterm; Kleihauer testing when fetomaternal haemorrhage is suspected. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
