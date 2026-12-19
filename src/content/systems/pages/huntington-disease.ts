import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Huntington disease. Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const huntingtonDisease: TopicPage = {
  slug: "huntington-disease",
  vignette: {
    text:
      "A 44-year-old accountant is brought by his wife. Over two years he has become irritable and disorganised at work and has lost interest in his hobbies. She has noticed fidgety, flicking movements of his fingers and face that he seems unaware of, and he has started dropping things. His father died in his fifties in a nursing home after years of 'nerves and jerking'.",
    question: "Which part of the brain is failing, and why does the family history matter so much?",
    reveal:
      "An inherited neurodegenerative condition in which nerve cells of the striatum, deep in the brain, are progressively lost. The striatum normally helps to suppress unwanted movement and supports planning and mood, so its loss produces involuntary movements, personality change and cognitive decline together. Each child of an affected parent has a 1 in 2 chance of inheriting it. A genetic test confirms the diagnosis, but it has implications for the whole family and is offered with counselling.",
  },
  summary: {
    beginner:
      "Huntington disease is an inherited condition that slowly damages a part of the brain controlling movement, thinking and mood. It usually starts in mid-adult life with fidgety, dance-like movements, changes in personality and difficulty organising tasks. It passes from parent to child with a 1 in 2 chance. There is no cure yet, but medicines and a specialist team help with movements, mood and daily living.",
    student:
      "Huntington disease (HD) is an autosomal dominant neurodegenerative disorder caused by an expanded CAG trinucleotide repeat in the huntingtin gene (HTT) on chromosome 4. Longer repeats give earlier onset, and repeats can lengthen between generations, especially through the father (anticipation). Selective loss of GABAergic medium spiny neurons in the caudate and putamen causes chorea, later dystonia, rigidity and bradykinesia, with executive dysfunction progressing to dementia, and psychiatric features (depression, irritability, apathy, psychosis; raised suicide risk). Diagnosis is by genetic testing with counselling; imaging shows caudate atrophy. Treatment is symptomatic and multidisciplinary: tetrabenazine or an antipsychotic for chorea, treatment of depression, therapy input, nutrition and advance care planning.",
    advanced:
      "Mutant huntingtin with an expanded polyglutamine tract is thought to act mainly through a toxic gain of function, but why striatal neurons are so vulnerable when the protein is expressed everywhere is not settled. Repeat length explains much but not all of the variation in age at onset; further expansion of the repeat within neurons over life (somatic instability), influenced by DNA repair genes, is a leading explanation for the remainder.",
  },
  normal: {
    beginner:
      "Deep in the brain, a group of structures called the basal ganglia act as a filter for movement: they let through the movements you intend and hold back those you do not.",
    student:
      "The striatum (caudate and putamen) receives cortical input and projects through a direct pathway that facilitates movement and an indirect pathway that suppresses unwanted movement, both using inhibitory GABAergic medium spiny neurons and modulated by dopamine. Parallel loops through the caudate serve executive function and mood.",
    advanced:
      "Indirect pathway neurons (expressing D2 receptors and enkephalin) inhibit the external globus pallidus, releasing the subthalamic nucleus to drive inhibitory basal ganglia output to the thalamus.",
  },
  keyPoints: [
    "Autosomal dominant: each child of an affected parent has a 1 in 2 chance.",
    "Expanded CAG repeat in HTT on chromosome 4; longer repeats mean earlier onset.",
    "Anticipation: onset gets earlier down the generations, particularly with paternal inheritance.",
    "Triad: chorea, cognitive decline and psychiatric change.",
    "Caudate atrophy on imaging; genetic test confirms.",
    "Predictive testing of well relatives needs specialist genetic counselling and is not done in children.",
  ],
  mechanism: [
    {
      id: "repeat",
      kind: "trigger",
      label: "Expanded CAG repeat in the huntingtin gene",
      why: {
        beginner: "A short stretch of the gene's code is repeated too many times. One altered copy, from either parent, is enough.",
        student: "Autosomal dominant with age-dependent penetrance. CAG codes for glutamine; the repeat is unstable at meiosis, particularly in spermatogenesis, so it can lengthen in the next generation.",
      },
      claims: ["GEN-HD-010"],
    },
    {
      id: "protein",
      kind: "process",
      label: "Mutant huntingtin with a long polyglutamine tract",
      from: [{ id: "repeat", verb: "is translated into", type: "causes" }],
      why: {
        beginner: "The protein made from the gene has an abnormally long sticky tail and gradually harms nerve cells.",
        student: "The protein misfolds and aggregates and disturbs transcription, mitochondrial function and axonal transport: mainly a toxic gain of function.",
      },
      uncertain: true,
      claims: ["GEN-HD-010"],
    },
    {
      id: "striatum",
      kind: "process",
      label: "Loss of medium spiny neurons in the caudate and putamen",
      from: [{ id: "protein", verb: "over decades causes", type: "causes" }],
      why: "GABAergic striatal projection neurons die selectively, those of the indirect pathway first; the cortex is affected later.",
      claims: ["GEN-HD-010"],
    },
    {
      id: "disinhibition",
      kind: "process",
      label: "Failure to suppress unwanted movement",
      from: [{ id: "striatum", verb: "removes the indirect pathway brake, causing", type: "causes" }],
      predict: "The indirect pathway normally suppresses unwanted movement. What kind of movement disorder would you expect when it is lost first?",
      why: {
        beginner: "The brain's movement filter stops holding back unwanted movements.",
        student: "Loss of indirect pathway neurons disinhibits the external globus pallidus, which over-inhibits the subthalamic nucleus; basal ganglia output falls and the thalamus over-excites the cortex.",
      },
      claims: ["GEN-HD-010"],
    },
    {
      id: "chorea",
      kind: "sign",
      label: "Chorea",
      from: [{ id: "disinhibition", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Brief, irregular, dance-like movements that flit from one part of the body to another.",
        student: "Involuntary, irregular, non-rhythmic movements, often disguised as purposeful gestures; with motor impersistence, abnormal saccades and later dystonia, rigidity and bradykinesia as the direct pathway is lost.",
      },
      claims: ["GEN-HD-010"],
    },
    {
      id: "mind",
      kind: "symptom",
      label: "Personality change, low mood and poor planning",
      from: [{ id: "striatum", verb: "in frontal-striatal circuits causes", type: "causes" }],
      why: {
        beginner: "The same brain area supports mood, motivation and organising tasks, so these change too, often before the movements.",
        student: "Irritability, apathy, depression, obsessive behaviour and executive dysfunction commonly precede motor signs; memory is relatively preserved early. Suicide risk is raised, particularly around diagnosis and as independence is lost.",
      },
      claims: ["GEN-HD-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Caudate atrophy on imaging; expanded repeat on genetic test",
      from: [{ id: "striatum", verb: "is shown by", type: "reveals" }],
      why: "Loss of the caudate head enlarges the frontal horns of the lateral ventricles on CT or MRI. The genetic test counts CAG repeats and is the confirmatory test.",
      claims: ["GEN-HD-010", "GEN-HD-020"],
    },
    {
      id: "late",
      kind: "complication",
      label: "Dementia, dysphagia, weight loss and aspiration pneumonia",
      from: [{ id: "striatum", verb: "as degeneration spreads leads to", type: "risk" }],
      why: "Progressive cognitive and motor decline leads to dependence; swallowing failure and immobility make pneumonia the usual cause of death, typically one to two decades after onset.",
      claims: ["GEN-HD-010"],
    },
  ],
  mindMap: [
    { label: "Genetics", items: ["Autosomal dominant", "CAG repeat in HTT", "Chromosome 4", "Anticipation", "Paternal expansion"] },
    { label: "Movement", items: ["Chorea", "Dystonia", "Motor impersistence", "Abnormal saccades", "Later rigidity", "Falls"] },
    { label: "Cognition", items: ["Executive dysfunction", "Slowed thinking", "Poor insight", "Dementia"] },
    { label: "Psychiatric", items: ["Depression", "Irritability", "Apathy", "Obsessive behaviour", "Psychosis", "Suicide risk"] },
    { label: "Other causes of chorea", items: ["Levodopa and other drugs", "Sydenham chorea", "Pregnancy", "Systemic lupus erythematosus", "Wilson disease", "Thyrotoxicosis", "Stroke"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fidgetiness, clumsiness, dropping things", node: "chorea", presents: ["involuntary-movements"] },
      { text: "Irritability, apathy and change in personality noticed by family", node: "mind", presents: ["behaviour-personality-change"] },
      { text: "Low mood, sometimes with suicidal thoughts", node: "mind", presents: ["altered-mood", "suicidal-thoughts"] },
      { text: "Difficulty planning and organising at work; later memory loss", node: "mind", presents: ["memory-loss"] },
      { text: "Late: choking on food, weight loss, falls", node: "late", presents: ["swallowing-problems", "weight-loss", "falls"] },
    ],
    signs: [
      { text: "Chorea, worse with stress and absent in sleep", node: "chorea" },
      { text: "Cannot keep the tongue protruded or maintain a steady grip (motor impersistence)", node: "chorea" },
      { text: "Slow, delayed saccadic eye movements", node: "striatum" },
      { text: "Wide-based, lurching gait", node: "chorea", presents: ["abnormal-gait"] },
    ],
    labs: [
      { text: "Expanded CAG repeat on HTT genetic testing", node: "imaging", claims: ["GEN-HD-020"] },
      { text: "MRI or CT: atrophy of the caudate heads with enlarged frontal horns", node: "imaging" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History including a three-generation family tree, and neurological and mental state examination",
        shows: {
          beginner: "The pattern of movements, mood and thinking changes, with an affected parent, usually makes the diagnosis likely before any test.",
          student: "Establishes the triad and dominant inheritance. A family history may be hidden by early death, misdiagnosis or non-paternity. Include a medication history and a risk assessment for self-harm.",
        },
        node: "chorea",
        claims: ["GEN-HD-020"],
      },
      { test: "Blood tests for other causes of chorea where the picture is not typical (thyroid function, autoimmune screen, copper studies, blood film)", shows: "Thyrotoxicosis, lupus, Wilson disease and neuroacanthocytosis are treatable or distinct look-alikes.", node: "chorea", claims: ["GEN-HD-020"] },
    ],
    confirmatory: [
      { test: "MRI of the brain", shows: "Caudate atrophy supports the diagnosis and excludes structural causes; it can be normal early.", node: "imaging", claims: ["GEN-HD-020"] },
    ],
    definitive: [
      {
        test: "HTT genetic test with pre-test and post-test counselling",
        shows: {
          beginner: "A blood test counts the repeats in the gene. Because the result also tells relatives about their own chance, it is done with careful counselling.",
          student: "Diagnostic testing confirms HD in a symptomatic person. Predictive testing of a well adult at risk follows a specialist counselling protocol over several sessions; children are not tested predictively. Around 40 or more repeats is fully penetrant, with a reduced-penetrance range just below.",
        },
        node: "repeat",
        claims: ["GEN-HD-020"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Assess and manage suicide risk and depression at diagnosis and at each review", claims: ["GEN-HD-020"] },
      { action: "Refer to a specialist Huntington disease or neurogenetics service and offer genetic counselling to the family", claims: ["GEN-HD-001", "GEN-HD-020"] },
    ],
    firstLine: [
      { action: "Multidisciplinary support: physiotherapy for balance, occupational therapy, speech and language therapy for speech and swallowing, dietitian for high energy needs, social care and carer support", claims: ["GEN-HD-020"] },
      { action: "Treat chorea only if it is troublesome: tetrabenazine, or an antipsychotic such as olanzapine or risperidone, particularly if there is also irritability or psychosis", claims: ["GEN-HD-020"] },
      { action: "Treat depression and anxiety, usually with a selective serotonin reuptake inhibitor and psychological support", claims: ["GEN-HD-020"] },
    ],
    definitive: [
      { action: "No disease-modifying treatment is established; care aims at symptoms, function and planning ahead", claims: ["GEN-HD-020"] },
      { action: "Early discussion of driving (the licensing authority must be told), work, finances, lasting power of attorney and advance care planning while capacity is retained", claims: ["GEN-HD-020"] },
      { action: "Reproductive options for those at risk: prenatal testing or pre-implantation genetic testing, discussed in the genetics clinic", claims: ["GEN-HD-020"] },
    ],
    escalation: [
      { action: "Advanced disease: assess swallowing and discuss gastrostomy feeding in advance, manage rigidity and falls, and involve palliative care", claims: ["GEN-HD-020"] },
    ],
  },
  reasoning: [
    { answer: "The striatum filters movement through direct and indirect pathways and supports planning and mood through frontal loops." },
    { answer: "An expanded CAG repeat in HTT produces a toxic protein that slowly kills striatal medium spiny neurons." },
    { answer: "Loss of the indirect pathway releases unwanted movement; frontal-striatal loss changes personality, mood and executive function; later, widespread loss causes dementia and immobility." },
    { answer: "A person in mid-adult life with chorea, personality or mood change and declining organisation, with an affected parent." },
    { answer: "Drug-induced dyskinesia, Sydenham chorea, lupus, thyrotoxicosis, Wilson disease, stroke, and other inherited choreas." },
    { answer: "Suicidal thoughts, choking and aspiration, rapid weight loss, falls with injury, and safeguarding concerns as insight is lost." },
    { answer: "Confirm with counselling, treat the symptoms that trouble the person, support the family and plan ahead while capacity allows." },
    { answer: "Onset before 20 (rigid, with seizures), psychosis, loss of capacity, pregnancy plans in at-risk relatives, and swallowing failure." },
  ],
  twist: {
    change: "The patient's healthy 16-year-old daughter asks her GP for 'the gene test' because she wants to know before choosing a university course.",
    consequence: "Predictive testing is not usually offered to those under 18, because there is no treatment that would change her health now and the decision should be her own as an adult. She should be listened to, given accurate information and offered referral to the genetics service for counselling; testing can be discussed again when she is an adult.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why early Huntington disease causes excessive movement rather than slowness.",
      prompt: "Which basal ganglia pathway is lost first, and what did it do?",
      keyPoints: ["Medium spiny neurons of the indirect pathway die first", "Indirect pathway normally suppresses unwanted movement", "Its loss reduces inhibitory output from the basal ganglia to the thalamus", "Thalamocortical overactivity produces chorea"],
      model: "Indirect pathway striatal neurons are lost first. They normally inhibit the external globus pallidus; without them the subthalamic nucleus is over-inhibited, basal ganglia output to the thalamus falls and the cortex is over-excited, giving chorea. As direct pathway neurons are lost later, rigidity and bradykinesia take over.",
      rule: "Indirect pathway lost first: too much movement.",
    },
    q2: {
      kind: "recognition",
      stem: "A 14-year-old boy has stiffness, slowness, declining school performance and seizures. His father developed chorea at 35 and his paternal grandfather at 55.",
      prompt: "What phenomenon explains the earlier onset in each generation, and what is the diagnosis?",
      keyPoints: ["Onset earlier in successive generations", "Repeat expands at transmission", "Especially through the father", "Juvenile form is rigid rather than choreic"],
      model: "Juvenile Huntington disease with anticipation. The CAG repeat is unstable in spermatogenesis and tends to lengthen when passed on by the father; very long repeats cause onset in childhood, with rigidity and seizures rather than chorea.",
      answerLabel: "Anticipation in Huntington disease",
      rule: "Earlier each generation, worse through the father: anticipation.",
    },
    q3: {
      kind: "discrimination",
      stem: "A woman has Huntington disease confirmed by genetic testing. Her partner is unaffected with no family history. They ask about the risk to each of their children.",
      lead: "What is the chance that each child inherits the condition?",
      options: [
        { text: "1 in 2", why: "Correct. Autosomal dominant: she passes on either the expanded or the normal copy." },
        { text: "1 in 4", why: "This is the risk in recessive disease when both parents are carriers.", errorType: "knowledge" },
        { text: "Only sons are at risk", why: "The gene is on chromosome 4, so sex does not matter.", errorType: "mechanism" },
        { text: "No risk unless the partner is a carrier", why: "One altered copy is enough in a dominant condition.", errorType: "mechanism" },
        { text: "All children will be affected", why: "She has one expanded and one normal copy, so half her gametes are unaffected.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Each child of an affected parent has a 50% chance, regardless of sex.",
      rule: "Dominant: 1 in 2 for every child.",
    },
    q4: {
      kind: "management",
      stem: "A 50-year-old man with Huntington disease has chorea that causes falls and makes eating difficult. He is not depressed.",
      lead: "Which medicine is used to reduce chorea?",
      options: [
        { text: "Tetrabenazine", why: "Correct. Depletes presynaptic dopamine and reduces chorea; mood must be monitored because it can cause depression." },
        { text: "Levodopa", why: "Increases dopamine and worsens chorea.", errorType: "mechanism" },
        { text: "Donepezil", why: "A cholinesterase inhibitor for Alzheimer disease; it does not treat chorea.", errorType: "knowledge" },
        { text: "Procyclidine", why: "An antimuscarinic for drug-induced parkinsonism; may worsen chorea and cognition.", errorType: "mechanism" },
        { text: "Propranolol", why: "Used for essential tremor, not chorea.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Chorea is treated only when troublesome, with a dopamine-depleting drug or an antipsychotic.",
      rule: "Chorea: reduce dopamine.",
    },
    q5: {
      kind: "investigation",
      stem: "A 30-year-old woman whose mother has Huntington disease feels well and has a normal examination. She asks for a test to find out whether she will develop it.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer to clinical genetics for counselling before any test", why: "Correct. Predictive testing follows a counselling protocol so the decision is informed and supported." },
        { text: "Send the genetic test from the GP surgery today", why: "A predictive result has lifelong consequences and should not be given without preparation and support.", errorType: "sequencing" },
        { text: "MRI of the brain", why: "Imaging cannot predict the condition in a well person.", errorType: "application" },
        { text: "Reassure her that a normal examination excludes it", why: "Onset is typically in mid-adult life; she remains at 1 in 2 risk.", errorType: "knowledge" },
        { text: "Advise that testing is not allowed until symptoms start", why: "Adults at risk may choose predictive testing.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Many at-risk adults choose not to be tested; the choice is theirs and counselling supports either decision.",
      rule: "Predictive test: counsel first.",
    },
  },
  levels: {
    "Expanded CAG repeat in the huntingtin gene": { beginner: "A stretch of one gene is repeated too many times" },
    "Mutant huntingtin with a long polyglutamine tract": { beginner: "The gene makes a harmful protein" },
    "Loss of medium spiny neurons in the caudate and putamen": { beginner: "Nerve cells deep in the brain die off" },
    "Failure to suppress unwanted movement": { beginner: "The movement filter stops working" },
    "Chorea": { beginner: "Fidgety, dance-like movements" },
    "Personality change, low mood and poor planning": { beginner: "Changes in mood, personality and organising" },
    "Caudate atrophy on imaging; expanded repeat on genetic test": { beginner: "Scan shows shrinkage; gene test confirms" },
    "Dementia, dysphagia, weight loss and aspiration pneumonia": { beginner: "Later: memory, swallowing and chest problems" },
  },
  enquiry: {
    opening: "Two people with the same number of CAG repeats can develop symptoms twenty years apart.",
    questions: [
      {
        question: "If the inherited repeat length is the cause, what else decides when Huntington disease begins?",
        status: "emerging",
        answer: {
          beginner: "The repeat seems to keep growing inside some brain cells during life. How fast it grows differs between people, partly because of other genes that repair DNA.",
          student: "Inherited CAG length explains most but not all of the variation in age at onset. Genetic studies point to DNA repair genes as modifiers, suggesting that further somatic expansion of the repeat in striatal neurons sets the pace.",
          advanced: "On this model the inherited repeat is harmless until it expands past a higher threshold within individual neurons, which would explain decades of normal function followed by cell loss. It also suggests slowing somatic expansion as a therapeutic target, alongside lowering huntingtin; neither approach has yet been shown to alter the clinical course.",
        },
        discriminate: "Measuring repeat length in individual neurons from affected and spared brain regions tests whether expansion tracks vulnerability better than inherited length does.",
        limits: "Evidence comes largely from genetic association and post-mortem tissue, which show correlation at the end of the disease, not the sequence of events.",
        claims: ["GEN-HD-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "GEN-HD-010", text: "Autosomal dominant inheritance of an expanded CAG repeat in HTT on chromosome 4, relation of repeat length to onset, anticipation and paternal expansion, toxic gain of function of mutant huntingtin, selective loss of striatal medium spiny neurons with the indirect pathway first, basal ganglia circuitry explaining chorea and later rigidity, the cognitive and psychiatric features and raised suicide risk, caudate atrophy on imaging, the juvenile form, the usual course and cause of death, other causes of chorea, and somatic instability as a modifier. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEN-HD-001", text: "NICE NG127: refer adults with involuntary movements of the face, neck, limbs or trunk that cannot be temporarily suppressed by concentration for neurological assessment.", source: "nice-ng127", locator: "Recommendation 1.14.5", review: "unreviewed" },
    { id: "GEN-HD-020", text: "Diagnostic genetic testing with counselling, the approximate repeat threshold for full penetrance, the counselling protocol for predictive testing and not testing children predictively, MRI and blood tests for other causes of chorea, assessment of suicide risk, specialist and multidisciplinary care, tetrabenazine or an antipsychotic for troublesome chorea, treatment of depression, absence of disease-modifying treatment, driving notification, advance care planning, reproductive options, and swallowing assessment and palliative care in advanced disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
