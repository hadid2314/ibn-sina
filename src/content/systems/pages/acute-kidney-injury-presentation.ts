import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute kidney injury as a presentation: the approach to a rising creatinine or falling urine output. Teaching draft, not clinically reviewed.
 * The condition itself has its own page. Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const acuteKidneyInjuryPresentation: TopicPage = {
  slug: "acute-kidney-injury-presentation",
  vignette: {
    text:
      "A 78-year-old woman on ramipril, furosemide and ibuprofen for knee pain has had three days of diarrhoea and vomiting. She is drowsy and dry, with a blood pressure of 94/58 mmHg and a heart rate of 108. Her creatinine is 312 µmol/L; three months ago it was 98 µmol/L. Potassium is 6.7 mmol/L. She has passed little urine today.",
    question: "Why has her kidney function fallen, and what must be done in the first hour?",
    reveal:
      "Acute kidney injury, mainly from low kidney perfusion (fluid loss and low blood pressure) made worse by medicines that stop the kidney protecting its own filtration: the ACE inhibitor relaxes the outflow arteriole, the anti-inflammatory narrows the inflow arteriole and the diuretic adds to the fluid loss. The potassium is dangerous: record an ECG, give intravenous calcium to protect the heart and insulin with glucose to shift potassium, then restore volume with intravenous fluid, stop the culprit medicines and check for obstruction.",
  },
  summary: {
    beginner:
      "Acute kidney injury means the kidneys stop working properly over hours to days. Blood tests show waste building up and the person may pass less urine. The cause is usually one of three things: not enough blood reaching the kidneys, damage inside the kidneys, or a blockage stopping urine leaving. Most cases get better if the cause is found and treated quickly.",
    student:
      "Acute kidney injury (AKI) is a rapid fall in glomerular filtration rate (GFR), detected by a rise in serum creatinine or a fall in urine output. Standard staging (KDIGO) uses a creatinine rise of at least 26 µmol/L within 48 hours, a rise to 1.5 times baseline within 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours. Causes are prerenal (hypovolaemia, sepsis, heart failure, drugs that impair autoregulation), intrinsic (acute tubular necrosis, nephrotoxins, glomerulonephritis, interstitial nephritis, rhabdomyolysis) and postrenal (obstruction). First hour: assess volume and sepsis, check potassium and pH, dipstick the urine, scan the bladder, stop nephrotoxic and 'sick day' medicines, and treat life-threatening complications.",
    advanced:
      "Creatinine lags behind the fall in GFR and depends on muscle mass, so early AKI and AKI in frail patients are underestimated, and a single value cannot give GFR in an unsteady state (eGFR equations assume steady state). Prerenal AKI and acute tubular necrosis form a continuum: prolonged hypoperfusion, especially with sepsis, injures tubules and the picture stops responding to fluid. Urinary sodium indices help less in practice than taught, as diuretics and chronic disease confound them.",
  },
  normal: {
    beginner: "The kidneys need a steady blood supply, healthy filters and an open drain to clean the blood.",
    student:
      "GFR is held steady across a range of blood pressures by autoregulation: the afferent arteriole dilates (prostaglandin-dependent) and the efferent arteriole constricts (angiotensin II-dependent) when perfusion falls. Filtrate must then drain freely down the ureters to the bladder.",
    advanced: "Below the autoregulatory range GFR falls with pressure; older and chronically diseased kidneys have a narrower range.",
  },
  keyPoints: [
    "Three questions: is perfusion low, is the kidney damaged, is drainage blocked?",
    "Check potassium and ECG first; hyperkalaemia kills before uraemia does.",
    "Stop nephrotoxic and 'sick day' medicines (NSAIDs, ACE inhibitors, ARBs, diuretics, metformin).",
    "Dipstick every patient: blood and protein suggest a glomerular cause.",
    "Ultrasound when obstruction is possible; urgently if infection may be behind a blockage.",
  ],
  mechanism: [
    {
      id: "gfr",
      kind: "trigger",
      label: "Filtration needs perfusion, healthy nephrons and free drainage",
      why: {
        beginner: "The kidneys need blood in, working filters, and a clear way out.",
        student: "Each requirement fails in one group of causes: prerenal, intrinsic, postrenal.",
      },
      claims: ["KIP-AKI-010"],
    },
    {
      id: "pre",
      kind: "process",
      label: "Kidney perfusion falls below autoregulation",
      from: [{ id: "gfr", verb: "fails when hypovolaemia, sepsis, heart failure or drugs cause", type: "causes" }],
      predict: "An ACE inhibitor and an NSAID each remove one arm of autoregulation. Which arteriole does each act on?",
      why: {
        beginner: "Too little blood reaches the kidneys, so less is filtered.",
        student: "NSAIDs block afferent dilatation; ACE inhibitors and ARBs block efferent constriction; diuretics deplete volume.",
      },
      claims: ["KIP-AKI-010"],
    },
    {
      id: "dry",
      kind: "sign",
      label: "Thirst, dry mucosa, low blood pressure, tachycardia",
      from: [{ id: "pre", verb: "shows as", type: "reveals" }],
      why: "Signs of volume depletion or sepsis; heart failure gives the opposite picture with raised venous pressure and oedema.",
      claims: ["KIP-AKI-010"],
    },
    {
      id: "intrinsic",
      kind: "process",
      label: "Tubules, glomeruli or interstitium are injured",
      from: [
        { id: "gfr", verb: "fails when toxins or inflammation cause", type: "causes" },
        { id: "pre", verb: "if prolonged leads to", type: "worsens" },
      ],
      why: {
        beginner: "The kidney tissue itself is hurt, by lack of blood for too long, by poisons or by inflammation.",
        student: "Acute tubular necrosis (ischaemia, aminoglycosides, contrast, myoglobin), glomerulonephritis and drug-induced interstitial nephritis.",
      },
      claims: ["KIP-AKI-010"],
    },
    {
      id: "sediment",
      kind: "lab",
      label: "Blood and protein on dipstick point to glomerular disease",
      from: [{ id: "intrinsic", verb: "may show", type: "reveals" }],
      why: {
        beginner: "Blood and protein in the urine suggest the filters themselves are inflamed.",
        student: "Prerenal AKI and tubular necrosis usually give a bland dipstick; haematuria with proteinuria needs a glomerular screen.",
      },
      claims: ["KIP-AKI-010", "KIP-AKI-020"],
    },
    {
      id: "post",
      kind: "process",
      label: "Urine flow is obstructed",
      from: [{ id: "gfr", verb: "fails when prostate, stones, tumour or a blocked catheter cause", type: "causes" }],
      why: {
        beginner: "A blockage backs urine up into the kidneys.",
        student: "Back pressure opposes filtration. Bladder outlet obstruction is commonest; ureteric obstruction must be bilateral or affect a single functioning kidney to cause AKI.",
      },
      claims: ["KIP-AKI-010"],
    },
    {
      id: "hydro",
      kind: "lab",
      label: "Large residual bladder volume or hydronephrosis",
      from: [{ id: "post", verb: "is shown by", type: "reveals" }],
      why: "Bladder scan detects retention; ultrasound shows dilated collecting systems.",
      claims: ["KIP-AKI-010", "KIP-AKI-020"],
    },
    {
      id: "creat",
      kind: "lab",
      label: "Creatinine rises and urine output falls",
      from: [
        { id: "pre", verb: "lowers GFR, so", type: "causes" },
        { id: "intrinsic", verb: "lowers GFR, so", type: "causes" },
        { id: "post", verb: "lowers GFR, so", type: "causes" },
      ],
      why: {
        beginner: "Waste builds up in the blood and less urine is made.",
        student: "Staged by creatinine rise from baseline or by urine output; compare with any previous result.",
      },
      claims: ["KIP-AKI-020"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Hyperkalaemia, acidosis, fluid overload, uraemia",
      from: [{ id: "creat", verb: "as excretion fails, leads to", type: "risk" }],
      why: {
        beginner: "Potassium and acid build up and can stop the heart; fluid can flood the lungs.",
        student: "Refractory hyperkalaemia, acidosis or pulmonary oedema, and uraemic pericarditis or encephalopathy, are indications for renal replacement therapy.",
      },
      claims: ["KIP-AKI-020"],
    },
  ],
  mindMap: [
    { label: "Prerenal", items: ["Hypovolaemia (bleeding, vomiting, diarrhoea)", "Sepsis", "Heart failure", "Cirrhosis", "NSAIDs, ACE inhibitors, ARBs"] },
    { label: "Intrinsic", items: ["Acute tubular necrosis", "Nephrotoxins (aminoglycosides, contrast)", "Rhabdomyolysis", "Glomerulonephritis", "Interstitial nephritis", "Myeloma"] },
    { label: "Postrenal", items: ["Prostatic enlargement", "Stones", "Pelvic tumour", "Blocked catheter", "Retroperitoneal fibrosis"] },
    { label: "Red flags", items: ["Potassium 6.5 mmol/L or more or ECG changes", "Severe acidosis", "Pulmonary oedema", "Anuria", "Infected obstructed kidney"] },
    { label: "Key tests", items: ["U&E and baseline", "Venous gas", "ECG", "Urine dipstick", "Bladder scan", "Renal ultrasound"] },
  ],
  presentation: {
    symptoms: [
      { text: "Reduced urine output", node: "creat", presents: ["oliguria-anuria"] },
      { text: "Vomiting, diarrhoea, bleeding or poor intake", node: "pre", presents: ["vomiting", "diarrhoea", "dehydration"] },
      { text: "Fever, rigors or a source of infection", node: "pre", presents: ["fever"] },
      { text: "Difficulty passing urine, loin pain", node: "post", presents: ["urinary-symptoms", "loin-pain"] },
      { text: "New or recent medicines and contrast", node: "intrinsic", claims: ["KIP-AKI-010"] },
    ],
    signs: [
      { text: "Low blood pressure, tachycardia, dry mucosa", node: "dry", presents: ["low-blood-pressure"] },
      { text: "Raised jugular venous pressure, crackles, oedema", node: "comp", presents: ["breathlessness", "peripheral-oedema-and-ankle-swelling"] },
      { text: "Palpable bladder", node: "post" },
      { text: "Rash, joint pain, haemoptysis (vasculitis)", node: "intrinsic", presents: ["haemoptysis"] },
      { text: "Confusion or drowsiness", node: "comp", presents: ["confusion-acute-and-chronic"] },
    ],
    labs: [
      { text: "Creatinine rise from baseline", node: "creat", claims: ["KIP-AKI-001"] },
      { text: "High potassium, low bicarbonate", node: "comp", presents: ["electrolyte-abnormalities"] },
      { text: "Blood and protein on dipstick", node: "sediment", presents: ["abnormal-urinalysis", "haematuria"] },
      { text: "Hydronephrosis on ultrasound", node: "hydro" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "U&E compared with a baseline, venous blood gas and 12-lead ECG",
        shows: {
          beginner: "How bad the kidney function is, and whether potassium or acid is dangerous.",
          student: "Confirms and stages AKI; hyperkalaemia with peaked T waves or broad QRS is an emergency.",
        },
        node: "comp",
        claims: ["KIP-AKI-020"],
      },
      { test: "Urine dipstick before any catheter", shows: "Blood and protein suggest glomerulonephritis; send ACR and microscopy.", node: "sediment", claims: ["KIP-AKI-001"] },
      { test: "Bladder scan", shows: "Retention to be relieved by catheter.", node: "hydro", claims: ["KIP-AKI-020"] },
      { test: "FBC, CRP, cultures, creatine kinase as indicated", shows: "Sepsis, bleeding and rhabdomyolysis.", node: "pre", claims: ["KIP-AKI-020"] },
    ],
    confirmatory: [
      { test: "Renal tract ultrasound", shows: "Hydronephrosis; urgent when obstruction with infection is possible. Not needed when the cause is clearly prerenal and improving.", node: "hydro", claims: ["KIP-AKI-001", "KIP-AKI-020"] },
    ],
    definitive: [
      { test: "Glomerular screen and kidney biopsy (nephrology)", shows: "For suspected glomerulonephritis, interstitial nephritis or AKI without a clear cause.", node: "intrinsic", claims: ["KIP-AKI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment; treat hyperkalaemia with ECG changes or a high level: intravenous calcium to protect the heart, insulin with glucose to shift potassium, then remove it", claims: ["KIP-AKI-020"] },
      { action: "Hypovolaemia: intravenous crystalloid bolus and reassess; avoid fluid overload in heart failure", claims: ["KIP-AKI-020"] },
      { action: "Treat sepsis promptly with antibiotics, adjusting doses for kidney function", claims: ["KIP-AKI-020"] },
    ],
    firstLine: [
      { action: "Stop or withhold NSAIDs, ACE inhibitors, ARBs, diuretics and metformin; review all doses for kidney function", claims: ["KIP-AKI-020"] },
      { action: "Relieve obstruction: urinary catheter for retention, flush or change a blocked catheter", claims: ["KIP-AKI-020"] },
      { action: "Fluid balance chart, daily weights and daily U&E", claims: ["KIP-AKI-020"] },
    ],
    definitive: [
      { action: "Treat the cause: urology for upper tract obstruction (nephrostomy or stent), nephrology for glomerular or interstitial disease", claims: ["KIP-AKI-001", "KIP-AKI-020"] },
    ],
    escalation: [
      { action: "Refractory hyperkalaemia, acidosis or pulmonary oedema, or uraemic complications: discuss renal replacement therapy with nephrology and critical care", claims: ["KIP-AKI-001", "KIP-AKI-020"] },
      { action: "Infected obstructed kidney: emergency decompression", claims: ["KIP-AKI-001"] },
    ],
  },
  reasoning: [
    { answer: "Autoregulation keeps GFR steady; urine must drain freely." },
    { answer: "Perfusion falls, kidney tissue is injured, or drainage is blocked." },
    { answer: "Waste, potassium, acid and water accumulate." },
    { answer: "Usually a blood result in an unwell patient, with low urine output, dehydration or retention." },
    { answer: "In order of likelihood: prerenal (hypovolaemia, sepsis, drugs), acute tubular necrosis, obstruction; dangerous and easily missed: glomerulonephritis, rhabdomyolysis, infected obstruction." },
    { answer: "Hyperkalaemia with ECG changes, severe acidosis, pulmonary oedema, anuria, an infected obstructed kidney." },
    { answer: "Treat life threats, restore perfusion, stop nephrotoxins, relieve obstruction, then find the cause." },
    { answer: "An active sediment, no response to fluid or failure to improve prompts nephrology input; refractory complications prompt renal replacement." },
  ],
  twist: {
    change: "After 2 litres of fluid her blood pressure is normal but she has passed almost no urine in 12 hours and her creatinine is still rising.",
    consequence: "Prerenal injury has progressed to established tubular necrosis: more fluid will now cause overload. Restrict to replacement, monitor potassium and fluid balance closely, and involve nephrology.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why an ACE inhibitor and an NSAID together make a dehydrated patient prone to AKI.",
      prompt: "How does the kidney normally protect GFR when perfusion falls?",
      keyPoints: ["Afferent dilatation via prostaglandins", "Efferent constriction via angiotensin II", "NSAID blocks afferent dilatation", "ACE inhibitor blocks efferent constriction", "Glomerular pressure and GFR fall"],
      model: "When perfusion falls, prostaglandins dilate the afferent arteriole and angiotensin II constricts the efferent arteriole, holding glomerular pressure up. An NSAID removes the first and an ACE inhibitor the second, so with dehydration glomerular pressure and GFR fall steeply.",
      rule: "Both arms of autoregulation, both blocked.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with AKI has a potassium of 7.1 mmol/L and broad QRS complexes on his ECG.",
      prompt: "What is the first treatment?",
      keyPoints: ["Life-threatening hyperkalaemia", "Stabilise the myocardium first", "Intravenous calcium", "Then insulin with glucose to shift potassium"],
      model: "Intravenous calcium (gluconate or chloride) to stabilise the cardiac membrane, followed by insulin with glucose to move potassium into cells, then measures to remove it.",
      answerLabel: "Intravenous calcium",
      rule: "Protect the heart, shift, then remove.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 72-year-old man with AKI has a palpable bladder and has dribbled urine for two days.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Bladder outlet obstruction", why: "Correct. A palpable bladder with overflow dribbling means retention." },
        { text: "Acute tubular necrosis", why: "Does not cause a palpable bladder.", errorType: "discrimination" },
        { text: "Glomerulonephritis", why: "Would give blood and protein, not retention.", errorType: "discrimination" },
        { text: "Hypovolaemia", why: "Produces little urine, not a full bladder.", errorType: "mechanism" },
        { text: "Unilateral ureteric stone", why: "A single ureter blocked rarely causes AKI with two working kidneys.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Postrenal AKI from prostatic obstruction; catheterise and monitor for post-obstructive diuresis.",
      rule: "Feel for the bladder.",
    },
    q4: {
      kind: "investigation",
      stem: "A 25-year-old with AKI has blood 3+ and protein 2+ on dipstick and a purpuric rash on his legs.",
      lead: "Which investigation is most useful next?",
      options: [
        { text: "Glomerular screen including ANCA, anti-GBM, complement and immunology, with urgent nephrology referral", why: "Correct. An active sediment with a rash suggests vasculitis or glomerulonephritis." },
        { text: "CT KUB for stones", why: "Stones do not explain proteinuria and rash.", errorType: "discrimination" },
        { text: "Repeat U&E in a week", why: "Rapidly progressive disease cannot wait.", errorType: "sequencing" },
        { text: "Fluid challenge and observe", why: "Not prerenal.", errorType: "reading" },
        { text: "Urine culture only", why: "Infection does not explain the pattern.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Blood plus protein in AKI means a glomerular cause until proven otherwise.",
      rule: "Dipstick every AKI.",
    },
    q5: {
      kind: "management",
      stem: "An 80-year-old with diarrhoea has AKI, low blood pressure and a normal potassium. She takes ramipril and furosemide.",
      lead: "What is the most appropriate first management?",
      options: [
        { text: "Intravenous fluid bolus and withhold ramipril and furosemide", why: "Correct. Restore perfusion and remove drugs that impair it." },
        { text: "Increase furosemide to improve urine output", why: "Worsens hypovolaemia.", errorType: "mechanism" },
        { text: "Urgent haemodialysis", why: "No indication yet.", errorType: "threshold" },
        { text: "Continue ramipril for renal protection", why: "Sick day rules: withhold during dehydrating illness.", errorType: "application" },
        { text: "Kidney biopsy", why: "The cause is evident and prerenal.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Prerenal AKI responds to fluid and removal of drugs that impair autoregulation or deplete volume.",
      rule: "Fill, stop, recheck.",
    },
  },
  levels: {
    "Filtration needs perfusion, healthy nephrons and free drainage": { beginner: "Blood in, filters working, urine out" },
    "Kidney perfusion falls below autoregulation": { beginner: "Too little blood reaches the kidneys" },
    "Thirst, dry mucosa, low blood pressure, tachycardia": { beginner: "Dry, thirsty, low pressure, fast pulse" },
    "Tubules, glomeruli or interstitium are injured": { beginner: "The kidney tissue is damaged" },
    "Blood and protein on dipstick point to glomerular disease": { beginner: "Blood and protein in urine" },
    "Urine flow is obstructed": { beginner: "Urine cannot get out" },
    "Large residual bladder volume or hydronephrosis": { beginner: "A full bladder or swollen kidney on the scan" },
    "Creatinine rises and urine output falls": { beginner: "Waste builds up, less urine" },
    "Hyperkalaemia, acidosis, fluid overload, uraemia": { beginner: "Dangerous potassium, acid and fluid build-up" },
  },
  enquiry: {
    opening: "A creatinine rise is the alarm, but it rings late.",
    questions: [
      {
        question: "Could injury markers in urine detect AKI before creatinine rises?",
        status: "emerging",
        answer: {
          beginner: "Scientists are testing urine markers that may show kidney damage sooner than the usual blood test.",
          student: "Tubular injury proteins rise within hours of an insult, before creatinine. They are being studied to identify patients for early protective care.",
          advanced: "Biomarkers separate 'subclinical' injury from functional change, but whether acting on them improves outcomes is not settled and they are not part of standard UK practice.",
        },
        discriminate: "Trials randomising care guided by biomarkers against usual care, measuring dialysis and death.",
        limits: "Marker levels vary with sepsis and chronic disease; thresholds are not agreed.",
        claims: ["KIP-AKI-010"],
      },
    ],
  },
  sources: [S.ng148, S.ukGuidance, S.textbook],
  claims: [
    { id: "KIP-AKI-010", text: "Renal autoregulation (prostaglandin afferent dilatation, angiotensin II efferent constriction); prerenal, intrinsic and postrenal mechanisms; progression of hypoperfusion to acute tubular necrosis; why unilateral obstruction rarely causes AKI; creatinine lag and muscle mass; limitations of urinary indices; research on urinary injury biomarkers. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KIP-AKI-001", text: "Detect AKI by a creatinine rise of 26 micromol/L or more within 48 hours, a 50% or more rise known or presumed within 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours in adults (8 hours in children; children also a 25% fall in eGFR in 7 days); monitor creatinine, typically daily in hospital. Urine dipstick for blood, protein, leucocytes, nitrites and glucose as soon as AKI is suspected; think of nephritis if haematuria and proteinuria without infection or catheter trauma. Ultrasound not routinely when the cause is identified; within 6 hours if pyonephrosis suspected; within 24 hours if no cause found or at risk of obstruction. Refer upper tract obstruction to urology (immediately for pyonephrosis, obstructed solitary kidney, bilateral obstruction or complications); nephrostomy or stenting within 12 hours. Do not routinely offer loop diuretics (consider for fluid overload awaiting RRT or during recovery); do not offer low-dose dopamine. Refer immediately for RRT if hyperkalaemia, metabolic acidosis, uraemic complications, fluid overload or pulmonary oedema do not respond to medical management; discuss with nephrology within 24 hours for possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma, no clear cause, inadequate response, complications, stage 3 AKI, a transplant, or CKD stage 4 or 5.", source: "nice-ng148", locator: "Recommendations 1.3.1, 1.3.2, 1.4.2 to 1.4.6, 1.5.1 to 1.5.5, 1.5.8, 1.5.11, 1.5.15", review: "unreviewed" },
    { id: "KIP-AKI-020", text: "KDIGO-style definition and staging (creatinine rise of 26 µmol/L in 48 hours, 1.5 times baseline in 7 days, urine output below 0.5 mL/kg/hour for 6 hours); first-hour assessment with U&E, gas, ECG, dipstick, bladder scan and ultrasound; hyperkalaemia treatment sequence; fluid resuscitation; withholding NSAIDs, ACE inhibitors, ARBs, diuretics and metformin; relief of obstruction; referral and renal replacement indications. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
