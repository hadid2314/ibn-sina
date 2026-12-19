import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Peripheral neuropathy (polyneuropathy). Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const peripheralNeuropathy: TopicPage = {
  slug: "peripheral-neuropathy",
  vignette: {
    text:
      "A 58-year-old man who drinks heavily and eats poorly has had a year of burning and pins and needles in both feet, now creeping up to mid-shin. Recently his fingertips have begun to tingle. He stumbles in the dark. Ankle reflexes are absent, vibration sense is lost at the toes and he sways when he closes his eyes.",
    question: "Why did the feet go first, and why are the hands only now joining in?",
    reveal:
      "A length-dependent, mainly sensory axonal polyneuropathy. The longest axons are the hardest to maintain, so metabolic or toxic injury makes them die back from their tips: feet first, then hands once the leg symptoms reach about the knee ('glove and stocking'). Alcohol and thiamine or vitamin B12 deficiency are likely here. Screen for treatable causes: glucose or HbA1c, vitamin B12, renal, liver and thyroid function, and serum protein electrophoresis.",
  },
  summary: {
    beginner:
      "Peripheral neuropathy means the long nerves to the feet and hands are not working properly. The longest nerves suffer first, so numbness, tingling or burning starts in the toes and spreads upward like a sock, later reaching the fingers. Diabetes, alcohol, lack of vitamin B12 and some medicines are common causes. Treatment is to find and fix the cause, ease nerve pain and protect numb feet.",
    student:
      "Polyneuropathy is a generalised disorder of peripheral nerves. Most are chronic, symmetrical, length-dependent axonal neuropathies with distal sensory loss, reduced ankle reflexes and later distal weakness. Causes: diabetes, alcohol, vitamin B12 deficiency, chronic kidney disease, hypothyroidism, drugs (chemotherapy, nitrofurantoin, isoniazid, amiodarone, metronidazole), paraproteinaemia, vasculitis, HIV, and hereditary neuropathy (Charcot-Marie-Tooth disease). Mainly motor patterns suggest Guillain-Barre syndrome (GBS), chronic inflammatory demyelinating polyneuropathy (CIDP), Charcot-Marie-Tooth disease or lead. Nerve conduction studies (NCS) separate axonal from demyelinating disease. Manage the cause, neuropathic pain (amitriptyline, duloxetine, gabapentin or pregabalin) and foot care. Acute, rapidly progressive weakness is an emergency.",
    advanced:
      "The glove-and-stocking model fits dying-back axonopathy but not every neuropathy: sensory neuronopathies (ganglionopathies, for example paraneoplastic or Sjogren-related) are non-length-dependent and ataxic; demyelinating neuropathies weaken proximal and distal muscles alike with early generalised areflexia; small-fibre neuropathy gives pain and autonomic symptoms with normal reflexes and normal NCS; and mononeuritis multiplex is multifocal and asymmetric. A substantial minority of chronic axonal neuropathies remain idiopathic after full investigation.",
  },
  normal: {
    beginner: "Nerves carry feeling from the skin and joints to the spinal cord and movement orders back out. The nerves to the toes are the longest cells in the body.",
    student:
      "Large myelinated fibres carry vibration, joint position and motor signals and form the reflex arc; small thinly myelinated and unmyelinated fibres carry pain, temperature and autonomic signals. Axons depend on transport of materials from a distant cell body, and Schwann cells provide myelin.",
    advanced: "Axonal transport and mitochondrial supply scale with length, which is the usual explanation for the vulnerability of distal segments.",
  },
  keyPoints: [
    "Symmetrical, distal, feet before hands: length-dependent axonal neuropathy.",
    "Commonest UK causes: diabetes, alcohol, vitamin B12 deficiency; always check medicines.",
    "Rapid ascending weakness with areflexia is Guillain-Barre syndrome until proven otherwise: measure forced vital capacity.",
    "Asymmetric, stepwise, painful nerve lesions suggest vasculitis (mononeuritis multiplex).",
    "Nerve conduction studies distinguish axonal from demyelinating patterns.",
    "Numb feet ulcerate: daily inspection, footwear and podiatry.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Metabolic, toxic, deficiency, immune or inherited injury to nerves",
      why: {
        beginner: "High sugar, alcohol, missing vitamins, some medicines and immune attack can all harm nerves.",
        student: "Diabetes, alcohol, B12 deficiency, uraemia, hypothyroidism, drugs, paraprotein, vasculitis, infection, hereditary. Often more than one cause coexists.",
      },
      claims: ["PNS-PN-010"],
    },
    {
      id: "axonal",
      kind: "process",
      label: "Dying-back degeneration of the longest axons",
      from: [{ id: "cause", verb: "most often produces", type: "causes" }],
      predict: "If the longest axons fail first, where will symptoms start and where will they appear second?",
      why: {
        beginner: "The far ends of the longest fibres cannot be kept supplied, so they wither from the tips backward.",
        student: "Impaired axonal transport and energy supply cause distal axonal degeneration, progressing proximally. Hands are involved when leg involvement reaches about the knee.",
      },
      claims: ["PNS-PN-010"],
    },
    {
      id: "demyelinating",
      kind: "process",
      label: "Segmental demyelination",
      from: [{ id: "cause", verb: "when immune or inherited can instead produce", type: "causes" }],
      why: {
        beginner: "Sometimes the insulation rather than the fibre is attacked, which slows or blocks signals along the whole nerve.",
        student: "Immune attack on myelin (GBS, CIDP, paraprotein) or inherited myelin defects slow conduction and cause block: weakness can be proximal as well as distal, with early loss of all reflexes.",
      },
      claims: ["PNS-PN-010"],
    },
    {
      id: "sensory",
      kind: "symptom",
      label: "Glove-and-stocking numbness, tingling and burning pain",
      from: [{ id: "axonal", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Dead fibres give numbness; damaged ones misfire and give tingling or burning, worse at night.",
        student: "Small-fibre loss: burning pain, reduced pinprick and temperature. Large-fibre loss: numbness, reduced vibration and proprioception, sensory ataxia.",
      },
      claims: ["PNS-PN-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Absent ankle reflexes, distal weakness and wasting",
      from: [
        { id: "axonal", verb: "interrupts the reflex arc and motor fibres, causing", type: "causes" },
        { id: "demyelinating", verb: "blocks conduction, causing", type: "causes" },
      ],
      why: {
        beginner: "The ankle jerk disappears and the small muscles of the feet, then hands, weaken and thin.",
        student: "Lower motor neurone signs: areflexia, wasting, foot drop, clawed toes. Positive Romberg sign with proprioceptive loss.",
      },
      claims: ["PNS-PN-010"],
    },
    {
      id: "ncs",
      kind: "lab",
      label: "Nerve conduction: low amplitudes (axonal) or slow velocities (demyelinating)",
      from: [
        { id: "axonal", verb: "is shown by", type: "reveals" },
        { id: "demyelinating", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Electrical tests show whether the fibres or the insulation are damaged, which narrows the cause.",
        student: "Axonal: reduced sensory and motor amplitudes with near-normal velocity. Demyelinating: slowed velocity, prolonged distal latencies, conduction block. Normal in pure small-fibre neuropathy.",
      },
      claims: ["PNS-PN-010", "PNS-PN-020"],
    },
    {
      id: "ulcer",
      kind: "complication",
      label: "Painless foot ulcers, Charcot joints and falls",
      from: [{ id: "sensory", verb: "removes protective sensation, leading to", type: "risk" }],
      why: {
        beginner: "Without pain as a warning, blisters and injuries go unnoticed and become infected; poor balance causes falls.",
        student: "Loss of protective sensation and altered foot mechanics cause neuropathic ulceration and neuroarthropathy; proprioceptive loss causes falls.",
      },
      claims: ["PNS-PN-010"],
    },
    {
      id: "respfail",
      kind: "complication",
      label: "Respiratory and autonomic failure in acute neuropathy",
      from: [{ id: "demyelinating", verb: "when acute and widespread can cause", type: "risk" }],
      why: {
        beginner: "If the nerves to the breathing muscles and heart are caught up, breathing and blood pressure can fail.",
        student: "In GBS, phrenic and autonomic involvement cause ventilatory failure, arrhythmia and labile blood pressure.",
      },
      claims: ["PNS-PN-010", "PNS-PN-020"],
    },
  ],
  mindMap: [
    { label: "Mainly sensory", items: ["Diabetes", "Alcohol", "Vitamin B12 deficiency", "Chronic kidney disease", "Hypothyroidism", "Paraprotein", "HIV", "Chemotherapy"] },
    { label: "Mainly motor", items: ["Guillain-Barre syndrome", "CIDP", "Charcot-Marie-Tooth disease", "Lead", "Porphyria"] },
    { label: "Drugs", items: ["Vincristine", "Platinum agents", "Nitrofurantoin", "Isoniazid", "Amiodarone", "Metronidazole", "Phenytoin"] },
    { label: "Patterns", items: ["Length-dependent polyneuropathy", "Mononeuritis multiplex", "Small-fibre neuropathy", "Sensory ganglionopathy", "Autonomic neuropathy"] },
    { label: "Screen", items: ["HbA1c", "Vitamin B12 and folate", "Renal, liver, thyroid function", "FBC, ESR", "Protein electrophoresis", "Alcohol history"] },
    { label: "Management", items: ["Treat cause", "Neuropathic analgesia", "Foot care", "Physiotherapy and orthoses", "Immunotherapy if inflammatory"] },
  ],
  presentation: {
    symptoms: [
      { text: "Numbness, tingling or burning in both feet, later hands", node: "sensory", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Burning pain worse at night", node: "sensory", presents: ["pain-management-acute-and-chronic"] },
      { text: "Unsteadiness, worse in the dark", node: "sensory", presents: ["unsteadiness", "falls"] },
      { text: "Tripping and weak ankles or grip", node: "signs", presents: ["limb-weakness", "neuromuscular-weakness"] },
      { text: "Rapidly ascending weakness over days", node: "respfail", presents: ["limb-weakness"] },
    ],
    signs: [
      { text: "Stocking, then glove, loss of pinprick, vibration and joint position sense", node: "sensory" },
      { text: "Absent ankle reflexes", node: "signs" },
      { text: "Distal wasting, foot drop, high-stepping gait; pes cavus if hereditary", node: "signs", presents: ["abnormal-gait"] },
      { text: "Positive Romberg sign", node: "sensory" },
      { text: "Painless ulcers at pressure points", node: "ulcer", presents: ["skin-ulcer-s"] },
    ],
    labs: [
      { text: "Raised HbA1c, low vitamin B12, macrocytosis, abnormal renal, liver or thyroid function, paraprotein", node: "cause" },
      { text: "Nerve conduction studies: axonal or demyelinating pattern", node: "ncs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (alcohol, medicines, family, tempo) and neurological examination",
        shows: {
          beginner: "How fast it came on, what the person drinks and takes, and where the numbness is point to the cause.",
          student: "Defines pattern (symmetrical length-dependent, multifocal, motor-predominant), tempo (acute, subacute, chronic) and fibre type, which together narrow the differential.",
        },
        node: "cause",
        claims: ["PNS-PN-010"],
      },
      { test: "HbA1c or glucose, vitamin B12 and folate, FBC, renal, liver and thyroid function, ESR, serum protein electrophoresis", shows: "The common treatable causes.", node: "cause", claims: ["PNS-PN-001", "PNS-PN-020"] },
    ],
    confirmatory: [
      { test: "Nerve conduction studies and electromyography", shows: "Confirm neuropathy and classify it as axonal or demyelinating; arranged when the cause is unclear, the course is rapid, or weakness or asymmetry is prominent.", node: "ncs", claims: ["PNS-PN-020"] },
      { test: "Forced vital capacity and cardiac monitoring in acute weakness", shows: "Respiratory muscle and autonomic involvement in suspected Guillain-Barre syndrome.", node: "respfail", claims: ["PNS-PN-020"] },
    ],
    definitive: [
      { test: "Targeted tests: lumbar puncture, HIV test, vasculitis and autoimmune screen, genetic testing, nerve biopsy", shows: "Raised cerebrospinal fluid protein with a normal cell count in inflammatory demyelinating neuropathy; biopsy mainly for suspected vasculitis.", node: "demyelinating", claims: ["PNS-PN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute progressive weakness: urgent admission, serial forced vital capacity, cardiac monitoring, and intravenous immunoglobulin or plasma exchange for Guillain-Barre syndrome", claims: ["PNS-PN-001", "PNS-PN-020"] },
      { action: "Suspected vasculitic neuropathy (painful, stepwise, asymmetric): urgent specialist referral", claims: ["PNS-PN-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: optimise diabetes control, stop alcohol and give thiamine, replace vitamin B12, stop or change the offending medicine, treat hypothyroidism", claims: ["PNS-PN-020"] },
      { action: "Neuropathic pain: offer amitriptyline, duloxetine, gabapentin or pregabalin; if one fails or is not tolerated, switch to another", claims: ["PNS-PN-020"] },
    ],
    definitive: [
      { action: "Foot protection: daily inspection, well-fitting footwear, podiatry; falls assessment, physiotherapy, orthoses for foot drop", claims: ["PNS-PN-020"] },
      { action: "Chronic inflammatory demyelinating polyneuropathy: corticosteroids, intravenous immunoglobulin or plasma exchange under neurology", claims: ["PNS-PN-020"] },
    ],
    escalation: [
      { action: "Refer to neurology when the cause is not found, progression is rapid, motor involvement or asymmetry is prominent, or the pattern is demyelinating", claims: ["PNS-PN-001", "PNS-PN-020"] },
      { action: "Falling vital capacity or bulbar weakness: critical care for ventilation", claims: ["PNS-PN-020"] },
    ],
  },
  reasoning: [
    { answer: "Peripheral axons, some a metre long, carry sensory, motor and autonomic signals and rely on supply from a distant cell body and on myelin." },
    { answer: "Systemic insults damage axons from the tips backward, or immune and inherited processes strip myelin." },
    { answer: "Distal sensory loss and pain, lost reflexes, later distal weakness; unprotected feet ulcerate and balance fails." },
    { answer: "Symmetrical numbness and tingling in a stocking then glove distribution with absent ankle jerks." },
    { answer: "Lumbar canal stenosis and radiculopathy, cord disease including subacute combined degeneration (upper motor neurone signs), mononeuropathies, peripheral vascular disease, anxiety with hyperventilation." },
    { answer: "Progression over days, breathlessness or bulbar symptoms, marked autonomic disturbance, asymmetric painful stepwise deficits, or bladder and bowel involvement suggesting a cord lesion." },
    { answer: "Find and remove the cause, treat neuropathic pain, protect feet and mobility, and give immunotherapy for inflammatory neuropathies." },
    { answer: "Tempo, motor predominance, asymmetry and a demyelinating pattern on nerve conduction studies move the plan from primary care screening to urgent specialist care." },
  ],
  twist: {
    change: "Instead of a year, the tingling and weakness have climbed from his feet to his thighs in five days, two weeks after a diarrhoeal illness, and all reflexes are absent.",
    consequence: "This tempo is Guillain-Barre syndrome, not a chronic toxic neuropathy. Admit, measure forced vital capacity regularly, monitor the heart and blood pressure, and treat with intravenous immunoglobulin or plasma exchange.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain the glove-and-stocking distribution of a toxic or metabolic polyneuropathy.",
      prompt: "Why are the feet first, and when do the hands join in?",
      keyPoints: ["Axons depend on transport from the cell body", "Longest axons are most vulnerable", "Degeneration begins distally and moves proximally", "Hands affected when leg symptoms reach about the knee, matching axon length"],
      model: "Axons are maintained by transport of materials from the cell body. A generalised insult impairs this most at the far ends of the longest fibres, so they die back from the toes upward. The fibres to the fingers are about as long as those to the knee, so hand symptoms begin when the legs are affected to that level.",
      rule: "Longest fibres fail first.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old has had weak ankles since his teens, high-arched feet, thin lower legs and absent ankle reflexes with little sensory complaint. His father walks the same way.",
      prompt: "What type of neuropathy is this?",
      keyPoints: ["Slow onset from youth", "Pes cavus and distal wasting", "Family history", "Hereditary motor and sensory neuropathy"],
      model: "Charcot-Marie-Tooth disease (hereditary motor and sensory neuropathy). Foot deformity implies a neuropathy present during growth.",
      answerLabel: "Charcot-Marie-Tooth disease",
      rule: "Pes cavus plus family history: hereditary neuropathy.",
    },
    q3: {
      kind: "investigation",
      stem: "A 66-year-old woman has six months of symmetrical numbness in both feet with absent ankle reflexes. She takes metformin for type 2 diabetes and follows a vegan diet.",
      lead: "Which blood test, besides HbA1c, is most important to request?",
      options: [
        { text: "Vitamin B12", why: "Correct. Deficiency is treatable, is more likely with metformin and a vegan diet, and can damage the cord if missed." },
        { text: "Creatine kinase", why: "A test for muscle disease, not neuropathy.", errorType: "discrimination" },
        { text: "Acetylcholine receptor antibodies", why: "For myasthenia, which gives fatigable weakness without sensory loss.", errorType: "discrimination" },
        { text: "Serum calcium", why: "Not a usual cause of a chronic sensory neuropathy.", errorType: "knowledge" },
        { text: "D-dimer", why: "Unrelated to the presentation.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Do not attribute neuropathy to diabetes without excluding other treatable causes.",
      rule: "Diabetes does not exclude B12 deficiency.",
    },
    q4: {
      kind: "management",
      stem: "A man with Guillain-Barre syndrome is breathing comfortably with oxygen saturation of 98% on air. His forced vital capacity has fallen steadily over 12 hours and his voice is weak.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent critical care review for possible intubation", why: "Correct. A falling vital capacity and bulbar weakness predict ventilatory failure before saturations fall." },
        { text: "Continue ward observations because saturations are normal", why: "Saturations fall late in neuromuscular respiratory failure.", errorType: "application" },
        { text: "Start high-dose oral prednisolone", why: "Corticosteroids are not effective in Guillain-Barre syndrome.", errorType: "knowledge" },
        { text: "Arrange outpatient nerve conduction studies", why: "Confirmation must not delay supportive care.", errorType: "sequencing" },
        { text: "Give nebulised salbutamol", why: "The problem is muscle weakness, not bronchospasm.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Serial forced vital capacity guides the timing of ventilatory support.",
      rule: "Falling vital capacity: escalate before hypoxia.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 55-year-old woman develops a painful left foot drop, then three weeks later a right wrist drop, with weight loss, a purpuric rash and a raised ESR.",
      lead: "Which pattern of neuropathy is this?",
      options: [
        { text: "Mononeuritis multiplex from vasculitis", why: "Correct. Stepwise, painful infarction of individual named nerves with systemic features." },
        { text: "Length-dependent axonal polyneuropathy", why: "That is symmetrical and gradual, not stepwise and asymmetric.", errorType: "discrimination" },
        { text: "Guillain-Barre syndrome", why: "Symmetrical, ascending and areflexic over days.", errorType: "discrimination" },
        { text: "Two unrelated compression palsies", why: "Pain, rash, weight loss and raised ESR point to a systemic cause.", errorType: "reading" },
        { text: "Charcot-Marie-Tooth disease", why: "Lifelong, symmetrical and painless.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Ischaemia of the vasa nervorum picks off nerves one at a time; it needs urgent specialist treatment.",
      rule: "Nerves lost one by one with pain: vasculitis.",
    },
  },
  levels: {
    "Metabolic, toxic, deficiency, immune or inherited injury to nerves": { beginner: "Sugar, alcohol, missing vitamins, medicines or immune attack harm nerves" },
    "Dying-back degeneration of the longest axons": { beginner: "The longest fibres wither from their tips" },
    "Segmental demyelination": { beginner: "The insulation is stripped in patches" },
    "Glove-and-stocking numbness, tingling and burning pain": { beginner: "Numb, tingling or burning feet, then hands" },
    "Absent ankle reflexes, distal weakness and wasting": { beginner: "Lost ankle jerks and weak, thin feet and hands" },
    "Nerve conduction: low amplitudes (axonal) or slow velocities (demyelinating)": { beginner: "Electrical tests show which part is damaged" },
    "Painless foot ulcers, Charcot joints and falls": { beginner: "Unnoticed foot sores and falls" },
    "Respiratory and autonomic failure in acute neuropathy": { beginner: "Breathing and blood pressure can fail in sudden cases" },
  },
  enquiry: {
    opening: "Even after a full work-up, a sizeable share of people with a chronic neuropathy are told that no cause can be found.",
    questions: [
      {
        question: "Why do so many chronic axonal neuropathies remain unexplained?",
        status: "debated",
        answer: {
          beginner: "Nerves can be worn down by many small things together, such as age, weight, blood fats and borderline sugar, and no single test picks that up.",
          student: "Chronic idiopathic axonal polyneuropathy is typically mild, sensory and slowly progressive in older adults. Proposed contributors include impaired glucose tolerance and the metabolic syndrome, small-vessel disease, unrecognised genetic variants and past toxic exposure. Whether prediabetes causes neuropathy remains contested.",
          advanced: "Case-control findings on impaired glucose tolerance and idiopathic neuropathy are inconsistent, and components of the metabolic syndrome other than glucose (obesity, triglycerides) show associations in some cohorts. Wider genetic testing reclassifies some cases, but causation is hard to establish in a late-onset, multifactorial disorder.",
        },
        discriminate: "If metabolic factors were causal, treating them should slow progression or improve nerve fibre density; controlled evidence for this is limited.",
        limits: "Definitions of 'idiopathic' depend on how far investigation was taken, so studies are hard to compare.",
        claims: ["PNS-PN-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNS-PN-010", text: "Fibre types and functions; length-dependent dying-back axonopathy and the glove-and-stocking pattern; demyelinating, small-fibre, ganglionopathy and mononeuritis multiplex patterns; causes including diabetes, alcohol, vitamin B12 deficiency, drugs, paraprotein and hereditary neuropathy; clinical signs; nerve conduction patterns; foot complications; features of Guillain-Barre syndrome; chronic idiopathic axonal polyneuropathy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNS-PN-001", text: "NICE NG127: with persistent distal (stocking or glove-and-stocking) altered sensation and depressed reflexes, be alert to peripheral neuropathy and consider checking vitamin B12, thyroid function, coeliac serology, renal function, glucose and ESR, and alcohol use (AUDIT); refer for neurological assessment if no cause is found. Refer immediately rapidly progressive symmetrical numbness and weakness or imbalance; distal sensory change with brisk reflexes suggests brain or spine disease.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.10.2 to 1.10.6", review: "unreviewed" },
    { id: "PNS-PN-020", text: "Screening blood tests for treatable causes; indications for nerve conduction studies, lumbar puncture and specialist tests; forced vital capacity and cardiac monitoring with intravenous immunoglobulin or plasma exchange in Guillain-Barre syndrome; treating causes; neuropathic pain with amitriptyline, duloxetine, gabapentin or pregabalin; foot protection; immunotherapy for CIDP; referral triggers. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
