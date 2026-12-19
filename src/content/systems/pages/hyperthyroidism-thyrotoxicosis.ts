import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperthyroidism and thyrotoxicosis: causes, how to tell them apart, complications and thyroid storm.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and management
 * have not been checked against guidance. Graves disease and thyroid eye disease have their own page.
 */
export const hyperthyroidismThyrotoxicosis: TopicPage = {
  slug: "hyperthyroidism-thyrotoxicosis",
  vignette: {
    text:
      "A 71-year-old woman is brought to the surgery by her daughter, who says she has become thin, quiet and breathless on the stairs over four months. She has lost 8 kg and her bowels open three times a day. Her pulse is 134 beats per minute and irregularly irregular. Her neck has a lumpy, asymmetrical swelling that she says has been there for twenty years. Her eyes are normal. There is a fine tremor of the outstretched hands.",
    question: "What would you measure to explain the weight loss and the irregular pulse together, and why are her eyes normal?",
    reveal:
      "Thyrotoxicosis from a toxic multinodular goitre. Nodules in a long-standing goitre have begun to make thyroid hormone independently of thyroid stimulating hormone (TSH), which will be suppressed with raised free T4 or T3. Excess hormone drives the atrial fibrillation and weight loss. There is no eye disease because this is not autoimmune Graves disease. She needs rate control and assessment for anticoagulation, antithyroid medicine to gain control, and usually radioiodine as definitive treatment.",
  },
  summary: {
    beginner:
      "Thyroid hormone sets how fast the body runs. Too much makes everything speed up: the heart races, weight falls, hands shake, the person feels hot and anxious and the bowels are loose. The cause may be an overactive gland, lumps in the gland working on their own, or an inflamed gland leaking its stored hormone. Treatment depends on which.",
    student:
      "Thyrotoxicosis is the clinical state of excess thyroid hormone; hyperthyroidism means the gland is overproducing it. Causes with increased synthesis: Graves disease, toxic multinodular goitre and toxic adenoma. Causes without: thyroiditis (subacute or de Quervain, postpartum, painless), amiodarone and excess levothyroxine. Thyroid stimulating hormone (TSH) is suppressed with raised free thyroxine (T4) and triiodothyronine (T3). TSH receptor antibodies and an isotope uptake scan separate the causes. Treat symptoms with a beta-blocker; use carbimazole, radioiodine or surgery for hyperthyroidism, but not for thyroiditis, which resolves. Complications are atrial fibrillation, heart failure, osteoporosis and thyroid storm.",
    advanced:
      "Older people may present with weight loss, atrial fibrillation or heart failure and few adrenergic features (apathetic thyrotoxicosis). Subclinical hyperthyroidism (low TSH, normal free hormones) still carries risk of atrial fibrillation and bone loss when TSH is persistently suppressed. A raised free T4 with a TSH that is not suppressed should prompt thoughts of assay interference, a TSH-secreting pituitary adenoma or thyroid hormone resistance. Amiodarone causes two types of thyrotoxicosis, one from iodine load and one destructive, with different treatments.",
  },
  normal: {
    beginner: "The pituitary makes TSH, which tells the thyroid to make hormone. The hormone in turn tells the pituitary to make less TSH, keeping levels steady.",
    student:
      "The thyroid concentrates iodide, organifies it on thyroglobulin through thyroid peroxidase and stores hormone in colloid. It releases mainly T4, converted in tissues to active T3. Free hormone suppresses TSH and thyrotrophin-releasing hormone.",
    advanced: "Weeks of preformed hormone are stored in colloid, which is why destructive thyroiditis can cause thyrotoxicosis without any new synthesis, and why antithyroid drugs take weeks to work.",
  },
  keyPoints: [
    "Suppressed TSH with raised free T4 or T3 confirms primary thyrotoxicosis.",
    "Graves: diffuse goitre and eye signs. Nodular disease: older, lumpy goitre. Thyroiditis: tender gland, low uptake.",
    "Antithyroid drugs do not work in thyroiditis: there is no new synthesis to block.",
    "New atrial fibrillation: always check thyroid function.",
    "Fever, agitation and tachycardia in thyrotoxicosis: thyroid storm.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Overproduction (Graves, toxic nodules) or release (thyroiditis)",
      why: {
        beginner: "Either the gland is making too much hormone, or an inflamed gland is leaking what it had stored.",
        student: "Stimulating antibodies in Graves; autonomous nodules with activating mutations; follicular destruction in thyroiditis; iodine load or direct toxicity with amiodarone; exogenous hormone.",
      },
      claims: ["EN-THY-010"],
    },
    {
      id: "excess",
      kind: "process",
      label: "Excess circulating T4 and T3",
      from: [{ id: "cause", verb: "raises", type: "causes" }],
      why: {
        beginner: "Whatever the cause, the tissues see too much thyroid hormone.",
        student: "T3 binds nuclear receptors in almost every tissue and alters gene transcription; effects build over days to weeks.",
      },
      claims: ["EN-THY-010"],
    },
    {
      id: "tfts",
      kind: "lab",
      label: "Suppressed TSH, raised free T4 or T3",
      from: [{ id: "excess", verb: "feeds back on the pituitary, shown as", type: "reveals" }],
      predict: "The thyroid is overactive. Would you expect the pituitary's TSH to be high or low?",
      why: {
        beginner: "The pituitary senses the excess and stops asking for more, so TSH is very low.",
        student: "TSH is the most sensitive test. A low TSH with normal free hormones is subclinical hyperthyroidism; a raised T3 alone is T3 toxicosis.",
      },
      claims: ["EN-THY-010"],
    },
    {
      id: "metabolic",
      kind: "process",
      label: "Raised metabolic rate and adrenergic sensitivity",
      from: [{ id: "excess", verb: "acts on every tissue, causing", type: "causes" }],
      why: {
        beginner: "Cells burn fuel faster and make more heat, and the body reacts more strongly to adrenaline.",
        student: "Increased oxygen consumption and thermogenesis; up-regulated beta-adrenergic receptors; faster gut transit and bone turnover.",
      },
      claims: ["EN-THY-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Weight loss, heat intolerance, anxiety, diarrhoea",
      from: [{ id: "metabolic", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Thinner despite eating, always too warm, on edge, sleeping badly, with loose bowels and light periods.",
        student: "Weight loss with increased appetite, sweating, irritability, insomnia, frequent stools, oligomenorrhoea and proximal muscle weakness.",
      },
      claims: ["EN-THY-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Tachycardia, fine tremor, lid lag, warm moist skin",
      from: [{ id: "metabolic", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "A fast pulse, shaky hands, warm damp palms and a staring look.",
        student: "Sinus tachycardia, wide pulse pressure, brisk reflexes, and lid retraction with lid lag from sympathetic overactivity. Goitre type and eye signs point to the cause.",
      },
      claims: ["EN-THY-010"],
    },
    {
      id: "heartbone",
      kind: "complication",
      label: "Atrial fibrillation, heart failure, osteoporosis",
      from: [{ id: "metabolic", verb: "over months leads to", type: "risk" }],
      why: {
        beginner: "The heart can slip into an irregular rhythm or tire, and bone is broken down faster than it is rebuilt.",
        student: "Thyroid hormone shortens the atrial refractory period; atrial fibrillation risks stroke and high-output heart failure. Accelerated bone turnover reduces bone density, especially after the menopause.",
      },
      claims: ["EN-THY-010"],
    },
    {
      id: "storm",
      kind: "complication",
      label: "Thyroid storm",
      from: [{ id: "excess", verb: "with an added stress can tip into", type: "risk" }],
      why: {
        beginner: "A rare, dangerous surge with high fever, a very fast heart and confusion, set off by infection, surgery or stopping tablets.",
        student: "Decompensated thyrotoxicosis: hyperpyrexia, marked tachycardia or atrial fibrillation, agitation or delirium, vomiting, diarrhoea, jaundice and heart failure. Precipitated by infection, surgery, trauma, radioiodine or stopping antithyroid drugs.",
      },
      claims: ["EN-THY-010"],
    },
  ],
  mindMap: [
    { label: "High uptake (overproduction)", items: ["Graves disease", "Toxic multinodular goitre", "Toxic adenoma"] },
    { label: "Low uptake (release or external)", items: ["Subacute (de Quervain) thyroiditis", "Postpartum thyroiditis", "Amiodarone", "Excess levothyroxine"] },
    { label: "Features", items: ["Weight loss", "Heat intolerance", "Tremor", "Palpitations", "Diarrhoea", "Anxiety", "Light periods"] },
    { label: "Complications", items: ["Atrial fibrillation", "Heart failure", "Osteoporosis", "Thyroid storm"] },
    { label: "Treatment", items: ["Beta-blocker", "Carbimazole", "Propylthiouracil", "Radioiodine", "Thyroidectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weight loss despite a good appetite", node: "symptoms", presents: ["weight-loss", "appetite-change"] },
      { text: "Palpitations, breathlessness on exertion", node: "heartbone", presents: ["palpitations", "breathlessness"] },
      { text: "Anxiety, irritability, poor sleep, tremor", node: "symptoms", presents: ["feeling-anxious", "sleep-problems", "tremor"] },
      { text: "Heat intolerance and sweating; loose frequent stools", node: "symptoms", presents: ["diarrhoea"] },
      { text: "Painful, tender neck after a viral illness: subacute thyroiditis", node: "cause", presents: ["neck-pain-stiffness"] },
    ],
    signs: [
      { text: "Tachycardia or atrial fibrillation, fine tremor, warm moist skin, brisk reflexes", node: "signs" },
      { text: "Lid retraction and lid lag", node: "signs" },
      { text: "Goitre: smooth and diffuse, multinodular, a single nodule, or tender", node: "cause", presents: ["neck-lump"] },
      { text: "Fever, agitation or confusion and a very fast pulse: thyroid storm", node: "storm", presents: ["fever", "confusion-acute-and-chronic"] },
    ],
    labs: [
      { text: "Suppressed TSH with raised free T4 and or free T3", node: "tfts" },
      { text: "Raised inflammatory markers in subacute thyroiditis", node: "cause" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "TSH, then free T4 and free T3 if TSH is low",
        shows: {
          beginner: "A very low TSH with high thyroid hormone proves there is too much hormone.",
          student: "Confirms primary thyrotoxicosis and its severity; identifies T3 toxicosis and subclinical disease.",
        },
        node: "tfts",
        claims: ["EN-THY-001"],
      },
      { test: "ECG", shows: "Sinus tachycardia or atrial fibrillation.", node: "heartbone", claims: ["EN-THY-020"] },
    ],
    confirmatory: [
      { test: "TSH receptor antibodies", shows: "Positive in Graves disease; measured to confirm it and separate it from thyrotoxicosis without hyperthyroidism (for example transient thyroiditis).", node: "cause", claims: ["EN-THY-001"] },
      { test: "Isotope (technetium) uptake scan when antibodies are negative", shows: "Diffuse uptake in Graves, patchy in multinodular goitre, a single hot nodule in toxic adenoma, and low uptake in thyroiditis or with exogenous hormone.", node: "cause", claims: ["EN-THY-001"] },
    ],
    definitive: [
      { test: "Thyroid ultrasound only if a nodule is palpable", shows: "Nodule structure and whether any needs sampling.", node: "cause", claims: ["EN-THY-001"] },
      { test: "Full blood count and liver function tests before antithyroid drugs; bone density assessment in prolonged disease", shows: "A baseline; blood count and liver tests are not repeated routinely unless agranulocytosis or liver dysfunction is suspected.", node: "heartbone", claims: ["EN-THY-001", "EN-THY-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected thyroid storm: emergency admission and high-dependency care; beta-blocker, propylthiouracil, then iodine, with hydrocortisone, fluids, cooling and treatment of the trigger", claims: ["EN-THY-020"] },
      { action: "Beta-blocker (propranolol) for symptom relief and rate control; assess stroke risk and anticoagulation if in atrial fibrillation", claims: ["EN-THY-001", "EN-THY-020"] },
    ],
    firstLine: [
      { action: "Graves disease or toxic nodular disease: consider carbimazole with supportive treatment while awaiting specialist care (MHRA advice on contraception and pancreatitis applies), checking TSH, free T4 and free T3 every 6 weeks until TSH normalises, then every 3 months; advise stopping it and having an urgent full blood count for sore throat or fever, and never restart an antithyroid drug after agranulocytosis", claims: ["EN-THY-001", "EN-THY-020"] },
      { action: "Thyroiditis (thyrotoxicosis without hyperthyroidism): usually supportive treatment only, such as a beta-blocker, simple analgesia or a short steroid course for pain, and repeat thyroid function to catch the hypothyroid phase", claims: ["EN-THY-001", "EN-THY-020"] },
    ],
    definitive: [
      { action: "Radioiodine is first-line definitive treatment for Graves disease (unless tablets are likely to bring remission) and for toxic multinodular goitre; radioiodine or hemithyroidectomy for a single toxic nodule. Unsuitable with compression, suspected cancer, pregnancy or planned conception within 4 to 6 months, or active thyroid eye disease", claims: ["EN-THY-001"] },
      { action: "Total thyroidectomy for compression, suspected malignancy or when radioiodine and tablets are unsuitable (lifelong carbimazole is an alternative in nodular disease); lifelong levothyroxine afterwards and after most radioiodine", claims: ["EN-THY-001"] },
    ],
    escalation: [
      { action: "Refer all new thyrotoxicosis to endocrinology; urgently if pregnant, in atrial fibrillation or heart failure, or on amiodarone", claims: ["EN-THY-020"] },
      { action: "Subclinical hyperthyroidism: repeat tests, then consider treatment when TSH stays suppressed, particularly in older people or with atrial fibrillation or osteoporosis", claims: ["EN-THY-020"] },
    ],
  },
  reasoning: [
    { answer: "TSH drives the thyroid, and thyroid hormone, which sets metabolic rate, switches TSH off." },
    { answer: "Hormone is overproduced by Graves disease or nodules, leaks from an inflamed gland, or is taken in excess." },
    { answer: "Metabolic rate and adrenergic sensitivity rise; the heart, bones and mind bear the strain." },
    { answer: "Weight loss, heat intolerance, tremor, palpitations and anxiety; in older people atrial fibrillation or weight loss alone." },
    { answer: "Anxiety disorder, phaeochromocytoma, malignancy, diabetes, and other causes of atrial fibrillation or weight loss." },
    { answer: "Thyroid storm, fast atrial fibrillation with heart failure, and sore throat or fever on carbimazole." },
    { answer: "Control symptoms with a beta-blocker, establish the cause, then block synthesis or ablate the gland if it is overproducing." },
    { answer: "Low isotope uptake means thyroiditis or an outside source, where antithyroid drugs and radioiodine do not help." },
  ],
  twist: {
    change: "A 30-year-old woman has the same blood results, but her thyroid is exquisitely tender, she had a sore throat three weeks ago and her inflammatory markers are high.",
    consequence: "This is subacute (de Quervain) thyroiditis: stored hormone is leaking from an inflamed gland. Carbimazole is pointless. She needs a beta-blocker and pain relief, and follow-up because a hypothyroid phase usually follows before recovery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why carbimazole controls Graves disease but has no effect in subacute thyroiditis, although free T4 is raised in both.",
      prompt: "Where is the hormone coming from in each?",
      keyPoints: ["Carbimazole inhibits thyroid peroxidase and new hormone synthesis", "Graves: synthesis is increased", "Thyroiditis: preformed hormone leaks from damaged follicles", "Uptake scan is high in one and low in the other"],
      model: "Carbimazole blocks thyroid peroxidase, so it stops new hormone being made. In Graves disease the gland is synthesising hormone at an increased rate and the drug works. In thyroiditis synthesis has stopped; the excess is stored hormone leaking from damaged follicles, so there is nothing to block and the condition burns out as stores empty.",
      rule: "Block synthesis only when synthesis is the problem.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with poorly controlled Graves disease is admitted with pneumonia. She has a temperature of 40.1 degrees, a heart rate of 170 in atrial fibrillation, vomiting and delirium.",
      prompt: "Name the emergency and the principles of treatment.",
      keyPoints: ["Known thyrotoxicosis plus a precipitant", "Hyperpyrexia", "Extreme tachycardia", "Delirium", "Beta-blocker, antithyroid drug, iodine, steroid, supportive care"],
      model: "Thyroid storm. Treat in a high-dependency setting: a beta-blocker to control the adrenergic effects, propylthiouracil to block synthesis and conversion of T4 to T3, iodine afterwards to block release, hydrocortisone, fluids and cooling, and antibiotics for the pneumonia.",
      answerLabel: "Thyroid storm",
      rule: "Thyrotoxic, febrile and delirious: storm.",
    },
    q3: {
      kind: "investigation",
      stem: "A 67-year-old man has new atrial fibrillation found at a routine review. He has lost a little weight but feels well.",
      lead: "Which blood test is most important in looking for a reversible cause?",
      options: [
        { text: "Thyroid stimulating hormone", why: "Correct. Thyrotoxicosis is a treatable cause of atrial fibrillation and may be otherwise silent in older people." },
        { text: "Troponin", why: "For suspected acute coronary syndrome, which the history does not suggest.", errorType: "application" },
        { text: "D-dimer", why: "Not a test for the cause of atrial fibrillation.", errorType: "knowledge" },
        { text: "Serum cortisol", why: "Adrenal disease is not a typical cause.", errorType: "guessing" },
        { text: "Thyroid peroxidase antibodies", why: "Do not show whether thyroid function is abnormal.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Every person with new atrial fibrillation should have thyroid function checked. Restoring normal thyroid function may restore sinus rhythm.",
      rule: "New atrial fibrillation: check TSH.",
    },
    q4: {
      kind: "management",
      stem: "A 35-year-old woman is thyrotoxic four months after giving birth. Her thyroid is not tender, TSH receptor antibodies are negative and isotope uptake is very low. She has mild palpitations.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Propranolol for symptoms and repeat thyroid function in a few weeks", why: "Correct. Postpartum thyroiditis is self-limiting and is often followed by a hypothyroid phase." },
        { text: "Carbimazole", why: "There is no increased synthesis to block.", errorType: "mechanism" },
        { text: "Radioiodine", why: "The gland is not taking up iodine, and it is contraindicated when breastfeeding.", errorType: "application" },
        { text: "Total thyroidectomy", why: "Unnecessary for a transient condition.", errorType: "threshold" },
        { text: "Levothyroxine now", why: "She is currently thyrotoxic; it may be needed later if she becomes hypothyroid.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Low uptake with negative antibodies after pregnancy indicates destructive thyroiditis. Treat symptoms and monitor through the hypothyroid phase.",
      rule: "Low uptake: wait, do not block.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 74-year-old woman with a long-standing lumpy goitre has thyrotoxicosis. TSH receptor antibodies are negative and the isotope scan shows several areas of increased uptake with suppression of the rest of the gland.",
      lead: "What is the diagnosis?",
      options: [
        { text: "Toxic multinodular goitre", why: "Correct. Patchy uptake in autonomous nodules with a suppressed background is typical." },
        { text: "Graves disease", why: "Would show diffuse uniform uptake and positive antibodies.", errorType: "discrimination" },
        { text: "Subacute thyroiditis", why: "Uptake would be low throughout.", errorType: "discrimination" },
        { text: "Toxic adenoma", why: "Would show a single hot nodule.", errorType: "reading" },
        { text: "Excess levothyroxine", why: "Uptake would be suppressed throughout.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Nodular thyrotoxicosis does not remit with antithyroid drugs, so radioiodine or surgery is usually offered once thyroid function is controlled.",
      rule: "Patchy hot nodules in an older goitre: toxic multinodular.",
    },
  },
  levels: {
    "Overproduction (Graves, toxic nodules) or release (thyroiditis)": { beginner: "The gland makes or leaks too much hormone" },
    "Excess circulating T4 and T3": { beginner: "Too much thyroid hormone in the blood" },
    "Suppressed TSH, raised free T4 or T3": { beginner: "Blood tests: low TSH, high hormone" },
    "Raised metabolic rate and adrenergic sensitivity": { beginner: "The body runs too fast" },
    "Weight loss, heat intolerance, anxiety, diarrhoea": { beginner: "Thin, hot, anxious, loose bowels" },
    "Tachycardia, fine tremor, lid lag, warm moist skin": { beginner: "Fast pulse, shaky hands, staring eyes" },
    "Atrial fibrillation, heart failure, osteoporosis": { beginner: "Irregular heartbeat and thin bones" },
    "Thyroid storm": { beginner: "A dangerous surge" },
  },
  enquiry: {
    opening: "A slightly low TSH with normal thyroid hormone levels is common in older people, and it is not obvious whether it is a disease.",
    questions: [
      {
        question: "Should subclinical hyperthyroidism be treated?",
        status: "debated",
        answer: {
          beginner: "A mildly low TSH often returns to normal without treatment. When it stays very low, the heart and bones may be at risk, so treatment is considered, mainly in older people.",
          student: "Persistently suppressed TSH is associated with atrial fibrillation and reduced bone density, and some people progress to overt disease. Treatment is generally considered when TSH is fully suppressed in older people or those with heart disease or osteoporosis; milder cases are monitored.",
          advanced: "The associations come from observational cohorts. Whether treatment prevents atrial fibrillation, fracture or death has not been shown in adequately powered trials, so thresholds differ between guidelines.",
        },
        discriminate: "A randomised trial of treatment against monitoring, with atrial fibrillation and fracture as outcomes, would decide it.",
        limits: "Evidence is observational and low TSH has many transient causes, including illness and medicines.",
        claims: ["EN-THY-020"],
      },
      {
        question: "Why do older people with thyrotoxicosis often lack the classic agitated picture?",
        status: "unknown",
        answer: {
          beginner: "In older age the body seems to respond less to the adrenaline-like effects, so tiredness, weight loss or an irregular heartbeat may be the only signs. The reason is not fully understood.",
          student: "Apathetic thyrotoxicosis presents with weight loss, low mood, weakness, atrial fibrillation or heart failure. Reduced adrenergic responsiveness with age and coexisting illness or medicines such as beta-blockers are proposed explanations.",
        },
        discriminate: "The diagnosis rests on measuring TSH whenever an older person has unexplained weight loss or atrial fibrillation.",
        limits: "The mechanism has not been established.",
        claims: ["EN-THY-010"],
      },
    ],
  },
  sources: [S.ng145, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-THY-010", text: "Thyroid hormone synthesis, storage and feedback; causes of thyrotoxicosis with and without increased synthesis; tissue effects of excess thyroid hormone; clinical features including apathetic presentation; cardiac and skeletal complications; features and precipitants of thyroid storm; the mechanism of carbimazole. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-THY-001", text: "TSH first, with free T4 and free T3 if TSH is low; TSH receptor antibodies to confirm Graves disease and technetium scanning if negative; ultrasound only for a palpable nodule; supportive treatment for transient thyroiditis; antithyroid drugs while awaiting specialist care; definitive treatment choices for Graves disease, multinodular and single-nodule disease; full blood count and liver tests before antithyroid drugs but not routinely afterwards; monitoring intervals on antithyroid drugs; stop permanently after agranulocytosis.", source: "nice-ng145", locator: "Recommendations 1.2.8, 1.6.1, 1.6.2, 1.6.5, 1.6.6, 1.6.10 to 1.6.17, 1.6.21, 1.6.24 to 1.6.26, 1.7.9, 1.7.10", review: "unreviewed" },
    { id: "EN-THY-020", text: "ECG and bone density assessment; beta-blocker choice and anticoagulation in atrial fibrillation; carbimazole sore throat advice; analgesia and steroids in painful thyroiditis; emergency management of thyroid storm; urgent referral criteria; the approach to subclinical hyperthyroidism. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
