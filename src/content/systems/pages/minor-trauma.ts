import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Minor trauma: how low-energy injuries damage bone, ligament and skin, how to decide who needs imaging, and how to
 * avoid missing the dangerous few (occult fracture such as scaphoid, neurovascular injury, compartment syndrome,
 * contaminated wounds, fragility fracture and non-accidental injury). Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const minorTrauma: TopicPage = {
  slug: "minor-trauma",
  vignette: {
    text:
      "A 24-year-old man fell onto his outstretched right hand while skateboarding yesterday. His wrist aches, grip is weak and he is tender in the hollow at the base of the thumb on the back of the wrist. There is no deformity and his hand is warm with normal sensation. His wrist radiographs were reported as normal.",
    question: "What injury must not be missed, and what should happen now?",
    reveal:
      "A scaphoid fracture: a fall on the outstretched hand with tenderness in the anatomical snuffbox. Early radiographs often miss it. The scaphoid's blood supply enters distally, so a fracture of the waist or proximal pole can cut off supply to the proximal fragment, risking non-union and avascular necrosis. Immobilise the wrist as though fractured and arrange further imaging (MRI, or repeat radiographs) through the fracture clinic pathway rather than discharging him as a sprain.",
  },
  summary: {
    beginner:
      "Minor injuries are knocks, falls, twists and cuts that do not threaten life. Most are bruises, sprains or small breaks that heal with simple care. The skill is to spot the few that need more: a hidden fracture, damage to a nerve or blood vessel, swelling that squeezes the muscles, a dirty or deep cut, a bone broken by little force because it is weak, or an injury that does not match the story.",
    student:
      "Assess the mechanism and energy, then examine the injured part systematically: look, feel, move, then neurovascular status distally. Clinical decision rules (for example the Ottawa ankle and knee rules) decide who needs radiographs. Common injuries: sprains, simple fractures (distal radius, fifth metatarsal, clavicle), lacerations and contusions. Do not miss: scaphoid fracture, posterior shoulder dislocation, tendon or nerve injury under a laceration, compartment syndrome, foreign bodies, fragility fractures and injuries suggesting non-accidental injury in children or vulnerable adults. Wound care includes exploration, irrigation, closure and tetanus status.",
    advanced:
      "A normal radiograph does not exclude a fracture where early films are insensitive (scaphoid, hip in older people, some paediatric injuries), so management follows the clinical suspicion. In children, open growth plates mean injuries may be physeal, and the pattern of injury must be weighed against the developmental stage: a non-mobile infant with a fracture or bruising needs safeguarding assessment. A low-energy fracture in an older adult is a sentinel event for osteoporosis and falls risk.",
  },
  normal: {
    beginner: "Bones, ligaments, muscles and skin absorb everyday knocks and twists by bending and stretching a little and springing back.",
    student:
      "Tissues have a range of elastic deformation. Beyond it, ligaments tear (sprain), bone fails (fracture) and skin splits (laceration). Blood vessels and nerves run close to bones at predictable sites, such as the radial nerve at the humeral shaft and the popliteal artery behind the knee.",
    advanced: "Bone fails in characteristic patterns by force type: transverse with bending, spiral with torsion, buckle in the soft metaphysis of a child, and compression in osteoporotic vertebrae.",
  },
  keyPoints: [
    "Mechanism, then look, feel, move, and always check distal nerves and pulses.",
    "Use decision rules to decide who needs an X-ray.",
    "Snuffbox tenderness after a fall on the outstretched hand: treat as a scaphoid fracture even if the X-ray is normal.",
    "Pain out of proportion and pain on passive stretch: compartment syndrome.",
    "Injury that does not match the story, or a fracture in a non-mobile infant: safeguarding.",
  ],
  mechanism: [
    {
      id: "force",
      kind: "trigger",
      label: "Low-energy force exceeds the tolerance of bone, ligament or skin",
      why: {
        beginner: "A fall, knock or twist pushes a body part further than it can safely bend.",
        student: "The type and direction of force (fall on the outstretched hand, inversion of the ankle, direct blow, sharp edge) predict which structure fails.",
      },
      claims: ["MSP-MNT-010"],
    },
    {
      id: "fracture",
      kind: "process",
      label: "Bone fails (simple, occult or growth-plate fracture)",
      from: [{ id: "force", verb: "causes", type: "causes" }],
      predict: "Why can a scaphoid fracture lead to death of part of the bone?",
      why: {
        beginner: "The bone cracks or breaks, sometimes too finely to see on the first X-ray.",
        student: "Distal radius, scaphoid, fifth metatarsal and clavicle are common sites. Scaphoid and some hip fractures can be occult on first radiographs. In children, buckle, greenstick and physeal fractures occur.",
      },
      claims: ["MSP-MNT-010"],
    },
    {
      id: "sprain",
      kind: "process",
      label: "Ligament stretched or torn (sprain) or joint dislocated",
      from: [{ id: "force", verb: "causes", type: "causes" }],
      why: {
        beginner: "The straps that hold a joint together are stretched or torn, or the joint comes out of place.",
        student: "Lateral ankle ligament sprain after inversion is the commonest. Dislocations (shoulder, finger, patella) need reduction and a neurovascular check before and after.",
      },
      claims: ["MSP-MNT-010"],
    },
    {
      id: "wound",
      kind: "process",
      label: "Skin breached by a laceration, abrasion, puncture or bite",
      from: [{ id: "force", verb: "causes", type: "causes" }],
      why: {
        beginner: "The skin is cut or punctured, letting dirt and germs in.",
        student: "Assess depth, contamination and underlying structures (tendons, nerves, vessels, joints); bites and puncture wounds carry high infection risk and may hide a foreign body.",
      },
      claims: ["MSP-MNT-010"],
    },
    {
      id: "fragile",
      kind: "process",
      label: "Weak bone or a vulnerable person: fragility fracture or non-accidental injury",
      from: [{ id: "force", verb: "is out of proportion to", type: "causes" }],
      why: {
        beginner: "A bone breaks with very little force because it is weak, or the injury does not fit what is said to have happened.",
        student: "Fragility fractures (wrist, hip, vertebra, proximal humerus) from a standing-height fall indicate osteoporosis. In children, injuries inconsistent with the history or the child's mobility suggest abuse.",
      },
      claims: ["MSP-MNT-010"],
    },
    {
      id: "tender",
      kind: "symptom",
      label: "Bony tenderness, inability to bear weight, swelling and bruising",
      from: [
        { id: "fracture", verb: "is felt as", type: "causes" },
        { id: "sprain", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "The area is swollen and bruised, and pressing on the bone hurts.",
        student: "Point bony tenderness at defined sites and inability to bear weight are the features used by decision rules to select patients for radiographs; diffuse soft tissue tenderness favours a sprain.",
      },
      claims: ["MSP-MNT-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Radiograph shows the fracture or dislocation, or is falsely normal",
      from: [{ id: "fracture", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "An X-ray shows most breaks, but not all of them straight away.",
        student: "Two views at right angles, including the joint above and below for long bones. Occult fractures need MRI, CT or repeat radiographs; radiographs also find radio-opaque foreign bodies such as glass.",
      },
      claims: ["MSP-MNT-020"],
    },
    {
      id: "nv",
      kind: "sign",
      label: "Distal neurovascular deficit, deformity or tendon loss",
      from: [
        { id: "wound", verb: "can reveal", type: "reveals" },
        { id: "fracture", verb: "can reveal", type: "reveals" },
      ],
      why: "Absent pulses, slow capillary refill, numbness or weakness distal to the injury; inability to flex or extend a finger after a hand laceration; visible deformity needing reduction.",
      claims: ["MSP-MNT-010"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Compartment syndrome, wound infection, non-union or missed injury",
      from: [
        { id: "fracture", verb: "can cause", type: "risk" },
        { id: "wound", verb: "can cause", type: "risk" },
      ],
      why: "Swelling within a closed fascial compartment raises pressure and cuts off muscle perfusion; contaminated wounds become infected (including tetanus); missed scaphoid fractures cause non-union and avascular necrosis; missed abuse leaves a child at risk.",
      claims: ["MSP-MNT-010"],
    },
  ],
  mindMap: [
    { label: "Bone", items: ["Distal radius fracture", "Scaphoid fracture", "Fifth metatarsal fracture", "Clavicle fracture", "Buckle and greenstick fractures"] },
    { label: "Joint and ligament", items: ["Ankle sprain", "Shoulder dislocation", "Finger dislocation", "Knee ligament injury"] },
    { label: "Skin and soft tissue", items: ["Laceration", "Abrasion", "Bites", "Foreign body", "Contusion and haematoma"] },
    { label: "Context", items: ["Fragility fracture", "Non-accidental injury", "Falls in older people"] },
    { label: "Red flags", items: ["Neurovascular deficit", "Pain out of proportion", "Open fracture", "Snuffbox tenderness", "Inconsistent history", "Tendon loss after laceration"] },
    { label: "Key tests", items: ["Decision rules for X-ray", "Plain radiographs (two views)", "MRI or repeat films for occult fracture", "Tetanus status"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fall on the outstretched hand with wrist pain", node: "fracture", presents: ["falls"] },
      { text: "Twisted ankle, unable to walk on it", node: "tender", presents: ["abnormal-gait"] },
      { text: "Cut, bite or puncture wound", node: "wound", presents: ["skin-laceration-injury", "bites-and-stings", "foreign-body"] },
      { text: "Severe pain getting worse despite analgesia after a forearm or leg injury", node: "comp" },
      { text: "Child or older adult with an injury that does not fit the account", node: "fragile", presents: ["child-abuse-and-neglect", "elder-abuse"] },
    ],
    signs: [
      { text: "Point tenderness over bone; snuffbox tenderness", node: "tender" },
      { text: "Deformity, abnormal movement or crepitus", node: "fracture", presents: ["musculoskeletal-deformities"] },
      { text: "Absent distal pulse, numbness or weakness; loss of tendon function", node: "nv" },
      { text: "Tense swollen compartment with pain on passive stretch", node: "comp" },
      { text: "Bruising of different ages or in unusual places", node: "fragile", presents: ["bruising"] },
    ],
    labs: [
      { text: "Fracture or dislocation on radiograph", node: "xray", claims: ["MSP-MNT-020"] },
      { text: "Normal radiograph despite high clinical suspicion", node: "xray", claims: ["MSP-MNT-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Mechanism and systematic examination: look, feel, move, distal neurovascular status",
        shows: {
          beginner: "Finds where it hurts, whether it is deformed and whether the nerves and blood supply are working.",
          student: "Document neurovascular status before and after any splint or manipulation; examine the joint above and below.",
        },
        node: "nv",
        claims: ["MSP-MNT-020"],
      },
      { test: "Apply a validated decision rule (for example Ottawa ankle or knee rules) to decide on radiographs", shows: "Who can safely avoid an X-ray.", node: "tender", claims: ["MSP-MNT-020"] },
      { test: "Plain radiographs in two planes when indicated", shows: "Fracture, dislocation or radio-opaque foreign body.", node: "xray", claims: ["MSP-MNT-001", "MSP-MNT-020"] },
    ],
    confirmatory: [
      { test: "MRI, CT or repeat radiographs for suspected occult fracture (for example scaphoid)", shows: "Fracture not visible on the first films.", node: "fracture", claims: ["MSP-MNT-020"] },
      { test: "Wound exploration under good light and anaesthesia; ultrasound for non-opaque foreign bodies", shows: "Tendon, nerve or joint involvement; retained material.", node: "wound", claims: ["MSP-MNT-002", "MSP-MNT-020"] },
    ],
    definitive: [
      { test: "Compartment pressure measurement when the diagnosis is uncertain; skeletal survey and safeguarding assessment for suspected abuse; bone density assessment after a fragility fracture", shows: "Compartment syndrome; occult injuries; osteoporosis.", node: "comp", claims: ["MSP-MNT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Analgesia early; splint or immobilise suspected fractures; reduce dislocations and deformities that threaten the skin or circulation", claims: ["MSP-MNT-020"] },
      { action: "Suspected compartment syndrome: remove tight casts and dressings, keep the limb at heart level, urgent orthopaedic review for fasciotomy", claims: ["MSP-MNT-020"] },
    ],
    firstLine: [
      { action: "Sprains: protection, rest, ice, compression and elevation early, then graded mobilisation", claims: ["MSP-MNT-001", "MSP-MNT-020"] },
      { action: "Wounds: irrigate, explore, remove foreign material and close appropriately (sutures, adhesive strips or glue); check tetanus status; antibiotics for bites and contaminated wounds", claims: ["MSP-MNT-002", "MSP-MNT-020"] },
      { action: "Suspected scaphoid fracture with normal films: immobilise and arrange further imaging or fracture clinic review", claims: ["MSP-MNT-020"] },
    ],
    definitive: [
      { action: "Fractures: cast, splint or surgical fixation according to stability and displacement, with fracture clinic follow-up", claims: ["MSP-MNT-020"] },
      { action: "Fragility fracture: falls assessment and osteoporosis treatment", claims: ["MSP-MNT-020"] },
    ],
    escalation: [
      { action: "Orthopaedics for open fractures, compartment syndrome and neurovascular compromise; hand surgery for tendon or nerve injury; safeguarding referral when injuries are unexplained", claims: ["MSP-MNT-020"] },
    ],
  },
  reasoning: [
    { answer: "Bone, ligament and skin deform elastically under normal loads; nerves and vessels run close to bone at predictable sites." },
    { answer: "Force beyond tolerance fractures bone, tears ligament or breaches skin; weak bone fails at lower force." },
    { answer: "Pain, swelling and loss of function; sometimes neurovascular injury, compartment syndrome, infection or non-union." },
    { answer: "Mechanism, point tenderness, inability to bear weight, deformity, wound depth and distal function." },
    { answer: "Common: sprain, contusion, simple fracture, laceration. Dangerous: occult scaphoid or hip fracture, compartment syndrome, neurovascular or tendon injury, open fracture, non-accidental injury." },
    { answer: "Distal neurovascular deficit, pain out of proportion, open wound over a fracture, snuffbox tenderness, inconsistent history." },
    { answer: "Analgesia and immobilisation, targeted imaging, wound care, and treat on clinical suspicion when imaging can miss the injury." },
    { answer: "Neurovascular compromise, compartment syndrome or an open fracture make it urgent surgery; an inconsistent story makes it safeguarding." },
  ],
  twist: {
    change: "The patient is a 7-month-old baby, not yet crawling, brought in with a swollen thigh after 'rolling off the sofa'; radiograph shows a femoral shaft fracture.",
    consequence: "A femoral fracture in a non-mobile infant with this history needs a safeguarding assessment: senior paediatric review, skeletal survey and child protection referral alongside orthopaedic care.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a fracture through the waist of the scaphoid can lead to avascular necrosis of its proximal pole.",
      prompt: "Where does the scaphoid's blood supply enter?",
      keyPoints: ["Blood supply enters distally", "Flows retrograde to the proximal pole", "A waist fracture interrupts this flow", "Proximal fragment is deprived of blood", "Non-union and avascular necrosis"],
      model: "Most of the scaphoid's blood supply enters at its distal end and flows backwards to the proximal pole. A waist fracture cuts this route, leaving the proximal fragment ischaemic, so it may fail to unite and can die.",
      rule: "Supply from the far end: break the middle, lose the near end.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old had his tibial shaft fracture placed in a cast six hours ago. He now has severe pain not helped by opioids, and pain when his toes are moved passively.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Tibial fracture", "Pain out of proportion", "Pain on passive stretch", "Raised pressure in a closed compartment", "Compartment syndrome"],
      model: "Acute compartment syndrome. Split the cast and dressings down to skin, keep the limb at heart level and get immediate orthopaedic review for fasciotomy. Pulses are often preserved until late.",
      answerLabel: "Compartment syndrome",
      rule: "Pain out of proportion plus passive stretch pain: compartment syndrome.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old inverted her ankle playing netball. She walked four steps unaided in the department. She is tender over the anterior talofibular ligament but not over the malleoli, navicular or base of the fifth metatarsal.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Lateral ankle ligament sprain", why: "Correct. Ligament tenderness without bony tenderness, able to bear weight." },
        { text: "Lateral malleolus fracture", why: "Would usually give bony tenderness over the malleolus.", errorType: "discrimination" },
        { text: "Fifth metatarsal base fracture", why: "No tenderness at the fifth metatarsal base.", errorType: "reading" },
        { text: "Achilles tendon rupture", why: "Follows push-off, with a gap and weak plantar flexion.", errorType: "knowledge" },
        { text: "Septic arthritis of the ankle", why: "Acute injury, no fever or hot effusion.", errorType: "application" },
      ],
      correct: 0,
      explanation: "No bony tenderness at the decision rule sites and able to bear weight: a sprain, with no radiograph needed.",
      rule: "Ligament tender, bone not: sprain.",
    },
    q4: {
      kind: "investigation",
      stem: "A 28-year-old has a cut on the palm of her hand from a broken glass. She cannot flex the tip of her ring finger.",
      lead: "Which investigation or step is most important?",
      options: [
        { text: "Radiograph for glass and referral for exploration of a likely flexor tendon injury", why: "Correct. Loss of distal flexion suggests profundus tendon division; glass is often radio-opaque." },
        { text: "Suture the wound and review in a week", why: "Misses a tendon injury needing repair.", errorType: "sequencing" },
        { text: "Wound swab for culture", why: "Does not address the tendon injury.", errorType: "application" },
        { text: "Nerve conduction studies", why: "Not an acute investigation; the deficit is motor tendon function.", errorType: "knowledge" },
        { text: "No investigation; reassure", why: "Ignores the deficit.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Test tendon and nerve function before closing hand wounds; a deficit needs specialist exploration.",
      rule: "Test before you close.",
    },
    q5: {
      kind: "management",
      stem: "A 22-year-old fell on his outstretched hand. He has anatomical snuffbox tenderness. Scaphoid radiographs are normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Immobilise the wrist and arrange further imaging or fracture clinic review", why: "Correct. Treat as a fracture until excluded." },
        { text: "Discharge with a diagnosis of sprain", why: "Early films miss many scaphoid fractures.", errorType: "threshold" },
        { text: "Immediate open fixation", why: "No fracture yet confirmed.", errorType: "sequencing" },
        { text: "Physiotherapy only", why: "Movement risks displacing an occult fracture.", errorType: "application" },
        { text: "Repeat radiograph in six months", why: "Far too late to prevent non-union.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Clinical suspicion of scaphoid fracture overrides a normal radiograph: immobilise and image further.",
      rule: "Snuffbox tender: treat as broken.",
    },
  },
  levels: {
    "Low-energy force exceeds the tolerance of bone, ligament or skin": { beginner: "A knock, twist or fall" },
    "Bone fails (simple, occult or growth-plate fracture)": { beginner: "A broken bone" },
    "Ligament stretched or torn (sprain) or joint dislocated": { beginner: "A sprain or dislocated joint" },
    "Skin breached by a laceration, abrasion, puncture or bite": { beginner: "A cut or bite" },
    "Weak bone or a vulnerable person: fragility fracture or non-accidental injury": { beginner: "Weak bones or an injury that doesn't fit" },
    "Bony tenderness, inability to bear weight, swelling and bruising": { beginner: "Tender, swollen and hard to use" },
    "Radiograph shows the fracture or dislocation, or is falsely normal": { beginner: "X-ray shows most breaks" },
    "Distal neurovascular deficit, deformity or tendon loss": { beginner: "Numbness, poor blood supply or a bent limb" },
    "Compartment syndrome, wound infection, non-union or missed injury": { beginner: "Dangerous swelling, infection or a missed break" },
  },
  enquiry: {
    opening: "Doctors once X-rayed nearly every injured ankle, yet only a small minority turned out to be broken.",
    questions: [
      {
        question: "How can a few examination findings safely replace an X-ray?",
        status: "established",
        answer: {
          beginner: "Researchers worked out which simple findings, such as tenderness at certain points on the bone, reliably pick out the injuries that are broken.",
          student: "Clinical decision rules were derived and validated by comparing examination findings with radiographs in large groups of patients. They are tuned for very high sensitivity, accepting many normal X-rays to avoid missing fractures.",
          advanced: "Rules perform differently outside their derivation populations (young children, intoxicated patients, people with altered sensation), so their exclusion criteria matter as much as the rule itself.",
        },
        discriminate: "Does applying a rule in a new population keep sensitivity high when patients cannot give a reliable examination?",
        limits: "Performance depends on examiner skill and on the population studied.",
        claims: ["MSP-MNT-010"],
      },
    ],
  },
  sources: [S.cksLacerations, S.cksSprains, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSP-MNT-010", text: "Tissue tolerance and failure patterns in low-energy injury; common fractures, sprains, dislocations and wounds; scaphoid blood supply and avascular necrosis; fragility fractures and non-accidental injury patterns; neurovascular and tendon injury; compartment syndrome and wound infection; derivation of clinical decision rules. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSP-MNT-001", text: "NICE CKS Sprains and strains (revised June 2025): a sprain stretches or tears a ligament (commonly ankle, knee, wrist, thumb); a strain affects muscle fibres or tendons (commonly foot, thigh, back). Complications are commoner after severe injuries: chronic instability, pain and swelling, re-injury and post-traumatic osteoarthritis after sprains; atrophy, fibrosis and compartment syndrome after strains. Assess mechanism and timing, previous injury, deformity suggesting fracture or dislocation, instability, weight-bearing, gait and neurovascular status; consider X-ray for associated injury or suspected fracture. Refer to the emergency department for suspected fracture, dislocation, neurovascular compromise, penetrating wound or serious complication. Advise analgesia, initial protection, rest, ice, compression and elevation, and safe return to activity; review after 5 to 7 days; physiotherapy if not improving as expected; orthopaedics if recovery is slow, symptoms worsen or are out of proportion to the injury.", source: "nice-cks-sprains-strains", locator: "CKS Sprains and strains: Summary", review: "unreviewed" },
    { id: "MSP-MNT-002", text: "NICE CKS Lacerations (revised December 2022): infection is the commonest complication; risk is high with soil, faecal, body fluid or pus contamination, diabetes, older age, jagged margins or length over 5 cm. Assess the time and cause, history, allergies and tetanus vaccine history, the wound, deeper structures and infection. Clean, close and dress low-risk wounds; clean and dress infected or high-risk wounds and close after 2 to 5 days if not infected. Consider antibiotics (swab first if infected) and tetanus prophylaxis for susceptible wounds. Admit for severe infection or tetanus. Refer to A&E for possible vascular, nerve, tendon or bone damage, facial wounds crossing lip, nose or ear margins, infected palm wounds, cellulitis over a joint, significant contamination, possible retained foreign body (including all glass injuries), complex or gaping wounds, tissue loss, unsuitability for local anaesthetic, or high-risk tetanus-prone wounds.", source: "nice-cks-lacerations", locator: "CKS Lacerations: Summary", review: "unreviewed" },
    { id: "MSP-MNT-020", text: "Systematic examination with neurovascular documentation; Ottawa-type decision rules for radiographs; two-view radiographs; further imaging for occult fracture; wound exploration and imaging for foreign bodies; compartment pressure measurement, skeletal survey and bone density assessment; analgesia, splinting and reduction; compartment syndrome first aid and fasciotomy; sprain care; wound irrigation, closure, tetanus status and antibiotics for bites; scaphoid immobilisation; fracture clinic; falls and osteoporosis assessment; specialist and safeguarding referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
