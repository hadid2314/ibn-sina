import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Chronic kidney disease. Teaching draft, not clinically reviewed. Investigation and management points come from
 * general UK teaching and have not yet been checked against UK guidance. Dialysis and transplantation are on the
 * end stage renal disease page.
 */
export const chronicKidneyDisease: TopicPage = {
  slug: "chronic-kidney-disease",
  vignette: {
    text:
      "A 61-year-old man has had type 2 diabetes for 16 years and high blood pressure for ten. He feels more tired than he used to and his ankles swell by evening. Annual review bloods show an estimated glomerular filtration rate of 38 mL/min/1.73 m2 (41 four months ago), a urine albumin to creatinine ratio of 62 mg/mmol and a haemoglobin of 102 g/L with normal-sized red cells.",
    question: "He passes plenty of urine and has no pain. How can his kidneys be failing, and why is he anaemic?",
    reveal:
      "Chronic kidney disease, stage G3b A3, from diabetes and hypertension. Nephrons have been lost gradually; the survivors filter harder to make up the difference, which keeps him well for years but damages them in turn and lets albumin leak. The failing kidney also makes less erythropoietin, hence the anaemia. Treatment slows the loss: blood pressure control, an ACE inhibitor or angiotensin receptor blocker, an SGLT2 inhibitor, a statin and avoiding nephrotoxic medicines.",
  },
  summary: {
    beginner:
      "Chronic kidney disease is a slow, usually permanent loss of kidney function, most often caused by diabetes or high blood pressure. There are no symptoms for a long time, so it is found by blood and urine tests. The main danger for most people is heart attack and stroke rather than needing dialysis. Treatment protects the remaining kidney and the heart.",
    student:
      "Chronic kidney disease (CKD) is abnormal kidney function or structure present for more than 3 months: an estimated glomerular filtration rate (eGFR) below 60 mL/min/1.73 m2, or markers of damage such as albuminuria, haematuria or structural abnormality. Classify by eGFR (G1 90 or more, G2 60 to 89, G3a 45 to 59, G3b 30 to 44, G4 15 to 29, G5 below 15) and albumin to creatinine ratio, ACR (A1 below 3, A2 3 to 30, A3 above 30 mg/mmol). Main causes: diabetes, hypertension, glomerulonephritis, polycystic kidney disease, obstruction. Slow progression with blood pressure control, an ACE inhibitor or angiotensin receptor blocker (ARB) when albuminuria is significant, and an SGLT2 inhibitor; give a statin; manage anaemia, mineral and bone disorder and acidosis; refer advanced or rapidly progressing disease.",
    advanced:
      "Creatinine-based eGFR assumes steady state and average muscle mass, so it misleads in amputees, bodybuilders, frailty and acute illness; cystatin C is an alternative. Albuminuria predicts both progression and cardiovascular events independently of eGFR, which is why the two are combined in staging. A small early fall in eGFR on renin-angiotensin blockade or an SGLT2 inhibitor reflects lower intraglomerular pressure and is associated with long-term protection, not harm.",
  },
  normal: {
    beginner: "Each kidney has about a million tiny filters. Besides making urine, the kidneys control blood pressure, salt, potassium and acid, activate vitamin D and make the hormone that tells the bone marrow to produce red cells.",
    student:
      "The kidney excretes nitrogenous waste, regulates sodium, water, potassium and hydrogen ions, produces erythropoietin and renin, and converts 25-hydroxyvitamin D to active 1,25-dihydroxyvitamin D. GFR declines slowly with age.",
    advanced: "Nephron number is fixed at birth. Functional reserve means that half the nephron mass can be lost with little change in creatinine.",
  },
  keyPoints: [
    "CKD needs two abnormal results at least 3 months apart: eGFR below 60 or a marker of kidney damage.",
    "Stage with both eGFR (G) and ACR (A): albuminuria matters as much as filtration.",
    "Most people with CKD die of cardiovascular disease, not kidney failure.",
    "Slow progression: blood pressure, ACE inhibitor or ARB, SGLT2 inhibitor; add a statin.",
    "Complications appear from G3b onwards: anaemia, bone disease, acidosis, hyperkalaemia, fluid retention.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Diabetes, hypertension or primary kidney disease",
      why: {
        beginner: "High sugar and high pressure slowly damage the kidney's filters; some inherited and immune diseases do the same.",
        student: "Diabetic kidney disease and hypertensive nephrosclerosis are the commonest causes; others are glomerulonephritis, polycystic kidney disease, chronic obstruction and reflux, and repeated acute kidney injury.",
      },
      claims: ["KID-CKD-010"],
    },
    {
      id: "loss",
      kind: "process",
      label: "Nephrons are lost",
      from: [{ id: "cause", verb: "scars and destroys", type: "causes" }],
      why: {
        beginner: "Damaged filters scar over and stop working. They are not replaced.",
        student: "Glomerulosclerosis and tubulointerstitial fibrosis reduce the number of working nephrons irreversibly.",
      },
      claims: ["KID-CKD-010"],
    },
    {
      id: "hyperfiltration",
      kind: "compensation",
      label: "Remaining nephrons hyperfilter",
      from: [{ id: "loss", verb: "forces", type: "compensates" }],
      predict: "The surviving filters each take on more work at higher pressure. What will that do to them over years?",
      why: {
        beginner: "The filters that are left work harder to keep up. This hides the problem for years but wears them out faster.",
        student: "Single-nephron GFR rises through raised glomerular capillary pressure, driven partly by angiotensin II. Total GFR is maintained at first, but the pressure injures the remaining glomeruli, so loss accelerates.",
      },
      claims: ["KID-CKD-010"],
    },
    {
      id: "albumin",
      kind: "lab",
      label: "Albuminuria",
      from: [{ id: "hyperfiltration", verb: "damages the filter barrier, shown by", type: "reveals" }],
      why: {
        beginner: "Protein leaks into the urine through the strained filters. It is an early warning sign.",
        student: "Raised intraglomerular pressure and podocyte injury let albumin through. A raised ACR marks kidney damage, predicts progression and cardiovascular risk, and is itself toxic to the tubules.",
      },
      claims: ["KID-CKD-010"],
    },
    {
      id: "egfr",
      kind: "lab",
      label: "eGFR falls, creatinine rises",
      from: [
        { id: "loss", verb: "eventually outstrips compensation, shown by", type: "reveals" },
        { id: "hyperfiltration", verb: "speeds the decline in", type: "worsens" },
      ],
      why: "Once reserve is exhausted, measured filtration falls steadily. Sustained over 3 months, this defines CKD.",
      claims: ["KID-CKD-010"],
    },
    {
      id: "anaemia",
      kind: "symptom",
      label: "Tiredness from renal anaemia",
      from: [{ id: "loss", verb: "reduces erythropoietin, causing", type: "causes" }],
      why: {
        beginner: "The kidneys make less of the hormone that tells the marrow to produce red cells, so the blood count falls.",
        student: "Normochromic normocytic anaemia from erythropoietin deficiency, often with functional iron deficiency from inflammation.",
      },
      claims: ["KID-CKD-010"],
    },
    {
      id: "bone",
      kind: "complication",
      label: "Mineral and bone disorder",
      from: [{ id: "egfr", verb: "retains phosphate and lowers active vitamin D, causing", type: "causes" }],
      why: {
        beginner: "Phosphate builds up and vitamin D is not activated, so calcium falls and the parathyroid glands overwork, weakening bone.",
        student: "Phosphate retention and reduced 1-alpha hydroxylation lower calcium and stimulate parathyroid hormone: secondary hyperparathyroidism, renal bone disease and vascular calcification.",
      },
      claims: ["KID-CKD-010"],
    },
    {
      id: "fluid",
      kind: "sign",
      label: "Hypertension and oedema",
      from: [{ id: "egfr", verb: "retains salt and water, causing", type: "causes" }],
      why: "Sodium retention and renin release raise blood pressure, which in turn damages the kidney further.",
      claims: ["KID-CKD-010"],
    },
    {
      id: "cvd",
      kind: "complication",
      label: "Cardiovascular disease and kidney failure",
      from: [
        { id: "fluid", verb: "with vascular calcification drives", type: "risk" },
        { id: "albumin", verb: "marks a high risk of", type: "risk" },
      ],
      why: {
        beginner: "Heart attacks, strokes and heart failure are much more common with kidney disease. A minority go on to need dialysis or a transplant.",
        student: "Hypertension, left ventricular hypertrophy, calcification, anaemia and dyslipidaemia make cardiovascular death more likely than reaching kidney failure for most people with CKD.",
      },
      claims: ["KID-CKD-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Diabetes", "Hypertension", "Glomerulonephritis", "Polycystic kidney disease", "Obstruction and reflux", "Renovascular disease", "Long-term lithium or NSAIDs"] },
    { label: "Staging", items: ["G1 to G5 by eGFR", "A1 to A3 by ACR", "Three months apart"] },
    { label: "Complications", items: ["Renal anaemia", "Secondary hyperparathyroidism", "Metabolic acidosis", "Hyperkalaemia", "Fluid overload", "Cardiovascular disease"] },
    { label: "Slowing progression", items: ["Blood pressure control", "ACE inhibitor or ARB", "SGLT2 inhibitor", "Glycaemic control", "Stopping smoking", "Avoiding NSAIDs"] },
    { label: "Uraemic symptoms (late)", items: ["Nausea and anorexia", "Itch", "Restless legs", "Cramps", "Poor concentration"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: found on routine testing of people at risk", node: "egfr", presents: ["chronic-kidney-disease-presentation"] },
      { text: "Tiredness from renal anaemia", node: "anaemia", presents: ["fatigue"] },
      { text: "Itch, nausea, poor appetite and restless legs in advanced disease", node: "egfr", presents: ["pruritus", "nausea"] },
      { text: "Nocturia and frothy urine", node: "albumin", presents: ["urinary-symptoms"] },
      { text: "Bone pain in advanced disease", node: "bone", presents: ["bone-pain"] },
    ],
    signs: [
      { text: "Hypertension and oedema", node: "fluid", presents: ["high-blood-pressure", "peripheral-oedema-and-ankle-swelling"] },
      { text: "Pallor", node: "anaemia", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Signs of the cause: diabetic retinopathy, palpable polycystic kidneys, palpable bladder", node: "cause", presents: ["abdominal-mass"] },
    ],
    labs: [
      { text: "eGFR falls, creatinine rises", node: "egfr" },
      { text: "Albuminuria", node: "albumin", presents: ["abnormal-urinalysis"] },
      { text: "Normocytic anaemia", node: "anaemia", presents: ["anaemia-presentation"] },
      { text: "Raised phosphate and parathyroid hormone, low or normal calcium, low bicarbonate, raised potassium", node: "bone", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "eGFR from serum creatinine, repeated to confirm",
        shows: {
          beginner: "An estimate of how well the kidneys filter. One low result is not enough; it must stay low for three months.",
          student: "A new eGFR below 60 is repeated within two weeks to exclude acute kidney injury, and again after 3 months to confirm chronicity. Interpret with care at extremes of muscle mass.",
        },
        node: "egfr",
        claims: ["KID-CKD-020"],
      },
      { test: "Early morning urine ACR and dipstick for haematuria", shows: "Quantifies albuminuria for staging and treatment decisions; haematuria suggests glomerular or urological disease.", node: "albumin", claims: ["KID-CKD-020"] },
      { test: "Blood pressure, HbA1c, lipids, full blood count", shows: "Cause, cardiovascular risk and anaemia.", node: "cause", claims: ["KID-CKD-020"] },
    ],
    confirmatory: [
      { test: "Renal tract ultrasound in defined groups", shows: "Small scarred kidneys in long-standing disease, cysts, or obstruction. Offered for accelerated progression, visible or persistent invisible haematuria, obstructive symptoms, a family history of polycystic kidney disease (over age 20), eGFR below 30 (G4 or G5), or when a nephrologist plans a biopsy.", node: "loss", claims: ["KID-CKD-001"] },
      { test: "Calcium, phosphate, parathyroid hormone, vitamin D and bicarbonate in G4 and G5", shows: "Mineral and bone disorder and acidosis.", node: "bone", claims: ["KID-CKD-020"] },
    ],
    definitive: [
      { test: "Renal biopsy when the cause is unclear and would change treatment", shows: "Histological diagnosis, for example glomerulonephritis. Not needed for typical diabetic or hypertensive disease.", node: "cause", claims: ["KID-CKD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exclude acute kidney injury and obstruction when a low eGFR is new; review medicines and stop nephrotoxic ones such as NSAIDs", claims: ["KID-CKD-020"] },
    ],
    firstLine: [
      { action: "Blood pressure: clinic target below 140/90 (systolic 120 to 139) if ACR is under 70 mg/mmol, below 130/80 (systolic 120 to 129) if ACR is 70 or more. ACE inhibitor or ARB at the highest tolerated dose: with diabetes if ACR is 3 mg/mmol or more; without diabetes if ACR is 70 or more, or if hypertensive with ACR above 30", detail: "Check potassium and eGFR before and 1 to 2 weeks after starting or each dose increase. Do not start routinely if potassium is above 5.0 mmol/L; stop if it reaches 6.0 or more. A fall in eGFR of less than 25% or a creatinine rise of less than 30% is accepted; a larger change prompts a search for another cause such as volume depletion or NSAIDs. Never combine two renin-angiotensin blockers.", claims: ["KID-CKD-001"] },
      { action: "Add an SGLT2 inhibitor (dapagliflozin or empagliflozin) on top of an optimised ACE inhibitor or ARB when eGFR is 20 to 44, or 45 to 90 with ACR 22.6 mg/mmol or more or type 2 diabetes; finerenone can be added in type 2 diabetes (eGFR 25 or more, ACR 3 or more)", claims: ["KID-CKD-001"] },
      { action: "Reduce cardiovascular risk: statin, antiplatelet for established cardiovascular disease (bleeding risk is higher), stopping smoking, exercise, healthy weight and diet", claims: ["KID-CKD-001", "KID-CKD-020"] },
      { action: "Monitor eGFR and ACR at a frequency set by stage; adjust renally cleared medicines; give 'sick day' advice about withholding certain medicines in dehydrating illness", claims: ["KID-CKD-020"] },
    ],
    definitive: [
      { action: "Renal anaemia: exclude other causes, correct iron deficiency first, then consider an erythropoiesis-stimulating agent", claims: ["KID-CKD-020"] },
      { action: "Mineral and bone disorder: dietary phosphate advice, phosphate binders, and vitamin D (active forms under specialist guidance)", claims: ["KID-CKD-020"] },
      { action: "Oral sodium bicarbonate for metabolic acidosis; dietary advice and medicines review for hyperkalaemia; diuretics for fluid overload", claims: ["KID-CKD-020"] },
    ],
    escalation: [
      { action: "Refer to nephrology: 5-year kidney failure risk above 5% on the 4-variable Kidney Failure Risk Equation, ACR 70 mg/mmol or more (unless due to treated diabetes), ACR above 30 with haematuria, a sustained eGFR fall of 25% or more with a category change within 12 months, or 15 or more per year, hypertension uncontrolled on 4 medicines, a rare or genetic cause, or suspected renal artery stenosis", detail: "NICE does not use eGFR below 30 on its own as a referral trigger; the risk equation replaced it.", claims: ["KID-CKD-001"] },
      { action: "Prepare in good time for renal replacement therapy or conservative care as kidney failure approaches", claims: ["KID-CKD-020"] },
    ],
  },
  reasoning: [
    { answer: "The kidneys filter waste, balance salt, water, potassium and acid, and make erythropoietin, renin and active vitamin D." },
    { answer: "Nephrons are lost for good, and the extra load on the survivors damages them too." },
    { answer: "Albumin leaks, filtration falls, and anaemia, bone disease, acidosis, fluid retention and cardiovascular disease follow." },
    { answer: "Silently for years; later with tiredness, swelling, itch, nausea and high blood pressure." },
    { answer: "Acute kidney injury, a falsely low eGFR from high muscle mass or a recent meat meal, and the different underlying causes." },
    { answer: "A rapid fall in eGFR, blood with protein in the urine, hyperkalaemia, fluid overload or uraemic symptoms." },
    { answer: "Lower the pressure inside the glomerulus and the cardiovascular risk, treat complications as they appear, and plan early for kidney failure." },
    { answer: "Heavy albuminuria, a fast decline or an eGFR below 30 moves care from general practice to nephrology." },
  ],
  twist: {
    change: "Two weeks after his ramipril dose is increased, his creatinine has risen by 60% and his potassium is 6.2 mmol/L. He has a bruit over the abdomen.",
    consequence: "A rise this large is not the expected small dip. It suggests bilateral renal artery stenosis, where filtration depends on angiotensin II, or volume depletion. Stop the ACE inhibitor, treat the potassium and investigate.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why chronic kidney disease tends to progress even after the original cause is controlled.",
      prompt: "What happens to the nephrons that are left?",
      keyPoints: ["Nephrons are lost irreversibly", "Remaining nephrons hyperfilter", "Raised glomerular capillary pressure", "Podocyte injury, albuminuria and sclerosis", "Further nephron loss: a vicious circle"],
      model: "Lost nephrons are not replaced. The remainder increase their individual filtration through higher glomerular capillary pressure. This sustains total GFR for a time but injures the glomerulus, causing albuminuria and sclerosis and so further nephron loss. Lowering intraglomerular pressure with an ACE inhibitor, ARB or SGLT2 inhibitor interrupts the cycle.",
      rule: "Compensation today is damage tomorrow.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with long-standing CKD has calcium 2.05 mmol/L, phosphate 2.1 mmol/L and a markedly raised parathyroid hormone.",
      prompt: "Name the disorder and explain the pattern.",
      keyPoints: ["Phosphate retained", "Less active vitamin D", "Calcium falls", "Parathyroid hormone rises in response", "Secondary hyperparathyroidism"],
      model: "Secondary hyperparathyroidism, part of CKD mineral and bone disorder. The failing kidney retains phosphate and makes less active vitamin D, so calcium falls and the parathyroid glands respond appropriately with more hormone.",
      answerLabel: "Secondary hyperparathyroidism",
      rule: "Low calcium, high phosphate, high PTH: the kidney.",
    },
    q3: {
      kind: "investigation",
      stem: "A 66-year-old man with hypertension has an eGFR of 52 mL/min/1.73 m2 on a routine test. There is no earlier result. He is well.",
      lead: "What is needed to diagnose chronic kidney disease?",
      options: [
        { text: "A repeat eGFR at least 3 months later that is still below 60", why: "Correct. Chronicity must be shown; an early repeat first excludes acute kidney injury." },
        { text: "Nothing more: one result below 60 is diagnostic", why: "A single result cannot distinguish acute from chronic.", errorType: "threshold" },
        { text: "Renal biopsy", why: "Not needed to diagnose CKD.", errorType: "sequencing" },
        { text: "A 24-hour urine collection for creatinine clearance", why: "Not routine; eGFR and ACR are used.", errorType: "knowledge" },
        { text: "CT of the kidneys with contrast", why: "Not a diagnostic test for CKD and exposes the kidney to contrast.", errorType: "application" },
      ],
      correct: 0,
      explanation: "CKD is defined by abnormalities persisting for more than 3 months. Measure the ACR as well.",
      rule: "Chronic means three months.",
    },
    q4: {
      kind: "management",
      stem: "A 58-year-old woman with type 2 diabetes has an eGFR of 55 and an ACR of 48 mg/mmol on repeated testing. Blood pressure is 148/88 mmHg. She takes metformin only.",
      lead: "Which medicine should be started first to slow progression?",
      options: [
        { text: "An ACE inhibitor", why: "Correct. Lowers intraglomerular pressure and albuminuria; an SGLT2 inhibitor is then added." },
        { text: "Amlodipine", why: "Lowers blood pressure but lacks the specific antiproteinuric effect.", errorType: "mechanism" },
        { text: "Bendroflumethiazide", why: "Not the agent of choice with albuminuria.", errorType: "knowledge" },
        { text: "Ibuprofen", why: "NSAIDs reduce renal perfusion and should be avoided.", errorType: "application" },
        { text: "An erythropoiesis-stimulating agent", why: "Treats renal anaemia, which she does not have.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Renin-angiotensin blockade is the foundation in diabetic kidney disease with albuminuria. Recheck potassium and creatinine one to two weeks after starting.",
      rule: "Diabetes plus albuminuria: block angiotensin.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 70-year-old man with CKD G4 has a haemoglobin of 94 g/L, MCV 86 fL, ferritin 45 micrograms/L and low transferrin saturation.",
      lead: "What is the most appropriate first step for his anaemia?",
      options: [
        { text: "Correct iron deficiency", why: "Correct. Iron must be replete before an erythropoiesis-stimulating agent can work." },
        { text: "Start an erythropoiesis-stimulating agent now", why: "Ineffective while iron deficient.", errorType: "sequencing" },
        { text: "Transfuse red cells", why: "Avoided where possible, especially in potential transplant recipients, because of sensitisation.", errorType: "application" },
        { text: "Start vitamin B12 injections", why: "The anaemia is normocytic with low iron indices.", errorType: "reading" },
        { text: "No action: anaemia is expected in CKD", why: "It is treatable and worsens symptoms and cardiac strain.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Renal anaemia is a diagnosis made after other causes are excluded. Iron deficiency, absolute or functional, is common and is corrected first; consider a source of blood loss.",
      rule: "Iron first, then erythropoietin.",
    },
  },
  levels: {
    "Diabetes, hypertension or primary kidney disease": { beginner: "Diabetes, high blood pressure or a kidney disease" },
    "Nephrons are lost": { beginner: "Filters scar and are lost" },
    "Remaining nephrons hyperfilter": { beginner: "The remaining filters overwork" },
    "Albuminuria": { beginner: "Protein leaks into the urine" },
    "eGFR falls, creatinine rises": { beginner: "Blood tests show less filtering" },
    "Tiredness from renal anaemia": { beginner: "Tired from a low blood count" },
    "Mineral and bone disorder": { beginner: "Bones weaken" },
    "Hypertension and oedema": { beginner: "High blood pressure and swelling" },
    "Cardiovascular disease and kidney failure": { beginner: "Heart disease, stroke or kidney failure" },
  },
  enquiry: {
    opening: "A medicine designed to lower blood sugar by making the kidney spill glucose turned out to protect the kidney itself, including in people without diabetes.",
    questions: [
      {
        question: "Why does an SGLT2 inhibitor slow kidney disease when its first effect is a small fall in eGFR?",
        status: "emerging",
        answer: {
          beginner: "It takes the strain off overworked filters. They filter slightly less straight away, which shows as a small dip, but they last longer.",
          student: "Blocking proximal sodium and glucose reabsorption delivers more sodium to the macula densa. Tubuloglomerular feedback constricts the afferent arteriole and lowers glomerular capillary pressure. The early eGFR dip reflects this haemodynamic change, as with an ACE inhibitor, which acts on the efferent side.",
          advanced: "Benefit in kidney outcomes is well established in trials; how much is explained by the haemodynamic effect is less certain. Reduced tubular oxygen demand, effects on inflammation and fibrosis, and modest falls in blood pressure and weight have all been proposed.",
        },
        discriminate: "Does the size of the early eGFR dip in an individual predict how much long-term protection they gain?",
        limits: "The mechanisms are inferred largely from physiology and animal work; glomerular pressure cannot be measured directly in patients.",
        claims: ["KID-CKD-010", "KID-CKD-020"],
      },
    ],
  },
  sources: [S.ng203, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-CKD-010", text: "Functions of the kidney, causes of CKD, nephron loss with adaptive hyperfiltration and progressive glomerulosclerosis, albuminuria as a marker of damage and risk, renal anaemia, mineral and bone disorder with secondary hyperparathyroidism, salt and water retention, cardiovascular risk, limits of creatinine-based eGFR, and the proposed mechanisms of renin-angiotensin blockade and SGLT2 inhibition. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-CKD-001", text: "Renal ultrasound indications; BP targets by ACR (below 140/90 if ACR under 70, below 130/80 if 70 or more); ACE inhibitor or ARB thresholds (diabetes ACR 3 or more; no diabetes ACR 70 or more; hypertension with ACR above 30); potassium and eGFR checks before and 1 to 2 weeks after; potassium above 5.0 do not routinely start, 6.0 stop; accept eGFR fall under 25% or creatinine rise under 30%; no dual RAS blockade; SGLT2 inhibitor criteria; finerenone; antiplatelets for secondary prevention; referral criteria including the Kidney Failure Risk Equation above 5% at 5 years.", source: "nice-ng203", locator: "Recommendations 1.2.5, 1.5.5, 1.6.1 to 1.6.23", review: "unreviewed" },
    { id: "KID-CKD-020", text: "Definition of CKD over 3 months and G and A staging; eGFR repeat timing and early morning ACR; blood tests and mineral bone tests; excluding AKI and stopping nephrotoxic drugs; monitoring frequency and sick day advice; anaemia, mineral bone disorder, acidosis and hyperkalaemia management; preparation for kidney replacement or conservative care (NG203 sections 1.1 to 1.3 and 1.7 to 1.12 not read in detail). Not yet checked.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
