import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cardiac arrest in adults. Teaching draft, not clinically reviewed. The sequence follows general UK advanced
 * life support teaching; no resuscitation guideline was read for this page, so every step is flagged unchecked.
 */
export const cardiacArrest: TopicPage = {
  slug: "cardiac-arrest",
  vignette: {
    text:
      "A 61-year-old man admitted that morning with central chest pain is found slumped in his bed on the cardiology ward. He does not respond to voice or a shake of the shoulders. He is making occasional slow, noisy gasps, and no carotid pulse can be felt. The nurse pulls the emergency buzzer.",
    question: "He is still gasping. Should chest compressions wait until he stops?",
    reveal:
      "Cardiac arrest, probably ventricular fibrillation complicating a myocardial infarction. Slow, irregular gasps are agonal breathing, a sign of arrest and not of life. Call the resuscitation team, start chest compressions at once and attach a defibrillator as soon as it arrives. Each minute without compressions and a shock lowers his chance of surviving with his brain intact.",
  },
  summary: {
    beginner:
      "In a cardiac arrest the heart stops pumping. The person collapses, does not respond and is not breathing normally. The brain is damaged within minutes. Pressing hard and fast on the chest keeps some blood moving, and for some heart rhythms an electric shock can restart a normal beat. Calling for help, starting compressions and using a defibrillator early save lives.",
    student:
      "Cardiac arrest is the sudden loss of effective cardiac output, recognised by unresponsiveness with absent or abnormal breathing. Call for help, give cardiopulmonary resuscitation (CPR) at 30 compressions to 2 breaths, and attach a defibrillator. Shockable rhythms are ventricular fibrillation (VF) and pulseless ventricular tachycardia (pVT): give a shock, resume CPR for 2 minutes, then reassess; give adrenaline 1 mg and amiodarone 300 mg intravenously after the third shock. Non-shockable rhythms are pulseless electrical activity (PEA) and asystole: CPR with adrenaline 1 mg as soon as access is obtained. In both, repeat adrenaline every 3 to 5 minutes and look for reversible causes, the four Hs and four Ts: hypoxia, hypovolaemia, hypo- or hyperkalaemia and other metabolic causes, hypothermia; thrombosis (coronary or pulmonary), tension pneumothorax, tamponade, toxins. After return of spontaneous circulation (ROSC), give organ support and treat the cause.",
    advanced:
      "Good compressions generate only a fraction of normal output, and coronary perfusion pressure, which predicts ROSC, takes many compressions to build and falls at once when they stop. This is the reason for minimising pauses, charging the defibrillator during compressions and not checking the rhythm straight after a shock. Outcome is determined mainly by the initial rhythm, the delay to CPR and defibrillation, and post-resuscitation care. PEA is a description, not a diagnosis, and survival depends on finding the cause.",
  },
  normal: {
    beginner: "The heart's electrical system makes the muscle squeeze in an organised way about once a second, sending oxygen-rich blood to the brain and the heart itself.",
    student:
      "Organised depolarisation produces coordinated ventricular contraction. Cerebral and coronary perfusion depend on continuous output; the brain has almost no oxygen store.",
    advanced: "Coronary flow depends on the difference between aortic diastolic pressure and right atrial pressure, which is what compressions and adrenaline aim to restore during CPR.",
  },
  keyPoints: [
    "Unresponsive and not breathing normally: call for help and start CPR. Gasping is not normal breathing.",
    "Compress the centre of the chest 5 to 6 cm deep at 100 to 120 per minute; 30 compressions to 2 breaths.",
    "VF and pulseless VT are shocked; PEA and asystole are not.",
    "Adrenaline 1 mg every 3 to 5 minutes; amiodarone 300 mg after the third shock.",
    "Search for the four Hs and four Ts throughout.",
    "Minimise every pause in compressions.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Coronary occlusion, hypoxia, haemorrhage, electrolyte disturbance, other reversible causes",
      why: {
        beginner: "Most often a heart attack upsets the heart's electrics. Lack of oxygen, severe bleeding or abnormal blood salts can also stop the heart.",
        student: "Ischaemic heart disease is the commonest cause in adults. The four Hs and four Ts list the causes that can be reversed during resuscitation.",
      },
      claims: ["CV-CA-010"],
    },
    {
      id: "electrical",
      kind: "process",
      label: "Ventricular fibrillation or pulseless ventricular tachycardia",
      from: [{ id: "cause", verb: "destabilise the myocardium, causing", type: "causes" }],
      why: {
        beginner: "The pumping chambers quiver chaotically or race so fast that they cannot fill, so no blood is pumped.",
        student: "Disorganised or very rapid ventricular activation with no effective contraction. Untreated, VF becomes finer as energy stores run down and ends in asystole.",
      },
      claims: ["CV-CA-010"],
    },
    {
      id: "mechanical",
      kind: "process",
      label: "Pulseless electrical activity or asystole",
      from: [
        { id: "cause", verb: "stop filling, emptying or impulse formation, causing", type: "causes" },
        { id: "electrical", verb: "untreated decays into", type: "causes" },
      ],
      why: {
        beginner: "Either the electrics carry on but the heart is empty, blocked or too weak to pump, or there is no electrical activity at all.",
        student: "PEA is organised electrical activity without a palpable pulse, typical of hypovolaemia, tamponade, tension pneumothorax, massive pulmonary embolism and severe hypoxia. Asystole often follows prolonged hypoxia or untreated VF.",
      },
      claims: ["CV-CA-010"],
    },
    {
      id: "nooutput",
      kind: "process",
      label: "No cardiac output",
      from: [
        { id: "electrical", verb: "gives", type: "causes" },
        { id: "mechanical", verb: "gives", type: "causes" },
      ],
      predict: "With no flow to the brain, how long before consciousness is lost, and how long before injury begins?",
      why: {
        beginner: "No blood reaches the brain, so the person passes out in seconds. Brain cells start to die within minutes.",
        student: "Consciousness is lost within seconds and irreversible neuronal injury begins after a few minutes at normal body temperature.",
      },
      claims: ["CV-CA-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Unresponsive, no normal breathing, no pulse",
      from: [{ id: "nooutput", verb: "is recognised as", type: "reveals" }],
      why: {
        beginner: "The person does not respond and either is not breathing or is only gasping.",
        student: "Agonal gasps are common in the first minutes and are often mistaken for breathing. A brief seizure can occur at onset. Trained staff may check the carotid pulse while assessing breathing, for no more than 10 seconds.",
      },
      claims: ["CV-CA-020"],
    },
    {
      id: "monitor",
      kind: "lab",
      label: "Monitor shows a shockable or non-shockable rhythm",
      from: [
        { id: "electrical", verb: "appears on the monitor as a shockable rhythm:", type: "reveals" },
        { id: "mechanical", verb: "appears on the monitor as a non-shockable rhythm:", type: "reveals" },
      ],
      why: {
        beginner: "The defibrillator reads the heart's rhythm and shows whether a shock can help.",
        student: "The rhythm decides the arm of the algorithm. Blood gas analysis during the arrest gives potassium, haemoglobin, glucose and lactate quickly.",
      },
      claims: ["CV-CA-020"],
    },
    {
      id: "cpr",
      kind: "compensation",
      label: "Chest compressions give partial flow",
      from: [{ id: "nooutput", verb: "is partly replaced when", type: "compensates" }],
      why: {
        beginner: "Pressing on the chest squeezes blood out of the heart to the brain. It buys time until the heart can be restarted.",
        student: "Compressions provide a fraction of normal cerebral and coronary flow. Perfusion pressure builds over consecutive compressions, so interruptions are costly.",
      },
      claims: ["CV-CA-010"],
    },
    {
      id: "brain",
      kind: "complication",
      label: "Hypoxic brain injury and post-cardiac arrest syndrome",
      from: [{ id: "nooutput", verb: "if prolonged leads to", type: "risk" }],
      why: {
        beginner: "Even if the heart restarts, the brain and other organs may have been damaged by the time without blood.",
        student: "After ROSC there is brain injury, myocardial stunning, a systemic ischaemia-reperfusion response and the persisting cause. Brain injury accounts for most later deaths.",
      },
      claims: ["CV-CA-010"],
    },
  ],
  mindMap: [
    { label: "Shockable rhythms", items: ["Ventricular fibrillation", "Pulseless ventricular tachycardia"] },
    { label: "Non-shockable rhythms", items: ["Pulseless electrical activity", "Asystole"] },
    { label: "Four Hs", items: ["Hypoxia", "Hypovolaemia", "Hypo- or hyperkalaemia and metabolic", "Hypothermia"] },
    { label: "Four Ts", items: ["Thrombosis: coronary or pulmonary", "Tension pneumothorax", "Tamponade", "Toxins"] },
    { label: "Drugs", items: ["Adrenaline", "Amiodarone"] },
    { label: "After ROSC", items: ["Airway and ventilation", "12-lead ECG", "Treat the cause", "Temperature control", "Intensive care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden collapse, sometimes after chest pain, breathlessness or palpitations", node: "nooutput", presents: ["cardiorespiratory-arrest", "blackouts-and-faints"] },
      { text: "Preceding deterioration on the ward: rising early warning score over hours", node: "cause", presents: ["deteriorating-patient"] },
    ],
    signs: [
      { text: "Unresponsive with absent breathing or agonal gasps", node: "signs", presents: ["cardiorespiratory-arrest", "decreased-loss-of-consciousness"], claims: ["CV-CA-002"] },
      { text: "No palpable central pulse", node: "signs" },
      { text: "Brief seizure-like movements at onset", node: "nooutput", presents: ["fits-seizures"] },
      { text: "Clues to cause: distended neck veins, deviated trachea, bleeding, hypothermia", node: "mechanical" },
    ],
    labs: [
      { text: "Rhythm on the monitor: VF, pulseless VT, PEA or asystole", node: "monitor", claims: ["CV-CA-020"] },
      { text: "Blood gas: potassium, haemoglobin, glucose, lactate", node: "monitor", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Check response and breathing; attach defibrillator pads and read the rhythm",
        shows: {
          beginner: "Confirms the heart has stopped and whether a shock can help.",
          student: "Diagnosis is clinical and immediate. The rhythm check, repeated every 2 minutes with the briefest pause, selects the shockable or non-shockable arm.",
        },
        node: "monitor",
        claims: ["CV-CA-020"],
      },
    ],
    confirmatory: [
      { test: "During CPR: blood gas, temperature, focused ultrasound by a trained operator, review of notes and drug chart", shows: "Reversible causes: hyperkalaemia, haemorrhage, hypothermia, tamponade, pneumothorax, signs of pulmonary embolism. Ultrasound must not prolong pauses in compressions.", node: "mechanical", claims: ["CV-CA-020"] },
      { test: "Waveform capnography once the airway is secured", shows: "Confirms tube placement, reflects the quality of compressions and may give an early sign of ROSC.", node: "cpr", claims: ["CV-CA-001", "CV-CA-020"] },
    ],
    definitive: [
      { test: "After ROSC: 12-lead ECG, chest radiograph, bloods, echocardiography; coronary angiography or CT of head and chest as the history suggests", shows: "The cause of the arrest and injuries from it, so that the cause can be treated.", node: "cause", claims: ["CV-CA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Confirm arrest, shout for help and call the resuscitation team (2222 in hospital, 999 outside); start CPR at 30 compressions to 2 breaths", claims: ["CV-CA-002", "CV-CA-001"] },
      { action: "Attach the defibrillator as soon as it arrives without stopping compressions; shock VF or pulseless VT, then resume CPR immediately for 2 minutes before reassessing", claims: ["CV-CA-001"] },
    ],
    firstLine: [
      { action: "Shockable rhythm: adrenaline 1 mg and amiodarone 300 mg intravenously after the third shock; repeat adrenaline every 3 to 5 minutes and give amiodarone 150 mg after the fifth shock", claims: ["CV-CA-001"] },
      { action: "Non-shockable rhythm: adrenaline 1 mg as soon as intravenous or intraosseous access is obtained, repeated every 3 to 5 minutes", claims: ["CV-CA-001"] },
      { action: "High-quality CPR with minimal interruption, oxygen, airway management and a change of compressor every 2 minutes", claims: ["CV-CA-001"] },
    ],
    definitive: [
      { action: "Find and treat reversible causes: oxygenate, replace volume or blood, treat hyperkalaemia, rewarm, decompress a tension pneumothorax, drain tamponade, consider thrombolysis for pulmonary embolism, give antidotes", claims: ["CV-CA-001", "CV-CA-020"] },
      { action: "After ROSC: ABCDE reassessment, oxygen titrated to a saturation of 94 to 98%, blood pressure support, 12-lead ECG and urgent coronary angiography when a coronary cause is likely", claims: ["CV-CA-020"] },
    ],
    escalation: [
      { action: "Intensive care for those who remain unconscious: controlled ventilation, temperature control with prevention of fever, glucose control, and delayed assessment of neurological outlook", claims: ["CV-CA-020"] },
      { action: "Stopping resuscitation is a team decision led by the senior clinician; respect a valid do not attempt CPR decision; support relatives and debrief staff", claims: ["CV-CA-020"] },
    ],
  },
  reasoning: [
    { answer: "Organised electrical activity drives coordinated contraction that perfuses the brain and the heart itself." },
    { answer: "The ventricles fibrillate, race without filling, beat without output or stop." },
    { answer: "Output ceases, consciousness is lost in seconds and brain injury begins within minutes." },
    { answer: "Sudden collapse: unresponsive, not breathing normally, no pulse." },
    { answer: "Syncope, seizure, respiratory arrest with a pulse, opioid overdose, hypoglycaemia. If in doubt, start CPR." },
    { answer: "Agonal gasps and brief jerking are signs of arrest, and delay in starting compressions or defibrillation is the main avoidable harm." },
    { answer: "Compress to keep the brain alive, shock a shockable rhythm early, give adrenaline, and fix the cause." },
    { answer: "The rhythm chooses the arm of the algorithm; the suspected cause adds specific treatment; a valid advance decision means CPR is not started." },
  ],
  twist: {
    change: "The same collapse happens, but the monitor shows organised narrow complexes at 110 per minute with no pulse, and he had hip surgery four days ago.",
    consequence: "This is pulseless electrical activity, so no shock is given. CPR and adrenaline continue while the team looks for a cause; recent surgery makes massive pulmonary embolism likely, and thrombolysis during CPR should be considered.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why pauses in chest compressions are so harmful, even pauses of a few seconds.",
      prompt: "What happens to coronary perfusion pressure?",
      keyPoints: ["Compressions generate only partial output", "Coronary perfusion pressure builds over successive compressions", "It falls to near zero as soon as compressions stop", "Low coronary perfusion lowers the chance that a shock restores circulation"],
      model: "Compressions raise aortic pressure a little with each stroke, and coronary perfusion pressure builds up over many consecutive compressions. When compressions stop it collapses within seconds and has to be rebuilt. The myocardium needs that perfusion to respond to a shock, so pauses before and after shocks reduce the chance of return of circulation.",
      rule: "Hands on the chest unless there is a reason.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old man stabbed in the left chest arrives with distended neck veins. He loses consciousness. The monitor shows sinus tachycardia but there is no pulse.",
      prompt: "Name the rhythm state and the most likely reversible cause.",
      keyPoints: ["Organised rhythm with no pulse", "Pulseless electrical activity", "Penetrating chest injury with raised venous pressure", "Cardiac tamponade needing immediate drainage"],
      model: "Pulseless electrical activity caused by cardiac tamponade. Electrical activity continues but blood in the pericardium prevents filling. Compressions and adrenaline alone will not work; the tamponade must be relieved, in this setting by emergency thoracotomy. Tension pneumothorax is the other cause to exclude.",
      answerLabel: "PEA from cardiac tamponade",
      rule: "PEA is a question: what is the cause?",
    },
    q3: {
      kind: "management",
      stem: "The defibrillator shows ventricular fibrillation in an adult in cardiac arrest. One shock has just been delivered.",
      lead: "Which is the most appropriate next action?",
      options: [
        { text: "Resume chest compressions immediately for 2 minutes", why: "Correct. The heart needs perfusion even if the shock has worked; reassess after 2 minutes." },
        { text: "Check for a pulse for 10 seconds", why: "A pause straight after a shock lowers coronary perfusion; a pulse is rarely palpable at once.", errorType: "sequencing" },
        { text: "Give adrenaline 1 mg now", why: "In a shockable rhythm adrenaline is given after the third shock.", errorType: "threshold" },
        { text: "Deliver two further shocks straight away", why: "Stacked shocks are reserved for special monitored situations.", errorType: "application" },
        { text: "Give atropine", why: "Atropine has no role in the arrest algorithm.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Shock, then 2 minutes of CPR, then rhythm check.",
      rule: "Shock, then straight back on the chest.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "During a cardiac arrest the monitor shows the following rhythms on different occasions.",
      lead: "Which one should be defibrillated?",
      options: [
        { text: "Pulseless ventricular tachycardia", why: "Correct. With ventricular fibrillation, it is a shockable rhythm." },
        { text: "Asystole", why: "There is no electrical activity to reorganise.", errorType: "mechanism" },
        { text: "Pulseless electrical activity at 70 per minute", why: "The electrics are organised; the problem is mechanical.", errorType: "mechanism" },
        { text: "Sinus bradycardia with a palpable pulse", why: "Not an arrest rhythm.", errorType: "reading" },
        { text: "Complete heart block with a palpable pulse", why: "Needs pacing if compromised, not defibrillation.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A shock depolarises the whole myocardium so an organised pacemaker can take over; it helps only when the electrical activity is chaotic or dangerously fast.",
      rule: "Shock VF and pulseless VT only.",
    },
    q5: {
      kind: "management",
      stem: "A 58-year-old on haemodialysis who missed two sessions arrests in the emergency department. The rhythm is a broad, slow PEA. Blood gas potassium is 8.1 mmol/L.",
      lead: "Besides CPR and adrenaline, which treatment is most important now?",
      options: [
        { text: "Intravenous calcium, then insulin with glucose", why: "Correct. Hyperkalaemia is the reversible cause: calcium stabilises the myocardium and insulin shifts potassium into cells." },
        { text: "Amiodarone 300 mg", why: "For shockable rhythms after the third shock.", errorType: "application" },
        { text: "Needle decompression of the chest", why: "No evidence of tension pneumothorax.", errorType: "discrimination" },
        { text: "Intravenous potassium chloride", why: "Would be fatal; misreads the result.", errorType: "reading" },
        { text: "Thrombolysis", why: "For suspected pulmonary embolism, which the history does not suggest.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The algorithm keeps the patient alive; treating the cause gets the heart back.",
      rule: "Four Hs and four Ts every cycle.",
    },
  },
  levels: {
    "Coronary occlusion, hypoxia, haemorrhage, electrolyte disturbance, other reversible causes": { beginner: "Heart attack, no oxygen, bleeding, blood salts" },
    "Ventricular fibrillation or pulseless ventricular tachycardia": { beginner: "The heart quivers or races uselessly" },
    "Pulseless electrical activity or asystole": { beginner: "Electrics without pumping, or no electrics" },
    "No cardiac output": { beginner: "No blood is pumped" },
    "Unresponsive, no normal breathing, no pulse": { beginner: "Collapsed, not breathing normally" },
    "Monitor shows a shockable or non-shockable rhythm": { beginner: "The machine shows if a shock can help" },
    "Chest compressions give partial flow": { beginner: "Pressing on the chest moves some blood" },
    "Hypoxic brain injury and post-cardiac arrest syndrome": { beginner: "The brain and organs may be damaged" },
  },
  enquiry: {
    opening: "Adrenaline has been given in cardiac arrest for generations and more hearts restart with it. Whether more people go home with a working brain is a separate question.",
    questions: [
      {
        question: "Does adrenaline in cardiac arrest improve survival with good brain function, or only restart the heart?",
        status: "debated",
        answer: {
          beginner: "Adrenaline helps to get a heartbeat back. It is less clear that it helps people recover well enough to return to their lives, because it may not protect the brain.",
          student: "Adrenaline constricts peripheral vessels, raising aortic diastolic pressure and coronary perfusion during CPR, and it increases the rate of ROSC. Randomised comparison with placebo outside hospital showed more survivors but little or no increase in survivors with a good neurological outcome. It remains in the algorithm.",
          advanced: "Proposed explanations include constriction of the cerebral microcirculation, increased myocardial oxygen demand and arrhythmia after ROSC, and the simple fact that adrenaline restarts hearts in people whose brains were already beyond recovery. Timing may matter, with earlier doses more likely to help, and the best dose and interval are not established.",
        },
        discriminate: "Trials that compare earlier with later or lower with standard dosing and report neurological outcome, not only ROSC, would show whether the drug or its timing is the issue.",
        limits: "Good neurological survival is uncommon in either group, so even large trials estimate that difference imprecisely; findings outside hospital may not transfer to witnessed in-hospital arrests.",
        claims: ["CV-CA-010", "CV-CA-020"],
      },
    ],
  },
  sources: [S.rcukBls2025, S.rcukAls2025, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-CA-010", text: "Causes of adult cardiac arrest, the electrical and mechanical arrest rhythms and how one decays into another, the time course of loss of consciousness and brain injury, the physiology of chest compressions and coronary perfusion pressure, post-cardiac arrest syndrome, and the pharmacology and evidence debate around adrenaline. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-CA-001", text: "Start ALS early: recognise arrest, call the team (2222 in hospital), start CPR, defibrillate shockable rhythms within 3 minutes. Single shocks each followed by 2 minutes of compressions (up to three stacked shocks only for a witnessed, monitored VF/pVT arrest with a defibrillator at hand); first biphasic shock at least 150 J. IV access first, intraosseous if IV fails within two attempts. Adrenaline 1 mg as soon as possible in non-shockable rhythms and after the third shock in shockable rhythms, repeated every 3 to 5 minutes; amiodarone 300 mg after three shocks and 150 mg after five (lidocaine 100 mg an alternative). Identify and treat reversible causes; consider thrombolysis for suspected PE; fluids only if hypovolaemia caused the arrest; no routine calcium, bicarbonate or steroids. Confirm tracheal tube position with waveform capnography; after an advanced airway, ventilate at 10 per minute with continuous compressions.", source: "rcuk-als-2025", locator: "Key points; treatment of in-hospital cardiac arrest; defibrillation; drugs and fluids", review: "unreviewed" },
    { id: "CV-CA-002", text: "If a person is unresponsive with abnormal breathing, assume cardiac arrest and start chest compressions as soon as possible, at 100 to 120 per minute and 5 to 6 cm deep; with rescue breaths, use 30 compressions to 2 breaths and avoid over-ventilation.", source: "rcuk-bls-2025", locator: "Guidelines: chest compressions", review: "unreviewed" },
    { id: "CV-CA-020", text: "Recognition by unresponsiveness and abnormal breathing; calling for help; CPR at 30 to 2 with compressions 5 to 6 cm deep at 100 to 120 per minute; early defibrillation of VF and pulseless VT with 2-minute cycles; adrenaline 1 mg after the third shock or as soon as access is obtained in non-shockable rhythms, repeated every 3 to 5 minutes; amiodarone 300 mg after the third shock; the four Hs and four Ts; capnography and focused ultrasound; post-resuscitation oxygen target, coronary angiography, temperature control and delayed prognostication; decisions to stop. Resuscitation Council UK guidance was not read. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
