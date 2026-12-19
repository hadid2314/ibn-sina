import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bone tumours, primary and secondary, including osteosarcoma and Ewing sarcoma. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const boneTumoursPrimaryAndSecondaryIncludingOsteosarcomaEwingSarcoma: TopicPage = {
  slug: "bone-tumours-primary-and-secondary-including-osteosarcoma-ewing-sarcoma",
  vignette: {
    text:
      "A 15-year-old girl who plays hockey has had an ache above her left knee for two months. Her GP thought it was a sports strain, but the pain now wakes her at night and paracetamol no longer helps. There is a firm, tender swelling over the lower femur and she has a slight limp. She is otherwise well. A plain radiograph shows a destructive lesion in the distal femoral metaphysis with an ill-defined edge, a 'sunburst' periosteal reaction and a triangular lift of the periosteum at its margin.",
    question: "Why does unexplained bone pain at night in a teenager need urgent imaging, and what does the radiograph suggest?",
    reveal:
      "Osteosarcoma of the distal femur, the commonest primary malignant bone tumour in adolescents, arising at the fast-growing metaphysis around the knee. Aggressive tumour growth destroys bone and lifts the periosteum, forming Codman's triangle and sunburst new bone. She needs urgent referral to a specialist bone sarcoma centre for MRI of the whole bone, staging CT of the chest and a biopsy planned by that team, then chemotherapy and limb-sparing surgery.",
  },
  summary: {
    beginner:
      "Tumours in bone are either cancers that started in bone (rare, often in children and young adults) or cancers that spread to bone from elsewhere (much more common, in older adults). Warning signs are bone pain that is constant or wakes you at night, a lump, or a bone that breaks with little force. Specialist teams treat bone cancers with chemotherapy, surgery and sometimes radiotherapy.",
    student:
      "Secondary (metastatic) bone disease is far more common than primary bone tumours; typical primaries are breast, prostate, lung, kidney and thyroid, plus myeloma as a primary marrow malignancy. Primary malignant tumours: osteosarcoma (adolescents, metaphysis around the knee and proximal humerus; sunburst periosteal reaction, Codman's triangle; associations with retinoblastoma (RB1), Li-Fraumeni (TP53), Paget disease and prior radiotherapy), Ewing sarcoma (children and young people, diaphysis of long bones and pelvis; onion-skin periosteal reaction; fever and raised inflammatory markers mimicking infection; EWSR1-FLI1 translocation t(11;22)), chondrosarcoma (older adults, pelvis and proximal femur). Benign lesions include osteochondroma, enchondroma, osteoid osteoma (night pain relieved by NSAIDs), simple bone cyst and giant cell tumour. Unexplained bone swelling or pain in a young person needs urgent X-ray; suspected primary bone sarcoma is referred to a specialist centre before biopsy. Metastases cause pain, pathological fracture, hypercalcaemia and spinal cord compression.",
    advanced:
      "A poorly planned biopsy can contaminate tissue planes and convert a limb-sparing operation into an amputation, which is why biopsy is done by or with the treating sarcoma surgeon. Response of osteosarcoma to neoadjuvant chemotherapy (percentage necrosis in the resected specimen) is a strong prognostic marker. Metastases favour red marrow (axial skeleton) because of its blood supply and a permissive microenvironment; lytic versus sclerotic patterns reflect the balance of osteoclast and osteoblast activation by tumour-derived factors.",
  },
  normal: {
    beginner: "Bone is living tissue that is constantly broken down and rebuilt, and grows fastest near the ends of long bones in teenagers.",
    student:
      "Long bones grow at the physis; the adjacent metaphysis has the highest cell turnover and blood flow. Remodelling balances osteoclast resorption (RANKL driven) and osteoblast formation. Red marrow in adults lies mainly in the axial skeleton and proximal long bones.",
    advanced: "Tumour types echo the tissue of origin and its peak activity: osteoid-forming in rapidly growing metaphyses, small round cells in diaphyseal marrow, cartilage-forming in older adults.",
  },
  keyPoints: [
    "In adults most malignant bone lesions are metastases (breast, prostate, lung, kidney, thyroid) or myeloma.",
    "Osteosarcoma: adolescents, metaphysis around the knee, sunburst and Codman's triangle.",
    "Ewing sarcoma: young people, diaphysis or pelvis, onion-skin reaction, may mimic infection.",
    "Persistent or night bone pain or an unexplained bone swelling in a young person: urgent X-ray.",
    "Refer suspected primary bone sarcoma to a specialist centre before biopsy.",
  ],
  mechanism: [
    {
      id: "origin",
      kind: "trigger",
      label: "Malignant cells in bone: primary sarcoma or metastatic deposits",
      why: {
        beginner: "Cancer cells either start in bone or travel there from another cancer.",
        student: "Primary: mutations in mesenchymal cells (RB1, TP53, EWSR1 fusions); risk with prior radiotherapy and Paget disease. Secondary: haematogenous spread, often via vertebral venous plexus, from breast, prostate, lung, kidney, thyroid.",
      },
      claims: ["MSK-BT-010"],
    },
    {
      id: "remodel",
      kind: "process",
      label: "Tumour disrupts bone remodelling",
      from: [{ id: "origin", verb: "releases factors that", type: "causes" }],
      why: {
        beginner: "The tumour makes the bone break down or form abnormally.",
        student: "Tumour-derived factors activate osteoclasts (lytic: breast, lung, kidney, thyroid, myeloma) or osteoblasts (sclerotic: prostate); osteosarcoma cells make malignant osteoid.",
      },
      claims: ["MSK-BT-010"],
    },
    {
      id: "periosteum",
      kind: "process",
      label: "Cortical breach and periosteal lifting",
      from: [{ id: "remodel", verb: "as it grows outwards causes", type: "causes" }],
      predict: "A fast-growing tumour lifts the periosteum faster than new bone can form. What pattern appears on X-ray?",
      why: {
        beginner: "The tumour breaks through the outer bone and pushes up its lining.",
        student: "Aggressive growth produces Codman's triangle and sunburst (osteosarcoma) or layered onion-skin reaction (Ewing sarcoma), with a soft tissue mass.",
      },
      claims: ["MSK-BT-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Persistent bone pain, worse at night, and swelling",
      from: [{ id: "periosteum", verb: "stretches pain fibres, causing", type: "causes" }],
      why: {
        beginner: "Pain that does not go away, wakes you at night, and a lump.",
        student: "Non-mechanical, progressive pain; palpable mass; limp or reduced movement of the nearby joint. Ewing sarcoma may add fever, weight loss and raised inflammatory markers.",
      },
      claims: ["MSK-BT-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Aggressive lesion on X-ray; MRI and staging CT",
      from: [{ id: "periosteum", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "An X-ray shows the damaged bone; scans show how far it has spread.",
        student: "Aggressive features: wide zone of transition, cortical destruction, periosteal reaction, soft tissue mass. MRI of the whole bone, CT chest, bone scan or PET for staging; biopsy at the specialist centre.",
      },
      claims: ["MSK-BT-020"],
    },
    {
      id: "fracture",
      kind: "complication",
      label: "Pathological fracture",
      from: [{ id: "remodel", verb: "weakens bone, leading to", type: "risk" }],
      why: {
        beginner: "Weakened bone can break with little force.",
        student: "Lytic lesions in weight-bearing bone, especially with cortical destruction, risk fracture; scoring systems guide prophylactic fixation.",
      },
      claims: ["MSK-BT-010"],
    },
    {
      id: "calcium",
      kind: "complication",
      label: "Hypercalcaemia of malignancy",
      from: [{ id: "remodel", verb: "with osteolysis releases calcium, causing", type: "risk" }],
      why: "Bone resorption by metastases and myeloma (and PTHrP from some tumours) raises calcium: thirst, polyuria, constipation, confusion. Treated with intravenous fluids then a bisphosphonate.",
      claims: ["MSK-BT-020"],
    },
    {
      id: "mscc",
      kind: "complication",
      label: "Metastatic spinal cord compression",
      from: [{ id: "origin", verb: "in the vertebrae can cause", type: "risk" }],
      why: {
        beginner: "Cancer in the spine can squash the spinal cord and cause weakness or paralysis.",
        student: "Back pain, then limb weakness, sensory level and sphincter disturbance; emergency MRI of the whole spine, corticosteroids and radiotherapy or surgery.",
      },
      claims: ["MSK-BT-020"],
    },
    {
      id: "lung",
      kind: "complication",
      label: "Pulmonary metastases from primary sarcoma",
      from: [{ id: "origin", verb: "spreads by blood to cause", type: "risk" }],
      why: "Osteosarcoma and Ewing sarcoma spread mainly to the lungs (and bone), so CT chest is part of staging; metastatic disease worsens prognosis.",
      claims: ["MSK-BT-010"],
    },
  ],
  mindMap: [
    { label: "Secondary", items: ["Breast", "Prostate (sclerotic)", "Lung", "Kidney", "Thyroid", "Myeloma"] },
    { label: "Primary malignant", items: ["Osteosarcoma", "Ewing sarcoma", "Chondrosarcoma"] },
    { label: "Benign", items: ["Osteochondroma", "Enchondroma", "Osteoid osteoma", "Simple bone cyst", "Giant cell tumour"] },
    { label: "Complications", items: ["Pathological fracture", "Hypercalcaemia", "Spinal cord compression", "Lung metastases"] },
    { label: "Treatment", items: ["Chemotherapy", "Limb-sparing surgery", "Radiotherapy", "Bisphosphonate or denosumab", "Prophylactic fixation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent, progressive bone pain, often worse at night", node: "pain", presents: ["bone-pain"], claims: ["MSK-BT-010"] },
      { text: "Limp or reduced use of a limb in a child or young person", node: "pain", presents: ["limping-child"] },
      { text: "Back pain in a person with cancer", node: "mscc", presents: ["back-pain"] },
      { text: "Thirst, constipation and confusion from high calcium", node: "calcium", presents: ["electrolyte-abnormalities", "confusion-acute-and-chronic"] },
      { text: "Weight loss and fever (Ewing sarcoma, metastatic disease)", node: "origin", presents: ["weight-loss", "fever"] },
    ],
    signs: [
      { text: "Firm, tender bony swelling", node: "pain", presents: ["musculoskeletal-deformities"] },
      { text: "Fracture after minimal trauma", node: "fracture", presents: ["minor-trauma"] },
      { text: "Leg weakness, sensory level or sphincter disturbance", node: "mscc", presents: ["limb-weakness"] },
    ],
    labs: [
      { text: "X-ray: destructive lesion with periosteal reaction or lytic/sclerotic deposits", node: "xray" },
      { text: "Raised calcium with lytic metastases or myeloma; raised alkaline phosphatase (ALP) in osteosarcoma and many metastases", node: "calcium" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Very urgent (within 48 hours) plain radiograph of the painful bone",
        shows: {
          beginner: "The first picture of the bone shows whether something is eating into it.",
          student: "Aggressive versus non-aggressive features; any young person with unexplained bone swelling or pain needs a prompt X-ray.",
        },
        node: "xray",
        claims: ["MSK-BT-001"],
      },
      { test: "Bloods: FBC, calcium, ALP, renal function, inflammatory markers; myeloma screen and PSA where relevant", shows: "Hypercalcaemia, raised ALP, evidence of myeloma or a primary.", node: "calcium", claims: ["MSK-BT-020"] },
    ],
    confirmatory: [
      { test: "MRI of the whole involved bone and staging CT chest (bone scan or PET as directed)", shows: "Local extent, skip lesions and metastases.", node: "xray", claims: ["MSK-BT-020"] },
    ],
    definitive: [
      { test: "Biopsy planned and performed at a specialist bone sarcoma centre", shows: "Histological diagnosis and molecular markers (for example EWSR1 rearrangement in Ewing sarcoma).", node: "origin", claims: ["MSK-BT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected primary bone sarcoma: urgent referral to a specialist bone sarcoma service; suspected spinal cord compression or hypercalcaemia: treat as an emergency", claims: ["MSK-BT-001", "MSK-BT-020"] },
    ],
    firstLine: [
      { action: "Osteosarcoma: neoadjuvant chemotherapy, surgical resection (limb-sparing where possible), then adjuvant chemotherapy", claims: ["MSK-BT-020"] },
      { action: "Ewing sarcoma: multi-agent chemotherapy with surgery and/or radiotherapy for local control (Ewing sarcoma is radiosensitive)", claims: ["MSK-BT-020"] },
    ],
    definitive: [
      { action: "Bone metastases: analgesia, radiotherapy for pain, bisphosphonate or denosumab, prophylactic fixation of lesions at high fracture risk, treatment of the primary", claims: ["MSK-BT-020"] },
    ],
    escalation: [
      { action: "Metastatic or relapsed disease: multidisciplinary oncology care, resection of lung metastases in selected cases, palliative care; long-term follow-up for late effects in survivors", claims: ["MSK-BT-020"] },
    ],
  },
  reasoning: [
    { answer: "Bone is constantly remodelled; the metaphysis grows fastest in adolescents; red marrow lies in the axial skeleton." },
    { answer: "Malignant cells arise in bone or seed it from a primary elsewhere and disrupt remodelling." },
    { answer: "Bone destruction or abnormal formation causes pain, mass, fracture, hypercalcaemia and cord compression." },
    { answer: "Persistent night pain, a bony swelling, limp, pathological fracture, or back pain in someone with cancer." },
    { answer: "Osteomyelitis, stress fracture, benign tumours (osteoid osteoma, bone cyst), growing pains, myeloma, Paget disease." },
    { answer: "Neurological signs (cord compression), hypercalcaemia, pathological fracture, rapidly enlarging mass." },
    { answer: "Diagnose and stage at a specialist centre, then chemotherapy and surgery for primary sarcoma; control symptoms and complications for metastases." },
    { answer: "Primary versus secondary, histological type, response to chemotherapy and presence of metastases change the plan." },
  ],
  twist: {
    change: "A 12-year-old boy has a painful swelling of the mid-shaft of the femur with fever, raised CRP and an 'onion-skin' periosteal reaction.",
    consequence: "The diaphyseal site, systemic features and onion-skin pattern suggest Ewing sarcoma rather than osteosarcoma; it can be mistaken for osteomyelitis, so specialist imaging and biopsy are needed before treating as infection.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why osteosarcoma most often arises around the knee in adolescents.",
      prompt: "Think about where and when bone grows fastest.",
      keyPoints: ["Distal femoral and proximal tibial growth plates", "Greatest growth in adolescence", "High cell turnover in the metaphysis", "More divisions, more chance of mutation"],
      model: "The distal femur and proximal tibia contain the most active growth plates, and growth peaks in adolescence. The metaphysis has very high osteoblastic turnover, so more cell divisions occur there and malignant transformation is most likely at that site and age.",
      rule: "Fastest growth, highest risk.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old man with prostate cancer has new back pain and an X-ray showing multiple sclerotic vertebral lesions.",
      prompt: "What are these lesions?",
      keyPoints: ["Older adult", "Known primary", "Sclerotic deposits", "Prostate metastases"],
      model: "Sclerotic bone metastases from prostate cancer; check neurology for cord compression and calcium.",
      answerLabel: "Sclerotic metastases",
      rule: "Prostate metastases are sclerotic.",
    },
    q3: {
      kind: "discrimination",
      stem: "Which X-ray feature is classically associated with Ewing sarcoma?",
      lead: "Choose one.",
      options: [
        { text: "Onion-skin (lamellated) periosteal reaction", why: "Correct. Layered periosteal new bone." },
        { text: "Sunburst periosteal reaction", why: "Typical of osteosarcoma.", errorType: "discrimination" },
        { text: "Soap-bubble lesion at the epiphysis in an adult", why: "Typical of giant cell tumour.", errorType: "discrimination" },
        { text: "Small lucent nidus with surrounding sclerosis", why: "Osteoid osteoma.", errorType: "discrimination" },
        { text: "Pencil-in-cup deformity", why: "Psoriatic arthritis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Ewing sarcoma: diaphysis, onion-skin periosteal reaction, soft tissue mass.",
      rule: "Onion skin: Ewing; sunburst: osteosarcoma.",
    },
    q4: {
      kind: "management",
      stem: "A 16-year-old has an aggressive lesion in the proximal tibia on X-ray suspicious of primary bone sarcoma.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent referral to a specialist bone sarcoma centre", why: "Correct. Imaging and biopsy are planned by the treating team." },
        { text: "Local needle biopsy in the general orthopaedic clinic", why: "A poorly placed biopsy can compromise limb-sparing surgery.", errorType: "sequencing" },
        { text: "Physiotherapy and review in three months", why: "Delays diagnosis of a malignancy.", errorType: "application" },
        { text: "Start antibiotics for presumed osteomyelitis", why: "Treats the wrong diagnosis without a tissue diagnosis.", errorType: "discrimination" },
        { text: "Immediate amputation", why: "Staging and neoadjuvant chemotherapy come first; most have limb-sparing surgery.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Suspected primary bone sarcoma: refer before biopsy.",
      rule: "Biopsy where the surgery will be done.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A woman with breast cancer and bone metastases is confused, thirsty and constipated.",
      lead: "Which test is most urgent?",
      options: [
        { text: "Serum (adjusted) calcium", why: "Correct. Hypercalcaemia of malignancy." },
        { text: "CT head before any blood tests", why: "Calcium is quicker and more likely; imaging may follow.", errorType: "sequencing" },
        { text: "Bone scan", why: "Does not explain the acute symptoms.", errorType: "application" },
        { text: "Tumour markers", why: "Do not guide immediate management.", errorType: "knowledge" },
        { text: "Thyroid function tests", why: "Less likely given the context.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Lytic metastases cause hypercalcaemia: check calcium; treat with intravenous fluids then a bisphosphonate.",
      rule: "Bones, stones, groans, moans: check calcium.",
    },
  },
  levels: {
    "Malignant cells in bone: primary sarcoma or metastatic deposits": { beginner: "Cancer cells in bone" },
    "Tumour disrupts bone remodelling": { beginner: "Bone breaks down or builds wrongly" },
    "Cortical breach and periosteal lifting": { beginner: "Tumour pushes through the bone" },
    "Persistent bone pain, worse at night, and swelling": { beginner: "Pain at night and a lump" },
    "Aggressive lesion on X-ray; MRI and staging CT": { beginner: "Scans show the tumour" },
    "Pathological fracture": { beginner: "Bone breaks easily" },
    "Hypercalcaemia of malignancy": { beginner: "Too much calcium in the blood" },
    "Metastatic spinal cord compression": { beginner: "Spine cancer squashes the cord" },
    "Pulmonary metastases from primary sarcoma": { beginner: "Spread to the lungs" },
  },
  enquiry: {
    opening: "Some cancers spread to bone so often that the skeleton seems to be a chosen destination rather than a chance landing site.",
    questions: [
      {
        question: "Why do breast and prostate cancers spread to bone so much more than many other cancers?",
        status: "emerging",
        answer: {
          beginner: "Bone marrow seems to be good soil for some cancer cells, and the veins of the spine give them an easy route there.",
          student: "The 'seed and soil' idea: tumour cells with particular adhesion molecules and chemokine receptors home to marrow, where growth factors released during bone resorption feed them, creating a vicious cycle. The valveless vertebral venous plexus offers a route from pelvis and breast to spine.",
          advanced: "Specific signalling (for example CXCL12 to CXCR4, PTHrP to RANKL) is supported experimentally; how dormant cells in marrow reawaken years later remains poorly understood.",
        },
        discriminate: "Tracking disseminated tumour cells in marrow and correlating their molecular profile with later bone relapse.",
        limits: "Much of the evidence comes from animal models and cell lines.",
        claims: ["MSK-BT-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-BT-010", text: "Bone remodelling and growth; common primaries for bone metastases and lytic versus sclerotic patterns; osteosarcoma (age, metaphyseal site, sunburst and Codman's triangle, RB1, TP53, Paget disease and radiation associations); Ewing sarcoma (diaphysis and pelvis, onion-skin, systemic features, EWSR1-FLI1); chondrosarcoma and benign bone tumours; pathological fracture; pulmonary metastases; seed and soil mechanisms. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-BT-001", text: "NICE NG12 (updated April 2026): in children and young people consider a very urgent (within 48 hours) direct access X-ray for unexplained bone swelling or pain, and a very urgent referral (appointment within 48 hours) for specialist assessment if an X-ray suggests bone sarcoma. In adults consider a suspected cancer pathway referral if an X-ray suggests bone sarcoma.", source: "nice-ng12", locator: "Recommendations 1.11.1 to 1.11.3", review: "unreviewed" },
    { id: "MSK-BT-020", text: "Bloods including calcium, ALP, myeloma screen and PSA; MRI of the whole bone and staging CT chest; biopsy at a specialist bone sarcoma centre; neoadjuvant chemotherapy and limb-sparing surgery for osteosarcoma; chemotherapy with surgery or radiotherapy for Ewing sarcoma; radiotherapy, bisphosphonate or denosumab and prophylactic fixation for metastases; emergency management of hypercalcaemia and metastatic spinal cord compression. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
