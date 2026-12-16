import type { TopicPage } from "../types";

/**
 * Jaundice (presentation). Teaching draft, not clinically reviewed.
 * NICE NG12 recommendation 1.2.4 was read on 2026-12-15.
 */
export const jaundice: TopicPage = {
  slug: "jaundice",
  vignette: {
    text:
      "A 67-year-old man's wife noticed his eyes have turned yellow. He has been itching for 2 weeks, his urine is dark and his stools are pale. He has lost 6 kg in 3 months without trying. He has no abdominal pain and no fever.",
    question: "Where along the bilirubin pathway is the problem, and what does that make you worry about?",
    reveal:
      "Bile cannot drain (post-hepatic, obstructive jaundice). Painless jaundice with weight loss in an older adult raises concern for cancer of the head of the pancreas. In primary care, NICE recommends a suspected cancer pathway referral for anyone aged 40 or over with jaundice.",
  },
  summary: {
    beginner:
      "Jaundice is yellowing of the eyes and skin from a yellow pigment called bilirubin. It builds up when too much is made, when the liver cannot process it, or when the bile drain is blocked.",
    student:
      "Jaundice is visible yellowing from raised serum bilirubin. Sort it by where the pathway fails: pre-hepatic (excess production, unconjugated), hepatic (uptake, conjugation or excretion fails, often mixed) or post-hepatic (biliary obstruction, conjugated). Urine, stool colour, liver test pattern and duct size on ultrasound locate the failure.",
    advanced:
      "The categories overlap. Hepatocellular disease impairs excretion as well as conjugation, so conjugated bilirubin rises too, and long obstruction injures hepatocytes. The aminotransferase-to-ALP pattern is a probability shift, not a rule.",
  },
  normal: {
    beginner:
      "Old red blood cells are broken down every day. The yellow pigment from them is processed by the liver, sent out in bile into the gut, and gives stools their brown colour.",
    student:
      "Macrophages break haem down to unconjugated bilirubin, which is fat-soluble, travels bound to albumin and is not filtered into urine. Hepatocytes take it up and conjugate it with glucuronic acid (UGT1A1), making it water-soluble, then secrete it into bile. Gut bacteria convert it to urobilinogen; most becomes stercobilin in stool and a little is reabsorbed and excreted in urine.",
    advanced:
      "Canalicular secretion of conjugated bilirubin is the rate-limiting step, which is why hepatocellular injury often raises conjugated bilirubin. Gilbert syndrome reduces UGT1A1 activity and gives a mild unconjugated rise with fasting or illness.",
  },
  keyPoints: [
    "Ask where the pathway fails: before, inside or after the liver.",
    "Dark urine means conjugated bilirubin. Pale stools mean bile is not reaching the gut.",
    "Ultrasound first: dilated ducts mean obstruction.",
    "Fever, jaundice and right upper quadrant pain together suggest cholangitis: treat urgently.",
    "Aged 40 or over with jaundice: suspected cancer pathway referral in primary care.",
  ],
  mechanism: [
    {
      id: "prehepatic",
      kind: "trigger",
      label: "Before the liver: too much haem broken down",
      why: {
        beginner: "If red cells break down faster than usual, more pigment is made than the liver can handle.",
        student: "Haemolysis or ineffective red cell production raises bilirubin production beyond the liver's conjugating capacity.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "hepatic",
      kind: "trigger",
      label: "In the liver: uptake, conjugation or excretion fails",
      why: {
        beginner: "A damaged liver cannot process and pass on the pigment properly.",
        student: "Hepatitis (viral, alcoholic, autoimmune, drug-induced), cirrhosis or an inherited conjugation defect such as Gilbert syndrome.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "posthepatic",
      kind: "trigger",
      label: "After the liver: bile cannot drain",
      why: {
        beginner: "Something blocks the tube that carries bile to the gut.",
        student: "A common bile duct stone, a stricture, or a tumour of the pancreatic head, bile duct or ampulla obstructs biliary outflow.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "backup",
      kind: "process",
      label: "Bile backs up behind the block",
      from: [{ id: "posthepatic", verb: "raises pressure upstream", type: "causes" }],
      why: {
        beginner: "Bile keeps being made but cannot get out, so it builds up in the liver and its ducts.",
        student: "The liver keeps secreting bile against the obstruction. Pressure rises in the ducts and bile constituents return to the blood.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "nobile",
      kind: "process",
      label: "Less bile reaches the gut",
      from: [{ id: "posthepatic", verb: "stops flow to the duodenum", type: "causes" }],
      why: {
        beginner: "Without bile in the gut, its pigment and its fat-digesting salts are missing.",
        student: "Bilirubin and bile salts no longer reach the duodenum, so stool loses its pigment and fat (with fat-soluble vitamins) is poorly absorbed.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "unconjugated",
      kind: "lab",
      label: "Unconjugated bilirubin rises; no bilirubin in urine",
      from: [
        { id: "prehepatic", verb: "overwhelms conjugation", type: "causes" },
        { id: "hepatic", verb: "slows conjugation", type: "causes" },
      ],
      why: {
        beginner: "The unprocessed form of the pigment builds up. It cannot pass into urine, so the urine stays a normal colour.",
        student: "Unconjugated bilirubin is albumin-bound and fat-soluble, so it is not filtered: urine dipstick bilirubin is negative.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "conjugated",
      kind: "lab",
      label: "Conjugated bilirubin rises",
      from: [
        { id: "hepatic", verb: "fails to excrete", type: "causes" },
        { id: "backup", verb: "spills into blood", type: "causes" },
      ],
      predict: "If the bile duct is blocked, which form of bilirubin will spill back into the blood?",
      why: {
        beginner: "The processed pigment cannot get out into the gut, so it leaks back into the blood.",
        student: "Conjugation still happens, but conjugated bilirubin regurgitates from hepatocytes and canaliculi into the blood.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "yellow",
      kind: "sign",
      label: "Yellow sclera and skin",
      from: [
        { id: "unconjugated", verb: "deposits in tissues", type: "causes" },
        { id: "conjugated", verb: "deposits in tissues", type: "causes" },
      ],
      why: "Bilirubin binds elastin-rich tissue such as the sclera, which is usually where it is first seen.",
      claims: ["GI-JAU-005"],
    },
    {
      id: "dark-urine",
      kind: "symptom",
      label: "Dark urine",
      from: [{ id: "conjugated", verb: "is filtered by the kidney", type: "causes" }],
      why: {
        beginner: "The processed pigment dissolves in water, so the kidneys pass it into the urine and darken it.",
        student: "Conjugated bilirubin is water-soluble and loosely protein-bound, so it is filtered: urine darkens and dipstick bilirubin is positive.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "pale-stool",
      kind: "symptom",
      label: "Pale stools",
      from: [{ id: "nobile", verb: "leaves stool unpigmented", type: "causes" }],
      why: "Without bilirubin in the gut, little stercobilin forms, so stools lose their brown colour.",
      claims: ["GI-JAU-005"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itching",
      from: [{ id: "backup", verb: "retains bile constituents", type: "causes" }],
      uncertain: true,
      why: "Cholestasis is often itchy. The responsible substances are still debated (bile acids alone do not explain it), so this arrow is dashed.",
      claims: ["GI-JAU-005"],
    },
    {
      id: "ducts",
      kind: "lab",
      label: "Dilated bile ducts and raised ALP and GGT",
      from: [{ id: "backup", verb: "stretches the ducts", type: "reveals" }],
      why: {
        beginner: "Pressure behind the blockage stretches the ducts, which an ultrasound scan can see.",
        student: "Back-pressure dilates the ducts upstream of the block, and biliary epithelium makes more alkaline phosphatase and gamma-glutamyl transferase.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "transaminases",
      kind: "lab",
      label: "ALT and AST high out of proportion",
      from: [{ id: "hepatic", verb: "releases from injured hepatocytes", type: "reveals" }],
      why: "Injured hepatocytes release alanine and aspartate aminotransferases. A hepatocellular pattern points to a problem inside the liver.",
      claims: ["GI-JAU-005"],
    },
    {
      id: "inr",
      kind: "complication",
      label: "Prolonged INR",
      from: [
        { id: "nobile", verb: "reduces vitamin K absorption", type: "causes" },
        { id: "hepatic", verb: "reduces clotting factor synthesis", type: "causes" },
      ],
      predict: "Two different reasons can prolong the INR in jaundice. Which one would vitamin K fix?",
      why: {
        beginner: "Clotting is slowed either because vitamin K is not absorbed without bile, or because the liver cannot make clotting proteins.",
        student:
          "Bile salts are needed to absorb fat-soluble vitamin K. In obstruction, the INR corrects with intravenous vitamin K. In liver failure, synthesis itself fails, so it does not.",
      },
      claims: ["GI-JAU-005"],
    },
    {
      id: "cholangitis",
      kind: "complication",
      label: "Cholangitis: infection behind the block",
      from: [{ id: "ducts", verb: "stagnant bile can become infected", type: "risk" }],
      why: "Static bile behind an obstruction can become infected and bacteria can enter the blood. Fever, rigors, jaundice and right upper quadrant pain need urgent treatment and drainage.",
      claims: ["GI-JAU-005"],
    },
  ],
  mindMap: [
    { label: "Before the liver", items: ["Haemolysis", "Ineffective erythropoiesis", "Unconjugated rise", "Normal urine colour"] },
    { label: "In the liver", items: ["Hepatitis: viral, alcohol, autoimmune, drugs", "Cirrhosis", "Gilbert syndrome", "ALT and AST high"] },
    { label: "After the liver", items: ["Common bile duct stone", "Pancreatic head cancer", "Cholangiocarcinoma", "Stricture", "Dilated ducts, high ALP"] },
    { label: "Tests", items: ["Liver tests with bilirubin fractions", "INR, albumin", "Urine dipstick", "Ultrasound first", "Then liver screen or CT, MRCP"] },
    { label: "Red flags", items: ["Fever and rigors", "Confusion", "INR not correcting", "Painless jaundice and weight loss"] },
    { label: "Management", items: ["Treat sepsis and drain bile", "Vitamin K if obstructive", "Stop liver-toxic drugs", "Suspected cancer pathway if 40 or over"] },
  ],
  presentation: {
    symptoms: [
      { text: "Yellow eyes or skin noticed by the person or others", node: "yellow" },
      { text: "Dark urine", node: "dark-urine" },
      { text: "Pale stools", presents: ["stool-colour-change"], node: "pale-stool" },
      { text: "Itching", node: "itch" },
      { text: "Clues: weight loss, alcohol, travel, new medicines, fasting with illness, fever and pain", presents: ["weight-loss", "abdominal-pain"], node: "posthepatic" },
    ],
    signs: [
      { text: "Scleral icterus", node: "yellow" },
      { text: "Palpable gallbladder in painless jaundice", presents: ["abdominal-mass"], node: "posthepatic", detail: { student: "Courvoisier's law: a palpable gallbladder with painless jaundice is unlikely to be from stones. Textbook check pending." } },
      { text: "Signs of chronic liver disease or encephalopathy", node: "hepatic" },
      { text: "Fever with right upper quadrant tenderness", presents: ["abdominal-pain"], node: "cholangitis" },
    ],
    labs: [
      { text: "Bilirubin: unconjugated or conjugated", node: "conjugated" },
      { text: "Pattern: ALP and GGT high (cholestatic) or ALT and AST high (hepatocellular)", node: "ducts" },
      { text: "Urine dipstick bilirubin positive only when conjugated bilirubin is raised", node: "dark-urine" },
      { text: "Prolonged INR", node: "inr" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Liver tests with bilirubin fractions, ALP, GGT, ALT, albumin and INR",
        shows: {
          beginner: "Blood tests that show which form of the pigment is high and whether the liver or the bile ducts are under strain.",
          student: "Split bilirubin and look at the pattern: cholestatic (ALP and GGT) or hepatocellular (ALT and AST). Albumin and INR reflect synthetic function.",
        },
        node: "conjugated",
        claims: ["GI-JAU-005"],
      },
      {
        test: "Full blood count, reticulocytes, LDH, haptoglobin and blood film if unconjugated",
        shows: "Looks for haemolysis when the rise is unconjugated.",
        node: "unconjugated",
        claims: ["GI-JAU-005"],
      },
      { test: "Urine dipstick", shows: "Bilirubin in urine means a conjugated rise.", node: "dark-urine", claims: ["GI-JAU-005"] },
    ],
    confirmatory: [
      {
        test: "Abdominal ultrasound",
        shows: { student: "The first imaging test. Dilated ducts mean obstruction; it may show stones, a mass or features of liver disease." },
        node: "ducts",
        claims: ["GI-JAU-005"],
      },
      {
        test: "Non-invasive liver screen if the ducts are not dilated",
        shows: "Viral hepatitis serology, autoantibodies and immunoglobulins, ferritin and transferrin saturation, and others guided by the history.",
        node: "hepatic",
        claims: ["GI-JAU-005"],
      },
    ],
    definitive: [
      { test: "CT (pancreas protocol) if a tumour is suspected", shows: "Characterises and stages a mass.", claims: ["GI-JAU-005"] },
      { test: "MRCP or endoscopic ultrasound", shows: "Shows the level and cause of a duct obstruction without, or before, intervention.", claims: ["GI-JAU-005"] },
      { test: "ERCP when the duct needs to be drained or sampled", shows: "Both diagnostic and therapeutic: removes stones, places stents, takes brushings.", claims: ["GI-JAU-005"] },
    ],
  },
  management: {
    immediate: [
      { action: "Look for cholangitis and sepsis: fever, rigors, right upper quadrant pain, hypotension", claims: ["GI-JAU-005"] },
      { action: "Look for acute liver failure: encephalopathy and a prolonged INR. Seek urgent specialist advice", claims: ["GI-JAU-005"] },
      { action: "Stop medicines that may be harming the liver", claims: ["GI-JAU-005"] },
    ],
    firstLine: [
      { action: "Primary care: refer anyone aged 40 or over with jaundice on a suspected cancer pathway for pancreatic cancer", claims: ["GI-JAU-001"] },
      { action: "Intravenous vitamin K for a prolonged INR in obstructive jaundice", claims: ["GI-JAU-005"] },
      { action: "Treat the cause found: haemolysis, hepatitis, stones, malignancy", claims: ["GI-JAU-005"] },
    ],
    definitive: [
      { action: "Common bile duct stones: ERCP clearance, then cholecystectomy", claims: ["GI-JAU-005"] },
      { action: "Malignant obstruction: specialist multidisciplinary team for resection or stenting", claims: ["GI-JAU-005"] },
      { action: "Gilbert syndrome: explanation and reassurance; no treatment needed", claims: ["GI-JAU-005"] },
    ],
    escalation: [
      { action: "Cholangitis: intravenous antibiotics, fluids and urgent biliary drainage", claims: ["GI-JAU-005"] },
      { action: "Encephalopathy or INR not correcting with vitamin K: discuss with a liver unit", claims: ["GI-JAU-005"] },
    ],
  },
  reasoning: [
    { answer: "Haem becomes unconjugated bilirubin, the liver conjugates it, and bile carries it to the gut where it colours stool." },
    { answer: "Too much is made, the liver cannot process it, or bile cannot drain." },
    { answer: "Bilirubin deposits in sclera and skin. Conjugated bilirubin darkens urine; when none reaches the gut, stools go pale." },
    { answer: "Raised bilirubin with a pattern: unconjugated with normal liver tests, hepatocellular, or cholestatic with dilated ducts on ultrasound." },
    { answer: "Painless obstruction from cancer, a stone in the bile duct, drug-induced cholestasis, hepatitis and Gilbert syndrome can all be considered." },
    { answer: "Dilated ducts change the route from liver screen to duct imaging. Fever and pain point to cholangitis. Weight loss at 40 or over points to cancer." },
    { answer: "Ultrasound first in hospital; in primary care, a suspected cancer pathway referral for anyone aged 40 or over with jaundice." },
    { answer: "Liver biopsy before imaging skips the cheapest discriminating test. ERCP is for drainage, not first diagnosis. Repeating liver tests and waiting delays a possible cancer." },
  ],
  twist: {
    change: "Same patient, but ultrasound shows bile ducts of normal calibre and his ALT is 1800 U/L.",
    consequence:
      "This is not an obstruction. The problem is inside the liver, so the next step is a liver screen and a medicines review, not ERCP.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a blocked common bile duct causes both dark urine and pale stools.",
      prompt: "Follow the bilirubin.",
      keyPoints: [
        "The liver still conjugates bilirubin",
        "Conjugated bilirubin cannot reach the gut, so it backs up into the blood",
        "Conjugated bilirubin is water-soluble, so it is filtered into urine",
        "Less bilirubin in the gut means less stercobilin",
        "So stools lose their brown colour",
      ],
      model:
        "Hepatocytes still conjugate bilirubin, but it cannot drain into the duodenum, so it regurgitates into the blood. Because conjugated bilirubin is water-soluble, the kidneys filter it and the urine darkens. With no bilirubin reaching the gut, bacteria make little stercobilin, so stools turn pale.",
      rule: "Dark urine needs conjugated bilirubin. Pale stools need a block between liver and gut.",
    },
    q2: {
      kind: "recognition",
      stem:
        "A 21-year-old student noticed yellow eyes after 2 days of not eating during a flu-like illness. Bilirubin 48 micromol/L, almost all unconjugated. ALT, ALP, full blood count, reticulocytes and haptoglobin are normal. Urine dipstick shows no bilirubin.",
      prompt: "What is the most likely diagnosis?",
      keyPoints: ["Gilbert syndrome", "Isolated unconjugated rise, worse with fasting or illness", "No haemolysis and normal liver enzymes"],
      model: "Gilbert syndrome: reduced UGT1A1 activity gives a mild unconjugated rise when fasting or unwell, with no haemolysis and normal liver enzymes.",
      answerLabel: "Gilbert syndrome",
      rule: "Mild unconjugated rise, no haemolysis, normal enzymes, worse with fasting: Gilbert syndrome.",
    },
    q3: {
      kind: "investigation",
      stem:
        "A 50-year-old woman in the medical admissions unit has jaundice. Bilirubin 110 micromol/L, mostly conjugated. ALP is four times the upper limit of normal; ALT is mildly raised.",
      lead: "Which imaging test should be done first?",
      options: [
        { text: "Abdominal ultrasound", why: "Correct. It shows whether the ducts are dilated, which divides obstructive from non-obstructive causes." },
        { text: "ERCP", why: "ERCP is invasive and is used to drain or sample once obstruction is shown.", errorType: "sequencing" },
        { text: "MRCP", why: "Useful after ultrasound to define the level and cause, not as the first test.", errorType: "sequencing" },
        { text: "Liver biopsy", why: "Biopsy comes after obstruction is excluded and non-invasive tests are done.", errorType: "sequencing" },
        { text: "Plain abdominal X-ray", why: "Most gallstones are not visible and it does not show duct size.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A cholestatic pattern with conjugated bilirubin raises the question of obstruction. Ultrasound answers it quickly and safely.",
      rule: "Jaundice imaging starts with ultrasound: are the ducts dilated?",
    },
    q4: {
      kind: "management",
      stem:
        "A 67-year-old man sees his GP with jaundice he noticed a week ago. He has lost weight and has no pain or fever. He is otherwise well.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer on a suspected cancer pathway for pancreatic cancer", why: "Correct. NICE recommends this for anyone aged 40 and over with jaundice." },
        { text: "Repeat liver tests in 4 weeks", why: "Waiting delays a possible cancer diagnosis; age 40 or over with jaundice meets the referral criterion.", errorType: "threshold" },
        { text: "Hepatitis serology and review the results before deciding", why: "Serology may be useful, but it should not delay the referral.", errorType: "sequencing" },
        { text: "Reassure: likely Gilbert syndrome", why: "Gilbert syndrome gives a mild unconjugated rise and does not explain weight loss.", errorType: "discrimination" },
        { text: "Routine ultrasound with results in 6 weeks", why: "Routine timing is too slow when cancer is suspected.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "In primary care, jaundice at 40 or over is itself the referral trigger. Painless jaundice and weight loss make the concern greater.",
      rule: "Jaundice at 40 or over in primary care: suspected cancer pathway referral.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A jaundiced patient has an INR of 2.1 and is not taking an anticoagulant.",
      lead: "Which finding best suggests the prolonged INR comes from biliary obstruction rather than liver failure?",
      options: [
        { text: "The INR corrects within a day of intravenous vitamin K", why: "Correct. Obstruction stops vitamin K absorption; replacing it restores clotting factor synthesis." },
        { text: "Albumin is low", why: "Low albumin points more to reduced synthesis, malnutrition or chronic illness than to obstruction.", errorType: "discrimination" },
        { text: "He is confused and has a flapping tremor", why: "Encephalopathy suggests liver failure.", errorType: "discrimination" },
        { text: "ALT is 2000 U/L", why: "A very high ALT suggests hepatocellular injury.", errorType: "discrimination" },
        { text: "Bilirubin is 150 micromol/L", why: "The bilirubin level does not show which mechanism prolongs the INR.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "If the liver can still make clotting factors, giving vitamin K fixes the INR. If it cannot, the INR stays prolonged.",
      rule: "INR corrects with vitamin K: absorption problem. INR does not correct: synthesis problem.",
    },
  },
  advanced: [
    {
      title: "Patterns are probabilities",
      body:
        "A cholestatic or hepatocellular pattern shifts probability but does not decide the cause. Early bile duct obstruction can produce a very high ALT for a short time, and drugs can cause either pattern. Read the pattern together with duct size and the history.",
      claims: ["GI-JAU-005"],
    },
    {
      title: "Suspected cancer pathway wording",
      body:
        "NICE NG12 recommendation 1.2.4 (2015) says to refer people aged 40 and over with jaundice using a suspected cancer pathway referral for pancreatic cancer. NG12 was last updated on 15 April 2026; it applies in England.",
      claims: ["GI-JAU-001"],
    },
  ],
  sources: [
    {
      id: "nice-ng12",
      title: "Suspected cancer: recognition and referral (NG12)",
      issuer: "National Institute for Health and Care Excellence (NICE)",
      url: "https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer",
      version: "Published 23 June 2015, last updated 15 April 2026",
      checked: "2026-12-15",
      status: "read",
      note: "Section 1.2, upper gastrointestinal tract cancers, read.",
    },
    {
      id: "physiology-text",
      title: "Physiology and hepatology textbook (edition to be chosen by the editor)",
      issuer: "To be confirmed",
      url: "",
      status: "textbook-verification-pending",
      note: "Bilirubin metabolism, test patterns, imaging order and management steps are standard teaching, not yet checked against a named source.",
    },
  ],
  claims: [
    { id: "GI-JAU-001", text: "Refer people aged 40 and over with jaundice on a suspected cancer pathway for pancreatic cancer.", source: "nice-ng12", locator: "Recommendation 1.2.4", review: "unreviewed" },
    { id: "GI-JAU-005", text: "Bilirubin metabolism, pre-, intra- and post-hepatic mechanisms, liver test patterns, vitamin K and INR, ultrasound first, cholangitis management, Gilbert syndrome.", source: "physiology-text", review: "unreviewed" },
  ],
};
