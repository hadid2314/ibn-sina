import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Substance use disorder (harmful use and dependence), with alcohol and opioids as the worked examples.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; management has not yet been
 * checked against NICE or other UK guidance.
 */
export const substanceUseDisorder: TopicPage = {
  slug: "substance-use-disorder",
  vignette: {
    text:
      "A 46-year-old delivery driver asks for something to help him sleep. On questioning he drinks from the moment he wakes, because without it his hands shake, he sweats and he feels sick. Over five years he has needed more to get the same effect. He has twice tried to stop and lasted two days, has given up football and has had a written warning at work. His father drank heavily. His gamma-glutamyl transferase is raised and his red cells are large.",
    question: "Which features show that this is dependence and not just heavy drinking, and why would it be dangerous for him simply to stop tomorrow?",
    reveal:
      "Alcohol dependence. He has tolerance, withdrawal symptoms relieved by drinking, a strong compulsion, loss of control, neglect of other interests and continued use despite harm. His brain has adapted to the constant presence of alcohol, so stopping suddenly risks withdrawal seizures and delirium tremens. He needs planned, medically assisted withdrawal with a reducing benzodiazepine regimen and thiamine, followed by psychosocial treatment and relapse prevention. He must also be told about driving and the DVLA.",
  },
  summary: {
    beginner:
      "A substance use disorder is when someone keeps using alcohol or a drug even though it is harming their health, work or relationships, and finds it very hard to stop. The body and brain get used to the substance, so more is needed for the same effect and stopping causes unpleasant or dangerous withdrawal. It is a health condition, not a weakness, and treatment combines safe withdrawal, talking therapies, medicines for some substances and support to rebuild daily life.",
    student:
      "Harmful use is a pattern of use causing physical or mental damage. Dependence is defined by three or more of the following in the past year: a strong compulsion to use, impaired control, physiological withdrawal, tolerance, neglect of other interests, and persistence despite harm. Screen with the AUDIT questionnaire for alcohol and ask about every substance, including prescribed and over-the-counter medicines. Alcohol: low-risk drinking is no more than 14 units a week; dependent drinkers need assisted withdrawal with a benzodiazepine such as chlordiazepoxide and thiamine to prevent Wernicke's encephalopathy; relapse prevention with acamprosate, naltrexone or disulfiram alongside psychosocial treatment. Opioids: substitution with methadone or buprenorphine, take-home naloxone, and testing and vaccination for blood-borne viruses. Motivational interviewing, harm reduction and treatment of co-existing mental illness apply to all.",
    advanced:
      "The reward-deficit model (repeated dopamine surges, then down-regulated reward and up-regulated stress systems, with weakened prefrontal control) explains tolerance, withdrawal and craving, but most people who use addictive substances never become dependent and many recover without treatment. Social environment, availability, trauma and alternative rewards are therefore as causally important as pharmacology, and the brain-disease framing remains contested.",
  },
  normal: {
    beginner: "The brain has a reward system that makes food, company and achievement feel good and worth repeating. A separate control system weighs up consequences and can say no.",
    student: "Natural rewards release dopamine from ventral tegmental area neurons into the nucleus accumbens (the mesolimbic pathway), reinforcing behaviour. The prefrontal cortex exerts inhibitory control, and GABA and glutamate balance inhibition and excitation.",
    advanced: "Dopamine signals reward prediction and salience more than pleasure itself; opioid and endocannabinoid systems mediate much of the hedonic response.",
  },
  keyPoints: [
    "Dependence: compulsion, loss of control, withdrawal, tolerance, neglect of other interests, persistence despite harm.",
    "Never advise a dependent drinker to stop suddenly without support: risk of seizures and delirium tremens.",
    "Give thiamine before glucose in anyone at risk of Wernicke's encephalopathy.",
    "Opioid dependence: methadone or buprenorphine substitution, plus take-home naloxone.",
    "Tolerance falls quickly during abstinence, so relapse carries a high risk of overdose.",
    "Ask about driving, children at home, mental health and suicide risk.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: family history, childhood adversity, mental illness, availability",
      why: { beginner: "Addiction runs in families and is more common after a difficult childhood, with mental health problems and where the substance is cheap and easy to get.", student: "Substantial heritability, adverse childhood experiences, early age of first use, co-existing depression, anxiety, ADHD or psychosis, deprivation, and availability and price." },
      claims: ["PSY-SUD-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: stress, peers, pain, self-medication",
      why: { beginner: "Use often begins or escalates with friends who use, at times of stress or loss, or to cope with pain, anxiety or poor sleep.", student: "Peer use, life events, trauma, chronic pain with prescribed opioids or gabapentinoids, and use to relieve psychiatric symptoms." },
      claims: ["PSY-SUD-010"],
    },
    {
      id: "reward",
      kind: "process",
      label: "Repeated dopamine surges in the reward pathway",
      from: [{ id: "predisposing", verb: "increases sensitivity to", type: "risk" }, { id: "precipitating", verb: "leads to repeated use and", type: "causes" }],
      why: { beginner: "Addictive substances switch on the reward system far more strongly than everyday pleasures, so the brain learns to want them.", student: "All addictive substances directly or indirectly increase dopamine in the nucleus accumbens (positive reinforcement), and cues associated with use acquire incentive salience." },
      claims: ["PSY-SUD-010"],
    },
    {
      id: "adaptation",
      kind: "process",
      label: "Neuroadaptation: tolerance and a withdrawal state",
      from: [{ id: "reward", verb: "with continued exposure causes", type: "causes" }],
      predict: "Alcohol enhances GABA and inhibits glutamate. If the brain adapts to this and alcohol is then removed, which way does the balance tip?",
      why: { beginner: "The brain turns its own systems down to balance the substance. More is then needed for the same effect, and without it the brain is left overexcited or flat.", student: "Alcohol: down-regulated GABA-A function and up-regulated NMDA glutamate receptors, giving hyperexcitability on cessation. Opioids: receptor desensitisation and noradrenergic rebound. Reward thresholds rise and stress systems are recruited." },
      claims: ["PSY-SUD-010"],
    },
    {
      id: "withdrawal",
      kind: "symptom",
      label: "Craving and withdrawal symptoms",
      from: [{ id: "adaptation", verb: "on stopping produces", type: "causes" }],
      why: { beginner: "Shaking, sweating, sickness, anxiety and a powerful urge to use, which ease as soon as the substance is taken again.", student: "Alcohol: tremor, sweating, nausea, anxiety and insomnia within hours; seizures early; delirium tremens typically at 48 to 72 hours. Opioids: yawning, lacrimation, dilated pupils, gooseflesh, cramps, diarrhoea; very unpleasant but rarely dangerous." },
      claims: ["PSY-SUD-010"],
    },
    {
      id: "compulsion",
      kind: "process",
      label: "Perpetuating: relief use, cues, weakened control, shrinking life",
      from: [{ id: "withdrawal", verb: "is relieved by use, which reinforces", type: "worsens" }, { id: "reward", verb: "with cue learning drives", type: "causes" }],
      uncertain: true,
      why: { beginner: "Using now mainly stops the person feeling bad. Places, people and moods linked with use set off craving, and work, friends and hobbies fall away, leaving little else.", student: "Negative reinforcement, conditioned cues, impaired prefrontal inhibitory control, loss of alternative rewards, stigma and unresolved trauma maintain use. How far reduced control reflects fixed brain change as opposed to context and choice is debated." },
      claims: ["PSY-SUD-010"],
    },
    {
      id: "markers",
      kind: "lab",
      label: "Raised GGT and MCV; positive screening questionnaire or drug screen",
      from: [{ id: "compulsion", verb: "over time is shown by", type: "reveals" }],
      why: { beginner: "Questionnaires, blood tests and urine tests help to show the pattern of use and any damage.", student: "AUDIT identifies hazardous, harmful and dependent drinking. Raised gamma-glutamyl transferase, macrocytosis and AST higher than ALT support heavy alcohol use; urine or oral fluid testing confirms recent drug use before substitution treatment." },
      claims: ["PSY-SUD-020"],
    },
    {
      id: "physical",
      kind: "complication",
      label: "Physical harm: liver disease, Wernicke's encephalopathy, infection, overdose",
      from: [{ id: "compulsion", verb: "leads to", type: "risk" }, { id: "withdrawal", verb: "when severe causes", type: "risk" }],
      why: { beginner: "Long-term use damages the liver, brain and heart, injecting spreads infections, and both withdrawal and overdose can kill.", student: "Alcohol: liver disease, pancreatitis, cardiomyopathy, cancers, thiamine deficiency (Wernicke's triad of confusion, ataxia and ophthalmoplegia; Korsakoff syndrome), withdrawal seizures and delirium tremens. Injecting: hepatitis B and C, HIV, endocarditis, abscesses. Opioids: respiratory depression." },
      claims: ["PSY-SUD-010"],
    },
    {
      id: "psychosocial",
      kind: "complication",
      label: "Depression, suicide, family harm, loss of work and housing",
      from: [{ id: "compulsion", verb: "leads to", type: "risk" }],
      why: { beginner: "Mood suffers, relationships and jobs are lost, children can be affected, and the risk of suicide is raised.", student: "Substance-induced and co-existing depression, anxiety and psychosis; markedly raised suicide risk; domestic abuse, child safeguarding concerns, offending, debt and homelessness." },
      claims: ["PSY-SUD-010"],
    },
  ],
  mindMap: [
    { label: "Dependence features", items: ["Compulsion", "Impaired control", "Withdrawal", "Tolerance", "Neglect of other interests", "Persistence despite harm"] },
    { label: "Alcohol withdrawal", items: ["Tremor and sweating", "Seizures", "Delirium tremens", "Chlordiazepoxide", "Thiamine"] },
    { label: "Relapse prevention", items: ["Acamprosate", "Naltrexone", "Disulfiram", "Mutual aid groups", "Psychological therapy"] },
    { label: "Opioids", items: ["Methadone", "Buprenorphine", "Take-home naloxone", "Needle and syringe programmes", "Blood-borne virus testing"] },
    { label: "Approach", items: ["Motivational interviewing", "Stages of change", "Harm reduction", "Treat co-existing mental illness", "Safeguarding"] },
  ],
  presentation: {
    symptoms: [
      { text: "Craving and difficulty controlling use", node: "compulsion", presents: ["addiction", "substance-misuse"] },
      { text: "Morning shakes, sweating, nausea and anxiety relieved by use", node: "withdrawal", presents: ["tremor", "feeling-anxious"] },
      { text: "Needing more for the same effect", node: "adaptation" },
      { text: "Low mood, poor sleep, thoughts of suicide", node: "psychosocial", presents: ["altered-mood", "sleep-problems", "suicidal-thoughts"] },
      { text: "Problems at work, at home or with the law", node: "psychosocial" },
    ],
    signs: [
      { text: "Withdrawal: tremor, tachycardia, sweating, agitation; seizures; confusion and hallucinations in delirium tremens", node: "withdrawal", presents: ["fits-seizures", "confusion-acute-and-chronic", "hallucinations"] },
      { text: "Stigmata of chronic liver disease", node: "physical", presents: ["jaundice"] },
      { text: "Injection sites; pinpoint pupils and slow breathing in opioid toxicity", node: "physical", presents: ["overdose", "decreased-loss-of-consciousness"] },
      { text: "Self-neglect, poor nutrition, falls", node: "psychosocial", presents: ["self-neglect", "falls"] },
    ],
    labs: [
      { text: "Raised gamma-glutamyl transferase, macrocytosis, AST higher than ALT", node: "markers" },
      { text: "Positive urine drug screen", node: "markers" },
    ],
  },
  investigations: {
    initial: [
      { test: "Substance use history for every substance, with a screening questionnaire such as AUDIT for alcohol", shows: { beginner: "How much, how often, for how long, what happens on stopping and what harm it is causing.", student: "Quantity, frequency, route, features of dependence, previous withdrawal complications, mental state, risk, social circumstances, children at home and driving." }, node: "markers", claims: ["PSY-SUD-001", "PSY-SUD-020"] },
      { test: "Examination for withdrawal, intoxication, liver disease, injection-related problems and nutrition", shows: "Severity of withdrawal (scored with a scale such as CIWA-Ar for alcohol) and physical complications.", node: "withdrawal", claims: ["PSY-SUD-020"] },
    ],
    confirmatory: [
      { test: "Bloods: full blood count, liver function, clotting, urea and electrolytes, magnesium, glucose", shows: "Markers of heavy alcohol use, liver injury and electrolyte disturbance that worsens withdrawal.", node: "markers", claims: ["PSY-SUD-020"] },
      { test: "Urine or oral fluid drug testing", shows: "Confirms opioid use before substitution treatment is started.", node: "markers", claims: ["PSY-SUD-002", "PSY-SUD-020"] },
    ],
    definitive: [
      { test: "Blood-borne virus testing (hepatitis B, hepatitis C, HIV) and assessment for liver fibrosis where indicated", shows: "Finds treatable complications of injecting and of long-term alcohol use.", node: "physical", claims: ["PSY-SUD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Opioid toxicity with respiratory depression: support the airway and breathing and give naloxone", claims: ["PSY-SUD-020"] },
      { action: "Alcohol withdrawal: a benzodiazepine such as chlordiazepoxide in a reducing or symptom-triggered regimen; admit if there is a risk of seizures or delirium tremens; give parenteral thiamine to anyone at risk of Wernicke's encephalopathy, before any glucose", claims: ["PSY-SUD-001", "PSY-SUD-020"] },
    ],
    firstLine: [
      { action: "Brief advice and motivational interviewing matched to readiness to change; agree goals of abstinence or reduced harm", claims: ["PSY-SUD-001", "PSY-SUD-020"] },
      { action: "Refer to community alcohol and drug services for a planned, supported withdrawal; advise dependent drinkers not to stop suddenly without it", claims: ["PSY-SUD-001"] },
      { action: "Opioid dependence: substitution treatment with methadone or buprenorphine, started and supervised by specialist services, with take-home naloxone", claims: ["PSY-SUD-002", "PSY-SUD-020"] },
    ],
    definitive: [
      { action: "Relapse prevention after alcohol withdrawal: acamprosate or oral naltrexone with psychological therapy; disulfiram as an alternative; mutual aid groups and help with housing, work and family", claims: ["PSY-SUD-001"] },
      { action: "Harm reduction and health care: needle and syringe programmes, hepatitis B vaccination, blood-borne virus treatment, oral thiamine and nutrition, treatment of co-existing mental illness", claims: ["PSY-SUD-020"] },
    ],
    escalation: [
      { action: "Inpatient or residential detoxification for severe dependence, previous withdrawal seizures or delirium tremens, significant physical or psychiatric illness, pregnancy or lack of support at home", claims: ["PSY-SUD-001", "PSY-SUD-020"] },
      { action: "Act on safeguarding concerns for children and adults at risk, and advise on driving and the duty to inform the DVLA", claims: ["PSY-SUD-020"] },
    ],
  },
  reasoning: [
    { answer: "The reward pathway reinforces useful behaviour and the prefrontal cortex keeps it in check." },
    { answer: "Repeated substance use overstimulates reward and the brain adapts, producing tolerance, withdrawal and craving." },
    { answer: "Use becomes compulsive and narrows life, with physical damage, psychiatric illness and social harm." },
    { answer: "Often indirectly: insomnia, low mood, injuries, abnormal liver tests, a withdrawal seizure or problems at work or home." },
    { answer: "Hazardous or harmful use without dependence, primary depression or anxiety, and other causes of tremor, confusion or seizures such as hypoglycaemia, sepsis or head injury." },
    { answer: "Seizures, delirium tremens, signs of Wernicke's encephalopathy, opioid respiratory depression, suicidal thoughts and children at risk." },
    { answer: "Make withdrawal safe, then address the reasons for use and prevent relapse with psychosocial treatment, medicines and harm reduction." },
    { answer: "Dependence as opposed to harmful use decides the need for assisted withdrawal; the substance decides the medicines; readiness to change decides the first conversation." },
  ],
  twist: {
    change: "The same man is admitted for a fractured ankle. On his third day in hospital he becomes agitated, disorientated, sweaty and tremulous, and sees insects on the bed.",
    consequence: "This is delirium tremens from unplanned alcohol withdrawal, a medical emergency: he needs benzodiazepine treatment, parenteral thiamine, correction of fluids and electrolytes and close monitoring, with other causes of delirium excluded.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person who is dependent on alcohol can have a seizure after stopping suddenly.",
      prompt: "Describe the adaptation and what happens when alcohol is removed.",
      keyPoints: ["Alcohol enhances GABA-A inhibition and inhibits NMDA glutamate receptors", "Chronic use: GABA function down-regulated, NMDA receptors up-regulated", "Removal leaves unopposed excitation", "Tremor, autonomic overactivity, seizures, delirium tremens"],
      model: "Alcohol increases inhibition through GABA-A receptors and reduces excitation through NMDA receptors. With chronic exposure the brain compensates by reducing GABA function and increasing glutamate receptors. When alcohol is suddenly withdrawn, excitation is unopposed, producing tremor, autonomic overactivity, seizures and, later, delirium tremens. Benzodiazepines replace the missing GABA effect and are then tapered.",
      rule: "Adapted brain, sudden removal, unopposed excitation.",
    },
    q2: {
      kind: "recognition",
      stem: "A malnourished man with alcohol dependence is confused and unsteady on his feet, and has nystagmus with limited eye movements.",
      prompt: "What is the diagnosis and the immediate treatment?",
      keyPoints: ["Confusion, ataxia, ophthalmoplegia", "Wernicke's encephalopathy from thiamine deficiency", "Urgent parenteral thiamine", "Before glucose; untreated leads to Korsakoff syndrome"],
      model: "Wernicke's encephalopathy. Give parenteral thiamine immediately, before any glucose, because untreated it progresses to irreversible Korsakoff syndrome or death. The full triad is often incomplete, so treat on suspicion.",
      answerLabel: "Wernicke's encephalopathy",
      rule: "Suspect it, give thiamine.",
    },
    q3: {
      kind: "management",
      stem: "A woman with alcohol dependence has completed assisted withdrawal and wants to stay abstinent. Her liver and renal function are normal and she is engaged with psychological support.",
      lead: "Which medicine is appropriate to reduce the risk of relapse?",
      options: [
        { text: "Acamprosate", why: "Correct. Used with psychosocial treatment to support abstinence; oral naltrexone is an alternative." },
        { text: "Chlordiazepoxide long term", why: "For withdrawal only; long-term use risks dependence.", errorType: "sequencing" },
        { text: "Methadone", why: "An opioid substitute, not a treatment for alcohol dependence.", errorType: "knowledge" },
        { text: "Naloxone", why: "Reverses opioid toxicity; not used for relapse prevention.", errorType: "discrimination" },
        { text: "Zopiclone", why: "A hypnotic with its own dependence risk.", errorType: "application" },
      ],
      correct: 0,
      explanation: "After withdrawal, acamprosate or naltrexone is offered with psychological therapy; disulfiram is an alternative for selected people.",
      rule: "Withdrawal first, then relapse prevention.",
    },
    q4: {
      kind: "management",
      stem: "A man is brought in drowsy with pinpoint pupils and a slow respiratory rate. A friend says he uses heroin.",
      lead: "After opening the airway and supporting breathing, what is the most appropriate treatment?",
      options: [
        { text: "Naloxone", why: "Correct. An opioid antagonist that reverses respiratory depression; its effect may wear off before the opioid's." },
        { text: "Flumazenil", why: "Reverses benzodiazepines, not opioids.", errorType: "discrimination" },
        { text: "Methadone", why: "An opioid agonist that would worsen respiratory depression.", errorType: "mechanism" },
        { text: "Chlordiazepoxide", why: "A sedative used in alcohol withdrawal; would deepen sedation.", errorType: "mechanism" },
        { text: "Thiamine", why: "Prevents Wernicke's encephalopathy; does not reverse opioids.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Coma, pinpoint pupils and respiratory depression indicate opioid toxicity; naloxone is given and the patient observed because toxicity can return.",
      rule: "Pinpoint pupils and slow breathing: naloxone.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature best distinguishes alcohol dependence from harmful drinking without dependence?",
      lead: "Choose one.",
      options: [
        { text: "Morning tremor and sweating relieved by a drink", why: "Correct. Withdrawal relieved by use is a core feature of dependence." },
        { text: "Raised gamma-glutamyl transferase", why: "Indicates heavy use or liver injury, not dependence.", errorType: "discrimination" },
        { text: "Drinking more than 14 units a week", why: "Exceeds low-risk guidance but does not define dependence.", errorType: "threshold" },
        { text: "A drink-driving conviction", why: "Shows harm, not necessarily dependence.", errorType: "discrimination" },
        { text: "Hangovers at weekends", why: "Follows binge drinking; not a withdrawal syndrome of dependence.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Dependence is defined by compulsion, impaired control, withdrawal, tolerance, neglect of other interests and persistence despite harm.",
      rule: "Withdrawal and relief drinking mean dependence.",
    },
  },
  levels: {
    "Predisposing: family history, childhood adversity, mental illness, availability": { beginner: "A higher starting risk" },
    "Precipitating: stress, peers, pain, self-medication": { beginner: "Stress, friends or pain start it" },
    "Repeated dopamine surges in the reward pathway": { beginner: "The reward system is overstimulated" },
    "Neuroadaptation: tolerance and a withdrawal state": { beginner: "The brain adapts and needs more" },
    "Craving and withdrawal symptoms": { beginner: "Feeling ill without it" },
    "Perpetuating: relief use, cues, weakened control, shrinking life": { beginner: "Using to feel normal" },
    "Raised GGT and MCV; positive screening questionnaire or drug screen": { beginner: "Tests show heavy use" },
    "Physical harm: liver disease, Wernicke's encephalopathy, infection, overdose": { beginner: "Damage to the body" },
    "Depression, suicide, family harm, loss of work and housing": { beginner: "Damage to mood and daily life" },
  },
  enquiry: {
    opening: "Most people who drink alcohol or try a drug never become dependent, and many who do become dependent recover without formal treatment.",
    questions: [
      {
        question: "Is addiction best understood as a chronic brain disease?",
        status: "debated",
        answer: {
          beginner: "Addictive substances do change the brain, which helps to explain craving and relapse. But a person's surroundings, stresses, relationships and opportunities also strongly affect who becomes dependent and who recovers, so the brain is only part of the story.",
          student: "The brain-disease model points to measurable changes in reward, stress and control circuits and has helped to reduce blame and justify medical treatment. Critics note that dependence often remits, especially when life circumstances change, that use remains sensitive to incentives, and that imaging differences are group averages which overlap with those of people without dependence.",
          advanced: "A middle position treats addiction as a disorder of learning and choice under constraint, with neurobiological, developmental and social causes that interact. This matters for policy: a purely biological model favours medicines, while social and contingency-based interventions also have good evidence.",
        },
        discriminate: "Do changes in a person's environment and available alternatives predict recovery better than measures of brain change do?",
        limits: "Imaging studies are cross-sectional and cannot separate cause from consequence of use; people in treatment are not typical of all who use.",
        claims: ["PSY-SUD-010"],
      },
    ],
  },
  sources: [S.cg52, S.cg115, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-SUD-010", text: "Definitions of harmful use and dependence, risk factors, the mesolimbic reward pathway, neuroadaptation with tolerance and withdrawal including GABA and glutamate changes in alcohol dependence, timing and features of alcohol and opioid withdrawal, factors that maintain use, physical complications including Wernicke's encephalopathy and blood-borne viruses, psychosocial harms, and the debate over the brain-disease model. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-SUD-001", text: "NICE CG115: use AUDIT to identify harmful drinking and dependence, with a comprehensive assessment if the AUDIT score is above 15; SADQ for severity and CIWA-Ar for withdrawal. Offer community-based assisted withdrawal to people drinking more than 15 units a day or scoring 20 or more on AUDIT; consider inpatient or residential withdrawal if they drink more than 30 units a day, score above 30 on SADQ, or have a history of epilepsy, withdrawal seizures or delirium tremens. Use a fixed-dose regimen reducing to zero over 7 to 10 days in the community, preferably chlordiazepoxide or diazepam, dispensing no more than 2 days of medicine at a time; do not offer clomethiazole in the community; consider lorazepam if there is liver impairment. After withdrawal, offer acamprosate or oral naltrexone with a psychological intervention; consider disulfiram as an alternative.", source: "nice-cg115", locator: "Recommendations 1.2 and 1.3", review: "unreviewed" },
    { id: "PSY-SUD-002", text: "NICE CG52: confirm opioid use with urinalysis at assessment. Offer methadone or buprenorphine as first-line treatment for opioid detoxification; consider lofexidine for some people; do not routinely use clonidine or dihydrocodeine, and do not offer ultra-rapid detoxification. Detoxification normally lasts up to 4 weeks as an inpatient and up to 12 weeks in the community.", source: "nice-cg52", locator: "Recommendations 1.2 and 1.3", review: "unreviewed" },
    { id: "PSY-SUD-020", text: "Wider bloods and drug testing, the low-risk drinking limit of 14 units a week, thiamine before glucose, naloxone for opioid toxicity and as take-home supply, harm reduction and blood-borne virus care, safeguarding and DVLA advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
