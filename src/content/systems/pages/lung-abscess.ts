import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lung abscess in adults. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const lungAbscess: TopicPage = {
  slug: "lung-abscess",
  vignette: {
    text:
      "A 49-year-old man who is dependent on alcohol and has several decayed teeth has felt unwell for three weeks, with fevers, drenching night sweats and a cough. For the past few days he has been bringing up large amounts of foul-tasting, foul-smelling sputum, sometimes streaked with blood, and he has lost weight. He recalls waking on the floor after a heavy drinking session a month ago. His temperature is 38.4 °C and his breath is offensive. There are crackles in the right mid zone. A chest X-ray shows a thick-walled cavity containing an air-fluid level in the right lung.",
    question: "How did a cavity full of pus form in his lung, and why on the right?",
    reveal:
      "A lung abscess. While he was unconscious he inhaled secretions from a mouth heavy with bacteria; the right main bronchus is the more direct path. The resulting infection, typically a mix including anaerobes, destroyed a patch of lung, which liquefied into pus. When the abscess broke into a bronchus he began coughing up foul sputum, and air entered to give the fluid level. Treatment is a prolonged course of antibiotics covering anaerobes with postural drainage; most abscesses heal without surgery. A cavity in a smoker must also be checked for cancer.",
  },
  summary: {
    beginner:
      "A lung abscess is a pocket of pus inside the lung. It most often forms after someone breathes in saliva or vomit full of mouth bacteria while drowsy or unconscious, for example after heavy drinking or a seizure. Over weeks the person has fevers, sweats, weight loss and a cough that brings up foul-smelling phlegm. A long course of antibiotics cures most people; a few need the pus drained.",
    student:
      "A lung abscess is a localised area of suppurative necrosis of lung parenchyma forming a pus-filled cavity. Most follow aspiration of oropharyngeal flora (risk factors: alcohol excess, seizures, reduced consciousness, impaired swallowing, poor dentition) and are polymicrobial with anaerobes. Other causes: necrotising pneumonia (Staphylococcus aureus, Klebsiella pneumoniae), bronchial obstruction by tumour or foreign body, septic emboli (right-sided endocarditis in people who inject drugs) and spread from below the diaphragm. Presentation is often subacute: swinging fever, night sweats, weight loss, cough with copious foul sputum, sometimes haemoptysis or clubbing. Chest X-ray shows a cavity with an air-fluid level; CT defines it and looks for obstruction or empyema. Management: prolonged antibiotics with anaerobic cover (weeks), postural drainage and physiotherapy; bronchoscopy if obstruction is suspected or there is no response; percutaneous drainage or surgical resection for failures.",
    advanced:
      "Anaerobes are hard to culture from expectorated sputum, so the organism is often inferred rather than proven, and the traditional emphasis on anaerobes is being revised as series report more aerobic and mixed infections, especially in immunocompromised people. A cavity has a wide differential: cavitating squamous cell carcinoma, tuberculosis, granulomatosis with polyangiitis, fungal infection and infected bullae can all look alike, and a tumour and an abscess can coexist when a cancer obstructs a bronchus.",
  },
  normal: {
    beginner: "The voice box closes when we swallow, and coughing clears anything that slips past. Small amounts of saliva that reach the lungs during sleep are dealt with by defender cells.",
    student:
      "The lower airways are protected by glottic closure, the cough reflex, mucociliary clearance and alveolar macrophages. The mouth, particularly gingival crevices, carries a dense flora rich in anaerobes.",
    advanced: "Whether aspiration causes infection depends on volume, bacterial load and acidity of the aspirate and on host clearance; gravity determines which segments receive it.",
  },
  keyPoints: [
    "Weeks of fever, sweats and weight loss with foul sputum after an aspiration risk.",
    "Chest X-ray: cavity with an air-fluid level.",
    "Usually polymicrobial with anaerobes from the mouth.",
    "Prolonged antibiotics and postural drainage cure most.",
    "Always consider cancer, tuberculosis and septic emboli as causes of a cavity.",
    "No response to antibiotics: bronchoscopy, then drainage or surgery.",
  ],
  mechanism: [
    {
      id: "aspiration",
      kind: "trigger",
      label: "Aspiration of oropharyngeal secretions",
      why: {
        beginner: "When someone is deeply drowsy, or cannot swallow safely, saliva loaded with mouth bacteria runs down into the lungs.",
        student: "Reduced consciousness (alcohol, seizure, anaesthesia, overdose, stroke) or dysphagia impairs airway protection; periodontal disease increases the anaerobic load. Less often the trigger is bronchial obstruction, necrotising pneumonia or septic embolism.",
      },
      claims: ["RESP-LA-010"],
    },
    {
      id: "pneumonitis",
      kind: "process",
      label: "Pneumonitis in a dependent lung segment",
      from: [{ id: "aspiration", verb: "seeds", type: "causes" }],
      predict: "The person was lying on his back when he aspirated. Which parts of the lungs will the material run into?",
      why: {
        beginner: "The inhaled material settles in whichever part of the lung is lowest at the time, more often on the right, and infection starts there.",
        student: "The right main bronchus is wider and more vertical. Lying supine, the posterior segments of the upper lobes and apical segments of the lower lobes are dependent; upright, the basal segments.",
      },
      claims: ["RESP-LA-010"],
    },
    {
      id: "necrosis",
      kind: "process",
      label: "Tissue necrosis and liquefaction",
      from: [{ id: "pneumonitis", verb: "over one to two weeks progresses to", type: "causes" }],
      why: {
        beginner: "The bacteria and the body's own white cells destroy a patch of lung, which turns to pus walled in by inflamed tissue.",
        student: "Mixed anaerobic and aerobic infection with bacterial toxins, neutrophil enzymes and local ischaemia causes liquefactive necrosis; granulation tissue and later fibrosis form the wall.",
      },
      claims: ["RESP-LA-010"],
    },
    {
      id: "cavity",
      kind: "process",
      label: "Abscess ruptures into a bronchus, forming a cavity",
      from: [{ id: "necrosis", verb: "erodes into an airway:", type: "causes" }],
      why: {
        beginner: "The pus breaks through into a breathing tube. Some is coughed out and air gets in, leaving a hollow partly filled with fluid.",
        student: "Communication with a bronchus partly drains the abscess and admits air, creating the air-fluid level; it also allows spread of pus to other segments.",
      },
      claims: ["RESP-LA-010"],
    },
    {
      id: "sputum",
      kind: "symptom",
      label: "Copious foul sputum and haemoptysis",
      from: [{ id: "cavity", verb: "drains as", type: "causes" }],
      why: {
        beginner: "Pus from the cavity is coughed up. It smells and tastes foul because of the kind of bacteria involved, and may contain blood.",
        student: "Putrid sputum reflects anaerobic metabolism; erosion of vessels in the cavity wall causes haemoptysis.",
      },
      claims: ["RESP-LA-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Swinging fever, night sweats and weight loss",
      from: [{ id: "necrosis", verb: "sustains inflammation, felt as", type: "causes" }],
      why: {
        beginner: "A walled-off pocket of infection keeps the body's alarm system switched on for weeks.",
        student: "Persistent cytokine release from an undrained collection causes fever, sweats, anorexia, weight loss and anaemia of chronic disease; clubbing may develop.",
      },
      claims: ["RESP-LA-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Cavity with air-fluid level; raised inflammatory markers",
      from: [{ id: "cavity", verb: "is shown on imaging as", type: "reveals" }],
      why: {
        beginner: "On an upright X-ray the pus settles and air sits above it, giving a flat line inside a ring.",
        student: "A thick-walled cavity with a horizontal air-fluid level in a dependent segment. Neutrophilia, raised C-reactive protein (CRP) and often normocytic anaemia and low albumin.",
      },
      claims: ["RESP-LA-010"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Empyema, bronchopleural fistula or massive haemoptysis",
      from: [{ id: "cavity", verb: "can extend, causing", type: "risk" }],
      why: {
        beginner: "The abscess can burst into the space around the lung, or erode a larger blood vessel.",
        student: "Rupture into the pleura causes empyema or pyopneumothorax; erosion of a bronchial or pulmonary vessel causes major bleeding; spill of pus can infect the other lung.",
      },
      claims: ["RESP-LA-010"],
    },
    {
      id: "chronic",
      kind: "complication",
      label: "Chronic abscess and metastatic infection",
      from: [{ id: "necrosis", verb: "if not cleared leads to", type: "risk" }],
      why: {
        beginner: "An abscess that does not heal can persist for months, and germs can travel in the blood to other organs.",
        student: "Failure to resolve, with a fibrotic cavity and localised bronchiectasis; haematogenous spread can cause brain abscess.",
      },
      claims: ["RESP-LA-010"],
    },
  ],
  mindMap: [
    { label: "Aspiration risks", items: ["Alcohol excess", "Seizures", "Overdose or anaesthesia", "Stroke and swallowing disorders", "Poor dentition"] },
    { label: "Other causes", items: ["Necrotising pneumonia", "Bronchial obstruction by tumour or foreign body", "Septic emboli from right-sided endocarditis", "Spread from subphrenic or liver abscess"] },
    { label: "Organisms", items: ["Oral anaerobes", "Streptococcus anginosus group", "Staphylococcus aureus", "Klebsiella pneumoniae"] },
    { label: "Cavity look-alikes", items: ["Cavitating lung cancer", "Tuberculosis", "Granulomatosis with polyangiitis", "Fungal infection", "Infected bulla"] },
    { label: "Treatment", items: ["Prolonged antibiotics", "Postural drainage and physiotherapy", "Bronchoscopy", "Percutaneous drainage", "Surgical resection"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cough with large amounts of foul-smelling sputum", node: "sputum", presents: ["cough"] },
      { text: "Fever and night sweats over weeks", node: "systemic", presents: ["fever", "night-sweats"] },
      { text: "Weight loss, anorexia and tiredness", node: "systemic", presents: ["weight-loss", "fatigue"] },
      { text: "Haemoptysis", node: "sputum", presents: ["haemoptysis"] },
      { text: "Pleuritic chest pain", node: "spread", presents: ["pain-on-inspiration"] },
      { text: "History of alcohol excess, seizure, loss of consciousness or swallowing difficulty", node: "aspiration" },
    ],
    signs: [
      { text: "Fever and offensive breath; poor dentition", node: "aspiration" },
      { text: "Localised crackles, dullness or bronchial breathing", node: "pneumonitis" },
      { text: "Finger clubbing in chronic cases", node: "systemic", presents: ["nail-abnormalities"] },
      { text: "Stony dullness if empyema has developed", node: "spread", presents: ["pleural-effusion-presentation"] },
      { text: "Needle marks or a new murmur suggest septic emboli from endocarditis", node: "aspiration", presents: ["heart-murmurs"] },
    ],
    labs: [
      { text: "Neutrophilia and raised CRP; normocytic anaemia and low albumin in prolonged illness", node: "xray" },
      { text: "Chest X-ray: thick-walled cavity with an air-fluid level", node: "xray" },
      { text: "Sputum culture often shows mixed flora; anaerobes are difficult to grow", node: "necrosis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Chest X-ray",
        shows: {
          beginner: "Shows a ring-shaped shadow with a flat fluid line inside.",
          student: "A cavity with an air-fluid level, usually in a dependent segment; multiple cavities suggest septic emboli.",
        },
        node: "xray",
        claims: ["RESP-LA-020"],
      },
      { test: "Full blood count, CRP, renal and liver function, albumin, blood cultures", shows: "Degree of inflammation, sepsis and nutritional state.", node: "xray", claims: ["RESP-LA-020"] },
      { test: "Sputum for microscopy and culture, including tests for tuberculosis", shows: "Aerobic organisms and mycobacteria; a negative culture does not exclude anaerobic infection.", node: "necrosis", claims: ["RESP-LA-020"] },
    ],
    confirmatory: [
      { test: "Contrast-enhanced CT of the chest", shows: "Confirms a parenchymal cavity, separates abscess from empyema, and looks for an obstructing tumour or foreign body.", node: "cavity", claims: ["RESP-LA-020"] },
    ],
    definitive: [
      { test: "Bronchoscopy when obstruction or malignancy is suspected, the presentation is atypical or there is no response to treatment", shows: "An endobronchial lesion, with samples for microbiology and cytology.", node: "cavity", claims: ["RESP-LA-020"] },
      { test: "Echocardiography if septic emboli are suspected", shows: "Vegetations of right-sided endocarditis.", node: "aspiration", claims: ["RESP-LA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for sepsis and respiratory compromise; give oxygen and intravenous fluids as needed and take blood cultures", claims: ["RESP-LA-020"] },
      { action: "Major haemoptysis: resuscitate, protect the airway and seek urgent specialist help", claims: ["RESP-LA-020"] },
    ],
    firstLine: [
      { action: "Empirical antibiotics by local policy with anaerobic and aerobic cover, such as a beta-lactam with a beta-lactamase inhibitor, intravenous at first and then oral", claims: ["RESP-LA-020"] },
      { action: "Continue antibiotics for several weeks, until the patient is well and the chest X-ray shows the cavity has resolved or is small and stable", claims: ["RESP-LA-020"] },
      { action: "Postural drainage and chest physiotherapy; nutritional support; address alcohol use, dental disease and swallowing safety", claims: ["RESP-LA-020"] },
    ],
    definitive: [
      { action: "No clinical improvement after one to two weeks: review the diagnosis and cultures, repeat imaging and arrange bronchoscopy", claims: ["RESP-LA-020"] },
      { action: "Image-guided percutaneous drainage for an abscess that fails to respond to antibiotics", claims: ["RESP-LA-020"] },
    ],
    escalation: [
      { action: "Surgical resection for failure of medical treatment, very large abscess, major haemoptysis, suspected cancer or complications such as bronchopleural fistula", claims: ["RESP-LA-020"] },
      { action: "Chest drain and management as empyema if the abscess has ruptured into the pleural space", claims: ["RESP-LA-020"] },
      { action: "Follow-up imaging to confirm resolution; a persisting cavity or mass needs investigation for cancer", claims: ["RESP-LA-020"] },
    ],
  },
  reasoning: [
    { answer: "Glottic closure, cough and alveolar macrophages protect the lungs from the bacteria of the mouth." },
    { answer: "A large or heavily contaminated aspirate, or another seeding event, infects a segment of lung that the host cannot clear." },
    { answer: "Necrosis liquefies into pus; the abscess drains into a bronchus leaving a cavity, and may spread to pleura, vessels or blood." },
    { answer: "Weeks of fever, sweats, weight loss and foul purulent sputum in someone with an aspiration risk, with a cavity on X-ray." },
    { answer: "Cavitating lung cancer, tuberculosis, empyema with a fistula, granulomatosis with polyangiitis, fungal infection, septic emboli." },
    { answer: "Sepsis, large haemoptysis, rupture into the pleura, or failure to improve on antibiotics." },
    { answer: "Long antibiotic treatment that covers anaerobes, drainage by posture and cough, and correction of the cause." },
    { answer: "Suspected obstruction or cancer, multiple cavities, immunosuppression or no response by two weeks prompts bronchoscopy or drainage." },
  ],
  twist: {
    change: "A 27-year-old who injects drugs has fever and several small cavities in both lungs. He has a pansystolic murmur at the lower left sternal edge.",
    consequence: "Multiple bilateral cavities suggest septic emboli rather than aspiration. Tricuspid valve endocarditis, commonly due to Staphylococcus aureus, is likely: take repeated blood cultures, arrange echocardiography and treat as infective endocarditis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why lung abscesses after aspiration are most often found in the right lung, and in the posterior segment of the upper lobe or the apical segment of the lower lobe.",
      prompt: "Think about bronchial anatomy and the position of the patient.",
      keyPoints: ["Aspiration occurs when consciousness is reduced", "Right main bronchus is wider and more vertical", "Material follows gravity", "Supine: posterior upper lobe and apical lower lobe segments are dependent", "Upright: basal segments"],
      model: "Aspirated material follows the straightest airway and then gravity. The right main bronchus is wider and more in line with the trachea. Most aspiration happens lying down, when the posterior segment of the upper lobe and the apical segment of the lower lobe are lowest, so infection and later abscess form there. Aspiration while upright reaches the basal segments.",
      rule: "Aspirate goes right and goes down.",
    },
    q2: {
      kind: "recognition",
      stem: "A 55-year-old with epilepsy and poor dentition has three weeks of fever, weight loss and a cough productive of putrid sputum. Chest X-ray shows a thick-walled cavity with an air-fluid level in the right lower lobe apical segment.",
      prompt: "What is the diagnosis and what organisms are likely?",
      keyPoints: ["Aspiration risk from seizures", "Subacute course", "Putrid sputum", "Cavity with air-fluid level in a dependent segment", "Mixed oral anaerobes"],
      model: "Lung abscess following aspiration, probably a mixed infection with oral anaerobes and streptococci.",
      answerLabel: "Lung abscess",
      rule: "Foul sputum plus fluid level: abscess.",
    },
    q3: {
      kind: "management",
      stem: "A 50-year-old man with alcohol dependence has a 4 cm lung abscess. He is febrile and haemodynamically stable.",
      lead: "Which is the most appropriate initial management?",
      options: [
        { text: "Prolonged antibiotics with anaerobic cover and postural drainage", why: "Correct. Most abscesses resolve with medical treatment." },
        { text: "Immediate surgical lobectomy", why: "Surgery is for failure of medical treatment or complications.", errorType: "sequencing" },
        { text: "A five-day course of oral amoxicillin", why: "Too short, and misses beta-lactamase-producing anaerobes.", errorType: "threshold" },
        { text: "Insertion of a chest drain into the pleural space", why: "The collection is in the lung, not the pleura.", errorType: "discrimination" },
        { text: "Oral prednisolone", why: "Would impair clearance of infection.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The abscess usually drains through the bronchus; antibiotics for weeks with physiotherapy are curative in most.",
      rule: "Long antibiotics first; drain or operate only if they fail.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 68-year-old smoker has haemoptysis and weight loss. Chest X-ray shows a cavity with a thick, irregular wall. He has no fever, the sputum is not foul and he has no risk factors for aspiration.",
      lead: "Which diagnosis must be excluded first?",
      options: [
        { text: "Cavitating squamous cell lung cancer", why: "Correct. A thick irregular wall without sepsis in a smoker suggests tumour necrosis." },
        { text: "Anaerobic lung abscess", why: "Expect fever, foul sputum and an aspiration risk.", errorType: "discrimination" },
        { text: "Simple pneumonia", why: "Does not explain a cavity.", errorType: "reading" },
        { text: "Pulmonary embolism", why: "Infarcts rarely cavitate and the picture does not fit.", errorType: "knowledge" },
        { text: "Bronchiectasis", why: "Gives chronic daily sputum and dilated airways, not a single thick-walled cavity.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "A cavity is not always an abscess. CT and bronchoscopy are needed when cancer is possible.",
      rule: "Cavity in a smoker: think cancer.",
      safetyCritical: true,
    },
    q5: {
      kind: "investigation",
      stem: "A woman treated for lung abscess with appropriate antibiotics for two weeks still has fevers, and repeat imaging shows the cavity is unchanged.",
      lead: "Which is the most appropriate next investigation?",
      options: [
        { text: "Bronchoscopy", why: "Correct. Looks for obstruction by tumour or foreign body and obtains samples." },
        { text: "Repeat chest X-ray in six weeks", why: "Delays action in a patient who is not responding.", errorType: "sequencing" },
        { text: "Spirometry", why: "Does not address the cause of treatment failure.", errorType: "application" },
        { text: "Ventilation-perfusion scan", why: "Not a test for a non-resolving cavity.", errorType: "knowledge" },
        { text: "Serum immunoglobulin E", why: "Not relevant to this presentation.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Failure to respond raises the possibility of obstruction, an unusual organism or a non-infective cause.",
      rule: "Not resolving: look down the bronchus.",
    },
  },
  levels: {
    "Aspiration of oropharyngeal secretions": { beginner: "Mouth contents are breathed into the lung" },
    "Pneumonitis in a dependent lung segment": { beginner: "Infection starts in the lowest part of the lung" },
    "Tissue necrosis and liquefaction": { beginner: "A patch of lung dies and turns to pus" },
    "Abscess ruptures into a bronchus, forming a cavity": { beginner: "The pus breaks into a breathing tube, leaving a hollow" },
    "Copious foul sputum and haemoptysis": { beginner: "Foul-smelling phlegm, sometimes with blood" },
    "Swinging fever, night sweats and weight loss": { beginner: "Weeks of fever, sweats and weight loss" },
    "Cavity with air-fluid level; raised inflammatory markers": { beginner: "X-ray shows a hollow with a fluid line" },
    "Empyema, bronchopleural fistula or massive haemoptysis": { beginner: "It can burst outwards or bleed" },
    "Chronic abscess and metastatic infection": { beginner: "It can persist or spread through the blood" },
  },
  enquiry: {
    opening: "Aspiration is common, in hospital and out of it, but lung abscess is uncommon.",
    questions: [
      {
        question: "Why do only some people who aspirate go on to form an abscess?",
        status: "emerging",
        answer: {
          beginner: "It seems to depend on how much is breathed in, how many bacteria it carries, and how well the person's lungs can clear it. Bad teeth and repeated episodes tip the balance.",
          student: "Proposed determinants are the size and bacterial load of the aspirate (higher with periodontal disease), repeated events, impaired cough and ciliary clearance, and host factors such as alcohol-related immune dysfunction and malnutrition. People without teeth rarely develop anaerobic abscesses, which supports the role of gingival flora.",
          advanced: "The relative importance of organism factors, such as synergy between anaerobes and streptococci and tissue-destroying enzymes, against host factors has not been separated in human studies, and prevention through dental care is plausible but not proven.",
        },
        discriminate: "Following people after witnessed aspiration and comparing dental status, aspirate volume and immune function between those who do and do not develop abscess would rank the factors.",
        limits: "Aspiration is usually unwitnessed, so its timing and size are rarely known.",
        claims: ["RESP-LA-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-LA-010", text: "Airway protection and oral flora, aspiration and other causes of lung abscess, gravity-dependent segmental distribution, necrosis, cavitation and bronchial communication, usual organisms, clinical features, radiological appearance, complications, differential diagnosis of a cavitating lesion including septic emboli, and factors thought to determine abscess formation after aspiration. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-LA-020", text: "Investigation with chest X-ray, bloods, blood and sputum cultures including tests for tuberculosis, contrast CT, bronchoscopy in selected patients and echocardiography for suspected septic emboli; sepsis assessment; empirical antibiotics with anaerobic cover continued for several weeks until clinical and radiological resolution; postural drainage, physiotherapy and nutrition; review and bronchoscopy if no improvement by one to two weeks; percutaneous drainage or surgical resection for failures and complications; follow-up imaging to exclude cancer. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
