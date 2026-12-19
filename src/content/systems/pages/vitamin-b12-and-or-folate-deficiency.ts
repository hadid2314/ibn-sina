import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Vitamin B12 and/or folate deficiency (megaloblastic anaemia and neurological effects). Teaching draft,
 * not clinically reviewed. Fast pass: written from general UK teaching, not checked against NICE or other UK guidance.
 */
export const vitaminB12AndOrFolateDeficiency: TopicPage = {
  slug: "vitamin-b12-and-or-folate-deficiency",
  vignette: {
    text:
      "A 62-year-old woman with hypothyroidism has felt increasingly tired and breathless for months. She has pins and needles in both feet and has become unsteady in the dark. Her tongue is smooth and sore, and her skin has a pale lemon tinge. Her haemoglobin is low with a mean cell volume of 118 fL, and the blood film shows oval macrocytes and hypersegmented neutrophils.",
    question: "Why does one vitamin shortage cause both anaemia and numb feet, and what must not be given alone?",
    reveal:
      "Vitamin B12 deficiency, most likely from pernicious anaemia (autoimmune loss of intrinsic factor), with megaloblastic anaemia and early subacute combined degeneration of the cord. B12 is needed for DNA synthesis and for myelin. Treat with intramuscular hydroxocobalamin, urgently and more intensively because of the neurological features. Folic acid alone could improve the blood count while the nerve damage worsens.",
  },
  summary: {
    beginner:
      "Vitamin B12 and folate are vitamins the body needs to make new cells, including red blood cells. Without them the bone marrow makes fewer, larger red cells and people become anaemic and tired. Lack of B12 can also damage nerves, causing numbness and unsteadiness. Both are treated by replacing the vitamin.",
    student:
      "B12 and folate are needed for DNA synthesis; deficiency causes megaloblastic macrocytic anaemia (raised mean cell volume (MCV), oval macrocytes, hypersegmented neutrophils), often with low white cells and platelets and mild haemolysis (raised bilirubin and lactate dehydrogenase (LDH)). B12 deficiency also causes neurological damage: peripheral neuropathy, subacute combined degeneration of the cord (dorsal columns and corticospinal tracts), cognitive change and optic neuropathy, sometimes without anaemia. Causes of B12 deficiency: pernicious anaemia, gastrectomy, ileal disease or resection, vegan diet, metformin and long-term acid suppression. Causes of folate deficiency: poor diet, alcohol, pregnancy, haemolysis, malabsorption (coeliac disease) and drugs (methotrexate, trimethoprim, phenytoin). Replace B12 with intramuscular hydroxocobalamin (oral for dietary deficiency) and folate with oral folic acid; if both are low, start B12 first.",
    advanced:
      "Serum B12 is an imperfect test: it measures mostly transcobalamin-bound inactive B12, so results near the cut-off need clinical judgement or functional markers (methylmalonic acid, homocysteine). Folate supplies one-carbon units for thymidine synthesis; B12 regenerates tetrahydrofolate from methyltetrahydrofolate (the 'methyl folate trap'), which is why B12 deficiency causes a functional folate deficiency and why folate alone corrects the marrow but not the nerves.",
  },
  normal: {
    beginner: "Food provides B12 (from animal products) and folate (from greens and fortified foods). The body stores years of B12 but only months of folate.",
    student:
      "Dietary B12 binds intrinsic factor, made by gastric parietal cells, and is absorbed in the terminal ileum. Folate is absorbed in the proximal small bowel. Liver B12 stores last several years; folate stores last a few months.",
    advanced: "B12 is a cofactor for methionine synthase (homocysteine to methionine, regenerating tetrahydrofolate) and methylmalonyl-CoA mutase (methylmalonic acid metabolism, relevant to myelin).",
  },
  keyPoints: [
    "Macrocytic anaemia with hypersegmented neutrophils: think B12 or folate deficiency.",
    "B12 deficiency can damage nerves and spinal cord even without anaemia.",
    "If both are low, give B12 before folic acid to avoid precipitating subacute combined degeneration.",
    "Pernicious anaemia: intrinsic factor antibodies; treat with lifelong intramuscular hydroxocobalamin.",
    "Ask about diet, alcohol, gut surgery, coeliac disease, metformin, acid suppression and methotrexate.",
  ],
  mechanism: [
    {
      id: "causes",
      kind: "trigger",
      label: "Low intake, malabsorption or high demand",
      why: {
        beginner: "Not enough in the diet, not absorbing it, or the body using more than usual.",
        student: "B12: pernicious anaemia, gastrectomy, terminal ileal disease or resection, vegan diet, metformin, acid suppression. Folate: poor diet, alcohol, pregnancy, haemolysis, coeliac disease, antifolate drugs.",
      },
      claims: ["GM-B12-010"],
    },
    {
      id: "depletion",
      kind: "process",
      label: "B12 or folate stores run out",
      from: [{ id: "causes", verb: "over time causes", type: "causes" }],
      why: {
        beginner: "Folate runs out in months; B12 can take years because the liver stores a lot.",
        student: "Folate deficiency appears within months of poor intake; B12 deficiency takes years except after malabsorption has been present a long time.",
      },
      claims: ["GM-B12-010"],
    },
    {
      id: "dna",
      kind: "process",
      label: "Impaired DNA synthesis in dividing cells",
      from: [{ id: "depletion", verb: "blocks thymidine supply, causing", type: "causes" }],
      predict: "B12 is not directly needed for thymidine. Why does lack of B12 still impair DNA synthesis?",
      why: {
        beginner: "Cells cannot copy their DNA properly, so they grow but cannot divide.",
        student: "Folate supplies one-carbon units for thymidine; without B12, folate is trapped as methyltetrahydrofolate (methyl folate trap). Nuclear maturation lags behind cytoplasmic maturation.",
      },
      claims: ["GM-B12-010"],
    },
    {
      id: "megaloblast",
      kind: "lab",
      label: "Macrocytic anaemia with hypersegmented neutrophils",
      from: [{ id: "dna", verb: "in the marrow produces", type: "reveals" }],
      why: {
        beginner: "The blood test shows large red cells and fewer of them.",
        student: "Raised MCV, oval macrocytes, hypersegmented neutrophils, possible pancytopenia; ineffective erythropoiesis raises LDH and bilirubin and lowers haptoglobin.",
      },
      claims: ["GM-B12-005"],
    },
    {
      id: "anaemia",
      kind: "symptom",
      label: "Tiredness, breathlessness, pallor, sore tongue",
      from: [{ id: "megaloblast", verb: "causes", type: "causes" }],
      why: {
        beginner: "Fewer red cells carry less oxygen. The fast-growing lining of the mouth is also affected.",
        student: "Anaemia symptoms; glossitis and angular cheilitis from impaired epithelial turnover; mild jaundice gives a lemon-yellow tinge.",
      },
      claims: ["GM-B12-005"],
    },
    {
      id: "myelin",
      kind: "process",
      label: "B12 only: abnormal myelin in nerves and spinal cord",
      from: [{ id: "depletion", verb: "if B12, also damages", type: "causes" }],
      why: {
        beginner: "B12 is also needed to keep nerve coverings healthy.",
        student: "Mechanism thought to involve impaired methylation (methionine synthase) and methylmalonic acid accumulation; affects dorsal columns, corticospinal tracts, peripheral nerves, optic nerves and brain.",
      },
      uncertain: true,
      claims: ["GM-B12-010"],
    },
    {
      id: "neuro",
      kind: "sign",
      label: "Numbness, loss of vibration and joint position, unsteadiness",
      from: [{ id: "myelin", verb: "shows as", type: "causes" }],
      why: {
        beginner: "Pins and needles, numb feet and wobbliness, worse in the dark.",
        student: "Subacute combined degeneration: loss of vibration and proprioception, positive Romberg test, sensory ataxia, extensor plantars with absent ankle jerks; also memory problems and low mood.",
      },
      claims: ["GM-B12-005"],
    },
    {
      id: "permanent",
      kind: "complication",
      label: "Permanent neurological damage; neural tube defects in pregnancy",
      from: [
        { id: "neuro", verb: "if untreated or folate given alone, leads to", type: "risk" },
        { id: "depletion", verb: "if folate in early pregnancy, risks", type: "risk" },
      ],
      why: {
        beginner: "Nerve damage can become permanent; low folate in early pregnancy raises the chance of spine defects in the baby.",
        student: "Neurological recovery depends on early treatment. Folic acid alone corrects the marrow but not the neurology. Periconceptual folate deficiency increases neural tube defect risk.",
      },
      claims: ["GM-B12-010", "GM-B12-020"],
    },
  ],
  mindMap: [
    { label: "B12 causes", items: ["Pernicious anaemia", "Gastrectomy", "Terminal ileal disease (Crohn disease)", "Vegan diet", "Metformin", "Long-term acid suppression"] },
    { label: "Folate causes", items: ["Poor diet", "Alcohol", "Pregnancy", "Haemolysis", "Coeliac disease", "Methotrexate, trimethoprim, phenytoin"] },
    { label: "Blood findings", items: ["Raised MCV", "Hypersegmented neutrophils", "Pancytopenia", "Raised LDH and bilirubin"] },
    { label: "Neurology (B12)", items: ["Peripheral neuropathy", "Subacute combined degeneration", "Cognitive change", "Optic neuropathy"] },
    { label: "Treatment", items: ["Intramuscular hydroxocobalamin", "Oral cyanocobalamin for dietary cause", "Oral folic acid", "B12 before folate"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and breathlessness", node: "anaemia", presents: ["fatigue", "breathlessness"], claims: ["GM-B12-001"] },
      { text: "Pins and needles or numbness in the feet and hands", node: "neuro", presents: ["altered-sensation-numbness-and-tingling"], claims: ["GM-B12-001"] },
      { text: "Unsteadiness, worse in the dark", node: "neuro", presents: ["unsteadiness"] },
      { text: "Memory problems or low mood", node: "myelin", presents: ["memory-loss", "altered-mood"] },
    ],
    signs: [
      { text: "Pallor and a mild lemon-yellow tinge", node: "anaemia", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Smooth sore tongue and angular cheilitis", node: "anaemia" },
      { text: "Loss of vibration and joint position sense, positive Romberg test, extensor plantars with absent ankle jerks", node: "neuro", claims: ["GM-B12-001"] },
    ],
    labs: [
      { text: "Macrocytic anaemia, hypersegmented neutrophils, sometimes pancytopenia", node: "megaloblast", presents: ["anaemia-presentation"], claims: ["GM-B12-001"] },
      { text: "Low serum B12 or folate", node: "depletion", claims: ["GM-B12-005", "GM-B12-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "FBC with MCV, reticulocytes and blood film",
        shows: {
          beginner: "Shows anaemia with large red cells.",
          student: "Macrocytosis with oval macrocytes and hypersegmented neutrophils suggests megaloblastic change; reticulocytes are low for the degree of anaemia.",
        },
        node: "megaloblast",
        claims: ["GM-B12-020"],
      },
      { test: "Serum B12 and folate; LFTs, TFTs, alcohol history", shows: "Confirms the deficiency and screens other causes of macrocytosis (alcohol, liver disease, hypothyroidism, drugs, myelodysplasia).", node: "depletion", claims: ["GM-B12-005", "GM-B12-020"] },
    ],
    confirmatory: [
      { test: "Intrinsic factor antibodies (parietal cell antibodies less specific)", shows: "Positive intrinsic factor antibodies confirm pernicious anaemia; a negative result does not exclude it.", node: "causes", claims: ["GM-B12-005"] },
      { test: "Coeliac serology (tissue transglutaminase antibody) for unexplained folate deficiency", shows: "Malabsorption from coeliac disease.", node: "causes", claims: ["GM-B12-020"] },
    ],
    definitive: [
      { test: "Methylmalonic acid or homocysteine when B12 is borderline; bone marrow if cause unclear or other cytopenias", shows: "Functional evidence of deficiency; marrow excludes myelodysplasia or leukaemia.", node: "dna", claims: ["GM-B12-005", "GM-B12-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Neurological features: do not wait for results; start intramuscular hydroxocobalamin on a more intensive loading schedule, with haematology advice", claims: ["GM-B12-005", "GM-B12-020"] },
      { action: "If both B12 and folate are low, or B12 status is unknown, start B12 before folic acid", claims: ["GM-B12-020"] },
    ],
    firstLine: [
      { action: "Autoimmune gastritis (pernicious anaemia), total gastrectomy or complete terminal ileal resection: lifelong intramuscular B12 (loading doses, then maintenance injections); other malabsorption: consider intramuscular, or oral at least 1 mg a day", claims: ["GM-B12-005", "GM-B12-020"] },
      { action: "Dietary B12 deficiency: oral cyanocobalamin and dietary advice", claims: ["GM-B12-005", "GM-B12-020"] },
      { action: "Folate deficiency: oral folic acid, usually for about four months, and treat the cause", claims: ["GM-B12-020"] },
    ],
    definitive: [
      { action: "Treat the cause: coeliac disease, alcohol, review metformin and acid suppression, prophylaxis after gastrectomy or ileal resection", claims: ["GM-B12-005", "GM-B12-020"] },
      { action: "Check the response: reticulocytes rise within days and haemoglobin recovers over weeks; watch for hypokalaemia and iron deficiency unmasked by brisk marrow recovery", claims: ["GM-B12-005", "GM-B12-020"] },
    ],
    escalation: [
      { action: "Pernicious anaemia: be alert to gastric cancer and other autoimmune disease (thyroid, type 1 diabetes, vitiligo); investigate dyspepsia or alarm symptoms", claims: ["GM-B12-020"] },
      { action: "Pregnancy planning: folic acid before conception and in early pregnancy, at a higher dose for those at higher risk of neural tube defects", claims: ["GM-B12-020"] },
    ],
  },
  reasoning: [
    { answer: "B12 (absorbed with intrinsic factor in the terminal ileum) and folate are needed for DNA synthesis; B12 also maintains myelin." },
    { answer: "Low intake, malabsorption or increased need exhausts the stores; B12 lack traps folate in an unusable form." },
    { answer: "Dividing cells cannot copy DNA, giving megaloblastic anaemia and glossitis; B12 lack also damages nerves and the spinal cord." },
    { answer: "Tiredness, pallor, sore tongue, numbness, unsteadiness, memory change; macrocytosis with hypersegmented neutrophils." },
    { answer: "Other macrocytosis: alcohol, liver disease, hypothyroidism, reticulocytosis, drugs (methotrexate, hydroxycarbamide), myelodysplasia." },
    { answer: "Neurological signs, pancytopenia, severe anaemia with heart failure, or deficiency in pregnancy." },
    { answer: "Replace B12 by injection (or orally if dietary), replace folate orally, B12 first if both low, and treat the cause." },
    { answer: "Neurology escalates the loading schedule; borderline results need functional tests; failure to respond suggests another cause such as myelodysplasia." },
  ],
  twist: {
    change: "The same woman's B12 is normal but folate is very low; she drinks heavily and eats little, and has no neurological signs.",
    consequence: "Folate deficiency from alcohol and poor diet: give oral folic acid and address alcohol, giving thiamine as well. B12 replacement is not needed, but always check B12 before giving folate alone.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why giving folic acid alone to someone with B12 deficiency can improve the anaemia but worsen the neurology.",
      prompt: "Which B12-dependent pathways need folate, and which do not?",
      keyPoints: ["B12 regenerates tetrahydrofolate (methyl folate trap)", "Extra folate bypasses the trap for DNA synthesis", "Marrow recovers", "Myelin depends on B12-specific pathways", "Neurological damage continues or worsens"],
      model: "B12 deficiency traps folate as methyltetrahydrofolate, causing functional folate deficiency in the marrow. Large doses of folic acid bypass this and restore DNA synthesis, so the blood count improves, but B12-dependent pathways needed for myelin remain blocked, so subacute combined degeneration can progress, now masked by a better blood count.",
      rule: "B12 before folate.",
    },
    q2: {
      kind: "recognition",
      stem: "A 55-year-old with vitiligo has numb feet, a positive Romberg test, absent ankle jerks and extensor plantars. MCV is 112 fL.",
      prompt: "What is the neurological diagnosis and its cause?",
      keyPoints: ["Dorsal column loss (Romberg)", "Corticospinal involvement (extensor plantars)", "Peripheral neuropathy (absent ankle jerks)", "Macrocytosis", "Autoimmune association: pernicious anaemia"],
      model: "Subacute combined degeneration of the cord from B12 deficiency, likely pernicious anaemia given the autoimmune association.",
      answerLabel: "Subacute combined degeneration",
      rule: "Absent ankle jerks plus upgoing plantars: think B12.",
    },
    q3: {
      kind: "management",
      stem: "A 70-year-old has macrocytic anaemia, low B12, low folate and paraesthesia in both feet.",
      lead: "What is the most appropriate initial treatment?",
      options: [
        { text: "Intramuscular hydroxocobalamin, starting before folic acid", why: "Correct. B12 first, given intensively because of neurological features." },
        { text: "Oral folic acid alone", why: "May worsen B12-related neurological damage.", errorType: "sequencing" },
        { text: "Blood transfusion", why: "Not needed unless anaemia is life-threatening; risks fluid overload.", errorType: "application" },
        { text: "Oral ferrous sulfate", why: "This is not iron deficiency.", errorType: "knowledge" },
        { text: "Oral cyanocobalamin and review in three months", why: "Inadequate for neurological involvement or likely malabsorption.", errorType: "application" },
      ],
      correct: 0,
      explanation: "With neurological features give intramuscular hydroxocobalamin urgently; add folic acid once B12 replacement has started.",
      rule: "Neurology: inject B12 now, folate after.",
      safetyCritical: true,
    },
    q4: {
      kind: "investigation",
      stem: "A 48-year-old has low B12 and a macrocytic anaemia. She eats meat and has had no surgery.",
      lead: "Which test best identifies the likely cause?",
      options: [
        { text: "Intrinsic factor antibodies", why: "Correct. Highly specific for pernicious anaemia, the commonest cause in this setting." },
        { text: "Parietal cell antibodies alone", why: "Sensitive but not specific.", errorType: "discrimination" },
        { text: "Serum ferritin", why: "Tests iron, not the cause of B12 deficiency.", errorType: "knowledge" },
        { text: "Schilling test", why: "Historical and no longer used in routine practice.", errorType: "knowledge" },
        { text: "Bone marrow biopsy", why: "Not needed to diagnose straightforward B12 deficiency.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "A positive intrinsic factor antibody confirms pernicious anaemia; a negative one does not exclude it.",
      rule: "Low B12 with normal diet: test intrinsic factor antibodies.",
    },
    q5: {
      kind: "discrimination",
      stem: "A man taking methotrexate for rheumatoid arthritis develops a macrocytic anaemia with low folate and normal B12.",
      lead: "What is the most likely mechanism?",
      options: [
        { text: "Inhibition of dihydrofolate reductase", why: "Correct. Methotrexate is an antifolate." },
        { text: "Loss of intrinsic factor", why: "That causes B12 deficiency.", errorType: "discrimination" },
        { text: "Terminal ileal malabsorption", why: "Affects B12, not folate absorption, which is proximal.", errorType: "mechanism" },
        { text: "Reduced acid secretion", why: "Linked to B12 release from food, not folate.", errorType: "mechanism" },
        { text: "Iron deficiency", why: "Causes microcytosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Antifolate drugs include methotrexate, trimethoprim and phenytoin; folic acid is co-prescribed with methotrexate.",
      rule: "Methotrexate blocks folate.",
    },
  },
  levels: {
    "Low intake, malabsorption or high demand": { beginner: "Too little in, or too much used" },
    "B12 or folate stores run out": { beginner: "Vitamin stores run out" },
    "Impaired DNA synthesis in dividing cells": { beginner: "Cells cannot copy their DNA" },
    "Macrocytic anaemia with hypersegmented neutrophils": { beginner: "Big red cells, fewer of them" },
    "Tiredness, breathlessness, pallor, sore tongue": { beginner: "Tired, pale, sore tongue" },
    "B12 only: abnormal myelin in nerves and spinal cord": { beginner: "Nerve coverings are damaged" },
    "Numbness, loss of vibration and joint position, unsteadiness": { beginner: "Numb feet and wobbly walking" },
    "Permanent neurological damage; neural tube defects in pregnancy": { beginner: "Lasting nerve damage; baby spine defects" },
  },
  enquiry: {
    opening: "Some people have clear neurological B12 deficiency with a normal blood count and a serum B12 within the reference range.",
    questions: [
      {
        question: "Why can serum B12 be normal in true deficiency, or low in someone who is well?",
        status: "established",
        answer: {
          beginner: "The usual blood test measures B12 that the body cannot always use, so it does not always match what the cells have.",
          student: "Most serum B12 is bound to haptocorrin and unavailable to cells; only the transcobalamin-bound fraction is active. Assay interference from intrinsic factor antibodies can give falsely normal results, while pregnancy and oral contraceptives can lower values without deficiency.",
          advanced: "Functional markers (methylmalonic acid, homocysteine) and active B12 (holotranscobalamin) help in borderline cases, but each has confounders such as renal impairment. When clinical suspicion is high, treat rather than wait.",
        },
        discriminate: "A response to treatment, with falling methylmalonic acid and clinical improvement, supports true deficiency.",
        limits: "No single test has perfect accuracy; cut-offs vary between laboratories.",
        claims: ["GM-B12-010"],
      },
    ],
  },
  sources: [S.ng239, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-B12-001", text: "Clinical features of B12 and folate deficiency: anaemia symptoms, glossitis, mild jaundice, macrocytosis with hypersegmented neutrophils and possible pancytopenia; neurological features of B12 deficiency including peripheral neuropathy, subacute combined degeneration (loss of vibration and proprioception, positive Romberg test, extensor plantars with absent ankle jerks) and cognitive change. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-B12-010", text: "B12 absorption with intrinsic factor in the terminal ileum and folate absorption proximally; size of stores; causes of deficiency; folate and thymidine synthesis, the methyl folate trap and megaloblastic change; proposed mechanisms of B12-related demyelination; why folic acid alone corrects the marrow but not the neurology; neural tube defect risk; limitations of serum B12 assays and functional markers. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-B12-005", text: "NICE NG239 (over 16s): absence of anaemia or macrocytosis does not rule out B12 deficiency; test when there is a common symptom or sign and a risk factor; total B12 below 180 ng/L (133 pmol/L) or active B12 below 25 pmol/L confirms deficiency, 180 to 350 ng/L or 25 to 70 pmol/L is indeterminate (consider methylmalonic acid), above 350 ng/L or 70 pmol/L makes it unlikely; use active B12 in pregnancy and methylmalonic acid or homocysteine after nitrous oxide use; take samples before treatment but do not delay treatment with megaloblastic anaemia and neurological symptoms; consider anti-intrinsic factor antibodies if autoimmune gastritis is suspected, knowing a negative result does not exclude it, and coeliac serology if the cause is unknown; lifelong intramuscular B12 for autoimmune gastritis, total gastrectomy or complete terminal ileal resection; other malabsorption: consider intramuscular, or oral at least 1 mg a day; diet-related: oral replacement and dietary advice; follow up at 3 months (1 month in pregnancy).", source: "nice-ng239", locator: "Recommendations 1.2.1-1.2.6, 1.3.1-1.3.16 (table 1), 1.4.1-1.4.6, 1.5.1-1.5.17, 1.6.1-1.6.5", review: "unreviewed" },
    { id: "GM-B12-020", text: "Folate deficiency (diagnosis, folic acid course, B12 before folate), blood film and screen for other causes of macrocytosis, bone marrow, the expected haematological response and hypokalaemia, pernicious anaemia associations and gastric cancer, and folic acid before pregnancy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
