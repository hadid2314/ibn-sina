import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Glomerulonephritis, centred on the nephritic presentation. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against
 * UK guidance. Nephrotic syndrome and IgA vasculitis have their own pages.
 */
export const glomerulonephritis: TopicPage = {
  slug: "glomerulonephritis",
  vignette: {
    text:
      "A 23-year-old student has a sore throat and, two days later, passes urine the colour of cola. He has no pain on passing urine and no fever. His blood pressure is 154/96 mmHg and his ankles are slightly puffy. A dipstick shows blood 3+ and protein 2+. His creatinine is 128 micromol/L.",
    question: "Where is the blood coming from, and why are his blood pressure and creatinine up?",
    reveal:
      "A nephritic picture from glomerulonephritis, most likely IgA nephropathy given visible haematuria within a day or two of a throat infection. Immune deposits inflame the glomeruli. Red cells and protein escape through the damaged filter, and the inflamed glomeruli filter less, so salt and water are retained and blood pressure rises. He needs renal function monitoring, quantified proteinuria, an immunology screen and nephrology referral.",
  },
  summary: {
    beginner:
      "Glomerulonephritis is inflammation of the kidney's tiny filters, usually caused by the immune system. The damaged filters leak blood and protein into the urine and filter less well, so fluid is retained and blood pressure rises. Some types settle by themselves, some smoulder for years, and a few destroy the kidneys within weeks unless treated quickly.",
    student:
      "Glomerulonephritis (GN) is immune-mediated glomerular injury. It presents along a spectrum from nephritic syndrome (haematuria, hypertension, oliguria, oedema, modest proteinuria, falling glomerular filtration rate) to nephrotic syndrome (heavy proteinuria, low albumin, oedema), or as symptomless urinary abnormalities. Nephritic causes: IgA nephropathy (the commonest primary GN; haematuria one to two days after a mucosal infection), post-streptococcal GN (one to three weeks after throat or skin infection, low C3), anti-glomerular basement membrane (anti-GBM) disease, ANCA-associated vasculitis and lupus nephritis. Rapidly progressive GN, with crescents on biopsy and kidney function lost over days to weeks, is an emergency. Investigate with urinalysis, quantified proteinuria, renal function, an immunology screen and usually renal biopsy. Treat blood pressure and proteinuria, and give immunosuppression for specific diagnoses.",
    advanced:
      "The clinical syndrome follows the site of injury: subepithelial deposits and podocyte injury give proteinuria with little inflammation, whereas subendothelial or mesangial deposits and basement membrane rupture are exposed to circulating cells and give a nephritic picture. Histological pattern and cause are separate axes: one pattern can have several causes and one disease, such as lupus, several patterns. Complement results narrow the differential but do not replace biopsy.",
  },
  normal: {
    beginner: "Each kidney filter is a tuft of tiny blood vessels. Its wall lets water and small waste molecules through but holds back blood cells and protein.",
    student:
      "The filtration barrier has three layers: fenestrated endothelium, the glomerular basement membrane and podocyte foot processes with slit diaphragms. It excludes cells and, by size and charge, most albumin. Mesangial cells support the capillary loops.",
    advanced: "The glomerulus filters a large plasma volume at high pressure, so circulating immune complexes and antibodies to planted or intrinsic antigens concentrate there.",
  },
  keyPoints: [
    "Haematuria with proteinuria, hypertension and a rising creatinine means glomerular disease.",
    "Timing after infection: one to two days suggests IgA nephropathy; one to three weeks suggests post-streptococcal GN.",
    "Low C3: post-infectious GN, lupus nephritis, membranoproliferative patterns.",
    "Haemoptysis with kidney failure: anti-GBM disease or ANCA vasculitis.",
    "Rapidly falling kidney function with an active urine dipstick needs same-day nephrology referral.",
  ],
  mechanism: [
    {
      id: "immune",
      kind: "trigger",
      label: "Antibody or immune complex reaches the glomerulus",
      why: {
        beginner: "After an infection, or in an autoimmune disease, antibodies or clumps of antibody lodge in the kidney filters.",
        student: "Circulating immune complexes deposit (IgA nephropathy, post-infectious GN, lupus), antibodies bind the basement membrane directly (anti-GBM disease), or ANCA activates neutrophils with little deposition (pauci-immune vasculitis).",
      },
      claims: ["KID-GN-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Complement activation and glomerular inflammation",
      from: [{ id: "immune", verb: "triggers", type: "causes" }],
      why: {
        beginner: "The deposits set off the body's alarm system. White cells arrive and the filter's own cells multiply.",
        student: "Complement and Fc receptor activation recruit neutrophils and macrophages; mesangial and endothelial cells proliferate. Complement consumption lowers serum C3 in some types.",
      },
      claims: ["KID-GN-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Filtration barrier is breached",
      from: [{ id: "inflammation", verb: "damages", type: "causes" }],
      why: {
        beginner: "The inflamed filter wall develops breaks.",
        student: "Gaps in the basement membrane let red cells through; podocyte injury lets protein through.",
      },
      claims: ["KID-GN-010"],
    },
    {
      id: "haematuria",
      kind: "symptom",
      label: "Cola-coloured urine (visible haematuria)",
      from: [{ id: "barrier", verb: "lets red cells escape, causing", type: "causes" }],
      why: {
        beginner: "Red cells leak into the urine. They are battered on the way through the kidney, which turns the urine brown instead of bright red.",
        student: "Glomerular bleeding is painless and brown, without clots. Red cells are dysmorphic and may form casts in the tubules.",
      },
      claims: ["KID-GN-010"],
    },
    {
      id: "urine",
      kind: "lab",
      label: "Blood and protein on dipstick; red cell casts",
      from: [{ id: "barrier", verb: "is shown by", type: "reveals" }],
      why: "Haematuria with proteinuria together localise the problem to the glomerulus; red cell casts on microscopy confirm it.",
      claims: ["KID-GN-010"],
    },
    {
      id: "gfr",
      kind: "process",
      label: "Glomerular filtration rate falls",
      from: [{ id: "inflammation", verb: "narrows capillary loops, so", type: "causes" }],
      predict: "The glomeruli filter less but the tubules still work. What happens to sodium and water?",
      why: {
        beginner: "Swollen, crowded filters let less fluid through, so the kidney keeps hold of salt and water.",
        student: "Cellular proliferation and swelling reduce the filtering surface. Tubular reabsorption continues, so sodium and water are retained and creatinine rises.",
      },
      claims: ["KID-GN-010"],
    },
    {
      id: "pressure",
      kind: "sign",
      label: "Hypertension and oedema",
      from: [{ id: "gfr", verb: "retains salt and water, causing", type: "causes" }],
      why: {
        beginner: "The extra salt and water raise the blood pressure and cause puffiness, often around the eyes.",
        student: "Volume expansion gives hypertension and oedema with a raised jugular venous pressure; in nephrotic states oedema instead follows heavy protein loss.",
      },
      claims: ["KID-GN-010"],
    },
    {
      id: "crescents",
      kind: "complication",
      label: "Crescents: rapidly progressive GN",
      from: [{ id: "barrier", verb: "when severe leaks fibrin into Bowman's space, forming", type: "risk" }],
      why: {
        beginner: "In the worst cases the filters are crushed by scar-forming cells within days to weeks.",
        student: "Rupture of capillary loops lets fibrin and cells into Bowman's space, where epithelial cells and macrophages form crescents that compress the tuft. Kidney function is lost over days to weeks.",
      },
      claims: ["KID-GN-010"],
    },
    {
      id: "ckd",
      kind: "complication",
      label: "Scarring and chronic kidney disease",
      from: [
        { id: "inflammation", verb: "if it persists leads to", type: "risk" },
        { id: "crescents", verb: "heal as", type: "risk" },
      ],
      why: "Glomerulosclerosis and interstitial fibrosis follow sustained or severe injury; persistent proteinuria and hypertension predict progression.",
      claims: ["KID-GN-010"],
    },
  ],
  mindMap: [
    { label: "Nephritic presentations", items: ["IgA nephropathy", "Post-streptococcal GN", "Anti-GBM disease", "ANCA-associated vasculitis", "Lupus nephritis", "IgA vasculitis"] },
    { label: "Nephrotic presentations", items: ["Minimal change disease", "Membranous nephropathy", "Focal segmental glomerulosclerosis", "Diabetic kidney disease", "Amyloidosis"] },
    { label: "Low complement", items: ["Post-infectious GN", "Lupus nephritis", "Membranoproliferative GN", "Infective endocarditis", "Cryoglobulinaemia"] },
    { label: "Immunology screen", items: ["ANCA", "Anti-GBM antibody", "ANA and anti-dsDNA", "C3 and C4", "Immunoglobulins and electrophoresis", "Hepatitis B, hepatitis C and HIV"] },
    { label: "Treatment", items: ["Blood pressure control", "ACE inhibitor or ARB", "Salt restriction and diuretics", "Corticosteroids", "Cyclophosphamide or rituximab", "Plasma exchange"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cola-coloured urine (visible haematuria)", node: "haematuria", presents: ["haematuria"] },
      { text: "Passing less urine", node: "gfr", presents: ["oliguria-anuria"] },
      { text: "Swelling of the face, eyelids and ankles", node: "pressure", presents: ["facial-periorbital-swelling", "peripheral-oedema-and-ankle-swelling"] },
      { text: "Recent sore throat or skin infection", node: "immune", presents: ["sore-throat"] },
      { text: "Systemic clues: rash, joint pain, nosebleeds or sinus symptoms, coughing blood", node: "immune", presents: ["haemoptysis", "joint-pain-swelling-stiffness-acute-and-chronic"], detail: "These suggest lupus, vasculitis or anti-GBM disease." },
    ],
    signs: [
      { text: "Hypertension and oedema", node: "pressure", presents: ["high-blood-pressure"] },
      { text: "Purpuric rash in vasculitis", node: "immune", presents: ["purpuric-petechial-rash"] },
      { text: "Often no signs: symptomless haematuria or proteinuria found on screening", node: "urine" },
    ],
    labs: [
      { text: "Blood and protein on dipstick; red cell casts", node: "urine", presents: ["abnormal-urinalysis"] },
      { text: "Rising creatinine", node: "gfr", presents: ["acute-kidney-injury-presentation"] },
      { text: "Low C3 in post-infectious GN and lupus nephritis", node: "inflammation" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urine dipstick, microscopy and protein to creatinine or albumin to creatinine ratio",
        shows: {
          beginner: "Shows blood and protein leaking from the filters and measures how much protein is lost.",
          student: "Haematuria with proteinuria; dysmorphic red cells and red cell casts on microscopy; quantified proteinuria for diagnosis and follow-up.",
        },
        node: "urine",
        claims: ["KID-GN-001", "KID-GN-020"],
      },
      { test: "Urea and electrolytes, full blood count, albumin, CRP; blood pressure", shows: "Kidney function and its trend, fluid retention and systemic inflammation.", node: "gfr", claims: ["KID-GN-020"] },
    ],
    confirmatory: [
      { test: "Immunology screen: ANCA, anti-GBM antibody, ANA, anti-dsDNA, C3 and C4, immunoglobulins and electrophoresis, antistreptolysin O titre, hepatitis B, hepatitis C and HIV serology", shows: "Points to the specific cause; sent urgently when kidney function is falling.", node: "immune", claims: ["KID-GN-020"] },
      { test: "Renal ultrasound", shows: "Kidney size and number before biopsy; excludes obstruction.", node: "gfr", claims: ["KID-GN-020"] },
    ],
    definitive: [
      { test: "Renal biopsy with light microscopy, immunofluorescence and electron microscopy", shows: "Pattern of injury, type and site of deposits (for example mesangial IgA, linear IgG in anti-GBM disease, little or none in ANCA vasculitis) and the extent of crescents and scarring.", node: "crescents", claims: ["KID-GN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Falling kidney function with haematuria and proteinuria, or any lung haemorrhage: same-day nephrology referral; do not wait for antibody results to refer", claims: ["KID-GN-001", "KID-GN-020"] },
      { action: "Treat hyperkalaemia, fluid overload and severe hypertension", claims: ["KID-GN-020"] },
    ],
    firstLine: [
      { action: "Supportive care for all: blood pressure control, an ACE inhibitor or angiotensin receptor blocker for proteinuria, salt restriction, diuretics for oedema, avoidance of nephrotoxic medicines", claims: ["KID-GN-002", "KID-GN-020"] },
      { action: "Post-streptococcal GN: supportive treatment and antibiotics if infection persists; most children recover fully", claims: ["KID-GN-020"] },
    ],
    definitive: [
      { action: "Immunosuppression chosen by biopsy diagnosis under specialist care: corticosteroids with cyclophosphamide or rituximab for ANCA vasculitis and severe lupus nephritis; selected patients with progressive IgA nephropathy", claims: ["KID-GN-020"] },
      { action: "Anti-GBM disease: plasma exchange with corticosteroids and cyclophosphamide", claims: ["KID-GN-020"] },
    ],
    escalation: [
      { action: "Renal replacement therapy for kidney failure; long-term follow-up of blood pressure, proteinuria and kidney function, since relapse and chronic kidney disease are common", claims: ["KID-GN-001", "KID-GN-020"] },
    ],
  },
  reasoning: [
    { answer: "The glomerular barrier filters plasma under pressure while holding back cells and protein." },
    { answer: "Antibodies or immune complexes set off inflammation in the glomerulus." },
    { answer: "The barrier leaks blood and protein, filtration falls, and salt and water are retained." },
    { answer: "Brown urine, puffiness, high blood pressure and a rising creatinine, or symptomless dipstick abnormalities." },
    { answer: "The different types of GN; and for haematuria alone, stones, infection and urological cancer." },
    { answer: "Rapidly rising creatinine, coughing blood, a vasculitic rash, severe hypertension or fluid overload." },
    { answer: "Support the kidney and control pressure and proteinuria in everyone; suppress the immune process when the specific diagnosis warrants it." },
    { answer: "The speed of decline and the biopsy: crescents demand urgent immunosuppression, established scarring argues against it." },
  ],
  twist: {
    change: "Instead of two days, the cola-coloured urine begins two weeks after the sore throat, in a seven-year-old, and his C3 is low.",
    consequence: "The interval and low complement point to post-streptococcal glomerulonephritis, not IgA nephropathy. Management is supportive, with salt and fluid restriction and blood pressure control, and C3 should return to normal within a couple of months; if it does not, another diagnosis is sought.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with acute glomerulonephritis develops hypertension and oedema.",
      prompt: "Compare what the glomerulus and the tubule are each doing.",
      keyPoints: ["Glomerular inflammation reduces filtering surface", "GFR falls", "Tubular reabsorption of sodium continues", "Salt and water retained", "Expanded volume raises blood pressure and causes oedema"],
      model: "Inflammatory cells and proliferating glomerular cells narrow the capillary loops, so less is filtered. The tubules are intact and go on reabsorbing sodium and water, so the body retains both. Plasma volume expands, raising blood pressure and pushing fluid into the tissues.",
      rule: "Filter less, reabsorb the same: retain salt and water.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old man has three weeks of malaise, nosebleeds and nasal crusting, then coughs up blood. Creatinine has risen from 90 to 380 micromol/L in ten days. Dipstick: blood 3+, protein 2+.",
      prompt: "What is the likely diagnosis, and how urgent is it?",
      keyPoints: ["Upper airway, lung and kidney involvement", "Rapidly progressive GN", "ANCA-associated vasculitis", "Anti-GBM disease also possible", "Same-day referral, urgent antibodies and biopsy"],
      model: "A pulmonary-renal syndrome with rapidly progressive glomerulonephritis. Nasal disease suggests ANCA-associated vasculitis (granulomatosis with polyangiitis); anti-GBM disease must also be tested for. This is an emergency: same-day nephrology referral, urgent ANCA and anti-GBM antibody and early immunosuppression.",
      answerLabel: "ANCA-associated vasculitis with rapidly progressive GN",
      rule: "Lungs and kidneys bleeding together: act today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 26-year-old man has had three episodes of visible haematuria, each starting a day after an upper respiratory infection and clearing within days. Between episodes he has non-visible haematuria and mild proteinuria. Complement levels are normal.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "IgA nephropathy", why: "Correct. Recurrent haematuria within a day or two of mucosal infection, with normal complement." },
        { text: "Post-streptococcal glomerulonephritis", why: "Follows infection by one to three weeks, lowers C3 and rarely recurs.", errorType: "discrimination" },
        { text: "Minimal change disease", why: "Causes nephrotic syndrome without haematuria.", errorType: "discrimination" },
        { text: "Bladder cancer", why: "Unlikely at this age and does not explain proteinuria or the link with infection.", errorType: "application" },
        { text: "Anti-GBM disease", why: "Causes rapidly progressive kidney failure, not recurrent self-limiting episodes.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "IgA nephropathy is the commonest primary glomerulonephritis. Biopsy shows mesangial IgA deposits.",
      rule: "Days after a sore throat: IgA. Weeks after: post-streptococcal.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old woman has a facial rash, joint pains, ankle oedema, blood and protein on dipstick and a rising creatinine. ANA and anti-dsDNA are strongly positive; C3 and C4 are low.",
      lead: "Which investigation will most directly guide her treatment?",
      options: [
        { text: "Renal biopsy", why: "Correct. The histological class of lupus nephritis determines the intensity of immunosuppression." },
        { text: "Repeat ANA titre", why: "The diagnosis of lupus is already clear.", errorType: "application" },
        { text: "Antistreptolysin O titre", why: "Tests for a different cause.", errorType: "discrimination" },
        { text: "CT urogram", why: "Looks for urological causes of haematuria and gives contrast to an injured kidney.", errorType: "application" },
        { text: "Cystoscopy", why: "The bleeding is glomerular.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Serology names the disease; biopsy shows what it is doing to the kidney and how reversible it is.",
      rule: "Serology says who, biopsy says how bad.",
    },
    q5: {
      kind: "management",
      stem: "A 55-year-old man is found to have a creatinine of 310 micromol/L, up from 105 two weeks ago. Dipstick: blood 3+, protein 3+. He is not dehydrated and ultrasound shows normal-sized, unobstructed kidneys.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Same-day discussion with nephrology", why: "Correct. Suspected rapidly progressive GN; delay costs nephrons." },
        { text: "Intravenous fluids and repeat bloods in a week", why: "He is not volume depleted, and a week is too long.", errorType: "sequencing" },
        { text: "Routine outpatient urology referral for haematuria", why: "The picture is glomerular and urgent.", errorType: "discrimination" },
        { text: "Start an NSAID for presumed inflammation", why: "NSAIDs reduce renal perfusion and worsen injury.", errorType: "mechanism" },
        { text: "Await the immunology results before contacting anyone", why: "Referral should not wait for antibodies.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "An active urine sediment with a rapidly rising creatinine and no prerenal or postrenal cause is rapidly progressive GN until shown otherwise.",
      rule: "Blood, protein and a climbing creatinine: phone the renal team.",
      safetyCritical: true,
    },
  },
  levels: {
    "Antibody or immune complex reaches the glomerulus": { beginner: "Antibodies lodge in the kidney filters" },
    "Complement activation and glomerular inflammation": { beginner: "The filters become inflamed" },
    "Filtration barrier is breached": { beginner: "The filter wall breaks" },
    "Cola-coloured urine (visible haematuria)": { beginner: "Brown, cola-coloured urine" },
    "Blood and protein on dipstick; red cell casts": { beginner: "Urine test shows blood and protein" },
    "Glomerular filtration rate falls": { beginner: "The filters slow down" },
    "Hypertension and oedema": { beginner: "High blood pressure and puffiness" },
    "Crescents: rapidly progressive GN": { beginner: "Filters can be destroyed within weeks" },
    "Scarring and chronic kidney disease": { beginner: "Scarring and lasting kidney damage" },
  },
  enquiry: {
    opening: "IgA is an antibody made mainly to protect the gut and airways. In the commonest glomerulonephritis it ends up in the kidney instead.",
    questions: [
      {
        question: "Why does an antibody made at mucosal surfaces deposit in the glomerulus in IgA nephropathy?",
        status: "emerging",
        answer: {
          beginner: "In some people this antibody is made with a slightly faulty sugar coating. The body treats it as foreign, clumps form, and the clumps catch in the kidney filters.",
          student: "The leading 'multi-hit' model: IgA1 with too little galactose on its hinge region is produced; antibodies form against it; the resulting immune complexes deposit in the mesangium and activate complement and mesangial cells. Mucosal infection increases production, which fits the timing of haematuria.",
          advanced: "The model is supported by laboratory and genetic studies, but many people with the abnormal IgA1 never develop disease, mesangial IgA is found in some healthy kidneys, and the model does not yet explain the wide range of outcomes. Treatments aimed at mucosal IgA production and at complement are being studied.",
        },
        discriminate: "Among people with galactose-deficient IgA1, what distinguishes those who develop nephropathy from those who do not?",
        limits: "Levels of the abnormal IgA1 overlap between patients and healthy people, so it is not a diagnostic test.",
        claims: ["KID-GN-010"],
      },
    ],
  },
  sources: [S.ng203, S.ng148, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-GN-010", text: "Structure of the filtration barrier, immune mechanisms of glomerular injury, the nephritic to nephrotic spectrum and how site of injury relates to presentation, features and timing of IgA nephropathy and post-streptococcal GN, complement patterns, pulmonary-renal syndromes, crescent formation in rapidly progressive GN, progression to chronic kidney disease, and the multi-hit model of IgA nephropathy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-GN-001", text: "Detect AKI by a creatinine rise of 26 micromol/L or more within 48 hours, a 50% or more rise known or presumed within 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours in adults (8 hours in children; children also a 25% fall in eGFR in 7 days); monitor creatinine, typically daily in hospital. Urine dipstick for blood, protein, leucocytes, nitrites and glucose as soon as AKI is suspected; think of nephritis if haematuria and proteinuria without infection or catheter trauma. Ultrasound not routinely when the cause is identified; within 6 hours if pyonephrosis suspected; within 24 hours if no cause found or at risk of obstruction. Refer upper tract obstruction to urology (immediately for pyonephrosis, obstructed solitary kidney, bilateral obstruction or complications); nephrostomy or stenting within 12 hours. Do not routinely offer loop diuretics (consider for fluid overload awaiting RRT or during recovery); do not offer low-dose dopamine. Refer immediately for RRT if hyperkalaemia, metabolic acidosis, uraemic complications, fluid overload or pulmonary oedema do not respond to medical management; discuss with nephrology within 24 hours for possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma, no clear cause, inadequate response, complications, stage 3 AKI, a transplant, or CKD stage 4 or 5.", source: "nice-ng148", locator: "Recommendations 1.3.1, 1.3.2, 1.4.2 to 1.4.6, 1.5.1 to 1.5.5, 1.5.8, 1.5.11, 1.5.15", review: "unreviewed" },
    { id: "KID-GN-002", text: "Renal ultrasound indications; BP targets by ACR (below 140/90 if ACR under 70, below 130/80 if 70 or more); ACE inhibitor or ARB thresholds (diabetes ACR 3 or more; no diabetes ACR 70 or more; hypertension with ACR above 30); potassium and eGFR checks before and 1 to 2 weeks after; potassium above 5.0 do not routinely start, 6.0 stop; accept eGFR fall under 25% or creatinine rise under 30%; no dual RAS blockade; SGLT2 inhibitor criteria; finerenone; antiplatelets for secondary prevention; referral criteria including the Kidney Failure Risk Equation above 5% at 5 years.", source: "nice-ng203", locator: "Recommendations 1.2.5, 1.5.5, 1.6.1 to 1.6.23", review: "unreviewed" },
    { id: "KID-GN-020", text: "Urinalysis with quantified proteinuria, renal function, immunology screen, ultrasound and renal biopsy; same-day nephrology referral for suspected rapidly progressive GN or pulmonary haemorrhage; supportive treatment with blood pressure control, renin-angiotensin blockade, salt restriction and diuretics; supportive care for post-streptococcal GN; immunosuppression by biopsy diagnosis, including corticosteroids with cyclophosphamide or rituximab for ANCA vasculitis and plasma exchange for anti-GBM disease; renal replacement therapy and long-term follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
