import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyposplenism and splenectomy. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; vaccination and antibiotic points are flagged as unchecked and must be read against
 * the current UK immunisation guidance before use.
 */
export const hyposplenismSplenectomy: TopicPage = {
  slug: "hyposplenism-splenectomy",
  vignette: {
    text:
      "A 31-year-old man felt shivery at lunchtime and by early evening is in the emergency department, grey, confused and hypotensive, with a temperature of 39.6 degrees and a purple rash spreading over his trunk. His partner says he was completely well yesterday. He has a long scar in the upper abdomen from an operation after a motorcycle crash eight years ago. He takes no medicines and cannot remember having any vaccines since.",
    question: "Why has an infection overwhelmed a fit young man within hours?",
    reveal:
      "Overwhelming post-splenectomy infection. His spleen was removed after the crash. The spleen filters bacteria from the blood and makes the antibodies that tag capsule-coated bacteria such as pneumococcus; without it, these organisms multiply in the bloodstream unchecked. He needs immediate intravenous antibiotics and resuscitation. Vaccination, preventive antibiotics and a clear plan for fever would have lowered the risk.",
  },
  summary: {
    beginner:
      "The spleen is a blood filter and part of the immune system. People who have had it removed, or whose spleen no longer works, are at lifelong risk of sudden, severe blood infection from certain bacteria. Vaccines, preventive antibiotics and acting fast on any fever keep them safe.",
    student:
      "Hyposplenism follows splenectomy (trauma, immune thrombocytopenia, hereditary spherocytosis, staging or treatment of malignancy) or loss of function in sickle cell disease, coeliac disease, inflammatory bowel disease and after splenic infarction or irradiation. The risk is overwhelming post-splenectomy infection (OPSI) from encapsulated organisms: Streptococcus pneumoniae above all, Haemophilus influenzae type b and Neisseria meningitidis. Also severe malaria, babesiosis and Capnocytophaga canimorsus after dog bites. Film: Howell-Jolly bodies, target cells; platelets rise after splenectomy. Prevention: pneumococcal, meningococcal (ACWY and B), Haemophilus influenzae type b and annual influenza vaccines; prophylactic phenoxymethylpenicillin; an emergency antibiotic supply; an alert card; travel and bite advice.",
    advanced:
      "Risk is lifelong but highest in the first years after splenectomy, in young children, and when the indication was haematological malignancy or thalassaemia rather than trauma. After traumatic rupture, implanted splenic tissue (splenosis) may give partial function, which cannot be relied on. Polysaccharide antigens are handled poorly without splenic marginal zone B cells, which is why conjugate vaccines are preferred and why vaccine responses can still be incomplete.",
  },
  normal: {
    beginner: "The spleen sits under the left ribs. It removes worn-out red cells and stray particles from the blood, stores some platelets, and helps make antibodies against bacteria.",
    student:
      "Red pulp: macrophages remove aged red cells, pluck out inclusions and clear opsonised bacteria. White pulp and marginal zone: B cells produce IgM against polysaccharide capsules. The spleen pools about a third of circulating platelets.",
    advanced: "Poorly opsonised bacteria are cleared mainly by the spleen, whereas well-opsonised organisms can be cleared by the liver; this is why the non-immune host depends on the spleen most.",
  },
  keyPoints: [
    "No spleen: lifelong risk of overwhelming sepsis from encapsulated bacteria.",
    "Fever in an asplenic person is an emergency: antibiotics first.",
    "Vaccinate at least two weeks before planned splenectomy, or from two weeks after an emergency one.",
    "Howell-Jolly bodies on a film mean hyposplenism.",
    "Remember functional hyposplenism in sickle cell and coeliac disease.",
  ],
  mechanism: [
    {
      id: "loss",
      kind: "trigger",
      label: "Splenectomy or a spleen that no longer functions",
      why: {
        beginner: "The spleen has been taken out, or disease has scarred or shrunk it.",
        student: "Surgical: trauma, immune cytopenias, hereditary spherocytosis, tumours. Functional: sickle cell disease (autoinfarction), coeliac disease, inflammatory bowel disease, splenic irradiation or infarction.",
      },
      claims: ["HAEM-SPL-010"],
    },
    {
      id: "filter",
      kind: "process",
      label: "Blood is no longer filtered by splenic macrophages",
      from: [{ id: "loss", verb: "removes the red pulp, so", type: "causes" }],
      why: "Aged red cells, nuclear remnants and circulating bacteria that would have been removed stay in the blood.",
      claims: ["HAEM-SPL-010"],
    },
    {
      id: "film",
      kind: "lab",
      label: "Howell-Jolly bodies, target cells, raised platelet count",
      from: [{ id: "filter", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "Leftover specks stay inside red cells and platelets are no longer stored, so both show on a blood test.",
        student: "Howell-Jolly bodies are nuclear remnants. Thrombocytosis and a mild neutrophilia and lymphocytosis follow splenectomy; the platelet count usually settles over weeks to months.",
      },
      claims: ["HAEM-SPL-010"],
    },
    {
      id: "antibody",
      kind: "process",
      label: "Weak antibody response to bacterial capsules",
      from: [{ id: "loss", verb: "removes marginal zone B cells, giving", type: "causes" }],
      predict: "A capsule hides a bacterium from phagocytes unless antibody coats it. Which organisms will exploit the loss of this response?",
      why: {
        beginner: "The body is slow to make the antibodies that mark capsule-coated bacteria for destruction.",
        student: "IgM memory B cells of the marginal zone respond to polysaccharide antigens without T-cell help. Without them opsonisation of encapsulated bacteria is impaired.",
      },
      claims: ["HAEM-SPL-010"],
    },
    {
      id: "bacteraemia",
      kind: "process",
      label: "Encapsulated bacteria multiply in the bloodstream",
      from: [
        { id: "filter", verb: "allows", type: "causes" },
        { id: "antibody", verb: "allows", type: "causes" },
      ],
      why: "Pneumococcus causes most cases. Bacterial numbers in blood can become very high within hours.",
      claims: ["HAEM-SPL-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Fever, rigors and malaise, often with no clear focus",
      from: [{ id: "bacteraemia", verb: "first causes", type: "causes" }],
      why: "The onset looks like a minor viral illness, which is why patients and clinicians can be falsely reassured.",
      claims: ["HAEM-SPL-010"],
    },
    {
      id: "opsi",
      kind: "complication",
      label: "Overwhelming sepsis: shock, purpura, DIC, death within hours",
      from: [{ id: "bacteraemia", verb: "can progress within hours to", type: "risk" }],
      why: {
        beginner: "The infection can go from shivers to collapse in less than a day.",
        student: "Septic shock with disseminated intravascular coagulation (DIC), purpura fulminans and adrenal haemorrhage; mortality is high even with treatment.",
      },
      claims: ["HAEM-SPL-010"],
    },
    {
      id: "clot",
      kind: "complication",
      label: "Thrombosis after splenectomy",
      from: [{ id: "film", verb: "with a high platelet count carries a risk of", type: "risk" }],
      why: "Venous thrombosis, including portal and splenic vein thrombosis, is more frequent after splenectomy, particularly for haematological disease.",
      claims: ["HAEM-SPL-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Trauma splenectomy", "Splenectomy for blood disorders", "Sickle cell disease", "Coeliac disease", "Inflammatory bowel disease", "Splenic infarction"] },
    { label: "Organisms", items: ["Streptococcus pneumoniae", "Haemophilus influenzae type b", "Neisseria meningitidis", "Capnocytophaga canimorsus", "Malaria", "Babesia"] },
    { label: "Film", items: ["Howell-Jolly bodies", "Target cells", "Thrombocytosis"] },
    { label: "Prevention", items: ["Pneumococcal vaccine", "Meningococcal ACWY and B vaccines", "Hib vaccine", "Annual influenza vaccine", "Phenoxymethylpenicillin", "Emergency antibiotic supply", "Alert card", "Travel and bite advice"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever and shivering in someone with no spleen", node: "fever", presents: ["fever"] },
      { text: "Rapid deterioration with confusion or collapse", node: "opsi", presents: ["deteriorating-patient", "confusion-acute-and-chronic"] },
      { text: "No symptoms: found on a blood film or from the history", node: "film", presents: ["incidental-findings"] },
      { text: "Request for vaccine or travel advice", node: "loss", presents: ["vaccination"] },
    ],
    signs: [
      { text: "Left upper quadrant or midline abdominal scar", node: "loss" },
      { text: "Hypotension, tachycardia, cool peripheries", node: "opsi", presents: ["shock-presentation", "low-blood-pressure"] },
      { text: "Non-blanching purpuric rash", node: "opsi", presents: ["purpuric-petechial-rash"] },
    ],
    labs: [
      { text: "Howell-Jolly bodies and target cells on the film", node: "film" },
      { text: "Raised platelet count after splenectomy", node: "film" },
      { text: "Positive blood cultures, often pneumococcus", node: "bacteraemia" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History: splenectomy, sickle cell disease, coeliac disease, vaccines received, antibiotic prophylaxis, travel, animal bites",
        shows: {
          beginner: "Whether the person has no working spleen, and what protection they already have.",
          student: "Identifies the at-risk patient. An asplenic patient with fever is treated as septic whatever the initial appearance.",
        },
        node: "loss",
        claims: ["HAEM-SPL-020"],
      },
      { test: "In the febrile patient: blood cultures, full blood count, lactate, clotting screen, renal function, taken without delaying antibiotics", shows: "The organism, the severity and early DIC.", node: "bacteraemia", claims: ["HAEM-SPL-020"] },
    ],
    confirmatory: [
      { test: "Blood film", shows: "Howell-Jolly bodies confirm hyposplenism when the history is uncertain. After travel, thick and thin films for malaria.", node: "film", claims: ["HAEM-SPL-020"] },
    ],
    definitive: [
      { test: "Coeliac serology or haemoglobin analysis when hyposplenism is unexplained", shows: "The underlying cause of a non-functioning spleen.", node: "loss", claims: ["HAEM-SPL-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected sepsis in an asplenic patient: immediate broad-spectrum intravenous antibiotics, fluids and senior review; do not wait for results", claims: ["HAEM-SPL-020"] },
      { action: "If unwell at home with a fever: take the emergency antibiotic supply at once and seek urgent medical help", claims: ["HAEM-SPL-020"] },
    ],
    firstLine: [
      { action: "Vaccinate: pneumococcal, meningococcal ACWY and B, Haemophilus influenzae type b, and influenza every year, following the current UK immunisation schedule for asplenia", claims: ["HAEM-SPL-020"] },
      { action: "Time vaccines at least two weeks before an elective splenectomy, or from about two weeks after an emergency splenectomy", claims: ["HAEM-SPL-020"] },
      { action: "Offer prophylactic phenoxymethylpenicillin (a macrolide if penicillin-allergic), lifelong where accepted and with particular emphasis in children, in the first years after splenectomy and in those with impaired immunity", claims: ["HAEM-SPL-020"] },
    ],
    definitive: [
      { action: "Education, an alert card or bracelet, a record in the notes and a flag on the primary care record; give written advice on fever", claims: ["HAEM-SPL-020"] },
      { action: "Travel: strict malaria prevention and advice to avoid high-risk areas where possible; prompt antibiotics after dog and other animal bites", claims: ["HAEM-SPL-020"] },
    ],
    escalation: [
      { action: "Septic shock or DIC: critical care. After splenectomy with a very high platelet count or added thrombotic risk, discuss antiplatelet or anticoagulant prophylaxis with haematology", claims: ["HAEM-SPL-020"] },
    ],
  },
  reasoning: [
    { answer: "The spleen filters blood, removes old cells and bacteria, pools platelets and makes antibody to bacterial capsules." },
    { answer: "Without it, encapsulated bacteria are neither tagged with antibody nor filtered out." },
    { answer: "Bacteria multiply in the blood; a mild fever can become septic shock within hours." },
    { answer: "Usually silent. The dangerous presentation is fever in someone with a splenectomy scar or sickle cell disease." },
    { answer: "For fever and shock: meningococcal sepsis, other sepsis, malaria in a traveller. For Howell-Jolly bodies: surgical or functional hyposplenism." },
    { answer: "Any fever, rigors, a purpuric rash, or illness after travel or an animal bite." },
    { answer: "Prevent with vaccines, prophylactic antibiotics and education; treat any fever immediately with antibiotics." },
    { answer: "Penicillin allergy changes the prophylactic and emergency antibiotic; travel to a malarial area and animal bites need specific plans." },
  ],
  twist: {
    change: "The same man is instead seen in a planned clinic two weeks before an elective splenectomy for immune thrombocytopenia, and is well.",
    consequence: "This is the best moment for protection: give the vaccines now so that responses develop while the spleen is still present, and arrange prophylactic antibiotics, the emergency supply and the alert card before surgery.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why people without a spleen are especially vulnerable to pneumococcus and not equally to all bacteria.",
      prompt: "What does a capsule do, and what does the spleen contribute?",
      keyPoints: ["Polysaccharide capsule resists phagocytosis", "Antibody is needed to opsonise it", "Marginal zone B cells make that antibody", "Splenic macrophages clear poorly opsonised bacteria"],
      model: "A polysaccharide capsule prevents phagocytes from gripping the bacterium unless antibody and complement coat it. The spleen's marginal zone B cells produce antibody to polysaccharide antigens, and splenic macrophages are the main site where poorly opsonised bacteria are filtered from blood. Losing both lets encapsulated organisms multiply freely.",
      rule: "Capsule plus no spleen: no opsonin, no filter.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman who had a splenectomy for hereditary spherocytosis is bitten on the hand by a friend's dog. Two days later she has a fever and feels very unwell.",
      prompt: "Which organism is the particular concern, and what is needed?",
      keyPoints: ["Capnocytophaga canimorsus", "Found in dog saliva", "Fulminant sepsis in asplenic people", "Urgent antibiotics and hospital assessment"],
      model: "Capnocytophaga canimorsus from dog saliva can cause fulminant sepsis in people without a spleen. She needs urgent hospital assessment and intravenous antibiotics; asplenic patients should have prophylactic antibiotics promptly after any animal bite.",
      answerLabel: "Capnocytophaga sepsis after a dog bite",
      rule: "Asplenia and a bite: antibiotics straight away.",
    },
    q3: {
      kind: "management",
      stem: "A 45-year-old man is listed for elective splenectomy in six weeks.",
      lead: "When should his vaccines ideally be given?",
      options: [
        { text: "At least two weeks before the operation", why: "Correct. The spleen is still present to help the response." },
        { text: "On the morning of surgery", why: "Too late for a response to develop before the spleen is removed.", errorType: "threshold" },
        { text: "Only if he develops an infection afterwards", why: "Vaccines prevent, they do not treat.", errorType: "application" },
        { text: "One year after surgery", why: "Leaves him unprotected in the highest-risk period.", errorType: "sequencing" },
        { text: "They are not needed if he takes penicillin", why: "Prophylaxis and vaccination are used together.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Before elective surgery vaccinate ahead; after emergency surgery wait about two weeks for a better response.",
      rule: "Two weeks before, or two weeks after.",
    },
    q4: {
      kind: "management",
      stem: "A 20-year-old woman with a previous splenectomy telephones her surgery with a temperature of 38.5 degrees and shivering that began two hours ago. She has her emergency antibiotics at home.",
      lead: "What is the most appropriate advice?",
      options: [
        { text: "Take the antibiotics now and attend hospital urgently", why: "Correct. Early antibiotics and assessment save lives." },
        { text: "Take paracetamol and call back tomorrow if no better", why: "Overwhelming infection can kill within that time.", errorType: "application" },
        { text: "Book a routine appointment this week", why: "Fails to recognise an emergency.", errorType: "threshold" },
        { text: "Wait for a rash before taking antibiotics", why: "A rash is a late sign.", errorType: "sequencing" },
        { text: "Have a booster vaccine today", why: "Vaccination does not treat an acute infection.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Fever in an asplenic person is treated as sepsis until proven otherwise.",
      rule: "No spleen plus fever: antibiotics and hospital.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A blood film in a 50-year-old with weight loss and iron deficiency shows Howell-Jolly bodies. There is no abdominal scar.",
      lead: "Which underlying condition best explains both findings?",
      options: [
        { text: "Coeliac disease", why: "Correct. Causes malabsorption and splenic atrophy." },
        { text: "Hereditary spherocytosis", why: "The spleen is enlarged and active unless removed.", errorType: "mechanism" },
        { text: "Vitamin B12 deficiency", why: "Gives macrocytes and hypersegmented neutrophils.", errorType: "discrimination" },
        { text: "Glandular fever", why: "Causes splenomegaly and atypical lymphocytes.", errorType: "discrimination" },
        { text: "Portal hypertension", why: "Causes an enlarged, overactive spleen with low counts.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Functional hyposplenism in coeliac disease carries the same infection risk and merits the same vaccines.",
      rule: "Hyposplenic film with no scar: think coeliac or sickle.",
    },
  },
  levels: {
    "Splenectomy or a spleen that no longer functions": { beginner: "The spleen is missing or not working" },
    "Blood is no longer filtered by splenic macrophages": { beginner: "The blood filter is lost" },
    "Howell-Jolly bodies, target cells, raised platelet count": { beginner: "Tell-tale changes on a blood test" },
    "Weak antibody response to bacterial capsules": { beginner: "Fewer antibodies against coated bacteria" },
    "Encapsulated bacteria multiply in the bloodstream": { beginner: "Bacteria grow in the blood" },
    "Fever, rigors and malaise, often with no clear focus": { beginner: "Fever and shivering" },
    "Overwhelming sepsis: shock, purpura, DIC, death within hours": { beginner: "Life-threatening blood infection" },
    "Thrombosis after splenectomy": { beginner: "A higher chance of blood clots" },
  },
  enquiry: {
    opening: "Everyone without a spleen is offered a daily antibiotic, yet most will never have an overwhelming infection.",
    questions: [
      {
        question: "Should antibiotic prophylaxis after splenectomy be lifelong?",
        status: "debated",
        answer: {
          beginner: "Nobody is certain. The risk never fully goes away, but it is highest early on, and taking a tablet every day for decades is hard to keep up.",
          student: "The best evidence for penicillin prophylaxis comes from young children with sickle cell disease. For adults after splenectomy, advice rests largely on observational data and expert opinion, so recommendations weigh individual risk, adherence and resistance.",
          advanced: "Arguments for a limited course: risk falls with time, adherence is poor, and pneumococcal resistance to penicillin exists. Arguments for lifelong use: late cases continue to be reported decades after surgery and the illness is often fatal. Conjugate vaccines have changed the background risk, which makes older data harder to apply.",
        },
        discriminate: "Registry data linking prophylaxis use, vaccination status and infection rates over decades would show whether stopping is safe in lower-risk adults.",
        limits: "The event is rare, so a randomised trial in adults would need to be very large and is unlikely to be done.",
        claims: ["HAEM-SPL-010", "HAEM-SPL-020"],
      },
    ],
  },
  sources: [S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-SPL-010", text: "Functions of splenic red pulp, white pulp and marginal zone; causes of surgical and functional hyposplenism; film changes and post-splenectomy thrombocytosis; why encapsulated bacteria cause overwhelming infection; the organisms involved including Capnocytophaga, malaria and Babesia; the time course of risk; thrombosis after splenectomy; and the limits of the evidence on duration of prophylaxis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-SPL-020", text: "Immediate antibiotics for fever in asplenic patients, home emergency antibiotic supply, pneumococcal, meningococcal ACWY and B, Hib and annual influenza vaccination, timing at least two weeks before elective or about two weeks after emergency splenectomy, prophylactic phenoxymethylpenicillin with a macrolide alternative, alert card and record flag, malaria and animal bite advice, and investigation of unexplained hyposplenism. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
