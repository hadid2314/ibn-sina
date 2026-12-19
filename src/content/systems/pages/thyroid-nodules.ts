import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Thyroid nodules: causes and assessment. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against NICE.
 * Thyroid cancer and thyrotoxicosis have their own pages.
 */
export const thyroidNodules: TopicPage = {
  slug: "thyroid-nodules",
  vignette: {
    text:
      "A 52-year-old woman had a CT scan of her chest after a fall, and the report mentions a 1.8 cm nodule in the left lobe of the thyroid. She had not noticed anything. She feels well, her weight is steady and her voice is normal. She has never had radiotherapy and there is no family history of thyroid disease. A smooth, mobile lump can just be felt to the left of the trachea and it moves when she swallows. There are no enlarged neck nodes. Her pulse is 72 per minute and regular.",
    question: "How common is a finding like this, and what is the order of tests that decides whether it matters?",
    reveal:
      "A thyroid nodule found by chance. Nodules are very common, especially in women and with increasing age, and the great majority are benign. The first test is thyroid-stimulating hormone. If it is low, the nodule may be overactive and is very unlikely to be cancer. If it is normal or high, an ultrasound scan grades the nodule, and only those with suspicious features need a needle sample. With no red flags, she can be assessed along this routine pathway.",
  },
  summary: {
    beginner:
      "A thyroid nodule is a lump within the thyroid gland in the neck. They are very common and nearly all are harmless. A few make too much thyroid hormone and a small number are cancers. A blood test, an ultrasound scan and sometimes a needle sample sort out which is which. Most need no treatment.",
    student:
      "A thyroid nodule is a discrete lesion within the gland, palpable or found on imaging. Causes: colloid (hyperplastic) nodule, dominant nodule of a multinodular goitre, simple or haemorrhagic cyst, follicular adenoma, thyroiditis, and carcinoma in a minority (commonly quoted as about 5%). Assessment: history for red flags, thyroid-stimulating hormone (TSH), then ultrasound graded U1 to U5; fine-needle aspiration cytology (FNAC, graded Thy1 to Thy5) for suspicious nodules. A suppressed TSH suggests an autonomous (toxic) nodule, shown as a 'hot' nodule on radionuclide scanning, which is rarely malignant. Benign nodules are left alone unless they cause compression, thyrotoxicosis or cosmetic concern. Red flags: rapid growth, hard fixed mass, hoarseness, stridor, cervical lymphadenopathy, childhood neck irradiation, family history of thyroid cancer.",
    advanced:
      "Nodule formation reflects the heterogeneity of follicular cells: clones with a higher intrinsic growth rate expand under any chronic stimulus, producing hyperplastic nodules, while somatic mutations that activate the TSH receptor or its G protein produce autonomous adenomas. The clinical problem is that prevalence on ultrasound is far higher than the prevalence of clinically important cancer, so every extra test risks overdiagnosis. Cytology cannot distinguish follicular adenoma from carcinoma, which leaves an indeterminate group that still needs diagnostic surgery.",
  },
  normal: {
    beginner: "The thyroid sits in front of the windpipe and makes hormones that control how fast the body works. The brain's pituitary gland sends a signal called TSH to tell it how much to make.",
    student:
      "Follicles of epithelial cells surround colloid, a store of thyroglobulin. TSH stimulates iodide uptake, hormone synthesis and release, and follicular cell growth. Thyroxine (T4) and triiodothyronine (T3) feed back to suppress TSH. Normal thyroid tissue is uniform on ultrasound.",
    advanced: "Because TSH drives growth as well as function, any long-term rise in TSH drive (for example iodine deficiency) enlarges the gland, and uneven responsiveness between follicles makes that enlargement nodular.",
  },
  keyPoints: [
    "Thyroid nodules are very common and most are benign.",
    "First test: TSH. Low TSH suggests a functioning nodule, which is rarely cancer.",
    "Ultrasound decides which nodules need fine-needle aspiration.",
    "Cytology cannot separate follicular adenoma from carcinoma: indeterminate results need diagnostic surgery.",
    "Stridor is an emergency; rapid growth, hoarseness, a hard fixed mass or neck nodes need urgent referral.",
  ],
  mechanism: [
    {
      id: "stimulus",
      kind: "trigger",
      label: "Age, female sex, iodine deficiency, radiation or a somatic mutation",
      why: {
        beginner: "Nodules become commoner with age and in women. Too little iodine in the diet and past radiation to the neck add to the risk.",
        student: "Chronic growth stimulation (iodine deficiency raising TSH drive), ionising radiation, and acquired mutations in follicular cells. Often no cause is identified.",
      },
      claims: ["ENT-TN-010"],
    },
    {
      id: "growth",
      kind: "process",
      label: "Uneven growth of follicular cell clones",
      from: [{ id: "stimulus", verb: "acts on cells that differ in growth rate, causing", type: "causes" }],
      why: {
        beginner: "Some groups of thyroid cells grow faster than their neighbours.",
        student: "Follicular cells are heterogeneous in their growth response; faster clones expand focally. A single mutated cell gives a monoclonal adenoma.",
      },
      claims: ["ENT-TN-010"],
    },
    {
      id: "nodule",
      kind: "process",
      label: "A discrete nodule forms: colloid nodule, cyst or adenoma",
      from: [{ id: "growth", verb: "produces", type: "causes" }],
      predict: "Most nodules make the same amount of hormone as normal tissue, or less. What will the TSH usually be?",
      why: {
        beginner: "The faster-growing patch becomes a lump. It may be solid, filled with fluid or a mixture.",
        student: "Hyperplastic colloid nodules, cysts from degeneration or haemorrhage, and encapsulated follicular adenomas. Most do not function autonomously, so thyroid function is normal.",
      },
      claims: ["ENT-TN-010"],
    },
    {
      id: "lump",
      kind: "sign",
      label: "Neck lump that moves on swallowing, or an incidental finding",
      from: [{ id: "nodule", verb: "is found as", type: "causes" }],
      why: {
        beginner: "The lump rises with swallowing because the thyroid is fixed to the windpipe. Many are too small to feel and are found on scans.",
        student: "The gland lies within pretracheal fascia attached to the larynx. Ultrasound detects nodules in a large proportion of adults; only a minority are palpable.",
      },
      claims: ["ENT-TN-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Usually normal TSH; ultrasound and cytology grade the risk",
      from: [{ id: "nodule", verb: "is characterised by", type: "reveals" }],
      why: {
        beginner: "The blood test is usually normal. The scan and, if needed, a needle sample show whether the lump looks harmless.",
        student: "Benign ultrasound features: spongiform or purely cystic, isoechoic with a halo. Suspicious: solid hypoechoic, irregular margin, microcalcification, taller than wide. Cytology grades Thy1 to Thy5.",
      },
      claims: ["ENT-TN-020"],
    },
    {
      id: "toxic",
      kind: "lab",
      label: "Autonomous nodule: suppressed TSH, 'hot' on radionuclide scan",
      from: [{ id: "growth", verb: "with an activating TSH receptor mutation becomes", type: "causes" }],
      why: {
        beginner: "A few nodules ignore the brain's signal and make hormone on their own. The signal (TSH) then falls, and the nodule lights up on a special scan.",
        student: "Activating mutations of the TSH receptor or Gs alpha cause TSH-independent growth and secretion. Feedback suppresses TSH and the rest of the gland; the nodule concentrates tracer. Hot nodules are rarely malignant.",
      },
      claims: ["ENT-TN-010"],
    },
    {
      id: "compression",
      kind: "symptom",
      label: "Pressure symptoms: difficulty swallowing, breathlessness lying flat",
      from: [{ id: "nodule", verb: "if large or retrosternal causes", type: "causes" }],
      why: {
        beginner: "A big lump can press on the gullet or windpipe.",
        student: "Tracheal deviation and narrowing, oesophageal compression, and with retrosternal extension obstruction of the thoracic inlet (facial congestion on raising the arms, Pemberton's sign).",
      },
      claims: ["ENT-TN-010"],
    },
    {
      id: "bleed",
      kind: "complication",
      label: "Haemorrhage into a nodule: sudden painful swelling",
      from: [{ id: "nodule", verb: "can bleed internally, causing", type: "risk" }],
      why: "Fragile vessels in a degenerating nodule bleed, giving sudden pain and enlargement that usually settles; rarely it compromises the airway.",
      claims: ["ENT-TN-010"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Malignancy in a minority",
      from: [{ id: "growth", verb: "with further mutations may become", type: "risk" }],
      why: {
        beginner: "A small number of nodules are cancers. The tests are designed to find these without operating on everyone.",
        student: "Around one in twenty nodules is malignant, most often papillary carcinoma. Risk rises with childhood irradiation, family history, extremes of age, male sex and suspicious ultrasound features.",
      },
      claims: ["ENT-TN-010"],
    },
  ],
  mindMap: [
    { label: "Benign causes", items: ["Colloid nodule", "Multinodular goitre", "Simple cyst", "Haemorrhagic cyst", "Follicular adenoma", "Hashimoto's thyroiditis"] },
    { label: "Malignant causes", items: ["Papillary carcinoma", "Follicular carcinoma", "Medullary carcinoma", "Anaplastic carcinoma", "Lymphoma", "Metastasis"] },
    { label: "Red flags", items: ["Rapid growth", "Hard, fixed", "Hoarseness", "Stridor", "Cervical nodes", "Childhood neck irradiation", "Family history of thyroid cancer"] },
    { label: "Pathway", items: ["History and examination", "TSH", "Radionuclide scan if TSH low", "Ultrasound (U grade)", "Fine-needle aspiration (Thy grade)", "Diagnostic hemithyroidectomy if indeterminate"] },
    { label: "Management of benign nodules", items: ["Reassure", "Follow up by ultrasound if advised", "Aspirate cysts", "Radioiodine or surgery for toxic nodule", "Surgery for compression"] },
  ],
  presentation: {
    symptoms: [
      { text: "Lump in the front of the neck, often painless", node: "lump", presents: ["neck-lump"] },
      { text: "No symptoms: found on imaging for another reason", node: "lump", presents: ["incidental-findings"] },
      { text: "Difficulty swallowing or a feeling of pressure", node: "compression", presents: ["swallowing-problems"] },
      { text: "Breathlessness on lying flat or noisy breathing", node: "compression", presents: ["breathlessness", "stridor"] },
      { text: "Weight loss, palpitations, tremor, heat intolerance with a toxic nodule", node: "toxic", presents: ["palpitations", "weight-loss", "tremor"] },
      { text: "Sudden pain and swelling in a known nodule", node: "bleed" },
      { text: "Hoarseness", node: "cancer", presents: ["hoarseness-and-voice-change"] },
    ],
    signs: [
      { text: "Discrete swelling in a thyroid lobe that moves on swallowing but not on tongue protrusion", node: "lump" },
      { text: "Tracheal deviation; unable to feel below the gland (retrosternal extension)", node: "compression" },
      { text: "Tachycardia, atrial fibrillation, fine tremor without eye signs of Graves' disease", node: "toxic" },
      { text: "Hard or fixed nodule, cervical lymphadenopathy", node: "cancer", presents: ["lymphadenopathy"] },
    ],
    labs: [
      { text: "Normal TSH in most", node: "tests" },
      { text: "Suppressed TSH with raised free T4 or T3 in a toxic nodule", node: "toxic" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Thyroid-stimulating hormone (with free T4 and T3 if abnormal)",
        shows: {
          beginner: "Shows whether the gland is working normally, too much or too little.",
          student: "Normal in most. Low TSH suggests an autonomous nodule or toxic multinodular goitre; raised TSH suggests Hashimoto's thyroiditis.",
        },
        node: "tests",
        claims: ["ENT-TN-020"],
      },
      { test: "Neck ultrasound", shows: "Confirms the nodule is thyroid, measures it, shows whether it is solitary, and grades it U1 (normal), U2 (benign), U3 (indeterminate), U4 (suspicious) or U5 (malignant). Examines the neck nodes.", node: "tests", claims: ["ENT-TN-001"] },
    ],
    confirmatory: [
      { test: "Ultrasound-guided fine-needle aspiration cytology for U3 to U5 nodules", shows: "Thy1 non-diagnostic (repeat), Thy2 benign, Thy3 follicular lesion or atypia, Thy4 suspicious, Thy5 malignant.", node: "tests", claims: ["ENT-TN-001", "ENT-TN-020"] },
      { test: "Radionuclide (technetium or iodine) uptake scan when TSH is suppressed", shows: "A hot nodule with suppression of the rest of the gland: autonomous adenoma. Fine-needle aspiration is not usually needed.", node: "toxic", claims: ["ENT-TN-020"] },
    ],
    definitive: [
      { test: "Diagnostic hemithyroidectomy for indeterminate cytology (Thy3)", shows: "Histology of the whole nodule and capsule separates follicular adenoma from carcinoma.", node: "cancer", claims: ["ENT-TN-020"] },
      { test: "CT of the neck and chest and flow-volume loop for large or retrosternal goitre", shows: "Degree of tracheal compression and extension into the chest.", node: "compression", claims: ["ENT-TN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stridor with a thyroid mass: emergency ENT and anaesthetic assessment", claims: ["ENT-TN-020"] },
      { action: "Unexplained thyroid lump: consider a suspected cancer pathway referral (more pressing with rapid growth, hoarseness, a hard fixed mass or neck nodes)", claims: ["ENT-TN-002"] },
    ],
    firstLine: [
      { action: "No red flags: check TSH and arrange neck ultrasound; refer according to the result", claims: ["ENT-TN-020"] },
      { action: "Benign on ultrasound (U2) or cytology (Thy2) and no symptoms: reassure and discharge, or follow up if the team advises; ask the person to return if it grows or new symptoms develop", claims: ["ENT-TN-020"] },
      { action: "Simple cyst causing symptoms: aspiration, accepting that it may refill", claims: ["ENT-TN-020"] },
    ],
    definitive: [
      { action: "Toxic nodule: control symptoms with a beta-blocker and an antithyroid medicine, then definitive treatment with radioactive iodine or surgery", claims: ["ENT-TN-020"] },
      { action: "Compressive symptoms or cosmetic concern: thyroid lobectomy or thyroidectomy", claims: ["ENT-TN-020"] },
      { action: "Thy3: diagnostic hemithyroidectomy. Thy4 or Thy5: thyroid cancer multidisciplinary team", claims: ["ENT-TN-001", "ENT-TN-020"] },
    ],
    escalation: [
      { action: "Confirmed malignancy: completion or total thyroidectomy and further treatment as planned by the cancer team", claims: ["ENT-TN-020"] },
      { action: "A previously benign nodule that grows or develops suspicious features: repeat ultrasound and cytology", claims: ["ENT-TN-020"] },
    ],
  },
  reasoning: [
    { answer: "TSH drives uniform growth and hormone production across the thyroid follicles, with feedback from T4 and T3." },
    { answer: "Some follicular cell clones grow faster than others, forming a nodule; a mutation may make a nodule autonomous or, rarely, malignant." },
    { answer: "Most nodules do nothing. A few cause pressure, bleed, produce thyrotoxicosis or are cancers." },
    { answer: "A lump in the neck that moves on swallowing, or a chance finding on imaging, in a person who is usually euthyroid." },
    { answer: "Colloid nodule, cyst, adenoma, multinodular goitre, thyroiditis, carcinoma; outside the thyroid: thyroglossal cyst, lymph node, branchial cyst." },
    { answer: "Stridor; rapid growth, hoarseness, hard fixed mass, cervical lymphadenopathy, childhood irradiation or family history of thyroid cancer." },
    { answer: "Use TSH to find functioning nodules, ultrasound to grade the rest and cytology to sample only suspicious ones, so that most people avoid surgery." },
    { answer: "A low TSH changes the next test to an uptake scan; suspicious ultrasound or cytology moves to surgery; compression or thyrotoxicosis justifies treating a benign nodule." },
  ],
  twist: {
    change: "The same woman's TSH comes back suppressed, with a raised free T3, and she admits to palpitations.",
    consequence: "The nodule is probably autonomous. The next test becomes a radionuclide uptake scan rather than fine-needle aspiration, because a hot nodule is rarely malignant. Treatment is of the thyrotoxicosis: symptom control, then radioactive iodine or surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a single toxic adenoma causes a suppressed TSH and why the rest of the gland takes up little tracer on a scan.",
      prompt: "What controls the normal tissue, and what controls the nodule?",
      keyPoints: ["Activating mutation makes the nodule grow and secrete without TSH", "Excess T4 and T3 feed back on the pituitary", "TSH falls", "Normal tissue, which depends on TSH, becomes inactive and takes up little tracer"],
      model: "A mutation in the TSH receptor pathway makes the nodule behave as if TSH were always present, so it secretes thyroid hormone autonomously. The raised hormone suppresses pituitary TSH. The surrounding normal follicles still depend on TSH, so they switch off and take up little iodine or technetium, while the nodule appears hot.",
      rule: "Hot nodule, cold gland, low TSH.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old has a smooth 1.5 cm midline lump just below the hyoid bone. It moves up when she swallows and also when she sticks out her tongue. Thyroid function is normal.",
      prompt: "What is the likely diagnosis and how does it differ from a thyroid nodule?",
      keyPoints: ["Midline", "Child", "Moves on tongue protrusion", "Thyroglossal cyst", "A thyroid nodule moves on swallowing only and is usually lateral"],
      model: "A thyroglossal cyst, a remnant of the tract along which the thyroid descended from the base of the tongue. Its attachment to the hyoid and tongue base makes it rise on tongue protrusion. A thyroid nodule lies within a lobe, usually off the midline, and moves only on swallowing. Ultrasound confirms the cyst and that a normal thyroid is present.",
      answerLabel: "Thyroglossal cyst",
      rule: "Moves with the tongue: thyroglossal cyst.",
    },
    q3: {
      kind: "investigation",
      stem: "A 45-year-old woman has a 2 cm palpable thyroid nodule and no red flags. She is clinically euthyroid.",
      lead: "What is the most appropriate first investigation?",
      options: [
        { text: "Thyroid-stimulating hormone", why: "Correct. The result decides whether an uptake scan or ultrasound-led cytology comes next." },
        { text: "Fine-needle aspiration without imaging", why: "Aspiration follows TSH and ultrasound and is best ultrasound guided.", errorType: "sequencing" },
        { text: "CT of the neck", why: "Used for retrosternal extension or staging, not for first assessment.", errorType: "knowledge" },
        { text: "Serum thyroglobulin", why: "Raised in many benign conditions; used only for follow-up after cancer treatment.", errorType: "knowledge" },
        { text: "Serum calcitonin in everyone", why: "Reserved for suspected medullary cancer.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "TSH comes first. A low result points to a functioning nodule and a different pathway.",
      rule: "Thyroid lump: TSH first.",
    },
    q4: {
      kind: "management",
      stem: "A 38-year-old woman's 2 cm nodule is graded U3 on ultrasound. Fine-needle aspiration is reported as Thy3 (follicular lesion). TSH is normal.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Diagnostic hemithyroidectomy", why: "Correct. Only histology can show the capsular or vascular invasion that defines follicular carcinoma." },
        { text: "Reassure and discharge", why: "An indeterminate result does not exclude cancer.", errorType: "application" },
        { text: "Radioactive iodine", why: "Treats thyrotoxicosis or follows surgery for cancer; it is not a diagnostic step.", errorType: "sequencing" },
        { text: "Levothyroxine to shrink the nodule", why: "TSH suppression is not used to treat benign or indeterminate nodules.", errorType: "knowledge" },
        { text: "Radionuclide uptake scan", why: "Useful when TSH is suppressed, which it is not.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Follicular adenoma and carcinoma look alike on cytology. The lobe is removed to make the diagnosis.",
      rule: "Thy3: take the lobe out to find out.",
    },
    q5: {
      kind: "discrimination",
      stem: "Five people each have a solitary thyroid nodule.",
      lead: "Which nodule is least likely to be malignant?",
      options: [
        { text: "A nodule in a woman with a suppressed TSH that is hot on radionuclide scanning", why: "Correct. Autonomously functioning nodules are rarely malignant." },
        { text: "A solid hypoechoic nodule with microcalcification", why: "These are suspicious ultrasound features.", errorType: "knowledge" },
        { text: "A nodule in a man who had neck radiotherapy as a child", why: "Childhood irradiation is a strong risk factor.", errorType: "knowledge" },
        { text: "A firm nodule with an enlarged node on the same side", why: "Nodal enlargement suggests papillary cancer.", errorType: "discrimination" },
        { text: "A nodule with new hoarseness", why: "Suggests recurrent laryngeal nerve involvement.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Function argues against cancer; suspicious ultrasound features, irradiation, nodes and nerve involvement argue for it.",
      rule: "Hot nodules are rarely cancer.",
    },
  },
  levels: {
    "Age, female sex, iodine deficiency, radiation or a somatic mutation": { beginner: "Age, being female, low iodine or past radiation" },
    "Uneven growth of follicular cell clones": { beginner: "Some thyroid cells grow faster than others" },
    "A discrete nodule forms: colloid nodule, cyst or adenoma": { beginner: "A lump forms in the gland" },
    "Neck lump that moves on swallowing, or an incidental finding": { beginner: "A lump felt in the neck or seen on a scan" },
    "Usually normal TSH; ultrasound and cytology grade the risk": { beginner: "Blood test usually normal; scan and needle sample check the lump" },
    "Autonomous nodule: suppressed TSH, 'hot' on radionuclide scan": { beginner: "A few lumps make too much hormone" },
    "Pressure symptoms: difficulty swallowing, breathlessness lying flat": { beginner: "A big lump can press on the gullet or windpipe" },
    "Haemorrhage into a nodule: sudden painful swelling": { beginner: "A lump can bleed inside and suddenly swell" },
    "Malignancy in a minority": { beginner: "A small number are cancers" },
  },
  enquiry: {
    opening: "Scan enough adult necks and a large share will show a thyroid nodule, yet thyroid cancer remains uncommon.",
    questions: [
      {
        question: "If nodules are so common and cancer so rare, how hard should we look at a nodule found by chance?",
        status: "debated",
        answer: {
          beginner: "Looking closely at every small lump finds a few cancers but also worries many people and leads to operations that were not needed. Doctors try to test only the lumps that look suspicious.",
          student: "Ultrasound grading exists to limit needle sampling to nodules with suspicious features. Even so, incidental nodules generate further scans, biopsies and diagnostic lobectomies for lesions that prove benign, and some of the cancers found are small papillary tumours unlikely to have caused harm. The threshold for investigating incidental nodules differs between guidelines.",
          advanced: "The indeterminate cytology group is the main driver of unnecessary surgery. Molecular testing of aspirates can reclassify some of these, but its cost-effectiveness and its role in UK practice are not settled. The underlying uncertainty is biological: the natural history of small, low-risk papillary cancer is often indolent, and no marker yet identifies the exceptions.",
        },
        discriminate: "Would following incidental low-risk nodules without sampling lead to more deaths from thyroid cancer, or only to fewer operations?",
        limits: "Evidence is mostly observational; randomised comparisons of investigation thresholds are lacking.",
        claims: ["ENT-TN-010", "ENT-TN-020"],
      },
    ],
  },
  sources: [S.ng12, S.ng230, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-TN-010", text: "Thyroid follicular physiology and TSH as a growth factor; heterogeneity of follicular cell growth and formation of hyperplastic nodules, cysts and adenomas; activating TSH receptor pathway mutations in autonomous nodules; high prevalence of nodules with a small malignant minority (about 5%); risk factors for malignancy; compression, retrosternal extension and haemorrhage; thyroglossal cyst as a differential. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-TN-001", text: "NICE NG230: calcitonin only if medullary cancer is suspected; greyscale ultrasound with a grading system as the first test; ultrasound-guided FNAC when the grade meets the threshold, reported with the RCPath/BTA Thy system; no radioisotope scans for initial diagnosis; CT or MRI staging for T3 or T4, nodal or metastatic disease. Surgery by stage as above; completion thyroidectomy if histology indicates; no preventive neck dissection. Radioactive iodine after total or completion thyroidectomy when total thyroidectomy criteria are met (1.1 GBq, or 3.7 GBq for high-risk features), with thyrotropin alfa stimulation. TSH suppression below 0.1 mIU/L until 9 to 12 month dynamic risk review, then 0.3 to 2.0 mIU/L unless persistent disease; review long-term suppression after 10 years. Thyroglobulin with thyroglobulin antibodies for follow-up.", source: "nice-ng230", locator: "Recommendations 1.2.1, 1.2.4 to 1.2.9, 1.2.11, 1.2.12, 1.2.14, 1.3.1 to 1.3.8, 1.3.12, 1.3.14, 1.3.17, 1.3.18, 1.4.1 to 1.4.6, 1.5.1, 1.5.2", review: "unreviewed" },
    { id: "ENT-TN-002", text: "NG12: consider a suspected cancer pathway referral for thyroid cancer in people with an unexplained thyroid lump.", source: "nice-ng12", locator: "Recommendation 1.8.5", review: "unreviewed" },
    { id: "ENT-TN-020", text: "Assessment sequence of TSH, ultrasound graded U1 to U5 and fine-needle aspiration graded Thy1 to Thy5 for U3 to U5 nodules; radionuclide scan rather than aspiration when TSH is suppressed; diagnostic hemithyroidectomy for Thy3; reassurance for benign nodules; aspiration of cysts; radioactive iodine or surgery for toxic nodules after symptom control; surgery for compression; emergency assessment for stridor and urgent suspected cancer referral for red flags. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
