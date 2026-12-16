import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Variceal disease, including oesophageal varices. Teaching draft, not clinically reviewed.
 * NICE CG141 and NG50 read on 2026-12-16.
 */
export const varicealDisease: TopicPage = {
  slug: "variceal-disease",
  vignette: {
    text:
      "A 54-year-old man who drinks heavily vomits a large amount of bright red blood at home. In the emergency department his pulse is 122, blood pressure 88/52, and he is drowsy. He has spider naevi on his chest, a distended abdomen and palpable splenomegaly. Platelets 62 x 10^9/L.",
    question: "Why would veins in his oesophagus bleed this much, and which two drugs should start before endoscopy?",
    reveal:
      "Bleeding oesophageal varices from portal hypertension in cirrhosis. After resuscitation, offer terlipressin and prophylactic antibiotics at presentation, then endoscopy with band ligation immediately after resuscitation because he is unstable.",
  },
  summary: {
    beginner:
      "When the liver is badly scarred, blood struggles to flow through it. The blood takes detours through small veins at the bottom of the food pipe, which swell and can burst and bleed heavily.",
    student:
      "Varices are dilated portosystemic collateral veins that form when portal pressure rises, usually from cirrhosis. Oesophageal varices can rupture, causing major upper GI bleeding with high mortality. Prevention uses carvedilol or propranolol, or band ligation. Acute bleeding is treated with resuscitation, terlipressin, antibiotics and endoscopic band ligation, with TIPS if bleeding is not controlled.",
    advanced:
      "Clinically significant portal hypertension is a hepatic venous pressure gradient above 10 mmHg; varices bleed more likely when it exceeds about 12 mmHg. Variceal wall tension follows Laplace's law: tension rises with pressure and radius and falls with wall thickness, which is why large, thin-walled varices with red signs bleed.",
  },
  normal: {
    beginner: "Blood from the gut flows through the liver before returning to the heart. The liver normally lets it through easily.",
    student:
      "The portal vein carries blood from the gut and spleen through the liver sinusoids to the hepatic veins. Normal portal pressure is low, and small connections between portal and systemic veins at the gastro-oesophageal junction, rectum and umbilicus carry little blood.",
    advanced:
      "Portal pressure equals portal flow multiplied by intrahepatic resistance. In cirrhosis both rise: resistance from fibrosis and sinusoidal vasoconstriction, and flow from splanchnic vasodilatation.",
  },
  keyPoints: [
    "Suspected variceal bleeding: terlipressin and prophylactic antibiotics at presentation.",
    "Oesophageal varices: band ligation. Gastric varices: cyanoacrylate injection. TIPS if not controlled.",
    "Unstable severe bleeding: endoscopy immediately after resuscitation; others within 24 hours.",
    "Blatchford score at first assessment; full Rockall score after endoscopy.",
    "Medium or large varices: carvedilol or propranolol, or band ligation if beta-blockers are not suitable.",
  ],
  mechanism: [
    {
      id: "cirrhosis",
      kind: "trigger",
      label: "Cirrhosis raises resistance to portal flow",
      why: {
        beginner: "Scarring in the liver makes it hard for blood to flow through.",
        student: "Fibrosis and regenerative nodules distort the sinusoids, and stellate cells contract, raising intrahepatic resistance.",
      },
      claims: ["GI-VAR-010"],
    },
    {
      id: "portalhtn",
      kind: "process",
      label: "Portal hypertension",
      from: [{ id: "cirrhosis", verb: "raises pressure upstream", type: "causes" }],
      why: "Higher resistance plus increased splanchnic inflow raise pressure in the portal vein. NICE gives a hepatic venous pressure gradient above 10 mmHg or the presence of varices as examples of clinically significant portal hypertension.",
      claims: ["GI-VAR-006"],
    },
    {
      id: "collaterals",
      kind: "process",
      label: "Collateral veins open and dilate",
      from: [{ id: "portalhtn", verb: "diverts blood", type: "causes" }],
      predict: "Where in the body do portal and systemic veins already meet, and what would happen to those small veins if portal pressure rose?",
      why: {
        beginner: "Blood finds other routes back to the heart through small veins that swell.",
        student: "Blood is diverted through portosystemic connections. At the gastro-oesophageal junction, left gastric vein tributaries dilate into submucosal varices.",
      },
      claims: ["GI-VAR-010"],
    },
    {
      id: "spleen",
      kind: "sign",
      label: "Splenomegaly and low platelets",
      from: [{ id: "portalhtn", verb: "congests the spleen", type: "causes" }],
      why: "Back-pressure enlarges the spleen, which pools platelets (hypersplenism). Reduced liver thrombopoietin adds to thrombocytopenia.",
      claims: ["GI-VAR-010"],
    },
    {
      id: "rupture",
      kind: "process",
      label: "Variceal wall ruptures",
      from: [{ id: "collaterals", verb: "thin walls under tension", type: "causes" }],
      why: {
        beginner: "The swollen veins have thin walls and can burst.",
        student: "Wall tension rises with pressure and diameter. Large varices with thin walls and red signs on endoscopy are most likely to rupture.",
      },
      claims: ["GI-VAR-010"],
    },
    {
      id: "haematemesis",
      kind: "symptom",
      label: "Large haematemesis and melaena",
      from: [{ id: "rupture", verb: "bleeds into the lumen", type: "causes" }],
      why: "High-pressure venous bleeding is brisk. Blood in the gut is digested, producing melaena.",
      claims: ["GI-VAR-001"],
    },
    {
      id: "shock",
      kind: "sign",
      label: "Hypovolaemic shock",
      from: [{ id: "haematemesis", verb: "loses circulating volume", type: "causes" }],
      why: "Rapid loss of blood volume causes tachycardia and hypotension; impaired clotting and low platelets in cirrhosis make bleeding harder to stop.",
      claims: ["GI-VAR-002"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Infection and encephalopathy after the bleed",
      from: [{ id: "haematemesis", verb: "brings blood and bacteria into play", type: "risk" }],
      why: {
        beginner: "After a bleed, infections and confusion are common.",
        student: "Bleeding in cirrhosis is followed by bacterial infection, which increases rebleeding and death, hence prophylactic antibiotics. Digested blood is a protein load that can precipitate hepatic encephalopathy.",
      },
      claims: ["GI-VAR-003"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Cirrhosis (alcohol, viral, MASLD)", "Portal vein thrombosis", "Schistosomiasis worldwide"] },
    { label: "Mechanism", items: ["Raised intrahepatic resistance", "Splanchnic vasodilatation", "Portosystemic collaterals", "Wall tension and rupture"] },
    { label: "Signs", items: ["Haematemesis and melaena", "Shock", "Splenomegaly", "Stigmata of chronic liver disease", "Ascites"] },
    { label: "Acute treatment", items: ["Resuscitate", "Terlipressin", "Antibiotics", "Band ligation", "TIPS if uncontrolled"] },
    { label: "Prevention", items: ["Endoscopy after cirrhosis diagnosis", "Carvedilol or propranolol", "Band ligation if beta-blocker unsuitable"] },
  ],
  presentation: {
    symptoms: [
      { text: "Vomiting large amounts of fresh blood", node: "haematemesis", presents: ["haematemesis"], claims: ["GI-VAR-001"] },
      { text: "Black, tarry stools", node: "haematemesis", presents: ["melaena"] },
      { text: "Dizziness or collapse", node: "shock" },
      { text: "Confusion or drowsiness", node: "infection" },
    ],
    signs: [
      { text: "Tachycardia and hypotension", node: "shock" },
      { text: "Splenomegaly", node: "spleen", presents: ["organomegaly"] },
      { text: "Ascites, spider naevi, jaundice", node: "portalhtn", presents: ["abdominal-distension", "jaundice"] },
    ],
    labs: [
      { text: "Low platelets", node: "spleen" },
      { text: "Prolonged prothrombin time and low albumin", node: "cirrhosis" },
    ],
  },
  investigations: {
    initial: [
      { test: "Blatchford score at first assessment", shows: "Estimates the need for intervention; a score of 0 may allow early discharge, which is rarely the case in variceal bleeding.", claims: ["GI-VAR-002"] },
      { test: "Full blood count, clotting, liver tests, urea, group and crossmatch", shows: "Guides transfusion: platelets if actively bleeding and below 50 x 10^9/L; fresh frozen plasma if prothrombin time or aPTT is more than 1.5 times normal.", claims: ["GI-VAR-002"] },
    ],
    confirmatory: [
      {
        test: "Upper GI endoscopy",
        shows: {
          beginner: "A camera finds and treats the bleeding vein.",
          student: "Immediately after resuscitation if unstable with severe bleeding; within 24 hours for others. Diagnoses and treats the varix.",
        },
        node: "rupture",
        claims: ["GI-VAR-004"],
      },
    ],
    definitive: [
      { test: "Full Rockall score after endoscopy", shows: "Estimates rebleeding and mortality risk.", claims: ["GI-VAR-002"] },
      { test: "Screening endoscopy after a diagnosis of cirrhosis", shows: "Finds varices before they bleed, unless the person is starting carvedilol or propranolol anyway. Repeat every 3 years if none found and not on a beta-blocker.", node: "collaterals", claims: ["GI-VAR-005"] },
    ],
  },
  management: {
    immediate: [
      { action: "Resuscitate; transfuse on the full clinical picture, avoiding over-transfusion", claims: ["GI-VAR-002"] },
      { action: "Terlipressin at presentation for suspected variceal bleeding; stop after haemostasis or 5 days", detail: "NICE notes that its duration beyond the licence (72 hours at publication) is off-label.", claims: ["GI-VAR-001"] },
      { action: "Prophylactic antibiotics at presentation", claims: ["GI-VAR-001", "GI-VAR-003"] },
    ],
    firstLine: [
      { action: "Oesophageal varices: endoscopic band ligation", claims: ["GI-VAR-001"] },
      { action: "Gastric varices: endoscopic injection of N-butyl-2-cyanoacrylate", claims: ["GI-VAR-001"] },
    ],
    definitive: [
      { action: "TIPS if bleeding is not controlled by band ligation or cyanoacrylate", claims: ["GI-VAR-001"] },
      { action: "Prevent first bleed from medium or large varices: carvedilol or propranolol, or band ligation if not tolerated, contraindicated or not practical", claims: ["GI-VAR-006"] },
    ],
    escalation: [
      { action: "Refer to a specialist hepatology centre; treat alcohol dependence and the cause of cirrhosis", claims: ["GI-VAR-007"] },
      { action: "Start beta-blockers low and titrate to heart rate and blood pressure; avoid carvedilol in severe hepatic impairment", claims: ["GI-VAR-007"] },
    ],
  },
  reasoning: [
    { answer: "Portal blood flows through the liver at low pressure; portosystemic connections carry little blood." },
    { answer: "Cirrhosis raises resistance, portal pressure rises, and collaterals at the oesophagus dilate into varices." },
    { answer: "Thin-walled, high-pressure varices rupture, causing large haematemesis, shock, and later infection and encephalopathy." },
    { answer: "Large haematemesis in someone with stigmata of chronic liver disease, splenomegaly and low platelets." },
    { answer: "Peptic ulcer bleeding, Mallory-Weiss tear, portal hypertensive gastropathy, oesophageal cancer." },
    { answer: "Signs of chronic liver disease make varices likely; retching before the bleed suggests a Mallory-Weiss tear." },
    { answer: "Resuscitate, terlipressin and antibiotics at presentation, then endoscopy and band ligation." },
    { answer: "Do not wait for endoscopy to start terlipressin and antibiotics; over-transfusion can raise portal pressure." },
  ],
  twist: {
    change: "Same man, now stable after band ligation, with medium-sized varices found on a later check and no bleeding.",
    consequence: "The question becomes preventing the next bleed. NICE offers carvedilol or propranolol for medium or large varices, or band ligation if beta-blockers are not tolerated or he cannot take tablets regularly.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why liver scarring makes veins in the oesophagus bleed.",
      prompt: "Follow portal blood from the gut to the oesophagus.",
      keyPoints: ["Fibrosis raises resistance to flow through the liver", "Portal pressure rises", "Blood diverts through portosystemic collaterals", "Veins at the gastro-oesophageal junction dilate into varices", "Thin walls under high tension rupture"],
      model: "Fibrosis raises intrahepatic resistance, so portal pressure rises. Blood diverts through portosystemic connections, including veins at the gastro-oesophageal junction, which dilate into thin-walled varices. High pressure and large diameter raise wall tension until they rupture.",
      rule: "Raised portal pressure finds the weakest detour.",
    },
    q2: {
      kind: "recognition",
      stem: "A 60-year-old woman with known cirrhosis has a routine endoscopy. Large blue tortuous veins with red spots run up the lower oesophagus.",
      prompt: "What is the finding, and what does NICE offer to prevent a first bleed?",
      keyPoints: ["Large oesophageal varices with red signs", "High bleeding risk", "Carvedilol or propranolol", "Band ligation if beta-blockers unsuitable"],
      model: "Large oesophageal varices with red signs, at high risk of bleeding. NICE offers carvedilol or propranolol, or band ligation if beta-blockers are not tolerated, contraindicated, or she cannot take tablets regularly. Simultaneous band ligation can be considered at the endoscopy.",
      answerLabel: "Large oesophageal varices",
      rule: "Medium or large varices: beta-blocker or bands.",
    },
    q3: {
      kind: "investigation",
      stem: "A 47-year-old man with cirrhosis vomits blood. Pulse 128, blood pressure 82/50 despite initial fluids.",
      lead: "When should endoscopy happen?",
      options: [
        { text: "Immediately after resuscitation", why: "Correct. He is unstable with severe bleeding." },
        { text: "Within 24 hours", why: "That timing is for patients who are not unstable.", errorType: "threshold" },
        { text: "Once his haemoglobin is above 100 g/L", why: "Endoscopy should not wait for a transfusion target.", errorType: "sequencing" },
        { text: "After a CT angiogram", why: "Endoscopy diagnoses and treats; CT is not the first step.", errorType: "knowledge" },
        { text: "Next routine list", why: "Unsafe in active severe bleeding.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "CG141 1.3.1: offer endoscopy to unstable patients with severe acute upper GI bleeding immediately after resuscitation.",
      rule: "Unstable: scope immediately after resuscitation.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A man with alcohol-related cirrhosis has a large haematemesis. He is being resuscitated and endoscopy is being arranged.",
      lead: "What should be given now?",
      options: [
        { text: "Terlipressin and prophylactic antibiotics", why: "Correct. Both are offered at presentation for suspected variceal bleeding." },
        { text: "A PPI infusion before endoscopy", why: "NICE advises against acid suppression before endoscopy in suspected non-variceal bleeding; it does not treat varices.", errorType: "discrimination" },
        { text: "Tranexamic acid alone", why: "Not the NICE-recommended treatment for variceal bleeding.", errorType: "knowledge" },
        { text: "Propranolol intravenously", why: "Beta-blockers are for prevention, not acute bleeding with shock.", errorType: "sequencing" },
        { text: "Wait for endoscopy before any drug", why: "Terlipressin and antibiotics should start at presentation.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "CG141 1.5.1 and 1.5.2: terlipressin and prophylactic antibiotics at presentation; NG50 also offers IV antibiotics for people with cirrhosis and upper GI bleeding.",
      rule: "Cirrhosis plus bleed: terlipressin and antibiotics now.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "Band ligation fails to control bleeding from oesophageal varices.",
      lead: "What should be considered next?",
      options: [
        { text: "Transjugular intrahepatic portosystemic shunt (TIPS)", why: "Correct. NICE: consider TIPS if band ligation fails." },
        { text: "Cyanoacrylate injection", why: "This is the first-line treatment for gastric, not oesophageal, varices.", errorType: "discrimination" },
        { text: "Adrenaline injection alone", why: "Adrenaline monotherapy is not used even for non-variceal bleeding.", errorType: "knowledge" },
        { text: "Start propranolol and observe", why: "Does not stop active bleeding.", errorType: "sequencing" },
        { text: "Liver transplant tonight", why: "Not the immediate rescue for uncontrolled variceal bleeding.", errorType: "application" },
      ],
      correct: 0,
      explanation: "CG141 1.5.4: consider TIPS if bleeding from oesophageal varices is not controlled by band ligation. TIPS lowers portal pressure by shunting blood past the liver.",
      rule: "Bands fail: lower the pressure with TIPS.",
    },
  },
  levels: {
    "Cirrhosis raises resistance to portal flow": { beginner: "A scarred liver blocks blood flow" },
    "Portal hypertension": { beginner: "Pressure builds up in the gut's veins" },
    "Collateral veins open and dilate": { beginner: "Blood takes detours, and small veins swell" },
    "Splenomegaly and low platelets": { beginner: "A big spleen and fewer clotting cells" },
    "Variceal wall ruptures": { beginner: "A swollen vein bursts" },
    "Large haematemesis and melaena": { beginner: "Vomiting lots of blood, black poo" },
    "Hypovolaemic shock": { beginner: "Dangerous blood loss" },
    "Infection and encephalopathy after the bleed": { beginner: "Infection and confusion afterwards" },
    "Higher resistance plus increased splanchnic inflow raise pressure in the portal vein. NICE gives a hepatic venous pressure gradient above 10 mmHg or the presence of varices as examples of clinically significant portal hypertension.": {
      advanced: "Nitric oxide-mediated splanchnic vasodilatation raises portal inflow, so lowering inflow (non-selective beta-blockade of beta-1 cardiac output and beta-2 splanchnic dilatation, or terlipressin's splanchnic vasoconstriction) lowers portal pressure. Carvedilol adds alpha-1 blockade, which lowers intrahepatic resistance.",
    },
    "Blood is diverted through portosystemic connections. At the gastro-oesophageal junction, left gastric vein tributaries dilate into submucosal varices.": {
      advanced: "Other collateral beds include the rectum, the umbilicus (caput medusae via the paraumbilical veins) and the retroperitoneum, but oesophageal varices bleed most because they lie superficially in the submucosa with little support, and negative intrathoracic pressure may add to transmural pressure.",
    },
    "Terlipressin at presentation for suspected variceal bleeding; stop after haemostasis or 5 days": {
      beginner: "A drug that narrows gut blood vessels to lower the pressure in the varices.",
      advanced: "Terlipressin is a vasopressin analogue acting on V1 receptors to constrict splanchnic arterioles and reduce portal inflow. It can cause ischaemia and hyponatraemia, so monitor.",
    },
  },
  enquiry: {
    opening: "Varices teach a general rule: pressure finds the weakest route. The open questions are about when to intervene before that happens.",
    questions: [
      {
        question: "Should everyone with portal hypertension take a beta-blocker, even before varices appear?",
        status: "debated",
        answer: {
          beginner: "Experts are still working this out.",
          student: "NICE now suggests considering carvedilol to prevent decompensation in clinically significant portal hypertension, and lists its effectiveness as a research priority.",
          advanced: "Trials suggest benefit in clinically significant portal hypertension, but how best to identify it non-invasively (liver stiffness, platelets) and whether benefit holds across causes is still being studied.",
        },
        claims: ["GI-VAR-006"],
        discriminate: "Randomised trials in people with non-invasively defined portal hypertension, measuring decompensation.",
      },
      {
        question: "Why do antibiotics reduce deaths after a variceal bleed when the problem is bleeding, not infection?",
        status: "established",
        answer: {
          beginner: "Bleeding lets gut germs cause infections, and infections make bleeding and liver failure worse.",
          student: "Bacterial infection after the bleed is common and is associated with failure to control bleeding and with rebleeding. Preventing it improves outcomes.",
          advanced: "Proposed links include endotoxin-driven increases in portal pressure and impaired platelet function; the relative contribution of each is less certain.",
        },
        claims: ["GI-VAR-003"],
      },
    ],
  },
  sources: [S.cg141, S.ng50, S.textbook],
  claims: [
    { id: "GI-VAR-001", text: "Terlipressin at presentation for suspected variceal bleeding (stop after haemostasis or 5 days); prophylactic antibiotics at presentation; band ligation for oesophageal varices; TIPS if not controlled; cyanoacrylate for gastric varices, TIPS if not controlled.", source: "nice-cg141", locator: "Recommendations 1.5.1 to 1.5.6", review: "unreviewed" },
    { id: "GI-VAR-002", text: "Blatchford score at first assessment, full Rockall after endoscopy; transfusion on the full clinical picture; platelets if actively bleeding and below 50 x 10^9/L; FFP if PT/INR or aPTT above 1.5 times normal.", source: "nice-cg141", locator: "Recommendations 1.1.1, 1.2.2 and 1.2.4", review: "unreviewed" },
    { id: "GI-VAR-003", text: "Offer prophylactic intravenous antibiotics for people with cirrhosis who have upper GI bleeding.", source: "nice-ng50", locator: "Recommendation 1.9.1", review: "unreviewed" },
    { id: "GI-VAR-004", text: "Endoscopy immediately after resuscitation for unstable patients with severe bleeding; within 24 hours for others.", source: "nice-cg141", locator: "Recommendations 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GI-VAR-005", text: "Offer endoscopy after diagnosis of cirrhosis unless planning carvedilol or propranolol; every 3 years if none found and not on these; consider simultaneous band ligation for medium or large varices.", source: "nice-ng50", locator: "Recommendations 1.4.1 to 1.4.3", review: "unreviewed" },
    { id: "GI-VAR-006", text: "Clinically significant portal hypertension (for example HVPG above 10 mmHg or varices): consider carvedilol first, propranolol second, to prevent decompensation. Medium or large varices: carvedilol or propranolol, or band ligation if not tolerated, contraindicated or not practical.", source: "nice-ng50", locator: "Recommendations 1.6.1 and 1.7.2", review: "unreviewed" },
    { id: "GI-VAR-007", text: "Refer people with or at high risk of complications to specialist hepatology; caution with carvedilol and propranolol, start low and titrate; avoid carvedilol in severe hepatic impairment.", source: "nice-ng50", locator: "Recommendations 1.2.1, 1.5.1 and 1.5.2", review: "unreviewed" },
    { id: "GI-VAR-010", text: "Mechanism: intrahepatic resistance, portosystemic collaterals, hypersplenism, wall tension and rupture, splanchnic vasodilatation.", source: "physiology-text", review: "unreviewed" },
  ],
};
