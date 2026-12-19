import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Peripheral oedema and ankle swelling (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 */
export const peripheralOedemaAndAnkleSwelling: TopicPage = {
  slug: "peripheral-oedema-and-ankle-swelling",
  vignette: {
    text:
      "A 68-year-old man has noticed both ankles swelling over six weeks, worse by the evening. His socks leave deep marks. He gets breathless walking up one flight of stairs and now sleeps on three pillows. He had a heart attack four years ago. Pressing on his shins leaves a dent that slowly fills in, and his neck veins are visible to the jaw line when he sits at 45 degrees.",
    question: "Why are his ankles swelling, and which tests come first?",
    reveal:
      "Swelling on both sides that pits, with breathlessness lying flat and a raised jugular venous pressure (JVP), points to heart failure. A weak heart raises the pressure in the veins and capillaries, and the kidneys hold on to salt and water, so fluid is pushed out into the tissues. Check a urine dipstick, kidney and liver function, albumin, thyroid function, an ECG and N-terminal pro-B-type natriuretic peptide (NT-proBNP), then an echocardiogram; a loop diuretic relieves the fluid while the cause is treated.",
  },
  summary: {
    beginner:
      "Ankle swelling is extra fluid in the tissues. It gathers at the ankles because of gravity. It happens when the pressure in the small blood vessels is too high (a weak heart, vein problems, some medicines), when the blood is short of protein (kidney or liver disease), when the drainage channels are blocked, or when the vessels leak. Both legs swollen usually means a whole-body cause; one leg means a local cause such as a clot.",
    student:
      "Oedema follows the Starling balance: raised capillary hydrostatic pressure (heart failure, venous insufficiency, sodium retention in kidney disease, dihydropyridine calcium-channel blockers, pregnancy), low plasma oncotic pressure (nephrotic syndrome, cirrhosis, malnutrition, protein-losing enteropathy), raised capillary permeability (inflammation, sepsis) and lymphatic failure (lymphoedema, non-pitting). Hypothyroid myxoedema is also non-pitting. Bilateral swelling suggests a systemic cause; unilateral suggests deep vein thrombosis (DVT), cellulitis or local obstruction. First tests: urine dipstick for protein, U&E, LFT and albumin, TFT, FBC, ECG and NT-proBNP; echocardiogram if heart failure is suspected.",
    advanced:
      "Interstitial fluid can rise considerably before oedema is visible, because tissue compliance and lymph flow increase first. In nephrotic syndrome both 'underfill' (low oncotic pressure) and 'overfill' (primary renal sodium retention) mechanisms contribute, and their relative weight varies between patients.",
  },
  normal: {
    beginner: "Fluid leaks out of tiny blood vessels into the tissues all the time and is drained back by the lymph channels.",
    student:
      "Filtration depends on capillary hydrostatic pressure opposed by plasma oncotic pressure (mainly albumin). Most filtered fluid returns via lymphatics. The calf muscle pump and venous valves keep leg venous pressure low on walking.",
    advanced: "The revised Starling principle emphasises the glycocalyx and the subglycocalyx oncotic gradient; most capillaries filter continuously, with lymph doing most of the return.",
  },
  keyPoints: [
    "Bilateral pitting oedema: think heart, kidney, liver, drugs (amlodipine), venous disease.",
    "Unilateral swelling: exclude DVT and cellulitis.",
    "Non-pitting: lymphoedema or hypothyroid myxoedema.",
    "First tests: urine dipstick, U&E, LFT and albumin, TFT, ECG, NT-proBNP.",
    "Check arterial supply (pulses, ABPI) before compression bandaging.",
  ],
  mechanism: [
    {
      id: "starling",
      kind: "trigger",
      label: "Filtration balanced by oncotic pressure and lymph drainage",
      why: {
        beginner: "Fluid seeping out of tiny vessels is matched by fluid drained back.",
        student: "Capillary hydrostatic pressure pushes fluid out; plasma albumin holds it in; lymphatics return the excess.",
      },
      claims: ["CVP-POE-010"],
    },
    {
      id: "hydro",
      kind: "process",
      label: "Raised capillary pressure: heart failure, veins, salt retention, drugs",
      from: [{ id: "starling", verb: "is tipped by", type: "causes" }],
      predict: "Amlodipine causes ankle oedema, but furosemide often does not remove it. Which side of the capillary is the drug acting on?",
      why: {
        beginner: "The pressure inside the small vessels rises, so more fluid is pushed out.",
        student: "Right-sided or congestive heart failure, chronic venous insufficiency, renal sodium retention, pregnancy, and arteriolar dilatation by dihydropyridine calcium-channel blockers (pre-capillary dilatation raises capillary pressure without fluid overload).",
      },
      claims: ["CVP-POE-010"],
    },
    {
      id: "oncotic",
      kind: "process",
      label: "Low albumin: nephrotic syndrome, liver disease, malnutrition",
      from: [{ id: "starling", verb: "is tipped by", type: "causes" }],
      why: {
        beginner: "The blood is short of the protein that holds water in, so fluid escapes.",
        student: "Urinary protein loss (nephrotic syndrome), reduced synthesis (cirrhosis), malnutrition or protein-losing enteropathy lower plasma oncotic pressure.",
      },
      claims: ["CVP-POE-010"],
    },
    {
      id: "lymph",
      kind: "process",
      label: "Blocked lymph drainage: lymphoedema",
      from: [{ id: "starling", verb: "fails when drainage is blocked in", type: "causes" }],
      why: {
        beginner: "The drainage channels are damaged or blocked, so protein-rich fluid builds up.",
        student: "Primary (congenital) or secondary to surgery, radiotherapy, malignancy, recurrent cellulitis or filariasis; protein-rich fluid causes fibrosis and non-pitting swelling.",
      },
      claims: ["CVP-POE-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Leaky capillaries: inflammation and sepsis",
      from: [{ id: "starling", verb: "is overwhelmed by", type: "causes" }],
      why: {
        beginner: "Inflamed vessels let fluid and protein leak out.",
        student: "Inflammatory mediators increase permeability (cellulitis, burns, sepsis, angioedema).",
      },
      claims: ["CVP-POE-010"],
    },
    {
      id: "pitting",
      kind: "sign",
      label: "Pitting, distribution and JVP point to the cause",
      from: [
        { id: "hydro", verb: "gives pitting with a raised JVP in heart failure", type: "reveals" },
        { id: "oncotic", verb: "gives pitting with a normal JVP and periorbital swelling in", type: "reveals" },
        { id: "lymph", verb: "gives non-pitting swelling in", type: "reveals" },
      ],
      why: {
        beginner: "Whether a finger leaves a dent, whether one or both legs swell, and the neck veins all give clues.",
        student: "Pitting with raised JVP and crackles: heart failure. Pitting with normal JVP and facial swelling: low albumin. Non-pitting with thickened skin and squared toes (Stemmer sign): lymphoedema. Unilateral: local cause.",
      },
      claims: ["CVP-POE-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Urine protein, albumin and NT-proBNP separate the causes",
      from: [
        { id: "oncotic", verb: "is shown by", type: "reveals" },
        { id: "hydro", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Simple urine and blood tests show whether the kidneys, liver or heart is the cause.",
        student: "Heavy proteinuria with low albumin: nephrotic syndrome. Low albumin with abnormal LFTs: liver disease. Raised NT-proBNP: heart failure, confirmed by echocardiography.",
      },
      claims: ["CVP-POE-010", "CVP-POE-020"],
    },
    {
      id: "skin",
      kind: "complication",
      label: "Skin breakdown, cellulitis and leg ulcers",
      from: [{ id: "pitting", verb: "if chronic leads to", type: "risk" }],
      why: {
        beginner: "Stretched, swollen skin breaks down and gets infected.",
        student: "Chronic oedema causes venous eczema, lipodermatosclerosis, ulceration and recurrent cellulitis, which further damages lymphatics.",
      },
      claims: ["CVP-POE-010"],
    },
    {
      id: "pulm",
      kind: "complication",
      label: "Pulmonary oedema",
      from: [{ id: "hydro", verb: "in left heart failure also causes", type: "risk" }],
      why: {
        beginner: "The same fluid can build up in the lungs and make breathing hard.",
        student: "Raised pulmonary capillary pressure causes orthopnoea, paroxysmal nocturnal dyspnoea and acute pulmonary oedema.",
      },
      claims: ["CVP-POE-010"],
    },
  ],
  mindMap: [
    { label: "Raised capillary pressure", items: ["Heart failure", "Chronic venous insufficiency", "Kidney disease (salt retention)", "Pregnancy", "Dihydropyridine CCBs", "NSAIDs, steroids, pioglitazone"] },
    { label: "Low albumin", items: ["Nephrotic syndrome", "Cirrhosis", "Malnutrition", "Protein-losing enteropathy"] },
    { label: "Lymphatic and other", items: ["Lymphoedema", "Hypothyroid myxoedema", "Immobility and dependency"] },
    { label: "Unilateral", items: ["DVT", "Cellulitis", "Ruptured Baker cyst", "Pelvic mass compressing veins"] },
    { label: "Red flags", items: ["Breathlessness or orthopnoea", "Unilateral swelling", "Heavy proteinuria", "Jaundice or ascites", "Facial swelling"] },
    { label: "Key tests", items: ["Urine dipstick and ACR/PCR", "U&E, LFT, albumin", "TFT", "ECG, NT-proBNP", "Echocardiogram"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness, orthopnoea, paroxysmal nocturnal dyspnoea", node: "pulm", presents: ["breathlessness"] },
      { text: "Frothy urine, facial or periorbital swelling", node: "oncotic", presents: ["facial-periorbital-swelling", "abnormal-urinalysis"] },
      { text: "Abdominal swelling, jaundice, alcohol history", node: "oncotic", presents: ["abdominal-distension", "jaundice"] },
      { text: "Recent new medicine (amlodipine, NSAID, steroid)", node: "hydro" },
      { text: "One leg swollen and painful", node: "leak", presents: ["swollen-limb-s"] },
    ],
    signs: [
      { text: "Pitting oedema to ankles, shins or sacrum (bed-bound patients)", node: "pitting", claims: ["CVP-POE-010"] },
      { text: "Raised JVP, basal crackles, third heart sound", node: "hydro" },
      { text: "Varicose veins, haemosiderin staining, venous eczema", node: "hydro", presents: ["skin-ulcer-s"] },
      { text: "Non-pitting swelling with thickened skin", node: "lymph" },
      { text: "Leukonychia, spider naevi, ascites", node: "oncotic", presents: ["nail-abnormalities"] },
    ],
    labs: [
      { text: "Heavy proteinuria and low albumin: nephrotic syndrome", node: "tests", claims: ["CVP-POE-020"] },
      { text: "Raised NT-proBNP: heart failure likely", node: "tests", claims: ["CVP-POE-020"] },
      { text: "Raised TSH", node: "lymph" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick, with albumin-to-creatinine or protein-to-creatinine ratio if positive",
        shows: {
          beginner: "Protein in the urine points to the kidneys.",
          student: "Heavy proteinuria suggests nephrotic syndrome; blood and protein suggest glomerulonephritis.",
        },
        node: "tests",
        claims: ["CVP-POE-020"],
      },
      { test: "U&E, LFT, albumin, TFT, FBC, glucose", shows: "Kidney disease, liver disease, low albumin, hypothyroidism, anaemia.", node: "oncotic", claims: ["CVP-POE-020"] },
      { test: "ECG and NT-proBNP", shows: "Previous infarction, AF, ventricular hypertrophy; a raised NT-proBNP makes heart failure likely and needs echocardiography.", node: "hydro", claims: ["CVP-POE-001", "CVP-POE-020"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiogram", shows: "Ventricular function, valve disease and pulmonary pressure.", node: "hydro", claims: ["CVP-POE-002", "CVP-POE-020"] },
      { test: "Leg vein duplex ultrasound if unilateral or venous disease suspected; ABPI before compression", shows: "DVT, venous reflux; arterial disease that makes compression unsafe.", node: "hydro", claims: ["CVP-POE-006", "CVP-POE-020"] },
    ],
    definitive: [
      { test: "Cause-specific tests: renal biopsy (nephrotic syndrome), liver ultrasound and liver screen, pelvic imaging if a mass is suspected", shows: "The underlying disease.", node: "oncotic", claims: ["CVP-POE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Breathless, hypoxic or with signs of pulmonary oedema: sit up, oxygen if hypoxic, IV loop diuretic and senior review", claims: ["CVP-POE-020"] },
      { action: "Unilateral swelling: assess for DVT (Wells score) or cellulitis on the same day", claims: ["CVP-POE-004", "CVP-POE-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: heart failure, nephrotic syndrome, liver disease, hypothyroidism", claims: ["CVP-POE-020"] },
      { action: "Review medicines: stop or switch a dihydropyridine calcium-channel blocker, NSAID or other culprit", claims: ["CVP-POE-020"] },
      { action: "Fluid overload: loop diuretic with daily weights and U&E monitoring", claims: ["CVP-POE-003", "CVP-POE-020"] },
      { action: "Leg elevation, skin care and activity", claims: ["CVP-POE-020"] },
    ],
    definitive: [
      { action: "Venous insufficiency: compression hosiery once arterial disease is excluded; vascular referral for venous intervention where appropriate", claims: ["CVP-POE-005", "CVP-POE-020"] },
      { action: "Lymphoedema: specialist lymphoedema service (compression, massage, skin care)", claims: ["CVP-POE-020"] },
    ],
    escalation: [
      { action: "Heavy proteinuria or falling kidney function: urgent renal referral; suspected heart failure with raised NT-proBNP: echocardiography and specialist assessment within the timeframe set by the level", claims: ["CVP-POE-001", "CVP-POE-020"] },
    ],
  },
  reasoning: [
    { answer: "Capillary filtration is balanced by plasma oncotic pressure and lymphatic return." },
    { answer: "Capillary pressure rises, albumin falls, capillaries leak or lymph drainage fails." },
    { answer: "Fluid collects in dependent tissue; skin breaks down; in heart failure the lungs fill too." },
    { answer: "Swelling worse by evening, tight shoes, pitting or non-pitting, one or both legs, with clues to the organ involved." },
    { answer: "Most likely: venous insufficiency, drugs, heart failure, immobility. Most dangerous: DVT, heart failure with pulmonary oedema, nephrotic syndrome, decompensated cirrhosis." },
    { answer: "Breathlessness, unilateral swelling, heavy proteinuria, jaundice or a pelvic mass." },
    { answer: "Find the organ from history, examination, urine and NT-proBNP; treat the cause; diurese only true overload." },
    { answer: "Unilateral swelling switches to the DVT pathway; drug-induced oedema needs the drug changed, not a diuretic." },
  ],
  twist: {
    change: "Instead, a 70-year-old woman developed ankle swelling three weeks after starting amlodipine. Her JVP, urine dipstick, albumin and NT-proBNP are normal.",
    consequence: "This is drug-induced oedema from pre-capillary arteriolar dilatation, not fluid overload. A diuretic is ineffective and risks dehydration; reduce or switch the calcium-channel blocker.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why nephrotic syndrome causes oedema of the ankles and around the eyes.",
      prompt: "Which Starling force has changed?",
      keyPoints: ["Damaged glomeruli leak albumin", "Plasma albumin falls", "Oncotic pressure falls", "More fluid stays in the interstitium", "Gravity and loose tissue decide where it collects; renal sodium retention adds to it"],
      model: "Damaged glomeruli lose albumin in the urine, so plasma oncotic pressure falls and less fluid is drawn back into capillaries. Fluid gathers in dependent tissues (ankles by day) and loose tissues (around the eyes after lying down). Primary renal sodium retention adds to the oedema.",
      rule: "Low albumin, low oncotic pressure, oedema.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with bilateral ankle oedema now has orthopnoea, a raised JVP and bibasal crackles. Oxygen saturation is 88% on air.",
      prompt: "What is the dangerous cause and what do you do first?",
      keyPoints: ["Heart failure", "Pulmonary oedema", "Sit up, oxygen", "IV loop diuretic", "Senior review"],
      model: "Decompensated heart failure with pulmonary oedema. Sit him up, give oxygen, give an IV loop diuretic, get an ECG and senior review, and look for a trigger such as ischaemia or arrhythmia.",
      answerLabel: "Pulmonary oedema",
      rule: "Swollen legs plus wet lungs: heart failure.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 35-year-old has puffy eyes in the morning and ankle swelling. Urine dipstick: protein 4+, no blood. JVP normal.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Nephrotic syndrome", why: "Correct. Heavy proteinuria with periorbital and ankle oedema and a normal JVP." },
        { text: "Congestive heart failure", why: "Would raise the JVP and not cause heavy proteinuria.", errorType: "discrimination" },
        { text: "Hypothyroidism", why: "Non-pitting myxoedema without proteinuria.", errorType: "discrimination" },
        { text: "Deep vein thrombosis", why: "Usually unilateral and not linked to proteinuria.", errorType: "reading" },
        { text: "Venous insufficiency", why: "Does not cause proteinuria or facial swelling.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Heavy proteinuria, low albumin and oedema: nephrotic syndrome. Confirm with a protein-to-creatinine ratio and serum albumin, and refer to renal.",
      rule: "Puffy eyes plus protein in urine: nephrotic.",
    },
    q4: {
      kind: "investigation",
      stem: "A 72-year-old has bilateral pitting ankle oedema and exertional breathlessness. Urine dipstick is negative.",
      lead: "Which blood test best decides whether she needs an echocardiogram?",
      options: [
        { text: "NT-proBNP", why: "Correct. A raised level makes heart failure likely and prompts echocardiography." },
        { text: "Troponin", why: "Marks myocardial injury, not chronic heart failure.", errorType: "knowledge" },
        { text: "D-dimer", why: "For suspected venous thromboembolism; oedema is bilateral and chronic.", errorType: "application" },
        { text: "CRP", why: "Non-specific.", errorType: "guessing" },
        { text: "Creatine kinase", why: "Muscle injury, not heart failure.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "In suspected chronic heart failure, NT-proBNP decides who needs echocardiography and how urgently.",
      rule: "Suspected heart failure: NT-proBNP, then echo.",
    },
    q5: {
      kind: "management",
      stem: "A woman with venous eczema and bilateral ankle oedema is to start compression stockings. Foot pulses are hard to feel.",
      lead: "What should be done first?",
      options: [
        { text: "Measure the ankle-brachial pressure index (ABPI)", why: "Correct. Compression can cause ischaemia if arterial disease is present." },
        { text: "Start furosemide", why: "Venous oedema is not fluid overload.", errorType: "mechanism" },
        { text: "Apply the highest-class stockings", why: "Unsafe before arterial disease is excluded.", errorType: "sequencing" },
        { text: "Prescribe flucloxacillin", why: "No infection described.", errorType: "reading" },
        { text: "Refer for venous stripping immediately", why: "Assessment comes first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Always check arterial supply with ABPI before compression; significant arterial disease is a contraindication.",
      rule: "ABPI before compression.",
      safetyCritical: true,
    },
  },
  levels: {
    "Filtration balanced by oncotic pressure and lymph drainage": { beginner: "Fluid out is matched by fluid back" },
    "Raised capillary pressure: heart failure, veins, salt retention, drugs": { beginner: "Pressure in small vessels is too high" },
    "Low albumin: nephrotic syndrome, liver disease, malnutrition": { beginner: "Too little protein in the blood" },
    "Blocked lymph drainage: lymphoedema": { beginner: "Drainage channels are blocked" },
    "Leaky capillaries: inflammation and sepsis": { beginner: "Inflamed vessels leak" },
    "Pitting, distribution and JVP point to the cause": { beginner: "The kind of swelling gives clues" },
    "Urine protein, albumin and NT-proBNP separate the causes": { beginner: "Urine and blood tests find the organ" },
    "Skin breakdown, cellulitis and leg ulcers": { beginner: "Skin can break down" },
    "Pulmonary oedema": { beginner: "Fluid on the lungs" },
  },
  enquiry: {
    opening: "Giving albumin to someone with a low albumin seems logical, yet it rarely clears their oedema for long.",
    questions: [
      {
        question: "Why does correcting the albumin number not reliably correct the swelling?",
        status: "debated",
        answer: {
          beginner: "The swelling has several causes at once, and the body keeps losing or failing to make the protein.",
          student: "In nephrotic syndrome and cirrhosis the kidneys also retain sodium, and infused albumin is lost again in urine or redistributed, so the effect is short-lived.",
          advanced: "The revised Starling principle suggests interstitial and glycocalyx oncotic gradients matter more than plasma albumin alone, and the balance of underfill and overfill varies between patients. When albumin infusion helps is debated outside specific settings such as large-volume paracentesis.",
        },
        discriminate: "Measuring plasma volume and renal sodium handling in each patient would show whether underfill or overfill dominates.",
        limits: "Plasma volume is hard to measure at the bedside, and many studies are small.",
        claims: ["CVP-POE-010"],
      },
    ],
  },
  sources: [S.cg147, S.cg168, S.ng158, S.ng106, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-POE-010", text: "Starling forces and lymphatic return, including the revised Starling principle; causes of raised capillary pressure, low oncotic pressure, increased permeability and lymphatic failure; pre-capillary dilatation by dihydropyridine calcium-channel blockers; pitting versus non-pitting oedema and Stemmer sign; underfill and overfill in nephrotic syndrome; skin complications of chronic oedema; pulmonary oedema in left heart failure. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-POE-001", text: "Measure NT-proBNP in suspected heart failure; above 2,000 ng/L refer urgently for specialist assessment and echo within 2 weeks; 400 to 2,000 within 6 weeks; under 400 in an untreated person makes heart failure less likely; obesity, African or African-Caribbean background and heart failure medicines can reduce levels; other conditions can raise them.", source: "nice-ng106", locator: "Recommendations 1.2.2 to 1.2.7", review: "unreviewed" },
    { id: "CVP-POE-002", text: "Transthoracic echocardiography to assess valves, systolic and diastolic function and shunts; alternative imaging if images poor; ECG and consider chest X-ray, renal, thyroid, liver, lipids, HbA1c, FBC, urinalysis, peak flow or spirometry.", source: "nice-ng106", locator: "Recommendations 1.2.8, 1.2.11 and 1.2.12", review: "unreviewed" },
    { id: "CVP-POE-003", text: "Diuretics for congestion, titrated to lowest dose; annual influenza and one-off pneumococcal vaccination; personalised exercise-based cardiac rehabilitation; ICD and CRT per TA314; consider transplant referral for severe refractory symptoms.", source: "nice-ng106", locator: "Recommendations 1.9.1, 1.9.7, 1.9.8, 1.10.2, 1.10.3, 1.11.1", review: "unreviewed" },
    { id: "CVP-POE-004", text: "Two-level Wells score (DVT likely at 2 points or more); proximal leg vein ultrasound within 4 hours when likely, or D-dimer with interim anticoagulation and a scan within 24 hours; repeat scan at 6 to 8 days after a negative scan with a raised D-dimer; D-dimer first when unlikely; baseline bloods; no further cancer tests without symptoms or signs; apixaban or rivaroxaban first, else LMWH then dabigatran or edoxaban, or LMWH with a vitamin K antagonist; at least 3 months, longer considered if unprovoked; catheter-directed thrombolysis for selected iliofemoral DVT under 14 days; vena cava filter if anticoagulation is contraindicated.", source: "nice-ng158", locator: "Recommendations 1.1.1 to 1.9.5 (diagnosis, treatment, duration, thrombolysis, filters)", review: "unreviewed" },
    { id: "CVP-POE-005", text: "NICE CG168: refer bleeding varicose veins to a vascular service immediately; refer symptomatic primary or recurrent varicose veins, skin changes of chronic venous insufficiency, superficial vein thrombosis with suspected incompetence, and active (not healed within 2 weeks) or healed venous leg ulcers. Duplex ultrasound to confirm varicose veins and truncal reflux and plan treatment. Truncal reflux: endothermal ablation first, ultrasound-guided foam sclerotherapy if unsuitable, then surgery; compression after intervention for no more than 7 days; no compression hosiery to treat varicose veins unless intervention is unsuitable; no intervention in pregnancy except in exceptional circumstances.", source: "nice-cg168", locator: "Recommendations 1.1.1, 1.2.1, 1.2.2, 1.3.1 to 1.3.4, 1.4.2, 1.4.3", review: "unreviewed" },
    { id: "CVP-POE-006", text: "CG147: assess for PAD with symptoms, diabetes, non-healing leg or foot wounds, unexplained leg pain or before compression hosiery; examine pulses and measure ABPI with a hand-held Doppler (highest ankle over highest arm pressure); in diabetes a normal or raised ABPI does not exclude PAD. Secondary prevention per NICE guidance; clopidogrel is an option, rivaroxaban plus aspirin for symptomatic PAD at high risk. Duplex ultrasound first when revascularisation is considered, then contrast MR angiography, or CT angiography if MRA is unsuitable. Offer supervised exercise to all with claudication (consider 2 hours a week for 3 months, to maximal pain). Angioplasty only after risk factor advice and failed supervised exercise; no primary stent except complete aorto-iliac occlusion; bypass if angioplasty fails or is unsuitable. Consider naftidrofuryl if exercise fails and revascularisation is declined; review at 3 to 6 months. Critical limb ischaemia: vascular MDT assessment, angioplasty or bypass, paracetamol and opioids for pain, no major amputation until revascularisation options are considered.", source: "nice-cg147", locator: "Recommendations 1.2.1 to 1.2.4, 1.3.1 to 1.3.5, 1.4.1 to 1.4.3, 1.5.1 to 1.5.10, 1.6.1 to 1.6.11", review: "unreviewed" },
    { id: "CVP-POE-020", text: "Urine dipstick and quantified proteinuria; U&E, LFT, albumin, TFT, FBC; ECG and NT-proBNP with echocardiography if raised; duplex ultrasound and ABPI before compression; cause-specific tests; immediate management of pulmonary oedema; same-day assessment of unilateral swelling; treating the cause; stopping culprit drugs; loop diuretic for overload with monitoring; elevation and skin care; compression for venous disease after arterial assessment; lymphoedema services; renal and heart failure referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
