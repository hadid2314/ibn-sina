import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Acute respiratory distress syndrome in adults. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are not yet checked against UK guidance.
 */
export const acuteRespiratoryDistressSyndromeArds: TopicPage = {
  slug: "acute-respiratory-distress-syndrome-ards",
  vignette: {
    text:
      "A 52-year-old woman was admitted two days ago with severe acute pancreatitis. Over the past twelve hours she has become increasingly breathless. Her respiratory rate is 34 per minute and oxygen saturation is 86% on 15 litres per minute of oxygen through a reservoir mask. There are fine crackles throughout both lungs. Her jugular venous pressure is not raised and she has no ankle swelling. A chest X-ray shows widespread shadowing in both lungs with a normal heart size. An echocardiogram shows good left ventricular function.",
    question: "Both lungs are full of fluid, yet the heart is working well. Where has the fluid come from?",
    reveal:
      "Acute respiratory distress syndrome (ARDS). Inflammation from the pancreatitis has made the barrier between the lung capillaries and the air sacs leaky, so protein-rich fluid floods the alveoli even though the pressure in the vessels is normal. Blood passes unventilated alveoli, which is why oxygen helps so little. She needs intensive care, treatment of the pancreatitis and, if ventilated, small breaths at limited pressures to avoid further lung injury.",
  },
  summary: {
    beginner:
      "ARDS is sudden, severe lung failure. A serious illness such as sepsis or a bad chest infection inflames the lungs so much that the tiny blood vessels leak, and the air sacs fill with fluid. Oxygen cannot cross into the blood, so the person becomes very breathless. Treatment is intensive care: supporting breathing gently with a ventilator while the cause is treated and the lungs heal.",
    student:
      "Acute respiratory distress syndrome (ARDS) is acute, diffuse inflammatory lung injury causing non-cardiogenic pulmonary oedema. It is defined by onset within one week of a known insult or new respiratory symptoms, bilateral opacities on imaging, respiratory failure not fully explained by cardiac failure or fluid overload, and impaired oxygenation: a ratio of arterial oxygen partial pressure to fraction of inspired oxygen (PaO2/FiO2) of 40 kPa (300 mmHg) or less on positive end-expiratory pressure (PEEP). Causes are direct (pneumonia, aspiration, inhalation injury, near-drowning) or indirect (sepsis, pancreatitis, major trauma, massive transfusion). Management is supportive in intensive care: treat the cause, lung-protective ventilation with low tidal volumes and limited plateau pressure, PEEP, prone positioning in severe hypoxaemia, a conservative fluid strategy, and referral for extracorporeal membrane oxygenation (ECMO) in refractory cases.",
    advanced:
      "The syndrome is a clinical definition, not a single disease, and the same criteria capture different biology: pathology shows diffuse alveolar damage in only a proportion of cases. Lung injury is patchy, so the aerated lung is small rather than stiff (the 'baby lung'), which is why normal-sized breaths over-distend it. Distinguishing ARDS from hydrostatic oedema is not always clean because the two coexist, and no drug that targets the inflammation has become standard treatment for all patients.",
  },
  normal: {
    beginner: "Air sacs and blood vessels are separated by a wall so thin that oxygen crosses easily but fluid stays in the blood. A soapy substance called surfactant keeps the air sacs open.",
    student:
      "The alveolar-capillary membrane comprises capillary endothelium, a fused basement membrane and type I pneumocytes. Tight endothelial and epithelial junctions retain protein, lymphatics clear the small normal filtrate, and type II pneumocytes make surfactant and pump sodium and water out of the alveolus.",
    advanced: "Fluid flux follows Starling forces; a normal barrier has a high reflection coefficient for protein, so oedema usually requires raised hydrostatic pressure.",
  },
  keyPoints: [
    "Acute onset within a week of a recognised insult.",
    "Bilateral opacities, not fully explained by heart failure or fluid overload.",
    "PaO2/FiO2 of 40 kPa (300 mmHg) or less on PEEP.",
    "Commonest causes: sepsis, pneumonia, aspiration, trauma, pancreatitis.",
    "Hypoxaemia is from shunt, so it responds poorly to oxygen alone.",
    "Ventilate with low tidal volumes and limited pressures; treat the cause.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Direct or indirect lung insult",
      why: {
        beginner: "Something harms the lungs directly, such as pneumonia or inhaled stomach contents, or through the bloodstream, such as sepsis or pancreatitis.",
        student: "Direct: pneumonia, aspiration, inhalation injury, contusion, near-drowning. Indirect: sepsis, pancreatitis, major trauma, massive transfusion, burns.",
      },
      claims: ["RESP-ARDS-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Neutrophil-driven alveolar inflammation",
      from: [{ id: "insult", verb: "activates", type: "causes" }],
      why: {
        beginner: "White cells flood into the lungs and release chemicals meant for germs, which also damage the lung itself.",
        student: "Alveolar macrophages release cytokines; neutrophils are recruited and release proteases, oxidants and extracellular traps that injure endothelium and epithelium.",
      },
      claims: ["RESP-ARDS-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Alveolar-capillary barrier leaks",
      from: [{ id: "inflammation", verb: "damages the barrier, so", type: "causes" }],
      predict: "The heart is normal and capillary pressure is not raised. What kind of fluid will fill the alveoli?",
      why: {
        beginner: "The wall between blood and air becomes leaky, so fluid and protein pour into the air sacs even at normal pressure.",
        student: "Increased permeability produces protein-rich exudate at normal hydrostatic pressure: non-cardiogenic pulmonary oedema. Hyaline membranes form from fibrin and cell debris.",
      },
      claims: ["RESP-ARDS-010"],
    },
    {
      id: "collapse",
      kind: "process",
      label: "Surfactant loss and alveolar collapse",
      from: [
        { id: "leak", verb: "inactivates surfactant, causing", type: "causes" },
        { id: "inflammation", verb: "injures type II cells, adding to", type: "worsens" },
      ],
      why: {
        beginner: "Flooded air sacs lose their soapy coating and collapse, especially at the back of the lungs.",
        student: "Plasma proteins inactivate surfactant and type II cell injury reduces its production; dependent lung collapses, leaving a small volume of aerated lung.",
      },
      claims: ["RESP-ARDS-010"],
    },
    {
      id: "shunt",
      kind: "process",
      label: "Shunt and low compliance",
      from: [{ id: "collapse", verb: "leaves perfused but unventilated lung:", type: "causes" }],
      why: {
        beginner: "Blood passes air sacs that contain no air and returns to the heart without oxygen. The lungs are also stiff and hard to inflate.",
        student: "Intrapulmonary right-to-left shunt causes hypoxaemia refractory to oxygen; reduced compliance and increased dead space raise the work of breathing.",
      },
      claims: ["RESP-ARDS-010"],
    },
    {
      id: "distress",
      kind: "symptom",
      label: "Rapidly worsening breathlessness",
      from: [{ id: "shunt", verb: "is felt as", type: "causes" }],
      why: {
        beginner: "The person breathes fast and hard, and tires.",
        student: "Tachypnoea, accessory muscle use and bilateral crackles develop over hours to days after the insult.",
      },
      claims: ["RESP-ARDS-010"],
    },
    {
      id: "gas",
      kind: "lab",
      label: "Low PaO2/FiO2 and bilateral opacities",
      from: [{ id: "shunt", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "Blood oxygen stays low despite high-flow oxygen, and the X-ray shows both lungs turned white.",
        student: "PaO2/FiO2 of 40 kPa or less on PEEP with bilateral opacities not fully explained by effusions, collapse, cardiac failure or fluid overload.",
      },
      claims: ["RESP-ARDS-010"],
    },
    {
      id: "vili",
      kind: "complication",
      label: "Ventilator-induced lung injury",
      from: [{ id: "collapse", verb: "leaves a small aerated lung, at risk of", type: "risk" }],
      why: {
        beginner: "Only a small part of the lung still takes air. Big breaths from a machine overstretch that part and cause more damage.",
        student: "Over-distension (volutrauma), high pressure (barotrauma, pneumothorax) and repeated opening and closing of alveoli (atelectrauma) amplify inflammation.",
      },
      claims: ["RESP-ARDS-010"],
    },
    {
      id: "outcome",
      kind: "complication",
      label: "Multi-organ failure or lung fibrosis",
      from: [
        { id: "inflammation", verb: "if sustained leads to", type: "risk" },
        { id: "vili", verb: "adds to", type: "worsens" },
      ],
      why: {
        beginner: "Some people recover fully. Others develop failure of other organs or lasting scarring of the lungs.",
        student: "Death is usually from the precipitating illness and multi-organ failure rather than hypoxaemia alone. A fibroproliferative phase may leave restrictive lung disease; survivors often have weakness and cognitive and psychological problems.",
      },
      claims: ["RESP-ARDS-010"],
    },
  ],
  mindMap: [
    { label: "Direct causes", items: ["Pneumonia", "Aspiration of gastric contents", "Inhalation injury", "Lung contusion", "Near-drowning"] },
    { label: "Indirect causes", items: ["Sepsis", "Acute pancreatitis", "Major trauma", "Massive transfusion", "Burns"] },
    { label: "Definition", items: ["Onset within one week", "Bilateral opacities", "Not explained by cardiac failure", "PaO2/FiO2 40 kPa or less"] },
    { label: "Ventilation", items: ["Low tidal volume", "Limited plateau pressure", "PEEP", "Prone positioning", "ECMO referral"] },
    { label: "Supportive care", items: ["Treat the cause", "Conservative fluid strategy", "Nutrition", "Thromboprophylaxis", "Rehabilitation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness that worsens over hours to days after a serious illness or injury", node: "distress", presents: ["breathlessness"] },
      { text: "Symptoms of the cause: fever and cough, abdominal pain, or injury", node: "insult", presents: ["fever"] },
      { text: "Agitation, exhaustion or confusion from hypoxaemia", node: "shunt", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Tachypnoea, use of accessory muscles and tachycardia", node: "distress", presents: ["deteriorating-patient"] },
      { text: "Central cyanosis and low oxygen saturation despite high-flow oxygen", node: "shunt", presents: ["cyanosis"] },
      { text: "Fine crackles throughout both lungs", node: "leak" },
      { text: "No raised jugular venous pressure, third heart sound or peripheral oedema, unless heart failure coexists", node: "leak" },
    ],
    labs: [
      { text: "Arterial blood gas: hypoxaemia with a low PaO2/FiO2 ratio; carbon dioxide low early, rising with exhaustion", node: "gas" },
      { text: "Chest X-ray or CT: bilateral opacities, with a normal heart size", node: "gas" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Arterial blood gas on a known inspired oxygen concentration",
        shows: {
          beginner: "Shows how low the blood oxygen is for the amount of oxygen being given.",
          student: "Quantifies hypoxaemia as the PaO2/FiO2 ratio, which grades severity, and shows ventilatory failure and lactate.",
        },
        node: "gas",
        claims: ["RESP-ARDS-020"],
      },
      { test: "Chest X-ray", shows: "Bilateral opacities not fully explained by effusions, lobar collapse or nodules.", node: "gas", claims: ["RESP-ARDS-020"] },
      { test: "Tests for the cause: blood cultures, sputum or tracheal aspirate culture, viral tests, amylase or lipase, lactate, full blood count, renal and liver function", shows: "The precipitating illness, which determines specific treatment.", node: "insult", claims: ["RESP-ARDS-020"] },
    ],
    confirmatory: [
      {
        test: "Echocardiography",
        shows: "Assesses left ventricular function to judge whether the oedema is explained by cardiac failure, particularly when no risk factor for ARDS is present.",
        node: "leak",
        claims: ["RESP-ARDS-020"],
      },
    ],
    definitive: [
      { test: "CT of the chest", shows: "Dependent consolidation with ground-glass change; identifies pneumothorax, effusion, abscess or an alternative diagnosis.", node: "collapse", claims: ["RESP-ARDS-020"] },
      { test: "Bronchoscopy with bronchoalveolar lavage in selected patients", shows: "Looks for infection and for mimics such as alveolar haemorrhage or eosinophilic pneumonia when the cause is unclear.", node: "inflammation", claims: ["RESP-ARDS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess airway, breathing and circulation; give oxygen to maintain saturation and call for critical care review early", claims: ["RESP-ARDS-020"] },
      { action: "Find and treat the cause: antibiotics and source control for sepsis, and specific treatment for other precipitants", claims: ["RESP-ARDS-020"] },
    ],
    firstLine: [
      { action: "Invasive ventilation with a lung-protective strategy: low tidal volume, about 6 ml per kg of predicted body weight, with limited plateau pressure, accepting a raised carbon dioxide if needed", claims: ["RESP-ARDS-001", "RESP-ARDS-020"] },
      { action: "PEEP to keep alveoli open, and a conservative fluid strategy once shock has resolved", claims: ["RESP-ARDS-001", "RESP-ARDS-020"] },
      { action: "General intensive care: sedation, nutrition, thromboprophylaxis and prevention of ventilator-associated pneumonia", claims: ["RESP-ARDS-020"] },
    ],
    definitive: [
      { action: "Prone positioning for at least 12 hours a day in moderate to severe ARDS", claims: ["RESP-ARDS-001", "RESP-ARDS-020"] },
      { action: "Short-term neuromuscular blockade in selected patients with severe hypoxaemia or ventilator dyssynchrony", claims: ["RESP-ARDS-001", "RESP-ARDS-020"] },
    ],
    escalation: [
      { action: "Refer to a specialist severe respiratory failure centre for consideration of veno-venous ECMO when hypoxaemia or acidosis is refractory", claims: ["RESP-ARDS-001", "RESP-ARDS-020"] },
      { action: "After recovery: rehabilitation and follow-up for weakness, breathlessness and psychological problems", claims: ["RESP-ARDS-020"] },
    ],
  },
  reasoning: [
    { answer: "A thin, tight alveolar-capillary membrane lets gas cross and keeps fluid and protein in the blood." },
    { answer: "Severe inflammation makes the membrane leaky, so protein-rich fluid floods the alveoli at normal capillary pressure." },
    { answer: "Surfactant fails, alveoli collapse, blood is shunted past unventilated lung and compliance falls." },
    { answer: "Rapidly worsening breathlessness and refractory hypoxaemia with bilateral crackles, hours to days after an insult." },
    { answer: "Cardiogenic pulmonary oedema, fluid overload, bilateral pneumonia, alveolar haemorrhage, acute interstitial lung disease." },
    { answer: "Exhaustion, rising carbon dioxide, falling consciousness or saturation not held on high-flow oxygen need immediate critical care." },
    { answer: "Treat the cause, support gas exchange and avoid adding ventilator injury or fluid to a leaky lung." },
    { answer: "Evidence of heart failure changes the diagnosis; refractory hypoxaemia prompts prone positioning and ECMO referral." },
  ],
  twist: {
    change: "The same chest X-ray appears in a 74-year-old man two days after a large myocardial infarction. His jugular venous pressure is raised and echocardiography shows a severely impaired left ventricle.",
    consequence: "This is cardiogenic pulmonary oedema: high hydrostatic pressure, not a leaky membrane. Treatment is offloading the heart with diuretics and vasodilators and treating the infarct, not an ARDS ventilation strategy alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why hypoxaemia in ARDS responds poorly to a high inspired oxygen concentration.",
      prompt: "What is happening to blood that passes the flooded alveoli?",
      keyPoints: ["Leaky membrane floods alveoli with protein-rich fluid", "Surfactant loss causes collapse", "Perfused but unventilated units form a shunt", "Shunted blood never meets inspired gas", "PEEP and prone positioning recruit lung"],
      model: "Inflammation makes the alveolar-capillary barrier permeable, so alveoli fill with exudate and collapse as surfactant fails. Blood still flows past them and returns unoxygenated: a right-to-left shunt. Raising inspired oxygen only helps blood passing ventilated alveoli, which is already well saturated. Reopening alveoli with PEEP or prone positioning reduces the shunt itself.",
      rule: "Shunt does not correct with oxygen.",
    },
    q2: {
      kind: "recognition",
      stem: "Three days after admission with urinary sepsis, a 60-year-old becomes severely hypoxaemic. The chest X-ray shows bilateral opacities; the heart is of normal size and echocardiography is normal.",
      prompt: "What is the diagnosis and which features define it?",
      keyPoints: ["Onset within a week of a known insult", "Bilateral opacities", "Not explained by cardiac failure or fluid overload", "Low PaO2/FiO2 ratio"],
      model: "Acute respiratory distress syndrome: acute onset after sepsis, bilateral opacities, oedema not explained by cardiac failure, and a PaO2/FiO2 ratio of 40 kPa or less.",
      answerLabel: "ARDS",
      rule: "Timing, imaging, origin, oxygenation.",
    },
    q3: {
      kind: "management",
      stem: "A 45-year-old with ARDS from pneumonia has been intubated. Antibiotics have been given.",
      lead: "Which ventilation strategy is most appropriate?",
      options: [
        { text: "Low tidal volume with limited plateau pressure", why: "Correct. Protects the small volume of aerated lung from over-distension." },
        { text: "Large tidal volumes to normalise carbon dioxide", why: "Over-distends the remaining aerated lung and worsens injury.", errorType: "mechanism" },
        { text: "No PEEP, to avoid barotrauma", why: "Without PEEP alveoli collapse at the end of each breath.", errorType: "mechanism" },
        { text: "High inspired oxygen with spontaneous breathing only", why: "Does not address shunt or the work of breathing in an intubated patient.", errorType: "application" },
        { text: "Liberal intravenous fluid to improve oxygen delivery", why: "Adds to oedema in a leaky lung once shock has resolved.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Lung-protective ventilation limits tidal volume and plateau pressure and accepts some hypercapnia.",
      rule: "Small breaths for a small lung.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A ventilated patient has bilateral pulmonary opacities. Which finding most supports ARDS rather than cardiogenic pulmonary oedema?",
      lead: "Choose one.",
      options: [
        { text: "Normal left ventricular function on echocardiography in a patient with sepsis", why: "Correct. Oedema with a recognised insult and without left heart failure." },
        { text: "Bilateral crackles", why: "Present in both.", errorType: "discrimination" },
        { text: "Hypoxaemia", why: "Present in both.", errorType: "discrimination" },
        { text: "Cardiomegaly with upper lobe venous diversion", why: "Suggests raised left atrial pressure.", errorType: "reading" },
        { text: "Rapid improvement with a diuretic", why: "Suggests hydrostatic oedema.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "The definition requires that respiratory failure is not fully explained by cardiac failure or fluid overload; echocardiography is used when this is in doubt.",
      rule: "Leaky lung, normal heart.",
    },
    q5: {
      kind: "management",
      stem: "Despite lung-protective ventilation and adequate PEEP, a patient with severe ARDS remains profoundly hypoxaemic.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Prone positioning", why: "Correct. Recruits dependent lung and improves matching of ventilation and perfusion." },
        { text: "Increase tidal volume", why: "Increases ventilator-induced injury.", errorType: "mechanism" },
        { text: "Large intravenous fluid bolus", why: "Worsens alveolar flooding.", errorType: "application" },
        { text: "Withdraw PEEP", why: "Promotes collapse and worsens shunt.", errorType: "mechanism" },
        { text: "Non-invasive ventilation instead of intubation", why: "A step backwards in an already ventilated patient with severe disease.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Prone positioning for at least 12 hours a day is used in moderate to severe ARDS; ECMO referral follows if hypoxaemia remains refractory.",
      rule: "Severe hypoxaemia: turn prone, then think ECMO.",
    },
  },
  levels: {
    "Direct or indirect lung insult": { beginner: "A serious illness or injury hits the lungs" },
    "Neutrophil-driven alveolar inflammation": { beginner: "White cells flood the lungs" },
    "Alveolar-capillary barrier leaks": { beginner: "The wall between blood and air leaks" },
    "Surfactant loss and alveolar collapse": { beginner: "Air sacs fill and collapse" },
    "Shunt and low compliance": { beginner: "Blood passes airless sacs; lungs go stiff" },
    "Rapidly worsening breathlessness": { beginner: "Fast, hard breathing" },
    "Low PaO2/FiO2 and bilateral opacities": { beginner: "Low oxygen and two white lungs on X-ray" },
    "Ventilator-induced lung injury": { beginner: "Big machine breaths can add damage" },
    "Multi-organ failure or lung fibrosis": { beginner: "Other organs may fail, or the lungs may scar" },
  },
  enquiry: {
    opening: "ARDS is an inflammatory disease, yet its best-established treatments are mechanical rather than anti-inflammatory.",
    questions: [
      {
        question: "Why has damping the inflammation with medicines not become standard treatment for everyone with ARDS?",
        status: "debated",
        answer: {
          beginner: "ARDS is a pattern with many causes, so one medicine does not suit all. Doctors still disagree about steroids.",
          student: "The syndrome groups patients with different causes and different biology. Treatments that limit mechanical injury help across the group; trials of anti-inflammatory drugs, including corticosteroids, have given mixed results and practice varies.",
          advanced: "Analyses of trial cohorts describe subgroups with more and less systemic inflammation that may respond differently to the same intervention. Whether treatment should be selected by such subgroups is being studied and is not settled.",
        },
        discriminate: "Trials that assign treatment by a measured inflammatory profile, rather than by the clinical definition alone, would show whether the subgroups matter.",
        limits: "The clinical definition does not require lung tissue, so the underlying pathology in any one patient is usually unknown.",
        claims: ["RESP-ARDS-010"],
      },
    ],
  },
  sources: [S.ficmArds, S.ukGuidance, S.textbook],
  claims: [
    { id: "RESP-ARDS-010", text: "Structure of the alveolar-capillary membrane, direct and indirect causes of ARDS, neutrophil-mediated permeability oedema, surfactant dysfunction, shunt and reduced compliance, the clinical definition (timing, bilateral opacities, origin of oedema, PaO2/FiO2 of 40 kPa or less on PEEP), distinction from cardiogenic oedema, ventilator-induced lung injury, outcomes, and the uncertain place of anti-inflammatory drug treatment. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "RESP-ARDS-001", text: "FICM/ICS ARDS guideline (adults): strongly recommends low tidal volume ventilation (under 6 mL/kg ideal body weight) with plateau pressure under 30 cmH2O, and prone positioning for at least 12 hours a day in moderate to severe ARDS (PaO2/FiO2 20 kPa or less). Suggests a conservative fluid strategy for all, high PEEP in moderate to severe ARDS (PaO2/FiO2 27 kPa or less), a 48-hour cisatracurium infusion in early moderate to severe ARDS (20 kPa or less), and ECMO with protective ventilation in selected severe ARDS. Suggests against inhaled nitric oxide and recommends against high-frequency oscillation; corticosteroids and extracorporeal CO2 removal are research recommendations.", source: "ficm-ics-ards-2018", locator: "Abstract and recommendation statements", review: "unreviewed" },
    { id: "RESP-ARDS-020", text: "Assessment with arterial blood gas, chest imaging, tests for the cause and echocardiography; early critical care referral; treatment of the precipitant; lung-protective ventilation with low tidal volume (about 6 ml per kg predicted body weight) and limited plateau pressure; PEEP; conservative fluid strategy; prone positioning in moderate to severe disease; neuromuscular blockade in selected patients; ECMO referral for refractory cases; rehabilitation and follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
