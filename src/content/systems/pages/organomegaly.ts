import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Organomegaly (presentation): enlarged liver, spleen or both. Fast-pass teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management not yet checked against NICE.
 */
export const organomegaly: TopicPage = {
  slug: "organomegaly",
  vignette: {
    text:
      "A 62-year-old man has felt full after small meals and had a dragging ache under his left ribs for three months. He has lost 5 kg, sweats at night and bruises easily. On examination a firm mass fills the left upper quadrant, extending towards the umbilicus. It moves down when he breathes in, has a notch on its front edge and you cannot get above it. His liver edge is just palpable.",
    question: "Which organ is enlarged, what are the likely causes, and which test comes first?",
    reveal:
      "A left upper quadrant mass that moves with breathing, has a notch and that you cannot get above is the spleen. Massive splenomegaly with weight loss, night sweats and bruising suggests a blood cancer such as chronic myeloid leukaemia or myelofibrosis (malaria and visceral leishmaniasis are the other classic causes in people from endemic areas). Start with a full blood count and blood film, then abdominal ultrasound, and refer urgently to haematology.",
  },
  summary: {
    beginner:
      "Organomegaly means an organ is bigger than it should be, most often the liver (hepatomegaly), the spleen (splenomegaly) or both. Organs enlarge when blood backs up into them, when they are filled with abnormal cells or fat, or when they work overtime fighting infection or clearing damaged blood cells. Finding which organ is big and what else is going on points to the cause.",
    student:
      "Mechanisms: congestion (right heart failure, Budd-Chiari and constrictive pericarditis for the liver; portal hypertension for the spleen), infiltration (fatty liver, metastases, lymphoma, leukaemia, myeloproliferative disorders, amyloid, haemochromatosis, storage disorders), reactive or immune hyperplasia (infection: Epstein-Barr virus (EBV), hepatitis, endocarditis, malaria; autoimmune disease) and increased work (haemolysis, extramedullary haematopoiesis). Massive splenomegaly: chronic myeloid leukaemia (CML), myelofibrosis, malaria, visceral leishmaniasis. Spleen versus kidney: the spleen has a notch, moves towards the right iliac fossa on inspiration, is dull to percussion and you cannot get above it; the kidney is ballotable and you can get above it. First tests: FBC and blood film, LFTs, U&E, clotting, inflammatory markers, then abdominal ultrasound.",
    advanced:
      "Palpation is insensitive for mild splenomegaly, and a palpable liver edge may reflect a low-lying normal liver (hyperinflated chest, Riedel lobe) rather than enlargement, so the span by percussion and ultrasound measurement are more reliable. Hypersplenism (cytopenias from pooling and destruction) can occur with any cause and does not itself identify one.",
  },
  normal: {
    beginner: "The liver sits under the right ribs and the spleen under the left. Normally you can barely feel the liver and cannot feel the spleen.",
    student:
      "The liver span is normally around the width of a hand in the mid-clavicular line; its edge may just be felt at the costal margin on deep inspiration. The spleen lies under the left 9th to 11th ribs and must enlarge considerably before it is palpable. It filters old red cells, mounts immune responses and pools some platelets.",
    advanced: "The spleen enlarges along its long axis towards the right iliac fossa because the phrenicocolic ligament and costal margin direct it.",
  },
  keyPoints: [
    "Decide which organ: liver, spleen, kidney or another mass.",
    "Spleen: notch, moves down on inspiration, cannot get above it, dull to percussion.",
    "Massive splenomegaly: CML, myelofibrosis, malaria, visceral leishmaniasis.",
    "Fever in a returning traveller with splenomegaly: malaria until proven otherwise.",
    "First tests: FBC and blood film, LFTs, then abdominal ultrasound.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Liver and spleen sit under the ribs and filter blood",
      why: {
        beginner: "Both organs handle a lot of blood and are usually tucked under the ribs.",
        student: "The liver receives portal and arterial blood; the spleen filters old cells and mounts immune responses. Both enlarge when their blood flow, contents or workload change.",
      },
      claims: ["CVP-ORG-010"],
    },
    {
      id: "congest",
      kind: "process",
      label: "Congestion: right heart failure or portal hypertension",
      from: [{ id: "normal", verb: "enlarges when blood backs up in", type: "causes" }],
      why: {
        beginner: "Blood cannot drain away easily, so the organ swells with it.",
        student: "Right heart failure, constrictive pericarditis or Budd-Chiari syndrome congest the liver (tender, may pulsate with tricuspid regurgitation); portal hypertension from cirrhosis enlarges the spleen.",
      },
      claims: ["CVP-ORG-010"],
    },
    {
      id: "infiltrate",
      kind: "process",
      label: "Infiltration: fat, tumour, abnormal blood cells, deposits",
      from: [{ id: "normal", verb: "enlarges when filled in", type: "causes" }],
      why: {
        beginner: "The organ fills up with fat, cancer cells or abnormal proteins.",
        student: "Liver: fatty liver disease, metastases, hepatocellular carcinoma, haemochromatosis, amyloid. Spleen and liver: lymphoma, leukaemia, myeloproliferative neoplasms (CML, myelofibrosis), storage disorders.",
      },
      claims: ["CVP-ORG-010"],
    },
    {
      id: "infect",
      kind: "process",
      label: "Infection and inflammation: reactive enlargement",
      from: [{ id: "normal", verb: "enlarges when activated in", type: "causes" }],
      predict: "A 19-year-old with sore throat, fever and a palpable spleen asks if he can play rugby next week. What do you advise and why?",
      why: {
        beginner: "Fighting an infection makes the organ busier and bigger.",
        student: "EBV (glandular fever), viral hepatitis, cytomegalovirus, infective endocarditis, malaria, visceral leishmaniasis, tuberculosis; autoimmune disease such as lupus or rheumatoid arthritis (Felty syndrome).",
      },
      claims: ["CVP-ORG-010"],
    },
    {
      id: "haem",
      kind: "process",
      label: "Extra work clearing or making blood cells",
      from: [{ id: "normal", verb: "enlarges with extra work in", type: "causes" }],
      why: {
        beginner: "The spleen grows when it has to remove many damaged red cells or make blood cells itself.",
        student: "Haemolytic anaemias (hereditary spherocytosis, thalassaemia, autoimmune haemolysis) and extramedullary haematopoiesis when the marrow fails (myelofibrosis).",
      },
      claims: ["CVP-ORG-010"],
    },
    {
      id: "exam",
      kind: "sign",
      label: "Notched mass moving down on breathing: spleen, not kidney",
      from: [
        { id: "infiltrate", verb: "is found as", type: "reveals" },
        { id: "infect", verb: "is found as", type: "reveals" },
        { id: "haem", verb: "is found as", type: "reveals" },
      ],
      why: {
        beginner: "Careful feeling and tapping tells the spleen from the kidney and the liver.",
        student: "Spleen: notch, cannot get above, enlarges towards the right iliac fossa, dull to percussion, not ballotable. Kidney: ballotable, can get above, resonant over it. Liver: right upper quadrant, moves with breathing, cannot get above. Associated signs: lymphadenopathy, jaundice, stigmata of chronic liver disease, raised JVP.",
      },
      claims: ["CVP-ORG-010"],
    },
    {
      id: "film",
      kind: "lab",
      label: "Blood count, film and ultrasound point to the cause",
      from: [{ id: "exam", verb: "is explained by", type: "reveals" }],
      why: {
        beginner: "A blood test and a scan show which disease is behind it.",
        student: "Very high white count with left shift (CML), teardrop cells and leucoerythroblastic film (myelofibrosis), atypical lymphocytes (EBV), parasites on thick and thin films (malaria), spherocytes or reticulocytosis (haemolysis); ultrasound measures size and shows liver texture, focal lesions and portal flow.",
      },
      claims: ["CVP-ORG-010", "CVP-ORG-020"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Splenic rupture after minor injury",
      from: [{ id: "infect", verb: "makes the spleen fragile, risking", type: "risk" }],
      why: {
        beginner: "A large, soft spleen can tear with a small knock and bleed heavily.",
        student: "Especially in EBV; presents with left upper quadrant or shoulder-tip pain and shock. Advise avoiding contact sport while the spleen is enlarged.",
      },
      claims: ["CVP-ORG-010", "CVP-ORG-020"],
    },
    {
      id: "hypersplen",
      kind: "complication",
      label: "Hypersplenism: low blood counts",
      from: [{ id: "congest", verb: "in a large spleen leads to", type: "risk" }],
      why: {
        beginner: "A big spleen traps and destroys too many blood cells, so counts fall.",
        student: "Pooling and destruction cause thrombocytopenia, leucopenia and anaemia, for example in portal hypertension.",
      },
      claims: ["CVP-ORG-010"],
    },
  ],
  mindMap: [
    { label: "Hepatomegaly", items: ["Fatty liver disease", "Right heart failure", "Metastases, hepatocellular carcinoma", "Viral or alcohol-related hepatitis", "Haemochromatosis", "Budd-Chiari syndrome"] },
    { label: "Splenomegaly", items: ["Portal hypertension", "EBV and other infection", "Haemolytic anaemia", "Lymphoma and leukaemia", "Myeloproliferative neoplasms"] },
    { label: "Massive splenomegaly", items: ["Chronic myeloid leukaemia", "Myelofibrosis", "Malaria", "Visceral leishmaniasis"] },
    { label: "Hepatosplenomegaly", items: ["Lymphoma, leukaemia", "Chronic liver disease with portal hypertension", "EBV, CMV, hepatitis", "Amyloid, storage disorders"] },
    { label: "Red flags", items: ["Weight loss and night sweats", "Abnormal blood count or film", "Fever after travel", "Jaundice", "Left upper quadrant pain with shock"] },
    { label: "Key tests", items: ["FBC and blood film", "LFTs, clotting, albumin", "Malaria films if travelled", "Abdominal ultrasound", "CT or biopsy by specialist"] },
  ],
  presentation: {
    symptoms: [
      { text: "Early satiety and left upper quadrant dragging pain", node: "exam", presents: ["abdominal-mass", "abdominal-pain"] },
      { text: "Weight loss, night sweats, fever", node: "infiltrate", presents: ["weight-loss", "night-sweats", "fever"] },
      { text: "Bruising, fatigue, infections", node: "hypersplen", presents: ["bruising", "fatigue"] },
      { text: "Travel to a malaria area, sore throat, alcohol use", node: "infect", presents: ["sore-throat"] },
      { text: "Breathlessness and ankle swelling", node: "congest", presents: ["breathlessness", "peripheral-oedema-and-ankle-swelling"] },
    ],
    signs: [
      { text: "Mass with a notch, moving towards the right iliac fossa: spleen", node: "exam", claims: ["CVP-ORG-010"] },
      { text: "Lymphadenopathy", node: "infiltrate", presents: ["lymphadenopathy"] },
      { text: "Jaundice, spider naevi, ascites, caput medusae", node: "congest", presents: ["jaundice", "abdominal-distension"] },
      { text: "Raised JVP, tender pulsatile liver", node: "congest" },
      { text: "Pallor", node: "haem", presents: ["pallor-of-the-skin-and-conjunctiva", "anaemia-presentation"] },
    ],
    labs: [
      { text: "Abnormal blood film: blasts, left shift, teardrop cells, parasites, atypical lymphocytes", node: "film", claims: ["CVP-ORG-020"] },
      { text: "Pancytopenia: hypersplenism or marrow infiltration", node: "hypersplen" },
      { text: "Deranged LFTs and low albumin", node: "congest" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "FBC and blood film",
        shows: {
          beginner: "Counts the blood cells and looks at them under the microscope.",
          student: "Leukaemia, myeloproliferative disease, haemolysis, atypical lymphocytes and cytopenias.",
        },
        node: "film",
        claims: ["CVP-ORG-001", "CVP-ORG-020"],
      },
      { test: "LFTs, clotting, albumin, U&E, LDH, CRP; reticulocytes and bilirubin if haemolysis suspected", shows: "Liver function, cell turnover and inflammation.", node: "congest", claims: ["CVP-ORG-020"] },
      { test: "Thick and thin blood films (or rapid antigen test) urgently if travelled to a malaria area", shows: "Malaria parasites.", node: "infect", claims: ["CVP-ORG-002", "CVP-ORG-020"] },
    ],
    confirmatory: [
      { test: "Abdominal ultrasound with Doppler", shows: "Organ size, liver texture, focal lesions, portal and hepatic vein flow, ascites.", node: "exam", claims: ["CVP-ORG-020"] },
      { test: "Monospot or EBV serology, hepatitis serology, liver screen as indicated", shows: "Infective and chronic liver causes.", node: "infect", claims: ["CVP-ORG-003", "CVP-ORG-020"] },
    ],
    definitive: [
      { test: "Specialist tests: CT, bone marrow biopsy, BCR-ABL testing, lymph node or liver biopsy", shows: "Confirms lymphoma, leukaemia, myeloproliferative neoplasm or infiltrative liver disease.", node: "infiltrate", claims: ["CVP-ORG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Left upper quadrant pain with shock: treat as splenic rupture (ABCDE, major haemorrhage protocol, urgent surgical review)", claims: ["CVP-ORG-020"] },
      { action: "Fever after travel to a malaria area: same-day malaria testing and treatment", claims: ["CVP-ORG-002", "CVP-ORG-020"] },
      { action: "Blasts on film or severe cytopenias: same-day haematology discussion", claims: ["CVP-ORG-001", "CVP-ORG-020"] },
    ],
    firstLine: [
      { action: "Suspected haematological cancer (unexplained splenomegaly, abnormal film, B symptoms): urgent suspected cancer referral to haematology", claims: ["CVP-ORG-001", "CVP-ORG-020"] },
      { action: "EBV with splenomegaly: supportive care and advice to avoid contact sport until the spleen has returned to normal", claims: ["CVP-ORG-003", "CVP-ORG-020"] },
      { action: "Hepatomegaly with abnormal LFTs or a focal lesion: liver screen and hepatology or urgent cancer referral as indicated", claims: ["CVP-ORG-020"] },
    ],
    definitive: [
      { action: "Treat the cause: for example tyrosine kinase inhibitor for CML, management of heart failure or cirrhosis, antimalarials", claims: ["CVP-ORG-020"] },
      { action: "Splenectomy or hyposplenism: vaccinations (pneumococcal, meningococcal, Haemophilus influenzae type b, annual influenza), antibiotic prophylaxis advice and an alert card", claims: ["CVP-ORG-020"] },
    ],
    escalation: [
      { action: "Severe malaria, suspected acute leukaemia, decompensated liver disease or splenic rupture: admission and specialist care", claims: ["CVP-ORG-020"] },
    ],
  },
  reasoning: [
    { answer: "The liver and spleen handle large blood flows under the ribs and are normally barely palpable." },
    { answer: "They enlarge from congestion, infiltration, reactive hyperplasia or extra work clearing or making blood cells." },
    { answer: "Pressure symptoms, low counts from hypersplenism, and rupture of a fragile spleen." },
    { answer: "A mass under the ribs, early satiety, with clues such as weight loss, fever, jaundice or bruising." },
    { answer: "Most likely: fatty liver, alcohol-related liver disease, heart failure, EBV, portal hypertension. Most dangerous: leukaemia, lymphoma, metastatic cancer, malaria, splenic rupture." },
    { answer: "Weight loss, night sweats, abnormal film, fever after travel, jaundice, left upper quadrant pain with shock." },
    { answer: "Identify the organ, find the mechanism with blood film and ultrasound, refer to the right specialist at the right speed." },
    { answer: "Travel history means malaria films today; blasts mean same-day haematology; trauma with an enlarged spleen means think rupture." },
  ],
  twist: {
    change: "Instead, the patient is a 24-year-old who returned from Ghana ten days ago with fever, rigors and a just-palpable spleen.",
    consequence: "Malaria is now the leading diagnosis. Send urgent thick and thin films (or a rapid antigen test) and repeat if negative; falciparum malaria can become severe within hours.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how cirrhosis causes splenomegaly and a low platelet count.",
      prompt: "Follow the blood from the spleen to the liver.",
      keyPoints: ["Scarred liver resists portal flow", "Portal venous pressure rises", "Splenic vein drains into the portal system so the spleen congests", "Enlarged spleen pools and destroys platelets", "Reduced liver thrombopoietin adds to thrombocytopenia"],
      model: "Fibrosis in cirrhosis resists portal blood flow, raising portal venous pressure. The splenic vein drains into the portal vein, so the spleen becomes congested and enlarged. A large spleen pools and destroys platelets (hypersplenism), and the failing liver makes less thrombopoietin, so the platelet count falls.",
      rule: "Portal hypertension, big spleen, low platelets.",
    },
    q2: {
      kind: "recognition",
      stem: "A man with glandular fever and a palpable spleen is tackled during a rugby match and develops left shoulder-tip pain, pallor and a heart rate of 130.",
      prompt: "What has happened and what is the first step?",
      keyPoints: ["Splenomegaly from EBV", "Splenic rupture", "Haemorrhagic shock", "ABCDE, major haemorrhage protocol, urgent surgical review"],
      model: "Splenic rupture with haemorrhage (shoulder-tip pain from diaphragmatic irritation). Resuscitate with ABCDE, activate the major haemorrhage protocol and get urgent surgical review.",
      answerLabel: "Splenic rupture",
      rule: "Big spleen plus trauma plus shock: rupture.",
    },
    q3: {
      kind: "discrimination",
      stem: "A left upper quadrant mass is ballotable, you can get above it, and it is resonant to percussion over its front.",
      lead: "Which organ is it most likely to be?",
      options: [
        { text: "Left kidney", why: "Correct. Ballotable, can get above it, overlying bowel makes it resonant." },
        { text: "Spleen", why: "You cannot get above the spleen; it is dull and has a notch.", errorType: "discrimination" },
        { text: "Left lobe of liver", why: "Continuous with the liver in the right upper quadrant and epigastrium.", errorType: "discrimination" },
        { text: "Stomach", why: "Not usually a palpable firm mass.", errorType: "knowledge" },
        { text: "Descending colon", why: "Lies lower and is not ballotable.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Ballotable, can get above and resonant: kidney. Notch, cannot get above and dull: spleen.",
      rule: "Can get above and ballotable: kidney.",
    },
    q4: {
      kind: "investigation",
      stem: "A 66-year-old has massive splenomegaly, weight loss and a white cell count of 150 x 10^9/L.",
      lead: "Which test most directly confirms the likely diagnosis?",
      options: [
        { text: "Testing for the BCR-ABL fusion gene (Philadelphia chromosome)", why: "Correct. Confirms chronic myeloid leukaemia." },
        { text: "Monospot test", why: "EBV does not cause a white count this high or massive splenomegaly in this age group.", errorType: "discrimination" },
        { text: "Liver biopsy", why: "The problem is in the blood and marrow.", errorType: "application" },
        { text: "Hepatitis serology", why: "Does not explain a very high white count.", errorType: "reading" },
        { text: "Echocardiogram", why: "Not relevant to a myeloproliferative picture.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Massive splenomegaly with a very high white count and left shift suggests CML; BCR-ABL confirms it and predicts response to tyrosine kinase inhibitors.",
      rule: "Huge spleen, huge white count: CML, test BCR-ABL.",
    },
    q5: {
      kind: "management",
      stem: "A 20-year-old with confirmed glandular fever has a palpable spleen and feels better. He wants to return to football.",
      lead: "What is the best advice?",
      options: [
        { text: "Avoid contact sport until the spleen has returned to normal size", why: "Correct. Reduces the risk of splenic rupture." },
        { text: "Return to sport now that he feels well", why: "Feeling well does not mean the spleen has shrunk.", errorType: "application" },
        { text: "Elective splenectomy", why: "Not indicated.", errorType: "knowledge" },
        { text: "Start amoxicillin", why: "Not indicated, and amoxicillin often causes a rash in EBV.", errorType: "knowledge" },
        { text: "Oral corticosteroids for the spleen", why: "Not used for uncomplicated splenomegaly.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The enlarged spleen in EBV is fragile; avoid contact sport and heavy lifting until it has returned to normal.",
      rule: "EBV spleen: no contact sport.",
    },
  },
  levels: {
    "Liver and spleen sit under the ribs and filter blood": { beginner: "Liver and spleen handle lots of blood" },
    "Congestion: right heart failure or portal hypertension": { beginner: "Blood backs up into the organ" },
    "Infiltration: fat, tumour, abnormal blood cells, deposits": { beginner: "The organ fills with abnormal material" },
    "Infection and inflammation: reactive enlargement": { beginner: "The organ swells fighting infection" },
    "Extra work clearing or making blood cells": { beginner: "The spleen works overtime" },
    "Notched mass moving down on breathing: spleen, not kidney": { beginner: "Feeling which organ it is" },
    "Blood count, film and ultrasound point to the cause": { beginner: "Blood tests and a scan" },
    "Splenic rupture after minor injury": { beginner: "A big spleen can tear" },
    "Hypersplenism: low blood counts": { beginner: "A big spleen lowers blood counts" },
  },
  enquiry: {
    opening: "In myelofibrosis the spleen can grow enormous while the bone marrow fails, as if blood production had moved house.",
    questions: [
      {
        question: "Why does the spleen take over blood cell production when the marrow fails?",
        status: "established",
        answer: {
          beginner: "Before birth the spleen and liver made blood cells; when the marrow is scarred, they partly take on that job again.",
          student: "Extramedullary haematopoiesis: fetal sites of blood production (spleen and liver) are repopulated by circulating stem cells when the marrow becomes fibrotic, enlarging these organs.",
          advanced: "In myelofibrosis abnormal clonal stem and progenitor cells (often with JAK2, CALR or MPL mutations) leave the scarred marrow and settle in the spleen. Why some patients develop massive splenomegaly and others do not is less clear.",
        },
        discriminate: "Comparing the clonal mutations in splenic and marrow cells shows whether the spleen is colonised by the same abnormal clone.",
        limits: "Splenic tissue is rarely sampled in life, so much of the evidence comes from blood and marrow studies.",
        claims: ["CVP-ORG-010"],
      },
    ],
  },
  sources: [S.cksIM, S.cksMalaria, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-ORG-010", text: "Normal liver and spleen anatomy and function; mechanisms of organomegaly (congestion, infiltration, reactive hyperplasia, haemolysis and extramedullary haematopoiesis); causes of hepatomegaly, splenomegaly, massive splenomegaly and hepatosplenomegaly; examination features distinguishing spleen, kidney and liver; blood film features; splenic rupture in EBV; hypersplenism and portal hypertension; clonal mutations in myelofibrosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-ORG-001", text: "NICE NG12 (updated April 2026): in adults with pallor, persistent fatigue, unexplained fever, unexplained persistent or recurrent infection, generalised lymphadenopathy, unexplained bruising, bleeding or petechiae, or hepatosplenomegaly, consider a very urgent (within 48 hours) full blood count. Refer children and young people for immediate specialist assessment if they have unexplained petechiae or hepatosplenomegaly, and offer a very urgent full blood count for pallor, persistent fatigue, unexplained fever, persistent infection, generalised lymphadenopathy, persistent or unexplained bone pain, or unexplained bruising or bleeding.", source: "nice-ng12", locator: "Recommendations 1.10.1 to 1.10.3", review: "unreviewed" },
    { id: "CVP-ORG-002", text: "Malaria is Plasmodium infection of red cells spread by female Anopheles mosquitoes: falciparum causes most deaths; vivax and ovale have dormant liver stages causing relapse months or years later; malariae can persist; knowlesi can be severe. Suspect malaria in anyone unwell or febrile who has visited an endemic area, whatever their chemoprophylaxis; it is often misdiagnosed as a viral illness, influenza, gastroenteritis or hepatitis, and absence of fever does not exclude it. Severe features: impaired consciousness, seizures, prostration, renal impairment, acidosis, hypoglycaemia, respiratory distress, severe anaemia, bleeding, shock and haemoglobinuria. Admit immediately for suspected severe or complicated malaria, suspected falciparum, pregnancy, children and people over 65; discuss all others urgently with infectious diseases. All cases are notifiable.", source: "nice-cks-malaria", locator: "CKS Malaria: Summary", review: "unreviewed" },
    { id: "CVP-ORG-003", text: "Infectious mononucleosis is caused by Epstein-Barr virus in 80 to 90% of cases, spread by saliva, with an incubation of about 4 to 7 weeks; it is most common at 15 to 24 years and usually self-limiting over 2 to 4 weeks. Complications include hepatitis, airway obstruction, splenic rupture, sepsis, prolonged fatigue and lymphoproliferative cancers. Test with EBV serology in children under 12, the immunocompromised or when rapid diagnosis is needed; otherwise full blood count with differential and a heterophile antibody (monospot) test in the second week. Consider CMV, HIV and toxoplasma testing, and liver function tests if severe or a liver complication is suspected. Emergency admission for serious complications; analgesia, antipyretics, hydration, rest and hygiene; avoid heavy lifting and contact or collision sport for 3 weeks after symptom onset.", source: "nice-cks-infectious-mononucleosis-glandular-fever", locator: "CKS Infectious mononucleosis: Summary", review: "unreviewed" },
    { id: "CVP-ORG-020", text: "FBC and blood film; LFTs, clotting, albumin, U&E, LDH, CRP and haemolysis screen; urgent malaria films or antigen test after travel; abdominal ultrasound with Doppler; EBV, hepatitis serology and liver screen; specialist CT, marrow biopsy, BCR-ABL and tissue biopsy; resuscitation for splenic rupture; same-day haematology for blasts or severe cytopenias; urgent suspected cancer referral; avoiding contact sport in EBV splenomegaly; hepatology referral; cause-specific treatment; vaccination, antibiotic advice and alert card after splenectomy; admission for severe malaria, acute leukaemia, decompensated liver disease or rupture. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
