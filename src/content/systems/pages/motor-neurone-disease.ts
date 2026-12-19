import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Motor neurone disease, centred on amyotrophic lateral sclerosis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const motorNeuroneDisease: TopicPage = {
  slug: "motor-neurone-disease",
  vignette: {
    text:
      "A 62-year-old retired electrician has noticed over eight months that his right hand has become clumsy and thin; he now struggles with buttons and keys. His wife says his speech is slightly slurred in the evenings. He has muscle cramps and has seen flickering under the skin of his arms. On examination the small muscles of the right hand are wasted with visible twitching, yet the reflexes in that arm are brisk and both plantar responses are upgoing. Sensation is normal throughout.",
    question: "Why are wasting and brisk reflexes in the same limb so significant, and what does the normal sensation tell you?",
    reveal:
      "Motor neurone disease, most likely amyotrophic lateral sclerosis. Wasting and fasciculation show that lower motor neurones are dying; brisk reflexes and upgoing plantars show that upper motor neurones are affected too. Few other conditions cause both without any sensory loss. He needs prompt neurology referral, tests to exclude mimics such as cervical cord compression, and care from a specialist multidisciplinary team that monitors breathing, swallowing and communication.",
  },
  summary: {
    beginner:
      "Motor neurone disease slowly destroys the nerve cells that tell muscles to move. Muscles become weak, thin and twitchy, and later speaking, swallowing and breathing are affected. Feeling, eyesight and usually thinking stay normal. There is no cure, but good care, breathing support and one medicine can lengthen life and make it more comfortable.",
    student:
      "Motor neurone disease (MND) is progressive degeneration of upper motor neurones (UMN) in the motor cortex and lower motor neurones (LMN) in the brainstem and anterior horn. Amyotrophic lateral sclerosis (ALS) is the commonest form and combines LMN signs (wasting, fasciculation, weakness) with UMN signs (spasticity, brisk reflexes, extensor plantars), often in the same limb. Other patterns: progressive bulbar palsy, progressive muscular atrophy (LMN only) and primary lateral sclerosis (UMN only). Sensation, eye movements and sphincters are spared. Diagnosis is clinical, supported by electromyography (EMG) and by imaging to exclude mimics. Management is multidisciplinary: riluzole, non-invasive ventilation (NIV) for respiratory muscle weakness, gastrostomy for dysphagia, symptom control and advance care planning.",
    advanced:
      "Most cases are sporadic; a minority are familial, with C9orf72 repeat expansion and SOD1 mutations the best known. Cytoplasmic aggregates of the protein TDP-43 are found in most cases and also in a large proportion of frontotemporal dementia, with which MND forms a clinical and pathological spectrum: mild executive or behavioural change is common and frank dementia occurs in a minority. Sparing of oculomotor and sacral (Onuf's nucleus) neurones is characteristic but not absolute in long survivors on ventilation.",
  },
  normal: {
    beginner: "A movement needs two nerve cells in a chain: one from the brain down the spinal cord, and a second from the cord out to the muscle.",
    student:
      "The UMN runs from the motor cortex through the corticospinal or corticobulbar tract and has a net inhibitory influence on spinal reflexes. The LMN runs from the anterior horn or cranial nerve motor nucleus to the muscle, which depends on it for both activation and trophic support.",
    advanced: "One LMN and the fibres it supplies form a motor unit; surviving units can sprout to adopt denervated fibres, which delays weakness until many neurones are lost.",
  },
  keyPoints: [
    "Mixed UMN and LMN signs with no sensory loss: think MND.",
    "Fasciculation with wasting and weakness matters; fasciculation alone is usually benign.",
    "Eye movements, sensation and sphincters are spared.",
    "Death is usually from respiratory failure: monitor breathing and offer NIV.",
    "Riluzole gives a modest survival benefit; care is led by a specialist multidisciplinary team.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Sporadic degeneration, with a genetic cause in a minority",
      why: {
        beginner: "In most people nobody knows why it starts. In a few it runs in the family.",
        student: "Risk rises with age. Familial cases include C9orf72 expansions and SOD1 mutations. Proposed mechanisms include protein aggregation (TDP-43), glutamate excitotoxicity and impaired RNA handling.",
      },
      uncertain: true,
      claims: ["NEU-MND-010"],
    },
    {
      id: "lmn",
      kind: "process",
      label: "Anterior horn and brainstem motor neurones die",
      from: [{ id: "cause", verb: "leads to loss of", type: "causes" }],
      why: {
        beginner: "The nerve cells that connect directly to muscle die, so the muscle loses its supply.",
        student: "Denervated fibres atrophy. Surviving neurones reinnervate neighbours, forming large unstable motor units that discharge spontaneously.",
      },
      claims: ["NEU-MND-010"],
    },
    {
      id: "umn",
      kind: "process",
      label: "Corticospinal and corticobulbar neurones die",
      from: [{ id: "cause", verb: "also leads to loss of", type: "causes" }],
      why: {
        beginner: "The nerve cells from the brain that control and calm the reflexes also die.",
        student: "Loss of descending inhibition causes spasticity, hyperreflexia and extensor plantar responses; in the bulbar muscles it causes a spastic tongue, brisk jaw jerk and emotional lability.",
      },
      claims: ["NEU-MND-010"],
    },
    {
      id: "wasting",
      kind: "sign",
      label: "Wasting, fasciculation and weakness",
      from: [{ id: "lmn", verb: "shows as", type: "causes" }],
      why: "Asymmetric onset is usual, often in a hand, a foot (foot drop) or the tongue. Fasciculations are visible discharges of whole motor units.",
      claims: ["NEU-MND-010"],
    },
    {
      id: "mixed",
      kind: "sign",
      label: "Brisk reflexes in a wasted limb, upgoing plantars",
      from: [
        { id: "umn", verb: "shows as", type: "causes" },
        { id: "lmn", verb: "coexists with, giving", type: "causes" },
      ],
      predict: "A wasted limb from a nerve or root lesion has reduced reflexes. What does a brisk reflex in a wasted limb imply?",
      why: {
        beginner: "Thin muscles normally have weak reflexes. Lively reflexes in a thin limb mean both nerve cells in the chain are affected.",
        student: "The combination localises to two levels of the motor system at once with no sensory involvement, which is the clinical signature of ALS.",
      },
      claims: ["NEU-MND-010"],
    },
    {
      id: "bulbar",
      kind: "symptom",
      label: "Slurred speech, difficulty swallowing, drooling",
      from: [{ id: "lmn", verb: "in the brainstem, with corticobulbar loss, causes", type: "causes" }],
      why: {
        beginner: "The muscles of the tongue and throat weaken, so speech slurs and food or saliva goes the wrong way.",
        student: "Bulbar palsy (wasted fasciculating tongue, nasal speech) and pseudobulbar palsy (stiff slow tongue, brisk jaw jerk) often coexist. Dysphagia causes weight loss and aspiration.",
      },
      claims: ["NEU-MND-010"],
    },
    {
      id: "emg",
      kind: "lab",
      label: "EMG: widespread denervation with normal sensory conduction",
      from: [{ id: "lmn", verb: "is shown by", type: "reveals" }],
      why: "Fibrillation and fasciculation potentials with chronic reinnervation changes in several body regions, including clinically normal muscles. Sensory nerve studies are normal and there is no motor conduction block.",
      claims: ["NEU-MND-010"],
    },
    {
      id: "resp",
      kind: "complication",
      label: "Respiratory muscle weakness and ventilatory failure",
      from: [{ id: "lmn", verb: "reaching the diaphragm causes", type: "risk" }],
      why: {
        beginner: "The breathing muscles weaken. Trouble starts at night, when lying flat makes breathing hardest.",
        student: "Diaphragm weakness gives orthopnoea, broken sleep, morning headache and daytime sleepiness from nocturnal hypoventilation, then type 2 respiratory failure. This is the usual cause of death.",
      },
      claims: ["NEU-MND-010"],
    },
    {
      id: "asp",
      kind: "complication",
      label: "Aspiration pneumonia and malnutrition",
      from: [{ id: "bulbar", verb: "leads to", type: "risk" }],
      why: "An unsafe swallow and a weak cough allow aspiration; reduced intake and hypermetabolism cause weight loss, which worsens prognosis.",
      claims: ["NEU-MND-010"],
    },
  ],
  mindMap: [
    { label: "Patterns", items: ["Amyotrophic lateral sclerosis (UMN and LMN)", "Progressive bulbar palsy", "Progressive muscular atrophy (LMN only)", "Primary lateral sclerosis (UMN only)"] },
    { label: "LMN signs", items: ["Wasting", "Fasciculation", "Weakness", "Reduced tone"] },
    { label: "UMN signs", items: ["Spasticity", "Brisk reflexes", "Extensor plantars", "Brisk jaw jerk", "Emotional lability"] },
    { label: "Spared", items: ["Sensation", "Eye movements", "Bladder and bowel sphincters"] },
    { label: "Mimics", items: ["Cervical myelopathy with radiculopathy", "Multifocal motor neuropathy", "Myasthenia gravis", "Inclusion body myositis", "Benign fasciculation"] },
    { label: "Care", items: ["Riluzole", "Non-invasive ventilation", "Gastrostomy", "Communication aids", "Advance care planning"] },
  ],
  presentation: {
    symptoms: [
      { text: "Progressive, asymmetric weakness of a hand or foot; tripping or dropping things", node: "wasting", presents: ["limb-weakness", "falls"] },
      { text: "Muscle twitching and cramps", node: "wasting", presents: ["fasciculation"] },
      { text: "Slurred speech", node: "bulbar", presents: ["speech-and-language-problems"] },
      { text: "Difficulty swallowing, choking, drooling", node: "bulbar", presents: ["swallowing-problems"] },
      { text: "Breathlessness lying flat, poor sleep, morning headache", node: "resp", presents: ["breathlessness"] },
      { text: "Weight loss", node: "asp", presents: ["weight-loss"] },
    ],
    signs: [
      { text: "Wasting and fasciculation, including the tongue", node: "wasting", presents: ["neuromuscular-weakness"] },
      { text: "Brisk reflexes in wasted limbs, spasticity, extensor plantars", node: "mixed" },
      { text: "Normal sensation and normal eye movements", node: "mixed" },
      { text: "Change in behaviour or executive function in some", node: "cause", presents: ["behaviour-personality-change"] },
    ],
    labs: [
      { text: "EMG: active and chronic denervation in several regions", node: "emg" },
      { text: "Creatine kinase normal or mildly raised", node: "lmn" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full neurological examination, including the tongue, reflexes, plantars and sensation",
        shows: {
          beginner: "The pattern on examination is the main evidence. No single test proves the diagnosis.",
          student: "The diagnosis is clinical: UMN and LMN signs in more than one region, progression over time and no sensory signs.",
        },
        node: "mixed",
        claims: ["NEU-MND-020"],
      },
      { test: "Bloods including creatine kinase, thyroid function, calcium, vitamin B12 and serum protein electrophoresis", shows: "Look for treatable causes of weakness or fasciculation; usually normal in MND.", node: "lmn", claims: ["NEU-MND-020"] },
    ],
    confirmatory: [
      { test: "Nerve conduction studies and EMG", shows: "Support LMN loss in several regions and exclude neuropathies, especially multifocal motor neuropathy with conduction block, which is treatable.", node: "emg", claims: ["NEU-MND-020"] },
    ],
    definitive: [
      { test: "MRI of brain and spinal cord", shows: "Normal or non-specific in MND; done to exclude structural mimics such as cervical cord and root compression.", node: "umn", claims: ["NEU-MND-020"] },
      { test: "Respiratory function: symptoms, vital capacity, sniff nasal pressure, overnight oximetry or blood gases", shows: "Baseline at diagnosis, then repeated regularly to detect respiratory muscle weakness early.", node: "resp", claims: ["NEU-MND-001", "NEU-MND-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer without delay to neurology when MND is suspected; the diagnosis is given by a specialist, with time, privacy and written information", claims: ["NEU-MND-001"] },
      { action: "Acute breathlessness: assess for respiratory failure and aspiration; give oxygen cautiously because of the risk of carbon dioxide retention", claims: ["NEU-MND-001", "NEU-MND-020"] },
    ],
    firstLine: [
      { action: "Coordinated care from a specialist MND multidisciplinary team: neurology, specialist nurse, physiotherapy, occupational therapy, speech and language therapy, dietetics, respiratory and palliative care", claims: ["NEU-MND-001"] },
      { action: "Riluzole, which gives a modest prolongation of survival; monitor liver function", claims: ["NEU-MND-001", "NEU-MND-020"] },
      { action: "Symptom control: quinine first line for cramps (then baclofen), an antispasmodic such as baclofen for spasticity, an antimuscarinic such as glycopyrronium for drooling, and equipment and communication aids", claims: ["NEU-MND-001", "NEU-MND-020"] },
    ],
    definitive: [
      { action: "Non-invasive ventilation for symptoms or signs of respiratory muscle weakness: improves survival and quality of life", claims: ["NEU-MND-001", "NEU-MND-020"] },
      { action: "Discuss gastrostomy early, before respiratory function makes the procedure hazardous", claims: ["NEU-MND-001"] },
    ],
    escalation: [
      { action: "Advance care planning from an early stage: wishes about ventilation, feeding and place of care, including advance decisions to refuse treatment", claims: ["NEU-MND-001"] },
      { action: "Palliative care for breathlessness, anxiety and secretions at the end of life, with anticipatory medicines at home", claims: ["NEU-MND-001"] },
    ],
  },
  reasoning: [
    { answer: "Movement needs an upper motor neurone from cortex to cord and a lower motor neurone from cord to muscle." },
    { answer: "Both sets of motor neurones degenerate, while sensory and autonomic pathways are spared." },
    { answer: "Progressive weakness and wasting spread from one region to others, then affect speech, swallowing and breathing." },
    { answer: "Asymmetric painless weakness with wasting, fasciculation and brisk reflexes, or progressive slurring and choking." },
    { answer: "Cervical spondylotic myelopathy with radiculopathy, multifocal motor neuropathy, myasthenia gravis, inclusion body myositis, benign fasciculation." },
    { answer: "Orthopnoea, morning headache, weak cough, choking or rapid weight loss." },
    { answer: "Confirm the diagnosis and exclude mimics, then support each failing function early and plan ahead with the patient." },
    { answer: "Sensory loss, sphincter disturbance, eye movement problems, fatigable weakness or conduction block all point away from MND." },
  ],
  twist: {
    change: "The same man also has neck pain, numbness in both hands and urinary urgency; the wasting is confined to the hands, and the legs are spastic.",
    consequence: "Sensory and sphincter symptoms point to cervical spondylotic myelopathy with root compression: LMN signs at the level of the lesion and UMN signs below it. MRI of the cervical spine is the key test, and it is treatable by decompression.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how one disease produces both wasting with fasciculation and brisk reflexes with spasticity.",
      prompt: "Which two neurones are in the motor pathway, and what does each do?",
      keyPoints: ["LMN loss denervates muscle: wasting and weakness", "Unstable reinnervated motor units fire spontaneously: fasciculation", "UMN loss removes descending inhibition: spasticity, hyperreflexia", "Both lost together, sensory pathways spared"],
      model: "Death of anterior horn cells removes the nerve supply and trophic support of muscle, so it wastes; surviving enlarged motor units discharge spontaneously as fasciculations. Death of corticospinal neurones removes inhibition of spinal reflex arcs, so tone and reflexes increase and the plantars become extensor. As long as some LMNs survive in a segment, the reflex arc is intact and can be brisk despite wasting.",
      rule: "Two neurones, two sets of signs, no sensory loss.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old woman has six months of slurred speech and choking on drinks. Her tongue is wasted and flickering, the jaw jerk is brisk and she laughs and cries easily. Limb sensation is normal.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Wasted fasciculating tongue (LMN)", "Brisk jaw jerk and emotional lability (UMN)", "Progressive", "No sensory signs"],
      model: "Bulbar-onset motor neurone disease, with mixed bulbar and pseudobulbar palsy.",
      answerLabel: "Bulbar-onset motor neurone disease",
      rule: "Tongue fasciculation with a brisk jaw jerk: MND.",
    },
    q3: {
      kind: "discrimination",
      stem: "A patient has progressive weakness of the arms and legs with wasting and fasciculation.",
      lead: "Which additional finding would most strongly suggest a diagnosis other than motor neurone disease?",
      options: [
        { text: "Glove-and-stocking sensory loss", why: "Correct. Sensory loss is not a feature of MND and suggests a neuropathy or cord lesion." },
        { text: "Extensor plantar responses", why: "A UMN sign expected in ALS.", errorType: "knowledge" },
        { text: "Tongue fasciculation", why: "Typical of bulbar involvement in MND.", errorType: "knowledge" },
        { text: "Brisk jaw jerk", why: "A UMN bulbar sign seen in MND.", errorType: "discrimination" },
        { text: "Muscle cramps", why: "Common in MND.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "MND is a pure motor disorder; sensory signs should prompt a search for another cause.",
      rule: "Sensory loss argues against MND.",
    },
    q4: {
      kind: "management",
      stem: "A man with ALS reports waking unrefreshed with headaches and cannot lie flat. His vital capacity has fallen.",
      lead: "Which intervention is most likely to improve both survival and quality of life?",
      options: [
        { text: "Non-invasive ventilation", why: "Correct. It treats nocturnal hypoventilation from diaphragm weakness." },
        { text: "Long-term oxygen therapy alone", why: "Does not treat hypoventilation and may worsen carbon dioxide retention.", errorType: "mechanism" },
        { text: "A night-time benzodiazepine for sleep", why: "Risks further respiratory depression if used as the only measure.", errorType: "application" },
        { text: "Increasing the dose of riluzole", why: "There is no dose escalation and it does not treat ventilatory failure.", errorType: "knowledge" },
        { text: "Inhaled salbutamol", why: "The problem is muscle weakness, not bronchospasm.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Orthopnoea and morning headache indicate nocturnal hypoventilation; NIV is the evidence-based treatment.",
      rule: "Morning headache in MND: think carbon dioxide, offer NIV.",
    },
    q5: {
      kind: "investigation",
      stem: "A 50-year-old has slowly progressive, asymmetric wasting and weakness of the forearms without UMN signs or sensory loss.",
      lead: "Which investigation is most important to identify a treatable mimic?",
      options: [
        { text: "Nerve conduction studies looking for motor conduction block", why: "Correct. Multifocal motor neuropathy responds to intravenous immunoglobulin." },
        { text: "Muscle biopsy", why: "Not the first test for a pure LMN syndrome.", errorType: "sequencing" },
        { text: "CT head", why: "A cortical lesion would not cause LMN signs.", errorType: "mechanism" },
        { text: "Lumbar puncture", why: "Rarely helpful here.", errorType: "guessing" },
        { text: "Serum creatine kinase alone", why: "Non-specific and often mildly raised in MND.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A pure LMN picture in the arms without UMN signs must prompt a search for conduction block.",
      rule: "LMN only: exclude multifocal motor neuropathy.",
    },
  },
  levels: {
    "Sporadic degeneration, with a genetic cause in a minority": { beginner: "Starts for unknown reasons; sometimes inherited" },
    "Anterior horn and brainstem motor neurones die": { beginner: "Nerve cells to the muscles die" },
    "Corticospinal and corticobulbar neurones die": { beginner: "Nerve cells from the brain die" },
    "Wasting, fasciculation and weakness": { beginner: "Thin, twitching, weak muscles" },
    "Brisk reflexes in a wasted limb, upgoing plantars": { beginner: "Lively reflexes in a thin limb" },
    "Slurred speech, difficulty swallowing, drooling": { beginner: "Slurred speech and trouble swallowing" },
    "EMG: widespread denervation with normal sensory conduction": { beginner: "Needle test shows muscles losing their nerves" },
    "Respiratory muscle weakness and ventilatory failure": { beginner: "Breathing muscles weaken" },
    "Aspiration pneumonia and malnutrition": { beginner: "Chest infections and weight loss" },
  },
  enquiry: {
    opening: "The disease destroys the neurones that move the limbs and tongue yet leaves those that move the eyes almost untouched.",
    questions: [
      {
        question: "Why are the motor neurones for eye movements and the sphincters spared?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. These nerve cells seem to be built slightly differently, and something about that protects them.",
          student: "Oculomotor and Onuf's nucleus neurones resist degeneration. Proposed reasons include differences in calcium buffering, in glutamate receptor make-up and in the pattern of inputs they receive, but none is proven.",
          advanced: "Comparing gene expression in resistant and vulnerable motor neurone pools is an active research strategy for finding protective factors. The sparing is relative: eye movement abnormalities are described in people who survive for long periods on invasive ventilation.",
        },
        discriminate: "Whether transferring a candidate protective factor into vulnerable neurones in experimental models slows their loss.",
        limits: "Most mechanistic data come from animal models based on rare genetic forms, which may not represent sporadic disease.",
        claims: ["NEU-MND-010"],
      },
    ],
  },
  sources: [S.ng42, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-MND-010", text: "Upper and lower motor neurone anatomy and signs, clinical patterns of MND, sparing of sensory, oculomotor and sphincter function, TDP-43 pathology and genetic associations, the overlap with frontotemporal dementia, EMG findings and the mechanism of respiratory failure. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-MND-001", text: "NICE NG42: refer without delay when MND is suspected, naming the possible diagnosis; the diagnosis is given by a consultant neurologist; follow-up with the MDT within 4 weeks; coordinated care from a specialist MND multidisciplinary team (neurologist, specialist nurse, dietitian, physiotherapist, occupational therapist and others); consider quinine first line for cramps, then baclofen; consider an antimuscarinic or glycopyrronium for drooling; discuss gastrostomy early and regularly, explaining the risks of late placement; assess and monitor respiratory function, treat reversible causes, offer non-invasive ventilation for respiratory impairment and consider urgent NIV if it worsens; opioids and benzodiazepines for breathlessness; cough augmentation; discuss end of life wishes, ADRT and DNACPR at trigger points, with anticipatory medicines at home. Riluzole is recommended for the ALS form by NICE TA20.", source: "nice-ng42", locator: "Recommendations 1.1.1-1.1.4, 1.2.1-1.2.8, 1.5.1-1.5.11, 1.7.1-1.7.7, 1.8.2, 1.8.12-1.8.13, 1.11.6-1.11.7, 1.13.1-1.13.5, 1.14.1-1.14.4, 1.15.1", review: "unreviewed" },
    { id: "NEU-MND-020", text: "Examination, blood tests, nerve conduction studies, EMG and MRI to exclude mimics; specific respiratory tests (vital capacity, sniff nasal pressure, oximetry); cautious oxygen; liver monitoring on riluzole; spasticity treatment; the survival benefit of NIV. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
