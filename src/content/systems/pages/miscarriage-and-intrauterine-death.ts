import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Miscarriage (loss before 24 weeks) and intrauterine fetal death (stillbirth from 24 weeks).
 * Teaching draft, not clinically reviewed. Written from general UK teaching; ultrasound criteria, management
 * options and anti-D advice are not yet checked against UK guidance.
 */
export const miscarriageAndIntrauterineDeath: TopicPage = {
  slug: "miscarriage-and-intrauterine-death",
  vignette: {
    text:
      "A 33-year-old woman who is 9 weeks pregnant comes to the early pregnancy unit with two days of dark vaginal bleeding and period-like cramps. Her breast tenderness and nausea faded a week ago. She is comfortable, with a pulse of 78 beats per minute and a soft abdomen. On speculum examination the cervical os is closed with a little old blood. A transvaginal scan shows an intrauterine sac containing an embryo with a crown-rump length of 9 mm and no heartbeat.",
    question: "What has happened, why is her cervix still closed, and what choices does she have?",
    reveal:
      "A missed (delayed) miscarriage: the embryo has died but the uterus has not yet expelled the pregnancy. With a crown-rump length of 7 mm or more and no heartbeat the diagnosis is made on transvaginal scan, confirmed by a second scan or a second observer. She can choose to wait, to take medicines (mifepristone followed by misoprostol) or to have the pregnancy removed by vacuum aspiration. Most early losses are due to a chance chromosomal error and are nothing she did; that explanation, and time, matter as much as the procedure.",
  },
  summary: {
    beginner:
      "A miscarriage is the loss of a pregnancy before 24 weeks. It is common, usually happens in the first three months and is most often caused by a chance error in the baby's chromosomes. It shows as bleeding and cramping, or is found on a scan. The woman can usually choose between waiting, tablets or a small operation. When a baby dies in the womb from 24 weeks onward it is called an intrauterine death, and the baby is stillborn. Parents need answers where they can be found, and kind, unhurried care.",
    student:
      "Miscarriage is spontaneous pregnancy loss before 24 weeks. Types: threatened (bleeding, closed os, viable pregnancy), inevitable (open os), incomplete (some tissue passed, os open), complete (uterus empty), missed (non-viable pregnancy retained, os closed) and septic. Recurrent miscarriage is three or more losses. Diagnosis is by transvaginal ultrasound scan (TVUS): no heartbeat with a crown-rump length (CRL) of 7 mm or more, or an empty sac with a mean diameter of 25 mm or more, confirmed by repeat scan or a second opinion. Management is expectant, medical (misoprostol, with mifepristone first for a missed miscarriage) or surgical (manual vacuum aspiration or surgical evacuation). Always exclude ectopic pregnancy. Intrauterine fetal death (IUFD) is death of the fetus from 24 weeks; it usually presents with absent fetal movements, is diagnosed by real-time ultrasound, and is followed by induced vaginal birth, investigation of cause and bereavement care.",
    advanced:
      "Around half or more of first-trimester losses are aneuploid, mostly from maternal meiotic errors that rise steeply with age. Second-trimester loss has a different mix: cervical insufficiency, infection, uterine anomalies and antiphospholipid syndrome. For stillbirth, placental dysfunction with unrecognised fetal growth restriction is the largest identifiable contributor, but many remain unexplained even after post-mortem. A threatened miscarriage with a heartbeat seen usually continues, and bed rest does not change the outcome.",
  },
  normal: {
    beginner: "After a fertilised egg implants, the placenta makes hormones that keep the womb lining in place and the neck of the womb closed. From about 6 weeks a heartbeat can be seen on a scan, and from about 18 to 20 weeks the mother feels movements.",
    student:
      "Human chorionic gonadotrophin (hCG) from the trophoblast maintains the corpus luteum, whose progesterone supports the decidua until the placenta takes over at about 8 to 10 weeks. On TVUS a gestational sac, then yolk sac, then fetal pole with cardiac activity appear in sequence. Fetal movements are felt from 16 to 24 weeks and are a marker of wellbeing.",
    advanced: "Progesterone keeps the myometrium quiescent and the cervix closed; withdrawal of trophoblast support is followed by decidual breakdown and prostaglandin-driven contractions.",
  },
  keyPoints: [
    "Bleeding or pain in early pregnancy is an ectopic pregnancy until an intrauterine pregnancy is seen.",
    "Open os: inevitable or incomplete. Closed os: threatened, missed or complete. The scan decides.",
    "Miscarriage on scan: no heartbeat with CRL of 7 mm or more, or empty sac of 25 mm or more, confirmed by a second scan or observer.",
    "Heavy bleeding with bradycardia and hypotension: tissue in the cervical os (cervical shock); remove it.",
    "Absent fetal movements after 24 weeks: same-day ultrasound to look for the fetal heart.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Chromosomal error, or placental, maternal or infective cause",
      why: {
        beginner: "Most early losses happen because the embryo's chromosomes were wrong from the start. Later losses more often come from the placenta, the womb, infection or the mother's health.",
        student: "First trimester: aneuploidy (risk rises with maternal age). Second trimester: cervical insufficiency, infection, uterine anomaly, antiphospholipid syndrome. From 24 weeks: placental insufficiency and growth restriction, abruption, pre-eclampsia, diabetes, infection, cord accident, congenital anomaly, cholestasis; many unexplained.",
      },
      claims: ["OB-MIU-010"],
    },
    {
      id: "death",
      kind: "process",
      label: "Embryo or fetus stops developing and dies",
      from: [{ id: "cause", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The pregnancy cannot continue to grow and the heartbeat stops, or never starts.",
        student: "Either an embryo never forms (empty sac) or cardiac activity ceases. In later pregnancy death follows hypoxia, infection or haemorrhage.",
      },
      claims: ["OB-MIU-010"],
    },
    {
      id: "withdrawal",
      kind: "process",
      label: "Hormonal support falls; decidua separates and the uterus contracts",
      from: [{ id: "death", verb: "after a variable delay causes", type: "causes" }],
      predict: "The embryo has died but hCG has not yet fallen far. What will the woman notice, and what will the cervix look like?",
      why: {
        beginner: "Once the pregnancy stops, hormone levels drop. The womb lining comes away and the womb squeezes to empty itself. This can take days or weeks to begin.",
        student: "Falling hCG and progesterone lead to decidual breakdown, prostaglandin release, contractions and cervical dilatation. During the delay, pregnancy symptoms fade and the os stays closed (missed miscarriage).",
      },
      claims: ["OB-MIU-010"],
    },
    {
      id: "bleeding",
      kind: "symptom",
      label: "Vaginal bleeding and cramping pain",
      from: [{ id: "withdrawal", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Blood and tissue pass through the neck of the womb with period-like or stronger cramps.",
        student: "Bleeding from the separating decidua and pain from contractions. Passage of tissue with settling pain suggests completion. Bleeding with a viable pregnancy and closed os is a threatened miscarriage.",
      },
      claims: ["OB-MIU-010"],
    },
    {
      id: "os",
      kind: "sign",
      label: "Cervical os open or closed; tissue in the os",
      from: [{ id: "withdrawal", verb: "is seen on speculum as", type: "reveals" }],
      why: {
        beginner: "Looking at the neck of the womb shows whether it has opened and whether tissue is passing through.",
        student: "Open os: inevitable or incomplete. Closed os: threatened, missed or complete. Uterine size smaller than dates suggests a failed or completed pregnancy.",
      },
      claims: ["OB-MIU-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "Ultrasound: no fetal heartbeat, or an empty sac",
      from: [{ id: "death", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows a pregnancy in the womb with no heartbeat when one should be visible.",
        student: "TVUS: CRL of 7 mm or more with no cardiac activity, or mean sac diameter of 25 mm or more with no fetal pole; below these, repeat the scan after an interval. In IUFD, real-time ultrasound shows absent cardiac activity, sometimes with overlapping skull bones.",
      },
      claims: ["OB-MIU-020"],
    },
    {
      id: "movements",
      kind: "symptom",
      label: "Reduced or absent fetal movements (later pregnancy)",
      from: [{ id: "death", verb: "after 24 weeks presents as", type: "causes" }],
      why: {
        beginner: "A mother who has been feeling her baby move notices that the movements have slowed or stopped.",
        student: "The commonest presentation of IUFD. Some women present with bleeding, pain, labour or at a routine appointment when the heart cannot be found. Hand-held Doppler and cardiotocography are not used to make the diagnosis.",
      },
      claims: ["OB-MIU-010"],
    },
    {
      id: "physical",
      kind: "complication",
      label: "Haemorrhage, cervical shock, infection, coagulopathy",
      from: [
        { id: "bleeding", verb: "if heavy or with retained tissue risks", type: "risk" },
        { id: "death", verb: "if long retained in late pregnancy risks", type: "risk" },
      ],
      why: {
        beginner: "Bleeding can be heavy. Tissue stuck in the neck of the womb can slow the pulse and drop the blood pressure. Tissue left behind can become infected.",
        student: "Hypovolaemic shock; vagal bradycardia and hypotension from products distending the os; septic miscarriage (fever, offensive discharge, tender uterus); rarely disseminated intravascular coagulation when a dead fetus is retained for weeks; rhesus sensitisation.",
      },
      claims: ["OB-MIU-010"],
    },
    {
      id: "grief",
      kind: "complication",
      label: "Grief, anxiety, depression; recurrence worry",
      from: [{ id: "death", verb: "is experienced as a bereavement, causing", type: "risk" }],
      why: {
        beginner: "Losing a pregnancy at any stage is a bereavement for many parents, often with guilt that is not deserved.",
        student: "Grief, anxiety, depression and post-traumatic symptoms are common in both parents. After three or more miscarriages, or a stillbirth, investigation and specialist care in the next pregnancy are offered.",
      },
      claims: ["OB-MIU-010"],
    },
  ],
  mindMap: [
    { label: "Types of miscarriage", items: ["Threatened", "Inevitable", "Incomplete", "Complete", "Missed (delayed)", "Septic", "Recurrent (three or more)"] },
    { label: "Causes of early loss", items: ["Aneuploidy", "Advancing maternal age", "Antiphospholipid syndrome", "Uterine anomaly", "Cervical insufficiency", "Poorly controlled diabetes or thyroid disease"] },
    { label: "Causes of stillbirth", items: ["Placental insufficiency, growth restriction", "Abruption", "Pre-eclampsia", "Diabetes", "Infection", "Congenital anomaly", "Cord accident", "Obstetric cholestasis", "Unexplained"] },
    { label: "Management of miscarriage", items: ["Expectant", "Mifepristone and misoprostol", "Manual vacuum aspiration", "Surgical evacuation", "Anti-D where indicated", "Follow-up pregnancy test"] },
    { label: "After intrauterine death", items: ["Induction and vaginal birth", "Kleihauer and maternal bloods", "Post-mortem and placental histology offered", "Lactation suppression", "Bereavement care", "Stillbirth certificate and registration"] },
  ],
  presentation: {
    symptoms: [
      { text: "Vaginal bleeding in early pregnancy, from spotting to heavy with clots", node: "bleeding", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Cramping lower abdominal or pelvic pain", node: "bleeding", presents: ["pelvic-pain", "abdominal-pain"] },
      { text: "Loss of pregnancy symptoms, or no symptoms (found at the dating scan)", node: "withdrawal" },
      { text: "Reduced or absent fetal movements after 24 weeks", node: "movements", presents: ["reduced-change-in-foetal-movements", "intrauterine-death"] },
      { text: "Low mood, anxiety, guilt", node: "grief" },
    ],
    signs: [
      { text: "Cervical os open (inevitable, incomplete) or closed (threatened, missed, complete)", node: "os" },
      { text: "Tachycardia and hypotension from blood loss; bradycardia with tissue in the os", node: "physical", presents: ["shock-presentation"] },
      { text: "Fever, offensive discharge, uterine tenderness: septic miscarriage", node: "physical", presents: ["fever"] },
      { text: "Fetal heart not heard on auscultation in later pregnancy", node: "movements" },
    ],
    labs: [
      { text: "TVUS: no heartbeat with CRL of 7 mm or more, or empty sac of 25 mm or more", node: "scan" },
      { text: "Serum hCG that falls or fails to rise normally when the pregnancy cannot be located", node: "withdrawal" },
      { text: "Positive Kleihauer test, abnormal clotting or raised infection markers after IUFD", node: "physical" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations, abdominal and speculum examination, urine pregnancy test",
        shows: {
          beginner: "How much blood has been lost, whether the neck of the womb is open, and that she is pregnant.",
          student: "Haemodynamic state, the state of the os, tissue to be removed, and signs of ectopic pregnancy (unilateral pain, cervical motion tenderness, shoulder tip pain).",
        },
        node: "os",
        claims: ["OB-MIU-020"],
      },
      { test: "Full blood count, blood group and rhesus D status; cross-match if bleeding heavily", shows: "Anaemia and the need for anti-D or transfusion.", node: "physical", claims: ["OB-MIU-020"] },
    ],
    confirmatory: [
      { test: "Transvaginal ultrasound in an early pregnancy unit", shows: "Location and viability. Miscarriage is diagnosed only at or above the size thresholds and is confirmed by a second scan or observer; otherwise the scan is repeated after at least a week.", node: "scan", claims: ["OB-MIU-001"] },
      { test: "Serial serum hCG 48 hours apart for a pregnancy of unknown location", shows: "A falling level suggests a failing pregnancy; a suboptimal rise raises concern for ectopic pregnancy.", node: "withdrawal", claims: ["OB-MIU-001"] },
      { test: "Real-time ultrasound of the fetal heart for suspected IUFD", shows: "Absent cardiac activity, ideally confirmed by a second trained person.", node: "scan", claims: ["OB-MIU-020"] },
    ],
    definitive: [
      { test: "After IUFD: Kleihauer test, full blood count, clotting, HbA1c, thyroid function, bile acids, infection screen, antiphospholipid antibodies; post-mortem, placental histology and cytogenetics offered with consent", shows: "A cause or contributing factor in a proportion of cases, which guides care in a future pregnancy. Parents decide whether to have a post-mortem.", node: "cause", claims: ["OB-MIU-020"] },
      { test: "After three or more miscarriages: antiphospholipid antibodies, pelvic ultrasound for uterine anomaly, cytogenetics of pregnancy tissue (parental karyotype if this is abnormal)", shows: "A treatable cause in a minority; most couples have no cause found and a good chance of a future live birth.", node: "cause", claims: ["OB-MIU-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Heavy bleeding or shock: resuscitate, remove tissue from the cervical os with sponge forceps at speculum examination, give a uterotonic and arrange urgent surgical evacuation", claims: ["OB-MIU-020"] },
      { action: "Septic miscarriage: broad-spectrum intravenous antibiotics and prompt evacuation of the uterus", claims: ["OB-MIU-020"] },
      { action: "IUFD with sepsis, abruption, pre-eclampsia or ruptured membranes: stabilise the mother and expedite birth", claims: ["OB-MIU-020"] },
    ],
    firstLine: [
      { action: "Confirmed miscarriage: offer a choice. Expectant management for 7 to 14 days is first line, with other options if there is a higher risk of haemorrhage (late first trimester), previous traumatic pregnancy experience, infection, or the woman declines it", claims: ["OB-MIU-001"] },
      { action: "Medical management: missed miscarriage: mifepristone 200 mg then misoprostol 800 micrograms 48 hours later; incomplete miscarriage: misoprostol 600 micrograms alone, with analgesia, antiemetics and advice on when to seek help; pregnancy test after 3 weeks", claims: ["OB-MIU-001"] },
      { action: "Threatened miscarriage: reassure and advise return if bleeding worsens or persists; vaginal micronised progesterone 400 mg twice daily is offered to women with a scan-confirmed intrauterine pregnancy who are bleeding and have had a previous miscarriage, continued to 16 weeks if there is a heartbeat", claims: ["OB-MIU-001"] },
    ],
    definitive: [
      { action: "Surgical management: manual vacuum aspiration under local anaesthetic or surgical evacuation under general anaesthetic, for choice, failed expectant or medical management, heavy bleeding or infection", claims: ["OB-MIU-001"] },
      { action: "IUFD: vaginal birth is recommended for most women; induce labour with mifepristone followed by a prostaglandin such as misoprostol, with full analgesia; women who are well with intact membranes may choose to wait a short time", claims: ["OB-MIU-020"] },
      { action: "Anti-D (NICE 2026): none up to 11+6 weeks; at 12+0 to 12+6 weeks offer at least 250 IU with medical or surgical management; after later losses as for other sensitising events, with the dose after IUFD guided by the Kleihauer test", claims: ["OB-MIU-001","OB-MIU-020"] },
    ],
    escalation: [
      { action: "Bereavement care: a private room, time with the baby, memory-making, clear written information, lactation suppression with cabergoline after later losses, and certification and registration of a stillbirth from 24 weeks", claims: ["OB-MIU-020"] },
      { action: "Follow-up: results of investigations, screening for depression, and a plan for the next pregnancy (recurrent miscarriage clinic; consultant-led care with growth scans after stillbirth; aspirin and heparin for antiphospholipid syndrome)", claims: ["OB-MIU-020"] },
    ],
  },
  reasoning: [
    { answer: "Trophoblast hormones maintain the decidua and a closed cervix; a heartbeat is visible from about 6 weeks and movements are felt from mid-pregnancy." },
    { answer: "The embryo or fetus dies, most often from aneuploidy early and from placental, maternal or infective causes later." },
    { answer: "Hormone support falls, the decidua separates and the uterus contracts; blood loss, retained tissue, infection and grief follow." },
    { answer: "Early: bleeding and cramps, or a silent finding on scan. Late: absent fetal movements and no fetal heart on ultrasound." },
    { answer: "Ectopic pregnancy, molar pregnancy, implantation or cervical bleeding with a viable pregnancy; in later pregnancy, abruption and placenta praevia." },
    { answer: "Shock, heavy bleeding, tissue in the os with bradycardia, fever with a tender uterus, or unilateral pain and collapse suggesting ectopic pregnancy." },
    { answer: "Make the diagnosis safely with ultrasound, keep the woman safe from bleeding and infection, offer a real choice of expectant, medical or surgical care, and look after the bereavement." },
    { answer: "Haemodynamic instability or infection (surgical now), gestation (induction of labour later in pregnancy), rhesus status, measurements below the scan thresholds (rescan, do not diagnose), and three or more losses (investigate)." },
  ],
  twist: {
    change: "While waiting for her second scan she passes large clots, soaks through pads and becomes faint. Her pulse is 48 beats per minute and blood pressure 78/40 mmHg.",
    consequence: "A slow pulse with hypotension during a miscarriage suggests cervical shock: tissue distending the os is triggering a vagal reflex on top of blood loss. A speculum examination to remove the tissue with sponge forceps often reverses it within minutes, alongside fluid resuscitation and urgent evacuation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a woman with a missed miscarriage may have no bleeding and a closed cervix for weeks.",
      prompt: "What has to happen before the uterus expels the pregnancy?",
      keyPoints: ["Embryo has died but trophoblast persists for a time", "hCG and progesterone fall gradually", "Decidua remains intact until support is lost", "Contractions and cervical opening follow hormone withdrawal"],
      model: "After the embryo dies the trophoblast can keep producing hCG for a while, so progesterone support, the decidua and the closed cervix are maintained. Only when hormone levels fall does the decidua break down, prostaglandins rise and the uterus contract, producing bleeding and an open os.",
      rule: "Death of the embryo and expulsion are separate events.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 7 weeks has light bleeding and no pain. The cervical os is closed. TVUS shows an intrauterine pregnancy with a heartbeat.",
      prompt: "What type of miscarriage is this and what is the outlook?",
      keyPoints: ["Threatened miscarriage", "Closed os", "Viable intrauterine pregnancy", "Most continue", "Return if bleeding worsens or persists"],
      model: "A threatened miscarriage. Once a heartbeat has been seen most of these pregnancies continue. She is advised to return if bleeding gets worse or persists, and progesterone is discussed if she has miscarried before.",
      answerLabel: "Threatened miscarriage",
      rule: "Bleeding, closed os, heartbeat: threatened.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman at about 6 weeks by dates has spotting. TVUS shows an intrauterine sac with a fetal pole of crown-rump length 4 mm and no visible heartbeat.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Repeat the transvaginal scan after at least 7 days", why: "Correct. Below a CRL of 7 mm a heartbeat may not yet be visible, so miscarriage cannot be diagnosed." },
        { text: "Diagnose miscarriage and offer misoprostol", why: "Risks ending a viable pregnancy; the size threshold has not been reached.", errorType: "threshold" },
        { text: "Book surgical evacuation", why: "No diagnosis of miscarriage has been made.", errorType: "sequencing" },
        { text: "Give methotrexate", why: "A treatment for ectopic pregnancy; this pregnancy is intrauterine.", errorType: "reading" },
        { text: "Discharge with no follow-up", why: "Viability is uncertain and must be resolved.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A pregnancy of uncertain viability is rescanned; the thresholds exist to make a false diagnosis of miscarriage very unlikely.",
      rule: "Under 7 mm with no heartbeat: rescan, do not diagnose.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman at 10 weeks is bleeding heavily. Pulse is 46 beats per minute and blood pressure 76/42 mmHg. On speculum examination tissue is seen in an open cervical os.",
      lead: "Which action is most likely to improve her condition immediately?",
      options: [
        { text: "Remove the tissue from the os with sponge forceps", why: "Correct. This relieves the vagal stimulus of cervical shock and reduces bleeding." },
        { text: "Arrange a transvaginal scan", why: "The diagnosis is clinical and she is unstable.", errorType: "sequencing" },
        { text: "Give oral misoprostol and discharge", why: "Medical management is unsafe in a shocked woman.", errorType: "application" },
        { text: "Give anti-D immunoglobulin", why: "May be needed later but does nothing for shock.", errorType: "sequencing" },
        { text: "Intravenous atropine alone", why: "Treats the bradycardia without removing its cause.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Bradycardia with hypotension out of proportion to visible loss points to products in the os.",
      rule: "Slow pulse and low pressure in miscarriage: clear the os.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A woman at 34 weeks has not felt her baby move for a day. Real-time ultrasound by two observers shows no fetal heart activity. She is well, with normal observations, intact membranes and no bleeding.",
      lead: "What is the usual recommended mode of birth?",
      options: [
        { text: "Induction of labour and vaginal birth", why: "Correct. It avoids the risks of surgery for the mother and for future pregnancies." },
        { text: "Immediate caesarean section", why: "Not routine; reserved for specific maternal indications.", errorType: "application" },
        { text: "Await spontaneous labour for as long as it takes, without review", why: "Waiting briefly is an option, but prolonged retention carries risk and needs monitoring.", errorType: "sequencing" },
        { text: "Surgical evacuation of the uterus", why: "A first-trimester technique, not suitable at 34 weeks.", errorType: "knowledge" },
        { text: "Repeat the scan in one week before any decision", why: "The diagnosis is already confirmed by two observers.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Mifepristone followed by a prostaglandin induces labour; investigations and bereavement care run alongside.",
      rule: "Intrauterine death in a well mother: induce, do not operate.",
    },
  },
  levels: {
    "Chromosomal error, or placental, maternal or infective cause": { beginner: "Something goes wrong with the baby, placenta or womb" },
    "Embryo or fetus stops developing and dies": { beginner: "The pregnancy stops growing" },
    "Hormonal support falls; decidua separates and the uterus contracts": { beginner: "Hormones drop and the womb begins to empty" },
    "Vaginal bleeding and cramping pain": { beginner: "Bleeding and cramps" },
    "Cervical os open or closed; tissue in the os": { beginner: "The neck of the womb is open or closed" },
    "Ultrasound: no fetal heartbeat, or an empty sac": { beginner: "The scan shows no heartbeat" },
    "Reduced or absent fetal movements (later pregnancy)": { beginner: "The baby's movements stop" },
    "Haemorrhage, cervical shock, infection, coagulopathy": { beginner: "Heavy bleeding or infection" },
    "Grief, anxiety, depression; recurrence worry": { beginner: "Grief and worry about next time" },
  },
  enquiry: {
    opening: "Progesterone holds a pregnancy in place, so giving more of it to a woman who is bleeding seems obvious. Whether it works turns out to depend on who she is.",
    questions: [
      {
        question: "Does progesterone prevent miscarriage in women who bleed in early pregnancy?",
        status: "debated",
        answer: {
          beginner: "For most women who bleed, extra progesterone makes little or no difference, because the usual cause is a chromosome problem that no hormone can fix. It may help a little in women who have miscarried before.",
          student: "Large randomised trials found no clear overall benefit of vaginal progesterone for threatened miscarriage, but an apparent benefit in the subgroup with previous miscarriages, growing with the number of previous losses. UK practice now offers it to women with bleeding and at least one previous miscarriage.",
          advanced: "The benefit rests on subgroup analysis, which is hypothesis-generating rather than confirmatory, and the absolute effect is modest. A plausible reading is that only a minority of losses are due to inadequate luteal or decidual support, and a history of miscarriage enriches for that group. Most losses, being aneuploid, cannot be rescued.",
        },
        discriminate: "If progesterone works through luteal support, benefit should be confined to chromosomally normal pregnancies; testing pregnancy tissue in trials would show this.",
        limits: "Subgroup findings can arise by chance; trials did not test chromosomes, and safety data on long-term outcomes in children are reassuring but limited.",
        claims: ["OB-MIU-010", "OB-MIU-020"],
      },
    ],
  },
  sources: [S.ng126, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-MIU-010", text: "Hormonal maintenance of early pregnancy; definitions of miscarriage (before 24 weeks), its clinical types, recurrent miscarriage and intrauterine fetal death; causes by gestation including aneuploidy, cervical insufficiency, antiphospholipid syndrome and placental insufficiency; sequence from fetal death to expulsion; cervical shock; septic miscarriage; coagulopathy with prolonged retention; psychological impact; rationale and uncertainty about progesterone. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-MIU-001", text: "NG126 (miscarriage): refer to an early pregnancy assessment service with pain, 6 weeks or more, or uncertain gestation; expectant management under 6 weeks with bleeding but no pain or risk factors, repeat urine test in 7 to 10 days. Transvaginal scan; no heartbeat with crown-rump length under 7.0 mm, or mean sac diameter under 25.0 mm without a fetal pole, rescan at least 7 days later; at or above these, second opinion and/or rescan after 7 days. Offer vaginal micronised progesterone 400 mg twice daily to women with a scan-confirmed intrauterine pregnancy, bleeding and a previous miscarriage, until 16 weeks if heartbeat confirmed. Confirmed miscarriage: expectant management for 7 to 14 days first line (other options if haemorrhage risk, late first trimester or previous trauma); home pregnancy test at 3 weeks. Missed miscarriage: mifepristone 200 mg then misoprostol 800 micrograms 48 hours later; incomplete: misoprostol 600 micrograms, no mifepristone. Surgical choice of manual vacuum aspiration under local or theatre under general anaesthetic. Anti-D (June 2026): not given up to 11+6 weeks; at 12+0 to 12+6 offer at least 250 IU with medical or surgical management, consider for heavy or recurrent threatened miscarriage bleeding. No Kleihauer test to quantify bleeding at this stage.", source: "nice-ng126", locator: "Recommendations 1.4.9, 1.4.10, 1.5.1, 1.6.2 to 1.6.8, 1.8.5 to 1.8.9, 1.9.2, 1.9.3, 1.10.1 to 1.10.7, 1.11.1 to 1.11.4, 1.12.1, 1.18.1 to 1.18.5", review: "unreviewed" },
    { id: "OB-MIU-020", text: "Intrauterine fetal death after 24 weeks (RCOG guidance): diagnosis, investigations, induction, Kleihauer and anti-D after later losses, bereavement care; recurrent miscarriage investigations; resuscitation for heavy bleeding; septic miscarriage. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
