import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Intrauterine death: diagnosing fetal death in later pregnancy, assessing the mother for dangerous associated
 * conditions, the main groups of cause, planning birth, investigation of cause and bereavement care. Written without
 * graphic detail. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const intrauterineDeath: TopicPage = {
  slug: "intrauterine-death",
  vignette: {
    text:
      "A 31-year-old woman in her first pregnancy, at 36 weeks, attends the maternity triage unit because she has not felt her baby move since yesterday evening. Her pregnancy had been straightforward, although a recent scan suggested the baby was small. She is well, with no pain or bleeding. Heart rate 84 per minute, blood pressure 128/80 mmHg. The midwife cannot find the fetal heart with a handheld Doppler device.",
    question: "What must happen next, and what does she need in the hours that follow?",
    reveal:
      "A failure to find the fetal heart with a handheld device does not by itself confirm fetal death. An experienced practitioner should perform a real-time ultrasound scan, ideally with a second practitioner confirming the finding, in a private room with her partner or a supporter present if she wishes. If fetal death is confirmed, the news is given clearly and compassionately. She is then assessed for her own safety (infection, pre-eclampsia, abruption, clotting problems), offered time and choices about when and how to give birth, and supported by a bereavement-trained midwife. Small size on the earlier scan raises placental insufficiency as a possible cause, which investigations will explore.",
  },
  summary: {
    beginner:
      "Sometimes a baby dies in the womb before birth. This is a devastating event for parents. When a mother notices fewer or no movements, staff use an ultrasound scan to check the baby's heartbeat. If the baby has died, the care team checks that the mother is safe, helps the family decide when and how the baby will be born, offers tests that may explain why it happened, and provides support for grief, now and in any future pregnancy.",
    student:
      "Intrauterine fetal death (IUFD) is diagnosed by real-time ultrasound showing absent fetal heart activity; a handheld Doppler or CTG is not enough. A baby born with no signs of life from 24 weeks is a stillbirth in UK law. Causes include placental dysfunction with fetal growth restriction, placental abruption, pre-eclampsia, infection (including chorioamnionitis), maternal disease (diabetes, intrahepatic cholestasis of pregnancy, thyroid disease, antiphospholipid syndrome), fetomaternal haemorrhage, cord events and congenital anomalies; often no cause is found. Assess the mother for sepsis, pre-eclampsia, abruption and disseminated intravascular coagulation (DIC). If she is well, discuss options: induction of labour (usually with mifepristone followed by misoprostol) or, if she prefers and membranes are intact, a short period of expectant management. Offer investigations for cause, including a Kleihauer test, placental histology and post-mortem examination, and give anti-D to RhD-negative women. Bereavement care, lactation suppression, thromboprophylaxis assessment and a follow-up appointment complete care.",
    advanced:
      "Reduced fetal movements often precede stillbirth, but most episodes of reduced movements end in a healthy birth, so the value lies in prompt assessment rather than in movements as a screening test. Many stillbirths once called unexplained are associated with placental pathology or growth restriction that was not detected antenatally, which is why customised growth assessment and placental examination have become central to prevention and review. The Kleihauer test should be taken before birth, because fetomaternal haemorrhage can be a cause and the test also sets the dose of anti-D.",
  },
  normal: {
    beginner: "The baby depends on the placenta for oxygen and food, and its movements are a sign it is well.",
    student:
      "Fetal oxygenation depends on maternal circulation, a healthy placenta with adequate spiral artery remodelling, and an unobstructed umbilical cord. A well fetus moves regularly; a hypoxic fetus conserves oxygen by reducing movement and redistributing blood to the brain, heart and adrenals.",
    advanced: "Redistribution can maintain a fetus for weeks with chronic placental insufficiency, so a growth-restricted fetus can appear stable until reserve is exhausted and decline becomes rapid.",
  },
  keyPoints: [
    "Confirm fetal death by real-time ultrasound by an experienced practitioner, not by Doppler or CTG.",
    "Assess the mother for sepsis, pre-eclampsia, abruption and DIC before planning birth.",
    "If she is well, offer choices and time; induction of labour is usual and caesarean is not routine.",
    "Take a Kleihauer test before birth and give anti-D to RhD-negative women.",
    "Bereavement care, investigation of cause and a follow-up plan are part of the treatment.",
  ],
  mechanism: [
    {
      id: "supply",
      kind: "trigger",
      label: "Fetal life depends on oxygen from a healthy placenta and cord",
      why: {
        beginner: "The baby gets oxygen through the placenta and cord; if that supply fails for long enough, the baby can die.",
        student: "Oxygen passes from maternal blood across the placenta and through the umbilical vein. Failure of maternal supply, placental exchange, cord flow or fetal function can cause fetal death.",
      },
      claims: ["OBP-IUD-010"],
    },
    {
      id: "placental",
      kind: "process",
      label: "Chronic placental dysfunction restricts growth and reserve",
      from: [{ id: "supply", verb: "fails slowly when", type: "causes" }],
      predict: "Why may a growth-restricted baby move less in the days before it dies?",
      why: {
        beginner: "The placenta has not worked well for weeks, so the baby grows slowly and has little in reserve.",
        student: "Poor spiral artery remodelling underlies fetal growth restriction and pre-eclampsia. Smoking, hypertension and diabetes add to the risk. The fetus adapts by redistributing flow and reducing movement until reserve runs out.",
      },
      claims: ["OBP-IUD-010"],
    },
    {
      id: "acuteLoss",
      kind: "process",
      label: "Acute loss of supply: abruption, cord events, fetomaternal haemorrhage",
      from: [{ id: "supply", verb: "fails suddenly when", type: "causes" }],
      why: {
        beginner: "The placenta comes away, the cord is blocked, or the baby loses blood into the mother's circulation.",
        student: "Placental abruption, cord compression or prolapse, vasa praevia rupture and massive fetomaternal haemorrhage cause sudden hypoxia or fetal anaemia. Uterine rupture is a rare cause in labour.",
      },
      claims: ["OBP-IUD-010"],
    },
    {
      id: "maternal",
      kind: "process",
      label: "Maternal disease, infection or a fetal condition",
      from: [{ id: "supply", verb: "is also threatened by", type: "causes" }],
      why: {
        beginner: "Some illnesses in the mother, infections and problems in the baby's own development can also lead to the baby dying.",
        student: "Pre-existing diabetes, intrahepatic cholestasis of pregnancy, thyroid disease, antiphospholipid syndrome, ascending or blood-borne infection (for example group B streptococcus, listeria, parvovirus), red cell alloimmunisation, and congenital or genetic anomalies. In many cases no single cause is found.",
      },
      claims: ["OBP-IUD-010"],
    },
    {
      id: "movements",
      kind: "symptom",
      label: "Reduced or absent fetal movements",
      from: [
        { id: "placental", verb: "is often felt as", type: "causes" },
        { id: "acuteLoss", verb: "can present as", type: "causes" },
      ],
      why: {
        beginner: "The mother notices the baby moving less or not at all.",
        student: "Reduced movements are a common presenting complaint; some women present with pain or bleeding from an abruption, with fever, or at a routine appointment when no heartbeat is found.",
      },
      claims: ["OBP-IUD-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "No fetal heart activity on real-time ultrasound",
      from: [{ id: "movements", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "An ultrasound scan by an experienced person shows that the baby's heart has stopped.",
        student: "Diagnosis requires real-time ultrasound visualisation of the fetal heart; ideally a second practitioner confirms. Handheld Doppler and CTG can pick up the maternal pulse and give false reassurance or a false diagnosis.",
      },
      claims: ["OBP-IUD-020"],
    },
    {
      id: "danger",
      kind: "sign",
      label: "Maternal fever, raised blood pressure, pain or bleeding",
      from: [
        { id: "acuteLoss", verb: "shows as", type: "reveals" },
        { id: "maternal", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "Signs that the mother herself is unwell and needs urgent treatment.",
        student: "Pain, a tender uterus and bleeding suggest abruption; fever and tachycardia suggest sepsis; hypertension and proteinuria suggest pre-eclampsia. These change the urgency and the plan for birth.",
      },
      claims: ["OBP-IUD-010"],
    },
    {
      id: "dic",
      kind: "complication",
      label: "Maternal DIC, sepsis and haemorrhage",
      from: [
        { id: "acuteLoss", verb: "can cause", type: "risk" },
        { id: "maternal", verb: "can cause", type: "risk" },
      ],
      why: "Abruption consumes clotting factors rapidly; a fetus retained for several weeks can release procoagulant material and cause a slower DIC; infection can progress to maternal sepsis. Clotting and inflammatory markers are checked before birth and before regional anaesthesia.",
      claims: ["OBP-IUD-010"],
    },
    {
      id: "grief",
      kind: "complication",
      label: "Grief, trauma and anxiety in parents and in the next pregnancy",
      from: [{ id: "scan", verb: "is followed by", type: "risk" }],
      why: "Stillbirth carries lasting psychological effects for both parents, including complicated grief, depression, post-traumatic stress and anxiety in later pregnancies. Sensitive communication, choice and continuity of care reduce harm.",
      claims: ["OBP-IUD-010"],
    },
  ],
  mindMap: [
    { label: "Placental", items: ["Placental dysfunction with growth restriction", "Pre-eclampsia", "Placental abruption"] },
    { label: "Maternal", items: ["Pre-existing diabetes", "Intrahepatic cholestasis of pregnancy", "Thyroid disease", "Antiphospholipid syndrome", "Smoking and substance use"] },
    { label: "Infection", items: ["Chorioamnionitis", "Group B streptococcus", "Listeria", "Parvovirus and other viruses"] },
    { label: "Fetal and cord", items: ["Congenital or genetic anomaly", "Cord accident", "Fetomaternal haemorrhage", "Red cell alloimmunisation", "Twin-twin transfusion"] },
    { label: "Red flags in the mother", items: ["Fever or tachycardia", "Hypertension or headache", "Abdominal pain or bleeding", "Bruising or oozing (DIC)", "Ruptured membranes"] },
    { label: "Key tests", items: ["Real-time ultrasound", "Kleihauer test before birth", "FBC, CRP, clotting, renal and liver function, bile acids", "Infection screen", "Placental histology", "Post-mortem examination with consent"] },
  ],
  presentation: {
    symptoms: [
      { text: "Reduced or absent fetal movements", node: "movements", claims: ["OBP-IUD-010"], presents: ["reduced-change-in-foetal-movements"] },
      { text: "Abdominal pain with or without vaginal bleeding", node: "danger", presents: ["abdominal-pain", "bleeding-antepartum"] },
      { text: "Itching, especially of the palms and soles", node: "maternal", presents: ["pruritus"] },
      { text: "Feeling feverish, offensive vaginal loss", node: "maternal", presents: ["fever"] },
      { text: "Headache or visual disturbance", node: "danger", presents: ["headache", "high-blood-pressure"] },
    ],
    signs: [
      { text: "No fetal heart heard with a handheld device (not diagnostic on its own)", node: "movements" },
      { text: "Tender, hard uterus; tachycardia or hypotension", node: "danger", presents: ["shock-presentation"] },
      { text: "Fever, tachycardia", node: "dic" },
      { text: "Bruising or oozing from venepuncture sites", node: "dic" },
    ],
    labs: [
      { text: "Absent fetal heart activity on real-time ultrasound", node: "scan", claims: ["OBP-IUD-020"] },
      { text: "Raised Kleihauer count (fetomaternal haemorrhage)", node: "acuteLoss", claims: ["OBP-IUD-020"] },
      { text: "Low platelets and fibrinogen, prolonged clotting; raised inflammatory markers; raised bile acids", node: "dic" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Real-time ultrasound by an experienced practitioner, ideally confirmed by a second",
        shows: {
          beginner: "Shows for certain whether the baby's heart is beating.",
          student: "Confirms absent fetal heart activity and may show features of a cause (growth restriction, abruption, hydrops, anomaly). Results are shared promptly and privately.",
        },
        node: "scan",
        claims: ["OBP-IUD-020"],
      },
      { test: "Maternal observations; FBC, CRP, coagulation and fibrinogen, renal and liver function, bile acids; urine for protein", shows: "Sepsis, pre-eclampsia, cholestasis and DIC that need treatment before birth.", node: "dic", claims: ["OBP-IUD-020"] },
      { test: "Kleihauer test before birth in all women", shows: "Fetomaternal haemorrhage as a possible cause and, in RhD-negative women, the anti-D dose needed.", node: "acuteLoss", claims: ["OBP-IUD-020"] },
    ],
    confirmatory: [
      { test: "Investigations for cause, offered with consent: HbA1c, thyroid function, infection screen and serology, blood cultures if febrile, antiphospholipid antibodies, red cell antibodies", shows: "Maternal disease, infection or alloimmunisation that may explain the death and affect future pregnancies.", node: "maternal", claims: ["OBP-IUD-020"] },
    ],
    definitive: [
      { test: "Placental histology; post-mortem examination (full, limited or non-invasive options) and genetic testing, with parents' consent", shows: "The most informative tests for cause; parents may decline, and less invasive options are discussed.", node: "placental", claims: ["OBP-IUD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Break the news clearly and compassionately, in private, with a supporter present if wished; allow time; involve a bereavement-trained midwife", claims: ["OBP-IUD-020"] },
      { action: "Treat maternal emergencies first: resuscitation and urgent delivery for abruption with compromise, sepsis pathway with antibiotics, control of pre-eclampsia, blood products for DIC", claims: ["OBP-IUD-020"] },
    ],
    firstLine: [
      { action: "If the mother is well with intact membranes: discuss options and timing; induction of labour (usually mifepristone then misoprostol) or a short period of expectant management with monitoring of clotting", claims: ["OBP-IUD-020"] },
      { action: "Caesarean birth only for specific maternal reasons; vaginal birth is usually safer and supports recovery and future pregnancies", claims: ["OBP-IUD-020"] },
      { action: "Good analgesia in labour, including regional anaesthesia if clotting and infection markers allow", claims: ["OBP-IUD-020"] },
    ],
    definitive: [
      { action: "Bereavement care: offer time with the baby, memory-making and religious or cultural support; explain consent for post-mortem examination; help with registration and funeral arrangements", claims: ["OBP-IUD-020"] },
      { action: "After birth: anti-D for RhD-negative women; discuss lactation suppression (cabergoline is avoided in hypertension or pre-eclampsia); assess thromboprophylaxis; inform the GP and community midwife", claims: ["OBP-IUD-020"] },
    ],
    escalation: [
      { action: "Follow-up with a senior obstetrician to discuss results and plan future pregnancies; formal perinatal mortality review; offer psychological support and bereavement organisations to both parents", claims: ["OBP-IUD-020"] },
    ],
  },
  reasoning: [
    { answer: "The fetus depends on maternal circulation, the placenta and the cord for oxygen, and normally moves regularly." },
    { answer: "Placental function fails gradually or suddenly, the cord is obstructed, the fetus loses blood, or maternal disease, infection or a fetal condition intervenes." },
    { answer: "Fetal death, with possible maternal sepsis, DIC or haemorrhage, and lasting grief for the family." },
    { answer: "Reduced or absent movements, absent fetal heart on ultrasound, and sometimes pain, bleeding, fever or hypertension." },
    { answer: "Most common: placental dysfunction with growth restriction, often unexplained. Most dangerous for the mother: abruption, sepsis, pre-eclampsia and DIC. Also diabetes, cholestasis, infection, fetomaternal haemorrhage, anomaly and cord events." },
    { answer: "Maternal fever, hypertension, pain or bleeding, ruptured membranes, and clotting abnormalities." },
    { answer: "Confirm with ultrasound, make the mother safe, give choice about timing and mode of birth, investigate the cause, and provide bereavement care." },
    { answer: "Maternal illness changes urgency; clotting and infection change anaesthesia and timing; RhD status, consent for investigations and previous caesarean scars change the details." },
  ],
  twist: {
    change: "The same woman instead arrives with sudden constant abdominal pain, dark vaginal bleeding, a hard tender uterus and a heart rate of 120 per minute, and ultrasound confirms fetal death.",
    consequence: "Placental abruption with maternal haemorrhage is likely, and DIC may develop quickly. Resuscitate, activate the major obstetric haemorrhage protocol, check clotting and fibrinogen, and plan birth urgently under senior care, usually vaginally once she is stabilised; bereavement care continues alongside.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a fetus with chronic placental insufficiency may move less in the days before it dies.",
      prompt: "How does a hypoxic fetus conserve oxygen?",
      keyPoints: ["Placental dysfunction reduces oxygen and nutrient supply", "The fetus redistributes blood to brain, heart and adrenals", "Growth slows", "Activity falls to save oxygen", "When reserve is exhausted, acidosis and death follow"],
      model: "When the placenta cannot supply enough oxygen, the fetus redistributes its blood flow towards the brain, heart and adrenal glands and slows its growth. It also reduces activity, which lowers oxygen use. This adaptation can last for weeks, but once reserve runs out, hypoxia and acidosis progress and the fetus can die. Reduced movements are therefore a warning that needs prompt assessment.",
      rule: "Less oxygen, fewer movements: assess promptly.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 35 weeks has had generalised itching, worst on her palms and soles, for 2 weeks with no rash. She now reports no fetal movements, and ultrasound confirms fetal death. Her bile acids are markedly raised.",
      prompt: "Which maternal condition is the likely contributor?",
      keyPoints: ["Itching of palms and soles", "No rash", "Third trimester", "Raised bile acids", "Intrahepatic cholestasis of pregnancy"],
      model: "Intrahepatic cholestasis of pregnancy. Very high bile acids are associated with an increased risk of stillbirth. Investigations for other causes are still offered, and the condition is important for counselling and planning a future pregnancy.",
      answerLabel: "Intrahepatic cholestasis of pregnancy",
      rule: "Itchy palms and soles in late pregnancy: check bile acids.",
    },
    q3: {
      kind: "discrimination",
      stem: "A woman at 32 weeks with confirmed fetal death has a temperature of 38.6 °C, a heart rate of 118 per minute, uterine tenderness and offensive vaginal loss. Her membranes ruptured 3 days ago.",
      lead: "Which is the most likely associated maternal problem?",
      options: [
        { text: "Chorioamnionitis with sepsis", why: "Correct. Prolonged membrane rupture, fever, tachycardia, uterine tenderness and offensive loss." },
        { text: "Placental abruption", why: "Pain and tenderness can occur, but fever and offensive loss point to infection.", errorType: "discrimination" },
        { text: "Pre-eclampsia", why: "Causes hypertension and proteinuria, not fever and offensive loss.", errorType: "discrimination" },
        { text: "Intrahepatic cholestasis of pregnancy", why: "Causes itching and raised bile acids, not fever.", errorType: "knowledge" },
        { text: "Normal response to fetal death", why: "Fetal death does not itself cause fever and tachycardia; sepsis must be treated.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Maternal sepsis needs the sepsis pathway with IV antibiotics and prompt delivery; it changes the urgency of care.",
      rule: "Fever with ruptured membranes: treat as sepsis.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A woman at 30 weeks reports no fetal movements for a day. The midwife cannot find the fetal heart with a handheld Doppler device.",
      lead: "Which investigation confirms whether the fetus has died?",
      options: [
        { text: "Real-time ultrasound of the fetal heart", why: "Correct. The only reliable way to confirm fetal death." },
        { text: "Repeat handheld Doppler by another midwife", why: "Doppler can pick up the maternal pulse or miss a fetal heart.", errorType: "knowledge" },
        { text: "CTG", why: "Can record the maternal heart rate and mislead.", errorType: "knowledge" },
        { text: "Serum hCG", why: "Does not reflect fetal life in later pregnancy.", errorType: "application" },
        { text: "Kleihauer test", why: "Important after diagnosis, but does not confirm fetal death.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Fetal death is confirmed only by real-time ultrasound, ideally by two practitioners.",
      rule: "Confirm with a scan, not a Doppler.",
    },
    q5: {
      kind: "management",
      stem: "Fetal death is confirmed at 38 weeks in a woman who is well, with normal observations, intact membranes and normal blood tests. She has never had a caesarean birth and asks to have the baby out by caesarean today.",
      lead: "What is the most appropriate response?",
      options: [
        { text: "Explain the options, recommend induction of labour as safer, and give her time to decide", why: "Correct. Vaginal birth after induction is usually safer and aids recovery; choice and time are part of care." },
        { text: "Arrange an emergency caesarean birth now", why: "Not indicated in a well woman; it carries surgical risk and affects future pregnancies.", errorType: "application" },
        { text: "Discharge her to wait for spontaneous labour without follow-up", why: "Expectant management needs monitoring, including clotting, and a plan.", errorType: "application" },
        { text: "Start induction immediately without discussion", why: "She needs time and information to make a choice.", errorType: "sequencing" },
        { text: "Refuse her request without explanation", why: "Her request deserves full discussion and individual consideration.", errorType: "application" },
      ],
      correct: 0,
      explanation: "In a well woman, vaginal birth is usually recommended, but decisions are shared, unhurried and respectful of the parents' wishes.",
      rule: "Mother well: choice, time, and usually induction.",
    },
  },
  levels: {
    "Fetal life depends on oxygen from a healthy placenta and cord": { beginner: "The baby needs oxygen from the placenta" },
    "Chronic placental dysfunction restricts growth and reserve": { beginner: "The placenta works poorly over time" },
    "Acute loss of supply: abruption, cord events, fetomaternal haemorrhage": { beginner: "The supply is cut off suddenly" },
    "Maternal disease, infection or a fetal condition": { beginner: "Illness in the mother or the baby" },
    "Reduced or absent fetal movements": { beginner: "Baby moving less or not at all" },
    "No fetal heart activity on real-time ultrasound": { beginner: "The scan shows no heartbeat" },
    "Maternal fever, raised blood pressure, pain or bleeding": { beginner: "Signs the mother is unwell" },
    "Maternal DIC, sepsis and haemorrhage": { beginner: "Serious risks for the mother" },
    "Grief, trauma and anxiety in parents and in the next pregnancy": { beginner: "Lasting grief for the family" },
  },
  enquiry: {
    opening: "Many stillbirths are recorded as unexplained, yet careful review of the placenta and the baby's growth often finds a probable cause.",
    questions: [
      {
        question: "How many 'unexplained' stillbirths are really undetected placental insufficiency?",
        status: "debated",
        answer: {
          beginner: "When the placenta and the baby's growth are looked at closely, a problem with the placenta is often found that was not picked up before.",
          student: "Systematic placental histology and growth assessment reclassify many unexplained stillbirths as linked to placental dysfunction or growth restriction. The proportion depends on the classification system used.",
          advanced: "Different classification systems assign causes very differently, and placental lesions are also found in some live births, so association is not always causation. Whether better antenatal detection of growth restriction reduces stillbirth overall is still being evaluated.",
        },
        discriminate: "Do placental lesions found after stillbirth occur at the same rate in matched live births at the same gestation?",
        limits: "Post-mortem and placental examination are not always done or consented to, and classification systems differ.",
        claims: ["OBP-IUD-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-IUD-010", text: "Fetal oxygen supply via placenta and cord; fetal adaptation to chronic hypoxia including reduced movements; causes of intrauterine death (placental dysfunction and growth restriction, abruption, cord events, fetomaternal haemorrhage, maternal disease including diabetes and intrahepatic cholestasis, infection, alloimmunisation, anomalies); maternal complications including DIC and sepsis; psychological effects on parents; classification of unexplained stillbirth. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-IUD-020", text: "Stillbirth defined as birth with no signs of life from 24 weeks; diagnosis by real-time ultrasound with second confirmation; compassionate communication and bereavement midwife; maternal assessment for sepsis, pre-eclampsia, abruption and DIC; Kleihauer test before birth and anti-D for RhD-negative women; investigations for cause including placental histology and consented post-mortem; induction with mifepristone and misoprostol or expectant management in well women; caesarean only for specific reasons; analgesia; memory-making, registration and funeral support; lactation suppression with cabergoline avoided in hypertension; thromboprophylaxis assessment; follow-up, perinatal mortality review and psychological support. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
