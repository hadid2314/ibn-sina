import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Chronic liver disease, including decompensation and cirrhosis. Teaching draft, not clinically reviewed.
 * NICE NG50, CG100 and NG49 read on 2026-12-16.
 */
export const chronicLiverDisease: TopicPage = {
  slug: "chronic-liver-disease",
  vignette: {
    text:
      "A 58-year-old woman with type 2 diabetes and a BMI of 34 notices her ankles swelling and her abdomen getting bigger over 2 months. Her partner says she has been muddled in the evenings. She drinks a glass of wine at weekends. Albumin 28 g/L, bilirubin 46 micromol/L, platelets 88 x 10^9/L, prothrombin time prolonged. Her ALT is only mildly raised.",
    question: "How can someone's liver be failing when the liver enzyme is barely raised, and what has tipped her over?",
    reveal:
      "Decompensated cirrhosis, probably from MASLD. Enzymes reflect ongoing injury, not how much working liver is left; albumin, bilirubin, clotting and platelets show function and portal hypertension. Ascites and confusion mark decompensation. She needs hepatology referral and a search for a precipitant.",
  },
  summary: {
    beginner:
      "Long-term damage to the liver causes scarring. When scarring is widespread (cirrhosis), the liver cannot do its jobs and blood struggles to flow through it. People can feel well for years, then suddenly become unwell when it can no longer cope.",
    student:
      "Chronic liver injury from alcohol, MASLD, viral hepatitis or autoimmune and genetic causes drives fibrosis. Cirrhosis is diffuse fibrosis with regenerative nodules. Compensated cirrhosis may be silent; decompensation means jaundice, ascites, variceal bleeding or hepatic encephalopathy. Two mechanisms explain most features: loss of hepatocyte function and portal hypertension.",
    advanced:
      "Fibrosis is driven by activated hepatic stellate cells laying down collagen in the space of Disse, which also capillarises sinusoids and impairs exchange. Some fibrosis regresses when the cause is removed (for example after viral cure), but established cirrhosis carries a lasting risk of hepatocellular carcinoma.",
  },
  normal: {
    beginner: "The liver makes proteins, clears toxins and old blood pigment, stores energy, and lets gut blood flow through it easily.",
    student:
      "Hepatocytes synthesise albumin and clotting factors, conjugate and excrete bilirubin, detoxify ammonia into urea, and store glycogen. Portal blood flows through low-resistance sinusoids.",
    advanced: "The liver has large functional reserve: function tests stay normal until a large proportion of hepatocyte mass is lost, which is why compensated cirrhosis is often invisible in routine bloods.",
  },
  keyPoints: [
    "Higher risk of cirrhosis: hepatitis B or C, harmful alcohol use, obesity and type 2 diabetes.",
    "Routine liver blood tests cannot rule out cirrhosis.",
    "Transient elastography diagnoses cirrhosis in defined groups; refer anyone with cirrhosis to hepatology.",
    "Surveillance: ultrasound for hepatocellular carcinoma every 6 months (without hepatitis B), and endoscopy for varices unless starting a beta-blocker.",
    "Decompensation is jaundice, ascites, variceal bleeding or encephalopathy.",
  ],
  mechanism: [
    {
      id: "injury",
      kind: "trigger",
      label: "Chronic injury: alcohol, MASLD, hepatitis B or C",
      why: {
        beginner: "Something keeps damaging the liver for years.",
        student: "NICE lists hepatitis B and C, alcohol misuse, obesity and type 2 diabetes as raising the risk of cirrhosis.",
      },
      claims: ["GI-CLD-001"],
    },
    {
      id: "fibrosis",
      kind: "process",
      label: "Fibrosis and regenerative nodules: cirrhosis",
      from: [{ id: "injury", verb: "activates scar-forming cells", type: "causes" }],
      why: {
        beginner: "The liver heals with scar tissue, and lumps of new liver form between the scars.",
        student: "Repeated injury activates stellate cells, which lay down collagen. Bridging fibrosis and regenerative nodules distort the architecture.",
      },
      claims: ["GI-CLD-010"],
    },
    {
      id: "function",
      kind: "process",
      label: "Fewer working hepatocytes",
      from: [{ id: "fibrosis", verb: "replaces liver cells", type: "causes" }],
      predict: "Which blood tests would change if fewer liver cells were working, and which would not?",
      why: "Functioning hepatocyte mass falls and blood no longer exchanges freely with hepatocytes.",
      claims: ["GI-CLD-010"],
    },
    {
      id: "portal",
      kind: "process",
      label: "Portal hypertension",
      from: [{ id: "fibrosis", verb: "obstructs flow", type: "causes" }],
      why: "Distorted sinusoids raise resistance; splanchnic vasodilatation raises inflow.",
      claims: ["GI-CLD-010"],
    },
    {
      id: "synthetic",
      kind: "lab",
      label: "Low albumin, prolonged prothrombin time",
      from: [{ id: "function", verb: "makes less protein", type: "reveals" }],
      why: {
        beginner: "The liver makes fewer proteins, including clotting proteins.",
        student: "Less albumin and fewer clotting factors (II, VII, IX, X) are made. Prothrombin time is the more sensitive marker because factor VII has a short half-life.",
      },
      claims: ["GI-CLD-010"],
    },
    {
      id: "jaundice",
      kind: "sign",
      label: "Jaundice",
      from: [{ id: "function", verb: "clears less bilirubin", type: "causes" }],
      why: "Reduced conjugation and excretion lets bilirubin accumulate.",
      claims: ["GI-CLD-010"],
    },
    {
      id: "encephalopathy",
      kind: "complication",
      label: "Hepatic encephalopathy",
      from: [
        { id: "function", verb: "clears less ammonia", type: "causes" },
        { id: "portal", verb: "shunts gut blood past the liver", type: "causes" },
      ],
      why: {
        beginner: "Toxins from the gut reach the brain, causing confusion and drowsiness.",
        student: "Ammonia and other gut-derived toxins bypass the liver through shunts and are cleared less. Precipitants include infection, bleeding, constipation, sedatives and electrolyte disturbance.",
      },
      claims: ["GI-CLD-010"],
    },
    {
      id: "ascites",
      kind: "complication",
      label: "Ascites and oedema",
      from: [
        { id: "portal", verb: "pushes fluid out", type: "causes" },
        { id: "synthetic", verb: "lowers oncotic pressure", type: "worsens" },
      ],
      why: "Portal hypertension raises sinusoidal pressure, and splanchnic vasodilatation activates the renin-angiotensin-aldosterone system, so the kidneys retain sodium and water. Low albumin adds to fluid shift.",
      claims: ["GI-CLD-010"],
    },
    {
      id: "varices",
      kind: "complication",
      label: "Varices and splenomegaly",
      from: [{ id: "portal", verb: "opens collaterals", type: "causes" }],
      why: "Portosystemic collaterals dilate; the congested spleen sequesters platelets.",
      claims: ["GI-CLD-004"],
    },
    {
      id: "hcc",
      kind: "complication",
      label: "Hepatocellular carcinoma",
      from: [{ id: "fibrosis", verb: "raises cancer risk", type: "risk" }],
      why: "Continual regeneration in a fibrotic liver raises the risk of HCC, which is why surveillance is offered.",
      claims: ["GI-CLD-003"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Alcohol", "MASLD", "Hepatitis B and C", "Autoimmune hepatitis, PBC, PSC", "Haemochromatosis, Wilson disease"] },
    { label: "Two mechanisms", items: ["Hepatocyte failure", "Portal hypertension"] },
    { label: "Signs", items: ["Jaundice", "Spider naevi, palmar erythema", "Ascites", "Splenomegaly", "Asterixis"] },
    { label: "Tests", items: ["Albumin, bilirubin, prothrombin time", "Platelets", "Transient elastography", "Ultrasound", "MELD score"] },
    { label: "Surveillance", items: ["Ultrasound every 6 months for HCC", "Endoscopy for varices", "MELD every 6 months"] },
    { label: "Decompensation", items: ["Jaundice", "Ascites", "Variceal bleeding", "Encephalopathy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and loss of appetite", node: "function" },
      { text: "Swollen abdomen and ankles", node: "ascites", presents: ["abdominal-distension"] },
      { text: "Confusion, day-night reversal", node: "encephalopathy" },
      { text: "Vomiting blood or black stools", node: "varices", presents: ["haematemesis", "melaena"] },
    ],
    signs: [
      { text: "Jaundice", node: "jaundice", presents: ["jaundice"] },
      { text: "Ascites with shifting dullness", node: "ascites" },
      { text: "Splenomegaly", node: "varices", presents: ["organomegaly"] },
      { text: "Flapping tremor (asterixis)", node: "encephalopathy" },
      { text: "Spider naevi, palmar erythema, gynaecomastia", node: "function" },
    ],
    labs: [
      { text: "Low albumin and prolonged prothrombin time", node: "synthetic" },
      { text: "Low platelets", node: "varices" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Liver blood tests, albumin, prothrombin time, full blood count",
        shows: {
          beginner: "Blood tests of liver damage and liver function.",
          student: "Enzymes show injury; albumin, bilirubin and prothrombin time show function; low platelets suggest portal hypertension. Routine liver blood tests cannot rule out cirrhosis.",
        },
        node: "synthetic",
        claims: ["GI-CLD-002"],
      },
      { test: "Liver screen: hepatitis B and C serology, autoantibodies, ferritin and others", shows: "Finds the cause, which decides treatment." },
    ],
    confirmatory: [
      {
        test: "Transient elastography",
        shows: "Measures liver stiffness. Offered in hepatitis C, harmful drinking above the stated weekly limits, alcohol-related liver disease, and (or acoustic radiation force impulse imaging) in MASLD with ELF 10.51 or above.",
        node: "fibrosis",
        claims: ["GI-CLD-002"],
      },
      { test: "Liver biopsy if elastography is not suitable", shows: "Histology of fibrosis and cause.", claims: ["GI-CLD-002"] },
    ],
    definitive: [
      { test: "MELD score every 6 months in compensated cirrhosis", shows: "A score of 12 or more suggests high risk of complications.", claims: ["GI-CLD-003"] },
      { test: "Ultrasound every 6 months, with or without alpha-fetoprotein", shows: "Surveillance for HCC in people without hepatitis B; not offered at end of life.", node: "hcc", claims: ["GI-CLD-003"] },
      { test: "Upper GI endoscopy after diagnosis", shows: "Detects varices unless the person is planning to take carvedilol or propranolol.", node: "varices", claims: ["GI-CLD-004"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for and treat precipitants of decompensation: infection, bleeding, alcohol, constipation, drugs" },
      { action: "Upper GI bleeding in cirrhosis: prophylactic intravenous antibiotics", claims: ["GI-CLD-005"] },
    ],
    firstLine: [
      { action: "Refer everyone with cirrhosis to a hepatology specialist", claims: ["GI-CLD-002"] },
      { action: "Treat the cause: alcohol support, antiviral therapy, weight loss and diet in MASLD", claims: ["GI-CLD-006"] },
      { action: "Consider carvedilol (or propranolol) to prevent decompensation in clinically significant portal hypertension", claims: ["GI-CLD-004"] },
    ],
    definitive: [
      { action: "Surveillance for HCC and varices", claims: ["GI-CLD-003", "GI-CLD-004"] },
      { action: "Refer for liver transplant assessment if still decompensated after best management and 3 months' abstinence (alcohol-related)", claims: ["GI-CLD-006"] },
    ],
    escalation: [
      { action: "Refer to a specialist hepatology centre for people with, or at high risk of, complications (for example MELD 12 or more)", claims: ["GI-CLD-003"] },
      { action: "Refractory ascites: consider TIPS", claims: ["GI-CLD-005"] },
    ],
  },
  reasoning: [
    { answer: "The liver makes proteins, clears bilirubin and ammonia, and lets portal blood through easily." },
    { answer: "Chronic injury causes fibrosis and nodules: fewer working cells and higher resistance to portal flow." },
    { answer: "Hepatocyte failure causes low albumin, coagulopathy, jaundice and encephalopathy; portal hypertension causes ascites, varices and splenomegaly." },
    { answer: "Risk factors, stigmata of chronic liver disease, low platelets and albumin, raised stiffness on elastography." },
    { answer: "Heart failure (oedema), nephrotic syndrome (low albumin), malignancy (ascites), acute hepatitis." },
    { answer: "Low platelets and splenomegaly point to portal hypertension; acute onset points to acute liver injury rather than cirrhosis." },
    { answer: "Hepatology referral, treat the cause, surveillance and prevention of complications." },
    { answer: "Normal liver enzymes do not exclude cirrhosis; sedatives and constipation can tip someone into encephalopathy." },
  ],
  twist: {
    change: "Same woman, but she becomes more drowsy with a temperature of 38 °C and abdominal tenderness.",
    consequence: "Infection, especially spontaneous bacterial peritonitis, is a common precipitant of encephalopathy and decompensation. She needs a diagnostic ascitic tap and antibiotics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why someone with cirrhosis can have a near-normal ALT and still be in liver failure.",
      prompt: "Separate tests of injury from tests of function.",
      keyPoints: ["ALT leaks from injured hepatocytes", "It reflects ongoing injury, not remaining function", "In cirrhosis there may be few cells left to injure", "Function shows in albumin, bilirubin and prothrombin time", "Portal hypertension shows in platelets and spleen size"],
      model: "ALT is released when hepatocytes are injured, so it measures ongoing damage, not how much liver is left. In established cirrhosis there may be little active injury and few cells left, so ALT can be near normal while albumin is low, bilirubin and prothrombin time are raised, and platelets are low.",
      rule: "Enzymes tell you about damage; albumin, bilirubin and clotting tell you about function.",
    },
    q2: {
      kind: "recognition",
      stem: "A 49-year-old man has a large spleen, platelets 70 x 10^9/L, spider naevi and a liver stiffness result consistent with cirrhosis. He feels well.",
      prompt: "Is his cirrhosis compensated or decompensated, and what surveillance does he need?",
      keyPoints: ["Compensated: no jaundice, ascites, bleeding or encephalopathy", "Portal hypertension present", "HCC surveillance ultrasound every 6 months", "Endoscopy for varices unless starting a beta-blocker", "MELD every 6 months"],
      model: "Compensated cirrhosis with portal hypertension. Offer ultrasound for HCC every 6 months (if no hepatitis B), endoscopy to look for varices unless he will take carvedilol or propranolol, MELD every 6 months, and hepatology referral.",
      answerLabel: "Compensated cirrhosis with portal hypertension",
      rule: "Decompensated means jaundice, ascites, variceal bleed or encephalopathy.",
    },
    q3: {
      kind: "investigation",
      stem: "A man who drinks 60 units of alcohol a week, for years, has normal liver blood tests.",
      lead: "What does NICE recommend to assess for cirrhosis?",
      options: [
        { text: "Transient elastography", why: "Correct. Offered to men drinking over 50 units a week for several months." },
        { text: "Nothing: liver tests are normal", why: "Routine liver blood tests cannot rule out cirrhosis.", errorType: "reading" },
        { text: "Liver biopsy first", why: "Biopsy is considered when elastography is not suitable.", errorType: "sequencing" },
        { text: "Repeat liver tests in a year", why: "Normal tests do not rule out cirrhosis.", errorType: "reading" },
        { text: "ELF test", why: "ELF is used in MASLD for advanced fibrosis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "NG50 1.1.3 and 1.1.8.",
      rule: "Normal liver enzymes never rule out cirrhosis.",
    },
    q4: {
      kind: "management",
      stem: "A woman with compensated cirrhosis (no hepatitis B) asks how often she needs scans.",
      lead: "What surveillance for hepatocellular carcinoma does NICE recommend?",
      options: [
        { text: "Ultrasound every 6 months, with or without alpha-fetoprotein", why: "Correct. NG50 1.3.1." },
        { text: "CT every year", why: "Not the recommended surveillance.", errorType: "knowledge" },
        { text: "Alpha-fetoprotein alone every 3 months", why: "Ultrasound is the core test.", errorType: "knowledge" },
        { text: "No surveillance until symptoms", why: "Surveillance is offered in cirrhosis.", errorType: "knowledge" },
        { text: "Ultrasound every 3 years", why: "Three-yearly is endoscopy surveillance when no varices are found.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Offer ultrasound every 6 months for HCC surveillance in cirrhosis without hepatitis B, except at end of life.",
      rule: "Cirrhosis: scan the liver every 6 months.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with cirrhosis becomes confused 2 days after starting codeine for a painful knee. He has not opened his bowels for 4 days.",
      lead: "What is the most likely cause of his confusion?",
      options: [
        { text: "Hepatic encephalopathy precipitated by opioid and constipation", why: "Correct. Both increase ammonia exposure and brain sensitivity." },
        { text: "Alcohol withdrawal", why: "Possible in heavy drinkers, but the timing fits the new drug and constipation.", errorType: "discrimination" },
        { text: "Stroke", why: "No focal signs given; a common reversible precipitant is more likely.", errorType: "discrimination" },
        { text: "Dementia", why: "Acute change over days is not dementia.", errorType: "reading" },
        { text: "Hypoglycaemia", why: "Must be checked, but does not explain the link to constipation and opioid.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Constipation increases gut ammonia production and absorption; opioids slow the bowel and sedate. Always check glucose too.",
      rule: "New confusion in cirrhosis: hunt the precipitant.",
    },
  },
  levels: {
    "Chronic injury: alcohol, MASLD, hepatitis B or C": { beginner: "Years of damage: alcohol, fatty liver, or a virus" },
    "Fibrosis and regenerative nodules: cirrhosis": { beginner: "Scarring with lumps of new liver" },
    "Fewer working hepatocytes": { beginner: "Fewer working liver cells" },
    "Portal hypertension": { beginner: "Blood backs up behind the liver" },
    "Low albumin, prolonged prothrombin time": { beginner: "Fewer proteins and slower clotting" },
    Jaundice: { beginner: "Yellow skin and eyes" },
    "Hepatic encephalopathy": { beginner: "Confusion from toxins the liver cannot clear" },
    "Ascites and oedema": { beginner: "Fluid in the belly and legs" },
    "Varices and splenomegaly": { beginner: "Swollen veins and a big spleen" },
    "Hepatocellular carcinoma": { beginner: "Liver cancer" },
    "Repeated injury activates stellate cells, which lay down collagen. Bridging fibrosis and regenerative nodules distort the architecture.": {
      advanced: "Kupffer cell and damaged-hepatocyte signals (TGF-beta, PDGF) transform quiescent vitamin A-storing stellate cells into contractile myofibroblasts. Their contraction adds a dynamic, potentially reversible component to intrahepatic resistance.",
    },
    "Ammonia and other gut-derived toxins bypass the liver through shunts and are cleared less. Precipitants include infection, bleeding, constipation, sedatives and electrolyte disturbance.": {
      advanced: "Astrocytes detoxify ammonia to glutamine, which accumulates and causes astrocyte swelling. Inflammation increases brain sensitivity to ammonia, which is why infection precipitates encephalopathy even when ammonia changes little. Blood ammonia levels correlate poorly with severity.",
    },
    "Portal hypertension raises sinusoidal pressure, and splanchnic vasodilatation activates the renin-angiotensin-aldosterone system, so the kidneys retain sodium and water. Low albumin adds to fluid shift.": {
      advanced: "The peripheral arterial vasodilatation hypothesis: splanchnic nitric oxide lowers effective arterial volume, activating RAAS, sympathetic nerves and vasopressin. Extreme renal vasoconstriction leads to hepatorenal syndrome.",
    },
  },
  enquiry: {
    opening: "Cirrhosis was once thought to be a one-way street. Asking whether it can reverse has changed how we treat it.",
    questions: [
      {
        question: "Can cirrhosis go backwards if the cause is removed?",
        status: "emerging",
        answer: {
          beginner: "Some scarring can improve if the damage stops, but the risk of liver cancer usually remains.",
          student: "Fibrosis can regress after viral cure, abstinence or weight loss. Whether established cirrhosis fully reverses is less certain.",
          advanced: "Thin septa can be resorbed by matrix metalloproteinases, but thick cross-linked septa and vascular remodelling may persist. Portal pressure and HCC risk may stay raised after regression, so surveillance continues.",
        },
        discriminate: "Paired biopsies or stiffness measurements before and years after removing the cause, with outcomes recorded.",
      },
      {
        question: "Why do some heavy drinkers never develop cirrhosis?",
        status: "emerging",
        answer: {
          beginner: "Genes, weight and other factors change how the liver handles alcohol.",
          student: "Only a minority of heavy drinkers develop cirrhosis. Genetic variants, obesity, diabetes and drinking pattern modify risk.",
          advanced: "Variants such as PNPLA3 I148M raise risk across alcohol and MASLD, suggesting shared pathways. Combined alcohol and metabolic risk is common and may be more than additive.",
        },
      },
    ],
  },
  sources: [S.ng50, S.cg100, S.ng49, S.textbook],
  claims: [
    { id: "GI-CLD-001", text: "Increased risk of cirrhosis in hepatitis B, hepatitis C, alcohol misuse, obesity (BMI 30 or higher) and type 2 diabetes.", source: "nice-ng50", locator: "Recommendation 1.1.1", review: "unreviewed" },
    { id: "GI-CLD-002", text: "Offer transient elastography in hepatitis C, men over 50 units a week and women over 35 units a week for several months, and alcohol-related liver disease; TE or ARFI in MASLD with ELF 10.51 or above; biopsy if TE unsuitable; do not use routine liver tests to rule out cirrhosis; refer to hepatology.", source: "nice-ng50", locator: "Recommendations 1.1.3 to 1.1.9", review: "unreviewed" },
    { id: "GI-CLD-003", text: "Refer people with or at high risk of complications to a specialist hepatology centre; MELD every 6 months in compensated cirrhosis; consider MELD 12 or more as high risk; ultrasound every 6 months for HCC (without hepatitis B), not at end of life.", source: "nice-ng50", locator: "Recommendations 1.2.1 to 1.2.3, 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GI-CLD-004", text: "Offer endoscopy for varices after diagnosis unless planning carvedilol or propranolol; consider carvedilol (first) or propranolol to prevent decompensation in clinically significant portal hypertension.", source: "nice-ng50", locator: "Recommendations 1.4.1 and 1.6.1", review: "unreviewed" },
    { id: "GI-CLD-005", text: "Prophylactic IV antibiotics for upper GI bleeding in cirrhosis; consider TIPS for refractory ascites.", source: "nice-ng50", locator: "Recommendations 1.9.1 and 1.10.1", review: "unreviewed" },
    { id: "GI-CLD-006", text: "Refer for transplant assessment if still decompensated after best management and 3 months' abstinence; MASLD lifestyle advice; exclude alternative causes in harmful drinkers.", source: "nice-cg100", locator: "Recommendations 1.3.1.1 and 1.3.2.1; NG49 1.6.1", review: "unreviewed" },
    { id: "GI-CLD-010", text: "Mechanism: stellate cell activation, fibrosis, hepatocyte loss, synthetic failure, bilirubin clearance, ammonia and encephalopathy precipitants, RAAS and ascites.", source: "physiology-text", review: "unreviewed" },
  ],
};
