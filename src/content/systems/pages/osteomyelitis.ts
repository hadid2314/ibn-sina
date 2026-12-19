import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Osteomyelitis. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const osteomyelitis: TopicPage = {
  slug: "osteomyelitis",
  vignette: {
    text:
      "A 7-year-old boy has had a fever and pain just below his right knee for three days and now will not put weight on the leg. There was no injury that his parents remember. He looks unwell. There is warmth and exquisite point tenderness over the upper tibia, but he lets you move the knee gently through most of its range. CRP is markedly raised and the white cell count is high. Plain radiographs of the tibia are normal.",
    question: "Why is the pain over the bone rather than in the joint, and why is the X-ray normal?",
    reveal:
      "Acute haematogenous osteomyelitis of the proximal tibial metaphysis, most likely from Staphylococcus aureus. Bacteria carried in the blood settle in the slow-flowing metaphyseal vessels of a growing bone. X-ray changes take one to two weeks to appear, so MRI is used to confirm it. Take blood cultures, start intravenous antibiotics promptly and involve the orthopaedic team, as an abscess may need draining.",
  },
  summary: {
    beginner:
      "Osteomyelitis is an infection inside a bone. Germs can reach the bone through the blood, from a nearby wound or ulcer, or during an injury or operation. It causes pain, fever and tenderness over the bone. It needs a long course of antibiotics and sometimes an operation to remove infected bone.",
    student:
      "Osteomyelitis is infection of bone. Routes: haematogenous (children, metaphysis of long bones; adults, vertebrae), contiguous spread (diabetic foot ulcers, pressure ulcers) and direct inoculation (open fractures, surgery, prosthetic material). Staphylococcus aureus is the commonest organism overall; Kingella kingae in young children, Salmonella in sickle cell disease, Pseudomonas after puncture wounds through footwear, coagulase-negative staphylococci with implants, mixed flora in diabetic feet. Acute (days to weeks) versus chronic (dead bone or sequestrum, involucrum, sinus). Investigations: FBC, CRP, ESR, blood cultures, X-ray (late changes), MRI (investigation of choice), bone biopsy for culture. Treatment: prolonged antibiotics guided by culture (often several weeks) plus surgical debridement for abscess, sequestrum or infected metalwork.",
    advanced:
      "Bone is a hostile site for antibiotics: rigid walls allow pressure to rise and compress vessels, dead bone has no blood supply, and staphylococci form biofilm and can persist inside osteoblasts. This explains why chronic osteomyelitis rarely clears without surgery and why relapse can occur years later. Children's acute haematogenous disease, in contrast, often responds to a short intravenous course followed by oral antibiotics.",
  },
  normal: {
    beginner: "Bone is living tissue with its own blood supply, constantly renewed by bone cells.",
    student:
      "Long bones have a diaphysis, metaphysis and epiphysis. In children, metaphyseal capillary loops turn sharply into sinusoids with slow, turbulent flow just below the growth plate. Cortical bone is nourished from the endosteum and periosteum.",
    advanced: "The periosteum in children is thick and loosely attached, so pus lifts it easily and new bone (involucrum) forms beneath it.",
  },
  keyPoints: [
    "Fever, bone pain, point tenderness and reluctance to bear weight in a child: think acute osteomyelitis.",
    "Staphylococcus aureus is the commonest organism; Salmonella in sickle cell disease.",
    "X-ray is often normal for the first one to two weeks; MRI is the investigation of choice.",
    "Blood cultures (and bone biopsy where possible) before antibiotics, unless the patient is septic.",
    "Prolonged antibiotics; surgery for abscess, sequestrum or infected implants.",
  ],
  mechanism: [
    {
      id: "seed",
      kind: "trigger",
      label: "Bacteria reach bone: blood, adjacent ulcer or direct inoculation",
      why: {
        beginner: "Germs get into the bone through the blood, a wound or an operation.",
        student: "Bacteraemia (children, people who inject drugs, haemodialysis), diabetic foot ulcers, open fractures and surgery. Risk factors: diabetes, peripheral arterial disease, sickle cell disease, immunosuppression.",
      },
      claims: ["MSK-OM-010"],
    },
    {
      id: "inflame",
      kind: "process",
      label: "Acute suppurative inflammation in the medulla",
      from: [{ id: "seed", verb: "multiply and trigger", type: "causes" }],
      why: {
        beginner: "The body fights the infection inside the bone, making pus.",
        student: "In children bacteria lodge in slow-flowing metaphyseal sinusoids; neutrophil influx and pus form within the rigid medullary cavity.",
      },
      claims: ["MSK-OM-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Raised intraosseous pressure and vascular thrombosis",
      from: [{ id: "inflame", verb: "in a rigid space causes", type: "causes" }],
      predict: "Pus cannot expand the bone. What happens to its blood supply?",
      why: {
        beginner: "The pus has nowhere to go, so it squeezes the blood vessels.",
        student: "Pressure compresses vessels; pus tracks through Haversian and Volkmann canals to lift the periosteum, stripping its blood supply.",
      },
      claims: ["MSK-OM-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Bone pain, fever and refusal to bear weight",
      from: [{ id: "inflame", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Constant pain, high temperature and not wanting to use the limb.",
        student: "Point tenderness over the metaphysis, warmth and swelling; systemic upset; in adults with vertebral disease, back pain with fever.",
      },
      claims: ["MSK-OM-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Raised CRP, ESR and white cells; positive cultures",
      from: [{ id: "inflame", verb: "is shown by", type: "reveals" }],
      why: "Inflammatory markers rise and help monitor response; blood cultures are positive in about half of haematogenous cases; bone biopsy gives the organism.",
      claims: ["MSK-OM-020"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "MRI marrow oedema early; X-ray changes late",
      from: [{ id: "pressure", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "An MRI shows the infection early; an X-ray takes a week or two to change.",
        student: "X-ray needs substantial bone loss to show lucency and periosteal reaction (about 10 to 14 days). MRI shows marrow oedema and abscess early.",
      },
      claims: ["MSK-OM-020"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Chronic osteomyelitis: sequestrum, involucrum and sinus",
      from: [{ id: "pressure", verb: "if untreated leaves dead bone, causing", type: "risk" }],
      why: {
        beginner: "Dead bone can stay infected for years and leak through the skin.",
        student: "Dead bone (sequestrum) is enclosed by new periosteal bone (involucrum); a draining sinus may form; biofilm resists antibiotics. Long-standing sinuses can rarely undergo squamous cell change (Marjolin ulcer).",
      },
      claims: ["MSK-OM-010"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Septic arthritis, growth disturbance and sepsis",
      from: [{ id: "inflame", verb: "can spread, causing", type: "risk" }],
      why: "Where the metaphysis is intra-articular (proximal femur, proximal humerus) infection can enter the joint; growth plate damage causes limb length discrepancy; bacteraemia can cause sepsis.",
      claims: ["MSK-OM-010"],
    },
  ],
  mindMap: [
    { label: "Routes", items: ["Haematogenous", "Contiguous (ulcers)", "Direct (open fracture, surgery)"] },
    { label: "Organisms", items: ["Staphylococcus aureus", "Kingella kingae (young children)", "Salmonella (sickle cell)", "Pseudomonas (puncture through shoe)", "Mixed (diabetic foot)", "Mycobacterium tuberculosis (spine)"] },
    { label: "Tests", items: ["CRP, ESR, FBC", "Blood cultures", "X-ray", "MRI", "Bone biopsy"] },
    { label: "Treatment", items: ["IV then oral antibiotics", "Debridement", "Remove infected metalwork", "Optimise diabetes and circulation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Localised bone pain, constant and worse at night", node: "pain", presents: ["bone-pain"], claims: ["MSK-OM-010"] },
      { text: "Fever and malaise", node: "pain", presents: ["fever"] },
      { text: "Child refusing to walk or limping", node: "pain", presents: ["limping-child"] },
      { text: "Vertebral osteomyelitis: back pain with fever", node: "pain", presents: ["back-pain"] },
    ],
    signs: [
      { text: "Point tenderness, warmth and swelling over bone", node: "pain" },
      { text: "Non-healing ulcer with bone visible or probe-to-bone positive in a diabetic foot", node: "seed", presents: ["skin-ulcer-s"] },
      { text: "Discharging sinus over bone in chronic disease", node: "chronic" },
    ],
    labs: [
      { text: "Raised CRP and ESR, neutrophilia", node: "bloods" },
      { text: "Positive blood cultures or bone biopsy", node: "bloods" },
      { text: "MRI marrow oedema; later X-ray lucency and periosteal reaction", node: "imaging" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "FBC, CRP, ESR and blood cultures",
        shows: {
          beginner: "Blood tests show inflammation and may grow the germ.",
          student: "Inflammatory markers support infection and track response; take cultures before antibiotics.",
        },
        node: "bloods",
        claims: ["MSK-OM-020"],
      },
      { test: "Plain radiograph", shows: "Often normal early; later lucency, periosteal reaction, sequestrum. Excludes fracture and tumour.", node: "imaging", claims: ["MSK-OM-020"] },
    ],
    confirmatory: [
      { test: "MRI", shows: "Marrow oedema, abscess and soft tissue extent early in disease.", node: "imaging", claims: ["MSK-OM-020"] },
    ],
    definitive: [
      { test: "Bone biopsy or surgical sample for culture and histology", shows: "Organism and sensitivities; excludes tumour.", node: "bloods", claims: ["MSK-OM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sepsis: resuscitate and give empirical intravenous antibiotics immediately after cultures; otherwise obtain cultures and, where feasible, a bone sample before starting", claims: ["MSK-OM-001", "MSK-OM-020"] },
    ],
    firstLine: [
      { action: "Empirical antibiotics covering Staphylococcus aureus per local guidance, adjusted to culture; prolonged course (several weeks), intravenous then oral when improving", claims: ["MSK-OM-020"] },
    ],
    definitive: [
      { action: "Surgical drainage of subperiosteal or intraosseous abscess; debridement of sequestrum; removal or exchange of infected metalwork", claims: ["MSK-OM-020"] },
    ],
    escalation: [
      { action: "Chronic or diabetic foot osteomyelitis: multidisciplinary care (orthopaedics, microbiology, diabetic foot, vascular); consider amputation when limb salvage fails", claims: ["MSK-OM-020"] },
    ],
  },
  reasoning: [
    { answer: "Bone is living tissue with a blood supply; in children the metaphysis has slow sinusoidal flow." },
    { answer: "Bacteria seed bone via blood, adjacent ulcer or direct inoculation and cause suppurative infection." },
    { answer: "Pus in a rigid space raises pressure, kills bone and lifts the periosteum; dead bone harbours bacteria." },
    { answer: "Bone pain, fever, point tenderness, refusal to bear weight; in adults back pain or a non-healing ulcer." },
    { answer: "Septic arthritis, cellulitis, fracture, Ewing sarcoma or other tumour, Charcot foot, sickle cell crisis." },
    { answer: "Sepsis, spread into a joint, epidural abscess with neurology in vertebral disease." },
    { answer: "Identify the organism, give prolonged appropriate antibiotics and remove pus and dead bone." },
    { answer: "Implants, sequestrum, diabetes and poor circulation change the plan towards surgery and longer treatment." },
  ],
  twist: {
    change: "The child is 9 and has sickle cell disease, with fever and pain in the femur.",
    consequence: "Salmonella becomes an important organism alongside Staphylococcus aureus, so empirical cover must include it; a vaso-occlusive crisis is the main differential and can look identical.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why acute haematogenous osteomyelitis in children typically affects the metaphysis.",
      prompt: "Think about blood flow beneath the growth plate.",
      keyPoints: ["Metaphyseal capillary loops", "Sharp turns into sinusoids", "Slow turbulent flow", "Bacteria settle; few phagocytes"],
      model: "Near the growth plate capillaries loop sharply into wide sinusoids where flow is slow and turbulent and phagocytic activity is low, so bacteria in the blood settle and multiply there.",
      rule: "Slow flow, bacteria settle.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with diabetes has a foot ulcer over the first metatarsal head; a sterile probe touches bone.",
      prompt: "What complication is likely?",
      keyPoints: ["Diabetic foot ulcer", "Probe-to-bone positive", "Contiguous spread", "Osteomyelitis"],
      model: "Contiguous osteomyelitis of the metatarsal: X-ray and MRI, bone sample for culture, prolonged antibiotics and diabetic foot team review.",
      answerLabel: "Osteomyelitis",
      rule: "Probe touches bone: think osteomyelitis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 6-year-old has four days of fever and tibial tenderness. X-ray is normal.",
      lead: "Which investigation best confirms the diagnosis?",
      options: [
        { text: "MRI of the tibia", why: "Correct. Shows marrow oedema and abscess early." },
        { text: "Repeat X-ray in six weeks", why: "Delay risks bone damage.", errorType: "sequencing" },
        { text: "Bone density scan", why: "Not relevant.", errorType: "knowledge" },
        { text: "Ultrasound of the abdomen", why: "Wrong site.", errorType: "reading" },
        { text: "Accept the normal X-ray as excluding infection", why: "X-ray lags by one to two weeks.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Early osteomyelitis is radiographically occult; MRI is the investigation of choice.",
      rule: "Normal X-ray does not exclude early osteomyelitis.",
    },
    q4: {
      kind: "discrimination",
      stem: "A child with sickle cell disease has osteomyelitis. Apart from Staphylococcus aureus, which organism is characteristically associated?",
      lead: "Choose one.",
      options: [
        { text: "Salmonella species", why: "Correct. Associated with sickle cell disease." },
        { text: "Pseudomonas aeruginosa", why: "Puncture wounds through footwear.", errorType: "discrimination" },
        { text: "Kingella kingae", why: "Young children generally, not specific to sickle cell.", errorType: "discrimination" },
        { text: "Mycobacterium tuberculosis", why: "Spinal disease (Pott), not this association.", errorType: "knowledge" },
        { text: "Streptococcus mutans", why: "Oral flora; not a typical bone pathogen.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Salmonella osteomyelitis is a classic association with sickle cell disease.",
      rule: "Sickle cell: think Salmonella.",
    },
    q5: {
      kind: "management",
      stem: "A man has a discharging sinus over a tibia fractured years ago; imaging shows a sequestrum.",
      lead: "What is required for cure?",
      options: [
        { text: "Surgical debridement of dead bone plus targeted antibiotics", why: "Correct. Dead bone must be removed." },
        { text: "Oral antibiotics alone for two weeks", why: "Antibiotics cannot reach dead bone.", errorType: "mechanism" },
        { text: "Topical antiseptic to the sinus", why: "Treats only the surface.", errorType: "application" },
        { text: "Observation", why: "Infection persists and may cause sepsis or malignant change.", errorType: "application" },
        { text: "Bisphosphonate", why: "No role in infection.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Chronic osteomyelitis with sequestrum needs surgical debridement plus culture-directed antibiotics.",
      rule: "Dead bone: remove it.",
    },
  },
  levels: {
    "Bacteria reach bone: blood, adjacent ulcer or direct inoculation": { beginner: "Germs reach the bone" },
    "Acute suppurative inflammation in the medulla": { beginner: "Pus forms inside the bone" },
    "Raised intraosseous pressure and vascular thrombosis": { beginner: "Pressure cuts off the blood supply" },
    "Bone pain, fever and refusal to bear weight": { beginner: "Painful bone and fever" },
    "Raised CRP, ESR and white cells; positive cultures": { beginner: "Blood tests show infection" },
    "MRI marrow oedema early; X-ray changes late": { beginner: "MRI shows it early" },
    "Chronic osteomyelitis: sequestrum, involucrum and sinus": { beginner: "Dead bone keeps the infection going" },
    "Septic arthritis, growth disturbance and sepsis": { beginner: "It can spread to a joint or the blood" },
  },
  enquiry: {
    opening: "Antibiotics that cure most infections in days often fail in bone even when the bacteria are fully sensitive.",
    questions: [
      {
        question: "Why do sensitive bacteria survive antibiotics in chronic osteomyelitis?",
        status: "established",
        answer: {
          beginner: "The germs hide in dead bone and in a slimy layer where the medicine cannot reach them well.",
          student: "Dead bone has no blood supply, so drugs do not reach it; biofilm on bone and implants protects slow-growing bacteria; Staphylococcus aureus can persist inside osteoblasts.",
          advanced: "Biofilm bacteria show phenotypic tolerance rather than genetic resistance; small-colony variants and intracellular persistence explain late relapse. Local antibiotic carriers aim to bypass poor perfusion.",
        },
        discriminate: "Comparing relapse rates after debridement with and without local antibiotic carriers, controlling for completeness of debridement.",
        limits: "Studies are heterogeneous in site, organism and surgical technique.",
        claims: ["MSK-OM-010"],
      },
    ],
  },
  sources: [S.ng141, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-OM-010", text: "Bone vascular anatomy and metaphyseal predilection in children; routes of infection and risk factors; organisms and associations (Staphylococcus aureus, Kingella, Salmonella in sickle cell, Pseudomonas, mixed flora in diabetic foot, tuberculosis); pathogenesis of sequestrum, involucrum and sinus; biofilm and intracellular persistence; complications including septic arthritis, growth disturbance and Marjolin ulcer. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-OM-001", text: "NG141: exclude mimics (immunisation or bite reactions, venous insufficiency); consider a swab only if skin is broken with penetrating injury, water exposure or infection acquired abroad; consider marking the edge. Offer an antibiotic, orally unless unable or severely unwell; review IV by 48 hours. Adults: flucloxacillin 5 to 7 days; clarithromycin, doxycycline or (in pregnancy) erythromycin if allergic; near the eyes or nose co-amoxiclav 7 days. Manage predisposing conditions (diabetes, venous insufficiency, eczema, oedema). Reassess if worse, not improving in 2 to 3 days, systemically very unwell, disproportionate pain or spreading. Refer to hospital for orbital cellulitis, osteomyelitis, septic arthritis, necrotising fasciitis or sepsis. No routine prophylaxis; specialists may consider it after 2 or more treated episodes in 12 months.", source: "nice-ng141", locator: "Recommendations 1.1.1 to 1.1.14, 1.2.1 (table 1), 1.3.1, 1.3.2", review: "unreviewed" },
    { id: "MSK-OM-020", text: "FBC, CRP, ESR and blood cultures before antibiotics; X-ray changes late (about 10 to 14 days); MRI as the investigation of choice; bone biopsy for culture; immediate empirical antibiotics in sepsis; prolonged antibiotics covering Staphylococcus aureus per local guidance, intravenous then oral; surgical drainage, debridement and removal of infected metalwork; multidisciplinary care for chronic and diabetic foot osteomyelitis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
