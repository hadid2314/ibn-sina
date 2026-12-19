import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Down syndrome (trisomy 21). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; screening, investigation and management not yet checked against UK guidance.
 */
export const downSyndrome: TopicPage = {
  slug: "down-syndrome",
  vignette: {
    text:
      "A baby boy is born at term to a 39-year-old mother who chose not to have antenatal screening. On the newborn examination he is floppy, with eyes that slant upwards, a single crease across each palm and a wide gap between the first and second toes. He tires during feeds and a murmur is heard at the left sternal edge.",
    question: "What explains this combination of features, and which organ needs checking before he goes home?",
    reveal:
      "The features suggest an extra copy of chromosome 21. Because around half of affected babies have a structural heart defect, most often an atrioventricular septal defect, he needs an echocardiogram early whatever the examination shows. The diagnosis is confirmed by chromosome analysis, and the news is shared with both parents together, sensitively and without delay, by a senior clinician.",
  },
  summary: {
    beginner:
      "Down syndrome happens when a baby has three copies of chromosome 21 instead of two. It causes a learning disability of varying degree, a recognisable appearance, and a higher chance of certain health problems, especially heart defects, thyroid problems, and hearing and eyesight difficulties. With health checks, early support and inclusion, most people with Down syndrome live into later adult life.",
    student:
      "Down syndrome is trisomy 21: about 95% from meiotic non-disjunction (risk rises with maternal age), a few per cent from a Robertsonian translocation (may be inherited from a carrier parent) and about 1% mosaic. Features: hypotonia, upslanting palpebral fissures, epicanthic folds, Brushfield spots, flat occiput, single palmar crease, sandal gap, and learning disability. Associations: congenital heart disease (atrioventricular septal defect, AVSD), duodenal atresia, Hirschsprung disease, hypothyroidism, coeliac disease, glue ear and hearing loss, cataract and refractive error, leukaemia, atlantoaxial instability, obstructive sleep apnoea and early Alzheimer disease. Antenatal screening uses the combined test, with non-invasive prenatal testing (NIPT) and then chorionic villus sampling (CVS) or amniocentesis offered if the chance is higher.",
    advanced:
      "The phenotype reflects dosage of several hundred genes rather than one critical gene, and it varies widely between individuals with the same karyotype. The extra copy of the amyloid precursor protein gene is the clearest single-gene link (to early Alzheimer pathology). Mosaicism blurs the picture: the proportion of trisomic cells in blood does not reliably predict the phenotype because tissues differ.",
  },
  normal: {
    beginner:
      "Each cell normally carries 46 chromosomes in 23 pairs, one of each pair from each parent. Eggs and sperm carry just one of each pair.",
    student:
      "In meiosis, homologous chromosomes separate at the first division and sister chromatids at the second, giving gametes with 23 chromosomes. Fertilisation restores 46, with balanced gene dosage.",
    advanced:
      "Oocytes arrest in the first meiotic division from fetal life until ovulation. Loss of cohesion between chromosomes over decades is the leading explanation for the maternal age effect.",
  },
  keyPoints: [
    "Trisomy 21: mostly non-disjunction; translocation cases may be inherited, so check parental karyotypes.",
    "Chance rises with maternal age, but most affected babies are born to younger mothers because they have more babies.",
    "Echocardiogram for every newborn with Down syndrome: AVSD is the classic defect.",
    "Bilious vomiting in the first day with a double bubble on radiograph: duodenal atresia.",
    "Screen regularly for hypothyroidism, hearing and vision problems.",
    "Screening tests give a chance; only CVS or amniocentesis give a diagnosis before birth.",
  ],
  mechanism: [
    {
      id: "nondisjunction",
      kind: "trigger",
      label: "Meiotic non-disjunction of chromosome 21",
      why: {
        beginner: "When the egg (or less often the sperm) is made, the pair of chromosome 21s fails to separate, so one gamete carries two.",
        student: "Usually maternal and in the first meiotic division; risk rises with maternal age. A minority arise from a Robertsonian translocation or from post-zygotic mitotic error (mosaicism).",
      },
      claims: ["GEN-DS-010"],
    },
    {
      id: "trisomy",
      kind: "process",
      label: "Three copies of chromosome 21 in the embryo's cells",
      from: [{ id: "nondisjunction", verb: "after fertilisation gives", type: "causes" }],
      why: "The gamete with two copies joins a normal gamete with one, so every cell of the embryo carries three.",
      claims: ["GEN-DS-010"],
    },
    {
      id: "dosage",
      kind: "process",
      label: "Gene dosage imbalance alters development",
      from: [{ id: "trisomy", verb: "causes", type: "causes" }],
      predict: "The extra chromosome carries normal genes. Why would an extra copy of normal genes cause problems?",
      why: {
        beginner: "The genes are normal but there is too much of their product, which upsets the finely balanced steps of development in many organs.",
        student: "Roughly one and a half times the normal expression of chromosome 21 genes disturbs development of brain, heart, gut, muscle tone and the immune and blood systems.",
      },
      claims: ["GEN-DS-010"],
    },
    {
      id: "features",
      kind: "sign",
      label: "Hypotonia and characteristic facial and hand features",
      from: [{ id: "dosage", verb: "shows at birth as", type: "causes" }],
      why: "Low tone, upslanting palpebral fissures, epicanthic folds, flat facial profile and occiput, single palmar crease and sandal gap. No single feature is diagnostic.",
      claims: ["GEN-DS-010"],
    },
    {
      id: "delay",
      kind: "symptom",
      label: "Feeding difficulty and delayed development",
      from: [{ id: "dosage", verb: "in brain and muscle causes", type: "causes" }],
      why: {
        beginner: "Low muscle tone makes feeding and movement harder, and learning takes longer.",
        student: "Hypotonia delays feeding and motor milestones; learning disability ranges from mild to severe, with speech usually more affected than understanding.",
      },
      claims: ["GEN-DS-010"],
    },
    {
      id: "heart",
      kind: "complication",
      label: "Congenital heart and gut malformations",
      from: [{ id: "dosage", verb: "in the embryo leads to", type: "risk" }],
      why: {
        beginner: "The wall in the centre of the heart may not form fully, and part of the gut may be blocked.",
        student: "Failure of endocardial cushion fusion gives AVSD; ventricular septal defect and tetralogy of Fallot also occur. Gut: duodenal atresia, Hirschsprung disease. Untreated left-to-right shunt causes heart failure and pulmonary hypertension.",
      },
      claims: ["GEN-DS-010"],
    },
    {
      id: "karyotype",
      kind: "lab",
      label: "Chromosome analysis shows trisomy 21",
      from: [{ id: "trisomy", verb: "is confirmed by", type: "reveals" }],
      why: "A rapid test (quantitative fluorescent PCR or FISH) gives the answer in days; a full karyotype shows whether it is free trisomy, translocation or mosaic, which matters for recurrence risk.",
      claims: ["GEN-DS-010", "GEN-DS-020"],
    },
    {
      id: "later",
      kind: "complication",
      label: "Hypothyroidism, hearing and vision loss, leukaemia, early dementia",
      from: [{ id: "dosage", verb: "across life raises the risk of", type: "risk" }],
      why: {
        beginner: "Several conditions are more common through life, so regular health checks look for them early.",
        student: "Autoimmune thyroid disease, coeliac disease, glue ear, cataract and keratoconus, obstructive sleep apnoea, acute leukaemia in childhood, atlantoaxial instability and Alzheimer disease from middle age.",
      },
      claims: ["GEN-DS-010"],
    },
  ],
  mindMap: [
    { label: "Genetics", items: ["Non-disjunction", "Robertsonian translocation", "Mosaicism", "Maternal age"] },
    { label: "Newborn features", items: ["Hypotonia", "Upslanting eyes", "Epicanthic folds", "Single palmar crease", "Sandal gap", "Flat occiput"] },
    { label: "Heart and gut", items: ["AVSD", "Ventricular septal defect", "Duodenal atresia", "Hirschsprung disease", "Coeliac disease"] },
    { label: "Lifelong checks", items: ["Thyroid function", "Hearing", "Vision", "Growth", "Sleep apnoea", "Dementia"] },
    { label: "Antenatal", items: ["Combined test", "Quadruple test", "NIPT", "CVS", "Amniocentesis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Slow feeding and delayed milestones", node: "delay", presents: ["infant-feeding-problems", "abnormal-development-developmental-delay"] },
      { text: "Learning disability, with speech more delayed than understanding", node: "delay", presents: ["intellectual-disability", "speech-and-language-problems"] },
      { text: "Bilious vomiting in the first day of life", node: "heart", presents: ["vomiting"] },
      { text: "Adult with new loss of skills, memory or change in behaviour", node: "later", presents: ["memory-loss", "behaviour-personality-change"] },
    ],
    signs: [
      { text: "Hypotonia, upslanting palpebral fissures, epicanthic folds, single palmar crease, sandal gap", node: "features", presents: ["dysmorphic-child", "congenital-abnormalities"] },
      { text: "Murmur, or signs of heart failure in infancy", node: "heart", presents: ["heart-murmurs"] },
      { text: "Conductive hearing loss from glue ear", node: "later", presents: ["hearing-loss"] },
    ],
    labs: [
      { text: "Antenatal: thick nuchal translucency, raised beta-hCG and low PAPP-A on the combined test", node: "trisomy", claims: ["GEN-DS-020"] },
      { text: "Karyotype with 47 chromosomes including three copies of 21", node: "karyotype" },
      { text: "Raised TSH on thyroid screening", node: "later", claims: ["GEN-DS-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Antenatal combined test (first trimester)",
        shows: {
          beginner: "A scan measurement of fluid at the back of the baby's neck plus a blood test from the mother give a chance, not a diagnosis.",
          student: "Nuchal translucency with maternal beta-hCG and pregnancy-associated plasma protein A (PAPP-A), combined with maternal age. If too late for this, the second-trimester quadruple test is used. A higher-chance result leads to an offer of NIPT or a diagnostic test.",
        },
        node: "trisomy",
        claims: ["GEN-DS-020"],
      },
      { test: "Newborn examination", shows: "Hypotonia and dysmorphic features raise the suspicion; examine for a murmur and for signs of bowel obstruction.", node: "features", claims: ["GEN-DS-010"] },
    ],
    confirmatory: [
      { test: "Non-invasive prenatal testing (cell-free fetal DNA in maternal blood)", shows: "A more accurate screening test than the combined test, but still not diagnostic; a positive result needs confirming.", node: "trisomy", claims: ["GEN-DS-020"] },
      { test: "Echocardiogram in the newborn period", shows: "Structural heart disease, which may be silent at first; arranged for every affected baby.", node: "heart", claims: ["GEN-DS-020"] },
    ],
    definitive: [
      { test: "Chromosome analysis: CVS or amniocentesis before birth, blood after birth", shows: "Confirms trisomy 21 and its type. Invasive tests carry a small risk of miscarriage. If a translocation is found, offer parental karyotypes and genetic counselling.", node: "karyotype", claims: ["GEN-DS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Share the suspected diagnosis promptly with both parents together, in private, with the baby present, led by a senior clinician; give balanced written information and support group contacts", claims: ["GEN-DS-020"] },
      { action: "Early cardiac assessment with echocardiography; urgent surgical review if there is bilious vomiting or delayed passage of meconium", claims: ["GEN-DS-020"] },
    ],
    firstLine: [
      { action: "Community paediatric and multidisciplinary follow-up: physiotherapy, speech and language therapy, feeding support, educational support", claims: ["GEN-DS-001", "GEN-DS-020"] },
      { action: "Scheduled surveillance: thyroid function, hearing, vision, growth on Down syndrome-specific charts; low threshold to test for coeliac disease and sleep apnoea", claims: ["GEN-DS-020"] },
      { action: "Full routine immunisations and prompt treatment of infections", claims: ["GEN-DS-020"] },
    ],
    definitive: [
      { action: "Surgical repair of significant heart defects in infancy, before pulmonary vascular disease becomes irreversible; surgery for duodenal atresia or Hirschsprung disease", claims: ["GEN-DS-020"] },
      { action: "Adult care: annual health check for people with a learning disability, with reasonable adjustments and support for decision-making", claims: ["GEN-DS-001", "GEN-DS-020"] },
    ],
    escalation: [
      { action: "New neck pain, change in gait, limb weakness or loss of bladder or bowel control: urgent assessment for atlantoaxial instability with cord compression", claims: ["GEN-DS-020"] },
      { action: "Pallor, bruising or persistent infection in a child: urgent full blood count for leukaemia", claims: ["GEN-DS-020"] },
      { action: "Loss of skills in an adult: exclude hypothyroidism, depression, sensory loss and sleep apnoea before diagnosing dementia", claims: ["GEN-DS-020"] },
    ],
  },
  reasoning: [
    { answer: "Meiosis separates chromosome pairs so each gamete has one copy of each, giving balanced gene dosage after fertilisation." },
    { answer: "Chromosome 21 fails to separate, usually in the egg, so the embryo has three copies in every cell." },
    { answer: "Excess gene dosage disturbs development of brain, heart, gut and muscle tone and raises lifelong risk of thyroid, sensory, blood and dementia problems." },
    { answer: "A higher-chance antenatal screen, or a floppy newborn with typical facial and hand features, sometimes with a murmur or bowel obstruction." },
    { answer: "Other trisomies (18 and 13), other causes of neonatal hypotonia such as Prader-Willi syndrome and congenital hypothyroidism, and familial facial features." },
    { answer: "Heart failure in infancy, bilious vomiting, signs of cord compression, and bruising or pallor suggesting leukaemia." },
    { answer: "There is no treatment for the trisomy itself: find and treat the associated conditions early, support development, and support the family." },
    { answer: "A translocation changes recurrence risk for the family; a heart defect changes the first months; adult loss of skills prompts a search for treatable causes." },
  ],
  twist: {
    change: "The same baby's karyotype shows 46 chromosomes, with the extra chromosome 21 material attached to chromosome 14.",
    consequence: "This is translocation Down syndrome. The baby's condition is the same, but one parent may carry a balanced Robertsonian translocation, which gives a much higher chance of recurrence than free trisomy. Both parents should be offered karyotyping and genetic counselling.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a baby comes to have three copies of chromosome 21 and why the chance rises with maternal age.",
      prompt: "At which cell division does the error usually occur?",
      keyPoints: ["Non-disjunction in meiosis, usually maternal", "Gamete with two copies of chromosome 21", "Fertilisation gives three copies in every cell", "Oocytes are arrested in meiosis for decades, so errors rise with age"],
      model: "In most cases the pair of chromosome 21s fails to separate during maternal meiosis, giving an egg with two copies; fertilisation adds a third. Because oocytes sit arrested in the first meiotic division from fetal life until ovulation, the machinery holding chromosomes together degrades with time and errors become more frequent with age.",
      rule: "Non-disjunction, usually maternal meiosis.",
    },
    q2: {
      kind: "recognition",
      stem: "A newborn with Down syndrome vomits green fluid 8 hours after birth. The abdomen is not distended. A radiograph shows two gas-filled bubbles in the upper abdomen and no gas beyond.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Bilious vomiting within hours of birth", "Little distension because the block is high", "Double bubble on radiograph", "Associated with trisomy 21"],
      model: "Duodenal atresia: the duodenum is blocked beyond the ampulla, so the stomach and proximal duodenum fill with gas and fluid (the double bubble) and the vomit is bile-stained. It needs surgical repair after resuscitation and nasogastric decompression.",
      answerLabel: "Duodenal atresia",
      rule: "Double bubble plus Down syndrome: duodenal atresia.",
    },
    q3: {
      kind: "investigation",
      stem: "A pregnant woman at 12 weeks has a combined test that gives a higher chance of Down syndrome. She wants a definite answer as soon as possible.",
      lead: "Which test provides a diagnosis at this gestation?",
      options: [
        { text: "Chorionic villus sampling", why: "Correct. A diagnostic test that can be done in the late first trimester." },
        { text: "Non-invasive prenatal testing", why: "Very accurate, but still a screening test; a positive result needs an invasive test to confirm.", errorType: "discrimination" },
        { text: "Amniocentesis", why: "Diagnostic, but done from about 15 weeks, so not the earliest option.", errorType: "threshold" },
        { text: "Quadruple test", why: "A second-trimester screening test, less accurate than the combined test.", errorType: "sequencing" },
        { text: "Repeat nuchal translucency scan", why: "Repeating a screening measurement does not give a diagnosis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Screening tests (combined, quadruple, NIPT) estimate chance; CVS and amniocentesis examine fetal chromosomes and are diagnostic, with a small risk of miscarriage.",
      rule: "Screening gives a chance; CVS or amniocentesis gives a diagnosis.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 6-week-old with Down syndrome is breathless and sweaty during feeds and is not gaining weight. There is a murmur and the liver is enlarged.",
      lead: "Which heart defect is most characteristic of this syndrome?",
      options: [
        { text: "Atrioventricular septal defect", why: "Correct. The classic lesion, from failure of the endocardial cushions to fuse." },
        { text: "Coarctation of the aorta", why: "Classically linked with Turner syndrome.", errorType: "discrimination" },
        { text: "Aortic root dilatation", why: "The cardiac feature of Marfan syndrome.", errorType: "discrimination" },
        { text: "Supravalvular aortic stenosis", why: "Associated with Williams syndrome.", errorType: "knowledge" },
        { text: "Transposition of the great arteries", why: "Presents with cyanosis in the first days and has no particular link to trisomy 21.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A large left-to-right shunt presents with heart failure as pulmonary vascular resistance falls over the first weeks.",
      rule: "Down syndrome: AVSD.",
    },
    q5: {
      kind: "management",
      stem: "A 9-year-old girl with Down syndrome has become tired, constipated and slower at school over six months. Her growth has slowed.",
      lead: "Which test is most likely to explain this?",
      options: [
        { text: "Thyroid function tests", why: "Correct. Hypothyroidism is common and easily missed because its features are attributed to the syndrome." },
        { text: "MRI of the brain", why: "Dementia does not occur in childhood; look for treatable causes first.", errorType: "application" },
        { text: "Karyotype", why: "The diagnosis is already known and does not change.", errorType: "reading" },
        { text: "Echocardiogram", why: "Heart disease would not explain constipation and slowed growth together as well.", errorType: "discrimination" },
        { text: "Sleep study", why: "Sleep apnoea causes tiredness but not constipation and poor growth; reasonable later if thyroid tests are normal.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Regular thyroid screening is part of surveillance because symptoms are a poor guide.",
      rule: "New slowing in Down syndrome: check the thyroid.",
    },
  },
  levels: {
    "Meiotic non-disjunction of chromosome 21": { beginner: "A chromosome pair fails to separate when the egg is made" },
    "Three copies of chromosome 21 in the embryo's cells": { beginner: "Three copies of chromosome 21 in every cell" },
    "Gene dosage imbalance alters development": { beginner: "Too much of some gene products upsets development" },
    "Hypotonia and characteristic facial and hand features": { beginner: "A floppy baby with a recognisable appearance" },
    "Feeding difficulty and delayed development": { beginner: "Slow feeding and slower learning" },
    "Congenital heart and gut malformations": { beginner: "Heart and gut may not form fully" },
    "Chromosome analysis shows trisomy 21": { beginner: "A blood test counts the chromosomes" },
    "Hypothyroidism, hearing and vision loss, leukaemia, early dementia": { beginner: "Health problems to watch for through life" },
  },
  enquiry: {
    opening: "Nearly all adults with Down syndrome develop the brain changes of Alzheimer disease by middle age, yet not all develop dementia.",
    questions: [
      {
        question: "Why is Alzheimer disease so common, and so early, in Down syndrome?",
        status: "established",
        answer: {
          beginner: "Chromosome 21 carries the gene for the protein that builds up in the brain in Alzheimer disease. Three copies mean more of that protein is made throughout life.",
          student: "The amyloid precursor protein gene lies on chromosome 21. Lifelong overproduction of amyloid leads to plaques and tangles decades earlier than in the general population. This is strong human evidence that amyloid excess can drive the disease.",
          advanced: "People with partial trisomy 21 that excludes the amyloid precursor protein gene appear to be protected, which supports a causal role. Why the age of clinical onset varies by decades between individuals with the same dosage is not explained; other chromosome 21 genes, vascular factors and cognitive reserve are candidates.",
        },
        discriminate: "Comparing people with full trisomy 21 against the rare individuals with partial trisomy lacking the extra amyloid precursor protein gene separates the effect of that gene from the rest of the chromosome.",
        limits: "Diagnosing dementia against a background of learning disability is difficult, and partial trisomy cases are very few.",
        claims: ["GEN-DS-010"],
      },
    ],
  },
  sources: [S.cksLearningDis, S.ukGuidance, S.textbook],
  claims: [
    { id: "GEN-DS-010", text: "Meiotic non-disjunction, Robertsonian translocation and mosaicism as causes of trisomy 21 with approximate proportions, the maternal age effect and oocyte arrest, gene dosage as the mechanism, newborn features, learning disability, congenital heart disease with atrioventricular septal defect as the classic lesion, duodenal atresia and Hirschsprung disease, thyroid, coeliac, sensory, sleep, haematological and atlantoaxial associations, the amyloid precursor protein gene and early Alzheimer disease, and recurrence risk with parental translocation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEN-DS-001", text: "A learning disability has three core criteria: lower intellectual ability (usually IQ under 70), significant impairment of social or adaptive functioning, and onset in childhood. Suspected cases are referred to the local learning disability team, with clinical genetics referral if a chromosomal or genetic cause is suspected and safeguarding referral for concerns about exploitation, abuse or neglect. Adults and young people over 14 are offered an annual health check in primary care; drug treatment is reviewed and monitored.", source: "nice-cks-learning-disabilities", locator: "Summary; Management, suspected and confirmed learning disability", review: "unreviewed" },
    { id: "GEN-DS-020", text: "Antenatal screening by the combined test or quadruple test, non-invasive prenatal testing as further screening for higher-chance results, diagnosis by chorionic villus sampling or amniocentesis with approximate timings, postnatal chromosome analysis, how the diagnosis is shared with parents, echocardiography for every affected newborn, scheduled surveillance of thyroid function, hearing, vision and growth, multidisciplinary developmental support, timing of cardiac surgery, annual health checks in adults, and urgent assessment for cord compression, leukaemia and loss of skills. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
