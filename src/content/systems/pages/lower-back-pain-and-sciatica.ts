import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lower back pain and sciatica. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const lowerBackPainAndSciatica: TopicPage = {
  slug: "lower-back-pain-and-sciatica",
  vignette: {
    text:
      "A 46-year-old office worker has had aching pain across the lower back for five days after a weekend of gardening. It is worse when he bends and better when he walks about. It does not go below the knee. He has no fever, weight loss, history of cancer, night pain, saddle numbness or bladder change. Lumbar movements are stiff and painful, straight leg raise is negative and neurological examination of the legs is normal. He asks for an X-ray and a week off work in bed.",
    question: "Does he need a scan, and why is bed rest the wrong advice?",
    reveal:
      "Non-specific (mechanical) low back pain with no red flags and no nerve root involvement. Imaging would not change management and may find incidental changes that worry him. He should keep active, return to normal activity and work as soon as possible, and use simple analgesia such as an NSAID if suitable. Most episodes improve within weeks; risk stratification identifies those who need more support.",
  },
  summary: {
    beginner:
      "Low back pain is extremely common and usually comes from strained muscles, ligaments and joints rather than serious disease. Sciatica means pain shooting down the leg from an irritated nerve. Most people recover within weeks by keeping moving. Doctors look for a few warning signs that suggest something serious, and only then arrange scans.",
    student:
      "Low back pain (LBP) is classified by triage into: non-specific (mechanical) LBP, radicular pain or radiculopathy (sciatica, usually from disc prolapse or foraminal stenosis), and serious specific pathology flagged by red flags: cauda equina syndrome, fracture, malignancy, infection, inflammatory disease (axial spondyloarthritis) and non-spinal causes (abdominal aortic aneurysm, renal, pelvic). Do not image non-specific LBP routinely. Use a risk tool (for example STarT Back) to guide care: self-management, staying active, exercise programmes, NSAIDs if suitable; avoid routine opioids for chronic LBP and do not use paracetamol alone. Psychological approaches for high-risk or persistent pain. Sciatica: as above plus consideration of neuropathic medicines, and specialist referral for persistent symptoms.",
    advanced:
      "Pain severity correlates poorly with imaging: disc degeneration, bulges and facet arthropathy are common in people without pain. Prognosis is driven more by psychosocial factors (yellow flags: fear-avoidance, catastrophising, low mood, work dissatisfaction) than by structural findings, which is why stratified care targets these. Central sensitisation contributes to persistent pain.",
  },
  normal: {
    beginner: "The lower back is a stack of bones with cushions between them, held by muscles and ligaments, carrying the upper body.",
    student:
      "Five lumbar vertebrae with discs, facet joints, ligaments and paraspinal muscles share axial load. Nerve roots leave through the foramina; the sciatic nerve forms from L4 to S3.",
    advanced: "Nociceptors in the outer annulus, facet capsules, ligaments and muscles can all generate pain, and referral patterns overlap, so the exact source is rarely identifiable.",
  },
  keyPoints: [
    "Most low back pain is non-specific and improves within weeks.",
    "Screen every patient for red flags: cauda equina, fracture, cancer, infection, inflammatory disease.",
    "No routine imaging for non-specific low back pain.",
    "Stay active; NSAID if suitable; exercise and psychological support guided by risk stratification.",
    "Sciatica: dermatomal leg pain worse than back pain; check neurology.",
  ],
  mechanism: [
    {
      id: "load",
      kind: "trigger",
      label: "Mechanical load, degeneration or a lesion near a nerve root",
      why: {
        beginner: "Lifting, bending, poor fitness or wear and tear strain the back.",
        student: "Most episodes have no single identifiable lesion; risk factors include heavy manual work, obesity, smoking, deconditioning and psychosocial stress.",
      },
      claims: ["MSK-LBP-010"],
    },
    {
      id: "nociception",
      kind: "process",
      label: "Nociception from disc, facet joints, ligaments and muscle",
      from: [{ id: "load", verb: "irritates pain fibres in", type: "causes" }],
      why: {
        beginner: "Tissues in the back send pain signals.",
        student: "Pain from the outer annulus, facets, sacroiliac joints and muscles; referred pain to buttock and thigh does not follow a dermatome.",
      },
      claims: ["MSK-LBP-010"],
    },
    {
      id: "mechanical",
      kind: "symptom",
      label: "Mechanical back pain varying with posture and activity",
      from: [{ id: "nociception", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "An ache that is worse with some movements and better with others.",
        student: "Worse with loading, eased by rest or change of position; may refer to buttock and thigh but not below the knee.",
      },
      claims: ["MSK-LBP-010"],
    },
    {
      id: "root",
      kind: "process",
      label: "Nerve root compression or inflammation",
      from: [{ id: "load", verb: "via disc prolapse or foraminal stenosis causes", type: "causes" }],
      why: {
        beginner: "Sometimes a disc or narrowing squeezes a nerve.",
        student: "Usually L5 or S1; mechanical and chemical irritation of the root.",
      },
      claims: ["MSK-LBP-010"],
    },
    {
      id: "sciatica",
      kind: "symptom",
      label: "Sciatica: dermatomal leg pain with or without deficit",
      from: [{ id: "root", verb: "produces", type: "causes" }],
      predict: "How would you tell referred back pain from true radicular pain in the leg?",
      why: {
        beginner: "Sharp pain shooting below the knee, sometimes with numbness or weakness.",
        student: "Radicular pain follows a dermatome below the knee and is often worse than the back pain; positive straight leg raise; sensory, motor or reflex deficit indicates radiculopathy.",
      },
      claims: ["MSK-LBP-010"],
    },
    {
      id: "redflag",
      kind: "complication",
      label: "Serious specific pathology (red flags)",
      from: [{ id: "load", verb: "rarely the cause is instead", type: "risk" }],
      why: {
        beginner: "A small number have a serious cause such as a squashed nerve bundle, broken bone, cancer or infection.",
        student: "Cauda equina syndrome; osteoporotic fracture; metastases (age over 50, cancer history, weight loss, night pain); infection (fever, injecting drug use, immunosuppression); axial spondyloarthritis (young, morning stiffness improving with exercise); aortic aneurysm.",
      },
      claims: ["MSK-LBP-010"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Persistent pain and disability",
      from: [{ id: "mechanical", verb: "with yellow flags may become", type: "worsens" }],
      uncertain: true,
      why: {
        beginner: "Worry, fear of moving and stress can make the pain last longer.",
        student: "Fear-avoidance, catastrophising, low mood and work problems predict chronicity more than structural findings; central sensitisation contributes.",
      },
      claims: ["MSK-LBP-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Imaging and blood tests only for red flags",
      from: [{ id: "redflag", verb: "are shown by targeted", type: "reveals" }],
      why: "MRI for suspected cauda equina, malignancy or infection; inflammatory markers and FBC for infection or cancer; imaging in non-specific pain shows incidental changes.",
      claims: ["MSK-LBP-020"],
    },
  ],
  mindMap: [
    { label: "Triage", items: ["Non-specific", "Radicular (sciatica)", "Serious pathology"] },
    { label: "Red flags", items: ["Cauda equina symptoms", "Cancer history or weight loss", "Fever or immunosuppression", "Trauma or osteoporosis", "Inflammatory features", "Progressive neurology"] },
    { label: "Yellow flags", items: ["Fear-avoidance", "Catastrophising", "Low mood", "Work problems"] },
    { label: "Management", items: ["Stay active", "NSAID if suitable", "Exercise programme", "Psychological approaches", "Return to work"] },
  ],
  presentation: {
    symptoms: [
      { text: "Low back pain varying with posture and movement", node: "mechanical", presents: ["back-pain"], claims: ["MSK-LBP-010"] },
      { text: "Shooting pain below the knee, often with numbness or tingling", node: "sciatica", presents: ["altered-sensation-numbness-and-tingling"] },
      { text: "Saddle numbness, bladder or bowel change", node: "redflag", presents: ["urinary-symptoms"] },
      { text: "Night pain, weight loss or fever", node: "redflag", presents: ["weight-loss", "fever"] },
      { text: "Pain limiting work and daily activity", node: "chronic", presents: ["pain-management-acute-and-chronic"] },
    ],
    signs: [
      { text: "Reduced lumbar movement with paraspinal tenderness", node: "mechanical" },
      { text: "Positive straight leg raise, dermatomal sensory loss, weakness or reflex change", node: "sciatica", presents: ["limb-weakness"] },
      { text: "Focal spinal tenderness or deformity", node: "redflag" },
    ],
    labs: [
      { text: "Raised CRP or ESR, or abnormal FBC, when infection or malignancy is the cause", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, examination and red flag screen including neurological assessment",
        shows: {
          beginner: "Sorts ordinary back pain from nerve pain and rare serious causes.",
          student: "Triage into non-specific, radicular or serious pathology; risk stratification (for example STarT Back) for non-specific pain.",
        },
        node: "redflag",
        claims: ["MSK-LBP-001"],
      },
    ],
    confirmatory: [
      { test: "No routine imaging for non-specific low back pain", shows: "Imaging is kept for suspected serious pathology or when the result will change management, such as before surgery.", node: "tests", claims: ["MSK-LBP-001"] },
      { test: "Bloods (FBC, CRP, ESR, myeloma screen, bone profile, PSA where relevant) if red flags", shows: "Infection, malignancy or metabolic bone disease.", node: "tests", claims: ["MSK-LBP-020"] },
    ],
    definitive: [
      { test: "MRI spine", shows: "Emergency for cauda equina; urgent for suspected malignancy or infection; elective for persistent sciatica when intervention is considered.", node: "tests", claims: ["MSK-LBP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Red flags: emergency or urgent pathway according to cause (cauda equina, cord compression, infection, fracture, malignancy)", claims: ["MSK-LBP-020"] },
    ],
    firstLine: [
      { action: "Reassurance and self-management: stay active, avoid bed rest, return to work early; NSAID at the lowest effective dose for the shortest time if suitable, with gastric protection where needed", claims: ["MSK-LBP-001"] },
      { action: "Do not use paracetamol alone, and avoid routine opioids for chronic low back pain; weak opioid with or without paracetamol only short term for acute pain if an NSAID is unsuitable", claims: ["MSK-LBP-001"] },
    ],
    definitive: [
      { action: "Group exercise programme; manual therapy only alongside exercise; more intensive support for people at higher risk of a poor outcome; promote return to work. No belts, corsets, orthotics, traction, acupuncture, ultrasound or TENS", claims: ["MSK-LBP-001"] },
      { action: "Sciatica: as above; do not offer gabapentinoids, other antiepileptics, oral corticosteroids or benzodiazepines, and no opioids for chronic sciatica; specialist referral if persistent", claims: ["MSK-LBP-001"] },
    ],
    escalation: [
      { action: "Acute severe sciatica: consider epidural local anaesthetic and steroid. Persistent sciatica with concordant imaging after failed non-surgical care: consider spinal decompression. Chronic back pain from facet joints: radiofrequency denervation after a positive medial branch block. No spinal injections for back pain, no fusion outside trials", claims: ["MSK-LBP-001"] },
    ],
  },
  reasoning: [
    { answer: "The lumbar spine carries load through discs, facets, ligaments and muscles, with roots leaving through the foramina." },
    { answer: "Usually non-specific strain or degeneration; sometimes root compression; rarely serious pathology." },
    { answer: "Local nociception gives mechanical back pain; root irritation gives sciatica; yellow flags drive persistence." },
    { answer: "Mechanical back pain, or dermatomal leg pain below the knee with or without deficit." },
    { answer: "Cauda equina, fracture, metastases, infection, axial spondyloarthritis, aortic aneurysm, renal or pelvic disease." },
    { answer: "Saddle anaesthesia, sphincter change, cancer history, weight loss, fever, night pain, trauma, progressive deficit." },
    { answer: "Screen for danger, reassure, keep active, analgesia, then exercise and psychological support by risk." },
    { answer: "Red flags change the pathway entirely; high risk on stratification adds psychological care; persistent sciatica leads to specialist review." },
  ],
  twist: {
    change: "The same back pain occurs in a 24-year-old man whose pain and stiffness are worst in the early morning, last over an hour and improve with exercise, waking him in the second half of the night.",
    consequence: "Inflammatory back pain suggests axial spondyloarthritis: refer to rheumatology rather than treating as mechanical back pain.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why pain from a facet joint can be felt in the buttock and thigh but does not cause a dermatomal deficit.",
      prompt: "Referred versus radicular pain.",
      keyPoints: ["Somatic referred pain", "Convergence in the dorsal horn", "Poorly localised, not dermatomal", "No root conduction block, so no deficit"],
      model: "Nociceptors in the facet joint converge with afferents from buttock and thigh in the dorsal horn, so the brain mislocalises the pain (somatic referred pain). The root is not compressed, so there is no conduction block and no sensory, motor or reflex deficit.",
      rule: "Referred pain is vague; radicular pain follows a dermatome.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old woman with a history of breast cancer has new thoracolumbar back pain that is worse at night.",
      prompt: "What should you suspect?",
      keyPoints: ["Age over 50", "Cancer history", "Night pain", "Spinal metastases"],
      model: "Spinal metastases until proven otherwise: urgent MRI and an oncology pathway; ask about neurology for cord compression.",
      answerLabel: "Spinal metastases",
      rule: "Cancer history plus new back pain: think metastases.",
    },
    q3: {
      kind: "management",
      stem: "A 35-year-old has non-specific low back pain for one week with no red flags.",
      lead: "What is the best initial advice?",
      options: [
        { text: "Stay active and use an NSAID if suitable", why: "Correct. Mainstay of early management." },
        { text: "Bed rest until pain-free", why: "Prolongs disability.", errorType: "knowledge" },
        { text: "Lumbar MRI", why: "Not indicated without red flags.", errorType: "threshold" },
        { text: "Paracetamol alone", why: "Not recommended as sole treatment.", errorType: "knowledge" },
        { text: "Regular strong opioid", why: "Harms outweigh benefit.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Reassurance, activity and NSAID if suitable.",
      rule: "Move, don't rest.",
    },
    q4: {
      kind: "discrimination",
      stem: "Which feature most suggests inflammatory rather than mechanical back pain?",
      lead: "Choose one.",
      options: [
        { text: "Morning stiffness over 30 minutes that improves with exercise", why: "Correct. Typical of axial spondyloarthritis." },
        { text: "Pain worse at the end of the day after activity", why: "Mechanical pattern.", errorType: "discrimination" },
        { text: "Onset after lifting", why: "Mechanical trigger.", errorType: "discrimination" },
        { text: "Pain relieved by rest", why: "Mechanical; inflammatory pain is worse with rest.", errorType: "mechanism" },
        { text: "Age over 60 at onset", why: "Inflammatory back pain usually starts before 45.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Inflammatory back pain: young onset, insidious, morning stiffness, better with exercise, night pain.",
      rule: "Better with exercise: inflammatory.",
    },
    q5: {
      kind: "investigation",
      stem: "A 30-year-old who injects drugs has two weeks of worsening back pain, fever and focal spinal tenderness.",
      lead: "Which investigation is most useful?",
      options: [
        { text: "MRI spine with blood cultures and inflammatory markers", why: "Correct. Suspected discitis or epidural abscess." },
        { text: "Plain radiograph only", why: "Often normal early in infection.", errorType: "knowledge" },
        { text: "No tests; physiotherapy", why: "Red flags are present.", errorType: "application" },
        { text: "DEXA scan", why: "For osteoporosis, not infection.", errorType: "discrimination" },
        { text: "HLA-B27", why: "Not helpful in suspected infection.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Fever plus risk factor plus focal tenderness: image urgently and culture.",
      rule: "Fever and back pain: think infection.",
      safetyCritical: true,
    },
  },
  levels: {
    "Mechanical load, degeneration or a lesion near a nerve root": { beginner: "Strain or wear in the back" },
    "Nociception from disc, facet joints, ligaments and muscle": { beginner: "Back tissues send pain signals" },
    "Mechanical back pain varying with posture and activity": { beginner: "Ache that changes with movement" },
    "Nerve root compression or inflammation": { beginner: "A nerve is squeezed" },
    "Sciatica: dermatomal leg pain with or without deficit": { beginner: "Shooting pain down the leg" },
    "Serious specific pathology (red flags)": { beginner: "Rare serious causes" },
    "Persistent pain and disability": { beginner: "Pain that lasts" },
    "Imaging and blood tests only for red flags": { beginner: "Tests only when warning signs appear" },
  },
  enquiry: {
    opening: "Two people can have the same MRI appearance and very different pain; the scan predicts little about who recovers.",
    questions: [
      {
        question: "Why do psychological and social factors predict recovery from back pain better than structural findings?",
        status: "established",
        answer: {
          beginner: "Fear of moving and worry change how the body and brain handle pain, and avoiding activity weakens the back.",
          student: "Fear-avoidance leads to deconditioning and disability; catastrophising and low mood amplify pain processing; work factors influence return. Stratified care targeting these improves outcomes.",
          advanced: "The biopsychosocial model is well supported for prognosis; the neural mechanisms (central sensitisation, descending modulation) are better described than proven in individual patients.",
        },
        discriminate: "Trials that change fear-avoidance without changing tissue load, and measure whether disability falls.",
        limits: "Psychological measures are themselves affected by pain, so causation is hard to separate from consequence.",
        claims: ["MSK-LBP-010"],
      },
    ],
  },
  sources: [S.ng59, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-LBP-010", text: "Lumbar anatomy and pain sources; non-specific, radicular and serious categories; referred versus radicular pain; red flags for cauda equina, fracture, malignancy, infection and inflammatory disease; inflammatory back pain features; yellow flags and the biopsychosocial model of persistence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-LBP-001", text: "NG59 (over 16s): exclude specific causes and think again about alternative diagnoses; consider risk stratification such as STarT Back; no routine imaging outside specialist care, and imaging in specialist care only if it would change management. Self-management advice and keep active; consider group exercise; manual therapy only with exercise; no belts, orthotics, traction, acupuncture, ultrasound, TENS or interferential. Consider oral NSAID at lowest dose for shortest time; weak opioid only for acute pain if NSAID unsuitable; no paracetamol alone; no opioids for chronic low back pain; no SSRIs, SNRIs, tricyclics, gabapentinoids or antiepileptics. Sciatica: no gabapentinoids, other antiepileptics, oral corticosteroids or benzodiazepines; no opioids for chronic sciatica. No spinal injections for low back pain; consider epidural local anaesthetic and steroid for acute severe sciatica; consider decompression if non-surgical care fails with concordant imaging; radiofrequency denervation after a positive medial branch block; no fusion outside trials, no disc replacement.", source: "nice-ng59", locator: "Recommendations 1.1.1 to 1.1.6, 1.2.1 to 1.2.12, 1.2.16 to 1.2.30, 1.3.1 to 1.3.10", review: "unreviewed" },
    { id: "MSK-LBP-020", text: "Red flag list and blood tests; MRI urgency for cauda equina, cord compression and infection (NG234, cauda equina pathways); bed rest advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
