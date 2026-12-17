import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Acute cholecystitis. Teaching draft, not clinically reviewed.
 * NICE CG188 read on 2026-12-16. Antibiotic choice follows local policy and is not specified here.
 */
export const cholecystitis: TopicPage = {
  slug: "cholecystitis",
  vignette: {
    text:
      "A 52-year-old woman has had constant pain under her right ribs for 30 hours. It started like her usual post-meal attacks but has not settled. Temperature 38.3 °C, pulse 104. When the examiner presses under the right costal margin and asks her to breathe in, she stops mid-breath. White cell count 15 x 10^9/L, bilirubin normal.",
    question: "What has changed from her usual attacks, and why does she catch her breath?",
    reveal:
      "Acute cholecystitis: the stone stayed impacted and the gallbladder wall is now inflamed. The inflamed gallbladder touches the examining hand on inspiration (Murphy sign). She needs ultrasound, antibiotics and early laparoscopic cholecystectomy within 1 week of diagnosis.",
  },
  summary: {
    beginner:
      "Cholecystitis is an inflamed gallbladder, usually because a gallstone has got stuck in its outlet and stayed there. It causes constant pain, fever and tenderness.",
    student:
      "Acute calculous cholecystitis follows persistent obstruction of the cystic duct, causing chemical then often bacterial inflammation of the gallbladder wall. It presents with constant right upper quadrant pain, fever and a positive Murphy sign. Ultrasound shows stones, a thickened wall and pericholecystic fluid. NICE recommends early laparoscopic cholecystectomy within 1 week of diagnosis.",
    advanced:
      "Acalculous cholecystitis occurs in critically ill people (sepsis, burns, prolonged fasting, parenteral nutrition) from bile stasis and ischaemia, and carries higher rates of gangrene and perforation.",
  },
  normal: {
    beginner: "The gallbladder fills with bile between meals and squeezes it out after eating.",
    student: "The cystic duct lets bile in and out. Free drainage keeps bile moving and the wall healthy.",
    advanced: "The gallbladder wall is supplied by the cystic artery, an end artery; raised intraluminal pressure can compromise flow and lead to gangrene.",
  },
  keyPoints: [
    "Constant pain beyond a few hours with fever and a Murphy sign suggests cholecystitis, not colic.",
    "Liver tests and ultrasound for suspected gallstone disease.",
    "Early laparoscopic cholecystectomy, within 1 week of diagnosis.",
    "Empyema: percutaneous cholecystostomy if surgery is contraindicated and conservative treatment fails.",
    "Jaundice or a raised bilirubin suggests a duct stone or cholangitis.",
  ],
  mechanism: [
    {
      id: "impaction",
      kind: "trigger",
      label: "A gallstone stays impacted in the cystic duct",
      why: {
        beginner: "A stone gets stuck and does not fall back.",
        student: "Unlike in biliary colic, the obstruction persists.",
      },
      claims: ["GI-CHC-010"],
    },
    {
      id: "chemical",
      kind: "process",
      label: "Trapped bile inflames the wall",
      from: [{ id: "impaction", verb: "traps concentrated bile", type: "causes" }],
      why: "Trapped, concentrated bile and release of inflammatory mediators injure the mucosa. The wall becomes oedematous.",
      claims: ["GI-CHC-010"],
    },
    {
      id: "pressure",
      kind: "process",
      label: "Rising pressure reduces wall blood flow",
      from: [{ id: "chemical", verb: "distends", type: "causes" }],
      why: "Distension raises intraluminal pressure and compresses the wall's vessels, worsening injury.",
      claims: ["GI-CHC-010"],
    },
    {
      id: "infection",
      kind: "process",
      label: "Secondary bacterial infection",
      from: [{ id: "chemical", verb: "allows bacteria to multiply", type: "risk" }],
      uncertain: true,
      why: "Gut organisms often infect stagnant bile, though early inflammation can be sterile.",
      claims: ["GI-CHC-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Constant right upper quadrant pain and Murphy sign",
      from: [{ id: "chemical", verb: "irritates the parietal peritoneum", type: "causes" }],
      predict: "Visceral pain is dull and poorly localised. What changes when the inflamed organ touches the abdominal wall lining?",
      why: {
        beginner: "The pain becomes constant and sharp in one place, and pressing there hurts when breathing in.",
        student: "Inflammation reaching the overlying parietal peritoneum gives localised, constant pain. On inspiration the gallbladder descends onto the examining hand (Murphy sign).",
      },
      claims: ["GI-CHC-010"],
    },
    {
      id: "fever",
      kind: "sign",
      label: "Fever, tachycardia, raised white cell count and CRP",
      from: [
        { id: "chemical", verb: "triggers systemic inflammation", type: "causes" },
        { id: "infection", verb: "adds", type: "worsens" },
      ],
      why: "Cytokines from the inflamed wall cause fever and leucocytosis.",
      claims: ["GI-CHC-010"],
    },
    {
      id: "empyema",
      kind: "complication",
      label: "Empyema, gangrene or perforation",
      from: [
        { id: "pressure", verb: "can cause ischaemia", type: "risk" },
        { id: "infection", verb: "can form pus", type: "risk" },
      ],
      why: {
        beginner: "The gallbladder can fill with pus or burst.",
        student: "Pus in an obstructed gallbladder is empyema; ischaemia can cause gangrene and perforation with peritonitis.",
      },
      claims: ["GI-CHC-002"],
    },
  ],
  mindMap: [
    { label: "Cause", items: ["Impacted gallstone", "Acalculous in critical illness"] },
    { label: "Features", items: ["Constant RUQ pain", "Fever", "Murphy sign", "Raised white cells and CRP"] },
    { label: "Tests", items: ["Liver function tests", "Ultrasound: stones, thick wall, fluid", "MRCP if duct dilated or LFTs abnormal"] },
    { label: "Management", items: ["Analgesia, fluids, antibiotics", "Early laparoscopic cholecystectomy within 1 week", "Cholecystostomy for empyema if unfit"] },
    { label: "Complications", items: ["Empyema", "Gangrene", "Perforation", "Mirizzi syndrome"] },
  ],
  presentation: {
    symptoms: [
      { text: "Constant right upper quadrant pain for more than a few hours", node: "pain", presents: ["abdominal-pain"] },
      { text: "Nausea and vomiting", node: "chemical", presents: ["nausea", "vomiting"] },
    ],
    signs: [
      { text: "Fever and tachycardia", node: "fever" },
      { text: "Murphy sign", node: "pain" },
      { text: "Tender mass in the right upper quadrant", node: "empyema", presents: ["abdominal-mass"] },
    ],
    labs: [{ text: "Raised white cell count and CRP; bilirubin usually normal", node: "fever", claims: ["GI-CHC-001"] }],
  },
  investigations: {
    initial: [
      { test: "Liver function tests, full blood count, CRP, amylase or lipase", shows: "Inflammation; abnormal liver tests raise suspicion of a duct stone; amylase or lipase excludes pancreatitis.", node: "fever", claims: ["GI-CHC-001"] },
    ],
    confirmatory: [
      {
        test: "Abdominal ultrasound",
        shows: {
          beginner: "A scan shows stones and a thickened gallbladder.",
          student: "Stones, a thickened wall, pericholecystic fluid and a sonographic Murphy sign.",
        },
        node: "chemical",
        claims: ["GI-CHC-001"],
      },
    ],
    definitive: [{ test: "MRCP if the duct is dilated or liver tests are abnormal", shows: "Looks for common bile duct stones before surgery.", claims: ["GI-CHC-001"] }],
  },
  management: {
    immediate: [
      { action: "Analgesia, intravenous fluids, and antibiotics according to local policy", claims: ["GI-CHC-010"] },
      { action: "Look for sepsis and escalate if unstable" },
    ],
    firstLine: [{ action: "Early laparoscopic cholecystectomy, within 1 week of diagnosis", claims: ["GI-CHC-002"] }],
    definitive: [{ action: "Clear any common bile duct stones as well, surgically or by ERCP", claims: ["GI-CHC-003"] }],
    escalation: [
      { action: "Gallbladder empyema with surgery contraindicated and failed conservative treatment: percutaneous cholecystostomy", claims: ["GI-CHC-002"] },
      { action: "Reconsider cholecystectomy once well enough after cholecystostomy", claims: ["GI-CHC-002"] },
    ],
  },
  reasoning: [
    { answer: "The gallbladder stores and empties bile through a patent cystic duct." },
    { answer: "A stone stays impacted; trapped bile inflames the wall, pressure rises and infection may follow." },
    { answer: "Inflammation reaches the parietal peritoneum (localised pain, Murphy sign) and causes fever and leucocytosis; ischaemia and pus can follow." },
    { answer: "Constant RUQ pain, fever, Murphy sign, raised white cells, thickened gallbladder with stones on ultrasound." },
    { answer: "Biliary colic, cholangitis, pancreatitis, peptic ulcer perforation, right lower lobe pneumonia, hepatitis." },
    { answer: "Jaundice points to cholangitis or a duct stone; pain settling within hours points to colic." },
    { answer: "Fluids, analgesia, antibiotics, ultrasound, and laparoscopic cholecystectomy within a week." },
    { answer: "Do not discharge with a diagnosis of colic if there is fever or persistent pain; do not delay surgery without reason." },
  ],
  twist: {
    change: "Same woman, but she is also jaundiced with rigors and a bilirubin of 85 micromol/L.",
    consequence: "Jaundice and rigors suggest acute cholangitis from a common bile duct stone. This needs urgent biliary drainage, usually ERCP, as well as antibiotics.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the pain of cholecystitis becomes localised when biliary colic was vague.",
      prompt: "Distinguish visceral from parietal peritoneal pain.",
      keyPoints: ["Colic is visceral: dull, poorly localised", "Inflammation spreads through the gallbladder wall", "It reaches the parietal peritoneum", "Parietal peritoneum is somatically innervated and localises pain", "Murphy sign: the gallbladder meets the hand on inspiration"],
      model: "Colic comes from stretching the gallbladder, a visceral organ with poorly localised pain. In cholecystitis the inflamed wall irritates the overlying parietal peritoneum, which has somatic nerves, so pain becomes sharp and localised and the gallbladder hurts when it descends onto the examining hand.",
      rule: "Visceral pain is vague; peritoneal pain points.",
    },
    q2: {
      kind: "recognition",
      stem: "A 76-year-old man in intensive care for 2 weeks with sepsis develops fever and right upper quadrant tenderness. Ultrasound shows a distended, thick-walled gallbladder with no stones.",
      prompt: "What is the likely diagnosis?",
      keyPoints: ["Acalculous cholecystitis", "Critical illness", "Bile stasis and ischaemia", "Higher risk of gangrene and perforation"],
      model: "Acalculous cholecystitis, caused by bile stasis and gallbladder ischaemia in critical illness. It is more likely to become gangrenous or perforate.",
      answerLabel: "Acalculous cholecystitis",
      rule: "No stones does not mean no cholecystitis in the critically ill.",
    },
    q3: {
      kind: "investigation",
      stem: "A man has suspected acute cholecystitis.",
      lead: "Which imaging is first line?",
      options: [
        { text: "Abdominal ultrasound", why: "Correct. With liver function tests, the first-line investigation." },
        { text: "CT abdomen", why: "Useful if the diagnosis is unclear, but not first line.", errorType: "knowledge" },
        { text: "MRCP", why: "For suspected duct stones after ultrasound.", errorType: "sequencing" },
        { text: "ERCP", why: "Therapeutic for duct stones; not a first diagnostic test.", errorType: "sequencing" },
        { text: "Plain abdominal X-ray", why: "Most gallstones are not visible.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "CG188 1.1.1: offer liver function tests and ultrasound.",
      rule: "Gallbladder question: ultrasound first.",
    },
    q4: {
      kind: "management",
      stem: "A 45-year-old woman is diagnosed with acute cholecystitis and is fit for surgery.",
      lead: "When should cholecystectomy happen?",
      options: [
        { text: "Within 1 week of diagnosis", why: "Correct. NICE recommends early laparoscopic cholecystectomy." },
        { text: "After 6 weeks, once inflammation settles", why: "Delayed surgery is not NICE's recommendation.", errorType: "knowledge" },
        { text: "Only if she has a second episode", why: "She has symptomatic gallstones with a complication.", errorType: "threshold" },
        { text: "Never: antibiotics alone", why: "Recurrence is likely without cholecystectomy.", errorType: "application" },
        { text: "Percutaneous cholecystostomy first", why: "For empyema when surgery is contraindicated.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "CG188 1.2.4.",
      rule: "Cholecystitis: operate early.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman has constant RUQ pain, fever, jaundice and confusion. Blood pressure 88/50.",
      lead: "Which diagnosis is most important to act on?",
      options: [
        { text: "Acute cholangitis with sepsis", why: "Correct. Jaundice, fever, pain, confusion and hypotension: obstructed infected bile ducts." },
        { text: "Uncomplicated cholecystitis", why: "Jaundice and shock point to the bile duct.", errorType: "discrimination" },
        { text: "Biliary colic", why: "No fever or jaundice in colic.", errorType: "discrimination" },
        { text: "Hepatitis A", why: "Does not explain shock and biliary pain.", errorType: "discrimination" },
        { text: "Pancreatitis", why: "Possible, but the pattern is cholangitis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Cholangitis needs resuscitation, antibiotics and urgent biliary drainage.",
      rule: "Jaundice plus fever plus pain: drain the duct.",
      safetyCritical: true,
    },
  },
  levels: {
    "A gallstone stays impacted in the cystic duct": { beginner: "A stone gets stuck in the gallbladder's outlet" },
    "Trapped bile inflames the wall": { beginner: "Trapped bile inflames the gallbladder" },
    "Rising pressure reduces wall blood flow": { beginner: "Pressure squeezes its blood supply" },
    "Secondary bacterial infection": { beginner: "Germs can infect it" },
    "Constant right upper quadrant pain and Murphy sign": { beginner: "Constant pain under the right ribs" },
    "Fever, tachycardia, raised white cell count and CRP": { beginner: "Fever and signs of inflammation" },
    "Empyema, gangrene or perforation": { beginner: "Pus, tissue death or a burst gallbladder" },
  },
  enquiry: {
    opening: "Early surgery for cholecystitis was once thought too risky. Asking why that changed shows how evidence moves practice.",
    questions: [
      {
        question: "Why is it now thought safer to operate within a week rather than waiting for inflammation to settle?",
        status: "established",
        answer: {
          beginner: "Waiting means many people come back with more attacks, and early surgery turned out to be just as safe.",
          student: "Trials comparing early with delayed cholecystectomy found similar complication rates but fewer readmissions and shorter total stays with early surgery.",
          advanced: "After a few days, inflammation becomes fibrotic, making dissection harder; early surgery operates in oedematous planes. NICE's recommendation reflects this evidence.",
        },
        claims: ["GI-CHC-002"],
      },
    ],
  },
  sources: [S.cg188, S.textbook],
  claims: [
    { id: "GI-CHC-001", text: "Offer liver function tests and ultrasound for suspected gallstone disease; consider MRCP if duct dilated or LFTs abnormal.", source: "nice-cg188", locator: "Recommendations 1.1.1 and 1.1.2", review: "unreviewed" },
    { id: "GI-CHC-002", text: "Early laparoscopic cholecystectomy within 1 week of diagnosis of acute cholecystitis; percutaneous cholecystostomy for empyema if surgery contraindicated and conservative management fails; reconsider surgery afterwards.", source: "nice-cg188", locator: "Recommendations 1.2.4 to 1.2.6", review: "unreviewed" },
    { id: "GI-CHC-003", text: "Bile duct clearance and laparoscopic cholecystectomy for common bile duct stones.", source: "nice-cg188", locator: "Recommendations 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GI-CHC-010", text: "Mechanism and supportive care: impaction, chemical inflammation, pressure and ischaemia, secondary infection, Murphy sign, acalculous cholecystitis, antibiotics per local policy.", source: "physiology-text", review: "unreviewed" },
  ],
};
