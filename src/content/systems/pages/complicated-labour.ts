import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Complicated labour (including complications of labour): delay from powers, passenger or passage, fetal compromise,
 * obstetric emergencies (cord prolapse, shoulder dystocia, uterine rupture) and maternal complications in labour.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const complicatedLabour: TopicPage = {
  slug: "complicated-labour",
  vignette: {
    text:
      "A 26-year-old woman in her first pregnancy, at 41 weeks, has been in established labour for 9 hours. Her cervix has stayed at 6 cm for the last 4 hours despite artificial rupture of the membranes, and contractions are now strong on an oxytocin infusion. The fetal head is high with marked moulding and caput, and the CTG now shows a baseline of 170 beats per minute with reduced variability and late decelerations. She has a temperature of 38.2 °C.",
    question: "Why has labour stopped progressing, and what needs to happen now?",
    reveal:
      "Delay in the first stage with signs of obstruction: a high head with moulding and caput despite good contractions suggests a mismatch between the baby's head and the pelvis, often worsened by a malposition such as occipito-posterior. The CTG shows fetal compromise, and the fever suggests intrapartum infection. Stop the oxytocin, call the senior obstetrician, start intrauterine resuscitation and intravenous antibiotics, and prepare for an urgent caesarean birth. Pushing on with oxytocin against obstruction risks uterine rupture.",
  },
  summary: {
    beginner:
      "Labour needs three things to work together: strong, regular contractions, a baby in a good position, and a pelvis wide enough to pass through. When one goes wrong, labour slows or stops. Labour can also become dangerous suddenly: the baby can run short of oxygen, the cord can slip down ahead of the baby, the shoulders can stick after the head is born, or the mother can bleed or develop an infection. Midwives and doctors watch closely so they can act quickly.",
    student:
      "Complicated labour covers delay (in the first or second stage, from inefficient contractions, malposition, malpresentation or cephalopelvic disproportion), fetal compromise (abnormal CTG from reduced uteroplacental exchange, cord compression or infection), and emergencies: cord prolapse, shoulder dystocia, uterine rupture, intrapartum haemorrhage, maternal sepsis and amniotic fluid embolism. Progress is recorded on a partogram; in the first stage, slow progress is usually defined as under 2 cm dilatation in 4 hours. Delay is managed by assessing the 'three Ps', amniotomy and oxytocin augmentation if contractions are weak, then operative birth (instrumental or caesarean) if progress still fails or the fetus is compromised. Obstruction must not be treated with more oxytocin.",
    advanced:
      "A first labour with weak contractions behaves differently from a multiparous labour that stops: in a multiparous woman, delay after good progress suggests obstruction and carries a higher risk of rupture, so oxytocin is used with great caution. CTG has high sensitivity but poor specificity for fetal acidaemia, which is why the whole clinical picture, fetal blood sampling where used, and the trend over time matter more than a single feature. Intrapartum fever has several causes, including epidural-associated fever, so it does not always mean infection, but sepsis must be assumed until excluded.",
  },
  normal: {
    beginner: "In normal labour the womb contracts more and more strongly, the neck of the womb opens, and the baby turns and moves down through the pelvis until it is born.",
    student:
      "Labour depends on the powers (coordinated fundal-dominant contractions), the passenger (size, attitude, position and presentation of the fetus) and the passage (bony pelvis and soft tissues). The fetal head flexes, rotates to occipito-anterior and descends. Between contractions, the intervillous space refills, restoring fetal oxygenation.",
    advanced: "Each contraction transiently stops maternal flow into the intervillous space; a healthy fetus tolerates this using its oxygen reserve, but a reduced reserve (growth restriction, post-term placenta, infection) or too-frequent contractions exhaust it.",
  },
  keyPoints: [
    "Delay: assess the powers, the passenger and the passage before acting.",
    "Weak contractions: amniotomy, then oxytocin. Obstruction: never more oxytocin.",
    "Abnormal CTG: intrauterine resuscitation, senior review, and expedite birth if it persists.",
    "Cord prolapse: lift the presenting part off the cord and arrange immediate birth.",
    "Shoulder dystocia: call for help, McRoberts position and suprapubic pressure first; no fundal pressure.",
  ],
  mechanism: [
    {
      id: "threeP",
      kind: "trigger",
      label: "Labour progresses when powers, passenger and passage match",
      why: {
        beginner: "Good contractions push a well-positioned baby through a pelvis that is big enough.",
        student: "Coordinated contractions dilate the cervix and drive descent; the flexed head rotates to occipito-anterior. A mismatch in any of the three Ps slows labour, and contractions themselves stress fetal oxygenation.",
      },
      claims: ["OBP-CLB-010"],
    },
    {
      id: "powers",
      kind: "process",
      label: "Weak or uncoordinated contractions (powers)",
      from: [{ id: "threeP", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The womb does not contract strongly or often enough.",
        student: "Commonest in a first labour; also with dehydration, exhaustion, epidural analgesia and overdistension. Corrected by amniotomy and oxytocin augmentation.",
      },
      claims: ["OBP-CLB-010"],
    },
    {
      id: "obstruct",
      kind: "process",
      label: "Malposition, malpresentation or disproportion blocks descent (passenger and passage)",
      from: [{ id: "threeP", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The baby is facing the wrong way, lying awkwardly or is too big for the pelvis.",
        student: "Occipito-posterior or transverse positions, deflexion, brow or face presentation, breech, transverse lie, macrosomia and a small or abnormal pelvis. True cephalopelvic disproportion causes obstructed labour.",
      },
      claims: ["OBP-CLB-010"],
    },
    {
      id: "hypoxia",
      kind: "process",
      label: "Reduced placental exchange during contractions causes fetal hypoxia",
      from: [{ id: "threeP", verb: "stresses the fetus when", type: "causes" }],
      why: {
        beginner: "Each squeeze of the womb briefly cuts the baby's oxygen supply; if this happens too often or the baby has little reserve, it runs short.",
        student: "Excessive contractions (often from oxytocin), placental insufficiency, cord compression, maternal hypotension (for example after an epidural), abruption and infection reduce fetal oxygenation, leading to hypoxaemia and then metabolic acidosis.",
      },
      claims: ["OBP-CLB-010"],
    },
    {
      id: "acute",
      kind: "process",
      label: "Cord prolapse or impacted shoulders cut off the fetal supply suddenly",
      from: [{ id: "threeP", verb: "is interrupted when", type: "causes" }],
      why: {
        beginner: "The cord slips out ahead of the baby and is squashed, or the shoulders stick after the head is born.",
        student: "Cord prolapse follows membrane rupture with a high or ill-fitting presenting part (breech, transverse lie, polyhydramnios, preterm). Shoulder dystocia occurs when the anterior shoulder impacts behind the symphysis pubis (macrosomia, diabetes, previous dystocia).",
      },
      claims: ["OBP-CLB-010"],
    },
    {
      id: "delay",
      kind: "sign",
      label: "Slow cervical dilatation or descent, with moulding and caput",
      from: [
        { id: "powers", verb: "shows as", type: "causes" },
        { id: "obstruct", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "The neck of the womb stops opening and the baby does not come down.",
        student: "Plotted on the partogram. Weak, infrequent contractions point to powers; strong contractions with a high head, marked moulding and caput point to obstruction.",
      },
      claims: ["OBP-CLB-020"],
    },
    {
      id: "ctg",
      kind: "lab",
      label: "Abnormal CTG: tachycardia, reduced variability, late decelerations or bradycardia",
      from: [{ id: "hypoxia", verb: "is shown by", type: "reveals" }],
      predict: "Why does a late deceleration suggest hypoxia while an early deceleration usually does not?",
      why: {
        beginner: "The baby's heart tracing changes in ways that warn it is short of oxygen.",
        student: "Early decelerations mirror contractions from head compression; late decelerations follow the contraction peak because of reduced uteroplacental exchange. Rising baseline, reduced variability and a prolonged bradycardia are worrying. Fetal blood sampling can measure acidosis in selected cases.",
      },
      claims: ["OBP-CLB-020"],
    },
    {
      id: "visible",
      kind: "sign",
      label: "Cord at the introitus with bradycardia, or a head that retracts after delivery",
      from: [{ id: "acute", verb: "presents as", type: "causes" }],
      why: {
        beginner: "The cord can be seen or felt, or the baby's head comes out and is pulled back against the mother's body.",
        student: "Cord prolapse: cord felt in the vagina or seen at the introitus, often with sudden bradycardia or variable decelerations. Shoulder dystocia: the 'turtle sign' and failure of the shoulders to deliver with gentle traction.",
      },
      claims: ["OBP-CLB-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Uterine rupture, fetal brain injury, brachial plexus injury, haemorrhage and fistula",
      from: [
        { id: "obstruct", verb: "can cause", type: "risk" },
        { id: "hypoxia", verb: "can cause", type: "risk" },
        { id: "acute", verb: "can cause", type: "risk" },
      ],
      why: "Obstruction with continued contractions, especially with a previous caesarean scar, can rupture the uterus. Prolonged hypoxia causes hypoxic-ischaemic encephalopathy or death. Shoulder dystocia risks brachial plexus injury and fracture. Prolonged labour raises the risk of infection and postpartum haemorrhage, and neglected obstruction causes obstetric fistula.",
      claims: ["OBP-CLB-010"],
    },
  ],
  mindMap: [
    { label: "Powers", items: ["Inefficient contractions", "Dehydration and exhaustion", "Hyperstimulation from oxytocin"] },
    { label: "Passenger", items: ["Occipito-posterior position", "Brow or face presentation", "Breech or transverse lie", "Macrosomia"] },
    { label: "Passage", items: ["Cephalopelvic disproportion", "Previous pelvic fracture", "Soft tissue obstruction (fibroids)"] },
    { label: "Acute emergencies", items: ["Cord prolapse", "Shoulder dystocia", "Uterine rupture", "Abruption", "Amniotic fluid embolism"] },
    { label: "Maternal", items: ["Intrapartum sepsis", "Postpartum haemorrhage", "Eclampsia", "Perineal trauma"] },
    { label: "Red flags", items: ["Persistent abnormal CTG", "Sudden bradycardia", "Pain between contractions or scar tenderness", "Fresh bleeding", "Maternal fever or tachycardia", "Visible or palpable cord"] },
    { label: "Key tests", items: ["Partogram", "Abdominal and vaginal examination", "Continuous CTG", "Fetal blood sampling where used", "Maternal observations, lactate and cultures"] },
  ],
  presentation: {
    symptoms: [
      { text: "Long labour with exhaustion, or contractions fading", node: "powers", presents: ["labour"] },
      { text: "Constant pain between contractions, or pain over a previous caesarean scar", node: "harm", presents: ["abdominal-pain"] },
      { text: "Fresh bleeding during labour", node: "harm", presents: ["bleeding-antepartum"] },
      { text: "Feeling hot and shivery, offensive liquor", node: "hypoxia", presents: ["fever"] },
    ],
    signs: [
      { text: "No progress in dilatation or descent despite contractions; high head with moulding and caput", node: "delay", claims: ["OBP-CLB-020"] },
      { text: "Abnormal lie or presentation on palpation", node: "obstruct" },
      { text: "Cord felt in the vagina or seen at the introitus", node: "visible" },
      { text: "Head delivered then retracting against the perineum", node: "visible" },
      { text: "Maternal tachycardia, fever or hypotension; loss of contractions and recession of the presenting part (rupture)", node: "harm", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Abnormal CTG features", node: "ctg", claims: ["OBP-CLB-020"] },
      { text: "Acidosis on fetal blood sampling or cord gases", node: "ctg" },
      { text: "Raised maternal lactate and inflammatory markers in sepsis", node: "hypoxia" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Partogram review with abdominal palpation and vaginal examination",
        shows: {
          beginner: "Shows how fast labour is moving and how the baby is lying.",
          student: "Rate of dilatation and descent, contraction frequency, position, moulding and caput; separates weak powers from obstruction.",
        },
        node: "delay",
        claims: ["OBP-CLB-001", "OBP-CLB-020"],
      },
      { test: "Continuous CTG when risk factors or concerns are present", shows: "Baseline rate, variability, accelerations and decelerations, interpreted with the clinical picture.", node: "ctg", claims: ["OBP-CLB-020"] },
      { test: "Maternal observations on an obstetric early warning chart; bloods, lactate and cultures if febrile", shows: "Sepsis, haemorrhage or hypertensive disease developing during labour.", node: "harm", claims: ["OBP-CLB-020"] },
    ],
    confirmatory: [
      { test: "Fetal blood sampling where used, if the CTG is abnormal and birth is not imminent", shows: "Fetal acidosis, supporting the decision to expedite birth.", node: "ctg", claims: ["OBP-CLB-020"] },
      { test: "Bedside ultrasound of fetal position and presentation", shows: "Occipito-posterior position or malpresentation when palpation is uncertain.", node: "obstruct", claims: ["OBP-CLB-020"] },
    ],
    definitive: [
      { test: "Paired cord blood gases after birth", shows: "Confirms or excludes significant acidosis around birth.", node: "ctg", claims: ["OBP-CLB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Abnormal CTG: intrauterine resuscitation (left lateral position, stop or reduce oxytocin, IV fluids, treat hypotension), senior review, and expedite birth if abnormalities persist", claims: ["OBP-CLB-001", "OBP-CLB-020"] },
      { action: "Cord prolapse: call for help, lift the presenting part off the cord (manually, knee-chest or exaggerated left lateral position, or bladder filling), avoid handling the cord, and arrange immediate birth", claims: ["OBP-CLB-020"] },
      { action: "Shoulder dystocia: call for help, stop pushing, McRoberts position and suprapubic pressure, then internal manoeuvres; no fundal pressure", claims: ["OBP-CLB-020"] },
    ],
    firstLine: [
      { action: "Delay with weak contractions: consider amniotomy if membranes are intact and re-examine after 2 hours; if still no progress, obstetric review and oxytocin with continuous CTG, increased no more often than every 30 minutes to 3 to 4 contractions in 10 minutes; hydration, analgesia and support", claims: ["OBP-CLB-001", "OBP-CLB-020"] },
      { action: "Intrapartum fever: broad-spectrum IV antibiotics under the sepsis pathway, with neonatal team awareness", claims: ["OBP-CLB-020"] },
    ],
    definitive: [
      { action: "Second stage delay or fetal compromise with a fully dilated cervix and an engaged head: instrumental birth by an experienced operator if safe", claims: ["OBP-CLB-002", "OBP-CLB-020"] },
      { action: "Obstruction, failed augmentation or fetal compromise in the first stage: caesarean birth, with urgency matched to the threat to mother or baby", claims: ["OBP-CLB-020"] },
    ],
    escalation: [
      { action: "Suspected uterine rupture or major haemorrhage: emergency laparotomy, major obstetric haemorrhage protocol; neonatal team for any compromised baby; debrief and offer follow-up after a traumatic birth", claims: ["OBP-CLB-020"] },
    ],
  },
  reasoning: [
    { answer: "Coordinated contractions drive a flexed, well-positioned fetus through an adequate pelvis, and the fetus tolerates each contraction with its oxygen reserve." },
    { answer: "Contractions are weak, the fetus is malpositioned or too large for the pelvis, placental exchange fails, or the cord or shoulders cause sudden obstruction." },
    { answer: "Delay, fetal hypoxia and acidosis, uterine rupture, birth injury, infection and haemorrhage." },
    { answer: "Slow progress on the partogram, an abnormal CTG, a visible cord or retracting head, maternal fever, pain or bleeding." },
    { answer: "Most likely: inefficient contractions, occipito-posterior position, fetal compromise on CTG. Most dangerous: uterine rupture, cord prolapse, shoulder dystocia, abruption, sepsis and amniotic fluid embolism." },
    { answer: "Persistent abnormal CTG or bradycardia, pain between contractions or over a scar, fresh bleeding, maternal fever or shock, a palpable cord." },
    { answer: "Treat weak powers with amniotomy and oxytocin; treat obstruction and persistent compromise by expediting birth by the safest route." },
    { answer: "Parity, a previous caesarean scar, dilatation and station, fetal condition and maternal infection or bleeding decide augmentation versus operative birth." },
  ],
  twist: {
    change: "The same woman has had a previous caesarean birth. During oxytocin augmentation she develops sudden severe abdominal pain, her contractions stop, the presenting part is no longer palpable vaginally and the fetal heart rate drops to 70 beats per minute.",
    consequence: "Uterine rupture is likely. Stop oxytocin, call for immediate senior help, resuscitate with the major haemorrhage protocol and proceed to emergency laparotomy and delivery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how uterine contractions can cause fetal hypoxia, and why too-frequent contractions make it worse.",
      prompt: "What happens to flow into the intervillous space during a contraction?",
      keyPoints: ["Contractions compress spiral arteries in the myometrium", "Maternal flow into the intervillous space falls", "The fetus uses its oxygen reserve", "Relaxation between contractions restores oxygenation", "Short gaps or low reserve lead to hypoxaemia and acidosis"],
      model: "Each contraction compresses the vessels that cross the myometrium, so flow into the intervillous space falls and fetal oxygen delivery drops. A healthy fetus draws on its reserve and recovers between contractions. If contractions come too often, as with excessive oxytocin, or the reserve is low from placental insufficiency or infection, oxygenation cannot recover, leading to hypoxaemia, anaerobic metabolism and metabolic acidosis.",
      rule: "The fetus refills between contractions; take away the gap and it runs out.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 37 weeks with polyhydramnios and a high, unstable presenting part has spontaneous rupture of the membranes. Shortly afterwards the CTG shows a sudden prolonged bradycardia, and the midwife feels a pulsating loop in the vagina.",
      prompt: "What is the diagnosis and the immediate action?",
      keyPoints: ["Polyhydramnios and a high presenting part", "Membrane rupture", "Sudden bradycardia", "Palpable pulsating loop", "Cord prolapse: relieve compression and deliver immediately"],
      model: "Umbilical cord prolapse. Call for help, lift the presenting part off the cord manually or with the knee-chest or exaggerated left lateral position (or by bladder filling during transfer), minimise handling of the cord, and arrange immediate birth, usually by caesarean unless vaginal birth is imminent and quick.",
      answerLabel: "Cord prolapse",
      rule: "Waters break, heart rate drops, cord is felt: lift the head off and deliver.",
    },
    q3: {
      kind: "discrimination",
      stem: "A woman in her first labour is 5 cm dilated and has progressed only 1 cm in 4 hours. She has two contractions in 10 minutes, each brief and mild. The head is well flexed and occipito-anterior, with no moulding. The CTG is normal and membranes are intact.",
      lead: "What is the most likely cause of the delay?",
      options: [
        { text: "Inefficient uterine contractions", why: "Correct. Infrequent, weak contractions with a well-positioned head and no moulding point to the powers." },
        { text: "Cephalopelvic disproportion", why: "Disproportion causes moulding and caput despite strong contractions.", errorType: "discrimination" },
        { text: "Occipito-posterior position", why: "The head is occipito-anterior and well flexed.", errorType: "reading" },
        { text: "Fetal hypoxia", why: "The CTG is normal, and hypoxia does not cause delay.", errorType: "mechanism" },
        { text: "Uterine rupture", why: "No pain, bleeding or fetal compromise; she has no scar.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "In a first labour with weak contractions and no sign of obstruction, the powers are the problem; amniotomy then oxytocin are appropriate.",
      rule: "Weak contractions, no moulding: fix the powers.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman in her second labour progressed quickly to 7 cm but has made no progress in the last 4 hours despite strong, frequent contractions. The CTG is normal.",
      lead: "What is the most useful next assessment?",
      options: [
        { text: "Abdominal and vaginal examination for position, station, moulding and caput", why: "Correct. Strong contractions without progress in a multiparous woman suggest obstruction; examination separates malposition and disproportion from other causes." },
        { text: "Start oxytocin and reassess in 4 hours", why: "Oxytocin against obstruction risks uterine rupture, especially in a multiparous woman.", errorType: "sequencing" },
        { text: "Maternal full blood count", why: "Does not explain the delay.", errorType: "application" },
        { text: "Ultrasound for fetal growth", why: "Growth estimates are imprecise in labour and do not replace examination.", errorType: "application" },
        { text: "Maternal thyroid function", why: "Irrelevant to acute delay in labour.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Before acting on delay, assess the powers, passenger and passage; strong contractions with no progress point away from weak powers.",
      rule: "Strong contractions, no progress: examine for obstruction before oxytocin.",
    },
    q5: {
      kind: "management",
      stem: "After delivery of the head, the baby's chin presses tightly against the perineum and gentle traction does not deliver the shoulders.",
      lead: "What is the most appropriate first manoeuvre after calling for help?",
      options: [
        { text: "McRoberts position with suprapubic pressure", why: "Correct. Flexing the hips flattens the lumbosacral angle and suprapubic pressure dislodges the anterior shoulder." },
        { text: "Fundal pressure", why: "Pushes the shoulder harder against the symphysis and risks uterine rupture.", errorType: "knowledge" },
        { text: "Strong downward traction on the head", why: "Causes brachial plexus injury.", errorType: "application" },
        { text: "Immediate symphysiotomy", why: "A last resort, not a first step.", errorType: "sequencing" },
        { text: "Encourage stronger maternal pushing", why: "Stop pushing; it impacts the shoulder further.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Shoulder dystocia: call for help, stop pushing, McRoberts and suprapubic pressure, then internal manoeuvres or delivery of the posterior arm.",
      rule: "Turtle sign: help, McRoberts, suprapubic pressure.",
      safetyCritical: true,
    },
  },
  levels: {
    "Labour progresses when powers, passenger and passage match": { beginner: "Contractions, baby and pelvis work together" },
    "Weak or uncoordinated contractions (powers)": { beginner: "Weak contractions" },
    "Malposition, malpresentation or disproportion blocks descent (passenger and passage)": { beginner: "Baby lies wrongly or does not fit" },
    "Reduced placental exchange during contractions causes fetal hypoxia": { beginner: "Baby runs short of oxygen" },
    "Cord prolapse or impacted shoulders cut off the fetal supply suddenly": { beginner: "Cord squashed or shoulders stuck" },
    "Slow cervical dilatation or descent, with moulding and caput": { beginner: "Labour stops moving forward" },
    "Abnormal CTG: tachycardia, reduced variability, late decelerations or bradycardia": { beginner: "Baby's heart tracing shows distress" },
    "Cord at the introitus with bradycardia, or a head that retracts after delivery": { beginner: "Cord seen, or head pulled back" },
    "Uterine rupture, fetal brain injury, brachial plexus injury, haemorrhage and fistula": { beginner: "Serious harm to mother or baby" },
  },
  enquiry: {
    opening: "Continuous fetal monitoring was introduced to prevent brain injury, yet rates of cerebral palsy have changed little while caesarean rates have risen.",
    questions: [
      {
        question: "Why has continuous CTG monitoring not clearly reduced cerebral palsy?",
        status: "established",
        answer: {
          beginner: "The heart tracing is good at showing a baby is fine, but many worrying tracings come from babies who are actually well, and most cerebral palsy starts before labour.",
          student: "CTG is sensitive but has poor specificity for acidaemia, so it prompts many interventions in babies who are not hypoxic. Most cerebral palsy arises from antenatal causes, prematurity, infection or genetics, and only a minority from intrapartum hypoxia.",
          advanced: "Monitoring is associated with fewer neonatal seizures in trials, but not with lower cerebral palsy rates. Inter-observer variation in interpretation is high; whether computerised interpretation or physiological approaches improve outcomes is still being studied.",
        },
        discriminate: "Would a test with higher specificity for intrapartum acidaemia reduce operative births without missing hypoxic injury?",
        limits: "Cerebral palsy is rare and diagnosed years later, so trials need very large numbers and long follow-up.",
        claims: ["OBP-CLB-010"],
      },
    ],
  },
  sources: [S.ng235, S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-CLB-010", text: "Powers, passenger and passage in labour; causes of delay, malposition and malpresentation; fetal oxygenation during contractions and causes of intrapartum hypoxia; mechanisms and risk factors of cord prolapse, shoulder dystocia and uterine rupture; complications including brain injury, brachial plexus injury, haemorrhage and fistula; CTG specificity and cerebral palsy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-CLB-001", text: "Latent first stage: contractions with some cervical change up to 4 cm; established first stage: regular contractions with progressive dilatation from 4 cm. First labours last on average 8 hours (unlikely over 18), later labours 5 hours (unlikely over 12). Suspect delay with under 2 cm dilatation in 4 hours (or slowing in a later labour); re-examine 2 hours later and diagnose delay if progress is under 1 cm; consider amniotomy if membranes are intact, re-examine 2 hours after it, and transfer to obstetric-led care if there is no progress, where an obstetrician assesses and discusses oxytocin. Oxytocin needs continuous CTG, an epidural offered first, increments no more often than every 30 minutes to 3 to 4 contractions in 10 minutes, reduction if over 4 in 10, and immediate stopping if the CTG is pathological.", source: "nice-ng235", locator: "Recommendations 1.8.1, 1.8.36 and 1.8.41 to 1.8.56", review: "unreviewed" },
    { id: "OBP-CLB-002", text: "Active second stage starts when the baby is visible or there is pushing with full dilatation; with an epidural, a passive stage of up to 2 hours (first labour) or 1 hour (later labours) may come first. Birth is expected within 3 hours of the active second stage in a first labour and 2 hours in later labours. Reassess after 1 hour of pushing (first labour) or 30 minutes (later labours); without progress offer vaginal examination and consider amniotomy, then diagnose delay and escalate; refer for senior review on place and mode of birth if birth is not imminent after 2 hours (first labour) or 1 hour (later labours) of pushing.", source: "nice-ng235", locator: "Recommendations 1.9.1 and 1.9.25 to 1.9.28", review: "unreviewed" },
    { id: "OBP-CLB-020", text: "Partogram with first-stage delay usually defined as under 2 cm in 4 hours; abdominal and vaginal assessment; continuous CTG interpretation; fetal blood sampling and cord gases; maternal early warning observations and sepsis bloods; intrauterine resuscitation; amniotomy and oxytocin augmentation; no oxytocin for obstruction; cord prolapse and shoulder dystocia first actions; IV antibiotics for intrapartum fever; instrumental or caesarean birth by urgency; emergency laparotomy for rupture; debrief after traumatic birth. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
