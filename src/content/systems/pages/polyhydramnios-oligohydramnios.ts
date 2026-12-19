import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Polyhydramnios and oligohydramnios. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass. Ultrasound cut-offs, the work-up and management are
 * not yet checked against NICE, RCOG or other UK guidance.
 */
export const polyhydramniosOligohydramnios: TopicPage = {
  slug: "polyhydramnios-oligohydramnios",
  vignette: {
    text:
      "A 31-year-old woman, 32 weeks pregnant, tells her midwife that her abdomen has become very tight over the past fortnight and she is short of breath lying flat. Her uterus measures well above her dates, feels tense, and the baby is hard to feel and seems to float away from the examining hand. She missed her glucose tolerance test earlier in the pregnancy.",
    question: "What is filling the uterus, where does it normally come from and go to, and why does the missed test matter?",
    reveal:
      "Too much amniotic fluid. In the second half of pregnancy the fluid is mostly the baby's urine, and it is removed mainly by the baby swallowing it. Maternal diabetes raises the baby's blood glucose, the baby passes more urine, and the fluid builds up. The same picture can arise when the baby cannot swallow, for example with a blocked oesophagus. She needs an ultrasound to measure the fluid and examine the baby, and a test for diabetes.",
  },
  summary: {
    beginner:
      "The baby floats in fluid inside the womb. From the middle of pregnancy most of this fluid is the baby's own urine, and the baby keeps the level steady by swallowing it. Too much fluid means the baby is making extra urine or not swallowing; it stretches the womb and can bring on early labour. Too little means the baby is making little urine or the waters are leaking; without fluid the baby's lungs cannot grow properly and the cord can be squeezed.",
    student:
      "Amniotic fluid is measured on ultrasound by the deepest vertical pocket (DVP) or the amniotic fluid index (AFI, the sum of the deepest pocket in four quadrants). Polyhydramnios: DVP 8 cm or more, or AFI above about 25 cm. Oligohydramnios: DVP under 2 cm, or AFI under 5 cm. Polyhydramnios is often idiopathic; otherwise think maternal diabetes, impaired fetal swallowing (oesophageal or duodenal atresia, anencephaly, neuromuscular disease), fetal anaemia or hydrops, congenital infection, and the recipient in twin-to-twin transfusion syndrome (TTTS). Risks: preterm labour, malpresentation, cord prolapse, abruption, postpartum haemorrhage. Oligohydramnios: ruptured membranes, placental insufficiency with fetal growth restriction, post-term pregnancy, fetal renal tract anomalies (renal agenesis, posterior urethral valves), maternal medicines such as ACE inhibitors and non-steroidal anti-inflammatory drugs (NSAIDs). Risks: pulmonary hypoplasia and limb deformities if early and prolonged, and cord compression in labour.",
    advanced:
      "Volume reflects fetal urine and lung liquid production against swallowing and intramembranous absorption into fetal vessels on the placental surface; the latter is thought to be the main regulated pathway, which is why many cases of polyhydramnios have no identifiable cause. Single cut-offs ignore gestation: centile charts fit the biology better, and DVP produces fewer false diagnoses of oligohydramnios than AFI. Timing matters more than volume for the lungs: anhydramnios during the canalicular phase in mid-pregnancy is far more damaging than the same deficit near term.",
  },
  normal: {
    beginner: "The fluid around the baby cushions it, lets it move so its limbs and lungs develop, and stops the cord being squashed. The baby swallows the fluid and passes it out again as urine, over and over.",
    student:
      "Early amniotic fluid is a filtrate of maternal and fetal plasma. From the second trimester it is mainly fetal urine with a contribution from lung liquid; it is removed by fetal swallowing and by absorption across the amnion into fetal blood. Volume rises to a peak of very roughly a litre in the mid third trimester and then falls towards and beyond term.",
    advanced: "Fetal breathing movements with fluid-filled airways keep the lungs distended; this stretch is a stimulus for lung growth. Fetal urine output depends on renal perfusion, so it mirrors placental function.",
  },
  keyPoints: [
    "After mid-pregnancy, amniotic fluid is mostly fetal urine and is removed mostly by fetal swallowing.",
    "Too much: more urine (diabetes, TTTS recipient, anaemia) or less swallowing (gut atresia, neurological disease). Often no cause is found.",
    "Too little: leaking membranes, a failing placenta, a post-term pregnancy or a fetal renal tract problem.",
    "Polyhydramnios overdistends the uterus: preterm labour, unstable lie, cord prolapse, postpartum haemorrhage.",
    "Early prolonged oligohydramnios causes pulmonary hypoplasia.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Maternal, fetal or placental disorder disturbs fetal fluid balance",
      why: {
        beginner: "The fluid level is a balance between what the baby puts in (urine) and takes out (swallowing). Anything that upsets either side changes the level.",
        student: "Think production (fetal urine, driven by renal perfusion and osmotic load) against removal (swallowing, intramembranous absorption) and containment (intact membranes).",
      },
      claims: ["OB-AF-010"],
    },
    {
      id: "excess",
      kind: "process",
      label: "More fetal urine or less fetal swallowing",
      from: [{ id: "cause", verb: "such as diabetes or gut atresia leads to", type: "causes" }],
      predict: "A fetus has a blocked oesophagus. Urine production is normal. What happens to the fluid volume, and what must the neonatal team check before the first feed?",
      why: {
        beginner: "A baby whose mother has diabetes gets extra sugar and passes more urine. A baby with a blocked gullet or weak muscles cannot swallow the fluid away.",
        student: "Fetal hyperglycaemia causes osmotic diuresis; the TTTS recipient and the anaemic, high-output fetus are polyuric. Atresia above the absorptive small bowel, anencephaly and neuromuscular disorders prevent swallowing.",
      },
      claims: ["OB-AF-010"],
    },
    {
      id: "deficit",
      kind: "process",
      label: "Less fetal urine or fluid leaking away",
      from: [{ id: "cause", verb: "such as placental insufficiency or ruptured membranes leads to", type: "causes" }],
      why: {
        beginner: "A struggling placenta sends less blood to the baby's kidneys, so less urine is made. Absent or blocked kidneys make none. Broken waters let the fluid drain out.",
        student: "In placental insufficiency the fetus redistributes blood to the brain and away from the kidneys. Renal agenesis, dysplastic kidneys and outflow obstruction stop urine reaching the sac. ACE inhibitors and NSAIDs reduce fetal renal function.",
      },
      claims: ["OB-AF-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "Ultrasound: deepest pocket 8 cm or more, or under 2 cm",
      from: [
        { id: "excess", verb: "is measured as", type: "reveals" },
        { id: "deficit", verb: "is measured as", type: "reveals" },
      ],
      why: {
        beginner: "The scan measures the deepest pool of fluid. A very deep pool means too much; a very shallow one means too little.",
        student: "Polyhydramnios: DVP 8 cm or more, or AFI above about 25 cm. Oligohydramnios: DVP under 2 cm, or AFI under 5 cm. The same scan looks for the cause: fetal stomach bubble, kidneys and bladder, growth and Dopplers.",
      },
      claims: ["OB-AF-020"],
    },
    {
      id: "large",
      kind: "sign",
      label: "Uterus large for dates, tense; fetal parts hard to feel",
      from: [{ id: "excess", verb: "distends the uterus, giving", type: "causes" }],
      why: {
        beginner: "The womb is bigger and tighter than expected and the baby bobs away from the hand.",
        student: "Symphysis-fundal height above the expected range, a tense uterus, ballottable fetus, muffled fetal heart on auscultation and an unstable lie.",
      },
      claims: ["OB-AF-010"],
    },
    {
      id: "breath",
      kind: "symptom",
      label: "Maternal breathlessness and abdominal discomfort",
      from: [{ id: "large", verb: "splints the diaphragm, causing", type: "causes" }],
      why: {
        beginner: "The over-full womb presses up under the ribs and on the stomach.",
        student: "Diaphragmatic splinting, reflux, leg and vulval oedema. Rapid onset with pain suggests an acute cause such as TTTS.",
      },
      claims: ["OB-AF-010"],
    },
    {
      id: "small",
      kind: "sign",
      label: "Uterus small for dates; fetal parts easily felt",
      from: [{ id: "deficit", verb: "leaves little fluid, giving", type: "causes" }],
      why: {
        beginner: "The womb measures small and the baby can be felt just under the surface.",
        student: "Low symphysis-fundal height, prominent fetal parts and often reduced fetal movements. A history of fluid loss per vaginam points to ruptured membranes.",
      },
      claims: ["OB-AF-010"],
    },
    {
      id: "polycomp",
      kind: "complication",
      label: "Preterm labour, malpresentation, cord prolapse, abruption, postpartum haemorrhage",
      from: [{ id: "large", verb: "by overdistension risks", type: "risk" }],
      why: {
        beginner: "A stretched womb may start labour early. When the waters break in a rush the cord can be washed down or the placenta sheared off. Afterwards the tired, stretched womb squeezes poorly and bleeds.",
        student: "Overdistension promotes preterm labour and membrane rupture. A mobile fetus does not engage, so membrane rupture risks cord prolapse; sudden decompression risks abruption. An overstretched uterus is prone to atony.",
      },
      claims: ["OB-AF-010"],
    },
    {
      id: "oligocomp",
      kind: "complication",
      label: "Pulmonary hypoplasia, limb deformities, cord compression",
      from: [{ id: "deficit", verb: "if early and prolonged causes", type: "risk" }],
      why: {
        beginner: "Without fluid to breathe in and out, the baby's lungs stay small. Cramped limbs can set in bent positions. With no cushion the cord is squeezed during contractions.",
        student: "Loss of lung distension in mid-pregnancy impairs lung growth; compression causes contractures, talipes and flattened facies (the Potter sequence in renal agenesis). In labour, cord compression gives variable decelerations and meconium is undiluted.",
      },
      claims: ["OB-AF-010"],
    },
  ],
  mindMap: [
    { label: "Polyhydramnios causes", items: ["Idiopathic", "Maternal diabetes", "Oesophageal or duodenal atresia", "Anencephaly and neuromuscular disorders", "Fetal anaemia and hydrops", "Congenital infection", "Twin-to-twin transfusion (recipient)", "Macrosomia"] },
    { label: "Oligohydramnios causes", items: ["Ruptured membranes", "Placental insufficiency and growth restriction", "Post-term pregnancy", "Renal agenesis", "Posterior urethral valves", "Polycystic or dysplastic kidneys", "ACE inhibitors and NSAIDs", "Twin-to-twin transfusion (donor)"] },
    { label: "Measurement", items: ["Deepest vertical pocket", "Amniotic fluid index", "Symphysis-fundal height as a screen"] },
    { label: "Polyhydramnios risks", items: ["Preterm labour", "Unstable lie", "Cord prolapse", "Abruption", "Postpartum haemorrhage"] },
    { label: "Oligohydramnios risks", items: ["Pulmonary hypoplasia", "Contractures and talipes", "Cord compression", "Meconium aspiration", "Stillbirth with placental insufficiency"] },
  ],
  presentation: {
    symptoms: [
      { text: "Rapidly enlarging tense abdomen, breathlessness, reflux, leg swelling (polyhydramnios)", node: "breath", presents: ["breathlessness", "abdominal-distension"] },
      { text: "Fluid leaking from the vagina (ruptured membranes causing oligohydramnios)", node: "deficit" },
      { text: "Reduced fetal movements (oligohydramnios with placental insufficiency)", node: "small", presents: ["reduced-change-in-foetal-movements"] },
      { text: "Often no symptoms: found on measurement or scan", node: "scan" },
    ],
    signs: [
      { text: "Symphysis-fundal height large for dates, tense uterus, ballottable fetus, unstable lie", node: "large", presents: ["small-for-gestational-age-large-for-gestational-age"] },
      { text: "Symphysis-fundal height small for dates, fetal parts easily felt", node: "small", presents: ["small-for-gestational-age-large-for-gestational-age"] },
      { text: "Pooling of fluid in the posterior fornix on speculum examination when membranes have ruptured", node: "deficit" },
    ],
    labs: [
      { text: "Ultrasound: DVP 8 cm or more (polyhydramnios) or under 2 cm (oligohydramnios)", node: "scan", claims: ["OB-AF-020"] },
      { text: "Abnormal oral glucose tolerance test in polyhydramnios due to diabetes", node: "excess", claims: ["OB-AF-020"] },
      { text: "Absent fetal stomach bubble (oesophageal atresia) or absent kidneys and bladder (renal agenesis) on scan", node: "scan", presents: ["congenital-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Symphysis-fundal height and abdominal palpation",
        shows: {
          beginner: "Whether the womb is bigger or smaller than expected for the stage of pregnancy.",
          student: "A screening observation only; a measurement outside the expected range is the usual trigger for a scan.",
        },
        node: "large",
        claims: ["OB-AF-020"],
      },
      { test: "Ultrasound with DVP or AFI, fetal growth and umbilical artery Doppler", shows: "Confirms the fluid abnormality and shows macrosomia (diabetes) or growth restriction with abnormal Doppler (placental insufficiency).", node: "scan", claims: ["OB-AF-020"] },
    ],
    confirmatory: [
      { test: "Polyhydramnios: oral glucose tolerance test, red cell antibody screen, and infection serology where indicated", shows: "Maternal diabetes, alloimmunisation causing fetal anaemia, and congenital infection.", node: "excess", claims: ["OB-AF-020"] },
      { test: "Oligohydramnios: sterile speculum examination, with a bedside test for amniotic fluid if no pooling is seen", shows: "Ruptured membranes. Avoid digital examination, which adds infection risk.", node: "deficit", claims: ["OB-AF-020"] },
    ],
    definitive: [
      { test: "Detailed fetal anatomy scan in fetal medicine, with genetic testing where a structural anomaly is found", shows: "Gut atresia, neurological or renal tract anomalies and associated chromosomal conditions; in monochorionic twins, discordant fluid volumes of TTTS.", node: "cause", claims: ["OB-AF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Polyhydramnios in labour or at membrane rupture: confirm presentation, anticipate cord prolapse and abruption, and act at once on a fetal heart rate change", claims: ["OB-AF-020"] },
      { action: "Oligohydramnios with reduced movements or an abnormal trace: cardiotocography and senior obstetric review the same day", claims: ["OB-AF-020"] },
    ],
    firstLine: [
      { action: "Find and treat the cause: control diabetes; refer anomalies, suspected fetal anaemia and TTTS to fetal medicine; stop offending medicines", claims: ["OB-AF-020"] },
      { action: "Mild idiopathic polyhydramnios with a normal work-up: reassure and monitor", claims: ["OB-AF-020"] },
      { action: "Oligohydramnios with growth restriction: serial growth, fluid and Doppler surveillance, with birth timed by fetal condition and gestation", claims: ["OB-AF-020"] },
    ],
    definitive: [
      { action: "Preterm prelabour rupture of membranes: admit for assessment, prophylactic antibiotic, antenatal corticosteroids, watch for chorioamnionitis, and plan birth by gestation", claims: ["OB-AF-020"] },
      { action: "Polyhydramnios: plan birth in an obstetric unit; controlled rupture of membranes if the lie is unstable; active management of the third stage; examine the newborn and pass a nasogastric tube before feeding if oesophageal atresia is possible", claims: ["OB-AF-020"] },
    ],
    escalation: [
      { action: "Severe symptomatic polyhydramnios: amnioreduction in a fetal medicine unit; TTTS: fetoscopic laser ablation in a specialist centre", claims: ["OB-AF-020"] },
      { action: "Early severe oligohydramnios or anhydramnios: fetal medicine and neonatal counselling about lung development and prognosis", claims: ["OB-AF-020"] },
    ],
  },
  reasoning: [
    { answer: "After mid-pregnancy the fetus makes amniotic fluid as urine and removes it by swallowing and absorption across the membranes; intact membranes contain it." },
    { answer: "Production and removal fall out of balance: too much urine or too little swallowing gives polyhydramnios; too little urine or leaking membranes gives oligohydramnios." },
    { answer: "Excess fluid overdistends the uterus and leaves the fetus mobile; too little removes the cushion the lungs, limbs and cord depend on." },
    { answer: "A uterus large or small for dates on fundal height, maternal pressure symptoms with excess fluid, leaking fluid or reduced movements with too little, or an incidental scan finding." },
    { answer: "Large for dates: wrong dates, multiple pregnancy, macrosomia, fibroids. Small for dates: wrong dates, growth restriction with normal fluid, transverse lie." },
    { answer: "Sudden painful polyhydramnios in monochorionic twins (TTTS); cord prolapse or abruption at membrane rupture; oligohydramnios with reduced movements or abnormal Doppler; signs of infection after membrane rupture." },
    { answer: "Confirm on ultrasound, look for the cause on the same scan and with maternal tests, treat the cause, and plan the birth around the predictable complications." },
    { answer: "A structural anomaly, TTTS or fetal anaemia moves care to fetal medicine; ruptured membranes bring antibiotics, corticosteroids and timed birth; severe maternal symptoms may need amnioreduction." },
  ],
  twist: {
    change: "A woman at 20 weeks has almost no amniotic fluid, intact membranes, and no fetal bladder or kidneys can be seen on the scan.",
    consequence: "This is bilateral renal agenesis. With no urine there is no fluid during the weeks when the lungs need it most, so pulmonary hypoplasia is expected and the outlook is very poor. The task becomes fetal medicine referral and honest counselling, not surveillance.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why maternal diabetes and fetal oesophageal atresia both cause polyhydramnios.",
      prompt: "Which side of the fluid balance does each affect?",
      keyPoints: ["Fluid is mainly fetal urine after mid-pregnancy", "Removed mainly by fetal swallowing", "Diabetes: fetal hyperglycaemia and osmotic diuresis increase production", "Atresia: fluid cannot reach the absorbing gut, so removal falls"],
      model: "Amniotic fluid volume is the balance of fetal urine production against removal by swallowing. In maternal diabetes glucose crosses the placenta, the fetus becomes hyperglycaemic and passes more urine, so production rises. In oesophageal atresia swallowed fluid cannot reach the small bowel to be absorbed, so removal falls. Either way fluid accumulates.",
      rule: "Polyhydramnios: too much in or too little out.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 41 weeks and 5 days has a fundal height small for dates and fewer fetal movements. Ultrasound shows a deepest pocket of 1.5 cm with intact membranes.",
      prompt: "What does the scan show and what is the likely cause?",
      keyPoints: ["DVP under 2 cm", "Oligohydramnios", "Post-term placental insufficiency", "Needs fetal assessment and a plan for birth"],
      model: "Oligohydramnios, most likely from declining placental function in a prolonged pregnancy. With reduced movements she needs cardiotocography and senior review, and birth is usually planned.",
      answerLabel: "Oligohydramnios",
      rule: "Small for dates, quiet baby, shallow pool: placenta first.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman at 30 weeks has polyhydramnios confirmed on ultrasound. The fetus is on the 95th centile for abdominal circumference with normal anatomy.",
      lead: "Which maternal test is most likely to reveal the cause?",
      options: [
        { text: "Oral glucose tolerance test", why: "Correct. A large baby with excess fluid points to maternal diabetes." },
        { text: "Urine protein to creatinine ratio", why: "Tests for pre-eclampsia, which is linked to low fluid, not high.", errorType: "discrimination" },
        { text: "Thyroid function tests", why: "Not a recognised routine cause of polyhydramnios.", errorType: "knowledge" },
        { text: "Kleihauer test", why: "Measures fetomaternal haemorrhage; not the first test here.", errorType: "application" },
        { text: "Vaginal swab for group B streptococcus", why: "Unrelated to fluid volume.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Fetal hyperglycaemia causes both macrosomia and polyuria. Diabetes is the commonest treatable maternal cause.",
      rule: "Big baby plus big pool: test for diabetes.",
    },
    q4: {
      kind: "management",
      stem: "A woman at 38 weeks with polyhydramnios and an unstable lie has spontaneous rupture of membranes on the antenatal ward. The fetal heart rate falls to 70 per minute.",
      lead: "Which complication must be excluded immediately?",
      options: [
        { text: "Umbilical cord prolapse", why: "Correct. A high, mobile presenting part lets the cord wash down past it when the membranes rupture." },
        { text: "Chorioamnionitis", why: "Takes hours to days to develop and does not cause sudden bradycardia.", errorType: "sequencing" },
        { text: "Shoulder dystocia", why: "Occurs after delivery of the head.", errorType: "sequencing" },
        { text: "Pulmonary hypoplasia", why: "A complication of too little fluid, not too much.", errorType: "mechanism" },
        { text: "Maternal hypoglycaemia", why: "Would not cause sudden fetal bradycardia at membrane rupture.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Sudden bradycardia at membrane rupture with an unengaged presenting part is cord prolapse until a vaginal examination shows otherwise; abruption is the other cause to consider.",
      rule: "Waters break, heart rate drops: feel for cord.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "Consider the causes of abnormal amniotic fluid volume.",
      lead: "Which of the following causes oligohydramnios?",
      options: [
        { text: "Posterior urethral valves", why: "Correct. Bladder outflow obstruction stops urine reaching the amniotic sac." },
        { text: "Duodenal atresia", why: "Prevents removal of swallowed fluid, causing polyhydramnios.", errorType: "mechanism" },
        { text: "Anencephaly", why: "Impaired swallowing causes polyhydramnios.", errorType: "mechanism" },
        { text: "Maternal diabetes", why: "Fetal polyuria causes polyhydramnios.", errorType: "discrimination" },
        { text: "Fetal anaemia with hydrops", why: "Associated with polyhydramnios.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Sort every cause by whether it changes urine production, swallowing or containment.",
      rule: "No urine out, no fluid.",
    },
  },
  levels: {
    "Maternal, fetal or placental disorder disturbs fetal fluid balance": { beginner: "Something upsets the balance of fluid around the baby" },
    "More fetal urine or less fetal swallowing": { beginner: "The baby makes more urine or cannot swallow" },
    "Less fetal urine or fluid leaking away": { beginner: "The baby makes little urine or the waters leak" },
    "Ultrasound: deepest pocket 8 cm or more, or under 2 cm": { beginner: "A scan shows too much or too little fluid" },
    "Uterus large for dates, tense; fetal parts hard to feel": { beginner: "A big, tight womb" },
    "Maternal breathlessness and abdominal discomfort": { beginner: "Short of breath and uncomfortable" },
    "Uterus small for dates; fetal parts easily felt": { beginner: "A small womb with the baby easy to feel" },
    "Preterm labour, malpresentation, cord prolapse, abruption, postpartum haemorrhage": { beginner: "Early labour, baby lying awkwardly, cord slipping down, bleeding" },
    "Pulmonary hypoplasia, limb deformities, cord compression": { beginner: "Small lungs, bent limbs, squeezed cord" },
  },
  enquiry: {
    opening: "In most women with mildly raised amniotic fluid every test comes back normal, and the baby is well.",
    questions: [
      {
        question: "If the fetus is swallowing and passing urine normally, why does unexplained polyhydramnios happen at all?",
        status: "unknown",
        answer: {
          beginner: "Nobody is sure. There seems to be another route by which fluid soaks back through the membranes into the baby's blood, and it may be set a little differently in some pregnancies.",
          student: "Swallowing and urine output are only part of the balance. Fluid is also absorbed across the amnion into fetal vessels on the placental surface (intramembranous absorption). A small shift in this pathway could change volume without any structural cause, but it cannot be measured in clinical practice.",
          advanced: "Animal work suggests intramembranous absorption is actively regulated, with water channels in the membranes proposed as part of the mechanism; human evidence is indirect. Whether mild idiopathic polyhydramnios is a normal variant or a marker of slightly higher perinatal risk, and whether it should change the timing of birth, remains debated.",
        },
        discriminate: "A way to measure membrane absorption in human pregnancy, compared between idiopathic polyhydramnios and normal pregnancies with similar fetal urine output, would test the idea.",
        limits: "Most mechanistic data come from sheep; 'idiopathic' depends on how thoroughly a cause was sought, and some causes are only found after birth.",
        claims: ["OB-AF-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-AF-010", text: "Sources and removal of amniotic fluid across gestation (fetal urine, lung liquid, swallowing, intramembranous absorption) and the approximate volume curve; causes of polyhydramnios and oligohydramnios grouped by production, removal and containment; clinical signs; consequences of uterine overdistension; pulmonary hypoplasia, the Potter sequence and cord compression with too little fluid; uncertainty about idiopathic polyhydramnios. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-AF-020", text: "Ultrasound definitions (polyhydramnios DVP 8 cm or more or AFI above about 25 cm; oligohydramnios DVP under 2 cm or AFI under 5 cm); fundal height as the screen; work-up of polyhydramnios (glucose tolerance test, antibody screen, infection serology where indicated, detailed anatomy scan); speculum assessment for ruptured membranes; growth and Doppler surveillance; management of preterm prelabour rupture of membranes in outline (antibiotic, corticosteroids, timed birth); precautions in labour with polyhydramnios; nasogastric tube check in the newborn; amnioreduction and laser for TTTS in specialist centres. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
