import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vasculitis (the vasculitides) as a group, centred on ANCA-associated small-vessel vasculitis.
 * Giant cell arteritis, IgA vasculitis and Kawasaki disease have their own pages. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const vasculitisVasculitides: TopicPage = {
  slug: "vasculitis-vasculitides",
  vignette: {
    text:
      "A 55-year-old man has had a blocked, crusting nose with bloody discharge for three months, and now coughs up streaks of blood. He has lost weight, has night sweats and aching joints, and has noticed small raised purple spots on his shins. His urine dipstick shows blood and protein, and his creatinine has doubled since a test two months ago. A chest X-ray shows several nodules, one of them cavitating.",
    question: "What single process could damage the nose, lungs, skin and kidneys at the same time?",
    reveal:
      "Granulomatosis with polyangiitis, an ANCA-associated small-vessel vasculitis. Inflammation of small vessel walls, with granulomas in the upper and lower airway, causes necrosis in the nose and lungs, purpura in the skin and a rapidly progressive glomerulonephritis. This is an emergency: send ANCA and anti-GBM antibodies, refer urgently to renal and rheumatology teams, and start induction immunosuppression without waiting for biopsy if organs are threatened.",
  },
  summary: {
    beginner:
      "Vasculitis means inflamed blood vessels. The inflammation damages the vessel wall, so it can narrow, block, leak or burst, and the organs it feeds are harmed. Different types affect large, medium or small vessels, so the symptoms depend on which organs are involved. Many forms are serious and need strong medicines to calm the immune system.",
    student:
      "Vasculitides are classified by vessel size. Large vessel: giant cell arteritis (over 50, headache, jaw claudication, visual loss) and Takayasu arteritis (young women, absent pulses, arm claudication, unequal blood pressures). Medium vessel: polyarteritis nodosa (PAN; aneurysms and infarcts of renal, mesenteric and skin arteries, mononeuritis multiplex, hepatitis B association, spares glomeruli) and Kawasaki disease. Small vessel: ANCA-associated, namely granulomatosis with polyangiitis (GPA; upper and lower airway and kidney, usually PR3-ANCA), microscopic polyangiitis (MPA; kidney and lung, usually MPO-ANCA) and eosinophilic granulomatosis with polyangiitis (EGPA; asthma, eosinophilia, neuropathy, often MPO-ANCA); and immune complex, namely IgA vasculitis, cryoglobulinaemic vasculitis (hepatitis C) and anti-GBM disease. Constitutional symptoms with raised inflammatory markers are common to all. Pulmonary-renal syndrome (alveolar haemorrhage with rapidly progressive glomerulonephritis) is an emergency. Organ-threatening small-vessel vasculitis is induced with high-dose corticosteroids plus rituximab or cyclophosphamide, with plasma exchange considered in selected severe cases, followed by maintenance (rituximab or azathioprine).",
    advanced:
      "ANCA are not merely markers: PR3- and MPO-ANCA activate cytokine-primed neutrophils, which degranulate and release extracellular traps against the endothelium, producing pauci-immune necrotising inflammation. PR3 and MPO disease differ genetically and in relapse risk, so antibody type predicts behaviour better than the clinical label. Titres track activity imperfectly, so treatment decisions rest on clinical assessment rather than ANCA levels alone.",
  },
  normal: {
    beginner: "Blood vessels are tubes with smooth linings and muscular walls. The immune system patrols them without attacking them.",
    student:
      "Vessel walls have an intima (endothelium), media (smooth muscle and elastic tissue) and adventitia. Neutrophils circulate in a resting state; PR3 and MPO are kept inside their granules. Immune complexes are cleared by the liver and spleen.",
    advanced: "Endothelial cells regulate permeability, coagulation and leucocyte adhesion; disruption of any of these produces leak, thrombosis or infiltration.",
  },
  keyPoints: [
    "Classify by vessel size: large, medium, small.",
    "Multisystem illness with raised inflammatory markers, purpura, haematuria and neuropathy: think vasculitis.",
    "GPA: nose, lungs, kidneys, PR3-ANCA. MPA: kidneys and lungs, MPO-ANCA. EGPA: asthma, eosinophilia, neuropathy.",
    "Always dip the urine: rapidly progressive glomerulonephritis is often silent.",
    "Pulmonary-renal syndrome is an emergency: steroids plus rituximab or cyclophosphamide.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Genetic susceptibility, infection, drugs",
      why: {
        beginner: "Genes and triggers such as infections or some medicines can set off the immune attack.",
        student: "Hepatitis B in PAN, hepatitis C in cryoglobulinaemia, drugs such as propylthiouracil, hydralazine and levamisole-contaminated cocaine in ANCA vasculitis.",
      },
      claims: ["MSK-VAS-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "ANCA, immune complexes or T cells attack vessel walls",
      from: [{ id: "trigger", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Immune cells and antibodies attack the walls of blood vessels.",
        student: "ANCA activate neutrophils (pauci-immune); immune complexes deposit and activate complement; granulomatous T-cell inflammation in large-vessel and granulomatous disease.",
      },
      claims: ["MSK-VAS-010"],
    },
    {
      id: "wall",
      kind: "process",
      label: "Necrotising inflammation of the vessel wall",
      from: [{ id: "immune", verb: "causes", type: "causes" }],
      predict: "If a small artery wall is inflamed and weakened, what three things could happen to the blood inside it?",
      why: {
        beginner: "The vessel wall is damaged and may leak, narrow or block.",
        student: "Fibrinoid necrosis, thrombosis, luminal narrowing, aneurysm formation and rupture.",
      },
      claims: ["MSK-VAS-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Fever, weight loss, night sweats, arthralgia",
      from: [{ id: "immune", verb: "releases cytokines, causing", type: "causes" }],
      why: "Constitutional upset is common to all vasculitides and often precedes organ features.",
      claims: ["MSK-VAS-010"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Palpable purpura, nodules, ulcers, livedo",
      from: [{ id: "wall", verb: "in skin vessels causes", type: "causes" }],
      why: {
        beginner: "Raised purple spots, often on the legs, that do not fade with pressure.",
        student: "Leak from inflamed small vessels gives palpable purpura; medium-vessel disease gives nodules, livedo and ulcers.",
      },
      claims: ["MSK-VAS-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Raised CRP and ESR, ANCA, haematuria with red cell casts",
      from: [{ id: "immune", verb: "is shown by", type: "reveals" }],
      why: "Inflammatory markers rise; PR3- or MPO-ANCA; eosinophilia in EGPA; low complement and cryoglobulins in immune complex disease; active urinary sediment in glomerulonephritis.",
      claims: ["MSK-VAS-010", "MSK-VAS-020"],
    },
    {
      id: "kidney",
      kind: "complication",
      label: "Rapidly progressive glomerulonephritis",
      from: [{ id: "wall", verb: "in glomeruli causes", type: "risk" }],
      why: {
        beginner: "The kidney filters are inflamed and the kidneys can fail within weeks.",
        student: "Crescentic necrotising glomerulonephritis; haematuria, proteinuria, hypertension, rising creatinine; often painless.",
      },
      claims: ["MSK-VAS-010", "MSK-VAS-020"],
    },
    {
      id: "lung",
      kind: "complication",
      label: "Pulmonary haemorrhage, nodules, airway destruction",
      from: [{ id: "wall", verb: "in airway and lung vessels causes", type: "risk" }],
      why: "Diffuse alveolar haemorrhage (haemoptysis, falling haemoglobin, hypoxia), cavitating nodules in GPA, nasal septal perforation and saddle nose, subglottic stenosis.",
      claims: ["MSK-VAS-010"],
    },
    {
      id: "nerve",
      kind: "complication",
      label: "Mononeuritis multiplex and organ infarction",
      from: [{ id: "wall", verb: "occluding vasa nervorum and arteries causes", type: "risk" }],
      why: "Infarction of individual nerves (foot or wrist drop), and of gut, kidney or heart in medium-vessel disease such as PAN.",
      claims: ["MSK-VAS-010"],
    },
  ],
  mindMap: [
    { label: "Large vessel", items: ["Giant cell arteritis", "Takayasu arteritis"] },
    { label: "Medium vessel", items: ["Polyarteritis nodosa", "Kawasaki disease"] },
    { label: "Small vessel: ANCA", items: ["GPA (PR3)", "MPA (MPO)", "EGPA (asthma, eosinophils)"] },
    { label: "Small vessel: immune complex", items: ["IgA vasculitis", "Cryoglobulinaemic vasculitis", "Anti-GBM disease", "Hypocomplementaemic urticarial vasculitis"] },
    { label: "Variable vessel", items: ["Behcet disease"] },
    { label: "Treatment", items: ["Corticosteroids", "Rituximab", "Cyclophosphamide", "Plasma exchange", "Azathioprine maintenance", "Treat infection trigger"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever, weight loss, night sweats, fatigue", node: "systemic", presents: ["fever", "weight-loss", "night-sweats", "fatigue"], claims: ["MSK-VAS-010"] },
      { text: "Joint and muscle aches", node: "systemic", presents: ["joint-pain-swelling-stiffness-acute-and-chronic", "muscle-pain-myalgia"] },
      { text: "Crusting, bloody nasal discharge, sinusitis, hearing loss", node: "lung", presents: ["ear-and-nasal-discharge", "epistaxis-presentation", "hearing-loss"] },
      { text: "Coughing blood and breathlessness", node: "lung", presents: ["haemoptysis", "breathlessness"] },
      { text: "Foot drop or numb patches", node: "nerve", presents: ["altered-sensation-numbness-and-tingling", "limb-weakness"] },
      { text: "Adult-onset asthma and new wheeze (EGPA)", node: "immune", presents: ["wheeze"] },
      { text: "Abdominal pain after eating from mesenteric ischaemia (PAN)", node: "nerve", presents: ["abdominal-pain"] },
    ],
    signs: [
      { text: "Palpable purpura on the legs", node: "skin", presents: ["purpuric-petechial-rash", "skin-rash-acute-and-chronic"] },
      { text: "Hypertension and oedema with renal involvement", node: "kidney", presents: ["high-blood-pressure"] },
      { text: "Saddle nose; red eye from scleritis", node: "lung", presents: ["red-eye"] },
      { text: "Absent or unequal pulses and bruits in large-vessel disease", node: "wall", presents: ["limb-claudication"] },
    ],
    labs: [
      { text: "Raised CRP and ESR, anaemia, raised platelets", node: "labs" },
      { text: "Haematuria and proteinuria, red cell casts, rising creatinine", node: "kidney", presents: ["haematuria", "abnormal-urinalysis", "acute-kidney-injury-presentation"] },
      { text: "PR3- or MPO-ANCA; eosinophilia in EGPA", node: "labs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick and microscopy, urine protein:creatinine ratio, FBC, renal and liver function, CRP and ESR, blood pressure, chest X-ray",
        shows: {
          beginner: "Urine and blood tests look for kidney damage and inflammation; a chest X-ray looks at the lungs.",
          student: "Active sediment, rising creatinine and lung shadows identify organ-threatening disease; infection and malignancy are important mimics.",
        },
        node: "kidney",
        claims: ["MSK-VAS-020"],
      },
      { test: "ANCA (PR3 and MPO), anti-GBM antibodies, ANA, complement, cryoglobulins, hepatitis B and C and HIV serology, blood cultures", shows: "Classifies the vasculitis and excludes infective causes and mimics such as endocarditis.", node: "labs", claims: ["MSK-VAS-020"] },
    ],
    confirmatory: [
      { test: "CT chest and sinuses; nerve conduction studies; angiography (CT, MR or conventional) for medium and large-vessel disease", shows: "Nodules, cavities and haemorrhage; mononeuritis multiplex; aneurysms and stenoses in PAN or Takayasu.", node: "lung", claims: ["MSK-VAS-020"] },
    ],
    definitive: [
      { test: "Tissue biopsy (kidney, skin, nasal mucosa, nerve or temporal artery as appropriate)", shows: "Necrotising vasculitis, granulomas or crescents; immunofluorescence distinguishes pauci-immune, immune complex and anti-GBM disease.", node: "wall", claims: ["MSK-VAS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Pulmonary-renal syndrome or rapidly progressive glomerulonephritis: urgent renal and rheumatology referral; start high-dose corticosteroids (often intravenous) without waiting for biopsy if organs are threatened; supportive care including dialysis or ventilation", claims: ["MSK-VAS-001", "MSK-VAS-020"] },
      { action: "Suspected giant cell arteritis with visual symptoms: immediate high-dose corticosteroids and same-day ophthalmology review", claims: ["MSK-VAS-002", "MSK-VAS-020"] },
    ],
    firstLine: [
      { action: "ANCA-associated vasculitis induction: corticosteroids plus rituximab or cyclophosphamide; plasma exchange considered in selected severe renal disease or alveolar haemorrhage", claims: ["MSK-VAS-020"] },
      { action: "Prophylaxis during immunosuppression: Pneumocystis prophylaxis, bone protection, vaccination, and gastric protection where needed", claims: ["MSK-VAS-020"] },
    ],
    definitive: [
      { action: "Maintenance with rituximab or azathioprine (methotrexate in some cases) and steroid tapering; monitor for relapse, infection and treatment toxicity", claims: ["MSK-VAS-020"] },
      { action: "Treat triggers: antiviral therapy for hepatitis B-associated PAN or hepatitis C-associated cryoglobulinaemia; stop causative drugs", claims: ["MSK-VAS-020"] },
    ],
    escalation: [
      { action: "Refractory or relapsing disease: specialist centre options including alternative immunosuppressants and biologics (for example mepolizumab in EGPA, tocilizumab in giant cell arteritis); kidney transplantation for end-stage renal disease once in remission", claims: ["MSK-VAS-020"] },
    ],
  },
  reasoning: [
    { answer: "Vessel walls carry blood to organs, with an endothelium that the immune system normally leaves alone." },
    { answer: "ANCA-activated neutrophils, immune complexes or granulomatous T cells inflame and necrose the vessel wall." },
    { answer: "Inflamed vessels leak (purpura, haemorrhage), narrow or thrombose (infarction, ischaemia) or form aneurysms." },
    { answer: "Constitutional symptoms plus organ features matched to vessel size: purpura, haematuria, haemoptysis, neuropathy, claudication or headache." },
    { answer: "Infective endocarditis, sepsis, malignancy, cholesterol emboli, SLE, drug reactions, and other causes of pulmonary-renal syndrome such as anti-GBM disease." },
    { answer: "Haemoptysis with hypoxia, rising creatinine, visual loss in giant cell arteritis, mesenteric ischaemia, and new neurological deficit." },
    { answer: "Induce remission quickly to save organs, then maintain with less toxic drugs, while preventing infection and treating triggers." },
    { answer: "Vessel size, ANCA type, organ severity, infection triggers and relapse history determine intensity and choice of drugs." },
  ],
  twist: {
    change: "Two days after admission his haemoglobin falls, he becomes breathless and hypoxic, and a CT chest shows diffuse ground-glass shadowing.",
    consequence: "This is diffuse alveolar haemorrhage completing a pulmonary-renal syndrome. He needs critical care involvement, respiratory support, intravenous corticosteroids with rituximab or cyclophosphamide, and consideration of plasma exchange, after excluding infection.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how ANCA cause damage in small-vessel vasculitis.",
      prompt: "What do ANCA do to neutrophils?",
      keyPoints: ["Cytokines prime neutrophils so PR3 or MPO move to the surface", "ANCA bind these antigens", "Neutrophils activate, degranulate and release extracellular traps", "Endothelial necrosis with few immune deposits (pauci-immune)"],
      model: "Infection or inflammation primes neutrophils, moving PR3 and MPO to their surface. ANCA bind these antigens and fully activate the neutrophils next to the endothelium, which release enzymes, oxygen radicals and extracellular traps that necrose the vessel wall. Because the damage is cell-mediated, biopsies show few immune deposits.",
      rule: "ANCA arm neutrophils against vessel walls.",
    },
    q2: {
      kind: "recognition",
      stem: "A 40-year-old woman with adult-onset asthma and nasal polyps develops a foot drop and palpable purpura. Her eosinophil count is very high.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Late-onset asthma", "Marked eosinophilia", "Mononeuritis multiplex", "Eosinophilic granulomatosis with polyangiitis"],
      model: "Eosinophilic granulomatosis with polyangiitis (formerly Churg-Strauss syndrome): asthma, eosinophilia and vasculitis with neuropathy. ANCA, often MPO, is positive in a minority.",
      answerLabel: "EGPA",
      rule: "Asthma plus eosinophils plus neuropathy: EGPA.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 60-year-old man has haematuria, rising creatinine and lung haemorrhage. He has no upper airway disease. MPO-ANCA is positive.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Microscopic polyangiitis", why: "Correct. Kidney and lung involvement without granulomatous upper airway disease, usually MPO-ANCA." },
        { text: "Granulomatosis with polyangiitis", why: "Usually PR3-ANCA with upper airway and granulomatous lung disease.", errorType: "discrimination" },
        { text: "Polyarteritis nodosa", why: "Medium-vessel disease that spares glomeruli and is ANCA negative.", errorType: "knowledge" },
        { text: "IgA vasculitis", why: "IgA immune complex disease, not ANCA-associated.", errorType: "discrimination" },
        { text: "Giant cell arteritis", why: "Large-vessel disease of older adults with headache.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "MPA and GPA overlap, but MPO-ANCA with no granulomatous upper airway disease points to MPA. Anti-GBM disease should be excluded in every pulmonary-renal presentation.",
      rule: "No nose, MPO, kidney and lung: MPA.",
    },
    q4: {
      kind: "management",
      stem: "A woman with PR3-ANCA vasculitis has rapidly rising creatinine and active urinary sediment. Biopsy is planned for tomorrow.",
      lead: "What is the most appropriate immediate step?",
      options: [
        { text: "Start high-dose corticosteroids now and plan rituximab or cyclophosphamide induction", why: "Correct. Organ-threatening disease is treated without delay; biopsy can follow." },
        { text: "Wait for biopsy before any treatment", why: "Delay risks irreversible kidney loss.", errorType: "sequencing" },
        { text: "Oral NSAIDs for joint pain", why: "Nephrotoxic and do not treat the vasculitis.", errorType: "knowledge" },
        { text: "Azathioprine alone", why: "A maintenance drug, not adequate for induction.", errorType: "sequencing" },
        { text: "Broad-spectrum antibiotics alone", why: "Infection should be excluded, but antibiotics do not treat vasculitis.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Induction combines corticosteroids with rituximab or cyclophosphamide; azathioprine or rituximab is used later to maintain remission.",
      rule: "Organ threat: treat first, biopsy alongside.",
    },
    q5: {
      kind: "investigation",
      stem: "A man has weight loss, testicular pain, foot drop, new hypertension and postprandial abdominal pain. ANCA is negative and urine microscopy is bland.",
      lead: "Which investigation is most useful?",
      options: [
        { text: "Mesenteric and renal angiography, plus hepatitis B serology", why: "Correct. Polyarteritis nodosa shows microaneurysms and stenoses of medium arteries and can be associated with hepatitis B." },
        { text: "Temporal artery biopsy", why: "For giant cell arteritis.", errorType: "discrimination" },
        { text: "Anti-GBM antibodies", why: "Pulmonary-renal disease with glomerulonephritis, not present here.", errorType: "reading" },
        { text: "Skin prick testing", why: "For allergy.", errorType: "knowledge" },
        { text: "Repeat ANCA in six months", why: "PAN is ANCA negative; delay risks organ infarction.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "PAN affects medium arteries, sparing glomeruli; angiography shows aneurysms, and hepatitis B must be sought because antiviral therapy changes treatment.",
      rule: "Medium vessel, ANCA negative, bland urine: angiogram for PAN.",
    },
  },
  levels: {
    "Genetic susceptibility, infection, drugs": { beginner: "Genes, infections, some medicines" },
    "ANCA, immune complexes or T cells attack vessel walls": { beginner: "The immune system attacks blood vessels" },
    "Necrotising inflammation of the vessel wall": { beginner: "Vessel walls are damaged" },
    "Fever, weight loss, night sweats, arthralgia": { beginner: "Feeling unwell, fever, weight loss" },
    "Palpable purpura, nodules, ulcers, livedo": { beginner: "Purple spots on the skin" },
    "Raised CRP and ESR, ANCA, haematuria with red cell casts": { beginner: "Blood and urine tests show inflammation" },
    "Rapidly progressive glomerulonephritis": { beginner: "Kidneys fail quickly" },
    "Pulmonary haemorrhage, nodules, airway destruction": { beginner: "Bleeding and damage in the lungs and nose" },
    "Mononeuritis multiplex and organ infarction": { beginner: "Nerves and organs lose their blood supply" },
  },
  enquiry: {
    opening: "Before effective immunosuppression, most people with generalised granulomatosis with polyangiitis died within a year. Now most reach remission, but relapse is common.",
    questions: [
      {
        question: "Should ANCA type (PR3 or MPO) replace the clinical labels GPA and MPA?",
        status: "debated",
        answer: {
          beginner: "Doctors are arguing about whether the type of antibody tells us more than the name of the disease.",
          student: "PR3 and MPO disease have different genetic associations and PR3 disease relapses more often; some argue classification by antibody predicts outcome better than the clinical syndrome.",
          advanced: "Genome-wide studies separate PR3 and MPO disease more cleanly than GPA and MPA, but clinical labels still capture granulomatous features and guide organ assessment, so most current classification uses both.",
        },
        discriminate: "Trials stratified by ANCA type rather than clinical label would show whether treatment response and relapse differ more by antibody.",
        limits: "ANCA-negative disease does not fit an antibody-based scheme, and trial populations are small.",
        claims: ["MSK-VAS-010"],
      },
    ],
  },
  sources: [S.cksGCA, S.ng148, S.ukGuidance, S.textbook],
  claims: [
    { id: "MSK-VAS-010", text: "Classification of vasculitis by vessel size (giant cell and Takayasu arteritis; polyarteritis nodosa and Kawasaki disease; ANCA-associated GPA, MPA and EGPA; immune complex IgA vasculitis, cryoglobulinaemic vasculitis and anti-GBM disease; Behcet disease); ANCA-mediated neutrophil activation and pauci-immune necrosis; clinical features by organ (purpura, glomerulonephritis, alveolar haemorrhage, airway disease, mononeuritis multiplex, infarction); infective and drug triggers; PR3 versus MPO genetics and relapse. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "MSK-VAS-001", text: "Detect AKI by a creatinine rise of 26 micromol/L or more within 48 hours, a 50% or more rise known or presumed within 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours in adults (8 hours in children; children also a 25% fall in eGFR in 7 days); monitor creatinine, typically daily in hospital. Urine dipstick for blood, protein, leucocytes, nitrites and glucose as soon as AKI is suspected; think of nephritis if haematuria and proteinuria without infection or catheter trauma. Ultrasound not routinely when the cause is identified; within 6 hours if pyonephrosis suspected; within 24 hours if no cause found or at risk of obstruction. Refer upper tract obstruction to urology (immediately for pyonephrosis, obstructed solitary kidney, bilateral obstruction or complications); nephrostomy or stenting within 12 hours. Do not routinely offer loop diuretics (consider for fluid overload awaiting RRT or during recovery); do not offer low-dose dopamine. Refer immediately for RRT if hyperkalaemia, metabolic acidosis, uraemic complications, fluid overload or pulmonary oedema do not respond to medical management; discuss with nephrology within 24 hours for possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma, no clear cause, inadequate response, complications, stage 3 AKI, a transplant, or CKD stage 4 or 5.", source: "nice-ng148", locator: "Recommendations 1.3.1, 1.3.2, 1.4.2 to 1.4.6, 1.5.1 to 1.5.5, 1.5.8, 1.5.11, 1.5.15", review: "unreviewed" },
    { id: "MSK-VAS-002", text: "Giant cell arteritis is a granulomatous vasculitis of medium and large arteries, usually over 50; cranial disease involves extracranial carotid branches and large-vessel disease the aorta and its branches. Complications: vision loss, aortic aneurysm, dissection and stenosis, stroke. Suspect at 50 or over with new headache, temporal artery abnormalities, visual disturbance, scalp tenderness, jaw or tongue claudication, systemic features, PMR features or large-vessel signs. New vision loss or diplopia: same-day ophthalmology (the specialist may advise a one-off high-dose steroid in primary care). Without visual involvement: urgent specialist discussion and fast-track referral, and start oral prednisolone 40 to 60 mg daily if strongly suspected; FBC, ESR and CRP before or straight after starting, without delaying referral. Specialist follow-up, tapering once in remission, monitoring for relapse and steroid adverse effects; reconsider the diagnosis if no rapid response.", source: "nice-cks-giant-cell-arteritis", locator: "CKS Giant cell arteritis: Summary", review: "unreviewed" },
    { id: "MSK-VAS-020", text: "Urinalysis and microscopy, renal function, inflammatory markers and chest imaging; ANCA, anti-GBM, ANA, complement, cryoglobulins, viral serology and blood cultures; CT, nerve conduction and angiography; tissue biopsy with immunofluorescence; urgent referral and high-dose corticosteroids without waiting for biopsy in organ-threatening disease; immediate steroids for giant cell arteritis with visual symptoms; induction with rituximab or cyclophosphamide and selective plasma exchange; Pneumocystis prophylaxis and bone protection; maintenance with rituximab or azathioprine; antiviral treatment of hepatitis-associated disease; specialist biologics for refractory disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
