import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Liver failure (acute and acute-on-chronic). Teaching draft, not clinically reviewed.
 * NICE NG50 (cirrhosis, transplant referral context) read 2026-12-16. No NICE guideline covers acute liver failure;
 * its mechanism and management are textbook teaching (check pending). Paracetamol overdose treatment follows TOXBASE and the BNF, not reproduced here.
 */
export const liverFailure: TopicPage = {
  slug: "liver-failure",
  vignette: {
    text:
      "A 24-year-old woman was found at home 3 days after taking a large number of paracetamol tablets. She is now jaundiced, drowsy and confused, with a flapping tremor. Her INR is 4.1, her blood glucose is 2.9 mmol/L, and her arterial pH is 7.26. She had no known liver disease before.",
    question: "How can a previously healthy liver fail in days, and why does she become confused and hypoglycaemic?",
    reveal:
      "Acute liver failure from paracetamol hepatotoxicity. A toxic metabolite overwhelms the liver's glutathione and kills hepatocytes. With too few working cells, the liver cannot make clotting factors (high INR), cannot release glucose (hypoglycaemia) and cannot clear ammonia and other toxins (encephalopathy). This needs urgent discussion with a liver transplant centre and intensive care.",
  },
  summary: {
    beginner:
      "Liver failure is when the liver stops doing its jobs. Blood does not clot properly, sugar levels drop, the skin turns yellow and the brain becomes confused. It can happen suddenly in a healthy liver or on top of long-term liver disease.",
    student:
      "Acute liver failure: severe liver injury with coagulopathy (INR raised) and encephalopathy in a person without pre-existing cirrhosis. In the UK, paracetamol is the commonest cause; others include viral hepatitis, drug reactions, autoimmune hepatitis, Wilson disease, Budd-Chiari and ischaemic hepatitis. Acute-on-chronic liver failure and decompensated cirrhosis are separate. Features: jaundice, encephalopathy, coagulopathy, hypoglycaemia, acidosis, renal failure, infection, cerebral oedema. Manage in critical care with early liaison with a transplant centre; N-acetylcysteine for paracetamol; treat cause, glucose, infection and organ support. Transplant criteria (for example King's College criteria) guide referral.",
    advanced:
      "Ammonia crosses into astrocytes where glutamine accumulates, causing swelling; high arterial ammonia is associated with cerebral oedema and raised intracranial pressure. Hyperacute presentations (such as paracetamol) often have more cerebral oedema but better spontaneous survival than subacute ones.",
  },
  normal: {
    beginner: "The liver makes clotting proteins, stores sugar, and clears waste from the blood.",
    student:
      "Hepatocytes synthesise clotting factors and albumin, maintain glucose by glycogenolysis and gluconeogenesis, conjugate and excrete bilirubin, clear ammonia via the urea cycle and metabolise drugs.",
    advanced: "The liver has large functional reserve and regenerative capacity; failure appears when loss outpaces regeneration.",
  },
  keyPoints: [
    "Acute liver failure: coagulopathy plus encephalopathy without previous cirrhosis.",
    "Paracetamol is the commonest UK cause.",
    "Check glucose often: hypoglycaemia is common.",
    "Discuss early with a liver transplant centre.",
    "Infection, kidney failure and cerebral oedema are the main threats.",
  ],
  mechanism: [
    {
      id: "insult",
      kind: "trigger",
      label: "Massive hepatocyte injury",
      why: {
        beginner: "A poison, virus or other cause kills many liver cells at once.",
        student: "Paracetamol (toxic metabolite after glutathione depletion), hepatitis viruses, idiosyncratic drug reactions, autoimmune, Wilson disease, ischaemia, Budd-Chiari.",
      },
      claims: ["GI-LF-010"],
    },
    {
      id: "synthesis",
      kind: "process",
      label: "Loss of synthetic and metabolic function",
      from: [{ id: "insult", verb: "leaves too few working cells, causing", type: "causes" }],
      predict: "Which blood tests will change first: those reflecting short-lived proteins or long-lived ones?",
      why: "Clotting factors have short half-lives, so INR rises early; albumin falls later.",
      claims: ["GI-LF-010"],
    },
    {
      id: "inr",
      kind: "lab",
      label: "Raised INR, hypoglycaemia, jaundice",
      from: [{ id: "synthesis", verb: "is shown by", type: "reveals" }],
      why: "Reduced clotting factor synthesis, glucose release and bilirubin excretion.",
      claims: ["GI-LF-010"],
    },
    {
      id: "ammonia",
      kind: "process",
      label: "Ammonia and toxins not cleared",
      from: [{ id: "synthesis", verb: "fails to clear", type: "causes" }],
      why: "Urea cycle capacity falls.",
      claims: ["GI-LF-010"],
    },
    {
      id: "encephalopathy",
      kind: "sign",
      label: "Encephalopathy and asterixis",
      from: [{ id: "ammonia", verb: "affects astrocytes and neurotransmission causing", type: "causes" }],
      why: "Confusion, drowsiness, flapping tremor, coma.",
      claims: ["GI-LF-010"],
    },
    {
      id: "oedema",
      kind: "complication",
      label: "Cerebral oedema and raised intracranial pressure",
      from: [{ id: "encephalopathy", verb: "can progress to", type: "worsens" }],
      why: "Astrocyte swelling; a leading cause of death in hyperacute failure.",
      claims: ["GI-LF-010"],
    },
    {
      id: "multiorgan",
      kind: "complication",
      label: "Kidney failure, infection, circulatory failure",
      from: [{ id: "insult", verb: "triggers systemic inflammation causing", type: "worsens" }],
      why: "Vasodilatation, immune dysfunction and acute kidney injury.",
      claims: ["GI-LF-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Paracetamol", "Viral hepatitis", "Drug reactions", "Autoimmune hepatitis", "Wilson disease", "Ischaemic hepatitis", "Budd-Chiari", "Acute fatty liver of pregnancy"] },
    { label: "Features", items: ["Jaundice", "Encephalopathy", "Coagulopathy", "Hypoglycaemia", "Acidosis", "Kidney failure"] },
    { label: "Tests", items: ["INR", "Glucose", "Blood gas and lactate", "LFTs", "Paracetamol level", "Viral and autoimmune screen", "Ultrasound with Doppler"] },
    { label: "Management", items: ["Critical care", "N-acetylcysteine", "Glucose", "Infection control", "Organ support", "Transplant centre"] },
  ],
  presentation: {
    symptoms: [
      { text: "Yellow skin and eyes", node: "inr", presents: ["jaundice"], claims: ["GI-LF-010"] },
      { text: "Confusion and drowsiness", node: "encephalopathy" },
      { text: "Nausea, vomiting, abdominal pain", node: "insult", presents: ["nausea", "vomiting", "abdominal-pain"] },
    ],
    signs: [
      { text: "Asterixis, reduced consciousness", node: "encephalopathy", claims: ["GI-LF-010"] },
      { text: "Bruising and bleeding", node: "inr" },
    ],
    labs: [
      { text: "Raised INR, low glucose, raised bilirubin and transaminases, acidosis, raised creatinine", node: "inr", claims: ["GI-LF-010"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "INR, glucose, blood gas with lactate, U&E, LFTs, FBC",
        shows: {
          beginner: "Blood tests show how well the liver makes clotting proteins and sugar.",
          student: "INR and encephalopathy define severity; check glucose frequently.",
        },
        node: "inr",
        claims: ["GI-LF-010"],
      },
    ],
    confirmatory: [
      { test: "Paracetamol level, viral hepatitis serology, autoimmune screen, caeruloplasmin, pregnancy test", shows: "Identifies the cause.", node: "insult", claims: ["GI-LF-010"] },
    ],
    definitive: [
      { test: "Liver ultrasound with Doppler", shows: "Liver size, vessels (Budd-Chiari), chronic disease.", node: "insult" },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE, critical care review, frequent glucose monitoring and correction", claims: ["GI-LF-010"] },
      { action: "Paracetamol: N-acetylcysteine per current UK guidance (TOXBASE, BNF)", claims: ["GI-LF-010"] },
    ],
    firstLine: [
      { action: "Early discussion with a liver transplant centre", claims: ["GI-LF-010"] },
      { action: "Treat the cause; avoid hepatotoxic and sedating drugs", claims: ["GI-LF-010"] },
    ],
    definitive: [
      { action: "Emergency liver transplantation for those meeting criteria", claims: ["GI-LF-010"] },
    ],
    escalation: [
      { action: "Organ support: ventilation, renal replacement, management of raised intracranial pressure", claims: ["GI-LF-010"] },
      { action: "Decompensated cirrhosis: refer for transplant assessment per NICE", claims: ["GI-LF-001"] },
    ],
  },
  reasoning: [
    { answer: "The liver makes clotting factors and glucose, clears ammonia and bilirubin." },
    { answer: "A massive insult kills hepatocytes faster than they regenerate." },
    { answer: "Coagulopathy, hypoglycaemia, jaundice, encephalopathy, cerebral oedema, multi-organ failure." },
    { answer: "Rising INR and confusion in someone without known liver disease." },
    { answer: "Sepsis, other causes of coma, decompensated cirrhosis, DIC." },
    { answer: "Worsening INR, acidosis, encephalopathy and creatinine predict poor outcome." },
    { answer: "Critical care, N-acetylcysteine for paracetamol, transplant centre." },
    { answer: "Never correct INR without specialist advice: it is a marker of prognosis." },
  ],
  twist: {
    change: "A man with known alcohol-related cirrhosis develops infection, rising bilirubin, kidney injury and confusion.",
    consequence: "Acute-on-chronic liver failure: a different syndrome with high short-term mortality; treat the trigger and involve hepatology and critical care.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why acute liver failure causes hypoglycaemia and a raised INR.",
      prompt: "What does a working hepatocyte make or release?",
      keyPoints: ["Hepatocytes store and release glucose", "Hepatocytes make clotting factors", "Short half-life factors fall quickly", "Massive cell loss removes both"],
      model: "Hepatocytes release glucose and synthesise clotting factors. When many die, glucose output falls (hypoglycaemia) and short-lived clotting factors run out within hours to days, raising the INR.",
      rule: "Dead liver cells: no sugar, no clotting factors.",
    },
    q2: {
      kind: "recognition",
      stem: "Three days after a paracetamol overdose, a young woman is jaundiced and confused with INR 4.",
      prompt: "What is it and who should you call?",
      keyPoints: ["Acute liver failure", "Paracetamol hepatotoxicity", "Liver transplant centre", "Critical care"],
      model: "Acute liver failure from paracetamol. Contact the regional liver transplant centre and critical care early.",
      answerLabel: "Acute liver failure",
      rule: "Jaundice, confusion, high INR: call the liver unit.",
    },
    q3: {
      kind: "investigation",
      stem: "Acute liver failure of unknown cause in a 19-year-old with a tremor.",
      lead: "Which test is particularly important?",
      options: [
        { text: "Caeruloplasmin and copper studies", why: "Correct. Look for Wilson disease." },
        { text: "Colonoscopy", why: "Not relevant.", errorType: "knowledge" },
        { text: "Barium swallow", why: "Not relevant.", errorType: "knowledge" },
        { text: "Thyroid function only", why: "Does not find the cause.", errorType: "application" },
        { text: "Gastric biopsy", why: "Not relevant.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Wilson disease can present as acute liver failure in young people.",
      rule: "Young plus liver failure: think Wilson.",
    },
    q4: {
      kind: "management",
      stem: "A patient with acute liver failure is drowsy.",
      lead: "Which must be checked frequently?",
      options: [
        { text: "Blood glucose", why: "Correct." },
        { text: "Serum amylase", why: "Not the priority.", errorType: "knowledge" },
        { text: "Thyroid function", why: "Not the priority.", errorType: "knowledge" },
        { text: "Vitamin D", why: "Not urgent.", errorType: "knowledge" },
        { text: "Lipid profile", why: "Not relevant.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Hypoglycaemia is common and can mimic or worsen encephalopathy.",
      rule: "Liver failure: check glucose.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which best separates acute liver failure from decompensated cirrhosis?",
      lead: "Choose one.",
      options: [
        { text: "No previous chronic liver disease", why: "Correct." },
        { text: "Jaundice", why: "Present in both.", errorType: "discrimination" },
        { text: "Raised INR", why: "Present in both.", errorType: "discrimination" },
        { text: "Confusion", why: "Present in both.", errorType: "discrimination" },
        { text: "Raised bilirubin", why: "Present in both.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Acute liver failure occurs without pre-existing cirrhosis.",
      rule: "New liver, sudden failure: acute.",
    },
  },
  levels: {
    "Massive hepatocyte injury": { beginner: "Many liver cells die" },
    "Loss of synthetic and metabolic function": { beginner: "The liver stops doing its jobs" },
    "Raised INR, hypoglycaemia, jaundice": { beginner: "Poor clotting, low sugar, yellow skin" },
    "Ammonia and toxins not cleared": { beginner: "Waste builds up in the blood" },
    "Encephalopathy and asterixis": { beginner: "Confusion and a flapping tremor" },
    "Cerebral oedema and raised intracranial pressure": { beginner: "The brain swells" },
    "Kidney failure, infection, circulatory failure": { beginner: "Other organs fail" },
  },
  enquiry: {
    opening: "Some livers recover completely after acute failure, others never do. What decides it?",
    questions: [
      {
        question: "Can we predict which patients will recover without a transplant?",
        status: "emerging",
        answer: {
          beginner: "Doctors use scores to guess who needs a new liver, but they are not perfect.",
          student: "King's College criteria and other scores help, but they can misclassify some patients.",
          advanced: "Dynamic markers (lactate, INR trend) and regeneration markers are being studied to refine prognosis.",
        },
        discriminate: "Would adding the trend in lactate and INR over 24 hours improve prediction over a single measurement?",
        limits: "Transplant itself removes the outcome being predicted.",
        claims: ["GI-LF-010"],
      },
    ],
  },
  sources: [S.ng50, S.textbook],
  claims: [
    { id: "GI-LF-001", text: "Refer for transplant assessment if still decompensated after best management and 3 months' abstinence (alcohol-related); refer people with or at high risk of complications of cirrhosis to a specialist hepatology centre.", source: "nice-ng50", locator: "Recommendation 1.2.1; CG100 1.3.1.1", review: "unreviewed" },
    { id: "GI-LF-010", text: "Definition and causes of acute liver failure, paracetamol toxicity mechanism, loss of synthetic, glucose and ammonia clearance functions, encephalopathy and cerebral oedema, multi-organ failure, investigations for cause, N-acetylcysteine, critical care, transplant centre referral and criteria, acute-on-chronic liver failure. No NICE guideline covers acute liver failure; textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
