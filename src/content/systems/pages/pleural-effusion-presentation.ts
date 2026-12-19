import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pleural effusion (presentation: the finding and how to work out its cause). Teaching draft, not clinically reviewed.
 * Sampling, fluid interpretation, drainage and referral points are general UK teaching and have not been checked
 * against British Thoracic Society, NICE or other UK guidance.
 */
export const pleuralEffusionPresentation: TopicPage = {
  slug: "pleural-effusion-presentation",
  vignette: {
    text:
      "A 74-year-old retired shipyard electrician has had a constant, dull ache in the left side of his chest for two months, and is now breathless walking up one flight of stairs. He has lost weight. The left base is stony dull with absent breath sounds. His chest radiograph shows a moderate left-sided effusion with irregular thickening of the pleura above it. Ultrasound-guided aspiration yields blood-stained fluid that is an exudate; cytology is negative.",
    question: "What is causing the effusion, and what do you do next?",
    reveal:
      "An exudative, blood-stained, unilateral effusion with pleural thickening, chest wall pain and weight loss in a man with likely asbestos exposure is mesothelioma until proved otherwise. Negative cytology does not exclude it, because cytology often misses mesothelioma. He needs contrast-enhanced CT of the chest and referral to a respiratory (pleural or lung cancer) team for a tissue biopsy, by image-guided needle biopsy or thoracoscopy, before the fluid is fully drained.",
  },
  summary: {
    beginner:
      "A pleural effusion is fluid around the lung, found on examination or on an X-ray. It is a clue, not a diagnosis: the job is to find out why it is there. Heart, liver and kidney problems push watery fluid out of healthy vessels, usually on both sides. Infection, cancer, clots and inflammation make the lining leak protein-rich fluid, often on one side. Taking a small sample of the fluid usually shows which kind it is.",
    student:
      "Approach any effusion by asking: one side or both, does the clinical picture explain it, and is it a transudate or exudate? Bilateral effusions with clear heart failure, cirrhosis or nephrotic syndrome can be treated first and sampled only if they persist or look atypical. Unilateral or unexplained effusions need ultrasound-guided aspiration for appearance, protein, lactate dehydrogenase (LDH), pH, glucose, cytology, microscopy and culture. Light's criteria identify an exudate (fluid-to-serum protein above 0.5, fluid-to-serum LDH above 0.6, or fluid LDH above two-thirds of the upper limit of normal for serum). Common exudates: parapneumonic, malignant (lung, breast, lymphoma, mesothelioma), tuberculosis (TB), pulmonary embolism (PE). A pH of 7.2 or below in suspected infection needs a chest drain. Persistent undiagnosed exudates need CT and pleural biopsy.",
    advanced:
      "Diagnostic yield rises with each step: fluid cytology identifies many but not all malignant effusions, and repeat cytology adds only a little, which is why image-guided or thoracoscopic biopsy follows quickly when malignancy is suspected. Pleural fluid adenosine deaminase helps in TB, where culture is slow and often negative, but its value depends on local TB prevalence. A tiny effusion is often a bystander, for example after abdominal surgery, and not every one needs a needle.",
  },
  normal: {
    beginner: "A thin film of fluid between the lung and chest wall lets them slide. It is made and drained all the time.",
    student:
      "Small amounts of fluid filter from parietal pleural capillaries, driven by Starling forces, and drain through parietal lymphatic stomata. The volume stays small because drainage capacity greatly exceeds normal formation.",
    advanced: "An effusion therefore means a large rise in formation, a fall in drainage, or fluid arriving from elsewhere (ascites through diaphragmatic defects, chyle from a damaged thoracic duct, or blood).",
  },
  keyPoints: [
    "An effusion is a sign: always find the cause.",
    "Bilateral with obvious heart failure: treat and watch. Unilateral or atypical: sample under ultrasound.",
    "Light's criteria separate exudate from transudate.",
    "pH of 7.2 or below in pleural infection: chest drain.",
    "Negative cytology does not exclude cancer, especially mesothelioma.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Fluid formation exceeds lymphatic drainage",
      why: {
        beginner: "Fluid builds up when more is made than the lining can drain away.",
        student: "Raised hydrostatic pressure, low oncotic pressure, increased capillary permeability, blocked lymphatics, or fluid tracking in from the abdomen.",
      },
      claims: ["RSP-PEP-010"],
    },
    {
      id: "hydro",
      kind: "process",
      label: "Raised venous pressure pushes fluid out",
      from: [{ id: "balance", verb: "if venous pressure rises, then", type: "causes" }],
      why: {
        beginner: "A struggling heart backs up blood, so watery fluid is pushed out of the vessels on both sides.",
        student: "Left and right heart failure raise capillary hydrostatic pressure across a normal pleura: a transudate, usually bilateral and often larger on the right.",
      },
      claims: ["RSP-PEP-010"],
    },
    {
      id: "oncotic",
      kind: "process",
      label: "Low blood protein lets fluid leak",
      from: [{ id: "balance", verb: "if plasma protein falls, then", type: "causes" }],
      why: {
        beginner: "Protein in the blood holds water in the vessels. With too little protein, water seeps out.",
        student: "Nephrotic syndrome, cirrhosis and malnutrition lower plasma oncotic pressure; in cirrhosis, ascites can also pass through diaphragmatic defects (hepatic hydrothorax, often right-sided). Peritoneal dialysis fluid can do the same.",
      },
      claims: ["RSP-PEP-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Infection or inflammation makes the pleura leak",
      from: [{ id: "balance", verb: "if the pleura is inflamed, then", type: "causes" }],
      why: {
        beginner: "Infection or inflammation makes the lining leaky, so protein-rich fluid collects, usually on one side.",
        student: "Parapneumonic effusion, empyema, TB, PE with infarction, rheumatoid arthritis, lupus and pancreatitis increase capillary permeability: an exudate.",
      },
      claims: ["RSP-PEP-010"],
    },
    {
      id: "malignant",
      kind: "process",
      label: "Tumour seeds the pleura and blocks drainage",
      from: [{ id: "balance", verb: "if tumour reaches the pleura, then", type: "causes" }],
      why: {
        beginner: "Cancer cells growing on the lining make fluid and block its drains, so the effusion keeps coming back.",
        student: "Metastatic lung and breast cancer, lymphoma and mesothelioma cause exudates by increasing permeability and obstructing lymphatic stomata and mediastinal nodes. Often large, recurrent and blood-stained.",
      },
      claims: ["RSP-PEP-010"],
    },
    {
      id: "sob",
      kind: "symptom",
      label: "Breathlessness, with or without chest pain",
      from: [
        { id: "hydro", verb: "fills the pleura, causing", type: "causes" },
        { id: "oncotic", verb: "fills the pleura, causing", type: "causes" },
        { id: "infect", verb: "fills the pleura, causing", type: "causes" },
        { id: "malignant", verb: "fills the pleura, causing", type: "causes" },
      ],
      why: {
        beginner: "Fluid takes up room the lung needs, so breathing becomes harder.",
        student: "Breathlessness reflects lung compression and diaphragm flattening. Pleuritic pain suggests inflammation (infection, PE); a constant dull ache suggests malignant infiltration of the chest wall, typical of mesothelioma.",
      },
      claims: ["RSP-PEP-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Stony dullness and absent breath sounds",
      from: [{ id: "sob", verb: "is matched on examination by", type: "reveals" }],
      why: {
        beginner: "Tapping over fluid sounds dull like stone, and breath sounds are quiet.",
        student: "Reduced expansion, stony dull percussion, reduced breath sounds and vocal resonance; tracheal shift away with large effusions. Look for the cause: raised jugular venous pressure, ascites, oedema, lymph nodes, a breast lump, clubbing, a swollen calf.",
      },
      claims: ["RSP-PEP-010"],
    },
    {
      id: "fluid",
      kind: "lab",
      label: "Fluid analysis: transudate or exudate, and clues",
      from: [
        { id: "hydro", verb: "gives a transudate on", type: "reveals" },
        { id: "infect", verb: "gives an exudate on", type: "reveals" },
        { id: "malignant", verb: "gives an exudate on", type: "reveals" },
      ],
      predict: "Fluid pH is 7.05 and glucose is very low in a patient with pneumonia. What does that tell you to do?",
      why: {
        beginner: "Testing the fluid shows which kind it is, and can find germs or cancer cells.",
        student: "Light's criteria for exudate. Pus or organisms: empyema. pH of 7.2 or below: complicated parapneumonic effusion needing drainage. Low glucose: infection, rheumatoid disease, malignancy. Lymphocytes: TB or malignancy. Malignant cells on cytology. Blood-stained: malignancy, PE, trauma. Milky: chylothorax.",
      },
      claims: ["RSP-PEP-010"],
    },
    {
      id: "empyema",
      kind: "complication",
      label: "Empyema or a trapped lung",
      from: [{ id: "infect", verb: "if not drained, leads to", type: "risk" }],
      why: {
        beginner: "Infected fluid can turn into pus and form a thick skin that stops the lung from re-expanding.",
        student: "Complicated parapneumonic effusions loculate and become empyema, then a fibrous peel that traps the lung. Malignant pleural thickening can also trap the lung so that it does not re-expand after drainage.",
      },
      claims: ["RSP-PEP-010"],
    },
  ],
  mindMap: [
    { label: "Transudates", items: ["Heart failure", "Cirrhosis (hepatic hydrothorax)", "Nephrotic syndrome", "Hypoalbuminaemia", "Peritoneal dialysis", "Hypothyroidism"] },
    { label: "Exudates: infection", items: ["Parapneumonic effusion", "Empyema", "Tuberculosis"] },
    { label: "Exudates: malignancy", items: ["Lung cancer", "Breast cancer", "Lymphoma", "Mesothelioma", "Other metastases"] },
    { label: "Exudates: other", items: ["Pulmonary embolism", "Rheumatoid arthritis", "Systemic lupus erythematosus", "Pancreatitis", "Drugs", "Asbestos-related benign effusion"] },
    { label: "Red flags", items: ["Fever with pneumonia", "Weight loss", "Asbestos exposure", "Blood-stained fluid", "Mediastinal shift", "Rapid reaccumulation"] },
    { label: "Key tests", items: ["Chest radiograph", "Thoracic ultrasound", "Diagnostic aspiration", "Light's criteria", "Fluid pH", "Cytology", "Contrast CT", "Pleural biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness, worse lying on the other side", node: "sob", presents: ["breathlessness"] },
      { text: "Pleuritic pain or a constant dull ache", node: "sob", presents: ["pain-on-inspiration", "chest-pain"] },
      { text: "Orthopnoea and ankle swelling", node: "hydro", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Fever and productive cough", node: "infect", presents: ["fever", "cough"] },
      { text: "Weight loss, night sweats, asbestos exposure, previous cancer", node: "malignant", presents: ["weight-loss", "night-sweats"] },
      { text: "Abdominal swelling or generalised oedema", node: "oncotic", presents: ["abdominal-distension"] },
    ],
    signs: [
      { text: "Stony dull percussion with reduced breath sounds and vocal resonance", node: "signs" },
      { text: "Tracheal shift away from a large effusion", node: "signs" },
      { text: "Raised jugular venous pressure, ascites, peripheral oedema", node: "hydro" },
      { text: "Clubbing, lymphadenopathy or a breast lump", node: "malignant", presents: ["lymphadenopathy", "breast-lump"] },
    ],
    labs: [
      { text: "Chest radiograph: blunted costophrenic angle with a meniscus", node: "signs" },
      { text: "Exudate by Light's criteria", node: "fluid" },
      { text: "Pleural fluid pH of 7.2 or below", node: "empyema" },
    ],
  },
  investigations: {
    initial: [
      { test: "Chest radiograph", shows: "Size, side and associated features: mass, consolidation, cardiomegaly, pleural thickening.", node: "signs", claims: ["RSP-PEP-020"] },
      { test: "Thoracic ultrasound", shows: "Confirms fluid, shows septations and pleural nodularity, and guides aspiration.", node: "signs", claims: ["RSP-PEP-020"] },
      { test: "Bloods: FBC, CRP, U&E, liver tests, albumin, serum protein and LDH, natriuretic peptide if heart failure is suspected", shows: "Clues to transudative causes and the serum values for Light's criteria.", node: "hydro", claims: ["RSP-PEP-020"] },
    ],
    confirmatory: [
      {
        test: "Ultrasound-guided diagnostic aspiration",
        shows: {
          beginner: "A small sample of fluid is drawn off with a needle and tested.",
          student: "Appearance, protein, LDH, pH (in a blood gas syringe), glucose, cytology, Gram stain and culture, and TB tests if suspected. Not needed first for bilateral effusions with a clear transudative cause.",
        },
        node: "fluid",
        claims: ["RSP-PEP-001"],
      },
    ],
    definitive: [
      { test: "Contrast-enhanced CT of the chest (with the effusion still present)", shows: "Pleural nodularity or thickening, a primary tumour, nodes, loculation or PE.", node: "malignant", claims: ["RSP-PEP-020"] },
      { test: "Pleural biopsy: image-guided or at thoracoscopy", shows: "Histology for mesothelioma and other cancers; histology and culture for TB.", node: "malignant", claims: ["RSP-PEP-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE; oxygen if hypoxic; therapeutic aspiration for a large effusion causing respiratory distress", claims: ["RSP-PEP-020"] },
      { action: "Suspected pleural infection: sample promptly, start antibiotics, and insert a chest drain for pus, organisms or pH of 7.2 or below", claims: ["RSP-PEP-002", "RSP-PEP-020"] },
    ],
    firstLine: [
      { action: "Bilateral effusions with clear heart failure: treat the failure with diuretics and reassess; sample if they persist or are atypical", claims: ["RSP-PEP-020"] },
      { action: "Unilateral or unexplained effusion: diagnostic aspiration under ultrasound before any drainage", claims: ["RSP-PEP-001", "RSP-PEP-020"] },
      { action: "Drain large volumes in a controlled way to reduce the risk of re-expansion pulmonary oedema", claims: ["RSP-PEP-020"] },
    ],
    definitive: [
      { action: "Treat the cause: antibiotics, anti-tuberculous therapy, anticoagulation, cancer treatment", claims: ["RSP-PEP-020"] },
      { action: "Recurrent malignant effusion: talc pleurodesis or an indwelling pleural catheter, chosen with the patient", claims: ["RSP-PEP-001"] },
    ],
    escalation: [
      { action: "Suspected malignancy or undiagnosed exudate: refer to the respiratory or pleural service for CT and biopsy", claims: ["RSP-PEP-001", "RSP-PEP-020"] },
      { action: "Pleural infection not settling with drainage and antibiotics: early thoracic surgical discussion", claims: ["RSP-PEP-002", "RSP-PEP-020"] },
    ],
  },
  reasoning: [
    { answer: "A thin film of fluid is filtered by parietal capillaries and cleared by parietal lymphatics, keeping the pleural space almost empty." },
    { answer: "Formation exceeds drainage: high venous pressure or low oncotic pressure (transudate), or inflamed, infected or malignant pleura (exudate)." },
    { answer: "Compressed lung and breathlessness; infected fluid becomes empyema; malignant or infected pleura can trap the lung." },
    { answer: "Breathlessness, pleuritic or dull pain, stony dullness and reduced breath sounds, often found first on a chest radiograph." },
    { answer: "Most likely: heart failure, parapneumonic effusion, malignancy. Most dangerous: empyema, malignancy including mesothelioma, PE, TB." },
    { answer: "Fever with pneumonia, weight loss, asbestos exposure, blood-stained or purulent fluid, mediastinal shift, rapid reaccumulation." },
    { answer: "Decide whether to sample, classify the fluid, act on infection, then pursue the cause with CT and biopsy if needed." },
    { answer: "One side or both, whether the clinical picture explains it, fluid type and pH, cytology result, and recurrence." },
  ],
  twist: {
    change: "A 79-year-old woman with known severe left ventricular dysfunction has small bilateral effusions, a raised jugular venous pressure and ankle oedema, and no fever, weight loss or chest pain.",
    consequence: "These are very likely transudates from heart failure. Treat with diuretics and repeat the radiograph; aspiration is needed only if they fail to resolve, are very unequal, or there are atypical features.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a malignant effusion tends to be large and recurrent, while a heart failure effusion settles with diuretics.",
      prompt: "Think about formation and drainage in each.",
      keyPoints: ["Heart failure raises hydrostatic pressure across normal pleura", "Lowering venous pressure stops the excess filtration", "Tumour raises permeability and blocks lymphatic stomata", "Drainage stays impaired, so fluid reaccumulates"],
      model: "In heart failure the pleura is normal and the effusion comes from raised venous pressure; diuretics lower that pressure, and intact lymphatics clear the fluid. Malignant pleura is leaky and its lymphatic drains are blocked by tumour, so fluid forms faster and drains slower; removing it does not change either, and it returns.",
      rule: "Pressure problems respond to pressure treatment; pleural disease recurs.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old with pneumonia remains febrile after five days of antibiotics. A new effusion is present on the same side. Aspiration yields cloudy fluid with a pH of 7.0.",
      prompt: "What is this, and what does it need?",
      keyPoints: ["Complicated parapneumonic effusion or empyema", "Low pH reflects bacterial and neutrophil metabolism", "Antibiotics alone will not clear it", "Chest drain and continued antibiotics"],
      model: "A complicated parapneumonic effusion or early empyema. The low pH shows active infection in the pleural space; it needs a chest drain alongside antibiotics, with surgical discussion if it does not resolve.",
      answerLabel: "Complicated parapneumonic effusion",
      rule: "Pleural pH of 7.2 or below: drain.",
    },
    q3: {
      kind: "discrimination",
      stem: "A unilateral effusion is an exudate with a lymphocyte-predominant fluid, negative Gram stain and culture, in a 32-year-old man from a high-prevalence country with night sweats.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Tuberculous pleurisy", why: "Correct. Lymphocytic exudate with systemic symptoms and an epidemiological risk." },
        { text: "Heart failure", why: "Produces a transudate.", errorType: "discrimination" },
        { text: "Parapneumonic effusion", why: "Usually neutrophil-predominant with an acute pneumonia.", errorType: "discrimination" },
        { text: "Nephrotic syndrome", why: "Produces a transudate.", errorType: "knowledge" },
        { text: "Mesothelioma", why: "Lymphocytic exudates occur, but age and setting favour TB.", errorType: "application" },
      ],
      correct: 0,
      explanation: "TB pleurisy is often culture-negative in fluid; pleural biopsy for histology and culture gives the diagnosis.",
      rule: "Lymphocytic exudate: TB or malignancy.",
    },
    q4: {
      kind: "investigation",
      stem: "A 68-year-old woman has a new unilateral right effusion. She has no heart, liver or kidney disease.",
      lead: "What is the most appropriate next investigation?",
      options: [
        { text: "Ultrasound-guided diagnostic pleural aspiration", why: "Correct. Unilateral unexplained fluid needs sampling." },
        { text: "Trial of furosemide", why: "No evidence of a transudative cause.", errorType: "application" },
        { text: "Large-volume drainage at once", why: "Removes fluid before diagnosis and before CT.", errorType: "sequencing" },
        { text: "Repeat chest radiograph in six weeks", why: "Delays diagnosis of infection or cancer.", errorType: "sequencing" },
        { text: "Thoracoscopy as the first test", why: "Follows aspiration and CT if the diagnosis remains unclear.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Aspiration with full fluid analysis is the first step; CT is ideally done before the effusion is fully drained.",
      rule: "Unilateral effusion: sample it.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old with a confirmed malignant pleural effusion from breast cancer has needed two therapeutic aspirations in a month for breathlessness. The lung re-expands fully after drainage.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Discuss talc pleurodesis or an indwelling pleural catheter", why: "Correct. Recurrent symptomatic malignant effusion with an expandable lung." },
        { text: "Continue repeated aspirations indefinitely", why: "Repeated procedures without a definitive plan add risk and burden.", errorType: "application" },
        { text: "Diuretics", why: "This is an exudate; diuretics do not help.", errorType: "mechanism" },
        { text: "Antibiotics and a chest drain", why: "There is no infection.", errorType: "knowledge" },
        { text: "Observe until breathlessness is severe", why: "Leaves symptoms untreated.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Recurrent malignant effusions are managed by preventing reaccumulation, choosing between pleurodesis and an indwelling catheter with the patient's priorities in mind.",
      rule: "Recurrent malignant effusion: pleurodesis or a catheter.",
    },
  },
  levels: {
    "Fluid formation exceeds lymphatic drainage": { beginner: "More fluid is made than drained" },
    "Raised venous pressure pushes fluid out": { beginner: "Back pressure pushes watery fluid out" },
    "Low blood protein lets fluid leak": { beginner: "Too little protein in the blood" },
    "Infection or inflammation makes the pleura leak": { beginner: "An inflamed lining leaks" },
    "Tumour seeds the pleura and blocks drainage": { beginner: "Cancer on the lining" },
    "Breathlessness, with or without chest pain": { beginner: "Short of breath, sometimes with pain" },
    "Stony dullness and absent breath sounds": { beginner: "A dull thud and quiet breathing" },
    "Fluid analysis: transudate or exudate, and clues": { beginner: "Testing the fluid" },
    "Empyema or a trapped lung": { beginner: "Pus or a lung held down by scar" },
  },
  enquiry: {
    opening: "Asbestos exposure decades ago can show up first as fluid around the lung.",
    questions: [
      {
        question: "Why does mesothelioma appear so many years after asbestos exposure?",
        status: "established",
        answer: {
          beginner: "Asbestos fibres stay in the lining of the lung for life and slowly cause damage that can turn into cancer many years later.",
          student: "Inhaled fibres migrate to the pleura and persist, causing chronic inflammation, oxidative damage and repeated cell injury. Malignant transformation needs several genetic changes, which accumulate over a long latent period, typically decades.",
          advanced: "Long, thin amphibole fibres are the most biopersistent and most strongly linked to mesothelioma. Loss of tumour suppressor genes such as BAP1 and CDKN2A is common in mesothelioma, and inherited BAP1 variants increase susceptibility. Why only some exposed people develop it remains incompletely understood.",
        },
        discriminate: "Fibre burden in lung tissue and molecular profiling of tumours compared with exposure histories help separate dose, fibre type and genetic susceptibility.",
        limits: "Exposure histories are recalled decades later and are often incomplete.",
        claims: ["RSP-PEP-010"],
      },
    ],
  },
  sources: [S.btsPleural2023, S.ukGuidance, S.textbook],
  claims: [
    { id: "RSP-PEP-010", text: "Pleural fluid formation and lymphatic drainage; hydrostatic, oncotic, inflammatory and malignant mechanisms; hepatic hydrothorax; symptoms and signs of effusion and its causes; Light's criteria and pleural fluid characteristics; complicated parapneumonic effusion, empyema and trapped lung; limited sensitivity of cytology; asbestos, latency and mesothelioma biology. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RSP-PEP-001", text: "BTS 2023 (undiagnosed unilateral effusion): always use image guidance for thoracentesis; send 25 to 50 mL for cytology when malignancy is suspected, and fluid in plain and blood culture bottles when infection is possible; cytology is the first test for suspected secondary pleural malignancy, and a negative result should prompt further investigation; pleural fluid biomarkers should not be used to diagnose secondary malignancy; serum NT-proBNP can support heart failure as the cause; tissue culture is preferred for suspected tuberculous effusion; pleural biopsy is image-guided or thoracoscopic, never blind; a negative CT does not exclude malignancy. Malignant effusion: definitive intervention should not wait for systemic anticancer therapy; offer a choice of indwelling pleural catheter or talc pleurodesis first line if the lung is expandable, rather than repeated aspiration.", source: "bts-pleural-2023", locator: "Summary of recommendations and good practice points: investigation of the undiagnosed unilateral pleural effusion; pleural malignancy", review: "unreviewed" },
    { id: "RSP-PEP-002", text: "BTS 2023 (pleural infection): if diagnostic aspiration is not frank pus, measure pH immediately; pH 7.2 or below means high risk of complicated parapneumonic effusion or infection and an intercostal drain should be inserted if safe; pH above 7.2 and below 7.4 is intermediate, so measure LDH and consider a drain if above 900 IU/L with supporting features; pH 7.4 or above needs no immediate drain; if pH is unavailable, glucose below 3.3 mmol/L suggests infection. Do not contaminate the pH sample with local anaesthetic or heparin. Use a small-bore drain (14 F or smaller). Consider intrapleural tissue plasminogen activator with DNase (10 mg and 5 mg twice daily for 3 days) for a residual collection after drainage; not either agent alone and not streptokinase. VATS is preferred over thoracotomy when surgery is needed; RAPID score can stratify risk.", source: "bts-pleural-2023", locator: "Summary of recommendations and good practice points: pleural infection", review: "unreviewed" },
    { id: "RSP-PEP-020", text: "Blood tests and natriuretic peptide use; bilateral effusions in heart failure; drainage volume limits; treating the cause. Not yet checked against NICE or other UK guidance. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
