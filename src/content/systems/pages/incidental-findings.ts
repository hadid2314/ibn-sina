import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Incidental findings: abnormalities found on a scan or test done for another reason (adrenal, lung, thyroid, renal
 * and liver lesions, unexpected blood results). A situational presentation built as a decision pathway: is it
 * relevant, how likely is it to matter, who owns the follow-up, and how it is explained to the patient. Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const incidentalFindings: TopicPage = {
  slug: "incidental-findings",
  vignette: {
    text:
      "A 61-year-old woman had a CT scan of the abdomen in the emergency department for suspected kidney stones. The stone has passed and her pain has settled. The report also describes a 3 cm smooth, low-density lump on her left adrenal gland. She has treated high blood pressure that has been hard to control and had a low potassium on a blood test last year. She is keen to go home.",
    question: "What does this finding need, and what should happen before she leaves?",
    reveal:
      "This is an adrenal incidentaloma: a lump found by chance on a scan done for something else. Two questions matter. Is it producing hormones? Her resistant hypertension and low potassium raise the possibility of primary aldosteronism, and every adrenal incidentaloma also needs screening for cortisol excess and phaeochromocytoma. Could it be cancer? Small size and low density on CT are reassuring features. Before she leaves she should be told about the finding in plain words, it should be documented with a named person responsible for follow-up, and she should be referred for endocrine assessment (often through an adrenal multidisciplinary team). Losing the finding in the discharge letter is the commonest way this goes wrong.",
  },
  summary: {
    beginner:
      "An incidental finding is something unexpected that turns up on a scan or blood test done for a different reason. Most are harmless, but a few are early cancers or hormone problems that are easier to treat when found early. The doctor has to decide how likely it is to matter, explain it honestly, and make sure someone is clearly responsible for following it up.",
    student:
      "Common incidental findings ('incidentalomas') include pulmonary nodules, adrenal masses, thyroid nodules, renal cysts and masses, liver lesions, pancreatic cysts, and unexpected laboratory results such as a raised alanine aminotransferase (ALT), a paraprotein or a raised calcium. The approach: confirm the finding and whether it explains the symptoms; stratify by imaging features, size, growth and patient risk (age, smoking, cancer history) using the relevant structured pathway (for example nodule risk models, the Bosniak classification for renal cysts, ultrasound grading of thyroid nodules); for adrenal masses test for hormone excess; then discharge, survey or refer. Tell the patient, document, and assign clear ownership of follow-up.",
    advanced:
      "More imaging finds more incidentalomas, and many would never have caused harm: overdiagnosis, anxiety, radiation and procedural complications from a 'cascade' of tests are real harms. Structured pathways try to balance missed cancer against overinvestigation, and the right answer also depends on the patient's fitness and wishes, since surveillance is pointless for someone who would not want or could not tolerate treatment. System failures (results not reviewed, unclear ownership between specialties) cause more harm than diagnostic uncertainty.",
  },
  normal: {
    beginner: "Many healthy people have small lumps, cysts or slightly odd blood results that never cause trouble.",
    student:
      "Benign lesions are common and increase with age: simple renal and hepatic cysts, adrenal adenomas, thyroid nodules and small lung nodules from old infection. A test is requested to answer a clinical question; findings outside that question still become the requesting clinician's responsibility.",
    advanced: "Prevalence of incidentalomas rises with age and imaging resolution, so the pre-test probability that any one is malignant is usually low, which shapes how far to investigate.",
  },
  keyPoints: [
    "First ask: is it truly incidental, or does it explain the symptoms?",
    "Stratify by size, imaging features, growth and patient risk using the structured pathway for that organ.",
    "Every adrenal incidentaloma needs assessment for hormone excess as well as malignancy.",
    "Tell the patient, document the finding and name who owns the follow-up.",
    "Consider fitness and wishes: do not survey what would never be treated.",
  ],
  mechanism: [
    {
      id: "test",
      kind: "trigger",
      label: "A test done for another reason shows an unexpected finding",
      why: {
        beginner: "A scan or blood test looking for one problem shows something else by chance.",
        student: "Cross-sectional imaging, chest radiographs and routine blood panels frequently reveal findings unrelated to the request; the requesting clinician is responsible for acting on the whole report.",
      },
      claims: ["OTP-INF-010"],
    },
    {
      id: "relevant",
      kind: "process",
      label: "Decide whether the finding explains the symptoms",
      from: [{ id: "test", verb: "prompts the question", type: "causes" }],
      why: {
        beginner: "First check whether the 'surprise' is actually the cause of the problem.",
        student: "A targeted history and examination may show the finding is relevant (for example an adrenal mass in resistant hypertension, a lung nodule in a smoker with weight loss), which changes urgency.",
      },
      claims: ["OTP-INF-010"],
    },
    {
      id: "malignancy",
      kind: "process",
      label: "Stratify malignancy risk by size, features and growth",
      from: [{ id: "test", verb: "is assessed by", type: "causes" }],
      predict: "Why does growth over time matter more than a single measurement for a small lung nodule?",
      why: {
        beginner: "Bigger, irregular or growing lumps are more worrying than small, smooth, stable ones.",
        student: "Organ-specific pathways combine size, density or composition, margins, growth on repeat imaging and patient risk (age, smoking, previous cancer) to place a lesion in discharge, surveillance or referral groups.",
      },
      claims: ["OTP-INF-010", "OTP-INF-020"],
    },
    {
      id: "function",
      kind: "process",
      label: "Check whether the lesion or result reflects organ dysfunction",
      from: [{ id: "test", verb: "is assessed by", type: "causes" }],
      why: {
        beginner: "Some lumps make hormones, and some odd blood results show an organ is struggling.",
        student: "Adrenal masses: screen for cortisol excess, catecholamine excess and, if hypertensive or hypokalaemic, aldosterone excess. Thyroid nodules: thyroid function. Laboratory incidentals (raised ALT, paraprotein, hypercalcaemia) need repeat and a cause.",
      },
      claims: ["OTP-INF-010", "OTP-INF-020"],
    },
    {
      id: "patient",
      kind: "process",
      label: "Weigh the patient's fitness, wishes and understanding",
      from: [{ id: "test", verb: "is shaped by", type: "causes" }],
      why: {
        beginner: "The plan should fit the person: what they want, and whether treatment would help them.",
        student: "Frailty, comorbidity and life expectancy affect whether surveillance or biopsy is worthwhile; shared decision making explains the likely benign nature and the reason for follow-up.",
      },
      claims: ["OTP-INF-010"],
    },
    {
      id: "clinical",
      kind: "sign",
      label: "Targeted features: hypertension, Cushingoid signs, neck lump, weight loss",
      from: [
        { id: "relevant", verb: "is supported by", type: "reveals" },
        { id: "function", verb: "is suggested by", type: "reveals" },
      ],
      why: {
        beginner: "Some clues in the history or examination show the finding is causing problems.",
        student: "Resistant hypertension or hypokalaemia (aldosterone), episodic headache, sweating and palpitations (catecholamines), central weight gain, thin skin and proximal weakness (cortisol), a palpable thyroid nodule or lymph nodes, weight loss or haemoptysis.",
      },
      claims: ["OTP-INF-010"],
    },
    {
      id: "results",
      kind: "lab",
      label: "Imaging features and screening tests sort benign from concerning",
      from: [
        { id: "malignancy", verb: "is resolved by", type: "reveals" },
        { id: "function", verb: "is resolved by", type: "reveals" },
      ],
      why: {
        beginner: "Further scans and blood tests usually show the finding is harmless; a few need a specialist.",
        student: "Benign features (fat-containing adrenal adenoma, simple cyst, calcified granuloma, stable size) allow discharge; indeterminate or suspicious features, growth or hormone excess lead to specialist referral or a multidisciplinary team.",
      },
      claims: ["OTP-INF-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Finding lost to follow-up, or a cascade of unnecessary tests",
      from: [
        { id: "malignancy", verb: "if mishandled leads to", type: "risk" },
        { id: "patient", verb: "if ignored leads to", type: "risk" },
      ],
      why: {
        beginner: "A finding nobody follows up can hide a cancer; chasing every harmless finding causes worry and harm from tests.",
        student: "Delayed cancer diagnosis when results are not reviewed or ownership is unclear; overdiagnosis, anxiety, radiation and biopsy complications when low-risk findings are overinvestigated.",
      },
      claims: ["OTP-INF-010"],
    },
  ],
  mindMap: [
    { label: "Imaging findings", items: ["Pulmonary nodule", "Adrenal mass", "Thyroid nodule", "Renal cyst or mass", "Liver lesion", "Pancreatic cyst", "Aortic dilatation"] },
    { label: "Laboratory findings", items: ["Raised ALT", "Paraprotein", "Hypercalcaemia", "Raised glucose or HbA1c", "Abnormal blood count"] },
    { label: "Assessment questions", items: ["Does it explain the symptoms?", "Malignancy risk", "Hormone excess", "Patient fitness and wishes"] },
    { label: "Outcomes", items: ["Reassure and discharge", "Surveillance imaging", "Further tests", "Specialist or MDT referral", "Urgent cancer pathway"] },
    { label: "Red flags", items: ["Growth on repeat imaging", "Irregular or solid features", "Weight loss or haemoptysis", "Signs of hormone excess", "Cancer history"] },
    { label: "Safety steps", items: ["Tell the patient", "Document clearly", "Named owner of follow-up", "Communicate with GP"] },
  ],
  presentation: {
    symptoms: [
      { text: "Is the finding linked to current symptoms (pain, weight loss, cough, headaches)?", node: "relevant", presents: ["weight-loss"] },
      { text: "Episodic headache, sweating and palpitations", node: "clinical", presents: ["palpitations", "headache"] },
      { text: "Smoking, previous cancer, family history, occupational exposure", node: "malignancy", claims: ["OTP-INF-020"] },
      { text: "The patient's understanding, worries and wishes about further tests", node: "patient" },
    ],
    signs: [
      { text: "Resistant hypertension", node: "clinical", presents: ["high-blood-pressure"] },
      { text: "Cushingoid features: central weight gain, thin skin, bruising, proximal weakness", node: "clinical", presents: ["weight-gain"] },
      { text: "Palpable thyroid nodule or lymph nodes", node: "clinical", presents: ["neck-lump"] },
      { text: "Frailty or major comorbidity that limits treatment options", node: "patient", presents: ["frailty"] },
    ],
    labs: [
      { text: "Low potassium with hypertension (possible aldosterone excess)", node: "function", presents: ["electrolyte-abnormalities"] },
      { text: "Benign or indeterminate imaging features on the report", node: "results", claims: ["OTP-INF-020"] },
      { text: "Abnormal cortisol suppression or raised metanephrines", node: "results", claims: ["OTP-INF-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Read the full report, compare with previous imaging, and take a targeted history and examination",
        shows: {
          beginner: "Whether the finding is new, growing, or linked to the person's symptoms.",
          student: "Old imaging showing stability for a long period is strongly reassuring; new symptoms or signs change urgency. Discuss with the radiologist if the report is unclear.",
        },
        node: "relevant",
        claims: ["OTP-INF-020"],
      },
      { test: "Repeat an unexpected blood result and check related tests", shows: "Confirms the abnormality and gives clues to a cause (for example liver screen for a raised ALT, calcium with parathyroid hormone).", node: "function", claims: ["OTP-INF-020"] },
    ],
    confirmatory: [
      { test: "Adrenal mass: overnight dexamethasone suppression test, plasma or urine metanephrines, and aldosterone and renin if hypertensive or hypokalaemic", shows: "Cortisol, catecholamine or aldosterone excess.", node: "results", claims: ["OTP-INF-020"] },
      { test: "Organ-specific imaging (dedicated adrenal CT or MRI, thyroid ultrasound, repeat CT for lung nodules) per the structured pathway", shows: "Lipid content, composition, margins and growth that place the lesion in a risk group.", node: "results", claims: ["OTP-INF-020"] },
    ],
    definitive: [
      { test: "Specialist or multidisciplinary team review, with biopsy only when it will change management", shows: "Tissue diagnosis or a surveillance plan for indeterminate lesions.", node: "malignancy", claims: ["OTP-INF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Act on the whole report: never discharge without addressing an incidental finding that has been flagged", claims: ["OTP-INF-020"] },
      { action: "Explain the finding honestly and proportionately, avoiding both false reassurance and alarm", claims: ["OTP-INF-020"] },
    ],
    firstLine: [
      { action: "Document the finding, the plan and a named person or team responsible for follow-up; include it clearly in the discharge letter to the GP", claims: ["OTP-INF-020"] },
      { action: "Apply the organ-specific pathway: discharge clearly benign lesions, arrange surveillance or further tests for indeterminate ones", claims: ["OTP-INF-020"] },
    ],
    definitive: [
      { action: "Refer suspicious lesions, functional adrenal masses or growing nodules to the relevant specialist or multidisciplinary team", claims: ["OTP-INF-020"] },
      { action: "Treat the underlying cause of a laboratory incidental finding once confirmed", claims: ["OTP-INF-020"] },
    ],
    escalation: [
      { action: "Features of cancer (growth, suspicious morphology, systemic symptoms): use the urgent suspected cancer pathway", claims: ["OTP-INF-020"] },
      { action: "Signs of catecholamine excess: specialist input before any biopsy or surgery on an adrenal mass", claims: ["OTP-INF-020"] },
    ],
  },
  reasoning: [
    { answer: "Benign lesions and minor laboratory variation are common in healthy people, especially with age; the requester owns the whole result." },
    { answer: "A test for one question shows another abnormality, which may be harmless, an early cancer or a sign of organ dysfunction." },
    { answer: "If mishandled, a cancer is diagnosed late or the patient is harmed by unnecessary tests, worry and procedures." },
    { answer: "Through the report itself; sometimes symptoms or signs (hypertension, hypokalaemia, weight loss) show it is not truly incidental." },
    { answer: "Most likely: benign lesion (adenoma, cyst, granuloma) or transient lab variation. Dangerous: primary or metastatic cancer, phaeochromocytoma, hormone excess, a condition explaining the symptoms." },
    { answer: "Growth, irregular or solid features, systemic symptoms, a cancer history, signs of hormone excess." },
    { answer: "Confirm relevance, stratify risk with the organ pathway, test function where relevant, tell the patient, document and assign follow-up." },
    { answer: "Patient frailty or wishes may make surveillance inappropriate; hormone excess or suspicious features move the plan to specialist care." },
  ],
  twist: {
    change: "The same woman's adrenal lesion measures much larger, is heterogeneous and of high density on CT, and she has lost weight over three months.",
    consequence: "Adrenocortical carcinoma or a metastasis becomes a real concern. She needs urgent specialist referral to the adrenal multidisciplinary team, hormone screening (including catecholamines before any intervention) and staging, rather than routine follow-up.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the more scans a population receives, the more incidental findings are found, and why most of them are benign.",
      prompt: "Think about how common harmless lesions are and what imaging resolution does.",
      keyPoints: ["Benign lesions are common and rise with age", "Higher resolution detects smaller lesions", "Pre-test probability of cancer in any one finding is low", "Overdiagnosis follows from treating harmless findings", "Structured pathways balance missed cancer against harm"],
      model: "Benign lesions such as adenomas, cysts and old granulomas are common, especially with age. Modern scanners resolve smaller lesions, so more of these are seen. Because harmless lesions vastly outnumber early cancers, the probability that any single finding is malignant is low, and investigating all of them causes harm through anxiety, radiation and procedures. Structured pathways use size, features and growth to focus effort on the few that matter.",
      rule: "Common things are usually harmless; growth and features find the exceptions.",
    },
    q2: {
      kind: "recognition",
      stem: "A 48-year-old man has a CT for abdominal trauma showing an adrenal mass. He mentions episodes of pounding headache, sweating and palpitations, and his blood pressure is 182/104 mmHg. A biopsy of the mass is being planned.",
      prompt: "What dangerous possibility must be excluded first, and why?",
      keyPoints: ["Phaeochromocytoma", "Catecholamine excess symptoms", "Measure plasma or urine metanephrines", "Biopsy or surgery can precipitate a hypertensive crisis", "Specialist preparation before intervention"],
      model: "Phaeochromocytoma. His episodic symptoms and severe hypertension suggest catecholamine excess. Metanephrines must be measured before any biopsy or surgery, because manipulating the tumour can release catecholamines and cause a hypertensive crisis; an adrenal biopsy is rarely needed and specialist preparation is required.",
      answerLabel: "Phaeochromocytoma",
      rule: "Adrenal mass: exclude phaeochromocytoma before touching it.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 55-year-old man's CT shows a small adrenal mass with low density consistent with fat content. He is normotensive, potassium is normal and he has no symptoms.",
      lead: "Which is the most likely nature of the lesion?",
      options: [
        { text: "Benign adrenal adenoma", why: "Correct. Small, lipid-rich and asymptomatic fits a benign adenoma; hormone screening is still done." },
        { text: "Adrenocortical carcinoma", why: "Usually large, heterogeneous and of high density.", errorType: "discrimination" },
        { text: "Phaeochromocytoma", why: "Usually not lipid-rich and often with catecholamine symptoms; still screened for.", errorType: "discrimination" },
        { text: "Adrenal metastasis", why: "More likely with a known cancer and non-lipid-rich features.", errorType: "reading" },
        { text: "Adrenal haemorrhage", why: "Seen after trauma, sepsis or anticoagulation with a different appearance.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Imaging features and size stratify the risk; lipid-rich small lesions are almost always benign adenomas, but function is still checked.",
      rule: "Small and fatty on CT: probably an adenoma.",
    },
    q4: {
      kind: "investigation",
      stem: "A 63-year-old woman with an incidental adrenal mass has well-controlled blood pressure and normal potassium. Imaging features are benign.",
      lead: "Which test assesses the most important hormone excess to exclude in every adrenal incidentaloma?",
      options: [
        { text: "Overnight dexamethasone suppression test", why: "Correct. Screens for autonomous cortisol secretion, which is often clinically subtle." },
        { text: "Aldosterone and renin in every patient regardless of blood pressure", why: "Usually reserved for hypertension or hypokalaemia.", errorType: "application" },
        { text: "Random serum cortisol", why: "Too variable to exclude cortisol excess.", errorType: "knowledge" },
        { text: "Short Synacthen test", why: "Tests for adrenal insufficiency, not excess.", errorType: "mechanism" },
        { text: "CT-guided biopsy", why: "Rarely indicated and does not assess function.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Every adrenal incidentaloma is screened for cortisol excess and phaeochromocytoma; aldosterone is added when blood pressure or potassium suggest it.",
      rule: "Adrenal incidentaloma: test for cortisol and catecholamines.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old man is about to be discharged after treatment for pneumonia. The CT report mentions a small solid lung nodule 'for follow-up'. Nobody has mentioned it to him.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Tell him about the nodule, document a follow-up plan with a named owner, and include it clearly in the discharge letter", why: "Correct. Lost incidental findings are a common cause of delayed cancer diagnosis." },
        { text: "Leave it for the GP to notice in the report", why: "Unclear ownership is how findings are lost.", errorType: "application" },
        { text: "Arrange an urgent bronchoscopy before discharge", why: "Disproportionate for a small nodule; follow the structured pathway.", errorType: "threshold" },
        { text: "Do not mention it to avoid worrying him", why: "Patients have a right to know; non-disclosure undermines follow-up.", errorType: "application" },
        { text: "Repeat CT before he leaves", why: "Surveillance intervals are set by the pathway; immediate repeat adds nothing.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The clinician who requested the scan owns the finding: explain it, document it and make sure follow-up is arranged.",
      rule: "Incidental finding: tell, document, assign.",
      safetyCritical: true,
    },
  },
  levels: {
    "A test done for another reason shows an unexpected finding": { beginner: "A test finds something by chance" },
    "Decide whether the finding explains the symptoms": { beginner: "Is it the cause of the problem?" },
    "Stratify malignancy risk by size, features and growth": { beginner: "How likely is it to be cancer?" },
    "Check whether the lesion or result reflects organ dysfunction": { beginner: "Is it making hormones or causing harm?" },
    "Weigh the patient's fitness, wishes and understanding": { beginner: "What the person wants and can manage" },
    "Targeted features: hypertension, Cushingoid signs, neck lump, weight loss": { beginner: "Clues that it matters" },
    "Imaging features and screening tests sort benign from concerning": { beginner: "More tests sort harmless from worrying" },
    "Finding lost to follow-up, or a cascade of unnecessary tests": { beginner: "Missed, or over-tested" },
  },
  enquiry: {
    opening: "Each year more scans are done, and more harmless lumps are found that would never have caused trouble.",
    questions: [
      {
        question: "Does finding and following up incidentalomas improve health overall, or mainly add tests and worry?",
        status: "debated",
        answer: {
          beginner: "Finding a few early cancers helps those people, but many others have extra tests for lumps that were harmless. Experts disagree on where the balance lies.",
          student: "Early detection benefits some patients, but the low malignancy rate means many people undergo surveillance, biopsy and anxiety for benign lesions. Structured pathways aim to discharge low-risk lesions early; their net benefit depends on lesion type and population.",
          advanced: "Outcome data comparing surveillance strategies are limited; most pathways derive from cohort data and expert consensus, and harms (incidental findings on the surveillance scans themselves, radiation, procedures) are less consistently recorded than cancers detected.",
        },
        discriminate: "Comparing outcomes, harms and costs between populations or eras with different follow-up thresholds for the same incidental lesion.",
        limits: "Hard to randomise; benefits and harms are measured over different timescales.",
        claims: ["OTP-INF-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-INF-010", text: "Definition and common types of incidental imaging and laboratory findings; prevalence of benign lesions with age; features suggesting malignancy (size, morphology, growth, patient risk); functional adrenal lesions (cortisol, catecholamine and aldosterone excess) and their clinical features; overdiagnosis and cascade harms; patient-centred decision making; and the debate about net benefit of follow-up. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-INF-020", text: "Approach to incidental findings: read the whole report and compare with previous imaging, targeted history and examination, repeat unexpected blood results, organ-specific structured pathways (lung nodules, adrenal, thyroid, renal cysts), adrenal incidentaloma screening with overnight dexamethasone suppression and metanephrines plus aldosterone and renin if hypertensive or hypokalaemic, exclusion of phaeochromocytoma before intervention, biopsy only when it changes management, specialist or multidisciplinary team referral, urgent suspected cancer pathway for suspicious features, and telling the patient, documenting and assigning a named owner for follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
