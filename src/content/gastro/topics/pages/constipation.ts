import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Constipation. Teaching draft, not clinically reviewed.
 * NICE CKS Constipation summary (revised July 2026) read on 2026-12-17.
 */
export const constipation: TopicPage = {
  slug: "constipation",
  vignette: {
    text:
      "An 84-year-old woman in a care home has not opened her bowels properly for 9 days. She now leaks small amounts of loose stool every day and has become more confused. She takes co-codamol for knee pain and amitriptyline at night. Her abdomen is distended and rectal examination finds a rectum packed with hard stool.",
    question: "She has diarrhoea, yet the problem is constipation. How?",
    reveal:
      "Faecal impaction with overflow. Hard stool blocks the rectum and liquid stool from above leaks around it. Opioids and anticholinergic drugs slow the gut. Treat the impaction first, review the culprit medicines, then use laxatives in steps.",
  },
  summary: {
    beginner:
      "Constipation means opening your bowels less often, having hard stools that are difficult to pass, or feeling you have not finished. It is common, especially in older people and in pregnancy.",
    student:
      "Constipation is unsatisfactory defecation from infrequent stools, difficult passage or incomplete emptying; Rome IV criteria include fewer than 3 spontaneous bowel movements a week; chronic means at least 3 months. Functional constipation has no known cause; secondary constipation comes from drugs (opioids, anticholinergics, iron, calcium channel blockers) or conditions (hypothyroidism, hypercalcaemia, neurological disease, colorectal cancer). Assess red flags, examine abdomen and rectum, treat impaction first, review medicines, give lifestyle advice and stepped laxatives: bulk-forming, then osmotic, then stimulant.",
    advanced:
      "Mechanisms split into slow transit (reduced colonic motor activity) and defecatory disorders (pelvic floor dyssynergia, where the puborectalis fails to relax). Laxative classes act at different points: bulk agents retain water, osmotic agents draw it in, stimulants increase motility, and prucalopride is a 5-HT4 agonist.",
  },
  normal: {
    beginner: "The large bowel moves waste along and takes water out of it. When the rectum fills, you feel the urge and relax the muscles to let it out.",
    student:
      "Colonic transit takes typically 1 to 3 days with high-amplitude propagating contractions after meals (gastrocolic reflex). Rectal distension triggers relaxation of the internal sphincter; voluntary relaxation of the external sphincter and puborectalis allows defecation.",
    advanced: "The longer stool stays in the colon, the more water is absorbed, which is why stool form (Bristol scale) tracks transit time.",
  },
  keyPoints: [
    "Look for red flags such as features of colorectal cancer.",
    "Examine the abdomen and rectum; treat faecal loading or impaction first.",
    "Review and stop drugs that cause constipation where possible.",
    "Laxatives in steps: bulk-forming, then osmotic, then add stimulant.",
    "Aim for soft formed stools without straining at least 3 times a week.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Low fibre and fluid, immobility, drugs or disease",
      why: {
        beginner: "Not eating enough fibre, not moving, some medicines or illnesses slow the bowel.",
        student: "Secondary causes include opioids, anticholinergics, iron, hypothyroidism, hypercalcaemia, neurological disease and colorectal cancer.",
      },
      claims: ["GI-CON-001", "GI-CON-010"],
    },
    {
      id: "slow",
      kind: "process",
      label: "Slow colonic transit",
      from: [{ id: "cause", verb: "reduces colonic propulsion", type: "causes" }],
      predict: "If stool stays longer in the colon, what happens to its water content?",
      why: "Fewer propulsive contractions move stool slowly.",
      claims: ["GI-CON-010"],
    },
    {
      id: "hard",
      kind: "process",
      label: "More water absorbed: hard stool",
      from: [{ id: "slow", verb: "allows more water absorption from", type: "causes" }],
      why: "Hard, small stools are harder to pass.",
      claims: ["GI-CON-010"],
    },
    {
      id: "outlet",
      kind: "process",
      label: "Defecatory disorder (pelvic floor dyssynergia)",
      from: [{ id: "cause", verb: "or impaired coordination of", type: "causes" }],
      why: "The pelvic floor tightens instead of relaxing during straining; CKS suggests assessing this when constipation is refractory.",
      claims: ["GI-CON-003"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Infrequent, hard stools, straining, incomplete emptying",
      from: [
        { id: "hard", verb: "is difficult to pass", type: "causes" },
        { id: "outlet", verb: "blocks evacuation", type: "causes" },
      ],
      why: "Fewer than 3 spontaneous bowel movements a week is part of the Rome IV criteria.",
      claims: ["GI-CON-001"],
    },
    {
      id: "impaction",
      kind: "complication",
      label: "Faecal loading and impaction with overflow",
      from: [{ id: "symptoms", verb: "progresses to", type: "worsens" }],
      why: "Retained faeces mean spontaneous evacuation is unlikely; liquid stool leaks around the mass.",
      claims: ["GI-CON-001", "GI-CON-002"],
    },
    {
      id: "systemic",
      kind: "complication",
      label: "Urinary retention, delirium, pain",
      from: [{ id: "impaction", verb: "can cause", type: "risk" }],
      why: "A loaded rectum presses on the bladder neck; in frail older people constipation can contribute to confusion.",
      claims: ["GI-CON-010"],
    },
  ],
  mindMap: [
    { label: "Definitions", items: ["Fewer than 3 a week", "Chronic: 3 months", "Functional", "Secondary", "Impaction"] },
    { label: "Secondary causes", items: ["Opioids", "Anticholinergics", "Iron", "Hypothyroidism", "Hypercalcaemia", "Colorectal cancer", "Parkinson disease"] },
    { label: "Assessment", items: ["Red flags", "Stool pattern (Bristol)", "Impaction, incontinence", "Medicines", "Abdominal and rectal exam"] },
    { label: "Laxatives", items: ["Bulk-forming (ispaghula)", "Osmotic (macrogol)", "Stimulant (senna, bisacodyl)", "Prucalopride if criteria met"] },
  ],
  presentation: {
    symptoms: [
      { text: "Infrequent or hard stools, straining", node: "symptoms", presents: ["constipation-presentation", "bowel-habit-change"], claims: ["GI-CON-001"] },
      { text: "Bloating and abdominal discomfort", node: "slow", presents: ["abdominal-pain", "abdominal-distension"] },
      { text: "Overflow soiling or incontinence", node: "impaction", presents: ["faecal-incontinence", "diarrhoea"], claims: ["GI-CON-002"] },
    ],
    signs: [
      { text: "Palpable stool in the abdomen", node: "impaction", presents: ["abdominal-mass"] },
      { text: "Hard stool on rectal examination", node: "impaction", claims: ["GI-CON-002"] },
    ],
    labs: [
      { text: "Bloods if refractory: for example calcium, thyroid function, FBC (exact panel not checked)", node: "cause", claims: ["GI-CON-003"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, red flags, abdominal and rectal examination",
        shows: {
          beginner: "Asking questions and a gentle examination find the cause and any danger signs.",
          student: "Identify red flags for colorectal cancer, normal pattern, impaction, incontinence, drugs and secondary causes.",
        },
        node: "impaction",
        claims: ["GI-CON-002"],
      },
    ],
    confirmatory: [
      { test: "Blood tests if refractory", shows: "To exclude an underlying cause.", node: "cause", claims: ["GI-CON-003"] },
    ],
    definitive: [
      { test: "Specialist tests (for example anorectal physiology)", shows: "For suspected defecatory disorder or refractory symptoms.", node: "outlet", claims: ["GI-CON-003"] },
    ],
  },
  management: {
    immediate: [
      { action: "Treat faecal loading or impaction first if present", claims: ["GI-CON-002"] },
      { action: "Manage secondary causes; reduce or stop drugs contributing to constipation", claims: ["GI-CON-002"] },
    ],
    firstLine: [
      { action: "Lifestyle: dietary fibre, fluid intake, activity", claims: ["GI-CON-002"] },
      { action: "Bulk-forming laxative first", claims: ["GI-CON-002"] },
    ],
    definitive: [
      { action: "Add or switch to an osmotic laxative, then add a stimulant if needed; titrate to soft formed stools at least 3 times a week", claims: ["GI-CON-002"] },
      { action: "Consider a short trial of prucalopride if symptoms persist and prescribing criteria are met", claims: ["GI-CON-002"] },
    ],
    escalation: [
      { action: "Refer if colorectal cancer suspected, an unmanageable secondary cause, or persistent symptoms despite optimal care", claims: ["GI-CON-003"] },
    ],
  },
  reasoning: [
    { answer: "The colon propels stool and absorbs water; defecation needs rectal sensation and pelvic floor relaxation." },
    { answer: "Slow transit dries the stool, or a defecatory disorder blocks evacuation." },
    { answer: "Hard infrequent stools, straining and incomplete emptying; impaction can cause overflow leakage." },
    { answer: "Fewer than 3 bowel movements a week, hard stools, culprit drugs, impaction on rectal exam." },
    { answer: "Colorectal cancer, hypothyroidism, hypercalcaemia, neurological disease, IBS with constipation." },
    { answer: "Weight loss, rectal bleeding, anaemia or new change in older adults need investigation." },
    { answer: "Treat impaction, review drugs, lifestyle, stepped laxatives, prucalopride if criteria met." },
    { answer: "Do not mistake overflow for diarrhoea; do not give antidiarrhoeals." },
  ],
  twist: {
    change: "A 70-year-old man with new constipation over 2 months, weight loss and iron-deficiency anaemia.",
    consequence: "New change in bowel habit with anaemia and weight loss: offer FIT and refer on a suspected colorectal cancer pathway if positive.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why opioids cause constipation.",
      prompt: "Think about receptors in the gut wall.",
      keyPoints: ["Opioid receptors in the enteric nervous system", "Reduce propulsive contractions", "Slower transit and more water absorbed", "Increase sphincter tone"],
      model: "Opioids act on mu receptors in the enteric nervous system, reducing propulsive peristalsis and secretion. Transit slows, more water is absorbed and stools harden; sphincter tone also rises.",
      rule: "Slow gut, dry stool.",
    },
    q2: {
      kind: "recognition",
      stem: "A frail woman has daily loose stool leakage, abdominal distension and hard stool filling the rectum.",
      prompt: "What is happening?",
      keyPoints: ["Faecal impaction", "Liquid stool leaks around the mass", "Overflow, not true diarrhoea", "Treat impaction first"],
      model: "Faecal impaction with overflow: liquid stool from above leaks around hard retained faeces. Treat the impaction first, then prevent recurrence.",
      answerLabel: "Impaction with overflow",
      rule: "Leaking around the plug.",
    },
    q3: {
      kind: "investigation",
      stem: "A man has chronic constipation.",
      lead: "Which part of the assessment is essential?",
      options: [
        { text: "Abdominal and rectal examination with a red flag review", why: "Correct. CKS." },
        { text: "Colonoscopy for everyone", why: "Only if red flags or specialist indication.", errorType: "knowledge" },
        { text: "Abdominal X-ray for everyone", why: "Not routinely needed.", errorType: "knowledge" },
        { text: "Stool culture", why: "Not for constipation.", errorType: "knowledge" },
        { text: "No examination needed", why: "Examination finds impaction and red flags.", errorType: "application" },
      ],
      correct: 0,
      explanation: "History, red flags and examination guide everything else.",
      rule: "Examine, including the rectum.",
    },
    q4: {
      kind: "management",
      stem: "An adult with chronic functional constipation has not improved with diet and fluids.",
      lead: "What is the usual first laxative?",
      options: [
        { text: "Bulk-forming laxative", why: "Correct. CKS stepped approach." },
        { text: "Prucalopride", why: "Considered only if symptoms persist and criteria are met.", errorType: "sequencing" },
        { text: "Phosphate enema daily", why: "Not first-line maintenance.", errorType: "sequencing" },
        { text: "Loperamide", why: "Worsens constipation.", errorType: "mechanism" },
        { text: "Linaclotide", why: "A later option for IBS with constipation.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Bulk-forming first, then osmotic, then add stimulant.",
      rule: "Bulk, osmotic, stimulant.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman strains for long periods and feels a blockage, needing to press on the perineum to pass soft stool.",
      lead: "Which mechanism is most likely?",
      options: [
        { text: "Defecatory disorder (pelvic floor dyssynergia)", why: "Correct. Soft stool that is hard to pass suggests an outlet problem." },
        { text: "Slow transit", why: "Would cause hard, infrequent stools rather than difficulty passing soft stool.", errorType: "discrimination" },
        { text: "Hypothyroidism", why: "Causes slow transit.", errorType: "discrimination" },
        { text: "Opioid use", why: "Causes slow transit and hard stool.", errorType: "discrimination" },
        { text: "IBS with diarrhoea", why: "Opposite pattern.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "CKS suggests assessing for defecatory disorders when constipation is refractory.",
      rule: "Soft but stuck: think outlet.",
    },
  },
  levels: {
    "Low fibre and fluid, immobility, drugs or disease": { beginner: "Diet, not moving, medicines or illness" },
    "Slow colonic transit": { beginner: "The bowel moves slowly" },
    "More water absorbed: hard stool": { beginner: "Poo dries out and hardens" },
    "Defecatory disorder (pelvic floor dyssynergia)": { beginner: "The bottom muscles do not relax" },
    "Infrequent, hard stools, straining, incomplete emptying": { beginner: "Hard poo, straining, not finishing" },
    "Faecal loading and impaction with overflow": { beginner: "Blocked up, with leaking" },
    "Urinary retention, delirium, pain": { beginner: "Bladder problems and confusion" },
  },
  enquiry: {
    opening: "Constipation seems simple, but people with the same symptom can have very different problems underneath.",
    questions: [
      {
        question: "How much does the gut microbiome influence transit time?",
        status: "emerging",
        answer: {
          beginner: "Gut bacteria may help set how fast the bowel moves. Scientists are still finding out how.",
          student: "Bacterial products such as short-chain fatty acids and methane may affect motility; people with slow transit have different bacterial profiles.",
          advanced: "Methane production by archaea has been associated with slower transit; whether this is cause or effect is unresolved.",
        },
        discriminate: "Would changing the microbiome change transit time in a controlled trial?",
        limits: "Transit time itself changes which bacteria thrive.",
      },
    ],
  },
  sources: [S.cksConstipation, S.textbook],
  claims: [
    { id: "GI-CON-001", text: "Unsatisfactory defecation from infrequent stools, difficult passage or incomplete emptying; Rome IV includes fewer than 3 spontaneous bowel movements a week; chronic at least 3 months; impaction means spontaneous evacuation unlikely; functional versus secondary (drug or condition); commoner in women, elderly and pregnancy.", source: "cks-constipation", locator: "Summary", review: "unreviewed" },
    { id: "GI-CON-002", text: "Assess red flags, pattern, impaction and incontinence, risk factors and secondary causes, previous treatments; abdominal and rectal examination; manage secondary causes and culprit drugs; lifestyle advice; treat impaction first; bulk-forming then osmotic then stimulant; consider prucalopride if criteria met; titrate to soft formed stools at least 3 times a week.", source: "cks-constipation", locator: "Summary: assessment and management", review: "unreviewed" },
    { id: "GI-CON-003", text: "If refractory: blood tests to exclude a cause, assess for defecatory disorder; refer if cancer suspected, unmanageable secondary cause, or persistent symptoms; consider continence service or dietitian.", source: "cks-constipation", locator: "Summary: refractory symptoms", review: "unreviewed" },
    { id: "GI-CON-010", text: "Mechanism: slow transit, water absorption and stool form, opioid mu receptors, anticholinergic effects, overflow, pelvic floor dyssynergia, urinary retention and delirium with impaction.", source: "physiology-text", review: "unreviewed" },
  ],
};
