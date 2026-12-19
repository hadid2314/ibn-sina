import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Liver abscess. Teaching draft, not clinically reviewed.
 * No NICE guideline covers liver abscess; all clinical content is textbook teaching awaiting verification.
 */
export const liverAbscess: TopicPage = {
  slug: "liver-abscess",
  vignette: {
    text:
      "A 67-year-old man with type 2 diabetes, who had gallstones removed from his bile duct 3 weeks ago, has had 10 days of fevers, night sweats and a dull ache under his right ribs. He is not jaundiced. His white cell count and CRP are high and his ALP is raised. An ultrasound shows a 6 cm complex fluid-filled area in the right lobe of the liver.",
    question: "How do bacteria from the bile ducts end up as a pocket of pus inside the liver?",
    reveal:
      "Pyogenic liver abscess, probably biliary in origin. Bacteria ascend the bile ducts (or arrive through the portal vein from the bowel), the immune response walls them off and liver tissue liquefies into pus. Fever with right upper quadrant pain is typical; jaundice is not always present. Take blood cultures, give broad-spectrum antibiotics and drain larger abscesses under imaging guidance. Look for the source.",
  },
  summary: {
    beginner:
      "A liver abscess is a pocket of pus inside the liver. It causes fever, sweats and pain under the right ribs. It is treated with antibiotics and often by draining the pus with a needle.",
    student:
      "Pyogenic liver abscess arises from biliary infection (commonest), portal spread from intra-abdominal infection (appendicitis, diverticulitis), haematogenous spread, direct extension or trauma; often polymicrobial (Escherichia coli, Klebsiella, streptococci, anaerobes). Risks: diabetes, biliary disease and intervention, malignancy, older age. Amoebic abscess (Entamoeba histolytica) follows travel to or residence in endemic areas. Fever, right upper quadrant pain, raised inflammatory markers and ALP; ultrasound or CT confirms. Blood cultures, antibiotics and percutaneous drainage of larger collections; treat the source. Amoebic abscess is treated with metronidazole and a luminal agent.",
    advanced:
      "Hypervirulent Klebsiella pneumoniae can cause liver abscess with metastatic infection (eye, brain), especially in people with diabetes. In older patients with no biliary source, colorectal cancer has been reported as an underlying portal source.",
  },
  normal: {
    beginner: "The liver filters blood coming from the gut and sends bile down to the bowel.",
    student:
      "The liver receives portal venous blood from the gut, which carries some bacteria cleared by Kupffer cells. Bile flows away from the liver, and the sphincter of Oddi limits reflux from the duodenum.",
    advanced: "Obstruction or instrumentation of the biliary tree removes the protection of forward flow.",
  },
  keyPoints: [
    "Fever plus right upper quadrant pain: consider liver abscess.",
    "Biliary disease is the commonest source; also portal spread from the bowel.",
    "Ultrasound or CT confirms; take blood cultures.",
    "Antibiotics plus drainage of larger abscesses.",
    "Travel to an endemic area: think amoebic abscess.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Bacteria reach the liver",
      why: {
        beginner: "Germs travel up the bile ducts or come from an infection in the bowel through the blood.",
        student: "Ascending biliary infection, portal spread from appendicitis or diverticulitis, haematogenous, contiguous or traumatic.",
      },
      claims: ["GI-LA-010"],
    },
    {
      id: "host",
      kind: "trigger",
      label: "Reduced defences",
      why: "Diabetes, malignancy, biliary obstruction or stents, older age.",
      claims: ["GI-LA-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Infection, inflammation and liquefaction",
      from: [
        { id: "source", verb: "seeds bacteria, triggering", type: "causes" },
        { id: "host", verb: "allows", type: "worsens" },
      ],
      predict: "What would a raised ALP tell you about where in the liver the problem lies?",
      why: "Neutrophils and enzymes liquefy tissue; a wall forms around the pus.",
      claims: ["GI-LA-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Fever, rigors, sweats, malaise",
      from: [{ id: "inflammation", verb: "releases cytokines causing", type: "causes" }],
      why: "Often subacute over days to weeks.",
      claims: ["GI-LA-010"],
    },
    {
      id: "pain",
      kind: "sign",
      label: "Right upper quadrant pain and tender liver",
      from: [{ id: "inflammation", verb: "stretches the liver capsule causing", type: "causes" }],
      why: "May cause right shoulder-tip pain or a pleural effusion.",
      claims: ["GI-LA-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "Raised white cells, CRP and ALP; low albumin",
      from: [{ id: "inflammation", verb: "is reflected in", type: "reveals" }],
      why: "Blood cultures are often positive.",
      claims: ["GI-LA-010"],
    },
    {
      id: "rupture",
      kind: "complication",
      label: "Rupture, sepsis, metastatic infection",
      from: [{ id: "inflammation", verb: "if untreated can cause", type: "worsens" }],
      why: "Peritonitis, empyema, septic shock.",
      claims: ["GI-LA-010"],
    },
  ],
  mindMap: [
    { label: "Sources", items: ["Biliary", "Portal (appendicitis, diverticulitis)", "Haematogenous", "Contiguous", "Trauma", "Amoebic"] },
    { label: "Organisms", items: ["E coli", "Klebsiella", "Streptococci", "Anaerobes", "Entamoeba histolytica"] },
    { label: "Tests", items: ["Blood cultures", "LFTs, FBC, CRP", "Ultrasound", "CT", "Aspirate culture", "Amoebic serology"] },
    { label: "Treatment", items: ["IV antibiotics", "Percutaneous drainage", "Treat source", "Metronidazole plus luminal agent for amoebic"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever, rigors and night sweats", node: "fever", claims: ["GI-LA-010"] },
      { text: "Right upper quadrant pain", node: "pain", presents: ["abdominal-pain"] },
      { text: "Weight loss and malaise in subacute cases", node: "fever", presents: ["weight-loss"] },
    ],
    signs: [
      { text: "Tender enlarged liver", node: "pain", presents: ["organomegaly"], claims: ["GI-LA-010"] },
      { text: "Jaundice in some, especially with biliary obstruction", node: "source", presents: ["jaundice"] },
    ],
    labs: [
      { text: "Raised white cells, CRP and ALP; low albumin; positive blood cultures", node: "labs", claims: ["GI-LA-010"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Blood cultures, FBC, CRP, LFTs",
        shows: {
          beginner: "Blood tests show infection and which germ may be causing it.",
          student: "Take blood cultures before antibiotics where possible; ALP often raised.",
        },
        node: "labs",
        claims: ["GI-LA-010"],
      },
      { test: "Abdominal ultrasound", shows: "Fluid-filled or complex lesion in the liver.", node: "inflammation", claims: ["GI-LA-010"] },
    ],
    confirmatory: [
      { test: "CT abdomen with contrast", shows: "Size, number and source (biliary, colonic).", node: "source" },
    ],
    definitive: [
      { test: "Aspirate culture; amoebic serology if travel", shows: "Organism and sensitivities.", node: "source", claims: ["GI-LA-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sepsis care: blood cultures, broad-spectrum IV antibiotics per local guidance", claims: ["GI-LA-010"] },
    ],
    firstLine: [
      { action: "Image-guided percutaneous aspiration or drainage of larger abscesses", claims: ["GI-LA-010"] },
    ],
    definitive: [
      { action: "Prolonged antibiotic course guided by culture and imaging response", claims: ["GI-LA-010"] },
      { action: "Treat the source: biliary drainage, appendix or colon", claims: ["GI-LA-010"] },
    ],
    escalation: [
      { action: "Surgery if drainage fails or for rupture; amoebic abscess: metronidazole then a luminal agent", claims: ["GI-LA-010"] },
    ],
  },
  reasoning: [
    { answer: "Portal blood and bile flow normally protect the liver from infection." },
    { answer: "Biliary obstruction or bowel infection seeds bacteria into the liver." },
    { answer: "Inflammation, liquefaction and a walled-off collection." },
    { answer: "Fever, right upper quadrant pain, raised ALP, recent biliary procedure or diabetes." },
    { answer: "Cholangitis, cholecystitis, hepatoma, infected cyst, amoebic abscess." },
    { answer: "Sepsis, rupture and metastatic infection are dangers." },
    { answer: "Antibiotics, drainage and source control." },
    { answer: "Always look for the source, including the colon in older people." },
  ],
  twist: {
    change: "A 35-year-old who returned from South Asia 2 months ago has fever and a single right lobe liver abscess.",
    consequence: "Consider amoebic liver abscess: amoebic serology and metronidazole followed by a luminal agent.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a blocked bile duct can lead to a liver abscess.",
      prompt: "Think of flow and bacteria.",
      keyPoints: ["Obstruction stops forward bile flow", "Bacteria ascend", "Infection inside the liver", "Neutrophils liquefy tissue into pus"],
      model: "Obstruction stops forward bile flow so bacteria ascend from the bowel. Infection reaches the liver, neutrophils and enzymes liquefy tissue, and a walled-off collection of pus forms.",
      rule: "Stagnant bile, ascending bacteria, pus.",
    },
    q2: {
      kind: "recognition",
      stem: "A diabetic man has 2 weeks of fever and right upper quadrant pain; ultrasound shows a complex liver lesion.",
      prompt: "What is it?",
      keyPoints: ["Pyogenic liver abscess", "Blood cultures", "Antibiotics", "Drainage"],
      model: "Pyogenic liver abscess. Blood cultures, IV antibiotics and image-guided drainage.",
      answerLabel: "Pyogenic liver abscess",
      rule: "Fever plus liver collection: abscess.",
    },
    q3: {
      kind: "investigation",
      stem: "Suspected liver abscess.",
      lead: "First imaging?",
      options: [
        { text: "Abdominal ultrasound", why: "Correct." },
        { text: "Chest X-ray only", why: "May show an effusion but not the abscess.", errorType: "knowledge" },
        { text: "Barium enema", why: "Not relevant.", errorType: "knowledge" },
        { text: "Upper GI endoscopy", why: "Not relevant.", errorType: "knowledge" },
        { text: "No imaging, treat empirically", why: "Need to confirm and plan drainage.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Ultrasound is quick and can guide drainage.",
      rule: "Liver collection: ultrasound.",
    },
    q4: {
      kind: "management",
      stem: "A 7 cm pyogenic liver abscess.",
      lead: "Management?",
      options: [
        { text: "IV antibiotics and percutaneous drainage", why: "Correct." },
        { text: "Oral antibiotics for 3 days", why: "Too short.", errorType: "threshold" },
        { text: "Steroids", why: "Not indicated.", errorType: "knowledge" },
        { text: "Watch and wait", why: "Risk of rupture and sepsis.", errorType: "application" },
        { text: "Liver transplant", why: "Not indicated.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Larger abscesses usually need drainage as well as antibiotics.",
      rule: "Big pus pocket: drain it.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which feature points to amoebic rather than pyogenic liver abscess?",
      lead: "Choose one.",
      options: [
        { text: "Recent residence in an endemic area", why: "Correct." },
        { text: "Recent ERCP", why: "Suggests pyogenic.", errorType: "discrimination" },
        { text: "Multiple small abscesses", why: "More typical of pyogenic.", errorType: "discrimination" },
        { text: "Positive blood cultures for E coli", why: "Pyogenic.", errorType: "reading" },
        { text: "Diabetes", why: "Risk for pyogenic.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Amoebic abscess follows exposure to Entamoeba histolytica.",
      rule: "Travel history matters.",
    },
  },
  levels: {
    "Bacteria reach the liver": { beginner: "Germs get into the liver" },
    "Reduced defences": { beginner: "Weaker defences" },
    "Infection, inflammation and liquefaction": { beginner: "Infection turns liver tissue into pus" },
    "Fever, rigors, sweats, malaise": { beginner: "Fever and sweats" },
    "Right upper quadrant pain and tender liver": { beginner: "Pain under the right ribs" },
    "Raised white cells, CRP and ALP; low albumin": { beginner: "Blood tests show infection" },
    "Rupture, sepsis, metastatic infection": { beginner: "It can burst or spread" },
  },
  enquiry: {
    opening: "Some people with a liver abscess have no obvious source. Is something hidden?",
    questions: [
      {
        question: "Should everyone with a cryptogenic liver abscess have a colonoscopy?",
        status: "debated",
        answer: {
          beginner: "Doctors debate whether to look inside the bowel when no cause is found.",
          student: "Some studies link Klebsiella liver abscess to colorectal neoplasia, but practice varies.",
          advanced: "Most evidence comes from East Asian cohorts; whether it applies elsewhere is uncertain.",
        },
        discriminate: "Would a UK cohort show more colorectal cancer after cryptogenic liver abscess than in matched controls?",
        limits: "Different organisms and populations; detection bias from extra investigation.",
        claims: ["GI-LA-010"],
      },
    ],
  },
  sources: [S.textbook],
  claims: [
    { id: "GI-LA-010", text: "Routes of infection, organisms and risk factors for pyogenic and amoebic liver abscess, presentation, blood tests, ultrasound and CT, antibiotics, percutaneous drainage, source control, amoebic treatment, colorectal association. No NICE guideline covers liver abscess; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
