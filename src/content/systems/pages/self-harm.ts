import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Self-harm: assessment and care. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; management has not yet been checked against NICE or other UK guidance.
 * Deliberately contains no detail of methods. Poisoning and overdose are covered on their own pages.
 */
export const selfHarm: TopicPage = {
  slug: "self-harm",
  vignette: {
    text:
      "A 17-year-old is brought to the emergency department by a friend after harming herself on the evening her relationship ended. Her physical injuries have been treated and she is medically fit. She is tearful, apologises repeatedly for wasting everyone's time and says this is not the first time. She has felt low for some months and has been bullied at college. A nurse asks whether she can go home now.",
    question: "What does she need before she leaves, and how should staff respond to her apology?",
    reveal:
      "She needs a psychosocial assessment by a mental health professional before discharge: her needs, the circumstances and meaning of the act, mental state, safeguarding, strengths and immediate risk, leading to a safety plan made with her and prompt follow-up. Staff should respond with the same respect and compassion as for any other patient: self-harm is a sign of distress, and the way she is treated now affects whether she seeks help again.",
  },
  summary: {
    beginner:
      "Self-harm is when someone hurts or poisons themselves on purpose, whatever the reason. It is usually a way of coping with overwhelming feelings and not always an attempt to die, but it must always be taken seriously. Good care means treating any physical harm, listening without judgement, understanding what led to it, and agreeing a plan to stay safe and get support.",
    student:
      "Self-harm is intentional self-poisoning or self-injury irrespective of the apparent purpose. It is most common in adolescents and young adults and is the strongest known risk factor for later suicide, although most people who self-harm do not die by suicide. Care: treat physical harm first and to the usual standard; offer every person a psychosocial assessment by a mental health professional (needs, context, mental disorder, safeguarding, strengths, risk); do not use risk scales or tools to predict suicide or to decide who is offered care; agree a written safety plan; arrange prompt follow-up and tell the GP. Assess mental capacity if treatment is refused. Longer-term treatment is a psychological intervention structured for self-harm (cognitive behavioural therapy based, or dialectical behaviour therapy for adolescents with marked emotional dysregulation) and treatment of any underlying disorder. Medicines are not a specific treatment for self-harm.",
    advanced:
      "The intention behind an act is often mixed and changes with time, so dividing presentations into suicidal and non-suicidal is unreliable and the physical severity of an act is a poor guide to intent. Prediction of suicide in individuals is not possible with useful accuracy because the outcome is rare; this is why assessment aims to understand and meet needs instead of sorting people into risk categories.",
  },
  normal: {
    beginner: "Everyone has strong feelings at times. Most people get through them by talking to someone, distracting themselves or waiting for the feeling to pass.",
    student: "Emotion regulation relies on prefrontal control of limbic responses and on learned coping strategies, supported by secure relationships. Distress normally rises and falls without the need to act on it.",
    advanced: "Adolescence combines heightened emotional reactivity with still-maturing prefrontal control, which may partly explain the peak age of onset.",
  },
  keyPoints: [
    "Take every episode seriously and respond with compassion and respect.",
    "Treat physical harm first, to the same standard as for any patient.",
    "Offer a psychosocial assessment after every episode; do not rely on risk scales.",
    "Ask directly about suicidal thoughts: asking does not increase risk.",
    "Agree a safety plan and prompt follow-up before discharge.",
    "Consider safeguarding, especially in children, young people and adults at risk.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: adversity, abuse, mental disorder, isolation",
      why: { beginner: "Self-harm is more likely in people who have been through abuse, neglect, bullying or loss, or who live with depression or another mental health problem.", student: "Childhood adversity and abuse, depression, anxiety, personality disorder, substance misuse, neurodevelopmental conditions, minority stress, socioeconomic deprivation and exposure to self-harm or suicide in others." },
      claims: ["PSY-SH-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: relationship breakdown, loss, bullying, alcohol",
      why: { beginner: "An episode often follows an argument, a break-up, bullying, money or exam pressure, or drinking.", student: "Interpersonal conflict is the commonest precipitant; others are bereavement, legal, financial and academic stress, and intoxication, which lowers inhibition." },
      claims: ["PSY-SH-010"],
    },
    {
      id: "distress",
      kind: "process",
      label: "Overwhelming distress that feels impossible to regulate",
      from: [{ id: "predisposing", verb: "reduces the capacity to manage", type: "risk" }, { id: "precipitating", verb: "provokes", type: "causes" }],
      why: { beginner: "Feelings such as anger, shame, emptiness or despair build up until they seem unbearable and there seems to be no other way out.", student: "Intense negative affect with limited access to other coping strategies; a sense of entrapment and of being a burden are recognised steps towards suicidal thinking." },
      claims: ["PSY-SH-010"],
    },
    {
      id: "act",
      kind: "process",
      label: "Self-harm brings short-lived relief or expresses distress",
      from: [{ id: "distress", verb: "leads to", type: "causes" }],
      uncertain: true,
      predict: "If an act is followed by relief, what is likely to happen the next time distress builds?",
      why: { beginner: "For many people the act briefly eases the feeling, punishes the self, or shows a distress they cannot put into words. For some it is an attempt to die. Motives are often mixed.", student: "Commonly reported functions are relief from unbearable affect, self-punishment, ending numbness and communicating distress, alongside suicidal intent in some. Biological explanations for the relief have been proposed but are not established." },
      claims: ["PSY-SH-010"],
    },
    {
      id: "perpetuating",
      kind: "process",
      label: "Perpetuating: relief reinforces, shame and secrecy isolate",
      from: [{ id: "act", verb: "is reinforced, and followed by", type: "worsens" }],
      why: { beginner: "Because it works for a short time it tends to be repeated, and the shame afterwards makes it harder to ask for help.", student: "Negative reinforcement maintains the behaviour; shame, stigma, unresolved problems and dismissive responses from others, including health staff, reduce help-seeking and increase repetition." },
      claims: ["PSY-SH-010"],
    },
    {
      id: "thoughts",
      kind: "symptom",
      label: "Low mood, hopelessness and, in some, suicidal thoughts",
      from: [{ id: "distress", verb: "is experienced as", type: "causes" }],
      why: { beginner: "The person may feel hopeless about the future. Some have thoughts of ending their life, which is why this is always asked about directly and kindly.", student: "Hopelessness, continuing wish to die and an underlying mental disorder are the findings that most shape the immediate plan. Mental state can change quickly, so assessment is repeated." },
      claims: ["PSY-SH-010"],
    },
    {
      id: "physical",
      kind: "lab",
      label: "Observations and tests guided by the type of harm",
      from: [{ id: "act", verb: "requires assessment with", type: "reveals" }],
      why: { beginner: "Checks and tests depend on what has happened and are done first, so that any physical harm is treated.", student: "Physical assessment follows usual emergency practice; for self-poisoning, investigation and treatment are guided by the national poisons information service. Normal early results do not always exclude later harm." },
      claims: ["PSY-SH-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Physical complications and repetition",
      from: [{ id: "act", verb: "can cause", type: "risk" }, { id: "perpetuating", verb: "drives", type: "risk" }],
      why: { beginner: "Self-harm can cause lasting physical damage, sometimes more than the person intended, and it often happens again.", student: "Outcomes range from minor to life-threatening and do not reliably reflect intent. Repetition is common, particularly in the months after an episode." },
      claims: ["PSY-SH-010"],
    },
    {
      id: "suicide",
      kind: "complication",
      label: "Raised long-term risk of suicide",
      from: [{ id: "thoughts", verb: "when persistent carry", type: "risk" }, { id: "perpetuating", verb: "adds to", type: "risk" }],
      why: { beginner: "Most people who self-harm do not go on to die by suicide, but the risk is much higher than in other people, so each episode is a chance to help.", student: "Previous self-harm is the strongest known risk factor for suicide, with the highest risk in the period soon after an episode; risk is greater in men, older adults and with repetition." },
      claims: ["PSY-SH-010"],
    },
  ],
  mindMap: [
    { label: "Predisposing", items: ["Childhood adversity", "Depression and anxiety", "Personality disorder", "Substance misuse", "Social isolation"] },
    { label: "Precipitating", items: ["Relationship breakdown", "Bullying", "Bereavement", "Financial or legal stress", "Alcohol"] },
    { label: "Assessment", items: ["Events and meaning", "Mental state", "Suicidal thoughts", "Safeguarding", "Strengths and supports", "Mental capacity"] },
    { label: "Safety plan", items: ["Warning signs", "Coping strategies", "People to contact", "Crisis services", "Making the home safer"] },
    { label: "Treatment", items: ["CBT-based therapy for self-harm", "Dialectical behaviour therapy", "Treat underlying disorder", "Follow-up after discharge"] },
  ],
  presentation: {
    symptoms: [
      { text: "Presentation after an act of self-harm", node: "act", presents: ["self-harm-presentation"] },
      { text: "Thoughts of ending life, hopelessness", node: "thoughts", presents: ["suicidal-thoughts"] },
      { text: "Low mood, anxiety, shame", node: "thoughts", presents: ["altered-mood", "feeling-anxious"] },
      { text: "Recent conflict, loss or abuse", node: "precipitating", presents: ["domestic-abuse"] },
    ],
    signs: [
      { text: "Injuries, old or new, or physical effects of self-poisoning", node: "harm", presents: ["skin-laceration-injury", "overdose"] },
      { text: "Mental state: distress, depressive features, intoxication, sometimes psychosis", node: "thoughts" },
      { text: "Reluctance to accept treatment", node: "perpetuating", presents: ["mental-capacity-concerns"] },
    ],
    labs: [
      { text: "Observations and tests according to the type of harm", node: "physical" },
      { text: "Rating scales do not predict who will die by suicide", node: "suicide" },
    ],
  },
  investigations: {
    initial: [
      { test: "Triage and physical assessment, with a brief early check of distress, willingness to stay and immediate safety", shows: { beginner: "Finds any physical harm that needs treatment and whether the person is safe to wait.", student: "Physical risk, level of distress, mental capacity and whether the person is likely to leave before assessment; offer a quiet, safe place to wait." }, node: "physical", claims: ["PSY-SH-020"] },
      { test: "Tests guided by the type of harm and, for self-poisoning, by the national poisons information service (TOXBASE)", shows: "Detects physical effects that need specific treatment or observation.", node: "physical", claims: ["PSY-SH-020"] },
    ],
    confirmatory: [
      { test: "Psychosocial assessment by a mental health professional after every episode", shows: "The person's needs, the events and meaning of the act, mental disorder, alcohol and drug use, social circumstances, safeguarding, strengths and current thoughts of suicide. It is itself a therapeutic contact.", node: "thoughts", claims: ["PSY-SH-001"] },
    ],
    definitive: [
      { test: "Assessment of mental capacity when treatment is refused, and of safeguarding concerns", shows: "Whether the person can make this decision now, and whether a child or adult at risk needs protection.", node: "perpetuating", claims: ["PSY-SH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat physical harm to the usual standard, with adequate pain relief, and follow poisons information advice after self-poisoning", claims: ["PSY-SH-020"] },
      { action: "Respond with compassion and without judgement; ask directly about suicidal thoughts; keep the person safe while they wait", claims: ["PSY-SH-020"] },
    ],
    firstLine: [
      { action: "Psychosocial assessment at the earliest opportunity, alongside physical treatment and not delayed by alcohol levels, with family or carers involved if the person agrees", claims: ["PSY-SH-001"] },
      { action: "Consider a safety plan, held by the person: warning signs, coping strategies, people and services to contact, and making the home safer", claims: ["PSY-SH-001"] },
      { action: "Initial aftercare within 48 hours if safety concerns continue and share the plan with the GP", claims: ["PSY-SH-001"] },
    ],
    definitive: [
      { action: "Offer a structured psychological intervention designed for self-harm (CBT-informed, typically 4 to 10 sessions; dialectical behaviour therapy for adolescents with marked emotional dysregulation) and treat any underlying mental disorder or substance misuse", detail: "Medicines are not offered as a specific treatment to reduce self-harm; prescribe with safety in mind.", claims: ["PSY-SH-001"] },
    ],
    escalation: [
      { action: "High immediate risk or severe mental disorder: crisis team or admission; if the person refuses and lacks capacity, act in their best interests under the Mental Capacity Act; consider a Mental Health Act assessment where a mental disorder and serious risk are present", claims: ["PSY-SH-020"] },
      { action: "Children and young people: assessment by child and adolescent mental health services, with admission considered when there are safety concerns (16 and 17 year olds on a ward suited to young people), and follow safeguarding procedures", claims: ["PSY-SH-001","PSY-SH-020"] },
    ],
  },
  reasoning: [
    { answer: "Distress normally rises and falls and is managed through coping strategies and support from others." },
    { answer: "In a vulnerable person a precipitant produces distress that feels unbearable, and self-harm becomes a way to cope with or escape it." },
    { answer: "Short-term relief reinforces the act, shame isolates, physical harm can result and the long-term risk of suicide rises." },
    { answer: "A person attends after self-injury or self-poisoning, often distressed and ashamed, sometimes minimising what has happened." },
    { answer: "The act is a behaviour, not a diagnosis: look for depression, psychosis, substance misuse, personality disorder, abuse or an acute crisis without mental disorder." },
    { answer: "Continuing wish to die, hopelessness, psychosis, wanting to leave before assessment, and safeguarding concerns need urgent senior and mental health input." },
    { answer: "Treat the body, understand the person, plan for safety, follow up promptly and offer therapy for the underlying difficulties." },
    { answer: "Refusal of care, lack of capacity, age under 18 or a severe mental disorder each change the legal framework and the setting of care." },
  ],
  twist: {
    change: "Before anyone from the mental health team has seen her, she says she feels fine and gets up to leave.",
    consequence: "Staff should try to engage her and understand why she wants to go, and assess her mental capacity and immediate risk. If she has capacity and leaves, she still needs a safety plan, information on how to get help, and her GP and the mental health team informed so that follow-up is offered. If she lacks capacity or the risk is serious, senior staff act within the legal frameworks to keep her safe.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why self-harm tends to be repeated, using predisposing, precipitating and perpetuating factors.",
      prompt: "What maintains the behaviour after the first episode?",
      keyPoints: ["Predisposing vulnerability such as adversity or depression", "Precipitant, often interpersonal", "Act gives short-lived relief (negative reinforcement)", "Shame, secrecy and unresolved problems maintain it"],
      model: "A person made vulnerable by adversity or mental disorder meets a precipitant such as a relationship ending and experiences distress that feels unmanageable. Self-harm briefly relieves that state, which reinforces it as a coping strategy. Afterwards shame and secrecy reduce help-seeking and the underlying problems remain, so the next crisis is met in the same way.",
      rule: "Relief reinforces; shame isolates.",
    },
    q2: {
      kind: "recognition",
      stem: "A colleague says that a patient who has attended several times after self-harm is 'low risk' because the physical harm was minor each time, and can go without being seen by the mental health team.",
      prompt: "What is wrong with this reasoning?",
      keyPoints: ["Physical severity does not reliably reflect intent", "Repetition raises long-term risk", "Every episode warrants a psychosocial assessment", "Risk categories do not predict suicide"],
      model: "Physical severity is a poor guide to intent or to future risk, and repetition is itself associated with higher risk. Every episode should lead to an offer of psychosocial assessment, which is about meeting needs and planning safety, not assigning a risk label.",
      answerLabel: "Offer assessment every time",
      rule: "Minor harm does not mean minor risk.",
    },
    q3: {
      kind: "management",
      stem: "A 26-year-old man has been treated in the emergency department after self-harm and is now medically fit. He is calm and willing to stay.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Psychosocial assessment by the liaison mental health team", why: "Correct. Offered after every episode, before discharge." },
        { text: "Discharge with advice to see his GP if he feels worse", why: "Misses the assessment and safety planning that reduce repetition.", errorType: "sequencing" },
        { text: "Start an antidepressant and discharge", why: "Medicine is not a treatment for self-harm itself and no assessment has been made.", errorType: "application" },
        { text: "Detain under the Mental Health Act", why: "He is willing to stay; detention is not indicated.", errorType: "threshold" },
        { text: "Complete a risk scale and discharge if the score is low", why: "Risk scales should not decide who receives care.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Medical fitness is followed by psychosocial assessment, a safety plan and arranged follow-up.",
      rule: "Medically fit is not the end of care.",
    },
    q4: {
      kind: "management",
      stem: "After a psychosocial assessment, a woman is to go home with her sister. She has no current plan to harm herself and wants help.",
      lead: "Which is the most important part of her discharge?",
      options: [
        { text: "A written safety plan made with her, and prompt follow-up", why: "Correct. Identifies warning signs, coping strategies, contacts and ways to make the home safer." },
        { text: "A long course of a sedative", why: "Not a treatment for self-harm; medicines are prescribed cautiously after an episode.", errorType: "knowledge" },
        { text: "A signed promise not to self-harm", why: "So-called no-harm contracts are not effective and are not a substitute for a plan.", errorType: "knowledge" },
        { text: "Advice to avoid talking about what happened", why: "Talking is helpful; avoidance increases isolation.", errorType: "mechanism" },
        { text: "Routine outpatient review in three months", why: "The highest-risk period is soon after an episode.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Safety planning and early follow-up address the period of greatest risk and give her practical steps to use in a crisis.",
      rule: "Plan it, write it, follow it up.",
    },
    q5: {
      kind: "discrimination",
      stem: "During assessment after self-harm, which finding most strongly indicates a need for urgent, intensive mental health support?",
      lead: "Choose one.",
      options: [
        { text: "A continuing wish to die with hopelessness about the future", why: "Correct. Ongoing intent and hopelessness shape the immediate plan." },
        { text: "The episode followed an argument", why: "A common precipitant that does not by itself indicate the level of need.", errorType: "discrimination" },
        { text: "She is tearful in the department", why: "Distress is expected and non-specific.", errorType: "reading" },
        { text: "The physical harm was minor", why: "Severity of harm does not reliably reflect intent.", errorType: "discrimination" },
        { text: "She came with a friend", why: "Support is a protective factor.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Persistent suicidal intent and hopelessness call for urgent mental health input, with crisis team support or admission considered.",
      rule: "Ask about hopelessness and the wish to die.",
      safetyCritical: true,
    },
  },
  levels: {
    "Predisposing: adversity, abuse, mental disorder, isolation": { beginner: "A harder starting point" },
    "Precipitating: relationship breakdown, loss, bullying, alcohol": { beginner: "A crisis sets it off" },
    "Overwhelming distress that feels impossible to regulate": { beginner: "Feelings become unbearable" },
    "Self-harm brings short-lived relief or expresses distress": { beginner: "Harming brings brief relief" },
    "Perpetuating: relief reinforces, shame and secrecy isolate": { beginner: "Relief and shame keep it going" },
    "Low mood, hopelessness and, in some, suicidal thoughts": { beginner: "Feeling hopeless" },
    "Observations and tests guided by the type of harm": { beginner: "Checks for physical harm" },
    "Physical complications and repetition": { beginner: "Physical damage, and it may recur" },
    "Raised long-term risk of suicide": { beginner: "A higher risk of suicide later" },
  },
  enquiry: {
    opening: "Clinicians have long been asked to sort people who self-harm into low, medium and high risk, and those categories turn out to predict very little.",
    questions: [
      {
        question: "Why can we not predict which person who has self-harmed will later die by suicide?",
        status: "established",
        answer: {
          beginner: "Suicide is rare even among people at higher risk, and the things linked to it are very common. Any checklist therefore wrongly flags many people and misses others. What helps is understanding each person and what they need.",
          student: "Because suicide has a low base rate, even a scale with good sensitivity and specificity has a low positive predictive value, and many deaths occur in people classed as low risk. Risk factors identify groups, not individuals. Assessment therefore focuses on needs, safety planning and follow-up for everyone.",
          advanced: "Pooled analyses of risk scales and of clinical risk categories show predictive accuracy too low to guide the allocation of care, and risk is dynamic, changing over hours and days. A needs-based formulation avoids false reassurance from a low score and avoids withholding care from those judged low risk.",
        },
        discriminate: "Do services that offer assessment and follow-up to everyone after self-harm have better outcomes than services that ration aftercare by risk category?",
        limits: "Suicide is rare, so studies need very large numbers and long follow-up, and trials of aftercare are hard to run.",
        claims: ["PSY-SH-010"],
      },
    ],
  },
  sources: [S.ng225, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-SH-010", text: "Definition and epidemiology of self-harm, predisposing and precipitating factors, the functions of self-harm and how it is maintained, its relationship to later suicide, the poor relationship between physical severity and intent, and the limits of suicide prediction from risk scales. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-SH-001", text: "NG225: a mental health professional should do a psychosocial assessment at the earliest opportunity after self-harm, alongside physical treatment and not delayed by it or by breath or blood alcohol levels; assess safety before someone leaves early. Do not use risk assessment tools, scales or low, medium or high stratification to predict suicide or repetition or to decide treatment or discharge; do a risk formulation instead. In the emergency department establish severity of injury, distress and immediate safety, and offer referral to liaison psychiatry (crisis services for under-18s). Consider general hospital admission for safety concerns; 16 and 17 year olds on a ward suited to young people. Initial aftercare within 48 hours if safety concerns persist. Offer a CBT-informed psychological intervention for adults (typically 4 to 10 sessions); consider DBT-A for young people with frequent self-harm and emotional dysregulation. Consider a safety plan held by the person. Do not offer drug treatment specifically to reduce self-harm. In primary care consider referral and give regular GP review and a medicines review.", source: "nice-ng225", locator: "Recommendations 1.5.1 to 1.5.15, 1.6.1 to 1.6.6, 1.7.1 to 1.7.18, 1.9.1 to 1.9.6, 1.10.2, 1.11.3 to 1.11.10", review: "unreviewed" },
    { id: "PSY-SH-020", text: "Poisons information (TOXBASE) and treatment of physical harm; mental capacity and Mental Health Act decisions. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
