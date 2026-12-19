import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pleural effusion. Teaching draft, not clinically reviewed.
 * Sampling, fluid interpretation and drainage points are general UK teaching and have not been checked
 * against British Thoracic Society or NICE guidance.
 */
export const pleuralEffusion: TopicPage = {
  slug: "pleural-effusion",
  vignette: {
    text:
      "A 67-year-old woman has become breathless over three weeks and now cannot lie on her left side. She has a dull ache in the right side of her chest and has lost weight. On the right, from the mid-zone down, chest expansion is reduced, the percussion note is stony dull and breath sounds are absent. Her ankles are not swollen and her jugular venous pressure is normal.",
    question: "What is filling the space where lung should be, and what single test will narrow the cause most?",
    reveal:
      "A large right pleural effusion. One-sided fluid without signs of heart failure needs sampling: ultrasound-guided aspiration, with fluid sent for protein, lactate dehydrogenase, pH, glucose, cytology and culture. An exudate by Light's criteria in a woman with weight loss raises concern about malignancy, so contrast-enhanced CT and, if cytology is negative, pleural biopsy follow.",
  },
  summary: {
    beginner:
      "A thin film of fluid lets the lungs slide inside the chest. A pleural effusion is too much of that fluid, which squashes the lung and causes breathlessness. It happens when fluid is pushed out of the blood vessels (as in heart failure) or when the lining is inflamed or diseased (as in infection or cancer). A sample of the fluid usually shows which.",
    student:
      "A pleural effusion is excess fluid in the pleural space. Transudates come from altered pressures with a normal pleura: heart failure, cirrhosis, nephrotic syndrome, hypoalbuminaemia. Exudates come from a diseased pleura or blocked lymphatics: pneumonia (parapneumonic), malignancy, tuberculosis, pulmonary embolism, rheumatoid disease, pancreatitis. Signs: reduced expansion, stony dull percussion, reduced breath sounds and vocal resonance. Confirm with chest radiograph and ultrasound; aspirate unilateral or unexplained effusions under ultrasound guidance. Light's criteria: exudate if fluid-to-serum protein ratio is above 0.5, fluid-to-serum lactate dehydrogenase (LDH) ratio is above 0.6, or fluid LDH is more than two-thirds of the upper limit of normal for serum. Treat the cause; drain for symptoms, and always drain infected fluid (pus, organisms, or pH of 7.2 or below).",
    advanced:
      "Light's criteria are sensitive for exudates but misclassify some transudates, notably heart failure after diuretics; a wide serum-to-fluid albumin gradient or a high NT-proBNP supports a cardiac cause. Most pleural fluid leaves through parietal lymphatic stomata, so impaired lymphatic drainage matters as much as increased filtration. Cytology is positive in only a proportion of malignant effusions and is especially poor in mesothelioma, which is why image-guided or thoracoscopic biopsy is often needed.",
  },
  normal: {
    beginner: "Two smooth layers line the lung and the inside of the chest wall. A few teaspoons of fluid between them let the lung glide as it expands.",
    student:
      "Pleural fluid is filtered from systemic capillaries in the parietal pleura and removed by lymphatics in the parietal pleura. Only a few millilitres are present, turned over constantly, and pressure in the space is below atmospheric.",
    advanced: "Lymphatic drainage can rise many-fold before fluid accumulates, so an effusion implies either a large rise in formation or impaired removal.",
  },
  keyPoints: [
    "Stony dullness with reduced breath sounds and reduced vocal resonance: fluid.",
    "Bilateral effusions with clear heart failure: treat the failure first. Unilateral or atypical: sample it.",
    "Light's criteria separate exudate from transudate.",
    "Pus, organisms or pH of 7.2 or below in a parapneumonic effusion: chest drain.",
    "Use ultrasound guidance for every pleural procedure on fluid.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Heart failure, pneumonia, malignancy or another cause",
      why: {
        beginner: "Something either pushes fluid out of the blood vessels or inflames the lining of the lung.",
        student: "Altered hydrostatic or oncotic pressure (transudate), or pleural inflammation, infiltration or lymphatic blockage (exudate).",
      },
      claims: ["RESP-PLEF-010"],
    },
    {
      id: "transudate",
      kind: "process",
      label: "Pressure imbalance filters protein-poor fluid",
      from: [{ id: "cause", verb: "if pressures change, then", type: "causes" }],
      why: {
        beginner: "Back pressure from a failing heart, or too little protein in the blood, lets watery fluid seep out through healthy vessel walls.",
        student: "Raised capillary hydrostatic pressure (heart failure) or low plasma oncotic pressure (cirrhosis, nephrotic syndrome) across an intact membrane. Usually bilateral.",
      },
      claims: ["RESP-PLEF-010"],
    },
    {
      id: "exudate",
      kind: "process",
      label: "Leaky or blocked pleura lets protein-rich fluid collect",
      from: [{ id: "cause", verb: "if the pleura is diseased, then", type: "causes" }],
      why: {
        beginner: "Infection or cancer makes the lining leaky and blocks its drains, so thick, protein-rich fluid builds up.",
        student: "Inflammation increases capillary permeability; tumour or infection obstructs lymphatic drainage. Often unilateral.",
      },
      claims: ["RESP-PLEF-010"],
    },
    {
      id: "fluid",
      kind: "process",
      label: "Fluid accumulates and compresses the lung",
      from: [
        { id: "transudate", verb: "faster than lymphatics can clear, so", type: "causes" },
        { id: "exudate", verb: "faster than lymphatics can clear, so", type: "causes" },
      ],
      predict: "Fluid now separates the lung from the chest wall. What will you hear and feel over it?",
      why: {
        beginner: "The fluid takes up room, so the lung underneath cannot fill with air.",
        student: "Compressive atelectasis reduces lung volume; the hemidiaphragm is pushed down and works at a mechanical disadvantage, which contributes much of the breathlessness.",
      },
      claims: ["RESP-PLEF-010"],
    },
    {
      id: "sob",
      kind: "symptom",
      label: "Breathlessness, sometimes pleuritic pain",
      from: [{ id: "fluid", verb: "causes", type: "causes" }],
      why: {
        beginner: "Less working lung and a flattened breathing muscle make breathing hard work. Sharp pain on breathing in means the lining itself is inflamed.",
        student: "Breathlessness relates more to chest wall and diaphragm mechanics than to hypoxia. Pleuritic pain reflects parietal pleural inflammation and may ease as fluid separates the layers.",
      },
      claims: ["RESP-PLEF-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Stony dull percussion, reduced breath sounds",
      from: [{ id: "fluid", verb: "is detected as", type: "reveals" }],
      why: "Fluid damps sound transmission: reduced expansion, stony dull percussion, reduced or absent breath sounds, reduced vocal resonance, sometimes bronchial breathing just above the fluid. A very large effusion pushes the trachea away.",
      claims: ["RESP-PLEF-010"],
    },
    {
      id: "lights",
      kind: "lab",
      label: "Pleural fluid protein and LDH by Light's criteria",
      from: [{ id: "fluid", verb: "when sampled shows", type: "reveals" }],
      why: {
        beginner: "Measuring protein in the fluid shows whether it seeped through healthy lining or leaked from a diseased one.",
        student: "Exudate if any one criterion is met. Low pH and glucose suggest infection, rheumatoid disease or malignancy; lymphocytes suggest tuberculosis or malignancy; blood staining suggests malignancy, embolism or trauma.",
      },
      claims: ["RESP-PLEF-010"],
    },
    {
      id: "empyema",
      kind: "complication",
      label: "Empyema and pleural fibrosis",
      from: [{ id: "exudate", verb: "if infected and not drained becomes", type: "risk" }],
      why: {
        beginner: "Infected fluid turns to pus, then forms a thick rind that traps the lung.",
        student: "A parapneumonic effusion passes from simple to complicated (fibrin, loculation, falling pH and glucose) to frank pus, then organises into a fibrous peel that restricts the lung.",
      },
      claims: ["RESP-PLEF-010"],
    },
  ],
  mindMap: [
    { label: "Transudates", items: ["Heart failure", "Cirrhosis", "Nephrotic syndrome", "Hypoalbuminaemia", "Peritoneal dialysis"] },
    { label: "Exudates", items: ["Parapneumonic effusion", "Malignancy", "Tuberculosis", "Pulmonary embolism", "Rheumatoid arthritis", "Pancreatitis"] },
    { label: "Fluid tests", items: ["Protein", "LDH", "pH", "Glucose", "Cytology", "Microscopy and culture"] },
    { label: "Appearance", items: ["Straw-coloured", "Turbid or pus", "Blood-stained", "Milky (chylothorax)"] },
    { label: "Procedures", items: ["Ultrasound-guided aspiration", "Chest drain", "Pleural biopsy", "Pleurodesis", "Indwelling pleural catheter"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness, worse lying on the unaffected side", node: "sob", presents: ["breathlessness"] },
      { text: "Pleuritic chest pain or a dull ache", node: "sob", presents: ["pain-on-inspiration", "chest-pain"] },
      { text: "Dry cough", node: "fluid", presents: ["cough"] },
      { text: "Fever and sweats (infection) or weight loss (malignancy, tuberculosis)", node: "cause", presents: ["fever", "weight-loss"] },
    ],
    signs: [
      { text: "Reduced chest expansion on the affected side", node: "signs" },
      { text: "Stony dull percussion note", node: "signs", presents: ["pleural-effusion-presentation"] },
      { text: "Reduced or absent breath sounds and reduced vocal resonance", node: "signs" },
      { text: "Signs of the cause: raised jugular venous pressure and oedema, clubbing, lymph nodes, a breast lump, ascites, a swollen calf", node: "cause" },
    ],
    labs: [
      { text: "Chest radiograph: blunted costophrenic angle with a meniscus", node: "fluid" },
      { text: "Pleural fluid meeting Light's criteria for an exudate", node: "lights" },
      { text: "Pleural fluid pH of 7.2 or below in pleural infection", node: "empyema" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Chest radiograph",
        shows: {
          beginner: "A white area at the bottom of the lung with a curved upper edge.",
          student: "Blunting of the costophrenic angle, a meniscus, and with large effusions mediastinal shift away. Shift towards a white hemithorax suggests collapse as well. Look for a mass, consolidation or cardiomegaly.",
        },
        node: "fluid",
        claims: ["RESP-PLEF-020"],
      },
      { test: "Bedside thoracic ultrasound", shows: "Confirms fluid, shows septations and marks a safe site for aspiration.", node: "fluid", claims: ["RESP-PLEF-020"] },
      { test: "Bloods: FBC, CRP, renal and liver tests, albumin, serum protein and LDH", shows: "Clues to the cause and the serum values needed for Light's criteria.", node: "lights", claims: ["RESP-PLEF-020"] },
    ],
    confirmatory: [
      { test: "Ultrasound-guided diagnostic aspiration", shows: "Appearance, protein, LDH, pH, glucose, cytology, microscopy and culture. Not needed first for bilateral effusions with a clear transudative cause unless they fail to respond or look atypical.", node: "lights", claims: ["RESP-PLEF-001"] },
    ],
    definitive: [
      { test: "Contrast-enhanced CT of the chest", shows: "Pleural thickening or nodularity, an underlying mass, nodes or loculation. Best done before the effusion is fully drained.", node: "exudate", claims: ["RESP-PLEF-001", "RESP-PLEF-020"] },
      { test: "Pleural biopsy: image-guided or at thoracoscopy", shows: "Histology and culture when malignancy or tuberculosis is suspected and fluid tests are not diagnostic.", node: "exudate", claims: ["RESP-PLEF-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess airway, breathing and circulation; oxygen if hypoxic; therapeutic aspiration for a large effusion causing distress", claims: ["RESP-PLEF-020"] },
      { action: "Suspected pleural infection: antibiotics and prompt sampling; insert a chest drain if the fluid is pus, grows organisms or has a pH of 7.2 or below", claims: ["RESP-PLEF-002", "RESP-PLEF-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: diuretics for heart failure, antibiotics for pneumonia, anticoagulation for pulmonary embolism", claims: ["RESP-PLEF-020"] },
      { action: "Drain large volumes in a controlled way, commonly no more than about 1.5 litres at one time, to avoid re-expansion pulmonary oedema", claims: ["RESP-PLEF-020"] },
    ],
    definitive: [
      { action: "Recurrent malignant effusion: talc pleurodesis or an indwelling pleural catheter, chosen with the patient", claims: ["RESP-PLEF-001"] },
    ],
    escalation: [
      { action: "Pleural infection not resolving with a drain and antibiotics: discuss with thoracic surgeons early; intrapleural therapy or surgical drainage and decortication may be needed", claims: ["RESP-PLEF-002", "RESP-PLEF-020"] },
    ],
  },
  reasoning: [
    { answer: "A few millilitres of pleural fluid are filtered from parietal capillaries and cleared by parietal lymphatics." },
    { answer: "Formation exceeds lymphatic clearance, from altered pressures (transudate) or a diseased pleura (exudate)." },
    { answer: "The lung is compressed and the diaphragm flattened; infected fluid organises into empyema." },
    { answer: "Breathlessness with reduced expansion, stony dullness, and reduced breath sounds and vocal resonance." },
    { answer: "Consolidation, lobar collapse, raised hemidiaphragm, pleural thickening, and among causes heart failure, infection, malignancy, embolism and tuberculosis." },
    { answer: "Fever with a parapneumonic effusion, weight loss or haemoptysis, a very large effusion with mediastinal shift, or blood or pus on aspiration." },
    { answer: "Decide whether to sample, classify the fluid, treat the cause, and drain for symptoms or infection." },
    { answer: "Unilateral or bilateral, transudate or exudate, pH of the fluid, and whether the effusion recurs." },
  ],
  twist: {
    change: "The same examination findings are found in a 45-year-old man on day six of antibiotics for pneumonia whose fever has returned. Aspiration yields cloudy fluid with a pH of 7.05.",
    consequence: "This is a complicated parapneumonic effusion or early empyema. Antibiotics alone will not clear it: he needs an ultrasound-guided chest drain, and early surgical discussion if it does not resolve.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why heart failure produces a transudate and pneumonia an exudate.",
      prompt: "What is different about the pleural membrane in each?",
      keyPoints: ["Heart failure raises capillary hydrostatic pressure", "The membrane is intact, so protein stays in the blood", "Pneumonia inflames the pleura and raises permeability", "Protein and LDH leak, and lymphatic clearance is impaired"],
      model: "In heart failure, raised venous pressure forces water across a normal membrane that still holds back protein, so the fluid is protein-poor. In pneumonia, inflammation makes pleural capillaries permeable to protein and cells and obstructs lymphatic drainage, so the fluid is rich in protein and LDH.",
      rule: "Transudate: pressures. Exudate: pleura.",
    },
    q2: {
      kind: "recognition",
      stem: "On the left side of the chest you find reduced expansion, a stony dull percussion note, absent breath sounds and reduced vocal resonance. The trachea is central.",
      prompt: "What is the finding, and how does vocal resonance separate it from consolidation?",
      keyPoints: ["Pleural effusion", "Fluid damps sound: vocal resonance reduced", "Consolidation transmits sound: vocal resonance increased with bronchial breathing", "Percussion is stony dull in effusion and dull in consolidation"],
      model: "A left pleural effusion. Fluid between lung and chest wall damps sound, so vocal resonance is reduced; solid lung in consolidation conducts sound, so it is increased.",
      answerLabel: "Pleural effusion",
      rule: "Dull and quiet: fluid. Dull and loud: consolidation.",
    },
    q3: {
      kind: "investigation",
      stem: "A 70-year-old ex-smoker has a moderate right-sided pleural effusion on chest radiograph. He has no signs of heart failure.",
      lead: "Which investigation is most appropriate next?",
      options: [
        { text: "Ultrasound-guided diagnostic pleural aspiration", why: "Correct. A unilateral unexplained effusion should be sampled under ultrasound guidance." },
        { text: "A trial of furosemide and a repeat film in a month", why: "Appropriate for bilateral effusions with clear heart failure, not a unilateral one.", errorType: "application" },
        { text: "Chest drain insertion without imaging", why: "Unsafe without ultrasound and removes the fluid before diagnosis.", errorType: "sequencing" },
        { text: "Bronchoscopy", why: "Does not sample the pleural space.", errorType: "knowledge" },
        { text: "Sputum culture", why: "Rarely identifies the cause of an effusion.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "One-sided fluid without an obvious transudative cause needs sampling to look for infection and malignancy.",
      rule: "Unilateral effusion: put a needle in it, with ultrasound.",
    },
    q4: {
      kind: "discrimination",
      stem: "Pleural fluid protein is 28 g/L and serum protein 50 g/L. Fluid LDH is 0.8 times the serum LDH.",
      lead: "Which cause is most consistent with this fluid?",
      options: [
        { text: "Malignancy", why: "Correct. The protein ratio is 0.56 and the LDH ratio 0.8: an exudate." },
        { text: "Left ventricular failure", why: "A transudate unless heavily diuresed.", errorType: "discrimination" },
        { text: "Cirrhosis with ascites", why: "A transudate.", errorType: "discrimination" },
        { text: "Nephrotic syndrome", why: "A transudate from low oncotic pressure.", errorType: "discrimination" },
        { text: "Hypoalbuminaemia from malnutrition", why: "A transudate; judging by the fluid protein of 28 g/L alone misses the ratio.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A fluid protein between 25 and 35 g/L cannot be classified by the absolute value; apply Light's ratios. Either ratio alone makes this an exudate.",
      rule: "Borderline protein: use Light's criteria.",
    },
    q5: {
      kind: "management",
      stem: "A 58-year-old with pneumonia remains febrile on antibiotics. Ultrasound shows a moderate effusion; the aspirate is turbid with a pH of 7.1.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Chest drain and continued antibiotics", why: "Correct. A pH of 7.2 or below indicates pleural infection that needs drainage." },
        { text: "Change the antibiotic and repeat the radiograph in a week", why: "Infected pleural fluid will loculate without drainage.", errorType: "application" },
        { text: "Repeated diagnostic aspiration every few days", why: "Does not drain the infected space.", errorType: "sequencing" },
        { text: "Talc pleurodesis", why: "For recurrent malignant effusions, never into an infected space.", errorType: "knowledge" },
        { text: "Intravenous furosemide", why: "This is not a transudate.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Pus, organisms on Gram stain or culture, or a pH of 7.2 or below in a parapneumonic effusion are indications for a drain.",
      rule: "pH of 7.2 or below: drain it.",
      safetyCritical: true,
    },
  },
  levels: {
    "Heart failure, pneumonia, malignancy or another cause": { beginner: "A failing heart, infection, cancer or another cause" },
    "Pressure imbalance filters protein-poor fluid": { beginner: "Watery fluid seeps out under pressure" },
    "Leaky or blocked pleura lets protein-rich fluid collect": { beginner: "A diseased lining leaks thick fluid" },
    "Fluid accumulates and compresses the lung": { beginner: "Fluid squashes the lung" },
    "Breathlessness, sometimes pleuritic pain": { beginner: "Short of breath, sometimes sharp pain" },
    "Stony dull percussion, reduced breath sounds": { beginner: "A dull thud and quiet breathing over the fluid" },
    "Pleural fluid protein and LDH by Light's criteria": { beginner: "Testing the fluid shows the type" },
    "Empyema and pleural fibrosis": { beginner: "Pus and scarring round the lung" },
  },
  enquiry: {
    opening: "Light's criteria were designed never to miss an exudate. The price is that they sometimes call a transudate an exudate.",
    questions: [
      {
        question: "Why can the effusion of treated heart failure look like an exudate?",
        status: "established",
        answer: {
          beginner: "Water tablets pull water out of the fluid faster than protein, so the protein left behind is more concentrated and the fluid looks like the leaky kind.",
          student: "Diuresis removes water from the pleural space faster than protein and LDH, raising their concentrations and pushing the ratios over Light's thresholds. If the clinical picture is heart failure, a serum minus pleural fluid albumin gradient above 12 g/L supports a transudate.",
          advanced: "Light's criteria trade specificity for sensitivity, so a proportion of true transudates are misclassified, usually narrowly. Gradients (albumin or protein) and natriuretic peptides help reclassify them, but no rule replaces clinical judgement about whether the effusion fits the patient.",
        },
        discriminate: "Measure the serum-to-fluid albumin gradient, or NT-proBNP, in effusions that meet Light's criteria only marginally.",
        limits: "Two causes can coexist: a patient with heart failure can also have a malignant effusion.",
        claims: ["RESP-PLEF-010"],
      },
    ],
  },
  sources: [S.btsPleural2023, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-PLEF-010", text: "Pleural fluid formation and lymphatic clearance, mechanisms and causes of transudates and exudates, physical signs, Light's criteria and other fluid characteristics, the stages of parapneumonic effusion and empyema, and the effect of diuretics on fluid classification. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-PLEF-001", text: "BTS 2023 (undiagnosed unilateral effusion): always use image guidance for thoracentesis; send 25 to 50 mL for cytology when malignancy is suspected, and fluid in plain and blood culture bottles when infection is possible; cytology is the first test for suspected secondary pleural malignancy, and a negative result should prompt further investigation; pleural fluid biomarkers should not be used to diagnose secondary malignancy; serum NT-proBNP can support heart failure as the cause; tissue culture is preferred for suspected tuberculous effusion; pleural biopsy is image-guided or thoracoscopic, never blind; a negative CT does not exclude malignancy. Malignant effusion: definitive intervention should not wait for systemic anticancer therapy; offer a choice of indwelling pleural catheter or talc pleurodesis first line if the lung is expandable, rather than repeated aspiration.", source: "bts-pleural-2023", locator: "Summary of recommendations and good practice points: investigation of the undiagnosed unilateral pleural effusion; pleural malignancy", review: "unreviewed" },
    { id: "RESP-PLEF-002", text: "BTS 2023 (pleural infection): if diagnostic aspiration is not frank pus, measure pH immediately; pH 7.2 or below means high risk of complicated parapneumonic effusion or infection and an intercostal drain should be inserted if safe; pH above 7.2 and below 7.4 is intermediate, so measure LDH and consider a drain if above 900 IU/L with supporting features; pH 7.4 or above needs no immediate drain; if pH is unavailable, glucose below 3.3 mmol/L suggests infection. Do not contaminate the pH sample with local anaesthetic or heparin. Use a small-bore drain (14 F or smaller). Consider intrapleural tissue plasminogen activator with DNase (10 mg and 5 mg twice daily for 3 days) for a residual collection after drainage; not either agent alone and not streptokinase. VATS is preferred over thoracotomy when surgery is needed; RAPID score can stratify risk.", source: "bts-pleural-2023", locator: "Summary of recommendations and good practice points: pleural infection", review: "unreviewed" },
    { id: "RESP-PLEF-020", text: "Blood tests; drainage volume limits and re-expansion oedema; treating the cause (diuretics, antibiotics, anticoagulation). Not yet checked against NICE or other UK guidance. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
