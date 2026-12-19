import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Soft tissue injury: sprains, strains, contusions and tendon ruptures, centred on the ankle.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and
 * management points are flagged as unchecked. Fractures and dislocations have their own pages.
 */
export const softTissueInjury: TopicPage = {
  slug: "soft-tissue-injury",
  vignette: {
    text:
      "A 27-year-old woman went over on her right ankle stepping off a kerb, rolling the sole of the foot inwards. The outside of the ankle swelled quickly and is bruised. She is tender just in front of and below the lateral malleolus, but not over the back edge or tip of either malleolus, nor over the base of the fifth metatarsal or the navicular. She could take four steps in the department, limping.",
    question: "What structure has she most likely injured, does she need an X-ray, and how should it be treated?",
    reveal:
      "A lateral ankle sprain, usually of the anterior talofibular ligament. Inversion stretches the lateral ligaments beyond their strength. Using the Ottawa ankle rules, she has no bony tenderness at the key points and can bear weight, so an X-ray is not needed. Treat with protection, rest, ice, compression and elevation, simple analgesia, early weight-bearing as pain allows and a progressive exercise programme; most recover over weeks.",
  },
  summary: {
    beginner:
      "Soft tissue injuries are damage to ligaments, muscles, tendons and the tissues under the skin, without a broken bone. A sprain is a stretched or torn ligament, a strain is an overstretched muscle, and a bruise is bleeding under the skin. Most get better with rest, ice, support and gradual exercise. A few, like a snapped heel tendon, need special treatment.",
    student:
      "Sprain: ligament injury, graded from stretch (grade 1) through partial (grade 2) to complete tear (grade 3). Strain: muscle or musculotendinous injury, often during eccentric contraction (hamstrings, calf). Contusion: direct blow with intramuscular haematoma; a large thigh haematoma can lead to myositis ossificans. Tendon rupture: Achilles (sudden 'kick' at the back of the heel; positive Simmonds calf squeeze test), long head of biceps, quadriceps or patellar tendon. Assess for fracture with clinical decision rules (Ottawa ankle and knee rules), check neurovascular status and the compartments. Most sprains and strains: protection, rest, ice, compression and elevation (PRICE), avoid harmful factors early (heat, alcohol, running, massage), simple analgesia, early mobilisation and graded rehabilitation. Achilles rupture is treated in a functional brace with the foot in plantar flexion or surgically. Complete ligament tears with instability (for example anterior cruciate ligament) may need reconstruction.",
    advanced:
      "Ligaments heal by scar with inferior collagen organisation, so proprioceptive deficits and mechanical laxity after ankle sprain explain recurrent sprains and chronic instability; balance training reduces recurrence. Topical NSAIDs are effective for acute pain with fewer systemic effects; whether NSAIDs impair tissue healing is debated. A painful 'sprain' that does not improve may hide an osteochondral lesion, syndesmosis injury or fracture of the lateral process of the talus or base of the fifth metatarsal.",
  },
  normal: {
    beginner: "Ligaments join bone to bone and stop joints moving too far. Tendons join muscle to bone. Muscles pull to move joints.",
    student:
      "Ligaments and tendons are dense collagen with a modest blood supply, so they heal slowly. Muscle has a rich supply and regenerates from satellite cells, but large injuries heal with scar.",
    advanced: "Collagen remodelling after ligament injury continues for many months; tensile strength recovers only partially and depends on controlled loading.",
  },
  keyPoints: [
    "Sprain: ligament; strain: muscle; contusion: bruising from a direct blow.",
    "Use the Ottawa rules to decide on ankle or knee X-ray.",
    "Most sprains and strains: PRICE, analgesia, early mobilisation, rehabilitation.",
    "Sudden heel pain with a 'kick' and positive Simmonds test: Achilles rupture.",
    "Pain out of proportion after a crush or contusion: think compartment syndrome.",
  ],
  mechanism: [
    {
      id: "force",
      kind: "trigger",
      label: "Stretch, twist or direct blow",
      why: {
        beginner: "A twist, fall, sudden sprint or knock.",
        student: "Inversion of the ankle, valgus or rotational knee load, eccentric muscle contraction, direct impact; poor conditioning and previous injury raise risk.",
      },
      claims: ["MSK-STI-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Collagen fibres stretch or tear",
      from: [{ id: "force", verb: "beyond tissue strength causes", type: "causes" }],
      predict: "Why does a fully torn ligament sometimes hurt less than a partly torn one?",
      why: {
        beginner: "The fibres of the ligament, muscle or tendon tear, partly or completely.",
        student: "Grade 1 stretch, grade 2 partial tear, grade 3 complete rupture; complete tears may be less painful because no intact fibres are tensioned, but cause instability.",
      },
      claims: ["MSK-STI-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Bleeding and inflammation",
      from: [{ id: "tear", verb: "tears vessels, starting", type: "causes" }],
      why: {
        beginner: "Blood and fluid leak into the area and it becomes swollen and sore.",
        student: "Haematoma and acute inflammation, then proliferation and remodelling with scar collagen over weeks to months.",
      },
      claims: ["MSK-STI-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Pain, swelling, bruising, reduced function",
      from: [{ id: "inflam", verb: "produces", type: "causes" }],
      why: {
        beginner: "It hurts, swells and bruises, and is hard to use.",
        student: "Tenderness over the injured structure, swelling, ecchymosis that tracks with gravity, pain on stressing the ligament or contracting the muscle.",
      },
      claims: ["MSK-STI-010"],
    },
    {
      id: "rules",
      kind: "lab",
      label: "Decision rules and imaging exclude fracture",
      from: [{ id: "symptoms", verb: "are assessed with", type: "reveals" }],
      why: "Ottawa rules: X-ray if bony tenderness at key points or inability to bear weight; ultrasound or MRI for suspected tendon rupture or significant ligament tear.",
      claims: ["MSK-STI-020"],
    },
    {
      id: "rupture",
      kind: "sign",
      label: "Complete tendon rupture: loss of function",
      from: [{ id: "tear", verb: "if complete in a tendon causes", type: "causes" }],
      why: "Achilles: weak plantar flexion, palpable gap, absent foot movement on calf squeeze (Simmonds test). Biceps: 'Popeye' bulge. Quadriceps or patellar tendon: cannot straight-leg raise.",
      claims: ["MSK-STI-010"],
    },
    {
      id: "instability",
      kind: "complication",
      label: "Chronic instability and recurrent sprains",
      from: [{ id: "inflam", verb: "if healed lax or without rehab leads to", type: "risk" }],
      why: "Lengthened scar and lost proprioception cause giving way; balance and strengthening exercise reduce this.",
      claims: ["MSK-STI-010"],
    },
    {
      id: "compartment",
      kind: "complication",
      label: "Compartment syndrome, myositis ossificans",
      from: [{ id: "inflam", verb: "if severe causes", type: "risk" }],
      why: "A large haematoma in a closed compartment raises pressure; heterotopic bone can form in a thigh haematoma, especially if massaged early.",
      claims: ["MSK-STI-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Sprain", "Strain", "Contusion", "Tendon rupture", "Haematoma"] },
    { label: "Common sites", items: ["Lateral ankle ligaments", "Knee collateral and cruciate ligaments", "Hamstrings", "Calf", "Achilles tendon", "Wrist"] },
    { label: "Assessment", items: ["Mechanism", "Ottawa ankle and knee rules", "Simmonds test", "Neurovascular status", "Compartments"] },
    { label: "Treatment", items: ["Protection", "Rest", "Ice", "Compression", "Elevation", "Analgesia", "Early mobilisation", "Rehabilitation"] },
    { label: "Avoid early (HARM)", items: ["Heat", "Alcohol", "Running", "Massage"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pain, swelling and bruising after a twist or knock", node: "symptoms", presents: ["soft-tissue-injury-presentation", "minor-trauma"], claims: ["MSK-STI-010"] },
      { text: "Sudden pain at the back of the heel, as if kicked, during sport", node: "rupture" },
      { text: "Ankle or knee repeatedly giving way", node: "instability", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
    ],
    signs: [
      { text: "Tenderness over the ligament rather than bone", node: "symptoms" },
      { text: "Positive Simmonds calf squeeze test, palpable gap", node: "rupture" },
      { text: "Tense compartment with pain out of proportion", node: "compartment", presents: ["swollen-limb-s"] },
      { text: "Limp", node: "symptoms", presents: ["abnormal-gait"] },
    ],
    labs: [
      { text: "X-ray only when decision rules are met", node: "rules", claims: ["MSK-STI-020"] },
      { text: "Ultrasound or MRI: tendon or ligament tear", node: "rules" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of mechanism and examination, applying Ottawa ankle or knee rules",
        shows: {
          beginner: "Simple checks decide whether an X-ray is needed.",
          student: "Ankle X-ray if malleolar-zone pain with bony tenderness at the posterior edge or tip of either malleolus, or inability to bear weight both immediately and in the department; similar rules for the midfoot and knee.",
        },
        node: "rules",
        claims: ["MSK-STI-001", "MSK-STI-020"],
      },
      { test: "Neurovascular examination and compartment assessment", shows: "Nerve injury and early compartment syndrome.", node: "compartment", claims: ["MSK-STI-001", "MSK-STI-020"] },
    ],
    confirmatory: [
      { test: "Plain X-ray when indicated", shows: "Excludes fracture and avulsion fracture.", node: "rules", claims: ["MSK-STI-001", "MSK-STI-020"] },
      { test: "Ultrasound", shows: "Tendon rupture (Achilles, biceps) and muscle tears or haematoma.", node: "rupture", claims: ["MSK-STI-020"] },
    ],
    definitive: [
      { test: "MRI", shows: "Ligament (for example anterior cruciate), meniscal, osteochondral and syndesmosis injuries when symptoms persist.", node: "instability", claims: ["MSK-STI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "PRICE: protection, rest, ice, compression and elevation; avoid heat, alcohol, running and massage in the first few days", claims: ["MSK-STI-001", "MSK-STI-020"] },
      { action: "Simple analgesia: paracetamol, topical or oral NSAID if no contraindication", claims: ["MSK-STI-001", "MSK-STI-020"] },
    ],
    firstLine: [
      { action: "Early weight-bearing and movement as pain allows, with a progressive exercise programme (range, strength, balance)", claims: ["MSK-STI-020"] },
      { action: "Severe ankle sprain: short period in a removable brace or below-knee support", claims: ["MSK-STI-020"] },
    ],
    definitive: [
      { action: "Achilles rupture: functional bracing with the foot in plantar flexion or surgical repair, decided with the patient; venous thromboembolism risk assessment", claims: ["MSK-STI-020"] },
      { action: "Quadriceps or patellar tendon rupture: surgical repair", claims: ["MSK-STI-020"] },
    ],
    escalation: [
      { action: "Persistent instability or symptoms beyond several weeks: physiotherapy and orthopaedic or sports medicine referral; ligament reconstruction if needed", claims: ["MSK-STI-001", "MSK-STI-020"] },
      { action: "Suspected compartment syndrome: urgent surgical review for fasciotomy", claims: ["MSK-STI-020"] },
    ],
  },
  reasoning: [
    { answer: "Ligaments, tendons and muscles stabilise and move joints; they heal slowly by scar." },
    { answer: "A force beyond tissue strength stretches or tears collagen, with bleeding and inflammation." },
    { answer: "Pain, swelling and loss of function; instability or loss of power if the tear is complete." },
    { answer: "Pain, swelling and bruising after a twist or blow, tender over soft tissue rather than bone." },
    { answer: "Fracture (including avulsion), dislocation, tendon rupture, septic arthritis or gout if the trauma was trivial, DVT." },
    { answer: "Inability to bear weight, bony tenderness, neurovascular deficit, tense compartment, open wound into a joint." },
    { answer: "Exclude fracture, control pain and swelling early, then load progressively to restore function." },
    { answer: "Tendon rupture, complete ligament tear with instability, persistent pain and compartment syndrome change the plan." },
  ],
  twist: {
    change: "A 45-year-old man playing squash felt as if someone kicked his left heel. He can walk flat-footed but cannot stand on tiptoe on that side. Squeezing his calf does not move his foot.",
    consequence: "Achilles tendon rupture, not a strain. Put the foot in plantar flexion, refer urgently to orthopaedics for bracing or repair, and assess venous thromboembolism risk.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why ankle sprains often recur.",
      prompt: "Think about how ligaments heal and what they sense.",
      keyPoints: ["Ligament heals by scar", "Scar is longer and weaker", "Mechanical laxity", "Loss of proprioception", "Poor muscle control without rehabilitation"],
      model: "Torn ligaments heal with disorganised scar that is longer and weaker, leaving mechanical laxity. Damage to mechanoreceptors reduces proprioception, so reflex muscle protection is slower. Without balance and strengthening exercise the ankle gives way with less force.",
      rule: "Lax scar plus lost sense of position.",
    },
    q2: {
      kind: "recognition",
      stem: "A footballer is kicked on the front of the thigh. Two weeks later a firm, tender mass is still present and knee bending is limited. He has been having deep massage.",
      prompt: "What complication should be considered?",
      keyPoints: ["Direct blow", "Quadriceps haematoma", "Persisting firm mass", "Early massage", "Myositis ossificans"],
      model: "Myositis ossificans: bone forming in a muscle haematoma, encouraged by early massage or re-injury. Imaging shows calcification over weeks.",
      answerLabel: "Myositis ossificans",
      rule: "Thigh bruise that hardens: think heterotopic bone.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman inverts her ankle. She is tender over the tip of the lateral malleolus and could not walk four steps in the department.",
      lead: "What is the next step?",
      options: [
        { text: "Ankle X-ray", why: "Correct. Ottawa criteria are met (bony tenderness and inability to bear weight)." },
        { text: "No imaging; advise PRICE", why: "Ignores positive Ottawa criteria.", errorType: "reading" },
        { text: "MRI of the ankle", why: "Not the first test for suspected fracture.", errorType: "sequencing" },
        { text: "D-dimer", why: "Not relevant.", errorType: "knowledge" },
        { text: "Foot X-ray only", why: "The tenderness is at the malleolus, so the ankle series is indicated.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Bony tenderness at the posterior edge or tip of a malleolus, or inability to bear weight, indicates X-ray.",
      rule: "Bone tender or cannot walk: X-ray.",
    },
    q4: {
      kind: "management",
      stem: "A man has a lateral ankle sprain with a normal X-ray and can bear some weight.",
      lead: "Which advice is best?",
      options: [
        { text: "PRICE, simple analgesia and early weight-bearing with progressive exercises", why: "Correct. Early functional treatment gives faster recovery." },
        { text: "Strict non-weight-bearing in plaster for six weeks", why: "Prolonged immobilisation slows recovery for most sprains.", errorType: "application" },
        { text: "Hot bath and massage tonight", why: "Heat and massage early increase bleeding and swelling.", errorType: "mechanism" },
        { text: "Surgical ligament repair", why: "Reserved for persistent instability.", errorType: "sequencing" },
        { text: "Oral antibiotics", why: "No infection.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Protect early, then load progressively.",
      rule: "Sprain: PRICE then move.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 50-year-old felt a pop in the back of his ankle while running for a bus. He can still walk.",
      lead: "Which finding best confirms the likely diagnosis?",
      options: [
        { text: "Foot does not plantar flex when the calf is squeezed", why: "Correct. Positive Simmonds test for Achilles rupture." },
        { text: "He can walk", why: "People with Achilles rupture often still walk using other flexors.", errorType: "reading" },
        { text: "Tenderness over the lateral malleolus", why: "Suggests a lateral ankle injury.", errorType: "discrimination" },
        { text: "Swollen calf with a positive D-dimer", why: "Suggests DVT, not rupture.", errorType: "discrimination" },
        { text: "Pain on resisted wrist extension", why: "Unrelated.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Calf squeeze normally plantar flexes the foot through an intact Achilles tendon.",
      rule: "Squeeze the calf, watch the foot.",
    },
  },
  levels: {
    "Stretch, twist or direct blow": { beginner: "A twist, stretch or knock" },
    "Collagen fibres stretch or tear": { beginner: "The tissue fibres tear" },
    "Bleeding and inflammation": { beginner: "Bleeding and swelling" },
    "Pain, swelling, bruising, reduced function": { beginner: "Sore, swollen, bruised" },
    "Decision rules and imaging exclude fracture": { beginner: "Checks to rule out a broken bone" },
    "Complete tendon rupture: loss of function": { beginner: "A tendon snaps and the muscle cannot pull" },
    "Chronic instability and recurrent sprains": { beginner: "The joint keeps giving way" },
    "Compartment syndrome, myositis ossificans": { beginner: "Dangerous swelling or bone in the muscle" },
  },
  enquiry: {
    opening: "Ice and anti-inflammatories are standard advice, yet inflammation is the body's first step in repair.",
    questions: [
      {
        question: "Do ice and anti-inflammatory medicines slow the healing of soft tissue injuries?",
        status: "debated",
        answer: {
          beginner: "They help pain and swelling, but some experts wonder if calming the swelling too much slows repair.",
          student: "NSAIDs and ice reduce short-term pain; laboratory studies suggest inflammation helps repair, but clinical evidence of worse long-term outcomes is limited and inconsistent.",
          advanced: "Animal and cell studies show NSAIDs can impair tendon-to-bone and muscle healing; human trials are small and mostly measure pain and return to activity rather than tissue quality.",
        },
        discriminate: "Trials comparing long-term function and re-injury after NSAIDs versus paracetamol, with imaging of tissue healing.",
        limits: "Different injuries, doses and timings make the studies hard to compare.",
        claims: ["MSK-STI-010"],
      },
    ],
  },
  sources: [S.cksSprains, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-STI-010", text: "Structure and healing of ligament, tendon and muscle; definitions and grading of sprains, strains and contusions; mechanisms of lateral ankle sprain; tendon rupture signs including the Simmonds test; myositis ossificans; compartment syndrome after contusion; recurrent instability from laxity and lost proprioception; the debate on NSAIDs and ice and healing. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-STI-001", text: "NICE CKS Sprains and strains (revised June 2025): a sprain stretches or tears a ligament (commonly ankle, knee, wrist, thumb); a strain affects muscle fibres or tendons (commonly foot, thigh, back). Complications are commoner after severe injuries: chronic instability, pain and swelling, re-injury and post-traumatic osteoarthritis after sprains; atrophy, fibrosis and compartment syndrome after strains. Assess mechanism and timing, previous injury, deformity suggesting fracture or dislocation, instability, weight-bearing, gait and neurovascular status; consider X-ray for associated injury or suspected fracture. Refer to the emergency department for suspected fracture, dislocation, neurovascular compromise, penetrating wound or serious complication. Advise analgesia, initial protection, rest, ice, compression and elevation, and safe return to activity; review after 5 to 7 days; physiotherapy if not improving as expected; orthopaedics if recovery is slow, symptoms worsen or are out of proportion to the injury.", source: "nice-cks-sprains-strains", locator: "CKS Sprains and strains: Summary", review: "unreviewed" },
    { id: "MSK-STI-020", text: "Ottawa ankle and knee rules for X-ray; neurovascular and compartment assessment; ultrasound and MRI for tendon and ligament injury; PRICE and avoiding heat, alcohol, running and massage early; paracetamol and topical or oral NSAIDs; early weight-bearing and progressive rehabilitation; brace for severe sprains; functional bracing or surgery for Achilles rupture with venous thromboembolism assessment; surgical repair of quadriceps and patellar tendon rupture; referral for persistent instability; urgent review for compartment syndrome. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
