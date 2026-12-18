import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute kidney injury, centred on the commonest hospital picture: reduced renal perfusion with nephrotoxic medicines.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching
 * and have not yet been checked against UK guidance.
 */
export const acuteKidneyInjury: TopicPage = {
  slug: "acute-kidney-injury",
  vignette: {
    text:
      "An 81-year-old woman has had diarrhoea and vomiting for three days. She takes ramipril and furosemide for heart failure and has been using ibuprofen for knee pain. She is dry and light-headed, with a blood pressure of 94/58 mmHg, and has passed very little urine today. Her creatinine is 246 micromol/L (82 a month ago) and her potassium is 6.1 mmol/L.",
    question: "Her kidneys were normal a month ago. Why have they stopped filtering, and which of her medicines made it worse?",
    reveal:
      "Acute kidney injury from reduced renal perfusion. Fluid loss lowered the pressure reaching the kidney. Normally the glomerulus defends its filtering pressure by widening the vessel going in (using prostaglandins) and tightening the vessel going out (using angiotensin II). Ibuprofen blocks the first and ramipril blocks the second, while furosemide deepens the fluid loss, so filtration collapsed. Give fluid, withhold the three medicines, treat the potassium and recheck.",
  },
  summary: {
    beginner:
      "Acute kidney injury means the kidneys stop cleaning the blood properly over hours or days. The usual reason is that not enough blood is reaching them, often during an illness with fluid loss or infection, and often made worse by certain medicines. Waste, acid and potassium build up and urine output falls. Caught early it usually recovers.",
    student:
      "Acute kidney injury (AKI) is a fall in kidney function over hours to days, detected by any of: a rise in serum creatinine of 26 micromol/L or more within 48 hours, a rise of 50% or more over the past 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours in adults. Causes are prerenal (hypovolaemia, sepsis, low cardiac output, medicines that disturb glomerular haemodynamics), intrinsic (acute tubular necrosis, glomerulonephritis, interstitial nephritis, vasculitis) and postrenal (obstruction). Management: treat sepsis and hypovolaemia, stop nephrotoxic medicines, relieve obstruction, monitor fluid balance, treat hyperkalaemia, and refer for renal replacement therapy when complications do not respond to medical treatment.",
    advanced:
      "Prerenal injury and acute tubular necrosis are a continuum of the same ischaemic insult rather than separate diseases, and urinary indices separate them poorly, especially on diuretics. Creatinine lags behind the fall in glomerular filtration rate (GFR) by a day or more and is lowered by dilution and low muscle mass, so early injury is underestimated. Sepsis can cause AKI with normal or raised renal blood flow, through microcirculatory and inflammatory injury. An episode of AKI, even with apparent recovery, raises the later risk of chronic kidney disease.",
  },
  normal: {
    beginner: "The kidneys receive a fifth of the blood the heart pumps. They filter it, keep what the body needs and pass the rest as urine, and they can keep filtering steadily even when blood pressure varies.",
    student:
      "GFR depends on glomerular capillary pressure. Autoregulation holds it steady: prostaglandins dilate the afferent arteriole and angiotensin II constricts the efferent arteriole when perfusion falls.",
    advanced: "The outer medulla works close to hypoxia because of the oxygen cost of tubular transport, which is why the proximal straight tubule and thick ascending limb are the first to be injured by ischaemia.",
  },
  keyPoints: [
    "AKI is defined by a creatinine rise or a fall in urine output, not by symptoms.",
    "Think prerenal, intrinsic, postrenal; most hospital AKI follows hypovolaemia or sepsis.",
    "Withhold NSAIDs, ACE inhibitors, angiotensin receptor blockers and diuretics in dehydrating illness.",
    "Dipstick the urine: blood and protein suggest glomerular disease.",
    "Dangers: hyperkalaemia, pulmonary oedema, acidosis, uraemic pericarditis or encephalopathy.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Fluid loss or sepsis, with NSAID and ACE inhibitor",
      why: {
        beginner: "An illness drains fluid or drops the blood pressure, and some common medicines stop the kidney protecting itself.",
        student: "Hypovolaemia, sepsis or low cardiac output reduce renal perfusion; NSAIDs prevent afferent dilatation and ACE inhibitors or angiotensin receptor blockers prevent efferent constriction.",
      },
      claims: ["KID-AKI-010"],
    },
    {
      id: "perfusion",
      kind: "process",
      label: "Renal perfusion pressure falls",
      from: [{ id: "insult", verb: "lowers", type: "causes" }],
      why: {
        beginner: "Less blood, at lower pressure, reaches the filters.",
        student: "Below the autoregulatory range, or with autoregulation blocked by medicines, glomerular capillary pressure falls with systemic pressure.",
      },
      claims: ["KID-AKI-010"],
    },
    {
      id: "gfr",
      kind: "process",
      label: "Glomerular filtration rate falls",
      from: [{ id: "perfusion", verb: "reduces filtering pressure, so", type: "causes" }],
      predict: "The kidney is filtering less. What will it do with the sodium and water it does filter?",
      why: {
        beginner: "With too little pressure the filters slow down. The kidney also holds on to salt and water to restore the circulation.",
        student: "Filtration falls while tubular function is still intact: sodium and water are avidly reabsorbed under aldosterone and antidiuretic hormone, giving a small volume of concentrated, low-sodium urine.",
      },
      claims: ["KID-AKI-010"],
    },
    {
      id: "creatinine",
      kind: "lab",
      label: "Creatinine and urea rise",
      from: [{ id: "gfr", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Waste products that the kidneys normally clear build up in the blood.",
        student: "Creatinine rises over one to two days after GFR falls. Urea rises disproportionately in prerenal states because it is reabsorbed with sodium and water.",
      },
      claims: ["KID-AKI-010"],
    },
    {
      id: "oliguria",
      kind: "sign",
      label: "Oliguria",
      from: [{ id: "gfr", verb: "is seen as", type: "causes" }],
      why: "Less filtrate and more reabsorption mean less urine. Complete anuria suggests obstruction or a vascular catastrophe instead.",
      claims: ["KID-AKI-010"],
    },
    {
      id: "atn",
      kind: "process",
      label: "Acute tubular necrosis if perfusion is not restored",
      from: [{ id: "perfusion", verb: "if prolonged causes", type: "causes" }],
      why: {
        beginner: "If the kidney is starved of blood for too long, the cells lining its tubes are damaged. Fluid alone no longer fixes it, but the cells can regrow over days to weeks.",
        student: "Ischaemic or toxic tubular cell injury: cells slough and form casts that block tubules, and filtrate leaks back. Function no longer improves with fluid; recovery takes days to weeks and may begin with a polyuric phase.",
      },
      claims: ["KID-AKI-010"],
    },
    {
      id: "potassium",
      kind: "complication",
      label: "Hyperkalaemia and metabolic acidosis",
      from: [{ id: "gfr", verb: "stops excretion of potassium and acid, causing", type: "risk" }],
      why: {
        beginner: "Potassium and acid are no longer passed in the urine. High potassium can stop the heart.",
        student: "Reduced distal flow and filtration impair potassium and hydrogen ion excretion; acidosis shifts more potassium out of cells. Arrhythmia is the main early cause of death.",
      },
      claims: ["KID-AKI-010"],
    },
    {
      id: "overload",
      kind: "complication",
      label: "Fluid overload and pulmonary oedema",
      from: [{ id: "oliguria", verb: "with continued fluid intake leads to", type: "risk" }],
      why: "Salt and water that cannot be excreted expand the circulation, particularly when fluid is given without reassessment.",
      claims: ["KID-AKI-010"],
    },
    {
      id: "uraemia",
      kind: "complication",
      label: "Uraemia: pericarditis, encephalopathy",
      from: [{ id: "creatinine", verb: "when severe causes", type: "risk" }],
      why: "Retained solutes cause nausea, confusion, a pericardial rub and bleeding from platelet dysfunction.",
      claims: ["KID-AKI-010"],
    },
  ],
  mindMap: [
    { label: "Prerenal", items: ["Hypovolaemia", "Sepsis", "Heart failure", "Liver failure", "NSAIDs", "ACE inhibitors and angiotensin receptor blockers"] },
    { label: "Intrinsic", items: ["Acute tubular necrosis", "Glomerulonephritis", "Acute interstitial nephritis", "Vasculitis", "Rhabdomyolysis", "Aminoglycosides", "Iodinated contrast"] },
    { label: "Postrenal", items: ["Prostatic enlargement", "Stones", "Pelvic malignancy", "Blocked catheter", "Urethral stricture"] },
    { label: "People at risk", items: ["Age over 65", "Chronic kidney disease", "Heart failure", "Diabetes", "Liver disease", "Previous AKI"] },
    { label: "Reasons for urgent dialysis", items: ["Refractory hyperkalaemia", "Refractory pulmonary oedema", "Severe metabolic acidosis", "Uraemic pericarditis", "Uraemic encephalopathy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Often none: found on blood tests during another illness", node: "creatinine", presents: ["acute-kidney-injury-presentation"] },
      { text: "Passing little or no urine", node: "oliguria", presents: ["oliguria-anuria"] },
      { text: "Thirst, dizziness, diarrhoea or vomiting before the injury", node: "insult", presents: ["dehydration"] },
      { text: "Nausea, confusion and drowsiness when severe", node: "uraemia", presents: ["confusion-acute-and-chronic"] },
      { text: "Breathlessness from fluid overload", node: "overload", presents: ["breathlessness"] },
    ],
    signs: [
      { text: "Hypotension, tachycardia, dry mucous membranes", node: "perfusion", presents: ["low-blood-pressure"] },
      { text: "Raised jugular venous pressure, lung crackles and oedema in overload", node: "overload", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Palpable bladder: think obstruction", node: "oliguria" },
      { text: "Rash, joint pain or haemoptysis: think vasculitis", node: "atn", detail: "These point to an intrinsic renal cause that needs urgent specialist treatment rather than fluid." },
    ],
    labs: [
      { text: "Creatinine and urea rise", node: "creatinine" },
      { text: "Raised potassium, low bicarbonate", node: "potassium", presents: ["electrolyte-abnormalities"] },
      { text: "Blood and protein on urine dipstick suggest glomerular disease", node: "atn", presents: ["abnormal-urinalysis"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urea and electrolytes compared with a previous baseline",
        shows: {
          beginner: "Shows how far kidney function has fallen and whether potassium is dangerously high.",
          student: "Confirms and stages AKI by the size of the creatinine rise from baseline; identifies hyperkalaemia. Add bicarbonate or a venous gas for acidosis.",
        },
        node: "creatinine",
        claims: ["KID-AKI-001"],
      },
      { test: "Urine dipstick", shows: "Blood and protein suggest glomerulonephritis; leucocytes and nitrites suggest infection. Do it as soon as AKI is suspected.", node: "atn", claims: ["KID-AKI-001"] },
      { test: "ECG if potassium is raised; fluid status, urine output chart and medicines review", shows: "Signs of hyperkalaemia, the likely cause and the medicines to withhold.", node: "potassium", claims: ["KID-AKI-020"] },
    ],
    confirmatory: [
      { test: "Renal tract ultrasound", shows: "Hydronephrosis from obstruction, and small kidneys if the disease is chronic. NICE: scan within 24 hours when no cause is identified or obstruction is a risk, within 6 hours if an infected obstructed kidney (pyonephrosis) is suspected, and not routinely once the cause is known.", node: "oliguria", claims: ["KID-AKI-001"] },
    ],
    definitive: [
      { test: "Immunology screen and renal biopsy in selected patients", shows: "ANCA, anti-GBM antibody, ANA, complement, immunoglobulins and creatine kinase when intrinsic disease is suspected; biopsy when the cause is unclear and the result would change treatment.", node: "atn", claims: ["KID-AKI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat life-threatening hyperkalaemia and pulmonary oedema first", claims: ["KID-AKI-020"] },
      { action: "Restore perfusion: intravenous crystalloid boluses if hypovolaemic, reassessing after each; treat sepsis promptly", claims: ["KID-AKI-020"] },
    ],
    firstLine: [
      { action: "Withhold nephrotoxic medicines and those that lower glomerular pressure (NSAIDs, ACE inhibitors, angiotensin receptor blockers, diuretics, aminoglycosides); review metformin and adjust renally cleared doses", claims: ["KID-AKI-020"] },
      { action: "Relieve obstruction: bladder catheter for outflow obstruction; refer upper tract obstruction to urology (immediately if the kidney is infected, solitary or both sides are blocked), with nephrostomy or stenting within 12 hours of diagnosis", claims: ["KID-AKI-001"] },
      { action: "Monitor fluid balance, urine output, daily weight and daily urea and electrolytes", claims: ["KID-AKI-020"] },
      { action: "Do not routinely give loop diuretics to treat AKI (consider them only for fluid overload while awaiting dialysis or during recovery), and do not give low-dose dopamine", claims: ["KID-AKI-001"] },
    ],
    definitive: [
      { action: "Treat the specific cause, for example immunosuppression for vasculitis or stopping the medicine responsible for interstitial nephritis", claims: ["KID-AKI-020"] },
      { action: "On recovery, plan when to restart withheld medicines and recheck kidney function", claims: ["KID-AKI-020"] },
    ],
    escalation: [
      { action: "Discuss with nephrology or critical care for renal replacement therapy when hyperkalaemia, acidosis, fluid overload or uraemic complications do not respond to medical treatment; refer also for severe AKI, suspected glomerulonephritis or vasculitis, a kidney transplant, or no clear cause", claims: ["KID-AKI-001"] },
    ],
  },
  reasoning: [
    { answer: "The kidney holds filtration steady across a range of blood pressures by adjusting the arterioles on either side of the glomerulus." },
    { answer: "Perfusion falls beyond that range, a toxin or inflammation injures the kidney itself, or urine cannot drain." },
    { answer: "Filtration falls, so creatinine, potassium, acid and fluid accumulate." },
    { answer: "Usually silently, on blood tests in an unwell patient, sometimes with low urine output." },
    { answer: "Prerenal, intrinsic or postrenal; and acute versus previously unrecognised chronic kidney disease." },
    { answer: "High potassium with ECG changes, pulmonary oedema, severe acidosis, pericarditis or encephalopathy; and blood and protein in the urine with systemic features." },
    { answer: "Restore perfusion, remove nephrotoxic medicines, relieve obstruction, and treat complications while the kidney recovers." },
    { answer: "No improvement with fluid, an active urine sediment, or complications resistant to treatment move the plan to specialist care and dialysis." },
  ],
  twist: {
    change: "The same creatinine rise occurs in a 68-year-old man who is not dehydrated, with blood and protein on dipstick, a purpuric rash and two weeks of coughing up blood.",
    consequence: "This is not a perfusion problem. A systemic vasculitis or anti-GBM disease with rapidly progressive glomerulonephritis is likely; more fluid will not help. He needs same-day nephrology referral, an urgent immunology screen and probably biopsy and immunosuppression.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why taking an NSAID and an ACE inhibitor together during a dehydrating illness can cause acute kidney injury.",
      prompt: "Think about the two arterioles either side of the glomerulus.",
      keyPoints: ["Low perfusion pressure reaches the kidney", "Prostaglandins dilate the afferent arteriole", "Angiotensin II constricts the efferent arteriole", "NSAID and ACE inhibitor block both defences", "Glomerular pressure and GFR collapse"],
      model: "When renal perfusion falls, filtration is protected by prostaglandin-mediated dilatation of the afferent arteriole and angiotensin II-mediated constriction of the efferent arteriole. An NSAID removes the first and an ACE inhibitor the second, so glomerular capillary pressure falls with systemic pressure and GFR drops sharply. A diuretic adds to the volume depletion.",
      rule: "Afferent in, efferent out: block both and filtration fails.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man has passed no urine at all for 12 hours. He has lower abdominal discomfort and a dull, tender swelling above the pubis. Creatinine has trebled.",
      prompt: "What is the likely cause, and what is the first treatment?",
      keyPoints: ["Complete anuria", "Palpable bladder", "Postrenal AKI", "Bladder outflow obstruction", "Urethral catheter"],
      model: "Postrenal acute kidney injury from bladder outflow obstruction, most often prostatic enlargement. Catheterise, record the residual volume, and watch for a large diuresis afterwards.",
      answerLabel: "Obstructive (postrenal) AKI from urinary retention",
      rule: "Anuria: feel for the bladder.",
    },
    q3: {
      kind: "management",
      stem: "A 79-year-old woman with gastroenteritis has a creatinine of 210 micromol/L (baseline 75). She is hypotensive and dry. Potassium is 5.2 mmol/L. She takes ramipril, bendroflumethiazide, naproxen and atorvastatin.",
      lead: "Besides intravenous fluid, which is the most appropriate action?",
      options: [
        { text: "Withhold ramipril, bendroflumethiazide and naproxen", why: "Correct. All three reduce glomerular perfusion or deepen volume depletion." },
        { text: "Withhold atorvastatin only", why: "The statin is not the cause.", errorType: "knowledge" },
        { text: "Give intravenous furosemide to increase urine output", why: "Diuretics do not treat AKI and worsen hypovolaemia.", errorType: "mechanism" },
        { text: "Continue all medicines and repeat bloods in a week", why: "Leaves the causes in place and delays review.", errorType: "sequencing" },
        { text: "Arrange haemodialysis immediately", why: "There is no refractory complication; she should respond to fluid.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Restore volume and remove the medicines that prevent autoregulation. Record when they should be restarted.",
      rule: "In dehydrating illness, withhold NSAID, ACE inhibitor and diuretic.",
    },
    q4: {
      kind: "investigation",
      stem: "A 55-year-old man has AKI with no obvious cause. He is euvolaemic, his blood pressure is 168/98 mmHg, and he has ankle oedema.",
      lead: "Which bedside test most helps to identify an intrinsic renal cause?",
      options: [
        { text: "Urine dipstick", why: "Correct. Blood and protein point to glomerulonephritis and trigger urgent referral." },
        { text: "Serum amylase", why: "Not relevant to the cause of AKI here.", errorType: "knowledge" },
        { text: "Chest radiograph", why: "May show overload but does not identify the cause.", errorType: "application" },
        { text: "Capillary glucose", why: "Useful generally but does not separate causes of AKI.", errorType: "application" },
        { text: "Lying and standing blood pressure", why: "Looks for hypovolaemia, which is already unlikely with hypertension and oedema.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Hypertension, oedema and an active urine dipstick form the nephritic picture. A dipstick is quick, cheap and often omitted.",
      rule: "Every AKI gets a dipstick.",
    },
    q5: {
      kind: "management",
      stem: "A man with AKI and anuria is breathless with widespread crackles and saturations of 88% on high-flow oxygen. Potassium is 6.9 mmol/L despite calcium, insulin with glucose and salbutamol.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent renal replacement therapy", why: "Correct. Refractory hyperkalaemia and pulmonary oedema with no urine output." },
        { text: "A further litre of 0.9% sodium chloride", why: "He is already overloaded.", errorType: "application" },
        { text: "Oral potassium-binding resin and review tomorrow", why: "Far too slow for a life-threatening potassium.", errorType: "sequencing" },
        { text: "Start an ACE inhibitor", why: "Raises potassium and lowers GFR further.", errorType: "mechanism" },
        { text: "Renal biopsy", why: "Diagnosis can wait; the complications cannot.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Dialysis or haemofiltration is indicated when hyperkalaemia, fluid overload, acidosis or uraemic complications do not respond to medical treatment.",
      rule: "Refractory potassium, fluid, acid or uraemia: dialyse.",
      safetyCritical: true,
    },
  },
  levels: {
    "Fluid loss or sepsis, with NSAID and ACE inhibitor": { beginner: "Fluid loss or infection, plus certain medicines" },
    "Renal perfusion pressure falls": { beginner: "Too little blood reaches the kidneys" },
    "Glomerular filtration rate falls": { beginner: "The filters slow down" },
    "Creatinine and urea rise": { beginner: "Waste builds up in the blood" },
    "Oliguria": { beginner: "Very little urine" },
    "Acute tubular necrosis if perfusion is not restored": { beginner: "Kidney tube cells are damaged" },
    "Hyperkalaemia and metabolic acidosis": { beginner: "Potassium and acid build up" },
    "Fluid overload and pulmonary oedema": { beginner: "Fluid collects in the lungs" },
    "Uraemia: pericarditis, encephalopathy": { beginner: "Waste poisons the heart lining and brain" },
  },
  enquiry: {
    opening: "A kidney that has shut down for a week can return to a normal creatinine. That recovery is real, but it may not be complete.",
    questions: [
      {
        question: "If the tubules regrow after acute tubular necrosis, why does an episode of AKI raise the risk of chronic kidney disease years later?",
        status: "emerging",
        answer: {
          beginner: "The kidney repairs itself, but not always perfectly. Some filters are lost for good and scar tissue forms, and the remaining filters have to work harder.",
          student: "Surviving tubular cells divide and reline the tubule, so function returns. Follow-up studies consistently link AKI with later chronic kidney disease, cardiovascular disease and death. Proposed reasons are incomplete repair with fibrosis, loss of small vessels around the tubules, and hyperfiltration in the remaining nephrons.",
          advanced: "Whether AKI causes later chronic disease or mainly marks people whose kidneys were already vulnerable is not settled, since most evidence is observational. A normal creatinine after AKI does not prove normal nephron number, because the remaining nephrons compensate.",
        },
        discriminate: "Do people with AKI and matched people without it, starting from the same measured kidney function and albuminuria, differ in their later decline?",
        limits: "Baseline kidney function before the episode is often unknown, and creatinine is an insensitive measure of lost reserve.",
        claims: ["KID-AKI-010"],
      },
    ],
  },
  sources: [S.ng148, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-AKI-010", text: "Renal autoregulation and the effects of NSAIDs and renin-angiotensin blockade, prerenal, intrinsic and postrenal causes, acute tubular necrosis and its recovery, the delay in creatinine rise, complications of AKI (hyperkalaemia, acidosis, fluid overload, uraemia) and the association of AKI with later chronic kidney disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-AKI-001", text: "Detect AKI by a creatinine rise of 26 micromol/L or more within 48 hours, a 50% or more rise known or presumed within 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours in adults (8 hours in children; children also a 25% fall in eGFR in 7 days); monitor creatinine, typically daily in hospital. Urine dipstick for blood, protein, leucocytes, nitrites and glucose as soon as AKI is suspected; think of nephritis if haematuria and proteinuria without infection or catheter trauma. Ultrasound not routinely when the cause is identified; within 6 hours if pyonephrosis suspected; within 24 hours if no cause found or at risk of obstruction. Refer upper tract obstruction to urology (immediately for pyonephrosis, obstructed solitary kidney, bilateral obstruction or complications); nephrostomy or stenting within 12 hours. Do not routinely offer loop diuretics (consider for fluid overload awaiting RRT or during recovery); do not offer low-dose dopamine. Refer immediately for RRT if hyperkalaemia, metabolic acidosis, uraemic complications, fluid overload or pulmonary oedema do not respond to medical management; discuss with nephrology within 24 hours for possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma, no clear cause, inadequate response, complications, stage 3 AKI, a transplant, or CKD stage 4 or 5.", source: "nice-ng148", locator: "Recommendations 1.3.1, 1.3.2, 1.4.2 to 1.4.6, 1.5.1 to 1.5.5, 1.5.8, 1.5.11, 1.5.15", review: "unreviewed" },
    { id: "KID-AKI-020", text: "Treating hyperkalaemia and pulmonary oedema first, fluid resuscitation and sepsis care, withholding nephrotoxic medicines (NG148 1.2.14 says consider temporarily stopping ACE inhibitors and ARBs in diarrhoea, vomiting or sepsis), fluid balance monitoring, treating the specific cause, the immunology screen and biopsy, and restarting medicines on recovery. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
