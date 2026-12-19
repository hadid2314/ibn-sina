import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Asthma-COPD overlap. Teaching draft, not clinically reviewed.
 * Written from general UK teaching on the fast pass; investigation and management are not yet checked
 * against NICE or other UK guidance. Asthma and COPD have their own pages.
 */
export const asthmaChronicObstructivePulmonaryDiseaseCopdOverlap: TopicPage = {
  slug: "asthma-chronic-obstructive-pulmonary-disease-copd-overlap",
  vignette: {
    text:
      "A 58-year-old man who has smoked since his teens is breathless walking uphill and coughs up grey sputum most mornings. He had wheezy episodes and eczema as a child and still gets hay fever. His breathing is noticeably worse some weeks than others and wakes him at night in the pollen season. Spirometry shows an FEV1/FVC ratio of 0.58; after salbutamol his FEV1 rises by 450 mL but the ratio stays below 0.7. His blood eosinophil count is raised.",
    question: "Why does his airflow improve so much with salbutamol and yet never return to normal?",
    reveal:
      "Asthma-COPD overlap. He has two processes in the same airways: an allergic, eosinophilic inflammation with twitchy smooth muscle that relaxes with a bronchodilator, and smoking-related narrowing and loss of elastic support that does not. The reversible part explains the large response and the variability; the fixed part explains why obstruction persists. This matters for treatment: his regular inhaler must contain an inhaled corticosteroid, and a long-acting bronchodilator is never given to him without one.",
  },
  summary: {
    beginner:
      "Some people have features of both asthma and chronic obstructive pulmonary disease. Their airways are permanently narrowed, usually from smoking, but also become more inflamed and tighter at times, as in asthma. They are breathless and wheezy, with good and bad spells. Recognising the mix matters because a steroid inhaler helps the asthma part, while stopping smoking and long-acting airway openers help the rest.",
    student:
      "Asthma-chronic obstructive pulmonary disease (COPD) overlap describes persistent airflow limitation (post-bronchodilator ratio of forced expiratory volume in one second to forced vital capacity, FEV1/FVC, below 0.7) in someone who also has asthmatic features: a previous secure diagnosis of asthma or atopy, a raised blood eosinophil count, substantial variation in FEV1 over time (at least 400 mL) or substantial diurnal peak flow variation (at least 20%). It is a description, not a separate disease. Typical patient: over 40, a smoker or ex-smoker, with onset or allergy in earlier life. These features predict steroid responsiveness, so maintenance treatment includes an inhaled corticosteroid (ICS) with a long-acting beta-2 agonist (LABA), adding a long-acting muscarinic antagonist (LAMA) if needed. Never use a LABA without an ICS where asthma is present. Otherwise manage as COPD: smoking cessation, vaccination, pulmonary rehabilitation, and prompt treatment of exacerbations.",
    advanced:
      "The label is contested and international strategy documents have moved away from treating overlap as a distinct entity, preferring to name both diagnoses and treat identifiable traits: eosinophilic inflammation, bronchodilator reversibility, fixed obstruction, emphysema, frequent exacerbations. Long-standing asthma alone can produce fixed obstruction through remodelling, and some smokers with COPD have eosinophilic inflammation without any asthma history, so the two routes into 'overlap' are biologically different.",
  },
  normal: {
    beginner:
      "Air moves in and out through branching tubes that are held open by the stretchy lung around them. A healthy person can blow out most of their breath within one second.",
    student:
      "Airway calibre depends on smooth muscle tone, wall thickness, luminal secretions and radial traction from elastic alveolar attachments. In health the FEV1/FVC ratio is well above 0.7 and FEV1 changes little after a bronchodilator.",
    advanced:
      "Small airways under 2 mm contribute little to total resistance in health, so considerable disease there is silent on spirometry; the ratio also falls with normal ageing, which is why a fixed threshold over-diagnoses obstruction in older people.",
  },
  keyPoints: [
    "Fixed obstruction plus asthmatic features: treat both.",
    "Asthmatic features: past asthma or atopy, raised eosinophils, large variation in FEV1 or peak flow.",
    "Maintenance includes an inhaled corticosteroid; never a LABA alone.",
    "Stopping smoking is still the intervention that changes the course.",
    "Exacerbations are more frequent than in either condition alone.",
    "It is a description of a mixed picture, not a separate disease.",
  ],
  mechanism: [
    {
      id: "exposures",
      kind: "trigger",
      label: "Atopy or asthma, plus tobacco smoke",
      why: {
        beginner: "An allergic tendency or childhood asthma, and years of smoking or other fumes, act on the same airways.",
        student: "Either a person with asthma who smokes, or long-standing asthma with remodelling, or a smoker with COPD who has eosinophilic airway inflammation. Biomass smoke and occupational dusts count as exposures.",
      },
      claims: ["RESP-ACO-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Mixed eosinophilic and neutrophilic airway inflammation",
      from: [{ id: "exposures", verb: "together drive", type: "causes" }],
      why: {
        beginner: "Two kinds of inflammation are present: the allergic kind seen in asthma and the irritant kind caused by smoke.",
        student: "Type 2 inflammation (eosinophils, interleukin-4, -5 and -13) alongside neutrophil and macrophage inflammation with protease release. Smoking also blunts the response to corticosteroids.",
      },
      claims: ["RESP-ACO-010"],
    },
    {
      id: "variable",
      kind: "process",
      label: "Variable bronchoconstriction and hyperresponsiveness",
      from: [{ id: "inflammation", verb: "through its type 2 arm causes", type: "causes" }],
      why: {
        beginner: "The muscle around the airways is twitchy and tightens with triggers such as pollen, cold air or infections, then relaxes again.",
        student: "Smooth muscle contraction, mucosal oedema and mucus that change over hours to days and reverse with bronchodilators and steroids.",
      },
      claims: ["RESP-ACO-010"],
    },
    {
      id: "fixed",
      kind: "process",
      label: "Fixed narrowing: small airway fibrosis and emphysema",
      from: [{ id: "inflammation", verb: "through its smoke-driven arm and remodelling causes", type: "causes" }],
      why: {
        beginner: "Smoke scars the small tubes and destroys the stretchy walls that hold them open, and this does not reverse.",
        student: "Peribronchiolar fibrosis, goblet cell hyperplasia, loss of alveolar attachments and elastic recoil, and in chronic asthma subepithelial fibrosis and smooth muscle hypertrophy.",
      },
      claims: ["RESP-ACO-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Breathlessness, wheeze and cough that vary from day to day",
      from: [
        { id: "variable", verb: "adds variability to", type: "causes" },
        { id: "fixed", verb: "gives a constant background of", type: "causes" },
      ],
      why: {
        beginner: "There is always some breathlessness on effort, with spells of worse wheeze, night symptoms and chest tightness on top.",
        student: "Persistent exertional breathlessness and productive cough as in COPD, with nocturnal symptoms, trigger-related wheeze and good and bad days as in asthma.",
      },
      claims: ["RESP-ACO-010"],
    },
    {
      id: "spirometry",
      kind: "lab",
      label: "FEV1/FVC below 0.7 after bronchodilator, with a large FEV1 response",
      from: [
        { id: "fixed", verb: "keeps the ratio low, and", type: "reveals" },
        { id: "variable", verb: "produces the reversibility seen in", type: "reveals" },
      ],
      predict: "If part of the narrowing is muscle spasm and part is scarring, what will spirometry show before and after salbutamol?",
      why: {
        beginner: "The blowing test improves a lot after a reliever but still does not reach normal.",
        student: "Obstruction persists after bronchodilator (the COPD criterion) yet FEV1 improves substantially or varies over time (the asthmatic feature).",
      },
      claims: ["RESP-ACO-020"],
    },
    {
      id: "eosinophils",
      kind: "lab",
      label: "Raised blood eosinophils or exhaled nitric oxide",
      from: [{ id: "inflammation", verb: "is reflected in", type: "reveals" }],
      why: {
        beginner: "A blood or breath test can show the allergic type of inflammation, which responds to steroid inhalers.",
        student: "Markers of type 2 inflammation that predict benefit from inhaled corticosteroids. Fractional exhaled nitric oxide is lowered by current smoking, so it can mislead.",
      },
      claims: ["RESP-ACO-020"],
    },
    {
      id: "exacerbations",
      kind: "complication",
      label: "Frequent exacerbations and faster loss of lung function",
      from: [
        { id: "inflammation", verb: "flares with infection or allergen, causing", type: "risk" },
        { id: "fixed", verb: "leaves little reserve, worsening", type: "worsens" },
      ],
      why: {
        beginner: "Flare-ups come more often and are harder to recover from because the lungs have less in reserve.",
        student: "People with both sets of features have more exacerbations, worse health status and more admissions than those with either alone; severe episodes can cause hypercapnic respiratory failure.",
      },
      claims: ["RESP-ACO-010"],
    },
  ],
  mindMap: [
    { label: "COPD features", items: ["Age over 40", "Smoking history", "Persistent exertional breathlessness", "Chronic productive cough", "Post-bronchodilator FEV1/FVC below 0.7"] },
    { label: "Asthmatic features", items: ["Previous asthma or atopy", "Raised blood eosinophils", "FEV1 variation of at least 400 mL", "Diurnal peak flow variation of at least 20%", "Night-time and trigger-related symptoms"] },
    { label: "Tests", items: ["Post-bronchodilator spirometry", "Peak flow diary", "Full blood count with eosinophils", "Exhaled nitric oxide", "Chest radiograph"] },
    { label: "Maintenance", items: ["Stop smoking", "ICS with LABA", "Add LAMA", "Short-acting reliever", "Vaccination", "Pulmonary rehabilitation"] },
    { label: "Pitfalls", items: ["LABA without ICS", "Pneumonia risk with ICS", "Poor inhaler technique", "Missing heart failure or bronchiectasis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Exertional breathlessness that is always present but clearly worse at times", node: "symptoms", presents: ["breathlessness"] },
      { text: "Wheeze and chest tightness with triggers, at night or in the early morning", node: "variable", presents: ["wheeze"] },
      { text: "Chronic cough, often with sputum", node: "fixed", presents: ["cough"] },
      { text: "History of childhood asthma, eczema or hay fever, with a smoking history", node: "exposures" },
      { text: "Repeated flare-ups needing steroid tablets or antibiotics", node: "exacerbations" },
    ],
    signs: [
      { text: "Expiratory wheeze and prolonged expiration", node: "variable" },
      { text: "Hyperinflated chest, reduced breath sounds in more advanced disease", node: "fixed" },
      { text: "During an exacerbation: tachypnoea, accessory muscle use, cyanosis, drowsiness or flapping tremor if retaining carbon dioxide", node: "exacerbations", presents: ["cyanosis"] },
    ],
    labs: [
      { text: "Post-bronchodilator FEV1/FVC below 0.7 with a large FEV1 improvement or variation over time", node: "spirometry", claims: ["RESP-ACO-002", "RESP-ACO-020"] },
      { text: "Raised blood eosinophil count; exhaled nitric oxide may be raised", node: "eosinophils", claims: ["RESP-ACO-020"] },
      { text: "Peak flow diary showing diurnal variation", node: "variable" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Post-bronchodilator spirometry",
        shows: {
          beginner: "Shows that the airways are narrowed and stay partly narrowed even after a reliever.",
          student: "A ratio below 0.7 after bronchodilator confirms persistent obstruction. Compare with pre-bronchodilator or earlier results to see the size of the FEV1 change.",
        },
        node: "spirometry",
        claims: ["RESP-ACO-001", "RESP-ACO-020"],
      },
      { test: "Full blood count with eosinophil count; chest radiograph; body mass index", shows: "Eosinophilia supports steroid responsiveness; the radiograph looks for hyperinflation and excludes other disease, including lung cancer; polycythaemia or anaemia may be found.", node: "eosinophils", claims: ["RESP-ACO-001", "RESP-ACO-020"] },
    ],
    confirmatory: [
      { test: "Serial peak flow diary and repeat spirometry over time", shows: "Diurnal variation of at least 20% or FEV1 variation of at least 400 mL are asthmatic features.", node: "variable", claims: ["RESP-ACO-002", "RESP-ACO-020"] },
      { test: "Fractional exhaled nitric oxide where available", shows: "Supports type 2 inflammation; interpret with care in current smokers.", node: "eosinophils", claims: ["RESP-ACO-002", "RESP-ACO-020"] },
    ],
    definitive: [
      { test: "Specialist assessment when the picture is unclear: full lung function with gas transfer, CT of the chest, and tests for alternative diagnoses", shows: "Reduced gas transfer and emphysema on CT favour a COPD component; normal gas transfer favours asthma. Also excludes bronchiectasis and heart failure.", node: "fixed", claims: ["RESP-ACO-020"] },
    ],
  },
  management: {
    immediate: [
      {
        action: "Exacerbation: increase short-acting bronchodilators, give a short course of oral prednisolone, add antibiotics if sputum is purulent or there are signs of pneumonia",
        detail: "In hospital, give controlled oxygen aiming for saturations of 88 to 92% if at risk of hypercapnia, nebulised bronchodilators, and check arterial blood gases; non-invasive ventilation for persistent acidotic hypercapnic failure.",
        claims: ["RESP-ACO-020"],
      },
    ],
    firstLine: [
      { action: "Help to stop smoking at every contact; influenza, pneumococcal and other recommended vaccinations; check and teach inhaler technique", claims: ["RESP-ACO-020"] },
      { action: "Short-acting bronchodilator for relief, and regular maintenance that includes an inhaled corticosteroid with a long-acting beta-2 agonist", claims: ["RESP-ACO-001", "RESP-ACO-020"] },
      { action: "Do not give a long-acting beta-2 agonist without an inhaled corticosteroid to anyone with asthma", claims: ["RESP-ACO-020"] },
    ],
    definitive: [
      { action: "If still breathless or exacerbating: add a long-acting muscarinic antagonist (triple inhaled therapy), preferably in a single device", claims: ["RESP-ACO-001", "RESP-ACO-020"] },
      { action: "Pulmonary rehabilitation for functional limitation; written self-management plan with early treatment of exacerbations; treat rhinitis, reflux and other comorbidities", claims: ["RESP-ACO-020"] },
      { action: "Review inhaled corticosteroid benefit against pneumonia risk, using the lowest dose that controls symptoms and exacerbations", claims: ["RESP-ACO-020"] },
    ],
    escalation: [
      { action: "Refer to a respiratory specialist for diagnostic doubt, frequent exacerbations despite triple therapy, or rapid decline; options include assessment for biological therapy in eosinophilic disease, long-term oxygen if persistently hypoxaemic, and review for other causes", claims: ["RESP-ACO-020"] },
    ],
  },
  reasoning: [
    { answer: "Airways are held open by elastic recoil and relaxed smooth muscle, so most of a breath can be exhaled in one second." },
    { answer: "Allergic inflammation makes the airways twitchy while smoke scars small airways and destroys their elastic support." },
    { answer: "Obstruction has a reversible part and a fixed part, with frequent exacerbations and progressive loss of function." },
    { answer: "A smoker over 40 with persistent breathlessness and cough, plus variable wheeze, night symptoms and an atopic or asthma history." },
    { answer: "COPD alone, asthma alone with poor control, heart failure, bronchiectasis, lung cancer, vocal cord dysfunction." },
    { answer: "Silent chest, exhaustion, confusion, cyanosis or rising carbon dioxide in an exacerbation; haemoptysis or weight loss suggesting cancer." },
    { answer: "Treat the steroid-responsive inflammation with an inhaled corticosteroid, the fixed obstruction with long-acting bronchodilators, and remove the cause by stopping smoking." },
    { answer: "Absence of asthmatic features moves first-line maintenance to dual bronchodilators without a steroid; recurrent pneumonia prompts review of the steroid." },
  ],
  twist: {
    change: "The same man has no history of asthma or atopy, a normal eosinophil count, and his FEV1 rises by only 80 mL after salbutamol.",
    consequence: "Without asthmatic features this is COPD alone. If a short-acting bronchodilator is not enough, the usual first maintenance step is a LABA with a LAMA, and an inhaled corticosteroid is not started routinely because it adds pneumonia risk with less benefit.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with asthma-COPD overlap has a large bronchodilator response but persistent airflow obstruction.",
      prompt: "Separate what can change in an hour from what cannot.",
      keyPoints: ["Type 2 inflammation with smooth muscle contraction is reversible", "Small airway fibrosis and loss of elastic recoil are fixed", "Bronchodilator relaxes muscle, so FEV1 rises", "Ratio stays below 0.7 because structural narrowing remains"],
      model: "Two mechanisms narrow the airways. Eosinophilic inflammation causes smooth muscle contraction and oedema that relax with a beta-2 agonist, so FEV1 improves substantially. Smoke-related small airway fibrosis and emphysema with loss of radial traction are structural and do not change, so the post-bronchodilator ratio remains below 0.7.",
      rule: "Reversible muscle on top of fixed structure.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old ex-smoker with hay fever has chronic productive cough and breathlessness. Post-bronchodilator FEV1/FVC is 0.61. His peak flow diary varies by 25% across the day and his eosinophil count is raised.",
      prompt: "How would you describe his airways disease?",
      keyPoints: ["Persistent obstruction: COPD", "Atopy", "Peak flow variability", "Raised eosinophils: asthmatic features"],
      model: "COPD with asthmatic features, also called asthma-COPD overlap: fixed obstruction in a smoker, plus atopy, peak flow variability and eosinophilia that suggest steroid responsiveness.",
      answerLabel: "Asthma-COPD overlap",
      rule: "Fixed ratio plus asthmatic features equals overlap.",
    },
    q3: {
      kind: "management",
      stem: "A 60-year-old smoker with confirmed COPD and a secure childhood diagnosis of asthma remains breathless and has had two exacerbations this year despite using salbutamol as needed.",
      lead: "Which regular inhaled treatment is most appropriate next?",
      options: [
        { text: "Inhaled corticosteroid with a long-acting beta-2 agonist", why: "Correct. Asthmatic features indicate steroid responsiveness, so maintenance includes an ICS." },
        { text: "Long-acting beta-2 agonist alone", why: "Unsafe in anyone with asthma: a LABA must be accompanied by an ICS.", errorType: "knowledge" },
        { text: "Long-acting beta-2 agonist with a long-acting muscarinic antagonist", why: "The usual step for COPD without asthmatic features; here it omits the steroid.", errorType: "discrimination" },
        { text: "Regular oral prednisolone", why: "Long-term oral steroids cause harm and are not a maintenance step.", errorType: "application" },
        { text: "Oral theophylline", why: "A later option with a narrow therapeutic range.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The presence or absence of asthmatic features decides whether the first maintenance step contains a steroid.",
      rule: "Asthmatic features: the inhaler contains a steroid.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 55-year-old smoker has breathlessness and wheeze. The practice wants to know whether he has asthmatic features as well as COPD.",
      lead: "Which finding counts as an asthmatic feature?",
      options: [
        { text: "FEV1 that varies by 450 mL between visits", why: "Correct. Substantial variation in FEV1 over time, of at least 400 mL, suggests steroid responsiveness." },
        { text: "Post-bronchodilator FEV1/FVC of 0.62", why: "This shows persistent obstruction, the COPD criterion.", errorType: "discrimination" },
        { text: "A 40 pack-year smoking history", why: "A risk factor for COPD.", errorType: "knowledge" },
        { text: "Hyperinflation on the chest radiograph", why: "Reflects air trapping, commoner in COPD.", errorType: "reading" },
        { text: "Reduced gas transfer", why: "Suggests emphysema, not asthma.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Asthmatic features are past asthma or atopy, raised eosinophils, and substantial variation in FEV1 or peak flow.",
      rule: "Variability is the asthmatic signature.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 30-year-old lifelong non-smoker has episodic wheeze and night cough. Between episodes spirometry is normal, with an FEV1/FVC of 0.82. Exhaled nitric oxide is raised.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Asthma", why: "Correct. Variable symptoms with normal spirometry between episodes and no persistent obstruction." },
        { text: "Asthma-COPD overlap", why: "Needs persistent post-bronchodilator obstruction, which is absent.", errorType: "threshold" },
        { text: "COPD", why: "No exposure history, young age and normal spirometry.", errorType: "discrimination" },
        { text: "Bronchiectasis", why: "Would give daily purulent sputum and recurrent infection.", errorType: "discrimination" },
        { text: "Heart failure", why: "Does not explain episodic wheeze with raised exhaled nitric oxide in a young adult.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Overlap requires fixed obstruction. Fully reversible disease in a young non-smoker is asthma.",
      rule: "No fixed obstruction, no overlap.",
    },
  },
  levels: {
    "Atopy or asthma, plus tobacco smoke": { beginner: "Allergic airways plus smoking" },
    "Mixed eosinophilic and neutrophilic airway inflammation": { beginner: "Two kinds of airway inflammation" },
    "Variable bronchoconstriction and hyperresponsiveness": { beginner: "Twitchy airways that tighten and relax" },
    "Fixed narrowing: small airway fibrosis and emphysema": { beginner: "Permanent scarring and damage" },
    "Breathlessness, wheeze and cough that vary from day to day": { beginner: "Breathless and wheezy, with good and bad days" },
    "FEV1/FVC below 0.7 after bronchodilator, with a large FEV1 response": { beginner: "Blowing test improves but stays abnormal" },
    "Raised blood eosinophils or exhaled nitric oxide": { beginner: "Tests show allergic-type inflammation" },
    "Frequent exacerbations and faster loss of lung function": { beginner: "More flare-ups and faster decline" },
  },
  enquiry: {
    opening: "Asthma and COPD were defined by their differences, yet many patients sit between the two definitions.",
    questions: [
      {
        question: "Is asthma-COPD overlap a real condition or a product of how we draw the boundaries?",
        status: "debated",
        answer: {
          beginner: "Experts disagree. Many now think it is better to say a person has both conditions and to treat each problem found, than to use a third name.",
          student: "There is no agreed definition, so reported prevalence varies widely. People given the label reach it by different routes: asthma plus smoking, long-standing asthma with remodelling, or COPD with eosinophilic inflammation. A 'treatable traits' approach identifies and treats each component (eosinophilia, reversibility, fixed obstruction, exacerbations) regardless of the label.",
          advanced: "Most treatment trials excluded these patients: asthma trials excluded smokers and those with fixed obstruction, and COPD trials excluded those with asthma or marked reversibility. Guidance for the overlap group is therefore extrapolated. Blood eosinophils predict inhaled corticosteroid benefit in COPD as a continuum, which supports trait-based treatment more than a categorical syndrome.",
        },
        discriminate: "If overlap were a distinct disease it should have its own biomarker profile, natural history and treatment response that are not predicted by the individual traits.",
        limits: "Definitions differ between studies, and bronchodilator reversibility and eosinophil counts both vary within the same person over time.",
        claims: ["RESP-ACO-010"],
      },
    ],
  },
  sources: [S.ng245, S.ng115, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-ACO-010", text: "Determinants of airway calibre; type 2 and neutrophilic inflammation; reversible bronchoconstriction and fixed small airway and parenchymal damage; routes into a mixed asthma and COPD picture; clinical features; greater exacerbation burden; the debate over overlap as an entity and the treatable traits approach. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-ACO-001", text: "Suspect COPD over 35 with a risk factor (generally smoking) and exertional breathlessness, chronic cough, regular sputum, frequent winter bronchitis or wheeze; confirm with post-bronchodilator spirometry (FEV1/FVC below 0.7; severity by FEV1 % predicted: 80% or more stage 1, 50 to 79% stage 2, 30 to 49% stage 3, below 30% stage 4). At diagnosis: chest radiograph, full blood count, BMI. Alpha-1 antitrypsin if early onset, minimal smoking or family history; CT and TLCO if symptoms disproportionate; ECG, natriuretic peptides and echocardiogram if cardiac disease or pulmonary hypertension suspected. Smoking cessation at every opportunity, pneumococcal and annual flu vaccination, pulmonary rehabilitation (usually MRC 3 and above). Short-acting bronchodilators first; then LAMA+LABA without asthmatic/steroid-responsive features, or consider LABA+ICS with them; LAMA+LABA+ICS for continued symptoms, a severe exacerbation or 2 moderate exacerbations a year (3-month trial when added for symptoms on LAMA+LABA). Long-term oxygen: consider in non-smokers with stable PaO2 below 7.3 kPa, or 7.3 to 8 kPa with polycythaemia, oedema or pulmonary hypertension, assessed on 2 blood gases at least 3 weeks apart; at least 15 hours a day; not for people who keep smoking. Consider azithromycin prophylaxis (non-smokers, frequent exacerbations) after sputum culture, CT, ECG and LFTs.", source: "nice-ng115", locator: "Recommendations 1.1.1, 1.1.5, 1.1.15 to 1.1.16, 1.1.26, 1.2.3, 1.2.6, 1.2.10 to 1.2.16, 1.2.45 to 1.2.47, 1.2.58 to 1.2.63, 1.2.83, 1.2.87", review: "unreviewed" },
    { id: "RESP-ACO-002", text: "Do not confirm asthma without a suggestive history and a supporting objective test. Adults: diagnose if eosinophil count is above the reference range or FeNO is 50 ppb or more; if not, bronchodilator reversibility (FEV1 rise of 12% or more and 200 mL or more, or 10% or more of predicted); if spirometry unavailable, PEF twice daily for 2 weeks with variability 20% or more; if still unconfirmed, refer for bronchial challenge. Children 5 to 16: FeNO 35 ppb or more first. Do not prescribe a SABA without an ICS at any age. Age 12 and over, newly diagnosed: offer as-needed low-dose ICS/formoterol (AIR); if uncontrolled, low-dose then moderate-dose MART; then check FeNO and eosinophils (refer if raised) or trial an LTRA or LAMA for 8 to 12 weeks; refer if uncontrolled after both. Review 8 to 12 weeks after any change. Offer a self-management programme with a personalised action plan.", source: "nice-ng245", locator: "Recommendations 1.1.2, 1.2.1 to 1.2.5, 1.6.3, 1.6.4, 1.7.1 to 1.7.6, 1.14.1", review: "unreviewed" },
    { id: "RESP-ACO-020", text: "Post-bronchodilator FEV1/FVC below 0.7 for persistent obstruction; asthmatic features (previous asthma or atopy, raised eosinophils, FEV1 variation of at least 400 mL, diurnal peak flow variation of at least 20%); eosinophils and exhaled nitric oxide as markers; maintenance with inhaled corticosteroid plus LABA, then triple therapy; no LABA without inhaled corticosteroid in asthma; pneumonia risk with inhaled corticosteroids; smoking cessation, vaccination and pulmonary rehabilitation; exacerbation treatment including oxygen saturation target of 88 to 92% in those at risk of hypercapnia; referral criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
