import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pneumonia in adults, centred on community-acquired pneumonia. Teaching draft, not clinically reviewed.
 * Severity scoring, antibiotic choices and follow-up are general UK teaching and have not been checked
 * against NICE or British Thoracic Society guidance. Antibiotic choice always follows local policy.
 */
export const pneumonia: TopicPage = {
  slug: "pneumonia",
  vignette: {
    text:
      "A 74-year-old woman has had three days of fever, shivering attacks and a cough bringing up rust-coloured sputum, with a sharp pain in the right side of her chest when she breathes in. Today her daughter found her muddled about the day and place. Her temperature is 38.9 degrees C, respiratory rate 32 per minute, blood pressure 96/58 mmHg and oxygen saturation 89% on air. There is dullness and bronchial breathing at the right base. Her urea is 9.2 mmol/L.",
    question: "Why is her oxygen low when most of her lung is still working, and how sick is she?",
    reveal:
      "Community-acquired pneumonia of high severity. Alveoli in the right lower lobe are full of inflammatory fluid, so blood passing them picks up no oxygen and mixes with oxygenated blood from the rest of the lung. She scores 5 on CURB-65 (confusion, urea, respiratory rate, blood pressure, age). She needs oxygen, intravenous fluids, blood cultures, prompt intravenous antibiotics that cover typical and atypical organisms according to local policy, and early senior and critical care review.",
  },
  summary: {
    beginner:
      "Pneumonia is an infection deep in the lung. The tiny air sacs fill with fluid and pus, so oxygen cannot pass into the blood there. It causes fever, cough, breathlessness and often a sharp pain on breathing in. Antibiotics treat it. A short checklist tells doctors who can stay at home and who needs hospital.",
    student:
      "Pneumonia is infection of the lung parenchyma with consolidation. Community-acquired pneumonia (CAP) is most often due to Streptococcus pneumoniae; others include Haemophilus influenzae, the atypical organisms (Mycoplasma pneumoniae, Legionella pneumophila, Chlamydophila) and viruses. Hospital-acquired pneumonia (HAP) begins 48 hours or more after admission and more often involves Gram-negative bacilli and Staphylococcus aureus. Diagnose on symptoms, focal chest signs and new shadowing on chest radiograph. Grade severity with CURB-65 (confusion, urea above 7 mmol/L, respiratory rate 30 or more, systolic blood pressure below 90 or diastolic 60 mmHg or less, age 65 or over), or CRB-65 without urea in primary care. Low severity: oral amoxicillin for 5 days. Moderate: amoxicillin, adding clarithromycin if atypical organisms are suspected. High: co-amoxiclav with clarithromycin, and consider a corticosteroid. Give oxygen, fluids and analgesia, and review.",
    advanced:
      "Lobar and bronchopneumonia describe patterns, not organisms, and clinical features do not reliably separate typical from atypical infection. CURB-65 predicts mortality but under-scores young people with severe hypoxia or sepsis and says nothing about social circumstances, so it supports judgement instead of replacing it. Hypoxaemia is from shunt and is only partly corrected by oxygen. A causative organism is found in a minority of cases even with full testing.",
  },
  normal: {
    beginner: "The nose, cough, mucus and cleaner cells in the air sacs keep the deep lung almost free of germs, even though we breathe in a few every night.",
    student:
      "Defences include the cough reflex, mucociliary clearance, secretory IgA, alveolar macrophages and surfactant proteins. Small amounts of upper airway flora are aspirated in sleep and cleared without inflammation.",
    advanced: "Hypoxic pulmonary vasoconstriction diverts blood from poorly ventilated alveoli; inflammation blunts it, which worsens shunt in pneumonia.",
  },
  keyPoints: [
    "Fever, cough, breathlessness and focal chest signs with new shadowing on the radiograph: pneumonia.",
    "CURB-65: 0 to 1 low, 2 moderate, 3 to 5 high severity. Use it alongside clinical judgement.",
    "Streptococcus pneumoniae is the commonest cause of CAP.",
    "Oxygen target 94 to 98%, or 88 to 92% if at risk of hypercapnic respiratory failure.",
    "Not improving after about three days: look for an effusion or empyema, a resistant or unusual organism, or another diagnosis.",
  ],
  mechanism: [
    {
      id: "organism",
      kind: "trigger",
      label: "Organisms reach the alveoli and defences fail",
      why: {
        beginner: "Germs from the throat are breathed down. Age, smoking, a recent virus, alcohol or a weak immune system let them take hold.",
        student: "Microaspiration of nasopharyngeal flora or inhalation of droplets. Risk factors: age, smoking, chronic lung disease, preceding influenza, alcohol, immunosuppression, impaired swallow or consciousness.",
      },
      claims: ["RESP-PNA-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Alveolar inflammation and exudate",
      from: [{ id: "organism", verb: "provoke", type: "causes" }],
      why: {
        beginner: "The body sends fluid and white cells into the air sacs to fight the germs.",
        student: "Macrophages release cytokines; capillaries leak protein-rich fluid; neutrophils and red cells fill the alveoli and spread through the pores between them.",
      },
      claims: ["RESP-PNA-010"],
    },
    {
      id: "consol",
      kind: "process",
      label: "Consolidation: airless, perfused lung",
      from: [{ id: "inflam", verb: "fills the air spaces, producing", type: "causes" }],
      predict: "Blood still flows past alveoli that contain no air. What happens to the oxygen content of blood leaving the lung?",
      why: {
        beginner: "The affected part of the lung turns solid. Blood still flows through it but collects no oxygen.",
        student: "Perfusion without ventilation is a shunt: deoxygenated blood mixes with oxygenated blood from normal lung, lowering PaO2. Extra inspired oxygen helps only partly.",
      },
      claims: ["RESP-PNA-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Fever, productive cough, breathlessness, pleuritic pain",
      from: [
        { id: "inflam", verb: "causes", type: "causes" },
        { id: "consol", verb: "adds breathlessness to", type: "worsens" },
      ],
      why: {
        beginner: "Chemicals from the fight cause fever and shivering. Pus is coughed up, and an inflamed lung lining hurts with each breath.",
        student: "Cytokines reset the hypothalamic set point. Purulent or rusty sputum comes from alveolar exudate. Pain arises when inflammation reaches the parietal pleura. Older people may present only with confusion or falls.",
      },
      claims: ["RESP-PNA-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Dull percussion, bronchial breathing, crackles",
      from: [{ id: "consol", verb: "is detected as", type: "reveals" }],
      why: "Solid lung transmits sound from the large airways: bronchial breathing and increased vocal resonance over an area that is dull to percussion, with coarse crackles.",
      claims: ["RESP-PNA-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "New shadowing on chest radiograph; raised CRP and white cells",
      from: [{ id: "consol", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The solid patch shows white on the X-ray, and blood tests show the body fighting infection.",
        student: "Air-space opacification, often with air bronchograms. Neutrophilia and raised C-reactive protein. Raised urea reflects dehydration and severity and enters the CURB-65 score.",
      },
      claims: ["RESP-PNA-010"],
    },
    {
      id: "hypox",
      kind: "complication",
      label: "Respiratory failure",
      from: [{ id: "consol", verb: "when extensive causes", type: "risk" }],
      why: "Large shunt gives type 1 respiratory failure; exhaustion or underlying lung disease adds hypercapnia.",
      claims: ["RESP-PNA-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis and septic shock",
      from: [{ id: "inflam", verb: "if the response becomes systemic leads to", type: "risk" }],
      why: {
        beginner: "The infection or the body's reaction spreads through the bloodstream and the blood pressure falls.",
        student: "Bacteraemia and a dysregulated host response cause vasodilatation, capillary leak, hypotension, acute kidney injury and confusion.",
      },
      claims: ["RESP-PNA-010"],
    },
    {
      id: "pleural",
      kind: "complication",
      label: "Parapneumonic effusion, empyema, lung abscess",
      from: [{ id: "inflam", verb: "spreading to the pleura or destroying tissue causes", type: "risk" }],
      why: "Pleural inflammation produces an exudate that can become infected. Tissue necrosis forms an abscess, more often with Staphylococcus aureus, Klebsiella or aspiration.",
      claims: ["RESP-PNA-010"],
    },
  ],
  mindMap: [
    { label: "Community organisms", items: ["Streptococcus pneumoniae", "Haemophilus influenzae", "Mycoplasma pneumoniae", "Legionella pneumophila", "Staphylococcus aureus after influenza", "Respiratory viruses"] },
    { label: "Special settings", items: ["Hospital-acquired", "Aspiration", "Immunocompromised: Pneumocystis jirovecii", "Klebsiella with alcohol excess"] },
    { label: "CURB-65", items: ["Confusion", "Urea above 7 mmol/L", "Respiratory rate 30 or more", "Blood pressure low", "Age 65 or over"] },
    { label: "Complications", items: ["Respiratory failure", "Sepsis", "Parapneumonic effusion", "Empyema", "Lung abscess", "Atrial fibrillation"] },
    { label: "Prevention", items: ["Stopping smoking", "Pneumococcal vaccine", "Influenza vaccine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cough with purulent or rust-coloured sputum", node: "symptoms", presents: ["cough"] },
      { text: "Fever, sweats and rigors", node: "symptoms", presents: ["fever"] },
      { text: "Breathlessness", node: "consol", presents: ["breathlessness"] },
      { text: "Pleuritic chest pain", node: "symptoms", presents: ["pain-on-inspiration", "chest-pain"] },
      { text: "New confusion, falls or going off food in an older person", node: "sepsis", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Raised temperature, respiratory rate and heart rate", node: "symptoms" },
      { text: "Reduced expansion, dull percussion, bronchial breathing and coarse crackles over one area", node: "signs" },
      { text: "Low oxygen saturation, cyanosis", node: "hypox", presents: ["cyanosis"] },
      { text: "Hypotension", node: "sepsis", presents: ["low-blood-pressure"] },
    ],
    labs: [
      { text: "Chest radiograph: new consolidation", node: "tests" },
      { text: "Raised white cell count and CRP; raised urea", node: "tests" },
      { text: "Hyponatraemia and abnormal liver tests can occur, classically with Legionella", node: "organism" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations with a severity score: CRB-65 in the community, CURB-65 in hospital",
        shows: {
          beginner: "A count of danger signs that helps decide between home and hospital.",
          student: "One point each for confusion, urea above 7 mmol/L, respiratory rate 30 or more, low blood pressure and age 65 or over. 0 to 1 low severity, 2 moderate, 3 to 5 high. Interpret with clinical judgement, oxygen saturation and home circumstances.",
        },
        node: "sepsis",
        claims: ["RESP-PNA-001"],
      },
      { test: "Chest radiograph for people seen in hospital, with the diagnosis made within 4 hours of arrival", shows: "Confirms consolidation and shows effusion, cavitation or multilobar disease. Lung ultrasound can also be used, for example at the bedside in a deteriorating patient.", node: "tests", claims: ["RESP-PNA-001"] },
      { test: "FBC, urea and electrolytes, CRP, liver tests; pulse oximetry, and blood gas if saturation is low", shows: "Severity, urea for scoring, and type of respiratory failure. NICE suggests considering a baseline CRP on admission.", node: "tests", claims: ["RESP-PNA-001", "RESP-PNA-020"] },
    ],
    confirmatory: [
      { test: "Moderate or high severity: consider blood cultures (for example if sepsis is suspected) and sputum culture", shows: "The organism and its sensitivities. Microbiology is not routinely sent in low-severity pneumonia.", node: "organism", claims: ["RESP-PNA-001"] },
      { test: "Moderate or high severity: consider a pneumococcal urinary antigen, and a Legionella urinary antigen if there are risk factors", shows: "A rapid diagnosis that can support switching to a narrower antibiotic.", node: "organism", claims: ["RESP-PNA-001"] },
    ],
    definitive: [
      { test: "Thoracic ultrasound and pleural aspiration if an effusion is present", shows: "Whether the fluid is infected and needs a drain.", node: "pleural", claims: ["RESP-PNA-020"] },
      { test: "No routine follow-up chest radiograph; consider one at 6 weeks after discharge if there are lung cancer risk factors (for example smoking or age over 50), persisting symptoms or unexplained weight loss", shows: "Resolution, or an underlying tumour that was hidden by the consolidation.", node: "tests", claims: ["RESP-PNA-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Oxygen to a target saturation of 94 to 98%, or 88 to 92% if at risk of hypercapnia; intravenous fluids if hypotensive or dehydrated; assess for sepsis", claims: ["RESP-PNA-020"] },
      { action: "Start antibiotics as soon as the diagnosis is made and within 4 hours of arrival at hospital; do not wait for culture results. Follow sepsis guidance if sepsis is suspected", claims: ["RESP-PNA-001"] },
    ],
    firstLine: [
      { action: "Low severity: oral amoxicillin 500 mg three times a day for 5 days (doxycycline or clarithromycin if allergic to penicillin; erythromycin in pregnancy)", claims: ["RESP-PNA-001"] },
      { action: "Moderate severity: oral amoxicillin, adding clarithromycin only if atypical organisms are suspected (doxycycline or clarithromycin if allergic to penicillin)", claims: ["RESP-PNA-001"] },
      { action: "Analgesia for pleuritic pain, fluids, venous thromboembolism prophylaxis for inpatients, early mobilisation", claims: ["RESP-PNA-020"] },
    ],
    definitive: [
      { action: "High severity: co-amoxiclav with clarithromycin (levofloxacin if allergic to penicillin); review intravenous treatment by 48 hours and switch to oral when possible", detail: "Stop after 5 days in adults unless cultures suggest otherwise or the person is not clinically stable. Consider a corticosteroid (starting with intravenous hydrocortisone) for 4 to 7 days in high-severity pneumonia.", claims: ["RESP-PNA-001"] },
      { action: "Hospital-acquired pneumonia: oral co-amoxiclav if non-severe and not at higher risk of resistance; intravenous options such as piperacillin with tazobactam if severe or at higher risk, guided by local data", detail: "Aspiration pneumonia is not covered separately by NICE and follows local guidance.", claims: ["RESP-PNA-001", "RESP-PNA-020"] },
    ],
    escalation: [
      { action: "Persistent hypoxia, rising CURB-65, hypotension despite fluids or exhaustion: urgent senior and critical care review for respiratory support", claims: ["RESP-PNA-020"] },
      { action: "Not improving as expected: reassess, consider CRP or procalcitonin at 3 to 4 days, send sputum if not already sent, look for effusion, empyema or abscess, and think of viral causes such as influenza", claims: ["RESP-PNA-001", "RESP-PNA-020"] },
    ],
  },
  reasoning: [
    { answer: "Cough, mucociliary clearance and alveolar macrophages keep the lower airways nearly sterile." },
    { answer: "Organisms reach the alveoli in numbers or virulence that defences cannot contain." },
    { answer: "Alveoli fill with exudate, creating a shunt and hypoxaemia; inflammation may spread to pleura and bloodstream." },
    { answer: "Fever, productive cough, breathlessness and pleuritic pain with focal signs of consolidation; in older people often just confusion." },
    { answer: "Acute bronchitis, exacerbation of chronic obstructive pulmonary disease, pulmonary embolism, heart failure, lung cancer, tuberculosis." },
    { answer: "CURB-65 of 3 or more, saturation below target on oxygen, hypotension, multilobar disease, new confusion." },
    { answer: "Score severity, support oxygenation and circulation, give antibiotics matched to severity, then review at 48 to 72 hours." },
    { answer: "Severity score, penicillin allergy, hospital or aspiration setting, immune status, culture results and failure to improve." },
  ],
  twist: {
    change: "The patient is instead a 45-year-old man just back from a hotel holiday abroad, with a dry cough, diarrhoea, confusion, a sodium of 126 mmol/L and raised liver enzymes.",
    consequence: "Think Legionella. Amoxicillin alone will not treat it: send urinary Legionella antigen and make sure treatment includes a macrolide or a quinolone according to local policy. Legionnaires' disease is notifiable.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with lobar pneumonia stays hypoxic despite high-flow oxygen.",
      prompt: "What kind of ventilation-perfusion abnormality is consolidation?",
      keyPoints: ["Consolidated alveoli are perfused but not ventilated", "This is a shunt", "Shunted blood never meets inspired gas", "Blood from normal lung is already nearly saturated and cannot compensate"],
      model: "Consolidated lung is perfused but contains no air, so blood passes through without gas exchange: a shunt. Raising inspired oxygen cannot reach that blood, and blood from healthy alveoli is already almost fully saturated, so it cannot carry enough extra oxygen to make up the difference.",
      rule: "Shunt responds poorly to oxygen.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old who had influenza last week deteriorates with high fever, breathlessness and haemoptysis. The chest radiograph shows bilateral patchy consolidation with cavities.",
      prompt: "Which organism should be covered?",
      keyPoints: ["Secondary bacterial pneumonia after influenza", "Staphylococcus aureus", "Cavitation suggests a necrotising organism", "Needs urgent senior review and anti-staphylococcal cover"],
      model: "Staphylococcus aureus pneumonia following influenza. Cavitating consolidation after a viral illness is the classic pattern, and treatment must include anti-staphylococcal cover.",
      answerLabel: "Staphylococcus aureus",
      rule: "Cavities after influenza: staphylococcus.",
    },
    q3: {
      kind: "management",
      stem: "A 72-year-old man has pneumonia. He is orientated. Respiratory rate 24 per minute, blood pressure 118/70 mmHg, urea 8.4 mmol/L.",
      lead: "What is his CURB-65 score and severity?",
      options: [
        { text: "2: moderate severity", why: "Correct. One point for urea above 7 mmol/L and one for age 65 or over." },
        { text: "0: low severity", why: "Misses both the urea and the age.", errorType: "threshold" },
        { text: "1: low severity", why: "Counts age but misses the urea, or the reverse.", errorType: "threshold" },
        { text: "3: high severity", why: "A respiratory rate of 24 does not score; the threshold is 30.", errorType: "threshold" },
        { text: "4: high severity", why: "Neither the blood pressure nor the respiratory rate meets its threshold.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A score of 2 is moderate severity: consider hospital care and dual antibiotic treatment.",
      rule: "Know each CURB-65 threshold exactly.",
    },
    q4: {
      kind: "management",
      stem: "A previously well 40-year-old has pneumonia with a CRB-65 score of 0. Oxygen saturation is 97% on air. She has no drug allergies.",
      lead: "Which treatment is most appropriate?",
      options: [
        { text: "Oral amoxicillin at home with advice on when to seek help", why: "Correct. Low-severity CAP is treated with a single oral antibiotic." },
        { text: "Intravenous co-amoxiclav and clarithromycin", why: "The regimen for high-severity pneumonia.", errorType: "application" },
        { text: "Oral ciprofloxacin", why: "Poor pneumococcal cover; not a first-line choice.", errorType: "knowledge" },
        { text: "No antibiotic; review in a week", why: "Pneumonia is treated with antibiotics once diagnosed.", errorType: "application" },
        { text: "Admit for observation and intravenous fluids", why: "No feature of severity or hypoxia to justify admission.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Low severity with normal saturation and no social concerns: single oral antibiotic at home, with safety-net advice.",
      rule: "Low severity: amoxicillin at home.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 26-year-old student has two weeks of dry cough, headache and malaise. Examination is nearly normal, but the radiograph shows patchy bilateral shadowing. She has a rash of target lesions on her hands and a low haemoglobin with cold agglutinins.",
      lead: "Which organism is most likely?",
      options: [
        { text: "Mycoplasma pneumoniae", why: "Correct. Young adult, slow onset, signs less than the radiograph, erythema multiforme and cold agglutinin haemolysis." },
        { text: "Streptococcus pneumoniae", why: "Abrupt onset with lobar signs and rusty sputum.", errorType: "discrimination" },
        { text: "Legionella pneumophila", why: "Associated with contaminated water, hyponatraemia and deranged liver tests.", errorType: "discrimination" },
        { text: "Klebsiella pneumoniae", why: "Upper lobe cavitating disease in alcohol excess or diabetes.", errorType: "discrimination" },
        { text: "Pneumocystis jirovecii", why: "Immunocompromised people, with exertional desaturation.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Mycoplasma is not reliably treated by amoxicillin alone because it has no cell wall; a macrolide or doxycycline is used.",
      rule: "Young, slow, dry cough, target rash: Mycoplasma.",
    },
  },
  levels: {
    "Organisms reach the alveoli and defences fail": { beginner: "Germs get deep into the lung" },
    "Alveolar inflammation and exudate": { beginner: "Air sacs fill with fluid and pus" },
    "Consolidation: airless, perfused lung": { beginner: "Part of the lung turns solid" },
    "Fever, productive cough, breathlessness, pleuritic pain": { beginner: "Fever, cough, breathless, sharp chest pain" },
    "Dull percussion, bronchial breathing, crackles": { beginner: "Dull and noisy over the solid patch" },
    "New shadowing on chest radiograph; raised CRP and white cells": { beginner: "A white patch on the X-ray" },
    "Respiratory failure": { beginner: "Dangerously low oxygen" },
    "Sepsis and septic shock": { beginner: "Infection overwhelms the body" },
    "Parapneumonic effusion, empyema, lung abscess": { beginner: "Fluid or pus collects round or in the lung" },
  },
  enquiry: {
    opening: "Antibiotics kill the bacteria, yet people still die of pneumonia days after the organism has been cleared. Much of the damage is done by the body's own response.",
    questions: [
      {
        question: "If inflammation does the harm, should severe pneumonia be treated with corticosteroids as well as antibiotics?",
        status: "debated",
        answer: {
          beginner: "Steroids calm inflammation, which might protect the lungs, but they also weaken defences and raise blood sugar. Studies disagree about who benefits.",
          student: "Trials of corticosteroids in community-acquired pneumonia have given mixed results: some in severe disease reported lower mortality or less need for ventilation, others found no benefit, and harms include hyperglycaemia. They are not routine for ordinary pneumonia and may be harmful in influenza.",
          advanced: "Differences between trials in severity, timing, agent and the proportion of patients in shock or with high inflammatory markers probably explain the conflicting results. The question now is which subgroup benefits, not whether steroids work in general, and whether a marker such as CRP can select them.",
        },
        discriminate: "Trials that stratify by severity and baseline inflammatory markers, and report outcomes separately for viral and bacterial causes.",
        limits: "Practice varies between units and guidance is changing; this page does not state a recommendation.",
        claims: ["RESP-PNA-010"],
      },
    ],
  },
  sources: [S.ng250, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-PNA-010", text: "Lung defences, pathogenesis of consolidation, shunt physiology, causative organisms and their classical associations, clinical features and signs, complications, and the general state of trial evidence on corticosteroids. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-PNA-001", text: "CRB65 in primary care and CURB65 in hospital with clinical judgement (CURB65 0 to 1 low, 2 intermediate, 3 to 5 high risk); diagnosis including chest X-ray within 4 hours; consider baseline CRP; no routine microbiology in low severity, cultures and urinary antigens considered in moderate or high severity; antibiotics within 4 hours; amoxicillin for low severity, amoxicillin with clarithromycin if atypical organisms suspected for moderate, co-amoxiclav with clarithromycin for high severity (levofloxacin in penicillin allergy); 5-day courses; review intravenous antibiotics by 48 hours; consider corticosteroid in high severity; hospital-acquired pneumonia choices; CRP or procalcitonin at 3 to 4 days if failing; no routine follow-up chest X-ray, consider at 6 weeks in selected people.", source: "nice-ng250", locator: "Recommendations 1.2.1 to 1.2.9, 1.4.1 to 1.4.6, 1.5.1 to 1.5.6, 1.6.1 to 1.6.3, table 1, 1.7.2 to 1.7.5, table 3, 1.8.1, 1.8.2, 1.11.2 to 1.11.8, 1.12.1, 1.12.2", review: "unreviewed" },
    { id: "RESP-PNA-020", text: "Oxygen saturation targets; fluids and VTE prophylaxis; pleural ultrasound and aspiration; viral swabs; escalation triggers; aspiration pneumonia; notification of Legionnaires' disease. Not in NICE NG250 and not yet checked against other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
