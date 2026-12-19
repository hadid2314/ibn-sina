import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abnormal urinalysis: how each dipstick and microscopy finding arises and what it points to. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const abnormalUrinalysis: TopicPage = {
  slug: "abnormal-urinalysis",
  vignette: {
    text:
      "A 34-year-old man has a routine insurance medical. His blood pressure is 152/96 mmHg. Urine dipstick shows blood 2+ and protein 2+, with no leucocytes or nitrites. He feels well and has had no recent sore throat, injury or exercise. A repeat dipstick a week later shows the same.",
    question: "Where in the urinary tract is this abnormality most likely to come from, and what should be done first?",
    reveal:
      "Blood and protein together, persistent, with raised blood pressure, point to the glomerulus rather than the bladder or ureter: a leaky, inflamed filter lets through both red cells and protein. Send urine for albumin to creatinine ratio (ACR) and microscopy for red cell casts, check renal function (creatinine and estimated glomerular filtration rate, eGFR), and discuss with the kidney team. A stone or tumour usually gives blood without much protein.",
  },
  summary: {
    beginner:
      "A urine dipstick is a strip with small pads that change colour when they meet blood, protein, sugar, white cells or the chemicals bacteria make. An abnormal result is a clue, not a diagnosis. The pattern of pads tells you roughly where the problem is: the kidney filters, the tubes and bladder below them, or the blood chemistry.",
    student:
      "Urinalysis (dipstick plus, when needed, microscopy and culture) is read as patterns. Blood with protein, red cell casts or dysmorphic red cells: glomerular disease. Blood without much protein: bleeding from the tract (stone, tumour, infection, trauma) or contamination (menstruation). Dipstick blood with no red cells on microscopy: haemoglobinuria or myoglobinuria (rhabdomyolysis). Leucocytes and nitrites: urinary tract infection (UTI), though leucocytes alone may mean sterile pyuria. Glucose: blood glucose above the renal threshold (diabetes) or, rarely, tubular leak. Ketones: starvation or diabetic ketoacidosis. Bilirubin: conjugated hyperbilirubinaemia. Quantify protein with an albumin to creatinine ratio (ACR). Repeat a positive dipstick before labelling it persistent.",
    advanced:
      "The dipstick blood pad detects the peroxidase activity of haem, so it cannot tell red cells from free haemoglobin or myoglobin; microscopy can. The protein pad is most sensitive to albumin and misses light chains, so myeloma can give a negative dipstick with heavy Bence Jones proteinuria. Nitrite needs bacteria that reduce nitrate and time in the bladder, so it is often negative in frequent voiding or with enterococci. Dipsticks are unreliable for diagnosing UTI in older adults and catheterised patients, in whom bacteriuria is common without infection.",
  },
  normal: {
    beginner: "The kidneys keep blood cells and protein in the blood and take back all the sugar. Healthy urine has almost none of these.",
    student:
      "The glomerular barrier (fenestrated endothelium, basement membrane, podocyte slit diaphragms) holds back cells and most albumin by size and charge. The proximal tubule reabsorbs filtered glucose and the small amount of filtered protein. Urine in the bladder is normally sterile.",
    advanced: "Glucose reabsorption is saturable: above a threshold blood glucose the transporters run at maximum and glucose spills into urine.",
  },
  keyPoints: [
    "Blood plus protein: think glomerulus. Blood alone: think stone, tumour or infection.",
    "Dipstick blood with no red cells on microscopy: haemoglobin or myoglobin.",
    "Quantify proteinuria with an albumin to creatinine ratio, not the dipstick.",
    "Do not use a dipstick to diagnose UTI in older adults or catheterised patients.",
    "Repeat an isolated positive result before investigating further.",
  ],
  mechanism: [
    {
      id: "filter",
      kind: "trigger",
      label: "Kidneys hold back cells and protein and reclaim glucose",
      why: {
        beginner: "The filter keeps big things in the blood, and the tubes take back the useful small things.",
        student: "Each abnormal result is a failure of one of these: the glomerular barrier, the integrity of the tract below it, the tubular reabsorption capacity, or the sterility of urine.",
      },
      claims: ["KIP-UA-010"],
    },
    {
      id: "glom",
      kind: "process",
      label: "Glomerular barrier is damaged",
      from: [{ id: "filter", verb: "fails when inflammation or scarring damages", type: "causes" }],
      predict: "If the filter is damaged, which two dipstick pads will you expect to change together?",
      why: {
        beginner: "An inflamed or scarred filter lets protein and sometimes blood cells slip through.",
        student: "Glomerulonephritis, diabetic nephropathy, hypertensive damage and amyloid disrupt the basement membrane and podocytes.",
      },
      claims: ["KIP-UA-010"],
    },
    {
      id: "glomlab",
      kind: "lab",
      label: "Protein and blood together, red cell casts",
      from: [{ id: "glom", verb: "shows up as", type: "reveals" }],
      why: {
        beginner: "Both protein and blood show on the strip, and the microscope may see cells stuck together in tube shapes.",
        student: "Red cell casts and dysmorphic red cells form in the tubule and prove a glomerular source. Quantify with ACR.",
      },
      claims: ["KIP-UA-010", "KIP-UA-020"],
    },
    {
      id: "oedema",
      kind: "sign",
      label: "Frothy urine and oedema",
      from: [{ id: "glom", verb: "with heavy protein loss causes", type: "causes" }],
      why: {
        beginner: "Losing a lot of protein makes urine foamy and lets fluid leak into the legs and around the eyes.",
        student: "Nephrotic-range proteinuria lowers plasma albumin; oedema, hyperlipidaemia and a clotting tendency follow.",
      },
      claims: ["KIP-UA-010"],
    },
    {
      id: "tract",
      kind: "process",
      label: "Infection, stone or tumour in the urinary tract",
      from: [{ id: "filter", verb: "is bypassed when disease below the kidney causes", type: "causes" }],
      why: {
        beginner: "Problems in the tubes and bladder add blood or white cells to urine after it has been filtered.",
        student: "Bacteria, stones, urothelial cancer, prostate disease and trauma add red cells, white cells or bacteria below the glomerulus.",
      },
      claims: ["KIP-UA-010"],
    },
    {
      id: "tractlab",
      kind: "lab",
      label: "Blood without protein; leucocytes and nitrites if infected",
      from: [{ id: "tract", verb: "shows up as", type: "reveals" }],
      why: {
        beginner: "Blood with little protein, and white cells and nitrites if germs are present.",
        student: "Nitrites mean nitrate-reducing bacteria; leucocyte esterase means white cells. Normal-shaped red cells, no casts.",
      },
      claims: ["KIP-UA-010", "KIP-UA-020"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Missed bladder or kidney cancer",
      from: [{ id: "tract", verb: "if unexplained blood is ignored, risks", type: "risk" }],
      why: {
        beginner: "Blood in urine without a clear cause can be the first sign of a cancer in the bladder or kidney.",
        student: "Unexplained haematuria in older adults needs urological assessment; treating it as infection without proof delays diagnosis.",
      },
      claims: ["KIP-UA-020"],
    },
    {
      id: "overflow",
      kind: "process",
      label: "Blood level of a substance exceeds tubular reabsorption",
      from: [{ id: "filter", verb: "is overwhelmed when", type: "causes" }],
      why: {
        beginner: "If there is too much sugar in the blood, the kidney cannot take it all back.",
        student: "Hyperglycaemia exceeds the glucose transport maximum; ketones appear in starvation and ketoacidosis; conjugated bilirubin is filtered in obstructive jaundice.",
      },
      claims: ["KIP-UA-010"],
    },
    {
      id: "glucose",
      kind: "lab",
      label: "Glycosuria, ketonuria or bilirubinuria",
      from: [{ id: "overflow", verb: "shows up as", type: "reveals" }],
      why: "Glucose prompts a blood glucose and HbA1c; glucose with ketones in an unwell patient means checking for diabetic ketoacidosis now. SGLT2 inhibitors cause glycosuria by design.",
      claims: ["KIP-UA-010", "KIP-UA-020"],
    },
  ],
  mindMap: [
    { label: "Glomerular", items: ["IgA nephropathy", "Post-infectious glomerulonephritis", "Vasculitis", "Diabetic kidney disease", "Nephrotic syndrome"] },
    { label: "Below the kidney", items: ["UTI", "Stones", "Bladder cancer", "Kidney cancer", "Prostate disease", "Trauma or catheter"] },
    { label: "Overflow and other", items: ["Diabetes (glucose, ketones)", "Starvation (ketones)", "Obstructive jaundice (bilirubin)", "Myeloma (light chains)"] },
    { label: "False positives", items: ["Menstrual blood", "Myoglobin", "Free haemoglobin", "Vigorous exercise", "Contamination"] },
    { label: "Red flags", items: ["Blood with protein and rising creatinine", "Unexplained visible haematuria", "Glucose and ketones in an unwell patient", "Dark urine after crush injury"] },
    { label: "Key tests", items: ["Repeat dipstick", "Microscopy and culture", "ACR", "U&E and eGFR", "Blood glucose"] },
  ],
  presentation: {
    symptoms: [
      { text: "Burning on passing urine, frequency, urgency", node: "tract", presents: ["urinary-symptoms"], claims: ["KIP-UA-010"] },
      { text: "Red or cola-coloured urine", node: "tractlab", presents: ["haematuria"] },
      { text: "Frothy urine, swollen ankles or puffy eyes", node: "oedema", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Thirst, passing more urine, weight loss", node: "overflow", presents: ["polydipsia-thirst", "weight-loss"] },
      { text: "Ask: recent sore throat, exercise, injury, menstruation, new medicines", node: "filter" },
    ],
    signs: [
      { text: "Raised blood pressure", node: "glom", presents: ["high-blood-pressure"] },
      { text: "Oedema", node: "oedema", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Fever and loin tenderness (upper tract infection)", node: "tract", presents: ["fever", "loin-pain"] },
      { text: "Rash or joint swelling (vasculitis, lupus)", node: "glom" },
    ],
    labs: [
      { text: "Blood plus protein, red cell casts", node: "glomlab", claims: ["KIP-UA-010"] },
      { text: "Leucocytes and nitrites", node: "tractlab" },
      { text: "Dipstick blood positive, no red cells on microscopy: haem pigment", node: "tractlab", claims: ["KIP-UA-010"] },
      { text: "Glucose or ketones", node: "glucose" },
      { text: "Rising creatinine with an active sediment", node: "glomlab", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Repeat dipstick on a fresh mid-stream sample, outside menstruation and away from heavy exercise",
        shows: {
          beginner: "Checks whether the result is real and lasting.",
          student: "Transient positives are common. Persistent non-visible haematuria is usually defined by two of three positive dipsticks.",
        },
        node: "filter",
        claims: ["KIP-UA-020"],
      },
      { test: "Urine microscopy, culture and sensitivity", shows: "Red cells, casts, white cells and organism. Confirms infection before treating when the diagnosis is uncertain.", node: "tractlab", claims: ["KIP-UA-020"] },
      { test: "Albumin to creatinine ratio (ACR)", shows: "Quantifies proteinuria on a spot sample; repeat on an early-morning sample if raised.", node: "glomlab", claims: ["KIP-UA-020"] },
      { test: "U&E with eGFR, blood glucose, blood pressure", shows: "Kidney function, diabetes and hypertension.", node: "glom", claims: ["KIP-UA-020"] },
    ],
    confirmatory: [
      { test: "Glomerular screen when blood and protein coexist", shows: "Complement, antineutrophil cytoplasmic antibodies (ANCA), antinuclear antibodies, anti-GBM antibodies, immunoglobulins and serum free light chains, guided by the picture.", node: "glomlab", claims: ["KIP-UA-020"] },
      { test: "Creatine kinase if dipstick blood without red cells", shows: "A very high level means rhabdomyolysis.", node: "tractlab", claims: ["KIP-UA-020"] },
    ],
    definitive: [
      { test: "Cystoscopy and upper tract imaging for unexplained haematuria", shows: "Looks for bladder and kidney cancer and stones (urology).", node: "cancer", claims: ["KIP-UA-020"] },
      { test: "Kidney biopsy (nephrology)", shows: "Names the glomerular disease when the result will change treatment.", node: "glom", claims: ["KIP-UA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Glucose and ketones in an unwell patient: check capillary glucose, blood ketones and a venous blood gas now for diabetic ketoacidosis", claims: ["KIP-UA-020"] },
      { action: "Blood and protein with a rising creatinine, or dark urine after crush injury: same-day senior and renal discussion", claims: ["KIP-UA-020"] },
    ],
    firstLine: [
      { action: "Symptomatic UTI with a positive dipstick: treat with antibiotics per local guidance; send culture in men, pregnancy, children and recurrent or failed treatment", claims: ["KIP-UA-020"] },
      { action: "Persistent proteinuria: confirm with ACR, control blood pressure and refer according to the degree of proteinuria and kidney function", claims: ["KIP-UA-001", "KIP-UA-020"] },
    ],
    definitive: [
      { action: "Treat the cause: diabetes, glomerular disease, stone or tumour, each by its own pathway", claims: ["KIP-UA-020"] },
    ],
    escalation: [
      { action: "Unexplained visible haematuria, or non-visible haematuria in older adults: suspected cancer referral to urology", claims: ["KIP-UA-002", "KIP-UA-020"] },
      { action: "Haematuria with proteinuria, falling eGFR or hypertension in a younger person: refer to nephrology", claims: ["KIP-UA-001", "KIP-UA-020"] },
    ],
  },
  reasoning: [
    { answer: "The glomerulus holds back cells and protein, the tubules reclaim glucose, and urine is sterile." },
    { answer: "The barrier leaks, the tract bleeds or is infected, or the blood carries more of a substance than the tubules can reclaim." },
    { answer: "Each failure gives its own pattern of dipstick and microscopy results." },
    { answer: "Often found by chance; sometimes with urinary symptoms, red urine, oedema or thirst." },
    { answer: "In order of likelihood: contamination or transient positives, UTI, diabetes, stones; dangerous: glomerulonephritis, bladder or kidney cancer, rhabdomyolysis, diabetic ketoacidosis." },
    { answer: "Blood and protein with a rising creatinine, unexplained visible haematuria, glucose and ketones in an unwell patient." },
    { answer: "Repeat to confirm, localise with microscopy and ACR, then follow the pathway for the source." },
    { answer: "Age, blood pressure, kidney function and whether the result persists decide between reassurance, urology and nephrology." },
  ],
  twist: {
    change: "Three weeks later the same man has puffy eyes, his urine looks like cola and his creatinine has doubled.",
    consequence: "This is now a rapidly progressive glomerular disease with acute kidney injury: same-day nephrology referral for urgent serology and biopsy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why glomerular disease gives protein and blood in the urine but a bladder tumour usually gives blood alone.",
      prompt: "Where does the abnormality enter the urine?",
      keyPoints: ["Glomerular barrier normally holds back albumin and cells", "Damage lets both through", "Red cells pass through tubules and form casts", "Bladder bleeding adds blood after filtration without protein leak"],
      model: "In glomerular disease the barrier is damaged, so albumin and red cells both cross into the filtrate; red cells moulded in the tubules form casts. A bladder tumour bleeds into urine that has already been filtered, so blood appears without significant protein or casts.",
      rule: "Protein marks the filter.",
    },
    q2: {
      kind: "recognition",
      stem: "A man found on the floor after a long lie has dark brown urine. Dipstick shows blood 3+. Microscopy shows no red cells.",
      prompt: "What is the dangerous cause and what test confirms it?",
      keyPoints: ["Dipstick detects haem", "No red cells means pigment", "Myoglobin from muscle breakdown", "Creatine kinase; risk of acute kidney injury"],
      model: "Rhabdomyolysis: myoglobin gives a positive blood pad without red cells. Check creatine kinase and renal function and start fluids, as myoglobin injures the tubules.",
      answerLabel: "Rhabdomyolysis",
      rule: "Blood on the stick, none on the slide: think pigment.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 20-year-old woman has dipstick blood 1+ and no protein. She is on day 2 of her period and has no symptoms.",
      lead: "What is the best next step?",
      options: [
        { text: "Repeat the dipstick after menstruation", why: "Correct. Menstrual contamination is the likeliest cause; repeat before investigating." },
        { text: "Urgent cystoscopy", why: "Not indicated in a young woman with a likely contaminated sample.", errorType: "threshold" },
        { text: "Treat for UTI", why: "No leucocytes, nitrites or symptoms.", errorType: "reading" },
        { text: "Kidney biopsy", why: "No evidence of persistent glomerular disease.", errorType: "sequencing" },
        { text: "CT of the abdomen", why: "Imaging before confirming the result is premature.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Transient and contaminated positives are common; confirm persistence first.",
      rule: "Repeat before you investigate.",
    },
    q4: {
      kind: "investigation",
      stem: "A 56-year-old with type 2 diabetes has protein 1+ on dipstick at an annual review.",
      lead: "Which test best quantifies this?",
      options: [
        { text: "Urine albumin to creatinine ratio", why: "Correct. A spot ratio quantifies albuminuria and is the standard for monitoring." },
        { text: "Repeat dipstick in a year", why: "Dipstick is too insensitive to monitor albuminuria.", errorType: "knowledge" },
        { text: "Urine culture", why: "Does not quantify protein.", errorType: "reading" },
        { text: "Serum albumin", why: "Falls only with heavy losses.", errorType: "mechanism" },
        { text: "Urine Bence Jones protein only", why: "Light chains are a different question; albuminuria comes first in diabetes.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "ACR detects and grades albuminuria, which predicts progression and cardiovascular risk.",
      rule: "Quantify protein with ACR.",
    },
    q5: {
      kind: "management",
      stem: "An 84-year-old care home resident is more confused. She has no urinary symptoms and no fever. Dipstick shows leucocytes and nitrites.",
      lead: "What is the most appropriate approach?",
      options: [
        { text: "Look for other causes of confusion; do not diagnose UTI on the dipstick alone", why: "Correct. Asymptomatic bacteriuria is common in older adults; dipsticks are unreliable here." },
        { text: "Start antibiotics for UTI", why: "Treats a dipstick, not the patient, and may miss the real cause.", errorType: "application" },
        { text: "Insert a urinary catheter", why: "Adds infection risk and is not indicated.", errorType: "knowledge" },
        { text: "Repeat the dipstick daily", why: "Will remain positive and does not help.", errorType: "reading" },
        { text: "Arrange cystoscopy", why: "No haematuria or suspicion of tumour.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "In older adults, diagnose UTI from specific urinary symptoms and signs; send culture if UTI is suspected clinically.",
      rule: "Treat the patient, not the dipstick.",
    },
  },
  levels: {
    "Kidneys hold back cells and protein and reclaim glucose": { beginner: "The kidney filter keeps good things in" },
    "Glomerular barrier is damaged": { beginner: "The filter is damaged" },
    "Protein and blood together, red cell casts": { beginner: "Protein and blood both leak" },
    "Frothy urine and oedema": { beginner: "Foamy urine and swelling" },
    "Infection, stone or tumour in the urinary tract": { beginner: "A problem in the tubes or bladder" },
    "Blood without protein; leucocytes and nitrites if infected": { beginner: "Blood or germ signs, little protein" },
    "Missed bladder or kidney cancer": { beginner: "A hidden cancer can be missed" },
    "Blood level of a substance exceeds tubular reabsorption": { beginner: "Too much sugar spills over" },
    "Glycosuria, ketonuria or bilirubinuria": { beginner: "Sugar or ketones in urine" },
  },
  enquiry: {
    opening: "Many people have a little blood in the urine on a dipstick and nothing is ever found.",
    questions: [
      {
        question: "Why does persistent non-visible haematuria so often have no cause found, and does it matter?",
        status: "debated",
        answer: {
          beginner: "Tiny amounts of blood can leak from healthy-looking kidneys. Most people stay well, but a few later show kidney disease.",
          student: "Many cases are thought to reflect minor glomerular basement membrane abnormalities (such as thin basement membrane disease) that are not biopsied. Long-term follow-up of blood pressure, ACR and eGFR is the usual compromise.",
          advanced: "Some families with apparently benign haematuria carry type IV collagen variants that can progress; how often isolated haematuria predicts later kidney failure in the general population is uncertain.",
        },
        discriminate: "Genetic testing for collagen IV variants and long-term follow-up of ACR and eGFR would separate benign from progressive forms.",
        limits: "Most patients are never biopsied, so the true distribution of causes is not known.",
        claims: ["KIP-UA-010"],
      },
    ],
  },
  sources: [S.ng12, S.ng203, S.ukGuidance, S.textbook],
  claims: [
    { id: "KIP-UA-010", text: "Glomerular barrier and tubular glucose reabsorption; dipstick chemistry (haem peroxidase, albumin sensitivity, nitrite reduction); patterns separating glomerular from lower tract sources (red cell casts, dysmorphic red cells, proteinuria); myoglobinuria; overflow glycosuria and ketonuria; nephrotic consequences of heavy proteinuria; possible causes of isolated haematuria. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KIP-UA-001", text: "Renal ultrasound indications; BP targets by ACR (below 140/90 if ACR under 70, below 130/80 if 70 or more); ACE inhibitor or ARB thresholds (diabetes ACR 3 or more; no diabetes ACR 70 or more; hypertension with ACR above 30); potassium and eGFR checks before and 1 to 2 weeks after; potassium above 5.0 do not routinely start, 6.0 stop; accept eGFR fall under 25% or creatinine rise under 30%; no dual RAS blockade; SGLT2 inhibitor criteria; finerenone; antiplatelets for secondary prevention; referral criteria including the Kidney Failure Risk Equation above 5% at 5 years.", source: "nice-ng203", locator: "Recommendations 1.2.5, 1.5.5, 1.6.1 to 1.6.23", review: "unreviewed" },
    { id: "KIP-UA-002", text: "NICE NG12 (updated April 2026): refer on the suspected cancer pathway at 45 and over with unexplained visible haematuria without urinary tract infection, or visible haematuria that persists or recurs after successful treatment of a urinary tract infection.", source: "nice-ng12", locator: "Recommendation 1.6.6", review: "unreviewed" },
    { id: "KIP-UA-020", text: "Repeating dipsticks to confirm persistence; microscopy, culture and ACR; glomerular screen; creatine kinase for haem-positive dipstick without red cells; not using dipsticks to diagnose UTI in older adults or catheterised patients; antibiotic and culture principles for UTI; urology referral for unexplained haematuria and nephrology referral for haematuria with proteinuria, falling eGFR or hypertension; urgent action for suspected diabetic ketoacidosis or rhabdomyolysis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
