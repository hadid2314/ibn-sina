import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Depression in adults. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const depression: TopicPage = {
  slug: "depression",
  vignette: {
    text:
      "A 41-year-old teacher sees her GP because she is exhausted. Over the past two months, since her marriage ended, she has woken at 4 am most days and cannot get back to sleep. She no longer enjoys her choir or seeing friends, has lost 4 kg without trying, struggles to concentrate on marking and feels she is failing her pupils. She moves and speaks slowly and makes little eye contact. Her blood tests, including thyroid function, are normal.",
    question: "What connects the early waking, the weight loss and the loss of enjoyment, and what must she be asked before she leaves?",
    reveal:
      "A depressive episode. Persistent low mood and loss of interest and pleasure, with biological symptoms (early morning waking, weight loss, slowing), poor concentration and guilt, lasting more than two weeks and impairing her work. She must be asked directly about thoughts of self-harm and suicide. Treatment is matched to severity and her preference: for more severe depression, a talking therapy such as cognitive behavioural therapy combined with an antidepressant, usually a selective serotonin reuptake inhibitor, with early review and a safety plan.",
  },
  summary: {
    beginner:
      "Depression is more than feeling sad. For weeks on end a person feels low or empty, stops enjoying things, and is tired all the time. Sleep, appetite and concentration suffer, and the person may feel worthless or that life is not worth living. It is common and treatable with talking therapy, medicine or both. Anyone with thoughts of ending their life needs help straight away.",
    student:
      "Depression is persistent low mood or loss of interest and pleasure (anhedonia), usually with low energy, for at least 2 weeks, with associated symptoms: disturbed sleep, appetite or weight change, poor concentration, psychomotor change, guilt or worthlessness, hopelessness and suicidal thoughts. Severity reflects the number and intensity of symptoms and functional impairment; the Patient Health Questionnaire (PHQ-9) is a common measure, with a score of 16 or more used to separate more severe from less severe depression. Always assess suicide risk. Less severe: guided self-help or other psychological therapy first. More severe: cognitive behavioural therapy (CBT) with an antidepressant, usually a selective serotonin reuptake inhibitor (SSRI). Continue antidepressants for at least 6 months after remission and taper when stopping. Ask about past mania before prescribing.",
    advanced:
      "The monoamine hypothesis explains how the medicines were found better than it explains the illness: reuptake is blocked within hours but improvement takes weeks, and no consistent serotonin deficit has been shown. Current accounts add hypothalamic-pituitary-adrenal (HPA) axis overactivity, inflammation, reduced neuroplasticity and altered network connectivity, none of which is specific. Depression is heterogeneous, and the average advantage of antidepressants over placebo is modest in milder illness and larger in severe illness.",
  },
  normal: {
    beginner: "Mood normally dips after losses and lifts again. Interest, sleep, appetite and energy keep to a steady daily rhythm.",
    student:
      "Mood and motivation depend on prefrontal-limbic circuits modulated by serotonin, noradrenaline and dopamine. The HPA axis responds to stress and is switched off by cortisol feedback. Sleep and appetite follow circadian control.",
    advanced: "Reward learning relies on mesolimbic dopamine; hippocampal plasticity and neurotrophic factors support adaptation to stress.",
  },
  keyPoints: [
    "Core: low mood, anhedonia and low energy for at least 2 weeks, with functional impairment.",
    "Ask every patient directly about self-harm and suicidal thoughts, and agree a safety plan.",
    "Ask about past mania or hypomania before starting an antidepressant.",
    "Match treatment to severity and preference: psychological therapy, an SSRI, or both.",
    "Review early after starting an antidepressant, sooner in people under 25 or at higher risk; continue for at least 6 months after recovery.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Family history, childhood adversity, chronic illness, isolation",
      why: {
        beginner: "Some people are more vulnerable because of their genes, a hard start in life, long-term illness or loneliness.",
        student: "Predisposing: moderate heritability, early abuse or loss, neuroticism, chronic physical illness or pain, social isolation, unemployment and previous episodes.",
      },
      claims: ["PSY-DEP-010"],
    },
    {
      id: "precipitant",
      kind: "trigger",
      label: "Loss, stress, childbirth, physical illness, medicines, alcohol",
      why: "Precipitating: bereavement, separation, job loss, the postnatal period, stroke or myocardial infarction, hypothyroidism, corticosteroids and alcohol.",
      claims: ["PSY-DEP-010"],
    },
    {
      id: "biology",
      kind: "process",
      label: "Stress-system overactivity and altered monoamine signalling",
      from: [{ id: "predisposing", verb: "sensitises", type: "causes" }, { id: "precipitant", verb: "activates", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Long-lasting stress seems to change the brain's stress hormones and mood chemicals, though exactly how is still debated.",
        student: "Proposed: sustained HPA axis activation with raised cortisol, changes in serotonin, noradrenaline and dopamine signalling, and reduced hippocampal plasticity. None is established as the cause or usable as a test.",
      },
      claims: ["PSY-DEP-010"],
    },
    {
      id: "cognition",
      kind: "process",
      label: "Negative views of self, world and future",
      from: [{ id: "precipitant", verb: "is interpreted through", type: "causes" }, { id: "biology", verb: "biases thinking towards", type: "causes" }],
      why: {
        beginner: "The person starts to see themselves as a failure, the world as hostile and the future as hopeless.",
        student: "Beck's cognitive triad, with automatic negative thoughts and biases such as overgeneralisation. Hopelessness is the cognition most closely linked to suicide risk.",
      },
      claims: ["PSY-DEP-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Low mood, anhedonia, fatigue; poor sleep, appetite and concentration",
      from: [{ id: "biology", verb: "produces", type: "causes" }, { id: "cognition", verb: "produces", type: "causes" }],
      predict: "Reward circuits respond less and the stress system is overactive. What will happen to sleep, appetite and enjoyment?",
      why: {
        beginner: "Nothing is enjoyable, everything is an effort, and sleep and appetite go wrong.",
        student: "Core symptoms plus biological (somatic) symptoms: early morning waking, diurnal variation with mood worst in the morning, loss of appetite, weight and libido. Atypical depression has increased sleep and appetite.",
      },
      claims: ["PSY-DEP-010"],
    },
    {
      id: "withdrawal",
      kind: "process",
      label: "Withdrawal, inactivity, rumination and alcohol deepen the low mood",
      from: [{ id: "symptoms", verb: "leads to", type: "causes" }, { id: "cognition", verb: "is reinforced by", type: "worsens" }],
      why: {
        beginner: "Doing less and seeing fewer people removes the things that might lift mood, so the low deepens.",
        student: "Perpetuating: loss of rewarding activity, rumination, insomnia, alcohol, continuing stressors and unhelpful responses from others. Behavioural activation targets this loop.",
      },
      claims: ["PSY-DEP-010"],
    },
    {
      id: "mse",
      kind: "sign",
      label: "Slowed movement and speech, poor eye contact, flat or tearful affect",
      from: [{ id: "symptoms", verb: "is observed as", type: "causes" }],
      why: "Mental state examination: self-neglect, psychomotor retardation or agitation, quiet slow speech, low and unreactive mood, thoughts of guilt, worthlessness and hopelessness, and in severe cases mood-congruent delusions or hallucinations.",
      claims: ["PSY-DEP-010"],
    },
    {
      id: "scores",
      kind: "lab",
      label: "Raised PHQ-9 score; blood tests normal",
      from: [{ id: "symptoms", verb: "is measured by", type: "reveals" }],
      why: {
        beginner: "A questionnaire gives a score for how bad things are, and blood tests check that a physical illness is not to blame.",
        student: "Questionnaires measure severity and track response; they do not replace clinical assessment. Bloods (full blood count, thyroid function, glucose, others as indicated) exclude physical contributors.",
      },
      claims: ["PSY-DEP-010", "PSY-DEP-020"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Self-harm and suicide, self-neglect, psychotic depression, recurrence",
      from: [{ id: "cognition", verb: "through hopelessness leads to", type: "risk" }, { id: "withdrawal", verb: "leads to", type: "risk" }],
      why: {
        beginner: "Feeling hopeless can lead to thoughts of suicide. Severe depression can stop a person eating, drinking or looking after themselves.",
        student: "Risk rises with hopelessness, previous self-harm, a plan or intent, psychosis, alcohol, isolation, male sex and recent discharge. Depression recurs in many people, and each episode raises the chance of another.",
      },
      claims: ["PSY-DEP-010"],
    },
  ],
  mindMap: [
    { label: "Core symptoms", items: ["Low mood", "Anhedonia", "Low energy"] },
    { label: "Biological symptoms", items: ["Early morning waking", "Mood worse in the morning", "Loss of appetite and weight", "Loss of libido", "Psychomotor slowing or agitation"] },
    { label: "Cognitive symptoms", items: ["Poor concentration", "Guilt and worthlessness", "Hopelessness", "Suicidal thoughts"] },
    { label: "Physical causes and mimics", items: ["Hypothyroidism", "Anaemia", "Corticosteroids", "Alcohol", "Dementia", "Parkinson's disease"] },
    { label: "Treatment", items: ["Guided self-help", "Cognitive behavioural therapy", "Behavioural activation", "SSRI", "Mirtazapine or other class", "Electroconvulsive therapy"] },
    { label: "SSRI cautions", items: ["Bleeding with non-steroidal anti-inflammatory drugs or anticoagulants", "Hyponatraemia in older people", "QT prolongation with citalopram", "Serotonin syndrome", "Discontinuation symptoms"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent low mood and loss of interest or pleasure", node: "symptoms", presents: ["altered-mood"] },
      { text: "Tiredness and lack of energy", node: "symptoms", presents: ["fatigue"] },
      { text: "Early morning waking or other sleep disturbance", node: "symptoms", presents: ["sleep-problems"] },
      { text: "Loss of appetite and weight", node: "symptoms", presents: ["weight-loss"] },
      { text: "Thoughts that life is not worth living, or of self-harm", node: "risk", presents: ["suicidal-thoughts", "self-harm-presentation"] },
      { text: "Older adults: forgetfulness and poor concentration resembling dementia", node: "symptoms", presents: ["memory-loss"] },
    ],
    signs: [
      { text: "Psychomotor retardation or agitation, reduced eye contact, tearfulness", node: "mse" },
      { text: "Self-neglect, weight loss, poor fluid intake in severe illness", node: "risk", presents: ["self-neglect"] },
    ],
    labs: [
      { text: "PHQ-9 score indicates severity and tracks change", node: "scores" },
      { text: "Normal full blood count and thyroid function", node: "scores" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, mental state examination and risk assessment",
        shows: {
          beginner: "Talking through symptoms, how long they have lasted and how life is affected makes the diagnosis and shows how urgent help is.",
          student: "Establishes core and associated symptoms, duration, impairment, past episodes, past mania or hypomania, alcohol and drugs, psychosocial stressors and supports. Ask directly about suicidal thoughts, plans, intent, previous self-harm and protective factors.",
        },
        node: "mse",
        claims: ["PSY-DEP-020"],
      },
      { test: "A validated questionnaire such as the PHQ-9", shows: "A baseline measure of severity; a score of 16 or more indicates more severe depression.", node: "scores", claims: ["PSY-DEP-020"] },
    ],
    confirmatory: [
      { test: "Blood tests guided by the history: full blood count, thyroid function, glucose or HbA1c, urea and electrolytes, liver function, vitamin B12 and folate", shows: "Looks for physical contributors such as hypothyroidism and anaemia. Depression itself has no diagnostic test.", node: "scores", claims: ["PSY-DEP-020"] },
    ],
    definitive: [
      { test: "Specialist mental health assessment for severe, psychotic, treatment-resistant or high-risk depression, or possible bipolar disorder", shows: "Clarifies diagnosis and risk and opens access to combined, augmented or inpatient treatment.", node: "risk", claims: ["PSY-DEP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess suicide risk; if there is a plan, intent or psychosis, arrange same-day mental health assessment (crisis team); consider the Mental Health Act if the person is at serious risk and refuses help", claims: ["PSY-DEP-020"] },
      { action: "Agree a safety plan: warning signs, coping steps, people and services to contact, and making the environment safer; involve family or carers with consent", claims: ["PSY-DEP-020"] },
    ],
    firstLine: [
      { action: "Less severe depression: discuss options and offer guided self-help or another psychological therapy (CBT, behavioural activation) first; an antidepressant if the person prefers", claims: ["PSY-DEP-020"] },
      { action: "More severe depression: individual CBT with an antidepressant, usually an SSRI such as sertraline", claims: ["PSY-DEP-020"] },
      { action: "Advice on sleep, activity, alcohol and social contact; address stressors such as debt, housing and work", claims: ["PSY-DEP-020"] },
    ],
    definitive: [
      { action: "Review within 2 weeks of starting an antidepressant, and within 1 week for people aged 18 to 25 or at higher risk of suicide", claims: ["PSY-DEP-020"] },
      { action: "Continue the antidepressant for at least 6 months after remission, longer after recurrent episodes; stop by gradual taper and explain discontinuation symptoms", claims: ["PSY-DEP-020"] },
    ],
    escalation: [
      { action: "No response after an adequate trial: check adherence and diagnosis, then increase the dose, switch to another SSRI or another class (for example mirtazapine or venlafaxine), or add psychological therapy", claims: ["PSY-DEP-020"] },
      { action: "Specialist options: augmentation with lithium or an antipsychotic; an antipsychotic added for psychotic depression; electroconvulsive therapy for severe, life-threatening depression (not eating or drinking, high suicide risk, catatonia)", claims: ["PSY-DEP-020"] },
    ],
  },
  reasoning: [
    { answer: "Prefrontal-limbic circuits, monoamines and the stress axis keep mood, motivation, sleep and appetite stable and responsive to events." },
    { answer: "In a vulnerable person, a stressor produces sustained biological and cognitive change that does not switch off." },
    { answer: "Low mood, anhedonia and fatigue with biological symptoms, then withdrawal and rumination that deepen the episode, and a risk of suicide." },
    { answer: "Weeks of low mood or loss of interest, tiredness, poor sleep and concentration; in older people, physical complaints or apparent memory loss." },
    { answer: "Normal grief or adjustment, bipolar depression, hypothyroidism, anaemia, alcohol or drug use, dementia, medicines such as corticosteroids, anxiety disorders." },
    { answer: "Suicidal plan or intent, psychotic symptoms, not eating or drinking, severe self-neglect, postnatal onset, and a history of mania." },
    { answer: "Make the person safe, then treat according to severity: psychological therapy to break the cognitive and behavioural loops, an antidepressant when more severe, and both together for the best response." },
    { answer: "Past mania (avoid antidepressant alone), psychosis (add an antipsychotic), older age or use of anticoagulants or non-steroidal anti-inflammatory drugs (bleeding and sodium), pregnancy or breastfeeding, and age under 25 (earlier review)." },
  ],
  twist: {
    change: "On direct questioning the same woman describes a week three years ago when she slept three hours a night, felt elated, started several projects and spent heavily.",
    consequence: "A past hypomanic or manic episode makes this bipolar depression. An antidepressant alone risks switching her into mania; she needs specialist assessment and treatment chosen for bipolar disorder.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how withdrawing from activities keeps a depressive episode going.",
      prompt: "What happens to rewarding experience and to negative thinking when a person does less?",
      keyPoints: ["Low mood and fatigue reduce activity", "Fewer rewarding or mastering experiences", "More time for rumination; negative beliefs go unchallenged", "Mood falls further: a loop that behavioural activation targets"],
      model: "Low mood, anhedonia and fatigue lead the person to do less and see fewer people. This removes experiences of pleasure and achievement, leaves more time to ruminate, and appears to confirm beliefs of being useless or unwanted. Mood falls further and activity drops again. Behavioural activation breaks the loop by scheduling activity regardless of mood.",
      rule: "Doing less makes mood worse, not better.",
    },
    q2: {
      kind: "recognition",
      stem: "A 78-year-old man is brought with three months of poor memory and concentration. He answers most cognitive questions with 'I don't know', has lost weight, wakes early and says he is a burden.",
      prompt: "What diagnosis should be considered before dementia?",
      keyPoints: ["Subacute onset over months", "'Don't know' answers rather than confabulated errors", "Biological symptoms of depression", "Ideas of being a burden: assess suicide risk"],
      model: "Depression presenting as apparent cognitive impairment (pseudodementia). The onset, biological symptoms and negative cognitions point to depression, which is treatable; his statement about being a burden requires a suicide risk assessment.",
      answerLabel: "Depression (pseudodementia)",
      rule: "In older people, low mood can look like memory loss.",
    },
    q3: {
      kind: "management",
      stem: "A 35-year-old man has severe depression with a PHQ-9 score of 21. He has no suicidal plans, no past mania and takes no other medicines. He wants the most effective treatment.",
      lead: "What should be offered?",
      options: [
        { text: "Individual CBT with an SSRI", why: "Correct. Combined treatment is the usual first choice for more severe depression." },
        { text: "Watchful waiting for 4 weeks", why: "Inappropriate for severe depression.", errorType: "threshold" },
        { text: "A benzodiazepine at night", why: "Does not treat depression and carries dependence risk.", errorType: "knowledge" },
        { text: "Electroconvulsive therapy", why: "Reserved for life-threatening or treatment-resistant depression.", errorType: "sequencing" },
        { text: "Lithium", why: "An augmentation option under specialist care, not first line.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "More severe depression: psychological therapy plus an antidepressant, with early review.",
      rule: "More severe: therapy plus SSRI.",
    },
    q4: {
      kind: "management",
      stem: "A 22-year-old woman is started on sertraline for depression. She has fleeting thoughts that life is not worth living but no plan or intent.",
      lead: "When should she be reviewed?",
      options: [
        { text: "Within 1 week", why: "Correct. People under 25 and those at higher suicide risk are reviewed early, as agitation and suicidal thoughts can increase at the start of treatment." },
        { text: "In 2 weeks", why: "The usual interval for adults without added risk; she is under 25 with suicidal thoughts.", errorType: "threshold" },
        { text: "In 6 weeks, when the medicine has worked", why: "Too late to detect early deterioration.", errorType: "threshold" },
        { text: "In 6 months, when stopping is considered", why: "Misreads the continuation period as the review interval.", errorType: "reading" },
        { text: "Only if she feels worse", why: "Review should be planned, not left to the patient.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Early planned review and a safety plan for younger adults and anyone at increased risk.",
      rule: "Under 25 on a new antidepressant: see within a week.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "An 80-year-old woman started citalopram four weeks ago. She is now confused and nauseated and has had a fall. She takes no diuretics.",
      lead: "Which test is most likely to explain this?",
      options: [
        { text: "Serum sodium", why: "Correct. SSRIs can cause hyponatraemia through inappropriate antidiuretic hormone secretion, especially in older people." },
        { text: "Serum calcium", why: "Hypercalcaemia causes confusion but is not an SSRI effect.", errorType: "discrimination" },
        { text: "Thyroid function", why: "A slower cause of low mood and cognitive change, not linked to the new medicine.", errorType: "discrimination" },
        { text: "Vitamin B12", why: "Deficiency develops over months to years.", errorType: "discrimination" },
        { text: "Serum lithium", why: "She is not taking lithium.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "New confusion, nausea or falls in an older person on an SSRI: check the sodium.",
      rule: "Older person, new SSRI, confusion: sodium.",
    },
  },
  levels: {
    "Family history, childhood adversity, chronic illness, isolation": { beginner: "Genes, a hard start, long illness, loneliness" },
    "Loss, stress, childbirth, physical illness, medicines, alcohol": { beginner: "A loss, stress, illness or having a baby" },
    "Stress-system overactivity and altered monoamine signalling": { beginner: "Stress hormones and mood chemicals change" },
    "Negative views of self, world and future": { beginner: "Seeing self, world and future as bleak" },
    "Low mood, anhedonia, fatigue; poor sleep, appetite and concentration": { beginner: "Low, joyless, tired; poor sleep and appetite" },
    "Withdrawal, inactivity, rumination and alcohol deepen the low mood": { beginner: "Doing less and brooding make it worse" },
    "Slowed movement and speech, poor eye contact, flat or tearful affect": { beginner: "Slowed down, tearful, little eye contact" },
    "Raised PHQ-9 score; blood tests normal": { beginner: "A questionnaire score; normal blood tests" },
    "Self-harm and suicide, self-neglect, psychotic depression, recurrence": { beginner: "Risk to life and health; it can come back" },
  },
  enquiry: {
    opening: "Antidepressants raise synaptic serotonin within hours, yet mood takes weeks to lift.",
    questions: [
      {
        question: "If SSRIs act on serotonin within hours, why do they take weeks to work?",
        status: "debated",
        answer: {
          beginner: "The medicine starts a slow chain of changes in the brain. The first chemical effect is quick, but the brain needs weeks to adapt, and mood follows the adaptation.",
          student: "Several explanations are proposed: gradual desensitisation of inhibitory serotonin autoreceptors, slow changes in gene expression and neuroplasticity, and an early shift in emotional processing towards positive information that takes time and experience to change mood.",
          advanced: "These accounts are not mutually exclusive and none is confirmed. The delay itself is questioned: pooled trial data suggest that some improvement begins in the first two weeks. That rapid-acting treatments acting on glutamate can lift mood within hours suggests the monoamine route is one of several paths to recovery.",
        },
        discriminate: "Measuring whether early changes in emotional processing or in markers of plasticity predict later clinical response in individual patients would test these accounts against each other.",
        limits: "There is no direct way to measure synaptic serotonin or plasticity in the living human brain, so the evidence is indirect.",
        claims: ["PSY-DEP-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-DEP-010", text: "Predisposing, precipitating and perpetuating factors for depression, monoamine, HPA axis and neuroplasticity hypotheses and their limits, the cognitive triad, core, biological and cognitive symptoms, mental state findings, differential diagnosis including bipolar depression and pseudodementia, suicide risk factors, and adverse effects of SSRIs including hyponatraemia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-DEP-020", text: "Assessment including suicide risk and safety planning; PHQ-9 with a score of 16 or more indicating more severe depression; blood tests for physical contributors; psychological therapy first for less severe depression and CBT with an SSRI for more severe depression; review within 2 weeks, or 1 week for ages 18 to 25 or higher risk; continuation for at least 6 months after remission with tapered withdrawal; switching, augmentation, antipsychotic for psychotic depression and electroconvulsive therapy; crisis team and Mental Health Act. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
