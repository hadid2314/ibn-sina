import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperactivity and/or inability to focus or concentrate: how attention and self-regulation are normally achieved and
 * how to separate attention deficit hyperactivity disorder from emotional, sensory, medical, developmental and
 * environmental causes, in children and adults. Teaching draft, not clinically reviewed. Investigation and management
 * points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const hyperactivityAndOrInabilityToFocusConcentrate: TopicPage = {
  slug: "hyperactivity-and-or-inability-to-focus-concentrate",
  vignette: {
    text:
      "An 8-year-old boy is brought to the GP because his teacher says he cannot stay in his seat, calls out, loses his things and rarely finishes work. His parents say he has always been 'on the go', climbs on furniture, interrupts and cannot wait his turn, both at home and at football. He sleeps well, his hearing was normal at a recent check and there has been no change at home. His growth is normal and he has no daytime staring episodes.",
    question: "What is the most likely explanation, and what should the GP do first?",
    reveal:
      "The pattern suggests attention deficit hyperactivity disorder (ADHD): persistent inattention, hyperactivity and impulsivity since early childhood, present in more than one setting and affecting his learning and relationships. The GP should not diagnose or prescribe, but should take a full history (including from school), check for other explanations such as hearing problems, absence seizures, sleep disorders, anxiety, learning difficulties or adversity at home, offer parenting support and refer to a specialist (community paediatrics or child and adolescent mental health services) for assessment.",
  },
  summary: {
    beginner:
      "Some children and adults find it very hard to sit still, wait or keep their mind on a task. This can be part of a lifelong difference in how the brain controls attention, called attention deficit hyperactivity disorder (ADHD). But the same problems can come from worry, sadness, poor sleep, hearing problems, learning difficulties, some medical conditions, or a difficult home life. Finding out when it started, where it happens and what else is going on helps work out the cause.",
    student:
      "Hyperactivity and poor concentration are symptoms, not a diagnosis. ADHD (attention deficit hyperactivity disorder) is a neurodevelopmental disorder with persistent inattention and/or hyperactivity-impulsivity, beginning in childhood, present in two or more settings and causing impairment. Before attributing symptoms to ADHD, consider hearing and visual impairment, absence epilepsy, obstructive sleep apnoea and other sleep disorders, hyperthyroidism, medication side effects, anxiety, depression, trauma and adverse childhood experiences, autism spectrum disorder, intellectual disability, specific learning difficulties, substance misuse and, in adolescents and adults, bipolar disorder. Diagnosis is made by a specialist using history from several sources; management combines environmental and parenting or psychological support with medication where impairment persists.",
    advanced:
      "ADHD is highly heritable and polygenic, with differences in fronto-striatal and fronto-parietal networks and in dopamine and noradrenaline signalling; these are group-level findings and there is no diagnostic biomarker. Symptoms lie on a continuum in the population, so the threshold for diagnosis depends on impairment, which varies with the demands of school, work and family. Comorbidity is the rule rather than the exception, and many adults diagnosed later in life were missed in childhood, particularly girls with predominantly inattentive presentations.",
  },
  normal: {
    beginner: "The front part of the brain acts as a manager: it helps us choose what to focus on, ignore distractions, wait and stop ourselves acting on impulse.",
    student:
      "Executive functions (sustained attention, working memory, response inhibition and planning) depend on prefrontal cortex and its loops through the striatum and cerebellum. Dopamine and noradrenaline tune these networks, improving the signal of task-relevant information against background noise. These capacities mature through childhood and adolescence.",
    advanced:
      "Attention is also sensitive to arousal: both low arousal (sleep deprivation) and high arousal (anxiety, threat) impair prefrontal control, which is why many non-ADHD states produce the same surface behaviour.",
  },
  keyPoints: [
    "Hyperactivity and poor concentration are symptoms with many causes, not a diagnosis.",
    "ADHD: onset in childhood, persistent, present in more than one setting, and causing impairment.",
    "Always consider hearing, sleep, absence seizures, thyroid disease, anxiety, low mood, trauma and learning difficulties.",
    "Diagnosis is made by a specialist, with information from home and school or work.",
    "Ask about safeguarding, self-harm and substance use, especially in adolescents.",
  ],
  mechanism: [
    {
      id: "exec",
      kind: "trigger",
      label: "Prefrontal networks regulate attention, activity and impulses",
      why: {
        beginner: "A brain 'manager' system keeps us on task and stops us acting before we think.",
        student: "Fronto-striatal and fronto-parietal networks, tuned by dopamine and noradrenaline, support sustained attention, working memory and inhibition. Anything that disrupts these networks or the arousal state can cause the same symptoms.",
      },
      claims: ["PSP-HIF-010"],
    },
    {
      id: "adhd",
      kind: "process",
      label: "Neurodevelopmental difference in self-regulation (ADHD)",
      from: [{ id: "exec", verb: "develops differently in", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "In ADHD the brain's manager system works differently from early life, often running in families.",
        student: "Highly heritable; associated with prematurity and prenatal exposures. Group studies show differences in network maturation and catecholamine signalling. Presentations are predominantly inattentive, predominantly hyperactive-impulsive or combined.",
      },
      claims: ["PSP-HIF-010"],
    },
    {
      id: "emotion",
      kind: "process",
      label: "Anxiety, low mood or trauma overload attention",
      from: [{ id: "exec", verb: "is disrupted when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Worry, sadness or frightening experiences take up the brain's attention and can make a child restless or distracted.",
        student: "Anxiety and hypervigilance after trauma or adverse childhood experiences divert attention to threat; depression slows thinking and reduces concentration. Bipolar mania in older adolescents and adults causes distractibility and overactivity, but episodically.",
      },
      claims: ["PSP-HIF-010"],
    },
    {
      id: "medical",
      kind: "process",
      label: "Sensory, sleep, seizure or medical causes impair attention",
      from: [{ id: "exec", verb: "is impaired by", type: "causes" }],
      predict: "Why might a child with large tonsils who snores be labelled as inattentive at school?",
      why: {
        beginner: "Not hearing well, sleeping badly, brief seizures or some illnesses and medicines can look like an attention problem.",
        student: "Hearing loss (for example glue ear), poor vision, obstructive sleep apnoea and other sleep disorders, absence epilepsy, hyperthyroidism, iron deficiency, lead exposure, and medicines (for example some antiepileptics, antihistamines, bronchodilators) or substances.",
      },
      claims: ["PSP-HIF-010"],
    },
    {
      id: "dev",
      kind: "process",
      label: "Learning or developmental mismatch with demands",
      from: [{ id: "exec", verb: "is overwhelmed when", type: "causes" }],
      why: {
        beginner: "A child who finds the work too hard, or who is autistic, may switch off or become restless in class.",
        student: "Intellectual disability, specific learning difficulties (for example dyslexia), language disorder and autism spectrum disorder can cause apparent inattention when demands exceed ability or the environment is overwhelming. These often coexist with ADHD.",
      },
      claims: ["PSP-HIF-010"],
    },
    {
      id: "pervasive",
      kind: "symptom",
      label: "Persistent inattention and hyperactivity across settings since early childhood",
      from: [{ id: "adhd", verb: "produces", type: "causes" }],
      why: {
        beginner: "The problems have been there for years and happen at home, at school and with friends.",
        student: "Careless mistakes, not listening, losing things, disorganisation, fidgeting, leaving the seat, talking excessively, interrupting and difficulty waiting, present from childhood in two or more settings with functional impairment.",
      },
      claims: ["PSP-HIF-010"],
    },
    {
      id: "situational",
      kind: "sign",
      label: "Situational or recent onset, staring spells, snoring or low mood",
      from: [
        { id: "emotion", verb: "is suggested by", type: "reveals" },
        { id: "medical", verb: "is suggested by", type: "reveals" },
      ],
      why: {
        beginner: "Problems that started recently, only happen in one place, or come with snoring, blank spells or sadness point to another cause.",
        student: "New onset after a life event, symptoms in one setting only, brief daytime absences, snoring and daytime sleepiness, weight loss and tremor, or mood change all point away from primary ADHD or to a comorbidity.",
      },
      claims: ["PSP-HIF-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Hearing, sleep, EEG or thyroid tests abnormal in mimics",
      from: [{ id: "medical", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Simple checks of hearing, sleep or blood tests can find a medical cause.",
        student: "Audiology and tympanometry, sleep studies, EEG with hyperventilation for absence epilepsy, and thyroid function or ferritin when clinically suggested. There is no blood test or scan that diagnoses ADHD.",
      },
      claims: ["PSP-HIF-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "School failure, injuries, substance misuse and missed safeguarding",
      from: [
        { id: "pervasive", verb: "can lead to", type: "risk" },
        { id: "emotion", verb: "can hide", type: "risk" },
      ],
      why: {
        beginner: "Without help, children can fall behind, get hurt, get into trouble, and abuse or neglect can be missed.",
        student: "Untreated ADHD is associated with exclusion, accidents, low self-esteem, conduct problems, substance misuse and contact with the criminal justice system. Labelling distress as ADHD can miss abuse, neglect or domestic violence.",
      },
      claims: ["PSP-HIF-010"],
    },
  ],
  mindMap: [
    { label: "Neurodevelopmental", items: ["ADHD", "Autism spectrum disorder", "Intellectual disability", "Specific learning difficulty", "Developmental language disorder"] },
    { label: "Emotional and environmental", items: ["Anxiety", "Depression", "Trauma and adverse childhood experiences", "Attachment difficulties", "Bipolar disorder (adolescents and adults)"] },
    { label: "Medical and sensory", items: ["Hearing loss (glue ear)", "Visual impairment", "Obstructive sleep apnoea", "Absence epilepsy", "Hyperthyroidism", "Medication side effects or substances"] },
    { label: "Red flags", items: ["Regression or loss of skills", "Safeguarding concerns", "Self-harm or suicidal thoughts", "Staring spells or seizures", "Recent abrupt onset"] },
    { label: "Key tests", items: ["History from home and school", "Hearing and vision", "Growth and blood pressure", "EEG if absences suspected", "Sleep study if apnoea suspected"] },
  ],
  presentation: {
    symptoms: [
      { text: "Inattention, restlessness and impulsivity at home and school since early childhood", node: "pervasive", presents: ["behavioural-difficulties-in-childhood"] },
      { text: "Worry, sadness, or a recent frightening or stressful event", node: "emotion", presents: ["feeling-anxious", "altered-mood"] },
      { text: "Loud snoring, restless sleep and daytime tiredness", node: "medical", presents: ["sleep-problems", "snoring"] },
      { text: "Brief daytime staring episodes with no memory of them", node: "situational", presents: ["fits-seizures"] },
      { text: "Difficulty following instructions, delayed speech or social difficulties", node: "dev", presents: ["speech-and-language-problems", "abnormal-development-developmental-delay"] },
      { text: "Concerns at home, unexplained injuries or neglect", node: "harm", presents: ["child-abuse-and-neglect"] },
    ],
    signs: [
      { text: "Fidgety and distractible in clinic (but a calm consultation does not exclude ADHD)", node: "pervasive" },
      { text: "Large tonsils, mouth breathing; dull tympanic membranes", node: "situational" },
      { text: "Tremor, tachycardia, weight loss or goitre", node: "medical", presents: ["weight-loss"] },
      { text: "Low weight or height on the growth chart", node: "harm", claims: ["PSP-HIF-020"] },
    ],
    labs: [
      { text: "Abnormal audiogram or tympanometry", node: "tests", claims: ["PSP-HIF-020"] },
      { text: "Generalised spike-wave on EEG during hyperventilation (absence epilepsy)", node: "tests", claims: ["PSP-HIF-020"] },
      { text: "Suppressed thyroid-stimulating hormone with raised free thyroxine", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history from the person and family, with information from school or work, and a developmental history",
        shows: {
          beginner: "Finds out when the problems started, where they happen and what else is going on.",
          student: "Establishes onset, persistence, settings and impairment, and screens for mood, anxiety, trauma, substance use, sleep and learning problems. Rating scales support but do not replace this.",
        },
        node: "pervasive",
        claims: ["PSP-HIF-020"],
      },
      { test: "Physical examination including growth, heart rate, blood pressure, hearing and vision checks", shows: "Medical mimics and a baseline before any medication.", node: "medical", claims: ["PSP-HIF-020"] },
      { test: "Safeguarding and risk screening (self-harm, abuse, neglect)", shows: "Distress or adversity that may explain or coexist with the symptoms.", node: "harm", claims: ["PSP-HIF-020"] },
    ],
    confirmatory: [
      { test: "Targeted tests only when suggested: audiology, EEG, sleep study, thyroid function", shows: "Hearing loss, absence epilepsy, sleep apnoea or hyperthyroidism.", node: "tests", claims: ["PSP-HIF-020"] },
    ],
    definitive: [
      { test: "Specialist diagnostic assessment (community paediatrics, child and adolescent mental health services or adult ADHD service)", shows: "ADHD diagnosed against standard criteria, with assessment for coexisting conditions such as autism or learning difficulty.", node: "adhd", claims: ["PSP-HIF-001", "PSP-HIF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Address any immediate risk: self-harm, safeguarding concerns or a medical cause needing urgent treatment", claims: ["PSP-HIF-020"] },
      { action: "Do not diagnose ADHD or start medication in primary care; refer for specialist assessment if symptoms are persistent and impairing", claims: ["PSP-HIF-001"] },
    ],
    firstLine: [
      { action: "Treat identified mimics or comorbidities (hearing, sleep, seizures, thyroid, anxiety, low mood)", claims: ["PSP-HIF-020"] },
      { action: "Children: psychoeducation, parent training and support, and adjustments at school", claims: ["PSP-HIF-001", "PSP-HIF-020"] },
    ],
    definitive: [
      { action: "Confirmed ADHD with persistent impairment: specialist-initiated medication (methylphenidate usually first in children; lisdexamfetamine or methylphenidate in adults), with monitoring of height, weight, heart rate and blood pressure", claims: ["PSP-HIF-001"] },
      { action: "Psychological support (for example cognitive behavioural approaches in adolescents and adults) and educational or workplace adjustments", claims: ["PSP-HIF-020"] },
    ],
    escalation: [
      { action: "Safeguarding concerns: follow local child or adult safeguarding procedures; suicidal thoughts: urgent mental health assessment; suspected seizures: paediatric or neurology referral", claims: ["PSP-HIF-020"] },
    ],
  },
  reasoning: [
    { answer: "Prefrontal networks, tuned by dopamine and noradrenaline, sustain attention, hold information in mind and inhibit impulses." },
    { answer: "A neurodevelopmental difference (ADHD), emotional overload, sensory or medical impairment, or a mismatch between ability and demands disrupts this control." },
    { answer: "Falling behind, conflict, injuries, low self-esteem, and later substance misuse and offending; hidden adversity may go unrecognised." },
    { answer: "Inattention, fidgeting, impulsivity and disorganisation; the key is onset, persistence and whether it occurs in more than one setting." },
    { answer: "Most likely: ADHD, anxiety, learning difficulty, autism and poor sleep. Dangerous or easily missed: abuse or neglect, absence epilepsy, depression with self-harm, hearing loss, obstructive sleep apnoea, hyperthyroidism, substance misuse and, in older adolescents and adults, bipolar disorder." },
    { answer: "Regression or loss of skills, safeguarding concerns, self-harm, staring spells and abrupt recent onset." },
    { answer: "Exclude mimics and risks, support the family and school, then refer for specialist assessment; medication only after diagnosis and baseline checks." },
    { answer: "A medical cause, a safeguarding concern, coexisting autism or learning difficulty, cardiovascular history or substance misuse each change the plan." },
  ],
  twist: {
    change: "The same boy's teacher says he was settled and doing well until three months ago, and his parents have separated after police were called to the house.",
    consequence: "Recent onset after a stressful event points to an emotional or trauma-related cause rather than ADHD. Explore his experience directly and sensitively, consider domestic abuse and follow safeguarding procedures, and offer support rather than an ADHD pathway.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how poor sleep can make a child appear hyperactive and inattentive.",
      prompt: "How does sleep affect the prefrontal control of attention?",
      keyPoints: ["Sleep disruption reduces prefrontal function", "Working memory and inhibition fall", "Children often become overactive rather than sleepy", "Obstructive sleep apnoea fragments sleep", "Treating the sleep problem improves attention"],
      model: "Fragmented or insufficient sleep, for example from obstructive sleep apnoea, reduces prefrontal control of attention, working memory and inhibition. Unlike adults, children often show this as restlessness and impulsivity rather than obvious sleepiness, so the picture can mimic ADHD and improves when the sleep problem is treated.",
      rule: "Tired children fidget.",
    },
    q2: {
      kind: "recognition",
      stem: "A 7-year-old girl's teacher reports that she 'daydreams' many times a day, stopping mid-sentence for a few seconds and then carrying on as if nothing happened. She does not remember these episodes.",
      prompt: "What important diagnosis must be considered?",
      keyPoints: ["Brief, frequent episodes", "Abrupt start and end", "No memory of them", "Can be provoked by hyperventilation", "Childhood absence epilepsy"],
      model: "Childhood absence epilepsy. The episodes are brief, frequent and abrupt, with immediate recovery and no awareness. Refer to paediatrics for EEG, which typically shows generalised spike-and-wave discharges, often provoked by hyperventilation.",
      answerLabel: "Childhood absence epilepsy",
      rule: "Many brief blank spells: think absences.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 9-year-old boy is restless and inattentive in class only. At home and at clubs he is settled. He struggles with reading and spelling but his maths is good.",
      lead: "Which is the most likely explanation?",
      options: [
        { text: "Specific learning difficulty such as dyslexia", why: "Correct. Symptoms limited to literacy-heavy classroom tasks with a specific skills gap." },
        { text: "ADHD", why: "ADHD requires symptoms in more than one setting.", errorType: "discrimination" },
        { text: "Childhood absence epilepsy", why: "Would cause brief absences in all settings.", errorType: "discrimination" },
        { text: "Obstructive sleep apnoea", why: "Would affect him everywhere and come with snoring and tiredness.", errorType: "discrimination" },
        { text: "Autism spectrum disorder", why: "Social communication differences would be present across settings.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Single-setting symptoms with an uneven academic profile point to a specific learning difficulty, best assessed through school educational psychology.",
      rule: "One setting, one subject: look at learning.",
    },
    q4: {
      kind: "investigation",
      stem: "A 6-year-old boy with recurrent ear infections is referred because he does not follow instructions in class and seems not to listen. His parents say the television is always very loud.",
      lead: "What is the most appropriate first investigation?",
      options: [
        { text: "Audiology assessment with tympanometry", why: "Correct. Suspected hearing loss from otitis media with effusion can mimic inattention." },
        { text: "EEG", why: "Nothing suggests seizures.", errorType: "application" },
        { text: "Thyroid function tests", why: "No features of thyroid disease.", errorType: "application" },
        { text: "Referral for ADHD assessment", why: "A simple, treatable mimic should be excluded first.", errorType: "sequencing" },
        { text: "MRI brain", why: "Not indicated without neurological signs.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Hearing loss from glue ear is a common, correctable cause of apparent inattention.",
      rule: "Doesn't listen? Check he can hear.",
    },
    q5: {
      kind: "management",
      stem: "A GP sees a 10-year-old girl whose parents and teacher describe long-standing inattention, disorganisation and forgetfulness that is affecting her schoolwork and friendships. Hearing, vision and sleep are normal and there are no safeguarding concerns.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer to a specialist service for ADHD assessment and offer support to the family and school", why: "Correct. Persistent, pervasive, impairing symptoms with mimics excluded warrant specialist assessment." },
        { text: "Start methylphenidate and review in one month", why: "Medication is started by specialists after diagnosis and baseline assessment.", errorType: "sequencing" },
        { text: "Reassure that girls rarely have ADHD", why: "Girls are under-diagnosed, often with inattentive presentations.", errorType: "knowledge" },
        { text: "Arrange an EEG", why: "No features of seizures.", errorType: "application" },
        { text: "Wait and review in a year", why: "Impairment is already present; delay causes harm.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "The GP's role is to recognise, exclude mimics, support and refer; diagnosis and medication are specialist-led.",
      rule: "GP recognises, specialist diagnoses.",
    },
  },
  levels: {
    "Prefrontal networks regulate attention, activity and impulses": { beginner: "The brain's manager keeps us on task" },
    "Neurodevelopmental difference in self-regulation (ADHD)": { beginner: "The manager works differently (ADHD)" },
    "Anxiety, low mood or trauma overload attention": { beginner: "Worry or sadness steals attention" },
    "Sensory, sleep, seizure or medical causes impair attention": { beginner: "Hearing, sleep or illness problems" },
    "Learning or developmental mismatch with demands": { beginner: "The work does not fit the child" },
    "Persistent inattention and hyperactivity across settings since early childhood": { beginner: "Always restless, everywhere" },
    "Situational or recent onset, staring spells, snoring or low mood": { beginner: "Clues pointing to another cause" },
    "Hearing, sleep, EEG or thyroid tests abnormal in mimics": { beginner: "Tests find a look-alike cause" },
    "School failure, injuries, substance misuse and missed safeguarding": { beginner: "Falling behind or harm missed" },
  },
  enquiry: {
    opening: "Adult ADHD diagnoses have risen sharply, and many people now seek assessment for the first time in their thirties or forties.",
    questions: [
      {
        question: "Is the rise in adult ADHD diagnoses mainly better recognition of missed childhood cases?",
        status: "debated",
        answer: {
          beginner: "Partly. Many adults, especially women, were missed as children. Some experts also worry that ordinary difficulties with focus are sometimes being labelled as ADHD.",
          student: "Greater awareness, reduced stigma and recognition of inattentive presentations in girls explain part of the rise. Others argue that diagnostic thresholds and self-report-led assessments may widen the category, and that anxiety, depression, sleep problems and substance use can mimic adult ADHD.",
          advanced: "Longitudinal cohorts suggest some adults meeting criteria did not clearly meet them in childhood, raising the question of whether late-onset ADHD-like presentations are the same condition. Balancing under-treatment against over-diagnosis remains contested.",
        },
        discriminate: "Do adults newly diagnosed with ADHD have documented childhood impairment when school records are examined?",
        limits: "Retrospective recall is unreliable, and childhood records are often incomplete.",
        claims: ["PSP-HIF-010"],
      },
    ],
  },
  sources: [S.ng87, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSP-HIF-010", text: "Prefrontal executive networks and catecholamine modulation of attention; ADHD as a heritable neurodevelopmental disorder with inattentive, hyperactive-impulsive and combined presentations; anxiety, depression, trauma and bipolar disorder as causes; sensory, sleep, seizure, thyroid and medication causes; learning difficulties and autism; distinguishing features; associated harms; debate on adult diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSP-HIF-001", text: "NG87: primary care should not make the first diagnosis or start medicine in children; consider watchful waiting up to 10 weeks and parent support before diagnosis; refer adults with typical features to a trained specialist. Do not diagnose on rating scales or observation alone. Under 5s: group parent training first; no medication without a second specialist opinion. Aged 5 and over: medication only if significant impairment persists after environmental changes. Baseline before medication: height, weight, pulse, blood pressure, cardiovascular assessment; ECG only with cardiac risk features; refer for cardiology opinion with specific features; child BP above 95th centile needs a specialist first. Children 5 and over: methylphenidate first, lisdexamfetamine after a 6-week trial, dexamfetamine if lisdexamfetamine is too long acting, atomoxetine or guanfacine if neither works or is tolerated. Adults: lisdexamfetamine or methylphenidate first, switch after 6 weeks, atomoxetine third.", source: "nice-ng87", locator: "Recommendations 1.2.7, 1.2.9, 1.2.10, 1.3.2, 1.5.7 to 1.5.16, 1.7.2, 1.7.4 to 1.7.15, 1.7.17", review: "unreviewed" },
    { id: "PSP-HIF-020", text: "History from several sources; physical examination with growth, heart rate, blood pressure, hearing and vision; safeguarding and risk screening; targeted audiology, EEG, sleep study and thyroid tests; specialist diagnosis; no ADHD diagnosis or prescribing in primary care; parent training and school adjustments; specialist-initiated medication (methylphenidate in children, lisdexamfetamine or methylphenidate in adults) with monitoring; psychological support; safeguarding and urgent mental health referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
