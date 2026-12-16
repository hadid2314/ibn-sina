import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Gastro-oesophageal reflux disease, including Barrett oesophagus. Teaching draft, not clinically reviewed.
 * NICE CG184 and NG12 read on 2026-12-16.
 */
export const gord: TopicPage = {
  slug: "gord",
  vignette: {
    text:
      "A 46-year-old man has had burning behind his breastbone after large evening meals for a year, worse when he lies down or bends. He sometimes wakes with a sour taste. Antacids from the pharmacy help for an hour. He has no difficulty swallowing and no weight loss. BMI 31.",
    question: "What is happening at the lower end of his oesophagus, and what would you offer first?",
    reveal:
      "Gastro-oesophageal reflux disease. Offer lifestyle advice and a full-dose proton pump inhibitor for 4 or 8 weeks. He has no alarm features, so he does not need a suspected cancer referral.",
  },
  summary: {
    beginner:
      "Normally a muscle ring at the bottom of the food pipe stops stomach acid coming back up. In reflux disease the acid comes back up often enough to cause heartburn or damage the lining.",
    student:
      "GORD is reflux of gastric contents into the oesophagus that causes troublesome symptoms or oesophagitis. The main mechanism is transient relaxation of the lower oesophageal sphincter, helped by hiatus hernia, obesity and large meals. Long-standing reflux can lead to Barrett oesophagus, a metaplastic change that raises the risk of adenocarcinoma.",
    advanced:
      "Symptoms correlate poorly with the degree of mucosal injury: many with heartburn have a normal endoscopy (endoscopy-negative reflux disease), and some with severe oesophagitis have few symptoms. NICE uses GORD to mean either endoscopic oesophagitis or endoscopy-negative reflux disease.",
  },
  normal: {
    beginner:
      "Food goes down the food pipe into the stomach. A tight band of muscle at the bottom stays closed between swallows so acid stays in the stomach.",
    student:
      "The anti-reflux barrier is the lower oesophageal sphincter plus the crural diaphragm that wraps around it, with the gastro-oesophageal junction sitting in the abdomen. Peristalsis clears refluxed material, and swallowed saliva neutralises the acid that remains.",
    advanced:
      "Barrier pressure is the sum of intrinsic sphincter tone and crural compression, and it rises with inspiration. Transient sphincter relaxations are a normal vagally mediated reflex triggered by gastric distension, and they allow belching.",
  },
  keyPoints: [
    "Offer a full-dose PPI for 4 or 8 weeks in GORD, then the lowest dose that controls symptoms.",
    "Dysphagia at any age, or age 55 and over with weight loss and reflux, dyspepsia or upper abdominal pain, needs a suspected cancer pathway referral.",
    "Uninvestigated reflux-like symptoms are managed as uninvestigated dyspepsia.",
    "Barrett oesophagus is replacement of squamous lining by columnar epithelium; it raises the risk of adenocarcinoma.",
    "Severe oesophagitis: full-dose PPI for 8 weeks to heal, then long-term maintenance.",
  ],
  mechanism: [
    {
      id: "pressure",
      kind: "trigger",
      label: "Large meal, obesity or hiatus hernia",
      why: {
        beginner: "A full stomach or extra weight around the middle pushes upward on the stomach.",
        student: "A large meal distends the stomach. Central obesity raises intra-abdominal pressure. A hiatus hernia separates the sphincter from the crural diaphragm.",
      },
      claims: ["GI-GORD-010"],
    },
    {
      id: "tlesr",
      kind: "process",
      label: "Transient relaxations of the lower oesophageal sphincter",
      from: [{ id: "pressure", verb: "triggers more", type: "causes" }],
      why: {
        beginner: "The muscle ring at the bottom relaxes more often than it should.",
        student: "Gastric distension triggers transient sphincter relaxations not linked to swallowing. These are the main route by which acid refluxes in most people with GORD.",
      },
      claims: ["GI-GORD-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Weaker barrier and slower acid clearance",
      from: [{ id: "pressure", verb: "displaces the junction", type: "causes" }],
      why: "With a hiatus hernia the crural diaphragm no longer squeezes the sphincter, and acid pools in the hernia sac and refluxes again. Weak peristalsis clears refluxed acid more slowly.",
      claims: ["GI-GORD-010"],
    },
    {
      id: "acid",
      kind: "process",
      label: "Acid and pepsin reach the oesophageal lining",
      from: [
        { id: "tlesr", verb: "lets acid up", type: "causes" },
        { id: "barrier", verb: "keeps acid there longer", type: "worsens" },
      ],
      predict: "Squamous lining is built for friction, not acid. What will acid contact do to it over minutes, and over years?",
      why: {
        beginner: "Stomach acid touches the lining of the food pipe, which is not built to resist it.",
        student: "Acid and pepsin injure the squamous epithelium. How much damage occurs depends on how often reflux happens and how long acid stays.",
      },
      claims: ["GI-GORD-010"],
    },
    {
      id: "heartburn",
      kind: "symptom",
      label: "Heartburn and acid regurgitation",
      from: [{ id: "acid", verb: "stimulates nerve endings", type: "causes" }],
      why: {
        beginner: "Acid on the lining causes a burning feeling behind the breastbone and a sour taste.",
        student: "Acid stimulates chemosensitive nerve endings between epithelial cells, felt as retrosternal burning. Regurgitation brings a sour or bitter taste. Both are worse lying flat or bending, when gravity no longer helps.",
      },
      claims: ["GI-GORD-001"],
    },
    {
      id: "oesophagitis",
      kind: "process",
      label: "Oesophagitis",
      from: [{ id: "acid", verb: "inflames and erodes", type: "causes" }],
      why: "Repeated injury causes inflammation and erosions visible at endoscopy. Many people with heartburn have no visible damage.",
      claims: ["GI-GORD-001"],
    },
    {
      id: "stricture",
      kind: "complication",
      label: "Peptic stricture: dysphagia",
      from: [{ id: "oesophagitis", verb: "heals with scarring", type: "risk" }],
      why: {
        beginner: "Healing can leave scar tissue that narrows the food pipe, so food sticks.",
        student: "Healing by fibrosis narrows the lumen. After dilatation of a stricture, NICE advises long-term full-dose PPI.",
      },
      claims: ["GI-GORD-004"],
    },
    {
      id: "barretts",
      kind: "complication",
      label: "Barrett oesophagus: columnar metaplasia",
      from: [{ id: "oesophagitis", verb: "repairs with a different lining", type: "risk" }],
      why: {
        beginner: "After years of acid, the lining can change into a tougher, stomach-like type.",
        student: "Chronic injury can be repaired with columnar epithelium in place of squamous epithelium. It resists acid better but can develop dysplasia.",
      },
      claims: ["GI-GORD-006", "GI-GORD-010"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Dysplasia and oesophageal adenocarcinoma",
      from: [{ id: "barretts", verb: "can progress to", type: "risk" }],
      uncertain: true,
      why: "A minority of people with Barrett oesophagus progress through dysplasia to adenocarcinoma. Risk factors NICE names for progression include male sex, older age and a longer Barrett segment.",
      claims: ["GI-GORD-007"],
    },
  ],
  mindMap: [
    { label: "Risk factors", items: ["Obesity", "Hiatus hernia", "Large or late meals", "Smoking and alcohol", "Pregnancy"] },
    { label: "Mechanism", items: ["Transient sphincter relaxations", "Lost crural support", "Slow acid clearance", "Acid and pepsin injury"] },
    { label: "Symptoms", items: ["Heartburn", "Acid regurgitation", "Worse lying flat or bending", "Night cough or hoarseness"] },
    { label: "Red flags", items: ["Dysphagia", "Weight loss at 55 and over", "Haematemesis", "Anaemia with upper abdominal pain"] },
    { label: "Management", items: ["Lifestyle advice", "Full-dose PPI for 4 or 8 weeks", "Lowest effective dose", "H2 receptor antagonist if poor response", "Laparoscopic fundoplication"] },
    { label: "Complications", items: ["Oesophagitis", "Peptic stricture", "Barrett oesophagus", "Adenocarcinoma"] },
    { label: "Mimics", items: ["Cardiac chest pain", "Biliary pain", "Peptic ulcer", "Oesophageal cancer", "Functional dyspepsia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Heartburn: retrosternal burning after meals or lying down", node: "heartburn", claims: ["GI-GORD-001"] },
      { text: "Acid regurgitation or sour taste", node: "heartburn", claims: ["GI-GORD-001"] },
      { text: "Food sticking: dysphagia", node: "stricture", presents: ["swallowing-problems"], detail: "Dysphagia is a red flag at any age and needs a suspected cancer pathway referral.", claims: ["GI-GORD-008"] },
      { text: "Night-time cough or hoarse voice", node: "acid" },
    ],
    signs: [
      { text: "Often no signs on examination", detail: "Examination is mainly to look for alarm features: weight loss, pallor, an epigastric mass." },
      { text: "Raised body mass index", node: "pressure" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Clinical diagnosis with a trial of PPI when there are no alarm features",
        shows: "Uninvestigated reflux-like symptoms are treated as uninvestigated dyspepsia, with lifestyle advice, a full-dose PPI for 4 weeks and H pylori test and treat.",
        claims: ["GI-GORD-002", "GI-GORD-003"],
      },
      { test: "Full blood count if there is weight loss, bleeding or upper abdominal pain", shows: "Low haemoglobin with upper abdominal pain at age 55 or over is a reason to consider endoscopy.", claims: ["GI-GORD-009"] },
    ],
    confirmatory: [
      {
        test: "Upper GI endoscopy",
        shows: {
          beginner: "A camera down the food pipe looks for damage, narrowing or a changed lining.",
          student: "Shows oesophagitis, strictures and Barrett oesophagus, and excludes cancer. Urgent if there are red flags. Not routinely offered to look for Barrett oesophagus, but considered in GORD depending on risk factors.",
        },
        node: "oesophagitis",
        claims: ["GI-GORD-006", "GI-GORD-008"],
      },
    ],
    definitive: [
      { test: "Biopsy of columnar-lined oesophagus", shows: "Histology confirms Barrett oesophagus and grades dysplasia.", node: "barretts", claims: ["GI-GORD-007"] },
      { test: "Oesophageal pH monitoring and manometry before surgery", shows: "Confirms acid reflux and excludes a motility disorder before fundoplication. Specialist test.", claims: ["GI-GORD-005", "GI-GORD-010"] },
    ],
  },
  management: {
    immediate: [
      { action: "Same-day specialist referral if dyspepsia comes with significant acute GI bleeding", claims: ["GI-GORD-009"] },
      { action: "Suspected cancer pathway referral for dysphagia, or age 55 and over with weight loss and reflux, dyspepsia or upper abdominal pain", claims: ["GI-GORD-008"] },
      { action: "Review medicines that can cause dyspepsia, such as calcium channel blockers, nitrates, bisphosphonates, corticosteroids and NSAIDs", claims: ["GI-GORD-009"] },
    ],
    firstLine: [
      { action: "Lifestyle advice: healthy eating, weight loss, stopping smoking; avoid personal triggers; raise the head of the bed; main meal well before bed", claims: ["GI-GORD-001"] },
      { action: "Full-dose PPI for 4 or 8 weeks", claims: ["GI-GORD-003"] },
      { action: "If symptoms recur: PPI at the lowest dose that controls symptoms, with as-needed use", claims: ["GI-GORD-003"] },
      { action: "H2 receptor antagonist if the response to a PPI is inadequate", claims: ["GI-GORD-003"] },
    ],
    definitive: [
      { action: "Severe oesophagitis: full-dose PPI for 8 weeks to heal, then long-term full-dose maintenance", claims: ["GI-GORD-004"] },
      { action: "Consider laparoscopic fundoplication for confirmed acid reflux when the person does not want, or cannot tolerate, long-term acid suppression", claims: ["GI-GORD-005"] },
      { action: "Annual review for long-term treatment, with stepping down where possible", claims: ["GI-GORD-002"] },
    ],
    escalation: [
      { action: "Refer to a specialist service if symptoms are unexplained or do not respond, or if surgery is being considered", claims: ["GI-GORD-005"] },
      { action: "Barrett oesophagus: consider endoscopic surveillance, weighing dysplasia, preference and risk factors", claims: ["GI-GORD-007"] },
    ],
  },
  reasoning: [
    { answer: "The lower oesophageal sphincter and crural diaphragm keep acid in the stomach; peristalsis and saliva clear what refluxes." },
    { answer: "Transient sphincter relaxations increase and the barrier weakens, so acid reaches the oesophagus too often or for too long." },
    { answer: "Acid stimulates nerve endings (heartburn), inflames the lining (oesophagitis) and can scar (stricture) or change it (Barrett oesophagus)." },
    { answer: "Heartburn and regurgitation, worse lying flat, relieved by antacids, with no alarm features." },
    { answer: "Cardiac chest pain, biliary pain, peptic ulcer disease, functional dyspepsia and oesophageal cancer." },
    { answer: "Dysphagia, weight loss, bleeding or anaemia shift the picture toward a structural cause such as cancer or stricture." },
    { answer: "Lifestyle advice and a full-dose PPI for 4 or 8 weeks, then the lowest effective dose." },
    { answer: "Do not miss red flags, think about cardiac pain, and do not leave people on high-dose PPI indefinitely without review." },
  ],
  twist: {
    change: "Same man, but he is 58 and has lost 6 kg without trying.",
    consequence: "Age 55 and over with weight loss and reflux meets NICE's criteria for a suspected cancer pathway referral for oesophageal and stomach cancer.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why heartburn is worse after a large meal and when lying down.",
      prompt: "Link stomach filling, the sphincter and gravity.",
      keyPoints: [
        "A large meal distends the stomach",
        "Distension triggers transient relaxations of the lower oesophageal sphincter",
        "Acid refluxes during these relaxations",
        "Lying flat removes gravity's help in clearing acid",
        "Longer acid contact stimulates nerve endings and causes burning",
      ],
      model:
        "Gastric distension after a large meal triggers more transient relaxations of the lower oesophageal sphincter, and acid refluxes during them. Lying flat removes the help of gravity, so refluxed acid stays in contact with the lining longer and stimulates acid-sensitive nerve endings, felt as heartburn.",
      rule: "Reflux depends on how often the barrier opens and how long acid stays.",
    },
    q2: {
      kind: "recognition",
      stem: "A 61-year-old man with 20 years of heartburn has an endoscopy. Salmon-pink mucosa extends 4 cm above the gastro-oesophageal junction. Biopsy shows columnar epithelium.",
      prompt: "What is the finding, and why does it matter?",
      keyPoints: ["Barrett oesophagus", "Columnar metaplasia replacing squamous epithelium", "Raised risk of adenocarcinoma", "Surveillance to be considered"],
      model: "Barrett oesophagus: chronic reflux has led to columnar metaplasia. It raises the risk of oesophageal adenocarcinoma, so surveillance is considered, taking into account dysplasia, his preference and his risk factors.",
      answerLabel: "Barrett oesophagus",
      rule: "Long-standing reflux plus columnar lining in the oesophagus: Barrett oesophagus.",
    },
    q3: {
      kind: "investigation",
      stem: "A 50-year-old woman has had heartburn for 3 months. She now has food sticking behind the sternum. She has not lost weight.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Suspected cancer pathway referral for upper GI endoscopy", why: "Correct. Dysphagia at any age meets NICE's criteria." },
        { text: "Full-dose PPI for 8 weeks and review", why: "Dysphagia is a red flag; a PPI trial delays diagnosis.", errorType: "threshold" },
        { text: "H pylori stool antigen test", why: "Test and treat is for dyspepsia without alarm features.", errorType: "discrimination" },
        { text: "Barium swallow in 6 weeks", why: "Not the recommended route, and the delay is unsafe.", errorType: "knowledge" },
        { text: "Reassure: she is under 55", why: "The age threshold applies to weight loss with reflux, not to dysphagia.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "NICE NG12 recommends a suspected cancer pathway referral for oesophageal and stomach cancer in anyone with dysphagia.",
      rule: "Dysphagia is never just reflux until proven otherwise.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 40-year-old man has endoscopy-confirmed reflux with no oesophagitis. Symptoms settled on a full-dose PPI for 8 weeks but returned a month after stopping.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "PPI at the lowest dose that controls symptoms, with as-needed use", why: "Correct. This is NICE's advice for recurrence." },
        { text: "Long-term high-dose PPI", why: "High dose is for severe oesophagitis that fails to heal.", errorType: "threshold" },
        { text: "Laparoscopic fundoplication now", why: "Considered when the person does not want or cannot tolerate long-term acid suppression, not as the next step here.", errorType: "sequencing" },
        { text: "Repeat endoscopy", why: "No new alarm features; previous findings guide management.", errorType: "application" },
        { text: "Switch to antacids only", why: "Self-treatment with antacids is an option later, but symptoms recurred and a low-dose PPI is offered first.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "NICE: if symptoms recur after initial treatment, offer a PPI at the lowest dose possible to control symptoms, and discuss as-needed use.",
      rule: "Step down to the lowest dose that works.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 62-year-old man with diabetes has 'heartburn' that comes on when he walks uphill and settles within minutes of resting. Antacids do not help.",
      lead: "What is the most important diagnosis to consider first?",
      options: [
        { text: "Stable angina", why: "Correct. Exertional pain relieved by rest is cardiac until shown otherwise." },
        { text: "GORD", why: "Reflux is linked to meals and posture, not exertion.", errorType: "discrimination" },
        { text: "Peptic ulcer", why: "Ulcer pain is linked to meals, not exertion.", errorType: "discrimination" },
        { text: "Biliary colic", why: "Biliary pain is right upper quadrant and lasts longer; it is not brought on by walking.", errorType: "discrimination" },
        { text: "Functional dyspepsia", why: "A diagnosis of exclusion; cardiac pain must be excluded first.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "NICE CG184 asks clinicians to think about cardiac or biliary disease in the differential diagnosis of dyspepsia.",
      rule: "Burning chest pain on exertion is cardiac until proven otherwise.",
      safetyCritical: true,
    },
  },
  advanced: [
    {
      title: "When to consider endoscopy for Barrett oesophagus",
      body: "NICE does not recommend routine endoscopy to diagnose Barrett oesophagus, but suggests considering it in GORD after discussing preferences and risk factors: long duration and frequency of symptoms, previous oesophagitis, hiatus hernia, stricture or ulcers, and male sex. Surveillance harms may outweigh benefits in stable non-dysplastic Barrett oesophagus.",
      claims: ["GI-GORD-006", "GI-GORD-007"],
    },
  ],
  levels: {
    "Large meal, obesity or hiatus hernia": { beginner: "A big meal, extra weight or a stomach that pokes up through the diaphragm" },
    "Transient relaxations of the lower oesophageal sphincter": { beginner: "The valve at the bottom of the food pipe opens too often" },
    "Weaker barrier and slower acid clearance": { beginner: "The seal is weaker and acid is cleared more slowly" },
    "Acid and pepsin reach the oesophageal lining": { beginner: "Stomach acid touches the food pipe lining" },
    "Heartburn and acid regurgitation": { beginner: "Burning in the chest and a sour taste" },
    Oesophagitis: { beginner: "An inflamed food pipe" },
    "Peptic stricture: dysphagia": { beginner: "Scarring narrows the pipe, so food sticks" },
    "Barrett oesophagus: columnar metaplasia": { beginner: "The lining changes type to resist acid" },
    "Dysplasia and oesophageal adenocarcinoma": { beginner: "Rarely, the changed lining becomes cancer" },
    "A large meal distends the stomach. Central obesity raises intra-abdominal pressure. A hiatus hernia separates the sphincter from the crural diaphragm.": {
      advanced: "Obesity raises the gastro-oesophageal pressure gradient and is associated with more transient sphincter relaxations and with hiatus hernia. Pregnancy combines raised pressure with progesterone-mediated sphincter relaxation.",
    },
    "Gastric distension triggers transient sphincter relaxations not linked to swallowing. These are the main route by which acid refluxes in most people with GORD.": {
      advanced: "Transient relaxations are a vagovagal reflex from stretch receptors in the proximal stomach, lasting longer than swallow-induced relaxations. People with GORD do not always have more of them, but more of their relaxations carry acid.",
    },
    "With a hiatus hernia the crural diaphragm no longer squeezes the sphincter, and acid pools in the hernia sac and refluxes again. Weak peristalsis clears refluxed acid more slowly.": {
      beginner: "If part of the stomach slides up through the diaphragm, the seal loses its outer squeeze and acid sits in the pocket.",
      advanced: "The 'acid pocket' of unbuffered acid floating on a meal sits just below the junction; a hiatus hernia moves it above the diaphragm, where it refluxes readily. Ineffective oesophageal motility prolongs acid exposure time on pH monitoring.",
    },
    "Acid and pepsin injure the squamous epithelium. How much damage occurs depends on how often reflux happens and how long acid stays.": {
      advanced: "Injury may begin with dilated intercellular spaces and a cytokine-mediated inflammatory response from below, rather than purely surface erosion. Bile acids in refluxate may add to injury.",
    },
    "Acid stimulates chemosensitive nerve endings between epithelial cells, felt as retrosternal burning. Regurgitation brings a sour or bitter taste. Both are worse lying flat or bending, when gravity no longer helps.": {
      advanced: "Dilated intercellular spaces let acid reach submucosal nerve endings (acid-sensing channels such as TRPV1). Oesophageal hypersensitivity explains heartburn with normal acid exposure, which is why PPI response is imperfect as a diagnostic test.",
    },
    "Healing by fibrosis narrows the lumen. After dilatation of a stricture, NICE advises long-term full-dose PPI.": {
      advanced: "Peptic strictures are usually short and smooth at the squamocolumnar junction; a long or irregular stricture raises concern for malignancy, which is why biopsy is taken.",
    },
    "Chronic injury can be repaired with columnar epithelium in place of squamous epithelium. It resists acid better but can develop dysplasia.": {
      advanced: "The cell of origin is debated (progenitors at the junction, submucosal glands or transdifferentiation). Intestinal metaplasia with goblet cells is required for diagnosis in some definitions but not all, an example of guideline variation.",
    },
    "Lifestyle advice: healthy eating, weight loss, stopping smoking; avoid personal triggers; raise the head of the bed; main meal well before bed": {
      beginner: "Eat earlier and smaller meals, lose weight if needed, stop smoking, avoid your own triggers and raise the head of the bed.",
    },
    "Full-dose PPI for 4 or 8 weeks": {
      beginner: "A tablet that switches off most acid production, for 4 to 8 weeks.",
      advanced: "PPIs irreversibly inhibit the parietal-cell H+/K+-ATPase; they work best taken before a meal, when pumps are active. Appendix A of CG184 lists full doses.",
    },
  },
  enquiry: {
    opening: "Reflux is common, so it is easy to forget how many unanswered questions sit inside it.",
    questions: [
      {
        question: "Why do some people with heartburn have a perfectly normal-looking oesophagus?",
        status: "emerging",
        answer: {
          beginner: "Some food pipes are more sensitive, so normal amounts of acid hurt.",
          student: "Endoscopy-negative reflux disease is common. Some people have abnormal acid exposure without visible damage; others have a hypersensitive oesophagus.",
          advanced: "pH-impedance monitoring separates true non-erosive reflux disease, reflux hypersensitivity (normal exposure but symptoms linked to reflux events) and functional heartburn (no link).",
        },
        discriminate: "Ambulatory pH-impedance monitoring linking symptom times to reflux events.",
        limits: "Symptom-reflux association statistics depend on how carefully patients log symptoms.",
      },
      {
        question: "Does treating reflux with PPIs prevent Barrett oesophagus from becoming cancer?",
        status: "debated",
        answer: {
          beginner: "We are not sure. Acid tablets ease symptoms, but whether they stop cancer is still being studied.",
          student: "PPIs heal oesophagitis, but whether they reduce progression from Barrett oesophagus to cancer is not settled.",
          advanced: "Observational data suggest an association with lower progression, but confounding is likely, and trials are hard because progression is rare.",
        },
        discriminate: "Large randomised trials with long follow-up and cancer as the outcome.",
        limits: "Progression is uncommon, so trials need very large numbers and decades.",
      },
      {
        question: "Why does acid suppression not always relieve symptoms that are clearly due to reflux?",
        status: "established",
        answer: {
          beginner: "A PPI makes the reflux less acidic but does not stop it coming up.",
          student: "PPIs reduce acidity but not the number of reflux events, so regurgitation and weakly acidic reflux can still cause symptoms.",
          advanced: "This is the rationale for fundoplication, which restores the mechanical barrier, in people with confirmed reflux who respond to a PPI but cannot or will not take it long term.",
        },
        claims: ["GI-GORD-005"],
      },
    ],
    discovery: {
      title: "A lining in the wrong place",
      body: "In 1950 the surgeon Norman Barrett described ulcers in a columnar-lined lower oesophagus; he first thought the segment was tubular stomach pulled up into the chest. Later work showed it was the oesophagus itself, relined after injury. What evidence would tell you that a lining has changed, rather than that an organ has moved?",
      status: "established",
    },
  },
  sources: [S.cg184, S.ng12, S.textbook],
  claims: [
    { id: "GI-GORD-001", text: "Offer simple lifestyle advice; avoid known precipitants; raise the head of the bed and have the main meal well before bed.", source: "nice-cg184", locator: "Recommendations 1.2.1 and 1.2.2", review: "unreviewed" },
    { id: "GI-GORD-002", text: "Manage uninvestigated reflux-like symptoms as uninvestigated dyspepsia; offer annual review for long-term management and encourage stepping down.", source: "nice-cg184", locator: "Recommendations 1.6.1 and 1.5.1", review: "unreviewed" },
    { id: "GI-GORD-003", text: "Offer people with GORD a full-dose PPI for 4 or 8 weeks; if symptoms recur, the lowest dose possible; H2RA if inadequate response. Uninvestigated dyspepsia: full-dose PPI for 4 weeks and H pylori test and treat.", source: "nice-cg184", locator: "Recommendations 1.4.3, 1.4.4, 1.6.2 to 1.6.5", review: "unreviewed" },
    { id: "GI-GORD-004", text: "Long-term full-dose PPI after stricture dilatation; full-dose PPI for 8 weeks to heal severe oesophagitis, then long-term full-dose maintenance.", source: "nice-cg184", locator: "Recommendations 1.6.6, 1.6.7 and 1.6.9", review: "unreviewed" },
    { id: "GI-GORD-005", text: "Consider laparoscopic fundoplication for confirmed acid reflux with adequate PPI response when the person does not wish to continue or cannot tolerate acid suppression; consider specialist referral for unexplained or non-responsive symptoms or when surgery is considered.", source: "nice-cg184", locator: "Recommendations 1.10.1 and 1.11.1", review: "unreviewed" },
    { id: "GI-GORD-006", text: "Do not routinely offer endoscopy to diagnose Barrett's oesophagus, but consider it in GORD, discussing preferences and risk factors.", source: "nice-cg184", locator: "Recommendation 1.6.11", review: "unreviewed" },
    { id: "GI-GORD-007", text: "Consider surveillance for Barrett's oesophagus taking into account dysplasia, preference and risk factors (male gender, older age, segment length); harms may outweigh benefits at low risk.", source: "nice-cg184", locator: "Recommendation 1.12.1", review: "unreviewed" },
    { id: "GI-GORD-008", text: "Suspected cancer pathway referral for oesophageal or stomach cancer if dysphagia, or aged 55 and over with weight loss and upper abdominal pain, reflux or dyspepsia.", source: "nice-ng12", locator: "Recommendations 1.2.1 and 1.2.7", review: "unreviewed" },
    { id: "GI-GORD-009", text: "Same-day referral for dyspepsia with significant acute GI bleeding; review medicines that cause dyspepsia; think of cardiac or biliary disease. Consider endoscopy at 55 and over with upper abdominal pain and low haemoglobin.", source: "nice-cg184", locator: "Recommendations 1.3.1 to 1.3.3; NG12 1.2.3", review: "unreviewed" },
    { id: "GI-GORD-010", text: "Mechanism: transient LOS relaxations, crural diaphragm, hiatus hernia, acid clearance, mucosal injury, stricture, columnar metaplasia, pH and manometry before surgery.", source: "physiology-text", review: "unreviewed" },
  ],
};
