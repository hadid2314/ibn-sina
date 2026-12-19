import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Altered sensation, numbness and tingling: localising the lesion along the sensory pathway (peripheral nerves,
 * nerve roots, spinal cord, brain) and recognising the emergencies (cord compression, cauda equina, Guillain-Barré
 * syndrome, stroke). Teaching draft, not clinically reviewed. Investigation and management points come from general
 * UK teaching and have not yet been checked against UK guidance.
 */
export const alteredSensationNumbnessAndTingling: TopicPage = {
  slug: "altered-sensation-numbness-and-tingling",
  vignette: {
    text:
      "A 64-year-old woman has had 6 months of tingling and numbness in both feet, now spreading to the ankles, with burning pain at night. She has type 2 diabetes and drinks little alcohol. Examination shows reduced sensation to pinprick and vibration in both feet in a stocking distribution and absent ankle reflexes. Power is normal. She has no back pain and no bladder or bowel symptoms.",
    question: "Where is the lesion, what is the likely cause, and what should be checked?",
    reveal:
      "A length-dependent peripheral sensory polyneuropathy: symmetrical, starting in the longest nerves (feet first), with reduced reflexes. Diabetes is the commonest cause in the UK, but check the other treatable causes: vitamin B12 deficiency, alcohol, hypothyroidism, renal and liver disease, and paraproteinaemia. Check HbA1c, B12 and folate, thyroid function, renal and liver function, full blood count and serum protein electrophoresis. Examine her feet for ulcers and arrange foot protection, and treat neuropathic pain. A sensory level, saddle numbness or bladder change would instead point to the spinal cord or cauda equina.",
  },
  summary: {
    beginner:
      "Numbness and pins and needles happen when the nerves that carry feeling are damaged or squeezed anywhere from the skin to the brain. Where the numbness is (both feet, one hand, one side of the body, or below a line on the body) tells you where the problem is. Some causes, like a squeezed spinal cord or a stroke, are emergencies.",
    student:
      "Localise by pattern. Glove-and-stocking, symmetrical, distal: length-dependent polyneuropathy (diabetes, B12 deficiency, alcohol, hypothyroidism, uraemia, drugs such as chemotherapy). A single nerve territory: mononeuropathy, often entrapment (median at the carpal tunnel, ulnar at the elbow, common peroneal at the fibular head). A dermatome with neck or back pain: radiculopathy. A sensory level, bilateral signs and sphincter change: spinal cord; saddle anaesthesia: cauda equina. One side of the face and body: brain (stroke, multiple sclerosis). Perioral and fingertip tingling: hyperventilation or hypocalcaemia. Emergencies: cord compression, cauda equina syndrome, Guillain-Barré syndrome and stroke.",
    advanced:
      "Small-fibre neuropathy (pain, temperature) can have normal reflexes and normal nerve conduction studies, so a normal test does not exclude it. Dorsal column loss (vibration, proprioception) with a positive Romberg test and upper motor neurone leg signs suggests subacute combined degeneration from B12 deficiency, which can occur with a normal haemoglobin. Rapidly progressive or asymmetrical neuropathy suggests vasculitis or an inflammatory neuropathy rather than diabetes.",
  },
  normal: {
    beginner: "Touch, pain and position signals travel from the skin along nerves to the spinal cord and up to the brain.",
    student:
      "Large myelinated fibres carry vibration, proprioception and fine touch up the ipsilateral dorsal columns, crossing in the medulla; small fibres carry pain and temperature, crossing within a segment or two and ascending in the contralateral spinothalamic tract. Both reach the thalamus and the sensory cortex.",
    advanced: "Because the two pathways cross at different levels, a hemicord lesion gives ipsilateral dorsal column loss with contralateral pain and temperature loss (Brown-Séquard pattern).",
  },
  keyPoints: [
    "Pattern localises: glove and stocking (polyneuropathy), single nerve (mononeuropathy), dermatome (root), sensory level (cord), hemisensory (brain).",
    "Diabetes is the commonest cause of polyneuropathy; always check B12, thyroid, renal and liver function and paraprotein.",
    "Sensory level, saddle anaesthesia or new bladder or bowel change: emergency MRI for cord compression or cauda equina.",
    "Rapidly ascending weakness and tingling with areflexia: Guillain-Barré syndrome; monitor breathing.",
    "Sudden one-sided numbness of face and body: treat as stroke.",
  ],
  mechanism: [
    {
      id: "path",
      kind: "trigger",
      label: "Sensory signals travel from receptor to nerve, root, cord and cortex",
      why: {
        beginner: "Feeling depends on an unbroken chain of nerves from skin to brain.",
        student: "Damage at any level produces negative symptoms (numbness) or positive symptoms (tingling, burning) from abnormal firing; the distribution reveals the level.",
      },
      claims: ["PNP-NUM-010"],
    },
    {
      id: "length",
      kind: "process",
      label: "Metabolic or toxic injury to the longest axons (polyneuropathy)",
      from: [{ id: "path", verb: "is disrupted when", type: "causes" }],
      predict: "Why do the feet go numb before the hands in diabetic neuropathy?",
      why: {
        beginner: "Diabetes, low vitamin B12 or alcohol damage the longest nerves first, so the feet go numb before the hands.",
        student: "Axonal transport and metabolic supply fail first at the far ends of the longest axons, giving a symmetrical, distal, length-dependent pattern. Demyelinating neuropathies (for example Guillain-Barré) are faster and less length dependent.",
      },
      claims: ["PNP-NUM-010"],
    },
    {
      id: "entrap",
      kind: "process",
      label: "A single nerve is compressed at a narrow point (entrapment mononeuropathy)",
      from: [{ id: "path", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "A nerve gets squeezed where it passes through a tight space, like the wrist.",
        student: "Median nerve at the carpal tunnel (thumb, index, middle and half the ring finger, worse at night); ulnar nerve at the elbow (little and half the ring finger); common peroneal at the fibular head (foot drop, dorsum of foot); lateral cutaneous nerve of the thigh (meralgia paraesthetica).",
      },
      claims: ["PNP-NUM-010"],
    },
    {
      id: "root",
      kind: "process",
      label: "Disc or bony narrowing compresses a nerve root (radiculopathy)",
      from: [{ id: "path", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "A slipped disc or worn spine pinches a nerve where it leaves the spine.",
        student: "Cervical or lumbar root compression gives dermatomal sensory change with radiating pain, and weakness and reflex loss in that myotome (for example L5: dorsum of foot, weak great toe extension; S1: lateral foot, lost ankle reflex).",
      },
      claims: ["PNP-NUM-010"],
    },
    {
      id: "central",
      kind: "process",
      label: "Spinal cord or brain lesion disrupts central pathways",
      from: [{ id: "path", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "Damage to the spinal cord or brain can cause numbness of a whole region of the body.",
        student: "Cord: compression (metastases, disc, abscess), demyelination, B12 deficiency (dorsal columns). Brain: stroke, multiple sclerosis, tumour, migraine aura (spreading over minutes). Hyperventilation and hypocalcaemia cause perioral and fingertip tingling by increasing nerve excitability.",
      },
      claims: ["PNP-NUM-010"],
    },
    {
      id: "glove",
      kind: "sign",
      label: "Symmetrical glove-and-stocking loss with reduced ankle reflexes",
      from: [{ id: "length", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Both feet, then the hands, lose feeling like wearing socks and gloves.",
        student: "Distal loss of pinprick, temperature or vibration; reduced or absent ankle jerks; later distal wasting. Loss of protective sensation leads to painless foot ulcers and Charcot joints.",
      },
      claims: ["PNP-NUM-010"],
    },
    {
      id: "territory",
      kind: "symptom",
      label: "Tingling confined to one nerve or dermatome territory",
      from: [
        { id: "entrap", verb: "presents as", type: "causes" },
        { id: "root", verb: "presents as", type: "causes" },
      ],
      why: {
        beginner: "The tingling stays in one particular area, such as some fingers or a strip down the leg.",
        student: "A nerve territory (for example median, sparing the palm because the palmar cutaneous branch passes over the carpal tunnel) versus a dermatome with neck or back pain. Matching the map localises the lesion.",
      },
      claims: ["PNP-NUM-010"],
    },
    {
      id: "screen",
      kind: "lab",
      label: "Raised HbA1c, low B12, abnormal thyroid, renal or liver tests, or a paraprotein",
      from: [{ id: "length", verb: "is explained by", type: "reveals" }],
      why: {
        beginner: "Blood tests find the common treatable causes.",
        student: "HbA1c or glucose, B12 and folate, thyroid function, renal and liver function, full blood count (macrocytosis), and serum protein electrophoresis. Nerve conduction studies separate axonal from demyelinating and confirm entrapment.",
      },
      claims: ["PNP-NUM-020"],
    },
    {
      id: "cord",
      kind: "complication",
      label: "Cord compression or cauda equina with permanent loss of function",
      from: [{ id: "central", verb: "if missed, leads to", type: "risk" }],
      why: "A sensory level, bilateral leg symptoms, saddle anaesthesia or sphincter disturbance signal compression; delay risks permanent paralysis, incontinence and sexual dysfunction. Guillain-Barré syndrome can progress to respiratory failure.",
      claims: ["PNP-NUM-010"],
    },
  ],
  mindMap: [
    { label: "Polyneuropathy", items: ["Diabetes", "Vitamin B12 deficiency", "Alcohol", "Hypothyroidism", "Chronic kidney disease", "Chemotherapy and other drugs", "Paraproteinaemia", "Guillain-Barré syndrome"] },
    { label: "Mononeuropathy", items: ["Carpal tunnel syndrome", "Ulnar neuropathy at the elbow", "Common peroneal palsy", "Meralgia paraesthetica", "Mononeuritis multiplex (vasculitis)"] },
    { label: "Root", items: ["Cervical radiculopathy", "Lumbar disc prolapse", "Shingles"] },
    { label: "Central", items: ["Cord compression", "Cauda equina syndrome", "Multiple sclerosis", "Subacute combined degeneration", "Stroke", "Migraine aura"] },
    { label: "Systemic", items: ["Hyperventilation", "Hypocalcaemia"] },
    { label: "Red flags", items: ["Sensory level", "Saddle anaesthesia", "Bladder or bowel change", "Rapid ascending weakness", "Sudden hemisensory loss", "Known cancer with back pain"] },
    { label: "Key tests", items: ["HbA1c", "B12 and folate", "Thyroid, renal, liver function", "Serum protein electrophoresis", "Nerve conduction studies", "Urgent MRI spine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Numbness and burning in both feet, spreading upwards over months", node: "glove", presents: ["pain-management-acute-and-chronic"] },
      { text: "Tingling in the thumb and first fingers, waking at night, relieved by shaking the hand", node: "territory" },
      { text: "Numbness in a strip down the arm or leg with neck or back pain", node: "root", presents: ["back-pain", "neck-pain-stiffness"] },
      { text: "Numbness below a level on the trunk, leg weakness, bladder or bowel change, saddle numbness", node: "cord", presents: ["limb-weakness", "urinary-symptoms"] },
      { text: "Sudden numbness of one side of the face and body", node: "central" },
      { text: "Tingling around the mouth and fingers with anxiety or rapid breathing", node: "central", presents: ["feeling-anxious"] },
      { text: "Tingling in the feet followed within days by rising weakness", node: "length", presents: ["neuromuscular-weakness"] },
    ],
    signs: [
      { text: "Glove-and-stocking loss, absent ankle reflexes, foot ulcers", node: "glove", presents: ["skin-ulcer-s"] },
      { text: "Loss in a nerve territory with thenar wasting or a positive Tinel or Phalen test", node: "territory" },
      { text: "Positive Romberg test and loss of vibration and joint position sense", node: "central", presents: ["unsteadiness", "abnormal-gait"] },
      { text: "Sensory level with upper motor neurone signs in the legs", node: "cord" },
    ],
    labs: [
      { text: "Raised HbA1c; low B12 with macrocytosis; abnormal thyroid function", node: "screen", claims: ["PNP-NUM-020"] },
      { text: "Low calcium; paraprotein on electrophoresis", node: "screen", claims: ["PNP-NUM-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full neurological examination mapping sensory loss, power, reflexes and gait, with feet and back examination",
        shows: {
          beginner: "Carefully testing feeling, strength and reflexes shows where the problem lies.",
          student: "The distribution localises the lesion; upper or lower motor neurone signs and a sensory level separate cord from peripheral causes.",
        },
        node: "path",
        claims: ["PNP-NUM-001", "PNP-NUM-020"],
      },
      { test: "Blood tests: HbA1c or glucose, B12 and folate, full blood count, thyroid, renal and liver function, calcium, serum protein electrophoresis", shows: "Treatable causes of neuropathy and paraesthesia.", node: "screen", claims: ["PNP-NUM-001", "PNP-NUM-020"] },
    ],
    confirmatory: [
      { test: "Nerve conduction studies and electromyography", shows: "Confirm neuropathy or entrapment and distinguish axonal from demyelinating disease.", node: "entrap", claims: ["PNP-NUM-020"] },
      { test: "Emergency MRI of the spine if there is a sensory level, saddle anaesthesia or sphincter disturbance", shows: "Cord compression or cauda equina compression needing urgent decompression.", node: "cord", claims: ["PNP-NUM-020"] },
    ],
    definitive: [
      { test: "Brain imaging for hemisensory loss (stroke pathway or MRI for demyelination); lumbar puncture if Guillain-Barré syndrome is suspected", shows: "Infarct, haemorrhage or demyelinating plaques; raised CSF protein with a normal cell count in Guillain-Barré syndrome.", node: "central", claims: ["PNP-NUM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Red flags (sensory level, saddle anaesthesia, sphincter change, rapid ascending weakness, sudden hemisensory loss): same-day emergency assessment, urgent MRI, stroke pathway or respiratory monitoring as appropriate", claims: ["PNP-NUM-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: optimise diabetes, replace B12 (intramuscular if malabsorption), reduce alcohol, treat thyroid disease, review neurotoxic drugs", claims: ["PNP-NUM-020"] },
      { action: "Neuropathic pain: amitriptyline, duloxetine, gabapentin or pregabalin, chosen by comorbidity and reviewed for benefit and side effects", claims: ["PNP-NUM-003"] },
      { action: "Diabetic or insensate feet: daily inspection, footwear advice and podiatry or foot protection service", claims: ["PNP-NUM-020"] },
    ],
    definitive: [
      { action: "Carpal tunnel syndrome: night splints, corticosteroid injection, surgical decompression for persistent or severe disease", claims: ["PNP-NUM-020"] },
      { action: "Cord compression or cauda equina: urgent neurosurgical or spinal decompression; metastatic compression: corticosteroids and oncology input", claims: ["PNP-NUM-002", "PNP-NUM-020"] },
    ],
    escalation: [
      { action: "Refer to neurology for rapidly progressive, asymmetrical, motor-predominant or unexplained neuropathy; spinal surgery for compressive lesions; critical care if Guillain-Barré syndrome affects breathing or swallowing", claims: ["PNP-NUM-001", "PNP-NUM-020"] },
    ],
  },
  reasoning: [
    { answer: "Sensory receptors, peripheral nerves, roots, dorsal columns and spinothalamic tracts carry sensation to the thalamus and cortex." },
    { answer: "Metabolic or toxic injury to long axons, compression of a single nerve or root, or a lesion of the cord or brain interrupts the pathway." },
    { answer: "Numbness, tingling and pain; loss of protective sensation, ulcers, falls; paralysis and sphincter loss with cord lesions." },
    { answer: "Distribution, speed of onset, symmetry, pain, weakness, sphincter symptoms, diabetes, alcohol, diet, drugs and cancer history." },
    { answer: "Common: diabetic polyneuropathy, carpal tunnel syndrome, radiculopathy, hyperventilation. Less common: B12 deficiency, hypothyroidism, multiple sclerosis. Dangerous: cord compression, cauda equina, Guillain-Barré syndrome, stroke." },
    { answer: "Sensory level, saddle anaesthesia, bladder or bowel change, rapid ascending weakness, sudden hemisensory loss." },
    { answer: "Localise first, exclude emergencies, then treat the cause, the pain and protect the feet." },
    { answer: "A red flag changes the plan to emergency imaging or admission; test results direct treatment of the cause." },
  ],
  twist: {
    change: "The same woman returns with 2 days of numbness from her umbilicus down, weak legs and difficulty passing urine. She had breast cancer 3 years ago.",
    consequence: "Metastatic spinal cord compression is now the concern. She needs an emergency MRI of the whole spine, corticosteroids, and urgent oncology and spinal surgical input.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a polyneuropathy from diabetes begins in the feet.",
      prompt: "Which axons are longest, and what do they depend on?",
      keyPoints: ["Longest axons supply the feet", "Axons depend on transport from the cell body", "Metabolic and microvascular injury affects the whole length", "Far ends fail first", "Symmetrical distal glove-and-stocking pattern"],
      model: "Each axon depends on transport of proteins and energy from its cell body. Diabetes injures nerves metabolically and through small-vessel disease along their whole length, so the longest axons, whose far ends are most distant from the cell body, fail first. Sensation is lost in the feet, then the hands once the shin is involved.",
      rule: "Longest nerves fail first: feet before hands.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old man has low back pain, numbness around his anus and genitals, and has not passed urine for 10 hours. Both ankle reflexes are reduced.",
      prompt: "What is the dangerous diagnosis and what is the next step?",
      keyPoints: ["Back pain", "Saddle anaesthesia", "Urinary retention", "Bilateral signs", "Cauda equina syndrome: emergency MRI"],
      model: "Cauda equina syndrome, most often from a large central lumbar disc prolapse. He needs an emergency MRI of the lumbar spine and urgent spinal surgical decompression.",
      answerLabel: "Cauda equina syndrome",
      rule: "Saddle numbness plus bladder: scan tonight.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 52-year-old woman has tingling in her right thumb, index and middle fingers that wakes her at night. Sensation over the palm is normal and the neck is not painful.",
      lead: "Where is the most likely lesion?",
      options: [
        { text: "Median nerve at the carpal tunnel", why: "Correct. Lateral three and a half fingers, nocturnal, palm spared." },
        { text: "C6 nerve root", why: "Would usually include the thumb side of the forearm and come with neck pain and reflex change.", errorType: "discrimination" },
        { text: "Ulnar nerve at the elbow", why: "Affects the little and half the ring finger.", errorType: "knowledge" },
        { text: "Peripheral polyneuropathy", why: "Symmetrical and starts in the feet.", errorType: "discrimination" },
        { text: "Left parietal cortex", why: "Would give contralateral (right-sided) symptoms but not confined to a nerve territory, and not nocturnal.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Palm sparing localises distal to the palmar cutaneous branch, which passes over the carpal tunnel.",
      rule: "Fingers tingle, palm spared: carpal tunnel.",
    },
    q4: {
      kind: "investigation",
      stem: "A 70-year-old vegan man has numb feet, unsteadiness in the dark and brisk knee reflexes with absent ankle reflexes and upgoing plantars.",
      lead: "Which test is most useful first?",
      options: [
        { text: "Serum vitamin B12", why: "Correct. Subacute combined degeneration affects dorsal columns, corticospinal tracts and peripheral nerves." },
        { text: "Nerve conduction studies only", why: "Would miss the cord involvement and the treatable cause.", errorType: "application" },
        { text: "HbA1c only", why: "Diabetes does not give upper motor neurone signs.", errorType: "mechanism" },
        { text: "CT head", why: "Does not image the spinal cord or explain the neuropathy.", errorType: "application" },
        { text: "Creatine kinase", why: "A muscle enzyme, not relevant to a sensory and cord syndrome.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Mixed upper and lower motor neurone signs with dorsal column loss in someone at dietary risk is B12 deficiency until proven otherwise.",
      rule: "Upgoing toes, absent ankle jerks, numb feet: check B12.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old woman has 3 days of tingling in her feet and hands and now cannot climb stairs. Reflexes are absent. She had diarrhoea 2 weeks ago.",
      lead: "What is the most important next step?",
      options: [
        { text: "Admit and monitor forced vital capacity while arranging tests and immunotherapy", why: "Correct. Suspected Guillain-Barré syndrome can cause respiratory failure." },
        { text: "Outpatient nerve conduction studies", why: "Delays care in a rapidly progressive illness.", errorType: "sequencing" },
        { text: "Start amitriptyline for neuropathic pain", why: "Does not address the dangerous progression.", errorType: "application" },
        { text: "Oxygen saturation monitoring alone", why: "Saturations fall late; vital capacity detects respiratory muscle weakness earlier.", errorType: "threshold" },
        { text: "Oral prednisolone", why: "Corticosteroids are not effective in Guillain-Barré syndrome.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Ascending weakness with areflexia after an infection is Guillain-Barré syndrome until proven otherwise; admit, monitor vital capacity and involve neurology for intravenous immunoglobulin or plasma exchange.",
      rule: "Ascending and areflexic: admit and measure FVC.",
      safetyCritical: true,
    },
  },
  levels: {
    "Sensory signals travel from receptor to nerve, root, cord and cortex": { beginner: "Feeling travels from skin to brain" },
    "Metabolic or toxic injury to the longest axons (polyneuropathy)": { beginner: "Longest nerves damaged first" },
    "A single nerve is compressed at a narrow point (entrapment mononeuropathy)": { beginner: "One nerve gets squeezed" },
    "Disc or bony narrowing compresses a nerve root (radiculopathy)": { beginner: "A nerve root is pinched" },
    "Spinal cord or brain lesion disrupts central pathways": { beginner: "Spinal cord or brain problem" },
    "Symmetrical glove-and-stocking loss with reduced ankle reflexes": { beginner: "Numb like socks and gloves" },
    "Tingling confined to one nerve or dermatome territory": { beginner: "Tingling in one area" },
    "Raised HbA1c, low B12, abnormal thyroid, renal or liver tests, or a paraprotein": { beginner: "Blood tests find the cause" },
    "Cord compression or cauda equina with permanent loss of function": { beginner: "Squeezed spinal cord can cause paralysis" },
  },
  enquiry: {
    opening: "Two people with the same degree of nerve damage on testing can have very different experiences: one feels only numbness, the other constant burning pain.",
    questions: [
      {
        question: "Why does neuropathy become painful in some people but not others?",
        status: "emerging",
        answer: {
          beginner: "Damaged nerves sometimes start sending false pain signals, and the spinal cord and brain can turn up the volume. Why this happens to some people more than others is not fully understood.",
          student: "Proposed mechanisms include ectopic firing from damaged axons, altered sodium channel expression, and central sensitisation in the dorsal horn. Small-fibre involvement and psychological factors are associated with pain.",
          advanced: "Rare sodium channel variants cause inherited pain syndromes, and some variants have been found in painful neuropathy, but no single factor predicts who develops pain; current drugs help only a proportion of patients.",
        },
        discriminate: "Do measures of central sensitisation before treatment predict who responds to neuropathic pain drugs?",
        limits: "Pain is subjective and trials vary in how they select and measure patients.",
        claims: ["PNP-NUM-010"],
      },
    ],
  },
  sources: [S.cg173, S.ng234, S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNP-NUM-010", text: "Sensory pathways (dorsal columns and spinothalamic tracts) and their crossing points; length-dependent polyneuropathy and its causes; entrapment mononeuropathies and their territories; radiculopathy and dermatomes; cord, cauda equina and brain lesions; subacute combined degeneration; hyperventilation and hypocalcaemia; foot ulceration; mechanisms of painful neuropathy and their uncertainty. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNP-NUM-001", text: "NICE NG127: with persistent distal (stocking or glove-and-stocking) altered sensation and depressed reflexes, be alert to peripheral neuropathy and consider checking vitamin B12, thyroid function, coeliac serology, renal function, glucose and ESR, and alcohol use (AUDIT); refer for neurological assessment if no cause is found. Refer immediately rapidly progressive symmetrical numbness and weakness or imbalance; distal sensory change with brisk reflexes suggests brain or spine disease.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.10.2 to 1.10.6", review: "unreviewed" },
    { id: "PNP-NUM-002", text: "NICE NG234: with known cancer and neurological symptoms or signs of compression, contact the MSCC coordinator immediately and treat as an oncological emergency; seek advice within 24 hours for pain suggesting spinal metastases; without known cancer, arrange urgent oncology assessment. Immobilise without delay if pain or neurology suggests instability. MRI of the whole spine as soon as possible and always within 24 hours for suspected compression, within 1 week for suspected metastases without compression; CT if MRI is contraindicated; no MRI solely to detect early compression. Dexamethasone 16 mg orally as soon as possible, then 16 mg daily awaiting definitive treatment, stopped if compression is ruled out and tapered after treatment; seek haematology advice before steroids if lymphoma or myeloma is suspected and there is no neurology; no routine steroids without neurological symptoms. Urgent radiotherapy within 24 hours for people unsuitable for surgery (single 8 Gy fraction), unless complete paraplegia for 2 weeks or more with pain controlled or a poor prognosis.", source: "nice-ng234", locator: "Recommendations 1.3.2, 1.3.3, 1.3.5, 1.4.1, 1.4.3, 1.5.2, 1.5.3, 1.5.5 to 1.5.7, 1.8.1, 1.8.2, 1.8.4, 1.8.6, 1.8.7, 1.10.4, 1.10.5", review: "unreviewed" },
    { id: "PNP-NUM-003", text: "NICE CG173 (adults, non-specialist settings): offer a choice of amitriptyline, duloxetine, gabapentin or pregabalin for neuropathic pain other than trigeminal neuralgia, switching to another of the four if ineffective or not tolerated; tramadol only as acute rescue; capsaicin cream for localised pain in people avoiding oral treatment; do not start cannabis extract, capsaicin patch, lacosamide, lamotrigine, levetiracetam and similar without specialist advice; offer carbamazepine first for trigeminal neuralgia (following MHRA pregnancy advice) and seek specialist advice or refer early if it fails, is not tolerated or is contraindicated; consider a pain or condition-specific service for severe or limiting pain; review early after starting and regularly.", source: "nice-cg173", locator: "Recommendations 1.1.1-1.1.14", review: "unreviewed" },
    { id: "PNP-NUM-020", text: "Neurological examination and localisation; HbA1c, B12 and folate, full blood count, thyroid, renal and liver function, calcium and serum protein electrophoresis; nerve conduction studies; emergency MRI for red flags; brain imaging and lumbar puncture where indicated; treatment of the cause including B12 replacement; neuropathic pain drugs (amitriptyline, duloxetine, gabapentin, pregabalin); foot protection; splints, injection and decompression for carpal tunnel syndrome; urgent decompression and corticosteroids for cord compression; vital capacity monitoring and immunotherapy for Guillain-Barré syndrome; referral routes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
