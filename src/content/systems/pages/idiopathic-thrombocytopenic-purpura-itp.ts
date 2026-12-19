import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Immune thrombocytopenia (the content map keeps the older name, idiopathic thrombocytopenic purpura).
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and management points are
 * flagged as unchecked.
 */
export const idiopathicThrombocytopenicPurpuraItp: TopicPage = {
  slug: "idiopathic-thrombocytopenic-purpura-itp",
  vignette: {
    text:
      "A 5-year-old girl woke with dozens of pinpoint red-purple spots on her legs and chest and several bruises on her shins that her parents cannot explain. She had a cold two weeks ago. She is playing happily, has no fever, and examination finds no enlarged lymph nodes, liver or spleen. Haemoglobin and white cell count are normal. The platelet count is 8 x 10^9/L and the film shows a few large platelets and nothing else abnormal.",
    question: "Why have her platelets disappeared while every other blood cell is untouched?",
    reveal:
      "Immune thrombocytopenia. After the viral illness her immune system has made antibodies that stick to platelets, and the spleen removes the coated platelets within hours. The marrow is healthy, which is why red and white cells are normal. In a well child with only skin bleeding this usually settles by itself over weeks, so careful observation and safety advice are generally all that is needed.",
  },
  summary: {
    beginner:
      "Platelets are the small cell fragments that plug leaks in blood vessels. In this condition the immune system destroys them by mistake, so bruises and tiny purple spots appear. Children usually recover within weeks without treatment. In adults it tends to last, and treatment is given when the count is very low or there is bleeding.",
    student:
      "Immune thrombocytopenia (ITP, formerly idiopathic thrombocytopenic purpura) is an isolated low platelet count from autoantibodies against platelet glycoproteins, with a normal haemoglobin, white count and film. It is a diagnosis of exclusion. Children: acute onset after a viral infection, usually self-limiting; manage by watchful waiting unless there is significant bleeding. Adults: more often chronic, commoner in women; test for HIV and hepatitis C. Treat adults who are bleeding or have a very low count (commonly taken as below 30 x 10^9/L): first line is a corticosteroid, with intravenous immunoglobulin (IVIg) when a rapid rise is needed. Later options are thrombopoietin receptor agonists, rituximab and splenectomy. Avoid aspirin, non-steroidal anti-inflammatory drugs (NSAIDs) and intramuscular injections.",
    advanced:
      "Destruction is only part of the picture: the same antibodies, and cytotoxic T cells, impair megakaryocytes, and thrombopoietin levels are inappropriately normal, which is the rationale for thrombopoietin receptor agonists. Antiplatelet antibody tests are neither sensitive nor specific and are not used for diagnosis. Bleeding risk correlates poorly with the count alone because the young, large platelets present in ITP function well; age, comorbidity and other medicines matter as much.",
  },
  normal: {
    beginner: "Platelets are made in the bone marrow from giant cells and circulate for about a week to ten days. When a vessel is damaged they stick to the spot and to each other to form a plug.",
    student:
      "Megakaryocytes shed platelets under the drive of thrombopoietin from the liver. Platelets survive 7 to 10 days and about a third are pooled in the spleen. The reference range is roughly 150 to 400 x 10^9/L; spontaneous bleeding is uncommon until the count is very low.",
    advanced: "Thrombopoietin is cleared by binding to platelets and megakaryocytes, so its level reflects total megakaryocyte and platelet mass, not the count alone.",
  },
  keyPoints: [
    "Isolated low platelets in a well person with a normal film: ITP is likely.",
    "It is a diagnosis of exclusion: any other abnormal cell line or organomegaly needs another explanation.",
    "Most children need no treatment, whatever the count, if bleeding is confined to the skin.",
    "Adults: corticosteroid first line; IVIg when the count must rise quickly.",
    "Platelet transfusion is reserved for life-threatening bleeding.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "A viral infection in a child; often no clear trigger in an adult",
      why: {
        beginner: "A recent infection can confuse the immune system into attacking the body's own platelets.",
        student: "Childhood cases commonly follow a viral illness or, rarely, vaccination. Secondary ITP accompanies HIV, hepatitis C, Helicobacter pylori infection, systemic lupus erythematosus and chronic lymphocytic leukaemia.",
      },
      claims: ["HAEM-ITP-010"],
    },
    {
      id: "antibody",
      kind: "process",
      label: "IgG autoantibodies bind platelet surface glycoproteins",
      from: [{ id: "trigger", verb: "leads to loss of tolerance, so", type: "causes" }],
      why: "The usual targets are glycoprotein IIb/IIIa and Ib/IX on the platelet membrane.",
      claims: ["HAEM-ITP-010"],
    },
    {
      id: "removal",
      kind: "process",
      label: "Splenic macrophages remove antibody-coated platelets",
      from: [{ id: "antibody", verb: "marks platelets for", type: "causes" }],
      predict: "Coated platelets are cleared in hours. What will the marrow do, and what will the few circulating platelets look like?",
      why: {
        beginner: "The spleen treats the coated platelets as invaders and swallows them.",
        student: "Fc receptors on macrophages in the spleen, and to a lesser extent the liver, bind the IgG. Platelet survival falls from days to hours. The spleen is not enlarged.",
      },
      claims: ["HAEM-ITP-010"],
    },
    {
      id: "marrow",
      kind: "compensation",
      label: "Megakaryocytes increase but cannot keep up",
      from: [{ id: "removal", verb: "is partly offset as", type: "compensates" }],
      why: {
        beginner: "The marrow tries to make more platelets, and the new ones are larger than usual, but they are destroyed too quickly.",
        student: "Marrow shows normal or increased megakaryocytes. Production is itself impaired by antibody and T-cell effects on megakaryocytes.",
      },
      claims: ["HAEM-ITP-010"],
    },
    {
      id: "count",
      kind: "lab",
      label: "Isolated low platelet count with a normal film",
      from: [
        { id: "removal", verb: "is shown by", type: "reveals" },
        { id: "marrow", verb: "adds large platelets to", type: "reveals" },
      ],
      why: "Haemoglobin, white cells and clotting times are normal. Any other abnormality should prompt a search for a different diagnosis.",
      claims: ["HAEM-ITP-010"],
    },
    {
      id: "skin",
      kind: "sign",
      label: "Petechiae, purpura and easy bruising",
      from: [{ id: "removal", verb: "leaves too few platelets to seal capillaries, causing", type: "causes" }],
      why: {
        beginner: "Tiny leaks from the smallest vessels are no longer plugged, so blood spots appear in the skin, mostly on the legs.",
        student: "Non-blanching petechiae in dependent areas and at pressure points; the child or adult is otherwise well.",
      },
      claims: ["HAEM-ITP-010"],
    },
    {
      id: "mucosal",
      kind: "symptom",
      label: "Nosebleeds, gum bleeding, heavy periods",
      from: [{ id: "removal", verb: "at lower counts causes", type: "causes" }],
      why: "Mucosal (wet) bleeding indicates a higher risk of serious haemorrhage than skin bleeding alone and lowers the threshold for treatment.",
      claims: ["HAEM-ITP-010"],
    },
    {
      id: "bleed",
      kind: "complication",
      label: "Intracranial or other major haemorrhage (rare)",
      from: [{ id: "mucosal", verb: "signals a risk of", type: "risk" }],
      why: "Uncommon, and seen mainly at very low counts, in older adults, after head injury or with antiplatelet or anticoagulant medicines.",
      claims: ["HAEM-ITP-010"],
    },
  ],
  mindMap: [
    { label: "Causes of a low platelet count", items: ["Immune thrombocytopenia", "Leukaemia and marrow failure", "Medicines including heparin", "Sepsis and DIC", "Thrombotic thrombocytopenic purpura", "Liver disease and hypersplenism", "Pregnancy", "EDTA clumping artefact"] },
    { label: "Secondary ITP", items: ["HIV", "Hepatitis C", "Helicobacter pylori", "Systemic lupus erythematosus", "Chronic lymphocytic leukaemia"] },
    { label: "Treatments", items: ["Watchful waiting", "Prednisolone", "Intravenous immunoglobulin", "Thrombopoietin receptor agonists", "Rituximab", "Splenectomy", "Tranexamic acid"] },
    { label: "Advice", items: ["Avoid NSAIDs and aspirin", "Avoid contact sports while the count is very low", "No intramuscular injections", "Return at once after a head injury"] },
  ],
  presentation: {
    symptoms: [
      { text: "Sudden bruising and a pinpoint rash in a well child", node: "skin", presents: ["bruising", "purpuric-petechial-rash"] },
      { text: "Nosebleeds or bleeding gums", node: "mucosal", presents: ["epistaxis-presentation"] },
      { text: "Heavy menstrual bleeding", node: "mucosal", presents: ["abnormal-vaginal-bleeding"] },
      { text: "No symptoms: a low count on a routine test in an adult", node: "count", presents: ["incidental-findings"] },
      { text: "Severe headache or drowsiness after a minor head injury", node: "bleed", presents: ["headache", "head-injury"] },
    ],
    signs: [
      { text: "Non-blanching petechiae and purpura, mainly on the legs", node: "skin", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Blood blisters in the mouth", node: "mucosal" },
      { text: "No fever, pallor, lymphadenopathy or enlarged liver or spleen", node: "count" },
    ],
    labs: [
      { text: "Low platelet count; normal haemoglobin and white cell count", node: "count" },
      { text: "Film: reduced platelets, some large, no blasts or fragments", node: "count" },
      { text: "Normal prothrombin time and activated partial thromboplastin time", node: "count" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count and blood film",
        shows: {
          beginner: "Only the platelets are low, and the other cells look normal under the microscope.",
          student: "Confirms true, isolated thrombocytopenia and excludes clumping, blasts and red cell fragments. This is the key test.",
        },
        node: "count",
        claims: ["HAEM-ITP-001", "HAEM-ITP-020"],
      },
      { test: "History and examination for other causes: medicines, alcohol, infection, pregnancy, autoimmune features, lymph nodes, liver and spleen", shows: "ITP is diagnosed by excluding other explanations.", node: "trigger", claims: ["HAEM-ITP-001", "HAEM-ITP-020"] },
    ],
    confirmatory: [
      { test: "In adults: HIV and hepatitis C serology; clotting screen, liver function and other tests as the history suggests", shows: "Treatable secondary causes.", node: "trigger", claims: ["HAEM-ITP-020"] },
    ],
    definitive: [
      { test: "Bone marrow examination", shows: "Not routine. Done when features are atypical (other cytopenias, abnormal film, organomegaly, bone pain) or treatment fails; it shows normal or increased megakaryocytes in ITP.", node: "marrow", claims: ["HAEM-ITP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Life-threatening bleeding: platelet transfusion together with intravenous immunoglobulin and a corticosteroid, tranexamic acid, and urgent haematology involvement", claims: ["HAEM-ITP-020"] },
    ],
    firstLine: [
      { action: "Children with no or only skin bleeding: watchful waiting whatever the count, with safety advice and open access for review", claims: ["HAEM-ITP-020"] },
      { action: "Adults with bleeding or a very low count (commonly below 30 x 10^9/L): oral corticosteroid such as prednisolone", claims: ["HAEM-ITP-020"] },
      { action: "Intravenous immunoglobulin when a rapid rise is needed, for example significant bleeding or before urgent surgery", claims: ["HAEM-ITP-020"] },
    ],
    definitive: [
      { action: "Persistent or relapsing disease: thrombopoietin receptor agonist (eltrombopag, romiplostim) or rituximab, chosen with a haematologist", claims: ["HAEM-ITP-020"] },
      { action: "Treat a secondary cause where found", claims: ["HAEM-ITP-020"] },
    ],
    escalation: [
      { action: "Splenectomy for refractory disease, usually deferred until other options have been tried, with vaccination beforehand", claims: ["HAEM-ITP-020"] },
      { action: "Pregnancy, planned surgery and need for anticoagulation: joint planning with haematology", claims: ["HAEM-ITP-020"] },
    ],
  },
  reasoning: [
    { answer: "Megakaryocytes make platelets that circulate for 7 to 10 days and plug breaches in small vessels." },
    { answer: "Autoantibodies coat platelets, and the spleen destroys them in hours; production is also dampened." },
    { answer: "The count falls, capillary leaks go unsealed and bleeding appears in skin and mucosa." },
    { answer: "A well person with sudden petechiae and bruising, or an incidental low count, and nothing else abnormal." },
    { answer: "Acute leukaemia, aplastic anaemia, meningococcal sepsis, IgA vasculitis (normal count), non-accidental injury, thrombotic thrombocytopenic purpura, drug-induced thrombocytopenia." },
    { answer: "Fever or an unwell child, pallor, bone pain, lymphadenopathy, organomegaly, mucosal bleeding, headache or head injury." },
    { answer: "Treat bleeding risk, not the number: observe if safe, damp the immune attack with steroids or IVIg, then boost production or remove the site of destruction." },
    { answer: "Any second abnormal cell line or organomegaly means the marrow must be examined before steroids are given." },
  ],
  twist: {
    change: "The same girl has also been pale and tired for three weeks and complains of leg pain at night. Her liver and spleen are palpable and haemoglobin is low.",
    consequence: "This is not isolated thrombocytopenia. Acute leukaemia must be excluded with same-day specialist assessment and a bone marrow examination; steroids are withheld until then because they can mask the diagnosis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the platelet count is low in ITP although the bone marrow contains plenty of megakaryocytes.",
      prompt: "Where are the platelets going?",
      keyPoints: ["IgG autoantibodies coat platelets", "Splenic macrophages clear them via Fc receptors", "Survival falls from days to hours", "Marrow output cannot match, and is itself impaired"],
      model: "Autoantibodies bind platelet glycoproteins, and macrophages in the spleen remove the coated platelets through their Fc receptors. Platelet lifespan drops to hours. The marrow increases megakaryocytes but cannot match the loss, and the antibodies also blunt platelet production.",
      rule: "Peripheral destruction, busy marrow.",
    },
    q2: {
      kind: "recognition",
      stem: "A 4-year-old boy has a purpuric rash over his buttocks and the backs of his legs, with swollen ankles and abdominal pain. His platelet count is normal.",
      prompt: "Is this ITP? What is the likely diagnosis?",
      keyPoints: ["Normal platelet count excludes ITP", "Palpable purpura on buttocks and legs", "Joint and abdominal symptoms", "IgA vasculitis"],
      model: "No. ITP requires a low platelet count. Palpable purpura over the buttocks and legs with arthralgia and abdominal pain and a normal count is IgA vasculitis (Henoch-Schonlein purpura); urine and blood pressure should be checked for renal involvement.",
      answerLabel: "IgA vasculitis",
      rule: "Purpura with normal platelets is not ITP.",
    },
    q3: {
      kind: "management",
      stem: "A 6-year-old has a platelet count of 12 x 10^9/L a fortnight after a viral illness. She has bruises and petechiae only, is otherwise well, and her blood count and film are otherwise normal.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Observation with safety advice and follow-up", why: "Correct. Most children recover spontaneously and treatment is guided by bleeding, not the count." },
        { text: "Platelet transfusion", why: "Transfused platelets are destroyed quickly; reserved for life-threatening bleeding.", errorType: "mechanism" },
        { text: "Urgent splenectomy", why: "Rarely needed in children and never first line.", errorType: "sequencing" },
        { text: "Ibuprofen for her bruises", why: "NSAIDs impair platelet function.", errorType: "application" },
        { text: "Intramuscular vitamin K", why: "Clotting factors are normal and injections cause haematomas.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Skin bleeding alone in a well child is managed expectantly; parents are told what to avoid and when to return.",
      rule: "Well child, skin bleeding only: watch and wait.",
    },
    q4: {
      kind: "management",
      stem: "A 38-year-old woman has frequent nosebleeds and a platelet count of 9 x 10^9/L. Other blood counts, the film and tests for secondary causes are normal.",
      lead: "Which is the most appropriate first-line treatment?",
      options: [
        { text: "Oral prednisolone", why: "Correct. A corticosteroid is first line in adults who need treatment." },
        { text: "Splenectomy", why: "Reserved for refractory disease.", errorType: "sequencing" },
        { text: "Observation only", why: "She has mucosal bleeding and a very low count.", errorType: "threshold" },
        { text: "Aspirin", why: "Worsens bleeding.", errorType: "knowledge" },
        { text: "Routine platelet transfusions", why: "Short-lived effect; for life-threatening bleeding only.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Steroids reduce antibody production and macrophage clearance. IVIg is added when a faster rise is needed.",
      rule: "Adult ITP needing treatment: steroid first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 7-year-old has petechiae, a low platelet count, pallor, fever and bone pain. The spleen tip is palpable.",
      lead: "Which is the most important diagnosis to exclude?",
      options: [
        { text: "Acute lymphoblastic leukaemia", why: "Correct. Systemic features and organomegaly are not explained by ITP." },
        { text: "Immune thrombocytopenia", why: "Children with ITP are well, without pallor, bone pain or splenomegaly.", errorType: "discrimination" },
        { text: "IgA vasculitis", why: "The platelet count is normal in IgA vasculitis.", errorType: "reading" },
        { text: "Haemophilia A", why: "Platelets are normal and bleeding is into joints.", errorType: "knowledge" },
        { text: "Von Willebrand disease", why: "Platelet count is normal and there are no systemic features.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "ITP is a diagnosis of exclusion; red flags demand a film review and marrow examination.",
      rule: "Unwell child with low platelets: think leukaemia.",
      safetyCritical: true,
    },
  },
  levels: {
    "A viral infection in a child; often no clear trigger in an adult": { beginner: "Often follows a viral illness" },
    "IgG autoantibodies bind platelet surface glycoproteins": { beginner: "Antibodies stick to platelets" },
    "Splenic macrophages remove antibody-coated platelets": { beginner: "The spleen destroys the coated platelets" },
    "Megakaryocytes increase but cannot keep up": { beginner: "The marrow makes more but cannot keep up" },
    "Isolated low platelet count with a normal film": { beginner: "Only the platelets are low" },
    "Petechiae, purpura and easy bruising": { beginner: "Pinpoint spots and bruises" },
    "Nosebleeds, gum bleeding, heavy periods": { beginner: "Bleeding from nose, gums or heavy periods" },
    "Intracranial or other major haemorrhage (rare)": { beginner: "Rarely, a serious bleed" },
  },
  enquiry: {
    opening: "Two people with the same very low platelet count can differ completely: one bleeds, the other has only a few bruises.",
    questions: [
      {
        question: "Why does the platelet count predict bleeding so poorly in ITP?",
        status: "emerging",
        answer: {
          beginner: "The platelets that remain are young and work very well, so a small number can do a lot. Other things, such as age and medicines, also affect who bleeds.",
          student: "Circulating platelets in ITP are young, large and haemostatically active, so bleeding is less than in marrow failure at the same count. Age, comorbidities, anticoagulant or antiplatelet medicines and previous bleeding add to risk. This is why treatment decisions weigh bleeding and circumstances as well as the number.",
          advanced: "Measures of platelet function and of the proportion of immature platelets have been studied as predictors of bleeding, with some supportive results, but none is established for routine decisions. Some antibodies may also impair platelet function, which could explain bleeding at higher counts in a minority.",
        },
        discriminate: "Prospective studies relating platelet function measures, immature platelet fraction and antibody type to later bleeding would show whether any adds to the count.",
        limits: "Serious bleeding is rare, so studies are small and rely on surrogate bleeding scores.",
        claims: ["HAEM-ITP-010"],
      },
    ],
  },
  sources: [S.cksBruising, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-ITP-010", text: "Platelet production and lifespan, autoantibodies to platelet glycoproteins, splenic clearance, impaired megakaryocyte production, the isolated thrombocytopenia with a normal film, the pattern of skin and mucosal bleeding, differences between childhood and adult disease, secondary causes, differential diagnosis including leukaemia and IgA vasculitis, and why the count predicts bleeding poorly. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-ITP-001", text: "Causes of easy bruising: trauma (accidental or non-accidental), vascular fragility, platelet disorders (ITP, aplastic anaemia, haematological malignancy), coagulation disorders (haemophilia, von Willebrand disease, vitamin K deficiency) and drugs (corticosteroids, antiplatelets, anticoagulants, NSAIDs); a bleeding disorder does not exclude non-accidental injury. Ask about trauma, mucocutaneous or prolonged bleeding, medicines, alcohol and family history; judge the pattern against age, mobility and explanation. Adults: FBC and film, coagulation screen, liver, renal and thyroid function; children: FBC, film and coagulation screen. Normal results do not exclude mild disorders. Emergency department for significant or progressive bleeding; immediate referral to social care or police for suspected abuse; immediate assessment for leukaemia in children with unexplained petechiae, hepatosplenomegaly or a suggestive FBC, and in adults with a suggestive FBC; periorbital bruising with an abdominal mass or organomegaly in a child: assessment within 48 hours for neuroblastoma. Refer to haematology for thrombocytopenia, an abnormal coagulation screen, or a suspected disorder despite normal results.", source: "nice-cks-bruising", locator: "Summary", review: "unreviewed" },
    { id: "HAEM-ITP-020", text: "Blood count and film as the key test, exclusion of other causes, HIV and hepatitis C testing in adults, marrow examination only for atypical features, watchful waiting in children with skin bleeding only, treatment of adults with bleeding or a count commonly taken as below 30 x 10^9/L, corticosteroid first line, intravenous immunoglobulin for a rapid rise, thrombopoietin receptor agonists, rituximab and splenectomy later, platelet transfusion only for life-threatening bleeding, and avoidance of NSAIDs and intramuscular injections. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
