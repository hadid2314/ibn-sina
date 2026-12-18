import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Medically unexplained symptoms (persistent physical symptoms). Fast-pass teaching draft, not clinically reviewed.
 * Mechanism built on a biopsychosocial model; uncertain links are marked.
 * Investigation and management written from general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const medicallyUnexplainedSymptoms: TopicPage = {
  slug: "medically-unexplained-symptoms",
  vignette: {
    text:
      "A 34-year-old man has seen his GP eleven times this year with chest tightness, palpitations, stomach cramps and tingling in his hands. He has had two normal ECGs, a normal 24-hour heart monitor, normal blood tests and a normal endoscopy. Each normal result brings brief relief, then a new symptom. He lost his job last year and his father died suddenly of a heart attack. He says, \"Something must be wrong; nobody is finding it.\"",
    question: "How can real, distressing physical symptoms persist when every test is normal, and why do more tests not help?",
    reveal:
      "Persistent physical symptoms not explained by structural disease (medically unexplained symptoms). The symptoms are real and arise from how the body and brain generate and interpret bodily signals, shaped by stress, attention, mood and past experience. Repeated normal tests do not resolve the worry and can reinforce it. Management is a consistent relationship with one clinician, a positive explanation, scheduled reviews, treating anxiety or depression, and psychological therapy, while staying alert to new objective signs.",
  },
  summary: {
    beginner:
      "Sometimes people have real physical symptoms, such as pain, tiredness, dizziness or a racing heart, but tests do not show a disease that explains them. The symptoms are not imagined. They come from the way the body and the brain work together, and stress, worry and past experiences can turn them up. Understanding this, and having one trusted doctor, helps more than repeated tests.",
    student:
      "Medically unexplained symptoms (MUS), also called persistent physical symptoms or functional symptoms, are physical symptoms lasting several months that cause distress or disability and are not adequately explained by structural disease. They are common in primary care and in every specialty, and include functional syndromes (irritable bowel syndrome, fibromyalgia, functional neurological disorder, non-cardiac chest pain). Psychiatric classifications use 'somatic symptom disorder', which centres on disproportionate thoughts, feelings and behaviours rather than on the absence of explanation. Approach: careful assessment once, recognising red flags; a positive explanation; avoid unnecessary investigation; regular scheduled appointments with one clinician; treat comorbid depression and anxiety; cognitive behavioural therapy (CBT) and graded activity; specialist (liaison psychiatry or functional disorder) services for severe cases.",
    advanced:
      "The term 'unexplained' is increasingly criticised: many functional disorders have positive clinical features (for example Hoover's sign in functional weakness) and plausible mechanisms involving altered central processing. Predictive processing models suggest the brain's expectations shape perceived bodily sensation, but these remain hypotheses. Organic disease and functional symptoms often coexist, and diagnostic overshadowing can delay recognition of new disease.",
  },
  normal: {
    beginner: "The body sends a constant stream of signals (heartbeat, gut movement, muscle tension). The brain filters most of them out.",
    student:
      "Interoception is the sensing of internal body states. Signals are modulated by attention, emotion and expectation; normal sensations such as palpitations, gut cramps and tingling are common in healthy people and usually go unnoticed.",
    advanced: "Perception combines incoming signals with prior expectations; when expectation is weighted heavily, sensations can be experienced in the absence of matching peripheral input.",
  },
  keyPoints: [
    "The symptoms are real; 'unexplained' means not explained by structural disease, not imagined.",
    "Biopsychosocial model: predisposing, precipitating and perpetuating factors.",
    "Assess carefully once, look for red flags, then avoid repeated tests that reinforce worry.",
    "One named clinician, scheduled (not symptom-driven) appointments and a positive explanation.",
    "Treat coexisting anxiety and depression; CBT helps many; stay alert to new objective findings.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing and precipitating factors",
      why: {
        beginner: "Past difficult experiences, worry, illness in the family, or a recent stress or infection can set things off.",
        student: "Predisposing: childhood adversity, anxious temperament, illness experience in family. Precipitating: life events, infection, injury, a frightening symptom. None is necessary and many people have none identifiable.",
      },
      claims: ["GM-MUS-010"],
    },
    {
      id: "arousal",
      kind: "process",
      label: "Stress arousal changes body function",
      from: [{ id: "predisposing", verb: "activates", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Stress speeds the heart, tenses muscles, upsets the gut and changes breathing.",
        student: "Sympathetic activation, hyperventilation (tingling, chest tightness), muscle tension (pain, headache) and altered gut motility produce genuine sensations; how much this explains varies between people.",
      },
      claims: ["GM-MUS-010"],
    },
    {
      id: "attention",
      kind: "process",
      label: "Heightened attention and threat appraisal of body sensations",
      from: [
        { id: "predisposing", verb: "primes", type: "causes" },
        { id: "arousal", verb: "provides sensations for", type: "worsens" },
      ],
      uncertain: true,
      predict: "If someone watches their heartbeat closely after a relative's heart attack, what happens to how often they notice it?",
      why: {
        beginner: "Paying close attention to the body, and fearing what sensations mean, makes them feel stronger.",
        student: "Monitoring and catastrophic interpretation amplify normal sensations; central processing and expectation may generate symptoms directly (a hypothesis rather than an established mechanism).",
      },
      claims: ["GM-MUS-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Persistent physical symptoms",
      from: [{ id: "attention", verb: "is experienced as", type: "causes" }],
      why: {
        beginner: "Real pain, tiredness, dizziness, palpitations or bowel upset that keep coming back.",
        student: "Often several systems; common clusters form functional syndromes (irritable bowel, fibromyalgia, chronic pelvic pain, functional neurological disorder, non-cardiac chest pain).",
      },
      claims: ["GM-MUS-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Normal or non-explanatory investigations",
      from: [{ id: "symptoms", verb: "prompts tests that are", type: "reveals" }],
      why: {
        beginner: "Tests are normal or show small things that do not explain the symptoms.",
        student: "Minor incidental abnormalities are common and can be misattributed; reassurance from normal tests is often short-lived.",
      },
      claims: ["GM-MUS-020"],
    },
    {
      id: "cycle",
      kind: "process",
      label: "Worry, reassurance-seeking, avoidance and deconditioning",
      from: [
        { id: "tests", verb: "fails to settle worry, driving", type: "worsens" },
        { id: "symptoms", verb: "leads to", type: "causes" },
      ],
      uncertain: true,
      why: {
        beginner: "Worry leads to more appointments and avoiding activity, which keeps the symptoms going.",
        student: "Perpetuating factors: illness worry, repeated checking and consultation, avoidance, deconditioning, low mood, poor sleep, and sometimes benefit or work pressures; the weight of each differs between people.",
      },
      claims: ["GM-MUS-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Disability and harm from over-investigation",
      from: [{ id: "cycle", verb: "results in", type: "risk" }],
      why: "Loss of work and roles, radiation, procedures and operations with complications, and dependence on opioids or other medicines prescribed for symptoms.",
      claims: ["GM-MUS-020"],
    },
    {
      id: "overshadowing",
      kind: "complication",
      label: "Missed organic disease from diagnostic overshadowing",
      from: [{ id: "symptoms", verb: "if all new symptoms are attributed to it, risks", type: "risk" }],
      why: "People with functional symptoms develop ordinary diseases too; new objective signs or a change in pattern need fresh assessment.",
      claims: ["GM-MUS-020"],
    },
  ],
  mindMap: [
    { label: "Three Ps", items: ["Predisposing", "Precipitating", "Perpetuating"] },
    { label: "Functional syndromes", items: ["Irritable bowel syndrome", "Fibromyalgia", "Functional neurological disorder", "Non-cardiac chest pain", "Chronic pelvic pain"] },
    { label: "Comorbidity", items: ["Depression", "Anxiety", "Health anxiety", "Trauma"] },
    { label: "Management", items: ["One clinician", "Scheduled reviews", "Positive explanation", "CBT", "Graded activity", "Treat mood"] },
    { label: "Avoid", items: ["Repeated tests", "'It's all in your head'", "Escalating opioids", "Unnecessary surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pain (chest, abdomen, back, head), fatigue, dizziness or palpitations persisting for months", node: "symptoms", presents: ["medically-unexplained-symptoms-presentation", "chest-pain", "palpitations", "fatigue"], claims: ["GM-MUS-010"] },
      { text: "Tingling and breathlessness from over-breathing", node: "arousal", presents: ["altered-sensation-numbness-and-tingling", "breathlessness"] },
      { text: "Bowel upset with cramps", node: "arousal", presents: ["abdominal-pain", "bowel-habit-change"] },
      { text: "Worry about illness, low mood or anxiety", node: "cycle", presents: ["feeling-anxious", "altered-mood"] },
    ],
    signs: [
      { text: "Examination normal or with positive functional signs", node: "symptoms" },
      { text: "No weight loss, fever or objective neurological deficit", node: "tests" },
    ],
    labs: [
      { text: "Appropriate baseline tests normal", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history (including the person's ideas, concerns and expectations, mood and life events) and thorough examination",
        shows: {
          beginner: "Listening carefully and examining properly is itself part of the treatment.",
          student: "Identifies red flags, positive functional features, depression and anxiety, and what the person fears the symptom means.",
        },
        node: "symptoms",
        claims: ["GM-MUS-020"],
      },
      { test: "Targeted baseline tests chosen by symptoms (for example FBC, thyroid function, ECG)", shows: "Exclude common relevant disease once; agree in advance what normal results will mean.", node: "tests", claims: ["GM-MUS-020"] },
    ],
    confirmatory: [
      { test: "Screening questionnaires for depression and anxiety", shows: "Common, treatable comorbidity that amplifies symptoms.", node: "cycle", claims: ["GM-MUS-020"] },
    ],
    definitive: [
      { test: "Further investigation only for new objective findings or red flags", shows: "Avoids the cascade while not missing new disease.", node: "overshadowing", claims: ["GM-MUS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acknowledge the symptoms are real; avoid saying 'there is nothing wrong'; explore concerns", claims: ["GM-MUS-020"] },
    ],
    firstLine: [
      { action: "Give a positive explanation linking body, stress and attention (for example how over-breathing causes tingling); name a functional diagnosis when one fits", claims: ["GM-MUS-020"] },
      { action: "One named clinician with regular scheduled appointments, and a shared summary to reduce repeated referrals and tests", claims: ["GM-MUS-020"] },
    ],
    definitive: [
      { action: "Cognitive behavioural therapy or other psychological therapy; graded return to activity; treat depression or anxiety, including antidepressants where indicated", claims: ["GM-MUS-020"] },
    ],
    escalation: [
      { action: "Severe or complex cases: liaison psychiatry or specialist functional disorder services; review and reduce harmful medicines; reassess fully if new objective signs appear", claims: ["GM-MUS-020"] },
    ],
  },
  reasoning: [
    { answer: "The brain filters and interprets a constant flow of bodily signals, modulated by attention, emotion and expectation." },
    { answer: "Stress arousal, heightened attention and threat appraisal amplify or generate sensations (mechanisms partly hypothetical)." },
    { answer: "Persistent symptoms drive worry, consultations and avoidance, which keep them going." },
    { answer: "Multiple or persistent physical symptoms with normal examination and tests, often with distress." },
    { answer: "Organic disease (thyroid disease, coeliac disease, inflammatory bowel disease, multiple sclerosis, early cancer), depression, anxiety disorders, health anxiety, and rarely factitious disorder." },
    { answer: "Weight loss, fever, night sweats, bleeding, objective neurological signs, new symptoms in older age, and suicidal thoughts." },
    { answer: "Validate, explain positively, stop the test cycle, schedule care, and treat perpetuating factors and mood." },
    { answer: "New objective findings mean reassessment; severe disability or risk needs specialist services." },
  ],
  twist: {
    change: "Months later he reports new rectal bleeding and has lost weight without trying.",
    consequence: "These are objective red flags and must be investigated on their own merits; a history of unexplained symptoms does not protect against new disease (diagnostic overshadowing).",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how worry about heart disease could make someone feel palpitations and chest tightness more often.",
      prompt: "Think about arousal, attention and interpretation.",
      keyPoints: ["Anxiety raises sympathetic activity and breathing", "Attention to the chest increases noticing normal sensations", "Sensations are interpreted as danger", "This raises anxiety further, a cycle"],
      model: "Worry activates the stress response, speeding the heart and changing breathing, which produces real sensations. Close attention to the chest makes ordinary sensations noticeable, and interpreting them as heart disease increases fear, which feeds more arousal and attention.",
      rule: "Arousal, attention, interpretation: a loop.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman has had abdominal pain, headaches and back pain for two years with normal examinations and investigations across three specialties. She is distressed and asks for another scan.",
      prompt: "What is the overall approach?",
      keyPoints: ["Symptoms are real", "Positive explanation rather than 'nothing wrong'", "Avoid further unnecessary tests", "One clinician with scheduled reviews and psychological therapy"],
      model: "Persistent physical symptoms not explained by structural disease. Acknowledge them, explain positively, agree a plan with one clinician and scheduled reviews, avoid further tests without new findings, and offer CBT and treatment for any mood disorder.",
      answerLabel: "Persistent physical symptoms: explain and coordinate",
      rule: "Validate, explain, coordinate.",
    },
    q3: {
      kind: "management",
      stem: "A GP sees a man with persistent physical symptoms who attends at short notice almost weekly with new complaints. Tests have been normal.",
      lead: "Which change is most likely to help?",
      options: [
        { text: "Regular scheduled appointments with the same clinician", why: "Correct. Removes the need to have a new symptom to be seen and builds a consistent relationship." },
        { text: "Refer to a different specialist each time", why: "Fragments care and adds tests.", errorType: "application" },
        { text: "Tell him the symptoms are imaginary", why: "Damages trust and is inaccurate.", errorType: "knowledge" },
        { text: "Arrange a whole-body MRI to reassure him", why: "Reassurance from tests is short-lived and incidental findings add worry.", errorType: "mechanism" },
        { text: "Start a regular opioid for his pains", why: "Risks dependence without benefit.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Time-contingent rather than symptom-contingent care reduces urgent attendance and helps engagement.",
      rule: "Book the next visit; don't wait for a symptom.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman with long-standing functional abdominal pain now has iron deficiency anaemia and has lost weight.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Investigate the new findings, including referral for endoscopy", why: "Correct. Objective red flags need investigation whatever the history." },
        { text: "Reassure: this fits her known functional disorder", why: "Diagnostic overshadowing; anaemia and weight loss are not functional.", errorType: "discrimination" },
        { text: "Increase her antidepressant", why: "Does not address new objective findings.", errorType: "application" },
        { text: "Refer to psychology only", why: "Misses possible organic disease.", errorType: "discrimination" },
        { text: "Repeat the blood count in a year", why: "Unsafe delay.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Functional symptoms and organic disease can coexist; new objective signs restart the diagnostic process.",
      rule: "New signs, new look.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature best distinguishes somatic symptom disorder from simply having symptoms without a structural explanation?",
      lead: "Choose one.",
      options: [
        { text: "Disproportionate, persistent thoughts, feelings or behaviours about the symptoms", why: "Correct. The diagnosis rests on the psychological response, not on the absence of a medical explanation." },
        { text: "Normal investigations", why: "Not required and not sufficient for the diagnosis.", errorType: "knowledge" },
        { text: "Symptoms in more than one organ system", why: "Common but not the defining feature.", errorType: "discrimination" },
        { text: "Deliberately produced symptoms", why: "Suggests factitious disorder or malingering.", errorType: "discrimination" },
        { text: "A known medical condition", why: "Somatic symptom disorder can coexist with medical illness.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Symptoms are not feigned; the disorder is defined by excessive distress and preoccupation.",
      rule: "It's the response, not the absence of a cause.",
    },
  },
  levels: {
    "Predisposing and precipitating factors": { beginner: "Past experiences and recent stress" },
    "Stress arousal changes body function": { beginner: "Stress changes how the body works" },
    "Heightened attention and threat appraisal of body sensations": { beginner: "Noticing and fearing body feelings" },
    "Persistent physical symptoms": { beginner: "Real symptoms that keep coming" },
    "Normal or non-explanatory investigations": { beginner: "Tests are normal" },
    "Worry, reassurance-seeking, avoidance and deconditioning": { beginner: "Worry and avoiding things keep it going" },
    "Disability and harm from over-investigation": { beginner: "Lost work and harm from too many tests" },
    "Missed organic disease from diagnostic overshadowing": { beginner: "New illness can be missed" },
  },
  enquiry: {
    opening: "Some symptoms are felt clearly but leave no trace on scans. How can the brain produce a sensation without a matching signal from the body?",
    questions: [
      {
        question: "Do 'predictive processing' models explain persistent physical symptoms?",
        status: "debated",
        answer: {
          beginner: "One idea is that the brain predicts what the body will feel, and strong predictions can create real sensations. It is a promising theory, not a proven fact.",
          student: "In this model perception combines incoming signals with prior expectations; if expectations of symptoms are strong and precise, the brain may perceive symptoms with little peripheral input. It fits findings on attention, placebo and nocebo effects.",
          advanced: "Supporting evidence comes from experimental symptom perception and neuroimaging, but the model is flexible enough to fit many results, making it hard to falsify. It does not yet predict who will develop symptoms or which treatment will work.",
        },
        discriminate: "Do people with persistent symptoms rely more on expectation than on bodily input in controlled perception tasks, and does this change with successful treatment?",
        limits: "Small laboratory studies; uncertain relevance to everyday symptoms; heterogeneous patient groups.",
        claims: ["GM-MUS-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-MUS-010", text: "Biopsychosocial model of persistent physical symptoms: predisposing, precipitating and perpetuating factors, stress arousal and hyperventilation, attention and threat appraisal (partly hypothetical), functional syndromes, somatic symptom disorder definition, positive functional signs, and the debated predictive processing model. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-MUS-020", text: "Thorough single assessment with red flag review and targeted baseline tests; screen for depression and anxiety; avoid repeated investigation unless new objective findings; acknowledge symptoms and give a positive explanation; one named clinician with scheduled appointments and shared care summary; CBT, graded activity and treatment of mood disorder; liaison psychiatry or specialist functional services for severe cases; reduce harmful medicines; guard against diagnostic overshadowing. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
