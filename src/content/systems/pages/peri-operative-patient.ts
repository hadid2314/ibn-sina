import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Peri-operative patient: pre-operative assessment and preparation built as a decision pathway (the stress of surgery
 * and anaesthesia, fitness and risk assessment, optimisation of comorbidities and medicines, fasting, consent and
 * venous thromboembolism prevention). Teaching draft, not clinically reviewed. Investigation and management points
 * come from general UK teaching and have not yet been checked against UK guidance.
 */
export const periOperativePatient: TopicPage = {
  slug: "peri-operative-patient",
  vignette: {
    text:
      "A 68-year-old man attends the pre-operative assessment clinic before a planned hip replacement. He has type 2 diabetes treated with metformin and an SGLT2 inhibitor, atrial fibrillation on a direct oral anticoagulant, and takes prednisolone for polymyalgia rheumatica. He gets breathless climbing one flight of stairs. His blood pressure is 148/86 mmHg and his haemoglobin is low.",
    question: "What must be assessed and planned before he goes to theatre?",
    reveal:
      "Pre-operative assessment looks at three things: how fit he is to withstand surgery and anaesthesia, which conditions can be improved first, and how each medicine should be managed around the operation. His limited exercise tolerance needs cardiorespiratory assessment. His anaemia should be investigated and treated before elective surgery. His anticoagulant needs a stopping and restarting plan agreed with the surgical and anaesthetic teams; the SGLT2 inhibitor is usually stopped beforehand because of the risk of ketoacidosis; his diabetes needs a peri-operative plan; and his long-term steroid means he needs extra steroid cover to avoid an adrenal crisis. He also needs a venous thromboembolism (VTE) risk assessment, fasting instructions and informed consent.",
  },
  summary: {
    beginner:
      "An operation and an anaesthetic put strain on the body. Before planned surgery, the team checks how fit the person is, improves any health problems that can be improved, and makes a plan for each of their medicines. This makes surgery safer and recovery quicker.",
    student:
      "Peri-operative care covers the time before, during and after surgery. Pre-operative assessment: history (cardiac, respiratory, previous anaesthetic problems, family history of anaesthetic reactions, functional capacity), examination including the airway, American Society of Anesthesiologists (ASA) physical status grading, and tests chosen by the patient's comorbidity and the size of the operation (for example blood count, renal function, ECG, group and save, pregnancy test where relevant). Optimise anaemia, diabetes, blood pressure, smoking and nutrition. Plan medicines: anticoagulants and antiplatelets (bleeding against thrombosis), diabetes drugs, steroids (extra cover), and drugs to stop or continue. Assess VTE and bleeding risk, give fasting instructions, and obtain informed consent. Enhanced recovery pathways shorten fasting, encourage early feeding and mobilisation.",
    advanced:
      "Surgery triggers a neuroendocrine and inflammatory stress response (catecholamines, cortisol, insulin resistance, catabolism, fluid retention) whose size scales with the operation; risk is the product of patient reserve and surgical insult. Cardiopulmonary exercise testing and risk scores add objectivity for major surgery, but functional capacity from the history remains a strong practical guide. Decisions about urgency matter: elective surgery can be delayed for optimisation, whereas emergency surgery cannot, which is one reason emergency outcomes are worse.",
  },
  normal: {
    beginner: "A healthy body copes with the stress of an operation by raising heart rate, blood pressure and blood sugar for a while, then recovers.",
    student:
      "The surgical stress response increases cardiac output and oxygen demand, raises glucose through counter-regulatory hormones, promotes salt and water retention and activates coagulation. Anaesthesia blunts airway reflexes and causes vasodilatation. A patient with reserve meets these demands.",
    advanced: "The hypothalamic-pituitary-adrenal axis normally raises cortisol in proportion to the stress; suppression by long-term glucocorticoids removes this response, hence the need for supplementary steroid.",
  },
  keyPoints: [
    "Assess fitness: history, functional capacity, airway, ASA grade, and tests chosen by comorbidity and operation size.",
    "Optimise before elective surgery: anaemia, diabetes, blood pressure, smoking, nutrition.",
    "Make a written plan for every medicine, especially anticoagulants, antiplatelets, diabetes drugs and steroids.",
    "Assess VTE and bleeding risk; give fasting instructions; obtain informed consent.",
    "Emergency surgery cannot wait for optimisation, so resuscitate and proceed with senior input.",
  ],
  mechanism: [
    {
      id: "stress",
      kind: "trigger",
      label: "Surgery and anaesthesia impose a physiological stress",
      why: {
        beginner: "An operation and anaesthetic make the heart, lungs and metabolism work harder for a while.",
        student: "The neuroendocrine and inflammatory stress response raises oxygen demand, glucose and coagulability; anaesthesia depresses airway reflexes and causes vasodilatation.",
      },
      claims: ["OTP-POP-010"],
    },
    {
      id: "fitness",
      kind: "process",
      label: "Assess cardiorespiratory reserve, airway and ASA grade",
      from: [{ id: "stress", verb: "requires assessment of", type: "causes" }],
      predict: "Why is how far someone can walk or climb a useful guide to their operative risk?",
      why: {
        beginner: "The team checks how much spare capacity the heart and lungs have and whether the airway will be easy to manage.",
        student: "Functional capacity, symptoms of heart or lung disease, previous anaesthetic problems and family history, airway examination, ASA grading; tests guided by comorbidity and operation size; cardiopulmonary exercise testing for major surgery.",
      },
      claims: ["OTP-POP-010", "OTP-POP-020"],
    },
    {
      id: "optimise",
      kind: "process",
      label: "Optimise reversible conditions before elective surgery",
      from: [{ id: "stress", verb: "is better tolerated after", type: "causes" }],
      why: {
        beginner: "Problems that can be improved, like low blood count or high sugar, are treated first.",
        student: "Investigate and treat anaemia; improve glycaemic control; control blood pressure; stop smoking; address malnutrition and frailty (prehabilitation); treat active infection.",
      },
      claims: ["OTP-POP-010", "OTP-POP-020"],
    },
    {
      id: "medicines",
      kind: "process",
      label: "Plan each medicine: stop, continue, bridge or cover",
      from: [{ id: "stress", verb: "changes how to manage", type: "causes" }],
      why: {
        beginner: "Some medicines must be paused, some continued, and some need extra doses around the operation.",
        student: "Anticoagulants and antiplatelets: weigh bleeding against thrombosis, with specialist input for stents or mechanical valves. SGLT2 inhibitors are usually withheld (ketoacidosis risk). Insulin and other diabetes drugs follow a peri-operative plan. Long-term steroids need supplementary cover. Most cardiac drugs continue.",
      },
      claims: ["OTP-POP-010", "OTP-POP-020"],
    },
    {
      id: "vte",
      kind: "process",
      label: "Assess VTE and bleeding risk, fasting and consent",
      from: [{ id: "stress", verb: "also requires", type: "causes" }],
      why: {
        beginner: "Plans are made to prevent clots, keep the stomach empty for the anaesthetic, and make sure the person agrees to the operation knowing the risks.",
        student: "Surgery, immobility and the stress response raise VTE risk; mechanical and pharmacological prophylaxis according to risk. Fasting reduces aspiration risk; clear fluids are allowed until shortly before. Consent covers the procedure, alternatives, material risks and what matters to the patient.",
      },
      claims: ["OTP-POP-020"],
    },
    {
      id: "limited",
      kind: "symptom",
      label: "Breathless on stairs, angina, or poor exercise tolerance",
      from: [{ id: "fitness", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Getting very breathless or having chest pain on light effort suggests the heart or lungs may struggle during surgery.",
        student: "Poor functional capacity, unstable cardiac symptoms, decompensated heart failure, severe valve disease or significant arrhythmia need further assessment and may delay elective surgery.",
      },
      claims: ["OTP-POP-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Pre-operative tests: blood count, renal function, ECG, group and save",
      from: [
        { id: "fitness", verb: "is informed by", type: "reveals" },
        { id: "optimise", verb: "is guided by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests and a heart tracing are chosen according to the person's health and the size of the operation.",
        student: "Blood count (anaemia), renal function and electrolytes (drugs, contrast, fluids), HbA1c in diabetes, clotting if on anticoagulants or liver disease, ECG for cardiac disease or older age with major surgery, group and save or crossmatch by bleeding risk, pregnancy test where relevant, ask about sickle cell disease in the person and family rather than testing routinely; HbA1c only if not tested in the last 3 months.",
      },
      claims: ["OTP-POP-020"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Peri-operative MI, aspiration, VTE, adrenal crisis or ketoacidosis",
      from: [
        { id: "fitness", verb: "if underestimated risks", type: "risk" },
        { id: "medicines", verb: "if mismanaged risks", type: "risk" },
      ],
      why: {
        beginner: "Missing a problem beforehand can lead to heart attack, a clot, breathing in stomach contents, or dangerous chemical imbalances.",
        student: "Myocardial ischaemia from increased demand, pulmonary aspiration with inadequate fasting, VTE without prophylaxis, adrenal crisis when steroid cover is omitted, euglycaemic ketoacidosis with SGLT2 inhibitors, bleeding or thrombosis from poorly planned antithrombotic changes.",
      },
      claims: ["OTP-POP-010"],
    },
  ],
  mindMap: [
    { label: "Assess", items: ["History and functional capacity", "Previous anaesthetics", "Airway", "ASA grade", "Frailty"] },
    { label: "Optimise", items: ["Anaemia", "Diabetes", "Blood pressure", "Smoking", "Nutrition and prehabilitation"] },
    { label: "Medicines", items: ["Anticoagulants", "Antiplatelets", "Insulin and oral hypoglycaemics", "SGLT2 inhibitors", "Long-term steroids", "Continue most cardiac drugs"] },
    { label: "Prepare", items: ["VTE risk assessment", "Fasting instructions", "Informed consent", "Group and save", "Enhanced recovery plan"] },
    { label: "Red flags", items: ["Unstable angina or recent MI", "Decompensated heart failure", "Severe aortic stenosis", "Difficult airway history", "Malignant hyperthermia in family"] },
    { label: "Key tests", items: ["Full blood count", "Renal function and electrolytes", "HbA1c", "ECG", "Clotting", "Pregnancy test"] },
  ],
  presentation: {
    symptoms: [
      { text: "Exercise tolerance, chest pain, breathlessness, palpitations", node: "limited", presents: ["breathlessness", "chest-pain"] },
      { text: "Previous anaesthetic problems or family history of anaesthetic reactions", node: "fitness", claims: ["OTP-POP-020"] },
      { text: "Full medicine list, including anticoagulants, antiplatelets, diabetes drugs, steroids and over-the-counter remedies", node: "medicines", presents: ["patient-on-anti-coagulant-therapy", "patient-on-anti-platelet-therapy"] },
      { text: "Possibility of pregnancy; smoking and alcohol", node: "optimise" },
    ],
    signs: [
      { text: "Airway: mouth opening, neck movement, dentition", node: "fitness", claims: ["OTP-POP-020"] },
      { text: "Murmur suggesting aortic stenosis; signs of heart failure", node: "limited", presents: ["heart-murmurs", "peripheral-oedema-and-ankle-swelling"] },
      { text: "Raised blood pressure, pallor, frailty, poor nutrition", node: "optimise", presents: ["high-blood-pressure", "frailty"] },
    ],
    labs: [
      { text: "Anaemia, abnormal renal function or electrolytes", node: "tests", presents: ["anaemia-presentation"] },
      { text: "Raised HbA1c in diabetes", node: "tests", claims: ["OTP-POP-001"] },
      { text: "Arrhythmia or ischaemic changes on ECG", node: "tests", presents: ["palpitations"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Structured pre-operative history, examination including airway, and ASA grading",
        shows: {
          beginner: "How fit the person is and whether anything needs sorting out before the operation.",
          student: "Functional capacity, comorbidity, anaesthetic history, medicines and allergies; identifies patients who need anaesthetic review or further tests.",
        },
        node: "fitness",
        claims: ["OTP-POP-001", "OTP-POP-020"],
      },
      { test: "Tests chosen by comorbidity and operation size: blood count, renal function, HbA1c, ECG, clotting, group and save, pregnancy test", shows: "Anaemia, renal impairment, poor glycaemic control, arrhythmia or ischaemia, coagulopathy; blood availability.", node: "tests", claims: ["OTP-POP-001", "OTP-POP-020"] },
    ],
    confirmatory: [
      { test: "Resting echocardiography only for a murmur with any cardiac symptom, or signs or symptoms of heart failure, after an ECG discussed with an anaesthetist", shows: "Valve disease (especially aortic stenosis) and ventricular function.", node: "limited", claims: ["OTP-POP-001"] },
      { test: "Haematinics for anaemia", shows: "Iron deficiency that can be corrected before elective surgery.", node: "optimise", claims: ["OTP-POP-020"] },
    ],
    definitive: [
      { test: "Cardiopulmonary exercise testing or formal risk scoring before major surgery", shows: "Objective reserve and estimated risk to guide shared decisions and post-operative critical care.", node: "fitness", claims: ["OTP-POP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Emergency surgery: resuscitate (ABCDE, fluids, blood), correct what can be corrected quickly, and proceed with senior surgical and anaesthetic input", claims: ["OTP-POP-020"] },
      { action: "Give clear fasting instructions: no food for several hours before anaesthesia, clear fluids allowed until shortly before, as local protocol specifies", claims: ["OTP-POP-020"] },
    ],
    firstLine: [
      { action: "Optimise before elective surgery: treat iron deficiency anaemia, improve glycaemic control and blood pressure, support smoking cessation and nutrition", claims: ["OTP-POP-020"] },
      { action: "Write a peri-operative medicine plan: anticoagulant and antiplatelet stopping and restarting (with bridging only when indicated), SGLT2 inhibitors withheld, diabetes regimen adjusted, steroid cover for long-term steroid users", claims: ["OTP-POP-020"] },
    ],
    definitive: [
      { action: "VTE risk assessment with mechanical and pharmacological prophylaxis according to risk and bleeding risk", claims: ["OTP-POP-002", "OTP-POP-020"] },
      { action: "Informed consent: procedure, benefits, alternatives (including no operation), material risks, and the patient's own priorities; assess capacity", claims: ["OTP-POP-020"] },
      { action: "Enhanced recovery: shorter fasting, carbohydrate loading where appropriate, early feeding and mobilisation, multimodal analgesia", claims: ["OTP-POP-020"] },
    ],
    escalation: [
      { action: "Unstable cardiac disease, severe valve disease, difficult airway or high predicted risk: anaesthetic and specialist review, and plan post-operative critical care or reconsider surgery", claims: ["OTP-POP-020"] },
      { action: "Coronary stents, mechanical valves or recent VTE: discuss antithrombotic plan with cardiology or haematology", claims: ["OTP-POP-020"] },
    ],
  },
  reasoning: [
    { answer: "The body responds to surgery and anaesthesia with a stress response; a patient with reserve meets the extra demand." },
    { answer: "Limited cardiorespiratory reserve, uncontrolled comorbidity or poorly planned medicines leave the patient unable to cope safely." },
    { answer: "Peri-operative myocardial infarction, aspiration, VTE, bleeding, adrenal crisis, ketoacidosis, delayed recovery or death." },
    { answer: "Through the pre-operative history (functional capacity, symptoms, medicines, anaesthetic history), examination and selected tests." },
    { answer: "Common issues: anaemia, diabetes, hypertension, anticoagulation, frailty. Dangerous: unstable coronary disease, severe aortic stenosis, decompensated heart failure, difficult airway, steroid dependence, malignant hyperthermia susceptibility." },
    { answer: "Unstable angina, recent infarction, decompensated heart failure, severe aortic stenosis, difficult airway, family history of anaesthetic reactions." },
    { answer: "Assess fitness, optimise what is reversible, plan medicines, assess VTE risk, instruct on fasting and obtain informed consent; delay elective surgery if needed." },
    { answer: "Emergency surgery removes time to optimise; high predicted risk may change the operation, the setting or the decision to operate." },
  ],
  twist: {
    change: "The same man is instead admitted as an emergency with a fractured neck of femur after a fall, and has taken his anticoagulant this morning.",
    consequence: "Delaying surgery for elective-style optimisation would harm him. He needs rapid resuscitation, analgesia, a plan with haematology or anaesthetics for his anticoagulant, steroid cover and a diabetes plan, with surgery as soon as it is safe.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient on long-term prednisolone needs extra steroid around the time of surgery.",
      prompt: "What does long-term glucocorticoid do to the hypothalamic-pituitary-adrenal axis?",
      keyPoints: ["Surgery normally raises cortisol", "Exogenous steroid suppresses ACTH", "The adrenal cortex atrophies and cannot respond", "Without extra cover an adrenal crisis can occur", "Hypotension and shock that respond poorly to fluids"],
      model: "Surgery normally triggers a rise in cortisol. Long-term prednisolone suppresses ACTH release, so the adrenal cortex atrophies and cannot mount that rise. Without supplementary steroid, the patient may develop an adrenal crisis with hypotension and shock that respond poorly to fluids and vasopressors.",
      rule: "Suppressed axis, so supplement the stress response.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman due for an elective bowel operation reports fainting on exertion and chest tightness when walking uphill. There is an ejection systolic murmur radiating to the carotids.",
      prompt: "What condition must be assessed before surgery?",
      keyPoints: ["Exertional syncope and angina", "Ejection systolic murmur radiating to carotids", "Severe aortic stenosis", "Fixed cardiac output cannot meet stress demand or tolerate vasodilatation", "Echocardiogram and cardiology review before elective surgery"],
      model: "Severe aortic stenosis. A fixed outflow obstruction prevents the heart raising output under stress, and anaesthetic vasodilatation can cause profound hypotension. She needs an echocardiogram and cardiology and anaesthetic review before elective surgery.",
      answerLabel: "Severe aortic stenosis",
      rule: "Exertional syncope with a murmur: echo before elective surgery.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 60-year-old woman on an SGLT2 inhibitor had a laparotomy two days ago and has been eating little. She is breathless and vomiting. Glucose is 9 mmol/L and blood ketones are high with a metabolic acidosis.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Euglycaemic diabetic ketoacidosis", why: "Correct. SGLT2 inhibitors with fasting and surgical stress cause ketoacidosis at near-normal glucose." },
        { text: "Hyperosmolar hyperglycaemic state", why: "Needs very high glucose and osmolality, usually without major ketosis.", errorType: "discrimination" },
        { text: "Post-operative ileus only", why: "Does not explain ketoacidosis.", errorType: "reading" },
        { text: "Lactic acidosis from metformin", why: "Ketones would not be high.", errorType: "discrimination" },
        { text: "Starvation ketosis", why: "Mild and without significant acidosis.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A normal glucose does not exclude ketoacidosis in a patient on an SGLT2 inhibitor; this is why they are withheld before surgery.",
      rule: "SGLT2 inhibitor and unwell after surgery: check ketones.",
    },
    q4: {
      kind: "investigation",
      stem: "A fit 25-year-old man with no medical history is booked for a minor day-case hernia repair.",
      lead: "Which pre-operative investigation is routinely needed?",
      options: [
        { text: "No routine tests are required", why: "Correct. Tests are chosen by comorbidity and operation size; a fit young adult for minor surgery usually needs none." },
        { text: "ECG", why: "Not indicated without cardiac disease or other risk factors for minor surgery.", errorType: "application" },
        { text: "Chest radiograph", why: "Not a routine pre-operative test.", errorType: "knowledge" },
        { text: "Clotting screen", why: "Only with a bleeding history, liver disease or anticoagulants.", errorType: "application" },
        { text: "Crossmatch four units of blood", why: "Minor surgery has negligible bleeding risk.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Unnecessary tests delay surgery and produce false positives; tailor testing to the patient and the procedure.",
      rule: "Fit patient, minor operation: no routine tests.",
    },
    q5: {
      kind: "management",
      stem: "A 66-year-old man on long-term prednisolone for polymyalgia rheumatica is listed for elective knee replacement tomorrow.",
      lead: "What is the most appropriate plan for his steroid?",
      options: [
        { text: "Continue his usual steroid and give supplementary peri-operative steroid cover", why: "Correct. Prevents adrenal crisis from a suppressed axis." },
        { text: "Stop prednisolone a week before surgery", why: "Abrupt withdrawal risks adrenal crisis and disease flare.", errorType: "mechanism" },
        { text: "Omit the morning dose to reduce infection risk", why: "Omission risks adrenal insufficiency.", errorType: "application" },
        { text: "No change is needed", why: "The stress response needs extra cortisol that his axis cannot provide.", errorType: "knowledge" },
        { text: "Give steroid only if he becomes hypotensive", why: "Prevention is safer than treating a crisis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Long-term steroid users need their usual dose continued plus extra cover around surgery, according to local protocol.",
      rule: "On steroids: never stop, add cover.",
      safetyCritical: true,
    },
  },
  levels: {
    "Surgery and anaesthesia impose a physiological stress": { beginner: "An operation strains the body" },
    "Assess cardiorespiratory reserve, airway and ASA grade": { beginner: "Check heart, lungs and airway" },
    "Optimise reversible conditions before elective surgery": { beginner: "Fix what can be fixed first" },
    "Plan each medicine: stop, continue, bridge or cover": { beginner: "A plan for every medicine" },
    "Assess VTE and bleeding risk, fasting and consent": { beginner: "Prevent clots, fast, and agree" },
    "Breathless on stairs, angina, or poor exercise tolerance": { beginner: "Struggling with effort" },
    "Pre-operative tests: blood count, renal function, ECG, group and save": { beginner: "Tests chosen for the person" },
    "Peri-operative MI, aspiration, VTE, adrenal crisis or ketoacidosis": { beginner: "What can go wrong if missed" },
  },
  enquiry: {
    opening: "Some patients improve their fitness in the weeks before a major operation, and they seem to recover faster.",
    questions: [
      {
        question: "Does prehabilitation (exercise, nutrition and psychological support before surgery) improve outcomes?",
        status: "emerging",
        answer: {
          beginner: "Getting fitter before an operation seems to help some people recover, but it is not yet certain how much or for whom.",
          student: "Trials suggest prehabilitation can improve fitness and may reduce complications and length of stay in some groups, but trials are often small, programmes vary and effects on major outcomes are inconsistent.",
          advanced: "Heterogeneity in programme content, duration and adherence, and the limited window before cancer surgery, make it hard to separate the effect of the intervention from patient selection.",
        },
        discriminate: "Adequately powered trials with standard programmes, measuring complications and functional recovery in defined surgical populations.",
        limits: "Short time before surgery, variable adherence and selection of motivated participants.",
        claims: ["OTP-POP-010"],
      },
    ],
  },
  sources: [S.ng89, S.ng45, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-POP-010", text: "The surgical stress response and effects of anaesthesia; cardiorespiratory reserve and functional capacity; reversible risk factors (anaemia, diabetes, hypertension, smoking, nutrition, frailty); hypothalamic-pituitary-adrenal suppression by long-term steroids; SGLT2 inhibitor-associated ketoacidosis; aortic stenosis and anaesthesia; peri-operative complications; and evidence on prehabilitation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-POP-001", text: "Routine preoperative tests for elective surgery depend on surgery grade and ASA grade. Do not routinely offer chest X-ray, urine dipstick, resting echocardiography, sickle cell testing or HbA1c in people without diabetes; ask on the day of surgery whether a woman could be pregnant and test with consent if in doubt; offer HbA1c in diabetes if not done in the last 3 months. Major or complex surgery: full blood count for all; kidney function for ASA 2 and above (consider in ASA 1 at risk of AKI); ECG for ASA 2 and above (consider over 65 in ASA 1). Intermediate surgery: kidney function and ECG for ASA 3 or 4. Consider resting echocardiography for a murmur with any cardiac symptom or for signs of heart failure, after an ECG discussed with an anaesthetist.", source: "nice-ng45", locator: "Recommendations 1.3 to 1.9 and tables 1 to 3", review: "unreviewed" },
    { id: "OTP-POP-002", text: "Assess every surgical and trauma patient for VTE and bleeding risk on admission or by the first consultant review with a published tool, and reassess at consultant review or if the condition changes; start pharmacological prophylaxis within 14 hours of the decision to admit when used. Abdominal surgery at increased risk: mechanical prophylaxis (anti-embolism stockings or intermittent pneumatic compression) from admission until mobility returns, plus LMWH or fondaparinux for at least 7 days if VTE risk outweighs bleeding risk; consider extending to 28 days after major abdominal cancer surgery. No anti-embolism stockings in peripheral arterial disease, peripheral neuropathy, fragile skin, severe leg oedema or poor fit.", source: "nice-ng89", locator: "Recommendations 1.1.5 to 1.1.8, 1.3.1 and 1.14.1 to 1.14.4", review: "unreviewed" },
    { id: "OTP-POP-020", text: "Pre-operative assessment: history, airway, ASA grading, tests tailored to comorbidity and operation size (blood count, renal function, HbA1c, ECG, clotting, group and save, pregnancy status), echocardiography for murmurs, cardiopulmonary exercise testing for major surgery; optimisation of anaemia, glycaemia, blood pressure, smoking and nutrition; medicine plans for anticoagulants, antiplatelets, SGLT2 inhibitors, diabetes drugs and steroid cover; VTE risk assessment and prophylaxis; fasting; informed consent and capacity; enhanced recovery; emergency surgery pathway; specialist escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
