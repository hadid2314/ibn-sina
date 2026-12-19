import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Swollen limb(s) (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 * Focuses on the acutely swollen single limb; bilateral ankle oedema has its own page.
 */
export const swollenLimbS: TopicPage = {
  slug: "swollen-limb-s",
  vignette: {
    text:
      "A 46-year-old woman flew back from Australia five days ago. Her left calf has become tight, aching and swollen over two days. The left calf measures 4 cm more around than the right, it pits, and there is tenderness along the inner thigh. The skin is a little warm but not red, and she has no fever. She takes a combined oral contraceptive pill.",
    question: "What is the most likely cause of the swelling, and how would you confirm it?",
    reveal:
      "A swollen, tender calf after a long flight in someone on combined hormonal contraception suggests a deep vein thrombosis (DVT). A clot blocks the deep veins, so blood and fluid back up in the leg. Score the clinical probability with the two-level Wells score; if DVT is likely, arrange a proximal leg vein ultrasound (and start anticoagulation if the scan will be delayed); if unlikely, check a D-dimer first. A confirmed DVT is treated with anticoagulation, usually a direct oral anticoagulant.",
  },
  summary: {
    beginner:
      "A swollen arm or leg has extra fluid or blood trapped in it. If only one limb is swollen, think first of a clot in a deep vein, an infection of the skin, a burst cyst behind the knee or blocked drainage channels. If both legs are swollen, think of the heart, kidneys, liver or medicines. A clot matters most because a piece can break off and travel to the lungs.",
    student:
      "Unilateral limb swelling: DVT (Virchow triad: stasis, endothelial injury, hypercoagulability), cellulitis, ruptured Baker cyst, muscle tear or haematoma, superficial thrombophlebitis, compartment syndrome, lymphoedema (post-surgical, radiotherapy, malignancy) and venous compression by a pelvic mass. Upper limb: axillary or subclavian vein thrombosis (lines, effort thrombosis, thoracic outlet) and lymphoedema after breast cancer treatment. Bilateral: systemic causes (see peripheral oedema). Suspected DVT: two-level Wells score; likely: proximal leg vein ultrasound, with interim anticoagulation if it cannot be done promptly; unlikely: D-dimer, scan if positive. Treat with anticoagulation (usually a direct oral anticoagulant such as apixaban or rivaroxaban) for at least 3 months.",
    advanced:
      "Clinical signs alone are unreliable for DVT, which is why validated probability scores combined with D-dimer and ultrasound are used. D-dimer is sensitive but not specific: it rises with age, pregnancy, infection, surgery and cancer, so it rules out rather than rules in, and only in low-probability patients.",
  },
  normal: {
    beginner: "Blood returns from the limbs through veins with one-way valves, squeezed by the muscles; lymph channels drain the extra fluid.",
    student:
      "Venous return from the legs relies on the calf muscle pump and valves; deep veins carry most of the flow. Lymphatics return filtered fluid and protein. Skin and fascia contain the limb volume.",
    advanced: "Muscle compartments are bounded by inelastic fascia, so swelling within them raises pressure rather than volume.",
  },
  keyPoints: [
    "One swollen leg: exclude DVT. Use the two-level Wells score.",
    "DVT likely: proximal leg vein ultrasound; DVT unlikely: D-dimer first.",
    "Hot, red, spreading and tender with fever: cellulitis; mark the edge.",
    "Pain out of proportion, pain on passive stretch or a tense limb: compartment syndrome or necrotising fasciitis, emergency.",
    "Unprovoked DVT: look for symptoms and signs of cancer.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Venous return and lymph drainage keep limb volume stable",
      why: {
        beginner: "Veins and lymph channels carry blood and fluid back from the limb.",
        student: "Calf muscle pump, competent valves and patent deep veins; lymphatic return of filtered fluid.",
      },
      claims: ["CVP-SWL-010"],
    },
    {
      id: "dvt",
      kind: "process",
      label: "Deep vein thrombosis blocks venous outflow",
      from: [{ id: "normal", verb: "is obstructed by", type: "causes" }],
      predict: "Name three things that made this woman's blood more likely to clot in her leg.",
      why: {
        beginner: "A clot forms in a deep vein, so blood cannot leave the limb easily.",
        student: "Virchow triad: stasis (immobility, flights), vessel injury (surgery, trauma) and hypercoagulability (oestrogen, pregnancy, cancer, thrombophilia). Raised venous pressure drives fluid into tissue.",
      },
      claims: ["CVP-SWL-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Skin infection: cellulitis",
      from: [{ id: "normal", verb: "is disrupted by inflammation in", type: "causes" }],
      why: {
        beginner: "Bacteria get into the skin through a crack and inflame it.",
        student: "Usually streptococci or Staphylococcus aureus through a skin break (tinea pedis, ulcer, wound); inflammation increases capillary permeability.",
      },
      claims: ["CVP-SWL-010"],
    },
    {
      id: "baker",
      kind: "process",
      label: "Ruptured Baker cyst, muscle tear or haematoma",
      from: [{ id: "normal", verb: "is disrupted by a local leak in", type: "causes" }],
      why: {
        beginner: "Fluid from behind the knee or blood from a torn muscle spreads into the calf.",
        student: "Synovial fluid from a popliteal cyst (often with knee arthritis) or blood from a muscle tear tracks into the calf and mimics DVT; bruising may appear at the ankle.",
      },
      claims: ["CVP-SWL-010"],
    },
    {
      id: "lymph",
      kind: "process",
      label: "Lymphatic obstruction: lymphoedema",
      from: [{ id: "normal", verb: "fails when drainage is blocked in", type: "causes" }],
      why: {
        beginner: "The drainage channels are damaged by surgery, radiotherapy or cancer.",
        student: "Axillary or inguinal node clearance, radiotherapy, malignant infiltration, primary lymphoedema; slowly progressive, non-pitting late.",
      },
      claims: ["CVP-SWL-010"],
    },
    {
      id: "dvtsign",
      kind: "sign",
      label: "Pitting calf swelling, tenderness along the deep veins",
      from: [{ id: "dvt", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "The whole calf or leg is swollen and tender, sometimes with visible surface veins.",
        student: "Wells features: calf at least 3 cm larger than the other side, pitting oedema in the symptomatic leg, localised tenderness along the deep veins, collateral superficial veins, entire leg swollen.",
      },
      claims: ["CVP-SWL-010", "CVP-SWL-020"],
    },
    {
      id: "cellsign",
      kind: "sign",
      label: "Hot, red, spreading skin with fever",
      from: [{ id: "infect", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "The skin is red, hot and painful, and the person may feel feverish.",
        student: "Usually unilateral, with a portal of entry, raised inflammatory markers and sometimes lymphangitis; bilateral red legs are rarely cellulitis (consider venous eczema).",
      },
      claims: ["CVP-SWL-010"],
    },
    {
      id: "scan",
      kind: "lab",
      label: "D-dimer and leg vein ultrasound",
      from: [{ id: "dvt", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "A blood test can rule a clot out; an ultrasound scan shows it directly.",
        student: "D-dimer rules out DVT when probability is low; compression ultrasound of the proximal veins confirms it.",
      },
      claims: ["CVP-SWL-020"],
    },
    {
      id: "pe",
      kind: "complication",
      label: "Pulmonary embolism",
      from: [{ id: "dvt", verb: "can break off, causing", type: "risk" }],
      why: {
        beginner: "A piece of the clot can travel to the lungs and cause breathlessness or collapse.",
        student: "Proximal DVT carries the highest embolic risk; long term, post-thrombotic syndrome causes chronic swelling and ulceration.",
      },
      claims: ["CVP-SWL-010"],
    },
  ],
  mindMap: [
    { label: "Venous", items: ["Deep vein thrombosis", "Superficial thrombophlebitis", "Venous compression (pelvic mass, May-Thurner)", "Post-thrombotic syndrome", "Upper limb: line-related or effort thrombosis"] },
    { label: "Inflammatory and infective", items: ["Cellulitis", "Necrotising fasciitis", "Gout or septic arthritis near a joint"] },
    { label: "Local leak or injury", items: ["Ruptured Baker cyst", "Calf muscle tear", "Haematoma (anticoagulated)", "Compartment syndrome"] },
    { label: "Lymphatic", items: ["After node clearance or radiotherapy", "Malignant infiltration", "Primary lymphoedema"] },
    { label: "Red flags", items: ["Breathlessness or chest pain", "Pain out of proportion", "Rapidly spreading redness with systemic illness", "Tense compartment", "Blue, massively swollen leg"] },
    { label: "Key tests", items: ["Two-level Wells score", "D-dimer", "Proximal leg vein ultrasound", "FBC, U&E, LFT, clotting, CRP"] },
  ],
  presentation: {
    symptoms: [
      { text: "Aching, tight swelling of one calf or leg after immobility, surgery or travel", node: "dvt", claims: ["CVP-SWL-010"] },
      { text: "Breathlessness, pleuritic chest pain or coughing blood", node: "pe", presents: ["breathlessness", "pain-on-inspiration", "haemoptysis"] },
      { text: "Red, hot, painful skin with fever or rigors", node: "infect", presents: ["fever"] },
      { text: "Sudden pain behind the knee in someone with knee arthritis", node: "baker", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Arm swelling after breast cancer surgery or radiotherapy", node: "lymph" },
    ],
    signs: [
      { text: "Calf circumference at least 3 cm greater, pitting, tenderness along the deep veins", node: "dvtsign", claims: ["CVP-SWL-020"] },
      { text: "Spreading erythema with a portal of entry", node: "cellsign", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Bruising around the ankle (crescent sign)", node: "baker", presents: ["bruising"] },
      { text: "Non-pitting swelling, thickened skin", node: "lymph" },
      { text: "Both legs swollen: systemic cause", node: "normal", presents: ["peripheral-oedema-and-ankle-swelling"] },
    ],
    labs: [
      { text: "Positive D-dimer (non-specific)", node: "scan", claims: ["CVP-SWL-020"] },
      { text: "Raised white cell count and CRP in cellulitis", node: "cellsign" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Two-level Wells score for DVT",
        shows: {
          beginner: "A checklist that says how likely a clot is.",
          student: "Divides patients into 'DVT likely' and 'DVT unlikely' to choose between ultrasound and D-dimer first.",
        },
        node: "dvtsign",
        claims: ["CVP-SWL-001", "CVP-SWL-020"],
      },
      { test: "D-dimer (if DVT unlikely)", shows: "A negative result makes DVT very unlikely; a positive result needs ultrasound.", node: "scan", claims: ["CVP-SWL-001", "CVP-SWL-020"] },
      { test: "FBC, U&E, LFT, clotting, CRP", shows: "Baseline before anticoagulation; infection markers.", node: "cellsign", claims: ["CVP-SWL-020"] },
    ],
    confirmatory: [
      { test: "Proximal leg vein (compression) ultrasound", shows: "Non-compressible vein with thrombus confirms DVT; may show a Baker cyst or haematoma instead.", node: "scan", claims: ["CVP-SWL-001", "CVP-SWL-020"] },
    ],
    definitive: [
      { test: "For unprovoked DVT: history, examination and basic tests for cancer; further imaging if symptoms or signs suggest it", shows: "An underlying malignancy driving thrombosis.", node: "dvt", claims: ["CVP-SWL-001", "CVP-SWL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "If breathless, hypoxic or hypotensive: treat as possible pulmonary embolism (ABCDE, senior review)", claims: ["CVP-SWL-020"] },
      { action: "DVT likely but ultrasound not available promptly: start interim anticoagulation", claims: ["CVP-SWL-001", "CVP-SWL-020"] },
      { action: "Tense compartment, pain out of proportion or rapidly spreading infection with systemic illness: emergency surgical review", claims: ["CVP-SWL-020"] },
    ],
    firstLine: [
      { action: "Confirmed DVT: anticoagulation, usually a direct oral anticoagulant (apixaban or rivaroxaban); low molecular weight heparin in pregnancy and some cancers", claims: ["CVP-SWL-001", "CVP-SWL-020"] },
      { action: "Cellulitis: oral antibiotics (flucloxacillin is standard teaching, an alternative if penicillin-allergic), mark the edge, elevate", claims: ["CVP-SWL-002", "CVP-SWL-020"] },
      { action: "Ruptured Baker cyst or muscle tear: analgesia, rest, elevation once DVT is excluded", claims: ["CVP-SWL-020"] },
    ],
    definitive: [
      { action: "Anticoagulate for at least 3 months; decide on longer treatment by whether the DVT was provoked and the bleeding risk", claims: ["CVP-SWL-001", "CVP-SWL-020"] },
      { action: "Lymphoedema: specialist lymphoedema service", claims: ["CVP-SWL-020"] },
    ],
    escalation: [
      { action: "Massive iliofemoral DVT with a blue, threatened leg (phlegmasia): urgent vascular referral; cellulitis with systemic sepsis: IV antibiotics and admission", claims: ["CVP-SWL-020"] },
    ],
  },
  reasoning: [
    { answer: "Veins, valves, the calf pump and lymphatics return blood and fluid; fascia contains the limb." },
    { answer: "Venous outflow is blocked, skin is infected, fluid or blood leaks into tissue, or lymph drainage fails." },
    { answer: "Raised venous pressure and inflammation drive fluid into tissue; clot can embolise." },
    { answer: "Unilateral tight swollen limb, with or without redness, heat, tenderness or bruising." },
    { answer: "Most likely: cellulitis, DVT, Baker cyst, venous disease. Most dangerous: DVT with PE, necrotising fasciitis, compartment syndrome, phlegmasia." },
    { answer: "Breathlessness, chest pain, pain out of proportion, a tense or blue limb, systemic sepsis." },
    { answer: "Score probability, test in the right order, anticoagulate confirmed DVT, treat infection, and look for a cause." },
    { answer: "Pregnancy, active cancer, renal failure and bleeding risk change the anticoagulant; unprovoked DVT prompts a search for cancer." },
  ],
  twist: {
    change: "Instead, the swollen leg is hot, bright red with a sharp spreading edge, she has a temperature of 38.6 °C and a cracked web space between her toes. Ultrasound shows no thrombus.",
    consequence: "This is cellulitis entering through tinea pedis. Treat with antibiotics, mark the edge, treat the fungal infection, and escalate if she shows signs of sepsis or pain out of proportion.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a deep vein thrombosis makes the leg swell.",
      prompt: "What happens to venous and capillary pressure below the clot?",
      keyPoints: ["Clot obstructs deep venous outflow", "Venous pressure below the clot rises", "Capillary hydrostatic pressure rises", "More fluid filters into tissue than lymph can remove", "Inflammation around the clot adds tenderness and warmth"],
      model: "The thrombus obstructs deep venous outflow, so pressure rises in the veins and capillaries below it. Filtration exceeds lymphatic return and fluid collects in the tissues, causing pitting swelling; inflammation of the vein wall adds tenderness and warmth.",
      rule: "Blocked outflow, raised capillary pressure, swelling.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with a swollen left calf after hip surgery becomes suddenly breathless with sharp chest pain and a heart rate of 120.",
      prompt: "What has happened and what do you do?",
      keyPoints: ["DVT", "Pulmonary embolism", "ABCDE, oxygen", "Anticoagulation unless contraindicated, CT pulmonary angiography", "Thrombolysis if haemodynamically unstable"],
      model: "Pulmonary embolism from the DVT. Assess with ABCDE, give oxygen, start anticoagulation unless contraindicated and arrange CT pulmonary angiography; if he is shocked, he needs senior review for thrombolysis.",
      answerLabel: "Pulmonary embolism",
      rule: "Swollen leg plus sudden breathlessness: PE.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 68-year-old with knee osteoarthritis felt a sudden 'pop' behind the knee, then calf pain and swelling. A day later there is bruising below the ankle.",
      lead: "What is the most likely cause, once DVT is excluded?",
      options: [
        { text: "Ruptured Baker cyst", why: "Correct. Knee arthritis, sudden onset behind the knee, and crescent bruising at the ankle." },
        { text: "Cellulitis", why: "Red, hot, spreading skin with fever, not sudden pain and bruising.", errorType: "discrimination" },
        { text: "Lymphoedema", why: "Slowly progressive, painless.", errorType: "discrimination" },
        { text: "Acute limb ischaemia", why: "Pale, cold, pulseless, not swollen.", errorType: "mechanism" },
        { text: "Heart failure", why: "Bilateral swelling.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A ruptured popliteal cyst mimics DVT; ultrasound shows the fluid collection and excludes thrombus.",
      rule: "Knee arthritis, pop, ankle bruising: Baker cyst.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old has a swollen calf. Two-level Wells score: DVT likely. Ultrasound can be done today.",
      lead: "What is the next investigation?",
      options: [
        { text: "Proximal leg vein ultrasound", why: "Correct. DVT likely: go straight to ultrasound." },
        { text: "D-dimer alone", why: "A negative D-dimer cannot exclude DVT when probability is high.", errorType: "sequencing" },
        { text: "CT pulmonary angiography", why: "For suspected PE, not an isolated leg.", errorType: "application" },
        { text: "Thrombophilia screen", why: "Not a first test and does not diagnose DVT.", errorType: "sequencing" },
        { text: "Plain X-ray of the leg", why: "Does not show thrombus.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Wells likely: ultrasound (with interim anticoagulation if it is delayed). Wells unlikely: D-dimer first, then ultrasound if positive.",
      rule: "DVT likely: scan. Unlikely: D-dimer.",
    },
    q5: {
      kind: "management",
      stem: "Ultrasound confirms a proximal DVT in a non-pregnant woman with normal kidney function and no active cancer.",
      lead: "What is the usual first-line treatment?",
      options: [
        { text: "A direct oral anticoagulant such as apixaban or rivaroxaban", why: "Correct. Standard UK teaching for most patients." },
        { text: "Aspirin", why: "Not adequate treatment for venous thrombosis.", errorType: "knowledge" },
        { text: "Compression stockings alone", why: "Do not treat the thrombus.", errorType: "knowledge" },
        { text: "Thrombolysis", why: "Reserved for selected massive DVT or unstable PE.", errorType: "threshold" },
        { text: "Inferior vena cava filter", why: "Only when anticoagulation is contraindicated.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Anticoagulate for at least 3 months; low molecular weight heparin is used in pregnancy and some cancers.",
      rule: "Confirmed DVT: DOAC for at least 3 months.",
    },
  },
  levels: {
    "Venous return and lymph drainage keep limb volume stable": { beginner: "Veins and lymph drain the limb" },
    "Deep vein thrombosis blocks venous outflow": { beginner: "A clot blocks a deep vein" },
    "Skin infection: cellulitis": { beginner: "Infected skin" },
    "Ruptured Baker cyst, muscle tear or haematoma": { beginner: "A burst cyst or torn muscle" },
    "Lymphatic obstruction: lymphoedema": { beginner: "Blocked drainage channels" },
    "Pitting calf swelling, tenderness along the deep veins": { beginner: "Swollen tender calf" },
    "Hot, red, spreading skin with fever": { beginner: "Hot red skin" },
    "D-dimer and leg vein ultrasound": { beginner: "Blood test and scan" },
    "Pulmonary embolism": { beginner: "A clot in the lungs" },
  },
  enquiry: {
    opening: "Most people with a clot in the leg have at least one known risk factor, yet in some no trigger is ever found.",
    questions: [
      {
        question: "Why do some deep vein thromboses happen with no obvious cause?",
        status: "emerging",
        answer: {
          beginner: "Sometimes the blood is more likely to clot because of inherited tendencies or a hidden illness.",
          student: "Unprovoked DVT may reflect inherited thrombophilia, occult cancer, or combinations of minor factors that each add risk; it also recurs more often than provoked DVT.",
          advanced: "How far to search for occult cancer after unprovoked DVT is debated: extensive imaging has not clearly improved outcomes over a careful history, examination and basic tests. Inflammation and immune activation are increasingly recognised as contributors to venous thrombosis.",
        },
        discriminate: "Long-term follow-up of people with unprovoked DVT, comparing those with and without extended screening, shows whether hidden disease explains the clot.",
        limits: "Many risk factors are common in the general population, so attributing a single cause is often impossible.",
        claims: ["CVP-SWL-010"],
      },
    ],
  },
  sources: [S.ng141, S.ng158, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-SWL-010", text: "Venous return, valves and calf muscle pump; lymphatic drainage; Virchow triad and DVT risk factors; mechanisms of cellulitis, ruptured Baker cyst, muscle tear and lymphoedema; clinical features of DVT and cellulitis; pulmonary embolism and post-thrombotic syndrome; unprovoked DVT, occult cancer and thrombophilia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-SWL-001", text: "Two-level Wells score (DVT likely at 2 points or more); proximal leg vein ultrasound within 4 hours when likely, or D-dimer with interim anticoagulation and a scan within 24 hours; repeat scan at 6 to 8 days after a negative scan with a raised D-dimer; D-dimer first when unlikely; baseline bloods; no further cancer tests without symptoms or signs; apixaban or rivaroxaban first, else LMWH then dabigatran or edoxaban, or LMWH with a vitamin K antagonist; at least 3 months, longer considered if unprovoked; catheter-directed thrombolysis for selected iliofemoral DVT under 14 days; vena cava filter if anticoagulation is contraindicated.", source: "nice-ng158", locator: "Recommendations 1.1.1 to 1.9.5 (diagnosis, treatment, duration, thrombolysis, filters)", review: "unreviewed" },
    { id: "CVP-SWL-002", text: "NG141: exclude mimics (immunisation or bite reactions, venous insufficiency); consider a swab only if skin is broken with penetrating injury, water exposure or infection acquired abroad; consider marking the edge. Offer an antibiotic, orally unless unable or severely unwell; review IV by 48 hours. Adults: flucloxacillin 5 to 7 days; clarithromycin, doxycycline or (in pregnancy) erythromycin if allergic; near the eyes or nose co-amoxiclav 7 days. Manage predisposing conditions (diabetes, venous insufficiency, eczema, oedema). Reassess if worse, not improving in 2 to 3 days, systemically very unwell, disproportionate pain or spreading. Refer to hospital for orbital cellulitis, osteomyelitis, septic arthritis, necrotising fasciitis or sepsis. No routine prophylaxis; specialists may consider it after 2 or more treated episodes in 12 months.", source: "nice-ng141", locator: "Recommendations 1.1.1 to 1.1.14, 1.2.1 (table 1), 1.3.1, 1.3.2", review: "unreviewed" },
    { id: "CVP-SWL-020", text: "Two-level Wells score with calf circumference difference of at least 3 cm; D-dimer when DVT unlikely and proximal leg vein ultrasound when likely or D-dimer positive; interim anticoagulation if ultrasound is delayed; baseline bloods; limited cancer assessment for unprovoked DVT; PE assessment; emergency review for compartment syndrome or necrotising infection; DOAC first line with LMWH in pregnancy and some cancers; anticoagulation for at least 3 months; cellulitis antibiotics and edge marking; management of Baker cyst; lymphoedema services; urgent referral for phlegmasia and sepsis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
