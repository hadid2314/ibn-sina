import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Malabsorption. Teaching draft, not clinically reviewed.
 * NICE NG20 (read 2026-12-15), NG104 and CG100 (read 2026-12-16).
 * General physiology and other causes rest on textbook teaching (check pending).
 */
export const malabsorption: TopicPage = {
  slug: "malabsorption",
  vignette: {
    text:
      "A 41-year-old woman has lost 6 kg over 4 months despite eating well. Her stools are pale, bulky and float, and she bruises easily. Bloods show iron-deficiency anaemia, low folate, low vitamin D and a prolonged prothrombin time.",
    question: "She eats enough. Why is her body starving, and why does she bruise?",
    reveal:
      "Malabsorption: food is eaten but not taken up. Fat that is not absorbed carries fat-soluble vitamins (A, D, E, K) out in the stool; low vitamin K means fewer clotting factors, so she bruises. Iron and folate are absorbed in the proximal small bowel, which points towards coeliac disease. Test IgA tTG with total IgA while she is still eating gluten.",
  },
  summary: {
    beginner:
      "Malabsorption means the gut cannot take in nutrients properly from food. It causes weight loss, diarrhoea or greasy stools, and shortages of vitamins and minerals.",
    student:
      "Malabsorption can be luminal (poor digestion: pancreatic exocrine insufficiency, bile salt deficiency, bacterial overgrowth), mucosal (coeliac disease, Crohn disease, infections such as giardiasis) or post-mucosal (lymphatic obstruction). Features: weight loss, diarrhoea or steatorrhoea, bloating, and deficiency states (iron, folate, B12, fat-soluble vitamins, calcium). The site of deficiency points to the site of disease: iron and folate (duodenum and jejunum), B12 and bile salts (terminal ileum). Investigate with coeliac serology, faecal elastase and targeted tests; treat the cause and replace what is missing.",
    advanced:
      "Fat absorption needs lipase, bile salts for micelles, intact enterocytes and lymphatic transport, so a single step failing gives steatorrhoea. Terminal ileal disease or resection causes bile acid malabsorption; unabsorbed bile acids cause colonic secretory diarrhoea, and loss of the bile acid pool eventually causes fat malabsorption too.",
  },
  normal: {
    beginner: "Food is broken down by digestive juices, then taken up through the lining of the small bowel.",
    student:
      "Pancreatic enzymes and bile digest and emulsify food; the villous surface absorbs nutrients: iron and folate mainly in the duodenum and jejunum, B12 (with intrinsic factor) and bile salts in the terminal ileum. Fat is packaged into chylomicrons and enters lymphatics.",
    advanced: "Villi and microvilli give a vast absorptive surface; brush-border enzymes (for example lactase) complete carbohydrate digestion.",
  },
  keyPoints: [
    "Luminal, mucosal or post-mucosal failure.",
    "Deficiency pattern points to the site: iron and folate proximal, B12 terminal ileum.",
    "Test for coeliac disease while eating gluten.",
    "Pancreatic exocrine insufficiency: enzyme replacement with meals.",
    "Replace vitamins and minerals; treat the cause.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Pancreatic, biliary, mucosal or lymphatic failure",
      why: {
        beginner: "The pancreas, bile, gut lining or lymph vessels are not doing their job.",
        student: "Chronic pancreatitis, cholestasis, coeliac disease, Crohn disease, small bowel resection, bacterial overgrowth, giardiasis.",
      },
      claims: ["GI-MAL-002", "GI-MAL-010"],
    },
    {
      id: "luminal",
      kind: "process",
      label: "Poor digestion in the lumen",
      from: [{ id: "cause", verb: "reduces enzymes or bile, causing", type: "causes" }],
      predict: "If lipase is missing but the lining is healthy, which nutrients will be lost first?",
      why: "Without lipase or bile salts, fat is not broken down or emulsified.",
      claims: ["GI-MAL-002", "GI-MAL-010"],
    },
    {
      id: "mucosal",
      kind: "process",
      label: "Damaged or lost absorptive surface",
      from: [{ id: "cause", verb: "flattens villi or removes bowel, causing", type: "causes" }],
      why: "Coeliac disease flattens villi in the proximal small bowel; Crohn disease or resection removes the terminal ileum.",
      claims: ["GI-MAL-001", "GI-MAL-010"],
    },
    {
      id: "steatorrhoea",
      kind: "symptom",
      label: "Steatorrhoea, diarrhoea, weight loss",
      from: [
        { id: "luminal", verb: "leaves fat undigested", type: "causes" },
        { id: "mucosal", verb: "leaves nutrients unabsorbed", type: "causes" },
      ],
      why: "Pale, bulky, foul-smelling stools; osmotic diarrhoea from unabsorbed nutrients.",
      claims: ["GI-MAL-010"],
    },
    {
      id: "fatsoluble",
      kind: "lab",
      label: "Low vitamins A, D, E and K",
      from: [{ id: "steatorrhoea", verb: "carries fat-soluble vitamins out", type: "causes" }],
      why: "Low vitamin K prolongs prothrombin time; low vitamin D weakens bone.",
      claims: ["GI-MAL-010"],
    },
    {
      id: "haematinic",
      kind: "lab",
      label: "Iron, folate or B12 deficiency",
      from: [{ id: "mucosal", verb: "reduces uptake at specific sites", type: "causes" }],
      why: "Unexplained iron, folate or B12 deficiency is a reason to test for coeliac disease.",
      claims: ["GI-MAL-001"],
    },
    {
      id: "bone",
      kind: "complication",
      label: "Osteoporosis, anaemia, bruising, neuropathy",
      from: [
        { id: "fatsoluble", verb: "leads to", type: "causes" },
        { id: "haematinic", verb: "leads to", type: "causes" },
      ],
      why: "Long-term deficiency causes bone loss, anaemia, bleeding and nerve damage.",
      claims: ["GI-MAL-010"],
    },
  ],
  mindMap: [
    { label: "Luminal", items: ["Chronic pancreatitis", "Pancreatic cancer", "Cholestasis", "Bacterial overgrowth"] },
    { label: "Mucosal", items: ["Coeliac disease", "Crohn disease", "Giardiasis", "Lactase deficiency", "Short bowel"] },
    { label: "Deficiencies", items: ["Iron", "Folate", "B12", "Vitamins A, D, E, K", "Calcium", "Protein"] },
    { label: "Tests", items: ["IgA tTG with total IgA", "Faecal elastase", "FBC, ferritin, folate, B12", "Vitamin D, PT", "Endoscopy and biopsy"] },
    { label: "Treatment", items: ["Treat the cause", "Gluten-free diet if coeliac", "Pancreatic enzymes", "Vitamin and mineral replacement", "Dietitian"] },
  ],
  presentation: {
    symptoms: [
      { text: "Pale, bulky, greasy stools", node: "steatorrhoea", presents: ["diarrhoea", "stool-colour-change"] },
      { text: "Weight loss despite eating", node: "steatorrhoea", presents: ["weight-loss"], claims: ["GI-MAL-001"] },
      { text: "Bloating and wind", node: "luminal", presents: ["abdominal-distension"] },
      { text: "Tiredness", node: "haematinic", claims: ["GI-MAL-001"] },
    ],
    signs: [
      { text: "Pallor, bruising, mouth ulcers, angular stomatitis", node: "bone", claims: ["GI-MAL-001"] },
      { text: "Muscle wasting", node: "steatorrhoea" },
    ],
    labs: [
      { text: "Low ferritin, folate or B12", node: "haematinic", claims: ["GI-MAL-001"] },
      { text: "Low vitamin D, low calcium, prolonged prothrombin time", node: "fatsoluble" },
      { text: "Low faecal elastase in pancreatic insufficiency", node: "luminal" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Total IgA and IgA tTG (on a gluten-containing diet)",
        shows: {
          beginner: "A blood test checks for coeliac disease, the commonest cause.",
          student: "First-line coeliac serology; EMA if tTG weakly positive; IgG-based tests if IgA deficient.",
        },
        node: "mucosal",
        claims: ["GI-MAL-001"],
      },
      { test: "FBC, ferritin, folate, B12, vitamin D, calcium, clotting", shows: "Pattern of deficiency points to the site.", node: "haematinic", claims: ["GI-MAL-001"] },
    ],
    confirmatory: [
      { test: "Faecal elastase", shows: "Low in pancreatic exocrine insufficiency.", node: "luminal", claims: ["GI-MAL-002"] },
      { test: "Duodenal biopsy", shows: "Villous atrophy in coeliac disease (specialist).", node: "mucosal", claims: ["GI-MAL-001"] },
    ],
    definitive: [
      { test: "Targeted tests: CT pancreas, MRI small bowel, breath tests, stool for Giardia", shows: "Find the specific cause.", node: "cause" },
    ],
  },
  management: {
    immediate: [
      { action: "Do not start a gluten-free diet before coeliac testing and specialist confirmation", claims: ["GI-MAL-001"] },
    ],
    firstLine: [
      { action: "Coeliac disease: lifelong gluten-free diet with dietitian support", claims: ["GI-MAL-001"] },
      { action: "Pancreatic exocrine insufficiency: enzyme replacement for steatorrhoea or poor nutrition; dietitian", claims: ["GI-MAL-002"] },
    ],
    definitive: [
      { action: "Replace iron, folate, B12, vitamin D, calcium and other deficiencies", claims: ["GI-MAL-010"] },
      { action: "Treat other causes (Crohn disease, bacterial overgrowth, Giardia)", claims: ["GI-MAL-010"] },
    ],
    escalation: [
      { action: "Specialist gastroenterology referral when the cause is unclear or nutrition is failing", claims: ["GI-MAL-010"] },
    ],
  },
  reasoning: [
    { answer: "Digestion needs enzymes and bile; absorption needs healthy villi at the right site; fat needs lymphatics." },
    { answer: "Failure at the lumen, mucosa or lymphatics leaves nutrients in the gut." },
    { answer: "Steatorrhoea, weight loss and specific deficiencies follow." },
    { answer: "Weight loss with good intake, greasy stools, unexplained deficiencies." },
    { answer: "Coeliac disease, pancreatic insufficiency, Crohn disease, bacterial overgrowth, giardiasis." },
    { answer: "Weight loss in an older person with new diabetes suggests pancreatic cancer." },
    { answer: "Serology, faecal elastase, haematinics, then treat cause and replace deficiencies." },
    { answer: "Test for coeliac disease before gluten is stopped." },
  ],
  twist: {
    change: "A man who had 100 cm of terminal ileum removed for Crohn disease now has watery diarrhoea and low B12.",
    consequence: "Terminal ileal loss: B12 and bile acids are no longer absorbed. Bile acids irritate the colon (diarrhoea) and B12 needs replacing by injection.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why malabsorption of fat can cause bruising.",
      prompt: "Follow vitamin K.",
      keyPoints: ["Vitamin K is fat-soluble", "Absorbed with dietary fat", "Fat malabsorption loses vitamin K in stool", "Fewer clotting factors II, VII, IX, X"],
      model: "Vitamin K is fat-soluble and is absorbed with dietary fat. In fat malabsorption it is lost in the stool, so the liver makes fewer functional clotting factors (II, VII, IX and X), prolonging the prothrombin time and causing bruising.",
      rule: "Fat goes, vitamin K goes.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman has iron and folate deficiency, bloating and loose stools. She has already cut out bread to feel better.",
      prompt: "What test and what advice?",
      keyPoints: ["Suspect coeliac disease", "Total IgA and IgA tTG", "Must be eating gluten", "Gluten in more than 1 meal a day for at least 6 weeks before testing"],
      model: "Suspect coeliac disease and test total IgA with IgA tTG. Tests are only accurate on a gluten-containing diet, so she should eat gluten in more than 1 meal every day for at least 6 weeks before testing.",
      answerLabel: "Coeliac serology on gluten",
      rule: "Test on gluten, not off it.",
    },
    q3: {
      kind: "investigation",
      stem: "A man with chronic alcohol use has steatorrhoea and weight loss.",
      lead: "Which test assesses pancreatic exocrine function?",
      options: [
        { text: "Faecal elastase", why: "Correct." },
        { text: "Serum amylase", why: "Often normal in chronic pancreatitis.", errorType: "mechanism" },
        { text: "IgA tTG", why: "For coeliac disease.", errorType: "discrimination" },
        { text: "Faecal calprotectin", why: "Measures inflammation.", errorType: "knowledge" },
        { text: "Hydrogen breath test", why: "For bacterial overgrowth or lactose.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Low faecal elastase supports pancreatic exocrine insufficiency.",
      rule: "Elastase for the pancreas.",
    },
    q4: {
      kind: "management",
      stem: "A woman with chronic pancreatitis has steatorrhoea and is losing weight.",
      lead: "What should be offered?",
      options: [
        { text: "Pancreatic enzyme replacement with meals and dietitian review", why: "Correct. CG100 and NG104." },
        { text: "Gluten-free diet", why: "Not the cause.", errorType: "discrimination" },
        { text: "Loperamide alone", why: "Does not fix digestion.", errorType: "mechanism" },
        { text: "Low-fat diet only", why: "Worsens nutrition; enzymes are needed.", errorType: "application" },
        { text: "Antibiotics", why: "Not indicated.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Enzymes for steatorrhoea or poor nutritional status due to exocrine insufficiency.",
      rule: "Replace the missing enzymes.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which deficiency most suggests terminal ileal disease rather than proximal small bowel disease?",
      lead: "Choose one.",
      options: [
        { text: "Vitamin B12", why: "Correct. Absorbed in the terminal ileum." },
        { text: "Iron", why: "Mainly duodenal.", errorType: "knowledge" },
        { text: "Folate", why: "Mainly jejunal.", errorType: "knowledge" },
        { text: "Calcium", why: "Mainly proximal.", errorType: "knowledge" },
        { text: "Vitamin C", why: "Not a typical malabsorption marker.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Site of deficiency points to site of disease.",
      rule: "B12 means terminal ileum.",
    },
  },
  levels: {
    "Pancreatic, biliary, mucosal or lymphatic failure": { beginner: "Something in the digestion chain fails" },
    "Poor digestion in the lumen": { beginner: "Food is not broken down" },
    "Damaged or lost absorptive surface": { beginner: "The gut lining cannot soak food up" },
    "Steatorrhoea, diarrhoea, weight loss": { beginner: "Greasy poo and weight loss" },
    "Low vitamins A, D, E and K": { beginner: "Low fat-soluble vitamins" },
    "Iron, folate or B12 deficiency": { beginner: "Low iron and vitamins" },
    "Osteoporosis, anaemia, bruising, neuropathy": { beginner: "Weak bones, low blood count, bruising" },
  },
  enquiry: {
    opening: "The small bowel's surface area is vast. Losing some of it is tolerated surprisingly well, until a threshold is crossed.",
    questions: [
      {
        question: "How does the remaining bowel adapt after a large resection?",
        status: "emerging",
        answer: {
          beginner: "The remaining gut grows and works harder over months.",
          student: "Villi lengthen and transit slows, driven by nutrients in the lumen and gut hormones such as GLP-2.",
          advanced: "GLP-2 analogues are used to enhance adaptation in short bowel syndrome; who benefits most is still being studied.",
        },
        discriminate: "Would people fed by mouth early adapt more than those kept on intravenous nutrition?",
        limits: "Short bowel patients vary greatly in remaining anatomy.",
      },
    ],
  },
  sources: [
    {
      id: "nice-ng20",
      title: "Coeliac disease: recognition, assessment and management (NG20)",
      issuer: "National Institute for Health and Care Excellence (NICE)",
      url: "https://www.nice.org.uk/guidance/ng20/chapter/Recommendations",
      version: "Published 2 September 2015",
      checked: "2026-12-15",
      status: "read",
      note: "Recommendations chapter read in full. The page shows no last-updated date.",
    },
    S.ng104,
    S.cg100,
    S.textbook,
  ],
  claims: [
    { id: "GI-MAL-001", text: "Offer coeliac serology for persistent unexplained GI symptoms, unexpected weight loss, mouth ulcers, prolonged fatigue and unexplained iron, B12 or folate deficiency; total IgA and IgA tTG first; tests accurate only on gluten (more than 1 meal a day for at least 6 weeks); do not start a gluten-free diet before specialist confirmation.", source: "nice-ng20", locator: "Recommendations 1.1.1, 1.1.3 to 1.1.6, 1.2.1", review: "unreviewed" },
    { id: "GI-MAL-002", text: "Chronic pancreatitis carries high risk of malabsorption and malnutrition; consider dietitian; pancreatic enzymes for steatorrhoea or poor nutrition due to exocrine insufficiency, not for pain alone.", source: "nice-ng104", locator: "NG104 1.3.3 to 1.3.5; CG100 1.4.5.1 and 1.4.5.2", review: "unreviewed" },
    { id: "GI-MAL-010", text: "Mechanism: luminal, mucosal and post-mucosal malabsorption; sites of iron, folate, B12 and bile salt absorption; fat-soluble vitamins and vitamin K-dependent clotting; bile acid diarrhoea; replacement and other causes.", source: "physiology-text", review: "unreviewed" },
  ],
};
