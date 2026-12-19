import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Chronic pancreatitis. Teaching draft, not clinically reviewed.
 * NICE NG104 and CG100 read on 2026-12-16.
 */
export const chronicPancreatitis: TopicPage = {
  slug: "chronic-pancreatitis",
  vignette: {
    text:
      "A 48-year-old man has had bouts of upper abdominal pain going through to his back for 3 years, worse after eating. He has lost 9 kg. His stools are pale, smelly and hard to flush. He drank heavily until a year ago and still smokes. His HbA1c has just come back at 58 mmol/mol.",
    question: "How can one organ explain the pain, the stools and the raised HbA1c?",
    reveal:
      "Chronic pancreatitis: fibrosis destroys the acinar tissue that makes digestive enzymes (steatorrhoea, weight loss) and the islets that make insulin (type 3c diabetes), and inflamed nerves and blocked ducts cause pain. CT is the first-line imaging.",
  },
  summary: {
    beginner:
      "In chronic pancreatitis, long-term inflammation slowly scars the pancreas. It causes ongoing pain, and the scarred pancreas cannot make enough digestive juice or insulin.",
    student:
      "Chronic pancreatitis is progressive inflammation and fibrosis causing permanent loss of exocrine and endocrine function. Alcohol and smoking are the main risks, with genetic, autoimmune (IgG4), metabolic and obstructive causes. It presents with chronic or recurrent upper abdominal pain, steatorrhoea, weight loss and type 3c diabetes. Management includes stopping alcohol and smoking, pancreatic enzyme replacement, dietetic support, diabetes care and specialist pain management.",
    advanced:
      "Pain is multifactorial: ductal hypertension from strictures and stones, perineural inflammation and central sensitisation. This is why duct decompression helps some people and neuropathic pain strategies help others.",
  },
  normal: {
    beginner: "The pancreas makes digestive juices that flow into the gut, and hormones such as insulin that go into the blood.",
    student:
      "Acinar cells secrete digestive enzymes (lipase, amylase, proteases) into ducts that drain to the duodenum; duct cells add bicarbonate. Islets secrete insulin and glucagon into the blood.",
    advanced: "There is large exocrine reserve: steatorrhoea appears only after most lipase output is lost, which is why malabsorption is a late feature.",
  },
  keyPoints: [
    "Think of chronic pancreatitis in chronic or recurrent upper abdominal pain.",
    "Do not assume alcohol is the cause just because the person drinks.",
    "CT is the first-line imaging for chronic alcohol-related pancreatitis.",
    "Pancreatic enzymes for steatorrhoea or poor nutrition, not for pain alone.",
    "HbA1c at least every 6 months and bone density every 2 years.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Alcohol, smoking, genetic or autoimmune injury",
      why: {
        beginner: "Years of alcohol and smoking are the commonest causes, but genes and immune problems can also cause it.",
        student: "Alcohol and smoking are the main risks; NICE lists genetic, autoimmune (especially IgG4), metabolic and structural causes too.",
      },
      claims: ["GI-CP-001"],
    },
    {
      id: "recurrent",
      kind: "process",
      label: "Repeated inflammation",
      from: [{ id: "cause", verb: "triggers episodes of", type: "causes" }],
      why: "Recurrent acute or smouldering inflammation injures acinar tissue.",
      claims: ["GI-CP-010"],
    },
    {
      id: "fibrosis",
      kind: "process",
      label: "Fibrosis, calcification and duct strictures",
      from: [{ id: "recurrent", verb: "activates stellate cells", type: "causes" }],
      predict: "If scar tissue replaces enzyme-making cells, what happens to fat digestion, and why might it take years to show?",
      why: {
        beginner: "The pancreas scars, forms chalky deposits and its ducts narrow.",
        student: "Pancreatic stellate cells lay down fibrous tissue; protein plugs calcify into stones; ducts become strictured and dilated.",
      },
      claims: ["GI-CP-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Chronic upper abdominal pain radiating to the back",
      from: [{ id: "fibrosis", verb: "raises duct pressure and inflames nerves", type: "causes" }],
      why: "Ductal hypertension and perineural inflammation cause pain, often worse after eating.",
      claims: ["GI-CP-002", "GI-CP-010"],
    },
    {
      id: "exocrine",
      kind: "process",
      label: "Exocrine insufficiency",
      from: [{ id: "fibrosis", verb: "destroys acinar cells", type: "causes" }],
      why: "Too little lipase and protease reach the gut.",
      claims: ["GI-CP-010"],
    },
    {
      id: "steatorrhoea",
      kind: "symptom",
      label: "Steatorrhoea and weight loss",
      from: [{ id: "exocrine", verb: "leaves fat undigested", type: "causes" }],
      why: {
        beginner: "Fat passes through undigested, making pale, oily stools, and weight falls.",
        student: "Undigested fat causes pale, bulky, foul-smelling stools; fat-soluble vitamins are poorly absorbed. NICE notes everyone with chronic pancreatitis is at high risk of malabsorption and malnutrition.",
      },
      claims: ["GI-CP-003"],
    },
    {
      id: "diabetes",
      kind: "complication",
      label: "Type 3c diabetes",
      from: [{ id: "fibrosis", verb: "destroys islets", type: "causes" }],
      why: "Islet loss reduces both insulin and glucagon, so blood glucose can swing. NICE suggests assessing every 6 months for benefit of insulin.",
      claims: ["GI-CP-005"],
    },
    {
      id: "bone",
      kind: "complication",
      label: "Low bone density",
      from: [{ id: "steatorrhoea", verb: "reduces vitamin D absorption", type: "risk" }],
      why: "Fat malabsorption reduces vitamin D. NICE asks for bone density assessment every 2 years.",
      claims: ["GI-CP-005"],
    },
    {
      id: "pseudocyst",
      kind: "complication",
      label: "Pseudocysts and duct obstruction",
      from: [{ id: "fibrosis", verb: "disrupts ducts", type: "risk" }],
      why: "Duct disruption lets pancreatic fluid collect; stones and strictures obstruct the main duct.",
      claims: ["GI-CP-004"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Alcohol", "Smoking", "Genetic", "Autoimmune (IgG4)", "Metabolic", "Obstruction"] },
    { label: "Features", items: ["Chronic pain to the back", "Steatorrhoea", "Weight loss", "Type 3c diabetes"] },
    { label: "Tests", items: ["CT (calcification)", "Faecal elastase", "HbA1c", "MRCP or EUS"] },
    { label: "Management", items: ["Stop alcohol and smoking", "Enzyme replacement", "Dietitian", "Specialist pain team", "Surgery for duct obstruction"] },
    { label: "Complications", items: ["Pseudocyst", "Diabetes", "Osteoporosis", "Pancreatic cancer risk"] },
  ],
  presentation: {
    symptoms: [
      { text: "Chronic or recurrent upper abdominal pain radiating to the back", node: "pain", presents: ["abdominal-pain"], claims: ["GI-CP-002"] },
      { text: "Pale, bulky, oily stools", node: "steatorrhoea", presents: ["diarrhoea", "stool-colour-change"] },
      { text: "Weight loss", node: "steatorrhoea", presents: ["weight-loss"] },
      { text: "Thirst and passing more urine", node: "diabetes" },
    ],
    signs: [
      { text: "Thin, malnourished", node: "steatorrhoea" },
      { text: "Epigastric tenderness", node: "pain" },
    ],
    labs: [
      { text: "Raised HbA1c or glucose", node: "diabetes", claims: ["GI-CP-005"] },
      { text: "Low faecal elastase", node: "exocrine" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "CT abdomen",
        shows: {
          beginner: "A scan shows chalky deposits, scarring and wide ducts.",
          student: "First-line imaging for suspected chronic alcohol-related pancreatitis: calcification, atrophy and duct dilatation.",
        },
        node: "fibrosis",
        claims: ["GI-CP-002"],
      },
      { test: "HbA1c", shows: "Detects type 3c diabetes; repeat at least every 6 months.", node: "diabetes", claims: ["GI-CP-005"] },
    ],
    confirmatory: [
      { test: "Tests of exocrine function, such as faecal elastase", shows: "Low levels support exocrine insufficiency. NICE asks for structure and function tests combined with symptoms.", node: "exocrine", claims: ["GI-CP-002"] },
    ],
    definitive: [
      { test: "MRCP or endoscopic ultrasound", shows: "Detail of ducts, strictures and pseudocysts when CT is not conclusive.", node: "pseudocyst" },
      { test: "Bone mineral density every 2 years", shows: "Screens for osteoporosis.", node: "bone", claims: ["GI-CP-005"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stop drinking alcohol (alcohol-related); explain alcohol may worsen other types", claims: ["GI-CP-001"] },
      { action: "Advise stopping smoking", claims: ["GI-CP-001"] },
    ],
    firstLine: [
      { action: "Pancreatic enzyme replacement for steatorrhoea or poor nutritional status; not for pain alone", claims: ["GI-CP-003"] },
      { action: "Dietitian assessment; specialist dietetic advice per agreed protocols", claims: ["GI-CP-003"] },
      { action: "Multidisciplinary pain management; follow neuropathic pain guidance where relevant", claims: ["GI-CP-004"] },
    ],
    definitive: [
      { action: "Painful chronic pancreatitis with main duct obstruction: consider surgery first line", claims: ["GI-CP-004"] },
      { action: "Dominant duct stone when surgery is unsuitable: consider extracorporeal shockwave lithotripsy", claims: ["GI-CP-004"] },
      { action: "Symptomatic pseudocysts: EUS-guided or transpapillary drainage", claims: ["GI-CP-004"] },
    ],
    escalation: [
      { action: "Refer pain from chronic alcohol-related pancreatitis to a specialist centre", claims: ["GI-CP-004"] },
      { action: "Type 3c diabetes: review every 6 months for insulin; follow diabetes guidance", claims: ["GI-CP-005"] },
    ],
  },
  reasoning: [
    { answer: "Acinar cells make digestive enzymes, islets make insulin, and ducts carry enzymes to the duodenum." },
    { answer: "Repeated inflammation causes fibrosis, calcification and duct strictures." },
    { answer: "Pain from duct pressure and nerves; steatorrhoea and weight loss from enzyme loss; diabetes from islet loss." },
    { answer: "Chronic pain to the back, steatorrhoea, diabetes, calcification on CT." },
    { answer: "Pancreatic cancer, peptic ulcer, coeliac disease, biliary disease." },
    { answer: "Weight loss with new diabetes in an older person should raise concern for pancreatic cancer." },
    { answer: "Stop alcohol and smoking, enzymes with meals, dietitian, diabetes care, pain team." },
    { answer: "Enzymes do not treat pain alone; do not assume alcohol is the cause." },
  ],
  twist: {
    change: "Same story, but a 67-year-old woman who has never drunk heavily, with new diabetes and weight loss over 3 months.",
    consequence: "At 60 and over with weight loss and new-onset diabetes, NICE suggests considering an urgent direct access CT to assess for pancreatic cancer.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why steatorrhoea appears late in chronic pancreatitis.",
      prompt: "Think about reserve.",
      keyPoints: ["The pancreas makes far more lipase than needed", "Fibrosis destroys acinar tissue gradually", "Fat digestion fails only after most lipase output is lost", "Then unabsorbed fat appears in stools"],
      model: "The pancreas has a large reserve of lipase. Fibrosis slowly destroys acinar cells, but fat digestion stays adequate until most enzyme output is gone. Only then does undigested fat reach the colon and cause steatorrhoea.",
      rule: "Big reserve, late signs.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with chronic pancreatitis has wildly swinging blood glucose with hypoglycaemic episodes on small doses of insulin.",
      prompt: "Why is his diabetes so unstable?",
      keyPoints: ["Type 3c diabetes", "Loss of islets reduces insulin and glucagon", "Less glucagon means poor defence against hypoglycaemia", "Malabsorption makes intake unpredictable"],
      model: "Type 3c diabetes: islet destruction removes glucagon as well as insulin, so he cannot defend against low glucose, and malabsorption makes nutrient absorption unpredictable.",
      answerLabel: "Type 3c (pancreatogenic) diabetes",
      rule: "No islets means no insulin and no glucagon.",
    },
    q3: {
      kind: "investigation",
      stem: "A man with a history of heavy drinking has recurrent upper abdominal pain and steatorrhoea.",
      lead: "What is the first-line imaging?",
      options: [
        { text: "CT abdomen", why: "Correct. NICE recommends CT first line for chronic alcohol-related pancreatitis." },
        { text: "Plain abdominal X-ray", why: "Can show calcification but is not recommended first line.", errorType: "knowledge" },
        { text: "Ultrasound only", why: "Often limited by bowel gas for the pancreas.", errorType: "knowledge" },
        { text: "ERCP", why: "Invasive and not diagnostic first line.", errorType: "sequencing" },
        { text: "Serum amylase", why: "Often normal in chronic pancreatitis.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "CG100 1.4.1.2: use CT as first-line imaging.",
      rule: "Chronic pancreatitis: CT, not amylase.",
    },
    q4: {
      kind: "management",
      stem: "A woman with chronic pancreatitis has pain but normal stools and stable weight.",
      lead: "Should she start pancreatic enzyme supplements?",
      options: [
        { text: "No: enzymes are not prescribed when pain is the only symptom", why: "Correct. CG100 1.4.5.2." },
        { text: "Yes: enzymes treat the pain", why: "NICE advises against enzymes for pain alone.", errorType: "knowledge" },
        { text: "Yes, at the highest dose", why: "No indication.", errorType: "threshold" },
        { text: "Yes, for bone protection", why: "Not the indication.", errorType: "mechanism" },
        { text: "Only if amylase is raised", why: "Amylase does not guide enzyme replacement.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Offer enzymes for steatorrhoea or poor nutrition due to exocrine insufficiency.",
      rule: "Enzymes for malabsorption, not pain.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with chronic pancreatitis has rising IgG4, a diffusely swollen pancreas and a stricture of the bile duct.",
      lead: "Which cause should be considered?",
      options: [
        { text: "Autoimmune (IgG4-related) pancreatitis", why: "Correct. NICE lists IgG4 disease as a cause." },
        { text: "Alcohol-related pancreatitis", why: "Does not explain IgG4 and a diffusely swollen gland.", errorType: "discrimination" },
        { text: "Gallstone pancreatitis", why: "An acute cause.", errorType: "discrimination" },
        { text: "Hereditary pancreatitis", why: "Possible but the IgG4 points elsewhere.", errorType: "discrimination" },
        { text: "Pancreas divisum", why: "An anatomical variant, not an IgG4 process.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Autoimmune pancreatitis can mimic cancer; it often responds to corticosteroids (textbook point, not checked here).",
      rule: "Look for the cause before blaming alcohol.",
    },
  },
  levels: {
    "Alcohol, smoking, genetic or autoimmune injury": { beginner: "Alcohol, smoking, genes or the immune system" },
    "Repeated inflammation": { beginner: "Inflammation again and again" },
    "Fibrosis, calcification and duct strictures": { beginner: "Scarring, chalky stones and narrowed ducts" },
    "Chronic upper abdominal pain radiating to the back": { beginner: "Long-lasting pain going through to the back" },
    "Exocrine insufficiency": { beginner: "Too little digestive juice" },
    "Steatorrhoea and weight loss": { beginner: "Oily poo and weight loss" },
    "Type 3c diabetes": { beginner: "Diabetes from pancreas damage" },
    "Low bone density": { beginner: "Weaker bones" },
    "Pseudocysts and duct obstruction": { beginner: "Fluid pockets and blocked ducts" },
  },
  enquiry: {
    opening: "Pain in chronic pancreatitis does not always match what scans show. That gap is where research is.",
    questions: [
      {
        question: "Why do some people have severe pain with mild changes on scans, and others the reverse?",
        status: "emerging",
        answer: {
          beginner: "Pain also comes from the nerves and the brain, not just the scarred pancreas.",
          student: "Pain arises from duct pressure, inflamed nerves and changes in how the spinal cord and brain process pain.",
          advanced: "Central sensitisation is supported by quantitative sensory testing studies; it may explain why surgery or duct drainage helps some people but not others.",
        },
      },
    ],
  },
  sources: [S.ng104, S.cg100, S.textbook],
  claims: [
    { id: "GI-CP-001", text: "Do not assume chronic pancreatitis is alcohol-related; other causes include genetic, autoimmune (IgG4), metabolic, structural; advise stopping alcohol and smoking.", source: "nice-ng104", locator: "Recommendations 1.1.8, 1.1.9, 1.1.11 and 1.3.2", review: "unreviewed" },
    { id: "GI-CP-002", text: "Think about chronic pancreatitis in chronic or recurrent upper abdominal pain; diagnose with symptoms, imaging of structure and function tests; CT is first-line imaging for chronic alcohol-related pancreatitis.", source: "nice-ng104", locator: "NG104 1.3.1; CG100 1.4.1.1 and 1.4.1.2", review: "unreviewed" },
    { id: "GI-CP-003", text: "High risk of malabsorption and malnutrition; consider dietitian; enzymes for steatorrhoea or poor nutrition, not for pain alone.", source: "nice-ng104", locator: "NG104 1.3.3 to 1.3.5; CG100 1.4.5.1 and 1.4.5.2", review: "unreviewed" },
    { id: "GI-CP-004", text: "Consider surgery first line for painful main duct obstruction; ESWL for dominant stone if surgery unsuitable; EUS or transpapillary drainage of symptomatic pseudocysts; neuropathic pain guidance; refer alcohol-related pain to specialist centre.", source: "nice-ng104", locator: "NG104 1.3.8 to 1.3.13; CG100 1.4.2.1", review: "unreviewed" },
    { id: "GI-CP-005", text: "HbA1c at least every 6 months and bone density every 2 years; assess type 3c diabetes every 6 months for insulin.", source: "nice-ng104", locator: "Recommendations 1.1.7 and 1.3.15", review: "unreviewed" },
    { id: "GI-CP-010", text: "Mechanism: stellate cells, fibrosis, calcification, ductal hypertension, perineural inflammation, central sensitisation, exocrine reserve, islet loss.", source: "physiology-text", review: "unreviewed" },
  ],
};
