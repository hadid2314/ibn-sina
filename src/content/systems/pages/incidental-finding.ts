import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Incidental finding. Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management written from general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const incidentalFinding: TopicPage = {
  slug: "incidental-finding",
  vignette: {
    text:
      "A 58-year-old woman has a CT scan of her abdomen after a fall to look for injury. There is no injury, but the report mentions a small, smooth, low-density nodule in her left adrenal gland. She has well-controlled hypertension and no other symptoms. She is discharged from the emergency department, and the report is copied to her GP.",
    question: "What should happen next, and what are the risks of doing too much or too little?",
    reveal:
      "An adrenal incidentaloma, an unexpected finding on imaging done for another reason. Most are benign, non-functioning adenomas, but each needs two questions answered: could it be malignant (imaging features and size), and is it producing hormones (cortisol excess, phaeochromocytoma, and aldosterone excess given her hypertension)? The finding must be communicated, acted on and explained, without starting an unnecessary cascade of tests.",
  },
  summary: {
    beginner:
      "An incidental finding is something unexpected found on a scan or test done for a different reason. Most are harmless, but a few are early signs of a serious problem. The skill is to decide which need checking, explain this clearly to the person, and make sure someone follows them up.",
    student:
      "Incidental findings ('incidentalomas') are common because of widespread use of computed tomography (CT), magnetic resonance imaging (MRI), ultrasound and broad blood panels, and their prevalence rises with age. Classic examples: adrenal nodule, thyroid nodule, pulmonary nodule, renal cyst or mass, liver lesion, raised liver enzymes, a monoclonal protein. Approach: (1) assess risk from the finding's features and the patient's risk factors; (2) for endocrine lesions, assess function; (3) choose discharge, surveillance or further investigation using an agreed pathway; (4) communicate the finding and plan, document who is responsible and safety-net. Consent for tests should mention the chance of incidental findings.",
    advanced:
      "Incidental findings sit at the tension between early detection and overdiagnosis: detecting disease that would never have caused harm, which brings anxiety, procedures and cost without benefit. Risk models (for example nodule size and growth, adrenal attenuation and washout) help, but evidence on outcomes of surveillance is limited for many findings. Genomic sequencing raises a parallel issue of secondary findings and what patients wish to be told.",
  },
  normal: {
    beginner: "Many healthy bodies have small lumps, cysts or odd shadows that never cause trouble.",
    student:
      "With age, benign nodules, cysts and adenomas accumulate in adrenal, thyroid, kidney, liver and lung; modern imaging detects millimetre lesions that would once have gone unseen. The predictive value of a finding depends on how common the serious condition is in that group.",
    advanced: "The more sensitive the test and the lower the pre-test probability, the larger the share of findings that are false or clinically insignificant.",
  },
  keyPoints: [
    "Most incidental findings are benign, but each needs a deliberate decision and a named person responsible for follow-up.",
    "Two questions for an adrenal or other endocrine incidentaloma: is it malignant, and is it functioning?",
    "Use the finding's features and the patient's risk to choose discharge, surveillance or investigation.",
    "Tell the patient, document the plan and safety-net; failure to act on a reported finding is a recognised source of harm.",
    "Avoid the cascade: test only when the result would change management.",
  ],
  mechanism: [
    {
      id: "test",
      kind: "trigger",
      label: "Imaging or tests done for another reason",
      why: {
        beginner: "Scans and blood tests are done more often and see more detail than in the past.",
        student: "Trauma CT, CT pulmonary angiography, staging scans, health checks and broad blood panels all image or measure organs beyond the clinical question.",
      },
      claims: ["GM-INC-010"],
    },
    {
      id: "detection",
      kind: "process",
      label: "Sensitive tests detect silent abnormalities",
      from: [{ id: "test", verb: "reveals", type: "causes" }],
      predict: "If a scan is done in a population where cancer is rare, what proportion of nodules found are likely to be cancer?",
      why: {
        beginner: "Most of what is found is harmless, because serious disease is rare in people without symptoms.",
        student: "Low pre-test probability means a low positive predictive value; most lesions are benign adenomas, cysts or granulomas.",
      },
      claims: ["GM-INC-010"],
    },
    {
      id: "finding",
      kind: "lab",
      label: "Unexpected finding on a report",
      from: [{ id: "detection", verb: "is recorded as", type: "reveals" }],
      why: {
        beginner: "The report mentions something nobody was looking for.",
        student: "For example an adrenal or thyroid nodule, a lung nodule, a renal cyst or solid mass, a liver lesion, an aortic aneurysm, or abnormal blood results such as raised liver enzymes or a paraprotein.",
      },
      claims: ["GM-INC-010"],
    },
    {
      id: "stratify",
      kind: "process",
      label: "Risk stratification by features and patient risk",
      from: [{ id: "finding", verb: "is assessed by", type: "causes" }],
      why: {
        beginner: "Doctors look at the size, shape and look of the finding and at the person's own risks.",
        student: "Size, growth, density and margins on imaging, smoking or cancer history, age and comorbidity; for endocrine lesions, hormone excess (cortisol, catecholamines, aldosterone; thyroid function).",
      },
      claims: ["GM-INC-020"],
    },
    {
      id: "plan",
      kind: "process",
      label: "Discharge, surveillance or investigation",
      from: [{ id: "stratify", verb: "decides", type: "causes" }],
      why: "Clearly benign findings are discharged with explanation; indeterminate ones enter a surveillance pathway; suspicious ones are investigated or referred urgently.",
      claims: ["GM-INC-020"],
    },
    {
      id: "anxiety",
      kind: "symptom",
      label: "Worry and uncertainty for the patient",
      from: [{ id: "finding", verb: "once disclosed causes", type: "causes" }],
      why: {
        beginner: "Being told about an unexpected lump is frightening, even when it is probably harmless.",
        student: "Anxiety is common, especially during surveillance; clear explanation of likelihood and plan reduces it.",
      },
      claims: ["GM-INC-010"],
    },
    {
      id: "cascade",
      kind: "complication",
      label: "Cascade of tests and overdiagnosis",
      from: [{ id: "plan", verb: "if excessive leads to", type: "risk" }],
      why: {
        beginner: "Chasing harmless findings can lead to more scans, biopsies and operations that do more harm than good.",
        student: "Radiation, contrast reactions, biopsy complications, surgery for benign lesions, cost and further incidental findings.",
      },
      claims: ["GM-INC-010"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Missed or delayed diagnosis",
      from: [{ id: "plan", verb: "if not acted on leads to", type: "risk" }],
      why: "A reported finding that no one follows up (lost between teams, not communicated to the patient) can allow a treatable cancer or aneurysm to progress.",
      claims: ["GM-INC-020"],
    },
  ],
  mindMap: [
    { label: "Common findings", items: ["Adrenal nodule", "Thyroid nodule", "Lung nodule", "Renal cyst or mass", "Liver lesion", "Raised liver enzymes", "Paraprotein"] },
    { label: "Risk features", items: ["Size", "Growth", "Irregular margin", "High density or enhancement", "Smoking or cancer history", "Age"] },
    { label: "Endocrine function", items: ["Cortisol excess", "Phaeochromocytoma", "Aldosterone excess", "Thyroid function"] },
    { label: "Options", items: ["Discharge with explanation", "Surveillance", "Further tests", "Urgent referral"] },
    { label: "Duties", items: ["Tell the patient", "Document", "Named responsible clinician", "Safety-net", "Consent mentions incidental findings"] },
  ],
  presentation: {
    symptoms: [
      { text: "No symptoms: found on a test done for another reason", node: "finding", presents: ["incidental-findings"], claims: ["GM-INC-010"] },
      { text: "Anxiety after being told of the finding", node: "anxiety", presents: ["feeling-anxious"] },
      { text: "On direct questioning, symptoms of hormone excess (sweats, palpitations, weight change)", node: "stratify", presents: ["palpitations", "weight-gain"] },
    ],
    signs: [
      { text: "Usually none", node: "finding" },
      { text: "Hypertension or cushingoid features suggesting a functioning adrenal lesion", node: "stratify", presents: ["high-blood-pressure"] },
      { text: "A palpable thyroid nodule or neck lump", node: "finding", presents: ["neck-lump"] },
    ],
    labs: [
      { text: "Imaging features: size, density, margins, growth on comparison with old scans", node: "stratify" },
      { text: "Hormone tests for adrenal lesions; thyroid function for thyroid nodules", node: "stratify" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Read the full report, compare with previous imaging and take a focused history and examination",
        shows: {
          beginner: "Finds out whether it is new, growing, and whether the person has symptoms or risks.",
          student: "Stability over time strongly suggests benignity; risk factors and symptoms alter the pre-test probability.",
        },
        node: "stratify",
        claims: ["GM-INC-020"],
      },
      { test: "Adrenal: overnight dexamethasone suppression test, plasma or urine metanephrines, and aldosterone to renin ratio if hypertensive or hypokalaemic", shows: "Detects cortisol excess, phaeochromocytoma and primary aldosteronism.", node: "stratify", claims: ["GM-INC-020"] },
    ],
    confirmatory: [
      { test: "Dedicated imaging: adrenal protocol CT or MRI, thyroid ultrasound with grading, follow-up chest CT for lung nodules", shows: "Characterises the lesion; lipid-rich adrenal adenomas are low density; thyroid ultrasound grades the need for fine-needle aspiration.", node: "stratify", claims: ["GM-INC-020"] },
    ],
    definitive: [
      { test: "Biopsy, fine-needle aspiration or specialist multidisciplinary review for suspicious lesions", shows: "Tissue diagnosis or an expert decision; avoid biopsy of a possible phaeochromocytoma until it is excluded biochemically.", node: "plan", claims: ["GM-INC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Act on the report: identify who is responsible, tell the patient in plain language and document the plan", claims: ["GM-INC-020"] },
      { action: "Urgent action for findings that are dangerous now (for example a large aortic aneurysm or a mass suspicious of cancer)", claims: ["GM-INC-020"] },
    ],
    firstLine: [
      { action: "Clearly benign findings: explain, reassure and discharge without further tests", claims: ["GM-INC-020"] },
      { action: "Indeterminate findings: follow an agreed surveillance pathway with dates and responsibility recorded", claims: ["GM-INC-020"] },
    ],
    definitive: [
      { action: "Suspicious or functioning lesions: refer to the relevant specialist team or MDT (for example endocrine surgery for a functioning adrenal tumour)", claims: ["GM-INC-020"] },
    ],
    escalation: [
      { action: "Growth or new features on surveillance: re-stratify and investigate; safety-net advice for new symptoms", claims: ["GM-INC-020"] },
    ],
  },
  reasoning: [
    { answer: "Many healthy people have small benign lesions that never cause harm." },
    { answer: "Sensitive tests done for another reason detect these silent abnormalities, a few of which are significant." },
    { answer: "The finding can cause worry, over-investigation, or harm if a serious one is ignored." },
    { answer: "Usually no symptoms; the finding appears on a report." },
    { answer: "For an adrenal nodule: non-functioning adenoma, functioning adenoma, phaeochromocytoma, metastasis, adrenocortical carcinoma, myelolipoma." },
    { answer: "Large or growing lesions, suspicious imaging features, hormone excess, a history of cancer, or a finding that is dangerous now (aneurysm)." },
    { answer: "Stratify risk, check function where relevant, then discharge, survey or investigate, and close the loop with the patient." },
    { answer: "Patient frailty and wishes, comorbidity limiting benefit from treatment, and changes on follow-up." },
  ],
  twist: {
    change: "Her old scans are found: the adrenal nodule was present and unchanged five years ago, and her hormone tests are normal.",
    consequence: "Long-term stability with benign imaging features and no hormone excess indicates a non-functioning adenoma: explain, discharge and avoid further imaging.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why most incidental findings in people without symptoms are benign, even when the test is very sensitive.",
      prompt: "Think about pre-test probability.",
      keyPoints: ["Serious disease is rare in asymptomatic people", "Benign lesions are common and increase with age", "Low prevalence gives low positive predictive value", "Sensitive tests find more harmless lesions"],
      model: "In people without symptoms the chance of serious disease is low, while benign nodules and cysts are common, especially with age. A sensitive test finds both, so most findings are benign: the positive predictive value is low.",
      rule: "Rare disease, common lumps: most findings are harmless.",
    },
    q2: {
      kind: "recognition",
      stem: "A CT pulmonary angiogram for suspected embolism shows no clot but reports a small solid lung nodule in a 64-year-old smoker. She is discharged.",
      prompt: "What must happen before she leaves, or soon after?",
      keyPoints: ["Finding communicated to the patient", "Responsibility for follow-up identified", "Risk assessed from size and smoking history", "Surveillance or referral arranged and documented"],
      model: "She must be told about the nodule, a named clinician must take responsibility, and her risk (size, features, smoking) must be assessed to arrange surveillance CT or referral, with the plan documented and copied to her GP.",
      answerLabel: "Tell, own, stratify, arrange follow-up",
      rule: "Every finding needs an owner.",
    },
    q3: {
      kind: "investigation",
      stem: "A man with hypertension has an incidental adrenal nodule. He is about to have a CT-guided biopsy.",
      lead: "Which test must be done first?",
      options: [
        { text: "Plasma or urine metanephrines", why: "Correct. Biopsy of an unsuspected phaeochromocytoma can provoke a hypertensive crisis." },
        { text: "Thyroid function tests", why: "Not relevant to the adrenal lesion's safety.", errorType: "knowledge" },
        { text: "Serum calcium", why: "Does not exclude phaeochromocytoma.", errorType: "knowledge" },
        { text: "Random serum cortisol", why: "Not a reliable screen for cortisol excess and does not address biopsy safety.", errorType: "reading" },
        { text: "No tests: biopsy will answer everything", why: "Function is assessed biochemically, and biopsy is rarely needed.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Every adrenal incidentaloma needs functional assessment; exclude phaeochromocytoma before any procedure.",
      rule: "Metanephrines before the needle.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "An 82-year-old woman with advanced dementia in a care home has an incidental 1 cm renal cyst with thin walls and no solid parts on CT.",
      lead: "What is the best approach?",
      options: [
        { text: "Explain to her family that it is a simple cyst and needs no follow-up", why: "Correct. Simple cysts are benign; no surveillance is needed." },
        { text: "Arrange MRI to characterise further", why: "A simple cyst is already characterised; more imaging adds harm.", errorType: "application" },
        { text: "Refer for nephrectomy", why: "Benign lesion; surgery would be harmful.", errorType: "knowledge" },
        { text: "Annual CT surveillance", why: "Not indicated for a simple cyst.", errorType: "threshold" },
        { text: "Percutaneous biopsy", why: "Not indicated and carries risk.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Match investigation to risk and to what would change management; a simple cyst is benign.",
      rule: "Simple cyst: simply reassure.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature of an incidental adrenal nodule most strongly suggests it is a benign adenoma?",
      lead: "Choose one.",
      options: [
        { text: "Low density on unenhanced CT (lipid-rich)", why: "Correct. Lipid-rich adenomas have low attenuation." },
        { text: "Irregular margin", why: "Suggests malignancy.", errorType: "discrimination" },
        { text: "Growth since a previous scan", why: "Suggests malignancy.", errorType: "discrimination" },
        { text: "Large size", why: "Larger lesions carry a higher risk of carcinoma.", errorType: "threshold" },
        { text: "Previous history of lung cancer", why: "Raises the chance of a metastasis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Small, smooth, homogeneous, lipid-rich and stable lesions are typically benign; function is still assessed.",
      rule: "Low density, low risk.",
    },
  },
  levels: {
    "Imaging or tests done for another reason": { beginner: "A scan for something else" },
    "Sensitive tests detect silent abnormalities": { beginner: "The scan sees harmless things too" },
    "Unexpected finding on a report": { beginner: "Something unexpected is reported" },
    "Risk stratification by features and patient risk": { beginner: "Decide how worrying it is" },
    "Discharge, surveillance or investigation": { beginner: "Reassure, watch or test further" },
    "Worry and uncertainty for the patient": { beginner: "The person feels worried" },
    "Cascade of tests and overdiagnosis": { beginner: "Too many tests can cause harm" },
    "Missed or delayed diagnosis": { beginner: "Ignoring it can miss something serious" },
  },
  enquiry: {
    opening: "Scans now find something unexpected in a large share of people. Finding more is not the same as helping more.",
    questions: [
      {
        question: "Does surveillance of indeterminate incidental findings improve outcomes overall?",
        status: "debated",
        answer: {
          beginner: "For some findings, such as certain lung nodules, follow-up scans catch early cancers. For others it is not clear the benefit outweighs the worry and extra tests.",
          student: "Evidence is strongest where a finding has a known malignant risk and treatment of early disease helps (for example solid lung nodules in smokers). For many others, surveillance intervals come from expert consensus and observational data.",
          advanced: "Few randomised data compare surveillance with discharge; outcomes depend on risk models, adherence to follow-up and harms from further incidental findings on repeat scans. Overdiagnosis is hard to measure because the counterfactual is unseen.",
        },
        discriminate: "Comparing long-term outcomes in similar people whose finding was or was not followed up, including harms and cancers found.",
        limits: "Observational studies are biased by who gets surveillance; consensus pathways vary between countries.",
        claims: ["GM-INC-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-INC-010", text: "Frequency of incidental findings with modern imaging and blood panels, rising prevalence of benign lesions with age, pre-test probability and positive predictive value, common examples, patient anxiety, overdiagnosis and the test cascade, imaging features of benign adrenal adenomas and simple renal cysts, and uncertainty about the benefit of surveillance. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-INC-020", text: "Approach to incidental findings: compare with old imaging; risk-stratify by features and patient risk; for adrenal lesions test for cortisol excess (overnight dexamethasone suppression), phaeochromocytoma (metanephrines, before any biopsy) and aldosterone excess if hypertensive or hypokalaemic; dedicated imaging or thyroid ultrasound grading; discharge, surveillance or referral; tell the patient, name a responsible clinician, document and safety-net; urgent action for dangerous findings; mention incidental findings when consenting for tests. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
