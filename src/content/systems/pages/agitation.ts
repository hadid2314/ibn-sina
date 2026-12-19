import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Agitation: how arousal is regulated and how acute medical illness (delirium), intoxication or withdrawal, psychiatric
 * illness and unmet needs push it into agitation, with a safe first-hour approach: look for a medical cause, de-escalate,
 * and use medication or restrictive measures only as a last resort. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const agitation: TopicPage = {
  slug: "agitation",
  vignette: {
    text:
      "An 81-year-old woman is two days after surgery for a hip fracture. Overnight she became restless, shouted at staff, tried to climb out of bed and pulled out her cannula. Her daughter says she was 'sharp as a tack' before the fall. This morning she drifts off mid-sentence and cannot say the months of the year backwards. Temperature 38.2 °C, respiratory rate 24 per minute, oxygen saturation 89% on air, pulse 104 per minute. She has not passed urine since the catheter was removed.",
    question: "What is causing her agitation, and what should be done first?",
    reveal:
      "This is hyperactive delirium: an acute, fluctuating disturbance of attention and awareness caused by physical illness, here probably a chest infection with hypoxia and possibly urinary retention, on top of surgery, pain and opioids. The first steps are ABCDE, oxygen to target, capillary glucose, a search for the cause (examination, bladder scan, bloods, cultures, chest radiograph, medication review) and calm, consistent reassurance with her daughter present. Sedation is a last resort; treating the cause settles delirium.",
  },
  summary: {
    beginner:
      "Agitation means being very restless, tense and sometimes aggressive. It is a sign, not a diagnosis. The most important causes to find are a body illness affecting the brain (delirium), low sugar or oxygen, drugs or alcohol and their withdrawal, and mental illness such as psychosis or mania. People with dementia may become agitated because of pain or other needs they cannot express. Staying calm and finding the cause come before any sedating medicine.",
    student:
      "Agitation is excessive motor and verbal activity with inner tension. Always consider medical causes first: delirium (infection, hypoxia, hypoglycaemia, electrolyte disturbance, urinary retention, constipation, pain, drugs), intoxication (stimulants, alcohol), withdrawal (alcohol, benzodiazepines), head injury, and seizures. Psychiatric causes include psychosis, mania, severe anxiety and personality disorder. In dementia and learning disability, look for unmet needs. Assess safety, observations, capillary glucose, attention (for example with the 4AT) and mental state. Manage with de-escalation and environmental measures; if needed, offer oral medication, and use rapid tranquillisation and restraint only as a last resort, with physical monitoring afterwards and within mental capacity and mental health law.",
    advanced:
      "Delirium reflects acute failure of brain network function: cholinergic deficiency, relative dopamine excess, and inflammatory and stress responses that act on a vulnerable brain. Hypoactive delirium is commoner and more often missed than the agitated form. Antipsychotics treat the behaviour, not delirium itself, and are dangerous in Parkinson disease and dementia with Lewy bodies; benzodiazepines can worsen delirium except in alcohol or benzodiazepine withdrawal.",
  },
  normal: {
    beginner: "The brain keeps us alert but calm, and the thinking part of the brain keeps our reactions in check.",
    student:
      "Arousal is maintained by the ascending reticular activating system with noradrenergic, cholinergic, dopaminergic and histaminergic inputs. Limbic structures (amygdala) detect threat, and the prefrontal cortex inhibits impulsive responses.",
    advanced:
      "Attention depends on cholinergic and noradrenergic modulation of thalamocortical networks; small disturbances in these systems in older or damaged brains produce disproportionate disorganisation.",
  },
  keyPoints: [
    "Agitation is a sign: look for a medical cause first, especially delirium, hypoxia, hypoglycaemia, intoxication and withdrawal.",
    "Check capillary glucose and observations in every agitated patient.",
    "De-escalate first: calm voice, space, reduce stimulation, address needs; offer oral medication before intramuscular.",
    "Rapid tranquillisation and restraint are last resorts and need physical monitoring afterwards.",
    "Avoid antipsychotics in Parkinson disease and dementia with Lewy bodies.",
  ],
  mechanism: [
    {
      id: "arousal",
      kind: "trigger",
      label: "Arousal and threat responses held in check by the prefrontal cortex",
      why: {
        beginner: "When illness, drugs or fear upset the brain's alertness and control systems, a person can become agitated.",
        student: "Arousal (reticular activating system, noradrenaline, dopamine) and threat detection (amygdala) are normally regulated by prefrontal inhibition. Anything that raises arousal or weakens inhibition produces agitation.",
      },
      claims: ["PSP-AGI-010"],
    },
    {
      id: "delirium",
      kind: "process",
      label: "Acute illness disrupts brain networks (delirium)",
      from: [{ id: "arousal", verb: "is disrupted when", type: "causes" }],
      predict: "Why is an older person after surgery so much more likely to become delirious than a young adult with the same infection?",
      why: {
        beginner: "Infection, low oxygen, low sugar, drugs, pain or a full bladder can make the brain stop working properly for a while.",
        student: "Precipitants (infection, hypoxia, hypoglycaemia, electrolyte disturbance, urinary retention, constipation, pain, anticholinergic and sedative drugs) act on predisposing vulnerability (older age, dementia, frailty). Cholinergic deficiency, dopamine excess and inflammatory signalling disturb attention.",
      },
      claims: ["PSP-AGI-010"],
    },
    {
      id: "toxic",
      kind: "process",
      label: "Intoxication or withdrawal raises sympathetic drive",
      from: [{ id: "arousal", verb: "is overdriven by", type: "causes" }],
      why: {
        beginner: "Stimulant drugs, or stopping alcohol or sedatives suddenly, can make the brain and body race.",
        student: "Stimulants (cocaine, amfetamines) raise catecholamines; alcohol and benzodiazepine withdrawal remove GABA inhibition; anticholinergic and serotonergic toxicity also present with agitation.",
      },
      claims: ["PSP-AGI-010"],
    },
    {
      id: "psych",
      kind: "process",
      label: "Psychosis, mania or severe anxiety heighten threat and arousal",
      from: [{ id: "arousal", verb: "is heightened in", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Frightening beliefs or voices, an extremely high mood or overwhelming anxiety can make a person restless and defensive.",
        student: "Persecutory delusions and hallucinations (dopamine excess in mesolimbic pathways), manic overactivity and disinhibition, and panic all increase arousal. Intoxication often coexists.",
      },
      claims: ["PSP-AGI-010"],
    },
    {
      id: "needs",
      kind: "process",
      label: "Unmet needs in dementia or learning disability",
      from: [{ id: "arousal", verb: "is triggered by", type: "causes" }],
      why: {
        beginner: "Someone who cannot explain pain, hunger, a full bladder or fear may show it by becoming agitated.",
        student: "Behavioural and psychological symptoms of dementia often reflect pain, constipation, retention, unfamiliar surroundings, noise or sensory loss. The same applies in learning disability and autism.",
      },
      claims: ["PSP-AGI-010"],
    },
    {
      id: "inattention",
      kind: "sign",
      label: "Acute inattention and fluctuating awareness",
      from: [{ id: "delirium", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "The person cannot keep focused, and is muddled at some times and clearer at others.",
        student: "Acute onset, fluctuating course and inattention (months backwards, digit span) distinguish delirium from primary psychiatric illness; the 4AT is a quick bedside tool.",
      },
      claims: ["PSP-AGI-010", "PSP-AGI-020"],
    },
    {
      id: "autonomic",
      kind: "sign",
      label: "Tachycardia, hypertension, sweating, dilated pupils, fever",
      from: [{ id: "toxic", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "A fast pulse, sweating, big pupils and high temperature suggest drugs or withdrawal.",
        student: "Sympathomimetic toxicity and withdrawal give tachycardia, hypertension, sweating, mydriasis and hyperthermia; anticholinergic toxicity gives dry, hot skin and urinary retention.",
      },
      claims: ["PSP-AGI-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Low glucose, low oxygen, raised inflammatory markers or deranged electrolytes",
      from: [{ id: "delirium", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Simple bedside and blood tests often find the body problem behind the agitation.",
        student: "Capillary glucose, oxygen saturation, sodium, calcium, renal and liver function, inflammatory markers, cultures and a bladder scan find common precipitants.",
      },
      claims: ["PSP-AGI-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Injury, hyperthermia and rhabdomyolysis, or harm from sedation and restraint",
      from: [
        { id: "autonomic", verb: "can progress to", type: "risk" },
        { id: "psych", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "The person or others can be hurt, the body can overheat, and calming medicines or holding can themselves be dangerous.",
        student: "Falls, assault, self-harm; severe agitation with hyperthermia, acidosis and rhabdomyolysis; over-sedation, respiratory depression, arrhythmia (QT prolongation), aspiration and positional asphyxia after rapid tranquillisation or restraint.",
      },
      claims: ["PSP-AGI-010"],
    },
  ],
  mindMap: [
    { label: "Medical (delirium)", items: ["Infection", "Hypoxia", "Hypoglycaemia", "Electrolyte disturbance", "Urinary retention and constipation", "Pain", "Head injury", "Post-ictal state"] },
    { label: "Toxic", items: ["Stimulant intoxication", "Alcohol or benzodiazepine withdrawal", "Anticholinergic toxicity", "Serotonin syndrome"] },
    { label: "Psychiatric", items: ["Psychosis", "Mania", "Severe anxiety", "Personality disorder"] },
    { label: "Unmet needs", items: ["Dementia", "Learning disability", "Autism", "Sensory impairment"] },
    { label: "Red flags", items: ["Hypoxia or hypoglycaemia", "Fever or hyperthermia", "Head injury", "Fluctuating consciousness", "Weapons or threats", "Chest pain after stimulants"] },
    { label: "Key tests", items: ["Capillary glucose", "Observations and oxygen saturation", "4AT", "Bloods and cultures", "Bladder scan", "ECG"] },
  ],
  presentation: {
    symptoms: [
      { text: "Acute change from usual self over hours or days, worse at night", node: "delirium", presents: ["confusion-acute-and-chronic"] },
      { text: "Recent drug or alcohol use, or sudden stopping", node: "toxic", presents: ["substance-misuse"] },
      { text: "Frightening beliefs, voices, or overactivity with little sleep", node: "psych", presents: ["delusions", "hallucinations", "pressure-of-speech"] },
      { text: "Pain, constipation or a full bladder in someone who cannot say so", node: "needs", presents: ["constipation-presentation"] },
      { text: "Threats to others or to self", node: "harm", presents: ["thoughts-or-threats-to-harm-others", "suicidal-thoughts"] },
    ],
    signs: [
      { text: "Inattention, drowsiness alternating with restlessness, disorientation", node: "inattention" },
      { text: "Tachycardia, hypertension, sweating, dilated pupils, fever or tremor", node: "autonomic", presents: ["fever", "tremor"] },
      { text: "Head injury, focal neurology or signs of infection", node: "delirium", presents: ["head-injury"] },
      { text: "Pacing, clenched fists, raised voice, staring: escalating risk", node: "harm" },
    ],
    labs: [
      { text: "Low capillary glucose or oxygen saturation", node: "tests", claims: ["PSP-AGI-020"] },
      { text: "Hyponatraemia, hypercalcaemia, raised inflammatory markers, raised creatine kinase", node: "tests", claims: ["PSP-AGI-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations, oxygen saturation and capillary glucose",
        shows: {
          beginner: "Quick checks for low sugar, low oxygen, fever or a racing heart.",
          student: "Hypoglycaemia and hypoxia are rapidly reversible causes; fever, tachycardia and hypertension suggest infection or toxic causes.",
        },
        node: "tests",
        claims: ["PSP-AGI-020"],
      },
      { test: "Brief attention assessment (for example the 4AT) and collateral history of baseline", shows: "Separates delirium (acute inattention) from long-standing dementia or primary psychiatric illness.", node: "inattention", claims: ["PSP-AGI-001", "PSP-AGI-020"] },
      { test: "Medication and substance review", shows: "Anticholinergic, sedative and opioid drugs; recent intoxication or missed alcohol or benzodiazepines.", node: "toxic", claims: ["PSP-AGI-020"] },
    ],
    confirmatory: [
      { test: "Full blood count, urea and electrolytes, calcium, liver function, CRP, cultures, urinalysis, bladder scan, chest radiograph", shows: "Infection, electrolyte disturbance, retention and other precipitants.", node: "tests", claims: ["PSP-AGI-020"] },
      { test: "ECG and creatine kinase after stimulants, severe agitation or before and after antipsychotics", shows: "Arrhythmia, QT prolongation and rhabdomyolysis.", node: "harm", claims: ["PSP-AGI-020"] },
    ],
    definitive: [
      { test: "CT head for head injury, anticoagulation, focal signs or unexplained delirium", shows: "Intracranial bleeding or other structural cause.", node: "delirium", claims: ["PSP-AGI-020"] },
      { test: "Mental state examination and risk assessment once safe", shows: "Psychosis, mania or anxiety, and risk to self and others.", node: "psych", claims: ["PSP-AGI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Ensure safety of patient, staff and others; call for help early; ABCDE; treat hypoglycaemia and hypoxia", claims: ["PSP-AGI-020"] },
      { action: "Verbal de-escalation: calm, clear voice, space, reduced stimulation, listen, address pain, thirst, toileting and fear; involve family", claims: ["PSP-AGI-002", "PSP-AGI-020"] },
    ],
    firstLine: [
      { action: "Treat the underlying cause: infection, retention, constipation, pain, drug toxicity; stop or reduce offending medicines", claims: ["PSP-AGI-001", "PSP-AGI-020"] },
      { action: "Delirium care: orientation, glasses and hearing aids, sleep, hydration, mobility, consistent staff; avoid moving wards", claims: ["PSP-AGI-001", "PSP-AGI-020"] },
    ],
    definitive: [
      { action: "If distress or risk persists, offer oral medication first; rapid tranquillisation only as a last resort (intramuscular lorazepam, or haloperidol with promethazine if the ECG is normal and there is no heart disease), choosing benzodiazepines for alcohol withdrawal and avoiding antipsychotics in Parkinson disease or Lewy body dementia", claims: ["PSP-AGI-002", "PSP-AGI-020"] },
      { action: "After rapid tranquillisation or restraint, monitor pulse, blood pressure, breathing, temperature, hydration and consciousness at least hourly (every 15 minutes if sedated, intoxicated or physically unwell); record decisions and the legal basis (mental capacity or mental health law)", claims: ["PSP-AGI-002", "PSP-AGI-020"] },
    ],
    escalation: [
      { action: "Senior and critical care review for hyperthermia, rhabdomyolysis or failing airway; liaison psychiatry for psychiatric causes; police only when there is immediate danger that staff cannot manage", claims: ["PSP-AGI-020"] },
    ],
  },
  reasoning: [
    { answer: "Arousal systems keep us alert, the amygdala detects threat, and the prefrontal cortex inhibits impulsive responses." },
    { answer: "Acute illness, drugs or withdrawal, psychiatric illness or unmet needs raise arousal or weaken inhibition." },
    { answer: "Restlessness, aggression and loss of judgement put the patient and others at risk and delay treatment of the cause." },
    { answer: "Acute onset and inattention suggest delirium; autonomic signs suggest drugs or withdrawal; delusions or elation suggest psychosis or mania." },
    { answer: "Most likely in hospital: delirium, then alcohol withdrawal, intoxication, dementia with unmet needs, psychosis or mania. Most dangerous: hypoxia, hypoglycaemia, sepsis, head injury, stimulant toxicity, delirium tremens." },
    { answer: "Hypoxia or hypoglycaemia, fever or hyperthermia, head injury, fluctuating consciousness, weapons or threats, chest pain after stimulants." },
    { answer: "Make it safe, check glucose and oxygen, de-escalate, treat the cause; medication is a last resort, oral before intramuscular, with monitoring." },
    { answer: "Withdrawal calls for benzodiazepines; Parkinson disease or Lewy body dementia rules out antipsychotics; capacity and risk decide the legal framework." },
  ],
  twist: {
    change: "The same agitated woman has had Parkinson disease for ten years, and a junior doctor suggests haloperidol.",
    consequence: "Haloperidol can cause severe rigidity and worsen her condition; avoid it. Treat the cause, de-escalate, and if medication is unavoidable seek senior advice on a safer choice.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an older person with a chest infection can become acutely agitated and inattentive.",
      prompt: "What makes the older brain vulnerable, and what does the infection add?",
      keyPoints: ["Predisposing vulnerability: age, dementia, frailty", "Precipitant: infection, hypoxia, drugs", "Inflammatory signalling reaches the brain", "Cholinergic deficit and dopamine excess", "Attention networks fail: delirium"],
      model: "Older or damaged brains have less reserve. Infection brings hypoxia, inflammatory cytokines and often new drugs; these disturb cholinergic and dopaminergic signalling in attention networks. The result is delirium: acute, fluctuating inattention with agitation or drowsiness.",
      rule: "Vulnerable brain plus acute insult equals delirium.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old man with type 1 diabetes is brought in by friends: sweaty, shaking, aggressive and confused. He missed lunch after his usual insulin.",
      prompt: "What is the dangerous cause and the first test?",
      keyPoints: ["Insulin-treated diabetes", "Missed meal", "Sweating and tremor (adrenergic)", "Confusion and aggression (neuroglycopenic)", "Capillary glucose now"],
      model: "Hypoglycaemia. Check capillary glucose immediately and treat with fast-acting glucose by mouth if safe, or intravenous glucose or intramuscular glucagon if not.",
      answerLabel: "Hypoglycaemia",
      rule: "Every agitated patient: check the glucose.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 23-year-old man is brought from a nightclub, agitated and paranoid. Pulse 140 per minute, blood pressure 180/110 mmHg, temperature 39.1 °C, pupils dilated, skin sweaty. He has chest pain.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Stimulant (sympathomimetic) toxicity", why: "Correct. Tachycardia, hypertension, hyperthermia, sweating, mydriasis and chest pain after a night out." },
        { text: "Anticholinergic toxicity", why: "Skin is hot and dry, not sweaty.", errorType: "discrimination" },
        { text: "Opioid intoxication", why: "Causes sedation and small pupils.", errorType: "knowledge" },
        { text: "First episode of schizophrenia", why: "Does not explain the autonomic features and fever.", errorType: "discrimination" },
        { text: "Panic attack", why: "Does not cause fever of 39 °C or this degree of hypertension.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Sweaty, hot, fast and big pupils: sympathomimetic. Treat with benzodiazepines, cooling and an ECG and troponin for the chest pain.",
      rule: "Hot, sweaty, big pupils: stimulants.",
    },
    q4: {
      kind: "investigation",
      stem: "A 72-year-old woman on a medical ward becomes suddenly agitated and is trying to leave.",
      lead: "What is the first investigation?",
      options: [
        { text: "Capillary glucose and observations including oxygen saturation", why: "Correct. Hypoglycaemia and hypoxia are quick to find and fix." },
        { text: "CT head", why: "May be needed, but only after bedside checks.", errorType: "sequencing" },
        { text: "Urine drug screen", why: "Less likely and slower.", errorType: "sequencing" },
        { text: "Mini-Mental State Examination", why: "Not a delirium tool and not first.", errorType: "application" },
        { text: "EEG", why: "Not a first-line test.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Bedside checks first: reversible causes can be found in a minute.",
      rule: "Glucose, oxygen, then think.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old man with known schizophrenia is shouting and pacing in the emergency department but has not hurt anyone. Glucose and observations are normal.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Verbal de-escalation in a quieter space, then offer oral medication if needed", why: "Correct. Least restrictive first." },
        { text: "Immediate intramuscular sedation", why: "Restrictive options come after de-escalation and oral medication fail.", errorType: "sequencing" },
        { text: "Physical restraint by security", why: "Last resort, with risks of injury and asphyxia.", errorType: "sequencing" },
        { text: "Ask him to leave the department", why: "Leaves an unwell person and the public at risk.", errorType: "application" },
        { text: "Call the police", why: "For immediate danger that staff cannot manage.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Use the least restrictive approach that keeps everyone safe.",
      rule: "Talk first, tablets next, injections last.",
      safetyCritical: true,
    },
  },
  levels: {
    "Arousal and threat responses held in check by the prefrontal cortex": { beginner: "The brain keeps us calm and in control" },
    "Acute illness disrupts brain networks (delirium)": { beginner: "Body illness upsets the brain" },
    "Intoxication or withdrawal raises sympathetic drive": { beginner: "Drugs or withdrawal make the body race" },
    "Psychosis, mania or severe anxiety heighten threat and arousal": { beginner: "Mental illness raises alarm" },
    "Unmet needs in dementia or learning disability": { beginner: "Needs the person cannot express" },
    "Acute inattention and fluctuating awareness": { beginner: "Cannot focus, comes and goes" },
    "Tachycardia, hypertension, sweating, dilated pupils, fever": { beginner: "Racing pulse, sweating, big pupils" },
    "Low glucose, low oxygen, raised inflammatory markers or deranged electrolytes": { beginner: "Tests find the body problem" },
    "Injury, hyperthermia and rhabdomyolysis, or harm from sedation and restraint": { beginner: "Harm from agitation or its treatment" },
  },
  enquiry: {
    opening: "Delirium is common and often frightening for patients, yet many people later remember vivid details of it.",
    questions: [
      {
        question: "Does an episode of delirium cause lasting damage to memory and thinking?",
        status: "emerging",
        answer: {
          beginner: "After delirium, some people's memory gets worse faster than expected, but it is not yet clear whether delirium causes this or is a sign that the brain was already struggling.",
          student: "Delirium is associated with later cognitive decline and new dementia. It may unmask existing disease, add injury through inflammation and hypoxia, or both.",
          advanced: "Separating cause from marker is hard because people who develop delirium differ in many ways; studies that measure cognition before the illness suggest an independent effect, but residual confounding is likely.",
        },
        discriminate: "Does preventing delirium in a trial reduce later cognitive decline?",
        limits: "Baseline cognition is often unknown; follow-up is short and losses are high.",
        claims: ["PSP-AGI-010"],
      },
    ],
  },
  sources: [S.ng10, S.cg103, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-AGI-010", text: "Regulation of arousal and threat responses; delirium as predisposing vulnerability plus precipitant with cholinergic, dopaminergic and inflammatory mechanisms; sympathomimetic, anticholinergic and withdrawal states; psychosis, mania and anxiety as causes; unmet needs in dementia and learning disability; inattention and fluctuation as features of delirium; complications of agitation, rapid tranquillisation and restraint; association of delirium with later cognitive decline. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-AGI-001", text: "CG103: assess everyone on arrival in hospital or long-term care for risk (65 or older, past or present cognitive impairment or dementia, current hip fracture, severe illness) and observe at least daily for recent changes in cognition, perception, physical function or behaviour, watching for hypoactive delirium. Assess indicators with the 4AT (CAM-ICU or ICDSC in critical care and recovery). Prevention: a tailored multicomponent package within 24 hours of admission (orientation, hydration, oxygen, infection, mobility, pain, medicines review, nutrition, sensory aids, sleep) and familiar staff without unnecessary moves. Treatment: find and manage causes; reorientate and reassure; de-escalate distress first; if ineffective, consider short-term haloperidol (usually 1 week or less) at the lowest dose, minding MHRA advice on cardiac and neurological risks, especially in Parkinson's disease and Lewy body dementia. If delirium does not resolve, re-evaluate causes and assess for dementia. If delirium and dementia cannot be separated, treat the delirium first.", source: "nice-cg103", locator: "Recommendations 1.2.1, 1.3.1, 1.3.2, 1.4.1 to 1.4.13, 1.5.1, 1.6.1 to 1.6.4, 1.7.1 to 1.7.5", review: "unreviewed" },
    { id: "PSP-AGI-002", text: "De-escalation: one staff member leads communication, assesses safety and negotiates non-confrontationally, using a designated calm area (not a seclusion room). P.r.n. medicines are tailored, never routine on admission, with a specified maximum daily dose and interval. Rapid tranquillisation in adults: intramuscular lorazepam alone, or intramuscular haloperidol with intramuscular promethazine; use lorazepam if information is lacking, the person is antipsychotic-naive, or there is cardiovascular disease, a prolonged QT or no ECG. Prescribe a single dose and review its effect before repeating. Afterwards monitor pulse, blood pressure, respiratory rate, temperature, hydration and consciousness at least hourly, and every 15 minutes if the person seems asleep or sedated, has taken drugs or alcohol, has a physical health problem, was harmed by restraint, or the BNF maximum was exceeded.", source: "nice-ng10", locator: "Recommendations 1.3.10, 1.3.18 to 1.3.20 and 1.4.37 to 1.4.45", review: "unreviewed" },
    { id: "PSP-AGI-020", text: "Observations, oxygen saturation and capillary glucose first; 4AT and collateral history; medication review; bloods, cultures, urinalysis, bladder scan and chest radiograph; ECG and creatine kinase; CT head when indicated; mental state and risk assessment; safety and ABCDE; verbal de-escalation; treat the cause; delirium care measures; oral before intramuscular medication; rapid tranquillisation by local protocol as a last resort; benzodiazepines in withdrawal; avoid antipsychotics in Parkinson disease and Lewy body dementia; monitoring after rapid tranquillisation; legal basis under capacity or mental health law; escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
