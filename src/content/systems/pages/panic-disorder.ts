import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Panic disorder. Teaching draft, not clinically reviewed.
 * Assessment and treatment steps are general UK teaching and have not been checked against UK guidance.
 */
export const panicDisorder: TopicPage = {
  slug: "panic-disorder",
  vignette: {
    text:
      "A 27-year-old nurse is brought to the emergency department from a supermarket queue. Out of nowhere her heart began to pound, her chest felt tight, she could not get a full breath, her fingers and lips tingled and she was certain she was about to die. It peaked within ten minutes and has now settled. This is the fourth episode in two months. She has stopped driving on the motorway in case it happens there. Her ECG, oxygen saturation and blood glucose are normal.",
    question: "Why did her fingers tingle, and what keeps the attacks coming back?",
    reveal:
      "Panic disorder. A surge of fight-or-flight arousal was read as a sign of catastrophe, which fed more fear. Overbreathing lowered carbon dioxide and caused the tingling. Fear of the next attack and avoidance now maintain the problem. After excluding physical causes, explain the cycle and offer cognitive behavioural therapy or a selective serotonin reuptake inhibitor.",
  },
  summary: {
    beginner:
      "A panic attack is a sudden rush of intense fear with a racing heart, breathlessness, dizziness and a feeling of doom. It peaks within minutes and passes. In panic disorder the attacks come repeatedly and without warning, and the person lives in fear of the next one. It is frightening but not dangerous, and talking treatment or medication works well.",
    student:
      "Panic disorder is recurrent, unexpected panic attacks followed by at least a month of persistent concern about further attacks or their consequences, or a change in behaviour such as avoidance. An attack is an abrupt surge of fear peaking within minutes with palpitations, sweating, trembling, shortness of breath, chest pain, dizziness, paraesthesiae, derealisation and fear of dying or losing control. Exclude acute coronary syndrome, arrhythmia, pulmonary embolism, asthma, hypoglycaemia, thyrotoxicosis and substance effects. Treat with cognitive behavioural therapy (CBT) or a selective serotonin reuptake inhibitor (SSRI); a tricyclic (imipramine or clomipramine) is an alternative if SSRIs are unsuitable or ineffective. Benzodiazepines are not recommended. Agoraphobia is the main complication.",
    advanced:
      "The cognitive model (catastrophic misinterpretation of bodily sensations) and biological models (a hypersensitive brainstem suffocation alarm, shown by provocation of attacks with carbon dioxide inhalation or lactate infusion in susceptible people) are complementary. Nocturnal panic attacks, which arise from non-dreaming sleep, are hard to explain by conscious misinterpretation alone. Hyperventilation is neither necessary nor sufficient for an attack.",
  },
  normal: {
    beginner: "When we are in danger the body gets ready to fight or run: the heart speeds up, breathing quickens and muscles tense. This switches off when the danger has passed.",
    student:
      "The amygdala triggers sympathetic discharge and adrenaline release through the hypothalamus and brainstem, including the locus coeruleus. Heart rate, ventilation and muscle blood flow rise; cortical appraisal ends the response when no threat is found.",
    advanced: "Central chemoreceptors monitor carbon dioxide and pH and can drive arousal and the sensation of air hunger independently of external threat.",
  },
  keyPoints: [
    "Abrupt surge of fear peaking within minutes, with physical symptoms and a fear of dying.",
    "Disorder: recurrent unexpected attacks plus a month of worry or avoidance.",
    "A first presentation needs physical causes excluded; do not over-investigate repeat typical attacks.",
    "CBT or an SSRI; benzodiazepines are not recommended.",
    "Tingling and spasm come from overbreathing and respiratory alkalosis.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: family history, anxiety sensitivity, adversity, smoking",
      why: {
        beginner: "Some people inherit a more sensitive alarm system, or learn early in life to fear bodily sensations.",
        student: "Familial risk, a tendency to fear the symptoms of arousal (anxiety sensitivity), childhood adversity, and smoking or respiratory disease.",
      },
      claims: ["PSY-PAN-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: stress, caffeine, a noticed bodily sensation",
      why: {
        beginner: "A stressful period, too much coffee or simply noticing a skipped heartbeat can set off the first attack.",
        student: "Life events, stimulants, and benign sensations such as ectopic beats, breathlessness on exertion or light-headedness.",
      },
      claims: ["PSY-PAN-010"],
    },
    {
      id: "alarm",
      kind: "process",
      label: "False alarm: sudden fight-or-flight surge",
      from: [{ id: "predisposing", verb: "lowers the threshold for", type: "risk" }, { id: "precipitating", verb: "sets off", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The body's alarm goes off without any real danger. Exactly why the alarm is so sensitive in some people is not known.",
        student: "Abrupt sympathetic discharge. A hypersensitive brainstem carbon dioxide or suffocation alarm has been proposed; the evidence is from provocation studies, so the link is marked uncertain.",
      },
      claims: ["PSY-PAN-010"],
    },
    {
      id: "misread",
      kind: "process",
      label: "Sensations misread as a heart attack, suffocation or going mad",
      from: [{ id: "alarm", verb: "produces sensations that are", type: "causes" }],
      predict: "If a pounding heart is taken as a sign of a heart attack, what happens to the fear, and then to the heart rate?",
      why: {
        beginner: "The pounding heart is taken as proof that something terrible is happening, which causes more fear, which makes the heart pound harder.",
        student: "Catastrophic misinterpretation creates a positive feedback loop between sensation, appraisal and arousal that escalates within minutes.",
      },
      claims: ["PSY-PAN-010"],
    },
    {
      id: "attack",
      kind: "symptom",
      label: "Panic attack: palpitations, chest tightness, breathlessness, dizziness, fear of dying",
      from: [{ id: "misread", verb: "amplifies the alarm into a", type: "causes" }],
      why: {
        beginner: "Within minutes the fear and the bodily symptoms reach a peak, then fade, leaving the person shaken and exhausted.",
        student: "Peaks within about 10 minutes and usually subsides within half an hour. Derealisation, depersonalisation, sweating, trembling and nausea are common.",
      },
      claims: ["PSY-PAN-010"],
    },
    {
      id: "hyperventilation",
      kind: "sign",
      label: "Overbreathing: tingling of fingers and lips, carpopedal spasm",
      from: [{ id: "attack", verb: "often includes", type: "causes" }],
      why: {
        beginner: "Breathing too fast blows off carbon dioxide. This makes the fingers and lips tingle and the hands cramp, and causes light-headedness.",
        student: "Hypocapnia causes respiratory alkalosis; more calcium binds to albumin, lowering ionised calcium and increasing nerve excitability. Cerebral vasoconstriction causes light-headedness.",
      },
      claims: ["PSY-PAN-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Normal ECG, glucose and oxygen saturation; respiratory alkalosis if gases are taken",
      from: [{ id: "hyperventilation", verb: "is reflected in", type: "reveals" }],
      why: "Sinus tachycardia may be the only finding. If an arterial blood gas is taken during an attack it shows low carbon dioxide with a raised pH and normal oxygen. Normal results help to exclude physical causes; they do not make the diagnosis.",
      claims: ["PSY-PAN-010"],
    },
    {
      id: "anticipation",
      kind: "process",
      label: "Perpetuating: fear of the next attack, body scanning, safety behaviours",
      from: [{ id: "attack", verb: "leaves behind", type: "worsens" }],
      why: {
        beginner: "The person watches their body for warning signs and avoids anything that might bring on an attack, which keeps the alarm primed.",
        student: "Anticipatory anxiety and interoceptive hypervigilance increase the chance of noticing benign sensations; safety behaviours (sitting down, carrying water, escaping) prevent disconfirmation.",
      },
      claims: ["PSY-PAN-010"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Agoraphobia, depression, alcohol or sedative misuse, suicide risk",
      from: [{ id: "anticipation", verb: "can progress to", type: "risk" }],
      why: {
        beginner: "Life can shrink to a few safe places. Some people become depressed or use alcohol or tablets to cope.",
        student: "Avoidance generalises to situations where escape is difficult (agoraphobia). Comorbid depression and substance misuse are common and raise the risk of self-harm.",
      },
      claims: ["PSY-PAN-010"],
    },
  ],
  mindMap: [
    { label: "Attack symptoms", items: ["Palpitations", "Chest pain or tightness", "Shortness of breath", "Dizziness", "Paraesthesiae", "Derealisation", "Fear of dying or losing control"] },
    { label: "Physical mimics", items: ["Acute coronary syndrome", "Supraventricular tachycardia", "Pulmonary embolism", "Asthma", "Hypoglycaemia", "Thyrotoxicosis", "Phaeochromocytoma", "Stimulants and withdrawal states", "Temporal lobe seizures"] },
    { label: "Maintaining factors", items: ["Catastrophic misinterpretation", "Body scanning", "Safety behaviours", "Avoidance"] },
    { label: "Treatment", items: ["Explanation of the cycle", "CBT", "SSRI", "Imipramine or clomipramine", "Self-help"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden pounding heart and chest tightness", node: "attack", presents: ["palpitations", "chest-pain"] },
      { text: "Shortness of breath or a choking feeling", node: "attack", presents: ["breathlessness"] },
      { text: "Dizziness, tingling and a sense of unreality", node: "hyperventilation", presents: ["dizziness"] },
      { text: "Persistent fear of another attack and avoidance of places where one occurred", node: "anticipation", presents: ["feeling-anxious"] },
    ],
    signs: [
      { text: "During an attack: tachycardia, tachypnoea, sweating, tremor; carpopedal spasm if overbreathing is marked", node: "hyperventilation" },
      { text: "Between attacks: normal examination; anxious about physical health on mental state examination", node: "anticipation" },
    ],
    labs: [
      { text: "ECG normal or sinus tachycardia; glucose and oxygen saturation normal", node: "tests" },
      { text: "Respiratory alkalosis on a blood gas taken during overbreathing", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of the attack, observations, 12-lead ECG and capillary glucose",
        shows: {
          beginner: "The story of a sudden peak of fear and symptoms that settles is typical. Simple tests check that the heart, sugar and oxygen are normal.",
          student: "Onset, peak, duration, triggers and the thoughts at the time. A first episode with chest pain or breathlessness is assessed as a possible cardiac or respiratory emergency.",
        },
        node: "tests",
        claims: ["PSY-PAN-020"],
      },
      { test: "Thyroid function; review of caffeine, alcohol, drugs and medicines", shows: "Thyrotoxicosis, stimulants, and alcohol or benzodiazepine withdrawal.", node: "precipitating", claims: ["PSY-PAN-020"] },
    ],
    confirmatory: [
      { test: "Clinical diagnosis against criteria, with screening for agoraphobia, depression and substance use", shows: "Recurrent unexpected attacks with a month or more of worry or behaviour change, not better explained by another disorder.", node: "anticipation", claims: ["PSY-PAN-010"] },
    ],
    definitive: [
      { test: "Further tests only when the history points to a physical cause", shows: "For example ambulatory ECG for abrupt-onset regular palpitations, or assessment for pulmonary embolism when risk factors are present. Repeated normal tests for typical attacks reinforce health anxiety.", node: "tests", claims: ["PSY-PAN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "During an attack: exclude a medical emergency, stay calm, explain what is happening and coach slow, gentle breathing; rebreathing into a paper bag is not advised", claims: ["PSY-PAN-001","PSY-PAN-020"] },
      { action: "Ask about low mood and thoughts of self-harm", claims: ["PSY-PAN-020"] },
    ],
    firstLine: [
      { action: "Explain the panic cycle; offer self-help based on CBT principles and advice on caffeine, alcohol and exercise", claims: ["PSY-PAN-001"] },
      { action: "Moderate to severe: CBT (7 to 14 hours in total, completed within 4 months) or an SSRI licensed for panic disorder; antidepressants are the only drugs for longer-term treatment", claims: ["PSY-PAN-001"] },
    ],
    definitive: [
      { action: "If an SSRI is unsuitable or there is no improvement after an adequate trial (about 12 weeks): consider imipramine or clomipramine", claims: ["PSY-PAN-001"] },
      { action: "Do not use benzodiazepines, sedating antihistamines or antipsychotics for panic disorder", claims: ["PSY-PAN-001"] },
    ],
    escalation: [
      { action: "Refer to specialist mental health services if two interventions have not helped, or for severe agoraphobia, marked comorbidity or significant risk", claims: ["PSY-PAN-001","PSY-PAN-020"] },
    ],
  },
  reasoning: [
    { answer: "Fight-or-flight arousal prepares the body for danger and switches off when none is found." },
    { answer: "The alarm fires without danger, and its sensations are misread as catastrophe, which escalates the alarm." },
    { answer: "Attacks recur, the person scans the body and avoids situations, and agoraphobia or depression may follow." },
    { answer: "Sudden palpitations, chest tightness, breathlessness, tingling and fear of dying that peak in minutes and pass." },
    { answer: "Acute coronary syndrome, arrhythmia, pulmonary embolism, asthma, hypoglycaemia, thyrotoxicosis, substance effects, other anxiety disorders." },
    { answer: "Exertional or prolonged chest pain, syncope, hypoxia, an abnormal ECG, or onset in later life with vascular risk factors." },
    { answer: "Exclude physical causes once, explain the cycle, then CBT or an SSRI to break misinterpretation and avoidance." },
    { answer: "Attacks only in one feared situation suggest a phobia; abrupt regular palpitations that stop suddenly suggest an arrhythmia." },
  ],
  twist: {
    change: "The patient is a 58-year-old man who smokes and has diabetes; his chest tightness came on while climbing stairs and lasted 40 minutes.",
    consequence: "Exertional onset, longer duration, age and vascular risk factors make an acute coronary syndrome the working diagnosis. Panic is a diagnosis made after serious causes have been excluded, not before.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hyperventilation during a panic attack causes tingling of the fingers and carpopedal spasm.",
      prompt: "Follow carbon dioxide, pH and calcium.",
      keyPoints: ["Carbon dioxide is blown off", "Respiratory alkalosis", "More calcium binds to albumin, so ionised calcium falls", "Nerve and muscle excitability increases"],
      model: "Overbreathing lowers arterial carbon dioxide and raises pH. In alkalosis albumin binds more calcium, so ionised calcium falls although total calcium is unchanged. Low ionised calcium increases neuronal excitability, causing paraesthesiae and tetany.",
      rule: "Alkalosis lowers ionised calcium.",
    },
    q2: {
      kind: "recognition",
      stem: "A 25-year-old has had six sudden episodes of palpitations, breathlessness, trembling and fear of losing control, each peaking within ten minutes, in different settings. For two months she has worried constantly about the next one. Examination, ECG and thyroid function are normal.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Recurrent and unexpected", "Peak within minutes", "More than a month of worry about further attacks", "Physical causes excluded"],
      model: "Panic disorder: recurrent unexpected panic attacks with persistent anticipatory anxiety.",
      answerLabel: "Panic disorder",
      rule: "Unexpected attacks plus fear of the next one.",
    },
    q3: {
      kind: "management",
      stem: "A 31-year-old man with panic disorder asks for tablets. He has no other illness and takes no medicines.",
      lead: "Which medicine is the appropriate first choice?",
      options: [
        { text: "A selective serotonin reuptake inhibitor", why: "Correct. SSRIs are the first-line drug treatment; CBT is the alternative." },
        { text: "Diazepam", why: "Benzodiazepines are associated with a worse long-term outcome and dependence.", errorType: "knowledge" },
        { text: "Imipramine", why: "An option only when SSRIs are unsuitable or have not worked.", errorType: "sequencing" },
        { text: "Promethazine", why: "Sedating antihistamines are not a treatment for panic disorder.", errorType: "knowledge" },
        { text: "Olanzapine", why: "Antipsychotics have no role here.", errorType: "application" },
      ],
      correct: 0,
      explanation: "CBT or an SSRI first; tricyclics second; no benzodiazepines.",
      rule: "Panic disorder: SSRI, not benzodiazepine.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old woman is breathing rapidly, frightened, with tingling hands. Oxygen saturation is 99% on air and the chest is clear.",
      lead: "Which arterial blood gas pattern fits hyperventilation due to panic?",
      options: [
        { text: "High pH, low carbon dioxide, normal oxygen", why: "Correct. Acute respiratory alkalosis with normal oxygenation." },
        { text: "Low pH, high carbon dioxide, low oxygen", why: "Type 2 respiratory failure.", errorType: "reading" },
        { text: "Low pH, low carbon dioxide, low bicarbonate", why: "Metabolic acidosis with respiratory compensation, for example diabetic ketoacidosis.", errorType: "discrimination" },
        { text: "Normal pH, normal carbon dioxide, low oxygen", why: "Hypoxia needs another explanation such as pulmonary embolism.", errorType: "discrimination" },
        { text: "High pH, high carbon dioxide, high bicarbonate", why: "Metabolic alkalosis with compensation.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A low oxygen level or an acidosis in a breathless patient is never explained by panic.",
      rule: "Panic: alkalosis with normal oxygen.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 35-year-old has episodes of sudden regular palpitations at 180 beats per minute that start and stop abruptly, sometimes ending when she strains. She feels anxious during them but not between them.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Supraventricular tachycardia", why: "Correct. Abrupt onset and offset, a very fast regular rate and termination by vagal manoeuvres indicate a re-entrant arrhythmia." },
        { text: "Panic disorder", why: "Heart rate in panic rises and falls gradually and anticipatory anxiety persists between attacks.", errorType: "discrimination" },
        { text: "Generalised anxiety disorder", why: "Causes persistent worry, not discrete episodes of tachycardia.", errorType: "discrimination" },
        { text: "Thyrotoxicosis", why: "Causes a persistent tachycardia with other features.", errorType: "knowledge" },
        { text: "Hypoglycaemia", why: "Relates to fasting or insulin, with sweating and hunger.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Arrhythmia is often mislabelled as panic; capture an ECG during symptoms.",
      rule: "Switch-on, switch-off palpitations: record the rhythm.",
    },
  },
  levels: {
    "Predisposing: family history, anxiety sensitivity, adversity, smoking": { beginner: "A sensitive alarm system" },
    "Precipitating: stress, caffeine, a noticed bodily sensation": { beginner: "Stress, coffee or a skipped beat" },
    "False alarm: sudden fight-or-flight surge": { beginner: "The body's alarm goes off with no danger" },
    "Sensations misread as a heart attack, suffocation or going mad": { beginner: "The symptoms are taken as a catastrophe" },
    "Panic attack: palpitations, chest tightness, breathlessness, dizziness, fear of dying": { beginner: "A wave of terror with a pounding heart" },
    "Overbreathing: tingling of fingers and lips, carpopedal spasm": { beginner: "Fast breathing causes tingling" },
    "Normal ECG, glucose and oxygen saturation; respiratory alkalosis if gases are taken": { beginner: "Heart and oxygen tests are normal" },
    "Perpetuating: fear of the next attack, body scanning, safety behaviours": { beginner: "Dreading and watching for the next attack" },
    "Agoraphobia, depression, alcohol or sedative misuse, suicide risk": { beginner: "A shrinking life, low mood, drinking to cope" },
  },
  enquiry: {
    opening: "Some people wake from deep sleep in the middle of a panic attack, with no frightening thought to start it.",
    questions: [
      {
        question: "Is a panic attack started by a frightening thought or by a faulty alarm in the brainstem?",
        status: "debated",
        answer: {
          beginner: "Probably both play a part. Frightening thoughts about body sensations clearly make attacks worse, but the alarm may also go off by itself in some people.",
          student: "The cognitive model explains escalation and the success of CBT. The biological model points to attacks provoked by breathing carbon dioxide in susceptible people and to attacks arising from sleep. Most current accounts combine them: a sensitive alarm supplies the sensations and catastrophic appraisal turns them into a full attack.",
          advanced: "Provocation studies show a group difference in carbon dioxide sensitivity, but it is not specific to panic disorder and cognitive preparation alters the response, which blurs the distinction. Nocturnal panic remains the strongest challenge to a purely cognitive account, though appraisal on waking may still shape the episode.",
        },
        discriminate: "If attacks in sleep begin with physiological change before any arousal, an automatic trigger is implied; if cognitive therapy abolishes them equally, appraisal still matters.",
        limits: "Laboratory provocation may not reproduce spontaneous attacks, and sleep studies of panic are few.",
        claims: ["PSY-PAN-010"],
      },
    ],
  },
  sources: [S.cg113, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-PAN-010", text: "Features and time course of a panic attack, criteria for panic disorder including a month of concern or behaviour change, risk factors, the cognitive and suffocation-alarm models, physiology of hyperventilation and ionised calcium, physical differential diagnoses, maintaining factors and complications including agoraphobia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-PAN-001", text: "CG113 panic disorder: in A&E, ask about current treatment, do the minimum investigations to exclude physical causes, usually do not admit, and refer to primary care. Mild to moderate: individual self-help (facilitated or not) and support groups. Moderate to severe: CBT (7 to 14 hours total, weekly, within 4 months) or an antidepressant; offer an SSRI licensed for panic disorder; if unsuitable or no improvement after 12 weeks, consider imipramine or clomipramine. Do not prescribe benzodiazepines, sedating antihistamines or antipsychotics. Review medication beyond 12 weeks every 8 to 12 weeks; taper antidepressants gradually.", source: "nice-cg113", locator: "Recommendations 1.3.6, 1.3.9, 1.3.10, 1.3.12, 1.3.15, 1.3.16, 1.3.20, 1.3.21, 1.3.25, 1.3.26, 1.3.28, 1.3.30, 1.3.43", review: "unreviewed" },
    { id: "PSY-PAN-020", text: "Physical tests to exclude mimics; breathing advice during an attack (paper bag); referral criteria to specialist care; risk assessment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
