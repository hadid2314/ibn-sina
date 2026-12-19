import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Self-neglect: failure to care for oneself or one's surroundings, built on the biopsychosocial model, with the main
 * causes (depression and psychosis, cognitive impairment, physical illness and frailty, substance misuse, hoarding
 * and social isolation) and the capacity and safeguarding decisions it raises. Teaching draft, not clinically
 * reviewed. Assessment and management points come from general UK teaching and have not yet been checked against UK
 * guidance.
 */
export const selfNeglect: TopicPage = {
  slug: "self-neglect",
  vignette: {
    text:
      "A 78-year-old widower is visited by a district nurse after a neighbour reports a smell from his flat. He is thin, unshaven and in soiled clothes; the fridge holds out-of-date food and post is piled unopened. He says he is fine and wants to be left alone. He cannot recall the date or the name of his GP, and his daughter says he has become muddled over the past year. Heart rate 104 per minute, blood pressure 102/64 mmHg, dry mucous membranes, and a red area over the sacrum.",
    question: "What is most likely behind his decline, and what must be done first?",
    reveal:
      "This is self-neglect, most likely driven by a progressive cognitive impairment (a dementia), with possible depression after bereavement and an acute physical problem on top (dehydration, possible infection or delirium). First treat what is dangerous now: assess for dehydration, delirium, infection and pressure damage, with bloods and a urine test, and admit if he is unsafe. Then assess his mental capacity for the specific decision about care and accommodation; if he lacks it, decisions are made in his best interests. Raise an adult safeguarding concern with the local authority and involve his daughter and the GP.",
  },
  summary: {
    beginner:
      "Self-neglect is when someone stops looking after themselves or their home, so their health or safety suffers. It can happen because of low mood, memory problems, physical illness, alcohol or drugs, or being alone. The key questions are what is causing it, whether the person is in danger now, and whether they can make their own decisions about help.",
    student:
      "Self-neglect covers neglect of personal hygiene, nutrition, health, medicines and living conditions, including hoarding. Causes cluster as psychiatric (depression, psychosis, personality disorder), cognitive (dementia, delirium, frontal lobe damage), physical (frailty, stroke, sensory loss, chronic pain), substance misuse and social (isolation, bereavement, poverty). Assess with a full history including collateral, a mental state examination (MSE), cognitive testing, physical examination and bloods for treatable causes. A mental capacity assessment for each specific decision and an adult safeguarding referral are central; in England self-neglect is a recognised safeguarding category.",
    advanced:
      "Capacity is decision-specific and time-specific, and an unwise decision is not proof of incapacity; frontal executive impairment can leave conversation and orientation intact while the ability to use and weigh information is lost, so a capacity assessment must test whether the person can apply information to their own situation. Engagement over time often achieves more than a single intervention, and respecting autonomy has to be balanced with the duty to protect people who cannot protect themselves.",
  },
  normal: {
    beginner: "Looking after yourself needs the wish to do it, the memory and planning to organise it, the physical ability to carry it out and the money and support to make it possible.",
    student:
      "Self-care depends on motivation (mood and reward), executive function (planning, sequencing, initiating), insight, physical function and social resources. Loss of any one of these can be compensated by others, often by family or services, until compensation fails.",
    advanced: "Initiation and planning depend on frontal-subcortical circuits; apathy can occur without low mood in frontal and subcortical disease, which is why apathy and depression need separating.",
  },
  keyPoints: [
    "Look for the cause: mood, psychosis, cognition, physical illness, substances, isolation.",
    "Treat immediate physical danger first: dehydration, delirium, infection, malnutrition, pressure damage, hypothermia.",
    "Assess capacity for the specific decision; an unwise choice is not the same as lacking capacity.",
    "Raise an adult safeguarding concern when someone cannot protect themselves from harm.",
    "Collateral history from family, neighbours and services is essential.",
  ],
  mechanism: [
    {
      id: "selfcare",
      kind: "trigger",
      label: "Self-care needs motivation, cognition, physical ability and support",
      why: {
        beginner: "To look after yourself you need to want to, to remember and plan, to be able to move and to have help when needed.",
        student: "Mood and reward drive motivation, frontal executive function organises tasks, physical function carries them out, and social networks fill gaps. Failure of one, without compensation, leads to neglect.",
      },
      claims: ["PSP-SNG-010"],
    },
    {
      id: "mood",
      kind: "process",
      label: "Depression or psychosis removes motivation or insight",
      from: [{ id: "selfcare", verb: "fails when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Low mood saps energy and hope; some serious mental illnesses change what a person believes about their needs.",
        student: "Anhedonia, low energy and hopelessness in depression, and negative symptoms or delusional beliefs in schizophrenia, reduce self-care. The strength of each link varies between people.",
      },
      claims: ["PSP-SNG-010"],
    },
    {
      id: "cognition",
      kind: "process",
      label: "Cognitive impairment disrupts planning and memory (dementia, delirium)",
      from: [{ id: "selfcare", verb: "fails when", type: "causes" }],
      predict: "Why can a person with frontal damage chat normally yet be unable to look after themselves?",
      why: {
        beginner: "Memory problems and muddled thinking mean meals, washing, bills and medicines get forgotten.",
        student: "Dementia (especially frontotemporal and later Alzheimer disease) impairs memory, planning and insight; delirium causes acute decline. Executive dysfunction can coexist with preserved social chat.",
      },
      claims: ["PSP-SNG-010"],
    },
    {
      id: "physical",
      kind: "process",
      label: "Physical illness, frailty or substance misuse limit ability",
      from: [{ id: "selfcare", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Weakness, pain, poor eyesight, a stroke or heavy drinking can make everyday tasks too hard.",
        student: "Frailty, stroke, Parkinson disease, arthritis, sensory loss and chronic pain limit function; alcohol and drug misuse impair both motivation and cognition and divert money and time.",
      },
      claims: ["PSP-SNG-010"],
    },
    {
      id: "social",
      kind: "process",
      label: "Isolation, bereavement or hoarding remove support",
      from: [{ id: "selfcare", verb: "fails when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Living alone after losing a partner, or keeping so many things the home becomes unsafe, removes the people and space that help.",
        student: "Loss of a spouse who managed the household can unmask cognitive decline. Hoarding disorder and severe domestic squalor are associated with obsessive-compulsive features, frontal impairment and isolation.",
      },
      claims: ["PSP-SNG-010"],
    },
    {
      id: "squalor",
      kind: "sign",
      label: "Poor hygiene, weight loss, unsafe home and missed appointments",
      from: [
        { id: "mood", verb: "shows as", type: "causes" },
        { id: "cognition", verb: "shows as", type: "causes" },
        { id: "physical", verb: "shows as", type: "causes" },
        { id: "social", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "Dirty clothes and home, little food, unopened post, untaken tablets and refusing help.",
        student: "Look for the pattern and its pace: sudden decline suggests delirium or acute illness, gradual decline suggests dementia or chronic disease.",
      },
      claims: ["PSP-SNG-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Dehydration, malnutrition and treatable causes on bloods",
      from: [{ id: "squalor", verb: "is assessed by", type: "reveals" }],
      why: {
        beginner: "Blood tests show dehydration, poor nutrition and some medical causes of confusion.",
        student: "Raised urea and creatinine, low albumin, anaemia, low B12 or folate, abnormal thyroid function, raised calcium or glucose, abnormal liver tests with alcohol; urine and blood cultures if infection is suspected.",
      },
      claims: ["PSP-SNG-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Pressure damage, falls, hypothermia, fire, infection or death",
      from: [{ id: "squalor", verb: "can lead to", type: "risk" }],
      why: {
        beginner: "Without help the person can become very ill, fall, get cold or be hurt in a fire.",
        student: "Immobility and malnutrition cause pressure ulcers; cold homes cause hypothermia; hoarding raises fire risk and blocks access; untreated disease and missed medicines cause deterioration and death.",
      },
      claims: ["PSP-SNG-010"],
    },
  ],
  mindMap: [
    { label: "Psychiatric", items: ["Depression", "Schizophrenia (negative symptoms)", "Personality disorder", "Hoarding disorder"] },
    { label: "Cognitive", items: ["Dementia", "Delirium", "Frontal lobe injury", "Intellectual disability"] },
    { label: "Physical", items: ["Frailty", "Stroke", "Parkinson disease", "Sensory loss", "Chronic pain"] },
    { label: "Substances and social", items: ["Alcohol misuse", "Drug misuse", "Bereavement", "Isolation", "Poverty"] },
    { label: "Red flags", items: ["Acute confusion", "Dehydration or not eating", "Pressure damage", "Cold or unsafe home", "Fire risk", "Suicidal thoughts"] },
    { label: "Key assessments", items: ["Collateral history", "Mental state examination", "Cognitive testing", "Bloods and urine", "Capacity assessment", "Safeguarding referral"] },
  ],
  presentation: {
    symptoms: [
      { text: "Low mood, loss of interest, hopelessness", node: "mood", presents: ["altered-mood", "suicidal-thoughts"] },
      { text: "Forgetfulness, getting lost, missed bills and medicines", node: "cognition", presents: ["memory-loss", "confusion-acute-and-chronic"] },
      { text: "Unable to manage washing, cooking or shopping", node: "physical", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
      { text: "Heavy drinking or drug use", node: "physical", presents: ["substance-misuse"] },
      { text: "Refusing help, saying they are fine", node: "cognition", presents: ["mental-capacity-concerns"] },
    ],
    signs: [
      { text: "Unkempt, soiled clothes, poor hygiene, unsafe or cluttered home", node: "squalor" },
      { text: "Weight loss and signs of dehydration", node: "squalor", presents: ["weight-loss", "dehydration"] },
      { text: "Pressure ulcers, injuries from falls, cold to touch", node: "harm", presents: ["skin-ulcer-s", "falls"] },
      { text: "Inattention or fluctuating confusion (delirium)", node: "cognition" },
    ],
    labs: [
      { text: "Raised urea and creatinine, low albumin, anaemia", node: "bloods", claims: ["PSP-SNG-020"] },
      { text: "Low B12 or folate, abnormal thyroid function, raised calcium", node: "bloods", claims: ["PSP-SNG-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history with collateral, mental state examination, cognitive screen and physical examination",
        shows: {
          beginner: "Finds out what has changed, how fast, and whether mood, memory or illness is the cause.",
          student: "Pace of decline, mood and psychotic symptoms, suicidal thoughts, cognitive deficits, delirium screen, nutrition, skin, falls and alcohol history.",
        },
        node: "squalor",
        claims: ["PSP-SNG-020"],
      },
      { test: "Bloods: full blood count, renal and liver function, glucose, calcium, thyroid function, B12 and folate; urinalysis", shows: "Dehydration, malnutrition and reversible causes of confusion or low mood.", node: "bloods", claims: ["PSP-SNG-020"] },
    ],
    confirmatory: [
      { test: "Mental capacity assessment for the specific decision", shows: "Whether the person can understand, retain, use and weigh the information and communicate a decision.", node: "cognition", claims: ["PSP-SNG-020"] },
      { test: "Home environment and risk assessment with the multidisciplinary team", shows: "Fire, falls and hygiene risks; what support would make home safe.", node: "harm", claims: ["PSP-SNG-020"] },
    ],
    definitive: [
      { test: "Specialist assessment (old age psychiatry, memory clinic, neuroimaging where indicated)", shows: "Confirms dementia subtype, depression or psychosis to guide treatment.", node: "cognition", claims: ["PSP-SNG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat immediate physical danger: fluids, nutrition, treat infection or delirium, pressure area care; admit if unsafe at home", claims: ["PSP-SNG-020"] },
      { action: "Ask about suicidal thoughts and assess risk to self and others", claims: ["PSP-SNG-020"] },
    ],
    firstLine: [
      { action: "Assess capacity for each decision; if capacity is lacking, act in the person's best interests in the least restrictive way, consulting family", claims: ["PSP-SNG-020"] },
      { action: "Raise an adult safeguarding concern with the local authority when the person is at risk and cannot protect themselves", claims: ["PSP-SNG-001", "PSP-SNG-020"] },
    ],
    definitive: [
      { action: "Treat the cause: depression, psychosis, dementia, physical illness, alcohol or drug misuse", claims: ["PSP-SNG-020"] },
      { action: "Package of care, occupational therapy, environmental health or fire service home safety visit, and steady engagement over time", claims: ["PSP-SNG-020"] },
    ],
    escalation: [
      { action: "Community mental health team or old age psychiatry for mental disorder; consider Mental Health Act assessment if a mental disorder puts the person at serious risk and they refuse help", claims: ["PSP-SNG-020"] },
    ],
  },
  reasoning: [
    { answer: "Self-care needs motivation, cognition, physical ability and social support." },
    { answer: "Mental illness, cognitive impairment, physical illness, substance misuse or loss of support removes one or more of these." },
    { answer: "Hygiene, nutrition, medicines and the home deteriorate, with risk of dehydration, pressure damage, falls, fire and death." },
    { answer: "Unkempt person and home, weight loss, missed appointments, unopened post, refusing help; often reported by others." },
    { answer: "Common: dementia, depression, frailty, alcohol misuse. Dangerous: delirium from acute illness, severe depression with suicidal thoughts, psychosis. Also hoarding disorder and personality disorder." },
    { answer: "Acute confusion, not eating or drinking, pressure damage, hypothermia, fire risk, suicidal thoughts, risk to dependants." },
    { answer: "Make safe, find and treat the cause, assess capacity for each decision, safeguard, and build support over time." },
    { answer: "Capacity for the decision, the presence of a treatable mental disorder, and immediate physical risk." },
  ],
  twist: {
    change: "The man is fully oriented, scores well on cognitive testing, can explain the risks of staying at home in his own words and weighs them against his wish to stay.",
    consequence: "He probably has capacity for this decision. His choice must be respected even if unwise; offer support, treat any depression, keep engaging and still consider safeguarding advice if the risk is serious.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how frontal lobe impairment can lead to severe self-neglect in someone who appears to chat normally.",
      prompt: "Which abilities, other than memory, does self-care rely on?",
      keyPoints: ["Self-care needs initiation, planning and sequencing", "These depend on frontal executive function", "Social conversation can be preserved", "Insight is often lost", "Capacity must test using and weighing information"],
      model: "Self-care relies on initiating, planning and monitoring tasks, which depend on frontal executive circuits. Frontal damage can leave orientation and social chat intact while initiation, planning and insight are lost, so the person neglects themselves yet denies any problem. A capacity assessment must therefore test whether they can use and weigh information, not just repeat it.",
      rule: "Chatting well is not coping well.",
    },
    q2: {
      kind: "recognition",
      stem: "An 82-year-old woman known to live alone in a cluttered home is found by a carer to be newly confused, drowsy and not drinking. Two days ago she was her usual self.",
      prompt: "What is the most dangerous likely cause of this acute change?",
      keyPoints: ["Sudden change over days", "Drowsiness and fluctuating confusion", "Delirium", "Search for infection, dehydration, drugs, metabolic causes", "Medical emergency"],
      model: "Delirium from an acute illness such as infection or dehydration. Rapid change over days is not explained by her chronic self-neglect; she needs urgent medical assessment, bloods, urine and a search for the cause.",
      answerLabel: "Delirium",
      rule: "Sudden decline is delirium until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old man has stopped washing, eating properly and going out over 2 months. He reports early waking, poor concentration, feeling worthless and that life is not worth living. Cognitive testing is normal apart from slow responses.",
      lead: "Which is the most likely cause of his self-neglect?",
      options: [
        { text: "Depressive episode", why: "Correct. Low mood with biological symptoms, worthlessness and passive suicidal thoughts." },
        { text: "Early-onset dementia", why: "Cognitive testing is essentially normal and mood symptoms dominate.", errorType: "discrimination" },
        { text: "Delirium", why: "The course is over months without fluctuating attention.", errorType: "discrimination" },
        { text: "Hoarding disorder", why: "Nothing suggests excessive acquiring or difficulty discarding.", errorType: "knowledge" },
        { text: "Unwise lifestyle choice with no illness", why: "Clear features of a treatable mental disorder are present.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Biological symptoms, worthlessness and hopelessness point to depression, which also needs a suicide risk assessment.",
      rule: "Self-neglect plus hopelessness: ask about mood and suicide.",
    },
    q4: {
      kind: "investigation",
      stem: "A 79-year-old man living in squalor refuses to go into hospital. He is dehydrated and has a sacral pressure ulcer. His family ask whether he can be made to go.",
      lead: "What is the most important assessment to make next?",
      options: [
        { text: "Mental capacity assessment for the decision about admission", why: "Correct. Whether he can understand, retain, use and weigh the information decides whether his refusal stands." },
        { text: "Brain MRI", why: "May help later but does not answer the immediate decision.", errorType: "sequencing" },
        { text: "A standard cognitive score alone", why: "A score does not establish capacity for a specific decision.", errorType: "application" },
        { text: "Ask the family to decide for him", why: "Family are consulted but cannot consent unless they hold the relevant legal authority.", errorType: "knowledge" },
        { text: "Thyroid function tests", why: "Useful in the work-up but not the deciding assessment now.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Capacity is decision-specific; only if he lacks it can a best-interests decision be made for him.",
      rule: "Refusal: test capacity for that decision.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old woman with capacity declines help with her hoarded, unsanitary home. There is a gas cooker surrounded by papers and she lives in a block of flats.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Respect her decision, keep engaging, and raise an adult safeguarding concern with a fire safety referral", why: "Correct. Autonomy is respected while serious risk to her and others is shared with agencies." },
        { text: "Arrange compulsory clearance of the home", why: "Not justified for a person with capacity without a legal route; it also damages engagement.", errorType: "application" },
        { text: "Detain her under mental health law", why: "Requires a mental disorder of a nature or degree warranting detention; none is described.", errorType: "knowledge" },
        { text: "Discharge her from follow-up", why: "Serious risk remains; disengaging is unsafe.", errorType: "application" },
        { text: "Start an antidepressant", why: "No depression has been diagnosed.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "With capacity, she can refuse help, but services can still share risk, reduce fire danger and keep offering support.",
      rule: "Capacity respected, risk still shared.",
      safetyCritical: true,
    },
  },
  levels: {
    "Self-care needs motivation, cognition, physical ability and support": { beginner: "Looking after yourself needs several things" },
    "Depression or psychosis removes motivation or insight": { beginner: "Mental illness takes away drive" },
    "Cognitive impairment disrupts planning and memory (dementia, delirium)": { beginner: "Memory and planning fail" },
    "Physical illness, frailty or substance misuse limit ability": { beginner: "The body or substances get in the way" },
    "Isolation, bereavement or hoarding remove support": { beginner: "No one is there to help" },
    "Poor hygiene, weight loss, unsafe home and missed appointments": { beginner: "Person and home are neglected" },
    "Dehydration, malnutrition and treatable causes on bloods": { beginner: "Blood tests find dehydration and causes" },
    "Pressure damage, falls, hypothermia, fire, infection or death": { beginner: "Serious harm can follow" },
  },
  enquiry: {
    opening: "Two people can live in the same squalid conditions: one is ill and unable to see it, the other has simply chosen differently.",
    questions: [
      {
        question: "Why do some people with severe self-neglect deny any problem at all?",
        status: "debated",
        answer: {
          beginner: "Some illnesses of the brain take away the ability to notice that things have gone wrong, while others are proud or frightened of losing independence.",
          student: "Loss of insight (anosognosia) is common in frontal and later-stage dementia and in psychosis; in others, denial reflects fear of institutional care or long-held values. Telling these apart matters for capacity.",
          advanced: "Studies of severe domestic squalor report frontal executive deficits in many cases, but samples are small and selected; how much is cause, consequence or coincidence of isolation is not settled.",
        },
        discriminate: "Does executive testing predict who engages with support, independently of diagnosis and age?",
        limits: "Most evidence comes from case series and services that see the most severe cases.",
        claims: ["PSP-SNG-010"],
      },
    ],
  },
  sources: [S.cksSafeAdultsCH, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-SNG-010", text: "Components of self-care and how depression, psychosis, dementia, delirium, frontal impairment, physical illness, substance misuse, bereavement, isolation and hoarding lead to self-neglect; its signs and complications; loss of insight in frontal dementia and psychosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-SNG-001", text: "The local authority is the lead agency for adult safeguarding and should be notified whenever abuse or neglect is suspected. Abuse may be physical, sexual, psychological, financial or material, discriminatory, domestic, neglect or omission, or organisational. If the person is in immediate danger, call 999, give medical care and stay with them; if a crime is suspected and the person cannot or will not report it (for example through coercion or lack of capacity), report it to the police yourself. Suspected individual abuse: once safe, gather information and report to a senior colleague and the safeguarding lead as soon as practical. Suspected organisational abuse: make a safeguarding referral to the local authority.", source: "nice-cks-safeguarding-adults-in-care-homes", locator: "Summary (care home setting)", review: "unreviewed" },
    { id: "PSP-SNG-020", text: "History with collateral, mental state examination, cognitive screen, physical examination; bloods and urinalysis for reversible causes; decision-specific mental capacity assessment and best-interests decisions; adult safeguarding referral, with self-neglect recognised as a safeguarding category in England; treating physical danger and admission when unsafe; suicide risk assessment; treating the underlying cause; care packages, occupational therapy and fire safety referral; community mental health and Mental Health Act assessment routes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
