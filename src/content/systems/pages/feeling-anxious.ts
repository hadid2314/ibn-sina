import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Feeling anxious: how the threat response produces the feelings and bodily symptoms of anxiety, how anxiety disorders,
 * trauma-related disorders, depression, physical illness and substances drive it, and how to avoid missing a medical
 * cause. Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching
 * and have not yet been checked against UK guidance.
 */
export const feelingAnxious: TopicPage = {
  slug: "feeling-anxious",
  vignette: {
    text:
      "A 27-year-old woman sees her GP after three visits to the emergency department in two months. Each time, without warning, her heart pounded, she felt short of breath and dizzy, her fingers and lips tingled and she was sure she was dying. Each episode peaked within about ten minutes and settled within half an hour. ECGs and blood tests in the department were normal. She now avoids supermarkets and the underground in case it happens again, and worries constantly about the next attack. She drinks four cups of coffee a day and takes no other drugs.",
    question: "What is the most likely cause of her anxiety, and what should be done first?",
    reveal:
      "Panic disorder with developing agoraphobic avoidance: recurrent unexpected panic attacks with persistent fear of further attacks. The tingling comes from hyperventilation. Before settling on the diagnosis, make sure physical causes have been excluded (12-lead ECG between episodes, thyroid function, glucose, full blood count, and an ECG during an episode if possible), review caffeine, alcohol and drugs, and ask about low mood and suicidal thoughts. Then explain the mechanism, offer CBT for panic disorder (an SSRI is an alternative or addition) and avoid benzodiazepines.",
  },
  summary: {
    beginner:
      "Anxiety is the body's alarm system: it makes the heart race and the mind alert when there is danger. It becomes a problem when the alarm goes off too often, too strongly or without a real threat, and starts to stop a person living normally. This can be constant worry, sudden panic attacks, fear of particular things or situations, or reactions to a past trauma. Some body illnesses, like an overactive thyroid or heart rhythm problems, and substances such as caffeine or alcohol withdrawal, can cause the same feelings.",
    student:
      "Anxiety disorders: generalised anxiety disorder (GAD: excessive, hard-to-control worry about many things for months, with restlessness, fatigue, poor concentration, irritability, muscle tension and poor sleep), panic disorder (recurrent unexpected attacks with fear of further attacks, often with agoraphobia), social anxiety disorder, specific phobias, obsessive-compulsive disorder, post-traumatic stress disorder (PTSD) and health anxiety. Anxiety commonly accompanies depression and substance use. Physical mimics: thyrotoxicosis, arrhythmia, hypoglycaemia, asthma, pulmonary embolism, phaeochromocytoma (rare), caffeine, stimulants, salbutamol, and alcohol or benzodiazepine withdrawal. Use GAD-7 to grade severity, ask about mood and suicide, and examine and test selectively. Management is stepped: psychoeducation and self-help, then CBT or applied relaxation, or an SSRI; avoid benzodiazepines except very briefly in crisis.",
    advanced:
      "In anxiety disorders the amygdala responds more to threat and prefrontal regulation is weaker; attentional bias to threat, intolerance of uncertainty and avoidance maintain the problem by preventing new learning that the feared outcome does not happen. Panic attacks involve interoceptive conditioning: a bodily sensation becomes the cue for the next attack.",
  },
  normal: {
    beginner: "When we sense danger, the body gets ready to fight or run: the heart speeds up, breathing quickens and muscles tense. It settles once the danger passes.",
    student:
      "The amygdala detects threat and activates the sympathetic nervous system (adrenaline, noradrenaline) and the hypothalamic-pituitary-adrenal axis. The prefrontal cortex and hippocampus judge context and switch the response off when the threat is gone.",
    advanced:
      "Fear extinction is new learning, not erasure: the prefrontal cortex learns to inhibit the amygdala response in safe contexts, which is why exposure therapy works and why fears can return under stress.",
  },
  keyPoints: [
    "Exclude physical causes and substances before labelling anxiety: thyroid, arrhythmia, hypoglycaemia, asthma, pulmonary embolism, caffeine, withdrawal.",
    "Hyperventilation causes tingling and carpopedal spasm through respiratory alkalosis.",
    "Always ask about low mood, alcohol and drug use, and suicidal thoughts.",
    "Stepped care: psychoeducation and self-help, then CBT or applied relaxation, or an SSRI.",
    "Avoid benzodiazepines except briefly in a crisis: dependence and withdrawal.",
  ],
  mechanism: [
    {
      id: "threat",
      kind: "trigger",
      label: "Amygdala threat response drives sympathetic and stress-hormone arousal",
      why: {
        beginner: "The alarm system can be set off by worry, by memories, by body sensations or by physical illness and substances.",
        student: "Genetic and temperamental vulnerability (behavioural inhibition), early adversity and current stressors lower the threshold of the threat response.",
      },
      claims: ["PSP-ANX-010"],
    },
    {
      id: "worry",
      kind: "process",
      label: "Persistent overestimation of threat and uncontrollable worry (GAD)",
      from: [{ id: "threat", verb: "is kept on by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The mind keeps scanning for things that might go wrong and cannot switch off.",
        student: "Intolerance of uncertainty and beliefs that worry is useful maintain worry; chronic arousal gives tension, fatigue and poor sleep.",
      },
      claims: ["PSP-ANX-010"],
    },
    {
      id: "panic",
      kind: "process",
      label: "Catastrophic misreading of body sensations triggers panic (panic disorder)",
      from: [{ id: "threat", verb: "spirals when", type: "causes" }],
      uncertain: true,
      predict: "Why does breathing fast during a panic attack make the fingers tingle?",
      why: {
        beginner: "A racing heart is taken as a sign of a heart attack, which causes more fear and a faster heart, in a spiral.",
        student: "Benign sensations are interpreted as catastrophic (dying, losing control), raising arousal and the sensations themselves. Avoidance of places where attacks occurred leads to agoraphobia.",
      },
      claims: ["PSP-ANX-010"],
    },
    {
      id: "cue",
      kind: "process",
      label: "Specific cues or trauma memories trigger fear (phobias, social anxiety, PTSD, OCD)",
      from: [{ id: "threat", verb: "is triggered by", type: "causes" }],
      why: {
        beginner: "Particular things, social situations or reminders of something terrible set off the alarm.",
        student: "Conditioned fear of objects or situations (phobias), of scrutiny (social anxiety), intrusive re-experiencing with avoidance and hyperarousal after trauma (PTSD), and intrusive thoughts relieved by compulsions (OCD).",
      },
      claims: ["PSP-ANX-010"],
    },
    {
      id: "mimic",
      kind: "process",
      label: "Physical illness or substances produce the same arousal",
      from: [{ id: "threat", verb: "is mimicked by", type: "causes" }],
      why: {
        beginner: "An overactive thyroid, heart rhythm problems, low blood sugar, breathing problems, caffeine or withdrawal from alcohol can feel just like anxiety.",
        student: "Thyrotoxicosis, supraventricular tachycardia and other arrhythmias, hypoglycaemia, asthma, pulmonary embolism, phaeochromocytoma; caffeine, stimulants, salbutamol, excess levothyroxine; alcohol and benzodiazepine withdrawal.",
      },
      claims: ["PSP-ANX-010"],
    },
    {
      id: "feel",
      kind: "symptom",
      label: "Worry, dread, palpitations, breathlessness, tingling and dizziness",
      from: [
        { id: "worry", verb: "is felt as", type: "causes" },
        { id: "panic", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "Feeling on edge or scared, with a pounding heart, fast breathing, pins and needles and light-headedness.",
        student: "Psychological (apprehension, irritability, poor concentration) and autonomic symptoms (palpitations, sweating, tremor, dry mouth, nausea, urgency). Hyperventilation lowers carbon dioxide, causing respiratory alkalosis, a fall in ionised calcium, perioral and finger tingling and carpopedal spasm.",
      },
      claims: ["PSP-ANX-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Tachycardia, tremor, sweating and fast breathing",
      from: [{ id: "feel", verb: "is seen as", type: "reveals" }],
      why: {
        beginner: "A fast pulse, shaking hands, sweating and quick breathing.",
        student: "Sinus tachycardia, fine tremor, sweating, tachypnoea. A goitre, eye signs, irregular pulse, wheeze, hypoxia or signs of deep vein thrombosis point to a physical cause.",
      },
      claims: ["PSP-ANX-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Abnormal thyroid function, glucose or ECG in physical mimics",
      from: [{ id: "mimic", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests and a heart tracing can find body illnesses that feel like anxiety.",
        student: "Suppressed TSH with raised free T4; low glucose; arrhythmia or pre-excitation on ECG; hypoxia. In primary anxiety these are normal, and testing should be targeted, not repeated without new features.",
      },
      claims: ["PSP-ANX-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Avoidance, depression, alcohol or benzodiazepine dependence, and a missed physical cause",
      from: [
        { id: "feel", verb: "can lead to", type: "risk" },
        { id: "mimic", verb: "can be missed, causing", type: "risk" },
      ],
      why: {
        beginner: "People may start avoiding life, become depressed, use alcohol or tablets to cope, or have a body illness overlooked.",
        student: "Avoidance maintains anxiety and narrows life; comorbid depression raises suicide risk; self-medication with alcohol or benzodiazepines leads to dependence; diagnostic overshadowing can miss pulmonary embolism, arrhythmia or thyrotoxicosis.",
      },
      claims: ["PSP-ANX-010"],
    },
  ],
  mindMap: [
    { label: "Anxiety disorders", items: ["Generalised anxiety disorder", "Panic disorder and agoraphobia", "Social anxiety disorder", "Specific phobia", "Health anxiety"] },
    { label: "Related disorders", items: ["Post-traumatic stress disorder", "Obsessive-compulsive disorder", "Acute stress reaction", "Adjustment disorder", "Depression"] },
    { label: "Physical mimics", items: ["Thyrotoxicosis", "Arrhythmia", "Hypoglycaemia", "Asthma", "Pulmonary embolism", "Phaeochromocytoma"] },
    { label: "Substances", items: ["Caffeine", "Stimulants", "Salbutamol", "Alcohol or benzodiazepine withdrawal", "Excess levothyroxine"] },
    { label: "Red flags", items: ["Chest pain or syncope", "Hypoxia", "Weight loss or heat intolerance", "First onset in later life", "Suicidal thoughts", "Heavy alcohol use"] },
    { label: "Key tests", items: ["GAD-7", "Thyroid function", "Glucose", "12-lead ECG", "Full blood count"] },
  ],
  presentation: {
    symptoms: [
      { text: "Constant worry about many things, hard to control, for months", node: "worry", presents: ["sleep-problems", "fatigue"] },
      { text: "Sudden attacks of intense fear with pounding heart, breathlessness and tingling", node: "panic", presents: ["palpitations", "breathlessness"] },
      { text: "Fear of specific situations, social scrutiny, or reminders of trauma", node: "cue" },
      { text: "Heat intolerance, weight loss, chest pain, collapse or wheeze", node: "mimic", presents: ["weight-loss", "chest-pain", "blackouts-and-faints"] },
      { text: "Caffeine, stimulant use, or stopping alcohol or sedatives", node: "mimic", presents: ["substance-misuse"] },
      { text: "Low mood, drinking to cope, suicidal thoughts", node: "harm", presents: ["altered-mood", "suicidal-thoughts"] },
    ],
    signs: [
      { text: "Sinus tachycardia, fine tremor, sweating, fast breathing", node: "signs", presents: ["tremor"] },
      { text: "Carpopedal spasm or perioral tingling during hyperventilation", node: "feel" },
      { text: "Goitre, lid lag, irregular pulse, hypoxia or a swollen calf", node: "mimic", presents: ["neck-lump"] },
    ],
    labs: [
      { text: "Suppressed TSH, low glucose, or arrhythmia on ECG (physical mimic)", node: "tests", claims: ["PSP-ANX-020"] },
      { text: "Normal targeted tests in primary anxiety", node: "tests", claims: ["PSP-ANX-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of symptoms, triggers, avoidance and impact; GAD-7; mood, alcohol, drugs and suicide risk",
        shows: {
          beginner: "Works out what kind of anxiety it is, how bad it is and whether the person is safe.",
          student: "Distinguishes GAD, panic, phobias, PTSD and OCD; grades severity; screens for depression and substance use, which change management.",
        },
        node: "worry",
        claims: ["PSP-ANX-020"],
      },
      { test: "Examination including pulse, blood pressure, thyroid, chest and calves", shows: "Signs of thyrotoxicosis, arrhythmia, asthma or venous thromboembolism.", node: "mimic", claims: ["PSP-ANX-020"] },
      { test: "Thyroid function, glucose, full blood count", shows: "Thyrotoxicosis, hypoglycaemia, anaemia.", node: "tests", claims: ["PSP-ANX-020"] },
    ],
    confirmatory: [
      { test: "12-lead ECG, and an ECG or ambulatory monitor during symptoms if palpitations are prominent", shows: "Arrhythmia, pre-excitation or long QT; sinus tachycardia during anxiety.", node: "tests", claims: ["PSP-ANX-020"] },
      { test: "Oxygen saturation and further tests when the story suggests pulmonary embolism, asthma or rarer causes", shows: "Hypoxia or other physical causes; avoid repeated testing without new features.", node: "mimic", claims: ["PSP-ANX-020"] },
    ],
    definitive: [
      { test: "Assessment by NHS talking therapies or specialist mental health services when complex or severe", shows: "Confirms the disorder, comorbidity and the right psychological treatment.", node: "cue", claims: ["PSP-ANX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute panic: exclude dangerous physical causes (chest pain, hypoxia, arrhythmia), reassure calmly, explain the symptoms and slow breathing; avoid rebreathing into a bag", claims: ["PSP-ANX-002", "PSP-ANX-020"] },
      { action: "Suicidal thoughts or severe comorbid depression: assess risk and refer urgently as needed", claims: ["PSP-ANX-020"] },
    ],
    firstLine: [
      { action: "Psychoeducation, reduce caffeine and alcohol, exercise and sleep advice; low-intensity interventions such as guided self-help and psychoeducational groups", claims: ["PSP-ANX-001"] },
      { action: "Persisting or more severe GAD or panic: CBT (or applied relaxation for GAD), or an SSRI; sertraline is commonly used first; warn about early worsening and review soon after starting", claims: ["PSP-ANX-001", "PSP-ANX-002", "PSP-ANX-020"] },
    ],
    definitive: [
      { action: "Disorder-specific therapy: exposure-based CBT for phobias and social anxiety; trauma-focused CBT or EMDR for PTSD; CBT with exposure and response prevention for OCD", claims: ["PSP-ANX-020"] },
      { action: "Treat physical mimics and stop or reduce causative substances; avoid benzodiazepines except very short-term in a crisis", claims: ["PSP-ANX-001", "PSP-ANX-020"] },
    ],
    escalation: [
      { action: "Refer to specialist mental health services for severe disorder with marked impairment, high risk, or failure of stepped care", claims: ["PSP-ANX-001", "PSP-ANX-020"] },
    ],
  },
  reasoning: [
    { answer: "The amygdala detects threat and activates sympathetic and stress-hormone responses; the prefrontal cortex and hippocampus switch them off when safe." },
    { answer: "The threat response is set off too easily or kept on by worry, misinterpreted sensations, conditioned cues or trauma; physical illness and substances mimic it." },
    { answer: "Persistent arousal, avoidance that maintains fear, depression, self-medication and loss of function." },
    { answer: "Worry, dread, palpitations, breathlessness, tingling, tremor and sweating, with triggers and avoidance that point to the disorder." },
    { answer: "Most likely: GAD, panic disorder, depression with anxiety, phobias, PTSD. Must not miss: thyrotoxicosis, arrhythmia, hypoglycaemia, pulmonary embolism, asthma, alcohol withdrawal." },
    { answer: "Chest pain or syncope, hypoxia, weight loss or heat intolerance, first onset in later life, suicidal thoughts, heavy alcohol use." },
    { answer: "Exclude physical causes proportionately, assess risk, then stepped care: self-help, CBT or SSRI, disorder-specific therapy; avoid benzodiazepines." },
    { answer: "A physical cause or substance changes treatment; depression or suicide risk raises urgency; disorder type decides the therapy." },
  ],
  twist: {
    change: "The same woman's latest 'panic attack' began with sharp chest pain on breathing in. She is still breathless an hour later, pulse 118 per minute, oxygen saturation 91% on air. She started a combined oral contraceptive two months ago.",
    consequence: "Pulmonary embolism must be excluded. Hypoxia and persistent symptoms do not fit panic. Assess clinical probability and arrange CT pulmonary angiography, with anticoagulation if indicated while waiting.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hyperventilation during a panic attack causes tingling around the mouth and in the fingers.",
      prompt: "What happens to carbon dioxide, pH and calcium?",
      keyPoints: ["Over-breathing blows off carbon dioxide", "Respiratory alkalosis", "More calcium binds to albumin", "Ionised calcium falls", "Nerves become excitable: tingling and carpopedal spasm"],
      model: "Hyperventilation lowers arterial carbon dioxide, causing a respiratory alkalosis. At higher pH more calcium binds to albumin, so ionised calcium falls even though total calcium is normal. Low ionised calcium makes nerves more excitable, producing perioral and finger tingling and, if marked, carpopedal spasm.",
      rule: "Blow off CO2, lose free calcium, tingle.",
    },
    q2: {
      kind: "recognition",
      stem: "A 33-year-old woman with known anxiety says she is having a panic attack. She has pleuritic chest pain, a pulse of 120 per minute and oxygen saturation of 90% on air. She returned from a long-haul flight three days ago.",
      prompt: "What is the most dangerous likely cause?",
      keyPoints: ["Known anxiety does not exclude illness", "Pleuritic chest pain", "Tachycardia", "Hypoxia", "Recent long-haul travel: pulmonary embolism"],
      model: "Pulmonary embolism. Hypoxia is not caused by panic. She needs ABCDE assessment, oxygen, clinical probability scoring, CT pulmonary angiography and anticoagulation if indicated.",
      answerLabel: "Pulmonary embolism",
      rule: "Panic does not cause hypoxia.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old man has had several sudden attacks of intense fear with palpitations, sweating and a feeling of choking, each peaking within minutes, coming out of the blue. Between attacks he worries constantly about having another.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Panic disorder", why: "Correct. Recurrent unexpected panic attacks with persistent fear of further attacks." },
        { text: "Generalised anxiety disorder", why: "Worry is about many everyday matters, without discrete attacks.", errorType: "discrimination" },
        { text: "Specific phobia", why: "Attacks would be triggered by a particular object or situation.", errorType: "discrimination" },
        { text: "Post-traumatic stress disorder", why: "Needs a traumatic event with re-experiencing and avoidance of reminders.", errorType: "knowledge" },
        { text: "Social anxiety disorder", why: "Fear centres on scrutiny in social situations.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Unexpected attacks plus fear of the next one define panic disorder.",
      rule: "Out of the blue, fear of the next: panic disorder.",
    },
    q4: {
      kind: "investigation",
      stem: "A 25-year-old man attends the emergency department during an episode of 'anxiety' with a regular pulse of 190 per minute that started abruptly while he was sitting still.",
      lead: "What is the first investigation?",
      options: [
        { text: "12-lead ECG", why: "Correct. A sudden-onset regular rate of 190 suggests supraventricular tachycardia, not anxiety." },
        { text: "Thyroid function tests", why: "Useful later, but the rhythm must be recorded now.", errorType: "sequencing" },
        { text: "GAD-7 questionnaire", why: "Assumes anxiety before excluding arrhythmia.", errorType: "sequencing" },
        { text: "Chest radiograph", why: "Does not identify the rhythm.", errorType: "application" },
        { text: "D-dimer", why: "No features suggesting pulmonary embolism.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Sinus tachycardia from anxiety rarely reaches this rate abruptly at rest; record the rhythm.",
      rule: "Sudden fast regular pulse: ECG, not reassurance.",
    },
    q5: {
      kind: "management",
      stem: "A 38-year-old woman with generalised anxiety disorder has completed guided self-help but still has marked symptoms affecting her work. Physical causes have been excluded.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Offer CBT or applied relaxation, or an SSRI, according to her preference", why: "Correct. The next step in stepped care for persisting GAD." },
        { text: "Long-term benzodiazepine", why: "Risk of dependence and tolerance; not for long-term use.", errorType: "knowledge" },
        { text: "Antipsychotic", why: "Not a first-line treatment for GAD.", errorType: "application" },
        { text: "Repeat guided self-help indefinitely", why: "Failure to respond should lead to stepping up care.", errorType: "threshold" },
        { text: "Immediate referral to inpatient psychiatry", why: "Not indicated without high risk or severe impairment.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Step up to a high-intensity psychological therapy or a drug, chosen with the patient.",
      rule: "Self-help not enough: step up to CBT or SSRI.",
      safetyCritical: true,
    },
  },
  levels: {
    "Amygdala threat response drives sympathetic and stress-hormone arousal": { beginner: "The body's alarm system" },
    "Persistent overestimation of threat and uncontrollable worry (GAD)": { beginner: "Worry that will not switch off" },
    "Catastrophic misreading of body sensations triggers panic (panic disorder)": { beginner: "Body sensations set off panic" },
    "Specific cues or trauma memories trigger fear (phobias, social anxiety, PTSD, OCD)": { beginner: "Particular triggers or memories" },
    "Physical illness or substances produce the same arousal": { beginner: "Body illness or drugs feel like anxiety" },
    "Worry, dread, palpitations, breathlessness, tingling and dizziness": { beginner: "Scared, racing heart, tingling" },
    "Tachycardia, tremor, sweating and fast breathing": { beginner: "Fast pulse, shaking, sweating" },
    "Abnormal thyroid function, glucose or ECG in physical mimics": { beginner: "Tests find body causes" },
    "Avoidance, depression, alcohol or benzodiazepine dependence, and a missed physical cause": { beginner: "Avoiding life, depression, missed illness" },
  },
  enquiry: {
    opening: "Avoiding what we fear brings instant relief, yet it is one of the main reasons anxiety lasts.",
    questions: [
      {
        question: "Why does avoidance keep anxiety going, and why does facing the fear help?",
        status: "established",
        answer: {
          beginner: "If you always avoid something, you never find out that it is safe, so the fear stays. Facing it gradually teaches the brain that nothing terrible happens.",
          student: "Avoidance is negatively reinforced by relief and prevents disconfirmation of the feared outcome. Exposure produces extinction learning, in which the prefrontal cortex learns to inhibit the amygdala response.",
          advanced: "Inhibitory learning models suggest exposure works best when it violates expectations rather than simply reducing fear within a session; how to make extinction learning last and generalise is still being studied.",
        },
        discriminate: "Does maximising expectancy violation during exposure reduce relapse compared with standard exposure?",
        limits: "Most mechanistic evidence comes from laboratory fear conditioning, which simplifies real anxiety disorders.",
        claims: ["PSP-ANX-010"],
      },
    ],
  },
  sources: [S.cg113, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-ANX-010", text: "Amygdala threat response, sympathetic and HPA activation and prefrontal regulation; fear extinction; cognitive models of GAD and panic disorder; conditioned fear in phobias, social anxiety, PTSD and OCD; physical and substance mimics of anxiety; hyperventilation, respiratory alkalosis and reduced ionised calcium; signs of anxiety and of mimics; complications including avoidance, depression, dependence and diagnostic overshadowing; avoidance and exposure. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-ANX-001", text: "CG113 GAD stepped care: step 1 identify, assess (distress and function, not only symptom count), educate and actively monitor; treat the more severe comorbid disorder first and harmful substance use first. Step 2 low-intensity CBT-based self-help or psychoeducational groups. Step 3 marked impairment or no response: high-intensity CBT or applied relaxation (12 to 15 weekly sessions) or drug treatment; SSRI (consider sertraline first), then another SSRI or an SNRI, pregabalin if SSRIs and SNRIs are not tolerated; no benzodiazepines except short term in crisis; no antipsychotics in primary care. Under 30s: review within 1 week and weekly for a month. Review every 2 to 4 weeks for 3 months; continue an effective drug for at least a year. Step 4 specialist care for severe impairment with risk, self-neglect, complex comorbidity or poor response.", source: "nice-cg113", locator: "Recommendations 1.2.1, 1.2.6 to 1.2.10, 1.2.12, 1.2.17 to 1.2.20, 1.2.23 to 1.2.27, 1.2.30, 1.2.32, 1.2.33, 1.2.37", review: "unreviewed" },
    { id: "PSP-ANX-002", text: "CG113 panic disorder: in A&E, ask about current treatment, do the minimum investigations to exclude physical causes, usually do not admit, and refer to primary care. Mild to moderate: individual self-help (facilitated or not) and support groups. Moderate to severe: CBT (7 to 14 hours total, weekly, within 4 months) or an antidepressant; offer an SSRI licensed for panic disorder; if unsuitable or no improvement after 12 weeks, consider imipramine or clomipramine. Do not prescribe benzodiazepines, sedating antihistamines or antipsychotics. Review medication beyond 12 weeks every 8 to 12 weeks; taper antidepressants gradually.", source: "nice-cg113", locator: "Recommendations 1.3.6, 1.3.9, 1.3.10, 1.3.12, 1.3.15, 1.3.16, 1.3.20, 1.3.21, 1.3.25, 1.3.26, 1.3.28, 1.3.30, 1.3.43", review: "unreviewed" },
    { id: "PSP-ANX-020", text: "History, GAD-7 and screening for mood, substances and suicide risk; targeted examination; thyroid function, glucose and full blood count; 12-lead ECG and ambulatory monitoring; oxygen saturation and further tests for physical causes; talking therapies or specialist assessment; acute panic management without rebreathing; stepped care with psychoeducation and low-intensity interventions, then CBT, applied relaxation or an SSRI (sertraline commonly first); disorder-specific therapy including trauma-focused CBT, EMDR and exposure and response prevention; avoiding benzodiazepines except briefly; specialist referral criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
