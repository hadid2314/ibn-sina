import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Muscular dystrophies, centred on Duchenne with Becker and myotonic dystrophy. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const muscularDystrophies: TopicPage = {
  slug: "muscular-dystrophies",
  vignette: {
    text:
      "A 4-year-old boy is brought by his mother because he cannot keep up with other children at nursery and falls often. He walked at 19 months and still cannot hop or run properly. To get up from the floor he turns onto his front, pushes up onto his hands and feet, and then walks his hands up his thighs. His calves look large and feel firm. His mother's brother used a wheelchair from childhood and died in his twenties. A blood test taken for tiredness showed a raised alanine aminotransferase.",
    question: "Why does he climb up his own legs to stand, and where is the raised liver enzyme really coming from?",
    reveal:
      "Duchenne muscular dystrophy. He lacks dystrophin, a protein that protects muscle fibres from the stress of contraction, so fibres break down and are replaced by fat and scar. The hip and thigh muscles weaken first, so he uses his arms to push his trunk upright (Gowers sign). The transaminase is leaking from muscle, not liver: the creatine kinase will be very high, and genetic testing confirms the diagnosis.",
  },
  summary: {
    beginner:
      "Muscular dystrophies are inherited conditions in which muscles slowly weaken and waste because a protein they need is missing or faulty. The commonest severe type, Duchenne, affects boys: they are late to walk, fall often and have trouble climbing stairs, and the weakness gradually spreads to the heart and breathing muscles. There is no cure yet, but steroids, physiotherapy, heart medicines and breathing support help people live longer and better.",
    student:
      "Muscular dystrophies are genetic, progressive, primary muscle diseases. Duchenne muscular dystrophy (DMD) is X-linked recessive: mutations in the dystrophin gene that disrupt the reading frame leave no functional dystrophin. Boys present at about 3 to 5 years with delayed motor milestones, a waddling gait, Gowers sign and calf pseudohypertrophy; creatine kinase (CK) is grossly raised. Walking is usually lost around the early teens, followed by scoliosis, respiratory failure and dilated cardiomyopathy. Becker muscular dystrophy has in-frame mutations with reduced or abnormal dystrophin and a later, milder course. Myotonic dystrophy is autosomal dominant (a trinucleotide repeat showing anticipation) with distal weakness, myotonia, cataracts, cardiac conduction defects and endocrine features. Diagnosis: CK then genetic testing. Management is multidisciplinary: corticosteroids in DMD, physiotherapy, cardiac and respiratory surveillance and support, and genetic counselling.",
    advanced:
      "The reading-frame rule explains most but not all of the difference between Duchenne and Becker phenotypes. About a third of cases arise from new mutations, so a negative family history does not exclude the diagnosis, and female carriers can develop cardiomyopathy or mild weakness. Dystrophin is also expressed in brain, which is linked to the learning and behavioural difficulties seen in some boys. Cardiomyopathy may progress independently of skeletal muscle weakness, especially in Becker dystrophy.",
  },
  normal: {
    beginner:
      "Each time a muscle fibre contracts, its thin outer membrane is pulled and stretched. A protein called dystrophin works like a shock absorber, tying the fibre's inner scaffolding to the membrane so that it does not tear.",
    student:
      "Dystrophin links the actin cytoskeleton to the dystrophin-associated glycoprotein complex in the sarcolemma, which in turn binds the extracellular matrix. This transmits force and stabilises the membrane during contraction. Damaged fibres are repaired by satellite cells.",
    advanced:
      "The dystrophin gene is one of the largest in the genome, which makes it a frequent site of deletions and duplications. Different promoters produce isoforms in muscle, heart and brain.",
  },
  keyPoints: [
    "A boy not walking by 18 months, or with Gowers sign: check creatine kinase.",
    "Raised transaminases with a normal gamma-glutamyl transferase may be from muscle.",
    "Duchenne: no dystrophin. Becker: some dystrophin, later and milder.",
    "Heart and breathing muscles are involved: plan regular surveillance.",
    "Myotonic dystrophy: grip that will not release, cataracts, heart block, anticipation.",
  ],
  mechanism: [
    {
      id: "gene",
      kind: "trigger",
      label: "Dystrophin gene mutation on the X chromosome",
      why: {
        beginner: "A fault in a gene on the X chromosome. Boys have only one X, so they have no spare copy.",
        student: "X-linked recessive; usually a deletion or duplication of exons. Out-of-frame mutations cause Duchenne; in-frame mutations cause Becker. About a third are new mutations.",
      },
      claims: ["PNS-MD-010"],
    },
    {
      id: "nodys",
      kind: "process",
      label: "Absent or reduced dystrophin in the muscle membrane",
      from: [{ id: "gene", verb: "prevents production of", type: "causes" }],
      why: {
        beginner: "The muscle's shock absorber protein is missing.",
        student: "Without dystrophin the link between cytoskeleton and sarcolemma is lost and the associated glycoprotein complex is destabilised.",
      },
      claims: ["PNS-MD-010"],
    },
    {
      id: "tears",
      kind: "process",
      label: "Membrane tears, calcium entry and fibre necrosis",
      from: [{ id: "nodys", verb: "leaves the membrane fragile, so contraction causes", type: "causes" }],
      predict: "If muscle fibre membranes keep tearing, which enzyme will leak into the blood, and what will the level be even before weakness is obvious?",
      why: {
        beginner: "Every contraction makes small tears. Fibres leak, are flooded with calcium and die.",
        student: "Contraction-induced sarcolemmal damage lets calcium in, activating proteases and causing necrosis. Cycles of necrosis and regeneration begin from birth.",
      },
      claims: ["PNS-MD-010"],
    },
    {
      id: "ck",
      kind: "lab",
      label: "Very high creatine kinase; raised transaminases from muscle",
      from: [{ id: "tears", verb: "releases muscle enzymes, measured as", type: "reveals" }],
      why: {
        beginner: "Muscle enzymes spill into the blood, so the blood test is very high from infancy.",
        student: "CK is typically tens of times the upper limit in Duchenne, and falls later as muscle mass is lost. AST and ALT are also released from muscle and can be mistaken for liver disease.",
      },
      claims: ["PNS-MD-010"],
    },
    {
      id: "fibrosis",
      kind: "process",
      label: "Muscle replaced by fat and fibrous tissue",
      from: [{ id: "tears", verb: "once regeneration is exhausted leads to", type: "causes" }],
      why: {
        beginner: "The body runs out of ability to repair, and lost muscle is replaced by fat and scar.",
        student: "Satellite cell capacity is exhausted; fibrofatty replacement enlarges some muscles (calf pseudohypertrophy) while they weaken.",
      },
      claims: ["PNS-MD-010"],
    },
    {
      id: "proximal",
      kind: "sign",
      label: "Proximal weakness: Gowers sign, waddling gait, large calves",
      from: [{ id: "fibrosis", verb: "in hip and thigh muscles first, seen as", type: "causes" }],
      why: {
        beginner: "Hip and thigh muscles are weakest, so the child waddles and pushes on his thighs to stand up.",
        student: "Pelvic girdle weakness precedes shoulder girdle weakness. Toe walking, lumbar lordosis and difficulty with stairs follow; walking is lost around the early teens in Duchenne.",
      },
      claims: ["PNS-MD-010"],
    },
    {
      id: "delay",
      kind: "symptom",
      label: "Late walking, frequent falls, speech or learning delay",
      from: [{ id: "nodys", verb: "in muscle and brain presents as", type: "causes" }],
      why: "Motor milestones are delayed and some boys have speech delay, learning difficulty or behavioural problems, which can be the presenting concern.",
      claims: ["PNS-MD-010"],
    },
    {
      id: "cardioresp",
      kind: "complication",
      label: "Respiratory failure and dilated cardiomyopathy",
      from: [{ id: "fibrosis", verb: "in the diaphragm and heart causes", type: "risk" }],
      why: {
        beginner: "The breathing muscles and the heart muscle weaken too, which is what shortens life.",
        student: "Restrictive ventilatory defect with nocturnal hypoventilation, then daytime failure; chest infections from weak cough. Myocardial fibrosis causes dilated cardiomyopathy and arrhythmia.",
      },
      claims: ["PNS-MD-010"],
    },
    {
      id: "scoliosis",
      kind: "complication",
      label: "Scoliosis and joint contractures",
      from: [{ id: "proximal", verb: "after loss of walking leads to", type: "risk" }],
      why: "Weak paraspinal muscles and wheelchair posture allow a progressive curve, which further restricts breathing. Achilles tendon and hip contractures develop from muscle imbalance.",
      claims: ["PNS-MD-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Duchenne", "Becker", "Myotonic dystrophy", "Facioscapulohumeral", "Limb-girdle", "Emery-Dreifuss"] },
    { label: "Duchenne signs", items: ["Gowers sign", "Waddling gait", "Calf pseudohypertrophy", "Toe walking", "Lumbar lordosis"] },
    { label: "Myotonic dystrophy", items: ["Distal weakness", "Slow grip release", "Cataracts", "Heart block", "Frontal balding", "Diabetes", "Anticipation"] },
    { label: "Complications", items: ["Respiratory failure", "Cardiomyopathy", "Scoliosis", "Contractures", "Osteoporosis from steroids and immobility"] },
    { label: "Care", items: ["Corticosteroids", "Physiotherapy and orthoses", "Cardiac surveillance", "Non-invasive ventilation", "Genetic counselling"] },
  ],
  presentation: {
    symptoms: [
      { text: "Late walking, clumsy running, frequent falls, trouble with stairs", node: "delay", presents: ["abnormal-development-developmental-delay", "falls"], claims: ["PNS-MD-010"] },
      { text: "Speech delay or learning and behavioural difficulties", node: "delay", presents: ["speech-and-language-problems"] },
      { text: "Morning headaches, daytime sleepiness, breathlessness in later disease", node: "cardioresp", presents: ["breathlessness"] },
      { text: "Family history of affected males on the mother's side", node: "gene", presents: ["family-history-of-possible-genetic-disorder"] },
    ],
    signs: [
      { text: "Gowers sign and a waddling gait", node: "proximal", presents: ["abnormal-gait", "neuromuscular-weakness"], claims: ["PNS-MD-010"] },
      { text: "Firm, enlarged calves", node: "fibrosis" },
      { text: "Scoliosis and tight Achilles tendons", node: "scoliosis", presents: ["musculoskeletal-deformities"] },
      { text: "Myotonic dystrophy: long thin face, ptosis, distal wasting, grip and percussion myotonia", node: "gene", presents: ["ptosis", "limb-weakness"] },
    ],
    labs: [
      { text: "Creatine kinase grossly raised", node: "ck" },
      { text: "Raised AST and ALT with normal gamma-glutamyl transferase", node: "ck" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Serum creatine kinase",
        shows: {
          beginner: "A very high level means muscle fibres are breaking down.",
          student: "Grossly raised in Duchenne and Becker from infancy; a normal CK makes Duchenne very unlikely. Check it before investigating raised transaminases as liver disease.",
        },
        node: "ck",
        claims: ["PNS-MD-001", "PNS-MD-020"],
      },
    ],
    confirmatory: [
      { test: "Genetic testing of the dystrophin gene (deletion and duplication analysis, then sequencing)", shows: "The causative mutation and whether it preserves the reading frame; allows carrier and prenatal testing.", node: "gene", claims: ["PNS-MD-020"] },
      { test: "Genetic testing for the repeat expansion when myotonic dystrophy is suspected", shows: "Confirms the diagnosis without muscle biopsy.", node: "gene", claims: ["PNS-MD-020"] },
    ],
    definitive: [
      { test: "Muscle biopsy with dystrophin staining when genetic testing is inconclusive", shows: "Absent dystrophin in Duchenne, reduced or patchy in Becker, with necrosis, regeneration and fibrofatty change.", node: "nodys", claims: ["PNS-MD-020"] },
      { test: "Baseline and regular ECG, echocardiography (or cardiac MRI) and lung function with forced vital capacity; sleep study when symptoms suggest nocturnal hypoventilation", shows: "Cardiomyopathy, conduction disease and falling respiratory reserve before symptoms.", node: "cardioresp", claims: ["PNS-MD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat chest infections promptly with antibiotics, airway clearance and assisted cough; assess for ventilatory failure", claims: ["PNS-MD-020"] },
      { action: "Before any anaesthetic, alert the anaesthetist: suxamethonium and volatile agents risk hyperkalaemia and rhabdomyolysis", claims: ["PNS-MD-020"] },
    ],
    firstLine: [
      { action: "Refer to a specialist neuromuscular multidisciplinary team; offer genetic counselling and carrier testing to the family", claims: ["PNS-MD-001", "PNS-MD-020"] },
      { action: "Duchenne: long-term corticosteroid (prednisolone or deflazacort) to slow loss of strength, with monitoring of growth, weight, bone health and behaviour", claims: ["PNS-MD-020"] },
      { action: "Physiotherapy, stretching, night splints, orthoses, mobility aids and educational support", claims: ["PNS-MD-020"] },
    ],
    definitive: [
      { action: "Cardiac protection: ACE inhibitor, with a beta-blocker as needed, started on specialist advice; pacemaker or defibrillator for conduction disease in myotonic dystrophy", claims: ["PNS-MD-020"] },
      { action: "Non-invasive ventilation for nocturnal hypoventilation; vaccination against influenza and pneumococcus", claims: ["PNS-MD-020"] },
      { action: "Spinal surgery for progressive scoliosis; vitamin D and bone protection", claims: ["PNS-MD-020"] },
    ],
    escalation: [
      { action: "Mutation-specific treatments through specialist centres where eligible; planned transition to adult services and advance care planning", claims: ["PNS-MD-020"] },
    ],
  },
  reasoning: [
    { answer: "Dystrophin anchors the muscle fibre's cytoskeleton to its membrane and protects it during contraction." },
    { answer: "A mutation removes or reduces dystrophin, so the membrane tears with use." },
    { answer: "Fibres die and are replaced by fat and scar; limb, respiratory and heart muscle progressively fail." },
    { answer: "A young boy who walks late, falls, waddles and climbs up his legs to stand, with large calves and a very high creatine kinase." },
    { answer: "Becker dystrophy, spinal muscular atrophy, limb-girdle dystrophies, inflammatory myopathy, cerebral palsy and hypothyroidism." },
    { answer: "Respiratory infection or morning headaches, palpitations or syncope, and anaesthetic exposure." },
    { answer: "Slow muscle loss with corticosteroids, preserve function with therapy, and detect and treat heart and breathing involvement early." },
    { answer: "The genotype (frame-preserving or not), loss of walking, and falling vital capacity or ejection fraction each move care to the next stage." },
  ],
  twist: {
    change: "Instead of a 4-year-old, the patient is a 16-year-old boy with calf cramps on exercise, mild difficulty running, large calves and a raised creatine kinase, whose maternal grandfather walked until his fifties.",
    consequence: "A later, milder X-linked picture suggests Becker muscular dystrophy, in which some dystrophin is made. Skeletal weakness is slower, but cardiomyopathy can be the main threat, so cardiac surveillance is essential even when he is walking well.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the absence of dystrophin leads to progressive muscle weakness.",
      prompt: "Follow the fibre from contraction to replacement.",
      keyPoints: ["Dystrophin links cytoskeleton to sarcolemma and matrix", "Without it the membrane tears during contraction", "Calcium influx and necrosis", "Regeneration fails and fibrofatty tissue replaces muscle"],
      model: "Dystrophin stabilises the sarcolemma by connecting actin to the glycoprotein complex and extracellular matrix. Without it, contraction tears the membrane, calcium enters, proteases are activated and fibres die. Satellite cells repair the damage for a time but are exhausted, and muscle is replaced by fat and fibrous tissue.",
      rule: "No shock absorber, repeated tears, then scar.",
    },
    q2: {
      kind: "recognition",
      stem: "A 35-year-old man has difficulty releasing his grip after shaking hands, early cataracts, frontal balding and first-degree heart block. His mother had cataracts only; his infant daughter is floppy.",
      prompt: "What is the diagnosis and what does the family pattern illustrate?",
      keyPoints: ["Myotonia", "Multisystem features: cataracts, conduction defect", "Autosomal dominant", "Anticipation from an expanding repeat"],
      model: "Myotonic dystrophy, an autosomal dominant trinucleotide repeat disorder. The condition becomes more severe and earlier in successive generations (anticipation).",
      answerLabel: "Myotonic dystrophy",
      rule: "Cannot let go, cataracts, heart block.",
    },
    q3: {
      kind: "investigation",
      stem: "A 3-year-old boy who walked at 20 months has a waddling gait and uses his hands on his thighs to stand from the floor.",
      lead: "Which is the most appropriate initial investigation?",
      options: [
        { text: "Serum creatine kinase", why: "Correct. A quick, cheap screen that is grossly raised in Duchenne." },
        { text: "Muscle biopsy", why: "Invasive and usually unnecessary now that genetic testing is available.", errorType: "sequencing" },
        { text: "MRI of the brain", why: "The signs are of proximal muscle weakness, not a central lesion.", errorType: "discrimination" },
        { text: "Hip radiograph", why: "A waddling gait with Gowers sign points to muscle, not the hip joint.", errorType: "discrimination" },
        { text: "Liver ultrasound", why: "Raised transaminases in this setting come from muscle.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "CK first; if raised, proceed to dystrophin gene testing.",
      rule: "Gowers sign: check CK.",
    },
    q4: {
      kind: "discrimination",
      stem: "The mother of a boy with Duchenne muscular dystrophy is a confirmed carrier. She is pregnant by an unaffected partner.",
      lead: "What is the chance that a son will be affected?",
      options: [
        { text: "1 in 2", why: "Correct. A son inherits one of her two X chromosomes." },
        { text: "1 in 4", why: "This is the chance for any child of unknown sex, not for a son.", errorType: "reading" },
        { text: "All sons", why: "Half inherit the normal X.", errorType: "knowledge" },
        { text: "No sons, as the father is unaffected", why: "Sons receive their X from the mother.", errorType: "mechanism" },
        { text: "1 in 3", why: "Not a Mendelian ratio for X-linked recessive inheritance.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "X-linked recessive: each son has a 1 in 2 chance of being affected and each daughter a 1 in 2 chance of being a carrier.",
      rule: "X-linked: half the sons, half the daughters carry.",
    },
    q5: {
      kind: "management",
      stem: "A 6-year-old boy with genetically confirmed Duchenne muscular dystrophy is still walking.",
      lead: "Which treatment slows the decline in muscle strength?",
      options: [
        { text: "Oral corticosteroid", why: "Correct. Long-term prednisolone or deflazacort prolongs walking and delays complications." },
        { text: "Creatine supplements alone", why: "Not the standard disease-modifying treatment.", errorType: "knowledge" },
        { text: "Strict bed rest", why: "Immobility speeds contractures and weakness.", errorType: "mechanism" },
        { text: "Intravenous immunoglobulin", why: "The disease is genetic, not immune-mediated.", errorType: "mechanism" },
        { text: "Pyridostigmine", why: "Treats neuromuscular junction disease.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Corticosteroids are the established medical treatment, given with monitoring for side effects.",
      rule: "Duchenne: steroids plus the team.",
    },
  },
  levels: {
    "Dystrophin gene mutation on the X chromosome": { beginner: "A faulty gene on the X chromosome" },
    "Absent or reduced dystrophin in the muscle membrane": { beginner: "The muscle's protective protein is missing" },
    "Membrane tears, calcium entry and fibre necrosis": { beginner: "Muscle fibres tear and die" },
    "Very high creatine kinase; raised transaminases from muscle": { beginner: "Muscle enzymes leak into the blood" },
    "Muscle replaced by fat and fibrous tissue": { beginner: "Fat and scar replace muscle" },
    "Proximal weakness: Gowers sign, waddling gait, large calves": { beginner: "Weak hips and thighs, big calves" },
    "Late walking, frequent falls, speech or learning delay": { beginner: "Late walking, falls, sometimes slow speech" },
    "Respiratory failure and dilated cardiomyopathy": { beginner: "Breathing and heart muscles weaken" },
    "Scoliosis and joint contractures": { beginner: "Curved spine and tight joints" },
  },
  enquiry: {
    opening: "Becker dystrophy shows that a shortened dystrophin can be good enough. That observation is the basis of several new treatments.",
    questions: [
      {
        question: "Can a Duchenne mutation be converted into a Becker-like one?",
        status: "emerging",
        answer: {
          beginner: "In Duchenne the gene's instructions are scrambled partway through. Some new medicines try to make the cell skip the damaged section so that a shorter but working protein is made.",
          student: "Exon-skipping therapies use antisense oligonucleotides to restore the reading frame for particular deletions, producing a truncated dystrophin; gene therapy delivers a miniature dystrophin gene by viral vector. Both depend on the exact mutation, which is one reason genetic confirmation matters.",
          advanced: "The amount of dystrophin restored has generally been small, the link between that amount and functional benefit is still being established, and each exon-skipping agent suits only a minority of patients. Durability, immune responses to the vector or to the new protein, and effects on heart muscle remain open questions.",
        },
        discriminate: "Long-term comparison of motor, respiratory and cardiac outcomes against well-matched natural history data, alongside measured dystrophin levels, is needed to show real benefit.",
        limits: "Availability varies and depends on regulatory and funding decisions that change over time; check current specialist guidance.",
        claims: ["PNS-MD-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "PNS-MD-010", text: "Function of dystrophin and the glycoprotein complex; X-linked inheritance, reading-frame rule and new mutation rate; contraction-induced membrane damage, necrosis and fibrofatty replacement; creatine kinase and transaminase release; clinical course of Duchenne and Becker dystrophy; cardiac, respiratory and skeletal complications; features and inheritance of myotonic dystrophy; principles of exon skipping and gene therapy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PNS-MD-001", text: "NICE NG127: for adults with slowly progressive limb or neck weakness, refer for assessment of neuromuscular disorders (urgently with swallowing impairment, immediately with breathlessness at rest or lying flat). In a boy with motor delay or regression, or limb weakness, consider a creatine kinase to exclude Duchenne muscular dystrophy before specialist review; refer children with progressive limb weakness urgently for neurological assessment.", source: "nice-ng127", locator: "Recommendations 1.7.5, 1.24.2, 1.24.4, 1.25.3, 1.25.5", review: "unreviewed" },
    { id: "PNS-MD-020", text: "Creatine kinase as the first test; genetic testing before biopsy; cardiac and respiratory surveillance; multidisciplinary neuromuscular care and genetic counselling; long-term corticosteroids in Duchenne with side-effect monitoring; physiotherapy and orthoses; ACE inhibitors and beta-blockers for cardiomyopathy; non-invasive ventilation, vaccination and assisted cough; scoliosis surgery and bone protection; anaesthetic precautions; access to mutation-specific treatments. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
