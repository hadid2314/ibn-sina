import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Involuntary movements (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 * Tremor has its own presentation page.
 */
export const involuntaryMovements: TopicPage = {
  slug: "involuntary-movements",
  vignette: {
    text:
      "A 22-year-old man was started on haloperidol in the emergency department yesterday for agitation. This morning his neck is twisted to one side, his eyes are fixed looking upwards and his jaw is clenched. He is frightened but fully alert, with a temperature of 36.8 °C and normal observations.",
    question: "What is causing these movements, and what should be done first?",
    reveal:
      "An acute dystonic reaction to a dopamine-blocking medicine: sustained muscle contractions causing torticollis and an oculogyric crisis, usually within days of starting the drug. Check the airway (laryngeal dystonia is rare but dangerous), give an anticholinergic such as procyclidine by injection, which works within minutes, and review the antipsychotic. Normal temperature and alertness make neuroleptic malignant syndrome unlikely.",
  },
  summary: {
    beginner:
      "Involuntary movements are movements a person does not mean to make. They include jerks, twisting postures, dance-like flowing movements and tics. Most come from problems in deep brain centres that normally switch movements on and off. Common triggers are medicines that block dopamine, inherited conditions such as Huntington's disease, and illnesses that upset the body's chemistry.",
    student:
      "Hyperkinetic movement disorders: chorea (brief, irregular, flowing; Huntington's disease, levodopa-induced dyskinesia, Sydenham chorea, pregnancy, systemic lupus erythematosus (SLE), hyperthyroidism), ballism (large flinging movements, contralateral subthalamic stroke), dystonia (sustained contractions causing twisting postures; acute drug reaction, primary and focal dystonias), myoclonus (shock-like jerks; metabolic encephalopathy, hypoxia, epilepsy, Creutzfeldt-Jakob disease), tics (suppressible, preceded by an urge; Tourette syndrome) and tardive dyskinesia (orofacial movements after long-term dopamine blockers). Tremor is covered separately. Always take a full drug history; check glucose, electrolytes, renal, liver and thyroid function.",
    advanced:
      "The basal ganglia work as a brake: the direct pathway releases wanted movement and the indirect pathway suppresses unwanted movement. Chorea and ballism reflect reduced indirect-pathway output (striatal or subthalamic damage) or excess dopamine, while acute dystonia and tardive dyskinesia arise from blockade and then supersensitivity of D2 receptors. This model explains much but not all: dystonia also involves sensorimotor integration and cerebellar circuits, and tic disorders involve cortico-striatal networks beyond dopamine.",
  },
  normal: {
    beginner: "Deep brain centres act like a gate, letting through the movements you want and holding back the rest.",
    student:
      "The striatum receives cortical input and dopamine from the substantia nigra. The direct pathway (D1) disinhibits the thalamus to allow movement; the indirect pathway (D2, via the subthalamic nucleus) inhibits unwanted movement.",
    advanced: "Normal motor selection depends on a balance of direct and indirect pathway output, tuned by dopamine, plus cerebellar timing and cortical inhibition.",
  },
  keyPoints: [
    "Name the movement first: chorea, ballism, dystonia, myoclonus, tic or tremor.",
    "Always take a drug history: dopamine blockers, levodopa, antiemetics, lithium, stimulants.",
    "Acute dystonia after a dopamine blocker: anticholinergic (procyclidine).",
    "Rigidity, fever and confusion on an antipsychotic: neuroleptic malignant syndrome, an emergency.",
    "Chorea with a family history and behavioural change: consider Huntington's disease; genetic testing needs counselling.",
    "Myoclonus in an ill patient: look for metabolic causes (uraemia, liver failure, hypoxia).",
  ],
  mechanism: [
    {
      id: "gate",
      kind: "trigger",
      label: "Basal ganglia balance direct and indirect pathways",
      why: {
        beginner: "Deep brain centres let wanted movements through and block unwanted ones.",
        student: "Dopamine excites the direct (D1) and inhibits the indirect (D2) pathway; the subthalamic nucleus drives inhibition of the thalamus.",
      },
      claims: ["NEP-INV-010"],
    },
    {
      id: "indirect",
      kind: "process",
      label: "Loss of indirect-pathway braking",
      from: [{ id: "gate", verb: "is unbalanced by", type: "causes" }],
      why: {
        beginner: "When the brake fails, small unwanted movements slip through.",
        student: "Caudate degeneration (Huntington's disease), subthalamic stroke (ballism), excess dopamine (levodopa dyskinesia), autoimmune (Sydenham chorea, SLE), pregnancy, hyperthyroidism.",
      },
      claims: ["NEP-INV-010"],
    },
    {
      id: "chorea",
      kind: "sign",
      label: "Chorea or ballism: brief, irregular, flowing movements",
      from: [{ id: "indirect", verb: "appears as", type: "reveals" }],
      why: {
        beginner: "Restless, dance-like movements that flit from one body part to another; one-sided flinging after a small stroke.",
        student: "Non-rhythmic, unpredictable; motor impersistence (milkmaid grip, darting tongue). Hemiballism is contralateral to the lesion.",
      },
      claims: ["NEP-INV-010"],
    },
    {
      id: "blockade",
      kind: "process",
      label: "Dopamine D2 blockade by medicines",
      from: [{ id: "gate", verb: "is disrupted by", type: "causes" }],
      predict: "Why might the movements appear within days of starting a drug, but others only after years?",
      why: {
        beginner: "Antipsychotic and some anti-sickness medicines block dopamine and upset the gate.",
        student: "Antipsychotics, metoclopramide, prochlorperazine. Acute block gives dystonia within days; chronic block causes receptor supersensitivity and tardive dyskinesia.",
      },
      claims: ["NEP-INV-010"],
    },
    {
      id: "dystonia",
      kind: "sign",
      label: "Acute dystonia or tardive dyskinesia",
      from: [{ id: "blockade", verb: "causes", type: "causes" }],
      why: {
        beginner: "Sudden twisting of the neck, eyes rolling up, or later, chewing and lip-smacking movements.",
        student: "Acute dystonia: torticollis, oculogyric crisis, trismus, young men at most risk. Tardive dyskinesia: orofacial movements that may persist after stopping the drug.",
      },
      claims: ["NEP-INV-010"],
    },
    {
      id: "nms",
      kind: "complication",
      label: "Neuroleptic malignant syndrome",
      from: [{ id: "blockade", verb: "can precipitate", type: "risk" }],
      why: {
        beginner: "A rare, dangerous reaction to these medicines: high fever, stiff muscles and confusion.",
        student: "Fever, lead-pipe rigidity, altered consciousness, autonomic instability, markedly raised creatine kinase; risk of rhabdomyolysis and acute kidney injury.",
      },
      claims: ["NEP-INV-010", "NEP-INV-020"],
    },
    {
      id: "excitable",
      kind: "process",
      label: "Cortical and brainstem hyperexcitability",
      from: [{ id: "gate", verb: "is bypassed by", type: "causes" }],
      why: {
        beginner: "When the body's chemistry is badly upset, nerve cells in the brain fire in sudden bursts.",
        student: "Myoclonus from uraemia, liver failure, hypoxic brain injury, drugs (opioids in renal failure, lithium), epilepsy, prion disease.",
      },
      claims: ["NEP-INV-010"],
    },
    {
      id: "metabolic",
      kind: "lab",
      label: "Raised urea, ammonia or calcium and glucose disturbance",
      from: [{ id: "excitable", verb: "is explained by", type: "reveals" }],
      why: {
        beginner: "Blood tests show kidney or liver failure or abnormal salts and sugar.",
        student: "Check glucose, sodium, calcium, magnesium, urea and creatinine, liver function, ammonia, thyroid function and drug levels.",
      },
      claims: ["NEP-INV-010", "NEP-INV-020"],
    },
    {
      id: "tics",
      kind: "symptom",
      label: "Tics preceded by an urge and briefly suppressible",
      from: [{ id: "gate", verb: "in cortico-striatal disorders releases", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Repeated blinks, sniffs or noises that the person feels an urge to do and can hold back for a while.",
        student: "Onset in childhood; Tourette syndrome when multiple motor and at least one vocal tic persist. Often with attention deficit or obsessive-compulsive symptoms.",
      },
      claims: ["NEP-INV-010"],
    },
  ],
  mindMap: [
    { label: "Chorea and ballism", items: ["Huntington's disease", "Levodopa dyskinesia", "Sydenham chorea", "Pregnancy or oestrogen", "SLE or antiphospholipid syndrome", "Hyperthyroidism", "Subthalamic stroke"] },
    { label: "Dystonia", items: ["Acute drug-induced dystonia", "Cervical dystonia", "Writer's cramp", "Wilson disease"] },
    { label: "Myoclonus", items: ["Uraemia", "Liver failure", "Hypoxic brain injury", "Drug toxicity", "Epilepsy", "Creutzfeldt-Jakob disease"] },
    { label: "Other", items: ["Tics and Tourette syndrome", "Tardive dyskinesia", "Functional movement disorder"] },
    { label: "Red flags", items: ["Fever with rigidity on antipsychotics", "Airway involvement", "Rapid progression with dementia", "New focal neurology", "Status epilepticus"] },
    { label: "Key tests", items: ["Drug history", "Glucose and electrolytes", "Renal, liver and thyroid function", "Creatine kinase", "MRI brain", "Genetic testing with counselling"] },
  ],
  presentation: {
    symptoms: [
      { text: "What the movement looks like, when it started and whether it can be suppressed", node: "gate", claims: ["NEP-INV-010"] },
      { text: "Drug history: antipsychotics, antiemetics, levodopa, lithium, stimulants", node: "blockade" },
      { text: "Family history, mood change, irritability or cognitive decline", node: "indirect", presents: ["behaviour-personality-change", "family-history-of-possible-genetic-disorder", "memory-loss"] },
      { text: "Urge before the movement and relief after it", node: "tics" },
      { text: "Fever, confusion or stiffness", node: "nms", presents: ["fever", "confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Flowing irregular movements, motor impersistence", node: "chorea" },
      { text: "Sustained twisting posture, oculogyric crisis", node: "dystonia" },
      { text: "Shock-like jerks, often with asterixis in metabolic encephalopathy", node: "excitable", presents: ["fits-seizures"] },
      { text: "Rigidity, fever, sweating and fluctuating blood pressure", node: "nms" },
    ],
    labs: [
      { text: "Glucose, sodium, calcium, urea, liver function, ammonia", node: "metabolic" },
      { text: "Raised creatine kinase in neuroleptic malignant syndrome", node: "nms" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Describe or video the movement; full drug history and neurological examination",
        shows: {
          beginner: "Naming the type of movement is the key step; a phone video helps the specialist.",
          student: "Classifies the movement and identifies drug causes, focal signs and features of systemic disease.",
        },
        node: "gate",
        claims: ["NEP-INV-020"],
      },
      { test: "Glucose, electrolytes including calcium, renal, liver and thyroid function", shows: "Metabolic causes of myoclonus and chorea.", node: "metabolic", claims: ["NEP-INV-020"] },
    ],
    confirmatory: [
      { test: "Creatine kinase, temperature and observations on antipsychotics", shows: "Raised creatine kinase with fever and rigidity supports neuroleptic malignant syndrome.", node: "nms", claims: ["NEP-INV-020"] },
      { test: "MRI brain", shows: "Stroke in the subthalamic nucleus, caudate atrophy, structural lesions.", node: "indirect", claims: ["NEP-INV-020"] },
    ],
    definitive: [
      { test: "Genetic testing for Huntington's disease after counselling; copper studies in young onset; EEG for myoclonus", shows: "Confirms inherited or metabolic causes and epileptic myoclonus.", node: "chorea", claims: ["NEP-INV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute dystonia: check the airway, give an anticholinergic such as procyclidine by injection, and review the causative drug", claims: ["NEP-INV-020"] },
      { action: "Suspected neuroleptic malignant syndrome: stop the antipsychotic, cool, fluids, monitor renal function and creatine kinase, involve critical care", claims: ["NEP-INV-020"] },
    ],
    firstLine: [
      { action: "Correct metabolic causes and stop or reduce offending medicines where safe", claims: ["NEP-INV-020"] },
      { action: "Refer persistent or unexplained involuntary movements to neurology", claims: ["NEP-INV-001", "NEP-INV-020"] },
    ],
    definitive: [
      { action: "Specialist treatment of the cause: symptomatic treatment of chorea, botulinum toxin for focal dystonia, behavioural therapy for tics, levodopa dose adjustment for dyskinesia", claims: ["NEP-INV-020"] },
    ],
    escalation: [
      { action: "Airway compromise, prolonged status dystonicus, or deteriorating consciousness: urgent senior and critical care input", claims: ["NEP-INV-020"] },
      { action: "Huntington's disease: multidisciplinary care including genetic counselling for the family", claims: ["NEP-INV-020"] },
    ],
  },
  reasoning: [
    { answer: "The basal ganglia balance direct and indirect pathways, tuned by dopamine, to allow wanted movement and suppress the rest." },
    { answer: "The brake fails (striatal or subthalamic damage, excess dopamine), dopamine is blocked, or cortical neurones become hyperexcitable from metabolic upset." },
    { answer: "Each gives a characteristic movement; dopamine blockade can also cause the life-threatening neuroleptic malignant syndrome." },
    { answer: "Chorea, ballism, dystonia, myoclonus and tics, with clues from drug history, family history and systemic illness." },
    { answer: "Commonest: drug-induced movements, tics, levodopa dyskinesia, metabolic myoclonus. Most dangerous: neuroleptic malignant syndrome, laryngeal dystonia, stroke, Wilson disease, prion disease." },
    { answer: "Fever with rigidity and confusion, airway involvement, rapid decline with dementia, new focal deficits." },
    { answer: "Classify the movement, stop the drug or correct the chemistry, treat dangerous reactions immediately, then refer for specialist diagnosis." },
    { answer: "Drug exposure, a family history, a young age with liver disease, or abnormal imaging redirect the plan." },
  ],
  twist: {
    change: "Instead, a 45-year-old woman has developed fidgety, flowing movements of her hands and face over a year. Her father died in his fifties with a similar illness, and she has become irritable and forgetful.",
    consequence: "This suggests Huntington's disease, an autosomal dominant trinucleotide repeat disorder. Refer to neurology and clinical genetics; predictive testing in relatives needs formal counselling.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a small stroke in one subthalamic nucleus causes violent flinging movements of the opposite arm.",
      prompt: "What does the subthalamic nucleus normally do?",
      keyPoints: ["Subthalamic nucleus drives the indirect pathway", "Indirect pathway inhibits the thalamus", "Lesion removes this brake", "Excess thalamocortical drive gives contralateral ballism"],
      model: "The subthalamic nucleus excites the output nuclei that inhibit the thalamus, suppressing unwanted movement. Damage removes this brake, the thalamus excites the motor cortex excessively and large flinging movements appear on the opposite side of the body.",
      rule: "Lose the brake, release the movement.",
    },
    q2: {
      kind: "recognition",
      stem: "A man on an antipsychotic for two weeks is confused, has a temperature of 39.4 °C, rigid limbs and a labile blood pressure.",
      prompt: "What is the diagnosis and the immediate action?",
      keyPoints: ["Fever, rigidity, altered consciousness, autonomic instability", "Neuroleptic malignant syndrome", "Stop the antipsychotic", "Creatine kinase, renal function, critical care"],
      model: "Neuroleptic malignant syndrome. Stop the antipsychotic, cool, give fluids, check creatine kinase and renal function, and involve critical care.",
      answerLabel: "Neuroleptic malignant syndrome",
      rule: "Fever plus rigidity on an antipsychotic: NMS.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 10-year-old boy has repeated eye blinking and throat clearing. He feels an urge beforehand, can hold them back briefly in class, and they are worse when tired.",
      lead: "Which movement is this?",
      options: [
        { text: "Tics", why: "Correct. Preceded by an urge and briefly suppressible." },
        { text: "Myoclonus", why: "Shock-like jerks with no urge and no suppressibility.", errorType: "discrimination" },
        { text: "Chorea", why: "Flowing, irregular and not preceded by an urge.", errorType: "discrimination" },
        { text: "Absence seizures", why: "Brief loss of awareness, not suppressible movements with an urge.", errorType: "reading" },
        { text: "Acute dystonia", why: "Sustained twisting postures, usually after a drug.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The premonitory urge and suppressibility distinguish tics from other movements.",
      rule: "Urge and suppressible: tic.",
    },
    q4: {
      kind: "management",
      stem: "A woman given metoclopramide for vomiting develops her eyes fixed upwards and her neck twisted. She is alert, afebrile and her airway is clear.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Procyclidine by injection", why: "Correct. An anticholinergic reverses acute dystonia within minutes." },
        { text: "Haloperidol", why: "Another dopamine blocker; would worsen it.", errorType: "mechanism" },
        { text: "Levodopa", why: "Not the treatment for acute drug-induced dystonia.", errorType: "knowledge" },
        { text: "Dantrolene", why: "Considered in neuroleptic malignant syndrome, not acute dystonia.", errorType: "discrimination" },
        { text: "Observe without treatment", why: "Distressing and can rarely affect the airway; treat it.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Acute dystonia follows sudden D2 blockade; anticholinergics restore the striatal balance.",
      rule: "Acute dystonia: give an anticholinergic.",
    },
    q5: {
      kind: "investigation",
      stem: "A 70-year-old man with chronic kidney disease, admitted with pneumonia, has new irregular jerks of his arms and a flapping tremor. He is drowsy.",
      lead: "Which first test is most useful?",
      options: [
        { text: "Urea, creatinine and electrolytes", why: "Correct. Uraemia is a common cause of metabolic myoclonus and asterixis." },
        { text: "Genetic test for Huntington's disease", why: "Not suggested by an acute metabolic picture.", errorType: "application" },
        { text: "DaT scan", why: "Used for uncertain parkinsonism, not myoclonus.", errorType: "knowledge" },
        { text: "Copper studies", why: "Wilson disease presents younger with liver or psychiatric features.", errorType: "discrimination" },
        { text: "Nerve conduction studies", why: "Do not help in metabolic encephalopathy.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "In an unwell patient with myoclonus, check the chemistry and drug chart (opioid accumulation in renal failure) first.",
      rule: "Jerks in an ill patient: check the chemistry.",
    },
  },
  levels: {
    "Basal ganglia balance direct and indirect pathways": { beginner: "Deep brain centres gate movement" },
    "Loss of indirect-pathway braking": { beginner: "The movement brake fails" },
    "Chorea or ballism: brief, irregular, flowing movements": { beginner: "Restless dance-like movements" },
    "Dopamine D2 blockade by medicines": { beginner: "Medicines block dopamine" },
    "Acute dystonia or tardive dyskinesia": { beginner: "Twisting or chewing movements" },
    "Neuroleptic malignant syndrome": { beginner: "Dangerous fever and stiffness" },
    "Cortical and brainstem hyperexcitability": { beginner: "Brain cells fire in bursts" },
    "Raised urea, ammonia or calcium and glucose disturbance": { beginner: "Blood chemistry is upset" },
    "Tics preceded by an urge and briefly suppressible": { beginner: "Tics that can be held back" },
  },
  enquiry: {
    opening: "Tardive dyskinesia can persist long after the drug that caused it is stopped. Why should a temporary blockade leave a lasting change?",
    questions: [
      {
        question: "Why does tardive dyskinesia sometimes persist after the dopamine-blocking drug is stopped?",
        status: "debated",
        answer: {
          beginner: "The brain seems to adapt to the blocked dopamine in ways that do not always undo themselves.",
          student: "The classic explanation is D2 receptor upregulation and supersensitivity; persistence suggests other changes too, such as altered striatal neurone function.",
          advanced: "Proposed contributors include oxidative stress, loss of striatal interneurones and maladaptive synaptic plasticity. The supersensitivity model alone does not explain why only some exposed people develop it or why it persists.",
        },
        discriminate: "If supersensitivity were the whole story, symptoms should resolve once receptor numbers return to normal after stopping the drug.",
        limits: "Much of the evidence comes from animal models and small imaging studies.",
        claims: ["NEP-INV-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEP-INV-010", text: "Basal ganglia direct and indirect pathways and dopamine; mechanisms and causes of chorea, ballism, dystonia, myoclonus, tics and tardive dyskinesia; acute dystonia and neuroleptic malignant syndrome after dopamine blockade; metabolic myoclonus; Huntington's disease inheritance; debate on persistence of tardive dyskinesia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEP-INV-001", text: "NICE NG127: suspect essential tremor in an adult with a symmetrical postural tremor and no features of parkinsonism; review regular medicines, check thyroid function and assess alcohol use with a tool such as AUDIT. Refer for neurological assessment only if symptoms are disabling and first-line treatment (as in the BNF) is ineffective or not tolerated; consider a movement disorder clinic for troublesome head tremor. Refer parkinsonian, asymmetric tremor, or tremor with stiffness, slowness, balance or gait problems for neurological assessment before treatment.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.15.1 to 1.15.4", review: "unreviewed" },
    { id: "NEP-INV-020", text: "Classification of the movement and drug history; metabolic bloods, creatine kinase and MRI; genetic testing after counselling; anticholinergic (procyclidine) for acute dystonia; stopping the antipsychotic, supportive care and critical care for neuroleptic malignant syndrome; neurology referral; botulinum toxin for focal dystonia and behavioural therapy for tics. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
