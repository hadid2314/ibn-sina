import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Multiple myeloma. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const multipleMyeloma: TopicPage = {
  slug: "multiple-myeloma",
  vignette: {
    text:
      "A 71-year-old woman has had worsening low back pain for three months that keeps her awake. She is tired, thirsty and constipated, and has had two chest infections this winter. Blood tests show a normocytic anaemia, a raised calcium, a raised creatinine and a very high erythrocyte sedimentation rate. Her alkaline phosphatase is normal.",
    question: "What single process explains bone pain, anaemia, a high calcium and failing kidneys together?",
    reveal:
      "Multiple myeloma. A clone of plasma cells in the bone marrow switches on osteoclasts (bone pain, fractures, hypercalcaemia), crowds out normal blood production (anaemia), and pours out a monoclonal immunoglobulin or light chain that damages the kidneys while normal antibodies fall (infections). Test serum protein electrophoresis and serum free light chains, confirm with a bone marrow biopsy and image the skeleton with whole-body MRI or low-dose CT.",
  },
  summary: {
    beginner:
      "Myeloma is a cancer of plasma cells, the bone marrow cells that make antibodies. The cancer cells make one useless antibody in huge amounts, weaken the bones, crowd out normal blood cells and can damage the kidneys. It causes bone pain, tiredness and infections. Treatment controls it, often for years, but does not usually cure it.",
    student:
      "Malignant clonal proliferation of plasma cells in bone marrow producing a monoclonal immunoglobulin (paraprotein, usually IgG or IgA) and/or free light chains. End-organ damage is remembered as CRAB: raised Calcium, Renal impairment, Anaemia, Bone lesions. Also recurrent infection (immunoparesis), hyperviscosity and amyloid light-chain (AL) amyloidosis. Investigate with serum protein electrophoresis and immunofixation, serum free light chains (or urinary Bence Jones protein), then bone marrow biopsy and whole-body cross-sectional imaging. Preceded by monoclonal gammopathy of undetermined significance (MGUS), which needs monitoring only. Treatment combines a proteasome inhibitor, an immunomodulatory drug, dexamethasone and often an anti-CD38 antibody, with autologous stem cell transplant in fitter patients, plus bisphosphonates and supportive care.",
    advanced:
      "Myeloma sits at the end of a spectrum: MGUS, smouldering myeloma, then symptomatic disease, with progression driven by accumulating genetic lesions and changes in the marrow niche. Diagnostic criteria now also accept biomarkers of imminent organ damage (a very high marrow plasma cell percentage, a very abnormal light chain ratio, or more than one focal lesion on MRI) so that treatment can begin before CRAB features appear. A minority of cases secrete light chains only or almost nothing, so a normal electrophoresis does not exclude the disease.",
  },
  normal: {
    beginner: "Plasma cells live in the bone marrow and make antibodies. Many different plasma cells make many different antibodies, so the body can fight many infections.",
    student:
      "Plasma cells are terminally differentiated B cells. Each secretes one immunoglobulin of two heavy and two light chains (kappa or lambda); the normal population is polyclonal. Bone is remodelled by balanced osteoclast resorption and osteoblast formation.",
    advanced: "Light chains are made in slight excess, filtered by the glomerulus and reabsorbed and catabolised in the proximal tubule, so the serum free light chain ratio depends on renal function as well as production.",
  },
  keyPoints: [
    "CRAB: raised calcium, renal impairment, anaemia, bone lesions.",
    "Persistent back pain in an older person with anaemia, raised calcium or raised ESR: test for myeloma.",
    "Serum protein electrophoresis plus serum free light chains; electrophoresis alone can miss light-chain disease.",
    "Alkaline phosphatase is typically normal and isotope bone scans can be negative, because osteoblasts are suppressed.",
    "Back pain with leg weakness or sphincter disturbance is spinal cord compression until proven otherwise.",
    "MGUS is common and is monitored, not treated.",
  ],
  mechanism: [
    {
      id: "clone",
      kind: "trigger",
      label: "Clonal plasma cells expand in the marrow",
      why: {
        beginner: "One antibody-making cell becomes cancerous and its copies fill the bone marrow.",
        student: "A post-germinal-centre plasma cell acquires translocations involving the immunoglobulin heavy chain locus or hyperdiploidy. A premalignant phase (MGUS) precedes myeloma. Risk rises with age and is higher in men and in people of Black African or Caribbean family origin.",
      },
      claims: ["HAEM-MM-010"],
    },
    {
      id: "paraprotein",
      kind: "process",
      label: "Monoclonal immunoglobulin and free light chains",
      from: [{ id: "clone", verb: "secretes", type: "causes" }],
      why: {
        beginner: "All the cancer cells make the same antibody, which does no useful work.",
        student: "A single heavy and light chain type gives a narrow band (M-spike) on electrophoresis. Excess free light chains appear in urine as Bence Jones protein. Normal immunoglobulins are suppressed (immunoparesis).",
      },
      claims: ["HAEM-MM-010"],
    },
    {
      id: "osteoclast",
      kind: "process",
      label: "Osteoclasts activated, osteoblasts suppressed",
      from: [{ id: "clone", verb: "signals to bone cells, so", type: "causes" }],
      predict: "If bone is being dissolved without any new bone being laid down, what would you expect of the alkaline phosphatase?",
      why: {
        beginner: "The cancer cells tell bone-dissolving cells to work harder and stop bone-building cells from repairing.",
        student: "Myeloma cells and marrow stroma raise RANK ligand and lower osteoprotegerin, driving osteoclasts, while inhibitors of Wnt signalling switch off osteoblasts. Lesions are purely lytic, so alkaline phosphatase is usually normal.",
      },
      claims: ["HAEM-MM-010"],
    },
    {
      id: "bone",
      kind: "symptom",
      label: "Bone pain and pathological fracture",
      from: [{ id: "osteoclast", verb: "produce lytic lesions, felt as", type: "causes" }],
      why: {
        beginner: "Holes form in the bones, which ache and can break easily, especially in the spine.",
        student: "Punched-out lytic lesions in the axial skeleton, skull and proximal long bones; vertebral collapse causes back pain and loss of height.",
      },
      claims: ["HAEM-MM-010"],
    },
    {
      id: "calcium",
      kind: "lab",
      label: "Hypercalcaemia",
      from: [{ id: "osteoclast", verb: "release calcium from bone, giving", type: "causes" }],
      why: "Bone resorption exceeds renal calcium excretion, particularly once the kidneys are impaired. Causes thirst, polyuria, constipation and confusion.",
      claims: ["HAEM-MM-010"],
    },
    {
      id: "anaemia",
      kind: "lab",
      label: "Normocytic anaemia, raised ESR, rouleaux",
      from: [
        { id: "clone", verb: "crowds out erythropoiesis, causing", type: "causes" },
        { id: "paraprotein", verb: "makes red cells stack, raising ESR, shown by", type: "reveals" },
      ],
      why: {
        beginner: "There is less room for making red cells, and the extra protein makes red cells stick together in stacks.",
        student: "Marrow replacement, cytokine suppression and renal impairment reduce red cell production. Paraprotein neutralises red cell surface charge, producing rouleaux and a high ESR.",
      },
      claims: ["HAEM-MM-010"],
    },
    {
      id: "renal",
      kind: "complication",
      label: "Kidney injury (cast nephropathy)",
      from: [
        { id: "paraprotein", verb: "light chains precipitate in tubules, causing", type: "causes" },
        { id: "calcium", verb: "causes dehydration, which worsens", type: "worsens" },
      ],
      why: {
        beginner: "Small pieces of the antibody clog the kidney's tubes, and the high calcium dries the body out.",
        student: "Filtered light chains bind uromodulin and form obstructing casts in the distal tubule. Hypercalcaemia, dehydration, non-steroidal anti-inflammatory drugs and contrast add injury. Light chains can also deposit as AL amyloid.",
      },
      claims: ["HAEM-MM-010"],
    },
    {
      id: "infection",
      kind: "complication",
      label: "Recurrent infection",
      from: [{ id: "paraprotein", verb: "replaces working antibodies, leading to", type: "risk" }],
      why: "Immunoparesis leaves the person short of functional immunoglobulin, with particular risk from encapsulated bacteria; treatment adds further immunosuppression.",
      claims: ["HAEM-MM-010"],
    },
    {
      id: "cord",
      kind: "complication",
      label: "Spinal cord compression",
      from: [{ id: "bone", verb: "vertebral collapse or plasmacytoma can cause", type: "risk" }],
      why: {
        beginner: "A collapsed spinal bone or a lump of cancer can press on the spinal cord and cause weakness.",
        student: "Presents with back pain, leg weakness, a sensory level and bladder or bowel disturbance. An oncological emergency.",
      },
      claims: ["HAEM-MM-010"],
    },
  ],
  mindMap: [
    { label: "CRAB", items: ["Calcium raised", "Renal impairment", "Anaemia", "Bone lesions"] },
    { label: "Other features", items: ["Recurrent infection", "Hyperviscosity", "AL amyloidosis", "Peripheral neuropathy"] },
    { label: "Tests", items: ["Serum protein electrophoresis", "Serum free light chains", "Urinary Bence Jones protein", "Bone marrow biopsy", "Whole-body MRI or low-dose CT"] },
    { label: "Spectrum", items: ["MGUS", "Smouldering myeloma", "Symptomatic myeloma", "Plasmacytoma"] },
    { label: "Treatment", items: ["Proteasome inhibitor", "Immunomodulatory drug", "Dexamethasone", "Anti-CD38 antibody", "Autologous stem cell transplant", "Bisphosphonate"] },
  ],
  presentation: {
    symptoms: [
      { text: "Persistent back or rib pain, worse on movement", node: "bone", presents: ["back-pain", "bone-pain"] },
      { text: "Tiredness and breathlessness on exertion", node: "anaemia", presents: ["fatigue"] },
      { text: "Thirst, polyuria, constipation or confusion", node: "calcium", presents: ["polydipsia-thirst", "confusion-acute-and-chronic"] },
      { text: "Repeated chest or urinary infections", node: "infection" },
      { text: "Leg weakness, numbness or new incontinence", node: "cord", presents: ["limb-weakness"] },
    ],
    signs: [
      { text: "Pallor", node: "anaemia", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Spinal tenderness, kyphosis or loss of height", node: "bone" },
      { text: "Often few signs; lymphadenopathy and splenomegaly are not typical", node: "clone" },
    ],
    labs: [
      { text: "Normocytic anaemia with rouleaux on the film and a high ESR", node: "anaemia", presents: ["anaemia-presentation"] },
      { text: "Raised calcium with a normal alkaline phosphatase", node: "calcium", presents: ["electrolyte-abnormalities"] },
      { text: "Raised creatinine", node: "renal", presents: ["acute-kidney-injury-presentation"] },
      { text: "Raised total protein with low albumin; a paraprotein band", node: "paraprotein" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count, film, ESR or plasma viscosity, calcium, renal function",
        shows: {
          beginner: "These look for anaemia, a high calcium, kidney damage and thickened blood.",
          student: "Screens for CRAB features. A raised globulin gap (total protein minus albumin) is a clue.",
        },
        node: "anaemia",
        claims: ["HAEM-MM-020"],
      },
      {
        test: "Serum protein electrophoresis with immunofixation, and serum free light chains (no single test, including urinary Bence Jones protein, excludes myeloma on its own)",
        shows: {
          beginner: "These look for the single abnormal antibody, or pieces of it, in the blood or urine.",
          student: "Identifies and types the paraprotein and detects light-chain-only disease, which electrophoresis alone can miss. Immunoglobulin levels show immunoparesis.",
        },
        node: "paraprotein",
        claims: ["HAEM-MM-001"],
      },
    ],
    confirmatory: [
      { test: "Bone marrow aspirate and trephine", shows: "Percentage of clonal plasma cells, with cytogenetics (FISH) for risk stratification.", node: "clone", claims: ["HAEM-MM-001"] },
    ],
    definitive: [
      { test: "Whole-body MRI, or whole-body low-dose CT; plain skeletal survey only if these are unavailable", shows: "Lytic lesions, marrow infiltration and fractures. Isotope bone scans are unreliable because osteoblast activity is suppressed.", node: "bone", claims: ["HAEM-MM-001"] },
      { test: "Urgent whole-spine MRI if cord compression is suspected", shows: "The level and extent of compression.", node: "cord", claims: ["HAEM-MM-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected spinal cord compression: immediate discussion, dexamethasone, urgent whole-spine MRI, then radiotherapy or surgery", claims: ["HAEM-MM-001", "HAEM-MM-020"] },
      { action: "Hypercalcaemia: intravenous sodium chloride 0.9% then an intravenous bisphosphonate", claims: ["HAEM-MM-020"] },
      { action: "Kidney injury: rehydrate, stop nephrotoxic drugs, start anti-myeloma treatment promptly to cut light chain production", claims: ["HAEM-MM-001", "HAEM-MM-020"] },
    ],
    firstLine: [
      { action: "Combination therapy chosen by fitness: a proteasome inhibitor (bortezomib), an immunomodulatory drug (thalidomide or lenalidomide), dexamethasone, often with an anti-CD38 antibody (daratumumab)", claims: ["HAEM-MM-001"] },
      { action: "Bone protection with a bisphosphonate (zoledronic acid) for all with symptomatic myeloma, after a dental check; analgesia avoiding non-steroidal anti-inflammatory drugs", claims: ["HAEM-MM-001", "HAEM-MM-020"] },
      { action: "Thromboprophylaxis with immunomodulatory drugs; vaccination and infection prophylaxis", claims: ["HAEM-MM-001", "HAEM-MM-020"] },
    ],
    definitive: [
      { action: "Fit patients: induction followed by high-dose melphalan and autologous stem cell transplant, then maintenance", claims: ["HAEM-MM-001"] },
      { action: "MGUS and smouldering myeloma: no treatment; regular monitoring of paraprotein, blood count, calcium and renal function", claims: ["HAEM-MM-001"] },
    ],
    escalation: [
      { action: "Relapse: change drug class or combination; radiotherapy for painful bone lesions; orthopaedic fixation or vertebral augmentation; early palliative care involvement", claims: ["HAEM-MM-001", "HAEM-MM-020"] },
    ],
  },
  reasoning: [
    { answer: "Many different plasma cells make many different antibodies, and bone formation balances bone resorption." },
    { answer: "One plasma cell clone fills the marrow and secretes a single immunoglobulin or light chain." },
    { answer: "Lytic bone disease and hypercalcaemia, anaemia, light chain kidney injury and loss of normal antibodies." },
    { answer: "An older adult with persistent back pain, tiredness, infections and incidental anaemia, raised calcium, creatinine or ESR." },
    { answer: "Bone metastases, osteoporotic fracture, primary hyperparathyroidism, MGUS, lymphoma, chronic kidney disease." },
    { answer: "Spinal cord compression, severe hypercalcaemia, acute kidney injury, hyperviscosity and sepsis." },
    { answer: "Treat emergencies, prove the clone and organ damage, then give combination therapy with bone protection and supportive care." },
    { answer: "Absence of organ damage (monitor only), fitness for transplant, renal function, cytogenetic risk and relapse." },
  ],
  twist: {
    change: "A 66-year-old man is found to have a small IgG paraprotein during tests for tiredness. His blood count, calcium and kidney function are normal, he has no bone pain and imaging is clear.",
    consequence: "This is MGUS, not myeloma: a small clone without organ damage. It needs no treatment, but a small proportion progress each year, so he has periodic blood tests and is told to report bone pain, infections or weight loss.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why myeloma causes a raised calcium but usually a normal alkaline phosphatase.",
      prompt: "Which bone cells are switched on, and which are switched off?",
      keyPoints: ["Myeloma cells increase RANK ligand signalling", "Osteoclasts resorb bone and release calcium", "Osteoblasts are suppressed", "Alkaline phosphatase reflects osteoblast activity, so stays normal"],
      model: "Myeloma cells and the surrounding stroma stimulate osteoclasts through RANK ligand and suppress osteoblasts. Bone is dissolved, releasing calcium, but no new bone is formed. Alkaline phosphatase is an osteoblast enzyme, so it stays normal unless there is a healing fracture.",
      rule: "Lysis without repair: calcium up, ALP flat.",
    },
    q2: {
      kind: "recognition",
      stem: "A 74-year-old man with known myeloma has three days of worse mid-back pain, his legs feel heavy and he has not passed urine since the morning.",
      prompt: "What is the diagnosis to exclude and what happens now?",
      keyPoints: ["Back pain with leg weakness and retention", "Spinal cord compression", "Dexamethasone and urgent whole-spine MRI", "Same-day oncology or spinal discussion for radiotherapy or surgery"],
      model: "Spinal cord compression. Give dexamethasone, nurse flat if the spine may be unstable, arrange urgent whole-spine MRI and discuss immediately for radiotherapy or surgery. Function at the start of treatment predicts function afterwards.",
      answerLabel: "Spinal cord compression",
      rule: "Back pain plus legs or bladder: scan today.",
    },
    q3: {
      kind: "investigation",
      stem: "A 69-year-old woman has back pain, haemoglobin 98 g/L, raised calcium and raised creatinine. Serum protein electrophoresis shows no paraprotein band.",
      lead: "Which test should be done next?",
      options: [
        { text: "Serum free light chains", why: "Correct. Light-chain-only myeloma often has no band on serum electrophoresis and commonly injures the kidney." },
        { text: "Isotope bone scan", why: "Detects osteoblast activity, which is suppressed in myeloma.", errorType: "mechanism" },
        { text: "Repeat electrophoresis in three months", why: "Delays diagnosis in someone with organ damage.", errorType: "sequencing" },
        { text: "Prostate-specific antigen", why: "Not relevant in this patient.", errorType: "reading" },
        { text: "Parathyroid hormone alone, then discharge if suppressed", why: "A suppressed parathyroid hormone points towards malignancy and demands more tests, not fewer.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A normal serum electrophoresis does not exclude myeloma; pair it with serum free light chains or urinary Bence Jones protein.",
      rule: "No band? Look for light chains.",
    },
    q4: {
      kind: "discrimination",
      stem: "A 70-year-old has an IgG paraprotein. Which finding would move the diagnosis from MGUS to myeloma needing treatment?",
      lead: "Choose one.",
      options: [
        { text: "Lytic lesions on whole-body imaging", why: "Correct. Bone lesions are myeloma-defining end-organ damage." },
        { text: "A raised ESR", why: "Expected with any paraprotein.", errorType: "discrimination" },
        { text: "Age over 65", why: "Age does not define myeloma.", errorType: "knowledge" },
        { text: "A stable paraprotein on two tests", why: "Stability supports MGUS.", errorType: "reading" },
        { text: "Osteoarthritis on a knee radiograph", why: "Unrelated degenerative change.", errorType: "application" },
      ],
      correct: 0,
      explanation: "MGUS becomes myeloma when the clone causes organ damage (CRAB) or meets biomarker criteria.",
      rule: "A paraprotein is a finding; CRAB is a disease.",
    },
    q5: {
      kind: "management",
      stem: "A woman with newly diagnosed myeloma and a rising creatinine asks what she can take for bone pain.",
      lead: "Which should be avoided?",
      options: [
        { text: "Ibuprofen", why: "Correct. Non-steroidal anti-inflammatory drugs reduce renal perfusion and worsen light chain kidney injury." },
        { text: "Paracetamol", why: "Safe first step.", errorType: "knowledge" },
        { text: "A dose-adjusted opioid", why: "Appropriate with care in renal impairment.", errorType: "application" },
        { text: "Radiotherapy to a painful lesion", why: "Effective for localised bone pain.", errorType: "knowledge" },
        { text: "A bisphosphonate with dose adjustment", why: "Reduces skeletal events; dose is adjusted for renal function.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "The myeloma kidney is vulnerable: avoid nephrotoxins and dehydration.",
      rule: "Myeloma kidneys: no NSAIDs.",
      safetyCritical: true,
    },
  },
  levels: {
    "Clonal plasma cells expand in the marrow": { beginner: "Cancerous antibody cells fill the marrow" },
    "Monoclonal immunoglobulin and free light chains": { beginner: "One useless antibody in bulk" },
    "Osteoclasts activated, osteoblasts suppressed": { beginner: "Bone is dissolved and not rebuilt" },
    "Bone pain and pathological fracture": { beginner: "Aching bones that break easily" },
    "Hypercalcaemia": { beginner: "High calcium in the blood" },
    "Normocytic anaemia, raised ESR, rouleaux": { beginner: "Too few red cells; sticky blood tests" },
    "Kidney injury (cast nephropathy)": { beginner: "Kidney tubes get clogged" },
    "Recurrent infection": { beginner: "Infections keep coming" },
    "Spinal cord compression": { beginner: "Pressure on the spinal cord" },
  },
  enquiry: {
    opening: "Many older adults carry a small plasma cell clone for decades and never develop myeloma. Something makes a few of them progress.",
    questions: [
      {
        question: "Why do only some people with MGUS go on to develop myeloma?",
        status: "emerging",
        answer: {
          beginner: "A small group of abnormal cells can sit quietly for life. In a few people the cells pick up more faults and start to grow. Doctors cannot yet tell in advance exactly who this will be.",
          student: "Progression is associated with a larger paraprotein, a non-IgG isotype and an abnormal free light chain ratio, which are used to stratify follow-up. Biologically it reflects additional genetic hits and a marrow environment that becomes more supportive of the clone.",
          advanced: "Many of the founding genetic lesions of myeloma are already present at the MGUS stage, so the initiating event does not explain progression. Later events, subclonal evolution and failing immune surveillance are all implicated, and whether treating high-risk precursor disease improves long-term outcomes remains under study.",
        },
        discriminate: "Do serial samples from the same person show new subclones appearing before the paraprotein starts to rise?",
        limits: "Risk models predict groups, not individuals, and most people with MGUS die of unrelated causes.",
        claims: ["HAEM-MM-010"],
      },
    ],
  },
  sources: [S.ng35, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-MM-010", text: "Plasma cell biology and paraprotein production; MGUS, smouldering and symptomatic myeloma; osteoclast activation with osteoblast suppression, lytic lesions, hypercalcaemia and normal alkaline phosphatase; anaemia, rouleaux and raised ESR; light chain cast nephropathy and AL amyloid; immunoparesis; spinal cord compression; factors linked to progression of MGUS. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-MM-001", text: "NICE NG35: serum protein electrophoresis and serum free light chain assay to confirm a paraprotein, with immunofixation if electrophoresis is abnormal; none of these, nor urine Bence Jones protein, excludes myeloma alone. One bone marrow aspirate and trephine for plasma cell percentage, phenotype and FISH. Imaging for all with suspected myeloma: consider whole-body MRI first, whole-body low-dose CT if MRI is unsuitable, skeletal survey only if neither is possible; no isotope bone scans. Transplant suitability by frailty and performance status, not age or renal function alone; induction with bortezomib, dexamethasone and thalidomide or daratumumab-based regimens before autologous transplant, lenalidomide maintenance. Myeloma-induced acute renal disease: start a bortezomib and dexamethasone regimen immediately; no plasma exchange. Zoledronic acid for all to prevent bone disease (pamidronate or clodronate if unsuitable), with dental assessment first where possible; surgery, cement augmentation or radiotherapy for bone and spinal disease; MSCC per NG234. Influenza vaccine, pneumococcal vaccine, immunoglobulin for recurrent infections with hypogammaglobulinaemia; thromboprophylaxis per NG89. Monitor smouldering myeloma every 3 months for 5 years; no routine skeletal surveys for monitoring.", source: "nice-ng35", locator: "Recommendations 1.2.1 to 1.2.6, 1.3.1 to 1.3.5, 1.5.1 to 1.5.7, 1.6.1, 1.6.3, 1.7.1, 1.7.2, 1.7.6, 1.7.11, 1.7.14, 1.8.1 to 1.8.3, 1.9.1, 1.9.3, 1.9.4", review: "unreviewed" },
    { id: "HAEM-MM-020", text: "Full blood count, film, ESR or viscosity, calcium and renal function as first tests; treatment of hypercalcaemia with fluids and bisphosphonate; rehydration and stopping nephrotoxic drugs; avoiding NSAIDs; MGUS monitoring. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
