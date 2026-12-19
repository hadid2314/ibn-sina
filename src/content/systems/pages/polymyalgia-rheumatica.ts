import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Polymyalgia rheumatica. Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE or other UK guidance.
 */
export const polymyalgiaRheumatica: TopicPage = {
  slug: "polymyalgia-rheumatica",
  vignette: {
    text:
      "A 71-year-old woman has had aching and stiffness in both shoulders and upper arms for six weeks, and now in her hips and thighs. It is worst when she wakes, and she needs more than an hour before she can lift her arms to brush her hair or get out of a low chair. She feels tired and low. Her muscles are not weak when tested once she has warmed up, and there is no joint swelling.",
    question: "Why are the shoulders and hips stiff in the morning, and what must you ask about before starting treatment?",
    reveal:
      "Polymyalgia rheumatica. Inflammation of the bursae and tendon sheaths around the shoulder and hip girdles causes pain and prolonged morning stiffness, with raised inflammatory markers. Ask about headache, scalp tenderness, jaw claudication and visual symptoms, because giant cell arteritis coexists and needs urgent high-dose steroids. Exclude mimics, then treat with low-dose prednisolone; a rapid, marked response supports the diagnosis.",
  },
  summary: {
    beginner:
      "Polymyalgia rheumatica is an inflammatory condition of older people. It causes pain and stiffness in both shoulders and hips, worst in the morning. Blood tests show inflammation. A low dose of steroid tablets usually helps within days, and the course is slowly reduced over a year or two.",
    student:
      "Polymyalgia rheumatica (PMR): inflammatory disorder of people over 50 with bilateral shoulder (and often pelvic) girdle pain and morning stiffness lasting more than about 45 minutes, of at least two weeks' duration, with raised erythrocyte sedimentation rate (ESR) or C-reactive protein (CRP). Muscle strength and creatine kinase (CK) are normal. Exclude mimics (inflammatory arthritis, hypothyroidism, myositis, malignancy, infection) with baseline tests, and always ask about giant cell arteritis (GCA). Treat with low-dose oral prednisolone; expect a marked response within about a week, then taper slowly. Add bone protection; consider methotrexate if relapsing.",
    advanced:
      "Imaging shows that the pain arises from subdeltoid and trochanteric bursitis, biceps tenosynovitis and synovitis rather than from muscle, which is why CK and biopsy are normal. PMR has no diagnostic test: it is a clinical diagnosis after exclusion, confirmed by steroid response, and a poor response should prompt reconsideration. Late-onset rheumatoid arthritis and paraneoplastic syndromes can present identically. Some patients have subclinical large-vessel vasculitis.",
  },
  normal: {
    beginner: "Shoulders and hips move easily because smooth cushions and tendons glide over each other.",
    student:
      "The shoulder and hip girdles contain synovial joints, bursae (subacromial-subdeltoid, trochanteric, iliopsoas) and tendon sheaths lined by synovium, which secretes lubricating fluid and is normally thin and uninflamed.",
    advanced: "Normal morning stiffness after rest lasts minutes; prolonged stiffness reflects synovial inflammation and fluid accumulation overnight.",
  },
  keyPoints: [
    "Over 50, bilateral shoulder and hip girdle pain with long morning stiffness and raised ESR or CRP: think PMR.",
    "Strength and CK are normal: it is not a myositis.",
    "Always ask about headache, jaw claudication and visual symptoms: GCA needs urgent high-dose steroids.",
    "Low-dose prednisolone gives a dramatic response; a poor response means reconsider the diagnosis.",
    "Long taper: bone protection and steroid safety advice.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Age over 50 and genetic susceptibility",
      why: {
        beginner: "It almost only happens in older people, and the cause is not known.",
        student: "Peak in the 70s, commoner in women and in northern Europeans; shares HLA associations and immune ageing with GCA. No trigger is proven.",
      },
      claims: ["MSK-PMR-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Innate immune activation with IL-6 release",
      from: [{ id: "trigger", verb: "leads to", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "The immune system becomes overactive and releases chemical messengers that cause inflammation.",
        student: "Activated monocytes and macrophages release IL-6, which drives the acute phase response; the initiating event is uncertain.",
      },
      claims: ["MSK-PMR-010"],
    },
    {
      id: "bursitis",
      kind: "process",
      label: "Bursitis and tenosynovitis of the shoulder and hip girdles",
      from: [{ id: "immune", verb: "targets synovium, causing", type: "causes" }],
      predict: "If the inflammation is in bursae and tendon sheaths rather than muscle, what would you expect the CK to be?",
      why: {
        beginner: "The cushions and tendon linings around the shoulders and hips swell and become sore.",
        student: "Subdeltoid and trochanteric bursitis, long head of biceps tenosynovitis and mild glenohumeral or hip synovitis on ultrasound or MRI.",
      },
      claims: ["MSK-PMR-010"],
    },
    {
      id: "stiffness",
      kind: "symptom",
      label: "Bilateral girdle pain and prolonged morning stiffness",
      from: [{ id: "bursitis", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Both shoulders and hips ache and are very stiff in the morning, making it hard to dress or stand up.",
        student: "Symmetrical proximal pain and stiffness lasting more than about 45 minutes, with painful limitation of active movement; weakness is apparent only from pain.",
      },
      claims: ["MSK-PMR-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Fatigue, low mood, weight loss, low-grade fever",
      from: [{ id: "immune", verb: "through cytokines causes", type: "causes" }],
      why: "IL-6 and other cytokines cause malaise, anorexia and low mood. Marked weight loss or fever should prompt a search for malignancy, infection or GCA.",
      claims: ["MSK-PMR-010"],
    },
    {
      id: "markers",
      kind: "lab",
      label: "Raised ESR and CRP with normal CK",
      from: [{ id: "immune", verb: "is revealed by", type: "reveals" }],
      why: {
        beginner: "Blood tests show inflammation, but the muscle enzyme test is normal.",
        student: "Raised ESR or CRP, often normocytic anaemia; CK normal because muscle is not inflamed; rheumatoid factor and anti-CCP usually negative.",
      },
      claims: ["MSK-PMR-010", "MSK-PMR-020"],
    },
    {
      id: "gca",
      kind: "complication",
      label: "Giant cell arteritis",
      from: [{ id: "immune", verb: "can extend to arteries as", type: "risk" }],
      why: {
        beginner: "Some people also get inflamed arteries in the head, which can threaten sight.",
        student: "PMR and GCA overlap; GCA can appear at diagnosis or later, often as steroids are tapered. Low-dose steroids do not protect against it.",
      },
      claims: ["MSK-PMR-010", "MSK-PMR-001", "MSK-PMR-020"],
    },
    {
      id: "steroid",
      kind: "complication",
      label: "Relapse on tapering and steroid side effects",
      from: [{ id: "immune", verb: "is suppressed but not cured, so", type: "worsens" }],
      why: "Relapse is common during the taper; the cumulative dose brings osteoporosis, diabetes, hypertension, weight gain, cataract and infection.",
      claims: ["MSK-PMR-001", "MSK-PMR-020"],
    },
  ],
  mindMap: [
    { label: "Who", items: ["Over 50", "Women more than men", "Associated with GCA"] },
    { label: "Features", items: ["Bilateral shoulder pain", "Hip girdle pain", "Morning stiffness", "Fatigue", "Normal strength"] },
    { label: "Mimics", items: ["Late-onset rheumatoid arthritis", "Hypothyroidism", "Myositis", "Malignancy or myeloma", "Infection", "Statin myopathy"] },
    { label: "Tests", items: ["ESR and CRP", "CK", "TSH", "Protein electrophoresis", "Calcium, renal and liver function", "Rheumatoid factor and anti-CCP"] },
    { label: "Treatment", items: ["Low-dose prednisolone", "Slow taper", "Bone protection", "Methotrexate if relapsing"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bilateral shoulder and upper arm aching, then hips and thighs", node: "stiffness", presents: ["muscle-pain-myalgia", "joint-pain-swelling-stiffness-acute-and-chronic"], claims: ["MSK-PMR-010"] },
      { text: "Morning stiffness lasting more than about 45 minutes; difficulty dressing or rising from a chair", node: "stiffness" },
      { text: "Fatigue, low mood, reduced appetite and weight loss", node: "systemic", presents: ["fatigue", "weight-loss"] },
      { text: "Headache, scalp tenderness, jaw claudication or visual symptoms suggest coexisting GCA", node: "gca", presents: ["headache"] },
    ],
    signs: [
      { text: "Painful limitation of active shoulder and hip movement", node: "bursitis" },
      { text: "Normal muscle strength once pain is allowed for; no muscle wasting", node: "stiffness" },
      { text: "Occasional peripheral synovitis (wrist, knee); prominent synovitis suggests rheumatoid arthritis", node: "bursitis" },
    ],
    labs: [
      { text: "Raised ESR and CRP; normal CK", node: "markers" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ESR, CRP, FBC, renal and liver function, calcium, CK, TSH",
        shows: {
          beginner: "Blood tests show inflammation and help rule out other causes.",
          student: "Confirms an acute phase response and excludes mimics: hypothyroidism (TSH), myositis (CK), hypercalcaemia or renal impairment (myeloma, malignancy).",
        },
        node: "markers",
        claims: ["MSK-PMR-020"],
      },
      { test: "Protein electrophoresis, rheumatoid factor or anti-CCP, urinalysis; chest X-ray if indicated", shows: "Screens for myeloma, rheumatoid arthritis and other systemic disease.", node: "markers", claims: ["MSK-PMR-020"] },
    ],
    confirmatory: [
      { test: "Clinical diagnosis with response to low-dose prednisolone", shows: "Marked improvement within about a week supports PMR; a poor response should prompt review of the diagnosis.", node: "stiffness", claims: ["MSK-PMR-001"] },
    ],
    definitive: [
      { test: "Ultrasound or MRI of shoulders and hips (specialist)", shows: "Subdeltoid or trochanteric bursitis and biceps tenosynovitis when the diagnosis is uncertain.", node: "bursitis", claims: ["MSK-PMR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Ask about GCA symptoms; if present, treat as GCA with urgent high-dose steroids and same-day referral", claims: ["MSK-PMR-020"] },
    ],
    firstLine: [
      { action: "Low-dose oral prednisolone once mimics are excluded; review response after about a week", claims: ["MSK-PMR-001", "MSK-PMR-020"] },
      { action: "Bone protection (calcium and vitamin D, consider a bisphosphonate), steroid card and advice not to stop suddenly", claims: ["MSK-PMR-001", "MSK-PMR-020"] },
    ],
    definitive: [
      { action: "Slow taper over one to two years guided by symptoms and inflammatory markers; return to the last effective dose for relapse", claims: ["MSK-PMR-001"] },
    ],
    escalation: [
      { action: "Refer to rheumatology if atypical (under 60, peripheral arthritis, normal markers, poor response) or for relapse; consider methotrexate as a steroid-sparing agent", claims: ["MSK-PMR-001", "MSK-PMR-020"] },
    ],
  },
  reasoning: [
    { answer: "Bursae and tendon sheaths around the shoulders and hips are thin, uninflamed and let structures glide." },
    { answer: "Innate immune activation with IL-6 inflames these bursae and sheaths in older people." },
    { answer: "Pain and stiffness of both girdles, worst after rest, with systemic upset and raised acute phase markers." },
    { answer: "Bilateral shoulder and hip pain, morning stiffness, normal strength, raised ESR or CRP, over 50." },
    { answer: "Late-onset rheumatoid arthritis, hypothyroidism, myositis or statin myopathy, myeloma or other malignancy, infection, osteoarthritis or rotator cuff disease." },
    { answer: "Headache, jaw claudication or visual symptoms (GCA); weight loss or night sweats (malignancy); fever (infection)." },
    { answer: "Exclude mimics, treat with low-dose steroid, use the response as part of the diagnosis, then taper slowly and protect bone." },
    { answer: "Cranial symptoms switch to GCA treatment; a poor response reopens the diagnosis; relapses bring a steroid-sparing agent." },
  ],
  twist: {
    change: "Three weeks into treatment she reports little improvement in her stiffness, and her CRP is still high.",
    consequence: "PMR responds dramatically to low-dose steroid. A poor response points to another diagnosis, such as late-onset rheumatoid arthritis, malignancy or infection, and should prompt reassessment and referral rather than higher doses.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why patients with polymyalgia rheumatica feel weak but have a normal creatine kinase.",
      prompt: "Where is the inflammation?",
      keyPoints: ["Inflammation is in bursae, tendon sheaths and synovium", "Muscle fibres are not damaged", "CK comes from damaged muscle, so it is normal", "Weakness is due to pain and stiffness, not muscle disease"],
      model: "The inflammation in PMR lies in periarticular structures such as the subdeltoid bursa and biceps tendon sheath, not in muscle. Muscle fibres are intact, so CK is not released. Patients find movement difficult because of pain and stiffness, and true strength is normal once pain is allowed for.",
      rule: "Myalgia without myositis.",
    },
    q2: {
      kind: "recognition",
      stem: "A 76-year-old man has two months of bilateral shoulder and hip aching with stiffness lasting two hours each morning. Strength is normal. ESR is raised and CK normal.",
      prompt: "What is the likely diagnosis and what must you ask?",
      keyPoints: ["Over 50", "Bilateral girdle pain and long morning stiffness", "Raised ESR, normal CK", "Ask about headache, jaw claudication, visual change"],
      model: "Polymyalgia rheumatica. Ask about headache, scalp tenderness, jaw claudication and visual disturbance to exclude giant cell arteritis before starting low-dose steroid.",
      answerLabel: "PMR; ask about GCA",
      rule: "PMR: always screen for GCA.",
    },
    q3: {
      kind: "management",
      stem: "A 69-year-old woman has typical PMR with no cranial symptoms. Mimics have been excluded.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Low-dose oral prednisolone with a slow taper", why: "Correct. A rapid response is expected and supports the diagnosis." },
        { text: "High-dose prednisolone as for giant cell arteritis", why: "Not needed without cranial or visual features; adds steroid harm.", errorType: "threshold" },
        { text: "A non-steroidal anti-inflammatory drug alone long term", why: "Rarely controls PMR and carries risk in older people.", errorType: "knowledge" },
        { text: "Methotrexate alone as first treatment", why: "A steroid-sparing agent for relapsing disease, not monotherapy at diagnosis.", errorType: "sequencing" },
        { text: "Physiotherapy alone", why: "Does not treat the inflammation.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Low-dose prednisolone, bone protection and a slow taper over one to two years.",
      rule: "PMR: low dose; GCA: high dose.",
    },
    q4: {
      kind: "investigation",
      stem: "A 66-year-old with proximal aching and stiffness has normal ESR and CRP, a raised CK and true proximal weakness.",
      lead: "What does this pattern suggest?",
      options: [
        { text: "A myopathy, such as myositis, hypothyroidism or statin myopathy", why: "Correct. Raised CK and true weakness point to muscle disease, not PMR." },
        { text: "Typical polymyalgia rheumatica", why: "PMR has normal CK and normal strength.", errorType: "discrimination" },
        { text: "Giant cell arteritis", why: "Would usually raise ESR and CRP; CK is not a feature.", errorType: "reading" },
        { text: "Fibromyalgia", why: "Fibromyalgia has normal CK and no true weakness.", errorType: "discrimination" },
        { text: "Osteoarthritis of the shoulders", why: "Does not raise CK or cause symmetrical proximal weakness.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Check TSH, review statins and consider inflammatory myositis.",
      rule: "Raised CK means muscle, not PMR.",
    },
    q5: {
      kind: "discrimination",
      stem: "A patient diagnosed with PMR has swelling of the small joints of both hands and a positive anti-CCP antibody.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Late-onset rheumatoid arthritis", why: "Correct. Can begin with a polymyalgic picture; peripheral synovitis and anti-CCP favour it." },
        { text: "PMR with a false-positive test", why: "Anti-CCP is highly specific for rheumatoid arthritis.", errorType: "reading" },
        { text: "Giant cell arteritis", why: "Does not cause small joint synovitis.", errorType: "knowledge" },
        { text: "Gout", why: "Usually monoarticular and acute; anti-CCP not explained.", errorType: "discrimination" },
        { text: "Osteoarthritis of the hands", why: "Bony swelling of the distal joints, no anti-CCP.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Refer to rheumatology for disease-modifying treatment.",
      rule: "Polymyalgic onset plus synovitis: think rheumatoid arthritis.",
    },
  },
  levels: {
    "Age over 50 and genetic susceptibility": { beginner: "Older age and genes" },
    "Innate immune activation with IL-6 release": { beginner: "The immune system becomes overactive" },
    "Bursitis and tenosynovitis of the shoulder and hip girdles": { beginner: "Swelling around the shoulders and hips" },
    "Bilateral girdle pain and prolonged morning stiffness": { beginner: "Sore, stiff shoulders and hips in the morning" },
    "Fatigue, low mood, weight loss, low-grade fever": { beginner: "Tiredness and feeling unwell" },
    "Raised ESR and CRP with normal CK": { beginner: "Blood tests show inflammation" },
    "Giant cell arteritis": { beginner: "Inflamed arteries in the head" },
    "Relapse on tapering and steroid side effects": { beginner: "Flares and steroid side effects" },
  },
  enquiry: {
    opening: "PMR is defined by its response to steroids, yet there is still no test that proves it.",
    questions: [
      {
        question: "Do all people with PMR have hidden inflammation of their large arteries?",
        status: "debated",
        answer: {
          beginner: "Scans sometimes show inflamed large arteries in people with PMR who feel no artery symptoms. Doctors do not yet know how much this matters.",
          student: "PET-CT studies find large-vessel inflammation in a proportion of people with PMR alone; this may explain relapses or poor steroid response in some.",
          advanced: "Whether PMR and GCA are one disease spectrum, and whether subclinical vasculitis justifies imaging or different treatment, is unresolved. Routine vascular imaging in PMR is not standard practice.",
        },
        discriminate: "Do patients with PMR and vascular uptake on PET-CT relapse more or develop aneurysms more often than those without?",
        limits: "Studies are small, use different imaging definitions and are often done in referred, atypical patients.",
        claims: ["MSK-PMR-010"],
      },
    ],
  },
  sources: [S.cksPMR, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-PMR-010", text: "Epidemiology of PMR (over 50, female predominance, link with GCA); IL-6 driven innate immune activation; imaging evidence of bursitis, tenosynovitis and synovitis rather than myositis; normal CK and strength; clinical features and mimics; subclinical large-vessel vasculitis on PET-CT. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-PMR-001", text: "Polymyalgia rheumatica is seldom diagnosed under 50, peaks over 65 and is more common in women. Suspect it over 50 with bilateral shoulder and/or pelvic girdle pain for more than 2 weeks, morning stiffness over 45 minutes and an acute phase response. Working diagnosis: core features, exclusion of mimics such as rheumatoid arthritis and fibromyalgia, response to oral corticosteroids within a week and normal inflammatory markers within 4 weeks. Giant cell arteritis may occur abruptly early in the course. Treatment often lasts 1 to 2 years; taper gradually once symptoms are controlled; relapse is common and responds to restarting or increasing the dose. Assess for relapse, GCA and steroid adverse effects, and manage osteoporosis risk. Refer to rheumatology if the diagnosis is doubtful (atypical features, no acute phase response, poor response), if steroids cannot be reduced without relapse, or if needed for more than 2 years.", source: "nice-cks-polymyalgia-rheumatica", locator: "CKS Polymyalgia rheumatica: Summary", review: "unreviewed" },
    { id: "MSK-PMR-020", text: "Baseline tests to exclude mimics (full list, CK, TSH, protein electrophoresis, rheumatoid factor or anti-CCP); imaging; urgent high-dose steroids for GCA; bone protection detail and steroid card; methotrexate as a steroid-sparing agent. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
