import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Peritonitis. Teaching draft, not clinically reviewed.
 * NICE NG50 1.8 (SBP prophylaxis) and NG147 1.3.26 read 2026-12-16/17.
 * Secondary peritonitis management rests on textbook teaching (check pending).
 */
export const peritonitis: TopicPage = {
  slug: "peritonitis",
  vignette: {
    text:
      "A 58-year-old man is lying completely still on the trolley, knees drawn up. Any bump of the bed makes him wince. He had indigestion for weeks, then sudden severe upper abdominal pain 6 hours ago that spread across his whole abdomen. His abdomen is rigid like a board and silent. Pulse 118, temperature 38.2°C.",
    question: "Why does someone with peritonitis lie still, when someone with kidney stones writhes?",
    reveal:
      "Generalised peritonitis, here from a perforated peptic ulcer. Inflamed parietal peritoneum has somatic nerves, so any movement stretches it and hurts; the abdominal muscles guard reflexly. Colic from a stone comes from a hollow tube contracting, so movement brings relief. Resuscitate, give antibiotics and get an urgent surgical opinion.",
  },
  summary: {
    beginner:
      "Peritonitis is inflammation of the thin lining inside the tummy, usually because of infection or leaking gut contents. It causes severe pain that is worse with any movement. It is an emergency.",
    student:
      "Peritonitis is inflammation of the peritoneum. Secondary peritonitis follows perforation or leak of a hollow organ (peptic ulcer, appendix, diverticulum, bowel) or spread from an inflamed organ; it may be localised or generalised. Spontaneous bacterial peritonitis (SBP) is infection of ascites without a surgical source, in cirrhosis. Generalised peritonitis gives severe pain worse on movement, guarding, rigidity, rebound tenderness, absent bowel sounds and sepsis. Manage with resuscitation, IV antibiotics, analgesia, imaging (erect chest X-ray, CT) and source control, usually surgery.",
    advanced:
      "The peritoneum has a large surface area for fluid exchange; inflammation causes massive third-space fluid loss and rapid absorption of bacterial products, explaining early hypovolaemia and sepsis. The omentum tries to wall off infection, producing localised abscesses when it succeeds.",
  },
  normal: {
    beginner: "A smooth, thin lining covers the inside of the tummy wall and the organs, letting them slide over each other.",
    student:
      "Visceral peritoneum covers organs (autonomic, poorly localised sensation); parietal peritoneum lines the abdominal wall (somatic, precisely localised pain). A small amount of fluid lubricates the cavity.",
    advanced: "The peritoneal surface area is comparable to the skin; lymphatic drainage through diaphragmatic stomata clears fluid and bacteria towards the thoracic duct.",
  },
  keyPoints: [
    "Lying still, pain worse on movement, rigidity, guarding: peritonitis.",
    "Secondary peritonitis needs source control, usually surgery.",
    "SBP is infected ascites in cirrhosis without a surgical source.",
    "Resuscitate, IV antibiotics, sepsis care, urgent surgical review.",
    "Diverticular perforation with generalised peritonitis: lavage or resection; faecal peritonitis needs resection.",
  ],
  mechanism: [
    {
      id: "source",
      kind: "trigger",
      label: "Perforation, leak or infected ascites",
      why: {
        beginner: "A hole in the gut lets contents leak, or fluid in the tummy becomes infected.",
        student: "Perforated ulcer, appendix, diverticulum or bowel; anastomotic leak; or SBP in cirrhotic ascites.",
      },
      claims: ["GI-PER-002", "GI-PER-010"],
    },
    {
      id: "contamination",
      kind: "process",
      label: "Acid, bile, faeces or bacteria reach the peritoneum",
      from: [{ id: "source", verb: "spills", type: "causes" }],
      why: "Chemical irritation (acid, bile) is followed by bacterial infection.",
      claims: ["GI-PER-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Peritoneal inflammation",
      from: [{ id: "contamination", verb: "inflames", type: "causes" }],
      predict: "If the inflamed lining has somatic nerves, what will movement and coughing do?",
      why: "The omentum may wall it off (localised) or it spreads (generalised).",
      claims: ["GI-PER-010"],
    },
    {
      id: "pain",
      kind: "sign",
      label: "Severe pain worse on movement, guarding, rigidity",
      from: [{ id: "inflammation", verb: "stretches somatic parietal nerves", type: "causes" }],
      why: "The patient lies still; abdominal muscles contract reflexly over the inflamed area.",
      claims: ["GI-PER-010"],
    },
    {
      id: "ileus",
      kind: "sign",
      label: "Ileus: silent abdomen and distension",
      from: [{ id: "inflammation", verb: "inhibits gut motility", type: "causes" }],
      why: "Inflammation paralyses bowel near the peritonitis.",
      claims: ["GI-PER-010"],
    },
    {
      id: "thirdspace",
      kind: "process",
      label: "Fluid shifts into the peritoneal cavity",
      from: [{ id: "inflammation", verb: "makes the peritoneum leak", type: "causes" }],
      why: "A large inflamed surface loses fluid, causing hypovolaemia.",
      claims: ["GI-PER-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Sepsis and shock",
      from: [
        { id: "thirdspace", verb: "causes hypovolaemia", type: "worsens" },
        { id: "inflammation", verb: "absorbs bacterial toxins", type: "causes" },
      ],
      why: "Tachycardia, hypotension, fever, organ dysfunction.",
      claims: ["GI-PER-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Secondary (perforation, leak)", "Spontaneous bacterial (cirrhosis)", "Localised", "Generalised", "Tertiary (persistent)"] },
    { label: "Sources", items: ["Peptic ulcer", "Appendix", "Diverticulum", "Bowel ischaemia", "Anastomotic leak"] },
    { label: "Signs", items: ["Lying still", "Guarding", "Rigidity", "Rebound", "Silent abdomen", "Tachycardia"] },
    { label: "Management", items: ["Sepsis care", "IV fluids", "IV antibiotics", "Analgesia", "Erect CXR, CT", "Surgery for source control"] },
  ],
  presentation: {
    symptoms: [
      { text: "Severe abdominal pain worse with movement or coughing", node: "pain", presents: ["abdominal-pain"] },
      { text: "Vomiting and distension", node: "ileus", presents: ["vomiting", "abdominal-distension"] },
    ],
    signs: [
      { text: "Board-like rigidity, guarding, rebound tenderness", node: "pain" },
      { text: "Absent bowel sounds", node: "ileus" },
      { text: "Fever, tachycardia, hypotension", node: "sepsis" },
    ],
    labs: [
      { text: "High white cell count and CRP, raised lactate", node: "sepsis" },
      { text: "Ascitic neutrophils raised in SBP (threshold on the ascites page)", node: "source", claims: ["GI-PER-002"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bloods including lactate, cultures, group and save",
        shows: {
          beginner: "Blood tests show infection and how unwell the person is.",
          student: "Sepsis screen, renal function and preparation for theatre.",
        },
        node: "sepsis",
      },
      { test: "Erect chest X-ray", shows: "Free air under the diaphragm suggests a perforated hollow organ.", node: "source" },
    ],
    confirmatory: [
      { test: "CT abdomen and pelvis", shows: "Finds the source, free air, fluid and collections.", node: "source" },
    ],
    definitive: [
      { test: "Diagnostic ascitic tap in cirrhosis", shows: "Separates SBP (medical) from secondary peritonitis (surgical).", node: "source", claims: ["GI-PER-002"] },
    ],
  },
  management: {
    immediate: [
      { action: "Sepsis care: oxygen, IV fluids, cultures, IV antibiotics, analgesia, catheter", claims: ["GI-PER-010"] },
      { action: "Urgent surgical review", claims: ["GI-PER-010"] },
    ],
    firstLine: [
      { action: "Source control: repair or resection of the perforation, washout", claims: ["GI-PER-010"] },
      { action: "Diverticular perforation with generalised peritonitis: laparoscopic lavage or resection after discussion; resection if faecal peritonitis", claims: ["GI-PER-001"] },
    ],
    definitive: [
      { action: "SBP: antibiotics without surgery; consider prophylaxis only in high-risk cirrhosis", claims: ["GI-PER-002"] },
    ],
    escalation: [
      { action: "Critical care for organ failure", claims: ["GI-PER-010"] },
    ],
  },
  reasoning: [
    { answer: "Parietal peritoneum has somatic nerves; visceral peritoneum has autonomic, vague sensation." },
    { answer: "Leakage of gut contents or infected ascites inflames the peritoneum." },
    { answer: "Somatic pain worse on movement, reflex guarding, ileus, fluid loss and sepsis." },
    { answer: "Lying still, rigidity, rebound, silent abdomen, tachycardia, free air." },
    { answer: "Pancreatitis, ischaemic bowel, ruptured aneurysm, myocardial infarction, SBP." },
    { answer: "Hypotension, rising lactate or free air means immediate escalation." },
    { answer: "Resuscitate, antibiotics, imaging and surgery for source control." },
    { answer: "Do not delay analgesia or surgery for imaging in an unstable patient; separate SBP from surgical peritonitis." },
  ],
  twist: {
    change: "A man with alcohol-related cirrhosis and ascites has mild abdominal discomfort, fever and new confusion. His abdomen is soft.",
    consequence: "Suspect spontaneous bacterial peritonitis: do a diagnostic ascitic tap. SBP is treated medically; secondary peritonitis needs surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with generalised peritonitis becomes hypotensive early.",
      prompt: "Think about the size of the peritoneum.",
      keyPoints: ["Peritoneum has a large surface area", "Inflammation makes it leak fluid", "Fluid is lost into the cavity (third space)", "Plus sepsis-related vasodilatation"],
      model: "The peritoneum has a very large surface area. When inflamed it leaks large volumes of fluid into the abdominal cavity, causing hypovolaemia, and absorbed bacterial products cause septic vasodilatation.",
      rule: "Big leaky lining, empty vessels.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old with known diverticular disease has sudden generalised abdominal pain, rigidity and fever. CT shows free air and fluid.",
      prompt: "What has happened and what are the operative options?",
      keyPoints: ["Perforated diverticulitis", "Generalised peritonitis", "Laparoscopic lavage or resection after discussion", "Resection if faecal peritonitis"],
      model: "Perforated diverticulitis with generalised peritonitis. After resuscitation and antibiotics, NICE offers laparoscopic lavage or resectional surgery after discussing risks; if faecal peritonitis is found, resection is needed.",
      answerLabel: "Perforated diverticulitis",
      rule: "Faeces in the abdomen: resect.",
    },
    q3: {
      kind: "investigation",
      stem: "A man with suspected perforated duodenal ulcer is haemodynamically stable.",
      lead: "Which quick test may show free air?",
      options: [
        { text: "Erect chest X-ray", why: "Correct. Free air under the diaphragm." },
        { text: "Barium swallow", why: "Contraindicated with perforation.", errorType: "knowledge" },
        { text: "Colonoscopy", why: "Not appropriate.", errorType: "knowledge" },
        { text: "Serum amylase alone", why: "Does not show perforation.", errorType: "application" },
        { text: "Urinalysis", why: "Not relevant.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "CT is more sensitive and finds the source.",
      rule: "Look for air under the diaphragm.",
    },
    q4: {
      kind: "management",
      stem: "A woman has generalised peritonitis from a perforated appendix.",
      lead: "What is definitive treatment?",
      options: [
        { text: "Surgical source control after resuscitation", why: "Correct." },
        { text: "Oral antibiotics at home", why: "Generalised peritonitis needs admission and surgery.", errorType: "application" },
        { text: "Ascitic tap only", why: "For SBP.", errorType: "discrimination" },
        { text: "Observation for 48 hours", why: "Delay increases mortality.", errorType: "threshold" },
        { text: "Laxatives", why: "Harmful.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Antibiotics support but do not replace source control.",
      rule: "Fix the hole.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which person most likely has SBP rather than secondary peritonitis?",
      lead: "Choose one.",
      options: [
        { text: "A man with cirrhotic ascites, fever and mild tenderness, no free air", why: "Correct. Infected ascites without a surgical source." },
        { text: "A woman with free air after severe sudden pain", why: "Perforation: secondary.", errorType: "discrimination" },
        { text: "A man with perforated diverticulitis", why: "Secondary.", errorType: "discrimination" },
        { text: "A woman after bowel surgery with an anastomotic leak", why: "Secondary.", errorType: "discrimination" },
        { text: "A child with perforated appendicitis", why: "Secondary.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "SBP signs may be subtle: fever, confusion or worsening kidney function.",
      rule: "Ascites plus fever: tap it.",
    },
  },
  levels: {
    "Perforation, leak or infected ascites": { beginner: "A hole in the gut or infected tummy fluid" },
    "Acid, bile, faeces or bacteria reach the peritoneum": { beginner: "Gut contents leak into the tummy" },
    "Peritoneal inflammation": { beginner: "The tummy lining gets inflamed" },
    "Severe pain worse on movement, guarding, rigidity": { beginner: "Severe pain, worse when moving" },
    "Ileus: silent abdomen and distension": { beginner: "The gut stops moving" },
    "Fluid shifts into the peritoneal cavity": { beginner: "Fluid leaks into the tummy" },
    "Sepsis and shock": { beginner: "Serious infection and low blood pressure" },
  },
  enquiry: {
    opening: "For diverticular perforation, washing out the abdomen without removing bowel challenged a long surgical tradition.",
    questions: [
      {
        question: "When is laparoscopic lavage as good as resection for perforated diverticulitis?",
        status: "debated",
        answer: {
          beginner: "Sometimes a keyhole washout avoids a bag (stoma), but it does not always fix the problem.",
          student: "NICE offers either after discussion: lavage avoids a stoma but is less likely to relieve pain and may need further surgery; mortality evidence is very uncertain.",
          advanced: "Trials differed in patient selection and outcomes; faecal peritonitis rules lavage out.",
        },
        discriminate: "Would people with purulent but not faecal peritonitis do as well with lavage at one year?",
        limits: "Small trials with different definitions of success.",
        claims: ["GI-PER-001"],
      },
    ],
  },
  sources: [S.ng147, S.ng50, S.textbook],
  claims: [
    { id: "GI-PER-001", text: "Offer laparoscopic lavage or resectional surgery for diverticular perforation with generalised peritonitis after discussing risks and benefits; proceed to resection if faecal peritonitis.", source: "nice-ng147", locator: "Recommendation 1.3.26 and table 3", review: "unreviewed" },
    { id: "GI-PER-002", text: "Do not routinely offer antibiotics to prevent SBP; consider only at high risk (ascitic protein 15 g/L or less, Child-Pugh above 9, MELD above 16).", source: "nice-ng50", locator: "Recommendations 1.8.1 to 1.8.3", review: "unreviewed" },
    { id: "GI-PER-010", text: "Mechanism and management: visceral versus parietal innervation, guarding and rigidity, ileus, third-space loss, sepsis; resuscitation, antibiotics, erect CXR and CT, surgical source control.", source: "physiology-text", review: "unreviewed" },
  ],
};
