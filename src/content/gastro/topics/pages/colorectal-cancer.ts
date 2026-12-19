import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Colorectal cancer. Teaching draft, not clinically reviewed.
 * NICE NG12 (1.3.1 to 1.3.6) and NG151 read on 2026-12-17.
 */
export const colorectalCancer: TopicPage = {
  slug: "colorectal-cancer",
  vignette: {
    text:
      "A 68-year-old woman feels tired and breathless on the stairs. She has not noticed any blood in her stools. Her haemoglobin is 92 g/L with a low MCV and low ferritin. She eats a normal diet and has no heavy periods; she went through the menopause 15 years ago.",
    question: "Where is the iron going, and why has she not seen any blood?",
    reveal:
      "A right-sided colon cancer can bleed slowly for months. The blood mixes with liquid stool and is digested on the way, so it is invisible, but iron is lost every day. NICE asks for a FIT test to guide referral in iron-deficiency anaemia; a result of at least 10 micrograms of haemoglobin per gram of faeces means a suspected cancer pathway referral.",
  },
  summary: {
    beginner:
      "Colorectal cancer is cancer of the large bowel or back passage. It usually grows slowly from a small growth called a polyp. It can bleed, change how often you open your bowels, or block the bowel.",
    student:
      "Most colorectal cancers are adenocarcinomas arising from adenomatous polyps through accumulated mutations (the adenoma-carcinoma sequence). Right-sided tumours tend to present with iron-deficiency anaemia; left-sided and rectal tumours with rectal bleeding, change in bowel habit or obstruction. In primary care NICE uses quantitative FIT to guide referral. Diagnosis is by colonoscopy and biopsy, staging by CT (and MRI pelvis for rectal cancer). Treatment combines surgery, chemotherapy and, for rectal cancer, radiotherapy.",
    advanced:
      "Two main molecular routes: chromosomal instability (APC, KRAS, TP53) and microsatellite instability from mismatch repair loss (Lynch syndrome or sporadic MLH1 methylation). MSI-high or MMR-deficient metastatic disease responds to immunotherapy; RAS and BRAF status decide anti-EGFR treatment.",
  },
  normal: {
    beginner: "The large bowel takes water out of waste and stores it until you go to the toilet. Its lining renews itself every few days.",
    student:
      "Colonic crypts contain stem cells that renew the epithelium every few days. Fluid stool enters the caecum and is progressively dehydrated; the rectum stores formed stool. The right colon is wider than the left.",
    advanced: "Rapid turnover under Wnt signalling makes the crypt a site where mutations accumulate; APC normally restrains beta-catenin.",
  },
  keyPoints: [
    "Right side: anaemia. Left side and rectum: bleeding, habit change, obstruction.",
    "FIT guides referral; at least 10 micrograms Hb per gram of faeces means a suspected cancer pathway referral.",
    "Rectal mass: consider suspected cancer pathway referral without FIT.",
    "Acute left-sided obstruction: stent or emergency surgery.",
    "Test RAS and BRAF V600E in metastatic disease suitable for systemic treatment.",
  ],
  mechanism: [
    {
      id: "mutation",
      kind: "trigger",
      label: "Mutations accumulate in colonic crypt cells",
      why: {
        beginner: "Cells in the bowel lining pick up faults in their genes over many years.",
        student: "Sequential mutations (often APC, then KRAS, then TP53) or mismatch repair failure. Inherited syndromes such as Lynch syndrome raise risk.",
      },
      claims: ["GI-CRC-010", "GI-CRC-004"],
    },
    {
      id: "polyp",
      kind: "process",
      label: "Adenomatous polyp",
      from: [{ id: "mutation", verb: "drives overgrowth into", type: "causes" }],
      why: "A benign adenoma forms; most never become cancer, but most cancers start as one.",
      claims: ["GI-CRC-010"],
    },
    {
      id: "carcinoma",
      kind: "process",
      label: "Invasive adenocarcinoma",
      from: [{ id: "polyp", verb: "becomes invasive as", type: "causes" }],
      predict: "If a tumour sits in the wide caecum with liquid stool, will it block early or bleed quietly?",
      why: "Cancer breaches the muscularis mucosae and can spread to lymph nodes and the liver.",
      claims: ["GI-CRC-010"],
    },
    {
      id: "occult",
      kind: "process",
      label: "Slow hidden bleeding",
      from: [{ id: "carcinoma", verb: "oozes blood from its surface", type: "causes" }],
      why: "Fragile tumour vessels bleed. From the right colon the blood mixes in and is not seen.",
      claims: ["GI-CRC-010"],
    },
    {
      id: "ida",
      kind: "lab",
      label: "Iron-deficiency anaemia",
      from: [{ id: "occult", verb: "depletes iron stores", type: "causes" }],
      why: "Daily iron loss exceeds absorption. NG12 lists iron-deficiency anaemia as a reason for FIT.",
      claims: ["GI-CRC-001"],
    },
    {
      id: "pr-bleed",
      kind: "symptom",
      label: "Rectal bleeding",
      from: [{ id: "carcinoma", verb: "bleeds visibly when distal", type: "causes" }],
      why: "Left-sided and rectal tumours bleed close to the anus, so blood is seen.",
      claims: ["GI-CRC-001"],
    },
    {
      id: "habit",
      kind: "symptom",
      label: "Change in bowel habit",
      from: [{ id: "carcinoma", verb: "narrows the lumen", type: "causes" }],
      why: "In the narrower left colon, formed stool struggles past the tumour: looser or more frequent stools, or constipation.",
      claims: ["GI-CRC-001"],
    },
    {
      id: "obstruction",
      kind: "complication",
      label: "Large bowel obstruction",
      from: [{ id: "habit", verb: "progresses to", type: "worsens" }],
      why: "Colicky pain, distension, absolute constipation and later vomiting. NG151 offers stenting or emergency surgery for acute left-sided obstruction.",
      claims: ["GI-CRC-003"],
    },
    {
      id: "mets",
      kind: "complication",
      label: "Spread to nodes, liver and lungs",
      from: [{ id: "carcinoma", verb: "spreads via lymph and portal vein", type: "risk" }],
      why: "Portal venous drainage takes tumour cells to the liver first; the lower rectum also drains systemically.",
      claims: ["GI-CRC-010"],
    },
  ],
  mindMap: [
    { label: "Risks", items: ["Older age", "Lynch syndrome", "Familial adenomatous polyposis", "Inflammatory bowel disease", "Family history"] },
    { label: "Right side", items: ["Iron-deficiency anaemia", "Mass", "Weight loss"] },
    { label: "Left side and rectum", items: ["Rectal bleeding", "Change in bowel habit", "Tenesmus", "Obstruction"] },
    { label: "Tests", items: ["FIT", "Colonoscopy and biopsy", "CT chest, abdomen, pelvis", "MRI pelvis (rectal)", "RAS and BRAF"] },
    { label: "Treatment", items: ["Resection", "Preoperative radiotherapy (rectal)", "Adjuvant CAPOX", "Stent for obstruction", "Immunotherapy if MSI-high"] },
  ],
  presentation: {
    symptoms: [
      { text: "Change in bowel habit", node: "habit", presents: ["bowel-habit-change", "constipation-presentation", "diarrhoea"], claims: ["GI-CRC-001"] },
      { text: "Rectal bleeding", node: "pr-bleed", presents: ["bleeding-per-rectum"], claims: ["GI-CRC-001"] },
      { text: "Abdominal pain and weight loss", node: "carcinoma", presents: ["abdominal-pain", "weight-loss"], claims: ["GI-CRC-001"] },
      { text: "Tiredness and breathlessness from anaemia", node: "ida" },
      { text: "Distension, vomiting and no flatus (obstruction)", node: "obstruction", presents: ["abdominal-distension", "vomiting"] },
    ],
    signs: [
      { text: "Abdominal or rectal mass", node: "carcinoma", presents: ["abdominal-mass"], claims: ["GI-CRC-001"] },
      { text: "Pallor", node: "ida" },
      { text: "Enlarged, irregular liver", node: "mets", presents: ["organomegaly"] },
    ],
    labs: [
      { text: "Microcytic anaemia with low ferritin", node: "ida", claims: ["GI-CRC-001"] },
      { text: "FIT at least 10 micrograms Hb per gram of faeces", node: "occult", claims: ["GI-CRC-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Quantitative faecal immunochemical test (FIT)",
        shows: {
          beginner: "A stool test finds tiny amounts of blood you cannot see.",
          student: "NG12 1.3.1 to 1.3.2: offered for an abdominal mass, change in bowel habit, iron-deficiency anaemia and age-defined symptom groups. At least 10 micrograms Hb per gram: suspected cancer pathway referral. Offer it even after a previous negative screening FIT.",
        },
        node: "occult",
        claims: ["GI-CRC-001"],
      },
      { test: "Full blood count and ferritin", shows: "Iron-deficiency anaemia.", node: "ida" },
    ],
    confirmatory: [
      { test: "Colonoscopy with biopsy", shows: "Sees the tumour, takes tissue, finds synchronous polyps.", node: "carcinoma" },
    ],
    definitive: [
      { test: "CT chest, abdomen and pelvis", shows: "Stages spread to nodes, liver and lungs.", node: "mets" },
      { test: "MRI pelvis for rectal cancer", shows: "Local stage (cT, cN) that decides preoperative radiotherapy.", node: "carcinoma", claims: ["GI-CRC-002"] },
      { test: "RAS and BRAF V600E testing in metastatic disease", shows: "Guides anti-EGFR and BRAF-targeted therapy.", node: "mets", claims: ["GI-CRC-004"] },
    ],
  },
  management: {
    immediate: [
      { action: "FIT at least 10 micrograms Hb per gram: suspected cancer pathway referral; low FIT with strong concern: do not delay referral", claims: ["GI-CRC-001"] },
      { action: "Acute left-sided obstruction: stenting or emergency surgery if curative treatment suitable; consider stenting if palliative", claims: ["GI-CRC-003"] },
    ],
    firstLine: [
      { action: "Colon cancer: laparoscopic or open resection; consider preoperative systemic therapy for cT4", claims: ["GI-CRC-002"] },
      { action: "Early rectal cancer (cT1-T2, cN0, M0): shared choice of transanal excision, ESD or total mesorectal excision", claims: ["GI-CRC-002"] },
      { action: "Rectal cancer cT3-T4 or node positive: preoperative radiotherapy or chemoradiotherapy, then surgery", claims: ["GI-CRC-002"] },
    ],
    definitive: [
      { action: "Stage 3 colon or rectal cancer: adjuvant CAPOX for 3 months, or FOLFOX or single-agent fluoropyrimidine", claims: ["GI-CRC-002"] },
      { action: "Metastatic: test RAS and BRAF; targeted treatment or immunotherapy (MSI-high) per NICE appraisals", claims: ["GI-CRC-004"] },
    ],
    escalation: [
      { action: "Locally advanced or recurrent rectal cancer: consider referral to a specialist centre for exenterative surgery", claims: ["GI-CRC-002"] },
      { action: "Lynch syndrome: consider daily aspirin for more than 2 years to reduce risk", claims: ["GI-CRC-004"] },
    ],
  },
  reasoning: [
    { answer: "The colon renews its lining from crypt stem cells and dehydrates stool from right to left." },
    { answer: "Mutations turn an adenoma into invasive adenocarcinoma." },
    { answer: "Right tumours bleed silently into liquid stool (anaemia); left tumours narrow a small lumen with formed stool (habit change, obstruction, visible blood)." },
    { answer: "Iron-deficiency anaemia in an older adult, rectal bleeding, change in bowel habit, mass." },
    { answer: "Diverticular disease, inflammatory bowel disease, haemorrhoids, angiodysplasia, upper GI blood loss." },
    { answer: "Iron-deficiency anaemia without an obvious cause needs a FIT and referral if positive." },
    { answer: "Colonoscopy and staging, MDT, resection with chemotherapy and, for rectal cancer, radiotherapy." },
    { answer: "Do not blame haemorrhoids without examining; a negative FIT does not override strong clinical concern." },
  ],
  twist: {
    change: "Same woman, but she now has colicky lower abdominal pain, a swollen abdomen and has not passed stool or wind for 2 days.",
    consequence: "Large bowel obstruction from a left-sided tumour. Resuscitate, image urgently and decide with surgeons between stenting and emergency surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why caecal cancer often presents with anaemia rather than a change in bowel habit.",
      prompt: "Compare the caecum with the sigmoid colon.",
      keyPoints: ["The caecum is wide", "Stool there is liquid", "Obstruction comes late", "Slow bleeding mixes in and is unseen, so iron is lost quietly"],
      model: "The caecum is wide and its content is liquid, so a tumour can grow large without blocking flow. It bleeds slowly; the blood mixes with stool and is altered, so it is not seen, but iron is lost and anaemia develops.",
      rule: "Right side bleeds quietly, left side blocks.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man has had looser, more frequent stools for 8 weeks. His FIT result is 64 micrograms Hb per gram of faeces.",
      prompt: "What do you do next and why?",
      keyPoints: ["Change in bowel habit is a FIT indication", "Result at least 10 micrograms per gram", "Suspected cancer pathway referral", "Colonoscopy to find the source"],
      model: "Refer using a suspected cancer pathway for colorectal cancer: his FIT is above the threshold of 10 micrograms Hb per gram. Colonoscopy will look for the source.",
      answerLabel: "Suspected cancer pathway referral",
      rule: "FIT 10 or more: refer.",
    },
    q3: {
      kind: "investigation",
      stem: "A 66-year-old has iron-deficiency anaemia. A FIT done through bowel screening 18 months ago was negative.",
      lead: "What should happen now?",
      options: [
        { text: "Offer FIT again to guide referral", why: "Correct. NG12 1.3.1: offer FIT even after a previous negative screening FIT." },
        { text: "No tests: the screening FIT was negative", why: "A past screening result does not cover new symptoms.", errorType: "reading" },
        { text: "Iron tablets and review in a year", why: "Unexplained iron deficiency needs investigation.", errorType: "application" },
        { text: "CA 19-9", why: "Not a test for colorectal cancer referral.", errorType: "knowledge" },
        { text: "Abdominal X-ray", why: "Does not detect bowel cancer.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "FIT should be offered even if the person had a negative screening FIT.",
      rule: "New symptoms, new FIT.",
    },
    q4: {
      kind: "management",
      stem: "A man has rectal cancer staged cT3, cN1, M0.",
      lead: "What does NICE recommend before surgery?",
      options: [
        { text: "Preoperative radiotherapy or chemoradiotherapy", why: "Correct. NG151 1.3.5." },
        { text: "Surgery without any preoperative treatment", why: "cT3 or node-positive disease gets preoperative treatment.", errorType: "threshold" },
        { text: "Endoscopic submucosal dissection", why: "For early cT1-T2 cN0 disease only.", errorType: "threshold" },
        { text: "Palliative care only", why: "No metastases; curative treatment is possible.", errorType: "application" },
        { text: "Colonic stent", why: "For obstruction, not standard staging-based treatment.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Offer preoperative radiotherapy or chemoradiotherapy for cT1-T2 cN1-N2 or cT3-T4 any cN, M0.",
      rule: "Locally advanced rectal: treat before cutting.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 45-year-old has metastatic colorectal cancer. Testing shows mismatch repair deficiency (MSI-high).",
      lead: "Which treatment class is particularly relevant?",
      options: [
        { text: "Immune checkpoint inhibitors (for example pembrolizumab)", why: "Correct. NICE appraisals recommend them for MSI-high or MMR-deficient metastatic disease." },
        { text: "Anti-EGFR antibody regardless of RAS status", why: "Anti-EGFR treatment needs RAS wild-type disease.", errorType: "knowledge" },
        { text: "Radiotherapy to the liver alone", why: "Not the systemic answer.", errorType: "application" },
        { text: "Hormone therapy", why: "Colorectal cancer is not hormone driven.", errorType: "mechanism" },
        { text: "No treatment: MSI-high has no options", why: "MSI-high tumours often respond well to immunotherapy.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Many mutations in MSI-high tumours make them visible to the immune system, which checkpoint inhibitors unleash (mechanism point, textbook check pending).",
      rule: "Biomarkers choose the drug.",
    },
  },
  levels: {
    "Mutations accumulate in colonic crypt cells": { beginner: "Gene faults build up in bowel lining cells" },
    "Adenomatous polyp": { beginner: "A small growth (polyp)" },
    "Invasive adenocarcinoma": { beginner: "The polyp becomes cancer" },
    "Slow hidden bleeding": { beginner: "Hidden bleeding" },
    "Iron-deficiency anaemia": { beginner: "Low iron in the blood" },
    "Rectal bleeding": { beginner: "Blood from the bottom" },
    "Change in bowel habit": { beginner: "Going to the toilet differently" },
    "Large bowel obstruction": { beginner: "Blocked bowel" },
    "Spread to nodes, liver and lungs": { beginner: "Spread to other organs" },
  },
  enquiry: {
    opening: "Colorectal cancer is rising in younger adults in several countries. Nobody is sure why.",
    questions: [
      {
        question: "Why is early-onset colorectal cancer becoming more common?",
        status: "unknown",
        answer: {
          beginner: "Scientists are still working this out. Diet, weight, gut bacteria and antibiotics are being studied.",
          student: "Candidates include obesity, diet, physical inactivity, antibiotic exposure and changes in the gut microbiome; none is proven as the main cause.",
          advanced: "Birth-cohort effects suggest an exposure early in life. Specific bacterial genotoxins (for example colibactin mutational signatures) are under study.",
        },
        discriminate: "Would a cause acting in childhood show a stronger effect in people born later, whatever their age at diagnosis?",
        limits: "Exposures are measured years after the fact and are closely linked to each other.",
      },
    ],
  },
  sources: [S.ng12, S.ng151, S.textbook],
  claims: [
    { id: "GI-CRC-001", text: "Offer quantitative FIT for abdominal mass, change in bowel habit, iron-deficiency anaemia and age-defined symptom groups, even after a negative screening FIT; refer at FIT of at least 10 micrograms Hb per gram of faeces; do not delay referral with strong concern; consider referral for a rectal mass.", source: "nice-ng12", locator: "Recommendations 1.3.1 to 1.3.3 and 1.3.5", review: "unreviewed" },
    { id: "GI-CRC-002", text: "Early rectal cancer: TAE, ESD or TME by shared decision; no preoperative radiotherapy outside trials; preoperative radiotherapy or chemoradiotherapy for cT1-T2 cN1-N2 or cT3-T4 M0; consider preoperative systemic therapy for cT4 colon cancer; adjuvant CAPOX 3 months for stage 3; specialist centre for exenterative surgery.", source: "nice-ng151", locator: "Recommendations 1.3.3 to 1.3.6, 1.3.12, 1.3.15, 1.3.16, 1.3.18", review: "unreviewed" },
    { id: "GI-CRC-003", text: "Acute left-sided large bowel obstruction: consider stenting if palliative; offer stenting or emergency surgery if curative treatment suitable.", source: "nice-ng151", locator: "Recommendations 1.3.1 and 1.3.2", review: "unreviewed" },
    { id: "GI-CRC-004", text: "Test RAS and BRAF V600E in metastatic disease suitable for systemic treatment; immunotherapy options for MSI-high or MMR-deficient disease; consider daily aspirin for more than 2 years in Lynch syndrome.", source: "nice-ng151", locator: "Recommendations 1.1.1, 1.4.1, 1.5.1, 1.5.2", review: "unreviewed" },
    { id: "GI-CRC-010", text: "Mechanism: adenoma-carcinoma sequence (APC, KRAS, TP53), mismatch repair loss, right versus left presentation, portal spread to the liver.", source: "physiology-text", review: "unreviewed" },
  ],
};
