import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Self-harm (presentation): how a person comes to harm themselves, built on the biopsychosocial model, and how to
 * respond when someone presents after self-harm: medical safety, compassionate psychosocial assessment, intent and
 * needs, safeguarding, safety planning and referral. Written clinically with no method detail. Teaching draft, not
 * clinically reviewed. Assessment and management points come from general UK teaching and have not yet been checked
 * against UK guidance.
 */
export const selfHarmPresentation: TopicPage = {
  slug: "self-harm-presentation",
  vignette: {
    text:
      "A 34-year-old man is brought to the emergency department by ambulance after self-harm at home. He is now medically stable. He tells the nurse it was 'a stupid mistake' and asks to leave. On gentle questioning he says his partner left him a month ago, he lost his job last week and he has been drinking heavily. He had arranged to be alone for the weekend, wrote letters to his children beforehand and says he is disappointed to have been found. He has never seen mental health services.",
    question: "How serious is this presentation, and what should happen before he leaves?",
    reveal:
      "This was self-harm with clear suicidal intent: planning, arranging not to be found, writing final letters and regret at surviving. Together with recent losses, unemployment, heavy alcohol use and male sex, this is a very concerning picture, even though he now minimises it. He should complete medical treatment, be assessed for capacity if he wants to leave before that, and have a full psychosocial assessment by the liaison psychiatry team before discharge. If he tries to leave and there are concerns, senior staff should act to keep him safe within the law. Any plan should include a safety plan, involvement of people who support him with his consent, help with alcohol, and prompt follow-up.",
  },
  summary: {
    beginner:
      "Self-harm means a person hurting themselves on purpose, whatever the reason and whether or not they wanted to die. People usually do it because they are in overwhelming emotional pain and see no other way to cope at that moment. Everyone who self-harms deserves to be treated with respect and kindness. Doctors first make sure the person is physically safe, then talk with them about what led to it, what they need and how to keep them safe, and arrange the right support.",
    student:
      "Self-harm is intentional self-poisoning or self-injury, irrespective of motive or suicidal intent. It is common, especially in adolescents and young adults, and is the strongest single predictor of later suicide. Motives include relief from unbearable emotions, self-punishment, communicating distress and wanting to die, and often several coexist. Assessment after self-harm has two parts: medical (ABCDE, treating injury or poisoning, capacity if treatment is refused) and psychosocial (what happened, intent, current suicidal thoughts and plans, mental illness, substance use, social stressors, protective factors, safeguarding of the person and any dependants, and the person's own needs). Standard UK teaching now advises against using risk scales or classifying people as low, medium or high risk to predict suicide or decide who receives care; instead, formulate needs and risks individually and agree a safety plan. Children and young people need specialist child and adolescent mental health input and safeguarding consideration.",
    advanced:
      "The integrated motivational-volitional model separates the factors that lead to suicidal thoughts (defeat, entrapment) from those that turn thoughts into acts (access to means, impulsivity, past self-harm, exposure to suicide). Prediction of suicide in individuals remains poor because base rates are low and risk fluctuates over hours, which is why needs-based assessment, continuity and means restriction at a population level matter more than scoring. The period shortly after discharge from hospital is a time of raised risk.",
  },
  normal: {
    beginner: "When people are upset, they usually cope by talking to someone, distracting themselves or solving the problem, and the feeling passes.",
    student:
      "Emotional regulation relies on prefrontal control of limbic responses, learned coping strategies and social support. Under acute stress, especially with sleep loss, alcohol or long-standing adversity, these resources can be overwhelmed.",
    advanced: "Stress-response systems (hypothalamic-pituitary-adrenal axis, endogenous opioids) and problem-solving capacity vary between people and are shaped by early experience, which partly explains why the same event overwhelms one person and not another.",
  },
  keyPoints: [
    "Self-harm is intentional self-poisoning or self-injury, whatever the motive; treat every person with compassion.",
    "Treat the physical harm first; assess capacity if the person declines treatment.",
    "Everyone presenting after self-harm should have a psychosocial assessment.",
    "Ask directly about suicidal intent and current plans; asking does not increase risk.",
    "Do not rely on risk scales; formulate needs and risks, agree a safety plan and arrange follow-up.",
  ],
  mechanism: [
    {
      id: "distress",
      kind: "trigger",
      label: "Overwhelming distress exceeds a person's ability to cope",
      why: {
        beginner: "Emotional pain builds up until it feels unbearable and the person's usual ways of coping stop working.",
        student: "Acute stressors act on long-standing vulnerability; when distress outstrips coping and support, self-harm may follow. The causes are biological, psychological and social, interacting.",
      },
      claims: ["PSP-SHP-010"],
    },
    {
      id: "regulate",
      kind: "process",
      label: "Self-harm used to relieve or control unbearable emotions",
      from: [{ id: "distress", verb: "can lead to", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "For some people hurting themselves briefly eases emotional pain or makes them feel in control, which can make it hard to stop.",
        student: "Short-term relief from tension, numbness or anger negatively reinforces the behaviour, so it can become repetitive. Common in adolescence and with emotional dysregulation; intent to die may be absent but suicide risk is still raised.",
      },
      claims: ["PSP-SHP-010"],
    },
    {
      id: "illness",
      kind: "process",
      label: "Mental illness or substance use drives hopelessness and impulsivity",
      from: [{ id: "distress", verb: "is worsened by", type: "worsens" }],
      uncertain: true,
      why: {
        beginner: "Depression, other mental illnesses, alcohol and drugs can make life feel hopeless and make acting on impulses more likely.",
        student: "Depression, bipolar disorder, psychosis (including command hallucinations), eating disorders, personality disorder, autism and alcohol or drug misuse raise risk. Alcohol disinhibits and is often involved at the time of the act.",
      },
      claims: ["PSP-SHP-010"],
    },
    {
      id: "social",
      kind: "process",
      label: "Adversity, loss and entrapment",
      from: [{ id: "distress", verb: "is fuelled by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Hard events such as abuse, bullying, a break-up, losing a job, debt or loneliness can make someone feel trapped.",
        student: "Childhood adversity, abuse and domestic violence, bullying, relationship breakdown, bereavement, unemployment, debt, legal problems, isolation, chronic pain or illness, and discrimination. Feelings of defeat and entrapment are thought to link stressors to suicidal thinking.",
      },
      claims: ["PSP-SHP-010"],
    },
    {
      id: "intent",
      kind: "process",
      label: "Suicidal intent: the wish to die",
      from: [{ id: "distress", verb: "can become", type: "causes" }],
      predict: "Which features of the act and the person's account suggest that they intended to die?",
      why: {
        beginner: "Sometimes the person wanted to end their life. This is the most serious situation and needs urgent help.",
        student: "Intent is judged from the person's account and from the circumstances: planning, precautions against discovery, final acts (letters, arrangements), belief that the act would be lethal, and regret at survival. Intent and lethality do not always match, so ask directly.",
      },
      claims: ["PSP-SHP-010"],
    },
    {
      id: "hopeless",
      kind: "symptom",
      label: "Hopelessness, ongoing suicidal thoughts, or relief-seeking distress",
      from: [
        { id: "illness", verb: "presents as", type: "causes" },
        { id: "regulate", verb: "presents as", type: "causes" },
      ],
      why: {
        beginner: "The person may feel there is no way out and still think about dying, or describe hurting themselves to cope with feelings.",
        student: "Assess current suicidal thoughts, plans, access to means, hopelessness, low mood, psychotic symptoms and the function of self-harm for the person. Protective factors include reasons for living, dependants, support and engagement with help.",
      },
      claims: ["PSP-SHP-010", "PSP-SHP-020"],
    },
    {
      id: "physical",
      kind: "sign",
      label: "Physical injury or poisoning, and signs of earlier self-harm",
      from: [{ id: "distress", verb: "results in", type: "causes" }],
      why: {
        beginner: "The body may need treatment, and there may be signs of past self-harm that tell part of the story.",
        student: "Assess and treat wounds or toxicity promptly and with the same care as any other patient. Old scars or repeated attendances suggest a pattern; examine sensitively and with consent.",
      },
      claims: ["PSP-SHP-020"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Bloods and toxicology guided by the clinical picture",
      from: [{ id: "physical", verb: "is assessed with", type: "reveals" }],
      why: {
        beginner: "Blood tests check for harm to the body, especially after taking tablets or other substances.",
        student: "After self-poisoning, follow toxicology guidance (for example timed drug levels, liver and renal function, blood gases, ECG). Blood alcohol and a breath test may inform timing of the psychosocial assessment. Never assume the person has disclosed everything taken.",
      },
      claims: ["PSP-SHP-020"],
    },
    {
      id: "suicide",
      kind: "complication",
      label: "Repetition and suicide",
      from: [
        { id: "intent", verb: "can lead to", type: "risk" },
        { id: "regulate", verb: "can escalate to", type: "risk" },
      ],
      why: {
        beginner: "Self-harm often happens again, and people who self-harm are much more likely to die by suicide later, so follow-up matters.",
        student: "Repetition is common and suicide risk is greatly raised in the following year, especially soon after discharge, in older people, men, those with high intent, mental illness, alcohol misuse or social isolation. Poor experiences of care reduce future help-seeking.",
      },
      claims: ["PSP-SHP-010"],
    },
  ],
  mindMap: [
    { label: "Psychological and psychiatric", items: ["Depression", "Bipolar disorder", "Psychosis", "Personality disorder", "Eating disorder", "Post-traumatic stress disorder", "Autism"] },
    { label: "Substances", items: ["Alcohol misuse", "Drug misuse", "Intoxication at the time"] },
    { label: "Social", items: ["Relationship breakdown", "Bereavement", "Unemployment or debt", "Abuse and domestic violence", "Bullying", "Isolation", "Chronic illness or pain"] },
    { label: "Features of high concern", items: ["Planning and precautions against discovery", "Final acts", "Regret at survival", "Ongoing suicidal plans", "Hopelessness", "Psychotic symptoms", "Older age, male sex"] },
    { label: "Safeguarding", items: ["Under 18", "Dependants at home", "Domestic abuse", "Exploitation"] },
    { label: "Key steps", items: ["Medical treatment", "Capacity if refusing", "Psychosocial assessment", "Safety plan", "Follow-up"] },
  ],
  presentation: {
    symptoms: [
      { text: "Ask about what happened, what led up to it and what the person hoped would happen", node: "intent", claims: ["PSP-SHP-020"] },
      { text: "Planning, precautions against being found, final letters, regret at surviving", node: "intent", presents: ["suicidal-thoughts"] },
      { text: "Low mood, hopelessness, voices, or heavy alcohol or drug use", node: "illness", presents: ["altered-mood", "hallucinations", "substance-misuse"] },
      { text: "Recent losses, debt, abuse, bullying or isolation", node: "social", presents: ["domestic-abuse"] },
      { text: "Self-harm to relieve tension or numbness, often repeated", node: "regulate" },
      { text: "Thoughts of harming others, or children or dependants at home", node: "suicide", presents: ["thoughts-or-threats-to-harm-others"] },
    ],
    signs: [
      { text: "Physical injury or toxicity needing treatment", node: "physical", presents: ["skin-laceration-injury", "overdose", "poisoning"] },
      { text: "Older scars or signs of repeated self-harm", node: "physical" },
      { text: "Flat affect, agitation, distress, or minimising the event", node: "hopeless", presents: ["agitation"] },
      { text: "Intoxication affecting assessment", node: "tests" },
    ],
    labs: [
      { text: "Toxicology and organ function tests after self-poisoning", node: "tests", claims: ["PSP-SHP-020"] },
      { text: "Blood or breath alcohol", node: "tests", claims: ["PSP-SHP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment and treatment of injury or poisoning, following toxicology advice",
        shows: {
          beginner: "Makes sure the body is safe first.",
          student: "Physical treatment takes priority and should be given with the same respect as for any patient. Assess capacity if the person refuses treatment.",
        },
        node: "physical",
        claims: ["PSP-SHP-020"],
      },
      { test: "Initial assessment in the emergency department of mental state, intent, current suicidal thoughts and immediate safety, including whether the person may leave", shows: "Who needs close observation or a safe environment while waiting.", node: "intent", claims: ["PSP-SHP-020"] },
      { test: "Bloods and toxicology as indicated", shows: "Medical harm and the need for antidotes or admission.", node: "tests", claims: ["PSP-SHP-020"] },
    ],
    confirmatory: [
      { test: "Comprehensive psychosocial assessment by liaison psychiatry (or child and adolescent services for under-18s)", shows: "The person's needs, the function and intent of the self-harm, mental illness, social circumstances, risks, protective factors and safeguarding.", node: "hopeless", claims: ["PSP-SHP-001"] },
      { test: "Collateral history from family, carers, GP or existing services, with consent where possible", shows: "Context, past episodes and support available.", node: "social", claims: ["PSP-SHP-020"] },
    ],
    definitive: [
      { test: "Shared formulation of needs and risks (not a risk score)", shows: "A plan tailored to the person; risk scales are not used to predict suicide or decide care.", node: "suicide", claims: ["PSP-SHP-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat physical harm; be respectful and non-judgemental; provide a safe place to wait with appropriate observation; assess capacity if treatment is declined", claims: ["PSP-SHP-020"] },
      { action: "If the person wants to leave before assessment and there is concern for their safety: senior review and act within the law (mental capacity or mental health legislation as appropriate)", claims: ["PSP-SHP-020"] },
    ],
    firstLine: [
      { action: "Psychosocial assessment for everyone presenting after self-harm, with a collaboratively written safety plan (warning signs, coping strategies, people and services to contact, reducing access to means in general terms)", claims: ["PSP-SHP-001"] },
      { action: "Under-18s: involve child and adolescent mental health services, consider safeguarding, involve parents or carers as appropriate", claims: ["PSP-SHP-020"] },
    ],
    definitive: [
      { action: "Psychological intervention specific to self-harm (CBT-informed, typically 4 to 10 sessions; no medicines specifically to reduce self-harm), treatment of underlying mental illness and substance misuse, and help with social problems", claims: ["PSP-SHP-001","PSP-SHP-020"] },
      { action: "Initial aftercare within 48 hours if safety concerns continue, with communication to the GP; for people at risk of overdose, review the quantity of medicines prescribed", claims: ["PSP-SHP-001"] },
    ],
    escalation: [
      { action: "High intent or ongoing suicidal plans, psychosis or inability to keep safe: crisis team or admission, Mental Health Act assessment if needed; safeguarding referral for children, dependants or adults at risk", claims: ["PSP-SHP-020"] },
    ],
  },
  reasoning: [
    { answer: "People normally manage distress through coping strategies, problem solving and support from others." },
    { answer: "When distress overwhelms coping, through mental illness, substance use, adversity and entrapment, self-harm may be used to relieve emotions or to end life." },
    { answer: "Physical harm, repetition, and a greatly increased risk of suicide; poor care discourages future help-seeking." },
    { answer: "Presentation after self-poisoning or self-injury, sometimes minimised; ask about intent, current thoughts, plans, mental state and circumstances." },
    { answer: "Underlying contexts in rough order of frequency: emotional dysregulation and acute distress, depression, alcohol and substance misuse, personality disorder, social crises; most dangerous: high suicidal intent, psychosis with command hallucinations, severe depression, and unrecognised medical harm from the act." },
    { answer: "Planning and precautions against discovery, final acts, regret at survival, ongoing plans, hopelessness, psychosis, older age, male sex, isolation, and wanting to leave before assessment." },
    { answer: "Medical safety first, then compassionate psychosocial assessment, a shared safety plan, treatment of underlying problems and timely follow-up." },
    { answer: "Lack of capacity, high intent, psychosis or inability to stay safe escalate care; age under 18 or dependants add safeguarding; intoxication delays psychosocial assessment." },
  ],
  twist: {
    change: "The same man has now been medically treated and, before the liaison team arrives, pulls out his cannula and walks towards the exit, saying he will 'finish it properly'.",
    consequence: "He has stated an ongoing intention to end his life. Staff should try to persuade him to stay, call senior and security support, and act to keep him safe within the law, using mental capacity or mental health legislation as appropriate, with urgent psychiatric assessment. If he leaves, inform the police.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why some people repeat self-harm even when they do not want to die.",
      prompt: "What does self-harm do to emotional distress in the short term?",
      keyPoints: ["Overwhelming emotion exceeds coping", "Self-harm gives brief relief or control", "Relief reinforces the behaviour", "Underlying problems remain", "Pattern repeats and suicide risk still rises"],
      model: "When emotions become overwhelming and other ways of coping fail, self-harm can bring brief relief from tension or numbness. That relief reinforces the behaviour, while the underlying problems remain, so it tends to recur. Even without suicidal intent, repeated self-harm is linked to a higher later risk of suicide. These links are drawn from psychological models and observational studies.",
      rule: "Relief now, risk later.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old widower is treated after self-poisoning. He lives alone, has chronic pain and recently stopped seeing friends. He tells you he chose a time when no one would call, and he is sorry it did not work.",
      prompt: "What features make this presentation especially concerning?",
      keyPoints: ["Older man", "Bereavement and living alone", "Chronic pain and withdrawal", "Precautions against discovery", "Regret at survival indicating high intent"],
      model: "Older age, male sex, bereavement, isolation and chronic illness, plus clear suicidal intent (precautions against discovery and regret at survival). He needs a full psychosocial assessment before discharge, consideration of depression, a safety plan, and probably crisis team involvement or admission.",
      answerLabel: "High suicidal intent in an older isolated man",
      rule: "Older, alone, sorry it failed: high concern.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 16-year-old girl describes hurting herself several times a month to 'get rid of the pressure in my head' during arguments at home. She says she does not want to die and has no plans to end her life.",
      lead: "Which statement is most accurate?",
      options: [
        { text: "Her self-harm serves to regulate emotion, but she still needs assessment, safeguarding consideration and support", why: "Correct. Lack of suicidal intent does not mean lack of risk; her age and home situation need attention." },
        { text: "She does not need referral because she has no suicidal intent", why: "Self-harm of any kind raises later suicide risk; under-18s need specialist input.", errorType: "threshold" },
        { text: "This is attention-seeking behaviour", why: "Pejorative and inaccurate; it reflects distress.", errorType: "knowledge" },
        { text: "A risk score should decide whether she is referred", why: "Risk scales should not be used to decide who receives care.", errorType: "application" },
        { text: "Her parents must not be informed under any circumstances", why: "Confidentiality is respected where possible, but safeguarding and involvement of carers are considered for under-18s.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Self-harm used to manage emotions still warrants compassionate assessment, consideration of safeguarding and specialist support.",
      rule: "No intent is not no risk.",
    },
    q4: {
      kind: "investigation",
      stem: "A 25-year-old woman attends after self-harm. She is medically stable but intoxicated with alcohol and drowsy.",
      lead: "What is the most appropriate approach to her psychosocial assessment?",
      options: [
        { text: "Keep her safe and reassess when sober enough to engage, then complete a full psychosocial assessment", why: "Correct. Intoxication limits a meaningful assessment, but she must be kept safe meanwhile." },
        { text: "Discharge once medically fit, as she cannot be assessed", why: "Everyone should have a psychosocial assessment; leaving unassessed is unsafe.", errorType: "application" },
        { text: "Complete the full assessment immediately while intoxicated", why: "Her answers may not be reliable and she may not engage.", errorType: "sequencing" },
        { text: "Use a risk scale to decide if assessment is needed", why: "Risk scales should not decide care.", errorType: "application" },
        { text: "Arrange an outpatient appointment instead", why: "Assessment is needed before discharge.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Timing matters: assess when the person can engage, keeping them safe until then.",
      rule: "Sober first, then assess, safe throughout.",
    },
    q5: {
      kind: "management",
      stem: "A 40-year-old man is medically fit after self-harm. On assessment he has no ongoing suicidal plans, has a supportive partner and wants help with his drinking and low mood.",
      lead: "What is the most appropriate plan?",
      options: [
        { text: "Agree a safety plan with him, arrange follow-up and referrals for low mood and alcohol, and inform his GP", why: "Correct. A collaborative, needs-based plan with prompt follow-up." },
        { text: "Discharge with no follow-up because he is low risk", why: "Classifying risk to withhold care is not appropriate; follow-up reduces harm.", errorType: "threshold" },
        { text: "Admit him under the Mental Health Act", why: "No grounds; he is engaging and has no ongoing plans.", errorType: "threshold" },
        { text: "Give a large supply of antidepressants for convenience", why: "Prescribing for someone after self-harm should limit quantities and be reviewed.", errorType: "application" },
        { text: "Tell him to see his GP if he feels worse", why: "Too passive; a safety plan and arranged follow-up are needed.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Collaborative safety planning, treatment of underlying problems and arranged follow-up are central after self-harm.",
      rule: "Plan together, follow up soon.",
      safetyCritical: true,
    },
  },
  levels: {
    "Overwhelming distress exceeds a person's ability to cope": { beginner: "Pain becomes too much to cope with" },
    "Self-harm used to relieve or control unbearable emotions": { beginner: "Hurting to ease feelings" },
    "Mental illness or substance use drives hopelessness and impulsivity": { beginner: "Illness or alcohol make it worse" },
    "Adversity, loss and entrapment": { beginner: "Hard events and feeling trapped" },
    "Suicidal intent: the wish to die": { beginner: "Wanting to die" },
    "Hopelessness, ongoing suicidal thoughts, or relief-seeking distress": { beginner: "Feeling there is no way out" },
    "Physical injury or poisoning, and signs of earlier self-harm": { beginner: "The body needs care" },
    "Bloods and toxicology guided by the clinical picture": { beginner: "Blood tests for body harm" },
    "Repetition and suicide": { beginner: "It may happen again or be fatal" },
  },
  enquiry: {
    opening: "Clinicians once sorted people into low, medium and high risk after self-harm; many of those who later died by suicide had been classed as low risk.",
    questions: [
      {
        question: "Why do risk scales perform poorly at predicting suicide after self-harm?",
        status: "established",
        answer: {
          beginner: "Suicide is, fortunately, rare even in this group, and a person's risk can change quickly, so no checklist can say who will die.",
          student: "Because the outcome is rare, even scales with reasonable sensitivity produce many false positives, and many people who die are classed as low risk. Risk also fluctuates with events, alcohol and mood. This is why current teaching focuses on needs-based assessment and safety planning for everyone.",
          advanced: "Systematic reviews find low positive predictive values for both scales and clinician global judgements. Open questions remain about how best to identify short-term risk and which aspects of aftercare reduce suicide.",
        },
        discriminate: "Do structured needs-based assessments with safety planning reduce repetition or suicide compared with usual care in trials?",
        limits: "Suicide is rare, so trials are usually powered for repetition rather than death.",
        claims: ["PSP-SHP-010"],
      },
    ],
  },
  sources: [S.ng225, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-SHP-010", text: "Biopsychosocial model of self-harm; emotional regulation and reinforcement; mental illness, alcohol and substance use; adversity, defeat and entrapment; suicidal intent and its indicators; repetition and raised suicide risk, especially soon after discharge and in older men; the motivational-volitional model; poor predictive value of risk scales. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-SHP-001", text: "NG225: a mental health professional should do a psychosocial assessment at the earliest opportunity after self-harm, alongside physical treatment and not delayed by it or by breath or blood alcohol levels; assess safety before someone leaves early. Do not use risk assessment tools, scales or low, medium or high stratification to predict suicide or repetition or to decide treatment or discharge; do a risk formulation instead. In the emergency department establish severity of injury, distress and immediate safety, and offer referral to liaison psychiatry (crisis services for under-18s). Consider general hospital admission for safety concerns; 16 and 17 year olds on a ward suited to young people. Initial aftercare within 48 hours if safety concerns persist. Offer a CBT-informed psychological intervention for adults (typically 4 to 10 sessions); consider DBT-A for young people with frequent self-harm and emotional dysregulation. Consider a safety plan held by the person. Do not offer drug treatment specifically to reduce self-harm. In primary care consider referral and give regular GP review and a medicines review.", source: "nice-ng225", locator: "Recommendations 1.5.1 to 1.5.15, 1.6.1 to 1.6.6, 1.7.1 to 1.7.18, 1.9.1 to 1.9.6, 1.10.2, 1.11.3 to 1.11.10", review: "unreviewed" },
    { id: "PSP-SHP-020", text: "ABCDE and toxicology advice; capacity assessment; leaving before assessment and the law; collateral history. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
