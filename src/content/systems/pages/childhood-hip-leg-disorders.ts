import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Childhood hip and leg disorders (Perthes disease, slipped upper femoral epiphysis, developmental dysplasia
 * of the hip). Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked
 * against NICE or other UK guidance.
 */
export const childhoodHipLegDisorders: TopicPage = {
  slug: "childhood-hip-leg-disorders",
  vignette: {
    text:
      "A 13-year-old boy, heavy for his age, has had three weeks of an aching left knee and a limp that began without injury. His knee looks normal and moves fully. When he lies on the couch his left foot points outwards, and when the doctor bends his left hip the thigh rolls outwards on its own. Turning the hip inwards is painful and almost impossible. He has no fever and can walk, with a limp.",
    question: "The pain is in the knee but the knee is normal. Where is the problem, and why should he stop walking on it?",
    reveal:
      "Pain from the hip is often felt at the knee because the two joints share sensory nerves. In a heavy adolescent, a hip that rests in external rotation and will not turn inwards suggests that the ball of the femur is slipping backwards off the neck through the growth plate. Walking on it can complete the slip and cut off the blood supply to the femoral head. He should be kept off the leg, have X-rays of both hips including a frog-leg lateral view, and be referred to orthopaedics the same day for fixation.",
  },
  summary: {
    beginner:
      "A child's hip is still forming, and three conditions take advantage of that at different ages. In babies the socket may be too shallow to hold the ball, so the hip is loose or out of joint. In young schoolchildren the ball can lose its blood supply for a time, soften and change shape. In teenagers the ball can slip off the top of the thigh bone through the growth plate. All can cause a limp, and hip trouble is often felt as knee pain. Found early, each can be treated to protect the hip for adult life.",
    student:
      "Developmental dysplasia of the hip (DDH): a shallow acetabulum with an unstable, subluxed or dislocated femoral head; risk factors are female sex, breech presentation, family history, first-born and oligohydramnios; detected by newborn and 6 to 8 week examination (Barlow and Ortolani tests, then limited abduction and leg-length difference), confirmed by ultrasound in early infancy and X-ray later; treated with a Pavlik harness in young infants and reduction under anaesthesia with a spica cast or open surgery if late. Perthes disease: idiopathic avascular necrosis of the femoral head, typically in boys aged about 4 to 8, with an insidious limp and hip or knee pain; X-ray shows sclerosis, flattening and fragmentation; management is mostly conservative, with surgery to contain the head in older children or severe disease. Slipped upper femoral epiphysis (SUFE, also called slipped capital femoral epiphysis): displacement of the epiphysis through the physis in adolescents, usually overweight boys, with hip, thigh or knee pain, an externally rotated leg and loss of internal rotation; frog-leg lateral X-ray; urgent non-weight-bearing and surgical fixation in situ. Always exclude septic arthritis in a febrile child who will not bear weight.",
    advanced:
      "Age-based rules are useful but leak: Perthes disease and SUFE are bilateral in a minority, SUFE occurs in younger or slim children when there is an endocrine cause (hypothyroidism, growth hormone treatment, renal bone disease), and DDH may present late with a limp at walking age despite normal neonatal examination. Screening by clinical examination has limited sensitivity, and early X-rays in Perthes disease can be normal. The cause of the vascular event in Perthes disease remains unknown.",
  },
  normal: {
    beginner:
      "The hip is a ball and socket. In a baby both parts are mostly soft cartilage and mould each other as the child grows. The ball has a growth plate beneath it and receives blood through small vessels that run up the neck of the thigh bone.",
    student:
      "The acetabulum deepens only if the femoral head sits concentrically within it. The capital femoral epiphysis is separated from the neck by the physis, which is weakest to shear during the adolescent growth spurt. In childhood the epiphysis depends on retinacular branches of the medial circumflex femoral artery, with little collateral supply across the physis. The hip refers pain to the thigh and knee through the obturator and femoral nerves.",
    advanced:
      "Because the epiphyseal blood supply runs along the posterior neck, both a tense joint effusion and displacement of the epiphysis threaten it; this single fact links septic arthritis, unstable SUFE and forced abduction in a harness to avascular necrosis.",
  },
  keyPoints: [
    "Knee pain in a child: always examine the hip.",
    "Age guides diagnosis: infancy DDH, 4 to 8 years Perthes disease, 10 to 15 years SUFE.",
    "Fever, refusal to bear weight and a hip held still: septic arthritis until proven otherwise.",
    "DDH: Barlow and Ortolani tests in the newborn; later, limited abduction and a short leg.",
    "SUFE: externally rotated leg, lost internal rotation; request a frog-leg lateral view, keep non-weight-bearing and refer the same day.",
    "Early Perthes X-rays may be normal; persistent symptoms need repeat imaging or MRI.",
  ],
  mechanism: [
    {
      id: "growing",
      kind: "trigger",
      label: "A growing hip: soft socket, open growth plate, fragile blood supply",
      why: {
        beginner: "While the hip is forming it has three weak points, and each matters most at a different age.",
        student: "Cartilaginous acetabulum that needs a located head to deepen; a physis vulnerable to shear; an end-arterial epiphyseal supply.",
      },
      claims: ["PAED-HIP-010"],
    },
    {
      id: "ddh",
      kind: "process",
      label: "Infancy: shallow socket lets the femoral head sublux or dislocate (DDH)",
      from: [{ id: "growing", verb: "with laxity and breech position allows", type: "causes" }],
      why: {
        beginner: "A loose joint and a cramped position in the womb let the ball sit partly or wholly out of the socket, and the socket then fails to deepen.",
        student: "Maternal hormones increase ligamentous laxity; breech position and oligohydramnios hold the hip adducted and extended. Without a concentric head the acetabulum stays shallow.",
      },
      claims: ["PAED-HIP-010"],
    },
    {
      id: "perthes",
      kind: "process",
      label: "Age 4 to 8: femoral head loses its blood supply and collapses (Perthes disease)",
      from: [{ id: "growing", verb: "after an unexplained vascular interruption leads to", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "For reasons not understood, blood flow to the ball stops for a while. The bone dies, softens and flattens, then slowly regrows over two or more years.",
        student: "Idiopathic avascular necrosis of the capital femoral epiphysis, followed by revascularisation, fragmentation, reossification and remodelling. The final shape depends on age at onset and the extent of involvement.",
      },
      claims: ["PAED-HIP-010"],
    },
    {
      id: "sufe",
      kind: "process",
      label: "Age 10 to 15: epiphysis slips off the neck through the growth plate (SUFE)",
      from: [{ id: "growing", verb: "under shear from body weight in puberty leads to", type: "causes" }],
      predict: "The femoral head stays in the socket while the neck moves forwards and rotates outwards. How will the leg lie, and which movement will be lost?",
      why: {
        beginner: "During the growth spurt the growth plate is weak. Body weight pushes the neck of the thigh bone forwards and upwards while the ball stays behind in the socket.",
        student: "A Salter-Harris type I injury through the hypertrophic zone: the epiphysis lies posterior and inferior relative to the neck. Associated with obesity and endocrine disorders. Unstable slips, where the child cannot bear weight, carry a high risk of avascular necrosis.",
      },
      claims: ["PAED-HIP-010"],
    },
    {
      id: "limp",
      kind: "symptom",
      label: "Limp with hip, thigh or knee pain",
      from: [
        { id: "perthes", verb: "causes", type: "causes" },
        { id: "sufe", verb: "causes", type: "causes" },
        { id: "ddh", verb: "if missed causes a painless", type: "causes" },
      ],
      why: {
        beginner: "The child favours the leg. Hip pain is often felt in the thigh or knee.",
        student: "Antalgic gait in Perthes disease and SUFE with pain referred to the knee; late DDH gives a painless Trendelenburg gait, or a waddle if bilateral.",
      },
      claims: ["PAED-HIP-010"],
    },
    {
      id: "exam",
      kind: "sign",
      label: "Restricted abduction and internal rotation; short or externally rotated leg",
      from: [
        { id: "ddh", verb: "is found as", type: "reveals" },
        { id: "perthes", verb: "is found as", type: "reveals" },
        { id: "sufe", verb: "is found as", type: "reveals" },
      ],
      why: {
        beginner: "The hip will not open out or turn in as far as the other side, and the leg may look shorter or turned out.",
        student: "DDH: positive Barlow (dislocatable) and Ortolani (relocatable) tests in the newborn; later limited abduction in flexion, asymmetric skin creases and apparent femoral shortening. Perthes: loss of abduction and internal rotation. SUFE: external rotation at rest, obligatory external rotation on hip flexion, and loss of internal rotation.",
      },
      claims: ["PAED-HIP-010"],
    },
    {
      id: "imaging",
      kind: "lab",
      label: "Ultrasound in early infancy; X-ray (with frog-leg lateral) in older children",
      from: [
        { id: "ddh", verb: "is confirmed by", type: "reveals" },
        { id: "perthes", verb: "is confirmed by", type: "reveals" },
        { id: "sufe", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "A baby's hip is soft cartilage that X-rays cannot show, so a scan is used. Later, X-rays show the bone.",
        student: "Ultrasound shows the cartilaginous head and acetabular coverage until the femoral head ossifies in the first months. Perthes: increased density, subchondral fracture, flattening and fragmentation, widened joint space. SUFE: the epiphysis is displaced posteriorly and inferiorly, best seen on the frog-leg lateral; a line along the superior femoral neck fails to cross the epiphysis.",
      },
      claims: ["PAED-HIP-010"],
    },
    {
      id: "avn",
      kind: "complication",
      label: "Avascular necrosis of the femoral head",
      from: [
        { id: "sufe", verb: "especially if unstable risks", type: "risk" },
        { id: "ddh", verb: "treatment in forced abduction risks", type: "risk" },
      ],
      why: {
        beginner: "If the small vessels to the ball are stretched or kinked, the bone dies.",
        student: "Displacement or manipulation tears or kinks the retinacular vessels; excessive abduction in a harness or cast compresses them.",
      },
      claims: ["PAED-HIP-010"],
    },
    {
      id: "oa",
      kind: "complication",
      label: "Misshapen joint and early osteoarthritis",
      from: [
        { id: "perthes", verb: "can heal as a flattened head, causing", type: "risk" },
        { id: "avn", verb: "leads to", type: "risk" },
        { id: "ddh", verb: "if untreated leads to", type: "risk" },
      ],
      why: {
        beginner: "A ball and socket that no longer match wear out early, with pain and stiffness in adult life.",
        student: "Incongruent joint surfaces and impingement cause premature degenerative change, leg-length discrepancy and sometimes hip replacement in early adulthood.",
      },
      claims: ["PAED-HIP-010"],
    },
  ],
  mindMap: [
    { label: "DDH", items: ["Female", "Breech presentation", "Family history", "First-born", "Oligohydramnios", "Barlow and Ortolani tests", "Limited abduction", "Pavlik harness"] },
    { label: "Perthes disease", items: ["Boys aged 4 to 8", "Insidious limp", "Hip or knee pain", "Lost abduction and internal rotation", "Flattened, fragmented head on X-ray", "Mostly conservative treatment"] },
    { label: "SUFE", items: ["Aged 10 to 15", "Overweight", "Endocrine causes", "External rotation", "Frog-leg lateral X-ray", "In situ screw fixation", "Check the other hip"] },
    { label: "Limp by age", items: ["Toddler: DDH, toddler fracture, septic arthritis, non-accidental injury", "School age: transient synovitis, Perthes disease, septic arthritis", "Adolescent: SUFE, sports injury, bone tumour"] },
    { label: "Red flags", items: ["Fever", "Unable to bear weight", "Night pain", "Weight loss or pallor", "Unexplained injury", "Hip held flexed and externally rotated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Limp, of gradual onset over weeks in Perthes disease and SUFE", node: "limp", presents: ["limping-child", "abnormal-gait"], claims: ["PAED-HIP-010"] },
      { text: "Pain in the groin, thigh or knee; the knee itself is normal", node: "limp", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Sudden severe pain and inability to walk after a minor fall in an adolescent: unstable slip", node: "sufe" },
      { text: "Parent notices a leg that looks shorter, uneven skin creases, or difficulty opening the legs for nappy changes", node: "ddh", presents: ["musculoskeletal-deformities"] },
    ],
    signs: [
      { text: "Newborn: hip dislocates with Barlow test and relocates with a clunk on Ortolani test", node: "exam" },
      { text: "Older infant: limited hip abduction, thigh shortening with knees flexed, asymmetric skin creases", node: "exam", presents: ["congenital-abnormalities"] },
      { text: "Reduced abduction and internal rotation with thigh muscle wasting (Perthes disease)", node: "exam" },
      { text: "Leg externally rotated and slightly short; the thigh rotates outwards as the hip is flexed (SUFE)", node: "exam" },
      { text: "Trendelenburg or waddling gait in late-presenting DDH", node: "limp", presents: ["abnormal-gait"] },
    ],
    labs: [
      { text: "Normal temperature, white cell count and C-reactive protein, unlike septic arthritis", node: "imaging" },
      { text: "X-ray or ultrasound changes specific to each condition", node: "imaging" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Examine the hips of every child with a limp or knee pain; look, feel, move, and compare sides; temperature and general examination",
        shows: {
          beginner: "Finding which movement is lost points to the hip even when the child points to the knee. A fever changes everything.",
          student: "Loss of internal rotation is the most sensitive sign of hip disease. Fever with refusal to bear weight suggests septic arthritis and needs same-day assessment.",
        },
        node: "exam",
        claims: ["PAED-HIP-001"],
      },
      { test: "Newborn and 6 to 8 week physical examination of the hips, with a record of risk factors", shows: "Instability, limited abduction or leg-length difference prompts ultrasound and orthopaedic referral.", node: "ddh", claims: ["PAED-HIP-020"] },
      { test: "Full blood count, C-reactive protein and blood culture when infection is possible", shows: "Raised inflammatory markers support septic arthritis or osteomyelitis; normal results fit a mechanical hip disorder.", node: "imaging", claims: ["PAED-HIP-020"] },
    ],
    confirmatory: [
      { test: "Hip ultrasound in early infancy for an abnormal examination or risk factors such as breech presentation or a first-degree family history", shows: "Shallow acetabulum and poor coverage, subluxation or dislocation of the cartilaginous head.", node: "imaging", claims: ["PAED-HIP-020"] },
      { test: "X-ray of the pelvis, anteroposterior and frog-leg lateral views of both hips", shows: "Perthes: dense, flattened or fragmented epiphysis. SUFE: posterior-inferior displacement of the epiphysis, sometimes visible only on the lateral view. Both hips are imaged because disease can be bilateral.", node: "imaging", claims: ["PAED-HIP-001", "PAED-HIP-020"] },
    ],
    definitive: [
      { test: "MRI of the hips when X-rays are normal but symptoms persist", shows: "Early avascular change in Perthes disease or a pre-slip, and excludes infection or tumour.", node: "perthes", claims: ["PAED-HIP-020"] },
      { test: "Endocrine tests (thyroid function and others) for SUFE in a child who is young, slim or has bilateral slips", shows: "An underlying disorder weakening the physis.", node: "sufe", claims: ["PAED-HIP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected SUFE: stop weight-bearing at once (crutches, wheelchair or trolley), analgesia, X-rays and same-day orthopaedic referral; do not try to manipulate the hip", claims: ["PAED-HIP-001", "PAED-HIP-020"] },
      { action: "Fever, a child who will not bear weight or a hip held rigidly: same-day hospital assessment for septic arthritis", claims: ["PAED-HIP-001"] },
    ],
    firstLine: [
      { action: "DDH in young infants: Pavlik harness holding the hips flexed and abducted, worn continuously for several weeks with ultrasound monitoring by the orthopaedic team", claims: ["PAED-HIP-020"] },
      { action: "Perthes disease: orthopaedic follow-up with analgesia, avoidance of impact activity during painful phases and physiotherapy to keep abduction; younger children with limited involvement are observed with serial X-rays", claims: ["PAED-HIP-020"] },
      { action: "SUFE: surgical fixation in situ with a screw across the growth plate to prevent further slip", claims: ["PAED-HIP-020"] },
    ],
    definitive: [
      { action: "DDH that fails harness treatment or presents late: closed or open reduction under anaesthesia with a hip spica cast, and pelvic or femoral osteotomy in older children", claims: ["PAED-HIP-020"] },
      { action: "Perthes disease in older children or with extensive head involvement: containment surgery (femoral or pelvic osteotomy) to keep the head moulded in the socket while it heals", claims: ["PAED-HIP-020"] },
      { action: "SUFE: watch the opposite hip, with prophylactic fixation considered in those at high risk of a second slip", claims: ["PAED-HIP-020"] },
    ],
    escalation: [
      { action: "Unstable SUFE (unable to bear weight even with crutches): urgent specialist surgery because of the high risk of avascular necrosis", claims: ["PAED-HIP-020"] },
      { action: "Established deformity, avascular necrosis or early osteoarthritis: reconstructive osteotomy and, in adult life, hip replacement", claims: ["PAED-HIP-020"] },
    ],
  },
  reasoning: [
    { answer: "The hip develops as a ball held concentrically in a deepening socket; the head has a growth plate beneath it and a blood supply with little reserve." },
    { answer: "In infancy the head leaves a shallow socket; in childhood its blood supply fails; in adolescence it slips through the growth plate." },
    { answer: "Each leaves the ball and socket mismatched, giving limp, stiffness, avascular necrosis and early osteoarthritis." },
    { answer: "A limp with hip, thigh or knee pain and loss of abduction or internal rotation; in babies, an unstable hip or limited abduction." },
    { answer: "Septic arthritis and osteomyelitis, transient synovitis, fracture including non-accidental injury, juvenile idiopathic arthritis, leukaemia and bone tumours." },
    { answer: "Fever, inability to bear weight, night pain, systemic illness, an unexplained injury, or an adolescent with an externally rotated painful hip." },
    { answer: "Keep or restore the head concentrically in the socket and protect its blood supply: harness for DDH, containment for Perthes disease, fixation for SUFE." },
    { answer: "Age at diagnosis, whether a slip is stable, the extent of head involvement, and failure of first treatment move the plan from conservative care to surgery." },
  ],
  twist: {
    change: "A 5-year-old has the same limp and reduced hip movement, but it began two days ago, his temperature is 38.9 degrees Celsius and he refuses to stand.",
    consequence: "Fever and inability to bear weight make septic arthritis the working diagnosis, not Perthes disease or transient synovitis. He needs same-day bloods, cultures, imaging and joint aspiration with washout, because pus under pressure destroys cartilage and the blood supply to the femoral head.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a boy with a slipped upper femoral epiphysis holds his leg in external rotation and cannot internally rotate the hip.",
      prompt: "Which part stays in the socket and which part moves?",
      keyPoints: ["Slip occurs through the physis", "Epiphysis stays in the acetabulum; neck and shaft displace anteriorly and rotate externally", "Epiphysis is therefore posterior and inferior relative to the neck", "Internal rotation is blocked; flexion forces external rotation"],
      model: "The physis fails under shear. The epiphysis remains seated in the acetabulum while the femoral neck moves forwards and upwards and rotates outwards, so the head lies posterior and inferior to the neck. The limb therefore rests in external rotation, internal rotation is lost because the neck abuts the acetabular rim, and flexing the hip drives the thigh into external rotation.",
      rule: "The head stays, the neck goes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-year-old boy has limped for six weeks and complains of an aching knee after play. He is well and afebrile. His knee is normal; hip abduction and internal rotation are reduced on that side.",
      prompt: "What is the likely diagnosis and which test is next?",
      keyPoints: ["Boy aged 4 to 8", "Insidious limp over weeks, referred knee pain", "Afebrile and well", "X-ray of both hips; Perthes disease"],
      model: "Perthes disease is most likely. Request anteroposterior and frog-leg lateral X-rays of both hips; if they are normal and symptoms continue, repeat imaging or MRI.",
      answerLabel: "Perthes disease; hip X-rays",
      rule: "Six-year-old, six weeks of limp: X-ray the hips.",
    },
    q3: {
      kind: "investigation",
      stem: "A girl born by caesarean section for breech presentation has a normal newborn hip examination.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Ultrasound of the hips in early infancy", why: "Correct. Breech presentation is a risk factor that warrants imaging even when examination is normal." },
        { text: "No further action, as the examination is normal", why: "Clinical examination misses a proportion of dysplastic hips.", errorType: "application" },
        { text: "Pelvic X-ray in the first week", why: "The femoral head is not ossified, so X-ray is uninformative in early infancy.", errorType: "knowledge" },
        { text: "Fit a Pavlik harness now", why: "Treatment follows confirmation of dysplasia or instability.", errorType: "sequencing" },
        { text: "Review only when she starts walking", why: "Late diagnosis usually means surgery and a worse outcome.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Risk factors such as breech presentation and a first-degree family history lead to ultrasound regardless of examination findings.",
      rule: "Breech baby: scan the hips.",
    },
    q4: {
      kind: "management",
      stem: "An overweight 12-year-old girl has thigh pain and a limp. X-ray shows a mild slipped upper femoral epiphysis on the right. She can walk with discomfort.",
      lead: "What is the most appropriate immediate management?",
      options: [
        { text: "Non-weight-bearing and same-day orthopaedic referral for fixation", why: "Correct. Continued walking risks further slip and avascular necrosis." },
        { text: "Physiotherapy and review in clinic in six weeks", why: "The slip can progress or become unstable in the meantime.", errorType: "application" },
        { text: "Ibuprofen and return to sport when pain allows", why: "Treats the symptom while the physis continues to fail.", errorType: "mechanism" },
        { text: "Manipulate the hip back into position in the emergency department", why: "Forceful reduction damages the blood supply to the femoral head.", errorType: "mechanism" },
        { text: "Weight-loss advice as the main treatment", why: "Important in the long term, but it does not stabilise the slip.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "SUFE is treated by fixing the epiphysis where it lies; until then the hip is protected from load.",
      rule: "Slip seen: off the leg, fix it.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 4-year-old boy woke with a limp and mild right hip pain, a week after a cold. Temperature is 37.4 degrees Celsius. He walks with a limp and allows gentle hip movement with slight restriction. Inflammatory markers are normal.",
      lead: "Which diagnosis is most likely?",
      options: [
        { text: "Transient synovitis", why: "Correct. Acute onset after a viral illness in a well, weight-bearing child with normal markers." },
        { text: "Septic arthritis", why: "Expected to give fever, refusal to bear weight, severe pain on any movement and raised markers.", errorType: "discrimination" },
        { text: "Perthes disease", why: "Onset is insidious over weeks; consider it if symptoms persist or recur.", errorType: "discrimination" },
        { text: "Slipped upper femoral epiphysis", why: "A disease of adolescents.", errorType: "knowledge" },
        { text: "Developmental dysplasia of the hip", why: "Late presentation gives a painless limp from walking age, not an acute painful one.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Transient synovitis is a diagnosis of exclusion that settles within days with rest and simple analgesia; parents are told to return if fever develops or the limp persists.",
      rule: "Well, walking, recent virus: transient synovitis, with a safety net.",
    },
  },
  levels: {
    "A growing hip: soft socket, open growth plate, fragile blood supply": { beginner: "A hip that is still forming has weak points" },
    "Infancy: shallow socket lets the femoral head sublux or dislocate (DDH)": { beginner: "Babies: the ball sits loose in a shallow socket" },
    "Age 4 to 8: femoral head loses its blood supply and collapses (Perthes disease)": { beginner: "Young children: the ball loses its blood supply" },
    "Age 10 to 15: epiphysis slips off the neck through the growth plate (SUFE)": { beginner: "Teenagers: the ball slips off the thigh bone" },
    "Limp with hip, thigh or knee pain": { beginner: "Limp, with pain often felt in the knee" },
    "Restricted abduction and internal rotation; short or externally rotated leg": { beginner: "Stiff hip; leg short or turned out" },
    "Ultrasound in early infancy; X-ray (with frog-leg lateral) in older children": { beginner: "Scan for babies, X-ray for older children" },
    "Avascular necrosis of the femoral head": { beginner: "The ball of the hip dies from lack of blood" },
    "Misshapen joint and early osteoarthritis": { beginner: "A worn, painful hip in early adult life" },
  },
  enquiry: {
    opening: "Every newborn in the UK has their hips examined, yet some children are still first found to have a dislocated hip when they start to walk.",
    questions: [
      {
        question: "Should every baby have a hip ultrasound, instead of only those with risk factors or an abnormal examination?",
        status: "debated",
        answer: {
          beginner: "Feeling a baby's hips misses some loose ones, and a scan would find more. A scan also finds many slightly immature hips that would have turned out fine, and those babies might be put in a harness they never needed. Countries have chosen differently.",
          student: "Clinical examination has limited sensitivity and depends on the examiner, and many children who present late have no recognised risk factor. Universal ultrasound detects more abnormal hips but also many with mild immaturity that resolves on its own, risking overtreatment; harness treatment is not harmless because it can cause avascular necrosis. The UK uses selective ultrasound; some European countries scan every baby.",
          advanced: "The unresolved question is whether universal scanning reduces the outcomes that matter, namely late diagnosis, operations and adult hip disease, by enough to justify the extra treatment. Comparisons between national programmes are confounded by differences in follow-up and in thresholds for treatment.",
        },
        discriminate: "Compare rates of late-diagnosed dislocation and of surgery, not just of abnormal scans, between populations screened universally and selectively, with long enough follow-up to count late presentations.",
        limits: "Randomised evidence is limited and underpowered for late presentation, ultrasound grading varies between operators, and the natural history of mild dysplasia is incompletely known.",
        claims: ["PAED-HIP-010", "PAED-HIP-020"],
      },
    ],
  },
  sources: [S.cksLimp, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-HIP-010", text: "Development of the hip, the physis and the blood supply of the capital femoral epiphysis; risk factors, pathology and signs of developmental dysplasia of the hip; idiopathic avascular necrosis and stages of Perthes disease; mechanics, associations and stability classification of slipped upper femoral epiphysis; referred knee pain; radiological features; avascular necrosis and early osteoarthritis as complications; differential diagnosis of the limping child; limits of screening by examination. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-HIP-001", text: "A child with a limp and fever or red flags (inability to bear weight, a red, swollen or stiff joint, night pain, systemic symptoms) needs urgent specialist assessment; so does a child under 3 years, in whom septic arthritis is commoner than transient synovitis, and a child over 9 with painful or restricted hip movement, especially internal rotation, to exclude slipped upper femoral epiphysis. X-ray for trauma or focal bony tenderness; persistent limp with a normal X-ray goes to paediatric orthopaedics or rheumatology.", source: "nice-cks-acute-childhood-limp", locator: "Summary (limp)", review: "unreviewed" },
    { id: "PAED-HIP-020", text: "Newborn and 6 to 8 week hip examination with selective ultrasound for abnormal findings, breech presentation or family history; hip examination, inflammatory markers and same-day assessment when septic arthritis is possible; anteroposterior and frog-leg lateral X-rays of both hips, MRI and endocrine tests in selected cases; Pavlik harness, reduction with spica cast and osteotomy for DDH; conservative care and containment surgery for Perthes disease; non-weight-bearing, same-day referral and in situ fixation for SUFE with attention to the opposite hip. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
