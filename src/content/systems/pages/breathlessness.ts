import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Breathlessness (presentation). Teaching draft, not clinically reviewed.
 * Assessment and first-hour management points are general UK teaching and have not been checked
 * against NICE, British Thoracic Society or Resuscitation Council UK guidance.
 */
export const breathlessness: TopicPage = {
  slug: "breathlessness",
  vignette: {
    text:
      "A 34-year-old woman comes to the emergency department because she became short of breath at rest this morning. She had a sharp pain in the right side of her chest when she breathed in. She flew back from Australia five days ago and takes the combined oral contraceptive pill. Her respiratory rate is 26 breaths per minute, heart rate 112 beats per minute, oxygen saturation 91% on air and blood pressure 118/74 mmHg. Her chest sounds clear and her calves look normal.",
    question: "What is causing her breathlessness, and what do you do first?",
    reveal:
      "Sudden breathlessness with pleuritic pain, a clear chest, tachycardia and hypoxia after a long flight on oestrogen points to pulmonary embolism. A clear chest with low oxygen saturation is the key clue: the problem is in the circulation, not the airways or alveoli. Give oxygen, check that she is not in shock, take an arterial blood gas, ECG and chest radiograph, and follow a structured pathway for suspected pulmonary embolism: pre-test probability, then imaging (CT pulmonary angiography), starting anticoagulation while waiting if there is no contraindication.",
  },
  summary: {
    beginner:
      "Breathlessness is the feeling that breathing takes too much effort or that you cannot get enough air. It happens when the airways are narrowed, the air sacs are filled with fluid or scarred, blood cannot get through the lungs, the lung cannot expand, or the body needs more oxygen than it can get. How fast it started, and what you hear in the chest, usually tell these apart.",
    student:
      "Breathlessness (dyspnoea) arises when respiratory drive or the work of breathing is out of proportion to the ventilation achieved. Sort causes by tempo (seconds to minutes: pulmonary embolism, pneumothorax, anaphylaxis, inhaled foreign body; hours to days: asthma, exacerbation of chronic obstructive pulmonary disease (COPD), pneumonia, acute heart failure; weeks to months: interstitial lung disease, effusion, anaemia, chronic heart failure, malignancy) and by mechanism: airways (wheeze), alveoli (crackles), pulmonary circulation (clear chest with hypoxia), pleura or chest wall (asymmetrical signs), or no lung disease at all (anaemia, metabolic acidosis, anxiety). Start with an ABCDE assessment, oxygen saturation, arterial blood gas (ABG), ECG and chest radiograph. Grade chronic breathlessness with the Medical Research Council (MRC) dyspnoea scale.",
    advanced:
      "The sensation is generated when central motor output to the respiratory muscles is not matched by the afferent feedback the brain expects (neuromechanical dissociation), so breathlessness tracks effort and mismatch rather than oxygen levels alone. That is why a patient with severe COPD can be calm at a saturation of 88% while an anxious patient with normal gases feels suffocated, and why a rising carbon dioxide in a tiring asthmatic may coincide with less apparent distress. Chronic breathlessness is often multifactorial, so finding one cause does not end the search.",
  },
  normal: {
    beginner: "The brain sets how hard to breathe to keep oxygen up and carbon dioxide down. Normally this happens without us noticing.",
    student:
      "Chemoreceptors sense arterial carbon dioxide and pH (centrally) and oxygen (peripherally, in the carotid bodies). The brainstem sets ventilation to match, and stretch and muscle receptors report whether each breath delivered what was asked for. At rest the work of breathing is small and unnoticed.",
    advanced: "Carbon dioxide is the dominant drive; hypoxic drive only rises steeply below an arterial oxygen tension of about 8 kPa, which is why many patients tolerate mild hypoxaemia without distress.",
  },
  keyPoints: [
    "Tempo first: seconds, hours or months narrows the causes.",
    "Wheeze points to airways, crackles to alveoli, a clear chest with hypoxia to the pulmonary circulation.",
    "Asymmetrical chest signs point to the pleura: effusion or pneumothorax.",
    "A normal or rising carbon dioxide in acute asthma is a sign of exhaustion.",
    "Remember causes outside the lungs: anaemia, metabolic acidosis, anxiety.",
  ],
  mechanism: [
    {
      id: "drive",
      kind: "trigger",
      label: "Respiratory drive meets the load of breathing",
      why: {
        beginner: "The brain asks for a certain amount of breathing. Anything that makes breathing harder, or makes the body need more, is felt as breathlessness.",
        student: "Breathlessness follows a rise in drive (hypoxia, hypercapnia, acidosis, anaemia, anxiety) or a rise in load (narrow airways, stiff lungs, restricted chest), especially when the two are mismatched.",
      },
      claims: ["RSP-BRL-010"],
    },
    {
      id: "airways",
      kind: "process",
      label: "Narrowed airways raise resistance",
      from: [{ id: "drive", verb: "if the airways narrow, then", type: "causes" }],
      why: {
        beginner: "Narrow tubes make every breath, especially breathing out, hard work.",
        student: "Asthma, COPD and anaphylaxis narrow the airways; expiratory flow falls, air is trapped and the chest hyperinflates. An inhaled foreign body or upper airway obstruction narrows a single large airway.",
      },
      claims: ["RSP-BRL-010"],
    },
    {
      id: "alveoli",
      kind: "process",
      label: "Fluid, pus or scarring stiffens the air sacs",
      from: [{ id: "drive", verb: "if the alveoli are filled or scarred, then", type: "causes" }],
      why: {
        beginner: "When the air sacs fill with fluid or pus, or become scarred, oxygen cannot cross easily and the lungs become stiff.",
        student: "Pulmonary oedema, pneumonia and interstitial lung disease reduce compliance and cause shunt or diffusion limitation, so hypoxaemia appears early and stimulates juxtacapillary receptors.",
      },
      claims: ["RSP-BRL-010"],
    },
    {
      id: "vascular",
      kind: "process",
      label: "Blocked pulmonary vessels waste ventilation",
      from: [{ id: "drive", verb: "if blood cannot reach the alveoli, then", type: "causes" }],
      why: {
        beginner: "A clot in the lung's blood vessels means air reaches parts of the lung that have no blood flowing past, so oxygen is not picked up.",
        student: "Pulmonary embolism creates dead space and ventilation-perfusion mismatch; drive rises and arterial carbon dioxide is often low. A large clot strains the right ventricle.",
      },
      claims: ["RSP-BRL-010"],
    },
    {
      id: "pleura",
      kind: "process",
      label: "Air or fluid in the pleura stops the lung expanding",
      from: [{ id: "drive", verb: "if the lung is compressed, then", type: "causes" }],
      why: {
        beginner: "Air or fluid around the lung squashes it, so it cannot fill properly.",
        student: "Pneumothorax and pleural effusion restrict one lung; chest wall deformity, obesity and neuromuscular weakness restrict both.",
      },
      claims: ["RSP-BRL-010"],
    },
    {
      id: "dyspnoea",
      kind: "symptom",
      label: "Breathlessness with a tempo",
      from: [
        { id: "airways", verb: "raises the work of breathing, felt as", type: "causes" },
        { id: "alveoli", verb: "raises drive, felt as", type: "causes" },
        { id: "vascular", verb: "raises drive, felt as", type: "causes" },
        { id: "pleura", verb: "restricts each breath, felt as", type: "causes" },
      ],
      predict: "A patient became breathless within seconds. Which branches are most likely, and which are unlikely?",
      why: {
        beginner: "How quickly it came on is a strong clue: seconds suggests a clot, a collapsed lung or something inhaled; months suggests a slow disease.",
        student: "Sudden: pulmonary embolism, pneumothorax, anaphylaxis, foreign body. Hours to days: asthma, COPD exacerbation, pneumonia, acute heart failure. Weeks to months: interstitial lung disease, effusion, anaemia, chronic heart failure, tumour. Orthopnoea and paroxysmal nocturnal dyspnoea point to the heart.",
      },
      claims: ["RSP-BRL-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Wheeze, crackles or asymmetrical signs",
      from: [
        { id: "airways", verb: "is heard as wheeze", type: "reveals" },
        { id: "alveoli", verb: "is heard as crackles", type: "reveals" },
        { id: "pleura", verb: "is found as asymmetry", type: "reveals" },
      ],
      why: {
        beginner: "Listening to the chest tells you where the problem is: whistling for narrow tubes, crackling for wet air sacs, quiet on one side for air or fluid.",
        student: "Polyphonic wheeze: asthma or COPD. Fine crackles: oedema or fibrosis; coarse crackles with bronchial breathing: consolidation. Reduced expansion with hyper-resonance: pneumothorax; with stony dullness: effusion.",
      },
      claims: ["RSP-BRL-010"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Hypoxaemia with a clear chest",
      from: [{ id: "vascular", verb: "shows on the blood gas as", type: "reveals" }],
      why: {
        beginner: "Low oxygen when the chest sounds normal suggests the problem is in the lung's blood supply.",
        student: "Type 1 respiratory failure with low or normal carbon dioxide and a clear chest and radiograph should prompt a search for pulmonary embolism; also consider early pneumonia, right-to-left shunt and metabolic acidosis (a low bicarbonate, with a normal oxygen).",
      },
      claims: ["RSP-BRL-010"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Tiring muscles: rising carbon dioxide",
      from: [{ id: "airways", verb: "if the patient tires, leads to", type: "risk" }],
      why: {
        beginner: "If breathing stays hard for too long, the breathing muscles tire and carbon dioxide builds up, which is dangerous.",
        student: "Exhaustion or reduced drive causes type 2 respiratory failure: carbon dioxide rises, pH falls, and drowsiness follows. In acute asthma a normal carbon dioxide is already a warning sign.",
      },
      claims: ["RSP-BRL-010"],
    },
  ],
  mindMap: [
    { label: "Airways", items: ["Asthma", "COPD exacerbation", "Anaphylaxis", "Inhaled foreign body", "Upper airway obstruction"] },
    { label: "Alveoli and interstitium", items: ["Pneumonia", "Pulmonary oedema", "Interstitial lung disease", "Acute respiratory distress syndrome"] },
    { label: "Circulation", items: ["Pulmonary embolism", "Pulmonary hypertension", "Heart failure", "Arrhythmia", "Anaemia"] },
    { label: "Pleura and chest wall", items: ["Pneumothorax", "Pleural effusion", "Obesity", "Neuromuscular weakness", "Kyphoscoliosis"] },
    { label: "Outside the chest", items: ["Metabolic acidosis", "Anxiety and hyperventilation", "Deconditioning"] },
    { label: "Red flags", items: ["Respiratory rate above 30", "Unable to complete sentences", "Silent chest", "Hypotension", "Drowsiness", "Stridor"] },
    { label: "Key tests", items: ["Oxygen saturation", "Arterial blood gas", "ECG", "Chest radiograph", "Peak flow", "D-dimer or CT pulmonary angiography", "Echocardiogram"] },
  ],
  presentation: {
    symptoms: [
      { text: "Onset: sudden, over hours, or over months", node: "dyspnoea" },
      { text: "Orthopnoea, paroxysmal nocturnal dyspnoea and ankle swelling", node: "alveoli", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Wheeze, cough and sputum", node: "airways", presents: ["wheeze", "cough"] },
      { text: "Pleuritic chest pain", node: "pleura", presents: ["pain-on-inspiration", "chest-pain"] },
      { text: "Haemoptysis", node: "vascular", presents: ["haemoptysis"] },
      { text: "Fever, or risk factors for clots (immobility, surgery, cancer, oestrogen)", node: "drive", presents: ["fever"] },
    ],
    signs: [
      { text: "Raised respiratory rate, accessory muscle use, unable to complete sentences", node: "dyspnoea" },
      { text: "Wheeze or a silent chest", node: "signs", presents: ["wheeze"] },
      { text: "Crackles, raised jugular venous pressure, peripheral oedema", node: "signs" },
      { text: "Unilateral reduced expansion with hyper-resonance or stony dullness", node: "signs", presents: ["pleural-effusion-presentation"] },
      { text: "Central cyanosis, pallor, a swollen calf", node: "gas", presents: ["cyanosis", "pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Arterial blood gas: type 1 or type 2 respiratory failure, or metabolic acidosis", node: "gas" },
      { text: "Rising arterial carbon dioxide with falling pH", node: "failure" },
      { text: "Chest radiograph: consolidation, oedema, pneumothorax, effusion or a clear film", node: "signs" },
    ],
  },
  investigations: {
    initial: [
      { test: "Oxygen saturation, respiratory rate and peak flow", shows: "Severity, and in asthma a comparison with best or predicted peak flow.", node: "airways", claims: ["RSP-BRL-001", "RSP-BRL-020"] },
      {
        test: "Arterial blood gas",
        shows: {
          beginner: "How much oxygen and carbon dioxide is in the blood, and whether it is too acidic.",
          student: "Separates type 1 failure (low oxygen) from type 2 (raised carbon dioxide) and shows metabolic acidosis as a cause of breathlessness. Interpret oxygen against the inspired oxygen.",
        },
        node: "gas",
        claims: ["RSP-BRL-020"],
      },
      { test: "ECG", shows: "Arrhythmia, ischaemia, or signs of right heart strain.", node: "vascular", claims: ["RSP-BRL-020"] },
      { test: "Chest radiograph", shows: "Pneumothorax, consolidation, pulmonary oedema, effusion, or a clear film that should raise suspicion of pulmonary embolism.", node: "signs", claims: ["RSP-BRL-020"] },
      { test: "Bloods: FBC, U&E, CRP; troponin and natriuretic peptide when the heart is suspected", shows: "Anaemia, infection, renal function and cardiac strain.", node: "drive", claims: ["RSP-BRL-020"] },
    ],
    confirmatory: [
      { test: "Wells score with D-dimer or CT pulmonary angiography", shows: "Excludes or confirms pulmonary embolism, depending on pre-test probability.", node: "vascular", claims: ["RSP-BRL-020"] },
      { test: "Echocardiogram", shows: "Ventricular function, valve disease and right ventricular strain.", node: "alveoli", claims: ["RSP-BRL-020"] },
    ],
    definitive: [
      { test: "Spirometry and full lung function tests (when stable)", shows: "Obstructive or restrictive pattern and gas transfer for chronic breathlessness.", node: "airways", claims: ["RSP-BRL-020"] },
      { test: "High-resolution CT of the chest", shows: "Interstitial lung disease, bronchiectasis or emphysema when the cause of chronic breathlessness is unclear.", node: "alveoli", claims: ["RSP-BRL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment; sit the patient up; call for senior help if the patient is peri-arrest, exhausted, drowsy or has stridor", claims: ["RSP-BRL-001", "RSP-BRL-020"] },
      { action: "Oxygen to a target saturation of 94 to 98%, or 88 to 92% if at risk of hypercapnic respiratory failure", claims: ["RSP-BRL-020"] },
      { action: "Treat a reversible emergency at once: decompress a tension pneumothorax, intramuscular adrenaline for anaphylaxis, nebulised bronchodilators for acute asthma", claims: ["RSP-BRL-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: antibiotics for pneumonia, diuretics for pulmonary oedema, anticoagulation for pulmonary embolism, bronchodilators and steroids for asthma or COPD", claims: ["RSP-BRL-001", "RSP-BRL-020"] },
      { action: "Repeat the blood gas to judge response, especially when carbon dioxide was raised or oxygen is being given to a patient with COPD", claims: ["RSP-BRL-020"] },
    ],
    definitive: [
      { action: "Chronic breathlessness: pulmonary rehabilitation, optimised treatment of each contributing cause, and a breathlessness management plan", claims: ["RSP-BRL-020"] },
    ],
    escalation: [
      { action: "Rising carbon dioxide with acidosis, exhaustion or falling consciousness: discuss with critical care for non-invasive or invasive ventilation", claims: ["RSP-BRL-020"] },
      { action: "Pulmonary embolism with shock: senior and critical care review for thrombolysis", claims: ["RSP-BRL-020"] },
    ],
  },
  reasoning: [
    { answer: "Chemoreceptors and the brainstem match ventilation to need; at rest the work of breathing is not noticed." },
    { answer: "Drive rises or the load rises: narrowed airways, filled or stiff alveoli, blocked pulmonary vessels, a compressed lung, or extra demand from anaemia or acidosis." },
    { answer: "Hypoxaemia, hypercapnia when the muscles tire, right heart strain, and in the worst cases respiratory or cardiac arrest." },
    { answer: "Breathlessness with a tempo, plus wheeze, crackles, asymmetrical chest signs, or a clear chest with hypoxia." },
    { answer: "Most likely: asthma, COPD exacerbation, pneumonia, heart failure. Most dangerous: tension pneumothorax, pulmonary embolism, anaphylaxis, acute pulmonary oedema, upper airway obstruction, life-threatening asthma." },
    { answer: "Respiratory rate above 30, unable to complete sentences, silent chest, cyanosis, hypotension, drowsiness, stridor, a normal or rising carbon dioxide in acute asthma." },
    { answer: "Stabilise with ABCDE and targeted oxygen, treat any immediately reversible cause, localise by tempo and examination, then confirm with blood gas, ECG and chest radiograph." },
    { answer: "Risk of hypercapnia (targets change), haemodynamic instability, a clear chest with hypoxia, and whether the problem is new or a known chronic disease." },
  ],
  twist: {
    change: "The same sudden breathlessness occurs in a tall, thin 22-year-old man, with hyper-resonance and absent breath sounds on the left, the trachea deviated to the right and a blood pressure of 78/40 mmHg.",
    consequence: "This is a tension pneumothorax. It is a clinical diagnosis: decompress immediately without waiting for a chest radiograph, then insert a chest drain.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with a pulmonary embolism can be hypoxic and breathless with a clear chest and a normal chest radiograph.",
      prompt: "Where is the problem, and why does listening to the chest miss it?",
      keyPoints: ["The clot blocks blood flow, not air flow", "Ventilated alveoli are not perfused (dead space)", "Ventilation-perfusion mismatch causes hypoxaemia", "Airways and alveoli are normal, so no wheeze or crackles"],
      model: "A pulmonary embolism blocks the pulmonary arteries, so air still reaches alveoli but no blood passes them. The resulting ventilation-perfusion mismatch lowers arterial oxygen and drives breathing. The airways and alveoli are normal, so there is nothing to hear and the radiograph may be clear.",
      rule: "Clear chest plus hypoxia: think of the circulation.",
    },
    q2: {
      kind: "recognition",
      stem: "A 28-year-old with known asthma is breathless. She cannot complete sentences, her peak flow is 30% of best, the chest is almost silent and her arterial carbon dioxide is 5.8 kPa.",
      prompt: "How severe is this, and what single finding is most alarming?",
      keyPoints: ["Life-threatening asthma", "Silent chest means little air movement", "Normal or rising carbon dioxide means exhaustion", "Peak flow below a third of best"],
      model: "This is life-threatening asthma. The silent chest shows almost no air movement, and a carbon dioxide in the normal range in a patient breathing this hard means she is tiring. She needs immediate treatment and early critical care involvement.",
      answerLabel: "Life-threatening acute asthma",
      rule: "In acute asthma, a normal carbon dioxide is not reassuring.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 72-year-old man has become increasingly breathless over two days. He must sleep propped up, has bilateral fine basal crackles, a raised jugular venous pressure and pitting ankle oedema.",
      lead: "Which mechanism best explains his breathlessness?",
      options: [
        { text: "Fluid in the alveoli from raised left atrial pressure", why: "Correct. Orthopnoea, crackles, raised JVP and oedema indicate heart failure with pulmonary oedema." },
        { text: "Airway narrowing from bronchospasm", why: "Would give wheeze without crackles and a raised JVP.", errorType: "discrimination" },
        { text: "Dead space from pulmonary embolism", why: "Usually a clear chest; crackles and orthopnoea point elsewhere.", errorType: "discrimination" },
        { text: "Pleural air compressing the lung", why: "Would be unilateral with hyper-resonance.", errorType: "reading" },
        { text: "Metabolic acidosis driving ventilation", why: "Would not cause crackles or orthopnoea.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Orthopnoea and paroxysmal nocturnal dyspnoea occur when lying flat shifts blood into the chest and raises pulmonary venous pressure further in a failing left ventricle.",
      rule: "Crackles, orthopnoea and a raised JVP: the heart.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old woman is breathless with a respiratory rate of 28 and saturation of 92% on air. Her chest is clear on examination.",
      lead: "Which first investigation gives the most useful immediate information?",
      options: [
        { text: "Arterial blood gas", why: "Correct. Shows the type of respiratory failure and whether a metabolic acidosis is driving breathing." },
        { text: "High-resolution CT of the chest", why: "Not a first-hour test.", errorType: "sequencing" },
        { text: "Spirometry", why: "Not possible or useful in acute distress.", errorType: "sequencing" },
        { text: "Sputum culture", why: "Slow and unlikely to help with a clear chest.", errorType: "application" },
        { text: "Echocardiogram", why: "May be needed later but does not assess gas exchange now.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "An arterial blood gas alongside the ECG and chest radiograph separates hypoxic, hypercapnic and metabolic causes quickly.",
      rule: "Acutely breathless: gas, ECG, film.",
    },
    q5: {
      kind: "management",
      stem: "A 68-year-old with known severe COPD is breathless with saturations of 84% on air. His previous blood gases have shown a raised carbon dioxide.",
      lead: "What is the most appropriate initial oxygen strategy?",
      options: [
        { text: "Controlled oxygen via a Venturi mask, targeting 88 to 92%, then a blood gas", why: "Correct. Avoids worsening hypercapnia while correcting hypoxaemia." },
        { text: "High-flow oxygen via a non-rebreather mask until saturations are 100%", why: "Risks worsening hypercapnic respiratory failure in a patient known to retain carbon dioxide.", errorType: "threshold" },
        { text: "Withhold oxygen to preserve hypoxic drive", why: "Hypoxaemia kills; give controlled oxygen.", errorType: "mechanism" },
        { text: "Start non-invasive ventilation before any gas", why: "The decision rests on the blood gas after initial treatment.", errorType: "sequencing" },
        { text: "Oxygen to a target of 94 to 98%", why: "The usual target, but not for a patient at risk of hypercapnia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Patients at risk of type 2 respiratory failure are given controlled oxygen to a lower target, with a blood gas to check carbon dioxide and pH.",
      rule: "Known carbon dioxide retainer: 88 to 92%.",
      safetyCritical: true,
    },
  },
  levels: {
    "Respiratory drive meets the load of breathing": { beginner: "The brain sets how hard to breathe" },
    "Narrowed airways raise resistance": { beginner: "Narrow breathing tubes" },
    "Fluid, pus or scarring stiffens the air sacs": { beginner: "Wet or scarred air sacs" },
    "Blocked pulmonary vessels waste ventilation": { beginner: "A clot blocks blood flow through the lung" },
    "Air or fluid in the pleura stops the lung expanding": { beginner: "Air or fluid squashes the lung" },
    "Breathlessness with a tempo": { beginner: "Short of breath: how fast it came on matters" },
    "Wheeze, crackles or asymmetrical signs": { beginner: "What you hear in the chest" },
    "Hypoxaemia with a clear chest": { beginner: "Low oxygen but the chest sounds normal" },
    "Tiring muscles: rising carbon dioxide": { beginner: "Tired breathing muscles let carbon dioxide build up" },
  },
  enquiry: {
    opening: "Oxygen levels and breathlessness often disagree, which says something about where the sensation comes from.",
    questions: [
      {
        question: "Why can a patient feel desperately breathless with normal blood gases, while another is calm with low oxygen?",
        status: "emerging",
        answer: {
          beginner: "Breathlessness is a feeling made by the brain. It depends on how hard you are trying to breathe and whether each breath feels like it worked, not just on the oxygen level.",
          student: "The sensation reflects a mismatch between the motor command sent to the respiratory muscles and the feedback from lungs and chest wall, plus chemical drive. Anxiety raises perceived effort, while chronic adaptation in COPD blunts the response to mild hypoxaemia.",
          advanced: "Imaging studies link breathlessness to brain regions involved in threat and interoception, which may explain why expectation, fear and context alter it, and why approaches such as a handheld fan and breathing techniques can reduce it without changing gases. The relative weight of each pathway in different diseases is still being worked out.",
        },
        discriminate: "Compare breathlessness ratings with measured effort (for example respiratory muscle activity) and gases in the same patient under different conditions.",
        limits: "Most evidence comes from small laboratory studies; individual variation is large.",
        claims: ["RSP-BRL-010"],
      },
    ],
  },
  sources: [S.cksBreathlessness, S.ukGuidance, S.textbook],
  claims: [
    { id: "RSP-BRL-010", text: "Control of breathing and the sensation of breathlessness; airway, alveolar, pulmonary vascular, pleural and non-respiratory mechanisms; tempo of onset; examination findings that separate causes; blood gas patterns; type 2 respiratory failure from exhaustion; neuromechanical dissociation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RSP-BRL-001", text: "Breathlessness is acute (minutes), subacute (hours to days) or chronic (weeks to months). Common causes: silent MI, arrhythmia, acute pulmonary oedema, chronic heart failure, asthma, COPD, pneumonia, PE, lung cancer, pleural effusion, anaemia, diaphragmatic splinting (ascites, obesity, pregnancy) and psychogenic breathlessness. Start with an airway, breathing and circulation assessment and observations including oxygen saturation. Emergency admission for rapidly worsening heart failure, anaphylaxis, suspected sepsis, ECG showing arrhythmia or MI, features of PE, pneumothorax, pulmonary oedema, SVC obstruction or tamponade, or severe asthma or COPD exacerbation. While awaiting transfer, give oxygen if saturation is 94% or less, unless at risk of hypercapnia. Otherwise treat the cause and investigate.", source: "nice-cks-breathlessness", locator: "Summary", review: "unreviewed" },
    { id: "RSP-BRL-020", text: "ABCDE assessment; target oxygen saturations of 94 to 98% or 88 to 92% in those at risk of hypercapnia; arterial blood gas, ECG, chest radiograph and bloods first; pre-test probability with D-dimer or CT pulmonary angiography for pulmonary embolism; echocardiography; lung function and CT for chronic breathlessness; immediate treatment of tension pneumothorax, anaphylaxis and acute asthma; treating the cause; pulmonary rehabilitation; escalation for ventilatory support or thrombolysis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
