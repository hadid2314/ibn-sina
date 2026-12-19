import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Platelet disorders: thrombocytopenia (centred on immune thrombocytopenia) and thrombocytosis.
 * Teaching draft, not clinically reviewed.
 * Fast pass 2026-12-17: written from general UK teaching; investigation and management not yet checked against guidance.
 */
export const plateletDisorders: TopicPage = {
  slug: "platelet-disorders",
  vignette: {
    text:
      "A 29-year-old woman noticed a crop of pinpoint red-purple spots on her shins yesterday. They do not fade when a glass is pressed on them. She has had two nosebleeds this week, her gums bleed when she brushes her teeth, and her period has been much heavier than usual. She feels well, has no fever, takes no medicines, and there are no enlarged lymph nodes and no palpable spleen. Her full blood count shows a very low platelet count with normal haemoglobin and white cells.",
    question: "Why does she bleed into the skin and from mucous membranes instead of into joints, and what does the normal remainder of the blood count tell you?",
    reveal:
      "Isolated thrombocytopenia in a well adult, most likely immune thrombocytopenia: antibodies coat her platelets and the spleen removes them. Platelets form the first plug in small vessels, so a shortage shows as petechiae and mucosal bleeding. Normal red and white cells and a normal blood film make marrow failure and leukaemia unlikely. She needs same-day haematology advice; if treatment is needed, corticosteroids are first line.",
  },
  summary: {
    beginner:
      "Platelets are tiny cell fragments that plug holes in small blood vessels. With too few (thrombocytopenia), people get pinpoint spots in the skin, bruises, nosebleeds and heavy periods. Platelets run low because the bone marrow makes too few, because they are destroyed or used up too fast, or because they collect in a large spleen. Too many platelets (thrombocytosis) is usually a reaction to something else, such as infection or low iron, but occasionally comes from a bone marrow disorder that raises the risk of clots.",
    student:
      "Normal platelet count is about 150 to 400 x 10^9/L. Thrombocytopenia arises from reduced production (marrow failure or infiltration, leukaemia, chemotherapy, alcohol, vitamin B12 or folate deficiency), increased destruction or consumption (immune thrombocytopenia (ITP), medicines including heparin, disseminated intravascular coagulation (DIC), thrombotic thrombocytopenic purpura (TTP), haemolytic uraemic syndrome), sequestration in an enlarged spleen, or dilution; always exclude clumping artefact on a blood film. It presents with petechiae, purpura, bruising and mucosal bleeding. ITP is a diagnosis of exclusion: isolated thrombocytopenia with a normal film. In children it usually follows a viral infection and resolves; in adults it is more often chronic. Treat ITP for bleeding or a very low count: corticosteroids first, intravenous immunoglobulin (IVIg) for a rapid rise, then thrombopoietin receptor agonists, rituximab or splenectomy. Thrombocytosis is usually reactive (infection, inflammation, iron deficiency, bleeding, surgery, malignancy, hyposplenism); primary causes are myeloproliferative neoplasms such as essential thrombocythaemia, with JAK2, CALR or MPL mutations and a risk of thrombosis.",
    advanced:
      "The platelet count is a poor guide to bleeding taken alone: function, age of the platelets, vessel integrity and coagulation all matter, and young platelets in ITP work better than the same number in marrow failure. Some thrombocytopenias are thrombotic, not haemorrhagic (TTP, heparin-induced thrombocytopenia, antiphospholipid syndrome, DIC), and platelet transfusion can make these worse. At extremely high counts in essential thrombocythaemia, platelets adsorb large von Willebrand factor multimers and cause bleeding.",
  },
  normal: {
    beginner: "Platelets are made in the bone marrow, circulate for about a week, and stick to damaged vessel walls to form a plug that the clotting system then strengthens.",
    student:
      "Megakaryocytes shed platelets under the control of thrombopoietin, made mainly by the liver. Platelets circulate for about 7 to 10 days; around a third are pooled in the spleen. At a breach, platelets adhere to exposed collagen through von Willebrand factor, activate, release granules and aggregate through fibrinogen bridges (primary haemostasis); the coagulation cascade then lays down fibrin (secondary haemostasis).",
    advanced: "Thrombopoietin is cleared by binding to platelets and megakaryocytes, so its free level rises when platelet mass falls; inflammation raises its production through interleukin-6, which underlies reactive thrombocytosis.",
  },
  keyPoints: [
    "Low platelets: think production, destruction or consumption, and pooling in the spleen.",
    "Platelet-type bleeding is petechiae, purpura and mucosal bleeding with normal clotting times.",
    "Always look at the blood film: clumps mean artefact, fragments mean TTP or DIC, blasts mean leukaemia.",
    "ITP is isolated thrombocytopenia in a well person; treat the bleeding risk, not the number alone.",
    "Thrombocytosis is usually reactive; persistent unexplained thrombocytosis needs testing for a myeloproliferative neoplasm.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Reduced production, increased destruction or splenic pooling",
      why: {
        beginner: "The marrow makes too few platelets, the body destroys or uses them too quickly, or a big spleen holds them back.",
        student: "Production: marrow failure, infiltration, cytotoxics, alcohol, B12 or folate deficiency. Destruction: autoantibodies against platelet glycoproteins in ITP, medicines, HIV and hepatitis C. Consumption: DIC, TTP, haemolytic uraemic syndrome. Sequestration: hypersplenism in portal hypertension.",
      },
      claims: ["HAEM-PLT-010"],
    },
    {
      id: "low",
      kind: "process",
      label: "Low platelet count (thrombocytopenia)",
      from: [{ id: "cause", verb: "lowers the circulating count, giving", type: "causes" }],
      why: {
        beginner: "Fewer platelets are in the bloodstream than are needed.",
        student: "In ITP, antibody-coated platelets are removed by splenic macrophages and megakaryocyte output is also impaired, so the count falls despite a normal or active marrow.",
      },
      claims: ["HAEM-PLT-010"],
    },
    {
      id: "plug",
      kind: "process",
      label: "Platelet plug fails in small vessels",
      from: [{ id: "low", verb: "means that", type: "causes" }],
      predict: "Platelets seal tiny breaks in capillaries all day. If they are missing, where will blood show first: in large joints or in the skin and mucous membranes?",
      why: {
        beginner: "Everyday tiny breaks in the smallest vessels are no longer sealed, so blood leaks out.",
        student: "Primary haemostasis fails: bleeding is immediate, from small vessels in skin and mucosa. The coagulation cascade is intact, so deep joint and muscle bleeds are not typical.",
      },
      claims: ["HAEM-PLT-010"],
    },
    {
      id: "petechiae",
      kind: "sign",
      label: "Petechiae, purpura and easy bruising",
      from: [{ id: "plug", verb: "in the skin shows as", type: "causes" }],
      why: {
        beginner: "Pinpoint red-purple spots that do not fade under a glass, mostly on the lower legs where pressure in the vessels is highest, and bruises after little or no injury.",
        student: "Non-blanching petechiae in dependent and pressure areas, purpura and ecchymoses. Not palpable, unlike vasculitic purpura.",
      },
      claims: ["HAEM-PLT-010"],
    },
    {
      id: "mucosal",
      kind: "symptom",
      label: "Nosebleeds, bleeding gums, heavy periods",
      from: [{ id: "plug", verb: "in mucous membranes causes", type: "causes" }],
      why: {
        beginner: "Thin, moist linings bleed easily when the first plug cannot form.",
        student: "Epistaxis, gum bleeding, menorrhagia and blood blisters in the mouth (wet purpura), which signal a higher risk of serious bleeding than skin signs alone.",
      },
      claims: ["HAEM-PLT-010"],
    },
    {
      id: "film",
      kind: "lab",
      label: "Low platelets on FBC, confirmed on blood film; normal clotting times",
      from: [{ id: "low", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The blood count shows the low number, and looking at the blood under a microscope checks that it is real and looks for clues to the cause.",
        student: "The film excludes clumping (pseudothrombocytopenia) and shows large platelets in ITP, red cell fragments in TTP and DIC, or blasts in leukaemia. Prothrombin time and activated partial thromboplastin time are normal in isolated thrombocytopenia and prolonged in DIC.",
      },
      claims: ["HAEM-PLT-010", "HAEM-PLT-020"],
    },
    {
      id: "bleed",
      kind: "complication",
      label: "Intracranial or gastrointestinal haemorrhage",
      from: [{ id: "plug", verb: "at very low counts risks", type: "risk" }],
      why: {
        beginner: "When the count is extremely low, bleeding can happen in the brain or gut. This is uncommon but dangerous.",
        student: "Serious spontaneous bleeding is unusual unless the count is very low; risk rises with age, mucosal bleeding, antithrombotic medicines, trauma and coexisting coagulopathy.",
      },
      claims: ["HAEM-PLT-010"],
    },
    {
      id: "high",
      kind: "trigger",
      label: "Thrombocytosis: reactive or myeloproliferative",
      why: {
        beginner: "The count can also be too high. Most often the marrow is reacting to infection, inflammation, low iron or blood loss. Sometimes the marrow itself is overproducing.",
        student: "Reactive: infection, inflammation, iron deficiency, haemorrhage, surgery, malignancy and hyposplenism. Primary: essential thrombocythaemia and other myeloproliferative neoplasms driven by JAK2, CALR or MPL mutations.",
      },
      claims: ["HAEM-PLT-010"],
    },
    {
      id: "clot",
      kind: "complication",
      label: "Thrombosis in essential thrombocythaemia",
      from: [{ id: "high", verb: "when clonal carries a risk of", type: "risk" }],
      why: {
        beginner: "Platelets made by a faulty marrow are too many and too sticky, so clots can form in arteries and veins. A high count from a reaction rarely does this.",
        student: "Arterial and venous thrombosis, including stroke and unusual-site venous thrombosis; erythromelalgia from microvascular occlusion; paradoxical bleeding at extreme counts. Reactive thrombocytosis rarely causes thrombosis.",
      },
      claims: ["HAEM-PLT-010"],
    },
  ],
  mindMap: [
    { label: "Reduced production", items: ["Marrow failure or infiltration", "Leukaemia", "Chemotherapy", "Alcohol", "B12 or folate deficiency", "Viral infection"] },
    { label: "Destruction or consumption", items: ["Immune thrombocytopenia", "Medicines including heparin", "DIC", "TTP", "Haemolytic uraemic syndrome", "HIV, hepatitis C", "Pregnancy: gestational, pre-eclampsia, HELLP"] },
    { label: "Pooling and artefact", items: ["Hypersplenism", "Massive transfusion (dilution)", "Platelet clumping in the tube"] },
    { label: "Thrombocytosis", items: ["Infection or inflammation", "Iron deficiency", "Bleeding or surgery", "Malignancy", "Hyposplenism", "Essential thrombocythaemia"] },
    { label: "ITP treatment", items: ["Observation", "Corticosteroids", "IVIg", "Thrombopoietin receptor agonists", "Rituximab", "Splenectomy", "Tranexamic acid for mucosal bleeding"] },
    { label: "Do not miss", items: ["Acute leukaemia", "TTP", "DIC and sepsis", "Heparin-induced thrombocytopenia", "Meningococcal disease"] },
  ],
  presentation: {
    symptoms: [
      { text: "Easy bruising", node: "petechiae", presents: ["bruising"] },
      { text: "Nosebleeds and bleeding gums", node: "mucosal", presents: ["epistaxis-presentation"] },
      { text: "Heavy menstrual bleeding", node: "mucosal", presents: ["abnormal-vaginal-bleeding"] },
      { text: "Often none: a low or high count found on a routine blood test", node: "film", presents: ["incidental-findings"] },
      { text: "Headache, confusion or black stools in a person with a very low count", node: "bleed", presents: ["melaena"] },
      { text: "Burning red fingers or toes, or a history of thrombosis, with a high count", node: "clot" },
    ],
    signs: [
      { text: "Non-blanching petechiae and purpura, mainly on the lower legs", node: "petechiae", presents: ["purpuric-petechial-rash"], claims: ["HAEM-PLT-010"] },
      { text: "Blood blisters in the mouth", node: "mucosal" },
      { text: "Splenomegaly, lymphadenopathy, pallor or fever point away from ITP towards marrow disease, liver disease or infection", node: "cause", presents: ["organomegaly", "lymphadenopathy"] },
      { text: "Fever, confusion and jaundice with thrombocytopenia: consider TTP", node: "cause" },
    ],
    labs: [
      { text: "Isolated low platelets with normal haemoglobin, white cells and film in ITP", node: "film", claims: ["HAEM-PLT-010"] },
      { text: "Red cell fragments, raised lactate dehydrogenase and normal clotting in TTP; prolonged clotting times, low fibrinogen and raised D-dimer in DIC", node: "film" },
      { text: "Raised platelets with low ferritin or raised C-reactive protein (CRP) in reactive thrombocytosis", node: "high" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count (FBC) and blood film; repeat the count to confirm",
        shows: {
          beginner: "Confirms that the platelet count is truly low or high and whether the other blood cells are affected.",
          student: "Clumps indicate artefact (repeat in a citrate tube). Isolated thrombocytopenia with a normal film suggests ITP; pancytopenia or blasts suggest marrow disease; fragments suggest TTP, haemolytic uraemic syndrome or DIC.",
        },
        node: "film",
        claims: ["HAEM-PLT-001", "HAEM-PLT-020"],
      },
      { test: "Clotting screen with fibrinogen, renal and liver function, lactate dehydrogenase, medicine and alcohol history", shows: "DIC, liver disease with hypersplenism, haemolysis and drug causes.", node: "cause", claims: ["HAEM-PLT-001", "HAEM-PLT-020"] },
    ],
    confirmatory: [
      { test: "HIV and hepatitis C serology; B12 and folate; pregnancy test where relevant; autoimmune screen and Helicobacter pylori testing as directed by haematology", shows: "Secondary causes of immune and non-immune thrombocytopenia.", node: "cause", claims: ["HAEM-PLT-020"] },
      { test: "For thrombocytosis: ferritin, CRP and a search for infection, inflammation, bleeding or malignancy", shows: "A reactive cause, which accounts for most raised counts.", node: "high", claims: ["HAEM-PLT-020"] },
    ],
    definitive: [
      { test: "Bone marrow examination when the film or count is atypical, other cell lines are abnormal or treatment fails", shows: "Plentiful megakaryocytes in ITP; aplasia, infiltration or dysplasia in production failure.", node: "cause", claims: ["HAEM-PLT-020"] },
      { test: "JAK2, CALR and MPL mutation testing for persistent unexplained thrombocytosis; ADAMTS13 activity for suspected TTP", shows: "A myeloproliferative neoplasm, or the enzyme deficiency that confirms TTP.", node: "clot", claims: ["HAEM-PLT-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Major bleeding with thrombocytopenia: resuscitate, give platelet transfusion and tranexamic acid, correct coagulopathy and involve haematology urgently; in ITP add IVIg and corticosteroids", claims: ["HAEM-PLT-020"] },
      { action: "Suspected TTP (thrombocytopenia with red cell fragments, with or without fever, confusion or renal impairment): emergency haematology referral for plasma exchange; avoid platelet transfusion unless bleeding is life-threatening", claims: ["HAEM-PLT-020"] },
    ],
    firstLine: [
      { action: "Treat or remove the cause: stop the offending medicine, treat infection, replace B12 or folate, reduce alcohol; stop heparin and use a non-heparin anticoagulant if heparin-induced thrombocytopenia is suspected", claims: ["HAEM-PLT-020"] },
      { action: "ITP in an adult with bleeding or a very low count: oral corticosteroids; a child with skin signs only is usually observed, with advice to avoid contact sports, intramuscular injections and non-steroidal anti-inflammatory drugs", claims: ["HAEM-PLT-020"] },
    ],
    definitive: [
      { action: "Persistent or relapsing ITP: thrombopoietin receptor agonists (eltrombopag, romiplostim), rituximab or splenectomy, with vaccination and infection advice after splenectomy", claims: ["HAEM-PLT-020"] },
      { action: "Essential thrombocythaemia: low-dose aspirin and control of cardiovascular risk; cytoreduction, usually with hydroxycarbamide, for those at high risk of thrombosis", claims: ["HAEM-PLT-020"] },
    ],
    escalation: [
      { action: "New unexplained thrombocytopenia with bleeding, a very low count, other abnormal cell lines or an abnormal film: same-day haematology discussion; before surgery or procedures, agree a target count and plan with haematology", claims: ["HAEM-PLT-020"] },
    ],
  },
  reasoning: [
    { answer: "Platelets are made by marrow megakaryocytes under thrombopoietin, circulate for about a week, and form the first plug at a vessel breach." },
    { answer: "The count falls from reduced production, immune destruction or consumption, or splenic pooling; it rises as a reaction or from a clonal marrow disorder." },
    { answer: "Too few platelets means small-vessel bleeding in skin and mucosa and, at very low counts, major haemorrhage; clonal thrombocytosis causes thrombosis." },
    { answer: "Petechiae, purpura, bruising, nosebleeds, gum bleeding and heavy periods, or an incidental abnormal count in a well person." },
    { answer: "ITP, drug-induced thrombocytopenia, leukaemia and marrow failure, DIC, TTP, liver disease with hypersplenism, and artefact from clumping." },
    { answer: "Bleeding in the mouth or elsewhere internally, neurological symptoms, fever or sepsis, fragments or blasts on the film, and pancytopenia." },
    { answer: "Confirm the count on a film, find the mechanism, and treat the cause and the bleeding risk; in ITP suppress immune destruction, in TTP exchange plasma." },
    { answer: "A thrombotic cause (TTP, heparin-induced) reverses the usual instinct to transfuse; other abnormal cell lines move the diagnosis from ITP to marrow disease." },
  ],
  twist: {
    change: "The same low platelet count is found in a 41-year-old woman who has fever, confusion and dark urine. Her haemoglobin is low, the film shows red cell fragments, lactate dehydrogenase is high, and the clotting screen is normal.",
    consequence: "This is thrombotic thrombocytopenic purpura until proven otherwise: platelets are being consumed in small-vessel clots. She needs emergency plasma exchange, and platelet transfusion would add fuel to the thrombosis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why thrombocytopenia causes petechiae and mucosal bleeding while haemophilia causes joint and muscle bleeds.",
      prompt: "Which stage of haemostasis fails in each?",
      keyPoints: ["Platelets form the primary plug in small vessels", "Without them, capillary-level leaks are not sealed", "Coagulation cascade is intact in thrombocytopenia", "Clotting factor deficiency gives delayed, deep bleeding"],
      model: "Platelets adhere and aggregate to seal small breaches (primary haemostasis). When they are scarce, capillaries and small vessels in skin and mucosa leak at once, giving petechiae, purpura and mucosal bleeding. The coagulation cascade is intact, so the fibrin clot can still form in larger injuries. In haemophilia the plug forms but is not stabilised by fibrin, so bleeding is delayed and deep, into joints and muscles.",
      rule: "Platelets: skin and mucosa. Clotting factors: joints and muscles.",
    },
    q2: {
      kind: "recognition",
      stem: "A 5-year-old boy who had a cold two weeks ago has widespread petechiae and bruises. He is afebrile, playing happily, with no pallor, lymphadenopathy or organomegaly. FBC: very low platelets; haemoglobin, white cells and blood film are normal.",
      prompt: "What is the most likely diagnosis and the usual approach?",
      keyPoints: ["Well child after a viral illness", "Isolated thrombocytopenia with a normal film", "Immune thrombocytopenia", "Usually observation and safety advice; most resolve"],
      model: "Immune thrombocytopenia. In a well child with skin signs only and an otherwise normal count and film, the usual approach is observation with advice on avoiding injury and on when to return, because most cases resolve within weeks to months. Any abnormality of the other cell lines or of the examination would prompt investigation for leukaemia.",
      answerLabel: "Immune thrombocytopenia",
      rule: "Well child, isolated low platelets, normal film: ITP.",
    },
    q3: {
      kind: "investigation",
      stem: "A 55-year-old man having a routine health check has a low platelet count reported by the analyser. He has no bleeding or bruising and is on no medicines. The rest of the FBC is normal.",
      lead: "Which is the most appropriate first step?",
      options: [
        { text: "Blood film and repeat count", why: "Correct. Platelet clumping in the sample tube gives a falsely low count and is excluded on a film." },
        { text: "Bone marrow biopsy", why: "Invasive and not the first step for an isolated, unconfirmed finding.", errorType: "sequencing" },
        { text: "Platelet transfusion", why: "He is not bleeding and the count has not been confirmed.", errorType: "application" },
        { text: "Start oral prednisolone", why: "Treats ITP, which has not been diagnosed and would not need treatment without bleeding.", errorType: "sequencing" },
        { text: "CT of the abdomen", why: "Not indicated before the count is confirmed and the examination guides it.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Confirm that thrombocytopenia is real, and look at the other cells, before any further tests or treatment.",
      rule: "Unexpected low platelets: film first.",
    },
    q4: {
      kind: "management",
      stem: "A 34-year-old woman with newly diagnosed ITP has bleeding gums, oral blood blisters and a very low platelet count. She is haemodynamically stable with no major bleeding.",
      lead: "Which is the most appropriate first-line treatment?",
      options: [
        { text: "Oral corticosteroid", why: "Correct. Corticosteroids reduce antibody-mediated platelet destruction and are the usual first treatment." },
        { text: "Platelet transfusion", why: "Transfused platelets are destroyed quickly in ITP; reserved for life-threatening bleeding.", errorType: "mechanism" },
        { text: "Splenectomy", why: "A later option for persistent disease, not initial treatment.", errorType: "sequencing" },
        { text: "Low-dose aspirin", why: "Impairs platelet function and worsens bleeding.", errorType: "knowledge" },
        { text: "Vitamin K", why: "Corrects deficiency of clotting factors, not a shortage of platelets.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Mucosal bleeding with a very low count is an indication to treat; IVIg is added when a rapid rise is needed.",
      rule: "ITP needing treatment: steroids first.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 62-year-old woman has a persistently raised platelet count on three tests over four months. Ferritin and CRP are normal, she has had no infection, surgery or bleeding, and her spleen tip is palpable. She had a transient ischaemic attack last year.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Essential thrombocythaemia", why: "Correct. Persistent thrombocytosis with no reactive cause, splenomegaly and arterial thrombosis suggests a myeloproliferative neoplasm; test for JAK2, CALR and MPL." },
        { text: "Iron deficiency", why: "Ferritin is normal.", errorType: "reading" },
        { text: "Reactive thrombocytosis from inflammation", why: "CRP is normal and there is no inflammatory illness.", errorType: "discrimination" },
        { text: "Immune thrombocytopenia", why: "Lowers the platelet count.", errorType: "knowledge" },
        { text: "Hyposplenism", why: "The spleen is enlarged, not absent or non-functioning.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Exclude reactive causes first; a sustained unexplained rise, especially with thrombosis or splenomegaly, needs mutation testing and haematology referral.",
      rule: "High platelets with nothing to react to: think marrow.",
    },
  },
  levels: {
    "Reduced production, increased destruction or splenic pooling": { beginner: "Too few made, too many destroyed, or held in the spleen" },
    "Low platelet count (thrombocytopenia)": { beginner: "Too few platelets in the blood" },
    "Platelet plug fails in small vessels": { beginner: "Tiny leaks in small vessels are not plugged" },
    "Petechiae, purpura and easy bruising": { beginner: "Pinpoint spots and easy bruises" },
    "Nosebleeds, bleeding gums, heavy periods": { beginner: "Nosebleeds, bleeding gums, heavy periods" },
    "Low platelets on FBC, confirmed on blood film; normal clotting times": { beginner: "Blood count and microscope confirm low platelets" },
    "Intracranial or gastrointestinal haemorrhage": { beginner: "Dangerous bleeding in the brain or gut" },
    "Thrombocytosis: reactive or myeloproliferative": { beginner: "Too many platelets: a reaction or a marrow disorder" },
    "Thrombosis in essential thrombocythaemia": { beginner: "Clots when the marrow overproduces platelets" },
  },
  enquiry: {
    opening: "Two people with the same very low platelet count can differ completely: one has no bleeding and the other has a mouth full of blood blisters.",
    questions: [
      {
        question: "Why does the platelet count predict bleeding so poorly in immune thrombocytopenia?",
        status: "emerging",
        answer: {
          beginner: "The number is only part of the story. In this condition the marrow keeps sending out fresh, large platelets that work well, so a small number can do a lot. Age, other illnesses, medicines and how fragile the vessels are also matter.",
          student: "Platelets in ITP are young, large and haemostatically active, so bleeding is less than in marrow failure at the same count. Bleeding risk also depends on age, mucosal bleeding, previous bleeding, antithrombotic medicines, comorbidity and trauma, which is why treatment decisions are based on bleeding and risk and not on a count alone.",
          advanced: "Some patients have antibodies that impair platelet function as well as survival, and endothelial and coagulation factors differ between individuals. Measures such as the immature platelet fraction and tests of platelet function have been studied as predictors, but none has replaced clinical bleeding assessment in routine practice.",
        },
        discriminate: "Following patients with matched counts and comparing bleeding in those with high and low proportions of immature platelets would test whether platelet age explains the difference.",
        limits: "Serious bleeding is rare, so studies need large numbers, and platelet function is difficult to measure when few platelets are present.",
        claims: ["HAEM-PLT-010"],
      },
    ],
  },
  sources: [S.cksBruising, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-PLT-010", text: "Platelet production under thrombopoietin, lifespan and splenic pooling; primary and secondary haemostasis; normal platelet count of about 150 to 400 x 10^9/L; classification of thrombocytopenia by production, destruction or consumption, sequestration, dilution and artefact; immune mechanism and clinical course of ITP in children and adults; pattern of platelet-type bleeding compared with coagulation factor deficiency; film and laboratory features of ITP, TTP and DIC; thrombotic thrombocytopenias; causes of reactive thrombocytosis; essential thrombocythaemia with JAK2, CALR and MPL mutations, thrombosis and bleeding at extreme counts; determinants of bleeding risk in ITP. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-PLT-001", text: "Causes of easy bruising: trauma (accidental or non-accidental), vascular fragility, platelet disorders (ITP, aplastic anaemia, haematological malignancy), coagulation disorders (haemophilia, von Willebrand disease, vitamin K deficiency) and drugs (corticosteroids, antiplatelets, anticoagulants, NSAIDs); a bleeding disorder does not exclude non-accidental injury. Ask about trauma, mucocutaneous or prolonged bleeding, medicines, alcohol and family history; judge the pattern against age, mobility and explanation. Adults: FBC and film, coagulation screen, liver, renal and thyroid function; children: FBC, film and coagulation screen. Normal results do not exclude mild disorders. Emergency department for significant or progressive bleeding; immediate referral to social care or police for suspected abuse; immediate assessment for leukaemia in children with unexplained petechiae, hepatosplenomegaly or a suggestive FBC, and in adults with a suggestive FBC; periorbital bruising with an abdominal mass or organomegaly in a child: assessment within 48 hours for neuroblastoma. Refer to haematology for thrombocytopenia, an abnormal coagulation screen, or a suspected disorder despite normal results.", source: "nice-cks-bruising", locator: "Summary", review: "unreviewed" },
    { id: "HAEM-PLT-020", text: "FBC with blood film and repeat count; clotting screen, biochemistry, virology and haematinics; investigation of thrombocytosis for reactive causes then mutation testing; bone marrow examination for atypical cases; ADAMTS13 for suspected TTP; management of major bleeding; emergency plasma exchange and avoidance of platelet transfusion in TTP; removal of causative medicines and management of heparin-induced thrombocytopenia; observation of children with ITP and skin signs only; corticosteroids first line and IVIg for adults needing treatment; thrombopoietin receptor agonists, rituximab and splenectomy for persistent ITP; aspirin and hydroxycarbamide in essential thrombocythaemia; haematology referral criteria. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
