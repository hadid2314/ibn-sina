import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Multiple pregnancy (twins and higher-order). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; scan schedules, timing and mode of birth are not yet checked against UK guidance.
 */
export const multiplePregnancy: TopicPage = {
  slug: "multiple-pregnancy",
  vignette: {
    text:
      "A 36-year-old woman who conceived by in vitro fertilisation attends her 12-week scan after weeks of severe sickness. The sonographer sees two fetuses, each in its own amniotic sac, sharing a single placenta; the thin dividing membrane meets the placenta at a right angle. At a scan at 20 weeks one twin is smaller with very little fluid around it and an empty-looking bladder, and the other has a great deal of fluid and a full bladder. Her abdomen has become tight and uncomfortable over a few days.",
    question: "Why does it matter so much that these twins share one placenta, and what is happening between them?",
    reveal:
      "Monochorionic diamniotic twins with twin-to-twin transfusion syndrome. Blood vessel connections across the shared placenta are passing blood from one twin (the donor, small with little fluid) to the other (the recipient, overloaded with excess fluid). It threatens both babies and needs urgent referral to a fetal medicine centre, where fetoscopic laser ablation of the connecting vessels is the main treatment. Chorionicity, fixed at the first-trimester scan, is what determined that this could happen.",
  },
  summary: {
    beginner:
      "A multiple pregnancy is one with twins or more. Twins can come from two eggs (non-identical) or from one egg that splits (identical). What matters most for safety is whether the babies share a placenta, which is checked on the first scan. Carrying more than one baby makes common pregnancy problems more likely for the mother, and the babies are more likely to come early or grow unevenly. These pregnancies have extra scans, specialist care and a planned earlier birth.",
    student:
      "Dizygotic twins (two oocytes) are always dichorionic diamniotic (DCDA). Monozygotic twins (one zygote that splits) may be DCDA, monochorionic diamniotic (MCDA), monochorionic monoamniotic (MCMA) or conjoined, depending on when the split occurs. Chorionicity is determined by ultrasound at 11 to 14 weeks: the lambda sign indicates dichorionic, the T sign monochorionic. Maternal risks: hyperemesis, anaemia, pre-eclampsia, gestational diabetes, antepartum and postpartum haemorrhage, operative birth and venous thromboembolism. Fetal risks: preterm birth (the major cause of harm), growth restriction, congenital anomalies, stillbirth and, in monochorionic twins, twin-to-twin transfusion syndrome (TTTS). Care is in a specialist clinic with serial scans; uncomplicated DCDA twins are offered birth at 37 weeks, MCDA at 36 weeks and MCMA earlier by caesarean section.",
    advanced:
      "Zygosity and chorionicity are not the same: about a third of monozygotic twins are dichorionic, so same-sex DCDA twins may be identical. Monochorionic risks arise from the placental vascular anastomoses, which also mean that the death of one twin can cause acute hypotension, brain injury or death in the survivor. Screening for trisomies is less straightforward, and cervical length and other predictors of preterm birth perform less well than in singletons; no intervention reliably prevents preterm twin birth.",
  },
  normal: {
    beginner: "Usually one egg is released and fertilised, one baby grows with its own placenta and bag of water, and the womb stretches gradually until labour at about 40 weeks.",
    student:
      "A single blastocyst implants; the outer chorion forms the placenta and the inner amnion forms the sac. Maternal plasma volume, cardiac output and iron and folate needs rise in proportion to the size of the conception, and uterine stretch contributes to the onset of labour.",
    advanced: "In a monozygotic conception the structures already formed when the embryo splits are shared: the chorion differentiates at about day 3 and the amnion at about day 8.",
  },
  keyPoints: [
    "Chorionicity, not zygosity, determines risk; fix it at the first-trimester scan (lambda sign dichorionic, T sign monochorionic).",
    "Every maternal complication of pregnancy is more common; preterm birth is the main fetal danger.",
    "Monochorionic twins need scans every two weeks from 16 weeks to detect TTTS.",
    "Sudden abdominal distension or breathlessness in a monochorionic pregnancy: think TTTS with polyhydramnios.",
    "Planned birth: DCDA at 37 weeks, MCDA at 36 weeks; anticipate postpartum haemorrhage.",
  ],
  mechanism: [
    {
      id: "origin",
      kind: "trigger",
      label: "Two eggs are fertilised, or one embryo splits",
      why: {
        beginner: "Non-identical twins come from two eggs released together. Identical twins come from one fertilised egg that divides in two.",
        student: "Dizygotic twinning is more likely with assisted conception (ovulation induction, transfer of more than one embryo), increasing maternal age and parity, a maternal family history and West African ancestry. Monozygotic twinning occurs at a fairly constant rate worldwide and is slightly increased by assisted conception.",
      },
      claims: ["OB-MP-010"],
    },
    {
      id: "chorion",
      kind: "process",
      label: "Timing of the split sets chorionicity and amnionicity",
      from: [{ id: "origin", verb: "determines", type: "causes" }],
      predict: "The chorion forms at about day 3 and the amnion at about day 8. What will twins share if the embryo splits on day 5?",
      why: {
        beginner: "If the egg splits very early each baby builds its own placenta. If it splits a few days later they share one placenta, and later still they share one bag of water too.",
        student: "Split in the first 3 days: DCDA. Days 4 to 8: MCDA (the commonest monozygotic pattern). Days 8 to 12: MCMA. After about day 13: conjoined twins. Dizygotic twins are always DCDA.",
      },
      claims: ["OB-MP-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "First-trimester ultrasound: lambda sign or T sign",
      from: [{ id: "chorion", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "An early scan shows how many babies, placentas and sacs there are. This is easiest to see at about 12 weeks.",
        student: "Lambda (twin peak) sign: placental tissue extends into a thick membrane, indicating dichorionic. T sign: a thin membrane meets one placenta at a right angle, indicating monochorionic. No membrane: monoamniotic. The scan also dates the pregnancy and labels the twins.",
      },
      claims: ["OB-MP-001"],
    },
    {
      id: "load",
      kind: "process",
      label: "Larger placental mass and uterine over-distension",
      from: [{ id: "origin", verb: "leads to", type: "causes" }],
      why: {
        beginner: "More baby and more placenta mean more hormones, more demand on the mother's blood and body, and a womb that stretches further and sooner.",
        student: "Higher hCG and placental hormone levels, greater expansion of plasma volume and cardiac output, higher iron and folate requirements, more insulin resistance and a larger placental bed.",
      },
      claims: ["OB-MP-010"],
    },
    {
      id: "symptoms",
      kind: "sign",
      label: "Uterus large for dates, marked sickness, breathlessness",
      from: [{ id: "load", verb: "shows as", type: "causes" }],
      why: {
        beginner: "The bump is bigger than expected, sickness is worse, and later there is more breathlessness, backache, heartburn and swelling.",
        student: "Hyperemesis, a symphysis-fundal height ahead of dates, multiple fetal poles and exaggerated pressure symptoms. Most multiple pregnancies are now found at the dating scan before any of this is noticed.",
      },
      claims: ["OB-MP-010"],
    },
    {
      id: "maternal",
      kind: "complication",
      label: "Anaemia, pre-eclampsia, gestational diabetes, haemorrhage",
      from: [{ id: "load", verb: "increases the risk of", type: "risk" }],
      why: {
        beginner: "The extra demands make low iron, high blood pressure, pregnancy diabetes and heavy bleeding at birth more likely.",
        student: "Dilution and iron and folate depletion cause anaemia; a larger placental mass raises pre-eclampsia and gestational diabetes risk; an over-distended uterus with a large placental site contracts poorly, causing postpartum haemorrhage. Also placenta praevia, operative birth and venous thromboembolism.",
      },
      claims: ["OB-MP-010"],
    },
    {
      id: "preterm",
      kind: "complication",
      label: "Preterm labour and birth",
      from: [{ id: "load", verb: "through uterine stretch causes", type: "risk" }],
      why: {
        beginner: "The stretched womb tends to go into labour early, and doctors sometimes need to deliver the babies early. Most twins are born before 37 weeks.",
        student: "Spontaneous preterm labour, preterm rupture of membranes and iatrogenic early birth. Prematurity accounts for most of the excess neonatal death and cerebral palsy in twins.",
      },
      claims: ["OB-MP-010"],
    },
    {
      id: "ttts",
      kind: "complication",
      label: "Twin-to-twin transfusion syndrome (monochorionic)",
      from: [{ id: "chorion", verb: "if the placenta is shared, vessel connections can cause", type: "risk" }],
      why: {
        beginner: "Blood vessels in a shared placenta link the two babies. If more blood flows one way, one baby is drained and the other is overloaded.",
        student: "Unbalanced arteriovenous anastomoses. Donor: hypovolaemia, oliguria, oligohydramnios, growth restriction ('stuck twin'). Recipient: hypervolaemia, polyuria, polyhydramnios, cardiac failure and hydrops. Usually presents between 16 and 24 weeks.",
      },
      claims: ["OB-MP-010"],
    },
    {
      id: "fetal",
      kind: "complication",
      label: "Growth restriction, anomalies, cord accidents, stillbirth",
      from: [
        { id: "load", verb: "with competition for placental supply risks", type: "risk" },
        { id: "chorion", verb: "if sacs or placenta are shared adds to", type: "worsens" },
      ],
      why: {
        beginner: "One or both babies may grow slowly. Twins who share a sac can tangle their cords.",
        student: "Growth restriction and discordance, a higher rate of congenital anomalies (especially monozygotic), cord entanglement in MCMA twins, single or double intrauterine death, and malpresentation and cord prolapse in labour.",
      },
      claims: ["OB-MP-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Dizygotic: always DCDA", "Monozygotic DCDA", "MCDA", "MCMA", "Conjoined", "Triplets and higher"] },
    { label: "Risk factors (dizygotic)", items: ["Assisted conception", "Older maternal age", "High parity", "Maternal family history", "West African ancestry"] },
    { label: "Maternal risks", items: ["Hyperemesis", "Anaemia", "Pre-eclampsia", "Gestational diabetes", "Antepartum and postpartum haemorrhage", "Operative birth", "Venous thromboembolism"] },
    { label: "Fetal risks", items: ["Preterm birth", "Growth restriction", "Congenital anomaly", "TTTS", "Twin anaemia polycythaemia sequence", "Cord entanglement (MCMA)", "Stillbirth", "Cerebral palsy"] },
    { label: "Care", items: ["Specialist multidisciplinary clinic", "Chorionicity at 11 to 14 weeks", "Extra blood counts, iron and folic acid", "Aspirin if risk factors", "Serial scans", "Planned timing of birth", "Active third stage"] },
  ],
  presentation: {
    symptoms: [
      { text: "Severe nausea and vomiting in early pregnancy", node: "symptoms", presents: ["hyperemesis", "vomiting"] },
      { text: "Breathlessness, backache, heartburn and swelling earlier and worse than expected", node: "symptoms", presents: ["breathlessness"] },
      { text: "Sudden increase in abdominal size or tightness in a monochorionic pregnancy", node: "ttts", presents: ["abdominal-distension"] },
      { text: "Contractions or fluid loss before term", node: "preterm", presents: ["prematurity-presentation"] },
      { text: "Tiredness and pallor", node: "maternal", presents: ["anaemia-presentation"] },
    ],
    signs: [
      { text: "Uterus large for dates; more than two fetal poles palpable later in pregnancy", node: "symptoms", presents: ["small-for-gestational-age-large-for-gestational-age"] },
      { text: "Raised blood pressure with proteinuria", node: "maternal", presents: ["high-blood-pressure"] },
      { text: "Malpresentation of one or both twins at term", node: "fetal", presents: ["complicated-labour"] },
      { text: "Heavy bleeding after birth from a poorly contracted uterus", node: "maternal", presents: ["bleeding-postpartum"] },
    ],
    labs: [
      { text: "Ultrasound: two or more fetuses; lambda sign (dichorionic) or T sign (monochorionic)", node: "scan" },
      { text: "Low haemoglobin and ferritin", node: "maternal" },
      { text: "TTTS on scan: oligohydramnios around one twin and polyhydramnios around the other, discordant bladders", node: "ttts" },
      { text: "Discordant estimated fetal weights or abnormal umbilical artery Doppler", node: "fetal" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "First-trimester ultrasound at 11 to 14 weeks",
        shows: {
          beginner: "How many babies there are, how far along the pregnancy is, and whether they share a placenta or sac.",
          student: "Number of fetuses, gestational age, chorionicity and amnionicity (membrane thickness, lambda or T sign, number of placental masses), nuchal translucency for screening, and labelling of each twin. If chorionicity is uncertain, seek a specialist opinion and manage as monochorionic until clarified.",
        },
        node: "scan",
        claims: ["OB-MP-001"],
      },
      { test: "Full blood count at booking and again in the second and third trimesters", shows: "Anaemia, which is commoner and appears earlier than in a singleton pregnancy.", node: "maternal", claims: ["OB-MP-001", "OB-MP-020"] },
    ],
    confirmatory: [
      { test: "Fetal anomaly scan in the second trimester", shows: "Structural anomalies, which are more common, particularly in monozygotic twins.", node: "fetal", claims: ["OB-MP-020"] },
      { test: "Serial growth scans: dichorionic about every 4 weeks from 20 weeks", shows: "Growth restriction and discordance between twins, with liquor volume and Doppler studies.", node: "fetal", claims: ["OB-MP-001", "OB-MP-020"] },
      { test: "Blood pressure and urine at every visit; glucose tolerance testing if risk factors", shows: "Pre-eclampsia and gestational diabetes.", node: "maternal", claims: ["OB-MP-020"] },
    ],
    definitive: [
      { test: "Monochorionic twins: ultrasound every 2 weeks from 16 weeks", shows: "Early TTTS (discordant liquor volumes and bladders), selective growth restriction and, with middle cerebral artery Doppler, twin anaemia polycythaemia sequence. Suspected cases go to a fetal medicine centre.", node: "ttts", claims: ["OB-MP-001", "OB-MP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected TTTS: urgent referral to a tertiary fetal medicine centre; fetoscopic laser ablation of placental anastomoses is the main treatment in the second trimester", claims: ["OB-MP-001", "OB-MP-020"] },
      { action: "Threatened preterm labour: assess promptly, give antenatal corticosteroids, consider magnesium sulfate for neuroprotection at early gestations, and involve the neonatal team", claims: ["OB-MP-001", "OB-MP-020"] },
    ],
    firstLine: [
      { action: "Care from a specialist multidisciplinary team (obstetrician, midwife, sonographer) with more frequent visits, information on the risks and signs of preterm labour, and emotional and practical support", claims: ["OB-MP-001", "OB-MP-020"] },
      { action: "Iron and folic acid supplementation when needed; a full blood count at 20 to 24 weeks and again at 28 weeks; low-dose aspirin from 12 weeks until birth if she has 2 or more moderate risk factors for pre-eclampsia (as defined in the hypertension in pregnancy guideline)", claims: ["OB-MP-001", "OB-MP-020"] },
    ],
    definitive: [
      { action: "Planned birth for uncomplicated pregnancies: DCDA twins from 37+0 weeks, MCDA twins from 36+0 weeks, MCMA twins between 32+0 and 33+6 weeks, and triplets earlier; continuing beyond 37+6 (DCDA) or 36+6 (MCDA) raises the risk of fetal death", claims: ["OB-MP-001"] },
      { action: "Mode of birth: planned vaginal and planned caesarean birth are both safe choices for uncomplicated twins beyond 32 weeks when the first twin is cephalic and there is no significant size discordance; offer caesarean section if the first twin is not cephalic; MCMA twins and triplets usually by caesarean section", claims: ["OB-MP-001", "OB-MP-020"] },
      { action: "In labour: continuous electronic monitoring of both twins, intravenous access, an experienced obstetrician present; after the first twin, stabilise the lie of the second and expect birth soon after; active management of the third stage with a uterotonic infusion ready", claims: ["OB-MP-001", "OB-MP-020"] },
    ],
    escalation: [
      { action: "Selective growth restriction, death of one twin or other complex problems: fetal medicine review; in monochorionic twins the survivor needs assessment for anaemia and brain injury", claims: ["OB-MP-020"] },
      { action: "After birth: watch for postpartum haemorrhage, assess thromboprophylaxis, and support feeding, mental health and the practical demands of more than one baby", claims: ["OB-MP-020"] },
    ],
  },
  reasoning: [
    { answer: "One embryo implants with one chorion and one amnion; maternal adaptations and uterine stretch are scaled to a single fetus and placenta." },
    { answer: "Two embryos, or one that splits, share the uterus and sometimes the placenta or sac; the timing of the split fixes what is shared." },
    { answer: "A greater maternal load (anaemia, pre-eclampsia, diabetes, haemorrhage), an over-stretched uterus (preterm birth) and, with a shared placenta, unbalanced blood flow between twins." },
    { answer: "Usually found at the dating scan; clinically by hyperemesis, a uterus large for dates and exaggerated pregnancy symptoms." },
    { answer: "For a uterus large for dates: wrong dates, polyhydramnios, a large baby, fibroids or molar pregnancy." },
    { answer: "Sudden abdominal distension in monochorionic twins (TTTS), signs of preterm labour, symptoms of pre-eclampsia, reduced movements, or bleeding." },
    { answer: "Establish chorionicity early, then match surveillance to it; prevent and treat maternal complications; plan the timing and mode of birth; prepare for haemorrhage." },
    { answer: "Chorionicity and amnionicity (scan frequency, timing and mode of birth), presentation of the first twin, growth discordance, TTTS, and the death of one twin." },
  ],
  twist: {
    change: "Suppose the 12-week scan had instead shown two separate placentas with a thick dividing membrane and a lambda sign.",
    consequence: "Dichorionic twins have no shared placental circulation, so TTTS cannot occur. Scans are needed for growth about every four weeks rather than every two weeks, and planned birth is offered at 37 weeks. The maternal risks and the risk of preterm birth remain.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how the timing of embryo splitting determines whether monozygotic twins share a placenta or an amniotic sac.",
      prompt: "Relate the day of the split to when the chorion and amnion form.",
      keyPoints: ["Chorion forms at about day 3, amnion at about day 8", "Split before day 3: dichorionic diamniotic", "Days 4 to 8: monochorionic diamniotic", "Days 8 to 12: monochorionic monoamniotic", "After day 13: conjoined"],
      model: "Whatever has already formed when the embryo splits is shared. A split in the first 3 days, before the chorion forms, gives two placentas and two sacs. Between days 4 and 8 the chorion has formed but not the amnion, giving one placenta and two sacs. Between days 8 and 12 both are shared. Later, incomplete splitting gives conjoined twins.",
      rule: "The later the split, the more is shared.",
    },
    q2: {
      kind: "recognition",
      stem: "At 19 weeks, monochorionic diamniotic twins are scanned. Twin 1 has almost no liquor and no visible bladder and appears fixed against the uterine wall. Twin 2 has a deep pool of liquor and a large bladder.",
      prompt: "What is the diagnosis, and which twin is which?",
      keyPoints: ["Twin-to-twin transfusion syndrome", "Twin 1 is the donor: oligohydramnios, empty bladder", "Twin 2 is the recipient: polyhydramnios, full bladder", "Urgent fetal medicine referral"],
      model: "Twin-to-twin transfusion syndrome. Twin 1 is the donor, hypovolaemic and oliguric; twin 2 is the recipient, hypervolaemic and polyuric and at risk of heart failure. Urgent fetal medicine referral for assessment and laser ablation.",
      answerLabel: "Twin-to-twin transfusion syndrome",
      rule: "One dry, one drowning: TTTS.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman has a twin pregnancy confirmed at 12 weeks. The scan shows a single placental mass and a thin membrane that meets the placenta at a right angle.",
      lead: "What does this indicate?",
      options: [
        { text: "Monochorionic diamniotic twins", why: "Correct. This is the T sign: one chorion, two amnions." },
        { text: "Dichorionic diamniotic twins", why: "These show a thick membrane with the lambda (twin peak) sign.", errorType: "discrimination" },
        { text: "Monochorionic monoamniotic twins", why: "There would be no dividing membrane.", errorType: "reading" },
        { text: "Dizygotic twins", why: "Dizygotic twins are always dichorionic.", errorType: "mechanism" },
        { text: "Chorionicity cannot be determined before 20 weeks", why: "It is most reliably determined in the first trimester.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "T sign and a single placenta: monochorionic. These twins need scans every two weeks from 16 weeks.",
      rule: "Lambda: two placentas. T: one.",
    },
    q4: {
      kind: "management",
      stem: "A woman with uncomplicated dichorionic diamniotic twins is 32 weeks pregnant. Both twins are growing well; the first twin is cephalic.",
      lead: "What plan for birth should be offered?",
      options: [
        { text: "Planned birth at 37 weeks, with vaginal birth a suitable option", why: "Correct. Continuing beyond this increases the risk of stillbirth, and a cephalic first twin allows vaginal birth." },
        { text: "Await spontaneous labour up to 41 weeks", why: "Twin pregnancies are not left to post-dates because fetal risk rises earlier than in singletons.", errorType: "threshold" },
        { text: "Caesarean section at 34 weeks", why: "Unnecessary prematurity in an uncomplicated dichorionic pregnancy.", errorType: "threshold" },
        { text: "Caesarean section is mandatory for all twins", why: "Not when the first twin is cephalic and there are no other complications.", errorType: "knowledge" },
        { text: "Planned birth at 36 weeks after corticosteroids", why: "This is the plan for uncomplicated monochorionic diamniotic twins.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Timing follows chorionicity; mode follows the presentation of the first twin and any complications.",
      rule: "DCDA 37 weeks, MCDA 36 weeks.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which complication is specific to monochorionic rather than dichorionic twin pregnancies?",
      lead: "Choose one.",
      options: [
        { text: "Twin-to-twin transfusion syndrome", why: "Correct. It requires vascular anastomoses in a shared placenta." },
        { text: "Preterm birth", why: "Increased in all multiple pregnancies.", errorType: "discrimination" },
        { text: "Pre-eclampsia", why: "A maternal risk in all multiple pregnancies.", errorType: "discrimination" },
        { text: "Postpartum haemorrhage", why: "Follows uterine over-distension whatever the chorionicity.", errorType: "mechanism" },
        { text: "Maternal anaemia", why: "Reflects increased demand in any multiple pregnancy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Shared placenta, shared circulation: TTTS, twin anaemia polycythaemia sequence and harm to a survivor after co-twin death.",
      rule: "No shared placenta, no TTTS.",
    },
  },
  levels: {
    "Two eggs are fertilised, or one embryo splits": { beginner: "Two eggs, or one egg that splits" },
    "Timing of the split sets chorionicity and amnionicity": { beginner: "When it splits decides what the babies share" },
    "First-trimester ultrasound: lambda sign or T sign": { beginner: "The early scan shows one placenta or two" },
    "Larger placental mass and uterine over-distension": { beginner: "More placenta and a more stretched womb" },
    "Uterus large for dates, marked sickness, breathlessness": { beginner: "Bigger bump, worse sickness" },
    "Anaemia, pre-eclampsia, gestational diabetes, haemorrhage": { beginner: "More pregnancy problems for the mother" },
    "Preterm labour and birth": { beginner: "Babies come early" },
    "Twin-to-twin transfusion syndrome (monochorionic)": { beginner: "Blood passes unevenly between babies sharing a placenta" },
    "Growth restriction, anomalies, cord accidents, stillbirth": { beginner: "A baby may grow poorly or be harmed" },
  },
  enquiry: {
    opening: "Nearly every shared placenta has blood vessels joining the two twins, yet only a minority develop twin-to-twin transfusion syndrome.",
    questions: [
      {
        question: "If almost all monochorionic twins have connecting vessels, why do most not develop TTTS?",
        status: "emerging",
        answer: {
          beginner: "Some connections carry blood only one way and others let it flow back. When there are enough two-way connections the flow evens out. Trouble starts when the one-way flow is not balanced.",
          student: "Deep arteriovenous anastomoses are one-directional; superficial artery-to-artery anastomoses are bidirectional and can compensate. Placentas from pregnancies with TTTS tend to have fewer artery-to-artery connections, suggesting these are protective.",
          advanced: "The anatomy does not fully predict the syndrome: hormonal responses matter too. The hypovolaemic donor activates its renin-angiotensin system, and these mediators may cross to the recipient and worsen its hypertension and cardiac strain. Why some pregnancies develop anaemia and polycythaemia without fluid discordance through very small anastomoses is also not fully explained.",
        },
        discriminate: "If anatomy were the whole explanation, mapping anastomoses by early Doppler should predict TTTS; in practice prediction remains poor, which is why all monochorionic twins are scanned fortnightly.",
        limits: "Placental vessel studies are done after birth, often after laser treatment, and cannot show how flows changed during the pregnancy.",
        claims: ["OB-MP-010"],
      },
    ],
  },
  sources: [S.ng137, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-MP-010", text: "Zygosity, chorionicity and amnionicity and their relation to the timing of embryo splitting; risk factors for dizygotic twinning; maternal adaptation and complications (hyperemesis, anaemia, pre-eclampsia, gestational diabetes, haemorrhage, thromboembolism); fetal complications (preterm birth, growth restriction, anomalies, cord entanglement, stillbirth); pathophysiology of twin-to-twin transfusion syndrome and the role of placental anastomoses; consequences of single twin death in monochorionic pregnancy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-MP-001", text: "NICE NG137: first-trimester scan (crown-rump length 45 to 84 mm, about 11+2 to 14+1 weeks) to date the pregnancy from the largest baby and determine chorionicity and amnionicity using placental masses, membranes and the lambda or T sign; manage as monochorionic if unclear; care by a nominated specialist multidisciplinary team (at least 8 appointments for DCDA, 11 for MCDA twins); full blood count at 20 to 24 and 28 weeks; monitor monochorionic pregnancies at every scan for feto-fetal transfusion syndrome, growth restriction and TAPS, and refer to a tertiary fetal medicine centre if TTTS is diagnosed; do not use routine pessary, bed rest, cerclage, oral tocolytics or untargeted corticosteroids; aspirin from 12 weeks if 2 or more pre-eclampsia risk factors; planned birth from 37+0 (DCDA), 36+0 (MCDA) and 32+0 to 33+6 (MCMA); vaginal and caesarean birth both safe for uncomplicated twins beyond 32 weeks with a cephalic first twin; offer caesarean if the first twin is not cephalic; offer an epidural for vaginal birth.", source: "nice-ng137", locator: "Recommendations 1.1.1-1.1.13, 1.2.4, 1.3.1-1.3.10, 1.4.24-1.4.34, 1.5.6-1.5.8, 1.6.2, 1.7.1, 1.8.2, 1.9.4-1.9.6, 1.10.1-1.10.4, 1.11.18-1.11.20, 1.12.1-1.12.2", review: "unreviewed" },
    { id: "OB-MP-020", text: "Scan intervals (DC every 4 weeks from 20 weeks; MC every 2 weeks from 16 weeks), anomaly scan, blood pressure and glucose testing, fetoscopic laser treatment, magnesium sulfate, management of the second twin, triplet timing, single fetal death, and postnatal care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
