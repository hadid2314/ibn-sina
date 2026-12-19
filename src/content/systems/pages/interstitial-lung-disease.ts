import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Interstitial lung disease, including fibrotic lung disease, centred on idiopathic pulmonary fibrosis.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and management points,
 * including who is eligible for antifibrotic medicines, are not yet checked against NICE.
 */
export const interstitialLungDisease: TopicPage = {
  slug: "interstitial-lung-disease",
  vignette: {
    text:
      "A 71-year-old retired joiner, an ex-smoker, has become breathless on hills over eighteen months and has a dry, tickly cough. He has no wheeze, sputum or chest pain, and no joint or skin symptoms. He keeps no birds and takes no regular medicines. His fingers are clubbed. There are fine crackles at both lung bases at the end of inspiration, like Velcro being pulled apart, which do not clear when he coughs. Oxygen saturation is 95% at rest and falls to 86% after walking the corridor. Spirometry shows a reduced FVC with an FEV1/FVC of 0.84.",
    question: "His airways are not obstructed. What is stopping his lungs from filling and from transferring oxygen?",
    reveal:
      "Interstitial lung disease, most likely idiopathic pulmonary fibrosis. Scar tissue has thickened and stiffened the walls of the air sacs, so the lungs cannot expand fully (a restrictive pattern) and oxygen cannot cross quickly enough when blood flow speeds up on exertion. High-resolution CT is the key test, and the diagnosis is agreed by a specialist multidisciplinary team. Antifibrotic medicines slow the scarring but do not reverse it.",
  },
  summary: {
    beginner:
      "Interstitial lung diseases are a group of conditions in which the delicate walls of the air sacs become inflamed or scarred. Scarred lungs are stiff and small, and oxygen struggles to cross the thickened walls. People notice breathlessness on effort and a dry cough that slowly worsen. Some types have a cause that can be removed, such as a medicine, a pet bird or mouldy hay; in the commonest scarring type no cause is found. Treatment depends on the type.",
    student:
      "Interstitial lung disease (ILD) covers more than a hundred disorders of the lung parenchyma, ranging from mainly inflammatory to mainly fibrotic. Causes: idiopathic (idiopathic pulmonary fibrosis, IPF, the commonest fibrotic type), connective tissue disease, hypersensitivity pneumonitis, occupational dusts (asbestos, silica, coal), drugs (amiodarone, methotrexate, nitrofurantoin, bleomycin), radiation and sarcoidosis. Typical features: progressive exertional breathlessness, dry cough, fine bibasal end-inspiratory crackles, clubbing in some, and exertional desaturation. Lung function is restrictive: reduced forced vital capacity (FVC), normal or raised FEV1/FVC, reduced gas transfer (TLCO). High-resolution CT (HRCT) defines the pattern; a usual interstitial pneumonia (UIP) pattern shows basal, subpleural reticulation with honeycombing and traction bronchiectasis. Management follows specialist multidisciplinary diagnosis: remove any cause; antifibrotics (pirfenidone or nintedanib) for IPF and other progressive fibrosis; immunosuppression for inflammatory types but not for IPF; pulmonary rehabilitation, oxygen assessment, transplant referral and palliative care.",
    advanced:
      "The older view of IPF as chronic inflammation leading to scarring has been replaced by one of repeated epithelial micro-injury with abnormal repair in an ageing, genetically susceptible lung, which fits the failure, and harm, of immunosuppression in IPF. The classification by named disease is also loosening: different ILDs that develop progressive fibrosis behave alike and respond to the same antifibrotic drugs. Combined fibrosis and emphysema can leave spirometry and lung volumes deceptively preserved while gas transfer is severely reduced.",
  },
  normal: {
    beginner: "Oxygen crosses from the air sacs into the blood through a wall far thinner than a sheet of paper. Healthy lungs are stretchy and fill easily.",
    student:
      "The interstitium is the thin connective tissue framework between alveolar epithelium and capillary endothelium. Its thinness allows rapid diffusion; its elastin and collagen give the lung high compliance. Type II pneumocytes repair the epithelium after injury.",
    advanced: "At rest red cells equilibrate with alveolar oxygen in about a third of their capillary transit time, so there is a large reserve; diffusion limitation appears first on exercise, when transit time shortens.",
  },
  keyPoints: [
    "Progressive exertional breathlessness and dry cough with fine bibasal end-inspiratory crackles.",
    "Restrictive lung function: low FVC, normal or raised FEV1/FVC, low TLCO.",
    "Ask about occupation, birds, moulds, medicines, radiotherapy and connective tissue symptoms.",
    "HRCT defines the pattern; diagnosis is made by a specialist multidisciplinary team.",
    "IPF: antifibrotics slow decline; immunosuppression is harmful.",
    "Oxygen saturation that falls on exertion is an early clue when resting values are normal.",
  ],
  mechanism: [
    {
      id: "injury",
      kind: "trigger",
      label: "Repeated alveolar injury: unknown, dust, antigen, drug or autoimmune",
      why: {
        beginner: "Something keeps injuring the lining of the air sacs. It may be an inhaled dust, an allergy to birds or mould, a medicine, a disease like rheumatoid arthritis, or nothing that can be found.",
        student: "In IPF the injury is unidentified, on a background of age, smoking and genetic susceptibility. Known causes include asbestos and silica, inhaled organic antigens, drugs, radiation and connective tissue disease.",
      },
      claims: ["RESP-ILD-010"],
    },
    {
      id: "repair",
      kind: "process",
      label: "Abnormal repair with fibroblast activation",
      from: [{ id: "injury", verb: "triggers", type: "causes" }],
      why: {
        beginner: "Instead of healing neatly, the lung lays down scar tissue, as skin does after a deep cut.",
        student: "Injured epithelium releases profibrotic mediators such as transforming growth factor beta; fibroblasts proliferate, become myofibroblasts and form fibroblastic foci. In inflammatory ILDs, alveolitis precedes and may be reversible.",
      },
      claims: ["RESP-ILD-010"],
    },
    {
      id: "fibrosis",
      kind: "process",
      label: "Collagen deposition and distorted architecture",
      from: [{ id: "repair", verb: "lays down", type: "causes" }],
      why: {
        beginner: "Scar thickens the walls of the air sacs and pulls the lung out of shape. Some air sacs are replaced by small cysts.",
        student: "Interstitial collagen thickens alveolar walls, obliterates capillaries and remodels lung into cystic honeycomb spaces; fibrosis pulls airways open (traction bronchiectasis).",
      },
      claims: ["RESP-ILD-010"],
    },
    {
      id: "stiff",
      kind: "process",
      label: "Stiff, small lungs and impaired diffusion",
      from: [{ id: "fibrosis", verb: "reduces compliance and gas transfer:", type: "causes" }],
      predict: "The airways are held wide open by scar tissue, but lung volume is small. What will happen to FEV1, FVC and their ratio?",
      why: {
        beginner: "Stiff lungs hold less air and take more effort to inflate. Oxygen takes longer to cross the thick walls.",
        student: "Reduced compliance lowers all lung volumes. Thickened membrane, capillary loss and ventilation-perfusion mismatch reduce gas transfer.",
      },
      claims: ["RESP-ILD-010"],
    },
    {
      id: "breathless",
      kind: "symptom",
      label: "Exertional breathlessness and dry cough",
      from: [{ id: "stiff", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "Breathing feels like hard work, first on hills and stairs, with a dry cough that will not go.",
        student: "Increased elastic work of breathing gives rapid, shallow breathing; exertional hypoxaemia adds to breathlessness. Cough is typically dry.",
      },
      claims: ["RESP-ILD-010"],
    },
    {
      id: "crackles",
      kind: "sign",
      label: "Fine end-inspiratory crackles and clubbing",
      from: [{ id: "fibrosis", verb: "is heard as", type: "reveals" }],
      why: {
        beginner: "Stiff small airways snap open at the end of each breath in, making a fine crackle like Velcro.",
        student: "Sudden opening of small airways in fibrotic lung gives fine, late inspiratory crackles that do not clear with coughing, basal in IPF. Clubbing is common in IPF and asbestosis.",
      },
      claims: ["RESP-ILD-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Restrictive spirometry, low TLCO, fibrosis on HRCT",
      from: [
        { id: "stiff", verb: "is measured as", type: "reveals" },
        { id: "fibrosis", verb: "is imaged as", type: "reveals" },
      ],
      why: {
        beginner: "Blowing tests show small lungs with open airways. A detailed scan shows the scarring.",
        student: "FEV1 and FVC both fall, so FEV1/FVC is normal or raised; TLCO is reduced. HRCT shows reticulation, honeycombing and traction bronchiectasis in fibrosis, or ground-glass change in more inflammatory disease.",
      },
      claims: ["RESP-ILD-010"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Type 1 respiratory failure and pulmonary hypertension",
      from: [{ id: "stiff", verb: "as it progresses leads to", type: "risk" }],
      why: {
        beginner: "In time oxygen is low even at rest, and the right side of the heart strains to push blood through the scarred lungs.",
        student: "Hypoxaemia, at first on exertion and then at rest, with normal or low PaCO2 until late. Capillary loss and hypoxic vasoconstriction cause pulmonary hypertension and cor pulmonale.",
      },
      claims: ["RESP-ILD-010"],
    },
    {
      id: "acute",
      kind: "complication",
      label: "Acute exacerbation and lung cancer",
      from: [{ id: "fibrosis", verb: "carries a risk of", type: "risk" }],
      why: {
        beginner: "Scarred lungs can worsen suddenly over days or weeks, and they carry a higher risk of lung cancer.",
        student: "Acute exacerbation: rapid deterioration with new bilateral ground-glass change, often without an identified trigger, and a high mortality. Fibrotic lung also has an increased incidence of lung cancer.",
      },
      claims: ["RESP-ILD-010"],
    },
  ],
  mindMap: [
    { label: "Idiopathic", items: ["Idiopathic pulmonary fibrosis", "Non-specific interstitial pneumonia", "Cryptogenic organising pneumonia"] },
    { label: "Known causes", items: ["Rheumatoid arthritis and systemic sclerosis", "Hypersensitivity pneumonitis (birds, mouldy hay)", "Asbestosis, silicosis, coal worker's pneumoconiosis", "Amiodarone, methotrexate, nitrofurantoin, bleomycin", "Radiotherapy", "Sarcoidosis"] },
    { label: "Mainly upper zones", items: ["Sarcoidosis", "Silicosis and coal worker's pneumoconiosis", "Chronic hypersensitivity pneumonitis", "Ankylosing spondylitis", "Previous tuberculosis"] },
    { label: "Mainly lower zones", items: ["Idiopathic pulmonary fibrosis", "Connective tissue disease", "Asbestosis", "Drug-induced"] },
    { label: "Tests", items: ["Spirometry and gas transfer", "HRCT", "Autoantibodies", "Precipitins", "Bronchoalveolar lavage", "Lung biopsy"] },
    { label: "Treatment", items: ["Remove the cause", "Antifibrotics", "Immunosuppression for inflammatory types", "Pulmonary rehabilitation", "Oxygen", "Transplant", "Palliative care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness on exertion, progressing over months to years", node: "breathless", presents: ["breathlessness"] },
      { text: "Persistent dry cough", node: "breathless", presents: ["cough"] },
      { text: "Fatigue and weight loss", node: "failure", presents: ["fatigue", "weight-loss"] },
      { text: "Clues to cause: dusty occupation, birds or moulds, medicines, radiotherapy, joint pain, rash, Raynaud phenomenon, dry eyes", node: "injury", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
    ],
    signs: [
      { text: "Fine bibasal end-inspiratory crackles that do not clear with coughing", node: "crackles" },
      { text: "Finger clubbing", node: "crackles", presents: ["nail-abnormalities"] },
      { text: "Oxygen saturation that falls on walking", node: "stiff" },
      { text: "Late: central cyanosis, loud pulmonary second sound, raised jugular venous pressure, ankle oedema", node: "failure", presents: ["cyanosis", "peripheral-oedema-and-ankle-swelling"] },
      { text: "Signs of connective tissue disease: joint deformity, tight skin, telangiectasia", node: "injury" },
    ],
    labs: [
      { text: "Spirometry: reduced FVC with normal or raised FEV1/FVC", node: "tests" },
      { text: "Reduced TLCO", node: "tests" },
      { text: "Chest X-ray: small lungs with reticular shadowing; may be normal early", node: "tests" },
      { text: "Blood gas: low PaO2 with normal or low PaCO2", node: "failure" },
    ],
  },
  investigations: {
    initial: [
      { test: "Chest X-ray", shows: "Reduced lung volumes and reticular shadowing, basal in IPF; excludes other causes of breathlessness. Can be normal in early disease.", node: "tests", claims: ["RESP-ILD-020"] },
      {
        test: "Spirometry and gas transfer; oxygen saturation at rest and on exertion",
        shows: {
          beginner: "Shows small, stiff lungs that pass oxygen poorly, and whether oxygen drops with walking.",
          student: "A restrictive pattern with reduced TLCO; serial FVC and TLCO track progression.",
        },
        node: "tests",
        claims: ["RESP-ILD-001", "RESP-ILD-020"],
      },
      { test: "Blood tests: full blood count, renal and liver function, autoantibodies (antinuclear antibody, rheumatoid factor, anti-CCP), and precipitins where exposure suggests", shows: "Evidence of connective tissue disease or sensitisation to an inhaled antigen.", node: "injury", claims: ["RESP-ILD-020"] },
    ],
    confirmatory: [
      { test: "High-resolution CT of the chest", shows: "The pattern and distribution of disease. Basal, subpleural reticulation with honeycombing (a UIP pattern) in the right clinical setting allows IPF to be diagnosed without biopsy.", node: "tests", claims: ["RESP-ILD-001", "RESP-ILD-020"] },
    ],
    definitive: [
      { test: "Specialist ILD multidisciplinary team review of clinical, imaging and any pathology findings", shows: "The consensus diagnosis on which treatment depends.", node: "fibrosis", claims: ["RESP-ILD-001", "RESP-ILD-020"] },
      { test: "Bronchoalveolar lavage or lung biopsy in selected patients when HRCT and history are not diagnostic", shows: "Cell pattern or histology that separates the types; biopsy carries risk in fibrotic lung and is not routine.", node: "repair", claims: ["RESP-ILD-001", "RESP-ILD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute deterioration: assess for infection, pulmonary embolism, heart failure and pneumothorax, give oxygen for hypoxaemia and seek specialist advice", claims: ["RESP-ILD-020"] },
      { action: "Stop any suspected causative medicine and end exposure to a suspected antigen or dust", claims: ["RESP-ILD-020"] },
    ],
    firstLine: [
      { action: "Refer suspected ILD to a specialist respiratory service for multidisciplinary diagnosis", claims: ["RESP-ILD-020"] },
      { action: "For all: stop smoking, vaccination, pulmonary rehabilitation, information and support, and treatment of cough and reflux where troublesome", claims: ["RESP-ILD-001", "RESP-ILD-020"] },
    ],
    definitive: [
      { action: "IPF: an antifibrotic (nintedanib, or pirfenidone when FVC is 50 to 80% predicted) started by a specialist under NICE technology appraisals; these slow the fall in lung function. Do not use azathioprine, mycophenolate, co-trimoxazole, ambrisentan or bosentan to modify IPF", claims: ["RESP-ILD-001"] },
      { action: "Inflammatory ILDs such as those with connective tissue disease, and hypersensitivity pneumonitis not settling with avoidance: corticosteroid and other immunosuppressants under specialist care", claims: ["RESP-ILD-020"] },
    ],
    escalation: [
      { action: "Assess for ambulatory and long-term oxygen when hypoxaemic", claims: ["RESP-ILD-001", "RESP-ILD-020"] },
      { action: "Discuss lung transplantation 3 to 6 months after an IPF diagnosis (sooner if indicated) and refer for assessment if the person wishes and there are no absolute contraindications", claims: ["RESP-ILD-001"] },
      { action: "Palliative care for breathlessness and cough, with advance care planning; IPF has a prognosis comparable to many cancers", claims: ["RESP-ILD-001", "RESP-ILD-020"] },
    ],
  },
  reasoning: [
    { answer: "A thin, compliant interstitium lets the lung expand easily and lets oxygen diffuse rapidly." },
    { answer: "Repeated alveolar injury is repaired with scar instead of normal tissue." },
    { answer: "Fibrosis stiffens and shrinks the lung and impairs gas transfer, leading to hypoxaemia and pulmonary hypertension." },
    { answer: "Progressive exertional breathlessness, dry cough, fine bibasal crackles, clubbing and exertional desaturation." },
    { answer: "Heart failure, COPD, bronchiectasis, lung cancer, chronic thromboembolic disease, anaemia, obesity." },
    { answer: "Rapid deterioration over days to weeks, resting hypoxaemia, or haemoptysis and weight loss suggesting cancer." },
    { answer: "Identify the type, remove any cause, slow fibrosis or suppress inflammation as the type dictates, and support function and symptoms." },
    { answer: "A removable exposure, evidence of connective tissue disease, an inflammatory rather than fibrotic pattern on HRCT, or fitness for transplant." },
  ],
  twist: {
    change: "A 48-year-old with the same symptoms keeps pigeons. His crackles are accompanied by inspiratory squeaks, and HRCT shows upper and mid zone change with ground-glass nodules and air trapping.",
    consequence: "This suggests hypersensitivity pneumonitis. The priority is to end the exposure to birds; immunosuppression may be used, and if caught before fibrosis is established the disease can improve.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the FEV1/FVC ratio is normal or raised in pulmonary fibrosis although the patient is very breathless.",
      prompt: "What does fibrosis do to lung volume and to the airways?",
      keyPoints: ["Fibrosis reduces compliance and total lung volume", "FVC falls", "Airways are held open by traction, so flow is preserved for the volume", "FEV1 falls in proportion or less", "Ratio is normal or high"],
      model: "Fibrosis stiffens the lung, so less air can be inhaled and FVC falls. The airways are not narrowed; scar tissue pulls them open and increased recoil empties the lung quickly. FEV1 falls only because there is less volume to exhale, so the ratio stays normal or rises. Breathlessness comes from the work of inflating stiff lungs and from impaired gas transfer.",
      rule: "Small lungs, open airways: restriction.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man has two years of worsening exertional breathlessness and dry cough. He has clubbing and fine bibasal end-inspiratory crackles. FVC is 62% of predicted, FEV1/FVC 0.86, TLCO 41% of predicted.",
      prompt: "What is the likely diagnosis and which test comes next?",
      keyPoints: ["Older adult, insidious onset", "Clubbing and Velcro crackles", "Restrictive spirometry with low gas transfer", "High-resolution CT"],
      model: "Interstitial lung disease, probably idiopathic pulmonary fibrosis. The next test is high-resolution CT of the chest, with referral to a specialist ILD service.",
      answerLabel: "Idiopathic pulmonary fibrosis",
      rule: "Velcro crackles plus restriction: HRCT.",
    },
    q3: {
      kind: "investigation",
      stem: "A 68-year-old with progressive breathlessness has fine basal crackles. Chest X-ray shows subtle basal reticular shadowing and spirometry is restrictive.",
      lead: "Which investigation is most useful in establishing the diagnosis?",
      options: [
        { text: "High-resolution CT of the chest", why: "Correct. Defines the pattern and often makes biopsy unnecessary." },
        { text: "Surgical lung biopsy", why: "Reserved for cases where HRCT and clinical features are inconclusive; carries risk.", errorType: "sequencing" },
        { text: "Peak flow diary", why: "A test for variable obstruction.", errorType: "application" },
        { text: "Sputum culture", why: "The cough is dry and the process is not infective.", errorType: "knowledge" },
        { text: "Ventilation-perfusion scan", why: "Looks for thromboembolic disease.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "HRCT is the central investigation in ILD and is interpreted at a multidisciplinary meeting.",
      rule: "HRCT before biopsy.",
    },
    q4: {
      kind: "management",
      stem: "A specialist team has diagnosed idiopathic pulmonary fibrosis in a 70-year-old with declining FVC.",
      lead: "Which medicine slows progression of the disease?",
      options: [
        { text: "Nintedanib", why: "Correct. An antifibrotic; pirfenidone is the alternative." },
        { text: "Prednisolone with azathioprine", why: "Immunosuppression causes harm in IPF.", errorType: "mechanism" },
        { text: "Inhaled corticosteroid", why: "No effect on parenchymal fibrosis.", errorType: "knowledge" },
        { text: "Long-term azithromycin", why: "Not a treatment for fibrosis.", errorType: "application" },
        { text: "Tiotropium", why: "A bronchodilator; there is no airflow obstruction to treat.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Antifibrotics slow the rate of decline in lung function; they do not reverse fibrosis.",
      rule: "IPF: antifibrotic, not immunosuppression.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 66-year-old woman is breathless with a dry cough and bibasal crackles. She has taken a medicine for two years for recurrent urinary tract infections.",
      lead: "Which medicine is most likely to be responsible?",
      options: [
        { text: "Nitrofurantoin", why: "Correct. Long-term use can cause pulmonary fibrosis." },
        { text: "Trimethoprim", why: "Not a recognised cause of pulmonary fibrosis.", errorType: "knowledge" },
        { text: "Cefalexin", why: "Not a recognised cause.", errorType: "knowledge" },
        { text: "Amiodarone", why: "A cause of lung toxicity, but not a treatment for urinary infection.", errorType: "reading" },
        { text: "Methenamine hippurate", why: "Not a recognised cause.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Always take a medicines history in ILD: amiodarone, methotrexate, nitrofurantoin and bleomycin are the classic causes.",
      rule: "New fibrosis: review the medicines list.",
    },
  },
  levels: {
    "Repeated alveolar injury: unknown, dust, antigen, drug or autoimmune": { beginner: "Something keeps injuring the air sacs" },
    "Abnormal repair with fibroblast activation": { beginner: "The lung heals with scar" },
    "Collagen deposition and distorted architecture": { beginner: "Scar thickens and distorts the lung" },
    "Stiff, small lungs and impaired diffusion": { beginner: "Stiff lungs that pass oxygen poorly" },
    "Exertional breathlessness and dry cough": { beginner: "Breathless on effort, with a dry cough" },
    "Fine end-inspiratory crackles and clubbing": { beginner: "Velcro-like crackles; rounded fingertips" },
    "Restrictive spirometry, low TLCO, fibrosis on HRCT": { beginner: "Tests show small lungs and scarring" },
    "Type 1 respiratory failure and pulmonary hypertension": { beginner: "Low oxygen and strain on the heart" },
    "Acute exacerbation and lung cancer": { beginner: "Sudden worsening, and a higher cancer risk" },
  },
  enquiry: {
    opening: "For years pulmonary fibrosis was treated as an inflammatory disease with steroids. The treatment did not work, and that failure reshaped the theory.",
    questions: [
      {
        question: "If fibrosis is scarring after injury, why does suppressing inflammation not help in idiopathic pulmonary fibrosis?",
        status: "emerging",
        answer: {
          beginner: "The scarring in this disease does not seem to be driven by inflammation. It looks more like a repair process that has lost its off-switch.",
          student: "Biopsies in IPF show little inflammation and many fibroblastic foci. The current model is repeated injury to an ageing alveolar epithelium that signals directly to fibroblasts. Immunosuppression was found to be harmful in IPF, whereas drugs that act on fibroblast signalling slow decline.",
          advanced: "Supporting observations include associations with variants in mucin and telomere-maintenance genes and with short telomeres, pointing to impaired epithelial renewal. What sustains the process once started, and why it is patchy and basal, is not explained.",
        },
        discriminate: "If epithelial failure is primary, markers of epithelial injury should precede fibrosis in people at genetic risk who are followed before disease appears.",
        limits: "Human lung tissue is usually sampled late in disease, and animal models of fibrosis resolve in a way the human disease does not.",
        claims: ["RESP-ILD-010"],
      },
    ],
  },
  sources: [S.cg163, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-ILD-010", text: "Structure of the interstitium and diffusion reserve, classification and causes of interstitial lung disease, epithelial injury and aberrant repair in idiopathic pulmonary fibrosis, restrictive physiology and reduced gas transfer, clinical features, zonal distribution of causes, HRCT patterns, complications including acute exacerbation and lung cancer, and the model explaining the failure of immunosuppression in IPF. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-ILD-001", text: "NICE CG163 (idiopathic pulmonary fibrosis in adults): be aware of IPF with age over 45, persistent exertional breathlessness and cough, bilateral inspiratory crackles and clubbing; diagnose only by consensus of a specialist ILD multidisciplinary team using clinical features, lung function and imaging, with bronchoalveolar lavage, transbronchial or surgical biopsy if needed; measure decline with spirometry and gas transfer; offer smoking cessation, pulmonary rehabilitation assessment at diagnosis and every 6 to 12 months, and best supportive care from diagnosis (oxygen assessment, opioids or benzodiazepines for breathlessness at rest, treat reflux and other causes of cough, palliative care); nintedanib and pirfenidone through technology appraisals; do not use ambrisentan, azathioprine, bosentan, co-trimoxazole or mycophenolate to modify progression; discuss lung transplantation 3 to 6 months after diagnosis.", source: "nice-cg163", locator: "Recommendations 1.1.1, 1.2.1-1.2.7, 1.3.1-1.3.4, 1.4.1-1.4.3, 1.5.1-1.5.18", review: "unreviewed" },
    { id: "RESP-ILD-020", text: "Investigation of other interstitial lung diseases (chest X-ray, autoantibodies, precipitins), stopping causative drugs or exposures, vaccination, acute deterioration, and immunosuppression for inflammatory ILDs and hypersensitivity pneumonitis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
