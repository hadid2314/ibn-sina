import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Haematemesis (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const haematemesis: TopicPage = {
  slug: "haematemesis",
  vignette: {
    text:
      "A 52-year-old man is brought in after vomiting about a cupful of bright red blood twice this evening. He drinks heavily and has had a swollen abdomen for months. He is confused. Pulse is 122 per minute, blood pressure 92/58 mmHg. He has spider naevi, palmar erythema and a distended abdomen with shifting dullness. Haemoglobin is 78 g/L and urea is raised.",
    question: "What is the likely source of the bleeding, and what should be done in the first hour?",
    reveal:
      "Likely variceal bleeding from portal hypertension in alcohol-related cirrhosis. Resuscitate with two large-bore cannulas, cross-match and activate the major haemorrhage protocol if needed, transfuse blood, correct clotting, and give terlipressin and broad-spectrum antibiotics before urgent endoscopy for band ligation. Protect his airway because he is confused and vomiting.",
  },
  summary: {
    beginner:
      "Haematemesis means vomiting blood. It comes from bleeding in the gullet, stomach or first part of the small bowel. The blood may be bright red or look like coffee grounds. It can be life-threatening, so the first job is to replace lost blood and keep the patient safe, then find and stop the bleeding with a camera test.",
    student:
      "Haematemesis: vomiting of fresh blood or altered (coffee-ground) blood from an upper gastrointestinal (GI) source, proximal to the ligament of Treitz. Causes: peptic ulcer (most common; Helicobacter pylori and non-steroidal anti-inflammatory drugs, NSAIDs), oesophageal and gastric varices (portal hypertension), oesophagitis and gastritis, Mallory-Weiss tear after retching, and upper GI cancer. Assess with ABCDE and risk scores (Glasgow-Blatchford before endoscopy, Rockall after). Resuscitate, transfuse when needed, correct coagulopathy, stop or reverse antithrombotics where appropriate, and arrange endoscopy, which is both diagnostic and therapeutic. Suspected varices: terlipressin and antibiotics before endoscopy; band ligation. Proton pump inhibitor (PPI) after endoscopic treatment of ulcer bleeding.",
    advanced:
      "A raised urea relative to creatinine reflects digestion and absorption of blood protein plus reduced renal perfusion. Haemoglobin may be near normal early because whole blood is lost before haemodilution. Variceal bleeding carries a high early mortality in cirrhosis because bleeding worsens liver function, triggers infection and encephalopathy, and clotting is deranged; antibiotics reduce rebleeding and death. Transjugular intrahepatic portosystemic shunt (TIPS) decompresses the portal system when endoscopy fails.",
  },
  normal: {
    beginner: "The lining of the gullet and stomach is protected from acid by mucus. Blood from the gut normally drains through the liver, under low pressure.",
    student:
      "Gastric mucosal defence: mucus and bicarbonate, prostaglandin-driven blood flow and rapid epithelial renewal. Portal venous blood passes through the liver at low pressure; portosystemic anastomoses at the gastro-oesophageal junction stay small.",
    advanced: "Prostaglandins (made by cyclo-oxygenase) maintain mucus, bicarbonate and mucosal blood flow, which is why NSAIDs impair defence. A portal pressure gradient above about 10 mmHg defines clinically significant portal hypertension and allows varices to form.",
  },
  keyPoints: [
    "Resuscitate first: ABCDE, two large-bore cannulas, cross-match, major haemorrhage protocol if needed.",
    "Peptic ulcer is the commonest cause; varices are the most dangerous.",
    "Suspected varices: terlipressin and antibiotics before endoscopy, then band ligation.",
    "Glasgow-Blatchford score before endoscopy; Rockall score after.",
    "Raised urea with normal creatinine suggests upper GI bleeding.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Mucosal defence and low-pressure portal flow",
      why: {
        beginner: "Mucus protects the lining from acid, and gut veins drain through the liver gently.",
        student: "Mucus, bicarbonate and prostaglandin-driven blood flow protect against acid; the portal system runs at low pressure.",
      },
      claims: ["GIP-HAE-010"],
    },
    {
      id: "ulcer",
      kind: "process",
      label: "Peptic ulcer erodes into an artery",
      from: [{ id: "normal", verb: "fails when H. pylori or NSAIDs cause", type: "causes" }],
      why: {
        beginner: "A sore in the stomach or duodenum digests deeper until it opens a blood vessel.",
        student: "H. pylori, NSAIDs, aspirin and steroids with NSAIDs; a posterior duodenal ulcer can erode the gastroduodenal artery. Often epigastric pain beforehand.",
      },
      claims: ["GIP-HAE-010"],
    },
    {
      id: "varices",
      kind: "process",
      label: "Portal hypertension: varices rupture",
      from: [{ id: "normal", verb: "is overwhelmed when cirrhosis causes", type: "causes" }],
      predict: "Why does a cirrhotic liver make veins at the lower oesophagus swell?",
      why: {
        beginner: "A scarred liver blocks blood flow, so blood takes a detour through thin veins in the gullet, which can burst.",
        student: "Raised resistance in the cirrhotic liver diverts portal blood through portosystemic collaterals at the gastro-oesophageal junction; thin-walled varices rupture with brisk, large-volume bleeding.",
      },
      claims: ["GIP-HAE-010"],
    },
    {
      id: "tear",
      kind: "process",
      label: "Mallory-Weiss tear after forceful retching",
      from: [{ id: "normal", verb: "is torn when retching causes", type: "causes" }],
      why: {
        beginner: "Heavy retching can tear the lining where the gullet meets the stomach.",
        student: "Mucosal tear at the gastro-oesophageal junction after vomiting, often with alcohol; blood follows initially clear vomit; usually self-limiting.",
      },
      claims: ["GIP-HAE-010"],
    },
    {
      id: "inflam",
      kind: "process",
      label: "Oesophagitis, gastritis or tumour ooze",
      from: [{ id: "normal", verb: "is eroded when acid, drugs or cancer cause", type: "causes" }],
      why: {
        beginner: "Inflamed lining or a growth oozes small amounts of blood.",
        student: "Reflux oesophagitis, erosive gastritis (alcohol, NSAIDs), gastric or oesophageal cancer (weight loss, dysphagia, anaemia). Usually smaller, slower bleeding.",
      },
      claims: ["GIP-HAE-010"],
    },
    {
      id: "vomit",
      kind: "symptom",
      label: "Fresh red blood or coffee-ground vomit",
      from: [
        { id: "ulcer", verb: "causes", type: "causes" },
        { id: "varices", verb: "causes large-volume", type: "causes" },
        { id: "tear", verb: "causes", type: "causes" },
        { id: "inflam", verb: "causes", type: "causes" },
      ],
      why: {
        beginner: "Fresh red blood means fast bleeding; dark granules like coffee grounds mean blood that has sat in stomach acid.",
        student: "Brisk bleeding gives fresh blood and clots; slower bleeding is altered by acid. Melaena often follows. Exclude swallowed blood from the nose and haemoptysis.",
      },
      claims: ["GIP-HAE-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Falling haemoglobin, raised urea, deranged clotting",
      from: [{ id: "vomit", verb: "is reflected by", type: "reveals" }],
      why: {
        beginner: "Blood tests show how much blood is lost and how well it clots.",
        student: "Haemoglobin may be normal early; raised urea relative to creatinine; deranged clotting and low platelets in liver disease. These feed the Glasgow-Blatchford score.",
      },
      claims: ["GIP-HAE-010", "GIP-HAE-020"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Hypovolaemic shock",
      from: [{ id: "vomit", verb: "if brisk leads to", type: "risk" }],
      why: {
        beginner: "Losing a lot of blood quickly drops the blood pressure and starves organs.",
        student: "Tachycardia, hypotension, cold peripheries, oliguria and confusion; beta-blockers may mask tachycardia. Older patients decompensate earlier.",
      },
      claims: ["GIP-HAE-010"],
    },
    {
      id: "decomp",
      kind: "complication",
      label: "Aspiration, encephalopathy and infection",
      from: [{ id: "varices", verb: "in cirrhosis also triggers", type: "risk" }],
      why: {
        beginner: "Blood can be breathed into the lungs, and in liver disease bleeding can bring on confusion and infection.",
        student: "Reduced consciousness and vomiting risk aspiration; blood in the gut is a protein load that precipitates hepatic encephalopathy; bacterial infection is common and worsens outcome.",
      },
      claims: ["GIP-HAE-010"],
    },
  ],
  mindMap: [
    { label: "Oesophagus", items: ["Varices", "Oesophagitis", "Mallory-Weiss tear", "Oesophageal cancer"] },
    { label: "Stomach and duodenum", items: ["Peptic ulcer", "Erosive gastritis", "Gastric varices", "Gastric cancer", "Dieulafoy lesion", "Angiodysplasia"] },
    { label: "Mimics", items: ["Epistaxis swallowed", "Haemoptysis", "Red food or drinks"] },
    { label: "Risk factors", items: ["NSAIDs and aspirin", "Anticoagulants", "Alcohol", "Cirrhosis", "H. pylori"] },
    { label: "Red flags", items: ["Shock", "Fresh blood with chronic liver disease", "Reduced consciousness", "Rebleeding", "Anticoagulation"] },
    { label: "Key tests", items: ["Full blood count", "Urea and electrolytes", "Clotting", "Cross-match", "Liver function", "Upper GI endoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Amount and colour: fresh red blood, clots or coffee grounds", node: "vomit", presents: ["vomiting"], claims: ["GIP-HAE-010"] },
      { text: "Black tarry stools", node: "vomit", presents: ["melaena"] },
      { text: "Epigastric pain, NSAID or aspirin use", node: "ulcer", presents: ["abdominal-pain"] },
      { text: "Heavy alcohol use or known liver disease", node: "varices" },
      { text: "Repeated retching before the blood appeared", node: "tear" },
      { text: "Weight loss, dysphagia, early satiety", node: "inflam", presents: ["weight-loss", "swallowing-problems"] },
      { text: "Anticoagulant or antiplatelet medicines", node: "labs", presents: ["patient-on-anti-coagulant-therapy", "patient-on-anti-platelet-therapy"] },
    ],
    signs: [
      { text: "Tachycardia, hypotension, cold peripheries, reduced urine output", node: "shock", presents: ["shock-presentation", "low-blood-pressure"] },
      { text: "Stigmata of chronic liver disease, ascites, splenomegaly", node: "varices", presents: ["jaundice", "abdominal-distension"] },
      { text: "Confusion or drowsiness", node: "decomp", presents: ["confusion-acute-and-chronic"] },
      { text: "Melaena on rectal examination", node: "vomit" },
    ],
    labs: [
      { text: "Low haemoglobin (may be normal early)", node: "labs", presents: ["anaemia-presentation"] },
      { text: "Urea raised out of proportion to creatinine", node: "labs" },
      { text: "Prolonged clotting and low platelets in liver disease", node: "labs", presents: ["bruising"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment, observations, two large-bore cannulas, full blood count, urea and electrolytes, liver function, clotting, cross-match",
        shows: {
          beginner: "How much blood has been lost and how urgently it must be replaced.",
          student: "Haemodynamic status, haemoglobin, urea, clotting and liver function guide resuscitation and the Glasgow-Blatchford score.",
        },
        node: "labs",
        claims: ["GIP-HAE-020"],
      },
      { test: "Glasgow-Blatchford score at first assessment", shows: "Need for intervention; very low-risk patients may be managed as outpatients.", node: "labs", claims: ["GIP-HAE-001"] },
    ],
    confirmatory: [
      { test: "Venous blood gas for lactate and rapid haemoglobin", shows: "Tissue hypoperfusion and a fast estimate of blood loss.", node: "shock", claims: ["GIP-HAE-020"] },
    ],
    definitive: [
      { test: "Upper GI endoscopy: immediately after resuscitation if unstable, otherwise within 24 hours", shows: "The source, with treatment at the same time (injection, clips, thermal therapy, band ligation). Rockall score after endoscopy predicts rebleeding and death.", node: "vomit", claims: ["GIP-HAE-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE resuscitation, airway protection if consciousness is reduced, activate the major haemorrhage protocol for massive bleeding", claims: ["GIP-HAE-001", "GIP-HAE-020"] },
      { action: "Transfuse red cells (restrictive approach unless unstable or bleeding heavily), platelets and clotting factors as needed; manage anticoagulants and antiplatelets with specialist advice", claims: ["GIP-HAE-001", "GIP-HAE-020"] },
      { action: "Suspected variceal bleed: terlipressin and broad-spectrum antibiotics before endoscopy", claims: ["GIP-HAE-001", "GIP-HAE-020"] },
    ],
    firstLine: [
      { action: "Urgent endoscopy with endoscopic haemostasis: band ligation for oesophageal varices; clips, thermal or injection therapy for ulcers", claims: ["GIP-HAE-001", "GIP-HAE-020"] },
      { action: "Proton pump inhibitor after endoscopic treatment of non-variceal bleeding; stop NSAIDs", claims: ["GIP-HAE-001", "GIP-HAE-020"] },
    ],
    definitive: [
      { action: "Test for and eradicate H. pylori after an ulcer bleed; non-selective beta-blocker and banding programme after variceal bleeding", claims: ["GIP-HAE-020"] },
    ],
    escalation: [
      { action: "Uncontrolled or recurrent bleeding: repeat endoscopy, interventional radiology embolisation or surgery for ulcers; balloon tamponade as a bridge and TIPS for varices; critical care", claims: ["GIP-HAE-001", "GIP-HAE-020"] },
    ],
  },
  reasoning: [
    { answer: "Mucus, bicarbonate and blood flow protect the lining from acid; portal blood flows through the liver at low pressure." },
    { answer: "An ulcer erodes an artery, varices rupture under portal pressure, retching tears the mucosa, or inflamed or malignant lining oozes." },
    { answer: "Blood loss leads to anaemia, shock and organ hypoperfusion; in cirrhosis also encephalopathy and infection." },
    { answer: "Fresh or coffee-ground vomit, often with melaena, tachycardia and a raised urea." },
    { answer: "Peptic ulcer, oesophagitis and gastritis, varices, Mallory-Weiss tear, upper GI cancer; exclude swallowed nosebleed and haemoptysis." },
    { answer: "Shock, chronic liver disease, reduced consciousness, ongoing or recurrent bleeding, anticoagulation." },
    { answer: "Resuscitate and transfuse, risk-score, give variceal drugs if varices are suspected, then find and stop the bleeding endoscopically." },
    { answer: "Liver disease, haemodynamic instability, anticoagulants and failure of endoscopic control change the drugs, timing and escalation." },
  ],
  twist: {
    change: "A 24-year-old who has been vomiting after a night of heavy drinking notices streaks of red blood in the last two vomits. Observations are normal and haemoglobin is normal.",
    consequence: "Likely a Mallory-Weiss tear: low risk, usually self-limiting. A low Glasgow-Blatchford score may allow outpatient management with safety-netting.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why cirrhosis causes bleeding from the lower oesophagus.",
      prompt: "Where does portal blood go when the liver resists flow?",
      keyPoints: ["Fibrosis raises intrahepatic resistance", "Portal pressure rises", "Blood diverts through portosystemic collaterals", "Thin-walled varices at the gastro-oesophageal junction rupture"],
      model: "Fibrosis and nodules raise resistance to portal flow, so portal pressure rises and blood diverts through portosystemic collaterals. At the gastro-oesophageal junction these dilate into thin-walled varices that can rupture and bleed heavily.",
      rule: "Scarred liver, high portal pressure, varices.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with ascites and jaundice vomits large amounts of fresh blood. Pulse 130, blood pressure 80/50 mmHg.",
      prompt: "What is the likely cause and which drugs are given before endoscopy?",
      keyPoints: ["Chronic liver disease", "Large fresh haematemesis with shock", "Variceal bleed", "Terlipressin and antibiotics"],
      model: "Variceal haemorrhage. Resuscitate, transfuse, and give terlipressin and broad-spectrum antibiotics before urgent endoscopy for band ligation.",
      answerLabel: "Variceal bleed",
      rule: "Liver disease plus haematemesis: terlipressin and antibiotics.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 68-year-old taking ibuprofen for arthritis has had epigastric pain for weeks and now vomits coffee-ground material. He has no signs of liver disease.",
      lead: "What is the most likely source?",
      options: [
        { text: "Peptic ulcer", why: "Correct. NSAID use and epigastric pain." },
        { text: "Oesophageal varices", why: "No features of chronic liver disease.", errorType: "discrimination" },
        { text: "Mallory-Weiss tear", why: "Follows forceful retching.", errorType: "reading" },
        { text: "Haemoptysis", why: "Coughed, frothy and bright, not coffee grounds.", errorType: "discrimination" },
        { text: "Colonic angiodysplasia", why: "A lower GI source does not cause haematemesis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "NSAIDs impair prostaglandin-driven mucosal defence; peptic ulcer is the commonest cause of upper GI bleeding.",
      rule: "NSAIDs plus epigastric pain: ulcer.",
    },
    q4: {
      kind: "investigation",
      stem: "A haemodynamically stable woman with a suspected peptic ulcer bleed has been resuscitated and her Glasgow-Blatchford score is high.",
      lead: "What is the definitive investigation and when?",
      options: [
        { text: "Upper GI endoscopy within 24 hours", why: "Correct. Diagnostic and therapeutic; immediate if unstable." },
        { text: "CT abdomen and pelvis", why: "Does not treat and is not first for an upper GI source.", errorType: "sequencing" },
        { text: "Barium swallow", why: "No role in acute bleeding.", errorType: "knowledge" },
        { text: "Colonoscopy", why: "Wrong end of the gut.", errorType: "knowledge" },
        { text: "Endoscopy as an outpatient in 2 weeks", why: "Too late for a high-risk bleed.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Endoscopy finds and treats the source; timing depends on stability.",
      rule: "Upper GI bleed: endoscopy within 24 hours, sooner if unstable.",
    },
    q5: {
      kind: "management",
      stem: "A man with known cirrhosis arrives vomiting blood. Pulse 118, blood pressure 96/60 mmHg. Two cannulas are in and blood is cross-matched.",
      lead: "What should be given next, before endoscopy?",
      options: [
        { text: "Terlipressin and broad-spectrum antibiotics", why: "Correct. Lower portal pressure and reduce infection, rebleeding and death." },
        { text: "High-dose intravenous proton pump inhibitor alone", why: "PPI is given after endoscopic treatment of non-variceal bleeding; it does not treat varices.", errorType: "discrimination" },
        { text: "Tranexamic acid", why: "Not recommended routinely for upper GI bleeding in standard UK teaching.", errorType: "knowledge" },
        { text: "Propranolol intravenously", why: "Beta-blockers are for prevention, not acute bleeding.", errorType: "sequencing" },
        { text: "Immediate TIPS", why: "Reserved for failure of endoscopic and drug treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "In suspected variceal bleeding, vasoactive drugs and antibiotics are started before endoscopy.",
      rule: "Varices: terlipressin and antibiotics, then bands.",
      safetyCritical: true,
    },
  },
  levels: {
    "Mucosal defence and low-pressure portal flow": { beginner: "The lining is protected; liver blood flows gently" },
    "Peptic ulcer erodes into an artery": { beginner: "A stomach sore opens an artery" },
    "Portal hypertension: varices rupture": { beginner: "Swollen veins in the gullet burst" },
    "Mallory-Weiss tear after forceful retching": { beginner: "Retching tears the lining" },
    "Oesophagitis, gastritis or tumour ooze": { beginner: "Inflamed lining or a growth oozes" },
    "Fresh red blood or coffee-ground vomit": { beginner: "Vomiting blood" },
    "Falling haemoglobin, raised urea, deranged clotting": { beginner: "Blood tests show the loss" },
    "Hypovolaemic shock": { beginner: "Blood pressure falls from blood loss" },
    "Aspiration, encephalopathy and infection": { beginner: "Choking on blood, confusion, infection" },
  },
  enquiry: {
    opening: "A person can lose a large volume of blood quickly and still have a normal haemoglobin when first tested.",
    questions: [
      {
        question: "Why is haemoglobin an unreliable guide to blood loss in the first hours of a bleed?",
        status: "established",
        answer: {
          beginner: "At first the blood lost is whole blood, so what is left has the same strength. It only becomes diluted as fluid moves in or is given.",
          student: "Haemorrhage removes red cells and plasma together, so concentration is unchanged until interstitial fluid shifts into the vessels and intravenous fluid dilutes the blood over hours.",
          advanced: "This is why heart rate, blood pressure, lactate and urine output, not haemoglobin alone, guide early resuscitation; the shock index and risk scores add information.",
        },
        discriminate: "Compare haemoglobin at arrival and after fluid in patients with known volumes of blood loss.",
        limits: "Chronic anaemia, previous transfusion and beta-blockers further confuse the picture.",
        claims: ["GIP-HAE-010"],
      },
    ],
  },
  sources: [S.cg141, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-HAE-010", text: "Gastric mucosal defence and the role of prostaglandins; causes of upper GI bleeding (peptic ulcer, varices, Mallory-Weiss tear, oesophagitis, gastritis, cancer); portal hypertension and variceal formation; fresh versus coffee-ground blood; raised urea after upper GI bleeding; hypovolaemic shock; aspiration, hepatic encephalopathy and infection in cirrhosis; haemoglobin lag after acute haemorrhage. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-HAE-001", text: "Use the Blatchford score at first assessment and the full Rockall score after endoscopy. Transfuse massive bleeding under local protocol; base transfusion on the full clinical picture; over-transfusion may be as damaging as under-transfusion. Endoscopy immediately after resuscitation for unstable severe bleeding; within 24 hours for everyone else. No acid suppression before endoscopy for suspected non-variceal bleeding; offer PPI after endoscopy with stigmata of recent haemorrhage. Consider repeat endoscopy at high rebleeding risk; offer repeat endoscopy for rebleeding; interventional radiology for unstable rebleeding, urgent surgery if not promptly available. Offer terlipressin at presentation for suspected variceal bleeding; stop after definitive haemostasis or 5 days (footnote: licence at publication 72 hours). Offer prophylactic antibiotics at presentation for suspected or confirmed variceal bleeding. Band ligation for oesophageal varices; consider TIPS if uncontrolled. Gastric varices: N-butyl-2-cyanoacrylate injection, TIPS if uncontrolled. Continue low-dose aspirin for secondary prevention once haemostasis is achieved; stop other NSAIDs in the acute phase; discuss clopidogrel with the specialist and patient.", source: "nice-cg141", locator: "Recommendation 1.1.1; Recommendations 1.2.1 and 1.2.2; Recommendations 1.3.1 and 1.3.2; Recommendations 1.4.3 and 1.4.4; Recommendations 1.4.5 to 1.4.7; Recommendation 1.5.1 and its footnote; Recommendation 1.5.2; Recommendations 1.5.3 to 1.5.6; Recommendations 1.6.1 to 1.6.3", review: "unreviewed" },
    { id: "GIP-HAE-020", text: "ABCDE resuscitation with large-bore access, bloods and cross-match; Glasgow-Blatchford score before and Rockall score after endoscopy; major haemorrhage protocol; restrictive transfusion with platelets and clotting factors as needed; management of antithrombotics; terlipressin and antibiotics before endoscopy for suspected varices; endoscopy immediately after resuscitation if unstable and within 24 hours otherwise; endoscopic haemostasis and band ligation; PPI after endoscopic treatment of non-variceal bleeding; no routine tranexamic acid; H. pylori eradication; beta-blocker and banding after variceal bleeding; repeat endoscopy, interventional radiology, surgery, balloon tamponade and TIPS for failure. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
