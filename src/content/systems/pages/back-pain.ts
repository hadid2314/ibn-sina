import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Back pain: how spinal structures generate pain, and how to separate common non-specific mechanical pain from
 * nerve root pain, inflammatory back pain and serious pathology (cauda equina syndrome, metastatic spinal cord
 * compression, infection, fracture, referred vascular pain). Teaching draft, not clinically reviewed. Investigation
 * and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const backPain: TopicPage = {
  slug: "back-pain",
  vignette: {
    text:
      "A 68-year-old man treated for prostate cancer three years ago sees his GP with six weeks of worsening pain in the middle of his back. It is worse lying flat at night and keeps him awake. Over the last two days his legs have felt heavy and he has been unsteady walking. He has lost weight. There is tenderness over a thoracic spinous process.",
    question: "What is the most likely cause, and what must happen today?",
    reveal:
      "Metastatic spinal cord compression is the leading concern: thoracic pain, night pain, a past cancer that spreads to bone, weight loss and new leg weakness with unsteadiness. A vertebral metastasis is collapsing or growing into the spinal canal and squeezing the cord. This is an emergency: same-day discussion with the acute oncology or metastatic spinal cord compression service, urgent whole-spine MRI, corticosteroids as directed, and lying flat with spinal precautions if the spine may be unstable. Function at the time of treatment largely predicts function afterwards, so speed matters.",
  },
  summary: {
    beginner:
      "Most back pain comes from strained muscles, joints and discs and gets better on its own with keeping active. A smaller group has a trapped nerve, which sends pain down the leg. A few people have something serious: pressure on the nerves at the bottom of the spine affecting the bladder and bowel, cancer or infection in the spine, a fracture, or pain spreading from the main artery or kidney. Warning signs in the story and examination decide who needs an urgent scan.",
    student:
      "Back pain is classified as non-specific (mechanical) low back pain, radicular pain (sciatica from nerve root compression, usually a disc prolapse), inflammatory back pain (axial spondyloarthritis) and specific serious pathology. Red flags: cauda equina syndrome (saddle anaesthesia, bladder or bowel dysfunction, bilateral sciatica, sexual dysfunction), malignancy (past cancer, night pain, weight loss, thoracic pain), infection (fever, immunosuppression, injecting drug use), fracture (osteoporosis, corticosteroids, trauma) and referred pain from an abdominal aortic aneurysm (AAA) or the kidney. Non-specific pain needs no imaging; it is managed with reassurance, staying active and simple analgesia. Suspected cauda equina syndrome or cord compression needs emergency MRI.",
    advanced:
      "Imaging findings such as disc degeneration and bulges are common in people without pain, so scans in non-specific back pain find incidental changes, drive unnecessary intervention and do not improve outcome. Pain persistence is predicted more by psychosocial factors (fear-avoidance, low mood, work factors) than by structural findings, which is why risk stratification tools guide how much support to give. Cauda equina syndrome is a clinical diagnosis with poor sensitivity of individual symptoms, so the threshold for emergency MRI is deliberately low.",
  },
  normal: {
    beginner: "The spine is a stack of bones with cushions (discs) between them, held by ligaments and muscles, with nerves running through and out of it. Many of these parts can send pain signals.",
    student:
      "Pain-sensitive structures include the outer annulus of the disc, facet joints, ligaments, paraspinal muscles, vertebral periosteum and the dura and nerve roots. The spinal cord usually ends around the upper lumbar levels; below it the cauda equina carries lumbosacral roots to the legs, bladder, bowel and perineum.",
    advanced: "Somatic referred pain from spinal structures is deep and poorly localised into the buttock and thigh; radicular pain from an inflamed root is sharp, follows a dermatome and often reaches below the knee.",
  },
  keyPoints: [
    "Most back pain is non-specific and settles; keep active, avoid routine imaging.",
    "Leg pain beyond the knee in a dermatome: nerve root (radicular) pain.",
    "Saddle numbness, bladder or bowel change, or bilateral sciatica: suspect cauda equina syndrome, emergency MRI.",
    "Past cancer with new back pain, especially thoracic or night pain: think spinal metastasis.",
    "Young adult with gradual pain, morning stiffness and improvement with exercise: think axial spondyloarthritis.",
  ],
  mechanism: [
    {
      id: "spine",
      kind: "trigger",
      label: "Pain-sensitive structures of the spine (disc, facet joints, ligaments, muscles, nerve roots)",
      why: {
        beginner: "Many parts of the back can hurt: muscles, joints, discs, bones and nerves.",
        student: "Nociceptors in the annulus, facet capsules, ligaments, muscles and periosteum give deep, referred pain; inflamed or compressed nerve roots give radicular pain in a dermatome.",
      },
      claims: ["MSP-BKP-010"],
    },
    {
      id: "mech",
      kind: "process",
      label: "Mechanical strain of discs, joints and muscles (non-specific back pain)",
      from: [{ id: "spine", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "Lifting, bending or simply wear and tear irritates the back's joints and muscles.",
        student: "No single structural cause can usually be identified. Pain varies with posture and activity and eases with rest; most episodes improve over weeks, though recurrence is common.",
      },
      claims: ["MSP-BKP-010"],
    },
    {
      id: "root",
      kind: "process",
      label: "Disc prolapse or canal narrowing compresses nerve roots",
      from: [{ id: "spine", verb: "are triggered when", type: "causes" }],
      predict: "Why does a lumbar disc prolapse cause pain in the foot rather than in the back alone?",
      why: {
        beginner: "Part of a disc bulges out and presses on a nerve, which sends pain down the leg.",
        student: "Nucleus pulposus herniates through the annulus and compresses and inflames a root (commonly L5 or S1). In older people, spinal stenosis from facet and ligament hypertrophy causes neurogenic claudication: leg pain on walking, eased by sitting or bending forward.",
      },
      claims: ["MSP-BKP-010"],
    },
    {
      id: "serious",
      kind: "process",
      label: "Tumour, infection or fracture destroys vertebrae",
      from: [{ id: "spine", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "Cancer spreading to the spine, infection or a broken vertebra damages the bone itself.",
        student: "Metastases (breast, prostate, lung, kidney, thyroid) and myeloma replace bone; discitis and vertebral osteomyelitis (often Staphylococcus aureus, also tuberculosis) erode disc and endplates; osteoporotic wedge fractures follow minor strain. Pain is constant, progressive and often worse at night.",
      },
      claims: ["MSP-BKP-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Inflammation at sacroiliac joints and entheses (axial spondyloarthritis)",
      from: [{ id: "spine", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "The immune system inflames the joints at the base of the spine.",
        student: "Associated with HLA-B27. Enthesitis and sacroiliitis cause gradual-onset pain in younger adults with morning stiffness, improvement with exercise rather than rest, and night pain in the second half of the night.",
      },
      claims: ["MSP-BKP-010"],
    },
    {
      id: "sciatica",
      kind: "symptom",
      label: "Dermatomal leg pain, numbness or weakness",
      from: [{ id: "root", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Shooting pain, pins and needles or weakness in one leg, often reaching the foot.",
        student: "Leg pain often worse than back pain, below the knee in a dermatome; positive straight-leg raise; reduced reflex (ankle jerk with S1) or myotomal weakness (foot drop with L5).",
      },
      claims: ["MSP-BKP-010"],
    },
    {
      id: "stiff",
      kind: "sign",
      label: "Morning stiffness easing with exercise, reduced spinal movement",
      from: [{ id: "inflam", verb: "is suggested by", type: "reveals" }],
      why: "Prolonged early-morning stiffness, alternating buttock pain, good response to NSAIDs, reduced lumbar flexion; associated uveitis, psoriasis, inflammatory bowel disease or enthesitis such as heel pain.",
      claims: ["MSP-BKP-010"],
    },
    {
      id: "mri",
      kind: "lab",
      label: "MRI shows compression, destruction or infection; raised inflammatory markers",
      from: [{ id: "serious", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A scan shows the damaged bone or squeezed nerves, and blood tests may show inflammation.",
        student: "MRI is the imaging of choice for suspected cord or cauda equina compression, infection and metastases. CRP and ESR rise in infection and inflammatory disease; calcium, alkaline phosphatase, PSA and myeloma screen support a malignant cause.",
      },
      claims: ["MSP-BKP-020"],
    },
    {
      id: "ces",
      kind: "complication",
      label: "Cauda equina syndrome or spinal cord compression",
      from: [
        { id: "root", verb: "can progress to", type: "risk" },
        { id: "serious", verb: "can cause", type: "risk" },
      ],
      why: "A large central disc or a tumour or abscess in the canal compresses many roots or the cord: saddle anaesthesia, urinary retention or incontinence, faecal incontinence, bilateral leg signs, or upper motor neurone signs and a sensory level with cord compression. Delay risks permanent paralysis and incontinence.",
      claims: ["MSP-BKP-010"],
    },
  ],
  mindMap: [
    { label: "Mechanical", items: ["Non-specific low back pain", "Disc prolapse with sciatica", "Spinal stenosis", "Spondylolisthesis", "Osteoporotic fracture"] },
    { label: "Inflammatory", items: ["Axial spondyloarthritis", "Psoriatic and enteropathic arthritis"] },
    { label: "Serious spinal", items: ["Cauda equina syndrome", "Metastases and myeloma", "Discitis and vertebral osteomyelitis", "Epidural abscess", "Traumatic fracture"] },
    { label: "Referred", items: ["Abdominal aortic aneurysm", "Renal colic and pyelonephritis", "Pancreatitis", "Aortic dissection", "Pelvic disease"] },
    { label: "Red flags", items: ["Saddle anaesthesia", "Bladder or bowel change", "Progressive neurological deficit", "Past cancer", "Fever or immunosuppression", "Night pain and weight loss", "Thoracic pain"] },
    { label: "Key tests", items: ["Neurological and perianal examination", "Bladder scan", "MRI spine", "CRP, ESR, full blood count", "Calcium, ALP, PSA, myeloma screen"] },
  ],
  presentation: {
    symptoms: [
      { text: "Back pain varying with movement and posture, no red flags", node: "mech" },
      { text: "Shooting leg pain below the knee, with numbness or pins and needles", node: "sciatica", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Saddle numbness, difficulty passing urine, incontinence or sexual dysfunction", node: "ces", presents: ["urinary-symptoms", "faecal-incontinence"], claims: ["MSP-BKP-002"] },
      { text: "Constant night pain, weight loss, past cancer or fever", node: "serious", presents: ["weight-loss", "fever", "bone-pain"] },
      { text: "Gradual pain in a young adult, morning stiffness, better with exercise", node: "stiff", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Sudden severe back or loin pain with collapse", node: "serious", presents: ["loin-pain", "shock-presentation"] },
    ],
    signs: [
      { text: "Positive straight-leg raise, dermatomal sensory loss, reduced ankle reflex or foot drop", node: "sciatica", presents: ["limb-weakness"] },
      { text: "Perianal sensory loss, reduced anal tone, palpable bladder", node: "ces" },
      { text: "Spinous process tenderness, kyphosis or loss of height", node: "serious", presents: ["musculoskeletal-deformities"] },
      { text: "Leg weakness with brisk reflexes, upgoing plantars or a sensory level", node: "ces", presents: ["abnormal-gait"] },
      { text: "Pulsatile abdominal mass or tenderness", node: "serious", presents: ["abdominal-mass"] },
    ],
    labs: [
      { text: "Raised CRP and ESR; raised white cell count in infection", node: "mri", claims: ["MSP-BKP-020"] },
      { text: "Compression, collapse or abscess on MRI", node: "mri", claims: ["MSP-BKP-020"] },
      { text: "Large post-void residual on bladder scan", node: "ces", claims: ["MSP-BKP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of red flags and full neurological examination, including perianal sensation",
        shows: {
          beginner: "Finds the few people who need an urgent scan.",
          student: "Saddle anaesthesia, sphincter change, bilateral or progressive deficit, past cancer, fever and trauma direct the pathway; document lower limb power, reflexes and sensation.",
        },
        node: "ces",
        claims: ["MSP-BKP-001", "MSP-BKP-020"],
      },
      { test: "No imaging for non-specific low back pain without red flags", shows: "Scans find common incidental changes and do not change management.", node: "mech", claims: ["MSP-BKP-001", "MSP-BKP-020"] },
      { test: "Bladder scan and urinalysis when cauda equina syndrome or renal pain is possible", shows: "Painless retention supports cauda equina syndrome; haematuria suggests renal colic.", node: "ces", claims: ["MSP-BKP-020"] },
    ],
    confirmatory: [
      { test: "Emergency MRI of the lumbar spine for suspected cauda equina syndrome; urgent whole-spine MRI for suspected metastatic cord compression", shows: "Level and cause of compression.", node: "mri", claims: ["MSP-BKP-002", "MSP-BKP-003", "MSP-BKP-020"] },
      { test: "CRP, ESR, full blood count, calcium, ALP, PSA, myeloma screen and blood cultures as indicated", shows: "Infection, inflammation or malignancy.", node: "mri", claims: ["MSP-BKP-020"] },
      { test: "Bedside ultrasound or CT if a ruptured AAA is suspected", shows: "Aneurysm and retroperitoneal blood.", node: "serious", claims: ["MSP-BKP-020"] },
    ],
    definitive: [
      { test: "MRI of the sacroiliac joints and HLA-B27 for suspected axial spondyloarthritis; biopsy for suspected infection or tumour", shows: "Sacroiliitis; organism or tissue diagnosis.", node: "inflam", claims: ["MSP-BKP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected cauda equina syndrome: emergency MRI and same-day referral to the spinal surgical team", claims: ["MSP-BKP-002", "MSP-BKP-020"] },
      { action: "Suspected metastatic cord compression: same-day contact with the acute oncology or spinal service, corticosteroids as directed, flat-lying spinal precautions if instability is suspected", claims: ["MSP-BKP-003", "MSP-BKP-020"] },
      { action: "Sudden back pain with shock in an older smoker: treat as a ruptured AAA and call the vascular team", claims: ["MSP-BKP-020"] },
    ],
    firstLine: [
      { action: "Non-specific back pain: reassurance, stay active and continue work if possible, an NSAID if suitable with gastroprotection considered; avoid long-term opioids", claims: ["MSP-BKP-001", "MSP-BKP-020"] },
      { action: "Exercise programmes and psychological support for those at risk of persistent pain, guided by a risk stratification tool", claims: ["MSP-BKP-001", "MSP-BKP-020"] },
    ],
    definitive: [
      { action: "Sciatica: analgesia and physiotherapy; spinal referral if severe or persistent pain or progressive deficit; surgery or epidural injection for selected patients", claims: ["MSP-BKP-001", "MSP-BKP-020"] },
      { action: "Infection: prolonged IV antibiotics guided by culture, drainage of an abscess. Metastases: radiotherapy or surgical stabilisation. Axial spondyloarthritis: NSAIDs, exercise and biologics via rheumatology", claims: ["MSP-BKP-020"] },
    ],
    escalation: [
      { action: "Spinal surgery for cauda equina syndrome; acute oncology for cord compression; vascular surgery for AAA; rheumatology for suspected inflammatory back pain", claims: ["MSP-BKP-020"] },
    ],
  },
  reasoning: [
    { answer: "Discs, facet joints, ligaments, muscles, bone and nerve roots each carry nociceptors; nerve roots carry sensation and power to the legs and pelvic organs." },
    { answer: "Mechanical strain, nerve root compression, inflammation at the sacroiliac joints, or destruction of bone by tumour, infection or fracture." },
    { answer: "Persistent pain and disability, or compression of the cauda equina or cord causing paralysis and loss of sphincter control." },
    { answer: "Pain pattern with movement, rest and night; leg pain in a dermatome; stiffness; systemic features; neurological and sphincter symptoms." },
    { answer: "Common: non-specific back pain, sciatica, osteoporotic fracture in older people. Dangerous: cauda equina syndrome, metastatic cord compression, discitis or epidural abscess, ruptured AAA. Also axial spondyloarthritis, renal causes and spinal stenosis." },
    { answer: "Saddle anaesthesia, bladder or bowel change, bilateral or progressive neurological deficit, past cancer, fever or immunosuppression, night pain, weight loss, trauma, sudden pain with shock." },
    { answer: "Screen for red flags; image only when they are present; keep everyone else active with simple analgesia and support." },
    { answer: "Any red flag switches to emergency imaging and specialist referral; inflammatory features switch to rheumatology." },
  ],
  twist: {
    change: "A 40-year-old with three days of sciatica now reports numbness around the anus and has not passed urine since the morning.",
    consequence: "This is suspected cauda equina syndrome: emergency MRI and same-day spinal surgical referral, not analgesia and review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a lumbar disc prolapse can cause pain, numbness and weakness in the foot.",
      prompt: "Which structure does the herniated disc press on?",
      keyPoints: ["Nucleus herniates through the annulus", "Compresses and inflames a nerve root", "Root carries sensation from a dermatome", "Root supplies a myotome and reflex", "Pain is felt in the distribution of that root"],
      model: "Herniated nucleus pulposus compresses and inflames a lumbosacral nerve root. The brain perceives the root's signals as arising from its dermatome, often down to the foot, and loss of conduction causes numbness, myotomal weakness and a reduced reflex.",
      rule: "Root pain follows the root's map.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old woman with known disc prolapse has worsening pain in both legs, numbness of the buttocks and inner thighs, and has wet herself without warning.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Bilateral sciatica", "Saddle anaesthesia", "Sphincter dysfunction", "Central disc compressing the cauda equina", "Emergency MRI"],
      model: "Cauda equina syndrome from a large central disc prolapse. Emergency MRI and same-day spinal surgical decompression to preserve bladder, bowel and sexual function.",
      answerLabel: "Cauda equina syndrome",
      rule: "Saddle plus sphincter: scan tonight.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 24-year-old man has had low back pain for several months. It is worst in the early morning with an hour of stiffness, wakes him late at night and improves with exercise. He had a painful red eye last year.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Axial spondyloarthritis", why: "Correct. Inflammatory back pain pattern with prior uveitis in a young adult." },
        { text: "Non-specific mechanical back pain", why: "Mechanical pain worsens with activity and eases with rest.", errorType: "discrimination" },
        { text: "Lumbar disc prolapse", why: "Would give dermatomal leg pain, not morning stiffness improved by exercise.", errorType: "discrimination" },
        { text: "Spinal stenosis", why: "Typical in older people, with leg pain on walking.", errorType: "knowledge" },
        { text: "Discitis", why: "Constant pain with fever; no link to uveitis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Morning stiffness, improvement with exercise, night pain and uveitis point to inflammatory back pain from axial spondyloarthritis.",
      rule: "Better with exercise, worse with rest: inflammatory.",
    },
    q4: {
      kind: "investigation",
      stem: "A 35-year-old warehouse worker has had low back pain for 5 days after lifting. There is no leg pain, no neurological deficit and no red flags.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "No imaging; clinical assessment only", why: "Correct. Non-specific back pain without red flags does not need imaging." },
        { text: "Plain radiograph of the lumbar spine", why: "Adds radiation and finds incidental changes without changing management.", errorType: "application" },
        { text: "MRI of the lumbar spine", why: "Reserved for red flags or when results would change management.", errorType: "application" },
        { text: "CRP and ESR", why: "Not needed without features of infection or inflammation.", errorType: "application" },
        { text: "Bone scan", why: "For suspected metastases, not acute mechanical pain.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Imaging in non-specific back pain does not improve outcomes; a careful history and examination are the investigation.",
      rule: "No red flags, no scan.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old man with prostate cancer has new thoracic back pain and, since yesterday, weakness of both legs with brisk reflexes.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Same-day referral to the metastatic spinal cord compression service and urgent whole-spine MRI", why: "Correct. New neurology with likely metastatic compression is an emergency." },
        { text: "Routine outpatient MRI", why: "Delay risks permanent paralysis.", errorType: "sequencing" },
        { text: "Physiotherapy and NSAIDs", why: "Treats it as mechanical pain despite red flags.", errorType: "application" },
        { text: "Plain thoracic spine radiograph and review in a week", why: "A normal radiograph does not exclude compression.", errorType: "threshold" },
        { text: "Lumbar MRI only", why: "Thoracic signs and possible multilevel disease need the whole spine imaged.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Suspected metastatic cord compression with neurological signs needs same-day specialist contact and whole-spine MRI, with corticosteroids as directed.",
      rule: "Cancer, back pain, weak legs: same day.",
      safetyCritical: true,
    },
  },
  levels: {
    "Pain-sensitive structures of the spine (disc, facet joints, ligaments, muscles, nerve roots)": { beginner: "Many parts of the back can hurt" },
    "Mechanical strain of discs, joints and muscles (non-specific back pain)": { beginner: "Strained back muscles and joints" },
    "Disc prolapse or canal narrowing compresses nerve roots": { beginner: "A disc presses on a nerve" },
    "Tumour, infection or fracture destroys vertebrae": { beginner: "Serious damage to spine bones" },
    "Inflammation at sacroiliac joints and entheses (axial spondyloarthritis)": { beginner: "Inflamed joints at the base of the spine" },
    "Dermatomal leg pain, numbness or weakness": { beginner: "Shooting pain down the leg" },
    "Morning stiffness easing with exercise, reduced spinal movement": { beginner: "Stiff in the morning, better with exercise" },
    "MRI shows compression, destruction or infection; raised inflammatory markers": { beginner: "Scan and blood tests show the cause" },
    "Cauda equina syndrome or spinal cord compression": { beginner: "Squeezed nerves to legs, bladder and bowel" },
  },
  enquiry: {
    opening: "Two people can have identical-looking discs on MRI, and one is in severe pain while the other has none.",
    questions: [
      {
        question: "Why does back pain become persistent in some people but settle in most?",
        status: "debated",
        answer: {
          beginner: "How much the back hurts and for how long depends on more than the damage: worry, mood, sleep and work all change how the body handles pain.",
          student: "Structural findings predict persistence poorly. Fear-avoidance, low mood, catastrophising and work factors are associated with persistence, which is why stratified care targets them.",
          advanced: "Central sensitisation, altered motor control and psychosocial factors interact, and it is unclear which are causes and which are consequences of persistent pain; trials of targeted treatment show modest effects.",
        },
        discriminate: "Does treating fear-avoidance early prevent persistent pain, or does it only mark people whose pain was going to persist?",
        limits: "Most evidence is observational, and pain and disability are measured by self-report.",
        claims: ["MSP-BKP-010"],
      },
    ],
  },
  sources: [S.ng234, S.ng127, S.ng59, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSP-BKP-010", text: "Pain-generating structures of the spine; non-specific back pain; disc prolapse, radicular pain and spinal stenosis; metastases, infection and fracture of vertebrae; axial spondyloarthritis and inflammatory back pain; cauda equina syndrome and cord compression; psychosocial predictors of persistence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSP-BKP-001", text: "NG59 (over 16s): exclude specific causes and think again about alternative diagnoses; consider risk stratification such as STarT Back; no routine imaging outside specialist care, and imaging in specialist care only if it would change management. Self-management advice and keep active; consider group exercise; manual therapy only with exercise; no belts, orthotics, traction, acupuncture, ultrasound, TENS or interferential. Consider oral NSAID at lowest dose for shortest time; weak opioid only for acute pain if NSAID unsuitable; no paracetamol alone; no opioids for chronic low back pain; no SSRIs, SNRIs, tricyclics, gabapentinoids or antiepileptics. Sciatica: no gabapentinoids, other antiepileptics, oral corticosteroids or benzodiazepines; no opioids for chronic sciatica. No spinal injections for low back pain; consider epidural local anaesthetic and steroid for acute severe sciatica; consider decompression if non-surgical care fails with concordant imaging; radiofrequency denervation after a positive medial branch block; no fusion outside trials, no disc replacement.", source: "nice-ng59", locator: "Recommendations 1.1.1 to 1.1.6, 1.2.1 to 1.2.12, 1.2.16 to 1.2.30, 1.3.1 to 1.3.10", review: "unreviewed" },
    { id: "MSP-BKP-002", text: "NICE NG127: refer immediately, in line with local pathways, adults with severe low back pain radiating into the leg and new-onset disturbance of bladder, bowel or sexual function, or new perineal numbness, for assessment for cauda equina syndrome.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.3", review: "unreviewed" },
    { id: "MSP-BKP-003", text: "NICE NG234: with known cancer and neurological symptoms or signs of compression, contact the MSCC coordinator immediately and treat as an oncological emergency; seek advice within 24 hours for pain suggesting spinal metastases; without known cancer, arrange urgent oncology assessment. Immobilise without delay if pain or neurology suggests instability. MRI of the whole spine as soon as possible and always within 24 hours for suspected compression, within 1 week for suspected metastases without compression; CT if MRI is contraindicated; no MRI solely to detect early compression. Dexamethasone 16 mg orally as soon as possible, then 16 mg daily awaiting definitive treatment, stopped if compression is ruled out and tapered after treatment; seek haematology advice before steroids if lymphoma or myeloma is suspected and there is no neurology; no routine steroids without neurological symptoms. Urgent radiotherapy within 24 hours for people unsuitable for surgery (single 8 Gy fraction), unless complete paraplegia for 2 weeks or more with pain controlled or a poor prognosis.", source: "nice-ng234", locator: "Recommendations 1.3.2, 1.3.3, 1.3.5, 1.4.1, 1.4.3, 1.5.2, 1.5.3, 1.5.5 to 1.5.7, 1.8.1, 1.8.2, 1.8.4, 1.8.6, 1.8.7, 1.10.4, 1.10.5", review: "unreviewed" },
    { id: "MSP-BKP-020", text: "Red flag screening and neurological examination; no imaging for non-specific back pain; bladder scan; emergency MRI for cauda equina syndrome and urgent whole-spine MRI for metastatic cord compression; inflammatory, infection and myeloma bloods; imaging for suspected AAA; sacroiliac MRI and HLA-B27; staying active, NSAIDs, exercise and risk stratification; avoiding long-term opioids; sciatica referral; antibiotics, radiotherapy, stabilisation and biologics; specialist escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
