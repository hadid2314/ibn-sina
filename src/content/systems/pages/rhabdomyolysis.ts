import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Rhabdomyolysis. Teaching draft, not clinically reviewed.
 * No UK guideline was read for this page: investigation and management are general UK teaching and flagged unchecked.
 */
export const rhabdomyolysis: TopicPage = {
  slug: "rhabdomyolysis",
  vignette: {
    text:
      "An 81-year-old woman is found by a neighbour on her kitchen floor, where she has lain since falling the previous evening. She is cold, dry and has a swollen, tender, bruised right thigh and buttock. The little urine she passes is the colour of cola. The dipstick is strongly positive for blood, but the laboratory sees no red cells on microscopy. Her potassium is 6.4 mmol/L and creatinine 248 µmol/L.",
    question: "Why does the dipstick say blood when there are no red cells, and what links her thigh to her kidneys?",
    reveal:
      "Rhabdomyolysis after a long lie. Pressure starved the muscle of blood; the dying fibres released their contents, including myoglobin, potassium and creatine kinase. Myoglobin is filtered by the kidney, reacts on the dipstick as blood and injures the tubules, while fluid pooling in the damaged muscle leaves the kidneys underperfused. She needs an ECG and treatment of hyperkalaemia now, generous intravenous fluids with close monitoring, and a creatine kinase level to confirm the diagnosis.",
  },
  summary: {
    beginner:
      "Rhabdomyolysis means breakdown of muscle. Damaged muscle spills its contents into the blood. One of these, a red pigment called myoglobin, can clog and poison the kidneys and turns the urine dark brown; another, potassium, can upset the heart rhythm. It happens after crush injuries, lying on the floor for hours, extreme exercise, some drugs and seizures. Treatment is plenty of fluid through a drip, started early.",
    student:
      "Rhabdomyolysis is skeletal muscle necrosis with release of intracellular contents. Causes: crush injury and prolonged immobility (long lie), compartment syndrome, extreme exertion, seizures, hyperthermia, medicines and drugs (statins, especially with interacting medicines; alcohol, cocaine, amfetamines), neuroleptic malignant syndrome, infections, electrolyte disturbance and inherited myopathies. Features: muscle pain, weakness and swelling, dark urine, and often little to find. Tests: markedly raised creatine kinase (CK), urine dipstick positive for blood with no red cells on microscopy (myoglobinuria), hyperkalaemia, hyperphosphataemia, early hypocalcaemia, raised urate, metabolic acidosis and acute kidney injury (AKI). Management: early, generous intravenous crystalloid titrated to urine output, treatment of hyperkalaemia, removal of the cause, and renal replacement therapy for refractory hyperkalaemia, acidosis or fluid overload. Complications: AKI, arrhythmia, compartment syndrome and disseminated intravascular coagulation.",
    advanced:
      "Whatever the cause, the final pathway is failure of the muscle cell's energy supply or membrane, a rise in cytosolic calcium and activation of proteases. Myoglobin harms the kidney in three ways: intrarenal vasoconstriction, direct oxidant injury from its haem iron to proximal tubular cells, and cast formation with uromodulin in acidic, concentrated urine. Calcium behaves in two phases: it is deposited in injured muscle early and released during recovery, so early replacement risks later hypercalcaemia. CK predicts kidney injury poorly in an individual; volume status, acidosis and the cause matter as much.",
  },
  normal: {
    beginner:
      "Muscle cells are packed with potassium, phosphate and proteins that stay inside the cell wall. Myoglobin is the muscle's own oxygen store.",
    student:
      "The sarcolemma and ATP-dependent pumps keep intracellular calcium very low and potassium high. Myoglobin, a small haem protein, stays within the cell; any that escapes is bound in plasma and little reaches the urine. Skeletal muscle holds most of the body's potassium.",
    advanced:
      "Sodium-potassium ATPase and the sarcoplasmic reticulum calcium pump consume a large share of resting muscle ATP, so any energy failure quickly raises cytosolic calcium.",
  },
  keyPoints: [
    "Dipstick positive for blood with no red cells on microscopy: think myoglobin.",
    "Check potassium and an ECG first; hyperkalaemia is what kills early.",
    "CK is markedly raised and confirms the diagnosis.",
    "Early generous intravenous fluid protects the kidneys.",
    "Do not correct asymptomatic hypocalcaemia; watch the limbs for compartment syndrome.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Muscle injury: long lie, crush, exertion, drugs, seizures",
      why: {
        beginner: "Muscle is squashed, starved of blood, overworked or poisoned.",
        student: "Direct trauma or pressure ischaemia, excessive energy demand (exertion, seizures, hyperthermia), toxins and medicines (statins, alcohol, stimulants), infection, electrolyte depletion or an inherited metabolic myopathy.",
      },
      claims: ["KID-RHAB-010"],
    },
    {
      id: "necrosis",
      kind: "process",
      label: "Muscle cell energy failure and necrosis",
      from: [{ id: "insult", verb: "depletes ATP or ruptures the membrane, causing", type: "causes" }],
      why: {
        beginner: "The muscle cells run out of energy, their walls fail and the cells die.",
        student: "Pump failure lets calcium accumulate in the cytosol, activating proteases and phospholipases that destroy the cell. Reperfusion adds oxidant injury.",
      },
      claims: ["KID-RHAB-010"],
    },
    {
      id: "release",
      kind: "process",
      label: "Cell contents spill into the blood",
      from: [{ id: "necrosis", verb: "releases myoglobin, potassium, phosphate and CK, so", type: "causes" }],
      predict: "Which of the released substances is the most immediate threat to life, and how would you look for its effect at the bedside?",
      why: {
        beginner: "Everything that was inside the muscle cells leaks into the bloodstream.",
        student: "Potassium, phosphate, urate precursors, organic acids, myoglobin and enzymes enter the circulation; water and sodium move the other way into the injured muscle.",
      },
      claims: ["KID-RHAB-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Muscle pain, swelling and weakness",
      from: [{ id: "necrosis", verb: "is felt as", type: "causes" }],
      why: "Affected muscles are tender, swollen and weak, though many patients have few muscle symptoms, especially when drowsy or after a long lie.",
      claims: ["KID-RHAB-010"],
    },
    {
      id: "ck",
      kind: "lab",
      label: "Very high creatine kinase",
      from: [{ id: "release", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "A blood test for a muscle enzyme is many times higher than normal.",
        student: "CK rises within hours, peaks over the first few days and falls steadily if injury has stopped. A level that keeps rising suggests continuing muscle damage such as compartment syndrome.",
      },
      claims: ["KID-RHAB-010"],
    },
    {
      id: "urine",
      kind: "sign",
      label: "Dark urine: myoglobinuria",
      from: [{ id: "release", verb: "myoglobin is filtered, giving", type: "causes" }],
      why: "Myoglobin is small enough to be filtered. It colours the urine red-brown and reacts with the dipstick haem pad, but there are no red cells on microscopy.",
      claims: ["KID-RHAB-010"],
    },
    {
      id: "potassium",
      kind: "lab",
      label: "Hyperkalaemia, high phosphate, low calcium",
      from: [{ id: "release", verb: "causes", type: "causes" }],
      why: {
        beginner: "Potassium from the muscle floods the blood and can stop the heart. Calcium drops because it gets stuck in the damaged muscle.",
        student: "Potassium and phosphate are released from cells; calcium precipitates with phosphate in injured muscle, giving early hypocalcaemia. Metabolic acidosis with a raised anion gap worsens hyperkalaemia.",
      },
      claims: ["KID-RHAB-010"],
    },
    {
      id: "aki",
      kind: "complication",
      label: "Acute kidney injury",
      from: [
        { id: "urine", verb: "myoglobin obstructs and injures tubules, causing", type: "risk" },
        { id: "release", verb: "fluid shift into muscle underperfuses the kidney, worsening", type: "worsens" },
      ],
      why: {
        beginner: "The pigment blocks and damages the kidney's tubes, and the kidneys are also short of blood because fluid has moved into the injured muscle.",
        student: "Hypovolaemia and renal vasoconstriction, direct haem toxicity to proximal tubules and cast obstruction in acidic urine cause acute tubular injury.",
      },
      claims: ["KID-RHAB-010"],
    },
    {
      id: "arrhythmia",
      kind: "complication",
      label: "Arrhythmia and cardiac arrest",
      from: [
        { id: "potassium", verb: "can trigger", type: "risk" },
        { id: "aki", verb: "stops potassium excretion, worsening", type: "worsens" },
      ],
      why: "Hyperkalaemia, made worse by acidosis, hypocalcaemia and failing renal excretion, causes peaked T waves, broad QRS complexes and ventricular arrhythmia.",
      claims: ["KID-RHAB-010"],
    },
  ],
  mindMap: [
    { label: "Physical causes", items: ["Long lie", "Crush injury", "Compartment syndrome", "Extreme exertion", "Seizures", "Burns and electrical injury", "Hyperthermia"] },
    { label: "Non-physical causes", items: ["Statins", "Alcohol", "Cocaine and amfetamines", "Neuroleptic malignant syndrome", "Infection", "Hypokalaemia or hypophosphataemia", "Inherited myopathy"] },
    { label: "Blood and urine", items: ["Raised creatine kinase", "Myoglobinuria", "Hyperkalaemia", "Hyperphosphataemia", "Hypocalcaemia", "Raised urate", "Metabolic acidosis"] },
    { label: "Complications", items: ["Acute kidney injury", "Arrhythmia", "Compartment syndrome", "Disseminated intravascular coagulation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Muscle pain, tenderness and weakness", node: "pain", presents: ["muscle-pain-myalgia", "limb-weakness"], claims: ["KID-RHAB-010"] },
      { text: "Dark red-brown urine", node: "urine", presents: ["haematuria", "urinary-symptoms"] },
      { text: "Reduced urine output", node: "aki", presents: ["oliguria-anuria"] },
      { text: "Found on the floor after a fall, or collapsed after exertion, a seizure or drug use", node: "insult", presents: ["falls"] },
    ],
    signs: [
      { text: "Swollen, tense, tender muscle; skin pressure damage after a long lie", node: "pain", presents: ["swollen-limb-s"] },
      { text: "Dry mucous membranes, tachycardia, low blood pressure", node: "aki", presents: ["dehydration"] },
      { text: "Pain out of proportion and pain on passive stretch suggest compartment syndrome", node: "necrosis" },
    ],
    labs: [
      { text: "Markedly raised CK", node: "ck" },
      { text: "Dipstick positive for blood, no red cells on microscopy", node: "urine", presents: ["abnormal-urinalysis"] },
      { text: "Raised potassium and phosphate, low calcium, raised urate", node: "potassium", presents: ["electrolyte-abnormalities"] },
      { text: "Raised creatinine", node: "aki", presents: ["acute-kidney-injury-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Urea and electrolytes (potassium first), venous blood gas and 12-lead ECG",
        shows: {
          beginner: "Finds a dangerous potassium level and its effect on the heart tracing, which need treating before anything else.",
          student: "Hyperkalaemia, acidosis and renal function; ECG for peaked T waves, flattened P waves and broad QRS complexes. Repeated frequently in the first day.",
        },
        node: "potassium",
        claims: ["KID-RHAB-020"],
      },
      { test: "Creatine kinase", shows: "Confirms muscle breakdown; a level many times the upper limit of normal supports the diagnosis and serial values show whether injury is continuing.", node: "ck", claims: ["KID-RHAB-020"] },
      { test: "Urine dipstick and microscopy", shows: "Positive for blood on dipstick with no red cells seen points to myoglobin.", node: "urine", claims: ["KID-RHAB-001", "KID-RHAB-020"] },
    ],
    confirmatory: [
      { test: "Calcium, phosphate, urate, liver enzymes, full blood count and clotting", shows: "Early hypocalcaemia, hyperphosphataemia and hyperuricaemia; raised transaminases of muscle origin; clotting abnormalities if disseminated intravascular coagulation develops.", node: "potassium", claims: ["KID-RHAB-020"] },
      { test: "Look for the cause: medicine and drug history, toxicology, infection screen, thyroid function and core temperature as indicated", shows: "Identifies a trigger that can be removed.", node: "insult", claims: ["KID-RHAB-020"] },
    ],
    definitive: [
      { test: "Compartment pressure measurement when clinical signs are equivocal; specialist tests for inherited myopathy after recurrent or unexplained episodes", shows: "Confirms compartment syndrome needing fasciotomy, or an underlying metabolic muscle disease.", node: "necrosis", claims: ["KID-RHAB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat hyperkalaemia with ECG changes at once: intravenous calcium to protect the heart, insulin with glucose and nebulised salbutamol to shift potassium into cells, with continuous cardiac monitoring", claims: ["KID-RHAB-020"] },
      { action: "Start intravenous crystalloid early and generously, guided by volume status and hourly urine output through a catheter", claims: ["KID-RHAB-020"] },
    ],
    firstLine: [
      { action: "Remove the cause: stop the statin or other culprit medicine, cool hyperthermia, control seizures, relieve pressure", claims: ["KID-RHAB-020"] },
      { action: "Monitor potassium, creatinine, CK and fluid balance frequently; avoid nephrotoxic medicines such as NSAIDs", claims: ["KID-RHAB-001", "KID-RHAB-020"] },
      { action: "Do not replace calcium for asymptomatic hypocalcaemia; treat only if symptomatic or to protect the heart in hyperkalaemia", claims: ["KID-RHAB-020"] },
    ],
    definitive: [
      { action: "Continue fluids until CK is falling and urine has cleared, watching for fluid overload in older patients and those who are oliguric", claims: ["KID-RHAB-020"] },
      { action: "Urgent orthopaedic or surgical review for suspected compartment syndrome; fasciotomy if confirmed", claims: ["KID-RHAB-020"] },
    ],
    escalation: [
      { action: "Refer to critical care and nephrology for renal replacement therapy when hyperkalaemia or acidosis does not respond to treatment, or there is fluid overload or anuria", claims: ["KID-RHAB-001", "KID-RHAB-020"] },
    ],
  },
  reasoning: [
    { answer: "Muscle cells hold potassium, phosphate and myoglobin inside an intact membrane, maintained by ATP-dependent pumps." },
    { answer: "Injury or energy failure kills muscle cells, which release their contents into the blood." },
    { answer: "Potassium threatens the heart, myoglobin and hypovolaemia injure the kidney, and calcium is deposited in muscle." },
    { answer: "Muscle pain and swelling with dark urine after a long lie, crush, exertion, seizure or a new medicine; often only an abnormal blood test." },
    { answer: "Visible haematuria from the urinary tract, haemolysis with haemoglobinuria, other causes of AKI, and other causes of raised CK such as myocardial infarction or myositis." },
    { answer: "Hyperkalaemia with ECG changes, oliguria, a tense painful limb and bleeding from disseminated intravascular coagulation." },
    { answer: "Make the heart safe, then restore circulating volume and keep urine flowing to dilute and flush myoglobin, while removing the cause." },
    { answer: "Refractory hyperkalaemia, anuria or fluid overload calls for dialysis; a tense compartment calls for surgery; frailty or heart failure limits how much fluid can be given." },
  ],
  twist: {
    change: "A 48-year-old man taking simvastatin is prescribed clarithromycin for a chest infection. A week later he has aching, weak thighs and brown urine.",
    consequence: "The cause is now a drug interaction: clarithromycin inhibits the enzyme that clears simvastatin, raising statin levels to a toxic range. Both medicines are stopped, he is treated in the same way, and the interaction is recorded so the combination is not repeated.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how muscle breakdown leads to acute kidney injury.",
      prompt: "Think about renal blood flow as well as the tubule.",
      keyPoints: ["Fluid sequestered in injured muscle causes hypovolaemia", "Renal vasoconstriction reduces perfusion", "Myoglobin is freely filtered", "Haem iron is directly toxic to proximal tubular cells", "Casts with uromodulin obstruct tubules in acidic concentrated urine"],
      model: "Fluid moves into the injured muscle, so the circulation is depleted and the kidney is underperfused; myoglobin adds to intrarenal vasoconstriction. Filtered myoglobin is taken up by proximal tubular cells, where its haem iron causes oxidant injury, and in concentrated acidic urine it precipitates with uromodulin to form casts that obstruct the tubules. The result is acute tubular injury.",
      rule: "Dry kidney plus pigment equals tubular injury.",
    },
    q2: {
      kind: "recognition",
      stem: "A 22-year-old collapses near the end of a marathon on a hot day. In the emergency department he has painful, swollen calves and passes a small amount of tea-coloured urine that is dipstick positive for blood. Microscopy shows no red cells.",
      prompt: "What is in the urine, and which two blood tests matter most now?",
      keyPoints: ["Exertion and heat as the trigger", "Dipstick blood without red cells", "Myoglobin", "Potassium with ECG", "Creatine kinase"],
      model: "Myoglobin from exertional rhabdomyolysis. Potassium (with an ECG) is the urgent test because hyperkalaemia can cause arrest, and creatine kinase confirms muscle breakdown.",
      answerLabel: "Myoglobinuria: check potassium and CK",
      rule: "Blood on the stick, none under the microscope: myoglobin.",
    },
    q3: {
      kind: "investigation",
      stem: "A 76-year-old man is admitted after lying on the floor for 14 hours. His CK is very high and the first blood results are awaited. He is drowsy but stable.",
      lead: "Which investigation should be done first?",
      options: [
        { text: "12-lead ECG", why: "Correct. It shows the cardiac effect of hyperkalaemia within minutes and guides immediate treatment." },
        { text: "Urinary myoglobin assay", why: "Slow and adds little once the CK and dipstick are known.", errorType: "application" },
        { text: "Renal ultrasound", why: "Does not address the immediate danger.", errorType: "sequencing" },
        { text: "Muscle biopsy", why: "No role in the acute illness.", errorType: "knowledge" },
        { text: "CT of the head", why: "May be needed after a fall but does not come before excluding a lethal arrhythmia.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Hyperkalaemia is the early killer, and the ECG is the quickest way to see whether the heart is affected.",
      rule: "Muscle breakdown: ECG first.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old woman has rhabdomyolysis after a prolonged seizure. Potassium is 4.9 mmol/L, creatinine is slightly raised, she is clinically dry and the ECG is normal.",
      lead: "What is the most important treatment?",
      options: [
        { text: "Intravenous crystalloid at a generous rate, titrated to urine output", why: "Correct. Early volume replacement is the best-supported way to prevent kidney injury." },
        { text: "Intravenous calcium replacement to correct a low calcium", why: "Calcium is deposited in muscle and returns later; replacement is avoided unless symptomatic.", errorType: "mechanism" },
        { text: "Immediate haemodialysis", why: "Reserved for refractory hyperkalaemia, acidosis, fluid overload or anuria.", errorType: "threshold" },
        { text: "Oral fluids and discharge", why: "Underestimates the risk of AKI.", errorType: "application" },
        { text: "A loop diuretic before any fluid", why: "She is volume depleted; diuresis would worsen renal perfusion.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Restoring volume and urine flow dilutes myoglobin and reverses renal underperfusion.",
      rule: "Fluids early, fluids enough.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 35-year-old has red-brown urine after a blood transfusion. Dipstick is positive for blood with no red cells on microscopy. The plasma is pink, haptoglobin is low and CK is normal.",
      lead: "What is the pigment in the urine?",
      options: [
        { text: "Haemoglobin from intravascular haemolysis", why: "Correct. Pink plasma, low haptoglobin and a normal CK point to haemoglobin, not myoglobin." },
        { text: "Myoglobin from muscle breakdown", why: "CK would be very high and the plasma clear.", errorType: "discrimination" },
        { text: "Intact red cells from the bladder", why: "Microscopy would show red cells.", errorType: "reading" },
        { text: "Bilirubin", why: "Does not react as blood on the dipstick.", errorType: "knowledge" },
        { text: "Beetroot pigment", why: "Colours urine but is dipstick negative for blood.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Both haem pigments turn the dipstick positive. Plasma colour, haptoglobin and CK tell them apart.",
      rule: "Pink plasma is haemoglobin; clear plasma with high CK is myoglobin.",
    },
  },
  levels: {
    "Muscle injury: long lie, crush, exertion, drugs, seizures": { beginner: "Muscle is crushed, overworked or poisoned" },
    "Muscle cell energy failure and necrosis": { beginner: "Muscle cells run out of energy and die" },
    "Cell contents spill into the blood": { beginner: "The cells' contents leak into the blood" },
    "Muscle pain, swelling and weakness": { beginner: "Sore, swollen, weak muscles" },
    "Very high creatine kinase": { beginner: "A muscle enzyme blood test is very high" },
    "Dark urine: myoglobinuria": { beginner: "Cola-coloured urine" },
    "Hyperkalaemia, high phosphate, low calcium": { beginner: "Dangerously high potassium in the blood" },
    "Acute kidney injury": { beginner: "The kidneys stop working properly" },
    "Arrhythmia and cardiac arrest": { beginner: "The heart rhythm can fail" },
  },
  enquiry: {
    opening: "Myoglobin forms casts in acidic urine, so making the urine alkaline ought to protect the kidney. Whether it does is far less certain than the logic suggests.",
    questions: [
      {
        question: "Does adding sodium bicarbonate or mannitol protect the kidney better than fluid alone?",
        status: "debated",
        answer: {
          beginner: "Nobody has shown clearly that it does. Giving enough ordinary fluid early is the part that everyone agrees on.",
          student: "Alkalinisation aims to reduce cast formation and haem toxicity, and mannitol to increase urine flow. Evidence comes mainly from observational studies and has not shown a consistent benefit over crystalloid alone; bicarbonate can worsen hypocalcaemia and mannitol can cause volume and osmolar problems. Practice varies between units.",
          advanced: "The mechanistic case rests on animal work showing pH-dependent precipitation of myoglobin with uromodulin and pH-dependent redox cycling of haem. In patients, the dominant modifiable factor appears to be the timing and adequacy of volume replacement, which confounds comparisons of adjuncts.",
        },
        discriminate: "A randomised comparison of crystalloid alone with crystalloid plus bicarbonate, matched for volume and timing and measuring dialysis requirement, would answer the question.",
        limits: "Patients are heterogeneous, treatment starts at very different times after injury, and the outcome of interest is uncommon enough to need large trials.",
        claims: ["KID-RHAB-010"],
      },
    ],
  },
  sources: [S.ng148, S.ukGuidance, S.textbook],
  claims: [
    { id: "KID-RHAB-010", text: "Causes of rhabdomyolysis; energy failure, calcium entry and muscle necrosis; release of potassium, phosphate, myoglobin and creatine kinase; fluid sequestration; three mechanisms of myoglobin kidney injury; biphasic calcium changes; clinical features; distinction of myoglobinuria from haemoglobinuria and haematuria; statin interactions; uncertainty over alkalinisation and mannitol. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "KID-RHAB-001", text: "Detect AKI by a creatinine rise of 26 micromol/L or more within 48 hours, a 50% or more rise known or presumed within 7 days, or urine output below 0.5 mL/kg/hour for more than 6 hours in adults (8 hours in children; children also a 25% fall in eGFR in 7 days); monitor creatinine, typically daily in hospital. Urine dipstick for blood, protein, leucocytes, nitrites and glucose as soon as AKI is suspected; think of nephritis if haematuria and proteinuria without infection or catheter trauma. Ultrasound not routinely when the cause is identified; within 6 hours if pyonephrosis suspected; within 24 hours if no cause found or at risk of obstruction. Refer upper tract obstruction to urology (immediately for pyonephrosis, obstructed solitary kidney, bilateral obstruction or complications); nephrostomy or stenting within 12 hours. Do not routinely offer loop diuretics (consider for fluid overload awaiting RRT or during recovery); do not offer low-dose dopamine. Refer immediately for RRT if hyperkalaemia, metabolic acidosis, uraemic complications, fluid overload or pulmonary oedema do not respond to medical management; discuss with nephrology within 24 hours for possible vasculitis, glomerulonephritis, interstitial nephritis or myeloma, no clear cause, inadequate response, complications, stage 3 AKI, a transplant, or CKD stage 4 or 5.", source: "nice-ng148", locator: "Recommendations 1.3.1, 1.3.2, 1.4.2 to 1.4.6, 1.5.1 to 1.5.5, 1.5.8, 1.5.11, 1.5.15", review: "unreviewed" },
    { id: "KID-RHAB-020", text: "Urgent potassium, blood gas and ECG; creatine kinase and urine dipstick with microscopy for diagnosis; further bloods and a search for the cause; emergency treatment of hyperkalaemia with intravenous calcium, insulin with glucose and salbutamol; early generous intravenous crystalloid titrated to urine output; avoiding calcium replacement for asymptomatic hypocalcaemia; monitoring; surgical review for compartment syndrome; indications for renal replacement therapy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
