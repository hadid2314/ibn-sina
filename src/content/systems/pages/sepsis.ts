import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sepsis in adults, including neutropenic sepsis after chemotherapy.
 * Teaching draft, not clinically reviewed. Risk stratification, timings and antibiotic choices not yet checked against UK guidance.
 */
export const sepsis: TopicPage = {
  slug: "sepsis",
  vignette: {
    text:
      "A 58-year-old woman had her second cycle of chemotherapy for breast cancer nine days ago. Her husband brings her in because she has been shivery since the morning and is now muddled and too weak to stand. Her temperature is 38.6 °C, heart rate 126 beats per minute, blood pressure 86/50 mmHg, respiratory rate 26 breaths per minute and oxygen saturation 93% on air. Her hands are warm and her pulse is bounding. There is no cough, no urinary symptoms and nothing to find on examining her chest or abdomen.",
    question: "No source of infection can be found. Does that change what must happen in the next hour?",
    reveal:
      "Neutropenic sepsis with septic shock. Fever seven to fourteen days after chemotherapy is treated as neutropenic sepsis without waiting for the blood count, and with few neutrophils there may be no pus, no consolidation and no localising signs. She needs blood cultures, a lactate, immediate broad-spectrum intravenous antibiotics (piperacillin with tazobactam is the usual first choice), fluid resuscitation, oxygen, urine output monitoring and early senior and critical care review.",
  },
  summary: {
    beginner:
      "Sepsis is when the body's response to an infection starts to damage its own organs. Blood vessels widen and leak, blood pressure falls, and the brain, kidneys and lungs stop working properly. It can kill within hours, but early antibiotics and fluids save lives. People whose white cells have been knocked out by chemotherapy can become septic very fast with few warning signs, so any fever in them is an emergency.",
    student:
      "Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection. Septic shock is sepsis with hypotension needing vasopressors to keep mean arterial pressure (MAP) at 65 mmHg or more and a lactate above 2 mmol/L despite adequate fluid. Recognition rests on thinking of it in anyone with possible infection who is acutely unwell, and grading risk with the National Early Warning Score (NEWS2) and clinical judgement. Initial care is the 'sepsis six' within one hour for those at high risk: give oxygen if needed, intravenous (IV) antibiotics and IV fluids; take blood cultures, lactate and hourly urine output. Then find and control the source. Neutropenic sepsis is fever or other signs of sepsis with a neutrophil count of 0.5 × 10⁹/L or lower, usually after chemotherapy; it is treated immediately with empirical IV antibiotics.",
    advanced:
      "The early picture is distributive: nitric oxide-driven vasodilatation, capillary leak and relative hypovolaemia, often with a high cardiac output that conceals myocardial depression. Lactate rises from tissue hypoperfusion but also from adrenergic-driven aerobic glycolysis and reduced hepatic clearance, so it marks severity rather than oxygen debt alone. Later a state of immune paralysis predisposes to secondary infection. Older, immunosuppressed and neutropenic patients may be afebrile or hypothermic, steroid and beta-blocker use blunt fever and tachycardia, and scores built on observations can under-call risk in them.",
  },
  normal: {
    beginner: "When germs get in, white blood cells gather at the spot and deal with them there. The response stays local and switches off when the job is done.",
    student:
      "Innate immune cells recognise microbial molecules and release cytokines that cause local vasodilatation, increased permeability and neutrophil recruitment. Neutrophils are the main defence against bacteria and fungi. Tissue oxygen delivery depends on cardiac output, haemoglobin and saturation, and blood pressure on cardiac output and systemic vascular resistance.",
    advanced: "Pro- and anti-inflammatory signals, coagulation and the endothelium are normally balanced so that inflammation is compartmentalised; sepsis is the loss of that containment.",
  },
  keyPoints: [
    "Think sepsis in anyone with possible infection who is acutely unwell, confused or has a high NEWS2 score.",
    "High risk: blood cultures, lactate and broad-spectrum IV antibiotics within one hour.",
    "Hypotension or lactate above 2 mmol/L: IV crystalloid bolus and reassess; involve critical care early if no response.",
    "Find and control the source: drain, debride or remove the infected device.",
    "Fever after recent chemotherapy is neutropenic sepsis until proven otherwise: antibiotics first, blood count second.",
    "Normal temperature does not exclude sepsis, especially in older or immunosuppressed people.",
  ],
  mechanism: [
    {
      id: "infection",
      kind: "trigger",
      label: "Infection, often with a vulnerable host",
      why: {
        beginner: "Any infection can do it: chest, urine, tummy, skin or a line into a vein. The very young, the old and people with weak defences are most at risk.",
        student: "Common sources are pneumonia, urinary tract, abdomen, biliary tree, skin and soft tissue, and indwelling devices. Risk is higher at extremes of age, in pregnancy and after birth, with diabetes, recent surgery, immunosuppression and neutropenia after chemotherapy.",
      },
      claims: ["INF-SEP-010"],
    },
    {
      id: "response",
      kind: "process",
      label: "Dysregulated systemic inflammatory response",
      from: [{ id: "infection", verb: "triggers", type: "causes" }],
      why: {
        beginner: "The alarm that should stay at the site of infection goes off all over the body.",
        student: "Microbial products bind pattern recognition receptors on immune cells, releasing cytokines (tumour necrosis factor, interleukins 1 and 6) into the circulation. Complement, coagulation and the endothelium are activated throughout the body.",
      },
      claims: ["INF-SEP-010"],
    },
    {
      id: "vessels",
      kind: "process",
      label: "Vasodilatation and capillary leak",
      from: [{ id: "response", verb: "acts on endothelium, causing", type: "causes" }],
      predict: "Her hands are warm and her pulse is bounding, yet her blood pressure is low. What has happened to her vascular resistance?",
      why: {
        beginner: "Blood vessels everywhere widen and become leaky, so there is not enough blood in the pipes to keep the pressure up.",
        student: "Nitric oxide relaxes vascular smooth muscle, lowering systemic vascular resistance; damaged endothelium leaks fluid into tissues, causing relative hypovolaemia. Early shock is therefore warm and vasodilated.",
      },
      claims: ["INF-SEP-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Fever or hypothermia, tachycardia, tachypnoea, hypotension",
      from: [{ id: "vessels", verb: "with the cytokine response is seen as", type: "causes" }],
      why: {
        beginner: "The person is hot or sometimes cold, breathing fast, with a racing heart and falling blood pressure.",
        student: "Tachycardia compensates for low resistance; tachypnoea reflects fever, acidosis and lung involvement and is an early, sensitive sign. These observations make up NEWS2. Hypotension is late.",
      },
      claims: ["INF-SEP-010"],
    },
    {
      id: "perfusion",
      kind: "process",
      label: "Tissue hypoperfusion and impaired oxygen use",
      from: [{ id: "vessels", verb: "together with microvascular thrombosis causes", type: "causes" }],
      why: {
        beginner: "Organs do not get the blood and oxygen they need, and their cells struggle to use what arrives.",
        student: "Low perfusion pressure, maldistributed microvascular flow, microthrombi and mitochondrial dysfunction limit oxygen delivery and use. Myocardial depression can add to it.",
      },
      claims: ["INF-SEP-010"],
    },
    {
      id: "confusion",
      kind: "symptom",
      label: "New confusion, mottled skin, low urine output",
      from: [{ id: "perfusion", verb: "is noticed as", type: "causes" }],
      why: {
        beginner: "The person becomes muddled or drowsy, the skin turns blotchy and they pass little urine.",
        student: "Brain, skin and kidney show hypoperfusion early. Relatives often report that the person is 'not themselves'; in older people this may be the only sign.",
      },
      claims: ["INF-SEP-010"],
    },
    {
      id: "lactate",
      kind: "lab",
      label: "Raised lactate, rising creatinine, low platelets",
      from: [{ id: "perfusion", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "Blood tests show a waste product called lactate building up and the kidneys and clotting starting to fail.",
        student: "Lactate above 2 mmol/L marks severity and guides resuscitation. Creatinine, bilirubin, platelets, clotting and blood gases quantify organ dysfunction. White cell count may be high, low or, in neutropenic sepsis, almost absent.",
      },
      claims: ["INF-SEP-010", "INF-SEP-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Septic shock and multi-organ failure",
      from: [{ id: "perfusion", verb: "if not reversed progresses to", type: "risk" }],
      why: {
        beginner: "Blood pressure stays low despite fluids and organs fail one after another.",
        student: "Persistent hypotension needing vasopressors with raised lactate, acute kidney injury, acute respiratory distress syndrome, disseminated intravascular coagulation, liver dysfunction and delirium. Mortality rises with each failing organ.",
      },
      claims: ["INF-SEP-010"],
    },
    {
      id: "neutropenia",
      kind: "process",
      label: "Neutropenia: rapid, poorly localised infection",
      from: [{ id: "infection", verb: "after chemotherapy is compounded by", type: "worsens" }],
      why: {
        beginner: "Chemotherapy lowers the white cells for a week or two. Germs then spread quickly without the usual pus or redness.",
        student: "The neutrophil nadir is typically 7 to 14 days after chemotherapy, with mucosal damage letting gut and skin organisms enter the blood. Without neutrophils, localising signs are absent and deterioration is fast, so fever alone prompts empirical treatment.",
      },
      claims: ["INF-SEP-010"],
    },
  ],
  mindMap: [
    { label: "Sources", items: ["Chest", "Urine", "Abdomen and biliary", "Skin and soft tissue", "Lines and devices", "Meninges", "Bone and joint", "Endocardium"] },
    { label: "Who is at risk", items: ["Very young and old", "Chemotherapy and neutropenia", "Immunosuppression", "Diabetes", "Recent surgery", "Pregnancy and postpartum", "Indwelling lines"] },
    { label: "Red flags", items: ["New confusion", "Hypotension", "High respiratory rate", "New oxygen need", "Mottled or ashen skin", "Non-blanching rash", "Little or no urine", "Lactate above 2"] },
    { label: "Sepsis six", items: ["Oxygen if needed", "Blood cultures", "IV antibiotics", "IV fluids", "Lactate", "Urine output"] },
    { label: "Source control", items: ["Drain abscess", "Relieve obstruction", "Debride dead tissue", "Remove infected device"] },
    { label: "Neutropenic sepsis", items: ["Fever after chemotherapy", "Neutrophils 0.5 or lower", "Few localising signs", "Immediate empirical antibiotics", "24-hour advice line"] },
  ],
  presentation: {
    symptoms: [
      { text: "Feeling very unwell with fever, shivering or feeling cold", node: "signs", presents: ["fever"], claims: ["INF-SEP-010"] },
      { text: "New confusion, drowsiness or 'not themselves'", node: "confusion", presents: ["confusion-acute-and-chronic"], claims: ["INF-SEP-010"] },
      { text: "Breathlessness, or passing little urine", node: "confusion", presents: ["breathlessness", "oliguria-anuria"] },
      { text: "Symptoms of the source: cough, dysuria, abdominal pain, a painful red limb or wound", node: "infection", presents: ["cough", "urinary-symptoms", "abdominal-pain"] },
      { text: "Fever or feeling unwell within weeks of chemotherapy", node: "neutropenia", claims: ["INF-SEP-020"] },
    ],
    signs: [
      { text: "Tachycardia, tachypnoea, hypotension, temperature high or low; rising NEWS2", node: "signs", presents: ["deteriorating-patient", "low-blood-pressure"] },
      { text: "Warm, flushed peripheries early; cold, mottled skin with prolonged capillary refill later", node: "vessels", presents: ["shock-presentation"] },
      { text: "Non-blanching rash", node: "shock", presents: ["purpuric-petechial-rash"] },
      { text: "In neutropenia: mucositis, a red line site or perianal tenderness may be the only clue", node: "neutropenia" },
    ],
    labs: [
      { text: "Lactate above 2 mmol/L; metabolic acidosis", node: "lactate", claims: ["INF-SEP-020"] },
      { text: "Raised creatinine and bilirubin, low platelets, prolonged clotting", node: "lactate", presents: ["acute-kidney-injury-presentation"] },
      { text: "Neutrophil count 0.5 × 10⁹/L or lower after chemotherapy", node: "neutropenia", claims: ["INF-SEP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full set of observations with NEWS2, conscious level, capillary refill and urine output",
        shows: {
          beginner: "A score built from pulse, breathing, blood pressure, oxygen, temperature and alertness shows how sick the person is.",
          student: "In hospital, NICE grades risk with NEWS2 and clinical judgement: 7 or more high, 5 to 6 medium, 1 to 4 low. A single parameter scoring 3 needs a prompt review by a doctor at FY2 level or above. Mottled skin, cyanosis or a non-blanching rash raise the risk. Recalculate every 30 minutes if high risk.",
        },
        node: "signs",
        claims: ["INF-SEP-001"],
      },
      { test: "Blood cultures before antibiotics, provided this causes no delay", shows: "Identifies the organism and sensitivities so that treatment can be narrowed. Take from a central line as well as peripherally if one is present.", node: "infection", claims: ["INF-SEP-001"] },
      { test: "Venous blood gas with lactate and glucose", shows: "A lactate over 2 mmol/L (or acute kidney injury) in someone at medium risk is evidence of poor perfusion: treat them as high risk. Repeat after fluids.", node: "lactate", claims: ["INF-SEP-001"] },
    ],
    confirmatory: [
      { test: "Full blood count with differential, C-reactive protein, urea and electrolytes, liver function, clotting", shows: "Organ dysfunction, and the neutrophil count in anyone who has had chemotherapy.", node: "lactate", claims: ["INF-SEP-001"] },
      { test: "Source screen: urinalysis and culture, chest radiograph, swabs of wounds and line sites, sputum or stool as indicated; lumbar puncture if meningitis is suspected and safe", shows: "Locates the infection.", node: "infection", claims: ["INF-SEP-020"] },
    ],
    definitive: [
      { test: "Targeted imaging (ultrasound or CT) when the source is unclear or a collection or obstruction is suspected", shows: "Finds an abscess, obstructed kidney, perforation or necrotising infection that needs a procedure as well as antibiotics.", node: "infection", claims: ["INF-SEP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for senior help; assess airway, breathing and circulation; oxygen if saturation is low, titrated to target", claims: ["INF-SEP-020"] },
      { action: "High risk: broad-spectrum IV antibiotics within 1 hour of the NEWS2 score, after cultures if this causes no delay. Medium risk: an FY2 or above may defer antibiotics for up to 3 hours to reach a diagnosis (up to 6 hours if low risk)", claims: ["INF-SEP-001"] },
      { action: "High risk: IV fluid bolus within 1 hour unless contraindicated, using a balanced crystalloid such as Hartmann's (0.9% saline if unavailable): 250 mL over 10 to 15 minutes, reassessing after each, up to 1,000 mL in total; then senior advice if not improving", claims: ["INF-SEP-001"] },
      { action: "Suspected neutropenic sepsis: immediate empirical IV piperacillin with tazobactam (or the local alternative in penicillin allergy), without waiting for the neutrophil count", claims: ["INF-SEP-020"] },
    ],
    firstLine: [
      { action: "Monitor hourly urine output, repeat lactate and observations, and review the response to each intervention", claims: ["INF-SEP-020"] },
      { action: "Identify the source and arrange source control promptly: drainage, relief of obstruction, debridement or removal of an infected line", claims: ["INF-SEP-020"] },
    ],
    definitive: [
      { action: "Review antibiotics with culture results and clinical progress: narrow the spectrum, switch to oral when appropriate, and stop if infection is excluded", claims: ["INF-SEP-020"] },
      { action: "Neutropenic sepsis: once stable, assess the risk of complications with a validated score; selected low-risk patients may step down to oral antibiotics or outpatient care on specialist advice", claims: ["INF-SEP-020"] },
    ],
    escalation: [
      { action: "If there is no response within 1 hour of an intervention, the senior decision maker attends and critical care is involved; vasopressors (peripherally if no central access) are decided with critical care, after a shared decision on whether escalation is appropriate", claims: ["INF-SEP-001"] },
      { action: "Where treatment may not be in the person's interests, agree ceilings of care early with the patient, family and senior team", claims: ["INF-SEP-020"] },
    ],
  },
  reasoning: [
    { answer: "Inflammation is normally local and self-limiting, and neutrophils contain bacteria at the site of entry." },
    { answer: "The host response to infection becomes systemic and dysregulated, so vessels dilate and leak, clotting activates and cells use oxygen poorly." },
    { answer: "Relative hypovolaemia and low resistance cause hypotension and hypoperfusion, leading to confusion, kidney injury, lung injury, coagulopathy and lactic acidosis." },
    { answer: "An acutely unwell person with possible infection: abnormal temperature, fast breathing and pulse, new confusion, low blood pressure or urine output, sometimes with no obvious source." },
    { answer: "Other shock (haemorrhage, cardiogenic, pulmonary embolism, anaphylaxis), pancreatitis, adrenal crisis, diabetic ketoacidosis, drug reactions and toxicity." },
    { answer: "Hypotension, lactate above 2 mmol/L, new confusion, high respiratory rate or oxygen need, mottled skin, non-blanching rash, anuria, and any fever after recent chemotherapy." },
    { answer: "Treat before the diagnosis is complete: cultures, early broad antibiotics, fluids and oxygen, measure the response, then control the source and narrow treatment." },
    { answer: "Failure to respond to fluids moves care to critical care for vasopressors; neutropenia changes the antibiotic and the urgency; a drainable source needs a procedure; frailty and wishes shape the ceiling of care." },
  ],
  twist: {
    change: "The same woman has a temperature of 38.6 °C nine days after chemotherapy but feels well, with normal pulse, blood pressure, respiratory rate and mental state.",
    consequence: "She is still treated as neutropenic sepsis: urgent assessment, cultures, blood count and immediate empirical IV antibiotics. If the neutrophil count is low and she remains stable, a validated risk score may later allow oral step-down or early discharge.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient in early septic shock can have warm hands and a bounding pulse while the blood pressure is low and the lactate is high.",
      prompt: "Which term of the blood pressure equation has changed?",
      keyPoints: ["Cytokines and nitric oxide cause vasodilatation", "Systemic vascular resistance falls", "Capillary leak causes relative hypovolaemia", "Cardiac output rises to compensate", "Flow is maldistributed and cells use oxygen poorly, so lactate rises"],
      model: "Blood pressure is cardiac output multiplied by systemic vascular resistance. In sepsis, inflammatory mediators and nitric oxide dilate arterioles, so resistance falls, and leaky capillaries lose fluid to the tissues. The heart responds with tachycardia and a high output, which gives warm peripheries and a bounding pulse, but pressure still falls. Flow in the microcirculation is unevenly distributed and mitochondria are impaired, so tissues are under-perfused and produce lactate despite the high output.",
      rule: "Warm and hypotensive: think distributive shock.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old man had chemotherapy for lymphoma ten days ago. He telephones to say he has a temperature of 38.4 °C but otherwise feels fine and would rather wait until his clinic appointment in three days.",
      prompt: "What is the working diagnosis and what should he be told?",
      keyPoints: ["Fever within the neutrophil nadir period", "Neutropenic sepsis until proven otherwise", "May look well and deteriorate fast", "Attend hospital immediately", "Antibiotics before the blood count is back"],
      model: "Suspected neutropenic sepsis. He must come to hospital immediately for assessment, blood cultures, a blood count and empirical IV antibiotics, which are started without waiting for the neutrophil result.",
      answerLabel: "Neutropenic sepsis: come in now",
      rule: "Fever after chemotherapy is an emergency.",
    },
    q3: {
      kind: "management",
      stem: "An 80-year-old woman with a urinary catheter is newly confused. Temperature 35.8 °C, heart rate 118 beats per minute, blood pressure 84/48 mmHg, respiratory rate 28 breaths per minute. Lactate is 4.6 mmol/L. Blood cultures have been taken.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Give broad-spectrum IV antibiotics and an IV fluid bolus now", why: "Correct. She is at high risk with hypotension and a high lactate; treatment within the hour must not wait for results." },
        { text: "Await urine culture results before choosing an antibiotic", why: "Empirical treatment is started at once and narrowed later.", errorType: "sequencing" },
        { text: "Give oral trimethoprim and review tomorrow", why: "Oral treatment is inadequate in shock.", errorType: "threshold" },
        { text: "Withhold treatment because she has no fever", why: "Hypothermia is a recognised and ominous feature of sepsis in older people.", errorType: "knowledge" },
        { text: "Arrange a CT scan of the abdomen before any treatment", why: "Imaging follows resuscitation and antibiotics.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "High-risk sepsis: antibiotics and fluids within one hour, then reassess, change the catheter and look for obstruction.",
      rule: "Shocked and infected: antibiotics and fluids now.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 45-year-old man with pneumonia and sepsis remains hypotensive at 82/46 mmHg with a lactate of 5.1 mmol/L after repeated fluid boluses. He has received antibiotics and oxygen. Fine crackles are now heard at both lung bases.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent critical care referral for vasopressor support", why: "Correct. Persistent hypotension and raised lactate after adequate fluid define septic shock." },
        { text: "Continue further rapid fluid boluses on the ward", why: "He is no longer fluid responsive and is developing pulmonary oedema.", errorType: "application" },
        { text: "Add a second broad-spectrum antibiotic and wait", why: "Does not address circulatory failure.", errorType: "mechanism" },
        { text: "Give IV furosemide", why: "Would worsen hypotension.", errorType: "mechanism" },
        { text: "Repeat the lactate in six hours", why: "Delays escalation of a patient in shock.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Fluid-refractory hypotension needs noradrenaline through central access with invasive monitoring.",
      rule: "Fluids failed: vasopressors and critical care.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 30-year-old woman collapses five minutes after the first dose of IV co-amoxiclav for a wound infection. She is hypotensive and tachycardic with wheeze, lip swelling and a widespread itchy rash.",
      lead: "What is the most likely cause of her shock?",
      options: [
        { text: "Anaphylaxis", why: "Correct. Sudden onset after a drug, with wheeze, angioedema and urticaria." },
        { text: "Septic shock", why: "Also distributive, but does not explain the timing, wheeze and urticaria.", errorType: "discrimination" },
        { text: "Hypovolaemic shock", why: "There is no fluid or blood loss.", errorType: "reading" },
        { text: "Cardiogenic shock", why: "Would cause cold peripheries and pulmonary oedema, not urticaria.", errorType: "discrimination" },
        { text: "Vasovagal syncope", why: "Causes bradycardia and rapid recovery lying flat.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Both sepsis and anaphylaxis cause warm, vasodilated shock; timing after an allergen and airway, breathing and skin features separate them. She needs intramuscular adrenaline.",
      rule: "Shock minutes after a drug: anaphylaxis.",
    },
  },
  levels: {
    "Infection, often with a vulnerable host": { beginner: "An infection takes hold" },
    "Dysregulated systemic inflammatory response": { beginner: "The body's alarm goes off everywhere" },
    "Vasodilatation and capillary leak": { beginner: "Blood vessels widen and leak" },
    "Fever or hypothermia, tachycardia, tachypnoea, hypotension": { beginner: "Hot or cold, fast pulse and breathing, low pressure" },
    "Tissue hypoperfusion and impaired oxygen use": { beginner: "Organs are starved of oxygen" },
    "New confusion, mottled skin, low urine output": { beginner: "Muddled, blotchy skin, little urine" },
    "Raised lactate, rising creatinine, low platelets": { beginner: "Blood tests show organs struggling" },
    "Septic shock and multi-organ failure": { beginner: "Pressure stays low and organs fail" },
    "Neutropenia: rapid, poorly localised infection": { beginner: "Too few white cells to fight back" },
  },
  enquiry: {
    opening: "Fluids are the first treatment for septic shock, yet a patient given more and more fluid can end up worse.",
    questions: [
      {
        question: "How much intravenous fluid should a patient with septic shock receive?",
        status: "debated",
        answer: {
          beginner: "Enough to refill the circulation, but not so much that it floods the lungs and tissues. Doctors give it in measured amounts and check after each one whether it has helped.",
          student: "Early boluses restore preload when vessels are dilated and leaky. But the same leak means much of the fluid leaves the circulation within a short time, causing tissue and pulmonary oedema. Practice is to give boluses, reassess, and move early to vasopressors if there is no response.",
          advanced: "Trials comparing restrictive with liberal fluid strategies after initial resuscitation in adults have not shown a clear survival difference in either direction, and a trial of boluses in febrile African children with poor perfusion found harm. The volume and timing that are best for an individual, and how to tell who will respond, remain uncertain.",
        },
        discriminate: "A rise in stroke volume or blood pressure after a small test bolus or a passive leg raise suggests fluid responsiveness; no rise suggests further fluid will only add oedema.",
        limits: "Trial populations, settings and the amount of fluid given before enrolment differ, so results do not transfer simply to every patient.",
        claims: ["INF-SEP-010"],
      },
    ],
  },
  sources: [S.ng253, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-SEP-010", text: "Definitions of sepsis and septic shock (MAP of 65 mmHg, lactate above 2 mmol/L), innate immune activation, vasodilatation and capillary leak, distributive shock physiology, microcirculatory and mitochondrial dysfunction, meaning of lactate, organ dysfunction, atypical presentations in older and immunosuppressed people, timing and pathogenesis of chemotherapy-induced neutropenia, differential diagnosis of shock, and uncertainty over fluid strategy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-SEP-001", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "INF-SEP-020", text: "Oxygen, urine output monitoring, the source screen and imaging, source control, antibiotic review and de-escalation, noradrenaline as the usual first vasopressor, ceilings of care; neutropenic sepsis defined by neutrophils of 0.5 × 10⁹/L or lower with fever or signs of sepsis, immediate empirical piperacillin with tazobactam without waiting for the count, and later risk-scored step-down. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
