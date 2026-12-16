import type { Enquiry, LevelOverlay } from "../../types";

/** Beginner and Advanced wording for acute pancreatitis, keyed by the Student wording. Teaching draft, unreviewed. */
export const levels: LevelOverlay = {
  // Mechanism labels and steps
  "Gallstone at the ampulla, or alcohol": { beginner: "A gallstone or alcohol upsets the pancreas" },
  "Trypsinogen activates inside the acinar cell": { beginner: "Digestive juices switch on too early" },
  "Trypsin switches on other enzymes: autodigestion": { beginner: "The juices start digesting the pancreas" },
  "Acinar injury and local inflammation": { beginner: "The pancreas becomes swollen and inflamed" },
  "Raised serum lipase and amylase": { beginner: "Pancreas enzymes show up in the blood" },
  "Severe epigastric pain going through to the back": { beginner: "Bad pain in the upper tummy, into the back" },
  "Cytokines reach the circulation": { beginner: "Alarm signals spread around the body" },
  "Capillaries leak: fluid leaves the circulation": { beginner: "Blood vessels leak fluid" },
  "Heart rate rises to hold blood pressure": { beginner: "The heart beats faster to keep blood pressure up" },
  "Organ failure: kidneys, lungs, circulation": { beginner: "Kidneys, lungs or circulation can fail" },
  "Low serum calcium": { beginner: "Calcium in the blood drops" },
  "Necrosis, fluid collections, infection": { beginner: "Dead tissue or fluid pockets can form and get infected" },
  "A gallstone impacted at the ampulla of Vater obstructs pancreatic outflow. Alcohol is toxic to acinar cells and changes their secretion. Both disturb the cell before any enzyme leaks.": {
    advanced:
      "Biliary pancreatitis is attributed to transient or persistent obstruction at the ampulla, raising pancreatic duct pressure and possibly allowing bile reflux; which of these matters most is not settled. Alcohol sensitises acinar cells (altered calcium handling, oxidative stress, more viscous secretions) rather than acting as a simple dose-dependent toxin: only a minority of heavy drinkers develop pancreatitis, and smoking and genetic variants add risk.",
  },
  "Trypsin activates elastase, phospholipase A2 and other zymogens. These digest cell membranes, fat and vessel walls in and around the gland.": {
    advanced:
      "Elastase damages vessel walls (a route to haemorrhage), phospholipase A2 injures cell membranes and surfactant, and lipase releases fatty acids from adipose tissue. Intracellular trypsin activation alone may not be enough to drive disease: experimental models in which trypsinogen cannot be activated still develop inflammation, which points to parallel pathways such as NF-kappa-B activation within the acinar cell.",
  },
  "Injured acinar cells release damage signals that recruit neutrophils and macrophages. The gland becomes oedematous, and in some people parts of it become necrotic.": {
    advanced:
      "Damage-associated molecular patterns activate innate immune receptors and the inflammasome. The balance between apoptosis (quieter) and necrosis (more inflammatory) of acinar cells is thought to shape severity. Interstitial oedematous pancreatitis is the common form; necrotising pancreatitis affects a minority.",
  },
  "Enzymes leak from injured cells into the interstitium and lymph, then into blood. The level supports the diagnosis but does not measure severity, and other conditions can raise it.": {
    advanced:
      "Amylase is cleared quickly by the kidneys and may be normal by the time a patient presents late; lipase stays raised longer and is more specific. Hypertriglyceridaemia can interfere with the amylase assay. Neither level correlates with severity, because severity reflects the host inflammatory response, not the amount of enzyme released.",
  },
  "The pancreas lies retroperitoneally. Inflammation stimulates visceral afferents and spreads to the posterior abdominal wall, so pain is epigastric, constant and felt in the back. Some people find sitting forward eases it.": {
    advanced:
      "Visceral pain from the foregut is referred to the epigastrium (T5 to T9 dermatomes). Retroperitoneal spread irritates somatic structures of the posterior wall, which localises the pain to the back. Sitting forward may reduce stretch on the inflamed retroperitoneum; this is an observation more than a proven mechanism.",
  },
  "Inflammation next to the stomach and duodenum slows their movement (a local ileus) and stimulates visceral afferent nerves.": {
    beginner: "The inflamed pancreas sits next to the stomach. The stomach slows down and the person feels sick and vomits.",
    advanced:
      "Local inflammation inhibits gastroduodenal motility through sympathetic reflexes and inflammatory mediators, and visceral afferents drive the vomiting centre. Persistent vomiting with fullness later on can point to a collection compressing the stomach or duodenum.",
  },
  "Cytokines such as interleukin-6 and tumour necrosis factor enter the blood and produce a systemic inflammatory response: fever, tachycardia and a rising C-reactive protein over the next 1 to 2 days.": {
    advanced:
      "Mediators reach the circulation through the portal and lymphatic routes. The systemic inflammatory response syndrome in the first 24 to 48 hours, particularly when it persists, is associated with organ failure and death. Because C-reactive protein is made by the liver in response to interleukin-6, it lags by about a day and is most useful at around 48 hours.",
  },
  "Endothelial activation increases permeability. Plasma moves into the interstitium and around the pancreas (third-space loss), so circulating volume falls even though total body water has not.": {
    advanced:
      "Fluid sequestered in the retroperitoneum, bowel wall and lungs is not available to the circulation. A rising haematocrit or urea in the first day reflects haemoconcentration and is linked to worse outcomes. Over-aggressive fluid can worsen abdominal compartment pressure and lung injury, which is why resuscitation is guided by repeated assessment rather than a fixed large volume.",
  },
  "Falling venous return lowers stroke volume. The baroreflex increases sympathetic activity: tachycardia and vasoconstriction hold blood pressure, until the loss outruns them and hypotension follows.": {
    advanced:
      "Tachycardia here mixes compensation for low preload with the direct effect of fever and pain, so heart rate alone is a poor guide to volume. Systemic vasodilation from inflammation can lower blood pressure further, so the shock is partly distributive as well as hypovolaemic.",
  },
  "Hypoperfusion causes acute kidney injury; inflammatory lung capillary leak causes hypoxaemia and can progress to acute respiratory distress syndrome. Organ failure lasting more than 48 hours defines severe acute pancreatitis.": {
    advanced:
      "In the revised Atlanta classification, organ failure is scored with the modified Marshall system (respiratory, renal, cardiovascular). Transient organ failure (under 48 hours) defines moderately severe disease; persistent failure defines severe disease and carries most of the early mortality. Later deaths are driven more by infected necrosis.",
  },
  "Lipase releases free fatty acids from peripancreatic fat. They bind calcium (saponification, fat necrosis), lowering serum calcium. A low calcium is one marker of more severe disease in older scoring systems.": {
    advanced:
      "Saponification is the classic explanation, but low albumin, altered parathyroid hormone responses and calcitonin have also been proposed; how much each contributes is not settled. Correct total calcium for albumin, or measure ionised calcium, before calling it low.",
  },
  "Some people develop necrosis or peripancreatic collections over days to weeks. Necrosis can become infected. Infected necrosis is managed endoscopically where anatomy allows, and intervention is often safer once a collection has matured.": {
    advanced:
      "Revised Atlanta separates acute peripancreatic fluid collections and pseudocysts (no necrosis) from acute necrotic collections and walled-off necrosis (necrosis). Walling-off usually takes about four weeks. Infection is suggested by gas in a collection or clinical deterioration, and a step-up approach (drainage first, necrosectomy if needed) is preferred over early open surgery.",
  },

  // Mind map
  Gallstones: { advanced: "Gallstones (commonest in the UK; small stones and sludge carry more risk)" },
  Alcohol: { advanced: "Alcohol (usually years of heavy use; cofactors such as smoking matter)" },
  "Metabolic: high calcium, high triglycerides": { beginner: "High calcium or blood fats", advanced: "Hypercalcaemia; triglycerides usually above about 11 mmol/L" },
  Drugs: { beginner: "Some medicines", advanced: "Drugs: azathioprine, valproate and others; causality often uncertain" },
  "After ERCP": { beginner: "After a camera test of the bile duct", advanced: "Post-ERCP: risk reduced by rectal NSAID and pancreatic stenting in selected cases" },
  "Autoimmune, hereditary, anatomical": { beginner: "Rarer causes", advanced: "IgG4-related, PRSS1/SPINK1/CFTR variants, pancreas divisum" },
  "Early trypsin activation": { beginner: "Enzymes switch on too early", advanced: "Intracellular zymogen activation (cathepsin B, calcium overload)" },
  Autodigestion: { beginner: "The pancreas digests itself", advanced: "Autodigestion by elastase, phospholipase A2, lipase" },
  "Local inflammation": { beginner: "Swelling of the pancreas", advanced: "Acinar injury, DAMPs, neutrophil recruitment" },
  "Systemic inflammation and capillary leak": { beginner: "Leaky blood vessels everywhere", advanced: "SIRS, endothelial leak, third-space loss" },
  "Epigastric pain to the back": { beginner: "Upper tummy pain into the back" },
  Vomiting: { beginner: "Being sick" },
  "Tachycardia, fever": { beginner: "Fast heartbeat, temperature" },
  "Epigastric tenderness": { beginner: "Sore when the upper tummy is pressed", advanced: "Epigastric tenderness, often with guarding but rarely board-like rigidity" },
  "Lipase or amylase": { beginner: "Blood test for pancreas enzymes", advanced: "Lipase preferred; amylase clears within days" },
  "Ultrasound for gallstones": { beginner: "Scan for gallstones" },
  "Bloods for severity": { beginner: "Blood tests to see how ill", advanced: "Severity: urea, haematocrit, CRP at 48 h, organ failure scores" },
  "CT if unsure or not improving": { beginner: "CT scan if unsure", advanced: "Contrast CT after about 72 h for necrosis" },
  "Fluids and analgesia": { beginner: "Drip fluids and pain relief", advanced: "Goal-directed fluid; avoid overload" },
  "Do not starve without reason": { beginner: "Let them eat if they can" },
  "Enteral feeding if severe": { beginner: "Tube feeding if very ill", advanced: "Enteral within 72 h if moderately severe or severe" },
  "No prophylactic antibiotics": { beginner: "No antibiotics unless there is infection" },
  "Treat the cause": { beginner: "Fix the cause", advanced: "Cholecystectomy for gallstones; alcohol support" },
  "Organ failure": { beginner: "Kidneys or lungs stop working well", advanced: "Organ failure (modified Marshall score)" },
  "Necrosis and collections": { beginner: "Dead tissue or fluid pockets", advanced: "APFC, pseudocyst, ANC, walled-off necrosis" },
  "Infected necrosis": { beginner: "Infection of dead tissue", advanced: "Infected necrosis: step-up drainage" },
  "Type 3c diabetes later": { beginner: "Diabetes later on", advanced: "Pancreatogenic (type 3c) diabetes, exocrine insufficiency" },
  "Perforated peptic ulcer": { beginner: "A hole in the stomach", advanced: "Perforated peptic ulcer (free gas)" },
  "Mesenteric ischaemia": { beginner: "Blocked blood supply to the gut", advanced: "Mesenteric ischaemia (AF, lactate, pain out of proportion)" },
  "Ruptured aortic aneurysm": { beginner: "A burst main artery", advanced: "Ruptured AAA (pulsatile mass, shock)" },
  "Inferior myocardial infarction": { beginner: "A heart attack", advanced: "Inferior MI (ECG, troponin)" },
  Cholecystitis: { beginner: "Inflamed gallbladder", advanced: "Cholecystitis (right upper quadrant, Murphy's sign)" },

  // Key points
  "Lipase or amylase supports the diagnosis, but neither tells you how severe it is.": {
    beginner: "A blood test for pancreas enzymes helps make the diagnosis. It does not tell you how ill the person is.",
    advanced: "Diagnosis needs two of: typical pain, lipase or amylase at least three times the upper limit, or typical imaging. Enzyme levels do not track severity.",
  },
  "Ultrasound looks for the cause (gallstones). It is not how you prove pancreatitis.": {
    beginner: "An ultrasound scan looks for gallstones, the commonest cause.",
  },
  "Severity is about organ failure and how long it lasts.": {
    beginner: "How serious it is depends on whether organs like the kidneys or lungs start to fail.",
    advanced: "Severity is defined by persistent (over 48 hours) versus transient organ failure and by local or systemic complications.",
  },
  "Do not give antibiotics just in case. Treat proven infection.": { beginner: "Antibiotics are only for a real infection." },
  "Do not keep people nil by mouth without a clear reason.": { beginner: "Let people eat if they can, unless they are vomiting." },

  // Presentation
  "Sudden severe upper abdominal pain, often going through to the back": {
    beginner: "Sudden, very bad pain in the upper tummy that goes through to the back",
    advanced: "Acute-onset constant epigastric pain radiating to the back, peaking over hours",
  },
  "Nausea and vomiting": { beginner: "Feeling sick and being sick" },
  "A history of gallstones or heavy alcohol use": {
    beginner: "Has had gallstones, or drinks a lot of alcohol",
    advanced: "Biliary history (fatty-food pain, known stones) or sustained heavy alcohol use; ask about drugs, ERCP, trauma and family history",
  },
  "Tachycardia and fever": { beginner: "Fast heartbeat and a temperature", advanced: "Tachycardia and pyrexia from sterile inflammation, not proof of infection" },
  "Hypotension, reduced urine output, low oxygen saturation in severe disease": {
    beginner: "Low blood pressure, little urine and low oxygen when very ill",
    advanced: "Hypotension, oliguria and hypoxaemia: markers of organ failure, scored by modified Marshall",
  },
  "Flank or periumbilical bruising (Grey Turner and Cullen signs)": { beginner: "Bruising on the side or around the belly button (rare)" },
  "Uncommon and late. Haemorrhagic fluid tracks through tissue planes from the retroperitoneum. Absence does not reassure.": {
    beginner: "Rare and late. Blood-stained fluid tracks under the skin.",
    advanced:
      "Seen in a small minority, usually after 24 to 48 hours. Not specific: also seen with ruptured ectopic pregnancy or aortic aneurysm. Low sensitivity means absence does not reassure.",
  },
  "Raised serum lipase or amylase": { beginner: "High pancreas enzymes in the blood", advanced: "Lipase or amylase at least three times the upper limit of normal (diagnostic criterion)" },
  "Low calcium": { beginner: "Low calcium in the blood", advanced: "Hypocalcaemia (correct for albumin); part of older severity scores" },
  "Rising C-reactive protein over 24 to 48 hours": { beginner: "An inflammation blood test that rises over two days", advanced: "CRP rising to a peak around 48 hours; a high value then is linked with necrosis" },
  "Raised urea or creatinine if the kidneys are under-perfused": { beginner: "Kidney blood tests rise if the kidneys get too little blood", advanced: "Rising urea in the first 24 hours (haemoconcentration) predicts a worse course" },

  // Investigations
  "Serum lipase or amylase": { beginner: "Blood test for pancreas enzymes" },
  "Usually raised and used to confirm the diagnosis alongside the clinical picture. Other conditions can raise them, and the level does not show severity.": {
    advanced:
      "Threshold for diagnosis is at least three times the upper limit of normal. Lipase stays raised longer than amylase, so it helps late presenters. False positives include perforation, ischaemic bowel, renal failure and macroamylasaemia.",
  },
  "Full blood count, urea and electrolytes, liver tests, calcium, glucose, C-reactive protein, arterial blood gas": { beginner: "Routine blood tests and a blood gas" },
  "Baseline organ function and the values that severity scores use. A raised alanine aminotransferase (ALT) points towards a gallstone cause.": {
    beginner: "They show how the body is coping and give clues to the cause.",
    advanced:
      "Feed scores such as Glasgow-Imrie (age, white cells, glucose, urea, PaO2, calcium, albumin, LDH, AST or ALT). An ALT above about three times normal early on favours a biliary cause; a normal ALT does not exclude it.",
  },
  "Erect chest X-ray, if perforation is possible": { beginner: "Chest X-ray sitting up, to check for a hole in the gut" },
  "Free gas under the diaphragm points to a perforated viscus, an important mimic that can also raise amylase.": {
    beginner: "Air under the diaphragm means a hole in the gut, which needs surgery instead.",
  },
  "Abdominal ultrasound": { beginner: "Ultrasound scan of the tummy" },
  "Looks for gallstones and a dilated common bile duct. It identifies the cause; it does not prove pancreatitis.": {
    beginner: "Looks for gallstones, the commonest cause.",
    advanced: "Bowel gas often hides the pancreas itself. Repeat ultrasound, MRCP or endoscopic ultrasound can find small stones or sludge when the first scan is negative.",
  },
  "CT abdomen, if lipase or amylase is not raised and the diagnosis is uncertain": { beginner: "CT scan if the blood test is not clear" },
  "Can confirm pancreatic inflammation when the enzymes are not raised.": {
    advanced: "Early CT is for diagnostic doubt, for example a late presenter whose enzymes have normalised, or to exclude a surgical mimic.",
  },
  "Contrast-enhanced CT, usually after the first few days, in people who are not improving": { beginner: "A later CT scan if they are not getting better" },
  "Shows necrosis and collections. Early scans can underestimate necrosis.": {
    beginner: "Shows dead tissue or pockets of fluid.",
    advanced: "Necrosis takes about 72 hours to declare itself on contrast CT. Gas within a collection suggests infection.",
  },
  "Further tests for the cause, once gallstones and alcohol are excluded": { beginner: "More tests if no cause is found" },
  "Calcium, triglycerides, medicines review, endoscopic ultrasound or MRCP for small stones, and tests for autoimmune, hereditary, tumour or anatomical causes.": {
    beginner: "Looks for rarer causes.",
  },

  // Management
  "Assess airway, breathing, circulation (ABCDE), with oxygen if hypoxic": { beginner: "Check airway, breathing and circulation; give oxygen if needed" },
  "Intravenous fluid resuscitation, guided by repeated assessment": { beginner: "Fluids through a drip, checked often" },
  "NICE NG104 points to its intravenous fluid therapy guideline rather than setting its own regimen.": {
    beginner: "The amount depends on how the person responds.",
    advanced:
      "NG104 refers to the NICE intravenous fluid therapy guideline. Trial evidence has moved away from aggressive early fluid towards moderate, goal-directed resuscitation; check current guidance before applying any specific rate.",
  },
  "Adequate analgesia, often an opioid, with an antiemetic": { beginner: "Strong pain relief and anti-sickness medicine" },
  "Monitor urine output, observations and oxygen saturation; assess severity": { beginner: "Watch urine, pulse, blood pressure and oxygen" },
  "Do not make the person nil by mouth unless there is a clear reason, such as vomiting": { beginner: "Let them eat if they can" },
  "In moderately severe or severe disease, offer enteral nutrition within 72 hours": { beginner: "If very ill, feed through a tube into the gut within three days" },
  "Use parenteral nutrition only if enteral nutrition has failed or is contraindicated": { beginner: "Feed through a vein only if gut feeding is not possible" },
  "Do not offer prophylactic antimicrobials": { beginner: "No antibiotics just in case" },
  "Treat a proven or strongly suspected infection on its own merits.": {
    advanced: "Fever and raised CRP are expected from sterile inflammation. Infected necrosis is suggested by deterioration after the first week or gas in a collection.",
  },
  "Find the cause. Do not assume alcohol just because the person drinks": { beginner: "Find the cause; do not assume it is alcohol" },
  "Gallstone cause: plan cholecystectomy; ERCP when there is cholangitis or a persistently blocked bile duct": {
    beginner: "Gallstones: remove the gallbladder; a camera procedure clears a blocked bile duct if needed",
  },
  "Alcohol cause: advise the person to stop drinking, with support": { beginner: "Alcohol: support to stop drinking" },
  "Organ failure (hypotension despite fluids, falling urine output, hypoxaemia): involve critical care": { beginner: "If organs start to fail, call intensive care" },
  "Necrotic, infective, haemorrhagic or systemic complications: seek advice from a specialist pancreatic centre": { beginner: "Serious complications: ask a specialist pancreas team" },
  "Infected or suspected infected necrosis: endoscopic approach where anatomy allows, otherwise percutaneous": {
    beginner: "Infected dead tissue is drained, usually with a camera through the stomach",
  },

  // Reasoning
  "Trypsinogen activates inside the gland, enzymes digest it, and local inflammation spills into a systemic response.": {
    beginner: "The enzymes switch on inside the pancreas and damage it. The inflammation then spreads round the body.",
    advanced:
      "A trigger disturbs acinar calcium handling, zymogens activate intracellularly, and parallel inflammatory signalling recruits immune cells. Severity is set by the systemic response and its capillary leak, not by the trigger.",
  },
  "Retroperitoneal inflammation gives epigastric pain into the back; local ileus gives vomiting; capillary leak lowers circulating volume, so the heart rate rises.": {
    beginner: "The swollen pancreas causes pain into the back and sickness. Leaky vessels lower the blood volume, so the heart speeds up.",
  },
  "Raised lipase or amylase; gallstones on ultrasound if biliary; later a rising C-reactive protein, sometimes low calcium and raised creatinine.": {
    beginner: "High pancreas enzymes, gallstones on the scan, and later other blood tests change.",
  },
  "Perforated peptic ulcer, mesenteric ischaemia, ruptured abdominal aortic aneurysm, inferior myocardial infarction and cholecystitis can all look similar.": {
    beginner: "A hole in the stomach, a burst artery, a heart attack or a blocked gut blood supply can look similar.",
  },
  "Free gas under the diaphragm means perforation. Pain out of proportion with atrial fibrillation suggests ischaemia. A pulsatile mass with shock in an older man suggests aneurysm. ST changes suggest infarction.": {
    advanced:
      "Each mimic has a discriminating test: erect chest X-ray or CT for free gas; lactate and CT angiography for ischaemia; bedside ultrasound for aneurysm; ECG and troponin for infarction. Amylase can rise modestly in several of them, so it cannot discriminate.",
  },
  "Resuscitate with intravenous fluids and analgesia while confirming with lipase or amylase, then look for gallstones with ultrasound and assess severity.": {
    advanced:
      "Resuscitate and treat pain first; confirm with lipase; ultrasound within the admission for cause; stratify severity at 48 hours; involve critical care for organ failure; plan cholecystectomy for biliary disease.",
  },
  "Prophylactic antibiotics, routine nil by mouth and ERCP for every gallstone case are not recommended. CT on day one rarely changes early management unless the diagnosis is in doubt.": {
    beginner: "Antibiotics just in case, starving people and early scans for everyone do not help.",
  },
};

