import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Dizziness (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against guidance.
 * Vertigo and unsteadiness have their own presentation pages; this page sorts the word "dizzy" into its types.
 */
export const dizziness: TopicPage = {
  slug: "dizziness",
  vignette: {
    text:
      "A 58-year-old woman says she gets 'dizzy' whenever she lies down in bed or rolls onto her right side. The room spins for about 20 seconds, then settles. It started a week ago. Between attacks she feels well, her hearing is normal and she has no headache, weakness, numbness or trouble speaking.",
    question: "What kind of dizziness is this, what is the likely cause, and what should be done first?",
    reveal:
      "Brief positional vertigo with no other symptoms: benign paroxysmal positional vertigo (BPPV), most often from debris in the posterior semicircular canal. Confirm with the Dix-Hallpike manoeuvre (vertigo with upbeating torsional nystagmus towards the lower ear) and treat with a repositioning manoeuvre such as the Epley. Vestibular sedatives do not help BPPV.",
  },
  summary: {
    beginner:
      "People use the word 'dizzy' for very different feelings: the room spinning, feeling faint, feeling unsteady on their feet, or a vague muzzy head. Each points to a different part of the body, so the first job is to find out exactly what the person means.",
    student:
      "Sort dizziness by type and timing. Vertigo (illusion of movement) is vestibular: peripheral (BPPV, vestibular neuritis or labyrinthitis, Ménière's disease) or central (posterior circulation stroke or TIA, vestibular migraine, multiple sclerosis, cerebellopontine angle tumour). Presyncope (lightheadedness, about to faint) is cardiovascular: orthostatic hypotension, medicines, arrhythmia, outflow obstruction, vasovagal. Disequilibrium (unsteady when walking) suggests neuropathy, cerebellar or multifactorial causes in older people. Non-specific dizziness may be anxiety-related or persistent postural-perceptual dizziness. In acute continuous vertigo, a central cause is suggested by new neurological signs, severe imbalance, or a HINTS examination with a normal head impulse, direction-changing nystagmus or skew deviation.",
    advanced:
      "Timing and triggers outperform the patient's description of quality. Acute continuous vertigo with no neurological signs may still be a cerebellar stroke; HINTS performed by trained examiners is more sensitive than early CT, which misses many posterior fossa infarcts, so MRI is preferred when a central cause is suspected.",
  },
  normal: {
    beginner: "Balance relies on the inner ear, eyes and feeling in the feet. Feeling steady also needs enough blood reaching the brain.",
    student:
      "The semicircular canals sense head rotation and the otoliths sense linear acceleration and gravity; signals pass via the vestibular nerve to the brainstem and cerebellum, which combine them with vision and proprioception. The vestibulo-ocular reflex keeps the eyes steady during head movement. Cerebral perfusion depends on blood pressure maintained by the baroreflex on standing.",
    advanced: "Unequal input from the two vestibular organs is interpreted as rotation, producing vertigo and nystagmus; the brain compensates over days to weeks, which is why vestibular sedatives used for long periods delay recovery.",
  },
  keyPoints: [
    "Ask what the person means by dizzy: spinning, faint, unsteady or muzzy.",
    "Brief positional vertigo: BPPV; Dix-Hallpike to diagnose, Epley to treat.",
    "Acute continuous vertigo with neurological signs, new headache, or inability to walk: suspect posterior circulation stroke.",
    "Presyncope: lying and standing blood pressure, ECG and medicine review.",
    "Hearing loss and tinnitus with episodic vertigo: Ménière's disease; unilateral hearing loss needs investigation.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Inner ear, eyes, proprioception and brain perfusion keep us steady",
      why: {
        beginner: "Several systems agree about where we are and keep blood flowing to the brain.",
        student: "Mismatch between vestibular, visual and proprioceptive input, or a fall in cerebral perfusion, is felt as dizziness.",
      },
      claims: ["NEP-DIZ-010"],
    },
    {
      id: "peripheral",
      kind: "process",
      label: "Peripheral vestibular disorder: vertigo without brain signs",
      from: [{ id: "balance", verb: "is disturbed at the inner ear or nerve in", type: "causes" }],
      why: {
        beginner: "A problem in the inner ear makes the world seem to spin.",
        student: "BPPV (seconds, positional); vestibular neuritis (continuous for days after a viral illness, hearing intact) or labyrinthitis (with hearing loss); Ménière's disease (attacks of hours with fluctuating hearing loss, tinnitus and aural fullness).",
      },
      claims: ["NEP-DIZ-010"],
    },
    {
      id: "central",
      kind: "process",
      label: "Central lesion in brainstem or cerebellum",
      from: [{ id: "balance", verb: "is disturbed centrally in", type: "causes" }],
      why: {
        beginner: "A stroke or other problem at the back of the brain can cause spinning and severe unsteadiness.",
        student: "Posterior circulation stroke or TIA, vestibular migraine, multiple sclerosis, tumour. Often with diplopia, dysarthria, dysphagia, ataxia, numbness or weakness; may be isolated.",
      },
      claims: ["NEP-DIZ-010"],
    },
    {
      id: "presyncope",
      kind: "process",
      label: "Reduced brain perfusion: presyncope",
      from: [{ id: "balance", verb: "fails when perfusion falls in", type: "causes" }],
      why: {
        beginner: "Not enough blood reaching the brain makes someone feel faint and lightheaded.",
        student: "Orthostatic hypotension (antihypertensives, diuretics, dehydration, autonomic neuropathy), arrhythmia, aortic stenosis, vasovagal reaction, anaemia.",
      },
      claims: ["NEP-DIZ-010"],
    },
    {
      id: "disequilibrium",
      kind: "process",
      label: "Disequilibrium and non-specific dizziness",
      from: [{ id: "balance", verb: "is degraded by", type: "causes" }],
      why: {
        beginner: "Weak feeling in the feet, poor eyesight or anxiety can make someone feel unsteady or woozy.",
        student: "Peripheral neuropathy, cerebellar disease, poor vision, medicines, multifactorial ageing; anxiety, hyperventilation and persistent postural-perceptual dizziness.",
      },
      claims: ["NEP-DIZ-010"],
    },
    {
      id: "bedside",
      kind: "sign",
      label: "Dix-Hallpike, HINTS and gait examination separate the causes",
      from: [
        { id: "peripheral", verb: "is confirmed by", type: "reveals" },
        { id: "central", verb: "is suggested by an abnormal", type: "reveals" },
      ],
      predict: "A patient with acute continuous vertigo has a completely normal head impulse test. Is that reassuring?",
      why: {
        beginner: "Simple bedside tests of eye movements and walking help tell inner ear problems from brain problems.",
        student: "Dix-Hallpike provokes BPPV. In acute continuous vertigo with nystagmus, HINTS: an abnormal head impulse (corrective saccade) is expected in vestibular neuritis; a normal head impulse, direction-changing nystagmus or skew deviation suggests a central cause. Inability to stand or walk unaided also suggests central.",
      },
      claims: ["NEP-DIZ-010"],
    },
    {
      id: "bp",
      kind: "lab",
      label: "Lying and standing blood pressure, ECG, FBC",
      from: [{ id: "presyncope", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood pressure checks, a heart tracing and a blood count look for causes of feeling faint.",
        student: "A significant postural fall in blood pressure confirms orthostatic hypotension; ECG for arrhythmia and conduction disease; FBC for anaemia; glucose.",
      },
      claims: ["NEP-DIZ-020"],
    },
    {
      id: "stroke",
      kind: "complication",
      label: "Missed posterior circulation stroke; falls",
      from: [
        { id: "central", verb: "if labelled 'labyrinthitis' becomes", type: "risk" },
        { id: "disequilibrium", verb: "leads to", type: "risk" },
      ],
      why: {
        beginner: "A stroke can be mistaken for an inner ear problem, and dizzy people fall.",
        student: "Cerebellar infarcts can swell and compress the brainstem and fourth ventricle. Dizziness in older people is a major falls risk.",
      },
      claims: ["NEP-DIZ-010"],
    },
  ],
  mindMap: [
    { label: "Peripheral vertigo", items: ["BPPV", "Vestibular neuritis", "Labyrinthitis", "Ménière's disease", "Medicines toxic to the ear"] },
    { label: "Central vertigo", items: ["Posterior circulation stroke or TIA", "Vestibular migraine", "Multiple sclerosis", "Cerebellopontine angle tumour"] },
    { label: "Presyncope", items: ["Orthostatic hypotension", "Antihypertensives and diuretics", "Arrhythmia", "Aortic stenosis", "Anaemia", "Hypoglycaemia"] },
    { label: "Disequilibrium and other", items: ["Peripheral neuropathy", "Poor vision", "Multifactorial in older people", "Anxiety", "Persistent postural-perceptual dizziness"] },
    { label: "Red flags", items: ["New neurological signs", "Cannot walk unaided", "Sudden severe headache or neck pain", "Abnormal HINTS", "Syncope on exertion or palpitations"] },
    { label: "Key tests", items: ["Dix-Hallpike", "HINTS", "Lying and standing blood pressure", "ECG", "MRI brain if central"] },
  ],
  presentation: {
    symptoms: [
      { text: "Spinning (vertigo), feeling faint, unsteady walking or a muzzy head", node: "balance", presents: ["vertigo", "unsteadiness"] },
      { text: "Timing: seconds with head position, hours in attacks, or continuous for days", node: "peripheral" },
      { text: "Hearing loss, tinnitus or ear fullness", node: "peripheral", presents: ["hearing-loss", "tinnitus"] },
      { text: "Double vision, slurred speech, swallowing trouble, numbness or weakness", node: "central", presents: ["diplopia", "limb-weakness"] },
      { text: "Faintness on standing, palpitations or blackouts", node: "presyncope", presents: ["blackouts-and-faints", "palpitations"] },
    ],
    signs: [
      { text: "Positive Dix-Hallpike: torsional upbeating nystagmus after a short delay", node: "bedside" },
      { text: "Normal head impulse, direction-changing nystagmus or skew deviation in continuous vertigo", node: "central" },
      { text: "Postural drop in blood pressure", node: "presyncope", presents: ["low-blood-pressure"] },
      { text: "Ataxia, inability to walk unaided", node: "central", presents: ["abnormal-gait"] },
    ],
    labs: [
      { text: "Arrhythmia or conduction block on ECG; low haemoglobin", node: "bp" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of type, timing and triggers; neurological, ear and cardiovascular examination",
        shows: {
          beginner: "What the person means by dizzy, and simple checks, point to the cause.",
          student: "Classifies dizziness and identifies red flags; Dix-Hallpike for positional symptoms; HINTS only in acute continuous vertigo with nystagmus, by a trained examiner.",
        },
        node: "bedside",
        claims: ["NEP-DIZ-001", "NEP-DIZ-020"],
      },
      { test: "Lying and standing blood pressure, ECG, capillary glucose, FBC", shows: "Orthostatic hypotension, arrhythmia, hypoglycaemia, anaemia.", node: "bp", claims: ["NEP-DIZ-020"] },
    ],
    confirmatory: [
      { test: "MRI brain (with diffusion imaging) when a central cause is suspected", shows: "Posterior circulation infarct, demyelination, tumour. CT can miss early posterior fossa infarcts.", node: "central", claims: ["NEP-DIZ-020"] },
    ],
    definitive: [
      { test: "Audiometry for hearing symptoms; MRI internal auditory meatus for unilateral sensorineural loss; ambulatory ECG for suspected arrhythmia", shows: "Ménière's disease, vestibular schwannoma, intermittent arrhythmia.", node: "peripheral", claims: ["NEP-DIZ-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute vertigo with neurological signs, new severe headache, or central HINTS findings: stroke pathway and urgent imaging", claims: ["NEP-DIZ-001", "NEP-DIZ-020"] },
      { action: "Presyncope with exertional symptoms, palpitations or abnormal ECG: cardiac assessment and monitoring", claims: ["NEP-DIZ-020"] },
    ],
    firstLine: [
      { action: "BPPV: repositioning manoeuvre (Epley for posterior canal), with home exercises; no vestibular sedatives", claims: ["NEP-DIZ-002"] },
      { action: "Vestibular neuritis: short course of a vestibular sedative or antiemetic for the first few days only, then early movement and vestibular rehabilitation", claims: ["NEP-DIZ-003", "NEP-DIZ-020"] },
      { action: "Orthostatic hypotension: review antihypertensives and diuretics, hydration, slow rising", claims: ["NEP-DIZ-020"] },
    ],
    definitive: [
      { action: "Vestibular rehabilitation for persistent symptoms; treat migraine, anxiety or arrhythmia as found", claims: ["NEP-DIZ-020"] },
    ],
    escalation: [
      { action: "ENT referral for suspected Ménière's disease or unilateral hearing loss; neurology for recurrent unexplained or central vertigo; falls service for older people", claims: ["NEP-DIZ-020"] },
    ],
  },
  reasoning: [
    { answer: "Balance combines inner ear, vision and proprioception processed by brainstem and cerebellum; feeling steady also needs cerebral perfusion." },
    { answer: "Asymmetric vestibular input, a central lesion, falling perfusion or degraded sensory input produce different kinds of dizziness." },
    { answer: "Vertigo with nystagmus and nausea, faintness, unsteadiness and falls." },
    { answer: "The type (vertigo, presyncope, disequilibrium, non-specific) and timing (seconds, hours, days, constant) define the pattern." },
    { answer: "Most likely: BPPV, vestibular neuritis, orthostatic hypotension from medicines, multifactorial dizziness. Most dangerous: posterior circulation stroke, arrhythmia, aortic stenosis, haemorrhage." },
    { answer: "Neurological symptoms or signs, inability to walk, sudden headache or neck pain, central HINTS, syncope with exertion or palpitations." },
    { answer: "Classify first; treat BPPV mechanically, neuritis briefly then rehabilitate, presyncope by its cause; image if central." },
    { answer: "Any central feature moves the patient from reassurance to the stroke pathway." },
  ],
  twist: {
    change: "The same woman has had constant spinning for six hours, cannot stand without falling, and has a normal head impulse test with nystagmus that changes direction on looking left and right.",
    consequence: "Acute continuous vertigo with a central HINTS pattern and severe imbalance suggests a cerebellar or brainstem stroke: stroke pathway and urgent MRI, not a diagnosis of labyrinthitis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a lesion of one vestibular nerve produces the sensation that the room is spinning.",
      prompt: "What does the brain normally compare?",
      keyPoints: ["Both vestibular organs fire at a resting rate", "The brain reads the difference between sides as rotation", "Loss on one side creates a false difference", "The result is vertigo and nystagmus until central compensation"],
      model: "The two vestibular organs fire tonically and the brain reads any difference between them as head rotation. When one nerve fails, the intact side appears to dominate, so the brain perceives rotation that is not happening, producing vertigo and nystagmus until central compensation rebalances the signals.",
      rule: "Vertigo = imbalance between the two ears.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old with hypertension and atrial fibrillation has sudden constant vertigo, vomiting and slurred speech. He cannot walk without help.",
      prompt: "What is the most dangerous cause and what should happen?",
      keyPoints: ["Vascular risk factors", "Acute vertigo with dysarthria and severe ataxia", "Posterior circulation stroke", "Stroke pathway and urgent brain imaging"],
      model: "Posterior circulation stroke. Refer immediately via the stroke pathway for urgent assessment and imaging; cerebellar infarcts can swell and need neurosurgical input.",
      answerLabel: "Posterior circulation stroke",
      rule: "Vertigo plus another neurological symptom: stroke until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old has had three attacks over six months of spinning lasting several hours, with roaring tinnitus, fullness and muffled hearing in the left ear during each attack.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Ménière's disease", why: "Correct. Episodic vertigo lasting hours with fluctuating hearing loss, tinnitus and aural fullness." },
        { text: "BPPV", why: "Seconds-long positional attacks without hearing symptoms.", errorType: "discrimination" },
        { text: "Vestibular neuritis", why: "Single prolonged episode lasting days, hearing preserved.", errorType: "discrimination" },
        { text: "Orthostatic hypotension", why: "Lightheadedness on standing, not vertigo with ear symptoms.", errorType: "reading" },
        { text: "Anxiety", why: "Does not explain objective hearing symptoms.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Duration of attacks and associated hearing symptoms separate the peripheral vestibular causes.",
      rule: "Seconds: BPPV. Hours with deafness: Ménière's. Days: neuritis.",
    },
    q4: {
      kind: "investigation",
      stem: "A 79-year-old feels lightheaded and 'about to pass out' when she gets up from a chair. She recently started doxazosin. No vertigo.",
      lead: "Which investigation is most useful first?",
      options: [
        { text: "Lying and standing blood pressure", why: "Correct. Presyncope on standing after an alpha-blocker suggests orthostatic hypotension." },
        { text: "Dix-Hallpike manoeuvre", why: "For positional vertigo, not presyncope.", errorType: "discrimination" },
        { text: "MRI brain", why: "No central features.", errorType: "application" },
        { text: "Audiometry", why: "No hearing symptoms.", errorType: "knowledge" },
        { text: "Caloric testing", why: "A vestibular test, not relevant here.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Classify the dizziness first: presyncope needs blood pressure, ECG and medicine review.",
      rule: "Faint on standing: measure lying and standing.",
    },
    q5: {
      kind: "management",
      stem: "A positive right-sided Dix-Hallpike test confirms BPPV in a 60-year-old.",
      lead: "What is the best first treatment?",
      options: [
        { text: "Epley manoeuvre", why: "Correct. Repositions the canal debris and often cures in one or two sessions." },
        { text: "Regular prochlorperazine for a month", why: "Vestibular sedatives do not treat BPPV and delay compensation.", errorType: "mechanism" },
        { text: "Betahistine", why: "Used in Ménière's disease, not BPPV.", errorType: "discrimination" },
        { text: "Urgent MRI brain", why: "Typical BPPV with a classic positive test does not need imaging.", errorType: "application" },
        { text: "Strict bed rest until it settles", why: "Rest delays recovery.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "BPPV is mechanical: a repositioning manoeuvre is the treatment; atypical nystagmus or failure to respond needs reassessment.",
      rule: "BPPV: move the crystals, not the drug chart.",
    },
  },
  levels: {
    "Inner ear, eyes, proprioception and brain perfusion keep us steady": { beginner: "Inner ear, eyes, feet and blood flow keep us steady" },
    "Peripheral vestibular disorder: vertigo without brain signs": { beginner: "Inner ear problem makes the room spin" },
    "Central lesion in brainstem or cerebellum": { beginner: "A problem at the back of the brain" },
    "Reduced brain perfusion: presyncope": { beginner: "Not enough blood to the brain: feeling faint" },
    "Disequilibrium and non-specific dizziness": { beginner: "Unsteady or woozy" },
    "Dix-Hallpike, HINTS and gait examination separate the causes": { beginner: "Bedside tests tell ear from brain" },
    "Lying and standing blood pressure, ECG, FBC": { beginner: "Blood pressure and heart checks" },
    "Missed posterior circulation stroke; falls": { beginner: "A missed stroke, or a fall" },
  },
  enquiry: {
    opening: "Many people who recover from vestibular neuritis go on to feel dizzy in busy supermarkets for months, even though their inner ear tests have returned to normal.",
    questions: [
      {
        question: "Why does dizziness persist in some people after the inner ear has recovered?",
        status: "emerging",
        answer: {
          beginner: "The brain may stay on high alert about balance and keep relying on the eyes, so busy scenes feel unsettling.",
          student: "Persistent postural-perceptual dizziness is thought to arise when the brain keeps a high-threat, visually dependent balance strategy after the original problem has settled. Anxiety and attention to balance appear to maintain it.",
          advanced: "Imaging studies show altered activity and connectivity in vestibular, visual and anxiety networks, but whether these are causes or consequences is not clear. Vestibular rehabilitation, cognitive behavioural therapy and some antidepressants seem to help.",
        },
        discriminate: "Measuring visual dependence and anxiety early after neuritis, and seeing whether they predict who develops persistent dizziness, would test the model.",
        limits: "Diagnostic criteria are recent and studies are mostly small.",
        claims: ["NEP-DIZ-010"],
      },
    ],
  },
  sources: [S.cksVN, S.ng127, S.cksVertigo, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-DIZ-010", text: "Vestibular, visual and proprioceptive basis of balance and the vestibulo-ocular reflex; vertigo as asymmetric vestibular input; features of BPPV, vestibular neuritis, labyrinthitis, Ménière's disease and central vertigo; presyncope and disequilibrium; HINTS interpretation and the limits of early CT; persistent postural-perceptual dizziness. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-DIZ-001", text: "Vertigo is a false sensation of movement, a symptom not a diagnosis, raising the risk of falls and anxiety; most balance problems in primary care are not true rotatory vertigo. Peripheral vertigo (commoner: BPPV, vestibular neuronitis, labyrinthitis, Meniere disease) must be separated from central vertigo (uncommon: stroke, TIA, cerebellar tumour, MS). Examine for facial asymmetry, ears, cranial nerves, cerebellar function, eyes, neuropathy and gait; Romberg, Dix-Hallpike, head impulse, Unterberger and alternate cover tests help localise. Suspect a central cause when features do not fit a peripheral cause, or with prolonged severe vertigo, new headache or recent trauma, focal neurology, central-type nystagmus, an abnormal Dix-Hallpike response, or inability to stand or walk with eyes open. Admit for worrying features; refer to confirm the diagnosis when needed.", source: "nice-cks-vertigo", locator: "Summary", review: "unreviewed" },
    { id: "NEP-DIZ-002", text: "NICE NG127: for transient rotational vertigo on head movement, offer the Hallpike manoeuvre if a trained professional is available (otherwise refer locally); if BPPV is diagnosed, offer a canalith repositioning manoeuvre such as the Epley manoeuvre unless there is unstable cervical spine disease. BPPV is common after head injury or labyrinthitis. Refer immediately, via local stroke pathways, a sudden acute vestibular syndrome not explained by BPPV or postural hypotension if no one trained in the HINTS test is available. Dizziness without imbalance or focal deficit is unlikely to be serious.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.2.4 to 1.2.6", review: "unreviewed" },
    { id: "NEP-DIZ-003", text: "Vestibular neuronitis is acute, isolated, spontaneous, prolonged peripheral vertigo, thought to be vestibular nerve inflammation, often after a viral infection; labyrinthitis is a separate diagnosis that includes hearing loss, whereas hearing is unaffected in vestibular neuronitis. Severe symptoms usually last 2 to 3 days, with gradual recovery over weeks through central compensation. Signs: unidirectional horizontal (or horizontal-torsional) nystagmus beating away from the affected ear, suppressed by fixation; the head impulse test may be positive. Differentials include BPPV, labyrinthitis, Meniere disease, and central causes (migraine, stroke, cerebellar tumour, MS). Advise resuming activity early and on driving, work and falls. Severe nausea: buccal or intramuscular prochlorperazine or intramuscular cyclizine; otherwise a short course of oral prochlorperazine, cinnarizine, cyclizine or promethazine. Admit if oral fluids cannot be tolerated. Refer with atypical or neurological symptoms, no improvement after a week, or symptoms beyond 6 weeks.", source: "nice-cks-vestibular-neuronitis", locator: "CKS Vestibular neuronitis: Summary", review: "unreviewed" },
    { id: "NEP-DIZ-020", text: "Assessment and management of dizziness: classification by type and timing, Dix-Hallpike, HINTS in acute continuous vertigo, lying and standing blood pressure, ECG, FBC, glucose, MRI for suspected central causes, audiometry and internal auditory meatus imaging; stroke pathway for central features; Epley manoeuvre without vestibular sedatives for BPPV; short-term sedatives then rehabilitation for neuritis; medicine review for orthostatic hypotension; referral routes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
