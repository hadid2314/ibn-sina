import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pressure of speech: how rapid, excessive, hard-to-interrupt speech arises from accelerated thinking, and how to
 * separate mania and hypomania from substance-induced, medical and organic causes and from anxious or habitually fast
 * speech. Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching
 * and have not yet been checked against UK guidance.
 */
export const pressureOfSpeech: TopicPage = {
  slug: "pressure-of-speech",
  vignette: {
    text:
      "A 27-year-old man is brought to the emergency department by his sister. For a week he has slept two or three hours a night, has spent his savings on a business scheme and has been calling friends at all hours. In the cubicle he talks rapidly and loudly, jumps from his plans to a song lyric to the doctor's tie, and cannot be interrupted. He says he has a special mission to fix the economy. He took sertraline for depression last year. Heart rate 98 per minute, temperature normal, no tremor or goitre.",
    question: "What is the most likely cause of his pressure of speech, and what should be done first?",
    reveal:
      "A manic episode, probably the first presentation of bipolar affective disorder. Pressure of speech with flight of ideas, reduced need for sleep, overspending and grandiose beliefs are classic features, and the grandiose mission suggests psychotic symptoms. First, assess immediate risk to him and others and his physical health, and exclude stimulant use, thyroid disease, steroid use and organic brain disease with a urine drug screen, bloods and examination. He needs urgent psychiatric assessment; he may need admission, and the Mental Health Act may be considered if he declines and risk is high.",
  },
  summary: {
    beginner:
      "Pressure of speech means talking very fast, a lot, and in a way that is hard to stop or interrupt, as if the words are being pushed out. It usually reflects thoughts racing too quickly. The most common cause is mania or hypomania, part of bipolar disorder. It can also come from stimulant drugs such as cocaine or amphetamines, an overactive thyroid, steroid medicines or illness affecting the brain. Anxious people may talk fast too, but they can usually be interrupted.",
    student:
      "Pressure of speech is increased rate and quantity of speech that is difficult to interrupt, a sign of thought acceleration. It often comes with flight of ideas (rapid jumps between ideas linked by chance associations, puns or rhymes, sometimes clang associations), distractibility, elevated or irritable mood, grandiosity and reduced need for sleep. The commonest cause is mania or hypomania in bipolar affective disorder (also schizoaffective disorder and mixed states). Secondary causes include stimulant intoxication, corticosteroids, antidepressant-induced switching, levodopa, hyperthyroidism, and organic brain disease (frontal lobe lesions, encephalitis, hyperactive delirium). Distinguish it from anxious rapid speech, habitually fast talkers and the tangential or incoherent speech of formal thought disorder in schizophrenia. Initial work-up includes a mental state examination, risk assessment, physical examination, urine drug screen, thyroid function and bloods, with neuroimaging for atypical features.",
    advanced:
      "Mania is linked to increased dopaminergic activity and altered circadian rhythms; sleep loss both precedes and worsens episodes, so a vicious cycle develops. A first manic episode after middle age, with focal neurology or cognitive impairment, points to a secondary cause. Mixed states, with pressured speech alongside despair, carry a particularly high suicide risk, and irritable rather than euphoric mood is common.",
  },
  normal: {
    beginner: "Normally we think, choose words and speak at a steady pace, and we stop to let others talk.",
    student:
      "Speech output depends on idea generation, language formulation (Broca and Wernicke networks) and prefrontal control of pace and turn-taking. Arousal and mood set the tempo of thought; frontal executive control keeps speech goal-directed and responsive to the listener.",
    advanced: "Catecholamine tone modulates the rate of thought and speech; this is why stimulants and dopaminergic drugs can produce pressured speech and why antipsychotics reduce it.",
  },
  keyPoints: [
    "Pressure of speech: rapid, excessive, hard to interrupt; reflects racing thoughts.",
    "Most common cause: mania or hypomania in bipolar affective disorder.",
    "Always exclude stimulants, steroids, hyperthyroidism and organic brain disease.",
    "Ask about sleep, spending, risky behaviour, psychotic features and suicidal thoughts.",
    "Antidepressants can trigger mania in susceptible people.",
  ],
  mechanism: [
    {
      id: "speech",
      kind: "trigger",
      label: "Thought and speech paced by arousal and frontal control",
      why: {
        beginner: "The brain sets the speed of thoughts and talking, and the front of the brain keeps it under control.",
        student: "Arousal and catecholamine tone set the tempo of thought; prefrontal control keeps speech goal-directed and allows turn-taking. Acceleration or loss of control produces pressured speech.",
      },
      claims: ["PSP-POS-010"],
    },
    {
      id: "mania",
      kind: "process",
      label: "Elevated mood accelerates thought (mania or hypomania)",
      from: [{ id: "speech", verb: "is accelerated when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "In mania the mood is very high or irritable and thoughts race, so speech pours out.",
        student: "Bipolar affective disorder, schizoaffective disorder and mixed states. Increased dopaminergic activity and circadian disruption are implicated. Triggers include sleep loss, stress, antidepressants and the postpartum period.",
      },
      claims: ["PSP-POS-010"],
    },
    {
      id: "drugs",
      kind: "process",
      label: "Stimulants or medicines drive overactivity",
      from: [{ id: "speech", verb: "is driven faster by", type: "causes" }],
      predict: "Which features on examination would point to stimulant intoxication rather than a primary manic episode?",
      why: {
        beginner: "Drugs such as cocaine and amphetamines, or medicines such as steroids, can speed up thoughts and speech.",
        student: "Cocaine, amphetamines and related drugs increase synaptic catecholamines. Corticosteroids, levodopa and antidepressants can induce mania. Alcohol or sedative withdrawal can cause agitated, rapid speech.",
      },
      claims: ["PSP-POS-010"],
    },
    {
      id: "medical",
      kind: "process",
      label: "Thyroid or brain disease disinhibits or speeds thought",
      from: [{ id: "speech", verb: "is disinhibited by", type: "causes" }],
      why: {
        beginner: "An overactive thyroid or illness in the front of the brain can make a person talkative and restless.",
        student: "Hyperthyroidism increases arousal; frontal lobe lesions (tumour, stroke, frontotemporal dementia), encephalitis, HIV, neurosyphilis and hyperactive delirium cause disinhibited or pressured speech, usually with other neurological or cognitive features.",
      },
      claims: ["PSP-POS-010"],
    },
    {
      id: "anxious",
      kind: "process",
      label: "Anxiety or habit speeds speech without racing thought",
      from: [{ id: "speech", verb: "is quickened by", type: "causes" }],
      why: {
        beginner: "Nervous people or naturally fast talkers may speak quickly, but they can stop and listen.",
        student: "Anxiety, panic, ADHD and personality style can produce fast speech, but it is interruptible, goal-directed and without flight of ideas, grandiosity or reduced need for sleep.",
      },
      claims: ["PSP-POS-010"],
    },
    {
      id: "flight",
      kind: "symptom",
      label: "Pressured speech with flight of ideas, grandiosity and little sleep",
      from: [{ id: "mania", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Talking non-stop, jumping between topics, feeling special or powerful and hardly sleeping without feeling tired.",
        student: "Flight of ideas, distractibility, puns and clang associations, elevated or irritable mood, grandiosity, overactivity, disinhibition, overspending and reduced need for sleep; psychotic features (grandiose delusions) in mania but not hypomania.",
      },
      claims: ["PSP-POS-010"],
    },
    {
      id: "physical",
      kind: "sign",
      label: "Dilated pupils, tremor, tachycardia or focal neurology",
      from: [
        { id: "drugs", verb: "is suggested by", type: "reveals" },
        { id: "medical", verb: "is suggested by", type: "reveals" },
      ],
      why: {
        beginner: "Physical signs on examination point to a drug or body cause rather than mania alone.",
        student: "Mydriasis, sweating, hypertension and tachycardia suggest stimulants; tremor, goitre, weight loss and eye signs suggest hyperthyroidism; focal neurology, frontal release signs, fever or confusion suggest organic brain disease.",
      },
      claims: ["PSP-POS-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Drug screen, thyroid function or brain imaging find a secondary cause",
      from: [
        { id: "drugs", verb: "is confirmed by", type: "reveals" },
        { id: "medical", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "Urine and blood tests, and sometimes a brain scan, check for drugs or physical illness.",
        student: "Urine drug screen, thyroid function, full blood count, renal and liver function, calcium and glucose; syphilis and HIV serology where relevant; CT or MRI for atypical features or late first onset. Baseline tests also prepare for mood stabiliser treatment.",
      },
      claims: ["PSP-POS-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Exhaustion, reckless harm, debts, violence or suicide",
      from: [{ id: "flight", verb: "can lead to", type: "risk" }],
      why: {
        beginner: "Without help, mania can lead to exhaustion, dangerous behaviour, money and relationship problems, and sometimes suicide.",
        student: "Dehydration and exhaustion, risky sexual behaviour, reckless driving, financial ruin, conflict and violence, vulnerability to exploitation, and suicide, especially in mixed states or as mania gives way to depression.",
      },
      claims: ["PSP-POS-010"],
    },
  ],
  mindMap: [
    { label: "Primary psychiatric", items: ["Bipolar affective disorder (mania, hypomania)", "Mixed affective state", "Schizoaffective disorder", "Cyclothymia"] },
    { label: "Substances and medicines", items: ["Cocaine", "Amphetamines and related stimulants", "Corticosteroids", "Antidepressant-induced switch", "Levodopa", "Alcohol or sedative withdrawal"] },
    { label: "Medical and organic", items: ["Hyperthyroidism", "Frontal lobe lesion", "Frontotemporal dementia", "Encephalitis", "Hyperactive delirium", "Neurosyphilis or HIV"] },
    { label: "Mimics", items: ["Anxiety and panic", "ADHD", "Formal thought disorder in schizophrenia", "Habitually fast speech"] },
    { label: "Red flags", items: ["Psychotic features", "Suicidal thoughts or mixed state", "Violence or reckless behaviour", "First episode over middle age", "Fever, confusion or focal neurology"] },
    { label: "Key tests", items: ["Mental state examination", "Urine drug screen", "Thyroid function", "Bloods including renal function", "Neuroimaging if atypical"] },
  ],
  presentation: {
    symptoms: [
      { text: "Talking fast and non-stop, jumping between ideas, hard to interrupt", node: "flight", presents: ["thought-disorder"] },
      { text: "Very little sleep without feeling tired, overspending, risky behaviour", node: "mania", presents: ["sleep-problems", "behaviour-personality-change"] },
      { text: "Grandiose beliefs or hearing voices", node: "flight", presents: ["delusions", "hallucinations"] },
      { text: "Recent cocaine or amphetamine use, or starting steroids or an antidepressant", node: "drugs", presents: ["substance-misuse"] },
      { text: "Weight loss, heat intolerance and palpitations", node: "medical", presents: ["weight-loss", "palpitations"] },
      { text: "Despair or suicidal thoughts alongside racing thoughts", node: "harm", presents: ["suicidal-thoughts", "altered-mood"] },
    ],
    signs: [
      { text: "Overactive, distractible, disinhibited, elevated or irritable affect", node: "flight", presents: ["agitation"] },
      { text: "Dilated pupils, sweating, tachycardia, hypertension", node: "physical" },
      { text: "Tremor, goitre, lid lag", node: "physical", presents: ["tremor"] },
      { text: "Confusion, fever or focal neurological signs", node: "medical", presents: ["confusion-acute-and-chronic"] },
    ],
    labs: [
      { text: "Positive urine drug screen", node: "tests", claims: ["PSP-POS-020"] },
      { text: "Suppressed thyroid-stimulating hormone with raised free thyroxine", node: "tests", claims: ["PSP-POS-020"] },
      { text: "Normal tests in primary mania", node: "mania" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Mental state examination, collateral history and risk assessment",
        shows: {
          beginner: "Describes exactly how the person is talking and thinking, and how safe they and others are.",
          student: "Confirms pressured speech, flight of ideas, mood, psychotic features, insight and risks (self-harm, suicide, violence, finances, driving, vulnerability, dependants).",
        },
        node: "flight",
        claims: ["PSP-POS-020"],
      },
      { test: "Physical examination and observations", shows: "Signs of intoxication, thyroid disease, infection or neurological disease; dehydration.", node: "physical", claims: ["PSP-POS-020"] },
      { test: "Urine drug screen; thyroid function, full blood count, renal and liver function, calcium, glucose", shows: "Secondary causes, and baseline before mood stabiliser or antipsychotic treatment.", node: "tests", claims: ["PSP-POS-020"] },
    ],
    confirmatory: [
      { test: "Medication review (steroids, antidepressants, dopaminergic drugs)", shows: "Drug-induced mania.", node: "drugs", claims: ["PSP-POS-020"] },
      { test: "CT or MRI head, and further tests (syphilis, HIV, lumbar puncture) when onset is late or features are atypical", shows: "Structural, infective or degenerative brain disease.", node: "medical", claims: ["PSP-POS-020"] },
    ],
    definitive: [
      { test: "Specialist psychiatric assessment over time", shows: "Diagnosis of bipolar disorder or other primary illness from the course of mood episodes.", node: "mania", claims: ["PSP-POS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Ensure safety of the patient and others; a calm, low-stimulus environment; manage acute behavioural disturbance with de-escalation first and rapid tranquillisation only under local protocol", claims: ["PSP-POS-001", "PSP-POS-020"] },
      { action: "Treat medical causes and intoxication; correct dehydration", claims: ["PSP-POS-020"] },
    ],
    firstLine: [
      { action: "Suspected mania: urgent psychiatric assessment; stop or taper antidepressants on specialist advice", claims: ["PSP-POS-001", "PSP-POS-020"] },
      { action: "Acute mania: an antipsychotic is usual first-line treatment, started by or with specialists", claims: ["PSP-POS-001", "PSP-POS-020"] },
    ],
    definitive: [
      { action: "Bipolar disorder: long-term mood stabiliser (lithium is the main option) with monitoring, psychological therapy, sleep regularity and relapse planning; avoid valproate in women who could become pregnant", claims: ["PSP-POS-001", "PSP-POS-020"] },
      { action: "Secondary causes: treat hyperthyroidism, reduce or stop culprit medicines, substance misuse support", claims: ["PSP-POS-020"] },
    ],
    escalation: [
      { action: "Severe mania, psychosis, high risk or lack of capacity and insight: crisis team or admission; Mental Health Act assessment if needed; safeguarding of dependants", claims: ["PSP-POS-020"] },
    ],
  },
  reasoning: [
    { answer: "Arousal and catecholamine tone set the speed of thought; prefrontal control keeps speech goal-directed and interruptible." },
    { answer: "Elevated mood in mania, stimulants or medicines, thyroid or frontal brain disease, or anxiety speeds thought or loosens control." },
    { answer: "Rapid, excessive, hard-to-interrupt speech with flight of ideas, and the wider effects of mania on behaviour and safety." },
    { answer: "Pressured speech with flight of ideas, distractibility, grandiosity, overactivity and reduced need for sleep; anxious speech is interruptible and lacks these." },
    { answer: "Most likely: mania or hypomania in bipolar disorder. Dangerous or not to miss: stimulant intoxication, hyperthyroidism (including thyroid storm), steroid- or antidepressant-induced mania, encephalitis, frontal lesions and hyperactive delirium. Mimics: anxiety, ADHD, formal thought disorder in schizophrenia and fast talkers." },
    { answer: "Psychotic features, suicidal thoughts or a mixed state, violence or reckless behaviour, late first onset, fever, confusion or focal neurology." },
    { answer: "Keep everyone safe, exclude secondary causes, then treat mania urgently with specialist input and plan long-term mood stabilisation." },
    { answer: "Positive drug screen or abnormal thyroid tests redirect treatment; atypical features prompt imaging; risk and insight determine admission and use of the Mental Health Act." },
  ],
  twist: {
    change: "The same man is 62, has never had mood problems, and his family say he has become disinhibited and talkative over three months, making inappropriate remarks to strangers and eating compulsively. His memory is relatively preserved.",
    consequence: "A first manic-like presentation in later life with gradual personality change points to an organic cause such as frontotemporal dementia or a frontal lesion. Arrange neuroimaging and cognitive and neurological assessment before diagnosing bipolar disorder.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with mania talks rapidly and is difficult to interrupt.",
      prompt: "How does mood affect the speed and control of thinking?",
      keyPoints: ["Elevated arousal and catecholamine tone", "Thoughts are generated faster", "Associations multiply (flight of ideas)", "Reduced frontal control and distractibility", "Speech is pushed out and not paced to the listener"],
      model: "In mania, increased arousal and dopaminergic tone accelerate thought and loosen the usual filtering of associations, so ideas come faster than they can be expressed and link by chance connections. Reduced frontal control and distractibility mean speech is not paced to the listener, so it is rapid, excessive and hard to interrupt. The neurobiology is supported but not fully established.",
      rule: "Racing thoughts, pressured words.",
    },
    q2: {
      kind: "recognition",
      stem: "A 24-year-old man is brought in agitated, talking rapidly and incessantly. He is sweating, has pupils of 7 mm, heart rate 132 per minute and blood pressure 178/104 mmHg, and complains of chest tightness.",
      prompt: "What is the most dangerous likely cause?",
      keyPoints: ["Sympathomimetic toxidrome", "Dilated pupils, tachycardia, hypertension", "Chest pain", "Risk of myocardial ischaemia, arrhythmia and hyperthermia", "Cocaine or amphetamine intoxication"],
      model: "Stimulant intoxication, most likely cocaine, with sympathomimetic features and chest pain. It is a medical emergency: ECG and troponin, cooling and monitoring, benzodiazepines for agitation and hypertension per local guidance, and avoid labelling it as mania.",
      answerLabel: "Stimulant (cocaine) intoxication",
      rule: "Big pupils, fast heart, fast talk: stimulants.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 35-year-old woman speaks quickly in clinic and says she cannot stop worrying about her job and health. She stops when the doctor speaks, stays on topic, sleeps poorly and feels exhausted.",
      lead: "Which is the most likely explanation for her fast speech?",
      options: [
        { text: "Generalised anxiety disorder", why: "Correct. Fast but interruptible, goal-directed speech with worry and fatigue." },
        { text: "Hypomania", why: "Would include reduced need for sleep without fatigue, elevated mood and flight of ideas.", errorType: "discrimination" },
        { text: "Schizophrenia with thought disorder", why: "Would show loosening of associations, not focused worry.", errorType: "discrimination" },
        { text: "Hyperthyroidism", why: "Possible contributor, but nothing in the vignette points to it; check if physical signs appear.", errorType: "guessing" },
        { text: "Cocaine intoxication", why: "No sympathomimetic signs or history of use.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Interruptibility, goal-directed content and fatigue rather than energy separate anxious speech from pressure of speech.",
      rule: "Can be interrupted and tired: anxious, not manic.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old woman with no psychiatric history develops pressured speech, overactivity and weight loss over a month. She has a fine tremor and a resting heart rate of 112 per minute.",
      lead: "Which investigation is most important first?",
      options: [
        { text: "Thyroid function tests", why: "Correct. Tremor, tachycardia and weight loss suggest hyperthyroidism as a secondary cause." },
        { text: "MRI brain", why: "No focal neurology; check common treatable causes first.", errorType: "sequencing" },
        { text: "EEG", why: "No suggestion of seizures.", errorType: "application" },
        { text: "Serum lithium level", why: "She is not taking lithium.", errorType: "reading" },
        { text: "Lumbar puncture", why: "No fever or meningism.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Exclude hyperthyroidism before diagnosing a primary manic episode.",
      rule: "Fast talk, fast pulse, weight loss: thyroid.",
    },
    q5: {
      kind: "management",
      stem: "A 40-year-old man with depression started an antidepressant three weeks ago. He now sleeps three hours a night, talks rapidly, is spending recklessly and feels 'better than ever'. He has no psychotic features and wants to carry on as he is.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent psychiatric assessment and review of the antidepressant with specialist advice", why: "Correct. Antidepressant-associated hypomania or mania suggests bipolar disorder and needs specialist management." },
        { text: "Increase the antidepressant dose", why: "Would worsen the manic switch.", errorType: "application" },
        { text: "Reassure that he is recovering from depression", why: "Reduced need for sleep and reckless spending are manic features, not recovery.", errorType: "discrimination" },
        { text: "Add a benzodiazepine and review in a month", why: "Does not address the diagnosis or risk, and review is too late.", errorType: "sequencing" },
        { text: "Start lithium in primary care", why: "Long-term mood stabilisers are started by specialists with baseline tests.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A switch into hypomania on an antidepressant needs urgent specialist review of the diagnosis and treatment.",
      rule: "High after an antidepressant: think bipolar.",
    },
  },
  levels: {
    "Thought and speech paced by arousal and frontal control": { beginner: "The brain sets the speed of talking" },
    "Elevated mood accelerates thought (mania or hypomania)": { beginner: "High mood makes thoughts race" },
    "Stimulants or medicines drive overactivity": { beginner: "Drugs or medicines speed things up" },
    "Thyroid or brain disease disinhibits or speeds thought": { beginner: "Thyroid or brain illness" },
    "Anxiety or habit speeds speech without racing thought": { beginner: "Nervous or naturally fast talking" },
    "Pressured speech with flight of ideas, grandiosity and little sleep": { beginner: "Non-stop talking and little sleep" },
    "Dilated pupils, tremor, tachycardia or focal neurology": { beginner: "Body signs of another cause" },
    "Drug screen, thyroid function or brain imaging find a secondary cause": { beginner: "Tests find a body cause" },
    "Exhaustion, reckless harm, debts, violence or suicide": { beginner: "Mania can cause serious harm" },
  },
  enquiry: {
    opening: "Sleep loss can trigger mania, and mania reduces the need for sleep: the two may feed each other.",
    questions: [
      {
        question: "Is disrupted sleep a cause of manic episodes or only an early symptom?",
        status: "emerging",
        answer: {
          beginner: "Probably both. Losing sleep seems to set off mania in some people, and mania then makes them sleep even less.",
          student: "Sleep loss often precedes manic relapse, and sleep deprivation, jet lag and shift work are reported triggers. Experimental sleep deprivation can induce mood switching in some people with bipolar disorder. Circadian clock gene variants are associated with the illness.",
          advanced: "Prospective monitoring studies suggest sleep change predicts next-day mood shifts, supporting a causal contribution, but confounding by early prodromal symptoms is hard to exclude; whether protecting sleep prevents episodes needs trial evidence.",
        },
        discriminate: "Does an intervention that stabilises sleep reduce manic relapse compared with usual care?",
        limits: "Much evidence is observational and relies on self-reported sleep.",
        claims: ["PSP-POS-010"],
      },
    ],
  },
  sources: [S.cg185, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-POS-010", text: "Arousal, catecholamine tone and frontal control of thought and speech; mania and hypomania in bipolar affective disorder, schizoaffective disorder and mixed states; flight of ideas and associated features; stimulant, steroid, antidepressant and dopaminergic causes; hyperthyroidism and frontal, infective or degenerative brain disease; anxious and habitual fast speech; distinguishing signs; harms of mania including suicide in mixed states; sleep and circadian links. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-POS-001", text: "Mania: calm low-stimulation setting, consider stopping antidepressants, offer haloperidol, olanzapine, quetiapine or risperidone, then an alternative, then add lithium or valproate; no lamotrigine for mania; ECT for prolonged or severe mania. Bipolar depression: fluoxetine with olanzapine or quetiapine, alternatives olanzapine or lamotrigine, plus psychological therapy. Long term: lithium first line, then an antipsychotic, then valproate combinations under MHRA measures. Lithium baseline tests, level targets and monitoring intervals.", source: "nice-cg185", locator: "Recommendations 1.5.1 to 1.5.13, 1.6.1, 1.6.3, 1.7.5, 1.7.7 to 1.7.10, box 1, 1.10.14 to 1.10.21, 1.10.24", review: "unreviewed" },
    { id: "PSP-POS-020", text: "Mental state examination, collateral history and risk assessment; physical examination; urine drug screen, thyroid function and baseline bloods; medication review; neuroimaging and further tests for late or atypical onset; de-escalation and rapid tranquillisation under local protocol; urgent psychiatric assessment; stopping antidepressants on specialist advice; antipsychotic for acute mania; long-term mood stabiliser with lithium as the main option; avoid valproate in women who could become pregnant; treat secondary causes; crisis team, admission, Mental Health Act and safeguarding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
