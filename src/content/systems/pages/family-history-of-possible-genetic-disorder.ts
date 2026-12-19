import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Family history of possible genetic disorder: the decision pathway when a person reports relatives with a possibly
 * inherited condition (taking a pedigree, recognising inheritance patterns, deciding who to test first, referral to
 * clinical genetics, counselling and consent). Teaching draft, not clinically reviewed. Testing, referral and ethical
 * points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const familyHistoryOfPossibleGeneticDisorder: TopicPage = {
  slug: "family-history-of-possible-genetic-disorder",
  vignette: {
    text:
      "A 34-year-old woman asks her GP whether she should 'get tested'. Her mother had breast cancer at 41 and is alive and well after treatment. Her mother's sister died of ovarian cancer at 52, and her maternal grandmother had breast cancer in both breasts. Her father's family has no history of cancer. She has no breast symptoms and examination is normal. She has two daughters aged 6 and 9.",
    question: "What is the concern, and what should be done first?",
    reveal:
      "Several relatives on one side with breast cancer at a young age, bilateral breast cancer and ovarian cancer suggest an inherited cancer predisposition, such as a BRCA1 or BRCA2 pathogenic variant (autosomal dominant). First, draw a three-generation pedigree and confirm diagnoses and ages where possible, then refer to the regional clinical genetics or familial cancer service. Testing usually starts with an affected relative (her mother), so that a negative result in the patient is meaningful. Her daughters are not tested in childhood for an adult-onset condition; they can decide for themselves as adults.",
  },
  summary: {
    beginner:
      "Some illnesses run in families because a gene change is passed from parent to child. When someone tells a doctor that relatives have had a condition, the doctor draws a family tree to see if there is a pattern. If the pattern suggests an inherited cause, the family can be referred to a genetics service, where testing usually starts with a relative who has the condition. Testing is a personal choice and comes with careful explanation and support.",
    student:
      "The aim is to decide whether the family history suggests a single-gene condition that changes management (screening, prevention, reproductive choices) or just common familial clustering. Draw a three-generation pedigree with ages, diagnoses and ancestry, and confirm diagnoses where possible. Recognise patterns: autosomal dominant (vertical transmission, both sexes, BRCA1/2, Lynch syndrome, Huntington disease, familial hypercholesterolaemia, hypertrophic cardiomyopathy), autosomal recessive (affected siblings, consanguinity, carrier parents: cystic fibrosis, sickle cell disease, thalassaemia), X-linked recessive (affected males linked through unaffected females: Duchenne muscular dystrophy, haemophilia). Red flags: young onset, multiple relatives on one side, rare or bilateral tumours, sudden unexplained death in a young person. Testing starts with an affected relative; predictive testing requires pre-test counselling and informed consent.",
    advanced:
      "Incomplete penetrance, variable expressivity, small families, adoption, non-paternity and early deaths from other causes can hide a dominant pattern. A negative test in an unaffected person is uninformative unless the family variant is known. Variants of uncertain significance should not drive clinical decisions. Children are generally not tested for adult-onset conditions without a medical benefit in childhood, preserving their own choice.",
  },
  normal: {
    beginner: "We each have two copies of most genes, one from each parent, and pass one copy of each to our children.",
    student:
      "Autosomal genes are present in two copies; a parent passes one of each pair at random, so each child has a 50% chance of inheriting a particular copy. Males have one X chromosome, so a single altered X-linked recessive gene is expressed in males, while females are usually carriers.",
    advanced: "Most common diseases (type 2 diabetes, most coronary disease) are multifactorial: many variants of small effect plus environment, so family clustering raises risk modestly without a single testable cause.",
  },
  keyPoints: [
    "Draw a three-generation pedigree; confirm diagnoses and ages of onset.",
    "Red flags: young onset, several relatives on one side, bilateral or rare cancers, sudden death in a young person.",
    "Test an affected relative first; a negative result in an unaffected person is otherwise uninformative.",
    "Predictive testing needs pre-test counselling and informed consent, through clinical genetics.",
    "Do not test children for adult-onset conditions without a childhood medical benefit.",
  ],
  mechanism: [
    {
      id: "relative",
      kind: "trigger",
      label: "A relative's diagnosis raises the question of inherited risk",
      why: {
        beginner: "A person worries that an illness in the family might be passed on to them or their children.",
        student: "The encounter may follow a relative's diagnosis or death, a test result in the family, pregnancy planning, or a doctor noticing a pattern. The task is to separate a single-gene disorder from chance or common clustering.",
      },
      claims: ["GEP-FHX-010"],
    },
    {
      id: "ad",
      kind: "process",
      label: "One altered copy is enough (autosomal dominant)",
      from: [{ id: "relative", verb: "may be explained when", type: "causes" }],
      predict: "If a parent carries a dominant pathogenic variant, what is the chance each child inherits it?",
      why: {
        beginner: "One changed copy of a gene from either parent can cause the condition, so it appears in every generation.",
        student: "Vertical transmission through both sexes, each child of a carrier at 50% risk; examples include BRCA1/2, Lynch syndrome, familial hypercholesterolaemia, hypertrophic cardiomyopathy, long QT syndrome, Huntington disease, adult polycystic kidney disease. Penetrance may be incomplete.",
      },
      claims: ["GEP-FHX-010"],
    },
    {
      id: "ar",
      kind: "process",
      label: "Both copies must be altered (autosomal recessive)",
      from: [{ id: "relative", verb: "may be explained when", type: "causes" }],
      why: {
        beginner: "Both parents carry one changed copy without being ill, and a child who gets both changed copies is affected.",
        student: "Affected siblings with unaffected parents, more likely with consanguinity or in particular ancestries; each child of two carriers has a 1 in 4 chance of being affected. Examples: cystic fibrosis, sickle cell disease, thalassaemia, haemochromatosis.",
      },
      claims: ["GEP-FHX-010"],
    },
    {
      id: "xl",
      kind: "process",
      label: "An altered X-linked gene shows in males (X-linked recessive)",
      from: [{ id: "relative", verb: "may be explained when", type: "causes" }],
      why: {
        beginner: "Boys have only one X chromosome, so a changed gene on it causes illness; girls usually just carry it.",
        student: "Affected males linked through unaffected or mildly affected females; no male-to-male transmission. Each son of a carrier mother has a 50% chance of being affected. Examples: Duchenne muscular dystrophy, haemophilia A and B, fragile X syndrome (more complex).",
      },
      claims: ["GEP-FHX-010"],
    },
    {
      id: "multi",
      kind: "process",
      label: "Common conditions cluster by shared genes and environment (multifactorial)",
      from: [{ id: "relative", verb: "is more often explained when", type: "causes" }],
      why: {
        beginner: "Many common illnesses run in families because of many small genetic effects and shared lifestyle, not one gene.",
        student: "Late-onset, common conditions in one or two relatives usually raise risk modestly and lead to general prevention or earlier screening rather than genetic testing.",
      },
      claims: ["GEP-FHX-010"],
    },
    {
      id: "pedigree",
      kind: "sign",
      label: "Pedigree pattern: young onset, several affected relatives, one side of the family",
      from: [
        { id: "ad", verb: "is revealed as", type: "reveals" },
        { id: "xl", verb: "is revealed as", type: "reveals" },
      ],
      why: {
        beginner: "Drawing the family tree shows whether the condition follows a pattern.",
        student: "A three-generation pedigree records sex, age, diagnoses with age at onset, deaths and causes, ancestry and consanguinity. Young onset, multiple primaries, bilateral disease, rare tumours or sudden unexplained deaths in the young point to a single-gene cause.",
      },
      claims: ["GEP-FHX-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Diagnostic test in an affected relative, then predictive or carrier testing",
      from: [{ id: "pedigree", verb: "guides", type: "reveals" }],
      why: {
        beginner: "The genetics team usually tests someone who has the illness first, then offers relatives a test for that same gene change.",
        student: "Finding the family's pathogenic variant in an affected person makes a predictive test in relatives definitive. Without it, a negative result in an unaffected person does not exclude risk. Carrier testing applies to recessive and X-linked conditions.",
      },
      claims: ["GEP-FHX-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Missed preventable disease, or harm from poorly supported testing",
      from: [
        { id: "ad", verb: "if missed, can lead to", type: "risk" },
        { id: "test", verb: "if done badly, can cause", type: "risk" },
      ],
      why: "Missing an inherited cancer, cardiac or lipid disorder can mean preventable deaths in relatives. Equally, testing without counselling can cause distress, false reassurance from uninformative results, misunderstanding of variants of uncertain significance, and conflicts about sharing results within families.",
      claims: ["GEP-FHX-010"],
    },
  ],
  mindMap: [
    { label: "Autosomal dominant", items: ["BRCA1 and BRCA2", "Lynch syndrome", "Familial hypercholesterolaemia", "Hypertrophic cardiomyopathy", "Long QT syndrome", "Huntington disease", "Polycystic kidney disease"] },
    { label: "Autosomal recessive", items: ["Cystic fibrosis", "Sickle cell disease", "Thalassaemia", "Haemochromatosis"] },
    { label: "X-linked", items: ["Duchenne muscular dystrophy", "Haemophilia A and B", "Fragile X syndrome"] },
    { label: "Multifactorial", items: ["Type 2 diabetes", "Most coronary heart disease", "Most common cancers in older relatives"] },
    { label: "Red flags", items: ["Young age at onset", "Several relatives on one side", "Bilateral or multiple primary cancers", "Male breast cancer", "Sudden unexplained death in a young person", "Consanguinity with affected children"] },
    { label: "Key steps", items: ["Three-generation pedigree", "Confirm relatives' diagnoses", "Clinical genetics referral", "Test an affected relative first", "Pre-test counselling and consent", "Screening for those at risk"] },
  ],
  presentation: {
    symptoms: [
      { text: "Which relatives, which side, what diagnosis and at what age; deaths and their causes", node: "pedigree" },
      { text: "Relatives with breast, ovarian, bowel or endometrial cancer at a young age", node: "ad", presents: ["breast-lump"] },
      { text: "Sudden unexplained death, fainting on exertion or a known cardiomyopathy in a young relative", node: "ad", presents: ["blackouts-and-faints", "palpitations"] },
      { text: "Affected brothers or maternal uncles with muscle weakness or bleeding problems", node: "xl", presents: ["bruising", "neuromuscular-weakness"] },
      { text: "Pregnancy planning, consanguinity, or ancestry linked to a carrier condition", node: "ar", presents: ["normal-pregnancy-and-antenatal-care"] },
    ],
    signs: [
      { text: "Pedigree showing vertical transmission through both sexes", node: "ad" },
      { text: "Affected siblings with unaffected parents", node: "ar" },
      { text: "Affected males linked through unaffected females", node: "xl" },
      { text: "Tendon xanthomata or corneal arcus at a young age", node: "ad" },
    ],
    labs: [
      { text: "Known pathogenic variant in an affected relative", node: "test", claims: ["GEP-FHX-020"] },
      { text: "Very high LDL cholesterol in the patient", node: "ad", claims: ["GEP-FHX-020"] },
      { text: "Variant of uncertain significance, not used alone for decisions", node: "harm" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Three-generation pedigree with ages, diagnoses, ages at onset, ancestry and consanguinity",
        shows: {
          beginner: "Draws the family tree to look for a pattern.",
          student: "Identifies inheritance pattern and red flags; confirm relatives' diagnoses (with their consent) where possible.",
        },
        node: "pedigree",
        claims: ["GEP-FHX-001", "GEP-FHX-020"],
      },
      { test: "Targeted tests in the patient where relevant: lipid profile, ECG, blood count and haemoglobinopathy screen", shows: "Familial hypercholesterolaemia, inherited cardiac conditions, carrier states.", node: "ad", claims: ["GEP-FHX-020"] },
    ],
    confirmatory: [
      { test: "Clinical genetics or specialist familial service assessment (familial cancer, inherited cardiac conditions, lipid clinic)", shows: "Risk estimate and eligibility for genetic testing.", node: "pedigree", claims: ["GEP-FHX-001", "GEP-FHX-020"] },
    ],
    definitive: [
      { test: "Diagnostic genetic test in an affected relative, then predictive or carrier testing in the patient after counselling", shows: "Whether the patient carries the family variant.", node: "test", claims: ["GEP-FHX-001", "GEP-FHX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess any current symptoms on their own merits (for example a breast lump or exertional syncope) and refer urgently if needed, regardless of genetic status", claims: ["GEP-FHX-020"] },
    ],
    firstLine: [
      { action: "Refer to clinical genetics or the relevant specialist familial service when the pedigree suggests a single-gene condition; reassure and give general advice when it suggests common clustering", claims: ["GEP-FHX-001", "GEP-FHX-020"] },
      { action: "Pre-test counselling: what the test can and cannot show, implications for relatives, insurance and employment questions, and the right to decline", claims: ["GEP-FHX-001", "GEP-FHX-020"] },
    ],
    definitive: [
      { action: "Carriers: condition-specific surveillance and prevention (for example enhanced breast screening or risk-reducing surgery, colonoscopy, lipid-lowering treatment, cardiac surveillance), and reproductive options", claims: ["GEP-FHX-020"] },
    ],
    escalation: [
      { action: "Support cascade testing of relatives while respecting confidentiality; defer testing of children for adult-onset conditions unless there is a childhood medical benefit", claims: ["GEP-FHX-020"] },
    ],
  },
  reasoning: [
    { answer: "Genes come in pairs, one from each parent, and each child receives one copy of each pair at random." },
    { answer: "A pathogenic variant may be dominant, recessive or X-linked, or family clustering may reflect many small genetic and shared environmental effects." },
    { answer: "Relatives may carry a high lifetime risk of a preventable disease, or a risk of having affected children." },
    { answer: "As a worried person or a pattern noticed by a clinician: relatives with young-onset cancers, sudden deaths, inherited heart or lipid disorders, or affected children." },
    { answer: "Most common: multifactorial clustering of common conditions. Most important to find: inherited cancer syndromes (BRCA1/2, Lynch), familial hypercholesterolaemia, inherited cardiac conditions. Also recessive carrier states, X-linked conditions, Huntington disease." },
    { answer: "Young onset, several relatives on one side, bilateral or multiple cancers, male breast cancer, sudden unexplained death in the young, a known family variant." },
    { answer: "Pedigree, confirm diagnoses, refer when red flags are present, test an affected relative first, counsel before predictive testing, and offer surveillance to those at risk." },
    { answer: "A known family variant, the patient's own symptoms, pregnancy plans, the patient's wishes, and the age of any children change the plan." },
  ],
  twist: {
    change: "The patient's brother instead died suddenly at 24 while playing football, and the post-mortem found no clear cause.",
    consequence: "An inherited cardiac condition such as a cardiomyopathy or channelopathy must be considered. Refer first-degree relatives to an inherited cardiac conditions service for ECG, echocardiography and further assessment, and ask whether tissue was kept for genetic testing.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why Duchenne muscular dystrophy affects boys and passes through unaffected mothers.",
      prompt: "How many X chromosomes do males and females have?",
      keyPoints: ["DMD gene is on the X chromosome", "Males have one X, so one altered copy causes disease", "Females have two X, so usually carriers", "Carrier mother passes the altered X to half her sons", "No male-to-male transmission"],
      model: "The dystrophin gene lies on the X chromosome. A boy has only one X, so a pathogenic variant is expressed and causes disease. A girl usually has a second, normal copy and is a carrier. Each son of a carrier mother has a 50% chance of inheriting the altered X, and fathers cannot pass an X-linked condition to their sons.",
      rule: "X-linked recessive: affected sons, carrier mothers, no father to son.",
    },
    q2: {
      kind: "recognition",
      stem: "A 20-year-old man's cousin and uncle on his father's side both died suddenly under the age of 40, one while swimming. He has had two faints during exercise.",
      prompt: "What should be suspected and what is the priority?",
      keyPoints: ["Sudden deaths in young relatives", "Exertional syncope in the patient", "Inherited cardiac condition (cardiomyopathy or channelopathy)", "ECG now", "Urgent cardiology or inherited cardiac conditions referral"],
      model: "An inherited cardiac condition such as hypertrophic cardiomyopathy or long QT syndrome. His exertional syncope is a red flag: arrange an ECG, advise avoiding strenuous exercise until assessed, and refer urgently to cardiology with an inherited cardiac conditions service.",
      answerLabel: "Inherited cardiac condition",
      rule: "Sudden young deaths plus exertional faints: cardiology now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A couple who are first cousins have two healthy children and one child with cystic fibrosis. Neither parent nor any grandparent is affected.",
      lead: "Which inheritance pattern best fits?",
      options: [
        { text: "Autosomal recessive", why: "Correct. Unaffected carrier parents, an affected child, and consanguinity." },
        { text: "Autosomal dominant", why: "Would usually show an affected parent.", errorType: "reading" },
        { text: "X-linked recessive", why: "Cystic fibrosis is autosomal and affects both sexes equally.", errorType: "knowledge" },
        { text: "Mitochondrial", why: "Passed through the maternal line to all children, with variable severity.", errorType: "discrimination" },
        { text: "Multifactorial", why: "Cystic fibrosis is a single-gene condition.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Affected children of unaffected parents, especially with consanguinity, suggest autosomal recessive inheritance; each further pregnancy has a 1 in 4 risk.",
      rule: "Healthy parents, affected child, cousins: recessive.",
    },
    q4: {
      kind: "investigation",
      stem: "A 40-year-old man's father had bowel cancer at 45 and his aunt endometrial cancer at 48. His father is alive. The man asks for a genetic test.",
      lead: "Which genetic test is most informative first?",
      options: [
        { text: "Testing of the affected father (or his tumour) to identify the family variant", why: "Correct. Identifying the variant in an affected relative makes a test in the son definitive." },
        { text: "Panel test of the patient alone", why: "A negative result would not exclude risk without a known family variant.", errorType: "sequencing" },
        { text: "Serum CEA in the patient", why: "Not a screening or genetic test.", errorType: "knowledge" },
        { text: "Testing of his children", why: "Adult-onset condition; testing starts with an affected relative.", errorType: "application" },
        { text: "No testing; this is chance clustering", why: "Young-onset bowel and endometrial cancer suggests Lynch syndrome.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Start with an affected relative so that predictive testing in unaffected relatives gives a clear answer.",
      rule: "Test the affected first.",
    },
    q5: {
      kind: "management",
      stem: "A 28-year-old woman whose father has Huntington disease asks her GP to send a blood test to see if she has the gene. She is distressed and plans to start a family.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer to clinical genetics for pre-test counselling before any predictive test", why: "Correct. Predictive testing for an untreatable condition requires counselling and informed consent." },
        { text: "Send the genetic test from the surgery today", why: "Bypasses counselling about the impact of a result.", errorType: "sequencing" },
        { text: "Refuse to discuss testing", why: "She has a right to accurate information and to choose testing.", errorType: "application" },
        { text: "Test her father again first", why: "His diagnosis is known; what she needs is counselling.", errorType: "application" },
        { text: "Arrange brain MRI", why: "Does not answer the genetic question and she has no symptoms.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Predictive testing for Huntington disease is done through clinical genetics with counselling over time; reproductive options can also be discussed.",
      rule: "Untreatable and predictive: counsel before you test.",
    },
  },
  levels: {
    "A relative's diagnosis raises the question of inherited risk": { beginner: "Worry about a family illness" },
    "One altered copy is enough (autosomal dominant)": { beginner: "One changed copy causes it" },
    "Both copies must be altered (autosomal recessive)": { beginner: "Two changed copies needed" },
    "An altered X-linked gene shows in males (X-linked recessive)": { beginner: "Boys affected through the X" },
    "Common conditions cluster by shared genes and environment (multifactorial)": { beginner: "Many small effects add up" },
    "Pedigree pattern: young onset, several affected relatives, one side of the family": { beginner: "The family tree shows a pattern" },
    "Diagnostic test in an affected relative, then predictive or carrier testing": { beginner: "Test the affected relative first" },
    "Missed preventable disease, or harm from poorly supported testing": { beginner: "Missing it or testing badly" },
  },
  enquiry: {
    opening: "Two people with the same BRCA pathogenic variant can have very different cancer histories, even in the same family.",
    questions: [
      {
        question: "Why does the same pathogenic variant cause disease in some carriers but not others?",
        status: "debated",
        answer: {
          beginner: "Other genes, hormones, lifestyle and chance all affect whether a gene change leads to illness.",
          student: "Incomplete penetrance reflects modifier genes, polygenic background, hormonal and reproductive factors, environment and chance. Risk estimates for carriers are averages over many families.",
          advanced: "Polygenic risk scores and lifestyle factors are being combined with variant status to refine individual risk estimates; their accuracy outside the populations they were developed in, and their effect on decisions, are still being evaluated.",
        },
        discriminate: "Does adding a polygenic risk score to variant status change surveillance or surgical decisions in a way that improves outcomes?",
        limits: "Most data come from families selected for many affected members and from people of European ancestry.",
        claims: ["GEP-FHX-010"],
      },
    ],
  },
  sources: [S.cg164, S.ukGuidance, S.textbook],
  claims: [
    { id: "GEP-FHX-010", text: "Mendelian inheritance patterns and recurrence risks (autosomal dominant, autosomal recessive, X-linked recessive) and multifactorial clustering; examples including BRCA1/2, Lynch syndrome, familial hypercholesterolaemia, inherited cardiac conditions, Huntington disease, cystic fibrosis, haemoglobinopathies, Duchenne muscular dystrophy and haemophilia; pedigree red flags; penetrance and expressivity; uninformative negative results; harms of unsupported testing; modifiers of penetrance. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GEP-FHX-001", text: "NICE CG164 (familial breast cancer, women and men): take a first- and second-degree family history (maternal and paternal) in primary care, third-degree in secondary and genetic clinics, including ages at diagnosis, tumour sites, bilateral or multiple cancers and Jewish ancestry. Care stays in primary care with standard written information if only 1 first- or second-degree relative had breast cancer over 40 and there are no extra features (bilateral or male breast cancer, ovarian cancer, Jewish ancestry, sarcoma under 45, glioma or childhood adrenocortical carcinoma, multiple young cancers, 2 or more paternal relatives). Refer to secondary care for, for example, 1 first-degree female relative under 40, any first-degree male relative, 2 first-degree relatives, breast plus ovarian cancer in the family, or 3 relatives at any age; refer directly to genetics when a BRCA1, BRCA2 or TP53 mutation is known. Use a validated carrier probability tool (CanRisk/BOADICEA or Manchester score). Genetic testing: pre-test counselling (preferably 2 sessions) by a trained professional, explain what positive, negative and uncertain results mean, test an affected relative first where possible, offered when carrier probability is 10% or more.", source: "nice-cg164", locator: "Recommendations 1.1.1 to 1.1.21, 1.3.1 to 1.3.8, 1.5.1 to 1.5.11", review: "unreviewed" },
    { id: "GEP-FHX-020", text: "Three-generation pedigree and confirmation of diagnoses; targeted tests (lipids, ECG, haemoglobinopathy screen); referral to clinical genetics or specialist familial services; testing an affected relative first; pre-test counselling and informed consent for predictive testing; condition-specific surveillance, prevention and reproductive options for carriers; cascade testing with confidentiality; deferring testing of children for adult-onset conditions; assessing current symptoms on their own merits. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
