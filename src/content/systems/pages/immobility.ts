import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Immobility: how mobility depends on several systems, the main causes of losing it (neurological, musculoskeletal,
 * acute illness, cognitive and psychological) and the complications that immobility itself causes. Teaching draft,
 * not clinically reviewed. Investigation and management points come from general UK teaching and have not yet been
 * checked against UK guidance.
 */
export const immobility: TopicPage = {
  slug: "immobility",
  vignette: {
    text:
      "A 79-year-old man has spent most of the last week in bed at home since a chest infection. His wife says he was walking to the post office a month ago. Today he cannot stand without two people helping. He has a red, non-blanching patch over his sacrum, his left calf is swollen and tender, and he has not opened his bowels for five days.",
    question: "Why has he become immobile, what has immobility already caused, and what comes first?",
    reveal:
      "An acute illness has started a downward spiral: bed rest causes rapid loss of muscle strength and postural reflexes, which makes standing harder and keeps him in bed. Immobility has now caused its own complications: a pressure ulcer forming over the sacrum, a likely deep vein thrombosis and constipation. First assess him as acutely unwell (ABCDE, look for ongoing infection, delirium, dehydration and a cause such as a stroke or fracture), confirm and treat the clot, relieve pressure, and start early mobilisation with physiotherapy as soon as he is safe.",
  },
  summary: {
    beginner:
      "Being able to move about depends on strong muscles, working joints, nerves and brain, a steady heart and blood pressure, and the confidence to try. When any of these fails, a person can become stuck in bed or a chair. Staying still then causes its own harm: weaker muscles, bed sores, blood clots, chest infections and constipation. Finding the cause and getting moving again early matters.",
    student:
      "Immobility is a presentation, not a diagnosis. Causes are neurological (stroke, Parkinson's disease, spinal cord compression, neuropathy), musculoskeletal (fracture, especially hip; arthritis; pain), acute illness and deconditioning (infection, heart failure, anaemia, metabolic disturbance), and cognitive or psychological (delirium, dementia, depression, fear of falling), often several together in frailty. Immobility causes pressure ulcers, venous thromboembolism (VTE), hospital-acquired pneumonia, muscle loss and contractures, constipation and urinary retention, orthostatic hypotension and, after a long lie, rhabdomyolysis. Assess the cause and the complications, give VTE prophylaxis where appropriate, relieve pressure and mobilise early with the multidisciplinary team.",
    advanced:
      "Deconditioning is fast: strength and orthostatic tolerance fall measurably within days of bed rest, faster in older people, while recovery takes weeks. Immobility also shifts bone turnover towards resorption, which can raise calcium, most noticeably in young people with high bone turnover or in Paget's disease. The boundary between 'cannot' and 'will not' is blurred by pain, fear and low mood, so the history must separate weakness, pain, instability and motivation.",
  },
  normal: {
    beginner: "Walking needs the brain to plan the movement, nerves to carry the signal, muscles and joints to do the work, balance to stay upright, and a heart that keeps blood flowing to the brain on standing.",
    student:
      "Mobility integrates motor planning (cortex, basal ganglia, cerebellum), the corticospinal tract and peripheral nerves, muscle strength, joint range, vestibular and proprioceptive balance, vision, baroreflex control of blood pressure on standing, cardiorespiratory capacity and cognition and motivation. Regular loading maintains muscle, bone and postural reflexes.",
    advanced: "Muscle protein synthesis and bone formation respond to mechanical load; unloading reduces both within days, and older muscle responds less to reloading.",
  },
  keyPoints: [
    "Immobility is a presentation: find the cause and treat the complications.",
    "Sudden loss of mobility in an older person is an acute illness until shown otherwise.",
    "Check for hip fracture, stroke, cord compression, sepsis and delirium.",
    "Immobility causes pressure ulcers, VTE, pneumonia, constipation, retention and deconditioning.",
    "Early mobilisation with physiotherapy prevents the spiral of bed rest and weakness.",
  ],
  mechanism: [
    {
      id: "system",
      kind: "trigger",
      label: "Mobility depends on brain, nerves, muscle, joints, circulation and will",
      why: {
        beginner: "Many parts of the body have to work together for someone to stand and walk.",
        student: "Failure at any level (central or peripheral nervous system, muscle, joints, balance, cardiovascular response to standing, cognition or motivation) can stop a person moving.",
      },
      claims: ["GMP-IMM-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Neurological failure (stroke, Parkinson's disease, cord compression)",
      from: [{ id: "system", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Damage to the brain, spinal cord or nerves stops the signal reaching the muscles or stops balance working.",
        student: "Upper motor neurone weakness, extrapyramidal slowness and rigidity, cerebellar ataxia, spinal cord compression and peripheral neuropathy each impair movement with a different pattern of signs.",
      },
      claims: ["GMP-IMM-010"],
    },
    {
      id: "msk",
      kind: "process",
      label: "Pain or structural failure (fracture, arthritis)",
      from: [{ id: "system", verb: "fails when", type: "causes" }],
      why: {
        beginner: "A broken bone or a painful joint makes it too sore or unstable to bear weight.",
        student: "Hip and pelvic fractures (sometimes missed on a first radiograph), vertebral fractures, inflammatory or septic arthritis, gout and severe osteoarthritis stop weight bearing through pain or instability.",
      },
      claims: ["GMP-IMM-010"],
    },
    {
      id: "acute",
      kind: "process",
      label: "Acute illness and deconditioning drain strength",
      from: [{ id: "system", verb: "fails when", type: "causes" }],
      predict: "Why does a week in bed make it harder, not easier, to get up again?",
      why: {
        beginner: "Being ill makes you weak and dizzy, and every day in bed makes muscles weaker still.",
        student: "Infection, heart failure, anaemia, dehydration and electrolyte disturbance reduce exercise tolerance; bed rest then causes muscle loss and impaired orthostatic reflexes, a self-perpetuating spiral.",
      },
      claims: ["GMP-IMM-010"],
    },
    {
      id: "mind",
      kind: "process",
      label: "Delirium, dementia, depression or fear of falling",
      from: [{ id: "system", verb: "fails when", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Confusion, low mood or fear after a fall can stop someone trying to move even when their body could.",
        student: "Delirium impairs attention and motor planning; depression reduces drive; fear of falling after a fall leads to self-restriction of activity, which then causes real weakness.",
      },
      claims: ["GMP-IMM-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "Pattern of weakness, pain or instability points to the cause",
      from: [
        { id: "neuro", verb: "shows as", type: "reveals" },
        { id: "msk", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "Examining strength, joints, balance and thinking shows which part has failed.",
        student: "Focal weakness or speech change (stroke), bilateral leg weakness with sensory level or sphincter change (cord compression), a shortened externally rotated leg (hip fracture), a hot swollen joint (septic arthritis or gout), inattention (delirium).",
      },
      claims: ["GMP-IMM-010"],
    },
    {
      id: "ck",
      kind: "lab",
      label: "Raised creatine kinase and acute kidney injury after a long lie",
      from: [{ id: "acute", verb: "is complicated by", type: "risk" }],
      why: {
        beginner: "Lying on the floor for hours damages muscle, which can harm the kidneys.",
        student: "Prolonged pressure causes muscle necrosis; released myoglobin and dehydration cause acute kidney injury, with risk of hyperkalaemia.",
      },
      claims: ["GMP-IMM-020"],
    },
    {
      id: "complic",
      kind: "complication",
      label: "Pressure ulcers, VTE, pneumonia, constipation and contractures",
      from: [
        { id: "acute", verb: "leads on to", type: "risk" },
        { id: "mind", verb: "leads on to", type: "risk" },
      ],
      why: {
        beginner: "Staying still causes skin breakdown, clots in the leg veins, chest infections and stiff joints.",
        student: "Sustained pressure over bony points causes ischaemic skin and tissue damage; venous stasis promotes thrombosis; shallow breathing and pooled secretions cause atelectasis and pneumonia; reduced gut motility, urinary retention, contractures and bone loss follow.",
      },
      claims: ["GMP-IMM-010"],
    },
    {
      id: "spiral",
      kind: "complication",
      label: "Loss of independence and hospital-acquired harm",
      from: [{ id: "complic", verb: "adds to", type: "risk" }],
      why: "Each complication further delays mobilisation; older people may not regain their previous mobility and need more care.",
      claims: ["GMP-IMM-010"],
    },
  ],
  mindMap: [
    { label: "Neurological", items: ["Stroke", "Parkinson's disease", "Spinal cord compression", "Peripheral neuropathy", "Guillain-Barre syndrome"] },
    { label: "Musculoskeletal", items: ["Hip or pelvic fracture", "Vertebral fracture", "Osteoarthritis", "Septic arthritis or gout", "Polymyalgia rheumatica"] },
    { label: "Acute illness", items: ["Infection and sepsis", "Heart failure", "Anaemia", "Dehydration and electrolyte disturbance", "Hypothyroidism"] },
    { label: "Mental state", items: ["Delirium", "Dementia", "Depression", "Fear of falling"] },
    { label: "Complications", items: ["Pressure ulcers", "Venous thromboembolism", "Hospital-acquired pneumonia", "Constipation and urinary retention", "Contractures", "Rhabdomyolysis after a long lie"] },
    { label: "Red flags", items: ["Sudden loss of mobility", "Bilateral leg weakness or sphincter change", "Unable to weight bear after a fall", "Long lie", "Signs of sepsis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden inability to walk or stand, compared with the usual level", node: "acute", presents: ["limb-weakness"] },
      { text: "Fall followed by pain in the hip or groin and inability to weight bear", node: "msk", presents: ["falls"] },
      { text: "Back pain with leg weakness, numbness or bladder or bowel change", node: "neuro", presents: ["back-pain", "altered-sensation-numbness-and-tingling"] },
      { text: "Confusion, low mood or fear of falling again", node: "mind", presents: ["confusion-acute-and-chronic", "altered-mood"] },
      { text: "Constipation or difficulty passing urine", node: "complic", presents: ["constipation-presentation", "urinary-symptoms"] },
    ],
    signs: [
      { text: "Focal weakness, rigidity, ataxia or a sensory level", node: "pattern" },
      { text: "Shortened externally rotated leg or a hot swollen joint", node: "pattern" },
      { text: "Non-blanching redness or broken skin over sacrum or heels", node: "complic", presents: ["skin-ulcer-s"] },
      { text: "Swollen tender calf; or breathlessness and tachycardia", node: "complic", presents: ["swollen-limb-s", "breathlessness"] },
      { text: "Postural drop in blood pressure", node: "acute", presents: ["low-blood-pressure"] },
    ],
    labs: [
      { text: "Raised creatine kinase, creatinine and potassium after a long lie", node: "ck", claims: ["GMP-IMM-020"] },
      { text: "Raised inflammatory markers, anaemia or electrolyte disturbance", node: "acute", claims: ["GMP-IMM-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE, observations and a full examination including skin, calves, joints, neurology and cognition",
        shows: {
          beginner: "Looks for both the cause and the damage immobility has already done.",
          student: "Sepsis, focal neurology, fracture, delirium, pressure damage and DVT; record the pre-illness mobility level for comparison.",
        },
        node: "pattern",
        claims: ["GMP-IMM-020"],
      },
      { test: "Full blood count, urea and electrolytes, calcium, glucose, CRP, creatine kinase, thyroid function, urinalysis, ECG", shows: "Infection, anaemia, dehydration, hyponatraemia, hypercalcaemia, rhabdomyolysis and arrhythmia.", node: "ck", claims: ["GMP-IMM-020"] },
      { test: "Pressure ulcer risk assessment and VTE risk assessment", shows: "Who needs pressure-relieving equipment and thromboprophylaxis.", node: "complic", claims: ["GMP-IMM-001", "GMP-IMM-020"] },
    ],
    confirmatory: [
      { test: "Radiographs of hip and pelvis after a fall; CT or MRI if pain persists with normal films", shows: "Hip, pelvic or other fracture, including occult fractures.", node: "msk", claims: ["GMP-IMM-020"] },
      { test: "Urgent CT head for suspected stroke; urgent whole-spine MRI for suspected cord compression", shows: "Infarct or haemorrhage; compressing lesion such as metastasis or disc.", node: "neuro", claims: ["GMP-IMM-020"] },
      { test: "Compression ultrasound of the leg veins if DVT suspected", shows: "Deep vein thrombosis.", node: "complic", claims: ["GMP-IMM-020"] },
    ],
    definitive: [
      { test: "Physiotherapy and occupational therapy functional assessment", shows: "Safe transfers and walking, aids and equipment needed, and goals for rehabilitation.", node: "spiral", claims: ["GMP-IMM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat the cause: sepsis, fracture, stroke, cord compression, delirium; adequate analgesia so the person can move", claims: ["GMP-IMM-020"] },
      { action: "After a long lie: intravenous fluids, monitor renal function and potassium, check for hypothermia and pressure damage", claims: ["GMP-IMM-020"] },
    ],
    firstLine: [
      { action: "Early mobilisation with physiotherapy as soon as safe; sit out of bed, regular walking with aids", claims: ["GMP-IMM-001", "GMP-IMM-020"] },
      { action: "Pressure ulcer prevention: regular repositioning, pressure-relieving mattress and cushions, skin inspection, nutrition and continence care", claims: ["GMP-IMM-002"] },
      { action: "VTE and bleeding risk assessment on admission; for acutely ill medical patients whose VTE risk outweighs bleeding risk, LMWH for at least 7 days (fondaparinux if contraindicated), started within 14 hours; no anti-embolism stockings in acute stroke (consider intermittent pneumatic compression) or with arterial disease or neuropathy", claims: ["GMP-IMM-001"] },
    ],
    definitive: [
      { action: "Prevent other complications: breathing exercises, bowel care, bladder monitoring, joint range exercises, medicine review", claims: ["GMP-IMM-020"] },
      { action: "Rehabilitation and home adaptations; address fear of falling, mood and nutrition", claims: ["GMP-IMM-020"] },
    ],
    escalation: [
      { action: "Suspected cord compression or stroke: urgent specialist pathway. Hip fracture: orthopaedic and orthogeriatric care. Persisting dependency: social care and community rehabilitation", claims: ["GMP-IMM-020"] },
    ],
  },
  reasoning: [
    { answer: "Mobility needs motor control, nerves, muscle strength, joints, balance, blood pressure control on standing, cognition and motivation, maintained by regular loading." },
    { answer: "Neurological failure, pain or structural failure, acute illness with deconditioning, or delirium, dementia, depression and fear stop the person moving." },
    { answer: "Immobility itself causes pressure ulcers, VTE, pneumonia, constipation, retention, contractures, deconditioning and, after a long lie, rhabdomyolysis." },
    { answer: "A fall in mobility from a known baseline; the time course, pain, weakness pattern, confusion and bladder or bowel symptoms point to the cause." },
    { answer: "Most likely: acute illness with deconditioning in frailty, and osteoarthritis. Dangerous: hip fracture, stroke, spinal cord compression, sepsis, septic arthritis. Also Parkinson's disease, depression and medicines." },
    { answer: "Sudden loss of mobility, bilateral leg weakness or sphincter change, inability to weight bear after a fall, a long lie, sepsis." },
    { answer: "Treat the cause, give analgesia, prevent complications (pressure care, thromboprophylaxis, bowel and bladder care) and mobilise early." },
    { answer: "A fracture or cord compression needs surgery; the pre-illness baseline and the person's wishes set rehabilitation goals." },
  ],
  twist: {
    change: "The same man now has back pain, cannot lift either leg against gravity, has numbness below the umbilicus and has not passed urine for 12 hours.",
    consequence: "Spinal cord compression becomes the priority. He needs urgent whole-spine MRI, bladder assessment and catheterisation, and immediate referral to the spinal or oncology pathway.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a week of bed rest during a chest infection can leave an older man unable to stand even after the infection has cleared.",
      prompt: "Think about muscle, blood pressure reflexes and confidence.",
      keyPoints: ["Unloading reduces muscle protein synthesis", "Strength falls within days, faster in older people", "Orthostatic reflexes weaken, so standing causes dizziness", "Fear and low confidence reduce attempts", "Spiral of less movement and more weakness"],
      model: "Without load, muscle protein synthesis falls and strength declines within days, faster in older muscle. Baroreflex and fluid adaptations weaken, so standing causes postural hypotension and dizziness. Each failed attempt erodes confidence, so he moves less, and the weakness deepens: a spiral that outlasts the infection.",
      rule: "Bed rest is not rest: it is a treatment with side effects.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman with known breast cancer has two weeks of worsening back pain and today cannot walk. She has numbness in both legs and new urinary retention.",
      prompt: "What is the most dangerous cause of her immobility?",
      keyPoints: ["Known cancer with back pain", "Bilateral leg weakness", "Sensory loss in both legs", "Sphincter disturbance", "Metastatic spinal cord compression"],
      model: "Metastatic spinal cord compression. She needs urgent whole-spine MRI, corticosteroids and urgent oncology and spinal surgical review, because function at the time of treatment largely determines outcome.",
      answerLabel: "Spinal cord compression",
      rule: "Cancer, back pain, weak legs: scan the spine today.",
    },
    q3: {
      kind: "discrimination",
      stem: "An 84-year-old woman fell at home and now cannot weight bear. Her right leg is shortened and externally rotated. She is alert with no new confusion.",
      lead: "Which is the most likely cause of her immobility?",
      options: [
        { text: "Fractured neck of femur", why: "Correct. A fall, inability to weight bear and a shortened externally rotated leg are classic." },
        { text: "Stroke", why: "Would cause focal neurological signs, not a shortened rotated leg.", errorType: "discrimination" },
        { text: "Delirium from infection", why: "She is alert and has a clear mechanical sign.", errorType: "reading" },
        { text: "Osteoarthritis of the hip", why: "Chronic and does not cause sudden shortening and rotation.", errorType: "discrimination" },
        { text: "Deconditioning", why: "Gradual, and no deformity.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Look for the mechanical sign: shortening and external rotation after a fall mean a hip fracture until imaging says otherwise.",
      rule: "Fall, short and rotated: broken hip.",
    },
    q4: {
      kind: "investigation",
      stem: "An 80-year-old man was found on the floor after lying there overnight. He is dehydrated and his urine is dark brown, with blood on dipstick but no red cells on microscopy.",
      lead: "Which blood test best confirms the likely complication?",
      options: [
        { text: "Creatine kinase", why: "Correct. A markedly raised level confirms rhabdomyolysis from the long lie." },
        { text: "Troponin", why: "Measures cardiac injury, not skeletal muscle breakdown.", errorType: "knowledge" },
        { text: "D-dimer", why: "Non-specific and raised in many older inpatients.", errorType: "application" },
        { text: "Thyroid function", why: "Not the cause of brown urine after a long lie.", errorType: "knowledge" },
        { text: "Blood cultures", why: "Useful if septic, but do not explain the urine finding.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Dipstick blood without red cells suggests myoglobin; creatine kinase confirms muscle breakdown, and renal function and potassium show its effects.",
      rule: "Long lie, brown urine: check CK.",
    },
    q5: {
      kind: "management",
      stem: "A 76-year-old woman is admitted with pneumonia. She is drowsy, spends most of the day in bed, and her skin over the sacrum is red but intact and does not blanch.",
      lead: "What is the most appropriate step for the skin finding?",
      options: [
        { text: "Regular repositioning and a pressure-relieving mattress, with skin and nutrition review", why: "Correct. Non-blanching redness is early pressure damage; relieve pressure now to stop it progressing." },
        { text: "Massage the area to improve blood flow", why: "Massage can worsen tissue damage.", errorType: "knowledge" },
        { text: "Topical antibiotic cream", why: "There is no infection; the problem is pressure.", errorType: "mechanism" },
        { text: "Wait until the skin breaks before acting", why: "Prevention is the point; damage starts under intact skin.", errorType: "sequencing" },
        { text: "Keep her in bed until the pneumonia resolves", why: "Prolonged bed rest worsens pressure damage and deconditioning.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Non-blanching erythema is a category 1 pressure ulcer: the tissue is already injured, and offloading prevents progression.",
      rule: "Red and not blanching: take the pressure off.",
      safetyCritical: true,
    },
  },
  levels: {
    "Mobility depends on brain, nerves, muscle, joints, circulation and will": { beginner: "Moving needs many parts working" },
    "Neurological failure (stroke, Parkinson's disease, cord compression)": { beginner: "Brain, spine or nerve problem" },
    "Pain or structural failure (fracture, arthritis)": { beginner: "Broken bone or painful joint" },
    "Acute illness and deconditioning drain strength": { beginner: "Illness and bed rest weaken" },
    "Delirium, dementia, depression or fear of falling": { beginner: "Confusion, low mood or fear" },
    "Pattern of weakness, pain or instability points to the cause": { beginner: "Examination shows the cause" },
    "Raised creatine kinase and acute kidney injury after a long lie": { beginner: "Muscle damage after lying on the floor" },
    "Pressure ulcers, VTE, pneumonia, constipation and contractures": { beginner: "Sores, clots and chest infections" },
    "Loss of independence and hospital-acquired harm": { beginner: "Not getting back on their feet" },
  },
  enquiry: {
    opening: "Bed rest was once a routine treatment for many illnesses; it is now seen as a risk in itself.",
    questions: [
      {
        question: "How early is it safe to mobilise people after acute illness or injury?",
        status: "debated",
        answer: {
          beginner: "For most people, getting up early helps. For a few, such as some people very early after a stroke, moving too much too soon may not help, so timing is tailored.",
          student: "Early mobilisation after hip fracture surgery and during general medical admissions is associated with better function and fewer complications. After acute stroke, very early intensive mobilisation has not shown clear benefit, so the timing and dose of mobilisation differ by condition.",
          advanced: "Much of the evidence for early mobilisation is observational and confounded, because fitter patients mobilise earlier. Trials differ in what 'early' means and how intense the activity is, so a single rule across conditions is not supported.",
        },
        discriminate: "In acute medical admissions of frail older people, does a structured early mobility programme improve function at three months compared with usual care?",
        limits: "Confounding by illness severity and varied definitions of early mobilisation.",
        claims: ["GMP-IMM-010"],
      },
    ],
  },
  sources: [S.cg179, S.ng89, S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-IMM-010", text: "Components of normal mobility; neurological, musculoskeletal, acute illness, deconditioning, cognitive and psychological causes of immobility; examination patterns pointing to cause; complications of immobility (pressure ulcers, VTE, pneumonia, constipation, retention, contractures, bone loss, rhabdomyolysis after a long lie); evidence on timing of mobilisation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-IMM-001", text: "NG89: assess all admitted medical, surgical and trauma patients for VTE and bleeding risk as soon as possible (by first consultant review) with a published tool, and reassess at consultant review or when the condition changes. Acutely ill medical patients whose VTE risk outweighs bleeding risk: pharmacological prophylaxis for at least 7 days, LMWH first line or fondaparinux if contraindicated, started within 14 hours of the decision to admit. Do not offer anti-embolism stockings with peripheral arterial disease or bypass, peripheral neuropathy or sensory loss, fragile skin, severe leg oedema or ill-fitting legs, or after acute stroke (consider intermittent pneumatic compression within 3 days for immobile stroke patients, for 30 days or until mobile or discharged). Encourage early mobilisation and avoid dehydration.", source: "nice-ng89", locator: "NG89 1.1.1 to 1.1.8, 1.3.1 to 1.3.15, 1.4.2 to 1.4.6", review: "unreviewed" },
    { id: "GMP-IMM-002", text: "NICE CG179: document pressure ulcer risk on admission or with risk factors, supported by a validated scale (Braden, Waterlow or Norton), reassessed when clinical status changes; skin assessment for those at high risk, checking whether erythema blanches. Reposition at least every 6 hours if at risk and every 4 hours if at high risk; no skin massage; heel offloading; high-specification foam mattress on admission to hospital and for high risk; barrier preparations for moisture damage. For an ulcer: document surface area and category with a validated tool; dietitian assessment, with supplements only for nutritional deficiency; high-specification foam mattress, dynamic surface if not enough; debridement when assessed as needed; moist-healing dressings for category 2 to 4, no gauze; systemic antibiotics only for clinical infection, never on a positive culture alone; no routine topical antiseptics; negative pressure therapy only to reduce dressing changes.", source: "nice-cg179", locator: "Recommendations 1.1.2 to 1.1.13, 1.1.15, 1.1.18, 1.4.1, 1.4.3 to 1.4.5, 1.4.7, 1.4.9, 1.4.13, 1.4.15, 1.4.16, 1.4.18, 1.4.20 to 1.4.22, 1.4.24, 1.4.25", review: "unreviewed" },
    { id: "GMP-IMM-020", text: "ABCDE and full examination with baseline mobility; bloods including creatine kinase, urinalysis and ECG; pressure ulcer and VTE risk assessment; hip and pelvic imaging with CT or MRI for occult fracture; urgent CT head for stroke and whole-spine MRI for cord compression; compression ultrasound for DVT; physiotherapy and occupational therapy assessment; analgesia; fluids and monitoring after a long lie; early mobilisation; repositioning and pressure-relieving equipment; thromboprophylaxis after risk assessment; bowel, bladder and chest care; rehabilitation; referral pathways. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
