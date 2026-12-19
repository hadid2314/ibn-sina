import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Stool colour change (black, red, pale, greasy). Presentation page.
 * Teaching draft from general UK teaching, not checked against NICE or other UK guidance and not clinically reviewed.
 */
export const stoolColourChange: TopicPage = {
  slug: "stool-colour-change",
  vignette: {
    text:
      "A 68-year-old man noticed two weeks ago that his stools have become pale, like putty, and his urine is the colour of tea. His wife says his eyes look yellow. He itches all over, has lost about 6 kg without trying and has no abdominal pain. He drinks little alcohol.",
    question: "Why have his stools turned pale, and what should be done first?",
    reveal:
      "Bile is not reaching his gut. Stercobilin, which colours stool brown, comes from bilirubin in bile; when the bile duct is blocked, stools go pale and the conjugated bilirubin spills into the urine instead. Painless obstructive jaundice with weight loss in an older adult suggests a cancer of the pancreatic head or bile duct until proven otherwise. He needs liver function tests, urgent imaging (ultrasound then CT) and referral on a suspected cancer pathway.",
  },
  summary: {
    beginner:
      "Stool is brown because of a pigment made from bile. Black, sticky stool usually means blood digested from high in the gut. Red means bleeding lower down or very heavy bleeding higher up. Pale stool means bile is not getting through, often with yellow skin and dark urine. Pale, greasy, floating stool means fat is not being absorbed. Some foods and medicines change colour harmlessly.",
    student:
      "Black tarry, sticky, offensive stool (melaena): upper gastrointestinal bleeding, with haemoglobin digested to haematin; raised urea from absorbed blood protein. Iron and bismuth cause black but formed, non-tarry stool. Red: lower gastrointestinal bleeding, or a brisk upper bleed with haemodynamic compromise; beetroot can mimic. Pale or clay-coloured stool with dark urine and pruritus: obstructive (cholestatic) jaundice, with conjugated hyperbilirubinaemia and raised alkaline phosphatase (ALP) and gamma-glutamyl transferase (GGT). Pale, bulky, greasy, foul, floating stool: steatorrhoea from fat malabsorption (pancreatic insufficiency, coeliac disease, bile salt deficiency). Green stool usually reflects rapid transit. First steps: ask about food and medicines, check observations and do a digital rectal examination (DRE).",
    advanced:
      "Melaena usually needs blood to stay in the gut for several hours, so a very brisk upper bleed may present red. Urea rises out of proportion to creatinine in upper bleeding from protein absorption and volume depletion. In cholestasis, malabsorption of fat-soluble vitamins prolongs the prothrombin time, which corrects with parenteral vitamin K, unlike synthetic liver failure.",
  },
  normal: {
    beginner: "The liver makes bile, which flows into the gut. Bacteria turn its yellow pigment into the brown colour of stool.",
    student:
      "Bilirubin is conjugated in the liver and excreted in bile; gut bacteria convert it to urobilinogen, part reabsorbed and excreted by the kidney as urobilin, and the rest oxidised to stercobilin, which colours stool brown. Bile salts emulsify fat for absorption.",
    advanced: "Transit time, diet and bacterial flora modify colour; very fast transit leaves biliverdin green.",
  },
  keyPoints: [
    "Black, tarry, sticky, offensive stool: melaena from upper GI bleeding until proven otherwise.",
    "Iron and bismuth turn stool black but not tarry, and urea is not raised.",
    "Pale stool, dark urine and itch: obstructive jaundice.",
    "Painless obstructive jaundice with weight loss: think pancreatic head cancer.",
    "Pale, greasy, floating, foul stool: steatorrhoea from fat malabsorption.",
  ],
  mechanism: [
    {
      id: "bile",
      kind: "trigger",
      label: "Bilirubin in bile becomes brown stercobilin in the gut",
      why: {
        beginner: "Bile carries a yellow pigment into the gut, where bacteria turn it brown.",
        student: "Conjugated bilirubin enters the duodenum; bacteria convert it to urobilinogen and then stercobilin.",
      },
      claims: ["GIP-STCO-010"],
    },
    {
      id: "obstruct",
      kind: "process",
      label: "Blocked bile flow keeps pigment out of the gut",
      from: [{ id: "bile", verb: "if a stone, stricture or tumour blocks the duct,", type: "causes" }],
      predict: "If bile cannot reach the gut, where does the conjugated bilirubin go instead?",
      why: {
        beginner: "A blockage stops bile reaching the gut, so the brown pigment is never made.",
        student: "Gallstones, pancreatic or bile duct cancer, strictures, or intrahepatic cholestasis (drugs, primary biliary cholangitis).",
      },
      claims: ["GIP-STCO-010"],
    },
    {
      id: "pale",
      kind: "sign",
      label: "Pale stool, dark urine, jaundice and itch",
      from: [{ id: "obstruct", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Stool goes pale, urine goes dark and the skin turns yellow and itchy.",
        student: "Water-soluble conjugated bilirubin is excreted in urine; retained bile salts cause pruritus.",
      },
      claims: ["GIP-STCO-010"],
    },
    {
      id: "lfts",
      kind: "lab",
      label: "Raised conjugated bilirubin, ALP and GGT; dilated ducts on ultrasound",
      from: [{ id: "obstruct", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "Blood tests show a blockage pattern and a scan shows swollen bile ducts.",
        student: "Cholestatic LFT pattern; ultrasound shows dilated ducts in extrahepatic obstruction; urinalysis bilirubin positive, urobilinogen low.",
      },
      claims: ["GIP-STCO-010", "GIP-STCO-020"],
    },
    {
      id: "upperbleed",
      kind: "process",
      label: "Blood from the upper gut is digested on the way down",
      from: [{ id: "bile", verb: "is darkened instead when", type: "causes" }],
      why: {
        beginner: "Blood from the stomach or duodenum is broken down and turns black.",
        student: "Peptic ulcer, varices, oesophagitis or cancer; haemoglobin is oxidised to haematin during transit.",
      },
      claims: ["GIP-STCO-010"],
    },
    {
      id: "melaena",
      kind: "sign",
      label: "Black, tarry, sticky, offensive stool; raised urea",
      from: [{ id: "upperbleed", verb: "produces", type: "reveals" }],
      why: {
        beginner: "Black, sticky, smelly stool, and a blood test shows extra urea.",
        student: "Melaena on DRE; urea rises from absorbed blood protein. Iron gives black, formed stool without these features.",
      },
      claims: ["GIP-STCO-010"],
    },
    {
      id: "malabsorb",
      kind: "process",
      label: "Fat is not digested or absorbed",
      from: [{ id: "bile", verb: "is diluted by pale fat when", type: "causes" }],
      why: {
        beginner: "Without enough digestive juice or a healthy gut lining, fat passes straight through.",
        student: "Pancreatic exocrine insufficiency (chronic pancreatitis, cancer, cystic fibrosis), coeliac disease, bile salt deficiency.",
      },
      claims: ["GIP-STCO-010"],
    },
    {
      id: "steatorrhoea",
      kind: "symptom",
      label: "Pale, bulky, greasy, floating stool",
      from: [{ id: "malabsorb", verb: "is passed as", type: "causes" }],
      why: {
        beginner: "Stool is pale, oily, smelly and hard to flush.",
        student: "Steatorrhoea with weight loss and fat-soluble vitamin deficiency; faecal elastase is low in pancreatic insufficiency.",
      },
      claims: ["GIP-STCO-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Haemorrhagic shock",
      from: [{ id: "upperbleed", verb: "if brisk, causes", type: "risk" }],
      why: {
        beginner: "Heavy bleeding can drop the blood pressure dangerously.",
        student: "Tachycardia, hypotension and a falling haemoglobin; a brisk upper bleed may present with red blood per rectum.",
      },
      claims: ["GIP-STCO-010", "GIP-STCO-020"],
    },
  ],
  mindMap: [
    { label: "Black", items: ["Upper GI bleed (melaena)", "Iron", "Bismuth", "Liquorice", "Blueberries"] },
    { label: "Red", items: ["Lower GI bleed", "Brisk upper GI bleed", "Haemorrhoids or fissure", "Beetroot"] },
    { label: "Pale or clay", items: ["Gallstone in the common bile duct", "Pancreatic head cancer", "Cholangiocarcinoma", "Drug-induced cholestasis", "Biliary atresia (infant)"] },
    { label: "Pale and greasy", items: ["Chronic pancreatitis", "Coeliac disease", "Cystic fibrosis", "Bile salt deficiency"] },
    { label: "Red flags", items: ["Melaena with shock", "Painless jaundice with weight loss", "Pale stools in an infant", "Anaemia"] },
    { label: "Key tests", items: ["DRE", "FBC and urea", "LFTs and clotting", "Ultrasound abdomen", "OGD", "Faecal elastase", "Coeliac serology"] },
  ],
  presentation: {
    symptoms: [
      { text: "Black, sticky stool; dizziness or collapse", node: "melaena", presents: ["melaena"] },
      { text: "Red blood in or on the stool", node: "upperbleed", presents: ["bleeding-per-rectum"] },
      { text: "Pale stool with dark urine and itching", node: "pale", presents: ["jaundice", "pruritus"] },
      { text: "Pale, greasy stools that are hard to flush, with weight loss", node: "steatorrhoea", presents: ["diarrhoea", "weight-loss"] },
      { text: "Ask: iron, bismuth, beetroot; NSAIDs, anticoagulants, alcohol; abdominal pain", node: "bile", presents: ["patient-on-anti-coagulant-therapy", "abdominal-pain"] },
    ],
    signs: [
      { text: "Melaena on DRE; tachycardia or hypotension", node: "shock", presents: ["shock-presentation"] },
      { text: "Jaundice, scratch marks, palpable gallbladder", node: "pale" },
      { text: "Pallor and signs of chronic liver disease", node: "upperbleed", presents: ["pallor-of-the-skin-and-conjunctiva"] },
    ],
    labs: [
      { text: "Raised urea with normal creatinine in upper GI bleeding", node: "melaena" },
      { text: "Conjugated hyperbilirubinaemia with raised ALP and GGT", node: "lfts" },
      { text: "Low faecal elastase; positive coeliac serology", node: "steatorrhoea" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of food and medicines, observations and DRE",
        shows: {
          beginner: "Checks whether the colour comes from food or tablets and whether the person is losing blood.",
          student: "Distinguishes iron or bismuth from true melaena; DRE confirms melaena or fresh blood; observations show haemodynamic compromise.",
        },
        node: "melaena",
        claims: ["GIP-STCO-020"],
      },
      { test: "FBC, urea and electrolytes, LFTs, clotting, group and save (crossmatch if bleeding)", shows: "Anaemia, raised urea, cholestatic pattern, coagulopathy.", node: "lfts", claims: ["GIP-STCO-020"] },
    ],
    confirmatory: [
      { test: "Upper GI bleed: risk score (Glasgow-Blatchford) and OGD within 24 hours of admission", shows: "Source of bleeding and endoscopic therapy; immediately after resuscitation if unstable.", node: "upperbleed", claims: ["GIP-STCO-001", "GIP-STCO-020"] },
      { test: "Pale stools: ultrasound abdomen", shows: "Dilated ducts and gallstones.", node: "lfts", claims: ["GIP-STCO-003", "GIP-STCO-020"] },
      { test: "Steatorrhoea: faecal elastase and coeliac serology (tTG IgA with total IgA)", shows: "Pancreatic insufficiency or coeliac disease.", node: "steatorrhoea", claims: ["GIP-STCO-020"] },
    ],
    definitive: [
      { test: "CT pancreas, MRCP or endoscopic ultrasound; duodenal biopsy for coeliac disease", shows: "Cause and level of obstruction, staging, or villous atrophy.", node: "obstruct", claims: ["GIP-STCO-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Melaena or haematemesis with instability: ABCDE, two large-bore cannulae, fluids and blood, correct clotting, urgent endoscopy", claims: ["GIP-STCO-002", "GIP-STCO-020"] },
      { action: "Jaundice with fever and rigors: treat as ascending cholangitis; sepsis care and urgent biliary drainage", claims: ["GIP-STCO-003", "GIP-STCO-020"] },
    ],
    firstLine: [
      { action: "Black stool explained by iron or bismuth with normal observations and haemoglobin: reassure and explain", claims: ["GIP-STCO-020"] },
      { action: "Stop or review NSAIDs and anticoagulants in bleeding; treat the source endoscopically", claims: ["GIP-STCO-020"] },
    ],
    definitive: [
      { action: "Biliary obstruction: ERCP for duct stones or stenting; surgery or oncology for tumours via the multidisciplinary team", claims: ["GIP-STCO-020"] },
      { action: "Pancreatic insufficiency: pancreatic enzyme replacement with meals; coeliac disease: strict gluten-free diet", claims: ["GIP-STCO-007", "GIP-STCO-020"] },
    ],
    escalation: [
      { action: "Jaundice in someone aged 40 or over: suspected pancreatic cancer pathway", claims: ["GIP-STCO-005", "GIP-STCO-020"] },
      { action: "Pale stools or prolonged jaundice in an infant: same-day paediatric referral for possible biliary atresia", claims: ["GIP-STCO-006", "GIP-STCO-020"] },
    ],
  },
  reasoning: [
    { answer: "Bile pigment is converted by gut bacteria to stercobilin, which makes stool brown; bile also lets fat be absorbed." },
    { answer: "Blood enters the gut, bile cannot reach it, or fat is not absorbed." },
    { answer: "Digested blood turns stool black and raises urea; blocked bile makes stool pale and urine dark; unabsorbed fat makes stool greasy." },
    { answer: "Black tarry stool, red blood, pale stool with jaundice, or pale greasy floating stool." },
    { answer: "Most likely: iron tablets, haemorrhoids, gallstones. Do not miss: upper GI bleed, pancreatic or biliary cancer, cholangitis, biliary atresia in infants." },
    { answer: "Shock, melaena, painless jaundice with weight loss, fever with jaundice, pale stools in a baby." },
    { answer: "Resuscitate and scope bleeders, image and drain blocked ducts, replace enzymes or remove gluten." },
    { answer: "Instability, sepsis, a mass on imaging or the patient's age changes the urgency and the pathway." },
  ],
  twist: {
    change: "The same man has black stool instead, takes ferrous sulfate, and his pulse, blood pressure, haemoglobin and urea are normal.",
    consequence: "Formed black stool with normal observations, haemoglobin and urea fits iron rather than melaena; still examine (DRE) and keep the weight loss under investigation, but no emergency endoscopy is needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why obstructive jaundice causes pale stools and dark urine.",
      prompt: "Follow conjugated bilirubin when it cannot enter the gut.",
      keyPoints: ["Stercobilin colours stool", "It comes from bilirubin in bile", "Blocked duct: no bilirubin reaches the gut", "Conjugated bilirubin is water soluble", "It is excreted in urine"],
      model: "Bacteria convert bilirubin in bile to stercobilin, which gives stool its colour. When the duct is blocked, no bilirubin reaches the gut, so stool goes pale. Conjugated bilirubin backs up into the blood and, being water soluble, is filtered into the urine, darkening it.",
      rule: "No bile in, no brown out.",
    },
    q2: {
      kind: "recognition",
      stem: "A 59-year-old on naproxen has passed black, sticky, offensive stool twice today. Pulse 118, blood pressure 92/60 mmHg.",
      prompt: "What is this and what comes first?",
      keyPoints: ["Melaena", "Upper GI bleed, likely peptic ulcer", "Haemodynamic compromise", "ABCDE resuscitation then urgent endoscopy"],
      model: "An upper gastrointestinal bleed, probably from an NSAID-related peptic ulcer, with shock. Resuscitate (large-bore access, fluids and blood, crossmatch), then urgent endoscopy once stabilised.",
      answerLabel: "Upper GI bleed with shock",
      rule: "Melaena plus shock: resuscitate, then scope.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 45-year-old reports black stools since starting a new tablet. He is well, observations are normal, haemoglobin and urea are normal, and DRE shows dark, formed stool.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Oral iron", why: "Correct. Black but formed, with normal observations, haemoglobin and urea." },
        { text: "Bleeding duodenal ulcer", why: "Melaena is tarry and sticky, and urea is usually raised.", errorType: "discrimination" },
        { text: "Obstructive jaundice", why: "Causes pale, not black, stool.", errorType: "mechanism" },
        { text: "Haemorrhoids", why: "Cause red blood on the paper.", errorType: "knowledge" },
        { text: "Steatorrhoea", why: "Pale and greasy, not black.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Iron and bismuth darken stool without the tarry consistency, smell or urea rise of melaena.",
      rule: "Tarry and raised urea: blood. Formed and normal bloods: iron.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman has pale stools, dark urine and jaundice. Bilirubin and ALP are raised.",
      lead: "What is the first imaging test?",
      options: [
        { text: "Ultrasound of the abdomen", why: "Correct. Shows duct dilatation and gallstones quickly and safely." },
        { text: "ERCP", why: "Therapeutic and invasive; not the first diagnostic test.", errorType: "sequencing" },
        { text: "Liver biopsy", why: "Not for suspected extrahepatic obstruction.", errorType: "application" },
        { text: "Plain abdominal X-ray", why: "Misses most gallstones and does not show ducts.", errorType: "knowledge" },
        { text: "OGD", why: "Investigates upper GI bleeding, not biliary obstruction.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Ultrasound first; then CT, MRCP or endoscopic ultrasound to define the cause.",
      rule: "Pale stool and jaundice: ultrasound first.",
    },
    q5: {
      kind: "management",
      stem: "A man with chronic pancreatitis has pale, greasy, floating stools and is losing weight. Faecal elastase is low.",
      lead: "What is the most appropriate treatment?",
      options: [
        { text: "Pancreatic enzyme replacement taken with meals", why: "Correct. Replaces missing lipase so fat can be absorbed." },
        { text: "Loperamide alone", why: "Slows transit but does not correct fat maldigestion.", errorType: "mechanism" },
        { text: "Gluten-free diet", why: "Treats coeliac disease, not pancreatic insufficiency.", errorType: "discrimination" },
        { text: "Ursodeoxycholic acid", why: "Used in some cholestatic liver disease, not exocrine insufficiency.", errorType: "knowledge" },
        { text: "Very low fat diet with no enzymes", why: "Worsens malnutrition; enzymes are the treatment.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Steatorrhoea from pancreatic insufficiency responds to enzyme replacement with food.",
      rule: "No lipase: replace it with meals.",
    },
  },
  levels: {
    "Bilirubin in bile becomes brown stercobilin in the gut": { beginner: "Bile pigment turns stool brown" },
    "Blocked bile flow keeps pigment out of the gut": { beginner: "Bile cannot get through" },
    "Pale stool, dark urine, jaundice and itch": { beginner: "Pale stool, dark urine, yellow skin" },
    "Raised conjugated bilirubin, ALP and GGT; dilated ducts on ultrasound": { beginner: "Tests show a blockage" },
    "Blood from the upper gut is digested on the way down": { beginner: "Blood from high up turns black" },
    "Black, tarry, sticky, offensive stool; raised urea": { beginner: "Black sticky stool" },
    "Fat is not digested or absorbed": { beginner: "Fat goes straight through" },
    "Pale, bulky, greasy, floating stool": { beginner: "Pale, oily stool" },
    "Haemorrhagic shock": { beginner: "Dangerous blood loss" },
  },
  enquiry: {
    opening: "Melaena is black, but some brisk upper gastrointestinal bleeds come out red.",
    questions: [
      {
        question: "What decides whether upper gastrointestinal blood appears black or red?",
        status: "established",
        answer: {
          beginner: "Blood that stays in the gut for hours turns black; very fast bleeding rushes through before it can change colour.",
          student: "Conversion to haematin needs acid exposure and time in the gut. A large, fast bleed shortens transit (blood is a cathartic), so it can reach the rectum red. Red blood per rectum with shock should prompt consideration of an upper source.",
          advanced: "The volume and transit time needed are often quoted, but individual variation is wide; colour is a clue to site and speed, not a measurement.",
        },
        discriminate: "In a patient with red rectal blood and shock, a raised urea-to-creatinine ratio and the endoscopic findings help tell an upper from a lower source.",
        limits: "Commonly quoted volumes and times for melaena come from old, small observations and vary between people.",
        claims: ["GIP-STCO-010"],
      },
    ],
  },
  sources: [S.ng104, S.cg98, S.ng12, S.cg188, S.cg141, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-STCO-010", text: "Bilirubin metabolism and stercobilin, the mechanism of pale stool and dark urine in cholestasis, digestion of blood to haematin in melaena and raised urea, iron and bismuth as mimics, steatorrhoea from fat maldigestion, and why brisk upper bleeds can appear red. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-STCO-001", text: "Use the Blatchford score at first assessment and the full Rockall score after endoscopy.", source: "nice-cg141", locator: "Recommendation 1.1.1", review: "unreviewed" },
    { id: "GIP-STCO-002", text: "Endoscopy immediately after resuscitation for unstable severe bleeding; within 24 hours for everyone else.", source: "nice-cg141", locator: "Recommendations 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GIP-STCO-003", text: "Liver function tests and ultrasound for suspected gallstone disease; MRCP if duct dilated or LFTs abnormal without stones seen; EUS if MRCP non-diagnostic.", source: "nice-cg188", locator: "Recommendations 1.1.1 to 1.1.3", review: "unreviewed" },
    { id: "GIP-STCO-005", text: "Suspected cancer pathway referral for pancreatic cancer at 40 and over with jaundice; consider urgent direct access CT (ultrasound if CT unavailable) at 60 and over with weight loss and any of diarrhoea, back pain, abdominal pain, nausea, vomiting, constipation or new-onset diabetes.", source: "nice-ng12", locator: "Recommendations 1.2.4 and 1.2.5", review: "unreviewed" },
    { id: "GIP-STCO-006", text: "NICE CG98: higher risk if under 38 weeks, a sibling needed phototherapy, exclusive breastfeeding intended, or jaundice in the first 24 hours; do not rely on visual inspection to estimate bilirubin. Jaundice in the first 24 hours: serum bilirubin urgently (within 2 hours), then every 6 hours until below threshold and stable or falling. Serum measurement under 24 hours old or under 35 weeks; transcutaneous meter at 35 weeks or more and over 24 hours old, with serum if the reading is above 250 micromol/L. Plot against age in hours on the threshold graphs; do not subtract conjugated bilirubin. Phototherapy at or above the threshold (not below), with eye protection, supine, temperature and hydration monitoring; repeat bilirubin 4 to 6 hours after starting then every 6 to 12 hours; stop when 50 micromol/L below threshold and check for rebound 12 to 18 hours later. Encourage frequent breastfeeding with feeding support. Significant hyperbilirubinaemia: packed cell volume, mother and baby blood groups and DAT, with FBC, film, G6PD and cultures as indicated. Prolonged jaundice (over 14 days at 37 weeks or more, over 21 days if under 37 weeks): stool and urine colour, conjugated bilirubin, FBC, blood group and DAT; expert advice if conjugated bilirubin is above 25 micromol/L. IVIG 500 mg/kg as an adjunct in rhesus or ABO haemolysis rising more than 8.5 micromol/L per hour; double-volume exchange transfusion at the exchange threshold or with encephalopathy.", source: "nice-cg98", locator: "Recommendations 1.2.1, 1.2.6, 1.2.10, 1.2.11, 1.2.13, 1.2.15, 1.2.16, 1.3.2, 1.3.6, 1.4.3 to 1.4.6, 1.4.12, 1.4.13, 1.5.1, 1.6.1, 1.6.2, 1.7.1, 1.7.2, 1.8.1, 1.9.2", review: "unreviewed" },
    { id: "GIP-STCO-007", text: "High risk of malabsorption and malnutrition; consider dietitian; enzymes for steatorrhoea or poor nutrition, not for pain alone.", source: "nice-ng104", locator: "NG104 1.3.3 to 1.3.5; CG100 1.4.5.1 and 1.4.5.2", review: "unreviewed" },
    { id: "GIP-STCO-020", text: "History of food and medicines, observations and DRE; FBC, U&E, LFTs, clotting and group and save; Glasgow-Blatchford score and OGD within 24 hours for upper GI bleeding; ultrasound first for pale stools and jaundice, then CT, MRCP or EUS; faecal elastase and coeliac serology for steatorrhoea; resuscitation for bleeding; cholangitis care; ERCP; enzyme replacement; suspected pancreatic cancer pathway for jaundice aged 40 or over; same-day referral for pale stools in an infant. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
