import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Radiculopathies (cervical and lumbosacral nerve root disorders). Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const radiculopathies: TopicPage = {
  slug: "radiculopathies",
  vignette: {
    text:
      "A 41-year-old warehouse worker bent to lift a box and felt his back 'go'. Two days later an electric pain shoots from his right buttock down the back of the thigh and calf into the sole and little toe; it is worse when he coughs and worse than the back pain itself. Straight leg raise reproduces it at 40 degrees. The right ankle jerk is absent and he cannot stand on tiptoe on that side. Bladder, bowel and perineal sensation are normal.",
    question: "Which nerve root is affected, and what is compressing it?",
    reveal:
      "A right S1 radiculopathy (sciatica), most likely from a posterolateral L5/S1 disc prolapse compressing the traversing S1 root. S1 supplies plantar flexion, the ankle reflex and sensation over the lateral foot and sole. Most cases settle over weeks with activity, analgesia and physiotherapy; imaging is reserved for red flags or when surgery or injection is being considered. He must know the warning symptoms of cauda equina syndrome.",
  },
  summary: {
    beginner:
      "Nerves leave the spine through small gaps between the bones. If a bulging disc or bony overgrowth pinches a nerve at its root, pain shoots down the arm or leg along that nerve's strip of skin, sometimes with numbness or weakness. Most pinched nerves settle in a few weeks. Loss of bladder or bowel control or numbness around the back passage is an emergency.",
    student:
      "Radiculopathy is dysfunction of a spinal nerve root, usually from intervertebral disc prolapse or degenerative foraminal narrowing (spondylosis); less often tumour, infection, fracture or herpes zoster. It gives radicular pain in a dermatome, with sensory loss, lower motor neurone weakness in the myotome and a reduced reflex. Lumbar: L5 (weak great toe and ankle dorsiflexion, numb dorsum of foot, no reliable reflex change) and S1 (weak plantar flexion, numb lateral foot, lost ankle jerk) are commonest; L4 affects the knee jerk. Cervical: C6 (biceps and brachioradialis reflexes, thumb) and C7 (triceps reflex, middle finger) are commonest. Diagnosis is clinical; magnetic resonance imaging (MRI) is for red flags, progressive deficit or planning intervention. Cauda equina syndrome and cervical myelopathy need emergency or urgent MRI and surgical opinion.",
    advanced:
      "Mechanical compression alone does not explain radicular pain: many asymptomatic adults have disc protrusions on MRI, and pain correlates poorly with the size of the prolapse. Nucleus pulposus material is inflammatory, and chemical radiculitis with cytokine release sensitises the dorsal root ganglion. Prolapsed discs frequently resorb spontaneously, which is the basis for conservative care. Because most muscles have multi-root supply and dermatomes overlap, deficits are partial, and a single-root lesion never produces complete paralysis or dense anaesthesia.",
  },
  normal: {
    beginner: "At each level of the spine a pair of nerves leaves through a bony gap. Each supplies a strip of skin and a group of muscles.",
    student:
      "Dorsal (sensory) and ventral (motor) roots join to form a spinal nerve in the intervertebral foramen. Each root has a dermatome, a myotome and sometimes a reflex. Cervical roots exit above their numbered vertebra (C7 root at C6/7); lumbar roots exit below theirs, so a posterolateral lumbar disc usually compresses the traversing root of the level below (L4/5 disc: L5 root). The cord ends at about L1, below which the roots form the cauda equina.",
    advanced: "The dorsal root ganglion lies in or near the foramen, is mechanically sensitive and has a permeable blood supply, making it a key generator of radicular pain.",
  },
  keyPoints: [
    "Leg pain worse than back pain, below the knee, in a dermatome: radicular.",
    "L5: weak great toe extension. S1: lost ankle jerk and weak tiptoe.",
    "C6: thumb and biceps reflex. C7: middle finger and triceps reflex.",
    "Saddle numbness, urinary retention or incontinence, bowel change or bilateral sciatica: cauda equina syndrome, emergency MRI.",
    "Upper motor neurone signs in the legs with neck pain: cervical myelopathy, not simple radiculopathy.",
    "Most resolve without surgery; do not image routinely.",
  ],
  mechanism: [
    {
      id: "degeneration",
      kind: "trigger",
      label: "Disc degeneration, loading or spondylosis",
      why: {
        beginner: "Discs dry out and weaken with age and strain, and joints grow bony spurs.",
        student: "Annular tears allow nucleus pulposus to herniate (typical in younger adults); osteophytes and facet hypertrophy narrow the foramen (older adults). Rarer causes: tumour, abscess, fracture, zoster.",
      },
      claims: ["PNS-RAD-010"],
    },
    {
      id: "compression",
      kind: "process",
      label: "Disc prolapse or foraminal narrowing compresses a nerve root",
      from: [{ id: "degeneration", verb: "leads to", type: "causes" }],
      predict: "A posterolateral L4/5 disc prolapse usually misses the L4 root. Which root does it hit, and why?",
      why: {
        beginner: "The bulge or spur presses on the nerve where it leaves the spine.",
        student: "Posterolateral lumbar prolapse compresses the traversing root (L4/5 disc: L5; L5/S1 disc: S1). Cervical foraminal stenosis compresses the exiting root.",
      },
      claims: ["PNS-RAD-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Root inflammation, oedema and ischaemia",
      from: [{ id: "compression", verb: "with leaked disc material triggers", type: "causes" }],
      why: {
        beginner: "The squeezed nerve swells and becomes irritable, firing pain signals by itself.",
        student: "Nucleus pulposus is pro-inflammatory; venous congestion and oedema sensitise the root and dorsal root ganglion, generating ectopic discharges.",
      },
      claims: ["PNS-RAD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Shooting dermatomal pain and paraesthesia",
      from: [{ id: "inflammation", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Electric pain and tingling run down the strip of skin that the nerve serves, worse on coughing or straining.",
        student: "Radicular pain radiates below the knee or into the hand, is worse with raised intraspinal pressure, and is reproduced by root tension (straight leg raise, Spurling test).",
      },
      claims: ["PNS-RAD-010"],
    },
    {
      id: "deficit",
      kind: "sign",
      label: "Myotomal weakness, dermatomal numbness and a lost reflex",
      from: [{ id: "compression", verb: "blocks conduction, causing", type: "causes" }],
      why: {
        beginner: "The muscles and reflex that depend on that root weaken.",
        student: "Lower motor neurone pattern in one root: partial weakness (multi-root supply), reduced reflex (L4 knee, S1 ankle, C5/6 biceps, C7 triceps), sensory loss in the dermatome's distal core.",
      },
      claims: ["PNS-RAD-010"],
    },
    {
      id: "mri",
      kind: "lab",
      label: "MRI shows root compression at the matching level",
      from: [{ id: "compression", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows the disc or bone pressing on the nerve, but only matters if it matches the symptoms.",
        student: "MRI is the imaging of choice. Incidental disc bulges are common, so findings must correlate with the clinical level.",
      },
      claims: ["PNS-RAD-010", "PNS-RAD-020"],
    },
    {
      id: "ces",
      kind: "complication",
      label: "Cauda equina syndrome or cervical myelopathy",
      from: [{ id: "compression", verb: "when central and large can cause", type: "risk" }],
      why: {
        beginner: "A big central bulge can crush the bundle of nerves to the bladder, bowel and genitals, or the spinal cord itself in the neck.",
        student: "Central lumbar prolapse compresses sacral roots: saddle anaesthesia, retention then overflow incontinence, reduced anal tone, bilateral leg symptoms. Central cervical compression gives upper motor neurone signs below the level.",
      },
      claims: ["PNS-RAD-010", "PNS-RAD-020"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Persistent weakness or chronic neuropathic pain",
      from: [{ id: "deficit", verb: "if compression is prolonged may become", type: "risk" }],
      why: {
        beginner: "A nerve squeezed for too long may not fully recover, leaving a weak foot or lasting pain.",
        student: "Axonal loss causes lasting foot drop or wasting; central sensitisation sustains pain after the compression resolves.",
      },
      uncertain: true,
      claims: ["PNS-RAD-010"],
    },
  ],
  mindMap: [
    { label: "Lumbar roots", items: ["L4: knee jerk, medial shin, knee extension", "L5: great toe extension, dorsum of foot", "S1: ankle jerk, plantar flexion, lateral foot"] },
    { label: "Cervical roots", items: ["C5: deltoid, lateral upper arm", "C6: biceps reflex, thumb", "C7: triceps reflex, middle finger", "C8: finger flexors, little finger"] },
    { label: "Causes", items: ["Disc prolapse", "Spondylosis", "Spinal stenosis", "Tumour or metastasis", "Epidural abscess", "Herpes zoster", "Fracture"] },
    { label: "Red flags", items: ["Saddle numbness", "Bladder or bowel change", "Bilateral or progressive deficit", "Cancer history", "Fever or intravenous drug use", "Trauma", "Night pain and weight loss"] },
    { label: "Tests at the bedside", items: ["Straight leg raise", "Femoral stretch", "Spurling test", "Perianal sensation and anal tone", "Bladder scan"] },
    { label: "Treatment", items: ["Stay active", "Analgesia", "Physiotherapy", "Epidural or root injection", "Discectomy or decompression"] },
  ],
  presentation: {
    symptoms: [
      { text: "Shooting leg pain below the knee, worse than the back pain", node: "pain", presents: ["back-pain"] },
      { text: "Neck pain radiating down one arm to specific fingers", node: "pain", presents: ["neck-pain-stiffness"] },
      { text: "Tingling or numbness in a strip of the limb", node: "pain", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Foot catching or weak grip", node: "deficit", presents: ["limb-weakness"] },
      { text: "Difficulty passing urine, incontinence or numbness when wiping", node: "ces", presents: ["urinary-symptoms", "faecal-incontinence"] },
    ],
    signs: [
      { text: "Positive straight leg raise (L5, S1) or femoral stretch test (L3, L4)", node: "pain" },
      { text: "Weak great toe extension (L5) or plantar flexion (S1)", node: "deficit" },
      { text: "Absent ankle jerk (S1), knee jerk (L4), biceps (C5/6) or triceps (C7) reflex", node: "deficit" },
      { text: "Foot drop with weak inversion and hip abduction (L5)", node: "deficit", presents: ["abnormal-gait"] },
      { text: "Reduced perianal sensation, lax anal tone, palpable bladder", node: "ces" },
    ],
    labs: [
      { text: "MRI: disc prolapse or foraminal stenosis at the clinical level", node: "mri" },
      { text: "Raised inflammatory markers if infection or malignancy", node: "degeneration" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and neurological examination including perineal sensation",
        shows: {
          beginner: "Where the pain travels and which muscles and reflexes are affected identify the pinched nerve. Asking about bladder, bowel and saddle numbness checks for the emergency.",
          student: "Localises the root and screens for red flags: cauda equina features, cancer, infection, trauma, progressive or bilateral deficit, upper motor neurone signs.",
        },
        node: "deficit",
        claims: ["PNS-RAD-020"],
      },
      { test: "Post-void bladder scan when cauda equina syndrome is possible", shows: "A large residual volume supports retention from sacral root compression.", node: "ces", claims: ["PNS-RAD-020"] },
    ],
    confirmatory: [
      { test: "MRI of the relevant spine", shows: "Emergency for suspected cauda equina syndrome; urgent for progressive deficit, myelopathy, suspected cancer or infection; otherwise only if symptoms persist and injection or surgery is being considered.", node: "mri", claims: ["PNS-RAD-004", "PNS-RAD-020"] },
      { test: "FBC, CRP or ESR and, where relevant, calcium and myeloma screen", shows: "Support infection or malignancy when red flags are present.", node: "degeneration", claims: ["PNS-RAD-020"] },
    ],
    definitive: [
      { test: "Nerve conduction studies and electromyography", shows: "Occasionally used to separate radiculopathy from peripheral nerve or plexus lesions when clinical and MRI findings disagree.", node: "deficit", claims: ["PNS-RAD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected cauda equina syndrome: emergency MRI and same-day spinal surgical referral for decompression", claims: ["PNS-RAD-002", "PNS-RAD-020"] },
      { action: "Suspected cord compression, spinal infection or metastatic disease: urgent MRI and specialist referral", claims: ["PNS-RAD-003", "PNS-RAD-020"] },
    ],
    firstLine: [
      { action: "Explain the favourable natural history; encourage normal activity and return to work; avoid bed rest", claims: ["PNS-RAD-001", "PNS-RAD-020"] },
      { action: "Simple analgesia (a non-steroidal anti-inflammatory drug if suitable) and physiotherapy with exercise; safety-net for cauda equina symptoms in writing", claims: ["PNS-RAD-001", "PNS-RAD-020"] },
    ],
    definitive: [
      { action: "Persistent severe radicular pain: refer for consideration of epidural or nerve root injection of local anaesthetic and corticosteroid", claims: ["PNS-RAD-001", "PNS-RAD-020"] },
      { action: "Persistent pain or deficit with concordant imaging: surgical decompression (lumbar discectomy; anterior cervical discectomy or foraminotomy)", claims: ["PNS-RAD-004", "PNS-RAD-020"] },
    ],
    escalation: [
      { action: "Progressive weakness, new foot drop or signs of myelopathy: urgent spinal referral", claims: ["PNS-RAD-020"] },
      { action: "Chronic radicular pain: pain service, psychological approaches and review of medicines", claims: ["PNS-RAD-020"] },
    ],
  },
  reasoning: [
    { answer: "Each spinal nerve root leaves through a foramen and supplies a dermatome, a myotome and sometimes a reflex." },
    { answer: "A prolapsed disc or bony narrowing compresses and inflames the root." },
    { answer: "Radicular pain, numbness, lower motor neurone weakness and a lost reflex in that root; a central lesion threatens the cauda equina or cord." },
    { answer: "Unilateral shooting limb pain in a dermatome, worse on coughing, with a positive root tension test." },
    { answer: "Peripheral nerve lesions (common peroneal palsy, carpal tunnel syndrome), plexopathy, hip or shoulder disease, vascular claudication, spinal stenosis, referred mechanical back pain, shingles." },
    { answer: "Saddle anaesthesia, bladder or bowel dysfunction, bilateral or progressive deficit, upper motor neurone signs, fever, cancer history, trauma." },
    { answer: "Most settle: keep active, control pain, physiotherapy. Inject or decompress those who do not, and decompress emergencies at once." },
    { answer: "Any red flag, a progressive motor deficit, or failure to improve after several weeks changes the plan from conservative care to imaging and intervention." },
  ],
  twist: {
    change: "A week later the same man has pain down both legs, cannot tell when his bladder is full and feels numb when he wipes himself.",
    consequence: "This is cauda equina syndrome from a central disc prolapse. He needs emergency MRI and urgent surgical decompression; delay risks permanent bladder, bowel and sexual dysfunction.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a posterolateral L4/5 disc prolapse usually causes an L5 rather than an L4 radiculopathy.",
      prompt: "Think about where each root leaves the canal.",
      keyPoints: ["Lumbar roots exit below their numbered vertebra", "The L4 root has already left through the foramen above the disc", "The L5 root descends across the back of the L4/5 disc", "Posterolateral prolapse hits the traversing root"],
      model: "The L4 root exits through the L4/5 foramen high up, under the L4 pedicle and above the disc. The L5 root is still inside the canal, crossing the back of the L4/5 disc on its way to the foramen below. A posterolateral prolapse therefore compresses the traversing L5 root. Only a far lateral prolapse reaches the exiting L4 root.",
      rule: "Lumbar disc: the root of the level below.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old woman has neck pain shooting down the back of her right arm to the middle finger, weak elbow extension and an absent triceps reflex. Leg tone and plantar responses are normal.",
      prompt: "Which root is affected?",
      keyPoints: ["Middle finger sensory symptoms", "Weak triceps", "Absent triceps reflex", "No long tract signs"],
      model: "A right C7 radiculopathy, usually from a C6/7 disc or foraminal stenosis. Normal legs make cord compression unlikely.",
      answerLabel: "C7 radiculopathy",
      rule: "Triceps and middle finger: C7.",
    },
    q3: {
      kind: "discrimination",
      stem: "A man has a right foot drop. Which finding points to an L5 radiculopathy rather than a common peroneal nerve palsy?",
      lead: "Choose one.",
      options: [
        { text: "Weak ankle inversion", why: "Correct. Tibialis posterior is L5 but supplied by the tibial nerve, so it is spared in a peroneal palsy." },
        { text: "Weak ankle eversion", why: "The peronei are weak in both.", errorType: "discrimination" },
        { text: "Weak great toe extension", why: "Extensor hallucis longus is weak in both.", errorType: "discrimination" },
        { text: "Numbness over the dorsum of the foot", why: "Present in both.", errorType: "discrimination" },
        { text: "An absent ankle jerk", why: "That is an S1 sign.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Test a muscle that shares the root but not the nerve: inversion and hip abduction are L5 but not peroneal.",
      rule: "Foot drop with weak inversion: L5 root.",
    },
    q4: {
      kind: "management",
      stem: "A 38-year-old has had left-sided sciatica for five days with a positive straight leg raise and a reduced ankle jerk. Power is normal and there are no bladder, bowel or perineal symptoms.",
      lead: "What is the most appropriate initial management?",
      options: [
        { text: "Advice to stay active, analgesia, physiotherapy and safety-netting", why: "Correct. Most sciatica improves over weeks and imaging does not change early management." },
        { text: "Urgent MRI of the lumbar spine", why: "No red flags; reserved for emergencies or when intervention is planned.", errorType: "sequencing" },
        { text: "Lumbar spine X-ray", why: "Does not show discs or roots and adds radiation.", errorType: "knowledge" },
        { text: "Two weeks of strict bed rest", why: "Bed rest delays recovery.", errorType: "application" },
        { text: "Immediate referral for discectomy", why: "Surgery is for persistent symptoms or emergencies.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Conservative care first, with clear instructions on cauda equina warning symptoms.",
      rule: "No red flags: stay active, no scan.",
    },
    q5: {
      kind: "investigation",
      stem: "A woman with known sciatica attends with bilateral leg pain, difficulty starting her urine stream since this morning and altered sensation around the anus.",
      lead: "Which investigation is needed and how soon?",
      options: [
        { text: "Emergency MRI of the lumbosacral spine", why: "Correct. Suspected cauda equina syndrome needs imaging without delay to allow decompression." },
        { text: "Routine outpatient MRI", why: "Delay risks permanent sphincter and sexual dysfunction.", errorType: "threshold" },
        { text: "Nerve conduction studies", why: "Do not image the compression and delay care.", errorType: "application" },
        { text: "Urine culture and review in a week", why: "Misattributes retention to infection.", errorType: "reading" },
        { text: "Lumbar spine X-ray", why: "Cannot show cauda equina compression.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "New sphincter disturbance or saddle sensory change with sciatica is a surgical emergency.",
      rule: "Saddle numbness or retention: MRI now.",
      safetyCritical: true,
    },
  },
  levels: {
    "Disc degeneration, loading or spondylosis": { beginner: "Worn discs and bony spurs in the spine" },
    "Disc prolapse or foraminal narrowing compresses a nerve root": { beginner: "A bulging disc or spur pinches a nerve at its root" },
    "Root inflammation, oedema and ischaemia": { beginner: "The pinched nerve swells and becomes irritable" },
    "Shooting dermatomal pain and paraesthesia": { beginner: "Electric pain and tingling down a strip of the limb" },
    "Myotomal weakness, dermatomal numbness and a lost reflex": { beginner: "Weak muscles, numb skin and a missing reflex" },
    "MRI shows root compression at the matching level": { beginner: "A scan shows the pinch" },
    "Cauda equina syndrome or cervical myelopathy": { beginner: "Bladder and bowel nerves or the spinal cord can be crushed" },
    "Persistent weakness or chronic neuropathic pain": { beginner: "Lasting weakness or pain" },
  },
  enquiry: {
    opening: "Scan a group of pain-free adults and many will have disc protrusions. Scan people with sciatica and the size of the prolapse says little about how much it hurts.",
    questions: [
      {
        question: "If compression causes sciatica, why do so many people with compressed-looking roots have no pain?",
        status: "emerging",
        answer: {
          beginner: "Pressure alone seems not to be enough. The soft centre of the disc irritates the nerve chemically, and it is the inflamed nerve that hurts.",
          student: "Disc abnormalities are common on MRI in asymptomatic adults. Experimental work shows nucleus pulposus applied to a root causes inflammation and pain behaviour without compression, and compression of a normal root mainly causes numbness and weakness rather than pain. Pain appears to need inflammation and sensitisation of the dorsal root ganglion as well.",
          advanced: "Cytokine-mediated radiculitis is supported by animal models and by inflammatory mediators found in herniated disc tissue, but treatments aimed at single cytokines have not shown consistent clinical benefit. Spontaneous resorption of extruded fragments, probably macrophage-driven, parallels clinical recovery in many patients but not all.",
        },
        discriminate: "If inflammation is necessary, markers of root inflammation should separate painful from painless prolapses of equal size; no validated clinical marker yet does this.",
        limits: "Much of the mechanistic evidence is from animal models; imaging studies are cross-sectional.",
        claims: ["PNS-RAD-010"],
      },
    ],
  },
  sources: [S.cksNeckRadic, S.ng234, S.ng127, S.ng59, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNS-RAD-010", text: "Root anatomy, exiting and traversing roots, dermatomes, myotomes and reflexes for C5 to C8 and L4 to S1; disc prolapse and spondylosis; inflammatory component of radicular pain; root tension signs; distinction of L5 radiculopathy from common peroneal palsy; cauda equina syndrome and cervical myelopathy features; incidental MRI findings and disc resorption. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNS-RAD-001", text: "NG59 (over 16s): exclude specific causes and think again about alternative diagnoses; consider risk stratification such as STarT Back; no routine imaging outside specialist care, and imaging in specialist care only if it would change management. Self-management advice and keep active; consider group exercise; manual therapy only with exercise; no belts, orthotics, traction, acupuncture, ultrasound, TENS or interferential. Consider oral NSAID at lowest dose for shortest time; weak opioid only for acute pain if NSAID unsuitable; no paracetamol alone; no opioids for chronic low back pain; no SSRIs, SNRIs, tricyclics, gabapentinoids or antiepileptics. Sciatica: no gabapentinoids, other antiepileptics, oral corticosteroids or benzodiazepines; no opioids for chronic sciatica. No spinal injections for low back pain; consider epidural local anaesthetic and steroid for acute severe sciatica; consider decompression if non-surgical care fails with concordant imaging; radiofrequency denervation after a positive medial branch block; no fusion outside trials, no disc replacement.", source: "nice-ng59", locator: "Recommendations 1.1.1 to 1.1.6, 1.2.1 to 1.2.12, 1.2.16 to 1.2.30, 1.3.1 to 1.3.10", review: "unreviewed" },
    { id: "PNS-RAD-002", text: "NICE NG127: refer immediately, in line with local pathways, adults with severe low back pain radiating into the leg and new-onset disturbance of bladder, bowel or sexual function, or new perineal numbness, for assessment for cauda equina syndrome.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.3", review: "unreviewed" },
    { id: "PNS-RAD-003", text: "NICE NG234: with known cancer and neurological symptoms or signs of compression, contact the MSCC coordinator immediately and treat as an oncological emergency; seek advice within 24 hours for pain suggesting spinal metastases; without known cancer, arrange urgent oncology assessment. Immobilise without delay if pain or neurology suggests instability. MRI of the whole spine as soon as possible and always within 24 hours for suspected compression, within 1 week for suspected metastases without compression; CT if MRI is contraindicated; no MRI solely to detect early compression. Dexamethasone 16 mg orally as soon as possible, then 16 mg daily awaiting definitive treatment, stopped if compression is ruled out and tapered after treatment; seek haematology advice before steroids if lymphoma or myeloma is suspected and there is no neurology; no routine steroids without neurological symptoms. Urgent radiotherapy within 24 hours for people unsuitable for surgery (single 8 Gy fraction), unless complete paraplegia for 2 weeks or more with pain controlled or a poor prognosis.", source: "nice-ng234", locator: "Recommendations 1.3.2, 1.3.3, 1.3.5, 1.4.1, 1.4.3, 1.5.2, 1.5.3, 1.5.5 to 1.5.7, 1.8.1, 1.8.2, 1.8.4, 1.8.6, 1.8.7, 1.10.4, 1.10.5", review: "unreviewed" },
    { id: "PNS-RAD-004", text: "CKS cervical radiculopathy: usually from disc herniation or spondylosis; most improve whatever the treatment (about 88% within 4 weeks without surgery). Exclude red flags; Spurling, arm squeeze and axial traction tests together raise the likelihood. X-rays and other imaging are not normally needed. Under 4 to 6 weeks without objective neurological signs: reassurance and advice, oral analgesia, consider amitriptyline, duloxetine, pregabalin or gabapentin, consider physiotherapy. Symptoms for 4 to 6 weeks or more, or objective neurological signs: refer for MRI and consideration of epidural injection or surgery. (Unlike lumbar sciatica under NG59, gabapentinoids remain an option here.)", source: "nice-cks-neck-pain-cervical-radiculopathy", locator: "Summary", review: "unreviewed" },
    { id: "PNS-RAD-020", text: "Clinical diagnosis with red flag screening; bladder scan; MRI emergently for suspected cauda equina syndrome, urgently for progressive deficit, myelopathy, infection or cancer, and otherwise only when intervention is considered; conservative care with activity, analgesia and physiotherapy; epidural or root injection; surgical decompression; safety-netting. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
