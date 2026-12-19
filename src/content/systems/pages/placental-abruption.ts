import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Placental abruption. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass. Investigation and management points are not yet
 * checked against NICE, RCOG or other UK guidance.
 */
export const placentalAbruption: TopicPage = {
  slug: "placental-abruption",
  vignette: {
    text:
      "A 29-year-old woman, 35 weeks pregnant, comes in with sudden, constant abdominal pain that began an hour ago, and a small amount of dark vaginal bleeding. She smokes and her blood pressure has been raised at her last two antenatal visits. She is pale, pulse 124 per minute, blood pressure 96/60 mmHg. Her uterus is hard, very tender and does not relax. The fetal heart tracing shows late decelerations.",
    question: "Why is she so unwell when so little blood can be seen?",
    reveal:
      "Placental abruption. The placenta has begun to separate from the wall of the uterus before the birth. Blood collects behind it, where it cannot be seen, irritates the muscle so that the uterus becomes hard and painful, and strips away the area through which the baby receives oxygen. The visible loss is only a fraction of the real loss. She needs resuscitation, blood and clotting tests, and urgent delivery.",
  },
  summary: {
    beginner:
      "The placenta should stay attached to the womb until after the baby is born. In an abruption part or all of it peels away early. Blood collects behind it, the womb becomes hard and very painful, and the baby loses some of its oxygen supply. Bleeding from the vagina may be slight or absent even when a lot of blood has been lost. It is an emergency for mother and baby.",
    student:
      "Placental abruption: premature separation of a normally sited placenta from the uterine wall, with bleeding into the decidua basalis. It is a cause of antepartum haemorrhage (APH: genital tract bleeding from 24 weeks). Bleeding may be revealed, concealed or mixed. Classic features: sudden constant abdominal pain, a tense, tender 'woody' uterus, dark bleeding, shock out of proportion to visible loss, and fetal distress or death. Risks: previous abruption, hypertension and pre-eclampsia, smoking, cocaine, abdominal trauma, sudden uterine decompression, multiple pregnancy, multiparity, older age. The diagnosis is clinical; ultrasound often misses it. Complications: disseminated intravascular coagulation (DIC), postpartum haemorrhage, acute kidney injury, fetal death. Resuscitate and deliver: caesarean if the fetus is alive and compromised; vaginal birth is usually aimed for if the fetus has died.",
    advanced:
      "The initiating lesion is usually rupture of abnormal decidual spiral arterioles (shared pathology with pre-eclampsia and growth restriction), less often shearing from trauma or decompression. Decidual tissue factor and thrombin drive both uterine hypertonus and consumptive coagulopathy, which is why coagulopathy tracks the size of the abruption and is commonest when the fetus has died. Blood may dissect into the myometrium (Couvelaire uterus), impairing contraction after delivery. Chronic small abruptions exist and present with recurrent light bleeding, oligohydramnios and growth restriction, which the acute model does not capture.",
  },
  normal: {
    beginner: "The placenta is attached to the lining of the womb and passes oxygen and food from the mother's blood to the baby. It normally only comes away after the baby is born, when the womb clamps down to stop the bleeding.",
    student:
      "Maternal spiral arteries, remodelled by trophoblast into wide low-resistance vessels, deliver blood to the intervillous space across the decidua basalis. Fetal oxygenation depends on the attached surface area. In the third stage the placenta separates through the decidua and myometrial contraction occludes the bed.",
    advanced: "Incomplete spiral artery remodelling leaves muscular, fragile vessels prone to rupture and thrombosis, the common soil of abruption, pre-eclampsia and fetal growth restriction.",
  },
  keyPoints: [
    "Painful bleeding with a hard, tender uterus is abruption until proven otherwise.",
    "Visible blood loss underestimates true loss; shock out of proportion means concealed haemorrhage.",
    "The diagnosis is clinical. A normal ultrasound does not exclude abruption.",
    "Check clotting early and repeat: abruption is a leading obstetric cause of DIC.",
    "Live compromised fetus: emergency caesarean. Expect postpartum haemorrhage.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Hypertension, smoking, cocaine, trauma, sudden decompression, previous abruption",
      why: {
        beginner: "High blood pressure, smoking and cocaine damage the small arteries under the placenta. A blow to the abdomen or a sudden gush of waters can shear the placenta off.",
        student: "Pre-eclampsia and chronic hypertension, smoking, cocaine, previous abruption (the strongest predictor), abdominal trauma, sudden decompression after membrane rupture in polyhydramnios or after delivery of a first twin, multiparity and older age.",
      },
      claims: ["OB-ABR-010"],
    },
    {
      id: "rupture",
      kind: "process",
      label: "Decidual vessels rupture; bleeding into the decidua basalis",
      from: [{ id: "risk", verb: "cause", type: "causes" }],
      why: {
        beginner: "A small artery in the lining under the placenta bursts and blood starts to collect there.",
        student: "Rupture of maternal decidual spiral arterioles forms a haematoma in the decidua basalis, at arterial pressure.",
      },
      claims: ["OB-ABR-010"],
    },
    {
      id: "separate",
      kind: "process",
      label: "Retroplacental haematoma strips the placenta from the uterine wall",
      from: [{ id: "rupture", verb: "expands and so", type: "causes" }],
      predict: "The clot is behind the placenta and the uterus is a closed space. Where can the blood go, and what will be seen at the vulva?",
      why: {
        beginner: "The growing clot pushes the placenta off the wall, which opens more vessels, so the process feeds itself. Blood may stay hidden behind the placenta or track down and out.",
        student: "The haematoma dissects along the decidual plane and extends the separation. Blood either tracks between membranes and uterus to the cervix (revealed) or stays behind the placenta or enters the myometrium (concealed).",
      },
      claims: ["OB-ABR-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sudden constant abdominal pain; dark bleeding or none",
      from: [{ id: "separate", verb: "irritates the myometrium, causing", type: "causes" }],
      why: {
        beginner: "Blood in the wall of the womb makes the muscle clamp tight and hurt all the time, unlike labour pains that come and go.",
        student: "Blood and thrombin in the myometrium provoke sustained contraction. Pain is constant, may be felt as backache with a posterior placenta, and is accompanied by dark blood or no visible bleeding.",
      },
      claims: ["OB-ABR-010"],
    },
    {
      id: "woody",
      kind: "sign",
      label: "Tense, tender 'woody' uterus; shock out of proportion to visible loss",
      from: [{ id: "separate", verb: "with concealed loss produces", type: "causes" }],
      why: {
        beginner: "The womb feels hard like wood and is sore to touch. The mother can be faint and pale although little blood has come out.",
        student: "Hypertonic uterus that does not relax between contractions; fetal parts hard to feel. Tachycardia and hypotension exceed what the visible loss would explain. Earlier hypertension can mask the fall in blood pressure.",
      },
      claims: ["OB-ABR-010"],
    },
    {
      id: "fetal",
      kind: "sign",
      label: "Abnormal fetal heart rate or absent fetal heart",
      from: [{ id: "separate", verb: "removes exchange surface, causing", type: "causes" }],
      why: {
        beginner: "The part of the placenta that has come away can no longer pass oxygen to the baby.",
        student: "Loss of exchange area plus uterine hypertonus (which cuts intervillous flow) causes fetal hypoxia: late decelerations, bradycardia, reduced movements, or intrauterine death in a large abruption.",
      },
      claims: ["OB-ABR-010"],
    },
    {
      id: "dic",
      kind: "lab",
      label: "Low fibrinogen and platelets, prolonged clotting times",
      from: [{ id: "separate", verb: "releases tissue factor, shown by", type: "reveals" }],
      why: {
        beginner: "The clot behind the placenta uses up the blood's clotting materials, so the blood elsewhere stops clotting properly.",
        student: "Decidual thromboplastin enters the maternal circulation and triggers consumptive coagulopathy. Fibrinogen is normally raised in pregnancy, so a value in the non-pregnant normal range is already a warning.",
      },
      claims: ["OB-ABR-010", "OB-ABR-020"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "DIC, postpartum haemorrhage, acute kidney injury, fetal death",
      from: [
        { id: "dic", verb: "worsens bleeding, leading to", type: "risk" },
        { id: "woody", verb: "if shock is prolonged leads to", type: "risk" },
      ],
      why: {
        beginner: "Blood that will not clot, a womb that squeezes poorly after the birth and low blood pressure can together threaten the mother's life and kidneys.",
        student: "Coagulopathy and a blood-infiltrated (Couvelaire) uterus that contracts poorly cause postpartum haemorrhage. Hypovolaemia causes acute kidney injury. Fetal death and preterm birth are the main fetal outcomes.",
      },
      claims: ["OB-ABR-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Previous abruption", "Pre-eclampsia and hypertension", "Smoking", "Cocaine", "Abdominal trauma", "Sudden uterine decompression", "Multiple pregnancy", "Multiparity and older age"] },
    { label: "Types", items: ["Revealed", "Concealed", "Mixed"] },
    { label: "Features", items: ["Sudden constant pain", "Woody tender uterus", "Dark bleeding or none", "Shock out of proportion", "Fetal distress or death"] },
    { label: "Abruption versus praevia", items: ["Pain versus painless", "Hard uterus versus soft", "Concealed loss versus visible loss", "Fetal distress early versus late", "Normal lie versus high head"] },
    { label: "Complications", items: ["DIC", "Postpartum haemorrhage", "Acute kidney injury", "Fetal death", "Preterm birth", "Recurrence"] },
    { label: "Management", items: ["Resuscitate", "Crossmatch and clotting", "CTG", "Deliver", "Anti-D if RhD negative", "Active third stage"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden, constant abdominal or back pain", node: "pain", presents: ["abdominal-pain"], claims: ["OB-ABR-010"] },
      { text: "Vaginal bleeding, often dark; absent in concealed abruption", node: "pain", presents: ["bleeding-antepartum"] },
      { text: "Reduced or absent fetal movements", node: "fetal", presents: ["reduced-change-in-foetal-movements"] },
      { text: "Faintness, breathlessness", node: "woody" },
    ],
    signs: [
      { text: "Tense, tender, woody uterus that does not relax", node: "woody" },
      { text: "Shock out of proportion to visible loss", node: "woody", presents: ["shock-presentation", "massive-haemorrhage"] },
      { text: "Fetal heart rate abnormality or no fetal heart", node: "fetal", presents: ["intrauterine-death"] },
      { text: "Raised blood pressure or proteinuria may point to pre-eclampsia as the cause", node: "risk", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Falling fibrinogen and platelets, prolonged prothrombin and activated partial thromboplastin times", node: "dic", claims: ["OB-ABR-020"] },
      { text: "Haemoglobin may be normal at first despite major loss", node: "woody" },
      { text: "Rising creatinine and low urine output after prolonged shock", node: "comp", presents: ["oliguria-anuria"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment: observations, abdominal palpation, urine output",
        shows: {
          beginner: "How unwell the mother is and whether the womb is hard and tender. The diagnosis is made at the bedside.",
          student: "Abruption is a clinical diagnosis. Do not wait for imaging in an unstable woman. A urinary catheter gives hourly urine output.",
        },
        node: "woody",
        claims: ["OB-ABR-020"],
      },
      { test: "Cardiotocography (CTG)", shows: "Fetal compromise and frequent, low-amplitude contractions of an irritable uterus.", node: "fetal", claims: ["OB-ABR-020"] },
      { test: "Full blood count, coagulation screen with fibrinogen, crossmatch, urea and electrolytes, liver function", shows: "Baseline haemoglobin and platelets, evidence of DIC, blood for transfusion, kidney function and features of pre-eclampsia. Repeat as the picture changes.", node: "dic", claims: ["OB-ABR-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound, in a stable woman", shows: "Excludes placenta praevia and confirms fetal viability. It has poor sensitivity for retroplacental clot, so a normal scan does not exclude abruption.", node: "separate", claims: ["OB-ABR-020"] },
      { test: "Kleihauer test in RhD-negative women", shows: "The size of fetomaternal haemorrhage, to set the dose of anti-D. It is not a test for abruption.", node: "separate", claims: ["OB-ABR-020"] },
    ],
    definitive: [
      { test: "Inspection of the placenta after delivery", shows: "An adherent retroplacental clot with a depressed area on the maternal surface confirms the diagnosis.", node: "separate", claims: ["OB-ABR-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call senior obstetric, anaesthetic, midwifery and haematology help; ABCDE, left lateral tilt, oxygen if hypoxic, two wide-bore cannulae, warmed fluids and blood; activate the major obstetric haemorrhage protocol if bleeding is major", claims: ["OB-ABR-020"] },
      { action: "Continuous fetal monitoring; urinary catheter and fluid balance; no digital vaginal examination until placenta praevia is excluded", claims: ["OB-ABR-020"] },
    ],
    firstLine: [
      { action: "Live fetus with fetal or maternal compromise: emergency caesarean section, with resuscitation and blood products running alongside", claims: ["OB-ABR-020"] },
      { action: "Correct coagulopathy with blood products guided by haematology and repeated tests", claims: ["OB-ABR-020"] },
    ],
    definitive: [
      { action: "Fetal death: aim for vaginal birth (induce or augment labour) with correction of coagulopathy, unless the mother's condition demands caesarean", claims: ["OB-ABR-020"] },
      { action: "Small abruption, preterm, mother and fetus stable: admit, observe closely, antenatal corticosteroids, then plan timing of birth with serial growth scans", claims: ["OB-ABR-001", "OB-ABR-020"] },
      { action: "Anti-D immunoglobulin for RhD-negative women; active management of the third stage and readiness for postpartum haemorrhage", claims: ["OB-ABR-001", "OB-ABR-020"] },
    ],
    escalation: [
      { action: "Continuing haemorrhage, DIC or kidney injury: high-dependency or intensive care, massive transfusion, and surgical control of bleeding after delivery if the uterus does not contract", claims: ["OB-ABR-020"] },
      { action: "After recovery: debrief, treat modifiable risks (smoking, cocaine, blood pressure) and plan consultant-led care in the next pregnancy because abruption recurs", claims: ["OB-ABR-020"] },
    ],
  },
  reasoning: [
    { answer: "The placenta stays attached across the decidua basalis until after birth; fetal oxygen supply depends on its attached area." },
    { answer: "Maternal decidual vessels rupture and a haematoma forms behind the placenta, stripping it from the uterine wall." },
    { answer: "Blood is lost, often out of sight; the uterus becomes hypertonic; exchange area falls; tissue factor triggers consumptive coagulopathy." },
    { answer: "Sudden constant pain, a woody tender uterus, dark bleeding or none, shock out of proportion to visible loss, and fetal distress or death." },
    { answer: "Placenta praevia (painless, soft uterus), vasa praevia, uterine rupture (previous scar, labour), preterm labour, and non-obstetric causes such as appendicitis or pyelonephritis." },
    { answer: "Maternal shock, an abnormal CTG, clotting failure and falling urine output. Normal blood pressure in a woman with pre-eclampsia may already represent shock." },
    { answer: "Resuscitate, test and replace clotting factors, and empty the uterus: delivery stops the process. The route depends on whether the fetus is alive and how the mother is." },
    { answer: "A live compromised fetus means caesarean now; a dead fetus favours vaginal birth; a small abruption at an early gestation with both stable can be watched with corticosteroids." },
  ],
  twist: {
    change: "The same woman has bright red bleeding, no pain at all, a soft uterus and a normal fetal heart tracing.",
    consequence: "This is the pattern of placenta praevia. Visible loss now reflects true loss, and the priority is to locate the placenta by ultrasound before any internal digital examination.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a woman with placental abruption can be shocked with little or no vaginal bleeding, and why her blood may fail to clot.",
      prompt: "Follow the blood from the ruptured vessel.",
      keyPoints: ["Decidual arteriole ruptures", "Retroplacental haematoma is concealed behind the placenta or in the myometrium", "True loss exceeds visible loss", "Tissue factor release causes consumptive coagulopathy"],
      model: "A decidual spiral arteriole ruptures and blood collects behind the placenta. If it does not track down to the cervix it remains concealed behind the placenta or within the uterine muscle, so large volumes are lost from the circulation with little to see. The damaged decidua releases tissue factor into the maternal blood, activating clotting widely and consuming fibrinogen, platelets and clotting factors, so the remaining blood clots poorly.",
      rule: "In abruption, believe the pulse, not the pad.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 36 weeks with pre-eclampsia develops sudden constant abdominal pain. Her uterus is hard and tender, there is a little dark blood, and the fetal heart rate is 90 per minute.",
      prompt: "What is the diagnosis and the main step in treatment?",
      keyPoints: ["Constant pain", "Woody tender uterus", "Fetal bradycardia", "Resuscitate and deliver urgently"],
      model: "Placental abruption with fetal compromise. Resuscitate the mother, send clotting and crossmatch, and deliver by emergency caesarean section.",
      answerLabel: "Placental abruption",
      rule: "Pain plus woody uterus plus fetal distress: abruption, deliver.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman at 34 weeks has constant abdominal pain, a tense tender uterus and pulse 118 per minute. An ultrasound shows a fundal placenta with no retroplacental clot seen. The fetal heart is present.",
      lead: "What is the correct interpretation of the scan?",
      options: [
        { text: "Abruption is still likely; ultrasound often misses it", why: "Correct. The diagnosis is clinical and a normal scan does not exclude it." },
        { text: "Abruption is excluded", why: "Ultrasound has poor sensitivity for retroplacental haematoma.", errorType: "reading" },
        { text: "Placenta praevia is now the likely diagnosis", why: "A fundal placenta excludes praevia.", errorType: "discrimination" },
        { text: "MRI is needed before any decision", why: "Delays treatment of a clinical emergency.", errorType: "sequencing" },
        { text: "The pain must be musculoskeletal", why: "Ignores the tense uterus and tachycardia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The scan's value here is to exclude praevia and confirm the fetal heart. Management follows the clinical picture.",
      rule: "A normal scan does not rule out abruption.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman at 37 weeks has a large abruption. The fetus has died. She has been resuscitated and is stable; her fibrinogen is low and is being corrected.",
      lead: "What is the usual plan for delivery?",
      options: [
        { text: "Aim for vaginal birth with induction or augmentation, correcting coagulopathy", why: "Correct. With no fetal indication, vaginal birth avoids surgery in a woman with coagulopathy." },
        { text: "Immediate caesarean section in all cases", why: "Surgery with DIC adds risk and has no fetal benefit; it is reserved for maternal indications.", errorType: "application" },
        { text: "Expectant management until labour starts in a few weeks", why: "The abruption continues to consume clotting factors until the uterus is emptied.", errorType: "mechanism" },
        { text: "Tocolysis to relax the uterus", why: "Tocolysis is not used in abruption; delivery is the treatment.", errorType: "knowledge" },
        { text: "Discharge once observations are stable", why: "She needs delivery and monitoring for DIC and postpartum haemorrhage.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Delivery is needed because it ends the process, but the route is chosen for the mother's safety once the fetus has died.",
      rule: "Fetus dead and mother stable: vaginal birth.",
    },
    q5: {
      kind: "discrimination",
      stem: "Two women at 33 weeks present with antepartum haemorrhage.",
      lead: "Which finding most strongly favours abruption over placenta praevia?",
      options: [
        { text: "A tense, tender uterus", why: "Correct. Blood in the myometrium causes hypertonus; in praevia the uterus is soft." },
        { text: "Bright red bleeding", why: "More typical of praevia; abruption blood is often dark.", errorType: "discrimination" },
        { text: "A transverse lie", why: "A placenta in the lower segment causes abnormal lie; this favours praevia.", errorType: "mechanism" },
        { text: "Previous caesarean section", why: "Chiefly a risk factor for praevia and accreta.", errorType: "knowledge" },
        { text: "A normal CTG after a moderate bleed", why: "Fetal compromise is early in abruption; a normal trace fits praevia better.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Pain and a woody uterus mark abruption; painless bleeding with a soft uterus and abnormal lie marks praevia.",
      rule: "Hard and painful: abruption. Soft and painless: praevia.",
    },
  },
  levels: {
    "Hypertension, smoking, cocaine, trauma, sudden decompression, previous abruption": { beginner: "High blood pressure, smoking, cocaine, injury, a previous abruption" },
    "Decidual vessels rupture; bleeding into the decidua basalis": { beginner: "A small artery bursts under the placenta" },
    "Retroplacental haematoma strips the placenta from the uterine wall": { beginner: "A clot pushes the placenta off the womb wall" },
    "Sudden constant abdominal pain; dark bleeding or none": { beginner: "Sudden pain that does not ease; dark bleeding or none" },
    "Tense, tender 'woody' uterus; shock out of proportion to visible loss": { beginner: "Hard sore womb; very unwell with little blood seen" },
    "Abnormal fetal heart rate or absent fetal heart": { beginner: "The baby is short of oxygen" },
    "Low fibrinogen and platelets, prolonged clotting times": { beginner: "Blood tests show clotting materials used up" },
    "DIC, postpartum haemorrhage, acute kidney injury, fetal death": { beginner: "Blood will not clot, heavy bleeding after birth, kidney damage, loss of the baby" },
  },
  enquiry: {
    opening: "Abruption looks like a sudden accident, yet it clusters with pre-eclampsia and small babies, conditions that take months to develop.",
    questions: [
      {
        question: "Is placental abruption an acute event or the end of a long-standing disease of the placental bed?",
        status: "emerging",
        answer: {
          beginner: "Sometimes it is a true accident, such as after a car crash. More often the small arteries under the placenta seem to have been unhealthy for months, and the bleed is the last step.",
          student: "Trauma and sudden decompression cause mechanical shearing. Most abruptions, though, share risk factors and placental findings with pre-eclampsia and growth restriction, suggesting a common origin in abnormal spiral artery development, with the acute bleed as a late event.",
          advanced: "The idea of an 'ischaemic placental disease' group links abruption, pre-eclampsia and growth restriction through defective deep placentation, decidual vasculopathy and inflammation. It explains recurrence and clustering but not why one woman bleeds and another develops hypertension, and it has not yet produced a reliable predictive test or preventive treatment for abruption itself.",
        },
        discriminate: "Placental histology showing long-standing infarcts and vessel disease in abruptions without trauma, compared with fresh separation alone after trauma, would separate the two routes.",
        limits: "Histology is retrospective, findings overlap with normal placentas, and early-pregnancy markers predict abruption poorly.",
        claims: ["OB-ABR-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-ABR-010", text: "Normal placental attachment and spiral artery remodelling; risk factors for abruption; decidual vessel rupture and retroplacental haematoma; revealed and concealed haemorrhage; uterine hypertonus and pain; fetal hypoxia from lost exchange area; tissue factor release and consumptive coagulopathy; Couvelaire uterus; maternal and fetal complications; appearance of the delivered placenta; the proposed link with pre-eclampsia and growth restriction. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-ABR-001", text: "NICE NG201: offer a full blood count, blood group and rhesus D status at booking, a scan at 18+0 to 20+6 weeks that includes placental location, and at 28 weeks a repeat blood count, group and antibodies with routine anti-D prophylaxis for rhesus D-negative women not known to be sensitised (TA156). For unexplained vaginal bleeding after 13 weeks: offer anti-D to rhesus D-negative women at risk of isoimmunisation, refer to secondary care, assess whether to admit (considering the risk of abruption and preterm birth, the amount of bleeding and access to emergency care), offer ultrasound placental localisation if the site is unknown, consider corticosteroids if preterm birth within 48 hours is likely, and discuss the raised risk of preterm birth.", source: "nice-ng201", locator: "Recommendations 1.2.12 to 1.2.18 and 1.4.1 to 1.4.21", review: "unreviewed" },
    { id: "OB-ABR-020", text: "Clinical diagnosis with poor sensitivity of ultrasound; initial bloods including coagulation screen with fibrinogen and crossmatch; CTG; Kleihauer and anti-D in RhD-negative women; resuscitation and major haemorrhage protocol; emergency caesarean for a live compromised fetus; vaginal birth usually aimed for after fetal death; expectant management with corticosteroids for a small preterm abruption with both stable; correction of coagulopathy; anticipation of postpartum haemorrhage; planning for future pregnancies. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
