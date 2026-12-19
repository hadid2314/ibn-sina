import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Carbon monoxide poisoning. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Smoke inhalation and burns have their own pages; poisoning in general is covered by the poisoning presentation.
 */
export const carbonMonoxidePoisoning: TopicPage = {
  slug: "carbon-monoxide-poisoning",
  vignette: {
    text:
      "In January a 35-year-old woman and her two children all have headaches, nausea and dizziness. The symptoms are worse in the mornings at home and improve when they are out during the day. Their old gas boiler has recently been making a yellow flame. Her pulse oximeter reads 99% on air.",
    question: "Why are they all hypoxic at the tissues when the pulse oximeter says their oxygen is normal?",
    reveal:
      "Carbon monoxide poisoning from a faulty boiler. Carbon monoxide binds haemoglobin far more tightly than oxygen, forming carboxyhaemoglobin, which carries no oxygen and makes the remaining haemoglobin hold on to its oxygen. A standard pulse oximeter cannot tell carboxyhaemoglobin from oxyhaemoglobin, so it reads falsely normal. Remove them from the source, give high-flow oxygen through a non-rebreather mask, measure carboxyhaemoglobin on a blood gas co-oximeter and make sure the boiler is made safe.",
  },
  summary: {
    beginner:
      "Carbon monoxide is a gas with no smell or colour, made when fuel burns without enough air, for example in faulty boilers, fires and car exhausts. It sticks to the blood in place of oxygen, so the body runs short of oxygen. It causes headache, sickness and dizziness, often in several people in one house, and can kill. The treatment is to get away from the gas and breathe pure oxygen.",
    student:
      "Carbon monoxide (CO) binds haemoglobin with an affinity about 200 to 250 times that of oxygen, forming carboxyhaemoglobin (COHb). It reduces oxygen content, shifts the oxyhaemoglobin dissociation curve to the left (less oxygen released to tissues) and inhibits mitochondrial cytochrome c oxidase. Sources: faulty gas appliances, blocked flues, barbecues or generators indoors, fires (smoke inhalation, often with cyanide), vehicle exhaust. Features are non-specific: headache (commonest), nausea, vomiting, dizziness, confusion, chest pain, collapse, seizures and coma; clues are several people or pets affected and improvement away from home. Pulse oximetry reads falsely normal; diagnose with COHb on co-oximetry of an arterial or venous blood gas. Treat with 100% oxygen by non-rebreather mask (shortens COHb half-life from about 4 to 5 hours on air to roughly 1 hour), ECG and troponin, and safety-netting the source. Delayed neuropsychiatric sequelae can occur weeks later.",
    advanced:
      "COHb levels correlate poorly with severity or outcome because CO also binds myoglobin and cytochrome oxidase and causes lipid peroxidation and neuroinflammation, and because levels fall with time and oxygen before sampling. Smokers have a higher baseline COHb. The fetus is especially vulnerable: fetal haemoglobin binds CO more avidly and clears it more slowly. Hyperbaric oxygen shortens the half-life further, but evidence that it reduces long-term neurological harm is conflicting.",
  },
  normal: {
    beginner: "Red blood cells pick up oxygen in the lungs and let it go in the tissues where it is needed.",
    student:
      "Each haemoglobin molecule binds four oxygen molecules cooperatively, giving a sigmoid dissociation curve; tissues unload oxygen at low partial pressures. Cytochrome c oxidase uses oxygen at the end of the electron transport chain to make ATP.",
    advanced: "Arterial oxygen content depends mainly on haemoglobin concentration and saturation; the partial pressure of oxygen in plasma reflects dissolved oxygen only.",
  },
  keyPoints: [
    "Headache, nausea and dizziness in several people in one building, better away from home: think carbon monoxide.",
    "Pulse oximetry is falsely normal; measure COHb on a co-oximeter blood gas.",
    "PaO2 is usually normal; the problem is oxygen content and release.",
    "Treat with 100% oxygen by tight-fitting non-rebreather mask (intubate if unconscious).",
    "Check ECG and troponin; warn about delayed neuropsychiatric problems; make the source safe.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Inhaled CO from incomplete combustion",
      why: {
        beginner: "Faulty boilers, blocked chimneys, indoor barbecues, generators, car exhausts and house fires.",
        student: "Exposure is often chronic and low level at home, or acute and high in fires and enclosed spaces.",
      },
      claims: ["GM-CO-010"],
    },
    {
      id: "cohb",
      kind: "process",
      label: "CO binds haemoglobin to form carboxyhaemoglobin",
      from: [{ id: "source", verb: "is absorbed and forms", type: "causes" }],
      why: {
        beginner: "Carbon monoxide grabs the oxygen seats on red blood cells and will not let go.",
        student: "Affinity is about 200 to 250 times that of oxygen, so small concentrations in air produce large COHb fractions.",
      },
      claims: ["GM-CO-010"],
    },
    {
      id: "leftshift",
      kind: "process",
      label: "Less oxygen carried and left shift of the dissociation curve",
      from: [{ id: "cohb", verb: "reduces content and causes", type: "causes" }],
      predict: "A patient has a normal PaO2 and a saturation probe reading of 99%. Why could the tissues still be hypoxic?",
      why: {
        beginner: "The blood carries less oxygen and holds on to what it has, so tissues starve.",
        student: "Remaining haem sites bind oxygen more tightly, impairing unloading; PaO2 stays normal because dissolved oxygen is unaffected.",
      },
      claims: ["GM-CO-010"],
    },
    {
      id: "mito",
      kind: "process",
      label: "Cytochrome oxidase inhibition and neuroinflammation",
      from: [{ id: "cohb", verb: "free CO in tissues also causes", type: "worsens" }],
      why: {
        beginner: "The gas also stops cells using oxygen and inflames the brain.",
        student: "Binding to cytochrome c oxidase and myoglobin, oxidative stress and lipid peroxidation add direct cellular toxicity.",
      },
      claims: ["GM-CO-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Headache, nausea, dizziness, confusion",
      from: [
        { id: "leftshift", verb: "in brain and heart causes", type: "causes" },
        { id: "mito", verb: "adds to", type: "worsens" },
      ],
      why: {
        beginner: "A throbbing headache, feeling sick, dizzy and muddled, sometimes like flu without a fever.",
        student: "Severe exposure: syncope, seizures, coma, chest pain and arrhythmia. 'Cherry-red' skin is rare and late.",
      },
      claims: ["GM-CO-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Raised COHb on co-oximetry; normal SpO2 and PaO2",
      from: [{ id: "cohb", verb: "is shown by", type: "reveals" }],
      why: "Co-oximetry measures absorbance at several wavelengths and separates COHb; standard two-wavelength pulse oximeters cannot. Venous samples are adequate. Levels fall before sampling if oxygen has been given.",
      claims: ["GM-CO-020"],
    },
    {
      id: "cardiac",
      kind: "complication",
      label: "Myocardial injury, arrhythmia, death",
      from: [{ id: "leftshift", verb: "in severe exposure causes", type: "risk" }],
      why: {
        beginner: "The heart can be damaged or beat dangerously; high exposure kills.",
        student: "Ischaemic ECG changes and raised troponin, especially with coronary disease; lactic acidosis in severe cases.",
      },
      claims: ["GM-CO-010"],
    },
    {
      id: "dns",
      kind: "complication",
      label: "Delayed neuropsychiatric sequelae",
      from: [{ id: "mito", verb: "can lead weeks later to", type: "risk" }],
      why: {
        beginner: "Weeks after seeming to recover, some people develop memory problems, mood change or movement problems.",
        student: "Cognitive impairment, personality change, parkinsonism; associated with loss of consciousness and older age; globus pallidus lesions on imaging.",
      },
      claims: ["GM-CO-010"],
    },
  ],
  mindMap: [
    { label: "Sources", items: ["Faulty gas boiler or heater", "Blocked flue", "Indoor barbecue or generator", "House fire", "Vehicle exhaust"] },
    { label: "Clues", items: ["Several people or pets ill", "Better away from home", "Worse in winter", "Yellow flame or soot"] },
    { label: "Symptoms", items: ["Headache", "Nausea and vomiting", "Dizziness", "Confusion", "Chest pain", "Collapse, seizures, coma"] },
    { label: "Tests", items: ["Co-oximetry COHb", "ECG", "Troponin", "Lactate", "Pregnancy test"] },
    { label: "Treatment", items: ["Remove from source", "100% oxygen", "Airway support", "Consider hyperbaric oxygen", "Report and make safe"] },
  ],
  presentation: {
    symptoms: [
      { text: "Headache, often in several household members", node: "symptoms", presents: ["headache", "poisoning"], claims: ["GM-CO-010"] },
      { text: "Nausea, vomiting and dizziness", node: "symptoms", presents: ["nausea", "vomiting", "dizziness"] },
      { text: "Confusion, collapse or seizures in severe exposure", node: "symptoms", presents: ["confusion-acute-and-chronic", "decreased-loss-of-consciousness", "fits-seizures"] },
      { text: "Chest pain or palpitations", node: "cardiac", presents: ["chest-pain", "palpitations"] },
      { text: "Memory loss or personality change weeks later", node: "dns", presents: ["memory-loss", "behaviour-personality-change"] },
    ],
    signs: [
      { text: "Often no signs; normal pulse oximeter reading despite tissue hypoxia", node: "test" },
      { text: "Reduced consciousness; soot or burns in smoke inhalation", node: "symptoms", presents: ["burns-presentation"] },
    ],
    labs: [
      { text: "Raised COHb on co-oximetry", node: "test" },
      { text: "Raised troponin, ischaemic ECG changes, raised lactate", node: "cardiac" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Arterial or venous blood gas with co-oximetry",
        shows: {
          beginner: "A blood test on a special analyser measures how much blood is carrying carbon monoxide.",
          student: "Raised COHb (higher baseline in smokers), normal PaO2, metabolic acidosis with raised lactate in severe cases. A normal level after oxygen does not exclude exposure.",
        },
        node: "test",
        claims: ["GM-CO-001", "GM-CO-020"],
      },
      { test: "12-lead ECG and troponin", shows: "Myocardial ischaemia or arrhythmia.", node: "cardiac", claims: ["GM-CO-020"] },
    ],
    confirmatory: [
      { test: "Pregnancy test in women of childbearing age; glucose; paracetamol and salicylate levels if self-poisoning is possible", shows: "Fetal risk lowers the threshold for specialist advice; looks for co-ingestion.", node: "symptoms", claims: ["GM-CO-020"] },
    ],
    definitive: [
      { test: "Neurological and cognitive assessment, with brain imaging if abnormal", shows: "Baseline and later detection of delayed neuropsychiatric sequelae.", node: "dns", claims: ["GM-CO-001", "GM-CO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Remove from the source (without endangering rescuers); ABCDE; 100% oxygen through a tight-fitting non-rebreather mask with reservoir; intubate and ventilate with 100% oxygen if consciousness is reduced", claims: ["GM-CO-001", "GM-CO-020"] },
    ],
    firstLine: [
      { action: "Continue 100% oxygen until symptoms have resolved and COHb is 2% or lower in non-smokers (10% or lower in smokers); cardiac monitoring; treat seizures and acidosis; consider cyanide toxicity in smoke inhalation with severe lactic acidosis", claims: ["GM-CO-001", "GM-CO-020"] },
    ],
    definitive: [
      { action: "Before discharge: identify the source, advise not to return until it is made safe, check others in the household, inform the gas emergency service or relevant authority, advise on CO alarms; arrange follow-up for delayed neuropsychiatric symptoms", claims: ["GM-CO-001", "GM-CO-020"] },
    ],
    escalation: [
      { action: "Severe cases (loss of consciousness, neurological signs, myocardial ischaemia, pregnancy, very high COHb): seek specialist advice from the poisons information service and discuss hyperbaric oxygen; critical care if needed", claims: ["GM-CO-020"] },
    ],
  },
  reasoning: [
    { answer: "Haemoglobin loads oxygen in the lungs and unloads it in tissues; mitochondria use it to make energy." },
    { answer: "Carbon monoxide occupies haemoglobin, prevents oxygen release and poisons mitochondria." },
    { answer: "Brain and heart, with the highest oxygen demand, fail first; delayed brain injury can follow." },
    { answer: "Non-specific headache, nausea and dizziness, often in clusters, improving away from the source." },
    { answer: "Viral illness, migraine, food poisoning, alcohol or drug intoxication, cyanide poisoning, stroke." },
    { answer: "Loss of consciousness, seizures, chest pain or ECG changes, pregnancy and smoke inhalation." },
    { answer: "Displace CO from haemoglobin with high-concentration oxygen, support organs and remove the source." },
    { answer: "Pregnancy, severe neurological or cardiac features, and possible cyanide co-poisoning change the plan." },
  ],
  twist: {
    change: "A man is rescued unconscious from a house fire with soot in his mouth. His COHb is only modestly raised, but his lactate is very high and his acidosis is severe.",
    consequence: "Suspect cyanide poisoning from burning plastics as well as CO. Give high-flow oxygen, secure the airway early (possible airway burns) and give a cyanide antidote such as hydroxocobalamin on specialist advice.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why carbon monoxide poisoning causes tissue hypoxia with a normal PaO2.",
      prompt: "Think about oxygen content and oxygen release separately from partial pressure.",
      keyPoints: ["PaO2 reflects dissolved oxygen", "COHb lowers oxygen content", "Left shift reduces unloading", "Mitochondrial inhibition stops oxygen use"],
      model: "PaO2 measures oxygen dissolved in plasma, which is unaffected. COHb reduces the haemoglobin available to carry oxygen, the left shift means the remaining haemoglobin releases less oxygen to tissues, and CO also blocks cytochrome oxidase so cells use oxygen poorly.",
      rule: "Normal pressure, low content.",
    },
    q2: {
      kind: "recognition",
      stem: "A couple both have headaches each morning that improve at work. Their dog has been lethargic. It is winter and they have a gas fire.",
      prompt: "What is the likely diagnosis and the test?",
      keyPoints: ["Clustered symptoms", "Better away from home", "Pets affected", "Combustion source in winter", "COHb by co-oximetry"],
      model: "Carbon monoxide poisoning; measure COHb on a co-oximeter blood gas and treat with oxygen while arranging for the appliance to be made safe.",
      answerLabel: "Carbon monoxide poisoning",
      rule: "Whole household unwell at home: think CO.",
    },
    q3: {
      kind: "investigation",
      stem: "A drowsy man is brought from a car with a running engine in a closed garage. SpO2 on a finger probe is 98%.",
      lead: "Which test confirms the diagnosis?",
      options: [
        { text: "Carboxyhaemoglobin on a co-oximeter blood gas", why: "Correct. Separates COHb from oxyhaemoglobin." },
        { text: "Repeat finger pulse oximetry", why: "Standard probes read COHb as oxyhaemoglobin, so the reading is falsely normal.", errorType: "mechanism" },
        { text: "PaO2 on arterial blood gas", why: "Usually normal; does not show COHb.", errorType: "mechanism" },
        { text: "CT head", why: "May be needed later but does not confirm CO poisoning.", errorType: "sequencing" },
        { text: "Serum cyanide level", why: "Relevant in fires; not the first confirmatory test here.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Co-oximetry is required; arterial or venous samples are both adequate.",
      rule: "CO: trust the co-oximeter, not the probe.",
    },
    q4: {
      kind: "management",
      stem: "A woman with confirmed CO poisoning is alert with a headache. What is the most appropriate immediate treatment?",
      lead: "Choose one.",
      options: [
        { text: "100% oxygen via a tight-fitting non-rebreather mask with reservoir", why: "Correct. Speeds removal of CO from haemoglobin." },
        { text: "Oxygen titrated to saturations of 94 to 98%", why: "The saturation reading is falsely normal; high-concentration oxygen is needed regardless.", errorType: "threshold" },
        { text: "Room air and analgesia", why: "COHb would clear slowly over hours.", errorType: "knowledge" },
        { text: "Hydroxocobalamin", why: "A cyanide antidote, not first-line for CO.", errorType: "discrimination" },
        { text: "IV sodium bicarbonate", why: "Not routine; acidosis improves with oxygenation.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Give the highest oxygen concentration possible and continue until symptoms and COHb settle.",
      rule: "CO: maximal oxygen.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature most raises concern for severe CO poisoning needing specialist advice?",
      lead: "Choose one.",
      options: [
        { text: "Loss of consciousness at any time", why: "Correct. Marks severe exposure and a higher risk of delayed sequelae." },
        { text: "Headache alone", why: "The commonest symptom; does not on its own mark severity.", errorType: "threshold" },
        { text: "Being a smoker", why: "Raises baseline COHb but is not a severity marker.", errorType: "reading" },
        { text: "Mild nausea", why: "Common in mild exposure.", errorType: "threshold" },
        { text: "A normal pulse oximeter reading", why: "Expected in CO poisoning, not a marker of severity.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Loss of consciousness, neurological signs, cardiac ischaemia and pregnancy mark severe cases.",
      rule: "Collapsed at the scene: treat as severe.",
    },
  },
  levels: {
    "Inhaled CO from incomplete combustion": { beginner: "Breathing in carbon monoxide gas" },
    "CO binds haemoglobin to form carboxyhaemoglobin": { beginner: "The gas sticks to red blood cells" },
    "Less oxygen carried and left shift of the dissociation curve": { beginner: "Blood carries and releases less oxygen" },
    "Cytochrome oxidase inhibition and neuroinflammation": { beginner: "Cells cannot use oxygen and the brain gets inflamed" },
    "Headache, nausea, dizziness, confusion": { beginner: "Headache, sickness, dizziness" },
    "Raised COHb on co-oximetry; normal SpO2 and PaO2": { beginner: "A special blood test finds the gas" },
    "Myocardial injury, arrhythmia, death": { beginner: "Heart damage or death" },
    "Delayed neuropsychiatric sequelae": { beginner: "Memory and mood problems weeks later" },
  },
  enquiry: {
    opening: "Pure oxygen in a pressurised chamber clears carbon monoxide much faster than oxygen by mask, yet doctors disagree on whether it helps the brain in the long run.",
    questions: [
      {
        question: "Does hyperbaric oxygen prevent delayed neurological harm after CO poisoning?",
        status: "debated",
        answer: {
          beginner: "It removes the gas faster, but studies disagree on whether people's memory and thinking end up better.",
          student: "Randomised trials have given conflicting results on cognitive outcomes; practical issues include transfer time, chamber availability and risks to unstable patients. Specialist advice guides selection.",
          advanced: "Differences between trials in timing, number of sessions, patient severity and outcome measures make pooling difficult; proposed benefits beyond faster clearance include reduced lipid peroxidation and leucocyte adhesion in brain vessels.",
        },
        discriminate: "Would a trial stratified by loss of consciousness and time to treatment show a benefit confined to severe, early-treated patients?",
        limits: "Trials are small, blinding is hard and follow-up of cognition is variable.",
        claims: ["GM-CO-010"],
      },
    ],
  },
  sources: [S.cksCO, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-CO-010", text: "Sources of CO; affinity for haemoglobin about 200 to 250 times that of oxygen; carboxyhaemoglobin, reduced oxygen content and left shift of the dissociation curve; normal PaO2; cytochrome oxidase and myoglobin binding and neuroinflammation; clinical features and household clustering; myocardial injury; delayed neuropsychiatric sequelae; fetal vulnerability; COHb half-life about 4 to 5 hours on air and roughly 1 hour on 100% oxygen; cyanide co-poisoning in fires; conflicting evidence on hyperbaric oxygen. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-CO-001", text: "Carbon monoxide binds haemoglobin with about 240 times the affinity of oxygen, forming carboxyhaemoglobin and causing tissue hypoxia; it is underdiagnosed (about 40 deaths and over 440 admissions a year in England and Wales). Sources include faulty fuel-burning appliances, engine exhaust in enclosed spaces, fire smoke, barbecues or camping stoves indoors and shisha. Suspect when symptoms correlate with exposure to a source. Highest risk: older people, children, pregnancy, cardiorespiratory disease, anaemia. Low exposure: headache, dizziness, nausea; high exposure: confusion, hypotension, myocardial infarction, loss of consciousness; chronic exposure: cognitive and neuropsychological problems. Management: exhaled CO breath test, heparinised venous sample, CO-pulse oximetry if available, 100% oxygen by tight-fitting mask until asymptomatic and COHb 2% or lower in non-smokers (10% or lower in smokers), neurological examination, emergency referral if needed or at increased risk, advice to avoid re-exposure and follow-up for delayed symptoms.", source: "nice-cks-carbon-monoxide-poisoning", locator: "CKS Carbon monoxide poisoning: Summary", review: "unreviewed" },
    { id: "GM-CO-020", text: "Arterial or venous gas co-oximetry in hospital; ECG and troponin; pregnancy test and co-ingestion screen; intubation; cyanide toxicity in smoke inhalation; informing the gas emergency service; poisons service advice and hyperbaric oxygen in severe cases. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
