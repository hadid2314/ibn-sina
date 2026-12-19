import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Occupational lung disease: pneumoconioses, asbestos-related disease and occupational asthma.
 * Teaching draft, not clinically reviewed. Investigation, reporting and compensation points are general UK
 * teaching and have not been checked against UK guidance.
 */
export const occupationalLungDisease: TopicPage = {
  slug: "occupational-lung-disease",
  vignette: {
    text:
      "A 71-year-old man has become slowly more breathless over three years and now stops halfway up the stairs. He has a dry cough. He worked as a lagger in a shipyard from the age of 16 to 40, wrapping pipes in insulation. He has clubbed fingers and fine crackles at both lung bases that do not clear on coughing.",
    question: "Why has an exposure that ended thirty years ago only now made him breathless?",
    reveal:
      "Asbestosis. Inhaled asbestos fibres lodge in the lower lobes and cannot be cleared. Macrophages that try to digest them release signals that drive slow scarring for decades after exposure stops. Expect a restrictive pattern with a low transfer factor and lower-zone fibrosis on high-resolution CT, often with pleural plaques. There is no treatment that reverses it: stop smoking, vaccinate, give oxygen if needed, watch for lung cancer and mesothelioma, and advise him about compensation.",
  },
  summary: {
    beginner:
      "Some jobs fill the air with dust, fibres or fumes. Breathed in for years, these can scar the lungs, set off asthma or cause cancer, sometimes long after the work has ended. The most useful test is asking what work a person has done. Stopping the exposure matters more than any medicine.",
    student:
      "Occupational lung disease covers: pneumoconioses (fibrosis from mineral dust: coal worker's pneumoconiosis, silicosis, asbestosis); other asbestos-related disease (pleural plaques, diffuse pleural thickening, mesothelioma, lung cancer); occupational asthma (sensitisers such as isocyanates, flour, wood dust, latex, laboratory animals); and hypersensitivity pneumonitis (for example farmer's lung). Take a full occupational history with dates and tasks. Investigate with chest radiograph, spirometry with transfer factor, high-resolution computed tomography (HRCT), and for asthma serial peak flow at and away from work. Management: remove from exposure, stop smoking, treat symptoms, and advise on Industrial Injuries Disablement Benefit. Employers report specified diseases under health and safety law.",
    advanced:
      "Dose, particle size and individual susceptibility all matter, and the relationship is not simple: mesothelioma can follow brief exposure while asbestosis needs heavy exposure. Coal and silica affect the upper zones and asbestos the lower, probably reflecting differences in deposition and lymphatic clearance. Silica impairs macrophage killing of mycobacteria, so tuberculosis must be considered. Occupational asthma is a commonly missed cause of adult-onset asthma, and outcome depends on how early exposure ends.",
  },
  normal: {
    beginner: "The nose and airways trap most dust in mucus, and tiny hairs sweep it out. The few specks that reach the air sacs are swallowed by cleaner cells.",
    student:
      "Particles above about 10 micrometres are filtered in the nose; those of roughly 1 to 5 micrometres reach the alveoli, where macrophages ingest them and leave by the mucociliary escalator or lymphatics.",
    advanced: "Long thin fibres align with airflow and penetrate deeply despite their length; they are too long for a macrophage to engulf completely.",
  },
  keyPoints: [
    "Ask every breathless adult what jobs they have done, including decades ago.",
    "Coal and silica: upper zones. Asbestos: lower zones, with pleural plaques as a marker of exposure.",
    "Pleural plaques are benign and are not premalignant.",
    "Asthma that improves at weekends and on holiday is occupational until shown otherwise.",
    "Removing the exposure is the treatment; advise about compensation.",
  ],
  mechanism: [
    {
      id: "dust",
      kind: "trigger",
      label: "Inhaled dust, fibres or sensitisers at work",
      why: {
        beginner: "Mining, stone cutting, building, insulation work, baking and paint spraying all put fine particles into the air.",
        student: "Coal dust (mining), crystalline silica (stonemasonry, quarrying, sandblasting, engineered stone worktops), asbestos (shipbuilding, lagging, construction, plumbing), and sensitisers (isocyanates in spray paint, flour, wood dust).",
      },
      claims: ["RESP-OLD-010"],
    },
    {
      id: "deposit",
      kind: "process",
      label: "Respirable particles reach the alveoli",
      from: [{ id: "dust", verb: "small enough to pass the airway defences", type: "causes" }],
      why: {
        beginner: "The finest specks slip past the nose and airway mucus and land in the air sacs.",
        student: "Particles of about 1 to 5 micrometres deposit in respiratory bronchioles and alveoli. Smoking impairs mucociliary clearance and adds to the damage.",
      },
      claims: ["RESP-OLD-010"],
    },
    {
      id: "macro",
      kind: "process",
      label: "Macrophages ingest particles and release fibrogenic signals",
      from: [{ id: "deposit", verb: "are taken up, and", type: "causes" }],
      predict: "A macrophage swallows a silica particle it cannot digest and dies. What happens to the particle?",
      why: {
        beginner: "Cleaner cells swallow the dust but cannot destroy it. They die, release the dust, and the next cell repeats the cycle, causing constant irritation.",
        student: "Silica and asbestos are toxic to macrophages; cell death releases the particle to be ingested again, with continuing release of cytokines and growth factors that recruit and activate fibroblasts.",
      },
      claims: ["RESP-OLD-010"],
    },
    {
      id: "fibrosis",
      kind: "process",
      label: "Progressive lung fibrosis",
      from: [{ id: "macro", verb: "over decades drive", type: "causes" }],
      why: {
        beginner: "Scar tissue slowly replaces the thin walls of the air sacs, even after the dusty work has stopped.",
        student: "Coal: dust macules and nodules, sometimes progressive massive fibrosis. Silica: upper-zone nodules, hilar nodes with eggshell calcification. Asbestos: diffuse lower-zone interstitial fibrosis. Long latency is typical.",
      },
      claims: ["RESP-OLD-010"],
    },
    {
      id: "sob",
      kind: "symptom",
      label: "Exertional breathlessness and cough",
      from: [{ id: "fibrosis", verb: "stiffens the lung, causing", type: "causes" }],
      why: {
        beginner: "Scarred lungs are stiff and pass oxygen poorly, so effort brings on breathlessness.",
        student: "Reduced compliance raises the work of breathing; a thickened alveolar wall and lost capillary bed impair gas transfer, with desaturation on exertion. Fine end-inspiratory crackles and clubbing occur in asbestosis.",
      },
      claims: ["RESP-OLD-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Restrictive spirometry, low transfer factor, typical imaging",
      from: [{ id: "fibrosis", verb: "is shown by", type: "reveals" }],
      why: "Reduced forced vital capacity (FVC) with a normal or raised FEV1/FVC ratio, reduced transfer factor, and a zonal pattern on imaging. Coal and silica can also give airflow obstruction.",
      claims: ["RESP-OLD-010"],
    },
    {
      id: "asthma",
      kind: "symptom",
      label: "Wheeze that improves away from work",
      from: [{ id: "dust", verb: "by sensitising the airways causes", type: "causes" }],
      why: {
        beginner: "The immune system becomes allergic to something at work, so the airways tighten on workdays and settle on days off.",
        student: "Sensitiser-induced occupational asthma develops after a latent period of weeks to years; irritant-induced asthma follows a single heavy exposure. Symptoms improve at weekends and on holiday early on, then become persistent.",
      },
      claims: ["RESP-OLD-010"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Mesothelioma and lung cancer",
      from: [{ id: "deposit", verb: "when the fibre is asbestos, decades later risks", type: "risk" }],
      why: {
        beginner: "Asbestos fibres work their way to the lining of the lung and can cause a cancer there many years later.",
        student: "Mesothelioma presents with chest wall pain, breathlessness and a unilateral effusion or pleural thickening, typically 30 to 40 years after exposure, and is unrelated to smoking. Asbestos and silica also raise lung cancer risk; asbestos and smoking multiply each other.",
      },
      claims: ["RESP-OLD-010"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Respiratory failure and cor pulmonale",
      from: [{ id: "fibrosis", verb: "when advanced leads to", type: "risk" }],
      why: "Loss of gas-exchanging lung causes chronic hypoxaemia, pulmonary hypertension and right heart failure.",
      claims: ["RESP-OLD-010"],
    },
  ],
  mindMap: [
    { label: "Pneumoconioses", items: ["Coal worker's pneumoconiosis", "Silicosis", "Asbestosis", "Berylliosis"] },
    { label: "Asbestos and the pleura", items: ["Pleural plaques", "Diffuse pleural thickening", "Benign pleural effusion", "Mesothelioma"] },
    { label: "Occupational asthma", items: ["Isocyanates", "Flour and grain", "Wood dust", "Latex", "Laboratory animals", "Soldering flux"] },
    { label: "Hypersensitivity pneumonitis", items: ["Farmer's lung", "Bird fancier's lung", "Metalworking fluid"] },
    { label: "Actions", items: ["Occupational history", "Remove from exposure", "Stop smoking", "Compensation advice", "Employer reporting"] },
  ],
  presentation: {
    symptoms: [
      { text: "Slowly progressive breathlessness on exertion", node: "sob", presents: ["breathlessness"] },
      { text: "Dry cough, or black sputum in coal workers", node: "sob", presents: ["cough"] },
      { text: "Wheeze, chest tightness or cough that is better at weekends and on holiday", node: "asthma", presents: ["wheeze"] },
      { text: "Dull chest wall pain, weight loss and sweats in someone exposed to asbestos", node: "cancer", presents: ["chest-pain", "weight-loss"] },
    ],
    signs: [
      { text: "Fine bibasal end-inspiratory crackles", node: "fibrosis" },
      { text: "Finger clubbing (asbestosis; not coal or silica alone)", node: "fibrosis" },
      { text: "Stony dullness of a unilateral effusion", node: "cancer", presents: ["pleural-effusion-presentation"] },
      { text: "Cyanosis, raised jugular venous pressure and ankle oedema in advanced disease", node: "failure", presents: ["cyanosis"] },
    ],
    labs: [
      { text: "Restrictive spirometry with reduced transfer factor", node: "tests" },
      { text: "Chest radiograph: upper-zone nodules (coal, silica) or lower-zone reticular shadowing with calcified pleural plaques (asbestos)", node: "tests" },
      { text: "Peak flow lower and more variable on working days", node: "asthma" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full occupational history",
        shows: {
          beginner: "Every job since leaving school, what was handled, for how long and with what protection.",
          student: "Jobs in order with dates, tasks, materials, dust levels, protective equipment, affected colleagues, and timing of symptoms against shifts and holidays. Latency means the relevant job may be decades back.",
        },
        node: "dust",
        claims: ["RESP-OLD-020"],
      },
      { test: "Chest radiograph", shows: "Zonal pattern of nodules or fibrosis, pleural plaques, thickening or effusion.", node: "tests", claims: ["RESP-OLD-001", "RESP-OLD-020"] },
      { test: "Spirometry with transfer factor", shows: "Restriction with impaired gas transfer in fibrosis; variable obstruction in asthma.", node: "tests", claims: ["RESP-OLD-020"] },
    ],
    confirmatory: [
      { test: "High-resolution CT of the chest", shows: "Pattern and extent of fibrosis, pleural disease, progressive massive fibrosis, and any mass.", node: "fibrosis", claims: ["RESP-OLD-020"] },
      { test: "Serial peak flow, several readings a day for some weeks, at work and away", shows: "Work-related fall and variability. Done before the person leaves the job, because the pattern disappears once exposure ends.", node: "asthma", claims: ["RESP-OLD-020"] },
    ],
    definitive: [
      { test: "Specialist tests: specific IgE or skin prick tests, specific inhalation challenge", shows: "Confirm sensitisation and the responsible agent in occupational asthma.", node: "asthma", claims: ["RESP-OLD-020"] },
      { test: "Pleural or lung biopsy when cancer is suspected or the diagnosis is uncertain", shows: "Mesothelioma or lung cancer. Biopsy is rarely needed for a pneumoconiosis with a clear history and typical imaging.", node: "cancer", claims: ["RESP-OLD-001", "RESP-OLD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop further exposure: discuss with the patient and, with consent, occupational health; refer suspected occupational asthma to a specialist early and before the person resigns", claims: ["RESP-OLD-020"] },
    ],
    firstLine: [
      { action: "Stop smoking; influenza and pneumococcal vaccination; pulmonary rehabilitation", claims: ["RESP-OLD-020"] },
      { action: "Occupational asthma: complete avoidance of the sensitiser, usually by relocation at work, plus standard asthma treatment", claims: ["RESP-OLD-020"] },
      { action: "Advise about Industrial Injuries Disablement Benefit and, for asbestos-related disease, other compensation schemes", claims: ["RESP-OLD-020"] },
    ],
    definitive: [
      { action: "No treatment reverses established pneumoconiosis: treat airflow obstruction, infection and hypoxaemia; assess for long-term oxygen", claims: ["RESP-OLD-020"] },
      { action: "Mesothelioma: specialist multidisciplinary team; pleural fluid control, symptom relief, and systemic treatment in selected patients", claims: ["RESP-OLD-020"] },
    ],
    escalation: [
      { action: "Consider tuberculosis in silicosis with new symptoms or cavitation; refer deaths thought to be due to occupational disease to the coroner; consider transplant referral in advanced fibrosis in suitable patients", claims: ["RESP-OLD-020"] },
    ],
  },
  reasoning: [
    { answer: "Airway mucus, cilia and alveolar macrophages clear almost all inhaled particles." },
    { answer: "Heavy or prolonged exposure delivers particles that macrophages cannot destroy, or that sensitise the airway." },
    { answer: "Persistent macrophage injury drives fibrosis; sensitisation gives asthma; asbestos fibres cause pleural disease and cancer." },
    { answer: "Slow exertional breathlessness and cough years after dusty work, or adult-onset asthma that is better away from work." },
    { answer: "Idiopathic pulmonary fibrosis, sarcoidosis, tuberculosis, chronic obstructive pulmonary disease, non-occupational asthma, heart failure, lung cancer." },
    { answer: "Chest wall pain, weight loss or a unilateral effusion after asbestos; haemoptysis; cavitation in silicosis; resting hypoxia." },
    { answer: "End the exposure, protect the remaining lung (smoking, vaccines), treat complications, and secure compensation." },
    { answer: "Whether exposure is continuing, whether the pattern is asthma or fibrosis, and any sign of malignancy or tuberculosis." },
  ],
  twist: {
    change: "The same man instead reports six months of dull right-sided chest pain and weight loss, and the radiograph shows a large right pleural effusion with lumpy pleural thickening.",
    consequence: "This points to mesothelioma, not asbestosis. He needs a suspected cancer referral, contrast-enhanced CT, pleural fluid sampling and usually a thoracoscopic pleural biopsy, since fluid cytology is often negative.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why silicosis can progress after a stonemason has retired.",
      prompt: "What happens to a silica particle after a macrophage ingests it?",
      keyPoints: ["Silica is toxic to macrophages", "The cell dies and releases the particle", "Another macrophage ingests it: a repeating cycle", "Continuing cytokine release activates fibroblasts and lays down collagen"],
      model: "Silica cannot be digested and kills the macrophage that engulfs it. The particle is released and taken up again, so the lung is exposed to a continuing cycle of cell death and fibrogenic signalling. Fibroblasts keep laying down collagen for years after the last exposure.",
      rule: "The dust stays, so the scarring continues.",
    },
    q2: {
      kind: "recognition",
      stem: "A 34-year-old vehicle paint sprayer has developed cough and wheeze over a year. It is worst on Thursday and Friday evenings and almost goes during his two-week summer holiday.",
      prompt: "What is the diagnosis and the likely agent?",
      keyPoints: ["Occupational asthma", "Sensitiser: isocyanates in two-pack spray paint", "Latent period after starting the job", "Improves away from work"],
      model: "Occupational asthma due to isocyanates. Symptoms build through the working week and improve away from work, after a latent period of exposure.",
      answerLabel: "Occupational asthma (isocyanates)",
      rule: "Better on holiday: blame the job.",
    },
    q3: {
      kind: "investigation",
      stem: "A 29-year-old baker has had wheeze and a runny nose for eight months, better on days off. Spirometry in clinic on a Monday morning after a week of leave is normal.",
      lead: "Which investigation is most useful next?",
      options: [
        { text: "Serial peak flow recordings at work and away from work", why: "Correct. Shows the work-related pattern while he is still exposed." },
        { text: "High-resolution CT of the chest", why: "Looks for fibrosis; it does not show variable airflow obstruction.", errorType: "application" },
        { text: "Repeat spirometry after another week off", why: "Will be normal away from exposure and proves nothing.", errorType: "mechanism" },
        { text: "Chest radiograph", why: "Usually normal in asthma.", errorType: "knowledge" },
        { text: "Advise him to resign, then reassess", why: "Loses the chance to prove the link and his income before a diagnosis.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The diagnosis rests on showing that airflow obstruction tracks exposure, so measure it before exposure ends.",
      rule: "Measure peak flow at work and away before anything changes.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 58-year-old man who cut engineered stone worktops for 15 years is breathless. His chest radiograph shows small nodules in both upper zones and hilar lymph nodes with a thin rim of calcification.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Silicosis", why: "Correct. Upper-zone nodules with eggshell calcification of hilar nodes after silica exposure." },
        { text: "Asbestosis", why: "Lower-zone fibrosis, often with pleural plaques.", errorType: "discrimination" },
        { text: "Idiopathic pulmonary fibrosis", why: "Basal and subpleural, with no nodules or calcified nodes.", errorType: "discrimination" },
        { text: "Mesothelioma", why: "A pleural tumour with effusion or thickening, linked to asbestos.", errorType: "knowledge" },
        { text: "Farmer's lung", why: "Hypersensitivity pneumonitis from mouldy hay; wrong exposure.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Exposure plus zone gives the answer: silica and coal affect the upper zones, asbestos the lower.",
      rule: "Stone dust, upper zones, eggshell nodes: silicosis.",
    },
    q5: {
      kind: "management",
      stem: "A retired plumber has a chest radiograph for a cough that has since settled. It shows calcified pleural plaques on both sides. His lungs are otherwise clear and spirometry is normal.",
      lead: "What should he be told?",
      options: [
        { text: "The plaques show past asbestos exposure, are benign and need no treatment", why: "Correct. They mark exposure and do not turn into cancer." },
        { text: "The plaques are an early form of mesothelioma", why: "Plaques are not premalignant.", errorType: "knowledge" },
        { text: "He needs a pleural biopsy", why: "Typical calcified plaques need no biopsy.", errorType: "application" },
        { text: "He has asbestosis", why: "Asbestosis is fibrosis of the lung itself; his lungs and spirometry are normal.", errorType: "discrimination" },
        { text: "He should start oral prednisolone", why: "No inflammatory disease is present.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Plaques indicate exposure. The exposure, not the plaque, carries the raised risk of mesothelioma and lung cancer, so advise him to stop smoking and report new chest pain, breathlessness or weight loss.",
      rule: "Plaques mark exposure, not disease.",
    },
  },
  levels: {
    "Inhaled dust, fibres or sensitisers at work": { beginner: "Breathing in dust or fumes at work" },
    "Respirable particles reach the alveoli": { beginner: "The finest dust reaches the air sacs" },
    "Macrophages ingest particles and release fibrogenic signals": { beginner: "Cleaner cells swallow dust and call for scarring" },
    "Progressive lung fibrosis": { beginner: "The lungs slowly scar" },
    "Exertional breathlessness and cough": { beginner: "Breathless on effort, with a cough" },
    "Restrictive spirometry, low transfer factor, typical imaging": { beginner: "Tests show small, stiff lungs" },
    "Wheeze that improves away from work": { beginner: "Wheeze that eases on days off" },
    "Mesothelioma and lung cancer": { beginner: "Cancer many years later" },
    "Respiratory failure and cor pulmonale": { beginner: "Low oxygen and strain on the heart" },
  },
  enquiry: {
    opening: "Two men work side by side at the same coalface for thirty years. One retires with clear lungs and the other with massive fibrosis.",
    questions: [
      {
        question: "Why do only some workers with the same exposure develop disease?",
        status: "unknown",
        answer: {
          beginner: "Nobody fully knows. The amount of dust matters most, but people's lungs also differ in how well they clear dust and how strongly they scar.",
          student: "Cumulative dose is the strongest predictor, but measured exposure explains only part of the variation. Smoking, particle size and composition, clearance, and inherited differences in inflammatory and fibrotic responses are all thought to contribute.",
          advanced: "For sensitiser-induced asthma, atopy and some HLA types have been associated with particular agents, and beryllium disease has a well-described HLA association, but for most dust diseases no test predicts who is susceptible. This is why prevention relies on lowering exposure for everyone and on health surveillance, not on selecting resistant workers.",
        },
        discriminate: "Compare lung dust burden at post-mortem or on imaging between affected and unaffected workers with the same exposure records.",
        limits: "Historical exposure is poorly measured, and workers who become ill leave dusty jobs early, which distorts comparisons.",
        claims: ["RESP-OLD-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-OLD-010", text: "Particle deposition and clearance, macrophage injury and fibrogenesis, the patterns of coal worker's pneumoconiosis, silicosis and asbestosis, asbestos-related pleural disease and mesothelioma, mechanisms and agents of occupational asthma, lung function patterns, the link between silica and tuberculosis, and factors affecting susceptibility. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-OLD-001", text: "NICE NG12 (read 2026-12-19): refer on a suspected cancer pathway for mesothelioma if a chest X-ray suggests it. Offer an urgent direct access chest X-ray at 40 and over with 2 or more unexplained symptoms (cough, fatigue, breathlessness, chest pain, weight loss, appetite loss), or 1 or more if they have ever smoked or have been exposed to asbestos; consider one at 40 and over with finger clubbing or chest signs of pleural disease.", source: "nice-ng12", locator: "Recommendations 1.1.4 to 1.1.6", review: "unreviewed" },
    { id: "RESP-OLD-020", text: "Occupational history; chest radiograph, spirometry with transfer factor and high-resolution CT; serial peak flow at and away from work before leaving the job; specialist confirmation of occupational asthma; removal from exposure; smoking cessation, vaccination and rehabilitation; compensation advice including Industrial Injuries Disablement Benefit; employer reporting; referral of deaths to the coroner; management of mesothelioma. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
