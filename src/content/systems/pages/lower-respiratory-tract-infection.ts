import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lower respiratory tract infection in adults: the umbrella over acute bronchitis and pneumonia, and how to tell
 * them apart and judge severity. Teaching draft, not clinically reviewed. Written from general UK teaching;
 * severity scores, antibiotic choices and follow-up are not yet checked against NICE. Pneumonia and acute
 * bronchitis each have their own page.
 */
export const lowerRespiratoryTractInfection: TopicPage = {
  slug: "lower-respiratory-tract-infection",
  vignette: {
    text:
      "A 72-year-old woman with type 2 diabetes has had four days of cough with rusty sputum, fever and shivering, and pain on the right side of her chest when she breathes in. Her daughter says she has been muddled since this morning. Her temperature is 38.9 °C, pulse 112 per minute, respiratory rate 32 per minute, blood pressure 96/58 mmHg and oxygen saturation 90% on air. There are coarse crackles and bronchial breathing at the right base. Her urea is 9.4 mmol/L.",
    question: "Is this an infection of the airways or of the lung itself, and how sick is she?",
    reveal:
      "A lower respiratory tract infection that has reached the alveoli: community-acquired pneumonia. Focal signs (bronchial breathing, crackles) and abnormal observations separate it from acute bronchitis. She scores on every item of the CURB-65 score (confusion, urea above 7 mmol/L, respiratory rate of 30 or more, low blood pressure, age 65 or over), which marks high-severity pneumonia. She needs hospital admission, oxygen, a chest X-ray, cultures, and prompt intravenous antibiotics with assessment for sepsis.",
  },
  summary: {
    beginner:
      "A lower respiratory tract infection is an infection below the voice box. If it stays in the breathing tubes it is bronchitis: a nasty cough that usually gets better without antibiotics. If it reaches the air sacs it is pneumonia: the person is feverish, breathless and unwell, and needs antibiotics. The examination and observations tell the two apart, and simple scores show who can be treated at home and who needs hospital.",
    student:
      "Lower respiratory tract infection (LRTI) covers acute bronchitis, pneumonia and infective exacerbations of chronic lung disease. The key decisions are: is this pneumonia (focal chest signs, abnormal observations, consolidation on chest X-ray) and how severe is it? Community-acquired pneumonia (CAP) is most often due to Streptococcus pneumoniae; Haemophilus influenzae, atypical organisms (Mycoplasma pneumoniae, Legionella pneumophila, Chlamydophila pneumoniae) and viruses also cause it. Hospital-acquired pneumonia (HAP) develops 48 hours or more after admission and involves a wider range of organisms. Severity is judged clinically, supported by CRB-65 in the community and CURB-65 in hospital: Confusion, Urea above 7 mmol/L, Respiratory rate 30 or more, Blood pressure below 90 systolic or 60 or less diastolic, age 65 or over. Acute bronchitis in a well adult needs no antibiotic; pneumonia needs antibiotics started promptly, with choice and route set by severity, plus oxygen, fluids and thromboprophylaxis in hospital.",
    advanced:
      "The clinical split between bronchitis and pneumonia is imperfect: signs are insensitive in older people, who may present with confusion or falls and no fever, and the chest X-ray can lag behind the illness. Severity scores predict mortality rather than the need for organ support, so a young person with a low score can still be critically hypoxic. No organism is identified in a large proportion of cases, so 'typical' and 'atypical' labels cannot be assigned reliably from clinical features.",
  },
  normal: {
    beginner: "The nose, the mucus lining of the breathing tubes, the cough reflex and defender cells in the air sacs keep the lungs almost free of germs.",
    student:
      "Lower airway defences are the glottis and cough reflex, mucociliary clearance, secretory immunoglobulin A, alveolar macrophages and recruited neutrophils. Small amounts of oropharyngeal secretions are aspirated during sleep in healthy people and are cleared.",
    advanced: "Infection follows when the inoculum is large, the organism is virulent or defences are impaired by smoking, viral infection, alcohol, reduced consciousness, age or immunosuppression.",
  },
  keyPoints: [
    "First question: airways only (bronchitis) or alveoli (pneumonia)?",
    "Focal chest signs or abnormal observations point to pneumonia.",
    "CURB-65: Confusion, Urea above 7 mmol/L, Respiratory rate 30 or more, low Blood pressure, age 65 or over.",
    "Pneumonia: start antibiotics promptly, matched to severity.",
    "Screen for sepsis in anyone acutely unwell with infection.",
    "Arrange a follow-up chest X-ray after pneumonia in smokers and older adults, or if symptoms persist.",
  ],
  mechanism: [
    {
      id: "organism",
      kind: "trigger",
      label: "Organism reaches the lower airways",
      why: {
        beginner: "Germs are breathed in on droplets, or slip down from the throat, especially during sleep or when swallowing is unsafe.",
        student: "Inhalation of droplets or microaspiration of oropharyngeal flora. Viruses and Streptococcus pneumoniae predominate; smoking, age, chronic lung disease, alcohol, immunosuppression and a preceding viral illness increase risk.",
      },
      claims: ["RESP-LRTI-010"],
    },
    {
      id: "airway",
      kind: "process",
      label: "Airway infection and inflammation",
      from: [{ id: "organism", verb: "overcomes clearance, causing", type: "causes" }],
      why: {
        beginner: "The lining of the breathing tubes becomes infected, swollen and full of mucus. If it stops here, this is bronchitis.",
        student: "Tracheobronchial epithelial infection gives mucosal oedema and mucus hypersecretion: acute bronchitis, or an infective exacerbation in people with chronic airway disease.",
      },
      claims: ["RESP-LRTI-010"],
    },
    {
      id: "cough",
      kind: "symptom",
      label: "Cough, sputum and fever",
      from: [{ id: "airway", verb: "produces", type: "causes" }],
      why: {
        beginner: "Mucus and irritation set off the cough; the body's reaction to infection causes fever and aches.",
        student: "Irritant receptor stimulation causes cough; cytokines cause fever and malaise. These symptoms are common to bronchitis and pneumonia and do not separate them.",
      },
      claims: ["RESP-LRTI-010"],
    },
    {
      id: "consolidation",
      kind: "process",
      label: "Alveoli fill with exudate (consolidation)",
      from: [{ id: "airway", verb: "if infection reaches the alveoli leads to", type: "causes" }],
      predict: "Blood still flows through the capillaries of alveoli that are now full of fluid. What happens to the oxygen in that blood?",
      why: {
        beginner: "When germs reach the air sacs, the sacs fill with fluid and white cells and that part of the lung goes solid. This is pneumonia.",
        student: "Alveolar macrophages recruit neutrophils; capillary leak fills alveoli with fibrin-rich exudate. Perfused but unventilated alveoli act as a shunt.",
      },
      claims: ["RESP-LRTI-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Focal crackles, bronchial breathing, tachypnoea",
      from: [{ id: "consolidation", verb: "is detected as", type: "reveals" }],
      why: {
        beginner: "Solid lung carries sound differently, so the doctor hears harsh breathing and crackles over one area, and the person breathes fast.",
        student: "Consolidated lung transmits sound: bronchial breathing, increased vocal resonance, dull percussion and coarse crackles. Tachypnoea and hypoxaemia reflect shunt.",
      },
      claims: ["RESP-LRTI-010"],
    },
    {
      id: "pleurisy",
      kind: "symptom",
      label: "Pleuritic chest pain and breathlessness",
      from: [{ id: "consolidation", verb: "inflames the pleura and impairs gas exchange, felt as", type: "causes" }],
      why: {
        beginner: "The infected lung rubs on its sensitive lining, so breathing in hurts, and less oxygen gets into the blood.",
        student: "Inflammation reaching the parietal pleura causes sharp pain on inspiration; shunt and reduced compliance cause breathlessness.",
      },
      claims: ["RESP-LRTI-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Consolidation on chest X-ray; raised CRP and urea",
      from: [{ id: "consolidation", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "An X-ray shows a white patch where the lung is solid. Blood tests show inflammation and how much the body is struggling.",
        student: "New shadowing on chest X-ray confirms pneumonia. C-reactive protein (CRP) and white cell count rise; raised urea reflects dehydration and severity and contributes to CURB-65.",
      },
      claims: ["RESP-LRTI-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis and respiratory failure",
      from: [{ id: "consolidation", verb: "when extensive or bacteraemic causes", type: "risk" }],
      why: {
        beginner: "A severe infection can overwhelm the body: blood pressure falls, the person becomes confused and oxygen levels drop dangerously.",
        student: "Bacteraemia and a dysregulated host response cause hypotension, confusion and organ dysfunction; extensive consolidation causes type 1 respiratory failure.",
      },
      claims: ["RESP-LRTI-010"],
    },
    {
      id: "pleural",
      kind: "complication",
      label: "Parapneumonic effusion, empyema or lung abscess",
      from: [{ id: "consolidation", verb: "can spread or cavitate, causing", type: "risk" }],
      why: {
        beginner: "Fluid or pus can collect around the lung, or a pocket of pus can form inside it. Suspect this when someone is not getting better.",
        student: "Pleural inflammation causes an exudative effusion that may become infected; necrosis produces an abscess. Persistent fever or a CRP that fails to fall should prompt repeat imaging.",
      },
      claims: ["RESP-LRTI-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Acute bronchitis", "Community-acquired pneumonia", "Hospital-acquired pneumonia", "Aspiration pneumonia", "Infective exacerbation of COPD or bronchiectasis"] },
    { label: "Organisms", items: ["Respiratory viruses", "Streptococcus pneumoniae", "Haemophilus influenzae", "Mycoplasma pneumoniae", "Legionella pneumophila", "Staphylococcus aureus after influenza"] },
    { label: "Severity", items: ["Confusion", "Urea above 7 mmol/L", "Respiratory rate 30 or more", "Systolic below 90 or diastolic 60 or less", "Age 65 or over"] },
    { label: "Tests in hospital", items: ["Chest X-ray", "Full blood count, urea, CRP", "Oxygen saturation and blood gas", "Blood and sputum cultures", "Urinary antigens", "Viral tests"] },
    { label: "Treatment", items: ["Self-care for bronchitis", "Antibiotics by severity", "Oxygen", "Fluids", "Thromboprophylaxis", "Follow-up X-ray"] },
    { label: "Complications", items: ["Sepsis", "Respiratory failure", "Parapneumonic effusion and empyema", "Lung abscess", "Atrial fibrillation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cough, with or without sputum", node: "cough", presents: ["cough"] },
      { text: "Fever, sweats and shivering", node: "cough", presents: ["fever"] },
      { text: "Breathlessness", node: "pleurisy", presents: ["breathlessness"] },
      { text: "Pleuritic chest pain", node: "pleurisy", presents: ["pain-on-inspiration", "chest-pain"] },
      { text: "In older people: new confusion, falls or reduced mobility with few chest symptoms", node: "sepsis", presents: ["confusion-acute-and-chronic", "falls"] },
    ],
    signs: [
      { text: "Bronchitis: normal observations, clear chest or scattered wheeze", node: "airway", presents: ["wheeze"] },
      { text: "Pneumonia: focal coarse crackles, bronchial breathing, dull percussion", node: "signs" },
      { text: "Tachypnoea, tachycardia and low oxygen saturation", node: "signs", presents: ["deteriorating-patient"] },
      { text: "Hypotension or new confusion", node: "sepsis", presents: ["low-blood-pressure"] },
    ],
    labs: [
      { text: "Chest X-ray: new consolidation in pneumonia; clear in bronchitis", node: "tests" },
      { text: "Raised white cell count and CRP; urea above 7 mmol/L marks severity", node: "tests" },
      { text: "Low sodium and abnormal liver tests raise suspicion of Legionella", node: "organism" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment with full observations and oxygen saturation",
        shows: {
          beginner: "Shows whether this is a simple chest cold or a lung infection, and how unwell the person is.",
          student: "Separates bronchitis from probable pneumonia and identifies sepsis. In the community, CRB-65 (CURB-65 without urea) supports the decision on where to treat.",
        },
        node: "signs",
        claims: ["RESP-LRTI-020"],
      },
      { test: "Point-of-care CRP in primary care when it is unclear whether to prescribe an antibiotic", shows: "A low value makes pneumonia less likely and supports withholding antibiotics.", node: "tests", claims: ["RESP-LRTI-020"] },
    ],
    confirmatory: [
      { test: "Chest X-ray for everyone with suspected pneumonia who is assessed in hospital", shows: "Confirms consolidation and shows effusion, multilobar disease or an alternative diagnosis.", node: "tests", claims: ["RESP-LRTI-001"] },
      { test: "Full blood count, urea and electrolytes, liver function, CRP; arterial blood gas if hypoxic", shows: "Severity (urea for CURB-65), organ dysfunction and respiratory failure.", node: "tests", claims: ["RESP-LRTI-020"] },
    ],
    definitive: [
      { test: "Moderate or high severity: blood cultures and sputum culture, and consider pneumococcal and Legionella urinary antigen tests and viral testing", shows: "The organism, allowing antibiotics to be narrowed or changed.", node: "organism", claims: ["RESP-LRTI-001", "RESP-LRTI-020"] },
      { test: "Repeat chest X-ray and CRP if not improving after about three days", shows: "Effusion, empyema, abscess or a wrong diagnosis.", node: "pleural", claims: ["RESP-LRTI-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unwell patient: assess airway, breathing and circulation, screen for sepsis, give oxygen to reach target saturation and intravenous fluids if hypotensive or dehydrated", claims: ["RESP-LRTI-020"] },
      { action: "Suspected pneumonia: start antibiotics promptly after diagnosis, and within the hour if sepsis is suspected", claims: ["RESP-LRTI-001", "RESP-LRTI-020"] },
    ],
    firstLine: [
      { action: "Acute bronchitis in a well adult: no routine antibiotic; explain the expected course, advise self-care and safety-net", claims: ["RESP-LRTI-002"] },
      { action: "Low-severity community-acquired pneumonia: a short course of oral amoxicillin (a macrolide or doxycycline if allergic to penicillin), usually at home", claims: ["RESP-LRTI-001", "RESP-LRTI-020"] },
      { action: "Advise that fever should settle within about a week but cough and tiredness can last several weeks, and to seek review if not improving within three days", claims: ["RESP-LRTI-020"] },
    ],
    definitive: [
      { action: "Moderate severity: admit and give amoxicillin with a macrolide to cover atypical organisms", claims: ["RESP-LRTI-001", "RESP-LRTI-020"] },
      { action: "High severity: intravenous broad-spectrum beta-lactam such as co-amoxiclav with a macrolide, by local policy; review route and spectrum with culture results", claims: ["RESP-LRTI-001", "RESP-LRTI-020"] },
      { action: "Hospital-acquired or aspiration pneumonia: antibiotic choice by local policy, severity and risk of resistant organisms", claims: ["RESP-LRTI-020"] },
    ],
    escalation: [
      { action: "Worsening hypoxia, persistent hypotension or exhaustion: early critical care review", claims: ["RESP-LRTI-020"] },
      { action: "Hospital care includes venous thromboembolism prophylaxis, hydration, nutrition and early mobilisation", claims: ["RESP-LRTI-020"] },
      { action: "After pneumonia: follow-up chest X-ray at about six weeks for people with persisting symptoms or signs or at higher risk of lung cancer (smokers and those over 50); offer smoking cessation and vaccination", claims: ["RESP-LRTI-020"] },
    ],
  },
  reasoning: [
    { answer: "Cough, mucociliary clearance and alveolar macrophages keep the lower respiratory tract nearly sterile." },
    { answer: "An organism overcomes those defences and infects the airways, and sometimes the alveoli." },
    { answer: "Airway infection gives cough and sputum; alveolar infection gives consolidation, shunt, hypoxaemia and a systemic inflammatory response." },
    { answer: "Cough and fever in both; focal signs, breathlessness, pleuritic pain and abnormal observations in pneumonia." },
    { answer: "Pulmonary embolism, heart failure, exacerbation of asthma or COPD, lung cancer, tuberculosis, pulmonary vasculitis." },
    { answer: "Confusion, respiratory rate of 30 or more, hypotension, low oxygen saturation, multilobar change or signs of sepsis." },
    { answer: "Decide whether antibiotics are needed, match their spectrum and route to severity, and support oxygenation and circulation." },
    { answer: "Hospital onset, aspiration risk, immunosuppression, travel or failure to improve changes the likely organisms and the tests needed." },
  ],
  twist: {
    change: "A 45-year-old man returns from a hotel holiday abroad with a dry cough, high fever, diarrhoea and confusion. His sodium is 126 mmol/L and the chest X-ray shows consolidation.",
    consequence: "Think Legionella pneumonia. Send a urinary Legionella antigen test and make sure treatment covers atypical organisms; amoxicillin alone would not. Legionnaires' disease is notifiable.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with lobar pneumonia is hypoxaemic, and why bronchial breathing is heard over the affected lobe.",
      prompt: "What has replaced the air in the alveoli, and what are the airways doing?",
      keyPoints: ["Alveoli fill with inflammatory exudate", "Perfusion continues past unventilated alveoli: shunt", "Shunted blood lowers arterial oxygen", "Solid lung transmits airway sounds", "Bronchi remain patent"],
      model: "The alveoli of the affected lobe fill with exudate while blood continues to flow past them, so that blood returns to the left heart without picking up oxygen: a shunt. Solid, fluid-filled lung conducts the harsh sounds of airflow in the patent bronchi to the chest wall without the filtering normally provided by air-filled alveoli, so bronchial breathing is heard.",
      rule: "Consolidation: shunt inside, bronchial breathing outside.",
    },
    q2: {
      kind: "recognition",
      stem: "A 78-year-old man has cough, fever and new confusion. Respiratory rate 24 per minute, blood pressure 118/70 mmHg, urea 8.2 mmol/L. Chest X-ray shows left lower lobe consolidation.",
      prompt: "What is his CURB-65 score and what does it mean?",
      keyPoints: ["Confusion: 1", "Urea above 7 mmol/L: 1", "Respiratory rate below 30: 0", "Blood pressure normal: 0", "Age 65 or over: 1"],
      model: "CURB-65 is 3 (confusion, urea, age): high-severity community-acquired pneumonia needing hospital admission and urgent treatment.",
      answerLabel: "CURB-65 of 3: high severity",
      rule: "Three or more is high severity.",
    },
    q3: {
      kind: "management",
      stem: "A 38-year-old woman has three days of productive cough and fever. Temperature 38.2 °C, respiratory rate 18 per minute, blood pressure 124/76 mmHg, oxygen saturation 97%. She is alert, with crackles at the right base. She has no allergies.",
      lead: "Which is the most appropriate treatment?",
      options: [
        { text: "Oral amoxicillin at home", why: "Correct. Low-severity community-acquired pneumonia (CRB-65 of 0)." },
        { text: "No antibiotic; self-care only", why: "Focal signs with fever indicate pneumonia, not bronchitis.", errorType: "discrimination" },
        { text: "Admit for intravenous co-amoxiclav and clarithromycin", why: "This is the regimen for high-severity disease.", errorType: "threshold" },
        { text: "Oral ciprofloxacin", why: "Poor pneumococcal cover and not a first choice.", errorType: "knowledge" },
        { text: "Oral prednisolone", why: "No airway disease to treat.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Focal signs make pneumonia likely; a CRB-65 of 0 supports home treatment with a single oral antibiotic and clear safety-netting.",
      rule: "Low severity: amoxicillin at home.",
    },
    q4: {
      kind: "discrimination",
      stem: "Two adults each have a week of cough with green sputum. Which finding best identifies the one who has pneumonia rather than acute bronchitis?",
      lead: "Choose one.",
      options: [
        { text: "Respiratory rate of 28 per minute with focal crackles", why: "Correct. Abnormal observations and focal signs indicate alveolar involvement." },
        { text: "Green sputum", why: "Reflects neutrophils in either condition.", errorType: "discrimination" },
        { text: "Cough disturbing sleep", why: "Common to both.", errorType: "discrimination" },
        { text: "A sore throat at onset", why: "Suggests a viral upper airway start, as in bronchitis.", errorType: "reading" },
        { text: "Wheeze that clears on coughing", why: "A sign of airway secretions.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Symptoms overlap. Observations and focal signs, confirmed by chest X-ray when needed, make the distinction.",
      rule: "Signs and observations, not sputum, define pneumonia.",
    },
    q5: {
      kind: "investigation",
      stem: "A 66-year-old smoker treated for right upper lobe pneumonia feels well at the end of his antibiotic course.",
      lead: "Which follow-up is most appropriate?",
      options: [
        { text: "Chest X-ray at about six weeks", why: "Correct. Confirms resolution and looks for an underlying cancer in a higher-risk patient." },
        { text: "No follow-up, as he has recovered", why: "A tumour obstructing a bronchus can present as pneumonia.", errorType: "application" },
        { text: "Chest X-ray in one week", why: "Radiological clearing lags behind recovery; too early to interpret.", errorType: "threshold" },
        { text: "Repeat sputum culture", why: "Does not check for resolution or malignancy.", errorType: "knowledge" },
        { text: "Spirometry in one week", why: "Unreliable soon after infection and does not address the concern.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Consolidation that fails to clear, particularly in a smoker over 50, needs further investigation for lung cancer.",
      rule: "Smoker with pneumonia: prove the X-ray clears.",
    },
  },
  levels: {
    "Organism reaches the lower airways": { beginner: "Germs get down into the chest" },
    "Airway infection and inflammation": { beginner: "The breathing tubes become infected" },
    "Cough, sputum and fever": { beginner: "Cough, phlegm and a temperature" },
    "Alveoli fill with exudate (consolidation)": { beginner: "Air sacs fill with fluid: pneumonia" },
    "Focal crackles, bronchial breathing, tachypnoea": { beginner: "Crackles over one patch and fast breathing" },
    "Pleuritic chest pain and breathlessness": { beginner: "Pain on breathing in, and short of breath" },
    "Consolidation on chest X-ray; raised CRP and urea": { beginner: "A white patch on X-ray; abnormal bloods" },
    "Sepsis and respiratory failure": { beginner: "The body is overwhelmed and oxygen falls" },
    "Parapneumonic effusion, empyema or lung abscess": { beginner: "Fluid or pus collects in or around the lung" },
  },
  enquiry: {
    opening: "Everyone inhales and aspirates bacteria every night, yet pneumonia is the exception rather than the rule.",
    questions: [
      {
        question: "Are healthy lungs sterile, and if not, why do we not all have pneumonia?",
        status: "emerging",
        answer: {
          beginner: "Healthy lungs are not completely germ-free. Small numbers arrive from the mouth all the time and are cleared just as fast. Pneumonia happens when that balance tips.",
          student: "Molecular methods detect a sparse community of bacteria in healthy lower airways that resembles oral flora, maintained by constant microaspiration and clearance. Pneumonia may be better seen as a breakdown of that balance than as invasion of a sterile organ.",
          advanced: "How far the lung community is a resident population rather than a transient one, and whether its composition alters the risk or course of pneumonia, is under study. Low bacterial numbers make contamination during sampling a persistent difficulty.",
        },
        discriminate: "Sampling the same healthy people repeatedly would show whether the same organisms persist or are continually replaced.",
        limits: "Bronchoscopic samples pass through the upper airway, and sequencing detects DNA from dead as well as living organisms.",
        claims: ["RESP-LRTI-010"],
      },
    ],
  },
  sources: [S.ng120, S.ng250, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-LRTI-010", text: "Lower airway defences, routes of infection and risk factors, usual organisms, the distinction between airway infection (bronchitis) and alveolar infection (pneumonia), consolidation, shunt and the origin of bronchial breathing, clinical features including atypical presentation in older people, complications, features of Legionella infection, and current understanding of the lung microbiota. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-LRTI-001", text: "CRB65 in primary care and CURB65 in hospital with clinical judgement (CURB65 0 to 1 low, 2 intermediate, 3 to 5 high risk); diagnosis including chest X-ray within 4 hours; consider baseline CRP; no routine microbiology in low severity, cultures and urinary antigens considered in moderate or high severity; antibiotics within 4 hours; amoxicillin for low severity, amoxicillin with clarithromycin if atypical organisms suspected for moderate, co-amoxiclav with clarithromycin for high severity (levofloxacin in penicillin allergy); 5-day courses; review intravenous antibiotics by 48 hours; consider corticosteroid in high severity; hospital-acquired pneumonia choices; CRP or procalcitonin at 3 to 4 days if failing; no routine follow-up chest X-ray, consider at 6 weeks in selected people.", source: "nice-ng250", locator: "Recommendations 1.2.1 to 1.2.9, 1.4.1 to 1.4.6, 1.5.1 to 1.5.6, 1.6.1 to 1.6.3, table 1, 1.7.2 to 1.7.5, table 3, 1.8.1, 1.8.2, 1.11.2 to 1.11.8, 1.12.1, 1.12.2", review: "unreviewed" },
    { id: "RESP-LRTI-002", text: "NICE NG120: acute cough is usually self-limiting within 3 to 4 weeks; do not routinely offer an antibiotic for acute bronchitis unless the person is systemically very unwell (offer an immediate antibiotic) or at higher risk of complications (consider immediate or back-up), because antibiotics make little difference; do not offer bronchodilators or corticosteroids unless there is underlying airways disease, nor mucolytics; self-care options with limited evidence include honey (over 1 year), pelargonium, guaifenesin and non-codeine cough suppressants (12 and over); reassess if symptoms worsen rapidly, considering pneumonia or sepsis.", source: "nice-ng120", locator: "Recommendations 1.1.1-1.1.19, 1.2.1-1.2.2, 1.3.1", review: "unreviewed" },
    { id: "RESP-LRTI-020", text: "Clinical separation of bronchitis from pneumonia; point-of-care CRP in primary care; CRB-65 and CURB-65 criteria and severity bands; chest X-ray, bloods, cultures, urinary antigens and viral tests by severity; no routine antibiotic for acute bronchitis; amoxicillin for low-severity pneumonia, addition of a macrolide for moderate severity and a broad-spectrum beta-lactam with a macrolide for high severity; prompt antibiotics and sepsis care; hospital supportive care; review if not improving at three days; follow-up chest X-ray at about six weeks in those at risk; notification of Legionnaires' disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
