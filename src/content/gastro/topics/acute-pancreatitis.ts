import type { TopicPage } from "../types";

/**
 * Acute pancreatitis. Teaching draft, not clinically reviewed.
 * NICE NG104 recommendations were read on 2026-12-15; see `sources` and `claims`.
 */
export const acutePancreatitis: TopicPage = {
  slug: "acute-pancreatitis",
  vignette: {
    text:
      "Fictional case. A 52-year-old woman has had 6 hours of severe, constant upper abdominal pain that goes straight through to her back. She has vomited three times. Pulse 112 beats per minute, blood pressure 104/66 mmHg, temperature 37.9 °C. Her upper abdomen is tender. Last year she had short pains after fatty meals.",
    question: "What do you think is happening inside her abdomen, and which blood test would you send first to support it?",
    reveal:
      "Acute pancreatitis, probably caused by gallstones. Serum lipase or amylase supports the diagnosis, and an abdominal ultrasound looks for gallstones.",
  },
  summary: {
    beginner:
      "The pancreas makes strong digestive juices. In acute pancreatitis those juices switch on too early, inside the pancreas, and start to damage it. The inflammation can spread through the whole body.",
    student:
      "Acute pancreatitis is acute inflammation of the pancreas, usually triggered by gallstones or alcohol. Enzymes activated inside the gland cause local injury; cytokines then drive a systemic inflammatory response whose capillary leak, hypovolaemia and organ failure decide severity.",
    advanced:
      "Severity depends less on the trigger than on the host response. Persistent organ failure beyond 48 hours defines severe disease in the revised Atlanta classification, and local complications (collections, necrosis, infected necrosis) follow their own, slower timeline.",
  },
  normal: {
    beginner:
      "The pancreas keeps its digestive enzymes switched off until they reach the gut, so it does not digest itself.",
    student:
      "Acinar cells make proteases as inactive zymogens such as trypsinogen, store them with a trypsin inhibitor and secrete them into the pancreatic duct. In the duodenum, enteropeptidase converts trypsinogen to trypsin, which then activates the other enzymes.",
    advanced:
      "Safeguards include separating zymogens from lysosomal enzymes, the inhibitor SPINK1, tightly controlled intracellular calcium, and bicarbonate-rich duct flow that flushes enzymes out. Variants in PRSS1, SPINK1 and CFTR weaken these safeguards and appear in hereditary and idiopathic disease.",
  },
  keyPoints: [
    "Lipase or amylase supports the diagnosis, but neither tells you how severe it is.",
    "Ultrasound looks for the cause (gallstones). It is not how you prove pancreatitis.",
    "Severity is about organ failure and how long it lasts.",
    "Do not give antibiotics just in case. Treat proven infection.",
    "Do not keep people nil by mouth without a clear reason.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Gallstone at the ampulla, or alcohol",
      why: {
        beginner: "A stone can block the shared exit of the bile duct and pancreatic duct. Alcohol can harm the pancreas directly.",
        student:
          "A gallstone impacted at the ampulla of Vater obstructs pancreatic outflow. Alcohol is toxic to acinar cells and changes their secretion. Both disturb the cell before any enzyme leaks.",
      },
      claims: ["GI-PAN-012"],
    },
    {
      id: "activation",
      kind: "process",
      label: "Trypsinogen activates inside the acinar cell",
      from: [{ id: "trigger", verb: "disturbs the cell", type: "causes" }],
      predict: "If the enzymes are normally switched on only in the duodenum, what goes wrong first inside the pancreas?",
      uncertain: true,
      why: {
        beginner: "The digestive enzymes switch on too early, while still inside the pancreas.",
        student:
          "Abnormal calcium signalling lets zymogens meet lysosomal enzymes such as cathepsin B, which converts trypsinogen to trypsin inside the cell. The exact order of these early events is still debated.",
        advanced:
          "Sustained cytosolic calcium rises, mitochondrial failure and impaired autophagy all feature in experimental models. How much each contributes in people is uncertain, so this link is drawn dashed.",
      },
      claims: ["GI-PAN-012"],
    },
    {
      id: "autodigestion",
      kind: "process",
      label: "Trypsin switches on other enzymes: autodigestion",
      from: [{ id: "activation", verb: "switches on", type: "causes" }],
      why: {
        beginner: "One switched-on enzyme switches on the others, and together they digest the pancreas.",
        student:
          "Trypsin activates elastase, phospholipase A2 and other zymogens. These digest cell membranes, fat and vessel walls in and around the gland.",
      },
      claims: ["GI-PAN-012"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Acinar injury and local inflammation",
      from: [{ id: "autodigestion", verb: "injures tissue", type: "causes" }],
      why: {
        beginner: "The damaged pancreas swells and becomes inflamed.",
        student:
          "Injured acinar cells release damage signals that recruit neutrophils and macrophages. The gland becomes oedematous, and in some people parts of it become necrotic.",
      },
    },
    {
      id: "enzymes-blood",
      kind: "lab",
      label: "Raised serum lipase and amylase",
      from: [{ id: "inflammation", verb: "leaks enzymes into blood", type: "reveals" }],
      why: {
        beginner: "Enzymes escape from the damaged pancreas into the blood, where a test can find them.",
        student:
          "Enzymes leak from injured cells into the interstitium and lymph, then into blood. The level supports the diagnosis but does not measure severity, and other conditions can raise it.",
      },
      claims: ["GI-PAN-001"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Severe epigastric pain going through to the back",
      from: [{ id: "inflammation", verb: "irritates nearby nerves", type: "causes" }],
      why: {
        beginner: "The pancreas sits at the back of the abdomen, so its pain is felt in the upper abdomen and the back.",
        student:
          "The pancreas lies retroperitoneally. Inflammation stimulates visceral afferents and spreads to the posterior abdominal wall, so pain is epigastric, constant and felt in the back. Some people find sitting forward eases it.",
      },
    },
    {
      id: "vomiting",
      kind: "symptom",
      label: "Nausea and vomiting",
      from: [{ id: "inflammation", verb: "slows the nearby gut", type: "causes" }],
      why: "Inflammation next to the stomach and duodenum slows their movement (a local ileus) and stimulates visceral afferent nerves.",
    },
    {
      id: "systemic",
      kind: "process",
      label: "Cytokines reach the circulation",
      from: [{ id: "inflammation", verb: "releases cytokines", type: "causes" }],
      predict: "Inflammation is happening in one organ. How could it lower blood pressure across the whole body?",
      why: {
        beginner: "Alarm signals from the inflamed pancreas travel in the blood and make the whole body react.",
        student:
          "Cytokines such as interleukin-6 and tumour necrosis factor enter the blood and produce a systemic inflammatory response: fever, tachycardia and a rising C-reactive protein over the next 1 to 2 days.",
      },
    },
    {
      id: "leak",
      kind: "process",
      label: "Capillaries leak: fluid leaves the circulation",
      from: [{ id: "systemic", verb: "makes capillaries leaky", type: "causes" }],
      why: {
        beginner: "Blood vessels become leaky, so fluid seeps out of the blood into the tissues.",
        student:
          "Endothelial activation increases permeability. Plasma moves into the interstitium and around the pancreas (third-space loss), so circulating volume falls even though total body water has not.",
      },
    },
    {
      id: "baroreflex",
      kind: "compensation",
      label: "Heart rate rises to hold blood pressure",
      from: [{ id: "leak", verb: "triggers the baroreflex", type: "compensates" }],
      why: {
        beginner: "With less fluid in the blood, the heart beats faster to keep blood pressure up.",
        student:
          "Falling venous return lowers stroke volume. The baroreflex increases sympathetic activity: tachycardia and vasoconstriction hold blood pressure, until the loss outruns them and hypotension follows.",
      },
    },
    {
      id: "organ-failure",
      kind: "complication",
      label: "Organ failure: kidneys, lungs, circulation",
      from: [
        { id: "leak", verb: "under-perfuses organs", type: "causes" },
        { id: "systemic", verb: "injures lung capillaries", type: "causes" },
      ],
      why: {
        beginner: "If too little blood reaches the organs, or the inflammation reaches the lungs, the organs start to fail.",
        student:
          "Hypoperfusion causes acute kidney injury; inflammatory lung capillary leak causes hypoxaemia and can progress to acute respiratory distress syndrome. Organ failure lasting more than 48 hours defines severe acute pancreatitis.",
      },
      claims: ["GI-PAN-010"],
    },
    {
      id: "calcium",
      kind: "lab",
      label: "Low serum calcium",
      from: [{ id: "autodigestion", verb: "lipase splits fat", type: "causes" }],
      why: {
        beginner: "Damaged fat around the pancreas soaks up calcium from the blood.",
        student:
          "Lipase releases free fatty acids from peripancreatic fat. They bind calcium (saponification, fat necrosis), lowering serum calcium. A low calcium is one marker of more severe disease in older scoring systems.",
      },
      claims: ["GI-PAN-012"],
    },
    {
      id: "local",
      kind: "complication",
      label: "Necrosis, fluid collections, infection",
      from: [{ id: "autodigestion", verb: "can progress to", type: "risk" }],
      why: {
        beginner: "Over weeks, dead tissue and fluid can collect near the pancreas and may become infected.",
        student:
          "Some people develop necrosis or peripancreatic collections over days to weeks. Necrosis can become infected. Infected necrosis is managed endoscopically where anatomy allows, and intervention is often safer once a collection has matured.",
      },
      claims: ["GI-PAN-008"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Gallstones", "Alcohol", "Metabolic: high calcium, high triglycerides", "Drugs", "After ERCP", "Autoimmune, hereditary, anatomical"] },
    { label: "Mechanism", items: ["Early trypsin activation", "Autodigestion", "Local inflammation", "Systemic inflammation and capillary leak"] },
    { label: "Presentation", items: ["Epigastric pain to the back", "Vomiting", "Tachycardia, fever", "Epigastric tenderness"] },
    { label: "Tests", items: ["Lipase or amylase", "Ultrasound for gallstones", "Bloods for severity", "CT if unsure or not improving"] },
    { label: "Management", items: ["Fluids and analgesia", "Do not starve without reason", "Enteral feeding if severe", "No prophylactic antibiotics", "Treat the cause"] },
    { label: "Complications", items: ["Organ failure", "Necrosis and collections", "Infected necrosis", "Type 3c diabetes later"] },
    { label: "Mimics", items: ["Perforated peptic ulcer", "Mesenteric ischaemia", "Ruptured aortic aneurysm", "Inferior myocardial infarction", "Cholecystitis"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe upper abdominal pain, often going through to the back", node: "pain", claims: ["GI-PAN-001"] },
      { text: "Nausea and vomiting", node: "vomiting", claims: ["GI-PAN-001"] },
      { text: "A history of gallstones or heavy alcohol use", node: "trigger", claims: ["GI-PAN-001"] },
    ],
    signs: [
      { text: "Epigastric tenderness", node: "inflammation", claims: ["GI-PAN-001"] },
      { text: "Tachycardia and fever", node: "baroreflex", claims: ["GI-PAN-001"] },
      { text: "Hypotension, reduced urine output, low oxygen saturation in severe disease", node: "organ-failure" },
      {
        text: "Flank or periumbilical bruising (Grey Turner and Cullen signs)",
        detail: {
          student: "Uncommon and late. Haemorrhagic fluid tracks through tissue planes from the retroperitoneum. Absence does not reassure.",
        },
      },
    ],
    labs: [
      { text: "Raised serum lipase or amylase", node: "enzymes-blood", claims: ["GI-PAN-001"] },
      { text: "Low calcium", node: "calcium" },
      { text: "Rising C-reactive protein over 24 to 48 hours", node: "systemic" },
      { text: "Raised urea or creatinine if the kidneys are under-perfused", node: "organ-failure" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Serum lipase or amylase",
        shows: {
          beginner: "A blood test for pancreatic enzymes. A high level supports pancreatitis.",
          student:
            "Usually raised and used to confirm the diagnosis alongside the clinical picture. Other conditions can raise them, and the level does not show severity.",
        },
        node: "enzymes-blood",
        claims: ["GI-PAN-001"],
      },
      {
        test: "Full blood count, urea and electrolytes, liver tests, calcium, glucose, C-reactive protein, arterial blood gas",
        shows:
          "Baseline organ function and the values that severity scores use. A raised alanine aminotransferase (ALT) points towards a gallstone cause.",
        node: "organ-failure",
        claims: ["GI-PAN-015"],
      },
      {
        test: "Erect chest X-ray, if perforation is possible",
        shows: "Free gas under the diaphragm points to a perforated viscus, an important mimic that can also raise amylase.",
        claims: ["GI-PAN-015"],
      },
    ],
    confirmatory: [
      {
        test: "Abdominal ultrasound",
        shows: {
          student: "Looks for gallstones and a dilated common bile duct. It identifies the cause; it does not prove pancreatitis.",
        },
        node: "trigger",
        claims: ["GI-PAN-015"],
      },
      {
        test: "CT abdomen, if lipase or amylase is not raised and the diagnosis is uncertain",
        shows: "Can confirm pancreatic inflammation when the enzymes are not raised.",
        claims: ["GI-PAN-001"],
      },
    ],
    definitive: [
      {
        test: "Contrast-enhanced CT, usually after the first few days, in people who are not improving",
        shows: "Shows necrosis and collections. Early scans can underestimate necrosis.",
        node: "local",
        claims: ["GI-PAN-015"],
      },
      {
        test: "Further tests for the cause, once gallstones and alcohol are excluded",
        shows: "Calcium, triglycerides, medicines review, endoscopic ultrasound or MRCP for small stones, and tests for autoimmune, hereditary, tumour or anatomical causes.",
        claims: ["GI-PAN-003"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Assess airway, breathing, circulation (ABCDE), with oxygen if hypoxic", claims: ["GI-PAN-011"] },
      {
        action: "Intravenous fluid resuscitation, guided by repeated assessment",
        detail: "NICE NG104 points to its intravenous fluid therapy guideline rather than setting its own regimen.",
        claims: ["GI-PAN-011"],
      },
      { action: "Adequate analgesia, often an opioid, with an antiemetic" },
      { action: "Monitor urine output, observations and oxygen saturation; assess severity" },
    ],
    firstLine: [
      { action: "Do not make the person nil by mouth unless there is a clear reason, such as vomiting", claims: ["GI-PAN-005"] },
      { action: "In moderately severe or severe disease, offer enteral nutrition within 72 hours", claims: ["GI-PAN-006"] },
      { action: "Use parenteral nutrition only if enteral nutrition has failed or is contraindicated", claims: ["GI-PAN-007"] },
      { action: "Do not offer prophylactic antimicrobials", detail: "Treat a proven or strongly suspected infection on its own merits.", claims: ["GI-PAN-004"] },
      { action: "Find the cause. Do not assume alcohol just because the person drinks", claims: ["GI-PAN-002"] },
    ],
    definitive: [
      {
        action: "Gallstone cause: plan cholecystectomy; ERCP when there is cholangitis or a persistently blocked bile duct",
        detail: "Timing comes from surgical guidance that has not yet been checked for this page.",
        claims: ["GI-PAN-015"],
      },
      { action: "Alcohol cause: advise the person to stop drinking, with support", claims: ["GI-PAN-014"] },
    ],
    escalation: [
      { action: "Organ failure (hypotension despite fluids, falling urine output, hypoxaemia): involve critical care", claims: ["GI-PAN-010"] },
      {
        action: "Necrotic, infective, haemorrhagic or systemic complications: seek advice from a specialist pancreatic centre",
        claims: ["GI-PAN-009"],
      },
      { action: "Infected or suspected infected necrosis: endoscopic approach where anatomy allows, otherwise percutaneous", claims: ["GI-PAN-008"] },
    ],
  },
  reasoning: [
    { answer: { beginner: "The pancreas keeps its enzymes switched off until they reach the gut.", student: "Pancreatic proteases are secreted as inactive zymogens and activated only in the duodenum by enteropeptidase." } },
    { answer: "Trypsinogen activates inside the gland, enzymes digest it, and local inflammation spills into a systemic response." },
    { answer: "Retroperitoneal inflammation gives epigastric pain into the back; local ileus gives vomiting; capillary leak lowers circulating volume, so the heart rate rises." },
    { answer: "Raised lipase or amylase; gallstones on ultrasound if biliary; later a rising C-reactive protein, sometimes low calcium and raised creatinine." },
    { answer: "Perforated peptic ulcer, mesenteric ischaemia, ruptured abdominal aortic aneurysm, inferior myocardial infarction and cholecystitis can all look similar." },
    { answer: "Free gas under the diaphragm means perforation. Pain out of proportion with atrial fibrillation suggests ischaemia. A pulsatile mass with shock in an older man suggests aneurysm. ST changes suggest infarction." },
    { answer: "Resuscitate with intravenous fluids and analgesia while confirming with lipase or amylase, then look for gallstones with ultrasound and assess severity." },
    { answer: "Prophylactic antibiotics, routine nil by mouth and ERCP for every gallstone case are not recommended. CT on day one rarely changes early management unless the diagnosis is in doubt." },
  ],
  twist: {
    change: "Same patient, but she now has rigors, a temperature of 39.2 °C, rising bilirubin and a dilated common bile duct on ultrasound.",
    consequence:
      "Cholangitis has joined the picture. Antibiotics are now treating a real infection, not prophylaxis, and she needs urgent biliary drainage by ERCP.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain in your own words how a gallstone stuck at the ampulla can end with a low blood pressure.",
      prompt: "Aim for the chain of events, one link at a time. Spelling does not matter.",
      keyPoints: [
        "The stone disturbs pancreatic outflow and the acinar cell",
        "Trypsinogen is activated inside the pancreas",
        "Enzymes digest the gland and cause local inflammation",
        "Cytokines enter the blood and make capillaries leaky",
        "Fluid leaves the circulation, so circulating volume and blood pressure fall",
      ],
      model:
        "The stone obstructs pancreatic outflow and disturbs the acinar cell, so trypsinogen is activated inside the gland. Trypsin switches on other enzymes, which digest the pancreas and cause inflammation. Cytokines spread through the blood and make capillaries leaky. Plasma moves into the tissues, circulating volume falls, the heart rate rises to compensate, and when that fails the blood pressure falls.",
      rule: "In pancreatitis, hypotension comes from fluid leaving the circulation, not from blood loss.",
    },
    q2: {
      kind: "recognition",
      stem:
        "Fictional case. A 38-year-old man who drinks heavily has had 12 hours of constant upper abdominal pain boring through to his back. He has vomited repeatedly and is sitting forward on the trolley. Pulse 118 beats per minute, temperature 37.8 °C. His upper abdomen is tender without guarding.",
      prompt: "What is the most likely diagnosis, and which blood test would you send first to support it?",
      keyPoints: ["Acute pancreatitis", "Serum lipase or amylase", "Still look for gallstones: drinking does not prove the cause"],
      model:
        "Acute pancreatitis. Send serum lipase or amylase. Alcohol is a likely cause, but an ultrasound should still look for gallstones because drinking alcohol does not prove the cause.",
      answerLabel: "Acute pancreatitis",
      rule: "Constant epigastric pain into the back with vomiting: think pancreas, and send lipase or amylase.",
    },
    q3: {
      kind: "investigation",
      stem:
        "Fictional case. A 47-year-old woman has acute pancreatitis confirmed by a serum lipase four times the upper limit of normal. She drinks 6 units of alcohol a week. Her ALT is raised.",
      lead: "Which investigation is most appropriate next to find the cause?",
      options: [
        { text: "Abdominal ultrasound", why: "Correct. Ultrasound is the first test for gallstones, the commonest cause, and her raised ALT points that way." },
        { text: "Contrast-enhanced CT of the abdomen today", why: "CT is for diagnostic doubt or for assessing complications later. It is not the first test for gallstones.", errorType: "sequencing" },
        { text: "Repeat serum lipase in 24 hours", why: "The lipase level confirms the diagnosis but does not reveal the cause or track severity.", errorType: "mechanism" },
        { text: "Endoscopic retrograde cholangiopancreatography (ERCP)", why: "ERCP is an invasive treatment for cholangitis or a persistently blocked duct, not a first diagnostic test.", errorType: "sequencing" },
        { text: "Serum triglycerides as the only further test", why: "Metabolic causes are looked for once gallstones and alcohol are excluded, not before.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation:
        "The diagnosis is already made. The next question is why. Gallstones are the commonest cause, ultrasound finds them, and a raised ALT makes a biliary cause more likely. Her modest drinking does not prove an alcohol cause.",
      rule: "Diagnosis by enzymes, cause by ultrasound, complications by CT later.",
    },
    q4: {
      kind: "management",
      stem:
        "Fictional case. A 60-year-old man is on day 1 of acute pancreatitis. Temperature 37.8 °C, C-reactive protein 180 mg/L, no source of infection on examination, chest X-ray or urine. He is receiving intravenous fluids and analgesia. A colleague suggests starting meropenem to prevent infected necrosis.",
      lead: "What is the most appropriate response?",
      options: [
        { text: "Do not start antibiotics; continue fluids and analgesia and reassess", why: "Correct. NICE says do not offer prophylactic antimicrobials in acute pancreatitis." },
        { text: "Start meropenem to prevent infected necrosis", why: "Fever and a raised CRP are expected from sterile inflammation. Prophylaxis is not recommended.", errorType: "mechanism" },
        { text: "Start co-amoxiclav as a narrower alternative", why: "Changing the antibiotic does not change the problem: there is no infection to treat.", errorType: "knowledge" },
        { text: "Arrange urgent ERCP", why: "ERCP is for cholangitis or persistent bile duct obstruction, neither of which is described.", errorType: "application" },
        { text: "Keep him nil by mouth until the CRP falls", why: "NICE advises against withholding food without a clear reason such as vomiting.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation:
        "Early fever and inflammation come from the sterile inflammatory response, not from bacteria. Prophylactic antimicrobials are not recommended. Antibiotics are for a proven or strongly suspected infection, such as cholangitis or infected necrosis.",
      rule: "Pancreatitis plus fever is not infection until shown otherwise. No prophylactic antibiotics.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem:
        "Fictional case. A 70-year-old man has sudden severe epigastric pain that started 3 hours ago. He lies very still. His abdomen is rigid. Serum amylase is twice the upper limit of normal. An erect chest X-ray shows gas under the right hemidiaphragm.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Perforated peptic ulcer", why: "Correct. Free gas under the diaphragm means a hollow organ has perforated." },
        { text: "Acute pancreatitis", why: "Amylase can rise modestly in other abdominal emergencies. Free gas points away from pancreatitis.", errorType: "discrimination" },
        { text: "Biliary colic", why: "Biliary colic does not cause a rigid abdomen or free gas.", errorType: "discrimination" },
        { text: "Acute mesenteric ischaemia", why: "Classically pain out of proportion to examination early on, without free gas unless the bowel has already perforated.", errorType: "discrimination" },
        { text: "Inferior myocardial infarction", why: "Can cause epigastric pain, but not peritonism or free gas.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation:
        "Raised amylase supports pancreatitis only in the right context; NICE notes that other conditions can raise it. Free intraperitoneal gas is the discriminating finding and changes management to surgery.",
      rule: "Free gas beats amylase. A modest amylase rise does not make it pancreatitis.",
      safetyCritical: true,
    },
  },
  advanced: [
    {
      title: "Severity: what the categories mean",
      body:
        "NICE NG104 uses revised Atlanta terms. Moderately severe: organ failure that resolves within 48 hours, or local or systemic complications without persistent organ failure. Severe: single or multiple organ failure persisting beyond 48 hours. Early scores such as Glasgow-Imrie predict, but cannot yet observe, persistence.",
      claims: ["GI-PAN-010"],
    },
    {
      title: "Why the enzyme level is a poor severity marker",
      body:
        "Serum enzyme concentration reflects release minus clearance at the moment of sampling. Release falls as acinar tissue is destroyed, and amylase is cleared faster than lipase, so a late or necrotic presentation can show a modest level.",
      claims: ["GI-PAN-012"],
    },
    {
      title: "Diagnostic criteria",
      body:
        "Two of three in the revised Atlanta classification: typical pain, lipase or amylase at least three times the upper limit of normal, and characteristic imaging. Textbook and original-paper verification are pending for this page.",
      claims: ["GI-PAN-013"],
    },
  ],
  sources: [
    {
      id: "nice-ng104",
      title: "Pancreatitis (NG104)",
      issuer: "National Institute for Health and Care Excellence (NICE)",
      url: "https://www.nice.org.uk/guidance/ng104/chapter/Recommendations",
      version: "Published 5 September 2018, last updated 16 December 2020",
      checked: "2026-12-15",
      status: "read",
      note: "Recommendations chapter read in full. Applies in England. NG104 does not set its own fluid regimen or cholecystectomy timing.",
    },
    {
      id: "nice-cg174",
      title: "Intravenous fluid therapy in adults in hospital (CG174)",
      issuer: "NICE",
      url: "https://www.nice.org.uk/guidance/cg174",
      status: "not-yet-read",
      note: "NG104 1.2.4 delegates fluid resuscitation here.",
    },
    {
      id: "atlanta-2012",
      title: "Classification of acute pancreatitis, 2012: revision of the Atlanta classification and definitions by international consensus",
      issuer: "Banks PA and others, Gut",
      url: "https://gut.bmj.com/content/62/1/102",
      status: "not-yet-read",
      note: "Cited for the two-of-three diagnostic criteria. Not opened in this session.",
    },
    {
      id: "physiology-text",
      title: "Physiology and pathology textbook (edition to be chosen by the editor)",
      issuer: "To be confirmed",
      url: "",
      status: "textbook-verification-pending",
      note: "Mechanism links are standard teaching but have not been checked against a named edition.",
    },
  ],
  claims: [
    { id: "GI-PAN-001", text: "Lipase or amylase is usually raised and used to confirm the diagnosis; other conditions can raise them; CT may confirm inflammation if they are not raised. Typical features: sudden pain, nausea and vomiting, epigastric tenderness, fever, tachycardia.", source: "nice-ng104", locator: "Section 1.2, introductory text", review: "unreviewed" },
    { id: "GI-PAN-002", text: "Do not assume pancreatitis is alcohol-related just because the person drinks alcohol.", source: "nice-ng104", locator: "Recommendation 1.2.1", review: "unreviewed" },
    { id: "GI-PAN-003", text: "If gallstones and alcohol are excluded, investigate other causes such as metabolic, drugs, microlithiasis, hereditary, autoimmune, tumours, anatomical.", source: "nice-ng104", locator: "Recommendation 1.2.2", review: "unreviewed" },
    { id: "GI-PAN-004", text: "Do not offer prophylactic antimicrobials in acute pancreatitis.", source: "nice-ng104", locator: "Recommendation 1.2.3", review: "unreviewed" },
    { id: "GI-PAN-005", text: "Do not make people nil by mouth or withhold food unless there is a clear reason such as vomiting.", source: "nice-ng104", locator: "Recommendation 1.2.5", review: "unreviewed" },
    { id: "GI-PAN-006", text: "Offer enteral nutrition in severe or moderately severe disease, starting within 72 hours of presentation.", source: "nice-ng104", locator: "Recommendation 1.2.6", review: "unreviewed" },
    { id: "GI-PAN-007", text: "Offer parenteral nutrition only if enteral nutrition has failed or is contraindicated.", source: "nice-ng104", locator: "Recommendation 1.2.7", review: "unreviewed" },
    { id: "GI-PAN-008", text: "Endoscopic approach for infected or suspected infected necrosis when anatomically possible; percutaneous otherwise; balance prompt debridement against delay.", source: "nice-ng104", locator: "Recommendations 1.2.8 to 1.2.10, and 1.1.5", review: "unreviewed" },
    { id: "GI-PAN-009", text: "Seek advice from a specialist pancreatic centre for necrotic, infective, haemorrhagic or systemic complications.", source: "nice-ng104", locator: "Recommendation 1.2.14", review: "unreviewed" },
    { id: "GI-PAN-010", text: "Severe: organ failure persisting beyond 48 hours. Moderately severe: transient organ failure within 48 hours, or complications without persistent organ failure.", source: "nice-ng104", locator: "Terms used in this guideline", review: "unreviewed" },
    { id: "GI-PAN-011", text: "Fluid resuscitation follows the NICE intravenous fluids guidelines.", source: "nice-ng104", locator: "Recommendation 1.2.4", review: "unreviewed" },
    { id: "GI-PAN-012", text: "Mechanism: premature intra-acinar trypsinogen activation, autodigestion, fat necrosis lowering calcium, enzyme kinetics.", source: "physiology-text", review: "unreviewed" },
    { id: "GI-PAN-013", text: "Revised Atlanta: diagnosis needs two of pain, enzymes at least three times the upper limit, characteristic imaging.", source: "atlanta-2012", review: "unreviewed" },
    { id: "GI-PAN-014", text: "Advise people with alcohol-related pancreatitis to stop drinking alcohol.", source: "nice-ng104", locator: "Recommendation 1.1.8", review: "unreviewed" },
    { id: "GI-PAN-015", text: "Ultrasound for gallstones, ALT as a biliary clue, erect chest X-ray for perforation, timing of CT, cholecystectomy and ERCP.", source: "physiology-text", review: "unreviewed" },
  ],
};
