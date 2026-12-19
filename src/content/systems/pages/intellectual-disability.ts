import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Intellectual disability: how genetic, antenatal, perinatal and acquired causes limit intellectual and adaptive
 * functioning from childhood, the associated health conditions, and why behaviour change often signals unrecognised
 * illness or pain (diagnostic overshadowing). Teaching draft, not clinically reviewed. Investigation, management and
 * legal points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const intellectualDisability: TopicPage = {
  slug: "intellectual-disability",
  vignette: {
    text:
      "A 16-year-old young man who has never spoken in words, needs help with washing, dressing and eating, and attends a special school is brought by his carer. For two weeks he has been hitting his face, refusing food and waking at night screaming. Staff at his school think his 'behaviour has got worse' and have asked about medication to calm him. He has epilepsy, controlled on one medicine. He winces when his jaw is touched.",
    question: "What might be causing this change in behaviour, and what should be done first?",
    reveal:
      "For a person with severe intellectual disability who cannot describe pain in words, new self-injury, food refusal and disturbed sleep are often the only way to communicate that something hurts. Hitting his face and wincing when his jaw is touched suggest dental pain, for example an abscess. Other common hidden causes are constipation, reflux, ear infection, urinary tract infection and medicine side effects. Attributing the change to his disability ('diagnostic overshadowing') and starting a sedative would miss the cause. He needs a careful history from people who know him, a full examination with reasonable adjustments, dental assessment and treatment of the cause. Decisions about treatment follow mental capacity principles in his best interests if he lacks capacity, involving his family and carers.",
  },
  summary: {
    beginner:
      "Intellectual disability (often called learning disability in UK services) means a person finds it much harder than most people to learn, understand and manage everyday life, and this started in childhood. It ranges from mild, where a person may live fairly independently with support, to profound, where a person needs help with everything. Causes include differences in genes, problems before or around birth, and illness or injury in early childhood, but often no cause is found. People with intellectual disability have more health problems and may not be able to say when they are unwell, so changes in behaviour need careful attention.",
    student:
      "Intellectual disability is defined by significant limitations in intellectual functioning and in adaptive behaviour (conceptual, social and practical skills), with onset during the developmental period. Severity is graded mild, moderate, severe and profound, based mainly on adaptive functioning and support needs. Causes: genetic (Down syndrome, fragile X syndrome, other chromosomal and single-gene conditions), antenatal (fetal alcohol spectrum disorder, congenital infection), perinatal (hypoxic-ischaemic injury, extreme prematurity), postnatal (meningitis, encephalitis, head injury, severe neglect); many have no identified cause. Associated conditions: epilepsy, sensory impairment, autism, cerebral palsy, dysphagia and aspiration, constipation, reflux, obesity, mental illness and dental disease. Diagnostic overshadowing (attributing symptoms to the disability) is a major cause of avoidable harm. Care uses reasonable adjustments, communication aids, annual health checks (offered from age 14), health action plans and the Mental Capacity Act from age 16 in England and Wales.",
    advanced:
      "Intellectual disability is a functional description, not a single disease, and IQ scores are only one input: adaptive functioning and support needs drive services and severity. The term 'learning disability' in UK health services is not the same as 'learning difficulty' (a specific problem such as dyslexia) in education. Behaviour that challenges is best understood functionally (what is the behaviour achieving or communicating?), so the first response is to look for pain, illness, environmental change or unmet need, not medication; antipsychotics in particular are overused in this group and need regular review.",
  },
  normal: {
    beginner: "As a child's brain develops, they gradually learn to understand, communicate, solve problems and look after themselves.",
    student:
      "Intellectual and adaptive abilities depend on normal brain development (neuronal migration, synapse formation, myelination) and on experience. Most children's abilities fall within a broad normal range by school age.",
    advanced: "Measured intelligence in early childhood is less stable than later, so a firm diagnosis of intellectual disability is usually made after early childhood, with 'global developmental delay' used before that.",
  },
  keyPoints: [
    "Intellectual disability: limited intellectual and adaptive functioning starting in childhood.",
    "Often caused by genetic conditions; many have no cause found.",
    "New behaviour that challenges is pain or illness until proven otherwise.",
    "Beware diagnostic overshadowing: do not blame symptoms on the disability.",
    "Make reasonable adjustments and apply mental capacity principles for decisions.",
  ],
  mechanism: [
    {
      id: "development",
      kind: "trigger",
      label: "Brain development builds intellectual and adaptive abilities",
      why: {
        beginner: "As the brain grows in childhood, children learn to think, communicate and look after themselves.",
        student: "Neuronal proliferation and migration, synapse formation and myelination, shaped by genes, the intrauterine environment and early experience, underpin cognition and adaptive skills.",
      },
      claims: ["PDP-IDD-010"],
    },
    {
      id: "genetic",
      kind: "process",
      label: "Genetic or chromosomal condition",
      from: [{ id: "development", verb: "is altered from conception by a", type: "causes" }],
      why: {
        beginner: "A difference in the genes or chromosomes changes how the brain develops.",
        student: "Down syndrome (trisomy 21, the commonest chromosomal cause), fragile X syndrome (the commonest inherited cause), microdeletion syndromes, single-gene disorders and inborn errors of metabolism.",
      },
      claims: ["PDP-IDD-010"],
    },
    {
      id: "injury",
      kind: "process",
      label: "Antenatal, perinatal or early childhood brain injury",
      from: [{ id: "development", verb: "is damaged by", type: "causes" }],
      why: {
        beginner: "Harm to the developing brain before birth, during birth or in early childhood, such as alcohol in pregnancy, lack of oxygen, or a serious infection.",
        student: "Fetal alcohol spectrum disorder, congenital infection, hypoxic-ischaemic encephalopathy, extreme prematurity, meningitis, encephalitis, traumatic brain injury, severe neglect.",
      },
      claims: ["PDP-IDD-010"],
    },
    {
      id: "limits",
      kind: "sign",
      label: "Limited intellectual and adaptive functioning from childhood",
      from: [
        { id: "genetic", verb: "results in", type: "causes" },
        { id: "injury", verb: "results in", type: "causes" },
      ],
      why: {
        beginner: "The person learns more slowly and needs help with everyday tasks such as reading, money, travel or self-care.",
        student: "Often first seen as global developmental delay; later, limitations in conceptual, social and practical skills relative to age, graded by support needs from mild to profound.",
      },
      claims: ["PDP-IDD-010"],
    },
    {
      id: "comorbid",
      kind: "process",
      label: "Associated conditions: epilepsy, sensory loss, autism, dysphagia",
      from: [
        { id: "genetic", verb: "often brings", type: "causes" },
        { id: "injury", verb: "often brings", type: "causes" },
      ],
      why: {
        beginner: "The same brain differences often cause other health problems, such as seizures, poor hearing or eyesight, or difficulty swallowing.",
        student: "Epilepsy, hearing and visual impairment, autism, cerebral palsy, dysphagia with aspiration risk, constipation, gastro-oesophageal reflux, obesity, dental disease, and syndrome-specific conditions such as congenital heart disease and hypothyroidism in Down syndrome.",
      },
      claims: ["PDP-IDD-010"],
    },
    {
      id: "behaviour",
      kind: "symptom",
      label: "Behaviour change as a sign of pain, illness or distress",
      from: [{ id: "comorbid", verb: "is often expressed as", type: "causes" }],
      predict: "If a person cannot say they are in pain, how might they show it?",
      why: {
        beginner: "Someone who cannot say what is wrong may show it by becoming upset, aggressive, withdrawn, or by hurting themselves.",
        student: "Self-injury, aggression, sleep disturbance, food refusal or withdrawal often communicate pain (dental, constipation, reflux, ear, urinary), illness, medicine side effects, environmental change or mental illness.",
      },
      claims: ["PDP-IDD-010"],
    },
    {
      id: "assessment",
      kind: "lab",
      label: "Cognitive and adaptive assessment; genetic testing",
      from: [
        { id: "limits", verb: "is defined by", type: "reveals" },
        { id: "genetic", verb: "may be revealed by", type: "reveals" },
      ],
      why: {
        beginner: "Specialists test thinking skills and everyday abilities, and gene tests may find a cause.",
        student: "Standardised cognitive and adaptive assessment by a psychologist; chromosomal microarray and fragile X testing, with further genetic or metabolic tests guided by findings; hearing and vision assessment.",
      },
      claims: ["PDP-IDD-010", "PDP-IDD-020"],
    },
    {
      id: "overshadow",
      kind: "process",
      label: "Diagnostic overshadowing and barriers to care",
      from: [{ id: "behaviour", verb: "is misread through", type: "worsens" }],
      uncertain: true,
      why: {
        beginner: "Health workers may wrongly think new symptoms are 'just part of the disability', and services may be hard to use.",
        student: "Symptoms attributed to the disability, communication barriers, inaccessible services and assumptions about quality of life delay diagnosis; the relative contribution of each varies between settings.",
      },
      claims: ["PDP-IDD-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Missed illness, inappropriate sedation, avoidable early death",
      from: [{ id: "overshadow", verb: "leads to", type: "risk" }],
      why: {
        beginner: "Treatable illnesses can be missed, people may be given calming medicines instead of the right treatment, and some die younger than they should.",
        student: "People with intellectual disability die younger on average than the general population, with deaths from causes such as aspiration pneumonia, epilepsy and constipation that are sometimes avoidable; inappropriate psychotropic prescribing adds harm.",
      },
      claims: ["PDP-IDD-010"],
    },
  ],
  mindMap: [
    { label: "Genetic", items: ["Down syndrome", "Fragile X syndrome", "Microdeletion syndromes", "Single-gene disorders", "Inborn errors of metabolism"] },
    { label: "Acquired", items: ["Fetal alcohol spectrum disorder", "Congenital infection", "Hypoxic-ischaemic encephalopathy", "Extreme prematurity", "Meningitis or encephalitis", "Head injury", "Severe neglect"] },
    { label: "Associated conditions", items: ["Epilepsy", "Hearing and visual impairment", "Autism", "Dysphagia and aspiration", "Constipation", "Reflux", "Dental disease", "Mental illness"] },
    { label: "Hidden causes of behaviour change", items: ["Dental pain", "Constipation", "Reflux", "Ear or urinary infection", "Medicine side effects", "Change in routine or carers", "Abuse"] },
    { label: "Red flags", items: ["New behaviour that challenges", "Weight loss or food refusal", "Coughing with meals", "Change in seizures", "Loss of skills", "Safeguarding concern"] },
    { label: "Care principles", items: ["Reasonable adjustments", "Communication aids and passports", "Annual health check", "Mental capacity and best interests", "Review psychotropic medicines"] },
  ],
  presentation: {
    symptoms: [
      { text: "Global developmental delay in early childhood", node: "limits", presents: ["abnormal-development-developmental-delay"] },
      { text: "Struggling with learning and independence compared with peers", node: "limits", presents: ["struggling-to-cope-with-activities-of-daily-living"] },
      { text: "New aggression, self-injury, sleep disturbance or food refusal", node: "behaviour", presents: ["behavioural-difficulties-in-childhood", "behaviour-personality-change", "sleep-problems"] },
      { text: "Coughing or choking with meals, chest infections", node: "comorbid", presents: ["swallowing-problems", "choking", "cough"] },
      { text: "Seizures", node: "comorbid", presents: ["fits-seizures"] },
    ],
    signs: [
      { text: "Dysmorphic features or abnormal head size", node: "genetic", presents: ["dysmorphic-child", "congenital-abnormalities"] },
      { text: "Dental decay, impacted stool, ear infection on examination", node: "behaviour", presents: ["constipation-presentation", "painful-ear"] },
      { text: "Weight loss or poor growth", node: "harm", presents: ["weight-loss", "faltering-growth-failure-to-thrive-presentation"] },
      { text: "Hearing or visual impairment", node: "comorbid", presents: ["hearing-loss", "vision-change-loss-acute-and-gradual"] },
    ],
    labs: [
      { text: "Chromosomal microarray or fragile X result", node: "assessment" },
      { text: "Standardised cognitive and adaptive assessment", node: "assessment", claims: ["PDP-IDD-001", "PDP-IDD-020"] },
      { text: "Abnormal thyroid function (for example in Down syndrome)", node: "comorbid" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from the person and from family and carers who know them well, including their usual baseline; full examination with reasonable adjustments",
        shows: {
          beginner: "What has changed from the person's usual self, and any signs of pain or illness.",
          student: "Baseline communication, behaviour and abilities; timing of change; pain cues; bowels, eating, sleep, seizures, medicines; examine teeth, ears, abdomen, skin, chest; consider safeguarding.",
        },
        node: "behaviour",
        claims: ["PDP-IDD-020"],
      },
      { test: "Review of medicines, including psychotropics and antiepileptic drugs", shows: "Side effects or interactions that may cause sedation, constipation or behaviour change.", node: "behaviour", claims: ["PDP-IDD-020"] },
    ],
    confirmatory: [
      { test: "Targeted tests for suspected causes (urine, bloods, abdominal imaging for constipation, dental assessment, swallowing assessment)", shows: "Infection, constipation, dental disease, aspiration risk.", node: "comorbid", claims: ["PDP-IDD-020"] },
      { test: "Hearing and vision assessment", shows: "Sensory impairment contributing to communication and behaviour difficulties.", node: "comorbid", claims: ["PDP-IDD-020"] },
    ],
    definitive: [
      { test: "Diagnostic assessment of intellectual disability: cognitive and adaptive testing; genetic testing (chromosomal microarray, fragile X) and metabolic tests as indicated", shows: "Confirms and grades intellectual disability and may identify a cause.", node: "assessment", claims: ["PDP-IDD-001", "PDP-IDD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat new behaviour that challenges as a possible sign of pain or illness: look for and treat a physical cause before considering psychotropic medicine", claims: ["PDP-IDD-020"] },
    ],
    firstLine: [
      { action: "Make reasonable adjustments: longer appointments, easy-read information, communication aids, a quiet environment, and involve people who know the person well", claims: ["PDP-IDD-020"] },
      { action: "Assess capacity for each decision; if the person lacks capacity, act in their best interests, consulting family and carers, under mental capacity legislation", claims: ["PDP-IDD-020"] },
    ],
    definitive: [
      { action: "Multidisciplinary support through community learning disability teams: speech and language therapy, psychology, positive behaviour support, occupational therapy and education", claims: ["PDP-IDD-001", "PDP-IDD-020"] },
      { action: "Offer an annual health check from age 14 and a health action plan, screen for associated conditions, and review psychotropic medicines regularly to avoid overmedication", claims: ["PDP-IDD-001", "PDP-IDD-020"] },
    ],
    escalation: [
      { action: "Refer to learning disability psychiatry for suspected mental illness or behaviour that remains challenging after physical causes are excluded", claims: ["PDP-IDD-020"] },
      { action: "Any concern about abuse or neglect: follow safeguarding procedures for children or adults as appropriate", claims: ["PDP-IDD-001"] },
    ],
  },
  reasoning: [
    { answer: "Intellectual and adaptive abilities develop with brain growth in childhood, shaped by genes, the environment before birth and early experience." },
    { answer: "Genetic conditions or brain injury before, during or after birth limit intellectual and adaptive development; many have no cause found." },
    { answer: "Lifelong limitation in learning and independence, with more epilepsy, sensory loss, dysphagia, constipation and mental illness, and shorter life expectancy." },
    { answer: "Developmental delay in early childhood, school difficulties, or, in a known person, behaviour change that signals illness or pain." },
    { answer: "For behaviour change, most likely: pain (dental, constipation, reflux), infection, medicine effects, change in environment. Most dangerous: aspiration, uncontrolled epilepsy, serious illness missed, abuse. For the cause of intellectual disability: genetic conditions first, then acquired injury." },
    { answer: "New behaviour that challenges, food refusal or weight loss, coughing with meals, change in seizures, loss of skills, safeguarding concern." },
    { answer: "Find and treat physical causes first, make reasonable adjustments, involve carers, apply capacity principles, and support through multidisciplinary teams." },
    { answer: "A physical cause redirects treatment; mental illness brings learning disability psychiatry; lack of capacity brings best interests decisions; safeguarding concerns bring referral." },
  ],
  twist: {
    change: "The same young man has had more chest infections, coughs during meals and has lost weight over six months.",
    consequence: "Suspect dysphagia with aspiration: speech and language therapy swallowing assessment, nutritional review and treatment of chest infections; aspiration pneumonia is a leading cause of avoidable death.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with severe intellectual disability who develops constipation might present with aggression.",
      prompt: "How does someone show pain if they cannot describe it in words?",
      keyPoints: ["Limited verbal communication", "Pain and discomfort cannot be reported", "Distress is expressed through behaviour", "Behaviour change is misread as part of the disability", "Treating the cause resolves the behaviour"],
      model: "A person with severe intellectual disability may not be able to say they are uncomfortable. Constipation causes pain and distress that are expressed through behaviour such as aggression, self-injury or poor sleep. If this is attributed to the disability, the cause is missed; finding and treating the constipation relieves the pain and the behaviour.",
      rule: "Behaviour change is communication: look for the cause.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman with Down syndrome and moderate intellectual disability has become slower, less engaged in activities, is gaining weight and sleeps more. Her carers think she is 'just getting older'.",
      prompt: "What should be considered before accepting this explanation?",
      keyPoints: ["Change from her baseline", "Diagnostic overshadowing", "Hypothyroidism is common in Down syndrome", "Also consider depression, hearing or vision loss, sleep apnoea and early-onset dementia", "Check thyroid function and assess fully"],
      model: "A change from her usual self should not be put down to age or disability. In Down syndrome, hypothyroidism is common and causes slowing and weight gain; depression, sensory loss, obstructive sleep apnoea and early-onset Alzheimer disease are also more common. She needs a full assessment including thyroid function.",
      answerLabel: "Possible hypothyroidism (avoid diagnostic overshadowing)",
      rule: "A change from baseline is never 'just the disability'.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 14-year-old boy has moderate intellectual disability, a long face, large ears, hyperextensible joints and, after puberty, enlarged testes. His maternal uncle has a similar learning disability.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Fragile X syndrome", why: "Correct. The commonest inherited cause of intellectual disability, X-linked, with these physical features." },
        { text: "Down syndrome", why: "Has different features such as upslanting palpebral fissures and a single palmar crease; usually not familial in this pattern.", errorType: "discrimination" },
        { text: "Fetal alcohol spectrum disorder", why: "Does not explain the family history through the maternal line or macroorchidism.", errorType: "discrimination" },
        { text: "Klinefelter syndrome", why: "Causes small testes and usually milder learning difficulties.", errorType: "knowledge" },
        { text: "Hypoxic-ischaemic encephalopathy", why: "An acquired cause with no family pattern.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Long face, large ears, joint laxity, macroorchidism and an affected maternal male relative point to fragile X syndrome.",
      rule: "Intellectual disability in a male through the maternal line: think fragile X.",
    },
    q4: {
      kind: "investigation",
      stem: "A 7-year-old has moderate intellectual disability with no clear cause from history or examination. His parents ask whether there is an explanation.",
      lead: "Which investigation is usually offered first?",
      options: [
        { text: "Chromosomal microarray and fragile X testing", why: "Correct. These give the highest yield for unexplained intellectual disability." },
        { text: "EEG", why: "Only if seizures are suspected.", errorType: "application" },
        { text: "MRI brain in every case", why: "Imaging is targeted to neurological signs or abnormal head growth.", errorType: "threshold" },
        { text: "Karyotype only", why: "Microarray detects smaller deletions and duplications that a karyotype misses.", errorType: "knowledge" },
        { text: "No tests are useful", why: "Genetic testing finds a cause in a meaningful proportion and informs counselling.", errorType: "application" },
      ],
      correct: 0,
      explanation: "First-line genetic tests are chromosomal microarray and fragile X testing, with further tests guided by findings.",
      rule: "Unexplained intellectual disability: microarray and fragile X.",
    },
    q5: {
      kind: "management",
      stem: "A 25-year-old man with severe intellectual disability has become aggressive over a week. His carers ask for an antipsychotic. He has not opened his bowels for six days and his abdomen is distended.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Assess and treat the constipation, then review his behaviour", why: "Correct. A physical cause of pain must be treated first." },
        { text: "Start an antipsychotic", why: "Medication would mask a treatable cause and add side effects.", errorType: "sequencing" },
        { text: "Refer to psychiatry and wait", why: "The physical cause should be treated now.", errorType: "sequencing" },
        { text: "Increase supervision only", why: "Ignores a likely cause of pain.", errorType: "application" },
        { text: "Prescribe a benzodiazepine for agitation", why: "Sedation without treating the cause risks harm.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Behaviour that challenges is treated by finding and addressing its cause; psychotropic medicines are not a first response.",
      rule: "Treat the pain, not the behaviour.",
      safetyCritical: true,
    },
  },
  levels: {
    "Brain development builds intellectual and adaptive abilities": { beginner: "A growing brain learns new skills" },
    "Genetic or chromosomal condition": { beginner: "A difference in the genes" },
    "Antenatal, perinatal or early childhood brain injury": { beginner: "Harm to the young brain" },
    "Limited intellectual and adaptive functioning from childhood": { beginner: "Learning and daily life are harder" },
    "Associated conditions: epilepsy, sensory loss, autism, dysphagia": { beginner: "Other health problems that come with it" },
    "Behaviour change as a sign of pain, illness or distress": { beginner: "Behaviour shows something is wrong" },
    "Cognitive and adaptive assessment; genetic testing": { beginner: "Tests of skills and genes" },
    "Diagnostic overshadowing and barriers to care": { beginner: "Symptoms blamed on the disability" },
    "Missed illness, inappropriate sedation, avoidable early death": { beginner: "Missed illness and early death" },
  },
  enquiry: {
    opening: "People with intellectual disability die younger, on average, than the general population, and some of those deaths are judged avoidable.",
    questions: [
      {
        question: "How much of the gap in life expectancy is due to health care rather than the underlying conditions?",
        status: "debated",
        answer: {
          beginner: "Some of the gap comes from the health conditions that go with intellectual disability, and some from care being delayed or missed. How much each matters is not agreed.",
          student: "Reviews of deaths have found delays in diagnosis and treatment, problems with reasonable adjustments and misapplication of capacity law, alongside high rates of epilepsy, aspiration and congenital conditions; separating these contributions is difficult.",
          advanced: "Judgements of avoidability depend on the reviewer and the records available, and comparisons between countries and over time are affected by differences in how intellectual disability is identified and how deaths are reviewed.",
        },
        discriminate: "Do targeted interventions such as annual health checks and reasonable adjustments narrow the gap in avoidable deaths over time?",
        limits: "Mortality review methods vary, and people with mild intellectual disability are under-identified in health records.",
        claims: ["PDP-IDD-010"],
      },
    ],
  },
  sources: [S.cksLearningDis, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-IDD-010", text: "Definition of intellectual disability by intellectual and adaptive functioning with onset in childhood and grading by support needs; genetic and acquired causes including Down syndrome and fragile X syndrome; associated conditions such as epilepsy, sensory impairment, autism, dysphagia, constipation and hypothyroidism in Down syndrome; behaviour change as communication of pain or illness; diagnostic overshadowing; and reduced life expectancy with some avoidable deaths. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-IDD-001", text: "A learning disability has three core criteria: lower intellectual ability (usually IQ under 70), significant impairment of social or adaptive functioning, and onset in childhood. Suspected cases are referred to the local learning disability team, with clinical genetics referral if a chromosomal or genetic cause is suspected and safeguarding referral for concerns about exploitation, abuse or neglect. Adults and young people over 14 are offered an annual health check in primary care; drug treatment is reviewed and monitored.", source: "nice-cks-learning-disabilities", locator: "Summary; Management, suspected and confirmed learning disability", review: "unreviewed" },
    { id: "PDP-IDD-020", text: "Assessment of behaviour change with history from carers, baseline, examination with reasonable adjustments and medicine review; targeted tests including dental and swallowing assessment; hearing and vision testing; diagnostic cognitive and adaptive assessment with chromosomal microarray and fragile X testing; treating physical causes before psychotropic medicine; reasonable adjustments and communication aids; capacity assessment and best interests decisions under mental capacity legislation; community learning disability team support; regular health checks, health action plans and psychotropic review; psychiatry referral; and safeguarding procedures. Not yet checked against NICE, legislation or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
