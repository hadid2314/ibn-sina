import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abnormal gait (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against guidance.
 */
export const abnormalGait: TopicPage = {
  slug: "abnormal-gait",
  vignette: {
    text:
      "A 71-year-old man's wife says he has started to walk 'like he is in a hurry but going nowhere'. He takes small, shuffling steps, his right arm hardly swings, and he struggles to start walking and to turn round. Twice in the last month he has nearly fallen through a doorway. His right hand trembles when it rests in his lap.",
    question: "Which part of the nervous system is producing this gait, and what should be done first?",
    reveal:
      "A shuffling, festinating gait with reduced arm swing, hesitation at doorways and a resting tremor points to the basal ganglia: parkinsonism. Review his medicines for drug-induced parkinsonism, assess falls risk, and refer to a specialist (neurology or elderly care movement disorder clinic) for diagnosis before treatment starts.",
  },
  summary: {
    beginner:
      "Walking needs the brain to plan the movement, the nerves to carry the message, the muscles to move, and the balance system and position sense to keep us steady. A problem in any one of these changes the way someone walks, and the pattern often shows where the problem is.",
    student:
      "Abnormal gait is localised by its pattern. Pyramidal (upper motor neurone, UMN) lesions give a stiff spastic or hemiplegic gait with circumduction; basal ganglia disease gives a shuffling parkinsonian gait; cerebellar disease gives a broad-based ataxic gait; loss of proprioception gives a stamping sensory ataxia with a positive Romberg test; lower motor neurone (LMN) and muscle disease give a high-stepping foot drop or a waddling gait. Pain gives an antalgic gait. Red flags: sudden onset, new bladder or bowel symptoms, back pain with bilateral leg signs (cord or cauda equina compression), and new ataxia with headache or vomiting (posterior fossa lesion).",
    advanced:
      "Many older people have a multifactorial gait disorder (cerebral small vessel disease, neuropathy, arthritis, poor vision, medicines) rather than one lesion. Normal pressure hydrocephalus gives a 'magnetic' apraxic gait with urinary incontinence and cognitive decline. Functional gait disorders are common, diagnosed on positive features, not by exclusion.",
  },
  normal: {
    beginner: "Walking feels automatic, but the brain, spinal cord, nerves, muscles, inner ear, eyes and joints all work together every step.",
    student:
      "The motor cortex and corticospinal tract drive voluntary movement; the basal ganglia scale and initiate it; the cerebellum coordinates timing and balance; proprioception, vision and the vestibular system report position; brainstem and spinal pattern generators produce the stepping rhythm.",
    advanced: "Gait slows with age and becomes more dependent on vision and attention, so dual tasking (walking while talking) exposes subtle gait disorders and predicts falls.",
  },
  keyPoints: [
    "The gait pattern points to the level of the lesion.",
    "Romberg positive (worse with eyes closed): sensory ataxia, not cerebellar.",
    "Shuffling with reduced arm swing and freezing: parkinsonism; check medicines first.",
    "High-stepping gait: foot drop (common peroneal nerve, L5 root, or neuropathy).",
    "New gait disturbance with bladder symptoms or back pain: exclude cord or cauda equina compression urgently.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Gait needs cortex, basal ganglia, cerebellum, sensation and muscle",
      why: {
        beginner: "Many parts of the nervous system share the job of walking.",
        student: "Damage to any one component produces a characteristic gait; mixed patterns are common in older people.",
      },
      claims: ["NEP-GAIT-010"],
    },
    {
      id: "pyramidal",
      kind: "process",
      label: "Pyramidal lesion: spastic or hemiplegic gait",
      from: [{ id: "normal", verb: "if the corticospinal tract is damaged, gives", type: "causes" }],
      why: {
        beginner: "The leg becomes stiff and swings round in an arc because the knee and ankle will not bend.",
        student: "Stroke gives hemiplegic circumduction; bilateral disease (cervical myelopathy, multiple sclerosis, cerebral palsy) gives a stiff scissoring gait. Hypertonia, brisk reflexes, extensor plantars.",
      },
      claims: ["NEP-GAIT-010"],
    },
    {
      id: "basal",
      kind: "process",
      label: "Basal ganglia: shuffling parkinsonian gait",
      from: [{ id: "normal", verb: "if dopamine signalling fails, gives", type: "causes" }],
      why: {
        beginner: "Steps become small and slow, the arms stop swinging and starting or turning is hard.",
        student: "Bradykinesia, stooped posture, reduced arm swing, festination, freezing and turning en bloc. Causes: Parkinson's disease, drug-induced (antipsychotics, metoclopramide), vascular parkinsonism.",
      },
      claims: ["NEP-GAIT-010"],
    },
    {
      id: "cerebellar",
      kind: "process",
      label: "Cerebellar lesion: broad-based ataxic gait",
      from: [{ id: "normal", verb: "if coordination fails, gives", type: "causes" }],
      predict: "A patient sways and staggers with eyes open. Will closing the eyes make much difference?",
      why: {
        beginner: "Walking looks drunk and unsteady with feet wide apart, even with the eyes open.",
        student: "Broad base, staggering to the side of a unilateral lesion, unable to tandem walk; nystagmus, dysarthria, intention tremor, dysdiadochokinesis. Causes: alcohol, stroke, multiple sclerosis, tumour, drugs such as phenytoin.",
      },
      claims: ["NEP-GAIT-010"],
    },
    {
      id: "sensory",
      kind: "process",
      label: "Loss of proprioception: stamping sensory ataxia",
      from: [{ id: "normal", verb: "if position sense is lost, gives", type: "causes" }],
      why: {
        beginner: "The person cannot feel where the feet are, so watches them and stamps them down.",
        student: "Dorsal column or large-fibre peripheral nerve disease: vitamin B12 deficiency, diabetic and other neuropathies, tabes dorsalis. Worse in the dark.",
      },
      claims: ["NEP-GAIT-010"],
    },
    {
      id: "lmn",
      kind: "process",
      label: "Nerve or muscle weakness: high-stepping or waddling gait",
      from: [{ id: "normal", verb: "if the motor unit is weak, gives", type: "causes" }],
      why: {
        beginner: "A floppy foot has to be lifted high; weak hip muscles make the body rock from side to side.",
        student: "Foot drop (common peroneal palsy, L5 radiculopathy, neuropathy) gives a high-stepping, slapping gait. Proximal myopathy (for example steroid, thyroid, osteomalacia) gives a waddling Trendelenburg gait.",
      },
      claims: ["NEP-GAIT-010"],
    },
    {
      id: "romberg",
      kind: "sign",
      label: "Romberg test and tone, reflexes and plantars separate the levels",
      from: [
        { id: "sensory", verb: "is shown by a positive", type: "reveals" },
        { id: "cerebellar", verb: "gives a negative Romberg but abnormal", type: "reveals" },
        { id: "pyramidal", verb: "shows UMN signs on", type: "reveals" },
      ],
      why: {
        beginner: "Simple bedside tests tell which part of the walking system has failed.",
        student: "Romberg is positive when the patient is steady with eyes open but falls with eyes closed: proprioceptive loss. Cerebellar patients are unsteady with eyes open too. UMN signs versus LMN signs separate central from peripheral weakness.",
      },
      claims: ["NEP-GAIT-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "B12, glucose, thyroid, imaging and nerve studies find the cause",
      from: [{ id: "romberg", verb: "directs", type: "reveals" }],
      why: {
        beginner: "Blood tests and scans are chosen according to where the examination points.",
        student: "Blood tests for B12, HbA1c, thyroid function, creatine kinase and calcium; MRI of brain or spine for central lesions; nerve conduction studies for neuropathy.",
      },
      claims: ["NEP-GAIT-010", "NEP-GAIT-020"],
    },
    {
      id: "falls",
      kind: "complication",
      label: "Falls, fracture, or acute cord compression",
      from: [
        { id: "basal", verb: "freezing and poor balance lead to", type: "risk" },
        { id: "pyramidal", verb: "if acute and bilateral may be", type: "risk" },
      ],
      why: {
        beginner: "Unsteady walking leads to falls and broken bones. Sudden weak legs can mean the spinal cord is being squeezed.",
        student: "Gait disorders are a major cause of falls and hip fracture. New bilateral leg weakness with sensory level or sphincter disturbance is spinal cord compression until proven otherwise.",
      },
      claims: ["NEP-GAIT-010"],
    },
  ],
  mindMap: [
    { label: "Central", items: ["Hemiplegic (stroke)", "Spastic paraparesis (myelopathy, multiple sclerosis)", "Parkinsonian", "Cerebellar ataxia", "Normal pressure hydrocephalus"] },
    { label: "Peripheral", items: ["Sensory ataxia (neuropathy, B12)", "Foot drop", "Proximal myopathy (waddling)"] },
    { label: "Other", items: ["Antalgic (pain, arthritis)", "Functional gait disorder", "Medicines and alcohol"] },
    { label: "Red flags", items: ["Sudden onset", "Bladder or bowel symptoms", "Back pain with bilateral leg signs", "Headache, vomiting or reduced consciousness"] },
    { label: "Key tests", items: ["Romberg and tandem gait", "Tone, reflexes, plantars", "B12, HbA1c, thyroid function", "MRI brain or spine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset and speed: sudden (stroke, cord compression) or gradual (Parkinson's disease, neuropathy)", node: "normal", presents: ["unsteadiness", "falls"] },
      { text: "Bladder, bowel or saddle sensory change with back pain", node: "falls", presents: ["back-pain", "limb-weakness"] },
      { text: "Medicines (antipsychotics, antiemetics, sedatives) and alcohol", node: "basal" },
      { text: "Numbness of the feet, worse in the dark", node: "sensory", presents: ["altered-sensation-numbness-and-tingling"] },
    ],
    signs: [
      { text: "Circumduction, spasticity, brisk reflexes, extensor plantars", node: "pyramidal" },
      { text: "Shuffling, reduced arm swing, resting tremor, freezing", node: "basal", presents: ["tremor"] },
      { text: "Broad base, cannot tandem walk, nystagmus, intention tremor", node: "cerebellar" },
      { text: "Positive Romberg test, reduced vibration and joint position sense", node: "romberg" },
      { text: "High-stepping gait with foot drop, or waddling with proximal weakness", node: "lmn" },
    ],
    labs: [
      { text: "Low B12, raised HbA1c, abnormal thyroid function or raised creatine kinase", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Watch the patient walk; Romberg, tandem gait and a full neurological examination",
        shows: {
          beginner: "Watching the walk and testing balance usually points to the cause.",
          student: "Pattern recognition plus UMN, LMN, cerebellar and sensory signs localises the lesion and decides which tests are needed.",
        },
        node: "romberg",
        claims: ["NEP-GAIT-010"],
      },
      { test: "FBC, B12 and folate, HbA1c, thyroid function, renal and bone profile, creatine kinase", shows: "Treatable metabolic and nutritional causes of neuropathy and myopathy.", node: "tests", claims: ["NEP-GAIT-020"] },
    ],
    confirmatory: [
      { test: "Urgent MRI of the whole spine if cord or cauda equina compression is suspected", shows: "Compression needing same-day surgical or oncological treatment.", node: "falls", claims: ["NEP-GAIT-001", "NEP-GAIT-020"] },
      { test: "MRI brain for cerebellar, pyramidal or hydrocephalic patterns", shows: "Stroke, demyelination, tumour, ventricular enlargement.", node: "cerebellar", claims: ["NEP-GAIT-020"] },
    ],
    definitive: [
      { test: "Nerve conduction studies and electromyography", shows: "Neuropathy or myopathy, and its type.", node: "lmn", claims: ["NEP-GAIT-020"] },
      { test: "Specialist clinical diagnosis of parkinsonism (imaging only in selected cases)", shows: "Parkinson's disease is a clinical diagnosis made by a specialist.", node: "basal", claims: ["NEP-GAIT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden gait disturbance with stroke features: stroke pathway; with back pain, bilateral leg signs or sphincter change: emergency assessment for cord or cauda equina compression", claims: ["NEP-GAIT-001", "NEP-GAIT-020"] },
      { action: "Make the patient safe from falls: walking aid, supervised mobilisation, check lying and standing blood pressure", claims: ["NEP-GAIT-020"] },
    ],
    firstLine: [
      { action: "Stop or reduce medicines that cause parkinsonism or unsteadiness where possible", claims: ["NEP-GAIT-020"] },
      { action: "Treat reversible causes: replace B12, control glucose, treat thyroid disease, address alcohol", claims: ["NEP-GAIT-020"] },
    ],
    definitive: [
      { action: "Refer suspected parkinsonism untreated to a specialist; physiotherapy, ankle-foot orthosis for foot drop", claims: ["NEP-GAIT-020"] },
    ],
    escalation: [
      { action: "Neurology referral for progressive, unexplained or mixed patterns; neurosurgery for myelopathy, compression or normal pressure hydrocephalus", claims: ["NEP-GAIT-001", "NEP-GAIT-020"] },
    ],
  },
  reasoning: [
    { answer: "Walking combines voluntary drive, automatic scaling, coordination, position sense and muscle power." },
    { answer: "A lesion in one of these systems distorts the gait in a recognisable way." },
    { answer: "Stiffness, slowness, ataxia, lost position sense or weakness each change the stride, base and balance, and raise the risk of falls." },
    { answer: "Hemiplegic, spastic, parkinsonian, cerebellar, sensory ataxic, high-stepping, waddling or antalgic gait." },
    { answer: "Most likely: multifactorial gait in older people, arthritis (antalgic), Parkinson's disease, stroke, neuropathy. Most dangerous: spinal cord or cauda equina compression, posterior fossa lesion, acute stroke." },
    { answer: "Sudden onset, sphincter disturbance, back pain with bilateral leg signs, sensory level, headache with vomiting or reduced consciousness." },
    { answer: "Localise first by examination, exclude compression and stroke, then treat reversible causes and reduce falls risk." },
    { answer: "A sudden onset or new sphincter symptoms turns a clinic referral into an emergency." },
  ],
  twist: {
    change: "The same man's gait is broad-based and magnetic, as if his feet are stuck to the floor, and he has become forgetful and incontinent of urine over months, with no tremor.",
    consequence: "Gait apraxia, cognitive decline and urinary incontinence suggest normal pressure hydrocephalus: brain imaging and referral to neurosurgery for assessment, because it can improve with drainage.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with loss of proprioception is much worse with the eyes closed, while a patient with a cerebellar lesion is unsteady either way.",
      prompt: "Which systems report body position, and which one coordinates the movement?",
      keyPoints: ["Balance uses proprioception, vision and the vestibular system", "Vision can compensate for lost proprioception", "Closing the eyes removes that compensation: Romberg positive", "The cerebellum coordinates; vision cannot replace it"],
      model: "Position is reported by proprioception, vision and the vestibular system. When proprioception is lost, vision substitutes, so the patient is steady with eyes open but falls when they close (positive Romberg). The cerebellum coordinates the output itself, so extra sensory information does not help and the patient is unsteady with eyes open.",
      rule: "Romberg tests sensation, not the cerebellum.",
    },
    q2: {
      kind: "recognition",
      stem: "A 64-year-old with known prostate cancer has had back pain for two weeks. Over two days his legs have become stiff and weak, he cannot walk without help, and he has numbness below the umbilicus.",
      prompt: "What is the most dangerous cause and what is needed?",
      keyPoints: ["Known cancer with back pain", "Bilateral leg weakness and sensory level", "Metastatic spinal cord compression", "Emergency MRI of the whole spine and urgent oncology and spinal surgical input"],
      model: "Metastatic spinal cord compression. He needs emergency MRI of the whole spine, immobilisation if spinal instability is suspected, and urgent oncology and spinal surgical advice.",
      answerLabel: "Metastatic spinal cord compression",
      rule: "Cancer plus back pain plus leg signs: MRI the spine today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 58-year-old with alcohol excess is unsteady. He walks on a broad base, stamps his feet, and falls when he closes his eyes during a Romberg test. Vibration sense is absent at the ankles. There is no nystagmus.",
      lead: "Which mechanism best explains the gait?",
      options: [
        { text: "Sensory ataxia from peripheral neuropathy", why: "Correct. Positive Romberg and absent vibration sense mean lost proprioception." },
        { text: "Cerebellar vermis degeneration", why: "Alcohol does cause this, but cerebellar ataxia is not made much worse by closing the eyes.", errorType: "discrimination" },
        { text: "Parkinsonism", why: "Parkinsonism shuffles on a narrow base; Romberg is not the key finding.", errorType: "knowledge" },
        { text: "Pyramidal tract lesion", why: "Would give spasticity and brisk reflexes, not stamping with lost vibration sense.", errorType: "mechanism" },
        { text: "Vestibular neuritis", why: "Acute vertigo with nystagmus; does not cause absent vibration sense.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A positive Romberg test with lost vibration and joint position sense localises to proprioception: neuropathy or dorsal columns.",
      rule: "Falls with eyes shut: think proprioception.",
    },
    q4: {
      kind: "investigation",
      stem: "A 66-year-old with a numb, high-stepping gait in both feet, glove-and-stocking sensory loss and absent ankle jerks is seen in general practice.",
      lead: "Which first investigation is most useful?",
      options: [
        { text: "Blood tests including B12, HbA1c, thyroid function and renal function", why: "Correct. Look for common treatable causes of neuropathy first." },
        { text: "MRI brain", why: "The pattern is peripheral; brain imaging will not explain it.", errorType: "mechanism" },
        { text: "Dopamine transporter scan", why: "Used in selected cases of suspected parkinsonism, not neuropathy.", errorType: "discrimination" },
        { text: "Lumbar puncture", why: "Not a first test for chronic length-dependent neuropathy.", errorType: "sequencing" },
        { text: "Muscle biopsy", why: "A late test for myopathy, not neuropathy.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Length-dependent sensorimotor neuropathy: screen for diabetes, B12 deficiency, thyroid and renal disease, alcohol and medicines before nerve conduction studies.",
      rule: "Neuropathy: bloods for the common causes first.",
    },
    q5: {
      kind: "management",
      stem: "An 80-year-old woman started on an antipsychotic for agitation six weeks ago now shuffles, has reduced arm swing and has had two falls.",
      lead: "What is the best first step?",
      options: [
        { text: "Review the antipsychotic with a view to reducing or stopping it", why: "Correct. Drug-induced parkinsonism usually improves when the drug is withdrawn." },
        { text: "Start levodopa", why: "Treats the symptom while leaving the cause; drug-induced parkinsonism responds poorly.", errorType: "application" },
        { text: "Request an urgent MRI spine", why: "No features of cord compression.", errorType: "discrimination" },
        { text: "Add a second sedative to reduce agitation", why: "Increases falls risk further.", errorType: "knowledge" },
        { text: "Reassure and review in a year", why: "Two falls already: delay is unsafe.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Dopamine-blocking medicines are a common, reversible cause of parkinsonism in older people.",
      rule: "New parkinsonism: check the drug chart first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Gait needs cortex, basal ganglia, cerebellum, sensation and muscle": { beginner: "Walking needs many parts of the nervous system" },
    "Pyramidal lesion: spastic or hemiplegic gait": { beginner: "Stiff leg swung in an arc" },
    "Basal ganglia: shuffling parkinsonian gait": { beginner: "Small, shuffling steps" },
    "Cerebellar lesion: broad-based ataxic gait": { beginner: "Drunk-looking, wide unsteady walk" },
    "Loss of proprioception: stamping sensory ataxia": { beginner: "Cannot feel the feet, so stamps them" },
    "Nerve or muscle weakness: high-stepping or waddling gait": { beginner: "Floppy foot or weak hips" },
    "Romberg test and tone, reflexes and plantars separate the levels": { beginner: "Bedside tests show where the problem is" },
    "B12, glucose, thyroid, imaging and nerve studies find the cause": { beginner: "Blood tests and scans find the cause" },
    "Falls, fracture, or acute cord compression": { beginner: "Falls, broken bones, or a squeezed spinal cord" },
  },
  enquiry: {
    opening: "Some people with Parkinson's disease who freeze in a doorway can step over a line on the floor or walk to a rhythm without difficulty.",
    questions: [
      {
        question: "Why can an external cue such as a line or a beat release freezing of gait?",
        status: "debated",
        answer: {
          beginner: "Walking is normally automatic. Cues may let the person walk on purpose, using a different route in the brain.",
          student: "One explanation is that cues shift control from damaged automatic basal ganglia circuits to goal-directed cortical and cerebellar pathways that are relatively spared.",
          advanced: "Competing models stress impaired automaticity, a breakdown in integrating sensory and motor information, or interference between attention and movement. Which mechanism dominates probably differs between patients.",
        },
        discriminate: "Comparing brain activity during cued and uncued walking, and whether attention-demanding tasks worsen freezing, would separate the models.",
        limits: "Freezing is hard to provoke reliably in a laboratory, so many observations come from small groups.",
        claims: ["NEP-GAIT-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-GAIT-010", text: "Components of normal gait; localisation of hemiplegic, spastic, parkinsonian, cerebellar, sensory ataxic, high-stepping and waddling gaits; the Romberg test; causes including drug-induced parkinsonism, B12 deficiency, neuropathy and normal pressure hydrocephalus; cord compression as a red flag; models of freezing of gait. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-GAIT-001", text: "NICE NG127: refer immediately children with new-onset gait abnormality to acute paediatric services. In adults, refer immediately for cauda equina assessment with severe back pain radiating to the leg and new bladder, bowel or sexual dysfunction or perineal numbness; sudden weakness may be a stroke or TIA; slowly progressive limb weakness goes for neuromuscular assessment; lower limb claudication with adequate circulation may be lumbar canal stenosis needing specialist assessment and imaging.", source: "nice-ng127", locator: "Recommendations 1.25.1, 1.7.1 to 1.7.6", review: "unreviewed" },
    { id: "NEP-GAIT-020", text: "Investigation and management of abnormal gait: blood tests for treatable neuropathy and myopathy causes, urgent whole-spine MRI for suspected compression, brain MRI for central patterns, nerve conduction studies, specialist diagnosis of parkinsonism before treatment, medicine review, falls prevention, physiotherapy and orthoses, and referral routes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
