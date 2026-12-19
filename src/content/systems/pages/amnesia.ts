import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Amnesia (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against guidance.
 * Gradual memory loss and dementia have their own pages; this page centres on discrete episodes and syndromes of amnesia.
 */
export const amnesia: TopicPage = {
  slug: "amnesia",
  vignette: {
    text:
      "A 62-year-old woman is brought in by her husband after she came out of a cold swim in the sea and kept asking the same questions: what day it was and how they got there. She knows who she is and who he is, can talk and walk normally, and has no weakness. Each answer is forgotten within a minute. Six hours later she is back to normal but cannot remember the afternoon.",
    question: "What is causing the memory loss, and what must be excluded first?",
    reveal:
      "Transient global amnesia: sudden, isolated inability to form new memories, with identity preserved, no other neurological signs and recovery within 24 hours, often after exertion, cold water or emotion. It is a diagnosis of exclusion: check glucose, examine fully for focal signs, and consider stroke, seizure and intoxication. It rarely recurs and needs no specific treatment.",
  },
  summary: {
    beginner:
      "Amnesia means losing memories or being unable to make new ones. The memory-making parts of the brain sit deep in each temporal lobe. They can be switched off briefly, damaged by injury, starved of vitamins or upset by seizures, drugs or alcohol.",
    student:
      "Amnesia is loss of episodic memory. Anterograde amnesia is failure to lay down new memories; retrograde is loss of memories formed before the insult. Causes are grouped by time course: transient (transient global amnesia, TGA; transient epileptic amnesia; head injury; alcohol and sedatives; hypoglycaemia; transient ischaemic attack, TIA, in the posterior circulation), persistent (Wernicke-Korsakoff syndrome from thiamine deficiency, herpes simplex encephalitis, bilateral hippocampal or thalamic stroke, hypoxic brain injury) and progressive (Alzheimer's disease). Dissociative amnesia typically involves loss of personal identity, which is preserved in organic amnesia.",
    advanced:
      "Retrograde amnesia usually follows a temporal gradient: older memories are spared because they have been consolidated into the neocortex and no longer depend on the hippocampus. Autoimmune limbic encephalitis (for example with antibodies to voltage-gated potassium channel complex proteins) presents with subacute amnesia, seizures and hyponatraemia and is treatable.",
  },
  normal: {
    beginner: "New experiences are recorded by a small curved structure deep in the brain called the hippocampus, then gradually stored more widely.",
    student:
      "Episodic memory depends on the Papez circuit: hippocampus, fornix, mammillary bodies, anterior thalamus and cingulate cortex. The hippocampus binds an experience into a memory; consolidation transfers it to neocortical stores over time. Working memory, procedural memory and semantic knowledge use other networks.",
    advanced: "Damage anywhere on the circuit, bilaterally, gives a similar amnesia, which is why thalamic infarcts and mammillary body damage mimic hippocampal disease.",
  },
  keyPoints: [
    "Identity is preserved in organic amnesia; loss of personal identity suggests a dissociative cause.",
    "TGA: isolated anterograde amnesia, repetitive questioning, no other signs, resolves within 24 hours.",
    "Alcohol misuse with confusion, ataxia or eye movement problems: give thiamine before glucose-containing fluids.",
    "Amnesia with fever, seizures or confusion: suspect encephalitis and start aciclovir.",
    "Always check glucose and examine for focal signs.",
  ],
  mechanism: [
    {
      id: "circuit",
      kind: "trigger",
      label: "Hippocampus and Papez circuit lay down new memories",
      why: {
        beginner: "A small circuit deep in the brain turns experiences into memories.",
        student: "Bilateral dysfunction of the hippocampi, fornices, mammillary bodies or thalami causes amnesia; unilateral damage gives milder, material-specific deficits.",
      },
      claims: ["NEP-AMN-010"],
    },
    {
      id: "transient",
      kind: "process",
      label: "Transient hippocampal dysfunction: transient global amnesia",
      from: [{ id: "circuit", verb: "can switch off briefly in", type: "causes" }],
      why: {
        beginner: "The memory system stops recording for a few hours, then recovers fully.",
        student: "Mechanism uncertain; small transient lesions in the hippocampus are sometimes seen on diffusion MRI. Triggers: exertion, cold water, emotion, sexual intercourse.",
      },
      uncertain: true,
      claims: ["NEP-AMN-010"],
    },
    {
      id: "seizure",
      kind: "process",
      label: "Temporal lobe seizures: brief recurrent amnesic episodes",
      from: [{ id: "circuit", verb: "is disrupted by", type: "causes" }],
      why: {
        beginner: "Electrical storms in the memory area can blank out short periods, often on waking.",
        student: "Transient epileptic amnesia: recurrent brief episodes, often on waking, lasting under an hour, sometimes with automatisms or olfactory aura. Responds to antiseizure medicines.",
      },
      claims: ["NEP-AMN-010"],
    },
    {
      id: "thiamine",
      kind: "process",
      label: "Thiamine deficiency: Wernicke-Korsakoff syndrome",
      from: [{ id: "circuit", verb: "is damaged at the mammillary bodies and thalamus by", type: "causes" }],
      predict: "A man with alcohol dependence is confused and ataxic with nystagmus. Why might a glucose infusion alone make him worse?",
      why: {
        beginner: "Lack of vitamin B1, usually from heavy drinking or poor diet, damages the memory circuit.",
        student: "Wernicke encephalopathy (confusion, ataxia, ophthalmoplegia or nystagmus; often incomplete) progresses to Korsakoff syndrome: dense anterograde amnesia with confabulation. Glucose metabolism uses thiamine, so glucose without thiamine can precipitate it.",
      },
      claims: ["NEP-AMN-010"],
    },
    {
      id: "structural",
      kind: "process",
      label: "Structural injury: trauma, encephalitis, stroke, hypoxia",
      from: [{ id: "circuit", verb: "is destroyed by", type: "causes" }],
      why: {
        beginner: "A blow to the head, a brain infection, a stroke or lack of oxygen can damage memory areas permanently.",
        student: "Post-traumatic amnesia tracks severity of head injury; herpes simplex encephalitis targets the temporal lobes; posterior cerebral artery or thalamic infarcts; the hippocampus is highly sensitive to hypoxia after cardiac arrest.",
      },
      claims: ["NEP-AMN-010"],
    },
    {
      id: "toxic",
      kind: "process",
      label: "Drugs, alcohol and hypoglycaemia: blackouts",
      from: [{ id: "circuit", verb: "is suppressed by", type: "causes" }],
      why: {
        beginner: "Alcohol, sleeping tablets and very low blood sugar can stop memories being recorded.",
        student: "Alcohol and benzodiazepines impair hippocampal encoding; hypoglycaemia causes confusion with amnesia for the episode.",
      },
      claims: ["NEP-AMN-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Identity preserved, repetitive questions, other signs point to cause",
      from: [
        { id: "transient", verb: "shows isolated", type: "reveals" },
        { id: "thiamine", verb: "adds ataxia and eye signs to", type: "reveals" },
        { id: "structural", verb: "adds fever, focal signs or injury to", type: "reveals" },
      ],
      why: {
        beginner: "The person knows who they are but cannot keep hold of new information. Other clues show the cause.",
        student: "In organic amnesia, identity and procedural skills are preserved. Associated signs (fever, focal deficit, ophthalmoplegia, tongue biting, head wound) separate the causes. Loss of personal identity with intact new learning suggests dissociative amnesia.",
      },
      claims: ["NEP-AMN-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Glucose, imaging, CSF and EEG separate the causes",
      from: [{ id: "signs", verb: "direct", type: "reveals" }],
      why: {
        beginner: "Blood sugar, scans and sometimes a spinal fluid test or brain wave recording find the cause.",
        student: "Capillary glucose at once; CT or MRI for trauma or stroke; lumbar puncture with herpes simplex PCR and MRI for suspected encephalitis; EEG for suspected epileptic amnesia.",
      },
      claims: ["NEP-AMN-010", "NEP-AMN-020"],
    },
    {
      id: "permanent",
      kind: "complication",
      label: "Permanent amnesia if encephalitis or Wernicke is missed",
      from: [
        { id: "thiamine", verb: "untreated becomes", type: "risk" },
        { id: "structural", verb: "untreated encephalitis causes", type: "risk" },
      ],
      why: {
        beginner: "Some causes must be treated within hours or the memory loss becomes permanent.",
        student: "Delay in thiamine or aciclovir is associated with lasting amnesia and disability; Korsakoff syndrome is largely irreversible.",
      },
      claims: ["NEP-AMN-010"],
    },
  ],
  mindMap: [
    { label: "Transient", items: ["Transient global amnesia", "Transient epileptic amnesia", "Alcohol and sedatives", "Hypoglycaemia", "Posterior circulation TIA", "Concussion"] },
    { label: "Persistent", items: ["Wernicke-Korsakoff syndrome", "Herpes simplex encephalitis", "Autoimmune limbic encephalitis", "Thalamic or posterior cerebral artery stroke", "Hypoxic brain injury"] },
    { label: "Progressive", items: ["Alzheimer's disease", "Other dementias"] },
    { label: "Psychological", items: ["Dissociative amnesia", "Depression with poor concentration"] },
    { label: "Red flags", items: ["Fever or new seizures", "Focal neurological signs", "Alcohol misuse with ataxia or eye signs", "Head injury", "Anticoagulation"] },
    { label: "Key tests", items: ["Capillary glucose", "CT or MRI brain", "Lumbar puncture with viral PCR", "EEG", "B12, thyroid, sodium"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset, duration and whether it has happened before (collateral history is essential)", node: "transient", presents: ["memory-loss"] },
      { text: "Alcohol intake, diet, sedative medicines or recreational drugs", node: "toxic", presents: ["substance-misuse"] },
      { text: "Head injury, fever, headache or seizure", node: "structural", presents: ["head-injury", "fits-seizures"] },
      { text: "Episodes on waking, with smell disturbance or lip smacking", node: "seizure" },
    ],
    signs: [
      { text: "Repetitive questioning with identity preserved", node: "signs", presents: ["confusion-acute-and-chronic"] },
      { text: "Ataxia, nystagmus or ophthalmoplegia", node: "thiamine", presents: ["abnormal-gait"] },
      { text: "Fever, neck stiffness or focal deficit", node: "structural" },
      { text: "Confabulation", node: "thiamine" },
    ],
    labs: [
      { text: "Low capillary glucose", node: "toxic" },
      { text: "Temporal lobe change on MRI; CSF lymphocytosis with positive herpes simplex PCR", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary glucose, observations and full neurological examination, including cognitive testing",
        shows: {
          beginner: "Quick checks for low sugar, infection and stroke signs.",
          student: "Hypoglycaemia, fever and focal signs change the management immediately; a structured cognitive test documents the deficit.",
        },
        node: "signs",
        claims: ["NEP-AMN-020"],
      },
      { test: "FBC, sodium, renal and liver function, calcium, B12, thyroid function, alcohol and toxicology as indicated", shows: "Metabolic causes and markers of alcohol misuse.", node: "toxic", claims: ["NEP-AMN-020"] },
    ],
    confirmatory: [
      { test: "CT head after trauma or with focal signs; MRI brain when encephalitis or stroke is suspected", shows: "Bleeding, infarction, temporal lobe inflammation.", node: "structural", claims: ["NEP-AMN-020"] },
      { test: "Lumbar puncture with herpes simplex PCR if encephalitis is possible", shows: "Viral encephalitis.", node: "tests", claims: ["NEP-AMN-020"] },
    ],
    definitive: [
      { test: "EEG (ideally including sleep) for recurrent brief episodes", shows: "Temporal lobe epileptiform activity in transient epileptic amnesia.", node: "seizure", claims: ["NEP-AMN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment; treat hypoglycaemia", claims: ["NEP-AMN-020"] },
      { action: "If alcohol misuse or malnutrition with any feature of Wernicke encephalopathy: parenteral thiamine without delay, before or with glucose", claims: ["NEP-AMN-020"] },
      { action: "If encephalitis is possible: start intravenous aciclovir without waiting for the lumbar puncture result", claims: ["NEP-AMN-020"] },
    ],
    firstLine: [
      { action: "Typical TGA with normal examination: observe until recovered, explain the good prognosis; no specific treatment", claims: ["NEP-AMN-020"] },
      { action: "Head injury with amnesia: head injury pathway and imaging as indicated", claims: ["NEP-AMN-020"] },
    ],
    definitive: [
      { action: "Treat the cause: antiseizure medicine for epileptic amnesia, stroke secondary prevention, alcohol treatment and long-term oral thiamine", claims: ["NEP-AMN-020"] },
    ],
    escalation: [
      { action: "Neurology referral for recurrent, atypical or persistent amnesia; memory service for progressive memory loss; psychiatry for suspected dissociative amnesia", claims: ["NEP-AMN-001", "NEP-AMN-020"] },
    ],
  },
  reasoning: [
    { answer: "The hippocampus and Papez circuit encode experiences into memories, later consolidated in the neocortex." },
    { answer: "Transient dysfunction, seizures, toxins, thiamine deficiency or structural damage stop encoding or erase recent memories." },
    { answer: "Anterograde amnesia with repetitive questioning, a variable retrograde gap, and sometimes lasting memory impairment." },
    { answer: "Witnessed repetitive questioning with identity preserved; associated features suggest the cause." },
    { answer: "Most likely: alcohol or sedatives, head injury, TGA, dementia. Most dangerous: herpes simplex encephalitis, Wernicke encephalopathy, stroke, hypoglycaemia." },
    { answer: "Fever, seizure, focal signs, reduced consciousness, ataxia or eye signs, head injury on anticoagulants." },
    { answer: "Correct glucose, give thiamine and aciclovir on suspicion, image as needed, then treat the cause." },
    { answer: "Any feature beyond isolated amnesia, or episodes that recur, moves away from TGA and needs investigation." },
  ],
  twist: {
    change: "The same woman has a temperature of 38.5 °C, has been 'not herself' for three days, and has a focal seizure in the department.",
    consequence: "Fever, subacute confusion and seizure suggest herpes simplex encephalitis: start intravenous aciclovir immediately, then MRI and lumbar puncture.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with hippocampal damage cannot remember this morning but can still recall their childhood.",
      prompt: "Where are old memories stored?",
      keyPoints: ["The hippocampus encodes new episodic memories", "Over time memories are consolidated into the neocortex", "Consolidated memories no longer depend on the hippocampus", "So old memories survive: a temporal gradient"],
      model: "The hippocampus is needed to encode new experiences and to hold recent memories. With time, memories are consolidated into neocortical networks and stop depending on it. Damage therefore abolishes new learning and recent memories but spares older ones.",
      rule: "New memories need the hippocampus; old ones have moved on.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old man with heavy alcohol use is brought in confused, unsteady on his feet, with nystagmus. A colleague is about to start a glucose infusion.",
      prompt: "What is the dangerous diagnosis and what must come first?",
      keyPoints: ["Confusion, ataxia, eye signs", "Wernicke encephalopathy", "Thiamine is needed for glucose metabolism", "Give parenteral thiamine before or with glucose"],
      model: "Wernicke encephalopathy. Give parenteral thiamine immediately, before or with any glucose, to prevent permanent Korsakoff amnesia.",
      answerLabel: "Wernicke encephalopathy",
      rule: "Alcohol and confusion: thiamine first.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old woman is found in a train station unable to say her name, address or anything about her past. She buys a ticket competently and remembers everything since she was found. Neurological examination is normal.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Dissociative amnesia", why: "Correct. Loss of personal identity with intact new learning is typical of dissociative, not organic, amnesia." },
        { text: "Transient global amnesia", why: "TGA spares identity and abolishes new learning: the opposite pattern.", errorType: "discrimination" },
        { text: "Korsakoff syndrome", why: "Dense anterograde amnesia; identity is retained.", errorType: "discrimination" },
        { text: "Herpes simplex encephalitis", why: "Would be expected to cause fever, confusion and seizures.", errorType: "reading" },
        { text: "Alzheimer's disease", why: "Gradual, affects new learning first, unusual at 30.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Organic amnesia damages new learning and spares identity; the reverse pattern suggests a psychological cause. Organic causes still need excluding.",
      rule: "Lost identity, intact learning: think dissociative.",
    },
    q4: {
      kind: "investigation",
      stem: "A 70-year-old has had four episodes in a year of waking up unable to remember the previous day for about 30 minutes, sometimes noticing a strange smell. Examination between episodes is normal.",
      lead: "Which investigation is most useful?",
      options: [
        { text: "EEG, ideally including sleep", why: "Correct. Recurrent brief episodes on waking suggest transient epileptic amnesia." },
        { text: "No investigation: this is TGA", why: "TGA rarely recurs this often and lasts hours, not minutes.", errorType: "discrimination" },
        { text: "Carotid Doppler only", why: "Does not address the likely cause.", errorType: "application" },
        { text: "Thyroid function tests alone", why: "Reasonable as a screen but will not diagnose recurrent episodes.", errorType: "sequencing" },
        { text: "Lumbar puncture", why: "No feature of infection or inflammation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Brief, recurrent, on waking, with olfactory aura: transient epileptic amnesia, which responds well to antiseizure medicine.",
      rule: "Recurrent brief amnesia on waking: think seizures.",
    },
    q5: {
      kind: "management",
      stem: "A 45-year-old has had two days of fever, headache and confusion. He cannot remember being brought to hospital. CT head is normal; lumbar puncture will take an hour to arrange.",
      lead: "What is the next step?",
      options: [
        { text: "Start intravenous aciclovir now", why: "Correct. Treat suspected herpes simplex encephalitis without waiting for tests." },
        { text: "Wait for the CSF PCR result before treating", why: "Delay worsens outcome.", errorType: "sequencing" },
        { text: "Oral aciclovir", why: "Encephalitis needs intravenous treatment.", errorType: "knowledge" },
        { text: "Start an antiseizure medicine only", why: "Does not treat the infection.", errorType: "application" },
        { text: "Discharge with memory clinic follow-up", why: "Misses a treatable emergency.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Fever, confusion and amnesia: start intravenous aciclovir (with antibiotics if meningitis is possible) and investigate in parallel.",
      rule: "Suspect encephalitis: aciclovir before answers.",
      safetyCritical: true,
    },
  },
  levels: {
    "Hippocampus and Papez circuit lay down new memories": { beginner: "A deep brain circuit makes new memories" },
    "Transient hippocampal dysfunction: transient global amnesia": { beginner: "The memory system switches off for a few hours" },
    "Temporal lobe seizures: brief recurrent amnesic episodes": { beginner: "Seizures blank out short periods" },
    "Thiamine deficiency: Wernicke-Korsakoff syndrome": { beginner: "Lack of vitamin B1 damages memory" },
    "Structural injury: trauma, encephalitis, stroke, hypoxia": { beginner: "Injury, infection, stroke or lack of oxygen" },
    "Drugs, alcohol and hypoglycaemia: blackouts": { beginner: "Alcohol, drugs or low sugar" },
    "Identity preserved, repetitive questions, other signs point to cause": { beginner: "Knows who they are but keeps asking" },
    "Glucose, imaging, CSF and EEG separate the causes": { beginner: "Tests find the cause" },
    "Permanent amnesia if encephalitis or Wernicke is missed": { beginner: "Missed causes can leave lasting memory loss" },
  },
  enquiry: {
    opening: "Transient global amnesia often follows a cold swim, hard exertion or a strong emotion, yet nobody knows what actually switches the hippocampus off.",
    questions: [
      {
        question: "What causes the brief failure of the hippocampus in transient global amnesia?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for sure. Ideas include a brief drop in blood flow, a change in blood draining from the brain, or a wave of switched-off brain cells.",
          student: "Proposed mechanisms include venous congestion after a strain-like effort, arterial ischaemia, migraine-like spreading depression and stress-related excitotoxicity in vulnerable hippocampal neurones. None explains all cases.",
          advanced: "Small hippocampal lesions on delayed diffusion-weighted MRI suggest a focal metabolic insult in the CA1 field, but they do not show which upstream trigger is responsible. TGA does not behave like TIA in follow-up, which argues against simple arterial ischaemia.",
        },
        discriminate: "Imaging venous drainage and hippocampal perfusion during an attack, compared with a stroke or migraine pattern, would favour one mechanism.",
        limits: "Attacks are short and unpredictable, so they are rarely studied as they happen.",
        claims: ["NEP-AMN-010"],
      },
    ],
  },
  sources: [S.ng97, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-AMN-010", text: "The Papez circuit and hippocampus in episodic memory, consolidation and the temporal gradient of retrograde amnesia; features of transient global amnesia, transient epileptic amnesia, Wernicke-Korsakoff syndrome, herpes simplex encephalitis, stroke and hypoxic injury; dissociative amnesia with loss of identity; proposed mechanisms of TGA. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-AMN-001", text: "History from the person and an informant; examination, blood and urine tests and a validated brief cognitive instrument, a normal score not ruling dementia out; exclude reversible causes before memory service referral; neurology for rapidly progressive dementia; structural imaging; further subtype tests only when they would change management; group cognitive stimulation therapy; no acupuncture or supplements; acetylcholinesterase inhibitors and memantine for Alzheimer's disease; DLB, vascular and FTD medicine rules; structured assessment and psychosocial approaches for distress; antipsychotics only for harm or severe distress with 6-weekly review.", source: "nice-ng97", locator: "Recommendations 1.2.1 to 1.2.27, 1.4.2, 1.4.5, 1.4.6, 1.5.2 to 1.5.6, 1.5.10 to 1.5.15, 1.6.1, 1.7.1 to 1.7.7", review: "unreviewed" },
    { id: "NEP-AMN-020", text: "Assessment and management of amnesia: capillary glucose and examination, metabolic bloods, CT or MRI brain, lumbar puncture with viral PCR, EEG for recurrent episodes; parenteral thiamine before or with glucose when Wernicke encephalopathy is possible; intravenous aciclovir on suspicion of encephalitis; observation and reassurance in typical TGA; referral routes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
