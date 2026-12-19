import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Dysmorphic child: how unusual physical features arise (aneuploidy, microdeletions and duplications, single-gene
 * conditions, teratogens), how to describe and assess them respectfully, and which hidden associated problems to look
 * for. Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and
 * have not yet been checked against UK guidance.
 */
export const dysmorphicChild: TopicPage = {
  slug: "dysmorphic-child",
  vignette: {
    text:
      "A baby girl born at term is noticed by the midwife to be floppy and slow to feed. On examination she has upslanting palpebral fissures, epicanthic folds, a flat nasal bridge, small ears, a single transverse palmar crease on each hand and a wide gap between the first and second toes. There is a soft murmur. Antenatal screening was declined.",
    question: "What is the most likely cause of her features, and what should be done first?",
    reveal:
      "This pattern of hypotonia and minor anomalies suggests trisomy 21 (Down syndrome). Explain the concern to the parents sensitively, together and in private, and send blood for rapid aneuploidy testing with a full karyotype. Look for associated problems straight away: an echocardiogram for congenital heart disease (atrioventricular septal defect is typical), a check for duodenal atresia if she vomits bile or does not tolerate feeds, thyroid function, a full blood count, and feeding support. No single feature makes the diagnosis; the pattern does, and the karyotype confirms it.",
  },
  summary: {
    beginner:
      "A dysmorphic child is a child whose face, hands, body or growth look different from usual in a way that may point to an underlying genetic condition or something that affected development before birth. Single minor differences are common and often run in families. A pattern of several differences, especially with developmental delay, growth problems or heart or other organ problems, needs a careful assessment and often a genetic test.",
    student:
      "Dysmorphology is the recognition of patterns of major and minor anomalies. Causes: aneuploidy (trisomies 21, 18 and 13, Turner syndrome), microdeletions and duplications (22q11.2 deletion, Williams syndrome), single-gene conditions (Noonan syndrome, achondroplasia, neurofibromatosis type 1) and teratogens (fetal alcohol spectrum disorder, fetal valproate spectrum disorder). Assessment: pregnancy, birth and family history with a three-generation pedigree, growth parameters including head circumference, systematic examination, comparison with the parents, and photographs with consent. Test with chromosomal microarray or genome sequencing through clinical genetics, and screen for the associated problems of each condition.",
    advanced:
      "Facial gestalt is more informative than any single feature; computer-assisted facial analysis can help rank syndromes but varies by ancestry. Minor anomalies are valuable because they are developmental markers, not because they matter in themselves: three or more raise the chance of a major anomaly. Mosaicism can produce milder or asymmetric features and normal blood results, so skin or buccal samples are sometimes needed.",
  },
  normal: {
    beginner: "Faces, hands and bodies vary a lot between people and families; many small differences are just part of normal variation.",
    student:
      "The face forms from the frontonasal and paired pharyngeal arch processes, which must grow and fuse in the embryonic period; neural crest cells contribute much of the facial skeleton. Limbs, ears and palmar creases form at the same time, so they often share developmental disturbance.",
    advanced: "Because neural crest also contributes to the cardiac outflow tract, thymus and parathyroids, facial differences frequently travel with cardiac and immune or endocrine findings, as in 22q11.2 deletion.",
  },
  keyPoints: [
    "Look for a pattern, not a single feature; compare with the parents.",
    "Measure growth and head circumference; check development, heart, eyes, hearing and genitalia.",
    "Dysmorphic features plus developmental delay or a major anomaly: refer to clinical genetics.",
    "Screen for each syndrome's hidden associations (for example heart, thyroid and gut in trisomy 21).",
    "Use neutral language, involve parents early, and do not label before a diagnosis.",
  ],
  mechanism: [
    {
      id: "morph",
      kind: "trigger",
      label: "Face, limbs and organs are shaped by genes during embryonic development",
      why: {
        beginner: "The face and body are built from instructions in genes, so a change in those instructions can change how a child looks.",
        student: "Facial processes, limbs and organs form in the embryonic period under tight genetic control; dosage changes, gene variants or toxic exposures alter their size, shape and spacing.",
      },
      claims: ["GEP-DYS-010"],
    },
    {
      id: "aneu",
      kind: "process",
      label: "Extra or missing whole chromosomes (aneuploidy)",
      from: [{ id: "morph", verb: "is altered by", type: "causes" }],
      predict: "Why does trisomy 21 become more common as maternal age rises?",
      why: {
        beginner: "An extra or missing chromosome changes the amount of many genes at once.",
        student: "Trisomy 21 (hypotonia, upslanting fissures, single palmar crease, heart defects), trisomy 18 (clenched hands with overlapping fingers, rocker-bottom feet), trisomy 13 (midline defects, cleft lip and palate, polydactyly) and Turner syndrome (short stature, webbed neck, lymphoedema at birth). Most trisomies arise from non-disjunction in maternal meiosis.",
      },
      claims: ["GEP-DYS-010"],
    },
    {
      id: "cnv",
      kind: "process",
      label: "Small deletions or duplications alter groups of genes",
      from: [{ id: "morph", verb: "is altered by", type: "causes" }],
      why: {
        beginner: "A tiny missing or extra piece of a chromosome, too small to see under a microscope, can affect several genes.",
        student: "22q11.2 deletion (cardiac outflow defects, palatal problems, low calcium, immune deficiency, learning and mental health difficulties); Williams syndrome (supravalvular aortic stenosis, hypercalcaemia, sociable personality). Detected by chromosomal microarray.",
      },
      claims: ["GEP-DYS-010"],
    },
    {
      id: "gene",
      kind: "process",
      label: "A change in a single gene disturbs one developmental pathway",
      from: [{ id: "morph", verb: "is altered by", type: "causes" }],
      why: {
        beginner: "A change in just one gene can affect growth, the face or other parts of the body.",
        student: "Noonan syndrome (RAS pathway; short stature, pulmonary valve stenosis, webbed neck), achondroplasia (FGFR3; disproportionate short stature), neurofibromatosis type 1 (café-au-lait macules), Marfan syndrome (FBN1). Inheritance may be dominant, recessive or X-linked, or the variant may be new.",
      },
      claims: ["GEP-DYS-010"],
    },
    {
      id: "terato",
      kind: "process",
      label: "Exposures in pregnancy disrupt development (alcohol, anti-seizure medicines)",
      from: [{ id: "morph", verb: "is altered by", type: "causes" }],
      why: {
        beginner: "Alcohol and some medicines in pregnancy can change how a baby's face and brain develop.",
        student: "Fetal alcohol spectrum disorder (smooth philtrum, thin upper lip, short palpebral fissures, growth restriction, neurodevelopmental problems); fetal valproate spectrum disorder; poorly controlled maternal diabetes and some infections.",
      },
      claims: ["GEP-DYS-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "A recognisable pattern of minor and major anomalies",
      from: [
        { id: "aneu", verb: "is recognised as", type: "causes" },
        { id: "cnv", verb: "is recognised as", type: "causes" },
        { id: "gene", verb: "is recognised as", type: "causes" },
      ],
      why: {
        beginner: "Doctors look at many small features together, because the combination is what gives the clue.",
        student: "Describe precisely (eye spacing and slant, ear position and shape, philtrum, palate, hands, creases, feet, skin), measure, plot growth and head size, and compare with parents. Several minor anomalies increase the likelihood of a major anomaly.",
      },
      claims: ["GEP-DYS-010"],
    },
    {
      id: "delay",
      kind: "symptom",
      label: "Developmental delay, poor growth or feeding difficulty",
      from: [
        { id: "aneu", verb: "often comes with", type: "causes" },
        { id: "terato", verb: "often comes with", type: "causes" },
      ],
      why: {
        beginner: "Many children with these conditions are slower to learn, grow or feed.",
        student: "Hypotonia, feeding problems, faltering growth, developmental delay or intellectual disability and behavioural differences are frequent companions of dysmorphic features.",
      },
      claims: ["GEP-DYS-010"],
    },
    {
      id: "genetest",
      kind: "lab",
      label: "Karyotype, chromosomal microarray or genome sequencing",
      from: [{ id: "pattern", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A blood test looks at the child's chromosomes and genes for a cause.",
        student: "Rapid aneuploidy testing and karyotype when a trisomy or Turner syndrome is suspected; chromosomal microarray for microdeletions and duplications; exome or genome sequencing through clinical genetics for single-gene conditions.",
      },
      claims: ["GEP-DYS-020"],
    },
    {
      id: "hidden",
      kind: "complication",
      label: "Hidden heart, gut, endocrine or immune problems",
      from: [
        { id: "aneu", verb: "can include", type: "risk" },
        { id: "cnv", verb: "can include", type: "risk" },
      ],
      why: "Syndromes carry associated problems that may be silent at first: congenital heart disease, duodenal atresia and hypothyroidism in trisomy 21; neonatal hypocalcaemic seizures and immune deficiency in 22q11.2 deletion; hypercalcaemia and arterial stenosis in Williams syndrome; aortic coarctation in Turner syndrome.",
      claims: ["GEP-DYS-010"],
    },
  ],
  mindMap: [
    { label: "Aneuploidy", items: ["Trisomy 21", "Trisomy 18", "Trisomy 13", "Turner syndrome", "Klinefelter syndrome (subtle)"] },
    { label: "Microdeletion and duplication", items: ["22q11.2 deletion", "Williams syndrome", "Prader-Willi and Angelman syndromes"] },
    { label: "Single gene", items: ["Noonan syndrome", "Achondroplasia", "Neurofibromatosis type 1", "Marfan syndrome", "Fragile X syndrome"] },
    { label: "Teratogenic", items: ["Fetal alcohol spectrum disorder", "Fetal valproate spectrum disorder", "Maternal diabetes", "Congenital infection"] },
    { label: "Red flags", items: ["Cyanosis, murmur or poor feeding in a newborn", "Bilious vomiting", "Neonatal seizures", "Faltering growth", "Regression of skills"] },
    { label: "Key tests", items: ["Growth and head circumference", "Echocardiogram", "Rapid aneuploidy test and karyotype", "Chromosomal microarray", "Exome or genome sequencing", "Thyroid function and calcium"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pregnancy history: scans, screening, alcohol, medicines, infections, diabetes", node: "terato" },
      { text: "Three-generation family history, consanguinity, previous miscarriages or affected relatives", node: "gene", presents: ["family-history-of-possible-genetic-disorder"] },
      { text: "Feeding difficulty, poor weight gain, floppiness", node: "delay", presents: ["infant-feeding-problems", "faltering-growth-failure-to-thrive-presentation"] },
      { text: "Delayed milestones, learning or behavioural difficulties", node: "delay", presents: ["abnormal-development-developmental-delay", "intellectual-disability"] },
    ],
    signs: [
      { text: "Pattern of minor anomalies of face, ears, hands, feet and skin", node: "pattern" },
      { text: "Short stature, disproportion, or abnormal head circumference", node: "gene" },
      { text: "Murmur, cyanosis or weak femoral pulses", node: "hidden", presents: ["heart-murmurs", "cyanosis"] },
      { text: "Major structural anomaly (cleft, limb, genital or spinal)", node: "pattern", presents: ["congenital-abnormalities"] },
    ],
    labs: [
      { text: "Trisomy or monosomy on rapid testing or karyotype", node: "genetest", claims: ["GEP-DYS-020"] },
      { text: "Microdeletion or pathogenic variant on microarray or sequencing", node: "genetest", claims: ["GEP-DYS-020"] },
      { text: "Low calcium, abnormal thyroid function or a structural heart defect on echocardiogram", node: "hidden", claims: ["GEP-DYS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full history, pedigree, growth measurements and systematic examination, with photographs if the parents consent",
        shows: {
          beginner: "Builds a full picture of the child, the pregnancy and the family.",
          student: "Defines the pattern, identifies major anomalies and urgent problems, and guides the choice of genetic test.",
        },
        node: "pattern",
        claims: ["GEP-DYS-020"],
      },
      { test: "Echocardiogram and targeted tests for the suspected syndrome (thyroid function, full blood count, calcium)", shows: "Associated heart, endocrine and blood problems.", node: "hidden", claims: ["GEP-DYS-020"] },
    ],
    confirmatory: [
      { test: "Rapid aneuploidy testing with karyotype if a trisomy or Turner syndrome is suspected", shows: "Trisomy, monosomy, translocation (relevant to recurrence risk) or mosaicism.", node: "genetest", claims: ["GEP-DYS-020"] },
      { test: "Chromosomal microarray for unexplained dysmorphism with delay or anomalies", shows: "Microdeletions and duplications.", node: "genetest", claims: ["GEP-DYS-020"] },
    ],
    definitive: [
      { test: "Exome or genome sequencing through clinical genetics; parental testing to interpret results", shows: "Single-gene diagnoses, inheritance pattern and recurrence risk.", node: "genetest", claims: ["GEP-DYS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat urgent problems first: airway, feeding, cyanosis or heart failure, bilious vomiting, hypocalcaemic or hypoglycaemic seizures", claims: ["GEP-DYS-020"] },
      { action: "Share concerns with parents early, honestly and privately, using neutral descriptive language and without labelling before a diagnosis", claims: ["GEP-DYS-020"] },
    ],
    firstLine: [
      { action: "Refer to clinical genetics for diagnosis and counselling; arrange the genetic test appropriate to the suspected cause", claims: ["GEP-DYS-001", "GEP-DYS-020"] },
    ],
    definitive: [
      { action: "Once diagnosed, follow condition-specific surveillance (for example cardiac, thyroid, hearing and vision checks in trisomy 21) with multidisciplinary care and early developmental support", claims: ["GEP-DYS-020"] },
    ],
    escalation: [
      { action: "Offer recurrence-risk counselling and cascade testing of relatives where relevant; link families with support groups and education and social care support", claims: ["GEP-DYS-020"] },
    ],
  },
  reasoning: [
    { answer: "Genes direct the shaping of face, limbs and organs during the embryonic period." },
    { answer: "Aneuploidy, microdeletions or duplications, single-gene variants or teratogens disturb that shaping." },
    { answer: "A pattern of minor and major anomalies, often with developmental, growth and hidden organ problems." },
    { answer: "At the newborn check, through feeding or growth problems, developmental delay, or a major anomaly or murmur." },
    { answer: "Common: trisomy 21, familial variation, fetal alcohol spectrum disorder, 22q11.2 deletion, Noonan syndrome. Dangerous early: trisomies 18 and 13 and syndromes with heart, gut or calcium problems. Also Turner, Williams, achondroplasia, neurofibromatosis type 1." },
    { answer: "Cyanosis, murmur or poor feeding in a newborn, bilious vomiting, neonatal seizures, faltering growth, loss of skills." },
    { answer: "Stabilise, describe and measure, look for associated anomalies, test genetically through clinical genetics, then follow condition-specific surveillance and support." },
    { answer: "A confirmed genetic diagnosis, the associated anomalies found, mosaicism or a translocation in the parents change management and counselling." },
  ],
  twist: {
    change: "The baby instead has a cleft palate and a conotruncal heart defect, and on day 2 has a seizure with low serum calcium.",
    consequence: "22q11.2 deletion becomes the most likely diagnosis. Treat the hypocalcaemia, assess immune function (thymic hypoplasia) and use irradiated blood products until it is assessed, check parathyroid function, and confirm the deletion by chromosomal microarray through clinical genetics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why 22q11.2 deletion can cause a heart defect, low calcium and recurrent infections in the same child.",
      prompt: "Which embryonic cells and structures are involved?",
      keyPoints: ["Deleted genes affect neural crest and pharyngeal pouch development", "Third and fourth pouches form parathyroids and thymus", "Neural crest contributes to the cardiac outflow tract", "Hypoparathyroidism causes hypocalcaemia", "Thymic hypoplasia causes T-cell deficiency"],
      model: "Genes in the 22q11.2 region, including TBX1, are needed for pharyngeal arch and pouch development and neural crest migration. The third and fourth pouches form the parathyroids and thymus, and neural crest forms the cardiac outflow tract. Their disruption causes conotruncal heart defects, hypoparathyroidism with hypocalcaemia, and thymic hypoplasia with T-cell deficiency.",
      rule: "Shared origin, shared defects.",
    },
    q2: {
      kind: "recognition",
      stem: "A newborn with intrauterine growth restriction has clenched hands with the index finger overlapping the third, rocker-bottom feet, a small jaw and a loud murmur.",
      prompt: "What is the most likely diagnosis?",
      keyPoints: ["Growth restriction", "Overlapping fingers and clenched hands", "Rocker-bottom feet", "Micrognathia", "Trisomy 18"],
      model: "Trisomy 18 (Edwards syndrome). Confirm with rapid aneuploidy testing and karyotype; discuss prognosis with parents sensitively and plan care together, including palliative care where appropriate.",
      answerLabel: "Trisomy 18",
      rule: "Clenched, overlapping, rocker-bottom: Edwards.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 4-year-old has growth restriction, a smooth philtrum, a thin upper lip, short palpebral fissures and attention and learning difficulties. Chromosomal microarray is normal.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Fetal alcohol spectrum disorder", why: "Correct. Classic facial triad with growth and neurodevelopmental problems." },
        { text: "Trisomy 21", why: "Different facial pattern, and a karyotype or microarray would detect it.", errorType: "discrimination" },
        { text: "22q11.2 deletion", why: "Microarray would detect the deletion.", errorType: "reading" },
        { text: "Noonan syndrome", why: "Webbed neck, low-set ears, pulmonary stenosis; not this facial triad.", errorType: "discrimination" },
        { text: "Familial variation", why: "Growth and neurodevelopmental problems with this triad are not explained by family likeness.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "The combination of smooth philtrum, thin upper lip, short palpebral fissures and neurodevelopmental problems suggests prenatal alcohol exposure.",
      rule: "Smooth philtrum, thin lip, short eyes: alcohol.",
    },
    q4: {
      kind: "investigation",
      stem: "A 2-year-old has global developmental delay, several minor dysmorphic features and a small atrial septal defect. Karyotype was not done. No specific syndrome is recognised.",
      lead: "What is the most appropriate first genetic test?",
      options: [
        { text: "Chromosomal microarray", why: "Correct. Detects microdeletions and duplications as well as aneuploidy, with a higher yield than karyotype." },
        { text: "Single-gene test for fragile X alone", why: "Reasonable in selected children, but microarray has a broader yield as a first test here.", errorType: "sequencing" },
        { text: "Thyroid function tests", why: "Useful, but not a genetic test.", errorType: "application" },
        { text: "Cranial MRI", why: "May have a role, but does not identify a genetic cause.", errorType: "application" },
        { text: "No testing; wait to see how he develops", why: "A diagnosis informs surveillance, support and recurrence risk now.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Unexplained developmental delay with dysmorphism and an anomaly: microarray first, then sequencing through clinical genetics if negative.",
      rule: "Delay plus dysmorphism: microarray.",
    },
    q5: {
      kind: "management",
      stem: "A newborn has features strongly suggesting trisomy 21. The parents ask whether something is wrong.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Explain the concern honestly to both parents together in private, arrange rapid aneuploidy testing and an echocardiogram", why: "Correct. Early, honest communication with diagnosis and screening for associated heart disease." },
        { text: "Tell them nothing until the karyotype returns", why: "Withholding a clear concern undermines trust; parents usually want early information.", errorType: "application" },
        { text: "Confirm the diagnosis from the facial features alone", why: "Features suggest, but genetic testing confirms.", errorType: "threshold" },
        { text: "Discharge with routine follow-up", why: "Hidden heart and gut problems need screening before discharge.", errorType: "sequencing" },
        { text: "Arrange thyroid surgery referral", why: "Hypothyroidism is screened for and treated medically if found.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Share concerns sensitively, confirm with genetic testing, and screen for associated anomalies, especially the heart.",
      rule: "Suspect, share, test, screen the heart.",
    },
  },
  levels: {
    "Face, limbs and organs are shaped by genes during embryonic development": { beginner: "Genes shape the body" },
    "Extra or missing whole chromosomes (aneuploidy)": { beginner: "Extra or missing chromosome" },
    "Small deletions or duplications alter groups of genes": { beginner: "A tiny missing piece" },
    "A change in a single gene disturbs one developmental pathway": { beginner: "One gene changed" },
    "Exposures in pregnancy disrupt development (alcohol, anti-seizure medicines)": { beginner: "Harm from exposures in pregnancy" },
    "A recognisable pattern of minor and major anomalies": { beginner: "A pattern of features" },
    "Developmental delay, poor growth or feeding difficulty": { beginner: "Slow growth or learning" },
    "Karyotype, chromosomal microarray or genome sequencing": { beginner: "Genetic blood tests" },
    "Hidden heart, gut, endocrine or immune problems": { beginner: "Hidden health problems" },
  },
  enquiry: {
    opening: "Experienced clinical geneticists often recognise a syndrome at a glance, yet struggle to explain which features they used.",
    questions: [
      {
        question: "Can computer analysis of facial photographs reliably help diagnose genetic syndromes?",
        status: "emerging",
        answer: {
          beginner: "Computers can now suggest possible conditions from a photo, but a doctor and a genetic test are still needed.",
          student: "Facial analysis software compares a photograph with images of children with known syndromes and ranks likely diagnoses; it can help prioritise genes when interpreting sequencing results.",
          advanced: "Performance depends on the training images, which over-represent some ancestries, and on how common the syndrome is; consent, data protection and the risk of over-reliance are active concerns. It supports, not replaces, genetic confirmation.",
        },
        discriminate: "Does adding facial analysis to sequencing interpretation increase confirmed diagnoses across children of different ancestries?",
        limits: "Published evaluations are often by developers, use selected cases and under-represent many populations.",
        claims: ["GEP-DYS-010"],
      },
    ],
  },
  sources: [S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "GEP-DYS-010", text: "Embryonic development of face, limbs and organs and neural crest contribution; features and mechanisms of trisomies 21, 18 and 13, Turner syndrome, 22q11.2 deletion, Williams syndrome, Noonan syndrome, achondroplasia, neurofibromatosis type 1, fetal alcohol and valproate spectrum disorders; minor anomalies as markers; associated hidden problems; facial analysis software and its limits. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEP-DYS-001", text: "NICE NG127: refer urgently to paediatric services children with dysmorphic features and developmental delay.", source: "nice-ng127", locator: "Recommendation 1.22.1", review: "unreviewed" },
    { id: "GEP-DYS-020", text: "History, pedigree, growth and systematic examination with consented photographs; echocardiogram, thyroid function, full blood count and calcium; rapid aneuploidy testing and karyotype; chromosomal microarray; exome or genome sequencing with parental testing through clinical genetics; treating urgent problems first; early sensitive communication with parents; condition-specific surveillance and multidisciplinary support; recurrence-risk counselling and cascade testing. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
