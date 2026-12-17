import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Somatic symptom disorder (bodily distress disorder). Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management has not yet been checked against NICE or other UK guidance.
 */
export const somaticSymptomDisorder: TopicPage = {
  slug: "somatic-symptom-disorder",
  vignette: {
    text:
      "A 41-year-old teaching assistant sees her GP for the ninth time this year with abdominal pain, bloating, fatigue and aching limbs. Over three years she has seen four specialists; endoscopy, scans and repeated blood tests have been normal. She spends hours each day reading about her symptoms, has stopped work and exercise in case they make things worse, and feels that nobody is taking her seriously. Her father died of bowel cancer when she was twelve. Examination is normal.",
    question: "Her symptoms are real and her tests are normal. What is driving the disability, and what would help more than another test?",
    reveal:
      "Somatic symptom disorder. The diagnosis rests on persistent distressing symptoms together with excessive worry, time and behaviour devoted to them, not simply on the absence of disease. Attention to bodily sensations, alarming interpretations, avoidance and repeated investigation maintain the problem. Helpful care acknowledges the symptoms, explains how they are produced, offers regular planned review with one clinician, limits further tests to new objective signs, and uses cognitive behavioural therapy and graded return to activity.",
  },
  summary: {
    beginner:
      "In somatic symptom disorder a person has real, distressing physical symptoms, such as pain or tiredness, and becomes so worried and preoccupied by them that daily life is badly affected. Tests may show little or nothing. The symptoms are not imagined or put on. Treatment focuses on explanation, steady support from one doctor, talking therapy and gradually getting back to normal activity, and avoids endless tests.",
    student:
      "Somatic symptom disorder (DSM-5; bodily distress disorder in ICD-11) is one or more distressing or disabling physical symptoms with disproportionate thoughts, anxiety or time and energy devoted to them, persisting typically for more than six months. A medical explanation may or may not be present: the diagnosis is made on positive psychological features. It overlaps with the older terms somatisation disorder and medically unexplained symptoms. Distinguish from illness anxiety disorder (preoccupation with having a disease, few symptoms), functional neurological disorder (neurological symptoms with positive signs of inconsistency), factitious disorder and malingering (symptoms deliberately produced), depression, anxiety and undiagnosed physical disease. Management: validate, explain, one named clinician with regular scheduled appointments, proportionate investigation, cognitive behavioural therapy (CBT), graded activity, treatment of comorbid depression and anxiety, and avoidance of opioids, benzodiazepines and unnecessary procedures.",
    advanced:
      "Dualist language (symptoms as either physical or psychological) fits poorly with current models in which the brain's predictions about the body shape what is felt, so that strong expectations can generate or amplify symptoms without tissue damage. The older requirement that symptoms be medically unexplained was dropped because it was unreliable and stigmatising, but critics argue the newer criteria risk labelling people with undiagnosed or poorly understood disease.",
  },
  normal: {
    beginner: "The body produces harmless sensations all the time, such as twinges, gurgles and a racing heart. The brain usually filters most of them out as unimportant.",
    student: "Interoceptive signals are filtered and interpreted centrally; attention, expectation, mood and autonomic arousal alter how intense and how threatening a sensation feels. Most people have transient symptoms every week that never reach a doctor.",
    advanced: "Predictive processing models describe perception of the body as a combination of sensory input and prior expectation, weighted by their precision; pain modulation by descending pathways is one well-described example.",
  },
  keyPoints: [
    "The symptoms are real and not deliberately produced.",
    "Diagnosis rests on excessive thoughts, feelings and behaviours about symptoms, not on normal tests alone.",
    "Reassurance and repeated tests give brief relief and then feed the cycle.",
    "One clinician, regular planned reviews, clear explanation, CBT and graded activity.",
    "Reassess for new objective signs or red flags: physical disease can coexist.",
    "Avoid opioids, benzodiazepines and unnecessary procedures.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: childhood illness or adversity, anxiety, family illness",
      why: { beginner: "People who had a lot of illness around them as children, a hard childhood or an anxious nature are more prone to this.", student: "Childhood adversity, serious illness in the child or a parent, anxiety and depression, difficulty identifying emotions, and family or cultural patterns of expressing distress through the body." },
      claims: ["PSY-SSD-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: an illness, injury or period of stress",
      why: { beginner: "It often starts with a real illness or injury, or at a time of stress or loss.", student: "A physical illness, accident, life event or bereavement draws attention to the body and provides the first symptoms." },
      claims: ["PSY-SSD-010"],
    },
    {
      id: "attention",
      kind: "process",
      label: "Heightened attention to the body and alarming interpretation",
      from: [{ id: "predisposing", verb: "primes", type: "risk" }, { id: "precipitating", verb: "sets off", type: "causes" }],
      predict: "If a harmless sensation is read as a sign of serious disease, what happens to anxiety and to the sensation itself?",
      why: { beginner: "The person starts to scan the body for symptoms, notices more of them, and assumes the worst about what they mean.", student: "Selective attention and catastrophic misinterpretation of normal or minor sensations; cognitive behavioural models place this at the centre of the disorder." },
      claims: ["PSY-SSD-010"],
    },
    {
      id: "arousal",
      kind: "process",
      label: "Anxiety and autonomic arousal amplify sensations",
      from: [{ id: "attention", verb: "raises", type: "causes" }],
      uncertain: true,
      why: { beginner: "Worry makes the heart race, the muscles tense and the gut churn, which creates more sensations to worry about.", student: "Autonomic arousal, muscle tension, hyperventilation and poor sleep generate further symptoms; central amplification of bodily signals is proposed, though the neural mechanism is not established." },
      claims: ["PSY-SSD-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Persistent, distressing physical symptoms",
      from: [{ id: "arousal", verb: "produces and intensifies", type: "causes" }, { id: "attention", verb: "magnifies", type: "worsens" }],
      why: { beginner: "Pain, tiredness, gut, chest or other symptoms that are truly felt, often several at once and changing over time.", student: "Commonly pain, fatigue, gastrointestinal, cardiorespiratory and neurological symptoms, with disproportionate health anxiety and disability. The symptoms are not feigned." },
      claims: ["PSY-SSD-010"],
    },
    {
      id: "behaviour",
      kind: "process",
      label: "Perpetuating: checking, reassurance seeking, avoidance, repeated tests",
      from: [{ id: "symptoms", verb: "lead to", type: "causes" }],
      why: { beginner: "Checking, searching online, resting too much and going for more tests bring short relief but keep attention on the body and the fear alive.", student: "Reassurance and negative tests reduce anxiety briefly, which reinforces seeking them; avoidance of activity causes deconditioning and more symptoms; incidental findings and conflicting opinions strengthen illness beliefs. This loop feeds back to heightened attention." },
      claims: ["PSY-SSD-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Normal or minor findings on proportionate investigation",
      from: [{ id: "behaviour", verb: "results in", type: "reveals" }],
      why: { beginner: "Tests are normal or show small things that do not explain how bad the symptoms are.", student: "Investigations are normal or show incidental abnormalities. Screening questionnaires such as the PHQ-15 measure symptom burden, and the PHQ-9 and GAD-7 detect depression and anxiety." },
      claims: ["PSY-SSD-020"],
    },
    {
      id: "iatrogenic",
      kind: "complication",
      label: "Harm from tests, procedures and dependence-forming medicines",
      from: [{ id: "behaviour", verb: "exposes the person to", type: "risk" }],
      why: { beginner: "Each extra scan, operation or strong painkiller carries its own risks and can leave the person worse off.", student: "Complications of invasive investigation and surgery, radiation exposure, opioid and benzodiazepine dependence and polypharmacy." },
      claims: ["PSY-SSD-010"],
    },
    {
      id: "disability",
      kind: "complication",
      label: "Disability, depression and strained relationships with clinicians",
      from: [{ id: "symptoms", verb: "with avoidance lead to", type: "risk" }, { id: "behaviour", verb: "deepens", type: "worsens" }],
      why: { beginner: "Work, family life and mood suffer, and the person and their doctors can end up frustrated with each other.", student: "Loss of employment and role, comorbid depression and anxiety with an associated suicide risk, and breakdown of trust that makes care fragmented." },
      claims: ["PSY-SSD-010"],
    },
  ],
  mindMap: [
    { label: "Predisposing", items: ["Childhood adversity", "Illness in the family", "Anxiety and depression", "Difficulty naming emotions"] },
    { label: "Maintaining", items: ["Body scanning", "Catastrophic thoughts", "Reassurance seeking", "Avoidance and deconditioning", "Repeated investigation"] },
    { label: "Tell apart", items: ["Illness anxiety disorder", "Functional neurological disorder", "Factitious disorder", "Malingering", "Depression", "Undiagnosed physical disease"] },
    { label: "Management", items: ["Validation and explanation", "Named clinician", "Scheduled reviews", "Cognitive behavioural therapy", "Graded activity", "Treat depression and anxiety"] },
    { label: "Avoid", items: ["Opioids", "Benzodiazepines", "Unnecessary procedures", "Saying it is all in the mind"] },
  ],
  presentation: {
    symptoms: [
      { text: "Multiple or shifting physical symptoms over months to years", node: "symptoms", presents: ["medically-unexplained-symptoms-presentation"] },
      { text: "Pain, fatigue and gut symptoms without a sufficient physical cause", node: "symptoms", presents: ["pain-management-acute-and-chronic", "fatigue", "abdominal-pain"] },
      { text: "Persistent worry about the seriousness of symptoms", node: "attention", presents: ["feeling-anxious"] },
      { text: "Much time spent checking, researching and attending appointments", node: "behaviour" },
      { text: "Low mood", node: "disability", presents: ["altered-mood"] },
    ],
    signs: [
      { text: "Normal or minor findings on examination", node: "tests" },
      { text: "Mental state: preoccupation with symptoms, anxious affect, beliefs open to discussion and not delusional", node: "attention" },
      { text: "Reduced activity and deconditioning", node: "disability", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
    ],
    labs: [
      { text: "Proportionate investigations normal", node: "tests" },
      { text: "High symptom-burden score on a questionnaire such as the PHQ-15", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      { test: "Full history of every symptom, the person's ideas, concerns and expectations, and a thorough examination", shows: { beginner: "Being listened to and examined properly is itself part of the treatment, and it finds any sign that needs testing.", student: "Establishes the pattern, the beliefs and behaviours that define the disorder, the psychosocial context and any red flags. A review of past records avoids repeating tests." }, node: "attention", claims: ["PSY-SSD-020"] },
      { test: "Proportionate first-line tests chosen for the symptoms, explained in advance", shows: "Exclude common treatable causes. Explaining beforehand that results are likely to be normal makes a normal result more reassuring.", node: "tests", claims: ["PSY-SSD-020"] },
    ],
    confirmatory: [
      { test: "Screen for depression and anxiety (for example PHQ-9 and GAD-7) and ask about suicidal thoughts", shows: "Comorbid mood and anxiety disorders are common and treatable.", node: "disability", claims: ["PSY-SSD-020"] },
    ],
    definitive: [
      { test: "Further investigation only for new symptoms, objective signs or red flags", shows: "Avoids the harms of repeated testing while keeping watch for physical disease.", node: "iatrogenic", claims: ["PSY-SSD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acknowledge that the symptoms are real and distressing, and give a positive explanation of how they arise and are maintained", claims: ["PSY-SSD-020"] },
    ],
    firstLine: [
      { action: "One named clinician with regular, planned appointments that do not depend on new symptoms; coordinate care and limit referrals", claims: ["PSY-SSD-020"] },
      { action: "Agree goals based on function; encourage graded return to activity, sleep routine and reduced checking", claims: ["PSY-SSD-020"] },
      { action: "Treat comorbid depression and anxiety", claims: ["PSY-SSD-020"] },
    ],
    definitive: [
      { action: "Cognitive behavioural therapy aimed at attention, illness beliefs and avoidance, through talking therapies or liaison psychiatry", detail: "An antidepressant may help when depression, anxiety or chronic pain is prominent.", claims: ["PSY-SSD-020"] },
    ],
    escalation: [
      { action: "Severe, complex or long-standing illness: referral to liaison psychiatry or a specialist persistent physical symptoms service, with a shared plan across primary and secondary care; review medicines and avoid starting opioids or benzodiazepines", claims: ["PSY-SSD-020"] },
    ],
  },
  reasoning: [
    { answer: "The body generates frequent harmless sensations, which the brain normally filters and ignores." },
    { answer: "Attention fixes on bodily sensations and they are read as signs of serious disease." },
    { answer: "Anxiety and arousal amplify symptoms; checking, avoidance and repeated tests maintain them and cause disability and iatrogenic harm." },
    { answer: "Long-standing multiple symptoms with marked worry and time devoted to them, frequent attendance and normal investigations." },
    { answer: "Undiagnosed physical disease, depression, anxiety and panic, illness anxiety disorder, functional neurological disorder, factitious disorder, malingering." },
    { answer: "New objective signs, weight loss, bleeding or other red flags need investigation on their merits; ask about suicidal thoughts." },
    { answer: "Break the maintaining cycle: validate, explain, give continuity, restore activity and treat thoughts and behaviours with CBT." },
    { answer: "A new objective finding reopens the physical differential; deliberate production of symptoms changes the diagnosis altogether." },
  ],
  twist: {
    change: "At her next planned review she reports three weeks of rectal bleeding and has lost weight, and her haemoglobin has fallen.",
    consequence: "New objective findings and red flags must be investigated urgently in their own right: a diagnosis of somatic symptom disorder never rules out new physical disease.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how reassurance and a normal test result can make somatic symptoms worse over time.",
      prompt: "Describe the cycle.",
      keyPoints: ["Symptom read as dangerous, anxiety rises", "Reassurance or a normal test brings brief relief", "Relief reinforces seeking reassurance", "Attention stays on the body; doubt returns and symptoms persist"],
      model: "A sensation is interpreted as serious, which raises anxiety and arousal and so amplifies the sensation. A normal test relieves the anxiety briefly, which rewards seeking tests and reassurance. The underlying habit of scanning and alarming interpretation is unchanged, so doubt returns, sometimes fed by incidental findings, and the cycle repeats.",
      rule: "Short-term relief, long-term maintenance.",
    },
    q2: {
      kind: "recognition",
      stem: "A healthy 35-year-old man has no symptoms apart from an occasional skipped heartbeat, but for a year has been convinced he has heart disease despite normal tests, and checks his pulse many times a day.",
      prompt: "Which diagnosis fits better than somatic symptom disorder, and why?",
      keyPoints: ["Few or no somatic symptoms", "Preoccupation with having a serious disease", "Checking behaviour", "Illness anxiety disorder"],
      model: "Illness anxiety disorder (health anxiety): the problem is fear of having a disease with minimal symptoms, whereas somatic symptom disorder centres on distressing symptoms themselves.",
      answerLabel: "Illness anxiety disorder",
      rule: "Fear of disease versus burden of symptoms.",
    },
    q3: {
      kind: "management",
      stem: "A woman with somatic symptom disorder attends urgently most weeks with fluctuating symptoms and normal examinations, seeing a different doctor each time.",
      lead: "Which change to her care is most likely to help?",
      options: [
        { text: "Regular scheduled appointments with one named doctor", why: "Correct. Continuity and planned review reduce crisis attendance and repeated testing." },
        { text: "Referral to a new specialist for each symptom", why: "Fragments care and multiplies investigations.", errorType: "application" },
        { text: "Tell her nothing is wrong and discharge her", why: "Invalidating; the symptoms are real and she will seek help elsewhere.", errorType: "mechanism" },
        { text: "Start a regular opioid for the pain", why: "Risk of dependence without benefit.", errorType: "knowledge" },
        { text: "Repeat all previous investigations to reassure her", why: "Reinforces the cycle and risks incidental findings.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "A single clinician offering planned reviews, explanation and proportionate investigation is the basis of management.",
      rule: "Continuity over crisis.",
    },
    q4: {
      kind: "management",
      stem: "A man with long-standing somatic symptom disorder accepts that worry and avoidance are making his symptoms worse and asks what treatment has the best evidence.",
      lead: "Which should be offered?",
      options: [
        { text: "Cognitive behavioural therapy", why: "Correct. Targets attention, beliefs and avoidance, with graded activity." },
        { text: "Long-term benzodiazepine", why: "Dependence and no lasting benefit.", errorType: "knowledge" },
        { text: "Exploratory surgery", why: "Harmful without an indication.", errorType: "application" },
        { text: "Antipsychotic medicine", why: "His beliefs are not delusional.", errorType: "discrimination" },
        { text: "Complete rest until symptoms resolve", why: "Rest causes deconditioning and maintains symptoms.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "CBT and graded activity address the maintaining factors; medicines have a supporting role for comorbid conditions.",
      rule: "Treat the cycle, not each symptom.",
    },
    q5: {
      kind: "discrimination",
      stem: "A patient is found to have been adding blood to her urine samples. There is no financial or legal gain; she appears to want to be cared for as a patient.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Factitious disorder", why: "Correct. Symptoms deliberately produced, with the aim of taking the sick role." },
        { text: "Somatic symptom disorder", why: "Symptoms are not intentionally produced.", errorType: "discrimination" },
        { text: "Malingering", why: "Deliberate, but for an external gain such as money or avoiding prosecution.", errorType: "discrimination" },
        { text: "Illness anxiety disorder", why: "Fear of disease, without fabrication.", errorType: "discrimination" },
        { text: "Functional neurological disorder", why: "Neurological symptoms that are not consciously produced.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Intentional production separates factitious disorder and malingering from somatic symptom disorder; the motive separates the two from each other.",
      rule: "Deliberate and for the sick role: factitious.",
    },
  },
  levels: {
    "Predisposing: childhood illness or adversity, anxiety, family illness": { beginner: "A higher starting risk" },
    "Precipitating: an illness, injury or period of stress": { beginner: "An illness or stress starts it" },
    "Heightened attention to the body and alarming interpretation": { beginner: "Watching the body and fearing the worst" },
    "Anxiety and autonomic arousal amplify sensations": { beginner: "Worry makes symptoms stronger" },
    "Persistent, distressing physical symptoms": { beginner: "Real symptoms that will not go away" },
    "Perpetuating: checking, reassurance seeking, avoidance, repeated tests": { beginner: "Checking and avoiding keep it going" },
    "Normal or minor findings on proportionate investigation": { beginner: "Tests are normal" },
    "Harm from tests, procedures and dependence-forming medicines": { beginner: "Harm from too many tests and medicines" },
    "Disability, depression and strained relationships with clinicians": { beginner: "Life and mood suffer" },
  },
  enquiry: {
    opening: "A symptom can be completely real to the person who feels it and yet leave no trace on any test.",
    questions: [
      {
        question: "How can the brain produce a physical symptom when the tissue is healthy?",
        status: "emerging",
        answer: {
          beginner: "What we feel is the brain's best guess about the body, built from signals coming in and from what it expects. If the brain strongly expects pain or illness, it can produce the feeling with very little signal, in the same way that fear can make the heart pound.",
          student: "Predictive processing accounts propose that perception combines sensory input with prior expectations. Overly strong or precise expectations of symptoms, reinforced by attention and threat, can dominate weak or normal bodily input and be experienced as real symptoms. Placebo and nocebo effects show that expectation alters symptoms.",
          advanced: "The model unifies somatic symptom and functional disorders and explains why attention and reassurance behaviours matter, but direct evidence in patients is limited, the neural implementation is uncertain, and it does not yet predict who will develop which symptoms.",
        },
        discriminate: "Do treatments that change expectations and attention reduce symptoms more than equally supportive treatments that do not?",
        limits: "Much of the evidence comes from experiments in healthy volunteers and from pain research and has been extended by analogy.",
        claims: ["PSY-SSD-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-SSD-010", text: "Definition of somatic symptom disorder and bodily distress disorder, predisposing and precipitating factors, the cognitive behavioural model of attention, misinterpretation, arousal and maintaining behaviours, differential diagnoses including illness anxiety, functional neurological and factitious disorders and malingering, iatrogenic harm, disability and predictive processing accounts. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-SSD-020", text: "Thorough assessment with proportionate, pre-explained investigation, screening for depression and anxiety, validation and positive explanation, a named clinician with scheduled reviews, function-based goals and graded activity, cognitive behavioural therapy, treatment of comorbid disorders, avoidance of opioids, benzodiazepines and unnecessary procedures, reinvestigation only for new signs or red flags, and referral to liaison psychiatry for severe illness. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
