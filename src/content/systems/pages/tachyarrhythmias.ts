import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Tachyarrhythmias, centred on atrial fibrillation. Teaching draft, not clinically reviewed.
 * NICE NG196 read in full 2026-12-17. Atrial flutter, SVT, VT, VF and torsades de pointes rest on textbook and
 * Resuscitation Council UK teaching that has not been checked here (pending).
 */
export const tachyarrhythmias: TopicPage = {
  slug: "tachyarrhythmias",
  vignette: {
    text:
      "A 71-year-old woman with hypertension notices 'fluttering' in her chest and breathlessness climbing stairs. Her pulse is irregularly irregular at 128 beats per minute. Her ECG shows no P waves and narrow QRS complexes at irregular intervals. She is otherwise stable.",
    question: "Why is the pulse irregular, and why does this rhythm raise her risk of stroke?",
    reveal:
      "Atrial fibrillation. Chaotic electrical activity replaces organised atrial contraction, and the AV node passes on impulses at irregular intervals, so the ventricles beat irregularly and often fast. Without effective atrial contraction, blood stagnates in the left atrial appendage and can clot, and the clot can travel to the brain. Assess stroke risk with CHA2DS2-VASc and bleeding risk with ORBIT, control the rate, and offer a direct-acting oral anticoagulant if CHA2DS2-VASc is 2 or above.",
  },
  summary: {
    beginner:
      "A tachyarrhythmia is a heart rhythm that is too fast and often abnormal. The commonest is atrial fibrillation, where the top chambers quiver instead of beating. It can cause palpitations and breathlessness, and it raises the risk of stroke.",
    student:
      "Tachyarrhythmias include atrial fibrillation, atrial flutter, SVT (AV nodal re-entry, accessory pathway), VT, VF and torsades de pointes. AF: irregularly irregular pulse; confirm with 12-lead ECG; ambulatory monitoring for paroxysmal AF. Assess stroke risk (CHA2DS2-VASc) and bleeding risk (ORBIT). Offer DOAC if score 2 or more; consider in men with score 1; not for score 0 in men or 1 in women under 65. Rate control first line (beta-blocker or diltiazem or verapamil) unless reversible cause, AF-caused heart failure, new-onset AF, or rhythm control more suitable. Life-threatening instability: emergency electrical cardioversion.",
    advanced:
      "AF is maintained by multiple re-entrant wavelets and triggers from the pulmonary veins; atrial fibrosis and dilatation ('AF begets AF') sustain it. Ventricular rate depends on AV nodal refractoriness, which rate-control drugs prolong. Broad-complex tachycardia should be treated as VT until proven otherwise.",
  },
  normal: {
    beginner: "A natural pacemaker in the top right chamber sets the heartbeat; the signal passes through a gate (the AV node) to the lower chambers.",
    student:
      "The sinoatrial node fires; atrial depolarisation (P wave) spreads to the AV node, which delays conduction, then via the His-Purkinje system to the ventricles (QRS). Atrial contraction adds a variable proportion to ventricular filling.",
    advanced: "Re-entry needs a circuit with unidirectional block and slow conduction; triggered activity and enhanced automaticity are other mechanisms.",
  },
  keyPoints: [
    "Irregularly irregular pulse: confirm AF with a 12-lead ECG.",
    "CHA2DS2-VASc for stroke risk, ORBIT for bleeding risk.",
    "DOAC if CHA2DS2-VASc 2 or more; consider in men with 1; aspirin alone is not for stroke prevention.",
    "Rate control first for most: beta-blocker or diltiazem or verapamil.",
    "Unstable with new-onset AF: emergency electrical cardioversion.",
  ],
  mechanism: [
    {
      id: "substrate",
      kind: "trigger",
      label: "Atrial stretch, scarring or triggers",
      why: {
        beginner: "High blood pressure, ageing, heart disease, alcohol or an overactive thyroid upset the heart's wiring.",
        student: "Hypertension, valve disease, heart failure, ischaemia, thyrotoxicosis, alcohol, sepsis, pulmonary vein triggers.",
      },
      claims: ["CV-TA-010"],
    },
    {
      id: "chaos",
      kind: "process",
      label: "Chaotic atrial activity",
      from: [{ id: "substrate", verb: "allows re-entrant wavelets, causing", type: "causes" }],
      predict: "If the atria quiver instead of contracting, what happens to blood in the left atrial appendage?",
      why: "No organised atrial contraction; no P waves.",
      claims: ["CV-TA-010"],
    },
    {
      id: "av",
      kind: "process",
      label: "AV node passes impulses irregularly",
      from: [{ id: "chaos", verb: "bombards the AV node, causing", type: "causes" }],
      why: "Irregular, often fast ventricular rate.",
      claims: ["CV-TA-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Palpitations, breathlessness, dizziness",
      from: [{ id: "av", verb: "shortens filling time, causing", type: "causes" }],
      why: "Cardiac output falls, especially at fast rates.",
      claims: ["CV-TA-001"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "Irregularly irregular rhythm without P waves",
      from: [{ id: "av", verb: "is recorded as", type: "reveals" }],
      why: "12-lead ECG confirms; ambulatory ECG for paroxysmal AF.",
      claims: ["CV-TA-001"],
    },
    {
      id: "stasis",
      kind: "process",
      label: "Stasis in the left atrial appendage",
      from: [{ id: "chaos", verb: "loses atrial contraction, causing", type: "causes" }],
      why: "Clot can form.",
      claims: ["CV-TA-010"],
    },
    {
      id: "stroke",
      kind: "complication",
      label: "Stroke and systemic embolism",
      from: [{ id: "stasis", verb: "can release clot, causing", type: "risk" }],
      why: "Anticoagulation reduces this risk.",
      claims: ["CV-TA-002"],
    },
    {
      id: "hf",
      kind: "complication",
      label: "Heart failure from fast rates",
      from: [{ id: "av", verb: "if sustained causes", type: "worsens" }],
      why: "Tachycardia-induced cardiomyopathy can improve with rate or rhythm control.",
      claims: ["CV-TA-003"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Atrial fibrillation", "Atrial flutter", "SVT", "Ventricular tachycardia", "Ventricular fibrillation", "Torsades de pointes"] },
    { label: "AF causes", items: ["Hypertension", "Valve disease", "Heart failure", "Ischaemia", "Thyrotoxicosis", "Alcohol", "Sepsis"] },
    { label: "Assessment", items: ["Pulse", "12-lead ECG", "Ambulatory ECG", "CHA2DS2-VASc", "ORBIT", "Echocardiography", "Thyroid function"] },
    { label: "Treatment", items: ["Rate control", "Rhythm control", "DOAC", "Cardioversion", "Ablation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Palpitations", node: "symptoms", presents: ["palpitations"], claims: ["CV-TA-001"] },
      { text: "Breathlessness, dizziness, chest discomfort, syncope", node: "symptoms", presents: ["breathlessness", "blackouts-and-faints", "chest-pain"] },
      { text: "Sudden weakness or speech loss from stroke", node: "stroke" },
    ],
    signs: [
      { text: "Irregularly irregular pulse", node: "av", claims: ["CV-TA-001"] },
      { text: "Hypotension or shock in unstable tachyarrhythmia", node: "symptoms", presents: ["low-blood-pressure", "shock-presentation"] },
    ],
    labs: [
      { text: "ECG: absent P waves, irregular QRS", node: "ecg", claims: ["CV-TA-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "12-lead ECG",
        shows: {
          beginner: "A heart tracing shows the irregular rhythm.",
          student: "Confirms AF when an irregular pulse is found; also identifies flutter, SVT and VT.",
        },
        node: "ecg",
        claims: ["CV-TA-001"],
      },
      { test: "Ambulatory ECG (24-hour or longer, or event recorder)", shows: "Detects paroxysmal AF missed on a 12-lead ECG.", node: "ecg", claims: ["CV-TA-001"] },
      { test: "Thyroid function, electrolytes, renal function, FBC", shows: "Reversible causes and baseline before anticoagulation.", node: "substrate", claims: ["CV-TA-010"] },
    ],
    confirmatory: [
      { test: "CHA2DS2-VASc and ORBIT scores", shows: "Stroke and bleeding risk to guide anticoagulation.", node: "stasis", claims: ["CV-TA-002"] },
    ],
    definitive: [
      { test: "Transthoracic echocardiography where indicated", shows: "Structural or valve disease; before rhythm control including cardioversion.", node: "substrate", claims: ["CV-TA-003"] },
    ],
  },
  management: {
    immediate: [
      { action: "Life-threatening haemodynamic instability from new-onset AF: emergency electrical cardioversion without waiting for anticoagulation", claims: ["CV-TA-004"] },
      { action: "New-onset AF without full anticoagulation: offer heparin at presentation unless contraindicated", claims: ["CV-TA-004"] },
    ],
    firstLine: [
      { action: "Rate control first line for most: standard beta-blocker or diltiazem or verapamil", claims: ["CV-TA-003"] },
      { action: "DOAC if CHA2DS2-VASc 2 or more; consider in men with 1; do not anticoagulate under 65 with no risk factors other than sex", claims: ["CV-TA-002"] },
    ],
    definitive: [
      { action: "Rhythm control if symptoms persist: drugs, electrical cardioversion (after 3 weeks of anticoagulation if onset over 48 hours or uncertain), or ablation", claims: ["CV-TA-003", "CV-TA-004"] },
    ],
    escalation: [
      { action: "Refer within 4 weeks if treatment fails to control symptoms; left atrial appendage occlusion only if anticoagulation contraindicated or not tolerated", claims: ["CV-TA-002", "CV-TA-003"] },
    ],
  },
  reasoning: [
    { answer: "The SA node sets rhythm; the AV node filters impulses to the ventricles." },
    { answer: "Stretch, scarring and triggers allow chaotic atrial activity." },
    { answer: "Irregular fast rate, lost atrial kick, stasis and clot." },
    { answer: "Palpitations, breathlessness and an irregularly irregular pulse." },
    { answer: "Atrial flutter, frequent ectopics, multifocal atrial tachycardia, sinus arrhythmia." },
    { answer: "Haemodynamic instability needs emergency cardioversion." },
    { answer: "Rate control, anticoagulation by risk score, rhythm control for persistent symptoms." },
    { answer: "Do not withhold anticoagulation solely because of age or falls risk." },
  ],
  twist: {
    change: "A 30-year-old has sudden palpitations; ECG shows a regular narrow-complex tachycardia at 190 per minute with no visible P waves. She is stable.",
    consequence: "Likely AV nodal re-entrant tachycardia (an SVT). Vagal manoeuvres, then adenosine, are standard teaching (resuscitation guidance not read here).",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why atrial fibrillation increases stroke risk.",
      prompt: "What happens to blood flow in the left atrium?",
      keyPoints: ["Loss of organised atrial contraction", "Stasis in the left atrial appendage", "Clot forms", "Clot embolises to the brain"],
      model: "In AF the atria quiver rather than contract, so blood stagnates, especially in the left atrial appendage. Clot forms there and can embolise to the brain, causing a stroke.",
      rule: "Still blood clots.",
    },
    q2: {
      kind: "recognition",
      stem: "A 76-year-old with hypertension and diabetes has new AF. CHA2DS2-VASc is 4.",
      prompt: "What stroke prevention should be offered?",
      keyPoints: ["CHA2DS2-VASc 2 or more", "Offer a DOAC", "Assess bleeding with ORBIT", "Not aspirin"],
      model: "Offer a direct-acting oral anticoagulant, taking bleeding risk (ORBIT) into account.",
      answerLabel: "Offer a DOAC",
      rule: "Score 2 or more: anticoagulate.",
    },
    q3: {
      kind: "investigation",
      stem: "Suspected paroxysmal AF with daily symptomatic episodes; the 12-lead ECG is normal.",
      lead: "Next test?",
      options: [
        { text: "24-hour ambulatory ECG", why: "Correct. NG196 1.1.3." },
        { text: "Event recorder for 3 months", why: "For episodes more than 24 hours apart.", errorType: "threshold" },
        { text: "Coronary angiogram", why: "Not the question.", errorType: "application" },
        { text: "No further test", why: "Paroxysmal AF may be missed.", errorType: "reading" },
        { text: "Chest X-ray", why: "Does not record rhythm.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Episodes less than 24 hours apart: 24-hour monitor.",
      rule: "Daily episodes: 24-hour Holter.",
    },
    q4: {
      kind: "management",
      stem: "Stable patient with AF of uncertain duration and fast ventricular rate.",
      lead: "Initial strategy?",
      options: [
        { text: "Rate control", why: "Correct. NG196 1.8.2." },
        { text: "Immediate pharmacological cardioversion with flecainide", why: "Duration uncertain: risk of stroke.", errorType: "sequencing" },
        { text: "Magnesium for cardioversion", why: "Not recommended.", errorType: "knowledge" },
        { text: "Amiodarone long-term for rate control", why: "Not for long-term rate control.", errorType: "knowledge" },
        { text: "Aspirin alone", why: "Not for stroke prevention.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Onset over 48 hours or uncertain: rate control; cardioversion only after 3 weeks of anticoagulation.",
      rule: "Unknown onset: rate, not rhythm.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which person should NOT be offered anticoagulation for AF?",
      lead: "Choose one.",
      options: [
        { text: "A 50-year-old woman with no other risk factors (score 1)", why: "Correct. NG196 1.6.7." },
        { text: "An 80-year-old at risk of falls", why: "Do not withhold for age or falls.", errorType: "application" },
        { text: "A 70-year-old man with hypertension", why: "Score 2: offer.", errorType: "threshold" },
        { text: "A man with heart failure (score 1)", why: "Consider.", errorType: "threshold" },
        { text: "A woman with previous stroke", why: "High score: offer.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Under 65 with sex as the only risk factor: very low risk.",
      rule: "Female sex alone is not enough.",
    },
  },
  levels: {
    "Atrial stretch, scarring or triggers": { beginner: "The top chambers are stretched or scarred" },
    "Chaotic atrial activity": { beginner: "The top chambers quiver" },
    "AV node passes impulses irregularly": { beginner: "The gate lets beats through unevenly" },
    "Palpitations, breathlessness, dizziness": { beginner: "Fluttering and breathlessness" },
    "Irregularly irregular rhythm without P waves": { beginner: "A messy heart tracing" },
    "Stasis in the left atrial appendage": { beginner: "Blood pools in a pouch of the heart" },
    "Stroke and systemic embolism": { beginner: "A clot can travel to the brain" },
    "Heart failure from fast rates": { beginner: "A fast heart can tire and weaken" },
  },
  enquiry: {
    opening: "Some people with short bursts of AF found on a smartwatch never have a stroke. Who needs treatment?",
    questions: [
      {
        question: "Does very short, device-detected atrial fibrillation carry the same stroke risk as clinical AF?",
        status: "debated",
        answer: {
          beginner: "Doctors are still working out whether very short bursts are as dangerous as longer ones.",
          student: "Short subclinical episodes seem to carry lower stroke risk than clinical AF; trials of anticoagulation show a trade-off with bleeding.",
          advanced: "Burden (time in AF) may matter more than presence; trial results have shaped but not settled guidance.",
        },
        discriminate: "Would stroke risk rise with the total time spent in AF, measured continuously?",
        limits: "Device populations differ from people with clinical AF.",
        claims: ["CV-TA-010"],
      },
    ],
  },
  sources: [S.ng196, S.textbook],
  claims: [
    { id: "CV-TA-001", text: "Manual pulse palpation if AF suspected (breathlessness, palpitations, syncope or dizziness, chest discomfort, stroke or TIA); 12-lead ECG to diagnose; 24-hour ambulatory ECG if episodes less than 24 hours apart, longer monitoring if more than 24 hours apart.", source: "nice-ng196", locator: "Recommendations 1.1.1 to 1.1.3", review: "unreviewed" },
    { id: "CV-TA-002", text: "CHA2DS2-VASc for stroke risk; ORBIT for bleeding; offer DOAC if score 2 or above; consider in men with score 1; do not anticoagulate under 65 with no risk factors other than sex; do not withhold for age or falls; no aspirin monotherapy for stroke prevention; LAAO only if anticoagulation contraindicated or not tolerated.", source: "nice-ng196", locator: "Recommendations 1.2.1, 1.2.2, 1.6.3, 1.6.4, 1.6.7, 1.6.8, 1.6.14, 1.6.18, 1.6.19", review: "unreviewed" },
    { id: "CV-TA-003", text: "Rate control first line except reversible cause, heart failure primarily caused by AF, new-onset AF, flutter suitable for ablation, or rhythm control more suitable; beta-blocker (not sotalol) or diltiazem or verapamil; no long-term amiodarone for rate control; rhythm control if symptoms continue; ablation if drugs fail; refer within 4 weeks if treatment fails; TTE when indicated.", source: "nice-ng196", locator: "Recommendations 1.3.1, 1.5.1, 1.7.1, 1.7.2, 1.7.5, 1.7.6, 1.7.18", review: "unreviewed" },
    { id: "CV-TA-004", text: "Emergency electrical cardioversion without delaying for anticoagulation if life-threatening instability from new-onset AF; acute AF under 48 hours rate or rhythm control, over 48 hours or uncertain rate control; delay cardioversion until 3 weeks of therapeutic anticoagulation if over 48 hours or uncertain; heparin at presentation for new-onset AF without anticoagulation; no magnesium or calcium-channel blocker for cardioversion.", source: "nice-ng196", locator: "Recommendations 1.8.1, 1.8.2, 1.8.6 to 1.8.8", review: "unreviewed" },
    { id: "CV-TA-010", text: "Conduction system, re-entry and triggered activity, AF mechanisms and causes, left atrial appendage stasis, SVT, flutter, VT, VF and torsades features and acute treatment. Resuscitation Council UK tachycardia algorithm not read; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
