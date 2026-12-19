import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Oliguria and anuria: why urine output falls, how to tell appropriate oliguria from kidney failure and obstruction. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const oliguriaAnuria: TopicPage = {
  slug: "oliguria-anuria",
  vignette: {
    text:
      "You are called to the surgical ward at night. A 70-year-old man, two days after a bowel resection, has passed 15 mL of urine an hour through his catheter for the past 5 hours; he weighs 80 kg. For the last hour there has been none at all. Heart rate is 104, blood pressure 108/64 mmHg. His abdomen is mildly distended. His drain has produced 900 mL today.",
    question: "Why has his urine output fallen, and what is the very first thing to check?",
    reveal:
      "Oliguria: his output is below 0.5 mL/kg/hour. He is likely to be volume depleted (third-space and drain losses after surgery, tachycardia), so his kidneys are holding on to water appropriately and may progress to acute kidney injury. But a sudden drop to no urine in a catheterised patient is a blocked catheter until proven otherwise: flush or change it first. Then assess volume, give a fluid bolus if he is depleted, check U&E and potassium, and review medicines.",
  },
  summary: {
    beginner:
      "Oliguria means passing much less urine than normal; anuria means passing none. It happens when the body is short of fluid and the kidneys hold on to water, when the kidneys themselves are damaged, or when something is blocking the urine from getting out. A sudden stop in urine, especially with a catheter, is often a blockage.",
    student:
      "Oliguria in adults is commonly defined as urine output below 0.5 mL/kg/hour (used in AKI staging when sustained over 6 hours); anuria is complete or near-complete absence of urine. Causes: prerenal (hypovolaemia, sepsis, heart failure, liver failure, drugs that impair autoregulation), intrinsic (acute tubular necrosis, glomerulonephritis, interstitial nephritis), postrenal (bladder outlet obstruction, blocked catheter, bilateral ureteric obstruction). Complete anuria suggests obstruction, a blocked catheter, bilateral renal artery occlusion or severe rapidly progressive glomerulonephritis. Approach: check the catheter or scan the bladder, assess volume status, look for sepsis, review medicines and fluid balance, check U&E, potassium and venous gas, and dipstick the urine.",
    advanced:
      "Oliguria after surgery or injury is partly a normal stress response (ADH and aldosterone release), so low output alone does not prove hypovolaemia; repeated fluid boluses given only to chase urine output cause fluid overload. Conversely, normal urine output does not exclude AKI: non-oliguric AKI, as with aminoglycosides or lithium, keeps volume while GFR falls.",
  },
  normal: {
    beginner: "Adults usually pass between one and two litres of urine a day, more or less depending on what they drink.",
    student:
      "Urine output is glomerular filtrate minus tubular reabsorption. ADH and aldosterone fine-tune reabsorption, so output varies widely while GFR stays constant. A minimum volume is needed to excrete the daily solute load.",
    advanced: "The obligatory minimum urine volume depends on solute intake and maximum concentrating ability, which falls with age and kidney disease.",
  },
  keyPoints: [
    "Sudden anuria in a catheterised patient: check and flush the catheter first.",
    "Oliguria: under 0.5 mL/kg/hour; sustained over 6 hours meets AKI criteria.",
    "Assess volume before giving fluid; do not chase urine output with repeated boluses.",
    "Check potassium early.",
    "Scan the bladder; ultrasound the kidneys if obstruction is possible.",
  ],
  mechanism: [
    {
      id: "output",
      kind: "trigger",
      label: "Urine output is filtration minus reabsorption",
      why: {
        beginner: "The kidneys filter a lot of fluid and take most of it back; what is left is urine.",
        student: "Output falls if filtration falls, if reabsorption rises (appropriately), or if urine cannot leave.",
      },
      claims: ["KIP-OLIG-010"],
    },
    {
      id: "perf",
      kind: "process",
      label: "Low perfusion: kidneys conserve water and salt",
      from: [{ id: "output", verb: "falls when hypovolaemia, sepsis or heart failure cause", type: "causes" }],
      predict: "If the kidneys are holding on to water appropriately, will the urine be dilute or concentrated?",
      why: {
        beginner: "When the body is short of fluid, the kidneys make less, stronger urine.",
        student: "ADH and aldosterone maximise reabsorption; GFR falls if perfusion drops below the autoregulatory range.",
      },
      claims: ["KIP-OLIG-010"],
    },
    {
      id: "conc",
      kind: "lab",
      label: "Small volumes of concentrated urine, raised urea",
      from: [{ id: "perf", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Dark urine and blood tests showing the body is dry.",
        student: "High urine osmolality and low urinary sodium are classic but unreliable after diuretics or in chronic kidney disease.",
      },
      claims: ["KIP-OLIG-010"],
    },
    {
      id: "atn",
      kind: "process",
      label: "Kidney injury stops tubules working",
      from: [
        { id: "perf", verb: "if prolonged causes", type: "worsens" },
        { id: "output", verb: "falls when nephrotoxins or inflammation cause", type: "causes" },
      ],
      why: {
        beginner: "The kidney tissue is damaged and cannot make urine properly.",
        student: "Acute tubular necrosis, glomerulonephritis or interstitial nephritis; no longer corrected by fluid.",
      },
      claims: ["KIP-OLIG-010"],
    },
    {
      id: "obstruct",
      kind: "process",
      label: "Urine outflow is blocked, including a blocked catheter",
      from: [{ id: "output", verb: "stops when", type: "causes" }],
      why: {
        beginner: "Urine is made but cannot get out.",
        student: "Blocked or kinked catheter, prostatic enlargement, clots, pelvic tumour or bilateral ureteric obstruction.",
      },
      claims: ["KIP-OLIG-010"],
    },
    {
      id: "anuria",
      kind: "symptom",
      label: "Sudden complete anuria",
      from: [{ id: "obstruct", verb: "typically causes", type: "causes" }],
      why: "Prerenal and tubular causes usually reduce output gradually; complete sudden absence points to obstruction, or rarely to vascular occlusion or severe glomerulonephritis.",
      claims: ["KIP-OLIG-010"],
    },
    {
      id: "bladder",
      kind: "sign",
      label: "Palpable bladder or large residual on bladder scan",
      from: [{ id: "obstruct", verb: "is shown by", type: "reveals" }],
      why: "Retention below the bladder; relieved by catheterisation. Upper tract obstruction needs ultrasound to show hydronephrosis.",
      claims: ["KIP-OLIG-010", "KIP-OLIG-020"],
    },
    {
      id: "overload",
      kind: "complication",
      label: "Hyperkalaemia, acidosis and fluid overload",
      from: [
        { id: "atn", verb: "as excretion fails, leads to", type: "risk" },
        { id: "obstruct", verb: "if unrelieved, leads to", type: "risk" },
      ],
      why: {
        beginner: "Potassium, acid and fluid build up and can affect the heart and lungs.",
        student: "Especially if fluid keeps being given to a kidney that cannot respond; may need renal replacement therapy.",
      },
      claims: ["KIP-OLIG-020"],
    },
  ],
  mindMap: [
    { label: "Prerenal", items: ["Hypovolaemia", "Bleeding", "Sepsis", "Heart failure", "Liver failure", "NSAIDs, ACE inhibitors"] },
    { label: "Intrinsic", items: ["Acute tubular necrosis", "Glomerulonephritis", "Interstitial nephritis", "Rhabdomyolysis"] },
    { label: "Postrenal", items: ["Blocked catheter", "Prostatic enlargement", "Clot retention", "Bilateral ureteric obstruction"] },
    { label: "Not pathological", items: ["Postoperative stress response", "Low intake", "Output not recorded"] },
    { label: "Red flags", items: ["Sudden anuria", "Potassium high", "Pulmonary oedema", "Sepsis", "Rising creatinine"] },
    { label: "Key tests", items: ["Catheter check or bladder scan", "U&E and potassium", "Venous gas", "Urine dipstick", "Renal ultrasound"] },
  ],
  presentation: {
    symptoms: [
      { text: "Reduced or absent urine; check the fluid balance chart", node: "output" },
      { text: "Thirst, dizziness, vomiting or diarrhoea", node: "perf", presents: ["dehydration", "dizziness"] },
      { text: "Suprapubic pain and urge to void", node: "bladder", presents: ["urinary-symptoms"] },
      { text: "Breathlessness from fluid overload", node: "overload", presents: ["breathlessness"] },
      { text: "Ask: new medicines, contrast, surgery, bleeding, infection", node: "atn" },
    ],
    signs: [
      { text: "Tachycardia, hypotension, cool peripheries, dry mucosa", node: "perf", presents: ["low-blood-pressure", "shock-presentation"] },
      { text: "Palpable bladder", node: "bladder" },
      { text: "Raised jugular venous pressure, crackles, oedema", node: "overload", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Kinked, blocked or misplaced catheter", node: "obstruct" },
    ],
    labs: [
      { text: "Rising creatinine and urea", node: "atn", presents: ["acute-kidney-injury-presentation"] },
      { text: "High potassium, low bicarbonate", node: "overload", presents: ["electrolyte-abnormalities"] },
      { text: "Blood and protein on dipstick", node: "atn", presents: ["abnormal-urinalysis"] },
      { text: "Hydronephrosis on ultrasound", node: "obstruct" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Check the catheter (flush or change) or bladder scan if not catheterised",
        shows: {
          beginner: "Makes sure urine is not simply stuck.",
          student: "The quickest, commonest correctable cause on a ward.",
        },
        node: "bladder",
        claims: ["KIP-OLIG-020"],
      },
      { test: "Fluid balance chart, weight and volume assessment", shows: "Estimates losses and response to fluid.", node: "perf", claims: ["KIP-OLIG-020"] },
      { test: "U&E, potassium, venous gas, FBC, CRP; ECG if potassium is high", shows: "AKI, hyperkalaemia, acidosis, bleeding and sepsis.", node: "overload", claims: ["KIP-OLIG-020"] },
      { test: "Urine dipstick", shows: "Blood and protein suggest an intrinsic glomerular cause.", node: "atn", claims: ["KIP-OLIG-001", "KIP-OLIG-020"] },
    ],
    confirmatory: [
      { test: "Renal tract ultrasound", shows: "Hydronephrosis from upper tract or bladder outlet obstruction.", node: "obstruct", claims: ["KIP-OLIG-001", "KIP-OLIG-020"] },
    ],
    definitive: [
      { test: "Investigations for intrinsic disease (glomerular screen, creatine kinase, biopsy via nephrology)", shows: "Identifies a cause that needs specific treatment.", node: "atn", claims: ["KIP-OLIG-001", "KIP-OLIG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Flush or replace a catheter; catheterise for retention", claims: ["KIP-OLIG-020"] },
      { action: "Treat hyperkalaemia with ECG changes or a dangerous level", claims: ["KIP-OLIG-020"] },
      { action: "Hypovolaemia: intravenous crystalloid bolus and reassess perfusion, not just urine output", claims: ["KIP-OLIG-020"] },
    ],
    firstLine: [
      { action: "Treat sepsis and bleeding; stop nephrotoxic and 'sick day' medicines", claims: ["KIP-OLIG-002", "KIP-OLIG-020"] },
      { action: "Hourly urine output, fluid balance and daily U&E", claims: ["KIP-OLIG-020"] },
    ],
    definitive: [
      { action: "Relieve upper tract obstruction (urology); treat intrinsic kidney disease (nephrology)", claims: ["KIP-OLIG-001", "KIP-OLIG-020"] },
      { action: "Once euvolaemic and still oliguric: match fluid intake to losses and avoid overload", claims: ["KIP-OLIG-020"] },
    ],
    escalation: [
      { action: "Refractory hyperkalaemia, acidosis or pulmonary oedema with oliguria: critical care and nephrology for renal replacement therapy", claims: ["KIP-OLIG-001", "KIP-OLIG-020"] },
    ],
  },
  reasoning: [
    { answer: "Urine output is filtration minus reabsorption, tuned by ADH and aldosterone, and needs a clear drain." },
    { answer: "Perfusion falls, the kidney is injured, or outflow is blocked." },
    { answer: "Waste, potassium, acid and water are retained." },
    { answer: "Low or absent output on a chart, thirst or dehydration, a palpable bladder, or a rising creatinine." },
    { answer: "In order of likelihood on a ward: hypovolaemia, blocked catheter or retention, sepsis, drugs; dangerous: established AKI with hyperkalaemia, bilateral obstruction, rapidly progressive glomerulonephritis." },
    { answer: "Sudden anuria, hyperkalaemia, pulmonary oedema, sepsis, rapidly rising creatinine." },
    { answer: "Exclude a blocked catheter, treat life threats, assess volume, give fluid only if depleted, find the cause." },
    { answer: "Failure to respond to fluid, signs of overload or an active urine sediment shift care to restriction, nephrology and renal replacement." },
  ],
  twist: {
    change: "The catheter is flushed and drains nothing. After a 500 mL fluid bolus his heart rate settles but there is still no urine. His creatinine has doubled since the morning.",
    consequence: "He now has oliguric AKI that is not simply prerenal. Scan the kidneys for obstruction, avoid further boluses without evidence of depletion, check potassium closely, review nephrotoxins and contact the renal team.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a dehydrated patient passes small volumes of concentrated urine before their creatinine rises.",
      prompt: "What do the tubules do before GFR falls?",
      keyPoints: ["Volume depletion triggers ADH and aldosterone", "Tubules reabsorb more water and sodium", "Output falls with GFR initially preserved", "Creatinine rises only when GFR falls"],
      model: "Volume depletion releases ADH and aldosterone, so the tubules reclaim more water and sodium. Output falls and urine is concentrated while GFR is still held up by autoregulation; creatinine rises only once perfusion falls far enough to lower GFR.",
      rule: "Reabsorption falls first, filtration later.",
    },
    q2: {
      kind: "recognition",
      stem: "A catheterised patient's urine output drops from 60 mL/hour to zero in one hour. Observations are stable.",
      prompt: "What is the most likely cause and the first step?",
      keyPoints: ["Abrupt complete anuria", "Kidneys rarely stop that suddenly", "Blocked or kinked catheter", "Flush or change the catheter"],
      model: "A blocked or kinked catheter. Check the tubing, flush or change the catheter, and bladder scan before anything else.",
      answerLabel: "Blocked catheter",
      rule: "Sudden zero: check the tube.",
    },
    q3: {
      kind: "discrimination",
      stem: "An oliguric patient has blood 3+ and protein 3+ on dipstick and a new purpuric rash.",
      lead: "Which category of cause is most likely?",
      options: [
        { text: "Intrinsic (glomerular)", why: "Correct. Active sediment with rash suggests vasculitis or glomerulonephritis." },
        { text: "Prerenal", why: "Gives a bland dipstick.", errorType: "discrimination" },
        { text: "Postrenal", why: "Does not cause heavy proteinuria.", errorType: "discrimination" },
        { text: "Blocked catheter", why: "Does not explain the dipstick or rash.", errorType: "reading" },
        { text: "Normal postoperative response", why: "Does not produce an active sediment.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Dipstick every oliguric patient; an active sediment needs urgent nephrology input.",
      rule: "Active sediment: think glomerulus.",
    },
    q4: {
      kind: "investigation",
      stem: "A 76-year-old man has had no urine for 8 hours and lower abdominal discomfort. He is not catheterised.",
      lead: "What is the first investigation?",
      options: [
        { text: "Bladder scan", why: "Correct. Quickly detects retention, which is common and easily relieved." },
        { text: "CT KUB", why: "Not the first step.", errorType: "sequencing" },
        { text: "Kidney biopsy", why: "Premature.", errorType: "sequencing" },
        { text: "Urine osmolality", why: "Needs urine and does not detect retention.", errorType: "application" },
        { text: "Chest X-ray", why: "Does not address the cause.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Exclude retention first; prostatic obstruction is common in older men.",
      rule: "Scan the bladder first.",
    },
    q5: {
      kind: "management",
      stem: "An oliguric patient has received 3 litres of fluid. He now has crackles, raised JVP and oxygen saturation of 91% on air. Potassium is 6.2 mmol/L.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Stop fluid, treat overload and potassium, and contact nephrology and critical care", why: "Correct. He is overloaded with a kidney that is not responding." },
        { text: "Another fluid bolus", why: "Worsens pulmonary oedema.", errorType: "mechanism" },
        { text: "Observe for 24 hours", why: "Unsafe with overload and hyperkalaemia.", errorType: "threshold" },
        { text: "Start an ACE inhibitor", why: "Worsens potassium and GFR.", errorType: "knowledge" },
        { text: "Encourage oral fluids", why: "He is overloaded.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Fluid overload, hyperkalaemia and oliguria may need renal replacement therapy.",
      rule: "Do not chase urine with fluid.",
    },
  },
  levels: {
    "Urine output is filtration minus reabsorption": { beginner: "Urine is what the kidney does not take back" },
    "Low perfusion: kidneys conserve water and salt": { beginner: "Short of fluid, the kidneys save water" },
    "Small volumes of concentrated urine, raised urea": { beginner: "Little dark urine" },
    "Kidney injury stops tubules working": { beginner: "The kidney is damaged" },
    "Urine outflow is blocked, including a blocked catheter": { beginner: "Urine cannot get out" },
    "Sudden complete anuria": { beginner: "Urine stops suddenly" },
    "Palpable bladder or large residual on bladder scan": { beginner: "A full bladder" },
    "Hyperkalaemia, acidosis and fluid overload": { beginner: "Potassium, acid and fluid build up" },
  },
  enquiry: {
    opening: "Urine output is one of the oldest bedside measures, yet what it tells us about the kidney is limited.",
    questions: [
      {
        question: "Is low urine output after surgery a warning of kidney injury or just a normal stress response?",
        status: "debated",
        answer: {
          beginner: "After an operation the body naturally makes less urine. Sometimes that is harmless; sometimes it is the first sign of kidney damage.",
          student: "Surgery releases ADH and activates the renin-angiotensin system, reducing output even with normal perfusion. Oliguria alone predicts AKI less well than when combined with creatinine change.",
          advanced: "Studies differ on the threshold and duration of oliguria that predicts harm; aggressive fluid to correct output has been linked to overload without clear kidney benefit.",
        },
        discriminate: "Comparing outcomes when fluid is guided by urine output with fluid guided by perfusion markers.",
        limits: "Outcome studies are heterogeneous and the definitions of oliguria vary.",
        claims: ["KIP-OLIG-010"],
      },
    ],
  },
  sources: [S.ng253, S.ng148, S.ukGuidance, S.textbook],
  claims: [
    { id: "KIP-OLIG-010", text: "Urine output as filtration minus reabsorption; ADH and aldosterone; appropriate oliguria in hypovolaemia; prerenal, intrinsic and postrenal causes; sudden anuria suggesting obstruction; limits of urinary indices; postoperative stress response; non-oliguric AKI; debate on oliguria as a predictor of AKI. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KIP-OLIG-001", text: "Detect AKI by a creatinine rise of 26 micromol/L or more within 48 hours, a 50% or more rise known or presumed within 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours in adults (8 hours in children; children also a 25% fall in eGFR in 7 days); monitor creatinine, typically daily in hospital. Urine dipstick for blood, protein, leucocytes, nitrites and glucose as soon as AKI is suspected; think of nephritis if haematuria and proteinuria without infection or catheter trauma. Ultrasound not routinely when the cause is identified; within 6 hours if pyonephrosis suspected; within 24 hours if no cause found or at risk of obstruction. Refer upper tract obstruction to urology (immediately for pyonephrosis, obstructed solitary kidney, bilateral obstruction or complications); nephrostomy or stenting within 12 hours. Do not routinely offer loop diuretics (consider for fluid overload awaiting RRT or during recovery); do not offer low-dose dopamine. Refer immediately for RRT if hyperkalaemia, metabolic acidosis, uraemic complications, fluid overload or pulmonary oedema do not respond to medical management; discuss with nephrology within 24 hours for possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma, no clear cause, inadequate response, complications, stage 3 AKI, a transplant, or CKD stage 4 or 5.", source: "nice-ng148", locator: "Recommendations 1.3.1, 1.3.2, 1.4.2 to 1.4.6, 1.5.1 to 1.5.5, 1.5.8, 1.5.11, 1.5.15", review: "unreviewed" },
    { id: "KIP-OLIG-002", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "KIP-OLIG-020", text: "Oliguria threshold of 0.5 mL/kg/hour (6 hours for AKI staging); catheter check and bladder scan first; volume assessment and crystalloid bolus with reassessment; U&E, potassium, gas, dipstick and ultrasound; hyperkalaemia treatment; stopping nephrotoxins; avoiding fluid overload; escalation for renal replacement therapy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
