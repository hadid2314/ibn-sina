import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Chronic obstructive pulmonary disease: stable disease and the acute exacerbation. Teaching draft, not clinically
 * reviewed. Written from general UK teaching; diagnostic thresholds, the inhaler pathway, oxygen criteria and
 * exacerbation treatment are not yet checked against NICE.
 */
export const chronicObstructivePulmonaryDiseaseCopd: TopicPage = {
  slug: "chronic-obstructive-pulmonary-disease-copd",
  vignette: {
    text:
      "A 67-year-old retired bus driver has smoked 20 cigarettes a day since he was 17. Over five years he has become breathless walking up the slope to the shops and now stops to rest on the flat. He coughs up grey sputum most mornings and has had two 'winter chests' treated with antibiotics and steroid tablets. His chest is barrel-shaped, he breathes out through pursed lips, and breath sounds are quiet with a scattered wheeze. After a bronchodilator his FEV1 is 48% of predicted and FEV1/FVC is 0.52.",
    question: "Why does breathing out take him so long, and why does the bronchodilator not fix it?",
    reveal:
      "Chronic obstructive pulmonary disease (COPD). Smoke has narrowed and scarred his small airways and destroyed alveolar walls, so the lungs have lost the elastic recoil that drives air out and holds the airways open. The airways collapse during expiration, trapping air. This structural damage is why the obstruction persists after a bronchodilator. Stopping smoking is the one step that slows the decline; inhaled bronchodilators, pulmonary rehabilitation and vaccination reduce symptoms and exacerbations.",
  },
  summary: {
    beginner:
      "COPD is long-term lung damage, nearly always from smoking. The small breathing tubes become narrow and clogged, and the air sacs break down into larger, baggy spaces. Air gets trapped, so breathing out is slow and hard work. People become steadily more breathless, cough up phlegm and have flare-ups, often in winter. The damage cannot be reversed, but stopping smoking slows it and inhalers and exercise programmes help people do more.",
    student:
      "Chronic obstructive pulmonary disease (COPD) is persistent airflow obstruction that is not fully reversible, caused mainly by smoking, combining small airway disease (chronic bronchitis) and parenchymal destruction (emphysema). Suspect it in people over 35 with a risk factor and exertional breathlessness, chronic cough, regular sputum or wheeze; confirm with post-bronchodilator spirometry showing FEV1/FVC below 0.7. Severity of obstruction is graded by FEV1 as a percentage of predicted. Management: stop smoking, vaccination, pulmonary rehabilitation, a short-acting bronchodilator, then a long-acting beta-2 agonist (LABA) with a long-acting muscarinic antagonist (LAMA), or LABA with inhaled corticosteroid (ICS) if there are asthmatic features, then triple therapy. Long-term oxygen therapy (LTOT) is assessed in chronic hypoxaemia. Exacerbations: bronchodilators, a short course of oral prednisolone, antibiotics if sputum is purulent, controlled oxygen aiming for saturation of 88 to 92% in those at risk of hypercapnia, and non-invasive ventilation (NIV) for persistent respiratory acidosis.",
    advanced:
      "FEV1 describes the obstruction but poorly predicts symptoms, exacerbation frequency or survival in an individual; hyperinflation, exacerbation history and comorbidity matter as much. The fixed ratio of 0.7 over-diagnoses older people and under-diagnoses the young because the ratio falls with normal ageing. 'Pink puffer' and 'blue bloater' are caricatures: most people have a mixture, and the old explanation that oxygen harms by removing 'hypoxic drive' is incomplete, since worsened ventilation-perfusion matching and the Haldane effect contribute substantially.",
  },
  normal: {
    beginner: "Breathing out at rest needs no effort: the stretchy lungs spring back like a balloon and push air out through open tubes.",
    student:
      "Quiet expiration is passive, driven by elastic recoil. Small airways have no cartilage and are held open by radial traction from the elastic alveolar walls attached around them. Proteases released by inflammatory cells are held in check by antiproteases such as alpha-1 antitrypsin.",
    advanced: "During forced expiration flow becomes effort-independent because airways compress dynamically downstream of the equal pressure point; recoil pressure sets the maximum flow.",
  },
  keyPoints: [
    "Smoker over 35 with progressive breathlessness, cough and sputum.",
    "Post-bronchodilator FEV1/FVC below 0.7 confirms persistent airflow obstruction.",
    "Stopping smoking is the most effective intervention at every stage.",
    "Inhalers: short-acting bronchodilator, then LABA with LAMA, or LABA with ICS if asthmatic features.",
    "At risk of hypercapnia: controlled oxygen, target saturation 88 to 92%, guided by blood gases.",
    "Exacerbation with persistent respiratory acidosis despite medical treatment: NIV.",
  ],
  mechanism: [
    {
      id: "smoke",
      kind: "trigger",
      label: "Tobacco smoke and other inhaled irritants",
      why: {
        beginner: "Years of breathing in smoke, or dust and fumes at work, irritate the lungs. A few people inherit a lack of a protective protein.",
        student: "Cigarette smoking is the main cause; occupational dusts, biomass fuel smoke and alpha-1 antitrypsin deficiency contribute. Risk rises with pack-years.",
      },
      claims: ["RESP-COPD-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Chronic neutrophil and macrophage inflammation",
      from: [{ id: "smoke", verb: "provokes", type: "causes" }],
      why: {
        beginner: "The lungs stay inflamed for years. White cells release enzymes that digest lung tissue.",
        student: "Macrophages, neutrophils and CD8 T cells release proteases and oxidants; smoke also inactivates antiproteases, tipping the balance towards tissue destruction.",
      },
      claims: ["RESP-COPD-010"],
    },
    {
      id: "airways",
      kind: "process",
      label: "Small airway narrowing and mucus hypersecretion",
      from: [{ id: "inflammation", verb: "remodels the airways:", type: "causes" }],
      why: {
        beginner: "The small tubes thicken, scar and make too much mucus.",
        student: "Goblet cell hyperplasia, mucous gland hypertrophy, wall fibrosis and loss of small airways (chronic bronchitis and bronchiolitis).",
      },
      claims: ["RESP-COPD-010"],
    },
    {
      id: "emphysema",
      kind: "process",
      label: "Alveolar wall destruction (emphysema)",
      from: [{ id: "inflammation", verb: "digests elastin, causing", type: "causes" }],
      predict: "The alveolar walls both exchange gas and hold the small airways open. What two things are lost when they are destroyed?",
      why: {
        beginner: "The walls between air sacs break down, leaving fewer, larger, floppy spaces with less surface for oxygen to cross.",
        student: "Loss of elastic recoil and of radial traction on small airways, plus a reduced surface area for gas exchange (low transfer factor). Centriacinar in smokers; panacinar in alpha-1 antitrypsin deficiency.",
      },
      claims: ["RESP-COPD-010"],
    },
    {
      id: "trapping",
      kind: "process",
      label: "Expiratory flow limitation and air trapping",
      from: [
        { id: "airways", verb: "raises resistance, causing", type: "causes" },
        { id: "emphysema", verb: "lets airways collapse, adding to", type: "worsens" },
      ],
      why: {
        beginner: "Narrow tubes that collapse on breathing out trap air in the lungs. The chest stays over-inflated and each breath is harder.",
        student: "Airways close early in expiration, giving hyperinflation that flattens the diaphragm and increases the work of breathing, worse on exertion when expiratory time shortens.",
      },
      claims: ["RESP-COPD-010"],
    },
    {
      id: "breathless",
      kind: "symptom",
      label: "Progressive breathlessness, cough and sputum",
      from: [
        { id: "trapping", verb: "is felt as", type: "causes" },
        { id: "airways", verb: "produces", type: "causes" },
      ],
      why: {
        beginner: "Breathlessness creeps up over years, first on hills and then on the flat, with a morning cough and phlegm.",
        student: "Persistent, progressive exertional breathlessness with chronic productive cough and wheeze; little day-to-day variation, unlike asthma.",
      },
      claims: ["RESP-COPD-010"],
    },
    {
      id: "spirometry",
      kind: "lab",
      label: "Post-bronchodilator FEV1/FVC below 0.7",
      from: [{ id: "trapping", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "A blowing test shows that air comes out slowly, and that a reliever does not put this right.",
        student: "FEV1 falls more than FVC, and the obstruction persists after a bronchodilator. Lung volumes are raised and transfer factor is reduced in emphysema.",
      },
      claims: ["RESP-COPD-010"],
    },
    {
      id: "gas",
      kind: "process",
      label: "V/Q mismatch: hypoxaemia and hypercapnia",
      from: [
        { id: "airways", verb: "under-ventilates perfused lung, causing", type: "causes" },
        { id: "emphysema", verb: "wastes ventilation, adding to", type: "worsens" },
      ],
      why: {
        beginner: "Air and blood no longer meet properly, so oxygen falls. In advanced disease carbon dioxide builds up as well.",
        student: "Ventilation-perfusion mismatch causes hypoxaemia; when the load on the respiratory muscles exceeds their capacity, alveolar hypoventilation causes chronic hypercapnia with renal bicarbonate retention.",
      },
      claims: ["RESP-COPD-010"],
    },
    {
      id: "cor",
      kind: "complication",
      label: "Pulmonary hypertension, cor pulmonale and respiratory failure",
      from: [{ id: "gas", verb: "through hypoxic vasoconstriction leads to", type: "risk" }],
      why: {
        beginner: "Low oxygen makes the lung blood vessels tighten. The right side of the heart strains against them and eventually fails, causing swollen ankles.",
        student: "Chronic hypoxic pulmonary vasoconstriction and vascular remodelling raise pulmonary artery pressure, causing right ventricular hypertrophy and failure; secondary polycythaemia may develop. Exacerbations precipitate acute-on-chronic type 2 respiratory failure.",
      },
      claims: ["RESP-COPD-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Cigarette smoking", "Occupational dust and fumes", "Biomass fuel smoke", "Alpha-1 antitrypsin deficiency"] },
    { label: "Assessment", items: ["Post-bronchodilator spirometry", "MRC breathlessness scale", "Exacerbation frequency", "Chest X-ray", "Full blood count", "Body mass index"] },
    { label: "For everyone", items: ["Stopping smoking", "Influenza and pneumococcal vaccination", "Pulmonary rehabilitation", "Self-management plan", "Inhaler technique"] },
    { label: "Inhaled treatment", items: ["Short-acting bronchodilator", "LABA with LAMA", "LABA with ICS if asthmatic features", "Triple therapy"] },
    { label: "Advanced disease", items: ["Long-term oxygen therapy", "Home NIV", "Lung volume reduction", "Transplant", "Palliative care"] },
    { label: "Exacerbation", items: ["Bronchodilators", "Oral prednisolone", "Antibiotic if purulent sputum", "Controlled oxygen", "NIV"] },
  ],
  presentation: {
    symptoms: [
      { text: "Exertional breathlessness that progresses over years", node: "breathless", presents: ["breathlessness"] },
      { text: "Chronic cough with regular sputum, and frequent winter 'bronchitis'", node: "airways", presents: ["cough"] },
      { text: "Wheeze", node: "trapping", presents: ["wheeze"] },
      { text: "Weight loss, fatigue and ankle swelling in advanced disease", node: "cor", presents: ["weight-loss", "peripheral-oedema-and-ankle-swelling"] },
    ],
    signs: [
      { text: "Hyperinflated chest, pursed-lip breathing, use of accessory muscles", node: "trapping" },
      { text: "Quiet breath sounds, prolonged expiration, wheeze", node: "emphysema" },
      { text: "Cyanosis; flapping tremor and drowsiness with carbon dioxide retention", node: "gas", presents: ["cyanosis"] },
      { text: "Raised jugular venous pressure, peripheral oedema and a right ventricular heave in cor pulmonale", node: "cor" },
      { text: "Clubbing is not a feature: if present, look for lung cancer or bronchiectasis", node: "smoke" },
    ],
    labs: [
      { text: "Post-bronchodilator FEV1/FVC below 0.7", node: "spirometry" },
      { text: "Chest X-ray: hyperinflation, flat diaphragms, bullae", node: "trapping" },
      { text: "Full blood count: polycythaemia in chronic hypoxaemia", node: "cor" },
      { text: "Blood gas in advanced disease: low PaO2, raised PaCO2 with raised bicarbonate", node: "gas" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Post-bronchodilator spirometry",
        shows: {
          beginner: "Confirms that air leaves the lungs too slowly even after a reliever.",
          student: "FEV1/FVC below 0.7 confirms persistent airflow obstruction; FEV1 as a percentage of predicted grades it (80% or more mild, 50 to 79% moderate, 30 to 49% severe, below 30% very severe).",
        },
        node: "spirometry",
        claims: ["RESP-COPD-001"],
      },
      { test: "Chest X-ray and full blood count at diagnosis; body mass index", shows: "Excludes other disease such as lung cancer; identifies anaemia or polycythaemia.", node: "trapping", claims: ["RESP-COPD-001"] },
    ],
    confirmatory: [
      { test: "Pulse oximetry; in hospital with an exacerbation, arterial blood gases (recording the inspired oxygen), chest X-ray, ECG, full blood count, urea and electrolytes, theophylline level if taking it, sputum culture if purulent and blood cultures if febrile", shows: "Hypoxaemia and hypercapnia; in an exacerbation pH identifies who needs NIV.", node: "gas", claims: ["RESP-COPD-003", "RESP-COPD-020"] },
      { test: "Alpha-1 antitrypsin level in early-onset disease, minimal smoking history or a family history", shows: "An inherited cause with implications for relatives.", node: "smoke", claims: ["RESP-COPD-001"] },
    ],
    definitive: [
      { test: "CT of the chest and transfer factor when symptoms seem out of proportion to spirometry or surgery is considered", shows: "Extent and distribution of emphysema, bullae, bronchiectasis or another diagnosis.", node: "emphysema", claims: ["RESP-COPD-001"] },
      { test: "ECG and echocardiography if cor pulmonale is suspected", shows: "Right heart strain and pulmonary hypertension.", node: "cor", claims: ["RESP-COPD-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exacerbation: more short-acting bronchodilator (nebuliser or hand-held inhaler; drive the nebuliser with air if hypercapnic or acidotic); prednisolone 30 mg daily for 5 days for anyone admitted, or in the community if breathlessness interferes with daily activities; consider an antibiotic guided by sputum change, severity and risk (amoxicillin, doxycycline or clarithromycin for 5 days first line)", claims: ["RESP-COPD-002", "RESP-COPD-003"] },
      { action: "Controlled oxygen to an individualised target, usually 88 to 92% through a Venturi mask in people at risk of hypercapnic respiratory failure, adjusted to arterial blood gases", claims: ["RESP-COPD-003", "RESP-COPD-020"] },
      { action: "NIV is the treatment of choice for persistent hypercapnic respiratory failure despite optimal medical treatment, in a dedicated setting with an agreed ceiling of care; doxapram only if NIV is unavailable or inappropriate", claims: ["RESP-COPD-003"] },
    ],
    firstLine: [
      { action: "Offer help to stop smoking at every opportunity; influenza and pneumococcal vaccination; pulmonary rehabilitation for those limited by breathlessness; a self-management plan", claims: ["RESP-COPD-001"] },
      { action: "A short-acting beta-2 agonist or short-acting muscarinic antagonist as needed for breathlessness", claims: ["RESP-COPD-001"] },
    ],
    definitive: [
      { action: "Still breathless or exacerbating, no asthmatic features: LABA with LAMA", claims: ["RESP-COPD-001"] },
      { action: "Asthmatic features or features suggesting steroid responsiveness (previous asthma or atopy, raised eosinophils, substantial variation in FEV1 or peak flow): LABA with ICS", claims: ["RESP-COPD-001"] },
      { action: "Continuing symptoms or exacerbations: triple therapy with LABA, LAMA and ICS, reviewing the benefit and the risk of pneumonia with ICS", claims: ["RESP-COPD-001"] },
    ],
    escalation: [
      { action: "Assess for long-term oxygen therapy, used for at least 15 hours a day, in stable non-smokers with PaO2 below 7.3 kPa, or below 8 kPa with polycythaemia, peripheral oedema or pulmonary hypertension, confirmed on two blood gases at least three weeks apart", claims: ["RESP-COPD-001"] },
      { action: "Specialist options: prophylactic azithromycin for frequent exacerbations, lung volume reduction, home NIV, transplant assessment", claims: ["RESP-COPD-001"] },
      { action: "Palliative care for refractory breathlessness in advanced disease, and advance care planning", claims: ["RESP-COPD-020"] },
    ],
  },
  reasoning: [
    { answer: "Elastic recoil drives passive expiration and holds the small airways open." },
    { answer: "Smoke-driven inflammation narrows small airways and destroys alveolar walls." },
    { answer: "Airways collapse in expiration, trapping air; gas exchange fails, and chronic hypoxia strains the right heart." },
    { answer: "A smoker over 35 with progressive breathlessness, chronic cough and sputum, and winter exacerbations." },
    { answer: "Asthma, heart failure, bronchiectasis, lung cancer, interstitial lung disease, tuberculosis, anaemia." },
    { answer: "Drowsiness, confusion, flapping tremor, worsening hypoxaemia or acidosis in an exacerbation; haemoptysis, weight loss or clubbing suggesting cancer." },
    { answer: "Remove the cause, reduce air trapping with bronchodilators, recondition with rehabilitation, prevent exacerbations and correct chronic hypoxaemia." },
    { answer: "Asthmatic features favour ICS; hypercapnia limits oxygen; respiratory acidosis prompts NIV; continued smoking rules out LTOT." },
  ],
  twist: {
    change: "During an exacerbation the same man is given high-flow oxygen through a reservoir mask in the ambulance. On arrival his saturation is 99%, he is drowsy and his blood gas shows pH 7.24 and PaCO2 9.8 kPa.",
    consequence: "Uncontrolled oxygen has worsened hypercapnia. Reduce oxygen stepwise to a target saturation of 88 to 92% (do not remove it abruptly), continue bronchodilators and steroid, and start NIV if the acidosis persists.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why destruction of alveolar walls in emphysema causes airflow obstruction, even though the airways themselves may not be narrowed.",
      prompt: "What normally holds the small airways open during expiration?",
      keyPoints: ["Alveolar walls provide elastic recoil", "Their attachments exert radial traction on small airways", "Loss of recoil reduces driving pressure", "Unsupported airways collapse during expiration", "Air is trapped and the lungs hyperinflate"],
      model: "Small airways lack cartilage and are tethered open by the elastic alveolar walls around them. Emphysema destroys those walls, removing both the recoil pressure that drives air out and the traction that keeps airways patent. During expiration the airways collapse early, limiting flow and trapping air.",
      rule: "Lose the elastic, lose the airway support.",
    },
    q2: {
      kind: "recognition",
      stem: "A 61-year-old with a 45 pack-year history has two years of worsening exertional breathlessness and a daily productive cough. Post-bronchodilator FEV1/FVC is 0.58 and FEV1 is 62% of predicted.",
      prompt: "What is the diagnosis and how severe is the airflow obstruction?",
      keyPoints: ["Risk factor and typical symptoms", "Age over 35", "Post-bronchodilator ratio below 0.7", "FEV1 50 to 79% of predicted is moderate"],
      model: "COPD with moderate airflow obstruction: typical symptoms in a smoker, a post-bronchodilator FEV1/FVC below 0.7 and an FEV1 between 50 and 79% of predicted.",
      answerLabel: "COPD, moderate obstruction",
      rule: "Symptoms plus risk plus a fixed ratio below 0.7.",
    },
    q3: {
      kind: "management",
      stem: "A 70-year-old with COPD is admitted with an exacerbation. After an hour of nebulised bronchodilators, oral prednisolone, antibiotics and controlled oxygen his blood gas shows pH 7.28, PaCO2 8.9 kPa and PaO2 7.6 kPa. He is alert.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Non-invasive ventilation", why: "Correct. Persistent respiratory acidosis despite optimal medical treatment." },
        { text: "Increase oxygen to 15 litres per minute by reservoir mask", why: "Risks worsening hypercapnia.", errorType: "mechanism" },
        { text: "Remove oxygen altogether", why: "Causes dangerous hypoxaemia; oxygen should be controlled, not stopped.", errorType: "application" },
        { text: "Intravenous aminophylline before anything else", why: "At most an adjunct; must not delay ventilatory support.", errorType: "sequencing" },
        { text: "Immediate intubation", why: "Reserved for NIV failure or contraindication, such as inability to protect the airway.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "NIV supports ventilation, lowers PaCO2 and reduces the need for intubation in acidotic hypercapnic exacerbations.",
      rule: "Acidotic and hypercapnic after medical treatment: NIV.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 64-year-old with COPD remains breathless despite using a salbutamol inhaler correctly. He has no history of asthma or atopy, a normal eosinophil count and little variation in peak flow. He stopped smoking last year.",
      lead: "Which inhaled treatment should be added?",
      options: [
        { text: "LABA with LAMA", why: "Correct. Dual long-acting bronchodilation when there are no asthmatic features." },
        { text: "LABA with ICS", why: "Chosen when asthmatic features suggest steroid responsiveness.", errorType: "discrimination" },
        { text: "ICS alone", why: "Not used as monotherapy in COPD.", errorType: "knowledge" },
        { text: "Long-term oral prednisolone", why: "Harm outweighs benefit as maintenance.", errorType: "application" },
        { text: "Long-term oxygen therapy", why: "Given for chronic hypoxaemia, not for breathlessness alone.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "The choice at this step depends on whether asthmatic features are present.",
      rule: "No asthmatic features: two bronchodilators.",
    },
    q5: {
      kind: "investigation",
      stem: "A 58-year-old ex-smoker with stable severe COPD has oxygen saturation of 90% on air in clinic and ankle oedema.",
      lead: "Which assessment determines whether he should have long-term oxygen therapy?",
      options: [
        { text: "Arterial blood gases on two occasions at least three weeks apart when stable", why: "Correct. LTOT is decided on confirmed chronic hypoxaemia." },
        { text: "A single pulse oximetry reading", why: "Screens for who needs gases but does not decide.", errorType: "threshold" },
        { text: "FEV1 below 30% of predicted", why: "Spirometry does not define the need for oxygen.", errorType: "knowledge" },
        { text: "Severity of breathlessness on the MRC scale", why: "Breathlessness without hypoxaemia is not an indication.", errorType: "application" },
        { text: "A blood gas taken during an exacerbation", why: "Must be measured in a stable state.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "LTOT improves survival in chronic hypoxaemia when used for at least 15 hours a day. It is not offered to people who continue to smoke because of the fire risk.",
      rule: "LTOT is prescribed on stable blood gases.",
    },
  },
  levels: {
    "Tobacco smoke and other inhaled irritants": { beginner: "Years of smoke or dust" },
    "Chronic neutrophil and macrophage inflammation": { beginner: "The lungs stay inflamed" },
    "Small airway narrowing and mucus hypersecretion": { beginner: "Small tubes narrow and clog" },
    "Alveolar wall destruction (emphysema)": { beginner: "Air sacs break down" },
    "Expiratory flow limitation and air trapping": { beginner: "Air gets trapped on breathing out" },
    "Progressive breathlessness, cough and sputum": { beginner: "Breathlessness, cough and phlegm that slowly worsen" },
    "Post-bronchodilator FEV1/FVC below 0.7": { beginner: "A blowing test shows slow airflow" },
    "V/Q mismatch: hypoxaemia and hypercapnia": { beginner: "Oxygen falls and carbon dioxide builds up" },
    "Pulmonary hypertension, cor pulmonale and respiratory failure": { beginner: "The heart strains and the lungs can fail" },
  },
  enquiry: {
    opening: "For decades students were taught that oxygen is dangerous in COPD because it 'switches off the hypoxic drive to breathe'.",
    questions: [
      {
        question: "Why does carbon dioxide rise when some people with COPD are given too much oxygen?",
        status: "established",
        answer: {
          beginner: "Extra oxygen sends blood back to badly ventilated parts of the lung, where carbon dioxide cannot be blown off. Slower breathing is only a small part of the story.",
          student: "Three mechanisms act together: oxygen reverses hypoxic pulmonary vasoconstriction, so blood flows to poorly ventilated units and ventilation-perfusion matching worsens; oxygenated haemoglobin carries less carbon dioxide (the Haldane effect); and ventilation falls modestly.",
          advanced: "Studies measuring ventilation during oxygen administration found that minute ventilation falls only briefly and partly recovers while PaCO2 continues to rise, which places most of the effect on increased dead space and the Haldane effect. The relative contributions vary between patients.",
        },
        discriminate: "Measuring minute ventilation alongside PaCO2 during oxygen therapy separates reduced drive from worsened gas exchange.",
        limits: "Physiological studies were small and in selected patients during exacerbations.",
        claims: ["RESP-COPD-010"],
      },
    ],
  },
  sources: [S.ng115, S.ng114, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-COPD-010", text: "Elastic recoil and airway tethering, causes of COPD, protease-antiprotease imbalance, small airway disease and emphysema, expiratory flow limitation and hyperinflation, spirometric pattern, ventilation-perfusion mismatch and chronic hypercapnia, hypoxic vasoconstriction and cor pulmonale, clinical features and differentials, and the mechanisms of oxygen-induced hypercapnia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-COPD-001", text: "Suspect COPD over 35 with a risk factor (generally smoking) and exertional breathlessness, chronic cough, regular sputum, frequent winter bronchitis or wheeze; confirm with post-bronchodilator spirometry (FEV1/FVC below 0.7; severity by FEV1 % predicted: 80% or more stage 1, 50 to 79% stage 2, 30 to 49% stage 3, below 30% stage 4). At diagnosis: chest radiograph, full blood count, BMI. Alpha-1 antitrypsin if early onset, minimal smoking or family history; CT and TLCO if symptoms disproportionate; ECG, natriuretic peptides and echocardiogram if cardiac disease or pulmonary hypertension suspected. Smoking cessation at every opportunity, pneumococcal and annual flu vaccination, pulmonary rehabilitation (usually MRC 3 and above). Short-acting bronchodilators first; then LAMA+LABA without asthmatic/steroid-responsive features, or consider LABA+ICS with them; LAMA+LABA+ICS for continued symptoms, a severe exacerbation or 2 moderate exacerbations a year (3-month trial when added for symptoms on LAMA+LABA). Long-term oxygen: consider in non-smokers with stable PaO2 below 7.3 kPa, or 7.3 to 8 kPa with polycythaemia, oedema or pulmonary hypertension, assessed on 2 blood gases at least 3 weeks apart; at least 15 hours a day; not for people who keep smoking. Consider azithromycin prophylaxis (non-smokers, frequent exacerbations) after sputum culture, CT, ECG and LFTs.", source: "nice-ng115", locator: "Recommendations 1.1.1, 1.1.5, 1.1.15 to 1.1.16, 1.1.26, 1.2.3, 1.2.6, 1.2.10 to 1.2.16, 1.2.45 to 1.2.47, 1.2.58 to 1.2.63, 1.2.83, 1.2.87", review: "unreviewed" },
    { id: "RESP-COPD-002", text: "Consider an antibiotic for an exacerbation after weighing sputum change, severity, hospital need, history, previous cultures and resistance risk; first-choice oral amoxicillin, doxycycline or clarithromycin for 5 days; switch class if no improvement after 2 to 3 days.", source: "nice-ng114", locator: "Recommendations 1.1.2, 1.2.1, 1.2.2, table 1", review: "unreviewed" },
    { id: "RESP-COPD-003", text: "Exacerbations: hospital investigations (chest X-ray, arterial gases with inspired oxygen, ECG, FBC, U&E, theophylline level, sputum culture if purulent, blood cultures if febrile); nebuliser or hand-held inhaler, driven by air if hypercapnic or acidotic; oral corticosteroid for all admitted and for community exacerbations limiting daily activity, as prednisolone 30 mg daily for 5 days; oxygen to an individualised target; NIV as treatment of choice for persistent hypercapnic failure despite optimal therapy; doxapram only when NIV unavailable or inappropriate; spirometry before discharge.", source: "nice-ng115", locator: "Recommendations 1.3.3, 1.3.8, 1.3.11, 1.3.13, 1.3.14, 1.3.16, 1.3.25, 1.3.27, 1.3.29 to 1.3.32, 1.3.41", review: "unreviewed" },
    { id: "RESP-COPD-020", text: "The 88 to 92% saturation target, lung volume reduction, transplant and palliative options. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
