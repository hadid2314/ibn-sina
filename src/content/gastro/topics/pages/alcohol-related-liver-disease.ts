import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Alcohol-related liver disease. Teaching draft, not clinically reviewed.
 * NICE CG100 and NG50 read on 2026-12-16.
 */
export const alcoholRelatedLiverDisease: TopicPage = {
  slug: "alcohol-related-liver-disease",
  vignette: {
    text:
      "A 44-year-old woman who has drunk a bottle of vodka a day for months comes in with 2 weeks of yellow eyes, fever of 37.9 °C and a tender, enlarged liver. Bilirubin 210 micromol/L, AST 180 U/L, ALT 70 U/L, white cell count 16 x 10^9/L, prothrombin time prolonged.",
    question: "Why is the AST higher than the ALT, and why is the white count raised without an obvious infection?",
    reveal:
      "Alcohol-related hepatitis. AST often exceeds ALT in alcohol-related injury, and inflammation itself raises the white count and temperature, although infection must still be sought. Severity is assessed with the discriminant function before considering corticosteroids.",
  },
  summary: {
    beginner:
      "Drinking too much alcohol over time can make the liver fatty, inflamed and finally scarred. Stopping drinking at any stage helps the liver.",
    student:
      "Alcohol-related liver disease is a spectrum: steatosis (common and reversible with abstinence), alcohol-related hepatitis (acute inflammation, jaundice, high mortality when severe) and cirrhosis. NICE asks clinicians to exclude other causes, refer to a specialist, and treat severe hepatitis with corticosteroids only after infection, bleeding and renal impairment are dealt with.",
    advanced:
      "Ethanol metabolism by alcohol dehydrogenase and CYP2E1 shifts the NADH:NAD+ ratio, favouring fat synthesis and blocking fatty acid oxidation, and generates acetaldehyde and reactive oxygen species. Gut-derived endotoxin activates Kupffer cells, driving inflammation.",
  },
  normal: {
    beginner: "The liver breaks down alcohol, mostly into harmless substances, but it has a limited rate.",
    student:
      "Alcohol is oxidised to acetaldehyde by alcohol dehydrogenase (and CYP2E1 at high intake), then to acetate by aldehyde dehydrogenase. Each step generates NADH.",
    advanced: "CYP2E1 is inducible, so heavy drinkers metabolise alcohol faster but produce more reactive oxygen species and are more vulnerable to paracetamol toxicity.",
  },
  keyPoints: [
    "Harmful drinking: 35 units a week or more for women, 50 or more for men (NICE definitions).",
    "Exclude other causes of liver disease in harmful drinkers with abnormal liver tests; refer to a specialist.",
    "Transient elastography for cirrhosis in men drinking over 50 units and women over 35 units a week for several months.",
    "Severe alcohol-related hepatitis (discriminant function 32 or more): consider corticosteroids after treating infection, bleeding and renal impairment.",
    "Thiamine for people at risk of Wernicke encephalopathy.",
  ],
  mechanism: [
    {
      id: "alcohol",
      kind: "trigger",
      label: "Sustained harmful drinking",
      why: {
        beginner: "Drinking a lot of alcohol over months or years.",
        student: "Risk rises with amount and duration. NICE defines harmful drinking as 35 units a week or more for women and 50 or more for men.",
      },
      claims: ["GI-ALD-001"],
    },
    {
      id: "metabolism",
      kind: "process",
      label: "Alcohol metabolism shifts liver chemistry",
      from: [{ id: "alcohol", verb: "is oxidised, generating NADH", type: "causes" }],
      why: "Oxidising alcohol produces NADH and acetaldehyde, which favour fat synthesis, block fat burning and damage proteins and mitochondria.",
      claims: ["GI-ALD-010"],
    },
    {
      id: "steatosis",
      kind: "process",
      label: "Fatty liver",
      from: [{ id: "metabolism", verb: "builds up fat", type: "causes" }],
      why: {
        beginner: "Fat builds up in the liver. This can reverse if drinking stops.",
        student: "Steatosis develops in most heavy drinkers and is reversible with abstinence.",
      },
      claims: ["GI-ALD-010"],
    },
    {
      id: "hepatitis",
      kind: "process",
      label: "Alcohol-related hepatitis",
      from: [{ id: "metabolism", verb: "injures cells and recruits neutrophils", type: "causes" }],
      predict: "If the liver becomes acutely inflamed, which signs would make it look like an infection?",
      why: {
        beginner: "The liver becomes inflamed: fever, pain and yellowing.",
        student: "Acetaldehyde, oxidative stress and endotoxin-activated Kupffer cells drive neutrophil inflammation and hepatocyte death, causing jaundice, fever, tender hepatomegaly and leucocytosis.",
      },
      claims: ["GI-ALD-010"],
    },
    {
      id: "ast",
      kind: "lab",
      label: "AST higher than ALT, raised GGT and MCV",
      from: [{ id: "hepatitis", verb: "releases enzymes", type: "reveals" }],
      why: "In alcohol-related injury AST is often higher than ALT, and gamma-glutamyl transferase and mean cell volume are raised. None of these alone proves alcohol is the cause.",
      claims: ["GI-ALD-010"],
    },
    {
      id: "jaundice",
      kind: "sign",
      label: "Jaundice and coagulopathy",
      from: [{ id: "hepatitis", verb: "reduces liver function", type: "causes" }],
      why: "Bilirubin and prothrombin time rise; both feed the discriminant function that predicts prognosis.",
      claims: ["GI-ALD-004"],
    },
    {
      id: "cirrhosis",
      kind: "complication",
      label: "Cirrhosis",
      from: [
        { id: "steatosis", verb: "with continued drinking, scars", type: "risk" },
        { id: "hepatitis", verb: "heals with fibrosis", type: "risk" },
      ],
      why: "Continued injury drives fibrosis; NICE recommends retesting for cirrhosis every 2 years in alcohol-related liver disease.",
      claims: ["GI-ALD-002"],
    },
    {
      id: "wernicke",
      kind: "complication",
      label: "Thiamine deficiency: Wernicke encephalopathy",
      from: [{ id: "alcohol", verb: "with poor diet depletes thiamine", type: "risk" }],
      why: {
        beginner: "Heavy drinking with poor eating can use up vitamin B1, harming the brain.",
        student: "Poor intake and absorption deplete thiamine. Wernicke encephalopathy (confusion, ataxia, eye movement abnormalities) needs parenteral thiamine.",
      },
      claims: ["GI-ALD-005"],
    },
  ],
  mindMap: [
    { label: "Spectrum", items: ["Fatty liver", "Alcohol-related hepatitis", "Cirrhosis", "HCC"] },
    { label: "Clues", items: ["AST higher than ALT", "Raised GGT", "Raised MCV", "Tender hepatomegaly"] },
    { label: "Assessment", items: ["Exclude other causes", "Discriminant function", "Elastography", "Specialist referral"] },
    { label: "Treatment", items: ["Abstinence and alcohol support", "Nutrition", "Thiamine", "Corticosteroids if severe hepatitis", "Transplant assessment"] },
    { label: "Withdrawal", items: ["Benzodiazepine or carbamazepine", "Symptom-triggered regimen", "Lorazepam for delirium tremens"] },
  ],
  presentation: {
    symptoms: [
      { text: "Yellow skin and eyes", node: "jaundice", presents: ["jaundice"] },
      { text: "Right upper abdominal pain", node: "hepatitis", presents: ["abdominal-pain"] },
      { text: "Loss of appetite and weight", node: "alcohol", presents: ["weight-loss"] },
      { text: "Confusion or unsteady walking", node: "wernicke" },
    ],
    signs: [
      { text: "Tender, enlarged liver", node: "hepatitis", presents: ["organomegaly"] },
      { text: "Fever", node: "hepatitis" },
      { text: "Signs of cirrhosis", node: "cirrhosis", presents: ["abdominal-distension"] },
    ],
    labs: [
      { text: "AST greater than ALT, raised GGT and MCV", node: "ast" },
      { text: "Raised bilirubin and prothrombin time", node: "jaundice" },
      { text: "Raised white cell count", node: "hepatitis" },
    ],
  },
  investigations: {
    initial: [
      { test: "Liver tests, clotting, full blood count, renal function", shows: "Pattern of injury, liver function, white count, kidney function.", node: "ast" },
      { test: "Exclude other causes: viral serology, autoantibodies, ferritin, ultrasound", shows: "NICE asks for other causes to be excluded in harmful drinkers with abnormal liver tests.", claims: ["GI-ALD-002"] },
      { test: "Infection screen", shows: "Infection must be treated before corticosteroids.", claims: ["GI-ALD-004"] },
    ],
    confirmatory: [
      {
        test: "Maddrey discriminant function",
        shows: {
          beginner: "A score from clotting time and bilirubin that shows how severe the hepatitis is.",
          student: "4.6 x (prothrombin time minus control, in seconds) + bilirubin in mg/dL (bilirubin in micromol/L divided by 17). A score of 32 or more defines severe disease.",
        },
        node: "jaundice",
        claims: ["GI-ALD-004"],
      },
      { test: "Transient elastography", shows: "For cirrhosis in alcohol-related liver disease and in heavy drinkers above NICE's thresholds.", node: "cirrhosis", claims: ["GI-ALD-002"] },
    ],
    definitive: [{ test: "Liver biopsy if needed", shows: "Considered to investigate ALD, and to confirm severe alcohol-related hepatitis needing corticosteroids, after discussing risks.", claims: ["GI-ALD-003"] }],
  },
  management: {
    immediate: [
      { action: "Thiamine: parenteral for suspected Wernicke encephalopathy, or for malnourished or decompensated harmful drinkers admitted with acute illness", claims: ["GI-ALD-005"] },
      { action: "Manage acute withdrawal: benzodiazepine or carbamazepine, symptom-triggered in hospital", claims: ["GI-ALD-006"] },
      { action: "Assess nutrition and give support, considering nasogastric feeding", claims: ["GI-ALD-007"] },
    ],
    firstLine: [
      { action: "Refer to a specialist experienced in alcohol-related liver disease", claims: ["GI-ALD-002"] },
      { action: "Support abstinence and give contact details for alcohol services", claims: ["GI-ALD-006"] },
    ],
    definitive: [
      {
        action: "Severe alcohol-related hepatitis (discriminant function 32 or more): offer corticosteroids only after treating infection and bleeding and controlling renal impairment",
        detail: "Explain that they improve survival at 1 month but not at 3 months to 1 year, and increase serious infections in the first 3 months.",
        claims: ["GI-ALD-004"],
      },
    ],
    escalation: [
      { action: "Still decompensated after best management and 3 months' abstinence: refer for transplant assessment if otherwise suitable", claims: ["GI-ALD-008"] },
      { action: "Retest for cirrhosis every 2 years", claims: ["GI-ALD-002"] },
    ],
  },
  reasoning: [
    { answer: "The liver oxidises alcohol to acetaldehyde and acetate, generating NADH." },
    { answer: "Heavy drinking shifts liver chemistry toward fat and injures cells, recruiting inflammation." },
    { answer: "Steatosis is silent; hepatitis causes jaundice, fever and tender liver; continued injury causes cirrhosis." },
    { answer: "Heavy drinking history, AST greater than ALT, raised GGT and MCV, jaundice, other causes excluded." },
    { answer: "Viral hepatitis, MASLD, drug-induced injury, biliary obstruction, sepsis." },
    { answer: "Recent heavy drinking with fever and leucocytosis suggests alcohol-related hepatitis, but infection must be excluded." },
    { answer: "Thiamine, withdrawal management, nutrition, specialist referral, and corticosteroids only for severe hepatitis after infection is treated." },
    { answer: "Do not start steroids with untreated infection; do not miss Wernicke encephalopathy." },
  ],
  twist: {
    change: "Same woman, but blood cultures grow Escherichia coli.",
    consequence: "Corticosteroids should wait until the infection is effectively treated. NICE lists treating active infection as a condition before steroids.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why heavy drinking makes the liver fatty.",
      prompt: "Link alcohol metabolism to fat handling.",
      keyPoints: ["Alcohol oxidation generates NADH", "High NADH favours fat synthesis", "High NADH blocks fatty acid oxidation", "Fat accumulates in hepatocytes", "Reversible with abstinence"],
      model: "Oxidising alcohol produces large amounts of NADH. A high NADH:NAD+ ratio drives fatty acid and triglyceride synthesis and inhibits beta-oxidation, so fat accumulates. Without alcohol the ratio normalises and steatosis can resolve.",
      rule: "Alcohol's chemistry tilts the liver towards storing fat.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man who drinks heavily is confused, cannot walk in a straight line and has nystagmus.",
      prompt: "What must be treated immediately, and how?",
      keyPoints: ["Wernicke encephalopathy", "Thiamine deficiency", "Parenteral thiamine for at least 5 days unless excluded", "Then oral thiamine"],
      model: "Suspected Wernicke encephalopathy. Give parenteral thiamine for at least 5 days unless it is excluded, followed by oral thiamine.",
      answerLabel: "Wernicke encephalopathy",
      rule: "Confusion plus ataxia plus eye signs in a drinker: thiamine now.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman with suspected alcohol-related hepatitis has prothrombin time 9 seconds above control and bilirubin 255 micromol/L.",
      lead: "What is her approximate discriminant function and what does it mean?",
      options: [
        { text: "About 56: severe", why: "Correct. 4.6 x 9 = 41.4, plus 255/17 = 15, total about 56; 32 or more is severe." },
        { text: "About 26: not severe", why: "Bilirubin must be converted (divide micromol/L by 17) and added.", errorType: "reading" },
        { text: "About 296: severe", why: "Bilirubin was not converted to mg/dL.", errorType: "reading" },
        { text: "Cannot be calculated without albumin", why: "Albumin is not part of the formula.", errorType: "knowledge" },
        { text: "About 56: mild", why: "The threshold for severe is 32.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "DF = 4.6 x (PT minus control) + bilirubin (mg/dL). NICE gives the conversion: divide micromol/L by 17.",
      rule: "DF 32 or more: severe alcohol-related hepatitis.",
    },
    q4: {
      kind: "management",
      stem: "A man with severe alcohol-related hepatitis (discriminant function 48) has an untreated chest infection and an upper GI bleed.",
      lead: "What should happen before corticosteroids?",
      options: [
        { text: "Treat the infection and the bleeding, and control any renal impairment", why: "Correct. NICE sets these conditions." },
        { text: "Start prednisolone now", why: "Steroids raise serious infection risk; treat first.", errorType: "sequencing" },
        { text: "Never use steroids in alcohol-related hepatitis", why: "They are offered for severe disease when conditions are met.", errorType: "knowledge" },
        { text: "Liver transplant now", why: "Not at this stage.", errorType: "application" },
        { text: "Wait 3 months of abstinence", why: "That is for transplant referral, not steroids.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "CG100 1.3.3.1: offer corticosteroids only after treating infection or GI bleeding, controlling renal impairment and discussing benefits and risks.",
      rule: "Clean up infection and bleeding before steroids.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A man who drinks 60 units a week has ALT 210 U/L and AST 90 U/L, with a positive hepatitis B surface antigen.",
      lead: "Which statement is most accurate?",
      options: [
        { text: "Alcohol and hepatitis B may both be contributing; both need addressing", why: "Correct. NICE asks for other causes to be excluded, and they can coexist." },
        { text: "This is alcohol only because he drinks heavily", why: "Other causes must be excluded; one is present.", errorType: "application" },
        { text: "Hepatitis B only, so alcohol is irrelevant", why: "Alcohol still harms the liver and adds to risk.", errorType: "application" },
        { text: "The ALT pattern proves alcohol", why: "ALT greater than AST is more typical of viral injury.", errorType: "reading" },
        { text: "No action until liver tests normalise", why: "Both causes need management.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Exclude alternative causes in harmful drinkers with abnormal liver tests (CG100 1.3.1.1).",
      rule: "A drinker can also have another liver disease.",
    },
  },
  levels: {
    "Sustained harmful drinking": { beginner: "Drinking too much for a long time" },
    "Alcohol metabolism shifts liver chemistry": { beginner: "Breaking down alcohol upsets the liver's chemistry" },
    "Fatty liver": { beginner: "Fat builds up in the liver" },
    "Alcohol-related hepatitis": { beginner: "The liver becomes inflamed" },
    "AST higher than ALT, raised GGT and MCV": { beginner: "A typical pattern in blood tests" },
    "Jaundice and coagulopathy": { beginner: "Yellowing and slow clotting" },
    Cirrhosis: { beginner: "Severe scarring" },
    "Thiamine deficiency: Wernicke encephalopathy": { beginner: "Low vitamin B1 harming the brain" },
    "Oxidising alcohol produces NADH and acetaldehyde, which favour fat synthesis, block fat burning and damage proteins and mitochondria.": {
      advanced: "Acetaldehyde forms protein adducts that are immunogenic and impair microtubules (hence Mallory-Denk bodies and hepatocyte ballooning). CYP2E1 induction generates reactive oxygen species and lipid peroxidation.",
    },
    "In alcohol-related injury AST is often higher than ALT, and gamma-glutamyl transferase and mean cell volume are raised. None of these alone proves alcohol is the cause.": {
      advanced: "ALT synthesis needs pyridoxal 5'-phosphate, which is often depleted in heavy drinkers, and AST is also released from mitochondria damaged by alcohol. An AST:ALT ratio above 2 is suggestive but not specific; it also rises in cirrhosis of any cause.",
    },
  },
  enquiry: {
    opening: "Alcohol is a known cause, yet who gets sick, and why steroids help only briefly, remain open questions.",
    questions: [
      {
        question: "Why do corticosteroids improve survival at 1 month but not at 3 months to a year?",
        status: "debated",
        answer: {
          beginner: "Steroids calm the inflammation, but they also raise infection risk, and many people start drinking again.",
          student: "Short-term benefit from reducing inflammation may be cancelled by infections and by later events such as relapse to drinking.",
          advanced: "The balance between reduced inflammation and impaired immunity may explain the pattern; non-response by day 7 (for example by the Lille score) identifies people unlikely to benefit.",
        },
        claims: ["GI-ALD-004"],
      },
      {
        question: "Why do only some heavy drinkers develop alcohol-related hepatitis?",
        status: "emerging",
        answer: {
          beginner: "Genes, sex, diet and drinking pattern all seem to matter.",
          student: "Women develop liver injury at lower intakes. Obesity, genetics and binge patterns also modify risk.",
          advanced: "PNPLA3 variants, the gut microbiome and endotoxin load are active areas of research.",
        },
      },
    ],
  },
  sources: [S.cg100, S.ng50, S.textbook],
  claims: [
    { id: "GI-ALD-001", text: "Harmful drinking: 35 units a week or more for women, 50 or more for men; hazardous: more than 14 but less than these.", source: "nice-cg100", locator: "Terms used in this guideline", review: "unreviewed" },
    { id: "GI-ALD-002", text: "Exclude other causes in harmful drinkers with abnormal liver tests; refer to a specialist; transient elastography in alcohol-related liver disease and heavy drinkers; retest every 2 years.", source: "nice-cg100", locator: "Recommendations 1.3.1.1 and 1.3.1.2; NG50 1.1.3 and 1.1.10", review: "unreviewed" },
    { id: "GI-ALD-003", text: "Consider liver biopsy for ALD, discussing risks; consider biopsy to confirm severe alcohol-related hepatitis needing corticosteroids.", source: "nice-cg100", locator: "Recommendations 1.3.1.3 to 1.3.1.5", review: "unreviewed" },
    { id: "GI-ALD-004", text: "Corticosteroids for severe alcohol-related hepatitis with discriminant function 32 or more only after treating infection or GI bleeding and controlling renal impairment; improve 1-month survival, not 3-month to 1-year, increase serious infections. DF formula with bilirubin conversion (divide by 17).", source: "nice-cg100", locator: "Recommendation 1.3.3.1; Terms used in this guideline", review: "unreviewed" },
    { id: "GI-ALD-005", text: "Thiamine for people at high risk of or with suspected Wernicke's encephalopathy; parenteral for suspected WE for at least 5 days; prophylactic parenteral then oral for malnourished or decompensated drinkers attending ED or admitted.", source: "nice-cg100", locator: "Recommendations 1.2.1.1 to 1.2.1.4", review: "unreviewed" },
    { id: "GI-ALD-006", text: "Acute withdrawal: consider a benzodiazepine or carbamazepine; symptom-triggered regimen in hospital; information on alcohol support services.", source: "nice-cg100", locator: "Recommendations 1.1.3.1, 1.1.3.3 and 1.1.3.4", review: "unreviewed" },
    { id: "GI-ALD-007", text: "Assess nutritional requirements in acute alcohol-related hepatitis; offer support and consider nasogastric feeding.", source: "nice-cg100", locator: "Recommendation 1.3.4.1", review: "unreviewed" },
    { id: "GI-ALD-008", text: "Refer for transplant assessment if still decompensated after best management and 3 months' abstinence and otherwise suitable.", source: "nice-cg100", locator: "Recommendation 1.3.2.1", review: "unreviewed" },
    { id: "GI-ALD-010", text: "Mechanism: ADH, CYP2E1, NADH ratio, acetaldehyde, Kupffer cells and endotoxin, AST:ALT ratio, GGT and MCV.", source: "physiology-text", review: "unreviewed" },
  ],
};
