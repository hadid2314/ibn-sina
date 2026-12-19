import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Ascites, including spontaneous bacterial peritonitis. Teaching draft, not clinically reviewed.
 * NICE NG50 read on 2026-12-16. Paracentesis thresholds and diuretic regimens are not in NG50 and are marked for textbook or BSG checking.
 */
export const ascites: TopicPage = {
  slug: "ascites",
  vignette: {
    text:
      "A 62-year-old man with alcohol-related cirrhosis has a tense, swollen abdomen. Over 2 days he has become drowsy and has a temperature of 37.8 °C, with mild diffuse tenderness. He has no peritonism. Sodium 129 mmol/L, creatinine has risen from 80 to 140 micromol/L.",
    question: "Why does the fluid collect, and why might it be infected even though he barely has abdominal signs?",
    reveal:
      "Ascites from portal hypertension and renal sodium retention, now with suspected spontaneous bacterial peritonitis. Infected ascites often causes few signs; confusion, fever or worsening kidney function may be the only clues. He needs a diagnostic ascitic tap before antibiotics.",
  },
  summary: {
    beginner:
      "Ascites is fluid building up in the belly. In liver scarring it happens because blood backs up behind the liver and the kidneys hold on to salt and water. The fluid can become infected without obvious tummy pain.",
    student:
      "Most ascites in the UK is from cirrhosis. Portal hypertension raises sinusoidal pressure, splanchnic vasodilatation activates sodium retention, and low albumin adds to it. Spontaneous bacterial peritonitis (SBP) is infection of ascites without a surgical source. NICE advises against routine antibiotic prophylaxis for SBP, except in high-risk people, and suggests TIPS for refractory ascites.",
    advanced:
      "The serum-ascites albumin gradient (SAAG) separates portal hypertensive ascites (gradient of 11 g/L or more) from causes such as peritoneal cancer or tuberculosis. SBP arises from bacterial translocation from the gut into a fluid with poor opsonic activity, which is why low ascitic protein raises the risk.",
  },
  normal: {
    beginner: "A thin film of fluid normally lets the gut slide around inside the belly.",
    student:
      "A small volume of peritoneal fluid is produced and reabsorbed through lymphatics. Fluid movement across capillaries depends on hydrostatic and oncotic pressures (Starling forces).",
    advanced: "Hepatic sinusoids are highly permeable to protein, so hepatic lymph is protein-rich, and sinusoidal pressure is a major driver of lymph formation.",
  },
  keyPoints: [
    "Ascites in cirrhosis: portal hypertension plus renal sodium retention.",
    "Do not routinely offer antibiotics to prevent SBP; consider only at high risk (ascitic protein 15 g/L or less, Child-Pugh above 9, or MELD above 16) or when infection would seriously affect care.",
    "Consider TIPS for refractory ascites.",
    "Suspect SBP in anyone with ascites who becomes unwell, confused, febrile or develops kidney injury.",
    "Tap the ascites before starting antibiotics.",
  ],
  mechanism: [
    {
      id: "cirrhosis",
      kind: "trigger",
      label: "Cirrhosis with portal hypertension",
      why: {
        beginner: "A scarred liver makes blood back up in the gut's veins.",
        student: "Raised intrahepatic resistance increases sinusoidal and portal pressure.",
      },
      claims: ["GI-ASC-010"],
    },
    {
      id: "vasodilate",
      kind: "process",
      label: "Splanchnic vasodilatation lowers effective blood volume",
      from: [{ id: "cirrhosis", verb: "releases vasodilators such as nitric oxide", type: "causes" }],
      why: "Gut arteries dilate, so the circulation 'feels' underfilled even though total body water is high.",
      claims: ["GI-ASC-010"],
    },
    {
      id: "raas",
      kind: "compensation",
      label: "Kidneys retain sodium and water",
      from: [{ id: "vasodilate", verb: "activates renin-angiotensin-aldosterone", type: "compensates" }],
      predict: "If the kidneys sense too little volume and keep retaining salt, where does the extra fluid go?",
      why: {
        beginner: "The kidneys think the body is short of fluid and hold on to salt and water.",
        student: "Renin-angiotensin-aldosterone, sympathetic activity and vasopressin increase sodium and water retention. Vasopressin causes dilutional hyponatraemia.",
      },
      claims: ["GI-ASC-010"],
    },
    {
      id: "leak",
      kind: "process",
      label: "Fluid leaks into the peritoneal cavity",
      from: [
        { id: "cirrhosis", verb: "raises sinusoidal pressure", type: "causes" },
        { id: "raas", verb: "expands volume", type: "worsens" },
      ],
      why: "High sinusoidal pressure forms lymph faster than it drains; retained sodium and water keep supplying it. Low albumin lowers oncotic pressure and adds to it.",
      claims: ["GI-ASC-010"],
    },
    {
      id: "distension",
      kind: "sign",
      label: "Abdominal distension, shifting dullness",
      from: [{ id: "leak", verb: "accumulates", type: "causes" }],
      why: "Fluid collects in dependent areas; shifting dullness is detectable once there is a moderate volume.",
    },
    {
      id: "sbp",
      kind: "complication",
      label: "Spontaneous bacterial peritonitis",
      from: [{ id: "leak", verb: "provides a medium for gut bacteria", type: "risk" }],
      why: {
        beginner: "Germs from the gut can get into the fluid and infect it.",
        student: "Gut bacteria translocate into ascites, which has little protein and complement to fight them. Risk is higher with low ascitic protein and severe liver disease.",
      },
      claims: ["GI-ASC-001"],
    },
    {
      id: "hrs",
      kind: "complication",
      label: "Kidney injury and encephalopathy",
      from: [
        { id: "sbp", verb: "worsens vasodilatation", type: "worsens" },
        { id: "raas", verb: "constricts renal vessels", type: "causes" },
      ],
      why: "Infection worsens arterial underfilling; intense renal vasoconstriction causes acute kidney injury, including hepatorenal syndrome. Infection also precipitates encephalopathy.",
      claims: ["GI-ASC-010"],
    },
    {
      id: "refractory",
      kind: "complication",
      label: "Refractory ascites",
      from: [{ id: "raas", verb: "overwhelms diuretics", type: "risk" }],
      why: "When ascites no longer responds to, or cannot tolerate, diuretics, NICE suggests considering TIPS.",
      claims: ["GI-ASC-002"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Cirrhosis", "Peritoneal malignancy", "Heart failure", "Nephrotic syndrome", "Tuberculosis", "Pancreatitis"] },
    { label: "Mechanism", items: ["Portal hypertension", "Splanchnic vasodilatation", "Sodium retention", "Low albumin"] },
    { label: "Tests", items: ["Diagnostic ascitic tap", "Neutrophil count and culture", "SAAG", "Ascitic protein"] },
    { label: "Treatment", items: ["Sodium restriction", "Diuretics", "Large-volume paracentesis with albumin", "TIPS"] },
    { label: "SBP", items: ["Fever or confusion", "AKI", "Antibiotics", "Prophylaxis only if high risk"] },
  ],
  presentation: {
    symptoms: [
      { text: "Swelling of the abdomen, tight clothes, weight gain", node: "distension", presents: ["abdominal-distension"] },
      { text: "Breathlessness from a tense abdomen", node: "distension" },
      { text: "Fever, abdominal pain or new confusion", node: "sbp", presents: ["abdominal-pain"] },
    ],
    signs: [
      { text: "Shifting dullness, fluid thrill if tense", node: "distension" },
      { text: "Stigmata of chronic liver disease", node: "cirrhosis", presents: ["jaundice"] },
      { text: "Mild or absent tenderness in SBP", node: "sbp" },
    ],
    labs: [
      { text: "Hyponatraemia", node: "raas" },
      { text: "Rising creatinine", node: "hrs" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Diagnostic ascitic tap: cell count, culture in blood culture bottles, protein, albumin",
        shows: {
          beginner: "A needle takes a little fluid to check for infection and find the cause.",
          student: "A raised ascitic neutrophil count diagnoses SBP; protein helps judge SBP risk. The commonly used threshold (neutrophils above 250 per mm3) is from specialist guidance not yet checked here.",
        },
        node: "sbp",
        claims: ["GI-ASC-001", "GI-ASC-011"],
      },
      { test: "Renal function and sodium", shows: "Detects kidney injury and dilutional hyponatraemia.", node: "hrs" },
    ],
    confirmatory: [{ test: "Serum-ascites albumin gradient", shows: "A gradient of 11 g/L or more suggests portal hypertension; lower values point to other causes.", node: "leak", claims: ["GI-ASC-011"] }],
    definitive: [{ test: "Ultrasound with Doppler", shows: "Confirms ascites, liver texture, portal vein patency and splenomegaly.", node: "cirrhosis" }],
  },
  management: {
    immediate: [
      { action: "Suspected SBP: diagnostic tap, then antibiotics; follow local microbiological advice", claims: ["GI-ASC-001", "GI-ASC-011"] },
      { action: "Look for and treat precipitants; stop nephrotoxic drugs" },
    ],
    firstLine: [
      { action: "Dietary sodium restriction and an aldosterone antagonist, with a loop diuretic if needed", detail: "Standard regimen from specialist guidance; doses not yet checked against a named source.", claims: ["GI-ASC-011"] },
      { action: "Large-volume paracentesis with albumin replacement for tense ascites", claims: ["GI-ASC-011"] },
    ],
    definitive: [
      { action: "Do not routinely offer antibiotics to prevent SBP", claims: ["GI-ASC-001"] },
      { action: "Consider SBP prophylaxis only at high risk: ascitic protein 15 g/L or less, Child-Pugh score above 9, MELD above 16, or where infection would seriously affect care (such as awaiting transplant or TIPS); continue until ascites resolves", claims: ["GI-ASC-001"] },
    ],
    escalation: [
      { action: "Refractory ascites: consider TIPS", claims: ["GI-ASC-002"] },
      { action: "Refer to a specialist hepatology centre; consider transplant assessment", claims: ["GI-ASC-003"] },
    ],
  },
  reasoning: [
    { answer: "Peritoneal fluid is made and drained in balance; Starling forces govern capillary leak." },
    { answer: "Portal hypertension and splanchnic vasodilatation trigger renal sodium retention; fluid leaks into the peritoneum." },
    { answer: "Distension and shifting dullness; infected fluid causes fever, confusion and kidney injury, often with few abdominal signs." },
    { answer: "Ascites with a gradient of 11 g/L or more in someone with cirrhosis." },
    { answer: "Peritoneal malignancy, heart failure, nephrotic syndrome, tuberculosis." },
    { answer: "A low gradient points away from portal hypertension; fever or confusion points to SBP." },
    { answer: "Diagnostic tap, sodium restriction and diuretics, antibiotics for SBP, TIPS for refractory ascites." },
    { answer: "Do not wait for peritonism to suspect SBP; do not give routine prophylaxis to everyone." },
  ],
  twist: {
    change: "Same man, but the ascitic fluid has a gradient below 11 g/L and malignant cells on cytology.",
    consequence: "The ascites is not from portal hypertension. Peritoneal malignancy changes the investigation (find the primary) and the management.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why someone with cirrhosis retains salt and water even though they are fluid overloaded.",
      prompt: "Think about what the kidneys sense.",
      keyPoints: ["Splanchnic arteries dilate", "Effective arterial blood volume falls", "Kidneys sense underfilling", "RAAS, sympathetic system and vasopressin activate", "Sodium and water are retained and leak into the peritoneum"],
      model: "Vasodilators in the splanchnic circulation lower effective arterial blood volume. The kidneys sense underfilling and activate renin-angiotensin-aldosterone, sympathetic nerves and vasopressin, retaining sodium and water. The extra fluid leaks into the peritoneum because sinusoidal pressure is high.",
      rule: "The kidney responds to effective volume, not total volume.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with cirrhosis and ascites is newly confused, with a temperature of 37.9 °C and a creatinine rise. Her abdomen is barely tender.",
      prompt: "What must be excluded first, and how?",
      keyPoints: ["Spontaneous bacterial peritonitis", "Few abdominal signs are typical", "Diagnostic ascitic tap", "Then antibiotics"],
      model: "Spontaneous bacterial peritonitis. Do a diagnostic ascitic tap for cell count and culture, then start antibiotics.",
      answerLabel: "Spontaneous bacterial peritonitis",
      rule: "Unwell with ascites: tap it.",
    },
    q3: {
      kind: "investigation",
      stem: "A man has new ascites. Serum albumin 30 g/L, ascitic albumin 8 g/L.",
      lead: "What does the result suggest?",
      options: [
        { text: "Portal hypertension, because the gradient is 22 g/L", why: "Correct. A gradient of 11 g/L or more suggests portal hypertension." },
        { text: "Peritoneal malignancy", why: "Malignancy usually gives a low gradient.", errorType: "reading" },
        { text: "Nephrotic syndrome", why: "Usually a low gradient.", errorType: "discrimination" },
        { text: "Infection", why: "The gradient does not diagnose infection; the neutrophil count does.", errorType: "discrimination" },
        { text: "Nothing: the gradient is not useful", why: "It reliably separates portal hypertensive causes.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "SAAG = serum albumin minus ascitic albumin = 22 g/L. This is textbook teaching awaiting source verification.",
      rule: "High gradient: high portal pressure.",
    },
    q4: {
      kind: "management",
      stem: "A man with cirrhosis and moderate ascites has an ascitic protein of 25 g/L, Child-Pugh score 7, MELD 11. He asks whether he should take antibiotics to prevent infection.",
      lead: "What does NICE recommend?",
      options: [
        { text: "Do not routinely offer antibiotic prophylaxis", why: "Correct. He does not meet the high-risk criteria." },
        { text: "Lifelong prophylactic antibiotics", why: "NICE advises against routine prophylaxis.", errorType: "knowledge" },
        { text: "Prophylaxis because he has ascites", why: "Ascites alone is not a high-risk criterion.", errorType: "threshold" },
        { text: "Prophylaxis because his protein is above 15 g/L", why: "Low protein (15 g/L or less) raises risk, not high.", errorType: "reading" },
        { text: "A 7-day course every month", why: "Not a recommended approach.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "NG50 1.8.1 and 1.8.2.",
      rule: "Prophylaxis for SBP only at high risk.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with cirrhosis needs paracentesis every 2 weeks despite maximum tolerated diuretics.",
      lead: "What should be considered?",
      options: [
        { text: "TIPS", why: "Correct. NICE suggests considering TIPS for refractory ascites." },
        { text: "Doubling the diuretics", why: "She is already at maximum tolerated doses.", errorType: "threshold" },
        { text: "Fluid restriction to 500 mL a day", why: "Not a treatment for refractory ascites.", errorType: "knowledge" },
        { text: "Routine SBP prophylaxis", why: "Only if high risk.", errorType: "discrimination" },
        { text: "Stopping all paracentesis", why: "Leaves her uncomfortable and breathless.", errorType: "application" },
      ],
      correct: 0,
      explanation: "NG50 1.10.1. TIPS lowers portal pressure, reducing ascites formation; it can worsen encephalopathy.",
      rule: "Refractory ascites: think TIPS and transplant.",
    },
  },
  levels: {
    "Cirrhosis with portal hypertension": { beginner: "A scarred liver backs up blood" },
    "Splanchnic vasodilatation lowers effective blood volume": { beginner: "Gut blood vessels widen, so the circulation feels empty" },
    "Kidneys retain sodium and water": { beginner: "The kidneys hold on to salt and water" },
    "Fluid leaks into the peritoneal cavity": { beginner: "Fluid leaks into the belly" },
    "Abdominal distension, shifting dullness": { beginner: "A swollen belly" },
    "Spontaneous bacterial peritonitis": { beginner: "The fluid becomes infected" },
    "Kidney injury and encephalopathy": { beginner: "Kidney damage and confusion" },
    "Refractory ascites": { beginner: "Fluid that keeps coming back" },
  },
  enquiry: {
    opening: "Antibiotics to prevent infected ascites were once routine. NICE now advises against that for most people, which raises a fair question.",
    questions: [
      {
        question: "Why does NICE no longer recommend routine antibiotics to prevent SBP?",
        status: "debated",
        answer: {
          beginner: "Because the benefit is uncertain for most people and antibiotics can cause resistance and side effects.",
          student: "NICE restricted prophylaxis to high-risk groups and lists its effectiveness as a key research question.",
          advanced: "Concerns include antibiotic resistance and Clostridioides difficile, while trial evidence for benefit outside high-risk groups is limited. Other guidelines differ, which is why practice varies.",
        },
        claims: ["GI-ASC-001"],
        discriminate: "A randomised trial of prophylaxis versus none in defined risk groups, measuring SBP, resistance and survival.",
      },
    ],
  },
  sources: [S.ng50, S.textbook],
  claims: [
    { id: "GI-ASC-001", text: "Do not routinely offer antibiotics to prevent SBP; consider only at high risk (ascitic protein 15 g/L or less, Child-Pugh above 9, MELD above 16) or where infection would seriously affect care; follow local microbiological advice; continue until ascites resolves.", source: "nice-ng50", locator: "Recommendations 1.8.1 to 1.8.3", review: "unreviewed" },
    { id: "GI-ASC-002", text: "Consider TIPS for people with cirrhosis who have refractory ascites.", source: "nice-ng50", locator: "Recommendation 1.10.1", review: "unreviewed" },
    { id: "GI-ASC-003", text: "Refer people with, or at high risk of, complications of cirrhosis to a specialist hepatology centre.", source: "nice-ng50", locator: "Recommendation 1.2.1", review: "unreviewed" },
    { id: "GI-ASC-010", text: "Mechanism: portal hypertension, splanchnic vasodilatation, RAAS and vasopressin, Starling forces, bacterial translocation, hepatorenal physiology.", source: "physiology-text", review: "unreviewed" },
    { id: "GI-ASC-011", text: "Ascitic tap technique and thresholds (neutrophils above 250 per mm3), SAAG 11 g/L, diuretic regimen and albumin with large-volume paracentesis. Not in NG50; needs BSG or textbook verification.", source: "physiology-text", review: "unreviewed" },
  ],
};
