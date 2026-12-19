import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Helicobacter pylori infection. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const helicobacterPylori: TopicPage = {
  slug: "helicobacter-pylori",
  vignette: {
    text:
      "A 42-year-old man has had a gnawing pain in the upper abdomen for three months. It wakes him in the early hours and eases when he eats or takes an antacid. He has not lost weight, vomited or had trouble swallowing, and his stools are a normal colour. He does not take anti-inflammatory painkillers. He grew up in a crowded household overseas. Examination shows mild epigastric tenderness only, and his haemoglobin is normal. He has taken no acid-suppressing medicine or antibiotics recently.",
    question: "How can a bacterium living in the stomach cause an ulcer further down, in the duodenum?",
    reveal:
      "Dyspepsia from Helicobacter pylori infection, probably with a duodenal ulcer. The organism inflames the lower stomach and switches off the brake on acid production, so more acid pours into the duodenum and erodes its lining; food buffers the acid, which is why eating eases the pain. With no alarm features he can be tested without endoscopy, using a urea breath test or stool antigen test, and if positive treated with a week of a proton pump inhibitor and two antibiotics.",
  },
  summary: {
    beginner:
      "Helicobacter pylori is a spiral-shaped bacterium that lives in the stomach lining of a large share of the world's population, usually caught in childhood. Most people never know they have it. In some it inflames the stomach and causes indigestion and ulcers of the stomach or the first part of the bowel, and over many years it raises the risk of stomach cancer. A breath or stool test finds it, and a one-week course of an acid-lowering tablet with two antibiotics clears it and lets ulcers heal for good.",
    student:
      "Helicobacter pylori is a Gram-negative, spiral, flagellated, urease-producing bacterium that colonises gastric mucosa, usually from childhood. It causes chronic gastritis in all infected people and is the main cause of peptic ulcer disease (most duodenal and many gastric ulcers); it also causes gastric adenocarcinoma and mucosa-associated lymphoid tissue (MALT) lymphoma, and is linked to unexplained iron deficiency, vitamin B12 deficiency and immune thrombocytopenia. Test people with dyspepsia (test and treat), peptic ulcer or MALT lymphoma using a carbon-13 urea breath test or stool antigen test, after 2 weeks without a proton pump inhibitor (PPI) and 4 weeks without antibiotics. First-line eradication is 7 days of twice-daily triple therapy: a PPI, amoxicillin, and either clarithromycin or metronidazole (PPI, clarithromycin and metronidazole in penicillin allergy). Refer for urgent endoscopy if there are alarm features such as dysphagia, or weight loss with dyspepsia at age 55 or over.",
    advanced:
      "Outcome depends on where the gastritis sits. Antral-predominant gastritis reduces somatostatin, raises gastrin and acid, and leads to duodenal ulcer; corpus-predominant or pangastritis destroys parietal cells, lowers acid and leads through atrophy and intestinal metaplasia to gastric ulcer and cancer. These paths are largely alternatives, which is why duodenal ulcer patients have a lower cancer risk. Strain virulence factors (CagA, VacA), host cytokine genetics and environment decide the path. Rising clarithromycin resistance is eroding standard triple therapy, and whether to screen and treat whole populations to prevent gastric cancer is an open policy question.",
  },
  normal: {
    beginner: "The stomach makes strong acid to digest food and kill germs. A layer of mucus protects its own lining, and the stomach turns acid production down once enough has been made.",
    student:
      "Parietal cells in the gastric body secrete acid when stimulated by gastrin (from antral G cells), histamine and acetylcholine. Antral D cells sense luminal acid and release somatostatin, which inhibits gastrin: a negative feedback loop. A bicarbonate-rich mucus layer, prostaglandins and mucosal blood flow protect the epithelium.",
    advanced: "The mucus layer holds a pH gradient from about 2 in the lumen to near neutral at the cell surface; this is the niche the organism exploits.",
  },
  keyPoints: [
    "Urease is the key: it lets the organism survive acid, and it is what the breath test detects.",
    "Antral gastritis: more gastrin, more acid, duodenal ulcer. Corpus gastritis: atrophy, less acid, cancer risk.",
    "Test and treat in dyspepsia without alarm features.",
    "Stop PPIs for 2 weeks and antibiotics for 4 weeks before breath or stool antigen testing.",
    "First line: 7 days of PPI, amoxicillin and clarithromycin or metronidazole, twice daily.",
    "Alarm features (dysphagia, weight loss, bleeding, age 55 or over with weight loss): endoscopy, not test and treat.",
  ],
  mechanism: [
    {
      id: "acquire",
      kind: "trigger",
      label: "Infection acquired in childhood by oral-oral or faecal-oral spread",
      why: {
        beginner: "It is usually passed within families when children are small, more often where homes are crowded or sanitation is poor.",
        student: "Prevalence rises with age cohort and with childhood socioeconomic deprivation and is higher in people born in high-prevalence countries. Without treatment infection is lifelong.",
      },
      claims: ["INF-HP-010"],
    },
    {
      id: "urease",
      kind: "process",
      label: "Urease makes ammonia; flagella carry it into the mucus layer",
      from: [{ id: "acquire", verb: "is followed by colonisation because", type: "causes" }],
      why: {
        beginner: "The bacterium makes its own cloud of alkali to survive the acid and swims into the protective mucus, where acid is weaker.",
        student: "Urease splits urea into ammonia and carbon dioxide, buffering the organism's surroundings. Motility and adhesins let it reach and attach to the epithelial surface, beneath the mucus, where pH is near neutral.",
      },
      claims: ["INF-HP-010"],
    },
    {
      id: "test",
      kind: "lab",
      label: "Positive urea breath test, stool antigen or biopsy urease test",
      from: [{ id: "urease", verb: "is detected by", type: "reveals" }],
      predict: "A patient has taken omeprazole for a month. What will that do to the number of organisms, and to the breath test?",
      why: {
        beginner: "The patient swallows labelled urea. If the bacterium is there, its urease splits the urea and labelled carbon dioxide appears in the breath.",
        student: "PPIs and antibiotics suppress bacterial load without eradicating it and cause false negatives, hence the washout periods. Serology stays positive after eradication so cannot confirm cure.",
      },
      claims: ["INF-HP-010"],
    },
    {
      id: "gastritis",
      kind: "process",
      label: "Chronic active gastritis",
      from: [{ id: "urease", verb: "and its toxins cause", type: "causes" }],
      why: {
        beginner: "The lining stays inflamed for years. The immune system cannot reach the bacteria well enough to clear them.",
        student: "Ammonia, the vacuolating cytotoxin VacA and the injected protein CagA damage epithelium and drive interleukin-8 release with neutrophil and lymphocyte infiltration. Every infected person has histological gastritis; most have no symptoms.",
      },
      claims: ["INF-HP-010"],
    },
    {
      id: "acid",
      kind: "process",
      label: "Antral-predominant: less somatostatin, more gastrin, more acid",
      from: [{ id: "gastritis", verb: "in the antrum leads to", type: "causes" }],
      why: {
        beginner: "Inflammation in the lower stomach breaks the brake on acid, so the healthy upper stomach makes too much.",
        student: "Antral inflammation depletes D cells; loss of somatostatin disinhibits G cells, and hypergastrinaemia drives an intact parietal cell mass. The acid load to the duodenum rises.",
      },
      claims: ["INF-HP-010"],
    },
    {
      id: "ulcer",
      kind: "complication",
      label: "Peptic ulcer (duodenal or gastric): bleeding, perforation",
      from: [
        { id: "acid", verb: "overwhelms duodenal defences, causing", type: "causes" },
        { id: "gastritis", verb: "weakens the gastric barrier, causing", type: "causes" },
      ],
      why: {
        beginner: "Acid eats a crater into the weakened lining. A deep crater can bleed or go right through the wall.",
        student: "Excess acid causes gastric metaplasia in the duodenal bulb, which the organism then colonises, with ulceration. Gastric ulcers arise where mucosal defence is impaired, often with normal or low acid. Erosion into the gastroduodenal artery causes haemorrhage; anterior ulcers perforate.",
      },
      claims: ["INF-HP-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Epigastric pain, dyspepsia, nausea",
      from: [
        { id: "ulcer", verb: "is felt as", type: "causes" },
        { id: "gastritis", verb: "may cause", type: "causes" },
      ],
      why: {
        beginner: "A burning or gnawing pain high in the abdomen. With a duodenal ulcer it tends to come when the stomach is empty and ease with food.",
        student: "Classically duodenal ulcer pain is relieved by food and wakes the patient at night, and gastric ulcer pain is worsened by eating, but the pattern is unreliable. The link between uncomplicated gastritis and dyspepsia is weak.",
      },
      uncertain: true,
      claims: ["INF-HP-010"],
    },
    {
      id: "atrophy",
      kind: "process",
      label: "Corpus gastritis: atrophy, low acid, intestinal metaplasia",
      from: [{ id: "gastritis", verb: "in the body over decades leads to", type: "causes" }],
      why: {
        beginner: "If the inflammation spreads to the upper stomach, the acid-making glands are slowly lost and the lining changes type.",
        student: "Loss of parietal and chief cells gives hypochlorhydria, impaired iron and vitamin B12 absorption, and the sequence of atrophy, intestinal metaplasia and dysplasia.",
      },
      claims: ["INF-HP-010"],
    },
    {
      id: "cancer",
      kind: "complication",
      label: "Gastric adenocarcinoma and MALT lymphoma",
      from: [
        { id: "atrophy", verb: "progresses in a few to", type: "risk" },
        { id: "gastritis", verb: "drives lymphoid proliferation, causing", type: "risk" },
      ],
      why: "The organism is a recognised human carcinogen. Chronic antigen stimulation generates acquired lymphoid tissue in the stomach, from which low-grade MALT lymphoma arises; early disease can regress with eradication alone.",
      claims: ["INF-HP-010"],
    },
  ],
  mindMap: [
    { label: "Organism", items: ["Gram-negative spiral rod", "Urease", "Flagella", "CagA and VacA", "Lives beneath gastric mucus"] },
    { label: "Diseases", items: ["Chronic gastritis", "Duodenal ulcer", "Gastric ulcer", "Gastric adenocarcinoma", "MALT lymphoma", "Iron deficiency", "Vitamin B12 deficiency", "Immune thrombocytopenia"] },
    { label: "Tests", items: ["Carbon-13 urea breath test", "Stool antigen test", "Biopsy rapid urease test", "Histology and culture", "Serology (cannot confirm cure)"] },
    { label: "Eradication", items: ["Proton pump inhibitor", "Amoxicillin", "Clarithromycin", "Metronidazole", "Second-line: quinolone, tetracycline or bismuth regimens"] },
    { label: "Alarm features", items: ["Dysphagia", "Weight loss", "Haematemesis or melaena", "Iron deficiency anaemia", "Persistent vomiting", "Epigastric mass"] },
  ],
  presentation: {
    symptoms: [
      { text: "No symptoms in most infected people", node: "gastritis" },
      { text: "Upper abdominal pain or burning, bloating, early fullness, nausea", node: "pain", presents: ["abdominal-pain", "nausea"] },
      { text: "Vomiting blood or passing black tarry stools from a bleeding ulcer", node: "ulcer", presents: ["haematemesis", "melaena"] },
      { text: "Sudden severe abdominal pain with a rigid abdomen from perforation", node: "ulcer" },
      { text: "Weight loss, early satiety or difficulty swallowing", node: "cancer", presents: ["weight-loss", "swallowing-problems"] },
    ],
    signs: [
      { text: "Epigastric tenderness, or a normal examination", node: "pain" },
      { text: "Pallor from chronic blood loss or poor iron absorption", node: "atrophy", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Epigastric mass or a left supraclavicular node in advanced cancer", node: "cancer", presents: ["abdominal-mass"] },
    ],
    labs: [
      { text: "Positive urea breath test or stool antigen", node: "test" },
      { text: "Iron deficiency anaemia; sometimes low vitamin B12", node: "atrophy", presents: ["anaemia-presentation"] },
      { text: "Raised urea relative to creatinine in an upper gastrointestinal bleed", node: "ulcer" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History for alarm features, medicines (NSAIDs, aspirin) and recent PPI or antibiotic use; full blood count",
        shows: {
          beginner: "Decides whether a simple test is enough or a camera examination is needed first.",
          student: "Alarm features or anaemia redirect to endoscopy. Recent PPI or antibiotic use means the non-invasive test must be delayed.",
        },
        node: "pain",
        claims: ["INF-HP-020"],
      },
    ],
    confirmatory: [
      { test: "Carbon-13 urea breath test or stool antigen test", shows: "Active infection. Valid only after 2 weeks without a PPI and 4 weeks without antibiotics. Laboratory serology is acceptable only where locally validated and cannot be used after treatment.", node: "test", claims: ["INF-HP-001"] },
    ],
    definitive: [
      { test: "Upper gastrointestinal endoscopy with biopsies (rapid urease test, histology, and culture for sensitivities after treatment failure)", shows: "Ulcers, gastritis, atrophy and malignancy. Gastric ulcers are biopsied and re-examined after treatment to confirm healing and exclude cancer.", node: "ulcer", claims: ["INF-HP-020"] },
      { test: "Retest with a urea breath test after eradication where confirmation matters", shows: "Not needed routinely. Used after a complicated or gastric ulcer, MALT lymphoma, persistent symptoms or doubtful adherence, once the washout periods have passed.", node: "test", claims: ["INF-HP-001", "INF-HP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Haematemesis, melaena or peritonism: resuscitate and manage as an acute upper gastrointestinal bleed or perforation; eradication follows later", claims: ["INF-HP-020"] },
      { action: "Alarm features: refer for urgent endoscopy on the suspected cancer pathway (dysphagia at any age; age 55 or over with weight loss and upper abdominal pain, reflux or dyspepsia)", claims: ["INF-HP-020"] },
    ],
    firstLine: [
      { action: "Positive test: 7 days of twice-daily PPI plus amoxicillin plus either clarithromycin or metronidazole", detail: { beginner: "Three medicines taken together twice a day for a week. Finishing the course matters.", student: "Choose the regimen with attention to previous clarithromycin or metronidazole exposure, since prior use predicts resistance. Penicillin allergy: PPI, clarithromycin and metronidazole." }, claims: ["INF-HP-001"] },
      { action: "Review and where possible stop NSAIDs; advise on smoking, alcohol and adherence", claims: ["INF-HP-020"] },
    ],
    definitive: [
      { action: "Peptic ulcer: eradication, then continue a PPI to heal the ulcer (for longer if NSAID-associated or complicated); repeat endoscopy for gastric ulcers", claims: ["INF-HP-020"] },
    ],
    escalation: [
      { action: "Persistent infection after first-line treatment: a second-line regimen using the antibiotic not used before, or a quinolone, tetracycline or bismuth-containing regimen", claims: ["INF-HP-020"] },
      { action: "Failure of second-line treatment: seek gastroenterology or microbiology advice, with endoscopic culture and sensitivity testing", claims: ["INF-HP-001", "INF-HP-020"] },
    ],
  },
  reasoning: [
    { answer: "Parietal cells make acid under gastrin drive; antral somatostatin turns gastrin off when the lumen is acid; mucus and bicarbonate protect the lining." },
    { answer: "A urease-producing bacterium survives beneath the mucus and causes lifelong gastritis that disturbs the control of acid." },
    { answer: "Antral gastritis raises gastrin and acid and causes duodenal ulcer; corpus gastritis causes atrophy, low acid, gastric ulcer and, in a few, cancer or MALT lymphoma." },
    { answer: "Usually silent. Otherwise dyspepsia or epigastric pain; sometimes bleeding, perforation or iron deficiency." },
    { answer: "NSAID ulcer, gastro-oesophageal reflux, functional dyspepsia, gastric cancer, biliary pain, pancreatitis and cardiac ischaemia." },
    { answer: "Bleeding, perforation, dysphagia, weight loss, persistent vomiting, iron deficiency anaemia, an epigastric mass and new dyspepsia in an older person." },
    { answer: "Without alarm features, test non-invasively and eradicate with acid suppression plus two antibiotics; curing the infection prevents ulcer recurrence." },
    { answer: "Alarm features (endoscopy first), recent PPI or antibiotics (delay testing), penicillin allergy and past antibiotic exposure (regimen choice), gastric ulcer (re-scope) and failed eradication (second line, then culture)." },
  ],
  twist: {
    change: "The same man is 58 and has lost 6 kg over the three months.",
    consequence: "Test and treat is no longer appropriate. Weight loss with dyspepsia at this age needs urgent endoscopy to exclude gastric or oesophageal cancer; H. pylori can be tested on biopsies at the same procedure.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how H. pylori infection of the gastric antrum leads to an ulcer in the duodenum.",
      prompt: "Follow the feedback loop that normally switches acid off.",
      keyPoints: ["Antral gastritis depletes D cells and somatostatin", "Gastrin release is disinhibited", "Intact parietal cells secrete more acid", "Duodenal acid load, gastric metaplasia, colonisation and ulceration"],
      model: "Antral inflammation reduces somatostatin from D cells, removing the brake on G cells. Gastrin rises and drives a healthy parietal cell mass to secrete more acid, especially after meals. The increased acid load damages the duodenal bulb, where patches of gastric-type metaplasia form; the organism colonises these and the inflamed mucosa ulcerates.",
      rule: "Antrum inflamed, brake lost, duodenum burned.",
    },
    q2: {
      kind: "recognition",
      stem: "A 35-year-old woman with dyspepsia has taken lansoprazole for six weeks with partial relief. Her urea breath test today is negative.",
      prompt: "Can infection be excluded? What should happen?",
      keyPoints: ["PPIs suppress bacterial load and urease activity", "False-negative result likely", "Stop the PPI for 2 weeks", "Repeat the breath or stool antigen test"],
      model: "No. Proton pump inhibitors reduce the number and urease activity of organisms without eradicating them, so the test may be falsely negative. Stop the PPI for two weeks (an antacid or alginate can cover symptoms) and repeat the test.",
      answerLabel: "False-negative test on a PPI",
      rule: "No PPI for 2 weeks, no antibiotics for 4.",
    },
    q3: {
      kind: "investigation",
      stem: "A 40-year-old man completed eradication therapy for a bleeding duodenal ulcer two months ago. He stopped his PPI three weeks ago and feels well.",
      lead: "Which test best confirms that the infection has been cleared?",
      options: [
        { text: "Carbon-13 urea breath test", why: "Correct. A non-invasive test of active infection, valid after the washout periods." },
        { text: "H. pylori serology", why: "Antibodies persist for months to years after cure.", errorType: "mechanism" },
        { text: "Full blood count", why: "Shows recovery from bleeding, not eradication.", errorType: "discrimination" },
        { text: "Repeat endoscopy with biopsy", why: "Not needed for a duodenal ulcer when a non-invasive test will answer the question.", errorType: "sequencing" },
        { text: "Serum gastrin", why: "Used when Zollinger-Ellison syndrome is suspected, not to check eradication.", errorType: "application" },
      ],
      correct: 0,
      explanation: "After a complicated ulcer, cure should be confirmed because persistent infection predicts recurrence and rebleeding. Serology cannot distinguish past from current infection.",
      rule: "Check cure with breath, not blood.",
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old woman with dyspepsia and no alarm features has a positive stool antigen test. She had anaphylaxis to penicillin as a child and has not taken a macrolide before.",
      lead: "Which regimen is most appropriate first line?",
      options: [
        { text: "PPI, clarithromycin and metronidazole for 7 days", why: "Correct. The standard triple regimen avoiding penicillin." },
        { text: "PPI, amoxicillin and clarithromycin for 7 days", why: "Contains a penicillin.", errorType: "application" },
        { text: "PPI alone for 8 weeks", why: "Relieves symptoms but leaves the infection.", errorType: "mechanism" },
        { text: "Clarithromycin alone for 14 days", why: "Single antibiotics fail and breed resistance.", errorType: "knowledge" },
        { text: "Ranitidine and an antacid", why: "Does not eradicate the organism.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Eradication needs acid suppression, which raises gastric pH and improves antibiotic activity, plus two antibiotics to prevent resistance.",
      rule: "Penicillin allergy: PPI, clarithromycin, metronidazole.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 62-year-old man has three months of new dyspepsia, has lost 5 kg and feels full after small meals. Haemoglobin is 98 g/L with a low ferritin.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Urgent upper gastrointestinal endoscopy", why: "Correct. Weight loss, early satiety and iron deficiency anaemia with new dyspepsia at this age suggest gastric cancer." },
        { text: "Urea breath test and treat if positive", why: "Test and treat is for dyspepsia without alarm features.", errorType: "threshold" },
        { text: "Four-week trial of a PPI", why: "May mask symptoms and delay a cancer diagnosis.", errorType: "sequencing" },
        { text: "Oral iron and review in three months", why: "Treats the result, not the cause, of blood loss.", errorType: "application" },
        { text: "Abdominal ultrasound", why: "Does not examine the gastric mucosa.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Alarm features take priority over non-invasive testing. H. pylori status can be established from biopsies.",
      rule: "Alarm features: scope first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Infection acquired in childhood by oral-oral or faecal-oral spread": { beginner: "Caught in childhood, usually within the family" },
    "Urease makes ammonia; flagella carry it into the mucus layer": { beginner: "It shields itself from acid and hides in the mucus" },
    "Positive urea breath test, stool antigen or biopsy urease test": { beginner: "A breath or stool test finds it" },
    "Chronic active gastritis": { beginner: "The stomach lining stays inflamed" },
    "Antral-predominant: less somatostatin, more gastrin, more acid": { beginner: "The brake on acid is lost" },
    "Peptic ulcer (duodenal or gastric): bleeding, perforation": { beginner: "An ulcer forms and can bleed or burst" },
    "Epigastric pain, dyspepsia, nausea": { beginner: "Pain high in the tummy, indigestion" },
    "Corpus gastritis: atrophy, low acid, intestinal metaplasia": { beginner: "Acid glands are slowly lost" },
    "Gastric adenocarcinoma and MALT lymphoma": { beginner: "A small raised risk of stomach cancer" },
  },
  enquiry: {
    opening: "Perhaps half of humanity carries this organism, and everyone who carries it has an inflamed stomach. Yet only a minority ever develop an ulcer, and far fewer a cancer.",
    questions: [
      {
        question: "Why does the same infection give one person a duodenal ulcer, another stomach cancer, and most people nothing?",
        status: "emerging",
        answer: {
          beginner: "It depends on the strain of bacterium, on the person's genes and on things like smoking and diet. Together these decide which part of the stomach is most inflamed, and that decides whether acid goes up or down.",
          student: "Strains carrying the cag pathogenicity island (CagA) and active forms of VacA cause more intense inflammation and carry higher ulcer and cancer risk. Host factors matter too: variants that increase pro-inflammatory, acid-suppressing cytokines such as interleukin-1 beta favour corpus gastritis, atrophy and cancer. Smoking, a high-salt diet and age at acquisition modify the outcome. The distribution of gastritis (antral versus corpus) is the common pathway that determines acid output.",
          advanced: "These associations are probabilistic and vary between populations: CagA-positive strains are near-universal in East Asia, so strain type discriminates poorly there, and genetic associations have not all replicated. No combination of bacterial and host markers yet predicts an individual's outcome well enough to guide who should be screened and treated, which is why prevention strategies rely on population risk and on staging atrophy rather than on typing the organism.",
        },
        discriminate: "Prospective cohorts typing both strain and host at infection and following gastritis distribution over decades would show which factors act before, rather than after, the pattern is set.",
        limits: "Most data are cross-sectional and from adults with established disease; the decades between childhood infection and outcome are largely unobserved.",
        claims: ["INF-HP-010"],
      },
    ],
  },
  sources: [S.cg184, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-HP-010", text: "Control of gastric acid by gastrin and somatostatin and mucosal defence; H. pylori microbiology, urease, motility, CagA and VacA; chronic gastritis; antral-predominant gastritis with hypergastrinaemia and duodenal ulcer versus corpus gastritis with atrophy, hypochlorhydria, intestinal metaplasia and cancer; MALT lymphoma; associations with iron and vitamin B12 deficiency and immune thrombocytopenia; clinical features and complications of peptic ulcer; the basis of the urea breath test and of false negatives; determinants of differing outcomes. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-HP-001", text: "NICE CG184: 2-week washout after PPI before breath or stool antigen test; test with carbon-13 urea breath test, stool antigen or locally validated laboratory serology; retest with breath test; no office-based serology. First-line eradication: 7-day twice-daily PPI, amoxicillin and clarithromycin or metronidazole (lowest acquisition cost, previous exposure); penicillin allergy: PPI, clarithromycin, metronidazole; gastroenterology advice if second-line fails. Gastric ulcer and H pylori: repeat endoscopy 6 to 8 weeks after beginning treatment; peptic ulcer and H pylori: retest 6 to 8 weeks after beginning treatment. Offer people with GORD a full-dose PPI for 4 or 8 weeks; if symptoms recur, the lowest dose possible; H2RA if inadequate response. Uninvestigated dyspepsia: full-dose PPI for 4 weeks and H pylori test and treat.", source: "nice-cg184", locator: "Recommendations 1.4.2 to 1.4.4, 1.6.2 to 1.6.5, 1.7.3, 1.7.4, 1.9.1 to 1.9.5 and 1.9.12", review: "unreviewed" },
    { id: "INF-HP-020", text: "Test and treat for dyspepsia without alarm features; carbon-13 urea breath test or stool antigen test after 2 weeks without a PPI and 4 weeks without antibiotics; limits of serology; urgent endoscopy criteria (dysphagia; age 55 or over with weight loss and upper abdominal pain, reflux or dyspepsia); 7-day twice-daily triple therapy with a PPI, amoxicillin and clarithromycin or metronidazole, and the penicillin-allergy regimen; regimen choice by previous antibiotic exposure; PPI continuation and repeat endoscopy for gastric ulcer; indications for retesting; second-line regimens and referral after failure. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
