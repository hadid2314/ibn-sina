import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Small or large for gestational age: what sets fetal growth, how constitutional smallness, placental insufficiency,
 * fetal disease and maternal hyperglycaemia push a fetus off its expected centile, how growth is detected and
 * monitored, and the risks to the baby before and after birth. Teaching draft, not clinically reviewed. Investigation
 * and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const smallForGestationalAgeLargeForGestationalAge: TopicPage = {
  slug: "small-for-gestational-age-large-for-gestational-age",
  vignette: {
    text:
      "A 38-year-old woman at 32 weeks in her second pregnancy has a routine midwife check. She smokes and had pre-eclampsia in her first pregnancy, when her son was born small at 37 weeks. Her symphysis-fundal height is 28 cm, below the expected range on her customised growth chart, and lower than her measurement two weeks ago would predict. She feels the baby moving normally. Blood pressure 134/86 mmHg, urine dipstick negative for protein.",
    question: "What is the concern, and which investigation decides how she is monitored?",
    reveal:
      "The fetus may be small for gestational age, and with her risk factors (smoking, previous pre-eclampsia and a previous small baby) placental insufficiency causing fetal growth restriction is the main concern. She needs an ultrasound for estimated fetal weight, abdominal circumference, amniotic fluid and umbilical artery Doppler. If the fetus is small, the umbilical artery Doppler is the key surveillance test: normal Doppler suggests a lower-risk, possibly constitutionally small baby, while raised resistance or absent or reversed end-diastolic flow indicates placental disease and may need delivery, with corticosteroids if preterm. She should be supported to stop smoking and watched for pre-eclampsia.",
  },
  summary: {
    beginner:
      "Some babies in the womb are smaller or bigger than expected for how far along the pregnancy is. Many small babies are simply small like their parents and healthy, but some are small because the afterbirth (placenta) is not feeding them well, and those babies are at risk. Large babies are often linked to high blood sugar in the mother and can get stuck at birth or have low sugar afterwards. Measuring the bump and ultrasound scans pick out the babies who need closer care.",
    student:
      "Small for gestational age (SGA) usually means an estimated fetal weight or abdominal circumference below the 10th centile; severe SGA is below the 3rd centile. Large for gestational age (LGA) is above the 90th centile; macrosomia usually refers to a birthweight over 4 kg. SGA is not the same as fetal growth restriction (FGR): some SGA fetuses are constitutionally small and healthy, while FGR is a fetus failing to reach its growth potential, most often from placental insufficiency, and can occur in a fetus above the 10th centile. Other causes of SGA: aneuploidy, structural anomalies, congenital infection and maternal factors (smoking, substance use, undernutrition). LGA causes: constitutional, maternal diabetes or obesity, and rare overgrowth syndromes. Symphysis-fundal height (SFH) is plotted from 24 weeks; serial ultrasound is used for women at risk or when SFH is unreliable; umbilical artery Doppler is the main surveillance test in SGA.",
    advanced:
      "Asymmetric growth (abdominal circumference falling more than head size) reflects brain-sparing redistribution in placental insufficiency, whereas symmetric smallness points to early insults, aneuploidy or infection, though the distinction is imperfect. Ultrasound estimates of fetal weight carry a substantial error, particularly at the extremes, so decisions to induce for suspected macrosomia balance a modest reduction in shoulder dystocia against more intervention. Babies who were growth-restricted have higher later risks of cardiovascular and metabolic disease, consistent with developmental programming.",
  },
  normal: {
    beginner: "A baby grows at a rate set by its genes and by how much food and oxygen the afterbirth can pass across from the mother.",
    student:
      "Fetal growth depends on genetic potential, maternal nutrition and glucose, and placental transfer. Glucose crosses the placenta by facilitated diffusion; fetal insulin, insulin-like growth factors and amino acids drive growth, particularly fat deposition in the third trimester.",
    advanced: "Customised growth charts adjust expected size for maternal height, weight, ethnicity and parity, aiming to separate the constitutionally small from the pathologically small better than population charts.",
  },
  keyPoints: [
    "SGA: estimated fetal weight or abdominal circumference below the 10th centile; LGA: above the 90th.",
    "Not every SGA fetus is growth-restricted, and not every growth-restricted fetus is SGA.",
    "Measure and plot symphysis-fundal height from 24 weeks; scan when small, static or unreliable.",
    "Umbilical artery Doppler is the key surveillance test in an SGA fetus.",
    "LGA: check for diabetes; plan for shoulder dystocia risk and neonatal hypoglycaemia.",
  ],
  mechanism: [
    {
      id: "growth",
      kind: "trigger",
      label: "Fetal growth set by genes, placental supply and maternal glucose",
      why: {
        beginner: "How big a baby grows depends on its genes and how much food and oxygen reach it through the afterbirth.",
        student: "Genetic potential sets the target; placental transfer of oxygen, glucose and amino acids, and fetal insulin and growth factors, determine whether it is reached.",
      },
      claims: ["OBP-SGA-010"],
    },
    {
      id: "constit",
      kind: "process",
      label: "Constitutionally small or large but healthy",
      from: [{ id: "growth", verb: "varies normally, giving", type: "causes" }],
      why: {
        beginner: "Some babies are small or big simply because their parents are, and they are healthy.",
        student: "Steady growth along a low or high centile with normal liquor and Doppler, and normal anatomy; customised charts reduce misclassification.",
      },
      claims: ["OBP-SGA-010"],
    },
    {
      id: "placenta",
      kind: "process",
      label: "Placental insufficiency restricts supply (growth restriction)",
      from: [{ id: "growth", verb: "falls short when", type: "causes" }],
      predict: "Why does the abdomen of a growth-restricted fetus fall behind the head?",
      why: {
        beginner: "If the afterbirth does not work well, the baby does not get enough food and oxygen to grow.",
        student: "Poor spiral artery remodelling, often with pre-eclampsia, smoking, hypertension, renal disease or antiphospholipid syndrome, raises placental resistance and limits transfer. Growth slows and centiles fall.",
      },
      claims: ["OBP-SGA-010"],
    },
    {
      id: "fetal",
      kind: "process",
      label: "Fetal causes: aneuploidy, anomalies or congenital infection",
      from: [{ id: "growth", verb: "is limited when", type: "causes" }],
      why: {
        beginner: "Sometimes the baby itself has a condition that stops it growing normally.",
        student: "Chromosomal abnormalities (such as trisomy 18), structural anomalies and congenital infections (cytomegalovirus, toxoplasmosis, rubella) cause early, often symmetric, smallness.",
      },
      claims: ["OBP-SGA-010"],
    },
    {
      id: "glucose",
      kind: "process",
      label: "Maternal hyperglycaemia drives fetal hyperinsulinaemia (LGA)",
      from: [{ id: "growth", verb: "is exceeded when", type: "causes" }],
      why: {
        beginner: "If the mother's blood sugar is high, extra sugar crosses to the baby, who makes extra insulin and lays down extra fat.",
        student: "Maternal glucose crosses the placenta but insulin does not; the fetal pancreas responds with hyperinsulinaemia, an anabolic hormone, causing macrosomia with fat deposited around the shoulders and trunk. Maternal obesity also raises LGA risk.",
      },
      claims: ["OBP-SGA-010"],
    },
    {
      id: "spare",
      kind: "process",
      label: "Blood redistributed to the brain (brain-sparing)",
      from: [{ id: "placenta", verb: "is compensated by", type: "compensates" }],
      why: {
        beginner: "The baby sends the blood it has to the brain first, so the body and liver get less and the tummy measures small.",
        student: "Hypoxaemia redirects flow to the brain, heart and adrenals; liver glycogen and fat stores fall, so abdominal circumference falls behind head size, kidney perfusion falls (oligohydramnios) and middle cerebral artery resistance drops.",
      },
      claims: ["OBP-SGA-010"],
    },
    {
      id: "sfh",
      kind: "sign",
      label: "Symphysis-fundal height off the expected centile or static",
      from: [
        { id: "placenta", verb: "is suggested by", type: "reveals" },
        { id: "glucose", verb: "is suggested by", type: "reveals" },
      ],
      why: "SFH below the 10th centile or static growth on serial measurements suggests SGA; SFH above the expected range suggests LGA or polyhydramnios. SFH is less reliable with high body mass index, fibroids or multiple pregnancy.",
      claims: ["OBP-SGA-001", "OBP-SGA-020"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "Ultrasound: estimated fetal weight centile, liquor and umbilical artery Doppler",
      from: [{ id: "spare", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan measures the baby, the fluid around it and blood flow in the cord to show whether the afterbirth is struggling.",
        student: "Estimated fetal weight and abdominal circumference centiles, growth velocity on serial scans, amniotic fluid volume, and umbilical artery Doppler (raised resistance, then absent or reversed end-diastolic flow). Middle cerebral artery and ductus venosus Doppler add information in severe or early FGR.",
      },
      claims: ["OBP-SGA-020"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Stillbirth, birth hypoxia, shoulder dystocia and neonatal hypoglycaemia",
      from: [
        { id: "placenta", verb: "if unrecognised can cause", type: "risk" },
        { id: "glucose", verb: "can cause", type: "risk" },
      ],
      why: "Growth-restricted babies are at risk of stillbirth, intrapartum hypoxia, hypothermia, hypoglycaemia and polycythaemia. Macrosomic babies, especially of mothers with diabetes, risk shoulder dystocia, brachial plexus injury and neonatal hypoglycaemia from persisting hyperinsulinaemia.",
      claims: ["OBP-SGA-010"],
    },
  ],
  mindMap: [
    { label: "Small: placental", items: ["Pre-eclampsia", "Chronic hypertension", "Smoking", "Renal disease", "Antiphospholipid syndrome", "Previous SGA baby"] },
    { label: "Small: fetal and other", items: ["Constitutionally small", "Aneuploidy", "Structural anomaly", "Congenital infection (cytomegalovirus)", "Alcohol or drug use", "Multiple pregnancy"] },
    { label: "Large", items: ["Constitutionally large", "Pre-existing or gestational diabetes", "Maternal obesity", "Previous large baby", "Overgrowth syndromes", "Wrong dates"] },
    { label: "Red flags", items: ["Static growth", "Reduced liquor", "Abnormal umbilical artery Doppler", "Reduced fetal movements", "Pre-eclampsia", "Polyhydramnios with LGA"] },
    { label: "Key tests", items: ["Symphysis-fundal height on a growth chart", "Ultrasound biometry", "Amniotic fluid", "Umbilical artery Doppler", "CTG", "Glucose tolerance test for LGA"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none; found at routine fundal height measurement or scan", node: "sfh", claims: ["OBP-SGA-020"] },
      { text: "Reduced fetal movements", node: "placenta", presents: ["reduced-change-in-foetal-movements"] },
      { text: "Headache, visual disturbance or swelling (pre-eclampsia)", node: "placenta", presents: ["high-blood-pressure", "headache"] },
      { text: "Thirst or a raised glucose on testing (LGA with diabetes)", node: "glucose", presents: ["polydipsia-thirst"] },
    ],
    signs: [
      { text: "Fundal height below the expected centile or static on serial measurements", node: "sfh", claims: ["OBP-SGA-020"] },
      { text: "Fundal height above the expected centile or a tense, enlarged uterus (polyhydramnios)", node: "sfh" },
      { text: "Raised maternal blood pressure or proteinuria", node: "placenta" },
      { text: "After birth: thin baby with little subcutaneous fat, or a large plethoric baby with low glucose", node: "risk", presents: ["prematurity-presentation"] },
    ],
    labs: [
      { text: "Estimated fetal weight or abdominal circumference below the 10th or above the 90th centile", node: "scan", claims: ["OBP-SGA-020"] },
      { text: "Raised umbilical artery resistance, absent or reversed end-diastolic flow; reduced liquor", node: "scan", claims: ["OBP-SGA-020"] },
      { text: "Abnormal glucose tolerance test in LGA", node: "glucose", claims: ["OBP-SGA-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Risk assessment at booking and symphysis-fundal height plotted on a growth chart from 24 weeks",
        shows: {
          beginner: "Finds women whose babies are more likely to be small or big and measures the bump at each visit.",
          student: "Women with major risk factors for SGA, or in whom SFH is unreliable, are offered serial growth scans instead of relying on SFH.",
        },
        node: "sfh",
        claims: ["OBP-SGA-001"],
      },
      { test: "Ultrasound biometry, estimated fetal weight, amniotic fluid and umbilical artery Doppler", shows: "Confirms SGA or LGA and, with serial scans, the growth trajectory; Doppler identifies placental insufficiency.", node: "scan", claims: ["OBP-SGA-020"] },
    ],
    confirmatory: [
      { test: "Detailed anatomy scan and consideration of karyotyping or infection screening in severe or early SGA", shows: "Aneuploidy, structural anomalies and congenital infection.", node: "fetal", claims: ["OBP-SGA-020"] },
      { test: "Glucose tolerance test and liquor assessment in LGA", shows: "Gestational diabetes; polyhydramnios.", node: "glucose", claims: ["OBP-SGA-020"] },
    ],
    definitive: [
      { test: "Serial Doppler surveillance (umbilical artery, with middle cerebral artery and ductus venosus in early FGR) and CTG", shows: "Deterioration that prompts delivery.", node: "spare", claims: ["OBP-SGA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected SGA on fundal height: arrange ultrasound for growth, liquor and umbilical artery Doppler; check maternal blood pressure and urine", claims: ["OBP-SGA-001"] },
    ],
    firstLine: [
      { action: "Prevention and risk reduction: smoking cessation support; aspirin for women at high risk of pre-eclampsia; serial scans for women at high risk of SGA", claims: ["OBP-SGA-001", "OBP-SGA-020"] },
      { action: "SGA with normal Doppler: continued surveillance with serial growth and Doppler scans; advise on reduced fetal movements", claims: ["OBP-SGA-020"] },
    ],
    definitive: [
      { action: "SGA with abnormal Doppler or static growth: increased surveillance and timed delivery by a senior obstetrician, with antenatal corticosteroids and magnesium sulfate when preterm, and continuous CTG in labour", claims: ["OBP-SGA-020"] },
      { action: "LGA: test for and treat diabetes; discuss options for timing and mode of birth, including the uncertainty of weight estimates; prepare for shoulder dystocia", claims: ["OBP-SGA-020"] },
    ],
    escalation: [
      { action: "Absent or reversed end-diastolic flow, abnormal CTG or reduced fetal movements: urgent senior obstetric review and neonatal involvement; after birth, monitor glucose and temperature in small and large babies", claims: ["OBP-SGA-020"] },
    ],
  },
  reasoning: [
    { answer: "Fetal growth follows a genetic target and depends on placental transfer of oxygen, glucose and amino acids and on fetal insulin." },
    { answer: "Placental insufficiency, fetal disease or maternal factors limit growth; maternal hyperglycaemia drives fetal hyperinsulinaemia and overgrowth." },
    { answer: "Growth-restricted fetuses redistribute blood, lose liquor and risk stillbirth and hypoxia; macrosomic fetuses risk shoulder dystocia and neonatal hypoglycaemia." },
    { answer: "Usually found on fundal height or scan; sometimes reduced fetal movements or features of pre-eclampsia or diabetes." },
    { answer: "Small: most often constitutional, then placental insufficiency (the most dangerous), aneuploidy, anomaly, infection, wrong dates. Large: constitutional, diabetes, obesity, polyhydramnios, overgrowth syndromes, wrong dates." },
    { answer: "Static growth, reduced liquor, absent or reversed end-diastolic flow, reduced movements, pre-eclampsia, abnormal CTG." },
    { answer: "Confirm size by ultrasound, separate healthy small from growth-restricted with Doppler and growth velocity, and time delivery to balance stillbirth risk against prematurity." },
    { answer: "Doppler findings, growth velocity, gestation, maternal disease and diabetes control change the surveillance interval and timing of birth." },
  ],
  twist: {
    change: "Instead, the same woman's fundal height at 32 weeks is 37 cm, above the expected range. Ultrasound shows an estimated fetal weight above the 90th centile and increased amniotic fluid.",
    consequence: "Now the question is LGA: she needs a glucose tolerance test for gestational diabetes, review of fetal anatomy given polyhydramnios, and a birth plan discussing timing and the risk of shoulder dystocia, with neonatal glucose monitoring if diabetes is confirmed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why babies of mothers with poorly controlled diabetes tend to be large, and why they can become hypoglycaemic after birth.",
      prompt: "Which molecule crosses the placenta, and which does not?",
      keyPoints: ["Maternal glucose crosses the placenta", "Maternal insulin does not", "Fetal pancreas responds with hyperinsulinaemia", "Insulin is anabolic, increasing fat and growth", "After cord clamping glucose supply stops but high insulin persists, causing hypoglycaemia"],
      model: "Glucose crosses the placenta by facilitated diffusion, but maternal insulin does not. High maternal glucose stimulates the fetal pancreas to produce more insulin, which acts as a growth hormone in the fetus, increasing fat and organ size, especially around the shoulders and trunk. At birth the glucose supply stops abruptly while the baby's insulin stays high, so blood glucose falls.",
      rule: "Mother's sugar crosses, baby's insulin follows.",
    },
    q2: {
      kind: "recognition",
      stem: "At 30 weeks a scan shows an abdominal circumference below the 3rd centile with a normal head circumference, reduced amniotic fluid and absent end-diastolic flow in the umbilical artery. The mother has chronic hypertension.",
      prompt: "What is the diagnosis and why is it urgent?",
      keyPoints: ["Severe SGA with asymmetric growth", "Reduced liquor from reduced renal perfusion", "Absent end-diastolic flow means high placental resistance", "Fetal growth restriction from placental insufficiency", "High risk of stillbirth: senior review, corticosteroids and planned delivery"],
      model: "Fetal growth restriction from placental insufficiency, with brain-sparing (abdomen smaller than head), oligohydramnios and absent end-diastolic flow. The risk of fetal hypoxia and stillbirth is high, so she needs urgent senior obstetric and neonatal input, intensive surveillance, corticosteroids and magnesium sulfate as indicated, and planned delivery.",
      answerLabel: "Fetal growth restriction from placental insufficiency",
      rule: "Small abdomen, little fluid, absent flow: the placenta is failing.",
    },
    q3: {
      kind: "discrimination",
      stem: "A healthy 25-year-old woman of short stature, who does not smoke, has a fetus measuring on the 7th centile at 28 and 34 weeks. Growth has followed the centile, liquor is normal and umbilical artery Doppler is normal.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Constitutionally small but healthy fetus", why: "Correct. Steady growth along a low centile with normal liquor and Doppler in a small mother." },
        { text: "Fetal growth restriction from placental insufficiency", why: "Would show falling centiles, reduced liquor or abnormal Doppler.", errorType: "reading" },
        { text: "Trisomy 18", why: "Usually severe, early growth restriction with structural anomalies.", errorType: "discrimination" },
        { text: "Congenital cytomegalovirus infection", why: "Often with other ultrasound findings and symmetric, progressive smallness.", errorType: "discrimination" },
        { text: "Gestational diabetes", why: "Causes large, not small, babies.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "SGA is a size; growth restriction is a failure of growth. Normal velocity, liquor and Doppler point to a constitutionally small fetus, though surveillance continues.",
      rule: "Small and steady with normal Doppler: probably just small.",
    },
    q4: {
      kind: "investigation",
      stem: "An ultrasound at 33 weeks shows an estimated fetal weight on the 5th centile.",
      lead: "Which test is most useful for deciding how closely to monitor and when to deliver?",
      options: [
        { text: "Umbilical artery Doppler", why: "Correct. The main surveillance test in SGA; abnormal results identify placental disease and guide timing of birth." },
        { text: "Maternal full blood count", why: "Does not assess fetal condition.", errorType: "application" },
        { text: "Symphysis-fundal height measurement weekly", why: "Too imprecise once SGA is confirmed by scan.", errorType: "sequencing" },
        { text: "Maternal HbA1c", why: "Relevant to LGA and diabetes, not to the surveillance of a small fetus.", errorType: "discrimination" },
        { text: "Amniocentesis for all SGA fetuses", why: "Considered only for severe early SGA or with anomalies.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Doppler separates the healthy small fetus from the growth-restricted one and determines the surveillance interval and timing of delivery.",
      rule: "Small on scan: look at the cord flow.",
    },
    q5: {
      kind: "management",
      stem: "At booking, a 41-year-old woman who smokes and had a previous baby born below the 10th centile asks how her pregnancy will be monitored.",
      lead: "What is the most appropriate plan?",
      options: [
        { text: "Serial ultrasound growth scans with umbilical artery Doppler from the third trimester, plus smoking cessation support", why: "Correct. Major risk factors for SGA: fundal height alone is not enough." },
        { text: "Symphysis-fundal height only, as for low-risk women", why: "Misses SGA in high-risk women; serial scans are needed.", errorType: "threshold" },
        { text: "Planned caesarean section at 37 weeks", why: "Mode and timing depend on findings, not on risk factors alone.", errorType: "application" },
        { text: "A single scan at 36 weeks", why: "Too late and too infrequent to detect slowing growth.", errorType: "sequencing" },
        { text: "Routine high-calorie diet to increase fetal size", why: "Maternal overeating does not correct placental insufficiency.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Women at high risk of SGA have serial growth and Doppler scans; modifiable risks such as smoking are addressed early.",
      rule: "High risk of small: scan serially.",
      safetyCritical: true,
    },
  },
  levels: {
    "Fetal growth set by genes, placental supply and maternal glucose": { beginner: "Genes and food set baby's size" },
    "Constitutionally small or large but healthy": { beginner: "Just a small or big healthy baby" },
    "Placental insufficiency restricts supply (growth restriction)": { beginner: "The afterbirth cannot feed the baby" },
    "Fetal causes: aneuploidy, anomalies or congenital infection": { beginner: "A problem in the baby itself" },
    "Maternal hyperglycaemia drives fetal hyperinsulinaemia (LGA)": { beginner: "Mum's high sugar makes a big baby" },
    "Blood redistributed to the brain (brain-sparing)": { beginner: "Blood goes to the brain first" },
    "Symphysis-fundal height off the expected centile or static": { beginner: "The bump measures too small or big" },
    "Ultrasound: estimated fetal weight centile, liquor and umbilical artery Doppler": { beginner: "A scan measures the baby and blood flow" },
    "Stillbirth, birth hypoxia, shoulder dystocia and neonatal hypoglycaemia": { beginner: "Risks for the baby at and after birth" },
  },
  enquiry: {
    opening: "Two babies of the same weight can carry very different risks: one is healthy and small, the other is starving.",
    questions: [
      {
        question: "Do customised growth charts identify at-risk babies better than population charts?",
        status: "debated",
        answer: {
          beginner: "Experts disagree. Charts adjusted for the mother's size and background seem to pick out at-risk babies better, but studies do not all agree.",
          student: "Customised charts adjust expected weight for maternal height, weight, parity and ethnicity. Some studies show they identify babies at higher risk of stillbirth better; others find similar performance to well-made population standards, and the benefit may come from the care pathway as much as the chart.",
          advanced: "Adjusting for characteristics such as ethnicity assumes that differences in size are physiological rather than reflecting disadvantage or disease, which is itself contested. Growth velocity and Doppler may matter more than any single centile cut-off.",
        },
        discriminate: "In the same population, do customised or international standard charts better predict stillbirth and neonatal morbidity when used with the same surveillance pathway?",
        limits: "Comparisons are mostly observational and depend on scan quality, ascertainment and the actions taken after detection.",
        claims: ["OBP-SGA-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-SGA-010", text: "Determinants of fetal growth; definitions of SGA, LGA, macrosomia and fetal growth restriction; constitutional smallness; placental insufficiency and its risk factors; fetal causes including aneuploidy and congenital infection; maternal hyperglycaemia and fetal hyperinsulinaemia (Pedersen hypothesis); brain-sparing redistribution and asymmetric growth; neonatal and obstetric complications; developmental programming; debate over customised charts. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-SGA-001", text: "NICE NG201: first (booking) appointment by 10+0 weeks, within 2 weeks if contact is after 9+0 weeks; plan 10 routine appointments for nulliparous and 7 for parous women. Assess gestational diabetes risk at booking and offer an oral glucose tolerance test at 24+0 to 28+0 weeks if at risk. Assess pre-eclampsia risk at booking and in the second trimester and advise aspirin for those at risk; measure blood pressure and dipstick urine for protein at every routine appointment; over 20+0 weeks, first hypertension of 140/90 mmHg or more needs secondary care within 24 hours, and 160/110 mmHg or more the same day. Assess fetal growth restriction risk at booking and in the second trimester; symphysis fundal height at each appointment after 24+0 weeks (not more than every 2 weeks), plotted on a chart; scan if small (offer) or large (consider) for dates; no routine scans after 28 weeks in uncomplicated singleton pregnancies. After 24+0 weeks ask about fetal movements and advise contacting maternity services at any time with concerns.", source: "nice-ng201", locator: "NG201 1.1.4 to 1.1.8, 1.2.21 to 1.2.34", review: "unreviewed" },
    { id: "OBP-SGA-020", text: "Risk assessment at booking; symphysis-fundal height on a growth chart from 24 weeks; serial growth scans for high-risk women or when fundal height is unreliable; ultrasound biometry, liquor and umbilical artery Doppler; anatomy scan, karyotyping and infection screening in severe early SGA; middle cerebral artery and ductus venosus Doppler in early FGR; smoking cessation and aspirin for high pre-eclampsia risk; surveillance and senior-led timed delivery with corticosteroids and magnesium sulfate when preterm; glucose tolerance testing and birth planning in LGA; neonatal glucose and temperature monitoring. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
