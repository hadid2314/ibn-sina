import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Shock: the four mechanisms, recognition and first-hour treatment. Teaching draft, not clinically reviewed.
 * Investigation and management points are general UK teaching and have not been checked against guidance.
 */
export const shock: TopicPage = {
  slug: "shock",
  vignette: {
    text:
      "A 79-year-old woman is brought from her care home drowsy and muddled. For two days she has had a fever and offensive urine. Her heart rate is 124 per minute, blood pressure 84/46 mmHg, respiratory rate 28 per minute and temperature 38.9 degrees Celsius. Her hands are warm and flushed with a bounding pulse, she has passed almost no urine since morning, and her lactate is 5.1 mmol/L.",
    question: "Her hands are warm and her pulse is bounding, so why are her brain and kidneys failing?",
    reveal:
      "Septic (distributive) shock from a urinary source. Inflammatory mediators have dilated her vessels and made capillaries leaky, so although the heart is pumping hard, the pressure driving blood through the organs is too low and blood is poorly distributed. The raised lactate shows that tissues are short of oxygen. She needs oxygen, blood cultures, intravenous antibiotics and fluid boluses within the hour, with early critical care review if her pressure does not respond.",
  },
  summary: {
    beginner:
      "Shock means the body's organs are not getting enough blood and oxygen to work. It happens when there is too little blood, when the heart cannot pump, when something blocks the flow, or when the blood vessels open so wide that pressure falls. The person becomes fast-breathing, confused and often cold and clammy, and passes little urine. It is an emergency and treatment depends on the cause.",
    student:
      "Shock is acute circulatory failure with inadequate tissue oxygen delivery. Four mechanisms: hypovolaemic (haemorrhage, fluid loss), cardiogenic (myocardial infarction, arrhythmia, acute valve failure), obstructive (massive pulmonary embolism, tension pneumothorax, cardiac tamponade) and distributive (sepsis, anaphylaxis, neurogenic). Recognise it by tachycardia, hypotension, prolonged capillary refill time, cool or mottled skin, confusion, oliguria and raised lactate; hypotension is late. Treat with an ABCDE approach, high-flow oxygen, wide-bore access and a fluid bolus unless the shock is cardiogenic, while finding and treating the cause: blood for haemorrhage, antibiotics for sepsis, intramuscular adrenaline for anaphylaxis, reperfusion for infarction, decompression for tension pneumothorax or tamponade.",
    advanced:
      "Mean arterial pressure is cardiac output multiplied by systemic vascular resistance, and each type of shock is a failure of preload, pump, outflow or resistance. The types overlap: sepsis depresses the myocardium and causes relative hypovolaemia. Blood pressure is a poor measure of tissue perfusion, so lactate, urine output and mental state are followed alongside it. Prolonged shock injures the endothelium and mitochondria, and organ failure may then progress even after pressure is restored.",
  },
  normal: {
    beginner: "The heart pumps blood through vessels that tighten or relax to keep pressure steady, so every organ gets the oxygen it needs.",
    student:
      "Oxygen delivery depends on cardiac output (heart rate multiplied by stroke volume), haemoglobin and oxygen saturation. Stroke volume depends on preload, contractility and afterload. Baroreceptors defend blood pressure through sympathetic tachycardia and vasoconstriction, and the kidney retains salt and water through the renin-angiotensin-aldosterone system.",
    advanced: "When delivery falls, tissues first extract more oxygen; lactate rises once extraction can no longer compensate.",
  },
  keyPoints: [
    "Shock is inadequate tissue perfusion, not a blood pressure number: hypotension is a late sign.",
    "Four mechanisms: hypovolaemic, cardiogenic, obstructive, distributive.",
    "Cold and clammy suggests low output; warm and flushed suggests distributive shock.",
    "Raised JVP in a shocked patient points to a cardiogenic or obstructive cause.",
    "Treat the cause while resuscitating; give fluid cautiously in cardiogenic shock.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Volume loss, pump failure, obstruction or vasodilatation",
      why: {
        beginner: "Too little blood, a heart that cannot pump, a blockage to flow, or vessels that have opened too wide.",
        student: "Hypovolaemic: low preload. Cardiogenic: low contractility or an arrhythmia. Obstructive: blood cannot enter or leave the heart. Distributive: low systemic vascular resistance with maldistributed flow.",
      },
      claims: ["CV-SHK-010"],
    },
    {
      id: "delivery",
      kind: "process",
      label: "Cardiac output or perfusion pressure falls",
      from: [{ id: "cause", verb: "lowers output or resistance, so", type: "causes" }],
      why: {
        beginner: "Less blood reaches the organs each minute, or it arrives at too low a pressure to get through them.",
        student: "Oxygen delivery falls below demand. In distributive shock output may be high, but pressure is low and flow bypasses the tissues that need it.",
      },
      claims: ["CV-SHK-010"],
    },
    {
      id: "comp",
      kind: "compensation",
      label: "Sympathetic drive: tachycardia and vasoconstriction",
      from: [{ id: "delivery", verb: "unloads baroreceptors, triggering", type: "compensates" }],
      predict: "The body diverts blood from skin, gut and kidneys to protect the heart and brain. What will the skin look like, and what happens to blood pressure early on?",
      why: {
        beginner: "The body speeds the heart and squeezes the vessels to skin, gut and kidneys to keep blood going to the heart and brain.",
        student: "Compensation maintains blood pressure at first, so a normal systolic pressure does not exclude shock. A narrow pulse pressure, tachycardia and tachypnoea come before hypotension. Beta-blockers, pacemakers and athletic fitness can hide the tachycardia.",
      },
      claims: ["CV-SHK-010"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Cool, mottled skin and slow capillary refill",
      from: [{ id: "comp", verb: "diverts blood from the skin, giving", type: "reveals" }],
      why: "Peripheral vasoconstriction in hypovolaemic, cardiogenic and obstructive shock. Early septic and anaphylactic shock are the exception, with warm, flushed peripheries.",
      claims: ["CV-SHK-010"],
    },
    {
      id: "organ",
      kind: "symptom",
      label: "Confusion, breathlessness, little urine",
      from: [{ id: "delivery", verb: "starves organs, causing", type: "causes" }],
      why: {
        beginner: "The brain becomes muddled, the kidneys stop making urine, and breathing speeds up.",
        student: "Cerebral hypoperfusion causes agitation then drowsiness; renal hypoperfusion causes oliguria; tachypnoea compensates for metabolic acidosis.",
      },
      claims: ["CV-SHK-010"],
    },
    {
      id: "lactate",
      kind: "lab",
      label: "Raised lactate and metabolic acidosis",
      from: [{ id: "delivery", verb: "forces anaerobic metabolism, shown by", type: "reveals" }],
      why: {
        beginner: "Cells without enough oxygen make lactic acid, which can be measured in the blood.",
        student: "Lactate above 2 mmol/L suggests tissue hypoperfusion, and a falling lactate is a sign that resuscitation is working. Blood gas shows a raised anion gap metabolic acidosis.",
      },
      claims: ["CV-SHK-020"],
    },
    {
      id: "decomp",
      kind: "process",
      label: "Compensation fails: hypotension",
      from: [{ id: "comp", verb: "is eventually overwhelmed, leading to", type: "worsens" }],
      why: "Blood pressure falls once tachycardia and vasoconstriction can no longer offset the loss of output. Coronary perfusion then falls and the heart itself weakens, which accelerates the decline.",
      claims: ["CV-SHK-010"],
    },
    {
      id: "mof",
      kind: "complication",
      label: "Multi-organ failure and cardiac arrest",
      from: [{ id: "decomp", verb: "if not reversed causes", type: "risk" }],
      why: {
        beginner: "Organs that go without oxygen for too long are damaged: kidneys, lungs, liver, gut and heart can all fail.",
        student: "Acute kidney injury, acute respiratory distress syndrome, ischaemic hepatitis, gut ischaemia, disseminated intravascular coagulation and myocardial depression. Endothelial and mitochondrial injury can make this irreversible.",
      },
      claims: ["CV-SHK-010"],
    },
  ],
  mindMap: [
    { label: "Hypovolaemic", items: ["Haemorrhage", "Vomiting and diarrhoea", "Burns", "Diabetic ketoacidosis", "Third-space loss"] },
    { label: "Cardiogenic", items: ["Myocardial infarction", "Arrhythmia", "Acute valve failure", "Myocarditis", "Decompensated heart failure"] },
    { label: "Obstructive", items: ["Massive pulmonary embolism", "Tension pneumothorax", "Cardiac tamponade"] },
    { label: "Distributive", items: ["Sepsis", "Anaphylaxis", "Neurogenic (spinal cord injury)", "Adrenal crisis"] },
    { label: "Recognition", items: ["Tachycardia", "Tachypnoea", "Slow capillary refill", "Confusion", "Oliguria", "Raised lactate", "Hypotension (late)"] },
    { label: "First hour", items: ["ABCDE", "Oxygen", "Wide-bore access", "Fluid bolus", "Bloods and cultures", "Treat the cause", "Call for help"] },
  ],
  presentation: {
    symptoms: [
      { text: "Confusion, agitation or drowsiness", node: "organ", presents: ["confusion-acute-and-chronic", "decreased-loss-of-consciousness"] },
      { text: "Breathlessness and fast breathing", node: "organ", presents: ["breathlessness"] },
      { text: "Passing little or no urine", node: "organ", presents: ["oliguria-anuria"] },
      { text: "Symptoms of the cause: bleeding, chest pain, fever, rash and wheeze after an allergen", node: "cause", presents: ["massive-haemorrhage", "anaphylaxis-presentation"] },
    ],
    signs: [
      { text: "Tachycardia, weak thready pulse, narrow pulse pressure", node: "comp", presents: ["shock-presentation"] },
      { text: "Cool, clammy, mottled peripheries; capillary refill over 2 seconds", node: "skin" },
      { text: "Warm, flushed skin with a bounding pulse in early sepsis or anaphylaxis", node: "cause" },
      { text: "Hypotension", node: "decomp", presents: ["low-blood-pressure", "deteriorating-patient"] },
      { text: "Raised JVP in cardiogenic and obstructive shock; flat neck veins in hypovolaemia", node: "cause" },
      { text: "Bradycardia with hypotension and warm skin after spinal injury (neurogenic shock)", node: "cause" },
    ],
    labs: [
      { text: "Raised lactate, metabolic acidosis on blood gas", node: "lactate", claims: ["CV-SHK-020"] },
      { text: "Rising urea and creatinine, deranged liver tests, abnormal clotting", node: "mof" },
      { text: "Haemoglobin may be normal early in acute haemorrhage", node: "cause" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment with observations, capillary refill, urine output and an early warning score",
        shows: {
          beginner: "How sick the person is, and clues to which kind of shock this is.",
          student: "Skin temperature, JVP, heart sounds, chest signs and a look for bleeding or infection sort the four mechanisms at the bedside.",
        },
        node: "skin",
        claims: ["CV-SHK-020"],
      },
      { test: "Blood gas with lactate, glucose, FBC, renal and liver function, clotting, group and crossmatch, blood cultures", shows: "Severity of hypoperfusion, organ injury, and preparation for transfusion or antibiotics.", node: "lactate", claims: ["CV-SHK-020"] },
      { test: "12-lead ECG and chest X-ray", shows: "Infarction or arrhythmia; pneumothorax, pulmonary oedema or pneumonia.", node: "cause", claims: ["CV-SHK-020"] },
    ],
    confirmatory: [
      { test: "Bedside echocardiography and focused ultrasound", shows: "Poor ventricular function, a dilated right ventricle, pericardial fluid, an empty ventricle, or free abdominal fluid.", node: "cause", claims: ["CV-SHK-020"] },
      { test: "Troponin, urine dip and culture, pregnancy test where relevant, serum tryptase after anaphylaxis", shows: "Evidence for a specific cause.", node: "cause", claims: ["CV-SHK-020"] },
    ],
    definitive: [
      { test: "Imaging or procedure directed at the cause", shows: "CT for bleeding or a septic source, CT pulmonary angiography, endoscopy for gastrointestinal haemorrhage, coronary angiography for infarction.", node: "cause", claims: ["CV-SHK-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for senior help, give high-flow oxygen, secure two wide-bore cannulae, attach monitoring and insert a urinary catheter", claims: ["CV-SHK-020"] },
      { action: "Fluid bolus: 500 mL of crystalloid over less than 15 minutes, then reassess; repeat according to response. In suspected sepsis, NICE now uses 250 mL boluses up to 1,000 mL (see the sepsis page)", detail: "Use smaller boluses and extra caution in heart failure. Withhold fluid if shock is cardiogenic with pulmonary oedema.", claims: ["CV-SHK-002", "CV-SHK-020"] },
      { action: "Anaphylaxis: intramuscular adrenaline 500 micrograms (0.5 mL of 1 in 1000) into the anterolateral thigh for an adult, remove the trigger, lie flat with legs raised; repeat after 5 minutes if no better", claims: ["CV-SHK-004", "CV-SHK-020"] },
      { action: "Tension pneumothorax: immediate decompression without waiting for a chest X-ray", claims: ["CV-SHK-020"] },
    ],
    firstLine: [
      { action: "Haemorrhage: control the bleeding, activate the major haemorrhage protocol, give blood products early and tranexamic acid in trauma or postpartum bleeding", claims: ["CV-SHK-003", "CV-SHK-020"] },
      { action: "Sepsis: blood cultures, lactate, intravenous broad-spectrum antibiotics, fluids, oxygen if needed and urine output monitoring within the first hour; find and control the source", claims: ["CV-SHK-001", "CV-SHK-020"] },
      { action: "Cardiogenic: treat the cause (urgent reperfusion for infarction, cardioversion for an unstable arrhythmia) and avoid fluid overload", claims: ["CV-SHK-020"] },
    ],
    definitive: [
      { action: "Obstructive: thrombolysis for massive pulmonary embolism, pericardial drainage for tamponade, chest drain after decompression of a tension pneumothorax", claims: ["CV-SHK-020"] },
      { action: "Definitive control of the source: surgery, endoscopy or interventional radiology for bleeding; drainage of infected collections", claims: ["CV-SHK-020"] },
    ],
    escalation: [
      { action: "Refer to critical care if shock persists after initial fluid resuscitation: vasopressors such as noradrenaline through central access, inotropes, invasive monitoring and organ support", claims: ["CV-SHK-020"] },
    ],
  },
  reasoning: [
    { answer: "Organs need a steady supply of oxygenated blood at adequate pressure, set by cardiac output and vascular resistance." },
    { answer: "Preload, the pump, the outflow path or vascular tone fails, and oxygen delivery falls below demand." },
    { answer: "Compensation hides the problem at first; then pressure falls, cells turn to anaerobic metabolism and organs fail." },
    { answer: "A fast pulse, fast breathing, slow capillary refill, confusion, oliguria and raised lactate; hypotension late." },
    { answer: "Between the four types: neck veins, skin temperature, chest signs and history separate them. A vasovagal faint and drug-induced hypotension are mimics." },
    { answer: "Falling consciousness, systolic pressure that does not respond to fluid, rising lactate, a raised JVP with shock, stridor or wheeze with rash, and ongoing bleeding." },
    { answer: "Restore oxygen delivery while reversing the cause: fill an empty circulation, support or unload a failing pump, relieve an obstruction, and tighten dilated vessels." },
    { answer: "Signs of pulmonary oedema or a raised JVP argue against more fluid; a rash and wheeze call for adrenaline; trauma or bleeding calls for blood, not crystalloid." },
  ],
  twist: {
    change: "A different patient has the same heart rate and blood pressure, but his hands are cold and clammy, his JVP is raised, he has crackles to the mid-zones and his ECG shows anterior ST elevation.",
    consequence: "This is cardiogenic shock from myocardial infarction. Large fluid boluses would worsen pulmonary oedema; he needs urgent reperfusion and cardiology and critical care support.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "A young man has lost a large amount of blood but his blood pressure is 118/90 mmHg. Explain why his blood pressure is maintained and which signs show he is in shock.",
      prompt: "What does the sympathetic nervous system do when venous return falls?",
      keyPoints: ["Fall in venous return and stroke volume", "Baroreceptor reflex: tachycardia and vasoconstriction", "Systolic maintained, diastolic rises: narrow pulse pressure", "Cool skin, slow capillary refill, tachypnoea, falling urine output"],
      model: "Blood loss lowers venous return and stroke volume. Baroreceptors trigger sympathetic tachycardia and vasoconstriction, which keep systolic pressure up and raise diastolic pressure, so the pulse pressure narrows. Shock is shown by tachycardia, cool peripheries, slow capillary refill, tachypnoea and falling urine output. Hypotension appears only when compensation fails.",
      rule: "A normal systolic does not exclude shock.",
    },
    q2: {
      kind: "recognition",
      stem: "A man stabbed in the left chest is hypotensive and tachycardic. His neck veins are distended, heart sounds are muffled, and both lungs have equal air entry with a central trachea.",
      prompt: "Which type of shock is this, and what is the cause?",
      keyPoints: ["Hypotension", "Raised JVP", "Muffled heart sounds", "Normal breath sounds exclude tension pneumothorax"],
      model: "Obstructive shock from cardiac tamponade. Blood in the pericardium stops the heart filling. Hypotension, distended neck veins and muffled heart sounds are Beck's triad, and equal air entry makes tension pneumothorax unlikely.",
      answerLabel: "Cardiac tamponade (obstructive shock)",
      rule: "Shock with full neck veins: pump or obstruction.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 25-year-old motorcyclist with a cervical spine injury has a blood pressure of 78/40 mmHg, heart rate of 48 per minute and warm, dry, pink legs. There is no evidence of bleeding on imaging.",
      lead: "Which type of shock is most likely?",
      options: [
        { text: "Neurogenic shock", why: "Correct. Loss of sympathetic outflow causes vasodilatation and unopposed vagal bradycardia." },
        { text: "Hypovolaemic shock", why: "Would cause tachycardia with cold peripheries, and bleeding has been excluded.", errorType: "discrimination" },
        { text: "Cardiogenic shock", why: "Expect cold peripheries, a raised JVP and pulmonary oedema.", errorType: "discrimination" },
        { text: "Septic shock", why: "Warm peripheries fit, but sepsis causes tachycardia and needs a source of infection; it does not appear suddenly after trauma.", errorType: "reading" },
        { text: "Tension pneumothorax", why: "Gives tachycardia, distended neck veins and unilateral chest signs.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Bradycardia with hypotension and warm skin after cord injury is the pattern of lost sympathetic tone. In trauma, bleeding must still be excluded first.",
      rule: "Slow, warm and hypotensive after spinal injury: neurogenic.",
    },
    q4: {
      kind: "management",
      stem: "Ten minutes after starting an intravenous antibiotic, a 40-year-old woman develops widespread urticaria, lip swelling, wheeze and a blood pressure of 76/40 mmHg.",
      lead: "Which is the most appropriate immediate treatment?",
      options: [
        { text: "Intramuscular adrenaline 500 micrograms", why: "Correct. First-line treatment for anaphylaxis, into the anterolateral thigh, with the infusion stopped." },
        { text: "Intravenous chlorphenamine", why: "Antihistamines treat skin symptoms and are not life-saving.", errorType: "sequencing" },
        { text: "Intravenous hydrocortisone", why: "Slow in onset and not part of immediate treatment.", errorType: "sequencing" },
        { text: "Intravenous adrenaline 1 mg bolus", why: "This is the cardiac arrest dose and is dangerous in a patient with a pulse.", errorType: "threshold" },
        { text: "Nebulised salbutamol alone", why: "May help wheeze but does not treat the circulatory collapse.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Adrenaline reverses vasodilatation, bronchospasm and mediator release. Fluids follow, and the dose is repeated after 5 minutes if there is no improvement.",
      rule: "Anaphylaxis: intramuscular adrenaline first.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 68-year-old man with an inferior myocardial infarction two hours ago is cold, clammy and confused with a blood pressure of 80/50 mmHg, a raised JVP and crackles throughout both lungs.",
      lead: "Which action is most likely to cause harm?",
      options: [
        { text: "Rapid infusion of 2 litres of crystalloid", why: "Correct. The pump has failed and the lungs are already flooded; large volumes worsen pulmonary oedema." },
        { text: "Urgent discussion about coronary reperfusion", why: "This treats the cause.", errorType: "application" },
        { text: "Oxygen to target saturation", why: "Appropriate in a hypoxic, shocked patient.", errorType: "knowledge" },
        { text: "Early critical care referral for inotropes", why: "Appropriate support for cardiogenic shock.", errorType: "application" },
        { text: "Continuous ECG monitoring", why: "Arrhythmias are common and treatable.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Fluid helps when preload is low. In cardiogenic shock with pulmonary oedema, filling pressures are already high.",
      rule: "Wet lungs and a raised JVP: do not pour in fluid.",
      safetyCritical: true,
    },
  },
  levels: {
    "Volume loss, pump failure, obstruction or vasodilatation": { beginner: "Too little blood, a weak pump, a blockage or wide-open vessels" },
    "Cardiac output or perfusion pressure falls": { beginner: "Too little blood reaches the organs" },
    "Sympathetic drive: tachycardia and vasoconstriction": { beginner: "The heart speeds up and vessels tighten" },
    "Cool, mottled skin and slow capillary refill": { beginner: "Cold, blotchy skin" },
    "Confusion, breathlessness, little urine": { beginner: "Muddled, breathless, passing little urine" },
    "Raised lactate and metabolic acidosis": { beginner: "Acid builds up in the blood" },
    "Compensation fails: hypotension": { beginner: "Blood pressure finally drops" },
    "Multi-organ failure and cardiac arrest": { beginner: "Organs fail and the heart may stop" },
  },
  enquiry: {
    opening: "Giving fluid to a shocked patient feels obviously right. How much to give is much less obvious.",
    questions: [
      {
        question: "How much intravenous fluid should a patient in septic shock receive, and when should vasopressors take over?",
        status: "debated",
        answer: {
          beginner: "Some fluid helps refill the circulation, but too much leaks out of the vessels into the lungs and tissues. Doctors give it in measured amounts, check the effect each time, and move to medicines that tighten the vessels if pressure stays low.",
          student: "Fluid raises cardiac output only if the heart is on the rising part of its filling curve. In sepsis the capillaries leak, so much of a bolus leaves the circulation and contributes to oedema. Practice is to give boluses with reassessment and to start vasopressors early if hypotension persists.",
          advanced: "Trials comparing more liberal with more restrictive fluid strategies after initial resuscitation have not shown a clear winner, and the best way to predict who will respond to fluid at the bedside is still discussed. The balance between restoring preload and avoiding fluid overload is individual.",
        },
        discriminate: "A rise in stroke volume or blood pressure after a small bolus or a passive leg raise suggests the patient will benefit from more fluid; no response suggests they will not.",
        limits: "Trial populations and usual-care arms differ, and results from intensive care may not transfer to the first hour on a ward.",
        claims: ["CV-SHK-010"],
      },
    ],
  },
  sources: [S.rcukAnaphylaxis, S.ng39, S.cg174, S.ng253, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-SHK-010", text: "Determinants of oxygen delivery and blood pressure, the four mechanisms of shock and their causes, baroreceptor compensation and why hypotension is late, bedside features that separate the types, anaerobic metabolism, progression to multi-organ failure, and the physiology of fluid responsiveness. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-SHK-001", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "CV-SHK-002", text: "NICE CG174 (adults in hospital): assess fluid and electrolyte needs at every ward review and give IV fluids only when oral or enteral routes cannot meet them (the 5 Rs: resuscitation, routine maintenance, replacement, redistribution, reassessment). Signs that urgent fluid resuscitation may be needed: systolic BP below 100 mmHg, heart rate above 90, capillary refill over 2 seconds or cold peripheries, respiratory rate above 20, NEWS 5 or more, or a positive passive leg raise. Assess history, fluid status (pulse, BP, capillary refill, JVP, oedema, postural hypotension), NEWS, fluid balance, weight, FBC and U&E. Resuscitate with a crystalloid containing 130 to 154 mmol/L sodium, 500 mL over less than 15 minutes, reassessing with ABCDE and lactate or base excess. Routine maintenance: 25 to 30 mL/kg/day water with about 1 mmol/kg/day sodium, potassium and chloride and 50 to 100 g/day glucose (20 to 25 mL/kg/day if older, frail, with renal or cardiac failure, or at refeeding risk); do not add potassium to IV fluid bags (dangerous). Monitor at least daily U&E and fluid balance.", source: "nice-cg174", locator: "Recommendations 1.1.1 to 1.4.4", review: "unreviewed" },
    { id: "CV-SHK-003", text: "Major trauma: destination usually a major trauma centre. Drug-assisted rapid sequence induction is the definitive airway if the patient cannot maintain airway or ventilation, ideally within 45 minutes of the call. Decompress suspected tension pneumothorax only with haemodynamic instability or severe respiratory compromise, by open thoracostomy then chest drain; occlusive dressing for open pneumothorax. Direct pressure for external bleeding, tourniquet if that fails in major limb trauma, pelvic binder for suspected pelvic bleeding after blunt high-energy trauma. Intravenous tranexamic acid as soon as possible with active or suspected bleeding, not after 3 hours unless hyperfibrinolysis. Rapidly reverse anticoagulation when bleeding: prothrombin complex concentrate for vitamin K antagonists (not plasma), haematology advice for others. Activate the major haemorrhage protocol on haemodynamic status and response to volume. Restrictive volume resuscitation until bleeding is controlled (less restrictive if brain injury dominates); no crystalloids for active bleeding in hospital; plasma to red cells 1:1, then switch to a protocol guided by coagulation results. Unstable and not responding: minimal imaging (chest and pelvis X-ray or FAST) to direct intervention; negative FAST does not exclude bleeding; immediate CT if responding or stable, without FAST first; whole-body CT for adults with blunt major trauma and suspected multiple injuries.", source: "nice-ng39", locator: "NG39 1.1.1, 1.2.1 to 1.2.3, 1.3.4 to 1.3.7, 1.4.1 to 1.4.5, 1.5.1 to 1.5.34", review: "unreviewed" },
    { id: "CV-SHK-004", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "CV-SHK-020", text: "ABCDE assessment and initial tests including lactate; lactate above 2 mmol/L as a marker of hypoperfusion; a 500 mL crystalloid bolus over less than 15 minutes with reassessment and caution in heart failure; first-hour sepsis care; major haemorrhage protocol and tranexamic acid; intramuscular adrenaline 500 micrograms for adult anaphylaxis repeated after 5 minutes; reperfusion in cardiogenic shock; decompression, drainage or thrombolysis for obstructive causes; critical care referral for vasopressors. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
