import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hypothyroidism in adults, centred on primary (autoimmune) disease. Teaching draft, not clinically reviewed.
 * Written from general UK teaching. Investigation and management points have not yet been checked against
 * NICE or other UK guidance and are flagged as such.
 */
export const hypothyroidism: TopicPage = {
  slug: "hypothyroidism",
  vignette: {
    text:
      "A 46-year-old teacher has felt exhausted for six months. She has gained 5 kg without eating more, wears a cardigan when colleagues are in short sleeves, and has become constipated. Her periods are heavier than before. Her pulse is 54 beats per minute, her skin is dry and her ankle reflexes are slow to relax. Her mother takes a tablet for her thyroid.",
    question: "Which single blood test would you request first, and what result do you expect?",
    reveal:
      "Primary hypothyroidism, most likely autoimmune thyroiditis. The failing gland makes too little thyroxine, so the pituitary raises thyroid-stimulating hormone (TSH): expect a high TSH with a low free T4. Treatment is levothyroxine once daily, adjusted to bring the TSH into the reference range, and it is usually lifelong.",
  },
  summary: {
    beginner:
      "The thyroid gland in the neck makes a hormone that sets how fast the body runs. When it makes too little, everything slows down: people feel tired, cold and low, put on weight and become constipated. A blood test shows it, and a daily tablet replaces the missing hormone.",
    student:
      "Hypothyroidism is a deficiency of thyroid hormone. Primary disease (the gland itself fails) accounts for almost all cases: in the UK the usual causes are autoimmune (Hashimoto's) thyroiditis, previous thyroid surgery or radioiodine, and medicines such as amiodarone and lithium; worldwide, iodine deficiency. Thyroid-stimulating hormone (TSH) is raised and free thyroxine (free T4) is low. Subclinical hypothyroidism is a raised TSH with a normal free T4. Secondary (pituitary) hypothyroidism is rare: free T4 is low and TSH is low or inappropriately normal. Treat overt disease with levothyroxine, starting low and titrating slowly in older people and those with ischaemic heart disease, and adjust by TSH once it has reached a steady state. Myxoedema coma is the rare, life-threatening extreme.",
    advanced:
      "TSH responds log-linearly to small changes in free T4, which is why it is the most sensitive test of primary thyroid failure, but it misleads when the pituitary is the problem, in non-thyroidal illness and soon after a dose change. Tissue T3 depends on local deiodinase activity, so a normal serum TSH does not guarantee identical thyroid status in every tissue. Assay interference (for example from biotin supplements) and poor adherence explain many discordant results.",
  },
  normal: {
    beginner: "The brain tells the thyroid how hard to work. The thyroid releases hormone, and when there is enough the brain turns the signal down.",
    student:
      "Hypothalamic thyrotropin-releasing hormone (TRH) stimulates pituitary TSH, which drives iodide uptake and synthesis of T4 and some T3 on thyroglobulin. Most active T3 is made in tissues by deiodination of T4. T4 and T3 feed back to suppress TRH and TSH.",
    advanced: "T3 binds nuclear receptors that regulate genes for basal metabolic rate, adrenergic responsiveness, lipid clearance and tissue turnover; T4 has a half-life of about a week, so changes take weeks to equilibrate.",
  },
  keyPoints: [
    "High TSH with low free T4: primary hypothyroidism.",
    "Raised TSH with normal free T4: subclinical hypothyroidism.",
    "Low free T4 with a low or normal TSH: think pituitary, and check cortisol before giving levothyroxine.",
    "Start levothyroxine low and go slowly in older people and ischaemic heart disease.",
    "Levothyroxine requirements rise in pregnancy.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Autoimmune thyroiditis, surgery, radioiodine, drugs, iodine lack",
      why: {
        beginner: "Most often the immune system slowly damages the gland. Sometimes the gland has been removed or treated, or a medicine interferes.",
        student: "Hashimoto's thyroiditis: lymphocytic infiltration with thyroid peroxidase (TPO) antibodies. Also thyroidectomy, radioiodine, neck irradiation, amiodarone, lithium, and iodine deficiency worldwide.",
      },
      claims: ["EN-HYPO-010"],
    },
    {
      id: "lowt4",
      kind: "process",
      label: "Thyroid makes too little T4 and T3",
      from: [{ id: "cause", verb: "destroys or blocks the gland, so", type: "causes" }],
      why: {
        beginner: "The gland cannot keep up, so the level of thyroid hormone in the blood falls.",
        student: "Loss of functioning follicles or blocked hormone synthesis lowers circulating free T4, then T3.",
      },
      claims: ["EN-HYPO-010"],
    },
    {
      id: "tsh",
      kind: "compensation",
      label: "Pituitary raises TSH",
      from: [{ id: "lowt4", verb: "removes negative feedback, so", type: "compensates" }],
      why: {
        beginner: "The brain notices the shortage and shouts louder at the thyroid.",
        student: "Reduced feedback increases TSH. Early on this keeps free T4 in range (subclinical disease); persistent stimulation may enlarge the gland.",
      },
      claims: ["EN-HYPO-010"],
    },
    {
      id: "tfts",
      kind: "lab",
      label: "High TSH, low free T4",
      from: [{ id: "tsh", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "The blood test shows a loud signal from the brain and too little thyroid hormone.",
        student: "TSH rises before free T4 falls below range. TPO antibodies support an autoimmune cause.",
      },
      claims: ["EN-HYPO-010"],
    },
    {
      id: "slow",
      kind: "process",
      label: "Metabolism and tissue turnover slow",
      from: [{ id: "lowt4", verb: "leaves cells understimulated, so", type: "causes" }],
      predict: "Thyroid hormone sets the basal metabolic rate and the heart's sensitivity to adrenaline. What happens to heat production, heart rate and gut movement when it falls?",
      why: {
        beginner: "Every organ runs more slowly and the body makes less heat.",
        student: "Lower basal metabolic rate and adrenergic responsiveness; reduced clearance of LDL cholesterol; glycosaminoglycans accumulate in the dermis and other tissues.",
      },
      claims: ["EN-HYPO-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Tiredness, cold intolerance, weight gain, constipation, low mood",
      from: [{ id: "slow", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Less energy, less heat, a slower bowel and slower thinking.",
        student: "Also menorrhagia, hoarse voice, muscle aches, poor concentration and carpal tunnel symptoms. Onset is gradual and symptoms are non-specific.",
      },
      claims: ["EN-HYPO-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Bradycardia, dry skin, puffy face, slow-relaxing reflexes",
      from: [{ id: "slow", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "A slow pulse, dry coarse skin and hair, a puffy face and sluggish reflexes.",
        student: "Non-pitting oedema (myxoedema) from dermal glycosaminoglycans, thinning of the outer eyebrows, goitre in some, delayed relaxation of tendon reflexes.",
      },
      claims: ["EN-HYPO-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Raised cholesterol, macrocytosis, low sodium",
      from: [{ id: "slow", verb: "also shows as", type: "reveals" }],
      why: "Reduced LDL clearance raises cholesterol; a mild macrocytic or normocytic anaemia, raised creatine kinase and hyponatraemia can occur. These improve with replacement.",
      claims: ["EN-HYPO-010"],
    },
    {
      id: "coma",
      kind: "complication",
      label: "Myxoedema coma",
      from: [{ id: "slow", verb: "if severe and untreated, with an added stress, leads to", type: "risk" }],
      why: {
        beginner: "Very rarely the body slows so much that the person becomes cold, drowsy and dangerously unwell.",
        student: "Hypothermia, bradycardia, hypoventilation, hyponatraemia and reduced consciousness, usually precipitated by infection, cold, sedatives or stopping treatment. High mortality.",
      },
      claims: ["EN-HYPO-010"],
    },
  ],
  mindMap: [
    { label: "Primary causes", items: ["Autoimmune (Hashimoto's) thyroiditis", "Thyroidectomy", "Radioiodine", "Amiodarone", "Lithium", "Iodine deficiency", "Postpartum thyroiditis"] },
    { label: "Secondary causes", items: ["Pituitary tumour", "Pituitary surgery or radiotherapy", "Sheehan's syndrome"] },
    { label: "Features", items: ["Tiredness", "Cold intolerance", "Weight gain", "Constipation", "Menorrhagia", "Bradycardia", "Dry skin"] },
    { label: "Tests", items: ["TSH", "Free T4", "TPO antibodies", "Lipids", "Full blood count"] },
    { label: "Treatment", items: ["Levothyroxine", "Recheck TSH at steady state", "Dose rise in pregnancy", "Separate from iron and calcium"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and lethargy", node: "symptoms", presents: ["fatigue"] },
      { text: "Weight gain despite a poor appetite", node: "symptoms", presents: ["weight-gain"] },
      { text: "Cold intolerance", node: "symptoms" },
      { text: "Constipation", node: "symptoms", presents: ["constipation-presentation"] },
      { text: "Low mood and slowed thinking", node: "symptoms", presents: ["altered-mood", "memory-loss"] },
      { text: "Heavy periods", node: "symptoms", presents: ["abnormal-vaginal-bleeding"] },
    ],
    signs: [
      { text: "Bradycardia", node: "signs" },
      { text: "Dry skin, coarse hair and hair loss", node: "signs", presents: ["hair-loss"] },
      { text: "Puffy face and non-pitting oedema", node: "signs", presents: ["facial-periorbital-swelling"] },
      { text: "Slow-relaxing tendon reflexes", node: "signs" },
      { text: "Goitre in some", node: "tsh", presents: ["neck-lump"] },
    ],
    labs: [
      { text: "Raised TSH with low free T4", node: "tfts", claims: ["EN-HYPO-020"] },
      { text: "Raised cholesterol", node: "bloods" },
      { text: "Mild anaemia, sometimes macrocytic", node: "bloods", presents: ["anaemia-presentation"] },
      { text: "Hyponatraemia in severe disease", node: "bloods", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "TSH",
        shows: {
          beginner: "The brain's signal to the thyroid. It is high when the gland is failing.",
          student: "The first test when primary thyroid disease is suspected. If raised, measure free T4. If pituitary disease is suspected, request TSH and free T4 together.",
        },
        node: "tfts",
        claims: ["EN-HYPO-001"],
      },
      { test: "Free T4", shows: "Low in overt hypothyroidism; normal with a raised TSH in subclinical disease.", node: "tfts", claims: ["EN-HYPO-001"] },
    ],
    confirmatory: [
      { test: "Thyroid peroxidase (TPO) antibodies", shows: "Support an autoimmune cause and predict progression of subclinical disease to overt disease. In adults, consider measuring once when TSH is raised, and do not repeat.", node: "cause", claims: ["EN-HYPO-001", "EN-HYPO-020"] },
      { test: "Repeat TSH and free T4 after an interval when subclinical", shows: "A raised TSH can be transient, so treatment decisions rest on 2 results 3 months apart. Do not test during an acute illness unless thyroid disease may be the cause, and ask about biotin supplements, which distort results.", node: "tsh", claims: ["EN-HYPO-001"] },
    ],
    definitive: [
      { test: "Pituitary assessment when free T4 is low with a low or normal TSH", shows: "9 am cortisol, other pituitary hormones and pituitary MRI look for secondary hypothyroidism.", node: "lowt4", claims: ["EN-HYPO-020"] },
      { test: "Lipids and full blood count", shows: "Raised cholesterol and anaemia that should improve with replacement.", node: "bloods", claims: ["EN-HYPO-010"] },
    ],
  },
  management: {
    immediate: [
      {
        action: "Suspected myxoedema coma: emergency admission to a monitored bed, airway and ventilatory support, slow passive rewarming, cautious fluids, treat the precipitant",
        detail: "Thyroid hormone is given intravenously under specialist guidance, with intravenous hydrocortisone until adrenal insufficiency has been excluded.",
        claims: ["EN-HYPO-020"],
      },
    ],
    firstLine: [
      { action: "Levothyroxine as first line for primary hypothyroidism (liothyronine not routinely; natural thyroid extract not offered), once daily taken on an empty stomach at the same time each day", claims: ["EN-HYPO-001", "EN-HYPO-020"] },
      { action: "Under 65 with no cardiovascular disease, consider starting at 1.6 micrograms/kg/day (to the nearest 25 micrograms); at 65 or over, or with cardiovascular disease, start at 25 to 50 micrograms a day and titrate", detail: "Restoring metabolic rate raises myocardial oxygen demand and can provoke angina or arrhythmia.", claims: ["EN-HYPO-001"] },
    ],
    definitive: [
      { action: "Aim for TSH within the reference range without suppressing it: check TSH every 3 months until stable (2 similar results 3 months apart), then yearly. A very high starting TSH can take up to 6 months to normalise", claims: ["EN-HYPO-001"] },
      { action: "Subclinical hypothyroidism: consider levothyroxine if TSH is 10 mU/L or higher on 2 occasions 3 months apart; under 65 with symptoms and a lower raised TSH, consider a 6-month trial; untreated, recheck TSH and free T4 yearly if there are features of thyroid disease, otherwise every 2 to 3 years", claims: ["EN-HYPO-001"] },
    ],
    escalation: [
      { action: "Pregnancy or planning pregnancy: levothyroxine requirements rise early, so arrange prompt dose review and specialist advice", claims: ["EN-HYPO-020"] },
      { action: "TSH stays high on a full dose: check adherence, timing, interacting medicines (iron, calcium, proton pump inhibitors) and malabsorption such as coeliac disease before increasing further", claims: ["EN-HYPO-020"] },
      { action: "Refer suspected secondary hypothyroidism to endocrinology; replace cortisol before thyroid hormone", claims: ["EN-HYPO-020"] },
    ],
  },
  reasoning: [
    { answer: "TSH drives the thyroid to make T4 and T3, which set metabolic rate and feed back on the pituitary." },
    { answer: "The gland fails, usually from autoimmune destruction, and thyroid hormone falls despite a rising TSH." },
    { answer: "Metabolism slows in every organ; cholesterol rises, the heart slows and tissues accumulate glycosaminoglycans." },
    { answer: "Gradual tiredness, cold intolerance, weight gain, constipation and low mood, with bradycardia, dry skin and slow-relaxing reflexes." },
    { answer: "Depression, anaemia, sleep apnoea, chronic kidney disease, menopause, and non-thyroidal illness affecting the tests." },
    { answer: "Hypothermia, drowsiness and bradycardia suggest myxoedema coma; low free T4 without a high TSH suggests pituitary disease with possible cortisol deficiency." },
    { answer: "Replace the missing hormone with levothyroxine and titrate to TSH, slowly where the heart is at risk." },
    { answer: "Age and heart disease lower the starting dose; pregnancy raises requirements; pituitary disease means titrating to free T4, not TSH." },
  ],
  twist: {
    change: "The same woman's results come back with a low free T4 but a TSH in the lower half of the reference range, and she mentions headaches and that her periods stopped a year ago.",
    consequence: "A TSH that fails to rise points to pituitary disease. Check a 9 am cortisol and the other pituitary hormones and arrange pituitary imaging. Giving levothyroxine before replacing a cortisol deficiency can precipitate an adrenal crisis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why TSH is high in primary hypothyroidism and why it is the most sensitive test for it.",
      prompt: "Think about feedback and the size of the pituitary's response.",
      keyPoints: ["Failing gland lowers free T4", "Less negative feedback on hypothalamus and pituitary", "TSH rises steeply for a small fall in T4", "TSH is abnormal before free T4 leaves its reference range"],
      model: "When the gland fails, free T4 falls and its negative feedback on the pituitary weakens, so TSH secretion increases. The pituitary amplifies small changes in free T4 into large changes in TSH, so TSH becomes abnormal while free T4 is still within its range, which is what subclinical hypothyroidism is.",
      rule: "Small fall in T4, large rise in TSH.",
    },
    q2: {
      kind: "recognition",
      stem: "An 82-year-old woman is found drowsy at home in winter. Her temperature is 32 degrees Celsius, pulse 42 beats per minute and respiratory rate 8 per minute. Her face is puffy and there is an old collar scar on her neck. Her sodium is low.",
      prompt: "What is the likely diagnosis and why is it dangerous?",
      keyPoints: ["Previous thyroid surgery", "Hypothermia and bradycardia", "Hypoventilation and reduced consciousness", "Needs emergency thyroid hormone and steroid cover"],
      model: "Myxoedema coma: profound, decompensated hypothyroidism after thyroidectomy, probably precipitated by cold or infection. It causes hypothermia, bradycardia, hypoventilation and coma and needs emergency supportive care, thyroid hormone and hydrocortisone.",
      answerLabel: "Myxoedema coma",
      rule: "Cold, slow and drowsy with a neck scar: think thyroid.",
    },
    q3: {
      kind: "investigation",
      stem: "A 38-year-old woman has six months of tiredness, weight gain and constipation. Examination shows dry skin and a pulse of 58 beats per minute.",
      lead: "Which is the most appropriate first investigation?",
      options: [
        { text: "Thyroid-stimulating hormone (TSH)", why: "Correct. The most sensitive first test for primary thyroid disease; free T4 is added if it is abnormal." },
        { text: "Thyroid ultrasound", why: "Imaging does not assess function and is not needed to diagnose hypothyroidism.", errorType: "sequencing" },
        { text: "Free T3", why: "T3 is preserved until late in hypothyroidism and is not a useful first test.", errorType: "knowledge" },
        { text: "Thyroid peroxidase antibodies", why: "They indicate the cause, not whether the gland is underactive.", errorType: "sequencing" },
        { text: "Radioisotope uptake scan", why: "Used to find the cause of thyrotoxicosis, not hypothyroidism.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Function first: TSH, then free T4 if the TSH is abnormal. Antibodies help with cause and prognosis afterwards.",
      rule: "Suspected primary thyroid disease: TSH first.",
    },
    q4: {
      kind: "management",
      stem: "A 79-year-old man with stable angina has a TSH well above the reference range and a low free T4 on two occasions.",
      lead: "Which is the most appropriate treatment plan?",
      options: [
        { text: "Low-dose levothyroxine, increased gradually with TSH monitoring", why: "Correct. Restoring metabolic rate too quickly raises myocardial oxygen demand." },
        { text: "Full weight-based levothyroxine dose from the start", why: "Appropriate for younger adults without heart disease; here it risks angina and arrhythmia.", errorType: "application" },
        { text: "Liothyronine (T3) instead of levothyroxine", why: "Not standard first-line replacement; its rapid action is harder on the heart.", errorType: "knowledge" },
        { text: "No treatment because of his angina", why: "Overt hypothyroidism should be treated; it also worsens lipids and cardiac function.", errorType: "application" },
        { text: "Carbimazole", why: "An antithyroid drug used for hyperthyroidism.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "In older people and those with ischaemic heart disease the principle is to start low and go slow.",
      rule: "Old or ischaemic heart: start low, go slow.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 50-year-old man is tired and cold. Free T4 is low and TSH is within the reference range. He has lost body hair and has low libido.",
      lead: "Which is the most likely explanation?",
      options: [
        { text: "Secondary hypothyroidism from pituitary disease", why: "Correct. A TSH that is not raised despite a low free T4 is inappropriate; other pituitary axes are also affected." },
        { text: "Primary autoimmune hypothyroidism", why: "TSH would be clearly raised.", errorType: "discrimination" },
        { text: "Subclinical hypothyroidism", why: "That is a raised TSH with a normal free T4, the opposite pattern.", errorType: "reading" },
        { text: "Graves' disease", why: "Causes a suppressed TSH with a raised free T4.", errorType: "mechanism" },
        { text: "Poor adherence to levothyroxine", why: "He is not on treatment, and missed doses give a raised TSH.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A 'normal' TSH is abnormal when free T4 is low. Look for other pituitary hormone deficiencies, and check cortisol before starting levothyroxine.",
      rule: "Low T4 without a high TSH: look at the pituitary.",
    },
  },
  levels: {
    "Autoimmune thyroiditis, surgery, radioiodine, drugs, iodine lack": { beginner: "The thyroid is damaged, removed or blocked" },
    "Thyroid makes too little T4 and T3": { beginner: "Too little thyroid hormone is made" },
    "Pituitary raises TSH": { beginner: "The brain signals the thyroid harder" },
    "High TSH, low free T4": { beginner: "Blood test: loud signal, little hormone" },
    "Metabolism and tissue turnover slow": { beginner: "The whole body slows down" },
    "Tiredness, cold intolerance, weight gain, constipation, low mood": { beginner: "Tired, cold, heavier, constipated, low" },
    "Bradycardia, dry skin, puffy face, slow-relaxing reflexes": { beginner: "Slow pulse, dry skin, puffy face" },
    "Raised cholesterol, macrocytosis, low sodium": { beginner: "Other blood tests drift too" },
    "Myxoedema coma": { beginner: "Rarely, a dangerous cold, drowsy state" },
  },
  enquiry: {
    opening: "A normal TSH is the target of treatment, yet some people who reach it say they still do not feel well.",
    questions: [
      {
        question: "Why do some people on levothyroxine with a TSH in range still have symptoms?",
        status: "debated",
        answer: {
          beginner: "The tablet replaces one thyroid hormone and the body has to convert it into the active form. Whether that conversion falls short in some people, or whether the symptoms have another cause, is not agreed.",
          student: "Levothyroxine alone relies on tissue deiodinases to produce T3. Possible explanations for persistent symptoms include a relatively low T3 on T4-only replacement, variation in deiodinase activity, another autoimmune or unrelated condition, and the non-specific nature of the symptoms. Trials of adding liothyronine have not shown a consistent benefit.",
          advanced: "Serum TSH reflects pituitary thyroid status, which is set by a different deiodinase balance from that of peripheral tissues, so euthyroid pituitary feedback need not mean identical tissue T3 everywhere. Whether this is clinically meaningful, and for whom, remains unsettled; trial populations were not selected for persistent symptoms or genotype.",
        },
        discriminate: "Would people selected for persistent symptoms and a low T3 to T4 ratio respond to combination treatment where unselected groups did not?",
        limits: "Symptoms are common in the general population, placebo responses are large, and long-term safety of combination treatment is less well described.",
        claims: ["EN-HYPO-010"],
      },
    ],
  },
  sources: [S.ng145, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-HYPO-010", text: "The hypothalamic-pituitary-thyroid axis and feedback; causes of primary and secondary hypothyroidism; effects of thyroid hormone deficiency on metabolic rate, heart, gut, skin, lipids and blood count; clinical features; myxoedema coma; deiodination of T4 to T3 and the debate about persistent symptoms on levothyroxine. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-HYPO-001", text: "TSH alone first when pituitary disease is not suspected, with free T4 on the same sample if raised; TSH and free T4 together if pituitary disease is suspected; no testing in acute illness; biotin interference; TPO antibodies once; levothyroxine first line with starting doses by age and cardiovascular disease; TSH targets and monitoring intervals; thresholds and monitoring for subclinical hypothyroidism.", source: "nice-ng145", locator: "Recommendations 1.2.6, 1.2.8, 1.2.9, 1.2.11, 1.3.1, 1.3.3 to 1.3.7, 1.4.1 to 1.4.3, 1.5.3, 1.5.4, 1.5.7", review: "unreviewed" },
    { id: "EN-HYPO-020", text: "Pituitary assessment in secondary hypothyroidism and replacing cortisol first; dose review in pregnancy; causes of a persistently high TSH on a full dose. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
