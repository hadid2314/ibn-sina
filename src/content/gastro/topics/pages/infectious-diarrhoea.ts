import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Infectious diarrhoea and infective gastroenteritis. Teaching draft, not clinically reviewed.
 * NICE CKS Gastroenteritis summary (revised November 2026) read on 2026-12-17.
 */
export const infectiousDiarrhoea: TopicPage = {
  slug: "infectious-diarrhoea",
  vignette: {
    text:
      "A 23-year-old student wakes at 3 am with vomiting, then has watery diarrhoea 8 times by the afternoon. Two flatmates became ill the day before. She has no blood in her stools. She feels dizzy when she stands, her mouth is dry and she has passed very little urine.",
    question: "Her gut is full of fluid, yet her body is running dry. How can both be true?",
    reveal:
      "Viral gastroenteritis (norovirus is a common cause in outbreaks). Infected enterocytes stop absorbing and secretion outpaces absorption, so water and salt pour out into the gut lumen and are lost. Most cases settle by themselves; the job is to prevent and treat dehydration, often with oral rehydration salts, and to stop it spreading.",
  },
  summary: {
    beginner:
      "Gastroenteritis is a short-lived tummy infection, usually from a virus. It causes sudden diarrhoea, often with vomiting. The main danger is losing too much fluid.",
    student:
      "Gastroenteritis is a transient enteric infection with viruses, bacteria or protozoa, presenting with sudden diarrhoea with or without vomiting. Acute diarrhoea is 3 or more liquid stools in 24 hours lasting under 14 days; prolonged diarrhoea lasts over 14 days. Assess hydration, food and travel history, contacts and medicines. Send stool culture if systemically unwell, dysentery, prolonged diarrhoea or relevant travel. Treat with fluids (oral rehydration salts when appropriate); antibiotics, antidiarrhoeals, antiemetics and probiotics are not routinely recommended. Notify suspected notifiable diseases.",
    advanced:
      "Secretory diarrhoea (for example cholera toxin raising cAMP and opening CFTR chloride channels) persists with fasting; oral rehydration works because sodium-glucose co-transport (SGLT1) stays intact and drags water with it.",
  },
  normal: {
    beginner: "The gut takes in several litres of fluid a day from drinks and digestive juices and absorbs almost all of it back.",
    student:
      "Villus enterocytes absorb sodium (with glucose via SGLT1) and water follows; crypt cells secrete chloride and water. Normally absorption far exceeds secretion, so stool water is small.",
    advanced: "Net fluid balance is the difference between villus absorption and crypt secretion; small shifts in a large daily flux produce large changes in stool volume.",
  },
  keyPoints: [
    "Acute diarrhoea: 3 or more liquid stools in 24 hours, under 14 days.",
    "Assess dehydration, food, travel, contacts, recent hospital stay and medicines.",
    "Stool culture if systemically unwell, dysentery, prolonged, or travel risk.",
    "Fluids and oral rehydration salts; antibiotics and antidiarrhoeals not routine.",
    "Hygiene, exclusion from work or childcare, notify suspected notifiable diseases.",
  ],
  mechanism: [
    {
      id: "pathogen",
      kind: "trigger",
      label: "Enteric virus, bacterium, toxin or parasite",
      why: {
        beginner: "A germ picked up from food, water or another person gets into the gut.",
        student: "Usually viral (norovirus, rotavirus); bacteria include Campylobacter, Salmonella, Shigella and E. coli; protozoa include Giardia. Spread is faecal-oral, foodborne, environmental or airborne.",
      },
      claims: ["GI-ID-001", "GI-ID-010"],
    },
    {
      id: "enterocyte",
      kind: "process",
      label: "Damage to absorbing enterocytes or toxin-driven secretion",
      from: [{ id: "pathogen", verb: "injures or stimulates", type: "causes" }],
      predict: "If glucose-sodium transport still works, what could you give by mouth to pull water back in?",
      why: "Viruses damage villus tips (less absorption); toxins switch on crypt chloride secretion.",
      claims: ["GI-ID-010"],
    },
    {
      id: "fluid",
      kind: "process",
      label: "Secretion exceeds absorption",
      from: [{ id: "enterocyte", verb: "tips the balance so", type: "causes" }],
      why: "Water and salt stay in the lumen.",
      claims: ["GI-ID-010"],
    },
    {
      id: "diarrhoea",
      kind: "symptom",
      label: "Sudden watery diarrhoea, with or without vomiting",
      from: [{ id: "fluid", verb: "overwhelms the colon's capacity", type: "causes" }],
      why: "The colon cannot reabsorb the extra fluid.",
      claims: ["GI-ID-001"],
    },
    {
      id: "dehydration",
      kind: "complication",
      label: "Dehydration, electrolyte loss, acute kidney injury",
      from: [{ id: "diarrhoea", verb: "drains body water and salt", type: "causes" }],
      why: "Thirst, dizziness on standing, low urine output, then shock. CKS lists dehydration, electrolyte disturbance and acute kidney injury as complications.",
      claims: ["GI-ID-001"],
    },
    {
      id: "invasion",
      kind: "process",
      label: "Invasion of the mucosa (dysentery)",
      from: [{ id: "pathogen", verb: "invades in some infections", type: "risk" }],
      why: "Invasive bacteria cause painful diarrhoea with blood, mucus or pus; this calls for stool culture.",
      claims: ["GI-ID-002", "GI-ID-010"],
    },
    {
      id: "hus",
      kind: "complication",
      label: "Haemolytic uraemic syndrome, sepsis",
      from: [{ id: "invasion", verb: "can lead to", type: "risk" }],
      why: "Shiga toxin-producing E. coli can damage kidney capillaries. CKS lists HUS and sepsis among complications.",
      claims: ["GI-ID-001", "GI-ID-010"],
    },
    {
      id: "post",
      kind: "complication",
      label: "Post-infectious IBS or unmasked IBD",
      from: [{ id: "diarrhoea", verb: "may be followed by", type: "risk" }],
      why: "Some people have lasting bowel symptoms after the infection clears.",
      claims: ["GI-ID-001"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Norovirus", "Rotavirus", "Campylobacter", "Salmonella", "Shigella", "E. coli", "Giardia"] },
    { label: "History", items: ["Onset and duration", "Blood, mucus, pus", "Food and contacts", "Travel", "Hospital stay", "Recent medicines"] },
    { label: "Complications", items: ["Dehydration", "Electrolyte disturbance", "AKI", "Sepsis", "HUS", "Post-infectious IBS"] },
    { label: "Management", items: ["Fluids and ORS", "No routine antibiotics", "No routine antidiarrhoeals or antiemetics", "Hygiene", "Exclusion", "Notify if notifiable"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden watery diarrhoea", node: "diarrhoea", presents: ["diarrhoea"], claims: ["GI-ID-001"] },
      { text: "Nausea and vomiting", node: "diarrhoea", presents: ["nausea", "vomiting"], claims: ["GI-ID-002"] },
      { text: "Crampy abdominal pain and fever", node: "enterocyte", presents: ["abdominal-pain"], claims: ["GI-ID-002"] },
      { text: "Blood, mucus or pus in stool", node: "invasion", presents: ["bleeding-per-rectum"], claims: ["GI-ID-002"] },
    ],
    signs: [
      { text: "Dry mouth, tachycardia, postural drop, reduced urine output", node: "dehydration", claims: ["GI-ID-002"] },
    ],
    labs: [
      { text: "Raised urea and creatinine, low potassium", node: "dehydration", claims: ["GI-ID-001"] },
      { text: "Stool culture identifies a bacterial cause", node: "invasion", claims: ["GI-ID-002"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical assessment of hydration",
        shows: {
          beginner: "Checking pulse, blood pressure, mouth and urine shows how dry someone is.",
          student: "Look for dehydration or shock, examine the abdomen, and look for features of complications or another diagnosis.",
        },
        node: "dehydration",
        claims: ["GI-ID-002"],
      },
    ],
    confirmatory: [
      { test: "Stool culture and sensitivity", shows: "If systemically unwell, possible dysentery, prolonged diarrhoea, recent travel to an at-risk place, or certain outbreak contacts.", node: "invasion", claims: ["GI-ID-002"] },
    ],
    definitive: [
      { test: "U&E, FBC in the unwell", shows: "Kidney injury, electrolyte disturbance; anaemia and low platelets would raise concern for HUS.", node: "hus" },
    ],
  },
  management: {
    immediate: [
      { action: "Emergency admission or assessment if shocked, severely dehydrated or unwell, by clinical judgement", claims: ["GI-ID-003"] },
    ],
    firstLine: [
      { action: "Monitor fluid intake; prevent and treat dehydration, using oral rehydration salts when appropriate", claims: ["GI-ID-003"] },
      { action: "Antibiotics, antidiarrhoeals, antiemetics and probiotics are not routinely recommended", claims: ["GI-ID-003"] },
    ],
    definitive: [
      { action: "Treat a confirmed specific cause appropriately, including antibiotics or stool clearance testing where needed", claims: ["GI-ID-003"] },
    ],
    escalation: [
      { action: "Hygiene, environmental cleaning and exclusion from childcare, work or social settings", claims: ["GI-ID-003"] },
      { action: "Notify the local health protection team for a suspected notifiable disease; liaise with microbiology if needed", claims: ["GI-ID-003"] },
    ],
  },
  reasoning: [
    { answer: "The gut absorbs most of a large daily fluid load; absorption normally exceeds secretion." },
    { answer: "Pathogens damage absorbing cells or switch on secretion, so fluid stays in the lumen." },
    { answer: "Watery diarrhoea and vomiting; fluid and salt loss cause dehydration and kidney strain." },
    { answer: "Sudden onset, contacts affected, short course, usually no blood." },
    { answer: "C. difficile after antibiotics, IBD, coeliac disease, overflow diarrhoea, medicines, surgical causes." },
    { answer: "Shock, severe dehydration, blood in stool, prolonged course or travel change the plan." },
    { answer: "Fluids and ORS, safety netting, hygiene and exclusion; culture and specific treatment when indicated." },
    { answer: "Do not give routine antibiotics or antidiarrhoeals; do not miss dehydration in older or frail people." },
  ],
  twist: {
    change: "Same student, but she returned from abroad 4 days ago and now has bloody diarrhoea with fever and severe cramps.",
    consequence: "Possible dysentery after travel: send stool culture and sensitivity, assess for sepsis, and consider specific treatment once the cause is known.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why oral rehydration solution contains glucose as well as salt.",
      prompt: "Think about how sodium crosses the gut wall.",
      keyPoints: ["SGLT1 co-transports sodium with glucose", "It usually keeps working in infective diarrhoea", "Absorbed sodium and glucose draw water osmotically", "So the solution rehydrates despite ongoing secretion"],
      model: "Sodium is absorbed with glucose through SGLT1, which usually keeps working during infective diarrhoea. Glucose in the solution drives sodium uptake, and water follows osmotically, so fluid is absorbed even while secretion continues.",
      rule: "Glucose carries sodium, sodium carries water.",
    },
    q2: {
      kind: "recognition",
      stem: "A 40-year-old has had watery diarrhoea for 3 weeks after a trekking holiday, with bloating and greasy stools.",
      prompt: "Why does this need stool testing?",
      keyPoints: ["Prolonged diarrhoea over 14 days", "Recent travel", "Possible parasite such as Giardia", "Stool tests guide specific treatment"],
      model: "This is prolonged diarrhoea (over 14 days) after travel, which are reasons for stool testing. A parasite such as Giardia can cause greasy stools and bloating and needs specific treatment.",
      answerLabel: "Prolonged post-travel diarrhoea: stool tests",
      rule: "Over 14 days or travel: test the stool.",
    },
    q3: {
      kind: "investigation",
      stem: "A healthy 30-year-old has had 2 days of watery diarrhoea, no blood, no travel and is drinking well.",
      lead: "Is stool culture needed?",
      options: [
        { text: "Not routinely: assess hydration and safety net", why: "Correct. Culture is guided by clinical judgement and specific indications." },
        { text: "Yes, always", why: "Most infectious diarrhoea is self-limiting.", errorType: "knowledge" },
        { text: "Colonoscopy", why: "Not indicated for acute self-limiting diarrhoea.", errorType: "knowledge" },
        { text: "CT abdomen", why: "Not indicated.", errorType: "knowledge" },
        { text: "Blood cultures", why: "She is systemically well.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Culture if systemically unwell, dysentery, prolonged diarrhoea, at-risk travel or some outbreak contacts.",
      rule: "Well and short: no culture.",
    },
    q4: {
      kind: "management",
      stem: "An adult with viral gastroenteritis asks for antibiotics.",
      lead: "What is the right advice?",
      options: [
        { text: "Antibiotics are not routinely recommended; focus on fluids", why: "Correct. CKS summary." },
        { text: "Ciprofloxacin for 5 days", why: "Not routine, and fluoroquinolones carry MHRA restrictions.", errorType: "knowledge" },
        { text: "Probiotics will cure it", why: "Not routinely recommended.", errorType: "knowledge" },
        { text: "Loperamide is required", why: "Antidiarrhoeals are not routinely recommended.", errorType: "knowledge" },
        { text: "Stop drinking to rest the gut", why: "Fluids prevent dehydration.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Viral illness does not respond to antibiotics; fluid replacement treats the danger.",
      rule: "Gastroenteritis: replace fluid, not antibiotics.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 6-year-old has had bloody diarrhoea for 4 days after a farm visit. Now she is pale, passing little urine, and has a low platelet count.",
      lead: "Which complication is most likely?",
      options: [
        { text: "Haemolytic uraemic syndrome", why: "Correct. Shiga toxin-producing E. coli; anaemia, low platelets and kidney injury." },
        { text: "Simple dehydration", why: "Does not explain low platelets and pallor.", errorType: "discrimination" },
        { text: "Toxic megacolon", why: "Not suggested by these findings.", errorType: "discrimination" },
        { text: "Coeliac disease", why: "Not an acute illness with low platelets.", errorType: "discrimination" },
        { text: "Intussusception", why: "Does not explain anaemia, low platelets and kidney injury.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "HUS is a listed complication of gastroenteritis; it needs urgent hospital care (mechanism details are textbook teaching, check pending).",
      rule: "Bloody diarrhoea, pale, no urine: think HUS.",
    },
  },
  levels: {
    "Enteric virus, bacterium, toxin or parasite": { beginner: "A tummy germ" },
    "Damage to absorbing enterocytes or toxin-driven secretion": { beginner: "Gut cells stop soaking up water" },
    "Secretion exceeds absorption": { beginner: "More water goes in than comes out" },
    "Sudden watery diarrhoea, with or without vomiting": { beginner: "Sudden runny poo and being sick" },
    "Dehydration, electrolyte loss, acute kidney injury": { beginner: "Drying out, and the kidneys struggle" },
    "Invasion of the mucosa (dysentery)": { beginner: "The germ gets into the gut wall" },
    "Haemolytic uraemic syndrome, sepsis": { beginner: "Rare serious kidney and blood problems" },
    "Post-infectious IBS or unmasked IBD": { beginner: "Bowel problems that last after the bug" },
  },
  enquiry: {
    opening: "Oral rehydration solution is a cheap mix of salt, sugar and water. Understanding one transporter turned it into one of the great life-saving treatments.",
    questions: [
      {
        question: "Why does a short bout of gastroenteritis leave some people with IBS for years?",
        status: "emerging",
        answer: {
          beginner: "The infection seems to leave the gut more sensitive in some people. Scientists are working out why.",
          student: "Proposed causes include lasting low-grade inflammation, changes in gut nerves and changes in gut bacteria after the infection.",
          advanced: "Risk is higher after bacterial infection, longer illness and with prior anxiety; antibodies triggered by some bacterial toxins have been proposed as one mechanism.",
        },
        discriminate: "Would people with more severe or longer initial illness be more likely to develop lasting symptoms?",
        limits: "Symptoms before the infection are often recalled poorly.",
        claims: ["GI-ID-001"],
      },
    ],
  },
  sources: [S.cksGastro, S.textbook],
  claims: [
    { id: "GI-ID-001", text: "Gastroenteritis is a transient enteric infection with viruses, bacteria or protozoa; acute diarrhoea is 3 or more liquid stools in 24 hours for under 14 days; prolonged over 14 days; spread faecal-oral, foodborne, environmental, airborne; complications include dehydration, electrolyte disturbance, AKI, sepsis, HUS, secondary IBS or IBD.", source: "cks-gastroenteritis", locator: "Summary", review: "unreviewed" },
    { id: "GI-ID-002", text: "Assess symptoms (blood, mucus, pus, vomiting, pain, fever), duration, dehydration risk, intake and urine output, food, contacts, travel, hospital, medicines; examine for dehydration or shock; stool culture if systemically unwell, dysentery, prolonged diarrhoea, at-risk travel or some contacts.", source: "cks-gastroenteritis", locator: "Summary: assessment", review: "unreviewed" },
    { id: "GI-ID-003", text: "Admission by clinical judgement; ORS when appropriate; antibiotics, antidiarrhoeals, antiemetics and probiotics not routinely recommended; hygiene and exclusion; notify suspected notifiable disease; treat confirmed specific causes.", source: "cks-gastroenteritis", locator: "Summary: management", review: "unreviewed" },
    { id: "GI-ID-010", text: "Mechanism: villus damage versus crypt secretion, cAMP and CFTR in secretory diarrhoea, SGLT1 basis of ORS, invasive dysentery, Shiga toxin and HUS.", source: "physiology-text", review: "unreviewed" },
  ],
};
