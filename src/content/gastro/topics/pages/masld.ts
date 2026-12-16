import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Metabolic dysfunction-associated steatotic liver disease (MASLD). Teaching draft, not clinically reviewed.
 * NICE NG49 (updated 31 July 2026) and NG50 read on 2026-12-16.
 */
export const masld: TopicPage = {
  slug: "masld",
  vignette: {
    text:
      "A 51-year-old man with type 2 diabetes and hypertension has an ultrasound for gallstone symptoms. It reports a bright, fatty liver. His ALT is 48 U/L. He drinks 6 units of alcohol a week and feels well. BMI 33.",
    question: "Is the fat in his liver harmless, and what single question decides what happens next?",
    reveal:
      "MASLD. The fat itself matters less than whether it has led to advanced fibrosis, which predicts liver outcomes. NICE recommends testing for advanced fibrosis, with the ELF test to be considered.",
  },
  summary: {
    beginner:
      "Fat can build up in the liver in people with diabetes, extra weight or high blood pressure. Most people never have liver problems from it, but in some it causes inflammation and scarring.",
    student:
      "MASLD is steatosis in people with at least one cardiometabolic risk factor, without another cause such as significant alcohol use. It ranges from simple steatosis to steatohepatitis (MASH), fibrosis and cirrhosis. NICE recommends testing everyone with MASLD for advanced fibrosis, and lifestyle change as the core treatment.",
    advanced:
      "The renaming from NAFLD to MASLD defines the condition by positive metabolic criteria rather than by exclusion of alcohol. People with metabolic risk who also drink more are classified separately (MetALD). Cardiovascular disease, not liver disease, is the commonest cause of death in MASLD.",
  },
  normal: {
    beginner: "The liver stores and handles fats, sending them out in the blood packaged as particles.",
    student:
      "Hepatocytes take up fatty acids, make new fat from excess carbohydrate (de novo lipogenesis), burn some in mitochondria, and export the rest as VLDL. Insulin suppresses fat release from adipose tissue.",
    advanced: "Hepatic fat content reflects the balance of fatty acid delivery, de novo lipogenesis, beta-oxidation and VLDL export; insulin resistance tips several of these at once.",
  },
  keyPoints: [
    "More common in type 2 diabetes and metabolic syndrome; take an alcohol history.",
    "Routine liver blood tests cannot rule out MASLD or assess fibrosis.",
    "Offer testing for advanced fibrosis; consider the ELF test. ELF 10.51 or above means advanced fibrosis: refer to hepatology.",
    "ELF below 10.51: retest every 3 years in adults.",
    "Keep taking statins; diet and exercise advice; no omega-3 supplements.",
  ],
  mechanism: [
    {
      id: "insulin",
      kind: "trigger",
      label: "Insulin resistance with excess energy intake",
      why: {
        beginner: "Extra weight around the middle and type 2 diabetes make the body respond poorly to insulin.",
        student: "Visceral adiposity and insulin resistance increase fatty acid release from adipose tissue, and high insulin drives fat production in the liver.",
      },
      claims: ["GI-MASLD-001", "GI-MASLD-010"],
    },
    {
      id: "steatosis",
      kind: "process",
      label: "Fat accumulates in hepatocytes: steatosis",
      from: [{ id: "insulin", verb: "delivers more fatty acid", type: "causes" }],
      why: "Fat inflow and synthesis exceed oxidation and export, so triglyceride accumulates in hepatocytes.",
      claims: ["GI-MASLD-010"],
    },
    {
      id: "mash",
      kind: "process",
      label: "Lipotoxic injury and inflammation: MASH",
      from: [{ id: "steatosis", verb: "stresses cells", type: "risk" }],
      uncertain: true,
      predict: "Most people with a fatty liver never develop scarring. What extra step might push a few towards it?",
      why: {
        beginner: "In some people the fat injures liver cells and causes inflammation.",
        student: "Toxic lipid species, oxidative stress and gut-derived signals injure hepatocytes and trigger inflammation in a minority.",
      },
      claims: ["GI-MASLD-010"],
    },
    {
      id: "fibrosis",
      kind: "process",
      label: "Fibrosis",
      from: [{ id: "mash", verb: "activates stellate cells", type: "causes" }],
      why: "Ongoing injury activates stellate cells; fibrosis stage is the strongest predictor of liver outcomes.",
      claims: ["GI-MASLD-002", "GI-MASLD-010"],
    },
    {
      id: "cirrhosis",
      kind: "complication",
      label: "Cirrhosis and hepatocellular carcinoma",
      from: [{ id: "fibrosis", verb: "can progress to", type: "risk" }],
      why: "Advanced fibrosis can progress to cirrhosis, with its complications and HCC risk; monitoring then follows the cirrhosis guideline.",
      claims: ["GI-MASLD-003"],
    },
    {
      id: "extra",
      kind: "complication",
      label: "Cardiovascular disease, diabetes, CKD",
      from: [{ id: "insulin", verb: "shares the same roots", type: "risk" }],
      why: {
        beginner: "The same problems that put fat in the liver also harm the heart and kidneys.",
        student: "NICE notes MASLD is a risk factor for type 2 diabetes, hypertension and chronic kidney disease, and in type 2 diabetes for atrial fibrillation, myocardial infarction, ischaemic stroke and cardiovascular death.",
      },
      claims: ["GI-MASLD-004"],
    },
    {
      id: "alt",
      kind: "lab",
      label: "Liver enzymes often normal or mildly raised",
      from: [{ id: "steatosis", verb: "may leak a little ALT", type: "reveals" }],
      why: "Enzymes are an unreliable guide: they can be normal even with advanced fibrosis, which is why NICE advises against using routine liver tests to rule MASLD out or assess fibrosis.",
      claims: ["GI-MASLD-001", "GI-MASLD-002"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Type 2 diabetes", "Metabolic syndrome", "Central obesity", "Hypertension", "Dyslipidaemia"] },
    { label: "Spectrum", items: ["Steatosis", "MASH", "Fibrosis", "Cirrhosis", "HCC"] },
    { label: "Tests", items: ["Alcohol history", "ELF test", "Elastography if ELF 10.51 or above", "Ultrasound in children"] },
    { label: "Management", items: ["Diet and physical activity", "Weight management", "Continue statins", "Pioglitazone or vitamin E in specialist care"] },
    { label: "Beyond the liver", items: ["Cardiovascular disease", "Type 2 diabetes", "Chronic kidney disease"] },
  ],
  presentation: {
    symptoms: [{ text: "Usually no symptoms; found on imaging or blood tests", node: "steatosis" }],
    signs: [
      { text: "Central obesity", node: "insulin" },
      { text: "Hepatomegaly", node: "steatosis", presents: ["organomegaly"] },
      { text: "Signs of cirrhosis in advanced disease", node: "cirrhosis", presents: ["jaundice", "abdominal-distension"] },
    ],
    labs: [{ text: "Normal or mildly raised ALT", node: "alt", claims: ["GI-MASLD-001"] }],
  },
  investigations: {
    initial: [
      { test: "Alcohol history", shows: "Rules out alcohol-related liver disease.", claims: ["GI-MASLD-001"] },
      { test: "Liver screen to exclude other causes", shows: "Viral, autoimmune and metabolic causes of steatosis or raised enzymes." },
    ],
    confirmatory: [
      {
        test: "Enhanced liver fibrosis (ELF) test",
        shows: {
          beginner: "A blood test that estimates how much scarring there is.",
          student: "NICE: consider ELF to test for advanced fibrosis in MASLD. A score of 10.51 or above diagnoses advanced fibrosis.",
          advanced: "ELF combines hyaluronic acid, procollagen III amino-terminal peptide and tissue inhibitor of metalloproteinase 1. It measures matrix turnover, so active inflammation elsewhere can affect it.",
        },
        node: "fibrosis",
        claims: ["GI-MASLD-002"],
      },
    ],
    definitive: [
      { test: "Transient elastography or ARFI if ELF is 10.51 or above", shows: "Diagnoses cirrhosis in MASLD with advanced fibrosis.", node: "cirrhosis", claims: ["GI-MASLD-003"] },
      { test: "Liver ultrasound in children and young people", shows: "Used to diagnose MASLD in under 18s with type 2 diabetes or metabolic syndrome who do not misuse alcohol.", claims: ["GI-MASLD-005"] },
    ],
  },
  management: {
    immediate: [{ action: "Explain that most people with MASLD do not develop serious liver disease, and that fibrosis decides the outlook" }],
    firstLine: [
      { action: "Physical activity and diet advice; weight management in line with NICE obesity guidance, whatever the BMI", claims: ["GI-MASLD-006"] },
      { action: "Stay within national alcohol limits", claims: ["GI-MASLD-006"] },
      { action: "Keep taking statins; only consider stopping if liver enzymes double within 3 months of starting", claims: ["GI-MASLD-007"] },
      { action: "Do not offer omega-3 fatty acids", claims: ["GI-MASLD-006"] },
    ],
    definitive: [
      { action: "ELF below 10.51: reassess every 3 years in adults", claims: ["GI-MASLD-002"] },
      { action: "Advanced fibrosis: refer to hepatology; monitor for cirrhosis", claims: ["GI-MASLD-002", "GI-MASLD-003"] },
    ],
    escalation: [
      { action: "Specialist care only: consider pioglitazone or vitamin E for adults with advanced fibrosis, weighing contraindications", claims: ["GI-MASLD-008"] },
      { action: "Address cardiovascular risk, diabetes and kidney disease", claims: ["GI-MASLD-004"] },
    ],
  },
  reasoning: [
    { answer: "The liver balances fat delivery and synthesis against burning and export." },
    { answer: "Insulin resistance increases fat delivery and synthesis; fat accumulates, and in some people injures the liver." },
    { answer: "Steatosis is silent; inflammation leads to fibrosis, which can lead to cirrhosis and HCC." },
    { answer: "Fatty liver on imaging, metabolic risk factors, little alcohol, other causes excluded." },
    { answer: "Alcohol-related liver disease, viral hepatitis, drug-induced steatosis, haemochromatosis." },
    { answer: "Alcohol history separates MASLD from alcohol-related disease; ELF score separates low from high risk of fibrosis." },
    { answer: "Test for advanced fibrosis, lifestyle change, and manage cardiovascular risk." },
    { answer: "Normal enzymes do not mean mild disease; do not stop statins because of a fatty liver." },
  ],
  twist: {
    change: "Same man, but his ELF score comes back at 11.2.",
    consequence: "That is 10.51 or above, so he has advanced fibrosis. Refer to hepatology, assess for cirrhosis with elastography, and monitor in line with the cirrhosis guideline.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how insulin resistance leads to a fatty liver.",
      prompt: "Follow fat into and out of the hepatocyte.",
      keyPoints: ["Insulin normally suppresses fat release from adipose tissue", "In resistance, more fatty acids reach the liver", "High insulin drives de novo lipogenesis", "Inflow exceeds oxidation and VLDL export", "Triglyceride accumulates"],
      model: "Insulin resistance in adipose tissue releases more fatty acids to the liver, while high insulin levels drive the liver to make new fat. When inflow and synthesis exceed what the liver can burn or export as VLDL, triglyceride builds up in hepatocytes.",
      rule: "Fat in, fat made, fat not out: steatosis.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old woman with metabolic syndrome has steatosis on ultrasound, drinks no alcohol, and has a negative liver screen. ELF score is 9.4.",
      prompt: "What does the ELF result mean, and when should it be repeated?",
      keyPoints: ["MASLD", "Below 10.51: unlikely to have advanced fibrosis", "Retest every 3 years in adults", "No interim tests needed", "Lifestyle advice"],
      model: "MASLD without advanced fibrosis. An ELF score below 10.51 means advanced fibrosis is unlikely; reassess every 3 years with no interim tests, and give advice on diet and activity.",
      answerLabel: "MASLD, low risk of advanced fibrosis",
      rule: "ELF below 10.51: reassure and retest in 3 years.",
    },
    q3: {
      kind: "investigation",
      stem: "A man with type 2 diabetes has MASLD. His ALT and AST are normal.",
      lead: "How should advanced fibrosis be assessed?",
      options: [
        { text: "Consider the ELF test", why: "Correct. NICE recommends testing everyone with MASLD for advanced fibrosis and suggests ELF." },
        { text: "No assessment: enzymes are normal", why: "Routine liver tests cannot assess fibrosis in MASLD.", errorType: "reading" },
        { text: "Liver biopsy for everyone", why: "Non-invasive testing comes first.", errorType: "sequencing" },
        { text: "Repeat liver enzymes yearly", why: "Enzymes do not track fibrosis.", errorType: "mechanism" },
        { text: "CT liver", why: "Not a fibrosis test.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "NG49 1.3.1 to 1.3.3: offer testing for advanced fibrosis; consider ELF; do not use routine liver blood tests.",
      rule: "Stage the scar, not the enzyme.",
    },
    q4: {
      kind: "management",
      stem: "A woman with MASLD started atorvastatin 2 months ago. Her ALT has gone from 40 to 52 U/L.",
      lead: "What should happen to the statin?",
      options: [
        { text: "Continue it", why: "Correct. Only consider stopping if enzymes double within 3 months." },
        { text: "Stop it", why: "A small rise is not a reason to stop.", errorType: "threshold" },
        { text: "Halve the dose", why: "No indication.", errorType: "threshold" },
        { text: "Switch to omega-3", why: "Omega-3 is not recommended for MASLD and is not a statin substitute.", errorType: "knowledge" },
        { text: "Refer to hepatology urgently", why: "Not warranted by this change.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "NG49 1.7: people with MASLD should keep taking statins; consider stopping only if liver enzymes double within 3 months.",
      rule: "Fatty liver is not a reason to stop a statin.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man with a fatty liver on ultrasound, BMI 31, drinks 70 units of alcohol a week.",
      lead: "What is the main problem to address?",
      options: [
        { text: "Alcohol-related liver disease", why: "Correct. At this intake alcohol must be addressed; NICE asks for an alcohol history to rule it out before calling it MASLD." },
        { text: "MASLD only", why: "Heavy alcohol use changes the diagnosis and the risk.", errorType: "discrimination" },
        { text: "Viral hepatitis", why: "Should be screened, but the history points to alcohol.", errorType: "application" },
        { text: "No liver disease", why: "Fatty liver plus heavy drinking is liver disease.", errorType: "reading" },
        { text: "Gallstones", why: "Unrelated to the ultrasound finding.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "He also qualifies for transient elastography to look for cirrhosis (men drinking over 50 units a week for several months).",
      rule: "Always take an alcohol history before saying MASLD.",
    },
  },
  levels: {
    "Insulin resistance with excess energy intake": { beginner: "The body responds poorly to insulin" },
    "Fat accumulates in hepatocytes: steatosis": { beginner: "Fat builds up in the liver" },
    "Lipotoxic injury and inflammation: MASH": { beginner: "The fat inflames the liver" },
    Fibrosis: { beginner: "Scarring" },
    "Cirrhosis and hepatocellular carcinoma": { beginner: "Severe scarring and liver cancer" },
    "Cardiovascular disease, diabetes, CKD": { beginner: "Heart, diabetes and kidney problems" },
    "Liver enzymes often normal or mildly raised": { beginner: "Liver blood tests may look normal" },
    "Toxic lipid species, oxidative stress and gut-derived signals injure hepatocytes and trigger inflammation in a minority.": {
      advanced: "The 'multiple parallel hits' model: free fatty acids, ceramides and free cholesterol cause endoplasmic reticulum and mitochondrial stress; endotoxin from a leaky gut activates Kupffer cells; genetic variants (PNPLA3, TM6SF2) change lipid handling. Which hits matter most in an individual is unknown.",
    },
  },
  enquiry: {
    opening: "MASLD is common enough that the important question is not who has fat, but who will be harmed by it.",
    questions: [
      {
        question: "Why does fat in the liver lead to scarring in some people but not others?",
        status: "emerging",
        answer: {
          beginner: "Genes, how much weight is carried around the organs and the gut's bacteria may all play a part.",
          student: "Genetic variants, diabetes, the type of fat stored and inflammation from the gut are thought to decide who progresses.",
          advanced: "PNPLA3 and TM6SF2 variants raise risk of fibrosis independent of obesity; lean MASLD exists, showing that fat distribution and genetics matter as well as BMI.",
        },
      },
      {
        question: "Should every person with type 2 diabetes be checked for liver fibrosis?",
        status: "debated",
        answer: {
          beginner: "Experts disagree about how best to look, and NICE lists better tests as a research need.",
          student: "NICE is aware MASLD is more common in type 2 diabetes but lists the best non-invasive tests for diagnosing MASLD in adults with risk factors as a research question.",
          advanced: "Pathways using FIB-4 then ELF or elastography are used in some services; their cost-effectiveness in UK primary care is still being evaluated.",
        },
        claims: ["GI-MASLD-001"],
      },
    ],
  },
  sources: [S.ng49, S.ng50, S.textbook],
  claims: [
    { id: "GI-MASLD-001", text: "MASLD is more common in type 2 diabetes or metabolic syndrome; take an alcohol history; do not use routine liver blood tests to rule out MASLD.", source: "nice-ng49", locator: "Recommendations 1.1.1 to 1.1.3", review: "unreviewed" },
    { id: "GI-MASLD-002", text: "Offer testing for advanced fibrosis; consider ELF; no routine liver tests for fibrosis; ELF 10.51 or above with MASLD is advanced fibrosis; refer to hepatology; below 10.51 reassess every 3 years (adults), 2 years (children).", source: "nice-ng49", locator: "Recommendations 1.3.1 to 1.3.7", review: "unreviewed" },
    { id: "GI-MASLD-003", text: "Monitor adults with MASLD and advanced fibrosis for cirrhosis in line with NG50; TE or ARFI to diagnose cirrhosis in MASLD with ELF 10.51 or above.", source: "nice-ng49", locator: "Recommendation 1.4.1; NG50 1.1.4", review: "unreviewed" },
    { id: "GI-MASLD-004", text: "MASLD is a risk factor for type 2 diabetes, hypertension and CKD; in type 2 diabetes for AF, MI, ischaemic stroke and cardiovascular death.", source: "nice-ng49", locator: "Recommendations 1.5.1 and 1.5.2", review: "unreviewed" },
    { id: "GI-MASLD-005", text: "Offer liver ultrasound to children and young people with type 2 diabetes or metabolic syndrome who do not misuse alcohol; refer children to paediatric hepatology.", source: "nice-ng49", locator: "Recommendations 1.2.1 to 1.2.3", review: "unreviewed" },
    { id: "GI-MASLD-006", text: "Physical activity and diet advice; consider obesity interventions regardless of BMI; do not offer omega-3; stay within alcohol limits.", source: "nice-ng49", locator: "Recommendations 1.6.1 to 1.6.5", review: "unreviewed" },
    { id: "GI-MASLD-007", text: "People with MASLD taking statins should keep taking them; only consider stopping if liver enzymes double within 3 months of starting.", source: "nice-ng49", locator: "Recommendations 1.7.1 and 1.7.2", review: "unreviewed" },
    { id: "GI-MASLD-008", text: "In secondary or tertiary care only, consider pioglitazone or vitamin E for adults with advanced fibrosis; pioglitazone contraindications include heart failure, bladder cancer and uninvestigated visible haematuria.", source: "nice-ng49", locator: "Recommendations 1.8.1 to 1.8.3", review: "unreviewed" },
    { id: "GI-MASLD-010", text: "Mechanism: insulin resistance, fatty acid flux, de novo lipogenesis, lipotoxicity, stellate cell fibrosis, genetic modifiers.", source: "physiology-text", review: "unreviewed" },
  ],
};
