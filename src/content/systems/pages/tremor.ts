import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Tremor (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 */
export const tremor: TopicPage = {
  slug: "tremor",
  vignette: {
    text:
      "A 67-year-old retired teacher notices his right hand shakes when it rests in his lap while he watches television. The shaking stops when he reaches for his cup. His wife says he has become slower getting dressed and his handwriting has become small. His left hand is unaffected. He drinks little alcohol and takes no regular medicines.",
    question: "What is causing the tremor, and what should happen next?",
    reveal:
      "A one-sided rest tremor that settles with movement, together with slowness (bradykinesia) and small handwriting, suggests Parkinson's disease: loss of dopamine-producing neurones in the substantia nigra disturbs the basal ganglia circuit. Examine for bradykinesia and rigidity, check his medicines and refer him untreated to a specialist (neurology or care of older people) for diagnosis before any treatment starts.",
  },
  summary: {
    beginner:
      "A tremor is a rhythmic shaking of part of the body. Everyone has a tiny tremor, which becomes noticeable with fear, caffeine, some medicines or an overactive thyroid. The commonest tremor illness, essential tremor, shakes both hands when they are held out or used. Parkinson's disease shakes one hand when it is resting. Damage to the balance centre at the back of the brain gives a tremor that gets worse as the hand nears a target.",
    student:
      "Classify by when the tremor appears. Rest tremor (present with the limb supported, reduced by movement): Parkinson's disease and drug-induced parkinsonism. Postural and action tremor (holding a posture or moving): enhanced physiological tremor (anxiety, caffeine, thyrotoxicosis, hypoglycaemia, alcohol or benzodiazepine withdrawal, beta-agonists, lithium, sodium valproate) and essential tremor (bilateral, often familial, eased by alcohol). Intention tremor (worse approaching a target): cerebellar disease (stroke, multiple sclerosis, alcohol). Also consider dystonic and functional tremor. Check thyroid function, glucose and medicines; refer suspected Parkinson's disease untreated.",
    advanced:
      "Tremor arises from oscillating networks rather than single structures: the cerebello-thalamo-cortical loop in essential tremor and the basal ganglia-thalamo-cortical loop in Parkinson's disease, which is why thalamic deep brain stimulation can help both. Categories overlap: many with Parkinson's disease have a postural component (re-emergent tremor), and long-standing essential tremor can gain an intention component and a rest element, so the whole examination, not the tremor alone, makes the diagnosis.",
  },
  normal: {
    beginner: "Holding a hand still is an active job. The brain constantly corrects the muscles, which leaves a very fine shake too small to see.",
    student:
      "Steady posture and smooth movement depend on the motor cortex, the basal ganglia (scaling and initiating movement) and the cerebellum (timing and error correction). Physiological tremor reflects the mechanical resonance of the limb and stretch-reflex loops.",
    advanced: "Physiological tremor frequency depends partly on limb mass and stiffness; adrenergic stimulation of muscle spindles and fibres increases its amplitude without changing the generator.",
  },
  keyPoints: [
    "Ask when it shakes: at rest, holding a posture, or approaching a target.",
    "Rest tremor that is asymmetric with bradykinesia: think Parkinson's disease; refer untreated.",
    "Bilateral postural and action tremor, family history, eased by alcohol: essential tremor.",
    "Intention tremor with past-pointing: cerebellar disease.",
    "Always check thyroid function, glucose, caffeine, alcohol and medicines.",
  ],
  mechanism: [
    {
      id: "control",
      kind: "trigger",
      label: "Motor loops through basal ganglia and cerebellum hold limbs steady",
      why: {
        beginner: "Deep brain centres and the balance centre keep correcting the muscles to hold a limb still.",
        student: "Basal ganglia loops scale movement; the cerebellum times and corrects it. A fine physiological tremor is normal.",
      },
      claims: ["NEP-TRM-010"],
    },
    {
      id: "enhanced",
      kind: "process",
      label: "Adrenergic drive enhances physiological tremor",
      from: [{ id: "control", verb: "is amplified when", type: "worsens" }],
      why: {
        beginner: "Stress hormones, caffeine, an overactive thyroid or some medicines make the normal tiny shake bigger.",
        student: "Thyrotoxicosis, anxiety, caffeine, hypoglycaemia, alcohol or benzodiazepine withdrawal, beta-agonists, lithium, sodium valproate.",
      },
      claims: ["NEP-TRM-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Suppressed TSH, low glucose or high lithium level",
      from: [{ id: "enhanced", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Blood tests can show an overactive thyroid, low sugar or too much of a medicine.",
        student: "Fine postural tremor with weight loss and tachycardia suggests thyrotoxicosis; a coarse tremor in someone taking lithium suggests toxicity.",
      },
      claims: ["NEP-TRM-010", "NEP-TRM-020"],
    },
    {
      id: "et",
      kind: "process",
      label: "Oscillation in the cerebello-thalamo-cortical loop",
      from: [{ id: "control", verb: "in essential tremor is disturbed by", type: "causes" }],
      why: {
        beginner: "In essential tremor, often inherited, a brain circuit that times movement starts to oscillate.",
        student: "Essential tremor: the commonest movement disorder; autosomal dominant pattern in many families.",
      },
      uncertain: true,
      claims: ["NEP-TRM-010"],
    },
    {
      id: "postural",
      kind: "symptom",
      label: "Bilateral postural and action tremor, eased by alcohol",
      from: [{ id: "et", verb: "produces", type: "causes" }],
      why: {
        beginner: "Both hands shake when held out or used, such as holding a cup or writing. A little alcohol often helps.",
        student: "Symmetrical, may involve the head (yes-yes or no-no) and voice; no bradykinesia or rigidity.",
      },
      claims: ["NEP-TRM-010"],
    },
    {
      id: "dopamine",
      kind: "process",
      label: "Loss of nigral dopamine disturbs the basal ganglia",
      from: [{ id: "control", verb: "in Parkinson's disease is disrupted by", type: "causes" }],
      predict: "Why might a man whose tremor began with an antipsychotic medicine look as though he has Parkinson's disease?",
      why: {
        beginner: "Cells that make dopamine die, or a medicine blocks dopamine, and the movement centres stop working smoothly.",
        student: "Degeneration of the substantia nigra pars compacta; dopamine-blocking drugs (antipsychotics, metoclopramide, prochlorperazine) cause drug-induced parkinsonism.",
      },
      claims: ["NEP-TRM-010"],
    },
    {
      id: "rest",
      kind: "sign",
      label: "Asymmetric rest tremor with bradykinesia and rigidity",
      from: [{ id: "dopamine", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "One hand shakes at rest, slowing down movements and making the arm stiff.",
        student: "Pill-rolling tremor that lessens with movement; bradykinesia (progressive decrement on repetitive movements) is required for parkinsonism; cogwheel rigidity.",
      },
      claims: ["NEP-TRM-010"],
    },
    {
      id: "intention",
      kind: "sign",
      label: "Intention tremor with past-pointing (cerebellar)",
      from: [{ id: "control", verb: "after cerebellar damage gives", type: "causes" }],
      why: {
        beginner: "When the balance centre is damaged, the hand wobbles more and more as it nears a target.",
        student: "Finger-nose test shows increasing amplitude near the target with dysmetria; causes include stroke, multiple sclerosis, alcohol and tumour.",
      },
      claims: ["NEP-TRM-010"],
    },
    {
      id: "disability",
      kind: "complication",
      label: "Disability with eating, writing, and falls",
      from: [
        { id: "rest", verb: "with gait change leads to", type: "risk" },
        { id: "intention", verb: "with ataxia leads to", type: "risk" },
      ],
      why: {
        beginner: "Shaking and stiffness make everyday tasks hard and can lead to falls.",
        student: "Functional impact guides treatment; falls and social embarrassment are common reasons to treat essential tremor.",
      },
      claims: ["NEP-TRM-010"],
    },
  ],
  mindMap: [
    { label: "Rest tremor", items: ["Parkinson's disease", "Drug-induced parkinsonism", "Other parkinsonian syndromes"] },
    { label: "Postural and action tremor", items: ["Enhanced physiological tremor", "Essential tremor", "Dystonic tremor", "Functional tremor"] },
    { label: "Intention tremor", items: ["Cerebellar stroke", "Multiple sclerosis", "Chronic alcohol use", "Posterior fossa tumour"] },
    { label: "Drugs and metabolic", items: ["Thyrotoxicosis", "Hypoglycaemia", "Caffeine", "Beta-agonists", "Lithium", "Sodium valproate", "Alcohol withdrawal"] },
    { label: "Red flags", items: ["Rapid onset", "New neurological signs", "Confusion or toxicity", "Young onset with liver disease (Wilson disease)"] },
    { label: "Key tests", items: ["Observation at rest, posture and action", "Thyroid function", "Glucose", "Drug levels", "Imaging if cerebellar signs"] },
  ],
  presentation: {
    symptoms: [
      { text: "When it shakes: at rest, holding a posture, or reaching for things", node: "control", claims: ["NEP-TRM-010"] },
      { text: "One side or both; hands, head, voice or legs", node: "postural" },
      { text: "Family history and effect of alcohol", node: "et" },
      { text: "Slowness, small handwriting, shuffling, reduced sense of smell", node: "rest", presents: ["falls"] },
      { text: "Weight loss, heat intolerance, palpitations, anxiety", node: "enhanced", presents: ["weight-loss", "palpitations", "feeling-anxious"] },
      { text: "Medicines, caffeine, alcohol intake or recent stopping", node: "enhanced" },
    ],
    signs: [
      { text: "Pill-rolling rest tremor, bradykinesia, cogwheel rigidity", node: "rest", presents: ["involuntary-movements"] },
      { text: "Fine postural tremor of outstretched hands", node: "postural" },
      { text: "Past-pointing, dysdiadochokinesia, nystagmus, broad-based gait", node: "intention", presents: ["unsteadiness"] },
      { text: "Tachycardia, goitre, lid lag", node: "enhanced" },
    ],
    labs: [
      { text: "Thyroid function, glucose, renal and liver function", node: "bloods" },
      { text: "Lithium level if taking lithium", node: "bloods" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Watch the tremor at rest, with arms outstretched and on finger-nose testing; full neurological examination",
        shows: {
          beginner: "Seeing when the shaking happens is the most useful test.",
          student: "Classifies the tremor as rest, postural or intention, and looks for bradykinesia, rigidity and cerebellar signs.",
        },
        node: "control",
        claims: ["NEP-TRM-001", "NEP-TRM-020"],
      },
      { test: "Thyroid function, glucose, renal and liver function; drug levels where relevant", shows: "Reversible causes of enhanced physiological tremor and drug toxicity.", node: "bloods", claims: ["NEP-TRM-001", "NEP-TRM-020"] },
    ],
    confirmatory: [
      { test: "Specialist clinical assessment for suspected Parkinson's disease", shows: "Parkinson's disease is a clinical diagnosis; specialist review before treatment.", node: "rest", claims: ["NEP-TRM-002", "NEP-TRM-020"] },
    ],
    definitive: [
      { test: "MRI brain with cerebellar signs; dopamine transporter imaging when tremor type is uncertain", shows: "Structural cerebellar disease; DaT imaging separates degenerative parkinsonism from essential tremor.", node: "intention", claims: ["NEP-TRM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat reversible causes: stop or reduce the offending medicine where possible, treat thyrotoxicosis or hypoglycaemia, manage alcohol withdrawal", claims: ["NEP-TRM-020"] },
      { action: "Suspected lithium toxicity or new focal signs: same-day assessment", claims: ["NEP-TRM-020"] },
    ],
    firstLine: [
      { action: "Suspected Parkinson's disease: refer quickly and untreated to a specialist for diagnosis", claims: ["NEP-TRM-002"] },
      { action: "Essential tremor causing disability: propranolol first line, primidone as an alternative", claims: ["NEP-TRM-001", "NEP-TRM-020"] },
    ],
    definitive: [
      { action: "Parkinson's disease: specialist-led dopaminergic treatment with physiotherapy, occupational and speech therapy", claims: ["NEP-TRM-020"] },
    ],
    escalation: [
      { action: "Disabling tremor despite medicines: specialist consideration of deep brain stimulation or other neurosurgical treatment", claims: ["NEP-TRM-020"] },
    ],
  },
  reasoning: [
    { answer: "Basal ganglia and cerebellar loops keep limbs steady, leaving only a fine physiological tremor." },
    { answer: "Adrenergic drive amplifies the normal tremor, or a loop oscillates (essential tremor), loses dopamine (Parkinson's disease) or loses its error correction (cerebellar disease)." },
    { answer: "Each produces a different tremor type and accompanying signs, and can disable writing, eating and walking." },
    { answer: "Rest tremor with bradykinesia; bilateral postural and action tremor; intention tremor with past-pointing; fine tremor with adrenergic features." },
    { answer: "Commonest: enhanced physiological and essential tremor, then Parkinson's disease and drug-induced parkinsonism. Do not miss thyrotoxicosis, lithium toxicity, cerebellar stroke or tumour, alcohol withdrawal, and Wilson disease in the young." },
    { answer: "Sudden onset, new focal or cerebellar signs, confusion or toxicity, and young-onset tremor with liver disease." },
    { answer: "Classify the tremor, remove reversible causes, refer suspected Parkinson's disease untreated, treat essential tremor if it disables." },
    { answer: "Medication history (lithium, valproate, dopamine blockers), cerebellar signs needing imaging, and how much the tremor limits daily life." },
  ],
  twist: {
    change: "Instead, a 34-year-old woman with a fine tremor of both hands has lost weight, feels hot all the time and has a resting heart rate of 112 beats per minute.",
    consequence: "This is enhanced physiological tremor from thyrotoxicosis: check thyroid function; a beta-blocker eases tremor and palpitations while the thyroid is treated.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why cerebellar damage causes a tremor that worsens as the finger approaches a target.",
      prompt: "What does the cerebellum normally do during a movement?",
      keyPoints: ["Cerebellum compares intended with actual movement", "Corrects errors as the movement proceeds", "Without it, corrections overshoot", "Oscillation grows near the target"],
      model: "The cerebellum compares the intended movement with feedback from the limb and makes smooth, timed corrections. When it is damaged, corrections are late and too large, so the limb overshoots back and forth, and the oscillation is greatest when fine adjustment is needed near the target.",
      rule: "Cerebellum corrects; lose it and you overshoot.",
    },
    q2: {
      kind: "recognition",
      stem: "A 58-year-old man on lithium for bipolar disorder has a new coarse tremor, vomiting and diarrhoea, and seems confused.",
      prompt: "What is the dangerous cause and what do you do?",
      keyPoints: ["Coarse tremor with gastrointestinal upset and confusion", "Lithium toxicity", "Urgent lithium level and renal function", "Stop lithium and seek urgent help"],
      model: "Lithium toxicity: a coarse tremor with vomiting, diarrhoea and confusion. Check an urgent lithium level and renal function, stop lithium and arrange same-day hospital assessment.",
      answerLabel: "Lithium toxicity",
      rule: "Coarse tremor on lithium: check the level now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 55-year-old woman has shaking of both hands when holding a cup or writing, for ten years. Her mother had the same. A glass of wine helps. There is no bradykinesia or rigidity.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Essential tremor", why: "Correct. Bilateral postural and action tremor, family history, eased by alcohol, no parkinsonism." },
        { text: "Parkinson's disease", why: "Usually asymmetric rest tremor with bradykinesia.", errorType: "discrimination" },
        { text: "Cerebellar tremor", why: "Intention tremor with past-pointing and other cerebellar signs.", errorType: "discrimination" },
        { text: "Thyrotoxicosis", why: "Fine postural tremor of shorter duration with weight loss and heat intolerance.", errorType: "reading" },
        { text: "Drug-induced parkinsonism", why: "No dopamine-blocking medicine and no parkinsonism.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Essential tremor is the commonest pathological tremor; alcohol responsiveness and family history support it.",
      rule: "Both hands, using them, family history: essential tremor.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old man has a new fine tremor of both outstretched hands over two months. Examination otherwise shows only a pulse of 104 per minute.",
      lead: "Which test is most useful first?",
      options: [
        { text: "Thyroid function tests", why: "Correct. Thyrotoxicosis is a common reversible cause of enhanced physiological tremor." },
        { text: "MRI brain", why: "No focal or cerebellar signs to justify imaging first.", errorType: "sequencing" },
        { text: "Dopamine transporter scan", why: "Used when parkinsonism is uncertain, not for a fine postural tremor with tachycardia.", errorType: "knowledge" },
        { text: "Copper studies", why: "Considered in young onset with liver or psychiatric features; not first here.", errorType: "discrimination" },
        { text: "Nerve conduction studies", why: "Do not assess tremor causes of this type.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Look for reversible metabolic and drug causes before anything else.",
      rule: "Fine tremor plus tachycardia: check the thyroid.",
    },
    q5: {
      kind: "management",
      stem: "A 68-year-old man has an asymmetric rest tremor, bradykinesia and rigidity. His GP suspects Parkinson's disease.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer untreated to a Parkinson's specialist", why: "Correct. Diagnosis is clinical and specialist-made before treatment starts." },
        { text: "Start levodopa and review in three months", why: "Treatment before specialist diagnosis can confuse the picture.", errorType: "sequencing" },
        { text: "Start propranolol", why: "Treats essential tremor, not parkinsonism.", errorType: "knowledge" },
        { text: "Arrange a DaT scan before any referral", why: "Specialist-directed and only when the diagnosis is uncertain.", errorType: "sequencing" },
        { text: "Reassure that this is age-related", why: "Bradykinesia and rigidity are not normal ageing.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Refer suspected Parkinson's disease untreated; check for dopamine-blocking medicines first.",
      rule: "Suspect Parkinson's: refer before treating.",
    },
  },
  levels: {
    "Motor loops through basal ganglia and cerebellum hold limbs steady": { beginner: "The brain keeps limbs steady" },
    "Adrenergic drive enhances physiological tremor": { beginner: "Adrenaline makes the normal shake bigger" },
    "Suppressed TSH, low glucose or high lithium level": { beginner: "Blood tests find the cause" },
    "Oscillation in the cerebello-thalamo-cortical loop": { beginner: "A timing circuit starts to oscillate" },
    "Bilateral postural and action tremor, eased by alcohol": { beginner: "Both hands shake when used" },
    "Loss of nigral dopamine disturbs the basal ganglia": { beginner: "Dopamine cells are lost" },
    "Asymmetric rest tremor with bradykinesia and rigidity": { beginner: "One hand shakes at rest; slow, stiff" },
    "Intention tremor with past-pointing (cerebellar)": { beginner: "Shake grows near the target" },
    "Disability with eating, writing, and falls": { beginner: "Everyday tasks get hard" },
  },
  enquiry: {
    opening: "Essential tremor is often called benign, yet some people with it develop other neurological features over time.",
    questions: [
      {
        question: "Is essential tremor a single disease, or a group of conditions that share a tremor?",
        status: "debated",
        answer: {
          beginner: "Doctors are not sure. It may be several different conditions that all happen to cause the same kind of shaking.",
          student: "Family patterns vary, no single gene explains most cases, and some people develop mild cerebellar or other signs; many now treat it as a syndrome.",
          advanced: "Pathological studies of the cerebellum disagree on whether there is a consistent neurodegenerative change, and newer classifications separate pure essential tremor from essential tremor plus other soft signs.",
        },
        discriminate: "A consistent pathological or genetic marker across affected families would support a single disease.",
        limits: "Diagnosis is clinical, so studies may include people with dystonic tremor or early Parkinson's disease.",
        claims: ["NEP-TRM-010"],
      },
    ],
  },
  sources: [S.ng71, S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-TRM-010", text: "Motor control by basal ganglia and cerebellar loops; physiological and enhanced physiological tremor and their causes; essential tremor features and network theory; nigral dopamine loss and drug-induced parkinsonism; cerebellar intention tremor; classification by rest, postural and intention tremor; debate on essential tremor as a syndrome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-TRM-001", text: "NICE NG127: suspect essential tremor in an adult with a symmetrical postural tremor and no features of parkinsonism; review regular medicines, check thyroid function and assess alcohol use with a tool such as AUDIT. Refer for neurological assessment only if symptoms are disabling and first-line treatment (as in the BNF) is ineffective or not tolerated; consider a movement disorder clinic for troublesome head tremor. Refer parkinsonian, asymmetric tremor, or tremor with stiffness, slowness, balance or gait problems for neurological assessment before treatment.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.15.1 to 1.15.4", review: "unreviewed" },
    { id: "NEP-TRM-002", text: "Inform the DVLA at diagnosis; refer quickly and untreated; clinical diagnosis by UK Brain Bank criteria, reviewed every 6 to 12 months; SPECT only to separate essential tremor; no structural MRI to diagnose PD; never stop medicines abruptly, no drug holidays, timed medicines in hospital; levodopa when motor symptoms affect quality of life, otherwise a choice with dopamine agonists or MAO-B inhibitors; no ergot agonist first line; warnings on impulse control, sleep and psychosis; adjuncts for fluctuations, amantadine for dyskinesia, no anticholinergics; orthostatic hypotension, hallucination and Parkinson dementia management; physiotherapy and occupational therapy.", source: "nice-ng71", locator: "Recommendations 1.1.7, 1.2.2 to 1.2.13, 1.3.2 to 1.3.14, 1.4.8, 1.5.1, 1.5.8 to 1.5.24, 1.7.1 to 1.7.6", review: "unreviewed" },
    { id: "NEP-TRM-020", text: "Clinical classification of tremor on examination; thyroid function, glucose, renal and liver function and drug levels; urgent assessment for lithium toxicity; refer suspected Parkinson's disease untreated to a specialist; propranolol first line and primidone as alternative for disabling essential tremor; imaging when cerebellar signs or uncertain parkinsonism; deep brain stimulation for refractory tremor. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
