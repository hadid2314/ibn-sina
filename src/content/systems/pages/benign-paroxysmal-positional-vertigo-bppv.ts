import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Benign paroxysmal positional vertigo. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; not yet checked against NICE or other UK guidance.
 */
export const benignParoxysmalPositionalVertigoBppv: TopicPage = {
  slug: "benign-paroxysmal-positional-vertigo-bppv",
  vignette: {
    text:
      "A 67-year-old woman says the bedroom spins violently for a few seconds whenever she rolls over to her right in bed or looks up to reach a high shelf. Each attack settles in under a minute if she keeps still, and she feels sick afterwards. Her hearing is unchanged, she has no tinnitus and she is entirely well between attacks. Neurological examination is normal.",
    question: "Why does only a change in head position set off the spinning, and which bedside test would confirm the cause?",
    reveal:
      "Benign paroxysmal positional vertigo of the right posterior semicircular canal. Loose calcium carbonate crystals in the canal move under gravity when the head changes position and falsely signal rotation. The Dix-Hallpike test reproduces the vertigo with torsional, upbeating nystagmus after a short delay. A particle repositioning (Epley) manoeuvre returns the crystals to the utricle and is usually curative.",
  },
  summary: {
    beginner:
      "The inner ear has tiny crystals that help sense gravity. If some come loose and drift into one of the balance canals, moving the head makes them roll and the brain is told, wrongly, that the head is spinning. The result is brief, intense spinning when lying down, turning over in bed or looking up. It is not dangerous and a doctor or physiotherapist can usually cure it by guiding the head through a set of positions.",
    student:
      "Benign paroxysmal positional vertigo (BPPV) is the commonest cause of vertigo. Otoconia displaced from the utricle enter a semicircular canal, most often the posterior. Attacks of rotatory vertigo last seconds (under a minute), are triggered by specific head movements (rolling in bed, lying down, looking up, bending) and come with nausea but no hearing loss, tinnitus or neurological signs. Diagnosis: the Dix-Hallpike test provokes vertigo with torsional, upbeating nystagmus that has a latency of a few seconds, lasts under a minute and fatigues on repetition. Treatment: explanation, a particle repositioning manoeuvre (Epley), Brandt-Daroff exercises at home; many cases settle over weeks, and recurrence is common. Vestibular sedatives do not treat the cause. Atypical features call for assessment of a central cause.",
    advanced:
      "Canalithiasis (free-floating debris) explains latency, brief duration and fatigability; cupulolithiasis (debris adherent to the cupula) gives persistent nystagmus while the position is held. Lateral canal disease produces horizontal nystagmus on the supine roll test and needs a different manoeuvre. Central positional nystagmus (typically pure downbeat, no latency, non-fatigable, little vertigo) mimics BPPV and reflects cerebellar or brainstem disease.",
  },
  normal: {
    beginner: "Three fluid-filled loops in each inner ear sense turning of the head, and two small sacs lined with crystals sense gravity and straight-line movement.",
    student:
      "The semicircular canals detect angular acceleration: endolymph lags behind head rotation and deflects the cupula in the ampulla. The utricle and saccule detect linear acceleration and gravity through otoconia resting on a gelatinous membrane over hair cells. Paired canals drive the vestibulo-ocular reflex.",
    advanced: "The canals are normally insensitive to gravity because the cupula has the same density as endolymph; dense debris in a canal makes it gravity-sensitive.",
  },
  keyPoints: [
    "Seconds of spinning set off by head position, well in between: BPPV.",
    "No hearing loss, tinnitus or neurological signs.",
    "Dix-Hallpike: latency, torsional upbeating nystagmus, under a minute, fatigues.",
    "Treat with a particle repositioning (Epley) manoeuvre, not long-term vestibular sedatives.",
    "Constant vertigo, new headache, neurological signs or atypical nystagmus: look for a central cause.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Age-related degeneration, head injury, earlier inner ear disease, or no clear cause",
      why: {
        beginner: "The crystals loosen with age, after a knock to the head or after an inner ear infection. Often no reason is found.",
        student: "Most cases are idiopathic and commoner in older people; secondary cases follow head trauma, vestibular neuronitis or labyrinthitis, or prolonged recumbency.",
      },
      claims: ["ENT-BPPV-010"],
    },
    {
      id: "otoconia",
      kind: "process",
      label: "Otoconia detach from the utricle",
      from: [{ id: "cause", verb: "loosens the crystals, so", type: "causes" }],
      why: {
        beginner: "Tiny chalk-like crystals break free from the gravity sensor.",
        student: "Calcium carbonate crystals leave the utricular macula and float in the endolymph.",
      },
      claims: ["ENT-BPPV-010"],
    },
    {
      id: "canal",
      kind: "process",
      label: "Debris settles in the posterior semicircular canal",
      from: [{ id: "otoconia", verb: "fall under gravity so that", type: "causes" }],
      why: {
        beginner: "The loose crystals drop into the lowest of the three balance loops.",
        student: "The posterior canal is the most dependent when upright and supine, which is why it is the most often affected.",
      },
      claims: ["ENT-BPPV-010"],
    },
    {
      id: "cupula",
      kind: "process",
      label: "Head movement shifts the debris and deflects the cupula",
      from: [{ id: "canal", verb: "means that a change of position", type: "causes" }],
      predict: "The crystals take a moment to start sinking and then come to rest. What does that predict about the timing of the vertigo?",
      why: {
        beginner: "When the head tips, the crystals roll along the loop and drag the fluid with them, as if the head were still turning.",
        student: "Moving debris creates endolymph flow that deflects the cupula after the head has stopped, giving an asymmetric signal from the two ears: a short latency, a burst lasting seconds, then silence once the debris settles.",
      },
      claims: ["ENT-BPPV-010"],
    },
    {
      id: "vertigo",
      kind: "symptom",
      label: "Brief rotatory vertigo on rolling over, lying down or looking up",
      from: [{ id: "cupula", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The brain believes the false message and the room appears to spin for a few seconds.",
        student: "Vestibular input conflicts with vision and proprioception. Attacks last under a minute; the patient is well between them.",
      },
      claims: ["ENT-BPPV-010"],
    },
    {
      id: "nystagmus",
      kind: "lab",
      label: "Positive Dix-Hallpike: delayed, torsional upbeating, fatigable nystagmus",
      from: [{ id: "cupula", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "The same false signal moves the eyes, and the examiner can watch them flick in a typical pattern.",
        student: "Posterior canal stimulation drives the vestibulo-ocular reflex: the fast phase beats upwards and twists towards the lower (affected) ear, begins after a few seconds, lasts under a minute and lessens on repeat testing.",
      },
      claims: ["ENT-BPPV-010"],
    },
    {
      id: "nausea",
      kind: "symptom",
      label: "Nausea and unsteadiness after an attack",
      from: [{ id: "vertigo", verb: "is accompanied by", type: "causes" }],
      why: "Vestibular nuclei connect to the vomiting centre and autonomic pathways. Vomiting is less usual because attacks are short.",
      claims: ["ENT-BPPV-010"],
    },
    {
      id: "falls",
      kind: "complication",
      label: "Falls, fear of movement and loss of confidence",
      from: [{ id: "vertigo", verb: "raises the risk of", type: "risk" }],
      why: {
        beginner: "A sudden spin can cause a fall, and people start avoiding movement.",
        student: "Falls and fractures in older people, anxiety, avoidance of head movement and restricted activity; recurrence is common after successful treatment.",
      },
      claims: ["ENT-BPPV-010"],
    },
  ],
  mindMap: [
    { label: "Triggers", items: ["Rolling over in bed", "Lying down or sitting up", "Looking up", "Bending forward"] },
    { label: "Typical features", items: ["Lasts seconds", "Well between attacks", "Nausea", "Normal hearing", "No neurological signs"] },
    { label: "Dix-Hallpike", items: ["Latency of a few seconds", "Torsional upbeating nystagmus", "Under a minute", "Fatigues on repeating", "Reverses on sitting up"] },
    { label: "Treatment", items: ["Explanation and reassurance", "Epley manoeuvre", "Brandt-Daroff exercises", "Falls and driving advice"] },
    { label: "Differentials", items: ["Vestibular neuronitis", "Meniere's disease", "Vestibular migraine", "Posterior circulation stroke", "Postural hypotension"] },
  ],
  presentation: {
    symptoms: [
      { text: "Spinning for seconds when turning over in bed, lying down, looking up or bending", node: "vertigo", presents: ["vertigo", "dizziness"], claims: ["ENT-BPPV-010"] },
      { text: "Nausea with attacks", node: "nausea", presents: ["nausea"] },
      { text: "Unsteadiness or a fall during an attack", node: "falls", presents: ["unsteadiness", "falls"] },
      { text: "No hearing loss, tinnitus, ear fullness, headache or limb symptoms", node: "canal" },
    ],
    signs: [
      { text: "Dix-Hallpike test provokes vertigo and torsional, upbeating nystagmus on the affected side", node: "nystagmus", claims: ["ENT-BPPV-010"] },
      { text: "Normal otoscopy, cranial nerves, cerebellar signs and gait between attacks", node: "canal" },
    ],
    labs: [
      { text: "Pure-tone audiometry normal for age (not needed in a typical case)", node: "canal" },
      { text: "Horizontal nystagmus on the supine roll test in lateral canal disease", node: "nystagmus" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and examination: ears, cranial nerves, cerebellar signs, gait, lying and standing blood pressure",
        shows: {
          beginner: "The story (seconds of spinning with head movement) is the main clue. The examination checks that nothing else is wrong.",
          student: "Typical triggers and duration with a normal neurological and ear examination. Postural hypotension causes light-headedness on standing rather than spinning on lying down or rolling.",
        },
        node: "vertigo",
        claims: ["ENT-BPPV-020"],
      },
    ],
    confirmatory: [
      {
        test: "Dix-Hallpike test",
        shows: {
          beginner: "The patient is laid back quickly with the head turned to one side. In this condition the spinning comes on and the eyes flick.",
          student: "From sitting with the head turned 45 degrees, the patient is laid back with the neck slightly extended over the end of the couch. Positive: vertigo with torsional, upbeating nystagmus after a latency, lasting under a minute and fatiguing. Take care with neck or back disease and vascular risk.",
        },
        node: "nystagmus",
        claims: ["ENT-BPPV-001"],
      },
      { test: "Supine roll test when the history is typical but the Dix-Hallpike test is negative", shows: "Horizontal nystagmus in lateral canal disease.", node: "nystagmus", claims: ["ENT-BPPV-020"] },
    ],
    definitive: [
      { test: "MRI of the brain and posterior fossa, and audiometry, only when features are atypical", shows: "Looks for a central or other inner ear cause: persistent or non-fatigable nystagmus, pure vertical nystagmus, neurological signs, hearing loss, or no response to repositioning. Not needed in typical BPPV.", node: "canal", claims: ["ENT-BPPV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exclude red flags for a central cause: constant vertigo, new severe headache, diplopia, dysarthria, limb weakness or ataxia, inability to stand, new unilateral hearing loss; arrange urgent assessment if present", claims: ["ENT-BPPV-001", "ENT-BPPV-020"] },
      { action: "Explain the condition and its benign course; advise on falls risk, getting out of bed slowly, and not driving or working at heights while symptomatic", claims: ["ENT-BPPV-020"] },
    ],
    firstLine: [
      { action: "Particle repositioning (Epley) manoeuvre for posterior canal BPPV, by a trained clinician; repeat if symptoms persist", claims: ["ENT-BPPV-001", "ENT-BPPV-020"] },
      { action: "Watchful waiting is reasonable if symptoms are mild, since many cases settle over several weeks", claims: ["ENT-BPPV-020"] },
    ],
    definitive: [
      { action: "Brandt-Daroff exercises at home when the Epley manoeuvre is unavailable, not tolerated or has not worked", claims: ["ENT-BPPV-020"] },
      { action: "Do not use vestibular sedatives (prochlorperazine, cinnarizine, betahistine) as treatment: they do not move the debris and may delay compensation", claims: ["ENT-BPPV-020"] },
    ],
    escalation: [
      { action: "Refer to ENT, audiovestibular medicine or a balance clinic if the diagnosis is uncertain, symptoms persist after repeated manoeuvres, or there are atypical signs; vestibular rehabilitation for residual imbalance", claims: ["ENT-BPPV-020"] },
      { action: "Surgery (posterior canal occlusion) is rarely needed, for intractable disabling cases", claims: ["ENT-BPPV-020"] },
    ],
  },
  reasoning: [
    { answer: "The semicircular canals sense rotation by fluid movement against the cupula; the utricle senses gravity with crystals and the canals normally ignore gravity." },
    { answer: "Crystals from the utricle enter a canal, usually the posterior, and make it respond to changes in head position." },
    { answer: "A change of position moves the debris, the cupula is deflected and the brain receives a brief false signal of rotation from one ear." },
    { answer: "Seconds of spinning on rolling over, lying down or looking up, with nausea, normal hearing and a positive Dix-Hallpike test." },
    { answer: "Vestibular neuronitis (constant for days), Meniere's disease (hours, with hearing loss and tinnitus), vestibular migraine, postural hypotension, and posterior circulation stroke or cerebellar disease." },
    { answer: "Persistent vertigo, neurological symptoms or signs, new headache, pure vertical or non-fatigable nystagmus and new hearing loss point away from BPPV and need urgent assessment." },
    { answer: "The problem is mechanical, so the treatment is mechanical: reposition the debris, support the patient until it settles, and avoid sedatives that treat nothing." },
    { answer: "A negative Dix-Hallpike test with a good history prompts a roll test for the lateral canal; failure of repeated manoeuvres or atypical nystagmus prompts imaging and specialist review." },
  ],
  twist: {
    change: "The same woman's vertigo has been continuous for two days, she cannot walk unaided, and on the Dix-Hallpike test the nystagmus beats straight downwards at once and does not fade.",
    consequence: "This is not BPPV. Continuous vertigo with gait failure and immediate, non-fatigable downbeat nystagmus suggests a cerebellar or brainstem lesion and needs urgent stroke assessment and imaging.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "During a Dix-Hallpike test the nystagmus begins a few seconds after the head reaches position, lasts about 20 seconds and is weaker when the test is repeated.",
      prompt: "Explain each of these three features from the behaviour of the debris.",
      keyPoints: ["Free-floating debris in the posterior canal", "Latency: debris takes time to start moving", "Brief: stops when debris settles at the lowest point", "Fatigue: debris disperses with repetition"],
      model: "Free debris in the posterior canal takes a moment to overcome inertia and start sinking, which gives the latency. While it moves it drags endolymph and deflects the cupula; once it reaches the lowest point the flow stops, so the burst is brief. Repetition disperses the clump, so each test moves less fluid and the response fatigues.",
      rule: "Moving crystals, moving fluid, brief false signal.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old man has attacks of vertigo lasting two to three hours with roaring tinnitus, a feeling of fullness and fluctuating hearing loss in the left ear.",
      prompt: "Is this BPPV? Give the reason.",
      keyPoints: ["Duration of hours, not seconds", "Hearing loss and tinnitus", "Aural fullness", "Suggests Meniere's disease"],
      model: "No. BPPV lasts seconds, is provoked by head position and spares hearing. Attacks lasting hours with tinnitus, fullness and fluctuating hearing loss suggest Meniere's disease.",
      answerLabel: "Meniere's disease, not BPPV",
      rule: "Seconds: BPPV. Hours with hearing symptoms: Meniere's. Days: neuronitis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 60-year-old woman has a fortnight of spinning lasting about 20 seconds each time she lies down or turns over in bed. Hearing and neurological examination are normal.",
      lead: "Which test is most likely to confirm the diagnosis?",
      options: [
        { text: "Dix-Hallpike test", why: "Correct. It provokes the characteristic vertigo and nystagmus of posterior canal BPPV." },
        { text: "MRI of the brain", why: "Reserved for atypical features suggesting a central cause.", errorType: "application" },
        { text: "Pure-tone audiometry", why: "Hearing is unaffected in BPPV; this tests for other inner ear disease.", errorType: "discrimination" },
        { text: "Romberg test", why: "Tests proprioception and is non-specific in vertigo.", errorType: "knowledge" },
        { text: "Lying and standing blood pressure", why: "Looks for postural hypotension, which gives light-headedness on standing, not spinning on lying down.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Typical positional vertigo lasting seconds with a normal examination is confirmed at the bedside by the Dix-Hallpike test.",
      rule: "Positional vertigo: do a Dix-Hallpike test.",
    },
    q4: {
      kind: "management",
      stem: "The Dix-Hallpike test is positive on the right with torsional, upbeating nystagmus that fatigues. The patient has no neck or back problems.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Epley manoeuvre", why: "Correct. Repositioning returns the debris to the utricle." },
        { text: "Regular prochlorperazine for a month", why: "Vestibular sedatives do not treat the cause and may slow compensation.", errorType: "mechanism" },
        { text: "Betahistine", why: "Used in Meniere's disease, not for canal debris.", errorType: "discrimination" },
        { text: "Oral corticosteroid", why: "No inflammatory process to treat.", errorType: "knowledge" },
        { text: "Urgent MRI of the internal acoustic meatus", why: "Nothing here suggests a retrocochlear or central lesion.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A mechanical problem with typical findings is treated with a particle repositioning manoeuvre, with exercises at home if needed.",
      rule: "Mechanical cause, mechanical cure.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 72-year-old man with diabetes and atrial fibrillation has sudden vertigo. Positional testing is performed.",
      lead: "Which finding most suggests a central cause rather than BPPV?",
      options: [
        { text: "Pure downbeat nystagmus that starts at once and does not fatigue", why: "Correct. Immediate, persistent, purely vertical nystagmus is a central pattern." },
        { text: "Nystagmus beginning after a delay of a few seconds", why: "Latency is typical of BPPV.", errorType: "discrimination" },
        { text: "Torsional, upbeating nystagmus", why: "The posterior canal pattern of BPPV.", errorType: "reading" },
        { text: "Nystagmus that lessens on repeating the test", why: "Fatigability is typical of BPPV.", errorType: "discrimination" },
        { text: "Nausea during the test", why: "Common in peripheral vertigo and not discriminating.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Peripheral positional nystagmus has latency, is brief, fatigues and follows the plane of the affected canal. Central positional nystagmus is immediate, persistent and often purely vertical.",
      rule: "No latency, no fatigue, pure vertical: think central.",
      safetyCritical: true,
    },
  },
  levels: {
    "Age-related degeneration, head injury, earlier inner ear disease, or no clear cause": { beginner: "Age, a knock to the head, or no clear reason" },
    "Otoconia detach from the utricle": { beginner: "Ear crystals come loose" },
    "Debris settles in the posterior semicircular canal": { beginner: "Crystals drop into a balance loop" },
    "Head movement shifts the debris and deflects the cupula": { beginner: "Moving the head rolls the crystals" },
    "Brief rotatory vertigo on rolling over, lying down or looking up": { beginner: "The room spins for a few seconds" },
    "Positive Dix-Hallpike: delayed, torsional upbeating, fatigable nystagmus": { beginner: "A bedside test sets off the eye flicking" },
    "Nausea and unsteadiness after an attack": { beginner: "Feeling sick and wobbly" },
    "Falls, fear of movement and loss of confidence": { beginner: "Falls and fear of moving" },
  },
  enquiry: {
    opening: "Loose crystals explain the attack neatly. Why they come loose in the first place is much less clear.",
    questions: [
      {
        question: "Why do otoconia detach in some people, and why does the condition so often come back after a successful manoeuvre?",
        status: "debated",
        answer: {
          beginner: "The crystals seem to become more fragile with age and after injury, but in most people no single reason is found. A manoeuvre moves the loose crystals; it does not stop more from breaking off later.",
          student: "Most cases are idiopathic. Age-related degeneration of the utricular macula, trauma and preceding vestibular disease are accepted associations. Links with low vitamin D, osteoporosis and migraine have been reported but their causal role is not settled. Repositioning clears debris without altering the tendency to shed more.",
          advanced: "Otoconia are calcium carbonate on a protein matrix and are thought to turn over slowly; proposed mechanisms include matrix degeneration, altered endolymph calcium handling and microvascular damage to the utricle. Whether correcting vitamin D deficiency reduces recurrence is still under study.",
        },
        discriminate: "Trials that randomise people with recurrent BPPV to correction of a proposed risk factor and count recurrences would separate cause from association.",
        limits: "Otoconia cannot be imaged in living patients, so the mechanism is inferred from temporal bone studies and clinical behaviour.",
        claims: ["ENT-BPPV-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-BPPV-010", text: "Vestibular anatomy and physiology, canalithiasis and cupulolithiasis, why the posterior canal is most affected, the timing and direction of nystagmus, associated causes, clinical features that separate BPPV from Meniere's disease, vestibular neuronitis and central vertigo, and proposed reasons for recurrence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-BPPV-001", text: "NICE NG127: for transient rotational vertigo on head movement, offer the Hallpike manoeuvre if a trained professional is available (otherwise refer locally); if BPPV is diagnosed, offer a canalith repositioning manoeuvre such as the Epley manoeuvre unless there is unstable cervical spine disease. BPPV is common after head injury or labyrinthitis. Refer immediately, via local stroke pathways, a sudden acute vestibular syndrome not explained by BPPV or postural hypotension if no one trained in the HINTS test is available. Dizziness without imbalance or focal deficit is unlikely to be serious.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.2.4 to 1.2.6", review: "unreviewed" },
    { id: "ENT-BPPV-020", text: "Diagnosis by history and the Dix-Hallpike test (supine roll test for the lateral canal); imaging and audiometry only for atypical features; red flags for a central cause; explanation, safety and driving advice; Epley manoeuvre first line with watchful waiting as an option; Brandt-Daroff exercises; vestibular sedatives not used as treatment; referral when uncertain or persistent; surgery rarely. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
