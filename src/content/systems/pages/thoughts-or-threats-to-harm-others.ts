import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Thoughts or threats to harm others: how thoughts of violence arise on the biopsychosocial model, the conditions
 * and circumstances behind them (psychosis, mania, intoxication and withdrawal, delirium and brain injury,
 * personality factors and situational anger), and how to recognise, assess, de-escalate, share information and
 * refer. Written clinically, with no method detail. Teaching draft, not clinically reviewed. Assessment and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const thoughtsOrThreatsToHarmOthers: TopicPage = {
  slug: "thoughts-or-threats-to-harm-others",
  vignette: {
    text:
      "A 27-year-old man is brought to the emergency department by police after shouting at neighbours. He tells the nurse that his neighbour has been putting poison into his water through the pipes and that the voices tell him he must stop the neighbour before it is too late. He is pacing, guarded and slept little this week. He has stopped his regular medicine. He is alert, oriented and denies drug use; his observations are normal.",
    question: "What is driving his threats, and what should be done first?",
    reveal:
      "A relapse of psychosis, probably schizophrenia after stopping medication, with persecutory delusions and command hallucinations directed at a specific person. These features, with agitation and a named target, raise serious concern about violence. First keep everyone safe: a calm, quiet space, enough trained staff, verbal de-escalation, and urgent psychiatric assessment. Exclude physical causes and intoxication. If he refuses assessment or treatment, a Mental Health Act assessment is needed. Because a specific person may be at risk, consider sharing information with the police to protect them, documenting the reasoning.",
  },
  summary: {
    beginner:
      "Sometimes a person says or shows that they want to hurt someone else. Most people with mental illness are never violent, but some illnesses, alcohol and drugs, confusion and strong anger can raise the chance. Doctors take these statements seriously, stay safe, calm the situation, find out what is behind it, get the right help and, if someone is in danger, may need to warn others.",
    student:
      "Thoughts or threats of violence need structured clinical enquiry: who is the target, how specific and persistent are the thoughts, is there intent, planning or access to the means of harm (asked about in general terms), what is driving them, and what has happened before. Drivers include psychosis (persecutory delusions, command hallucinations, threat and control-override symptoms), mania, intoxication and withdrawal, delirium, head injury and dementia, personality disorder (antisocial, emotionally unstable) and situational anger such as domestic conflict. Past violence and substance misuse are the strongest predictors. Management: safety of staff and others, de-escalation, treating the cause, information sharing to prevent serious harm, safeguarding children and adults at risk, and involving police where needed.",
    advanced:
      "As with suicide, violence is a low base-rate outcome and structured tools predict poorly for individuals; structured professional judgement is used to organise formulation and management rather than to produce a score. The duty of confidentiality can be outweighed when disclosure is necessary to protect others from a risk of death or serious harm; the decision is proportionate, documented and ideally discussed with senior colleagues.",
  },
  normal: {
    beginner: "Most people feel anger at times but control it, because they can think ahead and care about consequences.",
    student:
      "Anger and threat responses (amygdala, hypothalamus) are regulated by prefrontal control, empathy and learned social rules. Accurate perception of others' intentions and intact judgement keep aggression in check.",
    advanced: "Reactive aggression follows perceived threat with weakened prefrontal regulation; instrumental aggression is planned toward a goal. The distinction helps formulation and management.",
  },
  keyPoints: [
    "Take all threats seriously; ask about target, intent, plans and past violence.",
    "Past violence and substance misuse are the strongest predictors.",
    "Persecutory delusions and command hallucinations directed at a named person raise concern.",
    "Safety first: de-escalate, enough staff, exit routes; restrictive measures are a last resort.",
    "Confidentiality can be breached to prevent serious harm to others; document the reasoning.",
  ],
  mechanism: [
    {
      id: "control",
      kind: "trigger",
      label: "Anger normally regulated by judgement, empathy and impulse control",
      why: {
        beginner: "Feeling angry is normal; most people stop themselves acting on it.",
        student: "Prefrontal control, accurate interpretation of others' intentions and social learning keep threat responses from becoming violence.",
      },
      claims: ["PSP-THO-010"],
    },
    {
      id: "psychosis",
      kind: "process",
      label: "Psychosis or mania distorts perceived threat (delusions, command voices)",
      from: [{ id: "control", verb: "is overridden by", type: "causes" }],
      uncertain: true,
      predict: "Which psychotic symptoms most raise concern about violence toward a specific person?",
      why: {
        beginner: "Some illnesses make a person believe others are out to harm them, or hear voices telling them to act.",
        student: "Persecutory delusions, feeling controlled, command hallucinations and grandiose irritability in mania can lead to perceived self-defence; risk rises with non-adherence, substance use and lack of insight.",
      },
      claims: ["PSP-THO-010"],
    },
    {
      id: "substance",
      kind: "process",
      label: "Intoxication or withdrawal removes inhibition (alcohol, stimulants)",
      from: [{ id: "control", verb: "is weakened by", type: "causes" }],
      why: {
        beginner: "Alcohol and some drugs make people more impulsive and quick to anger.",
        student: "Alcohol, stimulants and some novel psychoactive substances disinhibit and provoke paranoia; withdrawal states cause irritability and confusion. Substance misuse multiplies risk in mental illness.",
      },
      claims: ["PSP-THO-010"],
    },
    {
      id: "organic",
      kind: "process",
      label: "Delirium, head injury or dementia impair judgement",
      from: [{ id: "control", verb: "is weakened by", type: "causes" }],
      why: {
        beginner: "Confusion from illness, a brain injury or dementia can make a person frightened and aggressive.",
        student: "Delirium causes misperception and fear; frontal injury and frontotemporal dementia cause disinhibition; hypoglycaemia, hypoxia and post-ictal states can present as aggression.",
      },
      claims: ["PSP-THO-010"],
    },
    {
      id: "personality",
      kind: "process",
      label: "Personality factors and situational anger (grievance, domestic conflict)",
      from: [{ id: "control", verb: "is weakened by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Some people have long-standing difficulty controlling anger, or face a crisis such as a relationship breakdown.",
        student: "Antisocial and emotionally unstable personality traits, a history of violence, grievance toward a particular person, domestic conflict and recent loss can drive threats without major mental illness.",
      },
      claims: ["PSP-THO-010"],
    },
    {
      id: "threat",
      kind: "symptom",
      label: "Thoughts or threats of harm toward a person or group",
      from: [
        { id: "psychosis", verb: "leads to", type: "causes" },
        { id: "substance", verb: "leads to", type: "causes" },
        { id: "organic", verb: "leads to", type: "causes" },
        { id: "personality", verb: "leads to", type: "causes" },
      ],
      why: {
        beginner: "The person talks about, or shows, wanting to hurt someone.",
        student: "Assess specificity of target, intent, planning, access to means (asked about in general terms), rehearsal, previous violence, and protective factors. Agitation, pacing, raised voice and staring may precede violence.",
      },
      claims: ["PSP-THO-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Glucose, bloods and drug screen look for physical causes",
      from: [{ id: "organic", verb: "is detected by", type: "reveals" }],
      why: {
        beginner: "Simple tests check for low sugar, infection, drugs and other medical causes.",
        student: "Capillary glucose, oxygen saturation, bloods for infection and metabolic disturbance, breath or blood alcohol, urine drug screen; neuroimaging after head injury or with focal signs.",
      },
      claims: ["PSP-THO-020"],
    },
    {
      id: "violence",
      kind: "complication",
      label: "Violence, injury, criminal justice involvement, harm to children",
      from: [{ id: "threat", verb: "can lead to", type: "risk" }],
      why: {
        beginner: "If not managed, someone can get hurt, and the person may end up in trouble with the law.",
        student: "Injury to the target, staff or the person themselves; criminal proceedings; children exposed to violence or at direct risk need safeguarding.",
      },
      claims: ["PSP-THO-010"],
    },
  ],
  mindMap: [
    { label: "Psychiatric", items: ["Schizophrenia and other psychoses", "Mania", "Personality disorder", "Paranoid jealousy (delusional)"] },
    { label: "Substances", items: ["Alcohol intoxication", "Stimulants", "Withdrawal states", "Novel psychoactive substances"] },
    { label: "Organic", items: ["Delirium", "Head injury", "Dementia", "Hypoglycaemia", "Post-ictal state"] },
    { label: "Situational", items: ["Domestic conflict", "Grievance", "Recent loss", "Feeling threatened"] },
    { label: "Red flags", items: ["Named target", "Intent or planning", "Command hallucinations", "Past violence", "Substance misuse", "Children at risk"] },
    { label: "Key steps", items: ["Personal safety", "De-escalation", "Glucose and drug screen", "Mental state examination", "Information sharing", "Safeguarding referral"] },
  ],
  presentation: {
    symptoms: [
      { text: "Beliefs of being persecuted; voices instructing harm", node: "psychosis", presents: ["delusions", "hallucinations"] },
      { text: "Elevated or irritable mood, little sleep", node: "psychosis", presents: ["altered-mood", "pressure-of-speech"] },
      { text: "Recent alcohol or drug use", node: "substance", presents: ["substance-misuse"] },
      { text: "Confusion, recent head injury or memory problems", node: "organic", presents: ["confusion-acute-and-chronic", "head-injury"] },
      { text: "Threats toward a partner, family member or named person", node: "personality", presents: ["domestic-abuse"] },
    ],
    signs: [
      { text: "Agitation, pacing, raised voice, clenched fists", node: "threat", presents: ["agitation"] },
      { text: "Signs of intoxication or withdrawal", node: "substance" },
      { text: "Inattention, fluctuating consciousness, focal signs", node: "organic" },
    ],
    labs: [
      { text: "Low glucose, raised inflammatory markers or electrolyte disturbance", node: "screen", claims: ["PSP-THO-020"] },
      { text: "Positive blood alcohol or urine drug screen", node: "screen", claims: ["PSP-THO-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Ensure safety, then history: target, intent, planning, access to means (in general terms), past violence, substance use; collateral and records",
        shows: {
          beginner: "Finds out who might be at risk and how serious the threat is.",
          student: "Specificity, persistence and intent of thoughts; previous violence and its triggers; protective factors; children or adults at risk.",
        },
        node: "threat",
        claims: ["PSP-THO-020"],
      },
      { test: "Capillary glucose, observations, bloods, alcohol level and urine drug screen", shows: "Hypoglycaemia, hypoxia, infection, metabolic causes, intoxication.", node: "screen", claims: ["PSP-THO-020"] },
    ],
    confirmatory: [
      { test: "Mental state examination and cognitive assessment", shows: "Delusions, hallucinations, mood state, insight and confusion.", node: "psychosis", claims: ["PSP-THO-020"] },
      { test: "Neuroimaging after head injury or with focal neurological signs", shows: "Structural brain injury or other organic cause.", node: "organic", claims: ["PSP-THO-020"] },
    ],
    definitive: [
      { test: "Specialist psychiatric risk assessment using structured professional judgement, with forensic input where needed", shows: "A formulation of why and when risk rises, and a management plan.", node: "threat", claims: ["PSP-THO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Personal and public safety: do not assess alone, keep a clear exit, call security or police if violence is imminent", claims: ["PSP-THO-020"] },
      { action: "Verbal de-escalation in a quiet space; treat physical causes (glucose, hypoxia, withdrawal)", claims: ["PSP-THO-001", "PSP-THO-020"] },
    ],
    firstLine: [
      { action: "Offer oral medication if de-escalation fails; restraint and rapid tranquillisation only as a last resort by trained staff, with monitoring", claims: ["PSP-THO-001", "PSP-THO-020"] },
      { action: "Urgent psychiatric assessment; Mental Health Act assessment if a mental disorder drives the risk and the person refuses care", claims: ["PSP-THO-020"] },
    ],
    definitive: [
      { action: "Treat the cause: antipsychotic for psychosis, treatment of mania, substance misuse services, treatment of delirium; anger management or psychological work where appropriate", claims: ["PSP-THO-020"] },
      { action: "Share information without consent where necessary to protect others from serious harm, proportionately and with senior advice; document the decision", claims: ["PSP-THO-020"] },
    ],
    escalation: [
      { action: "Police for an imminent threat to an identifiable person; child or adult safeguarding referral; forensic mental health services for persistent serious risk", claims: ["PSP-THO-020"] },
    ],
  },
  reasoning: [
    { answer: "Anger is regulated by judgement, empathy, accurate perception of others and impulse control." },
    { answer: "Psychosis, mania, substances, organic brain disturbance or personality and situational factors override that control." },
    { answer: "Thoughts or threats of harm toward others emerge, with a risk of violence and of harm to the person and to children." },
    { answer: "Statements of intent, agitation and hostility, often reported by family, police or staff." },
    { answer: "Common: intoxication, personality and situational anger, psychosis relapse. Dangerous to miss: delirium, hypoglycaemia, head injury. Also mania, dementia and domestic abuse." },
    { answer: "A named target, intent or planning, command hallucinations, past violence, substance misuse, children at risk." },
    { answer: "Make safe, de-escalate, exclude physical causes, treat the driver, and share information when others are at serious risk." },
    { answer: "Imminence and specificity of the threat, presence of a treatable mental disorder, capacity and willingness to engage, and who else is at risk." },
  ],
  twist: {
    change: "The man is instead 74, newly agitated and hitting out at staff on a medical ward two days after surgery, and is disorientated and drowsy at times.",
    consequence: "Delirium now drives the aggression. Treat the cause (infection, pain, retention, drugs, hypoxia), use calm reorientation and familiar people, and avoid sedation unless needed for safety.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how persecutory delusions combined with alcohol use might lead a person with schizophrenia to threaten a neighbour.",
      prompt: "How might the person interpret their own threats?",
      keyPoints: ["Persecutory delusion creates perceived threat", "Person may see violence as self-defence", "Command hallucinations add pressure", "Alcohol lowers inhibition and increases paranoia", "Non-adherence and poor insight raise risk"],
      model: "A persecutory delusion makes the neighbour appear to be a real threat, so the person may see harming them as self-defence. Command hallucinations can add pressure to act. Alcohol lowers inhibition and worsens paranoia, while stopping medication and poor insight allow symptoms to intensify.",
      rule: "Feeling threatened plus disinhibition: risk rises.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old man with type 1 diabetes becomes suddenly aggressive and threatening in a GP waiting room. He is sweaty and confused.",
      prompt: "What is the most dangerous treatable cause to check first?",
      keyPoints: ["Known insulin treatment", "Sudden aggression with sweating and confusion", "Hypoglycaemia", "Check capillary glucose", "Treat promptly"],
      model: "Hypoglycaemia. Check a capillary glucose and treat it; aggression and confusion should resolve as glucose returns to normal.",
      answerLabel: "Hypoglycaemia",
      rule: "Sudden aggression: check the glucose.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 35-year-old man is convinced his wife is having an affair despite no evidence. He follows her, checks her phone and has threatened to hurt the man he believes is involved. There are no other psychotic symptoms.",
      lead: "Which condition is most likely?",
      options: [
        { text: "Delusional (morbid) jealousy", why: "Correct. A fixed false belief of infidelity with checking behaviour; associated with violence toward the partner or perceived rival." },
        { text: "Normal jealousy", why: "Normal jealousy is responsive to evidence and not fixed.", errorType: "threshold" },
        { text: "Obsessive-compulsive disorder", why: "Obsessional doubts are recognised as unreasonable; the belief here is held with delusional certainty.", errorType: "discrimination" },
        { text: "Mania", why: "No elevated mood, reduced sleep or pressure of speech.", errorType: "reading" },
        { text: "Delirium", why: "No confusion or fluctuating consciousness.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Delusional jealousy carries a recognised risk of violence; assess risk to the partner and others and consider safeguarding.",
      rule: "Fixed belief of infidelity plus threats: morbid jealousy.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old man is brought in agitated and threatening staff. He is sweating and tremulous. History is not yet available.",
      lead: "What is the first investigation?",
      options: [
        { text: "Capillary blood glucose", why: "Correct. Quick, safe and identifies hypoglycaemia, an immediately reversible cause." },
        { text: "CT head", why: "May be needed but not before a quick bedside check, and he is not yet safe to scan.", errorType: "sequencing" },
        { text: "Urine drug screen", why: "Useful but slower and does not change immediate treatment.", errorType: "sequencing" },
        { text: "Formal risk assessment tool", why: "Does not exclude a physical cause; safety and glucose come first.", errorType: "application" },
        { text: "EEG", why: "Not a first-line test in agitation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "In acute agitation, exclude hypoglycaemia and hypoxia at the bedside before attributing behaviour to mental illness or intoxication.",
      rule: "Agitated: glucose before guesses.",
    },
    q5: {
      kind: "management",
      stem: "During a clinic review, a 30-year-old man with schizophrenia says he plans to harm his former partner this weekend because she is poisoning him. He refuses admission and leaves.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Inform the police and the crisis team, and arrange a Mental Health Act assessment, documenting the decision to share information", why: "Correct. A specific, imminent threat to an identifiable person justifies disclosure and urgent action." },
        { text: "Keep it confidential and review in 4 weeks", why: "Confidentiality can be breached to prevent serious harm; delay is unsafe.", errorType: "knowledge" },
        { text: "Increase his antipsychotic and wait for the next appointment", why: "Does not address an imminent risk to another person.", errorType: "sequencing" },
        { text: "Write to his GP only", why: "Too slow for an imminent threat.", errorType: "threshold" },
        { text: "Discharge him from the service", why: "Abandons care when risk is highest.", errorType: "application" },
      ],
      correct: 0,
      explanation: "When there is a serious, specific risk to an identifiable person, share information with those who can protect them, seek urgent assessment and record your reasoning.",
      rule: "Named victim, imminent threat: share and act now.",
      safetyCritical: true,
    },
  },
  levels: {
    "Anger normally regulated by judgement, empathy and impulse control": { beginner: "Most people control anger" },
    "Psychosis or mania distorts perceived threat (delusions, command voices)": { beginner: "Illness makes others seem a threat" },
    "Intoxication or withdrawal removes inhibition (alcohol, stimulants)": { beginner: "Alcohol and drugs remove the brakes" },
    "Delirium, head injury or dementia impair judgement": { beginner: "Confusion or brain injury" },
    "Personality factors and situational anger (grievance, domestic conflict)": { beginner: "Long-standing anger or a crisis" },
    "Thoughts or threats of harm toward a person or group": { beginner: "Wanting to hurt someone" },
    "Glucose, bloods and drug screen look for physical causes": { beginner: "Tests for medical causes" },
    "Violence, injury, criminal justice involvement, harm to children": { beginner: "Someone could get hurt" },
  },
  enquiry: {
    opening: "People with severe mental illness are more often victims of violence than perpetrators, yet a small subgroup is at raised risk of harming others.",
    questions: [
      {
        question: "How much of the link between psychosis and violence is explained by substance misuse?",
        status: "debated",
        answer: {
          beginner: "Part of the extra risk seen in some people with psychosis seems to come from alcohol and drugs, but not all of it.",
          student: "Population studies find that substance misuse greatly increases the risk of violence in psychosis, and that risk without substance misuse is much lower; specific symptoms such as persecutory delusions with anger also contribute.",
          advanced: "Estimates vary with the population, definition of violence and adjustment for confounders such as deprivation and prior offending; how far treatment of psychosis alone reduces violence is uncertain.",
        },
        discriminate: "In cohorts with repeated measurements, does violence risk track active symptoms or substance use more closely over time within the same person?",
        limits: "Violence is under-recorded, and samples drawn from services or prisons are not representative.",
        claims: ["PSP-THO-010"],
      },
    ],
  },
  sources: [S.ng10, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-THO-010", text: "Regulation of anger and aggression; reactive and instrumental aggression; contribution of psychosis (persecutory delusions, command hallucinations), mania, intoxication and withdrawal, delirium, head injury, dementia, hypoglycaemia, personality factors and situational anger; past violence and substance misuse as predictors; consequences of violence; delusional jealousy; people with mental illness more often victims than perpetrators; the debated role of substance misuse in the psychosis and violence link. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-THO-001", text: "De-escalation: one staff member leads communication, assesses safety and negotiates non-confrontationally, using a designated calm area (not a seclusion room). P.r.n. medicines are tailored, never routine on admission, with a specified maximum daily dose and interval. Rapid tranquillisation in adults: intramuscular lorazepam alone, or intramuscular haloperidol with intramuscular promethazine; use lorazepam if information is lacking, the person is antipsychotic-naive, or there is cardiovascular disease, a prolonged QT or no ECG. Prescribe a single dose and review its effect before repeating. Afterwards monitor pulse, blood pressure, respiratory rate, temperature, hydration and consciousness at least hourly, and every 15 minutes if the person seems asleep or sedated, has taken drugs or alcohol, has a physical health problem, was harmed by restraint, or the BNF maximum was exceeded.", source: "nice-ng10", locator: "Recommendations 1.3.10, 1.3.18 to 1.3.20 and 1.4.37 to 1.4.45", review: "unreviewed" },
    { id: "PSP-THO-020", text: "Personal and staff safety; history of target, intent, planning, means in general terms and past violence with collateral; glucose, observations, bloods, alcohol and drug screens; mental state and cognitive examination; neuroimaging when indicated; structured professional judgement; de-escalation, oral medication, and restraint or rapid tranquillisation as a last resort with monitoring; urgent psychiatric and Mental Health Act assessment; treating the cause; proportionate information sharing without consent to prevent serious harm, with documentation; police, safeguarding and forensic referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
