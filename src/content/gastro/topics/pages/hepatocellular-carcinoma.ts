import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Hepatocellular carcinoma. Teaching draft, not clinically reviewed.
 * NICE NG50 1.3 (re-read 2026-12-17), NG12 1.2.11, CKS hepatitis B and C summaries.
 * Diagnosis and treatment details rest on textbook teaching (check pending).
 */
export const hepatocellularCarcinoma: TopicPage = {
  slug: "hepatocellular-carcinoma",
  vignette: {
    text:
      "A 63-year-old man with alcohol-related cirrhosis has been well for 2 years. He missed his last two liver ultrasound appointments. Now he has lost 7 kg, his abdomen is swelling and he has a dull ache under his right ribs. His alpha-fetoprotein, previously normal, is markedly raised.",
    question: "Why does a scarred liver grow cancer, and why scan it every 6 months?",
    reveal:
      "Hepatocellular carcinoma. Years of injury and regeneration in a cirrhotic liver accumulate mutations in dividing hepatocytes. Early tumours cause no symptoms, so NICE offers ultrasound (with or without AFP) every 6 months to people with cirrhosis, to find tumours while they are still treatable.",
  },
  summary: {
    beginner:
      "Hepatocellular carcinoma is the main type of cancer that starts in the liver. It usually grows in a liver already scarred by cirrhosis or long-term hepatitis. It often causes no symptoms until late, so people with cirrhosis have regular scans.",
    student:
      "HCC is a primary malignancy of hepatocytes, most often arising in cirrhosis (alcohol, MASLD, hepatitis C) or chronic hepatitis B (which can cause HCC even without cirrhosis). Early disease is silent; late features include weight loss, right upper quadrant pain, a mass, and decompensation of known cirrhosis. NICE: 6-monthly ultrasound with or without AFP for people with cirrhosis without hepatitis B, not for those receiving end of life care. Diagnosis is usually by multiphase contrast CT or MRI; treatment depends on tumour burden, liver function and fitness (resection, transplant, ablation, transarterial chemoembolisation, systemic therapy).",
    advanced:
      "HCC is one of few cancers often diagnosed on imaging alone: arterial phase hyperenhancement with portal venous washout reflects the shift of blood supply from portal vein to hepatic artery. Treatment allocation uses staging systems that weigh tumour size and number against liver function (for example Child-Pugh), because the liver that must survive treatment is itself diseased.",
  },
  normal: {
    beginner: "Healthy liver cells rarely divide, but they can regrow when part of the liver is damaged.",
    student:
      "Hepatocytes are normally quiescent but re-enter the cell cycle after injury. The liver receives about three-quarters of its blood from the portal vein and a quarter from the hepatic artery.",
    advanced: "Repeated cycles of necrosis and regeneration increase the number of cell divisions in which DNA errors can arise, especially with oxidative stress and telomere shortening.",
  },
  keyPoints: [
    "Most HCC arises in cirrhosis; hepatitis B can cause HCC without cirrhosis.",
    "Cirrhosis without hepatitis B: ultrasound with or without AFP every 6 months.",
    "No surveillance for people receiving end of life care.",
    "New decompensation in stable cirrhosis: think HCC.",
    "Upper abdominal mass consistent with an enlarged liver: consider urgent ultrasound.",
  ],
  mechanism: [
    {
      id: "injury",
      kind: "trigger",
      label: "Chronic liver injury: alcohol, MASLD, hepatitis B or C",
      why: {
        beginner: "Years of damage from alcohol, fat or viruses.",
        student: "Chronic hepatitis B and C and cirrhosis from any cause are major risks; CKS lists HCC as a complication of chronic hepatitis B and C.",
      },
      claims: ["GI-HCC-002", "GI-HCC-010"],
    },
    {
      id: "regeneration",
      kind: "process",
      label: "Repeated necrosis and regeneration",
      from: [{ id: "injury", verb: "drives", type: "causes" }],
      why: "Hepatocytes divide again and again to replace lost cells, often within fibrotic nodules.",
      claims: ["GI-HCC-010"],
    },
    {
      id: "mutation",
      kind: "process",
      label: "Mutations and dysplastic nodules",
      from: [
        { id: "regeneration", verb: "accumulates DNA errors in", type: "causes" },
        { id: "injury", verb: "(hepatitis B) integrates viral DNA into", type: "risk" },
      ],
      predict: "If early tumours cause no symptoms, how would you find them in time?",
      why: "Dysplastic nodules progress to carcinoma; hepatitis B integration can cause cancer without cirrhosis.",
      claims: ["GI-HCC-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Hepatocellular carcinoma with arterial blood supply",
      from: [{ id: "mutation", verb: "becomes", type: "causes" }],
      why: "Tumours recruit hepatic arterial supply, which explains their pattern on contrast imaging.",
      claims: ["GI-HCC-010"],
    },
    {
      id: "silent",
      kind: "lab",
      label: "Silent early tumour found on surveillance",
      from: [{ id: "tumour", verb: "is detectable by", type: "reveals" }],
      why: "6-monthly ultrasound with or without AFP for people with cirrhosis without hepatitis B (hepatitis B has its own guideline).",
      claims: ["GI-HCC-001"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Weight loss, right upper quadrant pain, mass",
      from: [{ id: "tumour", verb: "grows and stretches the capsule", type: "causes" }],
      why: "Late features. A mass consistent with an enlarged liver should prompt urgent ultrasound.",
      claims: ["GI-HCC-003"],
    },
    {
      id: "decomp",
      kind: "complication",
      label: "Decompensation: ascites, jaundice, variceal bleeding",
      from: [{ id: "tumour", verb: "replaces liver and invades the portal vein", type: "worsens" }],
      why: "Loss of functioning liver and portal vein thrombosis tip a compensated liver into failure.",
      claims: ["GI-HCC-010"],
    },
  ],
  mindMap: [
    { label: "Risks", items: ["Cirrhosis (any cause)", "Hepatitis B (even without cirrhosis)", "Hepatitis C", "Alcohol", "MASLD"] },
    { label: "Features", items: ["Often none", "Weight loss", "RUQ pain", "Hepatomegaly", "New decompensation"] },
    { label: "Tests", items: ["Ultrasound every 6 months", "AFP", "Multiphase CT or MRI", "Biopsy if imaging unclear"] },
    { label: "Treatment", items: ["Resection", "Transplant", "Ablation", "TACE", "Systemic therapy", "Palliative care"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weight loss", node: "symptoms", presents: ["weight-loss"] },
      { text: "Right upper quadrant pain", node: "symptoms", presents: ["abdominal-pain"] },
      { text: "Abdominal swelling", node: "decomp", presents: ["abdominal-distension"] },
    ],
    signs: [
      { text: "Enlarged, irregular liver or mass", node: "symptoms", presents: ["organomegaly", "abdominal-mass"], claims: ["GI-HCC-003"] },
      { text: "Ascites, jaundice", node: "decomp", presents: ["jaundice"] },
    ],
    labs: [
      { text: "Raised alpha-fetoprotein (not always)", node: "tumour", claims: ["GI-HCC-001"] },
      { text: "Worsening LFTs and INR", node: "decomp" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Liver ultrasound every 6 months, with or without AFP",
        shows: {
          beginner: "Regular scans look for small tumours before they cause symptoms.",
          student: "NG50 surveillance for people with cirrhosis who do not have hepatitis B; not for people receiving end of life care.",
        },
        node: "silent",
        claims: ["GI-HCC-001"],
      },
    ],
    confirmatory: [
      { test: "Multiphase contrast CT or MRI", shows: "Arterial enhancement with washout suggests HCC (criteria not checked here).", node: "tumour" },
    ],
    definitive: [
      { test: "Biopsy when imaging is not diagnostic; staging including liver function", shows: "Guides treatment choice.", node: "tumour" },
    ],
  },
  management: {
    immediate: [
      { action: "Refer people with cirrhosis complications or high risk to a specialist hepatology centre", claims: ["GI-HCC-001"] },
    ],
    firstLine: [
      { action: "Specialist multidisciplinary decision based on tumour burden, liver function and fitness", claims: ["GI-HCC-010"] },
    ],
    definitive: [
      { action: "Curative options for early disease: resection, ablation or transplant", claims: ["GI-HCC-010"] },
      { action: "Intermediate or advanced: transarterial chemoembolisation or systemic therapy per NICE appraisals", claims: ["GI-HCC-010"] },
    ],
    escalation: [
      { action: "Advanced disease with poor liver function: palliative care; surveillance is not offered at end of life", claims: ["GI-HCC-001"] },
      { action: "Prevention: hepatitis B vaccination, treating hepatitis B and C, reducing alcohol", claims: ["GI-HCC-002"] },
    ],
  },
  reasoning: [
    { answer: "Hepatocytes are usually quiescent; the liver has dual portal and arterial supply." },
    { answer: "Chronic injury drives cycles of regeneration that accumulate mutations and form dysplastic nodules." },
    { answer: "Early tumours are silent; late tumours cause pain, weight loss and decompensation." },
    { answer: "Known cirrhosis or hepatitis B, new mass on surveillance, raised AFP, new decompensation." },
    { answer: "Liver metastases, regenerative or dysplastic nodules, haemangioma, cholangiocarcinoma." },
    { answer: "Missed surveillance, weight loss or sudden decompensation in stable cirrhosis." },
    { answer: "Imaging, staging with liver function, specialist MDT for curative or palliative treatment." },
    { answer: "Surveillance only helps if the person could have treatment; not at end of life." },
  ],
  twist: {
    change: "A 38-year-old man with chronic hepatitis B and no cirrhosis has a 4 cm liver lesion.",
    consequence: "Hepatitis B can cause HCC without cirrhosis because viral DNA integrates into hepatocytes. Surveillance for hepatitis B follows NICE's separate chronic hepatitis B guideline.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why HCC usually develops in a cirrhotic liver.",
      prompt: "Think about cell division.",
      keyPoints: ["Chronic injury kills hepatocytes", "Survivors divide repeatedly to regenerate", "Each division risks DNA errors", "Mutations accumulate into dysplasia and cancer"],
      model: "Chronic injury repeatedly kills hepatocytes, and the survivors divide again and again to regenerate. Each division carries a chance of DNA error, and inflammation adds oxidative damage, so mutations accumulate in regenerative nodules until some become malignant.",
      rule: "More regeneration, more mutations.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with compensated hepatitis C cirrhosis suddenly develops ascites and weight loss after years of stability.",
      prompt: "What must you exclude?",
      keyPoints: ["New decompensation in stable cirrhosis", "HCC is a common trigger", "Imaging and AFP", "Also portal vein thrombosis"],
      model: "Hepatocellular carcinoma, which can trigger decompensation by replacing liver tissue and invading the portal vein. Arrange imaging and AFP.",
      answerLabel: "Hepatocellular carcinoma",
      rule: "New decompensation: look for cancer.",
    },
    q3: {
      kind: "investigation",
      stem: "A man has alcohol-related cirrhosis without hepatitis B.",
      lead: "What HCC surveillance does NICE recommend?",
      options: [
        { text: "Ultrasound with or without AFP every 6 months", why: "Correct. NG50 1.3.1." },
        { text: "CT every 3 months", why: "Not the recommended surveillance.", errorType: "knowledge" },
        { text: "AFP alone yearly", why: "Ultrasound is the core test.", errorType: "knowledge" },
        { text: "No surveillance", why: "Surveillance is offered unless receiving end of life care.", errorType: "application" },
        { text: "Liver biopsy every year", why: "Not a surveillance method.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "For people with hepatitis B, see NICE's chronic hepatitis B guideline.",
      rule: "Cirrhosis: scan every 6 months.",
    },
    q4: {
      kind: "management",
      stem: "A man with cirrhosis is receiving end of life care for another illness.",
      lead: "Should HCC surveillance continue?",
      options: [
        { text: "No: do not offer surveillance at end of life", why: "Correct. NG50 1.3.2." },
        { text: "Yes, every 6 months", why: "Finding a tumour would not change care.", errorType: "application" },
        { text: "Yes, every 3 months", why: "Not indicated.", errorType: "threshold" },
        { text: "Only AFP", why: "Still surveillance; not indicated.", errorType: "reading" },
        { text: "Refer for transplant", why: "Not appropriate.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Surveillance only makes sense if treatment would follow.",
      rule: "Test only if you would act.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which person is at risk of HCC even without cirrhosis?",
      lead: "Choose one.",
      options: [
        { text: "A man with chronic hepatitis B", why: "Correct. Viral DNA integration can cause HCC without cirrhosis." },
        { text: "A woman with gallstones", why: "Not a risk for HCC.", errorType: "knowledge" },
        { text: "A man with IBS", why: "Not a risk.", errorType: "knowledge" },
        { text: "A woman with Gilbert syndrome", why: "Benign; no risk.", errorType: "knowledge" },
        { text: "A man with haemorrhoids", why: "Not a risk.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Hepatitis B has its own surveillance guidance.",
      rule: "Hepatitis B can skip the cirrhosis step.",
    },
  },
  levels: {
    "Chronic liver injury: alcohol, MASLD, hepatitis B or C": { beginner: "Years of liver damage" },
    "Repeated necrosis and regeneration": { beginner: "Cells die and regrow again and again" },
    "Mutations and dysplastic nodules": { beginner: "Gene faults build up" },
    "Hepatocellular carcinoma with arterial blood supply": { beginner: "Liver cancer forms" },
    "Silent early tumour found on surveillance": { beginner: "Found early on a scan" },
    "Weight loss, right upper quadrant pain, mass": { beginner: "Weight loss, pain and a lump" },
    "Decompensation: ascites, jaundice, variceal bleeding": { beginner: "The liver starts to fail" },
  },
  enquiry: {
    opening: "Liver cancer from fatty liver disease is rising, sometimes without cirrhosis. Surveillance rules were built for a different pattern.",
    questions: [
      {
        question: "Should people with MASLD but no cirrhosis be scanned for liver cancer?",
        status: "debated",
        answer: {
          beginner: "Some get liver cancer without severe scarring, but they are too many to scan everyone.",
          student: "HCC occurs in non-cirrhotic MASLD, but absolute risk per person is low, so routine surveillance is not cost-effective on current evidence.",
          advanced: "Risk scores combining age, diabetes, fibrosis markers and genetics (for example PNPLA3) are being developed to target surveillance.",
        },
        discriminate: "Would a risk score identify a small group whose cancer rate justifies scanning?",
        limits: "Ultrasound performs worse in people with obesity.",
      },
    ],
  },
  sources: [S.ng50, S.ng12, S.cksHepB, S.textbook],
  claims: [
    { id: "GI-HCC-001", text: "Refer people with or at high risk of complications of cirrhosis to a specialist hepatology centre; offer ultrasound with or without AFP every 6 months for HCC surveillance in cirrhosis without hepatitis B; do not offer surveillance at end of life; hepatitis B surveillance per chronic hepatitis B guideline.", source: "nice-ng50", locator: "Recommendations 1.2.1, 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GI-HCC-002", text: "Chronic hepatitis B can progress to cirrhosis with increased risk of hepatocellular cancer; hepatitis B immunisation for infants and high-risk groups.", source: "cks-hepatitis-b", locator: "Summary", review: "unreviewed" },
    { id: "GI-HCC-003", text: "Consider an urgent direct access ultrasound to assess for liver cancer in people with an upper abdominal mass consistent with an enlarged liver.", source: "nice-ng12", locator: "Recommendation 1.2.11", review: "unreviewed" },
    { id: "GI-HCC-010", text: "Mechanism and treatment overview: regeneration and mutation, HBV integration, arterial supply and washout imaging, resection, ablation, transplant, TACE, systemic therapy chosen by tumour burden and liver function.", source: "physiology-text", review: "unreviewed" },
  ],
};
