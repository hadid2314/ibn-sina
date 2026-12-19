import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Thyroid cancer. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against NICE.
 * The assessment of a thyroid nodule in general is on the thyroid nodules page.
 */
export const thyroidCancer: TopicPage = {
  slug: "thyroid-cancer",
  vignette: {
    text:
      "A 34-year-old woman noticed a lump low in the front of her neck while putting on a necklace. It has grown slowly over four months and does not hurt. She feels well, with no change in weight, bowels or heat tolerance. As a child she had radiotherapy to the neck for lymphoma. There is a firm 2 cm lump in the right side of the neck that moves up when she swallows, and a firm, non-tender lymph node beside it. Her voice is normal. Thyroid function tests are normal.",
    question: "Which features in the history and examination raise concern, and why are her blood tests normal?",
    reveal:
      "Papillary thyroid cancer is the main concern. Childhood neck irradiation, a firm solitary nodule and a firm lymph node on the same side all raise the risk. Thyroid cancers rarely make excess hormone and leave enough normal gland, so thyroid function is usually normal. She needs an urgent suspected cancer referral for neck ultrasound and fine-needle aspiration of the nodule and node. Treatment is surgical and the outlook for this type is usually very good.",
  },
  summary: {
    beginner:
      "Thyroid cancer is a growth of abnormal cells in the thyroid gland in the front of the neck. It usually shows as a painless lump, and the person feels well with normal blood tests. An ultrasound scan and a needle sample tell it apart from the far commoner harmless lumps. Most types grow slowly and are cured by an operation, sometimes followed by radioactive iodine.",
    student:
      "Thyroid cancer usually presents as a painless nodule in a euthyroid person. Types: papillary (commonest; young adults, especially women; lymphatic spread to cervical nodes; excellent prognosis), follicular (haematogenous spread to bone and lung; needs histology to show capsular or vascular invasion), medullary (parafollicular C cells; secretes calcitonin; sporadic or part of multiple endocrine neoplasia type 2 (MEN 2) with RET mutation), anaplastic (older people; rapid growth and local invasion; very poor prognosis) and lymphoma (on a background of Hashimoto's thyroiditis). Assess with thyroid-stimulating hormone (TSH), ultrasound (U1 to U5) and fine-needle aspiration cytology (Thy1 to Thy5). Differentiated cancers are treated by hemithyroidectomy or total thyroidectomy, with radioactive iodine and TSH suppression by levothyroxine for higher-risk disease, and thyroglobulin for follow-up.",
    advanced:
      "Papillary and follicular cancers retain enough differentiation to take up iodine, make thyroglobulin and respond to TSH, which is the basis of radioiodine ablation, thyroglobulin surveillance and TSH suppression. Medullary cancer shares none of these properties, so it is managed by surgery and monitored with calcitonin and carcinoembryonic antigen. Widespread ultrasound use has raised the recorded incidence of small papillary cancers without a matching rise in deaths, which points to overdiagnosis and has moved practice towards less extensive surgery and, for selected very small tumours, active surveillance.",
  },
  normal: {
    beginner: "The thyroid is a butterfly-shaped gland below the voice box. It uses iodine to make hormones that set the speed of the body's metabolism. A second, smaller group of cells in it makes calcitonin.",
    student:
      "Follicular cells trap iodide, synthesise thyroglobulin and release thyroxine (T4) and triiodothyronine (T3) under the control of TSH. Parafollicular C cells secrete calcitonin. The recurrent laryngeal nerves run in the grooves between trachea and oesophagus behind the lobes, and the parathyroid glands lie on the posterior surface.",
    advanced: "TSH is a growth factor for follicular cells as well as a stimulus to hormone release, which explains why suppressing it is used after treatment of differentiated cancer.",
  },
  keyPoints: [
    "Painless thyroid lump, normal thyroid function: most are benign, but cancer must be excluded.",
    "Papillary spreads to lymph nodes; follicular spreads through blood to bone and lung.",
    "Medullary cancer makes calcitonin and may be part of MEN 2: check for phaeochromocytoma before surgery.",
    "Hoarseness, stridor, fixed hard mass, cervical nodes or rapid growth are red flags.",
    "After thyroidectomy watch for neck haematoma, hypocalcaemia and voice change.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Childhood neck irradiation, family history or inherited RET mutation",
      why: {
        beginner: "Radiation to the neck in childhood and some inherited genes raise the risk. Often no cause is found.",
        student: "Ionising radiation in childhood (papillary), familial syndromes, and germline RET mutation in MEN 2 (medullary). Women are affected more often.",
      },
      claims: ["ENT-TC-010"],
    },
    {
      id: "mutation",
      kind: "process",
      label: "Driver mutation in a follicular cell or C cell",
      from: [{ id: "risk", verb: "damages DNA or is inherited as", type: "causes" }],
      why: {
        beginner: "A change in a gene switches on growth signals that should be off.",
        student: "Constitutive activation of growth pathways: BRAF mutation and RET rearrangement in papillary, RAS in follicular, RET point mutation in medullary, with added TP53 loss in anaplastic.",
      },
      claims: ["ENT-TC-010"],
    },
    {
      id: "nodule",
      kind: "process",
      label: "Clonal growth forms a malignant thyroid nodule",
      from: [{ id: "mutation", verb: "drives", type: "causes" }],
      predict: "The tumour replaces a small part of the gland and makes little hormone. What will the thyroid function tests show?",
      why: {
        beginner: "The abnormal cells multiply into a lump inside the gland.",
        student: "Most tumours are well differentiated and slow growing. They rarely secrete excess hormone, and the remaining gland maintains normal output.",
      },
      claims: ["ENT-TC-010"],
    },
    {
      id: "lump",
      kind: "symptom",
      label: "Painless neck lump that moves on swallowing",
      from: [{ id: "nodule", verb: "is noticed as", type: "causes" }],
      why: {
        beginner: "The thyroid is attached to the windpipe, so a lump in it rises when you swallow.",
        student: "The gland is invested in pretracheal fascia attached to the larynx and trachea. Many cancers are found incidentally on imaging.",
      },
      claims: ["ENT-TC-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Normal TSH; suspicious ultrasound and cytology",
      from: [{ id: "nodule", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests are usually normal. The scan shows worrying features and the needle sample shows abnormal cells.",
        student: "Suspicious ultrasound features: solid, hypoechoic, irregular margin, microcalcification, taller than wide, abnormal nodes. Cytology is graded Thy1 to Thy5. Cytology cannot separate follicular adenoma from carcinoma because the difference is invasion.",
      },
      claims: ["ENT-TC-001"],
    },
    {
      id: "invasion",
      kind: "sign",
      label: "Local invasion: hoarseness, stridor, dysphagia, fixed mass",
      from: [{ id: "nodule", verb: "can grow through the capsule, causing", type: "causes" }],
      why: {
        beginner: "A tumour that grows out of the gland can press on the voice nerve, the windpipe or the gullet.",
        student: "Recurrent laryngeal nerve involvement causes vocal cord palsy; tracheal and oesophageal compression or invasion cause stridor and dysphagia. Typical of anaplastic cancer and advanced disease.",
      },
      claims: ["ENT-TC-010"],
    },
    {
      id: "nodes",
      kind: "sign",
      label: "Cervical lymph node metastases",
      from: [{ id: "nodule", verb: "spreads by lymphatics to", type: "causes" }],
      why: "Typical of papillary and medullary cancer. A node may be the first sign, with a small or impalpable primary.",
      claims: ["ENT-TC-010"],
    },
    {
      id: "distant",
      kind: "complication",
      label: "Blood-borne metastases to bone and lung",
      from: [{ id: "nodule", verb: "can invade vessels and seed", type: "risk" }],
      why: {
        beginner: "Some types spread through the blood to the bones or lungs.",
        student: "Characteristic of follicular carcinoma. Differentiated metastases often still take up radioiodine.",
      },
      claims: ["ENT-TC-010"],
    },
    {
      id: "calcitonin",
      kind: "lab",
      label: "Raised calcitonin in medullary cancer",
      from: [{ id: "mutation", verb: "in C cells leads to secretion of", type: "reveals" }],
      why: {
        beginner: "One type comes from the calcitonin cells, so the level of calcitonin in the blood is high. It can cause diarrhoea and flushing.",
        student: "Calcitonin is a tumour marker for diagnosis and follow-up, with carcinoembryonic antigen. Calcium is usually normal. Check for RET mutation and for phaeochromocytoma and hyperparathyroidism.",
      },
      claims: ["ENT-TC-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Papillary", "Follicular", "Medullary", "Anaplastic", "Lymphoma"] },
    { label: "Risk factors", items: ["Childhood neck irradiation", "Family history", "MEN 2 (RET)", "Female sex", "Hashimoto's thyroiditis (lymphoma)"] },
    { label: "Red flags", items: ["Hard fixed mass", "Rapid growth", "Hoarseness", "Stridor", "Cervical lymph nodes", "Age under 20 or over 60 with a new nodule"] },
    { label: "Assessment", items: ["TSH", "Ultrasound (U1 to U5)", "Fine-needle aspiration (Thy1 to Thy5)", "Calcitonin if medullary suspected", "Vocal cord check"] },
    { label: "Treatment", items: ["Hemithyroidectomy or total thyroidectomy", "Neck dissection", "Radioactive iodine", "TSH suppression", "Thyroglobulin follow-up", "Palliative care for anaplastic"] },
    { label: "Surgical complications", items: ["Neck haematoma", "Recurrent laryngeal nerve injury", "Hypocalcaemia", "Hypothyroidism"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless lump in the front of the neck", node: "lump", presents: ["neck-lump"] },
      { text: "Hoarse voice", node: "invasion", presents: ["hoarseness-and-voice-change"] },
      { text: "Difficulty swallowing or noisy breathing", node: "invasion", presents: ["swallowing-problems", "stridor"] },
      { text: "Diarrhoea and flushing in medullary cancer", node: "calcitonin", presents: ["diarrhoea"] },
      { text: "Bone pain or pathological fracture", node: "distant", presents: ["bone-pain"] },
      { text: "Found by chance on a scan done for another reason", node: "tests", presents: ["incidental-findings"] },
    ],
    signs: [
      { text: "Firm or hard thyroid nodule that moves on swallowing", node: "lump" },
      { text: "Firm cervical lymph nodes, often on the same side", node: "nodes", presents: ["lymphadenopathy"] },
      { text: "Mass fixed to surrounding structures; stridor", node: "invasion" },
    ],
    labs: [
      { text: "Normal TSH in most people", node: "tests" },
      { text: "Raised calcitonin and carcinoembryonic antigen in medullary cancer", node: "calcitonin" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Thyroid function tests (TSH)",
        shows: {
          beginner: "Usually normal. A lump with an overactive thyroid is much less likely to be cancer.",
          student: "Most people with thyroid cancer are euthyroid. A suppressed TSH points towards a functioning nodule, which is rarely malignant.",
        },
        node: "tests",
        claims: ["ENT-TC-020"],
      },
      { test: "Neck ultrasound of the thyroid and lymph nodes", shows: "Grades the nodule U1 (normal) to U5 (malignant) and identifies abnormal nodes; guides which nodules need sampling.", node: "tests", claims: ["ENT-TC-001"] },
    ],
    confirmatory: [
      { test: "Ultrasound-guided fine-needle aspiration cytology", shows: "Thy1 non-diagnostic, Thy2 benign, Thy3 follicular lesion or atypia, Thy4 suspicious, Thy5 malignant.", node: "tests", claims: ["ENT-TC-001"] },
      { test: "Calcitonin when medullary cancer is suspected; calcium, plasma metanephrines and RET testing once it is diagnosed", shows: "Confirms a C-cell tumour and looks for MEN 2.", node: "calcitonin", claims: ["ENT-TC-001", "ENT-TC-020"] },
    ],
    definitive: [
      { test: "Diagnostic hemithyroidectomy with histology for indeterminate (Thy3) lesions", shows: "Capsular or vascular invasion distinguishes follicular carcinoma from adenoma.", node: "nodule", claims: ["ENT-TC-001", "ENT-TC-020"] },
      { test: "Laryngoscopy and cross-sectional imaging for staging when invasion or nodal disease is suspected", shows: "Vocal cord movement, extent in the neck and chest. Iodinated contrast can delay radioiodine treatment, so its use is planned by the team.", node: "invasion", claims: ["ENT-TC-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Thyroid mass with stridor: emergency ENT assessment and airway management", claims: ["ENT-TC-020"] },
      { action: "Unexplained thyroid lump: urgent suspected cancer referral", claims: ["ENT-TC-020"] },
    ],
    firstLine: [
      { action: "Discussion at a thyroid cancer multidisciplinary team meeting", claims: ["ENT-TC-020"] },
      { action: "Differentiated (papillary, follicular) cancer: hemithyroidectomy or active surveillance for a solitary microcarcinoma without nodes; hemithyroidectomy or total thyroidectomy for tumours over 1 cm or multifocal T1 to T2 N0 disease; total thyroidectomy for T3 or T4, nodal involvement, adverse histology or metastases; neck dissection only for structural nodal disease", claims: ["ENT-TC-001"] },
    ],
    definitive: [
      { action: "Radioactive iodine after total thyroidectomy for selected higher-risk differentiated cancer, to ablate remnant tissue and treat residual disease", claims: ["ENT-TC-001"] },
      { action: "Lifelong levothyroxine, suppressing TSH below 0.1 mIU/L after total thyroidectomy and radioactive iodine, then reassessed at 9 to 12 months (usually relaxed to 0.3 to 2.0 mIU/L unless disease persists); follow-up with thyroglobulin and neck ultrasound", claims: ["ENT-TC-001"] },
      { action: "Medullary cancer: exclude phaeochromocytoma first, then total thyroidectomy with central neck dissection; follow-up with calcitonin and carcinoembryonic antigen; offer genetic testing to relatives", claims: ["ENT-TC-020"] },
    ],
    escalation: [
      { action: "Anaplastic cancer: urgent specialist assessment; treatment is often palliative, with airway protection, radiotherapy and early palliative care involvement", claims: ["ENT-TC-020"] },
      { action: "Radioiodine-refractory or metastatic disease: specialist oncology, including targeted kinase inhibitors", claims: ["ENT-TC-020"] },
      { action: "After thyroidectomy: neck swelling with breathing difficulty is a haematoma until proven otherwise, needing immediate senior help and opening of the wound; check calcium for hypoparathyroidism", claims: ["ENT-TC-020"] },
    ],
  },
  reasoning: [
    { answer: "Follicular cells take up iodine and make thyroid hormone and thyroglobulin under TSH control; C cells make calcitonin." },
    { answer: "A driver mutation in one cell produces a clone that forms a nodule and can invade and spread." },
    { answer: "Usually a painless lump with normal hormone levels; later nerve, airway or oesophageal involvement, nodal spread (papillary, medullary) or blood-borne spread (follicular)." },
    { answer: "A firm painless thyroid nodule in a well person, sometimes with a neck node or hoarse voice." },
    { answer: "Benign colloid nodule, cyst, follicular adenoma, dominant nodule of a multinodular goitre, thyroiditis, toxic adenoma; other neck lumps such as lymph nodes and thyroglossal cyst." },
    { answer: "Stridor, rapid growth, hoarseness, a hard fixed mass and cervical lymphadenopathy." },
    { answer: "Remove the tumour; use the cells' retained differentiation (iodine uptake, TSH dependence, thyroglobulin) to treat and monitor; tailor extent to risk." },
    { answer: "Histological type, size, spread and age set the extent of surgery and the need for radioiodine. Medullary type prompts a search for MEN 2. Anaplastic type shifts the aim to palliation." },
  ],
  twist: {
    change: "The needle sample from the same woman shows a C-cell tumour and her calcitonin is high. She mentions episodes of headache, sweating and palpitations.",
    consequence: "This is medullary cancer, possibly as part of MEN 2. A phaeochromocytoma must be looked for with plasma or urinary metanephrines and treated before any neck surgery, because an unrecognised phaeochromocytoma can cause a hypertensive crisis under anaesthesia. Radioiodine and TSH suppression have no role.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why radioactive iodine and thyroglobulin measurement are useful in papillary and follicular cancer but not in medullary cancer.",
      prompt: "Which cell does each tumour come from?",
      keyPoints: ["Papillary and follicular cancers arise from follicular cells", "They keep the ability to take up iodine and make thyroglobulin", "After total thyroidectomy any uptake or thyroglobulin signals residual disease", "Medullary cancer arises from C cells, which do neither; calcitonin is its marker"],
      model: "Differentiated cancers arise from follicular cells and keep the sodium-iodide symporter and thyroglobulin synthesis. Radioiodine is therefore concentrated in remnant and tumour tissue and destroys it, and once all thyroid tissue is gone a detectable thyroglobulin means recurrence. Medullary cancer arises from parafollicular C cells that neither trap iodine nor make thyroglobulin, so it is followed with calcitonin instead.",
      rule: "Treatment follows the cell of origin.",
    },
    q2: {
      kind: "recognition",
      stem: "A 78-year-old woman with a long-standing goitre has a neck mass that has doubled in size in six weeks. It is hard and fixed, her voice is hoarse and she has inspiratory stridor.",
      prompt: "What is the likely diagnosis and what is the priority?",
      keyPoints: ["Older person", "Very rapid growth", "Hard fixed mass with hoarseness and stridor", "Anaplastic carcinoma (lymphoma is the alternative)", "Airway first; urgent tissue diagnosis"],
      model: "Anaplastic thyroid carcinoma is most likely; thyroid lymphoma can present in the same way and has a much better outlook, so a tissue diagnosis matters. Stridor means the airway is the priority: emergency ENT and anaesthetic assessment, then core biopsy and imaging.",
      answerLabel: "Anaplastic thyroid cancer",
      rule: "Rapid, hard, fixed, hoarse: anaplastic or lymphoma.",
    },
    q3: {
      kind: "investigation",
      stem: "A 40-year-old woman has a 2.5 cm solitary thyroid nodule. TSH is normal. Ultrasound grades it U4.",
      lead: "What is the most appropriate next investigation?",
      options: [
        { text: "Ultrasound-guided fine-needle aspiration cytology", why: "Correct. A suspicious nodule in a euthyroid person needs cytology." },
        { text: "Radioisotope uptake scan", why: "Used when TSH is suppressed, to look for a functioning nodule.", errorType: "sequencing" },
        { text: "Serum thyroglobulin", why: "A follow-up marker after thyroidectomy, not a diagnostic test.", errorType: "knowledge" },
        { text: "Thyroid peroxidase antibodies", why: "Identify autoimmune thyroiditis and do not assess a nodule for cancer.", errorType: "knowledge" },
        { text: "Repeat ultrasound in 12 months", why: "A suspicious grade should not be left without sampling.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "TSH, then ultrasound, then needle cytology of nodules with suspicious features.",
      rule: "Suspicious on ultrasound: needle it.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 55-year-old man presents with a pathological fracture of the humerus. Biopsy of the lesion shows well-formed thyroid follicles. He has a 3 cm thyroid nodule and no palpable neck nodes.",
      lead: "Which type of thyroid cancer is most likely?",
      options: [
        { text: "Follicular carcinoma", why: "Correct. Spreads through the blood to bone and lung." },
        { text: "Papillary carcinoma", why: "Spreads mainly by lymphatics to cervical nodes.", errorType: "discrimination" },
        { text: "Medullary carcinoma", why: "Arises from C cells and does not form follicles.", errorType: "mechanism" },
        { text: "Anaplastic carcinoma", why: "Undifferentiated, with rapid local invasion.", errorType: "discrimination" },
        { text: "Thyroid lymphoma", why: "A lymphoid tumour, not follicle forming.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Papillary goes to nodes; follicular goes by blood to bone and lung.",
      rule: "Follicular: blood. Papillary: lymph.",
    },
    q5: {
      kind: "management",
      stem: "Six hours after total thyroidectomy a woman becomes agitated and breathless. Her neck is swollen and tense under the dressing and she has stridor.",
      lead: "What is the most appropriate immediate action?",
      options: [
        { text: "Call for senior help and open the wound at the bedside to release the haematoma", why: "Correct. A compressing haematoma obstructs the airway and must be decompressed at once." },
        { text: "Arrange an urgent CT of the neck", why: "Delays a life-saving step; the diagnosis is clinical.", errorType: "sequencing" },
        { text: "Give intravenous calcium gluconate", why: "Hypocalcaemia causes tingling and tetany, usually a day or more later, not a tense neck swelling.", errorType: "discrimination" },
        { text: "Give nebulised salbutamol", why: "The obstruction is in the upper airway, not the bronchi.", errorType: "mechanism" },
        { text: "Apply a pressure dressing", why: "Increases compression of the airway.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Post-thyroidectomy haematoma causes airway obstruction by compression and laryngeal oedema. Sit the patient up, give oxygen, call senior surgical and anaesthetic help and open the wound.",
      rule: "Swollen neck after thyroid surgery: open the wound.",
      safetyCritical: true,
    },
  },
  levels: {
    "Childhood neck irradiation, family history or inherited RET mutation": { beginner: "Past radiation to the neck or an inherited gene" },
    "Driver mutation in a follicular cell or C cell": { beginner: "A gene change switches on growth" },
    "Clonal growth forms a malignant thyroid nodule": { beginner: "Abnormal cells grow into a lump" },
    "Painless neck lump that moves on swallowing": { beginner: "A painless lump in the neck" },
    "Normal TSH; suspicious ultrasound and cytology": { beginner: "Normal blood tests; scan and needle sample look abnormal" },
    "Local invasion: hoarseness, stridor, dysphagia, fixed mass": { beginner: "Pressing on the voice nerve, windpipe or gullet" },
    "Cervical lymph node metastases": { beginner: "Spread to neck glands" },
    "Blood-borne metastases to bone and lung": { beginner: "Spread to bones or lungs" },
    "Raised calcitonin in medullary cancer": { beginner: "One type raises a blood marker called calcitonin" },
  },
  enquiry: {
    opening: "In several countries the number of thyroid cancers diagnosed has risen steeply while the number of deaths has barely moved.",
    questions: [
      {
        question: "Is the rise in thyroid cancer a true increase in disease or the discovery of tumours that would never have caused harm?",
        status: "debated",
        answer: {
          beginner: "Better scans find very small cancers that grow so slowly they might never cause trouble. Finding them makes the numbers go up without more people becoming ill.",
          student: "Most of the rise is in small papillary cancers found by ultrasound and incidental imaging, while mortality has stayed roughly stable. This pattern suggests overdiagnosis. Small papillary cancers are also common at autopsy in people who died of other causes. A smaller true increase cannot be excluded.",
          advanced: "The response has been to raise the threshold for sampling small nodules, to offer hemithyroidectomy rather than total thyroidectomy for low-risk tumours, and to study active surveillance of papillary microcarcinoma. The unsolved problem is that no test reliably identifies the few small tumours that will progress.",
        },
        discriminate: "Can molecular markers or growth on serial ultrasound separate indolent small papillary cancers from those that will spread?",
        limits: "Surveillance data come largely from selected centres, and long-term outcomes in other health systems are less certain.",
        claims: ["ENT-TC-010"],
      },
    ],
  },
  sources: [S.ng230, S.ukGuidance, S.textbook],
  claims: [
    { id: "ENT-TC-010", text: "Thyroid follicular and C-cell physiology; risk factors and driver mutations; histological types and their patterns of spread; reasons for euthyroid presentation; retained iodine uptake and thyroglobulin synthesis in differentiated cancer; calcitonin and MEN 2 in medullary cancer; features of anaplastic cancer and lymphoma; anatomy underlying surgical complications; epidemiological pattern suggesting overdiagnosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "ENT-TC-001", text: "NICE NG230: calcitonin only if medullary cancer is suspected; greyscale ultrasound with a grading system as the first test; ultrasound-guided FNAC when the grade meets the threshold, reported with the RCPath/BTA Thy system; no radioisotope scans for initial diagnosis; CT or MRI staging for T3 or T4, nodal or metastatic disease. Surgery by stage as above; completion thyroidectomy if histology indicates; no preventive neck dissection. Radioactive iodine after total or completion thyroidectomy when total thyroidectomy criteria are met (1.1 GBq, or 3.7 GBq for high-risk features), with thyrotropin alfa stimulation. TSH suppression below 0.1 mIU/L until 9 to 12 month dynamic risk review, then 0.3 to 2.0 mIU/L unless persistent disease; review long-term suppression after 10 years. Thyroglobulin with thyroglobulin antibodies for follow-up.", source: "nice-ng230", locator: "Recommendations 1.2.1, 1.2.4 to 1.2.9, 1.2.11, 1.2.12, 1.2.14, 1.3.1 to 1.3.8, 1.3.12, 1.3.14, 1.3.17, 1.3.18, 1.4.1 to 1.4.6, 1.5.1, 1.5.2", review: "unreviewed" },
    { id: "ENT-TC-020", text: "TSH testing; urgent referral for a thyroid lump (see NG12); emergency airway care; MDT discussion; medullary and anaplastic thyroid cancer management; targeted therapy for refractory disease; post-thyroidectomy haematoma and hypocalcaemia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
