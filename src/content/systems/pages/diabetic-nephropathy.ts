import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Diabetic nephropathy (diabetic kidney disease). Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 */
export const diabeticNephropathy: TopicPage = {
  slug: "diabetic-nephropathy",
  vignette: {
    text:
      "A 57-year-old woman has had type 2 diabetes for 14 years. She feels well. At her annual review her blood pressure is 152/90 mmHg and HbA1c 69 mmol/mol. An early morning urine albumin:creatinine ratio is 18 mg/mmol, having been 9 mg/mmol last year and 2 mg/mmol three years ago. Her eGFR is 62 mL/min/1.73 m2, down from 78 two years ago. Urine dipstick shows no blood. Her last retinal screening reported background retinopathy.",
    question: "She has no symptoms. What is the leaking albumin telling you about her kidneys, her eyes and her heart?",
    reveal:
      "Diabetic kidney disease. Years of high glucose and pressure inside the glomerular capillaries have thickened and damaged the filter, which now leaks albumin; without treatment the leak grows and filtration falls. Retinopathy shows the same small-vessel process elsewhere, and albuminuria marks a high risk of heart attack and stroke. She needs an ACE inhibitor or angiotensin receptor blocker titrated to the highest tolerated dose, an SGLT2 inhibitor, tighter blood pressure and glucose control and a statin.",
  },
  summary: {
    beginner:
      "The kidneys contain about a million tiny filters each. Many years of high blood sugar and high blood pressure damage these filters. First they leak small amounts of protein into the urine, which causes no symptoms and is found only by testing. Later the kidneys clean the blood less well and can eventually fail. Finding the leak early matters because treatment at that stage slows the damage.",
    student:
      "Diabetic nephropathy is chronic kidney disease (CKD) caused by diabetes: persistent albuminuria, a progressive fall in estimated glomerular filtration rate (eGFR) and hypertension, usually with retinopathy. It is the commonest cause of kidney failure needing dialysis or transplantation in the UK. Mechanism: hyperglycaemia causes glomerular hyperfiltration and intraglomerular hypertension, basement membrane thickening, mesangial expansion and nodular glomerulosclerosis. Screen yearly with an early morning urine albumin:creatinine ratio (ACR) and eGFR; an ACR of 3 mg/mmol or more, confirmed on repeat, is abnormal. Treat with an ACE inhibitor or angiotensin receptor blocker (ARB), a sodium-glucose cotransporter 2 (SGLT2) inhibitor, blood pressure, glucose and lipid control, and avoid nephrotoxins. Refer when eGFR falls quickly, albuminuria is heavy or the picture is atypical.",
    advanced:
      "A substantial proportion of people with type 2 diabetes lose eGFR without significant albuminuria, reflecting vascular and tubulointerstitial disease, so both ACR and eGFR are needed. The classical sequence is hyperfiltration with a raised GFR, then moderately increased albuminuria, then overt proteinuria and falling GFR. Haematuria, absence of retinopathy in type 1 diabetes, rapid decline, nephrotic-range proteinuria of sudden onset, or systemic features should prompt a search for another kidney disease and consideration of biopsy.",
  },
  normal: {
    beginner:
      "Each kidney filter is a knot of tiny blood vessels. It lets water and waste through into the urine but holds back blood cells and proteins such as albumin.",
    student:
      "The glomerular filtration barrier is fenestrated endothelium, a negatively charged basement membrane and podocyte foot processes with slit diaphragms. Filtration pressure is set by the balance of afferent and efferent arteriolar tone; angiotensin II preferentially constricts the efferent arteriole.",
    advanced: "Tubuloglomerular feedback: sodium chloride delivery to the macula densa adjusts afferent tone. The proximal tubule reabsorbs filtered glucose with sodium through SGLT2.",
  },
  keyPoints: [
    "Diabetic kidney disease is silent: test ACR and eGFR every year.",
    "ACR of 3 mg/mmol or more on an early morning sample, confirmed on repeat, is abnormal.",
    "Albuminuria in diabetes: ACE inhibitor or ARB, titrated up, whatever the blood pressure.",
    "SGLT2 inhibitors slow progression and reduce cardiovascular events.",
    "Albuminuria is a marker of cardiovascular risk as well as kidney risk.",
    "Haematuria, no retinopathy, or a rapid fall in eGFR: think of another diagnosis.",
  ],
  mechanism: [
    {
      id: "glucose",
      kind: "trigger",
      label: "Long-standing hyperglycaemia, with hypertension",
      why: {
        beginner: "Many years of high sugar, made worse by high blood pressure, smoking and inherited risk.",
        student: "Risk rises with duration of diabetes, glycaemic exposure, blood pressure, smoking, dyslipidaemia, family history and ethnicity (higher in South Asian and Black populations).",
      },
      claims: ["EN-DN-010"],
    },
    {
      id: "hyperfiltration",
      kind: "process",
      label: "Glomerular hyperfiltration and raised capillary pressure",
      from: [{ id: "glucose", verb: "dilates the afferent arteriole and activates angiotensin II, causing", type: "causes" }],
      predict: "The proximal tubule reabsorbs more glucose and sodium together. What does the macula densa sense, and how does the afferent arteriole respond?",
      why: {
        beginner: "The filters are forced to work at too high a pressure, like a hose turned on full.",
        student: "Increased proximal glucose and sodium reabsorption reduces delivery to the macula densa, which dilates the afferent arteriole; angiotensin II constricts the efferent. Intraglomerular pressure and GFR rise.",
      },
      claims: ["EN-DN-010"],
    },
    {
      id: "structure",
      kind: "process",
      label: "Basement membrane thickening, mesangial expansion, podocyte loss",
      from: [
        { id: "hyperfiltration", verb: "strains the filter, causing", type: "causes" },
        { id: "glucose", verb: "glycates matrix proteins, adding to", type: "causes" },
      ],
      why: {
        beginner: "The filter wall thickens and scars, and the cells that seal it are lost.",
        student: "Advanced glycation end products, growth factors and mechanical stress cause matrix accumulation. Nodular glomerulosclerosis (Kimmelstiel-Wilson lesions) is characteristic; diffuse sclerosis is commoner.",
      },
      claims: ["EN-DN-010"],
    },
    {
      id: "albumin",
      kind: "lab",
      label: "Albuminuria: raised urine ACR",
      from: [{ id: "structure", verb: "lets albumin leak, shown by", type: "reveals" }],
      why: {
        beginner: "Small amounts of protein escape into the urine. A standard dipstick cannot detect the early leak, so a laboratory test is used.",
        student: "Moderately increased albuminuria (ACR 3 to 30 mg/mmol) is the earliest routine marker and is below the detection limit of a standard dipstick. It can regress with treatment.",
      },
      claims: ["EN-DN-010"],
    },
    {
      id: "tubule",
      kind: "process",
      label: "Tubulointerstitial inflammation and fibrosis",
      from: [{ id: "albumin", verb: "is toxic to tubular cells, driving", type: "worsens" }],
      why: "Filtered protein and ischaemia injure the tubules and interstitium; the degree of fibrosis tracks the loss of function. This is why reducing proteinuria is itself a treatment target.",
      claims: ["EN-DN-010"],
    },
    {
      id: "gfr",
      kind: "lab",
      label: "Progressive fall in eGFR",
      from: [{ id: "tubule", verb: "destroys nephrons, causing", type: "causes" }],
      why: "Remaining nephrons hyperfilter to compensate and are damaged in turn, so decline continues unless intraglomerular pressure is lowered.",
      claims: ["EN-DN-010"],
    },
    {
      id: "bp",
      kind: "sign",
      label: "Hypertension",
      from: [{ id: "gfr", verb: "retains sodium and activates renin-angiotensin, causing", type: "worsens" }],
      why: "Hypertension is both a cause and a consequence of the kidney disease and accelerates it.",
      claims: ["EN-DN-010"],
    },
    {
      id: "oedema",
      kind: "symptom",
      label: "Ankle swelling and frothy urine in advanced disease",
      from: [{ id: "albumin", verb: "when heavy lowers plasma albumin, causing", type: "causes" }],
      why: "Heavy proteinuria can reach the nephrotic range, with oedema and frothy urine. Symptoms appear late.",
      claims: ["EN-DN-010"],
    },
    {
      id: "outcome",
      kind: "complication",
      label: "Kidney failure and cardiovascular events",
      from: [
        { id: "gfr", verb: "progresses to", type: "causes" },
        { id: "albumin", verb: "marks a high risk of", type: "risk" },
      ],
      why: {
        beginner: "The kidneys may eventually fail, needing dialysis or a transplant. Even before that, the risk of heart attack and stroke is much higher.",
        student: "Many people with diabetic kidney disease die of cardiovascular disease before reaching kidney failure. Complications of CKD include anaemia, bone-mineral disorder, hyperkalaemia and acidosis.",
      },
      claims: ["EN-DN-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Duration of diabetes", "Poor glycaemic control", "Hypertension", "Smoking", "Family history", "Ethnicity"] },
    { label: "Stages", items: ["Hyperfiltration", "Moderately increased albuminuria", "Overt proteinuria", "Falling eGFR", "Kidney failure"] },
    { label: "Screening", items: ["Early morning ACR", "eGFR", "Blood pressure", "Retinal screening"] },
    { label: "Treatment", items: ["ACE inhibitor or ARB", "SGLT2 inhibitor", "Blood pressure control", "Glucose control", "Statin", "Stopping smoking"] },
    { label: "Atypical features", items: ["Haematuria", "No retinopathy", "Rapid decline", "Sudden nephrotic syndrome", "Short duration of diabetes"] },
  ],
  presentation: {
    symptoms: [
      { text: "None in early disease: found on annual screening", node: "albumin", presents: ["chronic-kidney-disease-presentation"], claims: ["EN-DN-010"] },
      { text: "Ankle swelling", node: "oedema", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Frothy urine", node: "oedema", presents: ["urinary-symptoms"] },
      { text: "Tiredness, poor appetite, itch and nausea in advanced disease", node: "outcome", presents: ["fatigue", "pruritus"] },
    ],
    signs: [
      { text: "Raised blood pressure", node: "bp", presents: ["high-blood-pressure"] },
      { text: "Pitting oedema", node: "oedema" },
      { text: "Diabetic retinopathy on fundoscopy or screening", node: "glucose" },
      { text: "Peripheral neuropathy and other complications of diabetes", node: "glucose" },
    ],
    labs: [
      { text: "Raised urine ACR on an early morning sample", node: "albumin", presents: ["abnormal-urinalysis"] },
      { text: "Falling eGFR; later anaemia, hyperkalaemia and raised phosphate", node: "gfr" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Early morning urine ACR, every year",
        shows: {
          beginner: "A laboratory urine test sensitive enough to find a small protein leak.",
          student: "An ACR of 3 mg/mmol or more is abnormal. Because exercise, fever, urinary infection, menstruation and heart failure raise it transiently, an abnormal result in the lower range is confirmed on a repeat early morning sample.",
        },
        node: "albumin",
        claims: ["EN-DN-001"],
      },
      { test: "Serum creatinine and eGFR, every year", shows: "Level and rate of change of kidney function; some people lose eGFR without albuminuria.", node: "gfr", claims: ["EN-DN-001"] },
    ],
    confirmatory: [
      { test: "Urine dipstick for blood, and urine culture if symptomatic", shows: "Haematuria suggests a different or additional kidney disease; infection can falsely raise ACR.", node: "albumin", claims: ["EN-DN-001", "EN-DN-020"] },
      { test: "Blood pressure, HbA1c, lipids, potassium and retinal screening result", shows: "Drivers of progression, safety for renin-angiotensin blockade and whether retinopathy accompanies the kidney disease.", node: "bp", claims: ["EN-DN-020"] },
    ],
    definitive: [
      { test: "Renal ultrasound when the picture is atypical or eGFR is falling quickly", shows: "Kidney size and obstruction; kidneys are often normal-sized or large in diabetic disease.", node: "gfr", claims: ["EN-DN-001", "EN-DN-020"] },
      { test: "Kidney biopsy, only when another diagnosis is suspected", shows: "Basement membrane thickening, mesangial expansion and nodular glomerulosclerosis, or an alternative disease. The diagnosis is usually clinical.", node: "structure", claims: ["EN-DN-001", "EN-DN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "During dehydrating illness (vomiting, diarrhoea, fever): temporarily withhold ACE inhibitor or ARB, SGLT2 inhibitor, metformin, diuretics and NSAIDs, and restart on recovery", claims: ["EN-DN-020"] },
      { action: "Treat hyperkalaemia, fluid overload or acute kidney injury as emergencies in their own right", claims: ["EN-DN-020"] },
    ],
    firstLine: [
      { action: "ACE inhibitor or ARB (not both together), titrated to the highest licensed dose tolerated, for confirmed albuminuria even if blood pressure is normal", detail: "Check creatinine and potassium one to two weeks after starting and after each dose increase. A small rise in creatinine is expected. Avoid in pregnancy.", claims: ["EN-DN-002", "EN-DN-020"] },
      { action: "SGLT2 inhibitor in addition, where kidney function allows", claims: ["EN-DN-002", "EN-DN-020"] },
      { action: "Blood pressure control, statin, stopping smoking, weight and salt reduction", claims: ["EN-DN-002", "EN-DN-020"] },
    ],
    definitive: [
      { action: "Individualised glycaemic control, adjusting medicines as eGFR falls: review metformin dose and stop it at low eGFR; reduce insulin and sulfonylurea doses because hypoglycaemia risk rises", claims: ["EN-DN-020"] },
      { action: "Avoid nephrotoxins (NSAIDs; care with contrast) and manage CKD complications: anaemia, bone-mineral disorder, acidosis", claims: ["EN-DN-020"] },
    ],
    escalation: [
      { action: "Refer to nephrology for a rapid or sustained fall in eGFR, low eGFR, heavy albuminuria, uncontrolled hypertension on several agents, or features suggesting non-diabetic kidney disease", claims: ["EN-DN-002", "EN-DN-020"] },
      { action: "Advanced disease: timely preparation for dialysis, transplantation (kidney alone or with pancreas in selected people with type 1 diabetes) or conservative care", claims: ["EN-DN-020"] },
    ],
  },
  reasoning: [
    { answer: "The glomerulus filters plasma at a pressure set by afferent and efferent arteriolar tone and holds back albumin." },
    { answer: "Hyperglycaemia raises pressure and flow within the glomerulus and chemically damages the filter, which thickens, scars and loses podocytes." },
    { answer: "Albumin leaks, tubules scar, nephrons are lost, eGFR falls and blood pressure rises, each accelerating the others." },
    { answer: "Silently: a rising ACR or falling eGFR at annual review, with hypertension and usually retinopathy. Oedema and uraemic symptoms are late." },
    { answer: "Hypertensive or renovascular disease, glomerulonephritis, obstruction, recurrent infection, myeloma, and transient albuminuria from infection, exercise or heart failure." },
    { answer: "Hyperkalaemia, acute kidney injury during intercurrent illness, fluid overload, and features that the disease is not diabetic: haematuria, rapid decline, systemic illness." },
    { answer: "Lower intraglomerular pressure with renin-angiotensin blockade and an SGLT2 inhibitor, control blood pressure, glucose and lipids, and avoid further insults." },
    { answer: "Potassium and creatinine after starting an ACE inhibitor decide whether it continues; a falling eGFR changes which glucose-lowering drugs are safe; atypical features send the patient for a renal opinion." },
  ],
  twist: {
    change: "The same woman has had diabetes for only two years, has no retinopathy, and her dipstick shows 3+ blood with protein. Her eGFR has fallen from 78 to 41 in four months.",
    consequence: "This does not fit diabetic nephropathy: the course is too fast, there is haematuria and the eyes are clear. She needs urgent nephrology assessment for another cause such as glomerulonephritis or vasculitis, probably including a biopsy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an ACE inhibitor protects the kidney in diabetes, and why the creatinine may rise slightly when it is started.",
      prompt: "Which arteriole does angiotensin II constrict most?",
      keyPoints: ["Angiotensin II constricts the efferent arteriole", "Blocking it dilates the efferent arteriole", "Intraglomerular pressure falls", "Less albumin leak and less glomerular injury", "GFR dips slightly at first because filtration pressure is lower"],
      model: "Angiotensin II preferentially constricts the efferent arteriole, maintaining pressure inside the glomerulus. An ACE inhibitor relaxes it, lowering intraglomerular pressure, so less albumin is forced through and the filter is spared. Because filtration pressure falls, GFR drops a little at first and creatinine rises modestly; this is expected and is the mechanism of long-term protection.",
      rule: "Open the exit, lower the pressure, save the filter.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with type 1 diabetes for 20 years has an ACR of 45 mg/mmol on two early morning samples, blood pressure 144/88 mmHg, proliferative retinopathy treated by laser, eGFR 58 and no blood on dipstick.",
      prompt: "What is the diagnosis, and is a kidney biopsy needed?",
      keyPoints: ["Long duration of diabetes", "Persistent albuminuria", "Retinopathy present", "No haematuria", "Clinical diagnosis without biopsy"],
      model: "Diabetic nephropathy. Long-standing diabetes, persistent albuminuria, accompanying retinopathy and a bland urine make the diagnosis clinically; biopsy is reserved for atypical features.",
      answerLabel: "Diabetic nephropathy; no biopsy",
      rule: "Long diabetes, albuminuria, retinopathy, no blood: diabetic kidney disease.",
    },
    q3: {
      kind: "investigation",
      stem: "A 49-year-old woman with type 2 diabetes has a first ACR of 6 mg/mmol on a random afternoon sample taken at her review. She cycled to the surgery.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Repeat the ACR on an early morning sample", why: "Correct. Exercise and posture raise albumin excretion; confirmation is needed before labelling." },
        { text: "Start an ACE inhibitor today", why: "Treatment follows confirmed, persistent albuminuria.", errorType: "sequencing" },
        { text: "Refer for kidney biopsy", why: "Not indicated for mild albuminuria in typical diabetes.", errorType: "application" },
        { text: "Reassure; the value is too low to matter", why: "A value of 3 mg/mmol or more is abnormal if confirmed.", errorType: "threshold" },
        { text: "Arrange a 24-hour urine protein collection", why: "Cumbersome and unnecessary; ACR is the standard test.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Transient rises follow exercise, fever, infection and menstruation. An early morning sample avoids postural and exertional effects.",
      rule: "Abnormal ACR: confirm on an early morning sample.",
    },
    q4: {
      kind: "management",
      stem: "A 60-year-old man with type 2 diabetes has a confirmed ACR of 22 mg/mmol. His blood pressure is 126/78 mmHg, eGFR 71 and potassium 4.4 mmol/L. He takes metformin and atorvastatin.",
      lead: "Which medicine should be started for his kidneys?",
      options: [
        { text: "An ACE inhibitor", why: "Correct. Indicated for albuminuria in diabetes even with normal blood pressure." },
        { text: "Amlodipine", why: "Lowers systemic pressure but does not specifically lower intraglomerular pressure, and his blood pressure is normal.", errorType: "mechanism" },
        { text: "No new medicine, since blood pressure is normal", why: "The indication is albuminuria, not blood pressure.", errorType: "application" },
        { text: "An ACE inhibitor and an ARB together", why: "The combination increases hyperkalaemia and acute kidney injury without added benefit.", errorType: "knowledge" },
        { text: "Furosemide", why: "No fluid overload and no protective effect on the kidney.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Renin-angiotensin blockade reduces albuminuria and slows progression independently of systemic blood pressure. An SGLT2 inhibitor would also be offered.",
      rule: "Diabetes with albuminuria: ACE inhibitor or ARB, whatever the blood pressure.",
    },
    q5: {
      kind: "management",
      stem: "A woman with diabetic kidney disease starts ramipril. Two weeks later her creatinine has risen from 102 to 118 micromol/L and potassium is 5.1 mmol/L. She is well.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Continue ramipril and recheck blood tests", why: "Correct. A modest rise in creatinine is expected and potassium is acceptable." },
        { text: "Stop ramipril permanently", why: "The change is within the expected range; stopping loses the benefit.", errorType: "threshold" },
        { text: "Switch to an ARB", why: "Same haemodynamic effect; no advantage for this finding.", errorType: "mechanism" },
        { text: "Add spironolactone", why: "Would raise potassium further.", errorType: "application" },
        { text: "Arrange urgent renal artery imaging", why: "Considered for a large rise in creatinine, not a small one.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A small early rise in creatinine reflects the fall in glomerular pressure. A large rise or significant hyperkalaemia prompts dose reduction or stopping and a search for volume depletion, NSAIDs or renal artery stenosis.",
      rule: "Small creatinine rise on an ACE inhibitor: expected; large rise: investigate.",
    },
  },
  levels: {
    "Long-standing hyperglycaemia, with hypertension": { beginner: "Years of high sugar and high blood pressure" },
    "Glomerular hyperfiltration and raised capillary pressure": { beginner: "Kidney filters under too much pressure" },
    "Basement membrane thickening, mesangial expansion, podocyte loss": { beginner: "The filter thickens and scars" },
    "Albuminuria: raised urine ACR": { beginner: "Protein leaks into the urine" },
    "Tubulointerstitial inflammation and fibrosis": { beginner: "Scarring spreads through the kidney" },
    "Progressive fall in eGFR": { beginner: "The kidneys clean the blood less well" },
    "Hypertension": { beginner: "Blood pressure rises" },
    "Ankle swelling and frothy urine in advanced disease": { beginner: "Swollen ankles and frothy urine" },
    "Kidney failure and cardiovascular events": { beginner: "Kidney failure, heart attack and stroke" },
  },
  enquiry: {
    opening: "A medicine designed to lower blood sugar by making the kidney lose glucose turned out to protect the kidney itself.",
    questions: [
      {
        question: "How do SGLT2 inhibitors protect the kidney when they barely lower glucose in people with reduced kidney function?",
        status: "emerging",
        answer: {
          beginner: "These tablets stop the kidney reabsorbing sugar and salt. More salt then reaches a sensor in the kidney, which responds by narrowing the vessel feeding each filter, so the pressure inside the filter falls.",
          student: "Blocking proximal sodium-glucose reabsorption increases sodium chloride delivery to the macula densa, restoring tubuloglomerular feedback and constricting the afferent arteriole. Intraglomerular pressure and hyperfiltration fall, complementing the efferent dilatation produced by renin-angiotensin blockade. An early small dip in eGFR is followed by slower long-term decline.",
          advanced: "Kidney and heart failure benefits appear in people without diabetes and at eGFR levels where the glucose-lowering effect is small, so glycaemia cannot be the main mechanism. Additional proposals include reduced tubular oxygen demand, a shift in fuel use towards ketones, natriuresis and effects on inflammation; their relative contributions are unsettled.",
        },
        discriminate: "If the benefit is haemodynamic, the size of the initial eGFR dip should predict later protection; if metabolic, markers of tubular hypoxia or fuel use should track it better.",
        limits: "Mechanistic studies in humans are small, and outcome trials were not designed to separate mechanisms.",
        claims: ["EN-DN-010", "EN-DN-020"],
      },
    ],
  },
  sources: [S.ng203, S.ng17, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-DN-010", text: "Glomerular filtration barrier, arteriolar control of filtration pressure and tubuloglomerular feedback; hyperfiltration, basement membrane thickening, mesangial expansion and nodular glomerulosclerosis in diabetes; natural history from albuminuria to falling GFR; non-albuminuric disease; hypertension as cause and consequence; cardiovascular risk; features suggesting non-diabetic kidney disease; proposed mechanisms of SGLT2 inhibitor benefit. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-DN-001", text: "NICE NG17 (type 1 diabetes in adults): once a year ask for an early morning urine sample for albumin:creatinine ratio (urine albumin concentration alone is a poor alternative) and measure eGFR at the same time. Suspect other renal disease if progressive retinopathy is absent, blood pressure is particularly high, proteinuria develops suddenly, there is significant haematuria, or the person is systemically unwell. Maintain blood pressure targets, advise avoiding a high-protein diet, and manage kidney disease in line with the chronic kidney disease guideline.", source: "nice-ng17", locator: "Recommendations 1.14.8 to 1.14.13", review: "unreviewed" },
    { id: "EN-DN-002", text: "NICE NG203: Renal ultrasound indications; BP targets by ACR (below 140/90 if ACR under 70, below 130/80 if 70 or more); ACE inhibitor or ARB thresholds (diabetes ACR 3 or more; no diabetes ACR 70 or more; hypertension with ACR above 30); potassium and eGFR checks before and 1 to 2 weeks after; potassium above 5.0 do not routinely start, 6.0 stop; accept eGFR fall under 25% or creatinine rise under 30%; no dual RAS blockade; SGLT2 inhibitor criteria; finerenone; antiplatelets for secondary prevention; referral criteria including the Kidney Failure Risk Equation above 5% at 5 years.", source: "nice-ng203", locator: "Recommendations 1.2.5, 1.5.5, 1.6.1 to 1.6.23", review: "unreviewed" },
    { id: "EN-DN-020", text: "Threshold of 3 mg/mmol and confirmation on repeat; creatinine and potassium monitoring; glucose and lipid management; dose adjustment of glucose-lowering drugs; sick day withholding of medicines; avoiding nephrotoxins; renal replacement planning. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
