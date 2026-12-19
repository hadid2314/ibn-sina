import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pneumothorax. Teaching draft, not clinically reviewed.
 * The management pathway, drain sites and discharge advice are general UK teaching and have not been
 * checked against British Thoracic Society guidance, which has changed in recent years.
 */
export const pneumothorax: TopicPage = {
  slug: "pneumothorax",
  vignette: {
    text:
      "A tall, slim 22-year-old man who smokes felt a sudden sharp pain in the left side of his chest while sitting at his desk, followed by breathlessness. He is talking in full sentences. Respiratory rate is 20 per minute, heart rate 92 per minute, blood pressure 124/76 mmHg and oxygen saturation 96% on air. Breath sounds are quieter on the left and the percussion note there is more resonant. His trachea is central.",
    question: "What has entered the space around his left lung, and what would make this an emergency?",
    reveal:
      "A primary spontaneous pneumothorax. A small air-filled bleb at the lung apex has burst, air has entered the pleural space and the lung has recoiled away from the chest wall. He is stable, so a chest radiograph comes first and treatment depends on his symptoms. Tracheal deviation, distended neck veins, falling blood pressure or severe distress would mean tension, which is treated by immediate decompression without waiting for a radiograph.",
  },
  summary: {
    beginner:
      "The lung is held open against the chest wall by a slight suction. In a pneumothorax, air leaks into the space around the lung, the suction is lost and the lung partly collapses. It causes sudden one-sided chest pain and breathlessness. Small ones can heal by themselves; larger or more troublesome ones need the air drawn off. Rarely the air builds up under pressure and squeezes the heart, which needs treating at once.",
    student:
      "A pneumothorax is air in the pleural space. Primary spontaneous pneumothorax (PSP) occurs without known lung disease, typically in tall, thin young men who smoke; secondary spontaneous pneumothorax (SSP) complicates lung disease such as chronic obstructive pulmonary disease (COPD); others are traumatic or iatrogenic. Features: sudden pleuritic pain and breathlessness, reduced expansion, hyper-resonant percussion and reduced breath sounds. Confirm on an erect chest radiograph. Management follows symptoms and risk: conservative care for minimal symptoms, needle aspiration or a chest drain if symptomatic, and usually a drain and admission for SSP. Tension pneumothorax (distress, hypotension, tracheal deviation away) is a clinical diagnosis treated by immediate needle decompression then a chest drain.",
    advanced:
      "The primary and secondary labels blur: many people with PSP have apical blebs or emphysema-like change on CT, and smoking greatly raises risk. Older pathways used the size of the air rim to decide on intervention; current practice gives more weight to symptoms and high-risk features, and accepts conservative management of some large but well-tolerated primary pneumothoraces. Tension physiology is commonest in ventilated and trauma patients, where positive pressure drives air through the leak.",
  },
  normal: {
    beginner: "The lung wants to shrink like a stretched balloon and the chest wall wants to spring outward. A thin sealed space between them holds the two together.",
    student:
      "Lung elastic recoil inward and chest wall recoil outward generate a pleural pressure below atmospheric, which keeps the lung expanded. The pleural space contains only a film of fluid and no gas.",
    advanced: "Pleural pressure is more negative at the apex in the upright posture, so apical alveoli are more distended; this may contribute to apical bleb formation in tall people.",
  },
  keyPoints: [
    "Sudden pleuritic chest pain and breathlessness with hyper-resonance and quiet breath sounds on one side.",
    "Tension pneumothorax is diagnosed clinically: decompress first, image afterwards.",
    "Chest drains go in the safe triangle.",
    "Secondary pneumothorax is more dangerous and less likely to settle without a drain.",
    "After a pneumothorax: stop smoking, no flying until resolved, and no scuba diving unless definitively treated.",
  ],
  mechanism: [
    {
      id: "leak",
      kind: "trigger",
      label: "Ruptured bleb, diseased lung, trauma or a procedure",
      why: {
        beginner: "A weak blister on the lung surface bursts, or the chest is injured.",
        student: "PSP: rupture of apical subpleural blebs. SSP: COPD, cystic fibrosis, asthma, interstitial lung disease, infection, connective tissue disorders such as Marfan syndrome. Trauma, central line insertion, pleural aspiration and positive pressure ventilation.",
      },
      claims: ["RESP-PTX-010"],
    },
    {
      id: "air",
      kind: "process",
      label: "Air enters the pleural space",
      from: [{ id: "leak", verb: "lets air in, so", type: "causes" }],
      why: {
        beginner: "Air is drawn from the lung, or through a wound, into the space where there should be none.",
        student: "Pleural pressure is below both alveolar and atmospheric pressure, so any communication draws air in until pressures equalise or the leak seals.",
      },
      claims: ["RESP-PTX-010"],
    },
    {
      id: "collapse",
      kind: "process",
      label: "Negative pressure is lost and the lung recoils",
      from: [{ id: "air", verb: "abolishes the suction, so", type: "causes" }],
      predict: "The force holding the lung against the chest wall has gone. Which way does the lung move, and which way does the chest wall move?",
      why: {
        beginner: "With the seal broken the lung shrinks inward like a balloon let go.",
        student: "The lung collapses towards the hilum under its elastic recoil while the chest wall springs slightly outward. Ventilation of that lung falls, with some continued perfusion, causing a mismatch.",
      },
      claims: ["RESP-PTX-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Sudden pleuritic chest pain and breathlessness",
      from: [{ id: "collapse", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The lining tears and stretches, which hurts sharply, and less lung is working.",
        student: "Parietal pleural irritation gives sharp unilateral pain. Breathlessness is mild in healthy young people and severe in those with little respiratory reserve.",
      },
      claims: ["RESP-PTX-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Reduced expansion, hyper-resonance, reduced breath sounds",
      from: [{ id: "collapse", verb: "is detected as", type: "reveals" }],
      why: "Air between lung and chest wall is resonant to percussion and transmits breath sounds poorly. Small pneumothoraces may have no signs.",
      claims: ["RESP-PTX-010"],
    },
    {
      id: "xray",
      kind: "lab",
      label: "Visible pleural edge with no lung markings beyond it",
      from: [{ id: "collapse", verb: "is shown on the radiograph as", type: "reveals" }],
      why: {
        beginner: "The X-ray shows the edge of the shrunken lung with empty black space outside it.",
        student: "A thin visceral pleural line with absent vascular markings peripherally on an erect inspiratory film. A large bulla can mimic this; CT settles doubt.",
      },
      claims: ["RESP-PTX-010"],
    },
    {
      id: "valve",
      kind: "process",
      label: "One-way valve: pressure builds with each breath",
      from: [{ id: "air", verb: "if the leak acts as a flap, then", type: "worsens" }],
      why: {
        beginner: "Sometimes the tear lets air in but not back out, so every breath pumps the space up tighter.",
        student: "Air enters in inspiration and cannot leave in expiration. Pleural pressure rises above atmospheric, collapsing the lung fully and pushing the mediastinum across.",
      },
      claims: ["RESP-PTX-010"],
    },
    {
      id: "tension",
      kind: "complication",
      label: "Tension: mediastinal shift, obstructive shock, cardiac arrest",
      from: [{ id: "valve", verb: "compresses the great veins, causing", type: "risk" }],
      why: {
        beginner: "The trapped air squeezes the heart and the big veins so blood cannot get back to the heart.",
        student: "Raised intrathoracic pressure and kinking of the venae cavae reduce venous return and cardiac output. Signs: severe distress, tachycardia, hypotension, tracheal deviation away, distended neck veins. A reversible cause of cardiac arrest.",
      },
      claims: ["RESP-PTX-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Primary spontaneous", "Secondary spontaneous", "Traumatic", "Iatrogenic", "Tension"] },
    { label: "Risk factors", items: ["Smoking", "Tall, thin build", "Male sex", "COPD", "Cystic fibrosis", "Marfan syndrome", "Mechanical ventilation"] },
    { label: "Treatment options", items: ["Conservative management", "Needle aspiration", "Ambulatory valve device", "Chest drain", "Surgical pleurodesis"] },
    { label: "Safe triangle", items: ["Lateral edge of pectoralis major", "Anterior edge of latissimus dorsi", "Line level with the nipple", "Apex below the axilla"] },
    { label: "Advice afterwards", items: ["Stop smoking", "No flying until resolved", "No scuba diving unless definitively treated", "Return at once if symptoms recur"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden one-sided sharp chest pain, worse on breathing in", node: "pain", presents: ["chest-pain", "pain-on-inspiration"] },
      { text: "Breathlessness, from mild to severe", node: "pain", presents: ["breathlessness"] },
      { text: "Rapid deterioration in a person on a ventilator or after chest trauma", node: "tension" },
    ],
    signs: [
      { text: "Reduced chest expansion on the affected side", node: "signs" },
      { text: "Hyper-resonant percussion note with reduced or absent breath sounds", node: "signs" },
      { text: "Trachea pushed away, distended neck veins, tachycardia and hypotension", node: "tension", presents: ["low-blood-pressure"] },
      { text: "Surgical emphysema: crackling under the skin", node: "air" },
    ],
    labs: [
      { text: "Erect chest radiograph: pleural edge with no markings beyond", node: "xray" },
      { text: "Low oxygen saturation, especially in secondary pneumothorax", node: "collapse", presents: ["cyanosis"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment for tension before any imaging",
        shows: {
          beginner: "Whether the person is in immediate danger and needs the air released straight away.",
          student: "Severe distress, hypotension, tracheal deviation or rising ventilator pressures with absent breath sounds: treat on clinical grounds. Do not delay for a radiograph.",
        },
        node: "tension",
        claims: ["RESP-PTX-020"],
      },
      { test: "Erect inspiratory chest radiograph", shows: "Confirms the pneumothorax, its extent and any underlying lung disease or fluid level.", node: "xray", claims: ["RESP-PTX-020"] },
      { test: "Pulse oximetry, and arterial blood gas if saturation is low or there is lung disease", shows: "Hypoxaemia, and hypercapnia in those with chronic lung disease.", node: "collapse", claims: ["RESP-PTX-020"] },
    ],
    confirmatory: [
      { test: "Bedside thoracic ultrasound by a trained operator", shows: "Absent lung sliding. Useful in trauma and in supine patients, where a radiograph can miss anterior air.", node: "air", claims: ["RESP-PTX-020"] },
    ],
    definitive: [
      { test: "CT of the chest", shows: "Distinguishes a pneumothorax from a large bulla, finds small or loculated collections and shows underlying lung disease before surgery.", node: "leak", claims: ["RESP-PTX-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Tension pneumothorax: high-flow oxygen and immediate decompression with a large-bore cannula (second intercostal space in the mid-clavicular line, or the fourth or fifth space just in front of the mid-axillary line), followed by a chest drain", claims: ["RESP-PTX-020"] },
    ],
    firstLine: [
      { action: "Primary spontaneous pneumothorax with minimal symptoms: conservative management with safety-net advice and early outpatient review", claims: ["RESP-PTX-001"] },
      { action: "Symptomatic primary spontaneous pneumothorax: needle aspiration, an ambulatory valve device or a chest drain, chosen by the patient's priorities and local expertise", claims: ["RESP-PTX-001"] },
      { action: "Secondary spontaneous pneumothorax or high-risk features (hypoxia, haemodynamic compromise, bilateral disease, underlying lung disease, older smokers): admit, give oxygen and usually insert a chest drain", claims: ["RESP-PTX-001", "RESP-PTX-020"] },
    ],
    definitive: [
      { action: "Chest drain inserted in the safe triangle with an underwater seal; never clamp a bubbling drain", claims: ["RESP-PTX-020"] },
      { action: "Advice on discharge: stop smoking; do not fly until resolution is confirmed; avoid scuba diving for life unless a definitive surgical procedure has been done; return immediately if breathless", claims: ["RESP-PTX-001", "RESP-PTX-020"] },
    ],
    escalation: [
      { action: "Persistent air leak or failure of the lung to re-expand after a few days, a recurrence on the same side, a first episode on the other side, bilateral pneumothorax or a high-risk occupation such as pilot or diver: refer to thoracic surgery for video-assisted surgery with pleurodesis", claims: ["RESP-PTX-001", "RESP-PTX-020"] },
    ],
  },
  reasoning: [
    { answer: "Opposing recoil of lung and chest wall creates a negative pleural pressure that holds the lung open." },
    { answer: "A breach in the visceral or parietal pleura lets air into the space." },
    { answer: "The lung collapses; if air cannot escape, pressure rises, the mediastinum shifts and venous return falls." },
    { answer: "Sudden pleuritic pain and breathlessness with reduced expansion, hyper-resonance and quiet breath sounds." },
    { answer: "Pulmonary embolism, pneumonia with pleurisy, acute coronary syndrome, aortic dissection, musculoskeletal pain, large bulla." },
    { answer: "Hypotension, tracheal deviation, distended neck veins, severe hypoxia, or sudden deterioration on a ventilator." },
    { answer: "Exclude tension, confirm on a radiograph, then match the intervention to symptoms and underlying lung disease." },
    { answer: "Primary or secondary, how symptomatic, haemodynamic stability, persistent leak, recurrence, and occupation." },
  ],
  twist: {
    change: "While waiting for his radiograph the same man becomes agitated and grey. Heart rate is 135 per minute, blood pressure 78/40 mmHg, his trachea is pushed to the right and his neck veins are distended.",
    consequence: "This is now a tension pneumothorax. Cancel the radiograph, call for help, give high-flow oxygen and decompress the left chest immediately with a cannula, then insert a chest drain.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a tension pneumothorax causes the blood pressure to fall.",
      prompt: "What happens to venous return?",
      keyPoints: ["One-way valve traps air", "Pleural pressure rises above atmospheric", "Mediastinum shifts and great veins are compressed or kinked", "Venous return and cardiac output fall: obstructive shock"],
      model: "A flap of tissue lets air into the pleural space in inspiration but not out in expiration. Pressure rises above atmospheric, the lung collapses completely and the mediastinum is pushed across. High intrathoracic pressure and distortion of the venae cavae stop blood returning to the heart, so cardiac output and blood pressure fall.",
      rule: "Tension kills by blocking venous return.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman with severe COPD becomes suddenly more breathless at home. Saturation is 82% on air. Breath sounds are reduced on the right, where the percussion note is very resonant.",
      prompt: "What is the diagnosis and why is it more serious than in a young person?",
      keyPoints: ["Secondary spontaneous pneumothorax", "Little respiratory reserve, so a small collapse causes severe hypoxia", "Less likely to resolve without a drain", "Admit, controlled oxygen, chest drain usually"],
      model: "A secondary spontaneous pneumothorax. With emphysematous lungs she has little reserve, so even a small pneumothorax causes marked hypoxia; it is less likely to seal by itself and she needs admission and usually a chest drain.",
      answerLabel: "Secondary spontaneous pneumothorax",
      rule: "Diseased lung plus pneumothorax: admit and drain.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old man stabbed in the right chest is restless, with a heart rate of 140 per minute and blood pressure of 70/40 mmHg. Breath sounds are absent on the right, the trachea is deviated to the left and the neck veins are distended.",
      lead: "What is the most appropriate immediate action?",
      options: [
        { text: "Immediate decompression of the right chest", why: "Correct. Tension pneumothorax is treated on clinical diagnosis." },
        { text: "Portable chest radiograph", why: "Delays a life-saving procedure.", errorType: "sequencing" },
        { text: "CT of the chest", why: "He is too unstable to leave the resuscitation room.", errorType: "sequencing" },
        { text: "Two litres of intravenous crystalloid", why: "Fluid does not relieve obstructed venous return.", errorType: "mechanism" },
        { text: "Pericardiocentesis", why: "Tamponade also gives distended veins and shock, but breath sounds are present and the trachea is central.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Shock with unilateral absent breath sounds and tracheal deviation away is tension until proven otherwise: decompress, then drain.",
      rule: "Decompress first, image later.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A breathless patient has reduced expansion and absent breath sounds on the left, with the trachea pushed to the right.",
      lead: "Which finding points to a tension pneumothorax and not a massive pleural effusion?",
      options: [
        { text: "Hyper-resonant percussion note on the left", why: "Correct. Air is resonant; fluid is stony dull." },
        { text: "Tracheal deviation to the right", why: "Both push the mediastinum away.", errorType: "discrimination" },
        { text: "Reduced chest expansion on the left", why: "Present in both.", errorType: "discrimination" },
        { text: "Absent breath sounds on the left", why: "Present in both.", errorType: "discrimination" },
        { text: "Reduced vocal resonance on the left", why: "Reduced over both air and fluid.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Percussion separates air from fluid when the other signs are shared.",
      rule: "Percuss: resonant is air, dull is fluid.",
    },
    q5: {
      kind: "management",
      stem: "A 24-year-old recreational scuba diver has recovered from a first primary spontaneous pneumothorax treated by aspiration. The radiograph shows full re-expansion.",
      lead: "Which advice is correct?",
      options: [
        { text: "He should not dive again unless he has a definitive surgical procedure", why: "Correct. Recurrence at depth can be fatal, because trapped gas expands on ascent." },
        { text: "He can dive again once the radiograph is normal", why: "A normal film does not remove the risk of recurrence under water.", errorType: "knowledge" },
        { text: "He must never fly again", why: "Flying is allowed after resolution is confirmed.", errorType: "threshold" },
        { text: "He needs no advice because the lung has re-expanded", why: "Recurrence is common, and smoking and diving advice matter.", errorType: "application" },
        { text: "He should rest in bed for three months", why: "No benefit; normal activity can resume.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Gas expands as ambient pressure falls on ascent, so a pneumothorax under water can quickly become a tension pneumothorax.",
      rule: "Pneumothorax ends diving unless surgically fixed.",
    },
  },
  levels: {
    "Ruptured bleb, diseased lung, trauma or a procedure": { beginner: "A blister on the lung bursts, or the chest is injured" },
    "Air enters the pleural space": { beginner: "Air leaks in around the lung" },
    "Negative pressure is lost and the lung recoils": { beginner: "The lung shrinks away from the chest wall" },
    "Sudden pleuritic chest pain and breathlessness": { beginner: "Sudden sharp pain and breathlessness" },
    "Reduced expansion, hyper-resonance, reduced breath sounds": { beginner: "Hollow to tap and quiet to listen" },
    "Visible pleural edge with no lung markings beyond it": { beginner: "The X-ray shows the lung edge and empty space" },
    "One-way valve: pressure builds with each breath": { beginner: "Air gets in but not out" },
    "Tension: mediastinal shift, obstructive shock, cardiac arrest": { beginner: "Trapped air squeezes the heart" },
  },
  enquiry: {
    opening: "For decades a large pneumothorax meant a needle or a drain. Yet the hole in the lung usually seals itself and the body absorbs the air.",
    questions: [
      {
        question: "Does a large primary pneumothorax in a comfortable patient need to be drained at all?",
        status: "emerging",
        answer: {
          beginner: "Perhaps not always. If the person feels well, the leak often heals without help, and avoiding a drain avoids its pain and complications. They still need careful follow-up.",
          student: "Randomised evidence in stable adults with primary spontaneous pneumothorax suggests that watching and waiting gives similar re-expansion over weeks with fewer procedures and complications than routine drainage. Practice has moved towards basing decisions on symptoms and not on size alone.",
          advanced: "The reasoning is that a drain may keep the leak open by maintaining a pressure gradient across it, whereas a collapsed lung lets the defect seal. Uncertainties include recurrence rates, how to handle patients far from hospital, and whether the findings extend to secondary pneumothorax, where reserve is small and they should not be assumed to apply.",
        },
        discriminate: "Compare time to radiographic resolution, recurrence and adverse events between conservative care and drainage in patients matched for size and symptoms.",
        limits: "Evidence concerns stable primary cases only; it does not apply to tension, trauma, ventilated patients or diseased lungs.",
        claims: ["RESP-PTX-010"],
      },
    ],
  },
  sources: [S.btsPleural2023, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-PTX-010", text: "Pleural pressure and lung recoil, causes and classification of pneumothorax, physical signs and radiographic appearance, the physiology of tension pneumothorax and obstructive shock, gas expansion with falling ambient pressure, and the general direction of evidence on conservative management. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-PTX-001", text: "BTS 2023: conservative management can be considered for minimally symptomatic or asymptomatic primary spontaneous pneumothorax in adults, whatever its size; ambulatory management for primary spontaneous pneumothorax where support, expertise and follow-up exist; otherwise needle aspiration or tube drainage. Chemical pleurodesis can be considered to prevent recurrence of secondary spontaneous pneumothorax. Surgery can be considered at first presentation when preventing recurrence matters (tension pneumothorax, high-risk occupations such as divers and pilots), and should be considered after a second ipsilateral or first contralateral pneumothorax; surgical pleurodesis and/or bullectomy, usually by VATS. Autologous blood pleurodesis or endobronchial therapy for persistent air leak if unfit for surgery. Discuss options with the patient, favouring the least invasive; give discharge and activity advice to everyone.", source: "bts-pleural-2023", locator: "Summary of recommendations and good practice points: spontaneous pneumothorax", review: "unreviewed" },
    { id: "RESP-PTX-020", text: "Clinical assessment for tension, chest radiograph, ultrasound and CT use; tension decompression sites; drain insertion and the safe triangle; admission criteria for secondary pneumothorax; flying and diving advice. Not yet checked against NICE or other UK guidance. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
