import type { Enquiry, LevelOverlay } from "../../types";

/** Beginner and Advanced wording for jaundice, keyed by the Student wording. Teaching draft, unreviewed. */
export const levels: LevelOverlay = {
  // Mechanism
  "Before the liver: too much haem broken down": { beginner: "Too many red blood cells are broken down" },
  "In the liver: uptake, conjugation or excretion fails": { beginner: "The liver cannot process the yellow pigment" },
  "After the liver: bile cannot drain": { beginner: "Bile cannot drain out of the liver" },
  "Bile backs up behind the block": { beginner: "Bile builds up behind the blockage" },
  "Less bile reaches the gut": { beginner: "Less bile gets into the gut" },
  "Unconjugated bilirubin rises; no bilirubin in urine": { beginner: "An unprocessed pigment builds up; urine stays normal" },
  "Conjugated bilirubin rises": { beginner: "A processed pigment builds up in the blood" },
  "Yellow sclera and skin": { beginner: "Yellow eyes and skin" },
  "Dark urine": { beginner: "Dark urine" },
  "Pale stools": { beginner: "Pale poo" },
  Itching: { beginner: "Itchy skin" },
  "Dilated bile ducts and raised ALP and GGT": { beginner: "Swollen bile ducts and certain liver tests rise" },
  "ALT and AST high out of proportion": { beginner: "Liver cell damage tests are high" },
  "Prolonged INR": { beginner: "Blood takes longer to clot" },
  "Cholangitis: infection behind the block": { beginner: "Infection in the blocked bile ducts" },
  "Haemolysis or ineffective red cell production raises bilirubin production beyond the liver's conjugating capacity.": {
    advanced:
      "Isolated haemolysis rarely pushes total bilirubin far above about 70 to 85 micromol/L when the liver is normal, because conjugating capacity is large. Higher values suggest a coexisting liver problem or Gilbert syndrome. Expect raised reticulocytes and LDH and a low haptoglobin.",
  },
  "Hepatitis (viral, alcoholic, autoimmune, drug-induced), cirrhosis or an inherited conjugation defect such as Gilbert syndrome.": {
    advanced:
      "Excretion of conjugated bilirubin across the canalicular membrane (via MRP2) is the rate-limiting step, so hepatocellular injury usually raises conjugated bilirubin as well. Gilbert syndrome, by contrast, reduces UGT1A1 activity and raises unconjugated bilirubin only, especially with fasting or illness.",
  },
  "A common bile duct stone, a stricture, or a tumour of the pancreatic head, bile duct or ampulla obstructs biliary outflow.": {
    advanced:
      "Stones tend to cause fluctuating, painful obstruction; malignant strictures cause progressive, painless obstruction. Intrahepatic cholestasis (drugs, primary biliary cholangitis, sepsis) produces the same blood picture without dilated ducts.",
  },
  "The liver keeps secreting bile against the obstruction. Pressure rises in the ducts and bile constituents return to the blood.": {
    advanced:
      "Rising biliary pressure opens tight junctions and reverses transport at the canalicular membrane, so bile acids and conjugated bilirubin enter the sinusoidal blood. Prolonged obstruction leads to secondary biliary fibrosis.",
  },
  "Bilirubin and bile salts no longer reach the duodenum, so stool loses its pigment and fat (with fat-soluble vitamins) is poorly absorbed.": {
    advanced:
      "Loss of bile salts below the critical micellar concentration impairs fat and vitamin A, D, E and K absorption. Urinary urobilinogen falls because none is formed in the gut, a once-used marker of complete obstruction.",
  },
  "Unconjugated bilirubin is albumin-bound and fat-soluble, so it is not filtered: urine dipstick bilirubin is negative.": {
    advanced:
      "Free unconjugated bilirubin can cross the blood-brain barrier, which is why very high levels in newborns risk kernicterus, while adults with Gilbert syndrome come to no harm at their modest levels.",
  },
  "Conjugation still happens, but conjugated bilirubin regurgitates from hepatocytes and canaliculi into the blood.": {
    advanced:
      "With prolonged cholestasis, some conjugated bilirubin binds covalently to albumin (delta bilirubin), which has the half-life of albumin. This is why jaundice can fade slowly after an obstruction is relieved.",
  },
  "Bilirubin binds elastin-rich tissue such as the sclera, which is usually where it is first seen.": {
    beginner: "The yellow pigment sticks to the whites of the eyes first, then the skin.",
    advanced: "Scleral icterus usually becomes visible above about 40 to 50 micromol/L. Carotenaemia yellows the skin but spares the sclera, a useful discriminator.",
  },
  "Conjugated bilirubin is water-soluble and loosely protein-bound, so it is filtered: urine darkens and dipstick bilirubin is positive.": {
    advanced: "Bilirubinuria can appear before visible jaundice. It is absent in pure unconjugated hyperbilirubinaemia, which is why the old name for haemolytic jaundice was 'acholuric'.",
  },
  "Without bilirubin in the gut, little stercobilin forms, so stools lose their brown colour.": {
    beginner: "The brown colour of poo comes from bile. With no bile, poo goes pale.",
    advanced: "Pale stools point to obstruction or severe cholestasis. In infants, pale stools with prolonged jaundice are a red flag for biliary atresia.",
  },
  "Cholestasis is often itchy. The responsible substances are still debated (bile acids alone do not explain it), so this arrow is dashed.": {
    beginner: "Blocked bile makes skin itchy. Scientists are still working out exactly why.",
    advanced:
      "Serum bile acid levels correlate poorly with itch. Autotaxin and its product lysophosphatidic acid, endogenous opioids and other mediators have been proposed. Treatments with different targets (bile acid binders, rifampicin, opioid antagonists, ileal bile acid transporter inhibitors) each help some patients.",
  },
  "Back-pressure dilates the ducts upstream of the block, and biliary epithelium makes more alkaline phosphatase and gamma-glutamyl transferase.": {
    advanced:
      "ALP also comes from bone and placenta; a raised GGT confirms a hepatobiliary source. Duct dilatation can lag behind the obstruction by a day or more, and a scarred cirrhotic liver may not dilate.",
  },
  "Injured hepatocytes release alanine and aspartate aminotransferases. A hepatocellular pattern points to a problem inside the liver.": {
    beginner: "Damaged liver cells leak enzymes into the blood.",
    advanced:
      "An AST-to-ALT ratio above about 2 suggests alcohol-related liver disease. Very high transaminases (in the thousands) suggest viral, ischaemic or drug-induced injury, or an acutely impacted stone.",
  },
  "Bile salts are needed to absorb fat-soluble vitamin K. In obstruction, the INR corrects with intravenous vitamin K. In liver failure, synthesis itself fails, so it does not.": {
    advanced:
      "The response of the INR to parenteral vitamin K is a bedside test of synthetic function. A prolonged INR with encephalopathy in someone without prior liver disease defines acute liver failure and needs urgent liver unit discussion.",
  },
  "Static bile behind an obstruction can become infected and bacteria can enter the blood. Fever, rigors, jaundice and right upper quadrant pain need urgent treatment and drainage.": {
    beginner: "Trapped bile can get infected, which is dangerous. It needs antibiotics and the blockage cleared quickly.",
    advanced:
      "Charcot's triad (fever, jaundice, right upper quadrant pain) has high specificity but modest sensitivity; adding hypotension and confusion gives Reynolds' pentad. High biliary pressure drives bacteria into the blood, which is why drainage, not antibiotics alone, controls the source.",
  },

  // Mind map
  Haemolysis: { beginner: "Red cells breaking down" },
  "Ineffective erythropoiesis": { beginner: "Faulty red cell production" },
  "Unconjugated rise": { beginner: "Unprocessed pigment rises" },
  "Normal urine colour": { beginner: "Urine looks normal" },
  "Hepatitis: viral, alcohol, autoimmune, drugs": { beginner: "Inflamed liver from viruses, alcohol or medicines" },
  Cirrhosis: { beginner: "Scarred liver" },
  "Gilbert syndrome": { beginner: "A harmless inherited condition", advanced: "Gilbert syndrome (UGT1A1 promoter variant)" },
  "ALT and AST high": { beginner: "Liver cell tests high" },
  "Common bile duct stone": { beginner: "A gallstone in the bile duct" },
  "Pancreatic head cancer": { beginner: "Cancer of the pancreas" },
  Cholangiocarcinoma: { beginner: "Bile duct cancer" },
  Stricture: { beginner: "A narrowed bile duct" },
  "Dilated ducts, high ALP": { beginner: "Swollen ducts on the scan" },
  "Liver tests with bilirubin fractions": { beginner: "Liver blood tests" },
  "INR, albumin": { beginner: "Clotting and protein tests", advanced: "INR and albumin: synthetic function" },
  "Urine dipstick": { beginner: "Urine test strip" },
  "Ultrasound first": { beginner: "Ultrasound scan first" },
  "Then liver screen or CT, MRCP": { beginner: "Then more blood tests or scans", advanced: "Then non-invasive liver screen, or CT, MRCP or EUS for the level of obstruction" },
  "Fever and rigors": { beginner: "Fever and shaking" },
  Confusion: { beginner: "Confusion" },
  "INR not correcting": { beginner: "Clotting does not improve with vitamin K" },
  "Painless jaundice and weight loss": { beginner: "Painless yellowing with weight loss" },
  "Treat sepsis and drain bile": { beginner: "Treat infection and clear the blockage" },
  "Vitamin K if obstructive": { beginner: "Vitamin K if bile is blocked" },
  "Stop liver-toxic drugs": { beginner: "Stop medicines that harm the liver" },
  "Suspected cancer pathway if 40 or over": { beginner: "Urgent cancer referral if 40 or over" },

  // Key points
  "Ask where the pathway fails: before, inside or after the liver.": { beginner: "Ask where the problem is: before, inside or after the liver." },
  "Dark urine means conjugated bilirubin. Pale stools mean bile is not reaching the gut.": {
    beginner: "Dark urine and pale poo suggest the bile cannot drain.",
  },
  "Ultrasound first: dilated ducts mean obstruction.": { beginner: "An ultrasound scan shows whether the bile ducts are blocked." },
  "Fever, jaundice and right upper quadrant pain together suggest cholangitis: treat urgently.": {
    beginner: "Fever, yellowing and pain under the right ribs together are an emergency.",
  },
  "Aged 40 or over with jaundice: suspected cancer pathway referral in primary care.": { beginner: "Aged 40 or over with yellowing: urgent referral to check for cancer." },

  // Presentation
  "Yellow eyes or skin noticed by the person or others": { beginner: "Yellow eyes or skin" },
  "Clues: weight loss, alcohol, travel, new medicines, fasting with illness, fever and pain": {
    beginner: "Clues: weight loss, alcohol, travel, new medicines, illness, fever or pain",
    advanced:
      "Clues: weight loss and painless onset (malignancy), alcohol intake, travel and sexual or injecting risk (viral hepatitis), new drugs including over-the-counter and herbal remedies, fasting or intercurrent illness (Gilbert), biliary-type pain and fever (stones, cholangitis)",
  },
  "Scleral icterus": { beginner: "Yellow whites of the eyes" },
  "Palpable gallbladder in painless jaundice": { beginner: "A swollen gallbladder you can feel, without pain" },
  "Courvoisier's law: a palpable gallbladder with painless jaundice is unlikely to be from stones. Textbook check pending.": {
    beginner: "This suggests something other than gallstones, such as a tumour.",
    advanced:
      "Stones usually cause a chronically inflamed, fibrosed gallbladder that cannot distend, whereas a malignant distal obstruction distends a previously healthy gallbladder. It is a rule of thumb with exceptions, not a law.",
  },
  "Signs of chronic liver disease or encephalopathy": { beginner: "Signs of long-term liver disease or confusion" },
  "Fever with right upper quadrant tenderness": { beginner: "Fever with pain under the right ribs" },
  "Bilirubin: unconjugated or conjugated": { beginner: "Which kind of yellow pigment is raised" },
  "Pattern: ALP and GGT high (cholestatic) or ALT and AST high (hepatocellular)": {
    beginner: "Which liver tests are high tells you where the problem is",
    advanced: "Pattern: compare the fold-rise of ALT and ALP (the R ratio) to classify cholestatic, hepatocellular or mixed injury",
  },
  "Urine dipstick bilirubin positive only when conjugated bilirubin is raised": { beginner: "Urine test shows bilirubin only when bile is backing up" },

  // Investigations
  "Liver tests with bilirubin fractions, ALP, GGT, ALT, albumin and INR": { beginner: "Liver blood tests and a clotting test" },
  "Split bilirubin and look at the pattern: cholestatic (ALP and GGT) or hepatocellular (ALT and AST). Albumin and INR reflect synthetic function.": {
    advanced:
      "Albumin has a long half-life (about three weeks) and reflects chronic dysfunction; INR responds within a day or two and reflects acute synthetic failure. Neither is specific: sepsis and malnutrition lower albumin.",
  },
  "Full blood count, reticulocytes, LDH, haptoglobin and blood film if unconjugated": { beginner: "Blood tests for red cell breakdown" },
  "Looks for haemolysis when the rise is unconjugated.": {
    beginner: "Checks whether red cells are being destroyed.",
    advanced: "A normal haemolysis screen with mild unconjugated hyperbilirubinaemia and otherwise normal liver tests suggests Gilbert syndrome.",
  },
  "Bilirubin in urine means a conjugated rise.": { beginner: "Bilirubin in urine means bile is backing up into the blood." },
  "Abdominal ultrasound": { beginner: "Ultrasound scan of the tummy" },
  "The first imaging test. Dilated ducts mean obstruction; it may show stones, a mass or features of liver disease.": {
    beginner: "Shows whether the bile ducts are swollen.",
    advanced: "Sensitive for duct dilatation and gallbladder stones, less so for stones in the distal common bile duct, which bowel gas can hide.",
  },
  "Non-invasive liver screen if the ducts are not dilated": { beginner: "Blood tests for causes of liver disease" },
  "Viral hepatitis serology, autoantibodies and immunoglobulins, ferritin and transferrin saturation, and others guided by the history.": {
    beginner: "Looks for viruses, immune causes and iron overload.",
  },
  "CT (pancreas protocol) if a tumour is suspected": { beginner: "CT scan if a tumour is possible" },
  "Characterises and stages a mass.": { beginner: "Shows the tumour and whether it has spread." },
  "MRCP or endoscopic ultrasound": { beginner: "Detailed scans of the bile ducts" },
  "Shows the level and cause of a duct obstruction without, or before, intervention.": {
    beginner: "Shows where and why the bile ducts are blocked.",
    advanced: "MRCP is non-invasive; endoscopic ultrasound is more sensitive for small distal stones and allows tissue sampling of a pancreatic mass.",
  },
  "ERCP when the duct needs to be drained or sampled": { beginner: "A camera procedure to clear the bile duct" },
  "Both diagnostic and therapeutic: removes stones, places stents, takes brushings.": {
    beginner: "Removes stones or places a tube to let bile drain.",
    advanced: "Reserved for therapy because of its risks, including post-ERCP pancreatitis, bleeding and perforation.",
  },

  // Management
  "Look for cholangitis and sepsis: fever, rigors, right upper quadrant pain, hypotension": { beginner: "Look for infection: fever, shaking, pain, low blood pressure" },
  "Look for acute liver failure: encephalopathy and a prolonged INR. Seek urgent specialist advice": { beginner: "Look for liver failure: confusion and slow clotting. Get help urgently" },
  "Stop medicines that may be harming the liver": { beginner: "Stop medicines that may harm the liver" },
  "Primary care: refer anyone aged 40 or over with jaundice on a suspected cancer pathway for pancreatic cancer": {
    beginner: "GP: urgent cancer referral for anyone 40 or over with jaundice",
  },
  "Intravenous vitamin K for a prolonged INR in obstructive jaundice": { beginner: "Vitamin K through a drip if clotting is slow and bile is blocked" },
  "Treat the cause found: haemolysis, hepatitis, stones, malignancy": { beginner: "Treat whatever is causing it" },
  "Common bile duct stones: ERCP clearance, then cholecystectomy": { beginner: "Stones: clear them with a camera, then remove the gallbladder" },
  "Malignant obstruction: specialist multidisciplinary team for resection or stenting": { beginner: "Cancer: specialist team for surgery or a tube to drain bile" },
  "Gilbert syndrome: explanation and reassurance; no treatment needed": { beginner: "Gilbert syndrome: harmless, no treatment needed" },
  "Cholangitis: intravenous antibiotics, fluids and urgent biliary drainage": { beginner: "Bile duct infection: antibiotics, fluids and urgent drainage" },
  "Encephalopathy or INR not correcting with vitamin K: discuss with a liver unit": { beginner: "Confusion or clotting that will not correct: call a liver unit" },

  // Reasoning
  "Haem becomes unconjugated bilirubin, the liver conjugates it, and bile carries it to the gut where it colours stool.": {
    beginner: "Old red cells make a yellow pigment. The liver processes it and sends it into the gut in bile, where it turns poo brown.",
    advanced:
      "Haem oxygenase and biliverdin reductase produce unconjugated bilirubin; OATP transporters take it up, UGT1A1 conjugates it, MRP2 exports it into bile; bacteria convert it to urobilinogen with a small enterohepatic return.",
  },
  "Too much is made, the liver cannot process it, or bile cannot drain.": { beginner: "Too much pigment is made, the liver cannot process it, or bile cannot drain." },
  "Bilirubin deposits in sclera and skin. Conjugated bilirubin darkens urine; when none reaches the gut, stools go pale.": {
    beginner: "The pigment yellows the eyes and skin. Urine darkens and poo goes pale if bile cannot drain.",
  },
  "Raised bilirubin with a pattern: unconjugated with normal liver tests, hepatocellular, or cholestatic with dilated ducts on ultrasound.": {
    beginner: "Blood tests and a scan show which kind of jaundice it is.",
  },
  "Painless obstruction from cancer, a stone in the bile duct, drug-induced cholestasis, hepatitis and Gilbert syndrome can all be considered.": {
    beginner: "A tumour, a gallstone, a medicine, hepatitis or a harmless inherited condition can all cause it.",
  },
  "Dilated ducts change the route from liver screen to duct imaging. Fever and pain point to cholangitis. Weight loss at 40 or over points to cancer.": {
    beginner: "Swollen ducts mean a blockage. Fever and pain mean infection. Weight loss over 40 means checking for cancer.",
  },
  "Ultrasound first in hospital; in primary care, a suspected cancer pathway referral for anyone aged 40 or over with jaundice.": {
    beginner: "In hospital, an ultrasound first. A GP refers anyone 40 or over urgently.",
  },
  "Liver biopsy before imaging skips the cheapest discriminating test. ERCP is for drainage, not first diagnosis. Repeating liver tests and waiting delays a possible cancer.": {
    beginner: "Skipping the scan, or just waiting and repeating blood tests, can delay finding the cause.",
  },
};

