import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Substance misuse: how drugs act on the brain's reward system to produce harmful use and dependence, the main
 * substances (alcohol, opioids, stimulants, cannabis, prescribed and other drugs), recognition of intoxication and
 * withdrawal, and the first steps in assessment, harm reduction and referral. Teaching draft, not clinically reviewed.
 * Assessment and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const substanceMisuse: TopicPage = {
  slug: "substance-misuse",
  vignette: {
    text:
      "A 46-year-old man is admitted with a fractured wrist after a fall. On the second day on the ward he is sweating, tremulous and agitated, and says he can see insects on the wall. Heart rate 118 per minute, blood pressure 162/98 mmHg, temperature 37.9 °C. His partner says he has been drinking heavily every day for years and has not had a drink since admission. Blood tests show a raised mean cell volume and gamma-glutamyl transferase.",
    question: "What is happening, and what must be done first?",
    reveal:
      "Alcohol dependence with severe withdrawal, now with visual hallucinations and autonomic overactivity: delirium tremens is developing. Chronic alcohol enhances GABA inhibition and blocks glutamate; when drinking stops, the brain is left over-excited. This is a medical emergency: assess ABCDE, check glucose, give parenteral thiamine to prevent or treat Wernicke encephalopathy, and give a benzodiazepine by a symptom-triggered or fixed reducing regimen with close monitoring, escalating to senior and critical care help if he does not settle. Look for infection, head injury and electrolyte problems.",
  },
  summary: {
    beginner:
      "Substance misuse is using alcohol or drugs in a way that harms health, relationships or daily life. Some people become dependent: they crave the substance, need more for the same effect, and feel ill when they stop. Doctors ask about substance use in a non-judgemental way, look for harm and withdrawal, offer ways to reduce harm, and help people get specialist support.",
    student:
      "Distinguish hazardous use, harmful use and dependence (craving, impaired control, tolerance, withdrawal, salience over other activities, persistence despite harm). Common substances: alcohol, opioids, stimulants (cocaine, amfetamines), cannabis, benzodiazepines and other prescribed drugs, and novel psychoactive substances. Screen with AUDIT-C or AUDIT for alcohol; take a drug history (substance, route, amount, pattern, injecting, last use), assess physical, mental, social and safeguarding harms, and examine for intoxication and withdrawal. Management combines harm reduction (naloxone, safer injecting, blood-borne virus testing and vaccination), brief interventions and motivational interviewing, medically assisted withdrawal, opioid substitution treatment and referral to drug and alcohol services.",
    advanced:
      "Dependence shifts behaviour from goal-directed to habitual control, with stress systems driving negative reinforcement during withdrawal; this is why relapse risk outlasts withdrawal and why loss of tolerance after abstinence, for example after prison release or detoxification, makes overdose more likely. Co-occurring mental illness is common and each condition worsens the other, so services need to treat both rather than wait for one to resolve.",
  },
  normal: {
    beginner: "The brain rewards things that help us survive, like food and company, by releasing a chemical that makes us want to do them again.",
    student:
      "The mesolimbic dopamine pathway (ventral tegmental area to nucleus accumbens) signals reward and learning; prefrontal cortex weighs reward against consequences. Natural rewards cause moderate, short dopamine release.",
    advanced: "Dopamine encodes prediction error and incentive salience rather than pleasure itself; cues linked to past use come to trigger dopamine release and craving on their own.",
  },
  keyPoints: [
    "Ask everyone about alcohol and drugs, without judgement; screen alcohol with AUDIT-C.",
    "Dependence: craving, loss of control, tolerance, withdrawal, persistence despite harm.",
    "Alcohol withdrawal can cause seizures and delirium tremens; give thiamine before glucose-containing fluids when possible.",
    "Opioid overdose: pinpoint pupils, low respiratory rate, reduced consciousness; give naloxone.",
    "Offer harm reduction, blood-borne virus testing and referral; consider safeguarding of children.",
  ],
  mechanism: [
    {
      id: "reward",
      kind: "trigger",
      label: "Substances hijack the brain's dopamine reward pathway",
      why: {
        beginner: "Drugs and alcohol release much more of the brain's reward chemical than everyday pleasures do.",
        student: "Most misused substances increase dopamine in the nucleus accumbens directly or indirectly; repeated use with genetic, psychological and social vulnerability drives the move from use to dependence.",
      },
      claims: ["PSP-SUB-010"],
    },
    {
      id: "alcohol",
      kind: "process",
      label: "Alcohol enhances GABA and blocks glutamate; brain adapts (alcohol dependence)",
      from: [{ id: "reward", verb: "is driven by", type: "causes" }],
      predict: "Why does stopping alcohol suddenly cause tremor, seizures and hallucinations?",
      why: {
        beginner: "Alcohol calms the brain, so a heavy drinker's brain turns its own excitement up; when drinking stops, it is over-excited.",
        student: "Chronic use down-regulates GABA-A receptors and up-regulates NMDA glutamate receptors; abrupt cessation leaves unopposed excitation causing tremor, sweating, anxiety, seizures and delirium tremens.",
      },
      claims: ["PSP-SUB-010"],
    },
    {
      id: "opioid",
      kind: "process",
      label: "Opioids act on mu receptors; tolerance and withdrawal develop",
      from: [{ id: "reward", verb: "is driven by", type: "causes" }],
      why: {
        beginner: "Opioids such as heroin relieve pain and give a rush, but the body quickly needs more and feels ill without them.",
        student: "Mu-opioid agonism causes euphoria, miosis and respiratory depression. Withdrawal is unpleasant but rarely dangerous in itself: yawning, rhinorrhoea, dilated pupils, gooseflesh, cramps, diarrhoea, craving.",
      },
      claims: ["PSP-SUB-010"],
    },
    {
      id: "stimulant",
      kind: "process",
      label: "Stimulants and cannabis alter monoamines and cannabinoid signalling",
      from: [{ id: "reward", verb: "is driven by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Cocaine and amfetamines make the brain and heart race; cannabis changes mood and perception and can trigger psychosis in some people.",
        student: "Stimulants block reuptake or release dopamine and noradrenaline (agitation, hypertension, tachycardia, chest pain, psychosis). Cannabis acts on CB1 receptors; heavy use of high-potency cannabis is associated with psychosis, though causation is debated.",
      },
      claims: ["PSP-SUB-010"],
    },
    {
      id: "pattern",
      kind: "symptom",
      label: "Craving, loss of control and use despite harm",
      from: [
        { id: "alcohol", verb: "leads to", type: "causes" },
        { id: "opioid", verb: "leads to", type: "causes" },
        { id: "stimulant", verb: "leads to", type: "causes" },
      ],
      uncertain: true,
      why: {
        beginner: "The person keeps using even though it is causing problems, and finds it very hard to stop.",
        student: "Dependence features: compulsion, impaired control, tolerance, withdrawal, neglect of other activities, persistence despite harm. Social, occupational, legal and family consequences follow.",
      },
      claims: ["PSP-SUB-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised MCV and GGT, abnormal liver tests, positive drug screen",
      from: [
        { id: "alcohol", verb: "is suggested by", type: "reveals" },
        { id: "opioid", verb: "is supported by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests can show the effects of heavy drinking, and urine tests can show recent drug use.",
        student: "Macrocytosis, raised gamma-glutamyl transferase (GGT) and transaminases, low platelets with alcohol; urine drug screen supports history; test for hepatitis B and C and HIV in people who inject.",
      },
      claims: ["PSP-SUB-020"],
    },
    {
      id: "withdrawal",
      kind: "complication",
      label: "Withdrawal seizures, delirium tremens, Wernicke encephalopathy",
      from: [{ id: "alcohol", verb: "on stopping, can cause", type: "risk" }],
      why: {
        beginner: "Stopping heavy drinking suddenly can cause fits and severe confusion, and lack of a vitamin can damage the brain.",
        student: "Seizures usually occur within the first days; delirium tremens (confusion, hallucinations, autonomic instability) follows and can be fatal. Thiamine deficiency causes Wernicke encephalopathy (confusion, ataxia, eye movement abnormalities; often incomplete) and, untreated, Korsakoff syndrome.",
      },
      claims: ["PSP-SUB-010"],
    },
    {
      id: "overdose",
      kind: "complication",
      label: "Overdose, blood-borne viruses, liver disease, social harm",
      from: [
        { id: "opioid", verb: "can cause", type: "risk" },
        { id: "pattern", verb: "leads to", type: "risk" },
      ],
      why: {
        beginner: "Drugs can stop breathing, sharing needles spreads infection, and drinking damages the liver; families and jobs suffer.",
        student: "Opioid overdose causes respiratory depression, especially with loss of tolerance or combined sedatives; injecting causes abscesses, endocarditis and hepatitis B, C and HIV; alcohol causes liver disease, pancreatitis and cancers.",
      },
      claims: ["PSP-SUB-010"],
    },
  ],
  mindMap: [
    { label: "Depressants", items: ["Alcohol", "Opioids", "Benzodiazepines", "Gabapentinoids", "GHB"] },
    { label: "Stimulants", items: ["Cocaine", "Amfetamines", "MDMA", "Synthetic cathinones"] },
    { label: "Others", items: ["Cannabis", "Synthetic cannabinoids", "Ketamine", "Hallucinogens", "Nitrous oxide"] },
    { label: "Harms", items: ["Overdose", "Withdrawal seizures", "Blood-borne viruses", "Liver disease", "Psychosis and depression", "Safeguarding of children"] },
    { label: "Red flags", items: ["Reduced consciousness or slow breathing", "Withdrawal with confusion or seizures", "Suicidal thoughts", "Chest pain after cocaine", "Injecting-site infection with fever"] },
    { label: "Key assessments", items: ["AUDIT-C and AUDIT", "Drug history", "Mental state examination", "Liver tests and MCV", "Urine drug screen", "Blood-borne virus testing"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tremor, sweating, anxiety or hallucinations after stopping drinking", node: "alcohol", presents: ["hallucinations", "agitation"] },
      { text: "Craving, using more than intended, failed attempts to cut down", node: "pattern", presents: ["addiction"] },
      { text: "Low mood, anxiety, paranoia or suicidal thoughts", node: "stimulant", presents: ["altered-mood", "suicidal-thoughts", "delusions"] },
      { text: "Chest pain or palpitations after stimulant use", node: "stimulant", presents: ["chest-pain", "palpitations"] },
      { text: "Collapse, drowsiness or fits", node: "withdrawal", presents: ["fits-seizures", "decreased-loss-of-consciousness"] },
    ],
    signs: [
      { text: "Pinpoint pupils, slow breathing, reduced consciousness (opioid toxicity)", node: "overdose", presents: ["overdose", "poisoning"] },
      { text: "Injection marks, abscesses, new murmur", node: "overdose", presents: ["heart-murmurs"] },
      { text: "Confusion, ataxia, nystagmus or eye movement weakness", node: "withdrawal", presents: ["confusion-acute-and-chronic"] },
      { text: "Jaundice, spider naevi, hepatomegaly", node: "overdose", presents: ["jaundice"] },
    ],
    labs: [
      { text: "Raised MCV and GGT, abnormal transaminases, low platelets", node: "tests", claims: ["PSP-SUB-020"] },
      { text: "Positive urine drug screen; positive hepatitis C or HIV test", node: "tests", claims: ["PSP-SUB-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Substance history (what, how much, how often, route, last use, injecting), AUDIT-C, mental state examination and physical examination",
        shows: {
          beginner: "Finds out what is being used, how much harm it is causing and whether withdrawal is likely.",
          student: "Grades dependence and withdrawal risk (past seizures or delirium tremens), co-existing mental illness, suicide risk, injecting risks and safeguarding concerns.",
        },
        node: "pattern",
        claims: ["PSP-SUB-001", "PSP-SUB-020"],
      },
      { test: "Capillary glucose, full blood count, liver and renal function, clotting, electrolytes including magnesium and phosphate", shows: "Hypoglycaemia, macrocytosis, liver injury and electrolyte problems that worsen withdrawal.", node: "tests", claims: ["PSP-SUB-020"] },
    ],
    confirmatory: [
      { test: "Urine drug screen", shows: "Recent use of opioids, benzodiazepines, cocaine, amfetamines or cannabis; supports, but does not replace, the history.", node: "tests", claims: ["PSP-SUB-002", "PSP-SUB-020"] },
      { test: "Hepatitis B and C and HIV testing", shows: "Blood-borne virus infection in people who inject.", node: "overdose", claims: ["PSP-SUB-020"] },
    ],
    definitive: [
      { test: "Specialist drug and alcohol service assessment", shows: "Severity of dependence and the right treatment setting.", node: "pattern", claims: ["PSP-SUB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE; reduced consciousness with slow breathing and small pupils: naloxone and airway support, observing for recurrence", claims: ["PSP-SUB-020"] },
      { action: "Alcohol withdrawal: parenteral thiamine, benzodiazepine reducing or symptom-triggered regimen, monitoring with a withdrawal scale, treat electrolyte problems", claims: ["PSP-SUB-001", "PSP-SUB-020"] },
    ],
    firstLine: [
      { action: "Brief intervention and motivational interviewing; harm reduction advice, take-home naloxone, needle and syringe programmes", claims: ["PSP-SUB-020"] },
      { action: "Refer to drug and alcohol services; opioid substitution treatment (methadone or buprenorphine) for opioid dependence", claims: ["PSP-SUB-002", "PSP-SUB-020"] },
    ],
    definitive: [
      { action: "Planned assisted withdrawal and relapse prevention (psychosocial support, mutual aid, relapse-prevention medicines where indicated)", claims: ["PSP-SUB-001", "PSP-SUB-020"] },
      { action: "Treat co-existing mental illness and physical complications; hepatitis B vaccination; driving advice", claims: ["PSP-SUB-020"] },
    ],
    escalation: [
      { action: "Delirium tremens, seizures or Wernicke encephalopathy: senior review and high-dependency care. Children at risk: safeguarding referral. Suicidal thoughts: urgent mental health assessment", claims: ["PSP-SUB-020"] },
    ],
  },
  reasoning: [
    { answer: "The mesolimbic dopamine pathway signals reward; the prefrontal cortex weighs it against consequences." },
    { answer: "Substances produce large dopamine surges; repeated use with vulnerability leads to neuroadaptation, tolerance and dependence." },
    { answer: "Craving and loss of control persist despite harm; stopping causes withdrawal; physical, mental and social harms accumulate." },
    { answer: "Intoxication, withdrawal, injuries, physical complications, mood or psychotic symptoms, social crises; often hidden unless asked." },
    { answer: "Common: alcohol, cannabis, cocaine, opioids, benzodiazepines. Dangerous: opioid overdose, alcohol withdrawal with seizures or delirium tremens, Wernicke encephalopathy, stimulant chest pain. Consider co-existing depression, psychosis and head injury." },
    { answer: "Reduced consciousness or breathing, withdrawal seizures, confusion and ataxia, suicidal thoughts, sepsis or endocarditis in people who inject, children at risk." },
    { answer: "Make safe, treat intoxication and withdrawal, reduce harm, build motivation and connect to specialist services." },
    { answer: "Severity of dependence and past complicated withdrawal, co-existing illness, readiness to change, pregnancy and safeguarding." },
  ],
  twist: {
    change: "The man is instead found drowsy with a respiratory rate of 6 per minute and pinpoint pupils after visitors left the ward.",
    consequence: "Opioid toxicity is now the leading problem. Support the airway and breathing and give naloxone, observing for re-sedation because naloxone is shorter acting than many opioids.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why abrupt cessation of heavy drinking can cause seizures and delirium.",
      prompt: "How does the brain adapt to constant alcohol?",
      keyPoints: ["Alcohol enhances GABA-A inhibition", "Alcohol inhibits NMDA glutamate receptors", "Chronic use reduces GABA and increases NMDA activity", "Stopping removes alcohol's effects", "Unopposed excitation: tremor, seizures, delirium"],
      model: "Alcohol enhances GABA-A inhibition and blocks NMDA glutamate receptors. With chronic use the brain compensates by reducing GABA function and increasing glutamate signalling. When alcohol is withdrawn, these adaptations leave the brain over-excited, producing tremor, autonomic overactivity, seizures and, at worst, delirium tremens.",
      rule: "Withdrawal is the adaptation left unopposed.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man with heavy alcohol use is confused, unsteady on his feet and has nystagmus on admission.",
      prompt: "What is the most dangerous diagnosis to treat at once?",
      keyPoints: ["Alcohol dependence", "Confusion, ataxia, eye signs", "Wernicke encephalopathy", "Thiamine deficiency", "Urgent parenteral thiamine"],
      model: "Wernicke encephalopathy from thiamine deficiency. Give parenteral thiamine immediately, ideally before glucose, because untreated it can progress to permanent memory loss (Korsakoff syndrome) or death. The full triad is often absent.",
      answerLabel: "Wernicke encephalopathy",
      rule: "Drinker plus confusion: thiamine now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 28-year-old woman has yawning, runny nose, dilated pupils, gooseflesh, abdominal cramps and diarrhoea. She is alert and her observations are otherwise normal.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Opioid withdrawal", why: "Correct. Yawning, rhinorrhoea, mydriasis, piloerection and gut upset are classic." },
        { text: "Opioid toxicity", why: "Toxicity causes small pupils and drowsiness.", errorType: "reading" },
        { text: "Alcohol withdrawal", why: "Tremor, sweating and anxiety dominate, with risk of seizures.", errorType: "discrimination" },
        { text: "Cocaine intoxication", why: "Causes agitation, hypertension and tachycardia rather than gooseflesh and yawning.", errorType: "discrimination" },
        { text: "Gastroenteritis", why: "Does not explain yawning, rhinorrhoea and piloerection.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Opioid withdrawal is distressing but rarely life-threatening; it is managed with symptomatic treatment or substitution therapy.",
      rule: "Yawning, running nose, big pupils: opioid withdrawal.",
    },
    q4: {
      kind: "investigation",
      stem: "A GP wants to screen a 39-year-old woman's drinking during a routine review.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "AUDIT-C questionnaire", why: "Correct. A brief validated screen; a positive result leads to the full AUDIT and brief advice." },
        { text: "Liver function tests", why: "Can be normal in harmful drinking; not a screening tool.", errorType: "application" },
        { text: "Mean cell volume", why: "Insensitive and non-specific.", errorType: "knowledge" },
        { text: "Liver ultrasound", why: "Assesses damage, not drinking.", errorType: "sequencing" },
        { text: "Urine drug screen", why: "Not a screen for alcohol use.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Questionnaires screen behaviour; blood tests show harm and are neither sensitive nor specific for use.",
      rule: "Screen drinking with questions, not bloods.",
    },
    q5: {
      kind: "management",
      stem: "A 33-year-old man is found unresponsive with a respiratory rate of 5 per minute and pinpoint pupils. There is a pulse.",
      lead: "What is the most appropriate immediate management?",
      options: [
        { text: "Open the airway, give oxygen and bag-mask ventilation as needed, and give naloxone", why: "Correct. Treat the airway and breathing and reverse opioid toxicity." },
        { text: "Flumazenil", why: "Reverses benzodiazepines and can precipitate seizures; not for this picture.", errorType: "discrimination" },
        { text: "Urine drug screen before treatment", why: "Delays life-saving treatment.", errorType: "sequencing" },
        { text: "Activated charcoal", why: "Contraindicated with an unprotected airway; does not reverse toxicity.", errorType: "application" },
        { text: "Observe in the recovery position only", why: "Breathing is inadequate and needs support and reversal.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Airway and breathing first, then naloxone; watch for re-sedation and offer take-home naloxone and referral after recovery.",
      rule: "Pinpoint and not breathing: airway, then naloxone.",
      safetyCritical: true,
    },
  },
  levels: {
    "Substances hijack the brain's dopamine reward pathway": { beginner: "Drugs flood the brain's reward system" },
    "Alcohol enhances GABA and blocks glutamate; brain adapts (alcohol dependence)": { beginner: "The brain adapts to alcohol" },
    "Opioids act on mu receptors; tolerance and withdrawal develop": { beginner: "Opioids need more and more" },
    "Stimulants and cannabis alter monoamines and cannabinoid signalling": { beginner: "Stimulants and cannabis change brain signals" },
    "Craving, loss of control and use despite harm": { beginner: "Hard to stop despite harm" },
    "Raised MCV and GGT, abnormal liver tests, positive drug screen": { beginner: "Tests show drinking or drug use" },
    "Withdrawal seizures, delirium tremens, Wernicke encephalopathy": { beginner: "Fits and confusion on stopping" },
    "Overdose, blood-borne viruses, liver disease, social harm": { beginner: "Overdose, infection and damage" },
  },
  enquiry: {
    opening: "Many people try alcohol or drugs, yet only some become dependent.",
    questions: [
      {
        question: "Why do only some people who use a substance become dependent on it?",
        status: "established",
        answer: {
          beginner: "Genes, early life, stress, mental health, the substance itself and how easy it is to get all add up to make dependence more likely.",
          student: "Twin studies show substantial heritability; adverse childhood experiences, early onset of use, co-existing mental illness, social deprivation and the speed and route of drug delivery all raise risk. No single factor is sufficient.",
          advanced: "That risk is multifactorial is established; how the factors interact, and whether the transition to compulsive use reflects a distinct brain state or a continuum, remains debated.",
        },
        discriminate: "Do measures of impulsivity or stress reactivity before first use predict who becomes dependent, independently of environment?",
        limits: "Most data are observational and cohort designs struggle to separate cause from consequence.",
        claims: ["PSP-SUB-010"],
      },
    ],
  },
  sources: [S.cg52, S.cg115, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-SUB-010", text: "Mesolimbic dopamine reward pathway and incentive salience; neuroadaptation to alcohol (GABA-A and NMDA), opioid mu-receptor effects, tolerance and withdrawal; stimulant and cannabis effects including association with psychosis; features of dependence; alcohol withdrawal seizures, delirium tremens, Wernicke encephalopathy and Korsakoff syndrome; overdose, blood-borne viruses and liver disease; risk factors for dependence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-SUB-001", text: "NICE CG115: use AUDIT to identify harmful drinking and dependence, with a comprehensive assessment if the AUDIT score is above 15; SADQ for severity and CIWA-Ar for withdrawal. Offer community-based assisted withdrawal to people drinking more than 15 units a day or scoring 20 or more on AUDIT; consider inpatient or residential withdrawal if they drink more than 30 units a day, score above 30 on SADQ, or have a history of epilepsy, withdrawal seizures or delirium tremens. Use a fixed-dose regimen reducing to zero over 7 to 10 days in the community, preferably chlordiazepoxide or diazepam, dispensing no more than 2 days of medicine at a time; do not offer clomethiazole in the community; consider lorazepam if there is liver impairment. After withdrawal, offer acamprosate or oral naltrexone with a psychological intervention; consider disulfiram as an alternative.", source: "nice-cg115", locator: "Recommendations 1.2 and 1.3", review: "unreviewed" },
    { id: "PSP-SUB-002", text: "NICE CG52: confirm opioid use with urinalysis at assessment. Offer methadone or buprenorphine as first-line treatment for opioid detoxification; consider lofexidine for some people; do not routinely use clonidine or dihydrocodeine, and do not offer ultra-rapid detoxification. Detoxification normally lasts up to 4 weeks as an inpatient and up to 12 weeks in the community.", source: "nice-cg52", locator: "Recommendations 1.2 and 1.3", review: "unreviewed" },
    { id: "PSP-SUB-020", text: "AUDIT-C and AUDIT screening; substance history, mental state and physical examination; glucose, blood count, liver and renal tests, electrolytes; urine drug screen; blood-borne virus testing; naloxone and airway support for opioid toxicity; parenteral thiamine and benzodiazepine regimens with monitoring for alcohol withdrawal; brief intervention, motivational interviewing and harm reduction including take-home naloxone and needle programmes; opioid substitution treatment; assisted withdrawal and relapse prevention; hepatitis B vaccination; driving advice; escalation and safeguarding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
