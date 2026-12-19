import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bradyarrhythmias, including atrioventricular block. Teaching draft, not clinically reviewed. No guideline was
 * read for this page; the emergency sequence follows general UK resuscitation teaching and is flagged unchecked.
 */
export const bradyarrhythmias: TopicPage = {
  slug: "bradyarrhythmias",
  vignette: {
    text:
      "An 81-year-old man has fallen three times in a month. Each time he felt nothing beforehand, found himself on the floor and was fully alert within a minute. He takes no regular medicines. His pulse is 34 and regular, blood pressure 102/50 mmHg. The jugular venous pulse shows occasional very large waves, and the first heart sound varies in loudness. The ECG shows regular P waves at 80 per minute and regular broad QRS complexes at 34 per minute with no fixed relationship between them.",
    question: "Why does his pulse stay at 34 even though his atria are beating at 80?",
    reveal:
      "Complete (third-degree) atrioventricular block with Stokes-Adams attacks. No atrial impulse reaches the ventricles, which are driven by a slow escape rhythm arising below the block. When that escape rhythm pauses, the brain is briefly without flow and he drops without warning. He needs cardiac monitoring, a search for reversible causes, temporary support if he is compromised and a permanent pacemaker.",
  },
  summary: {
    beginner:
      "The heartbeat starts in a natural pacemaker at the top of the heart and passes through a junction box to the main pumping chambers. If the pacemaker fires too slowly, or the signal is delayed or blocked on the way, the heart beats slowly. Some people feel fine. Others are tired, dizzy or black out. If the cause cannot be removed, an artificial pacemaker keeps the rate up.",
    student:
      "Bradycardia is a heart rate below 60 per minute. Causes are sinus node disease or suppression (athletic training, sleep, beta-blockers, rate-limiting calcium-channel blockers, digoxin, hypothyroidism, hypothermia, raised intracranial pressure, inferior myocardial infarction) and atrioventricular (AV) block. First-degree: PR interval above 0.2 seconds, every P wave conducted. Second-degree Mobitz I (Wenckebach): PR lengthens until a beat is dropped. Mobitz II: constant PR with intermittent dropped beats. Third-degree: no relationship between P waves and QRS complexes. In an unwell patient look for adverse features (shock, syncope, myocardial ischaemia, heart failure): give atropine 500 micrograms intravenously, repeated if needed; if this fails, use transcutaneous pacing or an isoprenaline or adrenaline infusion and get expert help. Mobitz II and complete heart block need a permanent pacemaker.",
    advanced:
      "The level of block matters more than its degree. Block in the AV node (Mobitz I, narrow-complex complete block) is often vagal or ischaemic, has a reliable junctional escape and responds to atropine. Block in the His-Purkinje system (Mobitz II, broad-complex complete block) has a slow, unreliable ventricular escape and may not respond to atropine. In 2:1 block the two cannot be told apart from PR behaviour and the QRS width and clinical setting guide the judgement.",
  },
  normal: {
    beginner: "A cluster of cells in the right upper chamber sets the rhythm at about 60 to 100 beats a minute. The signal pauses briefly at the junction between upper and lower chambers and then spreads quickly through the pumping chambers.",
    student:
      "The sinoatrial node depolarises spontaneously, with its rate set by vagal and sympathetic tone. The AV node delays conduction, giving a PR interval of 0.12 to 0.2 seconds, before the His bundle and Purkinje fibres activate the ventricles.",
    advanced: "Subsidiary pacemakers exist in the AV junction and ventricle with progressively slower intrinsic rates, which is why the escape rate falls the lower the block.",
  },
  keyPoints: [
    "Check for adverse features: shock, syncope, myocardial ischaemia, heart failure.",
    "Atropine 500 micrograms intravenously is the first drug; pacing or a chronotrope infusion if it fails.",
    "Mobitz II and complete heart block risk asystole and need pacing.",
    "Always look for a reversible cause: medicines, hyperkalaemia, hypothyroidism, inferior infarction.",
    "A slow pulse in a fit, symptomless athlete is usually normal.",
    "Bradycardia with hypertension and reduced consciousness suggests raised intracranial pressure.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Fibrosis, ischaemia, medicines, high vagal tone, metabolic causes",
      why: {
        beginner: "The wiring wears out with age, loses its blood supply in a heart attack, or is slowed by medicines or body chemistry.",
        student: "Idiopathic fibrosis of the conducting system is the commonest cause of chronic block. Inferior infarction affects the AV node; rate-slowing medicines, hyperkalaemia, hypothyroidism and hypothermia depress both nodes.",
      },
      claims: ["CV-BRA-010"],
    },
    {
      id: "sinus",
      kind: "process",
      label: "Sinus node fires slowly or pauses",
      from: [{ id: "cause", verb: "depress the pacemaker, so the", type: "causes" }],
      why: {
        beginner: "The natural pacemaker sends signals too slowly or misses some.",
        student: "Sinus bradycardia, sinus pauses or sinoatrial exit block. In sick sinus syndrome these may alternate with atrial tachyarrhythmias.",
      },
      claims: ["CV-BRA-010"],
    },
    {
      id: "block",
      kind: "process",
      label: "Atrioventricular conduction delayed or blocked",
      from: [{ id: "cause", verb: "damage the junction, so", type: "causes" }],
      predict: "If no impulses cross from atria to ventricles, what keeps the ventricles beating, and how fast?",
      why: {
        beginner: "Signals from the top chambers reach the pumping chambers late, only some of the time, or not at all.",
        student: "First-degree delays every impulse; second-degree drops some; third-degree blocks all, leaving the ventricles to an escape rhythm from below the block.",
      },
      claims: ["CV-BRA-010"],
    },
    {
      id: "ecg",
      kind: "lab",
      label: "ECG: PR prolongation, dropped beats or AV dissociation",
      from: [
        { id: "block", verb: "is shown by", type: "reveals" },
        { id: "sinus", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "The heart tracing shows whether each signal from the top chambers gets through.",
        student: "Compare P waves with QRS complexes: is every P followed by a QRS, is the PR constant or lengthening, and are the escape complexes narrow or broad?",
      },
      claims: ["CV-BRA-010"],
    },
    {
      id: "output",
      kind: "process",
      label: "Cardiac output falls",
      from: [
        { id: "sinus", verb: "lowers the rate, so", type: "causes" },
        { id: "block", verb: "lowers the ventricular rate, so", type: "causes" },
      ],
      why: {
        beginner: "Fewer beats a minute means less blood pumped, unless each beat can push out more.",
        student: "Output is rate multiplied by stroke volume. A healthy ventricle raises stroke volume to compensate; a stiff or failing one cannot, and exercise capacity is limited because rate cannot rise.",
      },
      claims: ["CV-BRA-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Fatigue, dizziness, breathlessness, syncope",
      from: [{ id: "output", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The brain and muscles are short of blood, so the person is tired, light-headed or blacks out.",
        student: "Syncope from a pause is abrupt, without warning, with pallor and rapid recovery (Stokes-Adams attack). Persistent bradycardia gives fatigue and exertional breathlessness.",
      },
      claims: ["CV-BRA-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Slow pulse, cannon waves, variable first heart sound",
      from: [{ id: "block", verb: "when complete produces", type: "reveals" }],
      why: {
        beginner: "The pulse is slow. Now and then the top chamber squeezes against a closed valve and a big wave shows in the neck.",
        student: "In complete block atria and ventricles beat independently, so intermittent atrial contraction against a closed tricuspid valve gives cannon waves and the first heart sound varies.",
      },
      claims: ["CV-BRA-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Shock, heart failure and myocardial ischaemia",
      from: [{ id: "output", verb: "if severe leads to", type: "risk" }],
      why: {
        beginner: "If output falls too far, blood pressure drops and organs, including the heart itself, are starved.",
        student: "These, with syncope, are the adverse features that prompt immediate treatment.",
      },
      claims: ["CV-BRA-020"],
    },
    {
      id: "asystole",
      kind: "complication",
      label: "Ventricular standstill and cardiac arrest",
      from: [{ id: "block", verb: "below the AV node risks", type: "risk" }],
      why: {
        beginner: "If the back-up rhythm stops, the heart stops.",
        student: "Risk of asystole is highest with recent asystole, Mobitz II block, complete block with broad QRS and ventricular pauses longer than 3 seconds.",
      },
      claims: ["CV-BRA-020"],
    },
  ],
  mindMap: [
    { label: "Sinus node", items: ["Physiological (athlete, sleep)", "Sick sinus syndrome", "Vasovagal", "Raised intracranial pressure"] },
    { label: "AV block", items: ["First-degree", "Second-degree Mobitz I", "Second-degree Mobitz II", "Third-degree (complete)"] },
    { label: "Reversible causes", items: ["Beta-blocker", "Verapamil or diltiazem", "Digoxin", "Hyperkalaemia", "Hypothyroidism", "Hypothermia", "Inferior myocardial infarction"] },
    { label: "Adverse features", items: ["Shock", "Syncope", "Myocardial ischaemia", "Heart failure"] },
    { label: "Treatment", items: ["Atropine", "Transcutaneous pacing", "Isoprenaline or adrenaline infusion", "Transvenous pacing", "Permanent pacemaker"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden blackout without warning and with quick recovery", node: "symptoms", presents: ["blackouts-and-faints", "falls"], claims: ["CV-BRA-010"] },
      { text: "Dizziness or light-headedness", node: "symptoms", presents: ["dizziness"] },
      { text: "Tiredness and reduced exercise tolerance", node: "symptoms", presents: ["fatigue"] },
      { text: "Breathlessness on exertion", node: "output", presents: ["breathlessness"] },
      { text: "No symptoms: slow pulse or ECG finding noted by chance", node: "ecg", presents: ["incidental-findings"] },
    ],
    signs: [
      { text: "Pulse below 60 per minute, regular or with dropped beats", node: "signs", presents: ["palpitations"] },
      { text: "Cannon waves in the neck and variable first heart sound in complete block", node: "signs" },
      { text: "Hypotension, cool peripheries, confusion", node: "shock", presents: ["low-blood-pressure", "shock-presentation"] },
      { text: "Raised venous pressure and lung crackles", node: "shock" },
    ],
    labs: [
      { text: "12-lead ECG identifies the rhythm", node: "ecg", claims: ["CV-BRA-020"] },
      { text: "Potassium, thyroid function, digoxin level where relevant, troponin if ischaemia suspected", node: "cause", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "12-lead ECG and continuous cardiac monitoring",
        shows: {
          beginner: "Shows how slow the heart is and where the signal is being held up.",
          student: "Sinus bradycardia, pauses or the degree of AV block; QRS width suggests the level of block; ST changes suggest infarction.",
        },
        node: "ecg",
        claims: ["CV-BRA-020"],
      },
      { test: "Urea and electrolytes, thyroid function, glucose, calcium and magnesium, troponin; medicines review", shows: "Reversible causes, especially hyperkalaemia, hypothyroidism and rate-slowing medicines.", node: "cause", claims: ["CV-BRA-020"] },
    ],
    confirmatory: [
      { test: "Ambulatory ECG monitoring", shows: "Links intermittent symptoms to pauses or block when the resting ECG is normal. The duration of monitoring is matched to how often symptoms occur.", node: "ecg", claims: ["CV-BRA-020"] },
    ],
    definitive: [
      { test: "Echocardiography; implantable loop recorder for infrequent unexplained syncope", shows: "Structural heart disease, and a rhythm recording during a rare event.", node: "symptoms", claims: ["CV-BRA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess with the ABCDE approach, give oxygen if hypoxic, obtain intravenous access, monitor and record a 12-lead ECG", claims: ["CV-BRA-020"] },
      { action: "Adverse features present: atropine 500 micrograms intravenously, repeated every few minutes to a maximum of 3 mg", claims: ["CV-BRA-001"] },
    ],
    firstLine: [
      { action: "No response to atropine, or risk of asystole: transcutaneous pacing, or an isoprenaline or adrenaline infusion, while seeking expert help", detail: "Transcutaneous pacing is painful; give analgesia and sedation and confirm that each pacing spike produces a pulse.", claims: ["CV-BRA-001", "CV-BRA-020"] },
      { action: "Identify and treat reversible causes: stop or reduce rate-slowing medicines, treat hyperkalaemia, hypothyroidism, hypothermia and myocardial infarction", claims: ["CV-BRA-001", "CV-BRA-020"] },
    ],
    definitive: [
      { action: "Permanent pacemaker for symptomatic sinus node disease, Mobitz II block and complete heart block that is not due to a reversible cause", claims: ["CV-BRA-020"] },
      { action: "No adverse features and no risk of asystole: observe; symptomless sinus bradycardia, first-degree block and Mobitz I usually need no treatment", claims: ["CV-BRA-020"] },
    ],
    escalation: [
      { action: "Temporary transvenous pacing by a cardiologist as a bridge when external pacing or drugs are not holding the rate", claims: ["CV-BRA-001", "CV-BRA-020"] },
      { action: "After syncope, advise about driving restrictions; the patient must tell the licensing authority where required", claims: ["CV-BRA-020"] },
    ],
  },
  reasoning: [
    { answer: "The sinus node sets the rate and the AV node passes each impulse to the ventricles after a short delay." },
    { answer: "The sinus node slows or pauses, or AV conduction is delayed, intermittently blocked or completely blocked." },
    { answer: "Ventricular rate and output fall; a low, unreliable escape rhythm can stop altogether." },
    { answer: "Fatigue, dizziness, exertional breathlessness, abrupt syncope; a slow pulse; sometimes no symptoms at all." },
    { answer: "Vasovagal syncope, orthostatic hypotension, epilepsy, tachyarrhythmia, aortic stenosis; for a slow rate, athletic fitness and medicines." },
    { answer: "Shock, syncope, ischaemia or heart failure, and any rhythm with a high risk of asystole, need immediate treatment." },
    { answer: "Support the rate with atropine then pacing, remove reversible causes, and implant a pacemaker when the conduction disease is permanent." },
    { answer: "A reversible cause avoids a pacemaker; block below the AV node needs one even without symptoms; a fit symptomless athlete needs nothing." },
  ],
  twist: {
    change: "A 24-year-old rower has a resting pulse of 42 found at a routine check. He feels well, trains daily, and his ECG shows sinus bradycardia with first-degree AV block that disappears when he exercises.",
    consequence: "High resting vagal tone in an athlete, not conduction disease. The rate and conduction normalise on exertion and he has no symptoms, so no treatment or pacing is needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why Mobitz type II block is more dangerous than Mobitz type I.",
      prompt: "Where is the block in each, and what escape rhythm is available?",
      keyPoints: ["Mobitz I is usually in the AV node", "Mobitz II is usually in the His-Purkinje system", "Lower escape pacemakers are slower and less reliable", "Mobitz II progresses unpredictably to complete block and asystole"],
      model: "Mobitz I reflects fatigue of the AV node, is often vagal or due to reversible ischaemia, and if it progresses a junctional pacemaker gives a reasonable escape rate. Mobitz II reflects disease in the His-Purkinje system; it can progress suddenly to complete block, and the only escape is a slow, unreliable ventricular rhythm, so asystole is a real risk.",
      rule: "The lower the block, the worse the escape.",
    },
    q2: {
      kind: "recognition",
      stem: "An ECG shows a PR interval that lengthens over three beats, then a P wave with no QRS, and the cycle repeats. The QRS complexes are narrow.",
      prompt: "Name the rhythm and say whether it usually needs treatment.",
      keyPoints: ["Progressive PR lengthening", "Then a dropped beat", "Second-degree AV block, Mobitz I (Wenckebach)", "Usually benign if symptomless"],
      model: "Second-degree AV block, Mobitz type I (Wenckebach). It is usually benign, can be normal in sleep and in athletes, and needs treatment only if it causes symptoms or haemodynamic compromise.",
      answerLabel: "Mobitz type I (Wenckebach)",
      rule: "Longer, longer, drop: Wenckebach.",
    },
    q3: {
      kind: "management",
      stem: "A 70-year-old woman has a heart rate of 36, blood pressure 78/40 mmHg and is drowsy. The monitor shows sinus bradycardia. She has intravenous access and oxygen.",
      lead: "Which is the most appropriate immediate treatment?",
      options: [
        { text: "Atropine 500 micrograms intravenously", why: "Correct. First drug for bradycardia with adverse features." },
        { text: "Adenosine intravenously", why: "Slows AV conduction; used for supraventricular tachycardia.", errorType: "knowledge" },
        { text: "Amiodarone intravenously", why: "An anti-arrhythmic for tachyarrhythmias that would slow the heart further.", errorType: "mechanism" },
        { text: "Referral for a permanent pacemaker next week", why: "She is in shock now.", errorType: "sequencing" },
        { text: "Synchronised DC cardioversion", why: "For unstable tachyarrhythmia, not bradycardia.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Shock is an adverse feature: atropine first, then pacing or an infusion if no response.",
      rule: "Unstable bradycardia: atropine.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A man with complete heart block and broad QRS complexes remains hypotensive with a rate of 30 after repeated doses of atropine.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Transcutaneous pacing while calling for expert help", why: "Correct. Atropine often fails in block below the AV node." },
        { text: "Further atropine beyond the maximum dose", why: "No benefit beyond the maximum and delays effective treatment.", errorType: "threshold" },
        { text: "Intravenous beta-blocker", why: "Would slow the heart further.", errorType: "mechanism" },
        { text: "Wait for the 24-hour ECG result", why: "The diagnosis is already made and he is compromised.", errorType: "sequencing" },
        { text: "Carotid sinus massage", why: "Increases vagal tone and slows the heart.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Pacing, or an isoprenaline or adrenaline infusion, bridges to transvenous and then permanent pacing.",
      rule: "Atropine fails: pace.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 66-year-old man with an inferior myocardial infarction develops a heart rate of 44 with narrow QRS complexes and complete AV dissociation. Blood pressure is 118/70 mmHg and he feels well.",
      lead: "Which statement best describes this block?",
      options: [
        { text: "It is at the AV node, usually transient, and often resolves with reperfusion", why: "Correct. The AV nodal artery usually arises from the right coronary artery, and the junctional escape is reliable." },
        { text: "It is in the bundle branches and always needs a permanent pacemaker", why: "That describes block complicating a large anterior infarct.", errorType: "discrimination" },
        { text: "It is caused by hyperkalaemia until proven otherwise", why: "The setting points to ischaemia of the AV node.", errorType: "reading" },
        { text: "It is a normal finding", why: "Complete block is never normal, though here it may be temporary.", errorType: "knowledge" },
        { text: "It requires immediate atropine despite the absence of adverse features", why: "Treatment is prompted by adverse features or risk of asystole.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Narrow escape complexes and an inferior infarct indicate nodal block with a good outlook.",
      rule: "Inferior infarct block: nodal and usually temporary.",
    },
  },
  levels: {
    "Fibrosis, ischaemia, medicines, high vagal tone, metabolic causes": { beginner: "Worn wiring, heart attack, medicines, body chemistry" },
    "Sinus node fires slowly or pauses": { beginner: "The natural pacemaker runs slow" },
    "Atrioventricular conduction delayed or blocked": { beginner: "The signal is held up at the junction" },
    "ECG: PR prolongation, dropped beats or AV dissociation": { beginner: "The tracing shows signals not getting through" },
    "Cardiac output falls": { beginner: "Less blood is pumped" },
    "Fatigue, dizziness, breathlessness, syncope": { beginner: "Tired, dizzy, breathless, blackouts" },
    "Slow pulse, cannon waves, variable first heart sound": { beginner: "A slow pulse and big neck waves" },
    "Shock, heart failure and myocardial ischaemia": { beginner: "Low pressure and starved organs" },
    "Ventricular standstill and cardiac arrest": { beginner: "The heart can stop" },
  },
  enquiry: {
    opening: "On the ECG, Mobitz I looks the more disordered rhythm, with its shifting PR interval, yet it is Mobitz II, with its tidy constant PR, that kills.",
    questions: [
      {
        question: "Why does a block that gives warning with each cycle carry less risk than one that drops beats out of the blue?",
        status: "established",
        answer: {
          beginner: "In the first kind the junction box is just tired and recovers after a missed beat. In the second the wiring further down is damaged and can fail completely at any moment, with only a weak back-up.",
          student: "AV nodal cells conduct more slowly the sooner they are stimulated again, so each impulse arrives in a more refractory node until one fails and the node recovers: that is Wenckebach behaviour. His-Purkinje tissue conducts all or nothing, so disease there produces sudden dropped beats with no PR change, and the remaining pacemaker tissue below is slow and unreliable.",
          advanced: "Decremental conduction is a property of the calcium-channel-dependent action potential of nodal cells; sodium-channel-dependent Purkinje tissue lacks it. The surface ECG infers the level of block indirectly. In 2:1 block and in the rare infranodal Wenckebach the inference fails, and the level can only be settled by the response to exercise or atropine or by intracardiac recording.",
        },
        discriminate: "Exercise or atropine improves conduction in nodal block and may worsen the conduction ratio in infranodal block, because the faster atrial rate meets diseased His-Purkinje tissue.",
        limits: "The association of Mobitz I with the node and Mobitz II with the His-Purkinje system is a strong rule, not an absolute one.",
        claims: ["CV-BRA-010"],
      },
    ],
  },
  sources: [S.rcukAls2025, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-BRA-010", text: "Normal impulse formation and conduction, causes of sinus node dysfunction and atrioventricular block, ECG definitions of first-, second- and third-degree block, the relationship between level of block and escape rhythm, the determinants of cardiac output, Stokes-Adams attacks, signs of complete block, and the behaviour of block after inferior infarction. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-BRA-001", text: "RCUK 2025 adult ALS (bradycardia): with adverse signs give atropine 500 micrograms IV, repeated every 3 to 5 minutes to a total of 3 mg; if ineffective consider isoprenaline (starting at 5 micrograms per minute) or adrenaline (2 to 10 micrograms per minute). Do not give atropine after cardiac transplant (use aminophylline, also an option in spinal cord injury) or in high-degree AV block with wide QRS. Consider glucagon if a beta-blocker or calcium channel blocker may be the cause. In unstable symptomatic bradycardia not responding to drugs, establish early transvenous pacing, using transcutaneous pacing as a bridge or when transvenous pacing is not available; fist pacing while waiting for equipment. In apparent asystole look for P waves, which may respond to pacing.", source: "rcuk-als-2025", locator: "Peri-arrest arrhythmias: bradycardia", review: "unreviewed" },
    { id: "CV-BRA-020", text: "Assessment for adverse features and risk of asystole; ECG, monitoring and blood tests for reversible causes; ambulatory monitoring and loop recorders; atropine 500 micrograms intravenously repeated to a maximum of 3 mg; transcutaneous pacing or isoprenaline or adrenaline infusion if atropine fails; transvenous pacing; permanent pacemaker for symptomatic sinus node disease, Mobitz II and complete heart block; observation of benign rhythms; driving advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
