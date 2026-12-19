import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Blackouts and faints: transient loss of consciousness, split into reflex, orthostatic and cardiac syncope,
 * with seizure and other non-syncopal causes as the main alternatives. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const blackoutsAndFaints: TopicPage = {
  slug: "blackouts-and-faints",
  vignette: {
    text:
      "A 19-year-old student collapsed while running for a bus. Friends say she went down without any warning, was pale and floppy, and came round within a minute, fully alert. She had felt her heart racing just before. Her cousin died suddenly in his twenties. Her examination is normal and she wants to go home.",
    question: "What is the most likely kind of blackout here, and what must happen before she leaves?",
    reveal:
      "This is syncope with red flags for a cardiac cause: it happened during exertion, with no warning, after palpitations, and there is a family history of sudden death at a young age. A fall in cardiac output from an arrhythmia (for example from long QT, an accessory pathway or a cardiomyopathy) briefly starved the brain of blood. She needs a 12-lead ECG now, should not be reassured as a simple faint, and needs urgent specialist cardiovascular assessment. She should not drive until a cause is found.",
  },
  summary: {
    beginner:
      "A blackout is a short loss of consciousness with full recovery. Most are faints, where a reflex briefly drops blood pressure and the brain runs short of blood. Some come from blood pressure falling on standing up, and a few from the heart beating too fast, too slowly or against a blockage, which can be dangerous. Fits are the main other cause. The story from the patient and a witness, and a heart tracing (ECG), sort out most cases.",
    student:
      "Transient loss of consciousness (TLoC) is either syncope (global cerebral hypoperfusion with rapid spontaneous recovery) or non-syncopal (epileptic seizure, psychogenic non-epileptic attacks, or mimics such as hypoglycaemia). Syncope is reflex (vasovagal, situational, carotid sinus), orthostatic (volume loss, medicines, autonomic failure) or cardiac (arrhythmia, structural disease such as aortic stenosis or hypertrophic cardiomyopathy). Everyone gets a history from patient and witness, examination, lying and standing blood pressure and a 12-lead ECG. Red flags for cardiac syncope: syncope on exertion, no prodrome, palpitations, an abnormal ECG, heart failure, a murmur, or family history of sudden cardiac death at a young age. These need urgent cardiology assessment; uncomplicated faints need explanation only.",
    advanced:
      "The history discriminates better than any test, but features overlap: cerebral hypoperfusion often causes brief myoclonic jerks (convulsive syncope), so jerking alone does not mean epilepsy, while prolonged post-ictal confusion and a lateral tongue bite favour a seizure. Reflex syncope mixes a cardioinhibitory (bradycardia, asystole) and a vasodepressor (vasodilatation) component in different proportions, which is why pacing helps only selected patients. A normal ECG does not exclude intermittent arrhythmia, so the chance of capturing an event shapes the choice of ambulatory monitor.",
  },
  normal: {
    beginner: "The brain needs a constant supply of blood. When you stand, blood tends to pool in the legs, and reflexes tighten the blood vessels and speed the heart so the brain stays supplied.",
    student:
      "Cerebral perfusion depends on mean arterial pressure (cardiac output times systemic vascular resistance) and autoregulation. On standing, venous pooling lowers venous return; the baroreflex raises heart rate and vascular tone within seconds. Consciousness also needs normal neuronal function, adequate glucose and oxygen.",
    advanced: "Autoregulation holds cerebral flow steady over a range of pressures; below its lower limit flow falls steeply, and a few seconds of global hypoperfusion abolishes consciousness.",
  },
  keyPoints: [
    "Blackout with prodrome, trigger and quick recovery: reflex (vasovagal) syncope.",
    "Collapse on exertion, with no warning, or with palpitations: cardiac until proven otherwise.",
    "Everyone with a blackout gets a 12-lead ECG and lying and standing blood pressure.",
    "Prolonged confusion afterwards and a bitten side of the tongue suggest a seizure.",
    "Jerking during a faint is common and does not by itself mean epilepsy.",
  ],
  mechanism: [
    {
      id: "perfusion",
      kind: "trigger",
      label: "Consciousness needs a perfused, normally firing brain",
      why: {
        beginner: "The brain needs a steady flow of blood and normal electrical activity to stay awake.",
        student: "Blood pressure, set by cardiac output and vascular resistance and defended by the baroreflex, keeps cerebral flow constant; normal neuronal firing needs glucose and oxygen.",
      },
      claims: ["CVP-BLK-010"],
    },
    {
      id: "reflex",
      kind: "process",
      label: "Reflex vasodilatation and slowing (vasovagal)",
      from: [{ id: "perfusion", verb: "fails briefly when a reflex causes", type: "causes" }],
      why: {
        beginner: "A trigger such as standing for long, heat, pain or the sight of blood makes the heart slow and the vessels relax.",
        student: "Inappropriate vagal output and withdrawal of sympathetic tone; typical triggers are prolonged standing, heat, pain, emotion, micturition or cough. Prodrome of nausea, sweating, warmth and greying vision.",
      },
      claims: ["CVP-BLK-010"],
    },
    {
      id: "ortho",
      kind: "process",
      label: "Blood pressure falls on standing (orthostatic)",
      from: [{ id: "perfusion", verb: "fails on standing when", type: "causes" }],
      why: {
        beginner: "When standing up, the pressure drops because there is too little fluid, a medicine is lowering it, or the nerves that tighten the vessels are damaged.",
        student: "Volume depletion (bleeding, diarrhoea, diuretics), vasodilating medicines (antihypertensives, alpha-blockers, nitrates) or autonomic failure (diabetes, Parkinson disease) impair the response to standing.",
      },
      claims: ["CVP-BLK-010"],
    },
    {
      id: "cardiac",
      kind: "process",
      label: "Arrhythmia or outflow obstruction cuts cardiac output",
      from: [{ id: "perfusion", verb: "fails suddenly when", type: "causes" }],
      predict: "Why does syncope during exercise point to the heart rather than a faint?",
      why: {
        beginner: "The heart suddenly beats far too fast or too slow, or a narrowed valve stops it pumping more blood during effort.",
        student: "Bradyarrhythmia (heart block, sinus node disease), tachyarrhythmia (ventricular tachycardia, long QT, Brugada, pre-excitation) or fixed outflow obstruction (aortic stenosis, hypertrophic cardiomyopathy) that cannot raise output on exertion.",
      },
      claims: ["CVP-BLK-010"],
    },
    {
      id: "seizure",
      kind: "process",
      label: "Abnormal neuronal discharge (seizure)",
      from: [{ id: "perfusion", verb: "is lost without hypoperfusion in", type: "causes" }],
      why: {
        beginner: "In a fit the brain's electrical activity goes wrong even though blood flow is normal.",
        student: "Generalised seizure: prolonged jerking, lateral tongue biting, cyanosis and post-ictal confusion lasting minutes or longer. Hypoglycaemia and psychogenic attacks are other non-syncopal causes.",
      },
      claims: ["CVP-BLK-010"],
    },
    {
      id: "tloc",
      kind: "symptom",
      label: "Brief loss of consciousness with quick, full recovery",
      from: [
        { id: "reflex", verb: "drops cerebral flow, causing", type: "causes" },
        { id: "ortho", verb: "drops cerebral flow, causing", type: "causes" },
        { id: "cardiac", verb: "drops cerebral flow, causing", type: "causes" },
      ],
      why: {
        beginner: "Without enough blood the brain switches off for seconds; lying flat restores flow and the person wakes quickly and clear-headed.",
        student: "Global cerebral hypoperfusion for a few seconds causes loss of tone and consciousness; falling flat restores perfusion, so recovery is rapid and complete. Brief myoclonic jerks are common.",
      },
      claims: ["CVP-BLK-010"],
    },
    {
      id: "redflag",
      kind: "sign",
      label: "Exertional or warning-free collapse, palpitations, family history",
      from: [{ id: "cardiac", verb: "is suggested by", type: "reveals" }],
      why: "Features of cardiac syncope: during exertion or lying down, no prodrome, preceding palpitations or chest pain, a murmur, heart failure, or family history of sudden cardiac death at a young age.",
      claims: ["CVP-BLK-010", "CVP-BLK-020"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "12-lead ECG: block, long QT, pre-excitation, Brugada pattern",
      from: [{ id: "cardiac", verb: "may be revealed by", type: "reveals" }],
      why: {
        beginner: "A heart tracing can show a hidden electrical problem, though a normal one does not rule out a rhythm that comes and goes.",
        student: "Look for heart block, bundle branch block, a long or short QT interval, a delta wave, a Brugada pattern, left ventricular hypertrophy or pathological Q waves. A normal resting ECG does not exclude intermittent arrhythmia.",
      },
      claims: ["CVP-BLK-010", "CVP-BLK-020"],
    },
    {
      id: "scd",
      kind: "complication",
      label: "Injury, or sudden cardiac death",
      from: [{ id: "cardiac", verb: "if missed can lead to", type: "risk" }],
      why: "Any blackout can cause injury, especially in older people; an arrhythmic blackout can recur as cardiac arrest.",
      claims: ["CVP-BLK-010"],
    },
  ],
  mindMap: [
    { label: "Reflex syncope", items: ["Vasovagal", "Situational (cough, micturition)", "Carotid sinus hypersensitivity"] },
    { label: "Orthostatic", items: ["Volume loss or bleeding", "Antihypertensives, diuretics, alpha-blockers", "Autonomic failure"] },
    { label: "Cardiac", items: ["Heart block", "Ventricular tachycardia", "Long QT, Brugada, pre-excitation", "Aortic stenosis", "Hypertrophic cardiomyopathy", "Pulmonary embolism"] },
    { label: "Not syncope", items: ["Epileptic seizure", "Hypoglycaemia", "Psychogenic non-epileptic attack", "Head injury", "Intoxication"] },
    { label: "Red flags", items: ["Exertional", "No prodrome", "Palpitations or chest pain", "Abnormal ECG", "Murmur or heart failure", "Family history of sudden death"] },
    { label: "Key tests", items: ["12-lead ECG", "Lying and standing blood pressure", "Capillary glucose", "Ambulatory ECG", "Echocardiogram"] },
  ],
  presentation: {
    symptoms: [
      { text: "Warning of warmth, sweating, nausea and greying vision after a trigger", node: "reflex", presents: ["dizziness"] },
      { text: "Light-headed or collapses on standing up", node: "ortho", presents: ["dizziness", "low-blood-pressure", "falls"] },
      { text: "Collapse during exertion or without warning, palpitations just before", node: "cardiac", presents: ["palpitations", "chest-pain"], claims: ["CVP-BLK-020"] },
      { text: "Witnessed prolonged jerking, bitten side of tongue, confusion for many minutes", node: "seizure", presents: ["fits-seizures"] },
    ],
    signs: [
      { text: "Pale and clammy during the episode, quick full recovery", node: "tloc", presents: ["decreased-loss-of-consciousness"] },
      { text: "Fall in blood pressure on standing", node: "ortho" },
      { text: "Ejection systolic murmur (aortic stenosis or hypertrophic cardiomyopathy)", node: "cardiac", presents: ["heart-murmurs"] },
      { text: "Injury from the fall, including head injury", node: "scd", presents: ["head-injury"] },
    ],
    labs: [
      { text: "ECG abnormality (block, QT, delta wave, Brugada pattern)", node: "ecg", claims: ["CVP-BLK-020"] },
      { text: "Low capillary glucose (hypoglycaemia mimics a blackout)", node: "seizure" },
      { text: "Low haemoglobin with orthostatic symptoms: occult bleeding", node: "ortho" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from patient and witness, examination, lying and standing blood pressure",
        shows: {
          beginner: "What happened before, during and after is the most useful clue.",
          student: "Prodrome, trigger, posture, duration, colour, jerking and recovery time. A sustained fall in systolic pressure of 20 mmHg or more, or diastolic of 10 mmHg or more, within 3 minutes of standing defines orthostatic hypotension.",
        },
        node: "ortho",
        claims: ["CVP-BLK-001"],
      },
      { test: "12-lead ECG in everyone", shows: "Conduction disease, QT abnormality, pre-excitation, Brugada pattern, hypertrophy or old infarction.", node: "ecg", claims: ["CVP-BLK-001"] },
      { test: "Capillary glucose; full blood count and electrolytes if indicated", shows: "Hypoglycaemia, anaemia from bleeding, electrolyte causes of arrhythmia.", node: "seizure", claims: ["CVP-BLK-001"] },
    ],
    confirmatory: [
      { test: "Ambulatory ECG monitoring chosen by how often episodes occur", shows: "Captures an intermittent arrhythmia; an implantable loop recorder for infrequent episodes.", node: "cardiac", claims: ["CVP-BLK-020"] },
      { test: "Echocardiogram if a murmur, heart failure or abnormal ECG", shows: "Aortic stenosis, cardiomyopathy, reduced ventricular function.", node: "cardiac", claims: ["CVP-BLK-001"] },
    ],
    definitive: [
      { test: "Specialist tests: exercise testing, tilt testing, carotid sinus massage, electrophysiology; EEG only after neurology review", shows: "Exercise-induced arrhythmia, reflex syncope, carotid sinus hypersensitivity; EEG supports, but cannot exclude, epilepsy.", node: "reflex", claims: ["CVP-BLK-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "During or straight after an episode: lie the person flat with legs raised, assess airway, breathing and circulation, check glucose, look for injury and record an ECG", claims: ["CVP-BLK-020"] },
    ],
    firstLine: [
      { action: "Uncomplicated reflex syncope: explain the mechanism, avoid triggers, lie down at the warning, use counter-pressure manoeuvres, keep well hydrated; no specialist referral needed", claims: ["CVP-BLK-001"] },
      { action: "Orthostatic hypotension: review and stop or reduce causative medicines, correct volume loss, advise rising slowly", claims: ["CVP-BLK-001"] },
    ],
    definitive: [
      { action: "Treat the cause found by specialists: pacing for heart block, ablation or implantable defibrillator for selected tachyarrhythmias, valve treatment for aortic stenosis", claims: ["CVP-BLK-020"] },
      { action: "Suspected seizure: refer to a first-fit or neurology service", claims: ["CVP-BLK-001"] },
    ],
    escalation: [
      { action: "Any red flag (exertional, no prodrome, abnormal ECG, heart failure, murmur, palpitations, family history of young sudden death): urgent specialist cardiovascular assessment, usually within 24 hours", claims: ["CVP-BLK-001", "CVP-BLK-020"] },
      { action: "Advise about driving: the person must not drive until assessed, and DVLA rules depend on the cause", claims: ["CVP-BLK-001", "CVP-BLK-020"] },
    ],
  },
  reasoning: [
    { answer: "Consciousness needs steady cerebral blood flow, maintained by blood pressure and the baroreflex, and normal neuronal firing." },
    { answer: "A reflex, a fall in pressure on standing or a failing heart briefly cuts cerebral flow; in a seizure the flow is normal but the firing is not." },
    { answer: "Seconds of global hypoperfusion cause collapse; lying flat restores flow, so recovery is quick. Injury and, with cardiac causes, sudden death follow." },
    { answer: "Short loss of consciousness with full recovery; the prodrome, trigger, posture and recovery time point to the type." },
    { answer: "Most likely: reflex syncope, then orthostatic hypotension. Most dangerous: arrhythmia, aortic stenosis or hypertrophic cardiomyopathy, pulmonary embolism. Not syncope: seizure, hypoglycaemia, psychogenic attack." },
    { answer: "Exertional syncope, no warning, palpitations or chest pain, abnormal ECG, murmur, heart failure, or family history of young sudden death." },
    { answer: "History, lying and standing blood pressure and an ECG for all; reassure simple faints, remove orthostatic causes, refer red flags urgently." },
    { answer: "An abnormal ECG, a structural heart finding or a seizure history moves care to cardiology or neurology; driving advice depends on the cause." },
  ],
  twist: {
    change: "The same young woman fainted after standing for an hour in a hot church, felt sick, sweaty and grey beforehand, came round in seconds, and has a normal ECG and no family history.",
    consequence: "This is uncomplicated reflex syncope: explanation, trigger avoidance and counter-pressure advice, with no urgent cardiology referral needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person who faints usually recovers within seconds of falling to the ground.",
      prompt: "What does lying flat do to cerebral perfusion?",
      keyPoints: ["Syncope is global cerebral hypoperfusion", "Reflex drop in heart rate and vascular tone", "Falling flat removes the gravitational gradient", "Venous return and cerebral flow are restored", "Recovery is rapid and complete"],
      model: "In syncope a reflex, postural or cardiac fall in blood pressure briefly drops cerebral flow below what autoregulation can protect. Once the person is horizontal, blood no longer has to be pumped up to the head, venous return improves and cerebral flow returns, so consciousness comes back within seconds without prolonged confusion.",
      rule: "Syncope: down, then quickly back.",
    },
    q2: {
      kind: "recognition",
      stem: "A 24-year-old footballer collapses mid-game with no warning and recovers in a minute. His father died suddenly at 35. His ECG shows left ventricular hypertrophy with deep T-wave inversion.",
      prompt: "What is the most dangerous likely cause, and what does he need?",
      keyPoints: ["Exertional syncope without prodrome", "Family history of young sudden death", "ECG shows hypertrophy", "Hypertrophic cardiomyopathy", "Urgent cardiology assessment; stop sport and driving meanwhile"],
      model: "Hypertrophic cardiomyopathy causing exertional syncope from outflow obstruction or ventricular arrhythmia. He needs urgent specialist cardiovascular assessment with echocardiography, and advice not to play sport or drive until assessed.",
      answerLabel: "Hypertrophic cardiomyopathy",
      rule: "Exertional syncope is cardiac until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old man was found on the floor after a blackout. His partner saw him stiffen and jerk for about two minutes; afterwards he was confused for 30 minutes and has bitten the side of his tongue.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Generalised epileptic seizure", why: "Correct. Prolonged jerking, a lateral tongue bite and long post-ictal confusion favour a seizure." },
        { text: "Vasovagal syncope", why: "Brief jerks can occur in syncope, but recovery is quick and clear.", errorType: "discrimination" },
        { text: "Orthostatic hypotension", why: "Recovery from postural syncope is rapid; there is no long confusion.", errorType: "discrimination" },
        { text: "Complete heart block", why: "Cardiac syncope recovers quickly once the rhythm resumes.", errorType: "discrimination" },
        { text: "Carotid sinus hypersensitivity", why: "A reflex syncope of older people triggered by neck pressure; recovery is quick.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Duration and recovery separate them: syncope recovers in seconds to a minute, a generalised seizure leaves minutes or more of confusion.",
      rule: "Long confusion afterwards: think seizure.",
    },
    q4: {
      kind: "investigation",
      stem: "A 70-year-old woman had a blackout at home. She is now well, with normal observations and examination.",
      lead: "Which investigation should every person with a blackout have?",
      options: [
        { text: "12-lead ECG", why: "Correct. Cheap, immediate and finds the dangerous electrical causes." },
        { text: "CT head", why: "Only for head injury or focal signs; it does not explain syncope.", errorType: "application" },
        { text: "EEG", why: "Not a first test; it can mislead and is reserved for suspected epilepsy after specialist review.", errorType: "sequencing" },
        { text: "Tilt-table test", why: "A specialist test for selected recurrent unexplained syncope.", errorType: "sequencing" },
        { text: "Carotid Doppler ultrasound", why: "Carotid stenosis does not cause global loss of consciousness.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "History, examination, lying and standing blood pressure and a 12-lead ECG form the initial assessment for everyone.",
      rule: "Every blackout gets an ECG.",
    },
    q5: {
      kind: "management",
      stem: "A 78-year-old man on doxazosin, ramipril and furosemide for hypertension and heart failure has light-headed falls on getting out of bed. His systolic pressure falls by 30 mmHg on standing. ECG is unchanged from previous.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Review and reduce the medicines that lower blood pressure, especially the alpha-blocker", why: "Correct. Medicines are the commonest treatable cause of orthostatic hypotension in older people." },
        { text: "Start fludrocortisone", why: "Considered only after reversible causes are dealt with, and fluid retention is a problem in heart failure.", errorType: "sequencing" },
        { text: "Refer for a permanent pacemaker", why: "No evidence of bradyarrhythmia; this is postural hypotension.", errorType: "mechanism" },
        { text: "Arrange an EEG", why: "Nothing suggests a seizure.", errorType: "application" },
        { text: "Reassure and discharge without changes", why: "Ignores a treatable cause and the risk of injury.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Treat orthostatic hypotension by removing its cause first, then non-drug measures, then specialist drug treatment if needed.",
      rule: "Postural drop: check the drug chart first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Consciousness needs a perfused, normally firing brain": { beginner: "The brain needs blood and normal signals" },
    "Reflex vasodilatation and slowing (vasovagal)": { beginner: "A reflex slows the heart and relaxes vessels" },
    "Blood pressure falls on standing (orthostatic)": { beginner: "Pressure drops on standing up" },
    "Arrhythmia or outflow obstruction cuts cardiac output": { beginner: "The heart's rhythm or a valve fails" },
    "Abnormal neuronal discharge (seizure)": { beginner: "A fit" },
    "Brief loss of consciousness with quick, full recovery": { beginner: "A short blackout, then back to normal" },
    "Exertional or warning-free collapse, palpitations, family history": { beginner: "Warning signs of a heart cause" },
    "12-lead ECG: block, long QT, pre-excitation, Brugada pattern": { beginner: "A heart tracing shows the problem" },
    "Injury, or sudden cardiac death": { beginner: "Injury, or the heart stopping" },
  },
  enquiry: {
    opening: "A faint looks like a failure of the body's defences, yet the same reflex appears in healthy, fit young people.",
    questions: [
      {
        question: "Why should a reflex exist that switches off the brain's blood supply?",
        status: "debated",
        answer: {
          beginner: "Nobody knows for sure. One idea is that fainting forces the body flat, which quickly helps blood reach the brain again.",
          student: "Explanations include a protective response that makes the person horizontal, a misfiring of a reflex that normally protects the heart when it is underfilled, and an evolutionary relic of freezing responses. None is proven.",
          advanced: "The trigger in orthostatic vasovagal syncope may be a vigorous contraction of an underfilled ventricle activating cardiac mechanoreceptors, but vasovagal syncope still occurs after cardiac transplantation, so other afferent pathways must contribute.",
        },
        discriminate: "Would people with denervated hearts still faint with the same triggers and the same blood pressure pattern?",
        limits: "Evolutionary explanations are hard to test, and the afferent pathway is not settled.",
        claims: ["CVP-BLK-010"],
      },
    ],
  },
  sources: [S.cksBlackouts, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-BLK-010", text: "Cerebral perfusion and the baroreflex; mechanisms of reflex, orthostatic and cardiac syncope; features separating syncope from seizure, including convulsive syncope; ECG abnormalities that point to arrhythmic syncope; complications of blackouts; and hypotheses about why vasovagal syncope exists. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-BLK-001", text: "Syncope is transient loss of consciousness from cerebral hypoperfusion with rapid onset, short duration and full spontaneous recovery; causes are reflex (vasovagal, situational, carotid sinus), orthostatic hypotension and cardiac, while seizures and psychogenic pseudosyncope cause non-syncopal blackouts. Up to a third remain unexplained. Assess vital signs, lying and standing blood pressure after at least 1 minute standing, glucose, cardiac and neurological examination, a detailed witness history, and a 12-lead ECG, with further tests by judgement; suggest video of future events. Advise on driving and work. Refer for suspected cardiac cause, carotid sinus syndrome or epilepsy. Reflex syncope and orthostatic hypotension: trigger avoidance, fluids, counter-pressure manoeuvres and drug review; for orthostatic hypotension also small frequent meals, fluid bolus, salt, head-up tilt sleeping and compression garments. Refer to a falls and syncope service or cardiology for unexplained syncope, diagnostic uncertainty, high-risk vasovagal syncope, short or absent prodrome, or persistent orthostatic hypotension.", source: "nice-cks-blackouts-syncope", locator: "Summary", review: "unreviewed" },
    { id: "CVP-BLK-020", text: "Exertional collapse, ECG abnormality and family history of young sudden death as urgent red flags; ambulatory ECG; specialist tests; pacing, ablation and defibrillators; DVLA rules by cause. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
