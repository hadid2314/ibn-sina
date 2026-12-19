import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Thought disorder: disorganised form of thinking shown in speech, how it arises, and how to separate its main causes
 * (schizophrenia and other psychoses, mania, delirium and other organic states, intoxication) from language disorders
 * that mimic it. Built on the biopsychosocial model. Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const thoughtDisorder: TopicPage = {
  slug: "thought-disorder",
  vignette: {
    text:
      "A 21-year-old university student is brought to the GP by his mother. Over 6 months he has withdrawn to his room, stopped attending lectures and neglected washing. In conversation his answers drift from topic to topic with no clear link, he stops mid-sentence and says his thoughts have been taken away, and he uses a word, \"glassbrain\", that he says explains everything. He is alert and oriented, with no fever. He has smoked cannabis daily for 2 years.",
    question: "What is the most likely cause of his disordered thinking, and what should happen first?",
    reveal:
      "Formal thought disorder (loosening of associations, thought blocking and a neologism) with thought withdrawal, social withdrawal and self-neglect in a young man: a first episode of psychosis, most likely schizophrenia, with heavy cannabis use as a possible contributor. Clear consciousness and a gradual course make delirium unlikely. First assess safety (risk to self and others, suicidal thoughts), check for physical causes (bloods, urine drug screen, neurological examination) and refer urgently to the early intervention in psychosis team.",
  },
  summary: {
    beginner:
      "Thought disorder means a person's thinking has become muddled, so their speech is hard to follow: they jump between ideas, lose the thread or invent words. It is most often seen in serious mental illnesses such as schizophrenia and in very high mood (mania), but it can also come from confusion due to physical illness, drugs or a brain problem. Doctors listen carefully to the speech, check for physical causes and arrange specialist help.",
    student:
      "Formal thought disorder is a disturbance in the form (organisation) of thought, inferred from speech, as opposed to disordered content (delusions). Features: loosening of associations (derailment, knight's move thinking), tangentiality, circumstantiality, flight of ideas with pressure of speech (mania), thought blocking, neologisms, word salad, perseveration and clang associations. Main causes: schizophrenia and other psychotic disorders, mania, delirium, intoxication or withdrawal, dementia and frontal lesions. Distinguish from aphasia (a language disorder, usually from stroke). Assess with a mental state examination (MSE), cognitive and neurological examination, collateral history, bloods, urine drug screen and neuroimaging when indicated.",
    advanced:
      "Thought disorder exists on a continuum and mild forms occur in healthy people when tired or anxious; positive features (derailment, pressure) and negative ones (poverty of speech, poverty of content) behave differently and track different outcomes. Distinguishing fluent aphasia from schizophrenic speech can be hard: aphasia tends to show word-finding errors and impaired comprehension and repetition, while psychotic speech has preserved grammar but disorganised meaning.",
  },
  normal: {
    beginner: "Normally our thoughts follow one another in a sensible order, so what we say makes sense and stays on the point.",
    student:
      "Goal-directed thinking links ideas logically toward an end; executive control (prefrontal cortex) holds the goal in mind and filters irrelevant associations, while language areas (Broca and Wernicke areas) turn thought into speech.",
    advanced: "Cognitive accounts of thought disorder invoke impaired context processing and semantic memory activation spreading too widely; dopaminergic and glutamatergic dysfunction are proposed substrates, but the links are not settled.",
  },
  keyPoints: [
    "Thought disorder is a problem of the form of thought, judged from speech; delusions are problems of content.",
    "Loosening of associations, blocking and neologisms suggest schizophrenia; flight of ideas with pressure of speech suggests mania.",
    "Clouded consciousness, inattention and an acute onset suggest delirium: a medical emergency.",
    "Exclude intoxication, withdrawal, neurological and metabolic causes.",
    "First episode of psychosis: refer urgently to early intervention in psychosis services.",
  ],
  mechanism: [
    {
      id: "goal",
      kind: "trigger",
      label: "Goal-directed thinking links ideas in a logical sequence",
      why: {
        beginner: "Healthy thinking moves step by step toward a point.",
        student: "Prefrontal executive control maintains the goal and suppresses irrelevant associations; language areas translate thought into grammatical speech.",
      },
      claims: ["PSP-TDO-010"],
    },
    {
      id: "psychosis",
      kind: "process",
      label: "Psychosis disrupts associations (schizophrenia and related disorders)",
      from: [{ id: "goal", verb: "is disrupted by", type: "causes" }],
      uncertain: true,
      predict: "Why might excess dopamine signalling make unrelated ideas feel connected?",
      why: {
        beginner: "In illnesses like schizophrenia the brain links ideas that do not belong together, so speech loses its thread.",
        student: "Proposed mechanisms include dopamine dysregulation giving aberrant salience to irrelevant associations and glutamate (NMDA) hypofunction impairing context processing. Shows as derailment, blocking, neologisms and, later, poverty of speech.",
      },
      claims: ["PSP-TDO-010"],
    },
    {
      id: "mania",
      kind: "process",
      label: "Mania speeds thought (flight of ideas)",
      from: [{ id: "goal", verb: "is accelerated by", type: "causes" }],
      why: {
        beginner: "In very high mood thoughts race, so the person jumps quickly from one idea to the next.",
        student: "In mania, thoughts move rapidly with understandable links (puns, rhymes, distractions) and pressured speech; elevated or irritable mood, reduced need for sleep and grandiosity accompany it.",
      },
      claims: ["PSP-TDO-010"],
    },
    {
      id: "organic",
      kind: "process",
      label: "Delirium, intoxication or brain disease impairs attention and executive control",
      from: [{ id: "goal", verb: "is disrupted by", type: "causes" }],
      why: {
        beginner: "Infection, drugs, alcohol withdrawal or brain damage can make thinking and speech confused.",
        student: "Delirium (infection, metabolic disturbance, drugs, withdrawal) causes fluctuating attention and disorganised thinking; frontal lesions and dementia cause perseveration and impoverished thought; stimulants and hallucinogens can cause transient disorganisation.",
      },
      claims: ["PSP-TDO-010"],
    },
    {
      id: "aphasia",
      kind: "process",
      label: "Language disorder mimics thought disorder (fluent aphasia)",
      from: [{ id: "goal", verb: "can be mimicked by", type: "causes" }],
      why: {
        beginner: "Damage to the language area of the brain, often from a stroke, can produce fluent but meaningless speech that looks similar.",
        student: "Wernicke (receptive) aphasia gives fluent speech with paraphasias and impaired comprehension and repetition, usually of sudden onset with other neurological signs.",
      },
      claims: ["PSP-TDO-010"],
    },
    {
      id: "speech",
      kind: "sign",
      label: "Disorganised speech: derailment, tangentiality, blocking, neologisms",
      from: [
        { id: "psychosis", verb: "shows as", type: "causes" },
        { id: "mania", verb: "shows as", type: "causes" },
        { id: "organic", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "The person's speech is hard to follow: they wander off the point, stop suddenly or use made-up words.",
        student: "Record examples verbatim in the MSE. Links that the listener can follow suggest flight of ideas; links that cannot be followed suggest loosening of associations.",
      },
      claims: ["PSP-TDO-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Bloods, drug screen and imaging look for organic causes",
      from: [{ id: "organic", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "Tests look for infections, drugs and other medical causes.",
        student: "Full blood count, inflammatory markers, renal, liver, thyroid and calcium, glucose, urine drug screen, and syphilis and HIV serology where indicated; neuroimaging with focal signs, atypical features or older age at onset; EEG if seizures or encephalitis are suspected.",
      },
      claims: ["PSP-TDO-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Risk to self or others, self-neglect, loss of function",
      from: [
        { id: "psychosis", verb: "can lead to", type: "risk" },
        { id: "mania", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "Untreated, the illness can lead to the person being unable to look after themselves or acting unsafely.",
        student: "Suicide risk is raised in early psychosis; disinhibited mania leads to financial, sexual and physical risks; longer duration of untreated psychosis is associated with worse outcomes.",
      },
      claims: ["PSP-TDO-010"],
    },
  ],
  mindMap: [
    { label: "Primary psychiatric", items: ["Schizophrenia", "Schizoaffective disorder", "Brief psychotic disorder", "Mania (bipolar disorder)", "Psychotic depression"] },
    { label: "Organic", items: ["Delirium", "Dementia", "Frontal lobe lesion", "Encephalitis", "Temporal lobe epilepsy"] },
    { label: "Substances", items: ["Cannabis", "Stimulants", "Hallucinogens", "Alcohol withdrawal", "Steroids and other medicines"] },
    { label: "Mimics", items: ["Fluent (Wernicke) aphasia", "Intellectual disability", "Language barrier", "Severe anxiety"] },
    { label: "Red flags", items: ["Acute onset or fluctuating consciousness", "Fever or focal neurology", "Suicidal thoughts", "Threats to others", "Not eating or drinking"] },
    { label: "Key tests", items: ["Mental state examination", "Cognitive screen", "Bloods", "Urine drug screen", "Neuroimaging when indicated", "EEG when indicated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Speech hard to follow; thoughts stop or are taken away", node: "psychosis", presents: ["speech-and-language-problems"] },
      { text: "Hearing voices, fixed false beliefs, social withdrawal", node: "psychosis", presents: ["hallucinations", "delusions", "behaviour-personality-change"] },
      { text: "Racing thoughts, little sleep, elevated or irritable mood", node: "mania", presents: ["pressure-of-speech", "altered-mood"] },
      { text: "Acute confusion, drowsiness or fever", node: "organic", presents: ["confusion-acute-and-chronic", "fever"] },
      { text: "Recent drug use or alcohol withdrawal", node: "organic", presents: ["substance-misuse"] },
    ],
    signs: [
      { text: "Derailment, tangentiality, blocking, neologisms, word salad", node: "speech" },
      { text: "Pressure of speech with flight of ideas, puns and rhymes", node: "mania" },
      { text: "Inattention, disorientation, fluctuating level of alertness", node: "organic" },
      { text: "Paraphasias with impaired comprehension and repetition, focal neurology", node: "aphasia", presents: ["limb-weakness"] },
    ],
    labs: [
      { text: "Raised inflammatory markers, electrolyte or glucose disturbance in delirium", node: "tests", claims: ["PSP-TDO-020"] },
      { text: "Positive urine drug screen", node: "tests", claims: ["PSP-TDO-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Mental state examination recording speech verbatim, cognitive screen, collateral history and risk assessment",
        shows: {
          beginner: "Describes the muddled thinking and checks whether the person is confused or unsafe.",
          student: "Type of thought disorder, mood, perceptions, beliefs, insight, attention and orientation; risk to self and others; time course from family.",
        },
        node: "speech",
        claims: ["PSP-TDO-020"],
      },
      { test: "Physical and neurological examination; bloods (full blood count, CRP, renal, liver, thyroid, calcium, glucose)", shows: "Infection, metabolic disturbance and focal neurology pointing to an organic cause.", node: "tests", claims: ["PSP-TDO-020"] },
      { test: "Urine drug screen", shows: "Recent cannabis, stimulant or other drug use.", node: "tests", claims: ["PSP-TDO-020"] },
    ],
    confirmatory: [
      { test: "Neuroimaging (CT or MRI) when there are focal signs, atypical features or late onset", shows: "Stroke, tumour, frontal lesion or other structural cause.", node: "aphasia", claims: ["PSP-TDO-020"] },
      { test: "EEG, lumbar puncture, syphilis and HIV serology when indicated", shows: "Seizure activity, encephalitis or infection.", node: "organic", claims: ["PSP-TDO-020"] },
    ],
    definitive: [
      { test: "Specialist psychiatric assessment over time", shows: "Diagnosis of schizophrenia, bipolar disorder or other psychosis by its pattern and duration.", node: "psychosis", claims: ["PSP-TDO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess and manage risk to self and others; treat delirium or intoxication as a medical emergency", claims: ["PSP-TDO-020"] },
      { action: "Calm, clear, short questions; avoid arguing with disordered content; involve family", claims: ["PSP-TDO-020"] },
    ],
    firstLine: [
      { action: "First-episode psychosis: urgent referral to an early intervention in psychosis service", claims: ["PSP-TDO-001"] },
      { action: "Suspected mania: urgent psychiatric assessment; stop antidepressants that may be driving it", claims: ["PSP-TDO-002", "PSP-TDO-020"] },
    ],
    definitive: [
      { action: "Psychosis: antipsychotic medication with physical health monitoring, plus psychological therapy (CBT for psychosis) and family intervention", claims: ["PSP-TDO-001", "PSP-TDO-020"] },
      { action: "Mania: antipsychotic or mood stabiliser under specialist care; organic causes: treat the cause", claims: ["PSP-TDO-002", "PSP-TDO-020"] },
    ],
    escalation: [
      { action: "Mental Health Act assessment if the person refuses assessment or treatment and is at serious risk; neurology referral for aphasia or focal signs", claims: ["PSP-TDO-020"] },
    ],
  },
  reasoning: [
    { answer: "Executive control keeps thinking goal-directed, and language areas turn thought into coherent speech." },
    { answer: "Psychosis loosens associations, mania accelerates thought, and delirium, drugs or brain disease impair attention and control." },
    { answer: "Speech becomes hard to follow; daily function, self-care and safety may deteriorate." },
    { answer: "Disorganised speech observed in the interview, often reported by family alongside withdrawal, odd beliefs or changes in mood or sleep." },
    { answer: "Most likely in a young adult: schizophrenia or mania, often with substance use. Most dangerous to miss: delirium, encephalitis and other organic causes. Mimics: fluent aphasia, intellectual disability, language barriers." },
    { answer: "Acute onset, fluctuating consciousness, fever, focal signs, suicidal thoughts, threats to others, not eating or drinking." },
    { answer: "Make safe, exclude organic causes, then refer early for specialist treatment of psychosis or mania." },
    { answer: "Consciousness level, time course, mood state, drug use and neurological signs." },
  ],
  twist: {
    change: "The student instead became muddled over 2 days, is drowsy and disorientated, has a temperature of 38.6 °C and had a seizure this morning.",
    consequence: "This is delirium with features of encephalitis until proven otherwise. He needs emergency medical assessment, neuroimaging, lumbar puncture and empirical antiviral treatment rather than a psychiatric referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how disruption of executive control and semantic associations might produce loosening of associations in schizophrenia.",
      prompt: "What normally keeps thought on track?",
      keyPoints: ["Prefrontal executive control holds the goal", "Irrelevant associations are normally suppressed", "In psychosis, context processing fails", "Aberrant salience links unrelated ideas", "Speech derails; the mechanism is still debated"],
      model: "Normally the prefrontal cortex holds the goal of a thought and suppresses irrelevant associations. In schizophrenia, impaired context processing (linked to glutamate and dopamine dysfunction) and over-wide spread of semantic associations allow unrelated ideas to intrude and feel connected, so speech slips from one idea to another without a followable link. These links are proposed rather than proven.",
      rule: "Lose the goal, lose the thread.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old woman on a surgical ward becomes muddled overnight. Her speech is rambling and incoherent, she is drowsy at times and pulls at her cannula. She was lucid yesterday.",
      prompt: "What is the most dangerous likely cause of her disorganised thinking?",
      keyPoints: ["Acute onset over hours", "Fluctuating alertness and inattention", "Older age, post-operative", "Delirium", "Search for infection, drugs, metabolic causes"],
      model: "Delirium, a medical emergency. Search for infection, pain, urinary retention, constipation, hypoxia, metabolic causes and medicines, and treat the cause.",
      answerLabel: "Delirium",
      rule: "New muddle with drowsiness: delirium first.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old woman speaks rapidly and cannot be interrupted. She moves from her holiday to 'holly' to Christmas to her plans to open three shops. She has not slept for 3 nights.",
      lead: "Which form of thought disorder is shown?",
      options: [
        { text: "Flight of ideas", why: "Correct. Rapid shifts with understandable links (sound and association) with pressure of speech, typical of mania." },
        { text: "Loosening of associations", why: "Here the links can be followed; in loosening they cannot.", errorType: "discrimination" },
        { text: "Circumstantiality", why: "Circumstantial speech is over-detailed but eventually reaches the point.", errorType: "discrimination" },
        { text: "Thought blocking", why: "Blocking is a sudden stop in the train of thought.", errorType: "knowledge" },
        { text: "Perseveration", why: "Perseveration repeats the same idea or word.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Followable links, rapid shifts, pressure of speech and reduced need for sleep indicate flight of ideas in mania.",
      rule: "Followable leaps at speed: flight of ideas.",
    },
    q4: {
      kind: "investigation",
      stem: "A 22-year-old man has 4 months of social withdrawal and disorganised speech. He is alert and oriented with no focal signs.",
      lead: "Which investigation is most useful at first presentation?",
      options: [
        { text: "Urine drug screen with routine bloods", why: "Correct. Identifies substance use and treatable physical contributors at first presentation." },
        { text: "EEG", why: "Only if seizures or encephalitis are suspected.", errorType: "application" },
        { text: "Lumbar puncture", why: "Not indicated without features of infection or encephalitis.", errorType: "application" },
        { text: "Genetic testing", why: "Not part of routine assessment.", errorType: "knowledge" },
        { text: "No tests needed; diagnose schizophrenia", why: "Organic and substance causes must be considered first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Every first episode of psychosis needs screening for substances and physical causes before a primary psychiatric diagnosis is made.",
      rule: "First psychosis: screen before you label.",
    },
    q5: {
      kind: "management",
      stem: "A 19-year-old woman has new disorganised speech, auditory hallucinations and persecutory beliefs for 6 weeks. Bloods and drug screen are normal. She is not at immediate risk.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral to an early intervention in psychosis service", why: "Correct. Early specialist care improves outcomes in first-episode psychosis." },
        { text: "Routine referral to a talking therapies service", why: "Too slow and not equipped for psychosis.", errorType: "threshold" },
        { text: "Start an antidepressant", why: "Does not treat psychosis.", errorType: "knowledge" },
        { text: "Reassure and review in 3 months", why: "Delay worsens outcome.", errorType: "sequencing" },
        { text: "Brain MRI before any referral", why: "Not required before referral without atypical or focal features.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Shortening the duration of untreated psychosis is a key aim; refer urgently to early intervention services.",
      rule: "First psychosis: refer early.",
    },
  },
  levels: {
    "Goal-directed thinking links ideas in a logical sequence": { beginner: "Thoughts follow a path" },
    "Psychosis disrupts associations (schizophrenia and related disorders)": { beginner: "Psychosis scrambles links" },
    "Mania speeds thought (flight of ideas)": { beginner: "High mood makes thoughts race" },
    "Delirium, intoxication or brain disease impairs attention and executive control": { beginner: "Illness or drugs confuse thinking" },
    "Language disorder mimics thought disorder (fluent aphasia)": { beginner: "A language problem can look similar" },
    "Disorganised speech: derailment, tangentiality, blocking, neologisms": { beginner: "Speech is hard to follow" },
    "Bloods, drug screen and imaging look for organic causes": { beginner: "Tests look for physical causes" },
    "Risk to self or others, self-neglect, loss of function": { beginner: "Safety and daily life suffer" },
  },
  enquiry: {
    opening: "Listeners can often follow the leaps of a manic patient but not those of a patient with schizophrenia, though both seem to jump between ideas.",
    questions: [
      {
        question: "Are the thought disorders of mania and schizophrenia different in kind or only in degree?",
        status: "debated",
        answer: {
          beginner: "Doctors still argue about whether the two kinds of muddled thinking come from the same brain problem or different ones.",
          student: "Classically, mania gives flight of ideas with followable links and schizophrenia gives loosening of associations, but rating studies find considerable overlap, especially in acute illness; negative features such as poverty of speech are more typical of schizophrenia.",
          advanced: "Computational analyses of speech coherence are being used to measure disorganisation objectively; whether they separate diagnoses, or track a shared dimension of disorganisation across psychoses, is not yet clear.",
        },
        discriminate: "Do automated coherence measures separate mania from schizophrenia after matching for severity of acute illness?",
        limits: "Ratings depend on the interviewer, and acute illness, medication and language background all affect speech.",
        claims: ["PSP-TDO-010"],
      },
    ],
  },
  sources: [S.cg185, S.cg178, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-TDO-010", text: "Goal-directed thinking and executive control; forms of thought disorder (loosening of associations, tangentiality, circumstantiality, flight of ideas, blocking, neologisms, perseveration); proposed dopamine, glutamate and context-processing mechanisms in schizophrenia; mania, delirium, intoxication, dementia and frontal lesions as causes; fluent aphasia as a mimic; risks in early psychosis and mania; overlap between manic and schizophrenic thought disorder. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-TDO-001", text: "NICE CG178 (adults with onset before 60; psychosis here includes schizophrenia, schizoaffective, schizophreniform and delusional disorder): early intervention in psychosis services for anyone with a first episode, assessed without delay, with crisis resolution and home treatment if urgent help is needed; first episode: offer an oral antipsychotic chosen jointly, with individual CBT and family intervention; baseline weight, waist, pulse, blood pressure, glucose or HbA1c, lipids, prolactin and movement assessment, with an ECG if the product requires it, there is cardiovascular risk or history, or on admission; secondary care monitors physical health for at least 12 months, then primary care at least annually; help to stop smoking; rapid tranquillisation follows the violence and aggression guideline; clozapine after adequate trials of at least 2 antipsychotics including a non-clozapine second-generation drug.", source: "nice-cg178", locator: "Recommendations 1.2.3, 1.3.1.1-1.3.1.4, 1.3.3.5, 1.3.4.1-1.3.7.2, 1.4.1.1, 1.4.5.1-1.4.6.5, 1.5.1.1, 1.5.3.2, 1.5.7.2 and Context", review: "unreviewed" },
    { id: "PSP-TDO-002", text: "Mania: calm low-stimulation setting, consider stopping antidepressants, offer haloperidol, olanzapine, quetiapine or risperidone, then an alternative, then add lithium or valproate; no lamotrigine for mania; ECT for prolonged or severe mania. Bipolar depression: fluoxetine with olanzapine or quetiapine, alternatives olanzapine or lamotrigine, plus psychological therapy. Long term: lithium first line, then an antipsychotic, then valproate combinations under MHRA measures. Lithium baseline tests, level targets and monitoring intervals.", source: "nice-cg185", locator: "Recommendations 1.5.1 to 1.5.13, 1.6.1, 1.6.3, 1.7.5, 1.7.7 to 1.7.10, box 1, 1.10.14 to 1.10.21, 1.10.24", review: "unreviewed" },
    { id: "PSP-TDO-020", text: "Mental state examination with verbatim speech, cognitive screen, collateral and risk assessment; physical and neurological examination; bloods and urine drug screen; neuroimaging, EEG, lumbar puncture and serology when indicated; managing risk and treating delirium or intoxication as emergencies; urgent early intervention in psychosis referral; urgent assessment of mania and review of antidepressants; antipsychotics with physical monitoring, CBT for psychosis and family intervention; mood stabilisers; Mental Health Act and neurology referral routes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
