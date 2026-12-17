import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Haemorrhoids. Teaching draft, not clinically reviewed.
 * NICE CKS Haemorrhoids summary (revised November 2026) read on 2026-12-17.
 */
export const haemorrhoids: TopicPage = {
  slug: "haemorrhoids",
  vignette: {
    text:
      "A 34-year-old man has noticed bright red blood on the toilet paper after opening his bowels for 3 weeks. It does not hurt. The blood is on the outside of the stool, not mixed in. He has been constipated and straining since starting a new desk job. Sometimes he feels a soft lump at the anus after straining that goes back by itself.",
    question: "Why is this bleeding painless, when a small tear in the anus is agony?",
    reveal:
      "Internal haemorrhoids. They arise above the dentate line, where the lining is columnar epithelium with no pain fibres, so they bleed without hurting. A lump that comes down on straining and goes back by itself is second degree. Soften the stools and stop straining; examine to exclude serious causes.",
  },
  summary: {
    beginner:
      "Haemorrhoids (piles) are swollen cushions of blood vessels inside the back passage. They often bleed bright red blood without pain, especially with straining and constipation.",
    student:
      "Haemorrhoids are vascular cushions in the anal canal; haemorrhoidal disease is when they become swollen, prolapsed or thrombosed. Internal haemorrhoids arise above the dentate line (painless) and are graded by prolapse (first to fourth degree); external haemorrhoids arise below it (itchy, painful). Bright red painless bleeding on the paper or in the pan, not mixed with stool, is typical. Treat with soft stools, fibre, fluids, less straining and symptomatic relief; refer for unclear diagnosis, severe or refractory symptoms. Outpatient options include rubber band ligation; surgery is haemorrhoidectomy.",
    advanced:
      "The cushions contribute to continence by sealing the canal. Straining and raised intra-abdominal pressure engorge them and stretch the supporting connective tissue (Treitz muscle), allowing distal displacement.",
  },
  normal: {
    beginner: "Everyone has soft cushions of blood vessels inside the anus. They help keep it sealed.",
    student:
      "Anal cushions of submucosal vessels and connective tissue sit above the dentate line, about 2 cm from the anal verge. Above the line, columnar epithelium has autonomic innervation; below, anoderm has somatic pain fibres.",
    advanced: "The dentate line also divides venous drainage (portal above, systemic below) and lymphatic drainage, which matters for anal cancer spread.",
  },
  keyPoints: [
    "Bright red, painless bleeding on the paper or pan, not mixed with stool.",
    "Internal above the dentate line: painless. External below: itchy and painful.",
    "Grades 1 to 4 by prolapse.",
    "Soft stools, fibre, fluids, less straining.",
    "Always exclude serious pathology such as colorectal cancer.",
  ],
  mechanism: [
    {
      id: "strain",
      kind: "trigger",
      label: "Straining, constipation or raised abdominal pressure",
      why: {
        beginner: "Pushing hard on the toilet, being constipated or pregnant puts pressure on the cushions.",
        student: "Constipation, straining, ageing, pregnancy and childbirth, persistent diarrhoea, chronic cough and heavy lifting are contributing factors.",
      },
      claims: ["GI-HAE-001"],
    },
    {
      id: "engorge",
      kind: "process",
      label: "Cushions engorge and their support stretches",
      from: [{ id: "strain", verb: "raises venous pressure in", type: "causes" }],
      predict: "If the swollen cushion lies above the dentate line, will it hurt when it bleeds?",
      why: "Repeated engorgement weakens the connective tissue holding the cushions in place.",
      claims: ["GI-HAE-010"],
    },
    {
      id: "bleed",
      kind: "symptom",
      label: "Bright red painless bleeding",
      from: [{ id: "engorge", verb: "lets hard stool graze", type: "causes" }],
      why: "Blood from the anal canal is fresh and coats the outside of the stool; no pain fibres above the dentate line.",
      claims: ["GI-HAE-002"],
    },
    {
      id: "prolapse",
      kind: "sign",
      label: "Prolapse on straining (degrees 1 to 4)",
      from: [{ id: "engorge", verb: "slides distally as", type: "causes" }],
      why: "First degree stays in; second reduces itself; third needs manual reduction; fourth cannot be reduced.",
      claims: ["GI-HAE-001"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Itch, soiling, fullness",
      from: [{ id: "prolapse", verb: "leaks mucus onto", type: "causes" }],
      why: "Prolapsed mucosa secretes mucus that irritates perianal skin.",
      claims: ["GI-HAE-002"],
    },
    {
      id: "thrombosis",
      kind: "complication",
      label: "Thrombosis or strangulation: severe pain",
      from: [{ id: "prolapse", verb: "can clot or be trapped", type: "risk" }],
      why: "Thrombosed external haemorrhoids are painful; excision is an option if seen within 72 hours.",
      claims: ["GI-HAE-003"],
    },
    {
      id: "anaemia",
      kind: "complication",
      label: "Anaemia from chronic bleeding",
      from: [{ id: "bleed", verb: "if persistent can cause", type: "risk" }],
      why: "Listed as a complication, but anaemia should prompt a search for other causes such as colorectal cancer.",
      claims: ["GI-HAE-001"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Internal (above dentate line)", "External (below dentate line)", "Grades 1 to 4"] },
    { label: "Causes", items: ["Constipation", "Straining", "Pregnancy", "Chronic diarrhoea", "Cough", "Heavy lifting"] },
    { label: "Features", items: ["Bright red bleeding", "Prolapse", "Itch", "Soiling", "Pain if thrombosed"] },
    { label: "Treatment", items: ["Fibre and fluids", "Laxatives if constipated", "Topical preparations", "Rubber band ligation", "Sclerotherapy", "Haemorrhoidectomy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Bright red blood on paper or in the pan", node: "bleed", presents: ["bleeding-per-rectum"], claims: ["GI-HAE-002"] },
      { text: "Lump at the anus on straining", node: "prolapse", presents: ["perianal-symptoms", "rectal-prolapse-presentation"], claims: ["GI-HAE-001"] },
      { text: "Itch, soiling, fullness, incomplete emptying", node: "itch", presents: ["perianal-symptoms"], claims: ["GI-HAE-002"] },
    ],
    signs: [
      { text: "Prolapsed or thrombosed haemorrhoids on inspection", node: "thrombosis", claims: ["GI-HAE-003"] },
      { text: "Internal haemorrhoids seen on proctoscopy", node: "engorge" },
    ],
    labs: [
      { text: "Usually normal; anaemia needs further investigation", node: "anaemia", claims: ["GI-HAE-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, abdominal and rectal examination, proctoscopy",
        shows: {
          beginner: "Looking and gently examining confirms piles and checks for anything more serious.",
          student: "A thorough history and examination confirms haemorrhoids and helps exclude colorectal cancer.",
        },
        node: "engorge",
        claims: ["GI-HAE-002"],
      },
    ],
    confirmatory: [
      { test: "FIT or referral if red flags", shows: "Change in bowel habit, anaemia, weight loss or age criteria follow NG12 colorectal pathways.", node: "anaemia" },
    ],
    definitive: [
      { test: "Colonoscopy or sigmoidoscopy if serious pathology suspected", shows: "Excludes cancer or colitis.", node: "bleed", claims: ["GI-HAE-003"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute thrombosis or severe pain: refer; excision of thrombosed external haemorrhoid is an option within 72 hours", claims: ["GI-HAE-003"] },
    ],
    firstLine: [
      { action: "Keep stools soft: fibre, fluids, laxative if constipated; minimise straining; anal hygiene", claims: ["GI-HAE-003"] },
      { action: "Simple analgesia and topical haemorrhoidal preparations for relief", claims: ["GI-HAE-003"] },
    ],
    definitive: [
      { action: "Outpatient: rubber band ligation, injection sclerotherapy, infrared coagulation", claims: ["GI-HAE-003"] },
      { action: "Surgery: haemorrhoidectomy or stapled haemorrhoidectomy", claims: ["GI-HAE-003"] },
    ],
    escalation: [
      { action: "Refer if diagnosis unclear, serious pathology suspected, or no response to conservative treatment", claims: ["GI-HAE-003"] },
    ],
  },
  reasoning: [
    { answer: "Anal cushions above the dentate line have no pain fibres; below, the anoderm is very sensitive." },
    { answer: "Straining engorges the cushions and stretches their support so they bleed and prolapse." },
    { answer: "Painless bright red bleeding from internal cushions; pain only with thrombosis or external disease." },
    { answer: "Fresh blood on the paper, separate from stool, with straining and a reducible lump." },
    { answer: "Anal fissure, colorectal cancer, IBD, rectal prolapse, anal cancer." },
    { answer: "Blood mixed in, change in habit, anaemia, weight loss or older age need investigation." },
    { answer: "Soften stools, stop straining, topical relief; banding or surgery if persistent." },
    { answer: "Never assume bleeding is from piles without examining and considering cancer." },
  ],
  twist: {
    change: "Same story, but he is 66, the blood is darker and mixed in with the stool, and his bowels have been looser for 2 months.",
    consequence: "This no longer fits haemorrhoids. Change in bowel habit at his age calls for FIT and a colorectal cancer pathway if positive.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why internal haemorrhoids bleed without pain but thrombosed external haemorrhoids are very painful.",
      prompt: "Use the dentate line.",
      keyPoints: ["Internal arise above the dentate line", "Columnar epithelium has no somatic pain fibres", "External lie below it in anoderm", "Anoderm has rich somatic pain fibres"],
      model: "Internal haemorrhoids sit above the dentate line, covered by columnar epithelium without somatic pain fibres, so they bleed painlessly. External haemorrhoids lie below it, under anoderm richly supplied with pain fibres, so thrombosis is very painful.",
      rule: "Above the line: no pain.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman's haemorrhoids prolapse when she strains and she must push them back with her finger.",
      prompt: "What degree are they?",
      keyPoints: ["Prolapse on straining", "Need manual reduction", "Third degree", "Fourth would be irreducible"],
      model: "Third-degree internal haemorrhoids: they prolapse on straining and need manual reduction.",
      answerLabel: "Third degree",
      rule: "Count by what it takes to get them back.",
    },
    q3: {
      kind: "investigation",
      stem: "A 30-year-old has painless bright red bleeding on the paper.",
      lead: "What is the essential first step?",
      options: [
        { text: "History and examination including rectal examination", why: "Correct. Confirms haemorrhoids and checks for serious pathology." },
        { text: "CT abdomen", why: "Not indicated.", errorType: "knowledge" },
        { text: "Start topical cream without examining", why: "Never treat without examining.", errorType: "sequencing" },
        { text: "Barium enema", why: "Not used.", errorType: "knowledge" },
        { text: "Tumour markers", why: "Not appropriate.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A thorough history and examination confirms the diagnosis and excludes serious causes.",
      rule: "Examine before you treat.",
    },
    q4: {
      kind: "management",
      stem: "A man presents 36 hours after the sudden onset of a painful, bluish perianal lump.",
      lead: "What option is available?",
      options: [
        { text: "Referral for surgical excision of the thrombosed external haemorrhoid", why: "Correct. An option within 72 hours." },
        { text: "Rubber band ligation", why: "For internal haemorrhoids, not thrombosed external ones.", errorType: "discrimination" },
        { text: "Antibiotics", why: "Not an infection.", errorType: "mechanism" },
        { text: "Nothing: wait 6 weeks", why: "Pain relief and options should be offered.", errorType: "application" },
        { text: "Colonoscopy first", why: "Not the acute treatment.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Within 72 hours excision is an option; later, conservative treatment is usual.",
      rule: "Thrombosed within 72 hours: consider excision.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 25-year-old has severe, sharp pain on opening the bowels lasting an hour afterwards, with a streak of blood. A posterior midline split is visible.",
      lead: "What is the diagnosis?",
      options: [
        { text: "Anal fissure", why: "Correct. Painful, posterior midline tear." },
        { text: "Internal haemorrhoids", why: "Usually painless.", errorType: "discrimination" },
        { text: "Rectal prolapse", why: "Would present with a protruding mass.", errorType: "discrimination" },
        { text: "Perianal abscess", why: "Constant throbbing pain and swelling.", errorType: "discrimination" },
        { text: "Pilonidal sinus", why: "In the natal cleft, not the anal canal.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Pain on defecation points to a fissure below the dentate line.",
      rule: "Painful bleeding: fissure. Painless: piles.",
    },
  },
  levels: {
    "Straining, constipation or raised abdominal pressure": { beginner: "Straining and constipation" },
    "Cushions engorge and their support stretches": { beginner: "The cushions swell and slip" },
    "Bright red painless bleeding": { beginner: "Bright red blood without pain" },
    "Prolapse on straining (degrees 1 to 4)": { beginner: "A lump that comes down" },
    "Itch, soiling, fullness": { beginner: "Itching and leaking" },
    "Thrombosis or strangulation: severe pain": { beginner: "A clot that really hurts" },
    "Anaemia from chronic bleeding": { beginner: "Low blood count from bleeding" },
  },
  enquiry: {
    opening: "Haemorrhoids are so common that the cushions themselves are normal anatomy. What turns them into disease is less clear.",
    questions: [
      {
        question: "Does a low-fibre diet cause haemorrhoids, or just make them worse?",
        status: "debated",
        answer: {
          beginner: "Fibre helps symptoms, but scientists are not sure it stops piles forming.",
          student: "Fibre improves bleeding and symptoms in trials; evidence that low fibre causes haemorrhoids is weaker.",
          advanced: "Straining time and toilet habits (for example long sitting) may matter more than fibre itself; studies rely on self-report.",
        },
        discriminate: "Would reducing time spent straining help as much as adding fibre?",
        limits: "Diet and toilet habits are linked and hard to measure.",
        claims: ["GI-HAE-001"],
      },
    ],
  },
  sources: [S.cksHaemorrhoids, S.textbook],
  claims: [
    { id: "GI-HAE-001", text: "Haemorrhoids are vascular cushions; internal above the dentate line (no pain fibres), external below (itchy, painful); internal graded first to fourth degree by prolapse; contributing factors constipation, straining, ageing, raised intra-abdominal pressure, diarrhoea, cough, lifting; complications include thrombosis and anaemia.", source: "cks-haemorrhoids", locator: "Summary", review: "unreviewed" },
    { id: "GI-HAE-002", text: "Bright red painless bleeding with defecation, on paper or pan, not mixed with stool; itch, fullness, soiling, pain if thrombosed; history and examination to confirm and exclude serious pathology.", source: "cks-haemorrhoids", locator: "Summary: diagnosis", review: "unreviewed" },
    { id: "GI-HAE-003", text: "Soft stools, laxative if constipated, fibre and fluids, minimise straining, anal hygiene, simple analgesia and topical preparations; refer if unclear, serious pathology suspected, severe or refractory; excision of thrombosed external haemorrhoid within 72 hours; outpatient banding, sclerotherapy, coagulation; haemorrhoidectomy.", source: "cks-haemorrhoids", locator: "Summary: management", review: "unreviewed" },
    { id: "GI-HAE-010", text: "Mechanism: cushion engorgement with straining, stretching of supporting connective tissue, distal displacement.", source: "physiology-text", review: "unreviewed" },
  ],
};
