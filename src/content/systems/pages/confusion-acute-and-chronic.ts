import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Confusion, acute and chronic (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against guidance.
 */
export const confusionAcuteAndChronic: TopicPage = {
  slug: "confusion-acute-and-chronic",
  vignette: {
    text:
      "An 84-year-old woman who lives alone and manages her own shopping is brought in by her daughter. Since yesterday she has been muddled, drowsy one moment and pulling at her clothes the next, and last night she said there were children in the bedroom. She cannot keep her attention on a question. Her temperature is 37.9 °C and she has been passing small amounts of strong-smelling urine.",
    question: "Is this acute or chronic confusion, what is the likely cause, and what should be done first?",
    reveal:
      "Delirium: an acute, fluctuating disturbance of attention and awareness, here probably triggered by infection. Assess with ABCDE and capillary glucose, screen for delirium (for example with the 4AT), look for all the causes (infection, medicines, retention, constipation, pain, dehydration, electrolytes), treat them, and use non-drug measures. Her previous independence makes dementia alone unlikely; review cognition once she has recovered.",
  },
  summary: {
    beginner:
      "Confusion means not thinking clearly. When it comes on over hours or days and comes and goes, it is usually caused by an illness in the body, such as infection or a medicine, and is called delirium. When it comes on slowly over months or years, it is usually dementia. The two often happen together.",
    student:
      "Acute confusion (delirium) is an acute, fluctuating disturbance of attention and awareness caused by a physical illness, medicine or withdrawal; it can be hyperactive, hypoactive (often missed) or mixed. Chronic confusion over months suggests dementia (Alzheimer's disease, vascular, Lewy body, frontotemporal) or a reversible mimic (hypothyroidism, B12 deficiency, depression, normal pressure hydrocephalus, subdural haematoma). Dementia is the strongest risk factor for delirium. Causes of delirium are usually multiple: infection, drugs (anticholinergics, opioids, sedatives), alcohol or benzodiazepine withdrawal, hypoxia, hypoglycaemia, electrolyte disturbance (sodium, calcium), urinary retention, constipation, pain, stroke and head injury.",
    advanced:
      "Delirium is associated with longer admissions, institutional care, accelerated cognitive decline and death. Antipsychotics do not shorten delirium and carry risks; they are reserved for distress or danger when other measures fail, and avoided in Lewy body dementia and Parkinson's disease. Prevention through hydration, sleep, mobility, orientation, glasses and hearing aids works better than any medicine.",
  },
  normal: {
    beginner: "Being alert and able to pay attention depends on the brainstem keeping the brain awake and the brain having enough oxygen, sugar and the right chemical balance.",
    student:
      "Arousal comes from the ascending reticular activating system; attention and orientation depend on widespread cortical and thalamic networks with cholinergic and other neurotransmitter input. These networks are sensitive to systemic inflammation, hypoxia, glucose, electrolytes and drugs.",
    advanced: "Reduced cholinergic reserve, as in Alzheimer's disease and old age, explains why anticholinergic burden and minor illness tip vulnerable brains into delirium.",
  },
  keyPoints: [
    "Acute onset, fluctuation and inattention: delirium until proven otherwise.",
    "Hypoactive delirium (quiet and drowsy) is common and easily missed.",
    "Always check capillary glucose and look for infection, drugs, retention, constipation, pain and electrolytes.",
    "Gradual decline over months with normal attention: think dementia and its reversible mimics.",
    "Use non-drug measures first; avoid antipsychotics in Lewy body dementia and Parkinson's disease.",
  ],
  mechanism: [
    {
      id: "networks",
      kind: "trigger",
      label: "Arousal and attention networks need oxygen, glucose and balanced chemistry",
      why: {
        beginner: "Clear thinking depends on a healthy, well-supplied brain.",
        student: "Widespread network function is vulnerable to systemic insults, especially when cognitive reserve is reduced by age or dementia.",
      },
      claims: ["NEP-CONF-010"],
    },
    {
      id: "systemic",
      kind: "process",
      label: "Infection, hypoxia and metabolic upset disturb brain function",
      from: [{ id: "networks", verb: "are disrupted by", type: "causes" }],
      why: {
        beginner: "Infections, low oxygen, dehydration and salt imbalance upset the brain even when the infection is elsewhere.",
        student: "Systemic inflammation, hypoxia, hypo- or hyperglycaemia, hyponatraemia, hypercalcaemia, uraemia and hepatic encephalopathy disturb neurotransmission.",
      },
      claims: ["NEP-CONF-010"],
    },
    {
      id: "drugs",
      kind: "process",
      label: "Medicines, intoxication and withdrawal",
      from: [{ id: "networks", verb: "are disrupted by", type: "causes" }],
      why: {
        beginner: "Some tablets, alcohol, and stopping alcohol or sleeping tablets suddenly can all cause confusion.",
        student: "Anticholinergics, opioids, benzodiazepines, steroids and polypharmacy; alcohol or benzodiazepine withdrawal gives hyperactive delirium with tremor and autonomic overactivity.",
      },
      claims: ["NEP-CONF-010"],
    },
    {
      id: "structural",
      kind: "process",
      label: "Acute brain lesion: stroke, subdural haematoma, encephalitis",
      from: [{ id: "networks", verb: "are damaged directly by", type: "causes" }],
      why: {
        beginner: "A bleed, stroke or brain infection can cause sudden confusion, sometimes with other signs.",
        student: "Look for focal signs, headache, head injury, anticoagulation, fever with neck stiffness or seizures.",
      },
      claims: ["NEP-CONF-010"],
    },
    {
      id: "degeneration",
      kind: "process",
      label: "Neurodegeneration: slowly progressive dementia",
      from: [{ id: "networks", verb: "are slowly lost in", type: "causes" }],
      why: {
        beginner: "In dementia brain cells are gradually lost, so memory and thinking slowly worsen over months to years.",
        student: "Alzheimer's (early episodic memory loss), vascular (stepwise), Lewy body (fluctuation, visual hallucinations, parkinsonism), frontotemporal (behaviour or language). Attention is relatively preserved early, unlike delirium.",
      },
      claims: ["NEP-CONF-010"],
    },
    {
      id: "inattention",
      kind: "sign",
      label: "Acute onset, fluctuation and inattention identify delirium",
      from: [
        { id: "systemic", verb: "present as", type: "causes" },
        { id: "drugs", verb: "present as", type: "causes" },
        { id: "structural", verb: "present as", type: "causes" },
      ],
      predict: "Two patients get today's date wrong. One cannot recite the months backwards; the other can. Which is more likely to have delirium?",
      why: {
        beginner: "A delirious person cannot keep focus and their state changes through the day.",
        student: "Screen with a tool such as the 4AT (alertness, abbreviated mental test, months backwards, acute change or fluctuation). Inattention is the core feature; collateral history establishes the baseline.",
      },
      claims: ["NEP-CONF-010", "NEP-CONF-020"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Glucose, bloods, urine, imaging find the triggers",
      from: [{ id: "inattention", verb: "prompts a search with", type: "reveals" }],
      why: {
        beginner: "Tests look for infection, sugar and salt problems, and bleeding in the brain.",
        student: "Capillary glucose, FBC, CRP, sodium, calcium, renal and liver function, blood gases if hypoxic, cultures, ECG, bladder scan; CT head if focal signs, head injury, anticoagulation or no other cause. Urine dipstick alone is unreliable in older people.",
      },
      claims: ["NEP-CONF-020"],
    },
    {
      id: "reversible",
      kind: "lab",
      label: "Dementia screen excludes reversible mimics",
      from: [{ id: "degeneration", verb: "is assessed with", type: "reveals" }],
      why: {
        beginner: "Some slow confusion is caused by treatable problems such as an underactive thyroid or low vitamin B12.",
        student: "FBC, B12 and folate, thyroid function, calcium, glucose, renal and liver function; screen for depression; brain imaging in the memory service.",
      },
      claims: ["NEP-CONF-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Falls, harm, longer stay and lasting cognitive decline",
      from: [{ id: "inattention", verb: "if unrecognised leads to", type: "risk" }],
      why: {
        beginner: "Confused people fall, get hurt and may not fully recover their previous thinking.",
        student: "Delirium increases falls, pressure ulcers, institutionalisation, mortality and the later risk of dementia.",
      },
      claims: ["NEP-CONF-010"],
    },
  ],
  mindMap: [
    { label: "Acute: systemic", items: ["Infection", "Hypoxia", "Hypo- or hyperglycaemia", "Hyponatraemia or hypercalcaemia", "Dehydration", "Urinary retention", "Constipation", "Pain"] },
    { label: "Acute: drugs", items: ["Anticholinergics", "Opioids", "Benzodiazepines", "Alcohol or benzodiazepine withdrawal"] },
    { label: "Acute: brain", items: ["Stroke", "Subdural haematoma", "Encephalitis or meningitis", "Post-ictal state"] },
    { label: "Chronic", items: ["Alzheimer's disease", "Vascular dementia", "Lewy body dementia", "Frontotemporal dementia", "Hypothyroidism", "B12 deficiency", "Depression", "Normal pressure hydrocephalus"] },
    { label: "Red flags", items: ["Reduced consciousness", "Focal neurological signs", "Fever with neck stiffness", "Head injury or anticoagulation", "Hypoglycaemia"] },
    { label: "Key tests", items: ["4AT", "Capillary glucose", "FBC, CRP, sodium, calcium", "Bladder scan", "CT head when indicated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Collateral history: baseline cognition and how quickly things changed", node: "inattention", presents: ["memory-loss"] },
      { text: "Fever, cough, urinary symptoms, pain, constipation", node: "systemic", presents: ["fever"] },
      { text: "New or changed medicines, alcohol intake, recent stopping of alcohol or sedatives", node: "drugs", presents: ["substance-misuse"] },
      { text: "Falls, head injury or anticoagulant use", node: "structural", presents: ["head-injury", "falls"] },
      { text: "Gradual decline in memory, planning or behaviour over months", node: "degeneration", presents: ["behaviour-personality-change"] },
    ],
    signs: [
      { text: "Inattention, fluctuating alertness, disorganised thinking", node: "inattention", presents: ["agitation", "hallucinations"] },
      { text: "Drowsy, quiet and withdrawn (hypoactive delirium)", node: "inattention", presents: ["decreased-loss-of-consciousness"] },
      { text: "Focal neurological signs or neck stiffness", node: "structural" },
      { text: "Palpable bladder, faecal loading, hypoxia, dehydration", node: "systemic" },
      { text: "Tremor, sweating and tachycardia after stopping alcohol", node: "drugs", presents: ["tremor"] },
    ],
    labs: [
      { text: "Raised CRP and white cells, low sodium, raised calcium or abnormal glucose", node: "screen" },
      { text: "Low B12 or abnormal thyroid function in chronic confusion", node: "reversible" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment, capillary glucose, observations and a delirium screen such as the 4AT",
        shows: {
          beginner: "Quick checks for low sugar, low oxygen and infection, and a short test of attention.",
          student: "Identifies immediately treatable causes and confirms delirium; collateral history establishes the baseline.",
        },
        node: "inattention",
        claims: ["NEP-CONF-001"],
      },
      { test: "FBC, CRP, sodium, potassium, calcium, glucose, renal and liver function; blood cultures if febrile; ECG; bladder scan", shows: "Infection, metabolic causes, retention.", node: "screen", claims: ["NEP-CONF-020"] },
    ],
    confirmatory: [
      { test: "Chest X-ray and urine culture guided by symptoms; arterial blood gas if hypoxic or drowsy", shows: "Source of infection, hypoxia or hypercapnia.", node: "systemic", claims: ["NEP-CONF-020"] },
      { test: "CT head with focal signs, head injury, anticoagulation, or no cause found", shows: "Stroke, subdural haematoma, mass.", node: "structural", claims: ["NEP-CONF-020"] },
    ],
    definitive: [
      { test: "For chronic confusion: B12, folate and thyroid function, cognitive assessment and referral to a memory service", shows: "Reversible mimics and the dementia subtype.", node: "reversible", claims: ["NEP-CONF-002"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat hypoxia, hypoglycaemia and sepsis at once; if alcohol misuse, give parenteral thiamine", claims: ["NEP-CONF-020"] },
      { action: "Review all medicines and stop or reduce those that can cause delirium where safe", claims: ["NEP-CONF-001", "NEP-CONF-020"] },
    ],
    firstLine: [
      { action: "Treat every cause found: infection, retention, constipation, pain, dehydration, electrolytes", claims: ["NEP-CONF-001", "NEP-CONF-020"] },
      { action: "Non-drug care: familiar people, orientation, glasses and hearing aids, sleep, hydration, early mobilisation, avoid unnecessary moves and catheters", claims: ["NEP-CONF-001"] },
    ],
    definitive: [
      { action: "Short-term low-dose antipsychotic only if the patient is distressed or at risk of harm and other measures fail; avoid in Lewy body dementia and Parkinson's disease", claims: ["NEP-CONF-001", "NEP-CONF-020"] },
      { action: "Assess mental capacity for each decision and act in the person's best interests when they lack it", claims: ["NEP-CONF-020"] },
    ],
    escalation: [
      { action: "Senior review for reduced consciousness, suspected intracranial cause or alcohol withdrawal with seizures; memory service referral once delirium resolves if cognition remains impaired", claims: ["NEP-CONF-020"] },
    ],
  },
  reasoning: [
    { answer: "Arousal and attention depend on well-supplied cortical and brainstem networks with balanced neurotransmission." },
    { answer: "Systemic illness, drugs, withdrawal or a brain lesion disrupt these networks acutely; neurodegeneration erodes them slowly." },
    { answer: "Inattention, disorganised thinking, altered alertness and perception, with falls and harm." },
    { answer: "Acute fluctuating confusion with inattention (delirium), or gradual progressive decline (dementia)." },
    { answer: "Most likely: infection, medicines, dehydration, constipation or retention on a background of dementia. Most dangerous: hypoglycaemia, hypoxia, sepsis, intracranial bleed, encephalitis, alcohol withdrawal and Wernicke encephalopathy." },
    { answer: "Reduced consciousness, focal signs, fever with neck stiffness, head injury on anticoagulants, seizures." },
    { answer: "Correct what kills first, find and treat all causes, protect with non-drug care, and use medicines sparingly." },
    { answer: "Persistent impairment after recovery, or a gradual course, needs a memory assessment rather than a delirium screen." },
  ],
  twist: {
    change: "The same woman fell three weeks ago, takes apixaban, and her confusion has crept up over that time with headache and drowsiness.",
    consequence: "Subacute confusion after a fall on an anticoagulant suggests chronic subdural haematoma: CT head urgently and discuss anticoagulant reversal and neurosurgical referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a urinary tract infection can cause confusion in an 85-year-old with mild dementia but not in a healthy 30-year-old.",
      prompt: "What does the older brain lack?",
      keyPoints: ["Systemic inflammation affects brain function", "Reduced cognitive and cholinergic reserve with age and dementia", "A small insult tips a vulnerable brain into network failure", "Inattention and fluctuation result"],
      model: "Systemic inflammation and its mediators disturb neurotransmission in the brain. A young brain has enough reserve to cope; an old brain, with dementia and reduced cholinergic reserve, crosses the threshold with a much smaller insult, so attention networks fail and delirium results.",
      rule: "Delirium = vulnerability + insult.",
    },
    q2: {
      kind: "recognition",
      stem: "A 76-year-old with type 2 diabetes on gliclazide is found sweaty, confused and aggressive on the ward at 6 am.",
      prompt: "What must be checked first?",
      keyPoints: ["Sulfonylurea", "Sweating and confusion", "Hypoglycaemia", "Capillary glucose and treat"],
      model: "Hypoglycaemia. Check capillary glucose immediately and treat; sulfonylurea hypoglycaemia can be prolonged and needs monitoring.",
      answerLabel: "Hypoglycaemia",
      rule: "Confused? Check the glucose.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 80-year-old man has two years of gradually worsening memory. His family say his attention is good and he is the same morning and evening.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Dementia", why: "Correct. Gradual progressive decline with preserved attention." },
        { text: "Delirium", why: "Delirium is acute and fluctuating with inattention.", errorType: "discrimination" },
        { text: "Transient global amnesia", why: "Lasts hours, not years.", errorType: "knowledge" },
        { text: "Hypoglycaemia", why: "Causes episodic, not progressive, confusion.", errorType: "reading" },
        { text: "Alcohol withdrawal", why: "Acute and hyperactive, days after stopping.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Time course and attention separate dementia from delirium; reversible mimics still need excluding.",
      rule: "Slow and attentive: dementia. Fast and fluctuating: delirium.",
    },
    q4: {
      kind: "investigation",
      stem: "A 79-year-old has become confused over two days. She is drowsy, has no fever, and takes oxybutynin and codeine. Abdominal examination finds a tender mass rising out of the pelvis.",
      lead: "Which simple test is most useful next?",
      options: [
        { text: "Bladder scan", why: "Correct. Anticholinergic and opioid medicines can cause retention, which itself causes delirium." },
        { text: "Urine dipstick only", why: "Unreliable in older people and misses the retention.", errorType: "application" },
        { text: "CT abdomen", why: "A bedside test answers the question first.", errorType: "sequencing" },
        { text: "EEG", why: "Not indicated.", errorType: "knowledge" },
        { text: "Memory clinic referral", why: "Delirium must be treated first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Retention is a common, reversible cause; catheterise if confirmed and review the drugs.",
      rule: "Confused and anticholinergics: scan the bladder.",
    },
    q5: {
      kind: "management",
      stem: "An 85-year-old with Lewy body dementia is admitted with pneumonia and is agitated at night.",
      lead: "Which is the best approach?",
      options: [
        { text: "Treat the pneumonia and use non-drug measures; avoid antipsychotics", why: "Correct. Antipsychotics can cause severe reactions in Lewy body dementia." },
        { text: "Haloperidol at night", why: "Dangerous sensitivity to antipsychotics in Lewy body dementia.", errorType: "knowledge" },
        { text: "Physical restraint", why: "Increases harm and distress.", errorType: "application" },
        { text: "Move to a side room at the far end of the ward and stop visitors", why: "Isolation and unfamiliarity worsen delirium.", errorType: "mechanism" },
        { text: "A long-acting benzodiazepine every night", why: "Benzodiazepines worsen delirium except in alcohol or benzodiazepine withdrawal.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Treat the cause and use environmental measures; antipsychotics carry particular risk in Lewy body dementia and Parkinson's disease.",
      rule: "Lewy bodies: no antipsychotics.",
      safetyCritical: true,
    },
  },
  levels: {
    "Arousal and attention networks need oxygen, glucose and balanced chemistry": { beginner: "Clear thinking needs a well-supplied brain" },
    "Infection, hypoxia and metabolic upset disturb brain function": { beginner: "Illness in the body upsets the brain" },
    "Medicines, intoxication and withdrawal": { beginner: "Tablets, alcohol or stopping them" },
    "Acute brain lesion: stroke, subdural haematoma, encephalitis": { beginner: "A bleed, stroke or brain infection" },
    "Neurodegeneration: slowly progressive dementia": { beginner: "Slow loss of brain cells" },
    "Acute onset, fluctuation and inattention identify delirium": { beginner: "Sudden, up-and-down, cannot focus" },
    "Glucose, bloods, urine, imaging find the triggers": { beginner: "Tests find the trigger" },
    "Dementia screen excludes reversible mimics": { beginner: "Check for treatable slow causes" },
    "Falls, harm, longer stay and lasting cognitive decline": { beginner: "Falls, injury and slower recovery" },
  },
  enquiry: {
    opening: "People who have had delirium are more likely to develop dementia later, and people with dementia are more likely to get delirium.",
    questions: [
      {
        question: "Does delirium itself damage the brain, or does it only reveal dementia that was already developing?",
        status: "debated",
        answer: {
          beginner: "We do not know whether delirium harms the brain or just shows that the brain was already struggling.",
          student: "Both explanations fit the association. Delirium may unmask hidden neurodegeneration, or the inflammation and stress of delirium may accelerate it.",
          advanced: "Studies that adjust for baseline cognition still find faster decline after delirium, and markers of neuronal injury can rise during it, which supports some direct harm. Residual confounding by unmeasured pre-existing disease is hard to exclude.",
        },
        discriminate: "Whether successful delirium prevention reduces later dementia would separate cause from marker.",
        limits: "Baseline cognition is rarely measured before an emergency admission.",
        claims: ["NEP-CONF-010"],
      },
    ],
  },
  sources: [S.ng97, S.cg103, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-CONF-010", text: "Arousal and attention networks; delirium as acute fluctuating inattention arising from vulnerability plus insult; hyperactive and hypoactive delirium; causes of delirium; dementia subtypes and reversible mimics; outcomes of delirium and its relation to later dementia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-CONF-001", text: "CG103: assess everyone on arrival in hospital or long-term care for risk (65 or older, past or present cognitive impairment or dementia, current hip fracture, severe illness) and observe at least daily for recent changes in cognition, perception, physical function or behaviour, watching for hypoactive delirium. Assess indicators with the 4AT (CAM-ICU or ICDSC in critical care and recovery). Prevention: a tailored multicomponent package within 24 hours of admission (orientation, hydration, oxygen, infection, mobility, pain, medicines review, nutrition, sensory aids, sleep) and familiar staff without unnecessary moves. Treatment: find and manage causes; reorientate and reassure; de-escalate distress first; if ineffective, consider short-term haloperidol (usually 1 week or less) at the lowest dose, minding MHRA advice on cardiac and neurological risks, especially in Parkinson's disease and Lewy body dementia. If delirium does not resolve, re-evaluate causes and assess for dementia. If delirium and dementia cannot be separated, treat the delirium first.", source: "nice-cg103", locator: "Recommendations 1.2.1, 1.3.1, 1.3.2, 1.4.1 to 1.4.13, 1.5.1, 1.6.1 to 1.6.4, 1.7.1 to 1.7.5", review: "unreviewed" },
    { id: "NEP-CONF-002", text: "History from the person and an informant; examination, blood and urine tests and a validated brief cognitive instrument, a normal score not ruling dementia out; exclude reversible causes before memory service referral; neurology for rapidly progressive dementia; structural imaging; further subtype tests only when they would change management; group cognitive stimulation therapy; no acupuncture or supplements; acetylcholinesterase inhibitors and memantine for Alzheimer's disease; DLB, vascular and FTD medicine rules; structured assessment and psychosocial approaches for distress; antipsychotics only for harm or severe distress with 6-weekly review.", source: "nice-ng97", locator: "Recommendations 1.2.1 to 1.2.27, 1.4.2, 1.4.5, 1.4.6, 1.5.2 to 1.5.6, 1.5.10 to 1.5.15, 1.6.1, 1.7.1 to 1.7.7", review: "unreviewed" },
    { id: "NEP-CONF-020", text: "Assessment and management of confusion: ABCDE, capillary glucose, delirium screen such as the 4AT, blood tests, bladder scan, cultures, CT head when indicated; medicine review, treatment of all causes, non-drug measures, sparing short-term antipsychotic use with avoidance in Lewy body dementia and Parkinson's disease; thiamine in alcohol misuse; mental capacity assessment; dementia screen and memory service referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
