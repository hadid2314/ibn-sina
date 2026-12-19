import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Bruising as a presentation: how bruises form, the vessel, platelet and clotting causes, and the safeguarding question. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const bruising: TopicPage = {
  slug: "bruising",
  vignette: {
    text:
      "A 34-year-old woman notices bruises on her arms and legs that she cannot remember causing, and a rash of tiny red-purple dots on her shins that do not fade when pressed. Her gums bled when she brushed her teeth this morning. She had a cold three weeks ago and otherwise feels well. She takes no medicines. There is no fever, no lymphadenopathy and no enlarged spleen.",
    question: "Which part of the clotting system has failed, and what must be done today?",
    reveal:
      "Petechiae, easy bruising and gum bleeding point to a platelet problem rather than a clotting factor problem. In a well adult after a viral illness, immune thrombocytopenia is the likely cause, but leukaemia and other marrow disease must be excluded. She needs a same-day full blood count and blood film, and same-day haematology advice if the platelet count is very low or there is active bleeding.",
  },
  summary: {
    beginner:
      "A bruise is blood that has leaked out of small vessels under the skin. Everyone bruises after a knock. Bruising that is easy, unexplained, unusually large or in odd places suggests a problem with the vessels, the platelets or the clotting proteins, or that someone has been hurt on purpose.",
    student:
      "Sort bruising by the part of haemostasis that has failed. Platelet disorders (immune thrombocytopenia (ITP), leukaemia and marrow failure, drugs, hypersplenism, antiplatelet medicines) cause petechiae, purpura, superficial bruising and mucosal bleeding (gums, nose, heavy periods). Coagulation factor disorders (haemophilia, anticoagulants, liver disease, vitamin K deficiency, disseminated intravascular coagulation (DIC)) cause deep haematomas, haemarthroses and delayed bleeding after injury. Von Willebrand disease, the commonest inherited bleeding disorder, gives a platelet-type pattern. Vessel wall causes include ageing skin (senile purpura), long-term steroids, Cushing syndrome, scurvy and connective tissue disorders. First tests: full blood count (FBC), blood film, prothrombin time (PT), activated partial thromboplastin time (APTT) and fibrinogen. Always consider non-accidental injury, especially in children and dependent adults.",
    advanced:
      "Normal screening tests do not exclude a bleeding disorder: von Willebrand disease, mild factor deficiencies, factor XIII deficiency and platelet function disorders can all have a normal PT, APTT and platelet count. A bleeding assessment tool and specialist tests (von Willebrand studies, factor assays, platelet function testing) are needed when the history is strong. Bruising patterns also carry meaning in safeguarding: site, shape and the child's developmental stage matter more than any attempt to age a bruise by colour, which is unreliable.",
  },
  normal: {
    beginner: "When a tiny vessel is damaged, it narrows, platelets stick together to plug the hole and clotting proteins make a mesh to hold the plug in place.",
    student:
      "Primary haemostasis: vasoconstriction and a platelet plug formed with the help of von Willebrand factor. Secondary haemostasis: the coagulation cascade generates thrombin, which converts fibrinogen to fibrin to stabilise the plug. Healthy connective tissue supports small vessels against minor shear.",
    advanced: "Factors II, VII, IX and X need vitamin K for activity; the liver makes most coagulation factors.",
  },
  keyPoints: [
    "Petechiae and mucosal bleeding: platelets or von Willebrand factor.",
    "Deep haematomas and bleeding into joints: clotting factors.",
    "First tests: FBC, film, PT, APTT and fibrinogen.",
    "Unexplained bruising with pallor, fever or bone pain: think leukaemia.",
    "Any bruise in a baby who is not yet mobile is a safeguarding concern.",
  ],
  mechanism: [
    {
      id: "haemostasis",
      kind: "trigger",
      label: "Haemostasis seals small vessel injuries",
      why: {
        beginner: "Small knocks damage tiny vessels every day, and the body plugs them before much blood leaks.",
        student: "Vessel wall, platelets and coagulation factors act together; failure of any one lets blood escape into tissue.",
      },
      claims: ["HAP-BRU-010"],
    },
    {
      id: "vessel",
      kind: "process",
      label: "Vessel walls or support tissue are fragile",
      from: [{ id: "haemostasis", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Thin skin and weak vessel walls break with very little force.",
        student: "Ageing skin, long-term steroids, Cushing syndrome, vitamin C deficiency (scurvy) and inherited connective tissue disorders. Clotting tests are normal.",
      },
      claims: ["HAP-BRU-010"],
    },
    {
      id: "platelets",
      kind: "process",
      label: "Platelets are too few or do not work",
      from: [{ id: "haemostasis", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Without enough working platelets, the first plug never forms.",
        student: "Destruction (ITP, DIC, drugs), underproduction (leukaemia, aplasia, marrow infiltration, B12 or folate lack), pooling (hypersplenism), or poor function (aspirin, clopidogrel, kidney failure, von Willebrand disease).",
      },
      claims: ["HAP-BRU-010"],
    },
    {
      id: "factors",
      kind: "process",
      label: "Clotting factors are missing or blocked",
      from: [{ id: "haemostasis", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Without clotting proteins, the plug is not held in place and bleeding goes on deeper.",
        student: "Haemophilia A and B, anticoagulants (warfarin, direct oral anticoagulants, heparin), liver disease, vitamin K deficiency and DIC.",
      },
      claims: ["HAP-BRU-010"],
    },
    {
      id: "inflicted",
      kind: "process",
      label: "Injury is inflicted by another person",
      from: [{ id: "haemostasis", verb: "is overwhelmed by", type: "causes" }],
      why: {
        beginner: "Normal blood still bruises if someone is being hurt.",
        student: "Non-accidental injury in children, domestic abuse and elder abuse. Clues: pattern, site, an explanation that does not fit, delay in seeking help.",
      },
      claims: ["HAP-BRU-010"],
    },
    {
      id: "pattern",
      kind: "sign",
      label: "Bleeding pattern: superficial and mucosal or deep",
      from: [
        { id: "platelets", verb: "gives petechiae and mucosal bleeding in", type: "reveals" },
        { id: "factors", verb: "gives deep haematomas and haemarthroses in", type: "reveals" },
      ],
      why: {
        beginner: "Platelet problems cause pinpoint spots and bleeding gums; clotting protein problems cause deep swellings and bleeding into joints.",
        student: "Platelet type: petechiae, purpura, epistaxis, gum bleeding, heavy periods, immediate bleeding after cuts. Factor type: large bruises, muscle and joint bleeds, delayed bleeding after surgery or extraction.",
      },
      claims: ["HAP-BRU-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Platelet count, film and clotting times separate the causes",
      from: [
        { id: "platelets", verb: "is shown by a low count or abnormal film in", type: "reveals" },
        { id: "factors", verb: "is shown by a prolonged PT or APTT in", type: "reveals" },
      ],
      predict: "A boy has a swollen knee after minor play. His platelets and PT are normal. Which test do you expect to be abnormal?",
      why: {
        beginner: "Counting platelets and timing how long blood takes to clot shows which part has failed.",
        student: "Isolated low platelets with a normal film: ITP likely. Blasts or other low counts: marrow disease. Prolonged APTT alone: haemophilia, heparin or von Willebrand disease. Prolonged PT: warfarin, liver disease, vitamin K lack. Everything deranged with low fibrinogen: DIC.",
      },
      claims: ["HAP-BRU-010", "HAP-BRU-020"],
    },
    {
      id: "bleed",
      kind: "complication",
      label: "Intracranial or major bleeding",
      from: [
        { id: "platelets", verb: "if severe risks", type: "risk" },
        { id: "factors", verb: "if severe risks", type: "risk" },
      ],
      why: "Very low platelets, severe factor deficiency or over-anticoagulation can cause bleeding into the brain or gut. Headache, confusion or wet mucosal bleeding are warning signs.",
      claims: ["HAP-BRU-010", "HAP-BRU-020"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Abuse is missed and harm continues",
      from: [{ id: "inflicted", verb: "if not recognised allows", type: "risk" }],
      why: {
        beginner: "If no one asks how the bruises happened, a child or adult may go on being hurt.",
        student: "Sentinel bruises in infants often precede serious injury. Bruising on the ears, neck, trunk or buttocks, patterned marks, or any bruise in a non-mobile baby needs safeguarding assessment.",
      },
      claims: ["HAP-BRU-010", "HAP-BRU-020"],
    },
  ],
  mindMap: [
    { label: "Vessel wall", items: ["Ageing skin (senile purpura)", "Long-term steroids", "Cushing syndrome", "Scurvy", "Connective tissue disorders", "Vasculitis"] },
    { label: "Platelets", items: ["Immune thrombocytopenia", "Leukaemia and marrow failure", "Drugs and antiplatelets", "Hypersplenism", "Von Willebrand disease"] },
    { label: "Clotting factors", items: ["Haemophilia A and B", "Anticoagulants", "Liver disease", "Vitamin K deficiency", "DIC"] },
    { label: "Inflicted injury", items: ["Child abuse", "Domestic abuse", "Elder abuse"] },
    { label: "Red flags", items: ["Non-mobile baby", "Fever with non-blanching rash", "Pallor, bone pain, lymph nodes", "Headache or confusion", "Wet mucosal bleeding"] },
    { label: "Key tests", items: ["FBC and film", "PT and APTT", "Fibrinogen", "Liver function", "Von Willebrand studies", "Factor assays"] },
  ],
  presentation: {
    symptoms: [
      { text: "Easy or unexplained bruising; ask about size, site and what caused it", node: "pattern" },
      { text: "Nosebleeds, gum bleeding, heavy periods", node: "platelets", presents: ["epistaxis-presentation", "abnormal-vaginal-bleeding"] },
      { text: "Joint or muscle bleeds, bleeding after dental extraction or surgery", node: "factors" },
      { text: "Medicines (anticoagulants, antiplatelets, steroids), alcohol, diet, family history of bleeding", node: "factors", presents: ["patient-on-anti-coagulant-therapy", "patient-on-anti-platelet-therapy"] },
      { text: "Tiredness, fever, night sweats, bone pain or weight loss", node: "platelets", presents: ["fatigue", "fever", "night-sweats", "bone-pain"] },
    ],
    signs: [
      { text: "Petechiae and purpura that do not blanch", node: "pattern", presents: ["purpuric-petechial-rash"] },
      { text: "Large haematomas or swollen joints", node: "pattern", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Pallor, lymphadenopathy, hepatosplenomegaly", node: "platelets", presents: ["pallor-of-the-skin-and-conjunctiva", "lymphadenopathy", "organomegaly"] },
      { text: "Signs of chronic liver disease", node: "factors", presents: ["jaundice"] },
      { text: "Bruises in unusual sites, patterned marks, or an explanation that does not fit", node: "inflicted", presents: ["child-abuse-and-neglect", "domestic-abuse", "elder-abuse"] },
    ],
    labs: [
      { text: "Low platelets with a normal film: likely ITP", node: "tests" },
      { text: "Prolonged APTT or PT, low fibrinogen", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count and blood film",
        shows: {
          beginner: "Whether platelets are low and whether the other blood cells look normal.",
          student: "Isolated thrombocytopenia, pancytopenia, blasts, platelet clumping (a false low count) or fragments.",
        },
        node: "tests",
        claims: ["HAP-BRU-001"],
      },
      { test: "Coagulation screen: PT, APTT, fibrinogen", shows: "Factor deficiency, anticoagulant effect, liver disease or DIC.", node: "tests", claims: ["HAP-BRU-001", "HAP-BRU-020"] },
    ],
    confirmatory: [
      { test: "Liver and renal function", shows: "Liver synthetic failure or uraemic platelet dysfunction.", node: "factors", claims: ["HAP-BRU-001"] },
      { test: "Von Willebrand studies and factor assays (haematology)", shows: "Inherited bleeding disorders when the history is strong.", node: "factors", claims: ["HAP-BRU-020"] },
    ],
    definitive: [
      { test: "Bone marrow examination if marrow disease is suspected", shows: "Leukaemia, aplasia or infiltration.", node: "platelets", claims: ["HAP-BRU-020"] },
      { test: "Child protection medical with a skeletal survey and bleeding tests where abuse is suspected", shows: "Other injuries and exclusion of a bleeding disorder.", node: "inflicted", claims: ["HAP-BRU-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Unexplained petechiae or bruising in a child or young person: same-day FBC and assessment for leukaemia", claims: ["HAP-BRU-001", "HAP-BRU-020"] },
      { action: "Fever with a non-blanching rash: treat as meningococcal sepsis until proven otherwise", claims: ["HAP-BRU-020"] },
      { action: "Active or wet mucosal bleeding, headache or confusion with a bleeding disorder: emergency assessment", claims: ["HAP-BRU-001", "HAP-BRU-020"] },
    ],
    firstLine: [
      { action: "Very low platelets or abnormal film: same-day haematology advice", claims: ["HAP-BRU-001", "HAP-BRU-020"] },
      { action: "Review and stop contributing medicines where safe; reverse anticoagulants for major bleeding", claims: ["HAP-BRU-001"] },
    ],
    definitive: [
      { action: "Treat the cause: ITP under haematology (often corticosteroids or immunoglobulin when treatment is needed); factor replacement in haemophilia; vitamin K for deficiency", claims: ["HAP-BRU-020"] },
    ],
    escalation: [
      { action: "Suspected abuse: follow local safeguarding procedures, document carefully and refer the same day; any bruise in a non-mobile baby needs paediatric and safeguarding assessment", claims: ["HAP-BRU-001", "HAP-BRU-020"] },
    ],
  },
  reasoning: [
    { answer: "Vessels, platelets and clotting factors seal small injuries before blood leaks into tissue." },
    { answer: "Fragile vessels, too few or faulty platelets, missing or blocked factors, or inflicted injury." },
    { answer: "Blood escapes into skin, mucosa, joints or muscle; severe defects risk intracranial bleeding." },
    { answer: "Superficial bruising and petechiae with mucosal bleeding (platelets) or deep haematomas and joint bleeds (factors)." },
    { answer: "Most likely: minor trauma, ageing skin, anticoagulants or antiplatelets, ITP, liver disease. Must not miss: leukaemia, meningococcal sepsis, DIC, haemophilia, abuse." },
    { answer: "Non-mobile baby with a bruise, fever with non-blanching rash, pallor with nodes or bone pain, headache, active bleeding." },
    { answer: "FBC, film and clotting screen sort the cause; treat or reverse the cause; protect anyone at risk." },
    { answer: "An abnormal film or very low count changes the plan to same-day haematology; an explanation that does not fit changes it to safeguarding." },
  ],
  twist: {
    change: "The same woman has a fever of 39 °C, is drowsy and her rash is spreading.",
    consequence: "A fever with a spreading non-blanching rash and drowsiness is meningococcal sepsis until proven otherwise. Give parenteral antibiotics immediately and resuscitate; do not wait for blood results.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a low platelet count causes petechiae and gum bleeding, while haemophilia causes bleeding into joints.",
      prompt: "Which stage of haemostasis does each affect?",
      keyPoints: ["Platelets form the first plug in small vessels", "Without them capillaries leak at once: petechiae, mucosal bleeding", "Factors stabilise the plug with fibrin", "Without fibrin bleeding is delayed and deep: joints and muscles"],
      model: "Platelets form the immediate plug that seals capillaries, so when they are lacking tiny vessels leak straight away into skin and mucosa, causing petechiae and gum bleeding. Clotting factors build the fibrin mesh that holds the plug under pressure; without it a plug forms but gives way, so bleeding is delayed and tracks into deep tissues such as joints and muscles.",
      rule: "Skin and mucosa: platelets. Joints and muscles: factors.",
    },
    q2: {
      kind: "recognition",
      stem: "A 4-year-old has two weeks of tiredness, pallor, bruises on the legs and pain in his bones. He has cervical lymph nodes and a palpable spleen.",
      prompt: "What must be excluded urgently?",
      keyPoints: ["Bruising with pallor and bone pain", "Lymphadenopathy and splenomegaly", "Marrow failure from infiltration", "Same-day FBC and film"],
      model: "Acute leukaemia: bruising, pallor and bone pain reflect marrow failure. He needs a same-day full blood count and film and urgent paediatric haematology referral.",
      answerLabel: "Acute leukaemia",
      rule: "Bruises plus pallor plus bone pain: leukaemia until proven otherwise.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 6-year-old boy has a hot swollen knee after minor play. His maternal uncle had similar problems. Platelet count and PT are normal; APTT is prolonged.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Haemophilia A", why: "Correct. X-linked, male, haemarthrosis, isolated prolonged APTT." },
        { text: "Immune thrombocytopenia", why: "Platelets are normal and the bleeding is deep.", errorType: "reading" },
        { text: "Vitamin K deficiency", why: "Prolongs the PT first.", errorType: "knowledge" },
        { text: "IgA vasculitis (Henoch-Schönlein purpura)", why: "A vasculitic rash with normal clotting tests.", errorType: "discrimination" },
        { text: "Septic arthritis", why: "Possible, but the family history and prolonged APTT point to a factor disorder.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Isolated prolonged APTT with joint bleeding in a boy and an affected maternal relative: haemophilia (factor VIII or IX). Confirm with factor assays.",
      rule: "Boy, joint bleed, long APTT: haemophilia.",
    },
    q4: {
      kind: "investigation",
      stem: "A 45-year-old man has noticed easy bruising for a month. He is otherwise well.",
      lead: "Which first tests are most useful?",
      options: [
        { text: "Full blood count, blood film and coagulation screen", why: "Correct. Sort platelet, factor and marrow causes in one step." },
        { text: "Bone marrow biopsy", why: "Only if the first tests point to marrow disease.", errorType: "sequencing" },
        { text: "Factor VIII assay alone", why: "Too narrow before the screen.", errorType: "sequencing" },
        { text: "Skin biopsy", why: "Not a first test for bruising.", errorType: "knowledge" },
        { text: "CT head", why: "Only with neurological features.", errorType: "application" },
      ],
      correct: 0,
      explanation: "FBC and film show platelet number and marrow clues; PT, APTT and fibrinogen show factor problems.",
      rule: "Bruising: count, film, clotting.",
    },
    q5: {
      kind: "management",
      stem: "A 4-month-old baby, not yet rolling, is brought in with a bruise on the cheek. The parents say the baby hit herself with a toy.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Paediatric assessment with safeguarding referral according to local procedures", why: "Correct. Any bruise in a non-mobile baby needs safeguarding assessment." },
        { text: "Reassure and discharge", why: "Non-mobile babies rarely bruise by accident.", errorType: "threshold" },
        { text: "Arrange a routine FBC in two weeks", why: "Delays protection; bleeding tests are part of, not instead of, the assessment.", errorType: "sequencing" },
        { text: "Ask the parents to keep a bruise diary", why: "Leaves the baby at risk.", errorType: "application" },
        { text: "Estimate the age of the bruise from its colour", why: "Bruise ageing by colour is unreliable.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Bruising in a baby who is not independently mobile is a recognised marker of possible abuse and needs same-day paediatric and safeguarding assessment, including tests for a bleeding disorder.",
      rule: "Those who don't cruise rarely bruise.",
      safetyCritical: true,
    },
  },
  levels: {
    "Haemostasis seals small vessel injuries": { beginner: "The body plugs small leaks" },
    "Vessel walls or support tissue are fragile": { beginner: "Weak vessels break easily" },
    "Platelets are too few or do not work": { beginner: "Not enough working platelets" },
    "Clotting factors are missing or blocked": { beginner: "Clotting proteins are missing" },
    "Injury is inflicted by another person": { beginner: "Someone is causing the injuries" },
    "Bleeding pattern: superficial and mucosal or deep": { beginner: "Where the bleeding shows" },
    "Platelet count, film and clotting times separate the causes": { beginner: "Blood tests show which part failed" },
    "Intracranial or major bleeding": { beginner: "Dangerous bleeding in the brain or gut" },
    "Abuse is missed and harm continues": { beginner: "Abuse goes unnoticed" },
  },
  enquiry: {
    opening: "People with very low platelet counts from immune thrombocytopenia often bleed less than people with the same count from leukaemia or chemotherapy.",
    questions: [
      {
        question: "Why might the same platelet count carry a different bleeding risk in different diseases?",
        status: "emerging",
        answer: {
          beginner: "In some illnesses the platelets that are left are young and strong; in others they are fewer and weaker.",
          student: "In ITP the marrow is working hard and releases young, large, more active platelets. In marrow failure the remaining platelets are older and fewer are made, and fever, infection or mucosal damage add to bleeding.",
          advanced: "Bleeding risk correlates imperfectly with count; platelet function, endothelial health, inflammation and coexisting coagulopathy all contribute, which is why treatment in ITP is guided by bleeding rather than by the number alone.",
        },
        discriminate: "Measuring platelet function and immature platelet fraction alongside the count in each condition would show how much each contributes to bleeding.",
        limits: "Bleeding is variable and hard to score consistently, so comparisons between studies are difficult.",
        claims: ["HAP-BRU-010"],
      },
    ],
  },
  sources: [S.cksBruising, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAP-BRU-010", text: "Primary and secondary haemostasis, vitamin K-dependent factors, causes of vessel, platelet and coagulation factor disorders, bleeding patterns by type, interpretation of PT, APTT and platelet count, haemophilia inheritance, leukaemia presentation, bruising patterns suggestive of abuse, unreliability of ageing bruises by colour, and platelet function in ITP. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAP-BRU-001", text: "Causes of easy bruising: trauma (accidental or non-accidental), vascular fragility, platelet disorders (ITP, aplastic anaemia, haematological malignancy), coagulation disorders (haemophilia, von Willebrand disease, vitamin K deficiency) and drugs (corticosteroids, antiplatelets, anticoagulants, NSAIDs); a bleeding disorder does not exclude non-accidental injury. Ask about trauma, mucocutaneous or prolonged bleeding, medicines, alcohol and family history; judge the pattern against age, mobility and explanation. Adults: FBC and film, coagulation screen, liver, renal and thyroid function; children: FBC, film and coagulation screen. Normal results do not exclude mild disorders. Emergency department for significant or progressive bleeding; immediate referral to social care or police for suspected abuse; immediate assessment for leukaemia in children with unexplained petechiae, hepatosplenomegaly or a suggestive FBC, and in adults with a suggestive FBC; periorbital bruising with an abdominal mass or organomegaly in a child: assessment within 48 hours for neuroblastoma. Refer to haematology for thrombocytopenia, an abnormal coagulation screen, or a suspected disorder despite normal results.", source: "nice-cks-bruising", locator: "Summary", review: "unreviewed" },
    { id: "HAP-BRU-020", text: "Fibrinogen; von Willebrand studies and factor assays; marrow examination; skeletal survey; non-blanching rash with fever as meningococcal sepsis; anticoagulant reversal; treatment of ITP, haemophilia and vitamin K deficiency; any bruise in a non-mobile baby. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
