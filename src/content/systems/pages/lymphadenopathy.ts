import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Lymphadenopathy as a presentation: why nodes enlarge, how to tell reactive from malignant, and when to refer. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const lymphadenopathy: TopicPage = {
  slug: "lymphadenopathy",
  vignette: {
    text:
      "A 24-year-old man has noticed a lump in the side of his neck for two months. It does not hurt and has slowly grown. He has been drenching his sheets with sweat at night, has lost weight without trying and has itchy skin. On examination there are several firm, rubbery, non-tender nodes in the left neck and one above the left collarbone. His throat looks normal.",
    question: "What is the most likely cause of these nodes, and what is the next step?",
    reveal:
      "Painless, rubbery, enlarging nodes that persist for weeks, with drenching night sweats, weight loss and itch, suggest lymphoma, most likely Hodgkin lymphoma at his age. He needs urgent suspected cancer referral, a full blood count, a chest X-ray and a lymph node biopsy (excision or core rather than fine-needle aspiration) to make the diagnosis.",
  },
  summary: {
    beginner:
      "Lymph nodes are small glands that filter fluid from the tissues and help fight infection. They swell for a short time when they are fighting an infection nearby, which is common and harmless. Nodes that are painless, hard or rubbery, keep growing or come with sweats and weight loss need checking for cancer.",
    student:
      "Lymphadenopathy is an enlarged lymph node, localised (one region) or generalised (two or more non-contiguous regions). Causes: reactive to local infection (tonsillitis, dental abscess, skin infection), systemic infection (Epstein-Barr virus (EBV), cytomegalovirus, HIV, tuberculosis (TB), toxoplasmosis), inflammatory disease (sarcoidosis, systemic lupus erythematosus, rheumatoid arthritis), drugs (phenytoin), lymphoma and leukaemia, and metastatic cancer. Features favouring malignancy: age over about 40, painless, hard or rubbery, fixed or matted, larger than about 2 cm, persistent or growing over weeks, supraclavicular site, and B symptoms (fever, drenching night sweats, weight loss). Tests: full blood count and film, EBV and HIV testing, chest X-ray, and tissue diagnosis by node biopsy.",
    advanced:
      "Distribution narrows the source: a left supraclavicular node (Virchow node) suggests abdominal cancer via the thoracic duct; a right supraclavicular node suggests lung or oesophagus; epitrochlear nodes are rarely reactive. Fine-needle aspiration can confirm metastatic carcinoma but cannot reliably diagnose or subtype lymphoma, which needs architecture; hence excision or core biopsy. Steroids given before biopsy can shrink lymphoma and obscure the diagnosis.",
  },
  normal: {
    beginner: "Lymph fluid drains from every part of the body through nodes on its way back to the blood. Small soft nodes can be felt in the neck and groin of healthy people.",
    student:
      "Nodes are organised into cortex (B-cell follicles), paracortex (T cells) and medulla. Antigen arrives in afferent lymph; lymphocytes proliferate in response, enlarging the node. Each region drains a defined area, so the site of a node points to its source.",
    advanced: "Small mobile inguinal and submandibular nodes are common in health; in children, palpable cervical nodes are usual.",
  },
  keyPoints: [
    "Tender, recent nodes with a nearby infection: usually reactive.",
    "Painless, rubbery, growing nodes with B symptoms: think lymphoma.",
    "Hard, fixed nodes in an older person: think metastatic cancer.",
    "Supraclavicular nodes are never normal.",
    "Suspected lymphoma needs a node biopsy, not fine-needle aspiration alone.",
  ],
  mechanism: [
    {
      id: "filter",
      kind: "trigger",
      label: "Lymph nodes filter lymph and mount immune responses",
      why: {
        beginner: "Nodes catch germs and abnormal cells carried in lymph and start a defence against them.",
        student: "Antigen-presenting cells bring antigen into the node, where lymphocytes multiply; each region drains a defined area.",
      },
      claims: ["HAP-LAD-010"],
    },
    {
      id: "reactive",
      kind: "process",
      label: "Local infection makes the draining node react",
      from: [{ id: "filter", verb: "responds to infection upstream by", type: "causes" }],
      why: {
        beginner: "A sore throat or infected cut makes the nearby node swell and feel tender for a few weeks.",
        student: "Follicular hyperplasia; tender, soft, mobile nodes that settle as the infection resolves.",
      },
      claims: ["HAP-LAD-010"],
    },
    {
      id: "systemic",
      kind: "process",
      label: "Systemic infection or inflammation enlarges nodes widely",
      from: [{ id: "filter", verb: "responds to whole-body disease by", type: "causes" }],
      why: {
        beginner: "Some infections and immune diseases make glands swell all over the body.",
        student: "EBV (glandular fever), cytomegalovirus, HIV, TB, toxoplasmosis; sarcoidosis, lupus, rheumatoid arthritis; drugs such as phenytoin.",
      },
      claims: ["HAP-LAD-010"],
    },
    {
      id: "lymphoma",
      kind: "process",
      label: "Malignant lymphocytes multiply within the node",
      from: [{ id: "filter", verb: "is taken over in", type: "causes" }],
      why: {
        beginner: "In lymphoma and some leukaemias, the node's own cells grow out of control.",
        student: "Hodgkin and non-Hodgkin lymphoma, chronic lymphocytic leukaemia. Nodes are painless, rubbery and progressive; cytokines cause fever, night sweats, weight loss and itch.",
      },
      claims: ["HAP-LAD-010"],
    },
    {
      id: "metastasis",
      kind: "process",
      label: "Cancer spreads to the draining node",
      from: [{ id: "filter", verb: "traps cancer cells, so", type: "causes" }],
      why: {
        beginner: "Cancer cells travel in lymph and can settle and grow in a node.",
        student: "Head and neck, lung, breast, gastrointestinal and skin cancers. Nodes are hard, fixed and painless; site follows drainage.",
      },
      claims: ["HAP-LAD-010"],
    },
    {
      id: "features",
      kind: "sign",
      label: "Node size, feel, tenderness and site",
      from: [
        { id: "reactive", verb: "gives tender soft nodes in", type: "reveals" },
        { id: "lymphoma", verb: "gives rubbery painless nodes in", type: "reveals" },
        { id: "metastasis", verb: "gives hard fixed nodes in", type: "reveals" },
      ],
      predict: "A node is hard, fixed and above the left collarbone. Where would you look for the primary?",
      why: {
        beginner: "How a node feels and where it is gives strong clues to the cause.",
        student: "Tender and soft: reactive. Rubbery and matted: lymphoma. Stony hard and fixed: carcinoma. Supraclavicular: always significant. Generalised: systemic infection, lymphoma or leukaemia.",
      },
      claims: ["HAP-LAD-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Blood tests and biopsy identify the cause",
      from: [
        { id: "systemic", verb: "is shown by serology in", type: "reveals" },
        { id: "lymphoma", verb: "is shown by histology in", type: "reveals" },
      ],
      why: {
        beginner: "Blood tests show infections; a piece of the node under the microscope shows cancer.",
        student: "FBC and film (atypical lymphocytes in EBV; lymphocytosis in CLL), EBV and HIV testing, chest X-ray (hilar nodes, mediastinal mass); excision or core biopsy for lymphoma.",
      },
      claims: ["HAP-LAD-010", "HAP-LAD-020"],
    },
    {
      id: "compression",
      kind: "complication",
      label: "Large nodes compress the airway or superior vena cava",
      from: [
        { id: "lymphoma", verb: "in the mediastinum can cause", type: "risk" },
        { id: "metastasis", verb: "in the mediastinum can cause", type: "risk" },
      ],
      why: "A mediastinal mass can cause breathlessness, stridor, facial swelling and distended neck veins (superior vena cava obstruction): an oncological emergency.",
      claims: ["HAP-LAD-010", "HAP-LAD-020"],
    },
    {
      id: "delay",
      kind: "complication",
      label: "Cancer diagnosis is delayed",
      from: [{ id: "features", verb: "if dismissed as reactive leads to", type: "risk" }],
      why: {
        beginner: "Calling a worrying node a gland that will settle can delay treatment of cancer.",
        student: "Persistent or growing nodes without a clear cause need review and referral; repeated antibiotic courses or steroids can delay and obscure the diagnosis.",
      },
      claims: ["HAP-LAD-010", "HAP-LAD-020"],
    },
  ],
  mindMap: [
    { label: "Reactive local", items: ["Tonsillitis and pharyngitis", "Dental infection", "Skin infection", "Cat scratch disease"] },
    { label: "Systemic infection", items: ["EBV (glandular fever)", "Cytomegalovirus", "HIV", "Tuberculosis", "Toxoplasmosis", "Syphilis"] },
    { label: "Inflammatory and drugs", items: ["Sarcoidosis", "Systemic lupus erythematosus", "Rheumatoid arthritis", "Phenytoin"] },
    { label: "Malignant", items: ["Hodgkin lymphoma", "Non-Hodgkin lymphoma", "Chronic lymphocytic leukaemia", "Acute leukaemia", "Metastatic carcinoma", "Melanoma"] },
    { label: "Red flags", items: ["Supraclavicular node", "Hard, fixed or matted", "Growing or persistent", "Night sweats, fever, weight loss", "Hepatosplenomegaly", "Stridor or facial swelling"] },
    { label: "Key tests", items: ["FBC and film", "EBV and HIV tests", "Chest X-ray", "Ultrasound of the node", "Excision or core biopsy"] },
  ],
  presentation: {
    symptoms: [
      { text: "A lump: how long, growing or not, painful or not", node: "features", presents: ["neck-lump", "lump-in-groin", "subcutaneous-lump"] },
      { text: "Recent sore throat, dental pain or skin infection in the drained area", node: "reactive", presents: ["sore-throat"] },
      { text: "Fever, drenching night sweats, weight loss, itch", node: "lymphoma", presents: ["fever", "night-sweats", "weight-loss", "pruritus"] },
      { text: "Fatigue; risk factors for HIV and TB; travel; cats; medicines", node: "systemic", presents: ["fatigue"] },
      { text: "Cough, breathlessness or facial swelling", node: "compression", presents: ["cough", "breathlessness", "facial-periorbital-swelling"] },
    ],
    signs: [
      { text: "Size, consistency, tenderness, mobility and site of each node", node: "features" },
      { text: "Examine all node groups, the drained area (mouth, skin, breast) and the abdomen", node: "metastasis", presents: ["breast-lump", "skin-lesion"] },
      { text: "Hepatosplenomegaly", node: "systemic", presents: ["organomegaly"] },
      { text: "Pallor, bruising or petechiae", node: "lymphoma", presents: ["pallor-of-the-skin-and-conjunctiva", "bruising"] },
    ],
    labs: [
      { text: "Atypical lymphocytes and positive EBV test", node: "tests" },
      { text: "Lymphocytosis or cytopenias on the FBC", node: "tests" },
      { text: "Mediastinal widening on chest X-ray", node: "compression" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count and blood film",
        shows: {
          beginner: "Signs of infection or a blood cancer.",
          student: "Atypical lymphocytes (EBV), lymphocytosis with smear cells (CLL), blasts or cytopenias (leukaemia, marrow infiltration).",
        },
        node: "tests",
        claims: ["HAP-LAD-020"],
      },
      { test: "EBV test, HIV test, CRP and LDH as guided by the history", shows: "Systemic infection; LDH is often raised in lymphoma.", node: "systemic", claims: ["HAP-LAD-020"] },
    ],
    confirmatory: [
      { test: "Chest X-ray", shows: "Mediastinal or hilar nodes, lung cancer, TB or sarcoidosis.", node: "compression", claims: ["HAP-LAD-020"] },
      { test: "Ultrasound of the node", shows: "Size, structure and blood flow; guides biopsy.", node: "features", claims: ["HAP-LAD-020"] },
    ],
    definitive: [
      { test: "Excision or core biopsy of the node", shows: "Lymphoma type, metastatic carcinoma, granulomas (TB, sarcoidosis).", node: "tests", claims: ["HAP-LAD-020"] },
      { test: "Staging CT or PET-CT once cancer is confirmed (specialist)", shows: "Extent of disease.", node: "lymphoma", claims: ["HAP-LAD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Stridor, breathlessness or facial and arm swelling with a mediastinal mass: emergency assessment as possible superior vena cava or airway obstruction", claims: ["HAP-LAD-020"] },
      { action: "Child or young person with lymphadenopathy and pallor, bruising or hepatosplenomegaly: same-day FBC for leukaemia", claims: ["HAP-LAD-020"] },
    ],
    firstLine: [
      { action: "Small tender nodes with an obvious infection: treat the infection, safety-net and review in a few weeks", claims: ["HAP-LAD-020"] },
      { action: "Avoid steroids before a diagnosis is made when lymphoma is possible", claims: ["HAP-LAD-020"] },
    ],
    definitive: [
      { action: "Unexplained persistent or enlarging nodes, or nodes with red flag features: urgent suspected cancer referral (haematology, head and neck or the relevant team)", claims: ["HAP-LAD-001", "HAP-LAD-020"] },
    ],
    escalation: [
      { action: "Confirmed lymphoma or cancer: multidisciplinary team care; confirmed HIV or TB: specialist infection services and contact tracing", claims: ["HAP-LAD-020"] },
    ],
  },
  reasoning: [
    { answer: "Lymph nodes filter lymph from a defined area and enlarge as lymphocytes respond to antigen." },
    { answer: "Reaction to local or systemic infection or inflammation, malignant lymphocytes growing in the node, or cancer spreading to it." },
    { answer: "Enlarging nodes, systemic symptoms from cytokines, and compression of nearby structures." },
    { answer: "A lump that may be tender or painless, with clues to the source and B symptoms." },
    { answer: "Most likely: reactive nodes from local infection, glandular fever. Must not miss: lymphoma, leukaemia, metastatic cancer, HIV, TB." },
    { answer: "Supraclavicular node, hard or fixed nodes, persistence or growth, B symptoms, hepatosplenomegaly, stridor or facial swelling." },
    { answer: "Treat obvious infection and review; otherwise test blood, image and biopsy, referring urgently when red flags are present." },
    { answer: "Red flag features change the plan from watchful review to urgent referral and tissue diagnosis." },
  ],
  twist: {
    change: "The man is 17, has had a very sore throat and exhausting tiredness for a week, and his nodes are tender and mostly at the back of the neck.",
    consequence: "Tender posterior cervical nodes with sore throat and fatigue in a teenager suggest glandular fever (EBV). Check FBC, film and EBV test, advise rest and avoiding contact sport while the spleen may be enlarged, and avoid amoxicillin, which commonly causes a rash.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a node draining a sore throat is tender, while a node infiltrated by lymphoma is usually painless.",
      prompt: "What stretches the capsule, and how fast?",
      keyPoints: ["Infection causes rapid lymphocyte proliferation and inflammation", "Rapid swelling stretches the capsule", "Inflammatory mediators sensitise nerves", "Malignant growth is slower with little inflammation"],
      model: "In infection the node swells quickly as lymphocytes multiply and inflammation develops; the rapid stretch of the capsule and inflammatory mediators make it tender. Lymphoma enlarges the node gradually without much acute inflammation, so the capsule adapts and the node is usually painless.",
      rule: "Fast and inflamed: tender. Slow and malignant: painless.",
    },
    q2: {
      kind: "recognition",
      stem: "A 68-year-old man who has lost weight has a hard, fixed, non-tender node above his left clavicle.",
      prompt: "What does this node suggest?",
      keyPoints: ["Left supraclavicular node", "Drains the abdomen via the thoracic duct", "Hard and fixed: metastatic carcinoma", "Urgent investigation, often of the stomach"],
      model: "A Virchow node: metastatic cancer from an abdominal primary, classically the stomach. He needs urgent suspected cancer referral and investigation.",
      answerLabel: "Metastatic abdominal cancer",
      rule: "Left supraclavicular node: look in the abdomen.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 19-year-old has fever, sore throat, tender posterior cervical nodes and marked fatigue. The film shows atypical lymphocytes.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Infectious mononucleosis (EBV)", why: "Correct. The classic triad with atypical lymphocytes." },
        { text: "Hodgkin lymphoma", why: "Usually painless rubbery nodes without acute sore throat.", errorType: "discrimination" },
        { text: "Acute lymphoblastic leukaemia", why: "The film would show blasts and cytopenias.", errorType: "reading" },
        { text: "Tuberculous lymphadenitis", why: "Slower onset, often matted nodes, no atypical lymphocytes.", errorType: "discrimination" },
        { text: "Bacterial tonsillitis alone", why: "Does not explain atypical lymphocytes and posterior nodes.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Glandular fever: fever, pharyngitis, posterior cervical lymphadenopathy, fatigue and atypical lymphocytes. Confirm with an EBV test.",
      rule: "Teen, sore throat, posterior nodes, atypical lymphocytes: EBV.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old woman has rubbery, painless cervical nodes for eight weeks with night sweats.",
      lead: "Which test makes the diagnosis?",
      options: [
        { text: "Excision or core biopsy of a node", why: "Correct. Lymphoma diagnosis and subtyping need node architecture." },
        { text: "Fine-needle aspiration alone", why: "Cannot reliably diagnose or subtype lymphoma.", errorType: "knowledge" },
        { text: "Serum LDH", why: "Supports but does not diagnose.", errorType: "reading" },
        { text: "Bone marrow biopsy", why: "Used in staging some lymphomas, not first diagnosis.", errorType: "sequencing" },
        { text: "Repeat examination in six months", why: "Red flags need urgent tissue diagnosis.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Suspected lymphoma: get tissue by excision or core biopsy so the pathologist can see the architecture.",
      rule: "Lymphoma needs architecture: biopsy the node.",
    },
    q5: {
      kind: "management",
      stem: "A 26-year-old has a single tender 1 cm submandibular node for five days after a dental abscess. She is otherwise well.",
      lead: "What is the most appropriate management?",
      options: [
        { text: "Treat the dental infection, safety-net and review if the node persists", why: "Correct. A small tender node with a clear source is reactive." },
        { text: "Urgent suspected cancer referral", why: "No red flags and a clear source.", errorType: "threshold" },
        { text: "Excision biopsy", why: "Unnecessary for a clearly reactive node.", errorType: "application" },
        { text: "Oral prednisolone", why: "Inappropriate and can obscure lymphoma.", errorType: "knowledge" },
        { text: "CT neck, chest and abdomen", why: "Not indicated for a reactive node.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Treat the source and review. Refer if the node persists, enlarges or develops red flag features.",
      rule: "Clear source, tender, small: treat and review.",
    },
  },
  levels: {
    "Lymph nodes filter lymph and mount immune responses": { beginner: "Glands filter and fight infection" },
    "Local infection makes the draining node react": { beginner: "A nearby infection swells the gland" },
    "Systemic infection or inflammation enlarges nodes widely": { beginner: "Whole-body illness swells many glands" },
    "Malignant lymphocytes multiply within the node": { beginner: "Cancer grows in the gland" },
    "Cancer spreads to the draining node": { beginner: "Cancer spreads to the gland" },
    "Node size, feel, tenderness and site": { beginner: "How the gland feels and where it is" },
    "Blood tests and biopsy identify the cause": { beginner: "Tests find the cause" },
    "Large nodes compress the airway or superior vena cava": { beginner: "Big glands press on the airway or a big vein" },
    "Cancer diagnosis is delayed": { beginner: "Cancer is found late" },
  },
  enquiry: {
    opening: "Hodgkin lymphoma has an odd feature: the cancer cells are a small minority of the enlarged node.",
    questions: [
      {
        question: "Why is a node in Hodgkin lymphoma made mostly of normal-looking immune cells rather than cancer cells?",
        status: "established",
        answer: {
          beginner: "The few cancer cells send out signals that call many normal immune cells into the node, and these make up most of the lump.",
          student: "Reed-Sternberg cells secrete cytokines and chemokines that attract lymphocytes, eosinophils, histiocytes and fibroblasts. The same cytokines drive fever, night sweats and itch.",
          advanced: "The recruited environment also helps the malignant cells evade immune attack, for example through checkpoint ligand expression, which is one reason checkpoint inhibitors are active in relapsed Hodgkin lymphoma.",
        },
        discriminate: "Comparing cytokine profiles in nodes from people with and without B symptoms would show how closely the systemic features track the node environment.",
        limits: "The relative contribution of individual cytokines to each symptom is not fully established.",
        claims: ["HAP-LAD-010"],
      },
    ],
  },
  sources: [S.ng12, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAP-LAD-010", text: "Lymph node structure and drainage, reactive hyperplasia, systemic infectious and inflammatory causes, lymphoma and metastatic spread, clinical features distinguishing reactive from malignant nodes, Virchow node, superior vena cava obstruction, glandular fever features and amoxicillin rash, limits of fine-needle aspiration in lymphoma, and the Reed-Sternberg cell environment. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAP-LAD-001", text: "NICE NG12 (read 2026-12-19): consider a very urgent full blood count for leukaemia in adults with generalised lymphadenopathy, pallor, persistent fatigue, unexplained fever, infection, bruising, bleeding, petechiae or hepatosplenomegaly (offer it in children and young people). Consider a suspected cancer pathway referral for non-Hodgkin or Hodgkin lymphoma in adults with unexplained lymphadenopathy (or splenomegaly for non-Hodgkin), taking account of fever, night sweats, breathlessness, pruritus or weight loss; in children and young people consider a very urgent referral (within 48 hours). Children with unexplained petechiae or hepatosplenomegaly need immediate assessment for leukaemia.", source: "nice-ng12", locator: "Recommendations 1.10.1 to 1.10.8", review: "unreviewed" },
    { id: "HAP-LAD-020", text: "Initial tests (FBC, film, EBV and HIV testing, CRP, LDH, chest X-ray, ultrasound), tissue diagnosis by excision or core biopsy, staging imaging, emergency assessment of suspected superior vena cava or airway obstruction, same-day FBC in children with nodes and pallor or bruising, treat-and-review for reactive nodes, avoiding steroids before diagnosis, and urgent suspected cancer referral for unexplained persistent nodes or red flag features. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
