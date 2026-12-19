import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cardiorespiratory arrest: recognition, the adult advanced life support sequence, reversible causes and care after
 * return of circulation. Teaching draft, not clinically reviewed. Resuscitation points come from general UK teaching
 * and have not yet been checked against current Resuscitation Council UK guidance.
 */
export const cardiorespiratoryArrest: TopicPage = {
  slug: "cardiorespiratory-arrest",
  vignette: {
    text:
      "On a medical ward, a 66-year-old man admitted with chest pain the day before is found slumped in his chair. He does not respond to voice or a shake of the shoulders. His breathing is slow, noisy and irregular, and no carotid pulse can be felt over 10 seconds. The monitor shows a fast, chaotic, irregular trace with no recognisable QRS complexes.",
    question: "What is happening, and what should be done in the first minutes?",
    reveal:
      "Cardiac arrest in ventricular fibrillation, most likely from myocardial ischaemia. The gasping breaths are agonal and do not mean he is breathing. Call the arrest team, start chest compressions at once, attach the defibrillator and give a shock as soon as possible, then resume compressions for 2 minutes before checking the rhythm again. Adrenaline and amiodarone follow after the third shock, and the team looks for reversible causes. If circulation returns, he needs an ECG and urgent coronary assessment.",
  },
  summary: {
    beginner:
      "In a cardiac arrest the heart stops pumping blood, so the brain gets no oxygen and the person collapses and stops breathing normally. Without help the brain is damaged within minutes. Good chest compressions keep some blood moving, an electric shock can restart a heart that is quivering, and doctors look for a cause they can fix.",
    student:
      "Recognise arrest: unresponsive and not breathing normally (agonal gasps count as not breathing); trained staff check for a pulse for no more than 10 seconds. Call for help and start cardiopulmonary resuscitation (CPR) at 30 compressions to 2 breaths, rate 100 to 120 per minute, depth 5 to 6 cm, minimal interruptions. Attach a defibrillator and check the rhythm. Shockable (ventricular fibrillation, VF, or pulseless ventricular tachycardia, pVT): shock, then 2 minutes of CPR before the next rhythm check; adrenaline 1 mg IV and amiodarone 300 mg IV after the third shock, then adrenaline every 3 to 5 minutes. Non-shockable (pulseless electrical activity, PEA, or asystole): adrenaline 1 mg IV as soon as access is obtained, then every 3 to 5 minutes. Throughout, find and treat the reversible causes: hypoxia, hypovolaemia, hyper- or hypokalaemia and metabolic, hypothermia; thrombosis (coronary or pulmonary), tension pneumothorax, tamponade, toxins.",
    advanced:
      "Outcome depends far more on early compressions and early defibrillation than on drugs. Each pause in compressions lets coronary perfusion pressure fall and takes several compressions to rebuild, which is why shocks are delivered with minimal pauses. Adrenaline raises the rate of return of spontaneous circulation (ROSC) through alpha-mediated vasoconstriction, but its effect on survival with good neurological function is less certain. After ROSC, a post-cardiac arrest syndrome of brain injury, myocardial stunning and systemic ischaemia-reperfusion response determines much of the remaining mortality.",
  },
  normal: {
    beginner: "The heart pumps blood and the lungs load it with oxygen. The brain uses oxygen fastest and has almost no store of it.",
    student:
      "Oxygen delivery depends on cardiac output and arterial oxygen content. The brain has high oxygen consumption and minimal reserve; consciousness is lost within seconds of circulatory arrest and irreversible injury begins within minutes.",
    advanced: "During CPR, coronary perfusion depends on the gradient between aortic diastolic and right atrial pressure in the relaxation phase of compressions, so effective compressions and full recoil both matter.",
  },
  keyPoints: [
    "Unresponsive and not breathing normally: cardiac arrest. Gasping is not breathing.",
    "CPR 30:2 at 100 to 120 compressions per minute, 5 to 6 cm deep, minimal interruptions.",
    "VF or pulseless VT: shock, then 2 minutes of CPR before checking the rhythm.",
    "Adrenaline 1 mg IV: at once in non-shockable rhythms, after the third shock in shockable ones; amiodarone 300 mg after the third shock.",
    "Always look for the reversible causes: 4 Hs and 4 Ts.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Heart and lungs keep oxygen flowing to the brain",
      why: {
        beginner: "The brain needs a constant supply of oxygen carried by blood that the heart pumps.",
        student: "Oxygen delivery equals cardiac output times arterial oxygen content. Loss of either output or oxygenation leads to arrest.",
      },
      claims: ["CVP-CRA-010"],
    },
    {
      id: "vf",
      kind: "process",
      label: "Ischaemic or scarred myocardium fibrillates (VF or pulseless VT)",
      from: [{ id: "normal", verb: "fails suddenly when", type: "causes" }],
      predict: "Why does a quivering heart pump no blood even though its muscle is still active?",
      why: {
        beginner: "The heart's electrical signals go chaotic, so the muscle quivers instead of squeezing.",
        student: "Acute ischaemia, old scar, cardiomyopathy, channelopathy or electrolyte disturbance causes re-entrant ventricular arrhythmia; uncoordinated contraction produces no output. This is the rhythm a shock can reset.",
      },
      claims: ["CVP-CRA-010"],
    },
    {
      id: "hypoxic",
      kind: "process",
      label: "Respiratory failure or hypoxia slows, then stops, the heart",
      from: [{ id: "normal", verb: "fails gradually when", type: "causes" }],
      why: {
        beginner: "If breathing stops or the airway blocks, oxygen runs out and the heart slows and stops.",
        student: "Airway obstruction, respiratory depression or severe lung disease cause hypoxaemia, then bradycardia, then PEA or asystole. Commonest pattern in children and after drowning or choking.",
      },
      claims: ["CVP-CRA-010"],
    },
    {
      id: "circ",
      kind: "process",
      label: "Circulation emptied or obstructed (hypovolaemia, PE, tension, tamponade)",
      from: [{ id: "normal", verb: "fails mechanically when", type: "causes" }],
      why: {
        beginner: "The heart has too little blood to pump, or something blocks or squeezes it.",
        student: "Massive haemorrhage, pulmonary embolism, tension pneumothorax or cardiac tamponade stop filling or ejection; electrical activity continues without a pulse (PEA).",
      },
      claims: ["CVP-CRA-010"],
    },
    {
      id: "nooutput",
      kind: "process",
      label: "No effective cardiac output",
      from: [
        { id: "vf", verb: "leads to", type: "causes" },
        { id: "hypoxic", verb: "leads to", type: "causes" },
        { id: "circ", verb: "leads to", type: "causes" },
      ],
      why: "Cerebral and coronary flow stop. Only chest compressions generate any flow until the cause is reversed.",
      claims: ["CVP-CRA-010"],
    },
    {
      id: "collapse",
      kind: "sign",
      label: "Unresponsive, not breathing normally, no pulse",
      from: [{ id: "nooutput", verb: "within seconds causes", type: "causes" }],
      why: {
        beginner: "The person collapses and stops breathing properly; slow, noisy gasps can continue for a short time but do not move enough air.",
        student: "Loss of consciousness within seconds; agonal breathing is common early and is often mistaken for breathing. Brief seizure-like jerks can occur.",
      },
      claims: ["CVP-CRA-010", "CVP-CRA-020"],
    },
    {
      id: "rhythm",
      kind: "lab",
      label: "Monitor rhythm: shockable or non-shockable",
      from: [{ id: "nooutput", verb: "is classified by", type: "reveals" }],
      why: {
        beginner: "The defibrillator screen shows whether a shock could help.",
        student: "VF and pulseless VT are shockable; PEA and asystole are not. The rhythm decides the branch of the algorithm. Blood gas and point-of-care ultrasound help find reversible causes.",
      },
      claims: ["CVP-CRA-020"],
    },
    {
      id: "brain",
      kind: "complication",
      label: "Hypoxic-ischaemic brain injury",
      from: [{ id: "nooutput", verb: "if prolonged causes", type: "risk" }],
      why: {
        beginner: "Every minute without circulation damages the brain more.",
        student: "Neurones die within minutes of absent flow; injury continues after ROSC through reperfusion, fever, seizures and hypotension, which post-arrest care aims to prevent.",
      },
      claims: ["CVP-CRA-010"],
    },
  ],
  mindMap: [
    { label: "Shockable", items: ["Ventricular fibrillation", "Pulseless ventricular tachycardia"] },
    { label: "Non-shockable", items: ["Pulseless electrical activity", "Asystole"] },
    { label: "4 Hs", items: ["Hypoxia", "Hypovolaemia", "Hyper- or hypokalaemia and metabolic", "Hypothermia"] },
    { label: "4 Ts", items: ["Thrombosis (coronary or pulmonary)", "Tension pneumothorax", "Tamponade", "Toxins"] },
    { label: "Key actions", items: ["Call for help", "High-quality CPR", "Early defibrillation", "Adrenaline", "Amiodarone in shockable rhythms", "Waveform capnography"] },
    { label: "After ROSC", items: ["ABCDE", "12-lead ECG", "Oxygen and blood pressure targets", "Coronary angiography if indicated", "Temperature control", "Critical care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Chest pain in the hours before collapse (ischaemic arrest)", node: "vf", presents: ["chest-pain"] },
      { text: "Palpitations or blackouts beforehand (arrhythmia)", node: "vf", presents: ["palpitations", "blackouts-and-faints"] },
      { text: "Increasing breathlessness, choking or drowsiness beforehand (hypoxic arrest)", node: "hypoxic", presents: ["breathlessness", "choking", "overdose"] },
      { text: "Bleeding, trauma or sudden breathlessness beforehand (circulatory cause)", node: "circ", presents: ["massive-haemorrhage", "major-trauma"] },
    ],
    signs: [
      { text: "Unresponsive with absent or agonal breathing", node: "collapse", presents: ["decreased-loss-of-consciousness"], claims: ["CVP-CRA-002"] },
      { text: "No central pulse on a check of no more than 10 seconds", node: "collapse", claims: ["CVP-CRA-020"] },
      { text: "Deteriorating observations before the arrest", node: "hypoxic", presents: ["deteriorating-patient", "shock-presentation"] },
      { text: "Distended neck veins with a deviated trachea or muffled heart sounds", node: "circ" },
    ],
    labs: [
      { text: "Rhythm on the defibrillator: VF, pulseless VT, PEA or asystole", node: "rhythm", claims: ["CVP-CRA-020"] },
      { text: "Blood gas: potassium, haemoglobin, lactate, glucose", node: "circ", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Check responsiveness, open the airway, look for normal breathing and feel for a pulse (no more than 10 seconds)",
        shows: {
          beginner: "If the person does not respond and is not breathing normally, start CPR.",
          student: "Confirms arrest; do not delay compressions to search for a pulse.",
        },
        node: "collapse",
        claims: ["CVP-CRA-020"],
      },
      { test: "Rhythm analysis on the defibrillator, repeated every 2 minutes", shows: "Shockable or non-shockable; decides the branch of the algorithm.", node: "rhythm", claims: ["CVP-CRA-020"] },
    ],
    confirmatory: [
      { test: "Blood gas during CPR", shows: "Hyper- or hypokalaemia, acidosis, haemoglobin, glucose: reversible causes.", node: "circ", claims: ["CVP-CRA-020"] },
      { test: "Waveform capnography and point-of-care ultrasound by a trained operator", shows: "Tube position and quality of CPR; a sudden rise suggests ROSC. Ultrasound can show tamponade, an empty heart or right ventricular dilatation, without interrupting compressions for long.", node: "circ", claims: ["CVP-CRA-001", "CVP-CRA-020"] },
    ],
    definitive: [
      { test: "After ROSC: 12-lead ECG, chest radiograph, and CT or coronary angiography as indicated", shows: "ST elevation or other ischaemic cause, tube and line position, pulmonary embolism, intracranial cause.", node: "vf", claims: ["CVP-CRA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Call for help (resuscitation team in hospital, 999 outside), start chest compressions at once, 30:2 with ventilation, swap compressors every 2 minutes", claims: ["CVP-CRA-001", "CVP-CRA-002"] },
      { action: "Attach the defibrillator as soon as it arrives and check the rhythm with minimal pause", claims: ["CVP-CRA-001"] },
    ],
    firstLine: [
      { action: "VF or pulseless VT: one shock, immediately resume CPR for 2 minutes, then reassess; adrenaline 1 mg IV and amiodarone 300 mg IV after the third shock; adrenaline every 3 to 5 minutes thereafter, and amiodarone 150 mg IV after the fifth shock", claims: ["CVP-CRA-001"] },
      { action: "PEA or asystole: continue CPR and give adrenaline 1 mg IV as soon as access is obtained, then every 3 to 5 minutes", claims: ["CVP-CRA-001"] },
    ],
    definitive: [
      { action: "Treat the reversible cause found: oxygen and airway, fluids or blood, correct potassium, warming, needle or finger decompression, pericardiocentesis, thrombolysis for suspected pulmonary embolism, antidotes for toxins", claims: ["CVP-CRA-001", "CVP-CRA-020"] },
      { action: "Secure the airway with a supraglottic device or tracheal tube when skilled help arrives; then continuous compressions with ventilation", claims: ["CVP-CRA-001", "CVP-CRA-020"] },
    ],
    escalation: [
      { action: "After ROSC: ABCDE, controlled oxygen to normal saturations, avoid hypotension, 12-lead ECG, urgent coronary angiography if a cardiac cause is likely, temperature control and transfer to critical care", claims: ["CVP-CRA-020"] },
      { action: "Respect a valid DNACPR decision or advance decision; the team leader decides when to stop resuscitation, with the team", claims: ["CVP-CRA-020"] },
    ],
  },
  reasoning: [
    { answer: "Heart and lungs together deliver oxygen to the brain, which has almost no reserve." },
    { answer: "The heart fibrillates, slows to a stop from hypoxia, or is emptied or obstructed, so output falls to zero." },
    { answer: "Collapse within seconds, then brain injury within minutes; only compressions create flow until the cause is reversed." },
    { answer: "Unresponsive, not breathing normally (gasping included), no pulse; often preceded by deterioration." },
    { answer: "Most likely in adults: ischaemic VF. Most dangerous and fixable: hypoxia, hypovolaemia, potassium disturbance, hypothermia, coronary or pulmonary thrombosis, tension pneumothorax, tamponade, toxins." },
    { answer: "Peri-arrest warning signs: falling consciousness, slow or exhausted breathing, hypotension, bradycardia, broad-complex tachycardia." },
    { answer: "Compressions and early shocks first, drugs second, and treat the cause throughout." },
    { answer: "The rhythm decides shocks and adrenaline timing; a reversible cause, a DNACPR decision or ROSC changes the plan." },
  ],
  twist: {
    change: "The same man's monitor shows organised narrow QRS complexes at 80 per minute, but there is still no pulse.",
    consequence: "This is pulseless electrical activity: not shockable. Continue CPR, give adrenaline 1 mg IV straight away and search hard for a reversible cause such as tamponade, hypovolaemia or pulmonary embolism.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a heart in ventricular fibrillation produces no pulse, and why a shock can restore one.",
      prompt: "What has happened to coordinated contraction?",
      keyPoints: ["Chaotic re-entrant electrical activity", "Myocytes contract out of step", "No coordinated ejection, so no output", "A shock depolarises the myocardium at once", "The sinus node can then take over"],
      model: "In VF, multiple re-entrant wavelets activate fibres out of step, so the ventricle quivers without ejecting blood. A defibrillating shock depolarises enough myocardium at the same moment to stop the wavelets, giving the normal pacemaker a chance to restore an organised, perfusing rhythm.",
      rule: "Quivering is not pumping.",
    },
    q2: {
      kind: "recognition",
      stem: "A visitor collapses in a hospital corridor. He does not respond, his face is grey and he takes an occasional deep, snoring breath every few seconds.",
      prompt: "What is happening and what do you do?",
      keyPoints: ["Unresponsive", "Agonal breathing is not normal breathing", "Treat as cardiac arrest", "Call for help and the defibrillator", "Start compressions"],
      model: "Cardiac arrest with agonal breathing. Shout for help, call the arrest team, start chest compressions immediately and attach a defibrillator as soon as it arrives.",
      answerLabel: "Cardiac arrest",
      rule: "Gasping is not breathing.",
    },
    q3: {
      kind: "discrimination",
      stem: "During CPR, the rhythm check shows a regular broad-complex tachycardia at 180 per minute. There is no pulse.",
      lead: "Which branch of the algorithm applies?",
      options: [
        { text: "Shockable: pulseless ventricular tachycardia", why: "Correct. Treat exactly as VF." },
        { text: "Non-shockable: pulseless electrical activity", why: "PEA is organised activity that is not VT or VF; pulseless VT is shocked.", errorType: "discrimination" },
        { text: "Synchronised cardioversion", why: "Used for VT with a pulse; without a pulse, give an unsynchronised shock.", errorType: "discrimination" },
        { text: "Give adenosine", why: "For regular narrow-complex tachycardia with a pulse, not arrest.", errorType: "knowledge" },
        { text: "Asystole protocol", why: "There is clear electrical activity.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Shockable rhythms are VF and pulseless VT; the pulse check separates pulseless VT from VT with a pulse.",
      rule: "No pulse plus VT equals shock.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old man on dialysis arrests on the unit after missing two sessions. The rhythm is a slow, broad, bizarre complex without a pulse.",
      lead: "Which bedside test best identifies the likely reversible cause?",
      options: [
        { text: "Blood gas with potassium", why: "Correct. Hyperkalaemia is likely and is quickly treatable with calcium, insulin with glucose and dialysis." },
        { text: "Troponin", why: "Takes too long and does not change resuscitation.", errorType: "application" },
        { text: "Chest radiograph", why: "Not a bedside test for metabolic causes and interrupts CPR.", errorType: "application" },
        { text: "CT pulmonary angiogram", why: "Impossible during CPR; the history points to potassium.", errorType: "sequencing" },
        { text: "D-dimer", why: "Not useful in arrest.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A blood gas gives potassium within minutes; treat hyperkalaemia during CPR.",
      rule: "Missed dialysis and arrest: think potassium.",
    },
    q5: {
      kind: "management",
      stem: "A patient in VF receives a first shock. The defibrillator has just discharged.",
      lead: "What is the next action?",
      options: [
        { text: "Resume chest compressions immediately for 2 minutes", why: "Correct. Do not pause to check the rhythm or pulse straight after a shock." },
        { text: "Check for a pulse", why: "Delays compressions; even after a successful shock output is initially poor.", errorType: "sequencing" },
        { text: "Give adrenaline 1 mg IV now", why: "In shockable rhythms adrenaline is given after the third shock.", errorType: "sequencing" },
        { text: "Deliver a second shock at once", why: "Single shocks with CPR between are standard outside specific witnessed and monitored settings.", errorType: "knowledge" },
        { text: "Intubate before further CPR", why: "Airway management must not interrupt compressions.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Shock, then 2 minutes of CPR, then reassess the rhythm.",
      rule: "Shock, then straight back on the chest.",
      safetyCritical: true,
    },
  },
  levels: {
    "Heart and lungs keep oxygen flowing to the brain": { beginner: "Heart and lungs feed the brain oxygen" },
    "Ischaemic or scarred myocardium fibrillates (VF or pulseless VT)": { beginner: "The heart quivers instead of pumping" },
    "Respiratory failure or hypoxia slows, then stops, the heart": { beginner: "No oxygen stops the heart" },
    "Circulation emptied or obstructed (hypovolaemia, PE, tension, tamponade)": { beginner: "Too little blood, or the heart is blocked" },
    "No effective cardiac output": { beginner: "No blood is pumped" },
    "Unresponsive, not breathing normally, no pulse": { beginner: "Collapsed, not breathing properly" },
    "Monitor rhythm: shockable or non-shockable": { beginner: "The screen shows if a shock will help" },
    "Hypoxic-ischaemic brain injury": { beginner: "Brain damage" },
  },
  enquiry: {
    opening: "Adrenaline makes a heart more likely to start again, yet whether it helps people leave hospital with a working brain is still argued about.",
    questions: [
      {
        question: "Why might a drug that restarts the heart do less for brain recovery?",
        status: "debated",
        answer: {
          beginner: "Adrenaline squeezes blood vessels, which pushes blood to the heart, but it may also narrow the tiny vessels in the brain.",
          student: "Alpha-mediated vasoconstriction raises aortic diastolic and coronary perfusion pressure, increasing ROSC, but may reduce cerebral microvascular flow and increase myocardial oxygen demand and arrhythmia after ROSC.",
          advanced: "Placebo-controlled out-of-hospital data show more ROSC and survival with adrenaline but little or no difference in survivors with good neurological outcome; timing, dose and the delay before it is given may all matter, and these are hard to separate.",
        },
        discriminate: "Does cerebral oxygenation measured during CPR fall or rise after adrenaline, and does that predict neurological outcome?",
        limits: "Most data come from out-of-hospital arrest with long delays to drug delivery; in-hospital arrest may differ.",
        claims: ["CVP-CRA-010"],
      },
    ],
  },
  sources: [S.rcukBls2025, S.rcukAls2025, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-CRA-010", text: "Oxygen delivery and cerebral reserve; mechanisms of VF and pulseless VT, hypoxic arrest and PEA from hypovolaemia or obstruction; agonal breathing; coronary perfusion during CPR; hypoxic-ischaemic brain injury and post-cardiac arrest syndrome; and the debated effect of adrenaline on neurological outcome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-CRA-001", text: "Start ALS early: recognise arrest, call the team (2222 in hospital), start CPR, defibrillate shockable rhythms within 3 minutes. Single shocks each followed by 2 minutes of compressions (up to three stacked shocks only for a witnessed, monitored VF/pVT arrest with a defibrillator at hand); first biphasic shock at least 150 J. IV access first, intraosseous if IV fails within two attempts. Adrenaline 1 mg as soon as possible in non-shockable rhythms and after the third shock in shockable rhythms, repeated every 3 to 5 minutes; amiodarone 300 mg after three shocks and 150 mg after five (lidocaine 100 mg an alternative). Identify and treat reversible causes; consider thrombolysis for suspected PE; fluids only if hypovolaemia caused the arrest; no routine calcium, bicarbonate or steroids. Confirm tracheal tube position with waveform capnography; after an advanced airway, ventilate at 10 per minute with continuous compressions.", source: "rcuk-als-2025", locator: "Key points; treatment of in-hospital cardiac arrest; defibrillation; drugs and fluids", review: "unreviewed" },
    { id: "CVP-CRA-002", text: "If a person is unresponsive with abnormal breathing, assume cardiac arrest and start chest compressions as soon as possible, at 100 to 120 per minute and 5 to 6 cm deep; with rescue breaths, use 30 compressions to 2 breaths and avoid over-ventilation.", source: "rcuk-bls-2025", locator: "Guidelines: chest compressions", review: "unreviewed" },
    { id: "CVP-CRA-020", text: "Recognition of arrest with a pulse check of no more than 10 seconds; CPR 30:2 at 100 to 120 per minute and 5 to 6 cm depth with minimal interruptions; shockable and non-shockable branches; single shock then 2 minutes of CPR; adrenaline 1 mg IV after the third shock in shockable rhythms and as soon as possible in non-shockable rhythms, then every 3 to 5 minutes; amiodarone 300 mg IV after the third shock; reversible causes (4 Hs and 4 Ts); blood gas, capnography and point-of-care ultrasound; airway management; post-ROSC care including ECG, oxygen and blood pressure targets, coronary angiography, temperature control and critical care; DNACPR decisions and stopping resuscitation; the Resuscitation Council UK guidelines have not been read for this page. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
