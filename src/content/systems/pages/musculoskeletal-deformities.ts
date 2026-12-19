import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Musculoskeletal deformities: how normal alignment is produced and maintained, and how to separate physiological
 * variants in children from developmental, metabolic, neuromuscular, inflammatory and post-traumatic deformity.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and
 * have not yet been checked against UK guidance.
 */
export const musculoskeletalDeformities: TopicPage = {
  slug: "musculoskeletal-deformities",
  vignette: {
    text:
      "A 2-year-old girl is brought in because her legs have become more bowed over the last six months. She was breastfed for a long time, has darker skin and rarely goes outside. She was late to walk, waddles and is shorter than her siblings were at her age. Her wrists look broad and there are bumps along the front of her chest.",
    question: "What is causing the bowing, and which tests come first?",
    reveal:
      "Nutritional rickets from vitamin D deficiency. Without enough vitamin D, calcium and phosphate are not absorbed well enough to mineralise the growing skeleton; the growth plates widen and soft bones bend under weight. Physiological bowing is symmetrical, improves with age and is not associated with short stature, widened wrists or a rachitic rosary. First tests: bone profile (calcium, phosphate, alkaline phosphatase), vitamin D, parathyroid hormone and a wrist or knee radiograph showing cupping and fraying of the metaphyses. Treatment is vitamin D and calcium, and siblings may need checking too.",
  },
  summary: {
    beginner:
      "A deformity is a body part that is bent, twisted or the wrong shape. In young children many 'deformities', such as bow legs, knock knees and flat feet, are normal stages of growing up and sort themselves out. Others come from a problem from birth, soft bones, weak or tight muscles, joint disease or a badly healed break. Warning signs are one side only, pain, getting worse, or a child who is small or unwell.",
    student:
      "Classify deformity as physiological (genu varum in toddlers, genu valgum in early childhood, flexible flat feet, in-toeing), congenital or developmental (developmental dysplasia of the hip (DDH), talipes equinovarus, adolescent idiopathic scoliosis, slipped capital femoral epiphysis), metabolic (rickets, osteomalacia, Paget's disease, osteoporotic kyphosis), neuromuscular (cerebral palsy, muscular dystrophies, neural tube defects), inflammatory and degenerative (rheumatoid hand deformities, varus osteoarthritic knees, hallux valgus) and post-traumatic (malunion, growth plate arrest). Red flags: asymmetry, pain, rapid progression, short stature or systemic illness, neurological signs and deformity outside the expected age range. Examination: alignment standing and walking, leg length, spine with the forward bend test, joint range, neurology, and growth charts.",
    advanced:
      "Alignment in children changes predictably with age, so the same angle may be normal at one age and abnormal at another; serial measurement matters more than one reading. Scoliosis with pain, a left thoracic curve or neurological signs suggests an underlying cause such as a syrinx or tumour rather than idiopathic scoliosis. Growth plate injury can arrest growth on one side, producing progressive angular deformity years after a fracture.",
  },
  normal: {
    beginner: "Bones grow longer from growth plates near their ends, and muscles and ligaments balance the forces on them so the skeleton grows straight.",
    student:
      "Endochondral ossification at the physes lengthens bones and requires adequate calcium, phosphate and vitamin D. Bone remodels along lines of load. Balanced muscle forces and intact ligaments maintain joint alignment; children's lower limb alignment moves from varus in infancy to valgus and then towards neutral.",
    advanced: "Asymmetric loading or asymmetric physeal growth alters growth (the Hueter-Volkmann principle: compression slows physeal growth), so a deformity can drive its own progression in a growing child.",
  },
  keyPoints: [
    "Symmetrical toddler bowing and early-childhood knock knees are usually physiological.",
    "Asymmetry, pain, progression, short stature or neurological signs: investigate.",
    "Bowing with widened wrists and a rachitic rosary: rickets; check bone profile and vitamin D.",
    "Scoliosis with pain or neurology is not idiopathic until proven otherwise.",
    "Screen newborns for DDH and talipes; late diagnosis worsens outcome.",
  ],
  mechanism: [
    {
      id: "align",
      kind: "trigger",
      label: "Growth plates, bone mineral and balanced muscle forces keep the skeleton aligned",
      why: {
        beginner: "Bones grow straight when they are well mineralised and pulled evenly by muscles.",
        student: "Physeal growth, mineralisation, remodelling along load lines and balanced muscle and ligament forces determine shape and alignment.",
      },
      claims: ["MSP-DEF-010"],
    },
    {
      id: "devel",
      kind: "process",
      label: "Developmental or congenital malformation (DDH, talipes, idiopathic scoliosis)",
      from: [{ id: "align", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "A joint or the spine forms or grows in the wrong shape.",
        student: "DDH: shallow acetabulum or lax capsule lets the femoral head sublux; risk with breech presentation and family history. Talipes: fixed equinovarus foot. Adolescent idiopathic scoliosis: three-dimensional rotational curve during growth.",
      },
      claims: ["MSP-DEF-010"],
    },
    {
      id: "metab",
      kind: "process",
      label: "Poorly mineralised or weakened bone bends or collapses (rickets, Paget's, osteoporosis)",
      from: [{ id: "align", verb: "is disturbed when", type: "causes" }],
      predict: "Why does rickets cause bowing of the legs only after a child starts to stand?",
      why: {
        beginner: "Soft or weak bones bend under body weight or collapse.",
        student: "Vitamin D deficiency or phosphate wasting leaves osteoid unmineralised; the physis widens and long bones bow under load. Paget's disease enlarges and bows bones; osteoporotic vertebral fractures cause kyphosis and height loss.",
      },
      claims: ["MSP-DEF-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Muscle imbalance or weakness pulls joints out of line (neuromuscular deformity)",
      from: [{ id: "align", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "Weak or tight muscles pull bones and joints into the wrong position.",
        student: "Spasticity in cerebral palsy causes contractures and hip migration; weakness in muscular dystrophy and spinal muscular atrophy causes scoliosis; neural tube defects cause foot deformity; pes cavus can signal a hereditary neuropathy.",
      },
      claims: ["MSP-DEF-010"],
    },
    {
      id: "joint",
      kind: "process",
      label: "Joint destruction, malunion or growth plate injury distorts alignment",
      from: [{ id: "align", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "Damaged joints or badly healed breaks leave the limb crooked.",
        student: "Rheumatoid arthritis causes ulnar deviation, swan neck and boutonniere deformities; osteoarthritis causes varus knees and hallux valgus; fractures may heal in malalignment; physeal injury causes angular deformity or limb length discrepancy.",
      },
      claims: ["MSP-DEF-010"],
    },
    {
      id: "asym",
      kind: "sign",
      label: "Asymmetric, progressive or fixed deformity with abnormal gait",
      from: [
        { id: "devel", verb: "is seen as", type: "reveals" },
        { id: "neuro", verb: "is seen as", type: "reveals" },
      ],
      why: "Unequal leg length or skin creases, limited hip abduction, a rib hump on forward bending, a fixed foot deformity, or deformity outside the age-expected range or on one side only; contrast with symmetrical, flexible, painless physiological variants.",
      claims: ["MSP-DEF-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Pain, limp or loss of function",
      from: [
        { id: "joint", verb: "causes", type: "causes" },
        { id: "metab", verb: "causes", type: "causes" },
      ],
      why: {
        beginner: "A painful deformity, or one that stops someone walking or using a hand normally, needs checking.",
        student: "Physiological variants are painless. Pain suggests an underlying process (slipped capital femoral epiphysis, tumour, infection, inflammatory arthritis, metabolic bone disease).",
      },
      claims: ["MSP-DEF-010"],
    },
    {
      id: "xr",
      kind: "lab",
      label: "Radiographs and bone profile define the cause",
      from: [
        { id: "metab", verb: "is shown by", type: "reveals" },
        { id: "devel", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "X-rays and blood tests show soft bones, a dislocated hip or a curved spine.",
        student: "Rickets: cupped, frayed, widened metaphyses with low phosphate, high ALP and low vitamin D. Hip ultrasound in infants for DDH; standing spine radiographs measure the scoliosis curve; MRI if the curve is atypical.",
      },
      claims: ["MSP-DEF-020"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Early arthritis, restrictive lung disease or neurological compromise",
      from: [
        { id: "devel", verb: "can lead to", type: "risk" },
        { id: "neuro", verb: "can lead to", type: "risk" },
      ],
      why: "Untreated DDH and malalignment cause early osteoarthritis; severe scoliosis restricts the chest and can cause respiratory failure; kyphosis or vertebral collapse can compress the spinal cord; fixed contractures cause pressure sores and loss of independence.",
      claims: ["MSP-DEF-010"],
    },
  ],
  mindMap: [
    { label: "Physiological in children", items: ["Toddler bow legs", "Knock knees in early childhood", "Flexible flat feet", "In-toeing"] },
    { label: "Developmental and congenital", items: ["Developmental dysplasia of the hip", "Talipes equinovarus", "Adolescent idiopathic scoliosis", "Slipped capital femoral epiphysis", "Skeletal dysplasias"] },
    { label: "Metabolic", items: ["Rickets", "Osteomalacia", "Paget's disease", "Osteoporotic kyphosis", "Osteogenesis imperfecta"] },
    { label: "Neuromuscular", items: ["Cerebral palsy", "Muscular dystrophy", "Spina bifida", "Hereditary neuropathy (pes cavus)"] },
    { label: "Joint and trauma", items: ["Rheumatoid hand deformities", "Osteoarthritic varus knee", "Hallux valgus", "Fracture malunion", "Growth plate arrest"] },
    { label: "Red flags", items: ["Asymmetry", "Pain", "Rapid progression", "Short stature", "Neurological signs", "Outside expected age"] },
    { label: "Key tests", items: ["Growth chart", "Bone profile, vitamin D, PTH", "Plain radiographs", "Hip ultrasound in infants", "Standing spine radiographs", "MRI spine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Parents notice bow legs, knock knees or flat feet in a well child", node: "align", presents: ["worried-parent"] },
      { text: "Limp or waddling gait", node: "asym", presents: ["limping-child", "abnormal-gait"] },
      { text: "Painful deformity or pain at night", node: "pain", presents: ["bone-pain", "back-pain"] },
      { text: "Delayed walking, short stature or poor growth", node: "metab", presents: ["abnormal-development-developmental-delay", "faltering-growth-failure-to-thrive-presentation"] },
      { text: "Uneven shoulders or waist noticed in a teenager", node: "devel" },
      { text: "Height loss and stooping in an older adult", node: "metab" },
    ],
    signs: [
      { text: "Rib hump on forward bending", node: "asym" },
      { text: "Limited hip abduction, unequal leg length or asymmetric skin creases", node: "asym" },
      { text: "Widened wrists, rachitic rosary, frontal bossing", node: "metab" },
      { text: "Spasticity, contractures, weakness or a high-arched foot", node: "neuro", presents: ["limb-weakness"] },
      { text: "Ulnar deviation, swan neck or boutonniere fingers", node: "joint", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
    ],
    labs: [
      { text: "Low phosphate, high ALP, low vitamin D, high PTH", node: "xr", claims: ["MSP-DEF-020"] },
      { text: "Metaphyseal cupping and fraying on radiograph", node: "xr", claims: ["MSP-DEF-020"] },
      { text: "Shallow acetabulum on infant hip ultrasound", node: "xr", claims: ["MSP-DEF-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, growth chart, examination of gait, alignment, spine (forward bend), joints and neurology",
        shows: {
          beginner: "Shows whether the shape is a normal stage of growing or a sign of a problem.",
          student: "Symmetrical, painless, flexible deformity within the age-expected range in a well, normally growing child needs reassurance and review only.",
        },
        node: "asym",
        claims: ["MSP-DEF-020"],
      },
      { test: "Bone profile (calcium, phosphate, ALP), vitamin D and PTH when rickets or metabolic bone disease is suspected", shows: "Pattern of mineralisation disorder.", node: "xr", claims: ["MSP-DEF-020"] },
    ],
    confirmatory: [
      { test: "Plain radiographs of the deformed part; standing whole-spine radiographs for scoliosis", shows: "Rickets, dysplasia, malunion, curve size.", node: "xr", claims: ["MSP-DEF-020"] },
      { test: "Hip ultrasound in young infants with clinical or risk-factor concern for DDH", shows: "Acetabular shape and hip stability.", node: "devel", claims: ["MSP-DEF-020"] },
    ],
    definitive: [
      { test: "MRI of the spine for atypical or painful scoliosis or neurological signs; genetic or neuromuscular work-up where indicated", shows: "Syrinx, tumour or tethered cord; underlying syndrome.", node: "neuro", claims: ["MSP-DEF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Neurological deficit with spinal deformity, or a painful deformity with systemic illness: urgent same-day specialist assessment", claims: ["MSP-DEF-001", "MSP-DEF-020"] },
      { action: "Physiological variants: explain the natural history, reassure and arrange review if it worsens or becomes asymmetric", claims: ["MSP-DEF-020"] },
    ],
    firstLine: [
      { action: "Rickets: vitamin D and calcium replacement with monitoring; dietary and sunlight advice; check family members", claims: ["MSP-DEF-002", "MSP-DEF-020"] },
      { action: "DDH in infancy: harness treatment under specialist care; talipes: serial casting (Ponseti method)", claims: ["MSP-DEF-020"] },
    ],
    definitive: [
      { action: "Scoliosis: observation, bracing in the growing child or spinal fusion according to curve size and growth remaining", claims: ["MSP-DEF-020"] },
      { action: "Neuromuscular deformity: physiotherapy, orthoses, spasticity management and surgery within a multidisciplinary team; adult joint deformity: treat the underlying disease, surgery for function", claims: ["MSP-DEF-020"] },
    ],
    escalation: [
      { action: "Paediatric orthopaedics for DDH, talipes, scoliosis and slipped capital femoral epiphysis; paediatric endocrinology for refractory rickets; spinal surgery for neurological compromise", claims: ["MSP-DEF-020"] },
    ],
  },
  reasoning: [
    { answer: "Growth plates, mineralised bone and balanced muscle and ligament forces produce straight, well-shaped bones and joints." },
    { answer: "Abnormal development, poor mineralisation, muscle imbalance, joint destruction or injury distorts shape." },
    { answer: "Altered loading, pain, limp, early arthritis, chest restriction or neurological compromise." },
    { answer: "Age, symmetry, progression, pain, growth, neurology, family history and nutrition." },
    { answer: "Common: physiological variants, hallux valgus, osteoarthritic varus knee. Important not to miss: DDH, rickets, slipped capital femoral epiphysis, scoliosis with an underlying cause, neuromuscular disease." },
    { answer: "Asymmetry, pain, rapid progression, short stature, neurological signs, deformity outside the age-expected range." },
    { answer: "Reassure physiological variants; treat the cause of pathological deformity; correct mechanically with casting, bracing or surgery." },
    { answer: "Biochemistry changes the plan to vitamin D; neurology or pain changes it to urgent imaging and specialist referral." },
  ],
  twist: {
    change: "The child is a well 18-month-old with symmetrical, mild bowing, normal height, normal wrists and no family concerns about diet.",
    consequence: "This is likely physiological genu varum: reassure, explain it usually straightens as the child grows, and review if it becomes asymmetric, painful or worsens.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how vitamin D deficiency causes bowed legs in a young child.",
      prompt: "What does vitamin D do for calcium and phosphate?",
      keyPoints: ["Vitamin D increases gut absorption of calcium and phosphate", "Deficiency limits mineral supply", "Osteoid and growth plate cartilage are not mineralised", "Soft bone bends under weight", "Bowing appears once the child stands"],
      model: "Vitamin D increases intestinal calcium and phosphate absorption. In deficiency, osteoid and growth plate cartilage are not mineralised, so the metaphyses widen and the long bones stay soft. Once the child bears weight, the bones bend into bowing.",
      rule: "No mineral, soft bone, bends under load.",
    },
    q2: {
      kind: "recognition",
      stem: "A 13-year-old girl with scoliosis has night back pain and, on examination, brisk reflexes in her legs and an absent abdominal reflex on one side.",
      prompt: "Why is this not simple idiopathic scoliosis, and what is needed?",
      keyPoints: ["Pain is atypical", "Neurological signs present", "Suggests an intraspinal cause", "Syrinx, tumour or tethered cord", "MRI and urgent specialist referral"],
      model: "Painful scoliosis with neurological signs suggests an underlying cause such as a syrinx or spinal tumour. She needs an MRI of the whole spine and urgent spinal specialist referral.",
      answerLabel: "Secondary scoliosis with neurological signs",
      rule: "Painful curve plus neurology: MRI.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 4-year-old boy has knock knees. They are symmetrical, painless and he runs well. Height is on the 50th centile.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Physiological genu valgum", why: "Correct. Symmetrical, painless knock knees in a well, normally growing young child." },
        { text: "Rickets", why: "Would usually come with poor growth, widened wrists and other signs.", errorType: "discrimination" },
        { text: "Growth plate arrest after injury", why: "Usually one-sided after a fracture.", errorType: "discrimination" },
        { text: "Skeletal dysplasia", why: "Would usually cause short stature.", errorType: "reading" },
        { text: "Juvenile idiopathic arthritis", why: "Would cause joint swelling, stiffness or pain.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Knock knees are a normal stage in early childhood when symmetrical, painless and with normal growth.",
      rule: "Symmetrical, painless, growing well: physiological.",
    },
    q4: {
      kind: "investigation",
      stem: "A 6-week-old baby born by breech delivery has a normal hip examination. Her mother had hip dysplasia as a child.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "Hip ultrasound", why: "Correct. Risk factors warrant imaging; ultrasound shows the cartilaginous infant hip." },
        { text: "Pelvic radiograph now", why: "The femoral head is not yet ossified, so radiographs are less useful in early infancy.", errorType: "knowledge" },
        { text: "No investigation because examination is normal", why: "Risk factors justify imaging even with a normal examination.", errorType: "threshold" },
        { text: "MRI of the hips", why: "Not a first-line screening test.", errorType: "application" },
        { text: "Bone profile", why: "DDH is not a metabolic problem.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Breech presentation and family history are risk factors for DDH; ultrasound is the imaging of choice in young infants.",
      rule: "Young infant hip: ultrasound.",
    },
    q5: {
      kind: "management",
      stem: "A 2-year-old with bowed legs has low phosphate, high ALP, low vitamin D and metaphyseal cupping on radiograph.",
      lead: "What is the most appropriate first management?",
      options: [
        { text: "Vitamin D and calcium replacement with monitoring", why: "Correct. Treats nutritional rickets; most bowing improves." },
        { text: "Surgical osteotomy", why: "Only for deformity persisting after the metabolic cause is treated.", errorType: "sequencing" },
        { text: "Leg braces", why: "Do not correct the mineral deficiency.", errorType: "mechanism" },
        { text: "Reassurance only", why: "Pathological rickets needs treatment.", errorType: "threshold" },
        { text: "Bisphosphonates", why: "Not a treatment for rickets.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Nutritional rickets is treated with vitamin D and calcium; surgery is reserved for persistent deformity.",
      rule: "Rickets: replace, then reassess.",
    },
  },
  levels: {
    "Growth plates, bone mineral and balanced muscle forces keep the skeleton aligned": { beginner: "How bones grow straight" },
    "Developmental or congenital malformation (DDH, talipes, idiopathic scoliosis)": { beginner: "A joint or spine grows the wrong shape" },
    "Poorly mineralised or weakened bone bends or collapses (rickets, Paget's, osteoporosis)": { beginner: "Soft or weak bones bend" },
    "Muscle imbalance or weakness pulls joints out of line (neuromuscular deformity)": { beginner: "Weak or tight muscles pull bones" },
    "Joint destruction, malunion or growth plate injury distorts alignment": { beginner: "Damaged joints or badly healed breaks" },
    "Asymmetric, progressive or fixed deformity with abnormal gait": { beginner: "One-sided, worsening or stiff deformity" },
    "Pain, limp or loss of function": { beginner: "Pain or a limp" },
    "Radiographs and bone profile define the cause": { beginner: "X-rays and blood tests find the cause" },
    "Early arthritis, restrictive lung disease or neurological compromise": { beginner: "Later joint, lung or nerve problems" },
  },
  enquiry: {
    opening: "Most teenagers with idiopathic scoliosis are otherwise healthy, and why their spine begins to twist during growth is still not known.",
    questions: [
      {
        question: "What causes adolescent idiopathic scoliosis?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows exactly. It runs in families, so genes play a part, and the curve tends to grow fastest during growth spurts.",
          student: "Familial clustering and genetic association studies point to a genetic contribution, and progression is linked to remaining growth. Proposed contributors include asymmetric growth, connective tissue properties and neuromuscular control.",
          advanced: "Once a curve begins, asymmetric loading of the growth plates can drive progression, but whether the initial trigger is skeletal, neuromuscular or hormonal remains unresolved.",
        },
        discriminate: "Do children who later develop scoliosis show measurable asymmetry in growth or neuromuscular control before any curve appears?",
        limits: "Prospective studies starting before curve onset are rare.",
        claims: ["MSP-DEF-010"],
      },
    ],
  },
  sources: [S.ph56, S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSP-DEF-010", text: "Growth plate biology, mineralisation and muscle balance in alignment; physiological variants in childhood; DDH, talipes and idiopathic scoliosis; rickets, Paget's disease and osteoporotic kyphosis; neuromuscular deformity; rheumatoid, osteoarthritic and post-traumatic deformity; growth plate arrest; early arthritis, restrictive lung disease and cord compression; uncertain causes of idiopathic scoliosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSP-DEF-001", text: "NICE NG127 (children): refer immediately to the emergency department a child with abnormal neck posture after recent head or neck trauma, with cervical spine immobilisation; without trauma, check for painful cervical lymphadenopathy; refer for neurological assessment a child who develops abnormal limb posture with no apparent musculoskeletal cause; abnormal head tilt can be a sign of a posterior fossa tumour.", source: "nice-ng127", locator: "Recommendations 1.26.1 to 1.26.4", review: "unreviewed" },
    { id: "MSP-DEF-002", text: "NICE PH56: groups at risk who should take a daily supplement providing the reference nutrient intake are infants and children under 4, pregnant and breastfeeding women (particularly teenagers and young women), people over 65, people with low or no sun exposure (covering the skin, housebound or confined indoors) and people with dark skin (for example of African, African-Caribbean or South Asian family origin). Sunlight in the UK only makes vitamin D from about April to October. Do not routinely test vitamin D status unless there are symptoms of deficiency, a particularly high risk, or a clinical reason such as osteomalacia or a fall.", source: "nice-ph56", locator: "Recommendations 1, 3 and 7", review: "unreviewed" },
    { id: "MSP-DEF-020", text: "Examination including growth chart and forward bend test; bone profile, vitamin D and PTH; radiographs and standing spine films; infant hip ultrasound; spinal MRI for atypical scoliosis; urgent referral for neurological deficit; reassurance for physiological variants; vitamin D and calcium for rickets; harness for DDH; Ponseti casting for talipes; observation, bracing or fusion for scoliosis; multidisciplinary neuromuscular care; specialist referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
