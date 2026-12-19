import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Septic arthritis (native and prosthetic joints, adults and children). Fast-pass teaching draft, not clinically
 * reviewed. Investigation and management come from general UK teaching and are flagged as not checked.
 */
export const septicArthritis: TopicPage = {
  slug: "septic-arthritis",
  vignette: {
    text:
      "A 71-year-old man with rheumatoid arthritis on methotrexate and prednisolone has had a painful, swollen right knee for two days. He cannot bend it or bear weight. His temperature is 38.4 degrees and the knee is warm with a large effusion. Any attempt to move it, even slightly, is very painful.",
    question: "Why is this a medical emergency, and what must happen before antibiotics?",
    reveal:
      "Septic arthritis until proven otherwise. Bacteria in the joint trigger an intense neutrophil response whose enzymes can destroy cartilage within days, and the infection can spread to the blood. Aspirate the joint for Gram stain, culture and crystals and take blood cultures, then start empirical intravenous antibiotics without waiting for results, and involve orthopaedics for washout.",
  },
  summary: {
    beginner:
      "Septic arthritis is an infection inside a joint, usually caused by bacteria. The joint becomes hot, swollen and very painful, often with a fever. It is an emergency because the infection can wreck the joint within days and spread through the blood. Doctors draw fluid from the joint to find the germ, then give strong antibiotics through a drip and often wash out the joint.",
    student:
      "Septic arthritis: bacterial infection of a joint, usually by haematogenous spread; Staphylococcus aureus is the commonest cause; streptococci, Neisseria gonorrhoeae in young sexually active adults, Gram-negatives in older or immunosuppressed people, coagulase-negative staphylococci in prosthetic joints. Acute hot swollen joint (often the knee) with pain on any movement; fever may be absent. Risk: older age, RA, diabetes, immunosuppression, prosthetic joint, injecting drug use, recent joint injection or surgery. Aspirate before antibiotics (Gram stain, culture, crystals), take blood cultures, then empirical IV antibiotics guided by local policy, with joint washout. A normal CRP or the presence of crystals does not exclude it.",
    advanced:
      "No single clinical or blood test reliably excludes septic arthritis; synovial white count and neutrophil percentage shift probability but overlap with crystal and inflammatory arthritis. Gram stain is negative in a substantial minority, and culture yield falls after antibiotics. Prosthetic joint infection involves biofilm, so cure often needs surgical debridement or revision as well as prolonged antibiotics.",
  },
  normal: {
    beginner: "Inside a healthy joint the fluid is clear and germ-free, and the lining keeps the joint sealed.",
    student:
      "Synovial fluid is a sterile, viscous ultrafiltrate of plasma with few cells. The synovium is highly vascular and lacks a basement membrane, so blood-borne bacteria can enter easily.",
    advanced: "Cartilage depends on synovial fluid for nutrition and has little capacity to repair, so enzymatic damage is largely permanent.",
  },
  keyPoints: [
    "Acute hot swollen joint: septic arthritis until proven otherwise.",
    "Aspirate before antibiotics, if this does not cause significant delay; send for Gram stain, culture and crystals.",
    "Take blood cultures, then start empirical IV antibiotics per local guidance.",
    "Staphylococcus aureus is the commonest cause; think gonococcus in young sexually active adults.",
    "Normal CRP, no fever or finding crystals do not exclude infection.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Bacteraemia, joint damage or direct inoculation",
      why: {
        beginner: "Germs reach the joint from the blood, from an injection or operation, or from a nearby infection.",
        student: "Risk factors: age, RA, OA, diabetes, immunosuppression, prosthetic joint, skin infection, injecting drug use, recent intra-articular injection or surgery.",
      },
      claims: ["MSK-SA-010"],
    },
    {
      id: "seeding",
      kind: "process",
      label: "Bacteria seed the vascular synovium",
      from: [{ id: "risk", verb: "allows", type: "causes" }],
      why: {
        beginner: "The joint lining has a rich blood supply with no barrier, so germs settle there easily.",
        student: "S. aureus adhesins bind matrix proteins; damaged or prosthetic joints are more easily colonised.",
      },
      claims: ["MSK-SA-010"],
    },
    {
      id: "neutrophils",
      kind: "process",
      label: "Neutrophil influx and purulent effusion",
      from: [{ id: "seeding", verb: "provokes", type: "causes" }],
      predict: "What do you expect to see in the fluid drawn from the joint?",
      why: {
        beginner: "White cells pour in to fight the germs and the joint fills with pus.",
        student: "Cloudy fluid with a high white cell count, mostly neutrophils; raised pressure in the joint.",
      },
      claims: ["MSK-SA-010"],
    },
    {
      id: "hotjoint",
      kind: "symptom",
      label: "Acute hot, swollen joint, pain on any movement",
      from: [{ id: "neutrophils", verb: "causes", type: "causes" }],
      why: {
        beginner: "The joint becomes hot, swollen and too painful to move or stand on.",
        student: "Usually monoarticular, knee commonest, then hip; refusal to move; fever often but not always; in children, refusal to weight-bear.",
      },
      claims: ["MSK-SA-001"],
    },
    {
      id: "fluid",
      kind: "lab",
      label: "Turbid synovial fluid, Gram stain and culture",
      from: [{ id: "neutrophils", verb: "is found by", type: "reveals" }],
      why: {
        beginner: "Fluid from the joint is cloudy and the germ can be seen or grown.",
        student: "Gram stain can be negative; culture is the key test; crystals can coexist; blood cultures are positive in some.",
      },
      claims: ["MSK-SA-001"],
    },
    {
      id: "inflammation",
      kind: "lab",
      label: "Raised CRP, ESR and white cell count",
      from: [{ id: "neutrophils", verb: "systemically raises", type: "reveals" }],
      why: "Supportive but not specific; normal values do not exclude infection, especially early or in the immunosuppressed. Useful for monitoring response.",
      claims: ["MSK-SA-020"],
    },
    {
      id: "destruction",
      kind: "complication",
      label: "Cartilage destruction and osteomyelitis",
      from: [{ id: "neutrophils", verb: "proteases cause", type: "causes" }],
      why: {
        beginner: "The infection and the body's own enzymes eat away the joint surface within days.",
        student: "Proteases and raised pressure destroy cartilage; spread to bone; long-term stiffness, secondary OA and, in children, growth disturbance.",
      },
      claims: ["MSK-SA-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis and death",
      from: [{ id: "seeding", verb: "can spread, causing", type: "risk" }],
      why: "Bacteraemia and sepsis; mortality is significant in older and comorbid patients.",
      claims: ["MSK-SA-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Staphylococcus aureus", "Streptococci", "Neisseria gonorrhoeae", "Gram-negative bacilli", "Coagulase-negative staphylococci (prosthesis)", "Kingella kingae (young children)"] },
    { label: "Risk factors", items: ["Older age", "Rheumatoid arthritis", "Diabetes", "Immunosuppression", "Prosthetic joint", "Injecting drug use"] },
    { label: "Tests", items: ["Joint aspirate", "Blood cultures", "CRP, ESR, FBC", "X-ray baseline", "Ultrasound for hip effusion"] },
    { label: "Treatment", items: ["Empirical IV antibiotics", "Joint washout", "Analgesia", "Orthopaedic referral", "Physiotherapy"] },
    { label: "Differentials", items: ["Gout", "Pseudogout", "Reactive arthritis", "Haemarthrosis", "Cellulitis or bursitis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Acute painful, swollen single joint over hours to days", node: "hotjoint", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"], claims: ["MSK-SA-001"] },
      { text: "Fever, rigors and feeling unwell (may be absent)", node: "sepsis", presents: ["fever"] },
      { text: "A child who limps or will not weight-bear", node: "hotjoint", presents: ["limping-child"] },
    ],
    signs: [
      { text: "Hot, swollen, red joint with effusion; marked pain on passive movement", node: "hotjoint" },
      { text: "Tachycardia, hypotension or confusion: sepsis", node: "sepsis", presents: ["shock-presentation"] },
      { text: "Young adult with migratory arthralgia, tenosynovitis and pustular skin lesions: disseminated gonococcal infection", node: "seeding", presents: ["urethral-discharge-and-genital-ulcers-warts"] },
    ],
    labs: [
      { text: "Turbid synovial fluid, high white count, positive Gram stain or culture", node: "fluid" },
      { text: "Raised CRP, ESR and white cells", node: "inflammation" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Joint aspiration before antibiotics: Gram stain, culture, microscopy for crystals, white cell count",
        shows: {
          beginner: "Fluid from the joint shows whether germs are present.",
          student: "The key test. Do not delay antibiotics significantly to obtain it; prosthetic joints are aspirated by orthopaedics.",
        },
        node: "fluid",
        claims: ["MSK-SA-020"],
      },
      { test: "Blood cultures, FBC, CRP, ESR, renal function, lactate", shows: "Bacteraemia, inflammation and sepsis severity.", node: "inflammation", claims: ["MSK-SA-020"] },
    ],
    confirmatory: [
      { test: "Synovial fluid culture with sensitivities; NAAT for gonorrhoea from urine or genital swabs if suspected", shows: "Organism and antibiotic choice.", node: "fluid", claims: ["MSK-SA-020"] },
    ],
    definitive: [
      { test: "Plain X-ray as a baseline; ultrasound to detect or guide aspiration of a hip effusion; MRI if osteomyelitis suspected", shows: "Early X-ray is usually normal; later shows joint destruction.", node: "destruction", claims: ["MSK-SA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat as an emergency: assess for sepsis, aspirate the joint and take blood cultures, then start empirical IV antibiotics without waiting for results", claims: ["MSK-SA-003", "MSK-SA-020"] },
      { action: "Empirical choice follows local guidance: an anti-staphylococcal agent such as flucloxacillin in most adults, broadened for MRSA risk, gonococcal risk or immunosuppression", claims: ["MSK-SA-020"] },
    ],
    firstLine: [
      { action: "Urgent orthopaedic referral for joint washout (arthroscopic or open) or repeated aspiration", claims: ["MSK-SA-020"] },
      { action: "Analgesia, splinting briefly for comfort, then early physiotherapy", claims: ["MSK-SA-020"] },
    ],
    definitive: [
      { action: "Adjust antibiotics to culture results with microbiology; IV then oral, for several weeks in total", claims: ["MSK-SA-020"] },
      { action: "Follow CRP and the clinical response; stop or hold immunosuppressants with specialist advice", claims: ["MSK-SA-020"] },
    ],
    escalation: [
      { action: "Prosthetic joint infection: orthopaedic-led debridement or revision with prolonged antibiotics", claims: ["MSK-SA-020"] },
      { action: "Children: same-day paediatric and orthopaedic assessment for any acutely painful joint or refusal to weight-bear with fever", claims: ["MSK-SA-002", "MSK-SA-020"] },
    ],
  },
  reasoning: [
    { answer: "The joint is sterile, but its synovium is highly vascular with no basement membrane." },
    { answer: "Bacteria seed the synovium from the blood or by direct entry." },
    { answer: "Neutrophils and their proteases destroy cartilage within days; infection can spread to bone and blood." },
    { answer: "Acute hot swollen joint with pain on any movement, often fever." },
    { answer: "Gout, pseudogout, reactive arthritis, haemarthrosis, cellulitis or bursitis, flare of inflammatory arthritis; in children transient synovitis." },
    { answer: "Sepsis, a prosthetic joint, immunosuppression or a child who will not bear weight with fever." },
    { answer: "Sample, then treat empirically and drain the joint to protect cartilage and life." },
    { answer: "Culture results, prosthetic material, gonococcal risk and MRSA risk change antibiotics and surgery." },
  ],
  twist: {
    change: "A 22-year-old woman has a hot swollen knee, painful tendon sheaths at the wrist and a few small pustules on her hands, after a new sexual partner.",
    consequence: "Think disseminated gonococcal infection: send urine and genital NAAT and swabs, joint and blood cultures, use an antibiotic covering gonorrhoea (a cephalosporin, per local guidance), and arrange partner notification through sexual health.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why septic arthritis can destroy a joint within days.",
      prompt: "What do the white cells release, and what can cartilage not do?",
      keyPoints: ["Bacteria in synovium attract neutrophils", "Neutrophil proteases and bacterial toxins degrade matrix", "Raised intra-articular pressure reduces blood flow", "Cartilage cannot repair"],
      model: "Bacteria in the vascular synovium recruit masses of neutrophils. Their proteases and the bacterial toxins break down collagen and proteoglycan, while the tense effusion impairs perfusion. Avascular cartilage has little repair capacity, so damage is rapid and permanent.",
      rule: "Pus in a joint digests cartilage.",
    },
    q2: {
      kind: "recognition",
      stem: "An 80-year-old woman with a knee replacement has 3 days of increasing knee pain, swelling and warmth. Her temperature is normal and CRP is mildly raised.",
      prompt: "What must be excluded, and who should aspirate the joint?",
      keyPoints: ["Prosthetic joint infection", "Fever can be absent", "Mildly raised CRP does not exclude", "Orthopaedic team aspirates"],
      model: "Prosthetic joint infection must be excluded. The orthopaedic team should aspirate the joint under sterile conditions before antibiotics where possible.",
      answerLabel: "Prosthetic joint infection",
      rule: "Prosthesis plus hot joint: orthopaedics now.",
    },
    q3: {
      kind: "management",
      stem: "A man with a hot swollen knee, temperature 38.6 degrees and heart rate 110 is assessed in the emergency department.",
      lead: "What is the correct order of first steps?",
      options: [
        { text: "Aspirate the joint and take blood cultures, then start IV antibiotics promptly", why: "Correct. Samples first if this causes no significant delay." },
        { text: "Start oral antibiotics and review in 48 hours", why: "Too slow and inadequate route.", errorType: "application" },
        { text: "Wait for the culture result before any antibiotics", why: "Delays treatment of a joint and life-threatening infection.", errorType: "sequencing" },
        { text: "Inject intra-articular steroid", why: "Dangerous if infected.", errorType: "knowledge" },
        { text: "Arrange an outpatient MRI", why: "Delays urgent treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Sample, then treat empirically, then drain.",
      rule: "Aspirate, culture, antibiotics.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A man with known gout has a hot knee. Aspiration shows urate crystals.",
      lead: "What else must be done with the fluid?",
      options: [
        { text: "Send for Gram stain and culture", why: "Correct. Crystals and infection can coexist." },
        { text: "Nothing further: crystals explain it", why: "Crystals do not exclude infection.", errorType: "reading" },
        { text: "Measure fluid glucose only", why: "Not diagnostic alone.", errorType: "knowledge" },
        { text: "Check rheumatoid factor in the fluid", why: "Not useful here.", errorType: "discrimination" },
        { text: "Repeat aspiration in a week", why: "Delays diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Always culture an aspirate from a hot joint.",
      rule: "Crystals do not exclude sepsis.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which organism is the commonest cause of septic arthritis in adults in the UK?",
      lead: "Choose one.",
      options: [
        { text: "Staphylococcus aureus", why: "Correct." },
        { text: "Neisseria gonorrhoeae", why: "Important in young sexually active adults but not commonest overall.", errorType: "discrimination" },
        { text: "Escherichia coli", why: "Gram-negatives are seen in older and immunosuppressed people.", errorType: "knowledge" },
        { text: "Kingella kingae", why: "Young children.", errorType: "discrimination" },
        { text: "Mycobacterium tuberculosis", why: "Causes a chronic, not acute, monoarthritis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Empirical treatment must cover Staphylococcus aureus.",
      rule: "Think staph first.",
    },
  },
  levels: {
    "Bacteraemia, joint damage or direct inoculation": { beginner: "Germs reach the joint" },
    "Bacteria seed the vascular synovium": { beginner: "Germs settle in the joint lining" },
    "Neutrophil influx and purulent effusion": { beginner: "White cells fill the joint with pus" },
    "Acute hot, swollen joint, pain on any movement": { beginner: "A hot swollen joint too painful to move" },
    "Turbid synovial fluid, Gram stain and culture": { beginner: "Cloudy joint fluid with germs" },
    "Raised CRP, ESR and white cell count": { beginner: "Blood tests show inflammation" },
    "Cartilage destruction and osteomyelitis": { beginner: "The joint and bone are damaged" },
    "Sepsis and death": { beginner: "Infection spreads through the body" },
  },
  enquiry: {
    opening: "Whether to wash out an infected joint by keyhole surgery, open surgery or repeated needle aspiration has been argued for decades.",
    questions: [
      {
        question: "Is surgical washout better than repeated needle aspiration for a native joint infection?",
        status: "debated",
        answer: {
          beginner: "Both remove pus; doctors still disagree about which is better for most joints.",
          student: "Removing pus lowers pressure and the load of bacteria and enzymes. Surgery clears more thoroughly; needle aspiration avoids an operation. Practice varies between centres.",
          advanced: "Comparative evidence is mostly retrospective and confounded, as sicker patients and hips tend to go to surgery. Hips and prosthetic joints are generally managed surgically; for knees the choice depends on response and local practice.",
        },
        discriminate: "A randomised comparison in native knee infection measuring function and treatment failure would settle it.",
        limits: "Few prospective trials; outcomes depend on organism, delay and comorbidity.",
        claims: ["MSK-SA-010"],
      },
    ],
  },
  sources: [S.ng253, S.cksLimp, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-SA-001", text: "Septic arthritis presents as an acute hot swollen joint, usually monoarticular and often the knee, with pain on movement and often fever; synovial fluid is turbid with a high neutrophil count; Gram stain may be negative and crystals may coexist.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-SA-010", text: "Routes of infection and risk factors, synovial vascularity, causative organisms by group (S. aureus, streptococci, gonococcus, Gram-negatives, coagulase-negative staphylococci, Kingella), neutrophil-mediated cartilage destruction, osteomyelitis and sepsis, biofilm in prosthetic infection, and the debate on washout method. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-SA-002", text: "Red flags in a limping child: night pain, a red swollen or stiff joint, weight loss, fever, night sweats or fatigue, unexplained rash or bruising, morning stiffness, inability to bear weight, severe pain after trauma, a palpable mass. Urgent specialist assessment for fever or red flags, possible maltreatment, age under 3 years (transient synovitis is rare, septic arthritis commoner) or age over 9 with painful or restricted hip movement (possible SUFE). Transient synovitis is managed in primary care with rest, analgesia and safety-netting; if improving within 48 hours, review at 1 week; worsening or not resolving needs urgent hospital assessment. X-ray for trauma or focal bony tenderness; persistent limp with a normal X-ray goes to paediatric orthopaedics or rheumatology.", source: "nice-cks-acute-childhood-limp", locator: "Summary", review: "unreviewed" },
    { id: "MSK-SA-003", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "MSK-SA-020", text: "Treat an acute hot joint as septic until proven otherwise; aspirate for Gram stain, culture, crystals and cell count before antibiotics without significant delay; blood cultures and inflammatory markers; NAAT for gonorrhoea when suspected; imaging as baseline or for hip effusion; empirical IV antibiotics per local guidance, typically anti-staphylococcal, broadened for MRSA, gonococcal risk or immunosuppression; orthopaedic washout; IV then oral antibiotics for several weeks; prosthetic joint infection managed by orthopaedics; urgent assessment of children. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