export const enquiry: Enquiry = {
  opening: "Pancreatitis is full of puzzles: the same disease can be a short admission or a month in intensive care. Ask why.",
  questions: [
    {
      question: "Why does a lipase ten times normal not mean the attack is worse than one three times normal?",
      status: "established",
      answer: {
        beginner: "The enzyme level shows that the pancreas is inflamed, not how strongly the body reacts. The body's reaction decides how ill someone gets.",
        student:
          "Lipase reflects enzyme leak from injured acinar cells. Severity is set by the systemic inflammatory response and the organ failure it causes, which depend on the host as much as on the gland.",
        advanced:
          "Enzyme release, renal clearance and timing of the sample all change the level independently of severity. Severity tracks organ failure and its persistence, so prognostic systems use urea, haematocrit, CRP and organ failure scores rather than enzyme levels.",
      },
      discriminate: "Compare enzyme levels with the development of persistent organ failure in the same group of patients: if enzymes measured severity, the two would rise together.",
      claims: ["GI-PAN-001"],
    },
    {
      question: "Most gallstones that pass into the bile duct do not cause pancreatitis. Why do some?",
      status: "debated",
      answer: {
        beginner: "Nobody is completely sure. The size of the stone, how long it blocks the duct, and the shape of the ducts may all matter.",
        student:
          "Leading explanations are obstruction of the shared channel at the ampulla, raising pancreatic duct pressure, and reflux of bile into the pancreatic duct. Small stones and sludge seem riskier than large stones, perhaps because they are more likely to pass into and transiently block the ampulla.",
        advanced:
          "The common-channel (bile reflux) theory and the duct-hypertension theory both have experimental support, and a long common channel is reported more often in people with biliary pancreatitis. Which mechanism dominates in people, and why only a minority of stone passages cause disease, remains debated.",
      },
      discriminate: "Measure common-channel length and stone size in people who pass stones with and without pancreatitis.",
      limits: "Animal duct-ligation models do not reproduce the brief, intermittent obstruction that seems typical in people.",
      claims: ["GI-PAN-012"],
    },
    {
      question: "Why do only a small minority of very heavy drinkers ever develop pancreatitis?",
      status: "emerging",
      answer: {
        beginner: "Alcohol makes the pancreas more fragile, but usually something else is needed as well, such as smoking or a person's genes.",
        student:
          "Alcohol appears to sensitise the acinar cell rather than cause disease on its own. Cofactors such as smoking and genetic variants (for example in CFTR or SPINK1) seem to tip some people over.",
        advanced:
          "The cofactor model fits the epidemiology: risk rises with dose but stays low in absolute terms, smoking adds risk independently, and genetic variants cluster in alcohol-related cases. Which second hit matters in a given person is usually unknown.",
      },
      discriminate: "Follow heavy drinkers over time and compare genetic variants and smoking in those who do and do not develop pancreatitis.",
    },
    {
      question: "If the pancreas is the problem, why do the lungs and kidneys fail?",
      status: "established",
      answer: {
        beginner: "The inflamed pancreas sends alarm signals into the blood. These make blood vessels everywhere leaky, so other organs are harmed too.",
        student:
          "Cytokines from the inflamed gland cause a systemic inflammatory response. Capillary leak lowers circulating volume, which injures the kidneys, and leak in the lungs causes hypoxaemia that can progress to acute respiratory distress syndrome.",
        advanced:
          "The kidney injury is mainly prerenal and inflammatory; the lung injury is a non-cardiogenic permeability oedema, with phospholipase A2 possibly degrading surfactant. Persistent organ failure beyond 48 hours carries most of the early mortality.",
      },
      claims: ["GI-PAN-010"],
    },
    {
      question: "Why does the calcium fall?",
      status: "debated",
      answer: {
        beginner: "Fat around the pancreas is broken down, and the fat soaks up calcium from the blood.",
        student:
          "The classic explanation is saponification: lipase releases fatty acids from peripancreatic fat, which bind calcium. Low albumin also lowers total calcium.",
        advanced:
          "Saponification alone may not account for the size of the fall. Low albumin, a blunted parathyroid hormone response and other hormonal effects have been proposed. Ionised calcium separates a true fall from an albumin effect.",
      },
      discriminate: "Measure ionised calcium alongside albumin and parathyroid hormone in the same patients.",
    },
    {
      question: "Necrotic tissue is sterile at first. Where do the bacteria in infected necrosis come from?",
      status: "emerging",
      answer: {
        beginner: "Probably from the person's own gut, which becomes leaky when they are very ill.",
        student:
          "The leading idea is bacterial translocation: gut bacteria cross a damaged, poorly perfused bowel wall and reach the necrotic tissue. This is one reason early enteral feeding, which supports the gut barrier, is preferred to feeding through a vein.",
        advanced:
          "Gut-derived organisms dominate cultures of infected necrosis, supporting translocation, but direct proof of the route in people is limited. Prophylactic antibiotics have not been shown to prevent infection or death in trials, which is why they are not recommended.",
      },
      limits: "Culture results show which bacteria are there, not how they arrived.",
      claims: ["GI-PAN-004", "GI-PAN-006"],
    },
  ],
  discovery: {
    title: "Why do some attacks stay mild and others become severe?",
    body:
      "We can describe severe pancreatitis well but still cannot reliably predict it on the first day. Scores mostly wait for organ failure to appear. Research is looking at early markers of the host response, but none has yet changed practice. If you could measure one thing on admission to predict persistent organ failure, what would you choose, and how would you test it?",
    status: "unknown",
  },
};
