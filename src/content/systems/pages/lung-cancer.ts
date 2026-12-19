import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lung cancer. Teaching draft, not clinically reviewed.
 * Referral, staging and treatment points are general UK teaching and have not been checked against NICE.
 */
export const lungCancer: TopicPage = {
  slug: "lung-cancer",
  vignette: {
    text:
      "A 68-year-old retired bus driver who has smoked since his teens has had a cough for two months that sounds different from his usual morning cough. Twice this week he has seen streaks of blood in his sputum. He has lost 6 kg without trying and his voice has become hoarse. His fingertips are clubbed.",
    question: "Which of these features come from the mass itself, and which tell you it has spread beyond the airway?",
    reveal:
      "Lung cancer until proven otherwise. A tumour growing in a bronchus irritates the airway (changed cough) and bleeds (haemoptysis). Hoarseness suggests the left recurrent laryngeal nerve has been caught in the mediastinum, which means local spread. He needs an urgent chest radiograph and a suspected cancer referral, then contrast-enhanced CT, a tissue diagnosis and staging before the multidisciplinary team chooses treatment.",
  },
  summary: {
    beginner:
      "Lung cancer is a growth that starts in the lining of the airways, nearly always after years of smoking. It causes a cough that will not go, blood in the spit, breathlessness and weight loss. A chest X-ray and a scan find it, and a small sample shows which type it is. Caught early it can be removed; later, treatment aims to control it and ease symptoms.",
    student:
      "Lung cancer is divided into non-small cell lung cancer (NSCLC: adenocarcinoma, squamous cell carcinoma, large cell) and small cell lung cancer (SCLC). Smoking is the main cause; asbestos and radon add risk. Features: persistent cough, haemoptysis, breathlessness, chest pain, weight loss, clubbing, and signs of local invasion (hoarseness, superior vena cava obstruction, Horner syndrome) or paraneoplastic syndromes (hyponatraemia from the syndrome of inappropriate antidiuretic hormone secretion (SIADH), hypercalcaemia). Urgent chest radiograph, then contrast-enhanced computed tomography (CT), tissue diagnosis and positron emission tomography CT (PET-CT) for staging if cure is possible. Early NSCLC: surgery or radical radiotherapy. SCLC: chemotherapy with radiotherapy. Treatment is decided by a multidisciplinary team using stage, histology, molecular markers and fitness.",
    advanced:
      "The NSCLC and SCLC split is a simplification: adenocarcinoma is now subdivided by driver mutation (for example EGFR, ALK) and by PD-L1 expression, which decide systemic treatment more than the microscopic type does. Adenocarcinoma is the commonest type and the usual one in people who have never smoked. SCLC is a neuroendocrine tumour that has usually spread by the time it is found, so surgery is rarely possible. Stage for stage, fitness (performance status and lung function) often limits treatment more than the tumour does.",
  },
  normal: {
    beginner: "The airways are lined by a thin layer of cells that is replaced in an orderly way. Tiny hairs and mucus sweep dust and smoke particles back up and out.",
    student:
      "Bronchial epithelium is pseudostratified ciliated columnar with goblet cells, renewed from basal cells; alveoli are lined by type I and type II pneumocytes. Cell division is held in check by tumour suppressor genes and DNA repair.",
    advanced: "Chronic smoke exposure produces a field change: squamous metaplasia and dysplasia across the whole airway, which is why second primary tumours occur.",
  },
  keyPoints: [
    "Unexplained haemoptysis or a persistent changed cough in a smoker over 40: urgent chest radiograph and suspected cancer referral.",
    "A normal chest radiograph does not exclude lung cancer.",
    "Squamous: central, hypercalcaemia. Small cell: central, SIADH, early spread. Adenocarcinoma: peripheral, commonest, seen in never-smokers.",
    "Stage with contrast-enhanced CT, then PET-CT if treatment with curative intent is possible; always get tissue.",
    "Stridor, facial swelling, back pain with leg weakness or confusion with high calcium are oncological emergencies.",
  ],
  mechanism: [
    {
      id: "smoke",
      kind: "trigger",
      label: "Tobacco smoke, asbestos, radon",
      why: {
        beginner: "Chemicals in smoke damage the cells lining the airways every day for years.",
        student: "Carcinogens such as polycyclic hydrocarbons and nitrosamines form DNA adducts. Risk rises with pack-years and falls slowly after stopping. Asbestos multiplies the risk in smokers.",
      },
      claims: ["RESP-LC-010"],
    },
    {
      id: "mutation",
      kind: "process",
      label: "Accumulated mutations in airway epithelium",
      from: [{ id: "smoke", verb: "over years cause", type: "causes" }],
      why: {
        beginner: "Damage builds up in the cells' instructions until one cell stops obeying the signals that tell it when to divide.",
        student: "Loss of tumour suppressors (TP53, RB1) and activation of oncogenes (KRAS, EGFR). Metaplasia progresses through dysplasia to carcinoma.",
      },
      claims: ["RESP-LC-010"],
    },
    {
      id: "mass",
      kind: "process",
      label: "Tumour grows in a bronchus or the lung periphery",
      from: [{ id: "mutation", verb: "lead to", type: "causes" }],
      predict: "A tumour partly blocks a lobar bronchus. What happens to the lung beyond it?",
      why: {
        beginner: "The growth narrows the airway. Air and mucus are trapped behind it, so that part of the lung collapses or keeps getting infected.",
        student: "Central tumours (squamous, small cell) obstruct airways, causing collapse and recurrent pneumonia in the same lobe. Peripheral tumours (often adenocarcinoma) may be silent until large.",
      },
      claims: ["RESP-LC-010"],
    },
    {
      id: "cough",
      kind: "symptom",
      label: "Persistent cough, haemoptysis, breathlessness",
      from: [{ id: "mass", verb: "irritates and erodes the airway, causing", type: "causes" }],
      why: {
        beginner: "The growth tickles the airway and its fragile surface bleeds.",
        student: "Airway irritation, ulceration of tumour vessels, and loss of ventilated lung from collapse or effusion.",
      },
      claims: ["RESP-LC-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Mass, collapse or effusion on chest imaging",
      from: [{ id: "mass", verb: "is shown by", type: "reveals" }],
      why: "A rounded or spiculated opacity, hilar enlargement, lobar collapse or a pleural effusion. Small or central tumours can hide behind the heart or hilum, so a normal film does not exclude cancer.",
      claims: ["RESP-LC-010"],
    },
    {
      id: "invade",
      kind: "sign",
      label: "Local invasion: hoarseness, facial swelling, Horner syndrome",
      from: [{ id: "mass", verb: "spreads into nearby structures, causing", type: "causes" }],
      why: {
        beginner: "The growth presses on nerves and veins that run through the chest.",
        student: "Left recurrent laryngeal nerve (hoarseness), superior vena cava (facial and arm swelling, distended neck veins), sympathetic chain at the apex (ptosis, miosis, anhidrosis), brachial plexus (arm pain), phrenic nerve (raised hemidiaphragm).",
      },
      claims: ["RESP-LC-010"],
    },
    {
      id: "para",
      kind: "lab",
      label: "Paraneoplastic: low sodium or high calcium",
      from: [{ id: "mass", verb: "secretes hormones, causing", type: "causes" }],
      why: {
        beginner: "Some tumours release hormones that upset the salt or calcium level in the blood.",
        student: "Small cell: antidiuretic hormone (SIADH, hyponatraemia), adrenocorticotrophic hormone (Cushing syndrome), Lambert-Eaton myasthenic syndrome. Squamous: parathyroid hormone-related peptide (hypercalcaemia). Clubbing and hypertrophic pulmonary osteoarthropathy are commoner in NSCLC.",
      },
      claims: ["RESP-LC-010"],
    },
    {
      id: "mets",
      kind: "complication",
      label: "Metastases to brain, bone, liver, adrenals",
      from: [
        { id: "mass", verb: "seeds through blood and lymph to", type: "risk" },
        { id: "invade", verb: "signals a higher chance of", type: "risk" },
      ],
      why: {
        beginner: "Cancer cells travel in the blood and settle in other organs.",
        student: "Headache, seizures or focal signs; bone pain, fracture, spinal cord compression; deranged liver tests. Small cell has usually spread by diagnosis.",
      },
      claims: ["RESP-LC-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Smoking", "Asbestos", "Radon", "Pulmonary fibrosis", "Family history"] },
    { label: "Types", items: ["Adenocarcinoma", "Squamous cell carcinoma", "Large cell carcinoma", "Small cell carcinoma"] },
    { label: "Local effects", items: ["Recurrent laryngeal nerve palsy", "Superior vena cava obstruction", "Pancoast tumour", "Pleural effusion", "Lobar collapse"] },
    { label: "Paraneoplastic", items: ["SIADH", "Hypercalcaemia", "Ectopic ACTH", "Lambert-Eaton syndrome", "Clubbing"] },
    { label: "Treatment", items: ["Surgery", "Radical radiotherapy", "Chemotherapy", "Targeted therapy", "Immunotherapy", "Palliative care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cough lasting more than three weeks, or a change in a long-standing cough", node: "cough", presents: ["cough"] },
      { text: "Haemoptysis", node: "cough", presents: ["haemoptysis"] },
      { text: "Breathlessness or chest pain", node: "cough", presents: ["breathlessness", "chest-pain"] },
      { text: "Weight loss, loss of appetite, fatigue", node: "mets", presents: ["weight-loss", "fatigue"] },
      { text: "Hoarse voice", node: "invade", presents: ["hoarseness-and-voice-change"] },
      { text: "Bone pain, headache or new confusion", node: "mets", presents: ["headache"] },
    ],
    signs: [
      { text: "Finger clubbing", node: "para" },
      { text: "Supraclavicular or cervical lymph nodes", node: "mets", presents: ["lymphadenopathy"] },
      { text: "Fixed monophonic wheeze, or dullness and reduced breath sounds over collapse or effusion", node: "mass", presents: ["wheeze"] },
      { text: "Facial swelling and distended neck veins that do not empty", node: "invade" },
      { text: "Ptosis and a small pupil on one side with wasting of the small muscles of the hand", node: "invade" },
    ],
    labs: [
      { text: "Chest radiograph: mass, hilar enlargement, collapse or effusion", node: "xray" },
      { text: "Hyponatraemia (small cell) or hypercalcaemia (squamous, or bone metastases)", node: "para" },
      { text: "Raised alkaline phosphatase or abnormal liver tests", node: "mets" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urgent chest radiograph",
        shows: {
          beginner: "A shadow, a collapsed area or fluid. A clear film does not rule cancer out if the symptoms persist.",
          student: "First test for unexplained persistent respiratory symptoms in people aged 40 and over, especially smokers. Unexplained haemoptysis at this age, or a suspicious film, warrants a suspected cancer pathway referral.",
        },
        node: "xray",
        claims: ["RESP-LC-020"],
      },
      { test: "FBC, renal function, sodium, calcium, liver tests", shows: "Anaemia, hyponatraemia, hypercalcaemia and clues to liver or bone spread.", node: "para", claims: ["RESP-LC-020"] },
    ],
    confirmatory: [
      { test: "Contrast-enhanced CT of the chest, including the liver, adrenals and lower neck", shows: "Size and position of the tumour, nodes, and the liver and adrenals. Done before biopsy so the sample can be taken from the site that gives both diagnosis and stage.", node: "mass", claims: ["RESP-LC-001"] },
      { test: "PET-CT when treatment with curative intent is being considered", shows: "Metabolically active nodes and distant disease that CT missed.", node: "mets", claims: ["RESP-LC-001"] },
    ],
    definitive: [
      { test: "Tissue diagnosis: bronchoscopy, endobronchial ultrasound-guided node sampling, or CT-guided biopsy", shows: "Histological type, plus molecular markers (such as EGFR, ALK and PD-L1) in NSCLC to guide systemic treatment.", node: "mutation", claims: ["RESP-LC-001"] },
      { test: "Lung function and performance status", shows: "Whether the person is fit for surgery or radical radiotherapy.", claims: ["RESP-LC-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Recognise and treat emergencies: superior vena cava obstruction, stridor, spinal cord compression, hypercalcaemia, massive haemoptysis", claims: ["RESP-LC-001", "RESP-LC-020"] },
      { action: "Suspected cancer pathway referral; help to stop smoking at every stage", claims: ["RESP-LC-020"] },
    ],
    firstLine: [
      { action: "All cases discussed by the lung cancer multidisciplinary team; a lung cancer nurse specialist supports the patient throughout", claims: ["RESP-LC-001"] },
      { action: "Early-stage NSCLC in a fit person: surgical resection (usually lobectomy) with lymph node sampling", claims: ["RESP-LC-001"] },
    ],
    definitive: [
      { action: "Early NSCLC not suitable for surgery: radical radiotherapy, including stereotactic techniques; locally advanced disease: combined chemotherapy and radiotherapy", claims: ["RESP-LC-001"] },
      { action: "Advanced NSCLC: systemic treatment chosen by molecular markers (targeted therapy, immunotherapy, chemotherapy)", claims: ["RESP-LC-001", "RESP-LC-020"] },
      { action: "Small cell: platinum-based chemotherapy, with radiotherapy to the chest in limited-stage disease", claims: ["RESP-LC-001"] },
    ],
    escalation: [
      { action: "Early palliative care alongside active treatment: palliative radiotherapy for haemoptysis, bone pain or brain metastases; pleural drainage; opioids for breathlessness and pain", claims: ["RESP-LC-001", "RESP-LC-020"] },
    ],
  },
  reasoning: [
    { answer: "Airway lining cells renew under tight control and clear inhaled particles." },
    { answer: "Years of carcinogen exposure accumulate mutations until a clone grows without control." },
    { answer: "The mass obstructs and bleeds, invades mediastinal structures, secretes hormones and metastasises." },
    { answer: "Persistent or changed cough, haemoptysis, weight loss and clubbing in a smoker; sometimes first as hoarseness, hyponatraemia or a pneumonia that does not clear." },
    { answer: "Tuberculosis, pneumonia, bronchiectasis, pulmonary embolism, lung abscess, metastasis from another primary, benign nodule." },
    { answer: "Stridor, facial and arm swelling, back pain with leg weakness or bladder change, confusion with hypercalcaemia, large haemoptysis." },
    { answer: "Image, get tissue, stage, assess fitness, then offer the most radical treatment the stage and the person allow, with symptom control from the start." },
    { answer: "Histology (small cell or not), stage, molecular markers, performance status and the person's wishes each change the plan." },
  ],
  twist: {
    change: "The same man wakes with a swollen face, a feeling of fullness in his head when he bends forward, and veins standing out across his chest.",
    consequence: "Superior vena cava obstruction: an oncological emergency. Sit him up, give oxygen if hypoxic, and arrange same-day oncology review for steroids, stenting or urgent radiotherapy or chemotherapy, while still obtaining tissue if it has not been done.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a tumour at the left hilum can cause a hoarse voice.",
      prompt: "Which nerve, and why the left side?",
      keyPoints: ["Left recurrent laryngeal nerve", "Loops under the aortic arch in the mediastinum", "Compressed or invaded by tumour or nodes", "Left vocal cord paralysed, so the voice is weak and breathy"],
      model: "The left recurrent laryngeal nerve leaves the vagus in the chest, hooks under the aortic arch beside the left hilum and runs back up to the larynx. Tumour or enlarged nodes at that point damage it, paralysing the left vocal cord. The right nerve loops higher, under the subclavian artery, so it is rarely affected by chest disease.",
      rule: "Hoarseness in a smoker: look in the chest.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old smoker has pain down the inner side of his right arm, wasting of the small muscles of the right hand, and a drooping right eyelid with a small pupil.",
      prompt: "Where is the lesion?",
      keyPoints: ["Apex of the right lung", "Invades the lower brachial plexus (C8, T1)", "Invades the sympathetic chain: Horner syndrome", "May be missed on a chest radiograph"],
      model: "A Pancoast tumour at the right lung apex invading the lower brachial plexus and the sympathetic chain.",
      answerLabel: "Pancoast (apical) tumour",
      rule: "Arm pain plus Horner syndrome: image the apex.",
    },
    q3: {
      kind: "investigation",
      stem: "A 66-year-old ex-smoker with haemoptysis has a 3 cm mass in the right upper lobe on chest radiograph.",
      lead: "Which investigation is most appropriate next?",
      options: [
        { text: "Contrast-enhanced CT of the chest and upper abdomen", why: "Correct. CT defines the tumour and likely spread and shows the best site to biopsy." },
        { text: "PET-CT", why: "Used after CT when curative treatment is being considered.", errorType: "sequencing" },
        { text: "Sputum cytology", why: "Insensitive; does not stage the disease.", errorType: "knowledge" },
        { text: "Repeat chest radiograph in six weeks", why: "Delays diagnosis of a suspicious mass.", errorType: "application" },
        { text: "Serum tumour markers", why: "Not used to diagnose lung cancer.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "CT comes before biopsy so that one sample can give both the diagnosis and the stage.",
      rule: "Film, then CT, then tissue.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 70-year-old smoker with a central lung mass is confused and constipated. Corrected calcium is 3.4 mmol/L. A bone scan shows no metastases.",
      lead: "Which tumour type best explains this?",
      options: [
        { text: "Squamous cell carcinoma", why: "Correct. Secretes parathyroid hormone-related peptide." },
        { text: "Small cell carcinoma", why: "Typically causes hyponatraemia (SIADH) or ectopic ACTH, not hypercalcaemia.", errorType: "discrimination" },
        { text: "Adenocarcinoma", why: "Usually peripheral; hypercalcaemia without bone spread is not typical.", errorType: "discrimination" },
        { text: "Carcinoid tumour", why: "May cause flushing and diarrhoea, not hypercalcaemia.", errorType: "knowledge" },
        { text: "Mesothelioma", why: "A pleural tumour linked to asbestos; not a central mass.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Hypercalcaemia without bone metastases points to a humoral cause: parathyroid hormone-related peptide from a squamous tumour.",
      rule: "Squamous: calcium. Small cell: sodium.",
    },
    q5: {
      kind: "management",
      stem: "A fit 64-year-old has a 2 cm peripheral adenocarcinoma. CT and PET-CT show no nodal or distant disease. Lung function is good.",
      lead: "Which treatment offers the best chance of cure?",
      options: [
        { text: "Surgical resection (lobectomy)", why: "Correct. Standard treatment for early-stage NSCLC in a fit person.", },
        { text: "Palliative chemotherapy", why: "For advanced disease; this tumour is localised.", errorType: "application" },
        { text: "Whole-brain radiotherapy", why: "No brain disease is present.", errorType: "reading" },
        { text: "Watch and repeat CT in a year", why: "A proven cancer should be treated.", errorType: "application" },
        { text: "Chemotherapy with etoposide and a platinum agent alone", why: "This is the regimen for small cell cancer.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Localised NSCLC in a fit person is resected; radical radiotherapy is the alternative if surgery is not suitable.",
      rule: "Early NSCLC and fit: operate.",
    },
  },
  levels: {
    "Tobacco smoke, asbestos, radon": { beginner: "Smoking and other inhaled poisons" },
    "Accumulated mutations in airway epithelium": { beginner: "Damage builds up in airway cells" },
    "Tumour grows in a bronchus or the lung periphery": { beginner: "A growth forms in the lung" },
    "Persistent cough, haemoptysis, breathlessness": { beginner: "Cough, blood in spit, short of breath" },
    "Mass, collapse or effusion on chest imaging": { beginner: "A shadow on the chest X-ray" },
    "Local invasion: hoarseness, facial swelling, Horner syndrome": { beginner: "Presses on nerves and veins nearby" },
    "Paraneoplastic: low sodium or high calcium": { beginner: "Hormones upset blood salts" },
    "Metastases to brain, bone, liver, adrenals": { beginner: "Spreads to other organs" },
  },
  enquiry: {
    opening: "Most lung cancers are found after symptoms begin, when cure is already unlikely. Could a scan find them sooner without doing more harm than good?",
    questions: [
      {
        question: "Does screening smokers with low-dose CT save lives, and at what cost?",
        status: "emerging",
        answer: {
          beginner: "Scanning people at high risk finds some cancers while they are still small enough to remove. It also finds many harmless spots that then need more scans.",
          student: "Randomised trials of low-dose CT in older heavy smokers reported fewer deaths from lung cancer in the screened groups, and targeted screening is being introduced in the UK. The costs are false positives, radiation, incidental findings and overdiagnosis of slow tumours.",
          advanced: "Benefit depends on selecting people whose risk is high enough and who are fit enough for curative treatment. Nodule management protocols based on volume and growth reduce unnecessary intervention. The best screening interval, the upper age limit and the effect on all-cause mortality are less certain.",
        },
        discriminate: "Compare deaths from lung cancer, and from any cause, between screened and unscreened people of equal risk over many years.",
        limits: "Trial participants are healthier and more motivated than the people at highest risk, who are also the least likely to attend.",
        claims: ["RESP-LC-010"],
      },
    ],
  },
  sources: [S.ng122, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-LC-010", text: "Carcinogenesis from tobacco smoke, histological types and their typical sites, effects of airway obstruction and local invasion, paraneoplastic syndromes, patterns of metastasis, anatomy of the recurrent laryngeal nerve and Pancoast tumour, and the general findings of screening trials. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-LC-001", text: "NICE NG122: contrast-enhanced CT of the chest, liver, adrenals and lower neck before any biopsy; PET-CT for everyone who could have treatment with curative intent; EBUS-TBNA for paratracheal and peribronchial lesions, sampling enlarged nodes (10 mm or more short axis) in preference to the primary when nodal stage affects treatment; samples adequate for subtyping and molecular markers; spirometry and transfer factor before curative treatment; all cases discussed at the lung cancer MDT, with a lung cancer nurse specialist. Advise stopping smoking as soon as cancer is suspected, without delaying surgery. Lobectomy (open or thoracoscopic) with hilar and mediastinal node sampling for fit people with NSCLC; SABR or sublobar resection for stage 1 to 2a when lobectomy is declined or contraindicated; consider chemoradiotherapy for stage 2 or 3 not suitable for surgery. Limited-stage SCLC: 4 to 6 cycles of cisplatin-based chemotherapy with concurrent twice-daily thoracic radiotherapy if fit, and prophylactic cranial irradiation; extensive-stage: platinum-based chemotherapy up to 6 cycles. Palliation: radiotherapy, pleural drainage and talc pleurodesis, opioids for cough, chemotherapy and radiotherapy or stenting for superior vena cava obstruction, dexamethasone for symptomatic brain metastases, single-fraction radiotherapy for painful bone metastases.", source: "nice-ng122", locator: "Recommendations 1.2.2, 1.2.4, 1.2.8, 1.2.11, 1.2.14, 1.2.17, 1.2.31, 1.2.32, 1.2.34, 1.3.2, 1.3.3, 1.4.9, 1.5.1, 1.5.3, 1.5.5, 1.6.16, 1.10.1, 1.10.2, 1.10.5, 1.11.1, 1.11.2, 1.13.1, 1.15.1, 1.15.2, 1.15.5, 1.15.7, 1.15.8, 1.16.1, 1.17.1", review: "unreviewed" },
    { id: "RESP-LC-020", text: "Urgent chest radiograph and suspected cancer referral thresholds (see NG12); baseline bloods; molecular-guided systemic treatment for advanced NSCLC (NICE technology appraisals not read); stridor, cord compression and hypercalcaemia as emergencies. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
