import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Faecal incontinence (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const faecalIncontinence: TopicPage = {
  slug: "faecal-incontinence",
  vignette: {
    text:
      "An 84-year-old woman in a care home has been soiling her pad several times a day for two weeks with small amounts of liquid brown stool. Staff report she has not had a formed bowel movement for over a week. She takes co-codamol for knee pain and has become more muddled. Her abdomen is mildly distended and a hard mass is felt in the left iliac fossa.",
    question: "Why is she leaking liquid stool, and what should be done first?",
    reveal:
      "Overflow from faecal impaction. Hard stool loaded in the rectum and colon stretches the rectum and relaxes the internal sphincter, and liquid stool from higher up leaks around the obstruction. Opioid constipation is the likely cause. Confirm with a rectal examination, clear the impaction (enemas or suppositories, then oral laxatives), review the opioid, and check for urinary retention and delirium triggers.",
  },
  summary: {
    beginner:
      "Faecal incontinence means leaking stool or wind without meaning to. It is common, embarrassing and often hidden. Causes include weak or torn back-passage muscles (often after childbirth), damaged nerves, diarrhoea, and severe constipation where liquid stool leaks around a blockage. Most people can be helped, so it is worth asking about.",
    student:
      "Faecal incontinence: involuntary loss of liquid or solid stool. Continence needs stool of manageable consistency, a compliant rectum that stores and senses filling, intact internal and external anal sphincters and puborectalis, intact pudendal and spinal nerves, and the cognitive ability and mobility to reach a toilet. Common causes: obstetric sphincter injury, overflow from faecal impaction, diarrhoea (IBD, infection), neurological disease (spinal cord lesions, multiple sclerosis, dementia, diabetes), rectal prolapse and anorectal surgery. New incontinence with back pain or saddle anaesthesia is cauda equina syndrome until proven otherwise. Management: treat the cause, adjust stool consistency, pelvic floor training, then specialist assessment.",
    advanced:
      "Urge incontinence (with warning) suggests external sphincter weakness or reduced rectal capacity; passive incontinence (without awareness) suggests internal sphincter dysfunction or impaired sensation. Endoanal ultrasound shows sphincter defects; anorectal manometry measures resting (internal) and squeeze (external) pressures. Symptoms after an obstetric tear may appear decades later as muscle and nerve function decline with age.",
  },
  normal: {
    beginner: "Muscles around the back passage stay closed at rest. When the rectum fills you feel the urge and can squeeze the outer muscle until you reach a toilet.",
    student:
      "The internal anal sphincter (smooth muscle, autonomic) provides most resting tone. Rectal distension triggers the rectoanal inhibitory reflex, relaxing the internal sphincter so the anal canal can sample contents. The external sphincter and puborectalis (striated, pudendal nerve, S2 to S4) contract voluntarily to defer defecation while the rectum accommodates.",
    advanced: "The anorectal angle maintained by puborectalis, anal cushions and rectal compliance all contribute; continence fails when several components are weakened together.",
  },
  keyPoints: [
    "Always ask: many patients will not volunteer it.",
    "Liquid leakage in a constipated older person: overflow from faecal impaction.",
    "New incontinence with back pain, leg symptoms or saddle anaesthesia: cauda equina syndrome, emergency.",
    "Obstetric sphincter injury is a leading cause in women.",
    "Treat the cause and stool consistency first; pelvic floor training next; surgery for selected patients.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Sphincters, rectal storage and sensation keep continence",
      why: {
        beginner: "Muscles, a stretchy rectum and good feeling let you hold on until the right time.",
        student: "Internal sphincter resting tone, external sphincter and puborectalis squeeze, rectal compliance and sensation, pudendal and sacral nerves, and cognition all contribute.",
      },
      claims: ["GIP-FIN-010"],
    },
    {
      id: "sphincter",
      kind: "process",
      label: "Sphincter injury or weakness",
      from: [{ id: "normal", verb: "fails when childbirth, surgery or age cause", type: "causes" }],
      why: {
        beginner: "The muscles around the back passage can be torn in childbirth or weakened by age or operations.",
        student: "Obstetric anal sphincter injury, fistula or haemorrhoid surgery, ageing; external sphincter damage causes urge incontinence, internal sphincter damage causes passive soiling.",
      },
      claims: ["GIP-FIN-010"],
    },
    {
      id: "neuro",
      kind: "process",
      label: "Nerve damage loses sensation and squeeze",
      from: [{ id: "normal", verb: "fails when nerve injury causes", type: "causes" }],
      why: {
        beginner: "If the nerves are damaged you may not feel the rectum filling or be able to squeeze.",
        student: "Cauda equina compression, spinal cord injury, multiple sclerosis, diabetic neuropathy, pudendal nerve stretch in childbirth; dementia and stroke impair voluntary control.",
      },
      claims: ["GIP-FIN-010"],
    },
    {
      id: "loose",
      kind: "process",
      label: "Loose, urgent stool overwhelms the sphincters",
      from: [{ id: "normal", verb: "is overwhelmed when diarrhoea causes", type: "causes" }],
      why: {
        beginner: "Runny stool arriving quickly is much harder to hold.",
        student: "Infection, IBD, laxative excess, bile acid diarrhoea; reduced rectal compliance in proctitis or after radiotherapy adds urgency.",
      },
      claims: ["GIP-FIN-010"],
    },
    {
      id: "overflow",
      kind: "process",
      label: "Impaction: liquid stool leaks around hard stool",
      from: [{ id: "normal", verb: "is bypassed when constipation causes", type: "causes" }],
      predict: "Why might a severely constipated person present with diarrhoea?",
      why: {
        beginner: "A plug of hard stool stretches the bowel and runny stool from above seeps past it.",
        student: "Rectal distension continuously inhibits the internal sphincter; liquid colonic contents pass around the bolus. Common with opioids, immobility and dementia.",
      },
      claims: ["GIP-FIN-010"],
    },
    {
      id: "soiling",
      kind: "symptom",
      label: "Urge, passive or overflow leakage",
      from: [
        { id: "sphincter", verb: "gives urge or passive", type: "causes" },
        { id: "neuro", verb: "gives unaware", type: "causes" },
        { id: "loose", verb: "gives urgent", type: "causes" },
        { id: "overflow", verb: "gives constant liquid", type: "causes" },
      ],
      why: {
        beginner: "How the leak happens gives a clue to the cause.",
        student: "Urge with warning suggests external sphincter or rectal capacity; passive without awareness suggests internal sphincter or sensory loss; constant liquid seepage with a loaded rectum suggests overflow.",
      },
      claims: ["GIP-FIN-010"],
    },
    {
      id: "exam",
      kind: "lab",
      label: "Rectal examination, then endoanal ultrasound and manometry",
      from: [{ id: "soiling", verb: "is assessed by", type: "reveals" }],
      why: {
        beginner: "A careful examination and then special tests show which part is not working.",
        student: "Digital rectal examination for impaction, tone, squeeze, prolapse and masses; perianal sensation; specialist endoanal ultrasound for sphincter defects and anorectal manometry for pressures.",
      },
      claims: ["GIP-FIN-020"],
    },
    {
      id: "cauda",
      kind: "complication",
      label: "Cauda equina syndrome missed",
      from: [{ id: "neuro", verb: "if acute may be", type: "risk" }],
      why: {
        beginner: "Sudden loss of bowel control with back pain can mean the nerves at the bottom of the spine are squashed, which is an emergency.",
        student: "Saddle anaesthesia, urinary retention or incontinence, reduced anal tone and bilateral leg symptoms with back pain need emergency MRI and surgical decompression.",
      },
      claims: ["GIP-FIN-010"],
    },
    {
      id: "skin",
      kind: "complication",
      label: "Skin breakdown, isolation and loss of independence",
      from: [{ id: "soiling", verb: "if unmanaged leads to", type: "risk" }],
      why: {
        beginner: "Leaking can cause sore skin, and people may stop going out.",
        student: "Moisture-associated dermatitis and pressure ulcers, social withdrawal, depression; a common reason for moving into residential care.",
      },
      claims: ["GIP-FIN-010"],
    },
  ],
  mindMap: [
    { label: "Structural", items: ["Obstetric sphincter injury", "Anorectal surgery", "Rectal prolapse", "Fistula", "Rectal cancer"] },
    { label: "Neurological", items: ["Cauda equina syndrome", "Spinal cord injury", "Multiple sclerosis", "Diabetic neuropathy", "Dementia", "Stroke"] },
    { label: "Stool consistency", items: ["Infective diarrhoea", "Inflammatory bowel disease", "Laxative excess", "Bile acid diarrhoea", "Radiation proctitis"] },
    { label: "Overflow", items: ["Faecal impaction", "Opioids", "Immobility", "Anticholinergic drugs"] },
    { label: "Red flags", items: ["Back pain with saddle anaesthesia", "New urinary retention", "Rectal bleeding or mass", "Weight loss"] },
    { label: "Key tests", items: ["Digital rectal examination", "Neurological examination", "Endoanal ultrasound", "Anorectal manometry", "MRI spine if cauda equina suspected"] },
  ],
  presentation: {
    symptoms: [
      { text: "Type of leakage: urge, passive, wind, liquid or solid; frequency and pad use", node: "soiling", presents: ["bowel-habit-change"], claims: ["GIP-FIN-010"] },
      { text: "Obstetric history: tears, instrumental deliveries", node: "sphincter" },
      { text: "Back pain, saddle numbness, urinary retention or leg weakness", node: "cauda", presents: ["back-pain", "urinary-symptoms", "altered-sensation-numbness-and-tingling"] },
      { text: "Diarrhoea, blood or mucus", node: "loose", presents: ["diarrhoea", "bleeding-per-rectum"] },
      { text: "Infrequent hard stools, straining, opioid use", node: "overflow", presents: ["constipation-presentation"] },
    ],
    signs: [
      { text: "Loaded rectum with hard stool", node: "overflow" },
      { text: "Reduced resting tone or squeeze on rectal examination; scarring or deformity", node: "sphincter", presents: ["perianal-symptoms"] },
      { text: "Reduced perianal sensation or anal reflex", node: "neuro" },
      { text: "Prolapse on straining", node: "sphincter", presents: ["rectal-prolapse-presentation"] },
      { text: "Perianal skin excoriation", node: "skin" },
    ],
    labs: [
      { text: "Sphincter defect on endoanal ultrasound", node: "exam" },
      { text: "Faecal loading on abdominal imaging (not routinely needed)", node: "overflow" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, bowel diary, abdominal and digital rectal examination, focused neurological examination",
        shows: {
          beginner: "What kind of leaking it is and whether there is a blockage.",
          student: "Impaction, tone and squeeze, prolapse, masses and sacral sensation; bowel diary records stool form and frequency.",
        },
        node: "exam",
        claims: ["GIP-FIN-020"],
      },
      { test: "Stool tests and bloods if diarrhoea; review medicines", shows: "Infective or inflammatory diarrhoea and drug causes.", node: "loose", claims: ["GIP-FIN-020"] },
    ],
    confirmatory: [
      { test: "Emergency MRI of the lumbosacral spine if cauda equina syndrome is suspected", shows: "Compression of the cauda equina.", node: "cauda", claims: ["GIP-FIN-001", "GIP-FIN-020"] },
      { test: "Flexible sigmoidoscopy or colonoscopy if bleeding, weight loss or change in habit", shows: "Proctitis, IBD or cancer.", node: "loose", claims: ["GIP-FIN-020"] },
    ],
    definitive: [
      { test: "Specialist endoanal ultrasound and anorectal manometry", shows: "Sphincter defects and resting and squeeze pressures, to plan treatment.", node: "sphincter", claims: ["GIP-FIN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected cauda equina syndrome: emergency MRI and same-day spinal surgical referral", claims: ["GIP-FIN-001", "GIP-FIN-020"] },
      { action: "Faecal impaction: clear with suppositories or enemas, then regular oral laxatives; stop or reduce constipating drugs", claims: ["GIP-FIN-002", "GIP-FIN-020"] },
    ],
    firstLine: [
      { action: "Treat diarrhoea and its cause; antidiarrhoeal (such as loperamide) to firm stool once infection and colitis are excluded", claims: ["GIP-FIN-020"] },
      { action: "Diet and fluid advice, regular toilet access, skin care, continence products", claims: ["GIP-FIN-020"] },
    ],
    definitive: [
      { action: "Pelvic floor muscle training and biofeedback through a specialist continence service", claims: ["GIP-FIN-020"] },
    ],
    escalation: [
      { action: "Colorectal surgical referral when conservative treatment fails: sphincter repair, sacral nerve stimulation, prolapse surgery, stoma as a last resort", claims: ["GIP-FIN-020"] },
    ],
  },
  reasoning: [
    { answer: "Continence needs sphincters, a compliant sensing rectum, intact nerves, stool of manageable consistency and the ability to reach a toilet." },
    { answer: "One or more of these fails: torn or weak sphincters, nerve damage, loose stool, or impaction with overflow." },
    { answer: "Leakage, sore skin, isolation and loss of independence." },
    { answer: "Urge leakage, passive soiling, or constant liquid seepage in someone with a loaded rectum." },
    { answer: "Common: overflow from impaction, diarrhoea, obstetric injury, dementia. Dangerous: cauda equina syndrome and rectal cancer." },
    { answer: "Back pain with saddle anaesthesia or urinary retention; rectal bleeding, mass or weight loss." },
    { answer: "Exclude emergencies, clear impaction, firm the stool, then train the pelvic floor and refer for specialist tests if needed." },
    { answer: "Neurological signs, a sphincter defect suitable for repair, or failure of conservative treatment change the plan." },
  ],
  twist: {
    change: "A 45-year-old man with three days of worsening low back pain says he cannot feel toilet paper when he wipes and has wet himself today.",
    consequence: "Cauda equina syndrome until proven otherwise: emergency MRI of the lumbosacral spine and urgent spinal surgical referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how severe constipation can cause faecal incontinence with liquid stool.",
      prompt: "What does a distended rectum do to the internal sphincter?",
      keyPoints: ["Hard stool loads the rectum", "Rectal distension relaxes the internal sphincter", "Liquid stool from above passes around the bolus", "Sensation is blunted by constant stretch"],
      model: "Impacted stool keeps the rectum distended, which reflexly relaxes the internal sphincter and dulls rectal sensation. Liquid stool from higher in the colon seeps around the hard mass and leaks without warning.",
      rule: "Liquid leak plus loaded rectum: overflow.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old with sudden severe back pain has new faecal incontinence, numbness around the anus and reduced anal tone.",
      prompt: "What is the diagnosis and what must happen now?",
      keyPoints: ["Back pain", "Saddle anaesthesia", "Reduced anal tone", "Emergency MRI and decompression"],
      model: "Cauda equina syndrome: emergency MRI of the lumbosacral spine and same-day spinal surgical review for decompression.",
      answerLabel: "Cauda equina syndrome",
      rule: "Back pain plus saddle numbness: scan today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 58-year-old woman has leaked stool when she cannot reach a toilet in time since her second child was delivered by forceps. Squeeze pressure feels weak on examination.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "External anal sphincter injury from childbirth", why: "Correct. Urge incontinence with weak squeeze after an instrumental delivery." },
        { text: "Overflow from faecal impaction", why: "Would give constant liquid seepage and a loaded rectum.", errorType: "discrimination" },
        { text: "Cauda equina syndrome", why: "Acute, with back pain and saddle anaesthesia.", errorType: "discrimination" },
        { text: "Irritable bowel syndrome", why: "Does not cause weak squeeze.", errorType: "reading" },
        { text: "Internal sphincter weakness alone", why: "Gives passive soiling without warning, not urge with weak squeeze.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Urge with weak voluntary squeeze points to the external sphincter; symptoms can appear years after the injury.",
      rule: "Urge and weak squeeze: external sphincter.",
    },
    q4: {
      kind: "investigation",
      stem: "An 80-year-old man in hospital, on morphine after a hip fracture, is soiling with liquid stool.",
      lead: "What is the most useful first examination?",
      options: [
        { text: "Digital rectal examination", why: "Correct. Shows faecal impaction, the likely cause." },
        { text: "Endoanal ultrasound", why: "Specialist test, not first.", errorType: "sequencing" },
        { text: "Colonoscopy", why: "Not first; impaction must be excluded at the bedside.", errorType: "sequencing" },
        { text: "Stool culture alone", why: "May be needed but misses the commonest cause here.", errorType: "application" },
        { text: "Anorectal manometry", why: "Specialist test, not first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Opioids and immobility make overflow likely; a rectal examination confirms impaction.",
      rule: "Examine the rectum before ordering tests.",
    },
    q5: {
      kind: "management",
      stem: "A 40-year-old woman has mild urge faecal incontinence with soft stools. Examination finds no impaction and no neurological signs.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Firm the stool with diet advice and an antidiarrhoeal, and start pelvic floor training", why: "Correct. Conservative treatment comes first." },
        { text: "Sacral nerve stimulation", why: "For failure of conservative treatment.", errorType: "sequencing" },
        { text: "Colostomy", why: "A last resort.", errorType: "sequencing" },
        { text: "Phosphate enema", why: "For impaction, which is absent.", errorType: "application" },
        { text: "Emergency MRI spine", why: "No features of cauda equina syndrome.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Most patients improve with stool consistency management and pelvic floor training.",
      rule: "Firm the stool, train the floor.",
    },
  },
  levels: {
    "Sphincters, rectal storage and sensation keep continence": { beginner: "Muscles and feeling keep you continent" },
    "Sphincter injury or weakness": { beginner: "Torn or weak back-passage muscles" },
    "Nerve damage loses sensation and squeeze": { beginner: "Damaged nerves" },
    "Loose, urgent stool overwhelms the sphincters": { beginner: "Runny stool is hard to hold" },
    "Impaction: liquid stool leaks around hard stool": { beginner: "Runny stool leaks past a blockage" },
    "Urge, passive or overflow leakage": { beginner: "Leaking stool" },
    "Rectal examination, then endoanal ultrasound and manometry": { beginner: "Examination and special tests" },
    "Cauda equina syndrome missed": { beginner: "Squashed spinal nerves" },
    "Skin breakdown, isolation and loss of independence": { beginner: "Sore skin and staying at home" },
  },
  enquiry: {
    opening: "Many women with a sphincter tear at childbirth have no symptoms until decades later.",
    questions: [
      {
        question: "Why does incontinence from an old obstetric injury often appear only in later life?",
        status: "emerging",
        answer: {
          beginner: "When young, the other muscles make up for the damage. With age they weaken and the old injury shows.",
          student: "Remaining sphincter muscle, puborectalis and good rectal sensation compensate for a defect; with age, menopause and nerve decline, that reserve is lost.",
          advanced: "Age-related loss of sphincter muscle and pudendal nerve function, hormonal change and new bowel disorders probably combine; the relative contributions are not well defined.",
        },
        discriminate: "Follow women with known sphincter defects over decades with repeated manometry and nerve studies.",
        limits: "Many tears are not recognised at delivery, so the true starting point is often unknown.",
        claims: ["GIP-FIN-010"],
      },
    ],
  },
  sources: [S.cksConstipation, S.ng127, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-FIN-010", text: "Anorectal continence mechanisms (internal and external sphincters, puborectalis, rectoanal inhibitory reflex, rectal compliance and sensation, pudendal and sacral nerves); causes of faecal incontinence including obstetric injury, neurological disease, diarrhoea and overflow from impaction; urge versus passive incontinence; cauda equina syndrome features; consequences for skin and independence; late presentation of obstetric injury. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-FIN-001", text: "NICE NG127: refer immediately, in line with local pathways, adults with severe low back pain radiating into the leg and new-onset disturbance of bladder, bowel or sexual function, or new perineal numbness, for assessment for cauda equina syndrome.", source: "nice-ng127", locator: "Recommendations for adults aged over 16, 1.7.3", review: "unreviewed" },
    { id: "GIP-FIN-002", text: "Assess red flags, pattern, impaction and incontinence, risk factors and secondary causes, previous treatments; abdominal and rectal examination; manage secondary causes and culprit drugs; lifestyle advice; treat impaction first; bulk-forming then osmotic then stimulant; consider prucalopride if criteria met; titrate to soft formed stools at least 3 times a week.", source: "cks-constipation", locator: "Summary: assessment and management", review: "unreviewed" },
    { id: "GIP-FIN-020", text: "Assessment by history, bowel diary, abdominal, rectal and neurological examination; emergency MRI and spinal referral for suspected cauda equina syndrome; endoscopy for red flags; specialist endoanal ultrasound and manometry; clearing impaction and reviewing constipating drugs; treating diarrhoea and using an antidiarrhoeal once infection and colitis are excluded; skin care and products; pelvic floor training and biofeedback; surgical options when conservative treatment fails. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