export const enquiry: Enquiry = {
  opening: "Jaundice is a colour, not a diagnosis. Every colour change in skin, urine and stool is a clue about where a pigment has gone.",
  questions: [
    {
      question: "Why is urine dark in obstructive jaundice but normal in haemolysis, when both raise bilirubin?",
      status: "established",
      answer: {
        beginner: "There are two forms of the yellow pigment. Only the processed form dissolves in water and can pass into urine.",
        student:
          "Unconjugated bilirubin is fat-soluble and bound tightly to albumin, so the kidney cannot filter it. Conjugated bilirubin is water-soluble and loosely bound, so it is filtered and darkens the urine.",
        advanced:
          "This is a solubility and protein-binding question, not a quantity question: a small conjugated rise darkens urine, while a large unconjugated rise does not. Urinary urobilinogen adds a second clue: high in haemolysis, low in complete obstruction.",
      },
      discriminate: "Dipstick urine for bilirubin in people with known haemolysis and known obstruction at similar total bilirubin levels.",
    },
    {
      question: "Why does blocked bile make the skin itch?",
      status: "debated",
      answer: {
        beginner: "Scientists are not sure. Something in blocked bile irritates the nerves in the skin, but it is not simply the bile salts.",
        student:
          "Bile acids were long blamed, but their levels match itch poorly. Other candidates include lysophosphatidic acid (made by the enzyme autotaxin) and endogenous opioids.",
        advanced:
          "Autotaxin activity correlates with itch intensity in several cholestatic diseases, and falls with effective treatment, which makes it a leading candidate. Different drugs with different targets each help some patients, suggesting more than one pathway.",
      },
      discriminate: "Measure candidate substances alongside itch scores before and after a treatment that relieves itch.",
      limits: "Itch is subjective and fluctuates, which makes correlations noisy.",
    },
    {
      question: "Why does a palpable gallbladder with painless jaundice point away from stones?",
      status: "established",
      answer: {
        beginner: "A gallbladder that has had stones for years is usually scarred and cannot swell. A healthy gallbladder blocked by a tumour can swell up.",
        student:
          "Long-standing gallstone disease causes chronic inflammation and fibrosis, so the gallbladder cannot distend. A distal malignant obstruction backs bile up into a previously healthy gallbladder, which can enlarge enough to feel.",
        advanced:
          "This observation is usually credited to the Swiss surgeon Ludwig Courvoisier in 1890. It is a probability rule with known exceptions, such as a stone impacted in the common bile duct with a previously normal gallbladder.",
      },
    },
    {
      question: "Gilbert syndrome affects many people and raises bilirubin. Could it even be protective?",
      status: "debated",
      answer: {
        beginner: "Possibly. Bilirubin may help protect cells from damage, and some studies link Gilbert syndrome with fewer heart problems. This is not proven.",
        student:
          "Bilirubin is an antioxidant in the laboratory. Observational studies have linked mildly raised bilirubin with lower cardiovascular risk, but this does not prove cause.",
        advanced:
          "Genetic studies that use UGT1A1 variants to test whether higher bilirubin itself is protective have given mixed results. The association could reflect confounding by smoking, inflammation or liver health.",
      },
      discriminate: "Compare heart disease in people with and without the Gilbert gene variant, who differ in bilirubin by inheritance rather than by lifestyle.",
      limits: "Observational data cannot separate cause from confounding.",
    },
    {
      question: "Why are so many newborn babies jaundiced?",
      status: "established",
      answer: {
        beginner: "Newborns break down lots of red blood cells, and their livers are still learning to process the pigment.",
        student:
          "Neonates have a high red cell mass with a shorter red cell lifespan, so they make more bilirubin, while their UGT1A1 activity is still immature, so conjugation lags.",
        advanced:
          "Increased enterohepatic circulation adds to the load. Because unconjugated bilirubin can cross the immature blood-brain barrier, very high levels risk kernicterus, which is why neonatal thresholds and phototherapy exist.",
      },
    },
  ],
  discovery: {
    title: "Reading a pigment's journey",
    body:
      "The split of bilirubin into 'direct' and 'indirect' fractions came from a laboratory reaction long before the chemistry of conjugation was understood. Only later was the direct fraction shown to be bilirubin joined to glucuronic acid. What does this tell you about how a useful test can come before the explanation of what it measures?",
    status: "established",
  },
};
