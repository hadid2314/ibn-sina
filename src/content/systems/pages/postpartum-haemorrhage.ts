import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Postpartum haemorrhage. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass. Definitions, the order of uterotonic medicines and
 * the surgical ladder are not yet checked against NICE, RCOG or other UK guidance. No doses are given.
 */
export const postpartumHaemorrhage: TopicPage = {
  slug: "postpartum-haemorrhage",
  vignette: {
    text:
      "Twenty minutes after the vaginal birth of twins following a long induced labour, a 36-year-old woman soaks through two pads and passes several large clots. The placentas were delivered and looked complete. Her pulse is 116 per minute and blood pressure 108/70 mmHg. On palpation the top of her uterus is above the umbilicus and feels soft and doughy.",
    question: "What normally stops bleeding from the placental site, and why has it failed here?",
    reveal:
      "Primary postpartum haemorrhage from uterine atony. After the placenta separates, the muscle of the uterus should contract hard and squeeze shut the arteries that fed it. A uterus stretched by twins and tired by a long labour does not contract, so those arteries stay open. Call for help, rub up a contraction, give uterotonic medicines and resuscitate, while checking for tears, retained tissue and clotting failure.",
  },
  summary: {
    beginner:
      "After a baby is born, the womb must clamp down tightly to close the blood vessels where the placenta was attached. If it stays soft, or if there is a tear, a piece of placenta left behind or a clotting problem, the mother can lose a lot of blood very quickly. Treatment is to make the womb contract, repair any damage and replace the blood.",
    student:
      "Primary postpartum haemorrhage (PPH): loss of 500 mL or more from the genital tract within 24 hours of birth; minor 500 to 1000 mL, major over 1000 mL. Secondary PPH: abnormal bleeding from 24 hours to 12 weeks, usually endometritis or retained products of conception. Causes are the four Ts: Tone (uterine atony, by far the commonest), Trauma (perineal, vaginal and cervical tears, uterine rupture), Tissue (retained placenta or membranes) and Thrombin (coagulopathy). Management runs in parallel: call for help, resuscitate, and stop the bleeding by uterine massage, emptying the bladder, uterotonics (oxytocin, ergometrine, carboprost, misoprostol) and tranexamic acid, then examination under anaesthesia, balloon tamponade, compression sutures, vessel ligation or embolisation, and hysterectomy. Prevention: active management of the third stage with a prophylactic uterotonic.",
    advanced:
      "Estimated blood loss is consistently underestimated, and the expanded blood volume of pregnancy delays hypotension, so trends in pulse, respiratory rate and measured loss matter more than a single blood pressure. Fibrinogen falls early and its level predicts progression, which has shifted practice towards early clotting tests and targeted replacement. The four Ts overlap: atony follows abruption with coagulopathy; retained tissue prevents contraction; and placenta accreta spectrum is a cause in which uterotonics cannot work.",
  },
  normal: {
    beginner: "By the end of pregnancy a large amount of the mother's blood flows to the placenta every minute. When the placenta comes away, the womb muscle tightens around the open vessels like a fist closing, and clots seal them.",
    student:
      "At term the uterus receives several hundred millilitres of blood per minute. After placental separation the criss-crossing myometrial fibres contract and retract, kinking the spiral arteries ('living ligatures'); haemostasis is then completed by clotting, helped by the raised fibrinogen and clotting factors of pregnancy. Endogenous oxytocin drives the contraction.",
    advanced: "Plasma volume rises by roughly half in pregnancy, giving a reserve for normal blood loss at birth; this reserve is smaller in pre-eclampsia and in women of low body weight, who decompensate at lower volumes.",
  },
  keyPoints: [
    "Primary PPH: 500 mL or more within 24 hours of birth. Secondary: 24 hours to 12 weeks.",
    "Four Ts: Tone, Trauma, Tissue, Thrombin. Atony is the commonest.",
    "A soft, high uterus is atony; a firm uterus with continued bleeding is trauma, tissue or clotting.",
    "Resuscitation and stopping the bleeding happen together, not in sequence.",
    "Ergometrine is avoided in hypertension; carboprost is used with caution in asthma.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Overdistended or exhausted uterus, retained tissue, trauma, coagulopathy",
      why: {
        beginner: "Twins, a big baby, a long labour, infection, a stuck placenta, a tear or blood that will not clot each make bleeding more likely.",
        student: "Tone: multiple pregnancy, polyhydramnios, macrosomia, prolonged or induced labour, grand multiparity, chorioamnionitis, placenta praevia, a full bladder. Trauma: instrumental birth, episiotomy, caesarean. Tissue: retained placenta, accreta. Thrombin: abruption, pre-eclampsia, sepsis, inherited bleeding disorders, anticoagulants. Previous PPH predicts recurrence.",
      },
      claims: ["OB-PPH-010"],
    },
    {
      id: "atony",
      kind: "process",
      label: "Myometrium fails to contract and retract (uterine atony)",
      from: [{ id: "risk", verb: "most often lead to", type: "causes" }],
      why: {
        beginner: "The womb muscle stays slack instead of tightening.",
        student: "Overstretched or fatigued fibres, oxytocin receptor desensitisation after long augmentation, infection, or tissue left in the cavity all prevent effective retraction.",
      },
      claims: ["OB-PPH-010"],
    },
    {
      id: "open",
      kind: "process",
      label: "Spiral arteries of the placental bed stay open",
      from: [{ id: "atony", verb: "means that", type: "causes" }],
      predict: "The placental bed was receiving a large share of the cardiac output a few minutes ago. If the muscle does not close those vessels, how fast can blood be lost?",
      why: {
        beginner: "The vessels that fed the placenta are not squeezed shut, so they keep pouring blood into the womb.",
        student: "Without the 'living ligature' effect, flow continues at close to the term uterine rate; clotting alone cannot seal vessels of this size.",
      },
      claims: ["OB-PPH-010"],
    },
    {
      id: "bleed",
      kind: "symptom",
      label: "Heavy vaginal bleeding and clots after birth",
      from: [
        { id: "open", verb: "causes", type: "causes" },
        { id: "risk", verb: "through tears or clotting failure also cause", type: "causes" },
      ],
      why: {
        beginner: "Blood runs from the vagina or collects as clots inside the womb. She may feel faint and cold.",
        student: "Loss may be a sudden gush or a steady trickle that adds up. Blood can be concealed in the uterus, a broad ligament or vulval haematoma, or the abdomen after caesarean.",
      },
      claims: ["OB-PPH-010"],
    },
    {
      id: "boggy",
      kind: "sign",
      label: "Soft, boggy uterus with a high fundus",
      from: [{ id: "atony", verb: "is felt as", type: "reveals" }],
      why: {
        beginner: "Instead of a firm ball below the navel, the womb feels soft and sits high because it is filling with blood.",
        student: "A well-contracted uterus is firm and at or below the umbilicus. If it is firm and bleeding continues, look for trauma, retained tissue or coagulopathy instead.",
      },
      claims: ["OB-PPH-010"],
    },
    {
      id: "comp",
      kind: "compensation",
      label: "Tachycardia and vasoconstriction hold blood pressure at first",
      from: [{ id: "bleed", verb: "triggers", type: "compensates" }],
      why: {
        beginner: "The heart beats faster and the skin vessels tighten to keep blood pressure up. The pressure only falls late, when a great deal has been lost.",
        student: "Pregnancy's expanded blood volume and sympathetic compensation mean hypotension is a late sign. Rising pulse and respiratory rate, pallor and agitation come first.",
      },
      claims: ["OB-PPH-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Falling fibrinogen and platelets; haemoglobin falls late",
      from: [{ id: "bleed", verb: "consumes and dilutes clotting factors, shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show the clotting materials being used up. The blood count can look normal at first because it takes time to fall.",
        student: "Fibrinogen is consumed and diluted early; a low value signals a haemorrhage likely to progress. Haemoglobin lags behind acute loss.",
      },
      claims: ["OB-PPH-010", "OB-PPH-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Hypovolaemic shock, coagulopathy, hysterectomy, pituitary infarction",
      from: [
        { id: "comp", verb: "when exhausted gives way to", type: "risk" },
        { id: "labs", verb: "worsens bleeding, leading to", type: "worsens" },
      ],
      why: {
        beginner: "If bleeding continues the organs are starved of blood, the blood stops clotting, and the womb may have to be removed to save her life.",
        student: "Shock causes acute kidney injury and, rarely, infarction of the enlarged pituitary (Sheehan syndrome: failure of lactation, later amenorrhoea). Later problems include anaemia, transfusion complications, thrombosis and psychological trauma.",
      },
      claims: ["OB-PPH-010"],
    },
  ],
  mindMap: [
    { label: "Tone", items: ["Multiple pregnancy", "Polyhydramnios", "Macrosomia", "Prolonged labour", "Grand multiparity", "Chorioamnionitis", "Full bladder"] },
    { label: "Trauma", items: ["Perineal and vaginal tears", "Cervical tear", "Episiotomy", "Uterine rupture", "Haematoma", "Uterine inversion"] },
    { label: "Tissue", items: ["Retained placenta", "Retained membranes or clot", "Placenta accreta spectrum"] },
    { label: "Thrombin", items: ["Abruption", "Pre-eclampsia", "Sepsis", "Dilution after massive loss", "Inherited bleeding disorders", "Anticoagulants"] },
    { label: "Stop the bleeding", items: ["Uterine massage", "Empty the bladder", "Oxytocin", "Ergometrine", "Carboprost", "Misoprostol", "Tranexamic acid", "Balloon tamponade", "Compression suture", "Embolisation or ligation", "Hysterectomy"] },
    { label: "Secondary PPH", items: ["Endometritis", "Retained products of conception"] },
  ],
  presentation: {
    symptoms: [
      { text: "Heavy vaginal bleeding or large clots after birth", node: "bleed", presents: ["bleeding-postpartum"], claims: ["OB-PPH-010"] },
      { text: "Faintness, thirst, feeling cold, anxiety", node: "comp" },
      { text: "Secondary PPH: bleeding days later, with offensive lochia, fever or lower abdominal pain", node: "risk", presents: ["puerperium", "fever"] },
    ],
    signs: [
      { text: "Soft, boggy uterus with the fundus above the umbilicus", node: "boggy" },
      { text: "Firm uterus with continued bleeding: look for a tear or retained tissue", node: "bleed" },
      { text: "Rising pulse and respiratory rate, pallor; hypotension late", node: "comp", presents: ["shock-presentation", "massive-haemorrhage"] },
      { text: "Incomplete placenta or ragged membranes on inspection", node: "risk" },
    ],
    labs: [
      { text: "Low or falling fibrinogen, platelets; prolonged clotting times", node: "labs", claims: ["OB-PPH-020"] },
      { text: "Haemoglobin normal early, low later", node: "labs", presents: ["anaemia-presentation"] },
      { text: "Raised lactate in shock", node: "shock" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bedside assessment: observations on an obstetric early warning chart, measured blood loss, palpation of the fundus",
        shows: {
          beginner: "How much blood has been lost, how the mother is coping and whether the womb is soft.",
          student: "Weigh swabs and pads rather than estimate. A soft high fundus means atony; a firm one sends you to look for the other Ts.",
        },
        node: "boggy",
        claims: ["OB-PPH-020"],
      },
      { test: "Full blood count, coagulation screen with fibrinogen, crossmatch, urea and electrolytes, lactate", shows: "Baseline and trend; early fall in fibrinogen; blood available for transfusion.", node: "labs", claims: ["OB-PPH-020"] },
    ],
    confirmatory: [
      { test: "Inspection of the placenta and membranes; examination of perineum, vagina and cervix in good light", shows: "Missing cotyledons or membranes (tissue) and tears (trauma).", node: "bleed", claims: ["OB-PPH-020"] },
      { test: "Secondary PPH: high vaginal swab, inflammatory markers, blood cultures if febrile; pelvic ultrasound if retained products are suspected", shows: "Endometritis and retained tissue. Ultrasound of the postpartum uterus is hard to interpret and is read with the clinical picture.", node: "risk", claims: ["OB-PPH-020"] },
    ],
    definitive: [
      { test: "Examination under anaesthesia in theatre", shows: "Allows exploration of the uterine cavity, removal of retained tissue and repair of high tears when bleeding continues.", node: "bleed", claims: ["OB-PPH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for help (senior midwife, obstetrician, anaesthetist; alert haematology, blood bank and porters for major loss). ABCDE, lie flat, high-flow oxygen, two large-bore cannulae, bloods, warmed fluids, keep her warm, transfuse early", claims: ["OB-PPH-001", "OB-PPH-020"] },
      { action: "Rub up a contraction by massaging the fundus; empty the bladder with a catheter", claims: ["OB-PPH-001"] },
    ],
    firstLine: [
      { action: "Uterotonics by what was given in the third stage (NICE table 12): oxytocin with ergometrine, ergometrine alone (not in severe hypertension or pre-eclampsia), carboprost (caution in asthma) or an oxytocin infusion first; then carboprost repeated at least 15 minutes apart (maximum 8 doses) or misoprostol 800 micrograms", claims: ["OB-PPH-001"] },
      { action: "Tranexamic acid 1 g intravenously over 10 minutes alongside uterotonics, repeated after at least 30 minutes if bleeding continues", claims: ["OB-PPH-001"] },
      { action: "Check the other Ts: is the placenta complete, is there a tear, is the blood clotting? Repair tears; remove retained tissue", claims: ["OB-PPH-001", "OB-PPH-020"] },
    ],
    definitive: [
      { action: "Bimanual uterine compression while preparing theatre; then intrauterine balloon tamponade for atony", claims: ["OB-PPH-001", "OB-PPH-020"] },
      { action: "Replace blood and clotting factors guided by repeated tests, with fibrinogen replacement when low", claims: ["OB-PPH-001", "OB-PPH-020"] },
      { action: "Secondary PPH: antibiotics for endometritis; surgical evacuation of retained products by a senior operator if needed", claims: ["OB-PPH-020"] },
    ],
    escalation: [
      { action: "Continuing bleeding: uterine compression suture (such as B-Lynch), uterine or internal iliac artery ligation, or interventional radiology embolisation", claims: ["OB-PPH-001", "OB-PPH-020"] },
      { action: "Hysterectomy, decided early rather than late when other measures are failing; then high-dependency care, thromboprophylaxis once bleeding has stopped, iron, debrief and a plan for the next birth", claims: ["OB-PPH-020"] },
    ],
  },
  reasoning: [
    { answer: "After the placenta separates, the myometrium contracts and retracts to occlude the spiral arteries, and clotting completes haemostasis." },
    { answer: "The uterus fails to contract (tone), or bleeding comes from a tear (trauma), from retained placenta (tissue) or from failed clotting (thrombin)." },
    { answer: "Rapid blood loss from a bed that carried a large share of cardiac output; compensated at first, then shock, consumption of clotting factors and organ injury." },
    { answer: "Heavy bleeding after birth with a soft high uterus, or a firm uterus with a tear or incomplete placenta; tachycardia before hypotension." },
    { answer: "Within PPH, the four Ts. Also uterine inversion (shock out of proportion, fundus not palpable) and, for collapse without much bleeding, amniotic fluid embolism, pulmonary embolism and sepsis." },
    { answer: "Loss over 1000 mL or continuing, signs of shock, a falling fibrinogen, or bleeding that does not respond to first uterotonics." },
    { answer: "Call help, resuscitate and stop the bleeding at the same time: mechanical measures, then medicines, then surgery, moving up without delay when a step fails." },
    { answer: "A firm uterus redirects the search to trauma, tissue and thrombin; hypertension rules out ergometrine and asthma cautions against carboprost; late bleeding with fever means infection or retained products." },
  ],
  twist: {
    change: "The same woman's uterus is firm and central, but bright red blood continues to trickle steadily after a forceps birth.",
    consequence: "Tone is adequate, so more uterotonic will not help. The likely source is a vaginal or cervical tear: she needs examination in good light with analgesia, usually in theatre, and repair.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how the uterus normally stops bleeding after the placenta is delivered and why a twin pregnancy increases the risk of haemorrhage.",
      prompt: "Think of the muscle fibres around the vessels.",
      keyPoints: ["Myometrial fibres contract and retract around spiral arteries", "Mechanical occlusion comes before clotting", "Overdistended muscle contracts poorly", "A larger placental bed means more open vessels"],
      model: "The spiral arteries run between interlacing myometrial fibres. When the uterus contracts and retracts after placental separation these fibres kink and occlude the vessels, and clotting then seals them. A uterus overstretched by twins contracts less effectively, and the placental site is larger, so more vessels remain open and bleeding is heavier.",
      rule: "The uterus stops its own bleeding by squeezing.",
    },
    q2: {
      kind: "recognition",
      stem: "Six days after a vaginal birth a woman has heavier, offensive-smelling bleeding, a temperature of 38.4 °C and a tender uterus.",
      prompt: "What is this called and what are the two usual causes?",
      keyPoints: ["Bleeding between 24 hours and 12 weeks", "Secondary PPH", "Endometritis", "Retained products of conception"],
      model: "Secondary postpartum haemorrhage, usually from endometritis with or without retained products of conception. She needs assessment for sepsis, swabs, antibiotics and consideration of ultrasound.",
      answerLabel: "Secondary postpartum haemorrhage",
      rule: "Late bleed plus fever: infection or retained tissue.",
    },
    q3: {
      kind: "management",
      stem: "A woman has lost about 800 mL ten minutes after a vaginal birth. The uterus is soft. Help has been called, oxygen is on and two cannulae are in.",
      lead: "What is the most appropriate next step to stop the bleeding?",
      options: [
        { text: "Massage the uterine fundus and give a uterotonic", why: "Correct. Atony is treated first by rubbing up a contraction and oxytocin." },
        { text: "Proceed directly to hysterectomy", why: "A last resort after mechanical, medical and conservative surgical measures.", errorType: "sequencing" },
        { text: "Wait for the full blood count before acting", why: "Haemoglobin lags behind acute loss and waiting costs blood.", errorType: "sequencing" },
        { text: "Insert a vaginal pack and observe", why: "Hides bleeding without treating atony.", errorType: "mechanism" },
        { text: "Give a diuretic to empty the bladder", why: "The bladder is emptied with a catheter; a diuretic worsens hypovolaemia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A soft uterus is atony. Mechanical stimulation and uterotonics come first, with resuscitation running alongside.",
      rule: "Soft uterus: rub it up and give oxytocin.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A woman with severe pre-eclampsia has an atonic PPH that continues despite uterine massage and oxytocin. She also has asthma that is well controlled.",
      lead: "Which uterotonic should be avoided because of her blood pressure?",
      options: [
        { text: "Ergometrine", why: "Correct. It causes vasoconstriction and can raise blood pressure dangerously." },
        { text: "Oxytocin infusion", why: "Used to maintain contraction; not contraindicated by hypertension.", errorType: "knowledge" },
        { text: "Misoprostol", why: "Not contraindicated by hypertension.", errorType: "knowledge" },
        { text: "Tranexamic acid", why: "An antifibrinolytic, not a uterotonic, and not contraindicated here.", errorType: "discrimination" },
        { text: "Carboprost", why: "The caution with carboprost is bronchospasm in asthma, not hypertension.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Match each uterotonic to its main hazard: ergometrine and hypertension, carboprost and asthma.",
      rule: "Ergometrine: not with high blood pressure.",
    },
    q5: {
      kind: "discrimination",
      stem: "After a rapid birth with controlled cord traction, a woman collapses with severe lower abdominal pain. She is pale, hypotensive and bradycardic, bleeding moderately, and the uterine fundus cannot be felt in the abdomen.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Uterine inversion", why: "Correct. An impalpable fundus with shock out of proportion to blood loss, often with bradycardia from vagal stimulation." },
        { text: "Uterine atony", why: "The fundus would be palpable, soft and high.", errorType: "discrimination" },
        { text: "Cervical tear", why: "Would bleed with a firm, palpable uterus.", errorType: "discrimination" },
        { text: "Retained placenta", why: "The placenta has been delivered and the fundus would be palpable.", errorType: "reading" },
        { text: "Secondary postpartum haemorrhage", why: "By definition occurs after 24 hours.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Always feel for the fundus. If it is absent, think inversion; it needs immediate replacement by senior staff alongside resuscitation.",
      rule: "No fundus to feel: inversion.",
    },
  },
  levels: {
    "Overdistended or exhausted uterus, retained tissue, trauma, coagulopathy": { beginner: "A stretched or tired womb, leftover placenta, a tear, poor clotting" },
    "Myometrium fails to contract and retract (uterine atony)": { beginner: "The womb muscle stays slack" },
    "Spiral arteries of the placental bed stay open": { beginner: "The vessels where the placenta was stay open" },
    "Heavy vaginal bleeding and clots after birth": { beginner: "Heavy bleeding after the birth" },
    "Soft, boggy uterus with a high fundus": { beginner: "The womb feels soft and sits high" },
    "Tachycardia and vasoconstriction hold blood pressure at first": { beginner: "A fast pulse keeps blood pressure up for a while" },
    "Falling fibrinogen and platelets; haemoglobin falls late": { beginner: "Blood tests show clotting materials running out" },
    "Hypovolaemic shock, coagulopathy, hysterectomy, pituitary infarction": { beginner: "Shock, blood that will not clot, loss of the womb" },
  },
  enquiry: {
    opening: "Two women lose the same measured volume after birth; one stops bleeding with the first medicine and the other goes on to a massive haemorrhage.",
    questions: [
      {
        question: "Can an early blood test tell which postpartum bleed is going to become a major one?",
        status: "emerging",
        answer: {
          beginner: "Possibly. The level of one clotting protein, fibrinogen, tends to drop early in the bleeds that turn out to be serious, so measuring it quickly may give a warning.",
          student: "Fibrinogen is high in late pregnancy and is the first clotting factor to fall to a critical level in obstetric bleeding. Observational work links a low fibrinogen early in a PPH with progression to severe haemorrhage, which is why it is requested with the first bloods and why bedside clotting tests are used in some units.",
          advanced: "Whether acting on the result improves outcomes is less clear. Giving fibrinogen to all women with PPH regardless of level has not shown benefit; targeted replacement guided by point-of-care viscoelastic tests is plausible and adopted in some centres, but the evidence that it reduces transfusion or morbidity comes largely from before-and-after service evaluations rather than randomised comparisons.",
        },
        discriminate: "A randomised comparison of test-guided fibrinogen replacement against standard care, with major haemorrhage and transfusion as outcomes, would separate a marker of severity from a treatable cause.",
        limits: "A low fibrinogen may simply reflect how much blood has already been lost; thresholds and devices differ between units.",
        claims: ["OB-PPH-010"],
      },
    ],
  },
  sources: [S.ng235, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-PPH-010", text: "Uterine blood flow at term and haemostasis by myometrial contraction and retraction; the four Ts and their risk factors; clinical signs of atony; compensated shock in the pregnant circulation; early fall in fibrinogen and lag in haemoglobin; complications including Sheehan syndrome; uterine inversion; observational evidence on fibrinogen as a predictor. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-PPH-001", text: "NICE NG235: active management of the third stage lowers PPH risk (10 units intramuscular oxytocin, or oxytocin with ergometrine if risk factors and no contraindication such as severe hypertension or pre-eclampsia; carbetocin at caesarean birth); risk factors include previous PPH over 1,000 mL, placenta accreta spectrum, pre-eclampsia, haemoglobin below 85 g/L and BMI over 35; in PPH call for help, empty the bladder, massage the uterus, give uterotonics and intravenous fluids, assess blood loss and source, consider oxygen at 15 L/minute; choose first- and second-line uterotonics by what was given as prophylaxis (oxytocin with ergometrine, ergometrine, carboprost or oxytocin infusion, then carboprost up to 8 doses or misoprostol 800 micrograms); give tranexamic acid 1 g intravenously over 10 minutes, repeated after 30 minutes if needed; if bleeding continues consider near-patient coagulation testing, blood products, examination under anaesthesia, emptying the uterus and repairing trauma, and balloon tamponade before surgery; no surgical procedure is preferred over another.", source: "nice-ng235", locator: "Recommendations 1.10.6-1.10.19, 1.10.28-1.10.39 (table 12)", review: "unreviewed" },
    { id: "OB-PPH-020", text: "Definitions of primary and secondary PPH and their severity, bloods and crossmatch, examination of placenta and genital tract, secondary PPH investigation and treatment, uterine compression sutures, artery ligation, embolisation, hysterectomy and aftercare. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
