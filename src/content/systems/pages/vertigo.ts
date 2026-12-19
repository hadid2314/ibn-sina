import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vertigo: how asymmetric vestibular input creates a false sense of movement, the peripheral causes (benign paroxysmal
 * positional vertigo, vestibular neuritis and labyrinthitis, Ménière's disease) and the central ones (posterior
 * circulation stroke, vestibular migraine), and how timing, triggers and bedside tests separate them. Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const vertigo: TopicPage = {
  slug: "vertigo",
  vignette: {
    text:
      "A 67-year-old man with hypertension and atrial fibrillation, not anticoagulated, woke this morning with constant severe spinning, vomiting and difficulty walking. He has no hearing loss or tinnitus. He cannot walk without falling to the left. There is horizontal nystagmus that beats to the right on right gaze and to the left on left gaze. The head impulse test shows no corrective saccade in either direction. Limb power and sensation are normal.",
    question: "What is the most likely cause, and what should be done first?",
    reveal:
      "A posterior circulation (cerebellar or brainstem) stroke, not vestibular neuritis. In a patient with continuous acute vertigo, the HINTS examination points to a central cause: a normal head impulse test, direction-changing nystagmus and severe truncal ataxia. Atrial fibrillation without anticoagulation adds an embolic source. He needs urgent referral on the stroke pathway with MRI including diffusion-weighted imaging (CT is insensitive in the posterior fossa) and close monitoring, because a swollen cerebellar infarct can compress the brainstem and block cerebrospinal fluid flow.",
  },
  summary: {
    beginner:
      "Vertigo is the feeling that you or the room is spinning or moving when it is not. It usually comes from the balance organs in the inner ear, for example when tiny crystals move into the wrong place, or when a virus inflames the balance nerve. Sometimes it comes from the brain, for example a stroke at the back of the brain, which needs emergency treatment. How long the spinning lasts, what brings it on and a few bedside tests help tell these apart.",
    student:
      "Vertigo is an illusion of motion from asymmetric vestibular input. Classify by timing and trigger. Brief positional episodes (seconds to a minute): benign paroxysmal positional vertigo (BPPV), confirmed by the Dix–Hallpike test and treated with the Epley manoeuvre. Spontaneous episodes lasting minutes to hours with fluctuating hearing loss, tinnitus and fullness: Ménière's disease; with headache or photophobia: vestibular migraine; brief with focal neurology: transient ischaemic attack (TIA). Acute continuous vertigo over days: vestibular neuritis (no hearing loss), labyrinthitis (with hearing loss), or posterior circulation stroke. In the acute vestibular syndrome, HINTS (Head Impulse, Nystagmus, Test of Skew) separates peripheral from central causes and is more sensitive than early CT.",
    advanced:
      "HINTS performs well only in patients with continuous vertigo and nystagmus, and in trained hands; applied to episodic or positional dizziness it misleads. A normal head impulse is the worrying finding in acute continuous vertigo because the peripheral reflex is intact, implying a central cause. Isolated vertigo without other neurology can still be a stroke, especially in the anterior inferior cerebellar artery territory, which can also cause hearing loss and mimic labyrinthitis.",
  },
  normal: {
    beginner: "Each inner ear has a balance organ that sends a steady signal to the brain; when both sides match, the brain knows you are still.",
    student:
      "The semicircular canals sense rotation and the otolith organs (utricle and saccule) sense linear acceleration and gravity. At rest both vestibular nerves fire at a matched tonic rate; head turning increases firing on one side and decreases it on the other. The vestibulo-ocular reflex keeps the eyes stable on a target during head movement.",
    advanced: "The cerebellum and brainstem integrate vestibular, visual and proprioceptive input and recalibrate after a peripheral loss (central compensation), which is why vestibular rehabilitation works and vestibular suppressants given for too long delay recovery.",
  },
  keyPoints: [
    "Timing and trigger first: seconds and positional (BPPV), hours with hearing symptoms (Ménière's), days and continuous (neuritis or stroke).",
    "Dix–Hallpike confirms posterior canal BPPV; Epley manoeuvre treats it.",
    "Acute continuous vertigo: HINTS. Normal head impulse, direction-changing nystagmus or skew deviation means central until proved otherwise.",
    "Vertigo with new headache, neck pain, focal neurology or inability to walk: stroke pathway and MRI.",
    "Use vestibular suppressants only briefly; vestibular rehabilitation aids recovery.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Matched input from both vestibular organs signals stillness",
      why: {
        beginner: "The balance organs on both sides send equal signals when you are still; if one side changes, the brain thinks you are moving.",
        student: "Asymmetry in vestibular nerve firing is interpreted as rotation, producing vertigo, nystagmus (slow drift towards the weaker side, fast correction away), nausea and postural imbalance.",
      },
      claims: ["ENP-VRT-010"],
    },
    {
      id: "bppv",
      kind: "process",
      label: "Loose otoconia move in a semicircular canal with head position (BPPV)",
      from: [{ id: "balance", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "Tiny crystals come loose in the inner ear and roll around a balance tube when you move your head, briefly triggering spinning.",
        student: "Otoconia displaced from the utricle, usually into the posterior canal, move with gravity during head movements, deflecting the cupula. Common after head injury, in older people and after inner ear illness.",
      },
      claims: ["ENP-VRT-010"],
    },
    {
      id: "neuritis",
      kind: "process",
      label: "Inflamed vestibular nerve or labyrinth on one side (neuritis, labyrinthitis)",
      from: [{ id: "balance", verb: "is disrupted when", type: "causes" }],
      predict: "Why does the head impulse test show a corrective saccade in vestibular neuritis but not in a cerebellar stroke?",
      why: {
        beginner: "A virus inflames the balance nerve on one side, so the two sides suddenly stop matching and the room spins for days.",
        student: "Presumed viral inflammation causes acute unilateral loss of vestibular function: continuous vertigo for days, unidirectional horizontal nystagmus and an abnormal head impulse towards the affected side. Labyrinthitis also involves the cochlea, causing hearing loss.",
      },
      claims: ["ENP-VRT-010"],
    },
    {
      id: "menieres",
      kind: "process",
      label: "Excess endolymph distends the inner ear (Ménière's disease)",
      from: [{ id: "balance", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "Fluid builds up inside the inner ear, causing attacks of spinning with deafness, ringing and fullness in one ear.",
        student: "Endolymphatic hydrops causes episodes lasting from about twenty minutes to hours of vertigo with fluctuating low-frequency sensorineural loss, tinnitus and aural fullness; hearing worsens over years.",
      },
      claims: ["ENP-VRT-010"],
    },
    {
      id: "central",
      kind: "process",
      label: "Brainstem or cerebellar lesion disrupts central vestibular pathways",
      from: [{ id: "balance", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "A stroke or other problem in the back of the brain disturbs the brain's balance centres.",
        student: "Posterior circulation ischaemia or haemorrhage, demyelination (multiple sclerosis), vestibular migraine and posterior fossa tumours cause vertigo, often with ataxia, diplopia, dysarthria, dysphagia or other brainstem signs.",
      },
      claims: ["ENP-VRT-010"],
    },
    {
      id: "hallpike",
      kind: "sign",
      label: "Positive Dix–Hallpike: delayed, brief torsional nystagmus",
      from: [{ id: "bppv", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Lying the person back quickly with the head turned brings on the spinning and a flicking of the eyes for a short time.",
        student: "After a short latency, upbeating torsional nystagmus towards the lower ear lasting under a minute, fatiguing on repetition, confirms posterior canal BPPV.",
      },
      claims: ["ENP-VRT-010"],
    },
    {
      id: "hints",
      kind: "sign",
      label: "HINTS: abnormal head impulse means peripheral; normal impulse, changing nystagmus or skew means central",
      from: [
        { id: "neuritis", verb: "is separated by", type: "reveals" },
        { id: "central", verb: "is separated by", type: "reveals" },
      ],
      why: {
        beginner: "Three quick eye tests at the bedside show whether continuous spinning is from the inner ear or the brain.",
        student: "Peripheral pattern: corrective saccade on head impulse, unidirectional horizontal nystagmus, no skew. Central pattern (any one): normal head impulse, direction-changing or vertical nystagmus, or vertical skew deviation. Severe truncal ataxia also suggests a central cause.",
      },
      claims: ["ENP-VRT-010", "ENP-VRT-020"],
    },
    {
      id: "audio",
      kind: "lab",
      label: "Audiogram shows fluctuating low-frequency sensorineural loss",
      from: [{ id: "menieres", verb: "is supported by", type: "reveals" }],
      why: {
        beginner: "A hearing test shows loss of low-pitched sounds in the affected ear, which comes and goes.",
        student: "Low-frequency sensorineural loss documented around attacks supports Ménière's disease; asymmetric loss also prompts MRI to exclude a cerebellopontine angle lesion.",
      },
      claims: ["ENP-VRT-020"],
    },
    {
      id: "herniation",
      kind: "complication",
      label: "Cerebellar swelling compresses the brainstem; falls and injury",
      from: [
        { id: "central", verb: "can cause", type: "risk" },
        { id: "bppv", verb: "can cause", type: "risk" },
      ],
      why: "A large cerebellar infarct or haemorrhage can swell over the following days, causing obstructive hydrocephalus and brainstem compression. Any vertigo raises the risk of falls, especially in older people.",
      claims: ["ENP-VRT-010"],
    },
  ],
  mindMap: [
    { label: "Peripheral", items: ["Benign paroxysmal positional vertigo", "Vestibular neuritis", "Labyrinthitis", "Ménière's disease", "Vestibular schwannoma (usually imbalance)", "Ototoxic drugs"] },
    { label: "Central", items: ["Posterior circulation stroke or TIA", "Cerebellar haemorrhage", "Vestibular migraine", "Multiple sclerosis", "Posterior fossa tumour"] },
    { label: "Mimics (dizziness, not vertigo)", items: ["Orthostatic hypotension", "Arrhythmia", "Hypoglycaemia", "Anxiety and persistent postural-perceptual dizziness"] },
    { label: "Red flags", items: ["New headache or neck pain", "Diplopia, dysarthria, dysphagia, weakness or numbness", "Unable to stand or walk", "Normal head impulse in continuous vertigo", "Vertical or direction-changing nystagmus", "Vascular risk factors"] },
    { label: "Key tests", items: ["Dix–Hallpike", "HINTS examination", "Full neurological and gait examination", "Audiometry", "MRI with diffusion-weighted imaging", "ECG and lying and standing blood pressure"] },
  ],
  presentation: {
    symptoms: [
      { text: "Brief spinning lasting seconds when rolling over in bed or looking up", node: "bppv", presents: ["dizziness"] },
      { text: "Sudden continuous spinning for days with nausea and vomiting after a viral illness, hearing normal", node: "neuritis", presents: ["vomiting", "nausea"] },
      { text: "Attacks lasting hours with roaring tinnitus, fullness and fluctuating hearing loss in one ear", node: "menieres", presents: ["tinnitus", "hearing-loss"] },
      { text: "Vertigo with double vision, slurred speech, swallowing difficulty, numbness or weakness", node: "central", presents: ["diplopia", "speech-and-language-problems", "swallowing-problems", "limb-weakness"] },
      { text: "Vertigo with new headache or neck pain", node: "central", presents: ["headache", "neck-pain-stiffness"], claims: ["ENP-VRT-001"] },
      { text: "Falls or fear of falling", node: "herniation", presents: ["falls", "unsteadiness"] },
    ],
    signs: [
      { text: "Positive Dix–Hallpike with delayed, fatiguing torsional nystagmus", node: "hallpike" },
      { text: "Unidirectional horizontal nystagmus with an abnormal head impulse; can walk with difficulty", node: "hints" },
      { text: "Normal head impulse, direction-changing or vertical nystagmus, skew deviation, or unable to stand", node: "hints", claims: ["ENP-VRT-001", "ENP-VRT-020"] },
      { text: "Cerebellar signs: past-pointing, dysdiadochokinesia, truncal ataxia", node: "central", presents: ["abnormal-gait"] },
    ],
    labs: [
      { text: "Low-frequency sensorineural loss on audiometry", node: "audio", claims: ["ENP-VRT-020"] },
      { text: "Infarct or haemorrhage in the cerebellum or brainstem on MRI", node: "central", claims: ["ENP-VRT-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of timing and triggers; full neurological, eye movement and gait examination; Dix–Hallpike for positional symptoms; HINTS for acute continuous vertigo with nystagmus",
        shows: {
          beginner: "How long and what brings it on, plus some bedside tests, usually show whether the inner ear or the brain is the cause.",
          student: "Separates BPPV, neuritis, Ménière's disease and central causes; any focal neurology or a central HINTS pattern moves the patient onto the stroke pathway.",
        },
        node: "hints",
        claims: ["ENP-VRT-001", "ENP-VRT-020"],
      },
      { test: "Capillary glucose, ECG, lying and standing blood pressure", shows: "Mimics such as hypoglycaemia, arrhythmia and orthostatic hypotension; atrial fibrillation as a stroke source.", node: "balance", claims: ["ENP-VRT-020"] },
    ],
    confirmatory: [
      { test: "MRI brain with diffusion-weighted imaging when a central cause is suspected (CT if haemorrhage must be excluded quickly)", shows: "Posterior fossa infarct, haemorrhage, demyelination or tumour; early CT is insensitive for posterior fossa infarcts.", node: "central", claims: ["ENP-VRT-020"] },
      { test: "Pure-tone audiometry", shows: "Low-frequency loss in Ménière's disease; hearing loss in labyrinthitis; asymmetry prompting MRI of the internal acoustic meatus.", node: "audio", claims: ["ENP-VRT-020"] },
    ],
    definitive: [
      { test: "Specialist vestibular function testing (for example video head impulse and caloric testing)", shows: "Confirms and quantifies unilateral vestibular loss when the diagnosis is uncertain.", node: "neuritis", claims: ["ENP-VRT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected central cause (focal neurology, central HINTS, new headache, unable to walk): urgent stroke pathway, MRI, and neurological observation for deterioration", claims: ["ENP-VRT-001", "ENP-VRT-020"] },
      { action: "Severe nausea and vomiting: short course of a vestibular suppressant or antiemetic (for example prochlorperazine or cyclizine), fluids if dehydrated", claims: ["ENP-VRT-020"] },
    ],
    firstLine: [
      { action: "Posterior canal BPPV: Epley particle repositioning manoeuvre, which can be repeated; teach home exercises; no drugs needed", claims: ["ENP-VRT-002"] },
      { action: "Vestibular neuritis: stop vestibular suppressants within a few days and start early mobilisation and vestibular rehabilitation exercises", claims: ["ENP-VRT-003", "ENP-VRT-020"] },
    ],
    definitive: [
      { action: "Ménière's disease: ENT referral to confirm, acute symptomatic treatment, and preventive options under specialist care (evidence for many treatments is limited)", claims: ["ENP-VRT-020"] },
      { action: "Posterior circulation stroke: stroke unit care with treatment according to stroke type and timing; secondary prevention including anticoagulation for atrial fibrillation when appropriate", claims: ["ENP-VRT-020"] },
    ],
    escalation: [
      { action: "Falling consciousness or worsening headache after cerebellar stroke: urgent neurosurgical review for hydrocephalus or decompression. Advise on driving and refer to ENT or audiovestibular medicine for recurrent or unexplained vertigo", claims: ["ENP-VRT-020"] },
    ],
  },
  reasoning: [
    { answer: "Matched tonic firing from both vestibular organs tells the brain the head is still; the vestibulo-ocular reflex stabilises gaze." },
    { answer: "Loose otoconia, unilateral nerve inflammation, endolymphatic hydrops or a central lesion makes the inputs mismatch or misprocesses them." },
    { answer: "The brain perceives motion that is not happening, with nystagmus, nausea and imbalance; central lesions can swell or extend, and falls cause injury." },
    { answer: "Spinning with a time course (seconds, hours, days), a trigger (position, spontaneous), hearing symptoms, headache or focal neurology." },
    { answer: "Most likely: BPPV, then vestibular neuritis, vestibular migraine and Ménière's disease. Most dangerous: posterior circulation stroke, cerebellar haemorrhage, and less often demyelination or a posterior fossa tumour." },
    { answer: "New headache or neck pain, focal neurology, inability to stand, a normal head impulse in continuous vertigo, direction-changing or vertical nystagmus, skew deviation, vascular risk factors." },
    { answer: "Classify by timing and trigger, examine eyes and gait, use Dix–Hallpike or HINTS appropriately, image central suspects with MRI, and treat the cause while limiting suppressants." },
    { answer: "A central HINTS pattern or neurology switches the plan to the stroke pathway; a positive Dix–Hallpike leads to Epley; hearing symptoms lead to audiometry and ENT." },
  ],
  twist: {
    change: "The patient is instead a 58-year-old woman who has had brief bursts of spinning for two weeks, each lasting about 20 seconds, whenever she rolls onto her right side in bed or looks up to a high shelf. Between episodes she is well, and her neurological examination is normal.",
    consequence: "Right posterior canal BPPV is most likely. A right Dix–Hallpike test should reproduce delayed torsional nystagmus, and the Epley manoeuvre is the treatment; brain imaging and vestibular suppressants are not needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why acute loss of one vestibular nerve produces a sensation of spinning and nystagmus.",
      prompt: "What does the brain normally compare between the two vestibular nerves?",
      keyPoints: ["Both nerves fire tonically at rest", "Brain compares the two sides", "Loss of one side mimics rotation towards the other", "Eyes drift towards the weak side (slow phase)", "Corrective fast phase away from it, with vertigo"],
      model: "At rest both vestibular nerves fire at a matched tonic rate, and the brain reads any difference as head rotation. When one nerve suddenly fails, the intact side appears relatively more active, so the brain perceives rotation towards the healthy side. The vestibulo-ocular reflex drives the eyes slowly towards the affected side, with a corrective fast phase away from it, and the person feels the room spinning.",
      rule: "Mismatch between sides reads as motion.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman has sudden vertigo, vomiting, hoarseness, difficulty swallowing, numbness on the left side of her face and on the right side of her body. She cannot walk.",
      prompt: "What is the most likely diagnosis and the immediate step?",
      keyPoints: ["Sudden vertigo with brainstem signs", "Crossed sensory loss (face one side, body the other)", "Dysphagia and hoarseness", "Lateral medullary (posterior inferior cerebellar artery or vertebral) stroke", "Stroke pathway and MRI"],
      model: "A lateral medullary stroke (Wallenberg syndrome) from vertebral or posterior inferior cerebellar artery occlusion. She needs the stroke pathway, MRI with diffusion-weighted imaging, a swallow assessment before anything by mouth, and close monitoring.",
      answerLabel: "Posterior circulation stroke",
      rule: "Vertigo plus brainstem signs: stroke until proved otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old man has had continuous vertigo with vomiting for two days after a cold. Hearing is normal. There is horizontal nystagmus beating to the left in all directions of gaze, the right head impulse test shows a corrective saccade, there is no skew deviation, and he can walk with support.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Right vestibular neuritis", why: "Correct. Peripheral HINTS pattern with normal hearing after a viral illness." },
        { text: "Cerebellar stroke", why: "Central causes usually show a normal head impulse, direction-changing nystagmus or skew.", errorType: "discrimination" },
        { text: "Labyrinthitis", why: "Would include hearing loss.", errorType: "discrimination" },
        { text: "Benign paroxysmal positional vertigo", why: "Brief positional episodes, not continuous vertigo for days.", errorType: "knowledge" },
        { text: "Ménière's disease", why: "Episodes of hours with hearing loss, tinnitus and fullness.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A corrective saccade towards the affected side, unidirectional nystagmus beating away from it and no skew indicate a peripheral lesion; normal hearing makes it neuritis rather than labyrinthitis.",
      rule: "Abnormal impulse, one-way nystagmus, no skew: peripheral.",
    },
    q4: {
      kind: "investigation",
      stem: "A 65-year-old man with diabetes and hypertension has had continuous vertigo for 8 hours. He has a normal head impulse test and vertical nystagmus. A CT head is reported as normal.",
      lead: "What is the most appropriate next investigation?",
      options: [
        { text: "MRI brain with diffusion-weighted imaging", why: "Correct. A central HINTS pattern; early CT is insensitive for posterior fossa infarction." },
        { text: "Discharge with prochlorperazine", why: "A normal CT does not exclude a posterior circulation stroke.", errorType: "threshold" },
        { text: "Dix–Hallpike test", why: "For brief positional vertigo, not continuous vertigo.", errorType: "application" },
        { text: "Pure-tone audiometry", why: "Does not exclude stroke.", errorType: "sequencing" },
        { text: "Repeat CT in one week", why: "Delays diagnosis and treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "When the bedside examination suggests a central cause, MRI with diffusion-weighted imaging is needed even if CT is normal.",
      rule: "Central HINTS, normal CT: get the MRI.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 60-year-old woman has brief vertigo when lying down and turning in bed. The left Dix–Hallpike test produces delayed upbeating torsional nystagmus lasting 20 seconds.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Epley manoeuvre", why: "Correct. Repositions otoconia out of the posterior canal." },
        { text: "Long-term betahistine", why: "Not effective for BPPV.", errorType: "knowledge" },
        { text: "Prochlorperazine for several weeks", why: "Suppressants do not treat BPPV and delay compensation.", errorType: "application" },
        { text: "Urgent MRI brain", why: "Typical BPPV with a positive Dix–Hallpike needs no imaging.", errorType: "threshold" },
        { text: "Referral for vestibular nerve section", why: "Destructive surgery is not indicated.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Posterior canal BPPV is treated by particle repositioning, which is often effective after one or two manoeuvres.",
      rule: "Positive Hallpike: do the Epley.",
    },
  },
  levels: {
    "Matched input from both vestibular organs signals stillness": { beginner: "Both balance organs match" },
    "Loose otoconia move in a semicircular canal with head position (BPPV)": { beginner: "Loose crystals in the ear" },
    "Inflamed vestibular nerve or labyrinth on one side (neuritis, labyrinthitis)": { beginner: "Inflamed balance nerve" },
    "Excess endolymph distends the inner ear (Ménière's disease)": { beginner: "Too much inner ear fluid" },
    "Brainstem or cerebellar lesion disrupts central vestibular pathways": { beginner: "Problem in the brain's balance centre" },
    "Positive Dix–Hallpike: delayed, brief torsional nystagmus": { beginner: "Lying back brings on spinning" },
    "HINTS: abnormal head impulse means peripheral; normal impulse, changing nystagmus or skew means central": { beginner: "Eye tests: ear or brain" },
    "Audiogram shows fluctuating low-frequency sensorineural loss": { beginner: "Hearing test shows low-pitch loss" },
    "Cerebellar swelling compresses the brainstem; falls and injury": { beginner: "Brain swelling or falls" },
  },
  enquiry: {
    opening: "A three-step bedside eye examination can outperform an early brain scan at spotting a stroke in someone with acute vertigo, yet it is often not done.",
    questions: [
      {
        question: "Why is HINTS more sensitive than early CT for stroke in acute vertigo, and why is it underused?",
        status: "established",
        answer: {
          beginner: "Small strokes at the back of the brain often do not show on an early CT scan, but they change how the eyes move, which a trained examiner can see.",
          student: "CT is limited by bone artefact in the posterior fossa and by the time needed for ischaemic changes to appear; HINTS tests reflexes directly affected by the lesion. Studies in selected patients with acute vestibular syndrome found HINTS by trained examiners more sensitive than early imaging.",
          advanced: "Its accuracy depends on correct patient selection and examiner training; performance outside expert hands is less certain, and video-oculography devices are being studied to make the test more reproducible.",
        },
        discriminate: "Does HINTS performed by emergency clinicians after brief training keep its sensitivity in routine practice?",
        limits: "Much of the early evidence comes from expert examiners in specialist settings with high stroke prevalence.",
        claims: ["ENP-VRT-010"],
      },
    ],
  },
  sources: [S.cksVN, S.ng127, S.cksVertigo, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENP-VRT-010", text: "Vestibular physiology, tonic firing and the vestibulo-ocular reflex; nystagmus and central compensation; mechanisms and features of benign paroxysmal positional vertigo, vestibular neuritis and labyrinthitis, Ménière's disease, posterior circulation stroke, vestibular migraine and demyelination; Dix–Hallpike findings; HINTS interpretation and evidence; cerebellar swelling and falls. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENP-VRT-001", text: "Vertigo is a false sensation of movement, a symptom not a diagnosis, raising the risk of falls and anxiety; most balance problems in primary care are not true rotatory vertigo. Peripheral vertigo (commoner: BPPV, vestibular neuronitis, labyrinthitis, Meniere disease) must be separated from central vertigo (uncommon: stroke, TIA, cerebellar tumour, MS). Examine for facial asymmetry, ears, cranial nerves, cerebellar function, eyes, neuropathy and gait; Romberg, Dix-Hallpike, head impulse, Unterberger and alternate cover tests help localise. Suspect a central cause when features do not fit a peripheral cause, or with prolonged severe vertigo, new headache or recent trauma, focal neurology, central-type nystagmus, an abnormal Dix-Hallpike response, or inability to stand or walk with eyes open. Admit for worrying features; refer to confirm the diagnosis when needed.", source: "nice-cks-vertigo", locator: "Summary", review: "unreviewed" },
    { id: "ENP-VRT-002", text: "NICE NG127: for transient rotational vertigo on head movement, offer the Hallpike manoeuvre if a trained professional is available (otherwise refer locally); if BPPV is diagnosed, offer a canalith repositioning manoeuvre such as the Epley manoeuvre unless there is unstable cervical spine disease. BPPV is common after head injury or labyrinthitis. Refer immediately, via local stroke pathways, a sudden acute vestibular syndrome not explained by BPPV or postural hypotension if no one trained in the HINTS test is available. Dizziness without imbalance or focal deficit is unlikely to be serious.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.2.4 to 1.2.6", review: "unreviewed" },
    { id: "ENP-VRT-003", text: "Vestibular neuronitis is acute, isolated, spontaneous, prolonged peripheral vertigo, thought to be vestibular nerve inflammation, often after a viral infection; labyrinthitis is a separate diagnosis that includes hearing loss, whereas hearing is unaffected in vestibular neuronitis. Severe symptoms usually last 2 to 3 days, with gradual recovery over weeks through central compensation. Signs: unidirectional horizontal (or horizontal-torsional) nystagmus beating away from the affected ear, suppressed by fixation; the head impulse test may be positive. Differentials include BPPV, labyrinthitis, Meniere disease, and central causes (migraine, stroke, cerebellar tumour, MS). Advise resuming activity early and on driving, work and falls. Severe nausea: buccal or intramuscular prochlorperazine or intramuscular cyclizine; otherwise a short course of oral prochlorperazine, cinnarizine, cyclizine or promethazine. Admit if oral fluids cannot be tolerated. Refer with atypical or neurological symptoms, no improvement after a week, or symptoms beyond 6 weeks.", source: "nice-cks-vestibular-neuronitis", locator: "CKS Vestibular neuronitis: Summary", review: "unreviewed" },
    { id: "ENP-VRT-020", text: "Timing and trigger history; neurological, eye movement and gait examination; Dix–Hallpike and HINTS used in the right patients; glucose, ECG and lying and standing blood pressure; MRI with diffusion-weighted imaging for suspected central causes; audiometry; vestibular function testing; stroke pathway; brief vestibular suppressants; Epley manoeuvre; vestibular rehabilitation; ENT care for Ménière's disease; stroke unit care and secondary prevention; neurosurgical review for cerebellar swelling; driving advice and referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
