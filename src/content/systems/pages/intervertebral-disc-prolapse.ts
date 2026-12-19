import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Intervertebral disc prolapse. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const intervertebralDiscProlapse: TopicPage = {
  slug: "intervertebral-disc-prolapse",
  vignette: {
    text:
      "A 38-year-old removal worker felt something 'go' in his lower back while lifting a wardrobe. Two days later a sharp, shooting pain runs from his left buttock down the back of the thigh and calf to the outer edge of his foot, worse than his back pain and worse when he coughs. Raising his straight left leg reproduces the leg pain at 30 degrees. The left ankle reflex is reduced and he has numbness over the lateral foot. Saddle sensation and bladder function are normal.",
    question: "Why does a problem in the back cause pain in the foot, and why is the ankle reflex the one that changes?",
    reveal:
      "A lumbar intervertebral disc prolapse at L5/S1 compressing the S1 nerve root. The soft centre of the disc has pushed out through a tear in its outer ring and is pressing on and inflaming the root, so pain is felt along that root's territory. Most people improve within weeks with pain relief, staying active and physiotherapy; MRI and surgery are kept for red flags, progressive weakness or pain that does not settle.",
  },
  summary: {
    beginner:
      "The discs between the bones of the spine have a tough outer ring and a soft jelly-like centre. If the ring tears, the centre can bulge out and press on a nerve. In the lower back this causes sharp pain down the leg, called sciatica, sometimes with numbness or weakness. Most people get better in a few weeks without an operation.",
    student:
      "Intervertebral disc prolapse is herniation of the nucleus pulposus through a fissure in the annulus fibrosus, usually posterolateral and most often at L4/5 or L5/S1 in the lumbar spine (C5/6 and C6/7 in the neck). A posterolateral lumbar disc usually compresses the traversing root (L5 at L4/5, S1 at L5/S1), giving dermatomal leg pain worse than back pain, paraesthesia, myotomal weakness and reflex change, with a positive straight leg raise. Exclude red flags, especially cauda equina syndrome. Manage conservatively first (analgesia, stay active, physiotherapy); MRI if red flags or if surgery or injection is being considered; discectomy for persistent radicular pain or progressive neurological deficit.",
    advanced:
      "Radicular pain arises from both mechanical compression and chemical inflammation of the root and dorsal root ganglion by nuclear material, which explains why pain can be severe with small herniations and why many herniations on MRI are asymptomatic. Sequestrated fragments often regress spontaneously, likely by macrophage resorption. Surgery speeds recovery but long-term outcomes converge with conservative care in many studies.",
  },
  normal: {
    beginner: "Discs act as shock absorbers between the spinal bones and let the spine bend.",
    student:
      "Each disc has a central nucleus pulposus (water-rich, proteoglycan) within the annulus fibrosus (concentric collagen lamellae). The posterior longitudinal ligament is narrower laterally, so herniations tend to be posterolateral. Lumbar roots exit below their own pedicle.",
    advanced: "Discs are largely avascular and nourished by diffusion through the end plates; with age the nucleus dehydrates and the annulus develops fissures.",
  },
  keyPoints: [
    "Leg pain worse than back pain in a dermatome, with a positive straight leg raise: think disc prolapse with radiculopathy.",
    "L4/5 disc usually affects L5 (big toe extension, foot dorsum); L5/S1 affects S1 (ankle jerk, plantarflexion, lateral foot).",
    "Always ask about saddle sensation, bladder and bowel: exclude cauda equina syndrome.",
    "Most settle with conservative care; MRI only when it will change management.",
    "Surgery for persistent disabling pain or progressive neurological deficit.",
  ],
  mechanism: [
    {
      id: "degen",
      kind: "trigger",
      label: "Disc degeneration plus flexion and loading",
      why: {
        beginner: "Wear in the disc plus bending and lifting can tear the outer ring.",
        student: "Age-related dehydration of the nucleus and annular fissures; flexion with axial load (lifting) or twisting precipitates herniation. Peak age roughly 30 to 50 years.",
      },
      claims: ["MSK-IDP-010"],
    },
    {
      id: "herniate",
      kind: "process",
      label: "Nucleus pulposus herniates through the annulus",
      from: [{ id: "degen", verb: "tears the annulus, letting", type: "causes" }],
      why: {
        beginner: "The soft centre squeezes out through the tear.",
        student: "Bulge, protrusion, extrusion or sequestration; usually posterolateral where the posterior longitudinal ligament is weakest.",
      },
      claims: ["MSK-IDP-010"],
    },
    {
      id: "root",
      kind: "process",
      label: "Compression and inflammation of a nerve root",
      from: [{ id: "herniate", verb: "presses on and chemically irritates", type: "causes" }],
      predict: "An L4/5 posterolateral disc: which root does it usually compress, L4 or L5?",
      why: {
        beginner: "The bulge pushes on a nerve and the jelly inflames it.",
        student: "In the lumbar spine a posterolateral disc compresses the traversing root (the one exiting below): L5 at L4/5, S1 at L5/S1. A far-lateral disc compresses the exiting root.",
      },
      claims: ["MSK-IDP-010"],
    },
    {
      id: "radpain",
      kind: "symptom",
      label: "Radicular leg pain (sciatica) worse than back pain",
      from: [{ id: "root", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Sharp, shooting pain down the leg, worse with coughing or sneezing.",
        student: "Dermatomal pain below the knee, worse with raised intrathecal pressure; often with paraesthesia.",
      },
      claims: ["MSK-IDP-010"],
    },
    {
      id: "deficit",
      kind: "sign",
      label: "Dermatomal sensory loss, myotomal weakness, reflex change",
      from: [{ id: "root", verb: "if conduction fails, gives", type: "causes" }],
      why: {
        beginner: "Numb patches, a weak foot or a reduced reflex.",
        student: "L4: knee jerk, ankle inversion, medial shin. L5: big toe extension, foot dorsum, no reflex. S1: ankle jerk, plantarflexion, lateral foot and sole.",
      },
      claims: ["MSK-IDP-010"],
    },
    {
      id: "slr",
      kind: "sign",
      label: "Positive straight leg raise",
      from: [{ id: "root", verb: "is stretched, so tension reproduces pain on", type: "reveals" }],
      why: "Raising the straight leg tensions L5 and S1 roots and reproduces leg pain; femoral stretch test for L2 to L4; crossed straight leg raise is more specific.",
      claims: ["MSK-IDP-010"],
    },
    {
      id: "mri",
      kind: "lab",
      label: "MRI shows herniation and root contact",
      from: [{ id: "herniate", verb: "is shown by", type: "reveals" }],
      why: "MRI shows the level and root; findings must match the clinical picture because asymptomatic herniations are common.",
      claims: ["MSK-IDP-020"],
    },
    {
      id: "ces",
      kind: "complication",
      label: "Cauda equina syndrome or progressive motor deficit",
      from: [{ id: "herniate", verb: "if large and central can cause", type: "risk" }],
      why: {
        beginner: "A big central bulge can squash the nerves to the bladder and bowel.",
        student: "Massive central herniation causes cauda equina syndrome: a surgical emergency. Severe or progressive foot drop also needs urgent review.",
      },
      claims: ["MSK-IDP-010"],
    },
  ],
  mindMap: [
    { label: "Levels", items: ["L4/5 (L5 root)", "L5/S1 (S1 root)", "L3/4 (L4 root)", "C5/6 and C6/7 in the neck"] },
    { label: "Symptoms", items: ["Leg pain worse than back pain", "Paraesthesia", "Weakness", "Worse on coughing"] },
    { label: "Tests", items: ["Straight leg raise", "Femoral stretch", "Reflexes", "Saddle sensation"] },
    { label: "Treatment", items: ["Analgesia", "Stay active", "Physiotherapy", "Epidural injection", "Discectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Acute low back pain followed by shooting leg pain", node: "radpain", presents: ["back-pain"], claims: ["MSK-IDP-010"] },
      { text: "Numbness or pins and needles in a dermatome", node: "deficit", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Weakness such as foot drop", node: "deficit", presents: ["limb-weakness"] },
      { text: "Neck disc: arm pain and paraesthesia in a root distribution", node: "radpain", presents: ["neck-pain-stiffness"] },
    ],
    signs: [
      { text: "Positive straight leg raise (or femoral stretch for upper lumbar roots)", node: "slr" },
      { text: "Reduced reflex, weakness and sensory loss matching one root", node: "deficit" },
      { text: "Antalgic posture and limited lumbar flexion", node: "radpain", presents: ["abnormal-gait"] },
    ],
    labs: [
      { text: "MRI: herniation compressing the relevant root", node: "mri" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History and neurological examination including red flag screen",
        shows: {
          beginner: "Finds which nerve is affected and checks for danger signs.",
          student: "Root level from dermatome, myotome and reflex; asks about saddle sensation, bladder, bowel, fever, weight loss and cancer history.",
        },
        node: "deficit",
        claims: ["MSK-IDP-020"],
      },
    ],
    confirmatory: [
      { test: "MRI lumbar (or cervical) spine", shows: "Not needed routinely; used when red flags are present, deficit progresses, or injection or surgery is being considered.", node: "mri", claims: ["MSK-IDP-020"] },
    ],
    definitive: [
      { test: "Emergency MRI if cauda equina syndrome is suspected", shows: "Large central herniation compressing the cauda equina.", node: "ces", claims: ["MSK-IDP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exclude red flags; emergency referral and MRI for suspected cauda equina syndrome or rapidly progressive weakness", claims: ["MSK-IDP-020"] },
    ],
    firstLine: [
      { action: "Explain the usually favourable course; stay active and avoid bed rest; analgesia (an NSAID if suitable); short-term options for severe pain; physiotherapy and exercise", claims: ["MSK-IDP-001"] },
      { action: "Persistent neuropathic leg pain: NICE advises against gabapentinoids, other antiepileptics, oral corticosteroids and benzodiazepines for sciatica, and against opioids for chronic sciatica; NSAID at lowest dose for shortest time if used", claims: ["MSK-IDP-001"] },
    ],
    definitive: [
      { action: "Persistent disabling radicular pain despite conservative care, with matching MRI: consider epidural local anaesthetic and steroid for acute severe sciatica, or spinal decompression when non-surgical care has failed", claims: ["MSK-IDP-001"] },
    ],
    escalation: [
      { action: "Progressive motor deficit or cauda equina syndrome: urgent surgical decompression", claims: ["MSK-IDP-020"] },
    ],
  },
  reasoning: [
    { answer: "Discs cushion the vertebrae; roots leave the canal close behind them." },
    { answer: "Annular fissure lets nucleus herniate, usually posterolaterally." },
    { answer: "Compression and inflammation of one root give pain, sensory loss, weakness and reflex change in its distribution." },
    { answer: "Sudden back pain, then dermatomal leg pain worse than back pain, positive straight leg raise." },
    { answer: "Spinal stenosis, facet or sacroiliac pain, piriformis syndrome, hip disease, peripheral neuropathy, malignancy or infection." },
    { answer: "Saddle anaesthesia, bladder or bowel change, bilateral signs, progressive weakness, fever, weight loss or cancer history." },
    { answer: "Most herniations shrink, so treat pain and keep moving; operate for persistent pain or deficit." },
    { answer: "Red flags lead to emergency imaging; persistent symptoms with concordant MRI lead to injection or surgery." },
  ],
  twist: {
    change: "Ten days later he cannot lift the front of his left foot, and the weakness is worse than yesterday.",
    consequence: "A progressive motor deficit (foot drop, L5) is no longer simple sciatica: arrange urgent MRI and spinal surgical review, as decompression may be needed to preserve function.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a posterolateral L5/S1 disc prolapse reduces the ankle reflex.",
      prompt: "Which root does it compress, and what does that root do?",
      keyPoints: ["Posterolateral herniation", "Compresses the traversing S1 root", "S1 carries the ankle jerk arc", "Conduction block reduces the reflex"],
      model: "A posterolateral L5/S1 disc compresses the traversing S1 root. S1 carries the afferent and efferent fibres of the ankle reflex and supplies plantarflexion and the lateral foot, so conduction block reduces the ankle jerk and gives S1 sensory loss.",
      rule: "Lumbar disc hits the root below.",
    },
    q2: {
      kind: "recognition",
      stem: "A 35-year-old has leg pain down the back of the thigh to the lateral foot after lifting, positive straight leg raise at 40 degrees and a reduced ankle jerk.",
      prompt: "What is the likely diagnosis and level?",
      keyPoints: ["Radicular pain", "S1 distribution", "Positive straight leg raise", "L5/S1 disc prolapse"],
      model: "L5/S1 intervertebral disc prolapse compressing the S1 root.",
      answerLabel: "L5/S1 disc, S1 root",
      rule: "Ankle jerk and lateral foot: S1.",
    },
    q3: {
      kind: "management",
      stem: "A 40-year-old has two weeks of sciatica from an L4/5 disc. Neurology is stable with mild sensory loss only, no red flags.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Analgesia, stay active and physiotherapy", why: "Correct. Most improve with conservative care." },
        { text: "Urgent discectomy", why: "No progressive deficit or red flags.", errorType: "sequencing" },
        { text: "Strict bed rest for two weeks", why: "Bed rest delays recovery.", errorType: "knowledge" },
        { text: "Emergency MRI today", why: "No red flags; MRI does not change initial management.", errorType: "threshold" },
        { text: "Long-term opioids", why: "Poor evidence and harms.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Uncomplicated radiculopathy is managed conservatively first.",
      rule: "No red flags: keep moving.",
    },
    q4: {
      kind: "discrimination",
      stem: "A man has weakness of big toe extension and numbness over the dorsum of the foot; knee and ankle reflexes are normal.",
      lead: "Which root is affected?",
      options: [
        { text: "L5", why: "Correct. Big toe extension and dorsum of foot, no reliable reflex." },
        { text: "S1", why: "Would reduce the ankle jerk and affect the lateral foot.", errorType: "discrimination" },
        { text: "L4", why: "Would reduce the knee jerk and affect the medial shin.", errorType: "discrimination" },
        { text: "L3", why: "Affects knee extension and anterior thigh.", errorType: "knowledge" },
        { text: "Common peroneal nerve", why: "Also weakens big toe extension, but spares ankle inversion and hip abduction, which an L5 root lesion weakens; onset with back pain points to the root.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "L5: extensor hallucis longus, foot dorsum, no standard reflex.",
      rule: "L5: big toe up.",
    },
    q5: {
      kind: "investigation",
      stem: "Which situation warrants MRI in a person with suspected lumbar disc prolapse?",
      lead: "Choose the best answer.",
      options: [
        { text: "New urinary retention and saddle numbness", why: "Correct. Suspected cauda equina syndrome: emergency MRI." },
        { text: "Leg pain for five days with no deficit", why: "Conservative care first.", errorType: "threshold" },
        { text: "Positive straight leg raise alone", why: "Supports diagnosis but does not need imaging.", errorType: "application" },
        { text: "Patient request to see the disc", why: "Imaging without indication can mislead.", errorType: "application" },
        { text: "Back pain worse on sitting", why: "Not a red flag.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Image for red flags or when the result will change management.",
      rule: "Image to act, not to reassure.",
      safetyCritical: true,
    },
  },
  levels: {
    "Disc degeneration plus flexion and loading": { beginner: "Worn disc plus bending and lifting" },
    "Nucleus pulposus herniates through the annulus": { beginner: "The soft centre bulges out" },
    "Compression and inflammation of a nerve root": { beginner: "A nerve is squeezed and inflamed" },
    "Radicular leg pain (sciatica) worse than back pain": { beginner: "Shooting leg pain" },
    "Dermatomal sensory loss, myotomal weakness, reflex change": { beginner: "Numbness, weakness, weaker reflex" },
    "Positive straight leg raise": { beginner: "Lifting the leg brings on the pain" },
    "MRI shows herniation and root contact": { beginner: "The scan shows the bulge" },
    "Cauda equina syndrome or progressive motor deficit": { beginner: "Rarely, nerves to bladder and bowel are squashed" },
  },
  enquiry: {
    opening: "Many people with no pain at all have bulging discs on MRI, and many with sciatica improve while the disc still looks the same.",
    questions: [
      {
        question: "If herniation causes sciatica, why do so many herniations cause no symptoms?",
        status: "emerging",
        answer: {
          beginner: "Pain seems to need the nerve to be inflamed, not just touched, and some nerves have more room than others.",
          student: "Inflammatory mediators from the nucleus sensitise the root and dorsal root ganglion; canal size and the degree of root displacement also vary. Imaging appearance and pain correlate poorly.",
          advanced: "Extruded and sequestrated fragments provoke an immune response that may both cause pain and drive resorption, which may explain why large extrusions often regress fastest.",
        },
        discriminate: "Measuring inflammatory markers around symptomatic and asymptomatic herniations of similar size.",
        limits: "Human tissue data come mainly from surgical cases, a selected population.",
        claims: ["MSK-IDP-010"],
      },
    ],
  },
  sources: [S.ng59, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-IDP-010", text: "Disc structure and degeneration; posterolateral herniation and traversing root compression; mechanical and inflammatory radicular pain; root signs for L4, L5 and S1; straight leg raise and femoral stretch tests; cauda equina risk with central discs; asymptomatic herniation and spontaneous regression. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-IDP-001", text: "NG59 on sciatica (over 16s): do not offer gabapentinoids, other antiepileptics, oral corticosteroids or benzodiazepines; no opioids for chronic sciatica; NSAIDs with caution at lowest dose for shortest time; consider epidural local anaesthetic and steroid for acute severe sciatica; consider spinal decompression when non-surgical treatment has not helped and imaging matches the symptoms; BMI, smoking or distress should not affect surgical referral; no routine imaging in non-specialist settings.", source: "nice-ng59", locator: "Recommendations 1.1.4, 1.2.16 to 1.2.21, 1.3.5, 1.3.7, 1.3.8", review: "unreviewed" },
    { id: "MSK-IDP-020", text: "Natural history and red flags; MRI timing for cauda equina syndrome; urgent decompression for progressive deficit. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
