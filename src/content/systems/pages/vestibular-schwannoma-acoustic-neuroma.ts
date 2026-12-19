import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vestibular schwannoma (acoustic neuroma) in adults. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching and have not been checked against NICE or other UK guidance.
 */
export const vestibularSchwannomaAcousticNeuroma: TopicPage = {
  slug: "vestibular-schwannoma-acoustic-neuroma",
  vignette: {
    text:
      "A 52-year-old teacher has noticed over two years that she can no longer use the telephone with her left ear and that there is a constant high-pitched ringing on that side. She feels slightly unsteady walking in the dark but has never had spinning attacks. Her ear canals and eardrums look normal. With a tuning fork, air conduction is better than bone conduction in both ears and the sound from the fork on her forehead is heard in the right ear. Her left corneal reflex is reduced.",
    question: "The growth arises from a balance nerve, so why is her main complaint hearing loss and not vertigo?",
    reveal:
      "A left vestibular schwannoma. The tumour grows so slowly that the brain adjusts to the gradual loss of balance input from one side, so there is little vertigo. Meanwhile the hearing nerve, which runs beside it in a narrow bony canal, is squeezed. A reduced corneal reflex shows the tumour has reached the trigeminal nerve. She needs audiometry and an MRI of the internal auditory meatus, then referral to a skull base team.",
  },
  summary: {
    beginner:
      "A vestibular schwannoma is a slow-growing, non-cancerous lump on the nerve that carries balance signals from the inner ear to the brain. The hearing nerve runs right next to it, so the first signs are usually gradual hearing loss and ringing in one ear. It does not spread, but if it becomes large it can press on nearby nerves and the brain. Many are simply watched with scans; others are treated with focused radiotherapy or surgery.",
    student:
      "Vestibular schwannoma (acoustic neuroma) is a benign Schwann cell tumour of the vestibular division of cranial nerve VIII, arising in the internal auditory meatus and growing into the cerebellopontine angle. Most are sporadic and unilateral; bilateral tumours indicate NF2-related schwannomatosis (neurofibromatosis type 2). Presents with unilateral or asymmetric sensorineural hearing loss, unilateral tinnitus and mild imbalance; large tumours cause facial numbness and loss of the corneal reflex (V), later facial weakness (VII), cerebellar signs and hydrocephalus. Audiometry confirms asymmetric sensorineural loss; MRI of the internal auditory meatus and cerebellopontine angle is diagnostic. Options: surveillance with serial MRI, stereotactic radiosurgery or microsurgery, chosen by size, growth, hearing and preference.",
    advanced:
      "The tumour results from loss of function of the NF2 gene product merlin in Schwann cells, as a somatic event in sporadic tumours and a germline one in NF2-related schwannomatosis. Hearing loss does not track tumour size closely, and proposed mechanisms beyond compression include impaired cochlear blood supply and effects on the inner ear fluids. The facial nerve, although stretched over the tumour capsule, is resistant to slow compression, so facial weakness before treatment is uncommon and should prompt thought about other diagnoses.",
  },
  normal: {
    beginner: "Each inner ear sends two sets of signals to the brain along a short shared cable: one for hearing and one for balance. The nerve that moves the face runs through the same narrow bony tunnel.",
    student:
      "The cochlear and vestibular divisions of cranial nerve VIII and the facial nerve (VII) pass through the internal auditory meatus to the brainstem at the cerebellopontine angle, with the trigeminal nerve (V) above and the lower cranial nerves below. The labyrinthine artery travels with them.",
    advanced: "Central vestibular compensation recalibrates brainstem and cerebellar circuits after unilateral loss, most effectively when the loss is gradual.",
  },
  keyPoints: [
    "Unilateral or asymmetric sensorineural hearing loss or unilateral tinnitus needs audiometry and consideration of MRI.",
    "Vertigo is uncommon; mild imbalance is usual.",
    "Reduced corneal reflex is an early sign of extension to the trigeminal nerve.",
    "Bilateral tumours: NF2-related schwannomatosis.",
    "MRI of the internal auditory meatus is the diagnostic test.",
  ],
  mechanism: [
    {
      id: "nf2",
      kind: "trigger",
      label: "Loss of NF2 (merlin) function in a Schwann cell",
      why: {
        beginner: "A gene that normally keeps the nerve's insulating cells from multiplying stops working in one cell.",
        student: "Merlin is a tumour suppressor. Both copies are lost by chance in sporadic tumours; in NF2-related schwannomatosis one faulty copy is inherited or arises early, so tumours are bilateral and present younger.",
      },
      claims: ["NEU-VS-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Benign schwannoma grows on the vestibular nerve in the internal auditory meatus",
      from: [{ id: "nf2", verb: "allows slow proliferation, so a", type: "causes" }],
      why: {
        beginner: "A smooth lump slowly enlarges on the balance nerve inside its bony tunnel.",
        student: "An encapsulated tumour that displaces rather than invades. Growth is typically slow and some do not grow at all.",
      },
      claims: ["NEU-VS-010"],
    },
    {
      id: "cochlear",
      kind: "symptom",
      label: "Unilateral sensorineural hearing loss and tinnitus",
      from: [{ id: "tumour", verb: "compresses the cochlear nerve and its blood supply, causing", type: "causes" }],
      why: {
        beginner: "The hearing nerve is squashed in the tunnel, so hearing fades and the ear rings on that side.",
        student: "Progressive, often high-frequency loss with poor speech discrimination out of proportion to the pure-tone loss. Occasionally the loss is sudden.",
      },
      claims: ["NEU-VS-010"],
    },
    {
      id: "compensation",
      kind: "compensation",
      label: "Central compensation hides the vestibular loss",
      from: [{ id: "tumour", verb: "destroys vestibular input so gradually that", type: "compensates" }],
      predict: "Sudden loss of one balance organ causes violent vertigo. What would you expect if the same loss took years?",
      why: {
        beginner: "The brain has years to adjust to losing balance signals from one side, so there is no spinning, only slight unsteadiness.",
        student: "Gradual unilateral deafferentation is compensated by the brainstem and cerebellum using the other ear, vision and proprioception; imbalance shows mainly in the dark or on uneven ground.",
      },
      claims: ["NEU-VS-010"],
    },
    {
      id: "audiogram",
      kind: "lab",
      label: "Audiogram: asymmetric sensorineural loss",
      from: [{ id: "cochlear", verb: "is measured by", type: "reveals" }],
      why: "Pure-tone audiometry shows air and bone conduction thresholds raised together on one side, with no air-bone gap. Asymmetry between the ears is the trigger for imaging.",
      claims: ["NEU-VS-010", "NEU-VS-020"],
    },
    {
      id: "angle",
      kind: "process",
      label: "Extension into the cerebellopontine angle",
      from: [{ id: "tumour", verb: "over years grows out of the meatus, giving", type: "causes" }],
      why: {
        beginner: "The lump grows out of the tunnel into the space beside the brainstem.",
        student: "In the angle it meets the trigeminal nerve above, the lower cranial nerves below, and the cerebellum and brainstem medially.",
      },
      claims: ["NEU-VS-010"],
    },
    {
      id: "trigeminal",
      kind: "sign",
      label: "Reduced corneal reflex and facial numbness; late facial weakness",
      from: [{ id: "angle", verb: "presses on cranial nerves V and VII, causing", type: "causes" }],
      why: {
        beginner: "Pressure on the nearby face nerves dulls the blink reflex and feeling in the face.",
        student: "Trigeminal involvement comes before facial weakness, because the motor facial nerve tolerates slow stretching.",
      },
      claims: ["NEU-VS-010"],
    },
    {
      id: "brainstem",
      kind: "complication",
      label: "Cerebellar signs, brainstem compression and hydrocephalus",
      from: [{ id: "angle", verb: "if large compresses the cerebellum and fourth ventricle, causing", type: "risk" }],
      why: {
        beginner: "A very large lump squeezes the balance centre of the brain and can block the flow of brain fluid.",
        student: "Ipsilateral ataxia, then obstruction of CSF flow with headache, vomiting and papilloedema. This is now uncommon because tumours are found earlier.",
      },
      claims: ["NEU-VS-010"],
    },
  ],
  mindMap: [
    { label: "Symptoms", items: ["Unilateral hearing loss", "Unilateral tinnitus", "Imbalance", "Facial numbness", "Headache (large tumour)"] },
    { label: "Signs", items: ["Rinne positive, Weber to the good ear", "Reduced corneal reflex", "Nystagmus or ataxia", "Facial weakness (late)"] },
    { label: "Differentials", items: ["Meniere's disease", "Presbycusis", "Noise-induced loss", "Meningioma of the cerebellopontine angle", "Sudden sensorineural hearing loss", "Multiple sclerosis"] },
    { label: "Genetics", items: ["Sporadic: unilateral", "NF2-related schwannomatosis: bilateral, younger", "Merlin tumour suppressor"] },
    { label: "Treatment", items: ["Watch with serial MRI", "Stereotactic radiosurgery", "Microsurgery", "Hearing and balance rehabilitation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual hearing loss in one ear, often noticed on the telephone", node: "cochlear", presents: ["hearing-loss"] },
      { text: "Ringing or hissing in one ear", node: "cochlear", presents: ["tinnitus"] },
      { text: "Mild unsteadiness; true spinning vertigo is uncommon", node: "compensation", presents: ["unsteadiness", "dizziness", "vertigo"] },
      { text: "Numbness or tingling of one side of the face", node: "trigeminal", presents: ["altered-sensation-numbness-and-tingling", "facial-pain"] },
      { text: "Headache, vomiting or clumsiness with a large tumour", node: "brainstem", presents: ["headache"] },
    ],
    signs: [
      { text: "Normal eardrum; Rinne positive on both sides with Weber heard in the better ear", node: "cochlear" },
      { text: "Reduced or absent corneal reflex on the affected side", node: "trigeminal" },
      { text: "Facial weakness (late)", node: "trigeminal", presents: ["facial-weakness"] },
      { text: "Ataxia or nystagmus", node: "brainstem", presents: ["abnormal-gait"] },
    ],
    labs: [
      { text: "Pure-tone audiogram: asymmetric sensorineural hearing loss", node: "audiogram" },
      { text: "MRI: enhancing mass in the internal auditory meatus or cerebellopontine angle", node: "tumour" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Otoscopy, tuning fork tests and cranial nerve examination including the corneal reflex",
        shows: {
          beginner: "Shows the ear canal and drum are normal, that the problem is in the nerve side of hearing, and whether nearby nerves are affected.",
          student: "A normal drum with a sensorineural pattern (Rinne positive, Weber lateralising away from the affected ear); signs of V, VII or cerebellar involvement suggest a larger tumour.",
        },
        node: "cochlear",
        claims: ["NEU-VS-020"],
      },
    ],
    confirmatory: [
      { test: "Pure-tone audiometry with speech discrimination", shows: "Confirms and measures asymmetric sensorineural loss, which is the usual reason to request imaging.", node: "audiogram", claims: ["NEU-VS-020"] },
    ],
    definitive: [
      { test: "MRI of the internal auditory meatus and cerebellopontine angle", shows: "The tumour, its size and its relation to the brainstem. Contrast-enhanced CT is a less sensitive alternative when MRI is not possible.", node: "tumour", claims: ["NEU-VS-020"] },
      { test: "Genetic assessment when tumours are bilateral, the person is young or there is a family history", shows: "NF2-related schwannomatosis, with implications for surveillance and relatives.", node: "nf2", claims: ["NEU-VS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden hearing loss in one ear, or signs of raised intracranial pressure: urgent ENT or neurosurgical assessment, without waiting for routine audiology", claims: ["NEU-VS-001", "NEU-VS-020"] },
    ],
    firstLine: [
      { action: "Refer unilateral or asymmetric sensorineural hearing loss, or persistent unilateral tinnitus, to ENT or audiovestibular medicine for audiometry and MRI", claims: ["NEU-VS-001", "NEU-VS-020"] },
      { action: "Once diagnosed, management is planned by a skull base multidisciplinary team", claims: ["NEU-VS-020"] },
    ],
    definitive: [
      { action: "Small tumour, especially in an older person: active surveillance with interval MRI and audiometry", claims: ["NEU-VS-020"] },
      { action: "Growing or small-to-medium tumour: stereotactic radiosurgery to stop growth", claims: ["NEU-VS-020"] },
      { action: "Large tumour or brainstem compression: microsurgical removal, with counselling about risks to hearing and the facial nerve", claims: ["NEU-VS-020"] },
      { action: "Rehabilitation: hearing aids suited to single-sided deafness, tinnitus support, vestibular physiotherapy, and eye protection if the face is weak", claims: ["NEU-VS-020"] },
    ],
    escalation: [
      { action: "Hydrocephalus: urgent neurosurgical CSF diversion and tumour surgery", claims: ["NEU-VS-020"] },
      { action: "NF2-related schwannomatosis: care in a specialist service, with screening of relatives", claims: ["NEU-VS-020"] },
    ],
  },
  reasoning: [
    { answer: "Hearing and balance nerves share a narrow bony canal with the facial nerve on the way to the brainstem." },
    { answer: "A benign Schwann cell tumour grows slowly on the vestibular nerve within that canal." },
    { answer: "The cochlear nerve is compressed first; vestibular loss is compensated; later the tumour reaches V, VII, the cerebellum and CSF pathways." },
    { answer: "One-sided hearing loss and tinnitus with a normal eardrum, mild imbalance and sometimes a reduced corneal reflex." },
    { answer: "Meniere's disease, age-related or noise-induced loss, sudden idiopathic hearing loss, meningioma, labyrinthitis, multiple sclerosis." },
    { answer: "Sudden hearing loss, facial numbness or weakness, ataxia, and headache with vomiting." },
    { answer: "Confirm sensorineural asymmetry, image the nerve, then match watchful waiting, radiosurgery or surgery to size, growth and the person's priorities." },
    { answer: "Tumour size and growth rate, remaining hearing, age and fitness, bilateral disease and brainstem compression." },
  ],
  twist: {
    change: "The patient is 19, has hearing loss in both ears and has had cataracts since childhood; MRI shows a tumour on each side.",
    consequence: "Bilateral vestibular schwannomas mean NF2-related schwannomatosis. Management shifts to preserving hearing for as long as possible in a specialist service, looking for other tumours (meningiomas, spinal schwannomas) and offering genetic testing to relatives.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a vestibular schwannoma usually causes imbalance but rarely severe vertigo.",
      prompt: "Compare slow and sudden loss of one vestibular input.",
      keyPoints: ["Vertigo arises from sudden asymmetry between the two vestibular inputs", "The tumour removes input gradually", "Brainstem and cerebellum recalibrate (central compensation)", "Residual unsteadiness when vision or proprioception is reduced"],
      model: "Vertigo is produced when the brain receives suddenly unequal signals from the two labyrinths. A schwannoma reduces input from one side over years, giving central circuits time to recalibrate using the other ear, vision and joint position sense. The asymmetry is never sudden, so the person notices only mild imbalance, mostly in the dark.",
      rule: "Slow loss is compensated; sudden loss spins.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with right-sided hearing loss has Rinne's test positive in both ears and Weber's test heard in the left ear.",
      prompt: "What type of hearing loss is this and on which side?",
      keyPoints: ["Rinne positive: air conduction better than bone", "So no conductive loss", "Weber lateralises to the better cochlea in sensorineural loss", "Right sensorineural loss"],
      model: "Right-sided sensorineural hearing loss. A positive Rinne's test excludes significant conductive loss, and in sensorineural loss Weber's test is heard in the better ear. This pattern in one ear with a normal drum needs audiometry and MRI.",
      answerLabel: "Right sensorineural hearing loss",
      rule: "Weber away from the bad ear: sensorineural.",
    },
    q3: {
      kind: "investigation",
      stem: "Audiometry in a 48-year-old with left-sided tinnitus shows a sensorineural loss on the left that is markedly worse than the right.",
      lead: "Which investigation is most appropriate?",
      options: [
        { text: "MRI of the internal auditory meatus", why: "Correct. It is the test that shows or excludes a vestibular schwannoma." },
        { text: "Tympanometry", why: "Assesses the middle ear, which is not the problem in sensorineural loss.", errorType: "mechanism" },
        { text: "Repeat audiometry in 12 months", why: "Unexplained asymmetry should be imaged, not watched.", errorType: "sequencing" },
        { text: "Skull radiograph", why: "Cannot show a small tumour.", errorType: "knowledge" },
        { text: "Caloric testing", why: "May show reduced vestibular function but does not give a diagnosis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Asymmetric sensorineural hearing loss or unilateral tinnitus with no other explanation is the indication for MRI.",
      rule: "One-sided nerve deafness: MRI.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 40-year-old has attacks of spinning vertigo lasting a few hours, with a feeling of fullness, roaring tinnitus and hearing that drops in the left ear during attacks and partly recovers between them.",
      lead: "Which diagnosis fits best?",
      options: [
        { text: "Meniere's disease", why: "Correct. Episodic vertigo lasting hours with fluctuating hearing loss, tinnitus and aural fullness." },
        { text: "Vestibular schwannoma", why: "Hearing loss is progressive and vertigo attacks are unusual.", errorType: "discrimination" },
        { text: "Benign paroxysmal positional vertigo", why: "Vertigo lasts seconds, is provoked by head position and does not affect hearing.", errorType: "discrimination" },
        { text: "Vestibular neuronitis", why: "A single prolonged episode over days without hearing loss.", errorType: "reading" },
        { text: "Otosclerosis", why: "Conductive hearing loss without vertigo attacks.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Because unilateral cochlear symptoms overlap, MRI is often still done to exclude a schwannoma.",
      rule: "Hours of vertigo with fluctuating hearing: Meniere's.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with a known 3 cm left vestibular schwannoma is examined. The tumour has extended upwards in the cerebellopontine angle.",
      lead: "Which new sign is most likely?",
      options: [
        { text: "Loss of the left corneal reflex", why: "Correct. The trigeminal nerve lies above the tumour and carries the afferent limb of the reflex." },
        { text: "Left-sided tongue deviation", why: "Hypoglossal involvement is far from this site.", errorType: "knowledge" },
        { text: "Left ptosis with a small pupil", why: "Horner syndrome reflects the sympathetic pathway, not the cerebellopontine angle.", errorType: "mechanism" },
        { text: "Right-sided facial numbness", why: "Cranial nerve signs are on the same side as the tumour.", errorType: "reading" },
        { text: "Bitemporal hemianopia", why: "A sign of chiasmal compression from a pituitary mass.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Upward growth meets V, downward growth meets IX and X, medial growth meets the cerebellum and brainstem.",
      rule: "Above the tumour sits the trigeminal nerve.",
    },
  },
  levels: {
    "Loss of NF2 (merlin) function in a Schwann cell": { beginner: "A growth-control gene fails in one nerve cell" },
    "Benign schwannoma grows on the vestibular nerve in the internal auditory meatus": { beginner: "A slow lump grows on the balance nerve" },
    "Unilateral sensorineural hearing loss and tinnitus": { beginner: "Hearing fades and rings in one ear" },
    "Central compensation hides the vestibular loss": { beginner: "The brain adjusts, so there is little dizziness" },
    "Audiogram: asymmetric sensorineural loss": { beginner: "A hearing test shows one ear is worse" },
    "Extension into the cerebellopontine angle": { beginner: "The lump grows out beside the brainstem" },
    "Reduced corneal reflex and facial numbness; late facial weakness": { beginner: "Numb face and a weaker blink reflex" },
    "Cerebellar signs, brainstem compression and hydrocephalus": { beginner: "Clumsiness and pressure on the brain" },
  },
  enquiry: {
    opening: "Two people with tumours of the same size can have very different hearing, which pure squeezing of the nerve does not explain.",
    questions: [
      {
        question: "How does a vestibular schwannoma cause deafness?",
        status: "emerging",
        answer: {
          beginner: "The simplest idea is that the lump squashes the hearing nerve next to it. That is part of it, but small tumours sometimes cause marked deafness and large ones little, so the tumour probably also harms the inner ear itself, perhaps through its blood supply or substances it releases.",
          student: "Compression of the cochlear nerve in the rigid meatus is the classic explanation. Poor correlation between size and hearing, and occasional sudden loss, suggest additional mechanisms such as compromise of the labyrinthine artery and changes in the inner ear.",
          advanced: "Proposed contributors include altered protein content of inner ear fluid, loss of cochlear hair cells and neurones seen in temporal bone studies, and secreted factors from the tumour. Their relative importance is not established, which limits attempts to predict or protect hearing.",
        },
        discriminate: "If compression were the whole story, hearing would track intracanalicular tumour volume and recover after decompression; cochlear damage on imaging or histology in ears with small tumours points to an inner ear mechanism.",
        limits: "Evidence comes mainly from small imaging and post-mortem series, and mechanisms may differ between people.",
        claims: ["NEU-VS-010"],
      },
    ],
  },
  sources: [S.cksHearingLoss, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-VS-010", text: "Anatomy of the internal auditory meatus and cerebellopontine angle, Schwann cell origin and the NF2 (merlin) tumour suppressor, central vestibular compensation, the order of cranial nerve involvement, interpretation of Rinne and Weber tests, mass effects of large tumours, and proposed mechanisms of hearing loss. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-VS-001", text: "Adult hearing loss is conductive or sensorineural; sudden means developing within 72 hours; ageing and noise are the commonest causes; complications include isolation, depression, dementia and falls. Assess history (ototoxic drugs, family history), otoscopy, cranial nerves, cerebellar signs and the head and neck, with tuning fork tests. Immediate ENT or emergency referral: sudden loss within the past 30 days not explained by outer or middle ear causes, unilateral loss with focal neurology, loss with head or neck injury, or a possibly serious infection. Urgent ENT: sudden loss over 30 days ago or rapidly progressive. Suspected cancer pathway for a possible head or neck malignancy. Routine ENT: unilateral or asymmetric gradual loss, fluctuating loss without URTI, hyperacusis, troublesome or pulsatile tinnitus, recurrent vertigo, or loss not due to age. Routine audiology for other sensorineural loss. Manage wax and infection in primary care.", source: "nice-cks-hearing-loss-in-adults", locator: "Summary", review: "unreviewed" },
    { id: "NEU-VS-020", text: "Referral of unilateral or asymmetric sensorineural hearing loss and unilateral tinnitus for audiometry and MRI of the internal auditory meatus; urgent assessment of sudden hearing loss or raised intracranial pressure; skull base multidisciplinary management with surveillance, stereotactic radiosurgery or microsurgery; rehabilitation; genetic assessment and specialist care for NF2-related schwannomatosis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
