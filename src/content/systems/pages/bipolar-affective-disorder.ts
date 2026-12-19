import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bipolar affective disorder, including mania and hypomania. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const bipolarAffectiveDisorder: TopicPage = {
  slug: "bipolar-affective-disorder",
  vignette: {
    text:
      "A 24-year-old trainee accountant is brought to the emergency department by her sister. For ten days she has slept two hours a night, feels full of energy and has spent her savings on stock for a business she plans to launch worldwide next week. She talks rapidly, jumps between topics and is irritable when interrupted. She says she has never felt better. She was treated for depression two years ago and was restarted on an antidepressant last month.",
    question: "What explains the change, and why might the recent prescription matter?",
    reveal:
      "A manic episode in bipolar affective disorder. Elevated or irritable mood with increased energy, reduced need for sleep, pressured speech, grandiose plans and reckless spending lasting at least a week with marked impairment defines mania, and a previous depressive episode makes the diagnosis bipolar. Antidepressants can precipitate mania. She needs a risk assessment, exclusion of substances and physical causes, the antidepressant stopped, an antipsychotic started, and assessment by secondary care mental health services, using the Mental Health Act if she is at risk and refuses treatment she needs.",
  },
  summary: {
    beginner:
      "Bipolar disorder causes episodes of very high mood and energy (mania or the milder hypomania) and episodes of depression, with normal periods between. When high, a person may barely sleep, talk fast, feel unstoppable and take risks they later regret. Medicines calm the high episodes and help prevent further ones, and long-term treatment keeps most people well.",
    student:
      "Bipolar affective disorder is recurrent episodes of mania or hypomania and depression. Mania: elevated, expansive or irritable mood with increased energy for at least 7 days (or needing admission), with marked functional impairment or psychotic features. Hypomania: similar but milder symptoms for at least 4 days, without psychosis or marked impairment. Bipolar I includes mania; bipolar II is hypomania with depression. Acute mania: stop any antidepressant and offer an antipsychotic (haloperidol, olanzapine, quetiapine or risperidone). Long term: lithium first line. Bipolar depression: quetiapine, olanzapine with fluoxetine, or lamotrigine; never an antidepressant alone. Valproate must be avoided in anyone who could become pregnant. Suicide risk is high, especially in depressive and mixed states.",
    advanced:
      "Heritability is among the highest in psychiatry, with genetic overlap with schizophrenia and with depression, which challenges the classical separation of mood and psychotic illness. No monoamine model explains switching between poles; circadian and sleep disruption reliably precipitate mania, which hints at a role for clock mechanisms. How lithium works remains unsettled. Mixed states, rapid cycling and first presentation with depression all delay diagnosis.",
  },
  normal: {
    beginner: "Mood, energy and sleep normally rise and fall within limits and settle back after good or bad events.",
    student:
      "Mood regulation involves prefrontal control over limbic structures (amygdala, ventral striatum), monoamine systems, and circadian rhythms that tie sleep, energy and mood together.",
    advanced: "Reward sensitivity and goal-directed drive are modulated by mesolimbic dopamine; sleep loss increases dopaminergic tone and reward responsiveness.",
  },
  keyPoints: [
    "Mania: at least 7 days, marked impairment or psychosis. Hypomania: at least 4 days, no psychosis, no marked impairment.",
    "One manic episode is enough for bipolar disorder; always ask about past highs in anyone with depression.",
    "Acute mania: stop the antidepressant, start an antipsychotic, assess risk.",
    "Lithium is first line for long-term prevention; it needs regular levels and renal, thyroid and calcium checks.",
    "No valproate for anyone who could become pregnant.",
  ],
  mechanism: [
    {
      id: "genes",
      kind: "trigger",
      label: "Strong family history and genetic predisposition",
      why: {
        beginner: "It runs strongly in families.",
        student: "Predisposing: polygenic risk with high heritability; first-degree relatives have a markedly raised risk of bipolar disorder and of depression. Childhood adversity adds to risk.",
      },
      claims: ["PSY-BPAD-010"],
    },
    {
      id: "precipitant",
      kind: "trigger",
      label: "Sleep loss, life events, antidepressants, stimulants, childbirth",
      why: {
        beginner: "Episodes are often set off by lost sleep, stress, some medicines or drugs, or having a baby.",
        student: "Precipitating: disrupted sleep and routine (shift work, travel across time zones), stressful or goal-attaining life events, antidepressants, corticosteroids, stimulants and the postpartum period.",
      },
      claims: ["PSY-BPAD-010"],
    },
    {
      id: "dysregulation",
      kind: "process",
      label: "Mood, reward and circadian systems become unstable",
      from: [{ id: "genes", verb: "predisposes to", type: "causes" }, { id: "precipitant", verb: "tips over", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The brain systems that keep mood and energy steady lose their balance. The details are not fully known.",
        student: "Proposed: increased dopaminergic activity and reward sensitivity in mania, reduced prefrontal regulation of limbic regions, and circadian instability. No single mechanism is established.",
      },
      claims: ["PSY-BPAD-010"],
    },
    {
      id: "mania",
      kind: "process",
      label: "Manic episode: mood, energy and drive run high",
      from: [{ id: "dysregulation", verb: "swings up into", type: "causes" }],
      predict: "Energy and confidence are high and the need for sleep has fallen. What will happen to speech, spending and judgement?",
      why: "Elevated or irritable mood with overactivity. Less sleep further raises drive, so the episode feeds itself. Hypomania is the same change in milder form.",
      claims: ["PSY-BPAD-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Little need for sleep, racing thoughts, overspending, risk-taking",
      from: [{ id: "mania", verb: "is experienced as", type: "causes" }],
      why: {
        beginner: "The person feels wonderful or easily angered, sleeps little without feeling tired, and takes on far too much.",
        student: "Reduced need for sleep, increased energy and libido, distractibility, inflated self-esteem, and reckless spending, driving or sexual behaviour.",
      },
      claims: ["PSY-BPAD-010"],
    },
    {
      id: "mse",
      kind: "sign",
      label: "Pressured speech, flight of ideas, grandiosity, disinhibition, poor insight",
      from: [{ id: "mania", verb: "is observed as", type: "causes" }],
      why: "Mental state examination: bright or dishevelled appearance, overfamiliar, pressured speech, flight of ideas, elated or irritable affect, grandiose ideas or mood-congruent delusions, and loss of insight.",
      claims: ["PSY-BPAD-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Drug screen, thyroid function and other tests normal",
      from: [{ id: "mse", verb: "prompts tests that show", type: "reveals" }],
      why: {
        beginner: "Tests are done to make sure drugs or a physical illness are not the cause.",
        student: "Mania is a clinical diagnosis. Exclude stimulant use, thyrotoxicosis, corticosteroids and, in a late first episode, frontal lobe or other organic disease. Baseline bloods prepare for lithium or antipsychotics.",
      },
      claims: ["PSY-BPAD-010", "PSY-BPAD-020"],
    },
    {
      id: "depression",
      kind: "process",
      label: "Depressive episodes and recurrence",
      from: [{ id: "dysregulation", verb: "also swings down into", type: "causes" }],
      why: "Depression takes up more of the illness than mania for most people. Stopping medicine, substance use and irregular sleep perpetuate relapse.",
      claims: ["PSY-BPAD-010"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Debt, exploitation, accidents, job and relationship loss, suicide",
      from: [{ id: "symptoms", verb: "leads to", type: "risk" }, { id: "depression", verb: "carries a high risk of", type: "risk" }],
      why: {
        beginner: "When high, people can lose money, be taken advantage of or get hurt. When low or mixed, the risk of suicide is high.",
        student: "Risks in mania: financial, sexual, driving, aggression, vulnerability and self-neglect. Suicide risk is highest in depressive and mixed episodes and soon after discharge.",
      },
      claims: ["PSY-BPAD-010"],
    },
  ],
  mindMap: [
    { label: "Mania", items: ["Elevated or irritable mood", "Reduced need for sleep", "Pressured speech", "Flight of ideas", "Grandiosity", "Disinhibition", "Psychotic features"] },
    { label: "Types", items: ["Bipolar I (mania)", "Bipolar II (hypomania and depression)", "Mixed episode", "Rapid cycling", "Cyclothymia"] },
    { label: "Secondary causes", items: ["Antidepressants", "Corticosteroids", "Stimulants", "Thyrotoxicosis", "Frontal lobe disease"] },
    { label: "Acute mania", items: ["Stop antidepressant", "Antipsychotic", "Lithium or valproate added", "Benzodiazepine short term", "Mental Health Act if needed"] },
    { label: "Long term", items: ["Lithium", "Psychoeducation", "Relapse signature", "Regular sleep", "Physical health checks"] },
    { label: "Lithium toxicity", items: ["Coarse tremor", "Vomiting and diarrhoea", "Ataxia", "Confusion", "Seizures"] },
  ],
  presentation: {
    symptoms: [
      { text: "Elated or irritable mood with boundless energy", node: "symptoms", presents: ["altered-mood"] },
      { text: "Sleeping very little without feeling tired", node: "symptoms", presents: ["sleep-problems"] },
      { text: "Reckless spending, driving or sexual behaviour out of character", node: "risk", presents: ["behaviour-personality-change"] },
      { text: "Periods of low mood, loss of interest and hopelessness", node: "depression", presents: ["suicidal-thoughts"] },
    ],
    signs: [
      { text: "Pressured speech and flight of ideas", node: "mse", presents: ["pressure-of-speech"] },
      { text: "Grandiose ideas or delusions", node: "mse", presents: ["delusions"] },
      { text: "Overactivity, distractibility, disinhibition, irritability", node: "mse", presents: ["agitation"] },
    ],
    labs: [
      { text: "Urine drug screen and thyroid function normal", node: "tests" },
      { text: "Lithium level in the target range, taken 12 hours after the dose", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History with a collateral account, mental state examination and risk assessment",
        shows: {
          beginner: "Family or friends often describe the change best, because the person may feel nothing is wrong.",
          student: "Establishes duration, impairment, psychotic features, previous highs and lows, medicines and substances, and risk to self (including suicide), to others, from exploitation, to finances and to driving.",
        },
        node: "mse",
        claims: ["PSY-BPAD-020"],
      },
      { test: "Urine drug screen, thyroid function, full blood count, urea and electrolytes, glucose, pregnancy test where relevant", shows: "Excludes substances and thyrotoxicosis; baseline before medicines.", node: "tests", claims: ["PSY-BPAD-020"] },
    ],
    confirmatory: [
      { test: "Specialist psychiatric assessment", shows: "Confirms mania or hypomania and the bipolar diagnosis; a first episode late in life prompts a search for an organic cause, with brain imaging if indicated.", node: "mania", claims: ["PSY-BPAD-020"] },
    ],
    definitive: [
      { test: "Before lithium: weight or BMI, urea and electrolytes with calcium, eGFR, thyroid function and full blood count; ECG if there is cardiovascular disease or risk. Lithium level 1 week after starting and after each dose change, weekly until stable (aim 0.6 to 0.8 mmol/L at first), every 3 months in the first year, then every 6 months (3-monthly in higher-risk groups); weight, renal, thyroid and calcium every 6 months; ask about neurotoxicity at every visit", shows: "Lithium has a narrow therapeutic range and can cause renal impairment, hypothyroidism and hyperparathyroidism.", node: "tests", claims: ["PSY-BPAD-001", "PSY-BPAD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess and manage risk; refer urgently to secondary care mental health services; consider the Mental Health Act if the person is at risk and will not accept necessary assessment or treatment", claims: ["PSY-BPAD-020"] },
      { action: "Consider stopping an antidepressant (an antipsychotic is offered whether or not it is stopped); advise against important decisions until recovered", claims: ["PSY-BPAD-001", "PSY-BPAD-020"] },
    ],
    firstLine: [
      { action: "Acute mania not on an antipsychotic or mood stabiliser: offer haloperidol, olanzapine, quetiapine or risperidone; if poorly tolerated or ineffective at maximum licensed dose, switch to another from that list; if already on lithium, check the level to optimise it and consider adding one of these. Do not use lamotrigine for mania", claims: ["PSY-BPAD-001"] },
      { action: "A calm, low-stimulation setting and help to restore sleep, keeping contact with carers; a short course of a benzodiazepine may be added for agitation", claims: ["PSY-BPAD-001", "PSY-BPAD-020"] },
    ],
    definitive: [
      { action: "Long-term prevention: offer lithium first line (the most effective long-term treatment); if unsuitable or ineffective, consider an antipsychotic (for example aripiprazole, asenapine, olanzapine, quetiapine or risperidone); then valproate with an antipsychotic or lithium. MHRA: do not start valproate under 55 unless 2 specialists independently agree; in women and girls able to have children only under the Pregnancy Prevention Programme", claims: ["PSY-BPAD-001"] },
      { action: "Moderate or severe bipolar depression not on treatment: offer fluoxetine with olanzapine, or quetiapine alone; consider olanzapine alone or lamotrigine alone if preferred, or lamotrigine if no response. Offer a bipolar-specific psychological therapy or CBT, interpersonal therapy or behavioural couples therapy, watching for a switch to mania", claims: ["PSY-BPAD-001"] },
      { action: "Psychoeducation, relapse-signature and crisis planning with the person and family; regular sleep; annual physical health review", claims: ["PSY-BPAD-020"] },
    ],
    escalation: [
      { action: "Mania not settling on a second antipsychotic at maximum licensed dose: consider adding lithium, or valproate if lithium fails or is unsuitable; electroconvulsive therapy for severe or life-threatening mania or depression", claims: ["PSY-BPAD-001", "PSY-BPAD-020"] },
      { action: "Suspected lithium toxicity (coarse tremor, vomiting, ataxia, confusion): stop lithium, urgent level and renal function, fluids, discuss haemodialysis if severe", claims: ["PSY-BPAD-020"] },
    ],
  },
  reasoning: [
    { answer: "Prefrontal, limbic, monoamine and circadian systems keep mood, energy and sleep within limits." },
    { answer: "In genetically predisposed people, a trigger such as sleep loss or an antidepressant destabilises these systems into mania or depression." },
    { answer: "Sustained high mood and drive with loss of judgement, then depressive episodes and recurrence, with social, financial and suicide risk." },
    { answer: "Days of elation or irritability, little sleep, pressured speech, grandiose plans and reckless behaviour, often reported by a relative." },
    { answer: "Substance-induced mania, thyrotoxicosis, corticosteroids, schizophrenia or schizoaffective disorder, emotionally unstable personality disorder, attention deficit hyperactivity disorder, frontal lobe disease." },
    { answer: "Suicidal thoughts, mixed states, psychosis, dangerous behaviour, exploitation, a new baby at home, and signs of lithium toxicity." },
    { answer: "Contain risk, remove precipitants, settle the episode with an antipsychotic, then prevent recurrence with lithium and education." },
    { answer: "Possible pregnancy rules out valproate; renal impairment and interacting medicines (non-steroidal anti-inflammatory drugs, angiotensin-converting enzyme inhibitors, thiazide diuretics) alter lithium use; hypomania may be managed without admission." },
  ],
  twist: {
    change: "A man on stable lithium is started on ibuprofen for back pain and a week later has a coarse tremor, vomiting and unsteadiness.",
    consequence: "This is lithium toxicity, not relapse. Non-steroidal anti-inflammatory drugs reduce renal lithium clearance. Stop both medicines, check the lithium level and renal function urgently and give fluids.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why losing a night's sleep can set off a manic episode in a person with bipolar disorder, and why the episode then sustains itself.",
      prompt: "How are sleep, drive and mood linked?",
      keyPoints: ["Circadian and mood systems are unstable in bipolar disorder", "Sleep loss raises drive and reward sensitivity", "Rising mood further reduces the need for sleep", "A self-reinforcing loop until treated"],
      model: "In bipolar disorder the systems linking circadian rhythm, reward and mood are unstable. Sleep deprivation increases drive and reward sensitivity, which lifts mood and energy; the elevated state further reduces the felt need for sleep, creating a loop that sustains mania. Restoring sleep and damping dopaminergic activity with an antipsychotic break the loop.",
      rule: "Less sleep, more drive, less sleep.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with recurrent depression describes a five-day spell last year of feeling unusually confident and energetic, sleeping four hours and talking more, during which he kept working well. He had no psychotic symptoms.",
      prompt: "What was this episode, and what does it mean for his diagnosis?",
      keyPoints: ["Elevated mood and energy for at least 4 days", "No marked impairment", "No psychotic features", "With depression: bipolar II disorder"],
      model: "A hypomanic episode. With his depressive episodes this indicates bipolar II disorder, so antidepressants alone should be avoided and he should be referred for specialist assessment.",
      answerLabel: "Hypomania (bipolar II disorder)",
      rule: "Ask every depressed patient about past highs.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old woman taking sertraline presents with a first manic episode with grandiose delusions. Drug screen and thyroid function are normal. She is not pregnant.",
      lead: "What is the most appropriate initial treatment?",
      options: [
        { text: "Stop sertraline and start olanzapine", why: "Correct. Remove the precipitant and offer an antipsychotic for acute mania." },
        { text: "Increase sertraline", why: "Antidepressants can precipitate and worsen mania.", errorType: "mechanism" },
        { text: "Start sodium valproate", why: "Avoided in anyone who could become pregnant and not the first step.", errorType: "application" },
        { text: "Start lamotrigine", why: "Used for bipolar depression; not effective for acute mania.", errorType: "discrimination" },
        { text: "Cognitive behavioural therapy alone", why: "Acute mania with psychosis needs medicine first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Stop the antidepressant, start an antipsychotic and assess risk.",
      rule: "Mania: antidepressant off, antipsychotic on.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman has been stable on lithium for three years.",
      lead: "Which tests should be checked every 6 months?",
      options: [
        { text: "Renal function, thyroid function and calcium", why: "Correct. Lithium can cause renal impairment, hypothyroidism and hyperparathyroidism." },
        { text: "Liver function and full blood count", why: "These are the checks for valproate.", errorType: "discrimination" },
        { text: "Full blood count weekly", why: "This is the pattern for starting clozapine.", errorType: "discrimination" },
        { text: "Prolactin and lipids", why: "Relevant to antipsychotics, not lithium.", errorType: "discrimination" },
        { text: "No blood tests once the level is stable", why: "Lithium needs lifelong monitoring.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Lithium level regularly, with renal, thyroid and calcium checks every 6 months.",
      rule: "Lithium: level, kidneys, thyroid, calcium.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 22-year-old has had two days of euphoria, sleeplessness and paranoia after a weekend festival. His pupils are dilated and his pulse is 120 beats per minute. He has no psychiatric history.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Stimulant intoxication", why: "Correct. Short duration, clear trigger and sympathetic signs point to substances." },
        { text: "Bipolar I disorder", why: "Mania requires at least a week (or admission) and exclusion of substances.", errorType: "threshold" },
        { text: "Bipolar II disorder", why: "Needs hypomania for at least 4 days with depressive episodes.", errorType: "threshold" },
        { text: "Schizophrenia", why: "Requires a longer course and characteristic symptoms.", errorType: "discrimination" },
        { text: "Cyclothymia", why: "A long-standing pattern of mild mood swings over years.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Exclude drugs and physical causes before diagnosing a primary mood episode.",
      rule: "New mania: think drugs and thyroid first.",
    },
  },
  levels: {
    "Strong family history and genetic predisposition": { beginner: "It runs in families" },
    "Sleep loss, life events, antidepressants, stimulants, childbirth": { beginner: "Lost sleep, stress, some medicines or drugs, a new baby" },
    "Mood, reward and circadian systems become unstable": { beginner: "The brain's mood balance tips" },
    "Manic episode: mood, energy and drive run high": { beginner: "Mood and energy shoot up" },
    "Little need for sleep, racing thoughts, overspending, risk-taking": { beginner: "Hardly sleeping, racing mind, spending and risks" },
    "Pressured speech, flight of ideas, grandiosity, disinhibition, poor insight": { beginner: "Fast talk, big ideas, no sense anything is wrong" },
    "Drug screen, thyroid function and other tests normal": { beginner: "Tests rule out drugs and physical illness" },
    "Depressive episodes and recurrence": { beginner: "Low spells and repeat episodes" },
    "Debt, exploitation, accidents, job and relationship loss, suicide": { beginner: "Harm to money, safety, work, relationships and life" },
  },
  enquiry: {
    opening: "Lithium, a simple salt, has been used to prevent bipolar relapse for decades, yet how it works is still argued over.",
    questions: [
      {
        question: "How does lithium stabilise mood?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. It changes several chemical signals inside nerve cells, and one or more of these seems to steady mood over weeks.",
          student: "Lithium inhibits inositol monophosphatase and glycogen synthase kinase 3, alters second-messenger signalling and may have neuroprotective effects. Which action is responsible for mood stabilisation is not established.",
          advanced: "Each candidate mechanism explains some findings but not all: other medicines that share one of lithium's actions do not reliably share its clinical effect, and response to lithium varies markedly between patients and runs in families, which suggests a subgroup biology that is not yet defined.",
        },
        discriminate: "Finding biological markers that separate lithium responders from non-responders, and testing whether a selective inhibitor of one target reproduces the benefit, would help to identify the relevant mechanism.",
        limits: "Clinical benefit takes weeks and is measured by relapse over years, so mechanisms seen within hours in the laboratory are hard to link to outcome.",
        claims: ["PSY-BPAD-010"],
      },
    ],
  },
  sources: [S.cg185, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-BPAD-010", text: "Heritability and precipitants of bipolar disorder, proposed dopaminergic and circadian mechanisms, definitions and features of mania, hypomania, bipolar I and II, mental state findings, secondary causes of mania, course, suicide and other risks, lithium pharmacology, toxicity and interactions. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-BPAD-001", text: "Mania: calm low-stimulation setting, consider stopping antidepressants, offer haloperidol, olanzapine, quetiapine or risperidone, then an alternative, then add lithium or valproate; no lamotrigine for mania; ECT for prolonged or severe mania. Bipolar depression: fluoxetine with olanzapine or quetiapine, alternatives olanzapine or lamotrigine, plus psychological therapy. Long term: lithium first line, then an antipsychotic, then valproate combinations under MHRA measures. Lithium baseline tests, level targets and monitoring intervals.", source: "nice-cg185", locator: "Recommendations 1.5.1 to 1.5.13, 1.6.1, 1.6.3, 1.7.5, 1.7.7 to 1.7.10, box 1, 1.10.14 to 1.10.21, 1.10.24", review: "unreviewed" },
    { id: "PSY-BPAD-020", text: "Exclusion of organic causes and which bloods to send, urgent referral and use of the Mental Health Act, short-term benzodiazepines for agitation, sampling lithium 12 hours after a dose, annual physical health review, and recognition and management of lithium toxicity. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
