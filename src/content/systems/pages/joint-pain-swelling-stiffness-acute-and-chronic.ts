import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Joint pain, swelling and stiffness (acute and chronic): how the synovial joint produces pain, swelling and
 * stiffness, and how to separate septic arthritis, crystal arthritis, inflammatory arthritis, osteoarthritis and
 * traumatic causes. Teaching draft, not clinically reviewed. Investigation and management points come from general
 * UK teaching and have not yet been checked against UK guidance.
 */
export const jointPainSwellingStiffnessAcuteAndChronic: TopicPage = {
  slug: "joint-pain-swelling-stiffness-acute-and-chronic",
  vignette: {
    text:
      "A 74-year-old woman with a replaced right knee and type 2 diabetes has had a hot, swollen, very painful left knee for two days. She cannot bear weight and will not let anyone move the joint. Temperature 38.4 °C, heart rate 108 per minute. She had a leg ulcer dressed last week.",
    question: "What is the most important diagnosis to exclude, and what is the first step?",
    reveal:
      "Septic arthritis until proven otherwise: an acutely hot, swollen joint with fever, inability to move it, older age, diabetes and a likely skin source. Bacteria (most often Staphylococcus aureus) in the joint can destroy cartilage within days. Aspirate the joint before antibiotics, sending fluid for Gram stain, culture and crystal microscopy, take blood cultures, then start empirical IV antibiotics and involve orthopaedics for washout. Gout or pseudogout can look identical, and crystals do not exclude infection.",
  },
  summary: {
    beginner:
      "A joint can become painful, swollen or stiff because of infection, crystals of uric acid or calcium, the immune system attacking the joint lining, wear of the cartilage, or injury. A single hot swollen joint is an emergency until infection is ruled out. Long-standing pain that gets worse with use points to wear and tear; stiffness in the morning that eases with movement points to inflammation.",
    student:
      "Approach by number of joints (monoarthritis, oligoarthritis, polyarthritis), tempo (acute or chronic), pattern (inflammatory or mechanical) and distribution. Acute monoarthritis: septic arthritis, gout, calcium pyrophosphate deposition (pseudogout), haemarthrosis and trauma; aspirate the joint. Chronic inflammatory polyarthritis: rheumatoid arthritis (symmetrical small joints), psoriatic arthritis, spondyloarthritis, systemic lupus erythematosus (SLE) and viral arthritis. Mechanical: osteoarthritis (OA), with pain on use and brief stiffness. Inflammatory joint pain features prolonged morning stiffness (classically over 30 minutes), soft tissue swelling and improvement with use. Key tests: synovial fluid analysis, CRP and ESR, urate, rheumatoid factor and anti-cyclic citrullinated peptide (anti-CCP) antibodies, and radiographs.",
    advanced:
      "Serum urate can be normal during an acute gout attack, and crystals can coexist with infection, so fluid must go for culture as well as microscopy. Rheumatoid factor is neither sensitive nor specific; anti-CCP is more specific and predicts erosive disease. Early inflammatory arthritis has a window in which prompt disease-modifying treatment limits erosions, which is why referral should not wait for positive serology.",
  },
  normal: {
    beginner: "A joint is where two bones meet, covered in smooth cartilage and enclosed in a capsule lined by a thin layer that makes lubricating fluid.",
    student:
      "Synovial joints have hyaline cartilage (aneural, nourished by synovial fluid), a capsule and ligaments richly supplied with nociceptors and mechanoreceptors, and a synovium that secretes hyaluronan-rich fluid and clears debris.",
    advanced: "Because cartilage has no nerves, pain in OA arises from subchondral bone, synovium, capsule and periarticular structures, which is why radiographic severity correlates poorly with pain.",
  },
  keyPoints: [
    "Hot swollen joint: aspirate before antibiotics; septic arthritis until proven otherwise.",
    "Crystals in the fluid do not exclude infection.",
    "Inflammatory pattern: prolonged morning stiffness, swelling, better with use.",
    "Mechanical pattern (OA): pain worse with use, brief stiffness, bony swelling.",
    "Suspected inflammatory arthritis: refer early, even if blood tests are normal.",
  ],
  mechanism: [
    {
      id: "joint",
      kind: "trigger",
      label: "Synovium, capsule and subchondral bone of the synovial joint",
      why: {
        beginner: "The joint lining and surrounding tissues are full of nerves and react to damage by making fluid.",
        student: "Inflamed synovium produces excess fluid and cytokines; stretching of the capsule and inflammation of subchondral bone are the main sources of pain.",
      },
      claims: ["MSP-JNT-010"],
    },
    {
      id: "sepsis",
      kind: "process",
      label: "Bacteria seed the joint and neutrophils digest cartilage (septic arthritis)",
      from: [{ id: "joint", verb: "is inflamed when", type: "causes" }],
      predict: "Why can septic arthritis destroy a joint within days?",
      why: {
        beginner: "Germs get into the joint, often through the blood, and the body's response damages the cartilage.",
        student: "Haematogenous spread, direct inoculation or spread from bone. Staphylococcus aureus is commonest; gonococcus in sexually active young adults. Risk: older age, diabetes, rheumatoid arthritis, prosthetic joints, injecting drug use.",
      },
      claims: ["MSP-JNT-010"],
    },
    {
      id: "crystal",
      kind: "process",
      label: "Urate or calcium pyrophosphate crystals trigger acute inflammation",
      from: [{ id: "joint", verb: "is inflamed when", type: "causes" }],
      why: {
        beginner: "Tiny crystals form in the joint and set off a sudden, very painful reaction.",
        student: "Monosodium urate crystals (gout; first metatarsophalangeal joint classically) or calcium pyrophosphate (pseudogout; knee or wrist in older people) activate the inflammasome, releasing IL-1. Triggers include diuretics, alcohol, dehydration and acute illness.",
      },
      claims: ["MSP-JNT-010"],
    },
    {
      id: "autoimm",
      kind: "process",
      label: "Autoimmune synovitis thickens the synovium (rheumatoid and other inflammatory arthritis)",
      from: [{ id: "joint", verb: "is inflamed when", type: "causes" }],
      why: {
        beginner: "The immune system attacks the joint lining, which swells and eats into bone.",
        student: "In rheumatoid arthritis, synovial hyperplasia (pannus) erodes cartilage and bone. Psoriatic arthritis, spondyloarthritis, reactive arthritis and SLE give other patterns.",
      },
      claims: ["MSP-JNT-010"],
    },
    {
      id: "oa",
      kind: "process",
      label: "Cartilage loss and bone remodelling (osteoarthritis) or injury",
      from: [{ id: "joint", verb: "is damaged when", type: "causes" }],
      why: {
        beginner: "Cartilage wears thin and the bone underneath reacts; or an injury bleeds into the joint.",
        student: "OA involves the whole joint: cartilage loss, subchondral sclerosis, osteophytes and low-grade synovitis; weight-bearing joints, hands (distal interphalangeal joints). Trauma causes haemarthrosis, ligament or meniscal injury.",
      },
      claims: ["MSP-JNT-010"],
    },
    {
      id: "hot",
      kind: "symptom",
      label: "Acutely hot, red, swollen joint with severe pain on any movement",
      from: [
        { id: "sepsis", verb: "presents as", type: "causes" },
        { id: "crystal", verb: "presents as", type: "causes" },
      ],
      why: {
        beginner: "The joint is swollen, hot and too painful to move.",
        student: "Septic and crystal arthritis can be clinically indistinguishable; fever does not reliably separate them. Restriction of both active and passive movement suggests a true intra-articular process.",
      },
      claims: ["MSP-JNT-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "Inflammatory or mechanical pattern of stiffness and swelling",
      from: [
        { id: "autoimm", verb: "is recognised by", type: "reveals" },
        { id: "oa", verb: "is recognised by", type: "reveals" },
      ],
      why: "Inflammatory: prolonged morning stiffness, boggy synovial swelling, improves with use, often symmetrical small joints with fatigue. Mechanical: pain worse with use and at day's end, brief stiffness after rest, hard bony swelling (Heberden's nodes), crepitus.",
      claims: ["MSP-JNT-010"],
    },
    {
      id: "fluid",
      kind: "lab",
      label: "Synovial fluid shows organisms or crystals; serology and radiographs",
      from: [
        { id: "sepsis", verb: "is confirmed by", type: "reveals" },
        { id: "crystal", verb: "is confirmed by", type: "reveals" },
      ],
      why: {
        beginner: "Fluid drawn from the joint shows germs or crystals under the microscope.",
        student: "Gram stain and culture for infection; polarised microscopy shows negatively birefringent needle-shaped urate crystals in gout and weakly positively birefringent rhomboid crystals in pseudogout. Rheumatoid factor and anti-CCP, and radiographic erosions or joint space narrowing, characterise chronic arthritis.",
      },
      claims: ["MSP-JNT-020"],
    },
    {
      id: "destroy",
      kind: "complication",
      label: "Joint destruction, sepsis or permanent deformity",
      from: [
        { id: "sepsis", verb: "can cause", type: "risk" },
        { id: "autoimm", verb: "can cause", type: "risk" },
      ],
      why: "Untreated septic arthritis destroys cartilage and can cause septic shock; prosthetic joint infection may need revision. Uncontrolled rheumatoid arthritis causes erosions, deformity and disability, with extra-articular and cardiovascular complications.",
      claims: ["MSP-JNT-010"],
    },
  ],
  mindMap: [
    { label: "Infective", items: ["Septic arthritis", "Gonococcal arthritis", "Prosthetic joint infection", "Viral arthritis", "Reactive arthritis"] },
    { label: "Crystal", items: ["Gout", "Calcium pyrophosphate deposition (pseudogout)"] },
    { label: "Inflammatory", items: ["Rheumatoid arthritis", "Psoriatic arthritis", "Axial spondyloarthritis", "Systemic lupus erythematosus", "Polymyalgia rheumatica"] },
    { label: "Mechanical and traumatic", items: ["Osteoarthritis", "Haemarthrosis", "Meniscal or ligament injury", "Fracture into the joint"] },
    { label: "Red flags", items: ["Hot swollen single joint", "Fever or sepsis", "Prosthetic joint", "Immunosuppression", "Rapidly progressive polyarthritis"] },
    { label: "Key tests", items: ["Joint aspiration: Gram stain, culture, crystals", "Blood cultures", "CRP and ESR", "Urate", "Rheumatoid factor and anti-CCP", "Radiographs"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden hot swollen joint with fever or feeling unwell", node: "hot", presents: ["fever"], claims: ["MSP-JNT-020"] },
      { text: "Exquisitely painful big toe overnight after alcohol or a new diuretic", node: "crystal" },
      { text: "Prolonged morning stiffness of hands and wrists, fatigue", node: "pattern", presents: ["fatigue"] },
      { text: "Knee or hip pain worse on walking and at the end of the day", node: "oa", presents: ["abnormal-gait"] },
      { text: "Joint pain with rash, red eyes, diarrhoea or urethral discharge", node: "autoimm", presents: ["skin-rash-acute-and-chronic", "red-eye", "urethral-discharge-and-genital-ulcers-warts"] },
      { text: "Swelling soon after a twisting injury", node: "oa", presents: ["soft-tissue-injury-presentation"] },
    ],
    signs: [
      { text: "Warm effusion with painful restriction of active and passive movement", node: "hot" },
      { text: "Symmetrical boggy swelling of metacarpophalangeal and proximal interphalangeal joints", node: "pattern" },
      { text: "Heberden's nodes, crepitus, bony enlargement", node: "pattern", presents: ["musculoskeletal-deformities"] },
      { text: "Tophi, psoriatic plaques or nail pitting", node: "crystal", presents: ["nail-abnormalities"] },
    ],
    labs: [
      { text: "Turbid fluid with organisms on Gram stain or positive culture", node: "fluid", claims: ["MSP-JNT-020"] },
      { text: "Negatively birefringent needle-shaped crystals", node: "fluid", claims: ["MSP-JNT-020"] },
      { text: "Raised CRP and ESR; positive anti-CCP", node: "fluid", claims: ["MSP-JNT-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Aspirate a hot swollen joint before antibiotics: Gram stain, culture and crystal microscopy",
        shows: {
          beginner: "Fluid from the joint shows whether it is infected or full of crystals.",
          student: "The single most important test in acute monoarthritis; prosthetic joints should be aspirated by orthopaedics.",
        },
        node: "fluid",
        claims: ["MSP-JNT-020"],
      },
      { test: "Blood cultures, full blood count, CRP, ESR, renal function, urate", shows: "Bacteraemia and inflammation; urate may be normal in an acute gout attack.", node: "sepsis", claims: ["MSP-JNT-001", "MSP-JNT-020"] },
      { test: "Plain radiograph of the joint", shows: "Fracture, chondrocalcinosis, erosions, joint space narrowing and osteophytes.", node: "oa", claims: ["MSP-JNT-020"] },
    ],
    confirmatory: [
      { test: "Rheumatoid factor and anti-CCP antibodies; antinuclear antibodies if SLE is suspected", shows: "Supports rheumatoid arthritis or connective tissue disease.", node: "autoimm", claims: ["MSP-JNT-003", "MSP-JNT-020"] },
      { test: "Sexual health screen and stool culture when gonococcal or reactive arthritis is possible", shows: "Gonococcus, chlamydia or enteric trigger.", node: "autoimm", claims: ["MSP-JNT-020"] },
    ],
    definitive: [
      { test: "Ultrasound or MRI of joints in specialist care", shows: "Synovitis, erosions, effusion or soft tissue injury not seen on radiographs.", node: "pattern", claims: ["MSP-JNT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected septic arthritis: aspirate, take blood cultures, then start empirical IV antibiotics without waiting for results; urgent orthopaedic review for washout", claims: ["MSP-JNT-020"] },
      { action: "Analgesia, rest the joint, assess for sepsis", claims: ["MSP-JNT-020"] },
    ],
    firstLine: [
      { action: "Acute gout or pseudogout once infection excluded: NSAID with gastroprotection, colchicine, or corticosteroid; continue any established urate-lowering therapy", claims: ["MSP-JNT-001", "MSP-JNT-020"] },
      { action: "Osteoarthritis: exercise, weight loss if overweight, education, topical NSAIDs for knees and hands, then oral analgesia", claims: ["MSP-JNT-002", "MSP-JNT-020"] },
    ],
    definitive: [
      { action: "Recurrent gout: long-term urate-lowering therapy (for example allopurinol) titrated to a urate target", claims: ["MSP-JNT-001", "MSP-JNT-020"] },
      { action: "Inflammatory arthritis: early rheumatology referral, disease-modifying drugs (for example methotrexate), short-term corticosteroid bridging, biologics if needed", claims: ["MSP-JNT-003", "MSP-JNT-020"] },
      { action: "Severe OA despite non-surgical care: referral for joint replacement", claims: ["MSP-JNT-002", "MSP-JNT-020"] },
    ],
    escalation: [
      { action: "Orthopaedics for septic or prosthetic joint infection; critical care for septic shock; urgent rheumatology for suspected inflammatory arthritis or systemic vasculitis", claims: ["MSP-JNT-020"] },
    ],
  },
  reasoning: [
    { answer: "Cartilage gives a smooth surface; synovium makes lubricating fluid; capsule, synovium and subchondral bone carry pain fibres." },
    { answer: "Infection, crystals, autoimmune synovitis, cartilage failure or trauma inflames or damages the joint." },
    { answer: "Effusion, pain and stiffness; cartilage destruction, erosions, deformity and, in sepsis, systemic illness." },
    { answer: "Number and distribution of joints, speed of onset, inflammatory or mechanical pattern, extra-articular features." },
    { answer: "Acute monoarthritis: septic arthritis (most dangerous), gout, pseudogout, haemarthrosis. Chronic: OA (commonest), rheumatoid arthritis, psoriatic arthritis, spondyloarthritis, SLE, viral and reactive arthritis." },
    { answer: "A hot swollen joint, fever, a prosthetic joint, immunosuppression, injecting drug use, or rapidly progressive polyarthritis." },
    { answer: "Exclude infection by aspiration; then treat crystals, refer inflammatory arthritis early, and manage OA with exercise and analgesia." },
    { answer: "Organisms or a prosthesis make it surgical; crystals change it to anti-inflammatory treatment; synovitis pattern triggers rheumatology." },
  ],
  twist: {
    change: "A 21-year-old woman has a hot swollen knee, painful wrist tendons and a few pustules on her hands; she has a new sexual partner.",
    consequence: "Disseminated gonococcal infection becomes likely: aspirate and culture the joint, take swabs from genital and other sites, and start IV antibiotics, with sexual health follow-up and partner notification.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an inflamed joint is stiff in the morning and loosens with use, while an osteoarthritic joint hurts more the more it is used.",
      prompt: "What accumulates in an inflamed joint during rest?",
      keyPoints: ["Synovitis produces fluid and oedema", "Fluid and oedema accumulate during rest", "Movement disperses it and eases stiffness", "OA pain comes from loading of damaged bone and joint", "Loading worsens mechanical pain"],
      model: "Inflamed synovium leaks fluid and inflammatory mediators that accumulate overnight, making the joint stiff; movement pumps fluid away and stiffness eases. In OA, damaged subchondral bone and periarticular tissue hurt when loaded, so pain builds with use and stiffness after rest is brief.",
      rule: "Better with use: inflammation. Worse with use: wear.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old man with a hip replacement has a hot, painful hip, fever and confusion. His blood pressure is falling.",
      prompt: "What is the most dangerous likely diagnosis?",
      keyPoints: ["Prosthetic joint", "Hot painful joint", "Fever and confusion", "Hypotension", "Septic arthritis with sepsis"],
      model: "Prosthetic joint infection with sepsis. Sepsis bundle with blood cultures and IV antibiotics, and urgent orthopaedic review for aspiration and surgical management.",
      answerLabel: "Septic prosthetic joint with sepsis",
      rule: "Hot joint plus prosthesis plus fever: septic until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 78-year-old woman develops a hot, swollen knee three days after abdominal surgery. Radiograph shows linear calcification of the meniscus. Aspirate shows weakly positively birefringent rhomboid crystals and Gram stain is negative.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Calcium pyrophosphate crystal arthritis (pseudogout)", why: "Correct. Rhomboid, weakly positively birefringent crystals with chondrocalcinosis." },
        { text: "Gout", why: "Gout crystals are needle-shaped and negatively birefringent.", errorType: "reading" },
        { text: "Septic arthritis", why: "Still culture the fluid, but the findings point to crystals.", errorType: "discrimination" },
        { text: "Osteoarthritis flare", why: "Does not cause crystals with an acutely hot joint.", errorType: "discrimination" },
        { text: "Rheumatoid arthritis", why: "Usually symmetrical small-joint polyarthritis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Chondrocalcinosis and weakly positively birefringent rhomboid crystals identify pseudogout; acute illness is a common trigger.",
      rule: "Positive rhomboid: pseudogout. Negative needle: gout.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old man has a hot swollen knee with a temperature of 38 °C. He has had gout in the past.",
      lead: "What is the most important investigation?",
      options: [
        { text: "Joint aspiration for Gram stain, culture and crystal microscopy", why: "Correct. Separates septic from crystal arthritis; both can coexist." },
        { text: "Serum urate", why: "May be normal during an attack and does not exclude infection.", errorType: "threshold" },
        { text: "Knee radiograph", why: "Useful but cannot exclude early infection.", errorType: "sequencing" },
        { text: "Rheumatoid factor", why: "Not relevant to an acute monoarthritis.", errorType: "application" },
        { text: "MRI knee", why: "Delays the key test.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Previous gout does not exclude infection; aspirate every hot swollen joint.",
      rule: "Hot joint: needle first.",
    },
    q5: {
      kind: "management",
      stem: "A 45-year-old woman has three months of symmetrical swelling of her hand joints with an hour of morning stiffness. Rheumatoid factor is negative.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent rheumatology referral", why: "Correct. Persistent synovitis needs early specialist assessment regardless of serology." },
        { text: "Reassure because rheumatoid factor is negative", why: "Seronegative inflammatory arthritis is common.", errorType: "threshold" },
        { text: "Start long-term oral corticosteroids in primary care", why: "Steroids without a plan mask disease and cause harm.", errorType: "application" },
        { text: "Physiotherapy and review in six months", why: "Delays treatment during the window to prevent erosions.", errorType: "sequencing" },
        { text: "Treat as osteoarthritis", why: "The pattern is inflammatory, not mechanical.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Early disease-modifying treatment limits joint damage, so suspected inflammatory arthritis is referred urgently even with negative serology.",
      rule: "Synovitis: refer early, don't wait for blood tests.",
    },
  },
  levels: {
    "Synovium, capsule and subchondral bone of the synovial joint": { beginner: "The joint lining and its nerves" },
    "Bacteria seed the joint and neutrophils digest cartilage (septic arthritis)": { beginner: "Germs in the joint" },
    "Urate or calcium pyrophosphate crystals trigger acute inflammation": { beginner: "Crystals in the joint" },
    "Autoimmune synovitis thickens the synovium (rheumatoid and other inflammatory arthritis)": { beginner: "The immune system attacks the joint" },
    "Cartilage loss and bone remodelling (osteoarthritis) or injury": { beginner: "Worn cartilage or injury" },
    "Acutely hot, red, swollen joint with severe pain on any movement": { beginner: "Hot, swollen, very painful joint" },
    "Inflammatory or mechanical pattern of stiffness and swelling": { beginner: "Morning stiffness or pain with use" },
    "Synovial fluid shows organisms or crystals; serology and radiographs": { beginner: "Joint fluid and blood tests show the cause" },
    "Joint destruction, sepsis or permanent deformity": { beginner: "Damaged joint or blood infection" },
  },
  enquiry: {
    opening: "Many people carry urate crystals in their joints for years without symptoms, then one night a joint suddenly flares.",
    questions: [
      {
        question: "Why do urate crystals cause an attack on one night and not another?",
        status: "emerging",
        answer: {
          beginner: "Crystals sit quietly until something, such as a sudden change in urate level, cold or injury, makes the body notice them.",
          student: "Attacks follow shifts in urate (including starting urate-lowering therapy), local cooling, trauma and acute illness; crystals shed from deposits activate the inflammasome and IL-1 release. Attacks resolve as the inflammatory response is damped.",
          advanced: "Why the same crystals are sometimes ignored and sometimes trigger inflammation probably involves protein coating, crystal size and the state of resident macrophages, but the relative weight of these factors is not established.",
        },
        discriminate: "Do crystal surface properties differ between joint fluid from flaring and quiescent joints in the same person?",
        limits: "Sampling quiet joints is difficult, so most data come from inflamed joints and laboratory models.",
        claims: ["MSP-JNT-010"],
      },
    ],
  },
  sources: [S.ng100, S.ng226, S.ng219, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSP-JNT-010", text: "Synovial joint structure and pain sources; septic arthritis organisms and risk factors; urate and calcium pyrophosphate crystal inflammation; rheumatoid synovitis and other inflammatory arthritides; osteoarthritis and haemarthrosis; inflammatory versus mechanical patterns; joint destruction and sepsis; triggers of gout attacks. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSP-JNT-001", text: "Gout: suspect with a sudden red swollen first MTP joint or tophi; consider septic arthritis and CPPD; serum urate of 360 micromol/L or more confirms, repeated 2 weeks after a flare if lower; aspiration and imaging if uncertain; NSAID, colchicine or oral corticosteroid first line for flares, injected steroid if these fail; urate-lowering therapy indications, timing, treat-to-target levels and lifelong use; allopurinol or febuxostat first line, allopurinol in major cardiovascular disease; colchicine prophylaxis; annual urate once at target; referral criteria.", source: "nice-ng219", locator: "Recommendations 1.1.1 to 1.1.9, 1.3.1 to 1.3.6, 1.4.1, 1.4.2, 1.5.1 to 1.5.15, 1.6.1", review: "unreviewed" },
    { id: "MSP-JNT-002", text: "Clinical diagnosis without imaging at 45 or over with activity-related pain and no or up to 30 minutes of morning stiffness; imaging only if atypical; therapeutic exercise and weight management as core treatments; no acupuncture or electrotherapy; topical NSAID offered for knee and considered for other joints; oral NSAID with gastroprotection; no routine paracetamol or weak opioids; no glucosamine, strong opioids or hyaluronan; intra-articular steroid for 2 to 10 weeks of relief; referral for joint replacement on clinical grounds without exclusion by age, sex, smoking, comorbidity or BMI.", source: "nice-ng226", locator: "Recommendations 1.1.1, 1.1.2, 1.2.2, 1.3.1 to 1.3.11, 1.4.1 to 1.4.10, 1.5.1, 1.5.4, 1.6.1 to 1.6.3", review: "unreviewed" },
    { id: "MSP-JNT-003", text: "Referral and urgent referral criteria for persistent synovitis; rheumatoid factor then anti-CCP; X-ray of hands and feet; HAQ baseline; treat to target with monthly CRP and DAS28; first-line methotrexate, leflunomide or sulfasalazine within 3 months, hydroxychloroquine for mild or palindromic disease; glucocorticoid bridging and flares; step-up combinations; biologic and targeted synthetic DMARD thresholds by DAS28; NSAID with PPI; multidisciplinary, physiotherapy, occupational therapy and podiatry access.", source: "nice-ng100", locator: "Recommendations 1.1.1 to 1.1.6, 1.2.1 to 1.2.3, 1.4.1 to 1.4.3, 1.5.2 to 1.5.4, 1.5.9, 1.5.10, 1.6.1, 1.6.2, 1.7.1, 1.8.1, 1.8.2, 1.8.5", review: "unreviewed" },
    { id: "MSP-JNT-020", text: "Joint aspiration before antibiotics with Gram stain, culture and polarised microscopy; crystal appearances; blood cultures, CRP, ESR, urate; radiographs; rheumatoid factor, anti-CCP and antinuclear antibodies; sexual health screen; ultrasound and MRI; empirical IV antibiotics and orthopaedic washout; NSAID, colchicine or corticosteroid for acute crystal arthritis; urate-lowering therapy; OA exercise and topical NSAIDs; early rheumatology referral and disease-modifying drugs; joint replacement; escalation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
