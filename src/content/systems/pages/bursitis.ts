import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bursitis (olecranon, prepatellar, infrapatellar, trochanteric, subacromial). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE or other UK guidance.
 */
export const bursitis: TopicPage = {
  slug: "bursitis",
  vignette: {
    text:
      "A 48-year-old carpet fitter has a soft swelling over the front of his right kneecap that has grown over four days. For the last day it has become hot, red and very tender, and he feels feverish. He can bend the knee almost fully, and moving the joint itself is not very painful. There is a small graze on the skin over the swelling.",
    question: "Why can he still bend his knee, and why does the redness and fever change what you do next?",
    reveal:
      "Prepatellar bursitis, likely septic. The bursa between the skin and the patella has filled with fluid after repeated kneeling; the graze has let bacteria in. Because the bursa lies outside the joint capsule, knee movement is largely preserved, unlike septic arthritis. Aspirate the bursa for Gram stain, culture and crystals, and start antibiotics covering Staphylococcus aureus.",
  },
  summary: {
    beginner:
      "A bursa is a small fluid-filled cushion that lets skin, tendons and muscles slide over bone. Bursitis is when it becomes inflamed and swollen, usually from pressure or rubbing, such as kneeling or leaning on the elbow. Most settle with rest and avoiding pressure. If it becomes hot, red and the person is feverish, it may be infected and needs antibiotics.",
    student:
      "Bursitis: inflammation of a synovial-lined bursa. Common sites: olecranon (leaning on elbows), prepatellar (kneeling, 'housemaid's knee'), infrapatellar, trochanteric (lateral hip pain, part of greater trochanteric pain syndrome) and subacromial (with rotator cuff disease). Causes: repetitive friction or pressure, trauma, infection (septic bursitis, usually Staphylococcus aureus, mainly in superficial bursae), crystals (gout, pseudogout) and inflammatory arthritis. Superficial bursitis gives a fluctuant swelling with preserved joint movement. Aspirate if infection or crystals are possible. Non-septic: rest, avoid pressure, ice, NSAIDs, padding. Septic: antibiotics, with surgical drainage if severe. Corticosteroid injection has a role in deep bursitis (trochanteric, subacromial), not in suspected infection.",
    advanced:
      "Telling septic from non-septic superficial bursitis clinically is unreliable: fever is absent in many septic cases and warmth and redness occur in both. Bursal fluid white cell count and Gram stain help but thresholds overlap; culture is decisive. Trochanteric pain is now understood to arise mainly from gluteal tendinopathy, with bursal inflammation secondary, which explains why exercise therapy outperforms injection in the longer term.",
  },
  normal: {
    beginner: "Bursae are thin, flat sacs with a drop of fluid. They act like ball bearings between bone and the tissues moving over it.",
    student:
      "Bursae are lined by synovium and contain a small amount of fluid. Superficial bursae (olecranon, prepatellar) lie under the skin; deep bursae (subacromial, trochanteric, iliopsoas) lie under muscles and tendons. Most do not communicate with the joint.",
    advanced: "Some bursae develop in response to friction (adventitious bursae, for example over a bunion); the subacromial bursa sits between the acromion and the supraspinatus tendon.",
  },
  keyPoints: [
    "Fluctuant swelling over the olecranon or patella with good joint movement: superficial bursitis.",
    "Common causes: repeated pressure or friction, trauma, infection, gout, rheumatoid arthritis.",
    "Hot, red, tender, skin breach or fever: suspect septic bursitis; aspirate before antibiotics where possible.",
    "Painful restricted joint movement suggests septic arthritis instead: an emergency.",
    "Non-septic: rest, avoid pressure, ice, NSAIDs. Do not inject steroid into a possibly infected bursa.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Repeated pressure, friction or direct trauma",
      why: {
        beginner: "Kneeling, leaning on elbows or a knock irritates the cushion.",
        student: "Occupational kneeling (carpet fitters, cleaners), leaning on elbows, falls; also gout, rheumatoid arthritis and overuse around the shoulder and hip.",
      },
      claims: ["MSK-BUR-010"],
    },
    {
      id: "synovial",
      kind: "process",
      label: "Bursal synovium becomes inflamed",
      from: [{ id: "trigger", verb: "irritates the lining, causing", type: "causes" }],
      why: {
        beginner: "The lining of the cushion gets irritated and inflamed.",
        student: "Micro-injury and inflammatory mediators make the synovial lining leaky and hyperaemic; crystals or rheumatoid synovitis act the same way.",
      },
      claims: ["MSK-BUR-010"],
    },
    {
      id: "fluid",
      kind: "process",
      label: "Excess bursal fluid distends the sac",
      from: [{ id: "synovial", verb: "secretes and leaks fluid, so", type: "causes" }],
      predict: "The swollen sac is outside the joint capsule. Would bending the joint be very painful?",
      why: {
        beginner: "The sac fills with fluid and becomes a soft swelling.",
        student: "The bursa enlarges; in superficial bursae this is a visible fluctuant swelling, and in deep bursae it causes pain with movement or pressure.",
      },
      claims: ["MSK-BUR-010"],
    },
    {
      id: "swelling",
      kind: "sign",
      label: "Localised fluctuant swelling with preserved joint movement",
      from: [{ id: "fluid", verb: "presents as", type: "causes" }],
      why: {
        beginner: "A soft lump over the elbow or kneecap; the joint can still bend.",
        student: "Pain on direct pressure and at extremes of flexion (which stretch the skin over the bursa), but a near-full painless range otherwise, distinguishing it from arthritis.",
      },
      claims: ["MSK-BUR-010"],
    },
    {
      id: "deep-pain",
      kind: "symptom",
      label: "Deep bursitis: lateral hip or shoulder pain",
      from: [{ id: "synovial", verb: "in deep bursae causes", type: "causes" }],
      why: {
        beginner: "Aching on the side of the hip when lying on it, or shoulder pain lifting the arm.",
        student: "Trochanteric: lateral hip pain lying on that side and tenderness over the greater trochanter. Subacromial: painful arc on abduction with rotator cuff impingement.",
      },
      claims: ["MSK-BUR-010"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Septic bursitis",
      from: [{ id: "trigger", verb: "through a skin breach allows", type: "risk" }],
      why: {
        beginner: "Germs get in through broken skin and the swelling becomes hot, red and very painful.",
        student: "Mainly superficial bursae; usually Staphylococcus aureus, less often streptococci. Risk raised by diabetes, immunosuppression, alcohol excess and occupation. May spread as cellulitis.",
      },
      claims: ["MSK-BUR-010", "MSK-BUR-020"],
    },
    {
      id: "aspirate",
      kind: "lab",
      label: "Bursal aspirate: Gram stain, culture, crystals",
      from: [
        { id: "fluid", verb: "is sampled by", type: "reveals" },
        { id: "infection", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "A needle takes some fluid to look for germs or crystals.",
        student: "Turbid fluid with organisms on Gram stain or a positive culture confirms sepsis; negatively birefringent needle crystals indicate gout. Blood cultures if systemically unwell.",
      },
      claims: ["MSK-BUR-020"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Chronic or recurrent bursitis, sinus formation",
      from: [{ id: "fluid", verb: "with ongoing pressure leads to", type: "risk" }],
      why: "Thickened bursal wall and recurrent effusions; repeated aspiration or steroid injection in superficial bursae can lead to infection or a draining sinus. Bursectomy is occasionally needed.",
      claims: ["MSK-BUR-010", "MSK-BUR-020"],
    },
  ],
  mindMap: [
    { label: "Sites", items: ["Olecranon", "Prepatellar", "Infrapatellar", "Trochanteric", "Subacromial", "Pes anserine"] },
    { label: "Causes", items: ["Pressure or friction", "Trauma", "Infection", "Gout or pseudogout", "Rheumatoid arthritis"] },
    { label: "Septic clues", items: ["Heat and redness", "Skin breach", "Fever", "Marked tenderness", "Cellulitis"] },
    { label: "Tests", items: ["Aspiration", "Gram stain and culture", "Crystal microscopy", "FBC and CRP", "Ultrasound for deep bursae"] },
    { label: "Treatment", items: ["Rest and avoid pressure", "Ice", "NSAIDs", "Antibiotics if septic", "Steroid injection for deep non-septic bursitis", "Exercise therapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Swelling over the elbow or front of the knee after kneeling or leaning", node: "swelling", presents: ["joint-pain-swelling-stiffness-acute-and-chronic", "subcutaneous-lump"], claims: ["MSK-BUR-010"] },
      { text: "Lateral hip pain worse lying on that side, or shoulder pain lifting the arm", node: "deep-pain" },
      { text: "Increasing heat, redness, pain and fever", node: "infection", presents: ["fever"] },
    ],
    signs: [
      { text: "Fluctuant, well-defined swelling over the olecranon or patella", node: "swelling" },
      { text: "Joint range largely preserved and not painful in mid-range", node: "swelling" },
      { text: "Warmth, erythema, skin breach or spreading cellulitis suggest infection", node: "infection" },
      { text: "Point tenderness over the greater trochanter", node: "deep-pain" },
    ],
    labs: [
      { text: "Aspirate: turbid with organisms in sepsis; crystals in gout", node: "aspirate" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment: separate bursitis from arthritis and assess for infection",
        shows: {
          beginner: "Checking whether the swelling is outside the joint and whether it looks infected.",
          student: "Preserved painless joint range favours bursitis; heat, redness, skin breach and systemic upset suggest septic bursitis. A painful restricted joint needs septic arthritis excluded.",
        },
        node: "swelling",
        claims: ["MSK-BUR-001", "MSK-BUR-020"],
      },
      { test: "FBC, CRP, urate; blood cultures if febrile", shows: "Systemic inflammation and gout risk; a normal CRP does not exclude septic bursitis.", node: "infection", claims: ["MSK-BUR-020"] },
    ],
    confirmatory: [
      { test: "Aspiration of a superficial bursa if infection or crystals are possible", shows: "Gram stain, culture, crystal microscopy and cell count. Take before antibiotics where possible.", node: "aspirate", claims: ["MSK-BUR-001", "MSK-BUR-020"] },
    ],
    definitive: [
      { test: "Ultrasound (or MRI) for deep or uncertain cases", shows: "Bursal distension, tendinopathy, abscess or joint effusion; X-ray if a fracture or foreign body is possible.", node: "fluid", claims: ["MSK-BUR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected septic bursitis: aspirate, then start antibiotics covering Staphylococcus aureus (for example flucloxacillin, or an alternative in penicillin allergy); admit if systemically unwell or immunocompromised", claims: ["MSK-BUR-001", "MSK-BUR-020"] },
    ],
    firstLine: [
      { action: "Non-septic superficial bursitis: rest, avoid pressure (knee pads, elbow padding), ice, compression and an NSAID or paracetamol", claims: ["MSK-BUR-001", "MSK-BUR-020"] },
      { action: "Trochanteric and subacromial bursitis: activity modification, analgesia and physiotherapy-led exercise", claims: ["MSK-BUR-020"] },
    ],
    definitive: [
      { action: "Corticosteroid injection for persistent non-septic deep bursitis; in superficial (olecranon) bursitis only for refractory cases because of infection and skin atrophy risk, and never when infection is possible", claims: ["MSK-BUR-001", "MSK-BUR-020"] },
      { action: "Treat the underlying cause: gout, rheumatoid arthritis or occupational pressure", claims: ["MSK-BUR-001", "MSK-BUR-020"] },
    ],
    escalation: [
      { action: "Failure of antibiotics, abscess or spreading infection: orthopaedic referral for drainage or bursectomy; bursectomy also for chronic recurrent bursitis", claims: ["MSK-BUR-001", "MSK-BUR-020"] },
    ],
  },
  reasoning: [
    { answer: "Bursae are small synovial sacs that reduce friction between bone and moving soft tissues." },
    { answer: "Pressure, trauma, crystals, inflammatory disease or infection inflame the bursal lining." },
    { answer: "Fluid distends the sac; infection can spread to skin and blood; chronic pressure leads to recurrence." },
    { answer: "A fluctuant swelling over a bony prominence, or lateral hip or shoulder pain, with preserved joint movement." },
    { answer: "Septic arthritis, gout or pseudogout of the joint, cellulitis, rheumatoid nodule, haematoma, tendinopathy, referred pain from the spine or hip joint." },
    { answer: "Painful restricted joint movement (septic arthritis), fever and systemic upset, spreading cellulitis, immunosuppression." },
    { answer: "Remove the pressure and calm the inflammation; find and treat infection or crystals; reserve injection for deep non-septic bursae." },
    { answer: "Infection changes the plan to aspiration and antibiotics; failure of treatment leads to drainage or excision." },
  ],
  twist: {
    change: "The same carpet fitter has a hot swollen knee, but cannot bend it beyond a few degrees, and any passive movement is agonising.",
    consequence: "Pain on all joint movement points to septic arthritis of the knee rather than bursitis. This is an emergency: urgent joint aspiration, blood cultures, intravenous antibiotics and orthopaedic referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why knee movement is relatively preserved in prepatellar bursitis but not in septic arthritis.",
      prompt: "Where is the fluid in each condition?",
      keyPoints: ["Prepatellar bursa lies between skin and patella", "It is outside the joint capsule", "Joint surfaces and synovium are not inflamed", "In septic arthritis the inflamed joint capsule is stretched by any movement"],
      model: "The prepatellar bursa sits superficial to the patella, outside the knee joint. Moving the joint does not stretch an inflamed capsule, so movement is largely painless except at full flexion, which tightens the skin over the bursa. In septic arthritis the synovium and capsule themselves are inflamed and distended, so any movement is very painful.",
      rule: "Outside the joint, joint still moves.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old woman has pain over the outside of her hip, worse when lying on that side at night and climbing stairs. There is point tenderness over the greater trochanter, and hip rotation is full and painless.",
      prompt: "What is the likely diagnosis?",
      keyPoints: ["Lateral hip pain", "Worse lying on that side", "Tender over the greater trochanter", "Hip joint range normal"],
      model: "Greater trochanteric pain syndrome (trochanteric bursitis with gluteal tendinopathy). Normal hip rotation makes hip osteoarthritis less likely.",
      answerLabel: "Trochanteric bursitis",
      rule: "Lateral hip, lying on it hurts: trochanteric.",
    },
    q3: {
      kind: "management",
      stem: "A man has a hot, red, tender olecranon swelling with a scratch over it and a temperature of 38.2 degrees. Elbow movement is full.",
      lead: "What is the best next step?",
      options: [
        { text: "Aspirate for Gram stain, culture and crystals, then start antibiotics covering Staphylococcus aureus", why: "Correct. Probable septic bursitis; sample before antibiotics where possible." },
        { text: "Inject corticosteroid into the bursa", why: "Steroid into an infected bursa worsens infection.", errorType: "application" },
        { text: "Rest and an NSAID only", why: "Ignores the signs of infection.", errorType: "reading" },
        { text: "Start allopurinol", why: "Not for an acute episode, and infection must be excluded.", errorType: "sequencing" },
        { text: "Immediate open bursectomy for everyone", why: "Surgery is for failure of antibiotics or abscess.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Aspiration confirms infection and identifies crystals; most septic bursitis settles with antibiotics.",
      rule: "Hot bursa: aspirate, then antibiotics.",
    },
    q4: {
      kind: "investigation",
      stem: "Fluid aspirated from an olecranon bursa contains needle-shaped, negatively birefringent crystals and no organisms on Gram stain.",
      lead: "What does this show?",
      options: [
        { text: "Gouty bursitis (culture still awaited)", why: "Correct. Monosodium urate crystals; infection can coexist, so culture is still checked." },
        { text: "Pseudogout", why: "Calcium pyrophosphate crystals are rhomboid and positively birefringent.", errorType: "discrimination" },
        { text: "Septic bursitis confirmed", why: "Crystals and a negative Gram stain do not confirm infection.", errorType: "reading" },
        { text: "Rheumatoid nodule", why: "A solid lesion, not crystal-containing fluid.", errorType: "knowledge" },
        { text: "Normal bursal fluid", why: "Crystals are never normal.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Treat gout and review the culture result, as crystals and infection can occur together.",
      rule: "Needles, negative: gout.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature best separates septic arthritis of the knee from prepatellar bursitis?",
      lead: "Choose one.",
      options: [
        { text: "Severe pain on passive movement through the whole range", why: "Correct. Indicates an inflamed joint, not a superficial bursa." },
        { text: "Redness over the patella", why: "Occurs in both.", errorType: "discrimination" },
        { text: "History of kneeling", why: "A risk factor for bursitis but does not exclude a joint infection.", errorType: "reading" },
        { text: "Raised CRP", why: "Raised in both infections.", errorType: "discrimination" },
        { text: "Fever", why: "Can occur in both, and is absent in many cases of each.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Examine joint range carefully: pain at mid-range on passive movement means the joint is involved.",
      rule: "Range of motion decides the joint.",
    },
  },
  levels: {
    "Repeated pressure, friction or direct trauma": { beginner: "Kneeling, leaning or a knock" },
    "Bursal synovium becomes inflamed": { beginner: "The cushion lining gets inflamed" },
    "Excess bursal fluid distends the sac": { beginner: "The cushion fills with fluid" },
    "Localised fluctuant swelling with preserved joint movement": { beginner: "A soft lump; the joint still bends" },
    "Deep bursitis: lateral hip or shoulder pain": { beginner: "Pain at the side of the hip or shoulder" },
    "Septic bursitis": { beginner: "The cushion gets infected" },
    "Bursal aspirate: Gram stain, culture, crystals": { beginner: "Fluid is tested for germs and crystals" },
    "Chronic or recurrent bursitis, sinus formation": { beginner: "It keeps coming back" },
  },
  enquiry: {
    opening: "Bursitis seems simple, but the commonest kind at the hip may not mainly be a bursitis at all.",
    questions: [
      {
        question: "Is trochanteric pain mainly a bursitis or a tendinopathy?",
        status: "established",
        answer: {
          beginner: "Scans show that most lateral hip pain comes from worn, irritated buttock tendons, with the bursa only sometimes swollen.",
          student: "Imaging shows gluteus medius and minimus tendinopathy in most patients with greater trochanteric pain syndrome; bursal distension is less common. This is why the term greater trochanteric pain syndrome is preferred.",
          advanced: "Treatment has followed: loading-based exercise and education give better long-term results than corticosteroid injection, which helps in the short term. The best exercise programme and the place of shockwave therapy are less certain.",
        },
        discriminate: "Do patients with bursal fluid on ultrasound respond better to injection than those with tendinopathy alone?",
        limits: "Imaging findings are common in people without pain, so abnormalities do not always explain symptoms.",
        claims: ["MSK-BUR-010", "MSK-BUR-020"],
      },
    ],
  },
  sources: [S.cksOlecranon, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-BUR-010", text: "Anatomy of superficial and deep bursae; causes of bursitis (pressure, trauma, infection, crystals, inflammatory arthritis); synovial inflammation and effusion; preserved joint range in superficial bursitis versus septic arthritis; organisms and risk factors in septic bursitis; trochanteric pain as mainly gluteal tendinopathy; chronic recurrence. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-BUR-001", text: "Olecranon bursitis is usually non-septic (trauma or overuse) and sometimes septic. Suspect it with a fluctuant elbow swelling over hours to days, painless joint movement except at full flexion, preceding trauma or a skin abrasion; a septic joint, unlike bursitis, limits elbow movement and needs urgent admission. Conservative care: rest, compression, avoiding trauma, analgesia. Non-septic: reassure, consider aspiration of a large effusion, corticosteroid injection only for refractory cases (higher risk of infection and skin atrophy), refer if no response after 2 months. Septic: aspirate before antibiotics where possible, treat empirically, review at 3 to 5 days, consider repeat aspiration, and admit for severe infection, systemic toxicity, a pointing abscess, extensive cellulitis or failure after 3 to 5 days; refer recurrent septic bursitis urgently. Manage associated gout, rheumatoid arthritis or cellulitis.", source: "nice-cks-olecranon-bursitis", locator: "CKS Olecranon bursitis: Summary", review: "unreviewed" },
    { id: "MSK-BUR-020", text: "Blood tests and cultures; imaging; specific antibiotic choice; trochanteric and subacromial bursitis care; bursectomy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
