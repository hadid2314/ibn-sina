import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bleeding antepartum: vaginal bleeding in the second half of pregnancy before birth, separating placenta praevia,
 * placental abruption and vasa praevia from lower genital tract causes, with maternal and fetal danger assessed
 * together. Teaching draft, not clinically reviewed. Investigation and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const bleedingAntepartum: TopicPage = {
  slug: "bleeding-antepartum",
  vignette: {
    text:
      "A 34-year-old woman in her third pregnancy, 33 weeks pregnant, attends the maternity assessment unit with sudden constant abdominal pain and a small amount of dark vaginal bleeding. She smokes and her blood pressure has been raised this week. She is pale and clammy. Heart rate 118 per minute, blood pressure 96/58 mmHg. Her uterus is hard and tender throughout and the fetal heart rate on the monitor is slow.",
    question: "What is the most likely cause of her bleeding, and what must happen first?",
    reveal:
      "Placental abruption: the placenta has separated early and much of the bleeding is concealed behind it, which is why she is shocked although little blood is visible. Pain, a woody, tender uterus, hypertension and smoking all fit. She needs immediate ABCDE resuscitation with a senior obstetric, anaesthetic, midwifery and neonatal team, the major obstetric haemorrhage protocol, bloods including clotting and fibrinogen, and urgent delivery because the baby is compromised. A vaginal examination is not needed to make the diagnosis.",
  },
  summary: {
    beginner:
      "Bleeding from the vagina in the later part of pregnancy, before the baby is born, is called antepartum haemorrhage (APH). It can come from the afterbirth (placenta) lying low over the neck of the womb, from the placenta peeling away from the womb wall early, from the baby's own blood vessels tearing, or from the neck of the womb itself. Some causes put both mother and baby in danger within minutes, so every episode is checked in hospital.",
    student:
      "Antepartum haemorrhage (APH) is bleeding from the genital tract from 24 weeks of pregnancy until the birth. The main causes are placenta praevia (painless, often recurrent bright red bleeding, soft non-tender uterus, high or abnormal fetal presenting part), placental abruption (pain, a tense tender uterus, shock out of proportion to visible loss, fetal compromise) and vasa praevia (bleeding as the membranes rupture with rapid fetal heart rate change, because the blood lost is fetal). Local causes include cervical ectropion, polyps, infection and, rarely, cancer; a show of labour and uterine rupture are also considered. Assess mother and fetus together: ABCDE, full blood count (FBC), coagulation including fibrinogen, group and crossmatch, a Kleihauer test if the woman is RhD negative, and cardiotocography (CTG). Do not perform a digital vaginal examination until ultrasound has excluded placenta praevia.",
    advanced:
      "Visible loss underestimates blood loss in abruption, and young women compensate well, so tachycardia, a rising uterine height and fetal heart rate change may precede hypotension. Abruption consumes clotting factors in the retroplacental clot and releases tissue factor, so fibrinogen can fall quickly and disseminated intravascular coagulation (DIC) can develop before delivery. Placenta praevia after a previous caesarean raises the possibility of placenta accreta spectrum, which changes the place and planning of birth. Abruption shares risk factors with pre-eclampsia and fetal growth restriction, suggesting a common placental vascular origin.",
  },
  normal: {
    beginner: "Late in pregnancy the placenta receives a very large blood flow from the mother. It normally stays firmly attached high in the womb until after the baby is born.",
    student:
      "By term, a large fraction of maternal cardiac output perfuses the uterus through remodelled spiral arteries that have lost their muscular walls, so they cannot constrict. The placenta usually implants in the upper segment. The lower segment thins and stretches in the third trimester, and the placenta separates only after birth, when contraction of the uterine muscle closes the vessels.",
    advanced: "Because spiral arteries are low-resistance and non-contractile, haemostasis at the placental bed depends on myometrial contraction and clotting rather than vasoconstriction, which is why a separation before birth, with the uterus still distended, bleeds so freely.",
  },
  keyPoints: [
    "APH: bleeding from the genital tract from 24 weeks until the birth; assess mother and fetus together.",
    "Painless bright red bleeding with a soft uterus: placenta praevia until proven otherwise.",
    "Pain, a hard tender uterus and shock out of proportion to visible loss: placental abruption.",
    "Never do a digital vaginal examination until ultrasound has excluded placenta praevia.",
    "Give anti-D to RhD-negative women and check clotting and fibrinogen early.",
  ],
  mechanism: [
    {
      id: "bed",
      kind: "trigger",
      label: "A high-flow placental bed attached to the uterine wall",
      why: {
        beginner: "The placenta is attached to the inside of the womb and has a huge blood supply from the mother.",
        student: "Remodelled, non-contractile spiral arteries deliver high flow to the intervillous space; any separation or tear before birth bleeds freely because the distended uterus cannot contract down.",
      },
      claims: ["OBP-APH-010"],
    },
    {
      id: "praevia",
      kind: "process",
      label: "Placenta over or near the cervix shears as the lower segment stretches (praevia)",
      from: [{ id: "bed", verb: "bleeds when", type: "causes" }],
      predict: "Why is bleeding from placenta praevia usually painless?",
      why: {
        beginner: "The placenta sits low, over the way out, and tears a little as the lower part of the womb stretches.",
        student: "The lower segment forms and thins in the third trimester; a placenta implanted there partly detaches, exposing maternal sinuses. Risk factors: previous caesarean or uterine surgery, multiparity, multiple pregnancy, assisted conception, smoking.",
      },
      claims: ["OBP-APH-010"],
    },
    {
      id: "abruption",
      kind: "process",
      label: "Placenta separates early and blood collects behind it (abruption)",
      from: [{ id: "bed", verb: "bleeds when", type: "causes" }],
      why: {
        beginner: "The placenta peels away from the womb wall before the baby is born and blood pools behind it.",
        student: "Rupture of decidual vessels forms a retroplacental clot that extends the separation. Blood may track out through the cervix (revealed) or stay behind the placenta (concealed). Risk factors: hypertension and pre-eclampsia, previous abruption, smoking, cocaine, abdominal trauma, sudden decompression of a distended uterus.",
      },
      claims: ["OBP-APH-010"],
    },
    {
      id: "vasa",
      kind: "process",
      label: "Unprotected fetal vessels over the cervix tear at membrane rupture (vasa praevia)",
      from: [{ id: "bed", verb: "is bypassed when", type: "causes" }],
      why: {
        beginner: "Some of the baby's blood vessels run across the membranes near the way out and can tear when the waters break.",
        student: "Fetal vessels run in the membranes without the protection of cord or placenta (velamentous insertion or a succenturiate lobe). Rupture loses fetal blood, and the fetal blood volume is small, so exsanguination is rapid while the mother is well.",
      },
      claims: ["OBP-APH-010"],
    },
    {
      id: "local",
      kind: "process",
      label: "Lower genital tract sources: ectropion, polyp, infection, show",
      from: [{ id: "bed", verb: "is mimicked by", type: "causes" }],
      why: {
        beginner: "The neck of the womb is soft and full of blood vessels in pregnancy and can bleed lightly, often after sex.",
        student: "Cervical ectropion, polyps, cervicitis and vaginal trauma cause small, often postcoital, bleeds; a show of mucus and blood heralds labour. Cervical cancer is rare but must not be missed. These are diagnosed on speculum examination once praevia is excluded.",
      },
      claims: ["OBP-APH-010"],
    },
    {
      id: "painless",
      kind: "symptom",
      label: "Painless bright red bleeding with a soft, non-tender uterus",
      from: [{ id: "praevia", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Bleeding without pain, often more than once, and the womb feels soft.",
        student: "Bleeding is maternal and drains out, so it is visible and painless; the uterus is soft. The low placenta stops the head engaging, so the lie may be unstable, transverse or breech. Earlier small 'warning' bleeds are common.",
      },
      claims: ["OBP-APH-010"],
    },
    {
      id: "woody",
      kind: "sign",
      label: "Constant pain, a hard tender uterus and shock out of proportion to visible loss",
      from: [{ id: "abruption", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Strong, steady tummy pain, a womb that feels hard, and a mother who looks more unwell than the visible bleeding explains.",
        student: "Blood infiltrating the myometrium causes pain and increased tone; concealed bleeding means visible loss underestimates the deficit. Frequent small contractions are common. Fetal compromise is frequent.",
      },
      claims: ["OBP-APH-010"],
    },
    {
      id: "fetal",
      kind: "lab",
      label: "Abnormal fetal heart rate on CTG, low fibrinogen and anaemia",
      from: [
        { id: "abruption", verb: "is shown by", type: "reveals" },
        { id: "vasa", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "The baby's heart tracing shows distress, and blood tests show the mother is losing blood and clotting factors.",
        student: "CTG shows tachycardia, reduced variability, decelerations or bradycardia when placental exchange or fetal volume fails. Abruption consumes fibrinogen and platelets; FBC, coagulation and fibrinogen guide blood product replacement. A Kleihauer test estimates fetomaternal haemorrhage for anti-D dosing.",
      },
      claims: ["OBP-APH-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Maternal haemorrhagic shock, DIC and fetal hypoxia or death",
      from: [
        { id: "abruption", verb: "can cause", type: "risk" },
        { id: "praevia", verb: "can cause", type: "risk" },
        { id: "vasa", verb: "can cause", type: "risk" },
      ],
      why: "Massive maternal haemorrhage, consumptive coagulopathy, acute kidney injury and postpartum haemorrhage after delivery; fetal hypoxia, preterm birth and stillbirth. Couvelaire uterus (blood through the myometrium) may contract poorly after birth.",
      claims: ["OBP-APH-010"],
    },
  ],
  mindMap: [
    { label: "Placental", items: ["Placenta praevia", "Placental abruption", "Placenta accreta spectrum (with praevia)"] },
    { label: "Fetal vessels", items: ["Vasa praevia"] },
    { label: "Uterine", items: ["Uterine rupture (previous caesarean, labour)"] },
    { label: "Lower genital tract", items: ["Cervical ectropion", "Cervical polyp", "Cervicitis or vaginal infection", "Cervical cancer (rare)", "Trauma"] },
    { label: "Labour", items: ["Show", "Preterm labour"] },
    { label: "Red flags", items: ["Maternal tachycardia or hypotension", "Pain with a hard uterus", "Abnormal fetal heart rate", "Bleeding at membrane rupture", "Previous caesarean with pain and bleeding"] },
    { label: "Key tests", items: ["ABCDE and observations", "CTG", "FBC, coagulation, fibrinogen, crossmatch", "Kleihauer test if RhD negative", "Ultrasound for placental site", "Speculum examination after praevia is excluded"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless bright red bleeding, sometimes after earlier small bleeds", node: "painless", claims: ["OBP-APH-010"], presents: ["abnormal-vaginal-bleeding"] },
      { text: "Sudden constant abdominal or back pain with dark bleeding, or pain with no visible bleeding", node: "woody", presents: ["abdominal-pain", "back-pain"] },
      { text: "Bleeding starting as the waters break, with a well mother", node: "vasa" },
      { text: "Reduced fetal movements", node: "fetal", presents: ["reduced-change-in-foetal-movements"] },
      { text: "Light bleeding after intercourse", node: "local" },
    ],
    signs: [
      { text: "Tachycardia, pallor, hypotension (late)", node: "shock", presents: ["shock-presentation", "massive-haemorrhage"] },
      { text: "Hard, tender uterus, large for dates", node: "woody" },
      { text: "Soft uterus with a high presenting part or abnormal lie", node: "painless" },
      { text: "Cervical lesion seen on speculum examination", node: "local" },
    ],
    labs: [
      { text: "Fetal tachycardia, reduced variability, decelerations or bradycardia on CTG", node: "fetal", claims: ["OBP-APH-020"] },
      { text: "Falling haemoglobin, platelets and fibrinogen; prolonged clotting times", node: "fetal", claims: ["OBP-APH-020"] },
      { text: "Low-lying placenta on ultrasound", node: "praevia", claims: ["OBP-APH-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE with full maternal observations and CTG (from viability), together",
        shows: {
          beginner: "Checks how unwell the mother is and how the baby is coping, at the same time.",
          student: "Maternal tachycardia and fetal heart rate change often come before hypotension. Estimate blood loss, but remember concealed loss in abruption.",
        },
        node: "fetal",
        claims: ["OBP-APH-020"],
      },
      { test: "FBC, coagulation screen and fibrinogen, renal and liver function, group and crossmatch", shows: "Anaemia, thrombocytopenia and low fibrinogen in abruption and DIC; baseline for transfusion and blood products.", node: "fetal", claims: ["OBP-APH-020"] },
      { test: "Kleihauer test in RhD-negative women", shows: "Size of fetomaternal haemorrhage, guiding the dose of anti-D immunoglobulin.", node: "fetal", claims: ["OBP-APH-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound to locate the placenta (transvaginal is safe in praevia)", shows: "Placenta praevia; check the previous report first. Ultrasound cannot exclude abruption, which is a clinical diagnosis.", node: "praevia", claims: ["OBP-APH-001", "OBP-APH-020"] },
      { test: "Speculum examination once praevia is excluded", shows: "Bleeding through the os, cervical dilatation, ectropion, polyp or other local cause.", node: "local", claims: ["OBP-APH-020"] },
    ],
    definitive: [
      { test: "Placental examination after birth", shows: "Retroplacental clot confirms abruption; velamentous vessels confirm vasa praevia. Send for histology when indicated.", node: "abruption", claims: ["OBP-APH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE; call for senior obstetric, midwifery, anaesthetic and neonatal help; left lateral tilt; two large-bore cannulas; activate the major obstetric haemorrhage protocol if bleeding is heavy or she is shocked", claims: ["OBP-APH-020"] },
      { action: "No digital vaginal examination until placenta praevia is excluded", claims: ["OBP-APH-020"] },
    ],
    firstLine: [
      { action: "Fluid and blood replacement guided by losses, observations and coagulation; give blood products early in abruption if fibrinogen is low", claims: ["OBP-APH-020"] },
      { action: "Anti-D immunoglobulin for RhD-negative women; antenatal corticosteroids if preterm birth is likely; magnesium sulphate for fetal neuroprotection if very preterm", claims: ["OBP-APH-001", "OBP-APH-020"] },
    ],
    definitive: [
      { action: "Maternal or fetal compromise: deliver urgently, usually by caesarean birth; vaginal birth may be appropriate in abruption with a dead fetus once the mother is stabilised", claims: ["OBP-APH-020"] },
      { action: "Stable praevia: admission or close observation and a planned caesarean birth, with senior planning for possible placenta accreta spectrum", claims: ["OBP-APH-020"] },
      { action: "Local causes once serious causes are excluded: treat the cause, safety-net, and refer for colposcopy if the cervix looks suspicious", claims: ["OBP-APH-020"] },
    ],
    escalation: [
      { action: "Major haemorrhage: consultant obstetrician and anaesthetist, haematology and blood bank, theatre and critical care; prepare for postpartum haemorrhage after delivery", claims: ["OBP-APH-020"] },
    ],
  },
  reasoning: [
    { answer: "The placenta is firmly attached high in the uterus with a very large, non-contractile maternal blood supply until after birth." },
    { answer: "A low placenta shears as the lower segment forms, the placenta separates early, fetal vessels tear at membrane rupture, or the lower genital tract bleeds." },
    { answer: "Maternal haemorrhage and coagulopathy, and loss of placental exchange or fetal blood causing fetal hypoxia or death." },
    { answer: "Pain or no pain, colour and amount of blood, uterine tone, fetal movements and heart rate, and maternal observations." },
    { answer: "Common: local causes, show, placenta praevia. Dangerous: placental abruption, placenta praevia with heavy bleeding, vasa praevia, uterine rupture. Also preterm labour and, rarely, cervical cancer." },
    { answer: "Shock, a hard tender uterus, abnormal fetal heart rate, bleeding at membrane rupture, previous caesarean with pain, heavy or continuing bleeding." },
    { answer: "Resuscitate the mother first, monitor the fetus, avoid vaginal examination until the placenta is located, and deliver when either is compromised." },
    { answer: "Gestation, maternal stability, fetal condition, placental site, RhD status and coagulation decide between delivery and observation." },
  ],
  twist: {
    change: "The same woman at 33 weeks instead has painless bright red bleeding, a soft uterus, a breech presentation and a normal CTG, and her blood pressure is normal.",
    consequence: "Placenta praevia becomes likely. Do not examine vaginally; confirm the placental site with ultrasound, resuscitate as needed, give anti-D if RhD negative and corticosteroids as preterm birth may follow, and admit under senior care.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why bleeding from placenta praevia is usually painless and recurrent, whereas abruption is painful.",
      prompt: "Where does the blood go in each condition?",
      keyPoints: ["Praevia: placenta lies in the lower segment", "Lower segment stretches and the placenta shears off", "Blood drains out through the cervix", "Abruption: blood collects behind the placenta", "Blood infiltrates the myometrium, causing pain and increased tone"],
      model: "In praevia the placenta lies over the lower segment, which stretches and thins in the third trimester; the placenta shears off small areas and maternal blood drains straight out through the cervix, so bleeding is visible, painless and recurs as stretching continues. In abruption the retroplacental clot is trapped and tracks into the myometrium, causing pain, a hard uterus and concealed loss.",
      rule: "Praevia drains out painlessly; abruption is trapped and hurts.",
    },
    q2: {
      kind: "recognition",
      stem: "A 29-year-old woman at 36 weeks is hit in the abdomen in a car crash. An hour later she has constant abdominal pain and a tender, firm uterus. There is only a little vaginal bleeding, but her heart rate is 120 per minute.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Abdominal trauma", "Constant pain and a firm tender uterus", "Little visible bleeding but tachycardia", "Concealed haemorrhage", "Placental abruption"],
      model: "Placental abruption after trauma, with concealed bleeding. Resuscitate, start continuous CTG, check FBC, coagulation and fibrinogen, crossmatch, give anti-D if RhD negative, and prepare for urgent delivery if mother or fetus is compromised.",
      answerLabel: "Placental abruption",
      rule: "Shock out of proportion to the blood you can see: abruption.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 31-year-old woman with an IVF twin pregnancy is in early labour at 38 weeks. As the membranes rupture, there is fresh vaginal bleeding and the fetal heart rate falls abruptly. She is comfortable and her observations are normal.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Vasa praevia", why: "Correct. Bleeding at membrane rupture with immediate fetal compromise and a well mother: fetal vessels have torn." },
        { text: "Placental abruption", why: "Abruption usually causes pain and uterine tenderness, with maternal compromise.", errorType: "discrimination" },
        { text: "Placenta praevia", why: "Praevia bleeds before labour, painlessly, and the fetus is not usually affected first.", errorType: "discrimination" },
        { text: "A show of labour", why: "A show is a small mucous loss and does not cause sudden fetal bradycardia.", errorType: "threshold" },
        { text: "Cervical ectropion", why: "Ectropion causes light bleeding with no effect on the fetus.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "IVF and multiple pregnancy are risk factors for velamentous insertion. Bleeding at rupture of membranes with sudden fetal distress means fetal blood loss and needs immediate delivery.",
      rule: "Waters break, blood appears, baby drops: vasa praevia.",
    },
    q4: {
      kind: "investigation",
      stem: "A 27-year-old woman at 30 weeks has had a painless episode of bright red bleeding, now settled. She is haemodynamically stable, the uterus is soft and the CTG is normal. Her anomaly scan report is not available.",
      lead: "What is the most appropriate next investigation?",
      options: [
        { text: "Ultrasound to locate the placenta", why: "Correct. Placenta praevia must be excluded before any vaginal examination." },
        { text: "Digital vaginal examination", why: "Could provoke torrential bleeding if the placenta is praevia.", errorType: "application" },
        { text: "Speculum examination before imaging", why: "Speculum examination is reasonable, but the placental site should be established first in painless bleeding.", errorType: "sequencing" },
        { text: "CT of the abdomen and pelvis", why: "Exposes the fetus to radiation and does not answer the question as well as ultrasound.", errorType: "application" },
        { text: "Kleihauer test alone", why: "Useful for anti-D dosing in RhD-negative women, but does not identify the cause.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Painless bleeding with a soft uterus suggests praevia; locate the placenta by ultrasound, which is safe even transvaginally.",
      rule: "Painless bleed: scan before you examine.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 35-year-old woman at 37 weeks with pre-eclampsia has sudden severe abdominal pain and dark bleeding. Heart rate 130 per minute, blood pressure 88/50 mmHg. The uterus is hard and tender, and the CTG shows a prolonged deceleration.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Resuscitate, activate the major haemorrhage protocol and deliver urgently by caesarean birth", why: "Correct. Abruption with maternal shock and fetal compromise needs resuscitation and immediate delivery." },
        { text: "Corticosteroids and observe for 48 hours", why: "She is at term and both lives are at risk; delay is dangerous.", errorType: "sequencing" },
        { text: "Tocolysis to stop contractions", why: "Contraindicated in abruption with compromise.", errorType: "application" },
        { text: "Ultrasound to confirm abruption before acting", why: "Abruption is a clinical diagnosis; a normal scan does not exclude it and delays delivery.", errorType: "sequencing" },
        { text: "Induce labour and await vaginal birth", why: "Too slow with a fetus in distress and a shocked mother.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Resuscitation and delivery run in parallel. Check fibrinogen early, give blood products, and expect postpartum haemorrhage.",
      rule: "Shocked mother, distressed baby: resuscitate and deliver.",
      safetyCritical: true,
    },
  },
  levels: {
    "A high-flow placental bed attached to the uterine wall": { beginner: "The placenta has a big blood supply" },
    "Placenta over or near the cervix shears as the lower segment stretches (praevia)": { beginner: "A low placenta tears as the womb stretches" },
    "Placenta separates early and blood collects behind it (abruption)": { beginner: "The placenta peels off early" },
    "Unprotected fetal vessels over the cervix tear at membrane rupture (vasa praevia)": { beginner: "The baby's vessels tear when the waters break" },
    "Lower genital tract sources: ectropion, polyp, infection, show": { beginner: "The neck of the womb bleeds" },
    "Painless bright red bleeding with a soft, non-tender uterus": { beginner: "Painless red bleeding" },
    "Constant pain, a hard tender uterus and shock out of proportion to visible loss": { beginner: "Pain, a hard womb and a very unwell mother" },
    "Abnormal fetal heart rate on CTG, low fibrinogen and anaemia": { beginner: "Baby's heart tracing and blood tests change" },
    "Maternal haemorrhagic shock, DIC and fetal hypoxia or death": { beginner: "Mother and baby are both in danger" },
  },
  enquiry: {
    opening: "Placental abruption often seems to strike out of nowhere, yet it clusters with pre-eclampsia and small babies.",
    questions: [
      {
        question: "Is placental abruption a sudden accident or the end of a long placental process?",
        status: "emerging",
        answer: {
          beginner: "Some abruptions follow a blow to the tummy, but many seem to come from a placenta whose blood vessels did not develop well early in pregnancy.",
          student: "Abruption shares risk factors and placental findings with pre-eclampsia and fetal growth restriction, so these may be grouped as ischaemic placental disease arising from poor spiral artery remodelling. Trauma and sudden decompression remain acute triggers.",
          advanced: "Chronic inflammation, decidual vasculopathy and old haemorrhage are found in some abruption placentas, suggesting a slow process with an acute final event. How much this explains abruption in women without risk factors, and whether it could ever be predicted early, is not settled.",
        },
        discriminate: "Do early markers of abnormal placentation predict abruption independently of hypertension?",
        limits: "Most data are from case-control and cohort studies; placental findings are examined only after the event.",
        claims: ["OBP-APH-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-APH-010", text: "Uteroplacental circulation and placental bed haemostasis; mechanisms, risk factors and clinical features of placenta praevia, placental abruption, vasa praevia and lower genital tract bleeding; complications including haemorrhagic shock, DIC and fetal compromise; ischaemic placental disease as a possible common origin. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-APH-001", text: "NICE NG201: offer a full blood count, blood group and rhesus D status at booking, a scan at 18+0 to 20+6 weeks that includes placental location, and at 28 weeks a repeat blood count, group and antibodies with routine anti-D prophylaxis for rhesus D-negative women not known to be sensitised (TA156). For unexplained vaginal bleeding after 13 weeks: offer anti-D to rhesus D-negative women at risk of isoimmunisation, refer to secondary care, assess whether to admit (considering the risk of abruption and preterm birth, the amount of bleeding and access to emergency care), offer ultrasound placental localisation if the site is unknown, consider corticosteroids if preterm birth within 48 hours is likely, and discuss the raised risk of preterm birth.", source: "nice-ng201", locator: "Recommendations 1.2.12 to 1.2.18 and 1.4.1 to 1.4.21", review: "unreviewed" },
    { id: "OBP-APH-020", text: "APH defined from 24 weeks; ABCDE with CTG; FBC, coagulation, fibrinogen, crossmatch; Kleihauer test and anti-D for RhD-negative women; ultrasound for placental site before vaginal examination; speculum examination after praevia is excluded; major obstetric haemorrhage protocol and blood products; antenatal corticosteroids and magnesium sulphate if preterm; urgent delivery for maternal or fetal compromise; planned caesarean for praevia; treatment of local causes; escalation to senior multidisciplinary teams. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
