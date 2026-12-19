import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pressure sores (pressure ulcers). Teaching draft, not clinically reviewed.
 * Fast pass: management written from general UK teaching and not yet checked against NICE.
 */
export const pressureSores: TopicPage = {
  slug: "pressure-sores",
  vignette: {
    text:
      "An 84-year-old woman has been in bed on a medical ward for six days after a hip fracture repair. She eats little and is incontinent of urine. A nurse notices a 3 cm patch of redness over the sacrum that does not fade when pressed, and the woman says the area is sore.",
    question: "Why has the skin over the sacrum been damaged, and why does it matter that the redness does not blanch?",
    reveal:
      "An early (category 1) pressure ulcer. Her weight has squeezed the skin between the mattress and the sacrum for long enough to close the small vessels, and moisture and poor nutrition have made the skin less resistant. Redness that does not blanch means the tissue is already injured. Relieve the pressure now: reposition regularly, use a pressure-redistributing mattress, keep the skin clean and dry, improve nutrition and record the ulcer's category and size.",
  },
  summary: {
    beginner:
      "A pressure sore is skin and deeper tissue that has been damaged by lying or sitting in one position for too long. The weight of the body squashes the skin against a bone and cuts off its blood supply. Sores are far easier to prevent, by moving and protecting the skin, than to heal.",
    student:
      "A pressure ulcer is localised damage to skin and underlying tissue, usually over a bony prominence (sacrum, heels, hips, elbows, occiput), caused by pressure, or pressure with shear. Risk: immobility, sensory loss, malnutrition, incontinence, older age, acute illness and medical devices. Assess risk with a validated tool such as Waterlow or Braden alongside clinical judgement. Categories: 1 non-blanching erythema of intact skin; 2 partial-thickness skin loss or blister; 3 full-thickness skin loss (fat may be visible); 4 full-thickness tissue loss with exposed bone, tendon or muscle. Management: relieve pressure (repositioning, high-specification foam or dynamic mattress), wound care and debridement, nutrition, analgesia, and antibiotics only for clinical infection.",
    advanced:
      "Damage often begins deep, at the muscle-bone interface, where stress is highest and muscle tolerates ischaemia poorly, so the surface can underestimate the injury (suspected deep tissue injury, and ulcers that cannot be categorised until slough or eschar is removed). Sustained cell deformation, ischaemia, impaired lymphatic drainage and reperfusion injury all contribute. Risk scores predict imperfectly, and darker skin makes category 1 damage harder to see, so warmth, firmness and pain must be sought.",
  },
  normal: {
    beginner: "Healthy people shift position every few minutes, even in sleep, because pressure becomes uncomfortable. Each shift lets blood back into the squashed skin.",
    student:
      "Skin capillaries close when external pressure exceeds their closing pressure. Normal sensation and spontaneous movement limit the duration of any one load, and reactive hyperaemia restores flow when it is released.",
    advanced: "Tolerance depends on both the size and the duration of the load: high pressure for a short time and low pressure for a long time can each cause injury. Shear distorts and kinks vessels, lowering the pressure needed to occlude them.",
  },
  keyPoints: [
    "Pressure, shear, friction and moisture damage skin over bony prominences in people who cannot move or feel.",
    "Non-blanching redness of intact skin is a category 1 ulcer, not a warning to watch.",
    "Prevention: risk assessment, skin inspection, repositioning, pressure-redistributing surfaces, nutrition and continence care.",
    "Category by depth: 1 non-blanching erythema, 2 partial thickness, 3 full-thickness skin loss, 4 bone, tendon or muscle exposed.",
    "Antibiotics are for spreading cellulitis, osteomyelitis or sepsis, not for colonised wounds.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Immobility, sensory loss, malnutrition, incontinence",
      why: {
        beginner: "A person who cannot move or cannot feel discomfort stays in one position. Thin, damp, poorly fed skin breaks down more easily.",
        student: "Reduced mobility and sensation remove the protective shift of position; malnutrition, moisture, older age, acute illness and poor perfusion lower tissue tolerance.",
      },
      claims: ["SK-PS-010"],
    },
    {
      id: "load",
      kind: "process",
      label: "Sustained pressure and shear over a bony prominence",
      from: [{ id: "risk", verb: "allow", type: "causes" }],
      why: {
        beginner: "Body weight presses the skin between the bone and the bed. Sliding down the bed drags the skin sideways as well.",
        student: "Soft tissue is compressed between bone and support surface; shear (for example sliding down a raised backrest) distorts deeper layers, and friction and moisture weaken the epidermis.",
      },
      claims: ["SK-PS-010"],
    },
    {
      id: "ischaemia",
      kind: "process",
      label: "Capillary occlusion and tissue ischaemia",
      from: [{ id: "load", verb: "closes small vessels, causing", type: "causes" }],
      predict: "The deepest tissue lies against the bone. Where would you expect the damage to be worst: the surface or the depth?",
      why: {
        beginner: "The squeezed vessels cannot deliver blood, so the tissue is starved of oxygen.",
        student: "Pressure above capillary closing pressure stops flow and lymphatic drainage. Muscle and fat near bone are damaged before skin, and reperfusion adds further injury.",
      },
      claims: ["SK-PS-010"],
    },
    {
      id: "erythema",
      kind: "sign",
      label: "Non-blanching erythema of intact skin",
      from: [{ id: "ischaemia", verb: "first shows as", type: "reveals" }],
      why: {
        beginner: "Normal redness fades when pressed and then returns. Redness that stays means the small vessels are already damaged.",
        student: "Category 1. In darker skin look for a change in colour compared with surrounding skin, warmth, firmness, oedema or pain.",
      },
      claims: ["SK-PS-010"],
    },
    {
      id: "necrosis",
      kind: "process",
      label: "Tissue necrosis and ulceration",
      from: [{ id: "ischaemia", verb: "if not relieved leads to", type: "causes" }],
      why: {
        beginner: "Starved tissue dies and the skin breaks open, sometimes down to the bone.",
        student: "Categories 2 to 4 by depth. Slough or eschar hides the true depth until it is removed.",
      },
      claims: ["SK-PS-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Pain at the pressure area",
      from: [{ id: "necrosis", verb: "is felt as", type: "causes" }],
      why: "Pressure ulcers are painful unless sensation is lost; pain may precede visible damage and needs regular assessment and analgesia.",
      claims: ["SK-PS-010"],
    },
    {
      id: "markers",
      kind: "lab",
      label: "Raised inflammatory markers, low albumin",
      from: [{ id: "necrosis", verb: "with infection or poor nutrition shows as", type: "reveals" }],
      why: {
        beginner: "Blood tests can show infection and how poorly nourished the person is.",
        student: "A raised white cell count and C-reactive protein (CRP) suggest infection; low albumin reflects illness and nutritional state and predicts poor healing.",
      },
      claims: ["SK-PS-010"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Cellulitis, osteomyelitis and sepsis",
      from: [{ id: "necrosis", verb: "opens the way to", type: "risk" }],
      why: {
        beginner: "Dead tissue and an open wound let bacteria in. Infection can spread to the bone or the blood.",
        student: "All open ulcers are colonised. Clinical infection shows as spreading erythema, increasing pain, pus, odour or systemic illness; exposed bone or a non-healing deep ulcer suggests osteomyelitis.",
      },
      claims: ["SK-PS-010"],
    },
  ],
  mindMap: [
    { label: "Sites", items: ["Sacrum", "Heels", "Greater trochanters", "Ischial tuberosities", "Elbows", "Occiput", "Under medical devices"] },
    { label: "Forces", items: ["Pressure", "Shear", "Friction", "Moisture"] },
    { label: "Risk", items: ["Immobility", "Sensory loss", "Malnutrition", "Incontinence", "Older age", "Acute illness", "Previous ulcer"] },
    { label: "Categories", items: ["1 non-blanching erythema", "2 partial thickness", "3 full-thickness skin loss", "4 bone, tendon or muscle exposed", "Unstageable", "Deep tissue injury"] },
    { label: "Prevention", items: ["Risk tool", "Skin inspection", "Repositioning", "Pressure-redistributing surface", "Nutrition", "Continence care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pain or soreness over a pressure area", node: "pain", presents: ["pain-management-acute-and-chronic"] },
      { text: "Reduced mobility: bed-bound or chair-bound", node: "risk", presents: ["immobility"] },
      { text: "No symptoms where sensation is lost (spinal cord injury, neuropathy)", node: "risk" },
    ],
    signs: [
      { text: "Non-blanching redness over a bony prominence", node: "erythema", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Blister, shallow ulcer or deep cavity with slough or eschar", node: "necrosis", presents: ["skin-ulcer-s"] },
      { text: "Spreading redness, pus, odour or fever", node: "infection", presents: ["fever"] },
    ],
    labs: [
      { text: "Raised white cell count and CRP when infected", node: "markers" },
      { text: "Low albumin", node: "markers" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Risk assessment and full skin inspection",
        shows: {
          beginner: "Who is at risk, and whether any skin is already damaged.",
          student: "A validated tool (for example Waterlow or Braden) with clinical judgement, on admission and when the condition changes. Press on red areas to test blanching and check all pressure sites, including under devices.",
        },
        node: "risk",
        claims: ["SK-PS-001"],
      },
      { test: "Document category, site, size and wound bed", shows: "A measured baseline, ideally with a photograph, against which healing or deterioration is judged.", node: "necrosis", claims: ["SK-PS-001"] },
    ],
    confirmatory: [
      { test: "FBC, CRP, albumin, glucose; nutritional screening", shows: "Infection, and reversible barriers to healing such as malnutrition, anaemia and diabetes.", node: "markers", claims: ["SK-PS-001", "SK-PS-020"] },
      { test: "Wound swab or tissue sample only when infection is clinically suspected", shows: "Swabs of an uninfected ulcer grow colonising organisms and do not guide treatment; in clinical infection culture guides the antibiotic.", node: "infection", claims: ["SK-PS-001", "SK-PS-020"] },
    ],
    definitive: [
      { test: "MRI, with bone biopsy where needed, for suspected osteomyelitis", shows: "Bone infection beneath a deep or non-healing ulcer; blood cultures if septic.", node: "infection", claims: ["SK-PS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Take the pressure off: reposition at least every 6 hours if at risk and every 4 hours if at high risk, keep heels off the bed, avoid dragging the skin", claims: ["SK-PS-001"] },
      { action: "Sepsis or spreading cellulitis: cultures, intravenous antibiotics and urgent surgical review", claims: ["SK-PS-020"] },
    ],
    firstLine: [
      { action: "Pressure-redistributing support surface (high-specification foam mattress and cushion; dynamic surface if this is not enough)", claims: ["SK-PS-001"] },
      { action: "Skin care: keep clean and dry, manage incontinence, barrier preparations for moisture damage", claims: ["SK-PS-001"] },
      { action: "Nutrition and hydration: dietitian assessment and supplements where intake is deficient", claims: ["SK-PS-001"] },
      { action: "Regular pain assessment and analgesia", claims: ["SK-PS-020"] },
    ],
    definitive: [
      { action: "Wound care: dressings that keep a moist wound environment; debridement of dead tissue (autolytic with dressings, or sharp by a trained clinician)", claims: ["SK-PS-001"] },
      { action: "Systemic antibiotics only for clinical infection (cellulitis, osteomyelitis, sepsis), not for colonisation", claims: ["SK-PS-001"] },
    ],
    escalation: [
      { action: "Tissue viability team for category 3 or 4 or deteriorating ulcers; negative pressure therapy only to reduce dressing changes, for example with heavy exudate or surgical debridement and flap closure in selected people", claims: ["SK-PS-001", "SK-PS-020"] },
      { action: "Report and review hospital-acquired or severe ulcers as a patient safety incident; consider safeguarding if neglect is possible", claims: ["SK-PS-020"] },
    ],
  },
  reasoning: [
    { answer: "Sensation and spontaneous movement limit how long any area of skin is loaded, so blood flow is restored before damage occurs." },
    { answer: "Someone who cannot move or feel stays on one area; pressure and shear close the vessels over a bony prominence." },
    { answer: "Ischaemia injures deep tissue first, then the skin dies and ulcerates; the wound can become infected down to bone." },
    { answer: "Non-blanching redness, then a blister or ulcer over the sacrum, heel or hip in an immobile, unwell or older person, often painful." },
    { answer: "Moisture-associated skin damage, arterial or diabetic foot ulcer (especially the heel), venous ulcer, cellulitis, skin malignancy, pyoderma gangrenosum." },
    { answer: "Spreading cellulitis, sepsis, exposed bone or suspected osteomyelitis, and rapid deterioration." },
    { answer: "Remove the cause (pressure), support healing (nutrition, moist wound care, debridement) and treat infection only when it is clinically present." },
    { answer: "Infection, exposed bone or failure to heal brings in tissue viability, imaging and surgery; end-of-life care may shift the aim to comfort." },
  ],
  twist: {
    change: "The same redness is found in the natal cleft and groin folds, is diffuse rather than over the bone, and the skin is wet and macerated.",
    consequence: "This pattern suggests moisture-associated skin damage from incontinence rather than a pressure ulcer. Continence care and barrier products are the main treatment, although the two often coexist and pressure relief still matters.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how lying still on a hospital bed for several hours can produce an ulcer over the sacrum.",
      prompt: "Follow the force from the mattress to the tissue.",
      keyPoints: ["Tissue compressed between bone and surface", "Pressure exceeds capillary closing pressure", "Shear distorts vessels", "Ischaemia, deep tissue first, then necrosis"],
      model: "Body weight compresses soft tissue between the sacrum and the mattress. When the pressure exceeds capillary closing pressure, flow stops; shear from sliding down the bed kinks vessels further. Without movement to relieve it, ischaemia persists, deep tissue dies first, and the overlying skin then breaks down.",
      rule: "Pressure times time, over bone.",
    },
    q2: {
      kind: "recognition",
      stem: "A bed-bound man has a 2 cm area of intact red skin over his heel. The redness is unchanged when you press on it.",
      prompt: "What is this, and what category?",
      keyPoints: ["Intact skin", "Redness does not blanch", "Over a bony prominence", "Category 1 pressure ulcer"],
      model: "A category 1 pressure ulcer: non-blanching erythema of intact skin. It is established damage and needs pressure relief now.",
      answerLabel: "Category 1 pressure ulcer",
      rule: "Does not blanch: already an ulcer.",
    },
    q3: {
      kind: "management",
      stem: "A 79-year-old woman recovering from a stroke has a new category 2 sacral ulcer. She is afebrile and the surrounding skin is not inflamed.",
      lead: "What is the most important next step?",
      options: [
        { text: "Regular repositioning and a pressure-redistributing mattress", why: "Correct. Removing the cause is the basis of treatment." },
        { text: "Oral flucloxacillin", why: "There is no clinical infection; antibiotics do not heal a colonised ulcer.", errorType: "application" },
        { text: "Routine wound swab", why: "Swabs of uninfected ulcers grow colonisers and do not change management.", errorType: "knowledge" },
        { text: "Urgent surgical flap closure", why: "Reserved for selected deep ulcers after optimisation.", errorType: "sequencing" },
        { text: "Leave the wound open to the air to dry", why: "A moist wound environment supports healing.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Pressure relief first, then wound care, nutrition and continence care. Antibiotics are for clinical infection only.",
      rule: "Take the pressure off first.",
    },
    q4: {
      kind: "discrimination",
      stem: "An ulcer over the greater trochanter has full-thickness skin loss. Subcutaneous fat is visible in the base; no bone, tendon or muscle can be seen or felt.",
      lead: "Which category is it?",
      options: [
        { text: "Category 3", why: "Correct. Full-thickness skin loss without exposed bone, tendon or muscle." },
        { text: "Category 1", why: "Category 1 is intact skin with non-blanching erythema.", errorType: "knowledge" },
        { text: "Category 2", why: "Category 2 is partial-thickness loss: a shallow ulcer or blister.", errorType: "discrimination" },
        { text: "Category 4", why: "Category 4 has exposed bone, tendon or muscle.", errorType: "threshold" },
        { text: "Cannot be categorised", why: "That applies when slough or eschar hides the base.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Depth defines the category: fat visible is 3; bone, tendon or muscle exposed is 4.",
      rule: "Fat is 3, bone is 4.",
    },
    q5: {
      kind: "investigation",
      stem: "A man with paraplegia has a category 4 ischial ulcer that has not healed in four months despite good pressure relief. Bone is palpable in the base and his CRP is persistently raised.",
      lead: "Which investigation is most useful?",
      options: [
        { text: "MRI of the pelvis", why: "Correct. Suspected osteomyelitis beneath a deep, non-healing ulcer." },
        { text: "Superficial wound swab", why: "Reflects surface colonisers, not bone infection.", errorType: "application" },
        { text: "Ankle-brachial pressure index", why: "Assesses leg arterial supply, not relevant to an ischial ulcer.", errorType: "discrimination" },
        { text: "Serum albumin alone", why: "Shows nutritional state but not the cause of non-healing here.", errorType: "reading" },
        { text: "No investigation; continue dressings", why: "Exposed bone and failure to heal need assessment for osteomyelitis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Exposed or palpable bone, a non-healing deep ulcer and raised inflammatory markers suggest osteomyelitis; MRI and bone sampling guide treatment.",
      rule: "Bone in the base: think osteomyelitis.",
    },
  },
  levels: {
    "Immobility, sensory loss, malnutrition, incontinence": { beginner: "Cannot move or feel; thin, damp skin" },
    "Sustained pressure and shear over a bony prominence": { beginner: "Skin squashed against a bone for too long" },
    "Capillary occlusion and tissue ischaemia": { beginner: "Blood cannot reach the skin" },
    "Non-blanching erythema of intact skin": { beginner: "Redness that stays when pressed" },
    "Tissue necrosis and ulceration": { beginner: "Tissue dies and the skin breaks open" },
    "Pain at the pressure area": { beginner: "The area is sore" },
    "Raised inflammatory markers, low albumin": { beginner: "Bloods show infection or poor nutrition" },
    "Cellulitis, osteomyelitis and sepsis": { beginner: "Infection of skin, bone or blood" },
  },
  enquiry: {
    opening: "Pressure ulcers are counted as avoidable harm, yet some appear despite careful nursing.",
    questions: [
      {
        question: "Are all pressure ulcers preventable?",
        status: "debated",
        answer: {
          beginner: "Most can be prevented by moving people and protecting their skin. In people who are very ill or dying, the skin may fail even with good care.",
          student: "Prevention bundles reduce incidence, which shows many ulcers are avoidable. Some occur despite documented best care, particularly in critical illness, at the end of life or when repositioning is unsafe or declined.",
          advanced: "The concept of skin failure, in which hypoperfusion and multi-organ dysfunction cause skin breakdown that pressure relief cannot prevent, is used clinically but lacks agreed diagnostic criteria, so it is hard to separate from pressure injury in audit.",
        },
        discriminate: "Does the damage lie over a loaded bony prominence and improve with offloading, or does it arise at unloaded sites alongside failing circulation?",
        limits: "Definitions of avoidable differ between organisations, and reporting depends on how carefully skin is inspected.",
        claims: ["SK-PS-010"],
      },
    ],
  },
  sources: [S.cg179, S.ukGuidance, S.textbook],
  claims: [
    { id: "SK-PS-010", text: "Pressure, shear, friction and moisture; capillary closing pressure and deep-first ischaemic injury; risk factors; the four depth categories with unstageable and deep tissue injury; pain; colonisation versus infection and osteomyelitis; the idea of skin failure. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SK-PS-001", text: "NICE CG179: document pressure ulcer risk on admission or with risk factors, supported by a validated scale (Braden, Waterlow or Norton), reassessed when clinical status changes; skin assessment for those at high risk, checking whether erythema blanches. Reposition at least every 6 hours if at risk and every 4 hours if at high risk; no skin massage; heel offloading; high-specification foam mattress on admission to hospital and for high risk; barrier preparations for moisture damage. For an ulcer: document surface area and category with a validated tool; dietitian assessment, with supplements only for nutritional deficiency; high-specification foam mattress, dynamic surface if not enough; debridement when assessed as needed; moist-healing dressings for category 2 to 4, no gauze; systemic antibiotics only for clinical infection, never on a positive culture alone; no routine topical antiseptics; negative pressure therapy only to reduce dressing changes.", source: "nice-cg179", locator: "Recommendations 1.1.2 to 1.1.13, 1.1.15, 1.1.18, 1.4.1, 1.4.3 to 1.4.5, 1.4.7, 1.4.9, 1.4.13, 1.4.15, 1.4.16, 1.4.18, 1.4.20 to 1.4.22, 1.4.24, 1.4.25", review: "unreviewed" },
    { id: "SK-PS-020", text: "Blood tests (FBC, CRP, albumin, glucose); MRI and bone biopsy for osteomyelitis; sepsis management; pain assessment; surgical reconstruction; incident reporting and safeguarding. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
