import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Pancytopenia: causes, approach and aplastic anaemia as the model of marrow failure.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and
 * management points are flagged as unchecked.
 */
export const pancytopenia: TopicPage = {
  slug: "pancytopenia",
  vignette: {
    text:
      "A 23-year-old woman has felt exhausted for three weeks. Her gums bleed when she brushes her teeth, her last period was much heavier than usual and she has a scatter of pinpoint red spots on her shins. She has a sore throat and a temperature of 38.2 °C. She has no enlarged lymph nodes and her spleen is not palpable. Her haemoglobin, white cell count and platelet count are all low, with a low reticulocyte count.",
    question: "What does a fall in all three cell lines together tell you about where the problem lies?",
    reveal:
      "Pancytopenia. Red cells, white cells and platelets come from the same marrow stem cells, so a fall in all three with few reticulocytes points to a failure of production: an empty marrow (aplastic anaemia), a marrow replaced by leukaemia or other infiltrate, or ineffective production as in severe B12 or folate deficiency. She needs an urgent blood film and same-day haematology assessment, treatment of the fever as neutropenic sepsis, and a bone marrow examination.",
  },
  summary: {
    beginner:
      "Pancytopenia means all three kinds of blood cell are low: red cells, white cells and platelets. The person is tired and pale, catches infections and bruises or bleeds easily. It usually means the bone marrow is not producing cells properly, or occasionally that the spleen is removing them. The cause must be found quickly because some causes, such as leukaemia, are emergencies.",
    student:
      "Pancytopenia is a reduction in haemoglobin, neutrophils and platelets together. Causes by mechanism. Reduced production: aplastic anaemia (idiopathic or immune, drugs, viruses, inherited), cytotoxic chemotherapy and radiotherapy, marrow infiltration (acute leukaemia, lymphoma, myeloma, metastatic carcinoma, myelofibrosis), ineffective haematopoiesis (B12 or folate deficiency, myelodysplastic syndrome), severe infection including HIV. Increased destruction or pooling: hypersplenism (often portal hypertension), systemic lupus erythematosus, paroxysmal nocturnal haemoglobinuria (PNH). Work up with a blood film, reticulocyte count, haematinics, liver function, virology and usually a bone marrow aspirate and trephine. Support with transfusion and prompt treatment of infection while the cause is treated.",
    advanced:
      "A cellular or hypercellular marrow with peripheral pancytopenia (megaloblastic anaemia, myelodysplasia, hypersplenism, early leukaemia) must be separated from a hypocellular one (aplastic anaemia, hypoplastic myelodysplasia), and the trephine, not the aspirate, makes that distinction. Acquired aplastic anaemia is in most cases an autoimmune attack on stem cells and overlaps with PNH and with inherited marrow failure syndromes that may first present in adulthood.",
  },
  normal: {
    beginner: "The soft centre of the bones makes all blood cells from one kind of parent cell. It replaces billions of cells every day.",
    student:
      "Haematopoietic stem cells in the marrow self-renew and differentiate into myeloid and lymphoid progenitors. Red cells last about 120 days, platelets about a week to ten days and neutrophils hours, so production must be continuous. The spleen removes old cells and holds a share of the platelets.",
    advanced: "Because the lineages have different lifespans, counts fall in a characteristic order when production stops abruptly: neutrophils first, platelets next and haemoglobin last.",
  },
  keyPoints: [
    "All three lineages low points to the marrow, or to the spleen.",
    "Ask first: is this acute leukaemia? Look at the film for blasts.",
    "Low reticulocytes mean failure of production.",
    "Always check B12 and folate: a reversible cause that can look alarming.",
    "Fever with pancytopenia is treated as neutropenic sepsis.",
    "A bone marrow trephine distinguishes an empty marrow from a full but ineffective or infiltrated one.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Stem cell injury, marrow infiltration, ineffective production or splenic pooling",
      why: {
        beginner: "The blood factory is damaged, crowded out, working badly, or its products are being held in the spleen.",
        student: "Immune attack, drugs (chemotherapy, chloramphenicol, methotrexate, azathioprine), viruses (hepatitis, parvovirus B19, HIV, Epstein-Barr virus), malignancy, B12 or folate deficiency, or portal hypertension with splenomegaly.",
      },
      claims: ["HAEM-PAN-010"],
    },
    {
      id: "failure",
      kind: "process",
      label: "Marrow output of all three lineages falls",
      from: [{ id: "cause", verb: "reduces effective haematopoiesis, so", type: "causes" }],
      predict: "Neutrophils live for hours, platelets for days and red cells for months. In what order will the counts fall?",
      why: {
        beginner: "Because every blood cell comes from the same parent cells, all three types fall together.",
        student: "Loss or crowding of stem cells reduces all lineages. In megaloblastic anaemia and myelodysplasia the marrow is full but precursors die before release (ineffective haematopoiesis).",
      },
      claims: ["HAEM-PAN-010"],
    },
    {
      id: "counts",
      kind: "lab",
      label: "Low haemoglobin, neutrophils and platelets; low reticulocytes",
      from: [{ id: "failure", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "The blood count shows all three cell types are low, and few young red cells are being released.",
        student: "A low reticulocyte count confirms underproduction. The film adds the cause: blasts (leukaemia), macrocytes and hypersegmented neutrophils (B12 or folate), dysplastic cells (myelodysplasia), teardrop cells and a leucoerythroblastic picture (infiltration or fibrosis).",
      },
      claims: ["HAEM-PAN-010"],
    },
    {
      id: "anaemia",
      kind: "symptom",
      label: "Fatigue, breathlessness, pallor",
      from: [{ id: "counts", verb: "low haemoglobin reduces oxygen carriage, felt as", type: "causes" }],
      why: "Reduced oxygen delivery causes tiredness, exertional breathlessness and palpitations; pallor is seen in the conjunctivae.",
      claims: ["HAEM-PAN-010"],
    },
    {
      id: "bleeding",
      kind: "sign",
      label: "Petechiae, bruising, mucosal bleeding",
      from: [{ id: "counts", verb: "low platelets impair primary haemostasis, seen as", type: "causes" }],
      why: {
        beginner: "Too few platelets to plug small leaks, so tiny red spots, bruises, and gum and nose bleeds appear.",
        student: "Thrombocytopenic bleeding is from skin and mucosa: petechiae, purpura, epistaxis, gum bleeding, menorrhagia.",
      },
      claims: ["HAEM-PAN-010"],
    },
    {
      id: "infection",
      kind: "symptom",
      label: "Fever, mouth ulcers, recurrent infection",
      from: [{ id: "counts", verb: "low neutrophils remove first-line defence, causing", type: "causes" }],
      why: "Bacterial and fungal infections arise from mouth, gut and skin flora, with few localising signs when the neutrophil count is very low.",
      claims: ["HAEM-PAN-010"],
    },
    {
      id: "sepsis",
      kind: "complication",
      label: "Neutropenic sepsis",
      from: [{ id: "infection", verb: "can progress within hours to", type: "risk" }],
      why: {
        beginner: "With almost no white cells an infection can spread into the blood very quickly.",
        student: "The commonest cause of death in severe marrow failure. Needs empirical intravenous antibiotics within one hour.",
      },
      claims: ["HAEM-PAN-010"],
    },
    {
      id: "haemorrhage",
      kind: "complication",
      label: "Major haemorrhage, including intracranial",
      from: [{ id: "bleeding", verb: "at very low platelet counts can become", type: "risk" }],
      why: "Spontaneous serious bleeding becomes more likely at very low platelet counts, and with fever, sepsis or coagulopathy (as in acute promyelocytic leukaemia).",
      claims: ["HAEM-PAN-010"],
    },
  ],
  mindMap: [
    { label: "Empty marrow", items: ["Aplastic anaemia", "Chemotherapy and radiotherapy", "Drugs", "Viral infection", "Inherited marrow failure"] },
    { label: "Replaced marrow", items: ["Acute leukaemia", "Lymphoma", "Myeloma", "Metastatic carcinoma", "Myelofibrosis"] },
    { label: "Ineffective marrow", items: ["B12 deficiency", "Folate deficiency", "Myelodysplastic syndrome"] },
    { label: "Peripheral loss", items: ["Hypersplenism", "Systemic lupus erythematosus", "Paroxysmal nocturnal haemoglobinuria", "Overwhelming sepsis"] },
    { label: "Support", items: ["Red cell transfusion", "Platelet transfusion", "Broad-spectrum antibiotics", "Irradiated blood products when indicated"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and breathlessness on exertion", node: "anaemia", presents: ["fatigue", "breathlessness"] },
      { text: "Easy bruising, nosebleeds, bleeding gums, heavy periods", node: "bleeding", presents: ["bruising", "epistaxis-presentation"] },
      { text: "Fever, sore throat, mouth ulcers, repeated infections", node: "infection", presents: ["fever", "sore-throat"] },
      { text: "Weight loss, night sweats or bone pain suggesting malignancy", node: "cause", presents: ["weight-loss", "bone-pain"] },
    ],
    signs: [
      { text: "Pallor", node: "anaemia", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Petechiae and purpura", node: "bleeding", presents: ["purpuric-petechial-rash"] },
      { text: "Splenomegaly or lymphadenopathy point away from aplastic anaemia, towards infiltration or hypersplenism", node: "cause", presents: ["organomegaly", "lymphadenopathy"] },
      { text: "Signs of chronic liver disease", node: "cause" },
    ],
    labs: [
      { text: "Low haemoglobin, neutrophils and platelets", node: "counts", presents: ["anaemia-presentation"] },
      { text: "Low reticulocyte count", node: "counts" },
      { text: "Raised mean cell volume in B12 or folate deficiency, myelodysplasia and aplastic anaemia", node: "counts" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count, reticulocytes and urgent blood film",
        shows: {
          beginner: "Confirms that all three cell types are low and lets an expert look at the cells directly.",
          student: "The film is the most important first test: blasts, dysplasia, megaloblastic change or a leucoerythroblastic picture direct everything that follows.",
        },
        node: "counts",
        claims: ["HAEM-PAN-001", "HAEM-PAN-020"],
      },
      { test: "B12, folate, ferritin, liver and renal function, lactate dehydrogenase, coagulation screen", shows: "Reversible deficiency, liver disease, cell turnover and coagulopathy.", node: "cause", claims: ["HAEM-PAN-020"] },
      { test: "HIV, hepatitis B and C serology; other virology and autoimmune screen as indicated; medication review", shows: "Infective, autoimmune and drug causes.", node: "cause", claims: ["HAEM-PAN-020"] },
    ],
    confirmatory: [
      {
        test: "Bone marrow aspirate and trephine biopsy",
        shows: {
          beginner: "A sample from the hip bone shows whether the marrow is empty, full of abnormal cells or working badly.",
          student: "Cellularity (hypocellular in aplastic anaemia), blasts, dysplasia, infiltration and fibrosis; with cytogenetics and flow cytometry.",
        },
        node: "failure",
        claims: ["HAEM-PAN-020"],
      },
    ],
    definitive: [
      { test: "Flow cytometry for a PNH clone; abdominal ultrasound for spleen size and portal hypertension; inherited marrow failure tests in younger patients", shows: "Specific causes that change treatment.", node: "cause", claims: ["HAEM-PAN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Fever or signs of sepsis with neutropenia: cultures and empirical intravenous broad-spectrum antibiotics within one hour", claims: ["HAEM-PAN-002", "HAEM-PAN-020"] },
      { action: "Blasts on the film, severe cytopenias or bleeding: same-day haematology referral", claims: ["HAEM-PAN-001", "HAEM-PAN-020"] },
      { action: "Active bleeding with thrombocytopenia: platelet transfusion and correction of coagulopathy", claims: ["HAEM-PAN-020"] },
    ],
    firstLine: [
      { action: "Supportive transfusion of red cells and platelets guided by symptoms and local thresholds; stop any suspect drug", claims: ["HAEM-PAN-020"] },
      { action: "Replace B12 or folate if deficient (give B12 before or with folate if both may be low)", claims: ["HAEM-PAN-020"] },
    ],
    definitive: [
      { action: "Treat the cause: chemotherapy for leukaemia or lymphoma; for severe aplastic anaemia, allogeneic stem cell transplant in younger patients with a matched donor, otherwise immunosuppression (antithymocyte globulin with ciclosporin)", claims: ["HAEM-PAN-020"] },
    ],
    escalation: [
      { action: "Failure to respond or transfusion dependence: specialist centre review for transplant, thrombopoietin receptor agonists, iron chelation and trials", claims: ["HAEM-PAN-020"] },
    ],
  },
  reasoning: [
    { answer: "Marrow stem cells continuously produce red cells, white cells and platelets, each with a different lifespan." },
    { answer: "Production fails through an empty, replaced or ineffective marrow, or cells are pooled and destroyed peripherally." },
    { answer: "Anaemia, infection and bleeding develop together." },
    { answer: "Tiredness and pallor with bruising, petechiae, mucosal bleeding and fever or recurrent infection." },
    { answer: "Aplastic anaemia, acute leukaemia, myelodysplasia, B12 or folate deficiency, marrow infiltration, hypersplenism, drugs, HIV." },
    { answer: "Fever with neutropenia, blasts on the film, active bleeding or neurological symptoms with very low platelets." },
    { answer: "Make the patient safe with antibiotics and transfusion, find the mechanism with film and marrow, then treat the cause." },
    { answer: "Marrow cellularity, presence of blasts or dysplasia, a reversible deficiency or drug, spleen size, age and donor availability." },
  ],
  twist: {
    change: "A 78-year-old woman who eats little and has numb feet has a haemoglobin of 62 g/L with a very high mean cell volume, a low white cell count and low platelets. The film shows oval macrocytes and hypersegmented neutrophils.",
    consequence: "Severe B12 deficiency can cause pancytopenia with a strikingly abnormal marrow that is completely reversible. Check B12 and folate and treat before considering a marrow biopsy; transfuse cautiously, if at all, because she has adapted to the anaemia and is at risk of fluid overload.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "After a sudden complete halt in marrow production, explain the order in which the three blood counts fall.",
      prompt: "Use the lifespan of each cell.",
      keyPoints: ["Neutrophils survive hours: fall within days", "Platelets survive about a week to ten days: fall next", "Red cells survive about 120 days: haemoglobin falls slowly", "Early presentation is with infection and bleeding rather than anaemia"],
      model: "Each count falls at a rate set by the cell's lifespan. Neutrophils, lasting hours, fall first; platelets follow over one to two weeks; red cells last about four months, so haemoglobin drifts down slowly unless there is bleeding. Sudden marrow failure therefore shows itself first as infection and bleeding.",
      rule: "Shortest-lived cells fall first.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old man with alcohol-related cirrhosis has mildly low haemoglobin, white cells and platelets, a spleen palpable below the costal margin and a normal reticulocyte count. He is well.",
      prompt: "What is the most likely mechanism of his pancytopenia?",
      keyPoints: ["Portal hypertension enlarges the spleen", "Enlarged spleen pools and destroys cells", "Marrow is active (reticulocytes not low)", "Counts are mildly, not severely, reduced"],
      model: "Hypersplenism. Portal hypertension has enlarged the spleen, which sequesters all three cell lines. The marrow is working, so reticulocytes are preserved and the cytopenias are modest.",
      answerLabel: "Hypersplenism",
      rule: "Big spleen, modest cytopenias, active marrow.",
    },
    q3: {
      kind: "investigation",
      stem: "A 30-year-old has new pancytopenia with fever and bruising. No film has yet been reported.",
      lead: "Which investigation is most important to obtain first?",
      options: [
        { text: "Blood film", why: "Correct. Rapid, and will show blasts, dysplasia or megaloblastic change that direct urgent care." },
        { text: "Bone marrow trephine", why: "Usually needed, but after the film and initial stabilisation.", errorType: "sequencing" },
        { text: "CT of chest, abdomen and pelvis", why: "May follow if infiltration is suspected; does not show the blood cells.", errorType: "sequencing" },
        { text: "Serum erythropoietin", why: "Does not explain a fall in three lineages.", errorType: "application" },
        { text: "Haemoglobin electrophoresis", why: "Tests for haemoglobinopathy, not marrow failure.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The film is available within the hour and distinguishes leukaemia from other causes.",
      rule: "Pancytopenia: look at the film today.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 26-year-old with pancytopenia has no lymphadenopathy or splenomegaly. The film shows no abnormal cells. The trephine is markedly hypocellular and largely replaced by fat.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Aplastic anaemia", why: "Correct. An empty, fatty marrow without abnormal cells or organomegaly." },
        { text: "Acute myeloid leukaemia", why: "The marrow would be packed with blasts.", errorType: "discrimination" },
        { text: "Megaloblastic anaemia", why: "The marrow is hypercellular with megaloblasts.", errorType: "discrimination" },
        { text: "Hypersplenism", why: "Needs a large spleen and shows an active marrow.", errorType: "mechanism" },
        { text: "Myelofibrosis", why: "Shows fibrosis, a leucoerythroblastic film and massive splenomegaly.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Hypocellular marrow with pancytopenia and no infiltrate defines aplastic anaemia.",
      rule: "Empty marrow, no spleen, no blasts: aplasia.",
    },
    q5: {
      kind: "management",
      stem: "A woman with pancytopenia awaiting a marrow biopsy develops a temperature of 38.5 °C. Her neutrophil count yesterday was very low. She looks well.",
      lead: "What should be done now?",
      options: [
        { text: "Blood cultures and intravenous broad-spectrum antibiotics within one hour", why: "Correct. Fever with severe neutropenia is treated as neutropenic sepsis however well the patient looks." },
        { text: "Oral antibiotics and review tomorrow", why: "Under-treats a potentially fatal infection.", errorType: "application" },
        { text: "Paracetamol and observe for a focus", why: "A focus may never appear; delay is dangerous.", errorType: "sequencing" },
        { text: "Bring the marrow biopsy forward", why: "Diagnosis matters, but sepsis treatment comes first.", errorType: "sequencing" },
        { text: "Platelet transfusion", why: "She is not bleeding; this does not treat infection.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Neutropenic sepsis is the main early cause of death in marrow failure.",
      rule: "Fever plus no neutrophils: antibiotics within the hour.",
      safetyCritical: true,
    },
  },
  levels: {
    "Stem cell injury, marrow infiltration, ineffective production or splenic pooling": { beginner: "The marrow is damaged, crowded or not working" },
    "Marrow output of all three lineages falls": { beginner: "Fewer blood cells of every kind are made" },
    "Low haemoglobin, neutrophils and platelets; low reticulocytes": { beginner: "All three blood counts are low" },
    "Fatigue, breathlessness, pallor": { beginner: "Tired, breathless and pale" },
    "Petechiae, bruising, mucosal bleeding": { beginner: "Red spots, bruises and bleeding gums" },
    "Fever, mouth ulcers, recurrent infection": { beginner: "Fevers and infections" },
    "Neutropenic sepsis": { beginner: "Dangerous blood infection" },
    "Major haemorrhage, including intracranial": { beginner: "Serious bleeding" },
  },
  enquiry: {
    opening: "In aplastic anaemia the marrow is empty, yet in many patients the stem cells have not simply worn out.",
    questions: [
      {
        question: "Why does suppressing the immune system restore blood counts in many people with aplastic anaemia?",
        status: "established",
        answer: {
          beginner: "In most cases the person's own immune cells are attacking the marrow's parent cells. Calming the immune system lets the surviving parent cells recover and start making blood again.",
          student: "Acquired aplastic anaemia is usually caused by T cells that destroy haematopoietic stem cells. Antithymocyte globulin with ciclosporin removes or inhibits those T cells, and a majority of patients respond, which supports the autoimmune model.",
          advanced: "The antigen that the T cells recognise is not known. Responses are often partial, relapse occurs, and some patients later develop clonal disorders such as PNH or myelodysplasia, suggesting that immune escape by abnormal clones is part of the same process.",
        },
        discriminate: "Would a patient with an inherited marrow failure syndrome, where the stem cells themselves are defective, respond to immunosuppression?",
        limits: "The model is inferred largely from treatment response and laboratory studies; the triggering antigen remains unidentified.",
        claims: ["HAEM-PAN-010"],
      },
    ],
  },
  sources: [S.cg151, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-PAN-010", text: "Haematopoiesis and blood cell lifespans; causes of pancytopenia by mechanism (aplasia, infiltration, ineffective haematopoiesis, peripheral destruction and hypersplenism); film and marrow findings in each; clinical consequences of anaemia, neutropenia and thrombocytopenia; the autoimmune model of acquired aplastic anaemia and its overlap with PNH. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-PAN-001", text: "NICE NG12 (updated April 2026): in adults with pallor, persistent fatigue, unexplained fever, unexplained persistent or recurrent infection, generalised lymphadenopathy, unexplained bruising, bleeding or petechiae, or hepatosplenomegaly, consider a very urgent (within 48 hours) full blood count. Refer children and young people for immediate specialist assessment if they have unexplained petechiae or hepatosplenomegaly, and offer a very urgent full blood count for pallor, persistent fatigue, unexplained fever, persistent infection, generalised lymphadenopathy, persistent or unexplained bone pain, or unexplained bruising or bleeding.", source: "nice-ng12", locator: "Recommendations 1.10.1 to 1.10.3", review: "unreviewed" },
    { id: "HAEM-PAN-002", text: "NICE CG151: suspect neutropenic sepsis in anyone having anticancer treatment who becomes unwell and refer immediately. Treat it as an acute medical emergency and offer empirical antibiotics immediately: piperacillin with tazobactam monotherapy, with no aminoglycoside and no empirical glycopeptide (even with a central line) unless there are specific indications, and do not remove the central line as part of initial management. Initial assessment: history, examination, full blood count, kidney and liver function with albumin, CRP, lactate and blood culture (plus a peripheral culture if there is a central line, and urinalysis in children under 5); no chest X-ray unless clinically indicated. Confirm the diagnosis when neutrophils are 0.5 x 10^9/L or lower with a temperature above 38 °C or other signs of sepsis. Assess risk within 24 hours with a validated score and consider outpatient antibiotics for low-risk patients. Offer adults expected to become significantly neutropenic on chemotherapy fluoroquinolone prophylaxis (ciprofloxacin is the licensed option; see MHRA fluoroquinolone warnings); do not routinely offer G-CSF for prevention. Give everyone on anticancer treatment written and oral information and 24-hour contact details.", source: "nice-cg151", locator: "Recommendations 1.1 to 1.5", review: "unreviewed" },
    { id: "HAEM-PAN-020", text: "Urgent blood film and reticulocyte count; haematinics, liver function, virology and autoimmune screen; bone marrow aspirate and trephine; PNH flow cytometry and abdominal ultrasound; same-day haematology referral for blasts, severe cytopenias or bleeding; empirical intravenous antibiotics within one hour for neutropenic fever; transfusion support; B12 and folate replacement; allogeneic transplant or antithymocyte globulin with ciclosporin for severe aplastic anaemia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
