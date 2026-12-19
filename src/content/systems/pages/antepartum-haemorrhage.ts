import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Antepartum haemorrhage: placenta praevia, placental abruption and vasa praevia. Teaching draft, not clinically
 * reviewed. Written from general UK teaching; management not yet checked against NICE or RCOG guidance.
 */
export const antepartumHaemorrhage: TopicPage = {
  slug: "antepartum-haemorrhage",
  vignette: {
    text:
      "A 34-year-old woman who is 33 weeks pregnant and smokes comes to the maternity unit with sudden, constant abdominal pain and a small amount of dark vaginal bleeding. Her blood pressure has been raised at recent clinic visits. She is pale, her pulse is 118 beats per minute and her uterus feels hard and is very tender. The baby's heart rate trace shows repeated late decelerations.",
    question: "Why is she so unwell when so little blood can be seen?",
    reveal:
      "Placental abruption. The placenta has separated from the uterine wall and most of the blood is trapped behind it, so the visible loss badly underestimates the real loss. The blood irritates the uterus, which becomes hard and painful, and the baby loses part of its oxygen supply. She needs resuscitation, blood cross-matched, clotting checked and urgent delivery.",
  },
  summary: {
    beginner:
      "Antepartum haemorrhage means bleeding from the vagina in the second half of pregnancy. The two serious causes are a placenta lying low over the neck of the womb (placenta praevia), which bleeds without pain, and a placenta that peels away from the womb early (abruption), which is painful. Both can endanger mother and baby, so any bleeding needs hospital assessment.",
    student:
      "Antepartum haemorrhage (APH) is bleeding from the genital tract from 24 weeks of pregnancy until birth. Main causes: placenta praevia (painless, bright red, soft uterus, high or abnormal presenting part), placental abruption (painful, dark or concealed blood, tense 'woody' uterus, shock out of proportion to visible loss, fetal distress), vasa praevia (painless bleeding at membrane rupture with rapid fetal compromise), local causes (cervical ectropion, polyp, infection, cancer) and unexplained. Do not perform a digital vaginal examination until placenta praevia has been excluded by ultrasound. Resuscitate, monitor the fetus with cardiotocography (CTG), give anti-D immunoglobulin to rhesus D (RhD) negative women, give corticosteroids if preterm birth is likely, and deliver if mother or fetus is compromised.",
    advanced:
      "The clinical picture overlaps: abruption can be painless with a posterior placenta, praevia and abruption can coexist, and ultrasound misses most abruptions, so abruption remains a clinical diagnosis. Abruption releases tissue factor into the maternal circulation and is the classic obstetric cause of disseminated intravascular coagulation (DIC); fibrinogen falls early and guides replacement. Praevia over a caesarean scar raises the question of placenta accreta spectrum, which changes the place and plan of delivery.",
  },
  normal: {
    beginner: "The placenta normally attaches high up in the womb, stays attached until after the baby is born, and then peels off while the womb clamps down to stop bleeding.",
    student:
      "The placenta implants in the upper uterine segment. Maternal spiral arteries perfuse the intervillous space at about 600 to 700 mL per minute at term (illustrative figure). After birth, myometrial contraction compresses these vessels. The lower segment forms in the third trimester and has little muscle to contract.",
    advanced: "Maternal blood volume expands by about 40 per cent, so a healthy pregnant woman may lose a large volume before blood pressure falls; tachycardia and fetal compromise come first.",
  },
  keyPoints: [
    "Painless bright bleeding with a soft uterus: placenta praevia until proven otherwise.",
    "Painful bleeding with a hard, tender uterus: placental abruption.",
    "No digital vaginal examination until ultrasound has excluded placenta praevia.",
    "Visible blood loss underestimates the real loss in abruption.",
    "RhD negative: anti-D immunoglobulin and a Kleihauer test after any bleed.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Low implantation, scarred uterus, hypertension, smoking, trauma",
      why: {
        beginner: "Some things make the placenta settle low in the womb; others weaken its attachment.",
        student: "Praevia: previous caesarean section, previous praevia, multiparity, multiple pregnancy, assisted conception, smoking. Abruption: previous abruption, hypertension and pre-eclampsia, smoking, cocaine, abdominal trauma, polyhydramnios with sudden decompression, increasing age and parity.",
      },
      claims: ["OB-APH-010"],
    },
    {
      id: "praevia",
      kind: "process",
      label: "Placenta praevia: placenta lies over or near the internal os",
      from: [{ id: "risk", verb: "can lead to", type: "causes" }],
      why: {
        beginner: "The placenta sits in the lower part of the womb, in the baby's way out.",
        student: "As the lower segment forms and the cervix begins to change, the placenta cannot stretch with it and shears off its bed, opening maternal sinuses.",
      },
      claims: ["OB-APH-010"],
    },
    {
      id: "painless",
      kind: "symptom",
      label: "Painless bright red bleeding, soft uterus",
      from: [{ id: "praevia", verb: "shears and causes", type: "causes" }],
      why: {
        beginner: "Fresh blood runs straight out, so there is no pain and the womb stays soft.",
        student: "Blood escapes through the cervix rather than tracking into the myometrium. Often a small 'warning' bleed first. The presenting part is high or the lie abnormal because the placenta occupies the lower segment.",
      },
      claims: ["OB-APH-010"],
    },
    {
      id: "abruption",
      kind: "process",
      label: "Placental abruption: placenta separates before birth",
      from: [{ id: "risk", verb: "can lead to", type: "causes" }],
      predict: "Blood collects between the placenta and the uterine wall. What happens to the uterus, and to the amount of blood you can see?",
      why: {
        beginner: "Vessels under the placenta tear and a clot forms behind it, lifting it off the wall.",
        student: "Rupture of decidual vessels forms a retroplacental haematoma that dissects the placenta from its bed. Bleeding may be revealed (through the cervix), concealed (trapped) or mixed.",
      },
      claims: ["OB-APH-010"],
    },
    {
      id: "woody",
      kind: "sign",
      label: "Constant pain and a tense, tender 'woody' uterus",
      from: [{ id: "abruption", verb: "irritates the myometrium, causing", type: "causes" }],
      why: {
        beginner: "Blood pushed into the muscle of the womb makes it clamp hard and hurt.",
        student: "Blood infiltrates the myometrium and provokes sustained contraction (hypertonus); fetal parts are hard to feel. Dark blood, or none visible.",
      },
      claims: ["OB-APH-010"],
    },
    {
      id: "shock",
      kind: "sign",
      label: "Maternal hypovolaemia, often out of proportion to visible loss",
      from: [
        { id: "abruption", verb: "with concealed loss causes", type: "causes" },
        { id: "praevia", verb: "with heavy loss causes", type: "causes" },
      ],
      why: {
        beginner: "The mother can lose a lot of blood, some of it hidden inside the womb.",
        student: "Pregnancy hypervolaemia masks loss: tachycardia precedes hypotension, and hypotension is a late sign.",
      },
      claims: ["OB-APH-010"],
    },
    {
      id: "ctg",
      kind: "lab",
      label: "Abnormal CTG: fetal compromise",
      from: [
        { id: "abruption", verb: "reduces the exchange area, shown by", type: "reveals" },
        { id: "shock", verb: "reduces placental perfusion, shown by", type: "reveals" },
      ],
      why: {
        beginner: "The baby's heart trace changes when less oxygen crosses the placenta.",
        student: "Late decelerations, reduced variability or bradycardia. In vasa praevia the blood lost is fetal, so the trace deteriorates within minutes of a small bleed.",
      },
      claims: ["OB-APH-010"],
    },
    {
      id: "dic",
      kind: "complication",
      label: "Coagulopathy (DIC), postpartum haemorrhage, renal injury",
      from: [
        { id: "abruption", verb: "releases tissue factor, risking", type: "risk" },
        { id: "shock", verb: "if prolonged leads to", type: "risk" },
      ],
      why: {
        beginner: "The clotting system can be used up, so bleeding gets worse, and the kidneys can suffer from low blood flow.",
        student: "Consumption of clotting factors lowers fibrinogen and platelets. A lower segment placental bed (praevia) and a blood-infiltrated uterus (abruption) both contract poorly after birth.",
      },
      claims: ["OB-APH-010"],
    },
    {
      id: "fetal",
      kind: "complication",
      label: "Preterm birth, fetal hypoxia and stillbirth",
      from: [{ id: "ctg", verb: "if not acted on leads to", type: "risk" }],
      why: "Delivery is often needed early; a large abruption can cause fetal death before arrival.",
      claims: ["OB-APH-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Placenta praevia", "Placental abruption", "Vasa praevia", "Cervical ectropion or polyp", "Infection", "Cervical cancer", "Uterine rupture", "Unexplained"] },
    { label: "Praevia clues", items: ["Painless", "Bright red", "Soft uterus", "High presenting part", "Previous caesarean"] },
    { label: "Abruption clues", items: ["Constant pain", "Woody uterus", "Dark or concealed blood", "Shock exceeds visible loss", "Hypertension"] },
    { label: "First steps", items: ["ABC and large-bore access", "Cross-match", "Clotting and fibrinogen", "CTG", "Ultrasound for placental site", "Anti-D if RhD negative"] },
    { label: "Complications", items: ["DIC", "Postpartum haemorrhage", "Acute kidney injury", "Preterm birth", "Stillbirth", "Placenta accreta with praevia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless, bright red bleeding, often recurrent", node: "painless", presents: ["bleeding-antepartum"] },
      { text: "Sudden constant abdominal or back pain with dark bleeding or none", node: "woody", presents: ["bleeding-antepartum", "abdominal-pain"] },
      { text: "Reduced fetal movements", node: "ctg", presents: ["reduced-change-in-foetal-movements"] },
      { text: "Bleeding when the membranes rupture, followed by fetal bradycardia (vasa praevia)", node: "ctg" },
    ],
    signs: [
      { text: "Soft, non-tender uterus with a high presenting part or abnormal lie", node: "painless" },
      { text: "Hard, tender uterus; fetal parts difficult to feel", node: "woody" },
      { text: "Tachycardia, pallor, then hypotension", node: "shock", presents: ["shock-presentation", "low-blood-pressure"] },
    ],
    labs: [
      { text: "Falling haemoglobin; low fibrinogen and platelets, prolonged clotting times in DIC", node: "dic" },
      { text: "CTG: late decelerations, reduced variability or bradycardia", node: "ctg" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations, abdominal palpation and CTG",
        shows: {
          beginner: "How much blood the mother has lost, whether the womb is soft or hard, and how the baby is coping.",
          student: "Maternal haemodynamic state, uterine tone and tenderness, lie and presentation, fetal wellbeing. No digital vaginal examination until praevia is excluded.",
        },
        node: "shock",
        claims: ["OB-APH-020"],
      },
      { test: "Full blood count, clotting screen with fibrinogen, group and cross-match, urea and electrolytes; Kleihauer test if RhD negative", shows: "Anaemia, coagulopathy, renal function, and the size of any fetomaternal haemorrhage to guide the anti-D dose.", node: "dic", claims: ["OB-APH-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound for placental site (transvaginal is more accurate and is safe)", shows: "Confirms or excludes placenta praevia. A normal scan does not exclude abruption, which is a clinical diagnosis.", node: "praevia", claims: ["OB-APH-001", "OB-APH-020"] },
    ],
    definitive: [
      { test: "Speculum examination once praevia is excluded", shows: "Local causes such as ectropion, polyp or cervical cancer, and whether the cervix is dilating.", node: "painless", claims: ["OB-APH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call senior obstetric, anaesthetic and midwifery help; airway, breathing, circulation; two large-bore cannulae; left lateral tilt; warmed fluids and blood as needed", claims: ["OB-APH-020"] },
      { action: "Continuous CTG; do not perform a digital vaginal examination until placenta praevia is excluded", claims: ["OB-APH-020"] },
    ],
    firstLine: [
      { action: "Admit for observation after any significant bleed; anti-D immunoglobulin for RhD negative women; antenatal corticosteroids if preterm birth is likely", claims: ["OB-APH-001", "OB-APH-020"] },
      { action: "Minor bleed with stable mother and fetus: observe and plan follow-up; low-lying placenta at the anomaly scan is rescanned in the third trimester (commonly at 32 weeks)", claims: ["OB-APH-001", "OB-APH-020"] },
    ],
    definitive: [
      { action: "Placenta praevia: planned caesarean section, usually late preterm to early term, earlier if bleeding recurs; consultant-led with blood available", claims: ["OB-APH-020"] },
      { action: "Abruption with maternal or fetal compromise: immediate delivery, usually by emergency caesarean section; if the fetus has died, vaginal birth is usually preferred while resuscitating the mother", claims: ["OB-APH-020"] },
    ],
    escalation: [
      { action: "Massive haemorrhage protocol, early correction of fibrinogen and clotting with haematology advice, and active management of the third stage because postpartum haemorrhage is likely", claims: ["OB-APH-020"] },
    ],
  },
  reasoning: [
    { answer: "The placenta attaches in the upper uterus and stays attached until after birth, when uterine contraction closes the vessels of its bed." },
    { answer: "Either the placenta lies in the lower segment and shears as that segment forms (praevia), or it separates early behind a clot (abruption)." },
    { answer: "The mother loses blood, sometimes concealed; the fetus loses exchange surface; clotting factors are consumed in abruption." },
    { answer: "Painless bright bleeding with a soft uterus suggests praevia; constant pain with a woody uterus and shock beyond the visible loss suggests abruption." },
    { answer: "Vasa praevia, a 'show' of labour, cervical ectropion, polyp, infection or cancer, uterine rupture, and bleeding that is not vaginal (haematuria, rectal)." },
    { answer: "Maternal tachycardia or hypotension, a hard tender uterus, an abnormal CTG, heavy or continuing loss, and bleeding at membrane rupture." },
    { answer: "Resuscitate the mother first, assess the fetus, find the placental site before examining vaginally, protect against rhesus sensitisation, prepare for preterm birth, and deliver when either is compromised." },
    { answer: "Gestation, the amount and persistence of bleeding, maternal and fetal condition, placental site, a previous caesarean scar under the placenta, and whether the fetus is alive." },
  ],
  twist: {
    change: "The same woman has no pain at all, a soft uterus, a breech presentation and bright red bleeding; she has had two caesarean sections.",
    consequence: "This points to placenta praevia rather than abruption. Vaginal examination is avoided, ultrasound locates the placenta, and with a scarred uterus the team must also look for placenta accreta spectrum and plan delivery where major haemorrhage can be managed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a woman with placental abruption may be shocked with little visible bleeding.",
      prompt: "Where does the blood go, and what masks the loss?",
      keyPoints: ["Retroplacental haematoma", "Blood trapped behind the placenta or within the myometrium (concealed)", "Pregnancy blood volume expansion delays hypotension", "Coagulopathy worsens loss"],
      model: "Decidual vessels rupture and blood collects between placenta and uterine wall. If it does not track to the cervix it stays concealed, so visible loss underestimates the true loss. Expanded blood volume in pregnancy keeps blood pressure up until late, and consumption of clotting factors adds further bleeding.",
      rule: "In abruption, believe the pulse and the uterus, not the pad.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 31 weeks has a painless bright red bleed of about a cupful. Her uterus is soft and the fetal head is high and mobile. Her 20-week scan reported a low-lying placenta.",
      prompt: "What is the likely cause, and what must not be done?",
      keyPoints: ["Painless, bright red", "Soft uterus", "High presenting part", "Low-lying placenta on scan", "No digital vaginal examination"],
      model: "Placenta praevia. A digital vaginal examination could provoke torrential bleeding and must be avoided until ultrasound has shown where the placenta lies.",
      answerLabel: "Placenta praevia",
      rule: "Painless bleed, soft uterus: scan before you examine.",
    },
    q3: {
      kind: "discrimination",
      stem: "A woman at 35 weeks with pre-eclampsia has sudden severe constant abdominal pain. There is a little dark blood on her pad. Her uterus is rigid and tender and the fetal heart rate is 90 beats per minute.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Placental abruption", why: "Correct. Pain, a woody uterus, dark scanty blood and fetal compromise in a hypertensive woman." },
        { text: "Placenta praevia", why: "Typically painless with a soft uterus and bright blood.", errorType: "discrimination" },
        { text: "Vasa praevia", why: "Painless bleeding at membrane rupture; the mother stays well.", errorType: "discrimination" },
        { text: "Cervical ectropion", why: "Causes light, often post-coital spotting without pain or fetal compromise.", errorType: "discrimination" },
        { text: "Onset of normal labour with a show", why: "Labour pain is intermittent and the uterus relaxes between contractions.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Constant pain with a hard uterus separates abruption from the painless causes.",
      rule: "Pain plus woody uterus equals abruption.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman at 30 weeks attends with a moderate painless vaginal bleed. She is stable and the CTG is normal. No scan results are available.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Ultrasound scan to locate the placenta", why: "Correct. Placental site must be known before any internal examination." },
        { text: "Digital vaginal examination to assess the cervix", why: "Could cause catastrophic bleeding if the placenta is praevia.", errorType: "sequencing" },
        { text: "Artificial rupture of membranes", why: "Dangerous with an unknown placental site and not indicated.", errorType: "application" },
        { text: "Discharge home with advice to return if it recurs", why: "A significant bleed needs observation and a cause.", errorType: "application" },
        { text: "High vaginal swab only", why: "Infection is a minor cause; this misses the dangerous ones.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Scan first; a speculum can follow once praevia is excluded.",
      rule: "Site the placenta before touching the cervix.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A woman at 29 weeks whose blood group is RhD negative has a small bleed that settles. Mother and fetus are well and the placenta is not low.",
      lead: "Which treatment specifically prevents harm to future pregnancies?",
      options: [
        { text: "Anti-D immunoglobulin, with a Kleihauer test to check the dose", why: "Correct. Bleeding is a potentially sensitising event." },
        { text: "Tranexamic acid", why: "Does not prevent sensitisation.", errorType: "mechanism" },
        { text: "Oral iron", why: "Treats anaemia, not alloimmunisation.", errorType: "mechanism" },
        { text: "Antenatal corticosteroids", why: "Protect this baby's lungs if birth is likely; unrelated to future pregnancies.", errorType: "application" },
        { text: "Low-dose aspirin", why: "Used for pre-eclampsia prevention; no role here.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Fetal red cells may enter the maternal circulation with any bleed; anti-D prevents the mother forming her own antibodies.",
      rule: "RhD negative and bleeding: think anti-D.",
    },
  },
  levels: {
    "Low implantation, scarred uterus, hypertension, smoking, trauma": { beginner: "Things that put the placenta at risk" },
    "Placenta praevia: placenta lies over or near the internal os": { beginner: "Placenta lying low, over the way out" },
    "Painless bright red bleeding, soft uterus": { beginner: "Fresh bleeding without pain" },
    "Placental abruption: placenta separates before birth": { beginner: "Placenta peels away too early" },
    "Constant pain and a tense, tender 'woody' uterus": { beginner: "Constant pain and a hard womb" },
    "Maternal hypovolaemia, often out of proportion to visible loss": { beginner: "Mother short of blood, some of it hidden" },
    "Abnormal CTG: fetal compromise": { beginner: "Baby's heart trace shows distress" },
    "Coagulopathy (DIC), postpartum haemorrhage, renal injury": { beginner: "Clotting fails and bleeding worsens" },
    "Preterm birth, fetal hypoxia and stillbirth": { beginner: "Early birth or harm to the baby" },
  },
  enquiry: {
    opening: "Most placentas reported as low at the mid-pregnancy scan are not low by the time of birth, although the placenta itself does not move.",
    questions: [
      {
        question: "Why does a 'low-lying' placenta at 20 weeks usually end up clear of the cervix?",
        status: "established",
        answer: {
          beginner: "The lower part of the womb stretches and grows late in pregnancy, carrying the placenta's edge upwards, a bit like a mark on a balloon moving as it inflates.",
          student: "The lower uterine segment forms and lengthens in the third trimester, increasing the distance between the placental edge and the internal os; this is why a repeat scan is arranged rather than a diagnosis made at 20 weeks.",
          advanced: "Apparent migration combines differential growth of the lower segment with trophotropism, in which the placenta grows towards better-perfused fundal decidua while its lower margin atrophies. Resolution is less likely when the placenta covers the os or is implanted over a caesarean scar.",
        },
        discriminate: "Serial transvaginal measurements of the placental edge to os distance show whether the gap is widening.",
        limits: "The relative contribution of lower segment growth and trophotropism is not settled, and prediction for an individual woman is imperfect.",
        claims: ["OB-APH-010"],
      },
    ],
  },
  sources: [S.ng201, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-APH-010", text: "Definition of antepartum haemorrhage from 24 weeks; risk factors, mechanisms and clinical features of placenta praevia, placental abruption and vasa praevia; concealed haemorrhage; masking of blood loss by pregnancy hypervolaemia; coagulopathy in abruption; apparent placental migration. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-APH-001", text: "NICE NG201: offer a full blood count, blood group and rhesus D status at booking, a scan at 18+0 to 20+6 weeks that includes placental location, and at 28 weeks a repeat blood count, group and antibodies with routine anti-D prophylaxis for rhesus D-negative women not known to be sensitised (TA156). For unexplained vaginal bleeding after 13 weeks: offer anti-D to rhesus D-negative women at risk of isoimmunisation, refer to secondary care, assess whether to admit (considering the risk of abruption and preterm birth, the amount of bleeding and access to emergency care), offer ultrasound placental localisation if the site is unknown, consider corticosteroids if preterm birth within 48 hours is likely, and discuss the raised risk of preterm birth.", source: "nice-ng201", locator: "Recommendations 1.2.12 to 1.2.18 and 1.4.1 to 1.4.21", review: "unreviewed" },
    { id: "OB-APH-020", text: "Avoiding digital vaginal examination until praevia is excluded; resuscitation, bloods including clotting, fibrinogen, cross-match and Kleihauer; CTG; ultrasound for placental site with third-trimester rescan of a low-lying placenta; anti-D for RhD negative women; antenatal corticosteroids when preterm birth is likely; planned caesarean for praevia; urgent delivery for abruption with compromise and vaginal birth after fetal death; massive haemorrhage protocol. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
