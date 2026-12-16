import type { Enquiry, LevelOverlay } from "../../types";

/** Beginner and Advanced wording for upper GI bleeding, keyed by the Student wording. Teaching draft, unreviewed. */
export const levels: LevelOverlay = {
  // Mechanism
  "Peptic ulcer erodes into a vessel": { beginner: "A stomach ulcer eats into a blood vessel" },
  "High portal pressure ruptures a varix": { beginner: "A swollen vein in the gullet bursts" },
  "Whole blood leaves the circulation into the gut": { beginner: "Blood pours into the gut" },
  "Haematemesis: fresh or coffee-ground": { beginner: "Vomiting blood" },
  "Melaena: black, tarry, foul-smelling stool": { beginner: "Black, sticky, smelly poo" },
  "Urea raised more than creatinine": { beginner: "A kidney blood test (urea) goes up" },
  "Circulating volume falls": { beginner: "There is less blood in the circulation" },
  "Tachycardia and vasoconstriction hold blood pressure": { beginner: "The heart speeds up and vessels tighten to keep blood pressure up" },
  "Haemoglobin falls later than the blood loss": { beginner: "The blood count drops only later" },
  "Hypovolaemic shock and organ hypoperfusion": { beginner: "Shock: organs do not get enough blood" },
  "When acid and pepsin outweigh mucosal defence, often because of Helicobacter pylori or NSAIDs, an ulcer forms. If its base reaches a submucosal artery, the vessel bleeds. A posterior duodenal ulcer can erode the gastroduodenal artery.": {
    advanced:
      "NSAIDs block cyclo-oxygenase 1, reducing prostaglandins that support mucus, bicarbonate and mucosal blood flow. Antral Helicobacter pylori gastritis lowers somatostatin and raises gastrin and acid output, favouring duodenal ulcers. Arterial bleeding from an ulcer base can stop and restart; a visible vessel at endoscopy marks a high risk of rebleeding.",
  },
  "Cirrhosis raises resistance to portal flow. Portal pressure rises and portosystemic collaterals dilate at the gastro-oesophageal junction. These thin-walled varices rupture when wall tension is high.": {
    advanced:
      "Portal hypertension combines fixed fibrosis with a dynamic increase in intrahepatic vascular tone, plus increased splanchnic inflow from vasodilation. A hepatic venous pressure gradient of at least 10 mmHg marks clinically significant portal hypertension; bleeding risk rises above about 12 mmHg. Wall tension follows Laplace's law: larger varices with thinner walls rupture more easily.",
  },
  "Blood leaves the vessels into the lumen. Red cells and plasma are lost together, which matters for how blood tests change.": {
    beginner: "Blood leaves the vessels into the gut. Cells and fluid are lost together.",
    advanced:
      "Because the loss is isotonic whole blood, concentrations (haemoglobin, sodium) are initially unchanged; only volume falls. Interpretation of every early blood test has to start from this.",
  },
  "Blood in the stomach provokes vomiting. Fresh red blood suggests brisk bleeding; acid converts haemoglobin to brown-black haematin, giving coffee-ground vomit.": {
    advanced:
      "Coffee-ground vomit is common and non-specific, and is over-reported; the colour shows contact with acid, not the volume lost. Fresh haematemesis with shock is the higher-risk pattern.",
  },
  "Haemoglobin is digested and oxidised during transit, so melaena usually means an upper source. A very brisk upper bleed can still reach the rectum red, usually with shock.": {
    advanced:
      "Melaena needs blood to stay in the gut for several hours. Bleeding from the small bowel or right colon can also produce dark stool. Red blood per rectum with haemodynamic instability should prompt a search for an upper source.",
  },
  "Blood proteins are digested to amino acids, absorbed, and their nitrogen is converted to urea in the liver. Reduced kidney perfusion adds to it. Creatinine, made from muscle, does not share this extra input.": {
    advanced:
      "A high urea-to-creatinine ratio favours an upper over a lower source and contributes to the Glasgow-Blatchford score. The protein load is absorbed in the small bowel, so a lower GI bleed adds little urea.",
  },
  "Less blood returns to the heart, so stroke volume falls.": {
    beginner: "Less blood comes back to the heart, so each heartbeat pumps less.",
    advanced: "Falling preload lowers stroke volume along the Frank-Starling curve. Cardiac output is held at first by heart rate and contractility.",
  },
  "Baroreceptor unloading raises sympathetic output: tachycardia, pallor, cool peripheries and a narrowed pulse pressure. Young people can hold blood pressure until late; beta-blockers can mask the tachycardia.": {
    advanced:
      "The shock index (heart rate divided by systolic pressure) rises before blood pressure falls. Postural change, capillary refill and urine output add information. Anticoagulants, beta-blockers and age all change the picture.",
  },
  "Haemoglobin is a concentration. Whole-blood loss removes cells and plasma together, so it barely changes at first. It falls over hours as interstitial fluid moves into the vessels and intravenous fluids dilute what remains.": {
    advanced:
      "Transcapillary refill takes hours to a day or more to reach equilibrium, so a first haemoglobin underestimates loss. A large trial of restrictive versus liberal transfusion in upper GI bleeding favoured a restrictive approach; NICE asks clinicians to base transfusion on the full clinical picture rather than a single number.",
  },
  "Once compensation is exhausted, blood pressure falls, perfusion of the kidneys, brain and heart falls, lactate rises and urine output drops.": {
    advanced:
      "Hypotension is a late sign of class III to IV haemorrhage. Rising lactate marks anaerobic metabolism. Coagulopathy, hypothermia and acidosis worsen each other in massive bleeding.",
  },

  // Mind map
  "Peptic ulcer": { beginner: "Stomach ulcer", advanced: "Peptic ulcer (H. pylori, NSAIDs, aspirin)" },
  Varices: { beginner: "Swollen veins from liver disease", advanced: "Oesophageal or gastric varices (portal hypertension)" },
  "Oesophagitis and gastritis": { beginner: "Inflamed gullet or stomach" },
  "Mallory-Weiss tear": { beginner: "A tear after heavy retching", advanced: "Mallory-Weiss tear (usually stops by itself)" },
  Malignancy: { beginner: "Cancer (less common)" },
  "Vessel erosion or variceal rupture": { beginner: "A blood vessel breaks" },
  "Whole blood loss": { beginner: "Blood is lost" },
  "Digested blood raises urea": { beginner: "Digested blood raises a blood test" },
  "Baroreflex compensation": { beginner: "Heart speeds up to cope", advanced: "Baroreflex: tachycardia, vasoconstriction, narrowed pulse pressure" },
  Haematemesis: { beginner: "Vomiting blood" },
  Melaena: { beginner: "Black poo" },
  Syncope: { beginner: "Fainting" },
  "Tachycardia, hypotension": { beginner: "Fast pulse, low blood pressure" },
  "Blatchford score": { beginner: "A score of how serious it is", advanced: "Glasgow-Blatchford score: 0 may allow early discharge" },
  "Bloods, clotting, crossmatch": { beginner: "Blood tests and blood ready for transfusion" },
  Endoscopy: { beginner: "A camera test to find and stop the bleed" },
  "Rockall score after endoscopy": { beginner: "A second score after the camera test" },
  Resuscitate: { beginner: "Fluids and blood to keep the person safe" },
  "Transfuse by the full picture": { beginner: "Give blood when needed", advanced: "Restrictive transfusion; judge by the whole patient" },
  "Terlipressin and antibiotics if variceal": { beginner: "Special medicines if liver-related", advanced: "Terlipressin plus antibiotics at presentation" },
  "Endoscopic haemostasis": { beginner: "Stop the bleed with the camera", advanced: "Clips, thermal or fibrin with adrenaline; banding for varices" },
  "PPI after endoscopy if stigmata": { beginner: "Acid-lowering medicine afterwards", advanced: "PPI after endoscopy if stigmata of recent haemorrhage" },
  "Rebleed: repeat endoscopy": { beginner: "Bleeds again: repeat the camera test" },
  "Unstable rebleed: interventional radiology or surgery": { beginner: "Still bleeding: X-ray procedure or surgery" },
  "Uncontrolled varices: TIPS": { beginner: "Vein bleeding that will not stop: a shunt in the liver", advanced: "TIPS for refractory variceal bleeding" },
  "Swallowed blood from the nose": { beginner: "Blood swallowed from a nosebleed" },
  "Iron or bismuth darkening stool": { beginner: "Iron tablets can make poo dark" },
  "Lower GI bleeding": { beginner: "Bleeding from lower in the gut" },

  // Key points
  "Blatchford score at first assessment, full Rockall score after endoscopy.": {
    beginner: "Use a score to judge how serious it is, then another after the camera test.",
  },
  "Endoscopy immediately after resuscitation if unstable and severe, otherwise within 24 hours.": {
    beginner: "Very unwell people need the camera test straight away; others within a day.",
  },
  "Suspected varices: terlipressin and antibiotics at presentation.": { beginner: "If liver disease is likely, give two special medicines straight away." },
  "No proton pump inhibitor before endoscopy for suspected non-variceal bleeding.": { beginner: "Do not give acid-lowering medicine before the camera test." },
  "Haemoglobin can look normal early. Judge loss by the circulation.": {
    beginner: "The blood count can look normal at first. Look at the pulse and blood pressure.",
    advanced: "Early haemoglobin underestimates loss; shock index, postural change and urea carry more information in the first hours.",
  },

  // Presentation
  "Vomiting blood, fresh or like coffee grounds": { beginner: "Being sick with blood, red or dark like coffee grounds" },
  "Black, tarry stools": { beginner: "Black, sticky poo", advanced: "Melaena: black, tarry, offensive stool, usually over 50 to 100 mL of blood above the ligament of Treitz" },
  "Light-headedness or fainting": { beginner: "Feeling faint or passing out" },
  "Clues to the cause: NSAIDs or aspirin, alcohol, known liver disease, retching before the bleed": {
    beginner: "Clues: painkillers like ibuprofen, alcohol, liver disease, or retching first",
  },
  "Retching then bleeding suggests a Mallory-Weiss tear; liver disease raises suspicion of varices.": {
    beginner: "Retching first suggests a small tear. Liver disease suggests a burst vein.",
    advanced: "Also ask about anticoagulants and antiplatelets, previous ulcers or bleeds, weight loss and dysphagia (malignancy), and aortic graft surgery (aorto-enteric fistula).",
  },
  "Tachycardia, pallor, cool peripheries": { beginner: "Fast pulse, pale and cold hands" },
  "Hypotension or a postural drop": { beginner: "Low blood pressure, worse on standing" },
  "Signs of chronic liver disease, such as ascites or spider naevi": { beginner: "Signs of liver disease, such as a swollen tummy" },
  "Melaena on rectal examination": { beginner: "Black poo found on examination" },
  "Urea raised out of proportion to creatinine": { beginner: "A high urea blood test", advanced: "Urea-to-creatinine ratio raised: favours an upper source" },
  "Haemoglobin normal at first, then falling": { beginner: "The blood count is normal at first, then drops" },

  // Investigations
  "Blatchford score at first assessment": { beginner: "A score of how serious the bleed is" },
  "Uses urea, haemoglobin, systolic blood pressure, pulse, melaena, syncope, liver disease and heart failure. A score of 0 identifies people who may be discharged early.": {
    advanced:
      "Validated to predict the need for intervention (transfusion, endoscopic therapy, surgery). Some guidelines outside NICE allow outpatient care at a score of 1; check local policy. It does not include endoscopic findings.",
  },
  "Full blood count, urea and electrolytes, liver tests, clotting, group and crossmatch": { beginner: "Blood tests, and blood matched for transfusion" },
  "Baseline haemoglobin, platelets and clotting to guide transfusion, kidney function and clues to liver disease.": {
    beginner: "Shows how much blood is lost and whether the blood clots normally.",
  },
  "Upper gastrointestinal endoscopy (oesophagogastroduodenoscopy)": { beginner: "A camera test down the throat" },
  "Finds the source and treats it. Unstable patients with severe bleeding: immediately after resuscitation. Everyone else: within 24 hours of admission.": {
    beginner: "Finds the bleed and stops it.",
    advanced:
      "Forrest classification of ulcer stigmata guides therapy: active spurting or oozing, a non-bleeding visible vessel and adherent clot carry high rebleeding risk; a clean base carries low risk.",
  },
  "Full Rockall score after endoscopy": { beginner: "A second score after the camera test" },
  "Adds the endoscopic diagnosis and signs of recent haemorrhage to estimate the risk of rebleeding and death.": {
    beginner: "Uses what the camera saw to judge the risk.",
  },
  "Repeat endoscopy if at high risk of rebleeding": { beginner: "Another camera test if it may bleed again" },
  "Especially when there is doubt about haemostasis at the first endoscopy.": { beginner: "Especially if it was not clear the bleed had stopped." },

  // Management
  "ABCDE assessment and resuscitation with large-bore intravenous access": { beginner: "Check airway, breathing and circulation; put in big drips" },
  "Transfuse in massive bleeding with blood, platelets and clotting factors under local protocol; otherwise base transfusion on the full clinical picture": {
    beginner: "Give blood for big bleeds; otherwise decide based on the whole person",
  },
  "Over-transfusion may be as damaging as under-transfusion.": {
    beginner: "Too much blood can also cause harm.",
    advanced: "Over-transfusion raises portal pressure in variceal bleeding and has been associated with more rebleeding.",
  },
  "Platelets only if actively bleeding with a count below 50 × 10⁹/L; fresh frozen plasma if actively bleeding with PT, INR or APTT above 1.5 times normal": {
    beginner: "Clotting products only for active bleeding with clotting problems",
  },
  "Add cryoprecipitate if fibrinogen stays below 1.5 g/L despite fresh frozen plasma. Prothrombin complex concentrate for active bleeding on warfarin.": {
    beginner: "Other clotting products are added in specific situations.",
  },
  "Suspected variceal bleeding: terlipressin and prophylactic antibiotics at presentation": {
    beginner: "If a burst vein is likely: two medicines straight away",
  },
  "Endoscopy: immediately after resuscitation if unstable with severe bleeding, otherwise within 24 hours": {
    beginner: "Camera test: straight away if very unwell, otherwise within a day",
  },
  "Do not give a proton pump inhibitor before endoscopy for suspected non-variceal bleeding": { beginner: "No acid-lowering medicine before the camera test" },
  "Non-variceal: mechanical clips (with or without adrenaline), thermal coagulation with adrenaline, or fibrin or thrombin with adrenaline. Never adrenaline alone": {
    beginner: "Ulcer bleeds are stopped with clips, heat or glue, through the camera",
  },
  "Proton pump inhibitor after endoscopy when there are stigmata of recent haemorrhage": { beginner: "Acid-lowering medicine after the camera test if the ulcer bled recently" },
  "Oesophageal varices: band ligation": { beginner: "Burst veins are tied off with small bands" },
  "Stop NSAIDs during the acute phase; continue low-dose aspirin for secondary prevention once haemostasis is achieved": {
    beginner: "Stop painkillers like ibuprofen; keep low-dose aspirin for the heart once bleeding stops",
  },
  "Discuss clopidogrel with the relevant specialist and the patient": { beginner: "Talk to a specialist about other blood thinners" },
  "Treat the cause: test for and eradicate Helicobacter pylori when an ulcer is found": { beginner: "Test for a stomach germ and treat it" },
  "Rebleeding: repeat endoscopy with a view to further endoscopic treatment or emergency surgery": { beginner: "Bleeds again: repeat the camera test, or surgery" },
  "Unstable rebleeding after endoscopic treatment: interventional radiology, or urgent surgery if it is not promptly available": {
    beginner: "Still unstable: block the vessel from inside with an X-ray guided procedure, or operate",
  },
  "Oesophageal varices not controlled by band ligation: consider TIPS; gastric varices: cyanoacrylate injection, then TIPS if uncontrolled": {
    beginner: "Veins that keep bleeding: a shunt through the liver to lower the pressure",
  },

  // Reasoning
  "Mucosal defence matches acid, and portal blood flows through the liver at low pressure.": {
    beginner: "The stomach lining protects itself from acid, and blood flows through the liver easily.",
    advanced:
      "Mucosal defence (mucus-bicarbonate barrier, prostaglandin-dependent blood flow, epithelial renewal) balances acid and pepsin, and the hepatic sinusoids offer low resistance so the portal pressure gradient stays under about 5 mmHg.",
  },
  "An ulcer erodes into an artery, or high portal pressure ruptures a varix, and whole blood is lost into the gut.": {
    beginner: "An ulcer eats into a vessel, or a swollen vein bursts, and blood pours into the gut.",
  },
  "Blood in the stomach is vomited; blood that travels is digested to melaena; volume loss triggers tachycardia and, later, hypotension.": {
    beginner: "Blood is vomited or turns poo black. The heart speeds up to cope, and later blood pressure falls.",
  },
  "A raised urea with normal creatinine, a haemoglobin that may be normal at first, and a source at endoscopy.": {
    beginner: "A high urea, a blood count that may still look normal, and a bleed seen on the camera test.",
  },
  "Variceal versus non-variceal bleeding; nosebleeds swallowed and vomited; iron or bismuth darkening stool; a brisk upper bleed presenting as red blood per rectum.": {
    beginner: "Is it a burst vein or an ulcer? Could it be a swallowed nosebleed or iron tablets?",
  },
  "Signs of chronic liver disease change the first drugs you give: terlipressin and antibiotics. Retching before the bleed suggests a Mallory-Weiss tear.": {
    beginner: "Signs of liver disease mean special medicines first. Retching first suggests a small tear.",
  },
  "Resuscitate, calculate the Blatchford score, and arrange endoscopy at the right time.": {
    beginner: "Make the person safe, score how serious it is, and arrange the camera test.",
    advanced:
      "Resuscitate with restrictive transfusion; Blatchford score; terlipressin and antibiotics if varices are possible; endoscopy within the right window; PPI after endoscopy if high-risk stigmata; plan for rebleeding.",
  },
  "A proton pump inhibitor before endoscopy is not recommended for suspected non-variceal bleeding. Platelets for a stable patient who is not bleeding are not recommended. Adrenaline alone at endoscopy is not recommended.": {
    beginner: "Some treatments sound helpful but are not recommended, such as acid-lowering medicine before the camera test.",
  },
};

