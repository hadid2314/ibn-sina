import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Venous thromboembolism in pregnancy and the puerperium. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass. Risk assessment thresholds, imaging pathway, durations
 * of treatment and prophylaxis, and timings around regional anaesthesia are not yet checked against NICE,
 * RCOG or other UK guidance. No doses are given.
 */
export const venousThromboembolismVteInPregnancyAndPuerperium: TopicPage = {
  slug: "venous-thromboembolism-vte-in-pregnancy-and-puerperium",
  vignette: {
    text:
      "Eight days after an emergency caesarean section, a 38-year-old woman with a body mass index of 36 kg/m² calls her midwife because her whole left leg has become swollen and aching and she has pain in her left groin. This morning she became breathless climbing the stairs and has a sharp pain in the right side of her chest when she breathes in. Pulse 112 per minute, oxygen saturation 93% on air.",
    question: "Why is the risk highest in the days after birth, and why the left leg?",
    reveal:
      "Deep vein thrombosis with pulmonary embolism. Pregnancy makes blood clot more readily to protect against bleeding at birth, slows the flow in the leg veins, and delivery (especially by operation) injures pelvic veins; all three are at their worst just after the birth. The left leg is affected most often because the left iliac vein is crossed and compressed by the right iliac artery. She needs treatment-dose low molecular weight heparin now, before imaging confirms the diagnosis.",
  },
  summary: {
    beginner:
      "Pregnancy makes the blood clot more easily, which helps stop bleeding at birth but also makes clots in the leg veins more likely. A clot can break off and lodge in the lungs, which can be fatal. The risk lasts through pregnancy and is highest in the weeks after the birth. Women at higher risk are given daily heparin injections to prevent clots, and a suspected clot is treated straight away while tests are arranged.",
    student:
      "Venous thromboembolism (VTE) means deep vein thrombosis (DVT) and pulmonary embolism (PE). Pregnancy raises the risk several-fold through all three parts of Virchow's triad, and the risk peaks in the puerperium (the six weeks after birth). PE remains a leading direct cause of maternal death in the UK. Every woman has a documented risk assessment at booking, on any hospital admission and again after birth; those above the threshold receive low molecular weight heparin (LMWH), which does not cross the placenta. Symptoms overlap with normal pregnancy, D-dimer is unhelpful, and clinical scores are not validated, so the threshold for imaging is low: compression duplex ultrasound for a suspected DVT; for a suspected PE, ECG and chest radiograph, then duplex if there are leg signs, otherwise ventilation-perfusion (V/Q) scan or CT pulmonary angiography (CTPA). Start treatment-dose LMWH on suspicion. Treatment continues for the rest of pregnancy and at least six weeks after birth, and at least three months in total. Warfarin is teratogenic and direct oral anticoagulants (DOACs) are avoided in pregnancy and breastfeeding; LMWH and warfarin are compatible with breastfeeding.",
    advanced:
      "DVT in pregnancy is more often proximal and iliofemoral than in the non-pregnant population, so it may present with buttock, groin or lower abdominal pain and whole-leg swelling, and an isolated iliac thrombus can be missed by a standard leg scan. The relative risk per day is far higher postpartum than antenatally, but because pregnancy lasts longer, events are spread across both. Risk scores are built from observational risk factors with limited trial evidence for the thresholds at which prophylaxis gives net benefit. Imaging choice trades maternal breast dose (higher with CTPA) against fetal dose (slightly higher with V/Q); both are small.",
  },
  normal: {
    beginner: "Blood in the leg veins is pushed back to the heart by the calf muscles. Clotting is kept in balance: enough to seal an injury, not enough to block a healthy vein.",
    student:
      "Venous return depends on the calf muscle pump, valves and low downstream pressure. Clot formation is balanced by natural anticoagulants (antithrombin, protein C and protein S) and fibrinolysis. Pregnancy deliberately shifts this balance towards clotting in preparation for placental separation.",
    advanced: "In pregnancy fibrinogen, factor VIII and von Willebrand factor rise, free protein S falls, resistance to activated protein C increases and placental plasminogen activator inhibitors reduce fibrinolysis. These changes take weeks after birth to reverse.",
  },
  keyPoints: [
    "Pregnancy is prothrombotic; the puerperium is the highest-risk time.",
    "Assess VTE risk at booking, at every admission and after birth; LMWH for those at higher risk.",
    "Suspected VTE: start treatment-dose LMWH first, image next. D-dimer does not help.",
    "Leg signs with chest symptoms: duplex ultrasound first; a positive scan avoids chest radiation.",
    "LMWH throughout pregnancy; no warfarin or DOACs in pregnancy. Treat until at least six weeks after birth and three months in total.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Pregnancy plus added risks: previous VTE, thrombophilia, obesity, age, caesarean, immobility",
      why: {
        beginner: "Pregnancy alone raises the chance of a clot. Being heavier, older, less mobile, having an operation or having had a clot before raises it further.",
        student: "Pre-existing: previous VTE, thrombophilia, obesity, age over 35, high parity, smoking, varicose veins, medical comorbidity. Obstetric: multiple pregnancy, pre-eclampsia, caesarean section, prolonged labour, postpartum haemorrhage. Transient: hyperemesis and dehydration, ovarian hyperstimulation, infection, immobility, long-distance travel, surgery.",
      },
      claims: ["OB-VTE-010"],
    },
    {
      id: "hyper",
      kind: "process",
      label: "Hypercoagulable blood: more clotting factors, less protein S, less fibrinolysis",
      from: [{ id: "risk", verb: "shifts haemostasis towards", type: "causes" }],
      why: {
        beginner: "The body prepares for the bleeding of childbirth by making the blood readier to clot.",
        student: "Raised fibrinogen, factor VIII and von Willebrand factor; reduced free protein S; acquired activated protein C resistance; reduced fibrinolysis. Present from the first trimester and persisting for weeks postpartum.",
      },
      claims: ["OB-VTE-010"],
    },
    {
      id: "stasis",
      kind: "process",
      label: "Venous stasis and vessel injury in the legs and pelvis",
      from: [{ id: "risk", verb: "through progesterone, the gravid uterus and delivery causes", type: "causes" }],
      predict: "The right common iliac artery crosses in front of the left common iliac vein. Which leg would you expect to be affected more often?",
      why: {
        beginner: "Pregnancy hormones relax the veins and the growing womb presses on the big veins in the pelvis, so blood pools in the legs. Birth, especially by operation, bruises the pelvic veins.",
        student: "Progesterone-mediated venodilatation and compression of the iliac veins and inferior vena cava slow flow, more on the left where the right common iliac artery crosses the left common iliac vein. Delivery and pelvic surgery add endothelial injury.",
      },
      claims: ["OB-VTE-010"],
    },
    {
      id: "dvt",
      kind: "process",
      label: "Thrombus forms in the deep veins, often left iliofemoral",
      from: [
        { id: "hyper", verb: "together with stasis leads to", type: "causes" },
        { id: "stasis", verb: "allows", type: "causes" },
      ],
      why: {
        beginner: "A clot forms in a deep vein of the leg or pelvis and blocks the blood draining from the leg.",
        student: "Most pregnancy DVTs are left-sided and proximal. A proximal clot is larger and more likely to embolise than a calf clot.",
      },
      claims: ["OB-VTE-010"],
    },
    {
      id: "leg",
      kind: "symptom",
      label: "Painful, swollen leg; groin, buttock or lower abdominal pain",
      from: [{ id: "dvt", verb: "obstructs venous return, causing", type: "causes" }],
      why: {
        beginner: "Blood cannot drain, so the leg swells, aches and feels warm. A clot high in the pelvis can cause pain in the groin or lower tummy.",
        student: "Unilateral swelling, pain, warmth and tenderness; whole-leg swelling with iliofemoral clot. Mild bilateral ankle oedema is normal in pregnancy, so asymmetry matters.",
      },
      claims: ["OB-VTE-010"],
    },
    {
      id: "pe",
      kind: "process",
      label: "Embolus lodges in the pulmonary arteries",
      from: [{ id: "dvt", verb: "can break off, so", type: "risk" }],
      why: {
        beginner: "Part of the clot travels through the heart and jams in the arteries of the lungs.",
        student: "Perfusion is lost to ventilated lung (dead space and V/Q mismatch), pulmonary vascular resistance rises and the right ventricle is strained.",
      },
      claims: ["OB-VTE-010"],
    },
    {
      id: "chest",
      kind: "symptom",
      label: "Breathlessness, pleuritic chest pain, tachycardia, hypoxia",
      from: [{ id: "pe", verb: "causes", type: "causes" }],
      why: {
        beginner: "She becomes short of breath, with a sharp pain on breathing in, a fast pulse and sometimes coughing up blood or fainting.",
        student: "Sudden or progressive dyspnoea, pleuritic pain, haemoptysis, tachycardia, tachypnoea, low saturations, syncope. Breathlessness is common in normal pregnancy, but pleuritic pain, hypoxia and tachycardia at rest are not.",
      },
      claims: ["OB-VTE-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Non-compressible vein on duplex; perfusion defect on V/Q or filling defect on CTPA",
      from: [
        { id: "dvt", verb: "is shown by", type: "reveals" },
        { id: "pe", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "An ultrasound of the leg shows a vein that will not squash flat because a clot is in it. Lung scans show the part of the lung with no blood flow.",
        student: "D-dimer rises through normal pregnancy and is not used. Chest radiograph is usually normal and excludes other causes; ECG may show sinus tachycardia or right heart strain. Imaging is the diagnostic test.",
      },
      claims: ["OB-VTE-020"],
    },
    {
      id: "collapse",
      kind: "complication",
      label: "Massive PE with collapse and maternal death; post-thrombotic syndrome",
      from: [
        { id: "pe", verb: "if large causes", type: "risk" },
        { id: "dvt", verb: "damages valves, later causing", type: "risk" },
      ],
      why: {
        beginner: "A large clot can stop blood passing through the lungs, causing collapse and death. A damaged leg vein can leave long-term swelling and aching.",
        student: "Obstructive shock and cardiac arrest from acute right ventricular failure. Later: post-thrombotic syndrome (chronic swelling, pain, skin change, ulceration), recurrence in future pregnancies and, rarely, chronic thromboembolic pulmonary hypertension.",
      },
      claims: ["OB-VTE-010"],
    },
  ],
  mindMap: [
    { label: "Virchow's triad in pregnancy", items: ["Hypercoagulability", "Venous stasis", "Endothelial injury at birth"] },
    { label: "Pre-existing risks", items: ["Previous VTE", "Thrombophilia", "Obesity", "Age over 35", "High parity", "Smoking", "Varicose veins", "Medical comorbidity"] },
    { label: "Obstetric and transient risks", items: ["Caesarean section", "Pre-eclampsia", "Multiple pregnancy", "Postpartum haemorrhage", "Hyperemesis and dehydration", "Ovarian hyperstimulation", "Infection", "Immobility and travel"] },
    { label: "Diagnosis", items: ["Compression duplex ultrasound", "ECG and chest radiograph", "V/Q scan", "CTPA", "D-dimer not useful"] },
    { label: "Anticoagulants", items: ["LMWH: safe in pregnancy and breastfeeding", "Warfarin: teratogenic, usable when breastfeeding", "DOACs: avoid in pregnancy and breastfeeding", "Unfractionated heparin: massive PE or around delivery"] },
    { label: "Prevention", items: ["Risk assessment at booking, admission and after birth", "Mobilisation and hydration", "LMWH prophylaxis", "Compression stockings where LMWH is contraindicated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Unilateral leg pain and swelling, usually the left", node: "leg", presents: ["swollen-limb-s", "peripheral-oedema-and-ankle-swelling"], claims: ["OB-VTE-010"] },
      { text: "Groin, buttock, back or lower abdominal pain with an iliac vein thrombus", node: "leg" },
      { text: "Breathlessness, pleuritic chest pain, haemoptysis", node: "chest", presents: ["breathlessness", "pain-on-inspiration", "chest-pain", "haemoptysis"] },
      { text: "Faintness or collapse", node: "collapse", presents: ["blackouts-and-faints"] },
    ],
    signs: [
      { text: "Swollen, warm, tender leg with a difference in circumference; whole-leg swelling if proximal", node: "leg" },
      { text: "Tachycardia, tachypnoea, low oxygen saturation, sometimes low-grade fever", node: "chest", presents: ["palpitations"] },
      { text: "Raised jugular venous pressure, hypotension and shock in massive PE", node: "collapse", presents: ["shock-presentation", "cardiorespiratory-arrest"] },
    ],
    labs: [
      { text: "D-dimer raised in normal pregnancy: not used to exclude VTE", node: "imaging", claims: ["OB-VTE-020"] },
      { text: "ECG: sinus tachycardia, sometimes right heart strain; chest radiograph often normal", node: "imaging" },
      { text: "Arterial blood gas may show hypoxaemia", node: "chest" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment, observations, ECG and chest radiograph (for chest symptoms)",
        shows: {
          beginner: "How unwell she is, and whether something else such as a chest infection explains the symptoms.",
          student: "Severity and alternative diagnoses. Clinical prediction scores and D-dimer are not validated in pregnancy, so suspicion alone triggers treatment and imaging.",
        },
        node: "chest",
        claims: ["OB-VTE-020"],
      },
      { test: "Full blood count, coagulation screen, urea and electrolytes, liver function before anticoagulation", shows: "Baseline platelets, clotting and renal function for safe LMWH use.", node: "hyper", claims: ["OB-VTE-020"] },
    ],
    confirmatory: [
      { test: "Compression duplex ultrasound of the leg veins", shows: "A non-compressible vein confirms DVT. If negative but suspicion remains high, repeat the scan after some days or image the iliac veins.", node: "imaging", claims: ["OB-VTE-020"] },
      { test: "Suspected PE with leg signs: duplex ultrasound first", shows: "A confirmed DVT gives the diagnosis and the same treatment, sparing mother and fetus chest imaging radiation.", node: "imaging", claims: ["OB-VTE-020"] },
    ],
    definitive: [
      { test: "V/Q scan or CTPA when there are no leg signs or the duplex is negative", shows: "Perfusion or filling defects. CTPA is preferred if the chest radiograph is abnormal; it gives a higher radiation dose to maternal breast tissue, and V/Q a slightly higher dose to the fetus. Both risks are small and are discussed with the woman.", node: "imaging", claims: ["OB-VTE-020"] },
      { test: "Echocardiography in a collapsed woman", shows: "Right ventricular strain supporting massive PE at the bedside when she is too unstable to scan.", node: "collapse", claims: ["OB-VTE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected DVT or PE: start treatment-dose LMWH immediately and continue until the diagnosis is excluded by imaging, unless anticoagulation is strongly contraindicated", claims: ["OB-VTE-020"] },
      { action: "Collapse: ABCDE and emergency call to obstetric, medical and anaesthetic teams; left uterine displacement; in cardiac arrest from about 20 weeks, standard resuscitation with perimortem caesarean started by four minutes and completed by five if circulation has not returned", claims: ["OB-VTE-020"] },
    ],
    firstLine: [
      { action: "Confirmed VTE: LMWH dosed by weight, continued for the rest of pregnancy and until at least six weeks after birth, and for at least three months in total", claims: ["OB-VTE-020"] },
      { action: "Leg elevation and a graduated compression stocking for a swollen leg; keep mobile", claims: ["OB-VTE-020"] },
      { action: "Avoid warfarin and DOACs in pregnancy. After birth LMWH or warfarin may be used, both compatible with breastfeeding", claims: ["OB-VTE-020"] },
    ],
    definitive: [
      { action: "Plan the birth with obstetric, anaesthetic and haematology teams: advise her to omit further LMWH once labour starts or bleeding occurs; leave the required interval after the last dose before regional anaesthesia (longer after a treatment dose than a prophylactic one); restart after birth when bleeding risk allows", claims: ["OB-VTE-020"] },
      { action: "Prevention: documented risk assessment at booking, on admission, when circumstances change and after birth. Antenatal LMWH for women at high risk (such as most with previous VTE), starting earlier the more risk factors there are; postnatal LMWH for at least 10 days at intermediate risk and six weeks at high risk", claims: ["OB-VTE-001", "OB-VTE-020"] },
    ],
    escalation: [
      { action: "Massive life-threatening PE: immediate multidisciplinary resuscitation team; intravenous unfractionated heparin, with thrombolysis, catheter-directed treatment or surgical embolectomy considered case by case", claims: ["OB-VTE-020"] },
      { action: "Refer to an obstetric haematology or medicine clinic; thrombophilia testing where it would change management; advise on avoiding oestrogen-containing contraception and on prophylaxis in future pregnancies", claims: ["OB-VTE-020"] },
    ],
  },
  reasoning: [
    { answer: "Venous flow is kept moving by the calf pump and clotting is restrained by natural anticoagulants and fibrinolysis." },
    { answer: "Pregnancy tilts all three parts of Virchow's triad: more clotting factors and less inhibition, pooling in leg and pelvic veins, and vessel injury at birth." },
    { answer: "Thrombus forms in the deep veins, typically proximal and left-sided, and can embolise to the lungs, straining the right heart." },
    { answer: "A swollen painful leg or groin pain; breathlessness, pleuritic pain and tachycardia; or sudden collapse, during pregnancy or in the weeks after birth." },
    { answer: "Leg: physiological oedema, cellulitis, muscle strain, ruptured Baker's cyst. Chest: physiological breathlessness, pneumonia, asthma, peripartum cardiomyopathy, aortic dissection, amniotic fluid embolism." },
    { answer: "Hypoxia, tachycardia at rest, syncope, hypotension, or whole-leg swelling. PE is a leading direct cause of maternal death and warning symptoms are easy to dismiss as normal pregnancy." },
    { answer: "Treat on suspicion with LMWH, confirm with imaging chosen to minimise radiation, continue through pregnancy and the puerperium, and plan anticoagulation around the birth. Prevent by repeated risk assessment." },
    { answer: "A positive leg scan removes the need for chest imaging; collapse moves to resuscitation and consideration of thrombolysis; approaching labour changes the timing of doses; after birth warfarin becomes an option." },
  ],
  twist: {
    change: "The same symptoms occur at 12 weeks of pregnancy in a woman admitted with severe vomiting, and her duplex ultrasound of the leg is negative.",
    consequence: "Dehydration and immobility make VTE plausible even this early. A negative leg scan does not exclude PE: she stays on treatment-dose LMWH and has a chest radiograph followed by V/Q or CTPA, after discussion of the small radiation risks. Anticoagulation, if confirmed, would continue for the remaining months of pregnancy and six weeks beyond.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Use Virchow's triad to explain why the risk of venous thromboembolism is raised in pregnancy and highest after birth.",
      prompt: "Give one pregnancy change for each limb of the triad.",
      keyPoints: ["Hypercoagulability: raised fibrinogen and factor VIII, reduced protein S, reduced fibrinolysis", "Stasis: progesterone venodilatation and compression of iliac veins by the uterus", "Endothelial injury: delivery and pelvic surgery", "Changes persist for weeks postpartum while injury and immobility are added"],
      model: "Pregnancy raises clotting factors, lowers free protein S and suppresses fibrinolysis, making blood hypercoagulable. Progesterone dilates veins and the uterus compresses the iliac veins, especially the left, causing stasis. Birth, and caesarean section in particular, injures pelvic vessels. After birth the clotting changes have not yet reversed, vessel injury is fresh and mobility is often reduced, so the daily risk is at its highest.",
      rule: "All three limbs of Virchow's triad, worst just after birth.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 30 weeks has three days of aching in her left buttock and groin, and her whole left leg is now visibly larger than the right. She is not breathless.",
      prompt: "What is the likely diagnosis and what are the first two actions?",
      keyPoints: ["Whole-leg swelling with groin pain", "Iliofemoral DVT", "Start treatment-dose LMWH", "Compression duplex ultrasound"],
      model: "A proximal (iliofemoral) deep vein thrombosis. Start treatment-dose LMWH and arrange compression duplex ultrasound, asking for the iliac veins to be assessed.",
      answerLabel: "Iliofemoral deep vein thrombosis",
      rule: "Groin pain plus a big left leg in pregnancy: proximal DVT.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman at 28 weeks has pleuritic chest pain and breathlessness. Her left calf is swollen and tender. ECG shows sinus tachycardia and the chest radiograph is normal. LMWH has been started.",
      lead: "Which investigation should be done next?",
      options: [
        { text: "Compression duplex ultrasound of the leg", why: "Correct. A confirmed DVT establishes VTE and its treatment without chest radiation." },
        { text: "D-dimer", why: "Raised in normal pregnancy; cannot confirm or exclude VTE here.", errorType: "knowledge" },
        { text: "CT pulmonary angiography", why: "Needed only if the leg scan is negative; exposes maternal breast tissue to radiation.", errorType: "sequencing" },
        { text: "V/Q scan", why: "Also reserved for when the duplex is negative or there are no leg signs.", errorType: "sequencing" },
        { text: "Thrombophilia screen", why: "Does not diagnose acute VTE and is unreliable in pregnancy and during an acute clot.", errorType: "application" },
      ],
      correct: 0,
      explanation: "With leg signs, image the leg first. Treatment for DVT and PE is the same.",
      rule: "Leg signs: scan the leg first.",
    },
    q4: {
      kind: "management",
      stem: "A woman at 20 weeks has a confirmed proximal DVT. She asks which blood thinner she will take and for how long.",
      lead: "Which answer is correct?",
      options: [
        { text: "LMWH for the rest of pregnancy and at least six weeks after birth", why: "Correct. LMWH does not cross the placenta; total treatment is at least three months." },
        { text: "Warfarin until delivery", why: "Crosses the placenta and is teratogenic, with a risk of fetal bleeding.", errorType: "knowledge" },
        { text: "A direct oral anticoagulant for three months", why: "DOACs are avoided in pregnancy and breastfeeding.", errorType: "knowledge" },
        { text: "LMWH for six weeks only, then stop", why: "The prothrombotic state continues until after the puerperium.", errorType: "threshold" },
        { text: "Aspirin and compression stockings", why: "Not treatment for established thrombosis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Treatment covers the whole period of raised risk: the remainder of pregnancy and the puerperium.",
      rule: "LMWH to the end of pregnancy plus six weeks.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A healthy woman at 34 weeks reports gradually increasing breathlessness on exertion over two months. She has mild swelling of both ankles. Pulse 86 per minute, saturation 98% on air and unchanged on walking, chest clear.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Physiological breathlessness of pregnancy", why: "Correct. Gradual onset, normal observations and symmetrical mild oedema are reassuring." },
        { text: "Pulmonary embolism", why: "Would be expected to cause tachycardia, hypoxia or pleuritic pain; not excluded for ever, but unlikely on these findings.", errorType: "discrimination" },
        { text: "Bilateral deep vein thrombosis", why: "Mild symmetrical ankle oedema is common in late pregnancy.", errorType: "reading" },
        { text: "Peripartum cardiomyopathy", why: "Would give orthopnoea, tachycardia and signs of heart failure.", errorType: "discrimination" },
        { text: "Pneumonia", why: "No fever, cough or chest signs.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The skill is separating normal pregnancy from disease: sudden onset, pleuritic pain, resting tachycardia, hypoxia or a unilateral leg change the answer.",
      rule: "Normal observations and symmetry reassure; asymmetry and hypoxia do not.",
    },
  },
  levels: {
    "Pregnancy plus added risks: previous VTE, thrombophilia, obesity, age, caesarean, immobility": { beginner: "Pregnancy, plus weight, age, an operation or a past clot" },
    "Hypercoagulable blood: more clotting factors, less protein S, less fibrinolysis": { beginner: "The blood clots more readily" },
    "Venous stasis and vessel injury in the legs and pelvis": { beginner: "Blood pools in the leg veins; birth bruises the veins" },
    "Thrombus forms in the deep veins, often left iliofemoral": { beginner: "A clot forms in a deep leg vein, usually the left" },
    "Painful, swollen leg; groin, buttock or lower abdominal pain": { beginner: "A sore, swollen leg" },
    "Embolus lodges in the pulmonary arteries": { beginner: "Part of the clot travels to the lungs" },
    "Breathlessness, pleuritic chest pain, tachycardia, hypoxia": { beginner: "Short of breath, sharp chest pain, fast pulse" },
    "Non-compressible vein on duplex; perfusion defect on V/Q or filling defect on CTPA": { beginner: "Scans show the clot" },
    "Massive PE with collapse and maternal death; post-thrombotic syndrome": { beginner: "A big clot can cause collapse; the leg can stay swollen" },
  },
  enquiry: {
    opening: "Thousands of pregnant and newly delivered women inject heparin every day to prevent a clot, on the strength of risk scores rather than trials.",
    questions: [
      {
        question: "Which women actually benefit from preventive heparin in pregnancy and after birth?",
        status: "debated",
        answer: {
          beginner: "We know who is at higher risk, such as women who have had a clot before. For women with a few smaller risk factors it is less clear that the injections prevent enough clots to be worth the bruising, cost and small bleeding risk.",
          student: "Risk factors come from observational studies, and scoring systems add them up to a threshold for LMWH. There is reasonable agreement about women with previous VTE or high-risk thrombophilia. For the much larger group at intermediate risk, particularly after birth, the size of benefit is uncertain because VTE is rare in absolute terms and randomised trials of prophylaxis have been small.",
          advanced: "The absolute risk reduction from prophylaxis in lower-risk groups may be small enough that numbers needed to treat run into the hundreds or more, while harms (wound haematoma, bleeding, delayed regional anaesthesia) are real though uncommon. Different national guidelines set different thresholds from the same evidence. Adequately powered trials are difficult because of the low event rate; this is a question where practice runs ahead of proof.",
        },
        discriminate: "A large randomised trial of postnatal LMWH against no LMWH in women at intermediate risk, with symptomatic VTE and bleeding as outcomes, would show whether the threshold is in the right place.",
        limits: "Observational risk estimates are confounded, risk factors interact, and adherence to daily injections outside hospital is poorly measured.",
        claims: ["OB-VTE-010", "OB-VTE-020"],
      },
    ],
  },
  sources: [S.ng89, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-VTE-010", text: "Normal venous return and control of coagulation; pregnancy changes in clotting factors, protein S, activated protein C resistance and fibrinolysis; venous stasis and left iliac vein compression; endothelial injury at birth; predominance of left-sided proximal DVT; clinical features of DVT and PE and their overlap with normal pregnancy; pathophysiology of PE and right heart strain; complications; risk factors; PE as a leading direct cause of maternal death; limited trial evidence for prophylaxis thresholds. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-VTE-001", text: "Assess VTE and bleeding risk in all women admitted to hospital or a midwife-led unit who are pregnant or gave birth, miscarried or had a termination in the past 6 weeks, using a published tool (most commonly the RCOG tool). Consider LMWH when VTE risk outweighs bleeding risk; do not offer prophylaxis to women admitted in active labour and stop pharmacological prophylaxis in labour. In pregnancy start LMWH within 14 hours of the risk assessment; after birth, miscarriage or termination start 4 to 8 hours after the event and continue for at least 7 days. Consider adding intermittent pneumatic compression (stockings if contraindicated) when mobility is significantly reduced for 3 or more days after surgery, including caesarean section.", source: "nice-ng89", locator: "Recommendations 1.1.9 and 1.16.1 to 1.16.6 (hospital admissions only)", review: "unreviewed" },
    { id: "OB-VTE-020", text: "Risk assessment at booking, admission and after birth with LMWH prophylaxis by risk (postnatal at least 10 days at intermediate risk, six weeks at high risk); D-dimer and clinical scores not used in pregnancy; baseline bloods; treatment-dose LMWH on suspicion; duplex ultrasound first when leg signs are present, otherwise chest radiograph then V/Q or CTPA with counselling on radiation; treatment for the remainder of pregnancy and at least six weeks postnatally and three months in total; avoidance of warfarin and DOACs in pregnancy and of DOACs in breastfeeding; planning of doses around labour and regional anaesthesia; management of massive PE with unfractionated heparin and consideration of thrombolysis; maternal cardiac arrest with uterine displacement and perimortem caesarean by five minutes; follow-up and contraception advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
