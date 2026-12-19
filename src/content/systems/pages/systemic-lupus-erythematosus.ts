import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Systemic lupus erythematosus. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const systemicLupusErythematosus: TopicPage = {
  slug: "systemic-lupus-erythematosus",
  vignette: {
    text:
      "A 28-year-old woman has had aching, stiff fingers and wrists for three months, and she is more tired than she has ever been. After a beach holiday a red rash appeared across her cheeks and the bridge of her nose, sparing the creases beside her nose. She has had several painless mouth ulcers. Her hands are not deformed. Her blood count shows a low white cell count and her urine dipstick shows protein and blood.",
    question: "Why might one illness explain sore joints, a sun-triggered rash, a low white cell count and an abnormal urine test?",
    reveal:
      "Systemic lupus erythematosus. Loss of tolerance to the body's own nuclear material produces autoantibodies and immune complexes that deposit in many tissues and inflame them: skin, joints, blood cells and the kidney. The abnormal urine raises concern for lupus nephritis, which needs urgent assessment of renal function, a urine protein quantification and referral to rheumatology and nephrology.",
  },
  summary: {
    beginner:
      "Lupus is a long-term condition in which the immune system attacks the body's own tissues. It mostly affects young women. It can cause tiredness, sore joints, a rash on the face after sunlight, mouth ulcers and, more seriously, damage to the kidneys, blood or brain. It comes and goes in flares. Treatment calms the immune system and protects the organs.",
    student:
      "Systemic lupus erythematosus (SLE) is a multisystem autoimmune disease, commonest in women of child-bearing age and in people of African, Caribbean and Asian ancestry. Features: fatigue, fever, weight loss, non-erosive arthritis, photosensitive malar rash, discoid lesions, oral ulcers, alopecia, Raynaud phenomenon, serositis, cytopenias, lupus nephritis and neuropsychiatric lupus. Antinuclear antibody (ANA) is sensitive but not specific; anti-double-stranded DNA (anti-dsDNA) and anti-Smith antibodies are specific. Active disease is suggested by low complement (C3, C4) and rising anti-dsDNA; erythrocyte sedimentation rate (ESR) rises while C-reactive protein (CRP) often stays normal unless there is infection or serositis. Hydroxychloroquine is the backbone for most patients, with corticosteroids for flares, steroid-sparing immunosuppressants (for example azathioprine, methotrexate, mycophenolate) and biologics for refractory disease. Antiphospholipid antibodies add thrombotic and pregnancy risk.",
    advanced:
      "Defective clearance of apoptotic cells exposes nuclear antigens; plasmacytoid dendritic cells produce type I interferon in response to nucleic acid-containing immune complexes, and the resulting 'interferon signature' drives B-cell activation and autoantibody production. Tissue damage is part immune-complex (type III) and part direct antibody (type II, as in haemolytic anaemia and thrombocytopenia). The simple model breaks down in that anti-dsDNA levels track renal activity only loosely, and accelerated atherosclerosis, not active lupus, becomes a leading cause of death in long-standing disease.",
  },
  normal: {
    beginner: "The immune system normally learns to ignore the body's own cells and clears away dead cells quietly, without making antibodies against them.",
    student:
      "Self-tolerance depends on deletion of self-reactive lymphocytes and peripheral regulation. Dying cells are removed promptly by phagocytes, helped by early complement components (C1q, C4), so their nuclear contents never meet the adaptive immune system.",
    advanced:
      "Inherited deficiency of C1q, C2 or C4 is one of the strongest single genetic risks for lupus, which shows how central quiet apoptotic clearance is to tolerance.",
  },
  keyPoints: [
    "Young woman, fatigue, arthralgia, photosensitive rash, mouth ulcers, cytopenias: think SLE.",
    "ANA is sensitive but not specific; anti-dsDNA and anti-Smith are specific.",
    "Active disease: low C3 and C4, rising anti-dsDNA, high ESR with a normal CRP.",
    "Always dip the urine and check blood pressure: lupus nephritis is often silent.",
    "Hydroxychloroquine for nearly all; steroids for flares; immunosuppressants to spare steroids.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Genes, female sex hormones, ultraviolet light, some drugs",
      why: {
        beginner: "Some people inherit a tendency; sunlight, hormones and certain medicines can set it off.",
        student: "Polygenic risk including complement deficiencies; oestrogen; ultraviolet light; drug-induced lupus with hydralazine, procainamide, isoniazid, minocycline and anti-TNF agents.",
      },
      claims: ["MSK-SLE-010"],
    },
    {
      id: "clearance",
      kind: "process",
      label: "Poor clearance of dying cells exposes nuclear antigens",
      from: [{ id: "risk", verb: "lead to", type: "causes" }],
      why: {
        beginner: "Bits of dead cells hang around and the immune system notices them.",
        student: "Nuclear material (DNA, histones, ribonucleoproteins) is presented to lymphocytes; type I interferon amplifies the response.",
      },
      claims: ["MSK-SLE-010"],
    },
    {
      id: "autoab",
      kind: "process",
      label: "Autoantibodies against nuclear antigens",
      from: [{ id: "clearance", verb: "drives B cells to make", type: "causes" }],
      why: {
        beginner: "The body makes antibodies against its own cell centres.",
        student: "ANA, anti-dsDNA, anti-Smith, anti-Ro and anti-La, and antiphospholipid antibodies; some appear years before symptoms.",
      },
      claims: ["MSK-SLE-010"],
    },
    {
      id: "complexes",
      kind: "process",
      label: "Immune complexes deposit and consume complement",
      from: [{ id: "autoab", verb: "bind antigen and form", type: "causes" }],
      predict: "If complement is being used up in tissues, what would you expect the blood C3 and C4 levels to do in a flare?",
      why: {
        beginner: "Antibody clumps lodge in the skin, joints and kidneys and set off inflammation.",
        student: "Type III hypersensitivity: complexes in glomeruli, synovium, skin and serosa activate complement, so C3 and C4 fall in active disease.",
      },
      claims: ["MSK-SLE-010"],
    },
    {
      id: "skinjoint",
      kind: "symptom",
      label: "Fatigue, arthralgia, photosensitive rash, mouth ulcers",
      from: [{ id: "complexes", verb: "inflame skin and joints, causing", type: "causes" }],
      why: {
        beginner: "Tiredness, sore joints, a butterfly rash after sun and painless mouth sores.",
        student: "Non-erosive symmetrical small-joint arthritis (deformity, if any, is reducible: Jaccoud arthropathy); malar rash sparing the nasolabial folds; discoid lesions scar.",
      },
      claims: ["MSK-SLE-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Cytopenias, low complement, high ESR with normal CRP",
      from: [{ id: "autoab", verb: "attack blood cells, shown by", type: "reveals" }],
      why: {
        beginner: "Blood tests show low cell counts and signs of active immune attack.",
        student: "Leucopenia, lymphopenia, haemolytic anaemia (Coombs positive), thrombocytopenia; low C3 and C4; ESR up, CRP often normal.",
      },
      claims: ["MSK-SLE-010", "MSK-SLE-020"],
    },
    {
      id: "nephritis",
      kind: "complication",
      label: "Lupus nephritis",
      from: [{ id: "complexes", verb: "in glomeruli cause", type: "risk" }],
      why: {
        beginner: "The kidney filters get inflamed; blood and protein leak into the urine, often without symptoms.",
        student: "Haematuria, proteinuria, hypertension, rising creatinine; nephritic or nephrotic; renal biopsy classifies it and guides immunosuppression.",
      },
      claims: ["MSK-SLE-010", "MSK-SLE-020"],
    },
    {
      id: "organs",
      kind: "complication",
      label: "Serositis, neuropsychiatric lupus, thrombosis, pregnancy loss",
      from: [{ id: "autoab", verb: "also cause", type: "risk" }],
      why: {
        beginner: "Lupus can inflame the lining of the lungs and heart, affect the brain, and cause clots and miscarriage.",
        student: "Pleurisy, pericarditis, seizures, psychosis; antiphospholipid antibodies cause arterial and venous thrombosis and pregnancy loss; anti-Ro crosses the placenta and can cause congenital heart block.",
      },
      claims: ["MSK-SLE-010"],
    },
    {
      id: "cvd",
      kind: "complication",
      label: "Premature atherosclerosis, infection, steroid harm",
      from: [{ id: "complexes", verb: "with chronic inflammation and treatment lead to", type: "risk" }],
      why: "Long-term inflammation, renal disease and corticosteroids accelerate cardiovascular disease; immunosuppression raises infection risk.",
      claims: ["MSK-SLE-010"],
    },
  ],
  mindMap: [
    { label: "Skin and mucosa", items: ["Malar rash", "Discoid lupus", "Photosensitivity", "Oral ulcers", "Alopecia"] },
    { label: "Musculoskeletal", items: ["Non-erosive arthritis", "Myalgia", "Jaccoud arthropathy"] },
    { label: "Organs", items: ["Lupus nephritis", "Pleurisy", "Pericarditis", "Neuropsychiatric lupus", "Cytopenias"] },
    { label: "Antibodies", items: ["ANA", "Anti-dsDNA", "Anti-Smith", "Anti-Ro, anti-La", "Antiphospholipid"] },
    { label: "Treatment", items: ["Hydroxychloroquine", "Corticosteroids", "Azathioprine", "Mycophenolate", "Methotrexate", "Biologics", "Sun protection"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fatigue, fever and weight loss", node: "skinjoint", presents: ["fatigue", "fever", "weight-loss"], claims: ["MSK-SLE-010"] },
      { text: "Painful, stiff small joints of the hands and wrists", node: "skinjoint", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Rash after sun exposure, hair loss, mouth ulcers", node: "skinjoint", presents: ["skin-rash-acute-and-chronic", "hair-loss"] },
      { text: "Pleuritic chest pain or breathlessness", node: "organs", presents: ["pain-on-inspiration", "chest-pain"] },
      { text: "Seizures, psychosis or confusion", node: "organs", presents: ["fits-seizures"] },
      { text: "Painful white then blue fingers in the cold", node: "skinjoint", presents: ["cold-red-painful-digits"] },
    ],
    signs: [
      { text: "Malar rash sparing the nasolabial folds; discoid scarring plaques", node: "skinjoint" },
      { text: "Hypertension and oedema in lupus nephritis", node: "nephritis", presents: ["high-blood-pressure", "peripheral-oedema-and-ankle-swelling"] },
      { text: "Pleural or pericardial rub", node: "organs" },
    ],
    labs: [
      { text: "Low white cells, lymphocytes or platelets; haemolytic anaemia", node: "bloods", presents: ["anaemia-presentation", "bruising"] },
      { text: "Low C3 and C4, raised ESR, CRP often normal", node: "bloods" },
      { text: "Haematuria and proteinuria on dipstick", node: "nephritis", presents: ["abnormal-urinalysis", "haematuria"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "FBC, renal and liver function, ESR, CRP, urine dipstick and urine protein:creatinine ratio, blood pressure",
        shows: {
          beginner: "Blood counts, kidney tests and a urine check look for organ involvement.",
          student: "Cytopenias, raised ESR with normal CRP, and silent renal disease. Every patient with suspected or known lupus has urine tested.",
        },
        node: "bloods",
        claims: ["MSK-SLE-001", "MSK-SLE-020"],
      },
      { test: "ANA", shows: "Positive in nearly all; a negative ANA makes SLE unlikely, but a positive ANA alone is common in healthy people.", node: "autoab", claims: ["MSK-SLE-001", "MSK-SLE-020"] },
    ],
    confirmatory: [
      { test: "Anti-dsDNA, anti-Smith, extractable nuclear antigens (Ro, La, RNP), complement C3 and C4, antiphospholipid antibodies", shows: "Anti-dsDNA and anti-Smith are specific; low complement and rising anti-dsDNA suggest activity; antiphospholipid antibodies define thrombotic risk.", node: "autoab", claims: ["MSK-SLE-001", "MSK-SLE-020"] },
      { test: "Direct antiglobulin (Coombs) test", shows: "Positive in autoimmune haemolytic anaemia.", node: "bloods", claims: ["MSK-SLE-020"] },
    ],
    definitive: [
      { test: "Renal biopsy", shows: "Classifies lupus nephritis and guides immunosuppression when there is significant proteinuria, active sediment or falling function.", node: "nephritis", claims: ["MSK-SLE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Severe organ-threatening flare (nephritis with falling function, neuropsychiatric lupus, severe cytopenia): admit, exclude infection, high-dose corticosteroids and specialist immunosuppression", claims: ["MSK-SLE-020"] },
    ],
    firstLine: [
      { action: "Hydroxychloroquine for nearly all patients, with baseline and regular retinal screening for long-term use", claims: ["MSK-SLE-001", "MSK-SLE-020"] },
      { action: "Sun protection, smoking cessation, cardiovascular risk management, vaccination, and short courses of corticosteroid for flares at the lowest effective dose", claims: ["MSK-SLE-001"] },
    ],
    definitive: [
      { action: "Steroid-sparing immunosuppression (azathioprine, methotrexate or mycophenolate) chosen by organ involvement; lupus nephritis treated with mycophenolate or cyclophosphamide induction then maintenance", claims: ["MSK-SLE-001", "MSK-SLE-020"] },
      { action: "Antiphospholipid syndrome: anticoagulation after thrombosis; plan pregnancy with specialist care, choosing medicines that are safe in pregnancy", claims: ["MSK-SLE-020"] },
    ],
    escalation: [
      { action: "Refractory disease: biologics such as rituximab or belimumab under specialist care; renal replacement therapy if end-stage kidney disease develops", claims: ["MSK-SLE-001", "MSK-SLE-020"] },
    ],
  },
  reasoning: [
    { answer: "The immune system tolerates self and quietly clears dying cells, helped by early complement." },
    { answer: "Poor clearance and genetic risk expose nuclear antigens; autoantibodies and immune complexes form." },
    { answer: "Complexes deposit in skin, joints, serosa and kidney and consume complement; antibodies also destroy blood cells." },
    { answer: "Fatigue, non-erosive arthritis, photosensitive rash, mouth ulcers, cytopenias, abnormal urine, serositis." },
    { answer: "Rheumatoid arthritis, drug-induced lupus, viral illness (for example parvovirus), other connective tissue diseases, vasculitis, lymphoma." },
    { answer: "Rising creatinine or heavy proteinuria, seizures or psychosis, severe cytopenia, and any fever on immunosuppression (infection first)." },
    { answer: "Hydroxychloroquine for all, steroids briefly for flares, immunosuppressants matched to the organ involved, and control of cardiovascular risk." },
    { answer: "Major organ involvement, antiphospholipid antibodies, pregnancy plans, and infection all change drug choice and intensity." },
  ],
  twist: {
    change: "Six months later she is planning a pregnancy and her antiphospholipid antibodies are strongly positive, with anti-Ro also positive.",
    consequence: "Pregnancy carries risks of miscarriage, pre-eclampsia, thrombosis and congenital heart block in the baby. She needs preconception specialist review, disease quiescence before conceiving, a switch away from teratogenic drugs such as mycophenolate and methotrexate, continuation of hydroxychloroquine, and antithrombotic prophylaxis planned by the specialist team.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why C3 and C4 fall during a lupus flare.",
      prompt: "Where is complement going?",
      keyPoints: ["Autoantibodies bind nuclear antigens", "Immune complexes form and deposit", "Complexes activate the classical pathway", "Complement is consumed faster than it is made"],
      model: "In a flare more immune complexes form and deposit in tissues such as the glomeruli. They activate the classical complement pathway, which uses up C4 and C3 faster than the liver replaces them, so serum levels fall. Low complement therefore marks active immune-complex disease.",
      rule: "Low complement means consumption by immune complexes.",
    },
    q2: {
      kind: "recognition",
      stem: "A 24-year-old woman with known SLE feels well, but her urine dipstick shows 3+ protein and 2+ blood, and her blood pressure is 160/100 mmHg.",
      prompt: "What is happening and what is needed?",
      keyPoints: ["Likely lupus nephritis", "Often silent", "Renal function and urine protein quantification", "Urgent nephrology and rheumatology referral; consider biopsy"],
      model: "This suggests lupus nephritis, which is often painless. Check renal function and quantify proteinuria, and refer urgently to nephrology and rheumatology for consideration of renal biopsy and immunosuppression.",
      answerLabel: "Lupus nephritis",
      rule: "Dip every lupus urine.",
    },
    q3: {
      kind: "investigation",
      stem: "A 30-year-old woman has arthralgia, a photosensitive rash and lymphopenia. ANA is positive.",
      lead: "Which antibody is most specific for SLE?",
      options: [
        { text: "Anti-double-stranded DNA", why: "Correct. Highly specific, and levels may track disease activity, particularly renal." },
        { text: "Antinuclear antibody", why: "Sensitive but not specific; already positive here.", errorType: "discrimination" },
        { text: "Anti-histone", why: "Associated with drug-induced lupus.", errorType: "discrimination" },
        { text: "Anti-centromere", why: "Associated with limited cutaneous systemic sclerosis.", errorType: "knowledge" },
        { text: "Rheumatoid factor", why: "Found in rheumatoid arthritis and many other conditions; not specific for SLE.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Anti-dsDNA and anti-Smith are the specific antibodies; ANA is the sensitive screening test.",
      rule: "ANA to screen, dsDNA or Smith to confirm.",
    },
    q4: {
      kind: "management",
      stem: "A woman with SLE affecting skin and joints, without organ involvement, is starting long-term treatment.",
      lead: "Which medicine is the standard backbone of therapy?",
      options: [
        { text: "Hydroxychloroquine", why: "Correct. Reduces flares and is used for nearly all patients." },
        { text: "Long-term high-dose prednisolone", why: "Steroids are for flares at the lowest dose for the shortest time.", errorType: "application" },
        { text: "Cyclophosphamide", why: "Reserved for severe organ disease such as nephritis.", errorType: "sequencing" },
        { text: "Rituximab", why: "For refractory disease under specialist care.", errorType: "sequencing" },
        { text: "Regular NSAIDs alone", why: "May help joint pain short term but do not control the disease and harm the kidney.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Hydroxychloroquine is continued long term with retinal screening; other drugs are added for activity or organ involvement.",
      rule: "Hydroxychloroquine for nearly everyone with lupus.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with SLE on immunosuppression has fever, a CRP of 150 mg/L and normal complement.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Infection", why: "Correct. A high CRP with normal complement points away from a flare and towards infection." },
        { text: "Lupus flare", why: "Flares usually give a high ESR with a normal CRP and low complement.", errorType: "discrimination" },
        { text: "Drug-induced lupus", why: "Does not explain a high CRP and fever on immunosuppression.", errorType: "reading" },
        { text: "Antiphospholipid syndrome", why: "Causes thrombosis, not a high fever with high CRP.", errorType: "knowledge" },
        { text: "Hydroxychloroquine toxicity", why: "Causes retinopathy, not fever.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "In lupus a markedly raised CRP suggests infection or serositis; always exclude infection before escalating immunosuppression.",
      rule: "Lupus plus high CRP: look for infection.",
    },
  },
  levels: {
    "Genes, female sex hormones, ultraviolet light, some drugs": { beginner: "Genes, hormones, sunlight, some medicines" },
    "Poor clearance of dying cells exposes nuclear antigens": { beginner: "Dead cell bits are left lying around" },
    "Autoantibodies against nuclear antigens": { beginner: "Antibodies against your own cells" },
    "Immune complexes deposit and consume complement": { beginner: "Antibody clumps lodge in tissues" },
    "Fatigue, arthralgia, photosensitive rash, mouth ulcers": { beginner: "Tiredness, sore joints, rash, mouth sores" },
    "Cytopenias, low complement, high ESR with normal CRP": { beginner: "Blood tests show immune attack" },
    "Lupus nephritis": { beginner: "Inflamed kidneys" },
    "Serositis, neuropsychiatric lupus, thrombosis, pregnancy loss": { beginner: "Chest lining, brain, clots, miscarriage" },
    "Premature atherosclerosis, infection, steroid harm": { beginner: "Early heart disease, infections, steroid side effects" },
  },
  enquiry: {
    opening: "Lupus is about nine times more common in women than men, and it often starts in the child-bearing years.",
    questions: [
      {
        question: "Why does lupus affect women so much more than men?",
        status: "debated",
        answer: {
          beginner: "Female hormones seem to make the immune system more active, and genes on the X chromosome may add to this, but the full answer is not known.",
          student: "Oestrogen enhances B-cell survival and activation; some immune genes, such as TLR7, sit on the X chromosome and may partly escape X inactivation, giving a double dose. Men with an extra X chromosome have a higher risk than other men.",
          advanced: "Hormonal, X-chromosome dosage and environmental explanations all have support, and they are not mutually exclusive; their relative weight is unresolved.",
        },
        discriminate: "Comparing risk in people with different numbers of X chromosomes but similar hormone levels helps separate gene dosage from hormonal effects.",
        limits: "Most evidence comes from animal models and small human cohorts; hormone exposure and genetics are hard to separate.",
        claims: ["MSK-SLE-010"],
      },
    ],
  },
  sources: [S.bsrSle2026, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-SLE-010", text: "Pathogenesis of SLE (genetic risk including complement deficiency, defective apoptotic clearance, type I interferon, autoantibodies, immune complex deposition and complement consumption); drug-induced lupus and its causes; clinical features including malar and discoid rash, non-erosive arthritis, serositis, cytopenias, nephritis and neuropsychiatric lupus; antibody associations (anti-dsDNA, anti-Smith, anti-histone, anti-Ro and congenital heart block, antiphospholipid); high ESR with normal CRP; premature atherosclerosis; sex differences in risk. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-SLE-001", text: "BSR 2026 SLE: refer suspected SLE to secondary care, prioritising a strong suspicion of new SLE within 3 weeks; diagnosis is clinical, with classification criteria as a guide only. Test ANA only with reasonable suspicion (positive in 95 to 99%, so a negative test makes SLE unlikely), adding anti-dsDNA, ENA and C3/C4; test antiphospholipid antibodies and lupus anticoagulant at diagnosis (confirm a positive at least 12 weeks apart). Check urinalysis and blood pressure at every visit; review active disease every 1 to 3 months. Advise high-SPF broad-spectrum sunscreen, stopping smoking, exercise, year-round vitamin D, and assess cardiovascular risk, vaccination and bone health at least annually. Hydroxychloroquine for everyone unless contraindicated, target 5 mg/kg/day of actual body weight (usually up to 400 mg/day), with eye monitoring from 5 years then annually (earlier if higher risk). Glucocorticoids bridge flares; long-term oral dose should be 5 mg/day prednisolone or less. Moderate disease: add methotrexate, mycophenolate, azathioprine or a calcineurin inhibitor early; belimumab for high activity despite standard treatment; refractory disease goes to a specialist centre.", source: "bsr-sle-2026", locator: "Recommendations 1 to 49", review: "unreviewed" },
    { id: "MSK-SLE-020", text: "ANA screening then anti-dsDNA, anti-Smith, ENA, complement and antiphospholipid antibodies; FBC, renal function and urinalysis with protein quantification for all; renal biopsy for suspected nephritis; hydroxychloroquine for most with retinal screening; corticosteroids for flares at the lowest effective dose; azathioprine, methotrexate or mycophenolate as steroid-sparing agents; mycophenolate or cyclophosphamide for lupus nephritis; rituximab or belimumab for refractory disease; anticoagulation in antiphospholipid syndrome; preconception planning; exclude infection before escalating. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
