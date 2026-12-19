import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Suicidal thoughts: how they arise on the biopsychosocial model, the conditions and circumstances that drive them,
 * how to ask about them, assess the person's needs and safety, plan for safety and refer. Written clinically, with no
 * method detail. Teaching draft, not clinically reviewed. Assessment and management points come from general UK
 * teaching and have not yet been checked against UK guidance.
 */
export const suicidalThoughts: TopicPage = {
  slug: "suicidal-thoughts",
  vignette: {
    text:
      "A 34-year-old man sees his GP about poor sleep. He lost his job 3 months ago, his partner has left, and he is drinking more. When asked gently, he says he feels a burden to everyone and has been thinking that his family would be better off without him. He has started to think about how he might end his life and has written letters to his children. He has no previous contact with mental health services and lives alone.",
    question: "What is driving his thoughts, how worried should you be, and what do you do first?",
    reveal:
      "He has suicidal thoughts with planning and preparatory acts (letters), most likely in a depressive episode worsened by alcohol, with job loss, relationship breakdown and living alone as stressors. Planning, final acts, hopelessness, being male, alcohol and isolation are all strongly concerning. He should not be left alone; arrange same-day assessment by the crisis resolution and home treatment team or liaison psychiatry, involve a trusted person with his agreement, reduce access to anything he could use to harm himself, and agree a safety plan. Asking directly about suicide does not put the idea into someone's head.",
  },
  summary: {
    beginner:
      "Suicidal thoughts are thoughts about ending your own life. They range from feeling life is not worth living to making plans. They usually come from a mix of mental illness (especially depression), painful life events, alcohol or drugs, and feeling trapped or alone. Asking about them openly is safe and helps. Help focuses on keeping the person safe now, treating what is driving the thoughts and making a plan together for difficult moments.",
    student:
      "Suicidal ideation spans passive thoughts (wishing not to wake), active thoughts, intent, planning and preparation. Ask directly and compassionately. Assess the person's needs and safety: current thoughts, intent, plans and preparations, past self-harm or attempts, hopelessness, mental illness (depression, psychosis, bipolar disorder, personality disorder), substance use, physical illness and pain, recent losses and stressors, protective factors, and who else may be at risk (for example dependent children). Standard UK teaching now moves away from risk scores or low, medium and high labels to decide care, because prediction is poor; assessment should lead to a shared, individual safety plan, treatment of the driving condition and appropriate referral.",
    advanced:
      "Suicide is a rare outcome of a common experience, so even good predictors have very low positive predictive value; most people judged high risk will not die by suicide and many who do were judged low risk. This is why assessment is framed around needs, formulation and safety planning for everyone, rather than allocating care by risk category. The interval after discharge from psychiatric inpatient care, and after an episode of self-harm, are recognised periods of raised risk.",
  },
  normal: {
    beginner: "Most people facing hard times feel sad or stressed but still feel connected to others and hopeful that things can change.",
    student:
      "Distress is usually buffered by problem solving, hope, social connection and reasons for living. Mood, sleep and impulse control are regulated by prefrontal and limbic circuits and monoamine systems.",
    advanced: "Psychological models (for example the integrated motivational-volitional model) separate the development of suicidal thoughts (defeat and entrapment) from the move to acting on them (volitional factors), which explains why many people with thoughts never act.",
  },
  keyPoints: [
    "Ask directly about suicidal thoughts; it does not increase risk.",
    "Explore thoughts, intent, plans, preparations, past attempts, hopelessness and protective factors.",
    "Do not use risk scores to decide who gets help; assess needs and make a safety plan with everyone.",
    "Treat what drives the thoughts: depression, psychosis, substance misuse, pain, crises.",
    "Same-day specialist assessment when there is intent, planning or preparation; do not leave the person alone.",
  ],
  mechanism: [
    {
      id: "coping",
      kind: "trigger",
      label: "Distress normally buffered by hope, connection and coping",
      why: {
        beginner: "Hard times are bearable when we feel hope and have people around us.",
        student: "Problem solving, social support, reasons for living and stable mood regulation protect against suicidal thinking when distress rises.",
      },
      claims: ["PSP-SUI-010"],
    },
    {
      id: "depression",
      kind: "process",
      label: "Depression or bipolar disorder brings hopelessness and worthlessness",
      from: [{ id: "coping", verb: "is overwhelmed by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Severe low mood makes the future look hopeless and makes people feel worthless or a burden.",
        student: "Hopelessness is among the strongest psychological correlates of suicide; depressive and mixed bipolar states, insomnia and agitation add to it.",
      },
      claims: ["PSP-SUI-010"],
    },
    {
      id: "psychosis",
      kind: "process",
      label: "Psychosis or personality disorder distorts reality or emotional control",
      from: [{ id: "coping", verb: "is overwhelmed by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Some illnesses cause frightening voices or beliefs, or intense emotions that are hard to manage.",
        student: "Command hallucinations, persecutory delusions and the period after a first episode carry risk; emotional dysregulation and impulsivity in emotionally unstable personality disorder lead to recurrent crises.",
      },
      claims: ["PSP-SUI-010"],
    },
    {
      id: "stress",
      kind: "process",
      label: "Losses, crises, pain and isolation create entrapment",
      from: [{ id: "coping", verb: "is overwhelmed by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Losing a job, a relationship or health, debt, abuse or chronic pain can make a person feel trapped with no way out.",
        student: "Relationship breakdown, bereavement, unemployment, debt, legal problems, abuse, chronic pain and disabling illness, and social isolation increase risk, especially in combination.",
      },
      claims: ["PSP-SUI-010"],
    },
    {
      id: "substances",
      kind: "process",
      label: "Alcohol and drugs lower inhibition and deepen low mood",
      from: [{ id: "coping", verb: "is weakened by", type: "causes" }],
      why: {
        beginner: "Alcohol and drugs make low mood worse and make people more likely to act on impulse.",
        student: "Intoxication increases impulsivity; chronic misuse worsens depression and social problems. Many people who die by suicide had used alcohol beforehand.",
      },
      claims: ["PSP-SUI-010"],
    },
    {
      id: "ideation",
      kind: "symptom",
      label: "Suicidal thoughts, from passive wishes to intent and planning",
      from: [
        { id: "depression", verb: "leads to", type: "causes" },
        { id: "psychosis", verb: "leads to", type: "causes" },
        { id: "stress", verb: "leads to", type: "causes" },
        { id: "substances", verb: "worsens", type: "worsens" },
      ],
      predict: "Which features of suicidal thinking should most raise your concern?",
      why: {
        beginner: "Thoughts can be fleeting wishes to be gone, or firm plans; plans and preparations are most worrying.",
        student: "Concerning features: intent, planning, preparatory or final acts (letters, putting affairs in order), hopelessness, a recent attempt, a sense of being a burden, and few protective factors.",
      },
      claims: ["PSP-SUI-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Assessment finds treatable drivers (mood, psychosis, intoxication, physical illness)",
      from: [{ id: "ideation", verb: "is explored by", type: "reveals" }],
      why: {
        beginner: "A careful conversation and examination look for the illness and problems behind the thoughts.",
        student: "Mental state examination, structured enquiry about depression and psychosis, alcohol and drug history; physical examination and bloods where a physical cause or intoxication is suspected.",
      },
      claims: ["PSP-SUI-020"],
    },
    {
      id: "act",
      kind: "complication",
      label: "Self-harm or suicide",
      from: [{ id: "ideation", verb: "can lead to", type: "risk" }],
      why: {
        beginner: "Without help, some people go on to hurt themselves or die.",
        student: "Previous self-harm is a strong risk factor for later suicide. Risk rises after discharge from inpatient care, at times of crisis and with intoxication.",
      },
      claims: ["PSP-SUI-010"],
    },
  ],
  mindMap: [
    { label: "Mental illness", items: ["Depression", "Bipolar disorder", "Schizophrenia and psychosis", "Personality disorder", "Eating disorders", "Post-traumatic stress"] },
    { label: "Substances", items: ["Alcohol", "Drug misuse", "Intoxication"] },
    { label: "Life events", items: ["Relationship breakdown", "Bereavement", "Job loss and debt", "Abuse", "Legal problems", "Isolation"] },
    { label: "Physical", items: ["Chronic pain", "New serious diagnosis", "Disability", "Neurological illness"] },
    { label: "Red flags", items: ["Intent or plans", "Preparations or final acts", "Recent self-harm", "Hopelessness", "Command hallucinations", "Recent discharge from mental health care"] },
    { label: "Key steps", items: ["Ask directly", "Mental state examination", "Collateral history", "Safety plan", "Reduce access to means", "Crisis team or liaison psychiatry"] },
  ],
  presentation: {
    symptoms: [
      { text: "Low mood, hopelessness, feeling a burden, poor sleep", node: "depression", presents: ["altered-mood", "sleep-problems"] },
      { text: "Hearing voices or holding frightening beliefs", node: "psychosis", presents: ["hallucinations", "delusions"] },
      { text: "Heavy drinking or drug use", node: "substances", presents: ["substance-misuse"] },
      { text: "Thoughts of death, intent, plans or preparations", node: "ideation" },
      { text: "Recent self-harm", node: "act", presents: ["self-harm-presentation"] },
    ],
    signs: [
      { text: "Withdrawn, tearful, slowed or agitated; poor eye contact", node: "depression" },
      { text: "Signs of intoxication or self-neglect", node: "substances", presents: ["self-neglect"] },
      { text: "Evidence of self-injury", node: "act" },
    ],
    labs: [
      { text: "Blood alcohol or drug screen where intoxication is suspected", node: "screen", claims: ["PSP-SUI-020"] },
      { text: "Thyroid function and other bloods when a physical cause of low mood is suspected", node: "screen", claims: ["PSP-SUI-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Direct, compassionate enquiry about suicidal thoughts, intent, plans, preparations and past attempts",
        shows: {
          beginner: "Finds out how strong the thoughts are and what the person needs.",
          student: "Asking does not increase risk. Explore triggers, hopelessness, protective factors, access to means, risk to others (including children) and what has helped before.",
        },
        node: "ideation",
        claims: ["PSP-SUI-020"],
      },
      { test: "Mental state examination and substance history", shows: "Depression, psychosis, mixed states, intoxication and agitation.", node: "screen", claims: ["PSP-SUI-020"] },
    ],
    confirmatory: [
      { test: "Collateral history from family, carers or other professionals (with consent where possible)", shows: "Changes in behaviour, past crises and what the person may not disclose.", node: "ideation", claims: ["PSP-SUI-020"] },
      { test: "Physical examination and targeted bloods", shows: "Injuries, intoxication and physical causes contributing to low mood.", node: "screen", claims: ["PSP-SUI-020"] },
    ],
    definitive: [
      { test: "Specialist psychosocial assessment (crisis team or liaison psychiatry)", shows: "A formulation of needs and safety, diagnosis and the right setting for care.", node: "ideation", claims: ["PSP-SUI-001", "PSP-SUI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "If there is intent, planning or a recent attempt: keep the person safe, do not leave them alone, treat any physical harm and arrange same-day specialist assessment", claims: ["PSP-SUI-020"] },
      { action: "Reduce access to means in general terms (for example, limited quantities of medicines, removing items with the person's agreement)", claims: ["PSP-SUI-020"] },
    ],
    firstLine: [
      { action: "Agree a written safety plan: warning signs, coping strategies, people and places for support, crisis contacts, making the environment safer", claims: ["PSP-SUI-001", "PSP-SUI-020"] },
      { action: "Involve family or friends with consent; share information without consent if needed to protect life", claims: ["PSP-SUI-020"] },
    ],
    definitive: [
      { action: "Treat the driving condition: psychological therapy and medication for depression, treatment of psychosis, substance misuse support, help with social crises", claims: ["PSP-SUI-020"] },
      { action: "Arrange prompt follow-up and continuity of care, particularly after discharge from hospital", claims: ["PSP-SUI-020"] },
    ],
    escalation: [
      { action: "Crisis resolution and home treatment team, liaison psychiatry in the emergency department, or Mental Health Act assessment if the person refuses help and is at serious risk because of a mental disorder", claims: ["PSP-SUI-020"] },
    ],
  },
  reasoning: [
    { answer: "Distress is normally buffered by hope, problem solving and connection to others." },
    { answer: "Mental illness, substance use, losses, pain and isolation overwhelm coping, producing defeat, entrapment and hopelessness." },
    { answer: "Suicidal thoughts emerge and may progress to intent, planning and acts of self-harm or suicide." },
    { answer: "Often hidden behind other complaints (sleep, pain, tiredness); revealed by asking directly." },
    { answer: "Most common drivers: depression, alcohol misuse, life crises. Most dangerous: severe depression with hopelessness, psychosis with command hallucinations, intoxication, recent self-harm or discharge from care. Also personality disorder, chronic pain and serious physical illness." },
    { answer: "Intent, planning or preparations, recent attempt, hopelessness, command hallucinations, intoxication, recent discharge, refusal of help." },
    { answer: "Make safe now, understand needs, plan for safety together, treat the drivers and follow up promptly." },
    { answer: "Intent and preparation, the person's capacity and willingness to engage, available support, and risk to others such as children." },
  ],
  twist: {
    change: "The man says he sometimes wishes he would not wake up, but has no intent or plans, wants help, and his brother is staying with him.",
    consequence: "Passive suicidal thoughts still need a safety plan and treatment, but care can usually start in primary care with early follow-up, treatment of depression and alcohol use, and clear crisis contacts; reassess if anything changes.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain, using a biopsychosocial approach, how job loss and heavy drinking might lead to suicidal thoughts in a man with depression.",
      prompt: "What psychological states link stress to suicidal thinking?",
      keyPoints: ["Depression brings hopelessness and worthlessness", "Losses create defeat and entrapment", "Alcohol deepens low mood and lowers inhibition", "Isolation removes protective support", "Factors combine; none alone is sufficient"],
      model: "Depression brings hopelessness and a sense of being a burden. Job loss and relationship breakdown create feelings of defeat and entrapment and remove social support. Alcohol deepens low mood, disrupts sleep and lowers inhibition. These factors combine and amplify one another, so thoughts of suicide emerge and may move towards action.",
      rule: "Hopeless, trapped, alone, drinking: ask about suicide.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old widower recently diagnosed with a painful chronic illness has given away belongings, updated his will and says he has made his peace with things. He seems calmer than last week.",
      prompt: "What is the most concerning interpretation?",
      keyPoints: ["Final acts and putting affairs in order", "Sudden calm after distress", "Older man, bereaved, physical illness", "Possible decision to end his life", "Ask directly and arrange urgent assessment"],
      model: "These are possible preparatory acts, and sudden calm can follow a decision to die. Ask directly about suicidal intent and plans, do not leave him alone if concern is confirmed, and arrange same-day specialist assessment.",
      answerLabel: "Suicidal intent with preparatory acts",
      rule: "Affairs in order and sudden calm: ask, do not assume.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 23-year-old woman with recurrent episodes of self-harm, unstable relationships and intense emotional swings describes suicidal thoughts after an argument. They usually ease within a day.",
      lead: "Which condition most likely underlies this pattern?",
      options: [
        { text: "Emotionally unstable personality disorder", why: "Correct. Recurrent crises, self-harm, unstable relationships and rapid shifts of emotion." },
        { text: "Major depressive episode", why: "Mood would be persistently low for at least two weeks, not shifting over hours.", errorType: "discrimination" },
        { text: "Bipolar affective disorder", why: "Episodes last days to weeks, not hours after interpersonal triggers.", errorType: "discrimination" },
        { text: "Schizophrenia", why: "No hallucinations, delusions or thought disorder are described.", errorType: "reading" },
        { text: "Adjustment disorder only", why: "Does not explain the long-standing pervasive pattern.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A long-standing pattern of emotional instability, impulsivity and recurrent crises suggests personality disorder; risk is still assessed at every presentation.",
      rule: "Hours-long swings and recurrent crises: think personality.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old man attends the emergency department saying he has been thinking about ending his life.",
      lead: "What is the most appropriate first step in assessment?",
      options: [
        { text: "Ask directly about his thoughts, intent, plans, preparations and past attempts", why: "Correct. A compassionate, direct conversation is the core of assessment." },
        { text: "Complete a risk scale to decide whether to refer", why: "Scales predict poorly and should not decide who receives care.", errorType: "application" },
        { text: "Avoid mentioning suicide in case it plants the idea", why: "Asking does not increase risk.", errorType: "knowledge" },
        { text: "Urine drug screen before talking to him", why: "May help later; the conversation comes first.", errorType: "sequencing" },
        { text: "Discharge with a leaflet if he denies a plan", why: "A denied plan does not end assessment of needs and safety.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Direct enquiry reveals the nature of the thoughts and the person's needs and leads to a shared safety plan.",
      rule: "Ask directly; scores do not decide care.",
    },
    q5: {
      kind: "management",
      stem: "A 29-year-old man in primary care says he intends to end his life tonight and has made preparations. He wants to go home.",
      lead: "What is the most appropriate immediate action?",
      options: [
        { text: "Keep him safe with someone present and arrange same-day assessment by the crisis team or emergency department", why: "Correct. Clear intent and preparation need urgent specialist assessment and he must not be left alone." },
        { text: "Routine referral to talking therapies", why: "Far too slow for immediate intent.", errorType: "threshold" },
        { text: "Start an antidepressant and review in 2 weeks", why: "Does not address immediate safety.", errorType: "sequencing" },
        { text: "Let him go home with a safety plan alone", why: "A safety plan supports, but does not replace, urgent assessment when intent is current.", errorType: "threshold" },
        { text: "Respect confidentiality and contact no one", why: "Information may be shared without consent to protect life.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Current intent with preparation is an emergency; keep him safe and get same-day specialist help, using mental health legislation if needed.",
      rule: "Intent tonight: not alone, seen today.",
      safetyCritical: true,
    },
  },
  levels: {
    "Distress normally buffered by hope, connection and coping": { beginner: "Hope and people help us cope" },
    "Depression or bipolar disorder brings hopelessness and worthlessness": { beginner: "Low mood brings hopelessness" },
    "Psychosis or personality disorder distorts reality or emotional control": { beginner: "Some illnesses overwhelm the mind" },
    "Losses, crises, pain and isolation create entrapment": { beginner: "Life events leave people feeling trapped" },
    "Alcohol and drugs lower inhibition and deepen low mood": { beginner: "Alcohol and drugs make it worse" },
    "Suicidal thoughts, from passive wishes to intent and planning": { beginner: "Thoughts of ending life" },
    "Assessment finds treatable drivers (mood, psychosis, intoxication, physical illness)": { beginner: "Assessment finds what can be treated" },
    "Self-harm or suicide": { beginner: "Hurting oneself or dying" },
  },
  enquiry: {
    opening: "Clinicians are often asked to say how likely a person is to die by suicide, yet that is the one thing assessment cannot reliably do.",
    questions: [
      {
        question: "Why can't risk scores predict who will die by suicide?",
        status: "established",
        answer: {
          beginner: "Suicide is rare, and many people share the same risk factors, so any score labels many people as high risk who will not die and misses some who will.",
          student: "Low base rates mean even reasonably sensitive tools have very low positive predictive value; risk also changes quickly with events. Categorising people as low risk can falsely reassure and withhold care.",
          advanced: "Systematic reviews of risk scales show poor predictive performance; the field has moved towards needs-based assessment, formulation and safety planning, though how best to evaluate those approaches is still being studied.",
        },
        discriminate: "Does needs-based assessment with safety planning reduce repeat self-harm or suicide compared with risk-stratified care, in prospective trials?",
        limits: "Suicide is rare, so trials powered for suicide as an outcome are difficult; most use self-harm or ideation as proxies.",
        claims: ["PSP-SUI-010"],
      },
    ],
  },
  sources: [S.ng225, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-SUI-010", text: "Biopsychosocial and psychological models of suicidal thinking (hopelessness, defeat, entrapment, motivational and volitional phases); contribution of depression, bipolar disorder, psychosis, personality disorder, substance use, life events, pain and isolation; features of concerning ideation; previous self-harm and post-discharge periods as times of raised risk; low base rate and poor predictive value of risk scores. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-SUI-001", text: "NG225: a mental health professional should do a psychosocial assessment at the earliest opportunity after self-harm, alongside physical treatment and not delayed by it or by breath or blood alcohol levels; assess safety before someone leaves early. Do not use risk assessment tools, scales or low, medium or high stratification to predict suicide or repetition or to decide treatment or discharge; do a risk formulation instead. In the emergency department establish severity of injury, distress and immediate safety, and offer referral to liaison psychiatry (crisis services for under-18s). Consider general hospital admission for safety concerns; 16 and 17 year olds on a ward suited to young people. Initial aftercare within 48 hours if safety concerns persist. Offer a CBT-informed psychological intervention for adults (typically 4 to 10 sessions); consider DBT-A for young people with frequent self-harm and emotional dysregulation. Consider a safety plan held by the person. Do not offer drug treatment specifically to reduce self-harm. In primary care consider referral and give regular GP review and a medicines review.", source: "nice-ng225", locator: "Recommendations 1.5.1 to 1.5.15, 1.6.1 to 1.6.6, 1.7.1 to 1.7.18, 1.9.1 to 1.9.6, 1.10.2, 1.11.3 to 1.11.10", review: "unreviewed" },
    { id: "PSP-SUI-020", text: "Asking directly about suicidal thoughts; assessment of intent, plans, preparations, past attempts, hopelessness, protective factors and risk to others; mental state examination, substance history, collateral history, physical examination and targeted bloods; not using risk scales or risk categories to allocate care; keeping the person safe and same-day specialist assessment when there is intent; reducing access to means in general terms; written safety planning; involving family and sharing information to protect life; treating the underlying condition; prompt follow-up after discharge; crisis team, liaison psychiatry and Mental Health Act routes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
