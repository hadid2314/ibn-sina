import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Biliary atresia. Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked
 * against NICE or other UK guidance.
 */
export const biliaryAtresia: TopicPage = {
  slug: "biliary-atresia",
  vignette: {
    text:
      "A 5-week-old girl, born at term and breastfed, is brought by her father because she still looks yellow. She feeds well and is gaining weight. He mentions that her nappies have changed: the stools are now the colour of putty and the urine stains the nappy dark yellow. Her liver edge is firm and felt 3 cm below the ribs.",
    question: "Why do pale stools and dark urine make this jaundice different from the common jaundice of a breastfed baby?",
    reveal:
      "This pattern means bile is not reaching the gut. Bilirubin that the liver has already conjugated is backing up into the blood and spilling into the urine, while the stool loses its pigment. The cause to exclude urgently is obliteration of the bile ducts outside the liver. She needs a split bilirubin today and same-day discussion with a paediatric liver unit, because surgery to restore bile drainage works best when done early.",
  },
  summary: {
    beginner:
      "In biliary atresia the tubes that carry bile from a baby's liver to the gut become scarred and blocked in the first weeks of life. Bile is trapped in the liver and damages it. The baby stays yellow, passes pale stools and dark urine, but can look well at first. An early operation that joins the gut directly to the liver gives the best chance of draining the bile; many children later need a liver transplant.",
    student:
      "Biliary atresia is a progressive fibro-obliterative disease of the extrahepatic (and later intrahepatic) bile ducts presenting in the first weeks of life with prolonged jaundice (beyond 14 days in a term baby, 21 days in a preterm baby), pale stools and dark urine. The key test is a split bilirubin showing conjugated hyperbilirubinaemia. Work-up: liver function tests, clotting, abdominal ultrasound, sometimes a radioisotope hepatobiliary scan and liver biopsy; the diagnosis is confirmed by cholangiography at operation. Treatment is the Kasai hepatoportoenterostomy, with better results the earlier it is done (ideally before about 8 weeks of age), plus fat-soluble vitamins and nutritional support. It is the commonest reason for liver transplantation in children.",
    advanced:
      "The simple model of a single blocked pipe breaks down in two ways. First, the disease is a continuing inflammatory cholangiopathy: even after a technically successful Kasai procedure with bile flow restored, intrahepatic ducts may go on being destroyed and cirrhosis can still progress. Second, the cause is not one thing: a minority have a syndromic form with other anomalies (for example polysplenia and situs abnormalities), suggesting an embryonic origin, while most appear to acquire the lesion around birth. Viral, immune and toxic triggers have been proposed and none is proven.",
  },
  normal: {
    beginner:
      "The liver makes bile, which carries the yellow waste pigment bilirubin. Bile flows down small tubes into the gut, where it helps to digest fat and colours the stool brown.",
    student:
      "Hepatocytes conjugate bilirubin and excrete it into canaliculi; bile drains through intrahepatic ducts, the hepatic ducts and the common bile duct to the duodenum. Bile salts emulsify fat and are needed to absorb vitamins A, D, E and K. Gut bacteria convert bilirubin to stercobilin, which colours stool.",
    advanced:
      "Physiological neonatal jaundice is unconjugated: red cell turnover is high and hepatic conjugation is immature. Conjugated bilirubin is water soluble, so only conjugated hyperbilirubinaemia produces bilirubin in the urine. A conjugated fraction that is raised is never physiological.",
  },
  keyPoints: [
    "Jaundice beyond 14 days (term) or 21 days (preterm) needs a split bilirubin.",
    "Pale stools and dark urine in a jaundiced baby: conjugated jaundice until proven otherwise.",
    "The baby often looks well and thrives at first; do not be reassured.",
    "Conjugated hyperbilirubinaemia is never physiological and needs urgent specialist assessment.",
    "Early Kasai hepatoportoenterostomy gives the best chance of keeping the native liver.",
    "Give vitamin K and other fat-soluble vitamins; cholestatic babies can bleed.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Perinatal injury to the bile ducts, cause unknown",
      uncertain: true,
      why: {
        beginner: "Something around the time of birth damages the bile tubes. Nobody yet knows exactly what.",
        student: "Proposed triggers include viral infection, immune dysregulation and toxins; a minority have a syndromic, embryonic form with other anomalies. None is proven.",
      },
      claims: ["PAED-BA-010"],
    },
    {
      id: "obliteration",
      kind: "process",
      label: "Inflammation and fibrosis obliterate the extrahepatic ducts",
      from: [{ id: "insult", verb: "sets off", type: "causes" }],
      why: {
        beginner: "The tubes outside the liver become inflamed, scar and close.",
        student: "A progressive sclerosing cholangiopathy replaces the duct lumen with fibrous cord, most often up to the porta hepatis; intrahepatic ducts are affected later.",
      },
      claims: ["PAED-BA-010"],
    },
    {
      id: "cholestasis",
      kind: "process",
      label: "Bile cannot reach the gut (obstructive cholestasis)",
      from: [{ id: "obliteration", verb: "blocks flow, so", type: "causes" }],
      predict: "The liver is still conjugating bilirubin normally but has nowhere to send it. Which fraction rises in the blood, and what happens to the stool and urine?",
      why: {
        beginner: "The liver keeps making bile but it has no way out, so it backs up.",
        student: "Conjugated bilirubin and bile salts regurgitate into blood; none reaches the duodenum.",
      },
      claims: ["PAED-BA-010"],
    },
    {
      id: "conjugated",
      kind: "lab",
      label: "Conjugated hyperbilirubinaemia",
      from: [{ id: "cholestasis", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A blood test shows that the yellow pigment is the kind the liver has already processed.",
        student: "A split bilirubin shows a raised conjugated fraction; gamma-glutamyl transferase is usually raised and transaminases mildly so.",
      },
      claims: ["PAED-BA-010"],
    },
    {
      id: "jaundice",
      kind: "symptom",
      label: "Prolonged jaundice with pale stools and dark urine",
      from: [{ id: "cholestasis", verb: "is seen as", type: "causes" }],
      why: {
        beginner: "Pigment stays in the body and leaves in the urine instead of the stool, so the baby is yellow, the urine dark and the stool pale.",
        student: "Water-soluble conjugated bilirubin is filtered into urine; without bilirubin in the gut no stercobilin forms, so stools are pale or chalky. A newborn's urine should be colourless.",
      },
      claims: ["PAED-BA-010"],
    },
    {
      id: "malabsorption",
      kind: "process",
      label: "Fat and fat-soluble vitamin malabsorption",
      from: [{ id: "cholestasis", verb: "removes gut bile salts, causing", type: "causes" }],
      why: {
        beginner: "Without bile in the gut, fat and the vitamins dissolved in fat are poorly absorbed.",
        student: "No micelle formation: steatorrhoea and deficiency of vitamins A, D, E and K.",
      },
      claims: ["PAED-BA-010"],
    },
    {
      id: "bleeding",
      kind: "complication",
      label: "Vitamin K deficiency bleeding and faltering growth",
      from: [{ id: "malabsorption", verb: "leads to", type: "risk" }],
      why: {
        beginner: "Low vitamin K stops blood clotting properly, and poor fat absorption slows weight gain.",
        student: "Prolonged prothrombin time that corrects with parenteral vitamin K; intracranial haemorrhage is the feared presentation. Growth falters after an initially normal start.",
      },
      claims: ["PAED-BA-010"],
    },
    {
      id: "cirrhosis",
      kind: "complication",
      label: "Biliary cirrhosis and portal hypertension",
      from: [{ id: "cholestasis", verb: "if not relieved progresses to", type: "risk" }],
      why: {
        beginner: "Trapped bile scars the liver. A scarred liver is firm, the spleen enlarges and fluid can collect in the abdomen.",
        student: "Retained bile acids injure hepatocytes and drive fibrosis within weeks to months: hepatomegaly, then splenomegaly, ascites, varices and liver failure without treatment.",
      },
      claims: ["PAED-BA-010"],
    },
  ],
  mindMap: [
    { label: "Recognition", items: ["Jaundice beyond 14 days (term)", "Jaundice beyond 21 days (preterm)", "Pale or chalky stools", "Dark urine", "Baby often looks well"] },
    { label: "Other causes of conjugated jaundice", items: ["Neonatal hepatitis", "Alpha-1 antitrypsin deficiency", "Choledochal cyst", "Alagille syndrome", "Galactosaemia", "Congenital infection", "Parenteral nutrition", "Sepsis and urinary tract infection"] },
    { label: "Tests", items: ["Split bilirubin", "Liver function tests and clotting", "Abdominal ultrasound", "Radioisotope hepatobiliary scan", "Liver biopsy", "Operative cholangiogram"] },
    { label: "Treatment", items: ["Kasai hepatoportoenterostomy", "Fat-soluble vitamins", "Medium-chain triglyceride feeds", "Ursodeoxycholic acid", "Liver transplant"] },
    { label: "Complications", items: ["Ascending cholangitis", "Cirrhosis", "Portal hypertension and varices", "Vitamin K deficiency bleeding", "Faltering growth"] },
  ],
  presentation: {
    symptoms: [
      { text: "Jaundice persisting beyond 2 weeks in a term baby (3 weeks if preterm)", node: "jaundice", presents: ["jaundice"], claims: ["PAED-BA-010"] },
      { text: "Pale, putty-coloured or chalky stools", node: "jaundice", presents: ["stool-colour-change"], claims: ["PAED-BA-010"] },
      { text: "Dark urine that stains the nappy", node: "jaundice" },
      { text: "Initially feeds and grows well; later slow weight gain", node: "bleeding", presents: ["faltering-growth-failure-to-thrive-presentation"] },
      { text: "Bleeding from the umbilicus, gut or into the brain", node: "bleeding", presents: ["bruising"] },
    ],
    signs: [
      { text: "Jaundice of skin and sclerae", node: "jaundice", presents: ["jaundice"] },
      { text: "Firm hepatomegaly; splenomegaly later", node: "cirrhosis", presents: ["organomegaly"] },
      { text: "Ascites and distended abdominal veins in late disease", node: "cirrhosis", presents: ["abdominal-distension"] },
    ],
    labs: [
      { text: "Raised conjugated bilirubin on a split bilirubin", node: "conjugated", claims: ["PAED-BA-010"] },
      { text: "Raised gamma-glutamyl transferase and alkaline phosphatase, mildly raised transaminases", node: "conjugated" },
      { text: "Prolonged prothrombin time that corrects with vitamin K", node: "bleeding" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Split (total and conjugated) bilirubin in any baby with prolonged jaundice",
        shows: {
          beginner: "Tells whether the yellow pigment is the harmless unprocessed kind or the processed kind that points to a blocked bile flow.",
          student: "A raised conjugated fraction is never physiological and prompts urgent referral to a paediatric liver unit.",
        },
        node: "conjugated",
        claims: ["PAED-BA-001", "PAED-BA-020"],
      },
      { test: "Look at the stool and urine yourself; stool colour chart", shows: "Persistently pale stools and yellow urine support cholestasis. Parents' descriptions can mislead.", node: "jaundice", claims: ["PAED-BA-001", "PAED-BA-020"] },
      { test: "Liver function tests, clotting, full blood count, glucose", shows: "Cholestatic picture; a prolonged prothrombin time needs vitamin K at once.", node: "bleeding", claims: ["PAED-BA-020"] },
    ],
    confirmatory: [
      { test: "Fasting abdominal ultrasound", shows: "An absent, small or irregular gallbladder and a fibrous remnant at the porta hepatis (triangular cord sign) support the diagnosis; it also shows a choledochal cyst. A normal scan does not exclude atresia.", node: "obliteration", claims: ["PAED-BA-020"] },
      { test: "Screen for other causes: alpha-1 antitrypsin, infection screen, urine culture, metabolic tests including galactosaemia", shows: "Other treatable or important causes of neonatal cholestasis.", node: "conjugated", claims: ["PAED-BA-020"] },
      { test: "Radioisotope hepatobiliary scan and liver biopsy (specialist centre)", shows: "No isotope passing into the bowel; biopsy shows bile duct proliferation, bile plugs and portal fibrosis.", node: "cholestasis", claims: ["PAED-BA-020"] },
    ],
    definitive: [
      { test: "Cholangiography at operation", shows: "Failure to outline a patent biliary tree confirms atresia, and the surgeon proceeds to the Kasai procedure.", node: "obliteration", claims: ["PAED-BA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Urgent same-day discussion with a paediatric liver unit for any baby with conjugated jaundice; do not wait to see whether it settles", claims: ["PAED-BA-020"] },
      { action: "Check clotting and give vitamin K if the prothrombin time is prolonged", claims: ["PAED-BA-020"] },
    ],
    firstLine: [
      { action: "Kasai hepatoportoenterostomy at a specialist centre: the fibrous remnant is removed and a loop of jejunum is joined to the porta hepatis; outcome is better the earlier it is done, ideally before about 8 weeks of age", claims: ["PAED-BA-020"] },
      { action: "Nutritional support: fat-soluble vitamin supplements (A, D, E, K) and feeds rich in medium-chain triglycerides", claims: ["PAED-BA-020"] },
    ],
    definitive: [
      { action: "After surgery: ursodeoxycholic acid and prophylactic antibiotics are commonly used; follow stool colour, bilirubin and growth", claims: ["PAED-BA-020"] },
      { action: "Liver transplantation when the Kasai procedure fails to clear jaundice, or later for cirrhosis and its complications", claims: ["PAED-BA-020"] },
    ],
    escalation: [
      { action: "Fever, returning jaundice or pale stools after a Kasai procedure: treat as ascending cholangitis with urgent blood cultures and intravenous antibiotics", claims: ["PAED-BA-020"] },
      { action: "Portal hypertension (varices, ascites, hypersplenism) or faltering growth: transplant assessment", claims: ["PAED-BA-020"] },
    ],
  },
  reasoning: [
    { answer: "The liver conjugates bilirubin and drains it in bile to the gut, where bile salts absorb fat and pigment colours the stool." },
    { answer: "The extrahepatic bile ducts scar and close in the first weeks of life, so bile cannot leave the liver." },
    { answer: "Conjugated bilirubin backs up into blood and urine, fat-soluble vitamins are not absorbed, and trapped bile scars the liver towards cirrhosis." },
    { answer: "A well-looking baby still jaundiced after 2 weeks, with pale stools, dark urine and a firm liver." },
    { answer: "Unconjugated: breast milk jaundice, haemolysis, hypothyroidism, infection. Conjugated: neonatal hepatitis, alpha-1 antitrypsin deficiency, choledochal cyst, Alagille syndrome, galactosaemia, parenteral nutrition." },
    { answer: "Any conjugated jaundice, pale stools, bleeding or a prolonged prothrombin time: urgent specialist assessment the same day." },
    { answer: "Restore bile drainage early with a Kasai procedure, replace what bile normally absorbs, and transplant if drainage fails." },
    { answer: "Late diagnosis, jaundice that does not clear after surgery, cholangitis or portal hypertension move the plan towards transplantation." },
  ],
  twist: {
    change: "The same 5-week-old has bright yellow stools, pale urine and a split bilirubin that is almost entirely unconjugated, with normal thyroid function and no anaemia.",
    consequence: "Bile is reaching the gut and the liver is not obstructed. In a thriving breastfed baby this is breast milk jaundice: reassure, continue breastfeeding and review, with no need for liver referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a baby with biliary atresia has pale stools, dark urine and a risk of bleeding.",
      prompt: "Follow the bile: where can it not go, and where does it go instead?",
      keyPoints: ["Ducts obliterated so bile cannot reach the gut", "Conjugated bilirubin regurgitates into blood and is filtered into urine", "No bilirubin in gut so no stercobilin", "No bile salts so vitamin K is not absorbed and clotting factors fall"],
      model: "Fibrosis closes the extrahepatic ducts, so conjugated bilirubin and bile salts cannot reach the duodenum. Conjugated bilirubin is water soluble, returns to the blood and is excreted in urine, which turns dark. With no pigment in the gut the stool is pale. Without bile salts, fat and vitamin K are not absorbed, so vitamin K dependent clotting factors fall and the baby can bleed.",
      rule: "No bile in the gut: pale stool, dark urine, low vitamin K.",
    },
    q2: {
      kind: "recognition",
      stem: "A thriving 4-week-old term baby is still jaundiced. The health visitor notes cream-coloured stools.",
      prompt: "What is the single most important blood test, and what must be excluded?",
      keyPoints: ["Prolonged jaundice beyond 14 days", "Pale stools suggest cholestasis", "Split bilirubin", "Exclude biliary atresia urgently"],
      model: "Request a split bilirubin. A raised conjugated fraction with pale stools means cholestasis, and biliary atresia must be excluded urgently by a paediatric liver unit because early surgery improves outcome.",
      answerLabel: "Split bilirubin; biliary atresia",
      rule: "Prolonged jaundice: split the bilirubin.",
    },
    q3: {
      kind: "investigation",
      stem: "A 3-week-old term baby remains jaundiced. She is breastfed and gaining weight. Her mother is unsure about stool colour.",
      lead: "Which investigation is the most important first step?",
      options: [
        { text: "Total and conjugated (split) bilirubin", why: "Correct. It separates harmless unconjugated jaundice from cholestasis that needs urgent referral." },
        { text: "Transcutaneous bilirubin alone", why: "Measures the total only and cannot identify a conjugated fraction.", errorType: "knowledge" },
        { text: "Liver biopsy", why: "A specialist test after cholestasis has been shown, not a first step.", errorType: "sequencing" },
        { text: "Stop breastfeeding for 48 hours and review", why: "Delays diagnosis and is not needed to assess prolonged jaundice.", errorType: "application" },
        { text: "Reassure, as she is thriving", why: "Babies with biliary atresia usually look well at first.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Prolonged jaundice needs a split bilirubin whatever the feeding method and however well the baby looks.",
      rule: "Thriving does not exclude biliary atresia.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 6-week-old has conjugated hyperbilirubinaemia, pale stools and an ultrasound showing no gallbladder. Operative cholangiography confirms obliterated extrahepatic ducts.",
      lead: "What is the most appropriate treatment now?",
      options: [
        { text: "Kasai hepatoportoenterostomy", why: "Correct. Early surgery offers the best chance of bile drainage with the native liver." },
        { text: "Phototherapy", why: "Acts on unconjugated bilirubin and has no role in cholestasis.", errorType: "mechanism" },
        { text: "Immediate listing for liver transplant as primary treatment", why: "Transplant is usually reserved for failure of the Kasai procedure or late presentation with cirrhosis.", errorType: "sequencing" },
        { text: "Exchange transfusion", why: "A treatment for severe unconjugated jaundice at risk of kernicterus.", errorType: "mechanism" },
        { text: "Ursodeoxycholic acid alone with review in 3 months", why: "Medical treatment does not open obliterated ducts and delay worsens outcome.", errorType: "application" },
      ],
      correct: 0,
      explanation: "The Kasai procedure joins a loop of jejunum to the porta hepatis so that bile from remaining microscopic ducts can drain.",
      rule: "Confirmed atresia: Kasai early.",
    },
    q5: {
      kind: "discrimination",
      stem: "Two 4-week-old breastfed babies are jaundiced and thriving. Baby A has yellow stools and colourless urine. Baby B has pale stools and dark urine.",
      lead: "Which statement is correct?",
      options: [
        { text: "Baby B is likely to have a raised conjugated bilirubin and needs urgent liver assessment", why: "Correct. Pale stools and dark urine mean bile is not reaching the gut." },
        { text: "Both have breast milk jaundice because both are thriving", why: "Thriving is typical of early biliary atresia too.", errorType: "discrimination" },
        { text: "Baby A needs an urgent Kasai procedure", why: "Pigmented stools show bile is reaching the gut.", errorType: "reading" },
        { text: "Baby B is at risk of kernicterus and needs phototherapy", why: "Kernicterus is caused by unconjugated bilirubin, which crosses the blood-brain barrier.", errorType: "mechanism" },
        { text: "Neither needs a blood test before 6 weeks", why: "Both have prolonged jaundice and both need a split bilirubin now.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Stool and urine colour separate obstructed from unobstructed bile flow at the bedside; the split bilirubin confirms it.",
      rule: "Look in the nappy.",
    },
  },
  levels: {
    "Perinatal injury to the bile ducts, cause unknown": { beginner: "Something damages the bile tubes around birth" },
    "Inflammation and fibrosis obliterate the extrahepatic ducts": { beginner: "The bile tubes scar and close" },
    "Bile cannot reach the gut (obstructive cholestasis)": { beginner: "Bile is trapped in the liver" },
    "Conjugated hyperbilirubinaemia": { beginner: "Blood test: processed yellow pigment is high" },
    "Prolonged jaundice with pale stools and dark urine": { beginner: "Yellow baby, pale stools, dark urine" },
    "Fat and fat-soluble vitamin malabsorption": { beginner: "Fat and some vitamins are not absorbed" },
    "Vitamin K deficiency bleeding and faltering growth": { beginner: "Bleeding and slow weight gain" },
    "Biliary cirrhosis and portal hypertension": { beginner: "The liver scars and pressure builds behind it" },
  },
  enquiry: {
    opening: "The ducts of most affected babies appear to have formed normally and then been destroyed. What destroys them is still not known.",
    questions: [
      {
        question: "Why does the liver often go on scarring even after an operation has restored bile flow?",
        status: "debated",
        answer: {
          beginner: "The operation gives bile a way out, but the illness that scarred the tubes outside the liver can keep damaging the tiny tubes inside it.",
          student: "Biliary atresia behaves as a continuing inflammatory disease of the whole biliary tree, not a single mechanical block. Drainage removes the injury caused by retained bile but does not switch off the process attacking intrahepatic ducts, so fibrosis can advance and many children eventually need a transplant.",
          advanced: "Competing explanations are a persisting immune-mediated attack on cholangiocytes, a self-sustaining fibrogenic response once injury is established, and repeated cholangitis through the surgical anastomosis. They are not mutually exclusive, and there is no agreed medical treatment that reliably alters the course after surgery.",
        },
        discriminate: "If continuing damage were mainly due to ascending infection, children without cholangitis episodes after surgery should have much slower fibrosis than those with repeated episodes, independent of how well bile drains.",
        limits: "The trigger is unknown, human tissue is usually sampled late in the disease, and animal models may not reproduce the human condition.",
        claims: ["PAED-BA-010"],
      },
    ],
  },
  sources: [S.cg98, S.ukGuidance, S.textbook],
  claims: [
    { id: "PAED-BA-010", text: "Normal bilirubin conjugation and bile flow, progressive fibro-obliteration of the extrahepatic bile ducts of uncertain cause, obstructive cholestasis with conjugated hyperbilirubinaemia, pale stools and dark urine, fat-soluble vitamin malabsorption and vitamin K deficiency bleeding, progression to biliary cirrhosis and portal hypertension, causes of neonatal conjugated jaundice, and continuing intrahepatic disease after surgery. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "PAED-BA-001", text: "NICE CG98: higher risk if under 38 weeks, a sibling needed phototherapy, exclusive breastfeeding intended, or jaundice in the first 24 hours; do not rely on visual inspection to estimate bilirubin. Jaundice in the first 24 hours: serum bilirubin urgently (within 2 hours), then every 6 hours until below threshold and stable or falling. Serum measurement under 24 hours old or under 35 weeks; transcutaneous meter at 35 weeks or more and over 24 hours old, with serum if the reading is above 250 micromol/L. Plot against age in hours on the threshold graphs; do not subtract conjugated bilirubin. Phototherapy at or above the threshold (not below), with eye protection, supine, temperature and hydration monitoring; repeat bilirubin 4 to 6 hours after starting then every 6 to 12 hours; stop when 50 micromol/L below threshold and check for rebound 12 to 18 hours later. Encourage frequent breastfeeding with feeding support. Significant hyperbilirubinaemia: packed cell volume, mother and baby blood groups and DAT, with FBC, film, G6PD and cultures as indicated. Prolonged jaundice (over 14 days at 37 weeks or more, over 21 days if under 37 weeks): stool and urine colour, conjugated bilirubin, FBC, blood group and DAT; expert advice if conjugated bilirubin is above 25 micromol/L. IVIG 500 mg/kg as an adjunct in rhesus or ABO haemolysis rising more than 8.5 micromol/L per hour; double-volume exchange transfusion at the exchange threshold or with encephalopathy.", source: "nice-cg98", locator: "Recommendations 1.2.1, 1.2.6, 1.2.10, 1.2.11, 1.2.13, 1.2.15, 1.2.16, 1.3.2, 1.3.6, 1.4.3 to 1.4.6, 1.4.12, 1.4.13, 1.5.1, 1.6.1, 1.6.2, 1.7.1, 1.7.2, 1.8.1, 1.9.2", review: "unreviewed" },
    { id: "PAED-BA-020", text: "Split bilirubin for jaundice beyond 14 days in term and 21 days in preterm babies; urgent specialist referral for conjugated jaundice; liver function tests, clotting, ultrasound, screen for other causes, radioisotope scan, biopsy and operative cholangiography; vitamin K; Kasai hepatoportoenterostomy ideally before about 8 weeks; fat-soluble vitamins and medium-chain triglyceride feeds; ursodeoxycholic acid and antibiotics after surgery; treatment of cholangitis; liver transplantation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
