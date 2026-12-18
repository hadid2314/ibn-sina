import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cyanosis (presentation). Teaching draft, not clinically reviewed.
 * Assessment and first-hour management points are general UK teaching and have not been checked
 * against NICE, Resuscitation Council UK or other UK guidance.
 */
export const cyanosis: TopicPage = {
  slug: "cyanosis",
  vignette: {
    text:
      "A 69-year-old man is brought to the emergency department by his daughter, who noticed that his lips looked blue. He has smoked for 50 years and has been more breathless and coughing green sputum for four days. His tongue and lips are blue-grey, his respiratory rate is 28 breaths per minute and he has widespread wheeze. Pulse oximetry reads 82% on air. He is drowsy but rousable.",
    question: "Why is he blue, and what do you do first?",
    reveal:
      "Central cyanosis from severe hypoxaemia, most likely an infective exacerbation of chronic obstructive pulmonary disease (COPD). Drowsiness raises concern about carbon dioxide retention. Give controlled oxygen through a Venturi mask, targeting 88 to 92%, take an arterial blood gas at once and repeat it after treatment, give nebulised bronchodilators and steroids, and involve seniors early for possible non-invasive ventilation.",
  },
  summary: {
    beginner:
      "Cyanosis is a blue tinge of the skin, lips or tongue. Blood that has given up its oxygen looks darker and bluer. If the tongue and lips are blue, the blood leaving the heart lacks oxygen, which is serious. If only the fingers and toes are blue, blood is moving slowly through cold or poorly supplied hands and feet.",
    student:
      "Cyanosis is a bluish discolouration from an increased amount of deoxygenated haemoglobin in capillary blood, classically visible when it exceeds about 50 g/L. Central cyanosis (tongue, lips, mucosa) means arterial desaturation: lung disease (hypoventilation, ventilation-perfusion mismatch, diffusion impairment), right-to-left cardiac or pulmonary shunt, or abnormal haemoglobin such as methaemoglobinaemia. Peripheral cyanosis alone (fingers, toes, with a pink tongue) means slow peripheral flow with increased oxygen extraction: cold, low cardiac output, shock, Raynaud phenomenon or arterial or venous obstruction. Central cyanosis is always accompanied by peripheral cyanosis. Assess with ABCDE, pulse oximetry and arterial blood gas; give oxygen and treat the cause.",
    advanced:
      "Because cyanosis depends on the absolute amount of deoxygenated haemoglobin, it appears late in anaemia and early in polycythaemia, and is unreliable in dark skin and poor light; pulse oximetry is more sensitive. In methaemoglobinaemia the oximeter tends to read in the mid-80s regardless of the true value while arterial oxygen tension is normal (a saturation gap). Carbon monoxide poisoning causes severe tissue hypoxia without cyanosis, and standard oximeters read falsely normal. Failure of arterial oxygen tension to rise with high inspired oxygen suggests a fixed right-to-left shunt.",
  },
  normal: {
    beginner: "Blood picks up oxygen in the lungs and turns bright red. It gives oxygen to the body and returns darker to the lungs.",
    student:
      "Arterial blood is normally 94 to 98% saturated. Tissues extract oxygen, so capillary and venous blood contain more deoxygenated haemoglobin, but not enough to look blue in health. Haemoglobin iron must be in the ferrous state to carry oxygen.",
    advanced: "The oxygen-haemoglobin dissociation curve is steep below a saturation of about 90%, so small falls in oxygen tension then cause large falls in saturation and visible cyanosis.",
  },
  keyPoints: [
    "Look at the tongue: blue tongue means central cyanosis and arterial desaturation.",
    "Blue fingers with a pink tongue: peripheral cyanosis from slow flow.",
    "Cyanosis that does not improve with oxygen: think shunt or methaemoglobinaemia.",
    "Carbon monoxide poisoning does not cause cyanosis and fools the oximeter.",
    "In anaemia cyanosis appears late; in polycythaemia it appears early.",
  ],
  mechanism: [
    {
      id: "hb",
      kind: "trigger",
      label: "Deoxygenated haemoglobin looks blue",
      why: {
        beginner: "Blood without oxygen is darker. When enough of it is in the skin's small vessels, the skin looks blue.",
        student: "Visible cyanosis needs roughly 50 g/L of deoxygenated haemoglobin in capillary blood. The causes are low arterial saturation, abnormal haemoglobin, or high extraction from slow flow.",
      },
      claims: ["RSP-CYN-010"],
    },
    {
      id: "lung",
      kind: "process",
      label: "Diseased lungs fail to oxygenate blood",
      from: [{ id: "hb", verb: "if gas exchange fails, then", type: "causes" }],
      why: {
        beginner: "When the lungs are blocked, full of fluid or not breathing enough, blood leaves them without enough oxygen.",
        student: "Ventilation-perfusion mismatch (COPD, pneumonia, pulmonary embolism), alveolar hypoventilation (opioids, neuromuscular weakness), diffusion impairment (fibrosis) and intrapulmonary shunt (consolidation, oedema). Oxygen usually improves saturation.",
      },
      claims: ["RSP-CYN-010"],
    },
    {
      id: "shunt",
      kind: "process",
      label: "Blood bypasses the lungs: right-to-left shunt",
      from: [{ id: "hb", verb: "if blood skips the lungs, then", type: "causes" }],
      why: {
        beginner: "In some heart conditions, blue blood crosses to the body side without going through the lungs, so extra oxygen cannot reach it.",
        student: "Cyanotic congenital heart disease (tetralogy of Fallot, transposition of the great arteries), Eisenmenger syndrome after reversal of a left-to-right shunt, and pulmonary arteriovenous malformations. Shunted blood never meets alveolar gas, so oxygen barely helps.",
      },
      claims: ["RSP-CYN-010"],
    },
    {
      id: "slow",
      kind: "process",
      label: "Slow flow lets tissues extract more oxygen",
      from: [{ id: "hb", verb: "if peripheral blood flow is slow, then", type: "causes" }],
      why: {
        beginner: "When blood moves slowly through cold or poorly supplied hands and feet, the tissues take more oxygen from it, so those areas look blue.",
        student: "Cold-induced vasoconstriction, low cardiac output, shock, Raynaud phenomenon, arterial occlusion and venous obstruction. Arterial saturation is normal unless there is also a central cause.",
      },
      claims: ["RSP-CYN-010"],
    },
    {
      id: "methb",
      kind: "process",
      label: "Abnormal haemoglobin cannot carry oxygen",
      from: [{ id: "hb", verb: "if haemoglobin is oxidised, then", type: "causes" }],
      why: {
        beginner: "Some medicines and chemicals change haemoglobin so it cannot hold oxygen and turns the blood a chocolate-brown colour.",
        student: "Methaemoglobin contains ferric iron and cannot bind oxygen. Causes include drugs (dapsone, nitrates, some local anaesthetics) and rare inherited enzyme deficiencies. Arterial oxygen tension is normal.",
      },
      claims: ["RSP-CYN-010"],
    },
    {
      id: "central",
      kind: "sign",
      label: "Blue tongue and lips: central cyanosis",
      from: [
        { id: "lung", verb: "shows as", type: "reveals" },
        { id: "shunt", verb: "shows as", type: "reveals" },
        { id: "methb", verb: "shows as", type: "reveals" },
      ],
      predict: "A patient's fingers are blue but the tongue is pink. Is the arterial blood likely to be desaturated?",
      why: {
        beginner: "The tongue has a rich, warm blood supply, so if it is blue the blood coming from the heart is short of oxygen.",
        student: "Central cyanosis is seen in the tongue and oral mucosa, which are warm and well perfused. Chronic shunts also cause clubbing and polycythaemia.",
      },
      claims: ["RSP-CYN-010"],
    },
    {
      id: "peripheral",
      kind: "sign",
      label: "Blue, cold fingers with a pink tongue",
      from: [{ id: "slow", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Blue, cold fingers with a pink tongue mean the problem is the circulation to the hands, not the lungs.",
        student: "Peripheral cyanosis alone: warm the hands and reassess, check capillary refill, pulses and blood pressure, and look for shock or Raynaud phenomenon.",
      },
      claims: ["RSP-CYN-010"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Blood gas and the response to oxygen",
      from: [
        { id: "shunt", verb: "shows little rise in oxygen with", type: "reveals" },
        { id: "methb", verb: "shows a normal oxygen tension on", type: "reveals" },
      ],
      why: {
        beginner: "A blood test shows whether the blood oxygen is truly low, and whether giving oxygen helps.",
        student: "Low arterial oxygen that rises with oxygen: lung cause. Low oxygen that barely rises with high inspired oxygen: fixed shunt (the basis of the hyperoxia test in newborns). Normal oxygen tension with low oximetry and cyanosis: methaemoglobinaemia, confirmed by co-oximetry.",
      },
      claims: ["RSP-CYN-010"],
    },
    {
      id: "hypoxia",
      kind: "complication",
      label: "Tissue hypoxia and cardiac arrest",
      from: [{ id: "lung", verb: "if severe and untreated, leads to", type: "risk" }],
      why: {
        beginner: "If organs are starved of oxygen for long, the brain becomes confused and the heart can stop.",
        student: "Severe hypoxaemia causes confusion, arrhythmias, lactic acidosis and bradycardic arrest. Chronic hypoxaemia causes secondary polycythaemia and pulmonary hypertension with right heart failure.",
      },
      claims: ["RSP-CYN-010"],
    },
  ],
  mindMap: [
    { label: "Central: lungs", items: ["COPD", "Pneumonia", "Pulmonary embolism", "Severe asthma", "Pulmonary oedema", "Hypoventilation"] },
    { label: "Central: shunt", items: ["Tetralogy of Fallot", "Transposition of the great arteries", "Eisenmenger syndrome", "Pulmonary arteriovenous malformation"] },
    { label: "Central: haemoglobin", items: ["Methaemoglobinaemia", "Sulphaemoglobinaemia"] },
    { label: "Peripheral", items: ["Cold", "Shock", "Heart failure", "Raynaud phenomenon", "Arterial occlusion", "Venous obstruction"] },
    { label: "Red flags", items: ["Blue tongue", "Drowsiness", "Respiratory rate above 30", "Hypotension", "A cyanosed newborn", "No response to oxygen"] },
    { label: "Key tests", items: ["Pulse oximetry", "Arterial blood gas", "Co-oximetry", "Chest radiograph", "ECG", "Echocardiogram"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness, cough or chest pain", node: "lung", presents: ["breathlessness", "cough", "chest-pain"] },
      { text: "Cold, painful or colour-changing fingers", node: "slow", presents: ["cold-red-painful-digits"] },
      { text: "A new drug or chemical exposure", node: "methb" },
      { text: "In a baby: blueness, poor feeding or breathlessness from birth", node: "shunt", presents: ["the-sick-child"] },
    ],
    signs: [
      { text: "Blue tongue, lips and mucosa", node: "central" },
      { text: "Blue, cold peripheries with a pink tongue", node: "peripheral" },
      { text: "Clubbing and a murmur in chronic shunting", node: "shunt", presents: ["heart-murmurs", "nail-abnormalities"] },
      { text: "Wheeze, crackles or signs of shock", node: "lung", presents: ["wheeze", "shock-presentation"] },
    ],
    labs: [
      { text: "Low oxygen saturation and arterial oxygen tension", node: "lung" },
      { text: "Normal arterial oxygen tension with low oximetry and chocolate-brown blood", node: "gas" },
      { text: "Raised haemoglobin in chronic hypoxaemia", node: "hypoxia" },
    ],
  },
  investigations: {
    initial: [
      { test: "Pulse oximetry", shows: "Confirms desaturation and guides oxygen; unreliable with poor perfusion, carbon monoxide and methaemoglobin.", node: "lung", claims: ["RSP-CYN-020"] },
      {
        test: "Arterial blood gas",
        shows: {
          beginner: "Measures the actual oxygen and carbon dioxide in arterial blood.",
          student: "Type 1 or type 2 respiratory failure, acid-base status and lactate. Co-oximetry on the gas analyser measures methaemoglobin and carboxyhaemoglobin.",
        },
        node: "gas",
        claims: ["RSP-CYN-020"],
      },
      { test: "Chest radiograph and ECG", shows: "Lung disease, heart size and shape, pulmonary vascular markings, arrhythmia or right heart strain.", node: "lung", claims: ["RSP-CYN-020"] },
    ],
    confirmatory: [
      { test: "Response to high inspired oxygen (hyperoxia test in newborns)", shows: "A minimal rise in arterial oxygen suggests a fixed right-to-left shunt.", node: "shunt", claims: ["RSP-CYN-020"] },
      { test: "Full blood count", shows: "Polycythaemia in chronic hypoxaemia; anaemia, which hides cyanosis.", node: "hypoxia", claims: ["RSP-CYN-020"] },
    ],
    definitive: [
      { test: "Echocardiogram", shows: "Structural heart disease and the direction of any shunt.", node: "shunt", claims: ["RSP-CYN-020"] },
      { test: "CT pulmonary angiography or CT of the chest", shows: "Pulmonary embolism, arteriovenous malformation or parenchymal lung disease.", node: "lung", claims: ["RSP-CYN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment and oxygen: high flow if critically ill, then titrated to a target saturation; 88 to 92% if at risk of hypercapnia", claims: ["RSP-CYN-020"] },
      { action: "Peri-arrest, drowsy or failing to respond to oxygen: call for senior and critical care help", claims: ["RSP-CYN-020"] },
    ],
    firstLine: [
      { action: "Treat the lung cause: bronchodilators, antibiotics, diuretics or anticoagulation as appropriate", claims: ["RSP-CYN-020"] },
      { action: "Methaemoglobinaemia: stop the causative drug and give methylthioninium chloride (methylene blue) if significant, with specialist advice", claims: ["RSP-CYN-020"] },
      { action: "Peripheral cyanosis alone: warm the patient and treat shock or low cardiac output", claims: ["RSP-CYN-020"] },
    ],
    definitive: [
      { action: "Cyanotic congenital heart disease: specialist cardiology care; surgical or catheter repair where possible", claims: ["RSP-CYN-020"] },
    ],
    escalation: [
      { action: "Cyanosed newborn with suspected duct-dependent heart disease: urgent neonatal and paediatric cardiology advice; a prostaglandin infusion keeps the ductus arteriosus open", claims: ["RSP-CYN-020"] },
      { action: "Hypercapnic acidosis or exhaustion: non-invasive or invasive ventilation", claims: ["RSP-CYN-020"] },
    ],
  },
  reasoning: [
    { answer: "Haemoglobin is saturated in the lungs and gives up oxygen in the tissues; capillary blood does not normally contain enough deoxygenated haemoglobin to look blue." },
    { answer: "Arterial desaturation from lung disease or shunt, abnormal haemoglobin, or high extraction from slow peripheral flow." },
    { answer: "Tissue hypoxia, confusion, arrhythmia and arrest; chronically, polycythaemia, pulmonary hypertension and right heart failure." },
    { answer: "Central cyanosis in the tongue and lips, or peripheral cyanosis in cold fingers with a pink tongue, plus signs of the cause." },
    { answer: "Most likely: COPD, pneumonia, heart failure, cold or Raynaud phenomenon. Most dangerous: pulmonary embolism, severe asthma, shock, cyanotic heart disease in a newborn, methaemoglobinaemia." },
    { answer: "Central cyanosis, drowsiness, exhaustion, hypotension, failure to respond to oxygen, and any cyanosed newborn." },
    { answer: "Oxygenate first, separate central from peripheral, confirm with oximetry and blood gas, then treat the cause." },
    { answer: "Risk of hypercapnia (lower oxygen target), a normal oxygen tension (abnormal haemoglobin), no response to oxygen (shunt), and the patient's age." },
  ],
  twist: {
    change: "A 25-year-old woman becomes blue-grey after a dental procedure with a topical local anaesthetic. Her oximeter reads 85% and does not improve with high-flow oxygen, but her arterial oxygen tension is normal and her blood looks brown.",
    consequence: "This is methaemoglobinaemia, not lung disease. Co-oximetry confirms it; stop the exposure and give methylthioninium chloride under specialist advice. More oxygen alone will not correct it.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why cyanosis appears late in a severely anaemic patient and early in a polycythaemic one.",
      prompt: "What quantity has to reach a threshold for cyanosis to be visible?",
      keyPoints: ["Cyanosis depends on the absolute amount of deoxygenated haemoglobin", "About 50 g/L in capillary blood", "Anaemia: too little total haemoglobin to reach it until saturation is very low", "Polycythaemia: reaches it at a smaller fall in saturation"],
      model: "Cyanosis appears when the absolute concentration of deoxygenated haemoglobin in capillaries is high enough, roughly 50 g/L. With little total haemoglobin, even severe desaturation may not reach that amount, so cyanosis is late or absent. With a high haemoglobin, a modest desaturation produces enough deoxygenated haemoglobin to look blue.",
      rule: "Cyanosis measures deoxygenated haemoglobin, not saturation.",
    },
    q2: {
      kind: "recognition",
      stem: "A 2-day-old baby is blue around the lips and tongue but is not breathless. Saturations are 75% and barely change with oxygen.",
      prompt: "What is the most dangerous cause, and what does the oxygen response tell you?",
      keyPoints: ["Cyanotic congenital heart disease", "Right-to-left shunt bypasses the lungs", "Oxygen cannot reach shunted blood", "May be duct-dependent: urgent specialist help"],
      model: "Central cyanosis without respiratory distress that does not respond to oxygen suggests cyanotic congenital heart disease, for example transposition of the great arteries. Shunted blood never meets alveolar gas. The baby needs urgent neonatal and cardiology input and may need a prostaglandin infusion to keep the ductus arteriosus open.",
      answerLabel: "Cyanotic congenital heart disease",
      rule: "Blue baby, not breathless, no response to oxygen: think heart.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old woman has blue, cold fingers on a winter morning. Her tongue is pink, saturations are 98% and her hands turn pink when warmed.",
      lead: "What is the mechanism of her cyanosis?",
      options: [
        { text: "Slow peripheral flow with increased oxygen extraction", why: "Correct. Peripheral cyanosis with normal arterial saturation." },
        { text: "Right-to-left shunt", why: "Would cause central cyanosis and low saturations.", errorType: "discrimination" },
        { text: "Alveolar hypoventilation", why: "Would lower arterial saturation and cause central cyanosis.", errorType: "mechanism" },
        { text: "Methaemoglobinaemia", why: "Causes central cyanosis and a low oximeter reading.", errorType: "discrimination" },
        { text: "Pulmonary embolism", why: "Would cause hypoxaemia and central cyanosis.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A pink tongue with normal saturations means arterial blood is fully oxygenated; the blue colour comes from slow peripheral flow.",
      rule: "Pink tongue: peripheral cyanosis.",
    },
    q4: {
      kind: "investigation",
      stem: "A patient is centrally cyanosed with a pulse oximetry reading of 85% despite high-flow oxygen. An arterial blood gas shows a normal arterial oxygen tension.",
      lead: "Which test will confirm the cause?",
      options: [
        { text: "Co-oximetry for methaemoglobin", why: "Correct. A saturation gap points to abnormal haemoglobin." },
        { text: "CT pulmonary angiography", why: "Pulmonary embolism would lower arterial oxygen tension.", errorType: "reading" },
        { text: "Echocardiogram", why: "A shunt would lower arterial oxygen tension.", errorType: "reading" },
        { text: "Spirometry", why: "Does not explain a normal oxygen tension with cyanosis.", errorType: "knowledge" },
        { text: "Repeat pulse oximetry on another finger", why: "The oximeter reading is misleading here, not faulty.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Standard oximeters misread methaemoglobin. Co-oximetry measures the haemoglobin species directly.",
      rule: "Low oximetry, normal oxygen tension: measure the haemoglobin.",
    },
    q5: {
      kind: "management",
      stem: "A 70-year-old with known COPD and previous hypercapnic respiratory failure is centrally cyanosed with saturations of 80% and is drowsy.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Controlled oxygen targeting 88 to 92% and an urgent arterial blood gas", why: "Correct. Correct hypoxaemia while watching carbon dioxide." },
        { text: "No oxygen until the blood gas result is back", why: "Hypoxaemia is the immediate threat.", errorType: "sequencing" },
        { text: "High-flow oxygen to 100% and no blood gas", why: "Risks worsening hypercapnia unmonitored.", errorType: "threshold" },
        { text: "Warm the hands and recheck", why: "This is central cyanosis, not peripheral.", errorType: "discrimination" },
        { text: "Methylthioninium chloride", why: "For methaemoglobinaemia, not COPD.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Give controlled oxygen at once to patients at risk of hypercapnia, then let the blood gas guide escalation, including non-invasive ventilation.",
      rule: "Never withhold oxygen; control it.",
      safetyCritical: true,
    },
  },
  levels: {
    "Deoxygenated haemoglobin looks blue": { beginner: "Blood without oxygen looks blue" },
    "Diseased lungs fail to oxygenate blood": { beginner: "The lungs cannot load oxygen" },
    "Blood bypasses the lungs: right-to-left shunt": { beginner: "Blood skips the lungs" },
    "Slow flow lets tissues extract more oxygen": { beginner: "Slow blood in cold hands loses its oxygen" },
    "Abnormal haemoglobin cannot carry oxygen": { beginner: "Changed blood pigment cannot hold oxygen" },
    "Blue tongue and lips: central cyanosis": { beginner: "A blue tongue: serious" },
    "Blue, cold fingers with a pink tongue": { beginner: "Blue fingers only" },
    "Blood gas and the response to oxygen": { beginner: "A blood test, and whether oxygen helps" },
    "Tissue hypoxia and cardiac arrest": { beginner: "Organs starved of oxygen" },
  },
  enquiry: {
    opening: "Pulse oximeters estimate saturation from the colour of blood, and colour is not read the same way through every skin.",
    questions: [
      {
        question: "Why can pulse oximeters overestimate oxygen saturation in people with darker skin?",
        status: "established",
        answer: {
          beginner: "Oximeters shine light through the finger. Skin pigment also absorbs some of that light, and the devices were mostly calibrated on people with lighter skin, so they can read too high.",
          student: "Oximeters compare absorption of red and infrared light by oxygenated and deoxygenated haemoglobin. Melanin absorbs light too, and calibration studies largely used lighter-skinned volunteers, so readings can overestimate true saturation, causing hidden hypoxaemia. Visual cyanosis is also harder to see in darker skin.",
          advanced: "Studies comparing oximetry with arterial gases have found more occult hypoxaemia in Black patients than in White patients. The size of the bias differs between devices and at lower saturations. When oximetry and the clinical picture disagree, an arterial gas settles it.",
        },
        discriminate: "Paired oximetry and arterial blood gas measurements across skin tones and devices quantify the bias.",
        limits: "Most studies are retrospective and use recorded ethnicity rather than measured skin pigmentation.",
        claims: ["RSP-CYN-010"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "RSP-CYN-010", text: "Deoxygenated haemoglobin and the threshold for visible cyanosis; central and peripheral cyanosis; lung, shunt, abnormal haemoglobin and slow-flow mechanisms; effect of anaemia and polycythaemia; oximetry limitations with methaemoglobin, carbon monoxide and skin pigmentation; response to oxygen in shunt; complications of hypoxaemia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RSP-CYN-020", text: "ABCDE and oxygen with target saturations including 88 to 92% for those at risk of hypercapnia; pulse oximetry, arterial blood gas with co-oximetry, chest radiograph, ECG and full blood count; hyperoxia test; echocardiography and CT; treating the lung cause; methylthioninium chloride for methaemoglobinaemia; warming and treating shock; specialist care and prostaglandin infusion for duct-dependent heart disease; ventilatory support. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
