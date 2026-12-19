import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pleural empyema and complicated parapneumonic effusion in adults. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const empyema: TopicPage = {
  slug: "empyema",
  vignette: {
    text:
      "A 56-year-old man who drinks heavily was started on oral antibiotics for a right lower lobe pneumonia eight days ago. He is no better. He still has fevers every evening, sharp pain on the right when he breathes in, and he has lost his appetite. His temperature is 38.6 °C. The right lung base is stony dull to percussion with absent breath sounds. C-reactive protein, which had started to fall, has risen again. A chest X-ray shows a large right-sided effusion with a rounded edge that does not shift when he lies on his side.",
    question: "Why has he not improved on antibiotics, and what does the fluid need?",
    reveal:
      "Empyema: infection has spread from the pneumonia into the pleural space, and the fluid has become pus walled off by fibrin. Antibiotics penetrate this poorly and cannot clear it alone. Ultrasound-guided pleural aspiration confirms it: frank pus, or fluid with a pH of 7.2 or below. He needs intravenous antibiotics that cover anaerobes and prompt chest tube drainage, with early surgical referral if drainage fails.",
  },
  summary: {
    beginner:
      "An empyema is a collection of pus between the lung and the chest wall. It usually follows pneumonia: infected fluid gathers around the lung, thickens and becomes trapped in pockets. The person stays feverish and unwell despite antibiotics. The pus has to be drained through a tube in the chest as well as treated with antibiotics; a few people need an operation.",
    student:
      "Empyema is pus in the pleural space, most often the end of a spectrum that begins with a simple parapneumonic effusion and passes through a complicated (infected, fibrinopurulent) effusion. Suspect it when pneumonia fails to improve, with persistent fever, pleuritic pain and a rising or persistently raised C-reactive protein (CRP). Other causes are thoracic surgery, chest trauma, oesophageal rupture and spread from a subphrenic abscess. Ultrasound confirms fluid and septations and guides diagnostic aspiration. Drain if the fluid is pus, if organisms are seen on Gram stain or culture, or if pleural fluid pH is 7.2 or below; loculation also favours drainage. Management: intravenous antibiotics with anaerobic cover, image-guided chest drain, nutrition and thromboprophylaxis, intrapleural fibrinolytic with DNase if drainage is incomplete, and thoracic surgery (video-assisted thoracoscopic surgery, VATS, or decortication) if sepsis persists.",
    advanced:
      "The three stages overlap and progress at unpredictable speed, so repeated clinical review matters more than any single test. The organisms differ from those of pneumonia: the Streptococcus anginosus group and anaerobes are prominent in community-acquired pleural infection, cultures are negative in a substantial proportion, and hospital-acquired infection brings Staphylococcus aureus including resistant strains and Gram-negative organisms. Pleural pH can vary between locules, so a reassuring pH from one pocket does not exclude infection in another.",
  },
  normal: {
    beginner: "Each lung is wrapped in two thin, slippery layers with a film of fluid between them, so the lung can slide as it expands.",
    student:
      "The pleural space holds a few millilitres of fluid, filtered from parietal pleural capillaries and reabsorbed by parietal lymphatics. The fluid is sterile, low in protein, with a pH slightly above that of blood.",
    advanced: "Lymphatic drainage has large reserve capacity, so effusions form only when filtration rises greatly or drainage is blocked, for example by fibrin and inflammatory debris.",
  },
  keyPoints: [
    "Pneumonia that is not improving: look for an effusion.",
    "Sample every significant parapneumonic effusion under ultrasound guidance.",
    "Pus, organisms, or pleural fluid pH of 7.2 or below: chest drain.",
    "Antibiotics should cover anaerobes; courses are long.",
    "Do not use aminoglycosides for pleural infection: poor activity in acidic pleural fluid.",
    "Failure to improve after drainage and antibiotics: early thoracic surgical opinion.",
  ],
  mechanism: [
    {
      id: "pneumonia",
      kind: "trigger",
      label: "Pneumonia or other breach of the pleura",
      why: {
        beginner: "Most cases follow a chest infection. Others follow chest surgery, a chest wound or a torn gullet.",
        student: "Pneumonia is the usual source. Risk factors: diabetes, alcohol excess, poor dentition, aspiration, immunosuppression. Other routes: thoracic surgery, trauma, oesophageal rupture, subphrenic abscess.",
      },
      claims: ["RESP-EMP-010"],
    },
    {
      id: "exudate",
      kind: "process",
      label: "Sterile exudative effusion",
      from: [{ id: "pneumonia", verb: "inflames the pleura, causing", type: "causes" }],
      why: {
        beginner: "Inflammation next to the pleura makes its vessels leaky and clear fluid collects.",
        student: "Stage 1, simple parapneumonic effusion: increased capillary permeability gives free-flowing sterile exudate with normal pH and glucose.",
      },
      claims: ["RESP-EMP-010"],
    },
    {
      id: "invasion",
      kind: "process",
      label: "Bacteria invade; fibrin forms loculations",
      from: [{ id: "exudate", verb: "if untreated progresses as", type: "causes" }],
      predict: "Bacteria and neutrophils are now using glucose and making acid in a closed space. What will happen to pleural fluid pH and glucose?",
      why: {
        beginner: "Germs cross into the fluid. White cells pour in, and sticky strands of fibrin divide the fluid into pockets.",
        student: "Stage 2, fibrinopurulent: bacterial and neutrophil metabolism lowers pH and glucose and raises lactate dehydrogenase (LDH); fibrin deposition creates septations that prevent free drainage.",
      },
      claims: ["RESP-EMP-010"],
    },
    {
      id: "pus",
      kind: "process",
      label: "Frank pus in the pleural space",
      from: [{ id: "invasion", verb: "accumulates as", type: "causes" }],
      why: {
        beginner: "The trapped fluid turns to thick pus. Antibiotics in the blood reach it poorly.",
        student: "A walled-off, acidic, avascular collection that antibiotics penetrate poorly; source control by drainage is required.",
      },
      claims: ["RESP-EMP-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Persistent fever, pleuritic pain and malaise",
      from: [{ id: "pus", verb: "sustains sepsis, felt as", type: "causes" }],
      why: {
        beginner: "The fever keeps returning, the chest hurts on breathing in, and the person loses appetite and weight.",
        student: "Swinging fever, pleuritic pain, breathlessness, sweats, anorexia and weight loss; a slow, indolent course is typical of anaerobic infection.",
      },
      claims: ["RESP-EMP-010"],
    },
    {
      id: "dull",
      kind: "sign",
      label: "Stony dullness and absent breath sounds",
      from: [{ id: "pus", verb: "separates lung from chest wall, giving", type: "reveals" }],
      why: {
        beginner: "Fluid between the lung and the ribs muffles the sounds of breathing and makes the chest sound dull when tapped.",
        student: "Reduced expansion, stony dull percussion, reduced or absent breath sounds and reduced vocal resonance on the affected side.",
      },
      claims: ["RESP-EMP-010"],
    },
    {
      id: "fluid",
      kind: "lab",
      label: "Pleural fluid: pus or pH of 7.2 or below",
      from: [{ id: "invasion", verb: "is shown on aspiration as", type: "reveals" }],
      why: {
        beginner: "A sample taken with a needle shows cloudy, acidic fluid or pus, sometimes with germs seen under the microscope.",
        student: "Turbid fluid or pus; exudate with pH of 7.2 or below, low glucose and high LDH; organisms on Gram stain or culture in some. Blood shows neutrophilia and raised CRP.",
      },
      claims: ["RESP-EMP-010"],
    },
    {
      id: "peel",
      kind: "complication",
      label: "Pleural thickening and trapped lung",
      from: [{ id: "pus", verb: "over weeks organises into", type: "risk" }],
      why: {
        beginner: "If the pus stays, scar tissue forms a thick rind around the lung so it cannot expand.",
        student: "Stage 3, organising: fibroblasts lay down an inelastic pleural peel causing restrictive impairment that may need decortication.",
      },
      claims: ["RESP-EMP-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis, fistula or chest wall extension",
      from: [{ id: "pus", verb: "undrained can cause", type: "risk" }],
      why: {
        beginner: "Undrained pus can make the whole body seriously ill, or burst into the airways or through the chest wall.",
        student: "Septic shock, bronchopleural fistula and empyema necessitans (tracking through the chest wall). Mortality is substantial, particularly in older and frail people.",
      },
      claims: ["RESP-EMP-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Pneumonia", "Thoracic surgery", "Chest trauma", "Oesophageal rupture", "Subphrenic abscess"] },
    { label: "Risk factors", items: ["Diabetes", "Alcohol excess", "Aspiration and poor dentition", "Immunosuppression", "Intravenous drug use"] },
    { label: "Stages", items: ["Simple exudative", "Fibrinopurulent", "Organising"] },
    { label: "Drain if", items: ["Frank pus", "Organisms on Gram stain or culture", "pH of 7.2 or below", "Loculated effusion"] },
    { label: "Treatment", items: ["Intravenous antibiotics", "Image-guided chest drain", "Intrapleural fibrinolytic with DNase", "VATS or decortication", "Nutrition and thromboprophylaxis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever that persists or returns despite antibiotics for pneumonia", node: "fever", presents: ["fever"] },
      { text: "Pleuritic chest pain", node: "fever", presents: ["pain-on-inspiration", "chest-pain"] },
      { text: "Breathlessness and cough", node: "dull", presents: ["breathlessness", "cough"] },
      { text: "Night sweats, anorexia and weight loss over weeks", node: "fever", presents: ["night-sweats", "weight-loss"] },
    ],
    signs: [
      { text: "Stony dull percussion with reduced breath sounds and vocal resonance", node: "dull", presents: ["pleural-effusion-presentation"] },
      { text: "Reduced chest expansion on the affected side", node: "peel" },
      { text: "Signs of sepsis: tachycardia, hypotension, new confusion", node: "sepsis", presents: ["deteriorating-patient"] },
      { text: "Clubbing in chronic empyema", node: "pus", presents: ["nail-abnormalities"] },
    ],
    labs: [
      { text: "Neutrophilia and a CRP that fails to fall or rises again", node: "fluid" },
      { text: "Chest X-ray: effusion, sometimes with a rounded pleural-based edge that does not move with posture", node: "invasion" },
      { text: "Pleural fluid: pus, or exudate with pH of 7.2 or below, low glucose and high LDH", node: "fluid" },
    ],
  },
  investigations: {
    initial: [
      { test: "Chest X-ray", shows: "An effusion, often with underlying consolidation; a lentil-shaped pleural opacity suggests loculation.", node: "invasion", claims: ["RESP-EMP-020"] },
      { test: "Blood tests: full blood count, CRP, renal function, albumin, blood cultures", shows: "Degree of inflammation and sepsis; low albumin reflects prolonged illness.", node: "fluid", claims: ["RESP-EMP-020"] },
      {
        test: "Thoracic ultrasound",
        shows: {
          beginner: "Shows the fluid and any pockets, and marks a safe place for a needle.",
          student: "Confirms fluid, shows septations and echogenic debris, and guides aspiration and drain insertion.",
        },
        node: "invasion",
        claims: ["RESP-EMP-020"],
      },
    ],
    confirmatory: [
      {
        test: "Ultrasound-guided diagnostic pleural aspiration: appearance, pH, protein, LDH, glucose, Gram stain and culture, cytology",
        shows: "Frank pus needs no further biochemistry. Otherwise pH of 7.2 or below indicates a complicated effusion needing drainage. Measure pH in a blood gas analyser, but do not put pus through the analyser.",
        node: "fluid",
        claims: ["RESP-EMP-001", "RESP-EMP-020"],
      },
    ],
    definitive: [
      { test: "Contrast-enhanced CT of the chest", shows: "Enhancing, thickened pleural layers around the collection, loculations, underlying abscess or tumour, and drain position.", node: "peel", claims: ["RESP-EMP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess and treat sepsis: oxygen if hypoxic, intravenous fluids, blood cultures and prompt intravenous antibiotics", claims: ["RESP-EMP-020"] },
      { action: "Empirical intravenous antibiotics by local policy, covering community-acquired organisms and anaerobes (broader cover for hospital-acquired infection), then guided by culture", claims: ["RESP-EMP-020"] },
    ],
    firstLine: [
      { action: "Image-guided chest drain for pus, organisms on Gram stain or culture, pH of 7.2 or below or a loculated effusion; manage the drain with regular flushes and daily review", claims: ["RESP-EMP-001", "RESP-EMP-020"] },
      { action: "Supportive care: analgesia, nutritional support, mobilisation and venous thromboembolism prophylaxis", claims: ["RESP-EMP-020"] },
    ],
    definitive: [
      { action: "Incomplete drainage or persistent sepsis: repeat imaging, check drain position, and consider intrapleural tissue plasminogen activator with DNase", claims: ["RESP-EMP-001"] },
      { action: "Prolonged antibiotics, intravenous then oral, for several weeks in total, guided by clinical and CRP response", claims: ["RESP-EMP-020"] },
    ],
    escalation: [
      { action: "Persisting sepsis and collection despite drainage and antibiotics: early referral to thoracic surgery for VATS drainage or decortication", claims: ["RESP-EMP-001", "RESP-EMP-020"] },
      { action: "Follow up with a chest X-ray until resolved, and look for an underlying cause such as an obstructing tumour or aspiration", claims: ["RESP-EMP-020"] },
    ],
  },
  reasoning: [
    { answer: "The pleural space holds a thin film of sterile fluid kept in balance by filtration and lymphatic drainage." },
    { answer: "Infection next to the pleura causes an exudate that bacteria then invade." },
    { answer: "Fibrin walls the fluid into acidic pockets of pus that antibiotics cannot sterilise, and later a fibrous peel traps the lung." },
    { answer: "Pneumonia that fails to improve, with swinging fever, pleuritic pain and signs of an effusion." },
    { answer: "Simple parapneumonic effusion, lung abscess, malignant effusion, tuberculous effusion, pulmonary embolism with effusion, heart failure." },
    { answer: "Sepsis, respiratory compromise, or failure to improve within days of drainage and antibiotics." },
    { answer: "Source control: drain the infected space, give antibiotics that reach it and cover anaerobes, and support nutrition." },
    { answer: "Loculation, failed drainage, hospital-acquired infection, or an underlying cause such as oesophageal rupture or tumour." },
  ],
  twist: {
    change: "The same man's aspirate is clear straw-coloured fluid with a pH of 7.45, normal glucose and no organisms.",
    consequence: "This is a simple parapneumonic effusion. It should resolve with antibiotics for the pneumonia and does not need a drain, but he needs review and repeat sampling if he fails to improve, because effusions can progress.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why pleural fluid pH falls in an infected parapneumonic effusion, and why that finding leads to drainage.",
      prompt: "What is happening metabolically inside the closed pleural space?",
      keyPoints: ["Bacteria and neutrophils metabolise glucose", "Lactic acid and carbon dioxide accumulate", "Fibrin loculation prevents clearance", "Low pH marks an infected space unlikely to resolve with antibiotics alone"],
      model: "Bacteria and activated neutrophils consume glucose and produce lactic acid and carbon dioxide. Fibrin and thickened pleura stop these products diffusing away, so pH and glucose fall and LDH rises. A pH of 7.2 or below therefore identifies an infected, walled-off collection that antibiotics penetrate poorly and that needs drainage.",
      rule: "Acid fluid is infected fluid.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old with diabetes has had pneumonia for ten days. Despite antibiotics she has swinging fevers and pleuritic pain. The left base is stony dull. Aspiration yields thick, foul-smelling, opaque fluid.",
      prompt: "What is the diagnosis and what does the smell suggest?",
      keyPoints: ["Failure to improve on antibiotics", "Signs of pleural effusion", "Frank pus on aspiration", "Foul smell suggests anaerobes"],
      model: "Empyema. Frank pus confirms it without further biochemistry, and a foul smell suggests anaerobic infection, often after aspiration.",
      answerLabel: "Empyema",
      rule: "Pus in the pleura: drain it.",
    },
    q3: {
      kind: "management",
      stem: "A 60-year-old with pneumonia has a moderate effusion. Ultrasound-guided aspiration yields slightly cloudy fluid with a pH of 7.08. He has been started on intravenous antibiotics.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Insert a chest drain under image guidance", why: "Correct. A pH of 7.2 or below indicates a complicated parapneumonic effusion." },
        { text: "Continue antibiotics alone and repeat the X-ray in a week", why: "An infected, acidic effusion will not reliably resolve without drainage.", errorType: "threshold" },
        { text: "Repeated therapeutic aspiration only when breathless", why: "Does not achieve source control.", errorType: "application" },
        { text: "Oral furosemide", why: "This is an exudate from infection, not fluid overload.", errorType: "mechanism" },
        { text: "Immediate open thoracotomy", why: "Surgery follows failed drainage; it is not the first step.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Pus, positive microbiology or pH of 7.2 or below are indications for chest tube drainage alongside antibiotics.",
      rule: "pH of 7.2 or below: drain.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A woman treated for pneumonia for a week has persistent fever, and the X-ray shows a new moderate effusion.",
      lead: "Which investigation most directly determines whether the effusion needs draining?",
      options: [
        { text: "Ultrasound-guided pleural aspiration with pH measurement", why: "Correct. Appearance, pH and microbiology decide drainage." },
        { text: "Sputum culture", why: "Identifies airway organisms, not the state of the pleural space.", errorType: "application" },
        { text: "Repeat CRP", why: "Shows ongoing inflammation but cannot classify the effusion.", errorType: "discrimination" },
        { text: "Lateral decubitus chest X-ray", why: "Shows whether fluid moves, not whether it is infected.", errorType: "discrimination" },
        { text: "Bronchoscopy", why: "Looks at the airways; considered later if obstruction is suspected.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A parapneumonic effusion in a patient with ongoing sepsis should be sampled.",
      rule: "Sample the fluid.",
    },
    q5: {
      kind: "management",
      stem: "Five days after chest drain insertion and appropriate intravenous antibiotics for empyema, a patient remains febrile. CT shows a residual multiloculated collection with the drain correctly placed.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Discuss with thoracic surgery", why: "Correct. Persistent sepsis with a residual collection needs a surgical opinion; intrapleural fibrinolytic with DNase may be considered." },
        { text: "Remove the drain and continue antibiotics", why: "Leaves an undrained infected collection.", errorType: "application" },
        { text: "Change to oral antibiotics", why: "Stepping down while sepsis persists is premature.", errorType: "sequencing" },
        { text: "Add an aminoglycoside", why: "Poorly active in acidic pleural fluid; the problem is drainage.", errorType: "mechanism" },
        { text: "Wait a further two weeks", why: "Delay allows organisation and a trapped lung.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Failure of sepsis to settle within days of drainage and antibiotics should prompt early surgical discussion.",
      rule: "Failed drainage: call the surgeons early.",
    },
  },
  levels: {
    "Pneumonia or other breach of the pleura": { beginner: "A chest infection, operation or injury" },
    "Sterile exudative effusion": { beginner: "Clear fluid gathers around the lung" },
    "Bacteria invade; fibrin forms loculations": { beginner: "Germs get in and the fluid forms pockets" },
    "Frank pus in the pleural space": { beginner: "The trapped fluid turns to pus" },
    "Persistent fever, pleuritic pain and malaise": { beginner: "Fever that will not settle, and pain on breathing in" },
    "Stony dullness and absent breath sounds": { beginner: "The chest sounds dull and quiet on that side" },
    "Pleural fluid: pus or pH of 7.2 or below": { beginner: "A needle sample shows pus or acid fluid" },
    "Pleural thickening and trapped lung": { beginner: "A thick rind can trap the lung" },
    "Sepsis, fistula or chest wall extension": { beginner: "The infection can spread or burst through" },
  },
  enquiry: {
    opening: "Pleural infection usually follows pneumonia, yet the bacteria grown from the pleural fluid are often not the ones that commonly cause pneumonia.",
    questions: [
      {
        question: "Why do the organisms of pleural infection differ from those of the pneumonia that preceded it?",
        status: "debated",
        answer: {
          beginner: "The pleural space is acidic and short of oxygen, which suits certain mouth bacteria. Some may also reach the pleura by a route other than through the pneumonia.",
          student: "The Streptococcus anginosus group and anaerobes, which live in the mouth, are over-represented. One explanation is that the acidic, low-oxygen pleural environment selects for them; another is that aspiration of oral flora seeds a mixed infection in which they predominate.",
          advanced: "Molecular methods find more organisms, and more mixed infections, than culture does. Some authors argue that part of pleural infection arises as a primary process rather than as a complication of ordinary pneumonia; this is not settled.",
        },
        discriminate: "Paired sampling of lung and pleural fluid in the same patients, using molecular identification, would show whether the same organisms are present at both sites.",
        limits: "Cultures are often negative after antibiotics, so the true mix of organisms is uncertain.",
        claims: ["RESP-EMP-010"],
      },
    ],
  },
  sources: [S.btsPleural2023, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-EMP-010", text: "Normal pleural fluid turnover, causes and risk factors for pleural infection, the exudative, fibrinopurulent and organising stages, the fall in pleural fluid pH and glucose, clinical features and signs of effusion, complications, typical organisms and how they differ from those of pneumonia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-EMP-001", text: "BTS 2023 (pleural infection): if diagnostic aspiration is not frank pus, measure pH immediately; pH 7.2 or below means high risk of complicated parapneumonic effusion or infection and an intercostal drain should be inserted if safe; pH above 7.2 and below 7.4 is intermediate, so measure LDH and consider a drain if above 900 IU/L with supporting features; pH 7.4 or above needs no immediate drain; if pH is unavailable, glucose below 3.3 mmol/L suggests infection. Do not contaminate the pH sample with local anaesthetic or heparin. Use a small-bore drain (14 F or smaller). Consider intrapleural tissue plasminogen activator with DNase (10 mg and 5 mg twice daily for 3 days) for a residual collection after drainage; not either agent alone and not streptokinase. VATS is preferred over thoracotomy when surgery is needed; RAPID score can stratify risk.", source: "bts-pleural-2023", locator: "Summary of recommendations and good practice points: pleural infection", review: "unreviewed" },
    { id: "RESP-EMP-020", text: "Sepsis care and empirical antibiotic choice and duration; supportive care; follow-up imaging and looking for an underlying cause. Not yet checked against NICE or other UK guidance. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
