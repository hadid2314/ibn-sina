import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Behaviour or personality change: how frontal and temporal networks support personality and social behaviour, and
 * how structural lesions, neurodegeneration, inflammatory or metabolic illness, psychiatric illness and drugs change
 * it. Emphasises finding an organic cause in new change later in life. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const behaviourPersonalityChange: TopicPage = {
  slug: "behaviour-personality-change",
  vignette: {
    text:
      "A 57-year-old accountant is brought to his GP by his wife. Over 18 months he has become tactless and rude, makes inappropriate jokes to strangers, has lost interest in their grandchildren and has started eating large amounts of sweets. He was dismissed from work after making careless decisions, but he can still recall recent events and finds his way around. He seems unconcerned. There is no history of mental illness, alcohol excess or head injury. Neurological examination is normal apart from a positive grasp reflex.",
    question: "What is the most likely cause of his personality change, and what should happen first?",
    reveal:
      "The pattern of early disinhibition, apathy, loss of empathy, change in eating habits and loss of insight, with memory relatively preserved, suggests behavioural variant frontotemporal dementia. New personality change in mid-life is organic until proven otherwise, so he needs bloods (including thyroid function, B12, calcium, glucose, liver and renal function, and syphilis and HIV serology when indicated), brain MRI to exclude a frontal tumour, stroke or hydrocephalus and to look for frontal and temporal atrophy, and referral to a memory or cognitive neurology service. Risk, driving, finances and support for his wife are part of the first plan.",
  },
  summary: {
    beginner:
      "When someone's personality or behaviour changes, for example becoming rude, careless, uninterested or impulsive when they were not before, it can be caused by a problem in the brain, like a growth, a stroke, an infection or a type of dementia. Mental illness and drugs or alcohol can also cause it. A new change in an adult, especially after middle age, needs a careful check for a brain cause.",
    student:
      "Personality and social behaviour depend on frontal (orbitofrontal, medial and dorsolateral prefrontal) and anterior temporal networks. Causes: structural (frontal tumour, subdural haematoma, stroke, traumatic brain injury, normal pressure hydrocephalus), neurodegenerative (behavioural variant frontotemporal dementia, Huntington disease, Alzheimer disease, dementia with Lewy bodies), inflammatory and infective (autoimmune encephalitis, herpes simplex encephalitis, HIV, neurosyphilis), metabolic and endocrine (thyroid disease, B12 deficiency, Wilson disease in the young), psychiatric (mania, depression, schizophrenia) and drugs (alcohol, stimulants, steroids, dopamine agonists causing impulse control disorders). Take a collateral history, examine neurologically (including primitive reflexes and frontal tests), screen bloods, and image the brain. Manage the cause, risk and carers.",
    advanced:
      "Orbitofrontal damage tends to give disinhibition and impulsivity, medial frontal and anterior cingulate damage apathy and loss of initiative, and dorsolateral damage poor planning and set-shifting, but lesions rarely respect these boundaries. Standard bedside cognitive tests may be normal in early frontal disease because they weight memory and orientation; collateral history and specific executive tests are more sensitive.",
  },
  normal: {
    beginner: "The front of the brain helps us behave appropriately, plan ahead, care about others and stop ourselves acting on impulse.",
    student:
      "Prefrontal networks integrate emotion, reward and social information to guide behaviour; the anterior temporal lobes support social knowledge and empathy. Personality is stable across adult life, so a marked change in an adult is a clinical sign.",
    advanced:
      "Frontal-subcortical circuits link prefrontal regions with the striatum and thalamus, so basal ganglia disease (Huntington disease, Parkinson disease) and white matter disease can cause frontal-type behavioural change.",
  },
  keyPoints: [
    "New personality change in an adult with no psychiatric history is organic until proven otherwise.",
    "Always get a collateral history: the patient often lacks insight.",
    "Look for headache, vomiting, papilloedema, focal signs, seizures or fever: these suggest an urgent structural or inflammatory cause.",
    "Behavioural variant frontotemporal dementia: early disinhibition, apathy and loss of empathy with relatively preserved memory.",
    "Ask about drugs: dopamine agonists can cause impulse control disorders.",
  ],
  mechanism: [
    {
      id: "frontal",
      kind: "trigger",
      label: "Frontal and temporal networks shape personality and social behaviour",
      why: {
        beginner: "When the parts of the brain that control behaviour are damaged or affected by illness, personality can change.",
        student: "Prefrontal and anterior temporal networks and their links to the basal ganglia support inhibition, motivation, empathy and planning; any process disrupting them changes behaviour.",
      },
      claims: ["PSP-BPC-010"],
    },
    {
      id: "structural",
      kind: "process",
      label: "A structural lesion damages the frontal lobes (tumour, bleed, stroke, injury, hydrocephalus)",
      from: [{ id: "frontal", verb: "is damaged when", type: "causes" }],
      predict: "Why can a large frontal tumour grow for a long time before causing weakness or other focal signs?",
      why: {
        beginner: "A growth, a bleed, a stroke or a head injury can press on or damage the front of the brain.",
        student: "Frontal meningioma or glioma, chronic subdural haematoma, anterior cerebral artery stroke, traumatic brain injury and normal pressure hydrocephalus. The frontal lobes are relatively silent, so behaviour may change before focal signs appear.",
      },
      claims: ["PSP-BPC-010"],
    },
    {
      id: "degen",
      kind: "process",
      label: "Neurodegeneration of frontal and temporal lobes (frontotemporal dementia, Huntington disease)",
      from: [{ id: "frontal", verb: "degenerates in", type: "causes" }],
      why: {
        beginner: "Some dementias first affect the front of the brain, so behaviour changes before memory.",
        student: "Behavioural variant frontotemporal dementia often begins before 65; a family history is common. Huntington disease (autosomal dominant) can begin with irritability and depression before chorea. Alzheimer disease and dementia with Lewy bodies can also change behaviour.",
      },
      claims: ["PSP-BPC-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Inflammatory, infective or metabolic disease disturbs brain function",
      from: [{ id: "frontal", verb: "is disturbed by", type: "causes" }],
      why: {
        beginner: "Infections, the immune system attacking the brain, or problems with hormones or vitamins can change behaviour.",
        student: "Autoimmune encephalitis (for example anti-NMDA receptor), herpes simplex encephalitis, HIV and neurosyphilis; thyroid disease, B12 deficiency, hepatic encephalopathy, Wilson disease in young people.",
      },
      claims: ["PSP-BPC-010"],
    },
    {
      id: "psychdrug",
      kind: "process",
      label: "Psychiatric illness or drugs change behaviour",
      from: [{ id: "frontal", verb: "is also changed by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Mental illnesses and some drugs and medicines can change how a person behaves.",
        student: "Mania (disinhibition), depression (withdrawal, irritability), schizophrenia (negative symptoms), alcohol-related brain damage, stimulants, corticosteroids, and dopamine agonists (gambling, hypersexuality, compulsive shopping).",
      },
      claims: ["PSP-BPC-010"],
    },
    {
      id: "behaviour",
      kind: "symptom",
      label: "Disinhibition, apathy, loss of empathy, impulsive or compulsive behaviour",
      from: [
        { id: "structural", verb: "produces", type: "causes" },
        { id: "degen", verb: "produces", type: "causes" },
      ],
      why: {
        beginner: "Saying or doing inappropriate things, losing interest, not caring about others, overeating or spending.",
        student: "Frontal syndromes: disinhibition, apathy, loss of empathy, stereotyped or ritualistic behaviour, hyperorality, and poor planning, usually with little insight.",
      },
      claims: ["PSP-BPC-010"],
    },
    {
      id: "neurosigns",
      kind: "sign",
      label: "Primitive reflexes, focal deficits, papilloedema, chorea or seizures",
      from: [
        { id: "structural", verb: "is revealed by", type: "reveals" },
        { id: "inflam", verb: "is revealed by", type: "reveals" },
      ],
      why: {
        beginner: "The doctor may find signs on examining the nervous system that point to a brain cause.",
        student: "Grasp, pout and palmomental reflexes; frontal tests (verbal fluency, Luria sequence); focal weakness; papilloedema with raised intracranial pressure; gait apraxia and incontinence in hydrocephalus; chorea in Huntington disease; seizures or fever in encephalitis.",
      },
      claims: ["PSP-BPC-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Brain imaging shows a lesion or frontotemporal atrophy; bloods find metabolic causes",
      from: [{ id: "neurosigns", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A brain scan and blood tests look for the cause.",
        student: "MRI (or CT if MRI is not available urgently) shows tumour, bleed, infarct, hydrocephalus or atrophy; bloods screen thyroid, B12, calcium, glucose, liver and renal function, and syphilis and HIV; lumbar puncture, EEG and autoantibodies when encephalitis is possible.",
      },
      claims: ["PSP-BPC-020"],
    },
    {
      id: "risk",
      kind: "complication",
      label: "Raised intracranial pressure, harm to self or others, exploitation and carer breakdown",
      from: [
        { id: "structural", verb: "can cause", type: "risk" },
        { id: "behaviour", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "A growth can raise pressure in the head; changed behaviour can lead to accidents, debts, being taken advantage of and exhausted families.",
        student: "Brain herniation from an expanding lesion; risky driving, financial loss, exploitation, offending, self-neglect; carer stress and safeguarding concerns.",
      },
      claims: ["PSP-BPC-010"],
    },
  ],
  mindMap: [
    { label: "Structural", items: ["Frontal tumour", "Chronic subdural haematoma", "Stroke", "Traumatic brain injury", "Normal pressure hydrocephalus"] },
    { label: "Neurodegenerative", items: ["Behavioural variant frontotemporal dementia", "Huntington disease", "Alzheimer disease", "Dementia with Lewy bodies"] },
    { label: "Inflammatory, infective, metabolic", items: ["Autoimmune encephalitis", "Herpes simplex encephalitis", "HIV and neurosyphilis", "Thyroid disease", "B12 deficiency", "Wilson disease"] },
    { label: "Psychiatric and drugs", items: ["Mania", "Depression", "Schizophrenia", "Alcohol-related brain damage", "Dopamine agonists", "Corticosteroids"] },
    { label: "Red flags", items: ["Headache with vomiting or papilloedema", "Focal signs", "Seizures", "Fever", "Rapid progression", "Age over 50 with no psychiatric history"] },
    { label: "Key tests", items: ["Collateral history", "Neurological and cognitive examination", "Bloods including thyroid, B12, calcium", "MRI brain", "Lumbar puncture and EEG if encephalitis possible"] },
  ],
  presentation: {
    symptoms: [
      { text: "Rude, tactless or sexually inappropriate behaviour new for this person", node: "behaviour" },
      { text: "Loss of interest and initiative, emotional coldness", node: "behaviour", presents: ["altered-mood"] },
      { text: "Overeating, sweet craving, compulsive spending or gambling", node: "psychdrug", presents: ["addiction"] },
      { text: "Morning headache, vomiting or new seizures", node: "structural", presents: ["headache", "fits-seizures"] },
      { text: "Memory problems, confusion or difficulty with complex tasks", node: "degen", presents: ["memory-loss", "confusion-acute-and-chronic"] },
      { text: "Fever, new psychiatric symptoms and odd movements in a young adult", node: "inflam", presents: ["fever", "involuntary-movements"] },
    ],
    signs: [
      { text: "Grasp, pout or palmomental reflexes; poor verbal fluency", node: "neurosigns" },
      { text: "Papilloedema, focal weakness or gait apraxia with urinary incontinence", node: "neurosigns", presents: ["abnormal-gait"] },
      { text: "Chorea, or orofacial dyskinesia with reduced consciousness", node: "neurosigns" },
      { text: "Self-neglect or signs of exploitation", node: "risk", presents: ["self-neglect"] },
    ],
    labs: [
      { text: "Frontal mass, subdural collection, infarct, enlarged ventricles or frontotemporal atrophy on imaging", node: "imaging", claims: ["PSP-BPC-020"] },
      { text: "Abnormal thyroid function, low B12, positive syphilis or HIV serology", node: "imaging", claims: ["PSP-BPC-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Collateral history from family, and full neurological and cognitive examination including frontal tests",
        shows: {
          beginner: "Family describe what has changed; the examination looks for signs of a brain problem.",
          student: "Timeline, onset (sudden or gradual), insight, risk and family history; bedside frontal tests and primitive reflexes; screening cognitive tests may miss early frontal disease.",
        },
        node: "neurosigns",
        claims: ["PSP-BPC-001", "PSP-BPC-020"],
      },
      { test: "Bloods: full blood count, renal and liver function, calcium, glucose, thyroid function, B12 and folate; syphilis and HIV serology when indicated", shows: "Reversible metabolic, endocrine and infective causes.", node: "imaging", claims: ["PSP-BPC-001", "PSP-BPC-020"] },
      { test: "Medication, alcohol and drug review", shows: "Dopamine agonists, steroids, alcohol and illicit drugs.", node: "psychdrug", claims: ["PSP-BPC-020"] },
    ],
    confirmatory: [
      { test: "MRI brain (urgent CT if red flags and MRI is not quickly available)", shows: "Tumour, subdural haematoma, stroke, hydrocephalus, or frontal and temporal atrophy.", node: "imaging", claims: ["PSP-BPC-020"] },
      { test: "Lumbar puncture, EEG and autoantibodies when encephalitis is possible", shows: "Inflammatory CSF, encephalopathic or epileptiform EEG, specific antibodies.", node: "inflam", claims: ["PSP-BPC-020"] },
    ],
    definitive: [
      { test: "Specialist cognitive neurology or memory service assessment, with neuropsychology and genetic testing when appropriate", shows: "Confirms the dementia subtype or other cause; genetic counselling for familial frontotemporal dementia or Huntington disease.", node: "degen", claims: ["PSP-BPC-001", "PSP-BPC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Red flags (raised pressure signs, focal deficit, seizures, fever, rapid decline): same-day medical assessment and urgent imaging; treat suspected encephalitis without waiting for results", claims: ["PSP-BPC-020"] },
      { action: "Assess risk to self and others, driving, finances and dependants; consider safeguarding", claims: ["PSP-BPC-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: neurosurgical referral for tumour or subdural haematoma, stroke care, correction of metabolic causes, reduction of a dopamine agonist under specialist advice", claims: ["PSP-BPC-020"] },
      { action: "Refer psychiatric causes to mental health services; address alcohol and drug use", claims: ["PSP-BPC-020"] },
    ],
    definitive: [
      { action: "Neurodegenerative causes: diagnosis and support through specialist services, structured routines, carer education, occupational therapy; medicines for behaviour only with specialist advice", claims: ["PSP-BPC-001", "PSP-BPC-020"] },
      { action: "Advance care planning, lasting power of attorney while capacity allows, and assessment of capacity for specific decisions", claims: ["PSP-BPC-020"] },
    ],
    escalation: [
      { action: "Carer support and social care assessment; mental health law only if a mental disorder causes serious risk that cannot be managed otherwise; advise on informing the driving licensing agency", claims: ["PSP-BPC-020"] },
    ],
  },
  reasoning: [
    { answer: "Frontal and anterior temporal networks, linked with the basal ganglia, control inhibition, motivation, empathy and planning." },
    { answer: "A structural lesion, neurodegeneration, inflammation or infection, metabolic disease, psychiatric illness or drugs disrupt these networks." },
    { answer: "Disinhibition, apathy, loss of empathy and poor judgement, usually without insight, with risks to the person, family and others." },
    { answer: "Collateral history of change from baseline; frontal signs, focal deficits, papilloedema, chorea or seizures point to the cause." },
    { answer: "Most likely: dementia (frontotemporal or Alzheimer), psychiatric illness, alcohol or drugs. Most dangerous: frontal tumour, subdural haematoma, encephalitis, stroke." },
    { answer: "Headache with vomiting or papilloedema, focal signs, seizures, fever, rapid progression, onset in later life with no psychiatric history." },
    { answer: "Exclude treatable organic causes with bloods and imaging, manage risk, treat the cause, and support carers." },
    { answer: "Red flags demand urgent imaging; encephalitis needs immediate treatment; a drug cause changes the medicine; capacity shapes decisions." },
  ],
  twist: {
    change: "The same man's change has developed over three weeks, and he now has morning headaches, vomiting and blurred discs on fundoscopy.",
    consequence: "Raised intracranial pressure from a frontal mass is likely. He needs same-day assessment and urgent brain imaging, then neurosurgical referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why damage to the frontal lobes causes disinhibition and apathy rather than weakness or numbness.",
      prompt: "What does the prefrontal cortex do, and which areas are motor or sensory?",
      keyPoints: ["Prefrontal cortex is not primary motor or sensory cortex", "Orbitofrontal regions inhibit inappropriate responses", "Medial frontal regions drive motivation", "Damage removes inhibition and initiative", "Focal signs appear only when motor areas are reached"],
      model: "The prefrontal cortex is association cortex, not primary motor or sensory cortex. Orbitofrontal regions suppress socially inappropriate responses, so damage causes disinhibition; medial frontal and cingulate regions drive motivation, so damage causes apathy. Weakness appears only when a lesion reaches the motor strip or its pathways, which is why frontal lesions can grow silently.",
      rule: "Front of the brain: the brakes and the engine of behaviour.",
    },
    q2: {
      kind: "recognition",
      stem: "A 49-year-old woman has become irritable and apathetic over two months. She now has headaches on waking with vomiting. Fundoscopy shows bilateral papilloedema.",
      prompt: "What is the most dangerous likely cause and the first step?",
      keyPoints: ["Recent personality change", "Morning headache and vomiting", "Papilloedema", "Raised intracranial pressure from a frontal mass", "Urgent imaging and neurosurgical referral"],
      model: "A frontal space-occupying lesion such as a meningioma or glioma causing raised intracranial pressure. She needs same-day assessment and urgent brain imaging, then neurosurgical referral.",
      answerLabel: "Frontal tumour with raised intracranial pressure",
      rule: "Personality change plus papilloedema: scan today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 24-year-old woman develops anxiety, insomnia and paranoid ideas over a week, then a seizure, odd mouth movements and fluctuating consciousness. She had a flu-like illness beforehand. No drug use.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Autoimmune (anti-NMDA receptor) encephalitis", why: "Correct. Prodrome, psychiatric symptoms, seizures, dyskinesia and reduced consciousness." },
        { text: "First episode of schizophrenia", why: "Seizures, dyskinesia and fluctuating consciousness point to an organic cause.", errorType: "discrimination" },
        { text: "Mania", why: "Does not cause seizures or reduced consciousness.", errorType: "discrimination" },
        { text: "Drug-induced psychosis", why: "She has no drug history and has neurological signs.", errorType: "reading" },
        { text: "Functional neurological disorder", why: "A diagnosis made on positive features after organic causes are excluded, not here.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Psychiatric symptoms with seizures, movement disorder or reduced consciousness need investigation for encephalitis.",
      rule: "Psychosis plus seizures: think encephalitis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 62-year-old man with no psychiatric history has become disinhibited and careless over a year. Bloods are normal.",
      lead: "Which investigation is most useful next?",
      options: [
        { text: "MRI brain", why: "Correct. Excludes structural lesions and shows frontotemporal atrophy." },
        { text: "Mini-Mental State Examination alone", why: "Often normal in early frontal disease.", errorType: "knowledge" },
        { text: "EEG", why: "Not first-line without seizures or suspected encephalitis.", errorType: "application" },
        { text: "Urine drug screen alone", why: "Unlikely to explain a year of change in a 62-year-old.", errorType: "discrimination" },
        { text: "Refer for psychotherapy", why: "Organic causes must be excluded first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "New personality change in later life needs brain imaging.",
      rule: "New personality, older adult: image the brain.",
    },
    q5: {
      kind: "management",
      stem: "A 66-year-old man with Parkinson disease, treated with a dopamine agonist, has started gambling heavily and spending large sums online, which is out of character.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Reduce the dopamine agonist under specialist advice and involve the family", why: "Correct. An impulse control disorder caused by the dopamine agonist." },
        { text: "Stop all Parkinson medicines immediately", why: "Abrupt withdrawal risks severe rigidity and a withdrawal syndrome.", errorType: "application" },
        { text: "Start an antidepressant", why: "Does not address the cause.", errorType: "mechanism" },
        { text: "Refer to gambling support only", why: "Misses the drug cause.", errorType: "knowledge" },
        { text: "Increase the dopamine agonist", why: "Would worsen the behaviour.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Dopamine agonists can cause gambling, hypersexuality and compulsive shopping; reduce carefully with specialist input.",
      rule: "Parkinson drug, new gambling: the agonist.",
      safetyCritical: true,
    },
  },
  levels: {
    "Frontal and temporal networks shape personality and social behaviour": { beginner: "The front of the brain shapes behaviour" },
    "A structural lesion damages the frontal lobes (tumour, bleed, stroke, injury, hydrocephalus)": { beginner: "Growth, bleed or injury in the brain" },
    "Neurodegeneration of frontal and temporal lobes (frontotemporal dementia, Huntington disease)": { beginner: "A dementia affecting the front of the brain" },
    "Inflammatory, infective or metabolic disease disturbs brain function": { beginner: "Infection, inflammation or body chemistry" },
    "Psychiatric illness or drugs change behaviour": { beginner: "Mental illness or medicines" },
    "Disinhibition, apathy, loss of empathy, impulsive or compulsive behaviour": { beginner: "Rude, uncaring or impulsive" },
    "Primitive reflexes, focal deficits, papilloedema, chorea or seizures": { beginner: "Signs of a brain problem" },
    "Brain imaging shows a lesion or frontotemporal atrophy; bloods find metabolic causes": { beginner: "Scans and blood tests find the cause" },
    "Raised intracranial pressure, harm to self or others, exploitation and carer breakdown": { beginner: "Danger to the person and family" },
  },
  enquiry: {
    opening: "People with frontotemporal dementia often seem unaware of the changes that are obvious to everyone around them.",
    questions: [
      {
        question: "Why do people with frontal lobe disease so often lack insight into their own change?",
        status: "emerging",
        answer: {
          beginner: "The same parts of the brain that control behaviour also help us notice and judge our own behaviour, so when they are damaged, the person may not see the change.",
          student: "Self-monitoring and awareness depend on frontal, insular and anterior cingulate networks; damage to them impairs both behaviour and recognition of that behaviour.",
          advanced: "Loss of insight may reflect failure to update a stored model of oneself as well as impaired monitoring; imaging studies link it to right frontal and insular atrophy, but the cognitive mechanism is not settled.",
        },
        discriminate: "Does the degree of right frontal and insular atrophy predict loss of insight better than overall disease severity?",
        limits: "Insight is hard to measure and depends on the gap between patient and carer reports.",
        claims: ["PSP-BPC-010"],
      },
    ],
  },
  sources: [S.ng97, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-BPC-010", text: "Frontal, temporal and frontal-subcortical networks in personality and social behaviour; frontal syndromes; structural, neurodegenerative, inflammatory, infective, metabolic, psychiatric and drug causes of personality change, including behavioural variant frontotemporal dementia, Huntington disease, autoimmune encephalitis and dopamine agonist impulse control disorders; primitive reflexes and frontal signs; complications; loss of insight. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-BPC-001", text: "History from the person and an informant; examination, blood and urine tests and a validated brief cognitive instrument, a normal score not ruling dementia out; exclude reversible causes before memory service referral; neurology for rapidly progressive dementia; structural imaging; further subtype tests only when they would change management; group cognitive stimulation therapy; no acupuncture or supplements; acetylcholinesterase inhibitors and memantine for Alzheimer's disease; DLB, vascular and FTD medicine rules; structured assessment and psychosocial approaches for distress; antipsychotics only for harm or severe distress with 6-weekly review.", source: "nice-ng97", locator: "Recommendations 1.2.1 to 1.2.27, 1.4.2, 1.4.5, 1.4.6, 1.5.2 to 1.5.6, 1.5.10 to 1.5.15, 1.6.1, 1.7.1 to 1.7.7", review: "unreviewed" },
    { id: "PSP-BPC-020", text: "Collateral history and neurological and cognitive examination; bloods including thyroid function, B12, calcium, glucose and syphilis and HIV serology when indicated; medication and substance review; MRI or urgent CT brain; lumbar puncture, EEG and autoantibodies for possible encephalitis; specialist cognitive assessment and genetic testing; same-day assessment for red flags; risk, driving, finance and safeguarding; treat the cause; dopamine agonist reduction under specialist advice; support, advance care planning, lasting power of attorney and capacity; carer support and mental health law in general terms. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
