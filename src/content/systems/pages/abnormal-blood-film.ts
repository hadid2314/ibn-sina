import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Abnormal blood film: how the common film appearances arise and what each points to. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const abnormalBloodFilm: TopicPage = {
  slug: "abnormal-blood-film",
  vignette: {
    text:
      "A 29-year-old woman is brought in with two days of fever, headache and fluctuating confusion. She has a scatter of tiny purple spots over her shins. Haemoglobin is 78 g/L and platelets are very low; creatinine is mildly raised. The prothrombin time and fibrinogen are normal. The laboratory telephones to say the blood film shows many fragmented red cells.",
    question: "What do the fragments tell you that the blood count alone could not?",
    reveal:
      "Red cell fragments (schistocytes) mean cells are being sliced as they pass through small vessels partly blocked by clot: a microangiopathic haemolytic anaemia. With a low platelet count, neurological symptoms and normal clotting tests this is thrombotic thrombocytopenic purpura until proven otherwise, a haematological emergency needing same-day plasma exchange. The count showed two low numbers; the film showed why.",
  },
  summary: {
    beginner:
      "A blood film is a drop of blood spread on a glass slide and looked at under a microscope. The machine count gives numbers; the film shows the shape, size and colour of the cells. Odd shapes are clues: some point to a missing vitamin, some to cells being destroyed, and a few to an emergency such as leukaemia.",
    student:
      "A film is examined when the full blood count (FBC) is abnormal or flagged, or when the clinical picture demands it. Key appearances: hypochromic microcytes and pencil cells (iron deficiency); target cells (thalassaemia, liver disease, hyposplenism); oval macrocytes and hypersegmented neutrophils (vitamin B12 or folate deficiency); spherocytes (hereditary spherocytosis, autoimmune haemolysis); schistocytes (microangiopathic haemolysis, mechanical valves); sickle cells; Howell-Jolly bodies (hyposplenism); bite cells and Heinz bodies (glucose-6-phosphate dehydrogenase deficiency); teardrop cells and a leucoerythroblastic picture (marrow infiltration or fibrosis); rouleaux (raised plasma proteins, as in myeloma); blasts (acute leukaemia); smear cells (chronic lymphocytic leukaemia); atypical lymphocytes (glandular fever). Blasts, or fragments with a low platelet count, need same-day haematology advice.",
    advanced:
      "Film findings are rarely specific in isolation: target cells and spherocytes each have several causes, and artefacts mimic disease. Platelet clumping in EDTA gives a falsely low automated platelet count; storage produces crenated cells. A dimorphic film (two red cell populations) may reflect treated iron deficiency, recent transfusion, combined deficiency or sideroblastic anaemia. The film must be read with the count, the reticulocytes and the clinical context.",
  },
  normal: {
    beginner: "Healthy red cells are round discs of the same size with a pale centre. White cells are few and mature, and platelets are small specks scattered between them.",
    student:
      "Normal red cells are normocytic and normochromic biconcave discs with central pallor about one third of the diameter. The spleen removes aged cells and nuclear remnants. Only mature neutrophils, lymphocytes, monocytes, eosinophils and basophils circulate; nucleated red cells and blasts stay in the marrow.",
    advanced: "Polychromasia on a routine stain corresponds to reticulocytes and so reflects marrow output.",
  },
  keyPoints: [
    "The count gives numbers; the film gives the reason.",
    "Fragments plus low platelets: think TTP, haemolytic uraemic syndrome or DIC and call haematology.",
    "Blasts on a film mean acute leukaemia until proven otherwise.",
    "Howell-Jolly bodies mean the spleen is absent or not working.",
    "A leucoerythroblastic film means the marrow is under stress or invaded.",
  ],
  mechanism: [
    {
      id: "disease",
      kind: "trigger",
      label: "A disease alters how blood cells are made, shaped or removed",
      why: {
        beginner: "Blood cells show the marks of what has happened to them, in the marrow or in the circulation.",
        student: "Appearances fall into four groups: abnormal production, damage in the circulation, failure of splenic filtering, and marrow failure or infiltration.",
      },
      claims: ["HAEM-FILM-010"],
    },
    {
      id: "production",
      kind: "process",
      label: "Haemoglobin or DNA synthesis is impaired",
      from: [{ id: "disease", verb: "can limit", type: "causes" }],
      why: {
        beginner: "Without iron, cells come out small and pale. Without vitamin B12 or folate, they come out large.",
        student: "Slow haemoglobin synthesis allows extra divisions (microcytes); slow DNA synthesis delays nuclear maturation while cytoplasm grows (megaloblastic macrocytes).",
      },
      claims: ["HAEM-FILM-010"],
    },
    {
      id: "size",
      kind: "lab",
      label: "Microcytes and pencil cells, or oval macrocytes and hypersegmented neutrophils",
      from: [{ id: "production", verb: "is seen as", type: "reveals" }],
      why: "Pencil cells favour iron deficiency; target cells and basophilic stippling favour thalassaemia. Round macrocytes without hypersegmentation suggest alcohol or liver disease.",
      claims: ["HAEM-FILM-010"],
    },
    {
      id: "damage",
      kind: "process",
      label: "Red cells are damaged or destroyed in the circulation",
      from: [{ id: "disease", verb: "can cause", type: "causes" }],
      predict: "A red cell is forced through a small vessel strung with fibrin strands. What will it look like afterwards?",
      why: {
        beginner: "Cells can be cut on strands of clot, nibbled by the spleen or burst by chemical stress.",
        student: "Fibrin strands and mechanical valves shear cells; antibody-coated or membrane-deficient cells lose surface to splenic macrophages; oxidant stress denatures haemoglobin.",
      },
      claims: ["HAEM-FILM-010"],
    },
    {
      id: "shapes",
      kind: "lab",
      label: "Schistocytes, spherocytes, bite cells, polychromasia",
      from: [{ id: "damage", verb: "leaves", type: "reveals" }],
      why: "Schistocytes: microangiopathic or mechanical haemolysis. Spherocytes: hereditary spherocytosis or autoimmune haemolysis, separated by the direct antiglobulin test. Bite cells and Heinz bodies: oxidative haemolysis. Polychromasia: the marrow's reticulocyte response.",
      claims: ["HAEM-FILM-010"],
    },
    {
      id: "spleen",
      kind: "lab",
      label: "Howell-Jolly bodies and target cells",
      from: [{ id: "disease", verb: "by removing splenic filtering leaves", type: "reveals" }],
      why: {
        beginner: "The spleen normally plucks leftover specks out of red cells. If the specks are still there, the spleen is missing or not working.",
        student: "Nuclear remnants persist after splenectomy and in functional hyposplenism (sickle cell disease, coeliac disease).",
      },
      claims: ["HAEM-FILM-010"],
    },
    {
      id: "marrow",
      kind: "lab",
      label: "Blasts, or a leucoerythroblastic film with teardrop cells",
      from: [{ id: "disease", verb: "by invading or scarring the marrow releases", type: "reveals" }],
      why: {
        beginner: "Immature cells that belong in the marrow spill into the blood when the marrow is crowded out.",
        student: "Blasts indicate acute leukaemia. Nucleated red cells with immature myeloid cells indicate marrow infiltration (metastases, myelofibrosis) or severe stress such as sepsis or major haemorrhage.",
      },
      claims: ["HAEM-FILM-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Fatigue, bruising or bleeding, recurrent infection",
      from: [
        { id: "damage", verb: "by causing anaemia leads to", type: "causes" },
        { id: "marrow", verb: "reflects marrow failure, felt as", type: "causes" },
      ],
      why: "The symptoms follow whichever cell line is short: red cells, platelets or neutrophils.",
      claims: ["HAEM-FILM-010"],
    },
    {
      id: "emergency",
      kind: "complication",
      label: "A missed emergency: acute leukaemia, TTP, DIC, severe malaria",
      from: [
        { id: "shapes", verb: "if not acted on allows", type: "risk" },
        { id: "marrow", verb: "if not acted on allows", type: "risk" },
      ],
      why: "These film findings change management within hours, which is why laboratories telephone them.",
      claims: ["HAEM-FILM-010"],
    },
  ],
  mindMap: [
    { label: "Red cell size and colour", items: ["Microcytes", "Pencil cells", "Oval macrocytes", "Target cells", "Dimorphic picture"] },
    { label: "Red cell shape", items: ["Schistocytes", "Spherocytes", "Sickle cells", "Teardrop cells", "Bite cells", "Rouleaux"] },
    { label: "Inclusions", items: ["Howell-Jolly bodies", "Heinz bodies", "Basophilic stippling", "Malaria parasites"] },
    { label: "White cells", items: ["Blasts", "Auer rods", "Smear cells", "Atypical lymphocytes", "Hypersegmented neutrophils", "Toxic granulation and left shift"] },
    { label: "Platelets", items: ["Platelet clumps", "Large platelets", "True thrombocytopenia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and breathlessness from anaemia", node: "symptoms", presents: ["fatigue", "anaemia-presentation"] },
      { text: "Easy bruising, nosebleeds or a petechial rash", node: "symptoms", presents: ["bruising", "purpuric-petechial-rash"] },
      { text: "Fever or repeated infections", node: "symptoms", presents: ["fever"] },
      { text: "No symptoms: an abnormal film on a routine count", node: "disease", presents: ["incidental-findings"] },
    ],
    signs: [
      { text: "Pallor; jaundice when cells are being destroyed", node: "damage", presents: ["pallor-of-the-skin-and-conjunctiva", "jaundice"] },
      { text: "Enlarged lymph nodes, liver or spleen", node: "marrow", presents: ["lymphadenopathy", "organomegaly"] },
      { text: "A splenectomy scar", node: "spleen" },
    ],
    labs: [
      { text: "Fragments with low platelets and normal clotting: TTP or haemolytic uraemic syndrome", node: "shapes" },
      { text: "Fragments with low platelets, prolonged clotting times and low fibrinogen: DIC", node: "shapes" },
      { text: "Blasts with anaemia and low platelets: acute leukaemia", node: "marrow" },
      { text: "Rouleaux with a raised erythrocyte sedimentation rate: check for a paraprotein", node: "disease" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count, reticulocyte count and blood film",
        shows: {
          beginner: "The numbers and the look of the cells together point to the group of causes.",
          student: "Request a film for unexplained cytopenias, suspected haemolysis, suspected leukaemia or malaria, and give the laboratory the clinical details.",
        },
        node: "disease",
        claims: ["HAEM-FILM-020"],
      },
      { test: "Repeat count in a citrate tube when platelet clumps are seen", shows: "Whether a low platelet count is an artefact of the EDTA sample.", node: "disease", claims: ["HAEM-FILM-020"] },
    ],
    confirmatory: [
      { test: "Ferritin, vitamin B12, folate; haemoglobin analysis", shows: "The cause of microcytes, macrocytes or target cells.", node: "size", claims: ["HAEM-FILM-020"] },
      { test: "Haemolysis screen and direct antiglobulin test; clotting screen with fibrinogen", shows: "Confirms haemolysis, separates immune from non-immune causes, and separates DIC from TTP.", node: "shapes", claims: ["HAEM-FILM-020"] },
      { test: "Thick and thin films or rapid antigen test after travel", shows: "Malaria parasites.", node: "damage", claims: ["HAEM-FILM-002", "HAEM-FILM-020"] },
    ],
    definitive: [
      { test: "Bone marrow aspirate and trephine with flow cytometry and genetic tests", shows: "The diagnosis when blasts, a leucoerythroblastic film or unexplained cytopenias are present.", node: "marrow", claims: ["HAEM-FILM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Blasts, or fragments with a low platelet count: discuss with the on-call haematologist the same day", claims: ["HAEM-FILM-001", "HAEM-FILM-020"] },
      { action: "Suspected TTP: urgent transfer for plasma exchange; avoid platelet transfusion unless there is life-threatening bleeding", claims: ["HAEM-FILM-020"] },
    ],
    firstLine: [
      { action: "Treat the cause the film points to: replace iron, vitamin B12 or folate; treat infection; stop a causative medicine", claims: ["HAEM-FILM-020"] },
    ],
    definitive: [
      { action: "Howell-Jolly bodies without a known reason: look for the cause of hyposplenism and offer vaccination and infection advice", claims: ["HAEM-FILM-020"] },
      { action: "Persistent unexplained abnormalities: refer to haematology for marrow examination", claims: ["HAEM-FILM-001", "HAEM-FILM-020"] },
    ],
    escalation: [
      { action: "A deteriorating patient with haemolysis, bleeding or sepsis and an abnormal film needs senior review and critical care discussion while the specific diagnosis is pursued", claims: ["HAEM-FILM-020"] },
    ],
  },
  reasoning: [
    { answer: "Normal blood shows uniform red discs, mature white cells and scattered platelets; the spleen clears debris and old cells." },
    { answer: "Disease changes production, damages cells in the circulation, removes splenic filtering or crowds the marrow." },
    { answer: "Each process leaves a recognisable appearance, with anaemia, bleeding or infection depending on which cell line fails." },
    { answer: "As an abnormal count, as tiredness, bruising or infection, or as an unexpected laboratory telephone call." },
    { answer: "For each appearance there is a short list: fragments (TTP, haemolytic uraemic syndrome, DIC, valve), spherocytes (hereditary or autoimmune), target cells (thalassaemia, liver, spleen)." },
    { answer: "Blasts, fragments with low platelets, malaria parasites, or a leucoerythroblastic film in an unwell patient." },
    { answer: "Use the film to choose the confirmatory test and to decide how fast to act." },
    { answer: "Normal clotting with fragments points to TTP and plasma exchange; abnormal clotting points to DIC and treating its cause." },
  ],
  twist: {
    change: "In the same woman the prothrombin time is prolonged, fibrinogen is low, and she delivered a baby six hours ago after a placental abruption.",
    consequence: "Fragments with consumed clotting factors point to disseminated intravascular coagulation, not TTP. The priority becomes treating the obstetric cause and supporting with blood products.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how schistocytes form in a microangiopathic haemolytic anaemia.",
      prompt: "What is in the small vessels?",
      keyPoints: ["Platelet or fibrin thrombi in small vessels", "Red cells forced past under shear", "Cells are cut into fragments", "Low platelets from consumption"],
      model: "Small vessels contain platelet-rich or fibrin thrombi. Red cells forced through the narrowed lumen at high shear are sliced into fragments, which are then removed, causing haemolysis. Platelets fall because they are consumed in the thrombi.",
      rule: "Fragments mean something in the small vessels is cutting cells.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old man with long-standing diarrhoea and weight loss has a film showing Howell-Jolly bodies and target cells. He has never had surgery.",
      prompt: "What do the film findings mean, and what condition links them to his symptoms?",
      keyPoints: ["Howell-Jolly bodies indicate hyposplenism", "No splenectomy, so functional", "Coeliac disease causes splenic atrophy", "Infection risk follows"],
      model: "The film shows hyposplenism. Without a splenectomy this is functional, and with malabsorptive symptoms coeliac disease is the likely cause. He needs coeliac testing and the same vaccination and infection advice as someone without a spleen.",
      answerLabel: "Functional hyposplenism from coeliac disease",
      rule: "Howell-Jolly bodies without a scar: ask why the spleen has failed.",
    },
    q3: {
      kind: "discrimination",
      stem: "A film shows numerous spherocytes and polychromasia in a 60-year-old woman with new jaundice and anaemia.",
      lead: "Which test best separates the two main causes?",
      options: [
        { text: "Direct antiglobulin test", why: "Correct. Positive in autoimmune haemolysis, negative in hereditary spherocytosis." },
        { text: "Serum ferritin", why: "Does not explain spherocytes.", errorType: "knowledge" },
        { text: "Vitamin B12 level", why: "B12 deficiency gives oval macrocytes.", errorType: "discrimination" },
        { text: "Haemoglobin electrophoresis", why: "For haemoglobinopathies, which do not give spherocytes.", errorType: "discrimination" },
        { text: "Bone marrow biopsy", why: "Not needed to separate these two causes.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Spherocytes arise when the cell loses membrane, by antibody-mediated removal or an inherited membrane defect.",
      rule: "Spherocytes: do a direct antiglobulin test.",
    },
    q4: {
      kind: "investigation",
      stem: "A well 55-year-old man has an automated platelet count far below the reference range on a routine test. He has no bruising or bleeding. The film comment reads: platelet clumps present.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Repeat the count in a citrate sample", why: "Correct. Clumping in EDTA gives a falsely low count." },
        { text: "Urgent platelet transfusion", why: "Treats an artefact.", errorType: "application" },
        { text: "Start prednisolone for immune thrombocytopenia", why: "The diagnosis has not been made; the count is unreliable.", errorType: "sequencing" },
        { text: "Bone marrow biopsy", why: "Premature before the true count is known.", errorType: "sequencing" },
        { text: "Stop all his medicines", why: "No evidence yet of true thrombocytopenia.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Always read the film comment before acting on an unexpected low platelet count.",
      rule: "Low platelets and no bleeding: check for clumps.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 70-year-old woman with back pain and weight loss has anaemia. The film shows nucleated red cells, myelocytes and teardrop cells.",
      lead: "What does this picture most strongly suggest?",
      options: [
        { text: "Bone marrow infiltration", why: "Correct. A leucoerythroblastic film with teardrop cells." },
        { text: "Iron deficiency", why: "Gives microcytes and pencil cells.", errorType: "discrimination" },
        { text: "Hyposplenism", why: "Gives Howell-Jolly bodies and target cells.", errorType: "discrimination" },
        { text: "Glandular fever", why: "Gives atypical lymphocytes.", errorType: "knowledge" },
        { text: "Vitamin B12 deficiency", why: "Gives oval macrocytes and hypersegmented neutrophils.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Immature red and white cells in the blood mean the marrow barrier has been breached, by metastatic cancer, myelofibrosis or severe stress.",
      rule: "Leucoerythroblastic film: look at the marrow.",
    },
  },
  levels: {
    "A disease alters how blood cells are made, shaped or removed": { beginner: "Disease leaves marks on blood cells" },
    "Haemoglobin or DNA synthesis is impaired": { beginner: "Cells are built without a key ingredient" },
    "Microcytes and pencil cells, or oval macrocytes and hypersegmented neutrophils": { beginner: "Cells that are too small or too large" },
    "Red cells are damaged or destroyed in the circulation": { beginner: "Cells are damaged while circulating" },
    "Schistocytes, spherocytes, bite cells, polychromasia": { beginner: "Broken, round or bitten cells" },
    "Howell-Jolly bodies and target cells": { beginner: "Specks left in cells: the spleen is not working" },
    "Blasts, or a leucoerythroblastic film with teardrop cells": { beginner: "Immature marrow cells in the blood" },
    "Fatigue, bruising or bleeding, recurrent infection": { beginner: "Tired, bruising, infections" },
    "A missed emergency: acute leukaemia, TTP, DIC, severe malaria": { beginner: "An emergency that must not be missed" },
  },
  enquiry: {
    opening: "Analysers now count and size millions of cells in seconds, yet laboratories still spread blood on glass and look.",
    questions: [
      {
        question: "Why has the microscope not been replaced by the automated count?",
        status: "established",
        answer: {
          beginner: "The machine measures size and number well, but it cannot reliably recognise shapes such as fragments or tell an immature leukaemia cell from a normal one.",
          student: "Analysers flag abnormalities from size and light scatter, but shape changes, inclusions, parasites and blast morphology need a trained eye. A film also exposes artefacts such as platelet clumping.",
          advanced: "Digital image analysis now pre-classifies cells for a scientist to confirm, and is in routine use in many laboratories. How well it detects uncommon findings such as low numbers of fragments is still being evaluated.",
        },
        discriminate: "Comparing automated flags with expert film review in the same samples shows which abnormalities the analyser misses.",
        limits: "Film reporting depends on the observer and on the clinical details supplied with the request.",
        claims: ["HAEM-FILM-010"],
      },
    ],
  },
  sources: [S.cksMalaria, S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-FILM-010", text: "Normal red cell morphology and splenic function; mechanisms of microcytosis, megaloblastic change, schistocyte and spherocyte formation, oxidative haemolysis, hyposplenic changes and leucoerythroblastic films; the standard associations of each film appearance; artefacts including EDTA platelet clumping; the patterns that separate TTP from DIC. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-FILM-001", text: "NICE NG12 (updated April 2026): in adults with pallor, persistent fatigue, unexplained fever, unexplained persistent or recurrent infection, generalised lymphadenopathy, unexplained bruising, bleeding or petechiae, or hepatosplenomegaly, consider a very urgent (within 48 hours) full blood count. Refer children and young people for immediate specialist assessment if they have unexplained petechiae or hepatosplenomegaly, and offer a very urgent full blood count for pallor, persistent fatigue, unexplained fever, persistent infection, generalised lymphadenopathy, persistent or unexplained bone pain, or unexplained bruising or bleeding.", source: "nice-ng12", locator: "Recommendations 1.10.1 to 1.10.3", review: "unreviewed" },
    { id: "HAEM-FILM-002", text: "Malaria is Plasmodium infection of red cells spread by female Anopheles mosquitoes: falciparum causes most deaths; vivax and ovale have dormant liver stages causing relapse months or years later; malariae can persist; knowlesi can be severe. Suspect malaria in anyone unwell or febrile who has visited an endemic area, whatever their chemoprophylaxis; it is often misdiagnosed as a viral illness, influenza, gastroenteritis or hepatitis, and absence of fever does not exclude it. Severe features: impaired consciousness, seizures, prostration, renal impairment, acidosis, hypoglycaemia, respiratory distress, severe anaemia, bleeding, shock and haemoglobinuria. Admit immediately for suspected severe or complicated malaria, suspected falciparum, pregnancy, children and people over 65; discuss all others urgently with infectious diseases. All cases are notifiable.", source: "nice-cks-malaria", locator: "CKS Malaria: Summary", review: "unreviewed" },
    { id: "HAEM-FILM-020", text: "When to request a film, repeat platelet count in citrate for clumping, confirmatory tests by appearance, marrow examination for blasts or unexplained cytopenias, same-day haematology discussion for blasts or fragments with thrombocytopenia, urgent plasma exchange and avoidance of platelet transfusion in suspected TTP, and vaccination advice for hyposplenism. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
