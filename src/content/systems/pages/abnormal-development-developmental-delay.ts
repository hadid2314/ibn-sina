import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abnormal development and developmental delay: how milestones depend on brain maturation, intact senses and a
 * nurturing environment, and how global, motor and sensory causes produce different patterns of delay.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and have
 * not yet been checked against UK guidance.
 */
export const abnormalDevelopmentDevelopmentalDelay: TopicPage = {
  slug: "abnormal-development-developmental-delay",
  vignette: {
    text:
      "A 20-month-old boy is brought by his mother because he is not yet walking. He pulls to stand but will not let go of furniture. He has a few single words and points to things he wants. When he gets up from the floor he pushes on his thighs with his hands. His calves look bulky. His older cousin had 'something wrong with his muscles'.",
    question: "What kind of delay is this, what might be causing it and what should happen first?",
    reveal:
      "This is mainly a gross motor delay: language and social skills are close to expected, but he is not walking at 20 months. Pushing up on his thighs (a Gowers sign), bulky calves and an affected male relative point to a muscle disorder such as Duchenne muscular dystrophy, an X-linked condition. A serum creatine kinase (CK) is a simple first test and is expected to be very high in Duchenne. He needs referral to a paediatrician (and a neuromuscular team if CK is raised), a hearing and vision check as part of a full developmental assessment, and support for the family, including genetic counselling.",
  },
  summary: {
    beginner:
      "Children learn skills such as sitting, walking, talking and playing in a fairly predictable order and at roughly expected ages, called milestones. A child who is well behind is said to have developmental delay. It may affect one area, such as walking or talking, or several areas at once. Causes include problems with the brain or genes, muscles or nerves, hearing or sight, and a lack of care or stimulation. Finding the pattern helps find the cause, and early help makes a difference.",
    student:
      "Development is assessed in four domains: gross motor, fine motor and vision, speech, language and hearing, and social, emotional and behavioural. Delay in one domain is isolated; delay in two or more is global developmental delay (GDD). Global delay points to a brain-wide cause: genetic (Down syndrome, fragile X, other chromosomal or single-gene conditions), antenatal (congenital infection, fetal alcohol exposure), perinatal (hypoxic-ischaemic encephalopathy, extreme prematurity) or postnatal (meningitis, head injury, hypothyroidism), with neglect and deprivation as important environmental causes. Isolated motor delay suggests cerebral palsy or a neuromuscular disorder (check creatine kinase, CK, in a boy not walking at 18 months). Isolated speech delay needs a hearing test first. Regression (loss of skills already gained) is a red flag for a neurodegenerative or metabolic disorder. Management is multidisciplinary, through a child development service.",
    advanced:
      "Milestones are distributions, not deadlines, so ages quoted are limit ages at which most children have achieved a skill, and correction for prematurity matters in the first two years. Domains interact: hearing loss delays language and can look like a social or behavioural problem, and severe motor disability can hide normal cognition if assessment relies on motor responses. Many children with global delay have no cause found even after genetic testing, and diagnostic yield rises as testing improves. 'Developmental delay' is a descriptive term for young children; in older children a lasting global picture may be reframed as intellectual disability once formal assessment is reliable.",
  },
  normal: {
    beginner: "A baby's brain grows and makes new connections very quickly. With good hearing, eyesight, nutrition and loving care, skills appear in a steady order: smiling, sitting, crawling, walking, words, then sentences.",
    student:
      "Development proceeds head to toe and centre to periphery, from primitive reflexes to voluntary control. It depends on myelination and synaptic growth, intact peripheral nerves and muscles, normal hearing and vision, thyroid hormone and nutrition, and responsive caregiving that provides language and play.",
    advanced: "Sensitive periods, particularly for language and binocular vision, mean that an untreated sensory or environmental deficit early in life can have effects that are only partly reversible later.",
  },
  keyPoints: [
    "Assess four domains: gross motor, fine motor and vision, speech and language, social.",
    "Delay in two or more domains is global developmental delay: look for a brain-wide cause.",
    "Isolated speech delay: test hearing first.",
    "A boy not walking at 18 months: check creatine kinase for Duchenne muscular dystrophy.",
    "Loss of skills already gained (regression) is a red flag at any age.",
  ],
  mechanism: [
    {
      id: "maturation",
      kind: "trigger",
      label: "Milestones need a maturing brain, working senses and a nurturing environment",
      why: {
        beginner: "Skills appear as the brain grows, as long as the child can see, hear and move, and has someone to play and talk with.",
        student: "Myelination and synaptic development, intact motor pathways and muscles, normal hearing and vision, thyroid hormone, nutrition and responsive caregiving all contribute to development across four domains.",
      },
      claims: ["PDP-DEV-010"],
    },
    {
      id: "brain",
      kind: "process",
      label: "Brain-wide disorder: genetic, antenatal, perinatal or acquired",
      from: [{ id: "maturation", verb: "is disrupted across all domains by", type: "causes" }],
      why: {
        beginner: "A difference in the genes, harm to the brain before or around birth, or a later illness affects how the whole brain develops.",
        student: "Chromosomal (Down syndrome) and single-gene (fragile X) conditions, congenital infection, fetal alcohol exposure, hypoxic-ischaemic injury, prematurity, meningitis, hypothyroidism and metabolic disorders. Neglect and severe deprivation can produce a similar picture.",
      },
      claims: ["PDP-DEV-010"],
    },
    {
      id: "motor",
      kind: "process",
      label: "Motor pathway or muscle disorder",
      from: [{ id: "maturation", verb: "is disrupted for movement by", type: "causes" }],
      predict: "If a child's only delay is in walking, where in the motor pathway could the problem lie?",
      why: {
        beginner: "The parts of the brain, nerves or muscles that control movement do not work properly, so moving skills lag behind.",
        student: "Upper motor neurone: cerebral palsy (non-progressive brain injury, with increased tone and brisk reflexes). Lower motor neurone or muscle: spinal muscular atrophy, Duchenne muscular dystrophy (reduced tone or proximal weakness).",
      },
      claims: ["PDP-DEV-010"],
    },
    {
      id: "sensory",
      kind: "process",
      label: "Hearing or vision impairment",
      from: [{ id: "maturation", verb: "loses its input when there is", type: "causes" }],
      why: {
        beginner: "A child who cannot hear well cannot copy speech, and a child who cannot see well may be slow to reach, move and interact.",
        student: "Congenital or acquired sensorineural hearing loss and persistent glue ear delay speech and language; severe visual impairment delays fine motor skills, mobility and social smiling.",
      },
      claims: ["PDP-DEV-010"],
    },
    {
      id: "global",
      kind: "sign",
      label: "Delay in two or more domains (global developmental delay)",
      from: [{ id: "brain", verb: "shows as", type: "causes" }],
      why: {
        beginner: "The child is behind in several areas at once, for example walking, talking and playing.",
        student: "Global delay suggests a central cause; look for dysmorphic features, microcephaly or macrocephaly, neurocutaneous skin signs and abnormal neurology.",
      },
      claims: ["PDP-DEV-010"],
    },
    {
      id: "motorsign",
      kind: "sign",
      label: "Isolated motor delay with abnormal tone or a Gowers sign",
      from: [{ id: "motor", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Talking and playing are on track, but walking or using the hands is behind, and the muscles may feel too stiff or too floppy.",
        student: "Spasticity, brisk reflexes and early hand preference suggest cerebral palsy; hypotonia, weakness, a Gowers sign and calf pseudohypertrophy suggest a neuromuscular disorder.",
      },
      claims: ["PDP-DEV-010"],
    },
    {
      id: "speech",
      kind: "symptom",
      label: "Isolated speech and language delay",
      from: [{ id: "sensory", verb: "shows as", type: "causes" }],
      why: {
        beginner: "The child is slow to say words but moves and plays normally.",
        student: "Hearing loss, a specific language disorder, autism (with social communication difficulties) or limited language exposure; hearing must be tested before other explanations are accepted.",
      },
      claims: ["PDP-DEV-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Hearing test, creatine kinase, genetic testing, thyroid function",
      from: [
        { id: "sensory", verb: "is revealed by", type: "reveals" },
        { id: "motor", verb: "is revealed by", type: "reveals" },
        { id: "brain", verb: "is revealed by", type: "reveals" },
      ],
      why: {
        beginner: "Simple tests check hearing, muscle damage, genes and hormones, depending on the pattern of delay.",
        student: "Formal audiology for speech delay; CK for motor delay in boys; chromosomal microarray and fragile X testing for global delay; thyroid function; further metabolic tests and brain imaging guided by findings.",
      },
      claims: ["PDP-DEV-010", "PDP-DEV-020"],
    },
    {
      id: "regression",
      kind: "complication",
      label: "Regression, or a treatable cause missed",
      from: [{ id: "brain", verb: "if progressive or missed leads to", type: "risk" }],
      why: {
        beginner: "Losing skills a child already had is a warning sign, and some causes, such as deafness or an underactive thyroid, do lasting harm if not found early.",
        student: "Regression suggests a neurodegenerative or metabolic disorder, epileptic encephalopathy or Rett syndrome. Late recognition of hearing loss, hypothyroidism or neglect loses the window for effective intervention.",
      },
      claims: ["PDP-DEV-010"],
    },
  ],
  mindMap: [
    { label: "Global (brain-wide)", items: ["Down syndrome", "Fragile X syndrome", "Congenital infection", "Fetal alcohol spectrum disorder", "Hypoxic-ischaemic encephalopathy", "Extreme prematurity", "Hypothyroidism", "Metabolic disorders"] },
    { label: "Motor", items: ["Cerebral palsy", "Duchenne muscular dystrophy", "Spinal muscular atrophy", "Benign hypotonia or late walking"] },
    { label: "Sensory", items: ["Sensorineural hearing loss", "Glue ear", "Visual impairment"] },
    { label: "Environment and social", items: ["Neglect", "Severe deprivation", "Autism (social communication)"] },
    { label: "Red flags", items: ["Regression", "Not walking at 18 months", "Hand preference before 12 months", "No speech or no response to sound", "Abnormal head growth", "Parental concern"] },
    { label: "Key tests", items: ["Formal hearing test", "Vision assessment", "Creatine kinase", "Chromosomal microarray and fragile X", "Thyroid function", "MRI brain if indicated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Behind in several areas: moving, talking, playing", node: "global" },
      { text: "Late walking or poor hand use with normal language", node: "motorsign", presents: ["abnormal-gait", "limping-child"] },
      { text: "Few words, does not respond to name or sounds", node: "speech", presents: ["speech-and-language-problems", "hearing-loss"] },
      { text: "Losing words or skills previously gained", node: "regression", claims: ["PDP-DEV-020"] },
    ],
    signs: [
      { text: "Dysmorphic features, abnormal head size or neurocutaneous skin marks", node: "brain", presents: ["dysmorphic-child", "congenital-abnormalities"] },
      { text: "Increased tone, brisk reflexes, early hand preference", node: "motorsign" },
      { text: "Gowers sign and bulky calves in a boy", node: "motorsign", presents: ["neuromuscular-weakness"] },
      { text: "Poor growth, poor hygiene or an unresponsive caregiver relationship", node: "brain", presents: ["child-abuse-and-neglect", "faltering-growth-failure-to-thrive-presentation"] },
    ],
    labs: [
      { text: "Very high creatine kinase", node: "tests", claims: ["PDP-DEV-020"] },
      { text: "Abnormal hearing test", node: "tests" },
      { text: "Chromosomal microarray or fragile X result", node: "tests" },
      { text: "Raised thyroid-stimulating hormone", node: "brain" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Developmental history across four domains, growth and head circumference, full examination",
        shows: {
          beginner: "Which areas are behind, and whether there are clues such as unusual features or abnormal muscle tone.",
          student: "Pattern of delay (isolated or global), regression, birth and family history, social history, dysmorphism, neurology and skin. Correct for prematurity in the first two years.",
        },
        node: "global",
        claims: ["PDP-DEV-020"],
      },
      { test: "Formal hearing test and vision assessment for any speech or global delay", shows: "Sensorineural or conductive hearing loss; visual impairment.", node: "speech", claims: ["PDP-DEV-020"] },
    ],
    confirmatory: [
      { test: "Creatine kinase in a boy with motor delay", shows: "Markedly raised in Duchenne muscular dystrophy.", node: "motorsign", claims: ["PDP-DEV-001", "PDP-DEV-020"] },
      { test: "Thyroid function, full blood count and ferritin, other bloods as indicated", shows: "Hypothyroidism, iron deficiency, other treatable contributors.", node: "brain", claims: ["PDP-DEV-020"] },
    ],
    definitive: [
      { test: "Genetic testing (chromosomal microarray, fragile X) and targeted metabolic tests; MRI brain if focal signs, abnormal head growth or regression", shows: "Chromosomal and single-gene causes, metabolic disease, structural brain abnormality. No cause is found in many children.", node: "tests", claims: ["PDP-DEV-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Take parental concern seriously; check for regression, safeguarding concerns and acute neurological signs, which need same-day paediatric assessment", claims: ["PDP-DEV-001", "PDP-DEV-020"] },
    ],
    firstLine: [
      { action: "Refer to the local child development service (community paediatrics) for multidisciplinary assessment", claims: ["PDP-DEV-001", "PDP-DEV-020"] },
      { action: "Arrange audiology for any speech delay, and speech and language therapy, physiotherapy or occupational therapy for the affected domains", claims: ["PDP-DEV-001", "PDP-DEV-020"] },
    ],
    definitive: [
      { action: "Treat the cause where possible (for example thyroxine for hypothyroidism, hearing aids or grommets for hearing loss) and coordinate education, health and care support", claims: ["PDP-DEV-020"] },
      { action: "Offer genetic counselling when a genetic cause is found", claims: ["PDP-DEV-020"] },
    ],
    escalation: [
      { action: "Regression, raised intracranial pressure, seizures or a rapidly enlarging head: urgent paediatric neurology referral", claims: ["PDP-DEV-020"] },
      { action: "Concern about neglect: follow local safeguarding procedures and discuss with the safeguarding lead", claims: ["PDP-DEV-020"] },
    ],
  },
  reasoning: [
    { answer: "Development needs a maturing brain, intact motor pathways and senses, and a stimulating, caring environment." },
    { answer: "A brain-wide disorder, a motor or muscle problem, a sensory loss or deprivation holds back one or several domains." },
    { answer: "Skills appear late or not at all; untreated sensory loss or neglect causes lasting harm, and a progressive disorder causes regression." },
    { answer: "Parental concern or a missed milestone at a routine review; the pattern (isolated or global) points to the cause." },
    { answer: "Most likely: normal variation, benign late walking, glue ear, global delay of genetic or unknown cause. Most dangerous: neurodegenerative or metabolic disease, Duchenne muscular dystrophy, unrecognised hearing loss, neglect." },
    { answer: "Regression, not walking at 18 months, hand preference before 12 months, no response to sound, abnormal head growth, safeguarding concerns." },
    { answer: "Define the pattern, test hearing and vision, target tests to the pattern, and refer early for multidisciplinary therapy without waiting for a diagnosis." },
    { answer: "Regression or neurological signs make it urgent; a genetic diagnosis adds counselling; neglect adds safeguarding; prematurity changes the expected ages." },
  ],
  twist: {
    change: "The same boy is walking normally, but at 2 years has only two words, ignores his name when not looking and had repeated ear infections.",
    consequence: "Isolated speech delay with possible hearing loss: formal audiology comes first, with speech and language therapy; glue ear may need grommets.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a child with hearing loss can present with delayed speech and apparent behavioural problems.",
      prompt: "What does language learning depend on?",
      keyPoints: ["Speech is learned by hearing and copying", "Hearing loss removes the input", "Sensitive period for language", "Frustration from poor communication looks like behaviour problems", "Hearing test before other explanations"],
      model: "Language develops by hearing speech and copying it during a sensitive period in early childhood. Without adequate hearing the child receives too little input, so words are late. Being unable to understand or be understood causes frustration and inattention that can be misread as behaviour or social difficulties, which is why hearing is tested first.",
      rule: "Speech delay: test hearing first.",
    },
    q2: {
      kind: "recognition",
      stem: "A 3-year-old girl who was talking in short sentences has stopped speaking over six months, lost purposeful hand use and now makes repetitive hand-wringing movements. Her head growth has slowed.",
      prompt: "What pattern is this and what does it mean?",
      keyPoints: ["Loss of previously acquired skills", "Regression is a red flag", "Hand stereotypies and slowing head growth in a girl", "Suggests Rett syndrome", "Urgent paediatric neurology referral and genetic testing"],
      model: "This is developmental regression, which is never normal. In a girl, loss of speech and hand use with hand stereotypies and slowing head growth suggests Rett syndrome, but other neurodegenerative and metabolic disorders must be considered. She needs urgent paediatric neurology referral.",
      answerLabel: "Regression (possible Rett syndrome)",
      rule: "Loss of skills is a red flag at any age.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 18-month-old girl born at term is not yet walking. She sits well, crawls fast, has several words, waves and points. Tone, reflexes and power are normal. Her father walked late.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Normal variation (late walking)", why: "Correct. Isolated mild gross motor delay with normal examination and a family history of late walking; review progress." },
        { text: "Cerebral palsy", why: "Would usually show abnormal tone, reflexes or asymmetry.", errorType: "discrimination" },
        { text: "Global developmental delay", why: "Only one domain is behind; language and social skills are normal.", errorType: "reading" },
        { text: "Duchenne muscular dystrophy", why: "X-linked, so it affects boys; she has normal power.", errorType: "knowledge" },
        { text: "Hearing loss", why: "Her speech is on track; hearing loss mainly delays language.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Isolated, mild motor delay with a normal neurological examination is often normal variation, but she should be reviewed and assessed if not walking soon.",
      rule: "Pattern first: one domain or many, normal or abnormal neurology.",
    },
    q4: {
      kind: "investigation",
      stem: "A 2-year-old boy has only a few single words. His motor and play skills are normal. He had several ear infections last winter.",
      lead: "Which investigation should come first?",
      options: [
        { text: "Formal hearing assessment (audiology)", why: "Correct. Hearing loss must be excluded in any speech delay." },
        { text: "Chromosomal microarray", why: "Reserved for global delay or dysmorphism; this is isolated speech delay.", errorType: "sequencing" },
        { text: "MRI brain", why: "No focal signs or regression to justify imaging.", errorType: "application" },
        { text: "Creatine kinase", why: "Tests for muscle disease, which causes motor, not speech, delay.", errorType: "mechanism" },
        { text: "EEG", why: "No seizures or regression; not a test for speech delay.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Every child with speech and language delay needs a formal hearing test, whatever else is suspected.",
      rule: "Speech delay: audiology before anything else.",
    },
    q5: {
      kind: "management",
      stem: "A 2-year-old has global developmental delay with no regression, normal hearing and no safeguarding concerns. Tests so far are normal and the parents are anxious about waiting for a diagnosis.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer to the child development service for multidisciplinary assessment and therapy now", why: "Correct. Therapy and support start on the basis of need, not diagnosis." },
        { text: "Wait until a genetic diagnosis is made before starting therapy", why: "Many children never get a diagnosis; waiting loses time.", errorType: "sequencing" },
        { text: "Reassure that most children catch up and discharge", why: "Global delay is unlikely to resolve on its own and needs follow-up.", errorType: "application" },
        { text: "Arrange an urgent MRI brain under general anaesthetic", why: "Imaging is targeted to focal signs, abnormal head growth or regression.", errorType: "threshold" },
        { text: "Refer to children's social care", why: "There are no safeguarding concerns.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Early multidisciplinary input helps regardless of cause; investigation continues alongside.",
      rule: "Treat the need; don't wait for the label.",
    },
  },
  levels: {
    "Milestones need a maturing brain, working senses and a nurturing environment": { beginner: "Skills grow with the brain, senses and care" },
    "Brain-wide disorder: genetic, antenatal, perinatal or acquired": { beginner: "A problem affecting the whole brain" },
    "Motor pathway or muscle disorder": { beginner: "A problem with movement control or muscles" },
    "Hearing or vision impairment": { beginner: "Trouble hearing or seeing" },
    "Delay in two or more domains (global developmental delay)": { beginner: "Behind in several areas" },
    "Isolated motor delay with abnormal tone or a Gowers sign": { beginner: "Behind only in moving" },
    "Isolated speech and language delay": { beginner: "Behind only in talking" },
    "Hearing test, creatine kinase, genetic testing, thyroid function": { beginner: "Tests matched to the pattern" },
    "Regression, or a treatable cause missed": { beginner: "Losing skills, or missing a fixable cause" },
  },
  enquiry: {
    opening: "Many children with global developmental delay have thorough testing and still no cause is found.",
    questions: [
      {
        question: "How much of unexplained global developmental delay will turn out to be genetic?",
        status: "emerging",
        answer: {
          beginner: "More causes are being found as gene tests improve, but nobody knows how many children will always have no clear answer.",
          student: "Chromosomal microarray and newer whole-exome and whole-genome sequencing find a cause in a growing share of children; the rest may have causes not yet recognised, several small genetic effects together, or environmental causes.",
          advanced: "Interpreting variants of uncertain significance is a growing problem: as testing widens, more children carry findings whose link to their development is unclear, and reclassification over time changes what families are told.",
        },
        discriminate: "Would re-testing children with unexplained delay years later with newer sequencing and updated variant databases find a cause in many of them?",
        limits: "Diagnostic yield varies with the population tested and the technology available, and a genetic label does not always change management.",
        claims: ["PDP-DEV-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-DEV-010", text: "Normal development across four domains and its dependence on brain maturation, senses and environment; causes of global, motor and speech delay; signs of cerebral palsy and Duchenne muscular dystrophy; regression as a sign of neurodegenerative or metabolic disease; sensitive periods; and the growing role of genetic testing in unexplained delay. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-DEV-001", text: "NICE NG127 (children under 16): refer urgently to paediatric services a child with dysmorphic features and developmental delay. Refer to a child development service, and consider physiotherapy or occupational therapy, a child not sitting unsupported by 8 months, not walking independently by 15 months (girls) or 18 months (boys), corrected for gestation, or showing hand preference before 1 year; in a boy, consider a creatine kinase to exclude Duchenne muscular dystrophy before specialist review. Refer motor regression to paediatric neurodevelopmental or neurology services and new-onset gait abnormality immediately to acute paediatrics. Consider speech and language referral for abnormal speech development over 2 years, and remember that speech and language delay or regression can be a sign of autism.", source: "nice-ng127", locator: "Recommendations 1.22.1, 1.25.1 to 1.25.5, 1.29.2, 1.29.3", review: "unreviewed" },
    { id: "PDP-DEV-020", text: "Assessment of developmental delay by domain with growth and examination; hearing and vision testing for speech or global delay; creatine kinase in boys not walking by 18 months; thyroid function, genetic and targeted metabolic tests and imaging when indicated; red flags including regression and hand preference before 12 months; referral to a child development service and therapies; treating reversible causes; genetic counselling; urgent neurology referral for regression; and safeguarding procedures when neglect is suspected. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
