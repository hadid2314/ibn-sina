import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Struggling to cope with activities of daily living: a situational presentation, built as the decision pathway from
 * the trigger (a concern from the person, family or services) through assessment of physical, cognitive, mental and
 * social causes to a support plan, safeguarding and capacity questions. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const strugglingToCopeWithActivitiesOfDailyLiving: TopicPage = {
  slug: "struggling-to-cope-with-activities-of-daily-living",
  vignette: {
    text:
      "A 78-year-old man's daughter phones the surgery worried about him. Since her mother died six months ago he has lost weight, the fridge is nearly empty, unopened post is piling up and he has stopped washing. He says he is 'just tired'. He has heart failure and takes several medicines, but the blister packs show many doses missed. At home he walks slowly with a frame and is breathless after a few steps.",
    question: "What might be making him struggle, and what should be assessed first?",
    reveal:
      "Struggling with daily activities is a presentation with several possible causes acting together. Here, depression after bereavement, worsening heart failure from missed medicines, possible cognitive impairment and social isolation are all plausible. First, look for acute or reversible illness and risk: examine him, check for heart failure decompensation and delirium, screen mood (including thoughts of self-harm) and cognition, and review medicines. Then assess function (personal and domestic activities), home safety, nutrition and support, with occupational therapy, a social care needs assessment and a carer's assessment for his daughter, keeping him at the centre of decisions.",
  },
  summary: {
    beginner:
      "Sometimes a person stops managing everyday tasks such as washing, dressing, cooking, shopping or paying bills. This can come from a physical illness, memory problems, low mood, drink or drugs, loneliness, losing a carer, or several of these at once. The job is to find anything that can be treated, keep the person safe, and put the right help in place in a way that respects what they want.",
    student:
      "Difficulty with activities of daily living (ADLs) is a functional presentation. Distinguish basic or personal ADLs (washing, dressing, toileting, eating, transfers) from instrumental ADLs (IADLs: cooking, shopping, finances, medicines, housework, transport); IADLs usually fail first. Causes cluster as physical (frailty, arthritis, stroke, heart failure, COPD, sensory loss, incontinence), cognitive (dementia, delirium), mental health (depression, anxiety, alcohol misuse, psychosis) and social or environmental (bereavement, loss of a carer, unsuitable housing, financial hardship, isolation). Assess for acute illness and risk first, then a holistic multidisciplinary assessment: medical review, cognitive and mood screening, medicine review, occupational therapy and physiotherapy, and a social care needs assessment. Consider mental capacity for specific decisions, carer strain, self-neglect and safeguarding.",
    advanced:
      "Function reflects the fit between a person's abilities and their environment and support, so the same impairment can be disabling in one home and not in another; changing the environment or support can matter as much as treating the disease. A sudden decline usually signals acute illness, whereas a slow one suggests progressive disease or depression. Refusing help is not by itself evidence of incapacity: capacity is decision-specific, presumed unless shown otherwise, and an unwise decision is not proof of incapacity.",
  },
  normal: {
    beginner: "Looking after yourself every day needs a body that can move, a mind that can plan and remember, the motivation to do it, and a home and people around you that make it possible.",
    student:
      "Independent living combines physical capacity (strength, mobility, dexterity, continence, vision and hearing), executive function (planning, sequencing, judgement), mood and motivation, and environmental and social support. Personal ADLs rely mainly on motor function; IADLs depend heavily on executive function.",
    advanced: "Executive dysfunction often precedes memory complaints in vascular and some other dementias, so trouble with finances or medicines can be an early sign.",
  },
  keyPoints: [
    "Struggling to cope is a presentation: look for physical, cognitive, mental health and social causes, often together.",
    "A sudden decline is acute illness or delirium until proven otherwise.",
    "Instrumental activities (finances, medicines, cooking) usually fail before personal care.",
    "Screen mood, cognition and medicines; ask about alcohol, bereavement and support.",
    "Respect autonomy: capacity is decision-specific; consider carer strain, self-neglect and safeguarding.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "A concern that the person is no longer managing at home",
      why: {
        beginner: "Someone (the person, family, neighbours or services) notices that everyday tasks are not getting done.",
        student: "Triggers include family concern, missed appointments or medicines, a fall, weight loss, a hospital admission or a carer's illness. The concern may be raised by others rather than the person.",
      },
      claims: ["GMP-SADL-010"],
    },
    {
      id: "physical",
      kind: "process",
      label: "Physical illness limits what the body can do",
      from: [{ id: "trigger", verb: "may come from", type: "causes" }],
      why: {
        beginner: "Weakness, breathlessness, pain, poor eyesight or hearing, or incontinence make tasks too hard.",
        student: "Frailty, osteoarthritis, stroke, Parkinson's disease, heart failure, COPD, sensory loss and incontinence limit mobility, dexterity and stamina.",
      },
      claims: ["GMP-SADL-010"],
    },
    {
      id: "cognitive",
      kind: "process",
      label: "Cognitive impairment disrupts planning and memory",
      from: [{ id: "trigger", verb: "may come from", type: "causes" }],
      predict: "Why might paying bills and taking medicines go wrong before washing and dressing do?",
      why: {
        beginner: "Memory and thinking problems make it hard to plan meals, pay bills or remember tablets.",
        student: "Dementia and delirium impair executive function and memory; complex, multi-step IADLs fail first, while overlearned personal care is preserved longer.",
      },
      claims: ["GMP-SADL-010"],
    },
    {
      id: "mood",
      kind: "process",
      label: "Low mood, anxiety or alcohol reduce motivation and capacity",
      from: [{ id: "trigger", verb: "may come from", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Feeling low, anxious or drinking too much can drain the energy and will to look after yourself.",
        student: "Depression causes loss of interest, energy and appetite and can mimic dementia; anxiety restricts activity; alcohol misuse impairs cognition and judgement. Links between mood, function and social loss run in both directions.",
      },
      claims: ["GMP-SADL-010"],
    },
    {
      id: "social",
      kind: "process",
      label: "Loss of support or an unsuitable environment",
      from: [{ id: "trigger", verb: "may come from", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Losing a partner who did certain jobs, living alone, money worries or a home with stairs can tip someone from managing to not managing.",
        student: "Bereavement (especially of a partner who did tasks), carer illness or strain, isolation, financial hardship and unsuitable housing unmask limits that were previously compensated.",
      },
      claims: ["GMP-SADL-010"],
    },
    {
      id: "assess",
      kind: "sign",
      label: "Functional assessment shows which activities fail and why",
      from: [
        { id: "physical", verb: "is revealed by", type: "reveals" },
        { id: "cognitive", verb: "is revealed by", type: "reveals" },
        { id: "mood", verb: "is revealed by", type: "reveals" },
      ],
      why: {
        beginner: "Asking and watching how the person manages each task shows what help they need.",
        student: "History from the person and an informant, observation at home (occupational therapy), and structured tools (for example the Barthel index for personal ADLs) show the pattern and the likely cause.",
      },
      claims: ["GMP-SADL-020"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Screening tests for reversible causes",
      from: [{ id: "assess", verb: "is followed by", type: "reveals" }],
      why: {
        beginner: "Blood tests and simple checks look for treatable problems such as an underactive thyroid, low vitamins or infection.",
        student: "Full blood count, urea and electrolytes, calcium, liver and thyroid function, vitamin B12 and folate, glucose or HbA1c, urinalysis; cognitive and mood screening tools; medicine review for anticholinergic or sedative burden.",
      },
      claims: ["GMP-SADL-020"],
    },
    {
      id: "crisis",
      kind: "complication",
      label: "Crisis: falls, self-neglect, carer breakdown or unplanned admission",
      from: [
        { id: "social", verb: "if missed, leads to", type: "risk" },
        { id: "assess", verb: "if needs are unmet, leads to", type: "risk" },
      ],
      why: {
        beginner: "Without help, the person may fall, stop eating, become unwell or end up in hospital, and family carers may reach breaking point.",
        student: "Unmet need leads to malnutrition, dehydration, missed medicines and decompensation of chronic disease, falls, self-neglect, exploitation or abuse, and emergency admission, often with a less planned outcome than early support would have given.",
      },
      claims: ["GMP-SADL-010"],
    },
  ],
  mindMap: [
    { label: "Physical", items: ["Frailty", "Arthritis", "Stroke", "Parkinson's disease", "Heart failure or COPD", "Sensory loss", "Incontinence"] },
    { label: "Cognitive", items: ["Dementia", "Delirium", "Learning disability"] },
    { label: "Mental health", items: ["Depression", "Anxiety", "Alcohol or substance misuse", "Psychosis"] },
    { label: "Social and environmental", items: ["Bereavement", "Carer illness or strain", "Isolation", "Financial hardship", "Unsuitable housing"] },
    { label: "Red flags", items: ["Sudden decline", "Weight loss", "Thoughts of self-harm", "Self-neglect", "Signs of abuse or exploitation", "Carer at breaking point"] },
    { label: "Key tests", items: ["Functional assessment and Barthel index", "Cognitive screen", "Mood screen", "Medicine review", "Bloods for reversible causes", "Home occupational therapy assessment"] },
  ],
  presentation: {
    symptoms: [
      { text: "Not washing, dressing or eating properly; house neglected", node: "crisis", presents: ["self-neglect"] },
      { text: "Bills unpaid, medicines missed, getting lost or repeating questions", node: "cognitive", presents: ["memory-loss"] },
      { text: "Low mood, loss of interest, poor sleep, drinking more", node: "mood", presents: ["altered-mood", "substance-misuse", "sleep-problems"] },
      { text: "Breathlessness, pain, falls or incontinence limiting tasks", node: "physical", presents: ["falls", "breathlessness", "faecal-incontinence"] },
      { text: "Recent bereavement, carer illness or living alone", node: "social" },
    ],
    signs: [
      { text: "Weight loss, poor hygiene, dehydration", node: "crisis", presents: ["weight-loss", "dehydration"] },
      { text: "Slow gait, weak grip, breathlessness or oedema on exertion", node: "physical", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Impaired attention or recall on cognitive testing", node: "assess", presents: ["confusion-acute-and-chronic"] },
      { text: "Unexplained bruising or fearfulness around a carer", node: "crisis", presents: ["elder-abuse"] },
    ],
    labs: [
      { text: "Anaemia, hyponatraemia, hypercalcaemia, thyroid or B12 abnormality", node: "screen", claims: ["GMP-SADL-020"] },
      { text: "Low scores on functional, cognitive or mood screening tools", node: "assess", claims: ["GMP-SADL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from the person and an informant, examination, and a check for acute illness and delirium",
        shows: {
          beginner: "Finds out what has changed, how quickly, and whether there is an illness that needs treating now.",
          student: "Time course (sudden suggests acute illness or delirium), which ADLs fail, falls, weight, alcohol, bereavement, support; examination for decompensated chronic disease and sensory loss.",
        },
        node: "assess",
        claims: ["GMP-SADL-020"],
      },
      { test: "Cognitive screen (for example the 4AT if delirium is possible, then a cognitive assessment tool) and mood screen including risk of self-harm", shows: "Delirium, possible dementia or depression; risk to self.", node: "cognitive", claims: ["GMP-SADL-020"] },
      { test: "Bloods for reversible causes and a structured medication review", shows: "Anaemia, electrolyte, thyroid, B12, glucose problems; medicines that sedate, confuse or are not being taken.", node: "screen", claims: ["GMP-SADL-020"] },
    ],
    confirmatory: [
      { test: "Occupational therapy and physiotherapy assessment, ideally at home", shows: "Exactly which tasks fail, safety risks and the equipment, adaptations or care needed.", node: "assess", claims: ["GMP-SADL-020"] },
      { test: "Mental capacity assessment for a specific decision when there is doubt", shows: "Whether the person can understand, retain, weigh and communicate a decision about their care.", node: "cognitive", claims: ["GMP-SADL-002", "GMP-SADL-020"] },
    ],
    definitive: [
      { test: "Multidisciplinary or comprehensive geriatric assessment, with memory clinic or mental health referral where indicated", shows: "A diagnosis for cognitive or mood disorder and a shared care and support plan.", node: "screen", claims: ["GMP-SADL-001", "GMP-SADL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat any acute illness or delirium; assess immediate risk (self-harm, inability to eat or drink, unsafe home, abuse)", claims: ["GMP-SADL-020"] },
      { action: "Raise a safeguarding concern if abuse, neglect or exploitation is suspected, following local procedures", claims: ["GMP-SADL-020"] },
    ],
    firstLine: [
      { action: "Treat contributing conditions: optimise chronic disease, correct sensory loss, treat depression, address alcohol use", claims: ["GMP-SADL-020"] },
      { action: "Simplify medicines and support adherence (fewer doses, compliance aids, pharmacist review)", claims: ["GMP-SADL-001", "GMP-SADL-020"] },
      { action: "Occupational therapy equipment and home adaptations; physiotherapy for strength and balance; reablement", claims: ["GMP-SADL-020"] },
    ],
    definitive: [
      { action: "Social care needs assessment and a care and support plan agreed with the person; carer's assessment for family carers", claims: ["GMP-SADL-020"] },
      { action: "Bereavement support, befriending and community services for isolation; benefits and financial advice", claims: ["GMP-SADL-020"] },
      { action: "Advance care planning; lasting power of attorney discussions while the person has capacity", claims: ["GMP-SADL-020"] },
    ],
    escalation: [
      { action: "Memory clinic, older adult mental health or geriatric services; best-interests decision-making under mental capacity law when the person lacks capacity for a specific decision", claims: ["GMP-SADL-002", "GMP-SADL-020"] },
    ],
  },
  reasoning: [
    { answer: "Independent living needs physical capacity, cognition (especially executive function), mood and motivation, and a supportive environment." },
    { answer: "Physical illness, cognitive impairment, mental ill health or loss of support pushes demands beyond the person's abilities." },
    { answer: "Self-neglect, malnutrition, missed medicines, falls, carer breakdown, abuse and unplanned admission." },
    { answer: "Family or service concern, unwashed person or neglected home, missed medicines and bills, weight loss, falls; the time course and which tasks fail point to the cause." },
    { answer: "Most likely: frailty and multimorbidity, dementia, depression, often together. Dangerous: delirium from acute illness, decompensated chronic disease, severe depression with self-harm risk, abuse or exploitation. Also alcohol misuse, sensory loss, bereavement and carer loss." },
    { answer: "Sudden decline, thoughts of self-harm, not eating or drinking, signs of abuse or exploitation, carer at breaking point." },
    { answer: "Treat what is reversible, then match support to need through a multidisciplinary plan centred on the person's wishes." },
    { answer: "Capacity for specific decisions, safeguarding concerns, the person's goals and available carers shape the plan." },
  ],
  twist: {
    change: "On review, the same man's daughter says he became muddled and drowsy over two days, and he is now unable to say what day it is or keep attention on a conversation.",
    consequence: "Acute change with inattention suggests delirium, which is a medical emergency. Look for infection, heart failure decompensation, dehydration, electrolyte disturbance, urinary retention, constipation and medicine effects; this usually needs same-day assessment, often in hospital.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with early dementia may struggle with finances and medicines while still washing and dressing independently.",
      prompt: "Compare the cognitive demands of the two kinds of task.",
      keyPoints: ["IADLs are complex and multi-step", "They rely on executive function and memory", "Personal ADLs are overlearned motor routines", "Executive and memory decline affect IADLs first", "Personal care fails later in the disease"],
      model: "Managing money and medicines needs planning, sequencing, working memory and judgement (executive function), which decline early in dementia. Washing and dressing are overlearned routines relying more on procedural memory and motor function, which are preserved longer, so they fail later.",
      rule: "Complex tasks fail first.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old widow who lives alone has stopped eating, looks unkempt and says there is 'no point any more'. She has lost weight over two months.",
      prompt: "What is the most important thing to assess before planning practical support?",
      keyPoints: ["Possible severe depression", "Ask directly about suicidal thoughts and plans", "Assess risk and protective factors", "Exclude physical causes of weight loss", "Urgent mental health input if high risk"],
      model: "Severe depression with possible suicidal intent. Ask directly and sensitively about thoughts of self-harm and suicide and assess risk, alongside screening for physical causes of weight loss. High risk needs same-day mental health assessment and a safety plan.",
      answerLabel: "Depression with suicide risk",
      rule: "'No point': ask about suicide.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 80-year-old man's son says his father has been struggling for six months: forgetting conversations, getting lost in a familiar supermarket and missing bills. He is alert, attention is normal and he has no physical illness.",
      lead: "Which cause is most likely?",
      options: [
        { text: "Dementia", why: "Correct. Gradual, progressive memory and executive decline with normal attention." },
        { text: "Delirium", why: "Delirium is acute and fluctuating with impaired attention.", errorType: "discrimination" },
        { text: "Depression", why: "Can mimic dementia, but getting lost and progressive decline with preserved mood are more typical of dementia.", errorType: "discrimination" },
        { text: "Normal ageing", why: "Getting lost in familiar places and failing IADLs are not normal ageing.", errorType: "threshold" },
        { text: "Hypothyroidism alone", why: "A reversible contributor to check, but the pattern fits a neurodegenerative process.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Time course and attention separate dementia (gradual, attention preserved) from delirium (acute, inattention).",
      rule: "Slow and alert: dementia; fast and inattentive: delirium.",
    },
    q4: {
      kind: "investigation",
      stem: "A 76-year-old woman is struggling to cope at home. Her daughter reports four weeks of increasing forgetfulness. She takes amitriptyline and oxybutynin.",
      lead: "Which step is most important early in the assessment?",
      options: [
        { text: "Medication review for anticholinergic burden, with bloods for reversible causes", why: "Correct. Both drugs are anticholinergic and can impair cognition; reversible causes come first." },
        { text: "Immediate referral for a care home placement", why: "Premature without assessment of reversible causes and her wishes.", errorType: "sequencing" },
        { text: "MRI brain before any other test", why: "May be part of a later dementia work-up, not the first step.", errorType: "sequencing" },
        { text: "Start a cholinesterase inhibitor", why: "No diagnosis yet, and it would oppose her anticholinergic medicines.", errorType: "application" },
        { text: "Reassure that it is normal ageing", why: "A decline that affects coping needs assessment.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Medicines with anticholinergic effects are a common, reversible contributor to cognitive and functional decline.",
      rule: "New forgetfulness: check the pills first.",
    },
    q5: {
      kind: "management",
      stem: "An 83-year-old man with capacity for this decision is struggling with washing and cooking but declines a care package, saying he wants to stay independent. There is no evidence of abuse.",
      lead: "What is the most appropriate approach?",
      options: [
        { text: "Respect his decision, explore his concerns, offer smaller acceptable support and review", why: "Correct. A capacitous person can refuse help; negotiation and review keep options open." },
        { text: "Arrange care against his wishes because it is in his best interests", why: "Best-interests decisions apply only when a person lacks capacity for that decision.", errorType: "knowledge" },
        { text: "Assume he lacks capacity because the decision is unwise", why: "An unwise decision is not proof of incapacity.", errorType: "application" },
        { text: "Discharge him from follow-up", why: "Risk remains; review and safety-netting are needed.", errorType: "application" },
        { text: "Make a safeguarding referral as the first step", why: "No abuse or neglect by others is suspected; self-neglect can be addressed with him first, though safeguarding may become relevant if risk escalates.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Capacity is presumed and decision-specific; support should be negotiated with the person and reviewed as things change.",
      rule: "Capacity to refuse means the right to refuse.",
      safetyCritical: true,
    },
  },
  levels: {
    "A concern that the person is no longer managing at home": { beginner: "Someone notices things are slipping" },
    "Physical illness limits what the body can do": { beginner: "The body cannot manage tasks" },
    "Cognitive impairment disrupts planning and memory": { beginner: "Memory and planning problems" },
    "Low mood, anxiety or alcohol reduce motivation and capacity": { beginner: "Low mood or drink" },
    "Loss of support or an unsuitable environment": { beginner: "Losing help or the wrong home" },
    "Functional assessment shows which activities fail and why": { beginner: "Checking which tasks are hard" },
    "Screening tests for reversible causes": { beginner: "Tests for treatable causes" },
    "Crisis: falls, self-neglect, carer breakdown or unplanned admission": { beginner: "Things reach crisis point" },
  },
  enquiry: {
    opening: "Two people with the same diagnosis can live very differently: one manages alone, the other cannot. Much of the difference lies outside the body.",
    questions: [
      {
        question: "Does reablement at home keep people independent for longer?",
        status: "emerging",
        answer: {
          beginner: "Short, focused help at home to relearn everyday tasks seems to help some people need less care later, but it is not yet clear who benefits most.",
          student: "Time-limited reablement aims to restore independence rather than do tasks for the person. Some studies suggest reduced need for ongoing care and better function, but results vary between services and populations.",
          advanced: "Studies are often observational or small, with differing definitions of reablement and outcomes, and people offered reablement may already be more likely to improve. Effects on cost and long-term outcomes remain uncertain.",
        },
        discriminate: "In randomised comparisons, does reablement reduce hours of ongoing home care at one year compared with usual home care?",
        limits: "Selection bias and varied service models limit conclusions.",
        claims: ["GMP-SADL-010"],
      },
    ],
  },
  sources: [S.ng108, S.ng56, S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-SADL-010", text: "Components of independent living; personal versus instrumental activities of daily living and the order in which they fail; physical, cognitive, mental health and social causes of functional decline and how they interact; consequences of unmet need including self-neglect, carer breakdown and crisis admission; evidence on reablement. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-SADL-001", text: "Multimorbidity is 2 or more long-term conditions, including symptom complexes such as frailty. Use a multimorbidity approach for anyone on 15 or more regular medicines and consider it at 10 to 14; consider tools such as the eFI to find people at risk of unplanned admission. Consider assessing frailty in people with multimorbidity, cautiously in acute illness and without physical performance tests then. Primary care: informal gait speed, self-rated health 6 or less out of 10, more than 5 seconds to walk 4 metres, or PRISMA-7 score 3 or more. Hospital outpatients: also Timed Up and Go over 12 seconds.", source: "nice-ng56", locator: "Recommendations 1.1.1 and 1.3.2 to 1.4.5", review: "unreviewed" },
    { id: "GMP-SADL-002", text: "NICE NG108: follow the 5 principles of the Mental Capacity Act 2005 and assume capacity unless there is evidence that an assessment is needed. Capacity is decision-specific and time-specific; a person lacks it only if an impairment or disturbance of the mind or brain is the reason they cannot understand, retain, use or weigh the information, or communicate the decision, after all practicable support. Prepare by being clear about the decision, the options and the salient information; make reasonable adjustments such as a better time or place; use communication aids, interpreters or speech and language therapy; involve family or carers with consent. Do not use single tools such as the MMSE as the basis for assessing capacity. Do not assume a person lacks capacity because a decision seems risky or unwise; information only needs to be retained long enough to make the decision; capacity and insight are different. A capacity assessment must be made and recorded before a best interests decision (except in emergencies); identify the decision maker, help the person give their own views, and consult carers, family, advocates, attorneys and deputies about the person's wishes and values.", source: "nice-ng108", locator: "Recommendations 1.1.4, 1.1.53 to 1.1.71, 1.1.78 to 1.1.86", review: "unreviewed" },
    { id: "GMP-SADL-020", text: "History with informant; examination and delirium check; cognitive and mood screening including self-harm risk; bloods for reversible causes; medication review including anticholinergic burden; functional tools such as the Barthel index; occupational therapy and physiotherapy assessment; decision-specific mental capacity assessment and best-interests decisions under mental capacity law; comprehensive geriatric assessment and specialist referral; safeguarding concerns; treatment of contributing conditions; medicine simplification; equipment, adaptations and reablement; social care needs assessment, carer's assessment, bereavement and community support, financial advice; advance care planning and lasting power of attorney. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
