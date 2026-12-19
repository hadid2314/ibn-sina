import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Unintentional weight loss. Presentation page.
 * Teaching draft from general UK teaching, not checked against NICE or other UK guidance and not clinically reviewed.
 */
export const weightLoss: TopicPage = {
  slug: "weight-loss",
  vignette: {
    text:
      "A 66-year-old man's daughter brings him in because his clothes are hanging off him. He has lost about 8 kg over four months without trying. He says his appetite is 'not what it was' and he gets full quickly. He feels tired, has occasional night sweats and has smoked for 40 years. He is not depressed, and his bowel habit is unchanged.",
    question: "How do you approach his weight loss, and what are the first tests?",
    reveal:
      "Unintentional weight loss of this size (about a tenth of his body weight) in an older smoker is significant and needs a structured search. Early satiety raises concern for a gastric or other upper abdominal cancer, and smoking adds lung cancer. Start with a full history and examination (including nodes, chest, abdomen and rectal examination), then FBC, U&E, LFTs, calcium, glucose or HbA1c, thyroid function, CRP, coeliac serology, urinalysis and a chest X-ray, with urgent endoscopy or a suspected cancer referral guided by the findings.",
  },
  summary: {
    beginner:
      "Weight falls when the body uses more energy than it gets. That happens if people eat less, cannot absorb their food, burn energy faster because of illness, or lose sugar in the urine. Losing weight without trying can be a sign of cancer, an overactive thyroid, diabetes, infection, bowel disease or depression, so it always needs checking.",
    student:
      "Unintentional weight loss (commonly taken as more than 5% of body weight over 6 to 12 months) arises from reduced intake (depression, dementia, dysphagia, poor dentition, social isolation, eating disorders, anorexia of illness), malabsorption (coeliac disease, inflammatory bowel disease, chronic pancreatitis), increased catabolism (cancer, hyperthyroidism, chronic infection such as tuberculosis or HIV, end-stage heart, lung or kidney disease) or glycosuria (uncontrolled diabetes). Confirm the loss with recorded weights. History and examination direct most of the work-up; baseline tests are FBC, U&E, LFTs, calcium, glucose or HbA1c, TSH, CRP or ESR, coeliac serology, urinalysis and chest X-ray, with targeted imaging or endoscopy. Screen nutritional risk with the Malnutrition Universal Screening Tool (MUST) and watch for refeeding syndrome.",
    advanced:
      "Cancer cachexia is not simple starvation: inflammatory cytokines and tumour factors drive muscle proteolysis and lipolysis that nutrition alone does not reverse. In older adults, a substantial proportion of unexplained weight loss has a non-malignant cause, and in some no cause is found despite investigation; a cause is rarely found by tests when history, examination and baseline results are all normal, which supports watchful follow-up over scanning everything.",
  },
  normal: {
    beginner: "Weight stays steady when the energy you eat matches the energy you use.",
    student:
      "Energy balance: intake, digestion and absorption on one side; basal metabolic rate, physical activity and thermogenesis on the other. Leptin, ghrelin and hypothalamic circuits regulate appetite.",
    advanced: "Illness shifts the set point: cytokines suppress appetite and raise resting energy expenditure at the same time.",
  },
  keyPoints: [
    "Confirm the loss with weights and work out the percentage and time course.",
    "Four mechanisms: less in, less absorbed, more burned, sugar lost in urine.",
    "History and examination guide the tests; baseline bloods and a chest X-ray for most.",
    "Red flags: dysphagia, GI bleeding, night sweats, a mass, lymphadenopathy, new bowel change, age and smoking.",
    "Screen with MUST, involve a dietitian and check refeeding risk before feeding a malnourished patient.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Energy balance: intake and absorption versus expenditure",
      why: {
        beginner: "The body keeps weight steady by matching food in with energy used.",
        student: "Appetite regulation by the hypothalamus; digestion and absorption; basal metabolism and activity.",
      },
      claims: ["GIP-WTLS-010"],
    },
    {
      id: "intake",
      kind: "process",
      label: "Reduced intake",
      from: [{ id: "balance", verb: "tips negative with", type: "causes" }],
      why: {
        beginner: "People eat less because they are low in mood, forget, cannot swallow, have mouth problems or cannot get food.",
        student: "Depression, dementia, dysphagia, dentition, social isolation and poverty, eating disorders, drugs, anorexia from illness.",
      },
      claims: ["GIP-WTLS-010"],
    },
    {
      id: "appetite",
      kind: "symptom",
      label: "Poor appetite, early satiety, low mood or difficulty swallowing",
      from: [{ id: "intake", verb: "is reported as", type: "causes" }],
      why: {
        beginner: "Not feeling hungry, feeling full quickly, feeling low, or food sticking.",
        student: "Early satiety suggests gastric pathology; dysphagia needs urgent endoscopy; screen mood and cognition.",
      },
      claims: ["GIP-WTLS-010"],
    },
    {
      id: "malabsorb",
      kind: "process",
      label: "Food not digested or absorbed",
      from: [{ id: "balance", verb: "tips negative with", type: "causes" }],
      why: {
        beginner: "Food is eaten but passes through without being taken in.",
        student: "Coeliac disease, inflammatory bowel disease, chronic pancreatitis or pancreatic cancer, bacterial overgrowth.",
      },
      claims: ["GIP-WTLS-010"],
    },
    {
      id: "diarrhoea",
      kind: "symptom",
      label: "Diarrhoea, steatorrhoea, bloating",
      from: [{ id: "malabsorb", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Loose, pale or greasy stools and bloating.",
        student: "With anaemia (iron, folate, B12) and low vitamin D; blood and mucus suggest inflammatory bowel disease.",
      },
      claims: ["GIP-WTLS-010"],
    },
    {
      id: "catabolic",
      kind: "process",
      label: "Increased catabolism from cancer, thyroid excess, infection or organ failure",
      from: [{ id: "balance", verb: "tips negative with", type: "causes" }],
      predict: "Why might a patient with cancer keep losing muscle even when given extra calories?",
      why: {
        beginner: "Some illnesses make the body burn energy and break down muscle faster.",
        student: "Malignancy, hyperthyroidism, tuberculosis, HIV, chronic heart failure, COPD, chronic kidney disease, inflammatory disease.",
      },
      claims: ["GIP-WTLS-010"],
    },
    {
      id: "glycosuria",
      kind: "process",
      label: "Glucose lost in the urine",
      from: [{ id: "balance", verb: "tips negative when", type: "causes" }],
      why: {
        beginner: "In uncontrolled diabetes, sugar leaks into the urine and takes energy and water with it.",
        student: "Insulin deficiency causes glycosuria, osmotic diuresis and catabolism; new type 1 diabetes presents with thirst, polyuria and weight loss.",
      },
      claims: ["GIP-WTLS-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Raised glucose or HbA1c, low TSH, raised CRP, anaemia or hypercalcaemia",
      from: [
        { id: "catabolic", verb: "is shown by", type: "reveals" },
        { id: "glycosuria", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests point towards the cause.",
        student: "Baseline bloods detect diabetes, thyrotoxicosis, inflammation, anaemia, liver or kidney disease and hypercalcaemia of malignancy.",
      },
      claims: ["GIP-WTLS-010", "GIP-WTLS-020"],
    },
    {
      id: "frailty",
      kind: "complication",
      label: "Sarcopenia, frailty and refeeding syndrome",
      from: [{ id: "balance", verb: "if sustained, leads to", type: "risk" }],
      why: {
        beginner: "Losing muscle makes people weak and prone to falls; restarting food too quickly in someone starved can upset salts dangerously.",
        student: "Loss of muscle mass, pressure injury, infection and falls. Refeeding shifts phosphate, potassium and magnesium into cells and can precipitate arrhythmia and heart failure.",
      },
      claims: ["GIP-WTLS-010", "GIP-WTLS-020"],
    },
  ],
  mindMap: [
    { label: "Reduced intake", items: ["Depression", "Dementia", "Dysphagia", "Poor dentition", "Social isolation and poverty", "Eating disorders", "Medicines"] },
    { label: "Malabsorption", items: ["Coeliac disease", "Inflammatory bowel disease", "Chronic pancreatitis", "Pancreatic cancer"] },
    { label: "Increased catabolism", items: ["Cancer", "Hyperthyroidism", "Tuberculosis", "HIV", "Heart failure", "COPD", "Chronic kidney disease"] },
    { label: "Loss of calories", items: ["Uncontrolled diabetes", "Chronic vomiting or diarrhoea"] },
    { label: "Red flags", items: ["Dysphagia", "GI bleeding or anaemia", "Night sweats", "Lymphadenopathy", "Abdominal or breast mass", "Haemoptysis", "Smoker over middle age"] },
    { label: "Key tests", items: ["Recorded weights and BMI", "FBC, U&E, LFTs, calcium", "Glucose or HbA1c", "TSH", "CRP or ESR", "Coeliac serology", "Urinalysis", "Chest X-ray", "FIT or HIV test where indicated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Loss of appetite, early satiety", node: "appetite", presents: ["appetite-change"] },
      { text: "Difficulty swallowing", node: "appetite", presents: ["swallowing-problems"] },
      { text: "Low mood, loss of interest, poor memory", node: "intake", presents: ["altered-mood", "memory-loss"] },
      { text: "Diarrhoea or pale, greasy stools", node: "diarrhoea", presents: ["diarrhoea", "stool-colour-change"] },
      { text: "Heat intolerance, palpitations, tremor", node: "catabolic", presents: ["palpitations", "tremor"] },
      { text: "Night sweats, fever, cough or haemoptysis", node: "catabolic", presents: ["night-sweats", "fever", "cough", "haemoptysis"] },
      { text: "Thirst and passing a lot of urine", node: "glycosuria", presents: ["polydipsia-thirst"] },
      { text: "Ask: how much, over what time, intentional or not; diet, alcohol, smoking, travel, HIV risk, mood, money and food access", node: "balance" },
    ],
    signs: [
      { text: "Muscle wasting, loose clothing, low BMI", node: "frailty", presents: ["frailty"] },
      { text: "Lymphadenopathy, hepatomegaly, abdominal or breast mass", node: "catabolic", presents: ["lymphadenopathy", "abdominal-mass", "breast-lump"] },
      { text: "Goitre, tremor, tachycardia", node: "catabolic" },
      { text: "Pallor, mouth ulcers, abnormal rectal examination", node: "malabsorb", presents: ["pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Raised glucose or HbA1c; low TSH; raised CRP; anaemia; hypercalcaemia", node: "labs" },
      { text: "Positive coeliac serology; low ferritin, folate or B12", node: "diarrhoea" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Confirm weight loss (recorded weights, BMI), full history and examination",
        shows: {
          beginner: "Checks that the loss is real and how much, then looks for clues to the cause.",
          student: "Quantifies loss and pace; examination of nodes, breasts, chest, abdomen, thyroid and rectum; mood and cognition screen.",
        },
        node: "balance",
        claims: ["GIP-WTLS-020"],
      },
      { test: "FBC, U&E, LFTs, calcium, glucose or HbA1c, TSH, CRP or ESR, coeliac serology, urinalysis", shows: "Diabetes, thyroid disease, inflammation, anaemia, hypercalcaemia, liver or kidney disease, coeliac disease.", node: "labs", claims: ["GIP-WTLS-020"] },
      { test: "Chest X-ray", shows: "Lung cancer, tuberculosis, lymphadenopathy.", node: "catabolic", claims: ["GIP-WTLS-001", "GIP-WTLS-020"] },
    ],
    confirmatory: [
      { test: "Targeted tests: OGD for dysphagia or upper GI symptoms, faecal immunochemical test (FIT) or colonoscopy for lower GI features, HIV test, PSA after counselling, ultrasound", shows: "The suspected cause guided by symptoms and baseline results.", node: "catabolic", claims: ["GIP-WTLS-001", "GIP-WTLS-020"] },
    ],
    definitive: [
      { test: "CT chest, abdomen and pelvis and biopsy of any lesion", shows: "Occult malignancy and staging when red flags or abnormal results point to cancer.", node: "catabolic", claims: ["GIP-WTLS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for an urgent cause: DKA or hyperglycaemia, hypercalcaemia, dysphagia with inability to swallow, active bleeding, thyroid storm", claims: ["GIP-WTLS-020"] },
      { action: "Screen nutritional risk (MUST) and assess refeeding risk", claims: ["GIP-WTLS-020"] },
    ],
    firstLine: [
      { action: "Treat the cause (for example insulin, antithyroid treatment, gluten-free diet, enzyme replacement, treatment of depression)", claims: ["GIP-WTLS-020"] },
      { action: "Dietitian review; food fortification and oral nutritional supplements; address social, dental and access-to-food problems", claims: ["GIP-WTLS-020"] },
    ],
    definitive: [
      { action: "Cancer: refer on the suspected cancer pathway that matches the symptoms; MDT-led treatment", claims: ["GIP-WTLS-001"] },
      { action: "No cause after appropriate tests: arrange planned follow-up with repeat weights rather than open-ended scanning", claims: ["GIP-WTLS-020"] },
    ],
    escalation: [
      { action: "High refeeding risk: start feeding cautiously, give thiamine and vitamins before feeding, monitor and replace phosphate, potassium and magnesium", claims: ["GIP-WTLS-020"] },
      { action: "Eating disorder with medical instability: urgent specialist and medical assessment", claims: ["GIP-WTLS-020"] },
    ],
  },
  reasoning: [
    { answer: "Weight is stable when intake and absorption match energy expenditure." },
    { answer: "Intake falls, absorption fails, catabolism rises, or calories are lost as glucose in the urine." },
    { answer: "Fat and muscle are broken down, causing weakness, frailty and micronutrient deficiencies." },
    { answer: "Loss on recorded weights with clues in the history: appetite, swallowing, bowels, sweats, thirst, mood." },
    { answer: "Most likely: depression, diabetes, hyperthyroidism, chronic disease, social causes. Do not miss: cancer, tuberculosis, HIV, eating disorders, DKA." },
    { answer: "Dysphagia, GI bleeding, a mass, lymphadenopathy, haemoptysis, night sweats, hypercalcaemia, rapid loss in an older smoker." },
    { answer: "Find and treat the cause, feed safely, and support function while tests proceed." },
    { answer: "Red flags trigger the matching cancer pathway; normal baseline results support watchful follow-up; refeeding risk changes how fast to feed." },
  ],
  twist: {
    change: "Instead, a 19-year-old woman has lost 8 kg, is very thirsty, passes urine often and today is vomiting and breathing deeply.",
    consequence: "Weight loss with thirst and polyuria points to new type 1 diabetes, and vomiting with deep breathing suggests diabetic ketoacidosis: check capillary glucose and ketones and a venous gas now and treat as an emergency.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with uncontrolled type 1 diabetes loses weight despite eating more.",
      prompt: "Follow glucose and insulin.",
      keyPoints: ["Insulin deficiency", "Cells cannot take up glucose", "Glucose exceeds renal threshold", "Glycosuria loses calories and water", "Fat and muscle broken down for fuel"],
      model: "Without insulin, glucose cannot enter muscle and fat cells, so blood glucose rises above the kidney's reabsorptive capacity and is lost in the urine, carrying calories and water. Cells are starved, so fat and protein are broken down, and weight falls even with a large appetite.",
      rule: "Sugar in the urine is energy lost.",
    },
    q2: {
      kind: "recognition",
      stem: "A 64-year-old smoker has lost 9 kg in three months, has a new cough with blood-streaked sputum and a calcium of 3.0 mmol/L.",
      prompt: "What must be suspected and what next?",
      keyPoints: ["Lung cancer", "Hypercalcaemia of malignancy", "Urgent chest X-ray and CT", "Suspected cancer referral", "Treat hypercalcaemia"],
      model: "Lung cancer, with hypercalcaemia (possibly from parathyroid hormone-related peptide or bone metastases). Urgent chest imaging and suspected cancer referral; treat the hypercalcaemia with IV fluids and then a bisphosphonate.",
      answerLabel: "Lung cancer with hypercalcaemia",
      rule: "Weight loss, haemoptysis, high calcium: think lung cancer.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 32-year-old woman has lost 6 kg despite a good appetite. She feels hot, anxious and has a fine tremor. Pulse 112 and irregular.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Hyperthyroidism", why: "Correct. Weight loss with increased appetite, heat intolerance, tremor and atrial fibrillation." },
        { text: "Depression", why: "Usually reduced appetite, not increased.", errorType: "discrimination" },
        { text: "Coeliac disease", why: "Malabsorption with bowel symptoms; does not cause tremor or AF.", errorType: "discrimination" },
        { text: "Anorexia nervosa", why: "Restricted intake, often with bradycardia rather than tachycardia.", errorType: "mechanism" },
        { text: "Lymphoma", why: "Possible with sweats, but the adrenergic features point to thyroid excess.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Increased appetite with weight loss narrows the field to catabolic or calorie-losing causes: hyperthyroidism, diabetes or malabsorption.",
      rule: "Eating more, weighing less: thyroid, diabetes or malabsorption.",
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old has lost 7% of his weight over six months. History and examination show no localising features.",
      lead: "What is the most appropriate first set of investigations?",
      options: [
        { text: "FBC, U&E, LFTs, calcium, HbA1c, TSH, CRP, coeliac serology, urinalysis and chest X-ray", why: "Correct. Baseline tests find most causes and guide targeted tests." },
        { text: "Immediate PET-CT", why: "Not a first-line test; high cost and false positives.", errorType: "sequencing" },
        { text: "Tumour marker panel", why: "Poor sensitivity and specificity as a screen.", errorType: "knowledge" },
        { text: "Reassure and review in a year", why: "Significant unexplained loss needs investigation.", errorType: "threshold" },
        { text: "Bone marrow biopsy", why: "Invasive and not indicated without haematological abnormality.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Baseline bloods and a chest X-ray first; red flags or abnormal results direct further tests.",
      rule: "Baseline first, then target.",
    },
    q5: {
      kind: "management",
      stem: "A 45-year-old with alcohol dependence has eaten almost nothing for two weeks and has a BMI of 15. Feeding is to start.",
      lead: "What is the most important step before feeding?",
      options: [
        { text: "Assess refeeding risk, give thiamine and vitamins, check and replace phosphate, potassium and magnesium, and start feeding cautiously", why: "Correct. High refeeding risk." },
        { text: "Start full calorie requirements at once", why: "Precipitates refeeding syndrome.", errorType: "mechanism" },
        { text: "Give IV glucose before thiamine", why: "Glucose without thiamine can precipitate Wernicke encephalopathy.", errorType: "sequencing" },
        { text: "Delay all feeding until the electrolytes are normal", why: "Prolongs starvation; correct electrolytes while feeding cautiously.", errorType: "application" },
        { text: "Prescribe an appetite stimulant", why: "Does not address the immediate risk.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Insulin release on refeeding drives phosphate, potassium and magnesium into cells; thiamine is needed for carbohydrate metabolism.",
      rule: "Starved: thiamine first, feed slowly, watch phosphate.",
      safetyCritical: true,
    },
  },
  levels: {
    "Energy balance: intake and absorption versus expenditure": { beginner: "Food in versus energy used" },
    "Reduced intake": { beginner: "Eating less" },
    "Poor appetite, early satiety, low mood or difficulty swallowing": { beginner: "Not hungry, full quickly, low or food sticks" },
    "Food not digested or absorbed": { beginner: "Food goes straight through" },
    "Diarrhoea, steatorrhoea, bloating": { beginner: "Loose or greasy stools" },
    "Increased catabolism from cancer, thyroid excess, infection or organ failure": { beginner: "Illness burns energy faster" },
    "Glucose lost in the urine": { beginner: "Sugar lost in the urine" },
    "Raised glucose or HbA1c, low TSH, raised CRP, anaemia or hypercalcaemia": { beginner: "Blood tests point to a cause" },
    "Sarcopenia, frailty and refeeding syndrome": { beginner: "Weakness, falls and refeeding risk" },
  },
  enquiry: {
    opening: "Giving more calories reverses starvation, but often fails to rebuild muscle in cancer cachexia.",
    questions: [
      {
        question: "Why does cancer cachexia resist nutritional treatment that reverses simple starvation?",
        status: "emerging",
        answer: {
          beginner: "Some cancers send signals that make the body break down muscle on purpose, so extra food alone cannot stop it.",
          student: "Inflammatory cytokines and tumour-derived factors activate muscle protein breakdown and fat loss and suppress appetite, so the problem is not only too little intake.",
          advanced: "Pathways under study include ubiquitin-proteasome activation and altered energy metabolism in fat and muscle; treatments combining nutrition, exercise and drugs targeting these pathways are being tested, with no settled answer.",
        },
        discriminate: "Comparing muscle protein turnover in matched starved and cachectic patients given the same nutrition would separate reduced intake from active catabolism.",
        limits: "Cachexia definitions vary and patients differ widely by tumour type and stage.",
        claims: ["GIP-WTLS-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-WTLS-010", text: "Energy balance and appetite regulation, mechanisms of weight loss (reduced intake, malabsorption, catabolism, glycosuria), definition of significant unintentional weight loss, cancer cachexia biology, hypercalcaemia of malignancy, sarcopenia, refeeding syndrome physiology, and the yield of investigation in unexplained weight loss. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-WTLS-001", text: "NICE NG12 (updated 2026, read 2026-12-19): at 60 and over with unexplained weight loss of more than 5% within 6 months, assess for other symptoms and signs pointing to a cancer site and offer urgent investigation, a suspected cancer pathway referral or a non-specific symptoms pathway referral. FIT guides colorectal referral at 40 and over with unexplained weight loss and abdominal pain, and at 50 and over with unexplained weight loss; an urgent chest X-ray is offered at 40 and over with weight loss plus another unexplained chest symptom, or alone if they have ever smoked.", source: "nice-ng12", locator: "Recommendations 1.13.2, 1.3.1, 1.1.2", review: "unreviewed" },
    { id: "GIP-WTLS-020", text: "Confirm loss with weights; history and examination; baseline FBC, U&E, LFTs, calcium, glucose or HbA1c, TSH, CRP or ESR, coeliac serology, urinalysis and chest X-ray; targeted endoscopy, FIT, HIV test, PSA and imaging; CT and biopsy for suspected cancer; MUST screening, dietitian and supplements; treat the cause; suspected cancer pathways; follow-up when no cause is found; refeeding precautions with thiamine and electrolyte replacement. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
