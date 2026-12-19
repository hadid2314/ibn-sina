import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Autism spectrum disorder. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const autismSpectrumDisorderAsd: TopicPage = {
  slug: "autism-spectrum-disorder-asd",
  vignette: {
    text:
      "A 3-year-old boy is seen because he says only a few single words. He does not point to show his parents things, rarely looks at them when they call his name and prefers to line up his toy cars alone for long periods. He becomes very distressed by the hand dryer in public toilets and when his routine changes. He walked at 13 months and his hearing test is normal.",
    question: "What single pattern ties together the late speech, the lack of pointing and the distress at change?",
    reveal:
      "Autism spectrum disorder. From early development the child processes social information, communication and sensory input differently, giving persistent difficulties in social communication and interaction together with restricted, repetitive behaviours and sensory sensitivities. He should be referred for a multidisciplinary autism assessment. There is no medicine for the core features; support centres on communication, adapting the environment, education and help for the family, with treatment of any coexisting conditions.",
  },
  summary: {
    beginner:
      "Autistic people experience and respond to the world differently from early childhood. They may find conversation, eye contact and reading other people's feelings hard, prefer routine and sameness, have strong special interests, and be very sensitive to noise, touch or light. It is lifelong and varies greatly from person to person. It is not caused by vaccines or by parenting. The right support and understanding make a large difference.",
    student:
      "Autism spectrum disorder (ASD) is a lifelong neurodevelopmental condition defined by (1) persistent difficulties in social communication and social interaction and (2) restricted, repetitive patterns of behaviour, interests or activities, including sensory differences, present from early development and affecting everyday functioning. It is highly heritable. Coexisting conditions are common: learning disability, attention deficit hyperactivity disorder (ADHD), epilepsy, anxiety, sleep and feeding problems. Diagnosis is by a multidisciplinary team using a developmental history, observation across settings and structured tools. Management is supportive and educational; no medicine treats the core features. Loss of previously acquired skills needs prompt paediatric assessment.",
    advanced:
      "Autism is aetiologically heterogeneous: hundreds of common and rare genetic variants contribute and a single-gene or chromosomal cause is found in a minority. No single cognitive theory (theory of mind, weak central coherence, executive dysfunction) explains all features. Presentation is modified by intellectual ability, language and sex; girls and women are more often missed, partly because of social camouflaging. Many autistic people regard autism as a difference rather than a disorder, and services increasingly use the language the person prefers.",
  },
  normal: {
    beginner: "Babies are drawn to faces and voices. In the first two years they learn to share attention by looking, pointing and showing, and then to talk and play with others.",
    student:
      "Typical milestones include social smiling by about 6 to 8 weeks, babbling, responding to name and pointing to share interest around the first birthday, and pretend play in the second year. Joint attention underpins language and social learning.",
    advanced: "Social cognition draws on distributed networks including the superior temporal sulcus, amygdala, fusiform gyrus and medial prefrontal cortex, shaped by early experience.",
  },
  keyPoints: [
    "Two domains: social communication difficulties, and restricted, repetitive behaviours with sensory differences.",
    "Present from early development; lifelong; very variable.",
    "Not caused by vaccines or parenting.",
    "Diagnosis by a multidisciplinary team; check hearing in any child with delayed speech.",
    "Support, not cure: no medicine treats the core features. Regression needs prompt assessment.",
  ],
  mechanism: [
    {
      id: "genes",
      kind: "trigger",
      label: "Strong genetic predisposition",
      why: {
        beginner: "Autism runs in families. Brothers and sisters of an autistic child are more likely to be autistic.",
        student: "Heritability is high. Most risk is polygenic; a minority have an identifiable cause such as fragile X syndrome, tuberous sclerosis or a chromosomal copy number variant.",
      },
      claims: ["PSY-ASD-010"],
    },
    {
      id: "prenatal",
      kind: "trigger",
      label: "Prenatal factors: valproate exposure, prematurity, older parental age",
      why: {
        beginner: "A few things before birth raise the chance. Vaccines do not.",
        student: "Sodium valproate in pregnancy is an established risk. Prematurity and older parental age are associated. Vaccination, including the measles, mumps and rubella (MMR) vaccine, is not a cause.",
      },
      claims: ["PSY-ASD-010"],
    },
    {
      id: "develop",
      kind: "process",
      label: "Early brain development and connectivity differ",
      from: [{ id: "genes", verb: "shapes", type: "causes" }, { id: "prenatal", verb: "adds to", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "The brain is wired differently from before birth, though exactly how is not known.",
        student: "Proposed differences in synapse formation, cortical organisation and long-range connectivity. Findings are inconsistent between studies and none is diagnostic.",
      },
      claims: ["PSY-ASD-010"],
    },
    {
      id: "social",
      kind: "process",
      label: "Social information and communication processed differently",
      from: [{ id: "develop", verb: "leads to", type: "causes" }],
      predict: "A toddler does not naturally follow another person's gaze or share attention. What effect will this have on learning language?",
      why: {
        beginner: "Faces, tone of voice and unspoken social rules are harder to read automatically.",
        student: "Reduced joint attention and difficulty inferring others' thoughts and intentions limit early social learning, so language and reciprocal play develop differently.",
      },
      claims: ["PSY-ASD-010"],
    },
    {
      id: "sameness",
      kind: "process",
      label: "Need for sameness, focused interests and sensory sensitivity",
      from: [{ id: "develop", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Routine feels safe and change feels overwhelming. Sounds, textures or lights can be painfully strong or barely noticed.",
        student: "Preference for predictability, intense circumscribed interests, repetitive movements, and hyper- or hyporeactivity to sensory input.",
      },
      claims: ["PSY-ASD-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Delayed or unusual speech, one-sided conversation, distress at change",
      from: [{ id: "social", verb: "is reported as", type: "causes" }, { id: "sameness", verb: "is reported as", type: "causes" }],
      why: "Parents describe late or lost words, echolalia, literal understanding, difficulty making friends, rigid routines, restricted diet and meltdowns when overwhelmed.",
      claims: ["PSY-ASD-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Reduced eye contact, pointing and shared attention; repetitive movements",
      from: [{ id: "social", verb: "is observed as", type: "causes" }, { id: "sameness", verb: "is observed as", type: "causes" }],
      why: {
        beginner: "The child may not look, point or show things to others, and may flap hands, rock or line things up.",
        student: "Reduced use of gaze, gesture and facial expression, lack of pretend or reciprocal play, stereotyped movements and unusual sensory exploration.",
      },
      claims: ["PSY-ASD-010"],
    },
    {
      id: "assessment",
      kind: "lab",
      label: "Structured observation and developmental history show features across settings",
      from: [{ id: "symptoms", verb: "is documented by", type: "reveals" }, { id: "signs", verb: "is documented by", type: "reveals" }],
      why: {
        beginner: "A specialist team watches the child, talks with the family and school, and uses set tasks to build the picture.",
        student: "Multidisciplinary assessment with a structured developmental interview and standardised observation. Hearing is tested; genetic tests are considered when there are dysmorphic features or learning disability. No blood test or scan diagnoses autism.",
      },
      claims: ["PSY-ASD-010", "PSY-ASD-001", "PSY-ASD-020"],
    },
    {
      id: "outcomes",
      kind: "complication",
      label: "Anxiety, depression, self-harm, school exclusion, bullying, sleep and feeding problems",
      from: [{ id: "social", verb: "in an unaccommodating environment leads to", type: "risk" }, { id: "sameness", verb: "in an unaccommodating environment leads to", type: "risk" }],
      why: {
        beginner: "When the world does not fit, autistic people can become anxious, exhausted, isolated or low.",
        student: "Perpetuating factors are environmental: sensory overload, unpredictable demands, bullying and late recognition. Rates of anxiety, depression, self-harm and suicide are raised, so mood and risk should be asked about directly.",
      },
      claims: ["PSY-ASD-010"],
    },
  ],
  mindMap: [
    { label: "Social communication", items: ["Reduced eye contact and gesture", "Delayed or unusual language", "Difficulty with reciprocal conversation", "Difficulty making friends", "Literal understanding"] },
    { label: "Restricted and repetitive", items: ["Insistence on routine", "Intense interests", "Hand flapping or rocking", "Lining up objects", "Sensory sensitivities"] },
    { label: "Coexisting", items: ["Learning disability", "ADHD", "Epilepsy", "Anxiety and depression", "Sleep problems", "Restricted eating"] },
    { label: "Differentials", items: ["Hearing impairment", "Language disorder", "Global developmental delay", "Attachment difficulties", "Social anxiety", "Rett syndrome"] },
    { label: "Support", items: ["Speech and language therapy", "Occupational therapy", "Educational support", "Parent programmes", "Reasonable adjustments"] },
  ],
  presentation: {
    symptoms: [
      { text: "Late speech, loss of words, or fluent but one-sided, literal speech", node: "symptoms", presents: ["speech-and-language-problems", "abnormal-development-developmental-delay"] },
      { text: "Distress at changes in routine, meltdowns, narrow diet", node: "symptoms", presents: ["behavioural-difficulties-in-childhood"] },
      { text: "Adults: lifelong difficulty with social situations, exhaustion from masking, anxiety", node: "outcomes", presents: ["feeling-anxious"] },
      { text: "Sleep difficulties", node: "outcomes", presents: ["sleep-problems"] },
    ],
    signs: [
      { text: "Does not respond to name, point to share interest or bring things to show", node: "signs" },
      { text: "Hand flapping, rocking, toe walking, lining up or spinning objects", node: "signs" },
      { text: "Strong reactions to noise, texture or light, or seeking sensory input", node: "sameness" },
    ],
    labs: [
      { text: "Structured observational and interview assessments support the diagnosis", node: "assessment" },
      { text: "Normal hearing test", node: "assessment" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Developmental history and observation of social interaction, communication and play",
        shows: {
          beginner: "Shows how the child has developed and how they relate to others now.",
          student: "Identifies features in both domains from early development. Ask about regression, family history, pregnancy and birth, school reports and safeguarding concerns.",
        },
        node: "signs",
        claims: ["PSY-ASD-001"],
      },
      { test: "Hearing assessment and general physical examination", shows: "Excludes hearing loss as a cause of delayed speech; looks for dysmorphic features, skin signs of neurocutaneous conditions and growth problems.", node: "assessment", claims: ["PSY-ASD-001", "PSY-ASD-020"] },
    ],
    confirmatory: [
      { test: "Multidisciplinary autism assessment with standardised observation and a structured parent interview, with information from nursery or school", shows: "A clinical diagnosis made by a team; tools support but do not replace judgement.", node: "assessment", claims: ["PSY-ASD-001"] },
    ],
    definitive: [
      { test: "Assessment for coexisting conditions; genetic testing or EEG only when clinically indicated", shows: "Learning disability, ADHD, epilepsy, anxiety and a genetic syndrome each change the plan.", node: "outcomes", claims: ["PSY-ASD-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Regression: a child under 3 years who loses language or social skills goes to the autism team for diagnostic assessment; loss of language after 3 years, or loss of motor skills at any age, goes first to a paediatrician or paediatric neurologist", claims: ["PSY-ASD-001"] },
      { action: "Ask about safety: self-harm, running off, restricted eating with weight loss, bullying and safeguarding", claims: ["PSY-ASD-020"] },
    ],
    firstLine: [
      { action: "Explain the diagnosis; give information and support to the person and family; agree a personalised plan with a named contact", claims: ["PSY-ASD-002", "PSY-ASD-020"] },
      { action: "Adapt the environment and communication: predictable routines, visual supports, preparation for change, reduced sensory load", claims: ["PSY-ASD-002", "PSY-ASD-020"] },
      { action: "Speech and language therapy, occupational therapy and educational support, including a formal plan for special educational needs where required", claims: ["PSY-ASD-002", "PSY-ASD-020"] },
    ],
    definitive: [
      { action: "Treat coexisting conditions (ADHD, anxiety, depression, epilepsy, sleep problems) with adapted standard approaches", claims: ["PSY-ASD-002"] },
      { action: "Do not use antipsychotics, antidepressants, anticonvulsants or exclusion diets (such as gluten- or casein-free diets) for the core features of autism", claims: ["PSY-ASD-002"] },
    ],
    escalation: [
      { action: "Behaviour that challenges: look for pain, illness, sensory or environmental triggers first; psychosocial approaches next; consider an antipsychotic only when these are not enough or cannot be delivered because of severity, started and monitored by a paediatrician or psychiatrist at a low dose with regular review", claims: ["PSY-ASD-002"] },
      { action: "Plan transition to adult services; reasonable adjustments in healthcare, education and work", claims: ["PSY-ASD-002", "PSY-ASD-020"] },
    ],
  },
  reasoning: [
    { answer: "Infants orient to faces and voices and learn through shared attention, which builds language and social understanding." },
    { answer: "Largely genetic differences in early brain development alter how social and sensory information is processed." },
    { answer: "Different social communication, a need for sameness and sensory sensitivities, with secondary anxiety and distress when the environment does not fit." },
    { answer: "A toddler with delayed speech who does not point or share attention; an older child with few friendships and rigid routines; an adult with lifelong social difficulty." },
    { answer: "Hearing impairment, developmental language disorder, global developmental delay, attachment difficulties or neglect, social anxiety, ADHD, Rett syndrome." },
    { answer: "Regression of skills, seizures, self-harm, severe food restriction and safeguarding concerns." },
    { answer: "Change the environment to fit the person, build communication and skills, support the family and treat coexisting conditions." },
    { answer: "Learning disability, epilepsy, absent speech or a genetic syndrome call for wider paediatric and educational input; regression calls for urgent investigation." },
  ],
  twist: {
    change: "A girl who developed normally to 12 months then loses her words and purposeful hand use, develops repetitive hand-wringing, and her head growth slows.",
    consequence: "Regression with loss of hand skills and slowing head growth is not typical autism. It suggests Rett syndrome and needs urgent paediatric neurology assessment and genetic testing.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a child with reduced joint attention often has delayed language.",
      prompt: "How do infants normally learn what words refer to?",
      keyPoints: ["Infants follow gaze and pointing to share attention", "Shared attention links a word to its object", "Reduced joint attention limits these learning opportunities", "Language and reciprocal play develop differently"],
      model: "Infants learn words by sharing attention with an adult: they follow gaze or pointing to an object while hearing its name. A child who does not naturally share attention has far fewer of these moments, so vocabulary and conversational skills are delayed or develop in an unusual pattern.",
      rule: "Shared attention comes before shared words.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old speaks fluently and at length about train timetables, takes figures of speech literally, has no close friends and becomes very upset if his route to school changes.",
      prompt: "What condition does this suggest?",
      keyPoints: ["Difficulties with reciprocal social communication", "Intense restricted interest", "Insistence on sameness", "Language and intellect may be normal"],
      model: "Autism spectrum disorder without learning disability or language delay: both domains are present, and he should be referred for multidisciplinary assessment.",
      answerLabel: "Autism spectrum disorder",
      rule: "Fluent speech does not exclude autism.",
    },
    q3: {
      kind: "investigation",
      stem: "A 2-year-old has only two words and does not respond consistently to his name.",
      lead: "Which assessment should be arranged first?",
      options: [
        { text: "Hearing assessment", why: "Correct. Hearing loss is a common, treatable cause of speech delay and must be excluded." },
        { text: "MRI of the brain", why: "Not routine without neurological signs or regression.", errorType: "application" },
        { text: "Electroencephalogram", why: "Only if seizures or regression suggest epilepsy.", errorType: "application" },
        { text: "Karyotype", why: "Genetic tests are selective, not the first step.", errorType: "sequencing" },
        { text: "Thyroid function tests", why: "Not the first step in isolated speech delay with normal growth.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Test hearing in every child with delayed speech, alongside developmental assessment.",
      rule: "Speech delay: test hearing first.",
    },
    q4: {
      kind: "management",
      stem: "The parents of a newly diagnosed 4-year-old ask which medicine will treat his autism.",
      lead: "What is the best answer?",
      options: [
        { text: "No medicine treats the core features; support focuses on communication, environment and education", why: "Correct. Medicines are for coexisting conditions only." },
        { text: "Risperidone improves social communication", why: "It is reserved for severe behaviour that challenges and does not treat core features.", errorType: "knowledge" },
        { text: "Methylphenidate treats autism", why: "It treats coexisting ADHD, not autism.", errorType: "discrimination" },
        { text: "A gluten-free, casein-free diet is standard treatment", why: "Exclusion diets are not a treatment for autism.", errorType: "knowledge" },
        { text: "A selective serotonin reuptake inhibitor reduces repetitive behaviour in children", why: "Not used to treat core features in children.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Management is supportive and educational, with treatment of coexisting problems.",
      rule: "Support the person; treat what coexists.",
    },
    q5: {
      kind: "discrimination",
      stem: "A mother asks whether her son's autism was caused by his MMR vaccination at 13 months, because his differences were noticed soon afterwards.",
      lead: "Which statement is correct?",
      options: [
        { text: "MMR vaccination does not cause autism; features often become noticeable in the second year whatever the vaccination status", why: "Correct. The timing reflects the age at which social communication differences become apparent." },
        { text: "The link is unproven, so his siblings should avoid the vaccine", why: "There is no link, and avoiding vaccination exposes children to serious disease.", errorType: "knowledge" },
        { text: "Single vaccines carry a lower risk of autism", why: "There is no risk to lower.", errorType: "knowledge" },
        { text: "Autism is caused by cold or distant parenting", why: "A discredited idea; parenting does not cause autism.", errorType: "knowledge" },
        { text: "Autism cannot be recognised before school age", why: "Features are usually present in the second year.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A coincidence of timing, not a cause. Autism is largely genetic in origin.",
      rule: "Vaccines do not cause autism.",
    },
  },
  levels: {
    "Strong genetic predisposition": { beginner: "It runs in families" },
    "Prenatal factors: valproate exposure, prematurity, older parental age": { beginner: "Some influences before birth" },
    "Early brain development and connectivity differ": { beginner: "The brain is wired differently from the start" },
    "Social information and communication processed differently": { beginner: "Faces, voices and social rules are harder to read" },
    "Need for sameness, focused interests and sensory sensitivity": { beginner: "Routine, strong interests and sensitive senses" },
    "Delayed or unusual speech, one-sided conversation, distress at change": { beginner: "Late or different talking; upset by change" },
    "Reduced eye contact, pointing and shared attention; repetitive movements": { beginner: "Less looking and pointing; flapping or rocking" },
    "Structured observation and developmental history show features across settings": { beginner: "A specialist team builds the picture" },
    "Anxiety, depression, self-harm, school exclusion, bullying, sleep and feeding problems": { beginner: "Stress, low mood and problems at school" },
  },
  enquiry: {
    opening: "Autism is diagnosed several times more often in boys than in girls.",
    questions: [
      {
        question: "Are girls truly less often autistic, or are autistic girls being missed?",
        status: "debated",
        answer: {
          beginner: "Probably both. Girls may be somewhat less likely to be autistic, but many autistic girls hide their difficulties by copying others, so they are noticed late or not at all.",
          student: "Two explanations are offered. A female protective effect proposes that girls need a greater genetic load to show autism. Diagnostic bias proposes that criteria and tools were built on boys, and that girls more often camouflage by imitating peers and have interests that look socially typical. Both probably contribute.",
          advanced: "Population studies that screen everyone find a lower male to female ratio than clinic samples, which supports under-recognition. Genetic studies reporting a higher burden of rare variants in diagnosed females support a protective effect, but could also arise if only more severely affected girls are diagnosed.",
        },
        discriminate: "Comparing the sex ratio in whole-population screening with that in clinic referrals, and following girls who screen positive but are undiagnosed, would show how much is under-recognition.",
        limits: "Camouflaging is hard to measure, and the diagnostic tools being tested are the ones suspected of bias.",
        claims: ["PSY-ASD-010"],
      },
    ],
  },
  sources: [S.cg170, S.cg128, S.ukGuidance, S.textbook],
  claims: [
    { id: "PSY-ASD-010", text: "Genetic and prenatal risk factors for autism including valproate, absence of a link with vaccination, models of early brain development, joint attention and language, the two diagnostic domains, coexisting conditions, differential diagnosis including Rett syndrome, mental health outcomes and sex differences in diagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PSY-ASD-001", text: "NICE CG128 (under 19s): refer to a multidisciplinary autism team (paediatrician or child psychiatrist, speech and language therapist, psychologist) taking account of severity, settings, impact and concern; a child under 3 years with regression in language or social skills needs an autism diagnostic assessment, while regression in language after 3 years or in motor skills at any age goes first to a paediatrician or paediatric neurologist; start the assessment within 3 months of referral; include developmental history, observation of social and communication skills (autism-specific tools may be used) and information from pre-school or school and from hearing and vision assessments; consider coexisting conditions; do not routinely investigate, but consider genetic tests for dysmorphic features, congenital anomalies or learning disability, and EEG if epilepsy is suspected.", source: "nice-cg128", locator: "Recommendations 1.3.1-1.3.6, 1.4.2-1.4.7, 1.5.1-1.5.15, 1.7.1", review: "unreviewed" },
    { id: "PSY-ASD-002", text: "NICE CG170 (under 19s): a key worker for every autistic child; consider a play-based social-communication intervention with parents, carers and teachers for the core features; do not use antipsychotics, antidepressants, anticonvulsants or exclusion diets for the core features, and never secretin, chelation or hyperbaric oxygen; for behaviour that challenges, assess and treat triggers (communication, pain and physical illness, mental health, physical and social environment), then offer a psychosocial intervention based on functional assessment, and consider an antipsychotic only if that is insufficient, started and monitored by a paediatrician or psychiatrist at a low dose with regular review; treat coexisting conditions in line with their own NICE guidelines.", source: "nice-cg170", locator: "Recommendations 1.1.4, 1.3.1-1.3.2, 1.4.1-1.4.12, 1.6.1-1.6.4, 1.7.1-1.7.5", review: "unreviewed" },
    { id: "PSY-ASD-020", text: "Hearing assessment in speech delay; safety and safeguarding questions; adult autism services and transition to adult care (CG142 not read). Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
