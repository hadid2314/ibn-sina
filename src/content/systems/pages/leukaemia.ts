import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Leukaemia: the four main types, with acute leukaemia as the worked mechanism. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; referral, investigation and management points are flagged as unchecked.
 */
export const leukaemia: TopicPage = {
  slug: "leukaemia",
  vignette: {
    text:
      "A 4-year-old boy has been pale and tired for three weeks. He has started to limp and wakes at night with pain in his legs. He has had two courses of antibiotics for fevers, and his mother has noticed bruises on his back and tiny red spots on his chest. He has enlarged lymph nodes in the neck and both the liver and spleen can be felt. Haemoglobin is 68 g/L, platelets are 22 x 10^9/L, the white cell count is raised, and the laboratory reports large immature cells on the film.",
    question: "How does one disease cause pallor, bruising, infections and bone pain together?",
    reveal:
      "Acute lymphoblastic leukaemia. A single immature white cell has multiplied without maturing until its copies fill the bone marrow. Normal blood production is crowded out, so he lacks red cells (pallor), platelets (bruising) and working white cells (infection), and the packed marrow aches. He needs same-day referral to a children's cancer centre; most children are cured with chemotherapy.",
  },
  summary: {
    beginner:
      "Leukaemia is a cancer of the cells that make blood. Abnormal white cells multiply in the bone marrow and leave too little room for normal blood cells, causing tiredness, bruising and infections. Some types come on over days to weeks and need urgent treatment; others grow slowly over years and may only need watching.",
    student:
      "Four main types. Acute lymphoblastic leukaemia (ALL): the commonest childhood cancer, peak in early childhood; marrow failure, bone pain, lymphadenopathy, hepatosplenomegaly. Acute myeloid leukaemia (AML): mainly adults, incidence rising with age; Auer rods; the promyelocytic subtype causes disseminated intravascular coagulation (DIC). Chronic myeloid leukaemia (CML): the Philadelphia chromosome, t(9;22), creates the BCR-ABL1 tyrosine kinase; very high white count with all stages of myeloid cells, massive splenomegaly; treated with tyrosine kinase inhibitors such as imatinib. Chronic lymphocytic leukaemia (CLL): the commonest leukaemia in older adults, often an incidental lymphocytosis with smear cells; many need no treatment at first. Acute leukaemia is diagnosed by blasts on the film and marrow, classified by immunophenotyping and genetics. Emergencies: neutropenic sepsis, tumour lysis syndrome, hyperleucocytosis and DIC.",
    advanced:
      "The acute versus chronic split describes maturation, not just tempo: acute leukaemias are blocked at the blast stage, chronic leukaemias accumulate differentiated cells. Classification now rests on genetic lesions, which carry prognosis and select targeted treatment, so morphology alone is insufficient. A normal or low white count does not exclude acute leukaemia (blasts may be confined to marrow), and CML and CLL can transform into aggressive disease (blast crisis; Richter transformation to high-grade lymphoma).",
  },
  normal: {
    beginner: "Bone marrow holds stem cells that divide and mature step by step into red cells, platelets and several kinds of white cell. Only the finished cells are released into the blood.",
    student:
      "Haematopoietic stem cells give rise to myeloid progenitors (red cells, platelets, neutrophils, monocytes) and lymphoid progenitors (B and T lymphocytes). Proliferation and differentiation are coupled, and cells die on schedule. Blasts make up only a small fraction of marrow cells and do not circulate.",
    advanced: "Normal haematopoiesis is polyclonal; leukaemia is the outgrowth of one clone that has acquired mutations uncoupling growth from maturation.",
  },
  keyPoints: [
    "Pallor, bruising and infection together mean marrow failure: check a blood count urgently.",
    "Blasts on a film are acute leukaemia until proven otherwise.",
    "A child with unexplained petechiae or hepatosplenomegaly needs immediate specialist assessment.",
    "Fever with neutropenia is an emergency: antibiotics within the hour.",
    "CML: Philadelphia chromosome, treated with a tyrosine kinase inhibitor.",
  ],
  mechanism: [
    {
      id: "mutation",
      kind: "trigger",
      label: "Acquired genetic change in a blood stem or progenitor cell",
      why: {
        beginner: "A fault arises in the DNA of one young blood cell. In most people no cause is found.",
        student: "Chromosomal translocations and gene mutations. Known risks: previous chemotherapy or radiation, benzene, Down syndrome, and prior marrow disorders such as myelodysplasia.",
      },
      claims: ["HAEM-LEUK-010"],
    },
    {
      id: "clone",
      kind: "process",
      label: "A clone proliferates and fails to mature",
      from: [{ id: "mutation", verb: "uncouples growth from maturation, so", type: "causes" }],
      why: {
        beginner: "The faulty cell keeps copying itself, and the copies never grow up into working blood cells.",
        student: "In acute leukaemia differentiation is arrested at the blast stage. In chronic leukaemia cells mature, at least partly, but accumulate because of excess proliferation (CML) or failure to die (CLL).",
      },
      claims: ["HAEM-LEUK-010"],
    },
    {
      id: "crowding",
      kind: "process",
      label: "Leukaemic cells replace normal marrow",
      from: [{ id: "clone", verb: "expands until", type: "causes" }],
      predict: "Normal red cell, platelet and neutrophil production is squeezed out. Which three clinical problems follow?",
      why: "Normal haematopoiesis is suppressed by loss of space and by signals from the leukaemic cells. Expansion inside bone causes pain.",
      claims: ["HAEM-LEUK-010"],
    },
    {
      id: "anaemia",
      kind: "symptom",
      label: "Fatigue, pallor and breathlessness",
      from: [{ id: "crowding", verb: "by stopping red cell production causes", type: "causes" }],
      why: "Normocytic anaemia with a low reticulocyte count.",
      claims: ["HAEM-LEUK-010"],
    },
    {
      id: "bleeding",
      kind: "sign",
      label: "Petechiae, bruising and bleeding",
      from: [{ id: "crowding", verb: "by stopping platelet production causes", type: "causes" }],
      why: {
        beginner: "Without enough platelets, small leaks from blood vessels are not sealed.",
        student: "Thrombocytopenia; in acute promyelocytic leukaemia bleeding is much worse because of DIC.",
      },
      claims: ["HAEM-LEUK-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Infection and neutropenic sepsis",
      from: [{ id: "crowding", verb: "by stopping neutrophil production leads to", type: "risk" }],
      why: {
        beginner: "There may be many white cells in the blood, but they are immature and cannot fight infection.",
        student: "Functional neutropenia from disease, then profound neutropenia from chemotherapy. Fever may be the only sign.",
      },
      claims: ["HAEM-LEUK-010"],
    },
    {
      id: "film",
      kind: "lab",
      label: "Blasts on the film with anaemia and thrombocytopenia",
      from: [{ id: "clone", verb: "spills into blood, shown by", type: "reveals" }],
      why: "The total white count may be high, normal or low. In CML the film shows a full range of maturing myeloid cells; in CLL, small mature lymphocytes and smear cells.",
      claims: ["HAEM-LEUK-010"],
    },
    {
      id: "infiltration",
      kind: "sign",
      label: "Lymphadenopathy, hepatosplenomegaly, bone pain",
      from: [{ id: "clone", verb: "infiltrates tissues, causing", type: "causes" }],
      why: "Lymphoid leukaemias enlarge nodes; CML enlarges the spleen most. ALL can involve the central nervous system and testes; AML can infiltrate gums and skin.",
      claims: ["HAEM-LEUK-010"],
    },
    {
      id: "lysis",
      kind: "complication",
      label: "Tumour lysis syndrome and leucostasis",
      from: [{ id: "clone", verb: "when the cell burden is high risks", type: "risk" }],
      why: {
        beginner: "When huge numbers of cancer cells die at once they flood the blood with their contents, which can injure the kidneys and heart. Very high counts can also sludge the circulation.",
        student: "Tumour lysis: raised potassium, phosphate and urate with low calcium and acute kidney injury, usually after starting treatment. Leucostasis: very high blast counts obstruct small vessels in lung and brain.",
      },
      claims: ["HAEM-LEUK-010"],
    },
  ],
  mindMap: [
    { label: "Acute lymphoblastic", items: ["Children", "Bone pain", "Lymphadenopathy", "Central nervous system involvement", "High cure rate in childhood"] },
    { label: "Acute myeloid", items: ["Older adults", "Auer rods", "Gum infiltration", "Acute promyelocytic leukaemia and DIC", "Prior myelodysplasia or chemotherapy"] },
    { label: "Chronic myeloid", items: ["Philadelphia chromosome", "BCR-ABL1", "Massive splenomegaly", "Tyrosine kinase inhibitor", "Blast crisis"] },
    { label: "Chronic lymphocytic", items: ["Incidental lymphocytosis", "Smear cells", "Recurrent infection", "Autoimmune haemolytic anaemia", "Richter transformation"] },
    { label: "Emergencies", items: ["Neutropenic sepsis", "Tumour lysis syndrome", "Leucostasis", "DIC", "Spinal cord compression"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and breathlessness on exertion", node: "anaemia", presents: ["fatigue", "breathlessness"] },
      { text: "Easy bruising, nosebleeds, bleeding gums", node: "bleeding", presents: ["bruising", "epistaxis-presentation"] },
      { text: "Recurrent or persistent infection and fever", node: "sepsis", presents: ["fever"] },
      { text: "Bone pain or a limp in a child", node: "infiltration", presents: ["bone-pain", "limping-child"] },
      { text: "Weight loss and night sweats", node: "clone", presents: ["weight-loss", "night-sweats"] },
      { text: "No symptoms: a raised lymphocyte or white count on a routine test", node: "film", presents: ["incidental-findings"] },
    ],
    signs: [
      { text: "Pallor", node: "anaemia", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Petechiae and purpura", node: "bleeding", presents: ["purpuric-petechial-rash"] },
      { text: "Enlarged lymph nodes", node: "infiltration", presents: ["lymphadenopathy", "neck-lump"] },
      { text: "Enlarged liver and spleen", node: "infiltration", presents: ["organomegaly", "abdominal-mass"] },
    ],
    labs: [
      { text: "Anaemia and thrombocytopenia with a high, normal or low white count", node: "film" },
      { text: "Blasts on the film; Auer rods in AML", node: "film" },
      { text: "Raised urate and lactate dehydrogenase from high cell turnover", node: "lysis" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count and blood film",
        shows: {
          beginner: "Low red cells and platelets, with abnormal white cells seen under the microscope.",
          student: "The key first test. In adults with suspicious features arrange it very urgently (within 48 hours); a child or young person with unexplained petechiae or hepatosplenomegaly needs immediate specialist assessment instead.",
        },
        node: "film",
        claims: ["HAEM-LEUK-001"],
      },
      { test: "Clotting screen with fibrinogen; renal function, potassium, phosphate, calcium, urate, lactate dehydrogenase", shows: "DIC and the risk or presence of tumour lysis.", node: "lysis", claims: ["HAEM-LEUK-020"] },
    ],
    confirmatory: [
      { test: "Bone marrow aspirate and trephine", shows: "The proportion of blasts and the lineage, confirming acute leukaemia.", node: "crowding", claims: ["HAEM-LEUK-020"] },
      { test: "Immunophenotyping by flow cytometry (blood or marrow)", shows: "Lymphoid or myeloid lineage; in CLL it makes the diagnosis from blood without a marrow.", node: "clone", claims: ["HAEM-LEUK-020"] },
    ],
    definitive: [
      { test: "Cytogenetic and molecular analysis", shows: "Defining lesions such as BCR-ABL1 in CML and t(15;17) in acute promyelocytic leukaemia; these guide prognosis and targeted treatment.", node: "mutation", claims: ["HAEM-LEUK-020"] },
      { test: "Lumbar puncture in ALL; chest radiograph for a mediastinal mass", shows: "Central nervous system disease and a thymic mass in T-cell ALL.", node: "infiltration", claims: ["HAEM-LEUK-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected acute leukaemia: same-day discussion with haematology or the children's cancer centre and admission", claims: ["HAEM-LEUK-020"] },
      { action: "Fever in a neutropenic patient: treat as neutropenic sepsis with immediate empirical broad-spectrum intravenous antibiotics, within one hour and before results are back", claims: ["HAEM-LEUK-002", "HAEM-LEUK-020"] },
      { action: "Prevent tumour lysis with intravenous fluids and allopurinol or rasburicase; correct coagulopathy; transfuse red cells and platelets as needed", claims: ["HAEM-LEUK-020"] },
    ],
    firstLine: [
      { action: "Acute leukaemia: combination chemotherapy in phases (induction of remission, consolidation and, in ALL, central nervous system directed therapy and prolonged maintenance), delivered in a specialist centre", claims: ["HAEM-LEUK-020"] },
      { action: "CML: an oral tyrosine kinase inhibitor such as imatinib, with molecular monitoring of BCR-ABL1", claims: ["HAEM-LEUK-020"] },
      { action: "CLL without symptoms or cytopenias: active monitoring; treat when the disease progresses or causes symptoms, with targeted agents or chemoimmunotherapy", claims: ["HAEM-LEUK-020"] },
    ],
    definitive: [
      { action: "Allogeneic stem cell transplantation for high-risk or relapsed acute leukaemia in those fit enough", claims: ["HAEM-LEUK-020"] },
      { action: "Supportive care throughout: infection prophylaxis, irradiated or other special blood products where indicated, fertility preservation, psychological support", claims: ["HAEM-LEUK-020"] },
    ],
    escalation: [
      { action: "Suspected acute promyelocytic leukaemia: all-trans retinoic acid at once with blood product support", claims: ["HAEM-LEUK-020"] },
      { action: "Leucostasis, established tumour lysis or septic shock: critical care; palliative and supportive approaches for those not fit for intensive treatment", claims: ["HAEM-LEUK-020"] },
    ],
  },
  reasoning: [
    { answer: "Marrow stem cells divide and mature in step to supply red cells, platelets and white cells." },
    { answer: "A mutated clone proliferates without maturing, or matures but accumulates." },
    { answer: "Normal marrow is crowded out, causing anaemia, bleeding and infection; the clone also infiltrates organs." },
    { answer: "Acute: weeks of pallor, bruising, infection and bone pain. Chronic: an incidental high count, splenomegaly or lymph nodes." },
    { answer: "Aplastic anaemia, immune thrombocytopenia, glandular fever and other viral infection, lymphoma, a leukaemoid reaction to severe infection, marrow infiltration by other cancers." },
    { answer: "Fever with neutropenia, bleeding with abnormal clotting, very high white count with breathlessness or confusion, and tumour lysis." },
    { answer: "Stabilise first (sepsis, bleeding, lysis), define the type genetically, then give type-specific treatment in a specialist centre." },
    { answer: "The genetic lesion changes treatment: BCR-ABL1 calls for a tyrosine kinase inhibitor, t(15;17) for all-trans retinoic acid." },
  ],
  twist: {
    change: "The patient is instead a 72-year-old man who feels well. A routine blood count shows a raised lymphocyte count with normal haemoglobin and platelets, and the film shows small mature lymphocytes with smear cells.",
    consequence: "This is likely chronic lymphocytic leukaemia. It is confirmed by flow cytometry on blood, needs no urgent admission, and at this stage is managed by monitoring, with vaccination and advice about infection.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with acute leukaemia and a very high white cell count is at high risk of infection.",
      prompt: "What kind of white cells are being counted?",
      keyPoints: ["The count is made up of blasts", "Blasts cannot function as neutrophils", "Normal neutrophil production is suppressed", "Functional neutropenia"],
      model: "The raised count consists of blasts, which are immature and cannot phagocytose or kill bacteria. Meanwhile the clone has displaced normal myeloid production, so mature neutrophils are few. The patient is functionally neutropenic despite the high total.",
      rule: "Many white cells, few that work.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man has fullness under the left ribs, sweats and weight loss. The spleen extends to the umbilicus. The white cell count is very high, with neutrophils, myelocytes, basophils and a few blasts on the film.",
      prompt: "What is the diagnosis and which test confirms it?",
      keyPoints: ["Chronic myeloid leukaemia", "Full spectrum of myeloid cells and basophilia", "Massive splenomegaly", "BCR-ABL1 or the Philadelphia chromosome"],
      model: "Chronic myeloid leukaemia. A very high count with myeloid cells at every stage, basophilia and a massive spleen is typical. Demonstrating the BCR-ABL1 fusion, from the t(9;22) Philadelphia chromosome, confirms it, and treatment is a tyrosine kinase inhibitor.",
      answerLabel: "Chronic myeloid leukaemia",
      rule: "Big spleen, all stages of myeloid cells: CML.",
    },
    q3: {
      kind: "management",
      stem: "A 30-year-old woman had chemotherapy for acute myeloid leukaemia eight days ago. She has a temperature of 38.4 degrees and feels shivery but her blood pressure is normal.",
      lead: "What is the most appropriate immediate action?",
      options: [
        { text: "Give empirical broad-spectrum intravenous antibiotics immediately", why: "Correct. Suspected neutropenic sepsis is treated before the count or cultures are back." },
        { text: "Wait for the neutrophil count before deciding", why: "Delay increases mortality.", errorType: "sequencing" },
        { text: "Give oral paracetamol and review in the morning", why: "Fever may be the only sign of life-threatening sepsis.", errorType: "application" },
        { text: "Start oral antibiotics and send her home", why: "She needs urgent hospital assessment and intravenous treatment first.", errorType: "threshold" },
        { text: "Arrange a routine chest radiograph before treatment", why: "Investigations must not delay antibiotics.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Cultures are taken, but antibiotics are not delayed for them.",
      rule: "Fever after chemotherapy: antibiotics within the hour.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 3-year-old is brought to the GP with a week of pallor and widespread petechiae. The spleen is palpable.",
      lead: "What is the most appropriate action?",
      options: [
        { text: "Refer for immediate specialist paediatric assessment", why: "Correct. Unexplained petechiae or hepatosplenomegaly in a child needs same-day assessment for leukaemia." },
        { text: "Arrange a blood count for next week", why: "Too slow for a possible acute leukaemia.", errorType: "threshold" },
        { text: "Prescribe iron and review in a month", why: "Assumes a cause without evidence and ignores the red flags.", errorType: "application" },
        { text: "Reassure that this is a viral rash", why: "Petechiae with splenomegaly and pallor are not explained by a simple viral illness.", errorType: "discrimination" },
        { text: "Start oral prednisolone for immune thrombocytopenia", why: "Steroids before diagnosis can partially treat and mask leukaemia.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The combination of marrow failure signs and organomegaly in a child is acute leukaemia until proven otherwise.",
      rule: "Child with petechiae and a big spleen: same day.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A day after starting chemotherapy for a leukaemia with a very high white count, a patient passes little urine. Potassium, phosphate and urate are high and calcium is low.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Tumour lysis syndrome", why: "Correct. Dying cells release potassium, phosphate and nucleic acids; phosphate binds calcium." },
        { text: "Neutropenic sepsis", why: "Does not produce this biochemical pattern.", errorType: "discrimination" },
        { text: "Disseminated intravascular coagulation", why: "A clotting disorder, shown on the clotting screen.", errorType: "discrimination" },
        { text: "Hypercalcaemia of malignancy", why: "Calcium is low here.", errorType: "reading" },
        { text: "Syndrome of inappropriate antidiuretic hormone secretion", why: "Causes low sodium, not this pattern.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Prevention with fluids and a urate-lowering agent starts before chemotherapy in high-risk patients.",
      rule: "High potassium, phosphate and urate, low calcium: tumour lysis.",
    },
  },
  levels: {
    "Acquired genetic change in a blood stem or progenitor cell": { beginner: "A DNA fault in one young blood cell" },
    "A clone proliferates and fails to mature": { beginner: "It multiplies and never matures" },
    "Leukaemic cells replace normal marrow": { beginner: "The marrow is crowded out" },
    "Fatigue, pallor and breathlessness": { beginner: "Tired, pale, breathless" },
    "Petechiae, bruising and bleeding": { beginner: "Spots, bruises and bleeding" },
    "Infection and neutropenic sepsis": { beginner: "Serious infections" },
    "Blasts on the film with anaemia and thrombocytopenia": { beginner: "Immature cells seen in the blood" },
    "Lymphadenopathy, hepatosplenomegaly, bone pain": { beginner: "Swollen glands, big liver and spleen, sore bones" },
    "Tumour lysis syndrome and leucostasis": { beginner: "Dying or crowded cancer cells harm organs" },
  },
  enquiry: {
    opening: "Chronic myeloid leukaemia went from a fatal disease to one controlled by a daily tablet once its single driving fault was understood.",
    questions: [
      {
        question: "Can people with chronic myeloid leukaemia safely stop their tyrosine kinase inhibitor?",
        status: "emerging",
        answer: {
          beginner: "Some can. If the leukaemia has been undetectable for years, a proportion of people stay well after stopping, but others relapse and need to restart, so it is done only with close blood test monitoring.",
          student: "In people with a sustained deep molecular response, stopping treatment under frequent BCR-ABL1 monitoring leads to lasting treatment-free remission in a substantial minority to about half; most relapses occur in the first months and respond to restarting the drug.",
          advanced: "Why some remain in remission is not settled. Residual leukaemic stem cells can often still be detected, which suggests immune control of a persisting clone and not eradication. Predictors under study include duration of treatment and of deep response, and measures of immune cell function.",
        },
        discriminate: "Comparing immune profiles and residual disease measurements between those who relapse and those who do not would test the immune control hypothesis.",
        limits: "Criteria for attempting discontinuation vary, long-term follow-up is still accumulating, and the approach does not apply to advanced-phase disease.",
        claims: ["HAEM-LEUK-010"],
      },
    ],
  },
  sources: [S.cg151, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-LEUK-010", text: "Normal haematopoiesis, clonal origin and maturation arrest, marrow failure and its three consequences, tissue infiltration, the clinical and film features of ALL, AML, CML and CLL, the Philadelphia chromosome and BCR-ABL1, acute promyelocytic leukaemia and DIC, tumour lysis and leucostasis, transformation of chronic leukaemias, and the outline of treatment-free remission in CML. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-LEUK-001", text: "NICE NG12 (updated April 2026): in adults with pallor, persistent fatigue, unexplained fever, unexplained persistent or recurrent infection, generalised lymphadenopathy, unexplained bruising, bleeding or petechiae, or hepatosplenomegaly, consider a very urgent (within 48 hours) full blood count. Refer children and young people for immediate specialist assessment if they have unexplained petechiae or hepatosplenomegaly, and offer a very urgent full blood count for pallor, persistent fatigue, unexplained fever, persistent infection, generalised lymphadenopathy, persistent or unexplained bone pain, or unexplained bruising or bleeding.", source: "nice-ng12", locator: "Recommendations 1.10.1 to 1.10.3", review: "unreviewed" },
    { id: "HAEM-LEUK-002", text: "NICE CG151: suspect neutropenic sepsis in anyone having anticancer treatment who becomes unwell and refer immediately. Treat it as an acute medical emergency and offer empirical antibiotics immediately: piperacillin with tazobactam monotherapy, with no aminoglycoside and no empirical glycopeptide (even with a central line) unless there are specific indications, and do not remove the central line as part of initial management. Initial assessment: history, examination, full blood count, kidney and liver function with albumin, CRP, lactate and blood culture (plus a peripheral culture if there is a central line, and urinalysis in children under 5); no chest X-ray unless clinically indicated. Confirm the diagnosis when neutrophils are 0.5 x 10^9/L or lower with a temperature above 38 °C or other signs of sepsis. Assess risk within 24 hours with a validated score and consider outpatient antibiotics for low-risk patients. Offer adults expected to become significantly neutropenic on chemotherapy fluoroquinolone prophylaxis (ciprofloxacin is the licensed option; see MHRA fluoroquinolone warnings); do not routinely offer G-CSF for prevention. Give everyone on anticancer treatment written and oral information and 24-hour contact details.", source: "nice-cg151", locator: "Recommendations 1.1 to 1.5", review: "unreviewed" },
    { id: "HAEM-LEUK-020", text: "Marrow examination, flow cytometry and genetic testing, same-day haematology discussion, empirical intravenous antibiotics within one hour for suspected neutropenic sepsis, tumour lysis prevention with fluids and allopurinol or rasburicase, phased chemotherapy, tyrosine kinase inhibitors in CML, active monitoring in early CLL, stem cell transplantation, and immediate all-trans retinoic acid in suspected acute promyelocytic leukaemia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
