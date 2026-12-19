import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Juvenile idiopathic arthritis. Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE or other UK guidance.
 */
export const juvenileIdiopathicArthritis: TopicPage = {
  slug: "juvenile-idiopathic-arthritis",
  vignette: {
    text:
      "A 3-year-old girl has had a swollen left knee for two months. Her parents noticed she limps first thing in the morning and after naps, then runs about normally later in the day. She does not complain much of pain and has had no fever or rash. The knee is warm, with an effusion and slightly reduced extension. Her full blood count is normal and an antinuclear antibody test is positive.",
    question: "Why does she limp mainly after rest, and which part of her body, apart from the knee, needs checking regularly?",
    reveal:
      "Juvenile idiopathic arthritis, oligoarticular type. Chronic synovial inflammation causes stiffness after inactivity (gelling). Young girls with a positive antinuclear antibody have the highest risk of chronic anterior uveitis, which causes no symptoms and can lead to blindness, so they need regular slit-lamp screening by an ophthalmologist. Treat with joint injection of corticosteroid and physiotherapy, with methotrexate if needed.",
  },
  summary: {
    beginner:
      "Juvenile idiopathic arthritis is long-lasting joint inflammation in children with no other cause found. Joints become swollen and stiff, especially after resting. Some types affect the eyes silently or cause fevers and rashes. Specialist children's teams use joint injections, medicines that calm the immune system and physiotherapy so that children can grow and play normally.",
    student:
      "Juvenile idiopathic arthritis (JIA): arthritis starting before 16 years, lasting at least six weeks, with other causes excluded. Subtypes: oligoarticular (up to four joints in the first six months; commonest; young girls; antinuclear antibody (ANA) positive; high uveitis risk), polyarticular rheumatoid factor (RF) negative or positive, systemic (quotidian fever, evanescent salmon-pink rash, hepatosplenomegaly, serositis; risk of macrophage activation syndrome), enthesitis-related (older boys, HLA-B27), psoriatic and undifferentiated. Diagnosis is clinical; tests exclude infection, malignancy and other causes. Management: paediatric rheumatology, NSAIDs for symptoms, intra-articular corticosteroid, methotrexate, biologics (anti-TNF, IL-6 or IL-1 blockade), physiotherapy and uveitis screening.",
    advanced:
      "JIA is a group of distinct diseases: systemic JIA is autoinflammatory (innate, IL-1 and IL-6 driven) and resembles adult-onset Still's disease, whereas the others are autoimmune and adaptive. RF-positive polyarticular JIA is essentially childhood rheumatoid arthritis. Normal inflammatory markers do not exclude JIA, and a raised ANA is a marker of uveitis risk rather than a diagnostic test. Chronic inflammation affects growth plates, causing leg length discrepancy and micrognathia.",
  },
  normal: {
    beginner: "Joints have a thin smooth lining that makes a little fluid so bones glide. Children's bones grow from soft plates near the joints.",
    student:
      "The synovium is a thin lining that produces hyaluronic acid-rich fluid. Near joints the growth plates (physes) are sensitive to blood flow and inflammatory cytokines.",
    advanced: "Immune tolerance to self-antigens in synovium depends on regulatory T cells; the anterior uvea is an immune-privileged site that can lose this protection.",
  },
  keyPoints: [
    "Arthritis before 16 years, lasting six weeks or more, with no other cause: JIA.",
    "Oligoarticular JIA in young ANA-positive girls: high risk of silent anterior uveitis; needs slit-lamp screening.",
    "Systemic JIA: daily spiking fever, salmon-pink rash, organomegaly; watch for macrophage activation syndrome.",
    "A hot single joint with fever is septic arthritis until proven otherwise; night pain or cytopenias suggest leukaemia.",
    "Treatment: joint injections, methotrexate, biologics, physiotherapy, eye screening.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Genetic susceptibility with an unknown environmental trigger",
      why: {
        beginner: "Some children inherit a tendency, and something unknown sets it off.",
        student: "HLA associations differ by subtype (for example HLA-B27 in enthesitis-related JIA); infections are suspected but no trigger is proven.",
      },
      claims: ["MSK-JIA-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Loss of immune tolerance in the synovium",
      from: [{ id: "trigger", verb: "leads to", type: "causes" }],
      why: {
        beginner: "The immune system mistakenly attacks the lining of the joint.",
        student: "Autoreactive T cells and B cells drive cytokine release (TNF, IL-6) in most subtypes; systemic JIA is driven instead by innate IL-1 and IL-6.",
      },
      claims: ["MSK-JIA-010"],
    },
    {
      id: "synovitis",
      kind: "process",
      label: "Chronic synovitis with effusion",
      from: [{ id: "immune", verb: "causes", type: "causes" }],
      predict: "Fluid and stiffness build up while the joint is still. When would you expect the limp to be worst?",
      why: {
        beginner: "The joint lining thickens and makes extra fluid, so the joint swells and stiffens.",
        student: "Synovial proliferation, vascular pannus and effusion. Stiffness after inactivity (gelling) is characteristic; young children may limp rather than report pain.",
      },
      claims: ["MSK-JIA-010"],
    },
    {
      id: "joint",
      kind: "sign",
      label: "Swollen, stiff joint with morning limp",
      from: [{ id: "synovitis", verb: "presents as", type: "causes" }],
      why: {
        beginner: "A swollen joint that is stiff after sleep, often with a limp that improves later in the day.",
        student: "Effusion, warmth, reduced range and contracture; the knee is the commonest joint in oligoarticular disease.",
      },
      claims: ["MSK-JIA-010"],
    },
    {
      id: "uveitis",
      kind: "complication",
      label: "Silent chronic anterior uveitis",
      from: [{ id: "immune", verb: "can also target the eye, causing", type: "risk" }],
      why: {
        beginner: "The front of the eye can become inflamed without redness or pain, and sight can be damaged before anyone notices.",
        student: "Highest risk in young, ANA-positive girls with oligoarticular disease. Causes cataract, glaucoma and band keratopathy if missed; screened by slit-lamp examination.",
      },
      claims: ["MSK-JIA-010", "MSK-JIA-020"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Systemic JIA: spiking fever, salmon-pink rash, organomegaly",
      from: [{ id: "immune", verb: "in the autoinflammatory subtype causes", type: "causes" }],
      why: {
        beginner: "Some children have high fevers each day, a pink rash that comes and goes, and swollen glands, liver or spleen.",
        student: "Daily (quotidian) fever spikes, evanescent rash with fever, lymphadenopathy, hepatosplenomegaly and serositis; arthritis may follow later.",
      },
      claims: ["MSK-JIA-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Markers vary: ANA, RF, HLA-B27, raised CRP in systemic",
      from: [{ id: "immune", verb: "is reflected in", type: "reveals" }],
      why: {
        beginner: "No single blood test proves it; some tests help sort the type and predict eye problems.",
        student: "Inflammatory markers are often normal in oligoarticular disease and very high in systemic JIA (with raised ferritin, white cells and platelets). ANA predicts uveitis; RF and anti-CCP define the polyarticular RF-positive group.",
      },
      claims: ["MSK-JIA-010", "MSK-JIA-020"],
    },
    {
      id: "mas",
      kind: "complication",
      label: "Macrophage activation syndrome",
      from: [{ id: "systemic", verb: "can tip into", type: "risk" }],
      why: "Life-threatening uncontrolled immune activation: persistent fever, falling platelets and white cells, very high ferritin, falling ESR, deranged liver tests and coagulopathy.",
      claims: ["MSK-JIA-010", "MSK-JIA-020"],
    },
    {
      id: "growth",
      kind: "complication",
      label: "Joint damage and growth disturbance",
      from: [{ id: "synovitis", verb: "if uncontrolled causes", type: "risk" }],
      why: "Erosion, contractures, leg length discrepancy from local overgrowth, micrognathia with jaw involvement, and short stature from disease and steroids.",
      claims: ["MSK-JIA-010"],
    },
  ],
  mindMap: [
    { label: "Subtypes", items: ["Oligoarticular", "Polyarticular RF negative", "Polyarticular RF positive", "Systemic", "Enthesitis-related", "Psoriatic"] },
    { label: "Exclude", items: ["Septic arthritis", "Reactive arthritis", "Leukaemia or neuroblastoma", "Trauma or non-accidental injury", "Haemophilia", "Lyme disease"] },
    { label: "Tests", items: ["FBC and film", "CRP and ESR", "ANA", "RF and anti-CCP", "HLA-B27", "Ultrasound or MRI"] },
    { label: "Treatment", items: ["NSAIDs", "Intra-articular corticosteroid", "Methotrexate", "Anti-TNF", "IL-6 or IL-1 blockade", "Physiotherapy"] },
    { label: "Complications", items: ["Uveitis", "Macrophage activation syndrome", "Growth disturbance", "Contractures"] },
  ],
  presentation: {
    symptoms: [
      { text: "Joint swelling and stiffness after rest; limp worse in the morning", node: "joint", presents: ["joint-pain-swelling-stiffness-acute-and-chronic", "limping-child"], claims: ["MSK-JIA-010"] },
      { text: "Daily spiking fever with a fleeting rash", node: "systemic", presents: ["fever", "skin-rash-acute-and-chronic"] },
      { text: "Usually no eye symptoms despite uveitis; occasionally a red or painful eye in enthesitis-related disease", node: "uveitis", presents: ["red-eye"] },
    ],
    signs: [
      { text: "Warm effusion with reduced range, often the knee", node: "joint" },
      { text: "Lymphadenopathy and hepatosplenomegaly in systemic JIA", node: "systemic", presents: ["lymphadenopathy", "organomegaly"] },
      { text: "Leg length discrepancy, muscle wasting or fixed flexion", node: "growth" },
    ],
    labs: [
      { text: "ANA positive in many with oligoarticular disease; inflammatory markers may be normal", node: "labs" },
      { text: "Very high CRP, ferritin, white cells and platelets in systemic JIA", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "FBC and blood film, CRP and ESR",
        shows: {
          beginner: "Blood tests look for infection or blood cancers, which can cause similar joint pain.",
          student: "Cytopenias, blasts or a raised LDH suggest leukaemia; a high CRP with fever and a single hot joint suggests infection.",
        },
        node: "labs",
        claims: ["MSK-JIA-020"],
      },
      { test: "Joint aspiration with Gram stain and culture if septic arthritis is possible", shows: "Excludes infection in an acute hot joint.", node: "synovitis", claims: ["MSK-JIA-020"] },
    ],
    confirmatory: [
      { test: "Clinical diagnosis by paediatric rheumatology after six weeks of arthritis; ANA, RF, anti-CCP, HLA-B27 to classify", shows: "Defines the subtype and uveitis risk.", node: "labs", claims: ["MSK-JIA-020"] },
      { test: "Ultrasound or MRI of affected joints", shows: "Synovitis and effusion, and detects joint involvement not found clinically.", node: "synovitis", claims: ["MSK-JIA-020"] },
    ],
    definitive: [
      { test: "Slit-lamp examination by ophthalmology, at diagnosis and regularly thereafter", shows: "Detects silent anterior uveitis; frequency depends on subtype, ANA and age.", node: "uveitis", claims: ["MSK-JIA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exclude septic arthritis and malignancy; urgent paediatric review for a febrile child with suspected systemic JIA or macrophage activation syndrome", claims: ["MSK-JIA-001", "MSK-JIA-020"] },
    ],
    firstLine: [
      { action: "Refer to paediatric rheumatology; NSAIDs for symptom relief; intra-articular corticosteroid injection for affected joints", claims: ["MSK-JIA-001", "MSK-JIA-020"] },
      { action: "Physiotherapy and occupational therapy; support for school and family", claims: ["MSK-JIA-020"] },
    ],
    definitive: [
      { action: "Methotrexate for polyarticular or persistent disease, with folic acid and blood monitoring", claims: ["MSK-JIA-020"] },
    ],
    escalation: [
      { action: "Biologics for inadequate response: anti-TNF (such as etanercept or adalimumab); IL-6 or IL-1 blockade for systemic JIA", claims: ["MSK-JIA-020"] },
      { action: "Macrophage activation syndrome: emergency high-dose corticosteroid and specialist immunosuppression", claims: ["MSK-JIA-020"] },
    ],
  },
  reasoning: [
    { answer: "The synovium makes lubricating fluid and children's growth plates near joints respond to local blood flow." },
    { answer: "Loss of immune tolerance causes chronic synovitis; in systemic JIA the innate immune system is overactive." },
    { answer: "Swelling, stiffness, joint damage and growth disturbance; silent uveitis; systemic inflammation and macrophage activation." },
    { answer: "A child with a swollen stiff joint and morning limp for six weeks or more, sometimes with fever and rash." },
    { answer: "Septic arthritis, reactive arthritis, leukaemia or neuroblastoma, trauma or non-accidental injury, haemophilia, Perthes disease, Lyme disease." },
    { answer: "Fever with a hot joint (sepsis), night pain or cytopenias (malignancy), falling counts and rising ferritin in systemic JIA (macrophage activation)." },
    { answer: "Control inflammation early to protect joints and growth, screen the eyes, and keep the child active." },
    { answer: "Subtype, number of joints, uveitis and response to methotrexate decide escalation to biologics." },
  ],
  twist: {
    change: "A 4-year-old with three weeks of knee pain wakes at night with leg pain, looks pale and has bruising; the platelet count is low.",
    consequence: "Night pain, pallor, bruising and cytopenias suggest acute lymphoblastic leukaemia rather than JIA. A blood film and urgent haematology assessment are needed, and steroid injection must not be given before malignancy is excluded.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a child with JIA of one knee might develop a longer leg on that side.",
      prompt: "What does inflammation do to blood flow near a growth plate?",
      keyPoints: ["Chronic synovitis increases local blood flow", "Cytokines and hyperaemia stimulate the adjacent growth plate", "Overgrowth of that limb", "Leg length discrepancy"],
      model: "Persistent synovitis increases blood flow around the knee and exposes the nearby growth plates to inflammatory mediators. This stimulates growth on the affected side, so the leg becomes longer. Prolonged or severe disease can instead cause early closure and shortening.",
      rule: "Inflamed joint, altered growth.",
    },
    q2: {
      kind: "recognition",
      stem: "A 5-year-old has had a daily fever spiking to 39.5 degrees for three weeks, a pink rash that appears with the fever, enlarged liver and spleen, and now a swollen wrist. CRP and ferritin are very high.",
      prompt: "What is the likely diagnosis and what complication must you watch for?",
      keyPoints: ["Quotidian fever", "Evanescent salmon-pink rash", "Organomegaly and arthritis", "Watch for macrophage activation syndrome"],
      model: "Systemic JIA, after excluding infection and malignancy. Watch for macrophage activation syndrome: falling platelets and white cells, rising ferritin and deranged liver tests.",
      answerLabel: "Systemic JIA; watch for MAS",
      rule: "Fever plus rash plus arthritis: think systemic JIA.",
    },
    q3: {
      kind: "investigation",
      stem: "A 3-year-old ANA-positive girl is newly diagnosed with oligoarticular JIA. Her eyes look normal and she has no complaints.",
      lead: "What is the most important additional step?",
      options: [
        { text: "Regular slit-lamp screening by ophthalmology", why: "Correct. She is at highest risk of silent anterior uveitis." },
        { text: "No eye review unless her eyes become red", why: "Uveitis in JIA is usually painless and white.", errorType: "knowledge" },
        { text: "Fundoscopy by the GP once a year", why: "Anterior chamber inflammation needs slit-lamp examination.", errorType: "application" },
        { text: "HLA-B27 testing to predict uveitis", why: "ANA, not HLA-B27, marks risk in this subtype.", errorType: "discrimination" },
        { text: "MRI of the orbits", why: "Not a screening test for uveitis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Screening frequency depends on subtype, ANA status, age at onset and disease duration.",
      rule: "Young, girl, ANA positive: look at the eyes.",
    },
    q4: {
      kind: "management",
      stem: "A 10-year-old with polyarticular JIA continues to have five active joints despite NSAIDs and joint injections.",
      lead: "What is the next step?",
      options: [
        { text: "Methotrexate", why: "Correct. First-line disease-modifying drug in JIA." },
        { text: "Long-term oral prednisolone", why: "Growth suppression and other harms; used only as a bridge.", errorType: "application" },
        { text: "Anti-TNF before any conventional disease-modifying drug", why: "Usually used after methotrexate fails or is not tolerated.", errorType: "sequencing" },
        { text: "Higher dose of the NSAID alone", why: "Does not modify disease.", errorType: "knowledge" },
        { text: "Arthroscopic washout of all joints", why: "Not a treatment for inflammatory arthritis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Methotrexate, then a biologic if there is an inadequate response.",
      rule: "Persistent JIA: methotrexate, then biologic.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 7-year-old has a two-day history of a hot, very painful swollen knee, refuses to bear weight and has a temperature of 39 degrees. CRP is high.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Septic arthritis", why: "Correct. Acute, very painful, febrile monoarthritis needs urgent aspiration and antibiotics." },
        { text: "Oligoarticular JIA", why: "JIA needs six weeks of arthritis and is usually not this painful or febrile.", errorType: "threshold" },
        { text: "Systemic JIA", why: "Diagnosed only after a longer course with quotidian fever and rash.", errorType: "threshold" },
        { text: "Transient synovitis", why: "Usually hip, mild, low fever and well child.", errorType: "discrimination" },
        { text: "Osgood-Schlatter disease", why: "Tibial tubercle pain in active adolescents, no effusion or fever.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Exclude infection first; JIA is a diagnosis of exclusion after six weeks.",
      rule: "Hot joint and fever: aspirate first.",
    },
  },
  levels: {
    "Genetic susceptibility with an unknown environmental trigger": { beginner: "Genes and an unknown trigger" },
    "Loss of immune tolerance in the synovium": { beginner: "The immune system attacks the joint lining" },
    "Chronic synovitis with effusion": { beginner: "The joint lining swells and makes fluid" },
    "Swollen, stiff joint with morning limp": { beginner: "Swollen, stiff joint and a limp" },
    "Silent chronic anterior uveitis": { beginner: "Hidden eye inflammation" },
    "Systemic JIA: spiking fever, salmon-pink rash, organomegaly": { beginner: "Fevers, rash and big glands" },
    "Markers vary: ANA, RF, HLA-B27, raised CRP in systemic": { beginner: "Blood tests help sort the type" },
    "Macrophage activation syndrome": { beginner: "A dangerous immune overreaction" },
    "Joint damage and growth disturbance": { beginner: "Joint damage and uneven growth" },
  },
  enquiry: {
    opening: "JIA is one name for several different diseases, and the classification is being redrawn.",
    questions: [
      {
        question: "Should JIA be reclassified so that childhood forms match their adult equivalents?",
        status: "debated",
        answer: {
          beginner: "Some types of childhood arthritis look like adult diseases. Experts are deciding whether to group them the same way.",
          student: "RF-positive polyarticular JIA resembles adult rheumatoid arthritis, enthesitis-related JIA resembles spondyloarthritis, and systemic JIA resembles adult-onset Still's disease; ANA-positive early-onset arthritis may be its own disease.",
          advanced: "Proposed classifications group children by biology (such as ANA positivity and early onset) rather than joint count. Whether this improves treatment choice and trial design is still being tested.",
        },
        discriminate: "Does grouping by ANA status and age at onset predict uveitis and treatment response better than joint count?",
        limits: "Proposed criteria still need validation in large, diverse cohorts.",
        claims: ["MSK-JIA-010"],
      },
    ],
  },
  sources: [S.cksLimp, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-JIA-010", text: "Definition of JIA (onset before 16, arthritis at least six weeks, other causes excluded); subtypes and their HLA and antibody associations; autoimmune versus autoinflammatory (systemic) mechanisms; synovitis and gelling; ANA-associated chronic anterior uveitis; features of systemic JIA and macrophage activation syndrome; growth disturbance; differentials; classification debate. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-JIA-001", text: "Red flags in a limping child: night pain, a red swollen or stiff joint, weight loss, fever, night sweats or fatigue, unexplained rash or bruising, morning stiffness, inability to bear weight, severe pain after trauma, a palpable mass. Urgent specialist assessment for fever or red flags, possible maltreatment, age under 3 years (transient synovitis is rare, septic arthritis commoner) or age over 9 with painful or restricted hip movement (possible SUFE). Transient synovitis is managed in primary care with rest, analgesia and safety-netting; if improving within 48 hours, review at 1 week; worsening or not resolving needs urgent hospital assessment. X-ray for trauma or focal bony tenderness; persistent limp with a normal X-ray goes to paediatric orthopaedics or rheumatology.", source: "nice-cks-acute-childhood-limp", locator: "Summary", review: "unreviewed" },
    { id: "MSK-JIA-020", text: "FBC, film and inflammatory markers to exclude malignancy and infection; aspiration if septic arthritis possible; ANA, RF, anti-CCP and HLA-B27 to classify; imaging of joints; slit-lamp uveitis screening by risk; referral to paediatric rheumatology; NSAIDs, intra-articular corticosteroid, physiotherapy; methotrexate; biologics (anti-TNF, IL-6 or IL-1 blockade) for inadequate response or systemic disease; emergency treatment of macrophage activation syndrome. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
