import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Obsessive-compulsive disorder. Teaching draft, not clinically reviewed.
 * Treatment steps are general UK teaching and have not been checked against UK guidance.
 */
export const obsessiveCompulsiveDisorderOcd: TopicPage = {
  slug: "obsessive-compulsive-disorder-ocd",
  vignette: {
    text:
      "A 24-year-old trainee accountant is referred with cracked, bleeding hands. He washes them for ten minutes after touching door handles because a thought keeps telling him he will carry germs home and make his young niece ill. He knows the thought is exaggerated and that it is his own, but if he resists the urge the dread builds until he gives in. He is now late for work most days and has stopped visiting his sister.",
    question: "Why does washing, which relieves his distress, make the problem worse?",
    reveal:
      "Obsessive-compulsive disorder. The intrusive thought (obsession) causes anxiety; washing (compulsion) relieves it for a short time, which reinforces both the urge and the belief that the thought was dangerous. Treatment is cognitive behavioural therapy with exposure and response prevention, a selective serotonin reuptake inhibitor, or both, according to severity. Ask about depression and suicidal thoughts.",
  },
  summary: {
    beginner:
      "In obsessive-compulsive disorder, unwanted thoughts, images or urges push into the mind again and again and cause distress. The person feels driven to repeat actions, such as washing or checking, to make the feeling go away. They usually know it is excessive. A talking treatment that involves facing the fear without doing the ritual, and certain antidepressants, are effective.",
    student:
      "Obsessive-compulsive disorder (OCD) is defined by obsessions (recurrent, intrusive, unwanted thoughts, images or urges recognised as the person's own) and compulsions (repetitive behaviours or mental acts performed to reduce distress or prevent a feared event) that are time-consuming or cause impairment. Common themes: contamination and washing, doubt and checking, symmetry and ordering, and taboo intrusive thoughts of harm, sex or blasphemy. Treat with cognitive behavioural therapy (CBT) that includes exposure and response prevention (ERP), a selective serotonin reuptake inhibitor (SSRI), or both in severe illness. Clomipramine is an alternative; antipsychotic augmentation is a specialist decision. Distinguish from obsessive-compulsive personality disorder, psychosis and depressive rumination.",
    advanced:
      "Intrusive thoughts occur in most healthy people; the disorder lies in how they are appraised (inflated responsibility, thought-action fusion, need for certainty) and in the neutralising that follows. Imaging implicates cortico-striato-thalamo-cortical loops, and the selective response to serotonergic but not noradrenergic antidepressants is a pharmacological clue, yet neither gives a full causal account. Insight lies on a spectrum, and poor-insight OCD can be hard to separate from delusional disorder.",
  },
  normal: {
    beginner: "Everybody has odd or unpleasant thoughts that pop up now and then. Normally the brain dismisses them and moves on.",
    student:
      "Intrusive thoughts are a normal product of threat monitoring. Frontal-striatal circuits select and terminate actions, giving the sense that a task, such as locking a door, is complete.",
    advanced: "Orbitofrontal cortex and anterior cingulate signal error and incompleteness; the striatum gates habitual sequences. A satisfactory stop signal ends checking in health.",
  },
  keyPoints: [
    "Obsessions are intrusive, unwanted and recognised as the person's own thoughts.",
    "Compulsions relieve anxiety briefly and so maintain the disorder.",
    "CBT with exposure and response prevention is the core psychological treatment.",
    "SSRIs are used at higher doses and for longer than in depression before judging response.",
    "Ask about depression and suicide; taboo intrusive thoughts are not intentions.",
  ],
  mechanism: [
    {
      id: "predisposing",
      kind: "trigger",
      label: "Predisposing: family history, anxious or perfectionist traits, early onset",
      why: {
        beginner: "The condition runs in some families and often begins in childhood or early adult life.",
        student: "Heritability is higher in childhood-onset OCD; tic disorders, perfectionism and an inflated sense of responsibility are associated.",
      },
      claims: ["PSY-OCD-010"],
    },
    {
      id: "precipitating",
      kind: "trigger",
      label: "Precipitating: stress, new responsibility such as a baby, illness",
      why: {
        beginner: "Symptoms often start or flare at times of stress or new responsibility, for example around the birth of a child.",
        student: "Life transitions that raise perceived responsibility; the perinatal period is a recognised time of onset or relapse.",
      },
      claims: ["PSY-OCD-010"],
    },
    {
      id: "appraisal",
      kind: "process",
      label: "A normal intrusive thought is judged dangerous and one's own responsibility",
      from: [{ id: "predisposing", verb: "shapes", type: "causes" }, { id: "precipitating", verb: "primes", type: "causes" }],
      why: {
        beginner: "Instead of shrugging the thought off, the person feels that having it means something terrible could happen and that it would be their fault.",
        student: "Inflated responsibility, overestimation of threat, thought-action fusion and intolerance of uncertainty turn an intrusion into an obsession.",
      },
      claims: ["PSY-OCD-010"],
    },
    {
      id: "circuit",
      kind: "process",
      label: "Overactive cortico-striato-thalamo-cortical loop",
      from: [{ id: "predisposing", verb: "may act through an", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Brain circuits that signal that something is wrong or unfinished appear to be overactive. Whether this is a cause or a result is not settled.",
        student: "Increased orbitofrontal, anterior cingulate and caudate activity that falls with successful treatment. Direction of causation is unproven, so the link is marked uncertain.",
      },
      claims: ["PSY-OCD-010"],
    },
    {
      id: "obsession",
      kind: "symptom",
      label: "Obsessions with rising anxiety",
      from: [{ id: "appraisal", verb: "produces", type: "causes" }, { id: "circuit", verb: "sustains", type: "causes" }],
      why: {
        beginner: "The thought keeps returning and brings dread, disgust or a feeling that things are not right.",
        student: "Ego-dystonic, resisted at least at first, and recognised as arising in the person's own mind, which separates them from thought insertion.",
      },
      claims: ["PSY-OCD-010"],
    },
    {
      id: "compulsion",
      kind: "symptom",
      label: "Compulsions: washing, checking, ordering, counting, mental rituals",
      from: [{ id: "obsession", verb: "drives", type: "causes" }],
      why: {
        beginner: "The person performs an action, or repeats words in their head, to cancel out the thought or make sure nothing bad happens.",
        student: "Overt or covert neutralising acts, often rule-bound and excessive. Reassurance seeking and avoidance work in the same way.",
      },
      claims: ["PSY-OCD-010"],
    },
    {
      id: "relief",
      kind: "process",
      label: "Brief relief reinforces the ritual and confirms the fear",
      from: [{ id: "compulsion", verb: "gives", type: "worsens" }],
      predict: "Anxiety falls after the ritual. What does the brain learn from that?",
      why: {
        beginner: "Because the ritual works for a moment, the brain learns to do it again and never finds out that the fear would have faded by itself.",
        student: "Negative reinforcement; the feared outcome is never disconfirmed and habituation cannot occur. ERP breaks this step.",
      },
      claims: ["PSY-OCD-010"],
    },
    {
      id: "scale",
      kind: "lab",
      label: "Severity on the Yale-Brown Obsessive Compulsive Scale",
      from: [{ id: "compulsion", verb: "is rated by", type: "reveals" }],
      why: "There is no laboratory test. The clinician-rated Yale-Brown scale (Y-BOCS) scores time occupied, interference, distress, resistance and control for obsessions and compulsions, and tracks response to treatment.",
      claims: ["PSY-OCD-010"],
    },
    {
      id: "complications",
      kind: "complication",
      label: "Depression, suicide risk, skin damage, lost work, family drawn into rituals",
      from: [{ id: "relief", verb: "over time leads to", type: "risk" }],
      why: {
        beginner: "Rituals can take up hours a day. People become low and isolated, and relatives often end up helping with the rituals.",
        student: "Comorbid depression is common and raises suicide risk. Irritant hand dermatitis, functional decline and family accommodation of rituals are typical.",
      },
      claims: ["PSY-OCD-010"],
    },
  ],
  mindMap: [
    { label: "Obsession themes", items: ["Contamination", "Doubt about harm", "Symmetry and exactness", "Unwanted aggressive, sexual or religious thoughts"] },
    { label: "Compulsions", items: ["Washing and cleaning", "Checking", "Ordering and repeating", "Counting and mental rituals", "Reassurance seeking"] },
    { label: "Differentials", items: ["Obsessive-compulsive personality disorder", "Psychosis", "Depressive rumination", "Generalised anxiety disorder", "Body dysmorphic disorder", "Tic disorder", "Autism"] },
    { label: "Treatment", items: ["CBT with ERP", "SSRI", "Clomipramine", "Antipsychotic augmentation by a specialist", "Family involvement"] },
  ],
  presentation: {
    symptoms: [
      { text: "Intrusive, unwanted thoughts, images or urges that cause anxiety or disgust", node: "obsession", presents: ["feeling-anxious"] },
      { text: "Repetitive washing, checking, ordering or mental rituals, often for more than an hour a day", node: "compulsion" },
      { text: "Avoidance of triggers and repeated requests for reassurance", node: "relief" },
      { text: "Low mood, hopelessness or suicidal thoughts", node: "complications", presents: ["altered-mood", "suicidal-thoughts"] },
    ],
    signs: [
      { text: "Mental state: anxious; thoughts recognised as own and excessive; insight usually preserved; no hallucinations", node: "obsession" },
      { text: "Red, cracked hands from washing", node: "complications" },
    ],
    labs: [
      { text: "No diagnostic test; Y-BOCS records severity", node: "scale" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and mental state examination, with direct screening questions about washing, checking and intrusive thoughts",
        shows: {
          beginner: "People are often ashamed of their thoughts and hide them, so gentle, direct questions are needed.",
          student: "Content of obsessions, nature and duration of compulsions, resistance, insight, avoidance, impairment and family accommodation. Ask in anyone with depression, anxiety, eating disorders, body dysmorphic concerns or unexplained hand dermatitis.",
        },
        node: "obsession",
        claims: ["PSY-OCD-020"],
      },
      { test: "Risk assessment", shows: "Depression, self-harm and suicidal thoughts; self-neglect. Ego-dystonic thoughts of harming others, including a baby, are obsessions and are distinguished from intent by the distress and avoidance they cause; seek senior advice if in doubt.", node: "complications", claims: ["PSY-OCD-020"] },
    ],
    confirmatory: [
      { test: "Severity rating, for example the Y-BOCS", shows: "Grades functional impairment as mild, moderate or severe, which guides the intensity of treatment.", node: "scale", claims: ["PSY-OCD-020"] },
    ],
    definitive: [
      { test: "Specialist assessment when the diagnosis is uncertain or insight is poor", shows: "Separates OCD from psychosis, autism, tic disorders and personality disorder, and identifies comorbidity.", node: "appraisal", claims: ["PSY-OCD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess suicide risk and depression; explain the diagnosis and that intrusive thoughts are not wishes or intentions", claims: ["PSY-OCD-020"] },
    ],
    firstLine: [
      { action: "Mild impairment: low-intensity CBT including exposure and response prevention (ERP), up to 10 therapist hours; if not enough, a choice of SSRI or more intensive CBT", claims: ["PSY-OCD-001"] },
      { action: "Moderate impairment: a choice of more intensive CBT with ERP (over 10 therapist hours) or an SSRI (fluoxetine, fluvoxamine, paroxetine, sertraline or citalopram)", claims: ["PSY-OCD-001"] },
      { action: "Severe impairment: combined SSRI and intensive CBT with ERP", claims: ["PSY-OCD-001"] },
    ],
    definitive: [
      { action: "Give an SSRI an adequate trial (about 12 weeks) before judging response; if effective, continue for at least 12 months and withdraw gradually", claims: ["PSY-OCD-001"] },
      { action: "No adequate response to an SSRI or CBT alone: multidisciplinary review, then combined SSRI and CBT; then a different SSRI or clomipramine; involve family so that they stop taking part in rituals", claims: ["PSY-OCD-001","PSY-OCD-020"] },
    ],
    escalation: [
      { action: "Refer to specialist OCD or community mental health services for severe, treatment-resistant illness, significant risk or self-neglect; augmentation with an antipsychotic and intensive or inpatient programmes are specialist decisions", claims: ["PSY-OCD-001","PSY-OCD-020"] },
    ],
  },
  reasoning: [
    { answer: "Intrusive thoughts are normal and are usually dismissed; actions end when they feel complete." },
    { answer: "An intrusion is judged dangerous, causes anxiety and is neutralised by a ritual that is then reinforced." },
    { answer: "Rituals expand to fill hours, with avoidance, depression, skin damage and strain on the family." },
    { answer: "Washing, checking or hidden mental rituals; often via dermatology, lateness at work or a relative's concern." },
    { answer: "Obsessive-compulsive personality disorder, psychosis, depression, generalised anxiety, body dysmorphic disorder, tics and autism." },
    { answer: "Suicidal thoughts, severe self-neglect such as not eating or drinking because of rituals, and loss of insight." },
    { answer: "Break the reinforcement loop with ERP, lower the drive with an SSRI, and combine them when illness is severe." },
    { answer: "Beliefs held with delusional conviction, or thoughts felt to come from outside, suggest psychosis and change the pathway." },
  ],
  twist: {
    change: "The man says the thoughts about germs are put into his head by a neighbour's machine, and he hears the neighbour commenting on his washing.",
    consequence: "Thoughts experienced as inserted from outside, with third-person auditory hallucinations, indicate a psychotic illness, not OCD. He needs urgent psychiatric assessment; ERP is not the treatment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how exposure and response prevention works in OCD.",
      prompt: "Which step of the cycle does it interrupt?",
      keyPoints: ["Graded exposure to the trigger", "Ritual is not performed", "Anxiety habituates without neutralising", "Feared outcome is disconfirmed"],
      model: "The person faces the trigger in graded steps and refrains from the compulsion. Anxiety rises, then falls by itself, and the feared outcome does not occur. This removes the negative reinforcement that maintained the ritual and weakens the belief that the thought was dangerous.",
      rule: "Face the fear, drop the ritual.",
    },
    q2: {
      kind: "recognition",
      stem: "A senior clerk is proud of his high standards, makes detailed lists, cannot delegate and sees nothing wrong with this, though colleagues find him rigid. He has no intrusive thoughts or rituals.",
      prompt: "What is the likely diagnosis, and how does it differ from OCD?",
      keyPoints: ["Lifelong traits of perfectionism and control", "Ego-syntonic: seen as reasonable", "No true obsessions or compulsions", "OCD is ego-dystonic"],
      model: "Obsessive-compulsive (anankastic) personality disorder. The traits are ego-syntonic and pervasive. In OCD the thoughts are unwanted and distressing, and the rituals are resisted.",
      answerLabel: "Obsessive-compulsive personality disorder",
      rule: "OCD distresses the person; the personality style feels right to them.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old woman has OCD with moderate functional impairment. She would prefer not to take medication.",
      lead: "Which treatment should be offered?",
      options: [
        { text: "Cognitive behavioural therapy including exposure and response prevention", why: "Correct. ERP is the active psychological treatment for OCD." },
        { text: "Psychodynamic psychotherapy", why: "Not an effective treatment for OCD.", errorType: "knowledge" },
        { text: "Relaxation training alone", why: "Does not address the reinforcement cycle.", errorType: "mechanism" },
        { text: "A short course of diazepam", why: "Benzodiazepines do not treat OCD and risk dependence.", errorType: "knowledge" },
        { text: "Repeated reassurance that her fears are unfounded", why: "Reassurance acts as a compulsion and maintains the problem.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Moderate OCD: more intensive CBT with ERP or an SSRI, by preference.",
      rule: "OCD therapy means ERP.",
    },
    q4: {
      kind: "management",
      stem: "A man with OCD has taken an SSRI at a standard antidepressant dose for four weeks with little change. He has no side effects.",
      lead: "What is the best next step?",
      options: [
        { text: "Continue, increasing the dose if tolerated, and reassess after an adequate trial", why: "Correct. OCD usually needs higher doses and around 12 weeks before response is judged." },
        { text: "Stop the SSRI as ineffective", why: "Four weeks is too short to judge.", errorType: "threshold" },
        { text: "Switch to a benzodiazepine", why: "Not a treatment for OCD.", errorType: "knowledge" },
        { text: "Add an antipsychotic in primary care", why: "Augmentation is a specialist step after adequate SSRI trials.", errorType: "sequencing" },
        { text: "Refer for electroconvulsive therapy", why: "Not a treatment for OCD.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Dose and duration both need to be adequate before an SSRI is said to have failed.",
      rule: "OCD: higher dose, longer trial.",
    },
    q5: {
      kind: "discrimination",
      stem: "Three weeks after giving birth, a woman is tormented by images of dropping her baby down the stairs. She is horrified, avoids carrying the baby near the stairs and asks her partner to check on the baby constantly. She has no hallucinations and her mood is anxious.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Postnatal obsessive-compulsive disorder", why: "Correct. The images are unwanted, distressing and lead to avoidance and checking, with insight intact." },
        { text: "Postpartum psychosis", why: "Would show delusions, hallucinations, confusion or marked mood disturbance and loss of insight.", errorType: "discrimination" },
        { text: "Normal adjustment to parenthood", why: "Fleeting intrusions are common, but this degree of distress and avoidance is a disorder.", errorType: "threshold" },
        { text: "Schizophrenia", why: "No psychotic symptoms.", errorType: "discrimination" },
        { text: "Factitious disorder imposed on another", why: "There is no fabrication of illness.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Ego-dystonic harm obsessions cause distress and avoidance; psychosis involves loss of contact with reality and needs emergency assessment.",
      rule: "Horrified by the thought and avoiding the trigger: obsession.",
    },
  },
  levels: {
    "Predisposing: family history, anxious or perfectionist traits, early onset": { beginner: "Family tendency and a careful nature" },
    "Precipitating: stress, new responsibility such as a baby, illness": { beginner: "Stress or new responsibility" },
    "A normal intrusive thought is judged dangerous and one's own responsibility": { beginner: "A passing thought is taken as a real danger" },
    "Overactive cortico-striato-thalamo-cortical loop": { beginner: "A brain circuit keeps signalling that something is wrong" },
    "Obsessions with rising anxiety": { beginner: "Unwanted thoughts that bring dread" },
    "Compulsions: washing, checking, ordering, counting, mental rituals": { beginner: "Rituals to cancel the thought" },
    "Brief relief reinforces the ritual and confirms the fear": { beginner: "Short relief keeps the habit going" },
    "Severity on the Yale-Brown Obsessive Compulsive Scale": { beginner: "A rating scale measures severity" },
    "Depression, suicide risk, skin damage, lost work, family drawn into rituals": { beginner: "Low mood, sore hands and a shrinking life" },
  },
  enquiry: {
    opening: "Antidepressants that act on serotonin help OCD; those that act mainly on noradrenaline do not.",
    questions: [
      {
        question: "Does the selective response to serotonergic medicines mean OCD is caused by a lack of serotonin?",
        status: "debated",
        answer: {
          beginner: "Not necessarily. A medicine can help without the illness being caused by a shortage of the chemical it acts on, just as paracetamol helps a headache that is not caused by a lack of paracetamol.",
          student: "The treatment response is well established, but direct evidence of a serotonin deficit is weak. Many people respond only partly, higher doses and longer trials are needed than in depression, and dopamine-blocking augmentation helps some, which points to a wider circuit disturbance involving several transmitters, including glutamate.",
          advanced: "Slow onset suggests that downstream adaptation in frontal-striatal circuits, not acute synaptic serotonin, is what matters. Genetic and imaging studies have not converged on a single transmitter abnormality, and the serotonin hypothesis is best seen as a pharmacological observation awaiting a mechanism.",
        },
        discriminate: "Showing that a measurable circuit change precedes clinical improvement on an SSRI, and is absent in non-responders, would link the drug effect to a mechanism.",
        limits: "Markers of brain serotonin function in living patients are indirect, and study samples are small.",
        claims: ["PSY-OCD-010"],
      },
    ],
  },
  sources: [S.cg31, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-OCD-010", text: "Definitions of obsessions and compulsions, common themes, cognitive appraisal model, negative reinforcement and the rationale for ERP, cortico-striatal circuit findings, the Y-BOCS, distinction from obsessive-compulsive personality disorder and psychosis, perinatal OCD, comorbidity and suicide risk, and the serotonin hypothesis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-OCD-001", text: "CG31 (2005): adults with mild impairment, low-intensity CBT including ERP (up to 10 therapist hours); mild impairment not helped or moderate impairment, a choice of SSRI or more intensive CBT with ERP; severe impairment, combined SSRI and CBT with ERP. First SSRIs: fluoxetine, fluvoxamine, paroxetine, sertraline or citalopram; raise the dose gradually after 4 to 6 weeks if needed; monitor under 30s closely for suicidal thoughts. Inadequate response within 12 weeks: multidisciplinary review and combined treatment; then a different SSRI or clomipramine. Continue an effective SSRI for at least 12 months; taper over several weeks. Antipsychotics alone should not normally be used. Children: guided self-help for mild OCD, CBT with ERP involving the family for moderate to severe; SSRI only if psychological treatment is declined, with careful monitoring.", source: "nice-cg31", locator: "Recommendations 1.5.1.1 to 1.5.1.11, 1.5.3.3, 1.5.3.8, 1.5.3.13, 1.5.3.15, 1.5.3.18, 1.5.3.21, 1.5.4.1 to 1.5.4.5", review: "unreviewed" },
    { id: "PSY-OCD-020", text: "Y-BOCS severity rating; risk assessment and intrusive harm thoughts; antipsychotic augmentation specifics; family involvement in rituals. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
