import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bleeding postpartum: primary and secondary postpartum haemorrhage, organised by the four Ts (tone, trauma, tissue,
 * thrombin), with the first-hour stepwise response. Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const bleedingPostpartum: TopicPage = {
  slug: "bleeding-postpartum",
  vignette: {
    text:
      "A 38-year-old woman has just had her fourth baby, a 4.3 kg boy, after a long labour augmented with an oxytocin infusion. Ten minutes after the placenta delivered, the midwife calls you because blood is pouring from the vagina. The mother is pale and anxious. Heart rate 124 per minute, blood pressure 92/60 mmHg. Her uterus is soft and can be felt above the umbilicus.",
    question: "What is the most likely cause of the bleeding, and what do you do first?",
    reveal:
      "Primary postpartum haemorrhage from uterine atony, the commonest cause. A large baby, long augmented labour and high parity all leave the uterine muscle exhausted and stretched, so it cannot clamp the open vessels at the placental bed. Call for help and start ABCDE resuscitation, rub up a contraction by fundal massage, give uterotonic drugs, empty the bladder, and check the placenta is complete and look for tears. Activate the major obstetric haemorrhage protocol if bleeding continues.",
  },
  summary: {
    beginner:
      "After the baby and the afterbirth (placenta) are born, the womb normally squeezes down hard, which pinches shut the blood vessels where the placenta was attached. Heavy bleeding after birth, called postpartum haemorrhage (PPH), happens when the womb stays floppy, when there is a tear, when part of the placenta is left behind, or when the blood cannot clot. It can become life-threatening within minutes and is treated as a team emergency.",
    student:
      "Primary PPH is loss of 500 mL or more from the genital tract within 24 hours of birth; secondary PPH is abnormal bleeding from 24 hours to 12 weeks, often from retained products or endometritis. Causes are the four Ts: tone (uterine atony, the commonest), trauma (perineal, vaginal, cervical tears, uterine rupture or inversion), tissue (retained placenta or membranes) and thrombin (coagulopathy). Management runs in parallel: call for help, ABCDE, two large-bore cannulas, bloods including crossmatch and fibrinogen, bimanual uterine compression, uterotonics (oxytocin, ergometrine unless hypertensive, carboprost unless asthmatic, misoprostol), tranexamic acid, catheterise, and find and repair trauma. If bleeding continues, move to theatre for examination under anaesthesia, balloon tamponade, compression sutures, interventional radiology or hysterectomy.",
    advanced:
      "Measured loss is more accurate than estimated loss, which usually underestimates; pregnant women maintain blood pressure until late, so a rising heart rate and the shock index are earlier warnings. Fibrinogen falls early in PPH from abruption or amniotic fluid embolism and a low level predicts progression to severe haemorrhage, so point-of-care viscoelastic testing is used in some units to guide replacement. Prior caesarean with an anterior low placenta raises the risk of placenta accreta spectrum, where the placenta cannot separate and attempts to remove it cause torrential bleeding.",
  },
  normal: {
    beginner: "Once the placenta is out, the womb contracts strongly. Its muscle fibres wrap around the blood vessels and squeeze them shut, like a living tourniquet.",
    student:
      "At term the uterus receives a large share of cardiac output. After placental separation, haemostasis depends mainly on contraction and retraction of the interlacing myometrial fibres ('living ligatures') that kink the spiral arteries, then on local clotting. Pregnancy is a hypercoagulable state with raised fibrinogen and plasma volume, which buffers normal blood loss at delivery.",
    advanced: "Oxytocin receptors in the myometrium increase towards term but are desensitised by prolonged oxytocin exposure, one reason augmented labours have more atony.",
  },
  keyPoints: [
    "Primary PPH: 500 mL or more within 24 hours of birth. Secondary: 24 hours to 12 weeks.",
    "Four Ts: tone (commonest), trauma, tissue, thrombin.",
    "Call for help, rub up a contraction, give uterotonics and tranexamic acid, and resuscitate in parallel.",
    "Bleeding with a well-contracted uterus: look for genital tract trauma.",
    "Ergometrine is avoided in hypertension; carboprost is avoided in asthma.",
  ],
  mechanism: [
    {
      id: "ligature",
      kind: "trigger",
      label: "Placental separation leaves open vessels closed by uterine contraction",
      why: {
        beginner: "When the placenta comes away, it leaves an open wound; the womb squeezing down is what stops it bleeding.",
        student: "Myometrial fibres contract and retract around the spiral arteries at the placental bed; clotting seals them afterwards. Any failure of contraction, an extra bleeding point or a clotting failure causes PPH.",
      },
      claims: ["OBP-BPP-010"],
    },
    {
      id: "tone",
      kind: "process",
      label: "Uterus fails to contract (atony: tone)",
      from: [{ id: "ligature", verb: "fails when", type: "causes" }],
      predict: "Why does a full bladder make postpartum bleeding worse?",
      why: {
        beginner: "The womb is tired or overstretched and stays floppy, so the vessels stay open.",
        student: "Risk factors: overdistension (multiple pregnancy, macrosomia, polyhydramnios), prolonged or augmented labour, high parity, chorioamnionitis, uterine relaxant drugs, fibroids and a full bladder.",
      },
      claims: ["OBP-BPP-010"],
    },
    {
      id: "trauma",
      kind: "process",
      label: "Tears of the perineum, vagina, cervix or uterus (trauma)",
      from: [{ id: "ligature", verb: "is bypassed by", type: "causes" }],
      why: {
        beginner: "The birth canal or the womb itself has torn and bleeds from the tear.",
        student: "Perineal and vaginal tears, cervical lacerations, extension of a caesarean incision, uterine rupture, broad ligament haematoma and uterine inversion. Operative vaginal birth and a large baby raise the risk.",
      },
      claims: ["OBP-BPP-010"],
    },
    {
      id: "tissue",
      kind: "process",
      label: "Retained placenta, membranes or clot stop the uterus contracting (tissue)",
      from: [{ id: "ligature", verb: "fails when", type: "causes" }],
      why: {
        beginner: "A piece of afterbirth left inside stops the womb squeezing down properly.",
        student: "Retained placenta, a missing cotyledon or membranes prevent full retraction; placenta accreta spectrum stops separation altogether. Retained tissue also causes secondary PPH, often with infection.",
      },
      claims: ["OBP-BPP-010"],
    },
    {
      id: "thrombin",
      kind: "process",
      label: "Clotting fails (thrombin)",
      from: [{ id: "ligature", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The blood cannot form clots, so bleeding continues even from small vessels.",
        student: "Consumptive coagulopathy after abruption, amniotic fluid embolism, sepsis or pre-eclampsia with HELLP; dilution from large-volume fluid; inherited bleeding disorders; anticoagulant treatment.",
      },
      claims: ["OBP-BPP-010"],
    },
    {
      id: "boggy",
      kind: "sign",
      label: "Soft, boggy uterus above the umbilicus with heavy bleeding",
      from: [{ id: "tone", verb: "presents as", type: "causes" }],
      why: {
        beginner: "The womb feels soft and high instead of firm, and blood keeps flowing.",
        student: "An atonic uterus is large and soft and firms under fundal massage, with bleeding resuming as it relaxes. Bleeding may be concealed in the uterus as clot.",
      },
      claims: ["OBP-BPP-010"],
    },
    {
      id: "contracted",
      kind: "sign",
      label: "Bleeding continues despite a firm, well-contracted uterus",
      from: [{ id: "trauma", verb: "is suggested by", type: "reveals" }],
      why: {
        beginner: "If the womb is firm but bleeding continues, a tear is likely.",
        student: "Steady bright red loss with a contracted uterus points to genital tract trauma. Severe pain and shock out of proportion with no fundus palpable suggest uterine inversion; pain and a broadening haematoma suggest a broad ligament or vulval haematoma.",
      },
      claims: ["OBP-BPP-010"],
    },
    {
      id: "clotting",
      kind: "lab",
      label: "Falling haemoglobin and fibrinogen with prolonged clotting times",
      from: [
        { id: "thrombin", verb: "is shown by", type: "reveals" },
        { id: "tone", verb: "is followed by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show how much blood is lost and whether it can still clot.",
        student: "Haemoglobin lags behind acute loss. Low fibrinogen, low platelets and prolonged prothrombin and activated partial thromboplastin times show coagulopathy and guide blood product replacement. Blood oozing from cannula sites and wounds suggests DIC.",
      },
      claims: ["OBP-BPP-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Hypovolaemic shock, organ failure, hysterectomy and pituitary infarction",
      from: [
        { id: "tone", verb: "can cause", type: "risk" },
        { id: "thrombin", verb: "worsens into", type: "risk" },
      ],
      why: "Massive haemorrhage causes shock, acute kidney injury and death; uncontrolled bleeding may need hysterectomy, ending fertility. Severe hypotension can infarct the enlarged pregnant pituitary (Sheehan syndrome), presenting later with failure of lactation and hypopituitarism.",
      claims: ["OBP-BPP-010"],
    },
  ],
  mindMap: [
    { label: "Tone", items: ["Uterine atony", "Overdistension", "Prolonged or augmented labour", "Chorioamnionitis", "Full bladder"] },
    { label: "Trauma", items: ["Perineal or vaginal tear", "Cervical laceration", "Uterine rupture", "Uterine inversion", "Haematoma"] },
    { label: "Tissue", items: ["Retained placenta", "Retained membranes or cotyledon", "Placenta accreta spectrum"] },
    { label: "Thrombin", items: ["DIC after abruption or amniotic fluid embolism", "HELLP syndrome", "Dilutional coagulopathy", "Inherited bleeding disorder", "Anticoagulants"] },
    { label: "Secondary PPH", items: ["Endometritis", "Retained products of conception", "Rarely gestational trophoblastic disease"] },
    { label: "Red flags", items: ["Rising heart rate", "Hypotension (late)", "Continuing loss after uterotonics", "Oozing from cannula sites", "Pain and shock with no palpable fundus"] },
    { label: "Key tests", items: ["Measured blood loss", "FBC, coagulation, fibrinogen, crossmatch", "Placenta and membrane check", "Examination for trauma", "Lactate and blood gas"] },
  ],
  presentation: {
    symptoms: [
      { text: "Heavy bleeding soon after birth, often with dizziness or faintness", node: "boggy", presents: ["massive-haemorrhage", "dizziness"] },
      { text: "Severe pain with shock soon after delivery of the placenta", node: "contracted", presents: ["shock-presentation"] },
      { text: "Days to weeks after birth: heavier or offensive loss, fever, lower abdominal pain", node: "tissue", presents: ["fever", "puerperium"] },
      { text: "Later failure to breastfeed and tiredness after a major bleed", node: "shock" },
    ],
    signs: [
      { text: "Tachycardia, pallor, cool peripheries; hypotension late", node: "shock", presents: ["low-blood-pressure"] },
      { text: "Soft, enlarged uterus that firms with massage", node: "boggy", claims: ["OBP-BPP-010"] },
      { text: "Firm uterus with a visible tear or haematoma", node: "contracted" },
      { text: "Incomplete placenta or membranes on inspection", node: "tissue" },
      { text: "Oozing from cannula sites and wounds", node: "thrombin" },
    ],
    labs: [
      { text: "Low haemoglobin (lags behind loss)", node: "clotting", claims: ["OBP-BPP-020"] },
      { text: "Low fibrinogen and platelets, prolonged clotting times", node: "clotting", claims: ["OBP-BPP-020"] },
      { text: "Raised lactate on blood gas", node: "shock" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Measure blood loss (weighing swabs and collection drapes) and record observations on an obstetric early warning chart",
        shows: {
          beginner: "Shows how much blood is really being lost and how the mother is coping.",
          student: "Visual estimates underestimate; a rising heart rate and shock index warn before hypotension.",
        },
        node: "shock",
        claims: ["OBP-BPP-001", "OBP-BPP-020"],
      },
      { test: "FBC, coagulation screen, fibrinogen, renal and liver function, crossmatch; blood gas with lactate", shows: "Degree of anaemia and shock, coagulopathy, and blood available for transfusion.", node: "clotting", claims: ["OBP-BPP-020"] },
      { test: "Palpate the uterus, check the placenta and membranes are complete, and examine the genital tract", shows: "Separates tone, tissue and trauma at the bedside.", node: "boggy", claims: ["OBP-BPP-020"] },
    ],
    confirmatory: [
      { test: "Examination under anaesthesia in theatre", shows: "Cervical and high vaginal tears, retained tissue and uterine rupture not seen on the ward.", node: "trauma", claims: ["OBP-BPP-020"] },
      { test: "Viscoelastic point-of-care clotting tests where available", shows: "Rapid fibrinogen function to guide replacement.", node: "clotting", claims: ["OBP-BPP-020"] },
    ],
    definitive: [
      { test: "Secondary PPH: pelvic ultrasound, high vaginal and endocervical swabs, blood cultures if febrile", shows: "Retained products and endometritis.", node: "tissue", claims: ["OBP-BPP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for help (senior midwife, obstetrician, anaesthetist); ABCDE; lie flat; oxygen; two large-bore cannulas; warmed fluids then blood; activate the major obstetric haemorrhage protocol if bleeding continues", claims: ["OBP-BPP-001", "OBP-BPP-020"] },
      { action: "Rub up a contraction with fundal massage, then bimanual uterine compression; empty the bladder with a catheter", claims: ["OBP-BPP-001", "OBP-BPP-020"] },
    ],
    firstLine: [
      { action: "Uterotonics in sequence: oxytocin, ergometrine (not if hypertensive), carboprost (not if asthmatic), misoprostol; plus tranexamic acid", claims: ["OBP-BPP-001", "OBP-BPP-020"] },
      { action: "Trauma: repair tears; replace an inverted uterus immediately. Tissue: deliver the placenta or remove retained tissue in theatre", claims: ["OBP-BPP-020"] },
      { action: "Thrombin: blood products guided by bloods and losses (red cells, plasma, cryoprecipitate or fibrinogen concentrate, platelets)", claims: ["OBP-BPP-020"] },
    ],
    definitive: [
      { action: "Persistent bleeding: intrauterine balloon tamponade, then compression sutures, uterine artery ligation or interventional radiology embolisation; hysterectomy as a life-saving last resort", claims: ["OBP-BPP-020"] },
      { action: "Secondary PPH: antibiotics for endometritis; surgical removal of retained products if bleeding is heavy or persistent", claims: ["OBP-BPP-020"] },
    ],
    escalation: [
      { action: "Consultant obstetrician and anaesthetist on site, haematology and blood bank, critical care after major haemorrhage; debrief the woman and her partner and plan for future pregnancies", claims: ["OBP-BPP-020"] },
    ],
  },
  reasoning: [
    { answer: "After the placenta separates, myometrial contraction kinks the spiral arteries shut and clotting then seals them." },
    { answer: "The uterus stays relaxed, a tear bleeds, retained tissue prevents contraction, or blood fails to clot." },
    { answer: "Rapid hypovolaemia, coagulopathy, organ failure, loss of the uterus and, rarely, pituitary infarction." },
    { answer: "Heavy bleeding with a soft or firm uterus, tachycardia and pallor; later, offensive loss and fever in secondary PPH." },
    { answer: "In order of likelihood: atony, trauma, retained tissue, coagulopathy. Most dangerous: atony with massive loss, uterine rupture or inversion, accreta and DIC. Secondary: endometritis and retained products." },
    { answer: "Rising heart rate or falling blood pressure, continuing loss after uterotonics, pain and shock without a palpable fundus, oozing from cannula sites." },
    { answer: "Resuscitate and stop the bleeding in parallel, working through the four Ts from the bedside to theatre." },
    { answer: "Hypertension and asthma change the uterotonic choice; coagulopathy needs blood products; failure of medical measures moves care to theatre." },
  ],
  twist: {
    change: "The same woman's uterus becomes firm and well contracted after massage and oxytocin, but bright red blood keeps trickling steadily.",
    consequence: "Atony is no longer the explanation; look for genital tract trauma, especially a cervical or high vaginal tear, and transfer to theatre for examination and repair under anaesthesia while continuing resuscitation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why uterine contraction is the main way bleeding stops after the placenta is delivered.",
      prompt: "What happens to the spiral arteries when the myometrium contracts?",
      keyPoints: ["Spiral arteries are remodelled and cannot constrict", "Placental separation leaves them open", "Interlacing myometrial fibres contract and retract", "Fibres kink and compress the vessels", "Clotting seals them afterwards"],
      model: "In pregnancy the spiral arteries lose their muscular walls to provide high, low-resistance flow, so they cannot constrict themselves. When the placenta separates, the interlacing myometrial fibres contract and retract, compressing and kinking the vessels like living ligatures; clot then seals them. If the uterus is atonic, the vessels stay open.",
      rule: "The uterus is its own tourniquet.",
    },
    q2: {
      kind: "recognition",
      stem: "Immediately after a delivery with strong cord traction, a woman has sudden severe lower abdominal pain, heavy bleeding and a heart rate of 50 per minute with a blood pressure of 70/40 mmHg. No uterine fundus can be felt abdominally, and a mass is seen at the introitus.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Cord traction before separation", "Pain and shock out of proportion", "Bradycardia from vagal stimulation", "Fundus not palpable", "Uterine inversion"],
      model: "Acute uterine inversion. Call for help, resuscitate and replace the uterus immediately (manually, or by hydrostatic or surgical methods if that fails), leaving the placenta in place if still attached until the uterus is replaced, then give uterotonics.",
      answerLabel: "Uterine inversion",
      rule: "No fundus, shock and slow pulse after traction: inversion.",
    },
    q3: {
      kind: "discrimination",
      stem: "Ten days after a caesarean birth, a woman has increasing vaginal bleeding with an offensive smell, lower abdominal pain and a temperature of 38.4 °C. The uterus is tender.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Endometritis, possibly with retained products", why: "Correct. Secondary PPH with fever, offensive loss and uterine tenderness." },
        { text: "Uterine atony", why: "Atony causes primary PPH in the hours after birth, not fever days later.", errorType: "discrimination" },
        { text: "Cervical laceration", why: "Tears bleed at the time of birth and do not cause fever and offensive loss.", errorType: "discrimination" },
        { text: "Normal lochia", why: "Normal lochia lessens over time and is not offensive with fever and tenderness.", errorType: "threshold" },
        { text: "Sheehan syndrome", why: "A consequence of shock causing hypopituitarism, not a cause of bleeding.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Secondary PPH (24 hours to 12 weeks) is most often due to infection or retained tissue; treat with antibiotics and image for retained products.",
      rule: "Late bleed with fever: infection or retained tissue.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman is bleeding heavily 20 minutes after a vaginal birth. Her uterus is firm after massage, but the bleeding continues.",
      lead: "What is the most useful next assessment?",
      options: [
        { text: "Examination of the genital tract for trauma", why: "Correct. Bleeding with a contracted uterus suggests a tear." },
        { text: "Pelvic ultrasound", why: "Helpful for retained tissue later, but does not identify bleeding tears.", errorType: "application" },
        { text: "Waiting for the full blood count", why: "Haemoglobin lags behind acute loss and does not find the source.", errorType: "sequencing" },
        { text: "CT of the abdomen", why: "Inappropriate as a first step in an obvious obstetric haemorrhage.", errorType: "application" },
        { text: "Repeat fundal massage only", why: "The uterus is already contracted; tone is not the problem.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Use the four Ts at the bedside: a firm uterus moves attention to trauma, then tissue and thrombin.",
      rule: "Firm uterus, still bleeding: look for a tear.",
    },
    q5: {
      kind: "management",
      stem: "A woman with severe pre-eclampsia has a primary PPH from atony. She has had fundal massage and oxytocin, but the uterus remains soft and bleeding continues.",
      lead: "Which uterotonic should be avoided?",
      options: [
        { text: "Ergometrine", why: "Correct. It causes vasoconstriction and can provoke a dangerous rise in blood pressure." },
        { text: "Carboprost", why: "Usable here; it is avoided mainly in asthma.", errorType: "knowledge" },
        { text: "Misoprostol", why: "Usable here, though slower in onset.", errorType: "knowledge" },
        { text: "Further oxytocin infusion", why: "Appropriate to maintain contraction.", errorType: "knowledge" },
        { text: "Tranexamic acid", why: "Not a uterotonic, and appropriate in PPH.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Choose uterotonics around the woman's other conditions: no ergometrine in hypertension, no carboprost in asthma.",
      rule: "Ergometrine raises pressure; carboprost tightens airways.",
      safetyCritical: true,
    },
  },
  levels: {
    "Placental separation leaves open vessels closed by uterine contraction": { beginner: "The womb squeezes to stop bleeding" },
    "Uterus fails to contract (atony: tone)": { beginner: "The womb stays floppy" },
    "Tears of the perineum, vagina, cervix or uterus (trauma)": { beginner: "A tear is bleeding" },
    "Retained placenta, membranes or clot stop the uterus contracting (tissue)": { beginner: "Afterbirth left behind" },
    "Clotting fails (thrombin)": { beginner: "The blood will not clot" },
    "Soft, boggy uterus above the umbilicus with heavy bleeding": { beginner: "A soft, high womb" },
    "Bleeding continues despite a firm, well-contracted uterus": { beginner: "Firm womb but still bleeding" },
    "Falling haemoglobin and fibrinogen with prolonged clotting times": { beginner: "Blood tests show loss and poor clotting" },
    "Hypovolaemic shock, organ failure, hysterectomy and pituitary infarction": { beginner: "Life-threatening blood loss" },
  },
  enquiry: {
    opening: "Two women can lose the same volume of blood after birth, yet one stops bleeding with simple measures and the other goes on to need blood products and surgery.",
    questions: [
      {
        question: "Does a low fibrinogen early in postpartum haemorrhage cause worse bleeding, or simply mark it?",
        status: "debated",
        answer: {
          beginner: "Fibrinogen is a clotting protein. Low levels are seen in the worst bleeds, but giving more of it does not always help.",
          student: "A low fibrinogen early in PPH is associated with progression to severe haemorrhage. Yet routine early fibrinogen replacement when levels are not low has not shown clear benefit, so it may be a marker of severity as much as a cause.",
          advanced: "The answer probably depends on the cause: in abruption and amniotic fluid embolism, consumption makes fibrinogen part of the problem, while in atony it falls mainly from dilution and loss. Which threshold should trigger replacement, and whether viscoelastic testing improves outcomes, remain under study.",
        },
        discriminate: "Does targeted fibrinogen replacement guided by early testing reduce progression to massive haemorrhage compared with standard replacement?",
        limits: "Trials are small and heterogeneous; blood loss measurement varies between units.",
        claims: ["OBP-BPP-010"],
      },
    ],
  },
  sources: [S.ng235, S.ukGuidance, S.textbook],
  claims: [
    { id: "OBP-BPP-010", text: "Haemostasis at the placental bed by myometrial contraction and clotting; the four Ts (tone, trauma, tissue, thrombin) with risk factors and features; uterine inversion; secondary PPH from endometritis and retained products; complications including shock, hysterectomy and Sheehan syndrome; fibrinogen as marker or cause in PPH. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OBP-BPP-001", text: "NICE NG235: active management of the third stage lowers PPH risk (10 units intramuscular oxytocin, or oxytocin with ergometrine if risk factors and no contraindication such as severe hypertension or pre-eclampsia; carbetocin at caesarean birth); risk factors include previous PPH over 1,000 mL, placenta accreta spectrum, pre-eclampsia, haemoglobin below 85 g/L and BMI over 35; in PPH call for help, empty the bladder, massage the uterus, give uterotonics and intravenous fluids, assess blood loss and source, consider oxygen at 15 L/minute; choose first- and second-line uterotonics by what was given as prophylaxis (oxytocin with ergometrine, ergometrine, carboprost or oxytocin infusion, then carboprost up to 8 doses or misoprostol 800 micrograms); give tranexamic acid 1 g intravenously over 10 minutes, repeated after 30 minutes if needed; if bleeding continues consider near-patient coagulation testing, blood products, examination under anaesthesia, emptying the uterus and repairing trauma, and balloon tamponade before surgery; no surgical procedure is preferred over another.", source: "nice-ng235", locator: "Recommendations 1.10.6-1.10.19, 1.10.28-1.10.39 (table 12)", review: "unreviewed" },
    { id: "OBP-BPP-020", text: "Primary PPH 500 mL or more within 24 hours, secondary 24 hours to 12 weeks; measured blood loss and early warning charts; bloods with fibrinogen and crossmatch; call for help, ABCDE and major obstetric haemorrhage protocol; fundal massage, bimanual compression and bladder catheterisation; uterotonics in sequence with ergometrine avoided in hypertension and carboprost in asthma; tranexamic acid; repair of trauma and removal of retained tissue; blood products; balloon tamponade, compression sutures, vessel ligation, embolisation and hysterectomy; antibiotics and evacuation for secondary PPH; escalation and debrief. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
