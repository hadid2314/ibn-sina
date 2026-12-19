import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Myasthenia gravis. Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const myastheniaGravis: TopicPage = {
  slug: "myasthenia-gravis",
  vignette: {
    text:
      "A 34-year-old woman notices that her eyelids droop and she sees double by the evening, although she is fine on waking. Chewing a steak tires her jaw and her voice fades during long phone calls. On examination her ptosis worsens after 60 seconds of looking upwards. Reflexes and sensation are normal.",
    question: "Why does her weakness get worse with use and recover with rest?",
    reveal:
      "Myasthenia gravis. Antibodies against the acetylcholine receptor reduce the number of working receptors at the neuromuscular junction. With repeated firing the amount of acetylcholine released per impulse falls, and with too few receptors the signal drops below the threshold needed to make the muscle fibre fire. Rest restores transmitter stores. Check acetylcholine receptor antibodies, image the thymus, and measure forced vital capacity if there are bulbar or breathing symptoms.",
  },
  summary: {
    beginner:
      "Nerves tell muscles to move by releasing a chemical messenger onto receivers on the muscle. In myasthenia gravis the body's own defences attack those receivers, so the message fades when a muscle is used repeatedly. Eyelids droop, vision doubles and chewing, swallowing or speaking tire. Tablets boost the messenger and other medicines calm the immune attack.",
    student:
      "Myasthenia gravis (MG) is an autoimmune disorder of the postsynaptic neuromuscular junction, most often caused by antibodies to the acetylcholine receptor (AChR); some have antibodies to muscle-specific kinase (MuSK). It gives fatigable weakness of ocular (ptosis, diplopia), bulbar, facial, neck and proximal limb muscles with normal reflexes and sensation. It is associated with thymic hyperplasia and thymoma. Investigate with antibodies, neurophysiology (repetitive nerve stimulation, single-fibre electromyography) and CT or MRI of the thymus. Treat with pyridostigmine for symptoms, corticosteroids and steroid-sparing immunosuppressants, and thymectomy in selected patients. Myasthenic crisis (respiratory or severe bulbar failure) needs forced vital capacity (FVC) monitoring, intravenous immunoglobulin or plasma exchange, and ventilatory support.",
    advanced:
      "AChR antibodies (mainly IgG1 and IgG3) act by complement-mediated damage to the postsynaptic folds, cross-linking with accelerated receptor internalisation, and to a lesser extent direct blockade. MuSK antibodies are IgG4, do not fix complement, disrupt receptor clustering, respond poorly to acetylcholinesterase inhibitors and are not linked to thymic disease. Antibody titre does not track severity between patients. 'Seronegative' cases may have low-affinity AChR or LRP4 antibodies. The simple receptor-loss model does not explain the selective vulnerability of extraocular muscles.",
  },
  normal: {
    beginner: "A nerve ending releases a messenger called acetylcholine. It lands on receivers on the muscle, the muscle fires and contracts. There is normally far more signal than needed.",
    student:
      "A motor nerve action potential opens presynaptic voltage-gated calcium channels; vesicles release acetylcholine, which binds nicotinic receptors on the postsynaptic folds and produces an end-plate potential well above the threshold for a muscle action potential (the safety factor). Acetylcholinesterase then clears the transmitter.",
    advanced: "During repetitive firing quantal release normally runs down, but the safety factor keeps every end-plate potential suprathreshold, so no fibres drop out.",
  },
  keyPoints: [
    "Fatigable weakness with normal reflexes and sensation: think neuromuscular junction.",
    "Ptosis and diplopia are the commonest first symptoms; pupils are spared.",
    "Acetylcholine receptor antibodies first; MuSK antibodies if negative.",
    "Image the thymus in every new case.",
    "Bulbar or breathing symptoms: measure FVC, not peak flow or oxygen saturation alone.",
    "Many medicines worsen MG, including aminoglycosides, magnesium and beta-blockers.",
  ],
  mechanism: [
    {
      id: "thymus",
      kind: "trigger",
      label: "Loss of immune tolerance, often with thymic hyperplasia or thymoma",
      why: {
        beginner: "The thymus trains immune cells. When it misbehaves, immune cells that attack the body's own muscle receivers escape.",
        student: "Thymic myoid cells express AChR; hyperplasia (typical in younger women) or thymoma is thought to prime autoreactive T and B cells. Other autoimmune disease often coexists.",
      },
      uncertain: true,
      claims: ["PNS-MG-010"],
    },
    {
      id: "antibody",
      kind: "process",
      label: "Antibodies bind postsynaptic acetylcholine receptors",
      from: [{ id: "thymus", verb: "generates", type: "causes" }],
      why: {
        beginner: "Antibodies stick to the receivers on the muscle side of the junction.",
        student: "IgG against the nicotinic AChR in most; anti-MuSK in a minority; some have no detectable antibody.",
      },
      claims: ["PNS-MG-010"],
    },
    {
      id: "receptorloss",
      kind: "process",
      label: "Fewer working receptors and flattened postsynaptic folds",
      from: [{ id: "antibody", verb: "fix complement and strip", type: "causes" }],
      why: {
        beginner: "The receivers are destroyed, pulled inside the cell or blocked.",
        student: "Complement damage, accelerated internalisation and blockade reduce receptor density, so the end-plate potential is smaller.",
      },
      claims: ["PNS-MG-010"],
    },
    {
      id: "safety",
      kind: "process",
      label: "End-plate potential falls below threshold on repeated use",
      from: [{ id: "receptorloss", verb: "removes the safety margin, so", type: "causes" }],
      predict: "Transmitter release falls a little with every impulse in everyone. What happens when the receptors are already depleted?",
      why: {
        beginner: "Each repeat releases a little less messenger. With few receivers left, the signal soon becomes too weak to fire the muscle.",
        student: "Normal run-down of quantal release now takes end-plate potentials below threshold, so fibres progressively fail to fire. Rest restores release.",
      },
      claims: ["PNS-MG-010"],
    },
    {
      id: "ocular",
      kind: "symptom",
      label: "Fatigable ptosis and diplopia",
      from: [{ id: "safety", verb: "shows first in eye muscles as", type: "causes" }],
      why: {
        beginner: "Eyelid and eye muscles work all day, so they tire first: lids droop and vision doubles, worse in the evening.",
        student: "Variable, often asymmetric ptosis and complex ophthalmoplegia that fits no single nerve; pupils are normal.",
      },
      claims: ["PNS-MG-010"],
    },
    {
      id: "bulbar",
      kind: "sign",
      label: "Fatigable bulbar, facial, neck and proximal limb weakness",
      from: [{ id: "safety", verb: "when generalised causes", type: "causes" }],
      why: {
        beginner: "Chewing, swallowing, speaking and lifting the arms tire with use.",
        student: "Nasal or fading speech, dysphagia, 'snarling' smile, head drop and proximal weakness; tone, reflexes and sensation are normal.",
      },
      claims: ["PNS-MG-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "AChR antibodies and decrement on repetitive stimulation",
      from: [
        { id: "antibody", verb: "is detected as", type: "reveals" },
        { id: "safety", verb: "is recorded as", type: "reveals" },
      ],
      why: {
        beginner: "A blood test finds the antibody and a nerve test shows the muscle response shrinking with repeated signals.",
        student: "Serum AChR (then MuSK) antibodies; decrement of the compound muscle action potential on slow repetitive stimulation; increased jitter on single-fibre electromyography, the most sensitive test.",
      },
      claims: ["PNS-MG-010", "PNS-MG-020"],
    },
    {
      id: "crisis",
      kind: "complication",
      label: "Myasthenic crisis: respiratory and bulbar failure",
      from: [{ id: "bulbar", verb: "with infection, surgery or certain drugs can progress to", type: "risk" }],
      why: {
        beginner: "If the breathing and swallowing muscles tire, the person cannot breathe or protect their airway.",
        student: "Diaphragm and bulbar weakness cause hypoventilation and aspiration. FVC falls before blood gases or saturations change.",
      },
      claims: ["PNS-MG-010", "PNS-MG-020"],
    },
  ],
  mindMap: [
    { label: "Antibodies", items: ["Acetylcholine receptor", "MuSK", "LRP4", "Seronegative"] },
    { label: "Muscles affected", items: ["Eyelids and eye movements", "Bulbar", "Face", "Neck", "Proximal limbs", "Respiratory"] },
    { label: "Associations", items: ["Thymic hyperplasia", "Thymoma", "Autoimmune thyroid disease", "Other autoimmune disease"] },
    { label: "Drugs that worsen it", items: ["Aminoglycosides", "Fluoroquinolones", "Macrolides", "Magnesium", "Beta-blockers", "Neuromuscular blockers", "Penicillamine"] },
    { label: "Treatment", items: ["Pyridostigmine", "Prednisolone", "Azathioprine", "Thymectomy", "Intravenous immunoglobulin", "Plasma exchange"] },
    { label: "Look-alikes", items: ["Lambert-Eaton myasthenic syndrome", "Botulism", "Motor neurone disease", "Thyroid eye disease", "Myopathy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Drooping eyelids, worse later in the day", node: "ocular", presents: ["ptosis"] },
      { text: "Double vision that varies", node: "ocular", presents: ["diplopia"] },
      { text: "Difficulty chewing and swallowing, nasal regurgitation", node: "bulbar", presents: ["swallowing-problems"] },
      { text: "Voice that fades or becomes nasal with talking", node: "bulbar", presents: ["speech-and-language-problems"] },
      { text: "Weak arms and legs that tire with use", node: "bulbar", presents: ["neuromuscular-weakness", "limb-weakness", "fatigue"] },
      { text: "Breathlessness, worse lying flat", node: "crisis", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "Ptosis that worsens on sustained upgaze; pupils normal", node: "ocular" },
      { text: "Arm abduction strength falls after repeated movements", node: "safety" },
      { text: "Normal tone, reflexes and sensation; no wasting early", node: "safety" },
      { text: "Weak neck flexion, poor cough, short counting on one breath", node: "crisis" },
    ],
    labs: [
      { text: "Acetylcholine receptor antibodies positive in most generalised disease", node: "tests", claims: ["PNS-MG-010"] },
      { text: "Decrement on repetitive nerve stimulation", node: "tests" },
      { text: "Thyroid function (associated autoimmune disease)", node: "thymus" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bedside fatigability tests and FVC",
        shows: {
          beginner: "Sustained upward gaze or repeated arm lifts bring out the weakness. A breathing test shows whether the chest muscles are coping.",
          student: "Demonstrates fatigability. FVC (not peak flow) is the bedside measure of respiratory muscle strength and should be repeated in anyone with bulbar or respiratory symptoms.",
        },
        node: "crisis",
        claims: ["PNS-MG-020"],
      },
      { test: "Serum acetylcholine receptor antibodies", shows: "Highly specific; if negative, test MuSK antibodies.", node: "tests", claims: ["PNS-MG-020"] },
    ],
    confirmatory: [
      { test: "Repetitive nerve stimulation and single-fibre electromyography", shows: "Decrement and increased jitter confirm a junction transmission defect, especially in seronegative patients.", node: "tests", claims: ["PNS-MG-020"] },
      { test: "Thyroid function tests", shows: "Autoimmune thyroid disease coexists and worsens weakness.", node: "thymus", claims: ["PNS-MG-010"] },
    ],
    definitive: [
      { test: "CT or MRI of the thorax", shows: "Looks for thymoma or thymic hyperplasia in every newly diagnosed patient.", node: "thymus", claims: ["PNS-MG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected crisis: admit, serial FVC, nil by mouth if swallow unsafe, early critical care and anaesthetic review; treat the trigger and stop provoking drugs", claims: ["PNS-MG-001", "PNS-MG-020"] },
      { action: "Intravenous immunoglobulin or plasma exchange for crisis or severe worsening", claims: ["PNS-MG-020"] },
    ],
    firstLine: [
      { action: "Pyridostigmine (an acetylcholinesterase inhibitor) for symptom relief; antimuscarinic side effects such as cramps and diarrhoea are common", claims: ["PNS-MG-020"] },
      { action: "Refer to neurology; review all medicines for those that worsen MG", claims: ["PNS-MG-001", "PNS-MG-020"] },
    ],
    definitive: [
      { action: "Prednisolone, introduced cautiously because weakness can transiently worsen, with bone protection; add a steroid-sparing agent such as azathioprine", claims: ["PNS-MG-020"] },
      { action: "Thymectomy for thymoma, and considered in selected younger patients with AChR-antibody-positive generalised disease", claims: ["PNS-MG-020"] },
    ],
    escalation: [
      { action: "Refractory disease: specialist options such as rituximab or other biological therapies", claims: ["PNS-MG-020"] },
      { action: "Falling FVC or failing airway protection: intubation and ventilation in intensive care", claims: ["PNS-MG-020"] },
    ],
  },
  reasoning: [
    { answer: "Acetylcholine released from the nerve terminal binds postsynaptic receptors with a large safety margin, so every impulse fires the muscle." },
    { answer: "Autoantibodies reduce the number of working acetylcholine receptors." },
    { answer: "The safety margin is lost, so transmission fails with repeated use: fatigable weakness without sensory or reflex change." },
    { answer: "Variable ptosis and diplopia, then bulbar, facial, neck and proximal limb weakness that is worse at the end of the day." },
    { answer: "Lambert-Eaton syndrome (improves briefly with effort, reduced reflexes, autonomic features), botulism, motor neurone disease, thyroid eye disease, myopathy, third nerve palsy, brainstem disease." },
    { answer: "Dysphagia, weak cough, breathlessness, head drop or a falling FVC signal impending crisis." },
    { answer: "Improve transmission with pyridostigmine, suppress the autoimmune response with steroids and steroid-sparing drugs, remove a thymoma, and use immunoglobulin or plasma exchange for rapid rescue." },
    { answer: "Thymoma on imaging, MuSK antibodies (poor pyridostigmine response), pregnancy, intercurrent infection and new medicines all change the plan." },
  ],
  twist: {
    change: "The same woman is given gentamicin for a urinary infection and two days later cannot finish a sentence in one breath.",
    consequence: "Aminoglycosides impair neuromuscular transmission and, with infection, can precipitate crisis. Stop the drug, measure FVC serially, involve critical care and give intravenous immunoglobulin or plasma exchange. Normal oxygen saturation is not reassuring.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why weakness in myasthenia gravis is fatigable.",
      prompt: "Link receptor number, transmitter run-down and the safety margin.",
      keyPoints: ["Antibodies reduce working postsynaptic acetylcholine receptors", "End-plate potential is smaller", "Acetylcholine release normally falls with repeated firing", "Potentials fall below threshold, fibres drop out; rest restores release"],
      model: "Antibodies reduce the number of working acetylcholine receptors, so each end-plate potential is only just above threshold. With repeated firing the amount of transmitter released per impulse normally declines; in myasthenia this takes the end-plate potential below threshold in more and more fibres, so force fades. Rest lets release recover.",
      rule: "No safety margin: weakness grows with use.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old man has three months of variable double vision and ptosis, worse in the evening, with normal pupils, reflexes and sensation.",
      prompt: "What is the likely diagnosis and the first blood test?",
      keyPoints: ["Fatigable ocular weakness", "Pupils spared", "No sensory or reflex change", "Acetylcholine receptor antibodies"],
      model: "Myasthenia gravis, here ocular at onset. Test serum acetylcholine receptor antibodies, and image the thymus once diagnosed.",
      answerLabel: "Myasthenia gravis",
      rule: "Variable ptosis and diplopia with normal pupils: the junction.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman with known myasthenia gravis has a chest infection and now has a weak voice and difficulty swallowing saliva. Oxygen saturation is 97% on air.",
      lead: "Which bedside measurement best tracks her risk of respiratory failure?",
      options: [
        { text: "Forced vital capacity", why: "Correct. It measures respiratory muscle strength and falls before gases or saturations change." },
        { text: "Peak expiratory flow rate", why: "Reflects airway calibre, and poor lip seal makes it unreliable.", errorType: "discrimination" },
        { text: "Oxygen saturation", why: "Stays normal until late in neuromuscular respiratory failure.", errorType: "mechanism" },
        { text: "Respiratory rate alone", why: "Useful but insensitive; the patient may be too weak to become tachypnoeic.", errorType: "application" },
        { text: "Acetylcholine receptor antibody titre", why: "Does not track short-term severity.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Serial FVC guides escalation to critical care in neuromuscular weakness.",
      rule: "Weak breathing muscles: measure FVC.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old woman has newly confirmed generalised myasthenia gravis with positive acetylcholine receptor antibodies. She has mild ptosis and proximal weakness and a normal FVC.",
      lead: "Which medicine is started first for symptom control?",
      options: [
        { text: "Pyridostigmine", why: "Correct. An acetylcholinesterase inhibitor prolongs the action of acetylcholine at the junction." },
        { text: "Atropine", why: "An antimuscarinic; it does not act at nicotinic receptors and does not improve strength.", errorType: "mechanism" },
        { text: "Intravenous immunoglobulin", why: "Reserved for crisis or severe worsening.", errorType: "sequencing" },
        { text: "Rituximab", why: "A specialist option for refractory disease.", errorType: "sequencing" },
        { text: "Propranolol", why: "Beta-blockers can worsen myasthenia.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Symptomatic treatment first, then immunosuppression if symptoms are not controlled.",
      rule: "Pyridostigmine first; immunosuppress if not enough.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 62-year-old smoker has proximal leg weakness, a dry mouth and absent knee reflexes that return after 10 seconds of maximal contraction.",
      lead: "Which diagnosis fits best?",
      options: [
        { text: "Lambert-Eaton myasthenic syndrome", why: "Correct. Presynaptic calcium channel antibodies: weakness and reflexes improve briefly after effort, with autonomic features; often paraneoplastic." },
        { text: "Myasthenia gravis", why: "Reflexes are normal, there are no autonomic features and weakness worsens with effort.", errorType: "discrimination" },
        { text: "Guillain-Barre syndrome", why: "Areflexia does not recover after exercise and the course is acute and ascending.", errorType: "discrimination" },
        { text: "Polymyositis", why: "Reflexes are preserved and creatine kinase is raised; no autonomic features.", errorType: "discrimination" },
        { text: "Motor neurone disease", why: "Gives wasting, fasciculation and mixed upper and lower motor neurone signs.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Post-exercise facilitation and autonomic symptoms mark a presynaptic disorder; look for small cell lung cancer.",
      rule: "Better with effort plus dry mouth: presynaptic.",
    },
  },
  levels: {
    "Loss of immune tolerance, often with thymic hyperplasia or thymoma": { beginner: "The immune system starts attacking its own muscle receivers" },
    "Antibodies bind postsynaptic acetylcholine receptors": { beginner: "Antibodies stick to the muscle's receivers" },
    "Fewer working receptors and flattened postsynaptic folds": { beginner: "Fewer receivers are left working" },
    "End-plate potential falls below threshold on repeated use": { beginner: "The signal fades when the muscle is used again and again" },
    "Fatigable ptosis and diplopia": { beginner: "Drooping lids and double vision that worsen through the day" },
    "Fatigable bulbar, facial, neck and proximal limb weakness": { beginner: "Chewing, swallowing, speech and limbs tire" },
    "AChR antibodies and decrement on repetitive stimulation": { beginner: "Blood and nerve tests show the fault" },
    "Myasthenic crisis: respiratory and bulbar failure": { beginner: "Breathing and swallowing muscles can fail" },
  },
  enquiry: {
    opening: "The antibody is in the blood and reaches every muscle, yet the eyes are nearly always affected first and sometimes alone.",
    questions: [
      {
        question: "Why are the eye muscles so often the first, and sometimes the only, muscles affected?",
        status: "debated",
        answer: {
          beginner: "Eye muscles fire very fast all day and seem to have less spare capacity at their junctions, and even a tiny weakness shows up as double vision. Nobody is certain this is the whole answer.",
          student: "Proposed reasons: extraocular muscles fire at high frequency, have less prominent postsynaptic folding and a lower safety factor, differ in receptor subunit expression and complement regulators, and a small misalignment is immediately symptomatic. None alone is proven.",
          advanced: "Extraocular fibres include tonic multiply-innervated fibres and express distinct gene programmes, including lower levels of complement regulatory proteins in experimental work. These explain susceptibility but not why some patients remain purely ocular for life while others generalise.",
        },
        discriminate: "If detection threshold alone explained it, subclinical electrophysiological abnormalities in limb muscles should be universal in ocular disease; they are found in some but not all.",
        limits: "Most evidence comes from animal models and small human tissue studies.",
        claims: ["PNS-MG-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNS-MG-010", text: "Neuromuscular junction physiology and the safety factor; AChR and MuSK antibody mechanisms; thymic associations; fatigable ocular, bulbar and proximal weakness with normal reflexes and sensation; neurophysiology findings; myasthenic crisis and its triggers; drugs that worsen myasthenia; features of Lambert-Eaton syndrome; hypotheses for ocular muscle susceptibility. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNS-MG-001", text: "NICE NG127: for adults with slowly progressive limb or neck weakness, or progressive slurred speech, refer for neuromuscular assessment; refer urgently if there is any swallowing impairment and immediately if there is breathlessness at rest or when lying flat.", source: "nice-ng127", locator: "Recommendations 1.7.5, 1.13.2", review: "unreviewed" },
    { id: "PNS-MG-020", text: "Investigation with AChR then MuSK antibodies, neurophysiology and thymic imaging; FVC monitoring in bulbar or respiratory weakness; pyridostigmine first, then prednisolone with a steroid-sparing agent; thymectomy for thymoma and selected generalised disease; intravenous immunoglobulin or plasma exchange and critical care for crisis; specialist biological therapy for refractory disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
