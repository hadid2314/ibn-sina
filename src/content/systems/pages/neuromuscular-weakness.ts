import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Neuromuscular weakness as a presentation: weakness arising from the lower motor neurone, peripheral nerve,
 * neuromuscular junction or muscle. Localises by pattern and recognises the threat to breathing and swallowing in
 * Guillain-Barré syndrome, myasthenic crisis and severe myopathy. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const neuromuscularWeakness: TopicPage = {
  slug: "neuromuscular-weakness",
  vignette: {
    text:
      "A 34-year-old woman has had 2 weeks of drooping eyelids and double vision that are worse in the evening. Over the last few days her voice becomes nasal when she talks for long, she has trouble chewing and she cannot keep her arms raised to dry her hair. Reflexes and sensation are normal. Sustained upward gaze makes her ptosis worse.",
    question: "Where is the problem, what is the most likely cause, and what must you monitor?",
    reveal:
      "Weakness that fatigues with use, with ptosis, diplopia and bulbar and proximal weakness, normal reflexes and normal sensation, localises to the neuromuscular junction: myasthenia gravis, usually from antibodies to the acetylcholine receptor. Check acetylcholine receptor antibodies, arrange nerve conduction studies with repetitive stimulation or single-fibre EMG, and CT of the thorax for thymoma. Because bulbar weakness is developing, monitor swallowing and forced vital capacity closely: a myasthenic crisis can cause respiratory failure. Avoid drugs that worsen myasthenia and involve neurology urgently.",
  },
  summary: {
    beginner:
      "Neuromuscular weakness comes from the nerves that control muscles, the junction where nerve meets muscle, or the muscles themselves, rather than from the brain or spinal cord. The pattern of weakness gives clues: weakness that gets worse with use, weakness rising up from the feet, or weakness of the shoulders and hips. The most important danger is weakness of breathing and swallowing muscles.",
    student:
      "Lower motor neurone weakness has wasting, reduced tone and reduced or absent reflexes; upper motor neurone signs suggest a central cause (see limb weakness). Localise: anterior horn cell (motor neurone disease; fasciculation, mixed signs), peripheral nerve (Guillain-Barré syndrome, GBS: rapidly ascending weakness, areflexia, often after infection; chronic neuropathies: distal weakness with sensory loss), neuromuscular junction (myasthenia gravis: fatigable ocular, bulbar and proximal weakness with normal reflexes; Lambert-Eaton syndrome: proximal weakness that improves briefly with effort, autonomic features, small cell lung cancer), muscle (myopathy: symmetrical proximal weakness, raised creatine kinase in inflammatory myositis; endocrine, drug and inherited causes; hypokalaemia). Monitor forced vital capacity (FVC), not oxygen saturation, for respiratory muscle weakness.",
    advanced:
      "Oxygen saturation and even blood gases stay normal until late in neuromuscular respiratory failure, so a falling FVC, a weak cough, inability to count in one breath, paradoxical abdominal movement and bulbar weakness are the earlier warnings. Reflexes may be preserved early in GBS, and some variants (Miller Fisher syndrome) present with ophthalmoplegia and ataxia. Normal creatine kinase does not exclude myopathy (steroid myopathy, some inflammatory forms).",
  },
  normal: {
    beginner: "A message travels from the spinal cord along a nerve to the muscle, where a chemical messenger makes the muscle contract.",
    student:
      "Anterior horn cells send axons through roots and peripheral nerves to muscle. At the neuromuscular junction, acetylcholine released from the terminal binds nicotinic receptors, depolarising the muscle membrane; acetylcholinesterase ends the signal. There is a safety margin: normally more acetylcholine and receptors are available than needed.",
    advanced: "With repeated firing, acetylcholine release per impulse falls. In myasthenia fewer functional receptors remove the safety margin, so transmission fails with use (fatigability and a decremental response on repetitive stimulation).",
  },
  keyPoints: [
    "Lower motor neurone signs: wasting, low tone, reduced reflexes. Upper motor neurone signs point centrally.",
    "Fatigable ptosis, diplopia and bulbar weakness with normal reflexes: myasthenia gravis.",
    "Rapid ascending weakness with areflexia after infection: Guillain-Barré syndrome.",
    "Symmetrical proximal weakness with raised creatine kinase: myopathy (check potassium, thyroid, drugs).",
    "Measure FVC and assess swallowing; oxygen saturation falls late.",
  ],
  mechanism: [
    {
      id: "path",
      kind: "trigger",
      label: "Motor signal runs from anterior horn cell through nerve and junction to muscle",
      why: {
        beginner: "Muscles need healthy nerve cells, nerves, a working junction and healthy muscle fibres.",
        student: "Each level of the lower motor unit can fail: anterior horn cell, root and nerve, neuromuscular junction or muscle fibre. Each gives a recognisable pattern.",
      },
      claims: ["PNP-NMW-010"],
    },
    {
      id: "horn",
      kind: "process",
      label: "Anterior horn cells degenerate (motor neurone disease)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The nerve cells in the spinal cord that control muscles die.",
        student: "Asymmetric, progressive weakness with wasting and fasciculation, often with upper motor neurone signs; sensation normal.",
      },
      claims: ["PNP-NMW-010"],
    },
    {
      id: "nerve",
      kind: "process",
      label: "Immune attack or metabolic injury damages peripheral nerves (neuropathy, GBS)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      predict: "Why are reflexes lost early in Guillain-Barré syndrome?",
      why: {
        beginner: "The body's immune system attacks the coating of the nerves after an infection, so signals slow down or stop.",
        student: "GBS: post-infectious (for example Campylobacter) antibodies against myelin or axonal antigens through molecular mimicry; ascending weakness, areflexia, mild sensory symptoms, back pain and autonomic instability. Chronic neuropathies cause distal weakness with sensory loss.",
      },
      claims: ["PNP-NMW-010"],
    },
    {
      id: "nmj",
      kind: "process",
      label: "Antibodies block transmission at the neuromuscular junction (myasthenia)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Antibodies block the switch between nerve and muscle, so muscles tire quickly.",
        student: "Myasthenia gravis: antibodies against acetylcholine receptors (or MuSK) reduce functional receptors; associated with thymic hyperplasia or thymoma. Lambert-Eaton: antibodies against presynaptic voltage-gated calcium channels, often paraneoplastic. Botulism blocks acetylcholine release.",
      },
      claims: ["PNP-NMW-010"],
    },
    {
      id: "muscle",
      kind: "process",
      label: "Muscle fibres are inflamed, metabolically impaired or genetically abnormal (myopathy)",
      from: [{ id: "path", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The muscles themselves are damaged by inflammation, hormones, medicines or inherited conditions.",
        student: "Inflammatory myositis (polymyositis, dermatomyositis), endocrine (hypothyroidism, Cushing syndrome), drugs (corticosteroids, statins, alcohol), electrolytes (hypokalaemia), and inherited dystrophies. Proximal, symmetrical weakness with preserved reflexes until late.",
      },
      claims: ["PNP-NMW-010"],
    },
    {
      id: "ascending",
      kind: "symptom",
      label: "Weakness rising from the legs over days, with tingling and areflexia",
      from: [{ id: "nerve", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Legs go weak first, then arms, over a few days, and reflexes disappear.",
        student: "Progression typically peaks within about four weeks; facial and bulbar weakness, back pain and autonomic dysfunction (arrhythmia, labile blood pressure) can occur.",
      },
      claims: ["PNP-NMW-010"],
    },
    {
      id: "fatigue",
      kind: "sign",
      label: "Fatigable ptosis, diplopia and bulbar weakness, reflexes normal",
      from: [{ id: "nmj", verb: "shows as", type: "reveals" }],
      why: "Weakness increases with sustained or repeated effort and improves with rest: ptosis on sustained upgaze, diplopia, nasal speech, chewing fatigue and proximal weakness. Pupils are spared, and sensation and reflexes are normal.",
      claims: ["PNP-NMW-010"],
    },
    {
      id: "ck",
      kind: "lab",
      label: "Raised creatine kinase, abnormal potassium or thyroid tests; specific antibodies",
      from: [
        { id: "muscle", verb: "is shown by", type: "reveals" },
        { id: "nmj", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show muscle damage, low salts or hormone problems, or the antibodies that cause myasthenia.",
        student: "Creatine kinase is raised in inflammatory myositis and many dystrophies; potassium, calcium, phosphate and thyroid function find metabolic causes; acetylcholine receptor antibodies support myasthenia; CSF protein is raised with a normal cell count in GBS.",
      },
      claims: ["PNP-NMW-020"],
    },
    {
      id: "resp",
      kind: "complication",
      label: "Respiratory failure and aspiration from weak diaphragm and bulbar muscles",
      from: [
        { id: "nerve", verb: "can cause", type: "risk" },
        { id: "nmj", verb: "can cause (crisis)", type: "risk" },
      ],
      why: "Weak respiratory muscles cause hypoventilation and a weak cough; bulbar weakness causes aspiration. FVC falls before oxygen saturation, so deterioration can be sudden. GBS also causes autonomic arrhythmias.",
      claims: ["PNP-NMW-010"],
    },
  ],
  mindMap: [
    { label: "Anterior horn cell", items: ["Motor neurone disease", "Spinal muscular atrophy", "Poliomyelitis"] },
    { label: "Nerve", items: ["Guillain-Barré syndrome", "Chronic inflammatory demyelinating polyneuropathy", "Diabetic and other neuropathies", "Critical illness neuropathy"] },
    { label: "Neuromuscular junction", items: ["Myasthenia gravis", "Lambert-Eaton syndrome", "Botulism", "Organophosphate poisoning"] },
    { label: "Muscle", items: ["Polymyositis and dermatomyositis", "Hypothyroid and steroid myopathy", "Statin myopathy", "Hypokalaemia", "Muscular dystrophies", "Rhabdomyolysis"] },
    { label: "Red flags", items: ["Rapid progression", "Bulbar weakness", "Breathlessness or weak cough", "Falling FVC", "Autonomic instability", "Dark urine"] },
    { label: "Key tests", items: ["Forced vital capacity", "Creatine kinase", "Potassium, calcium, phosphate, thyroid", "Acetylcholine receptor antibodies", "Nerve conduction studies and EMG", "Lumbar puncture", "CT thorax"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weakness spreading up from the legs over days, with tingling, after diarrhoea or a respiratory infection", node: "ascending", presents: ["altered-sensation-numbness-and-tingling", "limb-weakness"] },
      { text: "Drooping eyelids and double vision worse in the evening", node: "fatigue", presents: ["ptosis", "diplopia"] },
      { text: "Nasal speech, difficulty chewing or swallowing", node: "fatigue", presents: ["swallowing-problems", "speech-and-language-problems"] },
      { text: "Difficulty rising from a chair, climbing stairs or lifting arms above the head", node: "muscle", presents: ["falls"] },
      { text: "Muscle pain with dark urine after exertion, trauma or a statin", node: "muscle", presents: ["muscle-pain-myalgia"] },
      { text: "Breathlessness, weak cough, orthopnoea", node: "resp", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "Areflexia with symmetrical weakness; facial weakness", node: "ascending", presents: ["facial-weakness"] },
      { text: "Ptosis worsening on sustained upgaze; normal pupils and reflexes", node: "fatigue" },
      { text: "Symmetrical proximal weakness; heliotrope rash or Gottron papules", node: "muscle", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Wasting and fasciculation with brisk reflexes", node: "horn", presents: ["fasciculation"] },
      { text: "Paradoxical abdominal movement, inability to count to a high number in one breath", node: "resp" },
    ],
    labs: [
      { text: "Raised creatine kinase; low potassium; abnormal thyroid function", node: "ck", claims: ["PNP-NMW-020"] },
      { text: "Positive acetylcholine receptor antibodies; raised CSF protein with normal cell count", node: "ck", claims: ["PNP-NMW-020"] },
      { text: "Falling forced vital capacity", node: "resp", claims: ["PNP-NMW-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Forced vital capacity (repeated), swallow assessment, ECG and blood pressure monitoring",
        shows: {
          beginner: "Measures how strong the breathing muscles are and whether swallowing is safe.",
          student: "A falling FVC, weak cough or bulbar weakness signals the need for critical care review; saturations and gases change late. GBS needs cardiac monitoring for autonomic instability.",
        },
        node: "resp",
        claims: ["PNP-NMW-001", "PNP-NMW-020"],
      },
      { test: "Creatine kinase, urea and electrolytes, potassium, calcium, magnesium, phosphate, thyroid function, glucose, full blood count, inflammatory markers", shows: "Myopathy, rhabdomyolysis, electrolyte and endocrine causes.", node: "ck", claims: ["PNP-NMW-020"] },
    ],
    confirmatory: [
      { test: "Nerve conduction studies and EMG, including repetitive stimulation or single-fibre EMG", shows: "Demyelination or axonal loss (GBS, neuropathy); decrement at the junction (myasthenia); myopathic pattern; denervation (MND).", node: "nerve", claims: ["PNP-NMW-020"] },
      { test: "Acetylcholine receptor (and MuSK) antibodies; lumbar puncture if GBS suspected; myositis antibodies", shows: "Supports myasthenia; albuminocytological dissociation in GBS; myositis subtype.", node: "ck", claims: ["PNP-NMW-020"] },
    ],
    definitive: [
      { test: "CT thorax in myasthenia (thymoma) or Lambert-Eaton (lung cancer); muscle biopsy or MRI in myopathy; MRI spine if a cord lesion is possible", shows: "Thymoma or underlying malignancy; inflammatory or dystrophic myopathy; excludes cord compression.", node: "muscle", claims: ["PNP-NMW-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE; serial FVC and swallow assessment; nil by mouth if bulbar weakness; early critical care review for falling FVC, weak cough or bulbar failure; VTE prophylaxis if immobile", claims: ["PNP-NMW-001", "PNP-NMW-020"] },
    ],
    firstLine: [
      { action: "Guillain-Barré syndrome: intravenous immunoglobulin or plasma exchange; cardiac monitoring; analgesia for neuropathic and back pain", claims: ["PNP-NMW-020"] },
      { action: "Myasthenia gravis: pyridostigmine for symptoms with corticosteroid or other immunosuppression under neurology; avoid drugs that worsen it (for example aminoglycosides, magnesium, some beta-blockers)", claims: ["PNP-NMW-020"] },
      { action: "Correct hypokalaemia and other electrolytes; stop implicated drugs such as statins; intravenous fluids for rhabdomyolysis", claims: ["PNP-NMW-020"] },
    ],
    definitive: [
      { action: "Myasthenic crisis: intravenous immunoglobulin or plasma exchange with ventilatory support; thymectomy for thymoma and selected patients", claims: ["PNP-NMW-020"] },
      { action: "Inflammatory myositis: corticosteroids and immunosuppression, with screening for associated cancer in dermatomyositis", claims: ["PNP-NMW-020"] },
    ],
    escalation: [
      { action: "Falling FVC, inability to protect the airway or autonomic instability: intensive care for intubation and ventilation. Urgent neurology for any rapidly progressive weakness", claims: ["PNP-NMW-020"] },
    ],
  },
  reasoning: [
    { answer: "Anterior horn cells, roots, peripheral nerves, the neuromuscular junction and muscle fibres form the lower motor pathway." },
    { answer: "Motor neurones degenerate, nerves are attacked or damaged, junction transmission is blocked, or muscle fibres are inflamed or impaired." },
    { answer: "Weakness, falls and loss of independence; respiratory failure, aspiration and autonomic instability in acute forms." },
    { answer: "Speed of onset, distribution (ocular, bulbar, proximal, distal, ascending), fatigability, sensory symptoms, reflexes, pain, rash, drugs and recent infection." },
    { answer: "Common: drug and endocrine myopathy, hypokalaemia, peripheral neuropathy. Dangerous: Guillain-Barré syndrome, myasthenic crisis, rhabdomyolysis, botulism. Also MND, myositis and Lambert-Eaton syndrome. Exclude cord compression." },
    { answer: "Rapid progression, bulbar weakness, weak cough, breathlessness, falling FVC, autonomic instability, dark urine." },
    { answer: "Protect breathing and swallowing first, then localise and treat the cause: immunotherapy for GBS and myasthenia, correction of metabolic causes, immunosuppression for myositis." },
    { answer: "Respiratory decline, test results (antibodies, nerve studies, creatine kinase) and a malignancy found on imaging change the plan." },
  ],
  twist: {
    change: "Two days later her FVC has fallen on serial measurement, she is coughing when drinking and her voice is weak, though her oxygen saturation remains 97% on air.",
    consequence: "This is an evolving myasthenic crisis. Normal saturation is falsely reassuring. Make her nil by mouth, request urgent critical care review for possible ventilation, and start intravenous immunoglobulin or plasma exchange with neurology.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why weakness in myasthenia gravis worsens with repeated use and improves with rest.",
      prompt: "What happens to acetylcholine release during repeated firing, and why does it matter more in myasthenia?",
      keyPoints: ["Antibodies reduce functional acetylcholine receptors", "Normal junction has a safety margin", "Acetylcholine release per impulse falls with repeated firing", "In myasthenia the margin is lost, so transmission fails", "Rest restores release"],
      model: "Antibodies reduce the number of functional acetylcholine receptors, removing the normal safety margin. With repeated firing, less acetylcholine is released per impulse, so more junctions fail to reach threshold and fewer fibres contract. Rest allows release to recover, so strength returns.",
      rule: "Fewer receptors, no margin: weaker with use.",
    },
    q2: {
      kind: "recognition",
      stem: "A 40-year-old man has had 4 days of weakness that started in his legs and now affects his arms. He cannot stand unaided. Reflexes are absent. He had diarrhoea 3 weeks ago.",
      prompt: "What is the most likely diagnosis and the main danger?",
      keyPoints: ["Rapidly ascending weakness", "Areflexia", "Preceding gastrointestinal infection", "Guillain-Barré syndrome", "Risk of respiratory failure and autonomic instability"],
      model: "Guillain-Barré syndrome. The main dangers are respiratory muscle weakness and autonomic instability, so admit, monitor FVC and heart rhythm, and start intravenous immunoglobulin or plasma exchange with neurology.",
      answerLabel: "Guillain-Barré syndrome",
      rule: "Up from the feet with no reflexes: GBS.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 62-year-old smoker has difficulty climbing stairs, a dry mouth and constipation. Proximal leg weakness improves briefly after sustained effort, and reflexes are reduced but return after exercise.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Lambert-Eaton myasthenic syndrome", why: "Correct. Proximal weakness improving with effort, reduced reflexes, autonomic features, smoker." },
        { text: "Myasthenia gravis", why: "Weakness worsens with effort, typically ocular and bulbar, with normal reflexes.", errorType: "discrimination" },
        { text: "Polymyositis", why: "No improvement with effort and no autonomic features.", errorType: "discrimination" },
        { text: "Guillain-Barré syndrome", why: "Acute ascending weakness, not a subacute proximal syndrome that improves with effort.", errorType: "discrimination" },
        { text: "Statin myopathy", why: "No statin history and no autonomic features.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Lambert-Eaton is often paraneoplastic from small cell lung cancer; arrange CT thorax.",
      rule: "Better with effort plus dry mouth: Lambert-Eaton.",
    },
    q4: {
      kind: "investigation",
      stem: "A man with suspected Guillain-Barré syndrome on a ward has oxygen saturation of 98% on air but is struggling to cough.",
      lead: "Which measurement best tracks his risk of respiratory failure?",
      options: [
        { text: "Serial forced vital capacity", why: "Correct. It measures respiratory muscle strength and falls before saturations." },
        { text: "Pulse oximetry", why: "Saturation falls late in neuromuscular respiratory failure.", errorType: "threshold" },
        { text: "Peak expiratory flow rate", why: "Mainly reflects airway calibre and effort; FVC is the standard measure here.", errorType: "knowledge" },
        { text: "Chest radiograph", why: "Does not measure respiratory muscle strength.", errorType: "application" },
        { text: "Creatine kinase", why: "A muscle enzyme, unrelated to his ventilatory capacity.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "In neuromuscular weakness, vital capacity detects respiratory muscle failure before hypoxia; act on a falling trend.",
      rule: "Neuromuscular breathing: measure FVC, not sats.",
    },
    q5: {
      kind: "management",
      stem: "A woman with known myasthenia gravis develops pneumonia. Her FVC is falling and she has a weak voice and difficulty swallowing.",
      lead: "Which antibiotic choice should be avoided if possible?",
      options: [
        { text: "Gentamicin", why: "Correct. Aminoglycosides impair neuromuscular transmission and can worsen myasthenia." },
        { text: "Amoxicillin", why: "Not a recognised trigger of myasthenic weakness.", errorType: "knowledge" },
        { text: "Doxycycline", why: "Not the class most associated with worsening myasthenia.", errorType: "knowledge" },
        { text: "Co-amoxiclav", why: "Not a recognised trigger of myasthenic weakness.", errorType: "knowledge" },
        { text: "Any antibiotic should be withheld", why: "Infection precipitates crisis and must be treated.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Aminoglycosides, and also some other drugs such as intravenous magnesium, worsen neuromuscular transmission; choose an alternative and escalate for falling FVC.",
      rule: "Myasthenia: avoid aminoglycosides.",
      safetyCritical: true,
    },
  },
  levels: {
    "Motor signal runs from anterior horn cell through nerve and junction to muscle": { beginner: "Nerve cell, nerve, junction, muscle" },
    "Anterior horn cells degenerate (motor neurone disease)": { beginner: "Muscle-controlling nerve cells die" },
    "Immune attack or metabolic injury damages peripheral nerves (neuropathy, GBS)": { beginner: "Nerves are damaged" },
    "Antibodies block transmission at the neuromuscular junction (myasthenia)": { beginner: "The nerve-muscle switch is blocked" },
    "Muscle fibres are inflamed, metabolically impaired or genetically abnormal (myopathy)": { beginner: "The muscles themselves are damaged" },
    "Weakness rising from the legs over days, with tingling and areflexia": { beginner: "Weakness rising from the feet" },
    "Fatigable ptosis, diplopia and bulbar weakness, reflexes normal": { beginner: "Muscles tire with use" },
    "Raised creatine kinase, abnormal potassium or thyroid tests; specific antibodies": { beginner: "Blood tests point to the cause" },
    "Respiratory failure and aspiration from weak diaphragm and bulbar muscles": { beginner: "Breathing and swallowing fail" },
  },
  enquiry: {
    opening: "The thymus is a small gland that mostly shrinks in adulthood, yet it seems to play a central part in why some people develop myasthenia gravis.",
    questions: [
      {
        question: "Why does removing the thymus help some people with myasthenia gravis who have no thymoma?",
        status: "established",
        answer: {
          beginner: "The thymus seems to help train the immune cells that make the harmful antibodies, so removing it can calm the disease in some people.",
          student: "In acetylcholine receptor antibody-positive myasthenia, the thymus often shows hyperplasia with germinal centres containing receptor-expressing cells and autoreactive lymphocytes. Thymectomy reduces this source and has been shown to improve outcomes in selected patients.",
          advanced: "Benefit appears concentrated in younger patients with generalised, receptor antibody-positive disease; why some do not respond, and the role in MuSK antibody or ocular disease, are less clear.",
        },
        discriminate: "Do thymic histology or antibody titres before surgery predict who benefits from thymectomy?",
        limits: "Benefit develops slowly and depends on patient selection.",
        claims: ["PNP-NMW-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNP-NMW-010", text: "Organisation of the lower motor pathway and lower versus upper motor neurone signs; motor neurone disease; Guillain-Barré syndrome with molecular mimicry, ascending weakness, areflexia and autonomic involvement; myasthenia gravis with receptor antibodies, safety margin and fatigability; Lambert-Eaton syndrome and botulism; inflammatory, endocrine, drug, electrolyte and inherited myopathies; respiratory and bulbar failure with late fall in oxygen saturation; role of the thymus and thymectomy in myasthenia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNP-NMW-001", text: "NICE NG127: refer immediately adults with rapidly progressive (within 4 weeks) symmetrical limb weakness for neurological assessment and assessment of bulbar and respiratory function, and adults with rapidly progressive (hours to days) symmetrical numbness and weakness or imbalance.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.2 and 1.10.2", review: "unreviewed" },
    { id: "PNP-NMW-020", text: "Serial FVC, swallow assessment and cardiac monitoring; creatine kinase, electrolytes, thyroid function and other bloods; nerve conduction studies, repetitive stimulation and EMG; acetylcholine receptor, MuSK and myositis antibodies; lumbar puncture; CT thorax, muscle biopsy or MRI and MRI spine; critical care review for falling FVC or bulbar failure; VTE prophylaxis; intravenous immunoglobulin or plasma exchange for GBS and myasthenic crisis; pyridostigmine and immunosuppression for myasthenia and avoidance of aminoglycosides and magnesium; electrolyte correction, stopping implicated drugs and fluids for rhabdomyolysis; thymectomy; immunosuppression and cancer screening in myositis; intensive care and urgent neurology escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
