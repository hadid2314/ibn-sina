import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * End stage renal disease, with renal replacement therapy and transplantation. Teaching draft, not clinically
 * reviewed. Investigation and management points come from general UK teaching and have not yet been checked
 * against UK guidance. Slowing chronic kidney disease is on its own page.
 */
export const endStageRenalDisease: TopicPage = {
  slug: "end-stage-renal-disease",
  vignette: {
    text:
      "A 49-year-old teacher with polycystic kidneys has been followed in the renal clinic for years. Over three months she has lost her appetite, feels sick in the mornings, itches at night and is too tired to work full days. Her ankles are swollen. Her estimated glomerular filtration rate is 9 mL/min/1.73 m2, potassium 5.6 mmol/L, bicarbonate 17 mmol/L and haemoglobin 96 g/L. Her sister has offered to be tested as a donor.",
    question: "Her kidney function has been low for a long time. What has changed, and what are her options now?",
    reveal:
      "Kidney failure with uraemic symptoms. Too few nephrons remain to clear waste, potassium, acid and fluid, and symptoms rather than the number alone signal that replacement is needed. Her choices are a transplant (ideally from a living donor before dialysis is needed), haemodialysis, peritoneal dialysis, or conservative care without dialysis. A transplant offers the best survival and quality of life for those fit enough to have one.",
  },
  summary: {
    beginner:
      "End stage renal disease means the kidneys can no longer keep a person well. Waste, salt, water and potassium build up. Life can be sustained by dialysis, which cleans the blood with a machine or through the lining of the abdomen, or by a kidney transplant. Some people, usually older and frail, choose supportive care without dialysis.",
    student:
      "End stage renal disease (ESRD) is chronic kidney disease stage G5: an estimated glomerular filtration rate (eGFR) below 15 mL/min/1.73 m2, or treatment with renal replacement therapy (RRT). RRT is started for uraemic symptoms or complications that cannot be controlled medically, not at a fixed eGFR. Options: haemodialysis (typically three sessions a week through an arteriovenous fistula), peritoneal dialysis (continuous ambulatory or automated, through a catheter in the abdomen), kidney transplantation (living or deceased donor, with lifelong immunosuppression) and conservative management. Preparation should begin well before RRT is needed: education, fistula formation or catheter placement, and transplant assessment. Cardiovascular disease is the main cause of death.",
    advanced:
      "Dialysis replaces only a fraction of normal solute clearance and none of the kidney's endocrine or metabolic work, so anaemia, mineral and bone disorder and cardiovascular risk continue. Residual urine output is valuable and worth preserving. In frail older people with heavy comorbidity, dialysis may not lengthen life compared with conservative care and may worsen its quality. After transplantation, the balance shifts from uraemia to the consequences of immunosuppression: infection, cancer, diabetes and calcineurin inhibitor toxicity.",
  },
  normal: {
    beginner: "Healthy kidneys filter the blood all day and night, remove waste and spare water, keep potassium and acid level, and make hormones for blood pressure, red cells and bone.",
    student:
      "Continuous filtration and selective reabsorption clear urea, creatinine, potassium, phosphate and acid and adjust sodium and water. The kidney also makes erythropoietin, renin and active vitamin D.",
    advanced: "Adaptation by surviving nephrons maintains balance until very little function remains, which is why symptoms come late and then progress quickly.",
  },
  keyPoints: [
    "ESRD is eGFR below 15 or dependence on renal replacement therapy.",
    "Start RRT for symptoms or complications, not for a number.",
    "Transplantation gives the best survival and quality of life for suitable patients.",
    "Protect the fistula arm: no blood pressure cuffs, cannulas or venepuncture.",
    "Cloudy dialysis fluid with abdominal pain is peritoneal dialysis peritonitis.",
    "Fever in a transplant recipient is serious: think opportunistic infection.",
  ],
  mechanism: [
    {
      id: "ckd",
      kind: "trigger",
      label: "Progressive chronic kidney disease",
      why: {
        beginner: "Years of damage from diabetes, high blood pressure, inherited cysts or inflammation destroy most of the kidney's filters.",
        student: "Diabetic kidney disease is the leading cause; others are glomerulonephritis, polycystic kidney disease, hypertension and renovascular disease, and chronic obstruction or reflux.",
      },
      claims: ["KID-ESRD-010"],
    },
    {
      id: "failure",
      kind: "process",
      label: "Too few nephrons to maintain balance",
      from: [{ id: "ckd", verb: "leaves", type: "causes" }],
      why: {
        beginner: "The remaining filters cannot keep up with the body's daily load of waste, salt, water and acid.",
        student: "At eGFR below about 15, excretion of nitrogenous waste, potassium, phosphate, hydrogen ions, sodium and water falls behind intake and production.",
      },
      claims: ["KID-ESRD-010"],
    },
    {
      id: "uraemia",
      kind: "symptom",
      label: "Uraemic symptoms",
      from: [{ id: "failure", verb: "lets toxins accumulate, causing", type: "causes" }],
      why: {
        beginner: "Built-up waste causes sickness, loss of appetite, itching, tiredness and muddled thinking.",
        student: "Anorexia, nausea, itch, fatigue, restless legs and poor concentration; late features are pericarditis, encephalopathy, neuropathy and bleeding.",
      },
      claims: ["KID-ESRD-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "High potassium, phosphate and urea; low bicarbonate and haemoglobin",
      from: [{ id: "failure", verb: "is shown by", type: "reveals" }],
      why: "Retained solutes and acid, with erythropoietin deficiency and raised parathyroid hormone.",
      claims: ["KID-ESRD-010"],
    },
    {
      id: "overload",
      kind: "sign",
      label: "Fluid overload and hypertension",
      from: [{ id: "failure", verb: "retains salt and water, causing", type: "causes" }],
      why: {
        beginner: "Salt and water stay in the body, raising blood pressure and causing swelling and breathlessness.",
        student: "Oedema, raised jugular venous pressure, hypertension and pulmonary oedema as urine output falls.",
      },
      claims: ["KID-ESRD-010"],
    },
    {
      id: "rrt",
      kind: "compensation",
      label: "Dialysis or a transplant takes over",
      from: [{ id: "failure", verb: "is replaced by", type: "compensates" }],
      predict: "Dialysis clears small solutes and removes fluid. Which of the kidney's jobs does it not do?",
      why: {
        beginner: "Dialysis filters the blood across an artificial membrane or the lining of the abdomen. A transplanted kidney does the whole job, but the immune system has to be held back.",
        student: "Dialysis removes solute by diffusion across a semipermeable membrane and water by a pressure or osmotic gradient; it does not replace erythropoietin or vitamin D activation. A transplant restores all functions at the cost of lifelong immunosuppression.",
      },
      claims: ["KID-ESRD-010"],
    },
    {
      id: "access",
      kind: "complication",
      label: "Access problems and dialysis infection",
      from: [{ id: "rrt", verb: "by dialysis risks", type: "risk" }],
      why: {
        beginner: "The fistula or tube that makes dialysis possible can clot or become infected.",
        student: "Haemodialysis: fistula thrombosis or stenosis, line sepsis, hypotension and cramps during sessions. Peritoneal dialysis: peritonitis, exit-site infection, catheter failure and, rarely, encapsulating peritoneal sclerosis.",
      },
      claims: ["KID-ESRD-010"],
    },
    {
      id: "graft",
      kind: "complication",
      label: "Rejection, infection and cancer after transplant",
      from: [{ id: "rrt", verb: "by transplant risks", type: "risk" }],
      why: {
        beginner: "The body may attack the new kidney. The medicines that prevent this also lower defences against infections and some cancers.",
        student: "Rejection (hyperacute, acute, chronic), opportunistic infection (cytomegalovirus, Pneumocystis, BK virus), skin cancer and post-transplant lymphoproliferative disorder, new-onset diabetes and calcineurin inhibitor nephrotoxicity.",
      },
      claims: ["KID-ESRD-010"],
    },
    {
      id: "cvd",
      kind: "complication",
      label: "Cardiovascular death",
      from: [
        { id: "overload", verb: "with vascular calcification leads to", type: "risk" },
        { id: "bloods", verb: "adds arrhythmia risk to", type: "risk" },
      ],
      why: "Left ventricular hypertrophy, vascular calcification, fluid and potassium shifts make cardiovascular disease the commonest cause of death on dialysis and after transplantation.",
      claims: ["KID-ESRD-010"],
    },
  ],
  mindMap: [
    { label: "Options", items: ["Kidney transplant", "Haemodialysis", "Peritoneal dialysis", "Conservative management"] },
    { label: "Haemodialysis", items: ["Arteriovenous fistula", "Tunnelled central line", "Three sessions a week", "Fluid and potassium restriction", "Home or centre based"] },
    { label: "Peritoneal dialysis", items: ["Tenckhoff catheter", "Continuous ambulatory exchanges", "Automated overnight", "Peritonitis", "Done at home"] },
    { label: "Transplant", items: ["Living or deceased donor", "Placed in the iliac fossa", "Tacrolimus", "Mycophenolate", "Prednisolone", "Rejection"] },
    { label: "Urgent dialysis", items: ["Refractory hyperkalaemia", "Refractory pulmonary oedema", "Severe acidosis", "Uraemic pericarditis", "Uraemic encephalopathy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Uraemic symptoms", node: "uraemia", presents: ["nausea", "pruritus", "fatigue"], detail: "Loss of appetite, nausea, itch, tiredness, restless legs and poor concentration." },
      { text: "Breathlessness and ankle swelling", node: "overload", presents: ["breathlessness", "peripheral-oedema-and-ankle-swelling"] },
      { text: "On peritoneal dialysis: abdominal pain with cloudy dialysis fluid", node: "access", presents: ["abdominal-pain"] },
      { text: "After transplant: fever, or a tender graft with falling urine output", node: "graft", presents: ["fever"] },
    ],
    signs: [
      { text: "Fluid overload and hypertension", node: "overload", presents: ["high-blood-pressure"] },
      { text: "Pallor, sallow skin and scratch marks", node: "uraemia", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Arteriovenous fistula with a thrill and bruit, or a peritoneal or tunnelled line", node: "access", detail: "Loss of the thrill suggests thrombosis and needs urgent vascular access review." },
      { text: "Transplant scar and smooth mass in an iliac fossa", node: "graft", presents: ["abdominal-mass"] },
      { text: "Pericardial rub or flapping tremor in severe uraemia", node: "uraemia" },
    ],
    labs: [
      { text: "High potassium, phosphate and urea; low bicarbonate and haemoglobin", node: "bloods", presents: ["electrolyte-abnormalities", "chronic-kidney-disease-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urea and electrolytes, bicarbonate, full blood count, calcium, phosphate and parathyroid hormone",
        shows: {
          beginner: "Shows how much waste, potassium and acid have built up, and whether the blood count and bone chemistry are affected.",
          student: "Severity of kidney failure and its complications: hyperkalaemia, acidosis, anaemia and mineral and bone disorder. The trend with symptoms guides the timing of RRT.",
        },
        node: "bloods",
        claims: ["KID-ESRD-020"],
      },
      { test: "ECG and chest radiograph when unwell", shows: "Hyperkalaemic changes, pericarditis, pulmonary oedema.", node: "overload", claims: ["KID-ESRD-020"] },
    ],
    confirmatory: [
      { test: "Assessment for dialysis access and transplantation", shows: "Vein mapping for a fistula; blood group, tissue typing, virology, cardiovascular fitness and a search for cancer and infection before transplant listing or living donation.", node: "rrt", claims: ["KID-ESRD-001", "KID-ESRD-020"] },
    ],
    definitive: [
      { test: "Peritoneal dialysis fluid cell count and culture when the fluid is cloudy", shows: "A raised white cell count with neutrophils confirms peritonitis and culture guides antibiotics.", node: "access", claims: ["KID-ESRD-020"] },
      { test: "In a transplant recipient with rising creatinine: immunosuppressant level, urine culture, graft ultrasound with Doppler, viral tests and biopsy", shows: "Separates rejection from obstruction, vascular thrombosis, infection and drug toxicity.", node: "graft", claims: ["KID-ESRD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat hyperkalaemia and pulmonary oedema as emergencies and arrange urgent dialysis if they do not respond", claims: ["KID-ESRD-020"] },
      { action: "Suspected line sepsis, peritoneal dialysis peritonitis or an unwell transplant recipient: take cultures, start treatment and contact the renal unit the same day", claims: ["KID-ESRD-020"] },
    ],
    firstLine: [
      { action: "Prepare at least 1 year ahead: education and shared decision about transplant, haemodialysis, peritoneal dialysis or conservative care; create an arteriovenous fistula around 6 months before dialysis (peritoneal catheter around 2 weeks before); assess for transplant, including living donors", claims: ["KID-ESRD-001"] },
      { action: "Continue managing anaemia, mineral and bone disorder, acidosis, blood pressure and diet (potassium, phosphate, salt and fluid)", claims: ["KID-ESRD-001", "KID-ESRD-020"] },
      { action: "Preserve arm veins and protect the fistula arm from cannulas, venepuncture and blood pressure cuffs", claims: ["KID-ESRD-020"] },
    ],
    definitive: [
      { action: "Kidney transplantation for those fit enough, ideally before dialysis is needed, with lifelong immunosuppression (commonly tacrolimus, mycophenolate and prednisolone)", detail: "Tacrolimus levels are raised by medicines that inhibit its metabolism, such as clarithromycin and azole antifungals, and lowered by enzyme inducers; check before prescribing.", claims: ["KID-ESRD-001", "KID-ESRD-020"] },
      { action: "Haemodialysis or peritoneal dialysis, chosen by the patient's preference, home circumstances and medical suitability", claims: ["KID-ESRD-001", "KID-ESRD-020"] },
    ],
    escalation: [
      { action: "Conservative (non-dialytic) management with symptom control and advance care planning for those who choose it or are unlikely to benefit from dialysis; palliative care when dialysis is withdrawn", claims: ["KID-ESRD-001", "KID-ESRD-020"] },
    ],
  },
  reasoning: [
    { answer: "The kidneys clear waste, potassium, acid, salt and water continuously and make erythropoietin and active vitamin D." },
    { answer: "So few nephrons remain that intake and production outrun excretion." },
    { answer: "Uraemia, hyperkalaemia, acidosis, fluid overload, anaemia, bone disease and accelerated cardiovascular disease." },
    { answer: "Loss of appetite, nausea, itch, tiredness, swelling and breathlessness on a background of known kidney disease." },
    { answer: "Acute kidney injury on top of chronic disease, which may be reversible; and in treated patients, complications of dialysis or transplant." },
    { answer: "Hyperkalaemia, pulmonary oedema, pericarditis, encephalopathy, cloudy dialysis fluid, a silent fistula, or fever or graft pain after transplant." },
    { answer: "Plan ahead, choose the replacement that fits the person, transplant when possible, and keep treating what dialysis does not replace." },
    { answer: "Frailty and comorbidity may favour conservative care; a willing living donor may allow transplant before dialysis." },
  ],
  twist: {
    change: "Two years after a successful transplant she is prescribed clarithromycin for a chest infection. A week later she has a tremor and her creatinine has risen.",
    consequence: "Clarithromycin has inhibited tacrolimus metabolism and the level has become toxic, injuring the graft. The cause is a medicine interaction, not rejection: check the level, change the antibiotic and involve the transplant unit.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how haemodialysis removes potassium and fluid, and name two functions of the kidney that it does not replace.",
      prompt: "Think about what crosses the membrane, and what the kidney makes.",
      keyPoints: ["Blood and dialysate separated by a semipermeable membrane", "Solutes diffuse down concentration gradients", "Water removed by a pressure gradient (ultrafiltration)", "No erythropoietin", "No activation of vitamin D"],
      model: "Blood flows past a semipermeable membrane with dialysis fluid on the other side. Potassium, urea and other small solutes diffuse down their concentration gradients into the fluid, bicarbonate diffuses in, and a pressure gradient drives water across. The kidney's hormonal work is not replaced, so erythropoietin and active vitamin D still have to be given.",
      rule: "Dialysis filters; it does not make hormones.",
    },
    q2: {
      kind: "recognition",
      stem: "A man on peritoneal dialysis has a day of abdominal pain. This morning's drained fluid was cloudy. Temperature 37.9 degrees C.",
      prompt: "What is the diagnosis and the key test?",
      keyPoints: ["Peritoneal dialysis", "Abdominal pain", "Cloudy effluent", "Peritonitis", "Fluid white cell count and culture"],
      model: "Peritoneal dialysis peritonitis. Send the fluid for white cell count and culture and start antibiotics, usually given into the peritoneum, through the renal unit.",
      answerLabel: "Peritoneal dialysis peritonitis",
      rule: "Cloudy bag: peritonitis until proven otherwise.",
    },
    q3: {
      kind: "management",
      stem: "A 45-year-old man with an eGFR of 14 and declining function is otherwise fit. His wife wishes to donate a kidney and is a suitable match.",
      lead: "Which approach offers him the best long-term outcome?",
      options: [
        { text: "Living donor transplant before dialysis is needed", why: "Correct. Pre-emptive living donor transplantation gives the best graft and patient survival." },
        { text: "Haemodialysis for two years, then transplant", why: "Time on dialysis worsens transplant outcomes.", errorType: "sequencing" },
        { text: "Peritoneal dialysis indefinitely", why: "A fit patient with a donor does better with a transplant.", errorType: "application" },
        { text: "Conservative management", why: "For those unlikely to benefit from, or who decline, RRT.", errorType: "application" },
        { text: "Wait until eGFR is below 5 before any planning", why: "Planning should begin well before RRT is needed.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Transplantation is the treatment of choice for suitable patients, and avoiding dialysis altogether is better still.",
      rule: "If fit and a donor exists, transplant first.",
    },
    q4: {
      kind: "investigation",
      stem: "Six weeks after a kidney transplant, a woman's creatinine rises from 110 to 190 micromol/L. The graft is not tender and urine output is normal. Tacrolimus level is in range. Ultrasound with Doppler shows good perfusion and no hydronephrosis.",
      lead: "Which investigation will establish the cause?",
      options: [
        { text: "Transplant biopsy", why: "Correct. With obstruction, vascular problems and drug toxicity excluded, biopsy is needed to diagnose rejection." },
        { text: "Repeat creatinine in a month", why: "Untreated rejection damages the graft.", errorType: "sequencing" },
        { text: "Plain abdominal radiograph", why: "Gives no information about the graft.", errorType: "knowledge" },
        { text: "Native kidney ultrasound", why: "The native kidneys are not contributing.", errorType: "application" },
        { text: "Serum erythropoietin", why: "Does not explain the rise in creatinine.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Acute rejection is often silent. Biopsy distinguishes it from infection such as BK virus and from drug toxicity.",
      rule: "Unexplained creatinine rise in a graft: biopsy.",
    },
    q5: {
      kind: "discrimination",
      stem: "A haemodialysis patient misses two sessions. He is breathless with crackles to the mid zones; potassium is 7.1 mmol/L with broad QRS complexes.",
      lead: "After intravenous calcium and insulin with glucose, what is the definitive treatment?",
      options: [
        { text: "Urgent haemodialysis", why: "Correct. He makes no urine, so only dialysis removes potassium and fluid." },
        { text: "Intravenous furosemide", why: "Ineffective without kidney function.", errorType: "mechanism" },
        { text: "Two litres of intravenous saline", why: "Worsens pulmonary oedema.", errorType: "application" },
        { text: "Oral potassium binder and discharge", why: "Too slow, and does not treat fluid overload.", errorType: "sequencing" },
        { text: "Repeat insulin with glucose every hour until the next routine session", why: "Only shifts potassium temporarily; none is removed.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Calcium protects the heart and insulin shifts potassium into cells for a few hours. Removal in an anuric patient requires dialysis.",
      rule: "Anuric and overloaded: dialysis is the only exit.",
      safetyCritical: true,
    },
  },
  levels: {
    "Progressive chronic kidney disease": { beginner: "Long-term kidney damage" },
    "Too few nephrons to maintain balance": { beginner: "Too few filters left" },
    "Uraemic symptoms": { beginner: "Sickness, itch and tiredness" },
    "High potassium, phosphate and urea; low bicarbonate and haemoglobin": { beginner: "Blood tests show the build-up" },
    "Fluid overload and hypertension": { beginner: "Swelling and high blood pressure" },
    "Dialysis or a transplant takes over": { beginner: "Dialysis or a new kidney takes over" },
    "Access problems and dialysis infection": { beginner: "Dialysis lines can clot or get infected" },
    "Rejection, infection and cancer after transplant": { beginner: "A new kidney can be rejected" },
    "Cardiovascular death": { beginner: "Heart disease is the main danger" },
  },
  enquiry: {
    opening: "Dialysis is life-saving, yet for some of the people who start it, it may not add to their life at all.",
    questions: [
      {
        question: "Does dialysis lengthen life for a frail older person with several other illnesses?",
        status: "debated",
        answer: {
          beginner: "Not always. For some frail people the treatment is demanding, takes up much of the time they have, and may not help them live longer than good supportive care.",
          student: "Observational studies suggest that the survival advantage of dialysis over conservative management becomes small or disappears in the oldest patients with heavy comorbidity, particularly ischaemic heart disease, while hospital days and loss of independence increase. This is why conservative care is offered as a real option.",
          advanced: "The comparison is confounded: people choosing conservative care differ from those choosing dialysis, and survival is counted from different starting points in different studies. Trial evidence has been sparse, so the size of any benefit in this group is uncertain.",
        },
        discriminate: "In similar frail patients followed from the same level of kidney function, how do survival, days at home and symptom burden compare between the two approaches?",
        limits: "Mostly non-randomised data; quality of life is measured inconsistently.",
        claims: ["KID-ESRD-010", "KID-ESRD-020"],
      },
    ],
  },
  sources: [S.ng107, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-ESRD-010", text: "Causes and pathophysiology of kidney failure, uraemic features, biochemical pattern, fluid overload, principles of haemodialysis and peritoneal dialysis (diffusion and ultrafiltration), what dialysis does not replace, complications of dialysis access, transplant rejection and complications of immunosuppression, tacrolimus interactions, cardiovascular mortality, and observational comparisons of dialysis with conservative care. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-ESRD-001", text: "NICE NG107: consider starting dialysis for symptoms of uraemia affecting daily life, biochemical measures or uncontrollable fluid overload, or at an eGFR of around 5 to 7 mL/min/1.73 m2 without symptoms; start assessment for renal replacement therapy or conservative management at least 1 year ahead, with shared decision-making; offer a choice of RRT or conservative management; include living donor transplantation, and offer pre-emptive living donor transplant or pre-emptive listing to eligible people; do not exclude from transplant on BMI alone; offer dialysis at home or in centre (consider haemodiafiltration in centre; peritoneal dialysis first choice for children 2 years and under); create an arteriovenous fistula around 6 months before dialysis, with ultrasound vessel mapping, and a surgically placed peritoneal catheter around 2 weeks before; specialist renal dietitian assessment.", source: "nice-ng107", locator: "Recommendations 1.1.2, 1.2.1-1.2.3, 1.3.1-1.3.11, 1.4.1-1.4.4, 1.5.4, 1.6.1-1.6.2, 1.7.1-1.7.2, 1.8.1-1.8.11", review: "unreviewed" },
    { id: "KID-ESRD-020", text: "Definition of ESRD, emergency management of hyperkalaemia, pulmonary oedema, line sepsis and peritonitis, transplant immunosuppression and graft dysfunction, fistula arm protection, and management of anaemia, bone disease and acidosis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
