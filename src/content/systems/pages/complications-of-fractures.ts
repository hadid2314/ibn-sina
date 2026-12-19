import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Complications of fractures: compartment syndrome, non-union, malunion, avascular necrosis and others.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and management
 * points are flagged as unchecked. Fractures themselves have their own page.
 */
export const complicationsOfFractures: TopicPage = {
  slug: "complications-of-fractures",
  vignette: {
    text:
      "A 24-year-old man had a tibial shaft fracture fixed with an intramedullary nail yesterday. Overnight he has needed more and more morphine. His calf is tense and swollen, and he cries out when the nurse gently pulls his toes upwards. His foot is warm and the dorsalis pedis pulse is easily felt.",
    question: "Why is his pain getting worse when it should be settling, and why does a normal pulse not reassure you?",
    reveal:
      "Acute compartment syndrome. Swelling inside the closed fascial compartment raises pressure until it exceeds capillary perfusion pressure, so muscle and nerve become ischaemic while the large artery still carries a pulse. Remove all circumferential dressings, keep the limb at heart level, call the senior orthopaedic surgeon and prepare for urgent fasciotomy. Loss of the pulse is a late sign.",
  },
  summary: {
    beginner:
      "Most broken bones heal well, but some things can go wrong. Early on, swelling can squeeze muscles in a tight space (compartment syndrome), blood clots can form, and fat can travel to the lungs. Later, the bone may not join (non-union), join in the wrong position (malunion), or a piece of bone may die because its blood supply was cut (avascular necrosis).",
    student:
      "Complications are grouped as immediate (haemorrhage, neurovascular injury, visceral injury), early (compartment syndrome, infection, fat embolism, venous thromboembolism, rhabdomyolysis) and late (delayed union, non-union, malunion, avascular necrosis, post-traumatic arthritis, stiffness, complex regional pain syndrome). Compartment syndrome is a surgical emergency: pain out of proportion to the injury and pain on passive stretch of the muscles in the compartment are the earliest features; pulses are often present; treat with urgent fasciotomy. Non-union is failure to heal: hypertrophic (stable biology, too much movement; needs stability) or atrophic (poor biology; needs biological stimulation such as bone graft). Malunion is healing in an unacceptable position (angulation, rotation, shortening). Avascular necrosis occurs where the blood supply runs retrogradely, classically the scaphoid proximal pole, the femoral head after an intracapsular neck of femur fracture and the talus.",
    advanced:
      "Compartment pressure measurement helps when clinical assessment is unreliable (sedated or obtunded patients); a small gap between diastolic blood pressure and compartment pressure is the usual trigger, because perfusion depends on the difference, not the absolute value. Infected non-union combines both problems and is managed by staged debridement, stabilisation and reconstruction. Fat embolism syndrome is partly mechanical and partly a systemic inflammatory response to marrow fat.",
  },
  normal: {
    beginner: "After a break, swelling peaks in a day or two and settles; the bone knits over weeks with a good blood supply and the ends held still enough.",
    student:
      "Union requires blood supply, viable progenitor cells, appropriate stability and the absence of infection. Muscle compartments are enclosed by inelastic fascia, so volume increases raise pressure steeply.",
    advanced: "Perfusion pressure across a capillary bed equals arterial inflow pressure minus tissue pressure; once tissue pressure approaches capillary pressure, flow stops long before arterial pulses disappear.",
  },
  keyPoints: [
    "Compartment syndrome: pain out of proportion and pain on passive stretch; pulses often present.",
    "Treat compartment syndrome by releasing dressings and urgent fasciotomy.",
    "Non-union: hypertrophic needs stability, atrophic needs biology.",
    "Avascular necrosis: scaphoid proximal pole, femoral head, talus.",
    "Breathlessness, confusion and petechiae a day or two after a long-bone fracture: fat embolism.",
  ],
  mechanism: [
    {
      id: "fracture",
      kind: "trigger",
      label: "Fracture with soft tissue and vessel damage",
      why: {
        beginner: "The injury breaks bone and also bruises muscle and tears blood vessels.",
        student: "Energy of injury, displacement, open wounds, smoking, diabetes and poor fixation all raise complication risk.",
      },
      claims: ["MSK-FXC-010"],
    },
    {
      id: "swelling",
      kind: "process",
      label: "Swelling in a closed fascial compartment",
      from: [{ id: "fracture", verb: "bleeds and swells inside", type: "causes" }],
      predict: "If tissue pressure rises inside a fixed box, what happens to the capillaries before the main artery?",
      why: {
        beginner: "The muscles sit in tight bags that cannot stretch, so swelling squeezes everything inside.",
        student: "Haematoma and oedema (worsened by tight casts or reperfusion) raise compartment pressure; venous outflow falls first, then capillary perfusion.",
      },
      claims: ["MSK-FXC-010"],
    },
    {
      id: "compartment",
      kind: "complication",
      label: "Acute compartment syndrome",
      from: [{ id: "swelling", verb: "above capillary pressure causes", type: "causes" }],
      why: {
        beginner: "Muscle and nerves inside run out of blood and start to die within hours.",
        student: "Ischaemia of muscle and nerve; without fasciotomy, necrosis leads to contracture (for example Volkmann ischaemic contracture), rhabdomyolysis and kidney injury.",
      },
      claims: ["MSK-FXC-010", "MSK-FXC-020"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Pain out of proportion, pain on passive stretch",
      from: [{ id: "compartment", verb: "presents as", type: "causes" }],
      why: {
        beginner: "Pain keeps getting worse despite strong painkillers, and stretching the muscle is agony.",
        student: "Earliest and most reliable features; paraesthesia follows; pallor and pulselessness are late.",
      },
      claims: ["MSK-FXC-010"],
    },
    {
      id: "biology",
      kind: "process",
      label: "Poor blood supply, instability or infection at the fracture",
      from: [{ id: "fracture", verb: "can leave", type: "causes" }],
      why: {
        beginner: "The bone ends may not have enough blood, may move too much, or may get infected.",
        student: "Stripped periosteum, a gap, too much or too little movement, infection, smoking, diabetes and some medicines impair union.",
      },
      claims: ["MSK-FXC-010"],
    },
    {
      id: "nonunion",
      kind: "complication",
      label: "Delayed union, non-union or malunion",
      from: [{ id: "biology", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The bone either does not join or joins crooked.",
        student: "Non-union: persistent pain and movement at the site with no bridging on imaging; malunion: healed in angulation, rotation or shortening, causing deformity and abnormal joint loading.",
      },
      claims: ["MSK-FXC-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "No bridging callus, or sclerosis and collapse on imaging",
      from: [{ id: "nonunion", verb: "is shown by", type: "reveals" }],
      why: "Serial X-rays show a persistent gap (with sclerotic rounded ends or florid callus); CT confirms; MRI shows early avascular necrosis.",
      claims: ["MSK-FXC-020"],
    },
    {
      id: "avn",
      kind: "complication",
      label: "Avascular necrosis of a fragment",
      from: [{ id: "biology", verb: "where supply is retrograde causes", type: "risk" }],
      why: "Vessels entering distally are torn, so the proximal pole of the scaphoid, the femoral head or the talar body dies and later collapses, causing arthritis.",
      claims: ["MSK-FXC-010"],
    },
    {
      id: "systemic",
      kind: "complication",
      label: "Fat embolism, venous thromboembolism, infection",
      from: [{ id: "fracture", verb: "and immobility cause", type: "risk" }],
      why: "Marrow fat enters the circulation (hypoxia, confusion, petechial rash); immobility and injury promote DVT and PE; open fractures and surgery risk deep infection.",
      claims: ["MSK-FXC-010"],
    },
  ],
  mindMap: [
    { label: "Immediate", items: ["Haemorrhage", "Arterial injury", "Nerve injury", "Visceral injury"] },
    { label: "Early", items: ["Compartment syndrome", "Fat embolism", "DVT and PE", "Infection", "Rhabdomyolysis"] },
    { label: "Late", items: ["Delayed union", "Non-union", "Malunion", "Avascular necrosis", "Post-traumatic arthritis", "Stiffness", "Complex regional pain syndrome"] },
    { label: "AVN sites", items: ["Scaphoid proximal pole", "Femoral head", "Talus", "Humeral head"] },
    { label: "Non-union risks", items: ["Smoking", "Diabetes", "Infection", "Poor fixation", "Open injury", "Tibia and scaphoid"] },
  ],
  presentation: {
    symptoms: [
      { text: "Escalating pain despite analgesia after a fracture or tight cast", node: "pain", presents: ["pain-management-acute-and-chronic"], claims: ["MSK-FXC-010"] },
      { text: "Tingling or numbness in the limb", node: "compartment", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Persistent pain and movement at a fracture months later", node: "nonunion", claims: ["MSK-FXC-010"] },
      { text: "Sudden breathlessness or confusion in the days after a long-bone fracture", node: "systemic", presents: ["breathlessness", "confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Tense, swollen compartment; pain on passive stretch; pulse often still present", node: "compartment", presents: ["swollen-limb-s"] },
      { text: "Visible deformity, shortening or rotation after healing", node: "nonunion", presents: ["musculoskeletal-deformities", "abnormal-gait"] },
      { text: "Petechial rash over the upper body and conjunctivae with hypoxia", node: "systemic" },
      { text: "Calf swelling and tenderness", node: "systemic" },
    ],
    labs: [
      { text: "Raised creatine kinase and myoglobinuria in muscle necrosis", node: "compartment", presents: ["oliguria-anuria"] },
      { text: "No bridging on serial X-rays; collapse and sclerosis in avascular necrosis", node: "xray" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment of the compartment, repeated and documented",
        shows: {
          beginner: "Compartment syndrome is diagnosed at the bedside; do not wait for a test.",
          student: "Pain out of proportion, pain on passive stretch and a tense compartment justify fasciotomy without measurement.",
        },
        node: "pain",
        claims: ["MSK-FXC-001", "MSK-FXC-020"],
      },
      { test: "Creatine kinase, renal function, urine for myoglobin", shows: "Muscle breakdown and acute kidney injury.", node: "compartment", claims: ["MSK-FXC-020"] },
    ],
    confirmatory: [
      { test: "Compartment pressure measurement", shows: "Used when the patient cannot report pain (sedated, unconscious); a small difference between diastolic pressure and compartment pressure supports the diagnosis.", node: "swelling", claims: ["MSK-FXC-020"] },
      { test: "Serial X-rays and CT", shows: "Progress of union, non-union and malunion.", node: "xray", claims: ["MSK-FXC-020"] },
    ],
    definitive: [
      { test: "MRI", shows: "Early avascular necrosis before collapse is visible on X-ray; occult fracture.", node: "avn", claims: ["MSK-FXC-020"] },
      { test: "Inflammatory markers, cultures and biopsy at revision", shows: "Infection as a cause of non-union.", node: "biology", claims: ["MSK-FXC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected compartment syndrome: split or remove all casts and dressings down to skin, keep the limb at heart level (not elevated), give oxygen and fluids, call a senior surgeon", claims: ["MSK-FXC-020"] },
      { action: "Urgent fasciotomy of all affected compartments; wounds left open and closed or grafted later", claims: ["MSK-FXC-020"] },
    ],
    firstLine: [
      { action: "Prevent: careful cast application, elevation of uncomplicated fractures, neurovascular observations, early mobilisation and venous thromboembolism prophylaxis", claims: ["MSK-FXC-020"] },
      { action: "Fat embolism: supportive care with oxygen and organ support; early stabilisation of long-bone fractures reduces risk", claims: ["MSK-FXC-020"] },
    ],
    definitive: [
      { action: "Hypertrophic non-union: improve stability (revision fixation); atrophic non-union: debride and add bone graft with stable fixation; stop smoking", claims: ["MSK-FXC-020"] },
      { action: "Malunion causing symptoms: corrective osteotomy", claims: ["MSK-FXC-020"] },
      { action: "Avascular necrosis: fixation with graft before collapse, or joint replacement or fusion after collapse; displaced intracapsular hip fractures are often replaced rather than fixed for this reason", claims: ["MSK-FXC-020"] },
    ],
    escalation: [
      { action: "Infected non-union or deep infection: multidisciplinary bone infection team, staged debridement and prolonged targeted antibiotics", claims: ["MSK-FXC-001", "MSK-FXC-020"] },
      { action: "Complex regional pain syndrome: early recognition, analgesia, physiotherapy and specialist pain input", claims: ["MSK-FXC-020"] },
    ],
  },
  reasoning: [
    { answer: "Fractures heal with blood supply and appropriate stability; muscle compartments are closed by unyielding fascia." },
    { answer: "Swelling raises compartment pressure; poor supply, movement or infection stops union; torn vessels kill bone fragments." },
    { answer: "Muscle and nerve necrosis, contracture and kidney injury; a painful, deformed or collapsed joint later." },
    { answer: "Escalating pain early; persistent pain, movement or deformity months later; systemic upset in the first days." },
    { answer: "Simple post-operative pain, DVT, cellulitis, arterial injury, infection, complex regional pain syndrome." },
    { answer: "Pain out of proportion, pain on passive stretch, hypoxia with confusion, signs of sepsis." },
    { answer: "Release pressure fast; restore stability or biology for non-union; correct alignment for malunion." },
    { answer: "Unconscious patient, open fracture, intracapsular hip fracture, smoking, diabetes and infection change the plan." },
  ],
  twist: {
    change: "A 30-year-old fell on an outstretched hand. Initial wrist X-rays were normal and she was discharged. Ten weeks later she still has pain in the anatomical snuffbox.",
    consequence: "A missed scaphoid waist fracture with possible non-union or avascular necrosis of the proximal pole. MRI or CT is needed, and surgical fixation with bone graft may be required.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient can have compartment syndrome with a normal distal pulse.",
      prompt: "Compare capillary pressure with arterial pressure.",
      keyPoints: ["Fascia does not stretch", "Swelling raises tissue pressure", "Veins and capillaries collapse first", "Arterial pressure is much higher than compartment pressure", "Muscle and nerve ischaemia with a palpable pulse"],
      model: "Compartment pressure rises within inelastic fascia. Once it exceeds venous and capillary pressure, flow through muscle stops and it becomes ischaemic, but large-artery pressure is still far higher, so the pulse persists. Loss of pulse is a late sign.",
      rule: "A pulse does not exclude compartment syndrome.",
    },
    q2: {
      kind: "recognition",
      stem: "Two days after a femoral shaft fracture, a 22-year-old becomes breathless and confused, with oxygen saturation falling and petechiae across the chest and axillae.",
      prompt: "What has happened?",
      keyPoints: ["Long-bone fracture", "Onset within a few days", "Hypoxia", "Neurological change", "Petechial rash"],
      model: "Fat embolism syndrome: marrow fat enters the circulation, causing respiratory failure, cerebral dysfunction and a petechial rash. Treat supportively.",
      answerLabel: "Fat embolism syndrome",
      rule: "Lungs, brain, rash after a long bone.",
    },
    q3: {
      kind: "management",
      stem: "A man in a full above-knee cast for a tibial fracture has severe, increasing pain and pain on passive toe extension. Pulses are palpable through a window.",
      lead: "What is the first step?",
      options: [
        { text: "Split the cast and dressings down to skin and call the senior orthopaedic surgeon for fasciotomy", why: "Correct. Remove external compression and proceed to fasciotomy if not relieved." },
        { text: "Elevate the limb high on pillows", why: "Elevation lowers arterial inflow; keep the limb at heart level.", errorType: "mechanism" },
        { text: "Increase opioid dose and review in the morning", why: "Escalating analgesia requirement is a warning sign, not the treatment.", errorType: "sequencing" },
        { text: "Arrange Doppler ultrasound", why: "A pulse does not exclude it; this delays treatment.", errorType: "reading" },
        { text: "Wait until the pulse is lost", why: "Pulselessness is a late sign; muscle will already be dead.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Clinical diagnosis, release external compression, urgent fasciotomy.",
      rule: "Pain on passive stretch: release and cut.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "Nine months after fixation of a tibial fracture there is no bridging bone. The fracture ends are rounded and sclerotic with no callus, and he smokes.",
      lead: "Which description and plan fit best?",
      options: [
        { text: "Atrophic non-union: debride, bone graft and stable fixation, and stop smoking", why: "Correct. No callus means failed biology." },
        { text: "Hypertrophic non-union: more rigid fixation only", why: "Hypertrophic non-union shows abundant callus.", errorType: "discrimination" },
        { text: "Malunion: corrective osteotomy", why: "Malunion means it has healed, in the wrong position.", errorType: "knowledge" },
        { text: "Normal healing: review in another year", why: "No union at nine months is not normal.", errorType: "threshold" },
        { text: "Avascular necrosis: joint replacement", why: "This is a shaft fracture, not an end with a retrograde blood supply.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Callus tells you about biology: absent callus means atrophic, abundant means hypertrophic.",
      rule: "No callus: add biology. Lots of callus: add stability.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which fracture carries the highest risk of avascular necrosis?",
      lead: "Choose one.",
      options: [
        { text: "Displaced intracapsular neck of femur fracture", why: "Correct. The retinacular vessels supplying the head are torn." },
        { text: "Intertrochanteric hip fracture", why: "Extracapsular; the head's supply is preserved.", errorType: "discrimination" },
        { text: "Distal radius fracture", why: "Rich metaphyseal blood supply.", errorType: "knowledge" },
        { text: "Mid-shaft clavicle fracture", why: "Well vascularised; non-union, not AVN, is the concern.", errorType: "knowledge" },
        { text: "Fifth metatarsal base avulsion", why: "Not a recognised AVN site.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "AVN occurs where the blood supply enters distally and runs back to the fragment.",
      rule: "Retrograde supply means AVN risk.",
    },
  },
  levels: {
    "Fracture with soft tissue and vessel damage": { beginner: "Broken bone plus bruised muscle and torn vessels" },
    "Swelling in a closed fascial compartment": { beginner: "Swelling in a tight muscle bag" },
    "Acute compartment syndrome": { beginner: "Muscles squeezed until they lose blood" },
    "Pain out of proportion, pain on passive stretch": { beginner: "Pain far worse than expected" },
    "Poor blood supply, instability or infection at the fracture": { beginner: "Bone ends lack blood, move too much or get infected" },
    "Delayed union, non-union or malunion": { beginner: "Bone does not join, or joins crooked" },
    "No bridging callus, or sclerosis and collapse on imaging": { beginner: "Scans show no new bone joining" },
    "Avascular necrosis of a fragment": { beginner: "A piece of bone dies without blood" },
    "Fat embolism, venous thromboembolism, infection": { beginner: "Fat or clots travel, or infection sets in" },
  },
  enquiry: {
    opening: "Pressure monitoring sounds objective, but surgeons still argue about when to use it.",
    questions: [
      {
        question: "Should every high-risk tibial fracture have continuous compartment pressure monitoring, or is clinical assessment enough?",
        status: "debated",
        answer: {
          beginner: "Some think a gauge catches the problem earlier; others worry it leads to operations people did not need.",
          student: "Monitoring helps in patients who cannot report pain; in alert patients clinical signs are usually used. Thresholds based on the diastolic gap may over-diagnose in some settings.",
          advanced: "Studies disagree on whether routine monitoring reduces missed compartment syndrome or increases unnecessary fasciotomy, and measurement varies with catheter position relative to the fracture.",
        },
        discriminate: "A trial comparing outcomes (missed cases, unnecessary fasciotomies, function) with and without routine monitoring.",
        limits: "No single pressure threshold has perfect sensitivity and specificity.",
        claims: ["MSK-FXC-010"],
      },
    ],
  },
  sources: [S.ng37, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-FXC-010", text: "Classification of fracture complications by time; compartment physiology and why pulses persist; clinical features of compartment syndrome; Volkmann contracture and rhabdomyolysis; requirements for union; hypertrophic and atrophic non-union; malunion; retrograde blood supply and avascular necrosis of the scaphoid, femoral head and talus; fat embolism syndrome; venous thromboembolism; complex regional pain syndrome; debate on compartment pressure monitoring. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-FXC-001", text: "NICE NG37 (complex fractures): pelvic binder if bleeding from a pelvic fracture is suspected after high-energy trauma, removed within 24 hours; open fractures: no irrigation of long-bone, hindfoot or midfoot wounds before excision, a saline-soaked dressing under an occlusive layer, intravenous antibiotics as soon as possible (preferably within 1 hour of injury), photographs, and wound excision immediately if highly contaminated, within 12 hours for high-energy injuries and within 24 hours otherwise, with fixation and cover by a combined orthoplastic team; diagnose vascular injury on hard signs (no pulse, ongoing bleeding, expanding haematoma) and do not rely on capillary return or Doppler; explore immediately if hard signs persist after realignment; watch for compartment syndrome for 48 hours after tibial fracture or fixation; document neurovascular status in both limbs.", source: "nice-ng37", locator: "Recommendations 1.1.7-1.1.12, 1.2.1-1.2.33, 1.3.3-1.3.7", review: "unreviewed" },
    { id: "MSK-FXC-020", text: "Compartment syndrome is a clinical diagnosis; release casts and dressings to skin, keep the limb at heart level, urgent fasciotomy; pressure measurement when the patient cannot be assessed; creatine kinase and renal function; prevention with careful casting, observations and venous thromboembolism prophylaxis; supportive care for fat embolism and early long-bone stabilisation; revision fixation for hypertrophic and grafting for atrophic non-union; osteotomy for malunion; MRI for early avascular necrosis; fixation or arthroplasty; specialist management of infected non-union and complex regional pain syndrome. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
