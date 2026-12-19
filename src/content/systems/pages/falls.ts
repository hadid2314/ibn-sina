import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Falls: how balance and posture are maintained, and how gait and balance disorders, blood pressure and cardiac
 * causes, medicines and acute illness combine to cause falls, especially in older people; the injuries and long-lie
 * complications; and multifactorial assessment. Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const falls: TopicPage = {
  slug: "falls",
  vignette: {
    text:
      "An 84-year-old woman is brought in after being found on her kitchen floor by a carer this morning; she thinks she fell during the night on the way to the toilet and could not get up. She has had two other falls this year. She takes amlodipine, doxazosin, furosemide, zopiclone at night and amitriptyline for leg pain, and has poor eyesight from cataracts. She is drowsy, her left leg is painful but not shortened, and her urine is dark.",
    question: "Why does she keep falling, what harm has this fall done, and what should be done first?",
    reveal:
      "Her falls are multifactorial: several medicines that lower blood pressure or sedate (doxazosin, amlodipine, furosemide, zopiclone, amitriptyline), probable orthostatic hypotension on rising at night, nocturia, poor vision and likely frailty. A long lie risks rhabdomyolysis, acute kidney injury, pressure damage, hypothermia, dehydration and pneumonia, so check CK, renal function, temperature and skin. Look for injury (hip and pelvic X-ray, head injury assessment), check for an acute cause (infection, arrhythmia, stroke, glucose), and record lying and standing blood pressure and an ECG. Then plan a multifactorial falls assessment: medicine review, strength and balance work, vision, continence, home hazards and bone health.",
  },
  summary: {
    beginner:
      "A fall is ending up on the ground by accident. Staying upright needs good eyes, balance organs in the ears, feeling in the feet, strong muscles, a working brain and steady blood pressure. In older people, falls usually come from several small problems added together, such as weak legs, a dizzy spell on standing and sleeping tablets. Falls cause broken bones, especially hips, and lying on the floor for hours can harm the kidneys and skin.",
    student:
      "Falls in older people are usually multifactorial: intrinsic factors (gait and balance disorders, muscle weakness, sensory loss, cognitive impairment, orthostatic hypotension, cardiac arrhythmia, continence problems), medicines (sedatives, antidepressants, antipsychotics, antihypertensives, diuretics, polypharmacy) and acute illness (infection, delirium, stroke), interacting with environmental hazards. Distinguish a trip or mechanical fall from a fall with loss of consciousness (syncope, seizure) or a fall caused by acute illness. Acute care: injury (fragility fracture, head injury, especially on anticoagulants), long-lie complications (rhabdomyolysis, acute kidney injury, pressure ulcers, hypothermia) and the underlying cause. Then a multifactorial falls risk assessment with targeted interventions: medicine review, strength and balance training, home hazard assessment, vision and continence care, and bone health assessment.",
    advanced:
      "'Mechanical fall' is often a premature label: older people frequently cannot recall loss of consciousness, so syncope can masquerade as a trip. Each risk factor alone adds modestly, but risk rises steeply with the number of factors, which is why multifactorial interventions target several at once. Fear of falling reduces activity, causing deconditioning and further falls, a cycle that rehabilitation must break.",
  },
  normal: {
    beginner: "The brain combines what the eyes see, what the inner ear senses and what the feet feel, then tells the muscles how to keep you upright.",
    student:
      "Postural control integrates visual, vestibular and proprioceptive input in the brainstem, cerebellum and basal ganglia, producing automatic corrective responses through adequate muscle strength. Cerebral perfusion on standing depends on the baroreflex, and attention and executive function let people walk safely while doing other tasks.",
    advanced: "Ageing reduces each input and slows corrective reactions, so reserve is lost and a single extra stress (a new drug, an infection) can tip the system into falling.",
  },
  keyPoints: [
    "Falls in older people are usually multifactorial: look for several causes, not one.",
    "Ask about loss of consciousness: a fall may be unrecognised syncope.",
    "Always check lying and standing blood pressure and review the drug chart.",
    "A long lie means checking CK, renal function, temperature and pressure areas.",
    "A fall is a marker of frailty and a trigger to assess bone health and fracture risk.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Balance needs senses, strength, brain and blood pressure",
      why: {
        beginner: "Staying upright needs sight, inner ear balance, feeling in the feet, strong legs, alertness and enough blood pressure to the brain.",
        student: "Visual, vestibular and proprioceptive input are integrated centrally and executed by muscle; cerebral perfusion on standing is maintained by the baroreflex.",
      },
      claims: ["GMP-FAL-010"],
    },
    {
      id: "gait",
      kind: "process",
      label: "Gait and balance disorder: weakness, sensory loss, neurological disease",
      from: [{ id: "balance", verb: "is lost through", type: "causes" }],
      why: {
        beginner: "Weak muscles, numb feet, poor eyesight, painful joints or conditions like Parkinson disease make it harder to stay steady.",
        student: "Sarcopenia, arthritis, peripheral neuropathy, visual impairment (cataract), vestibular disease, Parkinson disease, stroke, cerebellar disease and cognitive impairment reduce the ability to correct a stumble.",
      },
      claims: ["GMP-FAL-010"],
    },
    {
      id: "ortho",
      kind: "process",
      label: "Orthostatic hypotension or cardiac syncope",
      from: [{ id: "balance", verb: "fails when the brain is underperfused by", type: "causes" }],
      predict: "Why are falls on getting up at night particularly common?",
      why: {
        beginner: "Blood pressure may drop on standing, or the heart may briefly beat too slowly or too fast, so the person goes dizzy or blacks out.",
        student: "Antihypertensives, diuretics, alpha-blockers, dehydration and autonomic failure cause orthostatic hypotension; bradyarrhythmia, tachyarrhythmia, aortic stenosis and carotid sinus hypersensitivity cause syncope that may be reported as a fall.",
      },
      claims: ["GMP-FAL-010"],
    },
    {
      id: "drugs",
      kind: "process",
      label: "Sedating and blood pressure-lowering medicines",
      from: [{ id: "balance", verb: "is impaired by", type: "causes" }],
      why: {
        beginner: "Sleeping tablets, some antidepressants and painkillers make people drowsy and unsteady; many tablets together add up.",
        student: "Benzodiazepines and Z-drugs, antidepressants, antipsychotics, opioids, anticholinergics and antihypertensives impair alertness, reaction time or blood pressure; polypharmacy multiplies risk. Hypoglycaemia from insulin or sulfonylureas also causes falls.",
      },
      claims: ["GMP-FAL-010"],
    },
    {
      id: "acute",
      kind: "process",
      label: "Acute illness: infection, delirium, stroke, dehydration",
      from: [{ id: "balance", verb: "is suddenly overwhelmed by", type: "causes" }],
      why: {
        beginner: "A new illness such as a chest or urine infection can make an older person suddenly fall.",
        student: "Infection, dehydration, delirium, stroke, myocardial infarction, anaemia and electrolyte disturbance reduce reserve; a new fall can be the only sign of acute illness in frailty.",
      },
      claims: ["GMP-FAL-010"],
    },
    {
      id: "fall",
      kind: "symptom",
      label: "Fall, often with an unclear story or unable to get up",
      from: [
        { id: "gait", verb: "leads to", type: "causes" },
        { id: "ortho", verb: "leads to", type: "causes" },
        { id: "drugs", verb: "leads to", type: "causes" },
        { id: "acute", verb: "leads to", type: "causes" },
      ],
      why: {
        beginner: "The person trips, slips, feels dizzy or simply finds themselves on the floor, and may not remember how.",
        student: "Ask about activity, prodrome, loss of consciousness, palpitations, witnessed account, ability to get up and time on the floor. Recurrent falls and inability to rise indicate higher risk.",
      },
      claims: ["GMP-FAL-010"],
    },
    {
      id: "findings",
      kind: "sign",
      label: "Postural drop, abnormal gait, poor vision, slow get-up-and-go",
      from: [
        { id: "ortho", verb: "is revealed by", type: "reveals" },
        { id: "gait", verb: "is revealed by", type: "reveals" },
      ],
      why: {
        beginner: "Measuring blood pressure lying and standing, watching the person walk and checking eyesight show which problems are present.",
        student: "Lying and standing blood pressure, gait and balance observation (for example a timed up and go test), cardiovascular and neurological examination, vision, feet and footwear, and cognitive screening identify modifiable factors.",
      },
      claims: ["GMP-FAL-010", "GMP-FAL-020"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "ECG, raised CK, kidney injury after a long lie",
      from: [
        { id: "fall", verb: "with a long lie is shown by", type: "reveals" },
        { id: "ortho", verb: "may be shown by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show muscle breakdown and kidney strain after hours on the floor; a heart tracing looks for rhythm problems.",
        student: "Prolonged pressure on muscle releases creatine kinase (CK) and myoglobin (rhabdomyolysis) with acute kidney injury and hyperkalaemia. ECG for arrhythmia or conduction disease. Full blood count, glucose, electrolytes and infection markers for acute illness.",
      },
      claims: ["GMP-FAL-010", "GMP-FAL-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Fragility fracture, head injury, long-lie harm, loss of confidence",
      from: [{ id: "fall", verb: "can cause", type: "risk" }],
      why: {
        beginner: "Falls break bones, especially the hip and wrist, cause head injuries and can leave people afraid to move.",
        student: "Osteoporotic fractures (hip, wrist, vertebra, pelvis), intracranial haemorrhage (higher risk with anticoagulants), pressure ulcers, hypothermia, pneumonia, and fear of falling leading to deconditioning, loss of independence and care home admission.",
      },
      claims: ["GMP-FAL-010"],
    },
  ],
  mindMap: [
    { label: "Gait and balance", items: ["Sarcopenia and weakness", "Arthritis and foot problems", "Peripheral neuropathy", "Visual impairment", "Parkinson disease, stroke", "Cognitive impairment"] },
    { label: "Blood pressure and heart", items: ["Orthostatic hypotension", "Bradyarrhythmia or heart block", "Tachyarrhythmia", "Aortic stenosis", "Carotid sinus hypersensitivity"] },
    { label: "Medicines", items: ["Benzodiazepines and Z-drugs", "Antidepressants and antipsychotics", "Antihypertensives and diuretics", "Opioids and anticholinergics", "Insulin and sulfonylureas", "Polypharmacy"] },
    { label: "Acute and environment", items: ["Infection and delirium", "Dehydration", "Alcohol", "Nocturia and urgency", "Poor lighting, rugs, stairs, footwear"] },
    { label: "Red flags", items: ["Loss of consciousness or palpitations", "Head injury on anticoagulant", "Cannot weight-bear", "Long lie", "New confusion or focal neurology"] },
    { label: "Key tests", items: ["Lying and standing blood pressure", "12-lead ECG", "CK and renal function after a long lie", "Glucose, full blood count, electrolytes", "Hip X-ray if pain", "Bone health assessment"] },
  ],
  presentation: {
    symptoms: [
      { text: "Dizzy or light-headed on standing, falls at night", node: "ortho", presents: ["dizziness", "low-blood-pressure"] },
      { text: "Blackout, palpitations or no memory of the fall", node: "ortho", presents: ["blackouts-and-faints", "palpitations"], claims: ["GMP-FAL-020"] },
      { text: "Unsteady walking, weak legs, numb feet, poor eyesight", node: "gait", presents: ["unsteadiness", "abnormal-gait", "vision-change-loss-acute-and-gradual"] },
      { text: "Recently started or increased sedative or blood pressure tablets", node: "drugs" },
      { text: "New confusion, fever, cough or urinary symptoms", node: "acute", presents: ["confusion-acute-and-chronic", "fever"] },
      { text: "Unable to get up, long time on the floor", node: "fall", presents: ["immobility"] },
    ],
    signs: [
      { text: "Fall in blood pressure on standing", node: "findings", claims: ["GMP-FAL-020"] },
      { text: "Shuffling, broad-based or antalgic gait; slow to rise and turn", node: "findings", presents: ["abnormal-gait", "frailty"] },
      { text: "Shortened, externally rotated leg; cannot weight-bear", node: "harm", presents: ["minor-trauma"] },
      { text: "Head wound, bruising, reduced consciousness", node: "harm", presents: ["head-injury"] },
      { text: "Pressure damage, hypothermia, dehydration after a long lie", node: "labs" },
    ],
    labs: [
      { text: "Raised CK, acute kidney injury, hyperkalaemia", node: "labs", claims: ["GMP-FAL-020"] },
      { text: "ECG: heart block, bradycardia, atrial fibrillation", node: "ortho" },
      { text: "Low glucose, anaemia, hyponatraemia, raised inflammatory markers", node: "acute" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History (including witness), full examination for injury, lying and standing blood pressure",
        shows: {
          beginner: "What happened before and during the fall, any injuries, and whether blood pressure drops on standing.",
          student: "Prodrome, loss of consciousness, palpitations, time on the floor, previous falls, medicines and alcohol. Check head, hips, pelvis, wrists and spine. A sustained postural drop confirms orthostatic hypotension.",
        },
        node: "findings",
        claims: ["GMP-FAL-020"],
      },
      { test: "12-lead ECG, capillary glucose, full blood count, renal function, electrolytes, CK, bone profile; urinalysis only if symptoms", shows: "Arrhythmia, hypoglycaemia, anaemia, kidney injury, rhabdomyolysis, hyponatraemia, infection.", node: "labs", claims: ["GMP-FAL-020"] },
      { test: "Imaging for injury: hip and pelvis X-ray for pain on weight-bearing; CT head by head injury criteria, with a low threshold on anticoagulants", shows: "Fracture or intracranial bleeding; MRI or CT if X-ray is normal but a hip fracture is still suspected.", node: "harm", claims: ["GMP-FAL-020"] },
    ],
    confirmatory: [
      { test: "Multifactorial falls risk assessment by trained staff", shows: "Gait, balance and strength, vision, cognition, continence, feet and footwear, home hazards, fear of falling and medicine review.", node: "findings", claims: ["GMP-FAL-001"] },
      { test: "Ambulatory ECG or cardiology review if unexplained falls or syncope", shows: "Intermittent bradyarrhythmia or tachyarrhythmia.", node: "ortho", claims: ["GMP-FAL-020"] },
    ],
    definitive: [
      { test: "Bone health assessment: fracture risk calculation and bone density scan where indicated", shows: "Osteoporosis that warrants treatment to reduce fracture risk.", node: "harm", claims: ["GMP-FAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment, treat injuries and pain, check glucose; manage a long lie with fluids, warming, pressure area care and monitoring of kidney function and potassium", claims: ["GMP-FAL-020"] },
      { action: "Treat the acute cause found: infection, arrhythmia, dehydration, hypoglycaemia", claims: ["GMP-FAL-020"] },
    ],
    firstLine: [
      { action: "Medicine review: stop or reduce sedatives, anticholinergics and unnecessary antihypertensives, especially alpha-blockers", claims: ["GMP-FAL-001"] },
      { action: "Strength and balance training programme and physiotherapy; occupational therapy home hazard assessment and adaptations", claims: ["GMP-FAL-001"] },
      { action: "Vision assessment and cataract surgery where appropriate; manage continence and nocturia; footwear advice", claims: ["GMP-FAL-001", "GMP-FAL-020"] },
    ],
    definitive: [
      { action: "Bone protection when indicated by fracture risk; surgery for hip fracture with orthogeriatric care", claims: ["GMP-FAL-020"] },
      { action: "Pacing for heart block or carotid sinus hypersensitivity found on specialist assessment", claims: ["GMP-FAL-020"] },
    ],
    escalation: [
      { action: "Head injury in someone on anticoagulants, reduced consciousness, or a suspected hip fracture: urgent imaging and specialist referral", claims: ["GMP-FAL-020"] },
      { action: "Recurrent or unexplained falls: refer to a specialist falls service; arrange a pendant alarm and advice on how to get up or summon help", claims: ["GMP-FAL-001", "GMP-FAL-020"] },
    ],
  },
  reasoning: [
    { answer: "Balance relies on vision, vestibular and proprioceptive input, central integration, muscle strength and cerebral perfusion on standing." },
    { answer: "Gait and balance disorders, orthostatic hypotension or arrhythmia, sedating and blood pressure-lowering medicines and acute illness each erode reserve, and usually several combine." },
    { answer: "The person falls; injury (fracture, head injury), long-lie harm (rhabdomyolysis, kidney injury, pressure damage, hypothermia) and fear of falling with deconditioning follow." },
    { answer: "A fall, sometimes recurrent, sometimes with an unclear story or inability to get up; dizziness on standing, unsteady gait, confusion or blackout may be described." },
    { answer: "Most likely: multifactorial gait and balance problems with medicines, orthostatic hypotension, acute infection. Most dangerous: arrhythmia or cardiac syncope, stroke, intracranial bleeding, hip fracture, sepsis." },
    { answer: "Loss of consciousness or palpitations, head injury on an anticoagulant, inability to weight-bear, a long lie, new confusion or focal neurology." },
    { answer: "Treat injuries and acute causes first, then reduce risk factors one by one: medicines, strength and balance, home, vision, continence and bones." },
    { answer: "A cardiac cause moves care to cardiology; a fracture to orthopaedics and orthogeriatrics; frailty and cognition shape goals, support at home and the balance of benefit and burden." },
  ],
  twist: {
    change: "The same woman says she was walking to the kitchen in the daytime and the next thing she knew she was on the floor; her pulse is 38 per minute and the ECG shows complete heart block.",
    consequence: "This is a cardiac syncope presenting as a fall: she needs cardiac monitoring, review of rate-slowing drugs and urgent cardiology for pacing, not just a falls clinic referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an older person on doxazosin and furosemide is likely to fall when getting up to pass urine at night.",
      prompt: "Think about blood pressure, volume and the baroreflex on standing.",
      keyPoints: ["Standing pools blood in the legs", "Ageing blunts the baroreflex", "Alpha-blocker prevents vasoconstriction", "Diuretic reduces circulating volume and causes nocturia", "Cerebral hypoperfusion causes dizziness and falls"],
      model: "On standing, blood pools in the legs and venous return falls. In older people the baroreflex is slower, the alpha-blocker stops the vessels constricting, and the diuretic reduces circulating volume and causes the need to get up at night. Blood pressure falls, the brain is briefly underperfused, and she becomes dizzy and falls, often in the dark and in a hurry.",
      rule: "Night-time falls: think pressure, pills and bladder.",
    },
    q2: {
      kind: "recognition",
      stem: "An 81-year-old man on apixaban fell and hit his head yesterday. Today he is more drowsy and confused, with a new headache.",
      prompt: "What is the most dangerous likely cause and what does he need?",
      keyPoints: ["Head injury", "Anticoagulated", "Delayed drowsiness and confusion", "Intracranial haemorrhage (subdural)", "Urgent CT head and anticoagulant reversal discussion"],
      model: "An intracranial haemorrhage, typically a subdural haematoma, made more likely by anticoagulation. He needs urgent CT head, assessment of consciousness, and senior advice on stopping and reversing the anticoagulant with neurosurgical input if a bleed is found.",
      answerLabel: "Intracranial haemorrhage",
      rule: "Fall plus anticoagulant plus head injury: image the head.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 79-year-old man has had three falls in a month. Each happened within a minute of standing up. He feels light-headed first and recovers on sitting down. He started tamsulosin six weeks ago. His ECG is normal.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Orthostatic hypotension from the alpha-blocker", why: "Correct. Falls soon after standing, with a prodrome, after starting tamsulosin." },
        { text: "Complete heart block", why: "Would cause abrupt blackouts regardless of posture, and the ECG is normal.", errorType: "discrimination" },
        { text: "Benign paroxysmal positional vertigo", why: "Causes spinning with head movements, not light-headedness on standing.", errorType: "discrimination" },
        { text: "Parkinson disease", why: "Can cause falls and autonomic failure, but the timing with the new drug fits better.", errorType: "application" },
        { text: "Vasovagal syncope", why: "Needs a typical trigger such as prolonged standing, pain or heat, not simply rising.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The link to posture and the new drug point to orthostatic hypotension; confirm with lying and standing blood pressure.",
      rule: "New drug plus postural falls: suspect orthostatic hypotension.",
    },
    q4: {
      kind: "investigation",
      stem: "An 86-year-old woman was found on the floor after lying there overnight. She is alert, with bruising over her hip and shoulder, and dark urine.",
      lead: "Which blood test is most important for this long lie?",
      options: [
        { text: "Creatine kinase with renal function and potassium", why: "Correct. Detects rhabdomyolysis, acute kidney injury and hyperkalaemia." },
        { text: "Thyroid function tests", why: "Not urgent and does not detect long-lie harm.", errorType: "application" },
        { text: "Vitamin D level", why: "Relevant to bone health later, not to the acute risk.", errorType: "sequencing" },
        { text: "D-dimer", why: "Not indicated without features of thromboembolism and nearly always raised after injury.", errorType: "application" },
        { text: "Serum ferritin", why: "Does not assess the acute complications of a long lie.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Muscle compressed for hours breaks down, releasing CK, myoglobin and potassium that can injure the kidneys.",
      rule: "Long lie: check CK and kidneys.",
    },
    q5: {
      kind: "management",
      stem: "A 77-year-old woman has had two falls this year without injury. Examination shows weak hip muscles and slow gait. Lying and standing blood pressure is normal. She takes zopiclone nightly.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Multifactorial falls assessment with a strength and balance programme and a plan to reduce the zopiclone", why: "Correct. Address the modifiable factors found: weakness and a sedative." },
        { text: "Start fludrocortisone", why: "There is no orthostatic hypotension.", errorType: "reading" },
        { text: "Arrange an MRI brain", why: "Nothing suggests a structural brain cause.", errorType: "application" },
        { text: "Advise her to stay indoors and rest more", why: "Inactivity worsens weakness and increases falls.", errorType: "mechanism" },
        { text: "Prescribe a walking frame and discharge with no further assessment", why: "Misses the other modifiable risk factors and bone health.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Falls prevention targets each modifiable factor; exercise for strength and balance is central and sedatives should be withdrawn gradually where possible.",
      rule: "Recurrent falls: assess everything, fix what you can.",
      safetyCritical: true,
    },
  },
  levels: {
    "Balance needs senses, strength, brain and blood pressure": { beginner: "Staying upright needs many systems" },
    "Gait and balance disorder: weakness, sensory loss, neurological disease": { beginner: "Weak, unsteady or poor-sighted" },
    "Orthostatic hypotension or cardiac syncope": { beginner: "Blood pressure or heart problem" },
    "Sedating and blood pressure-lowering medicines": { beginner: "Medicines that cause falls" },
    "Acute illness: infection, delirium, stroke, dehydration": { beginner: "A new illness" },
    "Fall, often with an unclear story or unable to get up": { beginner: "The fall" },
    "Postural drop, abnormal gait, poor vision, slow get-up-and-go": { beginner: "What the examination finds" },
    "ECG, raised CK, kidney injury after a long lie": { beginner: "Tests after the fall" },
    "Fragility fracture, head injury, long-lie harm, loss of confidence": { beginner: "Broken bones and other harm" },
  },
  enquiry: {
    opening: "Many medicines are linked with falls in observational studies, yet stopping them does not always reduce falls as much as expected.",
    questions: [
      {
        question: "Does deprescribing fall-risk medicines actually prevent falls?",
        status: "debated",
        answer: {
          beginner: "It seems sensible and sometimes helps, but studies have given mixed answers.",
          student: "Gradual withdrawal of psychotropic medicines reduced falls in some trials, but adherence to withdrawal was poor and other deprescribing studies showed small or no effects. Medicine review remains part of multifactorial assessment.",
          advanced: "Confounding by indication (the illness the drug treats also causes falls) inflates observational associations, and withdrawal effects can themselves cause instability.",
        },
        discriminate: "Do falls fall when a drug is withdrawn and the condition it treated remains controlled?",
        limits: "Trials are small, populations differ, and people often restart the medicines.",
        claims: ["GMP-FAL-010"],
      },
    ],
  },
  sources: [S.cksFalls, S.ukGuidance, S.textbook],
  claims: [
    { id: "GMP-FAL-010", text: "Postural control and cerebral perfusion on standing; gait and balance disorders, orthostatic hypotension, cardiac syncope, sedating and antihypertensive medicines and acute illness as causes of falls; long-lie rhabdomyolysis and kidney injury; fragility fracture, intracranial haemorrhage and fear of falling as consequences; and evidence on deprescribing. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GMP-FAL-001", text: "A simple fall results from chronic impairment of cognition, vision, balance or mobility, unlike a collapse from an acute medical problem. Falls are common from 65 and rise with age. A previous fall is one of the strongest risk factors, so ask older people in regular contact with health care about falls in the past year. Other risks: arthritis, diabetes, incontinence, stroke, syncope, Parkinson disease, weakness, poor balance, visual or cognitive impairment, depression, alcohol, polypharmacy and fall-risk drugs, and home hazards. 40 to 60% of falls cause major lacerations, brain injury or fractures. Assess gait and balance in those presenting after a fall, with recurrent falls or other risk factors; offer a comprehensive falls assessment and management programme to those with falls in the past year who meet criteria: strength and balance training, home hazard assessment, vision assessment and medication review or withdrawal. Gait or balance problems without referral criteria: falls prevention exercise and consider home hazard assessment; others: reassess at least yearly.", source: "nice-cks-falls-assessment", locator: "Summary", review: "unreviewed" },
    { id: "GMP-FAL-020", text: "Assessment after a fall: history including loss of consciousness, injury examination, lying and standing blood pressure, ECG, glucose, bloods and CK; imaging for hip fracture and head injury with a low threshold on anticoagulants; long-lie care; multifactorial falls risk assessment; medicine review; strength and balance training; home hazard assessment; vision, continence and footwear; bone health assessment and treatment; specialist falls service and cardiology referral; pendant alarms. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
