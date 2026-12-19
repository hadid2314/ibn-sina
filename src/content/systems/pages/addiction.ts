import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Addiction: how reward learning, neuroadaptation and weakened control produce dependence on alcohol, drugs or
 * gambling, and how to recognise intoxication, withdrawal and the dangerous complications. Teaching draft, not
 * clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const addiction: TopicPage = {
  slug: "addiction",
  vignette: {
    text:
      "A 48-year-old man is admitted to a surgical ward after a fall. On the second morning he is sweaty, tremulous and restless, and says he can see insects on the wall. Pulse 118 per minute, blood pressure 162/94 mmHg, temperature 37.8 °C. His partner says he has drunk heavily every day for years and has tried to stop before but 'got the shakes' and started again. Blood tests on admission showed a raised gamma-glutamyl transferase and a large red cell size.",
    question: "What is happening, and what should be done first?",
    reveal:
      "Alcohol dependence with alcohol withdrawal, now progressing towards delirium tremens: autonomic overactivity, tremor, visual hallucinations and fever about two days after his last drink. Years of drinking have turned down inhibitory GABA signalling and turned up excitatory glutamate signalling, so stopping suddenly leaves the brain over-excited. He needs urgent assessment, a symptom-guided benzodiazepine regimen, parenteral thiamine before any glucose to prevent Wernicke encephalopathy, fluids and electrolyte correction, and senior review. Once he has recovered, his dependence needs specialist support.",
  },
  summary: {
    beginner:
      "Addiction is when someone keeps using a drug, alcohol or an activity like gambling even though it harms them, and finds it very hard to stop. The brain's reward system learns to want it more and more. With some substances the body gets used to them, so stopping suddenly causes withdrawal, which can be dangerous. Treatment combines talking support, medicines for some substances and help with the harms.",
    student:
      "Dependence (ICD-11) is impaired control over use, increasing priority given to use over other activities, and physiological features (tolerance, withdrawal, use to avoid withdrawal). Take a full history of substances, quantity, pattern, route, injecting, withdrawal, previous detoxification, harms and readiness to change. Screen alcohol with AUDIT. Look for intoxication, withdrawal and complications: withdrawal seizures, delirium tremens, Wernicke encephalopathy, overdose, blood-borne viruses, liver disease. Management: treat withdrawal safely (benzodiazepine regimen and parenteral thiamine for alcohol), harm reduction (take-home naloxone, needle exchange, vaccination), psychosocial intervention, relapse-prevention medicines for alcohol, opioid substitution therapy for opioid dependence, and referral to specialist services.",
    advanced:
      "Dopamine signals prediction of reward rather than pleasure itself; with repeated use, cues come to trigger dopamine release and craving, while the response to the drug blunts. Control shifts from goal-directed to habitual behaviour, and stress systems (corticotropin-releasing factor, dynorphin) drive a negative emotional state in abstinence that maintains use. Only a minority of people exposed develop dependence, reflecting genetic, developmental and social vulnerability.",
  },
  normal: {
    beginner: "The brain rewards things that help us survive, like food and company, so we want to do them again.",
    student:
      "The mesolimbic dopamine pathway (ventral tegmental area to nucleus accumbens) signals that a reward was better than expected and tags the cues that predicted it. The prefrontal cortex weighs rewards against consequences and can override impulses.",
    advanced:
      "Phasic dopamine firing encodes reward prediction error; natural rewards stop producing it once predicted. Many drugs raise dopamine directly or through disinhibition, so the error signal persists and learning is driven far harder than by natural rewards.",
  },
  keyPoints: [
    "Ask about every substance, quantity, pattern, route, injecting, previous withdrawal and readiness to change.",
    "Alcohol withdrawal can cause seizures and delirium tremens; treat with a symptom-guided benzodiazepine regimen.",
    "Give parenteral thiamine to anyone at risk of Wernicke encephalopathy, before glucose.",
    "Opioid overdose: pinpoint pupils, low respiratory rate and reduced consciousness; give naloxone.",
    "Harm reduction matters at every stage: naloxone, needle exchange, blood-borne virus testing and vaccination.",
  ],
  mechanism: [
    {
      id: "reward",
      kind: "trigger",
      label: "Dopamine reward system tags rewards and the cues that predict them",
      why: {
        beginner: "Alcohol, drugs and gambling switch on the brain's reward system much harder than everyday pleasures.",
        student: "Drugs of misuse increase dopamine in the nucleus accumbens, directly (stimulants) or by removing inhibition (opioids, alcohol, cannabinoids). Gambling uses the same reward-prediction circuitry.",
      },
      claims: ["PSP-ADD-010"],
    },
    {
      id: "reinforce",
      kind: "process",
      label: "Repeated use reinforces wanting and links cues to craving",
      from: [{ id: "reward", verb: "is overdriven, so", type: "causes" }],
      why: {
        beginner: "Each use teaches the brain to want it more, and places, people or moods start to trigger cravings.",
        student: "Positive reinforcement and incentive sensitisation: cues associated with use gain power to trigger dopamine release and craving, even after long abstinence.",
      },
      claims: ["PSP-ADD-010"],
    },
    {
      id: "adapt",
      kind: "process",
      label: "Neuroadaptation causes tolerance and withdrawal",
      from: [{ id: "reinforce", verb: "leads on to", type: "causes" }],
      predict: "Why does stopping alcohol suddenly cause tremor and seizures?",
      why: {
        beginner: "The body adjusts to the substance, so more is needed for the same effect and stopping makes the person ill.",
        student: "Chronic alcohol down-regulates GABA-A and up-regulates NMDA glutamate receptors; sudden cessation leaves unopposed excitation (tremor, seizures, delirium). Opioids cause receptor desensitisation, and withdrawal gives noradrenergic overactivity.",
      },
      claims: ["PSP-ADD-010"],
    },
    {
      id: "control",
      kind: "process",
      label: "Prefrontal control weakens and use becomes habitual",
      from: [{ id: "reinforce", verb: "progresses as", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The thinking part of the brain finds it harder to put the brakes on, so use becomes automatic.",
        student: "Imaging studies show reduced prefrontal activity and a shift from goal-directed to habitual control; how far these changes cause rather than follow dependence is debated.",
      },
      claims: ["PSP-ADD-010"],
    },
    {
      id: "context",
      kind: "process",
      label: "Psychological and social factors drive and maintain use",
      from: [{ id: "reward", verb: "is shaped by", type: "worsens" }],
      uncertain: true,
      why: {
        beginner: "Stress, trauma, low mood, family history and what is easily available all make addiction more likely.",
        student: "Genetic loading, early adversity and trauma, comorbid depression, anxiety, ADHD or psychosis, peer use, availability and deprivation. Use can become self-medication for distress (negative reinforcement).",
      },
      claims: ["PSP-ADD-010"],
    },
    {
      id: "craving",
      kind: "symptom",
      label: "Craving, loss of control and use despite harm",
      from: [
        { id: "control", verb: "shows as", type: "causes" },
        { id: "context", verb: "adds to", type: "worsens" },
      ],
      why: {
        beginner: "The person wants it strongly, uses more than planned and carries on even when it damages health, work or relationships.",
        student: "Core features of dependence: impaired control, salience of use over other activities, persistence despite harm. Gambling disorder shows the same pattern with chasing losses.",
      },
      claims: ["PSP-ADD-010"],
    },
    {
      id: "withdraw",
      kind: "sign",
      label: "Withdrawal signs: tremor and sweating (alcohol); dilated pupils and gooseflesh (opioids)",
      from: [{ id: "adapt", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Shaking, sweating and a fast pulse after stopping alcohol; yawning, runny nose, goosebumps and cramps after stopping opioids.",
        student: "Alcohol: tremor, sweating, tachycardia, hypertension, anxiety, nausea, then seizures and delirium tremens. Opioids: dilated pupils, yawning, rhinorrhoea, lacrimation, piloerection, diarrhoea and cramps; distressing but rarely life-threatening alone.",
      },
      claims: ["PSP-ADD-010", "PSP-ADD-020"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Raised GGT and MCV, abnormal liver tests, positive drug screen",
      from: [{ id: "craving", verb: "can be shown by", type: "reveals" }],
      why: {
        beginner: "Blood and urine tests can show the effects of heavy drinking or recent drug use.",
        student: "Heavy alcohol use raises gamma-glutamyl transferase (GGT) and red cell mean corpuscular volume (MCV); urine drug screens detect recent use. Neither replaces the history.",
      },
      claims: ["PSP-ADD-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Withdrawal seizures, delirium tremens, Wernicke encephalopathy and overdose",
      from: [
        { id: "withdraw", verb: "can progress to", type: "risk" },
        { id: "craving", verb: "can end in", type: "risk" },
      ],
      why: {
        beginner: "Stopping alcohol suddenly can cause fits and dangerous confusion; drug use can cause fatal overdose.",
        student: "Alcohol withdrawal seizures and delirium tremens; Wernicke encephalopathy from thiamine deficiency (confusion, ataxia, ophthalmoplegia) leading to Korsakoff syndrome; opioid overdose with respiratory depression, especially after lost tolerance; blood-borne viruses, liver disease, suicide.",
      },
      claims: ["PSP-ADD-010"],
    },
  ],
  mindMap: [
    { label: "Substances", items: ["Alcohol", "Opioids", "Benzodiazepines and gabapentinoids", "Stimulants (cocaine, amfetamines)", "Cannabis", "Nicotine"] },
    { label: "Behavioural", items: ["Gambling disorder", "Gaming disorder"] },
    { label: "Comorbidity", items: ["Depression and anxiety", "Psychosis", "ADHD", "Trauma", "Personality disorder"] },
    { label: "Red flags", items: ["Previous withdrawal seizures or delirium tremens", "Confusion, ataxia or eye signs", "Reduced consciousness or slow breathing", "Suicidal thoughts", "Pregnancy", "Children at home"] },
    { label: "Key tests", items: ["AUDIT", "Urine drug screen", "GGT, MCV, liver function", "Blood-borne virus screen", "Glucose and electrolytes"] },
  ],
  presentation: {
    symptoms: [
      { text: "Strong craving, using more than intended, failed attempts to cut down", node: "craving", presents: ["substance-misuse"] },
      { text: "Giving up work, family or hobbies for use; money or legal problems", node: "craving" },
      { text: "Shaking, sweating or anxiety in the morning, relieved by a drink", node: "withdraw" },
      { text: "Low mood, anxiety, sleep problems or suicidal thoughts", node: "context", presents: ["altered-mood", "sleep-problems", "suicidal-thoughts"] },
      { text: "Confusion, unsteadiness or double vision in a heavy drinker", node: "harm", presents: ["confusion-acute-and-chronic", "diplopia"] },
    ],
    signs: [
      { text: "Tremor, sweating, tachycardia, hypertension, agitation", node: "withdraw", presents: ["agitation", "tremor"] },
      { text: "Dilated pupils, yawning, runny nose, gooseflesh (opioid withdrawal)", node: "withdraw" },
      { text: "Pinpoint pupils, slow breathing, reduced consciousness (opioid overdose)", node: "harm", presents: ["overdose", "decreased-loss-of-consciousness"] },
      { text: "Injection sites, signs of chronic liver disease, nystagmus or ataxia", node: "harm", presents: ["jaundice"] },
    ],
    labs: [
      { text: "Raised GGT and MCV, deranged liver function", node: "labs", claims: ["PSP-ADD-020"] },
      { text: "Positive urine drug screen", node: "labs", claims: ["PSP-ADD-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full substance history with AUDIT for alcohol, and assessment for intoxication or withdrawal",
        shows: {
          beginner: "Works out what is being used, how much, and whether the person is ill from it right now.",
          student: "AUDIT screens for hazardous, harmful and dependent drinking; a structured withdrawal scale guides treatment. Record last use, previous seizures and delirium tremens.",
        },
        node: "craving",
        claims: ["PSP-ADD-001", "PSP-ADD-020"],
      },
      { test: "Capillary glucose, urea and electrolytes, magnesium, phosphate, liver function, full blood count, clotting", shows: "Hypoglycaemia, electrolyte disturbance, liver disease, macrocytosis and thrombocytopenia.", node: "labs", claims: ["PSP-ADD-020"] },
      { test: "Urine drug screen", shows: "Recent use of opioids, benzodiazepines, cocaine, amfetamines or cannabis; interpret with the history.", node: "labs", claims: ["PSP-ADD-002", "PSP-ADD-020"] },
    ],
    confirmatory: [
      { test: "Blood-borne virus testing (HIV, hepatitis B and C) for anyone who has injected", shows: "Infections needing treatment; hepatitis B immunity status for vaccination.", node: "harm", claims: ["PSP-ADD-020"] },
      { test: "Mental state examination and risk assessment", shows: "Comorbid depression, psychosis or suicidal thoughts, and risk to others or children.", node: "context", claims: ["PSP-ADD-020"] },
    ],
    definitive: [
      { test: "Specialist addiction assessment", shows: "Severity of dependence, goals (abstinence or reduction), and the right setting for withdrawal and treatment.", node: "craving", claims: ["PSP-ADD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Opioid overdose: ABCDE, support breathing and give naloxone, watching for re-sedation as it wears off", claims: ["PSP-ADD-020"] },
      { action: "Alcohol withdrawal: symptom-guided benzodiazepine regimen, parenteral thiamine before glucose for anyone at risk of Wernicke encephalopathy, fluids and electrolyte correction", claims: ["PSP-ADD-001", "PSP-ADD-020"] },
    ],
    firstLine: [
      { action: "Brief intervention and motivational interviewing; agree goals with the person", claims: ["PSP-ADD-020"] },
      { action: "Harm reduction: take-home naloxone, needle and syringe programmes, hepatitis B vaccination, safer-use advice", claims: ["PSP-ADD-020"] },
    ],
    definitive: [
      { action: "Alcohol dependence: assisted withdrawal, then psychosocial treatment with relapse-prevention medicine (acamprosate or naltrexone; disulfiram in selected cases)", claims: ["PSP-ADD-001", "PSP-ADD-020"] },
      { action: "Opioid dependence: opioid substitution therapy (methadone or buprenorphine) with psychosocial support through specialist services", claims: ["PSP-ADD-002", "PSP-ADD-020"] },
      { action: "Treat comorbid mental illness and physical harms; mutual-aid groups and family support", claims: ["PSP-ADD-020"] },
    ],
    escalation: [
      { action: "Inpatient withdrawal for previous seizures or delirium tremens, severe dependence, serious comorbidity or pregnancy; safeguarding referral when children or vulnerable adults are at risk; advise on driving rules", claims: ["PSP-ADD-001", "PSP-ADD-020"] },
    ],
  },
  reasoning: [
    { answer: "The mesolimbic dopamine system signals reward and tags the cues that predict it; the prefrontal cortex weighs consequences." },
    { answer: "Drugs and gambling overdrive reward learning; neuroadaptation produces tolerance and withdrawal, and control shifts to habit." },
    { answer: "Use continues despite harm; stopping causes withdrawal; physical, mental and social harms accumulate." },
    { answer: "Craving, loss of control, failed attempts to stop, neglect of other activities, morning withdrawal, abnormal GGT or MCV." },
    { answer: "Most likely: alcohol dependence, then opioid, stimulant, cannabis and prescribed-drug dependence, and gambling. Most dangerous: alcohol withdrawal with seizures or delirium tremens, Wernicke encephalopathy, opioid overdose." },
    { answer: "Previous withdrawal seizures or delirium tremens, confusion or eye signs, slow breathing, suicidal thoughts, pregnancy, children at risk." },
    { answer: "Make withdrawal and overdose safe first, reduce harm, then support change with psychosocial treatment and substance-specific medicines." },
    { answer: "Severity and complications decide inpatient or community withdrawal; pregnancy, comorbidity and safeguarding change the plan." },
  ],
  twist: {
    change: "The same man becomes confused and unsteady on his feet, and his eyes do not move fully to either side.",
    consequence: "Wernicke encephalopathy: give high-dose parenteral thiamine urgently and continue it; untreated, it can lead to permanent memory loss (Korsakoff syndrome).",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why suddenly stopping heavy alcohol use can cause seizures.",
      prompt: "What does chronic alcohol do to GABA and glutamate signalling?",
      keyPoints: ["Alcohol enhances GABA-A inhibition", "Alcohol inhibits NMDA glutamate receptors", "Chronic use down-regulates GABA-A and up-regulates NMDA", "Stopping removes alcohol's effect", "Unopposed excitation causes seizures"],
      model: "Alcohol enhances inhibitory GABA-A signalling and blocks excitatory NMDA receptors. With chronic use the brain compensates by reducing GABA-A function and increasing NMDA receptors. When alcohol stops, this compensation is unopposed, so neurones are hyperexcitable: tremor, seizures and delirium follow. Benzodiazepines replace the missing GABA effect.",
      rule: "Brakes worn down, accelerator up: withdrawal fits.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old man is found unresponsive in a public toilet. Respiratory rate 6 per minute, pupils pinpoint, oxygen saturation 84% on air.",
      prompt: "What is the most likely diagnosis and the immediate treatment?",
      keyPoints: ["Reduced consciousness", "Respiratory depression", "Pinpoint pupils", "Opioid overdose", "Airway support and naloxone"],
      model: "Opioid overdose. Open the airway, support breathing with bag-valve-mask ventilation and oxygen, and give naloxone, titrated to breathing. Monitor closely because naloxone may wear off before the opioid.",
      answerLabel: "Opioid overdose",
      rule: "Pinpoint pupils plus slow breathing: naloxone.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 26-year-old woman on a medical ward is restless, yawning and has a runny nose, watery eyes, dilated pupils, gooseflesh and abdominal cramps. She is alert and orientated.",
      lead: "Which is the most likely explanation?",
      options: [
        { text: "Opioid withdrawal", why: "Correct. Yawning, rhinorrhoea, lacrimation, mydriasis, piloerection and cramps." },
        { text: "Alcohol withdrawal", why: "Tremor, sweating and hypertension dominate; yawning and gooseflesh are not typical.", errorType: "discrimination" },
        { text: "Opioid intoxication", why: "Intoxication gives small pupils and sedation.", errorType: "knowledge" },
        { text: "Serotonin syndrome", why: "Causes clonus, hyperreflexia and fever.", errorType: "discrimination" },
        { text: "Delirium", why: "She is alert and orientated.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Opioid withdrawal is the mirror image of opioid effect: big pupils, secretions and gut overactivity.",
      rule: "Yawning, runny nose, goosebumps: opioid withdrawal.",
    },
    q4: {
      kind: "investigation",
      stem: "A 52-year-old woman sees her GP about tiredness. She mentions she drinks wine most evenings and is unsure how much.",
      lead: "What is the best first step to assess her drinking?",
      options: [
        { text: "AUDIT questionnaire with a drinking history", why: "Correct. A validated screen that grades hazardous, harmful and dependent drinking." },
        { text: "Serum GGT alone", why: "Neither sensitive nor specific enough to screen alone.", errorType: "knowledge" },
        { text: "Liver ultrasound", why: "Looks for damage, not the pattern of drinking.", errorType: "sequencing" },
        { text: "Breath alcohol test", why: "Shows only current alcohol, not usual consumption.", errorType: "application" },
        { text: "Urine drug screen", why: "Does not quantify alcohol use.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A structured questionnaire and history come before blood tests and imaging.",
      rule: "Alcohol screen: ask with AUDIT.",
    },
    q5: {
      kind: "management",
      stem: "A 55-year-old man with alcohol dependence is admitted with pneumonia. Twelve hours after his last drink he is tremulous, sweating and anxious. He once had a withdrawal seizure.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Symptom-guided benzodiazepine regimen and parenteral thiamine", why: "Correct. Prevents seizures and delirium tremens and protects against Wernicke encephalopathy." },
        { text: "Observe and treat only if he has a seizure", why: "He has a history of seizures; waiting is unsafe.", errorType: "sequencing" },
        { text: "Haloperidol alone for agitation", why: "Does not treat withdrawal and lowers the seizure threshold.", errorType: "mechanism" },
        { text: "Start disulfiram", why: "A relapse-prevention drug, not for acute withdrawal.", errorType: "application" },
        { text: "IV glucose before any vitamins", why: "Glucose before thiamine can precipitate Wernicke encephalopathy.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Benzodiazepines replace the missing GABA effect; thiamine protects the brain.",
      rule: "Shakes after drink: benzodiazepine and thiamine.",
      safetyCritical: true,
    },
  },
  levels: {
    "Dopamine reward system tags rewards and the cues that predict them": { beginner: "The brain's reward system switches on" },
    "Repeated use reinforces wanting and links cues to craving": { beginner: "The brain learns to want more" },
    "Neuroadaptation causes tolerance and withdrawal": { beginner: "The body gets used to it" },
    "Prefrontal control weakens and use becomes habitual": { beginner: "Harder to put the brakes on" },
    "Psychological and social factors drive and maintain use": { beginner: "Stress, trauma and surroundings" },
    "Craving, loss of control and use despite harm": { beginner: "Wanting it and unable to stop" },
    "Withdrawal signs: tremor and sweating (alcohol); dilated pupils and gooseflesh (opioids)": { beginner: "Ill when stopping" },
    "Raised GGT and MCV, abnormal liver tests, positive drug screen": { beginner: "Blood and urine tests show use" },
    "Withdrawal seizures, delirium tremens, Wernicke encephalopathy and overdose": { beginner: "Fits, confusion and overdose" },
  },
  enquiry: {
    opening: "Many people drink or use drugs, but only some become dependent, and some people recover without any treatment.",
    questions: [
      {
        question: "Is addiction best understood as a brain disease or as learned behaviour shaped by circumstances?",
        status: "debated",
        answer: {
          beginner: "Both views have support: the brain does change, but surroundings, stress and choices also matter a lot, and many people recover.",
          student: "The brain disease model points to lasting changes in reward, stress and control circuits. Critics note high rates of natural recovery, strong effects of environment and incentives, and that brain changes also occur with ordinary learning.",
          advanced: "Most clinicians use a biopsychosocial framing; the practical disagreement is about how much weight to give to neurobiology versus social conditions in treatment and policy, and the evidence does not settle it.",
        },
        discriminate: "Do measured brain changes predict who recovers without treatment better than social factors such as housing, work and relationships?",
        limits: "Studies of people in treatment over-represent severe cases; natural recovery is under-studied.",
        claims: ["PSP-ADD-010"],
      },
    ],
  },
  sources: [S.cg52, S.cg115, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-ADD-010", text: "Mesolimbic dopamine reward and prediction error; reinforcement, incentive sensitisation and habit; neuroadaptation with GABA-A down-regulation and NMDA up-regulation in alcohol dependence; opioid tolerance and withdrawal; biopsychosocial risk factors; features of dependence and gambling disorder; withdrawal signs; complications including withdrawal seizures, delirium tremens, Wernicke encephalopathy, Korsakoff syndrome and overdose; brain disease versus learning debate. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-ADD-001", text: "NICE CG115: use AUDIT to identify harmful drinking and dependence, with a comprehensive assessment if the AUDIT score is above 15; SADQ for severity and CIWA-Ar for withdrawal. Offer community-based assisted withdrawal to people drinking more than 15 units a day or scoring 20 or more on AUDIT; consider inpatient or residential withdrawal if they drink more than 30 units a day, score above 30 on SADQ, or have a history of epilepsy, withdrawal seizures or delirium tremens. Use a fixed-dose regimen reducing to zero over 7 to 10 days in the community, preferably chlordiazepoxide or diazepam, dispensing no more than 2 days of medicine at a time; do not offer clomethiazole in the community; consider lorazepam if there is liver impairment. After withdrawal, offer acamprosate or oral naltrexone with a psychological intervention; consider disulfiram as an alternative.", source: "nice-cg115", locator: "Recommendations 1.2 and 1.3", review: "unreviewed" },
    { id: "PSP-ADD-002", text: "NICE CG52: confirm opioid use with urinalysis at assessment. Offer methadone or buprenorphine as first-line treatment for opioid detoxification; consider lofexidine for some people; do not routinely use clonidine or dihydrocodeine, and do not offer ultra-rapid detoxification. Detoxification normally lasts up to 4 weeks as an inpatient and up to 12 weeks in the community.", source: "nice-cg52", locator: "Recommendations 1.2 and 1.3", review: "unreviewed" },
    { id: "PSP-ADD-020", text: "Substance history and AUDIT; withdrawal assessment; GGT, MCV, liver tests and urine drug screen; glucose, electrolytes, magnesium and phosphate; blood-borne virus testing; mental state and risk assessment; specialist assessment; naloxone for opioid overdose; symptom-guided benzodiazepine regimen and parenteral thiamine before glucose for alcohol withdrawal; brief intervention and motivational interviewing; harm reduction; acamprosate, naltrexone or disulfiram for alcohol relapse prevention; methadone or buprenorphine for opioid dependence; inpatient withdrawal criteria; safeguarding and driving advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
