import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Placenta praevia and low-lying placenta. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass. Scan timings, the distance that defines a low-lying
 * placenta and delivery timing are not yet checked against NICE, RCOG or other UK guidance.
 */
export const placentaPraevia: TopicPage = {
  slug: "placenta-praevia",
  vignette: {
    text:
      "A 34-year-old woman in her third pregnancy, 33 weeks, wakes to find bright red blood on the sheets. She has no pain and the baby is moving normally. Both her previous babies were born by caesarean section. Her abdomen is soft and not tender, and the baby's head is high and easily moved above the pelvis.",
    question: "Why is the bleeding painless, and which examination must not be done until a scan has been seen?",
    reveal:
      "Placenta praevia. The placenta lies over or beside the internal opening of the cervix. As the lower part of the uterus stretches and thins in late pregnancy the placenta cannot stretch with it, so it shears off at its edge and maternal vessels bleed through the cervix without any blood being trapped in the uterine wall, which is why there is no pain. A digital vaginal examination could tear the placenta further and must be avoided until ultrasound has shown where the placenta is.",
  },
  summary: {
    beginner:
      "The placenta normally attaches high in the womb. In placenta praevia it sits low, over or next to the neck of the womb, in the baby's way out. As the lower womb stretches late in pregnancy the placenta can tear at its edge and bleed. The bleeding is bright red and painless. The baby is usually delivered by a planned caesarean.",
    student:
      "Placenta praevia: the placenta covers the internal cervical os. Low-lying placenta: the placental edge lies within 20 mm of the os on a scan after 16 weeks. Usually suspected at the 20-week anomaly scan and reassessed by transvaginal ultrasound (TVUS) in the third trimester, because most low placentas appear to move away as the lower segment forms. Classic presentation is painless, bright red antepartum haemorrhage (APH: bleeding from the genital tract from 24 weeks) with a soft, non-tender uterus and a high or malpresenting fetus. No digital vaginal examination until praevia is excluded. Risks: previous caesarean section, previous praevia, multiparity, older age, smoking, multiple pregnancy, assisted conception. Deliver by planned caesarean; anticipate postpartum haemorrhage and placenta accreta spectrum after previous caesarean.",
    advanced:
      "Apparent placental 'migration' is differential growth of the lower segment plus trophotropism towards the better-perfused fundus; it is less likely with a posterior placenta or one implanted over a caesarean scar. The scarred lower segment has deficient decidua, so villi may invade myometrium (placenta accreta spectrum), and the lower segment has little muscle to occlude the placental bed after delivery. Bleeding is maternal, so fetal compromise follows maternal hypovolaemia rather than preceding it, the reverse of vasa praevia.",
  },
  normal: {
    beginner: "The placenta usually attaches to the upper part of the womb, well away from the opening, so the baby's way out is clear and the placenta stays attached until after the birth.",
    student:
      "The blastocyst normally implants in the upper uterine body. The lower uterine segment forms from the isthmus in the third trimester and thins and stretches before and during labour; it is passive and has little muscle. After delivery, contraction of the upper segment myometrium occludes the vessels of the placental bed.",
    advanced: "The interlacing fibres of the upper segment act as 'living ligatures'. The lower segment lacks this arrangement, so a low placental bed relies more on clotting than on contraction for haemostasis.",
  },
  keyPoints: [
    "Painless bright red bleeding in late pregnancy with a soft uterus: placenta praevia until a scan says otherwise.",
    "Never perform a digital vaginal examination in antepartum haemorrhage until praevia is excluded.",
    "Low placenta at the 20-week scan: most resolve; reassess with transvaginal ultrasound in the third trimester.",
    "Previous caesarean plus anterior low placenta: look for placenta accreta spectrum.",
    "Praevia covering the os needs planned caesarean; expect postpartum haemorrhage.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Uterine scar, multiparity, older age, smoking, multiple pregnancy",
      why: {
        beginner: "Scars and wear in the lining of the upper womb make the pregnancy more likely to settle lower down. Twins have a bigger placenta that reaches further.",
        student: "Previous caesarean section and other uterine surgery, previous praevia, multiparity, advanced maternal age, smoking, multiple pregnancy and assisted conception are the taught risk factors.",
      },
      claims: ["OB-PP-010"],
    },
    {
      id: "low",
      kind: "process",
      label: "Placenta implants in the lower uterine segment",
      from: [{ id: "risk", verb: "favour low implantation, so", type: "causes" }],
      why: {
        beginner: "The placenta attaches near or over the neck of the womb instead of high up.",
        student: "Low-lying if the edge is within 20 mm of the internal os; praevia if it covers the os. Many low placentas at 20 weeks are clear of the os by the third trimester.",
      },
      claims: ["OB-PP-010", "OB-PP-020"],
    },
    {
      id: "shear",
      kind: "process",
      label: "Lower segment stretches; placental edge shears off",
      from: [{ id: "low", verb: "in the third trimester leads to", type: "causes" }],
      predict: "The lower segment thins and stretches but the placenta is not elastic. What happens at the placental edge, and where does the blood go?",
      why: {
        beginner: "The lower womb stretches as the pregnancy grows. The placenta cannot stretch, so its edge peels away and the mother's blood vessels underneath are opened.",
        student: "Formation of the lower segment and cervical effacement separate the inelastic placenta from the decidua, opening maternal sinuses. Blood escapes straight through the os, so none is trapped behind the placenta.",
      },
      claims: ["OB-PP-010"],
    },
    {
      id: "bleed",
      kind: "symptom",
      label: "Painless bright red vaginal bleeding",
      from: [{ id: "shear", verb: "opens maternal sinuses, causing", type: "causes" }],
      why: {
        beginner: "Blood runs straight out, so there is no painful build-up inside the womb. A small first bleed may be a warning of a bigger one.",
        student: "Classically recurrent, unprovoked or after intercourse, and of increasing volume. The uterus stays soft and non-tender because there is no retroplacental clot irritating the myometrium. Shock is in proportion to the visible loss.",
      },
      claims: ["OB-PP-010"],
    },
    {
      id: "high",
      kind: "sign",
      label: "High presenting part or abnormal lie",
      from: [{ id: "low", verb: "occupies the pelvis, giving", type: "causes" }],
      why: {
        beginner: "The placenta fills the space where the baby's head would settle, so the head stays high or the baby lies sideways or bottom first.",
        student: "A non-engaged head, breech presentation or transverse lie in late pregnancy should prompt the question of where the placenta is.",
      },
      claims: ["OB-PP-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "Ultrasound: placental edge over or near the internal os",
      from: [{ id: "low", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows where the placenta is. An internal scan is safe and gives the clearest view.",
        student: "Transvaginal ultrasound is more accurate than transabdominal for the distance from the placental edge to the os, and is safe in praevia because the probe does not enter the cervix.",
      },
      claims: ["OB-PP-020"],
    },
    {
      id: "accreta",
      kind: "complication",
      label: "Placenta accreta spectrum",
      from: [{ id: "low", verb: "over a caesarean scar risks", type: "risk" }],
      why: {
        beginner: "Where an old scar has left a thin lining, the placenta can grow into the muscle of the womb and will not come away after the birth.",
        student: "Deficient decidua over a scar allows villi to attach to or invade the myometrium. Risk rises with each previous caesarean. Attempted removal causes torrential bleeding; planned delivery in a specialist centre, sometimes with hysterectomy.",
      },
      claims: ["OB-PP-010", "OB-PP-020"],
    },
    {
      id: "pph",
      kind: "complication",
      label: "Major haemorrhage, preterm birth, postpartum haemorrhage",
      from: [
        { id: "bleed", verb: "if heavy or repeated leads to", type: "risk" },
        { id: "low", verb: "leaves a bed that contracts poorly, causing", type: "risk" },
      ],
      why: {
        beginner: "Heavy bleeding can make the mother very unwell and force an early delivery. After the birth the lower womb squeezes poorly, so bleeding can continue.",
        student: "Maternal hypovolaemia then reduces placental perfusion. Emergency preterm caesarean may be needed. The lower segment has little muscle to compress the placental bed, so postpartum haemorrhage is common.",
      },
      claims: ["OB-PP-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Previous caesarean section", "Previous placenta praevia", "Multiparity", "Older maternal age", "Smoking", "Multiple pregnancy", "Assisted conception"] },
    { label: "Features", items: ["Painless bright red bleeding", "Soft non-tender uterus", "High head or abnormal lie", "Fetal heart usually normal at first"] },
    { label: "Antepartum haemorrhage differentials", items: ["Placental abruption", "Vasa praevia", "Cervical ectropion or polyp", "Cervical cancer", "Infection", "Show of labour"] },
    { label: "Do", items: ["ABCDE and wide-bore access", "Group and crossmatch", "Ultrasound", "Anti-D if RhD negative", "Antenatal corticosteroids if preterm"] },
    { label: "Do not", items: ["Digital vaginal examination before a scan"] },
    { label: "Complications", items: ["Major haemorrhage", "Placenta accreta spectrum", "Preterm birth", "Postpartum haemorrhage", "Hysterectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless, bright red vaginal bleeding in the second half of pregnancy, often recurrent", node: "bleed", presents: ["bleeding-antepartum"], claims: ["OB-PP-010"] },
      { text: "No symptoms: found at the routine anomaly scan", node: "scan" },
      { text: "Fetal movements usually normal", node: "bleed" },
    ],
    signs: [
      { text: "Soft, non-tender uterus", node: "bleed" },
      { text: "High presenting part, breech or transverse lie", node: "high" },
      { text: "Tachycardia and hypotension in proportion to visible loss", node: "pph", presents: ["shock-presentation", "massive-haemorrhage"] },
      { text: "Fetal heart rate normal unless the mother is shocked", node: "pph" },
    ],
    labs: [
      { text: "Ultrasound: placenta covering or within 20 mm of the internal os", node: "scan", claims: ["OB-PP-020"] },
      { text: "Haemoglobin may fall after repeated bleeds", node: "bleed", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Maternal observations, abdominal palpation and cardiotocography (CTG)",
        shows: {
          beginner: "How much blood has been lost, whether the womb is soft and whether the baby is coping.",
          student: "Degree of shock, uterine tone and tenderness (soft in praevia, hard and tender in abruption), lie and presentation, and fetal wellbeing.",
        },
        node: "bleed",
        claims: ["OB-PP-020"],
      },
      { test: "Full blood count, group and save or crossmatch, coagulation screen; Kleihauer test if RhD negative", shows: "Baseline haemoglobin, blood available for transfusion, and the size of any fetomaternal haemorrhage to guide the anti-D dose.", node: "pph", claims: ["OB-PP-020"] },
      { test: "Review the 20-week anomaly scan report", shows: "Whether the placenta was recorded as low. A documented fundal placenta makes praevia very unlikely.", node: "scan", claims: ["OB-PP-020"] },
    ],
    confirmatory: [
      { test: "Transvaginal ultrasound", shows: "The exact relation of the placental edge to the internal os. Safe and more accurate than a transabdominal scan.", node: "scan", claims: ["OB-PP-020"] },
      { test: "Gentle speculum examination by a senior clinician once praevia is known or excluded", shows: "The amount of bleeding and any local cervical or vaginal cause. This is not a digital examination.", node: "bleed", claims: ["OB-PP-020"] },
    ],
    definitive: [
      { test: "Third-trimester repeat scan for a low placenta found at 20 weeks (commonly taught as around 32 weeks, and again at 36 weeks if still low)", shows: "Whether the placenta is now clear of the os, which decides the mode of birth.", node: "low", claims: ["OB-PP-001", "OB-PP-020"] },
      { test: "Specialist ultrasound, with MRI where needed, when the placenta lies over a previous caesarean scar", shows: "Features of placenta accreta spectrum, so that delivery can be planned in a specialist centre.", node: "accreta", claims: ["OB-PP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Bleeding: call for senior obstetric, anaesthetic and midwifery help; ABCDE, two wide-bore cannulae, bloods and crossmatch, fluid and blood resuscitation, continuous fetal monitoring", claims: ["OB-PP-020"] },
      { action: "No digital vaginal examination until placenta praevia has been excluded by ultrasound", claims: ["OB-PP-020"] },
    ],
    firstLine: [
      { action: "Admit for observation after a bleed; if bleeding settles and mother and baby are stable, manage expectantly to gain maturity", claims: ["OB-PP-001", "OB-PP-020"] },
      { action: "Antenatal corticosteroids if preterm birth is likely; anti-D immunoglobulin if RhD negative; treat anaemia with iron", claims: ["OB-PP-001", "OB-PP-020"] },
      { action: "Symptomless low placenta: advise to attend urgently with any bleeding, pain or contractions, and to avoid intercourse; make sure she can reach hospital quickly", claims: ["OB-PP-020"] },
    ],
    definitive: [
      { action: "Placenta covering or very close to the os in late pregnancy: planned caesarean section by a senior team with blood available, usually taught as 36 to 37 weeks if uncomplicated and earlier if there has been bleeding", claims: ["OB-PP-020"] },
      { action: "Placenta that has moved clear of the os: vaginal birth can be planned", claims: ["OB-PP-020"] },
    ],
    escalation: [
      { action: "Heavy or continuing bleeding, or maternal or fetal compromise: emergency caesarean section whatever the gestation, with the major obstetric haemorrhage protocol", claims: ["OB-PP-020"] },
      { action: "Suspected placenta accreta spectrum: planned delivery in a specialist centre with a multidisciplinary team, consent for hysterectomy, cell salvage and interventional radiology where available", claims: ["OB-PP-020"] },
    ],
  },
  reasoning: [
    { answer: "The placenta implants in the upper uterus, clear of the cervix; after birth the upper segment muscle contracts to close the placental bed." },
    { answer: "The placenta implants in the lower segment, over or near the internal os, most often after a uterine scar." },
    { answer: "As the lower segment stretches, the placental edge shears off and maternal sinuses bleed out through the cervix; the bed contracts poorly after delivery and may be abnormally adherent over a scar." },
    { answer: "Painless bright red bleeding with a soft uterus and a high head or abnormal lie, or a low placenta found on the anomaly scan." },
    { answer: "Placental abruption (pain, hard tender uterus), vasa praevia (bleeding at membrane rupture with fetal distress), local cervical or vaginal causes, and the show of labour." },
    { answer: "Heavy bleeding, shock, an abnormal fetal heart rate, or a placenta over a caesarean scar. A small warning bleed can precede a massive one." },
    { answer: "Resuscitate the mother first, locate the placenta by scan before any internal examination, buy time for the baby if stable, and plan caesarean birth with blood ready." },
    { answer: "Bleeding that does not settle or compromise of mother or baby means delivery now; a placenta that has moved away allows vaginal birth; suspected accreta moves the birth to a specialist centre." },
  ],
  twist: {
    change: "The same woman has sudden constant abdominal pain with her bleeding, and her uterus is hard and tender.",
    consequence: "Pain with a tense, tender uterus points to placental abruption rather than praevia. Visible loss may underestimate the true loss because blood is concealed behind the placenta, the fetus is at immediate risk, and coagulation must be checked.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why bleeding from placenta praevia is painless and tends to start in the third trimester.",
      prompt: "Think about what the lower segment is doing and where the blood goes.",
      keyPoints: ["Lower segment forms and stretches in the third trimester", "Placenta is inelastic and shears from the decidua", "Maternal sinuses open", "Blood drains through the os, no retroplacental clot, so the uterus stays soft"],
      model: "In late pregnancy the lower uterine segment forms, thins and stretches and the cervix begins to efface. A placenta attached there cannot stretch, so its edge separates and maternal venous sinuses bleed. Because the placenta lies next to the os, blood drains straight into the vagina; none is trapped in or behind the uterine wall, so there is no irritation of the myometrium and no pain.",
      rule: "Low placenta plus stretching segment equals painless bleeding.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 34 weeks has a second small painless bright red bleed. The uterus is soft and the baby lies transversely.",
      prompt: "What is the likely diagnosis and what must be avoided?",
      keyPoints: ["Painless bleeding", "Soft non-tender uterus", "Abnormal lie", "No digital vaginal examination; scan first"],
      model: "Placenta praevia. The placenta in the lower segment explains both the painless bleeding and the abnormal lie. A digital vaginal examination must not be done until ultrasound has located the placenta.",
      answerLabel: "Placenta praevia",
      rule: "Painless bleed, soft uterus, odd lie: scan before fingers.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman at 32 weeks has a small painless vaginal bleed. She is stable and the CTG is normal. Her anomaly scan noted a low anterior placenta.",
      lead: "Which is the most appropriate next investigation?",
      options: [
        { text: "Transvaginal ultrasound", why: "Correct. It safely and accurately shows the relation of the placental edge to the os." },
        { text: "Digital vaginal examination to assess cervical dilatation", why: "Could provoke torrential bleeding if the placenta is over the os.", errorType: "sequencing" },
        { text: "Artificial rupture of membranes", why: "Dangerous with an undiagnosed low placenta and no indication for delivery.", errorType: "application" },
        { text: "MRI of the pelvis as the first test", why: "Used selectively for suspected accreta after ultrasound, not first.", errorType: "sequencing" },
        { text: "No imaging; discharge with advice", why: "A known low placenta with bleeding needs the placental site confirmed and a period of observation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Locate the placenta before any internal digital examination. Transvaginal ultrasound is safe and more accurate than transabdominal scanning.",
      rule: "Scan first.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman at 35 weeks with known placenta praevia is brought in with heavy fresh bleeding. Pulse 128 per minute, blood pressure 84/50 mmHg. The CTG shows repeated decelerations.",
      lead: "After calling for help and starting resuscitation, what is the definitive management?",
      options: [
        { text: "Emergency caesarean section", why: "Correct. Heavy bleeding with maternal and fetal compromise needs delivery now." },
        { text: "Corticosteroids and wait 48 hours", why: "Expectant management is only for bleeding that has settled with a stable mother and baby.", errorType: "application" },
        { text: "Induction of labour with prostaglandin", why: "Vaginal birth through a placenta over the os would cause catastrophic haemorrhage.", errorType: "mechanism" },
        { text: "Tocolysis and transfer to the antenatal ward", why: "Does not address ongoing haemorrhage or fetal compromise.", errorType: "sequencing" },
        { text: "Vaginal examination to assess progress", why: "Contraindicated in known praevia.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Resuscitation and delivery proceed together. Gestation does not delay delivery when the mother is unstable.",
      rule: "Unstable praevia: resuscitate and deliver.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with two previous caesarean sections has an anterior placenta covering the os at 32 weeks.",
      lead: "Which additional complication should be specifically looked for?",
      options: [
        { text: "Placenta accreta spectrum", why: "Correct. A placenta over a caesarean scar may invade the myometrium." },
        { text: "Vasa praevia", why: "Linked to velamentous cord insertion and succenturiate lobes, not to scars.", errorType: "discrimination" },
        { text: "Polyhydramnios", why: "Not a consequence of low implantation.", errorType: "knowledge" },
        { text: "Cervical insufficiency", why: "A different problem, presenting with painless dilatation in mid-pregnancy.", errorType: "discrimination" },
        { text: "Uterine inversion", why: "A rare third-stage emergency, not screened for by imaging.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Previous caesarean plus a low anterior placenta is the classic setting for placenta accreta spectrum and changes where and how she delivers.",
      rule: "Scar plus low anterior placenta: think accreta.",
    },
  },
  levels: {
    "Uterine scar, multiparity, older age, smoking, multiple pregnancy": { beginner: "Womb scar, many births, older age, smoking, twins" },
    "Placenta implants in the lower uterine segment": { beginner: "The placenta attaches low in the womb" },
    "Lower segment stretches; placental edge shears off": { beginner: "The lower womb stretches and the placenta's edge peels away" },
    "Painless bright red vaginal bleeding": { beginner: "Bright red bleeding with no pain" },
    "High presenting part or abnormal lie": { beginner: "The baby's head stays high or the baby lies sideways" },
    "Ultrasound: placental edge over or near the internal os": { beginner: "A scan shows the placenta over the way out" },
    "Placenta accreta spectrum": { beginner: "The placenta grows into the womb muscle" },
    "Major haemorrhage, preterm birth, postpartum haemorrhage": { beginner: "Heavy bleeding, early birth, bleeding after birth" },
  },
  enquiry: {
    opening: "Most placentas that look low at 20 weeks are nowhere near the cervix by the end of pregnancy, yet a placenta cannot crawl.",
    questions: [
      {
        question: "How does a low placenta 'move' away from the cervix when it is fixed to the uterine wall?",
        status: "established",
        answer: {
          beginner: "The placenta does not walk. The lower part of the womb grows and stretches later in pregnancy, carrying the placenta upwards with the wall it is attached to.",
          student: "The lower segment develops from the isthmus and elongates in the third trimester, increasing the distance between a fixed placental edge and the os. This is why a low placenta at 20 weeks is rescanned later rather than acted on.",
          advanced: "A second, less certain contribution is trophotropism: the placenta grows preferentially towards the better-vascularised fundus while the lower margin atrophies. How much each process contributes in an individual is not known, and resolution is less likely over a caesarean scar or when the placenta overlaps the os substantially.",
        },
        discriminate: "Serial scans measuring both lower-segment length and the placental margin would separate passive stretching from active regrowth of the placenta.",
        limits: "The relative weight of the two processes is not settled, and prediction of which placentas will not resolve is imperfect.",
        claims: ["OB-PP-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-PP-010", text: "Normal implantation site and formation of the lower uterine segment; risk factors for low implantation; shearing of the placental edge as the cause of painless maternal bleeding; soft uterus, high presenting part and abnormal lie; apparent placental migration; deficient decidua over a caesarean scar and placenta accreta spectrum; poor contraction of the lower segment and postpartum haemorrhage. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-PP-001", text: "NICE NG201: offer a full blood count, blood group and rhesus D status at booking, a scan at 18+0 to 20+6 weeks that includes placental location, and at 28 weeks a repeat blood count, group and antibodies with routine anti-D prophylaxis for rhesus D-negative women not known to be sensitised (TA156). For unexplained vaginal bleeding after 13 weeks: offer anti-D to rhesus D-negative women at risk of isoimmunisation, refer to secondary care, assess whether to admit (considering the risk of abruption and preterm birth, the amount of bleeding and access to emergency care), offer ultrasound placental localisation if the site is unknown, consider corticosteroids if preterm birth within 48 hours is likely, and discuss the raised risk of preterm birth.", source: "nice-ng201", locator: "Recommendations 1.2.12 to 1.2.18 and 1.4.1 to 1.4.21", review: "unreviewed" },
    { id: "OB-PP-020", text: "Definitions (placenta covering the os; low-lying if the edge is within 20 mm of the os after 16 weeks); identification at the anomaly scan with third-trimester transvaginal rescans (taught as about 32 and 36 weeks); no digital vaginal examination before ultrasound; resuscitation, bloods, crossmatch, Kleihauer and anti-D in RhD-negative women; antenatal corticosteroids; expectant management when stable; planned caesarean at about 36 to 37 weeks for uncomplicated praevia; emergency caesarean for major bleeding; specialist-centre delivery for suspected accreta. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
