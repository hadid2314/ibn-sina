import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Gallstones and biliary colic. Teaching draft, not clinically reviewed.
 * NICE CG188 read on 2026-12-16.
 */
export const gallstones: TopicPage = {
  slug: "gallstones",
  vignette: {
    text:
      "A 41-year-old woman has had three episodes of severe pain under her right ribs in 2 months, each starting an hour after an evening meal and lasting about 3 hours. The pain spreads to her right shoulder blade. Between attacks she is well. Today she is pain-free, with no fever and a soft abdomen.",
    question: "Why does the pain come after meals, rise to a plateau and then stop completely?",
    reveal:
      "Biliary colic. After a fatty meal the gallbladder contracts against a stone lodged in its neck; the pain lasts while the stone obstructs and settles when it falls back. Offer liver tests and ultrasound, then laparoscopic cholecystectomy for symptomatic gallstones.",
  },
  summary: {
    beginner:
      "Gallstones are hard lumps that form in the gallbladder, a small bag under the liver that stores bile. Many cause no trouble. When a stone blocks the bag's outlet as it squeezes after a meal, it causes bouts of severe pain.",
    student:
      "Most gallstones in the UK are cholesterol stones, forming when bile is supersaturated with cholesterol and the gallbladder empties poorly. Most are asymptomatic and need no treatment. Biliary colic is pain from transient obstruction of the cystic duct. Complications include cholecystitis, common bile duct stones with jaundice or cholangitis, and gallstone pancreatitis. Symptomatic stones are treated by laparoscopic cholecystectomy.",
    advanced:
      "'Colic' is a misnomer: biliary pain is usually steady, building over minutes to a plateau lasting hours, because the gallbladder contracts tonically against the obstruction rather than in waves.",
  },
  normal: {
    beginner: "The liver makes bile all the time. The gallbladder stores and concentrates it, then squeezes it into the gut after a meal to help digest fat.",
    student:
      "Bile contains bile salts, phospholipid (lecithin) and cholesterol; bile salts and lecithin keep cholesterol in solution as micelles. Fat in the duodenum releases cholecystokinin, which contracts the gallbladder and relaxes the sphincter of Oddi.",
    advanced: "The gallbladder concentrates bile several-fold by absorbing water and electrolytes, which raises the cholesterol concentration and makes precipitation more likely if emptying is slow.",
  },
  keyPoints: [
    "Suspected gallstone disease: liver function tests and ultrasound.",
    "If ultrasound misses duct stones but the duct is dilated or liver tests are abnormal: consider MRCP, then endoscopic ultrasound.",
    "Asymptomatic stones in a normal gallbladder and biliary tree: reassure, no treatment.",
    "Symptomatic gallbladder stones: laparoscopic cholecystectomy, usually as a day case.",
    "Common bile duct stones: clear the duct (surgically or by ERCP) and remove the gallbladder.",
  ],
  mechanism: [
    {
      id: "bile",
      kind: "trigger",
      label: "Bile supersaturated with cholesterol",
      why: {
        beginner: "Bile carries more cholesterol than it can keep dissolved.",
        student: "Risk factors include female sex, oestrogen and pregnancy, obesity, rapid weight loss, older age and family history. Haemolysis causes pigment stones.",
      },
      claims: ["GI-GS-010"],
    },
    {
      id: "stasis",
      kind: "process",
      label: "Crystals form and grow in a slowly emptying gallbladder",
      from: [{ id: "bile", verb: "precipitates", type: "causes" }],
      why: "Cholesterol crystals nucleate in mucus and grow into stones, helped by poor gallbladder emptying.",
      claims: ["GI-GS-010"],
    },
    {
      id: "silent",
      kind: "compensation",
      label: "Most stones stay silent",
      from: [{ id: "stasis", verb: "often causes nothing", type: "compensates" }],
      why: "Most people with gallstones never have symptoms; NICE advises reassurance and no treatment for asymptomatic stones in a normal gallbladder and biliary tree.",
      claims: ["GI-GS-002"],
    },
    {
      id: "meal",
      kind: "process",
      label: "Meal triggers gallbladder contraction against a stone",
      from: [{ id: "stasis", verb: "a stone sits at the neck", type: "causes" }],
      predict: "If the gallbladder squeezes against a blocked outlet, what will the person feel, and what decides when it stops?",
      why: {
        beginner: "After a fatty meal the gallbladder squeezes, pushing a stone into its narrow outlet.",
        student: "Cholecystokinin contracts the gallbladder; a stone impacts in Hartmann's pouch or the cystic duct.",
      },
      claims: ["GI-GS-010"],
    },
    {
      id: "colic",
      kind: "symptom",
      label: "Biliary pain: steady right upper quadrant or epigastric pain for hours",
      from: [{ id: "meal", verb: "distends the gallbladder", type: "causes" }],
      why: {
        beginner: "Severe pain under the right ribs that can spread to the right shoulder, then goes away.",
        student: "Distension of the gallbladder against obstruction causes visceral pain, often radiating to the right scapula. It resolves when the stone falls back. No fever, no peritonism and normal bloods between attacks.",
      },
      claims: ["GI-GS-010"],
    },
    {
      id: "cholecystitis",
      kind: "complication",
      label: "Acute cholecystitis",
      from: [{ id: "meal", verb: "persistent obstruction inflames the wall", type: "risk" }],
      why: "If the stone stays impacted, the gallbladder wall becomes inflamed: constant pain, fever and local peritonism.",
      claims: ["GI-GS-003"],
    },
    {
      id: "cbd",
      kind: "complication",
      label: "Common bile duct stones: jaundice, cholangitis",
      from: [{ id: "stasis", verb: "a stone migrates into the duct", type: "risk" }],
      why: "A stone passing into the common bile duct blocks bile flow, causing obstructive jaundice and risk of cholangitis.",
      claims: ["GI-GS-004"],
    },
    {
      id: "pancreatitis",
      kind: "complication",
      label: "Gallstone pancreatitis",
      from: [{ id: "cbd", verb: "obstructs the ampulla", type: "risk" }],
      why: "A stone at the ampulla can obstruct the pancreatic duct, triggering acute pancreatitis.",
      claims: ["GI-GS-010"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Female sex and pregnancy", "Obesity", "Rapid weight loss", "Older age", "Haemolysis (pigment stones)"] },
    { label: "Presentations", items: ["Silent", "Biliary colic", "Cholecystitis", "Obstructive jaundice", "Cholangitis", "Pancreatitis"] },
    { label: "Tests", items: ["Liver function tests", "Ultrasound", "MRCP", "Endoscopic ultrasound"] },
    { label: "Management", items: ["Reassure if asymptomatic", "Laparoscopic cholecystectomy", "ERCP or surgical duct clearance", "Avoid trigger foods until surgery"] },
  ],
  presentation: {
    symptoms: [
      { text: "Severe right upper quadrant or epigastric pain after meals, lasting hours", node: "colic", presents: ["abdominal-pain"] },
      { text: "Pain radiating to the right shoulder blade", node: "colic" },
      { text: "Nausea and vomiting during attacks", node: "colic", presents: ["nausea", "vomiting"] },
    ],
    signs: [
      { text: "Often normal between attacks", node: "colic" },
      { text: "Jaundice if a stone is in the bile duct", node: "cbd", presents: ["jaundice"] },
      { text: "Fever and local tenderness suggest cholecystitis", node: "cholecystitis" },
    ],
    labs: [{ text: "Normal liver tests in uncomplicated colic; cholestatic pattern with duct stones", node: "cbd", claims: ["GI-GS-001"] }],
  },
  investigations: {
    initial: [
      {
        test: "Liver function tests and abdominal ultrasound",
        shows: {
          beginner: "Blood tests and a scan to see stones and check the bile ducts.",
          student: "First-line for suspected gallstone disease, and for abdominal symptoms unresponsive to previous management. Ultrasound shows stones, wall thickening and duct dilatation.",
        },
        node: "stasis",
        claims: ["GI-GS-001"],
      },
    ],
    confirmatory: [{ test: "MRCP if ultrasound shows no duct stones but the duct is dilated or liver tests are abnormal", shows: "Images the bile ducts without instruments.", node: "cbd", claims: ["GI-GS-001"] }],
    definitive: [{ test: "Endoscopic ultrasound if MRCP is not diagnostic", shows: "Sensitive for small duct stones.", node: "cbd", claims: ["GI-GS-001"] }],
  },
  management: {
    immediate: [{ action: "Analgesia for an attack; check for fever, jaundice or peritonism that suggest a complication" }],
    firstLine: [
      { action: "Asymptomatic stones in a normal gallbladder and biliary tree: reassure, no treatment unless symptoms develop", claims: ["GI-GS-002"] },
      { action: "Avoid foods that trigger symptoms until the gallbladder is removed", claims: ["GI-GS-005"] },
    ],
    definitive: [
      { action: "Laparoscopic cholecystectomy for symptomatic gallbladder stones, as a day case unless an inpatient stay is needed", claims: ["GI-GS-003"] },
      { action: "Common bile duct stones: clear the duct surgically at cholecystectomy or by ERCP before or at cholecystectomy", claims: ["GI-GS-004"] },
    ],
    escalation: [
      { action: "If ERCP cannot clear the duct: biliary stent only as a temporary measure", claims: ["GI-GS-004"] },
      { action: "Refer for other investigations if another condition is suspected", claims: ["GI-GS-001"] },
    ],
  },
  reasoning: [
    { answer: "The gallbladder stores and concentrates bile, contracting after meals; bile salts keep cholesterol dissolved." },
    { answer: "Supersaturated bile and slow emptying let cholesterol crystals form stones." },
    { answer: "A stone obstructing the outlet during contraction causes steady pain for hours; persistent obstruction causes cholecystitis; migration causes jaundice, cholangitis or pancreatitis." },
    { answer: "Post-prandial right upper quadrant pain lasting hours, well between attacks, stones on ultrasound." },
    { answer: "Peptic ulcer, GORD, pancreatitis, cardiac pain, renal colic." },
    { answer: "Fever and constant pain suggest cholecystitis; jaundice suggests duct stones." },
    { answer: "Liver tests and ultrasound, then laparoscopic cholecystectomy." },
    { answer: "Do not operate on silent stones; do not miss a duct stone when the duct is dilated." },
  ],
  twist: {
    change: "Same woman, but her bilirubin is 60 micromol/L and the common bile duct is dilated on ultrasound with no stone seen.",
    consequence: "A duct stone is likely even though ultrasound missed it. Consider MRCP, and if stones are found, clear the duct as well as removing the gallbladder.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why biliary pain starts after a fatty meal and stops on its own.",
      prompt: "Follow the hormone, the muscle and the stone.",
      keyPoints: ["Fat in the duodenum releases cholecystokinin", "The gallbladder contracts", "A stone impacts in the outlet", "Contraction against obstruction distends the gallbladder and causes pain", "Pain settles when the stone falls back or contraction stops"],
      model: "Fat in the duodenum releases cholecystokinin, which contracts the gallbladder. A stone is pushed into the neck or cystic duct, so the gallbladder contracts against a blocked outlet and distends, causing steady pain. When contraction stops or the stone falls back, the pain resolves.",
      rule: "Meal, squeeze, block, pain; release, relief.",
    },
    q2: {
      kind: "recognition",
      stem: "A 55-year-old man has gallstones on a CT scan done for kidney stones. He has never had abdominal pain. Liver tests are normal and the ducts look normal.",
      prompt: "What should he be told?",
      keyPoints: ["Asymptomatic gallstones", "Normal gallbladder and biliary tree", "Reassure", "No treatment unless symptoms develop"],
      model: "These are asymptomatic gallstones in a normal gallbladder and biliary tree. NICE advises reassurance and no treatment unless he develops symptoms.",
      answerLabel: "Asymptomatic gallstones",
      rule: "Silent stones stay put.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman with biliary colic has gallstones on ultrasound and no visible duct stones, but the duct measures 10 mm and her ALP is raised.",
      lead: "What should be considered next?",
      options: [
        { text: "MRCP", why: "Correct. Dilated duct or abnormal liver tests with no stone seen." },
        { text: "Proceed to cholecystectomy without further imaging", why: "A duct stone may be missed.", errorType: "sequencing" },
        { text: "Endoscopic ultrasound first", why: "EUS is considered if MRCP is not diagnostic.", errorType: "sequencing" },
        { text: "CT abdomen", why: "Not the recommended next test for duct stones.", errorType: "knowledge" },
        { text: "Repeat ultrasound in 6 months", why: "Delays diagnosis.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "CG188 1.1.2 and 1.1.3.",
      rule: "Dilated duct, no stone seen: MRCP.",
    },
    q4: {
      kind: "management",
      stem: "A 38-year-old man has had two attacks of biliary colic and has gallstones on ultrasound. Liver tests and ducts are normal.",
      lead: "What is the recommended treatment?",
      options: [
        { text: "Day-case laparoscopic cholecystectomy", why: "Correct. Symptomatic gallbladder stones." },
        { text: "Ursodeoxycholic acid", why: "Not recommended by NICE for symptomatic stones.", errorType: "knowledge" },
        { text: "Low-fat diet only, indefinitely", why: "Diet helps until surgery but does not treat stones.", errorType: "application" },
        { text: "ERCP", why: "For duct stones, which he does not have.", errorType: "discrimination" },
        { text: "Watch and wait", why: "Reassurance is for asymptomatic stones.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "CG188 1.2.2 and 1.2.3.",
      rule: "Symptomatic stones: take the gallbladder out.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with known gallstones has 18 hours of constant right upper quadrant pain, temperature 38.2 °C and tenderness worse on inspiration under the right ribs. Bilirubin is normal.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Acute cholecystitis", why: "Correct. Persistent pain, fever and local peritonism." },
        { text: "Biliary colic", why: "Colic settles within hours and has no fever.", errorType: "discrimination" },
        { text: "Ascending cholangitis", why: "Usually jaundice and a raised bilirubin.", errorType: "discrimination" },
        { text: "Acute pancreatitis", why: "Would usually cause epigastric pain and raised amylase or lipase.", errorType: "discrimination" },
        { text: "Hepatitis", why: "Does not explain the focal signs.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Fever and constant pain point to inflammation of the gallbladder wall, not just transient obstruction.",
      rule: "Colic plus fever plus persistence: cholecystitis.",
    },
  },
  levels: {
    "Bile supersaturated with cholesterol": { beginner: "Bile carries too much cholesterol" },
    "Crystals form and grow in a slowly emptying gallbladder": { beginner: "Crystals clump into stones" },
    "Most stones stay silent": { beginner: "Most stones cause no trouble" },
    "Meal triggers gallbladder contraction against a stone": { beginner: "After a meal, the gallbladder squeezes against a stone" },
    "Biliary pain: steady right upper quadrant or epigastric pain for hours": { beginner: "Severe pain under the right ribs for a few hours" },
    "Acute cholecystitis": { beginner: "An inflamed gallbladder" },
    "Common bile duct stones: jaundice, cholangitis": { beginner: "A stone in the main bile duct: yellowing and infection" },
    "Gallstone pancreatitis": { beginner: "Inflamed pancreas from a stone" },
    "Risk factors include female sex, oestrogen and pregnancy, obesity, rapid weight loss, older age and family history. Haemolysis causes pigment stones.": {
      advanced: "Oestrogen increases hepatic cholesterol secretion; progesterone slows gallbladder emptying. Rapid weight loss mobilises cholesterol into bile. Ileal disease or resection depletes the bile salt pool by interrupting enterohepatic circulation.",
    },
  },
  enquiry: {
    opening: "Most gallstones never cause trouble, which makes deciding who to operate on a real scientific question.",
    questions: [
      {
        question: "Why do most people with gallstones never get symptoms?",
        status: "unknown",
        answer: {
          beginner: "We do not fully know. Stone size and how the gallbladder squeezes may matter.",
          student: "Symptoms need obstruction of the outlet; stone number, size and gallbladder motility probably decide whether this happens, but prediction is poor.",
          advanced: "No reliable predictor identifies which asymptomatic stones will become symptomatic, which is why NICE recommends reassurance rather than prophylactic surgery.",
        },
        claims: ["GI-GS-002"],
      },
    ],
  },
  sources: [S.cg188, S.textbook],
  claims: [
    { id: "GI-GS-001", text: "Offer liver tests and ultrasound for suspected gallstone disease; consider MRCP if no duct stones on ultrasound but dilated duct or abnormal liver tests; EUS if MRCP non-diagnostic; refer if other conditions suspected.", source: "nice-cg188", locator: "Recommendations 1.1.1 to 1.1.4", review: "unreviewed" },
    { id: "GI-GS-002", text: "Reassure people with asymptomatic gallbladder stones in a normal gallbladder and biliary tree; no treatment unless symptoms develop.", source: "nice-cg188", locator: "Recommendation 1.2.1", review: "unreviewed" },
    { id: "GI-GS-003", text: "Offer laparoscopic cholecystectomy for symptomatic gallbladder stones; day case for elective unless inpatient stay needed; early (within 1 week) for acute cholecystitis.", source: "nice-cg188", locator: "Recommendations 1.2.2 to 1.2.4", review: "unreviewed" },
    { id: "GI-GS-004", text: "Bile duct clearance and laparoscopic cholecystectomy for symptomatic or asymptomatic CBD stones; surgically or by ERCP; stent only as temporary measure if ERCP fails.", source: "nice-cg188", locator: "Recommendations 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "GI-GS-005", text: "Avoid trigger foods until gallbladder or stones removed; no need afterwards.", source: "nice-cg188", locator: "Recommendations 1.4.1 and 1.4.2", review: "unreviewed" },
    { id: "GI-GS-010", text: "Mechanism: bile micelles, cholesterol supersaturation, nucleation, cholecystokinin, risk factors, obstruction and pain pattern, gallstone pancreatitis.", source: "physiology-text", review: "unreviewed" },
  ],
};
