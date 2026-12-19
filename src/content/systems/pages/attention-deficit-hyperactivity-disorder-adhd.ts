import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Attention deficit hyperactivity disorder. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const attentionDeficitHyperactivityDisorderAdhd: TopicPage = {
  slug: "attention-deficit-hyperactivity-disorder-adhd",
  vignette: {
    text:
      "An 8-year-old boy is brought by his mother because his teacher says he cannot stay in his seat, calls out answers and rarely finishes his work. At home he loses his belongings, runs into the road without looking and cannot wait his turn in games. This has been the pattern since nursery. He is bright, sleeps well and his hearing test was normal.",
    question: "What links the restlessness, the unfinished work and the running into the road, and why does it matter that home and school both report it?",
    reveal:
      "Attention deficit hyperactivity disorder (ADHD). Differences in the brain networks that hold attention, inhibit impulses and wait for reward give inattention, hyperactivity and impulsivity from early childhood. The diagnosis needs symptoms in more than one setting with real impairment, made by a specialist using information from parents and school. Management starts with information, parent training and adjustments at school; if significant impairment persists, a stimulant such as methylphenidate is offered with monitoring of growth, pulse and blood pressure.",
  },
  summary: {
    beginner:
      "Some children and adults find it much harder than others to concentrate, sit still and stop and think before acting. It starts in childhood, shows at home and at school or work, and gets in the way of learning and friendships. It is not caused by bad parenting. Support, changes at school and sometimes medicine help a great deal.",
    student:
      "ADHD is a neurodevelopmental condition with persistent inattention, hyperactivity and impulsivity that began in childhood (before 12 years of age), is present in two or more settings and impairs functioning. It is highly heritable and often coexists with autism, tic disorders, specific learning difficulties, oppositional behaviour, anxiety and sleep problems. Diagnosis is clinical, by a specialist, using a developmental history and reports from more than one setting; rating scales support but do not make the diagnosis. Management: education and environmental adjustments, parent training programmes, and medicine (methylphenidate or lisdexamfetamine first; atomoxetine or guanfacine as alternatives) when impairment persists. Many people continue to have symptoms as adults.",
    advanced:
      "The dopamine and noradrenaline account rests largely on the action of the medicines and on group-level imaging differences; no biological test identifies an individual. Symptoms are dimensional in the population, so the diagnostic threshold is set by impairment rather than by a natural boundary, and the youngest children in a school year are diagnosed more often than the oldest. In girls and adults inattention dominates and the condition is easily missed.",
  },
  normal: {
    beginner: "The front of the brain helps us choose what to attend to, hold a plan in mind and stop ourselves acting on the first impulse. These skills grow steadily through childhood.",
    student:
      "Executive functions (sustained attention, working memory, response inhibition) depend on prefrontal cortex and its loops through the striatum and cerebellum, tuned by dopamine and noradrenaline. They mature into the mid-twenties.",
    advanced: "Catecholamine effects on prefrontal function follow an inverted U: too little or too much signalling impairs working memory.",
  },
  keyPoints: [
    "Inattention, hyperactivity and impulsivity from childhood, in two or more settings, with impairment.",
    "Diagnosis is clinical and made by a specialist; there is no blood test or scan.",
    "Look for coexisting autism, learning difficulties, tics, anxiety and sleep problems.",
    "Environmental adjustments and parent support come first; stimulant medicine if impairment persists.",
    "Before and during medicine: height, weight, pulse and blood pressure.",
  ],
  mechanism: [
    {
      id: "genes",
      kind: "trigger",
      label: "Strong genetic predisposition",
      why: {
        beginner: "It runs in families. Often a parent or sibling has similar difficulties.",
        student: "Heritability is high and polygenic. A family history of ADHD or other neurodevelopmental conditions is common.",
      },
      claims: ["PSY-ADHD-010"],
    },
    {
      id: "early",
      kind: "trigger",
      label: "Early-life factors: prematurity, low birth weight, prenatal alcohol or smoking",
      uncertain: true,
      why: {
        beginner: "Some things around pregnancy and birth are linked with a higher chance, though it is hard to prove they are the cause.",
        student: "Associations are consistent, but shared genes and family circumstances make causation uncertain. Severe early deprivation and acquired brain injury are also associated.",
      },
      claims: ["PSY-ADHD-010"],
    },
    {
      id: "circuits",
      kind: "process",
      label: "Fronto-striatal networks develop differently; dopamine and noradrenaline signalling altered",
      from: [{ id: "genes", verb: "shapes", type: "causes" }, { id: "early", verb: "may add to", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "The brain's attention and self-control wiring matures differently.",
        student: "Group studies show delayed cortical maturation and altered catecholamine signalling in prefrontal and striatal circuits. The evidence is at group level, not diagnostic for an individual.",
      },
      claims: ["PSY-ADHD-010"],
    },
    {
      id: "executive",
      kind: "process",
      label: "Weak inhibition, working memory and tolerance of delay",
      from: [{ id: "circuits", verb: "leads to", type: "causes" }],
      predict: "A child cannot hold an instruction in mind or wait for a later reward. What will a teacher see in a quiet classroom?",
      why: {
        beginner: "It is hard to hold a plan in mind, to stop an impulse, or to wait.",
        student: "Deficits in response inhibition and working memory, with a preference for immediate over delayed reward. Performance is better with novelty, one-to-one attention and immediate feedback.",
      },
      claims: ["PSY-ADHD-010"],
    },
    {
      id: "inattention",
      kind: "symptom",
      label: "Inattention: careless mistakes, unfinished tasks, losing things",
      from: [{ id: "executive", verb: "is experienced as", type: "causes" }],
      why: "Easily distracted, forgetful, disorganised, avoids sustained mental effort and seems not to listen. This is the main feature in many girls and adults.",
      claims: ["PSY-ADHD-010"],
    },
    {
      id: "hyperactive",
      kind: "sign",
      label: "Hyperactivity and impulsivity: fidgeting, leaving seat, interrupting",
      from: [{ id: "executive", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Always on the go, talks a lot, cannot wait a turn and acts without thinking about danger.",
        student: "Observable overactivity and impulsive acts in clinic and classroom. In adults it becomes inner restlessness, impatience and risk-taking.",
      },
      claims: ["PSY-ADHD-010"],
    },
    {
      id: "scales",
      kind: "lab",
      label: "Rating scales from home and school raised in both settings",
      from: [{ id: "inattention", verb: "is recorded by", type: "reveals" }, { id: "hyperactive", verb: "is recorded by", type: "reveals" }],
      why: {
        beginner: "Questionnaires from parents and teachers show the same pattern in different places.",
        student: "Standardised parent and teacher questionnaires and school observation document pervasiveness and severity. They support the clinical diagnosis and help to track response to treatment.",
      },
      claims: ["PSY-ADHD-010", "PSY-ADHD-020"],
    },
    {
      id: "cycle",
      kind: "process",
      label: "Criticism, school failure and low self-esteem",
      from: [{ id: "inattention", verb: "brings", type: "causes" }, { id: "hyperactive", verb: "brings", type: "causes" }, { id: "executive", verb: "is strained further by", type: "worsens" }],
      why: {
        beginner: "Being told off all the time and falling behind makes a child feel useless and behave worse.",
        student: "Perpetuating factors: negative feedback, peer rejection, strained family relationships, poor sleep and unrecognised learning difficulties amplify the problems.",
      },
      claims: ["PSY-ADHD-010"],
    },
    {
      id: "outcomes",
      kind: "complication",
      label: "Underachievement, accidents, conduct problems, substance misuse, anxiety and depression",
      from: [{ id: "cycle", verb: "over years leads to", type: "risk" }, { id: "hyperactive", verb: "raises the risk of", type: "risk" }],
      why: "Untreated ADHD is associated with school exclusion, injuries and road traffic collisions, unemployment, offending, substance misuse, mood disorders and self-harm.",
      claims: ["PSY-ADHD-010"],
    },
  ],
  mindMap: [
    { label: "Core features", items: ["Inattention", "Hyperactivity", "Impulsivity"] },
    { label: "Needed for diagnosis", items: ["Onset in childhood", "Two or more settings", "Functional impairment", "Not better explained by another condition"] },
    { label: "Coexisting", items: ["Autism", "Tic disorders", "Specific learning difficulties", "Oppositional and conduct problems", "Anxiety and depression", "Sleep problems"] },
    { label: "Mimics", items: ["Hearing or visual impairment", "Sleep deprivation", "Learning disability", "Anxiety", "Absence seizures", "Neglect or abuse"] },
    { label: "Medicines", items: ["Methylphenidate", "Lisdexamfetamine", "Atomoxetine", "Guanfacine"] },
    { label: "Monitoring", items: ["Height and weight", "Pulse and blood pressure", "Appetite and sleep", "Tics", "Mood"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cannot sustain attention, does not finish tasks, loses things, forgetful", node: "inattention", presents: ["hyperactivity-and-or-inability-to-focus-concentrate"] },
      { text: "Acts without thinking, interrupts, cannot wait a turn", node: "hyperactive", presents: ["behavioural-difficulties-in-childhood"] },
      { text: "Adults: disorganisation, lateness, inner restlessness, unfinished projects", node: "inattention" },
      { text: "Low mood, anxiety or low self-esteem", node: "cycle", presents: ["altered-mood"] },
    ],
    signs: [
      { text: "Fidgeting, leaving the seat, running about, talking excessively", node: "hyperactive" },
      { text: "Better in novel or one-to-one situations such as the clinic room", node: "executive" },
    ],
    labs: [
      { text: "Parent and teacher rating scales raised in more than one setting", node: "scales" },
      { text: "No diagnostic blood test or imaging", node: "circuits" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from child, parents and school, with developmental, family and psychosocial history",
        shows: {
          beginner: "Shows when the difficulties began, where they happen and how much they get in the way.",
          student: "Establishes onset in childhood, pervasiveness across settings, impairment, and risk factors or stressors including safeguarding concerns.",
        },
        node: "inattention",
        claims: ["PSY-ADHD-020"],
      },
      { test: "Check hearing, vision, sleep and general physical health", shows: "Excludes common mimics of inattention.", node: "inattention", claims: ["PSY-ADHD-020"] },
    ],
    confirmatory: [
      { test: "Specialist assessment with standardised rating scales and, where useful, school observation", shows: "Diagnosis by a paediatrician, psychiatrist or other specialist trained in ADHD; scales support but never make the diagnosis on their own. Primary care should not make the first diagnosis or start medicine.", node: "scales", claims: ["PSY-ADHD-001"] },
    ],
    definitive: [
      { test: "Assessment for coexisting conditions: autism, learning difficulties, tics, mood and anxiety disorders, substance use", shows: "Coexisting conditions are common and change the plan.", node: "cycle", claims: ["PSY-ADHD-020"] },
      { test: "Before medicine: height, weight, pulse, blood pressure and cardiovascular history; ECG only if there are cardiac risk features", shows: "Baseline for monitoring and identifies people who need a cardiology opinion first.", node: "scales", claims: ["PSY-ADHD-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the diagnosis to the child and family; give information and sources of support; ask about safety, including accidents, self-harm and risk at home", claims: ["PSY-ADHD-020"] },
    ],
    firstLine: [
      { action: "Environmental adjustments at home and school: clear routines, short tasks, seating, movement breaks, immediate feedback; liaise with the school", claims: ["PSY-ADHD-020"] },
      { action: "ADHD-focused support and information for parents of all children; under 5s: group parent training first, with no medicine without a second specialist opinion", claims: ["PSY-ADHD-001"] },
    ],
    definitive: [
      { action: "Aged 5 and over with significant impairment after environmental changes: methylphenidate first, started by a specialist; lisdexamfetamine after an adequate 6-week trial without enough benefit; dexamfetamine if lisdexamfetamine works but lasts too long", claims: ["PSY-ADHD-001"] },
      { action: "Adults: lisdexamfetamine or methylphenidate first; switch between them after a 6-week trial; atomoxetine if both are not tolerated or not effective", claims: ["PSY-ADHD-001"] },
      { action: "Monitor height and weight, pulse and blood pressure, appetite, sleep, tics and mood; review the need for medicine at least yearly", claims: ["PSY-ADHD-020"] },
    ],
    escalation: [
      { action: "Children: atomoxetine or guanfacine if methylphenidate and lisdexamfetamine are not tolerated or not effective (guanfacine in adults only with tertiary advice); refer back to the specialist for poor response or new tics, psychosis, mania or cardiac symptoms", claims: ["PSY-ADHD-001","PSY-ADHD-020"] },
      { action: "Stimulants are controlled drugs: prescribe and store accordingly and be alert to diversion; plan transition to adult services", claims: ["PSY-ADHD-020"] },
    ],
  },
  reasoning: [
    { answer: "Prefrontal networks, tuned by dopamine and noradrenaline, sustain attention, hold plans in working memory and inhibit impulses." },
    { answer: "These networks develop differently, largely for genetic reasons, so inhibition, working memory and tolerance of delay are weak." },
    { answer: "Inattention, overactivity and impulsivity bring criticism, academic failure and low self-esteem, with later risks of accidents, substance misuse and mood disorder." },
    { answer: "A child who cannot sit still, finish work or wait, at home and at school, since early childhood; in adults, disorganisation and restlessness." },
    { answer: "Normal high activity, hearing or visual impairment, sleep deprivation, learning disability, autism, anxiety, attachment difficulties or abuse, absence seizures, hyperthyroidism." },
    { answer: "Safeguarding concerns, self-harm, dangerous impulsivity, and cardiac symptoms or family history of sudden death before starting stimulants." },
    { answer: "Change the environment and support the family first; add a medicine that raises prefrontal dopamine and noradrenaline when impairment persists." },
    { answer: "Age under 5, coexisting tics, anxiety or substance misuse, cardiovascular disease and poor growth all alter the choice or use of medicine." },
  ],
  twist: {
    change: "The same boy is inattentive and restless only at school. At home, at football and with his grandparents he concentrates well. He has recently been moved to a new class.",
    consequence: "Symptoms confined to one setting do not support ADHD. Look for a cause in that setting: a specific learning difficulty, bullying, hearing or vision problems, or a poor fit with the classroom.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a stimulant can reduce hyperactivity in ADHD.",
      prompt: "What do methylphenidate and amfetamines do to catecholamines in the prefrontal cortex?",
      keyPoints: ["Executive control depends on prefrontal dopamine and noradrenaline", "Signalling is thought to be suboptimal in ADHD", "Stimulants block reuptake (and amfetamines increase release)", "Better inhibition and attention reduce overactivity"],
      model: "Attention and impulse control depend on prefrontal circuits tuned by dopamine and noradrenaline. Methylphenidate blocks reuptake of both, and amfetamines also increase their release. Improving this signalling strengthens inhibition and sustained attention, so behaviour becomes calmer and more focused.",
      rule: "Stimulate the brake, not the engine.",
    },
    q2: {
      kind: "recognition",
      stem: "A 26-year-old has lost three jobs through lateness and unfinished work. She describes lifelong disorganisation, forgetfulness and restlessness; school reports said she was a daydreamer.",
      prompt: "What condition should be considered?",
      keyPoints: ["Lifelong pattern from childhood", "Inattention predominates", "Impairment in work and daily life", "Often missed in girls and women"],
      model: "Adult ADHD, predominantly inattentive. The childhood onset, pervasiveness and impairment suggest it; she needs specialist assessment and a search for coexisting mood, anxiety and substance use disorders.",
      answerLabel: "ADHD, predominantly inattentive",
      rule: "Lifelong, pervasive, impairing inattention.",
    },
    q3: {
      kind: "management",
      stem: "A 9-year-old has ADHD diagnosed by a specialist. After parent training and school adjustments he still has marked impairment. He has no cardiac history.",
      lead: "Which medicine is usually offered first?",
      options: [
        { text: "Methylphenidate", why: "Correct. The usual first medicine for children of school age with persisting impairment." },
        { text: "Atomoxetine", why: "An alternative when stimulants are unsuitable or have failed.", errorType: "sequencing" },
        { text: "Guanfacine", why: "Used later in children when stimulants are unsuitable.", errorType: "sequencing" },
        { text: "Risperidone", why: "An antipsychotic; not a treatment for ADHD.", errorType: "knowledge" },
        { text: "Melatonin", why: "May help sleep onset but does not treat core symptoms.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Stimulants are first; non-stimulants are alternatives.",
      rule: "School-age child: methylphenidate first.",
    },
    q4: {
      kind: "investigation",
      stem: "A 10-year-old is about to start methylphenidate. He is well with no cardiac symptoms and no family history of heart disease.",
      lead: "Which baseline assessment is needed?",
      options: [
        { text: "Height, weight, pulse and blood pressure", why: "Correct. Stimulants can reduce appetite and growth and raise pulse and blood pressure." },
        { text: "Echocardiogram", why: "Only if history or examination suggests heart disease.", errorType: "application" },
        { text: "Full blood count and liver function tests", why: "Not routinely needed for methylphenidate.", errorType: "knowledge" },
        { text: "Electroencephalogram", why: "Not needed without features of epilepsy.", errorType: "application" },
        { text: "MRI of the brain", why: "Imaging does not diagnose or guide treatment of ADHD.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Measure growth and cardiovascular observations at baseline and regularly; an ECG is reserved for cardiac risk features.",
      rule: "Stimulants: plot growth, check pulse and pressure.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 7-year-old stares blankly for a few seconds many times a day and then carries on. His teacher says he daydreams. He is not overactive or impulsive.",
      lead: "Which diagnosis must be excluded?",
      options: [
        { text: "Absence seizures", why: "Correct. Brief, frequent lapses in awareness with abrupt start and finish." },
        { text: "ADHD, predominantly inattentive", why: "Inattention is sustained and distractible rather than brief abrupt lapses.", errorType: "discrimination" },
        { text: "Autism spectrum disorder", why: "Would show social communication difficulties and restricted interests.", errorType: "discrimination" },
        { text: "Oppositional defiant disorder", why: "Defiance and anger, not blank spells.", errorType: "discrimination" },
        { text: "Tourette syndrome", why: "Motor and vocal tics, not lapses in awareness.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Brief stereotyped blank spells need an EEG rather than an ADHD pathway.",
      rule: "Blank spells are seizures until shown otherwise.",
    },
  },
  levels: {
    "Strong genetic predisposition": { beginner: "It runs in families" },
    "Early-life factors: prematurity, low birth weight, prenatal alcohol or smoking": { beginner: "Possible influences around pregnancy and birth" },
    "Fronto-striatal networks develop differently; dopamine and noradrenaline signalling altered": { beginner: "Attention and self-control wiring matures differently" },
    "Weak inhibition, working memory and tolerance of delay": { beginner: "Hard to stop, remember the plan and wait" },
    "Inattention: careless mistakes, unfinished tasks, losing things": { beginner: "Cannot keep focus or finish things" },
    "Hyperactivity and impulsivity: fidgeting, leaving seat, interrupting": { beginner: "Always on the go, acts before thinking" },
    "Rating scales from home and school raised in both settings": { beginner: "Parents and teachers report the same pattern" },
    "Criticism, school failure and low self-esteem": { beginner: "Constant telling-off and falling behind" },
    "Underachievement, accidents, conduct problems, substance misuse, anxiety and depression": { beginner: "Later problems at school, with safety and with mood" },
  },
  enquiry: {
    opening: "In many countries the youngest children in a school year are more likely to be diagnosed with ADHD than their oldest classmates.",
    questions: [
      {
        question: "If ADHD is strongly genetic, why should a child's month of birth affect the chance of diagnosis?",
        status: "debated",
        answer: {
          beginner: "A child nearly a year younger than classmates is naturally less able to sit still and concentrate. Compared with older children this can look like a disorder when it may be immaturity.",
          student: "Attention and self-control mature with age, and diagnosis relies on comparison with peers. A relatively young child may be judged against an older standard, which suggests some diagnoses reflect relative immaturity rather than a lasting condition. The finding does not mean ADHD is not real; it shows the threshold is context dependent.",
          advanced: "Interpretations differ: over-diagnosis in the youngest, under-diagnosis in the oldest, or genuine extra impairment caused by the demands of a classroom pitched at older children. The studies are observational and vary between school systems.",
        },
        discriminate: "Following relatively young children to see whether symptoms and impairment persist once age differences matter less would separate immaturity from an enduring condition.",
        limits: "There is no objective test against which to judge whether any one diagnosis is correct.",
        claims: ["PSY-ADHD-010"],
      },
    ],
  },
  sources: [S.ng87, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-ADHD-010", text: "Heritability and early-life associations of ADHD, fronto-striatal and catecholamine models, executive function deficits, core features in children and adults, coexisting conditions, differential diagnosis, long-term outcomes, mechanism of stimulant medicines and the relative-age effect. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-ADHD-001", text: "NG87: primary care should not make the first diagnosis or start medicine in children; consider watchful waiting up to 10 weeks and parent support before diagnosis; refer adults with typical features to a trained specialist. Do not diagnose on rating scales or observation alone. Under 5s: group parent training first; no medication without a second specialist opinion. Aged 5 and over: medication only if significant impairment persists after environmental changes. Baseline before medication: height, weight, pulse, blood pressure, cardiovascular assessment; ECG only with cardiac risk features; refer for cardiology opinion with specific features; child BP above 95th centile needs a specialist first. Children 5 and over: methylphenidate first, lisdexamfetamine after a 6-week trial, dexamfetamine if lisdexamfetamine is too long acting, atomoxetine or guanfacine if neither works or is tolerated. Adults: lisdexamfetamine or methylphenidate first, switch after 6 weeks, atomoxetine third.", source: "nice-ng87", locator: "Recommendations 1.2.7, 1.2.9, 1.2.10, 1.3.2, 1.5.7 to 1.5.16, 1.7.2, 1.7.4 to 1.7.15, 1.7.17", review: "unreviewed" },
    { id: "PSY-ADHD-020", text: "Hearing, vision and sleep checks; coexisting condition assessment; school adjustments; monitoring schedule and annual review; controlled drug prescribing and transition. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
