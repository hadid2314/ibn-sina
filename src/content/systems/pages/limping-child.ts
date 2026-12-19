import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Limping child: how pain, structural change or weakness produce a limp, and how age, fever and the examination
 * separate septic arthritis and osteomyelitis from transient synovitis, Perthes disease, slipped upper femoral
 * epiphysis, fractures (including non-accidental injury) and malignancy. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const limpingChild: TopicPage = {
  slug: "limping-child",
  vignette: {
    text:
      "A 3-year-old girl has refused to stand or walk since this morning and cries when her nappy is changed. She has had a fever since yesterday, temperature 39.1 °C, heart rate 150 per minute. She lies with her right hip flexed and turned outwards and screams when it is moved even slightly. There was no injury.",
    question: "What is the most likely cause, and what must happen next?",
    reveal:
      "Septic arthritis of the right hip until proven otherwise: a febrile child who will not bear weight and will not allow any movement of the joint. Bacteria in the joint cause a tense, inflamed effusion, which the child splints by holding the hip flexed and externally rotated. She needs blood cultures, full blood count, C-reactive protein (CRP) and erythrocyte sedimentation rate (ESR), an urgent hip ultrasound for an effusion, and same-day orthopaedic review for joint aspiration and washout, with intravenous antibiotics once cultures are taken. Delay can destroy the joint and the growth plate.",
  },
  summary: {
    beginner:
      "A limp is a change in the way a child walks, usually because something hurts, a bone or joint has a structural problem, or the muscles or nerves are weak. Most limps are minor, such as a bruise or a short-lived irritation of the hip after a cold. A few are serious: infection in a joint or bone, a broken bone that someone has not explained, or rarely a cancer such as leukaemia. A fever, refusing to walk, night pain or a child who looks unwell need same-day assessment.",
    student:
      "Causes vary with age. Any age: trauma (including toddler's fracture and non-accidental injury), septic arthritis, osteomyelitis, malignancy (acute lymphoblastic leukaemia, bone tumours) and juvenile idiopathic arthritis (JIA). Under 4: developmental dysplasia of the hip (DDH) and toddler's fracture. About 3 to 10: transient synovitis (the commonest cause of an acute painful limp) and Perthes disease. About 10 to 15: slipped upper femoral epiphysis (SUFE). Fever, refusal to bear weight, a child under 3, night pain, systemic symptoms or an unexplained injury are red flags. Septic arthritis is separated from transient synovitis by fever, inability to bear weight and raised inflammatory markers (the Kocher criteria are one such rule). Hip pain can present as knee pain, so always examine the hip.",
    advanced:
      "No single test reliably separates early septic arthritis from transient synovitis; clinical prediction rules perform less well outside the populations that derived them, and Kingella kingae infection in young children can give a mild picture with modest markers. Ultrasound shows an effusion but not whether it is infected, so aspiration decides. Perthes disease and SUFE often present with painless or knee-referred limp over weeks, and a bilateral SUFE is easy to miss on a single anteroposterior film without a frog-leg lateral view. Leukaemia can mimic arthritis, so blood film review matters before steroids are started for presumed JIA.",
  },
  normal: {
    beginner: "Walking needs bones that are whole, joints that move without pain, strong muscles and nerves that control them, and a brain that coordinates them.",
    student:
      "A normal gait has a stance phase and a swing phase, each needing a stable, painless weight-bearing joint, intact bone and growth plates, adequate muscle power and normal neurological control. Children's gait matures through early childhood, so a toddler's broad-based gait is normal.",
    advanced: "The growing skeleton has vulnerable points: the capital femoral epiphysis depends on a precarious blood supply in early childhood, the physis is weaker than bone in adolescence, and metaphyseal capillary loops favour haematogenous osteomyelitis.",
  },
  keyPoints: [
    "Fever plus a limp or refusal to bear weight: septic arthritis or osteomyelitis until proven otherwise.",
    "Age narrows the list: DDH in toddlers, transient synovitis and Perthes in young children, SUFE in adolescents.",
    "Hip disease can present as knee pain: examine the hip in every limping child.",
    "Night pain, weight loss, pallor or bruising: think of leukaemia or a bone tumour.",
    "An injury that does not fit the story or the child's development raises safeguarding concerns.",
  ],
  mechanism: [
    {
      id: "gait",
      kind: "trigger",
      label: "Walking needs painless joints, whole bones and working muscles and nerves",
      why: {
        beginner: "A child walks normally only when nothing hurts and the bones, joints, muscles and nerves all work.",
        student: "Gait needs a painless, stable weight-bearing joint, intact bone and physis, normal muscle power and neurological control. Pain shortens stance on the affected side (antalgic gait); structural or neuromuscular problems give a painless altered gait.",
      },
      claims: ["PDP-LMP-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Bacteria seed a joint or bone (septic arthritis, osteomyelitis)",
      from: [{ id: "gait", verb: "fails when", type: "causes" }],
      predict: "Why does an infected hip lie flexed and turned outwards?",
      why: {
        beginner: "Germs travel in the blood and settle in a joint or bone, which swells and becomes very painful.",
        student: "Haematogenous spread, most often Staphylococcus aureus; Kingella kingae in young children. Pus under pressure damages cartilage and can compress the blood supply of the femoral head.",
      },
      claims: ["PDP-LMP-010"],
    },
    {
      id: "synovitis",
      kind: "process",
      label: "Sterile synovial inflammation (transient synovitis, JIA)",
      from: [{ id: "gait", verb: "is disturbed when", type: "causes" }],
      why: {
        beginner: "The lining of the hip becomes irritated, often after a cold, and settles by itself within days to a couple of weeks.",
        student: "Transient synovitis follows a viral illness, usually in a well, afebrile child who can bear some weight. Joint swelling or stiffness lasting more than six weeks suggests JIA.",
      },
      claims: ["PDP-LMP-010"],
    },
    {
      id: "structure",
      kind: "process",
      label: "The femoral head loses blood supply or slips (Perthes, SUFE, DDH)",
      from: [{ id: "gait", verb: "is altered when", type: "causes" }],
      why: {
        beginner: "The ball of the hip joint can lose its blood supply and soften, slip off the thigh bone, or sit loosely in its socket from birth.",
        student: "Perthes disease: avascular necrosis of the capital femoral epiphysis, more common in boys aged about 4 to 8. SUFE: the epiphysis slips through the physis, often in overweight adolescents or with endocrine disease. DDH: an unstable or shallow hip, presenting as a painless limp in a toddler.",
      },
      claims: ["PDP-LMP-010"],
    },
    {
      id: "injury",
      kind: "process",
      label: "Bone breaks or is infiltrated (fracture, non-accidental injury, malignancy)",
      from: [{ id: "gait", verb: "fails when", type: "causes" }],
      why: {
        beginner: "A bone can crack after a fall, be hurt deliberately, or rarely be weakened by cancer cells in the bone marrow.",
        student: "Toddler's fracture (spiral tibial fracture after a twist), stress fracture, fractures inconsistent with the history or development (non-accidental injury), and marrow infiltration in acute lymphoblastic leukaemia or primary bone tumours (osteosarcoma, Ewing sarcoma).",
      },
      claims: ["PDP-LMP-010"],
    },
    {
      id: "hipsign",
      kind: "sign",
      label: "Refusal to bear weight, fever, painful restricted hip movement",
      from: [
        { id: "infection", verb: "is suggested by", type: "reveals" },
        { id: "synovitis", verb: "can mimic it with", type: "reveals" },
      ],
      why: {
        beginner: "A child with an infected joint usually has a fever, looks unwell and will not let anyone move the leg.",
        student: "Septic arthritis: febrile, unwell, unable to bear weight, with severe pain on any movement. Transient synovitis: well, afebrile or low-grade fever, reduced range (especially internal rotation) but some weight bearing. Perthes and SUFE: limited internal rotation and abduction, with SUFE often turning outwards on hip flexion.",
      },
      claims: ["PDP-LMP-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Raised CRP, ESR and white cells; effusion on ultrasound; changes on X-ray",
      from: [
        { id: "infection", verb: "is supported by", type: "reveals" },
        { id: "structure", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show inflammation, a scan shows fluid in the joint and X-rays show broken, flattened or slipped bone.",
        student: "Raised CRP, ESR and white cell count favour infection; ultrasound shows an effusion but not its cause. X-ray shows fractures, Perthes (flattened, sclerotic femoral head) and SUFE (needs a frog-leg lateral view). A blood film with blasts or cytopenias points to leukaemia.",
      },
      claims: ["PDP-LMP-010", "PDP-LMP-020"],
    },
    {
      id: "redflag",
      kind: "symptom",
      label: "Night pain, weight loss, pallor, bruising or an unexplained injury",
      from: [{ id: "injury", verb: "is suggested by", type: "reveals" }],
      why: "Night pain and systemic symptoms suggest malignancy; pallor, bruising and bone pain suggest leukaemia; an injury with no or a changing explanation, a delay in seeking help, or other bruises suggest non-accidental injury.",
      claims: ["PDP-LMP-010", "PDP-LMP-001"],
    },
    {
      id: "damage",
      kind: "complication",
      label: "Joint destruction, avascular necrosis, sepsis or missed abuse",
      from: [
        { id: "infection", verb: "if delayed causes", type: "risk" },
        { id: "structure", verb: "if missed leads to", type: "risk" },
      ],
      why: "Untreated septic arthritis destroys cartilage and the growth plate and can cause sepsis; a missed SUFE can progress to avascular necrosis; missed non-accidental injury leaves the child at risk of further harm.",
      claims: ["PDP-LMP-010"],
    },
  ],
  mindMap: [
    { label: "Infection", items: ["Septic arthritis", "Osteomyelitis", "Discitis", "Reactive arthritis"] },
    { label: "Inflammation", items: ["Transient synovitis", "Juvenile idiopathic arthritis", "Henoch-Schönlein purpura (IgA vasculitis)"] },
    { label: "Hip structure (by age)", items: ["DDH (toddler)", "Perthes disease (about 4 to 8)", "SUFE (adolescent)"] },
    { label: "Trauma", items: ["Soft tissue injury", "Toddler's fracture", "Stress fracture", "Non-accidental injury"] },
    { label: "Malignancy and other", items: ["Acute lymphoblastic leukaemia", "Osteosarcoma", "Ewing sarcoma", "Neuromuscular disease", "Referred pain (testis, abdomen, spine)"] },
    { label: "Red flags", items: ["Fever", "Refusal to bear weight", "Age under 3", "Night pain or weight loss", "Unexplained injury", "Systemically unwell"] },
    { label: "Key tests", items: ["Full blood count and blood film", "CRP and ESR", "Blood cultures", "Hip ultrasound", "X-ray (AP and frog-leg lateral)", "Joint aspiration", "MRI"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever, unwell, refusing to walk or move the leg", node: "infection", presents: ["fever"], claims: ["PDP-LMP-001"] },
      { text: "Limp after a recent cold in a well child who will still bear some weight", node: "synovitis" },
      { text: "Painless or knee-related limp over weeks", node: "structure", presents: ["abnormal-gait"] },
      { text: "Night pain, weight loss, tiredness or bruising", node: "redflag", presents: ["bone-pain", "weight-loss", "bruising"] },
      { text: "Injury with an absent or inconsistent explanation", node: "redflag", presents: ["child-abuse-and-neglect"], claims: ["PDP-LMP-001"] },
    ],
    signs: [
      { text: "Hip held flexed and externally rotated, pain on any movement", node: "hipsign", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Reduced internal rotation and abduction of the hip", node: "structure" },
      { text: "Leg length difference or asymmetric skin creases in a toddler", node: "structure", presents: ["musculoskeletal-deformities"] },
      { text: "Pallor, petechiae, lymphadenopathy or organomegaly", node: "redflag", presents: ["pallor-of-the-skin-and-conjunctiva", "lymphadenopathy"] },
      { text: "Point bony tenderness, or other bruises in unusual places", node: "injury" },
    ],
    labs: [
      { text: "Raised CRP, ESR and white cell count", node: "tests", claims: ["PDP-LMP-020"] },
      { text: "Effusion on hip ultrasound", node: "tests" },
      { text: "Blasts or cytopenias on the blood film", node: "redflag" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, full examination including the hip, spine, abdomen and testes, and observations",
        shows: {
          beginner: "How the limp started, whether there is fever, and which joint hurts.",
          student: "Age, onset, trauma, fever, night pain, systemic symptoms; walk the child if possible; examine every joint, the spine and the abdomen; check growth and look for bruises.",
        },
        node: "hipsign",
        claims: ["PDP-LMP-020"],
      },
      { test: "If febrile, unable to bear weight or unwell: full blood count, blood film, CRP, ESR and blood cultures", shows: "Raised markers favour infection; cytopenias or blasts suggest leukaemia.", node: "tests", claims: ["PDP-LMP-020"] },
    ],
    confirmatory: [
      { test: "Hip ultrasound", shows: "Shows an effusion; cannot say whether it is infected.", node: "tests", claims: ["PDP-LMP-020"] },
      { test: "X-ray of the affected area: hips anteroposterior and frog-leg lateral for suspected Perthes or SUFE", shows: "Fractures, femoral head flattening or fragmentation, epiphyseal slip; often normal in early infection.", node: "tests", claims: ["PDP-LMP-001", "PDP-LMP-020"] },
    ],
    definitive: [
      { test: "Joint aspiration by the orthopaedic team, with Gram stain and culture", shows: "Pus or organisms confirm septic arthritis.", node: "infection", claims: ["PDP-LMP-020"] },
      { test: "MRI for suspected osteomyelitis, early Perthes or tumour; skeletal survey if non-accidental injury is suspected", shows: "Marrow oedema, collections, avascular change, tumour extent or occult fractures.", node: "injury", claims: ["PDP-LMP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Febrile, unwell or unable to bear weight: same-day paediatric and orthopaedic assessment; ABCDE and sepsis assessment; analgesia", claims: ["PDP-LMP-001"] },
    ],
    firstLine: [
      { action: "Suspected septic arthritis: urgent aspiration and surgical washout, with intravenous antibiotics after cultures are taken", claims: ["PDP-LMP-020"] },
      { action: "Well, afebrile school-age child with a likely transient synovitis: rest, simple analgesia such as ibuprofen, review 1 week from onset to confirm it has settled, and advice to go to the emergency department at once if fever develops, symptoms worsen, the child becomes unwell or cannot bear weight", claims: ["PDP-LMP-001"] },
    ],
    definitive: [
      { action: "SUFE: non-weight bearing and urgent orthopaedic surgery to fix the epiphysis; Perthes and DDH: orthopaedic follow-up and treatment by age and severity", claims: ["PDP-LMP-020"] },
      { action: "Osteomyelitis: prolonged antibiotics guided by cultures, with surgery for collections", claims: ["PDP-LMP-020"] },
    ],
    escalation: [
      { action: "Suspected non-accidental injury: follow local safeguarding procedures and involve the senior paediatrician; abnormal blood film: urgent haematology-oncology referral", claims: ["PDP-LMP-001"] },
      { action: "Limp not improving within 48 hours, worsening or not resolving: urgent hospital assessment; limp on several occasions or persisting with a normal X-ray: specialist referral (paediatric orthopaedics or rheumatology)", claims: ["PDP-LMP-001"] },
    ],
  },
  reasoning: [
    { answer: "Normal gait needs painless joints, intact bones and growth plates, and working muscles and nerves." },
    { answer: "Infection, sterile inflammation, a structural problem of the hip, injury or infiltration of bone interrupts this." },
    { answer: "Pain shortens stance (antalgic gait); infection can destroy the joint; slipped or necrotic femoral heads deform; missed abuse or cancer harms the child." },
    { answer: "Limp or refusal to walk, sometimes knee pain, with or without fever, night pain or systemic symptoms; the hip examination and age point to the cause." },
    { answer: "Most likely: minor trauma, transient synovitis. Dangerous: septic arthritis, osteomyelitis, non-accidental injury, leukaemia or bone tumour, SUFE. Also Perthes, DDH, JIA and referred pain." },
    { answer: "Fever, refusal to bear weight, age under 3, night pain, weight loss or bruising, an unexplained injury, a child who looks unwell." },
    { answer: "Exclude infection, malignancy and abuse first; then treat the specific cause, often with orthopaedic input." },
    { answer: "Raised markers and an effusion lead to aspiration; an X-ray slip leads to surgery; an abnormal film leads to haematology; an inconsistent story leads to safeguarding." },
  ],
  twist: {
    change: "The same girl had a runny nose last week, is afebrile, smiling and walking with a mild limp, and her hip has slightly reduced internal rotation. Her blood tests are normal.",
    consequence: "Transient synovitis becomes likely: simple analgesia, rest and review within a few days, with clear advice to return at once if fever develops or she stops walking.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a child with an inflamed hip joint may complain of knee pain and hold the hip flexed and externally rotated.",
      prompt: "Which nerves supply both the hip and the knee, and what position makes the joint capsule roomiest?",
      keyPoints: ["Obturator and femoral nerves supply both hip and knee", "Pain is referred to the knee", "An effusion distends the capsule", "Flexion and external rotation give the capsule most volume", "The child holds the position that hurts least"],
      model: "The obturator and femoral nerves supply both the hip and the knee, so hip pain is often felt in the knee. An effusion raises pressure inside the hip capsule; flexion, abduction and external rotation give the capsule its largest volume and lowest pressure, so the child holds the leg there and resists movement.",
      rule: "Knee pain in a child: examine the hip.",
    },
    q2: {
      kind: "recognition",
      stem: "A 2-year-old boy has a temperature of 39 °C, will not stand, and screams when his left hip is moved. CRP is markedly raised and ultrasound shows a hip effusion.",
      prompt: "What is the most dangerous likely diagnosis, and who needs to see him?",
      keyPoints: ["Fever", "Refusal to bear weight", "Raised inflammatory markers", "Hip effusion", "Septic arthritis: urgent orthopaedic aspiration and washout"],
      model: "Septic arthritis of the hip. He needs blood cultures, urgent orthopaedic review for aspiration and washout, and intravenous antibiotics once cultures are taken; delay risks destroying the joint and growth plate.",
      answerLabel: "Septic arthritis",
      rule: "Hot, febrile, won't walk: aspirate the joint.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 13-year-old overweight boy has had a limp and pain in his left knee for three weeks. His knee examination is normal. When his left hip is flexed, the thigh turns outwards and internal rotation is reduced.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Slipped upper femoral epiphysis", why: "Correct. Overweight adolescent, knee-referred pain, loss of internal rotation and obligatory external rotation on flexion." },
        { text: "Perthes disease", why: "Usually a younger child, about 4 to 8 years.", errorType: "discrimination" },
        { text: "Osgood-Schlatter disease", why: "Causes tibial tuberosity tenderness with a normal hip.", errorType: "reading" },
        { text: "Transient synovitis", why: "Acute, short-lived and in younger children; it does not last weeks.", errorType: "discrimination" },
        { text: "Developmental dysplasia of the hip", why: "Presents in infancy or as a toddler with a painless limp.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Age and body habitus with abnormal hip rotation point to SUFE; a frog-leg lateral X-ray confirms it.",
      rule: "Fat teenager, sore knee, bad hip: SUFE.",
    },
    q4: {
      kind: "investigation",
      stem: "A 5-year-old girl has had a limp and leg pain that wakes her at night for four weeks. She is pale and has bruises on her shins and trunk. She is afebrile.",
      lead: "Which investigation is most important first?",
      options: [
        { text: "Full blood count and blood film", why: "Correct. Night pain, pallor and bruising suggest acute lymphoblastic leukaemia." },
        { text: "Hip ultrasound", why: "Shows effusions but will not find marrow infiltration.", errorType: "application" },
        { text: "Rheumatoid factor", why: "Rarely positive in childhood arthritis and does not exclude leukaemia.", errorType: "knowledge" },
        { text: "Skeletal survey", why: "Bruising here is better explained by low platelets; check the blood count first.", errorType: "sequencing" },
        { text: "No tests: growing pains", why: "Growing pains do not cause a limp, pallor or bruising.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Bone pain with signs of marrow failure needs a blood count and film before anything else.",
      rule: "Limp plus pallor and bruises: check the blood film.",
    },
    q5: {
      kind: "management",
      stem: "A 6-year-old boy has a mild limp two days after a cold. He is afebrile, playing and bearing weight, with slightly reduced hip rotation. Observations are normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Simple analgesia, rest, review at 1 week and safety-netting advice", why: "Correct. A well, afebrile child of this age with a likely transient synovitis." },
        { text: "Urgent joint aspiration", why: "Not indicated in a well, afebrile child bearing weight.", errorType: "threshold" },
        { text: "Intravenous antibiotics", why: "No features of infection.", errorType: "threshold" },
        { text: "MRI of the hips today", why: "Reserved for persisting or atypical cases.", errorType: "sequencing" },
        { text: "Discharge with no follow-up", why: "Needs review and advice to return if fever or worsening.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Transient synovitis settles by itself, but the child must be reviewed and parents told what should bring them back.",
      rule: "Well, afebrile, walking: rest, review, safety-net.",
      safetyCritical: true,
    },
  },
  levels: {
    "Walking needs painless joints, whole bones and working muscles and nerves": { beginner: "Walking needs everything working" },
    "Bacteria seed a joint or bone (septic arthritis, osteomyelitis)": { beginner: "Infection in a joint or bone" },
    "Sterile synovial inflammation (transient synovitis, JIA)": { beginner: "An irritated hip lining" },
    "The femoral head loses blood supply or slips (Perthes, SUFE, DDH)": { beginner: "The ball of the hip is damaged or loose" },
    "Bone breaks or is infiltrated (fracture, non-accidental injury, malignancy)": { beginner: "A broken or weakened bone" },
    "Refusal to bear weight, fever, painful restricted hip movement": { beginner: "Won't walk, fever, sore hip" },
    "Raised CRP, ESR and white cells; effusion on ultrasound; changes on X-ray": { beginner: "Blood tests and scans show the cause" },
    "Night pain, weight loss, pallor, bruising or an unexplained injury": { beginner: "Warning signs of something serious" },
    "Joint destruction, avascular necrosis, sepsis or missed abuse": { beginner: "Lasting damage or harm" },
  },
  enquiry: {
    opening: "Transient synovitis is the commonest cause of a painful hip in young children, yet nobody can say exactly what causes it.",
    questions: [
      {
        question: "Is transient synovitis a reaction to a virus, and does it lead to Perthes disease?",
        status: "debated",
        answer: {
          beginner: "It often follows a cold, so a reaction to a virus is the usual idea, but this has not been proven, and only a few children later develop Perthes disease.",
          student: "The link with preceding upper respiratory infection suggests a post-viral or reactive synovitis, but no single organism has been identified. Whether a raised intracapsular pressure from an effusion could reduce femoral head blood flow and contribute to later Perthes disease is debated.",
          advanced: "Studies differ in how they define and follow up transient synovitis, and the small number of later Perthes cases may reflect missed early Perthes rather than progression.",
        },
        discriminate: "Would children with transient synovitis followed with early MRI show perfusion changes that predict later Perthes disease?",
        limits: "The condition is self-limiting and rarely sampled, so the evidence is mostly observational.",
        claims: ["PDP-LMP-010"],
      },
    ],
  },
  sources: [S.cksLimp, S.ukGuidance, S.textbook],
  claims: [
    { id: "PDP-LMP-010", text: "Requirements for normal gait; mechanisms and age distribution of septic arthritis, osteomyelitis, transient synovitis, juvenile idiopathic arthritis, Perthes disease, slipped upper femoral epiphysis, developmental dysplasia of the hip, fractures including non-accidental injury and malignancy; examination findings that separate them; referred hip pain; complications; and the debate about the cause of transient synovitis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PDP-LMP-001", text: "Red flags in a limping child: night pain, a red swollen or stiff joint, weight loss, fever, night sweats or fatigue, unexplained rash or bruising, morning stiffness, inability to bear weight, severe pain after trauma, a palpable mass. Urgent specialist assessment for fever or red flags, possible maltreatment, age under 3 years (transient synovitis is rare, septic arthritis commoner) or age over 9 with painful or restricted hip movement (possible SUFE). Transient synovitis is managed in primary care with rest, analgesia and safety-netting; if improving within 48 hours, review at 1 week; worsening or not resolving needs urgent hospital assessment. X-ray for trauma or focal bony tenderness; persistent limp with a normal X-ray goes to paediatric orthopaedics or rheumatology.", source: "nice-cks-acute-childhood-limp", locator: "Summary", review: "unreviewed" },
    { id: "PDP-LMP-020", text: "Blood count, film, CRP, ESR and blood cultures; hip ultrasound; joint aspiration and washout for septic arthritis; MRI for osteomyelitis, early Perthes or tumour; skeletal survey for suspected non-accidental injury; SUFE fixation; prolonged antibiotics for osteomyelitis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
