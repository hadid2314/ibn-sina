import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Typhoid (enteric fever). Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching; investigation and management not yet checked against UK guidance.
 */
export const typhoid: TopicPage = {
  slug: "typhoid",
  vignette: {
    text:
      "A 27-year-old woman returned ten days ago from a month visiting family in Pakistan. For a week she has had a fever that has climbed a little higher each day, with a dull headache, a dry cough, abdominal discomfort and constipation. Her temperature is 39.6 °C and her pulse is 74 beats per minute. There are a few faint pink spots on her abdomen and the tip of the spleen is palpable. Three malaria films are negative.",
    question: "Why is the pulse slow for the height of the fever, and why does an infection caught from food cause constipation and a positive blood culture instead of simple diarrhoea?",
    reveal:
      "Enteric fever. The organism crosses the gut wall without causing much local inflammation, hides inside macrophages and spreads through blood and lymphoid tissue, so the illness is a bloodstream infection with fever, headache and a relative bradycardia. Blood cultures are taken, malaria is excluded, and empirical intravenous ceftriaxone is started because resistance to older oral agents is common in strains from South Asia. The case is notified.",
  },
  summary: {
    beginner:
      "Typhoid is a serious bloodstream infection caught by swallowing food or water contaminated with human sewage, mostly in countries without safe water. It causes a fever that builds over days, headache, tummy pain and often constipation before diarrhoea. Untreated, it can make holes in the bowel in the third week. Antibiotics cure it and a vaccine gives travellers partial protection.",
    student:
      "Enteric fever is caused by Salmonella enterica serovar Typhi (typhoid) and Paratyphi A, B and C (paratyphoid). Humans are the only reservoir; spread is faeco-oral. In the UK nearly all cases are imported, mainly from South Asia. Incubation about 1 to 3 weeks. Stepwise rising fever, headache, dry cough, abdominal pain, constipation then diarrhoea, relative bradycardia, rose spots, hepatosplenomegaly. Complications in the second to third week: ileal perforation and haemorrhage, encephalopathy, relapse, chronic gallbladder carriage. Diagnose by blood culture (bone marrow culture is most sensitive; stool and urine culture later). Always exclude malaria. Treat with intravenous ceftriaxone if severe or acquired in Asia pending sensitivities, or oral azithromycin for uncomplicated disease; notifiable.",
    advanced:
      "Unlike non-typhoidal salmonellae, S. Typhi evades neutrophil recruitment in the gut (the Vi capsule masks its lipopolysaccharide), so it invades silently and disseminates within mononuclear phagocytes. Late intestinal complications arise at Peyer's patches when bile reseeds sensitised lymphoid tissue. Fever typically takes several days to settle even on effective therapy. Fluoroquinolone non-susceptibility is widespread in South Asia and extensively drug-resistant strains, susceptible only to azithromycin and carbapenems, have emerged in Pakistan. Serological (Widal) testing is unreliable.",
  },
  normal: {
    beginner: "Stomach acid kills most swallowed germs. Patches of immune tissue in the wall of the small bowel sample what passes by and normally deal with invaders.",
    student:
      "Gastric acid, bile, mucus, secretory IgA and resident flora limit enteric pathogens. M cells over Peyer's patches in the terminal ileum transport antigen to underlying macrophages and lymphocytes.",
    advanced: "The same sampling route is exploited by invasive organisms; killing inside macrophages depends on interferon-gamma-driven activation.",
  },
  keyPoints: [
    "Fever in a returning traveller: exclude malaria first, then think enteric fever.",
    "Stepwise fever, headache, constipation, relative bradycardia, rose spots.",
    "Blood culture is the key test; send several before antibiotics.",
    "Ceftriaxone empirically for severe disease or infection acquired in Asia.",
    "Perforation and bleeding from the ileum in the third week; chronic carriers harbour the organism in the gallbladder.",
  ],
  mechanism: [
    {
      id: "ingest",
      kind: "trigger",
      label: "Swallowing food or water contaminated by human faeces",
      why: {
        beginner: "The germ lives only in people. It reaches others through sewage in water or from the hands of someone carrying it who prepares food.",
        student: "Travel to endemic areas, especially visiting friends and relatives in South Asia. Reduced gastric acid lowers the infective dose.",
      },
      claims: ["INF-TYP-010"],
    },
    {
      id: "invade",
      kind: "process",
      label: "Invasion through M cells of ileal Peyer's patches",
      from: [{ id: "ingest", verb: "allows organisms to survive acid and begin", type: "causes" }],
      why: {
        beginner: "The germs slip through the bowel wall at the immune patches without setting off much local alarm.",
        student: "Little neutrophil response at the mucosa, so early diarrhoea is not prominent, in contrast to non-typhoidal Salmonella gastroenteritis.",
      },
      claims: ["INF-TYP-010"],
    },
    {
      id: "macrophage",
      kind: "process",
      label: "Survival and multiplication inside macrophages",
      from: [{ id: "invade", verb: "is followed by uptake and", type: "causes" }],
      predict: "If the organism spends one to three weeks multiplying silently inside macrophages before reaching the blood, when would you expect symptoms to start after travel?",
      why: {
        beginner: "Scavenger cells swallow the germs but cannot kill them, and carry them to the lymph glands, liver, spleen and bone marrow.",
        student: "Spread via mesenteric nodes and thoracic duct to the reticuloendothelial system during the incubation period.",
      },
      claims: ["INF-TYP-010"],
    },
    {
      id: "bacteraemia",
      kind: "process",
      label: "Sustained bacteraemia and cytokine release",
      from: [{ id: "macrophage", verb: "ends with release of organisms, giving", type: "causes" }],
      why: {
        beginner: "The germs spill into the blood, and the illness begins.",
        student: "Secondary bacteraemia marks the onset of symptoms and seeds the gallbladder, from which bile carries organisms back to the gut.",
      },
      claims: ["INF-TYP-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Stepwise fever, headache, dry cough, abdominal pain, constipation",
      from: [{ id: "bacteraemia", verb: "causes", type: "causes" }],
      why: {
        beginner: "The fever climbs over several days with a headache and feeling very unwell. The bowel is often sluggish at first; diarrhoea may come later.",
        student: "Non-specific early; constipation is common in adults early on, with 'pea-soup' diarrhoea later. Confusion or apathy may develop in severe disease.",
      },
      claims: ["INF-TYP-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Relative bradycardia, rose spots, hepatosplenomegaly",
      from: [{ id: "bacteraemia", verb: "is seen as", type: "reveals" }],
      why: "Pulse slower than expected for the temperature (Faget sign); sparse blanching pink macules on the trunk (bacterial emboli) in a minority, harder to see on darker skin; enlarged liver and spleen from reticuloendothelial hyperplasia.",
      claims: ["INF-TYP-010"],
    },
    {
      id: "culture",
      kind: "lab",
      label: "Positive blood culture; normal or low white cell count",
      from: [{ id: "bacteraemia", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "The germ can be grown from a blood sample. The white cell count is often not raised, which is unusual for a bacterial infection.",
        student: "Blood culture yield is highest in the first week and falls with prior antibiotics; bone marrow culture remains positive longer. Mildly raised transaminases, leucopenia or normal count, raised CRP.",
      },
      claims: ["INF-TYP-020"],
    },
    {
      id: "perforation",
      kind: "complication",
      label: "Ileal ulceration: perforation and haemorrhage",
      from: [{ id: "bacteraemia", verb: "reseeds Peyer's patches through bile, causing necrosis and", type: "risk" }],
      why: {
        beginner: "In the third week the inflamed immune patches in the bowel can break down, causing bleeding or a hole in the bowel.",
        student: "Hyperplasia then necrosis of Peyer's patches in the terminal ileum; presents with sudden worsening pain, peritonism, falling blood pressure or rectal bleeding.",
      },
      claims: ["INF-TYP-010"],
    },
    {
      id: "carrier",
      kind: "complication",
      label: "Chronic gallbladder carriage and relapse",
      from: [{ id: "bacteraemia", verb: "seeds the biliary tract, leading to", type: "risk" }],
      why: "A small proportion excrete the organism in stool for more than a year, especially with gallstones; they are the reservoir for onward spread. Relapse can follow apparently successful treatment.",
      claims: ["INF-TYP-010"],
    },
  ],
  mindMap: [
    { label: "Organisms", items: ["Salmonella Typhi", "Salmonella Paratyphi A, B, C", "Human-only reservoir", "Faeco-oral spread"] },
    { label: "Features", items: ["Stepwise fever", "Headache", "Dry cough", "Constipation then diarrhoea", "Relative bradycardia", "Rose spots", "Splenomegaly"] },
    { label: "Complications", items: ["Ileal perforation", "Gastrointestinal haemorrhage", "Encephalopathy", "Myocarditis", "Osteomyelitis", "Relapse", "Chronic carriage"] },
    { label: "Fever after travel", items: ["Malaria", "Dengue", "Viral hepatitis", "Rickettsial infection", "Amoebic liver abscess", "Acute HIV"] },
    { label: "Management", items: ["Blood cultures", "Ceftriaxone", "Azithromycin", "Notification", "Stool clearance for risk groups", "Vaccination and food hygiene"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever rising over several days after travel", node: "fever", presents: ["fever"], claims: ["INF-TYP-010"] },
      { text: "Headache, malaise, dry cough", node: "fever", presents: ["headache", "cough"] },
      { text: "Abdominal pain; constipation early, diarrhoea later", node: "fever", presents: ["abdominal-pain", "constipation-presentation", "diarrhoea"] },
      { text: "Confusion or apathy in severe disease", node: "bacteraemia", presents: ["confusion-acute-and-chronic"] },
      { text: "Sudden severe abdominal pain or rectal bleeding in the third week", node: "perforation", presents: ["bleeding-per-rectum"] },
    ],
    signs: [
      { text: "Pulse slow relative to the fever", node: "signs" },
      { text: "Rose spots on the trunk", node: "signs", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Hepatosplenomegaly and diffuse abdominal tenderness", node: "signs", presents: ["organomegaly"] },
      { text: "Peritonism and shock if perforated", node: "perforation", presents: ["deteriorating-patient"] },
    ],
    labs: [
      { text: "Blood culture grows Salmonella Typhi or Paratyphi", node: "culture", claims: ["INF-TYP-020"] },
      { text: "Normal or low white cell count, raised CRP, mildly raised transaminases", node: "culture" },
      { text: "Malaria films and antigen test negative", node: "culture", claims: ["INF-TYP-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Malaria blood films and rapid antigen test",
        shows: {
          beginner: "Malaria is the most dangerous cause of fever after travel to the tropics and has to be ruled out first.",
          student: "Every febrile traveller from a malarious area is tested for malaria urgently, whatever else is suspected.",
        },
        node: "fever",
        claims: ["INF-TYP-020"],
      },
      {
        test: "Blood cultures (more than one set, before antibiotics), full blood count, CRP, liver and renal function",
        shows: "Culture gives the diagnosis and sensitivities. A normal or low white cell count with a high fever is a clue.",
        node: "culture",
        claims: ["INF-TYP-020"],
      },
    ],
    confirmatory: [
      {
        test: "Stool and urine culture",
        shows: "More often positive from the second week; also used after recovery to detect continued excretion.",
        node: "carrier",
        claims: ["INF-TYP-020"],
      },
    ],
    definitive: [
      {
        test: "Bone marrow culture",
        shows: "The most sensitive test, useful when cultures are negative after prior antibiotics; rarely needed.",
        node: "macrophage",
        claims: ["INF-TYP-020"],
      },
      {
        test: "Erect chest X-ray or CT of the abdomen if perforation is suspected",
        shows: "Free intraperitoneal gas.",
        node: "perforation",
        claims: ["INF-TYP-020"],
      },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for sepsis and complications; fluids and supportive care; take cultures and start empirical antibiotics without waiting for results in an unwell traveller", claims: ["INF-TYP-020"] },
      { action: "Discuss with infectious diseases or microbiology and notify the health protection team urgently by telephone (enteric fever is an urgent notifiable disease)", claims: ["INF-TYP-001"] },
    ],
    firstLine: [
      { action: "Intravenous ceftriaxone for severe or complicated disease and for infection acquired in Asia, pending sensitivities", claims: ["INF-TYP-020"] },
      { action: "Oral azithromycin for uncomplicated disease or as a step-down; a fluoroquinolone only when the isolate is known to be sensitive", claims: ["INF-TYP-020"] },
    ],
    definitive: [
      { action: "Tailor to sensitivities and complete the course; warn that fever often takes several days to settle and that relapse can occur", claims: ["INF-TYP-020"] },
      { action: "Enteric precautions and hand hygiene; exclusion from work and clearance stool samples for food handlers and other risk groups as directed by the health protection team", claims: ["INF-TYP-020"] },
      { action: "Prevention for travellers: food and water hygiene and typhoid vaccine (partial protection, none against paratyphoid)", claims: ["INF-TYP-020"] },
    ],
    escalation: [
      { action: "Suspected perforation or major bleeding: resuscitate, broaden antibiotic cover and obtain urgent surgical review", claims: ["INF-TYP-020"] },
      { action: "Suspected extensively drug-resistant infection (for example acquired in Pakistan and not responding): specialist advice on a carbapenem or azithromycin", claims: ["INF-TYP-020"] },
      { action: "Chronic carriage: prolonged antibiotics guided by a specialist; cholecystectomy considered if gallstones", claims: ["INF-TYP-020"] },
    ],
  },
  reasoning: [
    { answer: "Gastric acid and gut defences stop most swallowed organisms; Peyer's patches sample the lumen and macrophages kill what crosses." },
    { answer: "A human-adapted Salmonella crosses at Peyer's patches without provoking local inflammation, survives in macrophages and spreads through the reticuloendothelial system into the blood." },
    { answer: "Sustained bacteraemia gives fever and systemic illness; reseeding of Peyer's patches causes ulceration with bleeding or perforation; gallbladder seeding gives carriage." },
    { answer: "A returning traveller with rising fever, headache, abdominal symptoms, constipation, a relatively slow pulse and sometimes rose spots and a palpable spleen." },
    { answer: "Malaria above all; dengue, viral hepatitis, rickettsial infection, amoebic liver abscess, tuberculosis, acute HIV, and ordinary infections such as pneumonia or urinary infection." },
    { answer: "Sudden abdominal pain or peritonism, rectal bleeding, shock, or altered consciousness, typically in the second or third week." },
    { answer: "Culture first, then empirical treatment chosen by where the infection was acquired because resistance varies by region; narrow when sensitivities return; protect the public by notification and hygiene." },
    { answer: "Sensitivities, region of travel, severity, failure of fever to settle, complications, and whether the patient works with food or vulnerable people." },
  ],
  twist: {
    change: "On day five of treatment, while her fever is settling, she develops sudden severe lower abdominal pain. Her abdomen is rigid and her blood pressure falls.",
    consequence: "Ileal perforation, which can occur even as the bacteraemia is being controlled because it follows necrosis of Peyer's patches. She needs resuscitation, broader antibiotic cover for bowel flora and urgent surgical assessment.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why enteric fever presents as a prolonged fever with a positive blood culture, whereas non-typhoidal Salmonella usually causes brief diarrhoea.",
      prompt: "What happens at the gut wall in each?",
      keyPoints: ["Non-typhoidal strains provoke neutrophil inflammation in the mucosa: diarrhoea, infection contained", "S. Typhi crosses Peyer's patches with little local inflammation", "Survives in macrophages and spreads through reticuloendothelial tissue", "Sustained bacteraemia causes systemic illness after an incubation of one to three weeks"],
      model: "Non-typhoidal salmonellae trigger a brisk neutrophil response in the gut wall, which causes inflammatory diarrhoea but usually confines the infection. S. Typhi evades that response, crosses at Peyer's patches, survives inside macrophages and is carried to nodes, liver, spleen and marrow. After one to three weeks it spills into the blood, so the illness is a sustained bacteraemia with fever and few early bowel symptoms.",
      rule: "Typhoid is a bloodstream infection that enters through the gut.",
    },
    q2: {
      kind: "recognition",
      stem: "A man back from India two weeks ago has seven days of rising fever, headache and constipation. Temperature 39.5 °C, pulse 70 beats per minute, a palpable spleen and a few pink macules on the abdomen. Malaria tests are negative.",
      prompt: "What is the likely diagnosis and the key test?",
      keyPoints: ["Travel to South Asia", "Stepwise fever with relative bradycardia", "Rose spots and splenomegaly", "Blood cultures"],
      model: "Enteric fever (typhoid or paratyphoid). Take blood cultures before antibiotics and start empirical treatment.",
      answerLabel: "Enteric fever; blood cultures",
      rule: "High fever, slow pulse, back from Asia.",
    },
    q3: {
      kind: "investigation",
      stem: "A 30-year-old has had fever for five days after returning from Bangladesh. Malaria tests are negative and enteric fever is suspected. She has taken no antibiotics.",
      lead: "Which investigation is most likely to confirm the diagnosis now?",
      options: [
        { text: "Blood culture", why: "Correct. Yield is highest in the first week of illness and it provides sensitivities." },
        { text: "Stool culture", why: "More often positive later in the illness; a negative early result does not exclude it.", errorType: "sequencing" },
        { text: "Widal serology", why: "Unreliable: cross-reactions, prior vaccination and exposure limit its value.", errorType: "knowledge" },
        { text: "Bone marrow culture", why: "Most sensitive but invasive; reserved for when other cultures are negative.", errorType: "application" },
        { text: "Abdominal ultrasound", why: "May show a large spleen but cannot identify the organism.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Blood cultures in week one; stool and urine later; marrow if pre-treated and negative.",
      rule: "Blood first, stool later.",
    },
    q4: {
      kind: "management",
      stem: "A woman with fever, vomiting and confusion after a trip to Pakistan has Gram-negative rods in her blood cultures. Sensitivities are awaited.",
      lead: "Which empirical antibiotic is most appropriate?",
      options: [
        { text: "Intravenous ceftriaxone", why: "Correct. The usual empirical choice for severe disease acquired in Asia; specialist advice is sought because extensively resistant strains exist in Pakistan." },
        { text: "Oral ciprofloxacin", why: "Fluoroquinolone resistance is widespread in South Asia; used only if the isolate is sensitive.", errorType: "application" },
        { text: "Oral amoxicillin", why: "Multidrug resistance to older first-line agents is common, and she cannot take oral treatment reliably.", errorType: "knowledge" },
        { text: "Oral metronidazole", why: "Active against anaerobes and protozoa, not Salmonella.", errorType: "mechanism" },
        { text: "No antibiotic until sensitivities are available", why: "Delay in severe bacteraemia risks complications and death.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Choose empirical therapy by region of acquisition and severity, then tailor.",
      rule: "Asia-acquired or severe: ceftriaxone, then sensitivities.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A traveller has returned from rural West Africa with five days of fever, headache and vomiting. Which diagnosis must be excluded first?",
      lead: "Choose one.",
      options: [
        { text: "Falciparum malaria", why: "Correct. It is common, can kill within hours to days and is excluded urgently in every febrile traveller from a malarious area." },
        { text: "Enteric fever", why: "Possible and tested for with blood cultures, but malaria is more common from sub-Saharan Africa and more rapidly fatal.", errorType: "sequencing" },
        { text: "Dengue", why: "Possible, but treatment is supportive and it does not take priority over malaria testing.", errorType: "sequencing" },
        { text: "Hepatitis A", why: "Usually presents with jaundice after a prodrome and is rarely rapidly fatal.", errorType: "discrimination" },
        { text: "Traveller's diarrhoea", why: "Does not explain a sustained fever with headache and no diarrhoea.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Fever in a returning traveller is malaria until proven otherwise; enteric fever is the leading bacterial cause from South Asia.",
      rule: "Travel fever: malaria first.",
      safetyCritical: true,
    },
  },
  levels: {
    "Swallowing food or water contaminated by human faeces": { beginner: "Swallowing contaminated food or water" },
    "Invasion through M cells of ileal Peyer's patches": { beginner: "Germs slip through the bowel wall" },
    "Survival and multiplication inside macrophages": { beginner: "Germs hide and multiply inside scavenger cells" },
    "Sustained bacteraemia and cytokine release": { beginner: "Germs spill into the blood" },
    "Stepwise fever, headache, dry cough, abdominal pain, constipation": { beginner: "Climbing fever, headache, tummy pain, constipation" },
    "Relative bradycardia, rose spots, hepatosplenomegaly": { beginner: "Slow pulse, pink spots, big spleen" },
    "Positive blood culture; normal or low white cell count": { beginner: "The germ grows from a blood sample" },
    "Ileal ulceration: perforation and haemorrhage": { beginner: "Bleeding or a hole in the bowel" },
    "Chronic gallbladder carriage and relapse": { beginner: "Some people carry it in the gallbladder" },
  },
  enquiry: {
    opening: "A fever of 39.6 °C would normally drive the pulse well above 100. In this illness it often does not.",
    questions: [
      {
        question: "Why is the pulse slow relative to the fever in typhoid?",
        status: "unknown",
        answer: {
          beginner: "Nobody knows for certain. It is a useful clue at the bedside, but it is not always present and it happens in a few other infections too.",
          student: "Relative bradycardia is described in typhoid and in other infections with intracellular organisms (for example Legionella and some rickettsial and viral infections). The mechanism is not established, and it is neither sensitive nor specific.",
          advanced: "Proposed explanations include a direct effect of the organism or its products on the sinoatrial node, altered vagal tone and particular cytokine profiles. None has been demonstrated convincingly, and definitions of the sign differ between studies.",
        },
        discriminate: "Do heart-rate variability and cytokine measurements differ between febrile patients with and without the sign when matched for temperature?",
        limits: "Beta-blockers, age, athletic fitness and conduction disease all confound the sign.",
        claims: ["INF-TYP-010"],
      },
    ],
  },
  sources: [S.ukhsaNotifiable, S.ukGuidance, S.textbook],
  claims: [
    { id: "INF-TYP-010", text: "Salmonella Typhi and Paratyphi as human-restricted faeco-orally spread organisms; invasion at Peyer's patches with little mucosal inflammation, survival in macrophages, reticuloendothelial spread and sustained bacteraemia; incubation of about one to three weeks; clinical features including stepwise fever, constipation, relative bradycardia, rose spots and hepatosplenomegaly; ileal perforation and haemorrhage in the second to third week, relapse and gallbladder carriage; the uncertain mechanism of relative bradycardia. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "INF-TYP-001", text: "In England, registered medical practitioners must report any suspected notifiable disease to UKHSA without waiting for laboratory confirmation: urgent diseases by telephone to the local health protection team within 24 hours, and all cases through the online service within 3 days. Urgent examples include acute meningitis, meningococcal septicaemia, measles, acute infectious hepatitis, enteric fever, infectious bloody diarrhoea, HUS, invasive group A streptococcal disease, Legionnaires disease, diphtheria, mpox and viral haemorrhagic fever; routine examples include chickenpox, mumps, rubella, scarlet fever, COVID-19, CJD, leprosy and acute encephalitis (TB, malaria and tetanus become urgent in stated situations; whooping cough is urgent in the acute phase). Confidential patient information can be shared without consent for this purpose.", source: "ukhsa-notifiable-diseases", locator: "How to report; Diseases you must report; Why you must report", review: "unreviewed" },
    { id: "INF-TYP-020", text: "Urgent malaria testing in febrile travellers; blood cultures before antibiotics with highest yield in the first week, stool and urine culture later, bone marrow culture as the most sensitive test and the unreliability of Widal serology; empirical intravenous ceftriaxone for severe or Asia-acquired infection, oral azithromycin for uncomplicated disease, fluoroquinolones only if sensitive, and specialist advice for extensively drug-resistant strains; notification, enteric precautions and stool clearance for risk groups; surgical review for perforation; management of chronic carriage; traveller vaccination and hygiene advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
