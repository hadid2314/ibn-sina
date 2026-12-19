import type { ConditionLink } from "./types";

/**
 * Gastroenterology, liver, biliary and pancreas links. Teaching drafts written
 * 2026-12-17 from the mechanisms on each study page. None has had clinical
 * review, and textbook verification is pending for every one.
 */
const L = (x: Omit<ConditionLink, "review">): ConditionLink => ({ ...x, review: "needs-clinical-review" });

export const gastroLinks: ConditionLink[] = [
  // Gallstones
  L({
    from: "gallstones", step: "cholecystitis", to: "cholecystitis", kind: "complication", route: "typical", verb: "stays stuck and inflames",
    plain: "If a stone stays stuck in the gallbladder's exit, the trapped bile irritates the wall and it becomes inflamed.",
    via: "A stone that stays impacted in the cystic duct stops the gallbladder emptying. Trapped, concentrated bile inflames the wall, pressure rises and wall blood flow falls; infection often follows.",
    watch: "Pain that lasts beyond a few hours, fever, Murphy sign.",
  }),
  L({
    from: "gallstones", step: "cbd", to: "acute-cholangitis", kind: "complication", route: "typical", verb: "blocks the bile duct, and infection builds behind it",
    plain: "A stone that slips into the main bile duct can block it. Bile stops flowing and germs grow in it.",
    via: "A stone in the common bile duct obstructs drainage. Static bile lets gut bacteria multiply, and the rising duct pressure pushes bacteria and toxins into the blood.",
    watch: "Fever, right upper quadrant pain and jaundice together.",
  }),
  L({
    from: "gallstones", step: "cbd", to: "jaundice", kind: "causation", route: "typical", verb: "blocks bile drainage, causing",
    plain: "When the main bile duct is blocked, the yellow pigment bilirubin backs up into the blood.",
    via: "Conjugated bilirubin cannot drain into the duodenum, so it refluxes into the blood: obstructive (post-hepatic) jaundice with dark urine and pale stools.",
  }),
  L({
    from: "gallstones", step: "pancreatitis", to: "acute-pancreatitis", kind: "complication", route: "typical", verb: "blocks the ampulla, triggering",
    plain: "A stone stuck where the bile duct and pancreatic duct meet can set off inflammation of the pancreas.",
    via: "A stone passing through or lodging at the ampulla of Vater obstructs pancreatic outflow. Enzymes activate inside acinar cells and the gland begins to digest itself.",
    caveat: "How a passing stone starts acinar injury (bile reflux, duct pressure, or both) is still debated.",
  }),
  // Atypical routes (branch point trial, 2026-12-19). Drafts from general
  // teaching knowledge; textbook verification pending; no frequency stated.
  L({
    from: "gallstones", step: "cholecystitis", to: "intestinal-obstruction", kind: "complication", route: "atypical", verb: "can erode into the bowel and, as gallstone ileus, cause",
    plain: "Rarely, a long-inflamed gallbladder sticks to the bowel and wears a hole into it. A large stone passes through and can block the small bowel further down.",
    via: "Repeated inflammation glues the gallbladder to the duodenum. Pressure from a large stone erodes both walls and forms a cholecystoenteric fistula. The stone travels down the small bowel and impacts where the lumen is narrowest, usually near the ileocaecal valve: a mechanical obstruction.",
    watch: "Older person with colicky pain, vomiting and distension that comes and goes; air in the biliary tree on imaging.",
    caveat: "Rare. Textbook verification pending. Classically described in older women; it can occur without a clear history of biliary pain.",
  }),
  L({
    from: "gallstones", step: "meal", to: "jaundice", kind: "causation", route: "atypical", verb: "can press on the common hepatic duct (Mirizzi syndrome), causing",
    plain: "A stone stuck in the gallbladder's neck can squash the main bile duct next to it from the outside, so bile backs up even though no stone is in that duct.",
    via: "A stone impacted in the gallbladder neck or cystic duct, with the inflammation around it, compresses the adjacent common hepatic duct. Bile drainage is obstructed from outside the duct, giving obstructive jaundice with no stone in the common bile duct.",
    watch: "Jaundice with a stone in the gallbladder neck but a clear common bile duct on imaging.",
    caveat: "Uncommon. Textbook verification pending. Matters at surgery because the anatomy is distorted and the duct is at risk of injury.",
  }),

  // Acute pancreatitis
  L({
    from: "acute-pancreatitis", step: "leak", to: "hypovolaemia-volume-depletion", kind: "causation", verb: "moves fluid out of the circulation, causing",
    plain: "Inflamed blood vessels leak, so fluid leaves the blood and pools in the tissues.",
    via: "Cytokines make capillaries leaky. Plasma moves into the retroperitoneum and tissues, so circulating volume falls even though total body water has not.",
    watch: "Rising heart rate, falling urine output, raised haematocrit or urea.",
  }),
  L({
    from: "acute-pancreatitis", step: "organ-failure", to: "acute-respiratory-distress-syndrome-ards", kind: "complication", verb: "injures the lungs, leading to",
    plain: "Inflammation carried in the blood can damage the lungs so they cannot take in enough oxygen.",
    via: "Circulating inflammatory mediators injure the alveolar-capillary membrane. Protein-rich fluid floods the alveoli and oxygenation fails.",
  }),
  L({
    from: "acute-pancreatitis", step: "organ-failure", to: "acute-kidney-injury", kind: "complication", verb: "starves the kidneys of flow, leading to",
    plain: "Low blood volume and inflammation mean the kidneys get too little blood to filter properly.",
    via: "Hypovolaemia and systemic inflammation reduce renal perfusion and filtration, and creatinine rises after a lag.",
  }),
  L({
    from: "acute-pancreatitis", step: "local", to: "sepsis", kind: "complication", verb: "becomes infected, leading to",
    plain: "Dead pancreatic tissue can become infected, and the body's response to that infection can become dangerous.",
    via: "Necrotic pancreatic and peripancreatic tissue can be seeded by gut bacteria. A dysregulated host response to that infection is sepsis.",
    caveat: "Infected necrosis usually develops later in the course, often after the first week.",
  }),
  L({
    from: "acute-pancreatitis", step: "calcium", to: "hypercalcaemia-hypocalcaemia", kind: "complication", verb: "lowers serum calcium:",
    plain: "Calcium in the blood can fall during a severe attack.",
    via: "Released lipase splits fat into free fatty acids that bind calcium (saponification), and albumin may fall too, so measured calcium drops.",
    caveat: "Correct for albumin before reading it. The full explanation is probably more than saponification alone.",
    uncertain: true,
  }),
  L({
    from: "acute-pancreatitis", step: "inflammation", to: "chronic-pancreatitis", kind: "risk", verb: "repeated attacks scar the gland, raising the risk of",
    plain: "If attacks keep happening, the pancreas can slowly scar and stop working well.",
    via: "Recurrent episodes of acinar injury, especially with continued alcohol use or smoking, lay down fibrosis that becomes permanent.",
    caveat: "A single attack rarely leads to chronic pancreatitis; recurrence and ongoing exposure matter.",
  }),

  // Chronic pancreatitis
  L({
    from: "chronic-pancreatitis", step: "exocrine", to: "malabsorption", kind: "complication", verb: "leaves too little enzyme to digest fat, causing",
    plain: "The scarred pancreas makes too little digestive juice, so fat passes through undigested.",
    via: "Loss of acinar tissue and duct strictures reduce lipase delivery to the duodenum. Fat is not broken down, so it is not absorbed: steatorrhoea.",
  }),
  L({
    from: "chronic-pancreatitis", step: "diabetes", to: "diabetes-mellitus", kind: "complication", verb: "destroys islets, causing",
    plain: "The scarring also damages the cells that make insulin, so blood sugar rises.",
    via: "Fibrosis destroys islets as well as acini. Insulin and glucagon are both lost (type 3c, pancreatogenic diabetes), so hypoglycaemia with treatment can be more marked.",
  }),
  L({
    from: "chronic-pancreatitis", step: "bone", to: "osteoporosis-and-fragility-fractures", kind: "risk", verb: "reduces vitamin D absorption, raising the risk of",
    plain: "Poor fat absorption means less vitamin D, so bones can weaken.",
    via: "Fat-soluble vitamin D is malabsorbed; smoking, alcohol and inflammation add to bone loss.",
  }),
  L({
    from: "chronic-pancreatitis", step: "fibrosis", to: "pancreatic-cancer", kind: "risk", verb: "years of inflammation raise the risk of",
    plain: "Long-term inflammation slightly raises the chance of pancreatic cancer.",
    via: "Chronic inflammation with repeated cell turnover favours accumulating mutations in duct cells.",
    caveat: "The absolute risk is small; a new mass in chronic pancreatitis can be hard to tell from inflammation.",
  }),

  // Acute cholangitis
  L({
    from: "acute-cholangitis", step: "sepsis", to: "sepsis", kind: "complication", verb: "spills bacteria into the blood, causing",
    plain: "Germs from the blocked bile duct get into the blood and the body's response can become life threatening.",
    via: "High duct pressure drives bacteria and endotoxin across the hepatocyte junctions into the circulation (cholangiovenous reflux).",
    watch: "Rigors, hypotension, confusion.",
  }),
  L({
    from: "acute-cholangitis", step: "pressure", to: "liver-abscess", kind: "complication", verb: "pushes infection into the liver, causing",
    plain: "Infection in the bile ducts can spread up into the liver and form a pocket of pus.",
    via: "Infected bile under pressure ascends the biliary tree into the liver, where a collection forms. A biliary source is one of the commonest routes to a pyogenic liver abscess.",
  }),

  // Cholecystitis
  L({
    from: "cholecystitis", step: "empyema", to: "peritonitis", kind: "complication", verb: "perforates the wall, leading to",
    plain: "A badly inflamed gallbladder can burst and spill into the abdomen.",
    via: "Pressure and ischaemia cause gangrene of the wall; perforation releases infected bile into the peritoneum.",
  }),
  L({
    from: "cholecystitis", step: "infection", to: "sepsis", kind: "complication", verb: "becomes infected, leading to",
    plain: "Infection in the gallbladder can spread into the blood.",
    via: "Secondary bacterial infection of an obstructed gallbladder can progress to empyema and a systemic dysregulated response.",
  }),

  // Chronic liver disease
  L({
    from: "chronic-liver-disease", step: "portal", to: "variceal-disease", kind: "complication", verb: "diverts blood through collateral veins, causing",
    plain: "Blood struggling to get through the scarred liver finds detours, and those detour veins swell.",
    via: "Raised resistance in the cirrhotic liver raises portal pressure. Portosystemic collaterals open and dilate at the gastro-oesophageal junction: varices.",
  }),
  L({
    from: "chronic-liver-disease", step: "ascites", to: "ascites", kind: "complication", verb: "leads the kidneys to hold salt and water, causing",
    plain: "The body holds on to salt and water, and fluid leaks into the belly.",
    via: "Portal hypertension and splanchnic vasodilatation lower effective blood volume; the kidneys retain sodium and water, and raised sinusoidal pressure pushes fluid into the peritoneum.",
  }),
  L({
    from: "chronic-liver-disease", step: "hcc", to: "hepatocellular-carcinoma", kind: "risk", verb: "repeated regeneration raises the risk of",
    plain: "A scarred liver keeps trying to repair itself, and over years a cancer can start.",
    via: "Cycles of necrosis and regeneration in cirrhotic nodules accumulate mutations; this is why surveillance is offered to people with cirrhosis.",
  }),
  L({
    from: "chronic-liver-disease", step: "encephalopathy", to: "confusion-acute-and-chronic", kind: "causation", verb: "lets gut toxins reach the brain, presenting as",
    plain: "The liver stops clearing some gut toxins, so they reach the brain and cause confusion.",
    via: "Reduced hepatocyte function and portosystemic shunting let ammonia and other gut-derived toxins bypass the liver; astrocyte swelling and altered neurotransmission impair consciousness.",
    caveat: "Ammonia is part of the story, not all of it; the blood level does not track severity well.",
    uncertain: true,
  }),
  L({
    from: "chronic-liver-disease", step: "function", to: "malnutrition", kind: "association", verb: "is often accompanied by",
    plain: "People with advanced liver disease often lose muscle and become undernourished.",
    via: "Poor intake, malabsorption, raised energy use and loss of the liver's glycogen store all contribute; alcohol use may add to it.",
    caveat: "Several causes act together; which matters most varies between patients.",
  }),

  // Ascites
  L({
    from: "ascites", step: "sbp", to: "peritonitis", kind: "complication", verb: "becomes infected, causing",
    plain: "Fluid in the belly can become infected without any obvious hole in the gut.",
    via: "Gut bacteria translocate into ascitic fluid that has low protein and poor opsonic activity: spontaneous bacterial peritonitis.",
    watch: "Fever, abdominal pain, new confusion or worsening kidney function, sometimes with no abdominal signs.",
  }),
  L({
    from: "ascites", step: "hrs", to: "acute-kidney-injury", kind: "complication", verb: "constricts the kidneys' vessels, leading to",
    plain: "The kidneys clamp down on their own blood supply and stop filtering well.",
    via: "Extreme splanchnic vasodilatation drives intense renal vasoconstriction; filtration falls with little structural kidney damage (hepatorenal physiology).",
  }),
  L({
    from: "ascites", step: "raas", to: "electrolyte-abnormalities", kind: "complication", verb: "retains more water than salt, causing",
    plain: "The body keeps more water than salt, so the blood sodium becomes diluted.",
    via: "Non-osmotic vasopressin release retains free water: dilutional hyponatraemia. Diuretics used for ascites can add potassium and sodium disturbances.",
  }),

  // Variceal disease
  L({
    from: "variceal-disease", step: "rupture", to: "gi-bleeding", kind: "causation", verb: "ruptures, causing",
    plain: "A swollen vein bursts and bleeds into the gut.",
    via: "Wall tension in a varix rises with its pressure and diameter; when it exceeds what the thin wall can bear, it ruptures into the lumen.",
  }),
  L({
    from: "variceal-disease", step: "shock", to: "shock", kind: "complication", verb: "drops circulating volume, leading to",
    plain: "Losing a lot of blood fast means the organs do not get enough.",
    via: "Rapid loss of whole blood lowers venous return and cardiac output; compensation fails and tissue perfusion falls.",
  }),
  L({
    from: "variceal-disease", step: "infection", to: "sepsis", kind: "complication", verb: "is often followed by",
    plain: "After a big bleed, people with cirrhosis are prone to serious infection.",
    via: "Gut barrier failure and impaired immunity in cirrhosis make bacterial infection common after a variceal bleed, which is why antibiotics are part of care.",
  }),
  L({
    from: "variceal-disease", step: "spleen", to: "platelet-disorders", kind: "complication", verb: "traps platelets in a big spleen, causing",
    plain: "Back pressure swells the spleen, and it holds on to platelets.",
    via: "Portal hypertension congests the spleen; the enlarged spleen sequesters platelets (hypersplenism). Lower thrombopoietin from the liver adds to it.",
  }),

  // Alcohol-related liver disease
  L({
    from: "alcohol-related-liver-disease", step: "cirrhosis", to: "chronic-liver-disease", kind: "complication", verb: "progresses to",
    plain: "Years of damage can scar the liver permanently.",
    via: "Repeated hepatocyte injury and stellate cell activation lay down fibrosis that bridges into cirrhosis.",
  }),
  L({
    from: "alcohol-related-liver-disease", step: "wernicke", to: "wernicke-encephalopathy-wernicke-korsakoff-syndrome", kind: "association", verb: "shares a cause with",
    plain: "Heavy drinking can also leave the brain short of a vitamin called thiamine.",
    via: "This link is not the liver injury itself: poor diet, reduced absorption and storage of thiamine with heavy drinking starve neurons that depend on thiamine for glucose metabolism.",
    caveat: "Wernicke encephalopathy can occur without liver disease; the shared cause is the drinking.",
  }),
  L({
    from: "alcohol-related-liver-disease", step: "alcohol", to: "acute-pancreatitis", kind: "risk", verb: "also injures the pancreas, raising the risk of",
    plain: "Alcohol can damage the pancreas as well as the liver.",
    via: "Alcohol and its metabolites sensitise acinar cells to premature enzyme activation; most heavy drinkers never develop pancreatitis, so other factors also matter.",
  }),
  L({
    from: "alcohol-related-liver-disease", step: "alcohol", to: "alcohol-withdrawal-and-opioid-withdrawal", kind: "association", verb: "if stopped suddenly, can lead to",
    plain: "If someone who drinks heavily stops suddenly, for example on admission, their brain can become overexcited.",
    via: "Chronic alcohol exposure down-regulates GABA-A and up-regulates NMDA signalling; sudden withdrawal leaves excitation unopposed.",
  }),

  // MASLD
  L({
    from: "masld", step: "cirrhosis", to: "chronic-liver-disease", kind: "complication", verb: "progresses to",
    plain: "In some people, fat in the liver leads to inflammation and then scarring.",
    via: "Lipotoxic injury drives inflammation (MASH) and stellate cell activation; fibrosis stage is what best predicts liver outcomes.",
  }),
  L({
    from: "masld", step: "cirrhosis", to: "hepatocellular-carcinoma", kind: "risk", verb: "raises the risk of",
    plain: "A fatty, scarred liver has a higher chance of developing cancer.",
    via: "Cirrhosis raises the risk most, but hepatocellular carcinoma can arise in MASLD before cirrhosis.",
    caveat: "Cancer before cirrhosis is less common, and how best to screen for it is not settled.",
  }),
  L({
    from: "masld", step: "insulin", to: "diabetes-mellitus", kind: "association", verb: "shares insulin resistance with",
    plain: "The same problem that puts fat in the liver also makes type 2 diabetes more likely.",
    via: "Insulin resistance drives fat delivery to the liver and also strains glucose control; each condition makes the other more likely.",
  }),
  L({
    from: "masld", step: "extra", to: "acute-coronary-syndromes", kind: "association", verb: "is linked with",
    plain: "People with fatty liver disease more often have heart attacks.",
    via: "Insulin resistance, dyslipidaemia and inflammation are shared; cardiovascular disease is a leading cause of death in MASLD.",
    caveat: "Whether liver fat adds risk beyond the shared metabolic causes is debated.",
    uncertain: true,
  }),

  // Hepatitis
  L({
    from: "hepatitis", step: "fibrosis", to: "chronic-liver-disease", kind: "complication", verb: "if it persists, scars the liver into",
    plain: "If the inflammation goes on for years, the liver scars.",
    via: "Chronic immune attack and regeneration activate stellate cells and lay down fibrosis.",
  }),
  L({
    from: "hepatitis", step: "fibrosis", to: "hepatocellular-carcinoma", kind: "risk", verb: "raises the risk of",
    plain: "Long-term hepatitis B or C raises the chance of liver cancer.",
    via: "Cirrhosis raises the risk; hepatitis B can also cause cancer without cirrhosis because the virus integrates into host DNA.",
  }),
  L({
    from: "hepatitis", step: "fulminant", to: "liver-failure", kind: "complication", verb: "if massive, causes",
    plain: "Rarely, the attack is so severe that the liver stops working within days.",
    via: "Massive hepatocyte necrosis removes synthetic and clearing function faster than regeneration can replace it.",
  }),
  L({
    from: "hepatitis", step: "jaundice", to: "jaundice", kind: "causation", verb: "impairs bilirubin handling, causing",
    plain: "Injured liver cells cannot process bilirubin properly, so the skin and eyes turn yellow.",
    via: "Hepatocellular injury impairs uptake, conjugation and excretion; both conjugated and unconjugated bilirubin can rise.",
  }),

  // Hepatocellular carcinoma
  L({
    from: "hepatocellular-carcinoma", step: "decomp", to: "ascites", kind: "complication", verb: "tips a compensated liver into",
    plain: "A tumour can push a struggling liver over the edge, so fluid builds up.",
    via: "Tumour replaces functioning liver and may invade the portal vein, raising portal pressure and lowering synthetic reserve.",
  }),
  L({
    from: "hepatocellular-carcinoma", step: "tumour", to: "metastatic-cancer", kind: "complication", verb: "can spread as",
    plain: "The cancer can spread to other parts of the body.",
    via: "Vascular invasion lets tumour cells reach the lungs, bones and other organs.",
  }),

  // Liver failure
  L({
    from: "liver-failure", step: "encephalopathy", to: "confusion-acute-and-chronic", kind: "causation", verb: "presents as",
    plain: "Toxins the liver normally clears reach the brain and cause confusion.",
    via: "Ammonia and other toxins accumulate; in acute liver failure, astrocyte swelling can progress to cerebral oedema.",
  }),
  L({
    from: "liver-failure", step: "inr", to: "hypoglycaemia", kind: "complication", verb: "stops glucose release, causing",
    plain: "The liver normally releases sugar between meals. When it fails, blood sugar can fall.",
    via: "Loss of glycogen stores and gluconeogenesis, with reduced insulin clearance, lowers blood glucose.",
    watch: "Frequent glucose checks; hypoglycaemia can worsen confusion.",
  }),
  L({
    from: "liver-failure", step: "multiorgan", to: "acute-kidney-injury", kind: "complication", verb: "reduces kidney perfusion, leading to",
    plain: "The kidneys often fail too.",
    via: "Vasodilatation, hypovolaemia, sepsis and drug toxicity reduce filtration.",
  }),
  L({
    from: "liver-failure", step: "multiorgan", to: "sepsis", kind: "complication", verb: "weakens defences, leading to",
    plain: "The body's defences weaken, so serious infection is common.",
    via: "Reduced complement and Kupffer cell function impair bacterial clearance.",
  }),

  // Liver abscess
  L({
    from: "liver-abscess", step: "rupture", to: "sepsis", kind: "complication", verb: "seeds the blood, causing",
    plain: "Infection from the pus pocket can spread through the blood.",
    via: "Bacteria from the collection enter the circulation; the host response can become dysregulated.",
  }),
  L({
    from: "liver-abscess", step: "rupture", to: "peritonitis", kind: "complication", verb: "ruptures into the abdomen, causing",
    plain: "Rarely, the pus pocket bursts into the belly.",
    via: "A large or superficial abscess can rupture through the capsule into the peritoneal cavity.",
  }),

  // Peptic ulcer disease
  L({
    from: "peptic-ulcer-disease", step: "bleed", to: "gi-bleeding", kind: "complication", verb: "erodes into an artery, causing",
    plain: "An ulcer can eat into a blood vessel and bleed.",
    via: "Acid and pepsin deepen the ulcer until it erodes a vessel in its base, such as the gastroduodenal artery behind the duodenum.",
  }),
  L({
    from: "peptic-ulcer-disease", step: "perforation", to: "gi-perforation", kind: "complication", verb: "erodes through the wall, causing",
    plain: "An ulcer can make a hole right through the stomach or duodenum.",
    via: "Full-thickness erosion of the anterior wall releases acid and gas into the peritoneal cavity.",
  }),
  L({
    from: "peptic-ulcer-disease", step: "outlet", to: "electrolyte-abnormalities", kind: "complication", verb: "causes repeated vomiting and",
    plain: "When the stomach exit narrows, repeated vomiting washes out salts from the body.",
    via: "Scarring at the pylorus obstructs emptying. Vomiting gastric acid loses hydrogen and chloride, and the kidney's response loses potassium: hypochloraemic hypokalaemic metabolic alkalosis.",
  }),
  L({
    from: "peptic-ulcer-disease", step: "gastritis", to: "gastric-cancer", kind: "risk", verb: "chronic H. pylori gastritis raises the risk of",
    plain: "Long-standing H. pylori infection slowly changes the stomach lining and raises cancer risk.",
    via: "Chronic gastritis can progress to atrophy and intestinal metaplasia, the soil in which most gastric adenocarcinomas arise.",
    caveat: "Duodenal ulcer disease is linked with a lower, not higher, gastric cancer risk; the pattern of gastritis matters.",
  }),
  L({
    from: "peptic-ulcer-disease", step: "gastritis", to: "lymphoma", kind: "risk", verb: "drives lymphoid tissue that can become",
    plain: "Rarely, the immune cells H. pylori attracts to the stomach turn into a lymphoma.",
    via: "H. pylori stimulates mucosa-associated lymphoid tissue; persistent antigen drive can lead to a MALT lymphoma, which may regress when the infection is treated.",
  }),

  // GI perforation
  L({
    from: "gi-perforation", step: "peritonitis", to: "peritonitis", kind: "causation", verb: "contaminates the peritoneum, causing",
    plain: "Gut contents spill into the abdomen and inflame its lining.",
    via: "Acid, bile or faeces irritate the peritoneum chemically first; bacteria follow.",
  }),
  L({
    from: "gi-perforation", step: "sepsis", to: "sepsis", kind: "complication", verb: "leads to",
    plain: "Spilled bacteria can cause a life-threatening body-wide response.",
    via: "Bacterial peritonitis with fluid shift and toxin absorption drives a dysregulated host response.",
  }),

  // Peritonitis
  L({
    from: "peritonitis", step: "thirdspace", to: "hypovolaemia-volume-depletion", kind: "causation", verb: "moves fluid into the abdomen, causing",
    plain: "Fluid leaves the blood and pools in the inflamed abdomen.",
    via: "Inflamed peritoneum leaks protein-rich fluid; a large surface area means litres can shift.",
  }),
  L({
    from: "peritonitis", step: "sepsis", to: "sepsis", kind: "complication", verb: "leads to",
    plain: "The infection can spread through the body.",
    via: "Bacteria and endotoxin absorbed across the peritoneum drive a systemic dysregulated response.",
  }),
  L({
    from: "peritonitis", step: "ileus", to: "intestinal-obstruction", kind: "complication", verb: "paralyses the bowel, causing",
    plain: "The irritated gut stops moving.",
    via: "Peritoneal inflammation and sympathetic reflexes inhibit motility: a functional (paralytic) obstruction.",
  }),
  L({
    from: "peritonitis", step: "thirdspace", to: "acute-kidney-injury", kind: "complication", verb: "lowers kidney perfusion, leading to",
    plain: "With less blood volume, the kidneys filter less.",
    via: "Hypovolaemia and septic vasodilatation reduce renal perfusion and filtration.",
  }),

  // GI bleeding (upper)
  L({
    from: "gi-bleeding", step: "shock", to: "shock", kind: "complication", verb: "leads to",
    plain: "Losing a lot of blood quickly means the organs do not get enough.",
    via: "Falling circulating volume reduces venous return and cardiac output once compensation is exhausted.",
  }),
  L({
    from: "gi-bleeding", step: "loss", to: "anaemia", kind: "causation", verb: "removes red cells, causing",
    plain: "Blood lost from the gut means fewer red cells.",
    via: "Whole blood is lost; haemoglobin falls once fluid moves in to restore volume, so the drop lags behind the bleed.",
  }),
  L({
    from: "gi-bleeding", step: "shock", to: "acute-kidney-injury", kind: "complication", verb: "underperfuses the kidneys, leading to",
    plain: "The kidneys get too little blood and filter less.",
    via: "Hypovolaemia lowers glomerular filtration; prolonged ischaemia can injure tubules.",
  }),

  // Mallory-Weiss tear
  L({
    from: "mallory-weiss-tear", step: "tear", to: "gi-bleeding", kind: "causation", verb: "bleeds, causing",
    plain: "The tear in the lining bleeds into the gut.",
    via: "A longitudinal mucosal tear at the gastro-oesophageal junction exposes submucosal vessels.",
    caveat: "Most bleeds stop on their own.",
  }),
  L({
    from: "mallory-weiss-tear", step: "boerhaave", to: "gi-perforation", kind: "complication", verb: "if the force is greater, tears through as",
    plain: "The same violent retching can occasionally split the whole oesophageal wall.",
    via: "A larger pressure surge tears all layers (Boerhaave): a perforation, not a mucosal tear, with mediastinal contamination.",
  }),

  // GORD
  L({
    from: "gord", step: "cancer", to: "oesophageal-cancer", kind: "risk", verb: "raises the risk of",
    plain: "Years of acid damage can change the gullet's lining, and a few people go on to develop cancer.",
    via: "Chronic reflux drives Barrett metaplasia; dysplasia in that columnar lining can progress to adenocarcinoma.",
    caveat: "Most people with reflux, and most with Barrett oesophagus, never develop cancer.",
  }),

  // Hiatus hernia
  L({
    from: "hiatus-hernia", step: "barrier", to: "gord", kind: "causation", verb: "weakens the anti-reflux barrier, causing",
    plain: "When the top of the stomach slides up, the valve that stops acid coming back weakens.",
    via: "The lower oesophageal sphincter loses the support of the crural diaphragm, and an acid pocket sits above it.",
  }),

  // Oesophageal and gastric cancer
  L({
    from: "oesophageal-cancer", step: "aspiration", to: "pneumonia", kind: "complication", verb: "lets food reach the lungs, leading to",
    plain: "Food that cannot pass the blockage can come back up and go into the lungs.",
    via: "Regurgitated food and secretions above the stricture are aspirated, seeding infection in dependent lung segments.",
  }),
  L({
    from: "oesophageal-cancer", step: "weight", to: "malnutrition", kind: "complication", verb: "limits intake, causing",
    plain: "Swallowing becomes so hard that people cannot eat enough.",
    via: "Progressive luminal narrowing plus cancer-related catabolism reduce intake and increase losses.",
  }),
  L({
    from: "oesophageal-cancer", step: "spread", to: "metastatic-cancer", kind: "complication", verb: "spreads as",
    plain: "The cancer can spread to lymph nodes and organs.",
    via: "A rich submucosal lymphatic network lets tumour spread early to nodes, then liver and lungs.",
  }),
  L({
    from: "gastric-cancer", step: "bleed", to: "anaemia", kind: "causation", verb: "slow hidden bleeding causes",
    plain: "The tumour bleeds a little at a time, so iron runs low.",
    via: "Chronic occult blood loss depletes iron stores before haemoglobin falls.",
  }),
  L({
    from: "gastric-cancer", step: "vomit", to: "electrolyte-abnormalities", kind: "complication", verb: "causes repeated vomiting and",
    plain: "A blocked stomach exit causes vomiting that washes out salts.",
    via: "Gastric outlet obstruction: loss of acid and chloride, then renal potassium loss.",
  }),
  L({
    from: "gastric-cancer", step: "spread", to: "metastatic-cancer", kind: "complication", verb: "spreads as",
    plain: "The cancer can spread to nodes, liver and the lining of the abdomen.",
    via: "Lymphatic, haematogenous and transcoelomic spread.",
  }),

  // Colorectal cancer
  L({
    from: "colorectal-cancer", step: "ida", to: "anaemia", kind: "causation", verb: "causes",
    plain: "Slow bleeding from the tumour uses up iron.",
    via: "Occult blood loss, particularly from right-sided tumours, causes iron-deficiency anaemia, sometimes with no bowel symptoms.",
  }),
  L({
    from: "colorectal-cancer", step: "obstruction", to: "intestinal-obstruction", kind: "complication", verb: "narrows the lumen, causing",
    plain: "A growing tumour can block the bowel.",
    via: "Annular tumours, more often left-sided where the lumen is narrower and stool is formed, obstruct the colon.",
  }),
  L({
    from: "colorectal-cancer", step: "mets", to: "metastatic-cancer", kind: "complication", verb: "spreads as",
    plain: "The cancer can spread, most often to the liver.",
    via: "Venous drainage through the portal system makes the liver the commonest site of spread.",
  }),

  // Pancreatic cancer
  L({
    from: "pancreatic-cancer", step: "jaundice", to: "jaundice", kind: "causation", verb: "blocks the bile duct, causing",
    plain: "A tumour in the head of the pancreas squeezes the bile duct, so bilirubin backs up.",
    via: "Compression of the intrapancreatic common bile duct causes obstructive jaundice, often painless.",
  }),
  L({
    from: "pancreatic-cancer", step: "exocrine", to: "malabsorption", kind: "complication", verb: "blocks enzyme flow, causing",
    plain: "Digestive juice cannot get out, so fat is not absorbed.",
    via: "Pancreatic duct obstruction reduces lipase delivery: steatorrhoea and weight loss.",
  }),
  L({
    from: "pancreatic-cancer", step: "diabetes", to: "diabetes-mellitus", kind: "association", verb: "can show first as",
    plain: "New diabetes in an older adult is sometimes an early sign of pancreatic cancer.",
    via: "Tumour-derived factors may impair insulin action and secretion; long-standing diabetes is also a risk factor, so the direction differs between cases.",
    caveat: "Which comes first, and why, is still being studied.",
    uncertain: true,
  }),
  L({
    from: "pancreatic-cancer", step: "tumour", to: "deep-vein-thrombosis", kind: "risk", verb: "makes blood clot more easily, raising the risk of",
    plain: "This cancer makes blood clot more easily, so clots in the legs are more likely.",
    via: "Tumour tissue factor and mucins activate coagulation; pancreatic cancer carries one of the highest thrombosis risks among cancers.",
  }),
  L({
    from: "pancreatic-cancer", step: "duodenum", to: "intestinal-obstruction", kind: "complication", verb: "compresses the duodenum, causing",
    plain: "The tumour can squeeze the first part of the small bowel shut.",
    via: "Local invasion obstructs the duodenum: vomiting and failure to tolerate food.",
  }),

  // Inflammatory bowel disease
  L({
    from: "ibd", step: "severe", to: "toxic-megacolon", kind: "complication", verb: "spreads through the wall, causing",
    plain: "Severe colitis can paralyse the colon so it swells dangerously.",
    via: "Transmural inflammation damages the muscle layer and myenteric plexus; the colon stops contracting and dilates.",
  }),
  L({
    from: "ibd", step: "cancer", to: "colorectal-cancer", kind: "risk", verb: "years of colitis raise the risk of",
    plain: "Many years of colon inflammation raise the chance of bowel cancer.",
    via: "Chronic inflammation drives dysplasia without a classic polyp stage; extent and duration of colitis matter, hence colonoscopic surveillance.",
  }),
  L({
    from: "ibd", step: "fistula", to: "perianal-abscess-fistula", kind: "complication", verb: "tracks through the wall, causing",
    plain: "Crohn inflammation can burrow through the bowel wall to the skin near the anus.",
    via: "Transmural Crohn inflammation forms tracks from the anal canal to perianal skin, often complex and recurrent.",
  }),
  L({
    from: "ibd", step: "fistula", to: "intestinal-obstruction", kind: "complication", verb: "narrows the bowel, causing",
    plain: "Scarring from Crohn disease can narrow the bowel until it blocks.",
    via: "Repeated transmural inflammation and fibrosis form strictures, most often in the terminal ileum.",
  }),
  L({
    from: "ibd", step: "crohn", to: "vitamin-b12-and-or-folate-deficiency", kind: "complication", verb: "damages the terminal ileum, causing",
    plain: "If Crohn disease affects the end of the small bowel, vitamin B12 is not absorbed.",
    via: "The terminal ileum is the only site of B12-intrinsic factor absorption; inflammation or resection removes it.",
  }),
  L({
    from: "ibd", step: "systemic", to: "erythema-nodosum", kind: "association", verb: "can appear with",
    plain: "Tender red lumps on the shins can come and go with gut flares.",
    via: "Shared immune activity; erythema nodosum tends to track bowel activity.",
  }),
  L({
    from: "ibd", step: "systemic", to: "seronegative-spondyloarthropathies", kind: "association", verb: "is linked with",
    plain: "Some people with IBD also get inflamed joints or spine.",
    via: "Shared genetic susceptibility (including HLA-B27 for axial disease) and gut-joint immune trafficking.",
    caveat: "Peripheral arthritis often follows bowel activity; spinal disease usually does not.",
  }),
  L({
    from: "ibd", step: "immune", to: "deep-vein-thrombosis", kind: "risk", verb: "makes blood clot more easily, raising the risk of",
    plain: "Inflammation makes blood clot more easily, especially during flares or in hospital.",
    via: "Inflammation activates coagulation and platelets; immobility and dehydration in a flare add to it.",
  }),
  L({
    from: "ibd", step: "bloody", to: "anaemia", kind: "causation", verb: "causes",
    plain: "Bleeding and inflammation both lower haemoglobin.",
    via: "Iron loss from bleeding plus anaemia of inflammation, sometimes with B12 or folate deficiency.",
  }),

  // Coeliac disease
  L({
    from: "coeliac-disease", step: "atrophy", to: "malabsorption", kind: "causation", verb: "leaves less surface, causing",
    plain: "The flattened gut lining has less surface to absorb food.",
    via: "Villous atrophy and crypt hyperplasia reduce absorptive surface and brush-border enzymes, mostly in the proximal small bowel.",
  }),
  L({
    from: "coeliac-disease", step: "deficiency", to: "anaemia", kind: "complication", verb: "causes",
    plain: "Iron and folate are absorbed high in the gut, exactly where coeliac damage is worst, so anaemia is common.",
    via: "Iron and folate are absorbed in the duodenum and jejunum, the segments most affected.",
  }),
  L({
    from: "coeliac-disease", step: "bone", to: "osteoporosis-and-fragility-fractures", kind: "risk", verb: "raises the risk of",
    plain: "Poor calcium and vitamin D absorption weakens bone.",
    via: "Calcium and vitamin D malabsorption, secondary hyperparathyroidism and inflammation reduce bone mineral density.",
  }),
  L({
    from: "coeliac-disease", step: "tcells", to: "lymphoma", kind: "risk", verb: "persistent T-cell activation raises the risk of",
    plain: "Rarely, the constantly activated immune cells in the gut turn into a lymphoma.",
    via: "Chronic intraepithelial lymphocyte activation can give rise to enteropathy-associated T-cell lymphoma.",
    caveat: "Rare. Strict gluten avoidance is thought to lower the risk.",
    uncertain: true,
  }),
  L({
    from: "coeliac-disease", step: "gluten", to: "diabetes-mellitus", kind: "association", verb: "shares genes with",
    plain: "Coeliac disease is more common in people with type 1 diabetes.",
    via: "Both are autoimmune and share HLA-DQ2 and DQ8 susceptibility; neither causes the other.",
  }),

  // Infective colitis and diarrhoea
  L({
    from: "infectious-colitis", step: "megacolon", to: "toxic-megacolon", kind: "complication", verb: "causes",
    plain: "Severe C. difficile infection can paralyse the colon so it swells.",
    via: "Toxin-mediated injury extends through the wall, the colon stops contracting and dilates.",
  }),
  L({
    from: "infectious-colitis", step: "dehydration", to: "acute-kidney-injury", kind: "complication", verb: "dries the circulation, leading to",
    plain: "Losing a lot of fluid in diarrhoea means the kidneys get less blood.",
    via: "Volume depletion lowers renal perfusion and filtration.",
  }),
  L({
    from: "infectious-diarrhoea", step: "dehydration", to: "hypovolaemia-volume-depletion", kind: "causation", verb: "causes",
    plain: "Fluid pours out in the stool faster than it is replaced.",
    via: "Secretion exceeding absorption loses isotonic fluid rich in sodium, potassium and bicarbonate.",
  }),
  L({
    from: "infectious-diarrhoea", step: "dehydration", to: "electrolyte-abnormalities", kind: "complication", verb: "causes",
    plain: "Salts are lost with the water.",
    via: "Stool losses of potassium and bicarbonate cause hypokalaemia and a normal anion gap metabolic acidosis.",
  }),
  L({
    from: "infectious-diarrhoea", step: "hus", to: "acute-kidney-injury", kind: "complication", verb: "damages kidney vessels, causing",
    plain: "A toxin from some E. coli strains can damage small blood vessels in the kidneys.",
    via: "Shiga toxin injures glomerular endothelium; microthrombi, haemolysis and low platelets follow (haemolytic uraemic syndrome).",
    caveat: "Mainly after Shiga toxin-producing E. coli, most often in children.",
  }),
  L({
    from: "infectious-diarrhoea", step: "post", to: "ibs", kind: "risk", verb: "can leave behind",
    plain: "After a bad gut infection, some people's bowel stays sensitive for months.",
    via: "Post-infectious changes in gut-brain signalling, mucosal immune cells and the microbiome produce visceral hypersensitivity.",
  }),

  // Obstruction, ischaemia, volvulus, hernias, megacolon
  L({
    from: "intestinal-obstruction", step: "dehydration", to: "hypovolaemia-volume-depletion", kind: "causation", verb: "pools fluid in the gut, causing",
    plain: "Fluid collects in the blocked bowel and is vomited, so the blood volume falls.",
    via: "Fluid is secreted into the distended lumen and not reabsorbed; vomiting adds to the loss.",
  }),
  L({
    from: "intestinal-obstruction", step: "strangulation", to: "intestinal-ischaemia", kind: "complication", verb: "cuts off blood supply, causing",
    plain: "Pressure in the swollen bowel, or a twist, can cut off its blood supply.",
    via: "Rising intraluminal pressure first obstructs venous outflow, then arterial inflow.",
  }),
  L({
    from: "intestinal-obstruction", step: "strangulation", to: "gi-perforation", kind: "complication", verb: "if the wall dies, leads to",
    plain: "If the bowel wall dies, it can split open.",
    via: "Full-thickness ischaemic necrosis perforates.",
  }),
  L({
    from: "intestinal-ischaemia", step: "infarction", to: "peritonitis", kind: "complication", verb: "leads to",
    plain: "Dead bowel leaks into the abdomen.",
    via: "Infarcted bowel loses its barrier and perforates.",
  }),
  L({
    from: "intestinal-ischaemia", step: "sepsis", to: "sepsis", kind: "complication", verb: "lets bacteria cross, causing",
    plain: "When the gut lining dies, gut germs get into the blood.",
    via: "Mucosal barrier failure allows bacterial translocation into the circulation.",
  }),
  L({
    from: "volvulus", step: "closedloop", to: "intestinal-obstruction", kind: "causation", verb: "is a form of",
    plain: "A twisted loop blocks the bowel at both ends.",
    via: "The twist closes the loop at both ends: a closed-loop obstruction that distends fast.",
  }),
  L({
    from: "volvulus", step: "ischaemia", to: "intestinal-ischaemia", kind: "complication", verb: "twists the vessels, causing",
    plain: "The twist also kinks the blood vessels.",
    via: "Rotation around the mesentery occludes mesenteric veins, then arteries.",
  }),
  L({
    from: "hernias", step: "obstruction", to: "intestinal-obstruction", kind: "causation", verb: "traps bowel, causing",
    plain: "Bowel trapped in a hernia can block.",
    via: "Bowel incarcerated at a narrow neck cannot pass contents.",
  }),
  L({
    from: "hernias", step: "strangulation", to: "intestinal-ischaemia", kind: "complication", verb: "cuts off blood, causing",
    plain: "If the trapped bowel's blood supply is squeezed, it can die.",
    via: "The neck compresses venous outflow, then arterial inflow.",
  }),
  L({
    from: "toxic-megacolon", step: "perforation", to: "gi-perforation", kind: "complication", verb: "leads to",
    plain: "A thin, swollen colon can burst.",
    via: "Wall tension rises with diameter (Laplace), and an inflamed thin wall perforates.",
  }),
  L({
    from: "toxic-megacolon", step: "toxicity", to: "sepsis", kind: "complication", verb: "is often driven by",
    plain: "The body reacts to the toxic colon with a widespread inflammatory response.",
    via: "Toxin and bacterial products absorbed across the damaged wall drive systemic toxicity.",
  }),

  // Diverticular disease, appendicitis
  L({
    from: "diverticular-disease", step: "bleed", to: "bleeding-per-rectum", kind: "causation", verb: "ruptures a vessel, causing",
    plain: "A blood vessel stretched over a pouch can burst and bleed.",
    via: "The vasa recta drape over the dome of the diverticulum; asymmetric thinning ruptures the vessel into the lumen, usually without inflammation.",
  }),
  L({
    from: "diverticular-disease", step: "perforation", to: "peritonitis", kind: "complication", verb: "perforates, causing",
    plain: "An inflamed pouch can burst into the abdomen.",
    via: "Diverticulitis can perforate, giving purulent or faecal peritonitis.",
  }),
  L({
    from: "diverticular-disease", step: "fistula", to: "urinary-tract-infection", kind: "complication", verb: "connects bowel to bladder, causing",
    plain: "Inflammation can make a channel from the bowel into the bladder, so bowel germs enter the urine.",
    via: "A colovesical fistula lets faecal flora into the bladder: recurrent infection, pneumaturia and faecaluria.",
  }),
  L({
    from: "appendicitis", step: "perforation", to: "peritonitis", kind: "complication", verb: "perforates, causing",
    plain: "An inflamed appendix can burst and spread infection in the abdomen.",
    via: "Ischaemic necrosis of the appendix wall perforates and releases infected contents.",
  }),

  // Constipation, haemorrhoids, fissure, prolapse
  L({
    from: "constipation", step: "impaction", to: "urinary-retention-obstructive-uropathy", kind: "complication", verb: "presses on the bladder outlet, causing",
    plain: "A rectum packed with stool can press on the bladder outlet.",
    via: "A loaded rectum compresses the bladder neck and urethra and may disturb shared pelvic nerve reflexes.",
  }),
  L({
    from: "constipation", step: "systemic", to: "delirium", kind: "complication", verb: "can tip a frail person into",
    plain: "In older or frail people, severe constipation can bring on confusion.",
    via: "Pain, urinary retention and physiological stress are recognised precipitants of delirium.",
  }),
  L({
    from: "constipation", step: "hard", to: "anal-fissure", kind: "risk", verb: "stretches the anal lining, raising the risk of",
    plain: "Passing a hard stool can tear the skin of the anus.",
    via: "Hard stool stretches the anoderm beyond its limit, usually at the posterior midline.",
  }),
  L({
    from: "constipation", step: "hard", to: "haemorrhoids", kind: "risk", verb: "raises straining pressure, raising the risk of",
    plain: "Straining pushes blood into the anal cushions so they swell.",
    via: "Repeated straining engorges the anal cushions and stretches their supporting tissue.",
  }),
  L({
    from: "haemorrhoids", step: "anaemia", to: "anaemia", kind: "complication", verb: "if bleeding continues, causes",
    plain: "Rarely, repeated bleeding uses up iron.",
    via: "Chronic blood loss depletes iron stores.",
    caveat: "Anaemia should not be blamed on haemorrhoids until other causes, including colorectal cancer, have been considered.",
  }),
  L({
    from: "rectal-prolapse", step: "incontinence", to: "faecal-incontinence", kind: "causation", verb: "stretches the sphincter, causing",
    plain: "The prolapse stretches the muscle ring that keeps the bowel closed.",
    via: "Repeated prolapse stretches the internal anal sphincter and can damage pudendal nerves.",
  }),

  // Malabsorption
  L({
    from: "malabsorption", step: "fatsoluble", to: "vitamin-d-deficiency", kind: "complication", verb: "leaves too little vitamin D:",
    plain: "Vitamin D dissolves in fat, so if fat is not absorbed, neither is vitamin D.",
    via: "Fat-soluble vitamins need micelles and intact mucosa; failure of either lowers vitamin D absorption.",
  }),
  L({
    from: "malabsorption", step: "bone", to: "osteomalacia", kind: "complication", verb: "under-mineralises bone, causing",
    plain: "Without enough vitamin D and calcium, new bone stays soft.",
    via: "Low vitamin D and calcium impair mineralisation of osteoid.",
  }),
  L({
    from: "malabsorption", step: "haematinic", to: "anaemia", kind: "complication", verb: "causes",
    plain: "Iron, folate or B12 are not absorbed, so red cell production falls.",
    via: "Loss of the absorbing segment for each haematinic: duodenum for iron, jejunum for folate, terminal ileum for B12.",
  }),

  // IBS
  L({
    from: "ibs", step: "brain-gut", to: "depression", kind: "association", verb: "is often accompanied by",
    plain: "Low mood and anxiety are common in IBS, and each can make the other worse.",
    via: "Shared gut-brain pathways; the direction runs both ways and differs between people.",
    uncertain: true,
  }),

  // Perianal abscess
  L({
    from: "perianal-abscess-fistula", step: "sepsis", to: "sepsis", kind: "complication", verb: "if not drained, can lead to",
    plain: "If the pus is not let out, infection can spread.",
    via: "Undrained pus spreads through tissue planes; immunosuppression and diabetes raise the risk.",
  }),
];
