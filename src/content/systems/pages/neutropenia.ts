import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Neutropenia, including neutropenic sepsis. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const neutropenia: TopicPage = {
  slug: "neutropenia",
  vignette: {
    text:
      "A 58-year-old woman had her second cycle of chemotherapy for breast cancer nine days ago. This evening she feels shivery and unwell, and her temperature at home is 38.6 °C. She has no cough, no urinary symptoms and no rash. In the emergency department her pulse is 112 beats per minute and her blood pressure is 98/60 mmHg. Her chest is clear and there is no redness around her central line.",
    question: "Why is there so little to find on examination, and why can treatment not wait for the blood count?",
    reveal:
      "Neutropenic sepsis. Chemotherapy has stopped the marrow producing neutrophils, and the count reaches its lowest point about one to two weeks after a cycle. Without neutrophils there is no pus and few localising signs, so fever may be the only warning, and bacteria from the gut or skin can kill within hours. Take blood cultures and give empirical intravenous broad-spectrum antibiotics (piperacillin with tazobactam is the usual UK first choice) within one hour, without waiting for the neutrophil count.",
  },
  summary: {
    beginner:
      "Neutrophils are the white cells that arrive first to kill bacteria. Neutropenia means there are too few of them, most often because of chemotherapy, some medicines or a bone marrow problem. Infections can then spread very fast with few warning signs. A fever in someone with low neutrophils is an emergency that needs antibiotics into a vein straight away.",
    student:
      "Neutropenia is a neutrophil count below the reference range (about 1.5 to 2.0 x 10^9/L depending on the laboratory); risk of infection rises sharply below 0.5 x 10^9/L. Causes: reduced production (cytotoxic chemotherapy, drugs such as clozapine, carbimazole and methotrexate, marrow infiltration or failure, B12 or folate deficiency, viral infection), increased destruction or pooling (autoimmune, hypersplenism, overwhelming sepsis) and benign constitutional neutropenia in people of African or Middle Eastern family origin. Neutropenic sepsis is a neutrophil count of 0.5 x 10^9/L or lower with a temperature above 38 °C or other signs of sepsis in a person having anticancer treatment. It is a medical emergency: cultures, lactate and empirical intravenous piperacillin with tazobactam within one hour.",
    advanced:
      "The absolute count is only part of the risk: rate of fall, expected duration, mucosal barrier injury, indwelling lines and monocyte and lymphocyte function matter as much, which is why a stable constitutional neutropenia is harmless and a brief post-chemotherapy nadir with mucositis is dangerous. Fever can be absent in older people and those on corticosteroids, and paracetamol can mask it. Validated risk scores identify low-risk patients who can step down to oral antibiotics and early discharge.",
  },
  normal: {
    beginner: "The bone marrow makes huge numbers of neutrophils every day. They circulate for only hours, move into infected tissue, swallow bacteria and die, forming pus.",
    student:
      "Neutrophils develop from myeloid progenitors under granulocyte colony-stimulating factor (G-CSF) over about one to two weeks, with a large marrow reserve. Their circulating half-life is hours. They migrate to tissue by chemotaxis, phagocytose opsonised organisms and kill them by oxidative burst and granule enzymes.",
    advanced: "About half of intravascular neutrophils are marginated along vessel walls and are not counted; shifts between pools (exercise, adrenaline, corticosteroids) change the count without changing production.",
  },
  keyPoints: [
    "Fever in anyone on chemotherapy is neutropenic sepsis until the count proves otherwise.",
    "Neutropenic sepsis: neutrophils 0.5 x 10^9/L or lower with temperature above 38 °C or other signs of sepsis.",
    "Give intravenous broad-spectrum antibiotics within one hour; do not wait for the blood count.",
    "Signs of infection are muted: no pus, little consolidation, few urinary white cells.",
    "Sore throat or fever on clozapine or carbimazole: urgent full blood count.",
    "Mild, stable, isolated neutropenia in a well person of African family origin is often constitutional.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Chemotherapy, drugs, marrow disease or immune destruction",
      why: {
        beginner: "Something stops the marrow making neutrophils or destroys them faster than they are made.",
        student: "Cytotoxic drugs kill dividing precursors. Idiosyncratic drug reactions (clozapine, carbimazole, sulfasalazine, co-trimoxazole) cause agranulocytosis. Leukaemia, aplasia, megaloblastic anaemia, autoimmune disease and hypersplenism are other causes.",
      },
      claims: ["HAEM-NEUT-010"],
    },
    {
      id: "production",
      kind: "process",
      label: "Neutrophil supply falls below demand",
      from: [{ id: "cause", verb: "halts production or speeds loss, so", type: "causes" }],
      why: {
        beginner: "Neutrophils live only a few hours, so the blood runs out soon after the marrow stops making them.",
        student: "Because the cells are short-lived, the count falls once the marrow reserve is used. After chemotherapy the nadir is typically about 7 to 14 days after a cycle.",
      },
      claims: ["HAEM-NEUT-010"],
    },
    {
      id: "count",
      kind: "lab",
      label: "Low neutrophil count",
      from: [{ id: "production", verb: "is measured as", type: "reveals" }],
      why: "Infection risk rises as the count falls and with the length of time it stays low; it is greatest at 0.5 x 10^9/L or lower.",
      claims: ["HAEM-NEUT-010"],
    },
    {
      id: "barrier",
      kind: "process",
      label: "Mucosal damage and lines let bacteria in",
      from: [{ id: "cause", verb: "chemotherapy also injures gut lining, so", type: "causes" }],
      why: {
        beginner: "Chemotherapy makes the mouth and gut lining sore and leaky, and drips and lines break the skin.",
        student: "Mucositis allows translocation of Gram-negative bacilli (Escherichia coli, Klebsiella, Pseudomonas); central venous catheters admit skin organisms such as coagulase-negative staphylococci.",
      },
      claims: ["HAEM-NEUT-010"],
    },
    {
      id: "unchecked",
      kind: "process",
      label: "Bacteria multiply unchecked",
      from: [
        { id: "count", verb: "means no first-line defence, so", type: "causes" },
        { id: "barrier", verb: "supplies the organisms, so", type: "causes" },
      ],
      predict: "Pus is mostly dead neutrophils. What would an abscess or pneumonia look like in someone with none?",
      why: {
        beginner: "With no neutrophils to meet them, bacteria spread from the entry point into the blood.",
        student: "Local containment fails, so bacteraemia develops early. Prolonged neutropenia also allows invasive fungal infection (Candida, Aspergillus).",
      },
      claims: ["HAEM-NEUT-010"],
    },
    {
      id: "fever",
      kind: "symptom",
      label: "Fever, often the only symptom",
      from: [{ id: "unchecked", verb: "trigger cytokines from other cells, felt as", type: "causes" }],
      why: {
        beginner: "The body can still raise a temperature, so fever or feeling unwell may be the only clue.",
        student: "Macrophages still release pyrogenic cytokines. Rigors, malaise or new confusion may replace fever in older or steroid-treated patients.",
      },
      claims: ["HAEM-NEUT-010"],
    },
    {
      id: "muted",
      kind: "sign",
      label: "Few localising signs",
      from: [{ id: "count", verb: "means no pus or infiltrate, giving", type: "causes" }],
      why: "Erythema, swelling, pus, pyuria and radiographic consolidation all depend on neutrophil influx and may be absent.",
      claims: ["HAEM-NEUT-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Septic shock and death",
      from: [{ id: "unchecked", verb: "within hours can lead to", type: "risk" }],
      why: {
        beginner: "Without rapid antibiotics the infection can overwhelm the circulation in a few hours.",
        student: "Gram-negative bacteraemia causes vasodilatation, hypotension, raised lactate and multi-organ failure. Mortality rises with each hour of delay to antibiotics.",
      },
      claims: ["HAEM-NEUT-010"],
    },
  ],
  mindMap: [
    { label: "Reduced production", items: ["Cytotoxic chemotherapy", "Clozapine", "Carbimazole", "Leukaemia", "Aplastic anaemia", "B12 or folate deficiency", "Viral infection"] },
    { label: "Increased loss", items: ["Autoimmune neutropenia", "Hypersplenism", "Overwhelming sepsis", "Felty syndrome"] },
    { label: "Benign", items: ["Constitutional (ethnic) neutropenia", "Cyclical neutropenia"] },
    { label: "Organisms", items: ["Escherichia coli", "Klebsiella", "Pseudomonas aeruginosa", "Coagulase-negative staphylococci", "Candida", "Aspergillus"] },
    { label: "First hour", items: ["Blood cultures", "Lactate", "Intravenous antibiotics", "Fluids", "Senior review"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever or rigors after chemotherapy", node: "fever", presents: ["fever"] },
      { text: "Feeling generally unwell, or new confusion, without a fever", node: "fever", presents: ["deteriorating-patient"] },
      { text: "Sore mouth or throat, mouth ulcers", node: "barrier", presents: ["sore-throat"] },
      { text: "Diarrhoea, or perianal pain", node: "barrier", presents: ["perianal-symptoms"] },
      { text: "No symptoms: found on a routine count", node: "count", presents: ["incidental-findings"] },
    ],
    signs: [
      { text: "Tachycardia, hypotension, tachypnoea", node: "shock", presents: ["shock-presentation", "low-blood-pressure"] },
      { text: "Minimal redness at a line site that is nonetheless infected", node: "muted" },
      { text: "Clear chest and normal radiograph despite pneumonia", node: "muted" },
    ],
    labs: [
      { text: "Neutrophils 0.5 x 10^9/L or lower", node: "count" },
      { text: "Raised lactate and C-reactive protein", node: "shock" },
      { text: "Other cell lines also low if the marrow is failing", node: "production" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count with differential, urgently",
        shows: {
          beginner: "Counts the neutrophils. Treatment starts before the result is back.",
          student: "Confirms and grades neutropenia and shows whether other lineages are affected. Antibiotics are not delayed for it.",
        },
        node: "count",
        claims: ["HAEM-NEUT-001"],
      },
      { test: "Blood cultures (peripheral and from each line lumen), lactate, renal and liver function, C-reactive protein", shows: "Identifies the organism and the severity of sepsis.", node: "unchecked", claims: ["HAEM-NEUT-001"] },
    ],
    confirmatory: [
      { test: "Directed tests: urine culture, chest radiograph, swabs, stool and respiratory viral tests as symptoms suggest", shows: "Looks for a focus, accepting that typical findings may be absent.", node: "muted", claims: ["HAEM-NEUT-001", "HAEM-NEUT-020"] },
    ],
    definitive: [
      { test: "Unexplained or persistent neutropenia: blood film, B12 and folate, HIV and hepatitis serology, autoimmune screen, medication review, bone marrow examination if other lineages are affected", shows: "The underlying cause outside the chemotherapy setting.", node: "cause", claims: ["HAEM-NEUT-020"] },
      { test: "Persistent fever despite antibiotics: CT chest and fungal investigations", shows: "Invasive fungal infection.", node: "unchecked", claims: ["HAEM-NEUT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected neutropenic sepsis: treat as an emergency; cultures, then empirical intravenous piperacillin with tazobactam within one hour, without waiting for the count", claims: ["HAEM-NEUT-001", "HAEM-NEUT-020"] },
      { action: "Sepsis care alongside: oxygen if hypoxic, intravenous fluids, lactate, urine output, early senior and critical care review if shocked", claims: ["HAEM-NEUT-020"] },
    ],
    firstLine: [
      { action: "Check penicillin allergy and local policy for the alternative; do not add an aminoglycoside or a glycopeptide routinely unless there is a specific indication", claims: ["HAEM-NEUT-001"] },
      { action: "Review daily with culture results; assess risk of complications with a validated score, and step down to oral antibiotics or discharge those at low risk", claims: ["HAEM-NEUT-001"] },
    ],
    definitive: [
      { action: "Drug-induced agranulocytosis: stop the drug and do not re-challenge; clozapine requires registered blood monitoring", claims: ["HAEM-NEUT-020"] },
      { action: "Prevention: written advice and a 24-hour contact number for everyone on chemotherapy; G-CSF or antibiotic prophylaxis for selected regimens", claims: ["HAEM-NEUT-001", "HAEM-NEUT-020"] },
    ],
    escalation: [
      { action: "Fever persisting beyond several days of antibiotics: discuss with microbiology and haematology, look for fungal infection and line infection, consider empirical antifungal treatment and line removal", claims: ["HAEM-NEUT-020"] },
    ],
  },
  reasoning: [
    { answer: "Neutrophils are short-lived cells made continuously by the marrow that contain bacteria at the point of entry." },
    { answer: "Production stops or destruction rises, and the circulating count falls within days." },
    { answer: "Bacteria crossing damaged mucosa or lines are not contained and reach the blood, with few local signs." },
    { answer: "Fever or simply feeling unwell one to two weeks after chemotherapy, often with a normal examination." },
    { answer: "Drug fever, transfusion reaction, tumour fever, viral infection, thrombosis; for the low count itself, constitutional neutropenia, drugs, marrow failure." },
    { answer: "Any fever or sign of sepsis with a possible low count; hypotension, raised lactate or confusion signal shock." },
    { answer: "Antibiotics first and fast, then confirm the count, find the organism and tailor or step down." },
    { answer: "Risk score, culture results, penicillin allergy, persistent fever and expected duration of neutropenia." },
  ],
  twist: {
    change: "A 29-year-old man taking carbimazole for Graves' disease for five weeks develops a severe sore throat and a temperature of 39 °C.",
    consequence: "Agranulocytosis is a rare idiosyncratic reaction to carbimazole. He needs a same-day full blood count, the drug stopped, and if neutropenic, admission for intravenous antibiotics. Everyone starting carbimazole is warned to report sore throat, mouth ulcers or fever.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a neutropenic patient with a bacterial pneumonia may have a clear chest radiograph.",
      prompt: "What is consolidation made of?",
      keyPoints: ["Consolidation is alveoli filled with neutrophil-rich exudate", "No neutrophils, so little exudate", "Infection spreads to blood without local signs", "Fever may be the only sign"],
      model: "Radiographic consolidation and pus are largely neutrophils and the exudate they provoke. Without neutrophils there is little infiltrate, so the radiograph and examination can be normal while bacteria multiply and enter the blood. Fever is produced by other cells and may be the only clue.",
      rule: "No neutrophils, no pus, no signs.",
    },
    q2: {
      kind: "recognition",
      stem: "A man on chemotherapy telephones the ward: he had treatment ten days ago, feels shivery and has a temperature of 38.4 °C. He would prefer to take paracetamol and see how he is in the morning.",
      prompt: "What should he be told?",
      keyPoints: ["Timing matches the neutrophil nadir", "Fever may be the only sign of sepsis", "Needs immediate assessment and intravenous antibiotics", "Paracetamol masks fever and does not treat infection"],
      model: "Come to hospital now. This is suspected neutropenic sepsis and he needs assessment, cultures and intravenous antibiotics within the hour.",
      answerLabel: "Attend immediately",
      rule: "Fever on chemotherapy: come in now.",
    },
    q3: {
      kind: "management",
      stem: "A woman eight days after chemotherapy has a temperature of 38.7 °C and a pulse of 118 beats per minute. Blood cultures have been taken. The full blood count will take 45 minutes.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Give intravenous piperacillin with tazobactam now", why: "Correct. Empirical antibiotics are given within one hour without waiting for the count." },
        { text: "Wait for the neutrophil count before deciding", why: "Delay increases mortality; treatment is started on suspicion.", errorType: "sequencing" },
        { text: "Give oral co-amoxiclav and review in clinic", why: "Oral step-down is only for assessed low-risk patients after initial treatment.", errorType: "application" },
        { text: "Give G-CSF alone", why: "Does not treat established infection.", errorType: "mechanism" },
        { text: "Request a chest radiograph first", why: "Imaging must not delay antibiotics and is often normal.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Suspected neutropenic sepsis is treated immediately; the count confirms the diagnosis afterwards.",
      rule: "Antibiotics before the count.",
      safetyCritical: true,
    },
    q4: {
      kind: "discrimination",
      stem: "A well 32-year-old man of Nigerian family origin has a neutrophil count just below the reference range on three tests over two years. He takes no medicines, has no infections, and his haemoglobin, platelets and film are normal.",
      lead: "What is the most likely explanation?",
      options: [
        { text: "Benign constitutional neutropenia", why: "Correct. A mild, stable, isolated low count without infections is common in people of African family origin." },
        { text: "Acute leukaemia", why: "Would cause illness and other cytopenias or blasts.", errorType: "discrimination" },
        { text: "Aplastic anaemia", why: "Affects all three lineages.", errorType: "discrimination" },
        { text: "Drug-induced agranulocytosis", why: "He takes no drugs and the count is only mildly low.", errorType: "reading" },
        { text: "Cyclical neutropenia", why: "Causes periodic severe dips with mouth ulcers and infections.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Marrow reserve and function are normal, so there is no excess infection risk and no treatment is needed.",
      rule: "Mild, stable, isolated, well: think constitutional.",
    },
    q5: {
      kind: "management",
      stem: "A patient started clozapine six weeks ago. Routine monitoring shows a neutrophil count that has fallen into the severe range.",
      lead: "What should happen to the clozapine?",
      options: [
        { text: "Stop it immediately and seek haematology advice", why: "Correct. Clozapine-induced agranulocytosis can be fatal; the drug is stopped." },
        { text: "Halve the dose", why: "The reaction is idiosyncratic, not dose-related.", errorType: "mechanism" },
        { text: "Continue and recheck in a month", why: "Risks fatal sepsis.", errorType: "sequencing" },
        { text: "Continue and add prophylactic antibiotics", why: "Does not remove the cause.", errorType: "application" },
        { text: "Switch to carbimazole", why: "An unrelated antithyroid drug that itself causes agranulocytosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Mandatory blood monitoring exists to detect this; a severe fall means stopping the drug.",
      rule: "Clozapine and falling neutrophils: stop.",
      safetyCritical: true,
    },
  },
  levels: {
    "Chemotherapy, drugs, marrow disease or immune destruction": { beginner: "Chemotherapy, some medicines or marrow problems" },
    "Neutrophil supply falls below demand": { beginner: "The marrow cannot keep up" },
    "Low neutrophil count": { beginner: "Too few infection-fighting cells" },
    "Mucosal damage and lines let bacteria in": { beginner: "Sore gut lining and drips let germs in" },
    "Bacteria multiply unchecked": { beginner: "Germs spread with nothing to stop them" },
    "Fever, often the only symptom": { beginner: "A temperature may be the only clue" },
    "Few localising signs": { beginner: "No pus, little to see" },
    "Septic shock and death": { beginner: "Life-threatening blood infection" },
  },
  enquiry: {
    opening: "Two people can have the same low neutrophil count and face very different risks.",
    questions: [
      {
        question: "Why is constitutional neutropenia harmless when the same count after chemotherapy is dangerous?",
        status: "established",
        answer: {
          beginner: "The number in the blood is only part of the picture. A healthy marrow has a large store it can release when needed, and healthy skin and gut keep germs out. After chemotherapy the store is empty and the barriers are damaged.",
          student: "In constitutional neutropenia marrow reserve and neutrophil function are normal and the count rises appropriately with infection; mucosal barriers are intact. After chemotherapy the reserve is depleted, the count cannot rise, mucositis and lines provide entry, and other immune cells are also suppressed.",
          advanced: "Constitutional neutropenia in people of African ancestry is strongly associated with a variant affecting the Duffy antigen receptor gene, thought to alter neutrophil distribution between blood and tissues. The exact mechanism of the lower blood count is still being worked out, and using reference ranges derived from European populations risks excluding people unnecessarily from treatments such as clozapine.",
        },
        discriminate: "Does the neutrophil count rise normally during an infection or after a corticosteroid in someone with constitutional neutropenia?",
        limits: "Risk also depends on duration of neutropenia, which a single count cannot show.",
        claims: ["HAEM-NEUT-010"],
      },
    ],
  },
  sources: [S.cg151, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-NEUT-010", text: "Neutrophil production, kinetics and function; causes of neutropenia by mechanism, including cytotoxic chemotherapy and idiosyncratic drug reactions; timing of the post-chemotherapy nadir; mucosal barrier injury and typical organisms; muted inflammatory signs; progression to septic shock; constitutional neutropenia and its genetic association. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-NEUT-001", text: "NICE CG151: suspect neutropenic sepsis in anyone having anticancer treatment who becomes unwell and refer immediately. Treat it as an acute medical emergency and offer empirical antibiotics immediately: piperacillin with tazobactam monotherapy, with no aminoglycoside and no empirical glycopeptide (even with a central line) unless there are specific indications, and do not remove the central line as part of initial management. Initial assessment: history, examination, full blood count, kidney and liver function with albumin, CRP, lactate and blood culture (plus a peripheral culture if there is a central line, and urinalysis in children under 5); no chest X-ray unless clinically indicated. Confirm the diagnosis when neutrophils are 0.5 x 10^9/L or lower with a temperature above 38 °C or other signs of sepsis. Assess risk within 24 hours with a validated score and consider outpatient antibiotics for low-risk patients. Offer adults expected to become significantly neutropenic on chemotherapy fluoroquinolone prophylaxis (ciprofloxacin is the licensed option; see MHRA fluoroquinolone warnings); do not routinely offer G-CSF for prevention. Give everyone on anticancer treatment written and oral information and 24-hour contact details.", source: "nice-cg151", locator: "Recommendations 1.1 to 1.5", review: "unreviewed" },
    { id: "HAEM-NEUT-020", text: "Antibiotics within one hour (sepsis guidance); sepsis supportive care; work-up of unexplained neutropenia; stopping causative drugs and clozapine monitoring; investigation of persistent fever. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
