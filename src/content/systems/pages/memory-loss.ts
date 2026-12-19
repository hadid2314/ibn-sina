import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Memory loss (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 * Sudden discrete memory gaps are covered on the amnesia presentation page.
 */
export const memoryLoss: TopicPage = {
  slug: "memory-loss",
  vignette: {
    text:
      "A 76-year-old woman comes to her GP with her son. Over the past 18 months she has repeated the same questions, missed appointments and twice left the gas hob on. She remembers her wedding clearly but not what she did yesterday. She has recently got lost driving to her daughter's house. She is cheerful, denies any problem and is otherwise well.",
    question: "What is the likely cause of her memory loss, and what should be done first?",
    reveal:
      "Gradual, progressive loss of recent memory with intact distant memories, reduced insight and difficulty with daily tasks suggests dementia, most likely Alzheimer's disease. First, take a history from her son, perform a cognitive assessment, review medicines and check bloods to exclude reversible causes (including B12, folate, thyroid function and calcium), and screen for depression and delirium. Then refer to a memory assessment service. Driving and kitchen safety need addressing now.",
  },
  summary: {
    beginner:
      "Forgetting names now and then is normal. Memory loss that gets steadily worse and makes everyday life harder is not. The commonest cause in older people is dementia, especially Alzheimer's disease, where brain cells in the memory areas slowly die. Some causes can be treated, such as low vitamin B12, an underactive thyroid, depression or side effects of medicines, so these are always checked.",
    student:
      "Separate the time course: acute (delirium, stroke, head injury, encephalitis, transient global amnesia, Wernicke encephalopathy), subacute (tumour, subdural haematoma, normal-pressure hydrocephalus, autoimmune encephalitis, prion disease) and chronic progressive (Alzheimer's disease, vascular dementia, dementia with Lewy bodies, frontotemporal dementia). Exclude delirium, depression and drugs (anticholinergics, benzodiazepines, opioids). Assessment: collateral history, cognitive test, examination including focal signs and parkinsonism, bloods (full blood count, renal and liver function, calcium, glucose or HbA1c, thyroid function, B12 and folate). Refer to memory services; imaging supports subtype diagnosis.",
    advanced:
      "Memory complaints with good insight in a worried patient suggest anxiety, depression or mild cognitive impairment, whereas a relative reporting problems the patient denies points more to dementia. Pathology is often mixed (Alzheimer and vascular), and amyloid can be present in cognitively normal people, so biomarkers support rather than replace the clinical diagnosis.",
  },
  normal: {
    beginner: "New memories are made in a part of the brain called the hippocampus, then stored across the brain over time.",
    student:
      "Episodic memory depends on the hippocampus and medial temporal lobe circuit (Papez circuit, including mammillary bodies and thalamus); attention and retrieval depend on frontal networks with cholinergic input from the basal forebrain.",
    advanced: "Consolidation gradually makes older memories less dependent on the hippocampus, which explains why recent memories are lost first in hippocampal disease (Ribot gradient).",
  },
  keyPoints: [
    "Ask when it started, how fast it is changing and what the family has noticed.",
    "Always exclude delirium, depression and drug side effects.",
    "Check bloods for reversible causes, including B12, folate, thyroid function and calcium.",
    "Gradual loss of recent memory with poor insight: think Alzheimer's disease.",
    "Alcohol misuse with confusion or unsteadiness: give thiamine without delay.",
    "Address safety, driving, capacity and planning ahead early.",
  ],
  mechanism: [
    {
      id: "encode",
      kind: "trigger",
      label: "Hippocampal circuits encode new memories",
      why: {
        beginner: "A small part of the brain turns new experiences into lasting memories.",
        student: "Medial temporal lobe and Papez circuit encode episodic memory; frontal networks support attention and retrieval.",
      },
      claims: ["NEP-MEM-010"],
    },
    {
      id: "degeneration",
      kind: "process",
      label: "Neurodegeneration of medial temporal and cortical neurones",
      from: [{ id: "encode", verb: "is eroded by", type: "causes" }],
      why: {
        beginner: "In Alzheimer's disease, abnormal proteins build up and memory cells slowly die.",
        student: "Amyloid plaques and tau tangles begin in the entorhinal cortex and hippocampus; cholinergic loss. Vascular disease and Lewy body disease add or substitute.",
      },
      claims: ["NEP-MEM-010"],
    },
    {
      id: "gradual",
      kind: "symptom",
      label: "Gradual progressive loss of recent memory",
      from: [{ id: "degeneration", verb: "presents as", type: "causes" }],
      predict: "Why might she remember her wedding but not yesterday?",
      why: {
        beginner: "New memories fail first; old ones survive longer. Later, finding words, getting lost and managing money become hard.",
        student: "Repetition, misplacing items, disorientation in time and place, then language, visuospatial and executive decline; insight often reduced.",
      },
      claims: ["NEP-MEM-010"],
    },
    {
      id: "reversible",
      kind: "process",
      label: "Metabolic, nutritional or drug effects on neurones",
      from: [{ id: "encode", verb: "is impaired by", type: "causes" }],
      why: {
        beginner: "Low vitamins, an underactive thyroid, high calcium or some medicines slow the brain down.",
        student: "B12 deficiency, hypothyroidism, hypercalcaemia, hypoglycaemia, anticholinergic burden, benzodiazepines, alcohol.",
      },
      claims: ["NEP-MEM-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Low B12, raised TSH or raised calcium",
      from: [{ id: "reversible", verb: "is identified by", type: "reveals" }],
      why: {
        beginner: "Blood tests pick up treatable causes.",
        student: "Full blood count, renal and liver function, calcium, glucose or HbA1c, thyroid function, B12 and folate; others such as syphilis or HIV serology if risk.",
      },
      claims: ["NEP-MEM-010", "NEP-MEM-020"],
    },
    {
      id: "mood",
      kind: "process",
      label: "Depression and anxiety reduce attention",
      from: [{ id: "encode", verb: "is disrupted when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Low mood and worry make it hard to concentrate, so things are not taken in properly.",
        student: "Poor attention and effort impair encoding; depression can mimic or accompany early dementia.",
      },
      claims: ["NEP-MEM-010"],
    },
    {
      id: "worried",
      kind: "symptom",
      label: "Patient-reported forgetfulness with low mood and good insight",
      from: [{ id: "mood", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "The person is very worried about their memory and often answers 'I don't know' rather than guessing.",
        student: "Self-referred, distressed, inconsistent test performance, biological symptoms of depression; family often less concerned.",
      },
      claims: ["NEP-MEM-010"],
    },
    {
      id: "wernicke",
      kind: "complication",
      label: "Wernicke encephalopathy and Korsakoff syndrome",
      from: [{ id: "reversible", verb: "with thiamine deficiency leads to", type: "risk" }],
      why: {
        beginner: "Lack of vitamin B1, often with heavy drinking, can damage the memory circuit permanently.",
        student: "Confusion, ataxia and eye movement disorders; untreated leads to Korsakoff syndrome with dense amnesia and confabulation (mammillary body and thalamic damage).",
      },
      claims: ["NEP-MEM-010", "NEP-MEM-020"],
    },
    {
      id: "independence",
      kind: "complication",
      label: "Loss of independence and safety risks",
      from: [{ id: "gradual", verb: "progresses to", type: "risk" }],
      why: {
        beginner: "As it worsens, cooking, driving, money and medicines become unsafe without help.",
        student: "Falls, fires, financial abuse, self-neglect, missed medicines, unsafe driving; delirium risk rises with any acute illness.",
      },
      claims: ["NEP-MEM-010"],
    },
  ],
  mindMap: [
    { label: "Neurodegenerative", items: ["Alzheimer's disease", "Vascular dementia", "Dementia with Lewy bodies", "Frontotemporal dementia", "Parkinson's disease dementia"] },
    { label: "Reversible or treatable", items: ["Delirium", "Depression", "B12 deficiency", "Hypothyroidism", "Hypercalcaemia", "Drug side effects", "Subdural haematoma", "Normal-pressure hydrocephalus"] },
    { label: "Acute and alcohol-related", items: ["Wernicke encephalopathy", "Korsakoff syndrome", "Encephalitis", "Transient global amnesia", "Head injury"] },
    { label: "Red flags", items: ["Rapid decline over weeks", "Young onset", "Focal neurological signs", "Fever or headache", "Head injury or anticoagulation", "Sudden onset"] },
    { label: "Key tests", items: ["Collateral history", "Cognitive assessment", "Dementia bloods", "Delirium and depression screen", "CT or MRI brain"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset and speed: sudden, over weeks, or over months to years", node: "encode", claims: ["NEP-MEM-010"] },
      { text: "Repeating questions, losing items, getting lost, missed appointments", node: "gradual", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
      { text: "Collateral history from family; who is more worried", node: "worried" },
      { text: "Low mood, poor sleep, anxiety", node: "mood", presents: ["altered-mood"] },
      { text: "Personality change, disinhibition, word-finding difficulty", node: "degeneration", presents: ["behaviour-personality-change", "speech-and-language-problems"] },
      { text: "Medicines, alcohol intake, falls or head injury", node: "reversible", presents: ["falls"] },
    ],
    signs: [
      { text: "Impaired recall and orientation on cognitive testing", node: "gradual" },
      { text: "Fluctuating attention: consider delirium", node: "encode", presents: ["confusion-acute-and-chronic"] },
      { text: "Ataxia and eye movement abnormalities in a heavy drinker", node: "wernicke", presents: ["unsteadiness"] },
      { text: "Parkinsonism, focal signs, gait disturbance", node: "degeneration" },
    ],
    labs: [
      { text: "B12, folate, thyroid function, calcium, glucose, renal and liver function, full blood count", node: "bloods" },
      { text: "Neuroimaging: atrophy, vascular change, tumour or subdural", node: "degeneration" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History with collateral, cognitive assessment and physical examination",
        shows: {
          beginner: "Talking to the family and doing a memory test show the pattern and how fast it is changing.",
          student: "Establishes time course and domains affected, screens for delirium and depression, and looks for focal signs and parkinsonism.",
        },
        node: "encode",
        claims: ["NEP-MEM-001"],
      },
      { test: "Bloods: full blood count, renal, liver and thyroid function, calcium, glucose or HbA1c, B12 and folate", shows: "Reversible and contributing causes.", node: "bloods", claims: ["NEP-MEM-001"] },
      { test: "Medication review for anticholinergic and sedative burden", shows: "Drug contributions to poor memory.", node: "reversible", claims: ["NEP-MEM-020"] },
    ],
    confirmatory: [
      { test: "Specialist memory assessment with detailed cognitive testing", shows: "Diagnosis and subtype of dementia or mild cognitive impairment.", node: "degeneration", claims: ["NEP-MEM-001", "NEP-MEM-020"] },
      { test: "CT or MRI brain", shows: "Atrophy pattern, vascular disease, and structural causes such as tumour, subdural haematoma or hydrocephalus.", node: "degeneration", claims: ["NEP-MEM-001", "NEP-MEM-020"] },
    ],
    definitive: [
      { test: "Specialist tests where subtype is uncertain (for example functional imaging or CSF markers)", shows: "Support for Alzheimer's disease or dementia with Lewy bodies when the diagnosis remains unclear.", node: "degeneration", claims: ["NEP-MEM-001", "NEP-MEM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute confusion or rapid change: treat as delirium and find the cause; same-day imaging if head injury, anticoagulation or focal signs", claims: ["NEP-MEM-002", "NEP-MEM-020"] },
      { action: "Suspected Wernicke encephalopathy: give parenteral thiamine without delay, before glucose where possible", claims: ["NEP-MEM-020"] },
    ],
    firstLine: [
      { action: "Correct reversible causes: replace B12, treat thyroid disease, reduce anticholinergic and sedative medicines, treat depression", claims: ["NEP-MEM-001", "NEP-MEM-020"] },
      { action: "Refer to a memory assessment service when dementia is suspected after initial assessment", claims: ["NEP-MEM-001"] },
    ],
    definitive: [
      { action: "Alzheimer's disease: specialist-initiated acetylcholinesterase inhibitor (donepezil, rivastigmine or galantamine) for mild to moderate disease; memantine for moderate to severe disease or when these are unsuitable", claims: ["NEP-MEM-001", "NEP-MEM-020"] },
      { action: "Non-drug care: cognitive stimulation, carer support, occupational therapy, advance care planning and lasting power of attorney while capacity allows", claims: ["NEP-MEM-001", "NEP-MEM-020"] },
    ],
    escalation: [
      { action: "Rapidly progressive decline, young onset or focal signs: urgent neurology referral", claims: ["NEP-MEM-001"] },
      { action: "Safety concerns: advise on driving and the duty to inform the licensing agency, social care assessment and safeguarding where needed", claims: ["NEP-MEM-020"] },
    ],
  },
  reasoning: [
    { answer: "The hippocampus and medial temporal circuit encode new memories, with frontal networks supporting attention and retrieval." },
    { answer: "Neurons degenerate, are poisoned or starved by metabolic and drug causes, or attention fails through mood disorder or delirium." },
    { answer: "Recent memory goes first, then other domains; independence and safety decline; thiamine deficiency can cause permanent amnesia." },
    { answer: "Gradual forgetfulness noticed by others, or worried self-reported forgetfulness with low mood, or acute fluctuating confusion." },
    { answer: "Commonest: Alzheimer's disease, vascular dementia, depression, delirium, drug effects. Do not miss: delirium, Wernicke encephalopathy, subdural haematoma, encephalitis, tumour, rapidly progressive dementia." },
    { answer: "Sudden onset, rapid progression over weeks, young onset, focal signs, headache, fever, head injury or anticoagulation." },
    { answer: "Exclude delirium and reversible causes, assess cognition with a collateral history, refer to memory services, and plan for safety and the future." },
    { answer: "Speed of decline, age, focal signs and alcohol use change the urgency and the tests." },
  ],
  twist: {
    change: "Instead, a 58-year-old man who drinks heavily is brought in confused, unsteady on his feet and with jerky eye movements. He cannot remember why he is in hospital.",
    consequence: "This is Wernicke encephalopathy from thiamine deficiency: give parenteral thiamine immediately, before glucose where possible, to prevent permanent Korsakoff syndrome.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with early Alzheimer's disease forgets what happened this morning but remembers events from decades ago.",
      prompt: "Where does Alzheimer pathology begin, and where are old memories stored?",
      keyPoints: ["Pathology starts in the entorhinal cortex and hippocampus", "Hippocampus encodes new episodic memories", "Old memories are consolidated across the neocortex", "So recent memory fails first"],
      model: "Alzheimer pathology begins in the entorhinal cortex and hippocampus, which encode new episodic memories. Older memories have been consolidated into widespread cortical networks and depend less on the hippocampus, so they survive until the disease spreads.",
      rule: "New memories need the hippocampus; old ones less so.",
    },
    q2: {
      kind: "recognition",
      stem: "An 81-year-old man with mild dementia becomes much more confused over two days, sleepy by day and agitated at night.",
      prompt: "What must be considered first?",
      keyPoints: ["Acute change and fluctuation", "Delirium on a background of dementia", "Look for infection, drugs, retention, constipation, dehydration", "Treat the cause"],
      model: "Delirium superimposed on dementia. Look for a precipitant such as infection, new medicines, urinary retention, constipation, pain or dehydration, and treat it; do not attribute the change to dementia alone.",
      answerLabel: "Delirium",
      rule: "Sudden worsening in dementia: think delirium.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 68-year-old woman comes alone, worried about her memory. She has poor sleep, has lost interest in hobbies since her husband died, and often answers 'I don't know' on testing. Her daughter has noticed nothing.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Depression", why: "Correct. Self-reported, distressed, with low mood and poor effort on testing." },
        { text: "Alzheimer's disease", why: "Usually family-reported with reduced insight.", errorType: "discrimination" },
        { text: "Frontotemporal dementia", why: "Behaviour or language change, typically younger onset.", errorType: "discrimination" },
        { text: "Delirium", why: "Acute fluctuating attention, not present here.", errorType: "reading" },
        { text: "Normal-pressure hydrocephalus", why: "Gait disturbance and urinary incontinence with cognitive decline.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Insight, distress and 'don't know' answers suggest depression; it still needs follow-up because it can precede dementia.",
      rule: "Worried well with low mood: think depression.",
    },
    q4: {
      kind: "investigation",
      stem: "A GP sees a 74-year-old man with gradual memory decline confirmed by his wife. Examination is normal.",
      lead: "What should be done before referral to the memory service?",
      options: [
        { text: "Blood tests including B12, folate, thyroid function and calcium", why: "Correct. Excludes reversible causes before specialist assessment." },
        { text: "Amyloid PET scan", why: "Specialist test, not a first step.", errorType: "sequencing" },
        { text: "Lumbar puncture", why: "Specialist investigation for selected cases.", errorType: "sequencing" },
        { text: "EEG", why: "Not part of routine assessment.", errorType: "knowledge" },
        { text: "Start donepezil", why: "Treatment follows specialist diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Collateral history, cognitive testing, bloods and medicine review come first.",
      rule: "Exclude reversible causes, then refer.",
    },
    q5: {
      kind: "management",
      stem: "A 79-year-old woman has a specialist diagnosis of mild to moderate Alzheimer's disease.",
      lead: "Which medicine is most appropriate?",
      options: [
        { text: "An acetylcholinesterase inhibitor such as donepezil", why: "Correct. Standard treatment for mild to moderate Alzheimer's disease." },
        { text: "Memantine as first choice", why: "For moderate to severe disease or when inhibitors are unsuitable.", errorType: "threshold" },
        { text: "An antipsychotic", why: "Not a treatment for cognition; risk of stroke and death in dementia.", errorType: "knowledge" },
        { text: "Oxybutynin", why: "Anticholinergic; worsens cognition.", errorType: "mechanism" },
        { text: "A benzodiazepine", why: "Worsens memory and falls.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Acetylcholinesterase inhibitors boost cholinergic transmission lost in Alzheimer's disease.",
      rule: "Mild to moderate Alzheimer's: acetylcholinesterase inhibitor.",
    },
  },
  levels: {
    "Hippocampal circuits encode new memories": { beginner: "The brain stores new memories" },
    "Neurodegeneration of medial temporal and cortical neurones": { beginner: "Memory cells slowly die" },
    "Gradual progressive loss of recent memory": { beginner: "Steadily worsening forgetfulness" },
    "Metabolic, nutritional or drug effects on neurones": { beginner: "Vitamins, hormones or medicines" },
    "Low B12, raised TSH or raised calcium": { beginner: "Blood tests find treatable causes" },
    "Depression and anxiety reduce attention": { beginner: "Low mood blocks concentration" },
    "Patient-reported forgetfulness with low mood and good insight": { beginner: "Worried about memory and low" },
    "Wernicke encephalopathy and Korsakoff syndrome": { beginner: "Vitamin B1 lack damages memory" },
    "Loss of independence and safety risks": { beginner: "Daily life becomes unsafe" },
  },
  enquiry: {
    opening: "Amyloid plaques define Alzheimer's disease under the microscope, yet many older people with plaques never develop dementia.",
    questions: [
      {
        question: "Does amyloid cause Alzheimer's disease, or is it a marker of something else?",
        status: "debated",
        answer: {
          beginner: "Scientists still argue about it. Amyloid builds up early, but it may not be the whole cause.",
          student: "The amyloid cascade hypothesis is supported by genetics (familial mutations raise amyloid), but amyloid correlates poorly with symptoms; tau spread tracks decline more closely.",
          advanced: "Antibodies that clear amyloid slow measured decline modestly in some trials, which supports a causal role, but the size of benefit, side effects and the place of inflammation and vascular factors remain disputed.",
        },
        discriminate: "If amyloid were sufficient, clearing it should halt decline; a partial effect suggests other drivers such as tau and inflammation.",
        limits: "Trials include selected early-stage patients with biomarker-confirmed disease; results may not apply to older people with mixed pathology.",
        claims: ["NEP-MEM-010"],
      },
    ],
  },
  sources: [S.cg103, S.ng97, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-MEM-010", text: "Hippocampal and Papez circuit encoding and consolidation (Ribot gradient); Alzheimer pathology starting in the entorhinal cortex with cholinergic loss; causes of reversible cognitive impairment; depression versus dementia features; Wernicke encephalopathy and Korsakoff syndrome; dementia subtypes; amyloid hypothesis debate. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-MEM-001", text: "History from the person and an informant; examination, blood and urine tests and a validated brief cognitive instrument, a normal score not ruling dementia out; exclude reversible causes before memory service referral; neurology for rapidly progressive dementia; structural imaging; further subtype tests only when they would change management; group cognitive stimulation therapy; no acupuncture or supplements; acetylcholinesterase inhibitors and memantine for Alzheimer's disease; DLB, vascular and FTD medicine rules; structured assessment and psychosocial approaches for distress; antipsychotics only for harm or severe distress with 6-weekly review.", source: "nice-ng97", locator: "Recommendations 1.2.1 to 1.2.27, 1.4.2, 1.4.5, 1.4.6, 1.5.2 to 1.5.6, 1.5.10 to 1.5.15, 1.6.1, 1.7.1 to 1.7.7", review: "unreviewed" },
    { id: "NEP-MEM-002", text: "CG103: assess everyone on arrival in hospital or long-term care for risk (65 or older, past or present cognitive impairment or dementia, current hip fracture, severe illness) and observe at least daily for recent changes in cognition, perception, physical function or behaviour, watching for hypoactive delirium. Assess indicators with the 4AT (CAM-ICU or ICDSC in critical care and recovery). Prevention: a tailored multicomponent package within 24 hours of admission (orientation, hydration, oxygen, infection, mobility, pain, medicines review, nutrition, sensory aids, sleep) and familiar staff without unnecessary moves. Treatment: find and manage causes; reorientate and reassure; de-escalate distress first; if ineffective, consider short-term haloperidol (usually 1 week or less) at the lowest dose, minding MHRA advice on cardiac and neurological risks, especially in Parkinson's disease and Lewy body dementia. If delirium does not resolve, re-evaluate causes and assess for dementia. If delirium and dementia cannot be separated, treat the delirium first.", source: "nice-cg103", locator: "Recommendations 1.2.1, 1.3.1, 1.3.2, 1.4.1 to 1.4.13, 1.5.1, 1.6.1 to 1.6.4, 1.7.1 to 1.7.5", review: "unreviewed" },
    { id: "NEP-MEM-020", text: "Collateral history, cognitive assessment, medication review and dementia bloods (full blood count, renal, liver and thyroid function, calcium, glucose or HbA1c, B12 and folate) before memory service referral; imaging for subtype and structural causes; delirium assessment for acute change; parenteral thiamine before glucose in suspected Wernicke encephalopathy; acetylcholinesterase inhibitors for mild to moderate Alzheimer's disease and memantine for moderate to severe; non-drug support, advance planning, driving advice and safeguarding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
