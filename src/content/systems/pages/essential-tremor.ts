import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Essential tremor. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against a guideline.
 */
export const essentialTremor: TopicPage = {
  slug: "essential-tremor",
  vignette: {
    text:
      "A 54-year-old joiner has had shaky hands for about six years, slowly getting worse. Both hands shake when he lifts a cup or uses a screwdriver, and his signature has become large and wobbly. His hands are still when resting in his lap. He has noticed that a pint of beer steadies them for an hour or two. His mother had 'the shakes' from her fifties. He walks normally, with a good arm swing, and his movements are quick. His wife has noticed a slight nodding of his head.",
    question: "When does this tremor appear and when does it vanish, and how does that separate it from Parkinson's disease?",
    reveal:
      "Essential tremor. It is an action tremor: present when holding a posture or moving, absent at rest, affecting both hands and sometimes the head and voice, with a family history and a response to alcohol. Parkinson's disease gives a tremor at rest, usually starting on one side, with slowness and stiffness. If the tremor limits him, propranolol is the usual first medicine.",
  },
  summary: {
    beginner:
      "Essential tremor is a common condition that makes the hands shake when they are being used, for example when pouring a drink or writing. It often runs in families, gets slowly worse over years and may also affect the head or voice. It is not Parkinson's disease and does not damage other brain functions. Mild tremor needs no treatment; medicines such as propranolol can help when it interferes with daily life.",
    student:
      "The commonest movement disorder: a bilateral, largely symmetrical postural and kinetic tremor of the upper limbs, of long duration, with or without head (nodding or shaking) and voice tremor, and no other neurological signs. About half of patients have a family history consistent with autosomal dominant inheritance. It typically improves transiently with alcohol and worsens with anxiety, fatigue and caffeine. Diagnosis is clinical after excluding enhanced physiological tremor (thyrotoxicosis, medicines), Parkinson's disease, dystonic and cerebellar tremor, and Wilson's disease in younger patients. First-line treatment, when needed, is propranolol; primidone is the main alternative. Severe, drug-resistant tremor may be treated by thalamic deep brain stimulation or focused ultrasound thalamotomy.",
    advanced:
      "The tremor is thought to arise from abnormal oscillation in the cerebello-thalamo-cortical circuit, but whether essential tremor is a single disease, and whether it is neurodegenerative, is debated. Subtle additional signs (mild gait ataxia, questionable dystonia, rest tremor in long-standing disease) are recognised and labelled 'essential tremor plus'. A rest component in advanced essential tremor and a re-emergent postural tremor in Parkinson's disease mean that the two can be confused; dopamine transporter imaging is normal in essential tremor.",
  },
  normal: {
    beginner: "Everyone has a tiny, invisible tremor. The brain keeps movements smooth by constantly correcting them through a loop that includes the cerebellum.",
    student:
      "Smooth, accurate movement relies on the cerebellum comparing intended with actual movement and correcting motor cortex output through the thalamus. A low-amplitude physiological tremor is normal and is enhanced by adrenergic stimulation.",
    advanced: "The inferior olive, cerebellar cortex, deep cerebellar nuclei and ventral intermediate thalamic nucleus form a loop with intrinsic rhythmic properties, normally damped by GABAergic inhibition.",
  },
  keyPoints: [
    "Action tremor (postural and kinetic), both hands, absent at rest: essential tremor.",
    "Family history and temporary relief with alcohol are typical.",
    "Rest tremor, asymmetry, slowness and stiffness point to Parkinson's disease instead.",
    "Check thyroid function and the medicines list in every new tremor.",
    "Propranolol first line if treatment is wanted; avoid in asthma.",
  ],
  mechanism: [
    {
      id: "genes",
      kind: "trigger",
      label: "Inherited tendency and ageing",
      why: {
        beginner: "It often runs in families and becomes commoner and more noticeable with age.",
        student: "Familial in about half, with an autosomal dominant pattern and variable penetrance; no single causative gene explains most cases. Onset can be at any age, with peaks in early adulthood and later life.",
      },
      claims: ["NEU-ET-010"],
    },
    {
      id: "oscillator",
      kind: "process",
      label: "Abnormal rhythmic activity in the cerebello-thalamo-cortical circuit",
      from: [{ id: "genes", verb: "is thought to produce", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The brain loop that smooths movement starts to pulse in a regular rhythm. Why is not fully understood.",
        student: "Evidence points to oscillation within the olivo-cerebellar and cerebello-thalamo-cortical pathways, possibly from reduced GABAergic inhibition in the cerebellum. The exact origin is not established.",
      },
      claims: ["NEU-ET-010"],
    },
    {
      id: "drive",
      kind: "process",
      label: "Rhythmic drive to muscles when they are active",
      from: [{ id: "oscillator", verb: "sends", type: "causes" }],
      predict: "The oscillation passes down the motor pathway only when muscles are being driven. When should the tremor be absent?",
      why: {
        beginner: "The pulsing rides on top of the signals that tell muscles to work, so shaking appears when the arms are in use and stops when they are relaxed.",
        student: "The oscillation modulates motor cortex output through the thalamus, so it appears with voluntary muscle activation: holding a posture against gravity or moving towards a target. Fully relaxed, supported limbs are still.",
      },
      claims: ["NEU-ET-010"],
    },
    {
      id: "hands",
      kind: "symptom",
      label: "Shaky hands when writing, pouring or eating",
      from: [{ id: "drive", verb: "is noticed as", type: "causes" }],
      why: "Difficulty with fine tasks: handwriting becomes large and tremulous (unlike the small writing of Parkinson's disease), drinks spill, cutlery and tools are hard to control.",
      claims: ["NEU-ET-010"],
    },
    {
      id: "sign",
      kind: "sign",
      label: "Bilateral postural and kinetic tremor; head and voice tremor",
      from: [{ id: "drive", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Both hands shake when held out or reaching for something. The head may nod and the voice may quaver.",
        student: "Seen with arms outstretched and on finger-nose testing, without the worsening at the target or the other signs of cerebellar disease. Spiral drawing is tremulous. Tone, speed of movement, gait and arm swing are normal.",
      },
      claims: ["NEU-ET-010"],
    },
    {
      id: "adrenergic",
      kind: "process",
      label: "Stress, fatigue and caffeine increase the tremor; alcohol damps it",
      from: [{ id: "drive", verb: "is modulated, so that", type: "worsens" }],
      why: {
        beginner: "Nerves, tiredness and coffee make it worse. A small alcoholic drink often calms it for a while.",
        student: "Peripheral beta-adrenergic stimulation amplifies tremor, which is the rationale for propranolol. Alcohol suppresses it transiently, probably through central GABAergic effects, with rebound worsening afterwards.",
      },
      claims: ["NEU-ET-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Normal thyroid function; normal dopamine transporter scan",
      from: [{ id: "oscillator", verb: "leaves", type: "reveals" }],
      why: "There is no diagnostic test. Investigations are normal and serve to exclude thyrotoxicosis, Wilson's disease and, where there is doubt, dopaminergic degeneration.",
      claims: ["NEU-ET-010"],
    },
    {
      id: "disability",
      kind: "complication",
      label: "Loss of function, embarrassment and social withdrawal",
      from: [
        { id: "hands", verb: "as it progresses causes", type: "risk" },
        { id: "adrenergic", verb: "in company worsens", type: "worsens" },
      ],
      why: "Tremor slowly increases in amplitude over years. It can end a manual career, make eating in public distressing and lead to anxiety, low mood or reliance on alcohol.",
      claims: ["NEU-ET-010"],
    },
  ],
  mindMap: [
    { label: "Typical features", items: ["Both hands", "Present on posture and action", "Absent at rest", "Head or voice tremor", "Family history", "Better with alcohol"] },
    { label: "Other tremors", items: ["Parkinson's disease (rest)", "Enhanced physiological tremor", "Drug-induced tremor", "Cerebellar intention tremor", "Dystonic tremor", "Functional tremor", "Wilson's disease"] },
    { label: "Medicines that cause tremor", items: ["Salbutamol", "Sodium valproate", "Lithium", "Ciclosporin and tacrolimus", "Levothyroxine in excess", "Selective serotonin reuptake inhibitors", "Caffeine"] },
    { label: "Treatment", items: ["Explanation and reassurance", "Propranolol", "Primidone", "Occupational therapy aids", "Botulinum toxin for head or voice tremor", "Deep brain stimulation", "Focused ultrasound thalamotomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Shaking of both hands when using them", node: "hands", presents: ["tremor"] },
      { text: "Untidy, large handwriting; spilling drinks", node: "hands", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
      { text: "Quavering voice", node: "sign", presents: ["hoarseness-and-voice-change"] },
      { text: "Worse when anxious, tired or being watched", node: "adrenergic", presents: ["feeling-anxious"] },
      { text: "Improves for a short time after alcohol", node: "adrenergic" },
    ],
    signs: [
      { text: "Symmetrical tremor with arms outstretched and on finger-nose testing", node: "sign", presents: ["involuntary-movements"] },
      { text: "Head tremor: nodding or side to side", node: "sign" },
      { text: "No tremor at rest, no rigidity, no bradykinesia, normal gait", node: "drive" },
      { text: "Tremulous spiral drawing", node: "hands" },
    ],
    labs: [
      { text: "Thyroid function normal", node: "tests" },
      { text: "Dopamine transporter imaging normal (only if performed)", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and neurological examination: tremor at rest, on posture and on action; tone, speed of movement, gait; handwriting and spiral drawing",
        shows: {
          beginner: "Watching when the hands shake, and checking for stiffness or slowness, is how the diagnosis is made.",
          student: "Characterises the tremor and looks for parkinsonism, dystonia, cerebellar signs and neuropathy. Include family history, alcohol response and effect on daily life.",
        },
        node: "sign",
        claims: ["NEU-ET-001", "NEU-ET-020"],
      },
      { test: "Medicines and substance review: beta-agonists, valproate, lithium, antidepressants, caffeine, alcohol", shows: "Drug-induced and enhanced physiological tremor are common and reversible.", node: "adrenergic", claims: ["NEU-ET-001", "NEU-ET-020"] },
    ],
    confirmatory: [
      { test: "Thyroid function tests; urea and electrolytes, liver function and glucose", shows: "Thyrotoxicosis and metabolic causes of enhanced physiological tremor.", node: "tests", claims: ["NEU-ET-001", "NEU-ET-020"] },
      { test: "Serum caeruloplasmin and copper studies in a young patient", shows: "Wilson's disease, a treatable cause of tremor that must not be missed in younger adults.", node: "tests", claims: ["NEU-ET-020"] },
    ],
    definitive: [
      { test: "Specialist review, with dopamine transporter imaging if Parkinson's disease cannot be excluded clinically", shows: "Normal uptake supports essential tremor; reduced striatal uptake indicates a degenerative parkinsonian disorder. Brain imaging is reserved for atypical features such as unilateral tremor, sudden onset or other signs.", node: "tests", claims: ["NEU-ET-001", "NEU-ET-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the diagnosis and that it is not Parkinson's disease; no treatment is needed if the tremor is not troublesome", claims: ["NEU-ET-020"] },
    ],
    firstLine: [
      { action: "Reduce aggravating factors: caffeine, sleep loss, tremor-inducing medicines where there is an alternative; occupational therapy for weighted cutlery, wrist weights and adapted pens", claims: ["NEU-ET-020"] },
      { action: "Propranolol when tremor interferes with function, taken regularly or before specific activities; contraindicated in asthma and used with caution in heart block, bradycardia and diabetes treated with insulin", claims: ["NEU-ET-020"] },
    ],
    definitive: [
      { action: "Primidone as an alternative or addition, started at a low dose because of sedation and nausea", claims: ["NEU-ET-020"] },
      { action: "Specialist options if these fail: other medicines such as topiramate or gabapentin; botulinum toxin injections for head or voice tremor", claims: ["NEU-ET-020"] },
      { action: "Advise against using alcohol as treatment; ask about mood and work, and about driving if control of the vehicle is affected", claims: ["NEU-ET-020"] },
    ],
    escalation: [
      { action: "Severe, disabling tremor despite medicines: referral to a functional neurosurgery service for deep brain stimulation of the ventral intermediate nucleus of the thalamus or MRI-guided focused ultrasound thalamotomy", claims: ["NEU-ET-020"] },
    ],
  },
  reasoning: [
    { answer: "The cerebellum and thalamus smooth movement by continuously correcting motor output; a small physiological tremor is normal." },
    { answer: "An inherited tendency leads to abnormal rhythmic activity in the cerebello-thalamo-cortical circuit." },
    { answer: "The rhythm is passed to active muscles, producing a slowly progressive action tremor that adrenergic drive amplifies." },
    { answer: "Years of bilateral hand tremor on use, sometimes with head or voice tremor, a family history and improvement with alcohol." },
    { answer: "Parkinson's disease, enhanced physiological tremor (thyrotoxicosis, anxiety, medicines), cerebellar disease, dystonic tremor, functional tremor, Wilson's disease." },
    { answer: "Not essential tremor if there is sudden onset, a unilateral or rest tremor, bradykinesia, rigidity, gait disturbance, cerebellar signs, or onset under 40 with liver or psychiatric features." },
    { answer: "Treat only when function or wellbeing is affected: remove aggravating factors, then propranolol or primidone, with surgery for severe resistant tremor." },
    { answer: "Asthma rules out propranolol; a rest tremor with slowness redirects to Parkinson's disease; a young patient needs Wilson's disease excluded." },
  ],
  twist: {
    change: "The tremor instead began eight months ago in the right hand only, is most obvious when the hand rests on his lap and settles when he reaches for a cup. His handwriting has become small, and his right arm does not swing when he walks.",
    consequence: "A unilateral rest tremor with micrographia and reduced arm swing indicates Parkinson's disease. He should be referred untreated to a specialist in movement disorders; propranolol is not the answer.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why propranolol reduces essential tremor although the abnormal rhythm originates in the brain.",
      prompt: "Where is the oscillation generated, and what amplifies it?",
      keyPoints: ["Central oscillator in the cerebello-thalamo-cortical circuit", "Tremor amplitude is amplified peripherally by beta-adrenergic stimulation of muscle", "Non-selective beta-blockade reduces this amplification", "Amplitude falls; the underlying rhythm is not abolished"],
      model: "The rhythm is generated centrally, but the size of the tremor at the limb depends partly on beta-2 adrenergic effects on muscle spindles and muscle. Propranolol, a non-selective beta-blocker, damps this peripheral amplification and may have some central action, so amplitude falls without removing the oscillator.",
      rule: "Propranolol turns down the volume, not the tune.",
    },
    q2: {
      kind: "recognition",
      stem: "A 31-year-old woman has a fine tremor of both outstretched hands for three months, with weight loss, palpitations and heat intolerance. Her resting pulse is 108 beats per minute.",
      prompt: "What type of tremor is this, and what is the first test?",
      keyPoints: ["Fine, fast postural tremor of recent onset", "Enhanced physiological tremor", "Systemic features of thyrotoxicosis", "Thyroid function tests"],
      model: "Enhanced physiological tremor from thyrotoxicosis. The short history and systemic features argue against essential tremor. Thyroid function tests are the first investigation.",
      answerLabel: "Enhanced physiological tremor",
      rule: "New tremor: check the thyroid and the drug chart.",
    },
    q3: {
      kind: "management",
      stem: "A 60-year-old teacher with essential tremor finds writing on the board and drinking in the staff room increasingly difficult. She has well-controlled hypertension, no asthma and a pulse of 76 beats per minute. She wants treatment.",
      lead: "Which medicine is the most appropriate first choice?",
      options: [
        { text: "Propranolol", why: "Correct. A non-selective beta-blocker is first line when there are no contraindications." },
        { text: "Co-careldopa", why: "Treats Parkinson's disease; ineffective in essential tremor.", errorType: "discrimination" },
        { text: "Diazepam", why: "Risk of dependence and sedation; not a first-line treatment.", errorType: "application" },
        { text: "Procyclidine", why: "An antimuscarinic used for drug-induced parkinsonism and dystonia.", errorType: "mechanism" },
        { text: "Advise a glass of wine before work", why: "Alcohol gives short-lived relief with rebound and a risk of dependence.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Primidone is the main alternative. Treatment aims to reduce the tremor enough to restore function; it rarely abolishes it.",
      rule: "Troublesome essential tremor: propranolol.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 67-year-old man has a tremor of the hands.",
      lead: "Which finding most strongly suggests Parkinson's disease over essential tremor?",
      options: [
        { text: "Tremor most marked at rest and reduced on movement, with slowed finger tapping", why: "Correct. Rest tremor with bradykinesia defines parkinsonism." },
        { text: "Tremor present when holding a cup", why: "Typical of essential tremor.", errorType: "discrimination" },
        { text: "A parent with a similar tremor", why: "Family history is typical of essential tremor.", errorType: "knowledge" },
        { text: "Head tremor", why: "Common in essential tremor; uncommon in Parkinson's disease, where jaw or chin tremor is more usual.", errorType: "discrimination" },
        { text: "Improvement after alcohol", why: "Characteristic of essential tremor.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Parkinson's disease is also typically asymmetrical, with rigidity, small handwriting and reduced arm swing.",
      rule: "Rest and slow: Parkinson's. Action and brisk: essential.",
    },
    q5: {
      kind: "management",
      stem: "A 45-year-old man with essential tremor that interferes with his work as an electrician asks for treatment. He has asthma, for which he uses a regular inhaled corticosteroid and salbutamol most days.",
      lead: "Which is the most appropriate plan?",
      options: [
        { text: "Offer primidone and review his asthma control and salbutamol use", why: "Correct. Propranolol is contraindicated in asthma, and frequent salbutamol worsens tremor." },
        { text: "Propranolol at a low dose", why: "Non-selective beta-blockers can cause severe bronchospasm in asthma at any dose.", errorType: "application" },
        { text: "Refer immediately for deep brain stimulation", why: "Reserved for severe tremor after medicines have failed.", errorType: "sequencing" },
        { text: "Stop his inhaled corticosteroid", why: "The steroid is not the cause, and stopping it would worsen his asthma.", errorType: "mechanism" },
        { text: "Start levodopa", why: "Not effective in essential tremor.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Better asthma control reduces the need for a beta-agonist, which itself enhances tremor.",
      rule: "Asthma: no propranolol.",
      safetyCritical: true,
    },
  },
  levels: {
    "Inherited tendency and ageing": { beginner: "Runs in families; commoner with age" },
    "Abnormal rhythmic activity in the cerebello-thalamo-cortical circuit": { beginner: "A movement-smoothing brain loop starts to pulse" },
    "Rhythmic drive to muscles when they are active": { beginner: "The pulse reaches muscles that are in use" },
    "Shaky hands when writing, pouring or eating": { beginner: "Hands shake during tasks" },
    "Bilateral postural and kinetic tremor; head and voice tremor": { beginner: "Both hands shake when held out or moving; head and voice may too" },
    "Stress, fatigue and caffeine increase the tremor; alcohol damps it": { beginner: "Worse with nerves and coffee; calmer after a drink" },
    "Normal thyroid function; normal dopamine transporter scan": { beginner: "Tests come back normal" },
    "Loss of function, embarrassment and social withdrawal": { beginner: "Daily tasks and confidence suffer" },
  },
  enquiry: {
    opening: "Essential tremor is the commonest movement disorder, yet there is no agreed lesion to find under the microscope.",
    questions: [
      {
        question: "Why does a small amount of alcohol calm essential tremor for an hour or two?",
        status: "debated",
        answer: {
          beginner: "Alcohol seems to quieten the over-active brain loop for a short while. It wears off, the tremor can rebound, and regular use is harmful, so it is not a treatment.",
          student: "Alcohol enhances GABAergic inhibition, and one model holds that reduced inhibition within the cerebellum lets the olivo-cerebellar circuit oscillate. Restoring inhibition would damp the rhythm. The effect is central: it is not reproduced by alcohol infused into the limb.",
          advanced: "Post-mortem studies report changes in cerebellar Purkinje cells in some patients, which has been read as evidence of a neurodegenerative process, but the findings are not consistent across centres. Whether the primary abnormality is cerebellar degeneration, a functional disturbance of inhibition, or several disorders sharing one clinical picture is unresolved.",
        },
        discriminate: "If reduced cerebellar GABAergic tone is central, medicines that selectively enhance the relevant GABA receptors should suppress tremor without sedation; consistent Purkinje cell loss across cohorts would favour degeneration.",
        limits: "Pathological series are small and come from few centres, and not all patients respond to alcohol.",
        claims: ["NEU-ET-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-ET-010", text: "Clinical definition of essential tremor as a bilateral action tremor with possible head and voice involvement; inheritance; proposed origin in the olivo-cerebellar and cerebello-thalamo-cortical circuits and its uncertainty; adrenergic amplification and the effect of alcohol; natural history; features that distinguish it from Parkinson's disease, enhanced physiological, drug-induced, cerebellar and dystonic tremor and Wilson's disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-ET-001", text: "NICE NG127: suspect essential tremor in an adult with a symmetrical postural tremor and no features of parkinsonism; review regular medicines, check thyroid function and assess alcohol use with a tool such as AUDIT. Refer for neurological assessment only if symptoms are disabling and first-line treatment (as in the BNF) is ineffective or not tolerated; consider a movement disorder clinic for troublesome head tremor. Refer parkinsonian, asymmetric tremor, or tremor with stiffness, slowness, balance or gait problems for neurological assessment before treatment.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.15.1 to 1.15.4", review: "unreviewed" },
    { id: "NEU-ET-020", text: "Clinical diagnosis with medicines review, thyroid function and other blood tests, caeruloplasmin in younger patients, and dopamine transporter imaging only when Parkinson's disease cannot be excluded; no treatment for mild tremor; propranolol first line with its contraindications; primidone as alternative; topiramate, gabapentin and botulinum toxin as specialist options; advice about alcohol; deep brain stimulation of the thalamus or focused ultrasound thalamotomy for severe drug-resistant tremor. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
