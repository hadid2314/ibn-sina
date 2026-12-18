import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Medically unexplained symptoms (presentation): how bodily symptoms can arise and persist without a structural
 * disease to explain them, how to recognise functional disorders positively, how not to miss organic disease, and
 * how to manage the consultation. Teaching draft, not clinically reviewed. Investigation and management points come
 * from general UK teaching and have not yet been checked against UK guidance.
 */
export const medicallyUnexplainedSymptomsPresentation: TopicPage = {
  slug: "medically-unexplained-symptoms-presentation",
  vignette: {
    text:
      "A 36-year-old woman sees her GP for the ninth time this year. She has had widespread aches, tiredness, bloating, headaches and episodes of tingling in her hands for two years. Blood tests, an abdominal ultrasound and a gastroscopy have all been normal. She feels nobody believes her and asks for an MRI scan of her whole body. She has stopped working, sleeps badly and says she 'just wants an answer'. There is no weight loss, fever or rectal bleeding, and examination is normal.",
    question: "How should her symptoms be understood, and what should the GP do first?",
    reveal:
      "She has persistent physical symptoms across several systems that are real and disabling but are not explained by structural disease after appropriate assessment, a pattern often called medically unexplained or persistent physical symptoms, with features of functional disorders such as irritable bowel syndrome and fibromyalgia. The GP should acknowledge that the symptoms are real, ask about her ideas, concerns and expectations, screen for depression, anxiety and red flags, explain how symptoms can arise from changes in how the nervous system processes body signals, agree a plan with one named clinician and regular planned reviews, and avoid further tests unless something new appears.",
  },
  summary: {
    beginner:
      "Sometimes people have real, distressing physical symptoms such as pain, tiredness or dizziness, but tests do not find a disease that explains them. This does not mean the symptoms are imagined. The nervous system can become oversensitive and turn up body signals, especially with stress, poor sleep or worry. The key is to check carefully for serious illness, then explain the symptoms honestly and help the person get back to living well.",
    student:
      "Medically unexplained symptoms (MUS), also called persistent physical symptoms, are physical symptoms not adequately explained by structural disease after appropriate assessment. They are common in primary care and include functional syndromes (irritable bowel syndrome, fibromyalgia, functional neurological disorder, chronic fatigue) and somatic symptom disorder, where distress and preoccupation are prominent. Assessment should look positively for features of functional disorders (for example Hoover's sign in functional weakness), screen for depression, anxiety and trauma, and stay alert to red flags of organic disease. Management centres on validation, a clear explanation, continuity with one clinician, scheduled reviews rather than crisis appointments, limited investigation, treatment of comorbid mental illness, and therapies such as cognitive behavioural therapy and graded physiotherapy.",
    advanced:
      "Current models describe symptoms as perceptual inferences: the brain's prior expectation of symptoms, shaped by previous illness, attention, anxiety and trauma, can outweigh normal bodily input, so ordinary sensations are perceived as pain, fatigue or weakness. Central sensitisation and altered interoception are supported for some syndromes but are not proven causes. The boundary between 'explained' and 'unexplained' shifts as knowledge changes, and a small proportion of people initially labelled with functional symptoms are later found to have organic disease, so periodic reassessment is appropriate.",
  },
  normal: {
    beginner: "The brain is constantly receiving signals from the body, and it decides which ones to notice and how strong they feel.",
    student:
      "Interoception is the sensing of the body's internal state. Afferent signals are filtered and amplified or damped by descending pathways from the brainstem and cortex, so that most normal sensations (gut movements, heartbeat, muscle tension) stay below awareness. Attention, mood and expectation alter this gating.",
    advanced:
      "Predictive processing accounts treat bodily perception as a balance between prior expectation and sensory evidence; when priors are weighted too strongly, sensations can be perceived without a peripheral change to match.",
  },
  keyPoints: [
    "Symptoms are real; 'unexplained' does not mean imagined.",
    "Look positively for functional features and for red flags of organic disease.",
    "Screen for depression, anxiety, trauma and suicidal thoughts.",
    "One named clinician, scheduled reviews and a clear explanation reduce harm.",
    "Over-investigation can reinforce worry and cause harm; reassess if symptoms change.",
  ],
  mechanism: [
    {
      id: "intero",
      kind: "trigger",
      label: "Brain filters and interprets body signals",
      why: {
        beginner: "The brain decides which body sensations to notice and how much they matter.",
        student: "Afferent input from the body is modulated by descending pathways, attention, mood and expectation. Changes in this processing can produce symptoms without a structural lesion.",
      },
      claims: ["PSP-MUS-010"],
    },
    {
      id: "sensitise",
      kind: "process",
      label: "Nervous system becomes sensitised and amplifies signals (functional disorder)",
      from: [{ id: "intero", verb: "is altered when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "After an illness, injury or a long period of stress, the nervous system can become oversensitive, turning normal signals into pain or discomfort.",
        student: "Central sensitisation, altered descending modulation and abnormal predictive processing are proposed in irritable bowel syndrome, fibromyalgia, chronic fatigue and functional neurological disorder. Often triggered by infection, injury or stress.",
      },
      claims: ["PSP-MUS-010"],
    },
    {
      id: "distress",
      kind: "process",
      label: "Emotional distress expressed through body symptoms",
      from: [{ id: "intero", verb: "is amplified by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Low mood, worry or past trauma can show up as physical symptoms such as pain, tiredness or a racing heart.",
        student: "Depression and anxiety commonly present with physical symptoms (fatigue, palpitations, pain, dizziness). Childhood adversity and trauma are associated with later persistent physical symptoms.",
      },
      claims: ["PSP-MUS-010"],
    },
    {
      id: "cycle",
      kind: "process",
      label: "Worry, checking and avoidance maintain symptoms",
      from: [{ id: "intero", verb: "is kept on alert by", type: "worsens" }],
      predict: "How might repeated normal tests sometimes increase, rather than reduce, a person's worry?",
      why: {
        beginner: "Worrying about symptoms makes the brain watch for them more, so they feel stronger, and resting too much leads to more weakness and pain.",
        student: "Health anxiety, body checking, reassurance seeking, repeated testing and activity avoidance keep attention on symptoms, cause deconditioning and strengthen illness beliefs. Inconsistent messages from clinicians add to this.",
      },
      claims: ["PSP-MUS-010"],
    },
    {
      id: "organic",
      kind: "process",
      label: "Organic disease not yet identified",
      from: [{ id: "intero", verb: "is also triggered by", type: "causes" }],
      why: {
        beginner: "Sometimes a real disease is there but has not shown up on tests yet.",
        student: "Early multiple sclerosis, coeliac disease, endocrine disorders (hypothyroidism, adrenal insufficiency, hyperparathyroidism), connective tissue disease and malignancy can present with vague symptoms before signs appear.",
      },
      claims: ["PSP-MUS-010"],
    },
    {
      id: "multi",
      kind: "symptom",
      label: "Several persistent symptoms with normal tests and high disability",
      from: [
        { id: "sensitise", verb: "presents as", type: "causes" },
        { id: "distress", verb: "presents as", type: "causes" },
      ],
      why: {
        beginner: "Pain, tiredness, bowel upset or dizziness that last months, with normal tests but a big effect on life.",
        student: "Multiple symptoms across systems, normal examination and tests, frequent consultations and a mismatch between distress or disability and findings. Ask about mood, sleep, trauma and illness beliefs.",
      },
      claims: ["PSP-MUS-010"],
    },
    {
      id: "positive",
      kind: "sign",
      label: "Positive functional signs, or red flags of organic disease",
      from: [
        { id: "sensitise", verb: "is shown by", type: "reveals" },
        { id: "organic", verb: "is suggested by", type: "reveals" },
      ],
      why: {
        beginner: "Some examination signs show the nervous system is working but not being used normally; others warn of a hidden disease.",
        student: "Functional neurological disorder has positive signs (Hoover's sign, give-way weakness, tremor that entrains to another rhythm). Weight loss, fever, night sweats, objective neurological signs, rectal bleeding, new onset in older age or abnormal bloods are red flags.",
      },
      claims: ["PSP-MUS-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Targeted baseline tests normal; abnormal results redirect",
      from: [{ id: "organic", verb: "is sought with", type: "reveals" }],
      why: {
        beginner: "A sensible set of blood tests checks for common hidden illnesses.",
        student: "Full blood count, inflammatory markers, renal, liver, thyroid and bone profile, glucose or HbA1c, and coeliac serology when relevant. Normal results support the working diagnosis; new abnormalities need investigation.",
      },
      claims: ["PSP-MUS-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Iatrogenic harm, disability and missed disease",
      from: [
        { id: "cycle", verb: "can lead to", type: "risk" },
        { id: "organic", verb: "can be missed, causing", type: "risk" },
      ],
      why: {
        beginner: "Too many tests and treatments can cause harm and more worry, while real diseases can be overlooked if everything is put down to stress.",
        student: "Repeated investigation, incidental findings, unnecessary surgery, opioid dependence, loss of work and relationships, and diagnostic overshadowing of later organic disease. Suicide risk is raised with comorbid depression.",
      },
      claims: ["PSP-MUS-010"],
    },
  ],
  mindMap: [
    { label: "Functional syndromes", items: ["Irritable bowel syndrome", "Fibromyalgia", "Chronic fatigue syndrome", "Functional neurological disorder", "Non-cardiac chest pain", "Chronic pelvic pain"] },
    { label: "Psychiatric", items: ["Depression", "Anxiety and panic disorder", "Health anxiety", "Somatic symptom disorder", "Post-traumatic stress disorder"] },
    { label: "Deliberate (rare)", items: ["Factitious disorder", "Malingering (not a medical diagnosis)"] },
    { label: "Organic mimics", items: ["Multiple sclerosis", "Coeliac disease", "Thyroid, adrenal or parathyroid disease", "Connective tissue disease", "Malignancy"] },
    { label: "Red flags", items: ["Weight loss, fever or night sweats", "Objective neurological signs", "New symptoms after age 50", "Abnormal blood tests", "Suicidal thoughts"] },
    { label: "Key tests", items: ["Focused examination", "Baseline bloods", "Mood and anxiety screening", "Targeted tests only for new findings"] },
  ],
  presentation: {
    symptoms: [
      { text: "Several symptoms over months: pain, tiredness, bloating, dizziness", node: "multi", presents: ["fatigue", "abdominal-pain", "headache"] },
      { text: "Low mood, worry, panic or poor sleep", node: "distress", presents: ["altered-mood", "feeling-anxious", "sleep-problems"] },
      { text: "Past trauma or adverse experiences", node: "distress" },
      { text: "Frequent checking, seeking reassurance, avoiding activity", node: "cycle" },
      { text: "Weight loss, night sweats, bleeding or new neurological symptoms", node: "organic", presents: ["weight-loss", "night-sweats"] },
    ],
    signs: [
      { text: "Normal examination, or positive functional signs such as Hoover's sign", node: "positive", presents: ["limb-weakness"] },
      { text: "Objective signs: wasting, reflex changes, lymphadenopathy, joint swelling", node: "organic", presents: ["lymphadenopathy"] },
      { text: "Distress or disability out of proportion to findings", node: "multi" },
    ],
    labs: [
      { text: "Normal baseline bloods", node: "bloods", claims: ["PSP-MUS-020"] },
      { text: "Anaemia, raised inflammatory markers, abnormal calcium or thyroid function", node: "bloods", claims: ["PSP-MUS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history including ideas, concerns and expectations, and a focused physical examination",
        shows: {
          beginner: "Listens to the whole story and checks for signs of disease.",
          student: "Characterises symptoms, functional impact and beliefs; looks for positive functional signs and objective red flags.",
        },
        node: "multi",
        claims: ["PSP-MUS-020"],
      },
      { test: "Screen for depression, anxiety, trauma and suicidal thoughts with validated questionnaires and direct questions", shows: "Treatable comorbid mental illness and risk.", node: "distress", claims: ["PSP-MUS-020"] },
      { test: "Baseline bloods: full blood count, CRP or ESR, renal, liver, thyroid and bone profile, glucose or HbA1c; coeliac serology if relevant", shows: "Common organic causes.", node: "bloods", claims: ["PSP-MUS-020"] },
    ],
    confirmatory: [
      { test: "Targeted investigation or referral only for red flags or new objective findings", shows: "Organic disease, while avoiding cascades of low-value tests.", node: "organic", claims: ["PSP-MUS-020"] },
    ],
    definitive: [
      { test: "Review of the whole record by the named clinician, and specialist opinion where uncertainty remains", shows: "A positive diagnosis of a functional disorder, or a newly identified disease.", node: "positive", claims: ["PSP-MUS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acknowledge the symptoms as real; explore ideas, concerns and expectations; check for red flags and immediate risk, including suicidal thoughts", claims: ["PSP-MUS-020"] },
      { action: "Give a clear, positive explanation of how symptoms arise, avoiding 'nothing is wrong' or 'it's all in your head'", claims: ["PSP-MUS-020"] },
    ],
    firstLine: [
      { action: "One named clinician, regular scheduled appointments, agreed goals focused on function, and limits on further investigation unless something changes", claims: ["PSP-MUS-020"] },
      { action: "Treat comorbid depression or anxiety; sleep, activity pacing and graded return to function", claims: ["PSP-MUS-020"] },
    ],
    definitive: [
      { action: "Psychological therapy (for example cognitive behavioural therapy), physiotherapy for functional neurological disorder, and condition-specific treatment such as for irritable bowel syndrome", claims: ["PSP-MUS-020"] },
      { action: "Avoid escalating opioids and unnecessary procedures", claims: ["PSP-MUS-020"] },
    ],
    escalation: [
      { action: "New red flags: investigate or refer urgently. Suicidal thoughts: urgent mental health assessment. Severe or complex cases: liaison psychiatry or specialist persistent physical symptoms services", claims: ["PSP-MUS-020"] },
    ],
  },
  reasoning: [
    { answer: "The brain filters and interprets body signals, modulated by attention, mood and expectation." },
    { answer: "Sensitisation of the nervous system, emotional distress and maintaining cycles of worry and avoidance amplify signals; sometimes a disease is present but not yet found." },
    { answer: "Disability, loss of work, distress, iatrogenic harm from over-investigation and the risk of missing later disease." },
    { answer: "Multiple persistent symptoms with normal examination and tests, frequent consultations and high distress; sometimes positive functional signs." },
    { answer: "Most likely: functional syndromes, depression, anxiety and health anxiety. Dangerous or not to miss: undiagnosed organic disease (malignancy, multiple sclerosis, endocrine and connective tissue disease, coeliac disease), depression with suicide risk, and rarely factitious disorder." },
    { answer: "Weight loss, fever, night sweats, objective neurological signs, new onset in older age, abnormal bloods and suicidal thoughts." },
    { answer: "Validate, explain, assess risk, coordinate through one clinician with scheduled reviews, treat comorbidity and support function, while investigating only new findings." },
    { answer: "New objective findings or abnormal tests prompt investigation; suicidal thoughts prompt urgent assessment; persistent severe disability prompts specialist referral." },
  ],
  twist: {
    change: "At a planned review the same woman mentions she has lost 6 kg without trying and has started waking drenched in sweat.",
    consequence: "These are new red flags. The working diagnosis must be reopened: examine fully, repeat bloods and arrange appropriate investigation or urgent referral. A previous functional diagnosis does not protect against new disease.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a person can feel severe pain in the abdomen when the gut is structurally normal.",
      prompt: "How does the nervous system decide how loud a body signal feels?",
      keyPoints: ["Gut signals are normally gated below awareness", "Descending pathways and attention modulate this", "Sensitisation lowers thresholds", "Stress, anxiety and past illness increase sensitivity", "Normal gut activity is felt as pain"],
      model: "Gut afferent signals are normally damped by descending pathways so that ordinary motility is not felt. After infection, stress or with anxiety, these pathways and central processing can become sensitised, lowering thresholds, so normal distension and contraction are perceived as pain. The mechanism is supported for irritable bowel syndrome but not fully established.",
      rule: "Normal signal, loud volume.",
    },
    q2: {
      kind: "recognition",
      stem: "A 55-year-old man with a long history of functional abdominal pain says his pain is different now: it is constant, he has lost weight and he is passing dark stools.",
      prompt: "What is the key concern?",
      keyPoints: ["A change in pattern", "Weight loss", "Possible gastrointestinal bleeding", "Age over 50", "Possible new organic disease such as malignancy"],
      model: "New organic disease, such as an upper gastrointestinal malignancy or bleeding ulcer, must be excluded. A change in pattern, weight loss and melaena are red flags that need examination, bloods and urgent investigation, regardless of the previous functional diagnosis.",
      answerLabel: "New organic disease (diagnostic overshadowing risk)",
      rule: "New pattern, new look.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old woman has a weak right leg. When she flexes her left hip against resistance, her right hip extension becomes strong, though it is weak when tested directly. Reflexes and tone are normal.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Functional neurological disorder", why: "Correct. A positive Hoover's sign with normal reflexes and tone is a positive sign of functional weakness." },
        { text: "Multiple sclerosis", why: "Would usually show upper motor neurone signs such as brisk reflexes and increased tone.", errorType: "discrimination" },
        { text: "Malingering", why: "Functional symptoms are not under voluntary control; malingering is not inferred from Hoover's sign.", errorType: "knowledge" },
        { text: "Lumbar radiculopathy", why: "Would cause dermatomal sensory loss and reflex change.", errorType: "discrimination" },
        { text: "Stroke", why: "Would show upper motor neurone signs and usually facial or arm involvement.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Functional neurological disorder is diagnosed on positive clinical signs, not just normal tests.",
      rule: "Hoover positive: functional.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old man has had widespread aches and fatigue for a year. Examination is normal and baseline bloods are normal. He asks for a full-body MRI scan.",
      lead: "What is the most appropriate approach?",
      options: [
        { text: "Explain why further imaging is not indicated, and agree a plan with scheduled reviews", why: "Correct. Without red flags, low-value tests risk incidental findings and reinforce worry." },
        { text: "Arrange the MRI to reassure him", why: "Reassurance from tests is short-lived and incidental findings cause harm.", errorType: "application" },
        { text: "Refer to rheumatology urgently", why: "No objective features of inflammatory disease.", errorType: "threshold" },
        { text: "Repeat all blood tests monthly", why: "Repeated normal tests do not help and may increase anxiety.", errorType: "application" },
        { text: "Discharge from follow-up", why: "Continuity and scheduled reviews are central to management.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Targeted, not reflexive, investigation with clear explanation and continuity is safest.",
      rule: "Explain, don't scan.",
    },
    q5: {
      kind: "management",
      stem: "A 28-year-old woman with irritable bowel syndrome and fibromyalgia attends frequently with new symptoms. She scores highly on a depression questionnaire and says she sometimes wishes she would not wake up.",
      lead: "What is the most important next step?",
      options: [
        { text: "Assess suicide risk directly and agree a safety plan, with urgent mental health input if risk is high", why: "Correct. Passive suicidal thoughts must be explored before anything else." },
        { text: "Refer for cognitive behavioural therapy for irritable bowel syndrome", why: "Useful later, but risk comes first.", errorType: "sequencing" },
        { text: "Increase analgesia", why: "Does not address the risk and may add harm.", errorType: "application" },
        { text: "Arrange a colonoscopy", why: "No red flags for organic bowel disease.", errorType: "application" },
        { text: "Reassure that her symptoms are not serious", why: "Dismissive and misses the risk.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Depression commonly accompanies persistent physical symptoms; suicidal thoughts need direct, compassionate risk assessment.",
      rule: "Ask about suicide every time mood is low.",
      safetyCritical: true,
    },
  },
  levels: {
    "Brain filters and interprets body signals": { beginner: "The brain decides which body signals to notice" },
    "Nervous system becomes sensitised and amplifies signals (functional disorder)": { beginner: "Nerves turn the volume up" },
    "Emotional distress expressed through body symptoms": { beginner: "Stress shows up in the body" },
    "Worry, checking and avoidance maintain symptoms": { beginner: "Worry keeps symptoms going" },
    "Organic disease not yet identified": { beginner: "A hidden disease" },
    "Several persistent symptoms with normal tests and high disability": { beginner: "Many symptoms, normal tests" },
    "Positive functional signs, or red flags of organic disease": { beginner: "Signs that point one way or the other" },
    "Targeted baseline tests normal; abnormal results redirect": { beginner: "Sensible blood tests" },
    "Iatrogenic harm, disability and missed disease": { beginner: "Harm from tests, or a missed disease" },
  },
  enquiry: {
    opening: "Some conditions once thought to be 'unexplained' now have well-understood mechanisms, and the word itself is falling out of favour.",
    questions: [
      {
        question: "Are functional disorders best understood as disorders of brain prediction?",
        status: "emerging",
        answer: {
          beginner: "One idea is that the brain expects symptoms so strongly that it creates them. This helps explain why symptoms are real but tests are normal.",
          student: "Predictive processing models propose that strong prior expectations of symptoms, shaped by attention, previous illness and emotion, outweigh normal sensory input. Imaging studies in functional neurological disorder show altered activity in networks for agency and attention.",
          advanced: "The models fit many observations, including placebo and nocebo effects and the role of attention, but are hard to falsify and do not yet predict who will develop symptoms or respond to treatment.",
        },
        discriminate: "Do measured differences in sensory prediction precede, rather than follow, the onset of functional symptoms?",
        limits: "Most studies are small, cross-sectional and use laboratory tasks distant from everyday symptoms.",
        claims: ["PSP-MUS-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-MUS-010", text: "Interoception and descending modulation of body signals; central sensitisation and predictive processing in functional disorders; somatic expression of depression, anxiety and trauma; maintaining cycles of worry, checking and avoidance; organic mimics; positive functional neurological signs such as Hoover's sign; red flags; iatrogenic harm and diagnostic overshadowing. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-MUS-020", text: "History of ideas, concerns and expectations; focused examination; mood, anxiety, trauma and suicide screening; baseline bloods; targeted investigation only for red flags or new findings; validation and positive explanation; one named clinician with scheduled reviews; treatment of comorbid mental illness; cognitive behavioural therapy, physiotherapy for functional neurological disorder; avoiding escalating opioids and unnecessary procedures; urgent referral for red flags or suicide risk; liaison psychiatry. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
