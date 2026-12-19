import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Respiratory failure, type 1 and type 2. Teaching draft, not clinically reviewed.
 * Oxygen targets, ventilation criteria and long-term oxygen criteria are general UK teaching and have not
 * been checked against British Thoracic Society or NICE guidance.
 */
export const respiratoryFailure: TopicPage = {
  slug: "respiratory-failure",
  vignette: {
    text:
      "A 71-year-old man with long-standing chronic obstructive pulmonary disease is brought in by ambulance after three days of worsening breathlessness and green sputum. He was given high-flow oxygen by mask on the way and his saturation is 99%. He is drowsy, with a bounding pulse, warm hands and a coarse flapping tremor. Arterial blood gas: pH 7.27, PaO2 13.8 kPa, PaCO2 9.6 kPa, bicarbonate 33 mmol/L.",
    question: "His oxygen level is now more than adequate. Why is he drowsy, and what does the bicarbonate tell you?",
    reveal:
      "Acute-on-chronic type 2 respiratory failure made worse by uncontrolled oxygen. The raised bicarbonate shows his kidneys have been compensating for a chronically high carbon dioxide; the low pH shows a new rise on top. Reduce oxygen to a controlled concentration aiming for a saturation of 88 to 92%, treat the exacerbation, and repeat the gas. If acidosis and hypercapnia persist he needs non-invasive ventilation. Oxygen is not stopped altogether, because hypoxia would be more dangerous still.",
  },
  summary: {
    beginner:
      "The lungs have two jobs: bring oxygen in and take carbon dioxide out. Respiratory failure means the oxygen in the blood is too low. In type 1 only the oxygen is low. In type 2 the person is not moving enough air, so carbon dioxide builds up as well, making the blood acid and the person drowsy. Treatment is oxygen in the right amount, help with breathing if needed, and fixing the cause.",
    student:
      "Respiratory failure is an arterial oxygen tension (PaO2) below 8 kPa. Type 1: low PaO2 with a normal or low carbon dioxide tension (PaCO2), caused by ventilation-perfusion (V/Q) mismatch or shunt, as in pneumonia, pulmonary oedema, pulmonary embolism, asthma and fibrosis. Type 2: low PaO2 with PaCO2 above 6 kPa, caused by alveolar hypoventilation, as in chronic obstructive pulmonary disease (COPD), exhaustion, opioids, neuromuscular disease, chest wall deformity and obesity hypoventilation. Diagnose with an arterial blood gas. Give oxygen to a target saturation of 94 to 98%, or 88 to 92% in people at risk of hypercapnia using controlled oxygen, and recheck the gas. Persistent respiratory acidosis in COPD despite optimal treatment is an indication for non-invasive ventilation (NIV). Treat the cause.",
    advanced:
      "The two types are stages as much as categories: a tiring patient with type 1 failure becomes type 2. Oxygen-induced hypercapnia in COPD is due mainly to release of hypoxic vasoconstriction worsening V/Q matching and to the Haldane effect, with reduced ventilatory drive playing a smaller part. The alveolar-arterial gradient separates pure hypoventilation (normal gradient) from lung disease (widened). Chronic hypercapnia is tolerated because renal bicarbonate retention restores pH.",
  },
  normal: {
    beginner: "Each breath brings fresh air to millions of tiny sacs wrapped in blood vessels. Oxygen crosses into the blood and carbon dioxide crosses out.",
    student:
      "PaCO2 is set by alveolar ventilation relative to carbon dioxide production and is tightly controlled by central chemoreceptors. PaO2 depends on inspired oxygen, alveolar ventilation and the matching of ventilation to perfusion. Normal values on air are a PaO2 of roughly 11 to 13 kPa and a PaCO2 of 4.7 to 6.0 kPa.",
    advanced: "Because the oxyhaemoglobin curve is flat at the top, overventilated alveoli cannot make up for underventilated ones for oxygen, whereas they can for carbon dioxide; this is why V/Q mismatch lowers PaO2 before it raises PaCO2.",
  },
  keyPoints: [
    "PaO2 below 8 kPa is respiratory failure; PaCO2 above 6 kPa makes it type 2.",
    "Type 1 is a gas exchange problem; type 2 is a ventilation (pump) problem.",
    "Target saturation 94 to 98%, or 88 to 92% if at risk of hypercapnia. Never withhold oxygen from a severely hypoxic patient.",
    "A raised bicarbonate with a near-normal pH means the hypercapnia is chronic.",
    "COPD with pH below 7.35 and raised PaCO2 despite optimal treatment: non-invasive ventilation.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Disease of the lungs, airways, chest wall, muscles or respiratory drive",
      why: {
        beginner: "Something damages the air sacs, narrows the airways, weakens the breathing muscles or dulls the brain's signal to breathe.",
        student: "Gas exchange disorders (pneumonia, oedema, embolism, fibrosis, acute respiratory distress syndrome) and pump disorders (COPD, severe asthma, sedatives, neuromuscular disease, kyphoscoliosis, obesity).",
      },
      claims: ["RESP-RF-010"],
    },
    {
      id: "vq",
      kind: "process",
      label: "Ventilation-perfusion mismatch or shunt",
      from: [{ id: "cause", verb: "in the lung produces", type: "causes" }],
      predict: "Some alveoli are poorly ventilated and others are overventilated. Which gas can the good alveoli compensate for, and which can they not?",
      why: {
        beginner: "Blood flows past air sacs that are not getting fresh air, so it leaves the lung without enough oxygen.",
        student: "Blood from low V/Q units is poorly oxygenated. Well-ventilated units cannot add extra oxygen because haemoglobin there is already saturated, but they can remove extra carbon dioxide.",
      },
      claims: ["RESP-RF-010"],
    },
    {
      id: "hypox",
      kind: "lab",
      label: "PaO2 below 8 kPa",
      from: [{ id: "vq", verb: "lowers arterial oxygen to", type: "causes" }],
      why: "Below about 8 kPa the oxyhaemoglobin curve steepens, so small further falls in PaO2 cause large falls in saturation and oxygen delivery.",
      claims: ["RESP-RF-010"],
    },
    {
      id: "drive",
      kind: "compensation",
      label: "Breathing faster keeps carbon dioxide normal or low",
      from: [{ id: "hypox", verb: "stimulates", type: "compensates" }],
      why: {
        beginner: "The person breathes faster and harder. That clears carbon dioxide well but cannot fully restore oxygen.",
        student: "Peripheral chemoreceptors and lung receptors raise minute ventilation. PaCO2 is normal or low: type 1 failure. The cost is a high work of breathing.",
      },
      claims: ["RESP-RF-010"],
    },
    {
      id: "hypovent",
      kind: "process",
      label: "Alveolar hypoventilation",
      from: [
        { id: "cause", verb: "affecting the pump or the drive produces", type: "causes" },
        { id: "drive", verb: "when the muscles tire gives way to", type: "worsens" },
      ],
      why: {
        beginner: "Not enough air moves in and out, either because the person cannot breathe hard enough or because they are too exhausted to keep it up.",
        student: "Reduced minute ventilation, or a rise in dead space that makes ventilation ineffective. In COPD, hyperinflation puts the diaphragm at a mechanical disadvantage and the load exceeds muscle capacity.",
      },
      claims: ["RESP-RF-010"],
    },
    {
      id: "hypercap",
      kind: "lab",
      label: "PaCO2 above 6 kPa with respiratory acidosis",
      from: [{ id: "hypovent", verb: "raises carbon dioxide, giving", type: "causes" }],
      why: {
        beginner: "Carbon dioxide that is not breathed out dissolves in the blood and makes it acid.",
        student: "PaCO2 is inversely proportional to alveolar ventilation. An acute rise lowers pH; this is type 2 failure. PaO2 also falls, because carbon dioxide displaces oxygen in the alveolus.",
      },
      claims: ["RESP-RF-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Breathlessness, confusion, drowsiness, headache",
      from: [
        { id: "hypox", verb: "causes", type: "causes" },
        { id: "hypercap", verb: "adds drowsiness and headache to", type: "worsens" },
      ],
      why: {
        beginner: "Low oxygen makes people restless and confused. High carbon dioxide makes them sleepy, with a headache and warm, flushed skin.",
        student: "Hypoxia: agitation, confusion, tachycardia, cyanosis. Hypercapnia: vasodilatation (headache, bounding pulse, warm peripheries), flapping tremor, drowsiness progressing to coma.",
      },
      claims: ["RESP-RF-010"],
    },
    {
      id: "renal",
      kind: "compensation",
      label: "Kidneys retain bicarbonate over days",
      from: [{ id: "hypercap", verb: "if sustained prompts", type: "compensates" }],
      why: "Renal bicarbonate retention returns pH towards normal in chronic hypercapnia. A high bicarbonate with a normal pH means chronic; a high bicarbonate with a low pH means acute-on-chronic.",
      claims: ["RESP-RF-010"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Pulmonary hypertension, cor pulmonale, polycythaemia; coma and arrest",
      from: [
        { id: "hypox", verb: "when chronic leads to", type: "risk" },
        { id: "hypercap", verb: "when severe leads to coma and", type: "risk" },
      ],
      why: {
        beginner: "Long-term low oxygen strains the right side of the heart and thickens the blood. A sudden severe rise in carbon dioxide causes coma and stops breathing.",
        student: "Chronic hypoxic vasoconstriction raises pulmonary artery pressure, causing right ventricular failure; erythropoietin raises haematocrit. Acutely, carbon dioxide narcosis and severe acidosis lead to respiratory and cardiac arrest.",
      },
      claims: ["RESP-RF-010"],
    },
  ],
  mindMap: [
    { label: "Type 1 causes", items: ["Pneumonia", "Pulmonary oedema", "Pulmonary embolism", "Acute asthma", "Pulmonary fibrosis", "Acute respiratory distress syndrome"] },
    { label: "Type 2 causes", items: ["COPD", "Exhaustion in any severe lung disease", "Opioids and sedatives", "Neuromuscular disease", "Chest wall deformity", "Obesity hypoventilation"] },
    { label: "Mechanisms of hypoxaemia", items: ["V/Q mismatch", "Shunt", "Hypoventilation", "Diffusion impairment", "Low inspired oxygen"] },
    { label: "Oxygen delivery", items: ["Nasal cannulae", "Venturi mask", "Reservoir mask", "High-flow nasal oxygen"] },
    { label: "Ventilatory support", items: ["Continuous positive airway pressure", "Non-invasive ventilation", "Invasive ventilation", "Long-term oxygen therapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness", node: "symptoms", presents: ["breathlessness"] },
      { text: "Restlessness, agitation or confusion", node: "hypox", presents: ["confusion-acute-and-chronic"] },
      { text: "Morning headache and drowsiness", node: "hypercap", presents: ["headache"] },
    ],
    signs: [
      { text: "Central cyanosis", node: "hypox", presents: ["cyanosis"] },
      { text: "Raised respiratory rate and use of accessory muscles; a falling rate is a late and ominous sign", node: "drive" },
      { text: "Flapping tremor, bounding pulse, warm peripheries", node: "hypercap" },
      { text: "Reduced consciousness", node: "comp", presents: ["decreased-loss-of-consciousness"] },
      { text: "Raised jugular venous pressure and ankle oedema in chronic disease", node: "comp", presents: ["peripheral-oedema-and-ankle-swelling"] },
    ],
    labs: [
      { text: "Arterial blood gas: PaO2 below 8 kPa", node: "hypox" },
      { text: "PaCO2 above 6 kPa with low pH (acute) or raised bicarbonate (chronic)", node: "renal" },
      { text: "Raised haemoglobin and haematocrit in chronic hypoxia", node: "comp" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Pulse oximetry and arterial blood gas, noting the inspired oxygen",
        shows: {
          beginner: "How much oxygen and carbon dioxide are in the blood, and whether the blood has turned acid.",
          student: "Read in order: PaO2 for failure, PaCO2 for type, pH for acuteness, bicarbonate for chronic compensation. Oximetry cannot detect hypercapnia.",
        },
        node: "hypox",
        claims: ["RESP-RF-001", "RESP-RF-020"],
      },
      { test: "Chest radiograph, ECG, FBC, urea and electrolytes, CRP", shows: "The cause (consolidation, oedema, pneumothorax, hyperinflation), right heart strain, infection and polycythaemia.", node: "cause", claims: ["RESP-RF-020"] },
    ],
    confirmatory: [
      { test: "Repeat arterial blood gas 30 to 60 minutes after starting or changing oxygen, and after any deterioration", shows: "Whether oxygen is adequate and whether carbon dioxide is rising.", node: "hypercap", claims: ["RESP-RF-001", "RESP-RF-020"] },
      { test: "Alveolar-arterial oxygen gradient", shows: "Normal in pure hypoventilation; widened when the lungs themselves are diseased.", node: "vq", claims: ["RESP-RF-010"] },
    ],
    definitive: [
      { test: "Tests for the cause: CT pulmonary angiogram, echocardiography, spirometry when stable, vital capacity and sleep studies in suspected neuromuscular or hypoventilation disorders", shows: "Embolism, heart failure, airflow obstruction, respiratory muscle weakness or nocturnal hypoventilation.", node: "cause", claims: ["RESP-RF-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Airway, breathing, circulation. Critically ill: high-concentration oxygen by reservoir mask, then titrate down to a saturation of 94 to 98%", claims: ["RESP-RF-020"] },
      { action: "At risk of hypercapnia (COPD, obesity hypoventilation, neuromuscular or chest wall disease): controlled oxygen by Venturi mask aiming for 88 to 92%, with an early blood gas", claims: ["RESP-RF-020"] },
    ],
    firstLine: [
      { action: "Treat the cause: bronchodilators and steroids, antibiotics, diuretics, anticoagulation, naloxone for opioid toxicity", claims: ["RESP-RF-020"] },
      { action: "Sit upright, clear secretions with physiotherapy, write a target saturation on the drug chart", claims: ["RESP-RF-020"] },
    ],
    definitive: [
      { action: "Acute hypercapnic failure in COPD with pH below 7.35 and PaCO2 above 6.5 kPa persisting after an hour of optimal treatment and controlled oxygen: non-invasive ventilation", claims: ["RESP-RF-001", "RESP-RF-020"] },
      { action: "Type 1 failure not correcting with a mask: continuous positive airway pressure (for example in cardiogenic pulmonary oedema) or high-flow nasal oxygen, under senior supervision", claims: ["RESP-RF-020"] },
    ],
    escalation: [
      { action: "Worsening acidosis, falling consciousness, exhaustion or failure of non-invasive support: critical care review for intubation and ventilation, with an agreed ceiling of treatment", claims: ["RESP-RF-020"] },
      { action: "Chronic hypoxaemia when stable: assess for long-term oxygen therapy (PaO2 below 7.3 kPa, or below 8 kPa with polycythaemia, peripheral oedema or pulmonary hypertension) for at least 15 hours a day in people who do not smoke; home non-invasive ventilation for chronic hypercapnia in selected patients", claims: ["RESP-RF-020"] },
    ],
  },
  reasoning: [
    { answer: "Ventilation removes carbon dioxide and, matched to perfusion, loads oxygen onto haemoglobin." },
    { answer: "Either gas exchange fails (mismatch or shunt) or the ventilatory pump fails (hypoventilation)." },
    { answer: "Hypoxaemia alone if ventilation can rise; hypoxaemia with hypercapnia and acidosis if it cannot." },
    { answer: "Breathlessness, cyanosis and agitation; with hypercapnia, headache, flapping tremor, bounding pulse and drowsiness." },
    { answer: "Type 1: pneumonia, oedema, embolism, asthma. Type 2: COPD, sedatives, neuromuscular or chest wall disease, obesity, exhaustion." },
    { answer: "Falling consciousness, a falling respiratory rate, a rising PaCO2 in asthma, pH below 7.35, saturation not reaching target." },
    { answer: "Correct hypoxia to a set target, find out early whether carbon dioxide is rising, treat the cause, and support ventilation when acidosis persists." },
    { answer: "The PaCO2 and pH, the risk of hypercapnia, the response to an hour of treatment, and the agreed ceiling of care." },
  ],
  twist: {
    change: "The same blood gas (pH 7.27, PaCO2 9.6 kPa) is found in a 24-year-old with no lung disease who was found unresponsive at a party with pinpoint pupils and a respiratory rate of 6 per minute. His bicarbonate is 24 mmol/L and the chest radiograph is clear.",
    consequence: "This is acute type 2 failure from loss of respiratory drive, not from lung disease. The normal bicarbonate shows it is new. He needs airway support, assisted ventilation and naloxone, not a Venturi mask and bronchodilators.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why ventilation-perfusion mismatch lowers the PaO2 but usually leaves the PaCO2 normal.",
      prompt: "Compare the shapes of the oxygen and carbon dioxide dissociation curves.",
      keyPoints: ["Low V/Q units return poorly oxygenated blood", "High V/Q units cannot add oxygen: haemoglobin is already saturated", "Carbon dioxide content falls in proportion to ventilation, so high V/Q units compensate", "Increased total ventilation therefore corrects PaCO2 but not PaO2"],
      model: "Blood from poorly ventilated alveoli has a low oxygen content and a high carbon dioxide content. Overventilated alveoli cannot raise oxygen content much because the oxyhaemoglobin curve is flat at the top, but the carbon dioxide curve is nearly linear, so they can blow off extra carbon dioxide. Breathing harder therefore normalises PaCO2 while PaO2 stays low.",
      rule: "Good alveoli can compensate for carbon dioxide, not for oxygen.",
    },
    q2: {
      kind: "recognition",
      stem: "A stable outpatient with severe COPD has this gas on air: pH 7.38, PaO2 7.0 kPa, PaCO2 7.4 kPa, bicarbonate 34 mmol/L.",
      prompt: "Describe the gas.",
      keyPoints: ["PaO2 below 8 kPa: respiratory failure", "PaCO2 above 6 kPa: type 2", "Normal pH with raised bicarbonate: compensated", "Chronic type 2 respiratory failure; assess for long-term oxygen"],
      model: "Chronic compensated type 2 respiratory failure: hypoxaemia with hypercapnia, a normal pH and a raised bicarbonate from renal compensation.",
      answerLabel: "Chronic compensated type 2 respiratory failure",
      rule: "High carbon dioxide, normal pH, high bicarbonate: chronic.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 30-year-old with pneumonia has this gas on air: pH 7.47, PaO2 7.2 kPa, PaCO2 3.9 kPa, bicarbonate 23 mmol/L.",
      lead: "What does it show?",
      options: [
        { text: "Type 1 respiratory failure with respiratory alkalosis", why: "Correct. Hypoxaemia with a low PaCO2 from hyperventilation." },
        { text: "Type 2 respiratory failure", why: "Requires a raised PaCO2.", errorType: "threshold" },
        { text: "Normal gas for a breathless patient", why: "A PaO2 below 8 kPa is respiratory failure.", errorType: "threshold" },
        { text: "Metabolic alkalosis", why: "The bicarbonate is normal; the low PaCO2 explains the pH.", errorType: "reading" },
        { text: "Chronic compensated hypercapnia", why: "There is no hypercapnia and no raised bicarbonate.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Hypoxaemia drives hyperventilation, which lowers carbon dioxide and raises pH.",
      rule: "Low oxygen, low carbon dioxide: type 1.",
    },
    q4: {
      kind: "management",
      stem: "A 68-year-old with an exacerbation of COPD has had nebulised bronchodilators, steroids, antibiotics and 28% oxygen for an hour. Saturation is 89%. Repeat gas: pH 7.29, PaO2 7.9 kPa, PaCO2 8.6 kPa. He is alert.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Start non-invasive ventilation", why: "Correct. Persistent respiratory acidosis despite optimal treatment and controlled oxygen." },
        { text: "Increase oxygen to 15 litres per minute by reservoir mask", why: "His saturation is in the target range; more oxygen will worsen hypercapnia.", errorType: "mechanism" },
        { text: "Remove oxygen altogether", why: "He would become dangerously hypoxic.", errorType: "application" },
        { text: "Immediate intubation", why: "He is alert; non-invasive ventilation is tried first unless contraindicated.", errorType: "sequencing" },
        { text: "Continue the same treatment and repeat the gas tomorrow", why: "Acidosis with hypercapnia after an hour needs ventilatory support now.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Non-invasive ventilation unloads the respiratory muscles and raises alveolar ventilation, reducing the need for intubation in acidotic exacerbations of COPD.",
      rule: "COPD, pH below 7.35, carbon dioxide high after treatment: NIV.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A patient's PaO2 is 6.5 kPa on air and rises only to 7.5 kPa on 100% oxygen.",
      lead: "Which mechanism of hypoxaemia best explains this?",
      options: [
        { text: "Right-to-left shunt", why: "Correct. Shunted blood never meets alveolar gas, so added oxygen has little effect." },
        { text: "Ventilation-perfusion mismatch", why: "Usually corrects well with supplemental oxygen.", errorType: "discrimination" },
        { text: "Hypoventilation", why: "Corrects readily with oxygen; the PaCO2 would be raised.", errorType: "discrimination" },
        { text: "Diffusion impairment", why: "Corrects with a higher alveolar oxygen tension.", errorType: "mechanism" },
        { text: "Low inspired oxygen at altitude", why: "Corrected at once by supplemental oxygen.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Failure to correct on 100% oxygen is the mark of a true shunt, such as consolidated or collapsed lung or an intracardiac communication.",
      rule: "Does not correct with oxygen: shunt.",
    },
  },
  levels: {
    "Disease of the lungs, airways, chest wall, muscles or respiratory drive": { beginner: "Something stops the lungs or breathing muscles working" },
    "Ventilation-perfusion mismatch or shunt": { beginner: "Blood passes air sacs that have no fresh air" },
    "PaO2 below 8 kPa": { beginner: "Blood oxygen is too low" },
    "Breathing faster keeps carbon dioxide normal or low": { beginner: "Faster breathing clears carbon dioxide" },
    "Alveolar hypoventilation": { beginner: "Not enough air moves in and out" },
    "PaCO2 above 6 kPa with respiratory acidosis": { beginner: "Carbon dioxide builds up and the blood turns acid" },
    "Breathlessness, confusion, drowsiness, headache": { beginner: "Breathless, muddled, sleepy" },
    "Kidneys retain bicarbonate over days": { beginner: "The kidneys slowly balance the acid" },
    "Pulmonary hypertension, cor pulmonale, polycythaemia; coma and arrest": { beginner: "Heart strain over years; coma if sudden and severe" },
  },
  enquiry: {
    opening: "Generations of students were taught that oxygen makes patients with COPD stop breathing because they rely on low oxygen to drive respiration. The measurements tell a different story.",
    questions: [
      {
        question: "Why does high-concentration oxygen raise carbon dioxide in some people with COPD?",
        status: "established",
        answer: {
          beginner: "In damaged lungs, blood is steered away from badly aired parts. Extra oxygen undoes that steering, so more blood flows past air sacs that cannot get rid of carbon dioxide. Oxygen also makes the blood hold on to carbon dioxide less well.",
          student: "Three mechanisms: oxygen abolishes hypoxic pulmonary vasoconstriction, sending blood to poorly ventilated units and worsening V/Q matching (the largest effect); oxygenated haemoglobin carries less carbon dioxide (the Haldane effect), so more is in solution; and minute ventilation falls a little. Loss of hypoxic drive alone does not explain the rise.",
          advanced: "Physiological studies found that ventilation falls only briefly and modestly after oxygen is given, while PaCO2 continues to rise, and that increased dead-space ventilation accounts for most of the change. The relative size of each contribution varies between patients and studies, and which patients will retain carbon dioxide cannot be predicted reliably at the bedside, hence a target range for all those at risk.",
        },
        discriminate: "Measure minute ventilation, dead space and PaCO2 together before and after oxygen: if drive were the cause, ventilation would fall in proportion to the rise in carbon dioxide.",
        limits: "The proportions attributed to each mechanism come from small physiological studies and differ between them.",
        claims: ["RESP-RF-010"],
      },
    ],
  },
  sources: [S.ng115, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-RF-010", text: "Definitions of type 1 and type 2 respiratory failure, mechanisms of hypoxaemia, the differing effect of ventilation-perfusion mismatch on oxygen and carbon dioxide, alveolar hypoventilation, clinical features of hypoxia and hypercapnia, renal compensation, the alveolar-arterial gradient, consequences of chronic hypoxia, and mechanisms of oxygen-induced hypercapnia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-RF-001", text: "Exacerbations: hospital investigations (chest X-ray, arterial gases with inspired oxygen, ECG, FBC, U&E, theophylline level, sputum culture if purulent, blood cultures if febrile); nebuliser or hand-held inhaler, driven by air if hypercapnic or acidotic; oral corticosteroid for all admitted and for community exacerbations limiting daily activity, as prednisolone 30 mg daily for 5 days; oxygen to an individualised target; NIV as treatment of choice for persistent hypercapnic failure despite optimal therapy; doxapram only when NIV unavailable or inappropriate; spirometry before discharge.", source: "nice-ng115", locator: "Recommendations 1.3.3, 1.3.8, 1.3.11, 1.3.13, 1.3.14, 1.3.16, 1.3.25, 1.3.27, 1.3.29 to 1.3.32, 1.3.41", review: "unreviewed" },
    { id: "RESP-RF-020", text: "Arterial blood gas interpretation and repeat sampling after changes in oxygen; target saturations of 94 to 98% and 88 to 92%; controlled oxygen by Venturi mask; treating the cause; criteria for non-invasive ventilation in COPD; continuous positive airway pressure and high-flow oxygen for type 1 failure; escalation to invasive ventilation with a ceiling of care; criteria and duration for long-term oxygen therapy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
