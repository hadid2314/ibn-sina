import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Crystal arthropathy: gout and calcium pyrophosphate deposition (pseudogout). Fast-pass teaching draft, not
 * clinically reviewed. Investigation and management come from general UK teaching and are flagged as not checked.
 */
export const crystalArthropathy: TopicPage = {
  slug: "crystal-arthropathy",
  vignette: {
    text:
      "A 55-year-old man wakes at 4 am with excruciating pain in his left big toe. By morning the joint is red, shiny and so tender he cannot bear the bedsheet touching it. He had a large meal with beer the night before and recently started a water tablet for blood pressure. He has a mild temperature.",
    question: "Why did the joint flare so suddenly overnight, and what must be excluded?",
    reveal:
      "Acute gout. Urate, raised by alcohol, purine-rich food and a thiazide diuretic, crystallises in the cool joint of the big toe; the crystals trigger an intense inflammatory response. Treat the flare with an NSAID, colchicine or a corticosteroid. Septic arthritis must be excluded if there is doubt, by aspirating the joint. Later, urate-lowering treatment such as allopurinol prevents further attacks.",
  },
  summary: {
    beginner:
      "Crystal arthritis happens when tiny crystals form in a joint and set off sudden, severe inflammation. In gout the crystals are made of uric acid and the big toe is the classic place. In pseudogout the crystals are a calcium salt and the knee or wrist of an older person is usually affected. Anti-inflammatory medicines settle an attack, and in gout long-term tablets lower uric acid to stop attacks.",
    student:
      "Crystal arthropathies: gout (monosodium urate crystals, needle-shaped and negatively birefringent) and calcium pyrophosphate deposition (CPPD, rhomboid and weakly positively birefringent; acute form pseudogout, with chondrocalcinosis on X-ray). Gout: rapid-onset monoarthritis, often first MTP joint, peaking within 24 hours; hyperuricaemia from under-excretion or over-production. Joint aspiration with polarised microscopy is diagnostic and excludes sepsis. Treat flares with an NSAID (with PPI), colchicine or a corticosteroid; offer urate-lowering therapy (allopurinol first line, febuxostat alternative) titrated to a target serum urate, with flare prophylaxis when starting. Do not stop established urate-lowering therapy during a flare.",
    advanced:
      "Hyperuricaemia is necessary but not sufficient: most hyperuricaemic people never get gout, and serum urate may fall during a flare. Crystals activate the NLRP3 inflammasome in macrophages, releasing IL-1 beta, which explains the response to colchicine and IL-1 blockade. CPPD is linked to ageing cartilage, OA, and metabolic disease such as haemochromatosis, hyperparathyroidism and hypomagnesaemia, especially in younger patients.",
  },
  normal: {
    beginner: "Uric acid is a waste product from breaking down cells and food. The kidneys get rid of most of it in the urine.",
    student:
      "Urate comes from purine metabolism (xanthine oxidase converts xanthine to uric acid); about two-thirds is excreted by the kidneys. Below its saturation point urate stays dissolved; solubility falls at lower temperature and pH.",
    advanced: "Renal handling involves filtration, reabsorption by URAT1 and secretion; humans lack uricase, so serum urate runs higher than in most mammals.",
  },
  keyPoints: [
    "Hot, red, swollen joint: aspirate to look for crystals and exclude septic arthritis.",
    "Gout: needle-shaped, negatively birefringent urate crystals. CPPD: rhomboid, weakly positively birefringent.",
    "Acute gout: NSAID with PPI, colchicine, or a corticosteroid.",
    "Allopurinol is first-line urate-lowering therapy, titrated to a target urate; do not stop it during a flare.",
    "Thiazide and loop diuretics, alcohol and renal impairment raise urate.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Raised urate: under-excretion or over-production",
      why: {
        beginner: "Uric acid builds up when the kidneys clear too little or the body makes too much.",
        student: "Under-excretion (CKD, diuretics, low-dose aspirin, genetics) is commonest; over-production in tumour lysis, psoriasis and high purine or fructose intake; alcohol, especially beer, contributes.",
      },
      claims: ["MSK-CRYS-010"],
    },
    {
      id: "deposit",
      kind: "process",
      label: "Crystals deposit in and around joints",
      from: [{ id: "risk", verb: "above saturation leads to", type: "causes" }],
      why: {
        beginner: "Like salt in very salty water, uric acid comes out as crystals, especially in cool joints like the big toe.",
        student: "Cooler peripheral joints, previous joint damage and dehydration favour crystallisation. In CPPD, calcium pyrophosphate forms in ageing or damaged cartilage.",
      },
      claims: ["MSK-CRYS-010"],
    },
    {
      id: "inflammasome",
      kind: "process",
      label: "Crystals activate the inflammasome: IL-1 release",
      from: [{ id: "deposit", verb: "shed crystals trigger", type: "causes" }],
      predict: "A crystal is not a germ. How might it still cause a reaction as intense as an infection?",
      why: {
        beginner: "Immune cells swallow the crystals and raise an alarm, calling in large numbers of white cells.",
        student: "Macrophages phagocytose crystals, activating NLRP3 and IL-1 beta release; neutrophils flood the joint.",
      },
      claims: ["MSK-CRYS-010"],
    },
    {
      id: "flare",
      kind: "symptom",
      label: "Sudden hot, red, swollen, exquisitely tender joint",
      from: [{ id: "inflammasome", verb: "causes", type: "causes" }],
      why: {
        beginner: "The joint becomes very painful within hours, often overnight, and even light touch hurts.",
        student: "Peaks within 24 hours, settles over 1 to 2 weeks; first MTP joint classic, also ankle, knee, wrist; pseudogout favours knee and wrist in older people; can cause fever.",
      },
      claims: ["MSK-CRYS-001"],
    },
    {
      id: "aspirate",
      kind: "lab",
      label: "Joint fluid: crystals under polarised light",
      from: [{ id: "deposit", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Fluid drawn from the joint shows the crystals under a special microscope.",
        student: "Urate: needle-shaped, negatively birefringent. Calcium pyrophosphate: rhomboid, weakly positively birefringent. Send for Gram stain and culture too.",
      },
      claims: ["MSK-CRYS-001"],
    },
    {
      id: "urate",
      kind: "lab",
      label: "Serum urate (may be normal during a flare)",
      from: [{ id: "risk", verb: "is measured as", type: "reveals" }],
      why: "In gout, 360 micromol/L or more supports the diagnosis; if lower during a flare, repeat at least 2 weeks after it settles. It also guides urate-lowering therapy. CRP and white cells are raised in an attack.",
      claims: ["MSK-CRYS-001", "MSK-CRYS-020"],
    },
    {
      id: "tophi",
      kind: "complication",
      label: "Tophi, chronic arthritis and erosions",
      from: [{ id: "deposit", verb: "untreated, accumulates as", type: "risk" }],
      why: {
        beginner: "Chalky lumps form under the skin and the joints become permanently damaged.",
        student: "Tophi on ears, fingers, elbows; punched-out erosions with overhanging edges on X-ray; chronic polyarticular gout.",
      },
      claims: ["MSK-CRYS-010"],
    },
    {
      id: "renal",
      kind: "complication",
      label: "Urate stones and cardiovascular and renal disease",
      from: [{ id: "risk", verb: "is linked to", type: "risk" }],
      why: "Uric acid stones; gout clusters with hypertension, obesity, diabetes, CKD and cardiovascular disease.",
      claims: ["MSK-CRYS-010"],
    },
  ],
  mindMap: [
    { label: "Gout triggers", items: ["Alcohol", "Purine-rich food", "Thiazide or loop diuretic", "Dehydration", "Surgery or illness", "Starting urate-lowering drugs"] },
    { label: "Crystals", items: ["Urate: needle, negative birefringence", "CPP: rhomboid, weak positive birefringence"] },
    { label: "Flare treatment", items: ["NSAID with PPI", "Colchicine", "Oral or intra-articular corticosteroid", "Rest, ice, elevation"] },
    { label: "Urate lowering", items: ["Allopurinol", "Febuxostat", "Titrate to target", "Flare prophylaxis on starting"] },
    { label: "CPPD associations", items: ["Older age", "Osteoarthritis", "Haemochromatosis", "Hyperparathyroidism", "Hypomagnesaemia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe pain in one joint, often the big toe, often starting overnight", node: "flare", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"], claims: ["MSK-CRYS-001"] },
      { text: "Older person with a hot swollen knee or wrist: consider pseudogout", node: "flare" },
      { text: "Low-grade fever and feeling unwell during an attack", node: "flare", presents: ["fever"] },
    ],
    signs: [
      { text: "Red, shiny, swollen, very tender joint, sometimes with surrounding cellulitis-like redness", node: "flare" },
      { text: "Chalky tophi on the ear, fingers or elbows", node: "tophi", presents: ["subcutaneous-lump"] },
    ],
    labs: [
      { text: "Synovial fluid: crystals; Gram stain and culture negative", node: "aspirate", claims: ["MSK-CRYS-001"] },
      { text: "Raised CRP and white cells; serum urate may be normal in a flare", node: "urate" },
      { text: "X-ray: punched-out erosions in gout; chondrocalcinosis in CPPD", node: "tophi" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Joint aspiration: microscopy under polarised light, Gram stain and culture",
        shows: {
          beginner: "Fluid from the joint shows which crystals are there and checks for infection.",
          student: "Diagnostic; essential when septic arthritis is possible (refer immediately), and NICE advises it in gout when the diagnosis is uncertain. Crystals and infection can coexist.",
        },
        node: "aspirate",
        claims: ["MSK-CRYS-001", "MSK-CRYS-020"],
      },
      { test: "FBC, CRP, renal function, serum urate", shows: "Inflammation, kidney function for drug choice, and urate: 360 micromol/L or more supports gout; if lower in a flare, recheck at least 2 weeks after it settles.", node: "urate", claims: ["MSK-CRYS-001", "MSK-CRYS-020"] },
    ],
    confirmatory: [
      { test: "Clinical diagnosis with serum urate in typical gout (sudden red, swollen first MTP joint, or tophi)", shows: "NICE confirms gout clinically with a urate of 360 micromol/L or more; aspiration, then X-ray, ultrasound or dual-energy CT, if still uncertain. Sepsis must still be considered.", node: "flare", claims: ["MSK-CRYS-001"] },
    ],
    definitive: [
      { test: "X-ray or ultrasound of affected joints; screen for cardiovascular risk, diabetes and lipids", shows: "Erosions, tophi, chondrocalcinosis; associated metabolic disease. In young CPPD check calcium, ferritin, magnesium.", node: "tophi", claims: ["MSK-CRYS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "If septic arthritis cannot be excluded, aspirate and treat as septic until cultures are back", claims: ["MSK-CRYS-020"] },
      { action: "Treat the flare early: an NSAID (consider a PPI), colchicine or a short oral corticosteroid course, chosen by comorbidity and preference; intra-articular or intramuscular steroid if these fail or are unsuitable; ice packs help", claims: ["MSK-CRYS-001"] },
    ],
    firstLine: [
      { action: "Continue established urate-lowering therapy during a flare", claims: ["MSK-CRYS-020"] },
      { action: "Review and change urate-raising medicines where possible (for example a thiazide); advise that excess weight and alcohol worsen gout, and that no specific diet is proven to prevent flares", claims: ["MSK-CRYS-001", "MSK-CRYS-020"] },
    ],
    definitive: [
      { action: "Offer urate-lowering therapy for multiple or troublesome flares, CKD stage 3 to 5, diuretic use, tophi or chronic gouty arthritis (discuss it after any flare): start 2 to 4 weeks after a flare settles, low dose, titrated on monthly urate to below 360 micromol/L (below 300 with tophi, chronic arthritis or continuing flares), usually lifelong; offer colchicine to prevent flares while titrating", claims: ["MSK-CRYS-001"] },
      { action: "Allopurinol or febuxostat first line by comorbidity and preference, but allopurinol with major cardiovascular disease; switch to the other if the target is missed or not tolerated. Avoid allopurinol with azathioprine", claims: ["MSK-CRYS-001", "MSK-CRYS-020"] },
    ],
    escalation: [
      { action: "Consider rheumatology referral for uncertain diagnosis, treatment that fails or cannot be used, CKD stage 3b to 5, or an organ transplant; CPPD has no urate-lowering equivalent, so treat flares and look for metabolic causes", claims: ["MSK-CRYS-001", "MSK-CRYS-020"] },
    ],
  },
  reasoning: [
    { answer: "Urate from purine breakdown is excreted by the kidneys and stays dissolved below its saturation point." },
    { answer: "Raised urate (or local pyrophosphate in damaged cartilage) crystallises in joints." },
    { answer: "Crystals trigger inflammasome-driven neutrophilic inflammation; chronic deposition forms tophi, erosions and stones." },
    { answer: "Sudden, excruciating, hot, red single joint, classically the big toe, peaking within a day." },
    { answer: "Septic arthritis, cellulitis, CPPD versus gout, reactive arthritis, trauma, early inflammatory arthritis." },
    { answer: "Fever with a hot joint, an immunosuppressed patient or a prosthetic joint: exclude infection first." },
    { answer: "Damp down the flare quickly, then lower urate long term to dissolve crystals and stop attacks." },
    { answer: "Renal function, interacting drugs, comorbidity and frequency of attacks shape drug choice and timing." },
  ],
  twist: {
    change: "The man with the swollen big toe takes azathioprine after a kidney transplant, and his temperature is 39 degrees.",
    consequence: "Immunosuppression and high fever make septic arthritis more likely and cannot be judged clinically: aspirate before antibiotics. Allopurinol later would interact dangerously with azathioprine.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why gout favours the first metatarsophalangeal joint and often starts at night.",
      prompt: "What affects how much urate stays dissolved?",
      keyPoints: ["Urate solubility falls at lower temperature", "Distal joints are cooler", "Overnight dehydration and lower pH", "Crystals shed into the joint trigger inflammation"],
      model: "Urate solubility depends on temperature and pH. The big toe is cool and often previously damaged, so urate crystallises there first. Overnight the foot cools further and relative dehydration concentrates joint fluid, so crystals form and shed, provoking inflammation.",
      rule: "Cool, damaged joints crystallise first.",
    },
    q2: {
      kind: "recognition",
      stem: "An 80-year-old woman with knee OA develops a hot, swollen knee. Aspiration shows rhomboid crystals that are weakly positively birefringent; Gram stain is negative.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Older person", "Large joint", "Rhomboid crystals", "Weak positive birefringence"],
      model: "Acute calcium pyrophosphate crystal arthritis (pseudogout). Culture should still be awaited.",
      answerLabel: "Pseudogout (CPPD)",
      rule: "Rhomboid and positive: pyrophosphate.",
    },
    q3: {
      kind: "investigation",
      stem: "A man has a hot, swollen knee and a temperature. He has had gout before.",
      lead: "Which investigation is most important?",
      options: [
        { text: "Joint aspiration for microscopy, Gram stain and culture", why: "Correct. Distinguishes crystals from infection; both may coexist." },
        { text: "Serum urate", why: "May be normal in a flare and cannot exclude sepsis.", errorType: "knowledge" },
        { text: "Knee X-ray", why: "Does not distinguish acute sepsis from gout.", errorType: "discrimination" },
        { text: "Rheumatoid factor", why: "Not relevant to an acute monoarthritis.", errorType: "discrimination" },
        { text: "Start allopurinol and review in a week", why: "Misses sepsis and wrong timing.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A hot joint with fever needs aspiration; a history of gout does not exclude infection.",
      rule: "Hot joint: needle it.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A man with recurrent gout has been on allopurinol for 2 months and now has an acute flare.",
      lead: "What should happen to the allopurinol?",
      options: [
        { text: "Continue it and treat the flare", why: "Correct. Stopping and restarting changes urate and provokes more flares." },
        { text: "Stop it until the flare settles", why: "A common misconception; continue established therapy.", errorType: "sequencing" },
        { text: "Double the dose immediately", why: "Rapid changes provoke flares; titrate gradually when settled.", errorType: "threshold" },
        { text: "Switch to febuxostat at once", why: "Flares on starting therapy are expected, not failure.", errorType: "application" },
        { text: "Stop it permanently", why: "He still needs urate lowering.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Treat the flare with NSAID, colchicine or steroid and keep urate-lowering therapy going.",
      rule: "Never stop allopurinol for a flare.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with hypertension develops his first attack of gout.",
      lead: "Which of his medicines is most likely to have contributed?",
      options: [
        { text: "Bendroflumethiazide", why: "Correct. Thiazides reduce urate excretion." },
        { text: "Amlodipine", why: "Not a recognised cause.", errorType: "knowledge" },
        { text: "Losartan", why: "Slightly lowers urate.", errorType: "mechanism" },
        { text: "Atorvastatin", why: "Not a recognised cause.", errorType: "knowledge" },
        { text: "Ramipril", why: "Not a recognised cause.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Thiazide and loop diuretics raise urate; losartan has a mild uricosuric effect and may be preferred.",
      rule: "Diuretics raise urate.",
    },
  },
  levels: {
    "Raised urate: under-excretion or over-production": { beginner: "Too much uric acid in the blood" },
    "Crystals deposit in and around joints": { beginner: "Crystals form in the joint" },
    "Crystals activate the inflammasome: IL-1 release": { beginner: "Immune cells raise an alarm" },
    "Sudden hot, red, swollen, exquisitely tender joint": { beginner: "A suddenly very painful red joint" },
    "Joint fluid: crystals under polarised light": { beginner: "Joint fluid shows crystals" },
    "Serum urate (may be normal during a flare)": { beginner: "Blood uric acid level" },
    "Tophi, chronic arthritis and erosions": { beginner: "Chalky lumps and joint damage" },
    "Urate stones and cardiovascular and renal disease": { beginner: "Kidney stones and heart risk" },
  },
  enquiry: {
    opening: "Many people have high uric acid for years and never get gout, while some with gout have a normal level during an attack.",
    questions: [
      {
        question: "If high urate causes gout, why do most people with high urate never get it?",
        status: "debated",
        answer: {
          beginner: "Crystals need more than a high level to form, and once formed they do not always cause inflammation.",
          student: "Crystal formation depends on local factors (temperature, pH, cartilage damage) and the inflammatory response depends on how strongly macrophages and neutrophils react, which varies between people.",
          advanced: "Imaging shows silent urate deposits in some hyperuricaemic people without flares. Genetic variants in urate transporters explain much of the variation in urate level, but what turns silent deposition into a flare, including diet, gut microbes and innate immune 'training', remains under study. Whether treating silent hyperuricaemia helps is not settled.",
        },
        discriminate: "Following hyperuricaemic people with dual-energy CT for deposits and measuring their inflammatory responses would separate crystal formation from crystal inflammation.",
        limits: "Imaging studies are small and ultrasound reading varies between operators.",
        claims: ["MSK-CRYS-010"],
      },
    ],
  },
  sources: [S.ng219, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-CRYS-001", text: "Gout presents as rapid-onset, severe, hot, swollen monoarthritis, classically of the first MTP joint, peaking within 24 hours; CPPD favours the knee and wrist in older people. Urate crystals are needle-shaped and negatively birefringent; calcium pyrophosphate crystals are rhomboid and weakly positively birefringent.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-CRYS-010", text: "Urate metabolism and excretion, causes of hyperuricaemia including diuretics and alcohol, solubility and temperature, NLRP3 inflammasome and IL-1, tophi and erosions, urate stones and cardiometabolic associations, CPPD associations (age, OA, haemochromatosis, hyperparathyroidism, hypomagnesaemia), effect of losartan on urate, and the gap between hyperuricaemia and gout. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-CRYS-001", text: "Gout: suspect with a sudden red swollen first MTP joint or tophi; consider septic arthritis and CPPD; serum urate of 360 micromol/L or more confirms, repeated 2 weeks after a flare if lower; aspiration and imaging if uncertain; NSAID, colchicine or oral corticosteroid first line for flares, injected steroid if these fail; urate-lowering therapy indications, timing, treat-to-target levels and lifelong use; allopurinol or febuxostat first line, allopurinol in major cardiovascular disease; colchicine prophylaxis; annual urate once at target; referral criteria.", source: "nice-ng219", locator: "Recommendations 1.1.1 to 1.1.9, 1.3.1 to 1.3.6, 1.4.1, 1.4.2, 1.5.1 to 1.5.15, 1.6.1", review: "unreviewed" },
    { id: "MSK-CRYS-020", text: "Gram stain and culture of aspirate and treating as septic until cultures return; FBC, CRP and renal function; cardiovascular, diabetes and lipid screening; continuing urate-lowering therapy during a flare; changing thiazides; avoiding allopurinol with azathioprine; calcium pyrophosphate deposition disease investigation and management. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
