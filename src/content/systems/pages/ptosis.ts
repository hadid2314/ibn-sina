import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Ptosis: how the upper lid is held open by levator palpebrae superioris and Müller's muscle, and how to separate
 * aponeurotic and congenital ptosis from third nerve palsy, Horner syndrome and neuromuscular disease, using the pupil
 * and fatigability as the main discriminators. Teaching draft, not clinically reviewed. Investigation and management
 * points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const ptosis: TopicPage = {
  slug: "ptosis",
  vignette: {
    text:
      "A 44-year-old woman has had a severe right-sided headache and neck pain for 2 days, starting after a long session of neck-stretching exercises. Her partner noticed her right eyelid drooping. The right upper lid sits 2 mm lower than the left, and the right pupil is smaller than the left, a difference that is more obvious in dim light. Eye movements are full and there is no double vision.",
    question: "What is causing the droopy lid, and what must happen first?",
    reveal:
      "A painful right Horner syndrome, most likely from internal carotid artery dissection. Sympathetic fibres to the eye run on the wall of the carotid artery; a tear in the wall interrupts them, causing a mild ptosis (Müller's muscle) and a small pupil (dilator pupillae), with the asymmetry greater in the dark because the affected pupil fails to dilate. Dissection can throw clots to the brain, so she needs same-day CT or MR angiography of the neck and head and a stroke team assessment.",
  },
  summary: {
    beginner:
      "Ptosis means a drooping upper eyelid. In older people it is usually because the tendon that lifts the lid has stretched. Sometimes it is caused by a problem with a nerve or with how nerves talk to muscles, and a few of these causes are urgent, such as a swollen blood vessel pressing on a nerve or a tear in a neck artery.",
    student:
      "Ptosis comes from the muscle and its tendon (aponeurotic, congenital, myopathic), the neuromuscular junction (myasthenia gravis), the third nerve or the sympathetic supply (Horner syndrome). Use the pupil: large with a down-and-out eye suggests third nerve palsy (compressive if the pupil is involved); small with mild ptosis suggests Horner syndrome; normal suggests aponeurotic, congenital or myasthenic ptosis, and fatigability points to myasthenia. Exclude pseudoptosis (excess lid skin, lid retraction on the other side, a small or sunken eye). Painful Horner syndrome suggests carotid dissection; Horner with arm pain in a smoker suggests an apical lung tumour.",
    advanced:
      "The sympathetic pathway has three neurones: hypothalamus to the upper thoracic cord, cord over the lung apex to the superior cervical ganglion, and ganglion along the internal carotid to the eye. Sweating loss (anhidrosis) of the face favours a lesion before the carotid bifurcation, because facial sweat fibres travel with the external carotid. Congenital Horner syndrome can leave a lighter iris on the affected side.",
  },
  normal: {
    beginner: "A strong muscle, worked by a nerve from the brain, lifts the lid; a small extra muscle, worked by the body's automatic nerves, adds a little more lift.",
    student:
      "Levator palpebrae superioris, supplied by the oculomotor (III) nerve, provides most of the lift through its aponeurosis. Müller's (superior tarsal) muscle, supplied by sympathetic fibres, adds about 1 to 2 mm. The same sympathetic supply dilates the pupil, and the third nerve also constricts the pupil through parasympathetic fibres.",
    advanced: "Frontalis can compensate for weak levator function, so people with long-standing ptosis often have raised brows and forehead creases; covering the brow during assessment unmasks the true levator function.",
  },
  keyPoints: [
    "Look at the pupil: big (third nerve), small (Horner) or normal (aponeurotic, congenital, myasthenia).",
    "Ptosis with a dilated pupil and a down-and-out eye: urgent vascular imaging for an aneurysm.",
    "Painful Horner syndrome: suspect carotid dissection and image the neck vessels the same day.",
    "Fatigable ptosis worsening on sustained upgaze, with normal pupils: myasthenia gravis.",
    "In a child, ptosis covering the pupil risks amblyopia and needs early referral.",
  ],
  mechanism: [
    {
      id: "lift",
      kind: "trigger",
      label: "Levator (third nerve) and Müller's muscle (sympathetic) lift the lid",
      why: {
        beginner: "Two muscles, worked by two different nerve supplies, hold the eyelid up.",
        student: "Ptosis results from failure at any point: brain, third nerve, sympathetic chain, neuromuscular junction, muscle or aponeurosis. Each level leaves a different footprint on the pupil, eye movements and fatigability.",
      },
      claims: ["EYP-PTO-010"],
    },
    {
      id: "apon",
      kind: "process",
      label: "The levator aponeurosis stretches, or the muscle develops poorly (aponeurotic, congenital)",
      from: [{ id: "lift", verb: "fails when", type: "causes" }],
      why: {
        beginner: "With age, contact lens wear or eye surgery the lid's tendon stretches; some babies are born with a weak lifting muscle.",
        student: "Involutional aponeurotic ptosis is the commonest adult cause: good levator function, high skin crease, normal pupil. Congenital ptosis comes from a poorly formed levator with reduced function and lid lag on downgaze.",
      },
      claims: ["EYP-PTO-010"],
    },
    {
      id: "third",
      kind: "process",
      label: "Third nerve palsy removes levator power",
      from: [{ id: "lift", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The main nerve to the lid and eye muscles stops working, so the lid drops completely and the eye turns out and down.",
        student: "Complete or severe ptosis with the eye down and out (unopposed lateral rectus and superior oblique). Compressive lesions (posterior communicating artery aneurysm) tend to dilate the pupil; microvascular lesions often spare it.",
      },
      claims: ["EYP-PTO-010"],
    },
    {
      id: "horner",
      kind: "process",
      label: "Sympathetic pathway interrupted (Horner syndrome)",
      from: [{ id: "lift", verb: "fails when", type: "causes" }],
      predict: "Why is the difference between the pupils larger in a dark room in Horner syndrome?",
      why: {
        beginner: "The automatic nerves to the eye are cut somewhere between the brain and the eye, giving a slightly droopy lid and a small pupil.",
        student: "Loss of Müller's muscle gives mild ptosis; loss of dilator pupillae gives miosis with dilation lag; there may be facial anhidrosis. Causes: brainstem stroke (first neurone), apical lung tumour, neck surgery or trauma (second), carotid dissection, cavernous sinus disease or cluster headache (third).",
      },
      claims: ["EYP-PTO-010"],
    },
    {
      id: "nmj",
      kind: "process",
      label: "Neuromuscular junction or muscle disease (myasthenia, myopathy)",
      from: [{ id: "lift", verb: "fails when", type: "causes" }],
      why: {
        beginner: "The signal between nerve and muscle tires with use, or the muscle itself is weak.",
        student: "Myasthenia gravis gives fatigable, variable and often asymmetric ptosis with normal pupils, frequently with diplopia. Myotonic dystrophy and oculopharyngeal muscular dystrophy cause slowly progressive bilateral ptosis.",
      },
      claims: ["EYP-PTO-010"],
    },
    {
      id: "pupil",
      kind: "sign",
      label: "Pupil big, small or normal points to the level of the lesion",
      from: [
        { id: "third", verb: "shows as a large pupil in", type: "reveals" },
        { id: "horner", verb: "shows as a small pupil in", type: "reveals" },
        { id: "nmj", verb: "shows a normal pupil in", type: "reveals" },
        { id: "apon", verb: "shows a normal pupil in", type: "reveals" },
      ],
      why: {
        beginner: "Comparing the size of the two pupils is the quickest way to tell the causes apart.",
        student: "Severe ptosis with a large pupil and ophthalmoplegia: third nerve. Mild ptosis with a small pupil that dilates slowly: Horner. Normal pupils: aponeurotic, congenital or myasthenic. Test fatigability by sustained upgaze for about a minute.",
      },
      claims: ["EYP-PTO-010"],
    },
    {
      id: "img",
      kind: "lab",
      label: "Vascular imaging, chest imaging and antibodies find the cause",
      from: [
        { id: "third", verb: "is investigated by", type: "reveals" },
        { id: "horner", verb: "is investigated by", type: "reveals" },
        { id: "nmj", verb: "is investigated by", type: "reveals" },
      ],
      why: {
        beginner: "Scans of the head, neck and chest and blood tests find what is damaging the nerve or junction.",
        student: "CT or MR angiography for pupil-involving third nerve palsy and painful Horner syndrome; imaging along the sympathetic pathway (brain, neck, lung apex) for other Horner syndrome; acetylcholine receptor antibodies, neurophysiology and thymus imaging for myasthenia.",
      },
      claims: ["EYP-PTO-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Stroke, aneurysm rupture, hidden cancer or myasthenic crisis",
      from: [
        { id: "horner", verb: "can herald", type: "risk" },
        { id: "third", verb: "can herald", type: "risk" },
        { id: "nmj", verb: "can progress to", type: "risk" },
      ],
      why: "Carotid dissection causes embolic stroke; a posterior communicating artery aneurysm can rupture; Horner syndrome may be the first sign of an apical lung cancer or, in a child, neuroblastoma; myasthenia can involve swallowing and breathing.",
      claims: ["EYP-PTO-010"],
    },
    {
      id: "amb",
      kind: "complication",
      label: "Amblyopia when a child's ptosis covers the pupil",
      from: [{ id: "apon", verb: "in congenital cases can cause", type: "risk" }],
      why: "A lid covering the visual axis, or the astigmatism it induces, deprives the developing visual cortex of a clear image from that eye.",
      claims: ["EYP-PTO-010"],
    },
  ],
  mindMap: [
    { label: "Lid and muscle", items: ["Involutional aponeurotic ptosis", "Congenital ptosis", "Contact lens or post-surgical ptosis", "Myotonic dystrophy", "Oculopharyngeal muscular dystrophy"] },
    { label: "Neuromuscular junction", items: ["Myasthenia gravis", "Botulism (rare)"] },
    { label: "Third nerve", items: ["Microvascular palsy", "Posterior communicating artery aneurysm", "Raised intracranial pressure with uncal herniation"] },
    { label: "Sympathetic (Horner)", items: ["Carotid dissection", "Apical lung tumour", "Brainstem stroke", "Neck surgery or trauma", "Cluster headache", "Neuroblastoma (children)"] },
    { label: "Pseudoptosis", items: ["Excess upper lid skin", "Contralateral lid retraction (thyroid eye disease)", "Enophthalmos or small eye", "Lid swelling"] },
    { label: "Red flags", items: ["Dilated pupil", "Headache or neck pain", "Ophthalmoplegia", "Bulbar or breathing symptoms", "Arm pain and weight loss in a smoker", "Child with pupil covered"] },
    { label: "Key tests", items: ["Pupils in light and dark", "Eye movements", "Fatigability on sustained upgaze", "CT or MR angiography", "Chest imaging", "Acetylcholine receptor antibodies"] },
  ],
  presentation: {
    symptoms: [
      { text: "Slowly drooping lids in an older person or a long-term contact lens wearer", node: "apon" },
      { text: "Sudden droop with double vision and headache", node: "third", presents: ["diplopia", "headache"] },
      { text: "Droop with neck pain or headache after neck strain", node: "horner", presents: ["neck-pain-stiffness"] },
      { text: "Droop worse in the evening, with double vision or tiredness chewing", node: "nmj", presents: ["neuromuscular-weakness"] },
      { text: "Shoulder or arm pain, cough and weight loss in a smoker", node: "danger", presents: ["weight-loss"] },
      { text: "Drooping lid present since birth", node: "amb" },
    ],
    signs: [
      { text: "Complete ptosis, eye down and out, dilated pupil", node: "third", presents: ["squint"] },
      { text: "Mild ptosis, small pupil, dilation lag and facial anhidrosis", node: "horner" },
      { text: "Ptosis increasing on sustained upgaze; normal pupils", node: "nmj" },
      { text: "High skin crease with good levator function", node: "apon" },
      { text: "Pupil size difference greatest in the dark (Horner) or in bright light (third nerve)", node: "pupil" },
    ],
    labs: [
      { text: "Carotid dissection or aneurysm on CT or MR angiography", node: "img", claims: ["EYP-PTO-020"] },
      { text: "Apical lung mass on chest imaging; positive acetylcholine receptor antibodies", node: "img", claims: ["EYP-PTO-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Compare pupils in bright and dim light, examine eye movements, levator function, skin crease and fatigability",
        shows: {
          beginner: "Shows which part of the lid's control system has failed.",
          student: "Anisocoria greater in the dark means the small pupil is abnormal (Horner); greater in bright light means the large pupil is abnormal (third nerve). Ophthalmoplegia, fatigability and levator function separate the remaining causes.",
        },
        node: "pupil",
        claims: ["EYP-PTO-020"],
      },
      { test: "Neurological examination and examination of the neck, chest and lymph nodes", shows: "Brainstem signs, neck masses, scars, apical lung signs.", node: "horner", claims: ["EYP-PTO-020"] },
    ],
    confirmatory: [
      { test: "Same-day CT or MR angiography for painful Horner syndrome or pupil-involving third nerve palsy", shows: "Carotid dissection or intracranial aneurysm.", node: "img", claims: ["EYP-PTO-020"] },
      { test: "Chest radiograph or CT for Horner syndrome without another cause", shows: "Apical (Pancoast) lung tumour or other mediastinal mass.", node: "img", claims: ["EYP-PTO-020"] },
    ],
    definitive: [
      { test: "Acetylcholine receptor antibodies, neurophysiology and CT of the thymus for suspected myasthenia", shows: "Confirms myasthenia and looks for thymoma.", node: "nmj", claims: ["EYP-PTO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Painful Horner syndrome or pupil-involving third nerve palsy: same-day vascular imaging with stroke or neurosurgical referral", claims: ["EYP-PTO-020"] },
      { action: "Suspected myasthenia with swallowing or breathing difficulty: measure forced vital capacity and involve neurology urgently", claims: ["EYP-PTO-001", "EYP-PTO-020"] },
    ],
    firstLine: [
      { action: "Carotid dissection: antithrombotic treatment as directed by the stroke team", claims: ["EYP-PTO-020"] },
      { action: "Myasthenia: acetylcholinesterase inhibitor for symptoms, with immunosuppression and thymectomy decisions by neurology", claims: ["EYP-PTO-020"] },
    ],
    definitive: [
      { action: "Aponeurotic or congenital ptosis affecting vision: oculoplastic surgery (levator advancement or brow suspension)", claims: ["EYP-PTO-020"] },
      { action: "Apical lung tumour or aneurysm: treatment of the cause through the relevant specialist team", claims: ["EYP-PTO-020"] },
    ],
    escalation: [
      { action: "Child with ptosis covering the pupil, new Horner syndrome or a squint: early paediatric ophthalmology referral; urgent referral for adults with new Horner syndrome or third nerve palsy", claims: ["EYP-PTO-002", "EYP-PTO-020"] },
    ],
  },
  reasoning: [
    { answer: "Levator palpebrae (third nerve) provides most lid lift and Müller's muscle (sympathetic) adds a little; the same nerves control pupil size." },
    { answer: "The aponeurosis stretches, the levator develops poorly, or the third nerve, sympathetic pathway, neuromuscular junction or muscle fails." },
    { answer: "Lid drop that may block vision; the underlying lesion may also affect the pupil and eye movements and can signal stroke, aneurysm, cancer or myasthenic crisis." },
    { answer: "Onset and pace, pain, diplopia, variability through the day, swallowing and breathing, smoking and weight loss, contact lens use and surgery." },
    { answer: "Common: involutional aponeurotic ptosis, congenital ptosis. Dangerous: compressive third nerve palsy, carotid dissection, apical lung tumour, myasthenia with bulbar weakness, neuroblastoma in a child." },
    { answer: "Dilated pupil, headache or neck pain, ophthalmoplegia, bulbar or breathing symptoms, arm pain or weight loss in a smoker, pupil-covering ptosis in a child." },
    { answer: "Use the pupil and eye movements to localise, image urgently when pain or a dilated pupil is present, treat the cause, and offer surgery for mechanical ptosis that affects vision." },
    { answer: "Pain, pupil involvement, fatigability, age and systemic features decide how urgently and where to image." },
  ],
  twist: {
    change: "Instead, a 64-year-old man who smokes has a mild left ptosis, a small left pupil and loss of sweating on the left of his face. He has had left shoulder and inner arm pain and some weight loss for 2 months.",
    consequence: "Horner syndrome from an apical (Pancoast) lung tumour invading the sympathetic chain and lower brachial plexus. Arrange chest imaging promptly and refer on the urgent suspected lung cancer pathway.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why Horner syndrome causes only a mild ptosis while third nerve palsy can close the eye completely.",
      prompt: "Which muscle does each nerve supply, and how much lift does each provide?",
      keyPoints: ["Levator palpebrae gives most lift", "Supplied by the third nerve", "Müller's muscle adds a small amount", "Supplied by sympathetic fibres", "Losing Müller's alone gives mild ptosis"],
      model: "Levator palpebrae superioris, supplied by the third nerve, provides most of the upper lid's elevation; Müller's muscle, supplied by sympathetic fibres, adds only a millimetre or two. Third nerve palsy removes the main lifter, so ptosis can be complete; Horner syndrome removes only Müller's contribution, so the droop is mild.",
      rule: "Mild droop and small pupil: sympathetic. Heavy droop and big pupil: third nerve.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man has a sudden severe headache. His right lid is completely closed; lifting it shows the eye turned down and out, with a dilated pupil.",
      prompt: "What is the most dangerous likely cause?",
      keyPoints: ["Complete ptosis", "Down and out eye", "Dilated pupil", "Sudden headache", "Compressive third nerve palsy from aneurysm"],
      model: "A compressive right third nerve palsy, most likely a posterior communicating artery aneurysm. Same-day CT or MR angiography and urgent neurosurgical referral.",
      answerLabel: "Posterior communicating artery aneurysm",
      rule: "Ptosis plus a blown pupil: image the vessels today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 75-year-old woman has had gradually increasing drooping of both upper lids over several years, more on the right. Pupils and eye movements are normal, the skin creases are high, and levator function is good. There is no variability.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Involutional aponeurotic ptosis", why: "Correct. Age-related stretching with good levator function, high crease and normal pupils." },
        { text: "Myasthenia gravis", why: "Would be variable and fatigable.", errorType: "discrimination" },
        { text: "Horner syndrome", why: "Would give a small pupil, usually one-sided.", errorType: "discrimination" },
        { text: "Third nerve palsy", why: "Eye movements and pupils are normal.", errorType: "reading" },
        { text: "Congenital ptosis", why: "Present from birth with poor levator function.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The levator still works well but its attachment to the lid has stretched, so the lid sits low and the crease rides high.",
      rule: "Old, slow, normal pupils, good levator: aponeurotic.",
    },
    q4: {
      kind: "investigation",
      stem: "A 39-year-old man has a new left ptosis and small left pupil with left neck pain after a minor road traffic collision 3 days ago.",
      lead: "What is the most important investigation?",
      options: [
        { text: "CT or MR angiography of the neck and head", why: "Correct. Painful Horner syndrome after neck trauma suggests carotid dissection." },
        { text: "Acetylcholine receptor antibodies", why: "Myasthenia does not cause a small pupil.", errorType: "discrimination" },
        { text: "Chest radiograph only", why: "Pancoast tumour is less likely here, and a dissection must not be missed.", errorType: "application" },
        { text: "Thyroid function tests", why: "Not relevant to this pattern.", errorType: "knowledge" },
        { text: "Reassure and review in 3 months", why: "Dissection can cause stroke in the coming days.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Sympathetic fibres run on the internal carotid wall; dissection interrupts them and is a source of emboli.",
      rule: "Painful Horner: image the carotid.",
    },
    q5: {
      kind: "management",
      stem: "A 6-month-old boy has a left upper lid that has drooped since birth and now covers most of the pupil. Pupils are equal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Early paediatric ophthalmology referral to prevent amblyopia", why: "Correct. A lid covering the visual axis deprives the developing eye of a clear image." },
        { text: "Reassure that it will improve with age", why: "Congenital ptosis does not reliably improve and amblyopia may develop.", errorType: "threshold" },
        { text: "Start pyridostigmine", why: "Congenital ptosis is a muscle development problem, not myasthenia.", errorType: "discrimination" },
        { text: "Urgent CT angiography", why: "Not indicated for isolated congenital ptosis with equal pupils.", errorType: "application" },
        { text: "Refer to a cosmetic surgeon at age 16", why: "Visual development cannot wait.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Ptosis covering the pupil in infancy is a cause of deprivation amblyopia; early assessment allows patching, glasses or early surgery.",
      rule: "Lid over the pupil in a baby: refer early.",
      safetyCritical: true,
    },
  },
  levels: {
    "Levator (third nerve) and Müller's muscle (sympathetic) lift the lid": { beginner: "Two muscles hold the lid up" },
    "The levator aponeurosis stretches, or the muscle develops poorly (aponeurotic, congenital)": { beginner: "The lid's tendon stretches" },
    "Third nerve palsy removes levator power": { beginner: "The main lid nerve fails" },
    "Sympathetic pathway interrupted (Horner syndrome)": { beginner: "Automatic nerves to the eye are cut" },
    "Neuromuscular junction or muscle disease (myasthenia, myopathy)": { beginner: "Muscles tire or are weak" },
    "Pupil big, small or normal points to the level of the lesion": { beginner: "Pupil size gives the clue" },
    "Vascular imaging, chest imaging and antibodies find the cause": { beginner: "Scans and blood tests" },
    "Stroke, aneurysm rupture, hidden cancer or myasthenic crisis": { beginner: "Some causes are emergencies" },
    "Amblyopia when a child's ptosis covers the pupil": { beginner: "A child's eye may not learn to see" },
  },
  enquiry: {
    opening: "A long sympathetic loop runs from the brain down into the chest and back up the neck to the eye, which is why a droopy lid can be the first sign of disease far from the face.",
    questions: [
      {
        question: "Can the pattern of sweating loss in Horner syndrome reliably localise the lesion?",
        status: "debated",
        answer: {
          beginner: "Whether the face still sweats gives a hint about where the nerve damage is, but it is not a reliable map on its own.",
          student: "Facial sweat fibres leave the pathway with the external carotid, so loss of facial sweating suggests a lesion before the carotid bifurcation and preserved sweating suggests a lesion beyond it. In practice sweating is hard to assess and the rule has exceptions.",
          advanced: "Pharmacological testing helps confirm and sometimes localise Horner syndrome, but imaging of the whole pathway is usually needed; how much bedside sweat and drug tests add once imaging is available is debated.",
        },
        discriminate: "In consecutive cases, does sweating pattern change which imaging is chosen or what it finds?",
        limits: "Sweat assessment is subjective and seldom formally tested.",
        claims: ["EYP-PTO-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "EYP-PTO-010", text: "Levator palpebrae (third nerve) and Müller's muscle (sympathetic) and their relative contributions; aponeurotic and congenital ptosis; third nerve palsy with compressive versus microvascular pupil patterns; three-neurone sympathetic pathway and causes of Horner syndrome; myasthenia and myopathies; pupil-based localisation and anisocoria in light and dark; pseudoptosis; complications including stroke, aneurysm rupture, apical lung cancer, neuroblastoma, myasthenic crisis and amblyopia; sweat-based localisation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EYP-PTO-001", text: "NICE NG127: for adults with slowly progressive limb or neck weakness, or progressive slurred speech, refer for neuromuscular assessment; refer urgently if there is any swallowing impairment and immediately if there is breathlessness at rest or when lying flat.", source: "nice-ng127", locator: "Recommendations 1.7.5, 1.13.2", review: "unreviewed" },
    { id: "EYP-PTO-002", text: "NICE NG127 (children): refer immediately a child with new-onset squint and loss of the red reflex (ophthalmology) or with ataxia, vomiting or headache (acute paediatrics); refer urgently a paralytic squint for neurological assessment even without other signs of raised intracranial pressure; refer non-paralytic squint to ophthalmology. Adults with progressive bulbar or limb weakness: neuromuscular referral, immediately if breathless at rest or lying flat.", source: "nice-ng127", locator: "Recommendations 1.30.1 to 1.30.4, 1.7.5, 1.13.2", review: "unreviewed" },
    { id: "EYP-PTO-020", text: "Pupils in light and dark, eye movements, levator function and fatigability; neurological, neck and chest examination; same-day CT or MR angiography for painful Horner syndrome or pupil-involving third nerve palsy; chest imaging for Horner syndrome; acetylcholine receptor antibodies, neurophysiology and thymus imaging; forced vital capacity and urgent neurology for bulbar myasthenia; antithrombotic treatment for dissection directed by the stroke team; acetylcholinesterase inhibitors and immunotherapy for myasthenia; oculoplastic surgery; treatment of the cause; early paediatric referral and urgent referral for new Horner syndrome or third nerve palsy; urgent suspected lung cancer pathway. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
