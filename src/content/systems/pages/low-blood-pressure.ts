import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Low blood pressure (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 */
export const lowBloodPressure: TopicPage = {
  slug: "low-blood-pressure",
  vignette: {
    text:
      "A 74-year-old woman is seen on the ward because the night nurse recorded a blood pressure of 84/50 mmHg. She was admitted two days ago with a urinary infection. She feels light-headed when she sits up, her hands are warm, her heart rate is 112 beats per minute, she has passed little urine since the evening and her new drug chart includes ramipril, amlodipine and furosemide.",
    question: "What is making her blood pressure low, and what do you do in the first few minutes?",
    reveal:
      "Low blood pressure has three broad causes: too little volume in the circulation, blood vessels that have opened too wide, or a heart that cannot pump. Warm hands, fast pulse and a known infection point to sepsis with vasodilatation, made worse by blood pressure medicines and a diuretic. Assess her with an ABCDE approach, call for senior help, start the sepsis bundle with cultures, lactate, a fluid bolus and antibiotics within the hour, and hold the antihypertensives and diuretic.",
  },
  summary: {
    beginner:
      "Blood pressure is the push that sends blood into every organ. It falls when there is not enough blood (bleeding, vomiting, diarrhoea), when the blood vessels relax too much (severe infection, allergy, some medicines) or when the heart pumps weakly. A low reading matters most when the organs start to struggle: dizziness, confusion and passing little urine.",
    student:
      "Mean arterial pressure (MAP) = cardiac output (CO) x systemic vascular resistance (SVR). Hypotension is usually taken as systolic below 90 mmHg or a large fall from the person's usual value. Causes: hypovolaemic (haemorrhage, fluid loss), distributive (sepsis, anaphylaxis, neurogenic, drugs), cardiogenic (myocardial infarction, arrhythmia, valve failure) and obstructive (tension pneumothorax, tamponade, massive pulmonary embolism). Orthostatic (postural) hypotension is a fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing. Assess with ABCDE; perfusion (capillary refill, mental state, urine output, lactate) matters more than the number.",
    advanced:
      "A normal blood pressure does not exclude shock: young people and those on vasoconstricting reflexes hold pressure until late, and beta-blockers blunt the tachycardia. Conversely a chronically hypertensive person may be hypoperfused at a 'normal' pressure because their autoregulation is reset upwards. Mixed states are common (septic cardiomyopathy, a bleeding patient on antihypertensives).",
  },
  normal: {
    beginner: "The heart pumps blood into stiff-ish arteries, and the small arteries tighten or relax to keep the pressure steady, even when you stand up.",
    student:
      "MAP = CO x SVR, and CO = heart rate x stroke volume. The baroreflex senses a fall in pressure in the carotid sinus and aortic arch and responds within seconds with sympathetic tachycardia, venoconstriction and arteriolar constriction; renin-angiotensin-aldosterone and vasopressin restore volume over hours.",
    advanced: "Organs autoregulate flow over a range of MAP (roughly 60 to 150 mmHg in health); below it, flow follows pressure passively.",
  },
  keyPoints: [
    "Pressure = output x resistance: ask whether the tank is empty, the pipes too wide or the pump failing.",
    "Perfusion beats numbers: look at mental state, capillary refill, urine output and lactate.",
    "Cold and clammy with flat neck veins: hypovolaemia. Cold with raised JVP: cardiogenic or obstructive. Warm and vasodilated: sepsis or anaphylaxis.",
    "Postural drop: at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing.",
    "Always review the drug chart: antihypertensives, diuretics, opioids and sedatives.",
  ],
  mechanism: [
    {
      id: "bp",
      kind: "trigger",
      label: "Pressure = cardiac output x vascular resistance",
      why: {
        beginner: "Pressure depends on how much the heart pumps and how tightly the small arteries hold it.",
        student: "MAP = CO x SVR; the baroreflex adjusts heart rate and tone within seconds to defend it.",
      },
      claims: ["CVP-LBP-010"],
    },
    {
      id: "hypovol",
      kind: "process",
      label: "Too little volume: bleeding or fluid loss",
      from: [{ id: "bp", verb: "falls when preload drops in", type: "causes" }],
      why: {
        beginner: "Blood or fluid is lost, so the heart has less to pump.",
        student: "Haemorrhage, vomiting, diarrhoea, burns, diuretics, poor intake. Low venous return lowers stroke volume (Frank-Starling).",
      },
      claims: ["CVP-LBP-010"],
    },
    {
      id: "distrib",
      kind: "process",
      label: "Vessels too wide: sepsis, anaphylaxis, drugs",
      from: [{ id: "bp", verb: "falls when resistance drops in", type: "causes" }],
      why: {
        beginner: "The small arteries relax too much, so the pressure leaks away.",
        student: "Inflammatory mediators (sepsis), histamine (anaphylaxis), loss of sympathetic tone (spinal cord injury) or vasodilating drugs lower SVR.",
      },
      claims: ["CVP-LBP-010"],
    },
    {
      id: "pump",
      kind: "process",
      label: "Pump failure or obstruction",
      from: [{ id: "bp", verb: "falls when output fails in", type: "causes" }],
      why: {
        beginner: "The heart cannot pump hard enough, or something blocks it from filling or emptying.",
        student: "Cardiogenic: infarction, arrhythmia, acute valve failure. Obstructive: tension pneumothorax, cardiac tamponade, massive pulmonary embolism.",
      },
      claims: ["CVP-LBP-010"],
    },
    {
      id: "postural",
      kind: "process",
      label: "Failed reflex on standing: postural hypotension",
      from: [{ id: "bp", verb: "falls on standing when the reflex fails in", type: "causes" }],
      predict: "Blood pools in the legs on standing. What normally stops the pressure falling, and what might block it in an older person on several medicines?",
      why: {
        beginner: "When you stand, blood sinks to the legs. Normally the body squeezes it back within seconds; if this reflex is slow, you feel faint.",
        student: "Autonomic failure (diabetes, Parkinson disease, age), dehydration and drugs (alpha-blockers, diuretics, nitrates, antihypertensives) blunt the baroreflex response.",
      },
      claims: ["CVP-LBP-010"],
    },
    {
      id: "periph",
      kind: "sign",
      label: "Peripheries and neck veins tell the types apart",
      from: [
        { id: "hypovol", verb: "gives cold hands and flat neck veins in", type: "reveals" },
        { id: "distrib", verb: "gives warm hands and bounding pulses in", type: "reveals" },
        { id: "pump", verb: "gives cold hands and a raised JVP in", type: "reveals" },
      ],
      why: {
        beginner: "Feel the hands and look at the neck veins: they show whether the tank, the pipes or the pump is the problem.",
        student: "Cold peripheries and prolonged capillary refill reflect compensatory vasoconstriction; a raised jugular venous pressure (JVP) points to a pump or obstructive cause; warm peripheries suggest low SVR (early sepsis, anaphylaxis).",
      },
      claims: ["CVP-LBP-010"],
    },
    {
      id: "dizzy",
      kind: "symptom",
      label: "Light-headedness or fainting on standing",
      from: [{ id: "postural", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The brain is briefly short of blood, so things go grey or you fall.",
        student: "Transient cerebral hypoperfusion: presyncope, syncope and falls, worse after meals, heat or getting up at night.",
      },
      claims: ["CVP-LBP-010"],
    },
    {
      id: "lactate",
      kind: "lab",
      label: "Raised lactate and falling urine output",
      from: [
        { id: "hypovol", verb: "if prolonged shows as", type: "reveals" },
        { id: "distrib", verb: "if prolonged shows as", type: "reveals" },
        { id: "pump", verb: "if prolonged shows as", type: "reveals" },
      ],
      why: {
        beginner: "Starved tissues make acid and the kidneys stop making urine.",
        student: "Tissue hypoperfusion drives anaerobic metabolism (lactate) and renal hypoperfusion lowers urine output; both mark shock rather than a harmless low reading.",
      },
      claims: ["CVP-LBP-010", "CVP-LBP-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Shock: organ failure and cardiac arrest",
      from: [{ id: "lactate", verb: "if uncorrected progresses to", type: "risk" }],
      why: {
        beginner: "If the pressure stays too low, the kidneys, brain and heart fail.",
        student: "Acute kidney injury, confusion, myocardial ischaemia, multiorgan failure and peri-arrest states.",
      },
      claims: ["CVP-LBP-010"],
    },
  ],
  mindMap: [
    { label: "Hypovolaemic", items: ["Haemorrhage (trauma, GI bleed, ruptured aneurysm)", "Vomiting and diarrhoea", "Burns", "Diuretics, poor intake"] },
    { label: "Distributive", items: ["Sepsis", "Anaphylaxis", "Neurogenic (spinal cord injury)", "Adrenal crisis", "Vasodilating drugs"] },
    { label: "Cardiogenic and obstructive", items: ["Myocardial infarction", "Brady- or tachyarrhythmia", "Tension pneumothorax", "Cardiac tamponade", "Massive pulmonary embolism"] },
    { label: "Postural", items: ["Antihypertensives, alpha-blockers, nitrates", "Dehydration", "Autonomic neuropathy", "Parkinson disease"] },
    { label: "Red flags", items: ["Confusion", "Low urine output", "Raised lactate", "Chest pain", "Bleeding", "Fever or rash"] },
    { label: "Key tests", items: ["Lying and standing BP", "ECG", "Venous or arterial gas with lactate", "FBC, U&E, CRP, cultures", "Bedside echo"] },
  ],
  presentation: {
    symptoms: [
      { text: "Dizziness, light-headedness or fainting, especially on standing", node: "dizzy", presents: ["dizziness", "blackouts-and-faints", "falls"] },
      { text: "Bleeding: vomiting blood, black stools, trauma", node: "hypovol", presents: ["haematemesis", "melaena", "massive-haemorrhage"] },
      { text: "Fever, rigors or a source of infection", node: "distrib", presents: ["fever"] },
      { text: "Chest pain, palpitations or breathlessness", node: "pump", presents: ["chest-pain", "palpitations", "breathlessness"] },
      { text: "New drugs or dose changes: antihypertensives, diuretics, opioids", node: "postural" },
    ],
    signs: [
      { text: "Tachycardia, prolonged capillary refill, cold clammy skin", node: "periph", presents: ["shock-presentation"] },
      { text: "Warm peripheries, rash, wheeze or facial swelling: anaphylaxis", node: "distrib", presents: ["anaphylaxis-presentation"] },
      { text: "Raised JVP, muffled heart sounds or a deviated trachea", node: "pump" },
      { text: "Confusion and reduced urine output", node: "shock", presents: ["confusion-acute-and-chronic", "oliguria-anuria"] },
      { text: "Drop in blood pressure on standing", node: "postural", claims: ["CVP-LBP-010"] },
    ],
    labs: [
      { text: "Raised lactate", node: "lactate", claims: ["CVP-LBP-020"] },
      { text: "Low haemoglobin (late in acute bleeding), raised urea in upper GI bleeding", node: "hypovol" },
      { text: "Raised creatinine: acute kidney injury", node: "shock", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment, repeat the blood pressure manually, early warning score",
        shows: {
          beginner: "Check the reading is real and how unwell the person is.",
          student: "Confirms the reading, measures perfusion (mental state, capillary refill, urine output) and triggers escalation through the early warning score.",
        },
        node: "periph",
        claims: ["CVP-LBP-002", "CVP-LBP-020"],
      },
      { test: "Venous or arterial blood gas with lactate; capillary glucose", shows: "Hypoperfusion, acidosis, haemoglobin and potassium within minutes.", node: "lactate", claims: ["CVP-LBP-020"] },
      { test: "12-lead ECG", shows: "Arrhythmia, ischaemia or signs of pulmonary embolism.", node: "pump", claims: ["CVP-LBP-020"] },
    ],
    confirmatory: [
      { test: "FBC, U&E, CRP, LFT, clotting, group and save; blood cultures if infection is possible", shows: "Bleeding, sepsis, kidney injury; cultures before antibiotics where this does not delay them.", node: "lactate", claims: ["CVP-LBP-020"] },
      { test: "Lying and standing blood pressure (when stable)", shows: "Orthostatic hypotension: a fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes.", node: "postural", claims: ["CVP-LBP-020"] },
    ],
    definitive: [
      { test: "Imaging directed by the cause: bedside echocardiography, chest X-ray, CT", shows: "Tamponade, ventricular failure, pneumothorax, pulmonary embolism, a bleeding source or a septic focus.", node: "pump", claims: ["CVP-LBP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE, high-flow oxygen if hypoxic, lie flat and raise the legs, two large-bore cannulas, call for senior help", claims: ["CVP-LBP-020"] },
      { action: "Anaphylaxis: intramuscular adrenaline 500 micrograms (0.5 mL of 1 in 1000) in adults, repeated after 5 minutes if needed", claims: ["CVP-LBP-001", "CVP-LBP-020"] },
      { action: "Tension pneumothorax: immediate needle or finger decompression without waiting for imaging", claims: ["CVP-LBP-003", "CVP-LBP-020"] },
    ],
    firstLine: [
      { action: "If hypovolaemic: crystalloid fluid bolus (commonly 500 mL; in suspected sepsis NICE uses 250 mL boluses up to 1,000 mL) and reassess after each bolus; cautious in suspected cardiogenic shock", claims: ["CVP-LBP-002", "CVP-LBP-020"] },
      { action: "Suspected sepsis: cultures, lactate, antibiotics and fluids within the first hour; monitor urine output", claims: ["CVP-LBP-002", "CVP-LBP-020"] },
      { action: "Haemorrhage: stop the bleeding, activate the major haemorrhage protocol and give blood products rather than large volumes of crystalloid", claims: ["CVP-LBP-003", "CVP-LBP-020"] },
      { action: "Hold antihypertensives, diuretics and sedatives; review the drug chart", claims: ["CVP-LBP-020"] },
    ],
    definitive: [
      { action: "Treat the cause: source control, endoscopy or surgery for bleeding, reperfusion for infarction, cardioversion or pacing for arrhythmia", claims: ["CVP-LBP-020"] },
      { action: "Postural hypotension: stop or reduce causative drugs, rise slowly, fluids; specialist drugs if symptoms persist", claims: ["CVP-LBP-004", "CVP-LBP-020"] },
    ],
    escalation: [
      { action: "No response to fluids, rising lactate or falling consciousness: critical care review for vasopressors or inotropes and invasive monitoring", claims: ["CVP-LBP-020"] },
    ],
  },
  reasoning: [
    { answer: "Pressure is cardiac output times vascular resistance, defended second by second by the baroreflex." },
    { answer: "Volume is lost, vessels dilate, the pump fails or is obstructed, or the reflex fails on standing." },
    { answer: "Organs below their autoregulatory range lose flow: kidneys, brain and heart fail in turn." },
    { answer: "Dizziness, syncope, confusion, low urine output, cold or warm peripheries with tachycardia." },
    { answer: "Most likely: dehydration, drugs, sepsis, postural hypotension. Most dangerous: haemorrhage, septic shock, anaphylaxis, cardiogenic shock, tension pneumothorax, tamponade, massive PE." },
    { answer: "Confusion, oliguria, raised lactate, chest pain, active bleeding or a non-blanching rash mean shock until proven otherwise." },
    { answer: "Resuscitate by mechanism: fill the tank, tighten the pipes, help or unblock the pump, and treat the cause." },
    { answer: "A raised JVP or crackles makes fluid harmful; no response to fluid means vasopressors in critical care." },
  ],
  twist: {
    change: "The same woman has cool hands, a raised JVP, crackles at both lung bases and new ST depression on her ECG.",
    consequence: "The pump, not the pipes, is now the problem. Further fluid boluses will worsen pulmonary oedema; she needs cardiology and critical care review for cardiogenic shock.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why blood pressure falls in sepsis, and why the hands are often warm early on.",
      prompt: "Which term in MAP = CO x SVR falls first?",
      keyPoints: ["Inflammatory mediators dilate arterioles", "Systemic vascular resistance falls", "Cardiac output rises at first but cannot compensate", "Dilated skin vessels make the peripheries warm", "Capillary leak later adds hypovolaemia"],
      model: "Inflammatory mediators such as nitric oxide dilate arterioles and lower systemic vascular resistance. Cardiac output rises with tachycardia but cannot fully compensate, so pressure falls. Blood flows into dilated skin vessels, so the hands feel warm. Later, capillary leak and myocardial depression add hypovolaemic and cardiogenic components.",
      rule: "Warm and hypotensive: think low resistance.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old collapses minutes after a wasp sting. BP 70/40 mmHg, widespread urticaria, wheeze, swollen lips.",
      prompt: "What is the first drug, and by which route?",
      keyPoints: ["Rapid onset after allergen", "Airway, breathing or circulation problem with skin changes", "Anaphylaxis", "Intramuscular adrenaline first"],
      model: "Anaphylaxis: give intramuscular adrenaline 500 micrograms into the anterolateral thigh, call for help, lie flat, high-flow oxygen and an IV fluid bolus; repeat adrenaline after 5 minutes if there is no improvement.",
      answerLabel: "Intramuscular adrenaline",
      rule: "Anaphylaxis: adrenaline IM, first.",
    },
    q3: {
      kind: "discrimination",
      stem: "A man is hypotensive and tachycardic after a road collision. He has distended neck veins, quiet heart sounds and equal breath sounds on both sides.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Cardiac tamponade", why: "Correct. Raised JVP, hypotension and muffled heart sounds (Beck triad) with equal air entry." },
        { text: "Tension pneumothorax", why: "Also raises the JVP but causes absent breath sounds and tracheal deviation on one side.", errorType: "discrimination" },
        { text: "Haemorrhagic shock", why: "Hypovolaemia gives flat, not distended, neck veins.", errorType: "mechanism" },
        { text: "Neurogenic shock", why: "Gives bradycardia and warm peripheries, not a raised JVP.", errorType: "discrimination" },
        { text: "Vasovagal syncope", why: "Transient and self-limiting with bradycardia.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A raised JVP with hypotension means the heart cannot fill or empty. Equal breath sounds point away from tension pneumothorax and towards tamponade.",
      rule: "High JVP, low BP, quiet heart: tamponade.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "An 80-year-old man on doxazosin and furosemide reports dizziness when he gets out of bed. He is well at rest.",
      lead: "Which bedside test is most useful first?",
      options: [
        { text: "Lying and standing blood pressure", why: "Correct. Confirms orthostatic hypotension and points to drug causes." },
        { text: "CT head", why: "No focal neurology; does not test the mechanism.", errorType: "application" },
        { text: "Echocardiogram", why: "May be needed later if a murmur or heart failure is found, not first.", errorType: "sequencing" },
        { text: "Tilt-table test", why: "A specialist test after simple measures fail.", errorType: "sequencing" },
        { text: "Serum cortisol", why: "Adrenal insufficiency is far less likely than drug-induced postural hypotension.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "A fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing confirms orthostatic hypotension; an alpha-blocker and a diuretic are likely contributors.",
      rule: "Dizzy on standing: measure lying and standing.",
    },
    q5: {
      kind: "management",
      stem: "A woman with a 2-day history of diarrhoea is hypotensive with cold peripheries, flat neck veins and clear lungs. Lactate is raised.",
      lead: "What is the most appropriate first step after ABCDE assessment and IV access?",
      options: [
        { text: "A crystalloid fluid bolus, then reassess", why: "Correct. Hypovolaemia is filled first, with reassessment after each bolus." },
        { text: "Start noradrenaline", why: "Vasopressors are for distributive shock or failure to respond to fluid, not first in hypovolaemia.", errorType: "sequencing" },
        { text: "IV furosemide", why: "Worsens volume depletion.", errorType: "mechanism" },
        { text: "Oral rehydration solution and observe", why: "Too slow for shock with a raised lactate.", errorType: "threshold" },
        { text: "Wait for the full blood count", why: "Treatment should not wait for results.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Flat neck veins and cold peripheries with fluid loss mean an empty tank: give fluid in boluses and reassess perfusion.",
      rule: "Empty tank: fill it, then reassess.",
    },
  },
  levels: {
    "Pressure = cardiac output x vascular resistance": { beginner: "Pressure comes from the pump and the pipes" },
    "Too little volume: bleeding or fluid loss": { beginner: "Not enough blood or fluid" },
    "Vessels too wide: sepsis, anaphylaxis, drugs": { beginner: "Blood vessels relax too much" },
    "Pump failure or obstruction": { beginner: "The heart cannot pump" },
    "Failed reflex on standing: postural hypotension": { beginner: "Pressure drops when you stand" },
    "Peripheries and neck veins tell the types apart": { beginner: "Hands and neck veins give clues" },
    "Light-headedness or fainting on standing": { beginner: "Feeling faint" },
    "Raised lactate and falling urine output": { beginner: "Organs show they are starved of blood" },
    "Shock: organ failure and cardiac arrest": { beginner: "Organs fail if it goes on" },
  },
  enquiry: {
    opening: "Doctors usually aim for a mean arterial pressure target in shock, yet the right number for one person may be wrong for another.",
    questions: [
      {
        question: "Why might a pressure that is safe for one patient starve the organs of another?",
        status: "debated",
        answer: {
          beginner: "People with long-term high blood pressure seem to need a higher pressure to keep their organs supplied.",
          student: "Chronic hypertension shifts the autoregulation curve to the right, so organ flow may fall at a pressure that a normotensive person tolerates. How far to raise targets in such patients is debated.",
          advanced: "Trials comparing higher and lower MAP targets in septic shock have not shown a clear overall survival difference, with hints of renal benefit from higher targets in chronic hypertension and harm from vasopressor exposure in older people. Individualised targets remain an open question.",
        },
        discriminate: "Measuring organ flow (for example urine output or tissue oxygenation) at different pressures in the same person would show where their autoregulation fails.",
        limits: "Bedside markers of organ perfusion are indirect, and trials enrolled mixed populations.",
        claims: ["CVP-LBP-010"],
      },
    ],
  },
  sources: [S.cg109, S.ng39, S.ng253, S.rcukAnaphylaxis, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-LBP-010", text: "Determinants of blood pressure (MAP = CO x SVR), the baroreflex and longer-term volume control; autoregulation and its rightward shift in chronic hypertension; classification of shock (hypovolaemic, distributive, cardiogenic, obstructive) and their bedside signs; orthostatic hypotension definition and causes; Beck triad; debate over MAP targets in septic shock. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-LBP-001", text: "Recognition by sudden airway, breathing or circulation problems usually with skin changes; call for help, remove trigger, lie flat (sit if breathing easier, left side if pregnant); IM adrenaline 1 mg/mL into the anterolateral thigh: over 12 years 500 micrograms, 6 to 12 years 300, 6 months to 6 years 150, under 6 months 100 to 150; airway, high-flow oxygen, pulse oximetry, ECG and BP monitoring; repeat IM adrenaline after 5 minutes and give a crystalloid bolus (adults 500 to 1,000 mL, children 10 mL/kg); refractory algorithm if no improvement after two doses; IV adrenaline only by experienced specialists.", source: "rcuk-anaphylaxis-2021", locator: "Anaphylaxis algorithm 2021 (one-page algorithm and its footnotes 1 to 3)", review: "unreviewed" },
    { id: "CVP-LBP-002", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "CVP-LBP-003", text: "Major trauma: destination usually a major trauma centre. Drug-assisted rapid sequence induction is the definitive airway if the patient cannot maintain airway or ventilation, ideally within 45 minutes of the call. Decompress suspected tension pneumothorax only with haemodynamic instability or severe respiratory compromise, by open thoracostomy then chest drain; occlusive dressing for open pneumothorax. Direct pressure for external bleeding, tourniquet if that fails in major limb trauma, pelvic binder for suspected pelvic bleeding after blunt high-energy trauma. Intravenous tranexamic acid as soon as possible with active or suspected bleeding, not after 3 hours unless hyperfibrinolysis. Rapidly reverse anticoagulation when bleeding: prothrombin complex concentrate for vitamin K antagonists (not plasma), haematology advice for others. Activate the major haemorrhage protocol on haemodynamic status and response to volume. Restrictive volume resuscitation until bleeding is controlled (less restrictive if brain injury dominates); no crystalloids for active bleeding in hospital; plasma to red cells 1:1, then switch to a protocol guided by coagulation results. Unstable and not responding: minimal imaging (chest and pelvis X-ray or FAST) to direct intervention; negative FAST does not exclude bleeding; immediate CT if responding or stable, without FAST first; whole-body CT for adults with blunt major trauma and suspected multiple injuries.", source: "nice-ng39", locator: "NG39 1.5.1 to 1.5.34 (major trauma only)", review: "unreviewed" },
    { id: "CVP-LBP-004", text: "NICE CG109: record history, witness accounts and family history; 12-lead ECG with automated interpretation, treating conduction abnormality, long or short QT, ST or T wave changes as red flags. Refer urgently for cardiovascular assessment, prioritised within 24 hours, with an ECG abnormality, heart failure, TLoC on exertion, family history of sudden cardiac death under 40 or inherited cardiac condition, new breathlessness or a heart murmur; consider the same for people over 65 with TLoC without prodrome. Diagnose uncomplicated faint or situational syncope from the initial assessment, with explanation and trigger advice and no further immediate management. Refer features strongly suggesting epilepsy (bitten tongue, head turning, amnesia for witnessed behaviour, unusual posturing, prolonged jerking) to be seen within 2 weeks. Ambulatory ECG chosen by event frequency (Holter, external event recorder, implantable loop recorder), not tilt testing first; carotid sinus massage first line at 60 or over with unexplained syncope. Advise on DVLA rules at first presentation and no driving while awaiting specialist assessment.", source: "nice-cg109", locator: "Recommendations 1.1.2.1 to 1.1.2.3, 1.1.4.2 to 1.1.4.5, 1.2.2.1, 1.2.3.1, 1.3.2.4 to 1.3.2.9, 1.5.2.1, 1.5.2.2, 1.5.4.1", review: "unreviewed" },
    { id: "CVP-LBP-020", text: "ABCDE assessment with early warning score escalation; blood gas with lactate, ECG, bloods and cultures; lying and standing blood pressure; cause-directed imaging including bedside echo; oxygen, IV access and leg elevation; intramuscular adrenaline 500 micrograms for adult anaphylaxis repeated after 5 minutes; needle or finger decompression of tension pneumothorax; crystalloid boluses of about 500 mL with reassessment; the sepsis bundle within an hour; major haemorrhage protocol and blood products; holding antihypertensives and diuretics; source control and cause-specific treatment; management of postural hypotension; critical care referral for vasopressors and inotropes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
