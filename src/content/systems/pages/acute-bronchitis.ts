import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute bronchitis in a previously well adult. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against NICE.
 * Pneumonia and exacerbations of asthma and COPD are covered on their own pages.
 */
export const acuteBronchitis: TopicPage = {
  slug: "acute-bronchitis",
  vignette: {
    text:
      "A 34-year-old teacher who does not smoke has had a cough for nine days. It began with a sore throat and a runny nose. She now brings up a little yellow sputum, has a sore feeling behind the breastbone when she coughs and wheezes slightly at night. Her temperature is 37.4 °C, pulse 78 per minute, respiratory rate 14 per minute and oxygen saturation 98% on air. Her chest is clear apart from a few scattered wheezes that shift after coughing.",
    question: "She asks for antibiotics because the sputum is yellow. What do her observations and chest examination tell you?",
    reveal:
      "Acute bronchitis. A viral infection has inflamed the lining of the large airways, which makes mucus and triggers cough. Normal observations and no focal chest signs make pneumonia unlikely, and coloured sputum on its own does not mean bacterial infection. Antibiotics would not shorten the illness meaningfully. Explain that the cough commonly lasts about three weeks, advise fluids and simple analgesia, and tell her what should bring her back.",
  },
  summary: {
    beginner:
      "Acute bronchitis is a chest cold: a virus inflames the main breathing tubes, which swell, make extra mucus and set off a cough. Most people feel rough for a few days and cough for about three weeks. It gets better by itself and antibiotics rarely help. The job is to make sure it is not pneumonia.",
    student:
      "Acute bronchitis is a self-limiting infection of the trachea and bronchi, usually viral, in a person without chronic lung disease. Cough, with or without sputum, lasts up to about three weeks; wheeze and retrosternal soreness are common. The diagnosis is clinical and rests on excluding pneumonia: normal or near-normal observations and no focal chest signs. No routine investigations. Management is explanation, self-care and safety-netting; antibiotics are not routinely given, but are considered for people who are systemically very unwell or at high risk of complications. A point-of-care C-reactive protein (CRP) test can support the decision in primary care. A cough lasting more than three weeks needs reassessment and usually a chest X-ray.",
    advanced:
      "The simple model, infection then recovery, does not explain why cough outlasts the virus by weeks. Epithelial shedding exposes sensory nerve endings and produces transient bronchial hyper-responsiveness, so airflow obstruction on spirometry can be found in otherwise healthy adults for some weeks. The boundary with pneumonia is one of anatomy (airway rather than alveolus) but in practice is drawn by clinical signs, which are imperfect, and repeated 'bronchitis' in an adult may be undiagnosed asthma or early chronic obstructive pulmonary disease (COPD).",
  },
  normal: {
    beginner: "The windpipe and its branches are lined with tiny hairs and a thin layer of mucus that trap dust and germs and sweep them up to the throat.",
    student:
      "The tracheobronchial tree is lined by ciliated pseudostratified epithelium with goblet cells and submucosal glands. The mucociliary escalator and cough reflex clear inhaled particles and organisms; cough is triggered by irritant and stretch receptors with vagal afferents.",
    advanced: "Airway calibre is set by smooth muscle tone, wall thickness and luminal secretions; intact epithelium shields sensory nerve endings and releases relaxant mediators.",
  },
  keyPoints: [
    "Cough after a cold, normal observations, no focal chest signs: acute bronchitis.",
    "Usually viral; the cough commonly lasts about three weeks.",
    "Sputum colour alone does not show bacterial infection.",
    "Antibiotics are not routine; consider them if systemically very unwell or at high risk of complications.",
    "Focal signs, fast breathing, fast pulse or low oxygen saturation: think pneumonia.",
    "Cough for more than three weeks: reassess and arrange a chest X-ray.",
  ],
  mechanism: [
    {
      id: "virus",
      kind: "trigger",
      label: "Respiratory virus inhaled",
      why: {
        beginner: "Cold and flu viruses spread in droplets and land on the lining of the nose, throat and breathing tubes.",
        student: "Rhinovirus, coronaviruses, influenza, parainfluenza, respiratory syncytial virus and adenovirus account for most cases; bacteria are an uncommon primary cause in healthy adults.",
      },
      claims: ["RESP-AB-010"],
    },
    {
      id: "epithelium",
      kind: "process",
      label: "Infection and injury of bronchial epithelium",
      from: [{ id: "virus", verb: "infects, causing", type: "causes" }],
      why: {
        beginner: "The virus damages the lining cells, and the tiny hairs that sweep mucus stop working well.",
        student: "Viral replication causes epithelial cell death and shedding, with loss of ciliary function and exposure of subepithelial nerve endings.",
      },
      claims: ["RESP-AB-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Airway wall inflammation and mucus hypersecretion",
      from: [{ id: "epithelium", verb: "triggers", type: "causes" }],
      why: {
        beginner: "The body sends blood and white cells to the area. The tubes swell and make more mucus.",
        student: "Cytokine release brings neutrophils, mucosal oedema and increased goblet cell and gland secretion. Neutrophil enzymes colour sputum yellow or green whether or not bacteria are present.",
      },
      claims: ["RESP-AB-010"],
    },
    {
      id: "cough",
      kind: "symptom",
      label: "Cough, with or without sputum",
      from: [
        { id: "inflammation", verb: "stimulates", type: "causes" },
        { id: "epithelium", verb: "sensitises nerves, prolonging", type: "worsens" },
      ],
      predict: "The virus is cleared within days. Why might the cough last three weeks?",
      why: {
        beginner: "Mucus and swelling irritate the cough nerves. The lining takes weeks to regrow, so the cough carries on after the infection has gone.",
        student: "Irritant receptors are stimulated by mucus and inflammatory mediators; exposed nerve endings remain sensitive until the epithelium has regenerated.",
      },
      claims: ["RESP-AB-010"],
    },
    {
      id: "narrowing",
      kind: "process",
      label: "Transient airway narrowing",
      from: [{ id: "inflammation", verb: "with reflex bronchoconstriction causes", type: "causes" }],
      why: {
        beginner: "Swollen, twitchy tubes are a little narrower for a while.",
        student: "Mucosal oedema, secretions and temporary bronchial hyper-responsiveness reduce airway calibre.",
      },
      claims: ["RESP-AB-010"],
    },
    {
      id: "wheeze",
      kind: "sign",
      label: "Scattered wheeze, no focal signs",
      from: [{ id: "narrowing", verb: "is heard as", type: "reveals" }],
      why: {
        beginner: "Air whistles through the narrowed tubes. The air sacs are not affected, so there is no patch of crackles.",
        student: "Polyphonic wheeze or coarse crackles that clear with coughing. Bronchial breathing, focal crackles or dullness point to consolidation instead.",
      },
      claims: ["RESP-AB-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Clear chest X-ray and low CRP, if tested",
      from: [{ id: "inflammation", verb: "stays in the airways, so tests show", type: "reveals" }],
      why: {
        beginner: "Tests are not usually needed. If done, the chest X-ray shows no shadow.",
        student: "Inflammation is confined to conducting airways, so there is no consolidation and the systemic inflammatory response is small.",
      },
      claims: ["RESP-AB-010"],
    },
    {
      id: "pneumonia",
      kind: "complication",
      label: "Secondary bacterial infection or pneumonia",
      from: [{ id: "epithelium", verb: "impairs clearance, allowing", type: "risk" }],
      why: {
        beginner: "In a few people, usually older or frail, bacteria take advantage and infect the lung itself.",
        student: "Impaired mucociliary clearance allows bacterial superinfection, more likely in older people and those with comorbidity or immunosuppression.",
      },
      claims: ["RESP-AB-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Rhinovirus", "Influenza", "Respiratory syncytial virus", "Coronaviruses", "Adenovirus", "Bacteria (uncommon)"] },
    { label: "Features", items: ["Cough for up to three weeks", "Sputum of any colour", "Retrosternal soreness", "Wheeze", "Low-grade fever"] },
    { label: "Not bronchitis if", items: ["Focal chest signs", "Tachypnoea or tachycardia", "Low oxygen saturation", "Confusion", "Haemoptysis or weight loss"] },
    { label: "Look-alikes", items: ["Pneumonia", "Asthma", "COPD exacerbation", "Whooping cough", "Heart failure", "Lung cancer"] },
    { label: "Management", items: ["Explanation", "Fluids and paracetamol", "Stopping smoking", "Safety-netting", "Antibiotic only for selected people"] },
  ],
  presentation: {
    symptoms: [
      { text: "Cough, dry at first and then productive, after an upper respiratory tract infection", node: "cough", presents: ["cough"] },
      { text: "Soreness behind the sternum on coughing", node: "inflammation", presents: ["chest-pain"] },
      { text: "Wheeze or mild breathlessness", node: "narrowing", presents: ["wheeze", "breathlessness"] },
      { text: "Mild fever, aches and tiredness for a few days", node: "virus", presents: ["fever"] },
    ],
    signs: [
      { text: "Normal or near-normal temperature, pulse, respiratory rate and oxygen saturation", node: "tests" },
      { text: "Scattered wheeze or coarse crackles that clear on coughing", node: "wheeze" },
      { text: "Focal crackles, bronchial breathing or dullness suggest pneumonia instead", node: "pneumonia" },
    ],
    labs: [
      { text: "No tests are needed in a typical case", node: "tests" },
      { text: "Chest X-ray, when done, shows no consolidation", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment: temperature, pulse, respiratory rate, blood pressure, oxygen saturation and chest examination",
        shows: {
          beginner: "Normal readings and a chest without a patch of crackles make a serious chest infection unlikely.",
          student: "The diagnosis is clinical. Abnormal observations or focal signs move the diagnosis towards pneumonia.",
        },
        node: "wheeze",
        claims: ["RESP-AB-020"],
      },
    ],
    confirmatory: [
      {
        test: "Point-of-care C-reactive protein in primary care, when it is unclear whether antibiotics are needed",
        shows: "A low value supports withholding antibiotics; a high value makes bacterial infection more likely.",
        node: "tests",
        claims: ["RESP-AB-020"],
      },
    ],
    definitive: [
      {
        test: "Chest X-ray if pneumonia is suspected, or if cough lasts more than three weeks",
        shows: "Excludes consolidation, and in persistent cough looks for cancer and other chronic disease.",
        node: "pneumonia",
        claims: ["RESP-AB-020"],
      },
      { test: "Spirometry or peak flow monitoring after recovery if episodes recur", shows: "Looks for asthma or COPD behind repeated 'bronchitis'.", node: "narrowing", claims: ["RESP-AB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Check for features of pneumonia or sepsis; if present, assess and treat as pneumonia rather than bronchitis", claims: ["RESP-AB-001", "RESP-AB-020"] },
    ],
    firstLine: [
      { action: "Explain that the illness is usually viral, that cough usually settles within 3 to 4 weeks and that antibiotics make little difference", claims: ["RESP-AB-001"] },
      { action: "Self-care: fluids, rest, paracetamol or ibuprofen for fever and aches; advise stopping smoking", claims: ["RESP-AB-001", "RESP-AB-020"] },
      { action: "Safety-net: return if breathless, chest pain, coughing blood, symptoms worsening rapidly, or not improving after three weeks", claims: ["RESP-AB-001", "RESP-AB-020"] },
    ],
    definitive: [
      { action: "Do not routinely offer an antibiotic; offer one if systemically very unwell, and consider an immediate or back-up prescription for people at higher risk of complications (for example older age with comorbidity, or immunosuppression)", claims: ["RESP-AB-001"] },
    ],
    escalation: [
      { action: "Same-day hospital assessment if there are signs of severe illness such as low oxygen saturation, marked tachypnoea, hypotension or new confusion", claims: ["RESP-AB-020"] },
      { action: "Cough for more than three weeks, haemoptysis or weight loss: chest X-ray and consider the suspected cancer pathway", claims: ["RESP-AB-020"] },
    ],
  },
  reasoning: [
    { answer: "Ciliated epithelium and mucus clear inhaled particles, and the cough reflex backs them up." },
    { answer: "A virus injures the bronchial epithelium and inflames the airway wall." },
    { answer: "Mucus, swelling and sensitised nerves cause cough and transient wheeze; the alveoli are spared." },
    { answer: "Cough after a cold with normal observations and no focal chest signs." },
    { answer: "Pneumonia, asthma, COPD exacerbation, whooping cough, heart failure, pulmonary embolism, lung cancer." },
    { answer: "Low oxygen saturation, fast breathing, hypotension, confusion, focal signs, haemoptysis or weight loss." },
    { answer: "Explain, support self-care, avoid unnecessary antibiotics and safety-net." },
    { answer: "Frailty, comorbidity, immunosuppression or systemic illness lower the threshold for antibiotics and tests; a cough beyond three weeks needs a chest X-ray." },
  ],
  twist: {
    change: "The same symptoms occur in a 79-year-old man with heart failure and diabetes, whose respiratory rate is 26 per minute and who has crackles at the right base.",
    consequence: "This is no longer simple bronchitis. Focal signs with tachypnoea suggest pneumonia in a person at high risk of complications: assess severity, arrange a chest X-ray and treat with antibiotics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the cough of acute bronchitis commonly lasts for weeks after the fever has settled.",
      prompt: "What has happened to the airway lining?",
      keyPoints: ["Virus destroys ciliated epithelium", "Sensory nerve endings are exposed and sensitised", "Temporary bronchial hyper-responsiveness", "Cough settles as the epithelium regenerates"],
      model: "The virus kills and sheds epithelial cells. Mucociliary clearance is impaired and the nerve endings beneath are exposed, so small stimuli trigger cough and the airways are temporarily hyper-responsive. This persists until the epithelium has regrown, which takes weeks, although the virus is cleared in days.",
      rule: "The cough lasts as long as the repair, not the infection.",
    },
    q2: {
      kind: "recognition",
      stem: "A healthy 40-year-old has had a productive cough for a week after a cold. Temperature 37.3 °C, pulse 80 per minute, respiratory rate 15 per minute, oxygen saturation 98% on air. The chest has a few wheezes and no focal signs.",
      prompt: "What is the most likely diagnosis and what makes pneumonia unlikely?",
      keyPoints: ["Cough following an upper respiratory tract infection", "Normal observations", "No focal chest signs", "No investigation needed"],
      model: "Acute bronchitis. Normal vital signs and the absence of focal crackles, bronchial breathing or dullness make pneumonia unlikely, so no chest X-ray or antibiotic is needed.",
      answerLabel: "Acute bronchitis",
      rule: "Normal observations and no focal signs: not pneumonia.",
    },
    q3: {
      kind: "management",
      stem: "A 29-year-old non-smoker has had a cough with green sputum for six days. She is otherwise well, with normal observations and a clear chest.",
      lead: "Which is the most appropriate management?",
      options: [
        { text: "Explanation, self-care advice and safety-netting", why: "Correct. A self-limiting, usually viral illness in a low-risk adult." },
        { text: "Oral amoxicillin", why: "Green sputum alone does not indicate bacterial infection; antibiotics give little benefit here.", errorType: "application" },
        { text: "Oral prednisolone", why: "No role in acute bronchitis without asthma or COPD.", errorType: "knowledge" },
        { text: "Urgent chest X-ray", why: "Not needed with normal observations and no focal signs.", errorType: "sequencing" },
        { text: "Sputum culture before deciding", why: "Does not change management in an uncomplicated case.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Sputum colour reflects neutrophil enzymes, not bacteria. A well adult needs explanation of the expected course and advice on when to return.",
      rule: "Well adult, clear chest: no antibiotic.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 58-year-old has a cough and fever. Which finding most strongly suggests pneumonia rather than acute bronchitis?",
      lead: "Choose one.",
      options: [
        { text: "Bronchial breathing at the left base", why: "Correct. A focal sign of consolidation." },
        { text: "Yellow sputum", why: "Occurs in both.", errorType: "discrimination" },
        { text: "Scattered wheeze that clears on coughing", why: "Typical of airway inflammation.", errorType: "discrimination" },
        { text: "Retrosternal soreness on coughing", why: "Reflects tracheobronchial inflammation.", errorType: "mechanism" },
        { text: "A preceding sore throat", why: "Common before bronchitis.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Consolidation gives focal signs: bronchial breathing, crackles, dullness. Bronchitis affects the conducting airways and gives diffuse or no signs.",
      rule: "Focal signs mean alveoli.",
    },
    q5: {
      kind: "investigation",
      stem: "A 61-year-old who smokes was told he had bronchitis five weeks ago. He is still coughing and has lost a little weight.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Chest X-ray", why: "Correct. A persistent cough in a smoker needs imaging to look for cancer." },
        { text: "Reassure that cough can last several more weeks", why: "Past three weeks, with weight loss, this is unsafe.", errorType: "threshold" },
        { text: "A course of antibiotics and review in a month", why: "Delays the diagnosis.", errorType: "sequencing" },
        { text: "Cough suppressant", why: "Treats the symptom and misses the cause.", errorType: "application" },
        { text: "Sputum culture only", why: "Does not exclude a tumour.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Acute bronchitis should be settling by three weeks. Persistent cough with weight loss in a smoker needs a chest X-ray.",
      rule: "Three weeks of cough: X-ray.",
      safetyCritical: true,
    },
  },
  levels: {
    "Respiratory virus inhaled": { beginner: "A cold or flu virus is breathed in" },
    "Infection and injury of bronchial epithelium": { beginner: "The lining of the breathing tubes is damaged" },
    "Airway wall inflammation and mucus hypersecretion": { beginner: "The tubes swell and make extra mucus" },
    "Cough, with or without sputum": { beginner: "A cough that can last weeks" },
    "Transient airway narrowing": { beginner: "The tubes are narrower for a while" },
    "Scattered wheeze, no focal signs": { beginner: "A whistle in the chest, but no patch of infection" },
    "Clear chest X-ray and low CRP, if tested": { beginner: "Tests, if done, are normal" },
    "Secondary bacterial infection or pneumonia": { beginner: "Rarely, bacteria infect the lung itself" },
  },
  enquiry: {
    opening: "People with a chest cold often say the sputum 'turned green, so it must be bacterial'. The colour has a simpler explanation.",
    questions: [
      {
        question: "Why does green sputum not tell us that bacteria are present?",
        status: "established",
        answer: {
          beginner: "The green comes from the body's own white cells, which arrive whether the germ is a virus or a bacterium.",
          student: "Neutrophils contain myeloperoxidase, a green haem-containing enzyme. Any neutrophil-rich airway inflammation, viral or bacterial, colours the sputum.",
          advanced: "Purulence tracks neutrophil load. In chronic airway disease purulent sputum does correlate with bacterial load, which is why it is used to guide antibiotics in COPD exacerbations; in previously healthy adults with acute cough the predictive value is poor.",
        },
        discriminate: "Compare sputum culture results in healthy adults with acute cough who do and do not have coloured sputum.",
        limits: "Sputum colour is reported by patients and varies with time of day and hydration.",
        claims: ["RESP-AB-010"],
      },
    ],
  },
  sources: [S.ng120, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-AB-010", text: "Viral causes of acute bronchitis, epithelial injury and impaired mucociliary clearance, neutrophilic inflammation and sputum colour, sensitised cough reflex and transient bronchial hyper-responsiveness, clinical distinction from pneumonia, and the usual duration of cough. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-AB-001", text: "NICE NG120: acute cough is usually self-limiting within 3 to 4 weeks; do not routinely offer an antibiotic for acute bronchitis unless the person is systemically very unwell (offer an immediate antibiotic) or at higher risk of complications (consider immediate or back-up), because antibiotics make little difference; do not offer bronchodilators or corticosteroids unless there is underlying airways disease, nor mucolytics; self-care options with limited evidence include honey (over 1 year), pelargonium, guaifenesin and non-codeine cough suppressants (12 and over); reassess if symptoms worsen rapidly, considering pneumonia or sepsis.", source: "nice-ng120", locator: "Recommendations 1.1.1-1.1.19, 1.2.1-1.2.2, 1.3.1", review: "unreviewed" },
    { id: "RESP-AB-020", text: "Clinical assessment, point-of-care CRP, chest X-ray and spirometry indications, safety-netting specifics, criteria for same-day hospital assessment and persistent cough with haemoptysis or weight loss. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
