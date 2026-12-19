import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bowel habit change (presentation). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const bowelHabitChange: TopicPage = {
  slug: "bowel-habit-change",
  vignette: {
    text:
      "A 63-year-old man says that for three months he has needed to open his bowels more often, with looser stools and a feeling that he has not finished. He has never had bowel trouble before. He is tired and his partner thinks he looks pale. Examination is unremarkable apart from pallor. His haemoglobin is low with small red cells.",
    question: "What is the most important cause to exclude, and what should happen next?",
    reveal:
      "A persistent new change towards looser, more frequent stools with tenesmus and iron deficiency anaemia in a man over 60 is colorectal cancer until proven otherwise. Check a faecal immunochemical test (FIT) and refer on the urgent suspected-cancer pathway for colonoscopy; anaemia with iron deficiency is itself a reason to refer.",
  },
  summary: {
    beginner:
      "A change in how often or how easily you open your bowels, or in what the stool looks like, can come from diet, medicines, infection, a sensitive gut or, less often, bowel cancer or inflammation. A new change lasting weeks in an older person, or one with bleeding, weight loss or a low blood count, needs checking quickly.",
    student:
      "Bowel habit change: a persistent shift in frequency, consistency or ease of defecation compared with the person's normal. Causes: colorectal cancer, inflammatory bowel disease, irritable bowel syndrome (IBS), coeliac disease, bile acid diarrhoea, microscopic colitis, infection, thyroid disease, hypercalcaemia, diverticular disease, medicines (opioids, iron, metformin, PPIs, antibiotics, laxatives). Red flags: a new persistent change in an older adult, rectal bleeding, weight loss, iron deficiency anaemia, abdominal or rectal mass, nocturnal symptoms, family history of bowel cancer. Tests: FBC, ferritin, CRP, coeliac serology, TFT, calcium, FIT, faecal calprotectin, stool culture if acute; colonoscopy for red flags. IBS is a positive diagnosis in a younger person without red flags and with normal basic tests.",
    advanced:
      "FIT has largely replaced age-and-symptom rules as the triage test in primary care because symptoms alone discriminate cancer poorly. Faecal calprotectin separates inflammatory from functional disease well in younger adults but rises with NSAIDs, infection and colorectal cancer, so a raised value is not specific for inflammatory bowel disease.",
  },
  normal: {
    beginner: "Most people have a steady pattern, anywhere from three times a day to three times a week, with soft, formed stools.",
    student:
      "Normal frequency ranges widely. The small bowel delivers liquid chyme; the colon absorbs most of the remaining water and salt, and segmental and mass movements set transit time, which determines consistency.",
    advanced: "The enteric nervous system, gut hormones, bile acids, microbiota and central input all modulate secretion and motility, so many unrelated disturbances converge on the same symptoms.",
  },
  keyPoints: [
    "Ask what has changed compared with the person's own normal.",
    "New persistent change in an older adult: think colorectal cancer.",
    "Iron deficiency anaemia or rectal bleeding with habit change: urgent referral.",
    "Younger, no red flags, normal tests: consider IBS as a positive diagnosis.",
    "Always check coeliac serology and review medicines.",
  ],
  mechanism: [
    {
      id: "colon",
      kind: "trigger",
      label: "Colon sets stool water by absorption and transit time",
      why: {
        beginner: "The large bowel soaks up water. Faster transit leaves stools loose; slower leaves them hard.",
        student: "Consistency depends on how much water the colon reabsorbs, which depends on transit time, mucosal health and secretory load.",
      },
      claims: ["GIP-BHC-010"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Tumour narrows the lumen and secretes mucus",
      from: [{ id: "colon", verb: "is disrupted when", type: "causes" }],
      why: {
        beginner: "A growth narrows the bowel and makes it irritable, so habits change and blood may appear.",
        student: "Left-sided and rectal tumours cause altered habit, tenesmus and visible blood; right-sided tumours often present with anaemia instead.",
      },
      claims: ["GIP-BHC-010"],
    },
    {
      id: "inflammation",
      kind: "process",
      label: "Inflamed mucosa absorbs less and secretes more",
      from: [{ id: "colon", verb: "is overwhelmed when", type: "causes" }],
      why: {
        beginner: "An inflamed lining cannot soak up water and leaks fluid and blood.",
        student: "Inflammatory bowel disease, microscopic colitis and infection cause diarrhoea, urgency and nocturnal symptoms.",
      },
      claims: ["GIP-BHC-010"],
    },
    {
      id: "malabsorption",
      kind: "process",
      label: "Unabsorbed nutrients draw water into the colon",
      from: [{ id: "colon", verb: "receives extra load when", type: "causes" }],
      why: {
        beginner: "Food that is not absorbed higher up pulls water into the bowel.",
        student: "Coeliac disease, bile acid diarrhoea, pancreatic insufficiency and lactose intolerance cause osmotic or secretory diarrhoea and sometimes steatorrhoea.",
      },
      claims: ["GIP-BHC-010"],
    },
    {
      id: "functional",
      kind: "process",
      label: "Gut-brain signalling alters motility and sensation",
      from: [{ id: "colon", verb: "is dysregulated when", type: "causes" }],
      uncertain: true,
      predict: "Why does IBS rarely wake people from sleep?",
      why: {
        beginner: "In a sensitive gut the nerves and muscles overreact, especially with stress or certain foods.",
        student: "IBS: visceral hypersensitivity, altered motility, microbiota and central factors. Pain linked to defecation, bloating, alternating habit, no nocturnal symptoms.",
      },
      claims: ["GIP-BHC-010"],
    },
    {
      id: "systemic",
      kind: "process",
      label: "Hormones and medicines speed or slow transit",
      from: [{ id: "colon", verb: "is pushed faster or slower by", type: "causes" }],
      why: {
        beginner: "Thyroid problems, blood calcium and many medicines change bowel speed.",
        student: "Faster: hyperthyroidism, metformin, PPIs, antibiotics, laxative misuse. Slower: hypothyroidism, hypercalcaemia, opioids, iron, anticholinergics.",
      },
      claims: ["GIP-BHC-010"],
    },
    {
      id: "redflags",
      kind: "symptom",
      label: "Bleeding, weight loss, nocturnal symptoms or anaemia",
      from: [
        { id: "tumour", verb: "shows as", type: "reveals" },
        { id: "inflammation", verb: "shows as", type: "reveals" },
      ],
      why: {
        beginner: "These signs point to a disease in the bowel wall rather than a sensitive gut.",
        student: "Organic disease is suggested by age, new persistent change, rectal bleeding, weight loss, nocturnal diarrhoea, anaemia or a mass.",
      },
      claims: ["GIP-BHC-010"],
    },
    {
      id: "faecal",
      kind: "lab",
      label: "FIT, calprotectin and coeliac serology",
      from: [
        { id: "tumour", verb: "is triaged by FIT in", type: "reveals" },
        { id: "inflammation", verb: "raises calprotectin in", type: "reveals" },
        { id: "malabsorption", verb: "is screened by serology in", type: "reveals" },
      ],
      why: {
        beginner: "Stool and blood tests sort out who needs a camera test.",
        student: "FIT for occult blood and cancer risk; faecal calprotectin for intestinal inflammation; tissue transglutaminase IgA with total IgA for coeliac disease.",
      },
      claims: ["GIP-BHC-020"],
    },
    {
      id: "obstruction",
      kind: "complication",
      label: "Obstruction, perforation or advanced cancer",
      from: [{ id: "tumour", verb: "if missed leads to", type: "risk" }],
      why: "An untreated tumour can obstruct or perforate the bowel, and a late diagnosis worsens survival; severe colitis can cause toxic megacolon.",
      claims: ["GIP-BHC-010"],
    },
  ],
  mindMap: [
    { label: "Structural", items: ["Colorectal cancer", "Polyps", "Diverticular disease", "Stricture"] },
    { label: "Inflammatory", items: ["Ulcerative colitis", "Crohn's disease", "Microscopic colitis", "Infective colitis"] },
    { label: "Malabsorptive", items: ["Coeliac disease", "Bile acid diarrhoea", "Pancreatic insufficiency", "Lactose intolerance"] },
    { label: "Functional and systemic", items: ["Irritable bowel syndrome", "Thyroid disease", "Hypercalcaemia", "Diabetes", "Medicines"] },
    { label: "Red flags", items: ["New persistent change in an older adult", "Rectal bleeding", "Weight loss", "Iron deficiency anaemia", "Mass", "Nocturnal symptoms", "Family history"] },
    { label: "Key tests", items: ["FBC and ferritin", "CRP", "Coeliac serology", "TFT and calcium", "FIT", "Faecal calprotectin", "Colonoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "New looser or more frequent stools for weeks", node: "tumour", presents: ["diarrhoea"], claims: ["GIP-BHC-010"] },
      { text: "Harder, less frequent stools or straining", node: "systemic", presents: ["constipation-presentation"] },
      { text: "Rectal bleeding or tenesmus", node: "redflags", presents: ["bleeding-per-rectum"] },
      { text: "Weight loss and fatigue", node: "redflags", presents: ["weight-loss", "fatigue"] },
      { text: "Abdominal pain relieved by defecation with bloating", node: "functional", presents: ["abdominal-pain", "abdominal-distension"] },
      { text: "Pale, greasy, hard-to-flush stools", node: "malabsorption", presents: ["stool-colour-change"] },
      { text: "Urgency, nocturnal diarrhoea or incontinence", node: "inflammation", presents: ["faecal-incontinence"] },
    ],
    signs: [
      { text: "Pallor", node: "redflags", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Abdominal or rectal mass", node: "tumour", presents: ["abdominal-mass"] },
      { text: "Tremor, weight loss and tachycardia", node: "systemic" },
      { text: "Mouth ulcers, perianal disease or skin and eye inflammation", node: "inflammation", presents: ["perianal-symptoms"] },
    ],
    labs: [
      { text: "Iron deficiency anaemia", node: "redflags", presents: ["anaemia-presentation"] },
      { text: "Positive FIT or raised calprotectin", node: "faecal", claims: ["GIP-BHC-001", "GIP-BHC-020"] },
      { text: "Positive tissue transglutaminase antibodies", node: "faecal" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History of the change compared with normal, medicine review, abdominal and rectal examination",
        shows: {
          beginner: "Finds out what has changed and checks for a lump.",
          student: "Defines direction, duration and red flags; digital rectal examination for a low rectal tumour.",
        },
        node: "redflags",
        claims: ["GIP-BHC-020"],
      },
      { test: "FBC, ferritin, CRP, U&E, LFT, calcium, TFT, coeliac serology", shows: "Anaemia, inflammation, metabolic and thyroid causes, coeliac disease.", node: "faecal", claims: ["GIP-BHC-020"] },
    ],
    confirmatory: [
      { test: "FIT", shows: "Occult blood to triage colorectal cancer risk in primary care.", node: "faecal", claims: ["GIP-BHC-001"] },
      { test: "Faecal calprotectin in younger adults when IBS or inflammatory bowel disease is being considered", shows: "Raised in intestinal inflammation.", node: "inflammation", claims: ["GIP-BHC-020"] },
      { test: "Stool culture and microscopy if acute or travel-related", shows: "Infection.", node: "inflammation", claims: ["GIP-BHC-020"] },
    ],
    definitive: [
      { test: "Colonoscopy with biopsies (CT colonography if colonoscopy is unsuitable)", shows: "Tumour, colitis, microscopic colitis on biopsy.", node: "tumour", claims: ["GIP-BHC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Red flags (rectal bleeding, iron deficiency anaemia, mass, weight loss, positive FIT): urgent suspected-cancer referral", claims: ["GIP-BHC-001", "GIP-BHC-020"] },
    ],
    firstLine: [
      { action: "Stop or change causative medicines; treat thyroid disease, hypercalcaemia or infection", claims: ["GIP-BHC-020"] },
      { action: "IBS: explain the diagnosis, dietary advice, regular meals, fibre adjustment, antispasmodics, loperamide or laxatives by predominant symptom", claims: ["GIP-BHC-020"] },
    ],
    definitive: [
      { action: "Coeliac disease: lifelong gluten-free diet after confirmation by duodenal biopsy; inflammatory bowel disease: gastroenterology-led treatment", claims: ["GIP-BHC-020"] },
      { action: "Colorectal cancer: multidisciplinary team staging and treatment", claims: ["GIP-BHC-020"] },
    ],
    escalation: [
      { action: "Obstructive symptoms, severe bloody diarrhoea with systemic upset, or dehydration: same-day hospital assessment", claims: ["GIP-BHC-020"] },
    ],
  },
  reasoning: [
    { answer: "The colon absorbs water; transit time and mucosal health set stool frequency and consistency." },
    { answer: "A tumour, inflammation, malabsorption, dysregulated gut-brain signalling, or hormones and medicines disturb this." },
    { answer: "Stools become looser, harder or irregular; organic causes add bleeding, anaemia and weight loss." },
    { answer: "A persistent change from the person's normal, sometimes with pain, bloating, blood or urgency." },
    { answer: "Most likely: IBS, medicines, infection, diet. Most dangerous: colorectal cancer, inflammatory bowel disease, coeliac disease, hyperthyroidism or hypercalcaemia." },
    { answer: "New persistent change in an older adult, rectal bleeding, weight loss, iron deficiency anaemia, mass, nocturnal symptoms, family history." },
    { answer: "Screen for red flags and organic disease with simple tests, refer urgently when present, otherwise treat the cause or diagnose IBS positively." },
    { answer: "A positive FIT, anaemia or mass sends the patient for colonoscopy; normal tests in a young person support IBS." },
  ],
  twist: {
    change: "The patient is 26, has had alternating bowel habit with bloating for two years, pain eased by defecation, no nocturnal symptoms, and normal FBC, CRP, coeliac serology and calprotectin.",
    consequence: "IBS becomes a positive diagnosis: explain it, give dietary and symptom-directed treatment, and safety-net for red flags; colonoscopy is not needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why coeliac disease can cause loose stools even though the colon is normal.",
      prompt: "Think about what reaches the colon.",
      keyPoints: ["Villous atrophy in the small bowel", "Reduced absorption of nutrients", "Unabsorbed solutes reach the colon", "They draw water osmotically and feed bacteria", "Colonic capacity is exceeded"],
      model: "Gluten-driven villous atrophy reduces small bowel absorption. Unabsorbed carbohydrate, fat and bile acids reach the colon, drawing water osmotically and stimulating secretion, which overwhelms the colon's absorptive capacity and loosens the stool.",
      rule: "Small bowel loss, colonic overload.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old woman has had looser stools for eight weeks and her ferritin is low. She has no rectal bleeding.",
      prompt: "What must be excluded and how?",
      keyPoints: ["Colorectal cancer, particularly right-sided", "Iron deficiency anaemia is a red flag", "No visible bleeding does not exclude it", "Urgent suspected-cancer referral for colonoscopy", "Also consider coeliac disease"],
      model: "Colorectal cancer, often right-sided and without visible blood. Refer urgently for colonoscopy on the suspected-cancer pathway; check coeliac serology too, as it can also cause iron deficiency.",
      answerLabel: "Colorectal cancer",
      rule: "Habit change with iron deficiency: colonoscopy.",
    },
    q3: {
      kind: "discrimination",
      stem: "Which feature most suggests organic disease rather than IBS in a patient with altered bowel habit?",
      lead: "Choose one.",
      options: [
        { text: "Diarrhoea that wakes the patient at night", why: "Correct. Nocturnal symptoms point to organic disease." },
        { text: "Pain relieved by opening the bowels", why: "Typical of IBS.", errorType: "discrimination" },
        { text: "Bloating worse through the day", why: "Typical of IBS.", errorType: "discrimination" },
        { text: "Symptoms worse with stress", why: "Common in IBS.", errorType: "discrimination" },
        { text: "Mucus without blood", why: "Can occur in IBS.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Nocturnal symptoms, bleeding, weight loss and anaemia suggest organic disease.",
      rule: "Woken at night: not IBS.",
    },
    q4: {
      kind: "investigation",
      stem: "A 29-year-old has three months of loose stools and abdominal pain. FBC and CRP are normal.",
      lead: "Which pair of tests best separates IBS from inflammatory and malabsorptive causes?",
      options: [
        { text: "Coeliac serology and faecal calprotectin", why: "Correct. Excludes coeliac disease and intestinal inflammation." },
        { text: "CEA and CA19-9", why: "Tumour markers are not diagnostic tests.", errorType: "knowledge" },
        { text: "Abdominal X-ray and amylase", why: "Unhelpful for chronic loose stools.", errorType: "guessing" },
        { text: "Immediate colonoscopy", why: "Not first line without red flags in a young person.", errorType: "sequencing" },
        { text: "Hydrogen breath test only", why: "Not a first-line test.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "In a younger adult without red flags, coeliac serology and calprotectin are the key discriminating tests.",
      rule: "Young, loose, no red flags: serology and calprotectin.",
    },
    q5: {
      kind: "management",
      stem: "A 64-year-old has a new persistent change to looser stools and a positive FIT.",
      lead: "What is the next step?",
      options: [
        { text: "Urgent suspected-cancer referral for colonoscopy", why: "Correct. A positive FIT triggers urgent investigation." },
        { text: "Repeat the FIT in three months", why: "Delays diagnosis.", errorType: "sequencing" },
        { text: "Trial of loperamide and review", why: "Treats symptoms but misses cancer.", errorType: "application" },
        { text: "Diagnose IBS", why: "IBS is not diagnosed with red flags.", errorType: "discrimination" },
        { text: "Routine gastroenterology referral", why: "Not urgent enough.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "A positive FIT with a change in bowel habit needs urgent colonoscopy.",
      rule: "Positive FIT: urgent referral.",
      safetyCritical: true,
    },
  },
  levels: {
    "Colon sets stool water by absorption and transit time": { beginner: "The bowel soaks up water" },
    "Tumour narrows the lumen and secretes mucus": { beginner: "A growth changes the bowel" },
    "Inflamed mucosa absorbs less and secretes more": { beginner: "An inflamed lining leaks" },
    "Unabsorbed nutrients draw water into the colon": { beginner: "Undigested food pulls in water" },
    "Gut-brain signalling alters motility and sensation": { beginner: "A sensitive gut overreacts" },
    "Hormones and medicines speed or slow transit": { beginner: "Hormones and medicines change speed" },
    "Bleeding, weight loss, nocturnal symptoms or anaemia": { beginner: "Warning signs" },
    "FIT, calprotectin and coeliac serology": { beginner: "Stool and blood tests" },
    "Obstruction, perforation or advanced cancer": { beginner: "A blocked or burst bowel" },
  },
  enquiry: {
    opening: "IBS is common, real and distressing, yet the bowel looks normal down a colonoscope.",
    questions: [
      {
        question: "What causes irritable bowel syndrome?",
        status: "debated",
        answer: {
          beginner: "Doctors think the gut and brain talk to each other in an oversensitive way, but no single cause has been found.",
          student: "Proposed mechanisms include visceral hypersensitivity, altered motility, low-grade mucosal immune activation, changes in the gut microbiota, and central processing of gut signals. Some cases begin after gastroenteritis.",
          advanced: "Post-infectious IBS provides the clearest causal model. Whether IBS is one disease or several overlapping disorders with a shared label remains unresolved, which may explain variable treatment responses.",
        },
        discriminate: "Follow people after a documented gastroenteritis outbreak and measure sensitivity, immune markers and microbiota in those who do and do not develop IBS.",
        limits: "Diagnosis rests on symptom criteria, so study groups are heterogeneous.",
        claims: ["GIP-BHC-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-BHC-010", text: "Colonic water absorption and transit; structural, inflammatory, malabsorptive, functional, endocrine and drug causes of altered bowel habit; red flags for organic disease; pathophysiology of IBS and coeliac diarrhoea; complications of colorectal cancer and colitis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-BHC-001", text: "NICE NG12 (read 2026-12-19): offer quantitative FIT to guide referral for suspected colorectal cancer in adults with a change in bowel habit, an abdominal mass, iron-deficiency anaemia, age 40 and over with unexplained weight loss and abdominal pain, rectal bleeding with abdominal pain or weight loss under 50, any of rectal bleeding, abdominal pain or weight loss at 50 and over, or anaemia at 60 and over. Refer on a suspected cancer pathway if FIT is at least 10 micrograms haemoglobin per gram of faeces; safety-net results below 10 and refer anyway if strong concern persists.", source: "nice-ng12", locator: "Recommendations 1.3.1 to 1.3.3", review: "unreviewed" },
    { id: "GIP-BHC-020", text: "History, medicine review, abdominal and rectal examination; FBC, ferritin, CRP, U&E, LFT, calcium, TFT and coeliac serology; FIT for cancer triage; faecal calprotectin in younger adults; stool culture if acute; colonoscopy or CT colonography; urgent suspected-cancer referral for red flags or positive FIT; IBS as a positive diagnosis with dietary and symptom-directed treatment; coeliac confirmation by biopsy before a gluten-free diet; same-day assessment for obstruction or severe colitis. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
