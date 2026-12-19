import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pain on inspiration (pleuritic chest pain, presentation). Teaching draft, not clinically reviewed.
 * Assessment and first-hour management points are general UK teaching and have not been checked
 * against NICE, British Thoracic Society or other UK guidance.
 */
export const painOnInspiration: TopicPage = {
  slug: "pain-on-inspiration",
  vignette: {
    text:
      "A 41-year-old man comes to the emergency department with a sharp pain in the left side of his chest that started yesterday and catches him every time he breathes in. He had a right knee arthroscopy ten days ago and has been using crutches. His heart rate is 108 beats per minute, respiratory rate 22, oxygen saturation 94% on air and temperature 37.6 °C. His chest is clear, and there is no tenderness of the chest wall.",
    question: "What is causing the pain, and what do you do first?",
    reveal:
      "Pleuritic chest pain with tachycardia, mild hypoxia and a low-grade fever after recent surgery and immobility suggests pulmonary embolism with pulmonary infarction irritating the pleura. Assess ABCDE, give oxygen if needed, then calculate a two-level Wells score: if pulmonary embolism is likely, arrange CT pulmonary angiography and start anticoagulation while waiting unless contraindicated. An ECG and chest radiograph help to look for alternatives.",
  },
  summary: {
    beginner:
      "Pain on breathing in usually comes from the lining around the lung, which has many nerve endings. When it is inflamed or stretched, every breath hurts. Causes range from a minor viral infection or a pulled muscle to dangerous problems such as a clot in the lung or a collapsed lung.",
    student:
      "Pain on inspiration (pleuritic pain) is sharp, localised and worse on deep breathing or coughing. It arises from the parietal pleura, chest wall or pericardium, all supplied by somatic nerves; the visceral pleura and lung are insensitive. Causes: pulmonary embolism (PE), pneumothorax, pneumonia with pleurisy, viral pleurisy, pericarditis (relieved by sitting forward), autoimmune serositis (systemic lupus erythematosus), and chest wall causes (rib fracture, costochondritis, muscle strain, early herpes zoster). Rule out PE and pneumothorax first. Diaphragmatic pleural irritation can refer pain to the shoulder tip through the phrenic nerve.",
    advanced:
      "Pain limits inspiration, so patients take shallow breaths, which promotes basal atelectasis, retained secretions and pneumonia, particularly after rib fractures in older people; analgesia is therefore treatment, not just comfort. A pleural rub can disappear as an effusion forms and separates the layers, so the pain and rub may improve while the disease progresses. Reproducible chest wall tenderness makes a musculoskeletal cause more likely but does not exclude PE.",
  },
  normal: {
    beginner: "The lungs are wrapped in a smooth, slippery lining that slides against the inside of the chest wall with each breath, without any pain.",
    student:
      "The visceral and parietal pleura glide over each other on a thin film of fluid. The parietal pleura is innervated by intercostal nerves (costal pleura and the peripheral diaphragm) and the phrenic nerve (central diaphragm); the visceral pleura has no pain fibres.",
    advanced: "Because intercostal nerves also supply the abdominal wall, lower costal pleural irritation (for example lower lobe pneumonia) can present as abdominal pain, especially in children.",
  },
  keyPoints: [
    "Pleuritic pain comes from the parietal pleura, chest wall or pericardium.",
    "Exclude pulmonary embolism and pneumothorax first.",
    "Relieved by sitting forward: think pericarditis.",
    "Tension pneumothorax is a clinical diagnosis: decompress, do not wait for a film.",
    "Treat the pain: shallow breathing causes pneumonia.",
  ],
  mechanism: [
    {
      id: "pleura",
      kind: "trigger",
      label: "Parietal pleura and chest wall sense pain",
      why: {
        beginner: "The lining of the chest wall has many pain nerves. Anything that inflames or stretches it hurts more as the chest expands.",
        student: "Each inspiration moves inflamed, stretched or injured parietal pleura, pericardium or chest wall structures, stimulating somatic pain fibres.",
      },
      claims: ["RSP-PLP-010"],
    },
    {
      id: "inflamed",
      kind: "process",
      label: "Inflamed pleura or pericardium rub together",
      from: [{ id: "pleura", verb: "if the serosa is inflamed, then", type: "causes" }],
      why: {
        beginner: "Infection or an immune illness makes the smooth lining rough, so it catches with every breath.",
        student: "Pneumonia extending to the pleura, viral pleurisy, systemic lupus erythematosus and other serositis, and pericarditis. Fibrin roughens the surfaces.",
      },
      claims: ["RSP-PLP-010"],
    },
    {
      id: "infarct",
      kind: "process",
      label: "A blocked artery infarcts lung under the pleura",
      from: [{ id: "pleura", verb: "if a clot blocks a peripheral artery, then", type: "causes" }],
      why: {
        beginner: "A clot in a small lung artery kills a wedge of lung near the surface, which inflames the lining over it.",
        student: "Peripheral PE causes pulmonary infarction with overlying pleuritis, sometimes with haemoptysis, a low-grade fever and a small effusion.",
      },
      claims: ["RSP-PLP-010"],
    },
    {
      id: "air",
      kind: "process",
      label: "Air enters the pleural space",
      from: [{ id: "pleura", verb: "if the pleura is breached, then", type: "causes" }],
      why: {
        beginner: "A small tear lets air leak around the lung so it partly collapses, which causes sudden pain.",
        student: "Primary spontaneous pneumothorax (tall, thin young smokers), secondary pneumothorax (COPD, asthma, cystic fibrosis), or trauma. Sudden onset of pain and breathlessness.",
      },
      claims: ["RSP-PLP-010"],
    },
    {
      id: "wall",
      kind: "process",
      label: "Injured or inflamed chest wall moves with breathing",
      from: [{ id: "pleura", verb: "if the ribs, cartilage or muscles are injured, then", type: "causes" }],
      why: {
        beginner: "A cracked rib, a strained muscle or sore rib cartilage hurts when the chest moves.",
        student: "Rib fracture, costochondritis, intercostal muscle strain, and herpes zoster before the rash appears. Pain is reproducible by pressing on the spot.",
      },
      claims: ["RSP-PLP-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sharp pain on breathing in and coughing",
      from: [
        { id: "inflamed", verb: "causes", type: "causes" },
        { id: "infarct", verb: "causes", type: "causes" },
        { id: "air", verb: "causes", type: "causes" },
        { id: "wall", verb: "causes", type: "causes" },
      ],
      predict: "The pain is eased by sitting up and leaning forward. Which structure is most likely inflamed?",
      why: {
        beginner: "The pain is sharp and catches on a deep breath, so people breathe shallowly.",
        student: "Sudden onset: PE or pneumothorax. With fever and productive cough: pneumonia. Eased by leaning forward, worse lying flat: pericarditis. After injury or reproducible on pressure: chest wall. Shoulder tip pain: diaphragmatic pleura.",
      },
      claims: ["RSP-PLP-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Pleural rub, hyper-resonance or point tenderness",
      from: [
        { id: "inflamed", verb: "is heard as a rub", type: "reveals" },
        { id: "air", verb: "is found as hyper-resonance", type: "reveals" },
        { id: "wall", verb: "is found as tenderness", type: "reveals" },
      ],
      why: {
        beginner: "Listening and pressing on the chest can tell rough lining, trapped air and a bruised chest wall apart.",
        student: "Pleural rub (creaking in time with breathing) in pleurisy; pericardial rub in time with the heart in pericarditis; reduced breath sounds with hyper-resonance in pneumothorax; bronchial breathing in pneumonia; focal tenderness or a step in a rib in chest wall injury. PE often has few signs beyond tachycardia and tachypnoea.",
      },
      claims: ["RSP-PLP-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Pneumothorax on the film, or a clot on CT",
      from: [
        { id: "air", verb: "shows on a chest radiograph as", type: "reveals" },
        { id: "infarct", verb: "shows on CT pulmonary angiography as", type: "reveals" },
      ],
      why: {
        beginner: "An X-ray shows air around the lung; a special scan shows clots in the lung arteries.",
        student: "A visible pleural line with absent lung markings beyond it: pneumothorax. Consolidation: pneumonia. A clear film with hypoxia: consider PE and use Wells score with D-dimer or CTPA. ECG: widespread saddle-shaped ST elevation and PR depression in pericarditis.",
      },
      claims: ["RSP-PLP-010"],
    },
    {
      id: "tension",
      kind: "complication",
      label: "Tension pneumothorax",
      from: [{ id: "air", verb: "if air keeps entering on each breath, becomes", type: "risk" }],
      why: {
        beginner: "If air keeps leaking in and cannot escape, pressure builds and squashes the heart and the other lung. This can kill quickly.",
        student: "A one-way valve traps air, pressure rises, the mediastinum shifts, venous return falls and the patient becomes hypotensive and hypoxic. Signs: tracheal deviation away, absent breath sounds, hyper-resonance, distended neck veins, shock. Treat by immediate decompression.",
      },
      claims: ["RSP-PLP-010"],
    },
  ],
  mindMap: [
    { label: "Lung and pleura", items: ["Pulmonary embolism", "Pneumothorax", "Pneumonia", "Viral pleurisy", "Lung cancer invading the pleura", "Mesothelioma"] },
    { label: "Pericardium and serosa", items: ["Pericarditis", "Systemic lupus erythematosus", "Rheumatoid arthritis"] },
    { label: "Chest wall", items: ["Rib fracture", "Costochondritis", "Muscle strain", "Herpes zoster"] },
    { label: "Below the diaphragm", items: ["Subphrenic abscess", "Cholecystitis", "Pancreatitis"] },
    { label: "Red flags", items: ["Sudden onset", "Hypoxia", "Tachycardia or hypotension", "Tracheal deviation", "Haemoptysis", "Recent surgery or immobility"] },
    { label: "Key tests", items: ["Observations", "ECG", "Chest radiograph", "Wells score and D-dimer", "CT pulmonary angiography", "CRP and troponin"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sharp, localised pain on deep breathing and coughing", node: "pain", presents: ["chest-pain"] },
      { text: "Sudden breathlessness", node: "air", presents: ["breathlessness"] },
      { text: "Fever and productive cough", node: "inflamed", presents: ["fever", "cough"] },
      { text: "Haemoptysis, calf swelling, recent surgery or immobility", node: "infarct", presents: ["haemoptysis", "swollen-limb-s"] },
      { text: "Pain eased by sitting forward", node: "inflamed" },
      { text: "Recent injury, or pain that hurts to press on", node: "wall", presents: ["minor-trauma"] },
    ],
    signs: [
      { text: "Pleural or pericardial rub", node: "signs" },
      { text: "Reduced breath sounds and hyper-resonance", node: "signs" },
      { text: "Focal chest wall tenderness or a vesicular rash in a band", node: "wall", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Tracheal deviation, distended neck veins, hypotension", node: "tension", presents: ["shock-presentation"] },
      { text: "Tachycardia and tachypnoea with a clear chest", node: "infarct" },
    ],
    labs: [
      { text: "Chest radiograph: pneumothorax, consolidation, effusion or clear", node: "tests" },
      { text: "Raised D-dimer, filling defect on CT pulmonary angiography", node: "tests" },
      { text: "ECG: saddle-shaped ST elevation in pericarditis", node: "inflamed" },
    ],
  },
  investigations: {
    initial: [
      { test: "Observations including oxygen saturation", shows: "Hypoxia, tachycardia or hypotension suggest PE, pneumothorax or pneumonia.", node: "pain", claims: ["RSP-PLP-020"] },
      { test: "ECG", shows: "Sinus tachycardia or right heart strain in PE; widespread ST elevation and PR depression in pericarditis; excludes myocardial infarction.", node: "inflamed", claims: ["RSP-PLP-002", "RSP-PLP-020"] },
      {
        test: "Chest radiograph",
        shows: {
          beginner: "Shows a collapsed lung, an infection or fluid.",
          student: "Pneumothorax, consolidation, effusion or a rib fracture. A normal film with hypoxia should raise suspicion of PE.",
        },
        node: "tests",
        claims: ["RSP-PLP-020"],
      },
      { test: "Bloods: FBC, CRP, U&E, troponin", shows: "Infection, myocardial involvement, and renal function before contrast.", node: "inflamed", claims: ["RSP-PLP-020"] },
    ],
    confirmatory: [
      { test: "Two-level Wells score, then D-dimer if PE is unlikely or CTPA if likely", shows: "Excludes or confirms pulmonary embolism.", node: "infarct", claims: ["RSP-PLP-001", "RSP-PLP-020"] },
    ],
    definitive: [
      { test: "CT pulmonary angiography (or ventilation-perfusion scan if CT is unsuitable)", shows: "Filling defects in the pulmonary arteries.", node: "tests", claims: ["RSP-PLP-001", "RSP-PLP-020"] },
      { test: "Echocardiogram", shows: "Pericardial effusion in pericarditis; right ventricular strain in large PE.", node: "inflamed", claims: ["RSP-PLP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment; oxygen if hypoxic", claims: ["RSP-PLP-020"] },
      { action: "Suspected tension pneumothorax: immediate needle decompression or thoracostomy, then a chest drain", claims: ["RSP-PLP-020"] },
      { action: "PE likely and no contraindication: start anticoagulation while awaiting imaging", claims: ["RSP-PLP-001", "RSP-PLP-020"] },
    ],
    firstLine: [
      { action: "Pneumothorax: conservative care, aspiration or a chest drain depending on size, symptoms and underlying lung disease", claims: ["RSP-PLP-003", "RSP-PLP-020"] },
      { action: "Pneumonia: antibiotics guided by severity; pericarditis and viral pleurisy: NSAIDs, with colchicine often added in pericarditis", claims: ["RSP-PLP-020"] },
      { action: "Adequate analgesia for all causes, so that the patient can breathe deeply and cough", claims: ["RSP-PLP-020"] },
    ],
    definitive: [
      { action: "Confirmed PE: continue anticoagulation for a defined period and look for a provoking cause", claims: ["RSP-PLP-001", "RSP-PLP-020"] },
      { action: "Recurrent or persistent pneumothorax: respiratory and thoracic surgical referral", claims: ["RSP-PLP-003", "RSP-PLP-020"] },
    ],
    escalation: [
      { action: "PE with shock: senior and critical care review for thrombolysis", claims: ["RSP-PLP-020"] },
      { action: "Multiple rib fractures in an older patient: high-dependency care, regional analgesia and physiotherapy to prevent pneumonia", claims: ["RSP-PLP-020"] },
    ],
  },
  reasoning: [
    { answer: "The pleural layers glide painlessly; the parietal pleura, pericardium and chest wall have somatic pain fibres, while the visceral pleura and lung do not." },
    { answer: "Inflammation, infarction, air in the pleural space or chest wall injury stimulate pain fibres with each breath." },
    { answer: "Shallow breathing leads to atelectasis and pneumonia; the cause may progress to tension pneumothorax, shock from PE, or empyema." },
    { answer: "Sharp, localised pain on inspiration and coughing, with clues from onset, fever, posture, injury and risk factors." },
    { answer: "Most likely: viral pleurisy, pneumonia, musculoskeletal pain. Most dangerous: PE, tension pneumothorax, pericarditis with tamponade; also exclude myocardial infarction and aortic dissection." },
    { answer: "Hypoxia, tachycardia, hypotension, tracheal deviation, haemoptysis, recent surgery or immobility, sudden onset." },
    { answer: "Exclude the dangerous causes first with observations, ECG, chest radiograph and a structured PE pathway, then treat the cause and the pain." },
    { answer: "Pre-test probability of PE, haemodynamic stability, the size of a pneumothorax and any underlying lung disease, and age and frailty in chest wall injury." },
  ],
  twist: {
    change: "The same sharp pain in a 23-year-old man with a viral illness last week is worse lying flat and eased by sitting forward. His ECG shows widespread saddle-shaped ST elevation with PR depression.",
    consequence: "This is acute pericarditis, not PE. Check troponin and echocardiography for an effusion, and treat with NSAIDs, usually with colchicine; avoid strenuous exercise until recovered.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why pneumonia can cause pain on inspiration when the lung itself has no pain fibres, and why lower lobe pneumonia in a child may cause abdominal pain.",
      prompt: "Which layer of pleura has pain fibres, and which nerves supply it?",
      keyPoints: ["Visceral pleura and lung are insensitive", "Inflammation spreads to the parietal pleura", "Parietal pleura is supplied by intercostal and phrenic nerves", "Lower intercostal nerves also supply the abdominal wall"],
      model: "The lung and visceral pleura lack pain fibres, so pain appears only when inflammation reaches the parietal pleura, which is supplied by intercostal nerves and, centrally on the diaphragm, by the phrenic nerve. The lower intercostal nerves also supply the abdominal wall, so lower lobe pleurisy can be felt in the abdomen.",
      rule: "Pleuritic pain means the parietal pleura.",
    },
    q2: {
      kind: "recognition",
      stem: "A 20-year-old tall, thin man has sudden left-sided pleuritic pain and breathlessness. He is hypotensive, his trachea is deviated to the right and the left chest is hyper-resonant with absent breath sounds.",
      prompt: "What is the diagnosis, and what do you do before any imaging?",
      keyPoints: ["Tension pneumothorax", "One-way valve raises intrapleural pressure", "Mediastinal shift reduces venous return", "Immediate decompression without a radiograph"],
      model: "A left tension pneumothorax. Rising pressure shifts the mediastinum and impairs venous return, causing shock. It is a clinical diagnosis: decompress immediately, then insert a chest drain.",
      answerLabel: "Tension pneumothorax",
      rule: "Tension pneumothorax: treat, do not film.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old woman has left-sided chest pain that is worse on breathing in and on pressing over the third and fourth costal cartilages. Her observations, ECG and chest radiograph are normal, and she has no PE risk factors.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Costochondritis", why: "Correct. Reproducible costal cartilage tenderness with normal observations and tests." },
        { text: "Pulmonary embolism", why: "No risk factors and normal observations; tenderness does not fit, though it does not exclude PE alone.", errorType: "discrimination" },
        { text: "Pericarditis", why: "Would typically show ECG changes and postural relief.", errorType: "reading" },
        { text: "Pneumothorax", why: "The chest radiograph is normal.", errorType: "reading" },
        { text: "Pneumonia", why: "No fever, cough or consolidation.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A musculoskeletal diagnosis is reasonable once dangerous causes are reasonably excluded; reproducible tenderness supports it.",
      rule: "Reproducible tenderness with normal tests: chest wall.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old woman has pleuritic pain and breathlessness after a long-haul flight. Her two-level Wells score indicates that PE is likely. She has normal renal function.",
      lead: "What is the most appropriate investigation?",
      options: [
        { text: "CT pulmonary angiography", why: "Correct. When PE is likely, image directly." },
        { text: "D-dimer, and image only if raised", why: "D-dimer is used to rule out PE when it is unlikely; a likely score goes straight to imaging.", errorType: "sequencing" },
        { text: "Echocardiogram", why: "Not a test to diagnose or exclude PE in a stable patient.", errorType: "knowledge" },
        { text: "Arterial blood gas alone", why: "Cannot confirm or exclude PE.", errorType: "knowledge" },
        { text: "Lower limb ultrasound only", why: "Useful if leg symptoms, but does not exclude PE.", errorType: "application" },
      ],
      correct: 0,
      explanation: "D-dimer is sensitive but not specific: it helps rule out PE only in patients with a low pre-test probability.",
      rule: "PE likely: scan. PE unlikely: D-dimer first.",
    },
    q5: {
      kind: "management",
      stem: "An 82-year-old woman has three fractured ribs after a fall. She is breathing shallowly because of pain and has not been coughing.",
      lead: "What is the most important early management?",
      options: [
        { text: "Effective analgesia, including regional techniques if needed, with physiotherapy", why: "Correct. Pain control allows deep breaths and coughing and prevents pneumonia." },
        { text: "Strap the chest tightly", why: "Restricts expansion and promotes atelectasis.", errorType: "mechanism" },
        { text: "Prophylactic antibiotics only", why: "Does not address the cause of retained secretions.", errorType: "application" },
        { text: "Bed rest lying flat", why: "Reduces lung volumes and worsens atelectasis.", errorType: "mechanism" },
        { text: "Discharge with oral analgesia without assessment", why: "Multiple rib fractures in older people carry a high risk of pneumonia.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "In chest wall injury, pain causes hypoventilation and retained secretions; treating pain is treating the lung.",
      rule: "Rib fractures: analgesia prevents pneumonia.",
      safetyCritical: true,
    },
  },
  levels: {
    "Parietal pleura and chest wall sense pain": { beginner: "The chest lining feels pain" },
    "Inflamed pleura or pericardium rub together": { beginner: "An inflamed lining catches on each breath" },
    "A blocked artery infarcts lung under the pleura": { beginner: "A clot damages lung near the surface" },
    "Air enters the pleural space": { beginner: "Air leaks around the lung" },
    "Injured or inflamed chest wall moves with breathing": { beginner: "A hurt rib or muscle moves with each breath" },
    "Sharp pain on breathing in and coughing": { beginner: "Sharp pain on a deep breath" },
    "Pleural rub, hyper-resonance or point tenderness": { beginner: "What you hear and feel on the chest" },
    "Pneumothorax on the film, or a clot on CT": { beginner: "An X-ray or scan shows the cause" },
    "Tension pneumothorax": { beginner: "Trapped air squashes the heart" },
  },
  enquiry: {
    opening: "Pleuritic pain often improves just as a pleural effusion grows.",
    questions: [
      {
        question: "Why can pleurisy pain ease and the rub disappear while the illness is getting worse?",
        status: "established",
        answer: {
          beginner: "Fluid collecting between the two linings stops them rubbing together, so the pain can ease even though the problem is growing.",
          student: "Pain and rub need the roughened parietal and visceral pleura to move against each other. An effusion separates them, so both can fade as fluid accumulates. Check for dullness and reduced breath sounds before taking relief as recovery.",
          advanced: "The rub may persist at the upper edge of an effusion where the layers still meet. The same logic applies to pericarditis, where a growing effusion can quieten a pericardial rub while tamponade develops.",
        },
        discriminate: "Serial examination or bedside ultrasound shows whether the pain has eased because inflammation settled or because fluid has collected.",
        limits: "Pain also eases with analgesia and natural resolution, so symptom change alone cannot tell these apart.",
        claims: ["RSP-PLP-010"],
      },
    ],
  },
  sources: [S.btsPleural2023, S.cksChestPain, S.ng158, S.ukGuidance, S.textbook],
  claims: [
    { id: "RSP-PLP-010", text: "Pain innervation of the parietal pleura, pericardium and chest wall; insensitivity of the visceral pleura; pleural inflammation, pulmonary infarction, pneumothorax and chest wall mechanisms; referred shoulder tip and abdominal pain; examination findings including rubs; radiographic and ECG findings; tension pneumothorax physiology; atelectasis from splinting; effusion separating inflamed pleura. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RSP-PLP-001", text: "Two-level Wells score (PE likely above 4); CTPA immediately if likely; D-dimer within 4 hours if unlikely, with an age-adjusted threshold considered over 50; V/Q SPECT if contrast allergy, creatinine clearance below 30 mL/min or high radiation risk; interim anticoagulation if tests are delayed beyond 4 hours; no further cancer tests without symptoms or signs; apixaban or rivaroxaban first, else LMWH then dabigatran or edoxaban, or LMWH with a vitamin K antagonist; outpatient care for low-risk PE; thrombolysis and unfractionated heparin only with haemodynamic instability; at least 3 months then review; cancer and antiphospholipid syndrome choices; vena cava filters in limited cases.", source: "nice-ng158", locator: "Recommendations 1.1.1 to 1.9.5 (diagnosis, treatment, duration, cancer, antiphospholipid syndrome, filters)", review: "unreviewed" },
    { id: "RSP-PLP-002", text: "Chest pain causes: cardiac (ACS, stable angina, dissection, pericarditis, tamponade, myocarditis, heart failure, arrhythmia), respiratory (PE, pneumothorax, pneumonia, asthma, effusion), gastrointestinal (pancreatitis, oesophageal rupture, peptic ulcer, reflux, spasm), musculoskeletal, herpes zoster, cancer and non-specific pain (about 16% in primary care). Emergency admission for RR over 30, HR over 130, systolic under 90 or diastolic under 60 mmHg, SpO2 under 92% or cyanosis, altered consciousness or temperature over 38.5 C, and for suspected ACS with current pain, complications, or pain in the last 12 hours with an abnormal or unavailable ECG. Same-day assessment for suspected ACS with pain in the last 12 hours and a normal ECG, or pain 12 to 72 hours ago, without complications; urgent (within 2 weeks) for pain over 72 hours ago without complications, such as a rapid access chest pain clinic; routine referral for unexplained or persistent pain.", source: "nice-cks-chest-pain", locator: "Summary", review: "unreviewed" },
    { id: "RSP-PLP-003", text: "BTS 2023: conservative management can be considered for minimally symptomatic or asymptomatic primary spontaneous pneumothorax in adults, whatever its size; ambulatory management for primary spontaneous pneumothorax where support, expertise and follow-up exist; otherwise needle aspiration or tube drainage. Chemical pleurodesis can be considered to prevent recurrence of secondary spontaneous pneumothorax. Surgery can be considered at first presentation when preventing recurrence matters (tension pneumothorax, high-risk occupations such as divers and pilots), and should be considered after a second ipsilateral or first contralateral pneumothorax; surgical pleurodesis and/or bullectomy, usually by VATS. Autologous blood pleurodesis or endobronchial therapy for persistent air leak if unfit for surgery. Discuss options with the patient, favouring the least invasive; give discharge and activity advice to everyone.", source: "bts-pleural-2023", locator: "Summary of recommendations and good practice points: spontaneous pneumothorax", review: "unreviewed" },
    { id: "RSP-PLP-020", text: "Observations, ECG, chest radiograph and bloods; two-level Wells score with D-dimer or CT pulmonary angiography; echocardiography; oxygen if hypoxic; immediate decompression of tension pneumothorax; anticoagulation pending imaging; management of pneumothorax by size and symptoms; antibiotics for pneumonia; NSAIDs and colchicine for pericarditis; analgesia and physiotherapy; thrombolysis for PE with shock; high-dependency care for multiple rib fractures in older people; specialist referral for recurrent pneumothorax. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
