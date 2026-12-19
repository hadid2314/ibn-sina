import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Soft tissue injury (presentation): how muscles, tendons, ligaments and menisci are injured and heal, and how to
 * separate sprains and strains from tendon rupture, major ligament and meniscal tears, overuse tendinopathy and
 * the dangerous complications (compartment syndrome, missed fracture, deep vein thrombosis). Teaching draft, not
 * clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const softTissueInjuryPresentation: TopicPage = {
  slug: "soft-tissue-injury-presentation",
  vignette: {
    text:
      "A 46-year-old man felt as though someone had kicked him in the back of the left heel while lunging for a shot at badminton. He heard a snap. He can walk, with a flat-footed limp, and can still point his foot down a little. There is a tender gap above the heel. When his calf is squeezed while he kneels on a chair, the foot does not move. He finished a course of ciprofloxacin last month.",
    question: "What is the injury, and what should happen first?",
    reveal:
      "An acute Achilles tendon rupture. The tendon fails under sudden eccentric load, and a fluoroquinolone is a risk factor. He can still plantarflex weakly using the long toe flexors and tibialis posterior, which is why the injury is often missed as a sprain; the calf squeeze (Simmonds or Thompson) test is the key sign. Place the foot in an equinus (toes-pointed) cast or boot, give analgesia and venous thromboembolism risk assessment, and refer to the fracture clinic or orthopaedics promptly to choose functional bracing or surgical repair.",
  },
  summary: {
    beginner:
      "Soft tissues are the muscles, tendons (which join muscles to bone) and ligaments (which join bones together). Twisting, overstretching or a direct blow can bruise, stretch or tear them. Most of these injuries heal with protection, gradual movement and time. A few need early specialist care: a fully torn tendon, a badly torn knee ligament or cartilage, a hidden break, or swelling that cuts off the blood supply to muscles.",
    student:
      "Soft tissue injuries include contusions, muscle strains (hamstring, calf), ligament sprains (lateral ankle, medial collateral of the knee), tendon ruptures (Achilles, quadriceps, distal biceps), knee internal derangement (anterior cruciate ligament (ACL) and meniscal tears) and overuse tendinopathies. Assess mechanism, ability to bear weight, swelling timing (rapid swelling within hours suggests haemarthrosis, often ACL tear), locking or giving way, and specific tests. Exclude fracture with decision rules and radiographs. Early care: protect, elevate, ice and compression, analgesia, then graded loading. Red flags: complete tendon rupture, locked knee, neurovascular deficit, compartment syndrome and calf swelling suggesting deep vein thrombosis.",
    advanced:
      "Healing passes through inflammation, proliferation and remodelling; controlled loading during remodelling aligns collagen and restores strength, which is why prolonged rest is harmful. Complete rupture of a tendon allows some movement through accessory muscles, so preserved function does not exclude rupture. Fluoroquinolones, corticosteroids and pre-existing tendinopathy weaken tendons. Anti-inflammatory drugs relieve pain but their effect on long-term tissue healing is debated.",
  },
  normal: {
    beginner: "Tendons and ligaments are tough ropes of collagen; muscles stretch and contract. Each can take a lot of force but tears when stretched too far or too quickly.",
    student:
      "Ligaments limit joint movement and provide proprioceptive feedback; tendons transmit muscle force to bone. Both are type I collagen with relatively poor blood supply, so they heal slowly. Muscle is most often injured at the musculotendinous junction during eccentric contraction.",
    advanced: "Collagen behaves viscoelastically: rapid loading raises stiffness and can cause failure at loads that would be tolerated slowly.",
  },
  keyPoints: [
    "Most sprains and strains heal with protection and graded loading, not prolonged rest.",
    "Calf squeeze test: no foot movement means Achilles rupture, even if the patient can plantarflex.",
    "Rapid knee swelling within hours after a twisting injury: haemarthrosis, often an ACL tear.",
    "A locked knee that cannot fully extend: possible displaced meniscal tear; orthopaedic referral.",
    "Pain out of proportion and pain on passive stretch: compartment syndrome.",
  ],
  mechanism: [
    {
      id: "tissue",
      kind: "trigger",
      label: "Muscle, tendon and ligament collagen loaded beyond its tolerance",
      why: {
        beginner: "A twist, overstretch or blow puts more force on the tissue than it can take.",
        student: "Excess tensile load or a direct blow causes microscopic or complete failure of collagen fibres; bleeding and inflammation follow.",
      },
      claims: ["MSP-STI-010"],
    },
    {
      id: "sprain",
      kind: "process",
      label: "Ligament stretched or torn (sprain), including ACL and collateral tears",
      from: [{ id: "tissue", verb: "causes", type: "causes" }],
      why: {
        beginner: "The straps holding a joint together are overstretched or torn.",
        student: "Graded from stretch to partial and complete tears. Inversion injures the lateral ankle ligaments; a pivoting knee injury with a pop and rapid swelling suggests ACL rupture.",
      },
      claims: ["MSP-STI-010"],
    },
    {
      id: "strain",
      kind: "process",
      label: "Muscle strained or bruised (strain, contusion)",
      from: [{ id: "tissue", verb: "causes", type: "causes" }],
      why: {
        beginner: "Muscle fibres tear when stretched while working hard, or are crushed by a blow.",
        student: "Hamstring and calf strains during sprinting; quadriceps contusion from a direct blow. Bleeding within muscle causes swelling and bruising.",
      },
      claims: ["MSP-STI-010"],
    },
    {
      id: "rupture",
      kind: "process",
      label: "Tendon ruptures under sudden load (Achilles, quadriceps, biceps)",
      from: [{ id: "tissue", verb: "causes", type: "causes" }],
      predict: "Why can someone with a complete Achilles rupture still point their foot down?",
      why: {
        beginner: "A tendon snaps completely, often with a bang or the feeling of being kicked.",
        student: "Usually in degenerate tendon with sudden eccentric load. Risk factors: middle age, fluoroquinolones, corticosteroids. A palpable gap and loss of function are typical.",
      },
      claims: ["MSP-STI-010"],
    },
    {
      id: "menisc",
      kind: "process",
      label: "Meniscus torn or tendon degenerates with overuse",
      from: [{ id: "tissue", verb: "causes", type: "causes" }],
      why: {
        beginner: "The cartilage cushion in the knee tears with a twist, or a tendon wears from repeated use.",
        student: "Meniscal tears cause joint line pain, delayed swelling, locking or catching. Overuse tendinopathy (Achilles, patellar, rotator cuff, lateral elbow) causes load-related pain without a single injury.",
      },
      claims: ["MSP-STI-010"],
    },
    {
      id: "swell",
      kind: "symptom",
      label: "Pain, swelling, bruising and loss of function",
      from: [
        { id: "sprain", verb: "is felt as", type: "causes" },
        { id: "strain", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "The area hurts, swells and bruises, and is hard to use.",
        student: "Timing of swelling matters: within hours suggests haemarthrosis (ACL tear, fracture); over a day suggests meniscal or synovial effusion. Giving way suggests instability; locking suggests a displaced meniscal fragment.",
      },
      claims: ["MSP-STI-010"],
    },
    {
      id: "test",
      kind: "sign",
      label: "Specific tests: calf squeeze, Lachman, joint line tenderness, palpable gap",
      from: [
        { id: "rupture", verb: "is detected by", type: "reveals" },
        { id: "sprain", verb: "is detected by", type: "reveals" },
      ],
      why: "Calf squeeze with no plantarflexion in Achilles rupture; increased anterior tibial translation with a soft end-point (Lachman) in ACL rupture; joint line tenderness in meniscal tears; inability to straight-leg raise in quadriceps or patellar tendon rupture.",
      claims: ["MSP-STI-010"],
    },
    {
      id: "img",
      kind: "lab",
      label: "Radiograph excludes fracture; ultrasound or MRI shows the tear",
      from: [{ id: "rupture", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "An X-ray checks for a broken bone; an ultrasound or MRI scan shows torn tendons, ligaments or cartilage.",
        student: "Radiographs when decision rules suggest fracture or an avulsion is possible; ultrasound for tendon rupture; MRI for ACL, meniscal and complex injuries when it will change management.",
      },
      claims: ["MSP-STI-020"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Compartment syndrome, chronic instability, re-rupture or deep vein thrombosis",
      from: [
        { id: "strain", verb: "can cause", type: "risk" },
        { id: "sprain", verb: "can lead to", type: "risk" },
      ],
      why: "Bleeding into a closed compartment raises pressure and kills muscle; untreated ligament tears cause recurrent instability and early osteoarthritis; missed tendon rupture heals long and weak; immobilisation raises the risk of venous thrombosis.",
      claims: ["MSP-STI-010"],
    },
  ],
  mindMap: [
    { label: "Ligament", items: ["Lateral ankle sprain", "Knee medial collateral ligament sprain", "ACL rupture", "Thumb ulnar collateral ligament injury"] },
    { label: "Muscle", items: ["Hamstring strain", "Calf strain", "Quadriceps contusion"] },
    { label: "Tendon", items: ["Achilles rupture", "Quadriceps or patellar tendon rupture", "Distal biceps rupture", "Rotator cuff tear", "Overuse tendinopathy"] },
    { label: "Joint", items: ["Meniscal tear", "Haemarthrosis", "Dislocation and subluxation"] },
    { label: "Red flags", items: ["Unable to bear weight", "Palpable tendon gap", "Locked knee", "Rapid haemarthrosis", "Neurovascular deficit", "Pain out of proportion", "Swollen calf"] },
    { label: "Key tests", items: ["Decision rules for X-ray", "Calf squeeze test", "Lachman test", "Ultrasound", "MRI"] },
  ],
  presentation: {
    symptoms: [
      { text: "Twisting injury with pain and swelling, able to bear weight", node: "sprain", presents: ["minor-trauma"] },
      { text: "Sudden pain at the back of the heel, 'kicked' sensation, weak push-off", node: "rupture", presents: ["abnormal-gait"] },
      { text: "Pop in the knee during pivoting with swelling within hours", node: "swell", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Knee locking, catching or giving way", node: "menisc" },
      { text: "Sudden pain at the back of the thigh while sprinting", node: "strain", presents: ["muscle-pain-myalgia"] },
      { text: "Gradual pain with activity in a tendon without a single injury", node: "menisc" },
    ],
    signs: [
      { text: "Positive calf squeeze test with a palpable gap", node: "test" },
      { text: "Positive Lachman test; tense effusion", node: "test" },
      { text: "Joint line tenderness; inability to fully extend the knee", node: "menisc" },
      { text: "Tense compartment and pain on passive stretch", node: "comp" },
      { text: "Swollen, tender calf after immobilisation", node: "comp", presents: ["swollen-limb-s"] },
    ],
    labs: [
      { text: "Avulsion fragment or fracture on radiograph", node: "img", claims: ["MSP-STI-020"] },
      { text: "Tendon discontinuity on ultrasound", node: "img", claims: ["MSP-STI-020"] },
      { text: "ACL or meniscal tear on MRI", node: "img", claims: ["MSP-STI-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Mechanism, weight-bearing, timing of swelling, specific tests and distal neurovascular status",
        shows: {
          beginner: "Finds which tissue is injured and whether it is serious.",
          student: "Calf squeeze for Achilles rupture, straight-leg raise for the extensor mechanism, Lachman for ACL; check pulses and sensation.",
        },
        node: "test",
        claims: ["MSP-STI-001", "MSP-STI-020"],
      },
      { test: "Apply a fracture decision rule; plain radiographs when indicated", shows: "Fracture or avulsion fragment.", node: "img", claims: ["MSP-STI-001", "MSP-STI-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound for suspected tendon rupture when the diagnosis is uncertain", shows: "Gap and its size.", node: "img", claims: ["MSP-STI-020"] },
      { test: "MRI for suspected ACL, meniscal or complex knee injury when it will change management", shows: "Ligament and meniscal tears, bone bruising.", node: "img", claims: ["MSP-STI-020"] },
    ],
    definitive: [
      { test: "Compartment pressure measurement if the clinical picture is uncertain; Doppler ultrasound for suspected deep vein thrombosis", shows: "Raised compartment pressure; thrombus.", node: "comp", claims: ["MSP-STI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia; protect the injured part; elevation, ice and compression early; check neurovascular status", claims: ["MSP-STI-001", "MSP-STI-020"] },
      { action: "Suspected compartment syndrome: remove constricting dressings and seek immediate orthopaedic review for fasciotomy", claims: ["MSP-STI-020"] },
    ],
    firstLine: [
      { action: "Sprains and strains: early graded mobilisation and loading, with physiotherapy if recovery is slow; advise on expected recovery and return to sport", claims: ["MSP-STI-001", "MSP-STI-020"] },
      { action: "Achilles rupture: equinus cast or boot, venous thromboembolism risk assessment and prompt fracture clinic or orthopaedic referral", claims: ["MSP-STI-020"] },
    ],
    definitive: [
      { action: "Tendon ruptures: functional bracing or surgical repair according to tendon, patient and timing; extensor mechanism ruptures usually need surgery", claims: ["MSP-STI-020"] },
      { action: "ACL and meniscal tears: rehabilitation, with reconstruction or repair for instability or a locked knee", claims: ["MSP-STI-020"] },
      { action: "Overuse tendinopathy: activity modification and progressive loading exercise", claims: ["MSP-STI-020"] },
    ],
    escalation: [
      { action: "Orthopaedics urgently for compartment syndrome, locked knee, extensor mechanism rupture and neurovascular injury; sports medicine or physiotherapy for persistent instability", claims: ["MSP-STI-001", "MSP-STI-020"] },
    ],
  },
  reasoning: [
    { answer: "Ligaments stabilise joints, tendons transmit muscle force and muscles contract; all are collagen-rich and heal slowly through inflammation, repair and remodelling." },
    { answer: "Load beyond tolerance, or a direct blow, tears collagen fibres partially or completely." },
    { answer: "Pain, swelling, bruising and loss of function; instability, weakness, compartment syndrome or thrombosis." },
    { answer: "Mechanism, ability to bear weight, timing of swelling, locking or giving way, and specific tests." },
    { answer: "Common: ankle sprain, hamstring strain, contusion. Important not to miss: Achilles or extensor mechanism rupture, ACL tear, locked meniscal tear, occult fracture. Dangerous: compartment syndrome, deep vein thrombosis." },
    { answer: "Inability to bear weight, palpable gap, locked knee, rapid haemarthrosis, neurovascular deficit, pain out of proportion, swollen calf." },
    { answer: "Protect and relieve pain early, exclude fracture, then load progressively; refer complete ruptures and mechanical knee symptoms." },
    { answer: "A positive specific test or imaging of a complete tear changes the plan to specialist care; compartment syndrome changes it to emergency surgery." },
  ],
  twist: {
    change: "The man twisted his knee instead, felt a pop, and the knee swelled tensely within two hours; now he cannot fully straighten it.",
    consequence: "Haemarthrosis with a block to extension suggests an ACL tear with a displaced meniscal fragment or an osteochondral injury: radiograph, then urgent orthopaedic referral and MRI rather than routine physiotherapy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why early graded loading helps a sprained ligament heal better than prolonged rest.",
      prompt: "What happens to collagen during remodelling?",
      keyPoints: ["Healing has inflammatory, repair and remodelling phases", "New collagen is laid down randomly", "Mechanical load aligns collagen fibres", "Aligned collagen is stronger", "Prolonged rest leaves weak, stiff tissue"],
      model: "After injury, new collagen is laid down in a disorganised way. Controlled loading during the repair and remodelling phases guides fibres to align along lines of stress, improving strength and function, whereas prolonged rest produces weak, disorganised tissue and joint stiffness.",
      rule: "Load shapes the scar.",
    },
    q2: {
      kind: "recognition",
      stem: "A 25-year-old footballer has a tibial contusion. Six hours later his calf is tense, he has severe pain unrelieved by morphine and pain when his toes are passively extended. Foot pulses are present.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Direct blow with bleeding into the calf", "Pain out of proportion", "Pain on passive stretch", "Pulses preserved until late", "Compartment syndrome"],
      model: "Acute compartment syndrome. Remove constricting dressings, keep the limb at heart level and get immediate orthopaedic review for fasciotomy; present pulses do not exclude it.",
      answerLabel: "Compartment syndrome",
      rule: "Pulses present does not mean compartment safe.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 22-year-old netball player landed awkwardly, felt a pop in her knee and could not continue. The knee swelled within two hours. Lachman test shows increased anterior translation with a soft end-point.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Anterior cruciate ligament rupture", why: "Correct. Pivoting injury, pop, rapid haemarthrosis and positive Lachman." },
        { text: "Medial meniscal tear alone", why: "Swelling usually develops over a day; Lachman is normal.", errorType: "discrimination" },
        { text: "Medial collateral ligament sprain", why: "Gives medial pain and valgus laxity, not anterior translation.", errorType: "discrimination" },
        { text: "Patellar dislocation", why: "Possible with rapid swelling, but the Lachman finding points to the ACL.", errorType: "reading" },
        { text: "Septic arthritis", why: "Acute traumatic onset without fever.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A pop, rapid haemarthrosis and a positive Lachman test point to ACL rupture.",
      rule: "Pop plus swelling within hours: ACL.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old felt a snap at his heel while playing squash. He can plantarflex weakly. The diagnosis is uncertain on examination.",
      lead: "Which investigation best confirms the diagnosis?",
      options: [
        { text: "Ultrasound of the Achilles tendon", why: "Correct. Shows tendon discontinuity and gap size." },
        { text: "Ankle radiograph only", why: "Excludes fracture but does not show the tendon.", errorType: "application" },
        { text: "CT of the ankle", why: "Poor for soft tissue.", errorType: "knowledge" },
        { text: "Creatine kinase", why: "Not useful for tendon rupture.", errorType: "knowledge" },
        { text: "No investigation; treat as a sprain", why: "Preserved plantarflexion does not exclude rupture.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "When the calf squeeze test is equivocal, ultrasound confirms Achilles rupture.",
      rule: "Unsure about a tendon: ultrasound.",
    },
    q5: {
      kind: "management",
      stem: "A 28-year-old has an inversion ankle injury. She can bear weight and has no bony tenderness at the decision rule sites; the lateral ligament is tender and swollen.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Analgesia, early protection and elevation, then graded return to walking and exercise", why: "Correct. Uncomplicated lateral ankle sprain." },
        { text: "Below-knee cast for six weeks", why: "Prolonged immobilisation slows recovery for a simple sprain.", errorType: "application" },
        { text: "Ankle radiograph", why: "Not indicated when the decision rule is negative.", errorType: "threshold" },
        { text: "MRI of the ankle", why: "Not needed for an uncomplicated sprain.", errorType: "application" },
        { text: "Orthopaedic referral for ligament repair", why: "Acute sprains are managed conservatively.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Simple sprains recover best with early protection and pain relief followed by graded loading.",
      rule: "Sprain: protect, then move.",
    },
  },
  levels: {
    "Muscle, tendon and ligament collagen loaded beyond its tolerance": { beginner: "Tissue overstretched or hit" },
    "Ligament stretched or torn (sprain), including ACL and collateral tears": { beginner: "A sprained or torn ligament" },
    "Muscle strained or bruised (strain, contusion)": { beginner: "A pulled or bruised muscle" },
    "Tendon ruptures under sudden load (Achilles, quadriceps, biceps)": { beginner: "A snapped tendon" },
    "Meniscus torn or tendon degenerates with overuse": { beginner: "Torn knee cartilage or worn tendon" },
    "Pain, swelling, bruising and loss of function": { beginner: "Pain, swelling and bruising" },
    "Specific tests: calf squeeze, Lachman, joint line tenderness, palpable gap": { beginner: "Special tests find the injury" },
    "Radiograph excludes fracture; ultrasound or MRI shows the tear": { beginner: "X-ray and scans show the damage" },
    "Compartment syndrome, chronic instability, re-rupture or deep vein thrombosis": { beginner: "Dangerous swelling, weakness or clots" },
  },
  enquiry: {
    opening: "Ice and rest were the standard advice for sprains for decades, yet the evidence behind each part is thinner than its popularity suggests.",
    questions: [
      {
        question: "Do ice and anti-inflammatory drugs help or hinder soft tissue healing?",
        status: "debated",
        answer: {
          beginner: "Ice and anti-inflammatory tablets can ease pain, but some experts worry that damping inflammation might slow healing.",
          student: "Both relieve pain in the short term. Inflammation is part of normal repair, and laboratory studies suggest that suppressing it may delay healing, but clinical evidence on long-term outcome is limited and mixed.",
          advanced: "Whether any harm in animal and laboratory models translates to people at usual doses and durations is unresolved, and trials rarely measure tissue quality directly.",
        },
        discriminate: "Do people given anti-inflammatory drugs after a sprain have more re-injury or instability at long-term follow-up than those given other analgesia?",
        limits: "Trials are small, short and use varied outcomes.",
        claims: ["MSP-STI-010"],
      },
    ],
  },
  sources: [S.cksSprains, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSP-STI-010", text: "Structure and healing of muscle, tendon and ligament; sprains, strains and contusions; tendon rupture and its risk factors; ACL and meniscal injury; overuse tendinopathy; timing of swelling; calf squeeze and Lachman tests; compartment syndrome, instability, re-rupture and venous thrombosis; evidence on ice and anti-inflammatory drugs. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSP-STI-001", text: "NICE CKS Sprains and strains (revised June 2025): a sprain stretches or tears a ligament (commonly ankle, knee, wrist, thumb); a strain affects muscle fibres or tendons (commonly foot, thigh, back). Complications are commoner after severe injuries: chronic instability, pain and swelling, re-injury and post-traumatic osteoarthritis after sprains; atrophy, fibrosis and compartment syndrome after strains. Assess mechanism and timing, previous injury, deformity suggesting fracture or dislocation, instability, weight-bearing, gait and neurovascular status; consider X-ray for associated injury or suspected fracture. Refer to the emergency department for suspected fracture, dislocation, neurovascular compromise, penetrating wound or serious complication. Advise analgesia, initial protection, rest, ice, compression and elevation, and safe return to activity; review after 5 to 7 days; physiotherapy if not improving as expected; orthopaedics if recovery is slow, symptoms worsen or are out of proportion to the injury.", source: "nice-cks-sprains-strains", locator: "CKS Sprains and strains: Summary", review: "unreviewed" },
    { id: "MSP-STI-020", text: "Focused examination with neurovascular check; fracture decision rules and radiographs; ultrasound for tendon rupture; MRI for knee injury; compartment pressure and Doppler ultrasound; analgesia, protection, elevation, ice and compression; fasciotomy for compartment syndrome; graded mobilisation; equinus immobilisation, VTE assessment and referral for Achilles rupture; bracing or repair of tendons; ACL and meniscal surgery for instability or locking; loading for tendinopathy; specialist escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
