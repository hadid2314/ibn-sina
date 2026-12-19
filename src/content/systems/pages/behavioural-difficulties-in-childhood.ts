import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Behavioural difficulties in childhood: a biopsychosocial approach to tantrums, defiance, aggression, hyperactivity
 * and withdrawal, separating normal developmental behaviour, neurodevelopmental conditions, emotional responses to
 * adversity and medical or sensory causes. Teaching draft, not clinically reviewed. Investigation and management points
 * come from general UK teaching and have not yet been checked against UK guidance.
 */
export const behaviouralDifficultiesInChildhood: TopicPage = {
  slug: "behavioural-difficulties-in-childhood",
  vignette: {
    text:
      "A 7-year-old boy is brought by his father because the school has excluded him for a day after he pushed another child. Teachers say he cannot stay in his seat, shouts out answers and loses his belongings. At home he cannot finish a meal without getting up, and bedtime is a battle. His father says he was 'always on the go', even as a toddler. Things are no worse at home since his parents separated last year, his father says, but they are no better either.",
    question: "What might be driving this behaviour, and what should happen first?",
    reveal:
      "Long-standing hyperactivity, impulsivity and inattention, present from early childhood and in more than one setting (home and school), suggest attention deficit hyperactivity disorder (ADHD). But behaviour is a final common pathway: the assessment must also look for hearing or vision problems, specific learning difficulties, sleep problems, autism, emotional distress after the family change, and any safeguarding concerns. The first step is a full history from parent and child, information from school, an examination including growth and hearing, and referral to child and adolescent mental health services (CAMHS) or community paediatrics for specialist assessment. Parenting support can start while he waits.",
  },
  summary: {
    beginner:
      "All children sometimes have tantrums, break rules or find it hard to sit still. It becomes a problem when the behaviour is much more than expected for the child's age, goes on for a long time, and gets in the way of family life, school or friendships. Behaviour is how children show that something is wrong, so the cause may be in how the brain develops, in feelings and worries, in the child's health, hearing or sleep, or in what is happening at home or school. Help starts with understanding the cause and supporting parents.",
    student:
      "Behavioural difficulties are assessed with a biopsychosocial model. Biological: neurodevelopmental conditions (attention deficit hyperactivity disorder, ADHD; autism spectrum disorder; intellectual disability; specific learning difficulties), sensory impairment, sleep disorders, epilepsy and medicines. Psychological: anxiety, low mood, trauma and attachment difficulties. Social: inconsistent or harsh parenting, family conflict or separation, domestic abuse, neglect or abuse, bullying and school difficulties. Persistent defiant, angry behaviour is oppositional defiant disorder in younger children and conduct disorder when it involves serious rule-breaking or aggression. Assessment uses multiple informants (parents, child, school). Management starts with parent training programmes and school support; ADHD may also need medication after specialist diagnosis. Always consider safeguarding.",
    advanced:
      "Diagnostic categories overlap heavily: ADHD, autism, learning difficulties and conduct problems frequently co-occur, and trauma can mimic ADHD with hypervigilance and poor concentration. Behaviour also depends on context, so a problem seen only in one setting points towards that setting rather than a fixed trait. The causal links between individual risk factors and behaviour are probabilistic and bidirectional: a child's temperament shapes parenting just as parenting shapes behaviour, which is why programmes target the interaction rather than blame either party.",
  },
  normal: {
    beginner: "Young children are still learning to manage strong feelings and to wait their turn. Tantrums are common in toddlers and usually settle as language and self-control grow.",
    student:
      "Self-regulation develops with maturation of the prefrontal cortex and language, and is shaped by warm, consistent caregiving with clear boundaries. Tantrums peak in the toddler years; defiance and testing limits are part of normal development.",
    advanced: "Executive functions such as inhibitory control and working memory continue to develop into early adulthood, so 'expected for age' shifts throughout childhood and adolescence.",
  },
  keyPoints: [
    "Behaviour is a final common pathway: look for biological, psychological and social causes.",
    "Ask how long, how severe, in which settings, and how it affects family, school and friends.",
    "Check hearing, vision, sleep, development and learning before labelling behaviour.",
    "Parent training programmes are the first step for most conduct problems.",
    "Always consider safeguarding: behaviour change can be a sign of abuse or neglect.",
  ],
  mechanism: [
    {
      id: "regulation",
      kind: "trigger",
      label: "Self-regulation develops with brain maturation and consistent care",
      why: {
        beginner: "Children learn to control feelings and actions as their brain grows and as adults show them how, calmly and consistently.",
        student: "Prefrontal maturation, language and attachment to a responsive caregiver build inhibitory control and emotional regulation; demands that outstrip these skills produce behaviour problems.",
      },
      claims: ["PDP-BEH-010"],
    },
    {
      id: "neurodev",
      kind: "process",
      label: "Neurodevelopmental difference (ADHD, autism, learning difficulty)",
      from: [{ id: "regulation", verb: "is harder to achieve with a", type: "causes" }],
      why: {
        beginner: "Some children's brains develop differently, making it hard to pay attention, sit still, cope with change or keep up with learning.",
        student: "ADHD (inattention, hyperactivity, impulsivity across settings from early childhood), autism (social communication differences, restricted interests, distress at change), intellectual disability and specific learning difficulties such as dyslexia.",
      },
      claims: ["PDP-BEH-010"],
    },
    {
      id: "emotional",
      kind: "process",
      label: "Emotional distress, adversity or trauma",
      from: [{ id: "regulation", verb: "is overwhelmed by", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Worry, sadness, upsetting events at home or bullying can come out as anger, defiance or withdrawal.",
        student: "Anxiety, low mood, bereavement, parental separation, domestic abuse, maltreatment and bullying; adverse experiences can change stress responses and attachment, though the effect in any one child varies.",
      },
      claims: ["PDP-BEH-010"],
    },
    {
      id: "family",
      kind: "process",
      label: "Inconsistent or harsh parenting and coercive cycles",
      from: [{ id: "regulation", verb: "is not reinforced by", type: "causes" }],
      uncertain: true,
      predict: "If a parent gives in when a tantrum escalates, what is the child likely to learn?",
      why: {
        beginner: "When rules change from day to day, or difficult behaviour gets more attention than good behaviour, the difficult behaviour tends to grow.",
        student: "Coercive cycles: escalation is rewarded when demands are withdrawn, and positive behaviour is overlooked. Parental stress, mental illness and substance misuse contribute. Child temperament also shapes parenting, so the effect runs both ways.",
      },
      claims: ["PDP-BEH-010"],
    },
    {
      id: "medical",
      kind: "process",
      label: "Medical or sensory cause (hearing, vision, sleep, epilepsy, medicines)",
      from: [{ id: "regulation", verb: "is undermined by a", type: "causes" }],
      why: {
        beginner: "A child who cannot hear well, is always tired or is unwell may look naughty or inattentive.",
        student: "Hearing loss, visual impairment, obstructive sleep apnoea or poor sleep, absence seizures, thyroid disease, iron deficiency and side effects of medicines can all present as behaviour or attention problems.",
      },
      claims: ["PDP-BEH-010"],
    },
    {
      id: "pervasive",
      kind: "sign",
      label: "Hyperactivity and inattention in every setting since early childhood",
      from: [{ id: "neurodev", verb: "shows as", type: "causes" }],
      why: {
        beginner: "The same restless, distractible behaviour is seen at home, at school and elsewhere, and has been there for years.",
        student: "Pervasive and persistent symptoms favour a neurodevelopmental cause; behaviour confined to one setting, or starting suddenly after an event, points to situational or emotional causes.",
      },
      claims: ["PDP-BEH-010"],
    },
    {
      id: "defiance",
      kind: "symptom",
      label: "Defiance, aggression or withdrawal linked to a setting or event",
      from: [
        { id: "emotional", verb: "shows as", type: "causes" },
        { id: "family", verb: "shows as", type: "causes" },
      ],
      why: {
        beginner: "Behaviour changes after something upsetting, or is much worse in one place or with one person.",
        student: "Recent onset, a clear trigger, behaviour confined to one setting, or new withdrawal, sexualised behaviour or fearfulness raise concern about emotional causes or maltreatment.",
      },
      claims: ["PDP-BEH-010"],
    },
    {
      id: "info",
      kind: "lab",
      label: "Multi-informant history, school report, hearing and vision checks",
      from: [
        { id: "neurodev", verb: "is clarified by", type: "reveals" },
        { id: "medical", verb: "is revealed by", type: "reveals" },
      ],
      why: {
        beginner: "Information from parents, the child and the school, plus simple checks on hearing and eyesight, shows the pattern and rules out physical causes.",
        student: "Structured information from home and school (rating questionnaires used by specialist services), developmental and sleep history, growth, hearing and vision tests; blood tests only when the history points to a medical cause.",
      },
      claims: ["PDP-BEH-010", "PDP-BEH-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "School exclusion, injury, abuse missed, later antisocial behaviour",
      from: [
        { id: "family", verb: "if unaddressed leads to", type: "risk" },
        { id: "emotional", verb: "if unrecognised leads to", type: "risk" },
      ],
      why: {
        beginner: "Without help, children can fall behind at school, lose friends, get hurt, and continue to struggle as teenagers and adults.",
        student: "Persistent conduct problems are associated with school exclusion, educational failure, substance misuse and offending; maltreatment presenting as behaviour may continue if unrecognised.",
      },
      claims: ["PDP-BEH-010"],
    },
  ],
  mindMap: [
    { label: "Normal behaviour", items: ["Toddler tantrums", "Testing limits", "Short-lived reaction to change"] },
    { label: "Neurodevelopmental", items: ["ADHD", "Autism spectrum disorder", "Intellectual disability", "Specific learning difficulty"] },
    { label: "Emotional and social", items: ["Anxiety or low mood", "Bereavement or separation", "Bullying", "Domestic abuse", "Abuse or neglect", "Attachment difficulties"] },
    { label: "Disruptive behaviour disorders", items: ["Oppositional defiant disorder", "Conduct disorder"] },
    { label: "Medical and sensory", items: ["Hearing loss", "Visual impairment", "Sleep problems or sleep apnoea", "Absence seizures", "Medicine side effects"] },
    { label: "Red flags", items: ["Safeguarding concern", "Sudden change or regression", "Self-harm or harm to others", "Sexualised behaviour", "School exclusion"] },
  ],
  presentation: {
    symptoms: [
      { text: "Restless, impulsive, easily distracted at home and school since early childhood", node: "pervasive", presents: ["hyperactivity-and-or-inability-to-focus-concentrate"] },
      { text: "Difficulties with social communication, routines and change", node: "neurodev", presents: ["speech-and-language-problems"] },
      { text: "Recent anger, defiance or withdrawal after a family event or at one setting", node: "defiance", presents: ["altered-mood", "feeling-anxious"] },
      { text: "Snoring, poor sleep, daytime tiredness", node: "medical", presents: ["sleep-problems", "snoring"] },
      { text: "Fearfulness, sexualised behaviour or unexplained injuries", node: "harm", presents: ["child-abuse-and-neglect"], claims: ["PDP-BEH-020"] },
    ],
    signs: [
      { text: "Poor hearing or vision on testing", node: "medical", presents: ["hearing-loss"] },
      { text: "Developmental or learning delay", node: "neurodev", presents: ["abnormal-development-developmental-delay", "intellectual-disability"] },
      { text: "Behaviour very different between settings", node: "defiance" },
    ],
    labs: [
      { text: "School report and rating questionnaires showing pervasive symptoms", node: "info" },
      { text: "Abnormal audiology", node: "info" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History from parents and child (seen alone if old enough), school information, developmental and social history",
        shows: {
          beginner: "What the behaviour is, where and when it happens, how long it has gone on, and what else is going on in the child's life.",
          student: "Onset, duration, settings, triggers and impact; development and learning; sleep; family, school and peer relationships; adverse experiences and safeguarding concerns.",
        },
        node: "info",
        claims: ["PDP-BEH-001", "PDP-BEH-020"],
      },
      { test: "Examination including growth, hearing and vision", shows: "Sensory impairment, dysmorphic features, signs of neglect or injury.", node: "medical", claims: ["PDP-BEH-020"] },
    ],
    confirmatory: [
      { test: "Specialist assessment (CAMHS or community paediatrics) with structured rating scales from home and school", shows: "Whether criteria for ADHD, autism, oppositional defiant or conduct disorder are met, and co-existing conditions.", node: "pervasive", claims: ["PDP-BEH-020"] },
    ],
    definitive: [
      { test: "Targeted tests only when indicated: sleep study, EEG for suspected absences, thyroid function, educational psychology assessment", shows: "Sleep-disordered breathing, absence epilepsy, thyroid disease, specific learning difficulties.", node: "medical", claims: ["PDP-BEH-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "If there is any concern about abuse, neglect or risk of harm, follow local safeguarding procedures and discuss with the safeguarding lead the same day", claims: ["PDP-BEH-020"] },
    ],
    firstLine: [
      { action: "Offer a group parent training programme for conduct problems, with consistent routines, praise for positive behaviour and calm, predictable consequences", claims: ["PDP-BEH-001", "PDP-BEH-020"] },
      { action: "Work with school: special educational needs support, adjustments and a shared plan", claims: ["PDP-BEH-020"] },
    ],
    definitive: [
      { action: "Treat the underlying condition: ADHD medication considered by specialists after diagnosis alongside behavioural support; autism and learning difficulty support; therapy for anxiety or trauma", claims: ["PDP-BEH-020"] },
      { action: "Correct medical and sensory contributors (hearing aids, glasses, management of sleep problems)", claims: ["PDP-BEH-020"] },
    ],
    escalation: [
      { action: "Refer to CAMHS for severe or persistent problems, risk to self or others, or suspected neurodevelopmental or mental health disorder", claims: ["PDP-BEH-001", "PDP-BEH-020"] },
      { action: "Involve children's social care and early help services when family stress, domestic abuse or neglect is part of the picture", claims: ["PDP-BEH-020"] },
    ],
  },
  reasoning: [
    { answer: "Children learn to regulate emotions and behaviour as the brain matures, supported by warm, consistent care and clear boundaries." },
    { answer: "Neurodevelopmental differences, emotional distress or trauma, inconsistent parenting, or medical and sensory problems push demands beyond the child's ability to cope." },
    { answer: "Disruptive or withdrawn behaviour damages learning, relationships and family life, and can hide abuse." },
    { answer: "Parents or school report tantrums, defiance, aggression, hyperactivity or withdrawal; the duration, settings and triggers shape the differential." },
    { answer: "Most likely: normal developmental behaviour, parenting and family stress, ADHD, oppositional defiant disorder. Most dangerous: abuse or neglect, sensory loss or absence epilepsy missed, risk to self or others." },
    { answer: "Safeguarding concerns, sudden change in behaviour, sexualised behaviour, self-harm or threats, regression of skills." },
    { answer: "Understand the cause with several informants, correct sensory and medical factors, support parents and school, and refer for specialist assessment when needed." },
    { answer: "A neurodevelopmental diagnosis adds specialist treatment; safeguarding concerns take priority over everything; co-existing conditions change the plan." },
  ],
  twist: {
    change: "The same boy was settled and doing well until three months ago, when he became tearful, aggressive and afraid to go home after school.",
    consequence: "Recent, sudden change with fear of home raises safeguarding concern: speak to the child, document carefully and discuss with the safeguarding lead today.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a cycle of escalating tantrums can be maintained by the way adults respond.",
      prompt: "What does the child learn when demands are withdrawn after an outburst?",
      keyPoints: ["Behaviour that achieves a goal is reinforced", "Giving in after escalation rewards escalation", "Positive behaviour is overlooked", "Parent and child stress increase each other", "Parent training targets the interaction"],
      model: "If an adult withdraws a demand or gives attention only when a tantrum escalates, the escalation is rewarded and becomes more likely. Calm behaviour receives less attention, so it is not reinforced. Stress rises on both sides, sustaining the cycle. Parent training programmes break the cycle by praising positive behaviour and using calm, consistent consequences.",
      rule: "What gets attention grows.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old girl who was doing well at school has become withdrawn and angry over two months. She refuses to change for PE, has started wetting the bed again, and is reluctant to go home.",
      prompt: "What must be considered first, and what should be done?",
      keyPoints: ["Recent change in behaviour", "Regression (secondary enuresis)", "Fear of going home", "Possible abuse", "Safeguarding: listen, document, discuss with safeguarding lead"],
      model: "A sudden change in behaviour with regression, avoidance of undressing and reluctance to go home raises concern about abuse. The clinician should listen to the child without leading questions, document carefully, and discuss with the safeguarding lead, with referral to children's social care.",
      answerLabel: "Possible abuse (safeguarding concern)",
      rule: "A sudden change in behaviour: think safeguarding.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 8-year-old boy is reported by his teacher as daydreaming and missing instructions several times a day. He 'switches off' for a few seconds, then carries on. At home he is calm and plays well.",
      lead: "Which cause should be considered first?",
      options: [
        { text: "Absence seizures", why: "Correct. Brief, frequent episodes of unresponsiveness with immediate recovery suggest absence epilepsy." },
        { text: "Oppositional defiant disorder", why: "That involves angry, defiant behaviour, not brief episodes of unresponsiveness.", errorType: "discrimination" },
        { text: "Conduct disorder", why: "Involves serious rule-breaking or aggression, not absences.", errorType: "discrimination" },
        { text: "Normal behaviour for age", why: "Frequent switching off that disrupts learning needs assessment.", errorType: "threshold" },
        { text: "Autism spectrum disorder", why: "No social communication difficulty is described.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Brief, frequent, stereotyped episodes of absence with instant recovery are typical of absence seizures and need a paediatric referral and EEG.",
      rule: "Daydreaming many times a day: think absences.",
    },
    q4: {
      kind: "investigation",
      stem: "A 5-year-old has become inattentive and disruptive in class, often seems not to listen, and his speech is less clear than his peers'. He had frequent ear infections.",
      lead: "What should be checked first?",
      options: [
        { text: "Hearing", why: "Correct. Hearing loss can look like inattention and poor behaviour." },
        { text: "EEG", why: "No episodes of unresponsiveness are described.", errorType: "application" },
        { text: "ADHD rating scales", why: "Sensory causes must be excluded before attributing inattention to ADHD.", errorType: "sequencing" },
        { text: "MRI brain", why: "No focal neurological signs.", errorType: "application" },
        { text: "Thyroid function only", why: "Not the most likely explanation given ear infections and unclear speech.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Inattention with unclear speech after recurrent ear infections suggests glue ear; formal hearing assessment comes first.",
      rule: "Not listening: check hearing.",
    },
    q5: {
      kind: "management",
      stem: "A 4-year-old has frequent tantrums and refuses to follow instructions at home. He is well, developing normally, with normal hearing, and there are no safeguarding concerns. His parents are exhausted.",
      lead: "What is the most appropriate first-line approach?",
      options: [
        { text: "A parent training programme", why: "Correct. Structured parent training is the first-line intervention for conduct problems in young children." },
        { text: "Start stimulant medication", why: "There is no ADHD diagnosis, and medication is not first line in a young child.", errorType: "application" },
        { text: "Start an antipsychotic for aggression", why: "Not indicated for routine behaviour problems.", errorType: "threshold" },
        { text: "Refer to children's social care", why: "No safeguarding concern is described.", errorType: "application" },
        { text: "Reassure and do nothing", why: "The family is struggling and a proven intervention is available.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Parent training addresses the interaction that maintains the behaviour and gives parents practical strategies.",
      rule: "Young child, behaviour problem: support the parents first.",
    },
  },
  levels: {
    "Self-regulation develops with brain maturation and consistent care": { beginner: "Children learn self-control over time" },
    "Neurodevelopmental difference (ADHD, autism, learning difficulty)": { beginner: "The brain develops differently" },
    "Emotional distress, adversity or trauma": { beginner: "Worry, sadness or upsetting events" },
    "Inconsistent or harsh parenting and coercive cycles": { beginner: "Rules that change or cycles of conflict" },
    "Medical or sensory cause (hearing, vision, sleep, epilepsy, medicines)": { beginner: "A health, hearing or sleep problem" },
    "Hyperactivity and inattention in every setting since early childhood": { beginner: "Restless everywhere, for years" },
    "Defiance, aggression or withdrawal linked to a setting or event": { beginner: "Behaviour linked to a place or event" },
    "Multi-informant history, school report, hearing and vision checks": { beginner: "Ask home and school; check senses" },
    "School exclusion, injury, abuse missed, later antisocial behaviour": { beginner: "Harm to schooling, safety and the future" },
  },
  enquiry: {
    opening: "Rates of ADHD and autism diagnosis have risen sharply in many countries over recent decades.",
    questions: [
      {
        question: "Is the rise in diagnoses of neurodevelopmental conditions a real increase, or better recognition?",
        status: "debated",
        answer: {
          beginner: "Nobody is sure. More people know about these conditions and look for them, but some experts wonder whether other things have changed too.",
          student: "Broader diagnostic criteria, greater awareness, reduced stigma and better access to assessment explain much of the rise; whether the underlying frequency has changed is unclear.",
          advanced: "Population studies using consistent definitions over time suggest underlying prevalence is fairly stable, but measurement differences between studies, cultures and services make comparisons difficult.",
        },
        discriminate: "If identical screening were applied to comparable populations decades apart, would the rates differ?",
        limits: "Older data used different definitions and methods, and diagnosis depends on how services are organised.",
        claims: ["PDP-BEH-010"],
      },
    ],
  },
  sources: [S.cksConduct, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-BEH-010", text: "Development of self-regulation; the biopsychosocial model of childhood behaviour problems; features of ADHD, autism, learning difficulties, oppositional defiant and conduct disorders; effects of adversity, trauma and coercive parenting cycles; medical and sensory causes including hearing loss, sleep problems and absence seizures; consequences of persistent conduct problems; and debate about rising diagnosis rates. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-BEH-001", text: "Conduct disorders (oppositional defiant disorder and conduct dissocial disorder) are persistent behavioural problems across settings, usually diagnosed over 3 years of age (early onset before 10, adolescent onset after). Suspect them, once maltreatment is not considered likely, when antisocial behaviour is persistent and marked; assess symptoms across settings, impact, family situation, medical history and mental health. Refer to CAMHS if there is a coexisting mental health problem, a neurodevelopmental condition (especially ADHD or autism), a learning disability or difficulty, or substance misuse; otherwise refer directly for parent training, a child-focused programme or a multimodal intervention depending on age.", source: "nice-cks-conduct-disorders-in-children-young-people", locator: "Summary", review: "unreviewed" },
    { id: "PDP-BEH-020", text: "Assessment with history from parents, child and school, examination including growth, hearing and vision, and specialist assessment with rating scales; targeted tests such as sleep study or EEG when indicated; safeguarding procedures and discussion with the safeguarding lead when abuse or neglect is suspected; parent training programmes as first-line management of conduct problems; school support; specialist treatment of ADHD including medication after diagnosis; correction of sensory and medical contributors; and referral to CAMHS, children's social care and early help. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
