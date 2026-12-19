import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Haemoglobinopathies: sickle cell disease as the worked mechanism, with the thalassaemias alongside.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and management points are
 * flagged as unchecked.
 */
export const haemoglobinopathies: TopicPage = {
  slug: "haemoglobinopathies",
  vignette: {
    text:
      "A 9-year-old boy whose parents were born in Nigeria is brought to the emergency department crying with severe pain in both thighs and his lower back. It began a few hours after a school swimming lesson in a cold pool. He has had similar episodes before. The whites of his eyes are yellow. Haemoglobin is 72 g/L and the reticulocyte count is high. His oxygen saturation is normal.",
    question: "Why would a cold swim bring on bone pain, and why is he anaemic and jaundiced between episodes?",
    reveal:
      "Sickle cell disease with a painful vaso-occlusive crisis. His haemoglobin stiffens into rods when it gives up oxygen, bending red cells into rigid sickles that jam in small vessels; cold and dehydration make this more likely. The damaged cells are destroyed early, which explains the lifelong anaemia and jaundice. He needs strong pain relief quickly, fluids, and a careful watch for infection and chest complications.",
  },
  summary: {
    beginner:
      "Haemoglobinopathies are inherited conditions in which the red oxygen-carrying protein is built wrongly or in too small an amount. In sickle cell disease the red cells turn stiff and curved, block small vessels and cause severe pain. In thalassaemia too little haemoglobin is made, causing anaemia that ranges from unnoticeable to life-threatening.",
    student:
      "Sickle cell disease is autosomal recessive: a beta-globin variant gives haemoglobin S (HbS), which polymerises when deoxygenated. Features: chronic haemolytic anaemia, painful vaso-occlusive crises, acute chest syndrome, stroke, splenic sequestration in young children, aplastic crisis with parvovirus B19, and functional hyposplenism with risk of pneumococcal sepsis. Symptoms begin after about six months as fetal haemoglobin (HbF) falls. Carriers (sickle cell trait) are well. Thalassaemias are reduced synthesis of alpha or beta globin chains: trait gives a microcytosis out of proportion to mild anaemia with normal ferritin; beta thalassaemia major gives severe transfusion-dependent anaemia from infancy, with iron overload needing chelation. Diagnosis is by haemoglobin analysis (high-performance liquid chromatography or electrophoresis). The UK screens in pregnancy and in the newborn blood spot.",
    advanced:
      "Vaso-occlusion is not simple mechanical blockage: sickled and haemolysed cells activate endothelium, leucocytes and platelets, and free haemoglobin scavenges nitric oxide, so the disease behaves as a chronic inflammatory vasculopathy. In thalassaemia the harm comes mainly from the unpaired excess chains, which precipitate and destroy precursors in the marrow (ineffective erythropoiesis); this drives marrow expansion and increased iron absorption even without transfusion. Severity is modified by co-inherited alpha thalassaemia and by persistent HbF.",
  },
  normal: {
    beginner: "Adult haemoglobin is made of four protein chains, two of one kind and two of another, each holding iron that carries oxygen. Red cells are soft and squeeze easily through the smallest vessels.",
    student:
      "Adult haemoglobin (HbA) is two alpha and two beta chains. Fetal haemoglobin (HbF) is two alpha and two gamma chains and is replaced by HbA over the first months of life. HbA2 (two alpha, two delta) is a minor component. There are four alpha-globin genes and two beta-globin genes.",
    advanced: "Balanced production of alpha and non-alpha chains is essential; an excess of either is toxic to the developing red cell.",
  },
  keyPoints: [
    "Sickle cell disease: HbS polymerises when deoxygenated.",
    "A painful crisis needs strong analgesia promptly; do not wait for tests.",
    "Chest pain, breathlessness or falling saturations in sickle cell disease: acute chest syndrome.",
    "Fever in sickle cell disease is an emergency because the spleen does not work.",
    "Microcytosis with normal ferritin and a high red cell count: thalassaemia trait, not iron deficiency.",
  ],
  mechanism: [
    {
      id: "gene",
      kind: "trigger",
      label: "Two copies of the sickle beta-globin gene are inherited",
      why: {
        beginner: "One altered gene from each parent means all the adult haemoglobin made is the sickle type.",
        student: "A single amino acid substitution in the beta chain (valine for glutamic acid at position 6) produces HbS. Compound states such as HbSC and HbS with beta thalassaemia also cause disease.",
      },
      claims: ["HAEM-HBP-010"],
    },
    {
      id: "polymer",
      kind: "process",
      label: "Haemoglobin S polymerises when it gives up oxygen",
      from: [{ id: "gene", verb: "produces haemoglobin that, when deoxygenated,", type: "causes" }],
      predict: "Polymerisation depends on HbS concentration and on time spent without oxygen. What would cold, dehydration or hypoxia do?",
      why: {
        beginner: "Without oxygen the sickle haemoglobin sticks together in long stiff rods.",
        student: "Hypoxia, acidosis, dehydration (higher cell haemoglobin concentration), cold (slower transit) and infection all promote polymerisation. HbF interferes with it.",
      },
      claims: ["HAEM-HBP-010"],
    },
    {
      id: "sickle",
      kind: "process",
      label: "Red cells become rigid and sickle-shaped",
      from: [{ id: "polymer", verb: "distorts the cell, so", type: "causes" }],
      why: "Sickling is reversible at first; after repeated cycles the membrane is damaged and the cell stays sickled.",
      claims: ["HAEM-HBP-010"],
    },
    {
      id: "block",
      kind: "process",
      label: "Small vessels are blocked and tissue becomes ischaemic",
      from: [{ id: "sickle", verb: "stick to vessel walls and obstruct flow, so", type: "causes" }],
      why: {
        beginner: "Stiff cells jam in tiny vessels and the tissue beyond is starved of oxygen, which makes more cells sickle.",
        student: "Adhesion to activated endothelium and trapping of rigid cells cause ischaemia and infarction, most often in bone marrow.",
      },
      claims: ["HAEM-HBP-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Severe bone pain: the vaso-occlusive crisis",
      from: [{ id: "block", verb: "in bone causes", type: "causes" }],
      why: "Pain is typically in the limbs, back, chest or abdomen and may have no visible sign. In infants it affects the small bones of the hands and feet (dactylitis).",
      claims: ["HAEM-HBP-010"],
    },
    {
      id: "haemolysis",
      kind: "process",
      label: "Damaged cells are destroyed early: chronic haemolysis",
      from: [{ id: "sickle", verb: "shortens red cell survival, causing", type: "causes" }],
      why: {
        beginner: "Sickled cells last only a few weeks, not the usual four months, so the marrow can never quite keep up.",
        student: "Red cell survival is greatly shortened. Parvovirus B19 briefly stops production and causes a sudden fall in haemoglobin with a low reticulocyte count (aplastic crisis).",
      },
      claims: ["HAEM-HBP-010"],
    },
    {
      id: "bloods",
      kind: "lab",
      label: "Low haemoglobin, high reticulocytes, raised bilirubin, sickle cells on the film",
      from: [{ id: "haemolysis", verb: "is shown by", type: "reveals" }],
      why: "Steady-state haemoglobin is low but well tolerated; know the patient's baseline. Pigment gallstones follow from the bilirubin load.",
      claims: ["HAEM-HBP-010"],
    },
    {
      id: "chest",
      kind: "complication",
      label: "Acute chest syndrome and stroke",
      from: [{ id: "block", verb: "in lung or brain causes", type: "risk" }],
      why: {
        beginner: "Blockage in the lungs causes chest pain and low oxygen, which makes still more cells sickle. Blockage in the brain causes a stroke, even in a child.",
        student: "Acute chest syndrome: chest pain, fever, hypoxia and new pulmonary infiltrates, from infection, fat embolism or in situ sickling. It is a leading cause of death.",
      },
      claims: ["HAEM-HBP-010"],
    },
    {
      id: "spleen",
      kind: "complication",
      label: "Splenic infarction, hyposplenism and overwhelming infection",
      from: [{ id: "block", verb: "in the spleen causes", type: "risk" }],
      why: "The spleen is damaged in early childhood. Young children can also pool blood in it suddenly (sequestration crisis), with a rapidly enlarging spleen and shock.",
      claims: ["HAEM-HBP-010"],
    },
  ],
  mindMap: [
    { label: "Sickle crises", items: ["Painful vaso-occlusive crisis", "Acute chest syndrome", "Splenic sequestration", "Aplastic crisis", "Stroke", "Priapism"] },
    { label: "Long-term sickle complications", items: ["Hyposplenism", "Gallstones", "Avascular necrosis of the hip", "Retinopathy", "Chronic kidney disease", "Leg ulcers", "Pulmonary hypertension"] },
    { label: "Thalassaemias", items: ["Beta thalassaemia trait", "Beta thalassaemia major", "Alpha thalassaemia trait", "Haemoglobin H disease", "Hb Barts hydrops fetalis"] },
    { label: "Tests", items: ["Full blood count and film", "Reticulocyte count", "Ferritin", "Haemoglobin analysis", "Newborn blood spot", "Antenatal screening"] },
    { label: "Treatments", items: ["Analgesia", "Hydroxycarbamide", "Penicillin prophylaxis", "Vaccination", "Folic acid", "Transfusion", "Iron chelation", "Stem cell transplant"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe pain in limbs, back, chest or abdomen", node: "pain", presents: ["bone-pain", "pain-management-acute-and-chronic"] },
      { text: "Tiredness and reduced exercise tolerance", node: "haemolysis", presents: ["fatigue", "anaemia-presentation"] },
      { text: "Chest pain, cough or breathlessness", node: "chest", presents: ["chest-pain", "breathlessness"] },
      { text: "Fever", node: "spleen", presents: ["fever", "the-sick-child"] },
      { text: "Sudden weakness or speech disturbance", node: "chest", presents: ["limb-weakness"] },
    ],
    signs: [
      { text: "Pallor and jaundice", node: "haemolysis", presents: ["pallor-of-the-skin-and-conjunctiva", "jaundice"] },
      { text: "Swollen painful fingers or toes in an infant", node: "pain" },
      { text: "Rapidly enlarging spleen with shock in a young child", node: "spleen", presents: ["organomegaly", "shock-presentation"] },
      { text: "In untreated thalassaemia major: poor growth, frontal bossing, hepatosplenomegaly", node: "gene", presents: ["faltering-growth-failure-to-thrive-presentation"] },
    ],
    labs: [
      { text: "Low haemoglobin with raised reticulocytes and unconjugated bilirubin", node: "bloods" },
      { text: "Sickle cells, target cells and Howell-Jolly bodies on the film", node: "bloods" },
      { text: "Thalassaemia trait: low MCV, high red cell count, normal ferritin, raised HbA2 in beta trait", node: "gene" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count, reticulocyte count and blood film, compared with the patient's baseline",
        shows: {
          beginner: "How anaemic the person is compared with their usual level, and whether the marrow is still responding.",
          student: "A fall from baseline with high reticulocytes suggests sequestration or increased haemolysis; with low reticulocytes, an aplastic crisis.",
        },
        node: "bloods",
        claims: ["HAEM-HBP-020"],
      },
      { test: "Oxygen saturation, temperature, and a search for infection (cultures, urine, chest radiograph if chest signs or hypoxia)", shows: "Acute chest syndrome and sepsis, the two complications that kill in a crisis.", node: "chest", claims: ["HAEM-HBP-020"] },
    ],
    confirmatory: [
      { test: "Haemoglobin analysis by high-performance liquid chromatography or electrophoresis", shows: "The haemoglobin types present: mostly HbS with no HbA in sickle cell anaemia; both in trait; raised HbA2 in beta thalassaemia trait.", node: "gene", claims: ["HAEM-HBP-020"] },
      { test: "Ferritin", shows: "Separates iron deficiency from thalassaemia trait in a microcytic picture, and tracks iron overload in transfused patients.", node: "bloods", claims: ["HAEM-HBP-020"] },
    ],
    definitive: [
      { test: "Globin gene analysis; partner testing and prenatal diagnosis", shows: "The exact variants, used for alpha thalassaemia and for reproductive counselling.", node: "gene", claims: ["HAEM-HBP-020"] },
      { test: "Transcranial Doppler ultrasound in children with sickle cell disease", shows: "Raised cerebral artery flow velocity identifies children at high risk of stroke.", node: "chest", claims: ["HAEM-HBP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Painful crisis: assess and give effective analgesia promptly, including strong opioids for severe pain; reassess pain frequently", claims: ["HAEM-HBP-001", "HAEM-HBP-020"] },
      { action: "Oxygen if saturation is low, fluids, warmth, and antibiotics if infection is suspected; involve the haematology team", claims: ["HAEM-HBP-001", "HAEM-HBP-020"] },
    ],
    firstLine: [
      { action: "Long-term in sickle cell disease: penicillin prophylaxis, full vaccination including pneumococcal, folic acid, and education on triggers and when to seek help", claims: ["HAEM-HBP-020"] },
      { action: "Hydroxycarbamide to reduce the frequency of crises and acute chest syndrome", claims: ["HAEM-HBP-020"] },
    ],
    definitive: [
      { action: "Beta thalassaemia major: regular red cell transfusion with iron chelation and monitoring for cardiac, liver and endocrine iron overload", claims: ["HAEM-HBP-020"] },
      { action: "Allogeneic stem cell transplantation in selected patients; gene therapies are becoming available through specialist centres", claims: ["HAEM-HBP-020"] },
    ],
    escalation: [
      { action: "Acute chest syndrome, stroke or sequestration: urgent senior haematology and critical care input, with simple or exchange transfusion", claims: ["HAEM-HBP-020"] },
      { action: "Children with abnormal transcranial Doppler results: regular transfusion programme to prevent stroke", claims: ["HAEM-HBP-020"] },
    ],
  },
  reasoning: [
    { answer: "Adult haemoglobin is two alpha and two beta chains made in balance; red cells stay flexible for about 120 days." },
    { answer: "Sickle haemoglobin polymerises when deoxygenated; in thalassaemia one chain is under-produced and the excess of the other damages the cell." },
    { answer: "Rigid cells block vessels and are destroyed early; in thalassaemia red cell production is ineffective and anaemia follows." },
    { answer: "Sickle cell disease: recurrent painful crises with chronic anaemia and jaundice. Thalassaemia: an incidental microcytosis, or severe anaemia in infancy." },
    { answer: "For bone pain: osteomyelitis, septic arthritis, avascular necrosis. For microcytosis: iron deficiency. For acute chest syndrome: pneumonia and pulmonary embolism." },
    { answer: "Fever, chest symptoms or hypoxia, neurological signs, a rapidly enlarging spleen, a sudden fall in haemoglobin, priapism." },
    { answer: "Relieve pain fast, treat triggers, prevent infection, reduce sickling with hydroxycarbamide, and transfuse for life-threatening complications." },
    { answer: "Falling oxygen saturation or new chest signs during a painful crisis turn it into acute chest syndrome, which needs transfusion and escalation." },
  ],
  twist: {
    change: "On the second day of admission the same boy develops chest pain and a fever, his oxygen saturation falls on air and a chest radiograph shows new shadowing at the right base.",
    consequence: "This is acute chest syndrome. Management changes from analgesia and fluids to oxygen, antibiotics, respiratory support and urgent transfusion, often exchange transfusion, with critical care review.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why babies with sickle cell disease are well for the first months of life.",
      prompt: "Which haemoglobin does a newborn make?",
      keyPoints: ["Newborns make mostly fetal haemoglobin", "HbF has gamma chains, not beta chains", "HbF does not sickle and inhibits HbS polymerisation", "Symptoms appear as HbF falls from about six months"],
      model: "At birth most haemoglobin is fetal haemoglobin, which has gamma chains in place of beta chains and so is unaffected by the beta-globin variant. It also interferes with polymerisation of HbS. As production switches to the beta chain over the first months, HbS rises and symptoms begin. The same principle explains the benefit of hydroxycarbamide, which raises HbF.",
      rule: "Fetal haemoglobin protects until it fades.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-year-old with sickle cell disease becomes very pale and tired over two days after a mild illness with a facial rash. The spleen is not palpable. Haemoglobin is far below her baseline and reticulocytes are almost absent.",
      prompt: "What has happened?",
      keyPoints: ["Sudden fall in haemoglobin", "Very low reticulocyte count", "Parvovirus B19 infection", "Temporary arrest of red cell production"],
      model: "An aplastic crisis from parvovirus B19, which infects red cell precursors and halts production for about a week. In someone whose cells survive only a short time, haemoglobin falls quickly. Transfusion may be needed until the marrow recovers.",
      answerLabel: "Aplastic crisis (parvovirus B19)",
      rule: "Falling haemoglobin with no reticulocytes: aplastic crisis.",
    },
    q3: {
      kind: "management",
      stem: "A 24-year-old man with sickle cell disease arrives with severe pain in his back and legs, typical of his crises. He took paracetamol and ibuprofen at home without relief. Observations are normal.",
      lead: "What is the most appropriate first action?",
      options: [
        { text: "Give a strong opioid promptly and reassess", why: "Correct. Severe sickle pain is an acute medical emergency and analgesia should not wait." },
        { text: "Wait for the blood count before giving analgesia", why: "Tests do not diagnose a painful crisis and delay causes harm.", errorType: "sequencing" },
        { text: "Arrange exchange transfusion", why: "Reserved for complications such as acute chest syndrome or stroke.", errorType: "application" },
        { text: "Give high-flow oxygen as the only treatment", why: "Oxygen is for hypoxia; it does not treat the pain.", errorType: "mechanism" },
        { text: "Discharge with more oral paracetamol", why: "Simple analgesia has already failed.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Treat the pain first, believe the patient, then look for triggers and complications.",
      rule: "Sickle pain: analgesia first.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A pregnant woman of Greek family origin has a mildly low haemoglobin, an MCV well below the reference range, a raised red cell count and a normal ferritin.",
      lead: "Which result would confirm the most likely diagnosis?",
      options: [
        { text: "Raised haemoglobin A2 on haemoglobin analysis", why: "Correct. Beta thalassaemia trait." },
        { text: "Low transferrin saturation", why: "Would indicate iron deficiency, but ferritin is normal.", errorType: "discrimination" },
        { text: "Positive direct antiglobulin test", why: "Indicates immune haemolysis.", errorType: "knowledge" },
        { text: "Haemoglobin S with no haemoglobin A", why: "Sickle cell anaemia is not a mild microcytic state.", errorType: "discrimination" },
        { text: "Low vitamin B12", why: "Causes macrocytosis.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "The next step is to offer testing to the baby's father, because two carriers have a one in four chance of an affected child.",
      rule: "Trait in pregnancy: test the partner.",
    },
    q5: {
      kind: "management",
      stem: "A 3-year-old with sickle cell disease has a temperature of 39 degrees and is lethargic.",
      lead: "Why does this need immediate assessment and antibiotics?",
      options: [
        { text: "Functional hyposplenism gives a high risk of overwhelming pneumococcal sepsis", why: "Correct." },
        { text: "Fever always indicates an aplastic crisis", why: "Aplastic crisis presents with pallor and low reticulocytes.", errorType: "knowledge" },
        { text: "Sickle cells cannot carry antibiotics to tissues", why: "Not a recognised mechanism.", errorType: "guessing" },
        { text: "Children with sickle cell disease have no neutrophils", why: "Neutrophil counts are normal or raised.", errorType: "mechanism" },
        { text: "Fever causes iron overload", why: "Iron overload follows repeated transfusion.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The spleen is lost early to repeated infarction, removing the main defence against encapsulated bacteria. Hence prophylactic penicillin and vaccination.",
      rule: "Sickle cell disease plus fever: treat as sepsis.",
      safetyCritical: true,
    },
  },
  levels: {
    "Two copies of the sickle beta-globin gene are inherited": { beginner: "A sickle gene from each parent" },
    "Haemoglobin S polymerises when it gives up oxygen": { beginner: "The haemoglobin stiffens into rods" },
    "Red cells become rigid and sickle-shaped": { beginner: "Red cells bend into stiff curves" },
    "Small vessels are blocked and tissue becomes ischaemic": { beginner: "Tiny vessels are blocked" },
    "Severe bone pain: the vaso-occlusive crisis": { beginner: "Severe pain in the bones" },
    "Damaged cells are destroyed early: chronic haemolysis": { beginner: "Red cells wear out too fast" },
    "Low haemoglobin, high reticulocytes, raised bilirubin, sickle cells on the film": { beginner: "Blood tests show anaemia and cell breakdown" },
    "Acute chest syndrome and stroke": { beginner: "Lung or brain vessels can block" },
    "Splenic infarction, hyposplenism and overwhelming infection": { beginner: "The spleen fails and infections become dangerous" },
  },
  enquiry: {
    opening: "A gene that causes a severe disease in double dose has stayed common across large parts of the world.",
    questions: [
      {
        question: "Why is the sickle gene so common in people whose ancestors lived where malaria is endemic?",
        status: "established",
        answer: {
          beginner: "Carrying one copy of the gene gives protection against severe malaria. Carriers were more likely to survive childhood and pass the gene on.",
          student: "Sickle cell trait protects against severe falciparum malaria, so in malarial regions carriers have a survival advantage that balances the loss of those with two copies. The same argument is made for the thalassaemias.",
          advanced: "The population evidence for protection is strong. The cellular explanation is less settled: proposals include early sickling and clearance of parasitised cells, impaired parasite growth at low oxygen tension, and reduced display of parasite adhesion proteins on the red cell surface.",
        },
        discriminate: "Comparing parasite growth, cell clearance and adhesion in carrier and non-carrier red cells under controlled oxygen levels tests the competing cellular mechanisms.",
        limits: "Protection is against severe malaria, not infection itself, and people with sickle cell disease are harmed by malaria, not protected.",
        claims: ["HAEM-HBP-010"],
      },
    ],
  },
  sources: [S.cg143, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-HBP-010", text: "Globin chain composition and the fetal to adult switch, the HbS substitution and polymerisation, sickling and vaso-occlusion, chronic haemolysis, the named sickle crises and long-term complications, functional hyposplenism, genetics and clinical spectrum of alpha and beta thalassaemia, laboratory patterns of trait versus iron deficiency, and the malaria hypothesis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-HBP-001", text: "NICE CG143: treat an acute painful episode as a medical emergency; age-appropriate pain score and analgesia within 30 minutes; observations including oxygen saturation on air, with oxygen if 95% or below; consider alternative diagnoses. Bolus strong opioid for severe pain (or moderate pain after prior analgesia), weak opioid an option for moderate pain without prior analgesia; regular paracetamol and NSAIDs unless contraindicated (avoid NSAIDs in pregnancy); no pethidine. Reassess pain every 30 minutes until controlled then at least 4-hourly; second bolus if still severe; patient-controlled analgesia if repeated boluses are needed within 2 hours; laxatives, antiemetics and antipruritics with opioids; sedation monitoring hourly for 6 hours. Watch for acute chest syndrome (respiratory signs, chest pain, fever, saturation 95% or below) and for stroke, aplastic crisis, infection, osteomyelitis, splenic sequestration and fat embolism; no corticosteroids for uncomplicated episodes.", source: "nice-cg143", locator: "Recommendations 1.1.1, 1.1.3 to 1.1.6, 1.1.8 to 1.1.16, 1.1.19 to 1.1.21", review: "unreviewed" },
    { id: "HAEM-HBP-020", text: "Assessment of a sickle crisis against baseline with a search for infection and chest involvement, prompt analgesia including strong opioids, oxygen for hypoxia, fluids and antibiotics, haemoglobin analysis for diagnosis, antenatal and newborn screening with partner testing, penicillin prophylaxis, vaccination, folic acid, hydroxycarbamide, transcranial Doppler screening with transfusion for high-risk children, transfusion for acute chest syndrome and stroke, transfusion with chelation in thalassaemia major, and stem cell transplantation. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
