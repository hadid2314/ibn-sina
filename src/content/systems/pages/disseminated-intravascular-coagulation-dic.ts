import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Disseminated intravascular coagulation. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const disseminatedIntravascularCoagulationDic: TopicPage = {
  slug: "disseminated-intravascular-coagulation-dic",
  vignette: {
    text:
      "A 34-year-old woman is in intensive care with meningococcal sepsis. Over six hours blood begins to ooze from her cannula sites and around her urinary catheter, and a purple, non-blanching rash spreads over her legs. Her fingertips are dusky. Platelets have fallen sharply since admission, the prothrombin time and activated partial thromboplastin time are prolonged, fibrinogen is low and D-dimer is very high.",
    question: "How can she be bleeding and clotting at the same time?",
    reveal:
      "Disseminated intravascular coagulation. Sepsis has switched on clotting throughout the circulation. Tiny clots block small vessels, which is why her fingertips are dusky, and in forming they use up platelets and clotting factors, which is why she bleeds. The treatment that matters is control of the sepsis; blood products support her while that happens.",
  },
  summary: {
    beginner:
      "In disseminated intravascular coagulation the clotting system is switched on all over the body by a severe illness. Small clots form everywhere and use up the platelets and clotting proteins, so the person then bleeds. It is always caused by something else, and treating that cause is what stops it.",
    student:
      "Disseminated intravascular coagulation (DIC) is widespread, uncontrolled activation of coagulation, always secondary to another condition: sepsis, major trauma and burns, obstetric emergencies (placental abruption, amniotic fluid embolism, severe pre-eclampsia, retained dead fetus), malignancy (acute promyelocytic leukaemia, mucin-secreting adenocarcinoma), acute pancreatitis and incompatible transfusion. Microvascular thrombi cause organ failure; consumption of platelets and factors causes bleeding. Tests: falling platelets, prolonged prothrombin time (PT) and activated partial thromboplastin time (APTT), low fibrinogen, raised D-dimer, red cell fragments. Treat the cause; give platelets, fresh frozen plasma and cryoprecipitate to those who are bleeding or need a procedure, not to correct numbers alone.",
    advanced:
      "DIC is a spectrum. Acute decompensated DIC presents with bleeding; chronic compensated DIC, typical of solid tumours, presents with thrombosis and may have near-normal clotting times because the liver keeps pace. Fibrinogen is an acute phase protein, so a value in the reference range can still represent a large fall in sepsis or pregnancy: trends matter more than single results. No single test is diagnostic, and scoring systems combine platelet count, PT, fibrinogen and fibrin degradation markers.",
  },
  normal: {
    beginner: "Normally a clot forms only at the site of an injury. Natural blood thinners keep it there, and a clean-up system dissolves it when the job is done.",
    student:
      "Tissue factor is hidden from blood until a vessel is damaged. Thrombin generation is localised by antithrombin, the protein C system and tissue factor pathway inhibitor, and fibrin is removed by plasmin, producing D-dimer.",
    advanced: "Inflammation and coagulation are linked: cytokines induce tissue factor on monocytes and endothelium and down-regulate the protein C pathway.",
  },
  keyPoints: [
    "DIC is never a primary diagnosis: find and treat the cause.",
    "Low platelets, long PT and APTT, low fibrinogen, high D-dimer.",
    "Bleeding from several sites at once in a sick patient suggests DIC.",
    "Blood products are for bleeding or procedures, not for numbers.",
    "Suspected acute promyelocytic leukaemia is a same-day emergency.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Sepsis, major trauma, obstetric emergency or malignancy",
      why: {
        beginner: "A severe illness or injury releases clot-starting material into the bloodstream.",
        student: "Bacterial products and cytokines induce tissue factor; damaged tissue, placenta and some tumour cells release it or other procoagulants directly.",
      },
      claims: ["HAEM-DIC-010"],
    },
    {
      id: "thrombin",
      kind: "process",
      label: "Tissue factor triggers widespread thrombin generation",
      from: [{ id: "cause", verb: "exposes blood to tissue factor, so", type: "causes" }],
      why: {
        beginner: "The clotting chain reaction starts everywhere at once and the body's natural blood thinners are overwhelmed.",
        student: "Thrombin generation escapes its normal restraints as antithrombin and protein C are consumed and their pathways are suppressed.",
      },
      claims: ["HAEM-DIC-010"],
    },
    {
      id: "microclots",
      kind: "process",
      label: "Fibrin clots form in small vessels",
      from: [{ id: "thrombin", verb: "converts fibrinogen to fibrin, so", type: "causes" }],
      why: "Fibrin and platelets are laid down across the microcirculation. Red cells are cut as they squeeze past, producing fragments.",
      claims: ["HAEM-DIC-010"],
    },
    {
      id: "organs",
      kind: "complication",
      label: "Organ failure and skin or digital ischaemia",
      from: [{ id: "microclots", verb: "block blood flow, causing", type: "causes" }],
      why: {
        beginner: "Blocked small vessels starve the kidneys, lungs, brain and skin of blood.",
        student: "Acute kidney injury, respiratory failure, confusion, and purpura fulminans or gangrene of digits in severe cases.",
      },
      claims: ["HAEM-DIC-010"],
    },
    {
      id: "consumption",
      kind: "process",
      label: "Platelets and clotting factors are used up",
      from: [{ id: "microclots", verb: "consume", type: "causes" }],
      predict: "Clotting is running everywhere. What happens to the supply of platelets, fibrinogen and factors, and what will the clotting times show?",
      why: {
        beginner: "The body cannot make platelets and clotting proteins as fast as they are being used.",
        student: "Consumption outstrips marrow and hepatic production, which is why the condition is also called consumptive coagulopathy.",
      },
      claims: ["HAEM-DIC-010"],
    },
    {
      id: "lysis",
      kind: "process",
      label: "Fibrinolysis breaks down the clots",
      from: [{ id: "microclots", verb: "activate", type: "causes" }],
      why: "Plasmin digests fibrin, releasing D-dimer and other degradation products, which themselves interfere with fibrin formation and platelet function.",
      claims: ["HAEM-DIC-010"],
    },
    {
      id: "bleeding",
      kind: "sign",
      label: "Oozing from line sites, wounds and mucosa; purpura",
      from: [
        { id: "consumption", verb: "leaves nothing to clot with, causing", type: "causes" },
        { id: "lysis", verb: "worsens", type: "worsens" },
      ],
      why: "Bleeding from several unrelated sites at once is characteristic. It may also be internal: gastrointestinal, pulmonary or intracranial.",
      claims: ["HAEM-DIC-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Low platelets, prolonged PT and APTT, low fibrinogen, raised D-dimer",
      from: [
        { id: "consumption", verb: "is shown by", type: "reveals" },
        { id: "lysis", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "The blood tests show the clotting ingredients running out and the debris of dissolved clots building up.",
        student: "A falling platelet count is often the earliest sign. Fragments may be seen on the film. Serial tests show the direction of travel.",
      },
      claims: ["HAEM-DIC-010"],
    },
    {
      id: "shock",
      kind: "complication",
      label: "Major haemorrhage and shock",
      from: [{ id: "bleeding", verb: "if uncontrolled leads to", type: "risk" }],
      why: "Blood loss adds hypoperfusion to an already failing microcirculation, which further drives coagulation activation.",
      claims: ["HAEM-DIC-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Sepsis", "Major trauma and burns", "Placental abruption", "Amniotic fluid embolism", "Acute promyelocytic leukaemia", "Adenocarcinoma", "Acute pancreatitis", "Incompatible transfusion"] },
    { label: "Thrombosis", items: ["Acute kidney injury", "Digital ischaemia", "Purpura fulminans", "Confusion", "Venous thromboembolism"] },
    { label: "Bleeding", items: ["Line and wound sites", "Gums and nose", "Gut", "Lungs", "Brain"] },
    { label: "Tests", items: ["Platelet count", "Prothrombin time", "Activated partial thromboplastin time", "Fibrinogen", "D-dimer", "Blood film"] },
    { label: "Support", items: ["Platelets", "Fresh frozen plasma", "Cryoprecipitate", "Red cells"] },
  ],
  presentation: {
    symptoms: [
      { text: "The symptoms of the cause: fever, pain, collapse, obstetric bleeding", node: "cause", presents: ["fever", "deteriorating-patient"] },
      { text: "Bleeding from gums, nose, gut or urinary tract", node: "bleeding", presents: ["epistaxis-presentation", "haematuria"] },
      { text: "Breathlessness or confusion from organ involvement", node: "organs", presents: ["breathlessness", "confusion-acute-and-chronic"] },
    ],
    signs: [
      { text: "Oozing from cannula sites, wounds and drains", node: "bleeding" },
      { text: "Petechiae, purpura and large bruises", node: "bleeding", presents: ["purpuric-petechial-rash", "bruising"] },
      { text: "Cold, dusky or black digits; reduced urine output", node: "organs", presents: ["cold-red-painful-digits", "oliguria-anuria"] },
      { text: "Tachycardia and hypotension", node: "shock", presents: ["shock-presentation", "massive-haemorrhage"] },
    ],
    labs: [
      { text: "Falling platelet count on serial tests", node: "tests" },
      { text: "Prolonged PT and APTT with low or falling fibrinogen", node: "tests" },
      { text: "Markedly raised D-dimer; red cell fragments on the film", node: "tests" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count, blood film, PT, APTT, fibrinogen and D-dimer",
        shows: {
          beginner: "The pattern of low platelets, slow clotting, low fibrinogen and high clot debris points to the diagnosis.",
          student: "No single test is diagnostic. The combination, in the presence of a known cause, makes the diagnosis; liver disease gives a similar pattern but with less dramatic change over hours.",
        },
        node: "tests",
        claims: ["HAEM-DIC-020"],
      },
      { test: "Group and crossmatch; renal and liver function; lactate", shows: "Readiness for transfusion and the extent of organ injury.", node: "organs", claims: ["HAEM-DIC-020"] },
    ],
    confirmatory: [
      { test: "Repeat the clotting screen and platelet count every few hours", shows: "The trend: a falling platelet count and fibrinogen confirm ongoing consumption and guide blood product support.", node: "consumption", claims: ["HAEM-DIC-020"] },
    ],
    definitive: [
      { test: "Tests for the cause: cultures, imaging, obstetric assessment, urgent film review for acute promyelocytic leukaemia", shows: "The condition driving the process, which is the target of treatment.", node: "cause", claims: ["HAEM-DIC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Resuscitate using an airway, breathing, circulation approach, call for senior and haematology help, and activate the major haemorrhage protocol if bleeding is heavy", claims: ["HAEM-DIC-020"] },
      { action: "Treat the cause at once: antibiotics and source control in sepsis, delivery of the fetus and placenta in obstetric causes", claims: ["HAEM-DIC-001", "HAEM-DIC-020"] },
    ],
    firstLine: [
      { action: "If bleeding, or before an invasive procedure: platelet transfusion for a low platelet count, fresh frozen plasma for prolonged clotting times, cryoprecipitate or fibrinogen concentrate for low fibrinogen", claims: ["HAEM-DIC-020"] },
      { action: "Do not give blood products to correct laboratory results alone in a patient who is not bleeding", claims: ["HAEM-DIC-020"] },
    ],
    definitive: [
      { action: "Continue treatment of the underlying condition; the coagulopathy resolves when the trigger is removed", claims: ["HAEM-DIC-020"] },
      { action: "Suspected acute promyelocytic leukaemia: start all-trans retinoic acid under haematology direction without waiting for genetic confirmation", claims: ["HAEM-DIC-020"] },
    ],
    escalation: [
      { action: "Critical care for organ support; where thrombosis dominates, heparin may be used on specialist advice; give thromboprophylaxis to non-bleeding patients as advised; tranexamic acid is generally avoided in DIC", claims: ["HAEM-DIC-020"] },
    ],
  },
  reasoning: [
    { answer: "Clotting is confined to the site of injury by natural anticoagulants and cleared by fibrinolysis." },
    { answer: "A severe illness exposes blood to tissue factor everywhere, and thrombin generation escapes control." },
    { answer: "Small vessel clots damage organs while consumption of platelets and factors causes bleeding." },
    { answer: "A sick patient who starts to ooze from several sites, with purpura and falling platelets." },
    { answer: "Liver failure, dilutional coagulopathy after massive transfusion, thrombotic thrombocytopenic purpura (clotting times normal), heparin-induced thrombocytopenia and vitamin K deficiency." },
    { answer: "Major haemorrhage, intracranial bleeding, purpura fulminans, multi-organ failure, and possible acute promyelocytic leukaemia." },
    { answer: "Remove the trigger; support with blood products only for bleeding or procedures; watch the trend." },
    { answer: "A thrombotic picture without bleeding shifts the plan towards anticoagulation under specialist advice." },
  ],
  twist: {
    change: "The patient is instead a 62-year-old man with pancreatic cancer who has had two deep vein thromboses in a month. Platelets are a little low, D-dimer is high and the clotting times are almost normal.",
    consequence: "This is chronic, compensated DIC, where thrombosis dominates. Management centres on anticoagulation and treating the cancer, not on blood products.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a patient with DIC bleeds although the underlying process is excessive clotting.",
      prompt: "What is being used up, and what is being produced?",
      keyPoints: ["Widespread thrombin generation", "Platelets, fibrinogen and factors consumed", "Fibrinolysis produces degradation products", "No reserve left for haemostasis at injury sites"],
      model: "Uncontrolled thrombin generation forms fibrin throughout the microcirculation, consuming platelets, fibrinogen and clotting factors faster than they can be replaced. Fibrinolysis is activated and its degradation products further impair clot formation. Nothing is left to seal ordinary injuries such as cannula sites.",
      rule: "Clotting everywhere leaves nothing to clot with.",
    },
    q2: {
      kind: "recognition",
      stem: "A 25-year-old man has a week of bruising and gum bleeding. Platelets are low, PT and APTT are prolonged, fibrinogen is very low. The film shows abnormal promyelocytes containing bundles of Auer rods.",
      prompt: "What is the diagnosis and what makes it urgent?",
      keyPoints: ["Acute promyelocytic leukaemia", "Causes DIC with high early bleeding risk", "All-trans retinoic acid started immediately", "Blood product support"],
      model: "Acute promyelocytic leukaemia with DIC. The leukaemic cells release procoagulant and fibrinolytic material, and early death from haemorrhage is the main danger. All-trans retinoic acid is started as soon as the diagnosis is suspected, with intensive blood product support.",
      answerLabel: "Acute promyelocytic leukaemia with DIC",
      rule: "DIC with promyelocytes: treat today.",
    },
    q3: {
      kind: "discrimination",
      stem: "A septic patient has a low platelet count and red cell fragments on the film.",
      lead: "Which additional finding most supports DIC over thrombotic thrombocytopenic purpura?",
      options: [
        { text: "Prolonged PT with low fibrinogen", why: "Correct. Clotting factors are consumed in DIC but spared in thrombotic thrombocytopenic purpura." },
        { text: "Raised lactate dehydrogenase", why: "Reflects haemolysis in both.", errorType: "discrimination" },
        { text: "Raised creatinine", why: "Kidney injury occurs in both.", errorType: "discrimination" },
        { text: "Low haemoglobin", why: "Seen in both.", errorType: "reading" },
        { text: "Fever", why: "Seen in both.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Both cause microangiopathic haemolysis and thrombocytopenia; the clotting screen separates them.",
      rule: "Fragments plus abnormal clotting: DIC.",
    },
    q4: {
      kind: "management",
      stem: "A woman with a placental abruption is bleeding heavily. Platelets are low, clotting times are prolonged and fibrinogen is very low.",
      lead: "Which is the single most important step in stopping the coagulopathy?",
      options: [
        { text: "Deliver the fetus and placenta while replacing blood products", why: "Correct. Removing the trigger ends the process." },
        { text: "Intravenous heparin", why: "Dangerous in a bleeding patient.", errorType: "application" },
        { text: "Vitamin K", why: "The factors are being consumed, not under-produced.", errorType: "mechanism" },
        { text: "Wait for repeat clotting tests before acting", why: "Delay allows consumption to continue.", errorType: "sequencing" },
        { text: "Platelet transfusion alone", why: "Supports haemostasis but leaves the cause in place and fibrinogen unreplaced.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Blood products buy time. Only removal of the cause stops consumption.",
      rule: "Treat the cause, support the patient.",
      safetyCritical: true,
    },
    q5: {
      kind: "management",
      stem: "A man in intensive care with sepsis has laboratory features of DIC. He is not bleeding and no procedures are planned.",
      lead: "What is the most appropriate approach to blood products?",
      options: [
        { text: "Withhold them and monitor while treating the sepsis", why: "Correct. Products are given for bleeding or procedures, not for numbers alone." },
        { text: "Fresh frozen plasma until the PT is normal", why: "Treats the result, not the patient.", errorType: "application" },
        { text: "Daily platelet transfusions", why: "Not indicated without bleeding unless the count is extremely low.", errorType: "threshold" },
        { text: "Cryoprecipitate with every blood test", why: "Only for low fibrinogen with bleeding.", errorType: "application" },
        { text: "Tranexamic acid infusion", why: "Blocking fibrinolysis may worsen microvascular thrombosis.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Transfusion is guided by bleeding and planned procedures as well as by results.",
      rule: "Do not transfuse numbers.",
    },
  },
  levels: {
    "Sepsis, major trauma, obstetric emergency or malignancy": { beginner: "A severe illness or injury" },
    "Tissue factor triggers widespread thrombin generation": { beginner: "Clotting is switched on everywhere" },
    "Fibrin clots form in small vessels": { beginner: "Tiny clots block small vessels" },
    "Organ failure and skin or digital ischaemia": { beginner: "Organs and fingertips lose their blood supply" },
    "Platelets and clotting factors are used up": { beginner: "The clotting ingredients run out" },
    "Fibrinolysis breaks down the clots": { beginner: "The body dissolves the clots" },
    "Oozing from line sites, wounds and mucosa; purpura": { beginner: "Bleeding from many places" },
    "Low platelets, prolonged PT and APTT, low fibrinogen, raised D-dimer": { beginner: "Blood tests show clotting used up" },
    "Major haemorrhage and shock": { beginner: "Heavy bleeding and collapse" },
  },
  enquiry: {
    opening: "If the root problem in DIC is too much clotting, an anticoagulant looks like the logical treatment.",
    questions: [
      {
        question: "Should DIC be treated with anticoagulants?",
        status: "debated",
        answer: {
          beginner: "Sometimes. Thinning the blood might stop the tiny clots, but it could also make the bleeding worse, so doctors use it only in selected cases.",
          student: "Heparin is used where thrombosis dominates, as in chronic DIC with cancer or purpura fulminans, and prophylactic doses are given to non-bleeding critically ill patients. In bleeding-predominant DIC it is avoided.",
          advanced: "Replacing natural anticoagulants in sepsis has been tested in large trials without a consistent survival benefit, and practice differs between countries. The difficulty is that DIC is a syndrome with different balances of thrombosis and fibrinolysis depending on the cause, so one treatment is unlikely to suit all.",
        },
        discriminate: "Trials that select patients by a measured thrombotic or fibrinolytic pattern, not by the label DIC, would show who benefits.",
        limits: "Evidence comes mostly from sepsis; little applies directly to obstetric or trauma-related DIC.",
        claims: ["HAEM-DIC-010"],
      },
    ],
  },
  sources: [S.ng253, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-DIC-010", text: "Localisation of normal coagulation, tissue factor driven thrombin generation, microvascular thrombosis and organ injury, consumption of platelets and factors, secondary fibrinolysis, the causes of DIC, the laboratory pattern and its distinction from thrombotic thrombocytopenic purpura and liver disease, acute versus chronic DIC, the coagulopathy of acute promyelocytic leukaemia, and the state of evidence on anticoagulant treatment. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-DIC-001", text: "Adults 16 and over (not pregnant or recently pregnant), hospital settings: grade risk with history, examination and NEWS2 using clinical judgement (7 or more high, 5 to 6 medium, 1 to 4 low, 0 very low); a single parameter scoring 3 needs high-priority review by FY2 or above; mottled or ashen skin, non-blanching rash or cyanosis, or deterioration, raise risk above the score. Recalculate every 30 minutes (high), hourly (medium), 4 to 6 hours (low). Take microbiological and blood samples before antimicrobials. High risk: urgent FY2+ assessment; venous gas with glucose and lactate, blood culture, FBC, CRP, U&E, creatinine, LFTs, clotting, consider procalcitonin; broad-spectrum IV antibiotics within 1 hour of the NEWS2 score; IV fluid bolus within 1 hour unless contraindicated, isotonic crystalloid (balanced such as Hartmann's, or 0.9% saline), 250 mL ideally over 10 to 15 minutes, repeat to 1,000 mL total with reassessment, then senior advice. Vasopressors after discussion with critical care, possibly peripherally. No response within 1 hour: senior decision maker attends, critical care involved. Medium risk with lactate over 2 mmol/L or AKI: treat as high risk; otherwise review within 1 hour and consider deferring antibiotics up to 3 hours (low risk up to 6 hours).", source: "nice-ng253", locator: "Recommendations 1.6.1 to 1.6.5, 1.8.1 to 1.8.9, 1.8.11, 1.8.15 to 1.8.23", review: "unreviewed" },
    { id: "HAEM-DIC-020", text: "Clotting screen with fibrinogen and D-dimer repeated serially, treatment of the underlying cause as the priority, major haemorrhage protocol, platelets, fresh frozen plasma and cryoprecipitate for bleeding or procedures and not for results alone, immediate all-trans retinoic acid in suspected acute promyelocytic leukaemia, heparin where thrombosis dominates on specialist advice, and avoidance of tranexamic acid. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
