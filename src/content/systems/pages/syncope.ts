import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Syncope, including vasovagal (reflex), orthostatic and cardiac syncope. Teaching draft, not clinically reviewed.
 * Investigation and management points are general UK teaching and have not been checked against guidance.
 */
export const syncope: TopicPage = {
  slug: "syncope",
  vignette: {
    text:
      "A 19-year-old student is standing in a hot, crowded hall waiting to give blood. She feels sick and sweaty, her vision greys and sounds seem far away, and she slides to the floor. Friends say she was very pale and her arms twitched a few times. She comes round within half a minute, knows where she is straight away and feels washed out for the rest of the afternoon. Her examination and 12-lead ECG are normal.",
    question: "What happened to her circulation in the seconds before she fell, and why did lying on the floor end the episode?",
    reveal:
      "Vasovagal syncope. A reflex triggered by prolonged standing, heat and the sight of needles suddenly withdrew sympathetic tone and increased vagal tone, so her vessels dilated and her heart slowed. Blood pressure fell, the brain was briefly under-perfused and she lost consciousness. Lying flat restored blood flow to the brain. The warning symptoms, the trigger, the quick recovery and a normal ECG make a cardiac cause unlikely.",
  },
  summary: {
    beginner:
      "Syncope is the medical word for a faint: a brief blackout because the brain is short of blood for a few seconds, followed by a quick and complete recovery. Most faints are harmless reflexes set off by standing, heat, pain or fear. Some are caused by blood pressure dropping on standing up. A few are caused by a heart problem, and those are the ones doctors must not miss.",
    student:
      "Syncope is transient loss of consciousness (TLoC) due to global cerebral hypoperfusion, with rapid onset, short duration and spontaneous complete recovery. Three groups: reflex syncope (vasovagal, situational such as cough or micturition, carotid sinus syndrome), orthostatic hypotension (drugs, volume depletion, autonomic failure) and cardiac syncope (bradyarrhythmia or tachyarrhythmia; structural disease such as aortic stenosis, hypertrophic cardiomyopathy or pulmonary embolism). Every patient needs a history with a witness account, examination, lying and standing blood pressure and a 12-lead ECG. Red flags for a cardiac cause: syncope on exertion or lying down, no prodrome, palpitations beforehand, a murmur, heart failure, an abnormal ECG, or a family history of sudden cardiac death under 40. Reflex syncope is managed with explanation and trigger avoidance; cardiac syncope needs urgent specialist assessment.",
    advanced:
      "The distinction that matters is prognostic: reflex syncope carries no excess mortality, whereas cardiac syncope predicts sudden death. Brief myoclonic jerks and incontinence occur in syncope and do not establish epilepsy; a lateral tongue bite and prolonged post-ictal confusion are more discriminating. In older people the mechanisms overlap, amnesia for loss of consciousness is common, and syncope often presents as an unexplained fall.",
  },
  normal: {
    beginner: "The brain needs a constant flow of blood. When you stand, gravity pulls blood into the legs, and the body instantly tightens the vessels and speeds the heart to keep blood reaching the head.",
    student:
      "On standing, several hundred millilitres of blood pool in the legs and venous return falls. Baroreceptors in the carotid sinus and aortic arch sense the drop and increase sympathetic and reduce vagal outflow, raising heart rate and vascular resistance within seconds. Cerebral autoregulation keeps brain blood flow constant across a range of pressures.",
    advanced: "Consciousness is lost after roughly 6 to 8 seconds without cerebral blood flow, which is why a brief pause or pressure drop is enough.",
  },
  keyPoints: [
    "Syncope: brief loss of consciousness from cerebral hypoperfusion with rapid, complete recovery.",
    "Three groups: reflex, orthostatic and cardiac.",
    "Everyone gets a history, a witness account, lying and standing blood pressure and a 12-lead ECG.",
    "Exertional syncope, syncope without warning, or an abnormal ECG suggests a cardiac cause.",
    "Brief jerks are common in a faint; prolonged confusion afterwards suggests a seizure.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Reflex trigger, postural drop or cardiac event",
      why: {
        beginner: "A faint reflex set off by standing, heat, pain or fear; a fall in pressure on standing up; or a heart that suddenly pumps too slowly, too fast or against a blockage.",
        student: "Reflex: inappropriate vasodilatation and bradycardia. Orthostatic: failure of vasoconstriction or low volume. Cardiac: arrhythmia or obstruction to output.",
      },
      claims: ["CV-SYN-010"],
    },
    {
      id: "bp",
      kind: "process",
      label: "Blood pressure or cardiac output falls abruptly",
      from: [{ id: "trigger", verb: "suddenly causes", type: "causes" }],
      why: {
        beginner: "Either the vessels open too wide, the heart slows or stops for a few seconds, or it cannot push enough blood out.",
        student: "Systemic pressure is cardiac output multiplied by vascular resistance. Reflex syncope lowers both; arrhythmia lowers output; obstructive lesions cap output so pressure falls when exercise dilates muscle vessels.",
      },
      claims: ["CV-SYN-010"],
    },
    {
      id: "prodrome",
      kind: "symptom",
      label: "Warning: nausea, sweating, greying vision",
      from: [{ id: "bp", verb: "when gradual is first felt as", type: "causes" }],
      predict: "A reflex faint builds over seconds to minutes; a heart that stops does not. Which type is more likely to give a warning?",
      why: {
        beginner: "In a simple faint there are usually a few seconds of feeling sick, hot, sweaty and light-headed, with vision dimming.",
        student: "Autonomic activation and retinal hypoperfusion give the prodrome of reflex and orthostatic syncope. Arrhythmic syncope is often abrupt with no warning, or preceded by palpitations.",
      },
      claims: ["CV-SYN-010"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Global cerebral hypoperfusion",
      from: [{ id: "bp", verb: "below the limit of autoregulation causes", type: "causes" }],
      why: "Once perfusion pressure falls below what autoregulation can compensate for, the whole cortex and brainstem reticular system are under-perfused.",
      claims: ["CV-SYN-010"],
    },
    {
      id: "loc",
      kind: "symptom",
      label: "Brief loss of consciousness and collapse",
      from: [{ id: "brain", verb: "within seconds causes", type: "causes" }],
      why: {
        beginner: "The person blacks out and falls. They are pale and floppy, and may twitch briefly.",
        student: "Loss of postural tone, pallor, and sometimes brief myoclonic jerks or incontinence. Duration is usually under a minute or two.",
      },
      claims: ["CV-SYN-010"],
    },
    {
      id: "recover",
      kind: "compensation",
      label: "Lying flat restores brain blood flow",
      from: [{ id: "loc", verb: "puts the body horizontal, so", type: "compensates" }],
      why: {
        beginner: "Once flat, blood no longer has to climb against gravity, so the brain gets its supply back and the person wakes quickly and clear-headed.",
        student: "Removing the gravitational gradient restores cerebral perfusion. Rapid, complete recovery without prolonged confusion is a defining feature. Propping a fainting person upright prolongs the episode.",
      },
      claims: ["CV-SYN-010"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "ECG and postural blood pressure show the cause",
      from: [{ id: "trigger", verb: "may be revealed by", type: "reveals" }],
      why: {
        beginner: "A heart tracing can show rhythm or wiring problems, and blood pressure taken lying then standing can show a drop.",
        student: "ECG: heart block, long or short QT interval, pre-excitation, Brugada pattern, ventricular hypertrophy, pathological Q waves. Orthostatic hypotension: a sustained fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing.",
      },
      claims: ["CV-SYN-001"],
    },
    {
      id: "injury",
      kind: "complication",
      label: "Injury from falls",
      from: [{ id: "loc", verb: "can result in", type: "risk" }],
      why: "Head injury and fractures, especially in older people and when there is no warning. Risk at work and when driving must be considered.",
      claims: ["CV-SYN-010"],
    },
    {
      id: "scd",
      kind: "complication",
      label: "Sudden cardiac death in cardiac syncope",
      from: [{ id: "trigger", verb: "if a cardiac cause is missed risks", type: "risk" }],
      why: "A self-terminating ventricular arrhythmia or a pause that causes syncope may next time not terminate. This is why cardiac red flags need urgent assessment.",
      claims: ["CV-SYN-010"],
    },
  ],
  mindMap: [
    { label: "Reflex", items: ["Vasovagal", "Situational: cough, micturition, swallowing", "Carotid sinus syndrome"] },
    { label: "Orthostatic", items: ["Antihypertensives and diuretics", "Dehydration or blood loss", "Autonomic failure: diabetes, Parkinson's disease", "Alcohol"] },
    { label: "Cardiac arrhythmia", items: ["Complete heart block", "Sick sinus syndrome", "Ventricular tachycardia", "Long QT syndrome", "Brugada syndrome", "Supraventricular tachycardia"] },
    { label: "Cardiac structural", items: ["Aortic stenosis", "Hypertrophic cardiomyopathy", "Pulmonary embolism", "Myocardial infarction", "Atrial myxoma"] },
    { label: "Not syncope", items: ["Epileptic seizure", "Hypoglycaemia", "Functional (dissociative) attacks", "Vertebrobasilar ischaemia", "Intoxication"] },
    { label: "Red flags", items: ["On exertion", "Lying down", "No warning", "Palpitations before", "Abnormal ECG", "Murmur or heart failure", "Family history of sudden death"] },
  ],
  presentation: {
    symptoms: [
      { text: "Blackout with rapid full recovery", node: "loc", presents: ["blackouts-and-faints", "decreased-loss-of-consciousness"] },
      { text: "Nausea, sweating, warmth, light-headedness and dimming vision beforehand", node: "prodrome", presents: ["dizziness"] },
      { text: "Light-headedness on standing up, worse in the morning or after meals", node: "bp" },
      { text: "Palpitations or chest pain before collapse", node: "trigger", presents: ["palpitations"] },
      { text: "Unexplained fall in an older person", node: "injury", presents: ["falls"] },
    ],
    signs: [
      { text: "Pallor and brief limb jerks during the episode (from a witness)", node: "loc" },
      { text: "Postural drop in blood pressure", node: "ecg", presents: ["low-blood-pressure"] },
      { text: "Ejection systolic murmur, slow-rising pulse, or signs of heart failure", node: "trigger", presents: ["heart-murmurs"] },
      { text: "Slow or irregular pulse", node: "trigger" },
      { text: "Injuries from the fall", node: "injury" },
    ],
    labs: [
      { text: "12-lead ECG: conduction block, abnormal QT interval, pre-excitation, hypertrophy", node: "ecg", claims: ["CV-SYN-001"] },
      { text: "Capillary glucose to exclude hypoglycaemia", node: "trigger" },
      { text: "Haemoglobin if blood loss or anaemia is suspected", node: "bp" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from the patient and a witness: before, during and after",
        shows: {
          beginner: "What the person was doing, what warning they had, what onlookers saw and how quickly they recovered usually gives the answer.",
          student: "Posture, trigger, prodrome, colour, movements, duration, recovery time, tongue biting, injury, medicines and family history separate reflex, orthostatic, cardiac and epileptic causes.",
        },
        node: "prodrome",
        claims: ["CV-SYN-001"],
      },
      { test: "Examination with lying and standing blood pressure", shows: "Orthostatic hypotension, murmurs, heart failure, pulse rate and rhythm.", node: "ecg", claims: ["CV-SYN-001", "CV-SYN-020"] },
      { test: "12-lead ECG in every patient; capillary glucose", shows: "Evidence of arrhythmia or structural heart disease.", node: "ecg", claims: ["CV-SYN-001"] },
    ],
    confirmatory: [
      { test: "Ambulatory ECG, chosen by how often episodes happen (24-hour to event recorder)", shows: "Rhythm at the time of symptoms.", node: "trigger", claims: ["CV-SYN-001"] },
      { test: "Echocardiography when structural heart disease is suspected", shows: "Aortic stenosis, hypertrophic cardiomyopathy, impaired ventricular function.", node: "trigger", claims: ["CV-SYN-020"] },
    ],
    definitive: [
      { test: "Implantable loop recorder for infrequent unexplained syncope", shows: "Captures the rhythm during a rare event over months to years.", node: "trigger", claims: ["CV-SYN-001"] },
      { test: "Carotid sinus massage first line for unexplained syncope at 60 or over; tilt testing only in selected recurrent vasovagal syncope, never before ambulatory ECG", shows: "Reproduces reflex syncope or carotid sinus hypersensitivity.", node: "bp", claims: ["CV-SYN-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "During a faint: lay the person flat and raise the legs; check airway, breathing, pulse and glucose", claims: ["CV-SYN-020"] },
      { action: "Any red flag for a cardiac cause: urgent specialist cardiovascular assessment, with the referral prioritised within 24 hours, with cardiac monitoring if there are ECG abnormalities or ongoing symptoms", claims: ["CV-SYN-001"] },
    ],
    firstLine: [
      { action: "Uncomplicated vasovagal syncope with a normal ECG: explain the mechanism and reassure, avoid triggers, keep hydrated, sit or lie down at the first warning and use physical counter-pressure manoeuvres such as leg crossing and hand gripping", claims: ["CV-SYN-001"] },
      { action: "Orthostatic hypotension: review and reduce causative medicines, correct volume depletion, advise standing up slowly; compression hosiery may help", claims: ["CV-SYN-001", "CV-SYN-020"] },
      { action: "Advise on driving and work in line with DVLA rules, and tell the patient they must not drive while awaiting assessment of unexplained blackouts", claims: ["CV-SYN-001"] },
    ],
    definitive: [
      { action: "Bradyarrhythmia such as complete heart block or sick sinus syndrome: permanent pacemaker", claims: ["CV-SYN-020"] },
      { action: "Ventricular arrhythmia or high-risk inherited condition: implantable cardioverter defibrillator and treatment of the underlying disease", claims: ["CV-SYN-020"] },
      { action: "Structural cause: treat it, for example valve replacement for severe aortic stenosis", claims: ["CV-SYN-020"] },
    ],
    escalation: [
      { action: "Persistent orthostatic hypotension despite these measures: specialist review; fludrocortisone or midodrine may be used", claims: ["CV-SYN-020"] },
      { action: "Features suggesting epilepsy: refer for specialist neurological assessment", claims: ["CV-SYN-001"] },
    ],
  },
  reasoning: [
    { answer: "Baroreflexes and autoregulation keep blood flowing to the brain despite gravity and changing demand." },
    { answer: "A reflex, a failure of postural control or a cardiac event drops blood pressure or output suddenly." },
    { answer: "The brain is globally under-perfused for a few seconds, consciousness and tone are lost, and falling flat restores flow." },
    { answer: "A brief blackout, often with a warning and a trigger, pallor, and rapid complete recovery." },
    { answer: "Epileptic seizure, hypoglycaemia, functional attacks, falls without loss of consciousness, intoxication, and posterior circulation ischaemia." },
    { answer: "Syncope on exertion or lying down, no warning, preceding palpitations or chest pain, a murmur, heart failure, an abnormal ECG or a family history of sudden death under 40." },
    { answer: "Classify from the history, examination, postural pressures and ECG; reassure reflex syncope, correct orthostatic causes, and investigate and treat cardiac causes urgently." },
    { answer: "An abnormal ECG or structural heart disease overrides a benign-sounding story; a bitten tongue and prolonged confusion redirect to neurology." },
  ],
  twist: {
    change: "A 17-year-old collapses without warning while sprinting during a football match. His uncle died suddenly at 32, and his ECG shows deep T wave inversion with large voltages.",
    consequence: "Exertional syncope with a family history and an abnormal ECG is cardiac until proven otherwise, here suggesting hypertrophic cardiomyopathy. He needs urgent cardiology assessment and must stop competitive sport until assessed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a vasovagal reflex produces loss of consciousness, and why the person recovers within seconds of falling.",
      prompt: "Follow the changes in autonomic tone, blood pressure and brain blood flow.",
      keyPoints: ["Trigger such as standing, heat, pain or emotion", "Sympathetic withdrawal (vasodilatation) and vagal surge (bradycardia)", "Blood pressure and cerebral perfusion fall", "Horizontal posture restores cerebral blood flow"],
      model: "A trigger activates a reflex that withdraws sympathetic tone and increases vagal tone. Vessels dilate and the heart slows, so blood pressure falls below the level that cerebral autoregulation can compensate for. Global hypoperfusion causes loss of consciousness and postural tone. Once the person is flat, blood no longer has to be pumped uphill to the brain, perfusion returns and consciousness is restored quickly.",
      rule: "Faint: vessels open, heart slows, brain dims, floor fixes.",
    },
    q2: {
      kind: "recognition",
      stem: "An 80-year-old man blacks out for a few seconds while sitting watching television. There was no warning. He was pale, then flushed as he came round, and was fully alert at once. His pulse is 36 per minute and regular.",
      prompt: "What is the most likely cause?",
      keyPoints: ["Syncope while seated", "No prodrome", "Pallor then flushing", "Slow regular pulse"],
      model: "A Stokes-Adams attack from complete heart block. Abrupt syncope at rest with no warning, pallor during the pause and flushing on recovery, with a slow regular pulse, points to intermittent ventricular standstill. He needs an ECG, monitoring and a permanent pacemaker.",
      answerLabel: "Complete heart block (Stokes-Adams attack)",
      rule: "No warning, not standing: think arrhythmia.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old woman attends after her first blackout. She has now fully recovered.",
      lead: "Which investigation should every patient with a blackout have?",
      options: [
        { text: "12-lead ECG", why: "Correct. A cheap, immediate screen for arrhythmic and structural cardiac causes." },
        { text: "CT head", why: "Indicated for head injury or focal neurology, not routinely for syncope.", errorType: "application" },
        { text: "Electroencephalogram", why: "Not a screening test for blackouts and can mislead when the history suggests syncope.", errorType: "application" },
        { text: "Carotid Doppler ultrasound", why: "Carotid stenosis causes focal deficits, not global loss of consciousness.", errorType: "mechanism" },
        { text: "Tilt table test", why: "A specialist test for selected patients, not a first-line investigation.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "History, examination, postural blood pressure and a 12-lead ECG are the core assessment.",
      rule: "Every blackout gets an ECG.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 24-year-old man is found on the floor. A witness saw him stiffen, then jerk all four limbs for about two minutes. He has bitten the side of his tongue and is drowsy and confused for 30 minutes afterwards.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Generalised tonic-clonic seizure", why: "Correct. A lateral tongue bite, prolonged rhythmic jerking and prolonged post-ictal confusion all favour a seizure." },
        { text: "Vasovagal syncope", why: "Jerks are brief and recovery is quick and clear-headed.", errorType: "discrimination" },
        { text: "Orthostatic hypotension", why: "Occurs on standing with rapid recovery on lying down.", errorType: "discrimination" },
        { text: "Complete heart block", why: "Abrupt, brief collapse with immediate recovery.", errorType: "discrimination" },
        { text: "Hyperventilation", why: "Causes tingling and light-headedness, rarely loss of consciousness with a tongue bite.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "What happens after the event is the best discriminator: syncope recovers in seconds, seizures leave confusion.",
      rule: "Slow recovery and a bitten tongue: seizure.",
    },
    q5: {
      kind: "management",
      stem: "A 76-year-old woman has had three episodes of light-headedness and one brief blackout, all within a minute of getting out of bed. She takes ramipril, amlodipine, bendroflumethiazide and tamsulosin. Blood pressure is 138/80 mmHg lying and 104/66 mmHg after one minute of standing. Her ECG is normal.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Review and reduce her blood pressure-lowering medicines", why: "Correct. She has orthostatic hypotension and is taking several medicines that cause it." },
        { text: "Permanent pacemaker", why: "There is no evidence of bradyarrhythmia.", errorType: "application" },
        { text: "Start fludrocortisone", why: "Considered only after removing causes and trying simple measures.", errorType: "sequencing" },
        { text: "Add a beta-blocker", why: "Would further impair the response to standing.", errorType: "mechanism" },
        { text: "Reassure that this is a simple faint and discharge", why: "The postural drop is measurable and has a treatable cause; falls risk is high.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A systolic fall of more than 20 mmHg on standing with symptoms confirms orthostatic hypotension; medicines are the commonest reversible cause in older people.",
      rule: "Postural drop: look at the drug chart first.",
    },
  },
  levels: {
    "Reflex trigger, postural drop or cardiac event": { beginner: "A faint reflex, standing up or a heart problem" },
    "Blood pressure or cardiac output falls abruptly": { beginner: "Blood pressure suddenly drops" },
    "Warning: nausea, sweating, greying vision": { beginner: "Feeling sick, sweaty and dim-sighted" },
    "Global cerebral hypoperfusion": { beginner: "The brain runs short of blood" },
    "Brief loss of consciousness and collapse": { beginner: "A short blackout and fall" },
    "Lying flat restores brain blood flow": { beginner: "Lying flat brings the blood back" },
    "ECG and postural blood pressure show the cause": { beginner: "A heart tracing and standing blood pressure find the cause" },
    "Injury from falls": { beginner: "Getting hurt in the fall" },
    "Sudden cardiac death in cardiac syncope": { beginner: "A heart cause can be fatal if missed" },
  },
  enquiry: {
    opening: "A reflex that makes a healthy person lose consciousness seems an odd thing to have evolved.",
    questions: [
      {
        question: "Why does the vasovagal reflex exist at all?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. One idea is that slowing the heart and dropping to the ground once helped animals survive bleeding or danger, but this has not been proved.",
          student: "The reflex is common in healthy people, which suggests it is a normal response and not a disease. Hypotheses include a protective response that reduces blood loss or cardiac work during haemorrhage, and a relative of the freezing or feigned-death response seen in other animals. None has been established.",
          advanced: "The afferent trigger is also uncertain: the older explanation of an under-filled, vigorously contracting ventricle activating mechanoreceptors does not account for vasovagal syncope after heart transplantation, where the ventricle is denervated. Central pathways linking emotion to autonomic outflow are likely to be involved.",
        },
        discriminate: "If ventricular mechanoreceptors were essential, people with denervated hearts should not have vasovagal syncope.",
        limits: "Evolutionary explanations cannot be tested directly, and tilt-induced syncope may not reproduce emotional fainting.",
        claims: ["CV-SYN-010"],
      },
    ],
  },
  sources: [S.cg109, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-SYN-010", text: "Definition of syncope as transient global cerebral hypoperfusion, the baroreflex response to standing, mechanisms of reflex, orthostatic and cardiac syncope, prodromal symptoms, myoclonic jerks in syncope, features separating syncope from seizure, Stokes-Adams attacks, prognosis of cardiac syncope, and hypotheses about the vasovagal reflex. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-SYN-001", text: "NICE CG109: record history, witness accounts and family history; 12-lead ECG with automated interpretation, treating conduction abnormality, long or short QT, ST or T wave changes as red flags. Refer urgently for cardiovascular assessment, prioritised within 24 hours, with an ECG abnormality, heart failure, TLoC on exertion, family history of sudden cardiac death under 40 or inherited cardiac condition, new breathlessness or a heart murmur; consider the same for people over 65 with TLoC without prodrome. Diagnose uncomplicated faint or situational syncope from the initial assessment, with explanation and trigger advice and no further immediate management. Refer features strongly suggesting epilepsy (bitten tongue, head turning, amnesia for witnessed behaviour, unusual posturing, prolonged jerking) to be seen within 2 weeks. Ambulatory ECG chosen by event frequency (Holter, external event recorder, implantable loop recorder), not tilt testing first; carotid sinus massage first line at 60 or over with unexplained syncope. Advise on DVLA rules at first presentation and no driving while awaiting specialist assessment.", source: "nice-cg109", locator: "Recommendations 1.1.2.1 to 1.1.2.3, 1.1.4.2 to 1.1.4.5, 1.2.2.1, 1.2.3.1, 1.3.2.4 to 1.3.2.9, 1.5.2.1, 1.5.2.2, 1.5.4.1", review: "unreviewed" },
    { id: "CV-SYN-020", text: "Orthostatic hypotension definition and treatment (medicine review, fluids, hosiery, fludrocortisone or midodrine); glucose testing; first aid for a faint; echocardiography; pacing, ICD and valve treatment of specific causes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
