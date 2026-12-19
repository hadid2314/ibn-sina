import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bone pain: how bone produces pain and how to separate fracture, malignancy (metastases, myeloma, primary bone
 * tumours), metabolic bone disease (osteomalacia, Paget's disease), infection and ischaemia. Teaching draft, not
 * clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const bonePain: TopicPage = {
  slug: "bone-pain",
  vignette: {
    text:
      "A 72-year-old woman has had two months of aching in her ribs and lower back that is worse at night. She is tired, thirsty and constipated, and has had two chest infections this winter. Her haemoglobin is low, her calcium is raised, her renal function has worsened and her alkaline phosphatase is normal.",
    question: "What is the most likely cause of her bone pain, and what tests come next?",
    reveal:
      "Multiple myeloma: a clonal plasma cell disorder in the marrow. Myeloma cells activate osteoclasts and suppress osteoblasts, so bone is destroyed without new bone formation, which is why calcium rises while alkaline phosphatase stays normal. Marrow infiltration causes anaemia and loss of normal antibodies causes infections; light chains damage the kidneys. Next: serum protein electrophoresis, serum free light chains, urine for Bence Jones protein and imaging of the skeleton, with urgent haematology referral. The hypercalcaemia needs IV fluids now.",
  },
  summary: {
    beginner:
      "Bone pain is a deep, boring ache that is often worse at night. It can come from a broken bone, cancer spreading to bone, cancer of the bone marrow, soft bones from lack of vitamin D, a bone disorder where the bone is remodelled badly (Paget's disease), infection in the bone, or bone that has lost its blood supply. Blood tests for calcium and a bone enzyme, and X-rays, sort out most causes.",
    student:
      "Bone pain arises from the richly innervated periosteum and from raised pressure or destruction within the medullary cavity. Causes: fracture (traumatic, fragility, stress or pathological), malignancy (metastases from breast, prostate, lung, kidney and thyroid; multiple myeloma; primary tumours such as osteosarcoma and Ewing sarcoma in the young), metabolic bone disease (osteomalacia, Paget's disease, hyperparathyroidism), osteomyelitis, avascular necrosis and sickle cell crisis. Red flags: constant or night pain, a past cancer, weight loss, fever, a pathological fracture or hypercalcaemia. First tests: full blood count, CRP and ESR, bone profile (calcium, phosphate, alkaline phosphatase (ALP)), renal function, and a plain radiograph of the painful site.",
    advanced:
      "The ALP pattern separates mechanisms: it reflects osteoblast activity, so it rises with osteoblastic metastases, Paget's disease, osteomalacia and healing fractures, but stays normal in myeloma, where osteoblasts are suppressed and bone scintigraphy may miss lytic lesions. Osteoporosis itself is painless; pain appears when a fragility fracture occurs. Night pain in a child or young adult, or a tender swelling, needs imaging to exclude a primary bone tumour, since 'growing pains' do not cause localised swelling or limp.",
  },
  normal: {
    beginner: "Bone is living tissue, constantly broken down and rebuilt, and is wrapped in a thin skin (the periosteum) full of nerves.",
    student:
      "Osteoclasts resorb bone and osteoblasts lay down osteoid that is mineralised with calcium and phosphate, under the control of parathyroid hormone, vitamin D and local signals such as RANKL. Sensory fibres are dense in the periosteum and also run in the marrow and cortex.",
    advanced: "Periosteal stretching from expansion, fracture or subperiosteal pus is intensely painful; tumour-derived factors and acidosis also sensitise bone nociceptors, giving the background ache of cancer bone pain.",
  },
  keyPoints: [
    "Constant bone pain worse at night: exclude malignancy and infection.",
    "Raised calcium with normal ALP and anaemia: think myeloma.",
    "Isolated raised ALP with normal calcium in an older adult: think Paget's disease.",
    "Low phosphate, low or normal calcium, high ALP and proximal weakness: think osteomalacia.",
    "Night pain or a tender swelling around the knee in a young person needs an X-ray.",
  ],
  mechanism: [
    {
      id: "periost",
      kind: "trigger",
      label: "Nociceptors in periosteum, cortex and marrow",
      why: {
        beginner: "The outer skin of bone and the marrow inside it are full of pain nerves.",
        student: "Stretching of the periosteum, raised intraosseous pressure, local acidosis and inflammatory mediators all stimulate bone nociceptors.",
      },
      claims: ["MSP-BNP-010"],
    },
    {
      id: "fracture",
      kind: "process",
      label: "Fracture breaks the cortex and tears the periosteum",
      from: [{ id: "periost", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "A break in the bone tears its nerve-rich skin.",
        student: "Traumatic fractures follow adequate force; fragility fractures follow minimal force in osteoporosis; stress fractures follow repetitive loading; pathological fractures occur through bone weakened by tumour or metabolic disease.",
      },
      claims: ["MSP-BNP-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Metastases, myeloma or primary tumour replace and destroy bone",
      from: [{ id: "periost", verb: "are triggered when", type: "causes" }],
      predict: "Why is ALP normal in myeloma but raised in prostate cancer metastases?",
      why: {
        beginner: "Cancer cells growing in bone eat away at it or make abnormal bone.",
        student: "Lytic lesions (myeloma, breast, lung, kidney, thyroid) come from osteoclast activation; sclerotic lesions (prostate) from osteoblast stimulation. Primary tumours (osteosarcoma, Ewing sarcoma) occur mainly in children and young adults.",
      },
      claims: ["MSP-BNP-010"],
    },
    {
      id: "metab",
      kind: "process",
      label: "Defective mineralisation or disordered remodelling (osteomalacia, Paget's disease)",
      from: [{ id: "periost", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "Bones become soft from lack of vitamin D, or are rebuilt in a chaotic way.",
        student: "Vitamin D deficiency leaves osteoid unmineralised, giving diffuse bone pain, tenderness and proximal myopathy. In Paget's disease, excessive osteoclast activity followed by disorganised new bone produces enlarged, weak, painful bones.",
      },
      claims: ["MSP-BNP-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Infection or ischaemia raises pressure in the bone (osteomyelitis, infarction)",
      from: [{ id: "periost", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "Germs in the bone, or loss of its blood supply, cause swelling inside a rigid space.",
        student: "Haematogenous osteomyelitis (often Staphylococcus aureus) in children and people who inject drugs; contiguous spread from diabetic foot ulcers. Sickle cell vaso-occlusion and avascular necrosis cause bone infarction.",
      },
      claims: ["MSP-BNP-010"],
    },
    {
      id: "night",
      kind: "symptom",
      label: "Deep, constant ache worse at night, with local tenderness",
      from: [
        { id: "tumour", verb: "is felt as", type: "causes" },
        { id: "infect", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "A boring ache that does not go away with rest and often wakes the person.",
        student: "Pain unrelated to activity, worse at night, with focal tenderness, suggests tumour or infection; fever and a hot swollen limb favour infection; weight loss and a past cancer favour metastases.",
      },
      claims: ["MSP-BNP-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Calcium, phosphate and ALP pattern, with raised inflammatory markers in infection",
      from: [
        { id: "tumour", verb: "is shown by", type: "reveals" },
        { id: "metab", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests for calcium and a bone-building enzyme point to the cause.",
        student: "Myeloma: high calcium, normal ALP, anaemia, raised ESR. Osteoblastic metastases: high ALP, often high calcium. Paget's: isolated high ALP. Osteomalacia: low phosphate, low or normal calcium, high ALP, high PTH. Osteomyelitis: high CRP and white cells.",
      },
      claims: ["MSP-BNP-020"],
    },
    {
      id: "xray",
      kind: "sign",
      label: "Radiograph shows fracture, lytic or sclerotic lesion, or periosteal reaction",
      from: [{ id: "fracture", verb: "is seen as", type: "reveals" }],
      why: "Fracture lines; punched-out lytic lesions in myeloma; sclerotic deposits in prostate cancer; cortical thickening and expansion in Paget's; Looser zones in osteomalacia; periosteal reaction and destructive change in sarcoma and, later, in osteomyelitis.",
      claims: ["MSP-BNP-020"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Pathological fracture, hypercalcaemia or spinal cord compression",
      from: [
        { id: "tumour", verb: "can cause", type: "risk" },
        { id: "infect", verb: "can cause", type: "risk" },
      ],
      why: "Weakened bone breaks with little force; widespread bone resorption raises calcium, causing confusion, dehydration and renal impairment; vertebral collapse or epidural tumour or abscess compresses the cord. Untreated osteomyelitis becomes chronic with dead bone.",
      claims: ["MSP-BNP-010"],
    },
  ],
  mindMap: [
    { label: "Fracture", items: ["Traumatic fracture", "Fragility fracture", "Stress fracture", "Pathological fracture"] },
    { label: "Malignant", items: ["Bone metastases", "Multiple myeloma", "Osteosarcoma", "Ewing sarcoma", "Leukaemia in children"] },
    { label: "Metabolic", items: ["Osteomalacia and rickets", "Paget's disease of bone", "Hyperparathyroidism", "Renal bone disease"] },
    { label: "Infection and ischaemia", items: ["Osteomyelitis", "Septic arthritis spreading to bone", "Sickle cell crisis", "Avascular necrosis"] },
    { label: "Red flags", items: ["Night or rest pain", "Past cancer", "Weight loss", "Fever", "Tender swelling", "Hypercalcaemia", "Neurological symptoms"] },
    { label: "Key tests", items: ["Full blood count", "Bone profile and ALP", "CRP and ESR", "Renal function", "Plain radiograph", "Myeloma screen", "MRI"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pain after an injury or fall, unable to bear weight", node: "fracture", presents: ["minor-trauma", "falls"] },
      { text: "Constant, night pain with weight loss or a past cancer", node: "night", presents: ["weight-loss", "back-pain"] },
      { text: "Fever with a hot, painful limb or a child refusing to walk", node: "infect", presents: ["fever", "limping-child"] },
      { text: "Diffuse aches with weakness climbing stairs", node: "metab", presents: ["neuromuscular-weakness"] },
      { text: "Thirst, constipation, confusion with the pain", node: "comp", presents: ["polydipsia-thirst", "confusion-acute-and-chronic"] },
      { text: "Tiredness and recurrent infections", node: "tumour", presents: ["fatigue", "anaemia-presentation"] },
    ],
    signs: [
      { text: "Focal bony tenderness, swelling or warmth", node: "night" },
      { text: "Bowed long bones, enlarged skull or deafness", node: "metab", presents: ["musculoskeletal-deformities", "hearing-loss"] },
      { text: "Deformity and abnormal movement at a fracture site", node: "fracture" },
      { text: "Leg weakness, sensory level or sphincter disturbance", node: "comp", presents: ["limb-weakness"] },
    ],
    labs: [
      { text: "High calcium with normal ALP and anaemia", node: "bloods", claims: ["MSP-BNP-020"] },
      { text: "Isolated raised ALP", node: "bloods", claims: ["MSP-BNP-020"] },
      { text: "Low phosphate, high ALP, low vitamin D", node: "bloods", claims: ["MSP-BNP-020"] },
      { text: "Raised CRP and white cell count", node: "bloods", claims: ["MSP-BNP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count, CRP and ESR, bone profile with ALP, renal function",
        shows: {
          beginner: "Shows anaemia, inflammation and calcium problems.",
          student: "The calcium, phosphate and ALP pattern separates myeloma, metastases, Paget's disease and osteomalacia; CRP and white cells point to infection.",
        },
        node: "bloods",
        claims: ["MSP-BNP-001", "MSP-BNP-020"],
      },
      { test: "Plain radiograph of the painful bone (two views)", shows: "Fracture, lytic or sclerotic lesion, periosteal reaction, Paget's changes.", node: "xray", claims: ["MSP-BNP-020"] },
    ],
    confirmatory: [
      { test: "Myeloma screen: serum protein electrophoresis, serum free light chains and urine Bence Jones protein", shows: "Monoclonal protein or light chains.", node: "tumour", claims: ["MSP-BNP-001", "MSP-BNP-020"] },
      { test: "Vitamin D and PTH; PSA and other tests for a primary cancer as indicated", shows: "Osteomalacia or hyperparathyroidism; source of metastases.", node: "metab", claims: ["MSP-BNP-020"] },
      { test: "MRI of the affected area; blood cultures in suspected osteomyelitis", shows: "Marrow oedema, abscess, tumour extent or cord compression; organism.", node: "infect", claims: ["MSP-BNP-020"] },
    ],
    definitive: [
      { test: "Bone biopsy at a specialist centre (for a suspected primary tumour, biopsy only after specialist imaging); staging CT or whole-body imaging", shows: "Tissue diagnosis and organism or tumour type; extent of disease.", node: "tumour", claims: ["MSP-BNP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Adequate analgesia, immobilise a suspected fracture, assess neurovascular status", claims: ["MSP-BNP-020"] },
      { action: "Symptomatic hypercalcaemia: IV fluids and then a bisphosphonate, with monitoring of renal function", claims: ["MSP-BNP-020"] },
      { action: "Neurological signs with suspected spinal metastasis: same-day metastatic cord compression pathway", claims: ["MSP-BNP-020"] },
    ],
    firstLine: [
      { action: "Suspected osteomyelitis: blood cultures and imaging, then IV antibiotics; surgical debridement if abscess or dead bone", claims: ["MSP-BNP-020"] },
      { action: "Osteomalacia: vitamin D replacement and calcium; Paget's disease: bisphosphonate for pain from active disease", claims: ["MSP-BNP-020"] },
    ],
    definitive: [
      { action: "Bone metastases: oncology-led treatment, radiotherapy for painful deposits, bisphosphonates or denosumab, orthopaedic fixation of impending fractures", claims: ["MSP-BNP-020"] },
      { action: "Myeloma: haematology-led treatment; primary bone tumours: sarcoma centre treatment", claims: ["MSP-BNP-020"] },
    ],
    escalation: [
      { action: "Urgent referral for suspected myeloma, primary bone sarcoma or metastatic disease; orthopaedics for fractures; critical care for severe hypercalcaemia or sepsis", claims: ["MSP-BNP-001", "MSP-BNP-020"] },
    ],
  },
  reasoning: [
    { answer: "Bone is remodelled constantly by osteoclasts and osteoblasts; the periosteum and marrow are innervated and sense injury." },
    { answer: "Fracture, tumour destruction, defective mineralisation, disordered remodelling, infection or ischaemia stimulates bone nociceptors." },
    { answer: "Weak bone fractures, calcium rises with resorption, the spinal cord can be compressed and infection can spread or become chronic." },
    { answer: "Character and timing of pain (activity, rest, night), focal tenderness or swelling, systemic features and the age of the patient." },
    { answer: "Common: fracture, metastases in older adults, osteomalacia. Dangerous: myeloma, metastatic cord compression, osteomyelitis, primary bone sarcoma. Also Paget's disease, sickle cell crisis and avascular necrosis." },
    { answer: "Night or rest pain, past cancer, weight loss, fever, hypercalcaemia, neurological deficit, a tender swelling in a young person." },
    { answer: "Relieve pain and protect the bone, correct dangerous calcium, then find the cause from bloods and imaging and treat it." },
    { answer: "The calcium and ALP pattern and the radiograph change the pathway; neurological signs make it an emergency." },
  ],
  twist: {
    change: "The patient is a 15-year-old boy with three months of night pain above the knee and a firm tender swelling; his calcium is normal.",
    consequence: "A primary bone tumour such as osteosarcoma becomes the main concern. Urgent radiograph and referral to a bone sarcoma service; biopsy only at the specialist centre.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why ALP is usually normal in myeloma but raised in osteoblastic metastases from prostate cancer.",
      prompt: "Which bone cell makes ALP?",
      keyPoints: ["ALP reflects osteoblast activity", "Myeloma activates osteoclasts", "Myeloma suppresses osteoblasts", "Prostate deposits stimulate osteoblasts", "Hence different ALP patterns"],
      model: "ALP is produced by active osteoblasts. Myeloma cells drive osteoclast resorption and suppress osteoblasts, so bone is lost without repair and ALP stays normal. Prostate cancer deposits stimulate osteoblasts to lay down new sclerotic bone, so ALP rises.",
      rule: "ALP tracks bone building, not bone loss.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old woman treated for breast cancer has new thoracic back pain worse at night and is unsteady walking. She is confused and thirsty.",
      prompt: "What are the most dangerous problems to recognise?",
      keyPoints: ["Past breast cancer", "Night pain in the thoracic spine", "Gait disturbance", "Confusion and thirst suggest hypercalcaemia", "Metastatic cord compression"],
      model: "Bone metastases causing hypercalcaemia and possible metastatic spinal cord compression. Check calcium, give IV fluids, and use the same-day cord compression pathway with urgent whole-spine MRI.",
      answerLabel: "Bone metastases with cord compression and hypercalcaemia",
      rule: "Past cancer plus new bone pain: metastasis until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 75-year-old man has aching in his right tibia, which looks bowed and feels warm. Calcium and phosphate are normal; ALP is markedly raised; liver enzymes are normal.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Paget's disease of bone", why: "Correct. Isolated raised ALP, warm bowed long bone in an older adult." },
        { text: "Osteomalacia", why: "Would usually show low phosphate and diffuse pain with proximal weakness.", errorType: "discrimination" },
        { text: "Multiple myeloma", why: "Typically raised calcium and normal ALP.", errorType: "mechanism" },
        { text: "Osteoporosis", why: "Bloods are normal and it is painless without fracture.", errorType: "knowledge" },
        { text: "Primary hyperparathyroidism", why: "Calcium would be raised.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "An isolated high ALP with normal calcium and a deformed, warm long bone fits Paget's disease.",
      rule: "Old, bowed, hot bone and only ALP up: Paget's.",
    },
    q4: {
      kind: "investigation",
      stem: "A 70-year-old has back pain, anaemia, raised calcium and worsening renal function. ALP is normal.",
      lead: "Which investigation is most useful next?",
      options: [
        { text: "Serum protein electrophoresis and serum free light chains", why: "Correct. Screens for the monoclonal protein of myeloma." },
        { text: "Isotope bone scan", why: "Lytic myeloma lesions may not take up tracer.", errorType: "mechanism" },
        { text: "Vitamin D level", why: "Osteomalacia gives low or normal calcium.", errorType: "discrimination" },
        { text: "PSA alone", why: "Does not explain normal ALP with high calcium and anaemia.", errorType: "application" },
        { text: "Repeat calcium in three months", why: "Delays diagnosis of a likely malignancy.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Hypercalcaemia, anaemia, renal impairment and bone pain with normal ALP point to myeloma; the myeloma screen confirms it.",
      rule: "CRAB features: screen for myeloma.",
    },
    q5: {
      kind: "management",
      stem: "A 68-year-old with known metastatic lung cancer is drowsy with bone pain. Corrected calcium is markedly raised and he is clinically dehydrated.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "IV fluid rehydration with monitoring", why: "Correct. Restores volume and promotes calcium excretion; a bisphosphonate follows." },
        { text: "IV bisphosphonate alone", why: "Takes days to act and is given after rehydration.", errorType: "sequencing" },
        { text: "Loop diuretic", why: "Worsens dehydration unless already fluid-replete.", errorType: "mechanism" },
        { text: "Oral calcium restriction only", why: "Too slow and does not address the cause.", errorType: "application" },
        { text: "Palliative radiotherapy now", why: "Treats focal pain but not the dangerous calcium.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Symptomatic hypercalcaemia is treated first with IV fluids, then a bisphosphonate, while the cause is managed.",
      rule: "High calcium: fluids first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Nociceptors in periosteum, cortex and marrow": { beginner: "Bone is full of pain nerves" },
    "Fracture breaks the cortex and tears the periosteum": { beginner: "A broken bone" },
    "Metastases, myeloma or primary tumour replace and destroy bone": { beginner: "Cancer in the bone" },
    "Defective mineralisation or disordered remodelling (osteomalacia, Paget's disease)": { beginner: "Soft or badly rebuilt bone" },
    "Infection or ischaemia raises pressure in the bone (osteomyelitis, infarction)": { beginner: "Infection or lost blood supply" },
    "Deep, constant ache worse at night, with local tenderness": { beginner: "Constant ache, worse at night" },
    "Calcium, phosphate and ALP pattern, with raised inflammatory markers in infection": { beginner: "Blood tests point to the cause" },
    "Radiograph shows fracture, lytic or sclerotic lesion, or periosteal reaction": { beginner: "X-ray shows the damage" },
    "Pathological fracture, hypercalcaemia or spinal cord compression": { beginner: "Bones break, calcium rises, nerves squeezed" },
  },
  enquiry: {
    opening: "Cancer in bone can be agonising in one person and painless in another with a similar-looking deposit.",
    questions: [
      {
        question: "Why does cancer in bone hurt so much, and why does the pain vary so widely?",
        status: "emerging",
        answer: {
          beginner: "Cancer in bone irritates the nerves directly, makes the area acidic and weakens the bone, and how much of this happens varies between tumours.",
          student: "Tumour and osteoclast activity acidify bone, release inflammatory mediators and stretch the periosteum; sensory nerves sprout into the tumour. Movement-related pain reflects mechanical weakness.",
          advanced: "Animal models suggest nerve sprouting and central sensitisation, but how well they predict human pain, and why deposit size correlates poorly with pain, is not established.",
        },
        discriminate: "Does the density of nerve fibres in human bone deposits predict pain severity independently of size and site?",
        limits: "Much of the mechanistic evidence comes from animal models.",
        claims: ["MSP-BNP-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSP-BNP-010", text: "Innervation of bone and mechanisms of bone pain; types of fracture; lytic and sclerotic metastases, myeloma and primary bone tumours; osteomalacia and Paget's disease; osteomyelitis and bone infarction; pathological fracture, hypercalcaemia and cord compression; mechanisms of cancer bone pain. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSP-BNP-001", text: "NICE NG12 (read 2026-12-19): at 60 and over with persistent bone pain, especially back pain, or an unexplained fracture, offer FBC, calcium, plasma viscosity or ESR, serum protein electrophoresis and serum free light chains (urine Bence Jones if free light chains unavailable), and refer on a suspected cancer pathway if results suggest myeloma. Consider suspected cancer referral in adults (very urgent within 48 hours in children and young people) if an X-ray suggests bone sarcoma; consider a very urgent X-ray in children and young people with unexplained bone pain or swelling. Persistent or unexplained bone pain in children prompts a very urgent FBC for leukaemia.", source: "nice-ng12", locator: "Recommendations 1.10.3 to 1.10.5, 1.11.1 to 1.11.3", review: "unreviewed" },
    { id: "MSP-BNP-020", text: "Calcium, phosphate and ALP patterns; full blood count, CRP, ESR and renal function; radiograph findings; myeloma screen; vitamin D, PTH and PSA; MRI and blood cultures; biopsy at a specialist centre and staging; analgesia and immobilisation; IV fluids then bisphosphonate for hypercalcaemia; metastatic cord compression pathway; antibiotics and debridement for osteomyelitis; vitamin D replacement; bisphosphonates for Paget's; radiotherapy, bone-targeted agents and fixation for metastases; specialist referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
