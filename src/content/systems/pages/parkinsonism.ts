import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Parkinsonism, centred on idiopathic Parkinson disease with its main mimics. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; diagnosis and drug treatment not yet checked against UK guidance.
 */
export const parkinsonism: TopicPage = {
  slug: "parkinsonism",
  vignette: {
    text:
      "A 68-year-old retired joiner comes with his wife, who says he has slowed down over the past year. His handwriting has become small and cramped, and he no longer swings his right arm when he walks. His right hand shakes when it rests in his lap but steadies when he picks up a cup. He lost his sense of smell some years ago and his wife reports that he shouts and thrashes in his sleep. His face shows little expression, and there is a ratchety stiffness at the right wrist.",
    question: "Which of these findings is essential for the diagnosis, and why did the sleep and smell problems come first?",
    reveal:
      "Idiopathic Parkinson disease. Slowness of movement that fatigues (bradykinesia) is the essential sign, here with an asymmetric rest tremor and rigidity. The disease process begins in the lower brainstem and olfactory system years before enough dopamine cells are lost to affect movement. He should be referred untreated to a specialist to confirm the diagnosis; levodopa is the most effective treatment once symptoms affect his life.",
  },
  summary: {
    beginner:
      "Parkinsonism means slow, stiff movement, often with a shake at rest. The commonest cause is Parkinson disease, in which brain cells that make a chemical messenger called dopamine gradually die. Movements become small and slow, and walking turns into a shuffle. Medicines that replace dopamine help a great deal, though they work less smoothly as the years pass. Some other medicines and other brain diseases can cause a similar picture.",
    student:
      "Parkinsonism is bradykinesia with at least one of rest tremor, rigidity or (later) postural instability. Idiopathic Parkinson disease (PD) is caused by loss of dopaminergic neurones in the substantia nigra pars compacta with Lewy bodies; onset is asymmetric and non-motor features (anosmia, constipation, rapid eye movement (REM) sleep behaviour disorder, depression) may precede it. Other causes: drugs that block dopamine (antipsychotics, metoclopramide, prochlorperazine), vascular parkinsonism, dementia with Lewy bodies and the Parkinson-plus syndromes (multiple system atrophy, progressive supranuclear palsy, corticobasal degeneration). Diagnosis is clinical and made by a specialist. Levodopa with a decarboxylase inhibitor is first line when motor symptoms affect quality of life; dopamine agonists and monoamine oxidase B (MAO-B) inhibitors are alternatives. Later motor fluctuations and dyskinesia need adjuncts or advanced therapies. Parkinson medicines must never be stopped abruptly.",
    advanced:
      "Motor signs appear only after most nigrostriatal dopamine has been lost, reflecting substantial compensation. Alpha-synuclein pathology is proposed to ascend from the olfactory bulb and dorsal vagal nucleus through the brainstem to the cortex, which fits the order of non-motor and motor features, although not every case follows this staging. Motor fluctuations arise because surviving terminals can no longer store and buffer dopamine, so striatal levels follow the plasma level of a drug with a short half-life; pulsatile stimulation is thought to drive dyskinesia. No treatment has been shown to slow the underlying degeneration.",
  },
  normal: {
    beginner: "A deep part of the brain acts like a gate for movement. Dopamine opens the gate so movements start easily and flow at normal size and speed.",
    student:
      "The basal ganglia modulate cortical motor output through a direct pathway that facilitates movement and an indirect pathway that suppresses it. Dopamine from the substantia nigra excites the direct pathway (D1 receptors) and inhibits the indirect pathway (D2 receptors), so its net effect is to promote movement.",
    advanced: "The output nuclei (internal globus pallidus and substantia nigra pars reticulata) tonically inhibit the thalamus; movement requires this inhibition to be briefly released.",
  },
  keyPoints: [
    "Bradykinesia is essential; add rest tremor or rigidity for parkinsonism.",
    "Asymmetric onset and a good levodopa response favour idiopathic Parkinson disease.",
    "Always check the drug chart for dopamine antagonists.",
    "Early falls, early dementia, severe autonomic failure or symmetrical signs suggest another cause.",
    "Never stop or delay Parkinson medicines; avoid metoclopramide and haloperidol.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Ageing, alpha-synuclein aggregation, or dopamine blockade",
      why: {
        beginner: "Most often brain cells are lost with age for reasons not fully known. Some medicines copy the picture by blocking dopamine.",
        student: "Idiopathic PD: age is the main risk factor, with Lewy bodies containing alpha-synuclein; rare monogenic forms exist. Secondary causes: dopamine receptor antagonists, small vessel disease, toxins, Wilson disease in the young.",
      },
      claims: ["NEU-PD-010"],
    },
    {
      id: "nigra",
      kind: "process",
      label: "Loss of dopaminergic neurones in the substantia nigra",
      from: [{ id: "cause", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The cells that make dopamine die off, usually more on one side at first.",
        student: "Degeneration of the pars compacta depletes dopamine in the striatum, particularly the posterior putamen; loss is asymmetric, so signs begin on one side.",
      },
      claims: ["NEU-PD-010"],
    },
    {
      id: "gate",
      kind: "process",
      label: "Basal ganglia output over-inhibits the thalamus",
      from: [{ id: "nigra", verb: "removes dopamine from the striatum, so", type: "causes" }],
      predict: "Dopamine normally boosts the pathway that releases movement and quietens the one that suppresses it. What happens to movement when it is lost?",
      why: {
        beginner: "Without dopamine the gate stays mostly shut, so every movement is harder to start and comes out smaller.",
        student: "The direct pathway is underactive and the indirect pathway overactive; the subthalamic nucleus and internal pallidum become overactive and suppress thalamocortical drive.",
      },
      claims: ["NEU-PD-010"],
    },
    {
      id: "brady",
      kind: "sign",
      label: "Bradykinesia: slow movements that shrink with repetition",
      from: [{ id: "gate", verb: "produces", type: "causes" }],
      why: {
        beginner: "Movements are slow and get smaller as they are repeated: small handwriting, a blank face, short shuffling steps.",
        student: "Slowness with decrement in speed and amplitude on repeated finger tapping; micrographia, hypomimia, quiet speech, reduced arm swing and festinant gait.",
      },
      claims: ["NEU-PD-010"],
    },
    {
      id: "tremor",
      kind: "sign",
      label: "Rest tremor and rigidity",
      from: [{ id: "gate", verb: "with abnormal circuit rhythms gives", type: "causes" }],
      why: {
        beginner: "A slow shake when the hand is resting that settles when it is used, and stiffness felt when the limb is moved.",
        student: "Pill-rolling tremor at about 4 to 6 Hz, present at rest and reduced by action. Rigidity is constant through the range (lead-pipe) and feels cogwheel when tremor is superimposed. Tremor is thought to involve cerebellar-thalamic circuits as well.",
      },
      claims: ["NEU-PD-010"],
    },
    {
      id: "nonmotor",
      kind: "symptom",
      label: "Anosmia, constipation, sleep disturbance, low mood",
      from: [{ id: "cause", verb: "affecting other brainstem and autonomic neurones causes", type: "causes" }],
      why: "Pathology outside the nigra (olfactory bulb, dorsal vagal nucleus, locus coeruleus, enteric nervous system) produces non-motor features, often years before the motor signs.",
      claims: ["NEU-PD-010"],
    },
    {
      id: "dat",
      kind: "lab",
      label: "Reduced striatal dopamine transporter uptake on SPECT",
      from: [{ id: "nigra", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A special scan shows fewer dopamine nerve endings. It is only needed when the diagnosis is in doubt.",
        student: "A dopamine transporter scan is abnormal in degenerative parkinsonism and normal in essential tremor and drug-induced parkinsonism. It does not distinguish PD from the Parkinson-plus syndromes.",
      },
      claims: ["NEU-PD-010"],
    },
    {
      id: "fluct",
      kind: "complication",
      label: "Motor fluctuations and dyskinesia on levodopa",
      from: [{ id: "nigra", verb: "as it progresses, with treatment, leads to", type: "risk" }],
      why: {
        beginner: "After some years each dose wears off sooner, and at its peak it can cause writhing movements.",
        student: "Loss of presynaptic storage makes striatal dopamine track plasma levodopa: end-of-dose wearing off, unpredictable on-off switching and peak-dose dyskinesia.",
      },
      claims: ["NEU-PD-010"],
    },
    {
      id: "late",
      kind: "complication",
      label: "Falls, dementia, psychosis, autonomic failure",
      from: [
        { id: "brady", verb: "with postural instability leads to", type: "risk" },
        { id: "nonmotor", verb: "progresses to", type: "risk" },
      ],
      why: "Postural instability, freezing, swallowing difficulty with aspiration, postural hypotension, hallucinations and Parkinson disease dementia dominate late disease and respond poorly to levodopa.",
      claims: ["NEU-PD-010"],
    },
  ],
  mindMap: [
    { label: "Core signs", items: ["Bradykinesia", "Rest tremor", "Rigidity", "Postural instability (late)"] },
    { label: "Causes of parkinsonism", items: ["Idiopathic Parkinson disease", "Drug-induced", "Vascular parkinsonism", "Dementia with Lewy bodies", "Multiple system atrophy", "Progressive supranuclear palsy", "Corticobasal degeneration", "Wilson disease"] },
    { label: "Causative medicines", items: ["Antipsychotics", "Metoclopramide", "Prochlorperazine", "Sodium valproate"] },
    { label: "Non-motor features", items: ["Anosmia", "Constipation", "REM sleep behaviour disorder", "Depression and anxiety", "Postural hypotension", "Urinary urgency", "Hallucinations", "Dementia"] },
    { label: "Medicines", items: ["Levodopa with carbidopa or benserazide", "Dopamine agonists", "MAO-B inhibitors", "COMT inhibitors", "Amantadine", "Apomorphine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tremor of one hand at rest", node: "tremor", presents: ["tremor"] },
      { text: "Slowness, small handwriting, difficulty with buttons and turning in bed", node: "brady", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
      { text: "Shuffling gait, reduced arm swing, freezing and falls", node: "late", presents: ["abnormal-gait", "falls"] },
      { text: "Loss of smell, constipation, acting out dreams", node: "nonmotor", presents: ["constipation-presentation", "sleep-problems"] },
      { text: "Low mood, anxiety, later memory problems and visual hallucinations", node: "late", presents: ["altered-mood", "memory-loss"] },
    ],
    signs: [
      { text: "Decrement on repeated finger or foot tapping", node: "brady" },
      { text: "Asymmetric pill-rolling rest tremor; lead-pipe or cogwheel rigidity", node: "tremor" },
      { text: "Expressionless face, quiet monotonous speech, stooped posture", node: "brady" },
      { text: "Postural drop in blood pressure", node: "late", presents: ["dizziness"] },
    ],
    labs: [
      { text: "Routine bloods and structural imaging normal in idiopathic disease", node: "nigra" },
      { text: "Dopamine transporter scan abnormal when done", node: "dat" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment: finger tapping, tone, gait, eye movements, lying and standing blood pressure, cognition",
        shows: {
          beginner: "The diagnosis is made by watching and examining. There is no blood test for it.",
          student: "Establishes bradykinesia with tremor or rigidity and looks for red flags for other causes: symmetry, early falls, vertical gaze palsy, early dementia, cerebellar signs or marked autonomic failure.",
        },
        node: "brady",
        claims: ["NEU-PD-001", "NEU-PD-020"],
      },
      { test: "Medication review", shows: "Identifies dopamine antagonists; drug-induced parkinsonism is usually symmetrical and may take months to resolve after stopping.", node: "cause", claims: ["NEU-PD-020"] },
    ],
    confirmatory: [
      { test: "Specialist review, with the response to levodopa over time", shows: "The diagnosis is clinical (UK Brain Bank criteria), made by a specialist and reviewed every 6 to 12 months. A sustained response to levodopa supports idiopathic PD; acute levodopa or apomorphine challenge tests are not used.", node: "gate", claims: ["NEU-PD-001", "NEU-PD-020"] },
    ],
    definitive: [
      { test: "Dopamine transporter (123I-FP-CIT) SPECT when essential tremor cannot be distinguished clinically from parkinsonism", shows: "Normal in essential tremor; reduced uptake in degenerative parkinsonism.", node: "dat", claims: ["NEU-PD-001", "NEU-PD-020"] },
      { test: "MRI brain is not used to diagnose PD, but may help when vascular or atypical parkinsonism is suspected; copper studies in a young patient", shows: "Small vessel disease, patterns of atrophy suggesting a Parkinson-plus syndrome, or Wilson disease.", node: "cause", claims: ["NEU-PD-001", "NEU-PD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected Parkinson disease: refer promptly and untreated to a specialist", claims: ["NEU-PD-001"] },
      { action: "In hospital or a care home: give Parkinson medicines at the right times, adjusted only with a Parkinson specialist; never stop them abruptly or allow them to fail through poor absorption, and no drug holidays, because of the risk of acute akinesia and a neuroleptic malignant-like syndrome", claims: ["NEU-PD-001"] },
      { action: "If the patient cannot swallow: seek specialist advice early for a nasogastric route or conversion to a rotigotine patch", claims: ["NEU-PD-001", "NEU-PD-020"] },
    ],
    firstLine: [
      { action: "Early disease with motor symptoms affecting quality of life: offer levodopa with a decarboxylase inhibitor (co-careldopa or co-beneldopa)", detail: "The decarboxylase inhibitor stops levodopa being converted to dopamine outside the brain, reducing nausea and allowing a lower dose.", claims: ["NEU-PD-001", "NEU-PD-020"] },
      { action: "Motor symptoms not affecting quality of life: consider a choice of levodopa, a dopamine agonist (non-ergot, such as ropinirole, pramipexole, rotigotine) or an MAO-B inhibitor (rasagiline, selegiline); no ergot-derived agonist first line", claims: ["NEU-PD-001"] },
      { action: "When starting treatment, warn and record the discussion about impulse control disorders (gambling, hypersexuality, binge eating, shopping), highest with dopamine agonists, sudden onset of sleep and hallucinations; tell the DVLA and insurer at diagnosis, and stop driving with sudden sleep. For an impulse control disorder, reduce the dopamine agonist gradually first", claims: ["NEU-PD-001"] },
    ],
    definitive: [
      { action: "Motor fluctuations or dyskinesia despite optimal levodopa (with specialist advice): offer a choice of dopamine agonist, MAO-B inhibitor or catechol-O-methyltransferase (COMT) inhibitor such as entacapone; consider amantadine for dyskinesia; no anticholinergics", claims: ["NEU-PD-001"] },
      { action: "Multidisciplinary care: Parkinson's specialist nurse, physiotherapy, occupational therapy, speech and language therapy; treat constipation and depression; for postural hypotension review medicines, then consider midodrine, then fludrocortisone", claims: ["NEU-PD-001", "NEU-PD-020"] },
    ],
    escalation: [
      { action: "Advanced disease: apomorphine injections or infusion, deep brain stimulation or intestinal levodopa gel in selected patients", claims: ["NEU-PD-020"] },
      { action: "Hallucinations or confusion: look for a medical trigger, leave well-tolerated hallucinations untreated, and reduce the likely culprit medicine with specialist advice; consider quetiapine (if no cognitive impairment), then clozapine with monitoring; no olanzapine, and avoid haloperidol and phenothiazines, which worsen motor features. For nausea use domperidone rather than metoclopramide", claims: ["NEU-PD-001", "NEU-PD-020"] },
    ],
  },
  reasoning: [
    { answer: "Dopamine from the substantia nigra lets the basal ganglia release wanted movements." },
    { answer: "Dopamine neurones are lost, or dopamine receptors are blocked by a drug." },
    { answer: "Movement is slow and small, with tremor and rigidity; later, treatment complications, falls, autonomic and cognitive problems." },
    { answer: "Asymmetric rest tremor, slowness and stiffness in an older adult, often preceded by loss of smell, constipation and disturbed sleep." },
    { answer: "Essential tremor, drug-induced and vascular parkinsonism, dementia with Lewy bodies, multiple system atrophy, progressive supranuclear palsy, normal pressure hydrocephalus." },
    { answer: "Missed doses in hospital, inability to swallow, new confusion or hallucinations, falls and severe postural hypotension." },
    { answer: "Confirm with a specialist, replace dopamine when symptoms matter to the patient, then smooth out fluctuations and treat non-motor problems." },
    { answer: "A causative drug, a poor levodopa response, early falls or dementia, or symmetrical signs point away from idiopathic disease." },
  ],
  twist: {
    change: "The patient is a 74-year-old woman whose slowness and stiffness appeared on both sides together over six weeks. She started prochlorperazine for dizziness two months ago.",
    consequence: "Drug-induced parkinsonism is the likely cause: symmetrical, rapid in onset and linked to a dopamine antagonist. The treatment is to stop the drug and review, not to start levodopa.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why loss of dopamine makes movement slow and small rather than causing paralysis.",
      prompt: "What is dopamine's effect on the direct and indirect pathways?",
      keyPoints: ["Dopamine excites the direct pathway and inhibits the indirect pathway", "Loss leaves basal ganglia output overactive", "Thalamus and motor cortex are under-driven", "Corticospinal pathway is intact, so strength is preserved"],
      model: "Dopamine normally promotes movement by boosting the direct pathway and damping the indirect pathway. Without it the internal pallidum over-inhibits the thalamus, so the motor cortex receives less facilitation and movements are hard to start, slow and reduced in size. The corticospinal tract itself is intact, so power is normal.",
      rule: "The brake is stuck on; the engine is fine.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old has had frequent backward falls from the first year of a parkinsonian illness. He cannot look down voluntarily, and levodopa has not helped.",
      prompt: "What is the likely diagnosis?",
      keyPoints: ["Early falls", "Vertical gaze palsy, especially downgaze", "Symmetrical axial rigidity", "Poor levodopa response"],
      model: "Progressive supranuclear palsy, a Parkinson-plus syndrome. Early falls and a vertical supranuclear gaze palsy are the distinguishing features.",
      answerLabel: "Progressive supranuclear palsy",
      rule: "Early falls and cannot look down: PSP.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 60-year-old has had a tremor of both hands for ten years. It is worst when holding a cup, improves after a glass of wine, and his father had the same. Tone and speed of movement are normal.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Essential tremor", why: "Correct. Bilateral postural and action tremor, family history, alcohol responsiveness and no bradykinesia." },
        { text: "Idiopathic Parkinson disease", why: "Would show a rest tremor with bradykinesia, usually asymmetric.", errorType: "discrimination" },
        { text: "Drug-induced parkinsonism", why: "There is no bradykinesia or rigidity.", errorType: "reading" },
        { text: "Cerebellar disease", why: "Gives an intention tremor with ataxia.", errorType: "discrimination" },
        { text: "Thyrotoxicosis", why: "Causes a fine tremor with systemic features, not a ten-year familial history.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The absence of bradykinesia excludes parkinsonism; a dopamine transporter scan would be normal if doubt remained.",
      rule: "Rest tremor: Parkinson. Action tremor with a family history: essential.",
    },
    q4: {
      kind: "management",
      stem: "A man with Parkinson disease on co-careldopa is admitted with vomiting from gastroenteritis.",
      lead: "Which antiemetic is most appropriate?",
      options: [
        { text: "Domperidone", why: "Correct. It blocks peripheral dopamine receptors and does not readily cross the blood-brain barrier." },
        { text: "Metoclopramide", why: "A central dopamine antagonist that worsens parkinsonism.", errorType: "mechanism" },
        { text: "Prochlorperazine", why: "A central dopamine antagonist that worsens parkinsonism.", errorType: "mechanism" },
        { text: "Haloperidol", why: "A potent dopamine antagonist; contraindicated.", errorType: "knowledge" },
        { text: "Withhold co-careldopa until the vomiting stops", why: "Abrupt withdrawal risks acute akinesia and a neuroleptic malignant-like syndrome.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Avoid centrally acting dopamine antagonists and keep dopaminergic treatment going by an alternative route if needed.",
      rule: "Parkinson disease: no metoclopramide, no haloperidol, no missed doses.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old with newly diagnosed Parkinson disease can no longer dress himself without help because of slowness.",
      lead: "Which treatment should be offered first?",
      options: [
        { text: "Levodopa with a decarboxylase inhibitor", why: "Correct. It is the most effective treatment when motor symptoms affect quality of life." },
        { text: "Entacapone alone", why: "A COMT inhibitor works only alongside levodopa.", errorType: "mechanism" },
        { text: "Deep brain stimulation", why: "Reserved for advanced disease not controlled by medicines.", errorType: "sequencing" },
        { text: "Trihexyphenidyl", why: "Antimuscarinics have little effect on bradykinesia and cause confusion in older people.", errorType: "knowledge" },
        { text: "Watchful waiting", why: "His symptoms already limit daily life.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Levodopa gives the greatest improvement in motor function; alternatives are considered when symptoms are milder.",
      rule: "Symptoms limiting life: levodopa.",
    },
  },
  levels: {
    "Ageing, alpha-synuclein aggregation, or dopamine blockade": { beginner: "Ageing brain cells, or medicines that block dopamine" },
    "Loss of dopaminergic neurones in the substantia nigra": { beginner: "Dopamine-making cells die" },
    "Basal ganglia output over-inhibits the thalamus": { beginner: "The brain's movement gate stays shut" },
    "Bradykinesia: slow movements that shrink with repetition": { beginner: "Slow, small movements" },
    "Rest tremor and rigidity": { beginner: "Shaking at rest and stiffness" },
    "Anosmia, constipation, sleep disturbance, low mood": { beginner: "Lost smell, constipation, restless sleep" },
    "Reduced striatal dopamine transporter uptake on SPECT": { beginner: "Scan shows fewer dopamine nerve endings" },
    "Motor fluctuations and dyskinesia on levodopa": { beginner: "Doses wear off; extra movements appear" },
    "Falls, dementia, psychosis, autonomic failure": { beginner: "Falls, memory problems, seeing things" },
  },
  enquiry: {
    opening: "Constipation and a lost sense of smell can come a decade before the tremor, which has led some to ask where the disease begins.",
    questions: [
      {
        question: "Does Parkinson disease start in the gut and nose rather than in the brain?",
        status: "debated",
        answer: {
          beginner: "The abnormal protein found in the brain also turns up in nerves of the gut and nose. One idea is that it starts there and travels up nerves to the brain, but this is not proven and may be true only for some people.",
          student: "Alpha-synuclein pathology is found in the enteric nervous system, dorsal vagal nucleus and olfactory bulb, and the staging scheme proposed by Braak has it ascending from these sites to the midbrain and cortex. This fits the early non-motor features, but a proportion of cases at post-mortem do not follow the scheme.",
          advanced: "A body-first versus brain-first model has been proposed to reconcile the exceptions: in one group pathology would arise peripherally with early REM sleep behaviour disorder and autonomic features, in the other it would arise in the brain with these features appearing later. Experimental models show that misfolded alpha-synuclein can spread between connected neurones, but whether this drives human disease is unresolved.",
        },
        discriminate: "Following people with isolated REM sleep behaviour disorder, with imaging of peripheral autonomic nerves and of the nigrostriatal system, to see which changes first.",
        limits: "Peripheral alpha-synuclein is also found in some older people without Parkinson disease, and tissue studies vary in method.",
        claims: ["NEU-PD-010"],
      },
    ],
  },
  sources: [S.ng71, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-PD-010", text: "Basal ganglia direct and indirect pathways, nigrostriatal degeneration and Lewy body pathology, the clinical definition of parkinsonism, non-motor features, features distinguishing drug-induced, vascular and Parkinson-plus syndromes and essential tremor, dopamine transporter imaging, the basis of motor fluctuations, and hypotheses on where pathology begins. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-PD-001", text: "Inform the DVLA at diagnosis; refer quickly and untreated; clinical diagnosis by UK Brain Bank criteria, reviewed every 6 to 12 months; SPECT only to separate essential tremor; no structural MRI to diagnose PD; never stop medicines abruptly, no drug holidays, timed medicines in hospital; levodopa when motor symptoms affect quality of life, otherwise a choice with dopamine agonists or MAO-B inhibitors; no ergot agonist first line; warnings on impulse control, sleep and psychosis; adjuncts for fluctuations, amantadine for dyskinesia, no anticholinergics; orthostatic hypotension, hallucination and Parkinson dementia management; physiotherapy and occupational therapy.", source: "nice-ng71", locator: "Recommendations 1.1.7, 1.2.2 to 1.2.13, 1.3.2 to 1.3.14, 1.4.8, 1.5.1, 1.5.8 to 1.5.24, 1.7.1 to 1.7.6", review: "unreviewed" },
    { id: "NEU-PD-020", text: "Medication review for drug-induced parkinsonism; MRI and copper studies for other causes; nasogastric or rotigotine patch when nil by mouth; apomorphine, deep brain stimulation and intestinal levodopa; domperidone rather than metoclopramide for nausea; speech and language therapy and constipation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
