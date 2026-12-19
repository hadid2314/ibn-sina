import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Brain tumours, primary and secondary. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against a guideline.
 */
export const brainTumoursPrimaryAndSecondary: TopicPage = {
  slug: "brain-tumours-primary-and-secondary",
  vignette: {
    text:
      "A 58-year-old woman has had six weeks of headache that is worst when she wakes and eases after she has been up for an hour. Bending forward and coughing make it worse. Her husband says she has become forgetful and has twice walked into the door frame on her left side. She was treated for breast cancer four years ago. Fundoscopy shows blurred disc margins.",
    question: "Which features of this headache point to raised pressure inside the skull, and what is the likeliest cause given her history?",
    reveal:
      "A space-occupying lesion with raised intracranial pressure, most likely brain metastases from breast cancer. A growing mass and the oedema around it take up room in a rigid skull, so pressure rises, most of all after a night lying flat. She needs urgent brain imaging with contrast, dexamethasone for symptomatic oedema, and discussion at a neuro-oncology multidisciplinary team meeting.",
  },
  summary: {
    beginner:
      "A brain tumour is a lump of abnormal cells growing inside the skull. Some start in the brain or its coverings (primary); more often in adults they have spread from a cancer elsewhere, such as the lung or breast (secondary). The lump presses on the brain, causing headaches, fits, or slowly worsening weakness, speech or personality change.",
    student:
      "In adults, metastases are the commonest intracranial tumours; the usual primaries are lung, breast, melanoma, kidney and colorectal. The commonest primary tumours are gliomas (glioblastoma is the most frequent and most aggressive), meningiomas (usually benign, arising from the meninges), pituitary adenomas and vestibular schwannomas. Tumours present with progressive focal deficit, seizures, features of raised intracranial pressure (ICP) or cognitive and personality change. Investigation is contrast-enhanced MRI, a search for a primary if metastasis is suspected, and usually tissue diagnosis. Treatment is dexamethasone for oedema, seizure control, and surgery, radiotherapy and chemotherapy as decided by a specialist multidisciplinary team.",
    advanced:
      "Primary tumours are now classified by integrated histology and molecular markers, for example IDH mutation and 1p/19q codeletion in adult diffuse gliomas and MGMT promoter methylation as a predictor of response to temozolomide in glioblastoma. Headache as the only symptom is an uncommon presentation of a tumour; most patients have another feature by the time of diagnosis. In children most tumours are infratentorial (pilocytic astrocytoma, medulloblastoma, ependymoma) and present with hydrocephalus and ataxia.",
  },
  normal: {
    beginner: "The skull is a rigid box holding brain, blood and a watery fluid. There is very little spare room.",
    student:
      "The Monro-Kellie doctrine: the skull has a fixed volume shared by brain, blood and cerebrospinal fluid (CSF). A rise in one must be matched by a fall in another or pressure rises. The blood-brain barrier normally keeps plasma proteins and fluid out of the brain interstitium.",
    advanced: "Compliance is non-linear: early volume is buffered by displacing CSF and venous blood, after which small additions cause large pressure rises and falls in cerebral perfusion pressure.",
  },
  keyPoints: [
    "In adults, a brain tumour is more often a metastasis than a primary.",
    "Three ways to present: progressive focal deficit, seizures, raised intracranial pressure.",
    "New-onset focal seizure in an adult needs brain imaging.",
    "Dexamethasone reduces vasogenic oedema and often improves symptoms within days.",
    "Avoid steroids before biopsy if lymphoma is suspected, unless the patient is deteriorating.",
  ],
  mechanism: [
    {
      id: "origin",
      kind: "trigger",
      label: "Tumour arises in the brain or spreads to it",
      why: {
        beginner: "Cells in the brain or its coverings start growing out of control, or cancer cells arrive in the blood from elsewhere.",
        student: "Primary: glial cells, meninges, pituitary, nerve sheath. Secondary: haematogenous spread, lodging at the grey-white junction. Risk factors for primaries include ionising radiation and rare genetic syndromes (neurofibromatosis, Li-Fraumeni); most have no identifiable cause.",
      },
      claims: ["NEU-BT-010"],
    },
    {
      id: "growth",
      kind: "process",
      label: "Mass grows and invades or compresses brain",
      from: [{ id: "origin", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Some tumours push the brain aside; others grow into it like roots.",
        student: "Meningiomas and metastases are well demarcated and compress; diffuse gliomas infiltrate along white matter tracts, which is why complete excision is rarely possible.",
      },
      claims: ["NEU-BT-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Leaky tumour vessels cause vasogenic oedema",
      from: [{ id: "growth", verb: "with new abnormal vessels causes", type: "causes" }],
      predict: "Tumour vessels lack a blood-brain barrier. What happens to fluid, and to intravenous contrast?",
      why: {
        beginner: "The tumour's blood vessels leak, so fluid soaks into the brain around it and adds to the swelling.",
        student: "Tumour angiogenesis produces vessels without tight junctions; plasma leaks into white matter. The same leak explains contrast enhancement. Corticosteroids reduce this permeability.",
      },
      claims: ["NEU-BT-010"],
    },
    {
      id: "icp",
      kind: "process",
      label: "Raised intracranial pressure",
      from: [
        { id: "growth", verb: "adds volume, causing", type: "causes" },
        { id: "oedema", verb: "adds further to", type: "worsens" },
      ],
      why: {
        beginner: "The lump and the swelling take up room the skull cannot give.",
        student: "Mass plus oedema, sometimes with obstructive hydrocephalus (especially posterior fossa tumours), exceed compensatory reserve.",
      },
      claims: ["NEU-BT-010"],
    },
    {
      id: "headache",
      kind: "symptom",
      label: "Morning headache, vomiting, visual obscurations",
      from: [{ id: "icp", verb: "is felt as", type: "causes" }],
      why: "Worse on waking, lying flat, coughing or straining; vomiting may occur without nausea. Papilloedema develops with sustained pressure.",
      claims: ["NEU-BT-010"],
    },
    {
      id: "focal",
      kind: "sign",
      label: "Progressive focal deficit or personality change",
      from: [{ id: "growth", verb: "damages local function, causing", type: "causes" }],
      why: {
        beginner: "Whatever job that part of the brain does slowly gets worse over weeks.",
        student: "Site predicts the deficit: frontal (personality, executive function, contralateral weakness), temporal (memory, dysphasia, upper quadrantanopia), parietal (sensory inattention, lower quadrantanopia), occipital (hemianopia), cerebellar (ataxia). Progression over weeks distinguishes it from stroke.",
      },
      claims: ["NEU-BT-010"],
    },
    {
      id: "seizure",
      kind: "symptom",
      label: "Seizures",
      from: [{ id: "growth", verb: "irritates cortex, causing", type: "causes" }],
      why: "Focal seizures, with or without spread to bilateral tonic-clonic; commoner with slow-growing cortical tumours such as low-grade gliomas.",
      claims: ["NEU-BT-010"],
    },
    {
      id: "mri",
      kind: "lab",
      label: "Enhancing mass with oedema on MRI",
      from: [{ id: "oedema", verb: "is seen as", type: "reveals" }],
      why: "Glioblastoma: irregular ring enhancement with central necrosis, often crossing the corpus callosum. Metastases: often multiple, at the grey-white junction, with disproportionate oedema. Meningioma: extra-axial, uniformly enhancing, with a dural tail.",
      claims: ["NEU-BT-010"],
    },
    {
      id: "herniation",
      kind: "complication",
      label: "Brain herniation",
      from: [{ id: "icp", verb: "if unrelieved leads to", type: "risk" }],
      why: "Uncal herniation compresses the third nerve (fixed dilated pupil) and midbrain; tonsillar herniation compresses the medulla. Bradycardia, hypertension and irregular breathing (Cushing's response) are late.",
      claims: ["NEU-BT-010"],
    },
  ],
  mindMap: [
    { label: "Secondary from", items: ["Lung", "Breast", "Melanoma", "Kidney", "Colorectal"] },
    { label: "Primary in adults", items: ["Glioblastoma", "Lower-grade glioma", "Meningioma", "Pituitary adenoma", "Vestibular schwannoma", "Primary CNS lymphoma"] },
    { label: "Primary in children", items: ["Pilocytic astrocytoma", "Medulloblastoma", "Ependymoma", "Craniopharyngioma"] },
    { label: "Presentations", items: ["Raised intracranial pressure", "Seizures", "Progressive focal deficit", "Personality or cognitive change"] },
    { label: "Treatment", items: ["Dexamethasone", "Anti-seizure medicine", "Surgery", "Radiotherapy", "Chemotherapy", "Palliative care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Headache worse on waking, coughing or bending", node: "headache", presents: ["headache"] },
      { text: "Vomiting, sometimes without nausea", node: "headache", presents: ["vomiting"] },
      { text: "New seizure in an adult", node: "seizure", presents: ["fits-seizures"] },
      { text: "Change in personality, behaviour or memory noticed by family", node: "focal", presents: ["behaviour-personality-change", "memory-loss"] },
      { text: "Gradually worsening weakness, speech or vision", node: "focal", presents: ["limb-weakness", "vision-change-loss-acute-and-gradual"] },
    ],
    signs: [
      { text: "Papilloedema", node: "icp" },
      { text: "Focal signs: hemiparesis, dysphasia, visual field defect, ataxia", node: "focal", presents: ["unsteadiness"] },
      { text: "Fixed dilated pupil or falling conscious level", node: "herniation", presents: ["decreased-loss-of-consciousness"] },
      { text: "Signs of a primary cancer: breast lump, skin lesion, chest signs, weight loss", node: "origin", presents: ["weight-loss"] },
    ],
    labs: [
      { text: "Enhancing lesion with surrounding oedema on contrast MRI", node: "mri" },
      { text: "Blood tests are usually normal; hyponatraemia may complicate the picture", node: "origin" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urgent brain imaging: MRI with contrast (CT if MRI is unavailable or the patient is unwell)",
        shows: {
          beginner: "A scan shows where the lump is, how big it is and how much swelling surrounds it.",
          student: "Site, number, enhancement pattern, oedema, hydrocephalus and midline shift. Progressive neurological deficit or new seizure with suspected tumour warrants urgent imaging or referral on a suspected cancer pathway.",
        },
        node: "mri",
        claims: ["NEU-BT-001", "NEU-BT-020"],
      },
      { test: "Full neurological examination including fundoscopy and visual fields", shows: "Localises the lesion and identifies papilloedema.", node: "focal", claims: ["NEU-BT-020"] },
    ],
    confirmatory: [
      { test: "CT chest, abdomen and pelvis, with examination of breasts and skin, when metastasis is suspected", shows: "Identifies a primary cancer and other sites that may be easier to biopsy.", node: "origin", claims: ["NEU-BT-020"] },
    ],
    definitive: [
      { test: "Tissue diagnosis by biopsy or resection, with histology and molecular markers", shows: "Tumour type and grade, which determine treatment and prognosis. Not always needed where there is a known cancer and typical metastases.", node: "growth", claims: ["NEU-BT-001", "NEU-BT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Dexamethasone for symptomatic oedema, with gastric protection and glucose monitoring; reduce to the lowest effective dose", detail: "If primary central nervous system lymphoma is possible, steroids are withheld until biopsy unless the patient is deteriorating, because they can shrink the tumour and make the biopsy non-diagnostic.", claims: ["NEU-BT-020"] },
      { action: "Treat seizures and start an anti-seizure medicine after a seizure; routine prophylaxis is not given to those who have never had one", claims: ["NEU-BT-020"] },
    ],
    firstLine: [
      { action: "Referral to the neuro-oncology multidisciplinary team; a named key worker and clear information for the patient and family", claims: ["NEU-BT-001"] },
      { action: "Glioblastoma in a fit patient (Karnofsky 70 or more): maximal safe resection, or biopsy if resection is not possible, then radiotherapy with concomitant and adjuvant temozolomide (60 Gy in 30 fractions up to about age 70; 40 Gy in 15 fractions over about 70, offered if MGMT is methylated)", claims: ["NEU-BT-001"] },
      { action: "Metastases: surgery or stereotactic radiosurgery or radiotherapy for a single metastasis (no adjuvant whole-brain radiotherapy); stereotactic treatment for multiple metastases if extracranial disease is controlled and Karnofsky is 70 or more; systemic therapy for sensitive tumours; no whole-brain radiotherapy in non-small-cell lung cancer unsuitable for local treatment with Karnofsky under 70", claims: ["NEU-BT-001", "NEU-BT-020"] },
    ],
    definitive: [
      { action: "Meningioma: observation with interval imaging if small and asymptomatic; surgery if symptomatic or growing, with radiotherapy for residual or higher-grade disease", claims: ["NEU-BT-001", "NEU-BT-020"] },
      { action: "Driving: the patient must stop driving and tell the DVLA; rehabilitation, psychological support and early palliative care involvement", claims: ["NEU-BT-020"] },
    ],
    escalation: [
      { action: "Falling conscious level, pupil change or acute hydrocephalus: emergency neurosurgical review, high-dose dexamethasone, and temporising measures such as osmotherapy under specialist direction", claims: ["NEU-BT-020"] },
    ],
  },
  reasoning: [
    { answer: "The skull is a fixed box shared by brain, blood and CSF, and the blood-brain barrier keeps fluid out of brain tissue." },
    { answer: "A primary or metastatic mass grows, and its leaky vessels add vasogenic oedema." },
    { answer: "Local cortex fails or fires abnormally, and total volume exceeds what the skull can buffer, so pressure rises." },
    { answer: "Progressive focal deficit over weeks, new seizures, pressure headache with vomiting or papilloedema, or personality change." },
    { answer: "Brain abscess, stroke, subdural haematoma, demyelination, idiopathic intracranial hypertension, dementia or depression." },
    { answer: "Reduced conscious level, a dilating pupil, or headache with vomiting and papilloedema need same-day imaging and neurosurgical advice." },
    { answer: "Shrink the oedema with dexamethasone, control seizures, obtain tissue, then surgery, radiotherapy and chemotherapy by tumour type." },
    { answer: "Known cancer and multiple lesions suggest metastases and a different pathway; possible lymphoma means holding steroids before biopsy; frailty shifts the aim to comfort." },
  ],
  twist: {
    change: "Imaging in a 70-year-old with similar symptoms shows a homogeneously enhancing lesion beside the ventricles, and the radiologist suggests primary central nervous system lymphoma.",
    consequence: "Dexamethasone is held, unless she is deteriorating, until a biopsy has been taken: lymphoma can melt away on steroids and leave a non-diagnostic sample. Treatment is chemotherapy based, not surgical resection.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the headache of a brain tumour is typically worse on waking and improves with dexamethasone.",
      prompt: "Think about posture, carbon dioxide and leaky vessels.",
      keyPoints: ["Lying flat reduces venous drainage", "Carbon dioxide rises slightly in sleep and dilates cerebral vessels", "Both raise intracranial volume when compliance is exhausted", "Steroids reduce capillary leak and vasogenic oedema"],
      model: "Overnight, lying flat reduces venous drainage from the head and mild hypoventilation raises carbon dioxide, dilating cerebral vessels. In a skull with no reserve these small volume increases raise pressure, which eases after getting up. Dexamethasone reduces leak from tumour vessels, shrinking the oedema and lowering pressure.",
      rule: "A full box feels every extra millilitre.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old smoker has three weeks of worsening left-sided clumsiness and one episode of jerking of the left hand. CT shows three enhancing lesions at the grey-white junction with marked oedema.",
      prompt: "What is the likeliest diagnosis and the next investigation?",
      keyPoints: ["Multiple lesions at the grey-white junction", "Disproportionate oedema", "Brain metastases, lung primary likely", "CT chest, abdomen and pelvis"],
      model: "Brain metastases, most likely from lung cancer. Multiple enhancing lesions at the grey-white junction with marked oedema are typical. Staging CT of chest, abdomen and pelvis looks for the primary.",
      answerLabel: "Brain metastases",
      rule: "Multiple lesions: look for the primary.",
    },
    q3: {
      kind: "management",
      stem: "A 55-year-old man has a ring-enhancing right frontal mass with marked surrounding oedema on MRI. He has a severe morning headache and mild left arm weakness. He is alert.",
      lead: "Which treatment is most likely to improve his symptoms over the next few days?",
      options: [
        { text: "Dexamethasone", why: "Correct. It reduces vasogenic oedema around the tumour." },
        { text: "Intravenous mannitol", why: "A temporising measure for impending herniation, not routine symptom control.", errorType: "application" },
        { text: "Prophylactic levetiracetam", why: "Anti-seizure medicines are not started before a first seizure and do not reduce oedema.", errorType: "knowledge" },
        { text: "Acetazolamide", why: "Used in idiopathic intracranial hypertension, not tumour oedema.", errorType: "discrimination" },
        { text: "Regular codeine", why: "Treats pain poorly here and does not address the cause.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Symptoms in tumour patients are often due more to oedema than to the tumour itself, and respond quickly to corticosteroids.",
      rule: "Tumour oedema: dexamethasone.",
    },
    q4: {
      kind: "investigation",
      stem: "A 47-year-old woman has her first seizure, which began with twitching of the right face before she lost consciousness. She has recovered fully. Blood tests and ECG are normal.",
      lead: "Which investigation is most important?",
      options: [
        { text: "MRI brain", why: "Correct. A focal-onset first seizure in an adult suggests a structural lesion." },
        { text: "Lumbar puncture", why: "Not indicated without features of infection, and unsafe before imaging.", errorType: "sequencing" },
        { text: "Tilt-table test", why: "Investigates syncope; the focal onset indicates a seizure.", errorType: "discrimination" },
        { text: "Serum prolactin", why: "Unreliable and does not identify the cause.", errorType: "knowledge" },
        { text: "No investigation unless it recurs", why: "A structural cause must be excluded after a first focal seizure.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Focal onset localises to one hemisphere. In adults, tumour, stroke and other structural lesions need excluding.",
      rule: "Adult-onset focal seizure: image the brain.",
    },
    q5: {
      kind: "discrimination",
      stem: "An MRI in a 60-year-old woman, done for dizziness, shows a 2 cm uniformly enhancing mass attached to the dura over the convexity, with a dural tail and no oedema.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Meningioma", why: "Correct. Extra-axial, dural-based, homogeneously enhancing with a dural tail; often incidental." },
        { text: "Glioblastoma", why: "Intra-axial with irregular ring enhancement and necrosis.", errorType: "discrimination" },
        { text: "Metastasis", why: "Usually intra-axial at the grey-white junction with marked oedema.", errorType: "discrimination" },
        { text: "Brain abscess", why: "Ring-enhancing with a non-enhancing centre and oedema.", errorType: "reading" },
        { text: "Vestibular schwannoma", why: "Arises at the cerebellopontine angle and presents with unilateral hearing loss.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Small asymptomatic meningiomas are common incidental findings and are often simply observed.",
      rule: "Dural tail: meningioma.",
    },
  },
  levels: {
    "Tumour arises in the brain or spreads to it": { beginner: "A growth starts in the brain or spreads there" },
    "Mass grows and invades or compresses brain": { beginner: "The lump grows and presses on the brain" },
    "Leaky tumour vessels cause vasogenic oedema": { beginner: "Leaky vessels make the brain around it swell" },
    "Raised intracranial pressure": { beginner: "Pressure builds inside the skull" },
    "Morning headache, vomiting, visual obscurations": { beginner: "Morning headache and sickness" },
    "Progressive focal deficit or personality change": { beginner: "Slowly worsening weakness, speech or character" },
    "Seizures": { beginner: "Fits" },
    "Enhancing mass with oedema on MRI": { beginner: "The lump and swelling show on a scan" },
    "Brain herniation": { beginner: "The brain is squeezed downwards" },
  },
  enquiry: {
    opening: "Cancers spread to the brain often, yet the brain's own cancers almost never spread out of it.",
    questions: [
      {
        question: "Why does glioblastoma come back even after a surgeon removes everything visible on the scan?",
        status: "established",
        answer: {
          beginner: "Its cells creep far into normal-looking brain, beyond what a scan or the surgeon's eye can see, so some are always left behind.",
          student: "Diffuse gliomas infiltrate along white matter tracts well beyond the enhancing margin. Resection reduces bulk and provides tissue, but microscopic disease remains, which is why radiotherapy and temozolomide follow surgery and why recurrence is usually close to the resection cavity.",
          advanced: "Infiltrating cells, tumour heterogeneity and a blood-brain barrier that limits drug delivery all contribute. Why some cells resist chemoradiation is still being worked out; MGMT promoter methylation explains part of the variation in temozolomide response.",
        },
        discriminate: "If infiltration beyond the visible margin is the explanation, recurrences should cluster within a short distance of the cavity, and wider treatment fields should delay them.",
        limits: "Imaging cannot yet show the true edge of the tumour, so the extent of infiltration in a living patient is inferred.",
        claims: ["NEU-BT-010"],
      },
    ],
  },
  sources: [S.ng99, S.ukGuidance, S.textbook],
  claims: [
    { id: "NEU-BT-010", text: "Relative frequency of metastases and primary tumour types in adults and children, usual primary sites, the Monro-Kellie doctrine, vasogenic oedema from abnormal tumour vessels, localising features by lobe, seizure and pressure symptoms, typical imaging appearances, herniation syndromes, molecular markers in glioma and the infiltrative growth of diffuse gliomas. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "NEU-BT-001", text: "NICE NG99 (over 16s): standard structural MRI (T2, FLAIR, DWI, T1 before and after contrast) as the first test for suspected glioma, meningioma or brain metastases; biopsy for histological and molecular diagnosis when resection is not appropriate; for glioblastoma with Karnofsky 70 or more, maximal safe resection or biopsy then radiotherapy with concomitant and adjuvant temozolomide (60 Gy in 30 fractions up to about 70; 40 Gy in 15 fractions over about 70 if MGMT methylated, considered if not); meningioma managed by grade and extent of excision; single metastasis: surgery or stereotactic treatment without adjuvant whole-brain radiotherapy; multiple metastases: stereotactic treatment if extracranial disease controlled and Karnofsky 70 or more; no whole-brain radiotherapy for NSCLC metastases unsuitable for local treatment with Karnofsky under 70; a named key worker for each person.", source: "nice-ng99", locator: "Recommendations 1.1.1-1.1.3, 1.2.3-1.2.23, 1.4.1-1.4.6, 1.6.1-1.6.3, 1.7.1-1.7.8, 1.9.5", review: "unreviewed" },
    { id: "NEU-BT-020", text: "CT when MRI is unavailable, neurological examination, staging CT for a primary, dexamethasone for oedema, anti-seizure medicine, DVLA rules, palliative care and emergency management of raised pressure. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
