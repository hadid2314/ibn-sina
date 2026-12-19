import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Myeloproliferative disorders (neoplasms): polycythaemia vera, essential thrombocythaemia, primary
 * myelofibrosis and chronic myeloid leukaemia. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const myeloproliferativeDisorders: TopicPage = {
  slug: "myeloproliferative-disorders",
  vignette: {
    text:
      "A 62-year-old man has had headaches and a ruddy face for a year. He itches intensely after a hot bath and last month had a transient loss of vision in one eye. On examination the spleen tip is palpable. His haemoglobin, haematocrit, white cell count and platelet count are all raised, and his oxygen saturation is normal.",
    question: "Why are all three cell lines raised, and what is the main danger?",
    reveal:
      "Polycythaemia vera, a myeloproliferative neoplasm. A stem cell carrying a JAK2 mutation signals as if growth factors were always present, so red cells, white cells and platelets are overproduced and erythropoietin is suppressed. The thick, platelet-rich blood clots in arteries and veins. Test for JAK2 V617F; treat with venesection to keep the haematocrit below 0.45, low-dose aspirin, and cytoreduction with hydroxycarbamide if he is at high risk.",
  },
  summary: {
    beginner:
      "In these conditions the bone marrow makes too many blood cells because a stem cell has a fault that keeps its growth switch on. Depending on the type, there are too many red cells, platelets or white cells, or the marrow scars. The main risks are blood clots and bleeding. Treatment thins the blood and slows the marrow.",
    student:
      "Clonal stem cell disorders with overproduction of mature myeloid cells. Polycythaemia vera (PV): raised red cell mass, JAK2 V617F in nearly all, low erythropoietin, aquagenic pruritus, splenomegaly, thrombosis. Essential thrombocythaemia (ET): persistent thrombocytosis with JAK2, CALR or MPL mutation; thrombosis, and bleeding at very high counts. Primary myelofibrosis: marrow fibrosis, leucoerythroblastic film with teardrop cells, massive splenomegaly, constitutional symptoms. Chronic myeloid leukaemia (CML): Philadelphia chromosome t(9;22), BCR-ABL1 fusion, treated with tyrosine kinase inhibitors such as imatinib. PV and ET are managed by reducing thrombotic risk: aspirin, venesection (PV, haematocrit below 0.45) and hydroxycarbamide for high-risk patients. All can progress to myelofibrosis or acute myeloid leukaemia.",
    advanced:
      "The same JAK2 V617F mutation produces three phenotypes; allele burden, the order in which mutations are acquired, co-mutations and host factors appear to shape which one emerges. About one in ten cases of ET and myelofibrosis lack all three driver mutations. Thrombosis in these disorders is not simply a matter of viscosity or platelet number: activated leucocytes, platelets and endothelium contribute, and extreme thrombocytosis paradoxically causes bleeding through acquired von Willebrand syndrome.",
  },
  normal: {
    beginner: "The bone marrow makes blood cells to order. Hormone signals tell it to make more when the body needs them and to stop when there are enough.",
    student:
      "Erythropoietin and thrombopoietin bind their receptors on progenitors and signal through the tyrosine kinase JAK2 and the STAT pathway. Erythropoietin production by the kidney falls as oxygen delivery rises, closing the loop.",
    advanced: "Cytokine receptors for red cell, platelet and granulocyte production have no kinase activity of their own and all rely on JAK2, which is why one mutation can raise three lineages.",
  },
  keyPoints: [
    "PV, ET and myelofibrosis share JAK2, CALR or MPL driver mutations; CML is defined by BCR-ABL1.",
    "PV: raised haematocrit with low erythropoietin and a JAK2 mutation.",
    "Itching after a hot bath, a plethoric face and splenomegaly suggest PV.",
    "Thrombosis is the main cause of harm; unusual-site clots (hepatic or portal vein) should prompt JAK2 testing.",
    "Very high platelet counts can cause bleeding.",
    "Myelofibrosis: teardrop cells, leucoerythroblastic film, massive spleen.",
  ],
  mechanism: [
    {
      id: "mutation",
      kind: "trigger",
      label: "Acquired driver mutation in a stem cell",
      why: {
        beginner: "A blood-forming stem cell picks up a fault during life. It is not inherited.",
        student: "JAK2 V617F in most PV and about half of ET and myelofibrosis; CALR or MPL in many of the rest. In CML the t(9;22) translocation creates the BCR-ABL1 fusion kinase.",
      },
      claims: ["HAEM-MPN-010"],
    },
    {
      id: "signal",
      kind: "process",
      label: "Growth signalling stuck on",
      from: [{ id: "mutation", verb: "makes the kinase constitutively active, so", type: "causes" }],
      why: {
        beginner: "The cell behaves as though it is being told to grow all the time.",
        student: "JAK-STAT signalling proceeds without ligand, so progenitors proliferate independently of erythropoietin or thrombopoietin.",
      },
      claims: ["HAEM-MPN-010"],
    },
    {
      id: "cells",
      kind: "lab",
      label: "Raised haematocrit, platelets or white cells",
      from: [{ id: "signal", verb: "overproduces mature cells, seen as", type: "reveals" }],
      predict: "If red cells are being made without being asked for, what will the kidney do to erythropoietin?",
      why: {
        beginner: "The blood count shows too many cells. Which type is highest depends on the condition.",
        student: "PV: raised haemoglobin and haematocrit, often with neutrophilia and thrombocytosis, and a low serum erythropoietin. ET: isolated thrombocytosis. CML: marked leucocytosis with the full range of granulocyte precursors and basophilia.",
      },
      claims: ["HAEM-MPN-010"],
    },
    {
      id: "viscosity",
      kind: "symptom",
      label: "Hyperviscosity: headache, dizziness, visual disturbance",
      from: [{ id: "cells", verb: "thicken the blood, causing", type: "causes" }],
      why: "Viscosity rises steeply with haematocrit, slowing flow in small vessels. Gives plethora, headache, tinnitus and blurred vision.",
      claims: ["HAEM-MPN-010"],
    },
    {
      id: "itch",
      kind: "symptom",
      label: "Aquagenic pruritus, erythromelalgia, gout",
      from: [{ id: "cells", verb: "release mediators and urate, felt as", type: "causes" }],
      why: {
        beginner: "The extra cells release itch chemicals, cause burning red fingers and toes, and raise uric acid.",
        student: "Itch after warm water is attributed to mast cell and basophil mediators. Erythromelalgia reflects platelet-mediated microvascular occlusion and responds to aspirin. High cell turnover raises urate.",
      },
      claims: ["HAEM-MPN-010"],
    },
    {
      id: "spleen",
      kind: "sign",
      label: "Splenomegaly",
      from: [{ id: "signal", verb: "drives extramedullary haematopoiesis, producing", type: "causes" }],
      why: "The spleen pools cells and becomes a site of blood production, most strikingly in myelofibrosis and CML. Causes early satiety and left upper quadrant discomfort.",
      claims: ["HAEM-MPN-010"],
    },
    {
      id: "thrombosis",
      kind: "complication",
      label: "Arterial and venous thrombosis",
      from: [
        { id: "viscosity", verb: "slows flow, promoting", type: "risk" },
        { id: "cells", verb: "activated platelets and leucocytes promote", type: "risk" },
      ],
      why: {
        beginner: "Thick blood with sticky cells clots easily, causing strokes, heart attacks and vein clots.",
        student: "Stroke, transient ischaemic attack, myocardial infarction, deep vein thrombosis and unusual-site thrombosis such as Budd-Chiari syndrome and portal vein thrombosis. Risk is higher with age over 60 and a previous clot.",
      },
      claims: ["HAEM-MPN-010"],
    },
    {
      id: "bleeding",
      kind: "complication",
      label: "Bleeding at extreme platelet counts",
      from: [{ id: "cells", verb: "very many platelets adsorb von Willebrand factor, causing", type: "risk" }],
      why: "Large von Willebrand multimers are removed by the platelet mass (acquired von Willebrand syndrome), so aspirin can be hazardous at very high counts.",
      claims: ["HAEM-MPN-010"],
    },
    {
      id: "fibrosis",
      kind: "complication",
      label: "Myelofibrosis and leukaemic transformation",
      from: [{ id: "signal", verb: "over years leads to", type: "risk" }],
      why: {
        beginner: "Over time the marrow can scar and fail, or the disease can turn into an acute leukaemia.",
        student: "Clonal megakaryocytes release fibrogenic cytokines; reactive fibroblasts lay down reticulin and collagen. Blood production moves to spleen and liver, giving cytopenias, teardrop cells and a leucoerythroblastic film. A minority transform to acute myeloid leukaemia.",
      },
      claims: ["HAEM-MPN-010"],
    },
  ],
  mindMap: [
    { label: "Conditions", items: ["Polycythaemia vera", "Essential thrombocythaemia", "Primary myelofibrosis", "Chronic myeloid leukaemia"] },
    { label: "Mutations", items: ["JAK2 V617F", "JAK2 exon 12", "CALR", "MPL", "BCR-ABL1"] },
    { label: "Clues", items: ["Aquagenic pruritus", "Plethora", "Splenomegaly", "Erythromelalgia", "Gout", "Unusual-site thrombosis"] },
    { label: "Treatment", items: ["Aspirin", "Venesection", "Hydroxycarbamide", "Interferon alfa", "Ruxolitinib", "Imatinib", "Allogeneic stem cell transplant"] },
    { label: "Outcomes", items: ["Thrombosis", "Bleeding", "Myelofibrosis", "Acute myeloid leukaemia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Headache, dizziness, tinnitus or blurred vision", node: "viscosity", presents: ["headache", "dizziness"] },
      { text: "Itching after a hot bath or shower", node: "itch", presents: ["pruritus"] },
      { text: "Burning, red fingers or toes; acute gout", node: "itch", presents: ["cold-red-painful-digits"] },
      { text: "Early satiety, abdominal fullness, weight loss and night sweats", node: "spleen", presents: ["weight-loss", "night-sweats"] },
      { text: "Stroke, transient ischaemic attack, chest pain or a swollen leg", node: "thrombosis", presents: ["swollen-limb-s"] },
      { text: "Often none: found on a routine blood count", node: "cells", presents: ["incidental-findings"] },
    ],
    signs: [
      { text: "Plethoric face and conjunctival injection", node: "viscosity" },
      { text: "Splenomegaly, massive in myelofibrosis and CML", node: "spleen", presents: ["organomegaly"] },
      { text: "Hypertension", node: "viscosity", presents: ["high-blood-pressure"] },
      { text: "Bruising or bleeding", node: "bleeding", presents: ["bruising"] },
    ],
    labs: [
      { text: "Raised haemoglobin and haematocrit with low erythropoietin (PV)", node: "cells" },
      { text: "Persistent thrombocytosis with normal inflammatory markers and iron stores (ET)", node: "cells" },
      { text: "Leucoerythroblastic film with teardrop red cells (myelofibrosis)", node: "fibrosis" },
      { text: "Leucocytosis with myelocytes and basophilia (CML)", node: "cells" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count and blood film, repeated to confirm persistence",
        shows: {
          beginner: "Shows which cells are raised and what they look like.",
          student: "Pattern across lineages and film morphology separate PV, ET, myelofibrosis and CML and distinguish them from reactive changes.",
        },
        node: "cells",
        claims: ["HAEM-MPN-001", "HAEM-MPN-020"],
      },
      { test: "Ferritin, C-reactive protein, renal and liver function, urate, oxygen saturation", shows: "Looks for reactive causes: iron deficiency and inflammation raise platelets; hypoxia raises red cells. Iron deficiency can mask PV.", node: "cells", claims: ["HAEM-MPN-020"] },
    ],
    confirmatory: [
      {
        test: "JAK2 V617F mutation on peripheral blood; CALR and MPL if negative; serum erythropoietin",
        shows: {
          beginner: "A blood test finds the gene fault that keeps the growth switch on.",
          student: "A JAK2 mutation with a raised haematocrit and low erythropoietin confirms PV. JAK2, CALR or MPL supports ET or myelofibrosis.",
        },
        node: "mutation",
        claims: ["HAEM-MPN-001", "HAEM-MPN-020"],
      },
      { test: "BCR-ABL1 by FISH or PCR when the white cell count is raised", shows: "Confirms or excludes CML.", node: "mutation", claims: ["HAEM-MPN-020"] },
    ],
    definitive: [
      { test: "Bone marrow aspirate and trephine", shows: "Hypercellularity, megakaryocyte morphology and degree of fibrosis; often a dry tap in myelofibrosis. Needed for ET and myelofibrosis and when the diagnosis is uncertain.", node: "fibrosis", claims: ["HAEM-MPN-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute thrombosis or symptomatic hyperviscosity: treat the event, urgent haematology advice and venesection to lower the haematocrit", claims: ["HAEM-MPN-020"] },
    ],
    firstLine: [
      { action: "PV: venesection to keep haematocrit below 0.45, and low-dose aspirin", claims: ["HAEM-MPN-001", "HAEM-MPN-020"] },
      { action: "ET: low-dose aspirin for most, with caution at very high platelet counts", claims: ["HAEM-MPN-020"] },
      { action: "Control cardiovascular risk factors: stop smoking, treat hypertension, lipids and diabetes", claims: ["HAEM-MPN-001", "HAEM-MPN-020"] },
    ],
    definitive: [
      { action: "High-risk PV or ET (older age or previous thrombosis): add cytoreduction with hydroxycarbamide; interferon alfa for younger patients and in pregnancy", claims: ["HAEM-MPN-001", "HAEM-MPN-020"] },
      { action: "CML: a tyrosine kinase inhibitor (imatinib or a later-generation drug), monitored by BCR-ABL1 transcript level", claims: ["HAEM-MPN-020"] },
      { action: "Myelofibrosis: ruxolitinib (JAK inhibitor) for splenomegaly and symptoms; transfusion support", claims: ["HAEM-MPN-020"] },
    ],
    escalation: [
      { action: "Allogeneic stem cell transplant for selected fit patients with higher-risk myelofibrosis; treat leukaemic transformation as acute leukaemia", claims: ["HAEM-MPN-020"] },
    ],
  },
  reasoning: [
    { answer: "Blood cell production is driven by growth factors signalling through JAK2 and switches off when demand is met." },
    { answer: "An acquired stem cell mutation keeps that signal on without the growth factor." },
    { answer: "Too many cells thicken the blood and promote clots; the spleen enlarges; later the marrow can scar or transform." },
    { answer: "Often an abnormal routine count; otherwise headache, itch after bathing, plethora, splenomegaly or a thrombosis." },
    { answer: "Secondary polycythaemia from hypoxia, relative polycythaemia, reactive thrombocytosis, leukaemoid reaction." },
    { answer: "Stroke, transient visual loss, abdominal pain with ascites from hepatic vein thrombosis, or sudden cytopenias and blasts." },
    { answer: "Prove clonality, then lower thrombotic risk: aspirin, haematocrit control and cytoreduction by risk; targeted drugs for CML and myelofibrosis." },
    { answer: "Age, previous thrombosis, platelet count, pregnancy, driver mutation and signs of progression." },
  ],
  twist: {
    change: "A 34-year-old woman presents with abdominal pain, tender hepatomegaly and ascites. Her blood count is normal. Imaging shows hepatic vein thrombosis.",
    consequence: "Budd-Chiari syndrome can be the first sign of a myeloproliferative neoplasm, and the count may look normal because of portal hypertension, hypersplenism and haemodilution. Test for JAK2 V617F even with a normal blood count.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why serum erythropoietin is low in polycythaemia vera but high in polycythaemia caused by chronic lung disease.",
      prompt: "Where does the drive to make red cells come from in each?",
      keyPoints: ["PV: JAK2 mutation drives red cell production without erythropoietin", "High red cell mass improves oxygen delivery, suppressing renal erythropoietin", "Lung disease: hypoxia stimulates renal erythropoietin", "Red cells rise as an appropriate response"],
      model: "In PV the mutated JAK2 signals without erythropoietin, so red cells rise autonomously; the kidney senses ample oxygen delivery and switches erythropoietin off. In chronic hypoxia the kidney senses low oxygen and raises erythropoietin, which drives a normal marrow.",
      rule: "Low EPO: the marrow is the problem. High EPO: something is asking.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old woman has weight loss, night sweats and a spleen reaching the umbilicus. She is anaemic, and the film shows teardrop red cells, nucleated red cells and myelocytes. Marrow aspiration yields no sample.",
      prompt: "What is the diagnosis?",
      keyPoints: ["Massive splenomegaly", "Leucoerythroblastic film", "Teardrop poikilocytes", "Dry tap from marrow fibrosis"],
      model: "Primary myelofibrosis. The fibrosed marrow gives a dry tap, blood production moves to the spleen, and immature cells and distorted red cells escape into the blood.",
      answerLabel: "Primary myelofibrosis",
      rule: "Teardrops, big spleen, dry tap: myelofibrosis.",
    },
    q3: {
      kind: "investigation",
      stem: "A 58-year-old non-smoker has a persistently raised haematocrit, itch after bathing and normal oxygen saturation.",
      lead: "Which test is most useful next?",
      options: [
        { text: "JAK2 V617F mutation analysis", why: "Correct. Positive in the great majority of polycythaemia vera." },
        { text: "BCR-ABL1 analysis", why: "The test for CML, which presents with leucocytosis, not erythrocytosis.", errorType: "discrimination" },
        { text: "Sleep study", why: "Looks for a secondary cause; less likely with itch and no hypoxia.", errorType: "sequencing" },
        { text: "Bone marrow biopsy", why: "Not usually needed first when JAK2 testing is available.", errorType: "sequencing" },
        { text: "Haemoglobin electrophoresis", why: "High-affinity haemoglobins are rare and are sought later.", errorType: "application" },
      ],
      correct: 0,
      explanation: "A raised haematocrit with a JAK2 mutation establishes PV in most cases; a low erythropoietin supports it.",
      rule: "Unexplained high haematocrit: test JAK2.",
    },
    q4: {
      kind: "management",
      stem: "A 45-year-old man with newly diagnosed polycythaemia vera has no history of thrombosis.",
      lead: "What is the initial treatment?",
      options: [
        { text: "Venesection to a haematocrit below 0.45 and low-dose aspirin", why: "Correct. Standard first-line treatment in lower-risk PV." },
        { text: "Imatinib", why: "Targets BCR-ABL1 in CML, not JAK2.", errorType: "mechanism" },
        { text: "Iron supplements for the low ferritin", why: "Iron fuels red cell production and raises the haematocrit.", errorType: "mechanism" },
        { text: "Warfarin for life", why: "Anticoagulation is for a thrombosis, not primary prevention.", errorType: "application" },
        { text: "Observation only until he has a clot", why: "Untreated PV carries a high thrombotic risk.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Haematocrit control and aspirin reduce thrombosis; cytoreduction is added for high-risk patients.",
      rule: "PV: bleed to below 0.45, plus aspirin.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 50-year-old has a white cell count many times normal with neutrophils, myelocytes, metamyelocytes and basophils on the film, and a large spleen. He is well and afebrile.",
      lead: "Which finding confirms the diagnosis?",
      options: [
        { text: "BCR-ABL1 fusion gene", why: "Correct. The Philadelphia chromosome defines chronic myeloid leukaemia." },
        { text: "JAK2 V617F mutation", why: "Associated with PV, ET and myelofibrosis.", errorType: "discrimination" },
        { text: "Auer rods in blasts", why: "A feature of acute myeloid leukaemia.", errorType: "discrimination" },
        { text: "Smear cells", why: "Seen in chronic lymphocytic leukaemia.", errorType: "knowledge" },
        { text: "Raised C-reactive protein", why: "Suggests a reactive leukaemoid picture, which lacks basophilia and splenomegaly.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "CML shows granulocytes at every stage of maturation with basophilia; BCR-ABL1 confirms it and is the drug target.",
      rule: "All stages of granulocyte plus basophils: look for BCR-ABL1.",
    },
  },
  levels: {
    "Acquired driver mutation in a stem cell": { beginner: "A stem cell picks up a fault" },
    "Growth signalling stuck on": { beginner: "The growth switch stays on" },
    "Raised haematocrit, platelets or white cells": { beginner: "Too many blood cells" },
    "Hyperviscosity: headache, dizziness, visual disturbance": { beginner: "Thick blood: headache, dizziness" },
    "Aquagenic pruritus, erythromelalgia, gout": { beginner: "Itch after a bath, burning toes, gout" },
    "Splenomegaly": { beginner: "Enlarged spleen" },
    "Arterial and venous thrombosis": { beginner: "Blood clots" },
    "Bleeding at extreme platelet counts": { beginner: "Bleeding when platelets are very high" },
    "Myelofibrosis and leukaemic transformation": { beginner: "Marrow scarring or leukaemia later" },
  },
  enquiry: {
    opening: "One mutation, JAK2 V617F, is found in three different diseases. The mutation alone cannot be the whole story.",
    questions: [
      {
        question: "How can the same JAK2 mutation cause polycythaemia vera in one person and essential thrombocythaemia in another?",
        status: "emerging",
        answer: {
          beginner: "The same fault can behave differently depending on how many cells carry it, what other faults are present and the person's own make-up. Researchers are still working out the details.",
          student: "A higher proportion of mutated alleles, including homozygosity from loss of the normal copy, is associated with the PV phenotype, while lower burdens are typical of ET. Additional mutations and iron status also influence the picture.",
          advanced: "Proposed contributors include allele burden, the order in which JAK2 and other mutations are acquired, differential signalling through erythropoietin and thrombopoietin receptors, and inherited background. None fully predicts phenotype in an individual, and phenotypes can change over time.",
        },
        discriminate: "Do people whose ET converts to PV show a rising JAK2 allele burden beforehand?",
        limits: "Most evidence is associative, from cohort and laboratory studies; causal weight of each factor is not settled.",
        claims: ["HAEM-MPN-010"],
      },
    ],
  },
  sources: [S.cksPoly, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-MPN-010", text: "JAK-STAT signalling and driver mutations (JAK2, CALR, MPL, BCR-ABL1); phenotypes of polycythaemia vera, essential thrombocythaemia, primary myelofibrosis and chronic myeloid leukaemia; suppressed erythropoietin in polycythaemia vera; hyperviscosity, aquagenic pruritus, erythromelalgia and gout; splenomegaly and extramedullary haematopoiesis; thrombosis including unusual sites; acquired von Willebrand syndrome; fibrosis and leukaemic transformation; allele burden and phenotype. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-MPN-001", text: "Absolute erythrocytosis (raised red cell mass) is primary (polycythaemia vera), secondary (raised erythropoietin, usually from chronic hypoxia from lung disease, or from renal disease, renal tumours or hepatoma) or idiopathic; apparent erythrocytosis has a normal red cell mass with low plasma volume (thiazides, heavy smoking, heavy alcohol). Complications: thrombosis and cardiovascular events; in polycythaemia vera also bleeding, myelofibrosis and rarely AML. Confirm with a sample taken without a tourniquet where possible; a haematocrit above 0.56 in women or 0.60 in men defines absolute erythrocytosis, and a rising trend may also be investigated. Polycythaemia vera features: aquagenic itch, splenomegaly, thrombocytosis and neutrophilia; JAK2 V617F and erythropoietin (usually low in PV, often high in secondary) help. Apparent: treat the cause and recheck haematocrit after 2 months. Secondary: specialist management of the cause, recheck after 2 months. PV: haematology referral for aspirin, venesection and cytoreduction if high thrombotic risk. Manage cardiovascular risk factors in all.", source: "nice-cks-polycythaemia-erythrocytosis", locator: "CKS Polycythaemia/erythrocytosis: Summary", review: "unreviewed" },
    { id: "HAEM-MPN-020", text: "Confirming a persistent abnormal count and excluding reactive causes; JAK2, CALR, MPL and BCR-ABL1 testing with serum erythropoietin; bone marrow biopsy where needed; venesection to a haematocrit below 0.45 and low-dose aspirin in polycythaemia vera; aspirin in essential thrombocythaemia; hydroxycarbamide for high-risk patients and interferon alfa in younger patients and pregnancy; tyrosine kinase inhibitors for chronic myeloid leukaemia; ruxolitinib and selected allogeneic transplant for myelofibrosis; cardiovascular risk factor control. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
