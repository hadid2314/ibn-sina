import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Sickle cell disease. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const sickleCellDisease: TopicPage = {
  slug: "sickle-cell-disease",
  vignette: {
    text:
      "A 19-year-old man of Nigerian family origin comes to the emergency department with severe pain in his lower back and both thighs that began after a cold, wet football match. He has had similar episodes since childhood and takes folic acid and penicillin daily. He is in obvious distress and rates the pain as ten out of ten. His sclerae are slightly yellow. His oxygen saturation is 97% on air, his chest is clear and his temperature is 37.4 °C.",
    question: "What is happening in his small blood vessels, and what does he need first?",
    reveal:
      "An acute painful (vaso-occlusive) episode of sickle cell disease. Cold and dehydration have promoted deoxygenation of sickle haemoglobin, which polymerises and distorts red cells into rigid shapes that block small vessels in the bone marrow, causing ischaemic pain. He needs strong analgesia quickly (within 30 minutes of arrival), with regular reassessment, fluids, warmth, and monitoring for acute chest syndrome and infection.",
  },
  summary: {
    beginner:
      "Sickle cell disease is an inherited condition in which the oxygen-carrying protein in red blood cells is slightly different. When the cells give up their oxygen, they stiffen into a curved, sickle shape. Stiff cells block small blood vessels, causing episodes of severe pain and damaging organs, and they break down early, causing anaemia. Treatment prevents infections and complications and treats pain quickly.",
    student:
      "Autosomal recessive haemoglobinopathy: a point mutation in the beta-globin gene (glutamate to valine at position 6) produces haemoglobin S (HbS). HbSS is the commonest and most severe genotype; HbSC and HbS/beta-thalassaemia also cause disease; sickle cell trait (HbAS) is usually asymptomatic and protects against severe malaria. Deoxygenated HbS polymerises, causing sickling, vaso-occlusion and chronic haemolysis. Acute problems: painful episode, acute chest syndrome, stroke, splenic sequestration, aplastic crisis (parvovirus B19), infection, priapism. Chronic: hyposplenism, gallstones, avascular necrosis, retinopathy, nephropathy, leg ulcers, pulmonary hypertension. Diagnosed by newborn blood spot screening and haemoglobin analysis. Long-term: penicillin prophylaxis, vaccination, folic acid, hydroxycarbamide (raises fetal haemoglobin, HbF), transfusion programmes and stroke screening by transcranial Doppler in children.",
    advanced:
      "Polymerisation alone does not explain the disease. Sickled and haemolysed cells injure endothelium, scavenge nitric oxide through free haemoglobin, adhere to leucocytes and platelets and activate coagulation, so the condition is also a chronic inflammatory vasculopathy. Severity varies widely among people with the same genotype, partly through HbF level and co-inherited alpha-thalassaemia. Allogeneic stem cell transplant is curative and gene therapies are now reaching clinical practice, though access and long-term data are limited.",
  },
  normal: {
    beginner: "Red cells are soft discs packed with haemoglobin. They squeeze through vessels narrower than themselves, deliver oxygen and last about four months.",
    student:
      "Adult haemoglobin (HbA) is a tetramer of two alpha and two beta chains and stays soluble whether oxygenated or not. HbF (two alpha, two gamma) predominates before birth and is replaced by HbA over the first months of life. Normal red cells are deformable and survive about 120 days. The spleen removes damaged cells and clears encapsulated bacteria.",
    advanced: "Transit time through capillaries is normally shorter than the delay before deoxygenated HbS begins to polymerise, so anything that slows flow or speeds deoxygenation tips cells into sickling.",
  },
  keyPoints: [
    "Autosomal recessive; HbS polymerises when deoxygenated.",
    "Painful episode: analgesia within 30 minutes of presentation, and look for a complication.",
    "Acute chest syndrome (chest pain, fever, hypoxia, new infiltrate) is the leading cause of death in adults: escalate early.",
    "Fever needs urgent assessment: functional hyposplenism means risk from encapsulated bacteria.",
    "Sudden fall in haemoglobin: sequestration (large spleen, high reticulocytes) or aplastic crisis (low reticulocytes).",
    "Symptoms start after about six months of age as HbF falls.",
  ],
  mechanism: [
    {
      id: "gene",
      kind: "trigger",
      label: "Two beta-globin sickle genes inherited",
      why: {
        beginner: "A child inherits the sickle gene from both parents, who are usually healthy carriers.",
        student: "A single base change in HBB substitutes valine for glutamate at position 6, giving HbS. Common in people with African, Caribbean, Middle Eastern, Indian and Mediterranean family origins.",
      },
      claims: ["HAEM-SCD-010"],
    },
    {
      id: "polymer",
      kind: "process",
      label: "Deoxygenated HbS polymerises",
      from: [{ id: "gene", verb: "produces HbS, which on releasing oxygen", type: "causes" }],
      predict: "HbF does not join the polymer. What would happen to symptoms in a baby as HbF falls over the first months of life?",
      why: {
        beginner: "When the haemoglobin lets go of its oxygen, the molecules stick together in long stiff rods.",
        student: "The hydrophobic valine binds a pocket on a neighbouring deoxygenated molecule, forming fibres. Promoted by hypoxia, acidosis, dehydration (raising HbS concentration), cold and infection; inhibited by HbF.",
      },
      claims: ["HAEM-SCD-010"],
    },
    {
      id: "sickle",
      kind: "process",
      label: "Red cells become rigid and sickle-shaped",
      from: [{ id: "polymer", verb: "distorts the cell, so", type: "causes" }],
      why: {
        beginner: "The rods bend the cell into a stiff crescent that cannot squeeze through small vessels.",
        student: "Repeated sickling damages the membrane, dehydrates the cell and makes it adherent to endothelium; some cells become irreversibly sickled.",
      },
      claims: ["HAEM-SCD-010"],
    },
    {
      id: "occlusion",
      kind: "process",
      label: "Vaso-occlusion and tissue ischaemia",
      from: [{ id: "sickle", verb: "blocks small vessels, causing", type: "causes" }],
      why: "Rigid, sticky red cells with adherent leucocytes and platelets obstruct the microcirculation; ischaemia and reperfusion add inflammation. Slowed flow deoxygenates more cells, a vicious circle.",
      claims: ["HAEM-SCD-010"],
    },
    {
      id: "pain",
      kind: "symptom",
      label: "Acute painful episode",
      from: [{ id: "occlusion", verb: "in bone marrow is felt as", type: "causes" }],
      why: {
        beginner: "Bone starved of blood hurts intensely, often in the back, chest, arms and legs.",
        student: "Marrow infarction causes severe pain in the spine, ribs and long bones; in young children, dactylitis of hands and feet. Often no objective signs.",
      },
      claims: ["HAEM-SCD-010"],
    },
    {
      id: "haemolysis",
      kind: "lab",
      label: "Chronic haemolytic anaemia",
      from: [{ id: "sickle", verb: "shortens red cell survival, shown as", type: "reveals" }],
      why: {
        beginner: "Damaged cells are destroyed after a few weeks, so the person is anaemic and slightly jaundiced.",
        student: "Steady-state haemoglobin is often 60 to 90 g/L in HbSS with raised reticulocytes, unconjugated bilirubin and lactate dehydrogenase; pigment gallstones follow. The film shows sickle cells, target cells and Howell-Jolly bodies.",
      },
      claims: ["HAEM-SCD-010"],
    },
    {
      id: "spleen",
      kind: "complication",
      label: "Splenic infarction, hyposplenism and sepsis",
      from: [{ id: "occlusion", verb: "repeatedly in the spleen leads to", type: "risk" }],
      why: {
        beginner: "The spleen is blocked and scarred early in life, so certain bacteria are no longer cleared.",
        student: "Functional hyposplenism from early childhood (autosplenectomy in HbSS) gives susceptibility to pneumococcus, Haemophilus influenzae and meningococcus; Salmonella osteomyelitis is characteristic. In young children the spleen can also suddenly trap blood (sequestration).",
      },
      claims: ["HAEM-SCD-010"],
    },
    {
      id: "chest",
      kind: "complication",
      label: "Acute chest syndrome",
      from: [{ id: "occlusion", verb: "in the lung, with infection or fat embolism, causes", type: "risk" }],
      why: {
        beginner: "Blocked lung vessels and infection lower oxygen, which makes more cells sickle. It can worsen fast.",
        student: "Chest pain, fever, cough, tachypnoea and hypoxia with a new infiltrate on the chest radiograph. Often follows a painful episode, opioid-related hypoventilation or surgery.",
      },
      claims: ["HAEM-SCD-010"],
    },
    {
      id: "organ",
      kind: "complication",
      label: "Stroke and chronic organ damage",
      from: [{ id: "occlusion", verb: "over years in large and small vessels causes", type: "risk" }],
      why: "Ischaemic stroke in children from cerebral vasculopathy; avascular necrosis of the femoral head, proliferative retinopathy, nephropathy, leg ulcers, priapism and pulmonary hypertension.",
      claims: ["HAEM-SCD-010"],
    },
  ],
  mindMap: [
    { label: "Genotypes", items: ["HbSS", "HbSC", "HbS/beta-thalassaemia", "Sickle cell trait (HbAS)"] },
    { label: "Triggers", items: ["Cold", "Dehydration", "Infection", "Hypoxia", "Stress", "Pregnancy"] },
    { label: "Acute complications", items: ["Painful episode", "Acute chest syndrome", "Stroke", "Splenic sequestration", "Aplastic crisis", "Priapism", "Sepsis"] },
    { label: "Chronic complications", items: ["Gallstones", "Avascular necrosis", "Retinopathy", "Nephropathy", "Leg ulcers", "Pulmonary hypertension"] },
    { label: "Prevention", items: ["Newborn screening", "Penicillin prophylaxis", "Vaccination", "Folic acid", "Hydroxycarbamide", "Transcranial Doppler screening"] },
    { label: "Disease-modifying", items: ["Transfusion programme", "Exchange transfusion", "Stem cell transplant", "Gene therapy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden severe pain in back, chest, limbs or abdomen", node: "pain", presents: ["pain-management-acute-and-chronic", "bone-pain"] },
      { text: "Chest pain, cough and breathlessness", node: "chest", presents: ["chest-pain", "breathlessness"] },
      { text: "Fever", node: "spleen", presents: ["fever"] },
      { text: "Tiredness and reduced exercise tolerance", node: "haemolysis", presents: ["fatigue"] },
      { text: "Sudden weakness, speech disturbance or seizure", node: "organ", presents: ["limb-weakness"] },
      { text: "Swollen painful fingers or toes in an infant", node: "pain", presents: ["the-sick-child"] },
    ],
    signs: [
      { text: "Pallor and scleral icterus", node: "haemolysis", presents: ["jaundice", "pallor-of-the-skin-and-conjunctiva"] },
      { text: "Tachypnoea, hypoxia and chest signs", node: "chest" },
      { text: "Rapidly enlarging spleen with shock in a young child", node: "spleen", presents: ["organomegaly"] },
      { text: "Often no physical signs in a painful episode", node: "pain" },
    ],
    labs: [
      { text: "Low haemoglobin with raised reticulocytes and bilirubin", node: "haemolysis", presents: ["anaemia-presentation"] },
      { text: "Sickle cells, target cells and Howell-Jolly bodies on the film", node: "sickle" },
      { text: "Haemoglobin well below baseline with low reticulocytes: aplastic crisis", node: "haemolysis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "In an acute episode: observations including oxygen saturation, full blood count, reticulocytes, renal and liver function, group and screen",
        shows: {
          beginner: "Checks oxygen levels, how anaemic the person is compared with usual, and whether the marrow is keeping up.",
          student: "Compare haemoglobin with the patient's steady state. Reticulocytes separate sequestration and haemolysis (high) from aplastic crisis (low).",
        },
        node: "haemolysis",
        claims: ["HAEM-SCD-020"],
      },
      { test: "Chest radiograph, blood and urine cultures if fever, chest symptoms or hypoxia", shows: "Acute chest syndrome and infection.", node: "chest", claims: ["HAEM-SCD-020"] },
    ],
    confirmatory: [
      {
        test: "Haemoglobin analysis by high-performance liquid chromatography or electrophoresis",
        shows: {
          beginner: "Shows which types of haemoglobin are present and so confirms the condition or carrier state.",
          student: "HbSS: HbS with no HbA and variable HbF. Trait: HbA and HbS. The sickle solubility test detects HbS but does not distinguish trait from disease.",
        },
        node: "gene",
        claims: ["HAEM-SCD-020"],
      },
    ],
    definitive: [
      { test: "Screening programmes: antenatal screening of parents and newborn blood spot", shows: "Identifies carriers and affected babies before symptoms, so prophylaxis can start early.", node: "gene", claims: ["HAEM-SCD-020"] },
      { test: "Annual review tests: transcranial Doppler in children, retinal screening, urine albumin, echocardiography as indicated", shows: "Stroke risk and early organ damage.", node: "organ", claims: ["HAEM-SCD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute painful episode: treat as an emergency; analgesia within 30 minutes of presentation, a strong opioid for severe pain, reassess frequently until controlled; do not use pethidine", claims: ["HAEM-SCD-001"] },
      { action: "Oxygen if saturation on air is 95% or below, fluids, warmth, regular paracetamol and a non-steroidal anti-inflammatory drug unless contraindicated, laxative and antiemetic with opioids", claims: ["HAEM-SCD-001", "HAEM-SCD-020"] },
      { action: "Look for acute chest syndrome, infection, stroke, sequestration and priapism at presentation and on each review", claims: ["HAEM-SCD-001"] },
    ],
    firstLine: [
      { action: "Acute chest syndrome: oxygen, analgesia, incentive spirometry, antibiotics, early haematology and critical care input, simple or exchange transfusion", claims: ["HAEM-SCD-020"] },
      { action: "Lifelong prevention: penicillin prophylaxis, full vaccination including pneumococcal, meningococcal and annual influenza, folic acid, education on triggers and when to attend", claims: ["HAEM-SCD-020"] },
    ],
    definitive: [
      { action: "Hydroxycarbamide to reduce painful episodes and acute chest syndrome, with blood count monitoring", claims: ["HAEM-SCD-020"] },
      { action: "Regular transfusion for primary or secondary stroke prevention, with iron chelation", claims: ["HAEM-SCD-020"] },
    ],
    escalation: [
      { action: "Acute stroke, severe acute chest syndrome or multi-organ failure: urgent exchange transfusion in discussion with a specialist centre", claims: ["HAEM-SCD-020"] },
      { action: "Severe disease: referral to consider allogeneic stem cell transplant or other curative-intent therapy", claims: ["HAEM-SCD-020"] },
    ],
  },
  reasoning: [
    { answer: "Haemoglobin stays dissolved inside flexible red cells that pass easily through capillaries and last about 120 days." },
    { answer: "HbS polymerises when deoxygenated, making red cells rigid, sticky and short-lived." },
    { answer: "Vessels block, causing ischaemic pain and organ infarction; cells haemolyse, causing anaemia; the spleen fails, allowing sepsis." },
    { answer: "Recurrent severe bone pain, chronic anaemia with jaundice, and episodes of chest crisis, infection or stroke." },
    { answer: "Within a painful episode: acute chest syndrome, osteomyelitis, septic arthritis, acute abdomen, pulmonary embolism." },
    { answer: "Hypoxia or chest signs, fever, neurological symptoms, a falling haemoglobin, an enlarging spleen, priapism." },
    { answer: "Relieve pain fast, support oxygenation and hydration, hunt for complications, and prevent recurrence with hydroxycarbamide and prophylaxis." },
    { answer: "Hypoxia, a new chest infiltrate, stroke, pregnancy, surgery and frequency of crises." },
  ],
  twist: {
    change: "On day two of admission his pain has moved to the chest, his respiratory rate is 28 breaths per minute, his saturation is 90% on air and he has a temperature of 38.3 °C. A chest radiograph shows new shadowing at the right base.",
    consequence: "Acute chest syndrome. He needs oxygen, antibiotics, effective analgesia that allows deep breathing, incentive spirometry and urgent haematology and critical care review for transfusion or exchange transfusion.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why dehydration and cold can trigger a painful episode in sickle cell disease.",
      prompt: "Link each trigger to HbS polymerisation.",
      keyPoints: ["Dehydration raises intracellular HbS concentration", "Cold causes vasoconstriction and slower flow", "Longer transit means more deoxygenation", "Polymerisation, sickling and vaso-occlusion follow"],
      model: "Polymerisation depends on the concentration of deoxygenated HbS and the time cells spend deoxygenated. Dehydration concentrates HbS inside the cell and raises blood viscosity; cold constricts peripheral vessels and slows flow, so cells remain deoxygenated for longer. Both tip cells into sickling, which blocks vessels and causes ischaemic pain.",
      rule: "More concentrated, slower, less oxygen: more sickling.",
    },
    q2: {
      kind: "recognition",
      stem: "A 6-year-old with HbSS has been unwell for three days with a slapped-cheek rash at school. She is very pale and lethargic. Haemoglobin is far below her baseline and the reticulocyte count is very low. Her spleen is not enlarged.",
      prompt: "What has happened?",
      keyPoints: ["Parvovirus B19 infects red cell precursors", "Red cell production pauses for about a week", "Short red cell lifespan in sickle cell disease means haemoglobin falls fast", "Low reticulocytes distinguish it from sequestration"],
      model: "Aplastic crisis from parvovirus B19. The virus temporarily halts red cell production; because sickle red cells survive only a few weeks, the haemoglobin falls sharply. She needs transfusion support until the marrow recovers.",
      answerLabel: "Aplastic crisis",
      rule: "Falling haemoglobin, no reticulocytes: parvovirus.",
    },
    q3: {
      kind: "management",
      stem: "A 24-year-old woman with sickle cell disease arrives in the emergency department with severe limb pain she recognises as a crisis. She has taken paracetamol and codeine at home without relief.",
      lead: "What is the priority?",
      options: [
        { text: "A strong opioid within 30 minutes of arrival, with frequent reassessment", why: "Correct. Severe pain not controlled by weaker analgesia needs prompt strong opioid." },
        { text: "Wait for blood results to confirm a crisis before giving opioids", why: "There is no confirmatory test; delay causes avoidable suffering.", errorType: "sequencing" },
        { text: "Intramuscular pethidine", why: "Not used: short-acting, with a neurotoxic metabolite that can cause seizures.", errorType: "knowledge" },
        { text: "Exchange transfusion", why: "Not indicated for an uncomplicated painful episode.", errorType: "application" },
        { text: "Oral ibuprofen alone", why: "Insufficient for severe pain, though useful as an adjunct.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Believe the patient, treat pain as an emergency and reassess until it is controlled.",
      rule: "Sickle pain: strong analgesia in 30 minutes.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A 2-year-old with HbSS becomes suddenly pale and floppy. Her pulse is fast, her abdomen is distended with a spleen palpable well below the costal margin, and her haemoglobin has halved. Reticulocytes are raised.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Acute splenic sequestration", why: "Correct. Blood pools in a rapidly enlarging spleen, causing hypovolaemic shock; the marrow is responding." },
        { text: "Aplastic crisis", why: "Reticulocytes would be low and the spleen not acutely enlarged.", errorType: "discrimination" },
        { text: "Acute chest syndrome", why: "Presents with respiratory features and a chest infiltrate.", errorType: "discrimination" },
        { text: "Vaso-occlusive painful episode", why: "Does not cause an acute fall in haemoglobin with splenomegaly.", errorType: "mechanism" },
        { text: "Iron deficiency", why: "Develops slowly and does not cause shock.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Sequestration occurs in young children before the spleen has fibrosed and needs urgent transfusion; parents are taught to feel for the spleen.",
      rule: "Big spleen, falling haemoglobin, high reticulocytes: sequestration.",
    },
    q5: {
      kind: "management",
      stem: "An adult with HbSS has had four admissions for painful episodes in the past year and one episode of acute chest syndrome.",
      lead: "Which long-term treatment reduces the frequency of these events?",
      options: [
        { text: "Hydroxycarbamide", why: "Correct. It raises HbF, which interrupts HbS polymerisation, and lowers neutrophil and reticulocyte counts." },
        { text: "Iron supplements", why: "Not indicated; many patients are at risk of iron overload from transfusion.", errorType: "mechanism" },
        { text: "Long-term oral corticosteroids", why: "Not a disease-modifying treatment, and withdrawal can provoke crises.", errorType: "knowledge" },
        { text: "Splenectomy", why: "Used for recurrent sequestration in children, not adult pain.", errorType: "application" },
        { text: "Increasing the dose of folic acid", why: "Supports red cell production but does not prevent sickling.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Hydroxycarbamide is the main disease-modifying drug and needs blood count monitoring and contraception advice.",
      rule: "Frequent crises: offer hydroxycarbamide.",
    },
  },
  levels: {
    "Two beta-globin sickle genes inherited": { beginner: "The sickle gene from both parents" },
    "Deoxygenated HbS polymerises": { beginner: "Haemoglobin clumps into rods without oxygen" },
    "Red cells become rigid and sickle-shaped": { beginner: "Red cells stiffen into crescents" },
    "Vaso-occlusion and tissue ischaemia": { beginner: "Small vessels block" },
    "Acute painful episode": { beginner: "Severe bone pain" },
    "Chronic haemolytic anaemia": { beginner: "Red cells break down early" },
    "Splenic infarction, hyposplenism and sepsis": { beginner: "The spleen stops working; infections are dangerous" },
    "Acute chest syndrome": { beginner: "A dangerous lung crisis" },
    "Stroke and chronic organ damage": { beginner: "Stroke and long-term organ damage" },
  },
  enquiry: {
    opening: "A gene that causes this much harm is common in some parts of the world. There is a reason it has persisted.",
    questions: [
      {
        question: "Why is the sickle gene so common in populations from malaria-endemic regions?",
        status: "established",
        answer: {
          beginner: "People who carry one copy of the gene are healthy and are less likely to die of severe malaria. In places with a lot of malaria, carriers survived and passed the gene on, even though children with two copies became ill.",
          student: "Sickle cell trait confers substantial protection against severe Plasmodium falciparum malaria. This heterozygote advantage maintains the allele at high frequency despite the cost of the homozygous state: a balanced polymorphism.",
          advanced: "How trait protects is less settled than the fact that it does. Proposed mechanisms include enhanced sickling and clearance of parasitised cells, impaired parasite growth at low oxygen tension, reduced cytoadherence of infected cells, and effects on host immune responses; several probably act together. People with sickle cell disease are not protected and malaria is dangerous for them.",
        },
        discriminate: "Do parasitised red cells from carriers adhere less to endothelium than those from non-carriers?",
        limits: "The population-level protection is well supported; the relative importance of each cellular mechanism is not resolved.",
        claims: ["HAEM-SCD-010"],
      },
    ],
  },
  sources: [S.cg143, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-SCD-010", text: "Genetics of HbS and the main genotypes; polymerisation of deoxygenated HbS and its triggers; protective effect of HbF; sickling, vaso-occlusion and chronic haemolysis with typical steady-state haemoglobin and film findings; hyposplenism and infection risk; acute complications (painful episode, acute chest syndrome, stroke, sequestration, aplastic crisis, priapism) and chronic organ damage; heterozygote protection against malaria. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-SCD-001", text: "NICE CG143: treat an acute painful episode as a medical emergency; age-appropriate pain score and analgesia within 30 minutes; observations including oxygen saturation on air, with oxygen if 95% or below; consider alternative diagnoses. Bolus strong opioid for severe pain (or moderate pain after prior analgesia), weak opioid an option for moderate pain without prior analgesia; regular paracetamol and NSAIDs unless contraindicated (avoid NSAIDs in pregnancy); no pethidine. Reassess pain every 30 minutes until controlled then at least 4-hourly; second bolus if still severe; patient-controlled analgesia if repeated boluses are needed within 2 hours; laxatives, antiemetics and antipruritics with opioids; sedation monitoring hourly for 6 hours. Watch for acute chest syndrome (respiratory signs, chest pain, fever, saturation 95% or below) and for stroke, aplastic crisis, infection, osteomyelitis, splenic sequestration and fat embolism; no corticosteroids for uncomplicated episodes.", source: "nice-cg143", locator: "Recommendations 1.1.1, 1.1.3 to 1.1.6, 1.1.8 to 1.1.16, 1.1.19 to 1.1.21", review: "unreviewed" },
    { id: "HAEM-SCD-020", text: "Investigations (blood count, reticulocytes, cultures, chest radiograph); fluids and warmth; acute chest syndrome treatment and transfusion; screening programmes; annual review tests; penicillin, vaccines and folic acid; hydroxycarbamide; regular transfusion for stroke prevention; transplant. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
