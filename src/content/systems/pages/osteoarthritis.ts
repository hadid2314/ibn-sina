import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Osteoarthritis. Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management come from general UK teaching and are flagged as not checked against guidance.
 */
export const osteoarthritis: TopicPage = {
  slug: "osteoarthritis",
  vignette: {
    text:
      "A 68-year-old woman who is overweight has had a painful right knee for two years. It aches after walking and by the end of the day, and is stiff for about ten minutes when she gets up from a chair. The knee creaks when bent and there is a small bony swelling along the joint line. Her hands have hard lumps at the end finger joints.",
    question: "Why does the knee hurt more with use, and why is the stiffness so brief?",
    reveal:
      "Osteoarthritis. Cartilage wears and the joint remodels with bony spurs, so loading the damaged joint causes pain that builds with activity. There is little inflammation, so stiffness after rest is short. The diagnosis is clinical; treatment centres on exercise, weight loss and simple analgesia, with joint replacement for severe disease.",
  },
  summary: {
    beginner:
      "Osteoarthritis is the most common joint condition. The smooth cushion covering the ends of the bones thins and the bone underneath reacts by growing spurs. Joints such as knees, hips and finger ends become painful with use and stiff for a short time after rest. Exercise, losing weight and painkillers help, and badly damaged joints can be replaced.",
    student:
      "Osteoarthritis (OA): degenerative joint disease of the whole joint with focal cartilage loss, subchondral sclerosis, cysts and osteophytes. Use-related pain and brief stiffness (under 30 minutes) in people over 45, affecting knees, hips, hand distal interphalangeal (DIP) joints (Heberden nodes), PIP joints (Bouchard nodes) and the thumb base. Diagnose clinically without imaging in typical cases. Core management: education, exercise and weight loss; topical NSAID for knee or hand OA, then oral NSAID with a proton pump inhibitor (PPI) if needed; intra-articular steroid for flares; joint replacement when symptoms severely limit life despite non-surgical care.",
    advanced:
      "OA is no longer seen as simple wear: synovial inflammation, subchondral bone marrow lesions and central pain sensitisation all contribute, which is why radiographic severity correlates poorly with pain. Mechanical factors (malalignment, meniscal loss) and systemic factors (obesity acting through adipokines as well as load) interact.",
  },
  normal: {
    beginner: "The ends of the bones are covered by smooth, slippery cartilage that spreads load and lets the joint glide.",
    student:
      "Hyaline cartilage is avascular, made of type II collagen and proteoglycan (aggrecan) that holds water and resists compression. Chondrocytes maintain a slow balance of matrix synthesis and breakdown.",
    advanced: "Load is shared by cartilage, menisci and subchondral bone; chondrocyte repair capacity is limited, so damage accumulates.",
  },
  keyPoints: [
    "Use-related joint pain and stiffness under 30 minutes, age over 45: clinical diagnosis of OA.",
    "Imaging is not needed for a typical presentation.",
    "Exercise and weight loss are core treatment for everyone.",
    "Topical NSAID first for knee and hand OA; oral NSAID with a PPI at the lowest dose for the shortest time.",
    "X-ray: loss of joint space, osteophytes, subchondral sclerosis, subchondral cysts.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Age, obesity, joint injury and malalignment",
      why: {
        beginner: "Getting older, extra weight, old injuries and joints that line up badly all strain the cartilage.",
        student: "Also female sex, genetics, occupation and previous meniscal or ligament injury.",
      },
      claims: ["MSK-OA-010"],
    },
    {
      id: "cartilage",
      kind: "process",
      label: "Chondrocyte stress and cartilage matrix loss",
      from: [{ id: "risk", verb: "overload and age cause", type: "causes" }],
      why: {
        beginner: "The cushion loses its water-holding substance, softens, cracks and thins.",
        student: "Chondrocytes release matrix metalloproteinases and aggrecanases; fibrillation and fissuring lead to focal full-thickness loss.",
      },
      claims: ["MSK-OA-010"],
    },
    {
      id: "bone",
      kind: "compensation",
      label: "Subchondral sclerosis, cysts and osteophytes",
      from: [{ id: "cartilage", verb: "exposes bone, which responds with", type: "compensates" }],
      predict: "If the cushion thins, what would you expect the X-ray to show between the bones?",
      why: {
        beginner: "The bone underneath thickens and grows bony spurs at the edges, trying to spread the load.",
        student: "Remodelling thickens subchondral bone; synovial fluid enters cracks forming cysts; osteophytes grow at the margins.",
      },
      claims: ["MSK-OA-010"],
    },
    {
      id: "synovitis",
      kind: "process",
      label: "Low-grade synovitis and pain sensitisation",
      from: [{ id: "cartilage", verb: "debris provokes", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Bits of worn cartilage irritate the joint lining, and nerves become more sensitive.",
        student: "Cartilage has no nerves; pain arises from bone, synovium, capsule and ligaments, amplified by peripheral and central sensitisation.",
      },
      claims: ["MSK-OA-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Use-related pain, brief stiffness, reduced function",
      from: [{ id: "synovitis", verb: "is felt as", type: "causes" }, { id: "bone", verb: "loading adds", type: "worsens" }],
      why: {
        beginner: "The joint hurts more the more it is used and is stiff for only a few minutes after rest.",
        student: "Pain worse with activity and at day's end; stiffness under 30 minutes; in advanced disease, rest and night pain.",
      },
      claims: ["MSK-OA-001"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Crepitus, bony swelling, Heberden and Bouchard nodes",
      from: [{ id: "bone", verb: "is felt as", type: "reveals" }],
      why: {
        beginner: "The joint creaks and has hard knobbly lumps.",
        student: "Heberden nodes at DIP, Bouchard nodes at PIP joints, squaring of the thumb base, reduced range, effusion.",
      },
      claims: ["MSK-OA-001"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "X-ray: joint space loss, osteophytes, sclerosis, cysts",
      from: [{ id: "bone", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "An X-ray shows the gap between the bones narrowing and bony spurs.",
        student: "Not needed for diagnosis in typical cases; inflammatory markers are normal.",
      },
      claims: ["MSK-OA-001", "MSK-OA-020"],
    },
    {
      id: "disability",
      kind: "complication",
      label: "Deformity, instability and loss of mobility",
      from: [{ id: "pain", verb: "progressive disease causes", type: "risk" }],
      why: {
        beginner: "Walking and daily tasks become hard; falls and loneliness can follow.",
        student: "Varus knee deformity, fixed flexion, muscle wasting, falls, and the harms of long-term analgesics.",
      },
      claims: ["MSK-OA-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Age", "Obesity", "Female sex", "Previous injury", "Malalignment", "Family history"] },
    { label: "Joints", items: ["Knee", "Hip", "DIP and PIP", "Thumb base", "Spine", "Big toe"] },
    { label: "X-ray (LOSS)", items: ["Loss of joint space", "Osteophytes", "Subchondral sclerosis", "Subchondral cysts"] },
    { label: "Treatment", items: ["Exercise", "Weight loss", "Topical NSAID", "Oral NSAID with PPI", "Intra-articular steroid", "Joint replacement"] },
    { label: "Differentials", items: ["Rheumatoid arthritis", "Gout or CPPD", "Bursitis", "Referred hip pain", "Septic arthritis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Joint pain worse with use and at the end of the day", node: "pain", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"], claims: ["MSK-OA-001"] },
      { text: "Stiffness after rest lasting less than 30 minutes", node: "pain", claims: ["MSK-OA-001"] },
      { text: "Limping, difficulty with stairs or rising from a chair", node: "disability", presents: ["abnormal-gait", "struggling-to-cope-with-activities-of-daily-living"] },
    ],
    signs: [
      { text: "Crepitus, bony joint-line swelling, reduced range of movement", node: "signs" },
      { text: "Heberden and Bouchard nodes; squaring at the thumb base", node: "signs", presents: ["musculoskeletal-deformities"] },
      { text: "Varus knee, quadriceps wasting, antalgic gait", node: "disability" },
    ],
    labs: [
      { text: "CRP and ESR normal", node: "synovitis" },
      { text: "X-ray: joint space narrowing, osteophytes, sclerosis, cysts", node: "xray" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis",
        shows: {
          beginner: "The story and examination are usually enough.",
          student: "Age over 45, activity-related pain and no or brief morning stiffness: diagnose without imaging.",
        },
        node: "pain",
        claims: ["MSK-OA-001"],
      },
      { test: "CRP and ESR if inflammatory disease is possible", shows: "Normal in OA; raised markers point elsewhere.", node: "synovitis", claims: ["MSK-OA-020"] },
    ],
    confirmatory: [
      { test: "Plain X-ray only with atypical features or suspicion of another diagnosis; not for routine follow-up", shows: "Joint space loss, osteophytes, subchondral sclerosis and cysts.", node: "xray", claims: ["MSK-OA-001", "MSK-OA-020"] },
    ],
    definitive: [
      { test: "Joint aspiration if a hot swollen joint or crystals suspected", shows: "Excludes septic arthritis and crystal disease.", node: "synovitis", claims: ["MSK-OA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain that OA is diagnosed clinically, that management follows symptoms and function, and that exercise and weight management are the core treatments; agree a self-management plan and patient-initiated follow-up for most", claims: ["MSK-OA-001"] },
    ],
    firstLine: [
      { action: "Therapeutic exercise (strengthening and aerobic) for all, warning that pain may rise at first; if overweight, any weight loss helps and 10% is better than 5%. No acupuncture, TENS or other electrotherapy", claims: ["MSK-OA-001"] },
      { action: "Topical NSAID: offer for knee OA, consider for other joints; walking aids for lower limb OA; insoles, braces and splints only for instability", claims: ["MSK-OA-001"] },
    ],
    definitive: [
      { action: "If topical treatment fails or is unsuitable, consider an oral NSAID at the lowest effective dose for the shortest time, with a PPI, after weighing gastrointestinal, renal, liver and cardiovascular risk", claims: ["MSK-OA-001"] },
      { action: "Consider intra-articular corticosteroid when other medicines fail or to support exercise; relief lasts only 2 to 10 weeks. No hyaluronan injections", claims: ["MSK-OA-001"] },
      { action: "No strong opioids or glucosamine; paracetamol and weak opioids not routinely, only infrequently and short term when everything else is unsuitable", claims: ["MSK-OA-001"] },
    ],
    escalation: [
      { action: "Consider referral for hip, knee or shoulder replacement when symptoms substantially affect quality of life and non-surgical care fails, judged clinically rather than by scores; do not exclude anyone because of age, sex, smoking, comorbidity or BMI", claims: ["MSK-OA-001"] },
    ],
  },
  reasoning: [
    { answer: "Hyaline cartilage and subchondral bone share load; chondrocytes slowly renew the matrix." },
    { answer: "Mechanical and biological stress tips chondrocytes toward matrix breakdown." },
    { answer: "Cartilage thins, bone remodels with osteophytes, low-grade synovitis and sensitisation cause pain and disability." },
    { answer: "Use-related pain, short stiffness, crepitus and bony swelling in older adults." },
    { answer: "Rheumatoid or psoriatic arthritis, gout or CPPD, bursitis, referred pain (hip pain felt in the knee), septic arthritis." },
    { answer: "A hot swollen joint with fever, night pain with weight loss, or rapid destruction needs another explanation." },
    { answer: "Exercise and weight loss for all, then topical then oral NSAID, injections for flares, surgery when severe." },
    { answer: "Comorbidity limits NSAIDs; failure of non-surgical care and quality of life drive surgical referral." },
  ],
  twist: {
    change: "Her knee suddenly becomes hot, red and very swollen overnight, and she has a temperature.",
    consequence: "This is not OA progression: aspirate the joint urgently to exclude septic arthritis and look for crystals (pseudogout is common in OA knees).",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Cartilage has no nerves. Explain where the pain of osteoarthritis comes from.",
      prompt: "Which tissues around the damaged cartilage carry pain fibres?",
      keyPoints: ["Subchondral bone and marrow lesions", "Synovitis from cartilage debris", "Capsule, ligaments and osteophytes stretching periosteum", "Peripheral and central sensitisation"],
      model: "As cartilage is lost, load falls on innervated subchondral bone, producing bone marrow lesions. Cartilage fragments inflame the synovium, osteophytes stretch periosteum and capsule, and prolonged input sensitises nerves peripherally and centrally, so pain does not match X-ray severity.",
      rule: "Cartilage is silent; bone and synovium hurt.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man has right hip pain on walking, felt in the groin, with 10 minutes of stiffness after sitting. Internal rotation is reduced and painful.",
      prompt: "What is the diagnosis, and does he need an X-ray to confirm it?",
      keyPoints: ["Age over 45", "Activity-related pain", "Brief stiffness", "Clinical diagnosis without imaging"],
      model: "Hip osteoarthritis, diagnosed clinically. An X-ray is not needed unless features are atypical or surgery is being considered.",
      answerLabel: "Hip osteoarthritis",
      rule: "Typical OA: clinical diagnosis.",
    },
    q3: {
      kind: "investigation",
      stem: "A knee X-ray is requested before referral for surgery in a woman with longstanding knee pain.",
      lead: "Which finding is typical of osteoarthritis?",
      options: [
        { text: "Osteophytes with subchondral sclerosis", why: "Correct. Part of joint space loss, osteophytes, sclerosis and cysts." },
        { text: "Periarticular osteopenia with marginal erosions", why: "Typical of rheumatoid arthritis.", errorType: "discrimination" },
        { text: "Punched-out erosions with overhanging edges", why: "Typical of gout.", errorType: "discrimination" },
        { text: "Pencil-in-cup deformity", why: "Typical of psoriatic arthritis.", errorType: "discrimination" },
        { text: "Widened joint space", why: "OA narrows the joint space.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "OA builds bone (osteophytes, sclerosis); inflammatory arthritis removes bone (osteopenia, erosions).",
      rule: "OA makes bone; RA eats bone.",
    },
    q4: {
      kind: "management",
      stem: "A 64-year-old man with knee OA is overweight and has never had treatment.",
      lead: "Which is the core first step?",
      options: [
        { text: "A structured exercise programme with support to lose weight", why: "Correct. Core for every person with OA." },
        { text: "Intra-articular steroid injection", why: "For flares, not first or alone.", errorType: "sequencing" },
        { text: "Knee arthroscopy and washout", why: "Not offered for OA unless mechanical locking.", errorType: "knowledge" },
        { text: "Long-term strong opioid", why: "Harms outweigh benefits.", errorType: "application" },
        { text: "Total knee replacement", why: "After non-surgical care fails.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Exercise and weight loss underpin all OA care; medicines and surgery are added on top.",
      rule: "Move more, weigh less.",
    },
    q5: {
      kind: "management",
      stem: "A woman with hand OA asks for a painkiller. She has no medical problems.",
      lead: "Which medicine is first line?",
      options: [
        { text: "Topical NSAID", why: "Correct. First-line medicine for knee and hand OA in standard UK teaching." },
        { text: "Codeine", why: "Weak opioids have little benefit and cause harm.", errorType: "sequencing" },
        { text: "Oral NSAID without gastric protection", why: "Oral NSAIDs come after topical, with a PPI.", errorType: "sequencing" },
        { text: "Methotrexate", why: "Disease-modifying drug for inflammatory arthritis.", errorType: "discrimination" },
        { text: "Glucosamine", why: "Not recommended for OA.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Topical NSAID first for knee and hand OA, then consider oral NSAID with a PPI.",
      rule: "Topical before oral.",
    },
  },
  levels: {
    "Age, obesity, joint injury and malalignment": { beginner: "Age, weight and old injuries" },
    "Chondrocyte stress and cartilage matrix loss": { beginner: "The cartilage cushion wears thin" },
    "Subchondral sclerosis, cysts and osteophytes": { beginner: "Bone thickens and grows spurs" },
    "Low-grade synovitis and pain sensitisation": { beginner: "Mild inflammation and sensitive nerves" },
    "Use-related pain, brief stiffness, reduced function": { beginner: "Pain with use, short stiffness" },
    "Crepitus, bony swelling, Heberden and Bouchard nodes": { beginner: "Creaking and bony lumps" },
    "X-ray: joint space loss, osteophytes, sclerosis, cysts": { beginner: "X-ray shows a narrow gap and spurs" },
    "Deformity, instability and loss of mobility": { beginner: "Bent joints and trouble walking" },
  },
  enquiry: {
    opening: "Two people can have identical knee X-rays, yet one has severe pain and the other none at all.",
    questions: [
      {
        question: "Why does the amount of damage on X-ray match pain so poorly in osteoarthritis?",
        status: "established",
        answer: {
          beginner: "X-rays show bone, not the inflamed lining, bone bruising or how sensitive the nerves have become.",
          student: "Pain arises from synovitis, bone marrow lesions and sensitised nerves, none of which a plain film shows; mood, sleep and expectations also change pain.",
          advanced: "MRI-detected synovitis and bone marrow lesions associate with pain more closely than radiographic grade, and quantitative sensory testing shows central sensitisation in a subgroup who also respond less well to joint replacement. How best to identify and treat that subgroup is still emerging.",
        },
        discriminate: "Comparing pain with MRI findings and sensory testing in people with matched X-ray grades separates structural from neural contributions.",
        limits: "Most studies are cross-sectional and concern the knee.",
        claims: ["MSK-OA-010"],
      },
    ],
  },
  sources: [S.ng226, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-OA-001", text: "OA presents with activity-related joint pain and stiffness lasting under 30 minutes in people over 45, with crepitus, bony swelling, Heberden and Bouchard nodes and reduced range; inflammatory markers are normal.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-OA-010", text: "Risk factors, cartilage composition and chondrocyte-driven matrix breakdown, subchondral remodelling and osteophytes, sources of pain and sensitisation, poor correlation between X-ray and pain, complications. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-OA-001", text: "Clinical diagnosis without imaging at 45 or over with activity-related pain and no or up to 30 minutes of morning stiffness; imaging only if atypical; therapeutic exercise and weight management as core treatments; no acupuncture or electrotherapy; topical NSAID offered for knee and considered for other joints; oral NSAID with gastroprotection; no routine paracetamol or weak opioids; no glucosamine, strong opioids or hyaluronan; intra-articular steroid for 2 to 10 weeks of relief; referral for joint replacement on clinical grounds without exclusion by age, sex, smoking, comorbidity or BMI.", source: "nice-ng226", locator: "Recommendations 1.1.1, 1.1.2, 1.2.2, 1.3.1 to 1.3.11, 1.4.1 to 1.4.10, 1.5.1, 1.5.4, 1.6.1 to 1.6.3", review: "unreviewed" },
    { id: "MSK-OA-020", text: "Inflammatory markers and joint aspiration to exclude other diagnoses. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
