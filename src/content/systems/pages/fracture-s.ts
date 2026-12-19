import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Fractures, including pathological fractures. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Complications of fractures, osteoporosis and fragility fractures, and dislocation have their own pages.
 */
export const fractureS: TopicPage = {
  slug: "fracture-s",
  vignette: {
    text:
      "A 34-year-old cyclist comes off his bike at speed and lands on his outstretched right arm. His forearm is visibly bent halfway along its length, very painful and swollen, and he will not let anyone move it. The skin over the bend is intact. He can feel all his fingers, and the radial pulse is present.",
    question: "What has happened to the forearm, what must be checked before and after anything is done to it, and how will it be put right?",
    reveal:
      "A displaced closed fracture of the radius and ulna shafts. The force exceeded the strength of the bone. Check the skin, nerves and circulation beyond the injury, give analgesia, splint it, and X-ray two views including the joints above and below. Forearm shaft fractures in adults usually need open reduction and internal fixation to restore length and rotation. Re-check neurovascular status after every manoeuvre and watch for compartment syndrome.",
  },
  summary: {
    beginner:
      "A fracture is a broken bone. Most happen when a strong force hits normal bone; some happen with little force because the bone is already weak from thinning or a tumour (a pathological fracture). The broken ends are lined up if needed and held still until the body knits them back together, which takes weeks.",
    student:
      "A fracture is a break in bone continuity. Describe it by bone and site, pattern (transverse, oblique, spiral, comminuted, segmental, avulsion, greenstick or buckle in children), displacement (translation, angulation, rotation, shortening), whether it is open (compound) or closed, and joint involvement. Assess with ATLS-style primary survey in high-energy trauma, then examine the skin, distal neurovascular status and compartments. X-ray in two orthogonal views including the joint above and below. Principles: analgesia, reduce (if displaced), hold (cast, splint, traction, internal or external fixation) and rehabilitate. Open fractures need prompt intravenous antibiotics, tetanus cover, photographs, a saline-soaked dressing and urgent surgical debridement. A pathological fracture occurs through abnormal bone (osteoporosis, metastasis, myeloma, primary bone tumour, Paget disease, osteomalacia) after trivial force; look for the cause before fixing it.",
    advanced:
      "Healing depends on the mechanical environment as well as biology: absolute stability (compression plating) gives primary bone healing without callus, whereas relative stability (casts, intramedullary nails) gives secondary healing through callus, which needs some micromotion. A lesion in a long bone may need prophylactic fixation before it breaks; scoring systems estimate the risk, and fixing a metastatic fracture without knowing the primary can spread a sarcoma along the canal, so biopsy first if the diagnosis is uncertain.",
  },
  normal: {
    beginner: "Bone is living tissue, strong but slightly flexible, and constantly repaired. When it breaks it can heal with new bone rather than scar.",
    student:
      "Cortical bone resists bending and torsion; cancellous bone absorbs compressive load. Periosteum, endosteum and marrow supply the osteoprogenitor cells and blood vessels that make healing possible.",
    advanced: "Bone fails in tension first; the fracture pattern reflects the load: bending gives transverse or butterfly fragments, torsion gives spiral, axial compression gives crush or burst patterns.",
  },
  keyPoints: [
    "Describe a fracture: bone, site, pattern, displacement, open or closed, joint involved.",
    "Check skin, distal nerves, pulses and compartments before and after any manipulation.",
    "X-ray two views at right angles, including the joint above and below.",
    "Open fracture: antibiotics, tetanus, photograph, sterile dressing, urgent debridement.",
    "Fracture after trivial force: think of a pathological cause and look for it.",
  ],
  mechanism: [
    {
      id: "load",
      kind: "trigger",
      label: "Force exceeds bone strength",
      why: {
        beginner: "Either a big force on normal bone, or a small force on weak bone, or repeated small loads.",
        student: "High-energy trauma, low-energy falls on fragile bone, repetitive stress (stress fracture) or a focal lesion (pathological fracture).",
      },
      claims: ["MSK-FRAC-010"],
    },
    {
      id: "break",
      kind: "process",
      label: "Cortex breaks and fragments displace",
      from: [{ id: "load", verb: "breaks the cortex, so", type: "causes" }],
      predict: "Which way will the fragments move once the bone is broken, and why?",
      why: {
        beginner: "The pieces move out of line, pulled by muscles and pushed by the force.",
        student: "Displacement follows the direction of force and the pull of attached muscles, causing shortening, angulation and rotation.",
      },
      claims: ["MSK-FRAC-010"],
    },
    {
      id: "haematoma",
      kind: "process",
      label: "Bleeding and inflammation at the fracture",
      from: [{ id: "break", verb: "tears vessels, forming", type: "causes" }],
      why: {
        beginner: "Blood collects around the break, causing swelling and bruising.",
        student: "Haematoma and inflammatory mediators recruit cells for repair; large bones (pelvis, femur) can bleed enough to cause shock.",
      },
      claims: ["MSK-FRAC-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Pain, swelling, deformity, loss of function",
      from: [{ id: "haematoma", verb: "with displacement produces", type: "causes" }],
      why: {
        beginner: "It hurts, swells, may look bent and cannot be used normally.",
        student: "Localised bony tenderness, crepitus, abnormal movement and deformity; occult fractures may have only tenderness.",
      },
      claims: ["MSK-FRAC-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Fracture line on two-view X-ray",
      from: [{ id: "break", verb: "is shown by", type: "reveals" }],
      why: "Two orthogonal views show displacement that one view can hide; CT for complex joint fractures; MRI for occult fractures such as scaphoid or hip.",
      claims: ["MSK-FRAC-020"],
    },
    {
      id: "heal",
      kind: "process",
      label: "Callus forms and remodels",
      from: [{ id: "haematoma", verb: "is organised into", type: "causes" }],
      why: {
        beginner: "Over weeks the body lays down soft then hard new bone to join the ends.",
        student: "Inflammation, soft callus (cartilage), hard callus (woven bone) and remodelling to lamellar bone; needs blood supply and appropriate stability.",
      },
      claims: ["MSK-FRAC-010"],
    },
    {
      id: "open",
      kind: "complication",
      label: "Open fracture: infection risk",
      from: [{ id: "break", verb: "if the skin is breached causes", type: "risk" }],
      why: "Bacteria reach the fracture site; deep infection and osteomyelitis threaten healing.",
      claims: ["MSK-FRAC-001", "MSK-FRAC-020"],
    },
    {
      id: "neurovasc",
      kind: "complication",
      label: "Nerve, vessel or compartment injury",
      from: [{ id: "break", verb: "can damage nearby", type: "risk" }],
      why: "Displaced fragments stretch or cut nerves and arteries; swelling in a closed compartment can cause compartment syndrome.",
      claims: ["MSK-FRAC-010"],
    },
  ],
  mindMap: [
    { label: "Describe", items: ["Bone and site", "Pattern", "Displacement", "Open or closed", "Intra-articular"] },
    { label: "Patterns", items: ["Transverse", "Oblique", "Spiral", "Comminuted", "Avulsion", "Greenstick", "Buckle", "Stress"] },
    { label: "Pathological causes", items: ["Osteoporosis", "Metastases", "Myeloma", "Primary bone tumour", "Paget disease", "Osteomalacia"] },
    { label: "Principles", items: ["Analgesia", "Reduce", "Hold", "Rehabilitate"] },
    { label: "Fixation", items: ["Cast or splint", "Traction", "Plate and screws", "Intramedullary nail", "External fixator", "Joint replacement"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pain and inability to use or bear weight after an injury", node: "pain", presents: ["minor-trauma", "major-trauma"], claims: ["MSK-FRAC-010"] },
      { text: "Fracture after a trivial fall, or bone pain beforehand: suspect a pathological fracture", node: "load", presents: ["bone-pain", "falls"], claims: ["MSK-FRAC-010"] },
      { text: "Numbness or tingling beyond the injury", node: "neurovasc", presents: ["altered-sensation-numbness-and-tingling"] },
    ],
    signs: [
      { text: "Deformity, swelling, bruising and bony tenderness", node: "pain", presents: ["musculoskeletal-deformities"] },
      { text: "Wound over or near the fracture: treat as open", node: "open" },
      { text: "Cold, pale or pulseless limb beyond the injury", node: "neurovasc", presents: ["pulseless-limb"] },
      { text: "Tachycardia and hypotension with pelvic or femoral fractures", node: "haematoma", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Fracture line and displacement on two-view X-ray", node: "xray" },
      { text: "Pathological fracture: calcium, alkaline phosphatase, protein electrophoresis and myeloma screen, PSA in men, imaging for a primary", node: "load", claims: ["MSK-FRAC-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Primary survey in high-energy trauma; then examination of skin, distal neurovascular status and compartments",
        shows: {
          beginner: "Life-threatening problems first, then whether the skin is broken and the hand or foot beyond is working and pink.",
          student: "Document neurovascular status before and after any manipulation; any wound near a fracture makes it open until proven otherwise.",
        },
        node: "neurovasc",
        claims: ["MSK-FRAC-001", "MSK-FRAC-020"],
      },
      { test: "Plain X-ray, two orthogonal views including the joint above and below", shows: "Pattern, displacement and joint involvement.", node: "xray", claims: ["MSK-FRAC-020"] },
    ],
    confirmatory: [
      { test: "CT", shows: "Intra-articular, pelvic, acetabular and spinal fractures; surgical planning.", node: "xray", claims: ["MSK-FRAC-020"] },
      { test: "MRI", shows: "Occult fractures (scaphoid, hip) and stress fractures when X-ray is normal.", node: "xray", claims: ["MSK-FRAC-020"] },
    ],
    definitive: [
      { test: "Work-up of a pathological fracture: bloods, staging imaging and biopsy before fixation if the cause is uncertain", shows: "Distinguishes metastasis, myeloma, primary tumour and metabolic bone disease.", node: "load", claims: ["MSK-FRAC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia, splint the limb, check and record neurovascular status; reduce a grossly deformed limb with compromised circulation urgently", claims: ["MSK-FRAC-020"] },
      { action: "Open fracture: intravenous antibiotics as soon as possible (ideally within 1 hour of injury), tetanus cover, photograph the wound, no irrigation of long-bone or hindfoot wounds before excision, saline-soaked dressing under an occlusive layer, splint; wound excision immediately if highly contaminated, within 12 hours for high-energy injuries and within 24 hours otherwise, by orthopaedic and plastic surgeons together", claims: ["MSK-FRAC-001", "MSK-FRAC-020"] },
    ],
    firstLine: [
      { action: "Undisplaced or stable fractures: immobilise in a cast or splint, elevate, and follow up with repeat X-ray", claims: ["MSK-FRAC-020"] },
      { action: "Displaced fractures: closed reduction under analgesia or anaesthesia, then hold and re-X-ray", claims: ["MSK-FRAC-020"] },
    ],
    definitive: [
      { action: "Operative fixation for unstable, displaced intra-articular or irreducible fractures: plates and screws, intramedullary nail, external fixator or joint replacement", claims: ["MSK-FRAC-020"] },
      { action: "Pathological fracture: treat the cause (oncology, bone protection) and choose fixation that allows for continued disease", claims: ["MSK-FRAC-020"] },
    ],
    escalation: [
      { action: "Vascular injury, compartment syndrome or haemodynamic instability: senior orthopaedic and vascular help immediately", claims: ["MSK-FRAC-001", "MSK-FRAC-020"] },
      { action: "Rehabilitation with physiotherapy; fracture after low-energy injury in an adult: assess for osteoporosis", claims: ["MSK-FRAC-020"] },
    ],
  },
  reasoning: [
    { answer: "Bone resists bending, twisting and compression, and heals by forming new bone." },
    { answer: "A force greater than the bone can bear breaks the cortex; weak bone breaks with less force." },
    { answer: "Bleeding, displacement, pain and loss of function; nearby nerves, vessels and skin are at risk." },
    { answer: "Pain, swelling, deformity, bony tenderness and inability to use the limb after injury." },
    { answer: "Dislocation, ligament sprain, muscle tear, contusion; pathological causes when the force was trivial." },
    { answer: "Open wound, absent pulse, numbness, compartment syndrome and shock from pelvic or femoral bleeding." },
    { answer: "Relieve pain, reduce displacement, hold the fragments still, then restore function." },
    { answer: "Open injury, joint involvement, instability, neurovascular compromise and an underlying lesion change the plan." },
  ],
  twist: {
    change: "A 68-year-old woman breaks her upper femur stepping off a kerb. She has had aching in that thigh for two months and has lost weight.",
    consequence: "This suggests a pathological fracture through a lesion. Check calcium, a myeloma screen and look for a primary (breast, lung, kidney, thyroid, prostate) before definitive fixation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a fracture heals and what can stop it healing.",
      prompt: "Follow the haematoma through to remodelling.",
      keyPoints: ["Haematoma and inflammation", "Soft callus of cartilage", "Hard callus of woven bone", "Remodelling", "Needs blood supply and appropriate stability", "Infection, movement or poor blood supply prevent union"],
      model: "Bleeding forms a haematoma that brings inflammatory and progenitor cells. A soft cartilage callus bridges the gap, is replaced by woven bone, and remodels to lamellar bone along stress lines. Healing fails if the blood supply is poor, the fragments move too much or too little, or infection or smoking intervene.",
      rule: "Biology plus stability makes union.",
    },
    q2: {
      kind: "recognition",
      stem: "After a fall a man has a tibial fracture with a 1 cm wound on the shin directly over it, oozing blood with fat droplets.",
      prompt: "What type of fracture is this and what is the first priority?",
      keyPoints: ["Wound communicates with the fracture", "Open fracture", "Intravenous antibiotics promptly", "Tetanus, photograph, dressing", "Urgent debridement"],
      model: "An open fracture. Give intravenous antibiotics promptly and tetanus cover, photograph the wound, dress it and splint, and arrange urgent surgical debridement.",
      answerLabel: "Open fracture",
      rule: "Wound near a fracture is open until proven otherwise.",
    },
    q3: {
      kind: "investigation",
      stem: "A man has a painful, swollen forearm after a fall. One lateral X-ray of the mid-forearm shows a radial shaft fracture.",
      lead: "What imaging is needed next?",
      options: [
        { text: "AP and lateral views including the wrist and elbow", why: "Correct. Two views and the joints above and below; a forearm fracture may come with a dislocation at either end." },
        { text: "No further imaging", why: "One view misses displacement and associated joint injury.", errorType: "knowledge" },
        { text: "MRI of the forearm", why: "Not the next step when the fracture is visible on X-ray.", errorType: "sequencing" },
        { text: "Bone scan", why: "Used for occult or stress fractures and metastases, not here.", errorType: "application" },
        { text: "Ultrasound of the forearm", why: "Not the standard test for a long-bone fracture.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Always two orthogonal views and the joint above and below.",
      rule: "Two views, two joints.",
    },
    q4: {
      kind: "management",
      stem: "A motorcyclist has an open tibial fracture with a contaminated wound. Pulses are present.",
      lead: "Which is the most important early step?",
      options: [
        { text: "Prompt intravenous antibiotics, tetanus cover, sterile dressing and splintage", why: "Correct. Early antibiotics reduce deep infection while surgery is arranged." },
        { text: "Close the wound in the emergency department", why: "Open fractures need surgical debridement first; primary closure in the department traps contamination.", errorType: "sequencing" },
        { text: "Repeated wound inspection by each clinician", why: "Photograph once and cover; repeated exposure adds contamination.", errorType: "application" },
        { text: "Plaster cast and outpatient review", why: "Ignores the open wound and infection risk.", errorType: "knowledge" },
        { text: "Oral antibiotics after surgery only", why: "Antibiotics should be intravenous and early.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Antibiotics, tetanus, photograph, dressing, splint, then debridement in theatre.",
      rule: "Open fracture: antibiotics first.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 72-year-old man sustains a vertebral fracture lifting a light box. Calcium is raised and he has anaemia and renal impairment.",
      lead: "Which cause is most likely?",
      options: [
        { text: "Multiple myeloma", why: "Correct. Hypercalcaemia, anaemia, renal impairment and lytic bone lesions." },
        { text: "Postmenopausal osteoporosis", why: "Does not cause hypercalcaemia or anaemia; and he is male.", errorType: "discrimination" },
        { text: "Osteomalacia", why: "Calcium is low or normal, not raised.", errorType: "mechanism" },
        { text: "Paget disease", why: "Raised alkaline phosphatase with normal calcium usually; no anaemia or renal failure.", errorType: "discrimination" },
        { text: "Simple traumatic fracture", why: "The force was trivial; look for a cause.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Calcium, renal impairment, anaemia and bone lesions point to myeloma.",
      rule: "Trivial force plus abnormal bloods: pathological.",
    },
  },
  levels: {
    "Force exceeds bone strength": { beginner: "Too much force for the bone" },
    "Cortex breaks and fragments displace": { beginner: "The bone snaps and pieces move" },
    "Bleeding and inflammation at the fracture": { beginner: "Bleeding and swelling at the break" },
    "Pain, swelling, deformity, loss of function": { beginner: "Painful, swollen, bent, cannot use it" },
    "Fracture line on two-view X-ray": { beginner: "The X-ray shows the break" },
    "Callus forms and remodels": { beginner: "New bone knits the ends together" },
    "Open fracture: infection risk": { beginner: "Broken skin lets germs in" },
    "Nerve, vessel or compartment injury": { beginner: "Nearby nerves and blood vessels can be hurt" },
  },
  enquiry: {
    opening: "Holding a fracture rigidly still sounds best, yet some fractures heal faster with a little movement.",
    questions: [
      {
        question: "Why does a fracture held in a nail or cast form a large callus, while one compressed by a plate forms almost none?",
        status: "established",
        answer: {
          beginner: "A small amount of movement tells the body to build a big bridge of new bone; a perfectly still, tight join lets the bone heal straight across without one.",
          student: "Relative stability allows interfragmentary strain that stimulates callus (secondary healing); absolute stability with compression gives direct remodelling across the gap (primary healing).",
          advanced: "Strain theory proposes that tissue forms only where local strain is below what it can tolerate; granulation tissue tolerates high strain, bone very little, so callus stiffens the gap stepwise. The exact optimal strain window in humans is less certain.",
        },
        discriminate: "Measuring interfragmentary motion and callus volume in fractures fixed with different constructs.",
        limits: "Much of the quantitative work comes from animal models and computer simulations.",
        claims: ["MSK-FRAC-010"],
      },
    ],
  },
  sources: [S.ng37, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-FRAC-010", text: "Bone structure and biomechanics, fracture patterns and description, displacement by muscle pull, fracture haematoma and the stages of healing, primary and secondary bone healing and strain theory, clinical features, neurovascular and compartment injury, causes of pathological fracture including myeloma, metastases and metabolic bone disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-FRAC-001", text: "NICE NG37 (complex fractures): pelvic binder if bleeding from a pelvic fracture is suspected after high-energy trauma, removed within 24 hours; open fractures: no irrigation of long-bone, hindfoot or midfoot wounds before excision, a saline-soaked dressing under an occlusive layer, intravenous antibiotics as soon as possible (preferably within 1 hour of injury), photographs, and wound excision immediately if highly contaminated, within 12 hours for high-energy injuries and within 24 hours otherwise, with fixation and cover by a combined orthoplastic team; diagnose vascular injury on hard signs (no pulse, ongoing bleeding, expanding haematoma) and do not rely on capillary return or Doppler; explore immediately if hard signs persist after realignment; watch for compartment syndrome for 48 hours after tibial fracture or fixation; document neurovascular status in both limbs.", source: "nice-ng37", locator: "Recommendations 1.1.7-1.1.12, 1.2.1-1.2.33, 1.3.3-1.3.7", review: "unreviewed" },
    { id: "MSK-FRAC-020", text: "Primary survey in major trauma; neurovascular and skin examination before and after manipulation; X-ray in two orthogonal views including the joints above and below; CT for complex and intra-articular fractures and MRI for occult fractures; analgesia, reduce, hold, rehabilitate; open fractures managed with prompt intravenous antibiotics, tetanus cover, photograph, dressing, splintage and urgent debridement; operative fixation options; investigation of pathological fractures with bloods, myeloma screen, staging and biopsy before fixation when uncertain; osteoporosis assessment after low-energy fracture. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
