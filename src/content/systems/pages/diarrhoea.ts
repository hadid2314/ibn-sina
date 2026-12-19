import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Diarrhoea (presentation). Fast-pass teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against NICE or other UK guidance.
 */
export const diarrhoea: TopicPage = {
  slug: "diarrhoea",
  vignette: {
    text:
      "A 34-year-old woman has had loose stools up to eight times a day for three days, with crampy lower abdominal pain. She ate chicken at a barbecue the day before it began. Since yesterday she has seen blood mixed with the stool. Her temperature is 38.4 °C, pulse 108 per minute and blood pressure 104/66 mmHg. Her mucous membranes are dry.",
    question: "What is producing her diarrhoea, and what should be done in the first hour?",
    reveal:
      "Acute infective (inflammatory) diarrhoea, most likely bacterial from undercooked poultry. Invading organisms inflame the colonic lining, which leaks fluid, blood and mucus and absorbs less. She is dehydrated and tachycardic: give fluids (intravenous if she cannot keep up orally), send stool for culture, check urea, electrolytes and full blood count, isolate her, and avoid antimotility drugs while there is blood and fever.",
  },
  summary: {
    beginner:
      "Diarrhoea means loose or watery stools, more often than usual. It happens when the gut lets out more water than it takes back in, or food moves through too fast. Most short bouts are infections that settle with drinks. Blood in the stool, a high fever, weight loss or diarrhoea lasting weeks need a doctor.",
    student:
      "Diarrhoea: an increase in stool frequency or water content, usually three or more loose stools a day. Acute (under about 2 weeks) is mostly infective; persistent or chronic (over about 4 weeks) suggests inflammatory bowel disease (IBD), coeliac disease, malabsorption, colorectal cancer, microscopic colitis, thyroid disease, drugs or irritable bowel syndrome (IBS). Mechanisms: secretory, osmotic, inflammatory (exudative) and altered motility. Assess hydration first, then look for red flags (blood, fever, weight loss, nocturnal symptoms, age over 50 with a change in habit, anaemia). Stool culture and Clostridioides difficile testing when indicated; faecal calprotectin, coeliac serology, thyroid function and blood count for chronic diarrhoea.",
    advanced:
      "The four mechanisms overlap: inflammation is also secretory and speeds transit, and many drugs act in more than one way. The stool osmotic gap separates osmotic from secretory diarrhoea, and a fasting trial helps (osmotic stops with fasting, secretory continues). Faecal calprotectin separates inflammatory from functional disease but is raised by infection and non-steroidal anti-inflammatory drugs (NSAIDs), so timing matters.",
  },
  normal: {
    beginner: "Many litres of fluid pass into the gut each day from food, drink and digestive juices. The small and large bowel soak almost all of it back, leaving a small amount of water in formed stool.",
    student:
      "Around 8 to 9 L of fluid enters the gut daily; the small intestine absorbs most and the colon nearly all of the rest. Absorption is driven by sodium transport (sodium-glucose co-transport, sodium-hydrogen exchange) with water following osmotically; crypt cells secrete chloride. Diarrhoea results when secretion exceeds absorption, unabsorbed solute holds water in the lumen, inflamed mucosa exudes fluid, or transit is too fast for absorption.",
    advanced: "Colonic absorptive reserve is large but finite; once small-bowel output exceeds it, diarrhoea follows. Sodium-glucose co-transport stays intact in most secretory diarrhoeas, which is why oral rehydration solution works.",
  },
  keyPoints: [
    "Assess hydration first: pulse, blood pressure, urine output, mental state.",
    "Four mechanisms: secretory, osmotic, inflammatory and fast transit.",
    "Blood, fever and tenesmus suggest an inflammatory cause: infection or inflammatory bowel disease.",
    "Recent antibiotics or hospital stay: test for Clostridioides difficile.",
    "Chronic diarrhoea with red flags (weight loss, age over 50, anaemia, rectal bleeding) needs urgent assessment for colorectal cancer.",
  ],
  mechanism: [
    {
      id: "normal",
      kind: "trigger",
      label: "Gut absorbs most of the fluid entering it",
      why: {
        beginner: "The bowel normally takes back nearly all the water passing through it.",
        student: "Sodium-coupled absorption in the small bowel and colon exceeds crypt chloride secretion; transit allows time for absorption.",
      },
      claims: ["GIP-DIA-010"],
    },
    {
      id: "secretory",
      kind: "process",
      label: "Secretory: toxins drive chloride and water out",
      from: [{ id: "normal", verb: "is overturned when toxins cause", type: "causes" }],
      why: {
        beginner: "Some germs make poisons that make the gut pour water out.",
        student: "Cholera and enterotoxigenic Escherichia coli toxins raise cyclic AMP, opening chloride channels; also neuroendocrine tumours and bile acid diarrhoea. Continues on fasting.",
      },
      claims: ["GIP-DIA-010"],
    },
    {
      id: "osmotic",
      kind: "process",
      label: "Osmotic: unabsorbed solute holds water",
      from: [{ id: "normal", verb: "is overwhelmed when", type: "causes" }],
      predict: "Which type of diarrhoea stops when the patient fasts, and why?",
      why: {
        beginner: "Food or medicine that cannot be absorbed keeps water in the bowel.",
        student: "Lactase deficiency, coeliac disease and other malabsorption, osmotic laxatives, magnesium salts. Stops with fasting; stool osmotic gap is wide.",
      },
      claims: ["GIP-DIA-010"],
    },
    {
      id: "inflammatory",
      kind: "process",
      label: "Inflammatory: damaged mucosa leaks blood and fluid",
      from: [{ id: "normal", verb: "is broken when inflammation causes", type: "causes" }],
      why: {
        beginner: "When the bowel lining is inflamed it leaks blood and mucus and cannot soak up water.",
        student: "Invasive infection (Campylobacter, Salmonella, Shigella, Shiga toxin-producing E. coli, C. difficile), IBD, ischaemic colitis, radiation. Fever, blood, mucus, tenesmus.",
      },
      claims: ["GIP-DIA-010"],
    },
    {
      id: "motility",
      kind: "process",
      label: "Fast transit: too little time to absorb",
      from: [{ id: "normal", verb: "is cut short when", type: "causes" }],
      why: {
        beginner: "If things move through too fast, the bowel has no time to take back water.",
        student: "Hyperthyroidism, IBS with diarrhoea, autonomic neuropathy, post-gastrectomy dumping, some drugs. Small, frequent stools; often no nocturnal symptoms in IBS.",
      },
      claims: ["GIP-DIA-010"],
    },
    {
      id: "stool",
      kind: "symptom",
      label: "Loose, frequent stools; blood points to inflammation",
      from: [
        { id: "secretory", verb: "gives large watery", type: "causes" },
        { id: "osmotic", verb: "gives bulky or frothy", type: "causes" },
        { id: "inflammatory", verb: "gives bloody, mucoid", type: "causes" },
        { id: "motility", verb: "gives frequent small", type: "causes" },
      ],
      why: {
        beginner: "What the stool looks like gives a clue to the cause.",
        student: "Large volume watery suggests small bowel or secretory; blood and mucus with tenesmus suggest colitis; pale, greasy, hard-to-flush stool suggests fat malabsorption.",
      },
      claims: ["GIP-DIA-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Stool culture, C. difficile toxin, calprotectin, coeliac serology",
      from: [{ id: "stool", verb: "is sorted by", type: "reveals" }],
      why: {
        beginner: "Stool and blood tests show infection, inflammation or coeliac disease.",
        student: "Acute: stool microscopy and culture, C. difficile testing if relevant. Chronic: full blood count, ferritin, coeliac serology, thyroid function, faecal calprotectin; colonoscopy if red flags.",
      },
      claims: ["GIP-DIA-020"],
    },
    {
      id: "dehydration",
      kind: "complication",
      label: "Dehydration, hypokalaemia and acute kidney injury",
      from: [{ id: "stool", verb: "losing water and salts causes", type: "risk" }],
      why: {
        beginner: "Losing a lot of water and salt can make people very dry, weak and dizzy, and can harm the kidneys.",
        student: "Stool is rich in potassium and bicarbonate: hypokalaemia, normal anion gap metabolic acidosis, pre-renal acute kidney injury. The elderly and the very young are most at risk.",
      },
      claims: ["GIP-DIA-010"],
    },
    {
      id: "megacolon",
      kind: "complication",
      label: "Toxic megacolon or haemolytic uraemic syndrome",
      from: [{ id: "inflammatory", verb: "when severe can cause", type: "risk" }],
      why: {
        beginner: "Severe bowel inflammation can make the colon swell dangerously, and one type of E. coli can damage the kidneys.",
        student: "Severe colitis (ulcerative colitis, C. difficile) can dilate the colon and perforate; Shiga toxin-producing E. coli O157 can cause haemolysis, low platelets and acute kidney injury, especially in children.",
      },
      claims: ["GIP-DIA-010"],
    },
  ],
  mindMap: [
    { label: "Acute infective", items: ["Norovirus and rotavirus", "Campylobacter", "Salmonella", "Shigella", "E. coli including O157", "Clostridioides difficile", "Giardia"] },
    { label: "Chronic organic", items: ["Inflammatory bowel disease", "Coeliac disease", "Colorectal cancer", "Microscopic colitis", "Bile acid diarrhoea", "Chronic pancreatitis"] },
    { label: "Functional and other", items: ["Irritable bowel syndrome", "Hyperthyroidism", "Overflow from faecal impaction", "Diabetic autonomic neuropathy"] },
    { label: "Drugs", items: ["Antibiotics", "Laxatives", "Metformin", "Proton pump inhibitors", "Magnesium salts", "Chemotherapy"] },
    { label: "Red flags", items: ["Blood in stool", "Weight loss", "Nocturnal diarrhoea", "Age over 50 with a change in habit", "Iron deficiency anaemia", "Signs of dehydration or sepsis"] },
    { label: "Key tests", items: ["Urea and electrolytes", "Stool culture", "C. difficile toxin", "Faecal calprotectin", "Coeliac serology", "Thyroid function", "Colonoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Stool frequency, volume, consistency, blood or mucus, and duration", node: "stool", presents: ["bowel-habit-change"], claims: ["GIP-DIA-010"] },
      { text: "Blood with fever, cramping pain and tenesmus", node: "inflammatory", presents: ["bleeding-per-rectum", "abdominal-pain", "fever"] },
      { text: "Recent travel, food contacts, antibiotics or hospital stay", node: "secretory" },
      { text: "Weight loss, night-time diarrhoea, family history of bowel cancer or IBD", node: "inflammatory", presents: ["weight-loss"] },
      { text: "Pale, greasy, hard-to-flush stools or bloating after milk", node: "osmotic", presents: ["stool-colour-change"] },
      { text: "Heat intolerance, tremor and palpitations", node: "motility" },
    ],
    signs: [
      { text: "Tachycardia, hypotension, dry mucous membranes, reduced urine output", node: "dehydration", presents: ["dehydration", "low-blood-pressure"] },
      { text: "Abdominal tenderness or distension; distension with toxicity suggests toxic megacolon", node: "megacolon", presents: ["abdominal-distension"] },
      { text: "Rectal examination: blood, mass or impacted stool with overflow", node: "stool", presents: ["abdominal-mass"] },
      { text: "Pallor, mouth ulcers, perianal disease, rash or clubbing (IBD or coeliac clues)", node: "inflammatory", presents: ["perianal-symptoms"] },
    ],
    labs: [
      { text: "Raised urea and creatinine, low potassium", node: "dehydration", presents: ["electrolyte-abnormalities"] },
      { text: "Raised inflammatory markers and faecal calprotectin", node: "tests" },
      { text: "Anaemia with low platelets and raised creatinine after bloody diarrhoea", node: "megacolon", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Observations, hydration assessment, urea and electrolytes, full blood count, C-reactive protein",
        shows: {
          beginner: "How dry the patient is and how unwell.",
          student: "Severity of dehydration, hypokalaemia, acute kidney injury and inflammation; sets the urgency of everything else.",
        },
        node: "dehydration",
        claims: ["GIP-DIA-001", "GIP-DIA-020"],
      },
      { test: "Stool microscopy and culture; C. difficile testing if recent antibiotics or hospital stay", shows: "Bacterial, parasitic or C. difficile infection. Not every short self-limiting episode needs a stool sample.", node: "tests", claims: ["GIP-DIA-001"] },
    ],
    confirmatory: [
      { test: "Chronic: coeliac serology, thyroid function, ferritin, faecal calprotectin", shows: "Coeliac disease, hyperthyroidism, iron deficiency and inflammatory versus functional disease.", node: "tests", claims: ["GIP-DIA-001", "GIP-DIA-020"] },
      { test: "Abdominal X-ray if severe colitis and distension", shows: "Colonic dilatation suggesting toxic megacolon.", node: "megacolon", claims: ["GIP-DIA-020"] },
    ],
    definitive: [
      { test: "Colonoscopy with biopsies", shows: "IBD, microscopic colitis (normal-looking mucosa, abnormal on biopsy) and colorectal cancer. Urgent when red flags are present.", node: "inflammatory", claims: ["GIP-DIA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Rehydrate: oral rehydration solution if able to drink; intravenous fluids with potassium replacement if shocked, vomiting or with acute kidney injury", claims: ["GIP-DIA-020"] },
      { action: "Isolate infectious diarrhoea in hospital and use hand washing with soap and water (alcohol gel does not kill C. difficile spores)", claims: ["GIP-DIA-020"] },
    ],
    firstLine: [
      { action: "Review and stop causative drugs where possible; hold metformin, diuretics and ACE inhibitors while dehydrated", claims: ["GIP-DIA-020"] },
      { action: "Avoid antimotility drugs when there is blood, fever or suspected C. difficile; antibiotics only for specific indications", claims: ["GIP-DIA-020"] },
    ],
    definitive: [
      { action: "Treat the cause: C. difficile treatment, IBD treatment, gluten-free diet for coeliac disease, treatment of hyperthyroidism", claims: ["GIP-DIA-020"] },
      { action: "Notify suspected food poisoning and other notifiable infections to public health", claims: ["GIP-DIA-020"] },
    ],
    escalation: [
      { action: "Urgent suspected cancer referral for chronic diarrhoea with red flags; same-day gastroenterology or surgical review for severe colitis, toxic megacolon or haemolytic uraemic syndrome", claims: ["GIP-DIA-001", "GIP-DIA-020"] },
    ],
  },
  reasoning: [
    { answer: "The gut absorbs almost all of the fluid that enters it, driven by sodium transport." },
    { answer: "Secretion rises, unabsorbed solute holds water, inflamed mucosa leaks, or transit is too fast." },
    { answer: "Water, potassium and bicarbonate are lost; dehydration, acute kidney injury and, with severe colitis, perforation follow." },
    { answer: "Loose frequent stools; blood, mucus and fever point to inflammation; large watery stools to secretion; greasy stools to malabsorption." },
    { answer: "Acute: viral gastroenteritis, bacterial infection, C. difficile, drugs, first flare of IBD. Chronic: IBS, coeliac disease, IBD, microscopic colitis, bile acid diarrhoea, hyperthyroidism, colorectal cancer, overflow." },
    { answer: "Shock or acute kidney injury, bloody diarrhoea with fever, abdominal distension, weight loss, anaemia, age over 50 with a change in habit." },
    { answer: "Rehydrate first, find red flags, test stool and blood to separate infective, inflammatory and functional causes, then treat the cause." },
    { answer: "Recent antibiotics, immunosuppression, red flags or a severe colitis picture change the tests and urgency." },
  ],
  twist: {
    change: "A 78-year-old in hospital on day 5 of co-amoxiclav for pneumonia develops watery diarrhoea, a temperature and a rising white cell count.",
    consequence: "Suspect Clostridioides difficile: isolate, stop the antibiotic if possible, send stool for toxin testing, assess severity and start treatment for C. difficile.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why secretory diarrhoea continues when a patient fasts but osmotic diarrhoea stops.",
      prompt: "What is holding the water in the lumen in each case?",
      keyPoints: ["Osmotic: unabsorbed solute from food or medicine", "Fasting removes the solute", "Secretory: active chloride secretion by the mucosa", "Secretion continues without food"],
      model: "In osmotic diarrhoea an unabsorbed solute from food or medicine holds water in the lumen, so stopping intake stops the diarrhoea. In secretory diarrhoea the mucosa actively secretes chloride and water, driven by toxins or hormones, so it continues whether or not the patient eats.",
      rule: "Stops on fasting: osmotic. Continues: secretory.",
    },
    q2: {
      kind: "recognition",
      stem: "A 5-year-old had bloody diarrhoea a week ago after a farm visit. Now she is pale, passing little urine and has bruises.",
      prompt: "What is the dangerous complication?",
      keyPoints: ["Bloody diarrhoea", "Shiga toxin-producing E. coli", "Haemolytic anaemia, low platelets", "Acute kidney injury"],
      model: "Haemolytic uraemic syndrome after Shiga toxin-producing E. coli (such as O157): haemolytic anaemia, thrombocytopenia and acute kidney injury. She needs urgent paediatric assessment.",
      answerLabel: "Haemolytic uraemic syndrome",
      rule: "Bloody diarrhoea then pale and dry: think HUS.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 26-year-old has had loose stools with blood and mucus for 6 weeks, urgency and night-time symptoms. Stool cultures are negative.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Ulcerative colitis", why: "Correct. Chronic bloody diarrhoea with urgency, nocturnal symptoms and negative cultures." },
        { text: "Irritable bowel syndrome", why: "IBS does not cause blood or nocturnal diarrhoea.", errorType: "discrimination" },
        { text: "Lactose intolerance", why: "Osmotic; no blood.", errorType: "mechanism" },
        { text: "Norovirus", why: "Self-limiting over days, not weeks.", errorType: "knowledge" },
        { text: "Hyperthyroidism", why: "Fast transit without blood.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Blood and nocturnal symptoms point to organic inflammatory disease; persistent bloody diarrhoea with negative cultures in a young adult suggests IBD.",
      rule: "Blood plus nights plus weeks: think IBD.",
    },
    q4: {
      kind: "investigation",
      stem: "A 72-year-old in a care home develops watery diarrhoea after a course of antibiotics for a urinary infection.",
      lead: "Which test should be sent first?",
      options: [
        { text: "Stool test for Clostridioides difficile", why: "Correct. Recent antibiotics and residential care: the key infective cause to exclude." },
        { text: "Colonoscopy", why: "Not first; may be harmful in severe colitis.", errorType: "sequencing" },
        { text: "Coeliac serology", why: "For chronic diarrhoea, not this acute setting.", errorType: "application" },
        { text: "Faecal elastase", why: "Tests pancreatic insufficiency; does not fit the story.", errorType: "discrimination" },
        { text: "CT abdomen", why: "Only if severe complications are suspected.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Antibiotic exposure and healthcare contact make C. difficile the cause to find first.",
      rule: "Antibiotics then diarrhoea: test for C. difficile.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A 30-year-old has bloody diarrhoea and a temperature of 38.6 °C after eating undercooked chicken. He asks for something to stop the diarrhoea.",
      lead: "What is the best first step?",
      options: [
        { text: "Oral or intravenous rehydration and stool culture; avoid antimotility drugs", why: "Correct. Treat dehydration and identify the organism." },
        { text: "Loperamide", why: "Antimotility drugs are avoided with blood and fever.", errorType: "application" },
        { text: "Oral corticosteroids", why: "Treatment for IBD, not infection.", errorType: "discrimination" },
        { text: "Urgent colonoscopy", why: "Not first for acute infective diarrhoea.", errorType: "sequencing" },
        { text: "Reassure and discharge without assessment", why: "Fever and blood need assessment of hydration and stool culture.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Rehydration is the first treatment for any diarrhoea; with blood and fever, culture the stool and avoid slowing the gut.",
      rule: "Blood and fever: no loperamide.",
    },
  },
  levels: {
    "Gut absorbs most of the fluid entering it": { beginner: "The gut soaks up nearly all water" },
    "Secretory: toxins drive chloride and water out": { beginner: "Germ poisons make the gut pour out water" },
    "Osmotic: unabsorbed solute holds water": { beginner: "Unabsorbed food keeps water in the bowel" },
    "Inflammatory: damaged mucosa leaks blood and fluid": { beginner: "Inflamed lining leaks blood and fluid" },
    "Fast transit: too little time to absorb": { beginner: "Things move through too fast" },
    "Loose, frequent stools; blood points to inflammation": { beginner: "Loose stools, sometimes with blood" },
    "Stool culture, C. difficile toxin, calprotectin, coeliac serology": { beginner: "Stool and blood tests find the cause" },
    "Dehydration, hypokalaemia and acute kidney injury": { beginner: "Drying out and low salts" },
    "Toxic megacolon or haemolytic uraemic syndrome": { beginner: "Swollen colon or kidney damage" },
  },
  enquiry: {
    opening: "Oral rehydration solution is a sugar and salt drink, yet it rescues people losing litres of watery stool.",
    questions: [
      {
        question: "Why does adding glucose to salt water let the gut absorb water even while a toxin is driving secretion?",
        status: "established",
        answer: {
          beginner: "Sugar and salt are carried into the gut lining together, and water follows them, even when germs are making the gut leak.",
          student: "Sodium-glucose co-transport in small-bowel enterocytes is not blocked by cyclic AMP-driven secretion, so glucose carries sodium in and water follows osmotically.",
          advanced: "The co-transporter works independently of the toxin-activated chloride channel. Lower-osmolarity solutions were later preferred because a hypertonic solution can draw water into the lumen.",
        },
        discriminate: "Measure stool output with and without glucose in the solution during a secretory diarrhoea.",
        limits: "It replaces losses but does not shorten the illness or reduce stool volume much.",
        claims: ["GIP-DIA-010"],
      },
    ],
  },
  sources: [S.cksDiarrhoeaAdult, S.ukGuidance, S.textbook],
  claims: [
    { id: "GIP-DIA-010", text: "Intestinal fluid handling and sodium-coupled absorption; secretory, osmotic, inflammatory and motility mechanisms of diarrhoea and their stool features; causes of acute and chronic diarrhoea; dehydration, hypokalaemia and acidosis from stool losses; toxic megacolon and haemolytic uraemic syndrome; the physiology of oral rehydration. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GIP-DIA-001", text: "Diarrhoea is three or more loose or liquid stools a day (or more than usual): acute under 14 days, persistent over 14 days, chronic over 4 weeks. Acute is usually infective; chronic causes include IBS, diet, IBD, coeliac disease and bowel cancer. Assess onset, severity, red flags, cause and dehydration. Send stool for microbiology if systemically unwell, needing admission or antibiotics, blood or pus, immunocompromised, after recent antibiotics, PPI or hospital stay (add C. difficile testing), after foreign travel (add ova, cysts and parasites), suspected amoebae, Giardia or Cryptosporidium, or to exclude infection. All chronic diarrhoea: FBC, U&E, LFTs, calcium, B12 and red cell folate, ferritin, thyroid function, ESR and CRP, and coeliac serology. Admission, suspected cancer referral or routine referral depend on presentation.", source: "nice-cks-diarrhoea-adults-assessment", locator: "Summary", review: "unreviewed" },
    { id: "GIP-DIA-020", text: "Faecal calprotectin; abdominal X-ray in severe colitis; colonoscopy; rehydration and isolation; holding metformin, diuretics and ACE inhibitors; antimotility drug cautions; notification; treatment by cause. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
