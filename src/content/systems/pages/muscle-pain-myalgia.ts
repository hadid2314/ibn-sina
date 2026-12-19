import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Muscle pain (myalgia): how muscle produces pain and how to separate overuse and injury, viral myalgia, drug-induced
 * myopathy and rhabdomyolysis, inflammatory myositis, polymyalgia rheumatica, endocrine and metabolic causes,
 * fibromyalgia and necrotising soft tissue infection. Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const musclePainMyalgia: TopicPage = {
  slug: "muscle-pain-myalgia",
  vignette: {
    text:
      "A 34-year-old man is found on his kitchen floor after a night of heavy drinking; he thinks he was lying there for many hours. His thighs and buttocks are painful, swollen and tender, and he has passed a small amount of dark brown urine. Urine dipstick is strongly positive for blood, but microscopy shows few red cells.",
    question: "What is happening to his muscles, and what is the first priority?",
    reveal:
      "Rhabdomyolysis from prolonged compression and immobility. Crushed, ischaemic muscle breaks down and releases myoglobin, potassium, phosphate and creatine kinase (CK) into the blood. Myoglobin colours the urine and reads as blood on dipstick without red cells, and it can injure the kidneys. The priorities are an ECG and potassium level (to look for dangerous hyperkalaemia), CK and renal function, generous IV fluids with close monitoring of urine output, and assessment for compartment syndrome in the swollen limbs.",
  },
  summary: {
    beginner:
      "Aching muscles are very common after exercise, an injury or a viral illness and usually settle by themselves. Less often, muscle pain comes from a medicine (such as a statin), the immune system attacking muscle, a thyroid problem or lack of vitamin D. Pain and stiffness of the shoulders and hips in an older person can come from an inflammatory condition that responds quickly to steroids. Rarely, muscles break down so badly that they harm the kidneys, or a fast-spreading infection is the cause.",
    student:
      "Separate generalised from localised myalgia, and pain alone from pain with weakness. Causes: overuse and delayed-onset muscle soreness, strain, viral infection (influenza and others), drugs (statins, alcohol, corticosteroids for weakness), rhabdomyolysis (crush, prolonged immobility, exertion, drugs, hyperthermia), inflammatory myopathy (polymyositis, dermatomyositis), polymyalgia rheumatica (PMR), endocrine and metabolic disease (hypothyroidism, osteomalacia, electrolyte disturbance) and fibromyalgia. Red flags: true weakness, dark urine, very high CK, rash with weakness, systemic illness, headache or jaw claudication with PMR symptoms (giant cell arteritis), and pain out of proportion with rapidly spreading redness (necrotising fasciitis). Key tests: CK, ESR and CRP, thyroid function, renal function and electrolytes, vitamin D and bone profile.",
    advanced:
      "CK tracks muscle fibre necrosis, not pain: it is normal in PMR and fibromyalgia and may be only modestly raised with statin myalgia, yet very high in rhabdomyolysis and necrotising myopathies. Statin-associated symptoms are often nocebo-related in blinded studies, but a rare immune-mediated necrotising myopathy with anti-HMGCR antibodies persists after stopping the statin. Dermatomyositis in adults is associated with underlying malignancy, which shapes the work-up.",
  },
  normal: {
    beginner: "Muscles contract to move us and have their own pain nerves that fire when they are injured, starved of blood or inflamed.",
    student:
      "Group III and IV afferents in muscle respond to mechanical stress, ischaemic metabolites (lactate, protons, potassium, ATP) and inflammatory mediators. Muscle fibres contain CK and myoglobin, which leak into the blood when the membrane is damaged.",
    advanced: "Central processing amplifies or damps muscle nociceptive input; widespread pain with normal muscle tests suggests altered central processing rather than muscle disease.",
  },
  keyPoints: [
    "Pain alone is usually benign; pain with true weakness needs CK and investigation.",
    "Dark urine, dipstick blood without red cells and very high CK: rhabdomyolysis; fluids and check potassium.",
    "Older adult with shoulder and hip girdle pain, stiffness and raised ESR: polymyalgia rheumatica; ask about headache and jaw claudication.",
    "Proximal weakness with a heliotrope or Gottron rash: dermatomyositis; look for cancer.",
    "Pain out of proportion with spreading redness and systemic illness: necrotising fasciitis.",
  ],
  mechanism: [
    {
      id: "noci",
      kind: "trigger",
      label: "Muscle nociceptors respond to strain, ischaemia and inflammation",
      why: {
        beginner: "Muscles have pain nerves that fire when they are overworked, short of blood or inflamed.",
        student: "Group III and IV afferents sense mechanical stress, metabolites and cytokines; membrane damage releases CK and myoglobin.",
      },
      claims: ["MSP-MYA-010"],
    },
    {
      id: "overuse",
      kind: "process",
      label: "Overuse, strain or viral illness causes self-limiting myalgia",
      from: [{ id: "noci", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "Hard exercise, a pulled muscle or flu makes muscles ache for a few days.",
        student: "Eccentric exercise causes microtrauma and delayed-onset soreness; viral infections cause cytokine-mediated generalised aching; strains cause local tenderness and bruising.",
      },
      claims: ["MSP-MYA-010"],
    },
    {
      id: "toxic",
      kind: "process",
      label: "Crush, immobility, drugs or exertion break down muscle fibres (rhabdomyolysis)",
      from: [{ id: "noci", verb: "are triggered when", type: "causes" }],
      predict: "Why does myoglobinuria give a positive dipstick for blood without red cells on microscopy?",
      why: {
        beginner: "Muscle cells burst and spill their contents into the blood.",
        student: "Prolonged compression, extreme exertion, hyperthermia, seizures, alcohol and drugs (statins, especially with interacting medicines; cocaine) cause sarcolemmal injury, releasing myoglobin, potassium, phosphate and CK.",
      },
      claims: ["MSP-MYA-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Immune inflammation of muscle or of girdle structures (myositis, polymyalgia rheumatica)",
      from: [{ id: "noci", verb: "are triggered when", type: "causes" }],
      why: {
        beginner: "The immune system attacks muscle, or inflames the tissues around the shoulders and hips.",
        student: "Polymyositis and dermatomyositis cause proximal weakness with raised CK; dermatomyositis adds a heliotrope rash and Gottron papules. PMR is inflammation of periarticular structures in people over 50, with girdle pain and stiffness, raised ESR and normal CK; it overlaps with giant cell arteritis.",
      },
      claims: ["MSP-MYA-010"],
    },
    {
      id: "systemic",
      kind: "process",
      label: "Endocrine, metabolic or central pain processing causes (hypothyroidism, osteomalacia, fibromyalgia)",
      from: [{ id: "noci", verb: "are sensitised when", type: "causes" }],
      why: {
        beginner: "An underactive thyroid, low vitamin D, salt imbalances or an over-sensitive pain system can all make muscles ache.",
        student: "Hypothyroidism causes myalgia, cramps and a mildly raised CK; osteomalacia causes bone pain and proximal weakness; low potassium, calcium or magnesium cause cramps. Fibromyalgia causes widespread pain with fatigue and poor sleep but normal tests.",
      },
      claims: ["MSP-MYA-010"],
    },
    {
      id: "girdle",
      kind: "symptom",
      label: "Proximal pain and stiffness, or weakness rising from a chair",
      from: [{ id: "immune", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Difficulty lifting the arms or getting up from a chair, with aching shoulders and hips.",
        student: "PMR: bilateral shoulder and hip girdle pain and morning stiffness, strength preserved but limited by pain. Myositis: true proximal weakness, often with little pain.",
      },
      claims: ["MSP-MYA-010"],
    },
    {
      id: "ck",
      kind: "lab",
      label: "Raised CK and myoglobinuria, or raised ESR with normal CK",
      from: [
        { id: "toxic", verb: "is shown by", type: "reveals" },
        { id: "immune", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "A blood test for a muscle enzyme shows whether muscle is being damaged.",
        student: "Very high CK with dark urine in rhabdomyolysis; raised CK in myositis; normal CK with raised ESR and CRP in PMR; normal tests in fibromyalgia. Check potassium, renal function, thyroid function and vitamin D.",
      },
      claims: ["MSP-MYA-020"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Heliotrope rash, Gottron papules or temporal artery tenderness",
      from: [{ id: "immune", verb: "is suggested by", type: "reveals" }],
      why: "Violaceous eyelid rash and papules over the knuckles in dermatomyositis; scalp tenderness, jaw claudication and visual symptoms suggest giant cell arteritis alongside PMR.",
      claims: ["MSP-MYA-010"],
    },
    {
      id: "aki",
      kind: "complication",
      label: "Acute kidney injury, hyperkalaemia, compartment syndrome or necrotising infection",
      from: [
        { id: "toxic", verb: "can cause", type: "risk" },
        { id: "overuse", verb: "can be mimicked by", type: "risk" },
      ],
      why: "Myoglobin causes tubular injury and obstruction; released potassium causes arrhythmia; swollen muscle raises compartment pressure. Necrotising fasciitis can begin as severe local muscle pain out of proportion to the signs.",
      claims: ["MSP-MYA-010"],
    },
  ],
  mindMap: [
    { label: "Mechanical and infective", items: ["Delayed-onset soreness", "Muscle strain", "Viral myalgia", "Necrotising fasciitis", "Pyomyositis"] },
    { label: "Toxic and drug", items: ["Statin myopathy", "Alcohol", "Rhabdomyolysis", "Corticosteroid myopathy"] },
    { label: "Inflammatory", items: ["Polymyalgia rheumatica", "Polymyositis", "Dermatomyositis", "Giant cell arteritis overlap"] },
    { label: "Endocrine, metabolic, central", items: ["Hypothyroidism", "Osteomalacia", "Electrolyte disturbance", "Fibromyalgia"] },
    { label: "Red flags", items: ["True weakness", "Dark urine", "Very high CK", "Rash with weakness", "Headache or jaw claudication", "Pain out of proportion with spreading redness"] },
    { label: "Key tests", items: ["CK", "ESR and CRP", "Urea, creatinine and potassium", "Thyroid function", "Vitamin D and bone profile", "Urine dipstick and microscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Aching after unaccustomed exercise or with a flu-like illness", node: "overuse", presents: ["fever"] },
      { text: "Muscle pain after starting or increasing a statin", node: "toxic" },
      { text: "Dark urine after a long lie, a seizure or extreme exertion", node: "toxic", presents: ["falls", "fits-seizures"] },
      { text: "Shoulder and hip pain with early morning stiffness in an older adult", node: "girdle", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Difficulty climbing stairs or lifting the arms", node: "girdle", presents: ["neuromuscular-weakness"] },
      { text: "Widespread pain with fatigue and poor sleep", node: "systemic", presents: ["fatigue", "sleep-problems"] },
      { text: "New headache, scalp tenderness, jaw pain on chewing or visual disturbance", node: "rash", presents: ["headache", "vision-change-loss-acute-and-gradual"] },
    ],
    signs: [
      { text: "Proximal weakness on testing", node: "girdle", presents: ["limb-weakness"] },
      { text: "Heliotrope rash and Gottron papules", node: "rash", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Swollen, tense, tender muscle compartments", node: "aki" },
      { text: "Severe pain with spreading erythema, fever and hypotension", node: "aki", presents: ["shock-presentation"] },
    ],
    labs: [
      { text: "Very high CK, dipstick blood without red cells, raised potassium and creatinine", node: "ck", claims: ["MSP-MYA-020"] },
      { text: "Raised ESR and CRP with normal CK", node: "ck", claims: ["MSP-MYA-020"] },
      { text: "Raised TSH, low vitamin D or electrolyte disturbance", node: "systemic", claims: ["MSP-MYA-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "CK, urea and electrolytes including potassium, creatinine, ESR and CRP",
        shows: {
          beginner: "Shows whether muscle is being broken down and whether the kidneys are affected.",
          student: "CK separates muscle necrosis from PMR and fibromyalgia; potassium and creatinine guide urgency in rhabdomyolysis.",
        },
        node: "ck",
        claims: ["MSP-MYA-020"],
      },
      { test: "Urine dipstick and microscopy; ECG if CK or potassium is high", shows: "Myoglobinuria; hyperkalaemic ECG changes.", node: "aki", claims: ["MSP-MYA-020"] },
      { test: "Thyroid function, bone profile and vitamin D, calcium and magnesium", shows: "Hypothyroidism, osteomalacia and electrolyte causes.", node: "systemic", claims: ["MSP-MYA-020"] },
    ],
    confirmatory: [
      { test: "Myositis-specific antibodies, electromyography and MRI of muscle in suspected myositis", shows: "Inflammatory pattern and the best biopsy site.", node: "immune", claims: ["MSP-MYA-020"] },
      { test: "Urgent assessment for giant cell arteritis when PMR features coexist with headache, jaw claudication or visual symptoms", shows: "Need for immediate high-dose corticosteroid and specialist review.", node: "rash", claims: ["MSP-MYA-020"] },
    ],
    definitive: [
      { test: "Muscle biopsy; cancer screening in dermatomyositis", shows: "Inflammatory or necrotising myopathy; associated malignancy.", node: "immune", claims: ["MSP-MYA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Rhabdomyolysis: treat hyperkalaemia if present, generous IV fluids with monitoring of urine output and renal function, stop causative drugs, assess for compartment syndrome", claims: ["MSP-MYA-020"] },
      { action: "Suspected necrotising fasciitis: sepsis treatment and immediate surgical review for debridement", claims: ["MSP-MYA-020"] },
    ],
    firstLine: [
      { action: "Self-limiting myalgia: rest, simple analgesia, graded return to activity", claims: ["MSP-MYA-020"] },
      { action: "Statin-associated muscle symptoms: check CK, stop or change the statin according to severity, and reconsider cardiovascular risk management", claims: ["MSP-MYA-001", "MSP-MYA-020"] },
      { action: "PMR: exclude mimics, then low-dose oral corticosteroid with a slow taper; the rapid response supports the diagnosis", claims: ["MSP-MYA-020"] },
    ],
    definitive: [
      { action: "Inflammatory myositis: high-dose corticosteroids and steroid-sparing immunosuppression under rheumatology", claims: ["MSP-MYA-020"] },
      { action: "Treat the cause: thyroid replacement, vitamin D replacement, correct electrolytes; fibromyalgia: education, graded exercise and psychological support", claims: ["MSP-MYA-020"] },
    ],
    escalation: [
      { action: "Nephrology or critical care for rhabdomyolysis with acute kidney injury or refractory hyperkalaemia; urgent rheumatology for myositis; same-day specialist assessment for suspected giant cell arteritis", claims: ["MSP-MYA-020"] },
    ],
  },
  reasoning: [
    { answer: "Muscle afferents sense strain, ischaemic metabolites and inflammation; muscle fibres hold CK and myoglobin." },
    { answer: "Overuse or infection, fibre breakdown from crush, drugs or exertion, immune inflammation, endocrine or metabolic disturbance, or central sensitisation." },
    { answer: "Aching and stiffness; weakness; in rhabdomyolysis acute kidney injury, hyperkalaemia and compartment syndrome." },
    { answer: "Generalised or local, pain or weakness, drug and exercise history, rash, urine colour and systemic features." },
    { answer: "Common: overuse, viral myalgia, statin symptoms, fibromyalgia. Dangerous: rhabdomyolysis, necrotising fasciitis, PMR with giant cell arteritis, dermatomyositis with cancer. Also hypothyroidism and osteomalacia." },
    { answer: "True weakness, dark urine, very high CK, raised potassium, rash with weakness, headache or jaw claudication, pain out of proportion with sepsis." },
    { answer: "Find and stop the cause; protect the kidneys and heart in rhabdomyolysis; treat inflammation with corticosteroids and refer." },
    { answer: "CK level, urine findings and potassium set the urgency; ESR with normal CK points to PMR; rash and antibodies point to myositis." },
  ],
  twist: {
    change: "A 72-year-old woman has six weeks of aching, stiff shoulders and hips with a raised ESR and normal CK, and now has a new temporal headache and pain in her jaw when chewing.",
    consequence: "Giant cell arteritis must be assumed alongside PMR: start high-dose corticosteroid immediately and arrange same-day specialist assessment to protect her sight.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how prolonged lying on the floor can lead to acute kidney injury and cardiac arrhythmia.",
      prompt: "What do damaged muscle cells release?",
      keyPoints: ["Compression causes muscle ischaemia", "Muscle membranes break down", "Myoglobin is released and filtered", "Myoglobin injures tubules", "Potassium release causes arrhythmia"],
      model: "Compression starves muscle of blood; fibre membranes fail and cell contents leak out. Myoglobin is filtered by the kidney, where it is toxic to tubules and forms casts, causing acute kidney injury, while released potassium can cause dangerous arrhythmias.",
      rule: "Broken muscle spills myoglobin and potassium.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man with diabetes has severe thigh pain after a minor graze. The skin is only mildly red, but he is feverish, tachycardic and hypotensive, and the pain is far worse than the appearance.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Pain out of proportion to signs", "Systemic sepsis", "Diabetes", "Rapid progression", "Necrotising fasciitis"],
      model: "Necrotising fasciitis. Sepsis bundle with broad-spectrum IV antibiotics and immediate surgical review for debridement; imaging must not delay surgery.",
      answerLabel: "Necrotising fasciitis",
      rule: "Pain out of proportion plus sepsis: think necrotising fasciitis.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 70-year-old woman has two months of bilateral shoulder and hip pain with two hours of morning stiffness. Strength is normal when pain allows. ESR is raised and CK is normal.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Polymyalgia rheumatica", why: "Correct. Girdle pain and stiffness, raised ESR, normal CK, older age." },
        { text: "Polymyositis", why: "Gives true weakness with raised CK.", errorType: "discrimination" },
        { text: "Statin myopathy", why: "No statin history given; CK may rise.", errorType: "reading" },
        { text: "Fibromyalgia", why: "Inflammatory markers are normal.", errorType: "discrimination" },
        { text: "Hypothyroidism", why: "Does not cause raised ESR with prolonged stiffness.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Proximal pain and stiffness with raised ESR and normal CK in an older adult is PMR; CK separates it from myositis.",
      rule: "Stiff girdles, high ESR, normal CK: PMR.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old woman has three months of progressive difficulty rising from a chair and a purple rash on her eyelids.",
      lead: "Which blood test is most useful first?",
      options: [
        { text: "Creatine kinase", why: "Correct. Raised in inflammatory myopathy such as dermatomyositis." },
        { text: "ESR alone", why: "Non-specific and does not show muscle damage.", errorType: "application" },
        { text: "Rheumatoid factor", why: "Not the key test for myopathy.", errorType: "knowledge" },
        { text: "Vitamin B12", why: "Neuropathy, not proximal myopathy with rash.", errorType: "discrimination" },
        { text: "Thyroid function only", why: "Worth checking but the rash points to dermatomyositis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Proximal weakness with a heliotrope rash suggests dermatomyositis; CK confirms muscle involvement before antibodies, imaging and biopsy, and a search for cancer.",
      rule: "Weakness plus rash: CK, then look for cancer.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old runner collapses after a marathon in hot weather. CK is very high, potassium is raised and urine is dark.",
      lead: "What is the most appropriate first management step?",
      options: [
        { text: "ECG, treat hyperkalaemia and start generous IV fluids with urine output monitoring", why: "Correct. Protects the heart and kidneys." },
        { text: "Oral fluids and discharge", why: "Underestimates the risk of kidney injury and arrhythmia.", errorType: "threshold" },
        { text: "NSAIDs for the pain", why: "Nephrotoxic in a patient at risk of kidney injury.", errorType: "application" },
        { text: "Muscle biopsy", why: "Not an acute step; the cause is clear.", errorType: "sequencing" },
        { text: "Corticosteroids", why: "Rhabdomyolysis is not inflammatory myositis.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Rhabdomyolysis needs cardiac protection if potassium is high and aggressive fluids to protect the kidneys.",
      rule: "High CK and dark urine: fluids and check potassium.",
      safetyCritical: true,
    },
  },
  levels: {
    "Muscle nociceptors respond to strain, ischaemia and inflammation": { beginner: "Muscles have pain nerves" },
    "Overuse, strain or viral illness causes self-limiting myalgia": { beginner: "Aching after exercise or flu" },
    "Crush, immobility, drugs or exertion break down muscle fibres (rhabdomyolysis)": { beginner: "Muscle cells burst" },
    "Immune inflammation of muscle or of girdle structures (myositis, polymyalgia rheumatica)": { beginner: "The immune system inflames muscles" },
    "Endocrine, metabolic or central pain processing causes (hypothyroidism, osteomalacia, fibromyalgia)": { beginner: "Hormone, vitamin or pain system causes" },
    "Proximal pain and stiffness, or weakness rising from a chair": { beginner: "Stiff shoulders and hips, weak getting up" },
    "Raised CK and myoglobinuria, or raised ESR with normal CK": { beginner: "Blood tests show muscle damage or inflammation" },
    "Heliotrope rash, Gottron papules or temporal artery tenderness": { beginner: "Telltale rash or tender scalp" },
    "Acute kidney injury, hyperkalaemia, compartment syndrome or necrotising infection": { beginner: "Kidney and heart danger, or severe infection" },
  },
  enquiry: {
    opening: "Many people stop a statin because their muscles ache, yet in blinded trials aches are reported almost as often on placebo.",
    questions: [
      {
        question: "How much statin-associated muscle pain is caused by the drug itself?",
        status: "debated",
        answer: {
          beginner: "Some muscle aches on statins are caused by the drug, but expecting side effects can make people notice everyday aches too.",
          student: "Blinded trials and patient-level crossover studies suggest most reported muscle symptoms are not caused by the statin, but a minority are, and rare true myopathy and rhabdomyolysis occur, especially with interacting drugs.",
          advanced: "Mechanisms proposed for true statin myalgia include reduced coenzyme Q10 and mitochondrial effects and genetic variation in drug transport, but none reliably identifies affected patients in practice.",
        },
        discriminate: "Do repeated blinded on-off trials in one patient separate drug-caused from expectation-caused symptoms reliably?",
        limits: "Trial populations may exclude people who previously could not tolerate statins.",
        claims: ["MSP-MYA-010"],
      },
    ],
  },
  sources: [S.ng238, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSP-MYA-010", text: "Muscle nociception and release of CK and myoglobin; delayed-onset soreness and viral myalgia; causes and consequences of rhabdomyolysis; polymyositis, dermatomyositis and polymyalgia rheumatica with giant cell arteritis overlap; hypothyroid, osteomalacic and electrolyte myalgia; fibromyalgia; necrotising fasciitis; evidence on statin-associated muscle symptoms. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSP-MYA-001", text: "NG238: QRISK3 for people 25 to 84 without CVD (and type 2 diabetes); no risk tool for type 1 diabetes, CKD (eGFR under 60 or albuminuria) or familial hypercholesterolaemia. Primary prevention: offer atorvastatin 20 mg at QRISK3 10% or more, aim for over 40% fall in non-HDL; consider at 85 and over. Secondary prevention: atorvastatin 80 mg whatever the cholesterol (lower if interactions, adverse-effect risk or preference), target LDL 2.0 or non-HDL 2.6 mmol/L or less; consider ezetimibe even if target met; PCSK9 inhibitors or inclisiran per appraisals. CKD: atorvastatin 20 mg, increase if eGFR 30 or more and target missed. Specialist assessment if total cholesterol over 9.0 or non-HDL over 7.5 mmol/L. Transaminases under 3 times normal do not exclude a statin. Check lipids and transaminases at 2 to 3 months, transaminases at 12 months; creatine kinase only with symptoms. Ezetimibe if statins are not tolerated. No plant stanols or sterols.", source: "nice-ng238", locator: "Recommendations 1.1.7 to 1.1.9, 1.3.11, 1.4.5, 1.4.8, 1.5.6, 1.5.7, 1.6.1, 1.6.7 to 1.6.13, 1.7.1 to 1.7.10, 1.8.1, 1.8.2, 1.10.1 to 1.10.4, 1.11.1 to 1.11.10", review: "unreviewed" },
    { id: "MSP-MYA-020", text: "CK, electrolytes, renal function, ESR and CRP; urine dipstick and microscopy; ECG; thyroid, bone and vitamin D tests; myositis antibodies, EMG, MRI and biopsy; cancer screening in dermatomyositis; urgent assessment for giant cell arteritis; IV fluids and hyperkalaemia treatment in rhabdomyolysis; surgical debridement for necrotising fasciitis; statin review; low-dose corticosteroid for PMR; immunosuppression for myositis; treating endocrine and metabolic causes; fibromyalgia support; specialist escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
