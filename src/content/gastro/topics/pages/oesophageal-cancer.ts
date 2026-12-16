import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Oesophageal cancer. Teaching draft, not clinically reviewed.
 * NICE NG12 and NG83 read on 2026-12-16.
 */
export const oesophagealCancer: TopicPage = {
  slug: "oesophageal-cancer",
  vignette: {
    text:
      "A 67-year-old man says bread and meat have started to stick halfway down his chest over the past 2 months. Now he can only manage soup and yoghurt. His trousers are loose. He has had heartburn for years and used to smoke.",
    question: "Why has the difficulty moved from solids to softer food, and what does he need now?",
    reveal:
      "Progressive dysphagia, solids first, with weight loss suggests a growing obstruction such as oesophageal cancer. Dysphagia at any age needs a suspected cancer pathway referral for upper GI endoscopy.",
  },
  summary: {
    beginner:
      "A cancer can grow in the wall of the food pipe. As it grows it narrows the pipe, so solid food sticks first, then softer food, and people lose weight.",
    student:
      "Oesophageal cancer is either adenocarcinoma (lower third, linked to reflux, Barrett oesophagus and obesity) or squamous cell carcinoma (upper and middle thirds, linked to smoking and alcohol). It usually presents late with progressive dysphagia and weight loss. Diagnosis is by endoscopy and biopsy, then staging with CT and, if radical treatment is possible, PET-CT.",
    advanced:
      "Because the oesophagus has no serosa and a rich submucosal lymphatic network, tumours spread early to nodes, which is part of why many present beyond cure. Management is planned by a specialist multidisciplinary team, combining surgery, chemotherapy, chemoradiotherapy and, increasingly, immunotherapy.",
  },
  normal: {
    beginner: "The food pipe is a muscular tube that squeezes food down to the stomach in waves.",
    student:
      "The oesophagus is lined by squamous epithelium and moves food by peristalsis. Its lumen can stretch considerably, so a tumour must narrow it a long way before solids stick.",
    advanced:
      "The oesophagus lacks a serosal layer, and its lymphatics run longitudinally in the submucosa, so nodal spread can be far from the primary tumour.",
  },
  keyPoints: [
    "Dysphagia at any age: suspected cancer pathway referral.",
    "Age 55 and over with weight loss and upper abdominal pain, reflux or dyspepsia: suspected cancer pathway referral.",
    "Adenocarcinoma: lower oesophagus, reflux and Barrett oesophagus. Squamous cell carcinoma: upper and middle, smoking and alcohol.",
    "Diagnose by endoscopy and biopsy; stage with CT, then PET-CT if radical treatment is possible.",
    "Immediate relief of dysphagia: self-expanding stent.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Chronic injury: reflux or smoking and alcohol",
      why: {
        beginner: "Years of acid reflux, or smoking and heavy drinking, keep damaging the lining.",
        student: "Chronic reflux drives Barrett metaplasia, the precursor of adenocarcinoma. Tobacco and alcohol injure squamous epithelium directly, the main risks for squamous cell carcinoma.",
      },
      claims: ["GI-OC-008"],
    },
    {
      id: "dysplasia",
      kind: "process",
      label: "Dysplasia accumulates mutations",
      from: [{ id: "risk", verb: "drives repeated repair", type: "causes" }],
      why: "Repeated injury and repair let cells accumulate genetic changes, passing through dysplasia before invasive cancer.",
      claims: ["GI-OC-008"],
    },
    {
      id: "tumour",
      kind: "process",
      label: "Tumour invades the wall and narrows the lumen",
      from: [{ id: "dysplasia", verb: "becomes invasive", type: "causes" }],
      predict: "The oesophagus stretches easily. What will someone notice first as the lumen slowly narrows: liquids or solids?",
      why: {
        beginner: "The cancer grows into the wall and makes the tube narrower.",
        student: "The tumour grows into and around the wall. Symptoms appear late, often once the lumen is narrowed substantially, because the oesophagus is distensible.",
      },
      claims: ["GI-OC-008"],
    },
    {
      id: "dysphagia",
      kind: "symptom",
      label: "Progressive dysphagia: solids, then liquids",
      from: [{ id: "tumour", verb: "blocks the bolus", type: "causes" }],
      why: {
        beginner: "Solid food sticks first. As the tube narrows further, even soft food and drinks stick.",
        student: "A fixed narrowing catches large boluses first, so solids stick before liquids, and it worsens steadily. This differs from a motility disorder such as achalasia, where liquids and solids are often affected from the start.",
      },
      claims: ["GI-OC-001"],
    },
    {
      id: "weight",
      kind: "symptom",
      label: "Weight loss",
      from: [
        { id: "dysphagia", verb: "reduces intake", type: "causes" },
        { id: "tumour", verb: "drives catabolism", type: "causes" },
      ],
      why: "Less food gets through, and cancer-related inflammation increases catabolism.",
      claims: ["GI-OC-001"],
    },
    {
      id: "bleed",
      kind: "sign",
      label: "Blood loss: anaemia or haematemesis",
      from: [{ id: "tumour", verb: "ulcerates and bleeds", type: "causes" }],
      why: "Friable tumour surface bleeds, usually slowly, causing iron deficiency anaemia.",
      claims: ["GI-OC-002"],
    },
    {
      id: "spread",
      kind: "complication",
      label: "Spread: lymph nodes, liver, lungs",
      from: [{ id: "tumour", verb: "spreads through lymphatics and blood", type: "causes" }],
      why: {
        beginner: "The cancer can spread to glands and other organs.",
        student: "Early lymphatic spread is common. Hoarseness suggests recurrent laryngeal nerve involvement; a supraclavicular node or liver metastases suggest advanced disease.",
      },
      claims: ["GI-OC-003"],
    },
    {
      id: "aspiration",
      kind: "complication",
      label: "Regurgitation and aspiration",
      from: [{ id: "dysphagia", verb: "holds food above the narrowing", type: "risk" }],
      why: "Food and saliva held above the obstruction can be regurgitated and aspirated, causing cough and chest infections.",
    },
  ],
  mindMap: [
    { label: "Types", items: ["Adenocarcinoma: lower third", "Squamous cell carcinoma: upper and middle"] },
    { label: "Risk factors", items: ["Reflux and Barrett oesophagus", "Obesity", "Smoking", "Alcohol", "Male sex and older age"] },
    { label: "Symptoms", items: ["Progressive dysphagia", "Weight loss", "Odynophagia", "Regurgitation", "Hoarseness"] },
    { label: "Tests", items: ["Upper GI endoscopy and biopsy", "Whole-body CT", "PET-CT if radical treatment possible", "Endoscopic ultrasound if it changes management"] },
    { label: "Management", items: ["Specialist multidisciplinary team", "Surgery with chemotherapy or chemoradiotherapy", "Definitive chemoradiotherapy", "Stent for dysphagia", "Dietetic support"] },
  ],
  presentation: {
    symptoms: [
      { text: "Progressive difficulty swallowing, solids first", node: "dysphagia", presents: ["swallowing-problems"], claims: ["GI-OC-001"] },
      { text: "Unintentional weight loss", node: "weight", presents: ["weight-loss"], claims: ["GI-OC-001"] },
      { text: "Reflux, dyspepsia or upper abdominal pain at 55 or over", node: "risk", presents: ["abdominal-pain"], claims: ["GI-OC-001"] },
      { text: "Vomiting blood", node: "bleed", presents: ["haematemesis"], claims: ["GI-OC-002"] },
      { text: "Regurgitation and cough", node: "aspiration", presents: ["vomiting"] },
    ],
    signs: [
      { text: "Cachexia", node: "weight" },
      { text: "Supraclavicular lymph node", node: "spread" },
      { text: "Hoarse voice", node: "spread" },
    ],
    labs: [{ text: "Iron deficiency anaemia or raised platelet count", node: "bleed", claims: ["GI-OC-002"] }],
  },
  investigations: {
    initial: [
      {
        test: "Suspected cancer pathway referral for upper GI endoscopy",
        shows: "For dysphagia, or age 55 and over with weight loss plus upper abdominal pain, reflux or dyspepsia.",
        node: "dysphagia",
        claims: ["GI-OC-001"],
      },
      { test: "Full blood count", shows: "Anaemia or raised platelets support referral or direct access endoscopy at 55 and over.", node: "bleed", claims: ["GI-OC-002"] },
    ],
    confirmatory: [
      {
        test: "Endoscopy with biopsy",
        shows: {
          beginner: "A camera looks at the narrowing and takes small samples.",
          student: "Confirms the diagnosis and the type, which decides treatment.",
        },
        node: "tumour",
      },
    ],
    definitive: [
      { test: "Whole-body CT", shows: "Stages spread to nodes, liver and lungs.", node: "spread" },
      {
        test: "PET-CT for tumours suitable for radical treatment (except T1a)",
        shows: "Finds distant spread that would change the plan.",
        claims: ["GI-OC-003"],
      },
      { test: "Endoscopic ultrasound or staging laparoscopy only if it guides management", shows: "Defines depth and nodes when this changes the plan.", claims: ["GI-OC-003"] },
    ],
  },
  management: {
    immediate: [
      { action: "Self-expanding stent for people who need immediate relief of dysphagia", claims: ["GI-OC-006"] },
      { action: "Nutritional assessment and specialist dietetic support", claims: ["GI-OC-007"] },
    ],
    firstLine: [
      { action: "Review in a specialist oesophago-gastric multidisciplinary meeting", claims: ["GI-OC-004"] },
      { action: "Access to an oesophago-gastric clinical nurse specialist and psychosocial support", claims: ["GI-OC-004"] },
    ],
    definitive: [
      {
        action: "Localised adenocarcinoma: chemotherapy before (or before and after) surgery, or chemoradiotherapy before surgery",
        claims: ["GI-OC-005"],
      },
      { action: "Resectable squamous cell carcinoma: radical chemoradiotherapy, or chemoradiotherapy before surgery", claims: ["GI-OC-005"] },
      { action: "Surgery in a specialist unit by specialist oesophago-gastric surgeons", claims: ["GI-OC-004"] },
    ],
    escalation: [
      { action: "Not suitable for surgery: chemoradiotherapy if within a radiotherapy field; otherwise systemic therapy, stent, palliative radiotherapy or best supportive care", claims: ["GI-OC-006"] },
      { action: "Palliative care, specialist dietitian and peer support", claims: ["GI-OC-004"] },
    ],
  },
  reasoning: [
    { answer: "A distensible muscular tube lined by squamous epithelium moves food by peristalsis." },
    { answer: "Chronic reflux or smoking and alcohol drive dysplasia and then invasive cancer, which narrows the lumen." },
    { answer: "Solids stick first, then liquids; intake falls and weight is lost; the tumour bleeds and spreads." },
    { answer: "Progressive dysphagia with weight loss, often with a history of reflux or smoking; a mass on endoscopy with malignant biopsy." },
    { answer: "Peptic stricture, achalasia, gastric cancer at the junction, eosinophilic oesophagitis, external compression." },
    { answer: "Rapid progression, weight loss and age point to cancer; dysphagia to liquids from the start points to a motility disorder." },
    { answer: "Suspected cancer pathway referral for endoscopy and biopsy, then staging." },
    { answer: "Never put dysphagia down to reflux without endoscopy; feed the person while you investigate." },
  ],
  twist: {
    change: "Same story, but a 38-year-old with difficulty swallowing both liquids and solids from the start, and regurgitation of undigested food.",
    consequence: "Difficulty with liquids from the start suggests a motility disorder such as achalasia. He still needs urgent endoscopy, because dysphagia at any age needs a suspected cancer pathway referral.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with oesophageal cancer can swallow soup after they can no longer swallow bread.",
      prompt: "Link the size of the bolus to the size of the lumen.",
      keyPoints: ["The tumour narrows the lumen", "The oesophagus is distensible, so narrowing must be significant before symptoms", "A large solid bolus cannot pass the narrowing", "Liquids still pass a smaller opening", "As narrowing progresses, liquids stick too"],
      model: "The tumour progressively narrows a distensible tube. A large, firm bolus of bread is caught first, while soup can still pass the smaller opening. As the tumour grows, even liquids are held up.",
      rule: "Mechanical narrowing: solids first. Motility failure: both from the start.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man who has smoked and drunk heavily for 50 years has 6 weeks of food sticking at the level of his upper chest and a hoarse voice.",
      prompt: "Which type of oesophageal cancer is most likely, and what does the hoarse voice suggest?",
      keyPoints: ["Squamous cell carcinoma", "Upper or middle third", "Smoking and alcohol", "Recurrent laryngeal nerve involvement suggests local spread"],
      model: "Squamous cell carcinoma of the upper or middle oesophagus, linked to smoking and alcohol. Hoarseness suggests local spread involving the recurrent laryngeal nerve.",
      answerLabel: "Oesophageal squamous cell carcinoma",
      rule: "Smoking and alcohol, upper oesophagus: squamous. Reflux and Barrett, lower oesophagus: adeno.",
    },
    q3: {
      kind: "investigation",
      stem: "A 58-year-old woman has lost 5 kg in 3 months and has new dyspepsia. She has no dysphagia.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Suspected cancer pathway referral for oesophageal and stomach cancer", why: "Correct. Age 55 and over, weight loss and dyspepsia." },
        { text: "Full-dose PPI for 4 weeks", why: "She meets referral criteria; a PPI trial delays diagnosis.", errorType: "threshold" },
        { text: "H pylori test and treat", why: "Appropriate only without alarm features.", errorType: "discrimination" },
        { text: "Routine endoscopy", why: "She needs the suspected cancer pathway, not routine.", errorType: "threshold" },
        { text: "Reassure because she has no dysphagia", why: "Dysphagia is one route to referral, not the only one.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "NG12 1.2.1: refer if aged 55 and over with weight loss and upper abdominal pain, reflux or dyspepsia.",
      rule: "55 plus weight loss plus upper GI symptoms: refer.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 75-year-old man with metastatic oesophageal adenocarcinoma can no longer swallow his saliva.",
      lead: "What gives the most immediate relief?",
      options: [
        { text: "Self-expanding stent", why: "Correct. NICE recommends stents for immediate relief of dysphagia." },
        { text: "External beam radiotherapy", why: "Relief takes weeks; a stent is offered when relief is needed now.", errorType: "sequencing" },
        { text: "Oesophagectomy", why: "Not appropriate in metastatic disease.", errorType: "application" },
        { text: "High-dose PPI", why: "Treats acid, not a malignant obstruction.", errorType: "mechanism" },
        { text: "Repeat endoscopic dilatation weekly", why: "Not the recommended palliative option.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "NG83 1.5.20: offer self-expanding stents for immediate relief of dysphagia.",
      rule: "Needs to swallow today: stent.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 64-year-old man with 15 years of heartburn and known Barrett oesophagus develops dysphagia to solids.",
      lead: "Which is the most likely diagnosis to exclude first?",
      options: [
        { text: "Oesophageal adenocarcinoma", why: "Correct. Barrett oesophagus is its precursor." },
        { text: "Squamous cell carcinoma", why: "Linked to smoking and alcohol and the upper oesophagus, not Barrett.", errorType: "discrimination" },
        { text: "Achalasia", why: "Usually affects liquids and solids from the start; not linked to Barrett.", errorType: "discrimination" },
        { text: "Eosinophilic oesophagitis", why: "Possible, but cancer must be excluded first.", errorType: "sequencing" },
        { text: "Functional dysphagia", why: "A diagnosis of exclusion.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Barrett oesophagus can progress through dysplasia to adenocarcinoma; new dysphagia must be investigated urgently.",
      rule: "Barrett plus dysphagia: adenocarcinoma until proven otherwise.",
      safetyCritical: true,
    },
  },
  levels: {
    "Chronic injury: reflux or smoking and alcohol": { beginner: "Years of acid reflux, or smoking and drinking" },
    "Dysplasia accumulates mutations": { beginner: "Cells slowly become abnormal" },
    "Tumour invades the wall and narrows the lumen": { beginner: "A cancer grows and narrows the food pipe" },
    "Progressive dysphagia: solids, then liquids": { beginner: "Food sticks, first solids, then drinks" },
    "Weight loss": { beginner: "Losing weight without trying" },
    "Blood loss: anaemia or haematemesis": { beginner: "Slow bleeding, causing low iron" },
    "Spread: lymph nodes, liver, lungs": { beginner: "The cancer spreads" },
    "Regurgitation and aspiration": { beginner: "Food comes back up and can go into the lungs" },
    "Chronic reflux drives Barrett metaplasia, the precursor of adenocarcinoma. Tobacco and alcohol injure squamous epithelium directly, the main risks for squamous cell carcinoma.": {
      advanced: "In the UK adenocarcinoma has become the commoner type, in parallel with obesity and reflux. Worldwide, squamous cell carcinoma predominates, with dietary and environmental factors in high-incidence regions.",
    },
    "The tumour grows into and around the wall. Symptoms appear late, often once the lumen is narrowed substantially, because the oesophagus is distensible.": {
      advanced: "T staging depends on depth: mucosa (T1a), submucosa (T1b), muscularis propria (T2), adventitia (T3), adjacent structures (T4). Submucosal invasion already carries a meaningful risk of nodal spread, which is why T1N0 tumours are staged by endoscopic mucosal resection.",
    },
    "A fixed narrowing catches large boluses first, so solids stick before liquids, and it worsens steadily. This differs from a motility disorder such as achalasia, where liquids and solids are often affected from the start.": {
      advanced: "The level a patient points to correlates poorly with the level of obstruction, especially for distal lesions, which can be felt in the neck. Do not use the felt level to rule a cause in or out.",
    },
  },
  enquiry: {
    opening: "The pattern of this cancer in the UK has changed within a lifetime, which makes it a good case for asking why.",
    questions: [
      {
        question: "Why has adenocarcinoma overtaken squamous cell carcinoma in the UK?",
        status: "emerging",
        answer: {
          beginner: "Probably because more people carry extra weight and have reflux, while fewer people smoke.",
          student: "Rising obesity and reflux, and falling smoking, are the main explanations offered. H pylori decline may also play a part by increasing acid output.",
          advanced: "The H pylori hypothesis is that loss of corpus gastritis raised acid secretion, adding to reflux. The relative weight of each factor is not settled.",
        },
        discriminate: "Compare trends across countries with different obesity, smoking and H pylori histories.",
        limits: "Ecological comparisons cannot prove cause in individuals.",
      },
      {
        question: "Can we find these cancers earlier without endoscoping everyone with heartburn?",
        status: "emerging",
        answer: {
          beginner: "Researchers are testing simpler ways to sample the food pipe lining, such as a swallowed sponge on a string.",
          student: "Non-endoscopic cell-collection devices are being studied to detect Barrett oesophagus in people with reflux.",
          advanced: "Their place in UK practice is still being evaluated; any screening programme must weigh detection against the harms of surveillance in people at low risk.",
        },
        claims: ["GI-OC-008"],
      },
    ],
  },
  sources: [S.ng12, S.ng83, S.textbook],
  claims: [
    { id: "GI-OC-001", text: "Suspected cancer pathway referral for oesophageal cancer if dysphagia, or aged 55 and over with weight loss and upper abdominal pain, reflux or dyspepsia.", source: "nice-ng12", locator: "Recommendation 1.2.1", review: "unreviewed" },
    { id: "GI-OC-002", text: "Consider non-urgent direct access endoscopy for haematemesis, and at 55 or over for treatment-resistant dyspepsia, upper abdominal pain with low haemoglobin, or raised platelets with listed symptoms.", source: "nice-ng12", locator: "Recommendations 1.2.2 and 1.2.3", review: "unreviewed" },
    { id: "GI-OC-003", text: "Offer PET-CT for oesophageal and junctional tumours suitable for radical treatment (except T1a); endoscopic ultrasound or staging laparoscopy only if it guides management.", source: "nice-ng83", locator: "Recommendations 1.3.1 to 1.3.4", review: "unreviewed" },
    { id: "GI-OC-004", text: "Clinical nurse specialist access, psychosocial support, specialist MDT review, curative resections in specialist units; palliative support from dietitian, palliative care and peer support.", source: "nice-ng83", locator: "Recommendations 1.1.1, 1.1.2, 1.1.5, 1.2.1 to 1.2.3", review: "unreviewed" },
    { id: "GI-OC-005", text: "Localised adenocarcinoma for resection: chemotherapy before or before and after surgery, or chemoradiotherapy before surgery; resectable SCC: radical chemoradiotherapy or chemoradiotherapy before surgery.", source: "nice-ng83", locator: "Recommendations 1.4.3 and 1.4.5", review: "unreviewed" },
    { id: "GI-OC-006", text: "Self-expanding stents for immediate relief of dysphagia; chemoradiotherapy for non-metastatic disease not suitable for surgery within a radiotherapy field; otherwise systemic therapy, local treatment or best supportive care.", source: "nice-ng83", locator: "Recommendations 1.5.1, 1.5.2 and 1.5.20", review: "unreviewed" },
    { id: "GI-OC-007", text: "Nutritional assessment and tailored specialist dietetic support before, during and after radical treatment.", source: "nice-ng83", locator: "Recommendation 1.6.1", review: "unreviewed" },
    { id: "GI-OC-008", text: "Mechanism and epidemiology: reflux and Barrett for adenocarcinoma, smoking and alcohol for SCC, dysplasia sequence, distensibility, solids-before-liquids pattern, early lymphatic spread, non-endoscopic detection research.", source: "physiology-text", review: "unreviewed" },
  ],
};
