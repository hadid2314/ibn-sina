import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pulmonary embolism. Teaching draft, not clinically reviewed.
 * Investigation and management points are general UK teaching and have not been checked against guidance.
 */
export const pulmonaryEmbolism: TopicPage = {
  slug: "pulmonary-embolism",
  vignette: {
    text:
      "A 54-year-old woman had a total knee replacement nine days ago. This morning she became suddenly breathless walking to the bathroom and has a sharp pain on the right side of her chest when she breathes in. Her heart rate is 112 per minute, respiratory rate 24 per minute and oxygen saturation 91% on air. Her chest is clear on auscultation and her right calf is swollen.",
    question: "Why is she so breathless when her chest sounds clear?",
    reveal:
      "Pulmonary embolism. A clot from the deep veins of the leg has travelled through the right heart and lodged in a pulmonary artery. The lung beyond it is ventilated but not perfused, so gas exchange falls while the airways and air spaces stay clear. With a high clinical probability she needs anticoagulation started and a CT pulmonary angiogram.",
  },
  summary: {
    beginner:
      "A blood clot, usually formed in a leg vein, breaks off and travels to the lungs, where it blocks an artery. Blood cannot reach part of the lung to pick up oxygen, so the person becomes breathless, often with sharp chest pain. A large clot can strain the heart and be fatal. Blood-thinning medicine stops the clot growing while the body dissolves it.",
    student:
      "Pulmonary embolism (PE) is obstruction of the pulmonary arteries, usually by thrombus from a deep vein thrombosis (DVT). Features are sudden breathlessness, pleuritic chest pain, haemoptysis, tachycardia and hypoxia; examination of the chest is often normal. Estimate clinical probability with the two-level Wells score: if PE is likely, arrange CT pulmonary angiography (CTPA) and anticoagulate in the interim if imaging is delayed; if unlikely, a negative D-dimer excludes it. Treat with a direct oral anticoagulant (DOAC) such as apixaban or rivaroxaban for at least three months. PE with haemodynamic instability (massive PE) is treated with systemic thrombolysis.",
    advanced:
      "Mortality is driven by right ventricular failure, not by hypoxia alone: acute rise in pulmonary vascular resistance dilates the thin-walled right ventricle, shifts the septum, underfills the left ventricle and lowers coronary perfusion of the right ventricle. Risk stratification in normotensive patients uses right ventricular strain on imaging and troponin. A minority fail to resolve thrombus and develop chronic thromboembolic pulmonary hypertension.",
  },
  normal: {
    beginner: "All the blood from the body passes through the lungs to collect oxygen. The lung arteries are wide and low-pressure, so the right side of the heart does not need to push hard.",
    student:
      "The pulmonary circulation takes the whole cardiac output at low pressure. Ventilation and perfusion are matched so that blood leaving the lungs is fully oxygenated. Clotting is balanced by natural anticoagulants and fibrinolysis.",
    advanced: "The right ventricle is adapted to volume, not pressure, and tolerates a sudden rise in afterload poorly.",
  },
  keyPoints: [
    "Sudden breathlessness with a clear chest and a risk factor: think PE.",
    "Wells score decides the route: likely goes to CTPA, unlikely goes to D-dimer.",
    "Start anticoagulation while waiting if imaging is delayed.",
    "DOAC for at least three months; longer if unprovoked or risk persists.",
    "Hypotension or shock means massive PE: thrombolysis.",
  ],
  mechanism: [
    {
      id: "virchow",
      kind: "trigger",
      label: "Stasis, vessel injury or hypercoagulability",
      why: {
        beginner: "Blood clots more easily when it moves slowly, when a vein is damaged or when the blood itself is stickier than usual.",
        student: "Virchow's triad. Common risks: recent surgery, immobility, cancer, pregnancy and the puerperium, combined oral contraception or HRT, previous venous thromboembolism, thrombophilia.",
      },
      claims: ["CV-PE-010"],
    },
    {
      id: "dvt",
      kind: "process",
      label: "Thrombus forms in the deep leg or pelvic veins",
      from: [{ id: "virchow", verb: "leads to", type: "causes" }],
      why: {
        beginner: "A clot forms in a deep vein, usually in the leg.",
        student: "Proximal (popliteal and above) thrombus is the usual source. The leg may be swollen and tender, or silent.",
      },
      claims: ["CV-PE-010"],
    },
    {
      id: "embolus",
      kind: "process",
      label: "Clot lodges in a pulmonary artery",
      from: [{ id: "dvt", verb: "breaks off and travels until", type: "causes" }],
      why: {
        beginner: "The clot is carried through the right side of the heart and jams in a lung artery.",
        student: "It passes through the right atrium and ventricle and impacts where the artery is narrower than the clot: a saddle embolus at the bifurcation, or lobar, segmental or subsegmental branches.",
      },
      claims: ["CV-PE-010"],
    },
    {
      id: "vq",
      kind: "process",
      label: "Ventilated lung is not perfused",
      from: [{ id: "embolus", verb: "blocks blood flow, so", type: "causes" }],
      predict: "Air still reaches the affected lung. What would you expect to hear with a stethoscope, and what happens to the blood gases?",
      why: {
        beginner: "Air goes in and out of that part of the lung, but no blood arrives to collect the oxygen.",
        student: "Dead space rises and blood is diverted to other lung units, which become over-perfused relative to ventilation; the net effect is hypoxaemia. Hyperventilation lowers PaCO2.",
      },
      claims: ["CV-PE-010"],
    },
    {
      id: "dysp",
      kind: "symptom",
      label: "Sudden breathlessness, pleuritic pain",
      from: [{ id: "vq", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Breathlessness that comes on quickly. If a patch of lung at the edge is damaged, breathing in hurts and there may be a little blood in the sputum.",
        student: "Peripheral emboli cause pulmonary infarction with pleural irritation, pleuritic pain and haemoptysis; central emboli cause breathlessness, syncope or collapse.",
      },
      claims: ["CV-PE-010"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Hypoxaemia with low PaCO2; tachycardia on ECG",
      from: [{ id: "vq", verb: "is shown by", type: "reveals" }],
      why: "Type 1 respiratory failure with respiratory alkalosis. Sinus tachycardia is the commonest ECG finding; right heart strain patterns (right bundle branch block, T inversion in right chest leads, S1Q3T3) are less common. Blood gases and ECG can be normal.",
      claims: ["CV-PE-010"],
    },
    {
      id: "rv",
      kind: "process",
      label: "Right ventricle strains against the blockage",
      from: [{ id: "embolus", verb: "if large, raises pulmonary resistance so", type: "worsens" }],
      why: {
        beginner: "A big clot is like a dam. The right side of the heart has to push against it and starts to stretch and fail.",
        student: "Mechanical obstruction and vasoconstriction raise afterload; the right ventricle dilates, the septum bows left and left ventricular filling falls. Raised JVP and a raised troponin reflect this.",
      },
      claims: ["CV-PE-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Obstructive shock and cardiac arrest",
      from: [{ id: "rv", verb: "when severe causes", type: "risk" }],
      why: "Falling cardiac output causes hypotension, syncope and pulseless electrical activity. This is massive PE.",
      claims: ["CV-PE-010"],
    },
    {
      id: "cteph",
      kind: "complication",
      label: "Chronic thromboembolic pulmonary hypertension",
      from: [{ id: "embolus", verb: "if it fails to resolve, organises into", type: "risk" }],
      why: "In a small minority the clot becomes fibrous scar in the arteries. Persistent breathlessness months after a PE should prompt assessment.",
      claims: ["CV-PE-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Recent surgery", "Immobility", "Cancer", "Pregnancy and puerperium", "Oestrogen therapy", "Previous DVT or PE", "Thrombophilia", "Long-haul travel"] },
    { label: "Features", items: ["Sudden breathlessness", "Pleuritic chest pain", "Haemoptysis", "Tachycardia", "Hypoxia", "Syncope", "Signs of DVT"] },
    { label: "Tests", items: ["Wells score", "D-dimer", "CTPA", "V/Q scan", "ECG", "Chest X-ray", "Echocardiogram"] },
    { label: "Treatment", items: ["DOAC", "Low molecular weight heparin", "Thrombolysis", "Embolectomy", "Vena cava filter"] },
    { label: "Mimics", items: ["Pneumonia", "Pneumothorax", "Acute coronary syndrome", "Aortic dissection", "Pericarditis", "Anxiety"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden breathlessness", node: "dysp", presents: ["breathlessness"] },
      { text: "Sharp chest pain worse on breathing in", node: "dysp", presents: ["pain-on-inspiration", "chest-pain"] },
      { text: "Coughing up a little blood", node: "dysp", presents: ["haemoptysis"] },
      { text: "Collapse or blackout", node: "shock", presents: ["blackouts-and-faints"] },
      { text: "Painful swollen calf", node: "dvt", presents: ["swollen-limb-s"] },
    ],
    signs: [
      { text: "Tachycardia and tachypnoea, often with a clear chest", node: "vq" },
      { text: "Low oxygen saturation", node: "gas" },
      { text: "Pleural rub; low-grade fever", node: "dysp" },
      { text: "Raised JVP, hypotension, cool peripheries", node: "rv", presents: ["low-blood-pressure", "shock-presentation"] },
    ],
    labs: [
      { text: "Arterial blood gas: low PaO2, low PaCO2", node: "gas" },
      { text: "ECG: sinus tachycardia; sometimes right heart strain", node: "gas" },
      { text: "Chest X-ray usually normal; done to look for other causes", node: "vq" },
      { text: "Raised troponin or BNP with right ventricular strain", node: "rv" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment with the two-level Wells score for PE",
        shows: {
          beginner: "A checklist of clues, such as a swollen leg, fast pulse and recent surgery, that sorts people into likely or unlikely.",
          student: "More than 4 points: PE likely, go to imaging. 4 points or fewer: PE unlikely, measure D-dimer and image only if it is raised.",
        },
        node: "virchow",
        claims: ["CV-PE-001"],
      },
      { test: "ECG, chest X-ray, FBC, renal and liver function, clotting", shows: "Alternative diagnoses and baseline values before anticoagulation.", node: "gas", claims: ["CV-PE-001", "CV-PE-020"] },
      { test: "D-dimer when PE is unlikely (Wells score 4 or fewer)", shows: "The result should be back within 4 hours. Sensitive but not specific: a negative result makes PE unlikely in a low-probability patient; a positive one needs CTPA. An age-adjusted threshold can be considered in people over 50.", node: "dvt", claims: ["CV-PE-001"] },
    ],
    confirmatory: [
      { test: "CT pulmonary angiography (CTPA)", shows: "Filling defects in the pulmonary arteries. Done immediately when PE is likely (Wells above 4), or when the D-dimer is raised.", node: "embolus", claims: ["CV-PE-001"] },
      { test: "Ventilation-perfusion (V/Q) scan", shows: "Perfusion defects with preserved ventilation. Considered instead of CTPA in contrast allergy, severe renal impairment (creatinine clearance below 30 mL/min) or high radiation risk, and often used in pregnancy.", node: "vq", claims: ["CV-PE-001", "CV-PE-020"] },
    ],
    definitive: [
      { test: "Echocardiography in the unstable patient", shows: "Right ventricular dilatation and strain at the bedside when the person is too unwell for CT.", node: "rv", claims: ["CV-PE-020"] },
      { test: "Look for a cause in unprovoked PE", shows: "History, examination and baseline bloods. NICE advises no further tests for cancer unless there are relevant symptoms or signs.", node: "virchow", claims: ["CV-PE-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment, oxygen to target saturation, analgesia", claims: ["CV-PE-020"] },
      { action: "Start interim therapeutic anticoagulation if CTPA or the D-dimer result will be delayed beyond 4 hours", claims: ["CV-PE-001"] },
      { action: "Haemodynamic instability (massive PE): consider systemic thrombolysis and an unfractionated heparin infusion, with senior and critical care input", detail: "Thrombolysis is not offered to people who are haemodynamically stable, even with right ventricular dysfunction.", claims: ["CV-PE-001"] },
    ],
    firstLine: [
      { action: "Apixaban or rivaroxaban for confirmed PE in most people", detail: "If neither suits: low molecular weight heparin (LMWH) for at least 5 days then dabigatran or edoxaban, or LMWH with a vitamin K antagonist such as warfarin until the INR is at least 2.0 on two consecutive readings.", claims: ["CV-PE-001"] },
      { action: "Consider outpatient treatment for low-risk PE using a validated risk tool", claims: ["CV-PE-001"] },
    ],
    definitive: [
      { action: "Anticoagulate for at least three months, then review: consider stopping if the PE was provoked and the factor has gone; consider continuing if unprovoked, weighing bleeding risk", detail: "NICE suggests a validated tool such as HAS-BLED; a score of 4 or more is a reason to discuss stopping.", claims: ["CV-PE-001"] },
      { action: "Choose the anticoagulant with care in active cancer (3 to 6 months, consider a DOAC), triple-positive antiphospholipid syndrome (LMWH then a vitamin K antagonist), severe renal impairment and pregnancy (LMWH)", claims: ["CV-PE-001", "CV-PE-020"] },
    ],
    escalation: [
      { action: "Catheter-directed therapy or surgical embolectomy when thrombolysis is contraindicated or has failed", claims: ["CV-PE-020"] },
      { action: "Inferior vena cava filter only when anticoagulation is contraindicated, or PE recurs on adequate anticoagulation after other steps have been tried", claims: ["CV-PE-001"] },
    ],
  },
  reasoning: [
    { answer: "The whole cardiac output crosses a low-pressure lung circulation matched to ventilation." },
    { answer: "A venous clot embolises and blocks a pulmonary artery." },
    { answer: "Ventilation-perfusion mismatch causes hypoxaemia; a large clot overloads the right ventricle and cardiac output falls." },
    { answer: "Sudden breathlessness, pleuritic pain, haemoptysis, tachycardia and hypoxia with a clear chest, often after surgery or immobility." },
    { answer: "Pneumonia, pneumothorax, acute coronary syndrome, aortic dissection, pericarditis, exacerbation of airways disease, anxiety." },
    { answer: "Hypotension, syncope, a raised JVP or signs of right heart strain point to massive or high-risk PE." },
    { answer: "Estimate probability, confirm with imaging, anticoagulate to stop extension while the body lyses the clot, and thrombolyse when the circulation is failing." },
    { answer: "Haemodynamic instability, pregnancy, renal impairment, cancer, bleeding risk and whether the PE was provoked all change the test or the treatment." },
  ],
  twist: {
    change: "While waiting for her scan the same woman becomes grey and clammy, with a blood pressure of 78/50 mmHg and a raised JVP.",
    consequence: "She now has massive PE with obstructive shock. Anticoagulation alone is too slow: she needs immediate senior help and systemic thrombolysis, with bedside echocardiography if she cannot go to CT.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with a pulmonary embolus is hypoxic although the chest is clear and the chest X-ray is normal.",
      prompt: "What is happening to ventilation and to perfusion?",
      keyPoints: ["Airways and alveoli are unaffected", "Blocked artery: ventilated but unperfused lung (dead space)", "Blood diverted to other units, lowering their ventilation-perfusion ratio", "Hypoxaemia with low PaCO2 from hyperventilation"],
      model: "The embolus blocks blood flow, not air flow, so there is nothing to hear and little to see on a plain film. The affected lung is ventilated but not perfused, and the diverted blood over-perfuses the remaining lung relative to its ventilation, which lowers arterial oxygen. The patient hyperventilates, so PaCO2 is low.",
      rule: "Clear chest plus hypoxia: think perfusion.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman two weeks after a caesarean section has sudden pleuritic chest pain, a heart rate of 115 per minute and saturation of 93% on air. Chest examination and chest X-ray are normal.",
      prompt: "What is the most likely diagnosis?",
      keyPoints: ["Puerperium is a high-risk period", "Sudden pleuritic pain", "Tachycardia and hypoxia", "Normal chest findings"],
      model: "Pulmonary embolism. The weeks after delivery carry a high risk of venous thromboembolism, and the combination of sudden pleuritic pain, tachycardia and hypoxia with a normal chest is typical.",
      answerLabel: "Pulmonary embolism",
      rule: "Postpartum and breathless: exclude PE.",
    },
    q3: {
      kind: "investigation",
      stem: "A 60-year-old man with active lung cancer has sudden breathlessness, haemoptysis and a heart rate of 110 per minute. His two-level Wells score is above 4. He is haemodynamically stable and renal function is normal.",
      lead: "Which is the most appropriate next investigation?",
      options: [
        { text: "CT pulmonary angiography", why: "Correct. PE is likely, so go straight to imaging." },
        { text: "D-dimer", why: "Used when PE is unlikely; it adds nothing when probability is high and is often raised in cancer.", errorType: "sequencing" },
        { text: "Leg vein ultrasound only", why: "A normal scan does not exclude PE.", errorType: "application" },
        { text: "Echocardiography", why: "For the unstable patient who cannot go to CT.", errorType: "application" },
        { text: "Repeat chest X-ray in 24 hours", why: "A plain film cannot confirm or exclude PE and delay is unsafe.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Wells above 4 means PE likely: image, and anticoagulate in the interim if there is a delay.",
      rule: "Likely: scan. Unlikely: D-dimer.",
    },
    q4: {
      kind: "management",
      stem: "A 70-year-old woman with CTPA-confirmed PE has a blood pressure of 76/48 mmHg that has not responded to initial resuscitation. She has no contraindication to any treatment.",
      lead: "Which is the most appropriate treatment?",
      options: [
        { text: "Systemic thrombolysis", why: "Correct. Haemodynamic instability defines massive PE, where rapid clot lysis is needed.", },
        { text: "Apixaban alone", why: "Right for stable PE; too slow to relieve obstruction in shock.", errorType: "threshold" },
        { text: "Inferior vena cava filter", why: "Prevents further emboli but does nothing for the clot already in the lungs.", errorType: "mechanism" },
        { text: "Large-volume intravenous fluid", why: "Over-distends a failing right ventricle and can worsen output.", errorType: "mechanism" },
        { text: "Aspirin", why: "Antiplatelets do not treat venous thromboembolism.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Shock from PE is obstructive; the treatment is to remove the obstruction.",
      rule: "PE with shock: thrombolyse.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A tall 22-year-old man has sudden right-sided pleuritic chest pain and breathlessness. Breath sounds are reduced and the percussion note is hyper-resonant on the right. He has no risk factors for thrombosis.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Pneumothorax", why: "Correct. Unilateral reduced breath sounds with hyper-resonance point to air in the pleural space." },
        { text: "Pulmonary embolism", why: "Chest examination is usually normal and he has no risk factors.", errorType: "discrimination" },
        { text: "Pneumonia", why: "Would give fever, a dull percussion note and bronchial breathing.", errorType: "discrimination" },
        { text: "Pericarditis", why: "Central pain eased by sitting forward, with normal lung signs.", errorType: "reading" },
        { text: "Musculoskeletal chest pain", why: "Does not change breath sounds or percussion.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Abnormal focal chest signs make PE less likely and suggest a pleural or parenchymal cause.",
      rule: "PE: the chest is usually clear.",
    },
  },
  levels: {
    "Stasis, vessel injury or hypercoagulability": { beginner: "Slow flow, a damaged vein or sticky blood" },
    "Thrombus forms in the deep leg or pelvic veins": { beginner: "A clot forms in a deep leg vein" },
    "Clot lodges in a pulmonary artery": { beginner: "The clot travels and blocks a lung artery" },
    "Ventilated lung is not perfused": { beginner: "Air reaches the lung but blood does not" },
    "Sudden breathlessness, pleuritic pain": { beginner: "Sudden breathlessness and sharp chest pain" },
    "Hypoxaemia with low PaCO2; tachycardia on ECG": { beginner: "Low oxygen and a fast heart on tests" },
    "Right ventricle strains against the blockage": { beginner: "The right side of the heart struggles" },
    "Obstructive shock and cardiac arrest": { beginner: "Blood pressure collapses" },
    "Chronic thromboembolic pulmonary hypertension": { beginner: "Old clot scars the lung arteries" },
  },
  enquiry: {
    opening: "The lung receives two blood supplies, which may explain why most emboli do not kill the tissue they block.",
    questions: [
      {
        question: "Why do most pulmonary emboli not cause lung infarction?",
        status: "established",
        answer: {
          beginner: "Lung tissue also gets oxygen from a second, smaller set of arteries and directly from the air, so blocking one supply does not usually kill it.",
          student: "Lung parenchyma is supplied by the bronchial arteries and by diffusion from alveolar gas as well as by the pulmonary arteries. Infarction occurs mainly with small peripheral emboli, where collateral supply is poorest, and gives pleuritic pain and haemoptysis.",
          advanced: "Infarction is commoner when bronchial flow or pulmonary venous drainage is compromised, as in left heart failure. This is why a small peripheral embolus may hurt more than a large central one, while the large one is the greater threat to the circulation.",
        },
        discriminate: "Pleuritic pain and haemoptysis suggest a peripheral embolus with infarction; syncope and hypotension without pain suggest a central one.",
        limits: "The proportion of emboli that infarct varies between series and depends on how infarction is defined on imaging.",
        claims: ["CV-PE-010"],
      },
    ],
  },
  sources: [S.ng158, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-PE-010", text: "Virchow's triad and risk factors, embolisation from deep veins, ventilation-perfusion mismatch and blood gas findings, ECG changes, pulmonary infarction and the dual blood supply of the lung, right ventricular failure and obstructive shock in massive PE, and chronic thromboembolic pulmonary hypertension. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-PE-001", text: "Two-level Wells score (PE likely above 4); CTPA immediately if likely; D-dimer within 4 hours if unlikely, with an age-adjusted threshold considered over 50; V/Q SPECT if contrast allergy, creatinine clearance below 30 mL/min or high radiation risk; interim anticoagulation if tests are delayed beyond 4 hours; no further cancer tests without symptoms or signs; apixaban or rivaroxaban first, else LMWH then dabigatran or edoxaban, or LMWH with a vitamin K antagonist; outpatient care for low-risk PE; thrombolysis and unfractionated heparin only with haemodynamic instability; at least 3 months then review; cancer and antiphospholipid syndrome choices; vena cava filters in limited cases.", source: "nice-ng158", locator: "Recommendations 1.1.1 to 1.9.5 (diagnosis, treatment, duration, cancer, antiphospholipid syndrome, filters)", review: "unreviewed" },
    { id: "CV-PE-020", text: "ECG and echocardiography in the unstable patient; oxygen and analgesia; LMWH and V/Q scanning in pregnancy; catheter-directed therapy or surgical embolectomy. Not in NICE NG158 and not yet checked against other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
