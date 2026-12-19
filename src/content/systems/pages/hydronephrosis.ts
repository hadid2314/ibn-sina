import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hydronephrosis and obstructive uropathy. Teaching draft, not clinically reviewed. Investigation and
 * management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const hydronephrosis: TopicPage = {
  slug: "hydronephrosis",
  vignette: {
    text:
      "A 74-year-old man has wet the bed several times this month. For two years his stream has been weak, he gets up four times a night and he dribbles afterwards. He has no pain. His lower abdomen is distended and dull to percussion up to the umbilicus, but pressing on it does not hurt. His creatinine is 412 micromol/L. Ultrasound shows both renal pelves and calyces dilated and a very full bladder.",
    question: "The blockage is below the bladder. Why are both kidneys swollen, and why is he not in pain?",
    reveal:
      "Bilateral hydronephrosis from chronic high-pressure urinary retention, most likely due to an enlarged prostate. The bladder has filled slowly over months, so it has stretched without pain, and the pressure has been transmitted up both ureters to the kidneys, where it opposes filtration. Night-time wetting is overflow. He needs a urethral catheter, close monitoring for a large diuresis afterwards, and later treatment of the prostate.",
  },
  summary: {
    beginner:
      "Hydronephrosis is swelling of the kidney's collecting system because urine cannot drain away. The block can be anywhere from the kidney to the urethra: a stone, an enlarged prostate, a narrowing or a tumour. Sudden blockage hurts; slow blockage may be silent. If it is not relieved, the back-pressure damages the kidney, and if the trapped urine is infected it is an emergency.",
    student:
      "Hydronephrosis is dilatation of the renal pelvis and calyces, usually from obstruction to urine flow (obstructive uropathy); with a dilated ureter it is hydroureteronephrosis. Unilateral causes lie at or above the ureteric orifice: stones, pelviureteric junction (PUJ) obstruction, ureteric stricture, urothelial tumour, external compression. Bilateral causes lie at or below the bladder or in the pelvis and retroperitoneum: prostatic enlargement, urethral stricture, neurogenic bladder, pelvic malignancy, retroperitoneal fibrosis. Ultrasound detects it; CT finds the cause. Relieve lower tract obstruction with a catheter and upper tract obstruction with a nephrostomy or ureteric stent, then treat the cause. An infected obstructed kidney needs urgent drainage and antibiotics.",
    advanced:
      "Dilatation and obstruction are not the same: a dilated system may be unobstructed (pregnancy, vesicoureteric reflux, a previously obstructed baggy system), and early or dehydrated obstruction may show little dilatation. A diuretic renogram separates the two by showing whether tracer drains. Unilateral obstruction usually leaves creatinine normal because the other kidney compensates, so a normal creatinine does not exclude a kidney at risk.",
  },
  normal: {
    beginner: "Urine made in the kidney collects in a funnel called the renal pelvis, and is squeezed down the ureter in waves to the bladder, which stores it at low pressure until it is emptied.",
    student:
      "Urine passes from collecting ducts to calyces, pelvis and ureter, propelled by peristalsis at low pressure. The ureter narrows at the PUJ, the pelvic brim and the vesicoureteric junction. The bladder fills at low pressure, and the oblique vesicoureteric junction prevents reflux.",
    advanced: "Net filtration pressure is small, so even a modest rise in pressure within Bowman's space, transmitted from the pelvis, reduces filtration substantially.",
  },
  keyPoints: [
    "Hydronephrosis is a finding, not a diagnosis: find the level and cause of obstruction.",
    "Unilateral: think ureter and above. Bilateral: think bladder outlet, pelvis or retroperitoneum.",
    "Fever with an obstructed kidney is a urological emergency needing drainage.",
    "Painless, with a large bladder and renal impairment: chronic high-pressure retention.",
    "After relief of bilateral obstruction, watch for post-obstructive diuresis.",
  ],
  mechanism: [
    {
      id: "block",
      kind: "trigger",
      label: "Obstruction to urine flow",
      why: {
        beginner: "Something blocks the passage: a stone, a narrowing, a growth pressing from outside, or an enlarged prostate.",
        student: "Within the lumen (stone, clot, sloughed papilla), in the wall (PUJ obstruction, stricture, urothelial tumour) or outside it (prostate, pelvic tumour, retroperitoneal fibrosis, the gravid uterus); or functional, as in neurogenic bladder.",
      },
      claims: ["KID-HYD-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Pressure rises above the block",
      from: [{ id: "block", verb: "traps urine, so", type: "causes" }],
      why: {
        beginner: "The kidney keeps making urine, which has nowhere to go, so pressure builds up behind the block.",
        student: "Continued urine production against an obstruction raises pressure in the ureter and pelvis. Below the bladder, the block affects both sides once bladder pressure exceeds what the vesicoureteric junctions can resist.",
      },
      claims: ["KID-HYD-010"],
    },
    {
      id: "dilate",
      kind: "lab",
      label: "Dilated pelvis and calyces on ultrasound",
      from: [{ id: "pressure", verb: "stretches the collecting system, seen as", type: "reveals" }],
      why: "The compliant pelvis and calyces dilate and the calyces lose their cupped shape. A dilated ureter places the block lower down.",
      claims: ["KID-HYD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Loin pain when obstruction is acute",
      from: [{ id: "pressure", verb: "if sudden stretches the renal capsule, causing", type: "causes" }],
      why: {
        beginner: "A sudden block stretches the kidney quickly and causes severe pain in the side. A block that develops over months stretches it slowly and may not hurt at all.",
        student: "Rapid distension of the pelvis and capsule, with ureteric spasm, gives severe loin to groin pain. Gradual obstruction allows accommodation and is often painless.",
      },
      claims: ["KID-HYD-010"],
    },
    {
      id: "gfr",
      kind: "process",
      label: "Filtration falls in the obstructed kidney",
      from: [{ id: "pressure", verb: "is transmitted to the tubules and opposes filtration, so", type: "causes" }],
      predict: "One kidney is completely obstructed and the other is healthy. What will the creatinine show?",
      why: {
        beginner: "Back-pressure pushes against the filters, and the kidney then reduces its own blood supply, so it filters less.",
        student: "Raised intratubular pressure lowers net filtration pressure; within hours renal blood flow also falls through afferent vasoconstriction.",
      },
      claims: ["KID-HYD-010"],
    },
    {
      id: "creatinine",
      kind: "lab",
      label: "Creatinine rises if both kidneys are affected",
      from: [{ id: "gfr", verb: "when bilateral, or in a single kidney, is shown by", type: "reveals" }],
      why: "With one healthy kidney the creatinine stays near normal, so renal impairment implies bilateral obstruction, a single functioning kidney or pre-existing disease.",
      claims: ["KID-HYD-010"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Infected obstructed kidney and sepsis",
      from: [{ id: "block", verb: "causes stasis, risking", type: "risk" }],
      why: {
        beginner: "Stagnant urine is easily infected, and the infection is trapped under pressure and spills into the blood.",
        student: "Stasis promotes infection; pus under pressure (pyonephrosis) seeds the bloodstream, and antibiotics penetrate poorly until the system is drained.",
      },
      claims: ["KID-HYD-010"],
    },
    {
      id: "atrophy",
      kind: "complication",
      label: "Cortical thinning and permanent loss of function",
      from: [{ id: "gfr", verb: "if prolonged leads to", type: "risk" }],
      why: "Sustained pressure and ischaemia cause tubular atrophy and interstitial fibrosis; the cortex thins on imaging.",
      claims: ["KID-HYD-010"],
    },
    {
      id: "diuresis",
      kind: "complication",
      label: "Post-obstructive diuresis after relief",
      from: [{ id: "gfr", verb: "once the block is relieved may be followed by", type: "risk" }],
      why: {
        beginner: "Once the block is released, the kidneys can pour out very large amounts of urine for a day or two and the person can become dry.",
        student: "Retained urea, sodium and water are excreted, and the injured tubules cannot concentrate urine. Usually self-limiting, but can cause hypovolaemia and electrolyte loss.",
      },
      claims: ["KID-HYD-010"],
    },
  ],
  mindMap: [
    { label: "Unilateral causes", items: ["Ureteric stone", "PUJ obstruction", "Ureteric stricture", "Urothelial tumour", "Compression by a pelvic or abdominal mass"] },
    { label: "Bilateral causes", items: ["Benign prostatic enlargement", "Urethral stricture", "Neurogenic bladder", "Cervical, bladder or prostate cancer", "Retroperitoneal fibrosis", "Posterior urethral valves in boys"] },
    { label: "Dilated but not obstructed", items: ["Pregnancy", "Vesicoureteric reflux", "After relief of obstruction"] },
    { label: "Drainage", items: ["Urethral or suprapubic catheter", "Percutaneous nephrostomy", "Retrograde ureteric (JJ) stent"] },
    { label: "Dangers", items: ["Infected obstructed kidney", "Obstructed single kidney", "Hyperkalaemia", "Post-obstructive diuresis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Loin pain when obstruction is acute", node: "pain", presents: ["loin-pain"] },
      { text: "No pain at all in slowly developing obstruction", node: "pain" },
      { text: "Weak stream, hesitancy, nocturia, dribbling or overflow incontinence", node: "block", presents: ["urinary-symptoms", "nocturnal-enuresis"] },
      { text: "Passing little or no urine", node: "gfr", presents: ["oliguria-anuria"] },
      { text: "Fever and rigors with loin pain", node: "infection", presents: ["fever"] },
    ],
    signs: [
      { text: "Loin tenderness or a ballotable kidney", node: "dilate", presents: ["abdominal-mass"] },
      { text: "Palpable, percussible bladder", node: "block", presents: ["abdominal-distension"] },
      { text: "Enlarged prostate on rectal examination, or a pelvic mass", node: "block", presents: ["pelvic-mass"] },
      { text: "Tachycardia, hypotension and fever in the infected obstructed kidney", node: "infection", presents: ["deteriorating-patient"] },
    ],
    labs: [
      { text: "Creatinine rises if both kidneys are affected", node: "creatinine", presents: ["acute-kidney-injury-presentation"] },
      { text: "Dilated pelvis and calyces on ultrasound", node: "dilate", presents: ["incidental-findings"] },
      { text: "Blood on dipstick with a stone; leucocytes and nitrites with infection", node: "infection", presents: ["abnormal-urinalysis"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Renal tract ultrasound and bladder scan",
        shows: {
          beginner: "Shows the swollen kidney and whether the bladder is full, without radiation.",
          student: "Confirms dilatation, whether it is unilateral or bilateral, cortical thickness and the bladder residual volume. First-line in pregnancy and children.",
        },
        node: "dilate",
        claims: ["KID-HYD-001", "KID-HYD-020"],
      },
      { test: "Urea and electrolytes, inflammatory markers, urinalysis and culture; blood cultures if febrile", shows: "Kidney function, potassium and evidence of infection.", node: "creatinine", claims: ["KID-HYD-020"] },
    ],
    confirmatory: [
      { test: "Non-contrast CT of kidneys, ureters and bladder", shows: "The level of obstruction and almost all stones; the usual test for suspected renal colic in adults.", node: "block", claims: ["KID-HYD-002", "KID-HYD-020"] },
      { test: "CT urogram or other contrast imaging when kidney function allows", shows: "Tumours, strictures and external compression.", node: "block", claims: ["KID-HYD-020"] },
    ],
    definitive: [
      { test: "Diuretic renogram (MAG3)", shows: "Each kidney's share of function and whether tracer drains after a diuretic: separates true obstruction from a dilated, unobstructed system, for example in suspected PUJ obstruction.", node: "gfr", claims: ["KID-HYD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Infected obstructed kidney: resuscitate, give intravenous antibiotics and arrange urgent decompression by nephrostomy or ureteric stent", claims: ["KID-HYD-001", "KID-HYD-020"] },
      { action: "Bladder outflow obstruction: urethral catheter, recording the volume drained; treat hyperkalaemia", claims: ["KID-HYD-020"] },
    ],
    firstLine: [
      { action: "Upper tract obstruction with renal impairment, a single kidney or uncontrolled pain: drain with a percutaneous nephrostomy or retrograde ureteric stent", claims: ["KID-HYD-001", "KID-HYD-020"] },
      { action: "After relief, monitor urine output, weight, fluid balance and electrolytes for post-obstructive diuresis, replacing fluid as needed", claims: ["KID-HYD-020"] },
      { action: "Analgesia for renal colic", claims: ["KID-HYD-002", "KID-HYD-020"] },
    ],
    definitive: [
      { action: "Treat the cause: stone removal, prostate surgery or medical treatment of prostatic enlargement, pyeloplasty for PUJ obstruction, dilatation or repair of strictures, oncological treatment or long-term stents for malignant obstruction", claims: ["KID-HYD-020"] },
    ],
    escalation: [
      { action: "Critical care and renal replacement therapy for sepsis or kidney failure that does not recover; follow-up imaging and kidney function to detect permanent damage", claims: ["KID-HYD-020"] },
    ],
  },
  reasoning: [
    { answer: "Urine drains from the kidney to the bladder at low pressure and is stored there without pushing back." },
    { answer: "A block anywhere along the route traps urine and raises the pressure above it." },
    { answer: "The collecting system dilates, filtration falls, stagnant urine becomes infected and, in time, the kidney scars." },
    { answer: "Severe loin pain if sudden; silently, or with voiding symptoms and renal impairment, if gradual." },
    { answer: "Work out the level: one side or both, ureter dilated or not, bladder full or empty; and remember dilatation without obstruction." },
    { answer: "Fever, a single kidney, anuria, hyperkalaemia or a rising creatinine." },
    { answer: "Drain first, at the right level; then find and remove the cause." },
    { answer: "Infection or renal impairment turns a problem that can wait into one needing drainage now." },
  ],
  twist: {
    change: "A 36-year-old woman with a known 7 mm ureteric stone and right hydronephrosis develops a temperature of 39.2 degrees C, rigors and a pulse of 124.",
    consequence: "This is now an infected obstructed kidney. Waiting for the stone to pass is no longer safe: she needs resuscitation, intravenous antibiotics and emergency decompression. The stone itself is dealt with later.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how obstruction of the ureter reduces glomerular filtration in that kidney.",
      prompt: "Follow the pressure back to Bowman's space, then consider blood flow.",
      keyPoints: ["Urine production continues against the block", "Pressure rises in pelvis and tubules", "Raised pressure in Bowman's space opposes filtration", "Later, afferent vasoconstriction reduces blood flow", "Prolonged: atrophy and fibrosis"],
      model: "The kidney continues to form urine, so pressure builds in the pelvis and is transmitted back along the tubules to Bowman's space, where it directly opposes glomerular capillary pressure and lowers net filtration. Within hours the kidney also constricts its afferent arterioles, reducing blood flow. If the obstruction persists, ischaemia and pressure cause tubular atrophy and fibrosis.",
      rule: "Back-pressure first, low blood flow second, scarring last.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old has episodes of severe left loin pain and vomiting a few hours after drinking several pints of beer. Between episodes he is well. Ultrasound shows a dilated left renal pelvis with a normal ureter.",
      prompt: "What is the likely cause, and which test shows whether the kidney is truly obstructed?",
      keyPoints: ["Intermittent loin pain after a fluid load", "Dilated pelvis, ureter not dilated", "Block at the pelviureteric junction", "PUJ obstruction", "Diuretic renogram"],
      model: "Pelviureteric junction obstruction. A high urine flow overwhelms the narrowed junction and distends the pelvis. A diuretic (MAG3) renogram shows delayed drainage and each kidney's share of function, which guides the decision for pyeloplasty.",
      answerLabel: "Pelviureteric junction obstruction",
      rule: "Dilated pelvis with a normal ureter: the block is at the junction.",
    },
    q3: {
      kind: "management",
      stem: "A 58-year-old woman with a right ureteric stone and hydronephrosis has a temperature of 38.9 degrees C, pulse 118 and blood pressure 92/54 mmHg. She has had fluids and intravenous antibiotics.",
      lead: "What is the most important next step?",
      options: [
        { text: "Urgent decompression with a nephrostomy or ureteric stent", why: "Correct. Infected urine under pressure must be drained; antibiotics alone are not enough." },
        { text: "Continue antibiotics for 48 hours and reassess", why: "Sepsis will progress while the system remains obstructed.", errorType: "sequencing" },
        { text: "Shock wave lithotripsy today", why: "Definitive stone treatment is deferred until the infection is controlled.", errorType: "sequencing" },
        { text: "Medical expulsive therapy and discharge", why: "Unsafe in an infected obstructed system.", errorType: "application" },
        { text: "Urethral catheter alone", why: "The block is in the ureter, above the bladder.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "An infected obstructed kidney is a urological emergency. Drainage controls the source; the stone is treated later.",
      rule: "Pus under pressure must be drained.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 64-year-old woman with previous treatment for cervical cancer has a creatinine of 380 micromol/L. Ultrasound shows bilateral hydronephrosis and hydroureter with an empty bladder.",
      lead: "Where is the obstruction most likely to be?",
      options: [
        { text: "Both lower ureters, in the pelvis", why: "Correct. Dilated ureters place the block low; an empty bladder places it above the bladder outlet." },
        { text: "The bladder outlet", why: "The bladder would be full.", errorType: "reading" },
        { text: "Both pelviureteric junctions", why: "The ureters would not be dilated.", errorType: "discrimination" },
        { text: "The urethra", why: "The bladder would be full.", errorType: "reading" },
        { text: "One renal pelvis", why: "Would not cause bilateral changes or this creatinine.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Pelvic malignancy or fibrosis after radiotherapy compresses both lower ureters. A catheter will not help; she needs nephrostomies or stents.",
      rule: "Empty bladder, both ureters dilated: the pelvis is the level.",
    },
    q5: {
      kind: "management",
      stem: "A man with chronic retention drains 1.8 litres on catheterisation. Over the next four hours he passes more than 250 mL of urine each hour.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Monitor urine output, blood pressure, weight and electrolytes, and replace fluid if he becomes depleted", why: "Correct. Post-obstructive diuresis is usually self-limiting but can cause hypovolaemia and electrolyte loss." },
        { text: "Clamp the catheter to stop the diuresis", why: "Reinstates the obstruction.", errorType: "mechanism" },
        { text: "Give furosemide", why: "Increases the losses.", errorType: "mechanism" },
        { text: "Remove the catheter and discharge him", why: "He will go back into retention and is at risk of dehydration.", errorType: "application" },
        { text: "Restrict all oral fluids", why: "Risks hypovolaemia while he is losing large volumes.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Excretion of retained solute and water with temporarily impaired tubular concentration. Replace only part of the output if needed, so as not to drive the diuresis.",
      rule: "After relief, measure what comes out.",
    },
  },
  levels: {
    "Obstruction to urine flow": { beginner: "Something blocks the urine" },
    "Pressure rises above the block": { beginner: "Pressure builds behind the block" },
    "Dilated pelvis and calyces on ultrasound": { beginner: "A scan shows the swollen kidney" },
    "Loin pain when obstruction is acute": { beginner: "Sudden blockage causes pain in the side" },
    "Filtration falls in the obstructed kidney": { beginner: "The blocked kidney filters less" },
    "Creatinine rises if both kidneys are affected": { beginner: "Blood tests worsen if both sides are blocked" },
    "Infected obstructed kidney and sepsis": { beginner: "Trapped urine can become infected" },
    "Cortical thinning and permanent loss of function": { beginner: "Long blockage scars the kidney" },
    "Post-obstructive diuresis after relief": { beginner: "A flood of urine after unblocking" },
  },
  enquiry: {
    opening: "When an obstructed kidney is finally drained, nobody can say with confidence how much of it will come back.",
    questions: [
      {
        question: "How long can a kidney be obstructed and still recover?",
        status: "unknown",
        answer: {
          beginner: "It varies. A kidney blocked for a few days usually recovers well. After many weeks some or all of the function may be lost for good, but it is hard to predict for one person.",
          student: "Recovery depends on how complete the obstruction was, how long it lasted, whether infection was present and how healthy the kidney was beforehand. Partial obstruction is tolerated far longer than complete obstruction. Function is therefore reassessed some weeks after drainage before deciding that a kidney is beyond saving.",
          advanced: "Time limits quoted in teaching derive largely from animal experiments with complete ligation and from case reports, and may not apply to the partial, fluctuating obstruction seen in patients. Cortical thickness and split function on a renogram give a guide but predict recovery imperfectly.",
        },
        discriminate: "Does renographic function measured after a period of drainage predict long-term outcome better than imaging appearances before drainage?",
        limits: "There are no controlled human data, since obstruction cannot ethically be left untreated.",
        claims: ["KID-HYD-010"],
      },
    ],
  },
  sources: [S.ng118, S.ng148, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-HYD-010", text: "Normal urine drainage, causes of unilateral and bilateral obstruction by level, pressure effects on glomerular filtration and renal blood flow, acute versus chronic presentation, chronic high-pressure retention, dilatation without obstruction, complications (infection and pyonephrosis, parenchymal atrophy, post-obstructive diuresis) and the uncertainty about recovery after relief. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-HYD-001", text: "Detect AKI by a creatinine rise of 26 micromol/L or more within 48 hours, a 50% or more rise known or presumed within 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours in adults (8 hours in children; children also a 25% fall in eGFR in 7 days); monitor creatinine, typically daily in hospital. Urine dipstick for blood, protein, leucocytes, nitrites and glucose as soon as AKI is suspected; think of nephritis if haematuria and proteinuria without infection or catheter trauma. Ultrasound not routinely when the cause is identified; within 6 hours if pyonephrosis suspected; within 24 hours if no cause found or at risk of obstruction. Refer upper tract obstruction to urology (immediately for pyonephrosis, obstructed solitary kidney, bilateral obstruction or complications); nephrostomy or stenting within 12 hours. Do not routinely offer loop diuretics (consider for fluid overload awaiting RRT or during recovery); do not offer low-dose dopamine. Refer immediately for RRT if hyperkalaemia, metabolic acidosis, uraemic complications, fluid overload or pulmonary oedema do not respond to medical management; discuss with nephrology within 24 hours for possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma, no clear cause, inadequate response, complications, stage 3 AKI, a transplant, or CKD stage 4 or 5.", source: "nice-ng148", locator: "Recommendations 1.3.1, 1.3.2, 1.4.2 to 1.4.6, 1.5.1 to 1.5.5, 1.5.8, 1.5.11, 1.5.15", review: "unreviewed" },
    { id: "KID-HYD-002", text: "NG118: suspected renal colic, urgent (within 24 hours) low-dose non-contrast CT in adults; ultrasound in pregnancy and first in children. Analgesia: NSAID by any route first, IV paracetamol if not suitable or insufficient, then consider opioids; no antispasmodics. Consider alpha-blockers for distal ureteric stones under 10 mm. Ureteric stone with colic: surgical treatment within 48 hours if pain not tolerated or stone unlikely to pass. Tables: renal under 10 mm offer SWL; 10 to 20 mm consider URS or SWL; over 20 mm offer PCNL. Ureteric under 10 mm offer SWL; 10 to 20 mm offer URS. Watchful waiting for asymptomatic renal stones under 5 mm. Measure serum calcium; consider stone analysis. Prevention: 2.5 to 3 L water, lemon juice, avoid carbonated drinks, salt 6 g or less, normal calcium; potassium citrate or thiazide for recurrent calcium oxalate stones.", source: "nice-ng118", locator: "Recommendations 1.1.1 to 1.1.3, 1.2.1 to 1.2.4, 1.3.1, 1.5.1 to 1.5.5 (tables 1 and 2), 1.7.1, 1.7.2, 1.8.1 to 1.8.5", review: "unreviewed" },
    { id: "KID-HYD-020", text: "Ultrasound and bladder scan as first tests, renal function, urinalysis and cultures, non-contrast CT for suspected stones, contrast imaging for other causes, diuretic renography; catheterisation for bladder outflow obstruction; nephrostomy or ureteric stent for upper tract obstruction; urgent decompression with antibiotics for an infected obstructed kidney; monitoring for post-obstructive diuresis; treatment of the underlying cause. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
