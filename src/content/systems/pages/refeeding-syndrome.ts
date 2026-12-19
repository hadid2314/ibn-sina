import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Refeeding syndrome. Teaching draft, not clinically reviewed.
 * Written from general UK teaching. Risk criteria, investigation and management points have not yet been
 * checked against NICE or other UK guidance and are flagged as such.
 */
export const refeedingSyndrome: TopicPage = {
  slug: "refeeding-syndrome",
  vignette: {
    text:
      "A 58-year-old man who drinks heavily and lives alone is admitted after a fall. He has eaten almost nothing for two weeks and his body mass index is 16 kg/m2. His admission blood tests are close to normal. Nasogastric feeding is started at the full calculated rate. On the third day he is breathless and confused, his ankles are swollen and his pulse is irregular. His phosphate, which was normal on admission, is now very low, as are his potassium and magnesium.",
    question: "His blood tests were normal before he was fed. Where have the phosphate and potassium gone?",
    reveal:
      "Refeeding syndrome. During starvation the body's stores of phosphate, potassium and magnesium run down while blood levels stay normal. Carbohydrate triggers insulin, which drives these ions into cells to build glycogen, protein and ATP, so blood levels collapse. Prevention is to recognise risk, give thiamine before feeding, start feeding at a reduced rate and build up over days, and replace and monitor electrolytes daily.",
  },
  summary: {
    beginner:
      "When someone who has been starving starts eating or is fed again, the body suddenly switches from burning its own stores to using the new food. That switch pulls important salts out of the blood into the cells. Blood levels can fall low enough to affect the heart, lungs and brain. Feeding slowly at first, with vitamins and salt supplements, prevents it.",
    student:
      "Refeeding syndrome is the shift of fluid and electrolytes that follows reintroduction of nutrition (oral, enteral or parenteral) after a period of starvation. Its hallmark is hypophosphataemia, with hypokalaemia, hypomagnesaemia, thiamine deficiency and sodium and water retention. It usually appears within the first few days of feeding. Those at risk have a very low body mass index, substantial recent unintentional weight loss, little or no intake for many days, low electrolytes before feeding, or a history of alcohol misuse, anorexia nervosa or medicines such as insulin, chemotherapy, antacids or diuretics. Prevention: identify risk, give thiamine and other vitamins before and during early feeding, start feeding at a reduced energy rate and increase over several days, replace potassium, phosphate and magnesium alongside feeding, and monitor electrolytes, glucose and fluid balance daily.",
    advanced:
      "Serum concentrations before feeding are poor guides to total body stores because starvation shrinks the intracellular compartment and renal excretion adapts. Phosphate depletion lowers ATP and red cell 2,3-diphosphoglycerate, impairing both contraction and oxygen delivery. Published definitions and risk criteria differ, which makes incidence hard to state and trials hard to compare.",
  },
  normal: {
    beginner: "After a meal insulin tells cells to take in sugar and store energy. Doing so uses phosphate, potassium, magnesium and vitamin B1, which a well-fed body has in plenty.",
    student:
      "Insulin drives glucose, potassium, phosphate and magnesium into cells for glycogen, fat and protein synthesis. Phosphate is needed for ATP and for phosphorylating glucose; thiamine is a cofactor for carbohydrate oxidation. In fasting, insulin is low and the body switches to fat and ketone oxidation.",
    advanced: "Insulin also reduces renal sodium excretion, so carbohydrate after a fast causes sodium and water retention.",
  },
  keyPoints: [
    "Starved patient plus carbohydrate equals insulin surge.",
    "Hypophosphataemia is the hallmark; potassium and magnesium fall too.",
    "Normal blood tests before feeding do not exclude risk.",
    "Give thiamine before feeding starts.",
    "Start low, build up slowly, replace and monitor electrolytes daily.",
  ],
  mechanism: [
    {
      id: "starve",
      kind: "trigger",
      label: "Prolonged poor intake, then feeding restarted",
      why: {
        beginner: "The body has gone many days with little food, and then food, a feed or a sugar drip is started.",
        student: "Anorexia nervosa, alcohol dependence, cancer, malabsorption, prolonged fasting in hospital and frailty. Any route of feeding can trigger it, including intravenous glucose.",
      },
      claims: ["EN-RFS-010"],
    },
    {
      id: "deplete",
      kind: "process",
      label: "Body stores of phosphate, potassium and magnesium are depleted",
      from: [{ id: "starve", verb: "during the fast means", type: "causes" }],
      why: {
        beginner: "The stores inside cells run down, but the small amount in the blood still looks normal.",
        student: "With low insulin the body burns fat and protein; intracellular ions are lost as cell mass shrinks, while serum levels are maintained by movement out of cells and reduced renal excretion. Thiamine stores are exhausted within weeks.",
      },
      claims: ["EN-RFS-010"],
    },
    {
      id: "insulin",
      kind: "process",
      label: "Carbohydrate triggers an insulin surge",
      from: [{ id: "starve", verb: "on refeeding causes", type: "causes" }],
      why: {
        beginner: "Sugar in the feed makes the pancreas release insulin, which switches cells back to storing energy.",
        student: "Glucose becomes the main fuel again; insulin stimulates glycogen, fat and protein synthesis and the sodium-potassium pump.",
      },
      claims: ["EN-RFS-010"],
    },
    {
      id: "shift",
      kind: "process",
      label: "Phosphate, potassium and magnesium move into cells",
      from: [
        { id: "insulin", verb: "drives uptake, so", type: "causes" },
        { id: "deplete", verb: "leaves no reserve when", type: "worsens" },
      ],
      predict: "Cells are about to make ATP and glycogen from glucose. Which ion does every one of those reactions consume, and what will happen to its level in the blood?",
      why: {
        beginner: "Cells grab the salts they need to use the new fuel, taking them out of the blood.",
        student: "Phosphate is consumed in phosphorylating glucose and making ATP; potassium enters with glucose through pump activation; magnesium is a cofactor for both.",
      },
      claims: ["EN-RFS-010"],
    },
    {
      id: "lowlabs",
      kind: "lab",
      label: "Low phosphate, potassium and magnesium",
      from: [{ id: "shift", verb: "is measured within days as", type: "reveals" }],
      why: {
        beginner: "Blood tests show these salts falling, usually in the first few days of feeding.",
        student: "Hypophosphataemia is the most characteristic finding. Glucose may be high, because starved tissues are briefly insulin resistant, or low.",
      },
      claims: ["EN-RFS-010"],
    },
    {
      id: "fluid",
      kind: "sign",
      label: "Oedema and tachycardia",
      from: [{ id: "insulin", verb: "makes the kidney retain sodium and water, causing", type: "causes" }],
      why: {
        beginner: "Insulin makes the kidneys hold salt and water, which a weakened heart struggles to pump.",
        student: "Sodium and water retention expands extracellular volume. The starved heart has reduced muscle mass, so fluid overload and heart failure develop readily.",
      },
      claims: ["EN-RFS-010"],
    },
    {
      id: "thiamine",
      kind: "complication",
      label: "Wernicke's encephalopathy from thiamine deficiency",
      from: [{ id: "insulin", verb: "uses up scarce thiamine, risking", type: "risk" }],
      why: {
        beginner: "Burning sugar needs vitamin B1. If the store is empty, the brain is damaged.",
        student: "Carbohydrate oxidation consumes thiamine. Deficiency causes confusion, ataxia and eye movement abnormalities, and lactic acidosis; giving glucose before thiamine can precipitate it.",
      },
      claims: ["EN-RFS-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Weakness, breathlessness, confusion",
      from: [{ id: "lowlabs", verb: "starves muscle and nerve of ATP, causing", type: "causes" }],
      why: {
        beginner: "Without these salts muscles, including the breathing muscles, become weak, and the brain does not work properly.",
        student: "Low ATP impairs skeletal, respiratory and cardiac muscle; low 2,3-diphosphoglycerate reduces oxygen release to tissues. Paraesthesiae and tetany reflect low magnesium and secondary low calcium.",
      },
      claims: ["EN-RFS-010"],
    },
    {
      id: "arrest",
      kind: "complication",
      label: "Arrhythmia, heart failure, respiratory failure, seizures",
      from: [
        { id: "lowlabs", verb: "when severe causes", type: "risk" },
        { id: "fluid", verb: "adds to", type: "worsens" },
      ],
      why: "Hypokalaemia and hypomagnesaemia prolong repolarisation and cause ventricular arrhythmias; hypophosphataemia causes cardiac and diaphragmatic failure, rhabdomyolysis, haemolysis and seizures. This is how refeeding kills.",
      claims: ["EN-RFS-010"],
    },
  ],
  mindMap: [
    { label: "Who is at risk", items: ["Very low body mass index", "Large recent weight loss", "Little or no intake for many days", "Alcohol dependence", "Anorexia nervosa", "Low electrolytes before feeding", "Cancer and chemotherapy"] },
    { label: "What falls", items: ["Phosphate", "Potassium", "Magnesium", "Thiamine"] },
    { label: "What is retained", items: ["Sodium", "Water"] },
    { label: "Consequences", items: ["Arrhythmia", "Heart failure", "Respiratory muscle weakness", "Seizures", "Wernicke's encephalopathy", "Rhabdomyolysis"] },
    { label: "Prevention", items: ["Identify risk", "Thiamine before feeding", "Reduced initial feed rate", "Electrolyte replacement", "Daily monitoring", "Dietitian involvement"] },
  ],
  presentation: {
    symptoms: [
      { text: "Muscle weakness and fatigue", node: "symptoms", presents: ["neuromuscular-weakness", "fatigue"] },
      { text: "Breathlessness", node: "symptoms", presents: ["breathlessness"] },
      { text: "Confusion or drowsiness", node: "symptoms", presents: ["confusion-acute-and-chronic"] },
      { text: "Palpitations", node: "arrest", presents: ["palpitations"] },
      { text: "Seizures", node: "arrest", presents: ["fits-seizures"] },
    ],
    signs: [
      { text: "Peripheral oedema and a rapid rise in weight", node: "fluid", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Tachycardia or an irregular pulse", node: "fluid" },
      { text: "Ataxia, nystagmus or ophthalmoplegia", node: "thiamine", presents: ["unsteadiness"] },
      { text: "Signs of malnutrition: muscle wasting, very low body mass index", node: "starve", presents: ["weight-loss"] },
    ],
    labs: [
      { text: "Falling phosphate after feeding starts", node: "lowlabs", presents: ["electrolyte-abnormalities"] },
      { text: "Low potassium and magnesium", node: "lowlabs" },
      { text: "High or low glucose", node: "lowlabs" },
      { text: "ECG: prolonged QT interval, arrhythmia", node: "arrest" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Risk assessment before any feeding: body mass index, recent weight loss, days of poor intake, alcohol and medicines history",
        shows: {
          beginner: "Who is likely to run into trouble when fed, so that feeding can be started carefully.",
          student: "Commonly taught high-risk markers: body mass index below 16 kg/m2, unintentional weight loss of more than 15% in the last 3 to 6 months, little or no intake for more than 10 days, or low potassium, phosphate or magnesium before feeding. Lesser degrees of several of these together, or alcohol misuse, also confer high risk.",
        },
        node: "starve",
        claims: ["EN-RFS-001", "EN-RFS-020"],
      },
      { test: "Baseline phosphate, potassium, magnesium, calcium, sodium, renal function and glucose", shows: "A starting point. Normal results do not exclude depleted stores.", node: "deplete", claims: ["EN-RFS-001", "EN-RFS-020"] },
    ],
    confirmatory: [
      { test: "Daily phosphate, potassium, magnesium and glucose during the first days of feeding", shows: "A fall after feeding begins, particularly in phosphate, confirms the syndrome and guides replacement.", node: "lowlabs", claims: ["EN-RFS-001", "EN-RFS-020"] },
    ],
    definitive: [
      { test: "ECG, with continuous cardiac monitoring in those at highest risk or with marked electrolyte disturbance", shows: "QT prolongation and arrhythmia.", node: "arrest", claims: ["EN-RFS-001", "EN-RFS-020"] },
      { test: "Daily fluid balance, weight and clinical examination", shows: "Early fluid overload and heart failure.", node: "fluid", claims: ["EN-RFS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Established syndrome with arrhythmia, heart failure, respiratory weakness or seizures: ABCDE assessment, cardiac monitoring, senior and critical care review, intravenous electrolyte replacement by local protocol", claims: ["EN-RFS-020"] },
      { action: "Reduce the feed rate rather than stopping nutrition altogether, and take dietitian or nutrition team advice", claims: ["EN-RFS-001", "EN-RFS-020"] },
    ],
    firstLine: [
      { action: "Give oral thiamine 200 to 300 mg daily, vitamin B co strong and a multivitamin immediately before feeding and for the first 10 days; use intravenous B vitamins if necessary", claims: ["EN-RFS-001"] },
      { action: "Start nutrition at a reduced energy rate and increase gradually over several days", detail: "NICE suggests a maximum of 10 kcal/kg/day for high-risk patients (5 kcal/kg/day in extreme cases, such as BMI below 14 kg/m2 or negligible intake for more than 15 days), reaching full needs by 4 to 7 days.", claims: ["EN-RFS-001"] },
    ],
    definitive: [
      { action: "Replace potassium, phosphate and magnesium (oral, enteral or intravenous) alongside feeding; low levels before feeding do not need to be fully corrected first", claims: ["EN-RFS-001"] },
      { action: "Restore fluid carefully, avoiding sodium and fluid overload; monitor glucose", claims: ["EN-RFS-001", "EN-RFS-020"] },
    ],
    escalation: [
      { action: "Involve the nutrition support team; in anorexia nervosa follow specialist medical and psychiatric pathways for refeeding", claims: ["EN-RFS-020"] },
      { action: "Avoid intravenous glucose without thiamine in any malnourished or alcohol-dependent patient", claims: ["EN-RFS-020"] },
    ],
  },
  reasoning: [
    { answer: "Insulin after a meal drives glucose, phosphate, potassium and magnesium into cells for energy storage, using thiamine." },
    { answer: "After starvation the stores are empty, so the insulin surge of refeeding strips these ions from the blood." },
    { answer: "Low phosphate, potassium and magnesium, thiamine deficiency and fluid retention, leading to cardiac, respiratory and neurological failure." },
    { answer: "Weakness, breathlessness, oedema, confusion or arrhythmia within days of starting to feed a malnourished person." },
    { answer: "Sepsis, heart failure from another cause, alcohol withdrawal, hepatic encephalopathy, and other causes of low phosphate such as treated diabetic ketoacidosis." },
    { answer: "Arrhythmia, respiratory muscle weakness, seizures and reduced consciousness are emergencies." },
    { answer: "Anticipate it: thiamine first, feed slowly, replace electrolytes alongside, and check bloods and fluid balance daily." },
    { answer: "The degree of risk sets the starting feed rate and the intensity of monitoring; falling electrolytes mean slowing the feed and replacing harder." },
  ],
  twist: {
    change: "The same man is not given a feed at all, only a litre of intravenous 5% glucose overnight because he is 'nil by mouth'. In the morning he is confused, unsteady and his eyes do not move fully to either side.",
    consequence: "Glucose alone is enough to drive the insulin response and consume the last of his thiamine. This is Wernicke's encephalopathy: give intravenous high-potency B vitamins immediately. Thiamine should have been given before the glucose.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why serum phosphate falls when a starved patient is fed, even though it was normal beforehand.",
      prompt: "Think about total body stores, insulin and what cells do with phosphate.",
      keyPoints: ["Starvation depletes intracellular phosphate with normal serum levels", "Carbohydrate causes an insulin surge", "Insulin drives glucose and phosphate into cells", "Phosphate is consumed making ATP and phosphorylated intermediates"],
      model: "During starvation intracellular phosphate is lost while the serum level is maintained, so stores are low but the blood test looks normal. Feeding carbohydrate releases insulin, which moves glucose and phosphate into cells, where phosphate is used to phosphorylate glucose and to make ATP. With no reserve to draw on, the serum phosphate falls sharply.",
      rule: "Normal blood level, empty stores.",
    },
    q2: {
      kind: "recognition",
      stem: "A 19-year-old woman with anorexia nervosa and a body mass index of 13 kg/m2 is admitted and started on a meal plan. On day four she has ankle oedema, a pulse of 112 beats per minute and feels too weak to sit up. Her phosphate has fallen to well below the reference range.",
      prompt: "What is happening and what should be done?",
      keyPoints: ["Severe malnutrition then feeding", "Onset within days", "Hypophosphataemia with oedema and weakness", "Slow the feed, replace electrolytes, monitor the heart"],
      model: "Refeeding syndrome. Reduce the rate of feeding, replace phosphate, potassium and magnesium, make sure thiamine is being given, monitor the ECG and fluid balance, and involve senior and specialist nutrition support.",
      answerLabel: "Refeeding syndrome",
      rule: "Unwell within days of feeding: check the phosphate.",
    },
    q3: {
      kind: "management",
      stem: "A 64-year-old man with alcohol dependence has eaten very little for three weeks. Nasogastric feeding is planned. His electrolytes are at the lower end of normal.",
      lead: "What should be given before feeding starts?",
      options: [
        { text: "Thiamine with other B vitamins", why: "Correct. Carbohydrate metabolism consumes thiamine; replacing it first protects against Wernicke's encephalopathy." },
        { text: "A bolus of intravenous 10% glucose", why: "Glucose without thiamine can precipitate Wernicke's encephalopathy and the electrolyte shift.", errorType: "sequencing" },
        { text: "Insulin infusion", why: "Insulin is the driver of the electrolyte shift and would worsen it.", errorType: "mechanism" },
        { text: "Furosemide", why: "He is not yet overloaded and a loop diuretic worsens potassium and magnesium loss.", errorType: "application" },
        { text: "Nothing: normal electrolytes mean the risk is low", why: "Serum levels do not reflect total body stores.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Before and during the first days of feeding give thiamine and other vitamins, then start feeding at a reduced rate with electrolyte replacement and daily monitoring.",
      rule: "Thiamine before carbohydrate.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A malnourished woman is on the second day of parenteral nutrition.",
      lead: "Which blood result is the most characteristic early marker of refeeding syndrome?",
      options: [
        { text: "Falling phosphate", why: "Correct. Hypophosphataemia is the hallmark and usually appears within the first few days." },
        { text: "Rising urea", why: "Reflects protein load or dehydration, not the refeeding shift.", errorType: "knowledge" },
        { text: "Falling sodium", why: "Sodium is retained in refeeding; hyponatraemia is not the characteristic change.", errorType: "mechanism" },
        { text: "Rising potassium", why: "Potassium falls as it moves into cells.", errorType: "mechanism" },
        { text: "Low albumin", why: "A marker of illness and inflammation that does not change over days with feeding.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Phosphate, potassium and magnesium should be measured daily at the start of feeding in those at risk; phosphate is the most telling.",
      rule: "Watch the phosphate.",
    },
    q5: {
      kind: "management",
      stem: "A man at high risk of refeeding syndrome has a potassium and phosphate slightly below the reference range before feeding. The team asks whether to delay nutrition until the results are normal.",
      lead: "Which is the most appropriate plan?",
      options: [
        { text: "Start feeding at a reduced rate and replace electrolytes at the same time, with daily monitoring", why: "Correct. Replacement and cautious feeding proceed together; delay prolongs starvation." },
        { text: "Withhold all nutrition until every electrolyte is normal", why: "Stores cannot be fully repleted without feeding, and delay worsens malnutrition.", errorType: "sequencing" },
        { text: "Start at full calculated requirements to correct malnutrition quickly", why: "A full feed provokes the largest insulin response and the greatest shift.", errorType: "application" },
        { text: "Give intravenous glucose alone for 48 hours", why: "Provides the carbohydrate trigger without protein, electrolytes or vitamins.", errorType: "mechanism" },
        { text: "Feed at full rate and check bloods weekly", why: "The fall happens within days; weekly checks would miss it.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Standard UK teaching is that correcting low electrolytes before feeding is unnecessary: start low, build slowly, replace alongside and monitor daily.",
      rule: "Feed low and slow, replace as you go.",
    },
  },
  levels: {
    "Prolonged poor intake, then feeding restarted": { beginner: "Starved, then fed again" },
    "Body stores of phosphate, potassium and magnesium are depleted": { beginner: "The body's salt stores are empty" },
    "Carbohydrate triggers an insulin surge": { beginner: "Sugar brings a rush of insulin" },
    "Phosphate, potassium and magnesium move into cells": { beginner: "Cells pull salts out of the blood" },
    "Low phosphate, potassium and magnesium": { beginner: "Blood salts fall" },
    "Oedema and tachycardia": { beginner: "Swelling and a fast pulse" },
    "Wernicke's encephalopathy from thiamine deficiency": { beginner: "Vitamin B1 runs out and harms the brain" },
    "Weakness, breathlessness, confusion": { beginner: "Weak, short of breath, muddled" },
    "Arrhythmia, heart failure, respiratory failure, seizures": { beginner: "Heart, breathing and brain can fail" },
  },
  enquiry: {
    opening: "Everyone agrees that feeding a starved person too fast is dangerous. How slow is slow enough is less certain.",
    questions: [
      {
        question: "Does very cautious refeeding protect patients, or does it simply prolong their malnutrition?",
        status: "debated",
        answer: {
          beginner: "Feeding too quickly can cause the dangerous drop in blood salts. But feeding very slowly keeps a starving person starved for longer. The right balance is not settled and may differ between patients.",
          student: "Traditional practice starts at a low energy intake and builds over days. In adolescents and young adults with anorexia nervosa treated in monitored units, higher starting intakes with close electrolyte replacement have been reported to restore weight faster without a clear rise in harm, while in critically ill adults who develop low phosphate, restricting energy for a period appears beneficial. The groups differ, so findings do not transfer directly.",
          advanced: "Risk depends on carbohydrate load, not only total energy, and on monitoring intensity. Existing risk criteria are based largely on consensus, predict hypophosphataemia imperfectly, and the syndrome lacks a single agreed definition, so studies count different outcomes.",
        },
        discriminate: "In a defined high-risk group with daily electrolyte replacement, does a higher starting energy intake change rates of clinically significant complications, not just blood results?",
        limits: "Most studies are small, observational and from specialist units, and they use different definitions.",
        claims: ["EN-RFS-010"],
      },
    ],
  },
  sources: [S.cg32, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-RFS-010", text: "Metabolic adaptation to starvation and depletion of intracellular phosphate, potassium, magnesium and thiamine with preserved serum levels; the insulin response to carbohydrate and resulting intracellular shifts; sodium and water retention; consequences of hypophosphataemia, hypokalaemia and hypomagnesaemia for muscle, heart, red cells and brain; Wernicke's encephalopathy; uncertainty about optimal refeeding rates. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-RFS-001", text: "NICE CG32 (adults): screen inpatients on admission and weekly, outpatients at first appointment, care home residents on admission and GP patients at registration, using BMI and unintentional weight loss (MUST, for example); malnutrition is BMI below 18.5 kg/m2, unintentional weight loss over 10% in 3 to 6 months, or BMI below 20 with loss over 5%; high refeeding risk is one of BMI below 16, loss over 15% in 3 to 6 months, little or no intake for over 10 days, or low potassium, phosphate or magnesium before feeding, or two of BMI below 18.5, loss over 10%, little intake for over 5 days, or alcohol or drug history (insulin, chemotherapy, antacids, diuretics); for high risk start at no more than 10 kcal/kg/day (5 kcal/kg/day in extreme cases such as BMI below 14 or negligible intake for over 15 days, with cardiac monitoring), reaching full needs by 4 to 7 days; give oral thiamine 200 to 300 mg daily, vitamin B co strong and a multivitamin immediately before and for the first 10 days of feeding; give potassium, phosphate and magnesium supplements unless levels are high; enteral tube feeding if oral intake is inadequate or unsafe and the gut works, gastrostomy if 4 weeks or more is likely; parenteral nutrition if the gut is non-functional, inaccessible or perforated, started at no more than 50% of needs.", source: "nice-cg32", locator: "Recommendations 1.2.1-1.2.6, 1.3.1-1.3.3, 1.4.1-1.4.8 (box 1), 1.7.1-1.7.10, 1.8.1-1.8.4", review: "unreviewed" },
    { id: "EN-RFS-020", text: "Daily electrolyte and glucose monitoring schedule, ECG thresholds, management of established refeeding syndrome with arrhythmia or heart failure, sodium and fluid restriction specifics, anorexia nervosa pathways and avoiding glucose without thiamine. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
