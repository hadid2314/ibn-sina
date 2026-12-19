import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Malnutrition (undernutrition in adults, with refeeding syndrome). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching, not checked against NICE or other UK guidance.
 */
export const malnutrition: TopicPage = {
  slug: "malnutrition",
  vignette: {
    text:
      "An 81-year-old widower is admitted after a fall. Since his wife died six months ago he has lived alone and eats mostly tea and biscuits. His trousers are held up with a belt pulled to the last hole, his temples are hollow and his grip is weak. A pressure sore is starting on his sacrum. On the ward he is started on a full diet, and on day three he becomes confused and breathless with ankle swelling.",
    question: "Why did he deteriorate after he started eating again, and what should have been done first?",
    reveal:
      "Malnutrition with refeeding syndrome. Months of undernutrition have used up his fat and muscle and depleted intracellular phosphate, potassium, magnesium and thiamine. When carbohydrate arrives, insulin drives these into cells, serum levels fall and heart, muscle and brain fail. He should have been screened on admission, recognised as high risk of refeeding, given thiamine and started on a slow, monitored build-up of feeding with electrolytes checked and replaced.",
  },
  summary: {
    beginner:
      "Malnutrition means the body is not getting enough food, or enough of the right food, to keep it working. People lose weight and muscle, get weaker, heal slowly and pick up infections. It is common in older people, in hospital and in long illness. Treatment is to find it early, find out why, and feed carefully.",
    student:
      "Malnutrition (here undernutrition) is a deficiency of energy, protein or micronutrients that causes measurable harm to body composition and function. Screen all adults on admission and at first registration with the Malnutrition Universal Screening Tool (MUST): body mass index (BMI), unintentional weight loss and acute illness effect. BMI below 18.5 kg/m2, or unintentional weight loss of more than 10% in 3 to 6 months, indicates malnutrition. Find the cause (intake, absorption, increased need, social factors). Treat with food first and oral nutritional supplements, then enteral tube feeding if the gut works, and parenteral nutrition only if it does not. Identify refeeding risk and start low and build up slowly, with thiamine and electrolyte monitoring.",
    advanced:
      "Weight and BMI are crude: oedema and obesity mask loss of lean mass (sarcopenic obesity), and disease-related malnutrition is driven by inflammation as much as by intake. Albumin is a marker of inflammation and illness, not of nutritional state. Refeeding syndrome is a disorder of intracellular depletion with normal or near-normal serum levels at the start, so the risk is predicted from history and weight, not from initial bloods.",
  },
  normal: {
    beginner: "Food gives energy and building blocks. The body stores spare energy as fat and sugar and keeps protein in muscle and organs.",
    student:
      "In the fed state insulin promotes glucose use and storage. In starvation glycogen lasts about a day, then fat is mobilised and ketones fuel the brain, sparing protein. Muscle protein is broken down to supply amino acids for gluconeogenesis and repair.",
    advanced: "Adaptation lowers the metabolic rate and thyroid hormone activity; inflammation overrides protein sparing, so illness accelerates muscle loss compared with simple starvation.",
  },
  keyPoints: [
    "Screen every adult on admission with MUST: BMI, unintentional weight loss, acute illness effect.",
    "BMI below 18.5 kg/m2 or unintentional loss of more than 10% in 3 to 6 months suggests malnutrition.",
    "Food first; oral supplements; enteral if the gut works; parenteral only if it does not.",
    "Refeeding syndrome: low phosphate, potassium and magnesium after feeding starts. Give thiamine and build up slowly.",
    "Always look for the cause: disease, swallowing, mood, cognition, poverty, isolation.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Low intake, malabsorption or increased need",
      why: {
        beginner: "Not eating enough, not absorbing food, or an illness that burns more energy.",
        student: "Poor appetite, dysphagia, poverty, isolation, depression, dementia, alcohol, cancer, gut disease, chronic organ failure, sepsis and surgery.",
      },
      claims: ["GM-MAL-010"],
    },
    {
      id: "catabolism",
      kind: "process",
      label: "Fat and muscle broken down for fuel",
      from: [{ id: "cause", verb: "forces the body into", type: "causes" }],
      why: {
        beginner: "The body uses its stores: first sugar, then fat, then muscle.",
        student: "Glycogen is exhausted early; lipolysis and ketogenesis follow; inflammation drives muscle proteolysis for gluconeogenesis and acute-phase proteins.",
      },
      claims: ["GM-MAL-010"],
    },
    {
      id: "adapt",
      kind: "compensation",
      label: "Metabolic rate falls; intracellular minerals deplete",
      from: [{ id: "catabolism", verb: "is accompanied by", type: "compensates" }],
      why: {
        beginner: "The body slows down to save energy, but its cells run low on minerals and vitamins.",
        student: "Insulin falls and energy expenditure drops. Total-body phosphate, potassium, magnesium and thiamine are depleted, though serum levels may stay normal.",
      },
      claims: ["GM-MAL-010"],
    },
    {
      id: "wasting",
      kind: "sign",
      label: "Weight loss, muscle wasting, weakness",
      from: [{ id: "catabolism", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Clothes get loose, the face looks hollow and arms and legs get thin and weak.",
        student: "Temporal and interosseous wasting, reduced grip strength, loose clothes or dentures, fatigue and apathy.",
      },
      claims: ["GM-MAL-001"],
    },
    {
      id: "must",
      kind: "lab",
      label: "Low BMI and weight loss on MUST screening",
      from: [{ id: "wasting", verb: "is measured by", type: "reveals" }],
      why: {
        beginner: "Weighing and measuring the person shows the loss.",
        student: "MUST scores BMI, unintentional weight loss over 3 to 6 months and acute illness with no intake; bloods look for causes and deficiencies rather than diagnosing malnutrition.",
      },
      claims: ["GM-MAL-001"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Infection, pressure ulcers, poor healing, falls",
      from: [{ id: "wasting", verb: "leads to", type: "causes" }],
      why: {
        beginner: "A weak, thin body fights infection poorly, heals slowly and falls more.",
        student: "Impaired cell-mediated immunity, reduced respiratory muscle strength, impaired wound healing, pressure damage, longer hospital stay and higher mortality.",
      },
      claims: ["GM-MAL-010"],
    },
    {
      id: "insulin",
      kind: "process",
      label: "Feeding restarts: insulin drives minerals into cells",
      from: [{ id: "adapt", verb: "when carbohydrate is given, causes", type: "risk" }],
      predict: "His phosphate was normal on admission. Why might it crash on day two of feeding?",
      why: {
        beginner: "When food arrives the cells grab minerals from the blood all at once, and blood levels fall.",
        student: "Insulin release shifts phosphate, potassium and magnesium into cells for glycolysis and protein synthesis; thiamine is consumed as a cofactor in carbohydrate metabolism.",
      },
      claims: ["GM-MAL-010"],
    },
    {
      id: "refeed",
      kind: "complication",
      label: "Refeeding syndrome: low phosphate, potassium, magnesium",
      from: [{ id: "insulin", verb: "causes", type: "causes" }],
      why: {
        beginner: "Very low blood minerals can upset the heart, muscles, breathing and brain.",
        student: "Arrhythmias, heart failure with fluid retention, respiratory muscle weakness, rhabdomyolysis, seizures, confusion and Wernicke encephalopathy from thiamine deficiency.",
      },
      claims: ["GM-MAL-010", "GM-MAL-020"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Poor intake", "Dysphagia", "Malabsorption", "Cancer and chronic disease", "Depression and dementia", "Alcohol", "Poverty and isolation"] },
    { label: "Screening (MUST)", items: ["BMI", "Unintentional weight loss", "Acute illness and no intake"] },
    { label: "Effects", items: ["Muscle wasting", "Infection", "Pressure ulcers", "Poor healing", "Falls", "Apathy"] },
    { label: "Treatment ladder", items: ["Food first and fortification", "Oral nutritional supplements", "Enteral tube feeding", "Parenteral nutrition"] },
    { label: "Refeeding risk", items: ["Very low BMI", "Little or no intake for days", "Rapid weight loss", "Alcohol", "Low electrolytes before feeding"] },
  ],
  presentation: {
    symptoms: [
      { text: "Unintentional weight loss and poor appetite", node: "wasting", presents: ["weight-loss", "appetite-change"], claims: ["GM-MAL-001"] },
      { text: "Tiredness, weakness and low mood", node: "wasting", presents: ["fatigue"] },
      { text: "Difficulty swallowing or chewing as a cause", node: "cause", presents: ["swallowing-problems"] },
      { text: "Confusion, breathlessness or swelling after feeding starts", node: "refeed", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Low BMI, hollow temples, loose clothes or dentures", node: "wasting", claims: ["GM-MAL-001"] },
      { text: "Reduced grip strength and muscle bulk", node: "wasting" },
      { text: "Pressure ulcers and slow wound healing", node: "harm", presents: ["skin-ulcer-s"] },
      { text: "Signs of self-neglect or frailty", node: "cause", presents: ["self-neglect", "frailty"] },
    ],
    labs: [
      { text: "MUST score from BMI, weight loss and acute illness", node: "must", claims: ["GM-MAL-001"] },
      { text: "Low phosphate, potassium or magnesium after feeding starts", node: "refeed", presents: ["electrolyte-abnormalities"], claims: ["GM-MAL-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "MUST screening: height, weight, BMI, weight history, acute illness",
        shows: {
          beginner: "A quick score that shows who is at risk of malnutrition.",
          student: "Categorises risk as low, medium or high and triggers a care plan; use measured weight, or estimates such as mid-upper arm circumference when weight cannot be measured.",
        },
        node: "must",
        claims: ["GM-MAL-001"],
      },
      { test: "Diet and swallowing history, mood and cognition, social circumstances", shows: "Finds the cause: intake, swallowing, depression, dementia, alcohol, poverty, isolation.", node: "cause", claims: ["GM-MAL-020"] },
    ],
    confirmatory: [
      { test: "FBC, U&E, phosphate, magnesium, LFTs, CRP, glucose, TFTs, haematinics (iron studies, B12, folate), vitamin D", shows: "Baseline electrolytes before feeding, deficiencies, and clues to an underlying disease. Albumin reflects illness and inflammation more than nutrition.", node: "adapt", claims: ["GM-MAL-001", "GM-MAL-020"] },
    ],
    definitive: [
      { test: "Dietitian assessment and targeted tests for the cause (for example coeliac serology, imaging or endoscopy for unexplained weight loss)", shows: "A full nutritional assessment and a diagnosis of the underlying disease.", node: "cause", claims: ["GM-MAL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Identify refeeding risk before feeding; give thiamine and other B vitamins before and during feeding; check and replace phosphate, potassium and magnesium; start feeding at a low rate and build up slowly", claims: ["GM-MAL-001"] },
    ],
    firstLine: [
      { action: "Food first: help with eating, fortified food, snacks, preferred foods; treat the cause (dentition, swallowing, mood, pain, nausea)", claims: ["GM-MAL-001", "GM-MAL-020"] },
      { action: "Oral nutritional supplements when food alone is not enough; set goals and review weight regularly", claims: ["GM-MAL-001"] },
    ],
    definitive: [
      { action: "Enteral tube feeding (nasogastric, or gastrostomy if likely to be needed for 4 weeks or more) if oral intake is inadequate and the gut works and is accessible", claims: ["GM-MAL-001"] },
      { action: "Social support: meals at home, carer support, benefits advice, treatment of depression or alcohol dependence", claims: ["GM-MAL-020"] },
    ],
    escalation: [
      { action: "Parenteral nutrition only if the gut is not functioning or not accessible (for example intestinal failure, obstruction, high-output fistula), through the nutrition support team", claims: ["GM-MAL-001"] },
      { action: "Severe refeeding syndrome (arrhythmia, heart failure, seizures): slow feeding, intravenous electrolyte replacement, cardiac monitoring and senior review", claims: ["GM-MAL-001", "GM-MAL-020"] },
    ],
  },
  reasoning: [
    { answer: "Food supplies energy and protein; starvation is met by burning glycogen, then fat, while sparing protein." },
    { answer: "Intake falls short of need through poor intake, poor absorption or increased demand, and inflammation speeds muscle loss." },
    { answer: "Muscle and fat are lost, immunity and healing fail, and intracellular minerals and thiamine run down." },
    { answer: "Weight loss, wasting, weakness, apathy, pressure sores and infections; often hidden in older, unwell or obese patients." },
    { answer: "Causes to find: cancer, hyperthyroidism, diabetes, malabsorption, chronic organ failure, depression, dementia, eating disorders, alcohol, social neglect." },
    { answer: "Very low BMI, no intake for days, or low electrolytes before feeding: high refeeding risk. Confusion or arrhythmia after feeding starts is an emergency." },
    { answer: "Screen, find the cause, feed by the least invasive route that works, and build up slowly when refeeding risk is high." },
    { answer: "A non-functioning gut moves feeding to parenteral; dysphagia moves it to a tube; an underlying cancer or eating disorder changes who leads care." },
  ],
  twist: {
    change: "The same man's BMI is 22 kg/m2, but he has lost 12 kg in four months and has ankle oedema.",
    consequence: "A normal BMI does not exclude malnutrition: unintentional loss of more than 10% in 3 to 6 months is significant, and oedema masks further loss. He is still high risk and still at risk of refeeding syndrome.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how restarting feeding in a starved patient can cause hypophosphataemia even when the phosphate was normal beforehand.",
      prompt: "Where is phosphate in starvation, and what does insulin do?",
      keyPoints: ["Total-body phosphate depleted, serum maintained", "Carbohydrate triggers insulin", "Insulin drives phosphate, potassium and magnesium into cells", "Phosphate used for ATP and glycolysis", "Serum levels fall: arrhythmia, weakness, heart failure"],
      model: "In starvation intracellular phosphate is depleted but serum phosphate is maintained. Feeding with carbohydrate releases insulin, which drives phosphate, potassium and magnesium into cells to make ATP and phosphorylated intermediates, so serum levels fall abruptly and cause muscle, heart and brain dysfunction.",
      rule: "Normal bloods do not mean normal stores.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old with alcohol dependence has eaten almost nothing for ten days and has a BMI of 16 kg/m2. He is to start nasogastric feeding.",
      prompt: "What risk must be addressed before feeding starts?",
      keyPoints: ["Very low BMI", "Little or no intake for days", "Alcohol", "High refeeding risk", "Thiamine, electrolytes, slow build-up"],
      model: "He is at high risk of refeeding syndrome. Give thiamine before feeding, check and replace phosphate, potassium and magnesium, start at a low rate and build up slowly with daily monitoring.",
      answerLabel: "Refeeding syndrome",
      rule: "Starved plus alcohol: thiamine first, feed slowly.",
    },
    q3: {
      kind: "management",
      stem: "A 74-year-old woman recovering from pneumonia eats half of each meal. She can swallow safely and her gut works. MUST shows high risk.",
      lead: "What is the most appropriate first step in nutritional support?",
      options: [
        { text: "Food first with fortified meals and oral nutritional supplements, with weight monitoring", why: "Correct. The least invasive route that works comes first." },
        { text: "Parenteral nutrition through a central line", why: "Only when the gut does not work or cannot be accessed.", errorType: "sequencing" },
        { text: "Percutaneous gastrostomy", why: "For long-term tube feeding when oral intake fails; she can eat.", errorType: "sequencing" },
        { text: "Check albumin and treat if low", why: "Albumin reflects illness and inflammation, not nutritional state.", errorType: "mechanism" },
        { text: "Reassure, as her BMI is normal", why: "MUST already shows high risk; BMI alone misses malnutrition.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Oral route first if safe; enteral if oral is inadequate and the gut works; parenteral only if the gut fails.",
      rule: "If the gut works, use it.",
    },
    q4: {
      kind: "investigation",
      stem: "On day two of feeding a malnourished man develops weakness, confusion and an irregular pulse.",
      lead: "Which blood result most likely explains this?",
      options: [
        { text: "Low phosphate", why: "Correct. Hypophosphataemia is the hallmark of refeeding syndrome." },
        { text: "High phosphate", why: "Insulin drives phosphate into cells, lowering serum levels.", errorType: "mechanism" },
        { text: "High potassium", why: "Potassium also shifts into cells and falls.", errorType: "mechanism" },
        { text: "Low albumin", why: "Common but does not explain acute deterioration.", errorType: "discrimination" },
        { text: "High sodium", why: "Refeeding tends to cause sodium and water retention, not hypernatraemia.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Refeeding syndrome: falls in phosphate, potassium and magnesium with fluid retention and thiamine deficiency.",
      rule: "Fed, then floppy and confused: check phosphate.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 66-year-old has lost 8 kg over three months despite a good appetite, with heat intolerance and a tremor.",
      lead: "Which cause of weight loss is most likely?",
      options: [
        { text: "Hyperthyroidism", why: "Correct. Weight loss with increased appetite, heat intolerance and tremor." },
        { text: "Depression", why: "Usually reduces appetite.", errorType: "discrimination" },
        { text: "Gastric cancer", why: "Usually reduces appetite, often with early satiety or dyspepsia.", errorType: "discrimination" },
        { text: "Social isolation", why: "Reduces intake; appetite would not be increased.", errorType: "reading" },
        { text: "Coeliac disease", why: "Possible with good appetite, but heat intolerance and tremor point elsewhere.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Weight loss with preserved or increased appetite suggests increased need or loss (hyperthyroidism, uncontrolled diabetes, malabsorption).",
      rule: "Eating more and losing weight: think thyroid, diabetes, malabsorption.",
    },
  },
  levels: {
    "Low intake, malabsorption or increased need": { beginner: "Not enough food in, or too much used" },
    "Fat and muscle broken down for fuel": { beginner: "The body eats its own stores" },
    "Metabolic rate falls; intracellular minerals deplete": { beginner: "The body slows down and runs low on minerals" },
    "Weight loss, muscle wasting, weakness": { beginner: "Thin and weak" },
    "Low BMI and weight loss on MUST screening": { beginner: "Weighing shows the loss" },
    "Infection, pressure ulcers, poor healing, falls": { beginner: "Infections, sores and falls" },
    "Feeding restarts: insulin drives minerals into cells": { beginner: "Food makes cells grab minerals" },
    "Refeeding syndrome: low phosphate, potassium, magnesium": { beginner: "Blood minerals drop dangerously" },
  },
  enquiry: {
    opening: "A low albumin is often written in the notes as 'poor nutrition', yet feeding rarely raises it quickly.",
    questions: [
      {
        question: "Why is serum albumin a poor marker of nutritional state?",
        status: "established",
        answer: {
          beginner: "Albumin falls when someone is ill or inflamed, whether or not they are eating well.",
          student: "Albumin is a negative acute-phase protein: inflammation lowers its synthesis and increases capillary leak. It also falls with liver disease, nephrotic syndrome and fluid overload. Pure starvation, as in anorexia nervosa, can leave it near normal.",
          advanced: "Its long half-life and large extravascular pool make it slow to respond; it predicts outcome as a marker of illness severity rather than of intake.",
        },
        discriminate: "Measuring CRP alongside albumin, and comparing with weight trend and intake, separates inflammation from undernutrition.",
        limits: "No single blood test diagnoses malnutrition; validated tools rely on weight, BMI, intake and muscle function.",
        claims: ["GM-MAL-010"],
      },
    ],
  },
  sources: [S.cg32, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-MAL-001", text: "Clinical features of undernutrition: unintentional weight loss, low BMI, muscle wasting, reduced grip strength, loose clothes and dentures, fatigue and apathy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-MAL-010", text: "Starvation physiology (glycogen, lipolysis, ketogenesis, protein sparing), inflammation-driven muscle catabolism, depletion of intracellular phosphate, potassium, magnesium and thiamine, the insulin-driven shifts of refeeding syndrome and its complications, consequences of undernutrition, and albumin as a negative acute-phase protein. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-MAL-001", text: "NICE CG32 (adults): screen inpatients on admission and weekly, outpatients at first appointment, care home residents on admission and GP patients at registration, using BMI and unintentional weight loss (MUST, for example); malnutrition is BMI below 18.5 kg/m2, unintentional weight loss over 10% in 3 to 6 months, or BMI below 20 with loss over 5%; high refeeding risk is one of BMI below 16, loss over 15% in 3 to 6 months, little or no intake for over 10 days, or low potassium, phosphate or magnesium before feeding, or two of BMI below 18.5, loss over 10%, little intake for over 5 days, or alcohol or drug history (insulin, chemotherapy, antacids, diuretics); for high risk start at no more than 10 kcal/kg/day (5 kcal/kg/day in extreme cases such as BMI below 14 or negligible intake for over 15 days, with cardiac monitoring), reaching full needs by 4 to 7 days; give oral thiamine 200 to 300 mg daily, vitamin B co strong and a multivitamin immediately before and for the first 10 days of feeding; give potassium, phosphate and magnesium supplements unless levels are high; enteral tube feeding if oral intake is inadequate or unsafe and the gut works, gastrostomy if 4 weeks or more is likely; parenteral nutrition if the gut is non-functional, inaccessible or perforated, started at no more than 50% of needs.", source: "nice-cg32", locator: "Recommendations 1.2.1-1.2.6, 1.3.1-1.3.3, 1.4.1-1.4.8 (box 1), 1.7.1-1.7.10, 1.8.1-1.8.4", review: "unreviewed" },
    { id: "GM-MAL-020", text: "Diet, swallowing, mood and social history, blood tests and tests for the cause, food-first measures, social support, and treatment of severe refeeding syndrome. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
