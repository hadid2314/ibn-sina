import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Wheeze (presentation). Teaching draft, not clinically reviewed.
 * Assessment, severity and first-hour management points are general UK teaching and have not been checked
 * against BTS/SIGN, NICE, Resuscitation Council UK or other UK guidance.
 */
export const wheeze: TopicPage = {
  slug: "wheeze",
  vignette: {
    text:
      "A 24-year-old woman comes to the emergency department with wheeze and breathlessness that started yesterday after a cold and have worsened overnight. She used her blue inhaler ten times this morning without relief. She can say only a few words per breath. Her respiratory rate is 30 breaths per minute, heart rate 120 beats per minute and oxygen saturation 93% on air. Her peak flow is 40% of her best. There is widespread expiratory wheeze.",
    question: "What is causing her wheeze, and what do you do first?",
    reveal:
      "Acute severe asthma: peak flow between a third and a half of her best, unable to complete sentences, tachypnoea and tachycardia. She has no life-threatening features yet, but needs treatment at once: oxygen to a target of 94 to 98%, nebulised salbutamol driven by oxygen with ipratropium, oral prednisolone or intravenous hydrocortisone, an arterial blood gas if saturations are low or she worsens, and close reassessment with escalation (intravenous magnesium, senior and critical care review) if she does not improve.",
  },
  summary: {
    beginner:
      "A wheeze is a whistling sound made when air is forced through narrowed breathing tubes, usually when breathing out. It is most often caused by asthma or chronic obstructive pulmonary disease (COPD), but can also come from a severe allergic reaction, fluid on the lungs from a weak heart, chest infections in babies, or something blocking one airway, such as an inhaled object or a tumour.",
    student:
      "Wheeze is a continuous, musical, usually expiratory sound from narrowed intrathoracic airways. Polyphonic wheeze (many notes) means widespread narrowing: asthma, COPD, anaphylaxis, bronchiolitis or viral-induced wheeze in children, and cardiac wheeze from bronchial wall oedema in pulmonary oedema. A fixed monophonic or localised wheeze suggests a single obstruction: tumour or inhaled foreign body. Inspiratory noise from the upper airway is stridor, which is a different and urgent sign. Assess severity (ability to speak, respiratory rate, saturations, peak expiratory flow (PEF) as a percentage of best or predicted, and a blood gas); in acute asthma a PEF of 33 to 50% is severe and below 33% life-threatening. A silent chest is more dangerous than a loud wheeze.",
    advanced:
      "Wheeze needs flow to be heard, so its loudness says little about severity: as obstruction worsens and the patient tires, flow falls and wheeze can disappear. Diagnostic labels overlap: some adults have features of both asthma and COPD, and wheeze in preschool children is often episodic and viral rather than asthma. Variable obstruction (reversibility, peak flow variability, raised exhaled nitric oxide) is the hallmark of asthma, whereas fixed obstruction after bronchodilator defines COPD.",
  },
  normal: {
    beginner: "Air normally flows quietly through wide, open breathing tubes.",
    student:
      "Airway calibre is set by smooth muscle tone, wall thickness, secretions in the lumen and the elastic recoil of surrounding lung that holds small airways open. Airways narrow slightly during expiration as intrathoracic pressure rises, but flow remains quiet.",
    advanced: "Resistance varies with the fourth power of the radius in laminar flow, so a small loss of radius sharply increases resistance and work of breathing.",
  },
  keyPoints: [
    "Polyphonic wheeze: widespread narrowing. Monophonic or localised: a single obstruction.",
    "Inspiratory noise from the upper airway is stridor, not wheeze.",
    "A silent chest is more dangerous than a loud wheeze.",
    "Acute asthma: PEF 33 to 50% severe, below 33% life-threatening.",
    "Wheeze with crackles and orthopnoea: consider pulmonary oedema.",
  ],
  mechanism: [
    {
      id: "flow",
      kind: "trigger",
      label: "Air forced through a narrowed airway vibrates its walls",
      why: {
        beginner: "When a breathing tube narrows, air rushes through faster and makes the walls flutter, producing a whistle.",
        student: "Narrowing raises airflow velocity; the airway wall and secretions oscillate, generating a musical sound. Narrowing is worse in expiration, when intrathoracic airways are compressed.",
      },
      claims: ["RSP-WHZ-010"],
    },
    {
      id: "spasm",
      kind: "process",
      label: "Inflammation and smooth muscle spasm narrow many airways",
      from: [{ id: "flow", verb: "if the airways are hyper-reactive, then", type: "causes" }],
      why: {
        beginner: "In asthma and allergic reactions, the muscles around the breathing tubes tighten and the lining swells, narrowing many tubes at once.",
        student: "Asthma (triggered by viruses, allergens, exercise, cold, smoke, drugs such as beta-blockers and NSAIDs in susceptible people) and anaphylaxis cause bronchospasm, mucosal oedema and mucus plugging. The obstruction varies and reverses with bronchodilators.",
      },
      claims: ["RSP-WHZ-010"],
    },
    {
      id: "recoil",
      kind: "process",
      label: "Lost elastic recoil lets airways collapse on expiration",
      from: [{ id: "flow", verb: "if lung tissue is destroyed, then", type: "causes" }],
      why: {
        beginner: "In COPD, damaged lungs lose the springiness that holds small tubes open, so they collapse as you breathe out.",
        student: "COPD combines emphysema (loss of recoil and airway tethering) and chronic bronchitis (thickened walls and mucus). Obstruction is largely fixed; exacerbations from infection add inflammation and sputum.",
      },
      claims: ["RSP-WHZ-010"],
    },
    {
      id: "oedema",
      kind: "process",
      label: "Fluid and secretions thicken small airway walls",
      from: [{ id: "flow", verb: "if small airways are swollen or blocked, then", type: "causes" }],
      why: {
        beginner: "Fluid from a struggling heart, or mucus from a chest infection in a baby, can swell and clog the small airways.",
        student: "Cardiac wheeze: raised pulmonary venous pressure causes bronchial wall oedema in left heart failure. Bronchiolitis (usually respiratory syncytial virus) in infants and viral-induced wheeze in preschool children narrow small airways with inflammation and debris.",
      },
      claims: ["RSP-WHZ-010"],
    },
    {
      id: "single",
      kind: "process",
      label: "One obstruction narrows a single airway",
      from: [{ id: "flow", verb: "if one airway is blocked, then", type: "causes" }],
      why: {
        beginner: "Something blocking one tube, such as a growth or an inhaled object, makes a single-note wheeze in one place.",
        student: "Bronchial carcinoma, carcinoid, an inhaled foreign body or extrinsic compression by nodes produce a fixed, monophonic, localised wheeze that does not respond to bronchodilators.",
      },
      claims: ["RSP-WHZ-010"],
    },
    {
      id: "symptom",
      kind: "symptom",
      label: "Whistling breath with breathlessness and chest tightness",
      from: [
        { id: "spasm", verb: "is felt as", type: "causes" },
        { id: "recoil", verb: "is felt as", type: "causes" },
        { id: "oedema", verb: "is felt as", type: "causes" },
        { id: "single", verb: "is felt as", type: "causes" },
      ],
      why: {
        beginner: "People notice a whistle, a tight chest and difficulty breathing out.",
        student: "Variable symptoms, worse at night or with triggers, and atopy point to asthma; a smoker over 35 with chronic productive cough points to COPD; orthopnoea points to heart failure; sudden onset after eating or a sting points to anaphylaxis; a choking episode points to a foreign body.",
      },
      claims: ["RSP-WHZ-010"],
    },
    {
      id: "sign",
      kind: "sign",
      label: "Polyphonic or monophonic expiratory wheeze",
      from: [
        { id: "spasm", verb: "is heard as polyphonic wheeze", type: "reveals" },
        { id: "single", verb: "is heard as monophonic wheeze", type: "reveals" },
      ],
      why: {
        beginner: "Many notes all over the chest mean many narrow tubes; one note in one place means one blocked tube.",
        student: "Widespread polyphonic expiratory wheeze with a prolonged expiratory phase: asthma or COPD. Wheeze with bibasal crackles and a raised jugular venous pressure: pulmonary oedema. Fixed localised monophonic wheeze: a single obstruction. Hyperinflation, pursed-lip breathing and accessory muscle use suggest COPD.",
      },
      claims: ["RSP-WHZ-010"],
    },
    {
      id: "spiro",
      kind: "lab",
      label: "Variable or fixed airflow obstruction",
      from: [
        { id: "spasm", verb: "shows as variable obstruction on", type: "reveals" },
        { id: "recoil", verb: "shows as fixed obstruction on", type: "reveals" },
      ],
      predict: "After a bronchodilator, a patient's FEV1 rises substantially and returns towards normal. Which branch does that favour?",
      why: {
        beginner: "Breathing tests show whether the narrowing gets better with an inhaler (asthma) or stays (COPD).",
        student: "Reduced FEV1/FVC ratio shows obstruction. Significant reversibility, peak flow variability or a raised fractional exhaled nitric oxide supports asthma; obstruction that persists after bronchodilator defines COPD.",
      },
      claims: ["RSP-WHZ-010"],
    },
    {
      id: "silent",
      kind: "complication",
      label: "Silent chest and respiratory failure",
      from: [{ id: "spasm", verb: "if severe and untreated, progresses to", type: "risk" }],
      why: {
        beginner: "When the airways are almost shut and the patient tires, so little air moves that the wheeze disappears. This is very dangerous.",
        student: "Life-threatening asthma: silent chest, cyanosis, poor respiratory effort, exhaustion, confusion, arrhythmia, hypotension, PEF below 33%. A normal or rising arterial carbon dioxide indicates fatigue and impending arrest.",
      },
      claims: ["RSP-WHZ-010"],
    },
  ],
  mindMap: [
    { label: "Widespread, variable", items: ["Asthma", "Anaphylaxis", "Viral-induced wheeze", "Drug-induced bronchospasm"] },
    { label: "Widespread, fixed", items: ["COPD", "Bronchiectasis", "Obliterative bronchiolitis"] },
    { label: "Small airway oedema or debris", items: ["Pulmonary oedema (cardiac wheeze)", "Bronchiolitis in infants"] },
    { label: "Localised", items: ["Inhaled foreign body", "Bronchial carcinoma", "Carcinoid tumour", "Extrinsic compression"] },
    { label: "Mimics", items: ["Stridor from upper airway obstruction", "Inducible laryngeal obstruction", "Transmitted upper airway sounds"] },
    { label: "Red flags", items: ["Silent chest", "Unable to complete sentences", "PEF below 33%", "Cyanosis", "Exhaustion or confusion", "Normal or rising carbon dioxide", "Hypotension"] },
    { label: "Key tests", items: ["Peak expiratory flow", "Oxygen saturation", "Arterial blood gas", "Chest radiograph", "Spirometry with reversibility", "Exhaled nitric oxide"] },
  ],
  presentation: {
    symptoms: [
      { text: "Episodic wheeze, cough and chest tightness, worse at night or with triggers", node: "spasm", presents: ["cough", "breathlessness"] },
      { text: "Chronic productive cough in a smoker", node: "recoil", presents: ["cough"] },
      { text: "Orthopnoea and ankle swelling", node: "oedema", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Sudden onset after a food, drug or sting, with rash or swelling", node: "spasm", presents: ["anaphylaxis-presentation", "allergy-allergic-reaction"] },
      { text: "A choking episode, or weight loss and haemoptysis", node: "single", presents: ["choking", "haemoptysis", "weight-loss"] },
    ],
    signs: [
      { text: "Widespread polyphonic expiratory wheeze with prolonged expiration", node: "sign" },
      { text: "Fixed localised monophonic wheeze", node: "sign" },
      { text: "Bibasal crackles and a raised jugular venous pressure", node: "oedema" },
      { text: "Silent chest, cyanosis, drowsiness", node: "silent", presents: ["cyanosis"] },
      { text: "Hyperinflated chest, pursed-lip breathing", node: "recoil" },
    ],
    labs: [
      { text: "Reduced peak flow as a percentage of best or predicted", node: "spasm" },
      { text: "Obstructive spirometry with or without reversibility", node: "spiro" },
      { text: "Normal or raised carbon dioxide in acute asthma", node: "silent" },
    ],
  },
  investigations: {
    initial: [
      { test: "Peak expiratory flow, respiratory rate, heart rate and oxygen saturation", shows: "Severity of acute asthma by PEF as a percentage of best or predicted, and response to treatment.", node: "spasm", claims: ["RSP-WHZ-020"] },
      {
        test: "Arterial blood gas if saturations are low or features are severe",
        shows: {
          beginner: "Shows oxygen and carbon dioxide levels and whether the patient is tiring.",
          student: "Hypoxaemia; in acute asthma a normal or raised carbon dioxide signals life-threatening disease. In COPD, guides oxygen targets and non-invasive ventilation.",
        },
        node: "silent",
        claims: ["RSP-WHZ-020"],
      },
      { test: "Chest radiograph", shows: "Pneumothorax, consolidation, pulmonary oedema, a mass or foreign body; not needed routinely in uncomplicated asthma.", node: "single", claims: ["RSP-WHZ-020"] },
    ],
    confirmatory: [
      { test: "Spirometry with bronchodilator reversibility (when stable)", shows: "Obstruction and whether it is variable (asthma) or fixed (COPD).", node: "spiro", claims: ["RSP-WHZ-020"] },
      { test: "Fractional exhaled nitric oxide and peak flow diary", shows: "Eosinophilic airway inflammation and variability supporting asthma.", node: "spiro", claims: ["RSP-WHZ-020"] },
    ],
    definitive: [
      { test: "CT of the chest and bronchoscopy for fixed or localised wheeze", shows: "Tumour, foreign body or extrinsic compression.", node: "single", claims: ["RSP-WHZ-020"] },
      { test: "Echocardiogram and natriuretic peptide if cardiac wheeze is suspected", shows: "Left ventricular dysfunction or valve disease.", node: "oedema", claims: ["RSP-WHZ-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE; sit the patient up; oxygen to a target of 94 to 98%, or 88 to 92% if at risk of hypercapnia", claims: ["RSP-WHZ-020"] },
      { action: "Acute asthma or COPD exacerbation: nebulised salbutamol, with ipratropium in severe cases; oral prednisolone or intravenous hydrocortisone", claims: ["RSP-WHZ-001", "RSP-WHZ-020"] },
      { action: "Anaphylaxis: intramuscular adrenaline 500 micrograms (0.5 mL of 1 mg/mL) in adults, repeated after 5 minutes if needed", claims: ["RSP-WHZ-020"] },
    ],
    firstLine: [
      { action: "Cardiac wheeze: treat pulmonary oedema with diuretics and treatment of the cause rather than bronchodilators alone", claims: ["RSP-WHZ-020"] },
      { action: "COPD exacerbation with infective features: antibiotics alongside bronchodilators and steroids", claims: ["RSP-WHZ-020"] },
      { action: "Before discharge after acute asthma: check inhaler technique, review preventer treatment, give a written action plan and arrange follow-up", claims: ["RSP-WHZ-020"] },
    ],
    definitive: [
      { action: "Long-term control: inhaled corticosteroid-based therapy for asthma; smoking cessation, inhaled therapy and pulmonary rehabilitation for COPD", claims: ["RSP-WHZ-020"] },
      { action: "Localised wheeze: remove a foreign body or treat a tumour after bronchoscopy", claims: ["RSP-WHZ-020"] },
    ],
    escalation: [
      { action: "Severe asthma not responding or any life-threatening feature: intravenous magnesium sulfate, senior and critical care review", claims: ["RSP-WHZ-020"] },
      { action: "Hypercapnic acidosis in COPD despite treatment: non-invasive ventilation; invasive ventilation if appropriate", claims: ["RSP-WHZ-001"] },
    ],
  },
  reasoning: [
    { answer: "Airway calibre depends on smooth muscle tone, wall thickness, secretions and elastic recoil; air normally flows quietly." },
    { answer: "Bronchospasm and inflammation, loss of recoil, small airway oedema or debris, or a single obstruction narrows the airway so air makes the walls vibrate." },
    { answer: "Increased work of breathing, air trapping, hypoxaemia, exhaustion and hypercapnic respiratory failure." },
    { answer: "Polyphonic or monophonic expiratory wheeze with breathlessness, chest tightness and cough; severity shown by speech, PEF and gases." },
    { answer: "Most likely: asthma, COPD, viral-induced wheeze or bronchiolitis in children. Most dangerous: life-threatening asthma, anaphylaxis, pulmonary oedema, inhaled foreign body, tumour; and stridor mistaken for wheeze." },
    { answer: "Silent chest, unable to complete sentences, PEF below 33%, cyanosis, exhaustion, confusion, hypotension, normal or rising carbon dioxide." },
    { answer: "Assess severity, treat airway narrowing at once, give oxygen to the right target, then confirm the cause and prevent recurrence." },
    { answer: "Risk of hypercapnia, response to bronchodilator, localised or fixed wheeze, signs of heart failure, and features of anaphylaxis." },
  ],
  twist: {
    change: "A 78-year-old man with ischaemic heart disease wakes at night wheezing and breathless. He has bibasal crackles, a raised jugular venous pressure and pink frothy sputum.",
    consequence: "This is cardiac wheeze from acute pulmonary oedema. He needs sitting up, oxygen, intravenous diuretics and treatment of the cause, with ventilatory support if needed, not an asthma pathway.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a wheeze is generated, and why it is louder in expiration.",
      prompt: "Link airway radius, flow velocity and intrathoracic pressure.",
      keyPoints: ["Narrowing raises flow velocity", "Airway walls oscillate, producing a musical note", "Expiration raises intrathoracic pressure and compresses intrathoracic airways", "Small airways narrow further, so wheeze is louder and expiration prolonged"],
      model: "When an airway narrows, air flows through it faster and makes the airway wall and secretions oscillate, producing a musical sound. During expiration, positive intrathoracic pressure compresses the intrathoracic airways, narrowing them further, so wheeze is louder and expiration takes longer.",
      rule: "Narrow tube plus fast air: a whistle.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old with known asthma is drowsy, cyanosed and barely moving air. You hear almost nothing on auscultation. Peak flow cannot be recorded.",
      prompt: "How severe is this, and why is the quiet chest so alarming?",
      keyPoints: ["Life-threatening asthma", "Silent chest means almost no airflow", "Wheeze needs flow to be heard", "Drowsiness and cyanosis indicate impending arrest"],
      model: "Life-threatening asthma. Wheeze needs airflow; with near-complete obstruction and exhaustion, so little air moves that the chest is silent. Drowsiness and cyanosis signal impending respiratory arrest: call critical care and treat at once.",
      answerLabel: "Life-threatening asthma",
      rule: "Silent chest: worse, not better.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 64-year-old smoker has a wheeze heard only over the right upper zone. It is the same single note on every visit and does not change after salbutamol. He has lost weight.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Bronchial carcinoma partly obstructing a right upper lobe bronchus", why: "Correct. Fixed, localised, monophonic wheeze with weight loss in a smoker." },
        { text: "Asthma", why: "Wheeze would be widespread, variable and bronchodilator responsive.", errorType: "discrimination" },
        { text: "COPD", why: "Wheeze is usually widespread and polyphonic.", errorType: "discrimination" },
        { text: "Pulmonary oedema", why: "Bilateral crackles and wheeze, not a single fixed note.", errorType: "reading" },
        { text: "Anaphylaxis", why: "Acute, widespread and with other features.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A fixed monophonic localised wheeze implies a single partially obstructed airway; in a smoker with weight loss, cancer must be excluded.",
      rule: "One note, one place, no response: one blocked airway.",
    },
    q4: {
      kind: "investigation",
      stem: "A 35-year-old woman presents with acute wheeze and breathlessness. She can speak in sentences, and you want to grade the severity of her asthma attack.",
      lead: "Which measurement is most useful at the bedside?",
      options: [
        { text: "Peak expiratory flow as a percentage of best or predicted", why: "Correct. A quick, objective grade of severity that guides treatment." },
        { text: "Full spirometry with reversibility", why: "A diagnostic test when stable, not for grading an attack.", errorType: "sequencing" },
        { text: "Chest radiograph", why: "Not routinely needed; does not grade severity.", errorType: "application" },
        { text: "Fractional exhaled nitric oxide", why: "Supports diagnosis but does not grade an attack.", errorType: "knowledge" },
        { text: "Loudness of the wheeze", why: "Loudness does not track severity; a quiet chest can be the worst.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "PEF, with speech, respiratory rate, heart rate and saturation, classifies acute asthma as moderate, severe or life-threatening.",
      rule: "Grade acute asthma by PEF and the bedside.",
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old develops wheeze, lip swelling, an urticarial rash and hypotension minutes after eating a cake containing nuts.",
      lead: "What is the first drug to give?",
      options: [
        { text: "Intramuscular adrenaline", why: "Correct. First-line treatment for anaphylaxis." },
        { text: "Nebulised salbutamol", why: "May help wheeze but does not treat anaphylaxis.", errorType: "sequencing" },
        { text: "Intravenous hydrocortisone", why: "Not a first-line emergency drug in anaphylaxis.", errorType: "sequencing" },
        { text: "Oral antihistamine", why: "Too slow and does not reverse airway or circulatory compromise.", errorType: "application" },
        { text: "Intravenous adrenaline bolus by a junior doctor", why: "IV adrenaline is for experienced specialists only.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Wheeze with skin features and hypotension after an allergen is anaphylaxis. Intramuscular adrenaline is given first and repeated if needed.",
      rule: "Wheeze plus rash plus shock: adrenaline first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Air forced through a narrowed airway vibrates its walls": { beginner: "Air through a narrow tube whistles" },
    "Inflammation and smooth muscle spasm narrow many airways": { beginner: "Tightened, swollen breathing tubes" },
    "Lost elastic recoil lets airways collapse on expiration": { beginner: "Floppy airways collapse when breathing out" },
    "Fluid and secretions thicken small airway walls": { beginner: "Fluid or mucus clogs small airways" },
    "One obstruction narrows a single airway": { beginner: "One tube is blocked" },
    "Whistling breath with breathlessness and chest tightness": { beginner: "A whistle and a tight chest" },
    "Polyphonic or monophonic expiratory wheeze": { beginner: "Many notes or one note" },
    "Variable or fixed airflow obstruction": { beginner: "Narrowing that improves, or stays" },
    "Silent chest and respiratory failure": { beginner: "So little air that the chest goes quiet" },
  },
  enquiry: {
    opening: "Many preschool children wheeze with colds, but only some go on to have asthma.",
    questions: [
      {
        question: "Why do some young children who wheeze with viral infections grow out of it while others develop asthma?",
        status: "debated",
        answer: {
          beginner: "Some babies have small airways that narrow easily with colds and grow out of it as their lungs grow. Others have allergic, inflamed airways that carry on into asthma.",
          student: "Episodic viral wheeze is linked to small airway size and viral infection, while persistent wheeze is linked to atopy, eczema, a family history of asthma, and wheeze between colds. Lung growth explains much of the remission in the first group.",
          advanced: "Birth cohort studies describe several wheezing patterns (transient, late-onset and persistent), but the boundaries are blurred and the patterns are partly defined in hindsight. Whether early viral infections cause later asthma or reveal a pre-existing susceptibility is still debated.",
        },
        discriminate: "Following children from birth with lung function, allergy testing and infection records helps separate airway size, atopy and viral effects.",
        limits: "Prediction tools based on these features have only modest accuracy for an individual child.",
        claims: ["RSP-WHZ-010"],
      },
    ],
  },
  sources: [S.ng115, S.ukGuidance, S.textbook],
  claims: [
    { id: "RSP-WHZ-010", text: "Generation of wheeze by airway narrowing and wall oscillation; expiratory airway compression; bronchospasm and inflammation in asthma and anaphylaxis; loss of elastic recoil in COPD; cardiac wheeze and bronchiolitis; fixed monophonic wheeze from single obstruction; distinguishing wheeze from stridor; variable versus fixed obstruction; silent chest and life-threatening features; preschool wheeze phenotypes. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RSP-WHZ-001", text: "Exacerbations: hospital investigations (chest X-ray, arterial gases with inspired oxygen, ECG, FBC, U&E, theophylline level, sputum culture if purulent, blood cultures if febrile); nebuliser or hand-held inhaler, driven by air if hypercapnic or acidotic; oral corticosteroid for all admitted and for community exacerbations limiting daily activity, as prednisolone 30 mg daily for 5 days; oxygen to an individualised target; NIV as treatment of choice for persistent hypercapnic failure despite optimal therapy; doxapram only when NIV unavailable or inappropriate; spirometry before discharge.", source: "nice-ng115", locator: "Recommendations 1.3.3, 1.3.8, 1.3.11, 1.3.13, 1.3.14, 1.3.16, 1.3.25, 1.3.27, 1.3.29 to 1.3.32, 1.3.41", review: "unreviewed" },
    { id: "RSP-WHZ-020", text: "Severity assessment with PEF as a percentage of best or predicted (33 to 50% severe, below 33% life-threatening), saturations and arterial blood gas; chest radiograph when indicated; spirometry with reversibility, exhaled nitric oxide and peak flow monitoring; CT and bronchoscopy for localised wheeze; echocardiogram for cardiac wheeze; oxygen targets of 94 to 98% or 88 to 92%; nebulised salbutamol and ipratropium, steroids; intramuscular adrenaline 500 micrograms for adult anaphylaxis; diuretics for pulmonary oedema; antibiotics for infective COPD exacerbations; discharge checks and action plans; long-term inhaled therapy; intravenous magnesium and critical care review; non-invasive ventilation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
