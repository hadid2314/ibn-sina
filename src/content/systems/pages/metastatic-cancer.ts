import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Metastatic cancer. Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management written from general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const metastaticCancer: TopicPage = {
  slug: "metastatic-cancer",
  vignette: {
    text:
      "A 67-year-old woman who had surgery for a breast lump eight years ago has had a deep, constant ache in her lower back for six weeks. It is worse at night and when she lies flat. She has lost weight without trying, feels thirsty and constipated, and her family say she has been muddled. This morning her legs felt heavy on the stairs.",
    question: "How can a lump removed years ago explain back pain, thirst and confusion now, and why are her heavy legs urgent?",
    reveal:
      "Metastatic breast cancer to bone. Tumour cells that left the breast before surgery survived dormant and have grown in the spine, eroding bone (pain, raised calcium causing thirst, constipation and confusion). Heavy legs suggest metastatic spinal cord compression: an oncological emergency needing same-day assessment, whole-spine MRI and urgent treatment. Hypercalcaemia needs intravenous fluids and a bisphosphonate.",
  },
  summary: {
    beginner:
      "Metastatic cancer means a cancer has spread from where it started to other parts of the body, such as the bones, liver, lungs or brain. Cells travel in the blood or lymph and grow new deposits. It is usually not curable, but treatment can control it for months or years, ease symptoms and sometimes remove a few deposits completely.",
    student:
      "Metastasis is spread of a malignant tumour to a distant site via lymphatics, blood or across body cavities (transcoelomic). Common destinations are lymph nodes, bone, liver, lung and brain; the commonest tumours spreading to bone are breast, prostate, lung, kidney and thyroid. Presentation is with symptoms of the deposits (bone pain, jaundice, breathlessness, headache or seizures), systemic effects (weight loss, fatigue) or an oncological emergency: metastatic spinal cord compression (MSCC), hypercalcaemia, superior vena cava obstruction (SVCO), neutropenic sepsis. Staging uses computed tomography (CT) and targeted imaging; biopsy confirms histology and molecular targets. Management is planned by the multidisciplinary team (MDT): systemic therapy, local treatment of selected deposits, bone-protecting agents and early palliative care.",
    advanced:
      "Metastasis is inefficient: most circulating tumour cells die, and colonisation depends on the host organ's microenvironment as well as tumour genetics. Disseminated cells can stay dormant for years, explaining late relapse in breast cancer and melanoma. 'Oligometastatic' disease, with few deposits, may be treated with curative intent in selected tumours such as colorectal liver metastases. Cancer of unknown primary is a recognised entity in which the primary is never found despite full work-up.",
  },
  normal: {
    beginner: "Normal cells stay where they belong. They stick to their neighbours, obey signals to stop dividing and die if they end up in the wrong place.",
    student:
      "Epithelial cells are held by adhesion molecules (such as E-cadherin) and anchored on a basement membrane. Cells that detach normally undergo anoikis, and immune surveillance removes abnormal cells.",
    advanced: "Each organ's stroma, blood supply and immune environment shapes which cells can survive there.",
  },
  keyPoints: [
    "Metastatic cancer is spread from the primary site to distant organs via lymph, blood or body cavities.",
    "Bone metastases: breast, prostate, lung, kidney and thyroid are the classic primaries.",
    "Back pain with leg weakness or sphincter change in known cancer: suspect spinal cord compression; urgent whole-spine MRI.",
    "Thirst, constipation and confusion in cancer: check calcium.",
    "Biopsy the most accessible lesion; an MDT plans treatment with early palliative care involvement.",
  ],
  mechanism: [
    {
      id: "primary",
      kind: "trigger",
      label: "Primary tumour with invasive clones",
      why: {
        beginner: "As a cancer grows, some of its cells gain the ability to break away.",
        student: "Accumulated mutations and selection produce clones that lose adhesion (reduced E-cadherin) and gain motility, sometimes described as epithelial to mesenchymal transition.",
      },
      claims: ["GM-MET-010"],
    },
    {
      id: "invasion",
      kind: "process",
      label: "Invasion into lymphatics, blood vessels or cavities",
      from: [{ id: "primary", verb: "breaks through the basement membrane and enters", type: "causes" }],
      why: {
        beginner: "The cells dig through tissue and get into the lymph channels or bloodstream.",
        student: "Proteases degrade matrix; carcinomas typically spread first to regional nodes, sarcomas by blood, and ovarian or gastric cancer across the peritoneum.",
      },
      claims: ["GM-MET-010"],
    },
    {
      id: "seeding",
      kind: "process",
      label: "Survival in circulation and seeding in a receptive organ",
      from: [{ id: "invasion", verb: "carries cells to", type: "causes" }],
      predict: "Colorectal cancer often spreads first to the liver. Which vein explains this?",
      why: {
        beginner: "Most travelling cells die, but a few settle in an organ where they can grow.",
        student: "Site depends on venous drainage (gut to liver via the portal vein; most other sites to the lung) and on 'soil' factors such as bone marrow growth factors that favour breast and prostate cells.",
      },
      claims: ["GM-MET-010"],
    },
    {
      id: "colonisation",
      kind: "process",
      label: "Dormancy, then growth with new blood vessels",
      from: [{ id: "seeding", verb: "after a variable delay becomes", type: "causes" }],
      why: {
        beginner: "The cells can sleep for years before waking up and growing into a new lump.",
        student: "Micrometastases may stay dormant; angiogenesis and escape from immune control allow a deposit to grow. Bone deposits are lytic, sclerotic or mixed.",
      },
      claims: ["GM-MET-010"],
    },
    {
      id: "organ-symptoms",
      kind: "symptom",
      label: "Symptoms of the deposits: bone pain, jaundice, breathlessness, headache",
      from: [{ id: "colonisation", verb: "disrupts the host organ, causing", type: "causes" }],
      why: {
        beginner: "Problems depend on where the cancer has settled: aching bones, yellow skin, breathlessness or headaches.",
        student: "Bone pain worse at night or pathological fracture; hepatomegaly and jaundice; pleural effusion or lymphangitis; raised intracranial pressure, focal deficit or seizures; plus weight loss and fatigue.",
      },
      claims: ["GM-MET-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised calcium, abnormal liver tests, deposits on imaging",
      from: [{ id: "colonisation", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests and scans show where the cancer is and what it is doing.",
        student: "Hypercalcaemia (bone destruction or parathyroid hormone-related peptide), raised alkaline phosphatase, deranged liver tests, anaemia; staging CT shows the pattern of spread.",
      },
      claims: ["GM-MET-010", "GM-MET-020"],
    },
    {
      id: "emergency",
      kind: "complication",
      label: "Oncological emergencies: cord compression, hypercalcaemia, SVCO",
      from: [{ id: "colonisation", verb: "in critical sites causes", type: "risk" }],
      why: {
        beginner: "Some deposits press on vital structures or upset the body's chemistry and need treatment the same day.",
        student: "Vertebral collapse or epidural tumour compresses the cord; bone resorption raises calcium; mediastinal disease obstructs the SVC. Treatment-related neutropenic sepsis is also an emergency.",
      },
      claims: ["GM-MET-020"],
    },
    {
      id: "systemic",
      kind: "complication",
      label: "Cachexia, venous thromboembolism and death",
      from: [{ id: "colonisation", verb: "with growing tumour burden leads to", type: "risk" }],
      why: "Tumour-driven inflammation causes muscle wasting and fatigue; cancer is prothrombotic; progressive organ failure is the usual cause of death.",
      claims: ["GM-MET-010"],
    },
  ],
  mindMap: [
    { label: "Routes", items: ["Lymphatic", "Haematogenous", "Transcoelomic", "Perineural"] },
    { label: "Bone", items: ["Breast", "Prostate", "Lung", "Kidney", "Thyroid"] },
    { label: "Liver, lung, brain", items: ["Colorectal to liver", "Many to lung", "Lung, breast and melanoma to brain"] },
    { label: "Emergencies", items: ["Spinal cord compression", "Hypercalcaemia", "SVC obstruction", "Neutropenic sepsis", "Raised intracranial pressure"] },
    { label: "Treatment", items: ["Systemic therapy", "Palliative radiotherapy", "Selected surgery", "Bone-protecting agents", "Palliative care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bone pain, worse at night or on lying flat", node: "organ-symptoms", presents: ["bone-pain", "back-pain"], claims: ["GM-MET-010"] },
      { text: "Weight loss, fatigue and loss of appetite", node: "systemic", presents: ["weight-loss", "fatigue", "appetite-change"] },
      { text: "Breathlessness from effusion or lung deposits", node: "organ-symptoms", presents: ["breathlessness", "pleural-effusion-presentation"] },
      { text: "Headache, seizures or new neurological deficit", node: "organ-symptoms", presents: ["headache", "fits-seizures"] },
      { text: "Leg weakness, numbness or bladder and bowel change with back pain", node: "emergency", presents: ["limb-weakness"], claims: ["GM-MET-020"] },
      { text: "Thirst, constipation and confusion", node: "tests", presents: ["confusion-acute-and-chronic", "polydipsia-thirst"] },
    ],
    signs: [
      { text: "Spinal tenderness; sensory level or upper motor neurone signs in the legs", node: "emergency" },
      { text: "Hepatomegaly, jaundice or ascites", node: "organ-symptoms", presents: ["jaundice", "organomegaly"] },
      { text: "Facial and arm swelling with distended neck veins", node: "emergency" },
      { text: "Lymphadenopathy and muscle wasting", node: "systemic", presents: ["lymphadenopathy"] },
    ],
    labs: [
      { text: "Raised corrected calcium and alkaline phosphatase", node: "tests", presents: ["electrolyte-abnormalities"] },
      { text: "Deranged liver tests; anaemia", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (including past cancer), examination and bloods: FBC, renal and liver function, calcium, ALP",
        shows: {
          beginner: "Finds clues to where the cancer is and whether the body's chemistry is upset.",
          student: "Raised calcium, liver involvement, anaemia or marrow infiltration; a full neurological examination in anyone with back pain and cancer.",
        },
        node: "tests",
        claims: ["GM-MET-020"],
      },
      { test: "Chest X-ray", shows: "Lung deposits, effusion or mediastinal mass.", node: "organ-symptoms", claims: ["GM-MET-020"] },
    ],
    confirmatory: [
      { test: "Staging CT of chest, abdomen and pelvis; MRI of brain or bone scan where indicated", shows: "Extent and pattern of spread, which guide treatment.", node: "tests", claims: ["GM-MET-020"] },
      { test: "Urgent whole-spine MRI if cord compression is suspected", shows: "Level and cause of compression; should not wait for symptoms to progress.", node: "emergency", claims: ["GM-MET-001", "GM-MET-020"] },
      { test: "Tumour markers (for example PSA, CA 125, AFP, hCG) in context", shows: "Support a likely primary and track response; not diagnostic alone.", node: "tests", claims: ["GM-MET-020"] },
    ],
    definitive: [
      { test: "Biopsy of the most accessible lesion with histology, immunohistochemistry and molecular testing", shows: "Confirms the tumour type and identifies targets such as hormone receptors or driver mutations.", node: "colonisation", claims: ["GM-MET-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected cord compression: high-dose dexamethasone, analgesia, urgent whole-spine MRI and same-day oncology input for radiotherapy or surgery", claims: ["GM-MET-001", "GM-MET-020"] },
      { action: "Hypercalcaemia: intravenous fluids, then an intravenous bisphosphonate; SVCO: steroids and urgent stenting or radiotherapy; neutropenic sepsis: broad-spectrum antibiotics within 1 hour", claims: ["GM-MET-020"] },
    ],
    firstLine: [
      { action: "MDT discussion; honest conversation about diagnosis, prognosis and goals; consider performance status and the person's wishes", claims: ["GM-MET-020"] },
      { action: "Systemic therapy matched to tumour biology: chemotherapy, hormonal therapy, targeted therapy or immunotherapy", claims: ["GM-MET-020"] },
    ],
    definitive: [
      { action: "Local treatment for selected deposits: palliative radiotherapy for painful bone metastases, fixation of impending fractures, resection or ablation of limited liver or lung metastases", claims: ["GM-MET-002", "GM-MET-020"] },
      { action: "Bone-protecting agents (bisphosphonate or denosumab) to reduce skeletal events", claims: ["GM-MET-020"] },
    ],
    escalation: [
      { action: "Early specialist palliative care: symptom control, advance care planning, preferred place of care and resuscitation decisions", claims: ["GM-MET-020"] },
    ],
  },
  reasoning: [
    { answer: "Normal cells stay attached, stop dividing on cue and die if they end up in the wrong place." },
    { answer: "Invasive cancer clones break away, travel in lymph or blood and colonise a receptive organ." },
    { answer: "Deposits destroy bone, replace liver or lung, press on nerves and cause systemic wasting and thrombosis." },
    { answer: "Site-specific symptoms (bone pain, jaundice, breathlessness, seizures), weight loss, or an oncological emergency." },
    { answer: "Primary bone or haematological malignancy (myeloma), infection such as discitis, benign osteoporotic fracture, other causes of hypercalcaemia or liver disease." },
    { answer: "Back pain with neurological signs, high calcium, SVC obstruction, fever on chemotherapy and raised intracranial pressure." },
    { answer: "Treat emergencies first, confirm the tissue diagnosis, then tailor systemic and local therapy to the tumour and the person's goals." },
    { answer: "Performance status, molecular targets, oligometastatic disease suitable for local cure, and the person's priorities." },
  ],
  twist: {
    change: "Her calcium is normal, the bone scan is negative, but MRI shows a single lytic lesion and her blood film shows rouleaux.",
    consequence: "Lytic bone disease with a negative bone scan and rouleaux suggests myeloma rather than a carcinoma metastasis: request serum protein electrophoresis, free light chains and haematology review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why colorectal cancer typically spreads to the liver first, while breast cancer often spreads to bone.",
      prompt: "Think about the route of the blood and the soil the cells land in.",
      keyPoints: ["Venous drainage determines the first capillary bed", "Gut drains via the portal vein to the liver", "Bone marrow microenvironment favours some tumour cells", "Seed and soil: anatomy and biology both matter"],
      model: "Cells first meet the capillary bed that their venous blood drains to: the gut drains via the portal vein to the liver. Spread to bone reflects 'soil' factors, such as marrow growth factors and adhesion molecules that favour breast and prostate cells.",
      rule: "Route plus receptiveness decide the site.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with prostate cancer has back pain and now cannot feel his legs properly and has difficulty passing urine.",
      prompt: "What is the likely problem and the key imaging?",
      keyPoints: ["Known cancer", "Back pain", "Neurological symptoms and sphincter disturbance", "Urgent whole-spine MRI"],
      model: "Metastatic spinal cord compression. Give high-dose dexamethasone and arrange urgent whole-spine MRI with same-day oncology input.",
      answerLabel: "Spinal cord compression; whole-spine MRI",
      rule: "Cancer plus back pain plus neurology: MRI now.",
    },
    q3: {
      kind: "management",
      stem: "A woman with metastatic lung cancer is drowsy, thirsty and constipated. Corrected calcium is markedly raised.",
      lead: "What is the first step in treatment?",
      options: [
        { text: "Intravenous 0.9% sodium chloride", why: "Correct. Rehydration restores volume and calcium excretion before a bisphosphonate." },
        { text: "Oral calcium restriction alone", why: "Too slow and does not address bone resorption or dehydration.", errorType: "application" },
        { text: "Furosemide before fluids", why: "Worsens dehydration; loop diuretics are not first line.", errorType: "sequencing" },
        { text: "Intravenous bisphosphonate alone without fluids", why: "Bisphosphonates take days to act and need rehydration first.", errorType: "sequencing" },
        { text: "Parathyroidectomy", why: "Malignant hypercalcaemia is driven by bone destruction or PTH-related peptide; parathyroid hormone is suppressed.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Fluids first, then an intravenous bisphosphonate, while treating the underlying cancer.",
      rule: "High calcium: fluids, then bisphosphonate.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 70-year-old has several liver lesions on CT and no obvious primary.",
      lead: "Which step best establishes the diagnosis?",
      options: [
        { text: "Biopsy of an accessible lesion with immunohistochemistry", why: "Correct. Tissue gives the tumour type and guides treatment." },
        { text: "A panel of tumour markers alone", why: "Markers are non-specific and cannot confirm the diagnosis.", errorType: "knowledge" },
        { text: "Repeat CT in three months", why: "Delays diagnosis and treatment.", errorType: "application" },
        { text: "Start chemotherapy empirically", why: "Treatment depends on histology and molecular profile.", errorType: "sequencing" },
        { text: "Liver function tests", why: "Show involvement but not the tumour type.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Choose the safest, most accessible lesion for biopsy; histology and molecular testing decide treatment.",
      rule: "Tissue is the issue.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which primary cancer most typically produces sclerotic (bone-forming) rather than lytic bone metastases?",
      lead: "Choose one.",
      options: [
        { text: "Prostate", why: "Correct. Prostate metastases are classically sclerotic." },
        { text: "Kidney", why: "Renal cell carcinoma metastases are typically lytic.", errorType: "discrimination" },
        { text: "Thyroid", why: "Typically lytic.", errorType: "discrimination" },
        { text: "Myeloma", why: "Lytic, and a primary bone marrow malignancy rather than a metastasis.", errorType: "knowledge" },
        { text: "Colon", why: "Bone is not a typical early site; lesions tend to be lytic.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Prostate: sclerotic; kidney, thyroid, lung and myeloma: lytic; breast is often mixed.",
      rule: "Prostate builds bone; most others eat it.",
    },
  },
  levels: {
    "Primary tumour with invasive clones": { beginner: "Some cancer cells learn to break away" },
    "Invasion into lymphatics, blood vessels or cavities": { beginner: "Cells get into lymph or blood" },
    "Survival in circulation and seeding in a receptive organ": { beginner: "A few cells settle in another organ" },
    "Dormancy, then growth with new blood vessels": { beginner: "They wait, then grow a new lump" },
    "Symptoms of the deposits: bone pain, jaundice, breathlessness, headache": { beginner: "Symptoms where the cancer has settled" },
    "Raised calcium, abnormal liver tests, deposits on imaging": { beginner: "Blood tests and scans show it" },
    "Oncological emergencies: cord compression, hypercalcaemia, SVCO": { beginner: "Some problems need same-day treatment" },
    "Cachexia, venous thromboembolism and death": { beginner: "Wasting, clots and life-threatening illness" },
  },
  enquiry: {
    opening: "Each cancer seems to have favourite places to spread. Why does a breast cancer cell grow in the spine but rarely in muscle, despite a rich blood supply?",
    questions: [
      {
        question: "Is the site of metastasis decided mainly by blood flow or by the organ's microenvironment?",
        status: "emerging",
        answer: {
          beginner: "Both matter. Where the blood goes decides where cells land, but the organ must also be a good place for them to grow.",
          student: "The 'seed and soil' idea proposes that tumour cells grow only where the local environment supports them; anatomical drainage explains much spread (portal vein to liver) but not all of it (bone tropism, rarity of muscle and spleen deposits).",
          advanced: "Experimental work suggests primary tumours may prepare 'pre-metastatic niches' in distant organs through secreted factors and exosomes, and dormant cells are held in check by stroma and immunity. How much of this applies in human cancers, and whether it can be targeted, is still being established.",
        },
        discriminate: "Do circulating tumour cells reach many organs equally but grow in only some (soil), or reach only some (anatomy)?",
        limits: "Much of the evidence comes from animal models and cell lines; human tissue is sampled late, after metastases are established.",
        claims: ["GM-MET-010"],
      },
    ],
  },
  sources: [S.ng122, S.ng234, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-MET-010", text: "Biology of metastasis: loss of adhesion and invasion, lymphatic, haematogenous and transcoelomic spread, venous drainage and the seed and soil concept, dormancy and angiogenesis, typical primary sites for bone, liver, lung and brain metastases, lytic versus sclerotic deposits, hypercalcaemia mechanisms, cachexia and thrombosis, myeloma as a differential, and research on pre-metastatic niches. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-MET-001", text: "NICE NG234: with known cancer and neurological symptoms or signs of compression, contact the MSCC coordinator immediately and treat as an oncological emergency; seek advice within 24 hours for pain suggesting spinal metastases; without known cancer, arrange urgent oncology assessment. Immobilise without delay if pain or neurology suggests instability. MRI of the whole spine as soon as possible and always within 24 hours for suspected compression, within 1 week for suspected metastases without compression; CT if MRI is contraindicated; no MRI solely to detect early compression. Dexamethasone 16 mg orally as soon as possible, then 16 mg daily awaiting definitive treatment, stopped if compression is ruled out and tapered after treatment; seek haematology advice before steroids if lymphoma or myeloma is suspected and there is no neurology; no routine steroids without neurological symptoms. Urgent radiotherapy within 24 hours for people unsuitable for surgery (single 8 Gy fraction), unless complete paraplegia for 2 weeks or more with pain controlled or a poor prognosis.", source: "nice-ng234", locator: "Recommendations 1.3.2, 1.3.3, 1.3.5, 1.4.1, 1.4.3, 1.5.2, 1.5.3, 1.5.5 to 1.5.7, 1.8.1, 1.8.2, 1.8.4, 1.8.6, 1.8.7, 1.10.4, 1.10.5", review: "unreviewed" },
    { id: "GM-MET-002", text: "NICE NG122: contrast-enhanced CT of the chest, liver, adrenals and lower neck before any biopsy; PET-CT for everyone who could have treatment with curative intent; EBUS-TBNA for paratracheal and peribronchial lesions, sampling enlarged nodes (10 mm or more short axis) in preference to the primary when nodal stage affects treatment; samples adequate for subtyping and molecular markers; spirometry and transfer factor before curative treatment; all cases discussed at the lung cancer MDT, with a lung cancer nurse specialist. Advise stopping smoking as soon as cancer is suspected, without delaying surgery. Lobectomy (open or thoracoscopic) with hilar and mediastinal node sampling for fit people with NSCLC; SABR or sublobar resection for stage 1 to 2a when lobectomy is declined or contraindicated; consider chemoradiotherapy for stage 2 or 3 not suitable for surgery. Limited-stage SCLC: 4 to 6 cycles of cisplatin-based chemotherapy with concurrent twice-daily thoracic radiotherapy if fit, and prophylactic cranial irradiation; extensive-stage: platinum-based chemotherapy up to 6 cycles. Palliation: radiotherapy, pleural drainage and talc pleurodesis, opioids for cough, chemotherapy and radiotherapy or stenting for superior vena cava obstruction, dexamethasone for symptomatic brain metastases, single-fraction radiotherapy for painful bone metastases.", source: "nice-ng122", locator: "Recommendations 1.2.2, 1.2.4, 1.2.8, 1.2.11, 1.2.14, 1.2.17, 1.2.31, 1.2.32, 1.2.34, 1.3.2, 1.3.3, 1.4.9, 1.5.1, 1.5.3, 1.5.5, 1.6.16, 1.10.1, 1.10.2, 1.10.5, 1.11.1, 1.11.2, 1.13.1, 1.15.1, 1.15.2, 1.15.5, 1.15.7, 1.15.8, 1.16.1, 1.17.1", review: "unreviewed" },
    { id: "GM-MET-020", text: "Initial bloods including calcium and liver function, chest X-ray, staging CT with targeted MRI or bone scan, urgent whole-spine MRI and high-dose dexamethasone for suspected spinal cord compression, tumour markers as supportive only, biopsy of the most accessible lesion with molecular testing; hypercalcaemia treated with intravenous fluids then bisphosphonate; SVCO steroids and stenting or radiotherapy; antibiotics within 1 hour in neutropenic sepsis; MDT planning, systemic and local therapies, bone-protecting agents and early palliative care. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
