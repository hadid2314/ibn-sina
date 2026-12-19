import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Generalised anxiety disorder in adults. Teaching draft, not clinically reviewed.
 * Stepped care and medicine choices are general UK teaching and have not been checked against UK guidance.
 */
export const generalisedAnxietyDisorder: TopicPage = {
  slug: "generalised-anxiety-disorder",
  vignette: {
    text:
      "A 38-year-old primary school teacher has felt on edge for most of the past year. She worries about her children's safety, her marking, money and her mother's health, moving from one to the next and unable to switch off. Her shoulders ache, she lies awake for an hour most nights and she snaps at her family. She drinks five cups of coffee a day. Her pulse is 78 and regular and she has not lost weight.",
    question: "What makes this more than ordinary worry, and what must be excluded?",
    reveal:
      "Generalised anxiety disorder: excessive, hard-to-control worry about many everyday things on most days for months, with muscle tension, poor sleep and irritability, and an effect on daily life. Check thyroid function, ask about caffeine, alcohol, medicines and low mood, and assess risk. Treatment follows stepped care: education and guided self-help, then cognitive behavioural therapy or a selective serotonin reuptake inhibitor.",
  },
  summary: {
    beginner:
      "Everyone worries, but in generalised anxiety disorder the worry is there most days for months, jumps from one subject to another and cannot be switched off. The body stays tense: tight muscles, poor sleep, tiredness and irritability. Talking treatments and some antidepressant medicines work well.",
    student:
      "Generalised anxiety disorder (GAD) is excessive, uncontrollable worry about a range of events on most days for at least 6 months, with symptoms such as restlessness, fatigue, poor concentration, irritability, muscle tension and disturbed sleep, causing distress or impairment. Exclude thyrotoxicosis, stimulant or caffeine excess, alcohol or benzodiazepine withdrawal and depression. Severity can be tracked with the seven-item GAD-7 questionnaire. Stepped care: education and active monitoring; low-intensity psychological interventions (guided self-help, psychoeducation groups); then high-intensity cognitive behavioural therapy (CBT) or applied relaxation, or a selective serotonin reuptake inhibitor (SSRI), usually sertraline. Avoid benzodiazepines except briefly in a crisis.",
    advanced:
      "Worry appears to function as cognitive avoidance: verbal rumination dampens the autonomic response to feared imagery in the short term and so is negatively reinforced. Genetic liability overlaps heavily with that of major depression, which helps to explain their frequent co-occurrence and shared response to antidepressants. Neurobiological accounts (amygdala hyperreactivity with weak prefrontal regulation, altered GABA and monoamine signalling) are supported by group-level findings but do not provide a diagnostic marker.",
  },
  normal: {
    beginner: "Anxiety is the body's alarm. It makes us alert when there is danger and settles once the danger has passed.",
    student:
      "The amygdala detects threat and activates the sympathetic nervous system and the hypothalamic-pituitary-adrenal axis. Prefrontal cortex appraises the threat and switches the response off when it is not needed.",
    advanced: "Moderate arousal improves performance; beyond an optimum it impairs it. Inhibitory GABA interneurones and serotonergic projections tune the threshold of this circuit.",
  },
  keyPoints: [
    "Worry about many things, most days, for at least 6 months, that the person cannot control.",
    "Physical tension, poor sleep, fatigue and irritability are part of the picture.",
    "Exclude thyrotoxicosis, caffeine, alcohol and medicines; look for depression.",
    "Stepped care: self-help first, then CBT or an SSRI (sertraline first).",
    "Benzodiazepines are not a treatment for GAD beyond a short crisis.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: genetic liability, anxious temperament, childhood adversity",
      why: {
        beginner: "Anxiety runs in families, and a cautious temperament or a difficult childhood makes it more likely.",
        student: "Moderate heritability shared with depression; behavioural inhibition, overprotective or adverse upbringing and female sex increase risk.",
      },
      claims: ["PSY-GAD-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: life stress, chronic illness, caring roles",
      why: {
        beginner: "Stress at work, money problems, illness or caring for someone can tip a vulnerable person into constant worry.",
        student: "Onset often follows cumulative stressors; chronic physical illness is a common setting.",
      },
      claims: ["PSY-GAD-010"],
    },
    {
      id: "worry",
      kind: "process",
      label: "Intolerance of uncertainty; worry used as a way of coping",
      from: [{ id: "predisposing", verb: "shapes", type: "causes" }, { id: "precipitating", verb: "activates", type: "causes" }],
      why: {
        beginner: "The person cannot bear not knowing how things will turn out, and comes to feel that worrying keeps bad things from happening.",
        student: "Positive beliefs about worry (it prepares me) and negative beliefs (it is uncontrollable and harmful) maintain it; worry about worry is characteristic.",
      },
      claims: ["PSY-GAD-010"],
    },
    {
      id: "circuit",
      kind: "process",
      label: "Overactive threat circuit with weak prefrontal control",
      from: [{ id: "predisposing", verb: "is thought to produce", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The brain's alarm seems to be set too sensitively. This is a leading idea but has not been proved in individuals.",
        student: "Proposed amygdala hyperreactivity, reduced prefrontal regulation and altered GABA, serotonin and noradrenaline signalling. Evidence is from group averages, so the link is marked uncertain.",
      },
      claims: ["PSY-GAD-010"],
    },
    {
      id: "arousal",
      kind: "process",
      label: "Sustained autonomic and muscular arousal",
      from: [{ id: "worry", verb: "keeps up", type: "causes" }, { id: "circuit", verb: "drives", type: "causes" }],
      predict: "If the body's alarm never fully switches off, which symptoms would you expect after months?",
      why: {
        beginner: "The body stays half-ready for danger all day, which is tiring and uncomfortable.",
        student: "Low-grade sympathetic activation and muscle tension without the discrete surges seen in panic attacks.",
      },
      claims: ["PSY-GAD-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Free-floating worry, restlessness, muscle tension, poor sleep, fatigue, irritability",
      from: [{ id: "worry", verb: "is experienced as", type: "causes" }, { id: "arousal", verb: "produces", type: "causes" }],
      why: {
        beginner: "The mind races from one worry to the next, and the body aches, tires easily and will not settle to sleep.",
        student: "Worry is generalised, not confined to one situation. Tension headaches, difficulty concentrating, initial insomnia and gastrointestinal upset are common.",
      },
      claims: ["PSY-GAD-010"],
    },
    {
      id: "scale",
      kind: "lab",
      label: "Raised GAD-7 score with normal thyroid function",
      from: [{ id: "symptoms", verb: "are measured by", type: "reveals" }],
      why: "The GAD-7 scores seven symptoms over the past two weeks from 0 to 21; scores of 5, 10 and 15 mark mild, moderate and severe anxiety. Normal thyroid function helps to exclude thyrotoxicosis.",
      claims: ["PSY-GAD-010"],
    },
    {
      id: "avoidance",
      kind: "process",
      label: "Perpetuating: avoidance, reassurance seeking, caffeine and alcohol",
      from: [{ id: "symptoms", verb: "prompt", type: "worsens" }],
      why: {
        beginner: "Avoiding things and asking for reassurance feel better for a moment but teach the brain that the worry was justified. Coffee and alcohol make the body more jittery.",
        student: "Safety behaviours prevent disconfirmation of feared outcomes; caffeine raises arousal and alcohol causes rebound anxiety. These are the targets of CBT and lifestyle advice.",
      },
      claims: ["PSY-GAD-010"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Depression, alcohol misuse, impaired work and relationships, suicide risk",
      from: [{ id: "symptoms", verb: "if persistent lead to", type: "risk" }, { id: "avoidance", verb: "adds to", type: "risk" }],
      why: {
        beginner: "Months of anxiety wear people down. Many become depressed and some drink to cope.",
        student: "Comorbid depression is common and raises the risk of self-harm and suicide; ask about both at assessment and at review.",
      },
      claims: ["PSY-GAD-010"],
    },
  ],
  mindMap: [
    { label: "Core features", items: ["Worry about many things", "Most days for 6 months", "Hard to control", "Muscle tension", "Poor sleep", "Irritability"] },
    { label: "Exclude", items: ["Thyrotoxicosis", "Caffeine and stimulants", "Alcohol or benzodiazepine withdrawal", "Medicines such as salbutamol or corticosteroids", "Depression", "Other anxiety disorders"] },
    { label: "Stepped care", items: ["Education and active monitoring", "Guided self-help", "CBT or applied relaxation", "SSRI", "Specialist referral"] },
    { label: "Medicines", items: ["Sertraline first", "Another SSRI or an SNRI", "Pregabalin if these are not tolerated", "Avoid long-term benzodiazepines"] },
  ],
  presentation: {
    symptoms: [
      { text: "Excessive worry about several areas of life that cannot be switched off", node: "symptoms", presents: ["feeling-anxious"] },
      { text: "Difficulty getting to sleep, tiredness and poor concentration", node: "symptoms", presents: ["sleep-problems", "fatigue"] },
      { text: "Muscle aches, tension headaches, palpitations or an unsettled stomach", node: "arousal", presents: ["palpitations"] },
      { text: "Low mood or thoughts of self-harm when depression co-exists", node: "complications", presents: ["altered-mood"] },
    ],
    signs: [
      { text: "Mental state: tense, restless, apprehensive; worried thought content without delusions; insight preserved", node: "symptoms" },
      { text: "Mild tachycardia, fine tremor or sweaty palms; no goitre or eye signs", node: "arousal" },
    ],
    labs: [
      { text: "GAD-7 score raised", node: "scale" },
      { text: "Thyroid function normal", node: "scale" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, mental state examination and a severity questionnaire such as the GAD-7",
        shows: {
          beginner: "How long the worry has gone on, what it is about, how much it affects life and how severe it is.",
          student: "Duration, range and controllability of worry, somatic symptoms, impairment, comorbid depression, substance use and risk. The GAD-7 gives a baseline for monitoring.",
        },
        node: "scale",
        claims: ["PSY-GAD-020"],
      },
      { test: "Thyroid function tests", shows: "Exclude thyrotoxicosis, which mimics anxiety.", node: "scale", claims: ["PSY-GAD-020"] },
    ],
    confirmatory: [
      { test: "Review of caffeine, alcohol, recreational drugs and prescribed medicines", shows: "Stimulants, withdrawal states and medicines such as beta-agonists, corticosteroids and levothyroxine excess can cause or worsen anxiety.", node: "avoidance", claims: ["PSY-GAD-020"] },
    ],
    definitive: [
      { test: "Targeted tests only when the history suggests a physical cause", shows: "For example an ECG for palpitations or glucose for episodic symptoms. Most people need no further tests; over-investigation feeds reassurance seeking.", node: "arousal", claims: ["PSY-GAD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess risk of self-harm and suicide, particularly with comorbid depression; agree a safety plan if needed", claims: ["PSY-GAD-020"] },
      { action: "Explain the diagnosis; advise on sleep, exercise and cutting down caffeine and alcohol; active monitoring", claims: ["PSY-GAD-001"] },
    ],
    firstLine: [
      { action: "Low-intensity psychological interventions through NHS talking therapies: guided or non-facilitated self-help, or psychoeducational groups", claims: ["PSY-GAD-001"] },
      { action: "If marked impairment or no improvement: high-intensity CBT or applied relaxation, or an SSRI (consider sertraline first), by informed choice. CBT or applied relaxation: usually 12 to 15 weekly 1-hour sessions", claims: ["PSY-GAD-001"] },
    ],
    definitive: [
      { action: "If the first SSRI is ineffective: another SSRI or a serotonin-noradrenaline reuptake inhibitor (SNRI); pregabalin if neither class is tolerated, with attention to its dependence potential", claims: ["PSY-GAD-001"] },
      { action: "Warn about early side effects including a transient rise in anxiety; under 30s: see within 1 week and check suicidal thinking weekly for the first month; review every 2 to 4 weeks for 3 months; continue an effective medicine for at least a year", claims: ["PSY-GAD-001"] },
    ],
    escalation: [
      { action: "Refer to specialist mental health services for severe impairment, self-neglect, significant risk, complex comorbidity or failure of the steps above. Benzodiazepines only as a short-term measure in a crisis; no antipsychotics for GAD in primary care", claims: ["PSY-GAD-001"] },
    ],
  },
  reasoning: [
    { answer: "Anxiety is a normal alarm that rises with threat and settles when the threat has gone." },
    { answer: "Worry becomes generalised, constant and uncontrollable, and the body's arousal never fully settles." },
    { answer: "Muscle tension, insomnia, fatigue and irritability, then avoidance, depression and alcohol misuse." },
    { answer: "Months of worry about everything, often presenting with tiredness, headaches, insomnia or physical symptoms." },
    { answer: "Thyrotoxicosis, caffeine or stimulant use, alcohol or benzodiazepine withdrawal, depression, panic disorder, phobias, obsessive-compulsive disorder." },
    { answer: "Suicidal thoughts, severe self-neglect, or features of a physical cause such as weight loss, tremor and resting tachycardia." },
    { answer: "Match treatment to severity: education and self-help, then CBT or an SSRI, then alternatives and specialist care." },
    { answer: "Abnormal thyroid function, heavy alcohol use or prominent depression each redirect treatment to that cause." },
  ],
  twist: {
    change: "The same woman has lost 6 kg, has a resting pulse of 112, a fine tremor and dislikes warm rooms.",
    consequence: "Weight loss, heat intolerance and a resting tachycardia point to thyrotoxicosis. Thyroid function tests come before any psychological or drug treatment for anxiety.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how reassurance seeking and avoidance keep generalised anxiety going.",
      prompt: "What does the person never get the chance to learn?",
      keyPoints: ["Short-term relief of anxiety", "Negative reinforcement of the behaviour", "Feared outcome never disconfirmed", "Intolerance of uncertainty unchanged"],
      model: "Reassurance and avoidance lower anxiety for a short time, which reinforces them. Because the person never stays with the uncertainty, they do not learn that the feared outcome is unlikely or bearable, so the next doubt triggers the same cycle.",
      rule: "Short-term relief, long-term maintenance.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old man has worried daily for a year about work, health and money, with tense shoulders, poor sleep and irritability. He has no discrete attacks and no specific feared situation. Thyroid function is normal.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Generalised, not situational", "Most days for more than 6 months", "Somatic tension and insomnia", "Physical causes excluded"],
      model: "Generalised anxiety disorder: persistent, generalised worry with physical tension, not limited to attacks or to particular situations.",
      answerLabel: "Generalised anxiety disorder",
      rule: "Worry about everything, most days, for months.",
    },
    q3: {
      kind: "management",
      stem: "A 32-year-old woman with GAD has not improved after guided self-help. She has marked impairment at work and asks for medication. She is not pregnant and takes no other medicines.",
      lead: "Which medicine is the usual first choice?",
      options: [
        { text: "Sertraline", why: "Correct. An SSRI is first-line drug treatment and sertraline is the usual first choice in UK teaching." },
        { text: "Diazepam", why: "Benzodiazepines cause tolerance and dependence; short crisis use only.", errorType: "knowledge" },
        { text: "Pregabalin", why: "Reserved for when SSRIs and SNRIs are not tolerated.", errorType: "sequencing" },
        { text: "Quetiapine", why: "Antipsychotics are not started for GAD in primary care.", errorType: "application" },
        { text: "Propranolol", why: "May blunt tremor and palpitations but does not treat the disorder.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "SSRI first, then another SSRI or an SNRI, then pregabalin.",
      rule: "GAD drug treatment starts with sertraline.",
    },
    q4: {
      kind: "investigation",
      stem: "A 29-year-old woman has three months of anxiety, palpitations, weight loss despite a good appetite, and a fine tremor.",
      lead: "Which test is most important?",
      options: [
        { text: "Thyroid function tests", why: "Correct. Weight loss with a good appetite and tremor suggest thyrotoxicosis." },
        { text: "GAD-7 questionnaire", why: "Measures severity of anxiety but does not find the cause.", errorType: "sequencing" },
        { text: "CT of the head", why: "No neurological features to justify it.", errorType: "application" },
        { text: "Serum cortisol at 9 am", why: "Tests for adrenal insufficiency, which does not fit.", errorType: "discrimination" },
        { text: "No tests: refer for CBT", why: "Misses a treatable physical cause.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Exclude physical mimics before labelling anxiety as primary.",
      rule: "Anxiety plus weight loss: check the thyroid.",
    },
    q5: {
      kind: "management",
      stem: "A 22-year-old man starts an SSRI for GAD.",
      lead: "What should he be told about the first weeks of treatment?",
      options: [
        { text: "Anxiety and agitation may briefly worsen, and he will be reviewed early", why: "Correct. Early activation and, in younger adults, emergent suicidal thoughts are reasons for early review." },
        { text: "Benefit is expected within two days", why: "Response usually takes weeks.", errorType: "threshold" },
        { text: "He can stop abruptly as soon as he feels better", why: "Early stopping risks relapse and discontinuation symptoms.", errorType: "knowledge" },
        { text: "The medicine is addictive in the same way as diazepam", why: "SSRIs do not cause tolerance and craving, though they need tapering.", errorType: "discrimination" },
        { text: "No follow-up is needed for three months", why: "Early review is part of safe prescribing.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Set expectations and review early to keep people safe and on treatment.",
      rule: "Warn, then review early.",
    },
  },
  levels: {
    "Predisposing: genetic liability, anxious temperament, childhood adversity": { beginner: "Family tendency and upbringing" },
    "Precipitating: life stress, chronic illness, caring roles": { beginner: "Stress, illness or caring for others" },
    "Intolerance of uncertainty; worry used as a way of coping": { beginner: "Cannot bear not knowing, so worries" },
    "Overactive threat circuit with weak prefrontal control": { beginner: "The brain's alarm is set too sensitively" },
    "Sustained autonomic and muscular arousal": { beginner: "The body stays on alert" },
    "Free-floating worry, restlessness, muscle tension, poor sleep, fatigue, irritability": { beginner: "Constant worry, tense muscles, poor sleep" },
    "Raised GAD-7 score with normal thyroid function": { beginner: "High anxiety score, normal thyroid test" },
    "Perpetuating: avoidance, reassurance seeking, caffeine and alcohol": { beginner: "Avoiding, seeking reassurance, coffee and alcohol" },
    "Depression, alcohol misuse, impaired work and relationships, suicide risk": { beginner: "Depression, drinking and strain on life" },
  },
  enquiry: {
    opening: "Worry feels unpleasant, yet people with generalised anxiety often believe it helps them.",
    questions: [
      {
        question: "Why would the mind keep doing something as unpleasant as worrying?",
        status: "emerging",
        answer: {
          beginner: "Worrying in words may be less frightening than picturing the feared event, so it gives a small, quick relief that keeps the habit going.",
          student: "The avoidance theory proposes that verbal worry suppresses vivid imagery and its autonomic response, so worry is negatively reinforced. A competing account holds that people worry to avoid a sudden swing from calm to distress, preferring to stay braced. Both explain why CBT targets beliefs about worry and tolerance of uncertainty.",
          advanced: "Laboratory studies of physiological responses during worry support parts of each model, but effects are modest and depend on the task. Neither model has been shown to predict treatment response in individuals, and the theories are not mutually exclusive.",
        },
        discriminate: "Measuring autonomic responses when a feared image follows worry compared with relaxation would favour one account over the other.",
        limits: "Much of the evidence comes from student volunteers with high worry scores, not from patients.",
        claims: ["PSY-GAD-010"],
      },
    ],
  },
  sources: [S.cg113, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-GAD-010", text: "Diagnostic features of generalised anxiety disorder including the 6-month duration, risk factors, cognitive models of worry, proposed threat-circuit and neurotransmitter mechanisms, the GAD-7 and its cut-offs, physical mimics, maintaining factors, comorbidity with depression and theories of the function of worry. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-GAD-001", text: "CG113 GAD stepped care: step 1 identify, assess (distress and function, not only symptom count), educate and actively monitor; treat the more severe comorbid disorder first and harmful substance use first. Step 2 low-intensity CBT-based self-help or psychoeducational groups. Step 3 marked impairment or no response: high-intensity CBT or applied relaxation (12 to 15 weekly sessions) or drug treatment; SSRI (consider sertraline first), then another SSRI or an SNRI, pregabalin if SSRIs and SNRIs are not tolerated; no benzodiazepines except short term in crisis; no antipsychotics in primary care. Under 30s: review within 1 week and weekly for a month. Review every 2 to 4 weeks for 3 months; continue an effective drug for at least a year. Step 4 specialist care for severe impairment with risk, self-neglect, complex comorbidity or poor response.", source: "nice-cg113", locator: "Recommendations 1.2.1, 1.2.6 to 1.2.10, 1.2.12, 1.2.17 to 1.2.20, 1.2.23 to 1.2.27, 1.2.30, 1.2.32, 1.2.33, 1.2.37", review: "unreviewed" },
    { id: "PSY-GAD-020", text: "Thyroid function and other tests to exclude physical causes; caffeine, alcohol and medicine review; sleep and exercise advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
