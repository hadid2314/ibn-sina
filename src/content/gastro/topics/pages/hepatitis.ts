import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Hepatitis (viral, autoimmune, alcohol-related). Teaching draft, not clinically reviewed.
 * NICE CKS Hepatitis B (revised September 2024) and Hepatitis C (revised May 2025) read on 2026-12-17.
 * Hepatitis A, E and autoimmune hepatitis rest on textbook teaching (check pending).
 */
export const hepatitis: TopicPage = {
  slug: "hepatitis",
  vignette: {
    text:
      "A 31-year-old man has felt tired and achy for a week, with nausea and a dull ache under his right ribs. Today his eyes are yellow and his urine is dark. He had unprotected sex with a new partner 2 months ago. His ALT is 1,850 IU/L, bilirubin 96 micromol/L and ALP only mildly raised.",
    question: "Why is the ALT so much higher than the ALP, and what does that say about where the damage is?",
    reveal:
      "A hepatitic pattern: injury to the hepatocytes themselves releases ALT; the bile ducts are not the main problem. Acute hepatitis B fits the timing and exposure, confirmed by HBsAg and IgM anti-HBc. Most adults clear it; a few develop chronic infection. Refer to a liver specialist and notify the health protection team.",
  },
  summary: {
    beginner:
      "Hepatitis means inflammation of the liver. Viruses, alcohol, some medicines and the body's own immune system can cause it. It can be short-lived or go on for years and slowly scar the liver.",
    student:
      "Hepatitis is hepatocyte inflammation and injury giving a hepatitic LFT pattern (ALT and AST much higher than ALP). Causes: viruses (A and E faecal-oral, usually acute; B and C blood-borne, can be chronic), alcohol, drugs (including paracetamol), and autoimmune hepatitis. Chronic hepatitis B (HBsAg for 6 months or more) and chronic hepatitis C (HCV RNA for 6 months or more) can progress to cirrhosis and hepatocellular carcinoma. Hepatitis B: HBsAg and IgM anti-HBc for acute infection; hepatitis C: antibody then RNA. Refer, notify, advise on alcohol and transmission; vaccinate against B where indicated.",
    advanced:
      "Liver injury in viral hepatitis is mostly immune-mediated: cytotoxic T cells kill infected hepatocytes. This explains why HBV infection in infancy (immune tolerance) rarely causes acute illness but usually becomes chronic, while adults are often symptomatic but clear the virus. Direct-acting antivirals now cure most chronic hepatitis C.",
  },
  normal: {
    beginner: "Liver cells clean the blood, make proteins and produce bile. When they are damaged, chemicals inside them leak into the blood.",
    student:
      "Hepatocytes contain ALT (mostly cytoplasmic, liver-specific) and AST. Bile duct cells and canaliculi are the main source of ALP and GGT. Hepatocytes conjugate bilirubin and secrete it into bile.",
    advanced: "ALT has a longer half-life than AST; an AST:ALT ratio above 2 is classically associated with alcohol-related injury (textbook point).",
  },
  keyPoints: [
    "Hepatitic pattern: ALT and AST rise far more than ALP.",
    "Acute hepatitis B: HBsAg plus IgM anti-HBc; chronic if HBsAg persists 6 months or more.",
    "Hepatitis C: antibody test, then HCV RNA to confirm active infection.",
    "Refer to a liver specialist and notify the health protection team.",
    "Chronic B and C can lead to cirrhosis and hepatocellular carcinoma.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Virus, alcohol, drug or autoimmune attack",
      why: {
        beginner: "Germs, alcohol, some medicines or the immune system can injure liver cells.",
        student: "HBV and HCV spread by blood and body fluids (sex, shared injecting equipment, perinatal); hepatitis A and E by the faecal-oral route; alcohol and drugs cause direct toxicity; autoimmune hepatitis targets hepatocytes.",
      },
      claims: ["GI-HEP-001", "GI-HEP-003", "GI-HEP-010"],
    },
    {
      id: "immune",
      kind: "process",
      label: "Immune attack on hepatocytes",
      from: [{ id: "cause", verb: "triggers", type: "causes" }],
      predict: "If the damage comes from the immune response, who would get sicker during infection: a newborn or an adult?",
      why: "T cells kill infected or targeted liver cells; inflammation spreads through the lobule.",
      claims: ["GI-HEP-010"],
    },
    {
      id: "enzymes",
      kind: "lab",
      label: "ALT and AST released into blood",
      from: [{ id: "immune", verb: "breaks open hepatocytes, releasing", type: "reveals" }],
      why: "Enzymes leak from injured cells: a hepatitic pattern.",
      claims: ["GI-HEP-010"],
    },
    {
      id: "systemic",
      kind: "symptom",
      label: "Malaise, nausea, right upper quadrant pain, fever",
      from: [{ id: "immune", verb: "releases cytokines and stretches the capsule", type: "causes" }],
      why: "Up to a third of adults with acute hepatitis B develop symptoms such as fever, malaise, right upper quadrant pain and jaundice.",
      claims: ["GI-HEP-001"],
    },
    {
      id: "jaundice",
      kind: "sign",
      label: "Jaundice with dark urine",
      from: [{ id: "immune", verb: "impairs bilirubin handling", type: "causes" }],
      why: "Damaged hepatocytes cannot conjugate and excrete bilirubin efficiently; conjugated bilirubin reaches the urine. Jaundice occurs in 30 to 50% of adults with acute hepatitis B.",
      claims: ["GI-HEP-001"],
    },
    {
      id: "clear",
      kind: "process",
      label: "Clearance or chronic infection",
      from: [{ id: "immune", verb: "either clears the virus or fails, giving", type: "causes" }],
      why: "About 95% of immunocompetent adults clear HBsAg, but 90% of unvaccinated infants infected perinatally become chronic. Chronic hepatitis C follows acute infection in 55 to 85%.",
      claims: ["GI-HEP-001", "GI-HEP-003"],
    },
    {
      id: "fibrosis",
      kind: "complication",
      label: "Fibrosis, cirrhosis, liver cancer",
      from: [{ id: "clear", verb: "with years of inflammation leads to", type: "risk" }],
      why: "About 20 to 25% with chronic hepatitis B develop progressive liver disease; chronic hepatitis C can cause cirrhosis, liver failure and hepatocellular carcinoma.",
      claims: ["GI-HEP-001", "GI-HEP-003"],
    },
    {
      id: "fulminant",
      kind: "complication",
      label: "Fulminant hepatitis",
      from: [{ id: "immune", verb: "rarely overwhelms the liver as", type: "risk" }],
      why: "Occurs in fewer than 1% with acute hepatitis B but can be fatal: confusion, bleeding, rising INR.",
      claims: ["GI-HEP-001"],
    },
  ],
  mindMap: [
    { label: "Viral", items: ["A and E: faecal-oral, acute", "B: blood, sex, perinatal; can be chronic", "C: blood; often chronic", "D: needs B"] },
    { label: "Other causes", items: ["Alcohol", "Drugs (paracetamol)", "Autoimmune hepatitis", "Wilson disease (young)"] },
    { label: "Tests", items: ["LFTs: ALT far above ALP", "HBsAg, IgM anti-HBc", "HCV antibody then RNA", "Hepatitis A IgM", "Autoantibodies, IgG", "INR"] },
    { label: "Management", items: ["Liver specialist referral", "Notify health protection", "Avoid alcohol", "Prevent transmission", "Vaccinate (A and B)", "Antivirals for chronic B and C"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness, malaise, nausea", node: "systemic", presents: ["nausea"], claims: ["GI-HEP-001"] },
      { text: "Right upper quadrant ache", node: "systemic", presents: ["abdominal-pain"], claims: ["GI-HEP-001"] },
      { text: "Yellow eyes, dark urine, pale stools", node: "jaundice", presents: ["jaundice", "stool-colour-change"], claims: ["GI-HEP-001"] },
      { text: "Joint pains (hepatitis C)", node: "systemic", claims: ["GI-HEP-003"] },
    ],
    signs: [
      { text: "Jaundice", node: "jaundice", claims: ["GI-HEP-001"] },
      { text: "Tender, enlarged liver", node: "immune", presents: ["organomegaly"] },
      { text: "Confusion or bruising in fulminant disease", node: "fulminant" },
    ],
    labs: [
      { text: "ALT and AST very high, ALP modestly raised", node: "enzymes" },
      { text: "HBsAg and IgM anti-HBc in acute hepatitis B", node: "clear", claims: ["GI-HEP-002"] },
      { text: "HCV antibody and RNA positive in active hepatitis C", node: "clear", claims: ["GI-HEP-003"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Liver function tests and INR",
        shows: {
          beginner: "Blood tests show liver cell damage and how well the liver is working.",
          student: "A hepatitic pattern; INR and albumin show synthetic function. A rising INR is a danger sign.",
        },
        node: "enzymes",
      },
    ],
    confirmatory: [
      { test: "Hepatitis B: HBsAg and IgM anti-HBc", shows: "Acute infection; HBsAg for 6 months or more means chronic infection.", node: "clear", claims: ["GI-HEP-002"] },
      { test: "Hepatitis C: antibody, then HCV RNA", shows: "Antibody shows past or present infection; RNA shows active infection (test RNA directly if immunocompromised).", node: "clear", claims: ["GI-HEP-003"] },
    ],
    definitive: [
      { test: "Autoantibodies and IgG; ultrasound; specialist fibrosis assessment", shows: "Autoimmune hepatitis, other causes, and degree of scarring (details not checked here).", node: "fibrosis" },
    ],
  },
  management: {
    immediate: [
      { action: "Admit if severely unwell; watch for fulminant hepatitis", claims: ["GI-HEP-002"] },
      { action: "Notify the health protection team about suspected acute viral hepatitis", claims: ["GI-HEP-002", "GI-HEP-004"] },
    ],
    firstLine: [
      { action: "Hepatitis B: refer to a liver specialist; supportive care (rest, pain relief, antiemetic, itch relief) while waiting", claims: ["GI-HEP-002"] },
      { action: "Hepatitis C: immediate referral if acute, urgent referral if chronic", claims: ["GI-HEP-004"] },
      { action: "Advise avoiding alcohol and preventing transmission; offer GUM or drug service referral where appropriate", claims: ["GI-HEP-002", "GI-HEP-004"] },
    ],
    definitive: [
      { action: "Specialist antiviral treatment for chronic hepatitis B and C", claims: ["GI-HEP-002", "GI-HEP-004"] },
      { action: "Offer hepatitis A and B vaccination to people at continued risk", claims: ["GI-HEP-004"] },
    ],
    escalation: [
      { action: "Hepatitis B prevention: routine infant immunisation, high-risk groups, post-exposure vaccine with or without HBIG, babies of mothers with hepatitis B", claims: ["GI-HEP-002"] },
    ],
  },
  reasoning: [
    { answer: "Hepatocytes contain ALT and AST; bile ducts are the source of ALP and GGT." },
    { answer: "A virus, toxin or autoimmune attack injures hepatocytes, largely via the immune response." },
    { answer: "Enzymes leak, bilirubin handling fails (jaundice, dark urine), and cytokines cause malaise." },
    { answer: "Hepatitic LFTs, risk exposure, prodrome followed by jaundice." },
    { answer: "Hepatitis A, B, C, E, drugs, alcohol, autoimmune hepatitis, ischaemic hepatitis, biliary obstruction." },
    { answer: "Confusion, bleeding or a rising INR suggests acute liver failure." },
    { answer: "Serology, specialist referral, notification, supportive care, antivirals for chronic infection." },
    { answer: "Test contacts and vaccinate; do not forget paracetamol and alcohol as causes." },
  ],
  twist: {
    change: "Same man, 8 months later. He feels well, but his HBsAg is still positive.",
    consequence: "HBsAg for 6 months or more means chronic hepatitis B. He needs specialist assessment, monitoring for progression and liver cancer risk, and contact testing.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a baby infected with hepatitis B at birth is usually well, yet becomes a chronic carrier.",
      prompt: "Who causes the liver damage?",
      keyPoints: ["Liver injury is largely immune-mediated", "Newborn immune system tolerates the virus", "Few symptoms but no clearance", "About 90% of unvaccinated perinatal infections become chronic"],
      model: "Hepatocyte injury in hepatitis B comes mainly from the immune response. A newborn's immune system tolerates the virus, so there is little inflammation and few symptoms, but also no clearance. Around 90% of unvaccinated infants infected at birth develop chronic infection.",
      rule: "No fight, no illness, no clearance.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old who injected drugs 20 years ago has a mildly raised ALT on routine bloods and feels tired.",
      prompt: "What should you test for and how?",
      keyPoints: ["Risk factor for hepatitis C", "Abnormal LFTs", "HCV antibody", "Then HCV RNA if positive"],
      model: "Test for hepatitis C: past injecting drug use and abnormal LFTs are indications. Start with an HCV antibody test; if positive, test for HCV RNA to confirm active infection, then refer urgently.",
      answerLabel: "Hepatitis C: antibody then RNA",
      rule: "Antibody says ever; RNA says now.",
    },
    q3: {
      kind: "investigation",
      stem: "Which result pattern indicates acute hepatitis B?",
      lead: "Choose one.",
      options: [
        { text: "HBsAg positive and IgM anti-HBc positive", why: "Correct. CKS." },
        { text: "Anti-HBs positive only", why: "Immunity from vaccination or past infection.", errorType: "reading" },
        { text: "HBsAg positive for over 6 months", why: "Defines chronic infection.", errorType: "discrimination" },
        { text: "HCV antibody positive", why: "Hepatitis C, not B.", errorType: "discrimination" },
        { text: "IgG anti-HBc only", why: "Past infection, not acute.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "IgM core antibody marks recent infection.",
      rule: "IgM means recent.",
    },
    q4: {
      kind: "management",
      stem: "A woman is newly found to have active hepatitis C.",
      lead: "What is the main next step?",
      options: [
        { text: "Urgent specialist referral for treatment and monitoring", why: "Correct. CKS." },
        { text: "Repeat tests in 5 years", why: "Delay risks progression; treatment is effective.", errorType: "threshold" },
        { text: "Hepatitis C vaccine", why: "No vaccine exists for hepatitis C.", errorType: "knowledge" },
        { text: "Liver transplant referral", why: "Not first step.", errorType: "sequencing" },
        { text: "Nothing: it is self-limiting", why: "Chronic in most people.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Also advise on alcohol, smoking, preventing spread, and offer hepatitis A and B vaccination if at risk.",
      rule: "Active hepatitis C: refer to cure.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman has jaundice with ALT 90 IU/L and ALP 1,200 IU/L.",
      lead: "Which pattern is this?",
      options: [
        { text: "Cholestatic: think bile duct obstruction or cholestasis", why: "Correct. ALP far exceeds ALT." },
        { text: "Hepatitic: think viral hepatitis", why: "Hepatitic would show ALT far above ALP.", errorType: "reading" },
        { text: "Pre-hepatic haemolysis", why: "Would show unconjugated bilirubin with normal enzymes.", errorType: "discrimination" },
        { text: "Normal", why: "Clearly abnormal.", errorType: "reading" },
        { text: "Gilbert syndrome", why: "Isolated unconjugated bilirubin rise.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Compare ALT and ALP to decide hepatocyte versus biliary injury.",
      rule: "ALT for cells, ALP for ducts.",
    },
  },
  levels: {
    "Virus, alcohol, drug or autoimmune attack": { beginner: "A virus, alcohol, medicine or the immune system" },
    "Immune attack on hepatocytes": { beginner: "The immune system attacks liver cells" },
    "ALT and AST released into blood": { beginner: "Liver chemicals leak into the blood" },
    "Malaise, nausea, right upper quadrant pain, fever": { beginner: "Feeling ill, sick and sore under the ribs" },
    "Jaundice with dark urine": { beginner: "Yellow skin and dark pee" },
    "Clearance or chronic infection": { beginner: "The body clears it, or it stays" },
    "Fibrosis, cirrhosis, liver cancer": { beginner: "Scarring and liver cancer over years" },
    "Fulminant hepatitis": { beginner: "Sudden liver failure" },
  },
  enquiry: {
    opening: "Hepatitis C went from untreatable to curable in a few years. Hepatitis B is still controlled, not cured.",
    questions: [
      {
        question: "Why can hepatitis C be cured but hepatitis B usually cannot?",
        status: "established",
        answer: {
          beginner: "Hepatitis B hides a copy of its genes inside liver cells. Hepatitis C does not.",
          student: "HBV keeps covalently closed circular DNA (cccDNA) in the nucleus and can integrate into host DNA; HCV is an RNA virus that replicates in the cytoplasm without a permanent reservoir.",
          advanced: "Functional cure strategies for HBV aim to silence cccDNA or restore immune control; these remain experimental.",
        },
        discriminate: "If cccDNA is the barrier, would a drug that removes it lead to lasting loss of HBsAg after stopping treatment?",
        limits: "Measuring cccDNA requires liver tissue.",
      },
    ],
  },
  sources: [S.cksHepB, S.cksHepC, S.textbook],
  claims: [
    { id: "GI-HEP-001", text: "HBV spreads through blood and body fluids; acute infection symptoms in up to a third of adults (fever, malaise, RUQ pain, jaundice); jaundice in 30 to 50% of adults; HBsAg cleared in about 95% of immunocompetent adults; fulminant hepatitis under 1%; chronic in 90% of unvaccinated perinatal infections and about 5% of adults; 20 to 25% of chronic infection progresses to cirrhosis and HCC risk.", source: "cks-hepatitis-b", locator: "Summary", review: "unreviewed" },
    { id: "GI-HEP-002", text: "Acute HBV: HBsAg and IgM anti-HBc; chronic when HBsAg persists 6 months or more; immunisation for infants, high-risk groups, post-exposure (with or without HBIG), babies of mothers with HBV; admit if severely unwell, refer to liver specialist, supportive care, notify, avoid alcohol, prevent transmission, GUM or drug service referral.", source: "cks-hepatitis-b", locator: "Summary: diagnosis and management", review: "unreviewed" },
    { id: "GI-HEP-003", text: "HCV is blood-borne; chronic in 55 to 85%; complications cirrhosis, liver failure, HCC; test with antibody then RNA (RNA directly if immunocompromised); clinical features fatigue, arthralgia, jaundice.", source: "cks-hepatitis-c", locator: "Summary", review: "unreviewed" },
    { id: "GI-HEP-004", text: "HCV: immediate referral if acute, urgent if chronic; notify health protection team about suspected acute viral hepatitis; reduce alcohol, stop smoking; prevent spread; inform contacts; offer hepatitis A and B immunisation if at continued risk.", source: "cks-hepatitis-c", locator: "Summary: management", review: "unreviewed" },
    { id: "GI-HEP-010", text: "Mechanism: immune-mediated hepatocyte injury, ALT and AST leak versus ALP from ducts, faecal-oral A and E, alcohol and drug toxicity, autoimmune hepatitis, cccDNA persistence in HBV.", source: "physiology-text", review: "unreviewed" },
  ],
};
