import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Tinnitus: how loss of auditory input and central gain produce a phantom sound, the conductive, sensorineural,
 * vascular and retrocochlear causes, and which features need urgent assessment. Teaching draft, not clinically
 * reviewed. Investigation and management points come from general UK teaching and have not yet been checked against UK
 * guidance.
 */
export const tinnitus: TopicPage = {
  slug: "tinnitus",
  vignette: {
    text:
      "A 54-year-old woman has noticed a constant hissing in her left ear for eight months. Over the same period she has found it harder to hear on the telephone with that ear. She has no vertigo, ear pain or discharge and has not been exposed to loud noise. Both ear canals and drums look normal. Weber's test lateralises to the right, and Rinne's test is positive (air conduction better than bone) on both sides.",
    question: "What is the likely cause of her tinnitus, and what should be done first?",
    reveal:
      "Unilateral tinnitus with an asymmetric sensorineural hearing loss on the left: the tuning fork tests show the left cochlea or nerve is weaker (Weber goes to the better right ear, Rinne is positive). Most such cases have no serious cause, but a vestibular schwannoma (acoustic neuroma) on the left vestibulocochlear nerve must be excluded. The first steps are formal pure-tone audiometry and referral to ENT or audiovestibular medicine, with MRI of the internal acoustic meatus if the asymmetry is confirmed. Meanwhile she should be offered an explanation that tinnitus is common and usually manageable.",
  },
  summary: {
    beginner:
      "Tinnitus is hearing a sound, such as ringing, buzzing or hissing, that has no outside source. It is very common and usually goes with some hearing loss, often from age or loud noise. When the ear sends the brain less sound, the brain turns up its own volume and produces the noise. A few types need checking quickly: tinnitus in one ear only, tinnitus that beats in time with the pulse, or tinnitus with sudden hearing loss or other nerve problems.",
    student:
      "Subjective tinnitus is usually linked to hearing loss: presbycusis, noise-induced loss, Ménière's disease, ototoxic drugs (aminoglycosides, loop diuretics, high-dose aspirin, platinum chemotherapy), or conductive loss from wax, otitis media with effusion or otosclerosis. Reduced cochlear input increases spontaneous activity and gain in the central auditory pathway. Red flags: unilateral tinnitus with asymmetric sensorineural hearing loss (vestibular schwannoma), pulsatile tinnitus (vascular causes such as dural arteriovenous fistula, carotid disease, glomus tumour, idiopathic intracranial hypertension), sudden sensorineural hearing loss, focal neurology, and severe distress or suicidal thoughts. Assess with otoscopy, tuning forks and audiometry; manage with explanation, hearing aids, sound therapy and psychological therapies such as cognitive behavioural therapy (CBT).",
    advanced:
      "Not everyone with hearing loss has tinnitus, and not everyone with tinnitus has a measurable loss on a standard audiogram, so peripheral deafferentation is necessary but not sufficient. Attention, emotional and limbic networks appear to determine whether the sound becomes intrusive, which is why distress correlates poorly with loudness and why psychological therapy helps distress even when the percept persists.",
  },
  normal: {
    beginner: "The inner ear turns sound into nerve signals, and the brain adjusts how loud it hears things, rather like a volume knob.",
    student:
      "Inner hair cells transduce sound into auditory nerve activity; outer hair cells amplify cochlear vibration. Central auditory nuclei and cortex adapt their gain to the level of input. Sound conducted through the canal, drum and ossicles normally exceeds bone conduction (positive Rinne).",
    advanced: "Homeostatic plasticity keeps average firing rates stable: when input falls, inhibition decreases and neural synchrony increases, which is one leading model for the tinnitus percept.",
  },
  keyPoints: [
    "Most tinnitus goes with hearing loss; examine the ears and test hearing.",
    "Unilateral tinnitus with asymmetric sensorineural loss: audiometry and MRI of the internal acoustic meatus.",
    "Pulsatile tinnitus: look for a vascular cause or raised intracranial pressure.",
    "Sudden sensorineural hearing loss: same-day ENT; early treatment matters.",
    "Ask about distress, sleep and mood; suicidal thoughts need immediate assessment.",
  ],
  mechanism: [
    {
      id: "gain",
      kind: "trigger",
      label: "Cochlea encodes sound and the brain sets auditory gain",
      why: {
        beginner: "The inner ear sends sound signals to the brain, which turns its volume up or down to match.",
        student: "Hair cells drive auditory nerve firing; the central pathway adjusts gain according to input. Reduced input shifts the balance of excitation and inhibition.",
      },
      claims: ["ENP-TNT-010"],
    },
    {
      id: "snhl",
      kind: "process",
      label: "Hair cell or nerve damage reduces input (sensorineural loss)",
      from: [{ id: "gain", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "Ageing, loud noise or some medicines damage the inner ear so it sends the brain fewer signals.",
        student: "Presbycusis and noise damage affect high frequencies first; ototoxic drugs, Ménière's disease and sudden sensorineural loss also reduce cochlear output.",
      },
      claims: ["ENP-TNT-010"],
    },
    {
      id: "central",
      kind: "process",
      label: "Central auditory pathways turn up gain and generate a phantom sound",
      from: [{ id: "snhl", verb: "leads to", type: "causes" }],
      predict: "Why might a hearing aid reduce tinnitus even though it does nothing to the tinnitus signal itself?",
      why: {
        beginner: "With less sound coming in, the brain turns its volume up so far that it hears its own background noise.",
        student: "Reduced input lowers inhibition and raises spontaneous and synchronous firing in the auditory brainstem and cortex; the pitch often matches the frequency of hearing loss.",
      },
      claims: ["ENP-TNT-010"],
    },
    {
      id: "conductive",
      kind: "process",
      label: "Blocked sound conduction (wax, effusion, otosclerosis)",
      from: [{ id: "gain", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "Something blocking the ear canal or stiffening the middle ear stops sound getting in.",
        student: "Wax, otitis media with effusion and otosclerosis reduce air-conducted input and make internal body sounds more noticeable; tinnitus often improves when the conductive loss is treated.",
      },
      claims: ["ENP-TNT-010"],
    },
    {
      id: "vascular",
      kind: "process",
      label: "Turbulent blood flow near the ear (pulsatile tinnitus)",
      from: [{ id: "gain", verb: "is bypassed when", type: "causes" }],
      why: {
        beginner: "Blood rushing through a narrowed or abnormal vessel near the ear can be heard as a whooshing in time with the heartbeat.",
        student: "Dural arteriovenous fistula, carotid stenosis or dissection, glomus tumours, venous sinus stenosis in idiopathic intracranial hypertension, and high-output states (anaemia, thyrotoxicosis) cause pulse-synchronous sound.",
      },
      claims: ["ENP-TNT-010"],
    },
    {
      id: "schwannoma",
      kind: "process",
      label: "Tumour on the vestibulocochlear nerve (vestibular schwannoma)",
      from: [{ id: "gain", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "A slow-growing, non-cancerous lump on the hearing nerve can cause hearing loss and ringing in one ear.",
        student: "A benign Schwann cell tumour in the internal acoustic meatus or cerebellopontine angle causes unilateral sensorineural loss and tinnitus; larger tumours affect balance, facial sensation (V) and rarely facial movement (VII). Bilateral tumours suggest neurofibromatosis type 2.",
      },
      claims: ["ENP-TNT-010"],
    },
    {
      id: "audiogram",
      kind: "lab",
      label: "Audiogram shows the type and symmetry of hearing loss",
      from: [
        { id: "snhl", verb: "is shown by", type: "reveals" },
        { id: "conductive", verb: "is shown by", type: "reveals" },
        { id: "schwannoma", verb: "is suggested by", type: "reveals" },
      ],
      why: {
        beginner: "A hearing test shows which ear is affected and whether the problem is in the canal and middle ear or the inner ear and nerve.",
        student: "Pure-tone audiometry: a gap between air and bone conduction means conductive loss; matched loss means sensorineural. Bilateral high-frequency loss suggests presbycusis or noise; an asymmetric sensorineural loss needs MRI of the internal acoustic meatus.",
      },
      claims: ["ENP-TNT-020"],
    },
    {
      id: "pulsatile",
      kind: "sign",
      label: "Pulse-synchronous whooshing, sometimes with an audible bruit",
      from: [{ id: "vascular", verb: "is heard as", type: "reveals" }],
      why: {
        beginner: "The noise beats in time with the pulse, and sometimes a doctor can hear it too with a stethoscope.",
        student: "Objective tinnitus may be audible over the ear, mastoid or neck; a red mass behind the drum suggests a glomus tumour; headache and papilloedema suggest idiopathic intracranial hypertension.",
      },
      claims: ["ENP-TNT-010"],
    },
    {
      id: "distress",
      kind: "complication",
      label: "Distress, insomnia, anxiety and depression",
      from: [{ id: "central", verb: "can cause", type: "risk" }],
      why: "Attention and emotional networks can lock onto the sound, causing poor sleep, poor concentration, anxiety and depression; a minority have suicidal thoughts. Distress relates more to these networks than to loudness.",
      claims: ["ENP-TNT-010"],
    },
  ],
  mindMap: [
    { label: "Sensorineural", items: ["Presbycusis", "Noise-induced hearing loss", "Ototoxic drugs", "Ménière's disease", "Sudden sensorineural hearing loss"] },
    { label: "Conductive", items: ["Impacted wax", "Otitis media with effusion", "Otosclerosis", "Perforation or chronic otitis media"] },
    { label: "Retrocochlear and central", items: ["Vestibular schwannoma", "Multiple sclerosis", "Brainstem stroke (rare)"] },
    { label: "Pulsatile", items: ["Dural arteriovenous fistula", "Carotid stenosis or dissection", "Glomus tumour", "Idiopathic intracranial hypertension", "Anaemia or thyrotoxicosis"] },
    { label: "Red flags", items: ["Unilateral with asymmetric hearing loss", "Pulsatile", "Sudden hearing loss", "Focal neurology or facial weakness", "Severe distress or suicidal thoughts"] },
    { label: "Key tests", items: ["Otoscopy and tuning forks", "Pure-tone audiometry", "MRI internal acoustic meatus", "CT or MR angiography for pulsatile tinnitus", "Full blood count and thyroid function"] },
  ],
  presentation: {
    symptoms: [
      { text: "Constant high-pitched ringing in both ears with gradual hearing difficulty", node: "snhl", presents: ["hearing-loss"] },
      { text: "Tinnitus with episodes of rotatory vertigo, fluctuating hearing loss and aural fullness", node: "snhl", presents: ["vertigo"] },
      { text: "Muffled hearing and tinnitus after a cold or with wax", node: "conductive", presents: ["hearing-loss"] },
      { text: "Whooshing in time with the heartbeat, perhaps with headache or visual blurring", node: "pulsatile", presents: ["headache", "vision-change-loss-acute-and-gradual"] },
      { text: "Tinnitus in one ear with unsteadiness or facial numbness", node: "schwannoma", presents: ["unsteadiness", "altered-sensation-numbness-and-tingling"] },
      { text: "Poor sleep, anxiety, low mood or thoughts of ending life because of the noise", node: "distress", presents: ["sleep-problems", "feeling-anxious", "suicidal-thoughts"] },
    ],
    signs: [
      { text: "Wax, effusion or perforation on otoscopy", node: "conductive" },
      { text: "Weber lateralises to the better ear with positive Rinne bilaterally (sensorineural loss)", node: "snhl" },
      { text: "Bruit over the ear, mastoid or neck; red mass behind the drum", node: "pulsatile" },
      { text: "Reduced corneal reflex or facial sensation on the affected side", node: "schwannoma" },
    ],
    labs: [
      { text: "Asymmetric or bilateral sensorineural, or conductive, loss on audiometry", node: "audiogram", claims: ["ENP-TNT-020"] },
      { text: "Lesion in the internal acoustic meatus on MRI", node: "schwannoma", claims: ["ENP-TNT-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (one or both ears, pulsatile, onset, noise and drug exposure, distress) and examination with otoscopy, tuning forks and cranial nerves",
        shows: {
          beginner: "Finds out what kind of tinnitus it is and whether there is a simple cause such as wax.",
          student: "Separates conductive from sensorineural loss, finds pulsatile or unilateral features and focal neurology, and screens for distress and suicidal thoughts.",
        },
        node: "gain",
        claims: ["ENP-TNT-020"],
      },
      { test: "Pure-tone audiometry (and tympanometry when conductive loss is suspected)", shows: "Type, degree and symmetry of hearing loss; middle ear function.", node: "audiogram", claims: ["ENP-TNT-001"] },
    ],
    confirmatory: [
      { test: "MRI of the internal auditory meati for non-pulsatile tinnitus with neurological, otological or head and neck features (consider it for unilateral or asymmetric tinnitus alone; no imaging for symmetrical tinnitus without such features)", shows: "Vestibular schwannoma or other cerebellopontine angle lesion.", node: "schwannoma", claims: ["ENP-TNT-001"] },
      { test: "Full blood count and thyroid function in pulsatile tinnitus", shows: "Anaemia or thyrotoxicosis causing a high-output state.", node: "vascular", claims: ["ENP-TNT-020"] },
    ],
    definitive: [
      { test: "CT or MR angiography and venography, or catheter angiography, for pulsatile tinnitus", shows: "Dural fistula, carotid disease, venous sinus stenosis, glomus tumour.", node: "pulsatile", claims: ["ENP-TNT-001", "ENP-TNT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "High risk of suicide: refer immediately to the crisis mental health team and keep the person safe while waiting", claims: ["ENP-TNT-001"] },
      { action: "Sudden sensorineural hearing loss with tinnitus: same-day ENT assessment, as early corticosteroid treatment may help; tinnitus with acute focal neurology: stroke pathway", claims: ["ENP-TNT-001", "ENP-TNT-020"] },
    ],
    firstLine: [
      { action: "Explain that tinnitus is common, usually not dangerous and often becomes less intrusive; remove wax; review ototoxic medicines; advise hearing protection", claims: ["ENP-TNT-001", "ENP-TNT-020"] },
      { action: "Amplification if hearing loss affects communication (not without hearing loss); ask about sleep; stepped psychological therapy for persisting distress (digital CBT, then group therapy, then individual CBT); do not offer betahistine", claims: ["ENP-TNT-001"] },
    ],
    definitive: [
      { action: "Vestibular schwannoma: monitoring with serial MRI, stereotactic radiosurgery or microsurgery depending on size and growth; vascular causes: specialist neurovascular treatment", claims: ["ENP-TNT-020"] },
    ],
    escalation: [
      { action: "Refer to ENT or audiovestibular medicine for unilateral or pulsatile tinnitus, asymmetric hearing loss, or tinnitus causing significant distress despite first-line care; urgent referral for pulsatile tinnitus with papilloedema or neurological signs", claims: ["ENP-TNT-001"] },
    ],
  },
  reasoning: [
    { answer: "The cochlea converts sound into nerve signals and the central auditory pathway adjusts its gain to the input it receives." },
    { answer: "Loss of input from sensorineural or conductive hearing loss raises central gain and spontaneous activity; vascular turbulence can create a real sound near the ear." },
    { answer: "The phantom sound can become intrusive, disturbing sleep, concentration and mood; underlying causes such as schwannoma or vascular lesions carry their own risks." },
    { answer: "Ringing, hissing or buzzing in one or both ears; pulsatile or not; with hearing loss, vertigo, fullness, headache or neurological symptoms." },
    { answer: "Most likely: presbycusis, noise-induced loss, wax. Others: Ménière's disease, ototoxic drugs, otosclerosis. Dangerous: vestibular schwannoma, dural fistula, carotid disease, idiopathic intracranial hypertension, sudden sensorineural loss." },
    { answer: "Unilateral with asymmetric loss, pulsatile, sudden hearing loss, focal neurology, papilloedema, and severe distress or suicidal thoughts." },
    { answer: "Find and treat the cause, test hearing, image when red flags are present, and manage the percept and distress with explanation, hearing aids, sound therapy and CBT." },
    { answer: "Asymmetry on audiometry triggers MRI; pulsatility triggers vascular imaging; sudden loss triggers same-day ENT; suicidal thoughts trigger urgent mental health care." },
  ],
  twist: {
    change: "The patient is instead a 28-year-old woman with a body mass index of 38 kg/m² who has a whooshing noise in both ears in time with her pulse, daily headaches worse on lying down and brief episodes of visual greying.",
    consequence: "Idiopathic intracranial hypertension becomes likely. She needs fundoscopy for papilloedema, urgent assessment including neuroimaging with venography and lumbar puncture pressure measurement, and protection of her vision.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how damage to cochlear hair cells can lead to a person hearing a constant ringing sound.",
      prompt: "What does the central auditory system do when its input falls?",
      keyPoints: ["Hair cell loss reduces auditory nerve input", "Central pathways increase gain", "Inhibition decreases", "Spontaneous and synchronous firing increases", "Perceived as sound, often at the pitch of the hearing loss"],
      model: "When hair cells are damaged, the auditory nerve carries less activity. Central auditory neurones compensate by increasing gain and reducing inhibition, so their spontaneous activity rises and becomes synchronised. The brain interprets this activity as sound, often at the frequency where hearing was lost.",
      rule: "Less in, more gain: a phantom sound.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old man has a pulsing whoosh in his right ear in time with his heartbeat for three months. A bruit is audible behind the right ear.",
      prompt: "What category of cause is most important to exclude, and how?",
      keyPoints: ["Pulse-synchronous tinnitus", "Objective bruit", "Vascular cause such as dural arteriovenous fistula or carotid disease", "Needs vascular imaging", "Specialist referral"],
      model: "A vascular cause, such as a dural arteriovenous fistula, carotid stenosis or dissection, or a glomus tumour. He needs CT or MR angiography and venography, with referral to ENT or neurovascular specialists.",
      answerLabel: "Vascular cause of pulsatile tinnitus",
      rule: "Tinnitus with a pulse: image the vessels.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old woman has episodes lasting several hours of rotatory vertigo, roaring tinnitus and fullness in the right ear, with fluctuating low-frequency hearing loss on that side.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Ménière's disease", why: "Correct. Episodic vertigo lasting hours with fluctuating low-frequency loss, tinnitus and fullness." },
        { text: "Vestibular schwannoma", why: "Usually gradual unilateral loss without discrete hour-long vertigo attacks.", errorType: "discrimination" },
        { text: "Benign paroxysmal positional vertigo", why: "Brief positional vertigo, no hearing symptoms.", errorType: "discrimination" },
        { text: "Presbycusis", why: "Bilateral, gradual, high-frequency loss without vertigo.", errorType: "knowledge" },
        { text: "Otosclerosis", why: "Conductive loss, usually without episodic vertigo.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The triad of episodic vertigo, fluctuating low-frequency hearing loss and tinnitus with fullness points to Ménière's disease.",
      rule: "Hours of spinning plus roaring and fullness: Ménière's.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old man has had tinnitus in the right ear for a year. Audiometry shows sensorineural hearing loss in the right ear with normal hearing on the left.",
      lead: "What is the most appropriate next investigation?",
      options: [
        { text: "MRI of the internal acoustic meatus", why: "Correct. Unilateral tinnitus with asymmetric sensorineural loss needs exclusion of vestibular schwannoma." },
        { text: "CT head without contrast", why: "Insensitive for small lesions in the internal acoustic meatus.", errorType: "knowledge" },
        { text: "Tympanometry only", why: "Assesses middle ear function; the loss is sensorineural.", errorType: "reading" },
        { text: "Carotid Doppler ultrasound", why: "For pulsatile tinnitus, which he does not have.", errorType: "discrimination" },
        { text: "No further tests; reassure", why: "Asymmetry is a red flag.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Asymmetric sensorineural loss with unilateral tinnitus warrants MRI to exclude a cerebellopontine angle lesion.",
      rule: "One-sided nerve deafness: MRI the IAM.",
    },
    q5: {
      kind: "management",
      stem: "A 68-year-old woman has bilateral constant tinnitus with bilateral high-frequency sensorineural hearing loss on audiometry. Examination is otherwise normal. The noise bothers her at night but she is not depressed.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Explanation, hearing aids and sound enrichment, with psychological support if distress persists", why: "Correct. Treating hearing loss and reducing the contrast with silence helps most people." },
        { text: "MRI of the internal acoustic meatus", why: "Symmetrical loss without red flags does not need imaging.", errorType: "threshold" },
        { text: "Betahistine", why: "Not an effective treatment for tinnitus.", errorType: "knowledge" },
        { text: "Benzodiazepine at night long term", why: "Risks dependence and falls without treating the cause.", errorType: "application" },
        { text: "Same-day ENT referral", why: "No red flags.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "For age-related loss with tinnitus, amplification, sound enrichment and explanation are first line.",
      rule: "Treat the hearing, ease the noise.",
    },
  },
  levels: {
    "Cochlea encodes sound and the brain sets auditory gain": { beginner: "The ear and brain's volume knob" },
    "Hair cell or nerve damage reduces input (sensorineural loss)": { beginner: "Inner ear sends fewer signals" },
    "Central auditory pathways turn up gain and generate a phantom sound": { beginner: "The brain turns the volume up" },
    "Blocked sound conduction (wax, effusion, otosclerosis)": { beginner: "Sound can't get in" },
    "Turbulent blood flow near the ear (pulsatile tinnitus)": { beginner: "Hearing blood flow" },
    "Tumour on the vestibulocochlear nerve (vestibular schwannoma)": { beginner: "Lump on the hearing nerve" },
    "Audiogram shows the type and symmetry of hearing loss": { beginner: "Hearing test" },
    "Pulse-synchronous whooshing, sometimes with an audible bruit": { beginner: "Whooshing with the heartbeat" },
    "Distress, insomnia, anxiety and depression": { beginner: "Poor sleep and low mood" },
  },
  enquiry: {
    opening: "Two people with the same hearing loss and the same loudness of tinnitus can have entirely different lives: one barely notices it, the other cannot sleep.",
    questions: [
      {
        question: "Why does tinnitus become distressing for some people and not others?",
        status: "emerging",
        answer: {
          beginner: "How much tinnitus bothers someone depends less on how loud it is and more on how the brain's alarm and attention systems react to it.",
          student: "Imaging studies link bothersome tinnitus to activity in attention, salience and limbic networks; anxiety, poor sleep and catastrophic beliefs about the sound increase distress, which is why CBT can reduce distress even when the sound continues.",
          advanced: "Whether network differences cause distress or result from it is unresolved, and studies are small with variable methods; models that combine auditory gain with top-down prediction are being tested.",
        },
        discriminate: "Do network measures taken before tinnitus begins (for example after noise exposure) predict who later finds it distressing?",
        limits: "Most studies are cross-sectional, small and heterogeneous in how tinnitus and distress are measured.",
        claims: ["ENP-TNT-010"],
      },
    ],
  },
  sources: [S.ng155, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-TNT-010", text: "Cochlear transduction and central auditory gain; mechanisms of tinnitus in sensorineural and conductive hearing loss; ototoxic drugs; Ménière's disease; vascular causes of pulsatile tinnitus including dural fistula, carotid disease, glomus tumour, idiopathic intracranial hypertension and high-output states; vestibular schwannoma and neurofibromatosis type 2; tuning fork interpretation; distress networks and psychological consequences. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-TNT-001", text: "Reassure at first contact that tinnitus is common, may resolve and is rarely linked to other physical problems apart from hearing loss. Refer immediately: high suicide risk (crisis team), sudden significant neurological signs, acute uncontrolled vestibular symptoms or suspected stroke. Within 24 hours: sudden hearing loss (over 3 days or less) in the past 30 days. Within 2 weeks: distress despite first support, or sudden loss over 30 days ago or rapidly worsening loss over 4 to 90 days. Refer by local pathway for bothersome tinnitus despite support, persistent objective tinnitus or unilateral or asymmetric hearing loss; consider for persistent pulsatile or unilateral tinnitus. Offer audiological assessment; consider tympanometry for suspected conductive causes; no psychoacoustic tests. MRI of the internal auditory meati for non-pulsatile tinnitus with neurological, otological or head and neck features; consider it for unilateral or asymmetric tinnitus alone; no imaging for symmetrical tinnitus without features. Offer imaging for pulsatile tinnitus (MR angiogram or MRI of head, neck, temporal bone and IAM; CT temporal bone if a bony or middle-ear lesion is suspected). Amplification for hearing loss affecting communication, not without hearing loss; stepped psychological therapy (digital CBT, group therapies, individual CBT); do not offer betahistine.", source: "nice-ng155", locator: "NG155 1.1.3, 1.2.1 to 1.2.7, 1.3.5, 1.4.1 to 1.4.9, 1.5.1 to 1.5.5", review: "unreviewed" },
    { id: "ENP-TNT-020", text: "Otoscopy, tuning forks and cranial nerve examination; blood count and thyroid function in pulsatile tinnitus; catheter angiography; wax removal, medicine review and hearing protection; corticosteroids for sudden sensorineural loss; vestibular schwannoma and vascular cause treatment. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
