import type { TopicPage } from "../types";

/**
 * Gastrointestinal bleeding. This first draft covers acute upper GI bleeding;
 * lower GI bleeding is still to be written. Teaching draft, not clinically reviewed.
 * NICE CG141 recommendations were read on 2026-12-15.
 */
export const giBleeding: TopicPage = {
  slug: "gi-bleeding",
  vignette: {
    text:
      "A 64-year-old man has passed black, sticky, foul-smelling stools for 2 days and fainted at home this morning. He takes ibuprofen most days for knee pain. Pulse 108 beats per minute, blood pressure 98/60 mmHg. Haemoglobin 128 g/L, urea 18 mmol/L, creatinine 85 micromol/L.",
    question: "Where is the problem, why is the urea so high when the creatinine is normal, and why might the haemoglobin still look reassuring?",
    reveal:
      "An acute upper gastrointestinal bleed, probably from an NSAID-related peptic ulcer. Digested blood raises the urea. Haemoglobin is a concentration, so it falls only after fluid moves back into the vessels.",
  },
  summary: {
    beginner:
      "Bleeding into the gut, usually from an ulcer or from swollen veins. The blood may be vomited or passed as black stool. The danger is losing so much blood that the circulation fails.",
    student:
      "This draft covers acute upper gastrointestinal bleeding: blood loss proximal to the ligament of Treitz, most often from peptic ulcer disease or varices. It presents with haematemesis or melaena, is risk-assessed with the Blatchford score, resuscitated, and then diagnosed and treated at endoscopy. Lower gastrointestinal bleeding is not yet written.",
    advanced:
      "Variceal and non-variceal bleeding share resuscitation and endoscopy but differ in drug treatment at presentation and in the endoscopic technique. NICE CG141 is for people over 16 and dates from 2012, last updated 2016.",
  },
  normal: {
    beginner: "Blood stays inside vessels, and the stomach's lining protects itself from its own acid.",
    student:
      "Gastric and duodenal mucosa resist acid and pepsin with mucus, bicarbonate, prostaglandin-supported blood flow and rapid cell renewal. Portal venous blood drains through the liver at low pressure, so the small veins at the gastro-oesophageal junction stay small.",
    advanced:
      "Mucosal prostaglandins (made by cyclo-oxygenase) sustain mucus, bicarbonate and blood flow, which is why NSAIDs weaken defence. The portal pressure gradient is normally low; a high gradient opens portosystemic collaterals.",
  },
  keyPoints: [
    "Blatchford score at first assessment, full Rockall score after endoscopy.",
    "Endoscopy immediately after resuscitation if unstable and severe, otherwise within 24 hours.",
    "Suspected varices: terlipressin and antibiotics at presentation.",
    "No proton pump inhibitor before endoscopy for suspected non-variceal bleeding.",
    "Haemoglobin can look normal early. Judge loss by the circulation.",
  ],
  mechanism: [
    {
      id: "ulcer",
      kind: "trigger",
      label: "Peptic ulcer erodes into a vessel",
      why: {
        beginner: "An ulcer is a raw patch in the stomach or duodenum. If it deepens into a blood vessel, it bleeds.",
        student:
          "When acid and pepsin outweigh mucosal defence, often because of Helicobacter pylori or NSAIDs, an ulcer forms. If its base reaches a submucosal artery, the vessel bleeds. A posterior duodenal ulcer can erode the gastroduodenal artery.",
      },
      claims: ["GI-BLD-014"],
    },
    {
      id: "varix",
      kind: "trigger",
      label: "High portal pressure ruptures a varix",
      why: {
        beginner: "In scarred livers, blood backs up and finds detours through thin veins in the oesophagus, which can burst.",
        student:
          "Cirrhosis raises resistance to portal flow. Portal pressure rises and portosystemic collaterals dilate at the gastro-oesophageal junction. These thin-walled varices rupture when wall tension is high.",
      },
      claims: ["GI-BLD-014"],
    },
    {
      id: "loss",
      kind: "process",
      label: "Whole blood leaves the circulation into the gut",
      from: [
        { id: "ulcer", verb: "bleeds", type: "causes" },
        { id: "varix", verb: "bleeds", type: "causes" },
      ],
      why: "Blood leaves the vessels into the lumen. Red cells and plasma are lost together, which matters for how blood tests change.",
    },
    {
      id: "haematemesis",
      kind: "symptom",
      label: "Haematemesis: fresh or coffee-ground",
      from: [{ id: "loss", verb: "fills the stomach", type: "causes" }],
      why: {
        beginner: "Blood in the stomach makes people sick. Blood that has sat in acid turns dark brown.",
        student:
          "Blood in the stomach provokes vomiting. Fresh red blood suggests brisk bleeding; acid converts haemoglobin to brown-black haematin, giving coffee-ground vomit.",
      },
    },
    {
      id: "melaena",
      kind: "symptom",
      label: "Melaena: black, tarry, foul-smelling stool",
      from: [{ id: "loss", verb: "travels down the gut", type: "causes" }],
      why: {
        beginner: "Blood that travels all the way through the gut is digested and comes out black and sticky.",
        student:
          "Haemoglobin is digested and oxidised during transit, so melaena usually means an upper source. A very brisk upper bleed can still reach the rectum red, usually with shock.",
      },
    },
    {
      id: "urea",
      kind: "lab",
      label: "Urea raised more than creatinine",
      from: [{ id: "loss", verb: "is digested and absorbed", type: "causes" }],
      predict: "Blood is mostly protein. What happens to that protein in the gut?",
      why: {
        beginner: "The body digests the blood like a protein meal, and the waste from that protein shows up as urea.",
        student:
          "Blood proteins are digested to amino acids, absorbed, and their nitrogen is converted to urea in the liver. Reduced kidney perfusion adds to it. Creatinine, made from muscle, does not share this extra input.",
      },
      claims: ["GI-BLD-014"],
    },
    {
      id: "volume",
      kind: "process",
      label: "Circulating volume falls",
      from: [{ id: "loss", verb: "removes volume", type: "causes" }],
      why: "Less blood returns to the heart, so stroke volume falls.",
    },
    {
      id: "compensation",
      kind: "compensation",
      label: "Tachycardia and vasoconstriction hold blood pressure",
      from: [{ id: "volume", verb: "triggers the baroreflex", type: "compensates" }],
      why: {
        beginner: "The heart speeds up and the vessels tighten to keep blood pressure up, so blood pressure can look normal at first.",
        student:
          "Baroreceptor unloading raises sympathetic output: tachycardia, pallor, cool peripheries and a narrowed pulse pressure. Young people can hold blood pressure until late; beta-blockers can mask the tachycardia.",
      },
    },
    {
      id: "haemoglobin",
      kind: "lab",
      label: "Haemoglobin falls later than the blood loss",
      from: [{ id: "volume", verb: "is diluted only after fluid shifts", type: "reveals" }],
      predict: "If he loses a litre of whole blood, does the concentration of haemoglobin in what remains change straight away?",
      why: {
        beginner: "The test measures how concentrated the blood is, not how much is left. Losing whole blood does not change that at first.",
        student:
          "Haemoglobin is a concentration. Whole-blood loss removes cells and plasma together, so it barely changes at first. It falls over hours as interstitial fluid moves into the vessels and intravenous fluids dilute what remains.",
      },
      claims: ["GI-BLD-014"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Hypovolaemic shock and organ hypoperfusion",
      from: [{ id: "compensation", verb: "fails when loss outruns it", type: "worsens" }],
      why: {
        beginner: "If bleeding continues, the body cannot keep up and organs stop getting enough blood.",
        student:
          "Once compensation is exhausted, blood pressure falls, perfusion of the kidneys, brain and heart falls, lactate rises and urine output drops.",
      },
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Peptic ulcer", "Varices", "Oesophagitis and gastritis", "Mallory-Weiss tear", "Malignancy"] },
    { label: "Mechanism", items: ["Vessel erosion or variceal rupture", "Whole blood loss", "Digested blood raises urea", "Baroreflex compensation"] },
    { label: "Presentation", items: ["Haematemesis", "Melaena", "Syncope", "Tachycardia, hypotension"] },
    { label: "Tests", items: ["Blatchford score", "Bloods, clotting, crossmatch", "Endoscopy", "Rockall score after endoscopy"] },
    { label: "Management", items: ["Resuscitate", "Transfuse by the full picture", "Terlipressin and antibiotics if variceal", "Endoscopic haemostasis", "PPI after endoscopy if stigmata"] },
    { label: "Escalation", items: ["Rebleed: repeat endoscopy", "Unstable rebleed: interventional radiology or surgery", "Uncontrolled varices: TIPS"] },
    { label: "Mimics", items: ["Swallowed blood from the nose", "Iron or bismuth darkening stool", "Lower GI bleeding"] },
  ],
  presentation: {
    symptoms: [
      { text: "Vomiting blood, fresh or like coffee grounds", presents: ["haematemesis", "vomiting"], node: "haematemesis" },
      { text: "Black, tarry stools", presents: ["melaena", "stool-colour-change"], node: "melaena" },
      { text: "Light-headedness or fainting", node: "volume" },
      {
        text: "Clues to the cause: NSAIDs or aspirin, alcohol, known liver disease, retching before the bleed",
        node: "ulcer",
        detail: { student: "Retching then bleeding suggests a Mallory-Weiss tear; liver disease raises suspicion of varices." },
      },
    ],
    signs: [
      { text: "Tachycardia, pallor, cool peripheries", node: "compensation" },
      { text: "Hypotension or a postural drop", node: "shock" },
      { text: "Signs of chronic liver disease, such as ascites or spider naevi", presents: ["abdominal-distension"], node: "varix" },
      { text: "Melaena on rectal examination", presents: ["melaena"], node: "melaena" },
    ],
    labs: [
      { text: "Urea raised out of proportion to creatinine", node: "urea" },
      { text: "Haemoglobin normal at first, then falling", node: "haemoglobin" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blatchford score at first assessment",
        shows: {
          beginner: "A checklist score that estimates who needs hospital treatment.",
          student:
            "Uses urea, haemoglobin, systolic blood pressure, pulse, melaena, syncope, liver disease and heart failure. A score of 0 identifies people who may be discharged early.",
        },
        node: "urea",
        claims: ["GI-BLD-001", "GI-BLD-002", "GI-BLD-014"],
      },
      {
        test: "Full blood count, urea and electrolytes, liver tests, clotting, group and crossmatch",
        shows: "Baseline haemoglobin, platelets and clotting to guide transfusion, kidney function and clues to liver disease.",
        node: "haemoglobin",
        claims: ["GI-BLD-004"],
      },
    ],
    confirmatory: [
      {
        test: "Upper gastrointestinal endoscopy (oesophagogastroduodenoscopy)",
        shows: {
          student:
            "Finds the source and treats it. Unstable patients with severe bleeding: immediately after resuscitation. Everyone else: within 24 hours of admission.",
        },
        claims: ["GI-BLD-005"],
      },
    ],
    definitive: [
      {
        test: "Full Rockall score after endoscopy",
        shows: "Adds the endoscopic diagnosis and signs of recent haemorrhage to estimate the risk of rebleeding and death.",
        claims: ["GI-BLD-001"],
      },
      {
        test: "Repeat endoscopy if at high risk of rebleeding",
        shows: "Especially when there is doubt about haemostasis at the first endoscopy.",
        claims: ["GI-BLD-008"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment and resuscitation with large-bore intravenous access", claims: ["GI-BLD-003"] },
      {
        action: "Transfuse in massive bleeding with blood, platelets and clotting factors under local protocol; otherwise base transfusion on the full clinical picture",
        detail: "Over-transfusion may be as damaging as under-transfusion.",
        claims: ["GI-BLD-003"],
      },
      {
        action: "Platelets only if actively bleeding with a count below 50 × 10⁹/L; fresh frozen plasma if actively bleeding with PT, INR or APTT above 1.5 times normal",
        detail: "Add cryoprecipitate if fibrinogen stays below 1.5 g/L despite fresh frozen plasma. Prothrombin complex concentrate for active bleeding on warfarin.",
        claims: ["GI-BLD-004"],
      },
      { action: "Suspected variceal bleeding: terlipressin and prophylactic antibiotics at presentation", claims: ["GI-BLD-009", "GI-BLD-010"] },
    ],
    firstLine: [
      { action: "Endoscopy: immediately after resuscitation if unstable with severe bleeding, otherwise within 24 hours", claims: ["GI-BLD-005"] },
      { action: "Do not give a proton pump inhibitor before endoscopy for suspected non-variceal bleeding", claims: ["GI-BLD-006"] },
      {
        action: "Non-variceal: mechanical clips (with or without adrenaline), thermal coagulation with adrenaline, or fibrin or thrombin with adrenaline. Never adrenaline alone",
        claims: ["GI-BLD-007"],
      },
      { action: "Proton pump inhibitor after endoscopy when there are stigmata of recent haemorrhage", claims: ["GI-BLD-006"] },
      { action: "Oesophageal varices: band ligation", claims: ["GI-BLD-011"] },
    ],
    definitive: [
      { action: "Stop NSAIDs during the acute phase; continue low-dose aspirin for secondary prevention once haemostasis is achieved", claims: ["GI-BLD-012"] },
      { action: "Discuss clopidogrel with the relevant specialist and the patient", claims: ["GI-BLD-012"] },
      {
        action: "Treat the cause: test for and eradicate Helicobacter pylori when an ulcer is found",
        detail: "Not covered by CG141. The source for this step is still to be checked.",
        claims: ["GI-BLD-014"],
      },
    ],
    escalation: [
      { action: "Rebleeding: repeat endoscopy with a view to further endoscopic treatment or emergency surgery", claims: ["GI-BLD-008"] },
      { action: "Unstable rebleeding after endoscopic treatment: interventional radiology, or urgent surgery if it is not promptly available", claims: ["GI-BLD-008"] },
      { action: "Oesophageal varices not controlled by band ligation: consider TIPS; gastric varices: cyanoacrylate injection, then TIPS if uncontrolled", claims: ["GI-BLD-011"] },
    ],
  },
  reasoning: [
    { answer: "Mucosal defence matches acid, and portal blood flows through the liver at low pressure." },
    { answer: "An ulcer erodes into an artery, or high portal pressure ruptures a varix, and whole blood is lost into the gut." },
    { answer: "Blood in the stomach is vomited; blood that travels is digested to melaena; volume loss triggers tachycardia and, later, hypotension." },
    { answer: "A raised urea with normal creatinine, a haemoglobin that may be normal at first, and a source at endoscopy." },
    { answer: "Variceal versus non-variceal bleeding; nosebleeds swallowed and vomited; iron or bismuth darkening stool; a brisk upper bleed presenting as red blood per rectum." },
    { answer: "Signs of chronic liver disease change the first drugs you give: terlipressin and antibiotics. Retching before the bleed suggests a Mallory-Weiss tear." },
    { answer: "Resuscitate, calculate the Blatchford score, and arrange endoscopy at the right time." },
    { answer: "A proton pump inhibitor before endoscopy is not recommended for suspected non-variceal bleeding. Platelets for a stable patient who is not bleeding are not recommended. Adrenaline alone at endoscopy is not recommended." },
  ],
  twist: {
    change: "Same bleed, but he has alcohol-related cirrhosis, ascites and spider naevi.",
    consequence:
      "Now suspect varices: give terlipressin and prophylactic antibiotics at presentation, and expect band ligation at endoscopy.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why someone who has just lost a large volume of blood from an ulcer can have a normal haemoglobin.",
      prompt: "Think about what the test measures.",
      keyPoints: [
        "Haemoglobin is a concentration, not an amount",
        "Whole blood is lost: cells and plasma together",
        "So the concentration barely changes at first",
        "It falls as fluid moves into the vessels and intravenous fluid dilutes the blood",
        "So judge early loss by pulse, blood pressure and perfusion",
      ],
      model:
        "Haemoglobin measures concentration. Bleeding removes red cells and plasma together, so the concentration of what remains is almost unchanged. Over hours, interstitial fluid moves into the vessels and intravenous fluids are given, which dilutes the blood and the haemoglobin falls. Early on, the pulse, blood pressure and perfusion are better guides to how much has been lost.",
      rule: "Early in a bleed, believe the circulation, not the haemoglobin.",
    },
    q2: {
      kind: "recognition",
      stem:
        "A 31-year-old woman vomited repeatedly after a night of heavy drinking. After several bouts of retching she vomited a small amount of fresh blood. Pulse 84 beats per minute, blood pressure 124/78 mmHg. She has no history of liver disease.",
      prompt: "What is the most likely source of the blood?",
      keyPoints: ["Mallory-Weiss tear", "Retching came before the bleeding", "Haemodynamically stable"],
      model: "A Mallory-Weiss tear: forceful retching tears the mucosa at the gastro-oesophageal junction. Most stop bleeding without treatment, but she still needs risk assessment.",
      answerLabel: "Mallory-Weiss tear",
      rule: "Retching first, then blood: think of a tear at the gastro-oesophageal junction.",
    },
    q3: {
      kind: "investigation",
      stem:
        "A 30-year-old man vomited a small amount of coffee-ground material once. He has no melaena, did not faint and has no medical history. Pulse 76 beats per minute, blood pressure 128/80 mmHg, haemoglobin 148 g/L, urea 5.0 mmol/L.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Calculate the Blatchford score and consider early discharge if it is 0", why: "Correct. NICE uses the Blatchford score at first assessment and suggests early discharge at a score of 0." },
        { text: "Calculate the full Rockall score now", why: "The full Rockall score needs endoscopic findings, so it belongs after endoscopy.", errorType: "sequencing" },
        { text: "Urgent endoscopy within the hour", why: "Immediate endoscopy is for unstable patients with severe bleeding.", errorType: "threshold" },
        { text: "Start intravenous omeprazole and admit", why: "NICE advises against acid suppression before endoscopy for suspected non-variceal bleeding.", errorType: "knowledge" },
        { text: "CT angiography", why: "Angiography is for active bleeding that endoscopy cannot find or control, not a stable low-risk patient.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Risk assessment comes first. With normal observations, haemoglobin and urea, no melaena or syncope and no comorbidity, his Blatchford score is likely 0.",
      rule: "Blatchford before endoscopy, Rockall after.",
    },
    q4: {
      kind: "management",
      stem:
        "A 58-year-old man with alcohol-related cirrhosis vomits a large volume of fresh blood. Pulse 124 beats per minute, blood pressure 86/50 mmHg. Two large cannulae are in place and blood is on its way. Platelets 120 × 10⁹/L.",
      lead: "Which drug treatment should be given now?",
      options: [
        { text: "Terlipressin and prophylactic antibiotics", why: "Correct. NICE recommends both at presentation for suspected variceal bleeding." },
        { text: "Intravenous omeprazole alone", why: "Acid suppression does not lower portal pressure and does not treat a variceal bleed.", errorType: "mechanism" },
        { text: "Platelet transfusion", why: "Platelets are for active bleeding with a count below 50 × 10⁹/L. His count is 120.", errorType: "threshold" },
        { text: "Oral propranolol", why: "Beta-blockers are used later to prevent bleeding. In shock they blunt the compensating tachycardia.", errorType: "sequencing" },
        { text: "No drugs until endoscopy has confirmed varices", why: "Treatment starts at presentation when varices are suspected, not after confirmation.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Terlipressin constricts splanchnic vessels and lowers portal inflow and pressure. Antibiotics reduce infection, which is common after variceal bleeding in cirrhosis.",
      rule: "Suspected varices: terlipressin and antibiotics before the scope.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 45-year-old man presents with haematemesis and is tachycardic.",
      lead: "Which additional finding would most change the first drugs you give?",
      options: [
        { text: "Ascites and spider naevi", why: "Correct. Signs of chronic liver disease make varices likely, so terlipressin and antibiotics are given at presentation." },
        { text: "Epigastric pain for the past month", why: "This points towards an ulcer, which does not change pre-endoscopy drugs.", errorType: "discrimination" },
        { text: "Daily low-dose aspirin", why: "Relevant to cause and later decisions, but it does not change the first drugs.", errorType: "discrimination" },
        { text: "Melaena", why: "Melaena confirms an upper source but does not separate variceal from non-variceal bleeding.", errorType: "discrimination" },
        { text: "Retching before the bleed", why: "Suggests a Mallory-Weiss tear, managed like other non-variceal bleeds.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The variceal and non-variceal pathways split at presentation. Liver disease is the detail that moves a patient onto the variceal pathway.",
      rule: "Look for liver disease in every upper GI bleed: it changes the first drugs.",
      safetyCritical: true,
    },
  },
  advanced: [
    {
      title: "Why urea rises but creatinine does not",
      body:
        "Urea production depends on protein load and liver function; creatinine production depends on muscle mass. A protein load from digested blood raises the first without the second, and pre-renal hypoperfusion raises urea reabsorption in the proximal tubule. The ratio is a clue, not a diagnostic test.",
      claims: ["GI-BLD-014"],
    },
    {
      title: "Terlipressin dosing note",
      body:
        "NICE recommends stopping terlipressin after definitive haemostasis or 5 days. Its footnote records that the licence at the time limited treatment to 72 hours. Check the current summary of product characteristics before prescribing.",
      claims: ["GI-BLD-009"],
    },
    {
      title: "Critical care prophylaxis",
      body: "NICE recommends acid suppression for primary prevention of upper GI bleeding in acutely ill patients in critical care, with a footnote on off-label use.",
      claims: ["GI-BLD-013"],
    },
  ],
  sources: [
    {
      id: "nice-cg141",
      title: "Acute upper gastrointestinal bleeding in over 16s: management (CG141)",
      issuer: "National Institute for Health and Care Excellence (NICE)",
      url: "https://www.nice.org.uk/guidance/cg141/chapter/Recommendations",
      version: "Published 13 June 2012, last updated 25 August 2016",
      checked: "2026-12-15",
      status: "read",
      note: "Recommendations chapter read in full. Applies to people over 16. Does not cover Helicobacter pylori testing or lower GI bleeding.",
    },
    {
      id: "physiology-text",
      title: "Physiology and pathology textbook (edition to be chosen by the editor)",
      issuer: "To be confirmed",
      url: "",
      status: "textbook-verification-pending",
      note: "Mechanism links and Blatchford components are standard teaching, not yet checked against a named source.",
    },
  ],
  claims: [
    { id: "GI-BLD-001", text: "Use the Blatchford score at first assessment and the full Rockall score after endoscopy.", source: "nice-cg141", locator: "Recommendation 1.1.1", review: "unreviewed" },
    { id: "GI-BLD-002", text: "Consider early discharge for a pre-endoscopy Blatchford score of 0.", source: "nice-cg141", locator: "Recommendation 1.1.2", review: "unreviewed" },
    { id: "GI-BLD-003", text: "Transfuse massive bleeding under local protocol; base transfusion on the full clinical picture; over-transfusion may be as damaging as under-transfusion.", source: "nice-cg141", locator: "Recommendations 1.2.1 and 1.2.2", review: "unreviewed" },
    { id: "GI-BLD-004", text: "No platelets if not actively bleeding and stable; platelets if actively bleeding with count below 50 × 10⁹/L; FFP if PT/INR or APTT above 1.5 times normal; cryoprecipitate if fibrinogen below 1.5 g/L despite FFP; PCC for active bleeding on warfarin.", source: "nice-cg141", locator: "Recommendations 1.2.3 to 1.2.5", review: "unreviewed" },
    { id: "GI-BLD-005", text: "Endoscopy immediately after resuscitation for unstable severe bleeding; within 24 hours for everyone else.", source: "nice-cg141", locator: "Recommendations 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GI-BLD-006", text: "No acid suppression before endoscopy for suspected non-variceal bleeding; offer PPI after endoscopy with stigmata of recent haemorrhage.", source: "nice-cg141", locator: "Recommendations 1.4.3 and 1.4.4", review: "unreviewed" },
    { id: "GI-BLD-007", text: "Do not use adrenaline as monotherapy; use mechanical with or without adrenaline, thermal with adrenaline, or fibrin/thrombin with adrenaline.", source: "nice-cg141", locator: "Recommendations 1.4.1 and 1.4.2", review: "unreviewed" },
    { id: "GI-BLD-008", text: "Consider repeat endoscopy at high rebleeding risk; offer repeat endoscopy for rebleeding; interventional radiology for unstable rebleeding, urgent surgery if not promptly available.", source: "nice-cg141", locator: "Recommendations 1.4.5 to 1.4.7", review: "unreviewed" },
    { id: "GI-BLD-009", text: "Offer terlipressin at presentation for suspected variceal bleeding; stop after definitive haemostasis or 5 days (footnote: licence at publication 72 hours).", source: "nice-cg141", locator: "Recommendation 1.5.1 and its footnote", review: "unreviewed" },
    { id: "GI-BLD-010", text: "Offer prophylactic antibiotics at presentation for suspected or confirmed variceal bleeding.", source: "nice-cg141", locator: "Recommendation 1.5.2", review: "unreviewed" },
    { id: "GI-BLD-011", text: "Band ligation for oesophageal varices; consider TIPS if uncontrolled. Gastric varices: N-butyl-2-cyanoacrylate injection, TIPS if uncontrolled.", source: "nice-cg141", locator: "Recommendations 1.5.3 to 1.5.6", review: "unreviewed" },
    { id: "GI-BLD-012", text: "Continue low-dose aspirin for secondary prevention once haemostasis is achieved; stop other NSAIDs in the acute phase; discuss clopidogrel with the specialist and patient.", source: "nice-cg141", locator: "Recommendations 1.6.1 to 1.6.3", review: "unreviewed" },
    { id: "GI-BLD-013", text: "Offer acid suppression for primary prevention of upper GI bleeding in acutely ill critical care patients.", source: "nice-cg141", locator: "Recommendation 1.7.1", review: "unreviewed" },
    { id: "GI-BLD-014", text: "Mechanism: ulcer erosion, variceal rupture, urea from digested blood, delayed haemoglobin fall, Blatchford components, H. pylori eradication.", source: "physiology-text", review: "unreviewed" },
  ],
};
