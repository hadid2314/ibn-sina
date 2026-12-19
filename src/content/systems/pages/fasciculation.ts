import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Fasciculation as a presentation: visible twitching of muscle from spontaneous firing of motor units. Separates the
 * common benign kind from fasciculation with weakness and wasting, which points to lower motor neurone disease, above
 * all motor neurone disease. Teaching draft, not clinically reviewed. Investigation and management points come from
 * general UK teaching and have not yet been checked against UK guidance.
 */
export const fasciculation: TopicPage = {
  slug: "fasciculation",
  vignette: {
    text:
      "A 63-year-old man has noticed twitching in his upper arms and thighs for 4 months. Over the same time he has dropped things with his right hand and has trouble turning keys. Examination shows wasting of the small muscles of the right hand, visible fasciculation in both upper arms, weakness of right finger abduction, brisk reflexes in all limbs and upgoing plantars. Sensation is normal. He has no neck pain.",
    question: "What is the most likely cause, and what is the next step?",
    reveal:
      "Motor neurone disease (MND): degeneration of both lower motor neurones (wasting, weakness, fasciculation) and upper motor neurones (brisk reflexes, upgoing plantars) with normal sensation. Fasciculation alone is usually benign; the warning is fasciculation together with weakness and wasting. Refer urgently to neurology for electromyography (EMG) and nerve conduction studies, exclude mimics such as cervical myeloradiculopathy with MRI, and check bulbar and respiratory function. Diagnosis is clinical with EMG support, and care is through a specialist multidisciplinary team.",
  },
  summary: {
    beginner:
      "Fasciculation is a small flicker or twitch under the skin, caused by a group of muscle fibres firing on its own. Most people have them sometimes, especially after exercise, caffeine, stress or tiredness, and these are harmless. Twitching that comes with weakness, muscle wasting or trouble speaking or swallowing can be a sign of nerve disease and needs a specialist.",
    student:
      "A fasciculation is the spontaneous discharge of a single motor unit, seen as a brief irregular twitch. Benign fasciculation is common, without weakness, wasting or reflex change, often in the calves and eyelids, and worse with caffeine, exercise, stress and sleep loss. Pathological fasciculation reflects lower motor neurone (LMN) disease: MND (mixed upper and lower motor neurone signs, no sensory loss), radiculopathy or myeloradiculopathy (with pain and sensory change), and less often other neuropathies. Metabolic and drug causes include thyrotoxicosis, hypocalcaemia, hypomagnesaemia, salbutamol and cholinesterase inhibitors or organophosphates. Key tests: electrolytes including calcium and magnesium, thyroid function, creatine kinase, EMG, and MRI of the cervical spine where indicated.",
    advanced:
      "Fasciculation in MND arises mainly from the distal axon of a sick motor neurone and from denervation and reinnervation, which enlarges motor units. EMG looks for fasciculation together with active denervation and chronic reinnervation in several regions. Tongue fasciculation is particularly significant because a structural lesion rarely affects bulbar and limb regions together, but the tongue is hard to assess at rest.",
  },
  normal: {
    beginner: "Each nerve cell in the spinal cord controls a group of muscle fibres. Normally they only fire when the brain asks.",
    student:
      "A motor unit is one lower motor neurone (anterior horn cell or brainstem motor nucleus) and all the muscle fibres it innervates. Voluntary contraction recruits units in an orderly way. A single unit firing spontaneously produces a visible flicker but no movement of a joint.",
    advanced: "When motor neurones die, surviving neurones sprout to reinnervate orphaned fibres, creating larger units whose spontaneous discharges are more visible and whose EMG potentials are larger and longer.",
  },
  keyPoints: [
    "Fasciculation without weakness, wasting or reflex change is usually benign.",
    "Fasciculation with weakness and wasting suggests lower motor neurone disease.",
    "Mixed upper and lower motor neurone signs with normal sensation: think motor neurone disease.",
    "Check calcium, magnesium, thyroid function and creatine kinase; review drugs and caffeine.",
    "Bulbar symptoms or breathlessness lying flat: assess swallowing and respiratory function urgently.",
  ],
  mechanism: [
    {
      id: "unit",
      kind: "trigger",
      label: "A motor unit fires spontaneously and twitches its muscle fibres",
      why: {
        beginner: "One small group of muscle fibres twitches by itself.",
        student: "Spontaneous discharge of a single motor unit, arising from the axon or its terminal, produces a brief, irregular, visible flicker without joint movement.",
      },
      claims: ["PNP-FAS-010"],
    },
    {
      id: "benign",
      kind: "process",
      label: "Healthy nerves are made more excitable (benign fasciculation)",
      from: [{ id: "unit", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "Caffeine, exercise, stress and tiredness make healthy nerves jumpier.",
        student: "Increased axonal excitability without nerve loss; very common, especially in calves, eyelids and hands. Strength, bulk and reflexes are normal. Health anxiety often amplifies attention to it.",
      },
      claims: ["PNP-FAS-010"],
    },
    {
      id: "mnd",
      kind: "process",
      label: "Upper and lower motor neurones degenerate (motor neurone disease)",
      from: [{ id: "unit", verb: "is triggered when", type: "causes" }],
      predict: "Why does motor neurone disease spare sensation, eye movements and the bladder in most patients?",
      why: {
        beginner: "The nerve cells that control muscles slowly die.",
        student: "Progressive loss of anterior horn cells, brainstem motor nuclei and corticospinal neurones. Fasciculation reflects sick neurones and reinnervated units; sensory, oculomotor and sphincter neurones are largely spared. Some patients have frontotemporal cognitive change.",
      },
      claims: ["PNP-FAS-010"],
    },
    {
      id: "root",
      kind: "process",
      label: "Nerve roots or peripheral nerves are compressed or damaged",
      from: [{ id: "unit", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "A pinched nerve or nerve damage can cause twitching in the muscles that nerve supplies.",
        student: "Cervical spondylotic myeloradiculopathy (LMN signs at the level, upper motor neurone signs below, usually with pain or sensory change) is the main mimic of MND. Radiculopathy and some neuropathies cause fasciculation in a root or nerve territory.",
      },
      claims: ["PNP-FAS-010"],
    },
    {
      id: "metab",
      kind: "process",
      label: "Metabolic disturbance or drugs raise motor nerve excitability",
      from: [{ id: "unit", verb: "is triggered when", type: "causes" }],
      why: {
        beginner: "Low calcium or magnesium, an overactive thyroid, or some medicines make nerves fire more easily.",
        student: "Hypocalcaemia and hypomagnesaemia lower the firing threshold; thyrotoxicosis, salbutamol and other stimulants increase excitability; cholinesterase inhibitors and organophosphates prolong acetylcholine action at the neuromuscular junction.",
      },
      claims: ["PNP-FAS-010"],
    },
    {
      id: "twitch",
      kind: "symptom",
      label: "Isolated twitching with normal strength, bulk and reflexes",
      from: [{ id: "benign", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Twitches come and go but the muscles work normally.",
        student: "Fluctuating, often worse at rest and after exercise, with normal examination. Reassurance and reduction of triggers are the mainstay.",
      },
      claims: ["PNP-FAS-010"],
    },
    {
      id: "mixed",
      kind: "sign",
      label: "Fasciculation with wasting, weakness and brisk reflexes, sensation normal",
      from: [{ id: "mnd", verb: "shows as", type: "reveals" }],
      why: "LMN signs (wasting, weakness, fasciculation) coexisting with upper motor neurone signs (brisk reflexes, spasticity, upgoing plantars) in the same or different regions, often asymmetric, with normal sensation. Bulbar onset gives slurred speech, choking and tongue wasting.",
      claims: ["PNP-FAS-010"],
    },
    {
      id: "emg",
      kind: "lab",
      label: "EMG shows denervation and reinnervation in several regions",
      from: [{ id: "mnd", verb: "is supported by", type: "reveals" }],
      why: {
        beginner: "A needle test of the muscles shows signs that nerves supplying them are being lost.",
        student: "Fibrillation potentials, positive sharp waves and fasciculation potentials with large, long-duration motor unit potentials in multiple regions; sensory nerve conduction is normal. Creatine kinase may be mildly raised.",
      },
      claims: ["PNP-FAS-020"],
    },
    {
      id: "resp",
      kind: "complication",
      label: "Bulbar and respiratory muscle failure with aspiration",
      from: [{ id: "mnd", verb: "progresses to", type: "risk" }],
      why: "Weak bulbar muscles cause dysphagia, aspiration and weight loss; weak diaphragm and intercostals cause orthopnoea, morning headache and hypercapnic respiratory failure, the usual cause of death in MND.",
      claims: ["PNP-FAS-010"],
    },
  ],
  mindMap: [
    { label: "Benign", items: ["Benign fasciculation syndrome", "Caffeine and stimulants", "Exercise", "Stress, anxiety and sleep loss"] },
    { label: "Motor neurone", items: ["Motor neurone disease", "Spinal muscular atrophy", "Previous poliomyelitis", "Kennedy disease"] },
    { label: "Root and nerve", items: ["Cervical myeloradiculopathy", "Lumbar radiculopathy", "Multifocal motor neuropathy", "Peripheral neuropathy"] },
    { label: "Metabolic and drugs", items: ["Thyrotoxicosis", "Hypocalcaemia", "Hypomagnesaemia", "Salbutamol", "Cholinesterase inhibitors", "Organophosphate poisoning"] },
    { label: "Red flags", items: ["Weakness or wasting", "Mixed upper and lower motor neurone signs", "Slurred speech or choking", "Weight loss", "Orthopnoea or morning headache"] },
    { label: "Key tests", items: ["Electrolytes with calcium and magnesium", "Thyroid function", "Creatine kinase", "EMG and nerve conduction studies", "MRI cervical spine", "Forced vital capacity"] },
  ],
  presentation: {
    symptoms: [
      { text: "Twitching in the calves or eyelids after exercise, caffeine or poor sleep, no weakness", node: "twitch", presents: ["feeling-anxious"] },
      { text: "Twitching with progressive weakness, dropping things or tripping", node: "mixed", presents: ["neuromuscular-weakness", "falls"] },
      { text: "Slurred speech, choking on liquids, weight loss", node: "resp", presents: ["speech-and-language-problems", "swallowing-problems", "weight-loss"] },
      { text: "Breathlessness lying flat, morning headaches, daytime sleepiness", node: "resp", presents: ["breathlessness"] },
      { text: "Neck pain with arm twitching, tingling and leg stiffness", node: "root", presents: ["neck-pain-stiffness"] },
      { text: "Palpitations, tremor and heat intolerance; or tingling around the mouth", node: "metab", presents: ["palpitations", "tremor"] },
    ],
    signs: [
      { text: "Normal power, bulk, tone and reflexes", node: "twitch" },
      { text: "Wasting and fasciculation with brisk reflexes and upgoing plantars; normal sensation", node: "mixed" },
      { text: "Wasted, fasciculating tongue; brisk jaw jerk", node: "mixed" },
      { text: "Dermatomal sensory loss and reduced reflex at the level of a root", node: "root", presents: ["altered-sensation-numbness-and-tingling"] },
    ],
    labs: [
      { text: "Low calcium or magnesium; suppressed TSH", node: "metab", claims: ["PNP-FAS-020"] },
      { text: "Denervation on EMG in several regions; normal sensory conduction", node: "emg", claims: ["PNP-FAS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full neurological examination including tongue, jaw jerk, power, bulk, reflexes and sensation, and observation for fasciculation",
        shows: {
          beginner: "Checking strength, muscle size and reflexes shows whether the twitching is harmless.",
          student: "Normal examination supports benign fasciculation; wasting, weakness and mixed upper and lower motor neurone signs point to MND; sensory signs suggest a root or nerve cause.",
        },
        node: "mixed",
        claims: ["PNP-FAS-020"],
      },
      { test: "Urea and electrolytes, calcium, magnesium, thyroid function, creatine kinase, HbA1c, B12", shows: "Metabolic and endocrine causes; mildly raised creatine kinase is common in denervation.", node: "metab", claims: ["PNP-FAS-020"] },
    ],
    confirmatory: [
      { test: "EMG and nerve conduction studies (specialist)", shows: "Denervation and reinnervation across regions in MND; conduction block in multifocal motor neuropathy; normal in benign fasciculation apart from fasciculation potentials.", node: "emg", claims: ["PNP-FAS-020"] },
      { test: "MRI of the cervical spine (and brain if indicated)", shows: "Excludes cervical myeloradiculopathy and other structural mimics.", node: "root", claims: ["PNP-FAS-020"] },
    ],
    definitive: [
      { test: "Respiratory function (forced vital capacity, sitting and lying) and swallowing assessment in suspected MND", shows: "Diaphragm weakness and aspiration risk, guiding ventilation and feeding decisions.", node: "resp", claims: ["PNP-FAS-001", "PNP-FAS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Breathlessness, orthopnoea, poor cough or choking: urgent assessment of respiratory and bulbar function; organophosphate exposure: treat as poisoning", claims: ["PNP-FAS-001", "PNP-FAS-020"] },
    ],
    firstLine: [
      { action: "Benign fasciculation: explain the normal examination, reassure, reduce caffeine and stimulants, address sleep and anxiety; safety-net for weakness, wasting, speech or swallowing change", claims: ["PNP-FAS-020"] },
      { action: "Correct electrolytes, treat thyroid disease and review drugs", claims: ["PNP-FAS-020"] },
    ],
    definitive: [
      { action: "Suspected MND: urgent neurology referral; specialist multidisciplinary care including riluzole (specialist initiation), nutrition and gastrostomy, speech and communication aids, non-invasive ventilation, and early advance care planning", claims: ["PNP-FAS-001", "PNP-FAS-020"] },
      { action: "Cervical myeloradiculopathy: spinal surgical opinion", claims: ["PNP-FAS-020"] },
    ],
    escalation: [
      { action: "Respiratory failure or aspiration in neuromuscular disease: senior and respiratory or critical care review, with decisions guided by the patient's advance care plan", claims: ["PNP-FAS-020"] },
    ],
  },
  reasoning: [
    { answer: "Lower motor neurones fire their motor units only when recruited; a single spontaneous discharge is a fasciculation." },
    { answer: "Healthy nerves become excitable, motor neurones degenerate, roots or nerves are compressed, or metabolic and drug effects raise excitability." },
    { answer: "Benign twitching causes anxiety only; disease of motor neurones causes weakness, wasting, dysphagia and respiratory failure." },
    { answer: "Duration, distribution, triggers, weakness, wasting, speech, swallowing, breathing, pain, sensory change, drugs and family history." },
    { answer: "Most likely: benign fasciculation. Then radiculopathy and metabolic or drug causes. Most dangerous: motor neurone disease, and organophosphate poisoning acutely." },
    { answer: "Weakness, wasting, mixed upper and lower motor neurone signs, bulbar symptoms, orthopnoea and weight loss." },
    { answer: "Examine carefully; reassure if normal; correct metabolic causes; refer urgently if weakness or wasting; plan MND care early." },
    { answer: "Abnormal examination, EMG findings, imaging of a compressive lesion, and respiratory or bulbar decline change the plan." },
  ],
  twist: {
    change: "Instead, a 27-year-old runner has 3 months of calf and eyelid twitching. He drinks several energy drinks a day and is worried after reading online. Strength, muscle bulk, reflexes and sensation are all normal.",
    consequence: "This is benign fasciculation. Explain that normal strength and reflexes make serious disease very unlikely, check electrolytes and thyroid function if needed, advise reducing stimulants, and safety-net for weakness, wasting or swallowing change.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why fasciculation in motor neurone disease is accompanied by wasting, while benign fasciculation is not.",
      prompt: "What happens to the motor unit when its neurone dies?",
      keyPoints: ["Fasciculation is spontaneous motor unit firing", "In MND motor neurones die", "Muscle fibres lose innervation and atrophy", "Surviving neurones reinnervate, enlarging units", "In benign fasciculation the units are intact"],
      model: "In both, single motor units fire spontaneously. In MND the motor neurones are dying, so their muscle fibres are denervated and atrophy, and surviving neurones sprout to adopt them, creating large units that fasciculate visibly. In benign fasciculation the neurones are healthy and simply excitable, so bulk and strength are preserved.",
      rule: "Twitch plus wasting means neurone loss.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman has 6 months of slurred speech and choking on drinks. Her tongue is wasted and fasciculating, her jaw jerk is brisk and she has fasciculation in both shoulders. Sensation is normal.",
      prompt: "What is the most likely diagnosis?",
      keyPoints: ["Bulbar symptoms", "Tongue wasting and fasciculation", "Brisk jaw jerk (upper motor neurone)", "Limb fasciculation", "Normal sensation: motor neurone disease"],
      model: "Motor neurone disease with bulbar onset: mixed upper and lower motor neurone signs in bulbar and limb regions with normal sensation. Refer urgently to neurology and assess swallowing and respiratory function.",
      answerLabel: "Motor neurone disease",
      rule: "Mixed UMN and LMN, sensation spared: MND.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 58-year-old man has neck pain, wasting and fasciculation of the hand muscles, tingling in the fingers, and brisk reflexes in the legs.",
      lead: "Which diagnosis must be excluded before motor neurone disease is considered?",
      options: [
        { text: "Cervical spondylotic myeloradiculopathy", why: "Correct. LMN signs at the level, UMN signs below, with pain and sensory change." },
        { text: "Benign fasciculation syndrome", why: "Benign fasciculation has no wasting or reflex change.", errorType: "discrimination" },
        { text: "Myasthenia gravis", why: "Causes fatigable weakness without wasting or fasciculation.", errorType: "knowledge" },
        { text: "Polymyositis", why: "Proximal weakness with high creatine kinase, without fasciculation or UMN signs.", errorType: "discrimination" },
        { text: "Carpal tunnel syndrome", why: "Cannot explain brisk leg reflexes.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Sensory symptoms and neck pain argue against MND and towards a compressive cervical lesion; MRI of the cervical spine is needed.",
      rule: "Pain or numbness with fasciculation: image the neck.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old woman has generalised fasciculation, tingling around her mouth and carpopedal spasm. She had a thyroidectomy 2 weeks ago.",
      lead: "Which test is most useful first?",
      options: [
        { text: "Serum calcium", why: "Correct. Post-thyroidectomy hypoparathyroidism causes hypocalcaemia and nerve hyperexcitability." },
        { text: "Electromyography", why: "Not needed before a simple metabolic test.", errorType: "sequencing" },
        { text: "MRI brain", why: "No structural cause is suggested.", errorType: "application" },
        { text: "Acetylcholine receptor antibodies", why: "For myasthenia, which does not cause fasciculation or tetany.", errorType: "knowledge" },
        { text: "Creatine kinase", why: "Does not explain tetany.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Hypocalcaemia lowers the threshold for nerve firing, causing perioral tingling, fasciculation and tetany.",
      rule: "Tingling lips after neck surgery: check calcium.",
    },
    q5: {
      kind: "management",
      stem: "A 35-year-old man has calf twitching for 2 months. He drinks a lot of coffee and sleeps poorly. Neurological examination, including strength, muscle bulk and reflexes, is normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Reassure, reduce caffeine and address sleep, with safety-netting advice", why: "Correct. Normal examination and clear triggers point to benign fasciculation." },
        { text: "Urgent referral for suspected motor neurone disease", why: "No weakness, wasting or upper motor neurone signs.", errorType: "threshold" },
        { text: "Start riluzole", why: "Only for confirmed MND under specialist care.", errorType: "knowledge" },
        { text: "MRI of the whole spine", why: "No neurological signs to justify imaging.", errorType: "application" },
        { text: "Muscle biopsy", why: "Invasive and not indicated.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Benign fasciculation is common; a normal examination is the key reassurance, with advice to return if weakness or wasting develops.",
      rule: "Normal examination, clear trigger: reassure and safety-net.",
    },
  },
  levels: {
    "A motor unit fires spontaneously and twitches its muscle fibres": { beginner: "A small group of muscle fibres twitches" },
    "Healthy nerves are made more excitable (benign fasciculation)": { beginner: "Healthy but jumpy nerves" },
    "Upper and lower motor neurones degenerate (motor neurone disease)": { beginner: "Muscle-controlling nerves die" },
    "Nerve roots or peripheral nerves are compressed or damaged": { beginner: "A pinched or damaged nerve" },
    "Metabolic disturbance or drugs raise motor nerve excitability": { beginner: "Blood salts or medicines" },
    "Isolated twitching with normal strength, bulk and reflexes": { beginner: "Twitching but normal muscles" },
    "Fasciculation with wasting, weakness and brisk reflexes, sensation normal": { beginner: "Twitching with weak, thin muscles" },
    "EMG shows denervation and reinnervation in several regions": { beginner: "Needle test shows nerve loss" },
    "Bulbar and respiratory muscle failure with aspiration": { beginner: "Swallowing and breathing get weak" },
  },
  enquiry: {
    opening: "Fasciculation is one of the earliest signs of motor neurone disease, yet most people who notice twitching never develop it.",
    questions: [
      {
        question: "Where does fasciculation in motor neurone disease start: the cell body in the spinal cord or the far end of the axon?",
        status: "debated",
        answer: {
          beginner: "Scientists are still working out whether the twitch starts in the nerve cell in the spinal cord or out at the end of the nerve near the muscle.",
          student: "Studies of fasciculation potentials suggest many arise in the distal axon, but some appear to arise proximally, and the balance may change as the disease progresses.",
          advanced: "Axonal hyperexcitability from altered sodium and potassium channel function and cortical hyperexcitability have both been described in MND, and whether fasciculation is driven from above or arises peripherally is not settled.",
        },
        discriminate: "Do fasciculation potential sites recorded with high-density surface EMG shift from distal to proximal as disease advances?",
        limits: "Technically demanding methods, small cohorts and heterogeneous disease.",
        claims: ["PNP-FAS-010"],
      },
    ],
  },
  sources: [S.ng42, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNP-FAS-010", text: "Motor unit physiology and the origin of fasciculation; benign fasciculation and its triggers; motor neurone disease with mixed upper and lower motor neurone signs and sparing of sensation; cervical myeloradiculopathy and radiculopathy as mimics; metabolic and drug causes including hypocalcaemia, hypomagnesaemia, thyrotoxicosis, salbutamol, cholinesterase inhibitors and organophosphates; denervation and reinnervation; bulbar and respiratory failure; uncertainty about where fasciculations arise. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNP-FAS-001", text: "NICE NG42: refer without delay when MND is suspected, naming the possible diagnosis; the diagnosis is given by a consultant neurologist; follow-up with the MDT within 4 weeks; coordinated care from a specialist MND multidisciplinary team (neurologist, specialist nurse, dietitian, physiotherapist, occupational therapist and others); consider quinine first line for cramps, then baclofen; consider an antimuscarinic or glycopyrronium for drooling; discuss gastrostomy early and regularly, explaining the risks of late placement; assess and monitor respiratory function, treat reversible causes, offer non-invasive ventilation for respiratory impairment and consider urgent NIV if it worsens; opioids and benzodiazepines for breathlessness; cough augmentation; discuss end of life wishes, ADRT and DNACPR at trigger points, with anticipatory medicines at home. Riluzole is recommended for the ALS form by NICE TA20.", source: "nice-ng42", locator: "Recommendations 1.1.1-1.1.4, 1.2.1-1.2.8, 1.5.1-1.5.11, 1.7.1-1.7.7, 1.8.2, 1.8.12-1.8.13, 1.11.6-1.11.7, 1.13.1-1.13.5, 1.14.1-1.14.4, 1.15.1", review: "unreviewed" },
    { id: "PNP-FAS-020", text: "Neurological examination; urea and electrolytes, calcium, magnesium, thyroid function, creatine kinase, HbA1c and B12; EMG and nerve conduction studies; MRI cervical spine; forced vital capacity sitting and lying and swallowing assessment; reassurance and trigger reduction for benign fasciculation; correction of metabolic causes; urgent neurology referral and multidisciplinary MND care including riluzole, gastrostomy, communication aids, non-invasive ventilation and advance care planning; spinal surgical opinion for myeloradiculopathy; escalation for respiratory failure. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
