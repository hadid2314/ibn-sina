import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Unsteadiness (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 * Vertigo, dizziness and falls have their own presentation pages.
 */
export const unsteadiness: TopicPage = {
  slug: "unsteadiness",
  vignette: {
    text:
      "A 66-year-old man has become increasingly unsteady over six months, especially in the dark and in the shower when he closes his eyes to wash his hair. He has numb, tingling feet. He has type 2 diabetes treated with metformin for many years and a past partial gastrectomy. When he stands with his feet together he is steady with his eyes open but sways and nearly falls when he closes them.",
    question: "What is causing his unsteadiness, and what should be done first?",
    reveal:
      "Unsteadiness worse in the dark and with eyes closed, a positive Romberg test and numb feet indicate a sensory ataxia from loss of proprioception. In a man on long-term metformin with a past gastrectomy, vitamin B12 deficiency (affecting dorsal columns and peripheral nerves) is a key treatable cause, alongside diabetic neuropathy. Check B12, folate, full blood count, glucose control and other neuropathy bloods, start B12 replacement if low, and address falls risk.",
  },
  summary: {
    beginner:
      "Staying upright depends on three kinds of information: what you see, what your inner ear senses about movement, and what your feet and joints feel. The balance centre at the back of the brain (the cerebellum) combines them. Unsteadiness happens when any of these fails: damage to the cerebellum, numb feet, an inner ear problem, weak or stiff legs, or a drop in blood pressure on standing.",
    student:
      "Classify by source. Cerebellar ataxia (alcohol, stroke, multiple sclerosis (MS), tumour, drugs such as phenytoin, hereditary): broad-based gait, nystagmus, dysarthria, intention tremor; Romberg not the key sign because they are unsteady with eyes open. Sensory ataxia (peripheral neuropathy, B12 deficiency, dorsal column disease): worse in the dark, positive Romberg, lost joint position sense. Vestibular (vestibular neuritis, benign paroxysmal positional vertigo (BPPV), Ménière disease): vertigo, nystagmus, veering. Also parkinsonism, normal-pressure hydrocephalus, cord compression, weakness, orthostatic hypotension, visual loss, and multiple causes together in older people. Acute vertigo with unsteadiness may be a posterior circulation stroke.",
    advanced:
      "In acute vestibular syndrome, a normal head impulse test with direction-changing nystagmus or skew deviation points to a central (often cerebellar or brainstem stroke) rather than peripheral cause, and an early CT can miss posterior fossa infarction. Midline (vermis) cerebellar lesions cause truncal and gait ataxia with few limb signs, so a normal finger-nose test does not exclude cerebellar disease; always watch the patient walk.",
  },
  normal: {
    beginner: "The eyes, inner ears and feet send signals to the cerebellum, which keeps adjusting the muscles to hold you upright.",
    student:
      "Balance integrates visual input, vestibular input (semicircular canals and otoliths) and proprioception (dorsal columns and spinocerebellar tracts). The cerebellum coordinates postural and limb movements; any two intact inputs usually maintain balance.",
    advanced: "Romberg's test removes vision: someone relying on vision to compensate for lost proprioception falls, whereas cerebellar ataxia is present with eyes open.",
  },
  keyPoints: [
    "Watch the patient walk: gait reveals more than any single test.",
    "Unsteady with eyes open, broad-based gait, nystagmus: cerebellar.",
    "Worse in the dark, positive Romberg, numb feet: sensory ataxia; check B12.",
    "Sudden vertigo with ataxia, headache or new neurological signs: think posterior circulation stroke.",
    "Check lying and standing blood pressure, medicines and alcohol.",
    "In older people, unsteadiness often has several causes; assess falls risk.",
  ],
  mechanism: [
    {
      id: "inputs",
      kind: "trigger",
      label: "Cerebellum integrates visual, vestibular and proprioceptive input",
      why: {
        beginner: "Your eyes, inner ears and feet tell the brain where you are; the cerebellum uses this to keep you steady.",
        student: "Two of three inputs usually suffice; the cerebellum times and scales corrective muscle activity.",
      },
      claims: ["NEP-UNS-010"],
    },
    {
      id: "cerebellar",
      kind: "process",
      label: "Cerebellar damage disrupts coordination",
      from: [{ id: "inputs", verb: "fails to be integrated after", type: "causes" }],
      why: {
        beginner: "Alcohol, a stroke, multiple sclerosis or a growth damages the balance centre.",
        student: "Alcohol (vermis), stroke, MS, tumour, drugs (phenytoin, lithium), hypothyroidism, paraneoplastic and inherited ataxias.",
      },
      claims: ["NEP-UNS-010"],
    },
    {
      id: "ataxia",
      kind: "sign",
      label: "Broad-based ataxic gait with nystagmus and dysarthria",
      from: [{ id: "cerebellar", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "The person walks with feet apart, staggering, and may have jerky eyes and slurred speech, even with eyes open.",
        student: "Gait ataxia, heel-shin ataxia, intention tremor, dysdiadochokinesia, nystagmus, scanning speech; signs are ipsilateral to a hemisphere lesion.",
      },
      claims: ["NEP-UNS-010"],
    },
    {
      id: "proprio",
      kind: "process",
      label: "Loss of proprioception from nerves or dorsal columns",
      from: [{ id: "inputs", verb: "is deprived of position sense by", type: "causes" }],
      predict: "Why would this man be steady with his eyes open but fall when he closes them?",
      why: {
        beginner: "Numb feet cannot tell the brain where the ground is, so the eyes have to do the work.",
        student: "Peripheral neuropathy (diabetes, alcohol, B12), subacute combined degeneration of the cord, tabes dorsalis, cord compression.",
      },
      claims: ["NEP-UNS-010"],
    },
    {
      id: "romberg",
      kind: "sign",
      label: "Positive Romberg test, worse in the dark",
      from: [{ id: "proprio", verb: "is unmasked when vision is removed:", type: "reveals" }],
      why: {
        beginner: "Standing with feet together, the person sways or falls when they close their eyes.",
        student: "Lost joint position and vibration sense; high-stepping or stamping gait; reflexes may be absent.",
      },
      claims: ["NEP-UNS-010"],
    },
    {
      id: "b12",
      kind: "lab",
      label: "Low B12 or abnormal nerve conduction",
      from: [{ id: "proprio", verb: "is explained by", type: "reveals" }],
      why: {
        beginner: "Blood tests may show low vitamin B12; nerve tests show damaged nerves.",
        student: "B12, folate, full blood count (macrocytosis), HbA1c, thyroid function, renal and liver function; nerve conduction studies for neuropathy.",
      },
      claims: ["NEP-UNS-010", "NEP-UNS-020"],
    },
    {
      id: "vestibular",
      kind: "process",
      label: "Vestibular input is lost or mismatched",
      from: [{ id: "inputs", verb: "receives false movement signals when", type: "causes" }],
      why: {
        beginner: "An inner ear problem tells the brain you are moving when you are not.",
        student: "Vestibular neuritis, BPPV, Ménière disease, ototoxic drugs; central causes include brainstem or cerebellar stroke.",
      },
      claims: ["NEP-UNS-010"],
    },
    {
      id: "vertigo",
      kind: "symptom",
      label: "Vertigo with nystagmus and veering",
      from: [{ id: "vestibular", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The room seems to spin, the eyes flick and the person tends to fall to one side.",
        student: "Peripheral: unidirectional horizontal nystagmus, abnormal head impulse, may have hearing loss or tinnitus. Central: direction-changing or vertical nystagmus, normal head impulse, other brainstem signs.",
      },
      claims: ["NEP-UNS-010"],
    },
    {
      id: "falls",
      kind: "complication",
      label: "Falls, fractures and posterior circulation stroke missed",
      from: [
        { id: "ataxia", verb: "leads to", type: "risk" },
        { id: "romberg", verb: "leads to", type: "risk" },
        { id: "vertigo", verb: "if central and missed leads to", type: "risk" },
      ],
      why: {
        beginner: "Unsteady people fall and break bones; a stroke in the back of the brain can be mistaken for an ear problem.",
        student: "Hip fracture and head injury; cerebellar infarction can swell and compress the brainstem or cause hydrocephalus.",
      },
      claims: ["NEP-UNS-010", "NEP-UNS-020"],
    },
  ],
  mindMap: [
    { label: "Cerebellar", items: ["Alcohol", "Stroke", "Multiple sclerosis", "Tumour", "Phenytoin or lithium", "Hypothyroidism", "Inherited ataxia"] },
    { label: "Sensory", items: ["Diabetic neuropathy", "B12 deficiency", "Alcoholic neuropathy", "Cord compression", "Tabes dorsalis"] },
    { label: "Vestibular", items: ["Vestibular neuritis", "BPPV", "Ménière disease", "Ototoxic drugs", "Posterior circulation stroke"] },
    { label: "Other", items: ["Orthostatic hypotension", "Parkinsonism", "Normal-pressure hydrocephalus", "Leg weakness", "Visual impairment", "Sedative medicines"] },
    { label: "Red flags", items: ["Sudden onset", "Headache or neck pain", "New neurological signs", "Inability to walk", "Vertical or direction-changing nystagmus", "Rapid progression"] },
    { label: "Key tests", items: ["Gait and Romberg", "Cerebellar examination", "Lying and standing blood pressure", "B12 and glucose", "MRI brain", "Nerve conduction studies"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset and course: sudden, episodic or progressive", node: "inputs", claims: ["NEP-UNS-010"] },
      { text: "Worse in the dark or with eyes closed; numb or tingling feet", node: "romberg", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Spinning, hearing loss, tinnitus, symptoms with head movement", node: "vertigo", presents: ["vertigo", "hearing-loss", "tinnitus"] },
      { text: "Slurred speech, double vision, headache", node: "cerebellar", presents: ["speech-and-language-problems", "diplopia", "headache"] },
      { text: "Light-headed on standing, alcohol intake, medicines", node: "inputs", presents: ["dizziness", "blackouts-and-faints"] },
      { text: "Previous falls and injuries", node: "falls", presents: ["falls"] },
    ],
    signs: [
      { text: "Broad-based gait, nystagmus, intention tremor, heel-shin ataxia", node: "ataxia", presents: ["tremor"] },
      { text: "Positive Romberg, lost vibration and joint position sense, absent ankle reflexes", node: "romberg" },
      { text: "Nystagmus pattern and head impulse test", node: "vertigo" },
      { text: "Postural drop in blood pressure; parkinsonism; leg weakness", node: "inputs" },
    ],
    labs: [
      { text: "B12, folate, full blood count, HbA1c, thyroid function", node: "b12" },
      { text: "MRI brain for cerebellar signs or central features", node: "cerebellar" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Gait, Romberg, cerebellar, sensory and eye movement examination; lying and standing blood pressure",
        shows: {
          beginner: "Watching the person walk and stand shows which part of the balance system is failing.",
          student: "Distinguishes cerebellar, sensory and vestibular ataxia and finds orthostatic hypotension, parkinsonism or weakness.",
        },
        node: "inputs",
        claims: ["NEP-UNS-002", "NEP-UNS-020"],
      },
      { test: "Bloods: B12, folate, full blood count, glucose or HbA1c, thyroid, renal and liver function; review medicines and alcohol", shows: "Reversible metabolic, nutritional and drug causes.", node: "b12", claims: ["NEP-UNS-003", "NEP-UNS-020"] },
    ],
    confirmatory: [
      { test: "Urgent MRI brain (CT may miss posterior fossa infarcts) for sudden ataxia or central features", shows: "Cerebellar or brainstem stroke, haemorrhage, tumour, demyelination.", node: "cerebellar", claims: ["NEP-UNS-004", "NEP-UNS-020"] },
      { test: "Head impulse test, nystagmus and skew assessment by a trained clinician; Dix-Hallpike for positional vertigo", shows: "Peripheral versus central vestibular cause; BPPV.", node: "vertigo", claims: ["NEP-UNS-001", "NEP-UNS-020"] },
    ],
    definitive: [
      { test: "Nerve conduction studies, spinal MRI, audiology and vestibular testing as directed", shows: "Neuropathy, cord disease, Ménière disease or vestibular hypofunction.", node: "proprio", claims: ["NEP-UNS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sudden unsteadiness with headache, new neurological signs or central eye signs: treat as possible posterior circulation stroke; urgent imaging and stroke team", claims: ["NEP-UNS-004", "NEP-UNS-020"] },
      { action: "Suspected Wernicke encephalopathy in a heavy drinker with ataxia and confusion: give parenteral thiamine without delay", claims: ["NEP-UNS-020"] },
    ],
    firstLine: [
      { action: "Correct reversible causes: B12 replacement, review sedatives, antihypertensives and alcohol, treat hypothyroidism", claims: ["NEP-UNS-003", "NEP-UNS-020"] },
      { action: "BPPV: repositioning manoeuvre (Epley); vestibular neuritis: short-term symptom relief and early mobilisation", claims: ["NEP-UNS-001", "NEP-UNS-020"] },
    ],
    definitive: [
      { action: "Falls assessment and physiotherapy, including vestibular rehabilitation and walking aids; home hazard review", claims: ["NEP-UNS-002", "NEP-UNS-020"] },
      { action: "Treat the underlying neurological disease with specialist input", claims: ["NEP-UNS-020"] },
    ],
    escalation: [
      { action: "Progressive ataxia, cord signs or unexplained neuropathy: neurology referral; drowsiness after cerebellar stroke: urgent neurosurgical opinion", claims: ["NEP-UNS-020"] },
    ],
  },
  reasoning: [
    { answer: "Balance needs vision, vestibular input and proprioception, integrated by the cerebellum and acted on by strong limbs." },
    { answer: "The cerebellum is damaged, proprioception is lost, vestibular signals are false, or blood pressure, strength or vision fail." },
    { answer: "Ataxic gait, sensory ataxia or vertigo; falls and fractures follow, and a central cause can threaten life." },
    { answer: "Broad-based gait with nystagmus; positive Romberg with numb feet; vertigo with directional nystagmus; light-headedness on standing." },
    { answer: "Commonest: multifactorial in older people, peripheral neuropathy, vestibular disorders, alcohol, medicines, orthostatic hypotension. Most dangerous: posterior circulation stroke, cerebellar haemorrhage, cord compression, Wernicke encephalopathy, tumour." },
    { answer: "Sudden onset, headache, new neurological signs, inability to walk, vertical or direction-changing nystagmus, confusion in a drinker." },
    { answer: "Localise the failing input by examination, exclude stroke when acute, correct reversible causes, then reduce falls risk." },
    { answer: "Acute versus chronic onset, central eye signs, alcohol history and B12 status redirect the plan." },
  ],
  twist: {
    change: "Instead, a 59-year-old smoker has sudden severe vertigo, vomiting and inability to walk unaided. His nystagmus changes direction with gaze and his head impulse test is normal.",
    consequence: "These are central features: suspect a cerebellar or brainstem stroke. Arrange urgent MRI and stroke team review; a normal CT does not exclude it.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a positive Romberg test indicates loss of proprioception rather than cerebellar disease.",
      prompt: "What does closing the eyes remove?",
      keyPoints: ["Balance uses vision, vestibular input and proprioception", "With lost proprioception, vision compensates", "Closing the eyes removes the compensation and the patient falls", "Cerebellar patients are unsteady with eyes open"],
      model: "Balance needs at least two of vision, vestibular input and proprioception. When proprioception is lost, vision compensates, so the patient is steady with eyes open but falls when they close them. A cerebellar patient cannot integrate the inputs at all, so is unsteady even with eyes open.",
      rule: "Falls only with eyes shut: sensory ataxia.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old woman has sudden unsteadiness, occipital headache and vomiting. She cannot sit up unsupported and has right-sided limb ataxia.",
      prompt: "What must be excluded and how?",
      keyPoints: ["Acute ataxia with headache", "Cerebellar stroke or haemorrhage", "Urgent imaging, preferably MRI", "Risk of brainstem compression and hydrocephalus"],
      model: "A cerebellar infarct or haemorrhage. Arrange urgent brain imaging (MRI where possible, as CT can miss posterior fossa infarcts) and involve the stroke team; deterioration needs neurosurgical review.",
      answerLabel: "Cerebellar stroke",
      rule: "Acute ataxia plus headache: image the posterior fossa.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 52-year-old man who drinks heavily has a wide-based unsteady gait, worse with eyes open or closed. His arms are relatively well coordinated.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Alcohol-related cerebellar (vermis) degeneration", why: "Correct. Midline damage causes truncal and gait ataxia with relatively spared limbs." },
        { text: "Sensory ataxia from neuropathy", why: "Would be clearly worse with eyes closed.", errorType: "discrimination" },
        { text: "Benign paroxysmal positional vertigo", why: "Brief episodes of vertigo with head movement, not persistent gait ataxia.", errorType: "discrimination" },
        { text: "Parkinson's disease", why: "Narrow-based shuffling gait with bradykinesia.", errorType: "knowledge" },
        { text: "Right cerebellar hemisphere stroke", why: "Would cause right limb ataxia, usually sudden.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The vermis controls truncal posture; alcohol preferentially damages it.",
      rule: "Gait ataxia with good arms: midline cerebellum.",
    },
    q4: {
      kind: "investigation",
      stem: "A 74-year-old woman has gradual unsteadiness, worse in the dark, with numb feet and a positive Romberg test. She takes omeprazole and metformin.",
      lead: "Which test is most useful first?",
      options: [
        { text: "Serum vitamin B12", why: "Correct. B12 deficiency is a treatable cause of sensory ataxia; both medicines lower absorption." },
        { text: "CT head", why: "Does not assess proprioceptive pathways.", errorType: "application" },
        { text: "Dix-Hallpike manoeuvre", why: "For positional vertigo.", errorType: "discrimination" },
        { text: "Audiology", why: "Tests hearing, not proprioception.", errorType: "knowledge" },
        { text: "Echocardiogram", why: "Not relevant to sensory ataxia.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Check B12 with folate, full blood count and HbA1c; nerve conduction studies if unexplained.",
      rule: "Sensory ataxia: check B12.",
    },
    q5: {
      kind: "management",
      stem: "A 65-year-old man has brief spinning episodes lasting under a minute when he rolls over in bed. Dix-Hallpike provokes torsional nystagmus. Neurological examination is otherwise normal.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Epley repositioning manoeuvre", why: "Correct. Treats posterior canal BPPV by moving debris out of the canal." },
        { text: "Long-term prochlorperazine", why: "Vestibular sedatives do not treat BPPV and delay compensation.", errorType: "knowledge" },
        { text: "Urgent MRI brain", why: "Typical BPPV with a normal examination does not need imaging.", errorType: "application" },
        { text: "High-dose steroids", why: "Not a treatment for BPPV.", errorType: "knowledge" },
        { text: "Stop driving permanently", why: "Not required for treatable BPPV.", errorType: "application" },
      ],
      correct: 0,
      explanation: "BPPV is caused by otoconia in a semicircular canal; repositioning clears them.",
      rule: "Positional brief vertigo: Epley.",
    },
  },
  levels: {
    "Cerebellum integrates visual, vestibular and proprioceptive input": { beginner: "Eyes, ears and feet keep you steady" },
    "Cerebellar damage disrupts coordination": { beginner: "The balance centre is damaged" },
    "Broad-based ataxic gait with nystagmus and dysarthria": { beginner: "Staggering walk, jerky eyes" },
    "Loss of proprioception from nerves or dorsal columns": { beginner: "Feet lose position sense" },
    "Positive Romberg test, worse in the dark": { beginner: "Falls with eyes closed" },
    "Low B12 or abnormal nerve conduction": { beginner: "Tests show low B12 or nerve damage" },
    "Vestibular input is lost or mismatched": { beginner: "The inner ear sends wrong signals" },
    "Vertigo with nystagmus and veering": { beginner: "The room spins" },
    "Falls, fractures and posterior circulation stroke missed": { beginner: "Falls, broken bones, missed strokes" },
  },
  enquiry: {
    opening: "Many older people who fall have no single disease to explain it. Balance seems to fail when several small losses add together.",
    questions: [
      {
        question: "Why does unsteadiness in older people so often have several causes at once?",
        status: "established",
        answer: {
          beginner: "Small losses in eyesight, feeling in the feet, inner ear function and muscle strength add up until balance fails.",
          student: "Because two of three inputs usually suffice, a single loss is often compensated; combined age-related decline, medicines and illness exceed that reserve.",
          advanced: "How best to weigh each contributor, and which combination of interventions prevents most falls in a given person, is less certain; multifactorial programmes show benefit in some settings but not all.",
        },
        discriminate: "If unsteadiness were usually single-cause, treating one factor should regularly restore balance; in practice several changes are usually needed.",
        limits: "Falls trials vary in population, intervention and outcome measures.",
        claims: ["NEP-UNS-010"],
      },
    ],
  },
  sources: [S.ng128, S.ng239, S.cksFalls, S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-UNS-010", text: "Integration of visual, vestibular and proprioceptive input by the cerebellum; cerebellar, sensory and vestibular ataxia and their signs; Romberg test; vermis versus hemisphere lesions; causes including alcohol, stroke, MS, neuropathy and B12 deficiency; peripheral versus central vestibular features; falls and complications of cerebellar stroke; multifactorial unsteadiness in older people. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-UNS-001", text: "NICE NG127: for transient rotational vertigo on head movement, offer the Hallpike manoeuvre if a trained professional is available (otherwise refer locally); if BPPV is diagnosed, offer a canalith repositioning manoeuvre such as the Epley manoeuvre unless there is unstable cervical spine disease. BPPV is common after head injury or labyrinthitis. Refer immediately, via local stroke pathways, a sudden acute vestibular syndrome not explained by BPPV or postural hypotension if no one trained in the HINTS test is available. Dizziness without imbalance or focal deficit is unlikely to be serious.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.2.4 to 1.2.6", review: "unreviewed" },
    { id: "NEP-UNS-002", text: "A simple fall results from chronic impairment of cognition, vision, balance or mobility, unlike a collapse from an acute medical problem. Falls are common from 65 and rise with age. A previous fall is one of the strongest risk factors, so ask older people in regular contact with health care about falls in the past year. Other risks: arthritis, diabetes, incontinence, stroke, syncope, Parkinson disease, weakness, poor balance, visual or cognitive impairment, depression, alcohol, polypharmacy and fall-risk drugs, and home hazards. 40 to 60% of falls cause major lacerations, brain injury or fractures. Assess gait and balance in those presenting after a fall, with recurrent falls or other risk factors; offer a comprehensive falls assessment and management programme to those with falls in the past year who meet criteria: strength and balance training, home hazard assessment, vision assessment and medication review or withdrawal. Gait or balance problems without referral criteria: falls prevention exercise and consider home hazard assessment; others: reassess at least yearly.", source: "nice-cks-falls-assessment", locator: "Summary", review: "unreviewed" },
    { id: "NEP-UNS-003", text: "NICE NG239 (over 16s): absence of anaemia or macrocytosis does not rule out B12 deficiency; test when there is a common symptom or sign and a risk factor; total B12 below 180 ng/L (133 pmol/L) or active B12 below 25 pmol/L confirms deficiency, 180 to 350 ng/L or 25 to 70 pmol/L is indeterminate (consider methylmalonic acid), above 350 ng/L or 70 pmol/L makes it unlikely; use active B12 in pregnancy and methylmalonic acid or homocysteine after nitrous oxide use; take samples before treatment but do not delay treatment with megaloblastic anaemia and neurological symptoms; consider anti-intrinsic factor antibodies if autoimmune gastritis is suspected, knowing a negative result does not exclude it, and coeliac serology if the cause is unknown; lifelong intramuscular B12 for autoimmune gastritis, total gastrectomy or complete terminal ileal resection; other malabsorption: consider intramuscular, or oral at least 1 mg a day; diet-related: oral replacement and dietary advice; follow up at 3 months (1 month in pregnancy).", source: "nice-ng239", locator: "Recommendations 1.2.1-1.2.6, 1.3.1-1.3.16 (table 1), 1.4.1-1.4.6, 1.5.1-1.5.17, 1.6.1-1.6.5", review: "unreviewed" },
    { id: "NEP-UNS-004", text: "Over 16s: exclude hypoglycaemia; non-enhanced CT immediately (within 1 hour) if thrombolysis or thrombectomy indicated, anticoagulated, bleeding tendency, GCS below 13, progressive or fluctuating symptoms, papilloedema, neck stiffness, fever or severe headache, otherwise within 24 hours; CT angiography if thrombectomy possible, plus perfusion beyond 6 hours. Thrombolysis (alteplase or tenecteplase, per technology appraisals) within 4.5 hours with haemorrhage excluded; consider BP 185/110 or lower before thrombolysis. Thrombectomy within 6 hours for proximal anterior occlusion (with thrombolysis if eligible), 6 to 24 hours if salvageable tissue; select NIHSS above 5 and mRS below 3. Aspirin 300 mg within 24 hours once haemorrhage excluded, daily for 2 weeks; no routine anticoagulation. Oxygen only if saturation below 95%; glucose 4 to 11 mmol/L. ICH: reverse warfarin with PCC and IV vitamin K; consider rapid BP lowering if within 6 hours and systolic 150 to 220 (target 140 or lower, fall no more than 60 mmHg in 1 hour), not if GCS below 6, structural cause, early surgery or massive haematoma. Swallow screen before oral intake. Urgent endarterectomy for 50 to 99% NASCET (70 to 99% ECST) symptomatic stenosis. Consider decompressive hemicraniectomy within 48 hours for malignant MCA infarction meeting criteria.", source: "nice-ng128", locator: "Recommendations 1.1.2, 1.2.4, 1.3.2, 1.3.3, 1.4.1, 1.4.5 to 1.4.9, 1.4.12, 1.4.16, 1.5.1, 1.5.2, 1.5.4 to 1.5.7, 1.5.10, 1.6.1, 1.9.5", review: "unreviewed" },
    { id: "NEP-UNS-020", text: "Examination of gait, Romberg, cerebellar, sensory and eye movement signs with lying and standing blood pressure; B12, folate, full blood count, glucose, thyroid, renal and liver bloods; urgent MRI for suspected posterior circulation stroke as CT may miss posterior fossa infarcts; head impulse and Dix-Hallpike testing; parenteral thiamine for suspected Wernicke encephalopathy; Epley manoeuvre for BPPV; falls assessment, physiotherapy and vestibular rehabilitation; neurology and neurosurgical referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
