import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Labour: how contractions, cervical change and the passage of the fetus through the pelvis produce birth in three
 * stages, how progress and fetal wellbeing are judged, and where normal labour turns into delay, fetal compromise or
 * haemorrhage. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const labour: TopicPage = {
  slug: "labour",
  vignette: {
    text:
      "A 27-year-old woman in her first pregnancy, at 39 weeks and 4 days, rings the birth centre. Since the early hours she has had tightenings every 10 minutes, now every 4 minutes and lasting about a minute, and she cannot talk through them. She passed some blood-stained mucus this morning. The baby is moving as usual and she has no fluid leaking. Her pregnancy has been uncomplicated. On arrival her observations are normal, the fetal heart rate is 140 per minute and on vaginal examination the cervix is fully effaced and 5 cm dilated.",
    question: "What stage is she in, and how should she and the baby be monitored from here?",
    reveal:
      "She is in the established first stage of labour: regular painful contractions with progressive cervical dilatation from 4 cm. The 'show' is the cervical mucus plug coming away as the cervix thins. As a low-risk woman she can be cared for in a midwife-led setting with one-to-one midwifery care, intermittent auscultation of the fetal heart, regular maternal observations and vaginal examinations to check progress, recorded on a partogram. Delay, meconium, an abnormal fetal heart rate, fever or bleeding would move her to obstetric-led care with continuous monitoring.",
  },
  summary: {
    beginner:
      "Labour is the process that brings the baby out. The womb tightens in regular waves (contractions), which open the neck of the womb (the cervix), then push the baby down and out, and finally push out the afterbirth (the placenta). Midwives check how far the cervix has opened, how the baby's heart is coping and how the mother is, so that a slow or unsafe labour is spotted early.",
    student:
      "Labour has three stages. The first stage runs from the onset of labour to full cervical dilatation; it has a latent phase (painful contractions with cervical change up to 4 cm) and an established phase (regular painful contractions with progressive dilatation from 4 cm). The second stage runs from full dilatation to birth of the baby (passive, then active pushing). The third stage runs from birth to delivery of the placenta and membranes. Progress depends on the powers (contractions), the passenger (fetal size, position and attitude) and the passage (bony pelvis and soft tissues). Fetal wellbeing is monitored by intermittent auscultation in low-risk labour and by cardiotocography (CTG) when there are risk factors. Active management of the third stage, with a uterotonic and controlled cord traction, reduces postpartum haemorrhage (PPH).",
    advanced:
      "Cervical dilatation is not linear: the latent phase can last many hours and varies widely, and contemporary data suggest that established labour in first pregnancies is often slower than older curves implied, which is why thresholds for diagnosing delay are compromises between unnecessary intervention and missed obstruction. The trigger for human labour is still not fully understood; unlike many mammals, circulating progesterone does not fall before labour, so a 'functional progesterone withdrawal' at receptor level is proposed. Epidural analgesia lengthens the second stage and raises instrumental birth rates but is not now thought to raise caesarean rates.",
  },
  normal: {
    beginner: "Through most of pregnancy the womb stays relaxed and the cervix stays long and firm. Near the due date, hormones make the womb ready to tighten strongly and the cervix soft enough to open.",
    student:
      "Progesterone keeps the myometrium quiescent. Towards term, myometrial oxytocin receptors and gap junctions increase, prostaglandins soften the cervix (ripening) and coordinated contractions begin. Pressure of the presenting part on the cervix increases oxytocin release (Ferguson reflex), a positive feedback loop.",
    advanced: "Cervical ripening is an inflammatory-like remodelling of collagen and ground substance, partly independent of contractions, which is why prostaglandins are used to ripen the cervix before induction while oxytocin mainly drives contractions.",
  },
  keyPoints: [
    "Three stages: onset to full dilatation, full dilatation to birth, birth to delivery of the placenta.",
    "Established first stage: regular painful contractions and progressive dilatation from 4 cm.",
    "Progress depends on powers, passenger and passage; assess all three when labour is slow.",
    "Low-risk labour: intermittent auscultation; risk factors or concerns: continuous CTG.",
    "Active management of the third stage reduces postpartum haemorrhage.",
  ],
  mechanism: [
    {
      id: "term",
      kind: "trigger",
      label: "Uterus, cervix and fetus ready for birth at term",
      why: {
        beginner: "Near the due date, hormones switch the womb from staying still to tightening, and the cervix softens.",
        student: "Functional progesterone withdrawal, more oxytocin receptors and gap junctions in the myometrium, and prostaglandin-driven cervical ripening prepare for coordinated contractions.",
      },
      claims: ["OBP-LAB-010"],
    },
    {
      id: "first",
      kind: "process",
      label: "Contractions efface and dilate the cervix (first stage)",
      from: [{ id: "term", verb: "begins with", type: "causes" }],
      predict: "Why does the cervix open from the top down, thinning before it dilates?",
      why: {
        beginner: "Each contraction pulls the cervix up and open around the baby's head.",
        student: "Fundal-dominant contractions shorten myometrial fibres and pull the cervix up (effacement), then open it (dilatation). The latent phase is slow and variable; the established phase usually progresses steadily to full dilatation (10 cm).",
      },
      claims: ["OBP-LAB-010"],
    },
    {
      id: "second",
      kind: "process",
      label: "Fetus descends and rotates through the pelvis (second stage)",
      from: [{ id: "first", verb: "at full dilatation leads to", type: "causes" }],
      why: {
        beginner: "The baby's head turns and bends to fit through the bony ring of the pelvis, helped by the mother pushing.",
        student: "The cardinal movements: engagement, descent, flexion, internal rotation (usually to occipito-anterior), extension at birth of the head, restitution, external rotation and expulsion of the shoulders and body. Maternal effort adds to uterine power.",
      },
      claims: ["OBP-LAB-010"],
    },
    {
      id: "third",
      kind: "process",
      label: "Placenta separates and the uterus contracts down (third stage)",
      from: [{ id: "second", verb: "after birth is followed by", type: "causes" }],
      why: {
        beginner: "Once the baby is out, the womb shrinks, the afterbirth peels off, and the muscle squeezes the blood vessels shut.",
        student: "Retraction of the emptied uterus shears the placenta off; the interlacing myometrial fibres then compress the spiral arteries ('living ligatures'). Signs of separation: a gush of blood, lengthening of the cord and a firmer, rising uterus.",
      },
      claims: ["OBP-LAB-010"],
    },
    {
      id: "pains",
      kind: "symptom",
      label: "Regular painful contractions, a show and rupture of membranes",
      from: [{ id: "first", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Tightenings come more often, last longer and hurt more; there may be a bloody plug of mucus and the waters may break.",
        student: "Visceral pain from uterine contraction and cervical stretch (lower thoracic segments) in the first stage, adding somatic pain from vaginal and perineal stretch (pudendal nerve) in the second. Braxton Hicks tightenings are irregular and cause no cervical change.",
      },
      claims: ["OBP-LAB-010"],
    },
    {
      id: "monitor",
      kind: "lab",
      label: "Partogram progress and fetal heart rate monitoring",
      from: [{ id: "first", verb: "is tracked by", type: "reveals" }],
      why: {
        beginner: "Midwives record how far the cervix has opened over time and listen to the baby's heart to check it is coping.",
        student: "Dilatation, descent, contractions and maternal observations are plotted on a partogram. The fetal heart is checked by intermittent auscultation in low-risk labour; CTG is used with risk factors or concerns (baseline rate, variability, accelerations, decelerations).",
      },
      claims: ["OBP-LAB-020"],
    },
    {
      id: "delay",
      kind: "process",
      label: "Delay from weak powers, a malpositioned passenger or a tight passage",
      from: [
        { id: "first", verb: "slows when", type: "worsens" },
        { id: "second", verb: "slows when", type: "worsens" },
      ],
      why: {
        beginner: "Labour can stall if contractions are too weak, the baby is lying awkwardly or is large, or the pelvis is narrow.",
        student: "Inefficient contractions (commonest in first labours), occipito-posterior or deflexed positions, malpresentation, macrosomia and cephalopelvic disproportion. Slow first-stage progress, falling descent, moulding and caput suggest obstruction.",
      },
      claims: ["OBP-LAB-010", "OBP-LAB-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Fetal hypoxia, obstructed labour or postpartum haemorrhage",
      from: [
        { id: "delay", verb: "if unrelieved can cause", type: "risk" },
        { id: "third", verb: "if the uterus fails to contract causes", type: "risk" },
      ],
      why: "Prolonged or obstructed labour exhausts fetal reserve (abnormal CTG, acidosis), raises infection risk and can rupture the uterus; uterine atony after a long labour is the commonest cause of postpartum haemorrhage.",
      claims: ["OBP-LAB-010"],
    },
  ],
  mindMap: [
    { label: "Stages", items: ["Latent first stage", "Established first stage", "Second stage (passive and active)", "Third stage"] },
    { label: "Powers, passenger, passage", items: ["Contraction frequency and strength", "Fetal position, attitude and size", "Pelvic shape and soft tissues"] },
    { label: "Monitoring", items: ["Partogram", "Intermittent auscultation", "CTG when risk factors", "Maternal pulse, blood pressure, temperature, urine"] },
    { label: "Pain relief", items: ["Support and positioning", "Water", "Nitrous oxide and oxygen", "Opioids", "Epidural"] },
    { label: "Red flags", items: ["Delay", "Meconium-stained liquor", "Abnormal fetal heart rate", "Maternal fever", "Fresh bleeding", "Cord prolapse"] },
    { label: "Key tests", items: ["Vaginal examination", "Abdominal palpation", "Fetal heart auscultation or CTG", "Fetal blood sampling in selected cases"] },
  ],
  presentation: {
    symptoms: [
      { text: "Contractions becoming regular, stronger, longer and closer together", node: "pains" },
      { text: "A show of blood-stained mucus", node: "pains" },
      { text: "Leaking fluid; note its colour (clear, meconium-stained or bloody)", node: "pains", claims: ["OBP-LAB-020"] },
      { text: "Urge to push, rectal pressure", node: "second" },
      { text: "Heavy bleeding, constant pain or reduced movements during labour", node: "harm", presents: ["bleeding-antepartum", "reduced-change-in-foetal-movements"] },
    ],
    signs: [
      { text: "Contractions palpable abdominally; lie, presentation and fifths of the head palpable", node: "first" },
      { text: "Cervical dilatation, effacement, station and position of the presenting part on vaginal examination", node: "monitor", claims: ["OBP-LAB-020"] },
      { text: "Maternal tachycardia or fever (infection, dehydration, bleeding)", node: "harm", presents: ["fever"] },
      { text: "Gush of blood and cord lengthening after birth (placental separation)", node: "third" },
    ],
    labs: [
      { text: "Fetal heart rate on auscultation or CTG: baseline, variability, accelerations, decelerations", node: "monitor", claims: ["OBP-LAB-020"] },
      { text: "Partogram crossing the action line or slow progress over several hours", node: "delay", presents: ["complicated-labour"] },
      { text: "Excessive blood loss after delivery", node: "harm", presents: ["bleeding-postpartum"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Review the antenatal record and risk factors; maternal observations; abdominal palpation",
        shows: {
          beginner: "Checks whether this is a low-risk labour and how the baby is lying.",
          student: "Risk factors decide the place of birth and monitoring. Palpation gives lie, presentation, engagement and contraction pattern; observations pick up infection, pre-eclampsia or bleeding.",
        },
        node: "first",
        claims: ["OBP-LAB-020"],
      },
      { test: "Vaginal examination (with consent) at intervals", shows: "Dilatation, effacement, station, position, moulding and caput; membranes and liquor colour.", node: "monitor", claims: ["OBP-LAB-020"] },
      { test: "Fetal heart rate: intermittent auscultation for low risk, continuous CTG if risk factors or concerns", shows: "Baseline, variability, accelerations and decelerations; an abnormal trace prompts review.", node: "monitor", claims: ["OBP-LAB-020"] },
    ],
    confirmatory: [
      { test: "Partogram review of progress over time", shows: "Delay in the first or second stage; the trend matters more than a single examination.", node: "delay", claims: ["OBP-LAB-020"] },
      { test: "Fetal blood sampling in selected cases with a pathological CTG", shows: "Fetal acidosis (scalp lactate or pH), supporting expedited birth.", node: "harm", claims: ["OBP-LAB-020"] },
    ],
    definitive: [
      { test: "Senior obstetric assessment of the cause of delay or an abnormal trace", shows: "Whether to augment, expedite birth by instrumental delivery, or perform caesarean section.", node: "delay", claims: ["OBP-LAB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Confirm labour, assess maternal and fetal wellbeing, agree place of birth and provide one-to-one midwifery support", claims: ["OBP-LAB-020"] },
      { action: "Offer pain relief stepwise according to the woman's wishes: support, mobilisation and water, nitrous oxide and oxygen, opioids, epidural", claims: ["OBP-LAB-020"] },
    ],
    firstLine: [
      { action: "Latent phase: support, reassurance, mobility, simple analgesia, and advice on when to return", claims: ["OBP-LAB-001", "OBP-LAB-020"] },
      { action: "Suspected first-stage delay (under 2 cm in 4 hours): re-examine after 2 hours and diagnose delay if progress is under 1 cm; consider amniotomy if membranes are intact and re-examine 2 hours later; no progress means obstetric-led care, where oxytocin is considered with continuous CTG", claims: ["OBP-LAB-001"] },
    ],
    definitive: [
      { action: "Second stage: support pushing in the woman's preferred position; instrumental birth or caesarean section for delay or fetal compromise", claims: ["OBP-LAB-002", "OBP-LAB-020"] },
      { action: "Third stage: offer active management (uterotonic, deferred cord clamping, controlled cord traction); check placenta and membranes are complete and repair perineal trauma", claims: ["OBP-LAB-020"] },
    ],
    escalation: [
      { action: "Transfer to obstetric-led care and continuous CTG for delay, meconium, abnormal fetal heart rate, fever, raised blood pressure or bleeding; call for emergency help for cord prolapse, shoulder dystocia or haemorrhage", claims: ["OBP-LAB-020"] },
    ],
  },
  reasoning: [
    { answer: "Towards term the myometrium becomes excitable and the cervix ripens, so coordinated contractions can open the cervix and expel the fetus and placenta." },
    { answer: "Contractions efface and dilate the cervix, the fetus descends and rotates through the pelvis, and the emptied uterus shears off the placenta and clamps its bed." },
    { answer: "Birth of the baby and placenta; if powers, passenger or passage fail, labour is delayed, and the fetus, the uterus and the mother's blood loss are put at risk." },
    { answer: "Regular painful contractions, a show, rupture of membranes, then an urge to push; progress is seen on vaginal examination and the partogram." },
    { answer: "Most likely: latent phase or established labour, or Braxton Hicks tightenings. Dangerous: placental abruption, uterine rupture, chorioamnionitis, preterm labour, cord prolapse." },
    { answer: "Fresh bleeding, constant pain, abnormal fetal heart rate, meconium, fever, raised blood pressure, delay, cord visible or felt at the introitus." },
    { answer: "Support normal labour without unnecessary intervention; monitor mother and fetus; treat delay by finding which of powers, passenger or passage is at fault." },
    { answer: "Risk factors and an abnormal trace move care to obstetric-led monitoring; delay or fetal compromise leads to augmentation, instrumental birth or caesarean section." },
  ],
  twist: {
    change: "Four hours later the same woman's cervix is still 5 cm, her membranes are intact and contractions have spaced to every 5 minutes. The fetal heart rate remains normal.",
    consequence: "First-stage delay is suspected. She is offered amniotomy and reassessment, with transfer to obstetric-led care and consideration of oxytocin with continuous CTG if progress remains slow.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the uterus usually stops bleeding within minutes of the placenta being delivered.",
      prompt: "What happens to the myometrial fibres around the spiral arteries once the uterus is empty?",
      keyPoints: ["Uterus retracts once empty", "Placenta shears off its bed", "Interlacing myometrial fibres contract", "They compress the spiral arteries", "Atony removes this and causes haemorrhage"],
      model: "After birth the uterus retracts, so its surface area shrinks and the placenta shears off. The interlacing myometrial fibres then contract around the spiral arteries that supplied the placental bed and kink them shut, acting as living ligatures. Clotting completes the seal. If the uterus stays soft (atony), those vessels keep bleeding, which is why uterotonics prevent and treat postpartum haemorrhage.",
      rule: "A contracted uterus is a closed tap.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman in established labour at term has her membranes ruptured. Immediately afterwards the CTG shows a prolonged deceleration and a loop of pulsating cord is felt in the vagina.",
      prompt: "What is happening and what is the immediate response?",
      keyPoints: ["Cord has come below the presenting part", "Compression and spasm cut fetal blood flow", "Call for emergency help", "Relieve pressure on the cord (manual elevation, knee-chest or left lateral position)", "Expedite birth, usually by category 1 caesarean section"],
      model: "Umbilical cord prolapse: the cord has slipped below the presenting part and is being compressed, causing fetal hypoxia. Call for help, keep the presenting part off the cord by manual elevation or positioning, avoid handling the cord, and expedite birth, usually by emergency caesarean section unless vaginal birth is imminent.",
      answerLabel: "Umbilical cord prolapse",
      rule: "Cord felt plus a falling heart rate: lift the head off and deliver.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 31-year-old woman at 38 weeks has had irregular tightenings for 6 hours, every 10 to 20 minutes, easing when she rests. The cervix is 2 cm long and 1 cm dilated, unchanged from 3 hours ago. The fetal heart rate is normal.",
      lead: "What best describes her situation?",
      options: [
        { text: "Not in established labour (Braxton Hicks tightenings or early latent phase)", why: "Correct. Irregular tightenings with no cervical change and a long, closed cervix: not established labour." },
        { text: "Established first stage of labour", why: "Needs regular painful contractions with progressive dilatation from 4 cm.", errorType: "threshold" },
        { text: "Delay in the established first stage", why: "Delay cannot be diagnosed before established labour has started.", errorType: "sequencing" },
        { text: "Second stage of labour", why: "The second stage begins at full dilatation.", errorType: "knowledge" },
        { text: "Preterm labour", why: "At 38 weeks she is at term; preterm is before 37 weeks.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Labour is defined by regular painful contractions with cervical change; established labour starts at 4 cm with progressive dilatation.",
      rule: "No cervical change, no established labour.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman in her first labour has made slow progress. Contractions are every 4 minutes and the fetal heart rate is normal. You need to decide whether there is delay and why.",
      lead: "What is the most useful next assessment?",
      options: [
        { text: "Vaginal examination for dilatation, station, position, moulding and caput, compared with previous findings", why: "Correct. Delay is diagnosed from the change over time, and position, moulding and caput point to the cause." },
        { text: "Ultrasound estimate of fetal weight", why: "Estimates in labour are imprecise and do not measure progress.", errorType: "application" },
        { text: "Pelvic radiograph to measure the pelvis", why: "Not used to assess progress in labour.", errorType: "knowledge" },
        { text: "Fetal blood sampling", why: "For a pathological CTG, not for slow progress with a normal heart rate.", errorType: "application" },
        { text: "Maternal full blood count", why: "Does not tell you about progress.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Progress is judged clinically: serial vaginal examination plotted on the partogram, alongside abdominal palpation and contraction assessment.",
      rule: "Slow labour: examine, compare, then ask powers, passenger or passage.",
    },
    q5: {
      kind: "management",
      stem: "A 26-year-old woman in her first labour has progressed from 4 cm to 5 cm in 4 hours. Membranes are intact, contractions are every 5 minutes and the fetal heart rate is normal. She has no other risk factors.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Re-examine in 2 hours and, if progress is under 1 cm, offer amniotomy", why: "Correct. Under 2 cm in 4 hours is suspected delay; delay is diagnosed if the next 2 hours bring under 1 cm, and amniotomy is then considered." },
        { text: "Immediate caesarean section", why: "No fetal compromise and delay is not yet confirmed or treated.", errorType: "sequencing" },
        { text: "Start oxytocin straight away without amniotomy", why: "Amniotomy is usually tried first; oxytocin follows if progress remains slow.", errorType: "sequencing" },
        { text: "Send home until contractions are more frequent", why: "She is in established labour with slow progress, which needs review.", errorType: "application" },
        { text: "Ventouse delivery", why: "Instrumental birth needs full dilatation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Slow established first stage: confirm delay, rupture intact membranes, reassess, and escalate to oxytocin with continuous CTG under obstetric care if still slow.",
      rule: "Slow first stage: membranes first, then oxytocin.",
      safetyCritical: true,
    },
  },
  levels: {
    "Uterus, cervix and fetus ready for birth at term": { beginner: "The body gets ready for birth" },
    "Contractions efface and dilate the cervix (first stage)": { beginner: "Tightenings open the cervix" },
    "Fetus descends and rotates through the pelvis (second stage)": { beginner: "The baby turns and moves down" },
    "Placenta separates and the uterus contracts down (third stage)": { beginner: "The afterbirth comes out" },
    "Regular painful contractions, a show and rupture of membranes": { beginner: "Painful tightenings and waters breaking" },
    "Partogram progress and fetal heart rate monitoring": { beginner: "Charting progress and the baby's heart" },
    "Delay from weak powers, a malpositioned passenger or a tight passage": { beginner: "Labour gets stuck" },
    "Fetal hypoxia, obstructed labour or postpartum haemorrhage": { beginner: "Baby short of oxygen or heavy bleeding" },
  },
  enquiry: {
    opening: "Every mammal gives birth, yet what actually starts human labour on a particular day is still not settled.",
    questions: [
      {
        question: "What triggers the onset of human labour?",
        status: "debated",
        answer: {
          beginner: "Nobody knows exactly. Signals from the baby, the afterbirth and the womb itself seem to work together, and the hormone that keeps the womb quiet stops working as well near the end.",
          student: "Proposed contributors include a functional withdrawal of progesterone action at receptor level, rising placental corticotrophin-releasing hormone, fetal signals including surfactant proteins, stretch of the uterus, and inflammatory changes in the cervix and membranes.",
          advanced: "In many animals a fall in circulating progesterone starts labour, but in humans it does not fall, so changes in receptor isoforms and local metabolism are proposed. Which signals are causes and which are consequences of labour is hard to separate in human studies.",
        },
        discriminate: "Do changes in progesterone receptor isoforms in the myometrium precede the first contractions, or follow them?",
        limits: "Human tissue is mostly sampled at caesarean section, often after labour has started, and animal models differ.",
        claims: ["OBP-LAB-010"],
      },
    ],
  },
  sources: [S.ng235, S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-LAB-010", text: "Physiology of the onset of labour, cervical ripening and contractions; the three stages and phases of labour; cardinal movements of the fetus; placental separation and haemostasis by myometrial contraction; pain pathways in labour; causes of delay (powers, passenger, passage); complications including fetal hypoxia, obstructed labour and postpartum haemorrhage; hypotheses about what triggers labour. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-LAB-001", text: "Latent first stage: contractions with some cervical change up to 4 cm; established first stage: regular contractions with progressive dilatation from 4 cm. First labours last on average 8 hours (unlikely over 18), later labours 5 hours (unlikely over 12). Suspect delay with under 2 cm dilatation in 4 hours (or slowing in a later labour); re-examine 2 hours later and diagnose delay if progress is under 1 cm; consider amniotomy if membranes are intact, re-examine 2 hours after it, and transfer to obstetric-led care if there is no progress, where an obstetrician assesses and discusses oxytocin. Oxytocin needs continuous CTG, an epidural offered first, increments no more often than every 30 minutes to 3 to 4 contractions in 10 minutes, reduction if over 4 in 10, and immediate stopping if the CTG is pathological.", source: "nice-ng235", locator: "Recommendations 1.8.1, 1.8.36 and 1.8.41 to 1.8.56", review: "unreviewed" },
    { id: "OBP-LAB-002", text: "Active second stage starts when the baby is visible or there is pushing with full dilatation; with an epidural, a passive stage of up to 2 hours (first labour) or 1 hour (later labours) may come first. Birth is expected within 3 hours of the active second stage in a first labour and 2 hours in later labours. Reassess after 1 hour of pushing (first labour) or 30 minutes (later labours); without progress offer vaginal examination and consider amniotomy, then diagnose delay and escalate; refer for senior review on place and mode of birth if birth is not imminent after 2 hours (first labour) or 1 hour (later labours) of pushing.", source: "nice-ng235", locator: "Recommendations 1.9.1 and 1.9.25 to 1.9.28", review: "unreviewed" },
    { id: "OBP-LAB-020", text: "Definition of established labour from 4 cm; partogram; intermittent auscultation for low-risk labour and CTG for risk factors; vaginal examination to assess progress; fetal blood sampling for a pathological trace; one-to-one support and stepwise pain relief; amniotomy then oxytocin for first-stage delay; instrumental birth or caesarean section for delay or fetal compromise; active management of the third stage; transfer to obstetric-led care for risk factors; emergency response to cord prolapse. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
