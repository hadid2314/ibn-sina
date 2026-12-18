import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Shock (presentation): inadequate tissue oxygen delivery, recognised at the bedside and sorted into hypovolaemic,
 * cardiogenic, obstructive and distributive types by the circulation's signs, so that the first-hour treatment
 * matches the cause. Teaching draft, not clinically reviewed. Investigation and management points come from general
 * UK teaching and have not yet been checked against UK guidance.
 */
export const shockPresentation: TopicPage = {
  slug: "shock-presentation",
  vignette: {
    text:
      "A 71-year-old woman is brought in from home, drowsy and confused. She has had a cough and fever for three days. Heart rate 124 per minute, blood pressure 78/40 mmHg, respiratory rate 28 per minute, oxygen saturation 90% on air, temperature 38.9 °C. Her hands are warm, her neck veins are not visible lying flat, and she has not passed urine since the morning.",
    question: "What is happening to her circulation, what kind is it, and what are the first steps?",
    reveal:
      "She is in shock: her tissues are not getting enough oxygen, shown by hypotension, confusion, tachypnoea and low urine output. Warm peripheries with low neck veins and a likely chest infection point to distributive shock from sepsis, with vasodilatation and leaky capillaries. Start ABCDE: oxygen, two wide-bore cannulas, blood cultures, lactate and bloods, intravenous broad-spectrum antibiotics within the hour, a crystalloid fluid bolus with reassessment, and a urinary catheter to measure output. If pressure does not respond to fluid, she needs critical care for vasopressors.",
  },
  summary: {
    beginner:
      "Shock means the body's tissues are not getting enough blood and oxygen. It can happen because there is not enough blood (bleeding or dehydration), the heart is pumping badly, something is blocking the flow, or the blood vessels have opened too wide (as in severe infection or allergy). Without quick treatment, organs start to fail. The signs are a fast pulse, low blood pressure, fast breathing, confusion and passing little urine.",
    student:
      "Shock is circulatory failure causing inadequate tissue oxygen delivery and cellular hypoxia, usually with hypotension and raised lactate. Four types: hypovolaemic (haemorrhage, fluid loss), cardiogenic (myocardial infarction, arrhythmia, valve failure), obstructive (tension pneumothorax, cardiac tamponade, massive pulmonary embolism) and distributive (sepsis, anaphylaxis, neurogenic, adrenal crisis). Hypovolaemic, cardiogenic and obstructive shock are 'cold' with high systemic vascular resistance; distributive shock is usually 'warm'. Jugular venous pressure (JVP) separates low-filling (hypovolaemic, distributive) from high-filling (cardiogenic, obstructive) states. Treat with ABCDE, oxygen, intravenous access, fluid boluses with reassessment (cautiously in cardiogenic shock), and the specific cause: control bleeding, antibiotics, intramuscular adrenaline, decompression, reperfusion. Escalate early for vasopressors or inotropes.",
    advanced:
      "Blood pressure is a poor early marker: compensation keeps it normal while flow falls, and a 'normal' pressure may be shock in someone usually hypertensive. Lactate rises from anaerobic metabolism but also from adrenergic stimulation and impaired clearance, so trends matter more than one value. Types overlap: late sepsis depresses the myocardium, haemorrhage with tamponade is both hypovolaemic and obstructive, and fluid responsiveness can be tested with a passive leg raise rather than assumed.",
  },
  normal: {
    beginner: "Blood pressure depends on how much the heart pumps and how tight the blood vessels are. Together they push oxygen-carrying blood into every organ.",
    student:
      "Mean arterial pressure equals cardiac output times systemic vascular resistance; cardiac output equals heart rate times stroke volume, set by preload, contractility and afterload. Oxygen delivery equals cardiac output times arterial oxygen content (mostly haemoglobin times saturation). Baroreflexes adjust heart rate and vascular tone to keep pressure steady.",
    advanced: "Tissues can raise oxygen extraction when delivery falls, up to a critical point; below it, consumption becomes delivery-dependent and anaerobic metabolism produces lactate.",
  },
  keyPoints: [
    "Shock is inadequate tissue oxygen delivery; hypotension is a late sign.",
    "Four types: hypovolaemic, cardiogenic, obstructive, distributive.",
    "Cold and empty (low JVP): hypovolaemic. Cold and full (high JVP): cardiogenic or obstructive. Warm: distributive.",
    "Measure lactate and urine output; reassess after every fluid bolus.",
    "Treat the cause and escalate early for vasopressors or inotropes.",
  ],
  mechanism: [
    {
      id: "delivery",
      kind: "trigger",
      label: "Oxygen delivery depends on cardiac output, vascular tone and haemoglobin",
      why: {
        beginner: "The heart, the blood vessels and the blood itself all have to work for oxygen to reach the organs.",
        student: "Mean arterial pressure = cardiac output x systemic vascular resistance; oxygen delivery = cardiac output x arterial oxygen content. Failure of preload, pump, flow path or vascular tone reduces delivery.",
      },
      claims: ["GMP-SHK-010"],
    },
    {
      id: "hypovol",
      kind: "process",
      label: "Preload falls from blood or fluid loss (hypovolaemic)",
      from: [{ id: "delivery", verb: "fails when", type: "causes" }],
      why: {
        beginner: "There is not enough blood in the vessels for the heart to pump.",
        student: "Haemorrhage, vomiting, diarrhoea, burns or third-space loss reduce venous return; stroke volume falls; vasoconstriction makes the skin cold and the JVP low.",
      },
      claims: ["GMP-SHK-010"],
    },
    {
      id: "cardio",
      kind: "process",
      label: "The pump fails (cardiogenic)",
      from: [{ id: "delivery", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The heart muscle or rhythm is too damaged to pump enough blood.",
        student: "Myocardial infarction, arrhythmia, acute valve failure or myocarditis reduce contractility; pressure backs up, raising JVP and causing pulmonary oedema.",
      },
      claims: ["GMP-SHK-010"],
    },
    {
      id: "obstruct",
      kind: "process",
      label: "Flow is blocked (obstructive)",
      from: [{ id: "delivery", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Something squeezes the heart or blocks blood leaving it.",
        student: "Tension pneumothorax and cardiac tamponade prevent filling; massive pulmonary embolism blocks right ventricular outflow. The JVP is high and the lungs often clear.",
      },
      claims: ["GMP-SHK-010"],
    },
    {
      id: "distrib",
      kind: "process",
      label: "Vessels dilate and leak (distributive)",
      from: [{ id: "delivery", verb: "fails when", type: "causes" }],
      predict: "Why are the hands often warm in early septic shock but cold in bleeding?",
      why: {
        beginner: "In severe infection or allergy, the blood vessels open too wide and leak, so pressure drops.",
        student: "Sepsis and anaphylaxis cause vasodilatation and capillary leak (relative hypovolaemia); spinal cord injury removes sympathetic tone (neurogenic); adrenal crisis removes cortisol's support of vascular tone.",
      },
      claims: ["GMP-SHK-010"],
    },
    {
      id: "bedside",
      kind: "sign",
      label: "Tachycardia, hypotension, confusion, oliguria; warm or cold, JVP low or high",
      from: [
        { id: "hypovol", verb: "shows as", type: "reveals" },
        { id: "cardio", verb: "shows as", type: "reveals" },
        { id: "obstruct", verb: "shows as", type: "reveals" },
        { id: "distrib", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "A fast pulse, low blood pressure, fast breathing, confusion and little urine; the feel of the hands and the neck veins hint at the type.",
        student: "Cold, clammy, low JVP: hypovolaemic. Cold, high JVP with crackles: cardiogenic. High JVP, clear lungs, tracheal deviation or muffled heart sounds: obstructive. Warm with bounding pulse, fever, rash or wheeze: distributive.",
      },
      claims: ["GMP-SHK-010"],
    },
    {
      id: "lactate",
      kind: "lab",
      label: "Raised lactate and metabolic acidosis",
      from: [{ id: "bedside", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Blood tests show the tissues are working without enough oxygen.",
        student: "Anaerobic glycolysis produces lactate; a raised level, or one that fails to fall with treatment, marks severity and guides resuscitation.",
      },
      claims: ["GMP-SHK-020"],
    },
    {
      id: "mof",
      kind: "complication",
      label: "Multi-organ failure and cardiac arrest",
      from: [{ id: "lactate", verb: "if uncorrected, leads to", type: "risk" }],
      why: "Prolonged hypoperfusion causes acute kidney injury, acute respiratory distress syndrome, liver injury, coagulopathy, encephalopathy and eventually cardiac arrest.",
      claims: ["GMP-SHK-010"],
    },
  ],
  mindMap: [
    { label: "Hypovolaemic", items: ["Haemorrhage (trauma, gastrointestinal, ruptured aneurysm, ectopic pregnancy)", "Vomiting and diarrhoea", "Burns", "Pancreatitis"] },
    { label: "Cardiogenic", items: ["Myocardial infarction", "Arrhythmia", "Acute valve failure", "Myocarditis", "Cardiomyopathy"] },
    { label: "Obstructive", items: ["Tension pneumothorax", "Cardiac tamponade", "Massive pulmonary embolism"] },
    { label: "Distributive", items: ["Sepsis", "Anaphylaxis", "Neurogenic shock", "Adrenal crisis"] },
    { label: "Red flags", items: ["Systolic pressure low for the patient", "Raised lactate", "New confusion", "Oliguria", "Mottled skin", "Not responding to fluid"] },
    { label: "Key tests", items: ["Blood gas with lactate", "Blood cultures", "12-lead ECG", "Bedside echocardiography", "Full blood count, clotting, crossmatch", "Urea, electrolytes, liver function"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bleeding, vomiting, diarrhoea or poor intake", node: "hypovol", presents: ["massive-haemorrhage", "haematemesis", "dehydration"] },
      { text: "Chest pain or palpitations before collapse", node: "cardio", presents: ["chest-pain", "palpitations"] },
      { text: "Sudden breathlessness after trauma, surgery or immobility", node: "obstruct", presents: ["breathlessness"] },
      { text: "Fever and rigors, or exposure to an allergen with itch and swelling", node: "distrib", presents: ["fever", "anaphylaxis-presentation"] },
      { text: "Confusion, drowsiness, little or no urine", node: "bedside", presents: ["confusion-acute-and-chronic", "oliguria-anuria"] },
    ],
    signs: [
      { text: "Tachycardia, hypotension, tachypnoea, prolonged capillary refill", node: "bedside", presents: ["low-blood-pressure", "deteriorating-patient"] },
      { text: "Cold clammy skin with flat neck veins", node: "hypovol" },
      { text: "Raised JVP with crackles and a gallop rhythm", node: "cardio" },
      { text: "Raised JVP with tracheal deviation, absent breath sounds or muffled heart sounds", node: "obstruct" },
      { text: "Warm flushed skin, fever, urticaria, wheeze or a purpuric rash", node: "distrib", presents: ["purpuric-petechial-rash", "wheeze"] },
    ],
    labs: [
      { text: "Raised lactate, metabolic acidosis", node: "lactate", claims: ["GMP-SHK-020"] },
      { text: "Low haemoglobin (late in bleeding), raised troponin, rising creatinine", node: "mof", claims: ["GMP-SHK-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE with full observations, early warning score and capillary refill; examine JVP, chest and skin",
        shows: {
          beginner: "Finds out how unwell the person is and gives clues to the type of shock.",
          student: "Hypotension, tachycardia, tachypnoea and altered mental state; JVP and peripheral temperature point to the type. Reassess after each intervention.",
        },
        node: "bedside",
        claims: ["GMP-SHK-020"],
      },
      { test: "Blood gas with lactate; blood cultures before antibiotics; full blood count, clotting, group and crossmatch, urea and electrolytes, liver function, CRP, troponin, glucose", shows: "Severity (lactate), source and cause (bleeding, infection, infarction, organ failure).", node: "lactate", claims: ["GMP-SHK-020"] },
      { test: "12-lead ECG and chest radiograph", shows: "Infarction, arrhythmia, pneumothorax, consolidation, pulmonary oedema.", node: "cardio", claims: ["GMP-SHK-020"] },
    ],
    confirmatory: [
      { test: "Bedside echocardiography and ultrasound", shows: "Pump function, pericardial effusion, right ventricular dilatation, empty or full inferior vena cava, free fluid.", node: "obstruct", claims: ["GMP-SHK-020"] },
      { test: "Source imaging as indicated: CT pulmonary angiography, CT abdomen, endoscopy", shows: "Pulmonary embolism, intra-abdominal source of bleeding or sepsis.", node: "hypovol", claims: ["GMP-SHK-020"] },
    ],
    definitive: [
      { test: "Urinary catheter for hourly output; arterial line and central venous access in critical care", shows: "Response to treatment and guide for vasopressors or inotropes.", node: "mof", claims: ["GMP-SHK-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE, high-flow oxygen, two wide-bore intravenous cannulas, call for senior help early", claims: ["GMP-SHK-020"] },
      { action: "Fluid bolus of crystalloid (500 mL in adults over less than 15 minutes; in suspected sepsis NICE uses 250 mL boluses up to 1,000 mL) and reassess; smaller boluses and caution if cardiogenic shock or heart failure", claims: ["GMP-SHK-020"] },
      { action: "Anaphylaxis: intramuscular adrenaline 500 micrograms (0.5 mL of 1 mg/mL) in adults, repeated after 5 minutes if needed", claims: ["GMP-SHK-020"] },
    ],
    firstLine: [
      { action: "Sepsis: blood cultures then broad-spectrum intravenous antibiotics within one hour in high-risk patients, source control", claims: ["GMP-SHK-020"] },
      { action: "Haemorrhage: stop the bleeding, activate the major haemorrhage protocol, transfuse blood products", claims: ["GMP-SHK-020"] },
      { action: "Obstructive: decompress tension pneumothorax, pericardiocentesis for tamponade, thrombolysis for massive pulmonary embolism", claims: ["GMP-SHK-020"] },
      { action: "Cardiogenic: treat the cause (reperfusion for infarction, correct arrhythmia), avoid fluid overload", claims: ["GMP-SHK-020"] },
    ],
    definitive: [
      { action: "Vasopressors (noradrenaline first in septic shock) for hypotension despite fluid, targeting a mean arterial pressure of about 65 mmHg; inotropes for pump failure", claims: ["GMP-SHK-020"] },
      { action: "Adrenal crisis: intravenous hydrocortisone and fluids; neurogenic shock: fluids and vasopressors with spinal precautions", claims: ["GMP-SHK-020"] },
    ],
    escalation: [
      { action: "Critical care referral for shock not responding to initial fluid; cardiology, surgery or interventional radiology for the cause; treatment escalation plan agreed with the patient where possible", claims: ["GMP-SHK-020"] },
    ],
  },
  reasoning: [
    { answer: "Oxygen delivery depends on cardiac output (preload, contractility, afterload, rate), vascular tone and arterial oxygen content." },
    { answer: "Loss of volume, pump failure, obstruction to flow or vasodilatation with leak reduces delivery below tissue needs." },
    { answer: "Cells switch to anaerobic metabolism; lactate and acidosis rise; organs fail in turn, ending in cardiac arrest." },
    { answer: "Tachycardia, tachypnoea, hypotension, confusion, oliguria, with warm or cold peripheries and low or high JVP." },
    { answer: "Commonest: sepsis and hypovolaemia (bleeding or fluid loss). Then cardiogenic (infarction, arrhythmia). Rarer but rapidly fatal and reversible: tension pneumothorax, tamponade, massive pulmonary embolism, anaphylaxis, adrenal crisis." },
    { answer: "Hypotension, rising lactate, new confusion, oliguria, mottling, no response to fluid, signs of tension or tamponade." },
    { answer: "Restore delivery (oxygen, fluid or blood, vasopressors or inotropes) while treating the cause at once: antibiotics, haemorrhage control, adrenaline, decompression, reperfusion." },
    { answer: "The type of shock decides fluid volume and drug choice; response to the first bolus decides escalation to critical care." },
  ],
  twist: {
    change: "After the first fluid bolus her blood pressure is unchanged, her JVP is now raised, she has new crackles at both bases and the ECG shows ST elevation in V1 to V4.",
    consequence: "A cardiogenic component (myocardial infarction, or sepsis-related myocardial depression) means more fluid will cause pulmonary oedema. Stop boluses, get an urgent echocardiogram and cardiology review, and escalate to critical care for inotropes or vasopressors.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient losing blood has cold peripheries while a patient with early septic shock often has warm peripheries, even though both are hypotensive.",
      prompt: "Consider systemic vascular resistance in each.",
      keyPoints: ["MAP = cardiac output x SVR", "Haemorrhage lowers preload and cardiac output", "Baroreflex vasoconstriction raises SVR: cold skin", "Sepsis causes vasodilatation: low SVR", "Skin is warm despite low pressure"],
      model: "In haemorrhage, falling preload lowers cardiac output; baroreflex-driven vasoconstriction raises systemic vascular resistance to defend pressure, shunting blood away from the skin, which becomes cold. In early sepsis, inflammatory mediators cause vasodilatation, so resistance is low and cardiac output often high, and the skin stays warm despite hypotension.",
      rule: "Cold: low output; warm: low resistance.",
    },
    q2: {
      kind: "recognition",
      stem: "A 23-year-old woman collapses minutes after eating at a restaurant. She has widespread urticaria, a swollen tongue, wheeze and blood pressure 70/40 mmHg.",
      prompt: "What is the diagnosis and the first drug?",
      keyPoints: ["Rapid onset after likely allergen", "Skin and mucosal involvement", "Airway and breathing problem", "Hypotension", "Anaphylaxis: intramuscular adrenaline"],
      model: "Anaphylactic (distributive) shock. Give intramuscular adrenaline into the anterolateral thigh immediately, call for help, lie her flat with legs raised if breathing allows, high-flow oxygen and intravenous fluid; repeat adrenaline if no improvement.",
      answerLabel: "Anaphylaxis",
      rule: "Anaphylaxis: adrenaline first, everything else second.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 64-year-old man three days after hip surgery becomes suddenly breathless and hypotensive. His JVP is raised, his chest is clear and his trachea is central. ECG shows sinus tachycardia and right ventricular strain.",
      lead: "Which type of shock is most likely?",
      options: [
        { text: "Obstructive shock from massive pulmonary embolism", why: "Correct. Post-operative, raised JVP, clear chest and right ventricular strain." },
        { text: "Hypovolaemic shock from post-operative bleeding", why: "The JVP would be low.", errorType: "discrimination" },
        { text: "Cardiogenic shock from left ventricular failure", why: "Would cause crackles and pulmonary oedema.", errorType: "discrimination" },
        { text: "Septic shock", why: "Too abrupt, with no infection features and a raised JVP.", errorType: "discrimination" },
        { text: "Tension pneumothorax", why: "The trachea is central and breath sounds are not described as absent.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "High JVP with clear lungs points to obstruction; the setting and right heart strain point to pulmonary embolism.",
      rule: "Full neck, clear chest: obstruction.",
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old man with suspected septic shock from a urinary source has blood pressure 82/46 mmHg. Antibiotics are about to be given.",
      lead: "Which test should be taken before the antibiotics, without delaying them?",
      options: [
        { text: "Blood cultures", why: "Correct. Take them first, but do not delay antibiotics to obtain them." },
        { text: "CT abdomen and pelvis", why: "May be needed for source control but should not delay antibiotics.", errorType: "sequencing" },
        { text: "Echocardiogram", why: "Useful for fluid and drug decisions, not before antibiotics.", errorType: "sequencing" },
        { text: "Procalcitonin", why: "Does not change the need for immediate antibiotics.", errorType: "application" },
        { text: "Urine culture only", why: "Useful, but blood cultures are the priority in shock.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Cultures before antibiotics maximise the chance of identifying the organism, but treatment must start within the hour.",
      rule: "Cultures, then antibiotics: within the hour.",
    },
    q5: {
      kind: "management",
      stem: "A 77-year-old woman with sepsis from pneumonia remains hypotensive (mean arterial pressure 55 mmHg) after appropriate fluid boluses. Her lactate is rising.",
      lead: "What is the next step?",
      options: [
        { text: "Refer to critical care for noradrenaline", why: "Correct. Fluid-refractory septic shock needs a vasopressor, with noradrenaline first-line." },
        { text: "Continue giving fluid boluses until pressure normalises", why: "Excess fluid causes oedema and harm once the patient is not fluid-responsive.", errorType: "threshold" },
        { text: "Intravenous furosemide", why: "Would worsen hypotension.", errorType: "mechanism" },
        { text: "Oral antibiotics and ward observation", why: "She is in septic shock and needs intravenous treatment and escalation.", errorType: "application" },
        { text: "Dobutamine alone", why: "An inotrope, not first-line for vasodilatory hypotension.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "When fluid does not restore perfusion in sepsis, start a vasopressor in critical care, targeting a mean arterial pressure around 65 mmHg.",
      rule: "Fluid-refractory sepsis: noradrenaline.",
      safetyCritical: true,
    },
  },
  levels: {
    "Oxygen delivery depends on cardiac output, vascular tone and haemoglobin": { beginner: "Heart, vessels and blood carry oxygen" },
    "Preload falls from blood or fluid loss (hypovolaemic)": { beginner: "Not enough blood" },
    "The pump fails (cardiogenic)": { beginner: "The heart cannot pump" },
    "Flow is blocked (obstructive)": { beginner: "Something blocks the flow" },
    "Vessels dilate and leak (distributive)": { beginner: "Vessels open too wide" },
    "Tachycardia, hypotension, confusion, oliguria; warm or cold, JVP low or high": { beginner: "Fast pulse, low pressure, confused" },
    "Raised lactate and metabolic acidosis": { beginner: "Blood shows oxygen shortage" },
    "Multi-organ failure and cardiac arrest": { beginner: "Organs fail one by one" },
  },
  enquiry: {
    opening: "How much fluid to give a shocked patient sounds like a simple question; it is one of the most argued-over in acute medicine.",
    questions: [
      {
        question: "How much intravenous fluid should a patient in septic shock receive?",
        status: "debated",
        answer: {
          beginner: "Some fluid helps, but too much can make the lungs and tissues waterlogged. Doctors give it in small amounts and check the effect each time.",
          student: "Initial fluid resuscitation is standard, but once a patient stops responding, extra fluid causes oedema and organ dysfunction. Trials comparing restrictive and liberal strategies, and earlier vasopressors, have not shown a clear winner, so practice favours repeated small boluses with reassessment.",
          advanced: "Fluid responsiveness is dynamic and poorly predicted by static measures such as central venous pressure; passive leg raising and changes in stroke volume are better. Trial populations differ in how much fluid was given before enrolment, which may hide differences between strategies.",
        },
        discriminate: "Does early noradrenaline with restricted fluid reduce mortality compared with a standard fluid-first approach in a defined septic shock population?",
        limits: "Fluid given before randomisation and heterogeneity of sepsis blur trial comparisons.",
        claims: ["GMP-SHK-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-SHK-010", text: "Determinants of mean arterial pressure and oxygen delivery; hypovolaemic, cardiogenic, obstructive and distributive shock and their causes; compensatory physiology; bedside discrimination by peripheral temperature and JVP; lactate and anaerobic metabolism; multi-organ failure; uncertainty about fluid volume in septic shock. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-SHK-020", text: "ABCDE with early warning score; blood gas with lactate, blood cultures and bloods; ECG and chest radiograph; bedside echocardiography and source imaging; urinary catheter and invasive monitoring; oxygen and wide-bore access; 500 mL crystalloid bolus over less than 15 minutes with reassessment, cautious in cardiogenic shock; intramuscular adrenaline 500 micrograms for adult anaphylaxis, repeated after 5 minutes; antibiotics within one hour for high-risk sepsis; major haemorrhage protocol; decompression, pericardiocentesis and thrombolysis for obstructive causes; reperfusion and arrhythmia control for cardiogenic shock; noradrenaline first for septic shock targeting mean arterial pressure about 65 mmHg; hydrocortisone for adrenal crisis; critical care escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
