import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Jaundice in pregnancy: intrahepatic cholestasis of pregnancy, acute fatty liver of pregnancy, HELLP and
 * coincidental liver disease. Teaching draft, not clinically reviewed. Written from general UK teaching;
 * investigation and management not yet checked against UK guidance.
 */
export const jaundiceInPregnancy: TopicPage = {
  slug: "jaundice-in-pregnancy",
  vignette: {
    text:
      "A 34-year-old woman at 35 weeks in her first pregnancy has felt sick and exhausted for a week and has vomited daily for three days. Today her partner noticed that her eyes are yellow. She has upper abdominal pain and is drowsy. Her blood pressure is 138/88 mmHg. Capillary glucose is 2.9 mmol/L. Bloods show raised transaminases and bilirubin, a prolonged prothrombin time, a raised white cell count, raised urate and a raised creatinine.",
    question: "Vomiting in late pregnancy with jaundice, low glucose and abnormal clotting: which organ is failing, and why is the baby part of the treatment?",
    reveal:
      "Acute fatty liver of pregnancy. Hepatocytes fill with fat and stop working, so glucose production, clotting factor synthesis and ammonia clearance all fail. It is an obstetric emergency: correct glucose and coagulopathy, involve senior obstetric, anaesthetic, critical care and liver teams, and deliver promptly, because the liver recovers only after the pregnancy ends. HELLP syndrome is the main differential and is managed along similar lines.",
  },
  summary: {
    beginner:
      "Yellow skin or eyes in pregnancy means the liver or bile flow is in trouble. Three causes belong to pregnancy itself. The commonest is a bile flow problem that mainly causes itching. Two rare ones, acute fatty liver and HELLP syndrome, make the mother very ill and are treated by delivering the baby. Liver problems that anyone can get, such as viral hepatitis or gallstones, can also turn up in pregnancy.",
    student:
      "Causes specific to pregnancy: intrahepatic cholestasis of pregnancy (ICP, also called obstetric cholestasis), acute fatty liver of pregnancy (AFLP), HELLP syndrome (haemolysis, elevated liver enzymes, low platelets) with pre-eclampsia, and hyperemesis gravidarum in the first trimester. ICP: itch without rash, typically palms and soles and worse at night, in the third trimester, with raised bile acids and often raised alanine aminotransferase (ALT); jaundice is uncommon; very high bile acids increase the risk of stillbirth. AFLP: third-trimester vomiting, abdominal pain, jaundice, hypoglycaemia, coagulopathy and encephalopathy. HELLP: epigastric pain with haemolysis and low platelets. Coincidental causes: viral hepatitis, gallstones, drug-induced and autoimmune liver disease, and Gilbert syndrome. Note that alkaline phosphatase (ALP) rises normally in pregnancy because the placenta makes it.",
    advanced:
      "AFLP and HELLP overlap clinically and may coexist; hypoglycaemia, raised ammonia, marked coagulopathy out of proportion to the platelet count and a raised white cell count favour AFLP, while hypertension, proteinuria and haemolysis favour HELLP. Some AFLP is linked to fetal disorders of fatty acid oxidation. In ICP the perinatal risk is concentrated at the highest bile acid concentrations, and the value of ursodeoxycholic acid for the baby is doubtful. Hepatitis E can cause fulminant hepatitis in pregnancy.",
  },
  normal: {
    beginner: "The liver makes bile to carry waste, makes clotting proteins and keeps blood sugar steady. In pregnancy it keeps doing all of this, but some blood test results shift.",
    student:
      "In normal pregnancy ALP rises up to several-fold (placental isoenzyme), albumin falls by dilution, and transaminases, bilirubin and bile acids stay within or below the non-pregnant range. Spider naevi and palmar erythema can be normal. So a raised ALT, bilirubin or bile acid level is abnormal in pregnancy.",
    advanced: "Oestrogen and progesterone metabolites reduce canalicular bile salt export slightly in everyone; clinical cholestasis appears when transporter capacity is genetically reduced.",
  },
  keyPoints: [
    "Raised ALP alone is normal in pregnancy; raised ALT, bilirubin or bile acids are not.",
    "Itch without rash in the third trimester: check bile acids and liver function for ICP.",
    "Vomiting, abdominal pain or malaise in the third trimester is not hyperemesis: check blood pressure, urine, liver function, platelets, glucose and clotting.",
    "AFLP and HELLP are emergencies treated by stabilisation and prompt birth.",
    "Always consider causes unrelated to pregnancy: viral hepatitis, gallstones, medicines.",
  ],
  mechanism: [
    {
      id: "pregnancy",
      kind: "trigger",
      label: "Late pregnancy in a susceptible woman",
      why: {
        beginner: "High hormone levels and the demands of the baby and placenta put a load on the liver. A few women's livers, by inheritance, cope less well.",
        student: "Peak oestrogen and progesterone in the third trimester, placental disease, and maternal or fetal genetic variants. ICP risk is higher with a personal or family history, multiple pregnancy and South Asian ancestry; AFLP with first pregnancy, multiple pregnancy and a male fetus.",
      },
      claims: ["OB-JP-010"],
    },
    {
      id: "cholestasis",
      kind: "process",
      label: "Bile salt export from hepatocytes is impaired (ICP)",
      from: [{ id: "pregnancy", verb: "hormones inhibit bile transporters, so", type: "causes" }],
      why: {
        beginner: "Pregnancy hormones slow the pumps that push bile out of liver cells, so bile acids spill back into the blood.",
        student: "Sex hormone metabolites inhibit canalicular transporters such as the bile salt export pump, more so with transporter gene variants. Bile acids accumulate in maternal serum and cross the placenta.",
      },
      claims: ["OB-JP-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itch without a rash, palms and soles, worse at night",
      from: [{ id: "cholestasis", verb: "is felt as", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "Substances that build up when bile does not flow make the skin itch. There is nothing to see except scratch marks.",
        student: "The pruritogen is not certain (bile acids themselves correlate poorly with itch). Excoriations only; a rash suggests a pregnancy dermatosis instead. Pale stools, dark urine and mild jaundice occur in a minority.",
      },
      claims: ["OB-JP-010"],
    },
    {
      id: "bileacids",
      kind: "lab",
      label: "Raised serum bile acids, often raised ALT",
      from: [{ id: "cholestasis", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A blood test finds bile acids above the normal level for pregnancy.",
        student: "Raised bile acids with itch make the diagnosis once other causes are excluded; ALT is often raised. Results may be normal at first, so tests are repeated if itch persists. They return to normal after birth.",
      },
      claims: ["OB-JP-010"],
    },
    {
      id: "fattyliver",
      kind: "process",
      label: "Hepatocytes fill with fat and fail (AFLP)",
      from: [{ id: "pregnancy", verb: "overwhelms mitochondrial fat oxidation, so", type: "causes" }],
      predict: "If liver cells suddenly stop working, what happens to blood glucose, clotting and ammonia?",
      why: {
        beginner: "The liver cannot burn fat properly. Fat droplets clog the cells and the liver stops doing its jobs.",
        student: "Defective mitochondrial beta-oxidation of fatty acids (in some cases a fetal enzyme deficiency loads the mother with toxic intermediates) causes microvesicular steatosis and acute liver failure.",
      },
      claims: ["OB-JP-010"],
    },
    {
      id: "hellp",
      kind: "process",
      label: "Endothelial injury, haemolysis and liver ischaemia (HELLP)",
      from: [{ id: "pregnancy", verb: "with placental disease causes", type: "causes" }],
      why: {
        beginner: "In severe pre-eclampsia, damaged small blood vessels break up red cells and starve patches of liver.",
        student: "Microangiopathic haemolysis releases unconjugated bilirubin; fibrin deposition in hepatic sinusoids causes periportal necrosis and raised transaminases; platelets are consumed.",
      },
      claims: ["OB-JP-010"],
    },
    {
      id: "jaundice",
      kind: "sign",
      label: "Jaundice",
      from: [
        { id: "fattyliver", verb: "causes", type: "causes" },
        { id: "hellp", verb: "causes", type: "causes" },
        { id: "cholestasis", verb: "occasionally causes", type: "causes" },
      ],
      why: {
        beginner: "Bilirubin, a yellow waste product, builds up in the blood and stains the eyes and skin.",
        student: "Conjugated in cholestasis and hepatocellular failure, unconjugated in haemolysis. Common and early in AFLP, a minority in HELLP, uncommon in ICP. Coincidental causes (viral hepatitis, bile duct stones, drugs) produce the same sign.",
      },
      claims: ["OB-JP-010"],
    },
    {
      id: "failure",
      kind: "complication",
      label: "Hypoglycaemia, coagulopathy, encephalopathy, kidney injury",
      from: [
        { id: "fattyliver", verb: "leads to", type: "risk" },
        { id: "hellp", verb: "can lead to", type: "risk" },
      ],
      why: {
        beginner: "A failing liver cannot keep sugar up, make clotting proteins or clear toxins, so the mother can bleed, become confused and become critically ill.",
        student: "Loss of gluconeogenesis, clotting factor synthesis and urea cycle function, with disseminated intravascular coagulation, acute kidney injury and, in HELLP, liver haematoma or rupture. Major risk of obstetric haemorrhage at birth.",
      },
      claims: ["OB-JP-010"],
    },
    {
      id: "fetal",
      kind: "complication",
      label: "Preterm birth, meconium, stillbirth",
      from: [
        { id: "bileacids", verb: "when very high increases the risk of", type: "risk" },
        { id: "failure", verb: "threatens the baby with", type: "risk" },
      ],
      why: {
        beginner: "High bile acids reach the baby and, when very high, raise the chance of the baby dying before birth. A critically ill mother also endangers the baby.",
        student: "In ICP, spontaneous and iatrogenic preterm birth and meconium-stained liquor are more common, and stillbirth risk rises above background mainly when bile acids reach 100 micromol/L or more. In AFLP and HELLP fetal loss follows maternal decompensation and placental disease.",
      },
      claims: ["OB-JP-010"],
    },
  ],
  mindMap: [
    { label: "Pregnancy-specific", items: ["Intrahepatic cholestasis of pregnancy", "Acute fatty liver of pregnancy", "HELLP syndrome and pre-eclampsia", "Hyperemesis gravidarum (first trimester)"] },
    { label: "Coincidental", items: ["Viral hepatitis A, B, C, E", "Gallstones in the bile duct", "Drug-induced liver injury", "Autoimmune hepatitis", "Gilbert syndrome", "Haemolysis", "Sepsis"] },
    { label: "Favours AFLP", items: ["Hypoglycaemia", "Raised ammonia, encephalopathy", "Prolonged prothrombin time", "Raised white cell count", "Raised urate and creatinine", "Thirst and polyuria"] },
    { label: "Favours HELLP", items: ["Hypertension", "Proteinuria", "Haemolysis on film", "Low platelets", "Epigastric pain"] },
    { label: "Favours ICP", items: ["Itch without rash", "Well woman", "Raised bile acids", "Family or past history", "Resolves after birth"] },
  ],
  presentation: {
    symptoms: [
      { text: "Itching of palms and soles, worse at night, with no rash", node: "itch", presents: ["pruritus"] },
      { text: "Nausea, vomiting and malaise in the third trimester", node: "fattyliver", presents: ["vomiting", "nausea"] },
      { text: "Epigastric or right upper quadrant pain", node: "hellp", presents: ["abdominal-pain"] },
      { text: "Dark urine and pale stools", node: "cholestasis", presents: ["stool-colour-change"] },
      { text: "Drowsiness or confusion", node: "failure", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Yellow sclerae and skin", node: "jaundice", presents: ["jaundice"] },
      { text: "Excoriations without a primary rash", node: "itch" },
      { text: "Hypertension, liver tenderness", node: "hellp", presents: ["high-blood-pressure"] },
      { text: "Bruising, bleeding from puncture sites, asterixis", node: "failure", presents: ["bruising"] },
    ],
    labs: [
      { text: "Raised bile acids with or without raised ALT (ICP)", node: "bileacids" },
      { text: "Raised ALT and bilirubin, low glucose, prolonged prothrombin time, raised ammonia, urate, creatinine and white cell count (AFLP)", node: "failure" },
      { text: "Low platelets, raised lactate dehydrogenase, red cell fragments, raised ALT (HELLP)", node: "hellp" },
      { text: "Raised ALP alone: normal placental production", node: "pregnancy" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blood pressure, urine protein, capillary glucose and a set of observations",
        shows: {
          beginner: "Quickly sorts a well woman with itch from an ill woman who needs emergency care.",
          student: "Hypertension and proteinuria point to pre-eclampsia and HELLP; hypoglycaemia points to AFLP. Fetal wellbeing is assessed with cardiotocography in later pregnancy.",
        },
        node: "hellp",
        claims: ["OB-JP-020"],
      },
      { test: "Liver function tests and bile acids, interpreted against pregnancy ranges", shows: "Cholestatic or hepatocellular pattern. Repeat if itch persists with normal results.", node: "bileacids", claims: ["OB-JP-001", "OB-JP-020"] },
      { test: "Full blood count and film, clotting screen, urea, electrolytes, creatinine, urate, glucose, lactate dehydrogenase", shows: "Platelets and haemolysis (HELLP); coagulopathy, renal impairment and hypoglycaemia (AFLP).", node: "failure", claims: ["OB-JP-020"] },
    ],
    confirmatory: [
      { test: "Viral hepatitis serology (A, B, C and E), autoimmune screen and drug history", shows: "Coincidental liver disease, which must be excluded before ICP is diagnosed and considered in any jaundiced pregnant woman.", node: "jaundice", claims: ["OB-JP-020"] },
      { test: "Liver and biliary ultrasound", shows: "Gallstones and bile duct dilatation; the liver may look bright in AFLP but a normal scan does not exclude it.", node: "jaundice", claims: ["OB-JP-020"] },
    ],
    definitive: [
      { test: "Clinical and biochemical criteria; resolution after birth", shows: "AFLP is diagnosed on a combination of clinical and laboratory features (liver biopsy is rarely needed). ICP is confirmed when itch and liver tests return to normal postnatally; persistence prompts a search for chronic liver disease.", node: "fattyliver", claims: ["OB-JP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unwell jaundiced woman: resuscitate, treat hypoglycaemia with intravenous glucose, correct coagulopathy with blood products, control blood pressure, and call senior obstetric, anaesthetic and critical care help", claims: ["OB-JP-020"] },
    ],
    firstLine: [
      { action: "ICP: explain the condition, emollients such as aqueous cream with menthol and a sedating antihistamine at night for symptom relief, and repeat liver tests and bile acids regularly until birth", claims: ["OB-JP-020"] },
      { action: "ICP: ursodeoxycholic acid may ease itch in some women but is not relied on to protect the baby; vitamin K if there is steatorrhoea or a prolonged prothrombin time", claims: ["OB-JP-020"] },
      { action: "Coincidental causes are treated on their own merits: for example specialist referral for viral hepatitis, and imaging and biliary intervention for bile duct stones", claims: ["OB-JP-020"] },
    ],
    definitive: [
      { action: "AFLP and HELLP: prompt birth once the mother is stabilised, with the mode decided by the obstetric team; expect and prepare for postpartum haemorrhage", claims: ["OB-JP-020"] },
      { action: "ICP: timing of birth is planned according to the bile acid level, with earlier planned birth when bile acids are very high; advise women to report reduced fetal movements", claims: ["OB-JP-001", "OB-JP-020"] },
    ],
    escalation: [
      { action: "Liver failure, encephalopathy or failure to improve after birth: critical care and early discussion with a liver unit", claims: ["OB-JP-020"] },
      { action: "After birth: confirm that liver tests return to normal, advise on recurrence in future pregnancies and caution with oestrogen-containing contraception after ICP, and consider testing the baby for a fatty acid oxidation disorder after AFLP", claims: ["OB-JP-020"] },
    ],
  },
  reasoning: [
    { answer: "The liver exports bile, makes glucose and clotting factors and clears ammonia; in pregnancy only ALP normally rises and albumin falls." },
    { answer: "Hormones block bile export (ICP), fat oxidation fails in hepatocytes (AFLP), or endothelial injury causes haemolysis and liver ischaemia (HELLP); or an unrelated liver disease coincides." },
    { answer: "ICP gives itch and fetal risk with a well mother; AFLP and HELLP give liver failure, bleeding, kidney injury and risk to both lives." },
    { answer: "ICP: third-trimester itch without rash. AFLP: vomiting, pain, jaundice, drowsiness. HELLP: epigastric pain with hypertension. Jaundice itself is common only in AFLP." },
    { answer: "Viral hepatitis, bile duct stones, drug-induced or autoimmune liver disease, Gilbert syndrome, sepsis, haemolysis, and pregnancy dermatoses for itch with a rash." },
    { answer: "Any systemic illness: vomiting or pain in the third trimester, hypoglycaemia, bleeding, confusion, hypertension, low platelets or a prolonged prothrombin time." },
    { answer: "Sort the well from the unwell. ICP: relieve itch, monitor bile acids and plan birth timing. AFLP and HELLP: stabilise and deliver. Coincidental disease: treat as outside pregnancy with attention to the fetus." },
    { answer: "Bile acid level (timing of birth in ICP), gestation, evidence of liver failure (critical care, liver unit) and a rash or abnormal tests that persist after birth (not ICP)." },
  ],
  twist: {
    change: "A different woman at 33 weeks has itchy palms and soles at night, no rash, and feels well. Bile acids are 48 micromol/L and ALT is twice the upper limit. Her blood pressure, glucose, platelets and clotting are normal.",
    consequence: "This is intrahepatic cholestasis of pregnancy, not an emergency: symptom relief, exclusion of other liver disease, regular bile acid monitoring and a discussion about timing of birth. If bile acids climbed to very high levels the stillbirth risk would rise and earlier birth would be offered.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why acute fatty liver of pregnancy causes hypoglycaemia, bleeding and confusion.",
      prompt: "List the liver functions that are lost.",
      keyPoints: ["Fatty acid oxidation fails, fat accumulates in hepatocytes", "Loss of gluconeogenesis and glycogen stores", "Reduced clotting factor synthesis", "Ammonia not converted to urea"],
      model: "Failure of mitochondrial fatty acid oxidation fills hepatocytes with microvesicular fat and causes acute liver failure. Without gluconeogenesis glucose falls; without clotting factor synthesis the prothrombin time lengthens and bleeding follows; without the urea cycle ammonia accumulates and causes encephalopathy.",
      rule: "Liver failure: low glucose, long clotting time, high ammonia.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman at 34 weeks cannot sleep because her palms and soles itch. There is no rash, only scratch marks. Bile acids and ALT are raised; viral serology and ultrasound are normal.",
      prompt: "What is the diagnosis and what is the main concern?",
      keyPoints: ["Intrahepatic cholestasis of pregnancy", "Itch without rash", "Raised bile acids", "Stillbirth risk at very high bile acids", "Resolves after birth"],
      model: "Intrahepatic cholestasis of pregnancy. The mother is uncomfortable but well; the concern is the baby, with more preterm birth and, at very high bile acid levels, an increased risk of stillbirth.",
      answerLabel: "Intrahepatic cholestasis of pregnancy",
      rule: "Itch, no rash, third trimester: bile acids.",
    },
    q3: {
      kind: "investigation",
      stem: "A healthy woman at 30 weeks has routine bloods before starting a medicine. ALP is twice the non-pregnant upper limit. ALT, bilirubin, gamma-glutamyl transferase and bile acids are normal and she has no symptoms.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Placental production of ALP", why: "Correct. A normal finding in the second half of pregnancy." },
        { text: "Intrahepatic cholestasis of pregnancy", why: "Needs itch and raised bile acids.", errorType: "discrimination" },
        { text: "Bile duct stone", why: "Would usually cause pain and raise bilirubin and gamma-glutamyl transferase.", errorType: "discrimination" },
        { text: "Acute fatty liver of pregnancy", why: "Causes an unwell woman with raised transaminases, not isolated ALP.", errorType: "reading" },
        { text: "Bone metastases", why: "No reason to suspect this when the physiological explanation fits.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "The placenta makes its own ALP isoenzyme, so ALP alone is not a marker of liver disease in pregnancy.",
      rule: "Isolated ALP in pregnancy is placental.",
    },
    q4: {
      kind: "discrimination",
      stem: "A woman at 36 weeks has vomiting, abdominal pain and jaundice. Blood pressure is 132/84 mmHg with a trace of protein. Platelets are 140 x 10^9/L, glucose is 2.6 mmol/L, prothrombin time is prolonged and ammonia is raised.",
      lead: "Which diagnosis fits best?",
      options: [
        { text: "Acute fatty liver of pregnancy", why: "Correct. Hypoglycaemia, coagulopathy and raised ammonia indicate hepatic synthetic failure." },
        { text: "HELLP syndrome", why: "Expect hypertension, haemolysis and a low platelet count; hypoglycaemia and hyperammonaemia are not typical.", errorType: "discrimination" },
        { text: "Intrahepatic cholestasis of pregnancy", why: "The woman is well apart from itch; synthetic function is preserved.", errorType: "discrimination" },
        { text: "Hyperemesis gravidarum", why: "Begins in the first trimester and does not cause liver failure.", errorType: "knowledge" },
        { text: "Gilbert syndrome", why: "Causes mild isolated unconjugated hyperbilirubinaemia in a well person.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "AFLP and HELLP overlap, but low glucose, high ammonia and early coagulopathy point to AFLP. Both need stabilisation and birth.",
      rule: "Jaundice plus low glucose in late pregnancy: fatty liver.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A woman at 35 weeks has acute fatty liver of pregnancy. Her glucose has been corrected and clotting products are being given.",
      lead: "What is the definitive treatment?",
      options: [
        { text: "Prompt birth of the baby after stabilisation", why: "Correct. The liver recovers only once the pregnancy has ended." },
        { text: "Ursodeoxycholic acid and weekly bile acids", why: "This is symptomatic care for cholestasis, not treatment for liver failure.", errorType: "application" },
        { text: "Expectant management until 37 weeks", why: "Delay risks maternal and fetal death.", errorType: "sequencing" },
        { text: "Oral antiviral therapy", why: "The cause is not viral.", errorType: "knowledge" },
        { text: "Immediate caesarean before correcting clotting", why: "Stabilisation comes first to reduce catastrophic haemorrhage.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Stabilise, then deliver, with critical care support and liver unit advice.",
      rule: "Stabilise, then deliver.",
    },
  },
  levels: {
    "Late pregnancy in a susceptible woman": { beginner: "Late pregnancy puts a load on the liver" },
    "Bile salt export from hepatocytes is impaired (ICP)": { beginner: "Bile cannot leave the liver cells" },
    "Itch without a rash, palms and soles, worse at night": { beginner: "Itchy hands and feet at night, no rash" },
    "Raised serum bile acids, often raised ALT": { beginner: "Bile acids are high in the blood" },
    "Hepatocytes fill with fat and fail (AFLP)": { beginner: "Liver cells clog with fat and stop working" },
    "Endothelial injury, haemolysis and liver ischaemia (HELLP)": { beginner: "Damaged vessels break blood cells and injure the liver" },
    "Jaundice": { beginner: "Yellow eyes and skin" },
    "Hypoglycaemia, coagulopathy, encephalopathy, kidney injury": { beginner: "Low sugar, bleeding, confusion, kidney failure" },
    "Preterm birth, meconium, stillbirth": { beginner: "Risks to the baby" },
  },
  enquiry: {
    opening: "In cholestasis of pregnancy the mother only itches, yet the worry is for a baby who looks healthy on every scan until, rarely, it dies without warning.",
    questions: [
      {
        question: "How do high maternal bile acids harm a baby whose growth and monitoring look normal?",
        status: "unknown",
        answer: {
          beginner: "Bile acids pass through the placenta to the baby. At very high levels they may upset the baby's heart rhythm or tighten the blood vessels of the placenta, but nobody has proved exactly how.",
          student: "Stillbirth in ICP is typically sudden rather than preceded by growth restriction, which argues against chronic placental insufficiency. Proposed mechanisms are a bile acid-induced fetal arrhythmia and acute placental vessel constriction. Risk rises mainly at the highest bile acid concentrations.",
          advanced: "Laboratory work shows bile acids can disturb cardiomyocyte rhythm and constrict chorionic veins, but these are models. Because the event is sudden, cardiotocography and ultrasound do not predict it, which is why management relies on bile acid level and timing of birth rather than surveillance.",
        },
        discriminate: "A fetal arrhythmia mechanism predicts measurable changes in fetal cardiac conduction that track maternal bile acid levels; a placental mechanism predicts Doppler changes instead.",
        limits: "Stillbirth is rare, so studies rely on pooled observational data and bile acid levels measured at varying times.",
        claims: ["OB-JP-010"],
      },
    ],
  },
  sources: [S.rcogIcp, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-JP-010", text: "Liver test changes in normal pregnancy (raised placental ALP, lower albumin); mechanisms and features of intrahepatic cholestasis of pregnancy, acute fatty liver of pregnancy and HELLP syndrome; features that separate them; coincidental causes of jaundice including hepatitis E; fetal risks, including increased stillbirth risk when bile acids reach 100 micromol/L or more; proposed mechanisms of fetal harm. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-JP-001", text: "RCOG Green-top Guideline 43 (2022): intrahepatic cholestasis of pregnancy is graded by peak bile acids: mild 19 to 39, moderate 40 to 99 and severe 100 micromol/L or more. Care options, including timing of birth, are decided with the woman through shared decision-making, and the evidence for many aspects of care is limited.", source: "rcog-gtg43-icp", locator: "Guideline summary page", review: "unreviewed" },
    { id: "OB-JP-020", text: "Initial assessment with blood pressure, urine, glucose, liver tests, bile acids, blood count, clotting and renal function; exclusion of viral, biliary, drug and autoimmune causes; symptomatic treatment and monitoring in cholestasis, the limited role of ursodeoxycholic acid, vitamin K, and timing of birth by bile acid level; stabilisation and prompt birth for acute fatty liver and HELLP; critical care and liver unit involvement; postnatal confirmation of resolution and advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
