import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Dementias: Alzheimer's disease, vascular, Lewy body and frontotemporal dementia. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against a guideline.
 */
export const dementias: TopicPage = {
  slug: "dementias",
  vignette: {
    text:
      "A 76-year-old retired teacher comes with her husband. Over 18 months she has begun repeating questions, has missed two hospital appointments and recently got lost driving to her sister's house, a route she has used for years. She has stopped cooking because she forgets the steps. She is cheerful and thinks her memory is 'fine for my age'. Neurological examination is normal. She recalls none of three words after five minutes.",
    question: "Why is it new information that she loses, and what must be excluded before a diagnosis is made?",
    reveal:
      "Dementia, most likely Alzheimer's disease. The disease begins in the medial temporal lobe, including the hippocampus, which lays down new memories, so recent events are lost first while older memories and social manner are kept. Before referral to a memory service, reversible contributors should be looked for: depression, delirium, medicines, hypothyroidism, vitamin B12 deficiency and other metabolic causes.",
  },
  summary: {
    beginner:
      "Dementia is a gradual loss of memory, thinking and everyday abilities caused by diseases that damage the brain. Alzheimer's disease is the commonest; others are caused by small strokes (vascular dementia), by Lewy bodies, or by damage to the front and sides of the brain (frontotemporal dementia). There is no cure, but support, planning and some medicines help people live better.",
    student:
      "Dementia is an acquired, progressive decline in cognition severe enough to impair daily function, in clear consciousness. Alzheimer's disease: insidious loss of episodic memory, then language, visuospatial and executive function; amyloid plaques, tau tangles and a cholinergic deficit. Vascular dementia: stepwise or subcortical decline with vascular risk factors, slowed thinking, executive dysfunction and gait disturbance. Dementia with Lewy bodies (DLB): fluctuating cognition, recurrent visual hallucinations, parkinsonism, rapid eye movement (REM) sleep behaviour disorder and severe sensitivity to antipsychotics. Frontotemporal dementia (FTD): younger onset, with personality and behaviour change or progressive aphasia, and memory relatively spared early. Assessment: history with an informant, a brief cognitive test, bloods to exclude reversible causes, then referral to a memory service and structural imaging. Acetylcholinesterase inhibitors (donepezil, rivastigmine, galantamine) are used in mild to moderate Alzheimer's disease and memantine in moderate to severe disease.",
    advanced:
      "Mixed pathology is the rule in older people, and clinical syndromes map imperfectly to pathology. Atypical Alzheimer's presentations (posterior cortical atrophy, logopenic aphasia) spare memory early. Biomarkers (cerebrospinal fluid amyloid and tau, amyloid PET, emerging blood tests) can show Alzheimer pathology years before symptoms. Antibodies that clear amyloid slow decline modestly in early disease in trials, with a risk of brain swelling and bleeding; their place in routine practice remains contested.",
  },
  normal: {
    beginner: "Different parts of the brain handle memory, language, planning and behaviour. They work through billions of connections between nerve cells.",
    student:
      "The hippocampus and medial temporal lobe encode new episodic memories; the frontal lobes handle planning, judgement and social behaviour; the temporal and parietal lobes handle language and visuospatial skills. Cholinergic projections from the basal forebrain support attention and memory. Some slowing of recall is normal with age, but function is preserved.",
    advanced: "Cognitive reserve (education, occupation, social engagement) lets some people tolerate substantial pathology before symptoms appear, which then seem to progress faster.",
  },
  keyPoints: [
    "Dementia = progressive cognitive decline plus loss of everyday function, in clear consciousness.",
    "Alzheimer's: recent memory first. Vascular: stepwise, slowed, gait. Lewy body: fluctuation, visual hallucinations, parkinsonism. Frontotemporal: behaviour or language, younger.",
    "Exclude delirium, depression, medicines and reversible metabolic causes.",
    "Acetylcholinesterase inhibitors help Alzheimer's and Lewy body dementia, not frontotemporal dementia.",
    "Antipsychotics can cause severe reactions in Lewy body dementia.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Age, genes and vascular risk factors",
      why: {
        beginner: "Getting older is the biggest risk. Family genes, high blood pressure, diabetes, smoking, hearing loss and little exercise add to it.",
        student: "Age is the dominant risk. APOE e4 raises the risk of Alzheimer's disease; rare autosomal dominant mutations cause young-onset Alzheimer's and some FTD. Modifiable risks include hypertension, diabetes, smoking, obesity, inactivity, hearing loss, alcohol excess, low educational attainment and head injury.",
      },
      claims: ["NEU-DEM-010"],
    },
    {
      id: "protein",
      kind: "process",
      label: "Misfolded proteins accumulate, or small vessels fail",
      from: [{ id: "risk", verb: "over years lead to", type: "causes" }],
      why: {
        beginner: "Faulty proteins clump in and around nerve cells, or the small blood vessels feeding the brain become blocked.",
        student: "Alzheimer's: extracellular amyloid-beta plaques and intracellular neurofibrillary tangles of hyperphosphorylated tau. DLB: alpha-synuclein Lewy bodies in cortex and brainstem. FTD: tau or TDP-43 inclusions. Vascular: large infarcts, lacunes and diffuse white matter ischaemia.",
      },
      claims: ["NEU-DEM-010"],
    },
    {
      id: "loss",
      kind: "process",
      label: "Synapses and neurones are lost in a regional pattern",
      from: [{ id: "protein", verb: "causes", type: "causes" }],
      predict: "Alzheimer's pathology starts in the medial temporal lobe. Which ability would you expect to fail first?",
      why: {
        beginner: "Nerve cells lose their connections and die. Where this starts decides the first symptoms.",
        student: "Alzheimer's: medial temporal then temporoparietal cortex. FTD: frontal and anterior temporal lobes. DLB: posterior cortex and nigrostriatal pathway. Vascular: frontal-subcortical circuits. Symptoms follow anatomy, not the protein.",
      },
      claims: ["NEU-DEM-010"],
    },
    {
      id: "ach",
      kind: "process",
      label: "Cholinergic deficit",
      from: [{ id: "loss", verb: "includes loss of basal forebrain neurones, giving a", type: "causes" }],
      why: {
        beginner: "The brain makes less of a chemical messenger, acetylcholine, that memory and attention rely on. Some medicines top it up.",
        student: "Loss of cholinergic neurones in the nucleus basalis reduces cortical acetylcholine in Alzheimer's disease and, more markedly, in DLB. Acetylcholinesterase inhibitors raise synaptic acetylcholine; they give symptomatic benefit without altering progression.",
      },
      claims: ["NEU-DEM-010"],
    },
    {
      id: "memory",
      kind: "symptom",
      label: "Memory loss and other cognitive decline",
      from: [
        { id: "loss", verb: "is experienced as", type: "causes" },
        { id: "ach", verb: "contributes to", type: "worsens" },
      ],
      why: "Forgetting recent events and conversations, repetition, misplacing items, getting lost, word-finding difficulty, and trouble with planning and sequencing. Insight is often reduced.",
      claims: ["NEU-DEM-010"],
    },
    {
      id: "function",
      kind: "sign",
      label: "Loss of independence in daily activities",
      from: [{ id: "memory", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Complicated tasks go first, such as managing money, medicines and cooking. Later, washing and dressing need help.",
        student: "Functional decline is what separates dementia from mild cognitive impairment. Instrumental activities (finances, medicines, driving, cooking) are lost before basic self-care.",
      },
      claims: ["NEU-DEM-010"],
    },
    {
      id: "atrophy",
      kind: "lab",
      label: "Low cognitive test score; atrophy or vascular change on imaging",
      from: [{ id: "loss", verb: "is shown by", type: "reveals" }],
      why: "Cognitive testing documents the domains affected. MRI shows medial temporal atrophy in Alzheimer's, frontal and temporal atrophy in FTD, and infarcts or white matter disease in vascular dementia; it also excludes tumour, subdural haematoma and hydrocephalus.",
      claims: ["NEU-DEM-010"],
    },
    {
      id: "bpsd",
      kind: "complication",
      label: "Distress and behaviour change; falls, swallowing failure, infection",
      from: [
        { id: "loss", verb: "as it spreads causes", type: "risk" },
        { id: "function", verb: "progresses to", type: "risk" },
      ],
      why: "Agitation, aggression, wandering, sleep disturbance, delusions and hallucinations are common and distressing. Late disease brings immobility, incontinence, dysphagia and aspiration pneumonia. Dementia is a life-limiting illness. Carer strain is considerable.",
      claims: ["NEU-DEM-010"],
    },
  ],
  mindMap: [
    { label: "Alzheimer's disease", items: ["Recent memory loss first", "Insidious and steady", "Amyloid plaques and tau tangles", "Medial temporal atrophy"] },
    { label: "Vascular dementia", items: ["Stepwise or subcortical decline", "Vascular risk factors", "Slowed thinking", "Gait disturbance", "Infarcts or white matter change"] },
    { label: "Dementia with Lewy bodies", items: ["Fluctuating cognition", "Visual hallucinations", "Parkinsonism", "REM sleep behaviour disorder", "Antipsychotic sensitivity"] },
    { label: "Frontotemporal dementia", items: ["Onset often under 65", "Disinhibition, apathy, loss of empathy", "Progressive aphasia", "Family history in some"] },
    { label: "Reversible mimics", items: ["Depression", "Delirium", "Medicines", "Hypothyroidism", "Vitamin B12 deficiency", "Normal pressure hydrocephalus", "Subdural haematoma"] },
  ],
  presentation: {
    symptoms: [
      { text: "Forgetting recent events, repeating questions, missing appointments", node: "memory", presents: ["memory-loss"] },
      { text: "Change in personality, loss of empathy, disinhibition or apathy", node: "loss", presents: ["behaviour-personality-change"] },
      { text: "Word-finding difficulty or loss of word meaning", node: "memory", presents: ["speech-and-language-problems"] },
      { text: "Well-formed visual hallucinations, acting out dreams", node: "protein", presents: ["hallucinations", "sleep-problems"] },
      { text: "Struggling with finances, medicines, cooking or driving", node: "function", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
    ],
    signs: [
      { text: "Impaired recall and orientation on cognitive testing, with normal alertness", node: "atrophy", presents: ["confusion-acute-and-chronic"] },
      { text: "Parkinsonism: bradykinesia, rigidity, shuffling gait", node: "protein", presents: ["abnormal-gait"] },
      { text: "Focal signs or a small-stepped gait in vascular disease", node: "protein" },
      { text: "Self-neglect, weight loss, recurrent falls", node: "bpsd", presents: ["self-neglect", "falls"] },
    ],
    labs: [
      { text: "Routine blood tests usually normal; they exclude reversible causes", node: "atrophy" },
      { text: "MRI: medial temporal atrophy, lobar atrophy or vascular change", node: "atrophy" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from the person and someone who knows them, with a brief validated cognitive test",
        shows: {
          beginner: "The story from a relative and a short memory test show what has changed and how daily life is affected.",
          student: "Onset, pace, first symptom, function, mood, medicines, alcohol and risk (driving, safeguarding). A brief test documents impairment; a normal score never rules dementia out on its own.",
        },
        node: "memory",
        claims: ["NEU-DEM-001", "NEU-DEM-020"],
      },
      { test: "Blood tests: full blood count, urea and electrolytes, calcium, liver function, glucose or HbA1c, thyroid function, vitamin B12 and folate; screen for delirium and depression; medicines review", shows: "Reversible or contributing causes (blood and urine tests), including delirium, depression, sight or hearing loss and medicines with anticholinergic burden, must be investigated before referral.", node: "atrophy", claims: ["NEU-DEM-001", "NEU-DEM-020"] },
    ],
    confirmatory: [
      { test: "Referral to a memory service for specialist assessment and structural imaging, unless dementia is well established and the subtype clear; rapidly progressive dementia goes to neurology for CJD testing", shows: "Confirms the diagnosis and subtype and excludes tumour, subdural haematoma and hydrocephalus.", node: "atrophy", claims: ["NEU-DEM-001", "NEU-DEM-020"] },
    ],
    definitive: [
      { test: "Only where the subtype is uncertain and knowing it would change management: 123I-FP-CIT SPECT for suspected DLB, FDG-PET or perfusion SPECT (or CSF tau and amyloid for Alzheimer's), MRI for vascular dementia; no APOE genotyping or EEG", shows: "Reduced striatal dopamine transporter uptake supports DLB; patterns of hypometabolism separate Alzheimer's from FTD; cerebrospinal fluid markers support Alzheimer pathology.", node: "protein", claims: ["NEU-DEM-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat reversible contributors, review and reduce medicines that impair cognition, and address immediate risks: driving, safeguarding, wandering, medicines safety", claims: ["NEU-DEM-020"] },
    ],
    firstLine: [
      { action: "Share the diagnosis sensitively; a named care co-ordinator, information, carer assessment and support, and group cognitive stimulation therapy for mild to moderate dementia (no acupuncture, ginseng, vitamin E or herbal remedies)", claims: ["NEU-DEM-001", "NEU-DEM-020"] },
      { action: "Alzheimer's disease, mild to moderate: an acetylcholinesterase inhibitor (donepezil, rivastigmine or galantamine), started on specialist advice, usually the cheapest. Memantine alone for moderate disease when these are not tolerated, and for severe disease; added to an acetylcholinesterase inhibitor (consider in moderate, offer in severe). Do not stop because of severity alone", detail: "Cholinergic adverse effects include nausea, diarrhoea, bradycardia and syncope; check the pulse and ECG history before starting.", claims: ["NEU-DEM-001", "NEU-DEM-020"] },
      { action: "DLB: donepezil or rivastigmine (memantine if these are not tolerated). Vascular dementia: control vascular risk factors; cholinesterase inhibitors or memantine only with suspected comorbid Alzheimer's, Parkinson's dementia or DLB. FTD: neither", claims: ["NEU-DEM-001", "NEU-DEM-020"] },
    ],
    definitive: [
      { action: "Plan ahead while the person has capacity: lasting power of attorney, advance care planning, wishes about future care; the person must inform the DVLA", claims: ["NEU-DEM-020"] },
      { action: "Distress and behaviour change: look for a cause (pain, infection, constipation, unmet need, environment) and use non-drug approaches first", claims: ["NEU-DEM-001"] },
    ],
    escalation: [
      { action: "An antipsychotic only for risk of harm or severe distress from agitation, hallucinations or delusions, after discussing benefits and harms; lowest dose, shortest time, reassessed at least every 6 weeks and stopped without clear benefit. In DLB and Parkinson's dementia they can cause severe sensitivity reactions", claims: ["NEU-DEM-001", "NEU-DEM-020"] },
      { action: "Advanced dementia: palliative approach, careful hand-feeding in preference to tube feeding, and anticipatory planning for infections and hospital admission", claims: ["NEU-DEM-020"] },
    ],
  },
  reasoning: [
    { answer: "Memory, language, planning and behaviour depend on specific cortical regions and their connections, supported by cholinergic input." },
    { answer: "Abnormal proteins or vascular injury cause progressive loss of synapses and neurones in a region-specific pattern." },
    { answer: "Cognition fails in the domains served by the affected regions, then everyday function, then behaviour, mobility and swallowing." },
    { answer: "Insidious decline over months to years noticed by others, with a first symptom that points to the subtype." },
    { answer: "Delirium, depression, mild cognitive impairment, medicines, hypothyroidism, B12 deficiency, normal pressure hydrocephalus, subdural haematoma, tumour." },
    { answer: "Rapid progression over weeks, onset under 65, focal signs, headache, or new incontinence with gait disturbance need urgent specialist assessment and imaging." },
    { answer: "Exclude the reversible, name the subtype, support the person and carer, give symptomatic medicines where they work, and plan ahead." },
    { answer: "Subtype decides the medicine; hallucinations with parkinsonism mean avoiding antipsychotics; loss of capacity moves decisions to best interests." },
  ],
  twist: {
    change: "The patient is instead a 58-year-old accountant whose memory tests well, but who has started making crude remarks to strangers, overeats sweet foods and seems indifferent to his wife's distress.",
    consequence: "Early change in personality and social conduct with preserved memory points to behavioural variant frontotemporal dementia. He needs specialist assessment and imaging; cholinesterase inhibitors are not used, and a family history should be asked about.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with early Alzheimer's disease can describe their wedding day in detail but not what they ate for breakfast.",
      prompt: "Where does the pathology start, and what does that region do?",
      keyPoints: ["Pathology begins in the medial temporal lobe and hippocampus", "The hippocampus encodes new episodic memories", "Remote memories are consolidated in neocortex and spared early", "As pathology spreads, older memories and other domains fail"],
      model: "Alzheimer pathology begins in the entorhinal cortex and hippocampus, which are needed to lay down new episodic memories. Long-established memories are stored across the neocortex and no longer depend on the hippocampus, so they are spared until the disease spreads.",
      rule: "New memories need the hippocampus; old ones do not.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man has a year of variable confusion, with some days much better than others. He sees small animals in the living room, shouts and thrashes in his sleep, and walks with small steps and reduced arm swing.",
      prompt: "What is the likely diagnosis and which class of medicine is dangerous for him?",
      keyPoints: ["Fluctuating cognition", "Visual hallucinations", "Parkinsonism and REM sleep behaviour disorder", "Dementia with Lewy bodies: avoid antipsychotics"],
      model: "Dementia with Lewy bodies. Antipsychotics can cause severe, sometimes fatal, sensitivity reactions with rigidity, sedation and confusion. A cholinesterase inhibitor often helps both cognition and hallucinations.",
      answerLabel: "Dementia with Lewy bodies",
      rule: "Fluctuation, hallucinations, parkinsonism: Lewy bodies.",
    },
    q3: {
      kind: "management",
      stem: "A 79-year-old woman has been diagnosed with mild Alzheimer's disease by the memory service. Her pulse is 72 beats per minute and regular and her ECG is normal.",
      lead: "Which medicine is most appropriate to offer?",
      options: [
        { text: "Donepezil", why: "Correct. An acetylcholinesterase inhibitor is first line for mild to moderate Alzheimer's disease." },
        { text: "Memantine", why: "Used for moderate disease when cholinesterase inhibitors are unsuitable, and for severe disease.", errorType: "sequencing" },
        { text: "Risperidone", why: "An antipsychotic for severe distress or risk, not a treatment for cognition.", errorType: "application" },
        { text: "Amitriptyline", why: "Antimuscarinic effects worsen cognition.", errorType: "mechanism" },
        { text: "Ginkgo biloba", why: "Not an established treatment.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Cholinesterase inhibitors give modest symptomatic benefit. Bradycardia and conduction disease need caution.",
      rule: "Mild to moderate Alzheimer's: cholinesterase inhibitor.",
    },
    q4: {
      kind: "investigation",
      stem: "A 68-year-old man has six months of poor concentration and forgetfulness. He is tired, has gained weight, feels cold and has a slow pulse.",
      lead: "Which test is most likely to reveal a reversible cause?",
      options: [
        { text: "Thyroid function tests", why: "Correct. Hypothyroidism causes cognitive slowing and is treatable." },
        { text: "Dopamine transporter scan", why: "Used when DLB is suspected; nothing here suggests it.", errorType: "application" },
        { text: "Cerebrospinal fluid amyloid and tau", why: "A specialist test for subtype, not a first step.", errorType: "sequencing" },
        { text: "APOE genotype", why: "A risk marker, not a diagnostic test.", errorType: "knowledge" },
        { text: "Electroencephalogram", why: "Not a routine dementia test.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Basic bloods precede referral so that treatable contributors are not missed.",
      rule: "Check thyroid and B12 before calling it dementia.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 72-year-old man with hypertension, diabetes and a previous transient ischaemic attack has had cognitive decline that worsened abruptly on two occasions, with slowed thinking, poor planning and a small-stepped gait. Memory is only mildly affected.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Vascular dementia", why: "Correct. Stepwise course, vascular risk, executive slowing and gait change." },
        { text: "Alzheimer's disease", why: "Usually gradual, with early prominent memory loss.", errorType: "discrimination" },
        { text: "Frontotemporal dementia", why: "Presents with behaviour or language change, usually younger.", errorType: "discrimination" },
        { text: "Dementia with Lewy bodies", why: "Would have fluctuation, hallucinations and parkinsonism.", errorType: "reading" },
        { text: "Normal ageing", why: "Function is impaired and decline is stepwise.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Imaging would be expected to show infarcts or extensive white matter disease. Mixed vascular and Alzheimer pathology is common.",
      rule: "Steps down, slow thinking, vascular risk: vascular dementia.",
    },
  },
  levels: {
    "Age, genes and vascular risk factors": { beginner: "Ageing, family genes, blood pressure, diabetes, smoking" },
    "Misfolded proteins accumulate, or small vessels fail": { beginner: "Faulty proteins build up, or small blood vessels block" },
    "Synapses and neurones are lost in a regional pattern": { beginner: "Nerve cells and their connections die" },
    "Cholinergic deficit": { beginner: "Less of a memory chemical" },
    "Memory loss and other cognitive decline": { beginner: "Memory and thinking get worse" },
    "Loss of independence in daily activities": { beginner: "Everyday tasks need help" },
    "Low cognitive test score; atrophy or vascular change on imaging": { beginner: "Memory tests and scans show the change" },
    "Distress and behaviour change; falls, swallowing failure, infection": { beginner: "Distress, falls, swallowing trouble, infections" },
  },
  enquiry: {
    opening: "Many older people die with brains full of amyloid plaques, having never had dementia.",
    questions: [
      {
        question: "If amyloid causes Alzheimer's disease, why does removing it help so little?",
        status: "debated",
        answer: {
          beginner: "Amyloid seems to start the disease many years before symptoms. By the time memory fails, other damage has taken over, so clearing amyloid late makes only a small difference.",
          student: "The amyloid hypothesis holds that amyloid-beta accumulation triggers tau pathology, inflammation and neuronal loss. Genetics support it: mutations that increase amyloid cause familial Alzheimer's. But symptoms track tau and synapse loss more closely than plaque load, and anti-amyloid antibodies slow decline only modestly in early disease.",
          advanced: "Competing interpretations are that treatment comes too late in a cascade that has become independent of amyloid, that soluble oligomers and not plaques are the toxic species, or that amyloid is one of several contributors alongside tau, vascular disease, inflammation and other proteins. Trials in people with biomarker evidence but no symptoms are testing the timing question.",
        },
        discriminate: "If timing is the problem, removing amyloid before symptoms should prevent or greatly delay dementia; if amyloid is only one contributor, it will not.",
        limits: "Trial benefits are small relative to what patients and families would notice, follow-up is short, and most older people have mixed pathology.",
        claims: ["NEU-DEM-010"],
      },
    ],
  },
  sources: [S.ng97, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-DEM-010", text: "Definition of dementia; risk factors; pathology and regional pattern of Alzheimer's disease, vascular dementia, dementia with Lewy bodies and frontotemporal dementia; the cholinergic deficit; clinical features that separate the subtypes; imaging correlates; behavioural and psychological symptoms and late complications; reversible mimics; the amyloid hypothesis and its limits. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-DEM-001", text: "History from the person and an informant; examination, blood and urine tests and a validated brief cognitive instrument, a normal score not ruling dementia out; exclude reversible causes before memory service referral; neurology for rapidly progressive dementia; structural imaging; further subtype tests only when they would change management; group cognitive stimulation therapy; no acupuncture or supplements; acetylcholinesterase inhibitors and memantine for Alzheimer's disease; DLB, vascular and FTD medicine rules; structured assessment and psychosocial approaches for distress; antipsychotics only for harm or severe distress with 6-weekly review.", source: "nice-ng97", locator: "Recommendations 1.2.1 to 1.2.27, 1.4.2, 1.4.5, 1.4.6, 1.5.2 to 1.5.6, 1.5.10 to 1.5.15, 1.6.1, 1.7.1 to 1.7.7", review: "unreviewed" },
    { id: "NEU-DEM-020", text: "Specific blood tests listed; driving, safeguarding and medicines safety; named coordinator and carer support; cholinergic adverse effects; lasting power of attorney and advance care planning; DVLA rules; feeding and palliative care in advanced dementia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
