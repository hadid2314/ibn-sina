import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Constipation (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const constipationPresentation: TopicPage = {
  slug: "constipation-presentation",
  vignette: {
    text:
      "An 84-year-old woman in a care home has become more confused over three days. Staff say she has not opened her bowels for a week and now has small amounts of liquid stool leaking. She was started on co-codamol for hip pain a fortnight ago. Her abdomen is mildly distended and she has a palpable, indentable mass in the left iliac fossa. She has not passed urine for 12 hours and her bladder is palpable.",
    question: "What explains the leaking stool, the confusion and the full bladder, and what should be done first?",
    reveal:
      "Faecal impaction from opioid-induced constipation, with overflow diarrhoea, urinary retention and delirium. Do a rectal examination, catheterise, check calcium, U&E and thyroid function, and clear the rectum (suppositories or enema if loaded, then an osmotic laxative such as macrogol with a stimulant). Review the opioid and prescribe laxatives with it.",
  },
  summary: {
    beginner:
      "Constipation means opening the bowels less often than usual, or passing hard stools that are difficult to get out. It is usually caused by low fibre, low fluids, not moving much or medicines such as strong painkillers. New constipation in an older person, or constipation with bleeding, weight loss or vomiting, needs checking for a blockage.",
    student:
      "Constipation: infrequent, hard or difficult-to-pass stools, often with straining or incomplete evacuation. Mechanisms: slow transit (diet, immobility, dehydration, opioids, anticholinergics, iron, calcium-channel blockers, hypothyroidism, hypercalcaemia, hypokalaemia, neurological disease), defecation disorders (dyssynergia, rectocele, painful fissure), and mechanical obstruction (colorectal cancer, stricture). Red flags: new onset in an older adult, rectal bleeding, weight loss, iron deficiency anaemia, mass, and absolute constipation with vomiting and distension (obstruction). Initial tests: rectal examination, FBC, U&E, calcium, TFT, glucose; abdominal X-ray only if obstruction suspected. Treatment: fluid, fibre and activity; bulk-forming laxative first, then osmotic (macrogol), then stimulant; opioid-induced constipation: osmotic plus stimulant, avoid bulk-forming. Faecal impaction: rectal measures then oral macrogol.",
    advanced:
      "Slow-transit constipation and dyssynergic defecation look alike in the clinic but respond to different treatments: laxatives for the first, biofeedback retraining of pelvic floor coordination for the second. Anorectal manometry and balloon expulsion testing separate them when standard treatment fails. In children, Hirschsprung disease must be considered when meconium passage was delayed.",
  },
  normal: {
    beginner: "Food waste moves along the bowel over a day or two while water is soaked up. When the back passage fills, you feel the urge, relax and push.",
    student:
      "Colonic segmentation and mass movements propel stool; water is absorbed throughout. Rectal distension triggers the rectoanal inhibitory reflex (internal sphincter relaxes); defecation then needs voluntary relaxation of the external sphincter and puborectalis with a rise in abdominal pressure.",
    advanced: "The gastrocolic reflex after meals drives mass movements, which is why bowel training uses the post-breakfast window.",
  },
  keyPoints: [
    "Ask what the patient means: frequency, hardness, straining or incomplete emptying.",
    "Review medicines: opioids, anticholinergics, iron, calcium-channel blockers.",
    "Absolute constipation with vomiting and distension: think bowel obstruction.",
    "Leakage of liquid stool in an older person may be overflow from impaction.",
    "Opioid-induced constipation: osmotic plus stimulant; avoid bulk-forming laxatives.",
  ],
  mechanism: [
    {
      id: "defecation",
      kind: "trigger",
      label: "Colonic transit and a coordinated defecation reflex",
      why: {
        beginner: "Stool needs to move along the bowel and then be pushed out with the right muscles relaxing.",
        student: "Propulsive colonic motility, water absorption, rectal sensation, and coordinated sphincter and puborectalis relaxation.",
      },
      claims: ["GIP-CON-010"],
    },
    {
      id: "slow",
      kind: "process",
      label: "Transit slows and more water is absorbed",
      from: [{ id: "defecation", verb: "fails when motility is reduced, so", type: "causes" }],
      predict: "Why do opioids make stools hard as well as infrequent?",
      why: {
        beginner: "When the bowel moves slowly, more water is soaked out and stools become hard.",
        student: "Low fibre and fluid, immobility, opioids (mu-receptors on enteric neurones), anticholinergics, iron, hypothyroidism, hypercalcaemia, hypokalaemia.",
      },
      claims: ["GIP-CON-010"],
    },
    {
      id: "outlet",
      kind: "process",
      label: "Pelvic floor fails to relax or the outlet hurts",
      from: [{ id: "defecation", verb: "fails at the exit when", type: "causes" }],
      why: {
        beginner: "Stool reaches the end but the muscles squeeze instead of relaxing, or it hurts too much to push.",
        student: "Dyssynergic defecation, rectocele, rectal intussusception, painful anal fissure: straining, incomplete evacuation, digitation.",
      },
      claims: ["GIP-CON-010"],
    },
    {
      id: "mechanical",
      kind: "process",
      label: "Lumen is narrowed or blocked",
      from: [{ id: "defecation", verb: "is physically blocked when", type: "causes" }],
      why: {
        beginner: "A growth, scar or twist blocks the bowel.",
        student: "Colorectal cancer, diverticular stricture, volvulus, hernia, extrinsic pelvic mass.",
      },
      claims: ["GIP-CON-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Nerve supply to the bowel is disrupted",
      from: [{ id: "defecation", verb: "loses its control when", type: "causes" }],
      why: {
        beginner: "Damage to the nerves that control the bowel stops it working properly.",
        student: "Spinal cord injury, cauda equina syndrome, multiple sclerosis, Parkinson's disease, diabetic autonomic neuropathy; Hirschsprung disease in infants.",
      },
      claims: ["GIP-CON-010"],
    },
    {
      id: "hard",
      kind: "symptom",
      label: "Infrequent, hard stools with straining",
      from: [
        { id: "slow", verb: "produces", type: "reveals" },
        { id: "outlet", verb: "produces straining in", type: "reveals" },
      ],
      why: {
        beginner: "The person goes less often, stools are hard and they have to strain.",
        student: "Bristol stool types 1 to 2; incomplete evacuation and manual help suggest an outlet problem.",
      },
      claims: ["GIP-CON-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Calcium, thyroid, potassium and blood count",
      from: [{ id: "slow", verb: "may be explained by abnormal", type: "reveals" }],
      why: {
        beginner: "Blood tests look for chemical and hormone causes and hidden bleeding.",
        student: "Hypercalcaemia, hypothyroidism and hypokalaemia slow the gut; iron deficiency anaemia suggests a tumour.",
      },
      claims: ["GIP-CON-020"],
    },
    {
      id: "impaction",
      kind: "complication",
      label: "Faecal impaction with overflow",
      from: [{ id: "hard", verb: "if retained leads to", type: "risk" }],
      why: {
        beginner: "A hard mass of stool gets stuck and liquid stool leaks around it.",
        student: "Overflow diarrhoea, urinary retention, delirium in older people, stercoral ulceration and, rarely, perforation.",
      },
      claims: ["GIP-CON-010"],
    },
    {
      id: "obstruction",
      kind: "complication",
      label: "Large bowel obstruction",
      from: [{ id: "mechanical", verb: "if complete causes", type: "risk" }],
      why: "Absolute constipation, colicky pain, distension and late vomiting; caecal distension risks perforation, especially with a competent ileocaecal valve.",
      claims: ["GIP-CON-010"],
    },
  ],
  mindMap: [
    { label: "Slow transit", items: ["Low fibre and fluid", "Immobility", "Opioids", "Anticholinergics", "Iron and calcium supplements", "Hypothyroidism", "Hypercalcaemia", "Hypokalaemia"] },
    { label: "Outlet", items: ["Dyssynergic defecation", "Rectocele", "Anal fissure", "Haemorrhoids"] },
    { label: "Mechanical", items: ["Colorectal cancer", "Diverticular stricture", "Volvulus", "Pelvic mass"] },
    { label: "Neurological", items: ["Spinal cord injury", "Cauda equina syndrome", "Parkinson's disease", "Multiple sclerosis", "Hirschsprung disease"] },
    { label: "Red flags", items: ["New onset in an older adult", "Rectal bleeding", "Weight loss", "Iron deficiency anaemia", "Vomiting and distension", "Saddle anaesthesia"] },
    { label: "Treatment ladder", items: ["Fluid, fibre, activity", "Bulk-forming laxative", "Osmotic laxative", "Stimulant laxative", "Rectal measures for impaction"] },
  ],
  presentation: {
    symptoms: [
      { text: "Infrequent hard stools and straining", node: "hard", claims: ["GIP-CON-010"] },
      { text: "Incomplete emptying or needing to press to pass stool", node: "outlet" },
      { text: "Leakage of liquid stool in an older person", node: "impaction", presents: ["faecal-incontinence", "diarrhoea"] },
      { text: "No stool or flatus, vomiting and distension", node: "obstruction", presents: ["vomiting", "abdominal-distension"] },
      { text: "New change with rectal bleeding or weight loss", node: "mechanical", presents: ["bleeding-per-rectum", "weight-loss", "bowel-habit-change"] },
      { text: "Back pain with numbness in the saddle area or urinary symptoms", node: "neuro", presents: ["back-pain", "urinary-symptoms"] },
      { text: "Confusion in an older person", node: "impaction", presents: ["confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Indentable left iliac fossa mass", node: "hard", presents: ["abdominal-mass"] },
      { text: "Hard stool in the rectum on examination", node: "impaction" },
      { text: "Fissure on gentle anal inspection", node: "outlet", presents: ["perianal-symptoms"] },
      { text: "Palpable bladder", node: "impaction" },
      { text: "Tympanic, distended abdomen", node: "obstruction" },
    ],
    labs: [
      { text: "Raised calcium, low potassium or raised TSH", node: "tests" },
      { text: "Iron deficiency anaemia", node: "tests", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of stool pattern and medicines, abdominal examination and digital rectal examination",
        shows: {
          beginner: "Finds the cause and checks if the back passage is loaded or there is a lump.",
          student: "Defines the problem, identifies drugs, detects impaction, fissure, rectal mass and poor sphincter relaxation on straining.",
        },
        node: "hard",
        claims: ["GIP-CON-001"],
      },
      { test: "FBC, U&E, calcium, TFT, glucose when the cause is unclear or symptoms are new", shows: "Metabolic and endocrine causes, anaemia.", node: "tests", claims: ["GIP-CON-001", "GIP-CON-020"] },
    ],
    confirmatory: [
      { test: "Abdominal X-ray or CT if obstruction is suspected", shows: "Dilated bowel, volvulus, level of obstruction; not routinely needed for simple constipation.", node: "obstruction", claims: ["GIP-CON-020"] },
    ],
    definitive: [
      { test: "Colonoscopy if red flags; anorectal physiology tests if refractory", shows: "Tumour or stricture; dyssynergia or slow transit.", node: "mechanical", claims: ["GIP-CON-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected obstruction: nil by mouth, IV fluids, nasogastric tube if vomiting, urgent surgical review; do not give stimulant laxatives", claims: ["GIP-CON-020"] },
      { action: "Faecal impaction: rectal measures (suppository or enema) for hard stool in the rectum, or oral macrogol for soft impaction; catheterise if in retention", claims: ["GIP-CON-001", "GIP-CON-020"] },
    ],
    firstLine: [
      { action: "Lifestyle: fluids, fibre, activity, regular toilet routine after meals", claims: ["GIP-CON-001"] },
      { action: "Laxatives in sequence: bulk-forming (ispaghula) first, then osmotic (macrogol), then add a stimulant (senna or bisacodyl)", claims: ["GIP-CON-001"] },
      { action: "Opioid-induced: prescribe an osmotic and a stimulant laxative with the opioid; avoid bulk-forming laxatives", claims: ["GIP-CON-020"] },
    ],
    definitive: [
      { action: "Treat the cause: stop or change constipating medicines, correct calcium, potassium or thyroid function, treat fissure", claims: ["GIP-CON-001"] },
    ],
    escalation: [
      { action: "Red flags: urgent suspected-cancer referral; refractory chronic constipation: specialist referral for physiology testing, biofeedback or prucalopride; saddle anaesthesia: emergency spinal imaging", claims: ["GIP-CON-001", "GIP-CON-020"] },
    ],
  },
  reasoning: [
    { answer: "Colonic transit, water absorption and a coordinated defecation reflex produce soft, regular stools." },
    { answer: "Transit slows, the outlet fails to relax, the lumen is blocked or the nerve supply is disrupted." },
    { answer: "Stools harden and are retained, leading to impaction, overflow, urinary retention and, with a blockage, obstruction." },
    { answer: "Infrequent hard stools, straining, incomplete emptying, or overflow leakage and confusion in older people." },
    { answer: "Most likely: diet, immobility, medicines, IBS with constipation. Most dangerous: colorectal cancer, bowel obstruction or volvulus, cauda equina syndrome, hypercalcaemia." },
    { answer: "Absolute constipation with vomiting and distension, rectal bleeding, weight loss, anaemia, new onset in an older adult, saddle anaesthesia." },
    { answer: "Exclude obstruction and red flags, treat the cause, then use lifestyle measures and a stepwise laxative ladder." },
    { answer: "Obstruction goes to surgery; red flags to urgent referral; opioids need a laxative from the start." },
  ],
  twist: {
    change: "The same woman stops passing flatus, vomits, and her abdomen becomes tense and tympanic; an X-ray shows a hugely dilated loop arising from the pelvis.",
    consequence: "Sigmoid volvulus: no laxatives; nil by mouth, fluids and urgent surgical review for endoscopic decompression, with surgery if there is ischaemia or perforation.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why opioids cause constipation.",
      prompt: "Where are the receptors and what do they do to motility and secretion?",
      keyPoints: ["Mu-opioid receptors on enteric neurones", "Reduced propulsive peristalsis", "Longer transit means more water absorbed", "Reduced secretion and increased sphincter tone", "Tolerance does not develop to this effect"],
      model: "Opioids act on mu-receptors in the enteric nervous system, reducing propulsive peristalsis and intestinal secretion and increasing sphincter tone. Slower transit lets the colon absorb more water, so stools become hard and infrequent. Tolerance to this effect develops little, so laxatives are needed for as long as the opioid is taken.",
      rule: "Opioid: prescribe a laxative.",
    },
    q2: {
      kind: "recognition",
      stem: "A 76-year-old man has not passed stool or flatus for three days, with colicky pain, a distended tympanic abdomen and vomiting. He recently lost weight.",
      prompt: "What is the most dangerous likely cause and what comes first?",
      keyPoints: ["Large bowel obstruction", "Likely colorectal cancer", "Nil by mouth, IV fluids, nasogastric tube", "Urgent CT and surgical review", "No laxatives"],
      model: "Large bowel obstruction, probably from colorectal cancer. Keep nil by mouth, give IV fluids, decompress with a nasogastric tube if vomiting, arrange CT and urgent surgical review, and avoid laxatives.",
      answerLabel: "Large bowel obstruction",
      rule: "No stool, no flatus, vomiting: obstruction.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 40-year-old woman strains for long periods, feels she has not emptied, and sometimes presses on the perineum to pass soft stool.",
      lead: "What is the most likely mechanism?",
      options: [
        { text: "Defecation disorder (outlet dysfunction)", why: "Correct. Difficulty passing even soft stool and digitation suggest an outlet problem." },
        { text: "Slow-transit constipation", why: "Usually infrequent hard stools rather than difficulty passing soft stool.", errorType: "discrimination" },
        { text: "Hypothyroidism", why: "Causes slow transit with other systemic features.", errorType: "mechanism" },
        { text: "Colorectal cancer", why: "No red flags described.", errorType: "discrimination" },
        { text: "Opioid-induced constipation", why: "No opioid history.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Trouble expelling soft stool points to the outlet, not transit.",
      rule: "Soft but stuck: outlet problem.",
    },
    q4: {
      kind: "investigation",
      stem: "An older man has new constipation, thirst, abdominal pain and confusion. He is not obstructed.",
      lead: "Which blood test is most important?",
      options: [
        { text: "Adjusted calcium", why: "Correct. Hypercalcaemia causes constipation, thirst, pain and confusion." },
        { text: "Amylase", why: "Not relevant to this cluster.", errorType: "guessing" },
        { text: "CEA", why: "Tumour markers are not diagnostic.", errorType: "knowledge" },
        { text: "Troponin", why: "No cardiac features.", errorType: "guessing" },
        { text: "Faecal calprotectin", why: "For inflammatory diarrhoea, not constipation with confusion.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Hypercalcaemia slows gut smooth muscle and causes polyuria and confusion; it may reflect malignancy.",
      rule: "Constipation plus confusion: check calcium.",
    },
    q5: {
      kind: "management",
      stem: "A woman starting regular morphine for cancer pain asks how to prevent constipation.",
      lead: "What is the most appropriate prescription?",
      options: [
        { text: "An osmotic laxative and a stimulant laxative started with the opioid", why: "Correct. Treats both hard stool and reduced motility." },
        { text: "Ispaghula husk", why: "Bulk-forming laxatives can worsen opioid-induced constipation and risk obstruction.", errorType: "mechanism" },
        { text: "Wait until constipation develops", why: "Prevention is better; constipation is near universal.", errorType: "sequencing" },
        { text: "Loperamide", why: "An opioid antidiarrhoeal; makes it worse.", errorType: "knowledge" },
        { text: "Increase dietary fibre alone", why: "Insufficient for opioid-induced constipation.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Start laxatives with the opioid: an osmotic to soften stool and a stimulant to drive motility.",
      rule: "Opioid: soften and push.",
    },
  },
  levels: {
    "Colonic transit and a coordinated defecation reflex": { beginner: "The bowel moves stool and the muscles push it out" },
    "Transit slows and more water is absorbed": { beginner: "Slow bowel, hard stool" },
    "Pelvic floor fails to relax or the outlet hurts": { beginner: "The exit muscles do not relax" },
    "Lumen is narrowed or blocked": { beginner: "Something blocks the bowel" },
    "Nerve supply to the bowel is disrupted": { beginner: "The bowel nerves are damaged" },
    "Infrequent, hard stools with straining": { beginner: "Hard stools and straining" },
    "Calcium, thyroid, potassium and blood count": { beginner: "Blood tests for causes" },
    "Faecal impaction with overflow": { beginner: "Stuck stool with leaking" },
    "Large bowel obstruction": { beginner: "A blocked large bowel" },
  },
  enquiry: {
    opening: "Fibre is the first advice for constipation, yet some people get worse when they eat more of it.",
    questions: [
      {
        question: "Why does extra fibre help some people with constipation and worsen others?",
        status: "established",
        answer: {
          beginner: "Fibre adds bulk, which helps a bowel that moves but not one that is very slow or blocked at the exit.",
          student: "Fibre holds water and adds bulk, stimulating propulsion in normal-transit constipation. In slow-transit constipation or outlet dysfunction the extra bulk is not moved on effectively, causing bloating and discomfort.",
          advanced: "Response depends on the fibre type and fermentation, which adds gas; that is one reason bulk-forming laxatives are avoided with opioids and in suspected obstruction.",
        },
        discriminate: "Compare fibre response in people classified by transit studies and anorectal testing.",
        limits: "Many people are never classified by mechanism, so treatment is often trial and error.",
        claims: ["GIP-CON-010"],
      },
    ],
  },
  sources: [S.cksConstipation, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-CON-010", text: "Colonic motility and the defecation reflex; slow-transit, outlet, mechanical and neurological mechanisms of constipation; opioid action on enteric mu-receptors; metabolic causes; faecal impaction with overflow, urinary retention and delirium; large bowel obstruction and volvulus; fibre response by mechanism; Hirschsprung disease. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-CON-001", text: "Constipation is unsatisfactory defecation from infrequent stools, difficulty passing stools or incomplete emptying; Rome IV includes fewer than three spontaneous bowel movements a week; chronic means at least 3 months. It may be functional or secondary to drugs or disease, and is commoner in women, older people and pregnancy. Assess red flags (such as for colorectal cancer), usual pattern, impaction or incontinence, associated symptoms, impact, secondary causes and treatments tried, with abdominal and rectal examination. Manage secondary causes and stop contributing drugs; advise on fibre, fluids and activity; treat faecal loading or impaction first; then stepped laxatives: bulk-forming first, then add or switch to an osmotic laxative, then add a stimulant; consider prucalopride if criteria are met; titrate to soft formed stools at least three times a week. If refractory, blood tests and assessment for a defecatory disorder. Refer to gastroenterology or colorectal surgery for suspected cancer, unmanageable secondary causes or persistent symptoms.", source: "cks-constipation", locator: "Summary", review: "unreviewed" },
    { id: "GIP-CON-020", text: "Imaging for obstruction and its emergency management; colonoscopy; anorectal physiology; rectal measures for impaction; opioid-induced constipation regimen. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
