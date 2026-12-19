import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Labyrinthitis and vestibular neuritis (acute unilateral peripheral vestibular loss). Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const labyrinthitisVestibularNeuritis: TopicPage = {
  slug: "labyrinthitis-vestibular-neuritis",
  vignette: {
    text:
      "A 41-year-old delivery driver woke with the room spinning. It has not stopped for a day and a half, although it is worse when he moves his head, and he has vomited several times. He had a cold last week. His hearing is normal and there is no tinnitus. His eyes beat horizontally to the left whichever way he looks, he veers to the right when he walks but can walk unaided, and a quick turn of his head to the right makes his eyes lag and then flick back to the examiner's nose. He has no headache, double vision, slurred speech or limb weakness.",
    question: "Which features place the fault in the balance nerve rather than the brainstem or cerebellum?",
    reveal:
      "Vestibular neuritis. One balance nerve has stopped signalling, so the brain reads the unopposed signal from the healthy side as constant turning. A catch-up eye movement on the head impulse test, nystagmus that beats in one direction only, no vertical misalignment of the eyes and normal hearing all point to a peripheral cause. He needs explanation, a few days at most of an anti-sickness medicine, early movement and advice not to drive while dizzy. Had hearing fallen on that side, the picture would be labyrinthitis and the hearing loss would need urgent assessment.",
  },
  summary: {
    beginner:
      "Each inner ear sends the brain a steady balance signal. If a virus inflames the balance nerve on one side, the signals no longer match and the brain feels constant spinning with sickness for a few days. If the hearing part of the inner ear is inflamed as well, hearing drops too: that is labyrinthitis. Most people recover over weeks as the brain relearns its balance.",
    student:
      "Vestibular neuritis is acute inflammation of the vestibular nerve, usually attributed to a virus, giving sustained rotatory vertigo for days with nausea, vomiting and unsteadiness but normal hearing. Labyrinthitis involves the membranous labyrinth, so there is sensorineural hearing loss or tinnitus as well. Signs: unidirectional horizontal-torsional nystagmus beating away from the affected ear, a positive head impulse test towards it, and no skew deviation. The HINTS examination (head impulse, nystagmus, test of skew) separates this from posterior circulation stroke in a person with continuous vertigo. Treat with reassurance, a short course of a vestibular sedative such as prochlorperazine or an antihistamine, early mobilisation and vestibular rehabilitation exercises if recovery is slow. Sudden unilateral hearing loss needs urgent ear, nose and throat (ENT) assessment.",
    advanced:
      "The syndrome is a sudden asymmetry in tonic vestibular afferent firing. The superior division of the nerve is affected most often, which spares the posterior canal and saccule. Recovery depends less on the nerve healing than on central compensation in the vestibular nuclei and cerebellum, which is why prolonged sedatives and bed rest slow it. HINTS performs well only in trained hands and only in people with continuous vertigo and nystagmus; a small cerebellar or lateral medullary infarct can otherwise look identical, and early diffusion-weighted MRI can be falsely normal.",
  },
  normal: {
    beginner: "Each inner ear has motion sensors that tell the brain how the head is turning. The two sides send equal signals when the head is still, and the brain uses them to keep the eyes steady and the body upright.",
    student:
      "The semicircular canals sense angular acceleration and the utricle and saccule sense linear acceleration and gravity. Each vestibular nerve fires tonically at rest; turning the head raises firing on one side and lowers it on the other. The vestibulo-ocular reflex uses this difference to move the eyes opposite to the head so that gaze stays fixed.",
    advanced: "The vestibular nuclei integrate labyrinthine, visual and proprioceptive input under cerebellar control, and can re-weight these inputs after a unilateral loss.",
  },
  keyPoints: [
    "Continuous vertigo for days with vomiting after a viral illness: acute peripheral vestibular loss.",
    "Normal hearing: vestibular neuritis. Hearing loss or tinnitus too: labyrinthitis.",
    "Peripheral pattern: abnormal head impulse test, one-direction nystagmus, no skew.",
    "A normal head impulse test in a person with continuous vertigo is worrying: think stroke.",
    "Vestibular sedatives for a few days only; movement drives recovery.",
    "Sudden one-sided hearing loss is an ENT emergency.",
  ],
  mechanism: [
    {
      id: "virus",
      kind: "trigger",
      label: "Recent viral infection (or, rarely, spread of bacterial ear infection)",
      why: {
        beginner: "The illness often follows a cold. Much more rarely, germs spread from a middle ear infection or meningitis.",
        student: "Usually presumed viral or post-viral. Bacterial labyrinthitis complicates otitis media, cholesteatoma or meningitis and destroys hearing.",
      },
      uncertain: true,
      claims: ["ENT-LVN-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "Inflammation of the vestibular nerve, with or without the labyrinth",
      from: [{ id: "virus", verb: "is thought to trigger", type: "causes" }],
      why: {
        beginner: "The balance nerve on one side swells and stops working properly. If the inner ear itself is inflamed, the hearing part is caught up too.",
        student: "Neuritis affects the nerve alone; labyrinthitis affects the membranous labyrinth and so the cochlea as well.",
      },
      claims: ["ENT-LVN-010"],
    },
    {
      id: "asym",
      kind: "process",
      label: "Sudden loss of resting vestibular input from one side",
      from: [{ id: "inflame", verb: "silences one side, causing", type: "causes" }],
      predict: "One side falls silent while the head is still. What will the brain conclude from the healthy side's signal?",
      why: {
        beginner: "The healthy ear keeps signalling and the affected ear does not, so the brain thinks the head is turning towards the healthy side all the time.",
        student: "Unopposed tonic firing from the intact side is read as continuous rotation towards that side.",
      },
      claims: ["ENT-LVN-010"],
    },
    {
      id: "vertigo",
      kind: "symptom",
      label: "Continuous rotatory vertigo with nausea and vomiting",
      from: [{ id: "asym", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "A constant spinning feeling that lasts days, worse on moving the head, with sickness.",
        student: "Sustained for days, unlike the seconds of benign positional vertigo or the hours of Ménière disease. Vestibular connections to the vomiting centre cause the nausea.",
      },
      claims: ["ENT-LVN-010"],
    },
    {
      id: "nyst",
      kind: "sign",
      label: "Unidirectional nystagmus and a positive head impulse test",
      from: [{ id: "asym", verb: "drives the eyes, shown as", type: "reveals" }],
      why: {
        beginner: "The eyes drift towards the bad ear and flick back. If the head is turned quickly towards the bad ear the eyes cannot keep up and have to jump back to the target.",
        student: "Slow phase towards the affected ear, fast phase away; it does not change direction with gaze and is reduced by visual fixation. The corrective saccade shows a failed vestibulo-ocular reflex on that side.",
      },
      claims: ["ENT-LVN-010"],
    },
    {
      id: "hearing",
      kind: "lab",
      label: "Audiometry: normal in neuritis, sensorineural loss in labyrinthitis",
      from: [{ id: "inflame", verb: "if the cochlea is involved shows as", type: "reveals" }],
      why: {
        beginner: "A hearing test tells the two conditions apart: hearing is normal when only the nerve is affected.",
        student: "Tuning fork tests and pure tone audiometry document unilateral sensorineural loss, which changes urgency and treatment.",
      },
      claims: ["ENT-LVN-010"],
    },
    {
      id: "comp",
      kind: "compensation",
      label: "Central compensation over days to weeks",
      from: [{ id: "asym", verb: "is corrected by", type: "compensates" }],
      why: {
        beginner: "The brain gradually learns to ignore the mismatch and to rely more on the eyes and the joints. It learns by moving, not by lying still.",
        student: "The vestibular nuclei rebalance their resting activity and re-weight visual and proprioceptive input. Movement is the stimulus; sedatives blunt it.",
      },
      claims: ["ENT-LVN-010"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Persistent imbalance, later positional vertigo, or permanent hearing loss",
      from: [
        { id: "comp", verb: "if incomplete leaves", type: "risk" },
        { id: "inflame", verb: "if bacterial can cause", type: "risk" },
      ],
      why: {
        beginner: "A few people stay unsteady for months, some later get brief spinning on turning in bed, and hearing lost in labyrinthitis may not return.",
        student: "Chronic dizziness is more likely with prolonged inactivity, anxiety or sedative use. Benign paroxysmal positional vertigo may follow. Bacterial labyrinthitis can leave a dead ear.",
      },
      claims: ["ENT-LVN-010"],
    },
  ],
  mindMap: [
    { label: "Peripheral features", items: ["Abnormal head impulse test", "Nystagmus in one direction", "No skew deviation", "Can stand and walk, veering to one side"] },
    { label: "Central red flags", items: ["Normal head impulse test", "Direction-changing or vertical nystagmus", "Skew deviation", "New headache or neck pain", "Diplopia, dysarthria, limb ataxia", "Cannot stand unaided"] },
    { label: "Vertigo by duration", items: ["Seconds: benign positional vertigo", "Minutes to hours: Ménière disease, vestibular migraine", "Days: neuritis, labyrinthitis, stroke"] },
    { label: "Treatment", items: ["Explanation and reassurance", "Short course of vestibular sedative", "Early mobilisation", "Vestibular rehabilitation", "Driving and work safety advice"] },
    { label: "Hearing loss present", items: ["Labyrinthitis", "Urgent ENT assessment", "Consider Ramsay Hunt syndrome", "Consider stroke of the labyrinthine artery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden spinning that is continuous for days and worse on head movement", node: "vertigo", presents: ["vertigo", "dizziness"] },
      { text: "Nausea and vomiting", node: "vertigo", presents: ["nausea", "vomiting"] },
      { text: "Unsteadiness, veering towards the affected side", node: "asym", presents: ["unsteadiness"] },
      { text: "Hearing loss or tinnitus on one side (labyrinthitis only)", node: "hearing", presents: ["hearing-loss", "tinnitus"] },
      { text: "A recent cold or flu-like illness", node: "virus" },
    ],
    signs: [
      { text: "Horizontal-torsional nystagmus beating away from the affected ear in every direction of gaze", node: "nyst" },
      { text: "Head impulse test: a corrective saccade when the head is turned towards the affected ear", node: "nyst" },
      { text: "No skew on the alternate cover test; normal cranial nerves, limbs and coordination", node: "asym" },
      { text: "Normal eardrum; look for vesicles in the ear canal (Ramsay Hunt syndrome)", node: "inflame" },
    ],
    labs: [
      { text: "Audiometry normal in neuritis; unilateral sensorineural loss in labyrinthitis", node: "hearing" },
      { text: "Brain imaging normal (requested only when a central cause is suspected)", node: "asym" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination: timing and triggers of the vertigo, otoscopy, cranial nerves, cerebellar signs, gait, and the HINTS examination",
        shows: {
          beginner: "The diagnosis is made at the bedside. The doctor checks the eye movements, the ears and the nervous system to make sure this is the ear and not the brain.",
          student: "A peripheral HINTS pattern (abnormal head impulse, unidirectional nystagmus, no skew) in a person with continuous vertigo supports neuritis. Any central feature means the person is treated as a possible stroke.",
        },
        node: "nyst",
        claims: ["ENT-LVN-001", "ENT-LVN-020"],
      },
      { test: "Tuning fork tests (Weber and Rinne) and a bedside hearing check", shows: "New unilateral sensorineural loss points to labyrinthitis or another inner ear or vascular cause and raises the urgency.", node: "hearing", claims: ["ENT-LVN-020"] },
    ],
    confirmatory: [
      { test: "Pure tone audiometry when hearing is affected", shows: "Documents the degree of sensorineural loss.", node: "hearing", claims: ["ENT-LVN-020"] },
    ],
    definitive: [
      { test: "MRI of the brain with diffusion-weighted imaging if central features, vascular risk with an atypical picture, or no improvement", shows: "Posterior circulation infarction or another central lesion. A very early scan can be falsely normal, so the examination still counts.", node: "asym", claims: ["ENT-LVN-020"] },
      { test: "Specialist vestibular function tests (for example caloric testing) in persistent or uncertain cases", shows: "Reduced response from the affected side.", node: "asym", claims: ["ENT-LVN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exclude a central cause first: any HINTS feature of a central lesion, new neurological sign, new severe headache or inability to stand needs emergency assessment for stroke", claims: ["ENT-LVN-001", "ENT-LVN-020"] },
      { action: "Admit if vomiting prevents oral fluids or the person cannot manage safely at home; give fluids and a parenteral anti-emetic", claims: ["ENT-LVN-001"] },
    ],
    firstLine: [
      { action: "Explain the condition and its expected course: the worst is over in a few days and most people recover over several weeks", claims: ["ENT-LVN-001"] },
      { action: "A short course (a few days only) of a vestibular sedative such as prochlorperazine or an antihistamine (cyclizine, cinnarizine or promethazine) for severe nausea and vertigo", claims: ["ENT-LVN-001"] },
      { action: "Encourage normal activity as soon as possible; advise not to drive, work at height or operate machinery while dizzy", claims: ["ENT-LVN-001"] },
    ],
    definitive: [
      { action: "Vestibular rehabilitation exercises, with referral for supervised rehabilitation if symptoms persist", claims: ["ENT-LVN-020"] },
    ],
    escalation: [
      { action: "Sudden unilateral hearing loss: urgent ENT assessment, where corticosteroids are considered", claims: ["ENT-LVN-020"] },
      { action: "Refer if symptoms are not improving after about a week, persist beyond about six weeks, or the diagnosis is in doubt", claims: ["ENT-LVN-001"] },
      { action: "Suspected bacterial labyrinthitis (ear infection, cholesteatoma or meningitis with vertigo and hearing loss): emergency admission for intravenous antibiotics and ENT review", claims: ["ENT-LVN-020"] },
    ],
  },
  reasoning: [
    { answer: "The two vestibular nerves fire equally at rest; a difference between them signals head rotation and drives the eyes to keep gaze steady." },
    { answer: "Inflammation silences one vestibular nerve (neuritis), or the labyrinth including the cochlea (labyrinthitis)." },
    { answer: "The unopposed healthy side is read as constant turning: vertigo, vomiting, nystagmus and veering, until the brain compensates." },
    { answer: "Continuous vertigo for days after a viral illness, nystagmus in one direction, an abnormal head impulse test, and normal hearing unless the labyrinth is involved." },
    { answer: "Posterior circulation stroke, benign paroxysmal positional vertigo, Ménière disease, vestibular migraine, Ramsay Hunt syndrome, vestibular schwannoma, and medicines or alcohol." },
    { answer: "A normal head impulse test, direction-changing or vertical nystagmus, skew, focal neurology, new headache or neck pain, inability to stand, or sudden hearing loss." },
    { answer: "Reassure, control vomiting briefly, then get the person moving because movement is what drives central compensation." },
    { answer: "Any central sign means stroke assessment; hearing loss means urgent ENT review; slow recovery means rehabilitation and specialist referral." },
  ],
  twist: {
    change: "The same man is 72 with atrial fibrillation, his head impulse test is normal on both sides, and his nystagmus beats left on left gaze and right on right gaze.",
    consequence: "A normal head impulse test with direction-changing nystagmus in continuous vertigo is a central pattern. He is managed as a posterior circulation stroke with emergency assessment and imaging, not sent home with an anti-emetic.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why losing one vestibular nerve causes vertigo and nystagmus even when the head is still.",
      prompt: "Think about resting firing on the two sides.",
      keyPoints: ["Both nerves fire tonically at rest", "Loss of one side creates an asymmetry", "The brain reads asymmetry as rotation towards the healthy side", "Slow eye drift towards the affected ear with fast corrective phase away"],
      model: "Each vestibular nerve fires continuously at rest and the brain interprets a difference between the sides as head rotation. When one nerve stops, the unopposed healthy side signals constant turning towards itself. This is felt as vertigo, and the vestibulo-ocular reflex moves the eyes slowly towards the affected ear, with fast corrective beats away from it.",
      rule: "Unequal resting input is read as movement.",
    },
    q2: {
      kind: "recognition",
      stem: "A 36-year-old has had constant vertigo and vomiting for two days after a cold. Nystagmus beats to the right in all gaze positions, the head impulse test is abnormal to the left, there is no skew and hearing is normal.",
      prompt: "What is the diagnosis and which side is affected?",
      keyPoints: ["Continuous vertigo for days", "Peripheral HINTS pattern", "Fast phase beats away from the affected ear", "Normal hearing excludes labyrinthitis"],
      model: "Left vestibular neuritis. The nystagmus beats away from the affected ear and the head impulse test is abnormal towards it; normal hearing means the cochlea is spared.",
      answerLabel: "Left vestibular neuritis",
      rule: "Fast phase away, head impulse towards.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 68-year-old with hypertension has had continuous vertigo for six hours. He has spontaneous nystagmus.",
      lead: "Which bedside finding most suggests a stroke rather than vestibular neuritis?",
      options: [
        { text: "A normal head impulse test on both sides", why: "Correct. An intact vestibulo-ocular reflex in someone with continuous vertigo means the periphery is working, so the lesion is central." },
        { text: "A corrective saccade on turning the head to one side", why: "This is the abnormal head impulse test expected in neuritis.", errorType: "discrimination" },
        { text: "Nystagmus that beats in the same direction in all gaze positions", why: "Unidirectional nystagmus is the peripheral pattern.", errorType: "discrimination" },
        { text: "Nausea and vomiting", why: "Occurs with both and does not localise.", errorType: "reading" },
        { text: "Vertigo made worse by moving the head", why: "Head movement worsens vertigo of any cause.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "In continuous vertigo the reassuring finding is an abnormal head impulse test. A normal one, direction-changing nystagmus or skew points to the brainstem or cerebellum.",
      rule: "Normal head impulse in constant vertigo: think central.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old with vestibular neuritis is managing oral fluids at home. She has taken prochlorperazine for two days and asks to continue it for a month so she can rest in bed until it passes.",
      lead: "What is the best advice?",
      options: [
        { text: "Stop the medicine within a few days and return to normal movement as soon as possible", why: "Correct. Movement drives central compensation; prolonged sedatives and bed rest delay it." },
        { text: "Continue prochlorperazine for a month", why: "Prolonged vestibular sedation slows compensation and risks adverse effects.", errorType: "application" },
        { text: "Strict bed rest for two weeks", why: "Inactivity delays recovery.", errorType: "mechanism" },
        { text: "Start betahistine long term", why: "Betahistine is used to prevent attacks in Ménière disease, not for neuritis.", errorType: "discrimination" },
        { text: "Perform an Epley manoeuvre", why: "This treats posterior canal benign positional vertigo.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Symptomatic treatment is for the first few days only. Recovery is by central compensation, which needs movement.",
      rule: "Sedate briefly, mobilise early.",
    },
    q5: {
      kind: "management",
      stem: "A 45-year-old has two days of continuous vertigo with a peripheral examination pattern. She also reports that since onset she cannot hear the telephone with her left ear. The eardrum is normal and Weber's test lateralises to the right.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent ENT assessment", why: "Correct. Sudden unilateral sensorineural hearing loss needs urgent specialist assessment and consideration of corticosteroids." },
        { text: "Reassure and review in six weeks", why: "Appropriate for neuritis with normal hearing, not for sudden hearing loss.", errorType: "application" },
        { text: "Oral amoxicillin for otitis media", why: "The eardrum is normal and the loss is sensorineural.", errorType: "reading" },
        { text: "Ear syringing", why: "Weber lateralising away from the deaf ear means sensorineural, not wax.", errorType: "reading" },
        { text: "Routine audiology referral for a hearing aid", why: "Delay loses the window in which treatment may help.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Hearing loss with vertigo means the labyrinth is involved. Sudden sensorineural loss is treated as urgent whatever the suspected cause.",
      rule: "Sudden one-sided deafness: same-day ENT.",
    },
  },
  levels: {
    "Recent viral infection (or, rarely, spread of bacterial ear infection)": { beginner: "A recent cold, or rarely an ear infection that spreads" },
    "Inflammation of the vestibular nerve, with or without the labyrinth": { beginner: "The balance nerve or inner ear becomes inflamed" },
    "Sudden loss of resting vestibular input from one side": { beginner: "One ear stops sending its balance signal" },
    "Continuous rotatory vertigo with nausea and vomiting": { beginner: "Constant spinning and sickness" },
    "Unidirectional nystagmus and a positive head impulse test": { beginner: "The eyes flick one way and cannot keep up with a quick head turn" },
    "Audiometry: normal in neuritis, sensorineural loss in labyrinthitis": { beginner: "A hearing test tells the two apart" },
    "Central compensation over days to weeks": { beginner: "The brain relearns its balance" },
    "Persistent imbalance, later positional vertigo, or permanent hearing loss": { beginner: "Some people stay unsteady or lose hearing" },
  },
  enquiry: {
    opening: "The name says a virus inflames the nerve, yet in an individual patient that is almost never demonstrated.",
    questions: [
      {
        question: "Is vestibular neuritis really a viral infection of the nerve, and should it be treated with corticosteroids?",
        status: "debated",
        answer: {
          beginner: "Doctors think a virus is the usual cause because it often follows a cold, but this is hard to prove in a living person. Steroid tablets have been tried to calm the nerve; it is not clear that they improve how people do in the long run.",
          student: "The leading idea is reactivation of a latent neurotropic virus in the vestibular ganglion, by analogy with Bell palsy, but the evidence is indirect. Corticosteroids may speed recovery of measured canal function, while benefit for symptoms and long-term outcome is uncertain, so they are not routine in UK primary care.",
          advanced: "The preferential involvement of the superior division has been explained both by its longer, narrower bony canal (favouring swelling and entrapment) and by vascular supply, so an ischaemic cause in some patients is not excluded. Trials of corticosteroids are small and measure caloric recovery more reliably than disability, and laboratory recovery correlates poorly with how patients feel because compensation is central.",
        },
        discriminate: "Trials that randomise early corticosteroids and measure patient-reported dizziness and function at a year, not only caloric responses, would separate a real clinical benefit from a laboratory one.",
        limits: "The nerve cannot be sampled in life, so cause is inferred from timing, imaging and post-mortem studies.",
        claims: ["ENT-LVN-010"],
      },
    ],
  },
  sources: [S.cksVN, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-LVN-010", text: "Vestibular anatomy and the vestibulo-ocular reflex; tonic firing asymmetry as the cause of vertigo and nystagmus; distinction between vestibular neuritis and labyrinthitis by cochlear involvement; presumed viral cause and bacterial labyrinthitis; direction of nystagmus and the head impulse test; central compensation; outcomes including persistent dizziness and later positional vertigo; uncertainty about cause and corticosteroids. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-LVN-001", text: "Vestibular neuronitis is acute, isolated, spontaneous, prolonged peripheral vertigo, thought to be vestibular nerve inflammation, often after a viral infection; labyrinthitis is a separate diagnosis that includes hearing loss, whereas hearing is unaffected in vestibular neuronitis. Severe symptoms usually last 2 to 3 days, with gradual recovery over weeks through central compensation. Signs: unidirectional horizontal (or horizontal-torsional) nystagmus beating away from the affected ear, suppressed by fixation; the head impulse test may be positive. Differentials include BPPV, labyrinthitis, Meniere disease, and central causes (migraine, stroke, cerebellar tumour, MS). Advise resuming activity early and on driving, work and falls. Severe nausea: buccal or intramuscular prochlorperazine or intramuscular cyclizine; otherwise a short course of oral prochlorperazine, cinnarizine, cyclizine or promethazine. Admit if oral fluids cannot be tolerated. Refer with atypical or neurological symptoms, no improvement after a week, or symptoms beyond 6 weeks.", source: "nice-cks-vestibular-neuronitis", locator: "CKS Vestibular neuronitis: Summary", review: "unreviewed" },
    { id: "ENT-LVN-020", text: "HINTS examination detail and emergency assessment of central features; tuning fork tests and audiometry; MRI with diffusion-weighted imaging; vestibular testing; vestibular rehabilitation; urgent ENT and steroids for sudden hearing loss; bacterial labyrinthitis management. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
