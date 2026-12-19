import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Complications of labour: malpresentation, shoulder dystocia, preterm labour and cord prolapse. Teaching draft,
 * not clinically reviewed. Written from general UK teaching; management not yet checked against NICE or RCOG guidance.
 */
export const complicationsOfLabour: TopicPage = {
  slug: "complications-of-labour",
  vignette: {
    text:
      "A 31-year-old woman in her third pregnancy is in labour at 38 weeks. The baby was lying across the uterus at her last clinic visit and there is more fluid than usual around it. Her waters break with a gush. Within a minute the baby's heart rate falls to 70 beats per minute and stays there. On examination the midwife feels a soft, pulsating loop in the vagina below the baby.",
    question: "What is the pulsating loop, and why has the heart rate fallen so quickly?",
    reveal:
      "Umbilical cord prolapse. Because the baby was not head-down and snug in the pelvis, the cord slipped past it when the membranes ruptured. The cord is now squeezed between the baby and the pelvis, and handling or cooling makes its vessels go into spasm, so the baby's oxygen supply is cut. The emergency response is to call for help, lift the presenting part off the cord, position the mother to relieve pressure, and deliver immediately, usually by caesarean section.",
  },
  summary: {
    beginner:
      "Most labours are straightforward, but four problems are important to recognise. The baby may not be head-first (malpresentation). Labour may start too early (preterm labour). The cord may slip down ahead of the baby (cord prolapse). After the head is born the shoulders may get stuck (shoulder dystocia). Each has a clear set of first actions.",
    student:
      "Malpresentation: any presentation other than vertex; breech is the commonest. Offer external cephalic version (ECV) near term; persistent breech is delivered by planned caesarean section or, with selection and skilled staff, vaginally; a transverse lie in labour needs caesarean section. Preterm labour: regular contractions with cervical change before 37 weeks; give antenatal corticosteroids, magnesium sulfate for fetal neuroprotection when birth is very preterm, tocolysis (nifedipine) to gain time for steroids or transfer, and intrapartum antibiotic prophylaxis against group B streptococcus (GBS). Cord prolapse: the cord lies below the presenting part after membrane rupture; relieve compression and deliver at once. Shoulder dystocia: the anterior shoulder impacts behind the pubic symphysis after delivery of the head; call for help, McRoberts manoeuvre and suprapubic pressure first, then internal manoeuvres. Never apply fundal pressure or strong traction.",
    advanced:
      "These problems share a simple mechanical idea: labour depends on powers, passage and passenger, and each complication is a mismatch among them or in timing. Risk factors predict poorly; most shoulder dystocia occurs in babies of normal weight and most cord prolapse cannot be foreseen, which is why drills matter more than prediction. In preterm labour the balance is between gaining time for corticosteroids and transfer, and not prolonging a pregnancy complicated by infection or abruption.",
  },
  normal: {
    beginner: "In a normal labour the baby is head-down with its chin tucked in. The head fits the pelvis like a cork, the waters break, and the baby turns as it comes down so the shoulders follow the head through.",
    student:
      "At term most fetuses are longitudinal, cephalic and flexed (vertex). The head engages and seals the pelvic inlet. After the head delivers, restitution and external rotation bring the shoulders into the anteroposterior diameter of the outlet so the anterior shoulder slips under the symphysis. Labour normally starts between 37 and 42 weeks.",
    advanced: "Uterine quiescence is maintained by progesterone; labour follows functional progesterone withdrawal with inflammatory activation of the cervix, membranes and myometrium.",
  },
  keyPoints: [
    "Cord prolapse: call for help, lift the presenting part off the cord, deliver immediately.",
    "Shoulder dystocia: help, McRoberts and suprapubic pressure first; no fundal pressure.",
    "Preterm labour: corticosteroids, magnesium sulfate, tocolysis to buy time, GBS prophylaxis.",
    "Breech near term: offer external cephalic version.",
    "Fetal bradycardia straight after membrane rupture: examine for the cord.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Mismatch of passenger, passage, powers or timing",
      why: {
        beginner: "The baby may be lying the wrong way, be large, or labour may begin too soon.",
        student: "Malpresentation: prematurity, multiparity, polyhydramnios, placenta praevia, uterine anomaly or fibroids, multiple pregnancy. Preterm labour: previous preterm birth, infection, multiple pregnancy, cervical surgery, smoking. Shoulder dystocia: macrosomia, maternal diabetes, obesity, previous shoulder dystocia, prolonged labour, instrumental birth.",
      },
      claims: ["OB-LAB-010"],
    },
    {
      id: "malpres",
      kind: "process",
      label: "Malpresentation: breech, transverse or unstable lie",
      from: [{ id: "risk", verb: "can lead to", type: "causes" }],
      why: {
        beginner: "The bottom, feet or shoulder come first instead of the head, and do not fill the pelvis as snugly.",
        student: "The presenting part is not the vertex. A breech dilates the cervix less well and the after-coming head, the largest part, is delivered last; a transverse lie cannot deliver vaginally.",
      },
      claims: ["OB-LAB-010"],
    },
    {
      id: "preterm",
      kind: "sign",
      label: "Preterm labour: regular contractions with cervical change before 37 weeks",
      from: [{ id: "risk", verb: "can lead to", type: "causes" }],
      why: {
        beginner: "Infection, an over-stretched womb or a weak cervix can start labour early.",
        student: "Inflammation, uterine overdistension or cervical insufficiency activate the labour pathway early. Transvaginal cervical length and fetal fibronectin help separate true from threatened preterm labour. A small, preterm fetus is also more often breech.",
      },
      claims: ["OB-LAB-010"],
    },
    {
      id: "cord",
      kind: "complication",
      label: "Cord prolapse: cord descends below the presenting part",
      from: [
        { id: "malpres", verb: "leaves a gap at the pelvic inlet, allowing", type: "risk" },
        { id: "preterm", verb: "with a small fetus allows", type: "risk" },
      ],
      predict: "The membranes rupture while the presenting part is high. What can slip past, and what happens to it with the next contraction?",
      why: {
        beginner: "When the waters break and the baby is not plugging the pelvis, the cord can be washed down in front.",
        student: "Rupture of membranes (spontaneous or artificial) with a high or ill-fitting presenting part carries the cord down. Mechanical compression and vasospasm from cold and handling obstruct umbilical flow.",
      },
      claims: ["OB-LAB-010"],
    },
    {
      id: "ctg",
      kind: "lab",
      label: "Abnormal CTG: fetal bradycardia or deep variable decelerations",
      from: [{ id: "cord", verb: "cuts umbilical flow, shown by", type: "reveals" }],
      why: {
        beginner: "The baby's heart slows when its oxygen supply through the cord is squeezed.",
        student: "Acute cord occlusion causes a vagal bradycardia, then hypoxia. A sudden abnormal trace after membrane rupture should prompt a vaginal examination for the cord.",
      },
      claims: ["OB-LAB-010"],
    },
    {
      id: "shoulder",
      kind: "process",
      label: "Shoulder dystocia: anterior shoulder impacts behind the symphysis",
      from: [{ id: "risk", verb: "with a large trunk or poor rotation causes", type: "causes" }],
      why: {
        beginner: "The head is born but a shoulder catches on the bone at the front of the pelvis.",
        student: "The bisacromial diameter fails to enter or rotate through the pelvic inlet. It is a bony obstruction, so pulling harder does not help; manoeuvres change the pelvic angle or the fetal shoulder position.",
      },
      claims: ["OB-LAB-010"],
    },
    {
      id: "turtle",
      kind: "sign",
      label: "Head retracts against the perineum ('turtle-neck' sign)",
      from: [{ id: "shoulder", verb: "is recognised by", type: "reveals" }],
      why: "The head delivers slowly, fails to restitute and is pulled back tight against the perineum; gentle routine traction does not deliver the shoulders.",
      claims: ["OB-LAB-010"],
    },
    {
      id: "injury",
      kind: "complication",
      label: "Hypoxic brain injury, brachial plexus injury, maternal tears and haemorrhage",
      from: [
        { id: "shoulder", verb: "if delayed or forced causes", type: "risk" },
        { id: "ctg", verb: "if prolonged leads to", type: "risk" },
      ],
      why: {
        beginner: "A baby short of oxygen can suffer brain injury. Pulling on a stuck baby can stretch the nerves to its arm, and the mother can tear or bleed.",
        student: "Cord compression in the birth canal causes fetal acidosis within minutes. Lateral traction on the head stretches the upper brachial plexus (Erb palsy, C5 to C6); clavicle and humerus fractures occur. Maternal: third and fourth degree tears, postpartum haemorrhage.",
      },
      claims: ["OB-LAB-010"],
    },
    {
      id: "prem",
      kind: "complication",
      label: "Complications of prematurity in the newborn",
      from: [{ id: "preterm", verb: "if birth follows leads to", type: "risk" }],
      why: "Respiratory distress syndrome, intraventricular haemorrhage, necrotising enterocolitis, infection and later cerebral palsy; risk rises steeply the earlier the birth.",
      claims: ["OB-LAB-010"],
    },
  ],
  mindMap: [
    { label: "Malpresentation", items: ["Breech (frank, complete, footling)", "Transverse and oblique lie", "Face and brow", "External cephalic version", "Planned caesarean or vaginal breech birth"] },
    { label: "Preterm labour", items: ["Cervical length", "Fetal fibronectin", "Corticosteroids", "Magnesium sulfate", "Nifedipine tocolysis", "GBS prophylaxis", "Transfer to a unit with neonatal care"] },
    { label: "Cord prolapse", items: ["Call for help", "Elevate presenting part", "Knee-chest or head-down left lateral", "Bladder filling", "Minimal cord handling", "Immediate delivery"] },
    { label: "Shoulder dystocia", items: ["Call for help", "McRoberts manoeuvre", "Suprapubic pressure", "Consider episiotomy", "Internal rotation", "Deliver posterior arm", "All-fours position"] },
    { label: "Never", items: ["Fundal pressure", "Strong downward traction on the head", "Pushing the cord back", "Artificial rupture of membranes with a high head without precautions"] },
  ],
  presentation: {
    symptoms: [
      { text: "Regular painful tightenings before 37 weeks, sometimes with a show or fluid loss", node: "preterm", presents: ["labour", "complicated-labour"] },
      { text: "Something felt at or outside the vagina after the waters break", node: "cord", presents: ["complicated-labour"] },
      { text: "Reduced fetal movements", node: "ctg", presents: ["reduced-change-in-foetal-movements"] },
    ],
    signs: [
      { text: "Head felt at the fundus, or an empty pelvis with a sideways lie, on palpation", node: "malpres" },
      { text: "Pulsating cord felt in the vagina or seen at the introitus", node: "cord" },
      { text: "Delivered head retracts and shoulders do not follow with gentle traction", node: "turtle", presents: ["complicated-labour"] },
    ],
    labs: [
      { text: "CTG: sudden prolonged bradycardia or variable decelerations", node: "ctg" },
      { text: "Short cervix on transvaginal ultrasound or positive fetal fibronectin", node: "preterm" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Abdominal palpation for lie and presentation, then vaginal examination (once placenta praevia is excluded) and CTG",
        shows: {
          beginner: "Which way the baby is lying, whether the cervix is opening, whether the cord can be felt and how the baby is coping.",
          student: "Lie, presentation and engagement; cervical dilatation; the cord if prolapsed; fetal wellbeing. Cord prolapse and shoulder dystocia are clinical diagnoses and need no further test.",
        },
        node: "malpres",
        claims: ["OB-LAB-020"],
      },
    ],
    confirmatory: [
      { test: "Ultrasound for presentation", shows: "Confirms breech or transverse lie, placental site and liquor volume before ECV or a decision on mode of birth.", node: "malpres", claims: ["OB-LAB-020"] },
      { test: "Suspected preterm labour with intact membranes: speculum examination, then transvaginal cervical length or fetal fibronectin where available", shows: "A long cervix or negative fibronectin makes birth within days unlikely; the reverse supports treatment and transfer.", node: "preterm", claims: ["OB-LAB-020"] },
    ],
    definitive: [
      { test: "After birth: paired umbilical cord blood gases; examination of the baby's arm movements and clavicles; maternal perineal examination", shows: "Degree of acidosis, brachial plexus injury or fracture, and tears needing repair. Record the times and manoeuvres used.", node: "injury", claims: ["OB-LAB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Cord prolapse: emergency call; manually elevate the presenting part off the cord; knee-chest or head-down left lateral position; consider bladder filling; handle the cord as little as possible and do not push it back; immediate delivery, by caesarean section unless vaginal birth is imminent", claims: ["OB-LAB-020"] },
      { action: "Shoulder dystocia: emergency call; stop pushing; McRoberts manoeuvre (hips hyperflexed and abducted) with suprapubic pressure; routine axial traction only; no fundal pressure", claims: ["OB-LAB-020"] },
    ],
    firstLine: [
      { action: "Preterm labour: antenatal corticosteroids; magnesium sulfate for neuroprotection when birth is expected very preterm (particularly before 30 weeks); nifedipine tocolysis to gain time for steroids or transfer; intrapartum antibiotic prophylaxis for GBS; birth in a unit with suitable neonatal care", claims: ["OB-LAB-001", "OB-LAB-020"] },
      { action: "Breech near term: offer external cephalic version (from 36 weeks in a first pregnancy), with anti-D afterwards if RhD negative", claims: ["OB-LAB-020"] },
    ],
    definitive: [
      { action: "Persistent breech: discuss planned caesarean section or planned vaginal breech birth with experienced staff; transverse lie in labour: caesarean section", claims: ["OB-LAB-020"] },
      { action: "Shoulder dystocia not resolved by first manoeuvres: consider episiotomy for access, internal rotational manoeuvres or delivery of the posterior arm, or roll onto all fours", claims: ["OB-LAB-020"] },
    ],
    escalation: [
      { action: "Shoulder dystocia still unresolved: senior-led last-resort measures (cleidotomy, symphysiotomy or replacing the head for caesarean section); neonatal resuscitation team present; anticipate postpartum haemorrhage and severe tears; debrief the parents and document times", claims: ["OB-LAB-020"] },
    ],
  },
  reasoning: [
    { answer: "At term a flexed, head-down fetus engages and seals the pelvis, labour starts after 37 weeks, and the shoulders rotate to follow the head." },
    { answer: "The fetus presents by another part, labour starts early, the cord slips past an ill-fitting presenting part, or the anterior shoulder lodges behind the symphysis." },
    { answer: "Obstructed or traumatic birth, cord compression with rapid fetal hypoxia, nerve and bone injury to the baby, maternal tears and bleeding, and the problems of prematurity." },
    { answer: "Breech or transverse lie on palpation; contractions with cervical change before 37 weeks; bradycardia and a palpable cord after membrane rupture; a retracting head whose shoulders do not follow." },
    { answer: "For preterm contractions: urinary infection, abruption, Braxton Hicks tightenings. For sudden bradycardia: abruption, uterine rupture, uterine hyperstimulation, maternal hypotension after an epidural, vasa praevia." },
    { answer: "Fetal bradycardia, a cord in the vagina, a stuck baby after the head is born, and preterm labour with bleeding or fever." },
    { answer: "Call help early, relieve the mechanical problem with the least force (lift off the cord, change the pelvic angle), protect the preterm baby with steroids and magnesium, and choose the safest route of birth." },
    { answer: "Gestation, cervical dilatation, whether the fetus is alive and its condition, signs of infection or abruption (which argue against tocolysis), and the skills and neonatal facilities available." },
  ],
  twist: {
    change: "The same cord prolapse is found when the woman is fully dilated with the baby now head-first and low in the pelvis.",
    consequence: "Vaginal birth may be quicker than caesarean section, so an assisted vaginal birth by an experienced operator can be the fastest safe route. The principle is unchanged: the quickest safe delivery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why pulling harder on the baby's head does not resolve shoulder dystocia and may cause harm.",
      prompt: "Where is the obstruction, and what is stretched?",
      keyPoints: ["Anterior shoulder impacted behind the pubic symphysis", "Bony obstruction, not soft tissue", "Lateral traction stretches the brachial plexus", "Manoeuvres change pelvic angle or rotate the shoulders"],
      model: "The anterior shoulder is held behind the pubic symphysis, a bony obstruction. Traction increases impaction and stretches the brachial plexus on that side, causing Erb palsy. McRoberts flattens the lumbosacral angle and rotates the symphysis upward, and suprapubic pressure adducts and rotates the shoulder into the oblique diameter so it can pass.",
      rule: "Move the pelvis or the shoulder, not the head.",
    },
    q2: {
      kind: "recognition",
      stem: "A midwife performs artificial rupture of membranes on a woman with polyhydramnios and a high head. The fetal heart rate drops to 60 beats per minute.",
      prompt: "What must be excluded immediately, and how?",
      keyPoints: ["High presenting part and polyhydramnios", "Bradycardia straight after membrane rupture", "Vaginal examination for the cord", "Emergency call and relieve compression"],
      model: "Cord prolapse. A vaginal examination looks for the cord; if it is present the examiner keeps a hand in place to lift the presenting part off it while help is called and immediate delivery is arranged.",
      answerLabel: "Cord prolapse",
      rule: "Bradycardia after the waters go: feel for the cord.",
    },
    q3: {
      kind: "management",
      stem: "The head of a 4.4 kg baby delivers and retracts against the perineum. The shoulders do not deliver with the next contraction. The emergency buzzer has been pulled.",
      lead: "Which is the most appropriate first manoeuvre?",
      options: [
        { text: "McRoberts manoeuvre with suprapubic pressure", why: "Correct. Simple, quick and successful in most cases." },
        { text: "Fundal pressure", why: "Worsens impaction and risks uterine rupture.", errorType: "knowledge" },
        { text: "Delivery of the posterior arm", why: "An internal manoeuvre used if the first steps fail.", errorType: "sequencing" },
        { text: "Replacing the head and caesarean section", why: "A last resort.", errorType: "sequencing" },
        { text: "Firm downward traction on the head", why: "Causes brachial plexus injury without relieving the obstruction.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "External manoeuvres come first, then internal ones, then last-resort measures.",
      rule: "Help, legs, pressure.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman at 28 weeks has regular contractions and her cervix is 3 cm dilated. Membranes are intact and there is no bleeding or fever. Corticosteroids have been given.",
      lead: "Which additional treatment protects the baby's brain?",
      options: [
        { text: "Intravenous magnesium sulfate", why: "Correct. Given for fetal neuroprotection when very preterm birth is expected." },
        { text: "Nifedipine", why: "A tocolytic that buys time; it is not itself neuroprotective.", errorType: "mechanism" },
        { text: "Benzylpenicillin", why: "Prevents early-onset GBS infection, not cerebral palsy.", errorType: "discrimination" },
        { text: "Oxytocin", why: "Stimulates contractions.", errorType: "knowledge" },
        { text: "Low-dose aspirin", why: "Pre-eclampsia prevention started in early pregnancy.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Corticosteroids mature the lungs; magnesium sulfate lowers the risk of cerebral palsy in very preterm babies.",
      rule: "Steroids for lungs, magnesium for brain.",
    },
    q5: {
      kind: "management",
      stem: "A woman in her first pregnancy has an uncomplicated breech presentation confirmed by ultrasound at 36 weeks. The placenta is fundal, liquor is normal and she has had no bleeding.",
      lead: "What should be offered first?",
      options: [
        { text: "External cephalic version", why: "Correct. Turning the baby reduces the chance of breech birth and caesarean section." },
        { text: "Immediate induction of labour", why: "Does not address the presentation.", errorType: "application" },
        { text: "Emergency caesarean section today", why: "There is no emergency; planned birth is discussed if ECV fails or is declined.", errorType: "sequencing" },
        { text: "Internal podalic version", why: "Used rarely, for a second twin, not for a singleton breech before labour.", errorType: "knowledge" },
        { text: "Reassurance that the baby will turn by itself", why: "Spontaneous version becomes unlikely near term.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "ECV is offered near term unless contraindicated (for example recent bleeding, abnormal CTG, ruptured membranes or a need for caesarean section anyway).",
      rule: "Breech near term: try to turn it.",
    },
  },
  levels: {
    "Mismatch of passenger, passage, powers or timing": { beginner: "Baby, pelvis or timing not as usual" },
    "Malpresentation: breech, transverse or unstable lie": { beginner: "Baby is not head-first" },
    "Preterm labour: regular contractions with cervical change before 37 weeks": { beginner: "Labour starts too early" },
    "Cord prolapse: cord descends below the presenting part": { beginner: "Cord slips down ahead of the baby" },
    "Abnormal CTG: fetal bradycardia or deep variable decelerations": { beginner: "Baby's heartbeat slows" },
    "Shoulder dystocia: anterior shoulder impacts behind the symphysis": { beginner: "Shoulder gets stuck after the head is born" },
    "Head retracts against the perineum ('turtle-neck' sign)": { beginner: "Head pulls back like a turtle's" },
    "Hypoxic brain injury, brachial plexus injury, maternal tears and haemorrhage": { beginner: "Harm to the baby's brain or arm, and to the mother" },
    "Complications of prematurity in the newborn": { beginner: "Problems of being born too early" },
  },
  enquiry: {
    opening: "The babies who get stuck at the shoulders are mostly not the ones anyone predicted.",
    questions: [
      {
        question: "Why can shoulder dystocia not be reliably predicted, even though large babies are at higher risk?",
        status: "established",
        answer: {
          beginner: "Bigger babies are more likely to get stuck, but most big babies are born without trouble and many stuck babies are average sized. Scans are also poor at weighing a baby before birth. So staff practise the emergency steps instead of relying on prediction.",
          student: "Macrosomia and maternal diabetes raise the risk, but a large share of cases occur in babies of normal birth weight, ultrasound weight estimation has a wide error, and risk factors have low predictive value. This is the argument for regular multi-professional drills.",
          advanced: "What matters is the relation between the fetal shoulders and the pelvis at the moment of birth: trunk proportions (disproportionately large in diabetic macrosomia), failure of shoulder rotation and the dynamics of the second stage, none of which is measured antenatally. Policies of early induction or caesarean section for suspected large babies involve many interventions for each injury avoided, and where the balance lies is debated.",
        },
        discriminate: "Comparing birth weight and antenatal risk factors in cases with those in uncomplicated births shows large overlap, so no threshold separates the groups.",
        limits: "Recorded rates depend on how shoulder dystocia is defined, and brachial plexus injury also occurs without recognised dystocia.",
        claims: ["OB-LAB-010"],
      },
    ],
  },
  sources: [S.ng25, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-LAB-010", text: "Normal mechanism of labour; risk factors and mechanics of malpresentation, preterm labour, cord prolapse and shoulder dystocia; cord compression and vasospasm; brachial plexus injury; complications of prematurity; poor predictability of shoulder dystocia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-LAB-001", text: "NICE NG25: offer vaginal progesterone or cerclage to women with a previous spontaneous preterm birth or mid-trimester loss and a cervical length of 25 mm or less at 16+0 to 24+0 weeks; erythromycin for up to 10 days after preterm prelabour rupture of membranes; nifedipine for tocolysis (offered at 26+0 to 33+6 weeks, considered at 24+0 to 25+6), oxytocin receptor antagonists if contraindicated, no betamimetics; maternal corticosteroids offered at 24+0 to 33+6 weeks and considered at 34+0 to 35+6, no more than 2 courses; intravenous magnesium sulfate for neuroprotection offered at 24+0 to 29+6 weeks and considered at 30+0 to 33+6 (4 g bolus over 15 minutes then 1 g per hour for up to 24 hours, monitoring for toxicity); no fetal blood sampling before 34+0 weeks; wait at least 60 seconds before clamping the cord of a preterm baby.", source: "nice-ng25", locator: "Recommendations 1.2.1-1.2.5, 1.4.1-1.4.4, 1.7.3-1.7.6, 1.8.1-1.8.5, 1.9.2-1.9.7, 1.10.1-1.10.6, 1.12.2-1.12.10, 1.14.1", review: "unreviewed" },
    { id: "OB-LAB-020", text: "Assessment of lie, presentation and CTG; cervical length and fetal fibronectin in suspected preterm labour; corticosteroids, magnesium sulfate, nifedipine tocolysis and GBS prophylaxis; external cephalic version from 36 weeks and mode of birth for breech and transverse lie; emergency steps for cord prolapse; sequence of manoeuvres for shoulder dystocia and avoidance of fundal pressure; cord gases and documentation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
