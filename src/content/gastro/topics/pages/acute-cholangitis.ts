import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Acute cholangitis. Teaching draft, not clinically reviewed.
 * NICE CG188 read on 2026-12-16. NICE has no cholangitis-specific guidance; timing of drainage and severity grading
 * (for example the Tokyo guidelines) are not yet checked and are marked as such.
 */
export const acuteCholangitis: TopicPage = {
  slug: "acute-cholangitis",
  vignette: {
    text:
      "A 74-year-old woman is brought in shivering, with a temperature of 39.1 °C. She has had pain under her right ribs for a day and her daughter thinks her eyes look yellow. She is muddled. Blood pressure 92/58, pulse 118. Bilirubin 92 micromol/L, ALP 410 U/L, white cell count 19 x 10^9/L.",
    question: "Why would a blocked bile duct make someone this septic so quickly?",
    reveal:
      "Acute cholangitis: an obstructed common bile duct, usually from a stone, lets bacteria multiply in bile under pressure and pass into the blood. She needs resuscitation, blood cultures, antibiotics and urgent biliary drainage, usually by ERCP.",
  },
  summary: {
    beginner:
      "Cholangitis is an infection of the bile ducts that happens when a duct is blocked, usually by a gallstone. Bacteria build up behind the blockage and spill into the blood. It can become life-threatening quickly.",
    student:
      "Acute cholangitis is bacterial infection of an obstructed biliary tree. Causes are common bile duct stones, strictures, tumours and blocked stents. Classic features (Charcot triad) are fever, jaundice and right upper quadrant pain; confusion and hypotension indicate severe disease. Treatment is antibiotics and biliary drainage, most often by ERCP, followed by definitive management of the cause.",
    advanced:
      "Raised intraductal pressure is the key step: once pressure exceeds a threshold, bacteria and endotoxin pass from bile into hepatic sinusoids and lymphatics (cholangiovenous reflux). This is why drainage, not antibiotics alone, controls the source.",
  },
  normal: {
    beginner: "Bile flows from the liver down the bile ducts into the gut. The flow keeps germs out.",
    student:
      "Continuous bile flow, bile salts, IgA and the sphincter of Oddi keep the biliary tree nearly sterile. Bile drains into the duodenum at the ampulla.",
    advanced: "Tight junctions between cholangiocytes and hepatocytes normally separate bile from blood; they open when intraductal pressure rises.",
  },
  keyPoints: [
    "Fever, jaundice and right upper quadrant pain: think cholangitis.",
    "Confusion and hypotension mean severe sepsis: resuscitate and escalate.",
    "Blood cultures and antibiotics promptly, following local policy.",
    "Source control is biliary drainage, usually ERCP.",
    "Then treat the cause: clear duct stones and remove the gallbladder.",
  ],
  mechanism: [
    {
      id: "obstruction",
      kind: "trigger",
      label: "Bile duct obstruction: stone, stricture, tumour or stent",
      why: {
        beginner: "Something blocks the main bile duct, most often a gallstone.",
        student: "Common bile duct stones are the commonest cause; benign or malignant strictures and blocked stents are others.",
      },
      claims: ["GI-CHO-010"],
    },
    {
      id: "stasis",
      kind: "process",
      label: "Bile stagnates and bacteria multiply",
      from: [{ id: "obstruction", verb: "stops flow", type: "causes" }],
      why: "Without flow, gut bacteria ascending from the duodenum multiply in bile.",
      claims: ["GI-CHO-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Raised duct pressure pushes bacteria into the blood",
      from: [
        { id: "obstruction", verb: "raises pressure", type: "causes" },
        { id: "stasis", verb: "supplies bacteria", type: "causes" },
      ],
      predict: "If pressure in the ducts rises above that in the liver's small blood vessels, where will infected bile go?",
      why: {
        beginner: "Pressure builds and forces germs from the bile into the bloodstream.",
        student: "High intraductal pressure opens junctions between cells, so bacteria and endotoxin enter hepatic blood and lymph.",
      },
      claims: ["GI-CHO-010"],
    },
    {
      id: "jaundice",
      kind: "sign",
      label: "Jaundice and cholestatic liver tests",
      from: [{ id: "obstruction", verb: "dams back conjugated bilirubin", type: "causes" }],
      why: "Conjugated bilirubin and ALP rise; urine darkens and stools may pale.",
      claims: ["GI-CHO-001"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Right upper quadrant pain",
      from: [{ id: "obstruction", verb: "distends the duct", type: "causes" }],
      why: "Duct distension and inflammation cause pain.",
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Fever, rigors and septic shock",
      from: [{ id: "pressure", verb: "causes bacteraemia", type: "causes" }],
      why: {
        beginner: "Germs in the blood cause high fever, shivering and dangerously low blood pressure.",
        student: "Bacteraemia and endotoxaemia cause rigors and can progress to septic shock, confusion and organ failure.",
      },
      claims: ["GI-CHO-010"],
    },
    {
      id: "drainage",
      kind: "compensation",
      label: "Drainage lowers pressure and controls the source",
      from: [{ id: "pressure", verb: "is relieved by ERCP or stent", type: "compensates" }],
      why: "Removing the obstruction or placing a stent drops pressure and stops bacteria entering the blood; antibiotics alone cannot clear an undrained system.",
      claims: ["GI-CHO-002", "GI-CHO-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Common bile duct stones", "Benign stricture", "Cholangiocarcinoma or pancreatic cancer", "Blocked stent"] },
    { label: "Features", items: ["Fever and rigors", "Jaundice", "RUQ pain", "Confusion and hypotension if severe"] },
    { label: "Tests", items: ["Blood cultures", "LFTs: cholestatic", "Ultrasound: dilated duct", "MRCP or EUS"] },
    { label: "Management", items: ["Resuscitate", "Antibiotics", "ERCP drainage", "Duct clearance and cholecystectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever with shivering", node: "sepsis" },
      { text: "Right upper quadrant pain", node: "pain", presents: ["abdominal-pain"] },
      { text: "Dark urine and pale stools", node: "jaundice", presents: ["stool-colour-change"] },
      { text: "Confusion", node: "sepsis" },
    ],
    signs: [
      { text: "Jaundice", node: "jaundice", presents: ["jaundice"] },
      { text: "Tachycardia and hypotension", node: "sepsis" },
      { text: "Right upper quadrant tenderness", node: "pain" },
    ],
    labs: [
      { text: "Raised bilirubin and ALP", node: "jaundice", claims: ["GI-CHO-001"] },
      { text: "Raised white cell count and CRP", node: "sepsis" },
    ],
  },
  investigations: {
    initial: [
      { test: "Blood cultures, full blood count, CRP, liver tests, renal function, lactate", shows: "Confirms sepsis and cholestasis; guides severity.", node: "sepsis" },
      { test: "Abdominal ultrasound", shows: "Dilated bile duct and gallstones; may miss duct stones.", node: "obstruction", claims: ["GI-CHO-001"] },
    ],
    confirmatory: [{ test: "MRCP, or endoscopic ultrasound if MRCP is not diagnostic", shows: "Finds the cause when ultrasound does not.", node: "obstruction", claims: ["GI-CHO-001"] }],
    definitive: [{ test: "ERCP", shows: "Diagnoses and treats: removes stones or places a stent.", node: "drainage", claims: ["GI-CHO-002"] }],
  },
  management: {
    immediate: [
      { action: "Resuscitate: oxygen, intravenous fluids, blood cultures, sepsis pathway" },
      { action: "Intravenous antibiotics according to local policy", claims: ["GI-CHO-010"] },
    ],
    firstLine: [
      {
        action: "Urgent biliary drainage, usually by ERCP",
        detail: "Timing by severity follows specialist guidance not yet checked here.",
        claims: ["GI-CHO-002", "GI-CHO-010"],
      },
    ],
    definitive: [
      { action: "Clear common bile duct stones and offer laparoscopic cholecystectomy", claims: ["GI-CHO-002"] },
      { action: "If ERCP cannot clear the duct, use a stent only as a temporary measure", claims: ["GI-CHO-002"] },
    ],
    escalation: [{ action: "Critical care for septic shock; percutaneous transhepatic drainage if ERCP fails or is not possible", claims: ["GI-CHO-010"] }],
  },
  reasoning: [
    { answer: "Bile flows freely into the duodenum and the biliary tree stays nearly sterile." },
    { answer: "Obstruction causes stasis, bacteria multiply, and raised pressure drives them into the blood." },
    { answer: "Jaundice and pain from obstruction; fever, rigors and shock from bacteraemia." },
    { answer: "Fever, jaundice and RUQ pain with cholestatic liver tests and a dilated duct." },
    { answer: "Cholecystitis, liver abscess, hepatitis, pancreatitis, pneumonia." },
    { answer: "Jaundice with fever points to the duct; jaundice without pain in an older person points to malignancy." },
    { answer: "Resuscitate, antibiotics, and drain the duct." },
    { answer: "Antibiotics without drainage will fail in an obstructed system." },
  ],
  twist: {
    change: "Same woman, but she has painless jaundice and weight loss, and no fever.",
    consequence: "Painless jaundice with weight loss suggests malignant obstruction, such as pancreatic cancer. Age 40 and over with jaundice needs a suspected cancer pathway referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why draining the bile duct matters more than antibiotics alone in cholangitis.",
      prompt: "Think about pressure.",
      keyPoints: ["Obstruction causes bile stasis and bacterial growth", "Raised pressure pushes bacteria into the blood", "Antibiotics penetrate obstructed bile poorly", "Drainage lowers pressure and stops bacteraemia", "Drainage removes the source"],
      model: "Obstruction lets bacteria multiply in stagnant bile, and raised pressure forces them into the blood. Antibiotics struggle to penetrate obstructed bile and cannot lower the pressure. Drainage relieves pressure, stops bacteria entering the blood and removes the infected source.",
      rule: "Pus under pressure needs draining.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with a biliary stent for pancreatic cancer develops rigors, jaundice and right upper quadrant pain.",
      prompt: "What has probably happened?",
      keyPoints: ["Blocked stent", "Acute cholangitis", "Needs antibiotics and stent change or drainage"],
      model: "His stent has probably blocked, causing acute cholangitis. He needs blood cultures, antibiotics and urgent drainage, usually by replacing the stent.",
      answerLabel: "Cholangitis from a blocked biliary stent",
      rule: "Stent plus fever plus jaundice: blocked stent.",
    },
    q3: {
      kind: "investigation",
      stem: "A woman with fever and jaundice has gallstones on ultrasound and a dilated common bile duct, but no duct stone is seen.",
      lead: "What does this most likely mean?",
      options: [
        { text: "A duct stone that ultrasound has missed", why: "Correct. Ultrasound often misses distal duct stones; MRCP or EUS can show them." },
        { text: "No obstruction", why: "A dilated duct implies obstruction.", errorType: "reading" },
        { text: "Hepatitis", why: "Does not dilate the bile duct.", errorType: "discrimination" },
        { text: "Normal for her age", why: "With fever and jaundice it is not.", errorType: "application" },
        { text: "Cholecystitis only", why: "Cholecystitis does not usually cause jaundice and a dilated duct.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "CG188 1.1.2: consider MRCP if ultrasound has not shown duct stones but the duct is dilated or liver tests are abnormal.",
      rule: "Dilated duct means look harder for the stone.",
    },
    q4: {
      kind: "management",
      stem: "A man with cholangitis from a duct stone is improving after ERCP and stone extraction. His gallbladder contains stones.",
      lead: "What else should be offered?",
      options: [
        { text: "Laparoscopic cholecystectomy", why: "Correct. NICE offers duct clearance and cholecystectomy." },
        { text: "Nothing more", why: "Gallbladder stones can pass into the duct again.", errorType: "application" },
        { text: "Lifelong antibiotics", why: "Not a substitute for removing the source.", errorType: "knowledge" },
        { text: "Permanent stent", why: "Stents are temporary when the duct cannot be cleared.", errorType: "knowledge" },
        { text: "Ursodeoxycholic acid", why: "Not recommended for this.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "CG188 1.3.1.",
      rule: "Clear the duct, then remove the factory.",
    },
    q5: {
      kind: "discrimination",
      stem: "A patient has fever and right upper quadrant pain but no jaundice, and a normal bilirubin.",
      lead: "Which is more likely?",
      options: [
        { text: "Acute cholecystitis", why: "Correct. Cholangitis usually causes jaundice from duct obstruction." },
        { text: "Acute cholangitis", why: "Possible early, but jaundice is usual.", errorType: "discrimination" },
        { text: "Obstructive jaundice from cancer", why: "No jaundice.", errorType: "reading" },
        { text: "Biliary colic", why: "No fever in colic.", errorType: "discrimination" },
        { text: "Gilbert syndrome", why: "Causes mild unconjugated hyperbilirubinaemia, not fever and pain.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The bile duct is the difference: blocked duct gives jaundice; blocked gallbladder outlet does not.",
      rule: "Jaundice locates the block to the duct.",
    },
  },
  levels: {
    "Bile duct obstruction: stone, stricture, tumour or stent": { beginner: "The bile duct gets blocked" },
    "Bile stagnates and bacteria multiply": { beginner: "Bile stops flowing and germs grow" },
    "Raised duct pressure pushes bacteria into the blood": { beginner: "Pressure pushes germs into the blood" },
    "Jaundice and cholestatic liver tests": { beginner: "Yellow skin and eyes" },
    "Right upper quadrant pain": { beginner: "Pain under the right ribs" },
    "Fever, rigors and septic shock": { beginner: "High fever, shivering and collapse" },
    "Drainage lowers pressure and controls the source": { beginner: "Unblocking the duct lets the infection drain" },
  },
  enquiry: {
    opening: "Charcot described the triad in the nineteenth century. Asking how well it works today is a lesson in the limits of clinical signs.",
    questions: [
      {
        question: "How many people with cholangitis have all three features of Charcot triad?",
        status: "established",
        answer: {
          beginner: "Fewer than you might think; many have only one or two.",
          student: "The full triad is specific but not sensitive; many people with cholangitis lack one feature, especially older people.",
          advanced: "Diagnostic criteria such as the Tokyo guidelines combine systemic inflammation, cholestasis and imaging to improve sensitivity. These have not yet been checked against the source for this page.",
        },
        claims: ["GI-CHO-010"],
      },
    ],
  },
  sources: [S.cg188, S.textbook],
  claims: [
    { id: "GI-CHO-001", text: "Liver function tests and ultrasound for suspected gallstone disease; MRCP if duct dilated or LFTs abnormal without stones seen; EUS if MRCP non-diagnostic.", source: "nice-cg188", locator: "Recommendations 1.1.1 to 1.1.3", review: "unreviewed" },
    { id: "GI-CHO-002", text: "Bile duct clearance and laparoscopic cholecystectomy for CBD stones; ERCP or surgical clearance; stent only as temporary measure.", source: "nice-cg188", locator: "Recommendations 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "GI-CHO-010", text: "Mechanism, Charcot triad sensitivity, antibiotic choice per local policy, timing of drainage by severity, percutaneous drainage. Not covered by NICE; needs specialist guidance or textbook verification.", source: "physiology-text", review: "unreviewed" },
  ],
};
