import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lymphoma: Hodgkin and non-Hodgkin. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const lymphoma: TopicPage = {
  slug: "lymphoma",
  vignette: {
    text:
      "A 24-year-old student has noticed a rubbery, painless lump above his left collarbone for two months. He has soaked his sheets on several nights, has lost a noticeable amount of weight without trying and itches all over. The lump aches for an hour after he drinks beer. A chest radiograph shows a widened mediastinum.",
    question: "What ties together a painless node, drenching sweats and weight loss, and how is the diagnosis made?",
    reveal:
      "Lymphoma, here most likely Hodgkin lymphoma. A clone of malignant lymphocytes expands within lymph nodes, and the cytokines it releases cause fever, night sweats and weight loss (B symptoms). The diagnosis needs tissue: an excision or core biopsy of a node, not a fine needle aspirate. Staging imaging then decides the treatment, which is chemotherapy with or without radiotherapy and is often curative.",
  },
  summary: {
    beginner:
      "Lymphoma is a cancer of lymphocytes, the white cells that live in lymph glands. The glands swell without hurting, and the person may have drenching night sweats, fevers and weight loss. A piece of the gland is removed to make the diagnosis. Many lymphomas can be cured or controlled for years with chemotherapy.",
    student:
      "Malignant proliferation of lymphocytes in lymph nodes and other lymphoid tissue. Hodgkin lymphoma (HL) is defined by Reed-Sternberg cells, has a bimodal age distribution, spreads contiguously and is usually curable. Non-Hodgkin lymphoma (NHL) is everything else: mostly B cell, split into high-grade (for example diffuse large B-cell lymphoma, aggressive but potentially curable) and low-grade (for example follicular lymphoma, indolent but usually incurable). Presents with painless lymphadenopathy, B symptoms (fever, drenching night sweats, weight loss), splenomegaly or marrow failure. Diagnose by node biopsy; stage by PET-CT using the Lugano (modified Ann Arbor) system; lactate dehydrogenase (LDH) reflects turnover. Treat with combination chemotherapy, anti-CD20 antibody (rituximab) for B-cell NHL, and radiotherapy for localised disease.",
    advanced:
      "The Hodgkin and non-Hodgkin division is practical but hides more than eighty entities defined by cell of origin, immunophenotype and genetics. In classical HL the malignant cells are a small minority of the mass, which is mostly reactive inflammatory infiltrate. Grade and curability run in opposite directions in NHL: rapidly dividing tumours are chemosensitive, whereas indolent disease relapses repeatedly and may transform to high-grade lymphoma.",
  },
  normal: {
    beginner: "Lymph glands are meeting points where white cells called lymphocytes learn to recognise infections. They swell briefly during an infection and then shrink again.",
    student:
      "B cells mature in germinal centres of lymph nodes, where they rearrange and mutate immunoglobulin genes and are selected for affinity; T cells mature in the thymus. Cells that fail selection die by apoptosis. Lymphocyte numbers are tightly controlled.",
    advanced: "The deliberate DNA breaks of somatic hypermutation and class switching make the germinal centre a hazardous place: misdirected breaks produce the translocations that characterise many B-cell lymphomas.",
  },
  keyPoints: [
    "Painless, rubbery lymphadenopathy lasting weeks, with or without B symptoms, needs a biopsy.",
    "B symptoms: unexplained fever, drenching night sweats, weight loss.",
    "Hodgkin lymphoma: Reed-Sternberg cells, contiguous spread, usually curable.",
    "Non-Hodgkin lymphoma: high-grade is aggressive but curable; low-grade is indolent but relapsing.",
    "Diagnosis is by node biopsy, not fine needle aspiration.",
    "Treatment can cause tumour lysis syndrome and neutropenic sepsis.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Genetic damage in a lymphocyte",
      why: {
        beginner: "A single white cell picks up faults in its DNA. Some viruses and a weak immune system make this more likely.",
        student: "Chromosomal translocations arising during immunoglobulin gene rearrangement; associations include Epstein-Barr virus (EBV), HIV and other immunosuppression, Helicobacter pylori (gastric MALT lymphoma) and autoimmune disease.",
      },
      claims: ["HAEM-LYM-010"],
    },
    {
      id: "clone",
      kind: "process",
      label: "Malignant clone escapes apoptosis and proliferates",
      from: [{ id: "risk", verb: "switches on growth or survival genes, so", type: "causes" }],
      why: {
        beginner: "The faulty cell does not die when it should and keeps copying itself.",
        student: "Translocations place an oncogene beside an immunoglobulin promoter: BCL2 in follicular lymphoma, t(14;18), blocks apoptosis; MYC in Burkitt lymphoma, t(8;14), drives division. In Hodgkin lymphoma the Reed-Sternberg cell is a crippled germinal-centre B cell.",
      },
      claims: ["HAEM-LYM-010"],
    },
    {
      id: "nodes",
      kind: "sign",
      label: "Painless, rubbery lymphadenopathy",
      from: [{ id: "clone", verb: "fills lymph nodes, producing", type: "causes" }],
      predict: "Infected nodes are tender and settle within weeks. How would nodes filled slowly by tumour differ?",
      why: {
        beginner: "The glands fill with cancer cells. They grow slowly, so they stretch without hurting.",
        student: "Nodes are non-tender, rubbery and persistent. Hodgkin lymphoma spreads to adjacent node groups, commonly cervical and mediastinal; NHL is more often widespread and extranodal at presentation.",
      },
      claims: ["HAEM-LYM-010"],
    },
    {
      id: "cytokines",
      kind: "process",
      label: "Cytokine release",
      from: [{ id: "clone", verb: "and its inflammatory infiltrate cause", type: "causes" }],
      why: "Tumour cells and the reactive cells around them release cytokines that reset the hypothalamic set point and drive catabolism.",
      claims: ["HAEM-LYM-010"],
    },
    {
      id: "bsymptoms",
      kind: "symptom",
      label: "B symptoms: fever, drenching night sweats, weight loss",
      from: [{ id: "cytokines", verb: "are felt as", type: "causes" }],
      why: {
        beginner: "Chemical signals from the cancer raise body temperature and burn up weight.",
        student: "B symptoms carry a worse prognosis and are recorded in staging (suffix B). Pruritus and alcohol-induced node pain are described in Hodgkin lymphoma; the latter is rare.",
      },
      claims: ["HAEM-LYM-010"],
    },
    {
      id: "ldh",
      kind: "lab",
      label: "Raised LDH; biopsy shows effaced node architecture",
      from: [{ id: "clone", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "A blood marker of cell turnover rises, and under the microscope the gland's normal pattern is replaced.",
        student: "LDH reflects tumour bulk and turnover and is prognostic. Histology with immunohistochemistry defines the subtype: Reed-Sternberg cells (CD15 and CD30 positive) in classical Hodgkin lymphoma; CD20-positive sheets in B-cell NHL.",
      },
      claims: ["HAEM-LYM-010"],
    },
    {
      id: "marrow",
      kind: "complication",
      label: "Marrow infiltration and immune failure",
      from: [{ id: "clone", verb: "spreads to marrow and crowds out normal cells, causing", type: "risk" }],
      why: {
        beginner: "Cancer cells crowd the bone marrow, so there are too few normal blood cells and infections are more likely.",
        student: "Cytopenias, hypogammaglobulinaemia and impaired cell-mediated immunity; autoimmune haemolysis occurs in some low-grade lymphomas.",
      },
      claims: ["HAEM-LYM-010"],
    },
    {
      id: "mass",
      kind: "complication",
      label: "Mass effect: superior vena cava obstruction, cord compression",
      from: [{ id: "nodes", verb: "when bulky can compress neighbouring structures, causing", type: "risk" }],
      why: "Mediastinal bulk can obstruct the superior vena cava or airway; paraspinal disease can compress the spinal cord; retroperitoneal nodes can obstruct the ureters.",
      claims: ["HAEM-LYM-010"],
    },
    {
      id: "tls",
      kind: "complication",
      label: "Tumour lysis syndrome on treatment",
      from: [{ id: "clone", verb: "when killed rapidly by chemotherapy releases its contents, causing", type: "risk" }],
      why: {
        beginner: "When treatment kills many cancer cells at once, their contents flood the blood and can harm the kidneys and heart.",
        student: "High potassium, phosphate and urate with low calcium, leading to acute kidney injury and arrhythmia. Greatest risk in bulky high-grade disease such as Burkitt lymphoma.",
      },
      claims: ["HAEM-LYM-010"],
    },
  ],
  mindMap: [
    { label: "Hodgkin lymphoma", items: ["Reed-Sternberg cells", "Bimodal age", "Contiguous spread", "Nodular sclerosis commonest", "EBV association"] },
    { label: "High-grade NHL", items: ["Diffuse large B-cell lymphoma", "Burkitt lymphoma", "Rapid growth", "Potentially curable"] },
    { label: "Low-grade NHL", items: ["Follicular lymphoma", "Marginal zone (MALT) lymphoma", "Indolent, relapsing", "Can transform"] },
    { label: "B symptoms", items: ["Fever", "Drenching night sweats", "Weight loss"] },
    { label: "Work-up", items: ["Node biopsy", "PET-CT staging", "LDH", "HIV and hepatitis serology"] },
    { label: "Emergencies", items: ["Tumour lysis syndrome", "Neutropenic sepsis", "Superior vena cava obstruction", "Spinal cord compression"] },
  ],
  presentation: {
    symptoms: [
      { text: "Painless lump in the neck, axilla or groin for weeks", node: "nodes", presents: ["lymphadenopathy", "neck-lump"] },
      { text: "Drenching night sweats and unexplained fever", node: "bsymptoms", presents: ["night-sweats", "fever"] },
      { text: "Unintentional weight loss", node: "bsymptoms", presents: ["weight-loss"] },
      { text: "Generalised itch", node: "cytokines", presents: ["pruritus"] },
      { text: "Fatigue, recurrent infection or bruising", node: "marrow", presents: ["fatigue"] },
      { text: "Breathlessness, cough or facial swelling from a mediastinal mass", node: "mass", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "Non-tender, rubbery lymph nodes", node: "nodes", presents: ["lymphadenopathy"] },
      { text: "Splenomegaly, sometimes hepatomegaly", node: "clone", presents: ["organomegaly"] },
      { text: "Pallor or petechiae if the marrow is involved", node: "marrow", presents: ["pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Raised LDH", node: "ldh" },
      { text: "Full blood count may be normal, or show anaemia, cytopenias or lymphocytosis", node: "marrow" },
      { text: "Raised erythrocyte sedimentation rate (ESR) in Hodgkin lymphoma", node: "cytokines" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count, blood film, ESR, LDH, renal and liver function, urate, calcium",
        shows: {
          beginner: "Blood tests show whether the marrow, kidneys and liver are affected and how active the disease is.",
          student: "Cytopenias suggest marrow involvement; LDH is prognostic; baseline urate and renal function anticipate tumour lysis.",
        },
        node: "ldh",
        claims: ["HAEM-LYM-020"],
      },
      { test: "Chest radiograph", shows: "May show mediastinal widening from nodal disease.", node: "mass", claims: ["HAEM-LYM-020"] },
      { test: "HIV, hepatitis B and hepatitis C serology", shows: "HIV is a risk factor; hepatitis B can reactivate with rituximab and chemotherapy.", node: "risk", claims: ["HAEM-LYM-020"] },
    ],
    confirmatory: [
      {
        test: "Excision or core biopsy of an involved lymph node",
        shows: {
          beginner: "A piece of the gland is examined under the microscope. This is the test that makes the diagnosis.",
          student: "Node architecture, immunohistochemistry and genetics give the subtype. Fine needle aspiration loses architecture and is not adequate.",
        },
        node: "ldh",
        claims: ["HAEM-LYM-001"],
      },
    ],
    definitive: [
      { test: "PET-CT for staging (Lugano classification)", shows: "Extent of disease: nodes on one or both sides of the diaphragm and extranodal sites. Repeated to assess response.", node: "nodes", claims: ["HAEM-LYM-001", "HAEM-LYM-020"] },
      { test: "Bone marrow biopsy in selected cases", shows: "Marrow involvement where it would change management.", node: "marrow", claims: ["HAEM-LYM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unexplained lymphadenopathy with B symptoms, or persistent unexplained nodes: urgent suspected cancer referral", claims: ["HAEM-LYM-020"] },
      { action: "Recognise and treat emergencies: superior vena cava obstruction, cord compression, tumour lysis syndrome, neutropenic sepsis", claims: ["HAEM-LYM-020"] },
    ],
    firstLine: [
      { action: "Hodgkin lymphoma: combination chemotherapy (ABVD is the classic regimen), with radiotherapy to involved sites in early-stage disease", claims: ["HAEM-LYM-020"] },
      { action: "High-grade B-cell NHL: rituximab with combination chemotherapy (R-CHOP), given with curative intent", claims: ["HAEM-LYM-001", "HAEM-LYM-020"] },
      { action: "Low-grade NHL without symptoms: active monitoring (watch and wait); treat when symptomatic or organs are threatened", claims: ["HAEM-LYM-001", "HAEM-LYM-020"] },
    ],
    definitive: [
      { action: "Supportive care: tumour lysis prophylaxis with hydration and allopurinol or rasburicase, fertility preservation, infection prophylaxis, irradiated blood products for Hodgkin lymphoma", claims: ["HAEM-LYM-020"] },
      { action: "Long-term follow-up for late effects: second cancers, cardiac and lung toxicity, hypothyroidism after neck radiotherapy", claims: ["HAEM-LYM-020"] },
    ],
    escalation: [
      { action: "Relapsed or refractory disease: salvage chemotherapy and autologous stem cell transplant; newer options include targeted antibodies and CAR T-cell therapy in specialist centres", claims: ["HAEM-LYM-001", "HAEM-LYM-020"] },
    ],
  },
  reasoning: [
    { answer: "Lymphocytes multiply in lymph nodes in response to antigen and die when no longer needed." },
    { answer: "A lymphocyte acquires genetic changes that block apoptosis or drive division, and a clone accumulates." },
    { answer: "Nodes enlarge, cytokines cause systemic symptoms, marrow and immune function fail and bulky masses compress structures." },
    { answer: "Painless persistent lymphadenopathy, with or without fever, drenching night sweats and weight loss." },
    { answer: "Reactive nodes from infection, infectious mononucleosis, tuberculosis, HIV, metastatic carcinoma, leukaemia, sarcoidosis." },
    { answer: "Stridor or facial swelling from a mediastinal mass, back pain with leg weakness, fever on chemotherapy, tumour lysis syndrome." },
    { answer: "Get tissue, stage with PET-CT, then match treatment to subtype: cure high-grade and Hodgkin disease, control low-grade disease." },
    { answer: "Histological subtype, stage, fitness, B symptoms and whether indolent disease is causing symptoms." },
  ],
  twist: {
    change: "Two days after his first cycle of chemotherapy for a bulky high-grade lymphoma, another patient passes little urine and his ECG shows tall tented T waves.",
    consequence: "Tumour lysis syndrome: potassium, phosphate and urate released from dying cells have caused acute kidney injury and hyperkalaemia. Treat the hyperkalaemia urgently, give intravenous fluids and rasburicase, and involve renal and critical care teams.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a lymph node enlarged by lymphoma is usually painless while a node reacting to tonsillitis is tender.",
      prompt: "Think about the speed of enlargement and what is filling the node.",
      keyPoints: ["Reactive nodes enlarge fast with inflammation", "Capsule stretch and inflammatory mediators cause pain", "Lymphoma fills the node slowly with clonal cells", "Persistence beyond weeks points away from infection"],
      model: "A reactive node swells over days with acute inflammation, which stretches the capsule and releases mediators that cause tenderness, and it settles as the infection clears. In lymphoma a clone of cells accumulates over weeks to months, so the capsule accommodates and there is little acute inflammation; the node is rubbery, non-tender and does not go away.",
      rule: "Painless and persistent is more worrying than tender and brief.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman has had painless nodes in both sides of her neck and both groins for over a year. She feels well and her blood count is normal. Biopsy shows a low-grade B-cell lymphoma.",
      prompt: "What is the usual initial approach, and why?",
      keyPoints: ["Low-grade, advanced stage, asymptomatic", "Not curable with standard chemotherapy", "Early treatment does not improve survival", "Active monitoring until symptoms or organ threat"],
      model: "Active monitoring. Advanced low-grade lymphoma is indolent and not usually curable, and treating before symptoms does not make people live longer, so treatment is held until it is needed.",
      answerLabel: "Watch and wait",
      rule: "Low grade: treat the patient, not the scan.",
    },
    q3: {
      kind: "investigation",
      stem: "A 30-year-old man has a 3 cm painless supraclavicular node for six weeks with night sweats.",
      lead: "Which investigation will establish the diagnosis?",
      options: [
        { text: "Excision biopsy of the node", why: "Correct. Whole-node histology with immunohistochemistry is needed to diagnose and subtype lymphoma." },
        { text: "Fine needle aspiration", why: "Cytology loses node architecture and cannot reliably subtype lymphoma.", errorType: "knowledge" },
        { text: "PET-CT", why: "Stages disease after diagnosis; it does not give a tissue diagnosis.", errorType: "sequencing" },
        { text: "Serum LDH", why: "Prognostic and non-specific.", errorType: "discrimination" },
        { text: "Bone marrow aspirate", why: "Only assesses marrow involvement, and is often normal.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Lymphoma is a histological diagnosis that depends on architecture and immunophenotype.",
      rule: "Tissue is the issue: take the node.",
    },
    q4: {
      kind: "discrimination",
      stem: "A node biopsy shows scattered large binucleate cells with prominent nucleoli in a background of mixed inflammatory cells and bands of fibrosis.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Classical Hodgkin lymphoma", why: "Correct. Reed-Sternberg cells in an inflammatory background; fibrous bands indicate the nodular sclerosis subtype." },
        { text: "Diffuse large B-cell lymphoma", why: "Shows sheets of large malignant B cells, not scattered cells in a reactive background.", errorType: "discrimination" },
        { text: "Follicular lymphoma", why: "Shows crowded neoplastic follicles of small cleaved cells.", errorType: "discrimination" },
        { text: "Burkitt lymphoma", why: "Shows a starry-sky pattern of rapidly dividing medium-sized cells.", errorType: "knowledge" },
        { text: "Infectious mononucleosis", why: "Reactive, with atypical lymphocytes but preserved architecture and a short illness.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The Reed-Sternberg cell defines classical Hodgkin lymphoma; the malignant cells are few and the bulk is reactive.",
      rule: "Owl-eye cells in a reactive crowd: Hodgkin.",
    },
    q5: {
      kind: "management",
      stem: "A 19-year-old with Burkitt lymphoma is about to start chemotherapy. His urate is already raised.",
      lead: "Which measure best reduces his main early risk?",
      options: [
        { text: "Intravenous hydration and rasburicase before treatment", why: "Correct. He is at high risk of tumour lysis syndrome; rasburicase breaks down existing urate." },
        { text: "Prophylactic platelet transfusion", why: "Does not address tumour lysis.", errorType: "application" },
        { text: "Oral potassium supplements", why: "Dangerous: tumour lysis causes hyperkalaemia.", errorType: "mechanism" },
        { text: "Delay chemotherapy until the urate falls on its own", why: "The tumour is growing rapidly and urate will not fall without treatment.", errorType: "sequencing" },
        { text: "Calcium supplements", why: "Low calcium follows high phosphate; routine supplements risk calcium phosphate deposition.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Bulky, rapidly dividing tumours release potassium, phosphate and nucleic acids when treated; prevention is fluids and urate control.",
      rule: "Fast tumour, big kill: protect the kidneys first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Genetic damage in a lymphocyte": { beginner: "A white cell picks up DNA faults" },
    "Malignant clone escapes apoptosis and proliferates": { beginner: "The faulty cell keeps multiplying" },
    "Painless, rubbery lymphadenopathy": { beginner: "Painless swollen glands" },
    "Cytokine release": { beginner: "The cancer releases chemical signals" },
    "B symptoms: fever, drenching night sweats, weight loss": { beginner: "Fevers, soaking sweats, weight loss" },
    "Raised LDH; biopsy shows effaced node architecture": { beginner: "Blood marker up; gland biopsy shows the cancer" },
    "Marrow infiltration and immune failure": { beginner: "Too few blood cells, more infections" },
    "Mass effect: superior vena cava obstruction, cord compression": { beginner: "Big glands press on veins or nerves" },
    "Tumour lysis syndrome on treatment": { beginner: "Dying cancer cells flood the blood" },
  },
  enquiry: {
    opening: "The fastest-growing lymphomas are often the ones that can be cured, while the slowest usually cannot.",
    questions: [
      {
        question: "Why is an aggressive lymphoma more curable than an indolent one?",
        status: "established",
        answer: {
          beginner: "Chemotherapy mainly kills cells that are dividing. Fast cancers are dividing all the time, so more of them are caught. Slow ones have many resting cells that survive and regrow later.",
          student: "Cytotoxic drugs act on cycling cells. High-grade lymphomas have a high growth fraction, so combination chemotherapy can eradicate the clone. Low-grade lymphomas accumulate mainly through failure of apoptosis, with many quiescent cells that survive treatment, so remission is followed by relapse.",
          advanced: "The explanation is incomplete: cure also depends on the genetics of the clone, its dependence on its microenvironment and immune surveillance. Some high-grade subtypes respond poorly despite rapid growth, and immunotherapies can produce long remissions in indolent disease.",
        },
        discriminate: "Does the proportion of dividing cells in a biopsy predict response to chemotherapy within a single subtype?",
        limits: "This is a general teaching model; outcomes vary widely by subtype and with newer targeted treatments.",
        claims: ["HAEM-LYM-010"],
      },
    ],
  },
  sources: [S.ng52, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-LYM-010", text: "Lymphocyte development and germinal-centre biology; translocations in follicular and Burkitt lymphoma; Reed-Sternberg cells and the pattern of spread in Hodgkin lymphoma; grade and curability in non-Hodgkin lymphoma; B symptoms; LDH as a marker of turnover; complications including marrow failure, mass effect and tumour lysis syndrome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-LYM-001", text: "NICE NG52 (non-Hodgkin lymphoma only): consider excision biopsy first; needle core biopsy (maximum cores of largest calibre) when surgery risk outweighs benefit, with excision if core biopsy is not diagnostic. FDG-PET-CT to confirm staging in stage 1 diffuse large B-cell lymphoma and localised follicular lymphoma, and at the end of treatment for diffuse large B-cell and Burkitt lymphoma; no routine interim PET-CT. Localised stage 2A follicular lymphoma: local radiotherapy first line; watch and wait if asymptomatic and radiotherapy unsuitable; rituximab induction for advanced asymptomatic disease; rituximab with chemotherapy, then maintenance, for advanced symptomatic disease. Diffuse large B-cell lymphoma: rituximab-based immunochemotherapy (polatuzumab vedotin with R-CHP an option if IPI 2 to 5); consider 30 Gy consolidation radiotherapy to bulky sites; CNS prophylaxis for testis, breast, adrenal or kidney involvement or 4 to 5 risk factors. Relapse: salvage immunochemotherapy then autologous transplant if chemosensitive; CAR T-cell therapy for early relapse or refractory large B-cell lymphoma.", source: "nice-ng52", locator: "Recommendations 1.1.1 to 1.1.3, 1.2.1, 1.2.3, 1.2.4, 1.3.1, 1.3.2, 1.3.4 to 1.3.6, 1.6.1, 1.6.2, 1.6.4 to 1.6.6, 1.6.12, 1.6.15, 1.6.16", review: "unreviewed" },
    { id: "HAEM-LYM-020", text: "Hodgkin lymphoma (no NICE guideline: ABVD, involved-site radiotherapy, irradiated blood products); baseline bloods and virology; chest radiograph; urgent referral criteria (see NG12); bone marrow biopsy; emergencies; tumour lysis prophylaxis; fertility preservation; late effects. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