export const enquiry: Enquiry = {
  opening: "A bleed tests how well you think about time: what changes at once, and what only shows up hours later.",
  questions: [
    {
      question: "Someone has lost a litre of blood. Why is their haemoglobin still normal?",
      status: "established",
      answer: {
        beginner: "The blood count measures how concentrated the blood is. If you lose whole blood, what is left is just as concentrated, until fluid moves in and dilutes it.",
        student:
          "Haemoglobin is a concentration. Whole-blood loss removes cells and plasma together, so the concentration barely changes until interstitial fluid and intravenous fluid dilute the remaining blood over hours.",
        advanced:
          "Transcapillary refill and resuscitation fluids set the timing of the fall. This is why early decisions rest on the circulation (shock index, postural change, urine output) and why transfusion is guided by the whole clinical picture.",
      },
      discriminate: "Measure haemoglobin repeatedly in the hours after a known, measured loss, with and without intravenous fluid.",
      claims: ["GI-BLD-006"],
    },
    {
      question: "Why does an upper GI bleed raise the urea but not the creatinine?",
      status: "established",
      answer: {
        beginner: "Blood in the gut is digested like a big protein meal. The liver turns the extra protein into urea.",
        student:
          "Digested blood proteins are absorbed as amino acids, and the liver converts their nitrogen to urea. Reduced kidney perfusion adds a little. Creatinine comes from muscle, so it has no extra source.",
        advanced:
          "The protein load is absorbed in the small bowel, which is why a high urea-to-creatinine ratio favours an upper source and why urea is part of the Glasgow-Blatchford score.",
      },
      discriminate: "Compare the urea-to-creatinine ratio in upper and lower GI bleeds of similar severity.",
    },
    {
      question: "Most people with Helicobacter pylori never get an ulcer. Why do some get a duodenal ulcer and others stomach cancer?",
      status: "emerging",
      answer: {
        beginner: "It depends on where in the stomach the germ settles, the type of germ, and the person.",
        student:
          "Infection mainly of the antrum tends to raise acid output, favouring duodenal ulcers. Infection spreading through the body of the stomach can cause atrophy and low acid, favouring gastric ulcers and, over decades, cancer.",
        advanced:
          "Bacterial strain (for example cagA-positive strains), host genetics such as inflammatory cytokine variants, diet and smoking all shift the pattern. Why one person follows the duodenal path and another the atrophic path is only partly explained.",
      },
      discriminate: "Map where in the stomach the infection sits, and measure acid output, in people with each outcome.",
    },
    {
      question: "Why do varices form at the bottom of the oesophagus and not somewhere else?",
      status: "established",
      answer: {
        beginner: "That is one of the places where gut veins meet ordinary body veins. When the liver blocks the way, blood takes this detour and the veins swell.",
        student:
          "At the gastro-oesophageal junction, portal tributaries (the left gastric vein) connect with systemic veins draining to the azygos system. Raised portal pressure pushes blood through these collaterals, which dilate into thin-walled varices.",
        advanced:
          "Other portosystemic sites (rectal, umbilical, retroperitoneal) also dilate, but oesophageal varices bleed most, partly because they lie superficially with little support and face negative intrathoracic pressure.",
      },
    },
    {
      question: "Tranexamic acid helps in some bleeding. Why is it not recommended for GI bleeding?",
      status: "established",
      answer: {
        beginner: "A very large trial tested it in gut bleeding. It did not save lives and caused more blood clots.",
        student:
          "A plausible mechanism is not enough. A large international randomised trial in GI bleeding found no reduction in death from bleeding and more venous thromboembolic events with tranexamic acid.",
        advanced:
          "This is a clear example of physiological plausibility failing in practice. Possible reasons include the timing of treatment (many patients were treated after bleeding had slowed) and a different balance of clotting and fibrinolysis in GI bleeding than in trauma.",
      },
      limits: "The trial gave a high dose over 24 hours; it does not answer every possible dose or timing.",
    },
  ],
  discovery: {
    title: "A bacterium nobody thought could live in acid",
    body:
      "For most of the twentieth century peptic ulcers were blamed on stress and acid alone. In the early 1980s, Robin Warren and Barry Marshall in Perth cultured a spiral bacterium from the stomach and linked it with gastritis and ulcers. Their work, recognised with the Nobel Prize in Physiology or Medicine in 2005, changed ulcer treatment from lifelong acid suppression to eradication. What observation would have convinced you then, given how strong the acid theory seemed?",
    status: "established",
  },
};
