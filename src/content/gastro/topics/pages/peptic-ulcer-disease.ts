import type { TopicPage } from "../../types";
import { S } from "../sources";

/**
 * Peptic ulcer disease and gastritis. Teaching draft, not clinically reviewed.
 * NICE CG184 and NG12 read on 2026-12-16.
 */
export const pepticUlcerDisease: TopicPage = {
  slug: "peptic-ulcer-disease",
  vignette: {
    text:
      "A 52-year-old builder has gnawing pain high in his abdomen for 6 weeks. It wakes him at about 2 am and eases if he eats a biscuit. He takes ibuprofen most days for back pain. He has not vomited blood or passed black stools. Haemoglobin 128 g/L.",
    question: "Which two things have probably broken down the lining's defences, and what would you do first?",
    reveal:
      "Peptic ulcer disease, most likely duodenal, from NSAID use with or without Helicobacter pylori. Stop the NSAID where possible, test for H pylori after a 2-week PPI-free washout, and treat with a full-dose PPI. Consider endoscopy depending on age and alarm features.",
  },
  summary: {
    beginner:
      "The stomach makes strong acid, and its lining has a protective coat. An ulcer is a sore that forms when the coat is weakened, usually by a germ called Helicobacter pylori or by anti-inflammatory painkillers.",
    student:
      "A peptic ulcer is a break in the gastric or duodenal mucosa extending through the muscularis mucosae, caused when acid and pepsin overwhelm mucosal defence. The two main causes are H pylori infection and NSAIDs. Gastritis is mucosal inflammation, often from the same causes, without a full-thickness defect. Complications are bleeding, perforation and gastric outlet obstruction.",
    advanced:
      "H pylori causes duodenal ulcers mainly through antral gastritis that reduces somatostatin and raises gastrin and acid output, whereas corpus-predominant gastritis reduces acid output and is linked to gastric ulcer, atrophy and gastric cancer. NSAIDs injure the mucosa topically and systemically through COX-1 inhibition.",
  },
  normal: {
    beginner: "Acid helps digest food and kill germs. A layer of mucus and a chemical called bicarbonate protect the stomach lining from its own acid.",
    student:
      "Parietal cells secrete acid in response to gastrin, histamine and acetylcholine; somatostatin brakes secretion. Defence comes from a mucus-bicarbonate layer, tight junctions, rapid epithelial renewal and good mucosal blood flow, all supported by prostaglandins made by COX-1.",
    advanced:
      "In the duodenum, Brunner glands and pancreatic bicarbonate neutralise acid leaving the stomach. Prostaglandin E2 increases mucus and bicarbonate secretion and mucosal blood flow, and restrains acid secretion.",
  },
  keyPoints: [
    "Causes: H pylori and NSAIDs. Test for H pylori in everyone with peptic ulcer.",
    "H pylori testing: carbon-13 urea breath test or stool antigen, after a 2-week washout from PPI.",
    "First-line eradication: 7 days twice daily of a PPI, amoxicillin and either clarithromycin or metronidazole.",
    "NSAID-associated ulcer: stop the NSAID where possible and give a full-dose PPI or H2 receptor antagonist for 8 weeks.",
    "Gastric ulcer with H pylori: repeat endoscopy 6 to 8 weeks after starting treatment, depending on size, to check healing and exclude cancer.",
  ],
  mechanism: [
    {
      id: "hpylori",
      kind: "trigger",
      label: "Helicobacter pylori infection",
      why: {
        beginner: "A germ that can live in the stomach despite the acid.",
        student: "H pylori survives acid by producing urease, which makes ammonia to buffer its surroundings. It colonises the gastric mucus layer and causes chronic gastritis.",
      },
      claims: ["GI-PUD-010"],
    },
    {
      id: "nsaid",
      kind: "trigger",
      label: "NSAID use",
      why: {
        beginner: "Anti-inflammatory painkillers such as ibuprofen.",
        student: "NSAIDs inhibit COX-1 in the gastric mucosa, reducing protective prostaglandins. Risk is higher with older age, previous ulcer, higher doses, and with corticosteroids, anticoagulants or SSRIs.",
      },
      claims: ["GI-PUD-010"],
    },
    {
      id: "gastritis",
      kind: "process",
      label: "Chronic gastritis",
      from: [{ id: "hpylori", verb: "inflames the lining", type: "causes" }],
      why: "The bacteria trigger a chronic inflammatory response and damage epithelial cells directly through toxins.",
      claims: ["GI-PUD-010"],
    },
    {
      id: "acidup",
      kind: "process",
      label: "More acid reaches the duodenum",
      from: [{ id: "gastritis", verb: "removes the acid brake in the antrum", type: "causes" }],
      why: {
        beginner: "The infection switches off the stomach's acid brake, so more acid flows into the first part of the small bowel.",
        student: "Antral gastritis reduces somatostatin-producing D cells, so gastrin rises and acid output increases. The duodenum receives more acid than it can neutralise.",
      },
      claims: ["GI-PUD-010"],
    },
    {
      id: "defence",
      kind: "process",
      label: "Mucosal defence fails",
      from: [
        { id: "nsaid", verb: "cuts prostaglandins", type: "causes" },
        { id: "gastritis", verb: "weakens the epithelium", type: "causes" },
      ],
      why: {
        beginner: "The protective mucus and bicarbonate layer thins out.",
        student: "Fewer prostaglandins mean less mucus, less bicarbonate and less mucosal blood flow. Inflamed epithelium repairs itself less well.",
      },
      claims: ["GI-PUD-010"],
    },
    {
      id: "ulcer",
      kind: "process",
      label: "Acid and pepsin dig an ulcer",
      from: [
        { id: "acidup", verb: "increases attack", type: "causes" },
        { id: "defence", verb: "lowers defence", type: "causes" },
      ],
      predict: "If an ulcer deepens until it reaches an artery in the wall, or goes through the wall, what would you expect to happen?",
      why: {
        beginner: "Acid eats a hole in the weakened lining.",
        student: "When attack exceeds defence, acid and pepsin digest a defect through the muscularis mucosae. Duodenal ulcers are commoner than gastric ulcers.",
      },
      claims: ["GI-PUD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Epigastric pain, dyspepsia",
      from: [{ id: "ulcer", verb: "exposes nerves to acid", type: "causes" }],
      why: {
        beginner: "A burning or gnawing pain high in the tummy.",
        student: "Acid on the ulcer base causes burning or gnawing epigastric pain. Classically duodenal ulcer pain is eased by food and wakes people at night, but timing is unreliable for telling gastric from duodenal.",
      },
    },
    {
      id: "bleed",
      kind: "complication",
      label: "Bleeding: haematemesis or melaena",
      from: [{ id: "ulcer", verb: "erodes a vessel", type: "risk" }],
      why: "An ulcer that erodes a submucosal artery bleeds. Bleeding peptic ulcer is the commonest cause of upper GI bleeding.",
      claims: ["GI-PUD-009"],
    },
    {
      id: "perforation",
      kind: "complication",
      label: "Perforation: sudden severe pain and peritonitis",
      from: [{ id: "ulcer", verb: "goes through the wall", type: "risk" }],
      why: {
        beginner: "The ulcer can go right through the wall, letting stomach contents leak into the belly.",
        student: "Full-thickness perforation, usually of an anterior duodenal ulcer, releases gastric contents into the peritoneal cavity, causing chemical then bacterial peritonitis. Free gas under the diaphragm may be seen on an erect chest X-ray.",
      },
    },
    {
      id: "outlet",
      kind: "complication",
      label: "Gastric outlet obstruction",
      from: [{ id: "ulcer", verb: "scars the pylorus", type: "risk" }],
      why: "Oedema or scarring around a pyloric or duodenal ulcer narrows the outlet, causing vomiting of undigested food.",
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Helicobacter pylori", "NSAIDs and aspirin", "Corticosteroids or SSRIs with NSAIDs", "Zollinger-Ellison syndrome (rare)", "Smoking"] },
    { label: "Mechanism", items: ["Less somatostatin, more gastrin", "Fewer prostaglandins", "Attack exceeds defence", "Ulcer through muscularis mucosae"] },
    { label: "Symptoms", items: ["Epigastric pain", "Night pain", "Bloating and nausea", "Often silent on NSAIDs"] },
    { label: "Tests", items: ["H pylori breath or stool test", "Full blood count", "Endoscopy if alarm features", "Repeat endoscopy for gastric ulcer"] },
    { label: "Management", items: ["Stop NSAIDs", "Full-dose PPI", "H pylori eradication", "Retest with breath test"] },
    { label: "Complications", items: ["Bleeding", "Perforation", "Gastric outlet obstruction", "Gastric cancer (H pylori)"] },
  ],
  presentation: {
    symptoms: [
      { text: "Epigastric pain or dyspepsia", node: "pain", presents: ["abdominal-pain"] },
      { text: "Vomiting blood or coffee-ground material", node: "bleed", presents: ["haematemesis"] },
      { text: "Black, tarry stools", node: "bleed", presents: ["melaena"] },
      { text: "Vomiting undigested food", node: "outlet", presents: ["vomiting"] },
      { text: "Sudden severe abdominal pain", node: "perforation", presents: ["abdominal-pain"] },
    ],
    signs: [
      { text: "Epigastric tenderness", node: "pain" },
      { text: "Board-like rigid abdomen", node: "perforation", detail: "Generalised peritonitis after perforation." },
      { text: "Pallor, tachycardia, low blood pressure", node: "bleed" },
    ],
    labs: [{ text: "Iron deficiency anaemia from chronic blood loss", node: "bleed" }],
  },
  investigations: {
    initial: [
      {
        test: "H pylori: carbon-13 urea breath test or stool antigen test",
        shows: {
          beginner: "A breath or stool test for the germ.",
          student: "Leave 2 weeks off PPI before testing, because PPIs suppress the bacteria and cause false negatives. Laboratory serology only where locally validated; never office-based serology.",
          advanced: "The breath test detects labelled carbon dioxide from bacterial urease splitting labelled urea. PPIs reduce bacterial load and urease activity, which is why they produce false negatives.",
        },
        node: "hpylori",
        claims: ["GI-PUD-001"],
      },
      { test: "Full blood count", shows: "Looks for anaemia from blood loss.", node: "bleed" },
    ],
    confirmatory: [
      {
        test: "Upper GI endoscopy",
        shows: "Confirms the ulcer, its site and any bleeding, and biopsies gastric ulcers to exclude cancer. Urgency depends on alarm features under NG12.",
        node: "ulcer",
        claims: ["GI-PUD-008"],
      },
    ],
    definitive: [
      { test: "Repeat endoscopy 6 to 8 weeks after treatment for gastric ulcer with H pylori", shows: "Confirms healing, because a gastric ulcer can be a cancer.", claims: ["GI-PUD-004"] },
      { test: "Erect chest X-ray or CT if perforation is suspected", shows: "Free intraperitoneal gas.", node: "perforation" },
    ],
  },
  management: {
    immediate: [
      { action: "Same-day specialist referral for dyspepsia with significant acute GI bleeding", claims: ["GI-PUD-009"] },
      { action: "Suspected perforation: resuscitate, nil by mouth, urgent surgical review" },
    ],
    firstLine: [
      { action: "Stop NSAIDs where possible; full-dose PPI or H2 receptor antagonist for 8 weeks, then eradication if H pylori present", claims: ["GI-PUD-003"] },
      {
        action: "H pylori eradication: 7 days twice daily of a PPI, amoxicillin and either clarithromycin or metronidazole",
        detail: "Choose by lowest acquisition cost and previous exposure to clarithromycin or metronidazole. Penicillin allergy: PPI, clarithromycin and metronidazole.",
        claims: ["GI-PUD-002"],
      },
      { action: "H pylori negative and no NSAIDs: full-dose PPI or H2 receptor antagonist for 4 to 8 weeks", claims: ["GI-PUD-005"] },
    ],
    definitive: [
      { action: "Retest for H pylori 6 to 8 weeks after starting treatment, using a breath test", claims: ["GI-PUD-004", "GI-PUD-001"] },
      { action: "If NSAIDs must continue: review at least every 6 months, lowest dose, consider a COX-2 selective NSAID in high risk, always with a PPI", claims: ["GI-PUD-006"] },
    ],
    escalation: [
      { action: "Unhealed ulcer: exclude non-adherence, malignancy, missed H pylori, hidden NSAID use, other ulcer-causing medicines and rare causes such as Zollinger-Ellison syndrome or Crohn disease", claims: ["GI-PUD-007"] },
      { action: "Seek gastroenterology advice if second-line eradication fails", claims: ["GI-PUD-002"] },
    ],
  },
  reasoning: [
    { answer: "Acid secretion is balanced by mucus, bicarbonate, blood flow and rapid repair, supported by prostaglandins." },
    { answer: "H pylori raises acid and inflames the lining; NSAIDs remove prostaglandin protection. Attack exceeds defence." },
    { answer: "Acid digests an ulcer, causing pain; deeper ulcers bleed, perforate or scar the outlet." },
    { answer: "Epigastric pain, NSAID history or H pylori positive test, ulcer on endoscopy." },
    { answer: "GORD, functional dyspepsia, gastric cancer, biliary pain, pancreatitis and cardiac pain." },
    { answer: "Weight loss, dysphagia, anaemia or a mass point to cancer; sudden severe pain with rigidity points to perforation." },
    { answer: "Stop NSAIDs, full-dose PPI, test for H pylori and eradicate if positive." },
    { answer: "Testing on a PPI gives false negatives; a gastric ulcer needs follow-up endoscopy; NSAIDs plus anticoagulants are dangerous." },
  ],
  twist: {
    change: "Same story, but he suddenly develops severe generalised pain and a rigid abdomen.",
    consequence: "Think perforation: resuscitate, keep nil by mouth, request erect chest X-ray or CT, and get urgent surgical review. Eradication can wait.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how an infection of the stomach antrum can cause an ulcer in the duodenum.",
      prompt: "Follow acid from the antrum's control cells to the duodenal lining.",
      keyPoints: [
        "H pylori causes antral gastritis",
        "Fewer somatostatin-producing D cells",
        "Gastrin rises, so parietal cells make more acid",
        "More acid enters the duodenum",
        "Duodenal defences are overwhelmed",
      ],
      model:
        "H pylori inflames the antrum and reduces somatostatin from D cells. Without that brake, gastrin rises and drives parietal cells to secrete more acid. More acid reaches the duodenum than bicarbonate can neutralise, and the mucosa ulcerates.",
      rule: "Antral infection, too much gastrin, too much acid downstream.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old woman on naproxen for arthritis and aspirin after a stroke has felt tired for a month. She has had no pain. Haemoglobin 84 g/L, mean cell volume low.",
      prompt: "What is the likely source of her anaemia, and why might she have no pain?",
      keyPoints: ["Peptic ulcer or erosions from NSAID and aspirin", "Chronic occult blood loss", "NSAIDs reduce pain from ulcers", "Needs endoscopy"],
      model: "Chronic bleeding from an NSAID- and aspirin-related ulcer or erosions. NSAID ulcers are often painless, partly because NSAIDs are analgesic. She needs endoscopy and review of her medicines.",
      answerLabel: "Silent NSAID-associated peptic ulcer",
      rule: "Iron deficiency on NSAIDs: look upstream for a silent ulcer.",
    },
    q3: {
      kind: "investigation",
      stem: "A 35-year-old man has dyspepsia without alarm features. He has been taking omeprazole bought over the counter for 10 days.",
      lead: "What should happen before testing for H pylori?",
      options: [
        { text: "Stop the PPI for 2 weeks, then do a breath or stool antigen test", why: "Correct. PPIs suppress the bacteria and cause false negatives." },
        { text: "Test now with a breath test", why: "A PPI in the last 2 weeks can give a false negative.", errorType: "mechanism" },
        { text: "Office-based serology now", why: "NICE advises against office-based serology because of poor performance.", errorType: "knowledge" },
        { text: "Urgent endoscopy", why: "No alarm features; test and treat is appropriate.", errorType: "threshold" },
        { text: "Stool antigen after 1 week off PPI", why: "The washout is 2 weeks.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "NICE: leave a 2-week washout after PPI before a breath test or stool antigen test.",
      rule: "No PPI for 2 weeks before testing for H pylori.",
    },
    q4: {
      kind: "management",
      stem: "A 45-year-old woman has a duodenal ulcer and a positive H pylori breath test. She has no drug allergies and has never taken clarithromycin or metronidazole.",
      lead: "Which regimen is first line?",
      options: [
        { text: "PPI, amoxicillin and clarithromycin or metronidazole, twice daily for 7 days", why: "Correct. NICE first-line triple therapy." },
        { text: "PPI alone for 8 weeks", why: "Heals the ulcer but does not eradicate the cause, so it recurs.", errorType: "mechanism" },
        { text: "PPI, bismuth, metronidazole and tetracycline", why: "This is for penicillin allergy with previous clarithromycin exposure.", errorType: "discrimination" },
        { text: "Amoxicillin and clarithromycin without a PPI", why: "Acid suppression is needed for the antibiotics to work and the ulcer to heal.", errorType: "knowledge" },
        { text: "PPI, metronidazole and levofloxacin", why: "A second-line option in penicillin allergy.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "NICE CG184 1.9.4: 7-day twice-daily PPI, amoxicillin and either clarithromycin or metronidazole.",
      rule: "Eradicate the cause, not just the acid.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 64-year-old man has 3 months of epigastric pain, early satiety and 7 kg weight loss. Endoscopy shows a 2 cm gastric ulcer.",
      lead: "What is the most important next step?",
      options: [
        { text: "Biopsy the ulcer and plan repeat endoscopy to confirm healing", why: "Correct. A gastric ulcer with weight loss may be malignant." },
        { text: "Treat as a benign ulcer with PPI only", why: "Weight loss and age make cancer a real possibility.", errorType: "threshold" },
        { text: "H pylori eradication and discharge", why: "Eradication may be needed, but cancer must be excluded.", errorType: "sequencing" },
        { text: "Start an NSAID-sparing analgesic and review in 6 months", why: "Delays diagnosis.", errorType: "application" },
        { text: "Barium meal", why: "Endoscopy with biopsy is already available and more informative.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Gastric ulcers are followed to healing with repeat endoscopy because some are cancers. NICE: repeat endoscopy 6 to 8 weeks after starting treatment in gastric ulcer with H pylori.",
      rule: "Every gastric ulcer is a cancer until it heals.",
      safetyCritical: true,
    },
  },
  levels: {
    "Helicobacter pylori infection": { beginner: "A stomach germ called H pylori" },
    "NSAID use": { beginner: "Anti-inflammatory painkillers such as ibuprofen" },
    "Chronic gastritis": { beginner: "A long-lasting inflamed stomach lining" },
    "More acid reaches the duodenum": { beginner: "Too much acid flows on into the small bowel" },
    "Mucosal defence fails": { beginner: "The lining's protection wears thin" },
    "Acid and pepsin dig an ulcer": { beginner: "Acid makes a sore in the lining" },
    "Epigastric pain, dyspepsia": { beginner: "Pain high in the tummy, indigestion" },
    "Bleeding: haematemesis or melaena": { beginner: "Bleeding: vomiting blood or black poo" },
    "Perforation: sudden severe pain and peritonitis": { beginner: "A hole through the wall: sudden severe pain" },
    "Gastric outlet obstruction": { beginner: "The stomach exit narrows" },
    "H pylori survives acid by producing urease, which makes ammonia to buffer its surroundings. It colonises the gastric mucus layer and causes chronic gastritis.": {
      advanced: "Virulence factors include CagA (injected into epithelial cells) and VacA (a vacuolating toxin). Strains carrying cagA are associated with more inflammation, ulcer and gastric cancer.",
    },
    "NSAIDs inhibit COX-1 in the gastric mucosa, reducing protective prostaglandins. Risk is higher with older age, previous ulcer, higher doses, and with corticosteroids, anticoagulants or SSRIs.": {
      advanced: "Injury is both topical (ion trapping of the weak acid in epithelial cells) and systemic (prostaglandin depletion), which is why enteric coating or rectal routes do not remove the risk. COX-2 selective drugs reduce, but do not abolish, ulcer risk.",
    },
    "Antral gastritis reduces somatostatin-producing D cells, so gastrin rises and acid output increases. The duodenum receives more acid than it can neutralise.": {
      advanced: "Excess acid causes gastric metaplasia in the duodenal bulb, which H pylori can then colonise, adding local inflammation. Corpus-predominant infection instead lowers acid and is linked to gastric ulcers, atrophy and cancer.",
    },
    "When attack exceeds defence, acid and pepsin digest a defect through the muscularis mucosae. Duodenal ulcers are commoner than gastric ulcers.": {
      advanced: "Erosions are confined to the mucosa; ulcers breach the muscularis mucosae. Depth, not size, decides whether an ulcer reaches the larger submucosal vessels, such as the gastroduodenal artery behind the posterior duodenal bulb.",
    },
    "Stop NSAIDs where possible; full-dose PPI or H2 receptor antagonist for 8 weeks, then eradication if H pylori present": {
      beginner: "Stop the painkiller if you can, take an acid-lowering tablet for 8 weeks, then treat the germ if it is there.",
    },
  },
  enquiry: {
    opening: "The discovery that a bacterium causes most ulcers overturned decades of teaching. It is worth asking what else might be hiding in plain sight.",
    questions: [
      {
        question: "Around half the world carries H pylori. Why do only a minority develop ulcers?",
        status: "emerging",
        answer: {
          beginner: "It depends on the germ's strain, the person's genes and their other habits such as smoking and painkillers.",
          student: "Outcome depends on bacterial strain (for example cagA status), host genetics, where in the stomach the infection settles, and co-factors such as NSAIDs and smoking.",
          advanced: "The distribution of gastritis decides the acid phenotype: antral-predominant (high acid, duodenal ulcer) versus pangastritis (low acid, gastric ulcer and cancer). What sets the distribution early in life is not fully understood.",
        },
        discriminate: "Compare strains and host genotypes in infected people with and without ulcers, matched for NSAID use.",
      },
      {
        question: "If H pylori is falling in the UK, why are peptic ulcers still common?",
        status: "established",
        answer: {
          beginner: "Because many people now take painkillers and aspirin that can cause ulcers.",
          student: "NSAID and aspirin use, often with anticoagulants or SSRIs, accounts for a growing share of ulcers, especially in older people.",
          advanced: "There is also a group of H pylori-negative, NSAID-negative ulcers, where rarer causes such as Zollinger-Ellison syndrome or Crohn disease are considered.",
        },
        claims: ["GI-PUD-007"],
      },
    ],
    discovery: {
      title: "Drinking the evidence",
      body: "In the early 1980s Robin Warren and Barry Marshall in Perth linked curved bacteria in gastric biopsies to gastritis and ulcers. Marshall drank a culture of the organism and developed gastritis. They shared the Nobel Prize in Physiology or Medicine in 2005. Why is one person's self-experiment not enough to prove that a bacterium causes ulcers, and what study would be?",
      status: "established",
    },
  },
  sources: [S.cg184, S.ng12, S.textbook],
  claims: [
    { id: "GI-PUD-001", text: "2-week washout after PPI before breath or stool antigen test; test with carbon-13 urea breath test, stool antigen or locally validated laboratory serology; retest with breath test; no office-based serology.", source: "nice-cg184", locator: "Recommendations 1.4.2, 1.9.1 to 1.9.3", review: "unreviewed" },
    { id: "GI-PUD-002", text: "First-line eradication: 7-day twice-daily PPI, amoxicillin and clarithromycin or metronidazole (lowest acquisition cost, previous exposure); penicillin allergy: PPI, clarithromycin, metronidazole; gastroenterology advice if second-line fails.", source: "nice-cg184", locator: "Recommendations 1.9.4, 1.9.5 and 1.9.12", review: "unreviewed" },
    { id: "GI-PUD-003", text: "NSAID users with peptic ulcer: stop NSAIDs where possible; full-dose PPI or H2RA for 8 weeks; then eradication if H pylori present. Offer eradication to H pylori-positive people with peptic ulcer.", source: "nice-cg184", locator: "Recommendations 1.7.1 and 1.7.2", review: "unreviewed" },
    { id: "GI-PUD-004", text: "Gastric ulcer and H pylori: repeat endoscopy 6 to 8 weeks after beginning treatment; peptic ulcer and H pylori: retest 6 to 8 weeks after beginning treatment.", source: "nice-cg184", locator: "Recommendations 1.7.3 and 1.7.4", review: "unreviewed" },
    { id: "GI-PUD-005", text: "H pylori negative, not on NSAIDs: full-dose PPI or H2RA for 4 to 8 weeks.", source: "nice-cg184", locator: "Recommendation 1.7.5", review: "unreviewed" },
    { id: "GI-PUD-006", text: "Continuing NSAIDs after healing: discuss harm, review at least every 6 months, as-needed use, lower dose or alternatives; in high risk consider COX-2 selective NSAID; in either case prescribe with a PPI.", source: "nice-cg184", locator: "Recommendations 1.7.6 and 1.7.7", review: "unreviewed" },
    { id: "GI-PUD-007", text: "Unhealed ulcer: exclude non-adherence, malignancy, failure to detect H pylori, inadvertent NSAID use, other ulcer-inducing medication, Zollinger-Ellison syndrome or Crohn's disease.", source: "nice-cg184", locator: "Recommendation 1.7.8", review: "unreviewed" },
    { id: "GI-PUD-008", text: "Referral and endoscopy criteria for suspected upper GI cancer.", source: "nice-ng12", locator: "Recommendations 1.2.1 to 1.2.3 and 1.2.7 to 1.2.9", review: "unreviewed" },
    { id: "GI-PUD-009", text: "Dyspepsia with significant acute GI bleeding: refer the same day.", source: "nice-cg184", locator: "Recommendation 1.3.1", review: "unreviewed" },
    { id: "GI-PUD-010", text: "Mechanism: urease, antral gastritis, somatostatin and gastrin, COX-1 and prostaglandins, attack versus defence, NSAID risk factors.", source: "physiology-text", review: "unreviewed" },
  ],
};
