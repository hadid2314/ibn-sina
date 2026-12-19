import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Alcohol withdrawal and opioid withdrawal. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const alcoholWithdrawalAndOpioidWithdrawal: TopicPage = {
  slug: "alcohol-withdrawal-and-opioid-withdrawal",
  vignette: {
    text:
      "A 52-year-old man is admitted with a fractured ankle after a fall. He usually drinks a bottle of spirits a day. On the second evening he is sweaty, tremulous and anxious, with a pulse of 118 beats per minute. By the third night he is disorientated, picking at the bedclothes and shouting that insects are crawling over the walls.",
    question: "Why has he become unwell two to three days after admission, and why is this an emergency?",
    reveal:
      "Alcohol withdrawal progressing to delirium tremens. Long-term drinking makes the brain turn down its own inhibitory signalling and turn up excitatory signalling. When alcohol stops abruptly, the excitation is unopposed: first tremor, sweating and anxiety, then seizures, then delirium with hallucinations and autonomic instability. He needs a benzodiazepine guided by a withdrawal scale, parenteral thiamine to prevent Wernicke's encephalopathy, fluids, electrolyte correction and close observation.",
  },
  summary: {
    beginner:
      "A body that has got used to alcohol or to opioids such as heroin reacts badly when the supply suddenly stops. Stopping alcohol makes the brain over-excited: shaking, sweating, fits and sometimes dangerous confusion. Stopping opioids feels like severe flu with cramps, diarrhoea and a runny nose. It is very unpleasant but rarely dangerous in itself. Both are treated with medicines that ease the body down gently.",
    student:
      "Alcohol withdrawal follows a fall in intake in a dependent drinker. Tremor, sweating, anxiety, nausea and insomnia begin within hours; seizures occur mainly in the first two days; delirium tremens (confusion, hallucinations, autonomic instability) peaks at about two to three days and can be fatal. Treat with a long-acting benzodiazepine such as chlordiazepoxide, guided by the Clinical Institute Withdrawal Assessment for Alcohol, revised (CIWA-Ar), and give parenteral thiamine. Opioid withdrawal gives dilated pupils, yawning, lacrimation, rhinorrhoea, piloerection, abdominal cramps, diarrhoea and muscle aches, scored with the Clinical Opiate Withdrawal Scale (COWS). It is rarely life-threatening; treat with opioid substitution (methadone or buprenorphine) or symptomatic medicines, and warn about loss of tolerance.",
    advanced:
      "Alcohol enhances gamma-aminobutyric acid type A (GABA-A) receptor function and inhibits N-methyl-D-aspartate (NMDA) glutamate receptors; adaptation reverses both, so withdrawal is a hyperglutamatergic, hypo-GABAergic state. Repeated withdrawals appear to lower the seizure threshold (kindling), though the human evidence is indirect. Opioid withdrawal is driven largely by rebound noradrenergic firing from the locus coeruleus, which explains the benefit of alpha-2 agonists but not the craving and dysphoria that persist for weeks.",
  },
  normal: {
    beginner: "The brain keeps a balance between signals that calm nerve cells and signals that excite them. The body's own opioids damp pain and quieten the stress system.",
    student:
      "GABA is the main inhibitory transmitter and glutamate the main excitatory one. Endogenous opioids acting on mu receptors inhibit noradrenergic neurones of the locus coeruleus, slow gut motility and constrict the pupil.",
    advanced: "Mu receptors are coupled to inhibitory G proteins that reduce cyclic AMP; chronic stimulation leads to compensatory upregulation of the cyclic AMP pathway.",
  },
  keyPoints: [
    "Alcohol withdrawal can kill; opioid withdrawal is miserable but rarely dangerous in itself.",
    "Alcohol timeline: tremor within hours, seizures in the first two days, delirium tremens at about two to three days.",
    "Benzodiazepine for alcohol withdrawal; parenteral thiamine before any glucose.",
    "Opioid withdrawal: dilated pupils, yawning, runny eyes and nose, goose flesh, cramps, diarrhoea.",
    "After opioid detoxification tolerance is lost: relapse carries a high risk of fatal overdose.",
  ],
  mechanism: [
    {
      id: "dependence",
      kind: "trigger",
      label: "Dependent use of alcohol or opioids, then intake stops",
      why: {
        beginner: "Someone who uses every day suddenly cannot, for example after coming into hospital or custody.",
        student: "Predisposing factors include family history, early adversity, mental illness and availability. Withdrawal is precipitated by admission, illness, custody, lack of money or a decision to stop.",
      },
      claims: ["PSY-WDL-010"],
    },
    {
      id: "adapt",
      kind: "process",
      label: "Neuroadaptation: the brain compensates for the drug",
      from: [{ id: "dependence", verb: "over months produces", type: "causes" }],
      why: {
        beginner: "The brain gets used to the drug being there and resets itself to work around it.",
        student: "Tolerance. With alcohol, GABA-A function is downregulated and NMDA receptors are upregulated. With opioids, the cyclic AMP pathway in noradrenergic neurones is upregulated.",
      },
      claims: ["PSY-WDL-010"],
    },
    {
      id: "excite",
      kind: "process",
      label: "Alcohol stops: glutamate excitation unopposed by GABA",
      from: [{ id: "adapt", verb: "when alcohol is removed leaves", type: "causes" }],
      predict: "Alcohol was calming an over-excitable brain. What happens over the next three days when it is taken away?",
      why: {
        beginner: "Without alcohol's calming effect, the reset brain is left over-excited.",
        student: "A hyperexcitable central nervous system with sympathetic overactivity. Severity rises over the first days before adaptation reverses.",
      },
      claims: ["PSY-WDL-010"],
    },
    {
      id: "rebound",
      kind: "process",
      label: "Opioid stops: noradrenergic rebound",
      from: [{ id: "adapt", verb: "when opioid is removed leaves", type: "causes" }],
      why: {
        beginner: "Without the opioid, the body's stress and gut systems spring back and overshoot.",
        student: "Locus coeruleus neurones fire excessively, and the gut, pupils and pain pathways lose opioid inhibition. With heroin this starts within hours of the last dose and peaks over the next few days; with methadone it is later and longer.",
      },
      claims: ["PSY-WDL-010"],
    },
    {
      id: "alcsx",
      kind: "symptom",
      label: "Tremor, sweating, anxiety, nausea, insomnia",
      from: [{ id: "excite", verb: "within hours causes", type: "causes" }],
      why: "Early alcohol withdrawal: coarse tremor, sweating, tachycardia, agitation, retching and poor sleep, sometimes with brief hallucinations in clear consciousness.",
      claims: ["PSY-WDL-010"],
    },
    {
      id: "opisx",
      kind: "sign",
      label: "Dilated pupils, yawning, runny eyes and nose, goose flesh, cramps, diarrhoea",
      from: [{ id: "rebound", verb: "causes", type: "causes" }],
      why: {
        beginner: "It looks and feels like a very bad flu with stomach cramps and strong craving.",
        student: "Mydriasis, lacrimation, rhinorrhoea, piloerection, yawning, tachycardia, vomiting, diarrhoea, muscle and bone aches, restlessness and craving. Consciousness is clear.",
      },
      claims: ["PSY-WDL-010"],
    },
    {
      id: "score",
      kind: "lab",
      label: "Raised CIWA-Ar or COWS score; low magnesium, potassium, phosphate",
      from: [{ id: "alcsx", verb: "is measured by", type: "reveals" }, { id: "opisx", verb: "is measured by", type: "reveals" }],
      why: {
        beginner: "A checklist score tracks how bad the withdrawal is and guides the dose of medicine.",
        student: "Withdrawal scales are repeated to guide symptom-triggered dosing. In heavy drinkers expect electrolyte depletion, a raised gamma-glutamyl transferase and macrocytosis; check glucose.",
      },
      claims: ["PSY-WDL-010", "PSY-WDL-020"],
    },
    {
      id: "dts",
      kind: "complication",
      label: "Withdrawal seizures and delirium tremens",
      from: [{ id: "excite", verb: "if untreated progresses to", type: "risk" }],
      why: {
        beginner: "Fits can occur in the first two days, and after two to three days some people become confused, frightened and see things, with a racing heart and fever.",
        student: "Generalised tonic-clonic seizures, then delirium with visual and tactile hallucinations, marked tremor, fever, tachycardia, hypertension and risk of arrhythmia and circulatory collapse. A medical emergency.",
      },
      claims: ["PSY-WDL-010"],
    },
    {
      id: "wernicke",
      kind: "complication",
      label: "Wernicke's encephalopathy; overdose on relapse after opioid detoxification",
      from: [{ id: "dependence", verb: "with poor diet depletes thiamine, risking", type: "risk" }, { id: "rebound", verb: "drives relapse after tolerance is lost, risking", type: "risk" }],
      why: {
        beginner: "Heavy drinkers run short of vitamin B1, which can damage the brain. People who return to opioids after a break can overdose on their old dose.",
        student: "Thiamine deficiency gives confusion, ataxia and ophthalmoplegia (often incomplete) and can progress to Korsakoff syndrome; glucose given before thiamine may precipitate it. After opioid withdrawal, tolerance falls quickly, so the previous dose may cause fatal respiratory depression.",
      },
      claims: ["PSY-WDL-010"],
    },
  ],
  mindMap: [
    { label: "Alcohol withdrawal", items: ["Tremor", "Sweating", "Anxiety and agitation", "Nausea and retching", "Insomnia", "Seizures", "Delirium tremens"] },
    { label: "Opioid withdrawal", items: ["Dilated pupils", "Yawning", "Lacrimation and rhinorrhoea", "Piloerection", "Cramps and diarrhoea", "Muscle aches", "Craving"] },
    { label: "Scales", items: ["CIWA-Ar (alcohol)", "COWS (opioids)"] },
    { label: "Alcohol treatment", items: ["Chlordiazepoxide or diazepam", "Lorazepam in liver impairment or delirium tremens", "Parenteral thiamine", "Fluids and electrolytes"] },
    { label: "Opioid treatment", items: ["Methadone", "Buprenorphine", "Lofexidine", "Symptomatic relief", "Take-home naloxone"] },
    { label: "Do not miss", items: ["Wernicke's encephalopathy", "Hypoglycaemia", "Head injury", "Sepsis", "Hepatic encephalopathy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Shaking, sweating, anxiety and retching hours after the last drink", node: "alcsx", presents: ["tremor", "feeling-anxious", "substance-misuse"] },
      { text: "Seeing or feeling things that are not there, with confusion, two to three days in", node: "dts", presents: ["hallucinations", "confusion-acute-and-chronic"] },
      { text: "Aches, cramps, diarrhoea, vomiting and craving after stopping opioids", node: "opisx", presents: ["diarrhoea", "vomiting", "addiction"] },
      { text: "Restlessness and inability to sleep", node: "rebound", presents: ["sleep-problems", "agitation"] },
    ],
    signs: [
      { text: "Coarse tremor, tachycardia, hypertension, sweating, fever", node: "alcsx" },
      { text: "Generalised seizure in the first two days after stopping alcohol", node: "dts", presents: ["fits-seizures"] },
      { text: "Dilated pupils, yawning, runny eyes and nose, goose flesh", node: "opisx" },
      { text: "Confusion, ataxia or abnormal eye movements: treat as Wernicke's encephalopathy", node: "wernicke" },
    ],
    labs: [
      { text: "Rising withdrawal scale score", node: "score" },
      { text: "Low magnesium, potassium or phosphate; raised gamma-glutamyl transferase; macrocytosis", node: "score", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Substance history: what, how much, route and time of last use; previous seizures or delirium tremens",
        shows: {
          beginner: "Knowing when the last drink or dose was tells you what to expect and when.",
          student: "Predicts the timing and severity of withdrawal. Previous complicated withdrawal is the strongest warning of another. Ask about benzodiazepines and other drugs, and about thoughts of self-harm.",
        },
        node: "dependence",
        claims: ["PSY-WDL-020"],
      },
      { test: "Observations, capillary glucose and a withdrawal scale (CIWA-Ar or COWS), repeated", shows: "Severity and trend; guides symptom-triggered treatment.", node: "score", claims: ["PSY-WDL-001","PSY-WDL-020"] },
    ],
    confirmatory: [
      { test: "Urea and electrolytes, magnesium, phosphate, liver function, full blood count, clotting", shows: "Electrolyte depletion, liver injury and macrocytosis; guides choice of benzodiazepine.", node: "score", claims: ["PSY-WDL-020"] },
      { test: "Urine drug screen before starting opioid substitution", shows: "Confirms recent opioid use and shows other substances.", node: "opisx", claims: ["PSY-WDL-020"] },
    ],
    definitive: [
      { test: "Look for other causes of confusion or seizures: infection screen, CT head if head injury or focal signs, ammonia if liver disease", shows: "Delirium tremens is a clinical diagnosis made after excluding sepsis, head injury, hypoglycaemia and hepatic encephalopathy.", node: "dts", claims: ["PSY-WDL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Alcohol: a benzodiazepine (such as chlordiazepoxide or diazepam) or carbamazepine, symptom-triggered in hospital; oral lorazepam first for delirium tremens; a quick-acting benzodiazepine such as lorazepam after a withdrawal seizure, never phenytoin; specialist advice with decompensated liver disease", claims: ["PSY-WDL-001"] },
      { action: "Thiamine: oral for dependent drinkers in withdrawal; parenteral then oral if malnourished or with decompensated liver disease when attending hospital; parenteral for at least 5 days if Wernicke's encephalopathy is suspected", claims: ["PSY-WDL-001"] },
    ],
    firstLine: [
      { action: "Alcohol: fluids, correct potassium, magnesium and phosphate, quiet well-lit room, regular observations", claims: ["PSY-WDL-020"] },
      { action: "Opioids: confirm dependence, then start methadone or buprenorphine with careful titration; buprenorphine only once withdrawal has begun, as it can precipitate withdrawal", claims: ["PSY-WDL-020"] },
      { action: "Opioid symptom relief where substitution is not used: lofexidine, loperamide, an antiemetic and simple analgesia", claims: ["PSY-WDL-020"] },
    ],
    definitive: [
      { action: "Refer to alcohol or drug services; plan relapse prevention (psychosocial support; acamprosate or naltrexone for alcohol) and continue oral thiamine", claims: ["PSY-WDL-020"] },
      { action: "Opioids: explain loss of tolerance, supply take-home naloxone, offer blood-borne virus testing", claims: ["PSY-WDL-020"] },
    ],
    escalation: [
      { action: "Delirium tremens or repeated seizures: senior review, higher-dose benzodiazepine, consider critical care", claims: ["PSY-WDL-001","PSY-WDL-020"] },
      { action: "Pregnancy: do not stop opioids abruptly; seek specialist advice", claims: ["PSY-WDL-020"] },
    ],
  },
  reasoning: [
    { answer: "GABA inhibition and glutamate excitation are balanced; endogenous opioids restrain noradrenergic firing, gut motility and pain signalling." },
    { answer: "Chronic use forces compensatory changes, so when the drug is removed the compensation is unopposed." },
    { answer: "Alcohol: central and autonomic hyperexcitability, seizures and delirium. Opioids: noradrenergic and gut overactivity with intense craving." },
    { answer: "Alcohol: tremor, sweating and anxiety within hours, then seizures, then delirium tremens. Opioids: dilated pupils, yawning, runny eyes and nose, cramps and diarrhoea with clear consciousness." },
    { answer: "Sepsis, hypoglycaemia, head injury, hepatic encephalopathy, Wernicke's encephalopathy, thyrotoxicosis, stimulant intoxication, benzodiazepine withdrawal, gastroenteritis." },
    { answer: "Seizures, confusion or hallucinations, fever, ataxia or eye signs in a drinker; opioid withdrawal in pregnancy; any thoughts of self-harm." },
    { answer: "Replace the missing effect with a longer-acting drug of similar action and taper it; give thiamine early; then address the dependence." },
    { answer: "Liver impairment favours a shorter-acting benzodiazepine; pregnancy, polysubstance use or previous complicated withdrawal call for specialist or inpatient care." },
  ],
  twist: {
    change: "A different patient on the same ward stopped using heroin two days ago. She is yawning, sweating and cramping, with dilated pupils, but is fully orientated and has had no seizures.",
    consequence: "This is opioid withdrawal, not alcohol withdrawal. It is not treated with a benzodiazepine regimen: confirm dependence, score with COWS, and offer opioid substitution or symptomatic relief, with a warning about loss of tolerance.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why stopping alcohol suddenly in a dependent drinker can cause seizures.",
      prompt: "What has the brain done to its GABA and glutamate systems?",
      keyPoints: ["Alcohol enhances GABA-A and inhibits NMDA receptors", "Chronic use downregulates GABA function and upregulates NMDA receptors", "Removal leaves excitation unopposed", "Benzodiazepines restore GABA-A activity"],
      model: "Alcohol potentiates inhibitory GABA-A receptors and blocks excitatory NMDA receptors. The brain adapts by reducing GABA function and increasing NMDA receptors. When alcohol is withdrawn, excitation is unopposed, producing tremor, autonomic overactivity and seizures. Benzodiazepines act at the GABA-A receptor and substitute for the missing inhibition.",
      rule: "Remove the brake from an adapted brain and it races.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old in police custody is restless and sweating, with dilated pupils, a runny nose, repeated yawning, goose flesh and abdominal cramps. He is fully orientated.",
      prompt: "What is the likely cause?",
      keyPoints: ["Dilated pupils", "Lacrimation, rhinorrhoea and yawning", "Piloerection and cramps", "Clear consciousness"],
      model: "Opioid withdrawal: noradrenergic rebound gives dilated pupils, lacrimation, rhinorrhoea, yawning, piloerection and gut overactivity without confusion.",
      answerLabel: "Opioid withdrawal",
      rule: "Big pupils, wet face, goose flesh, clear mind.",
    },
    q3: {
      kind: "management",
      stem: "A 48-year-old dependent drinker, 60 hours after his last drink, is disorientated, febrile, tremulous and seeing insects on the wall. Glucose is normal.",
      lead: "Which treatment is most appropriate now?",
      options: [
        { text: "Lorazepam and parenteral thiamine", why: "Correct. Delirium tremens needs a benzodiazepine and thiamine cover urgently." },
        { text: "Haloperidol alone", why: "Antipsychotics alone lower the seizure threshold and do not treat the underlying withdrawal.", errorType: "mechanism" },
        { text: "Oral thiamine and discharge to alcohol services", why: "Delirium tremens is a medical emergency needing inpatient care.", errorType: "application" },
        { text: "Intravenous glucose before anything else", why: "Glucose is normal, and glucose before thiamine risks precipitating Wernicke's encephalopathy.", errorType: "sequencing" },
        { text: "Naloxone", why: "Reverses opioids; irrelevant to alcohol withdrawal.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Delirium tremens peaks at about two to three days and is treated with benzodiazepines, thiamine and supportive care.",
      rule: "Delirium tremens: benzodiazepine and thiamine now.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A heavy drinker admitted with vomiting becomes confused. He is unsteady on walking and has nystagmus with limited lateral gaze. He is not tremulous or hallucinating.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Wernicke's encephalopathy", why: "Correct. Confusion, ataxia and eye signs from thiamine deficiency." },
        { text: "Delirium tremens", why: "Would show marked tremor, hallucinations and autonomic overactivity.", errorType: "discrimination" },
        { text: "Korsakoff syndrome", why: "A chronic amnesic state with confabulation, not an acute triad.", errorType: "discrimination" },
        { text: "Hepatic encephalopathy", why: "Expect asterixis and signs of liver failure rather than ophthalmoplegia.", errorType: "discrimination" },
        { text: "Alcohol intoxication", why: "He has been in hospital without alcohol.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Any one of confusion, ataxia or eye signs in a person at risk is enough to treat with parenteral thiamine.",
      rule: "Confused drinker with ataxia or eye signs: thiamine.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A man completes an opioid detoxification in prison and is released the next day.",
      lead: "Which piece of advice matters most for his safety?",
      options: [
        { text: "His tolerance has fallen, so his previous dose could now be fatal", why: "Correct. Loss of tolerance makes relapse after detoxification a high-risk time for overdose." },
        { text: "Withdrawal symptoms may cause seizures for several weeks", why: "Seizures are a feature of alcohol and benzodiazepine withdrawal, not opioid withdrawal.", errorType: "discrimination" },
        { text: "He must avoid paracetamol for a month", why: "There is no such rule.", errorType: "guessing" },
        { text: "He should take chlordiazepoxide if craving returns", why: "Benzodiazepines do not treat opioid craving and add to overdose risk.", errorType: "application" },
        { text: "He no longer needs contact with drug services", why: "Continued support reduces relapse and overdose.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Explain loss of tolerance, supply take-home naloxone and arrange community follow-up.",
      rule: "After detox, the old dose can kill.",
      safetyCritical: true,
    },
  },
  levels: {
    "Dependent use of alcohol or opioids, then intake stops": { beginner: "Daily use, then a sudden stop" },
    "Neuroadaptation: the brain compensates for the drug": { beginner: "The brain has reset itself around the drug" },
    "Alcohol stops: glutamate excitation unopposed by GABA": { beginner: "No alcohol: the brain is over-excited" },
    "Opioid stops: noradrenergic rebound": { beginner: "No opioid: stress and gut systems overshoot" },
    "Tremor, sweating, anxiety, nausea, insomnia": { beginner: "Shaking, sweating, fear, sickness, no sleep" },
    "Dilated pupils, yawning, runny eyes and nose, goose flesh, cramps, diarrhoea": { beginner: "Like severe flu with cramps and big pupils" },
    "Raised CIWA-Ar or COWS score; low magnesium, potassium, phosphate": { beginner: "A checklist score and blood salts track severity" },
    "Withdrawal seizures and delirium tremens": { beginner: "Fits and dangerous confusion" },
    "Wernicke's encephalopathy; overdose on relapse after opioid detoxification": { beginner: "Vitamin B1 brain injury; overdose after a break" },
  },
  enquiry: {
    opening: "Both drugs depress the nervous system, yet withdrawal from one can be fatal and from the other usually is not.",
    questions: [
      {
        question: "Why is alcohol withdrawal dangerous when opioid withdrawal, though severe, rarely is?",
        status: "established",
        answer: {
          beginner: "Alcohol acts on the brain's main calming and exciting systems everywhere, so losing it can cause fits and collapse. Opioids act on narrower systems, so stopping causes misery but not usually fits.",
          student: "Alcohol alters GABA-A and NMDA signalling throughout the cortex, so withdrawal produces global hyperexcitability with seizures and autonomic storm. Opioid withdrawal mainly reflects noradrenergic rebound and loss of gut and pain inhibition, which do not directly threaten life. Deaths around opioid withdrawal come mostly from dehydration in the frail or from overdose after tolerance is lost.",
          advanced: "The distinction is not absolute. Opioid withdrawal in pregnancy threatens the fetus, and precipitated withdrawal after an antagonist can be severe. Benzodiazepine and barbiturate withdrawal resemble alcohol withdrawal because they share the GABA-A mechanism.",
        },
        discriminate: "Seizures and delirium in a person thought to be withdrawing from opioids alone point to a second drug (alcohol or benzodiazepines) or another illness.",
        limits: "Why only a minority of dependent drinkers develop delirium tremens is not well explained; previous episodes are the best predictor.",
        claims: ["PSY-WDL-010"],
      },
    ],
  },
  sources: [S.cg100, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-WDL-010", text: "Neuroadaptation to alcohol (GABA-A and NMDA) and to opioids (noradrenergic rebound), the clinical features and time course of both withdrawal syndromes, withdrawal seizures and delirium tremens, Wernicke's encephalopathy and Korsakoff syndrome, and loss of opioid tolerance. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-WDL-001", text: "CG100 (alcohol withdrawal): admit for assisted withdrawal if at high risk of seizures or delirium tremens (lower threshold if vulnerable or 16 to 17; always under 16); dependent drinkers not admitted should avoid stopping suddenly. Consider CIWA-Ar alongside judgement. Consider a benzodiazepine or carbamazepine (clomethiazole inpatient only); symptom-triggered regimen in hospital. Delirium tremens: oral lorazepam first, parenteral lorazepam or haloperidol if persisting. Withdrawal seizures: consider quick-acting benzodiazepine; do not offer phenytoin. Thiamine: oral prophylaxis in acute withdrawal; parenteral then oral if malnourished or decompensated liver disease and attending ED or admitted; parenteral for at least 5 days for suspected Wernicke's encephalopathy.", source: "nice-cg100", locator: "Recommendations 1.1.1.1 to 1.1.1.4, 1.1.2.2, 1.1.3.1 to 1.1.3.4, 1.1.4.1, 1.1.5.1 to 1.1.5.3, 1.2.1.1 to 1.2.1.4", review: "unreviewed" },
    { id: "PSY-WDL-020", text: "Opioid withdrawal and substitution treatment (NICE CG52 and technology appraisals not read); blood tests; urine drug screen; relapse prevention drugs (CG115 not read); naloxone; pregnancy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
