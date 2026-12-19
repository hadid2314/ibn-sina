import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Palpitations (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 */
export const palpitations: TopicPage = {
  slug: "palpitations",
  vignette: {
    text:
      "A 27-year-old woman describes sudden attacks of a fast, regular pounding in her chest that start and stop abruptly, like a switch. They last 10 to 40 minutes and sometimes stop when she bends down and holds her breath. She is well between attacks, drinks little caffeine and has no family history of sudden death. Her resting ECG today is normal.",
    question: "What is most likely causing the attacks, and how would you capture and treat one?",
    reveal:
      "An abrupt-onset, abrupt-offset regular fast heartbeat that stops with breath-holding and straining suggests a re-entrant supraventricular tachycardia (SVT). An extra electrical circuit near the atrioventricular (AV) node lets an impulse loop round and round. Capture an attack on an ECG (a 12-lead ECG during symptoms or an ambulatory monitor); stop an episode with vagal manoeuvres and, if they fail, intravenous adenosine. Refer to cardiology, where catheter ablation can cure it.",
  },
  summary: {
    beginner:
      "Palpitations means being aware of your own heartbeat: fast, pounding, fluttering or missing a beat. Most are harmless extra beats or a normal fast beat from worry, caffeine or fever. Some come from a heart rhythm problem. The key is to record the heart during symptoms and to look for warning signs such as fainting, chest pain or a family history of sudden death.",
    student:
      "Palpitations: awareness of the heartbeat. Causes: ectopic beats (atrial or ventricular), sinus tachycardia (anxiety, exercise, anaemia, fever, thyrotoxicosis, pregnancy, caffeine, drugs such as salbutamol), atrial arrhythmias (atrial fibrillation (AF), flutter, re-entrant SVT including AV nodal re-entry (AVNRT) and accessory pathways such as Wolff-Parkinson-White (WPW)), ventricular tachycardia (VT), and bradyarrhythmias felt as pauses. History: onset and offset, regular or irregular (ask them to tap it), duration, triggers, associated syncope, chest pain or breathlessness. Red flags: syncope, exertional palpitations, structural heart disease, family history of sudden cardiac death in a young relative. Tests: 12-lead ECG, bloods (FBC, U&E, magnesium, calcium, thyroid function), ambulatory ECG matched to frequency, echocardiogram.",
    advanced:
      "Symptom-rhythm correlation is weak: many people with documented AF feel nothing, and many with palpitations are in sinus rhythm when monitored. The resting ECG can show the substrate even between attacks: a delta wave and short PR (pre-excitation), a long or short QT, Brugada pattern, epsilon waves or deep T inversion in cardiomyopathy.",
  },
  normal: {
    beginner: "A small natural pacemaker at the top of the heart sets a steady beat that you normally do not notice.",
    student:
      "The sinoatrial (SA) node fires at about 60 to 100 per minute; the impulse spreads through the atria, is delayed at the AV node, then passes rapidly down the His-Purkinje system. Autonomic tone sets the rate. The heartbeat is usually not perceived at rest.",
    advanced: "The AV node's slow conduction and long refractory period protect the ventricles from fast atrial rates; accessory pathways bypass this protection.",
  },
  keyPoints: [
    "Ask: fast or slow, regular or irregular, sudden or gradual onset, how long, what stops it.",
    "Red flags: syncope, palpitations on exertion, chest pain, known heart disease, family history of sudden death under 40.",
    "Get an ECG during symptoms; match the monitor to how often symptoms happen.",
    "Check FBC, U&E, magnesium, calcium and thyroid function.",
    "Unstable tachyarrhythmia (shock, syncope, ischaemia, heart failure): synchronised DC cardioversion.",
  ],
  mechanism: [
    {
      id: "sa",
      kind: "trigger",
      label: "Sinus node sets a regular beat that is not felt",
      why: {
        beginner: "The heart's natural pacemaker keeps a steady rhythm in the background.",
        student: "SA node depolarisation, AV nodal delay and His-Purkinje conduction; rate set by autonomic tone.",
      },
      claims: ["CVP-PAL-010"],
    },
    {
      id: "ectopic",
      kind: "process",
      label: "Ectopic beats: early beat, pause, strong beat",
      from: [{ id: "sa", verb: "is interrupted by", type: "causes" }],
      why: {
        beginner: "An extra early beat comes before the normal one, then there is a pause and a stronger beat.",
        student: "An atrial or ventricular focus fires early; the compensatory pause lets the ventricle overfill, so the next beat is forceful and felt as a thump.",
      },
      claims: ["CVP-PAL-010"],
    },
    {
      id: "sinus",
      kind: "process",
      label: "Sinus tachycardia driven from outside the heart",
      from: [{ id: "sa", verb: "is sped up by", type: "causes" }],
      predict: "Her heart rate is 120 and regular, rising gradually and settling slowly. Where would you look for the cause: in the heart or outside it?",
      why: {
        beginner: "The pacemaker itself speeds up because of worry, fever, low blood count, an overactive thyroid or stimulants.",
        student: "Catecholamines, anxiety, exercise, fever, anaemia, hypovolaemia, thyrotoxicosis, pregnancy, caffeine, nicotine, salbutamol. Gradual onset and offset.",
      },
      claims: ["CVP-PAL-010"],
    },
    {
      id: "svt",
      kind: "process",
      label: "Atrial arrhythmia: re-entrant SVT, AF or flutter",
      from: [{ id: "sa", verb: "is overridden by", type: "causes" }],
      why: {
        beginner: "An extra electrical loop or chaotic activity in the top chambers takes over the beat.",
        student: "Re-entry around the AV node (AVNRT) or via an accessory pathway (AVRT, WPW) gives abrupt regular tachycardia; AF gives an irregularly irregular pulse, linked to age, hypertension, valve disease, alcohol and thyrotoxicosis.",
      },
      claims: ["CVP-PAL-010"],
    },
    {
      id: "vt",
      kind: "process",
      label: "Ventricular tachycardia from scarred or abnormal muscle",
      from: [{ id: "sa", verb: "is overridden by", type: "causes" }],
      why: {
        beginner: "A fast rhythm starts in the lower chambers, often in a damaged heart. This is dangerous.",
        student: "Re-entry around infarct scar, cardiomyopathy, or inherited channelopathies (long QT, Brugada); broad-complex tachycardia on ECG.",
      },
      claims: ["CVP-PAL-010"],
    },
    {
      id: "thump",
      kind: "symptom",
      label: "Missed or thumping beats at rest",
      from: [{ id: "ectopic", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Often noticed lying quietly in bed and usually harmless.",
        student: "Ectopics are common and often worse at rest, with caffeine, alcohol or stress; usually benign in a structurally normal heart.",
      },
      claims: ["CVP-PAL-010"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "ECG during symptoms names the rhythm",
      from: [
        { id: "svt", verb: "is identified by", type: "reveals" },
        { id: "vt", verb: "is identified by", type: "reveals" },
      ],
      why: {
        beginner: "A heart tracing taken during an attack shows exactly which rhythm it is.",
        student: "Narrow regular (SVT, flutter), narrow irregular (AF), broad complex (VT until proven otherwise). Between attacks look for pre-excitation, QT abnormality, Brugada pattern or old infarction.",
      },
      claims: ["CVP-PAL-010", "CVP-PAL-020"],
    },
    {
      id: "syncope",
      kind: "complication",
      label: "Syncope and sudden cardiac death",
      from: [{ id: "vt", verb: "can degenerate, causing", type: "risk" }],
      why: {
        beginner: "A very fast rhythm from the lower chambers can stop the heart pumping.",
        student: "VT can degenerate into ventricular fibrillation; AF over an accessory pathway can conduct so fast that it causes VF.",
      },
      claims: ["CVP-PAL-010"],
    },
    {
      id: "stroke",
      kind: "complication",
      label: "Stroke from atrial thrombus in AF",
      from: [{ id: "svt", verb: "in AF lets clot form, risking", type: "risk" }],
      why: {
        beginner: "When the top chambers quiver, blood can clot there and travel to the brain.",
        student: "Stasis in the left atrial appendage; risk estimated with CHA2DS2-VASc and reduced by anticoagulation.",
      },
      claims: ["CVP-PAL-010", "CVP-PAL-020"],
    },
  ],
  mindMap: [
    { label: "Cardiac rhythm", items: ["Atrial and ventricular ectopics", "AF and atrial flutter", "AVNRT, AVRT (WPW)", "Ventricular tachycardia", "Heart block (pauses)"] },
    { label: "Sinus tachycardia drivers", items: ["Anxiety and panic", "Fever, sepsis", "Anaemia", "Thyrotoxicosis", "Pregnancy", "Hypovolaemia"] },
    { label: "Drugs and substances", items: ["Caffeine", "Alcohol", "Nicotine", "Salbutamol", "Stimulant drugs", "QT-prolonging medicines"] },
    { label: "Red flags", items: ["Syncope", "Exertional palpitations", "Chest pain or breathlessness", "Structural heart disease", "Family history of sudden death under 40"] },
    { label: "Key tests", items: ["12-lead ECG", "FBC, U&E, Mg, Ca, TFT", "Ambulatory ECG or event recorder", "Echocardiogram"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden onset and offset of a fast regular heartbeat, stopped by vagal manoeuvres", node: "svt" },
      { text: "Irregular fast heartbeat with breathlessness or reduced exercise tolerance", node: "svt", presents: ["breathlessness"] },
      { text: "Missed or extra beats, worse at rest or with caffeine", node: "thump" },
      { text: "Palpitations with fainting, chest pain or on exertion: red flags", node: "vt", presents: ["blackouts-and-faints", "chest-pain"] },
      { text: "Anxiety, heat intolerance, weight loss, heavy periods or fever", node: "sinus", presents: ["feeling-anxious", "weight-loss", "fever"] },
    ],
    signs: [
      { text: "Pulse rate and rhythm: irregularly irregular in AF", node: "svt" },
      { text: "Pallor, tremor, goitre or fever point to an extracardiac driver", node: "sinus", presents: ["pallor-of-the-skin-and-conjunctiva", "tremor"] },
      { text: "Murmur or signs of heart failure: structural heart disease", node: "vt", presents: ["heart-murmurs"] },
      { text: "Hypotension, reduced consciousness or chest pain during the arrhythmia: unstable", node: "syncope", presents: ["low-blood-pressure"] },
    ],
    labs: [
      { text: "ECG: narrow regular, narrow irregular or broad complex", node: "ecg", claims: ["CVP-PAL-020"] },
      { text: "Low haemoglobin, suppressed TSH, low potassium or magnesium", node: "sinus" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "12-lead ECG, ideally during symptoms",
        shows: {
          beginner: "A tracing during an attack names the rhythm; one between attacks may show a hidden cause.",
          student: "Rhythm during symptoms; between attacks look for pre-excitation (short PR, delta wave), long QT, Brugada pattern, left ventricular hypertrophy or Q waves.",
        },
        node: "ecg",
        claims: ["CVP-PAL-001"],
      },
      { test: "FBC, U&E, magnesium, calcium, thyroid function; glucose", shows: "Anaemia, electrolyte disturbance and thyrotoxicosis as drivers or triggers.", node: "sinus", claims: ["CVP-PAL-001"] },
    ],
    confirmatory: [
      { test: "Ambulatory ECG matched to symptom frequency: 24 to 48 hour Holter for daily symptoms, event recorder or patch for less frequent ones, implantable loop recorder for rare ones", shows: "Symptom-rhythm correlation.", node: "ecg", claims: ["CVP-PAL-001", "CVP-PAL-020"] },
      { test: "Echocardiogram", shows: "Structural heart disease, valve disease, cardiomyopathy or impaired ventricular function.", node: "vt", claims: ["CVP-PAL-001"] },
    ],
    definitive: [
      { test: "Electrophysiology study (specialist)", shows: "Maps a re-entrant circuit or accessory pathway, usually with ablation in the same procedure.", node: "svt", claims: ["CVP-PAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "During an arrhythmia: ABCDE, monitored bed, IV access, 12-lead ECG; check for adverse features (shock, syncope, myocardial ischaemia, heart failure)", claims: ["CVP-PAL-020"] },
      { action: "Unstable tachyarrhythmia with adverse features: synchronised DC cardioversion under sedation or anaesthesia (resuscitation council algorithm)", claims: ["CVP-PAL-020"] },
    ],
    firstLine: [
      { action: "Stable regular narrow-complex tachycardia: vagal manoeuvres (modified Valsalva), then rapid IV adenosine with ECG recording if they fail", claims: ["CVP-PAL-020"] },
      { action: "AF: rate control (beta-blocker or rate-limiting calcium-channel blocker), assess stroke risk with CHA2DS2-VASc and bleeding risk, and anticoagulate when indicated", claims: ["CVP-PAL-020"] },
      { action: "Benign ectopics or sinus tachycardia: explain, treat the driver (anaemia, thyroid, fever), reduce caffeine and alcohol", claims: ["CVP-PAL-001"] },
    ],
    definitive: [
      { action: "Recurrent SVT or WPW: cardiology referral for catheter ablation", claims: ["CVP-PAL-020"] },
      { action: "AF: rhythm control (cardioversion, antiarrhythmic drugs or ablation) in selected patients", claims: ["CVP-PAL-020"] },
    ],
    escalation: [
      { action: "Broad-complex tachycardia, palpitations with syncope or exertion, pre-excitation or a family history of sudden death: urgent cardiology assessment; advise not to drive until assessed", claims: ["CVP-PAL-001"] },
    ],
  },
  reasoning: [
    { answer: "The sinus node sets a regular beat, filtered by the AV node; normally it is not felt." },
    { answer: "Early ectopic beats, an outside driver of sinus tachycardia, re-entrant circuits, chaotic atrial activity or a ventricular focus." },
    { answer: "Fast rates shorten filling time and drop output; AF risks stroke; VT risks VF and sudden death." },
    { answer: "Thumps or missed beats, fast regular pounding with abrupt onset, irregular racing, or palpitations with faintness." },
    { answer: "Most likely: ectopics, anxiety, sinus tachycardia from a driver, AF. Most dangerous: VT, AF with pre-excitation, inherited channelopathies, thyrotoxic crisis." },
    { answer: "Syncope, exertional onset, chest pain, structural heart disease, family history of sudden death, broad complexes on ECG." },
    { answer: "Capture the rhythm, treat the driver, stop the arrhythmia safely, then prevent recurrence and stroke." },
    { answer: "Adverse features mean cardioversion now; pre-excitation or a dangerous family history means urgent specialist review." },
  ],
  twist: {
    change: "Her resting ECG between attacks shows a short PR interval and a slurred upstroke to the QRS. Later she presents with an irregular, very fast broad-complex rhythm.",
    consequence: "This is pre-excited AF in Wolff-Parkinson-White. AV nodal blockers (adenosine, verapamil, digoxin, beta-blockers) can speed conduction down the accessory pathway and precipitate VF; she needs DC cardioversion if unstable or specialist-directed treatment, then ablation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with ectopic beats feels a 'missed beat followed by a thump'.",
      prompt: "What happens to ventricular filling after an early beat?",
      keyPoints: ["Early beat ejects little blood", "Compensatory pause follows", "Ventricle overfills during the pause", "Next beat is more forceful (Frank-Starling)"],
      model: "An ectopic beat arrives before the ventricle has filled, so it ejects little and may not be felt. A compensatory pause follows, during which the ventricle overfills. By the Frank-Starling mechanism the next beat is stronger and is felt as a thump.",
      rule: "Early beat, pause, thump.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old footballer has palpitations and blacked out during a match. His uncle died suddenly aged 32.",
      prompt: "Why is this worrying and what happens next?",
      keyPoints: ["Exertional symptoms", "Syncope", "Family history of sudden death under 40", "Possible cardiomyopathy or channelopathy", "Urgent cardiology assessment, stop competitive sport until assessed"],
      model: "Exertional syncope with palpitations and a family history of young sudden death suggests a dangerous ventricular arrhythmia from an inherited cardiomyopathy or channelopathy. He needs an ECG, echocardiogram and urgent cardiology assessment, and should avoid exertion and driving until assessed.",
      answerLabel: "Possible inherited arrhythmia",
      rule: "Exertion plus syncope plus family history: urgent cardiology.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 70-year-old has palpitations and breathlessness. Pulse 130, irregularly irregular. ECG: narrow complexes, no P waves.",
      lead: "What is the rhythm?",
      options: [
        { text: "Atrial fibrillation", why: "Correct. Irregularly irregular narrow-complex rhythm without P waves." },
        { text: "Atrial flutter with 2:1 block", why: "Usually regular at about 150 with sawtooth flutter waves.", errorType: "reading" },
        { text: "AV nodal re-entrant tachycardia", why: "Regular, often in younger people.", errorType: "discrimination" },
        { text: "Sinus tachycardia with ectopics", why: "P waves would be present before most beats.", errorType: "reading" },
        { text: "Ventricular tachycardia", why: "Broad complexes, usually regular.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Irregularly irregular plus absent P waves is AF. Next consider rate control and stroke risk.",
      rule: "Irregularly irregular, no P waves: AF.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old has brief palpitations about twice a month; her resting ECG and bloods are normal.",
      lead: "Which test is most likely to capture the rhythm?",
      options: [
        { text: "An event recorder or ambulatory patch worn for days to weeks", why: "Correct. Monitoring must last long enough to catch an infrequent episode." },
        { text: "24-hour Holter monitor", why: "Suits daily symptoms; very unlikely to catch an attack twice a month.", errorType: "application" },
        { text: "Exercise ECG", why: "Useful for exertional symptoms or ischaemia, not random brief attacks.", errorType: "application" },
        { text: "Repeat resting ECG", why: "She is asymptomatic at the time, so it will not show the rhythm during an attack.", errorType: "application" },
        { text: "Coronary angiography", why: "Does not record rhythm.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Match the length of monitoring to how often symptoms happen: Holter for daily, event recorder or patch for weekly to monthly, implantable loop recorder for rare episodes.",
      rule: "Monitor long enough to catch it.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old has a regular narrow-complex tachycardia at 190 per minute. BP 118/76, no chest pain, alert.",
      lead: "What is the first step?",
      options: [
        { text: "Vagal manoeuvres such as a modified Valsalva", why: "Correct. Stable regular narrow-complex tachycardia: vagal manoeuvres first." },
        { text: "Synchronised DC cardioversion", why: "For adverse features; she is stable.", errorType: "sequencing" },
        { text: "IV amiodarone", why: "Not first line for stable SVT.", errorType: "sequencing" },
        { text: "IV adenosine before any vagal manoeuvre", why: "Adenosine follows failed vagal manoeuvres.", errorType: "sequencing" },
        { text: "Oral bisoprolol and discharge", why: "Does not terminate the episode now.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Stable regular narrow-complex tachycardia: vagal manoeuvres, then IV adenosine with ECG recording; DC cardioversion only for adverse features.",
      rule: "Stable SVT: vagal, then adenosine.",
    },
  },
  levels: {
    "Sinus node sets a regular beat that is not felt": { beginner: "The heart's pacemaker keeps a quiet steady beat" },
    "Ectopic beats: early beat, pause, strong beat": { beginner: "Extra early beats" },
    "Sinus tachycardia driven from outside the heart": { beginner: "A normal fast beat from worry, fever or thyroid" },
    "Atrial arrhythmia: re-entrant SVT, AF or flutter": { beginner: "The top chambers take over the rhythm" },
    "Ventricular tachycardia from scarred or abnormal muscle": { beginner: "A fast rhythm from the lower chambers" },
    "Missed or thumping beats at rest": { beginner: "Skipped or thumping beats" },
    "ECG during symptoms names the rhythm": { beginner: "A tracing during an attack shows the rhythm" },
    "Syncope and sudden cardiac death": { beginner: "Fainting or the heart stopping" },
    "Stroke from atrial thrombus in AF": { beginner: "A clot can travel to the brain" },
  },
  enquiry: {
    opening: "Many people with atrial fibrillation feel nothing at all, while many who feel palpitations turn out to be in normal rhythm.",
    questions: [
      {
        question: "Why is the sensation of palpitations so poorly matched to what the heart is actually doing?",
        status: "emerging",
        answer: {
          beginner: "Feeling your heartbeat depends on the brain's attention as much as on the heart itself.",
          student: "Awareness of the heartbeat (interoception) varies between people and rises with anxiety and attention; a forceful beat after a pause is felt more than a fast but weak rhythm.",
          advanced: "Interoceptive accuracy differs between individuals and is linked to anxiety, but how it shapes symptom reporting in arrhythmia is incompletely understood, which is why rhythm must be documented rather than inferred.",
        },
        discriminate: "Comparing continuous ECG records with symptom diaries in the same people shows how often symptoms and rhythm coincide.",
        limits: "Studies of interoception use laboratory tasks that may not reflect everyday symptoms.",
        claims: ["CVP-PAL-010"],
      },
    ],
  },
  sources: [S.cksPalpitations, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-PAL-010", text: "Normal cardiac conduction; mechanism of ectopic beats and compensatory pause; causes of sinus tachycardia; re-entry in AVNRT and AVRT (WPW); AF substrates and atrial thrombus; VT from scar, cardiomyopathy and channelopathies; ECG patterns between attacks (pre-excitation, QT abnormalities, Brugada); red-flag features; weak symptom-rhythm correlation and interoception. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-PAL-001", text: "Causes of palpitations: arrhythmias, structural heart disease, anxiety, systemic causes (hyperthyroidism, menopause, pregnancy, fever, anaemia, hypovolaemia) and drugs (QT-prolonging medicines, alcohol, caffeine, nicotine, recreational drugs). Assess history including syncope and family history of sudden cardiac death under 40, examination and a 12-lead ECG ideally during an episode. Admit if current palpitations with VT or persistent SVT, haemodynamic instability, high-risk structural disease or a serious cause. Urgent cardiology referral for palpitations with associated symptoms, exertional palpitations, or a family history of sudden death under 40 or HCM. Routine referral when ambulatory monitoring is needed, for structural disease or hypertension, resting ECG abnormality, recurrent tachyarrhythmia, AF or flutter, or frequent ventricular ectopics. Primary care: blood tests, echocardiogram if murmur or structural disease suspected, lifestyle advice, reassurance when ECG and assessment are normal, and advice on driving and work.", source: "nice-cks-palpitations", locator: "Summary", review: "unreviewed" },
    { id: "CVP-PAL-020", text: "Ambulatory ECG device choice by symptom frequency; electrophysiology study; peri-arrest management with DC cardioversion and adenosine; AF rate control and anticoagulation; ablation for recurrent SVT or WPW. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
