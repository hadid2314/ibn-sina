import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Coagulation disorders: haemophilia, von Willebrand disease, thrombophilia, and clotting failure from illness or medicines.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; investigation and management points are flagged
 * as unchecked. Disseminated intravascular coagulation has its own page.
 */
export const coagulationDisorders: TopicPage = {
  slug: "coagulation-disorders",
  vignette: {
    text:
      "A 19-year-old woman bled for two days after a wisdom tooth was removed. Her periods have been heavy since they began and she has frequent nosebleeds. Her mother had a hysterectomy for heavy bleeding. She takes no medicines. Platelet count and prothrombin time are normal; the activated partial thromboplastin time is slightly prolonged.",
    question: "Which step of clot formation is failing, and why is one clotting time long when the platelet count is normal?",
    reveal:
      "Von Willebrand disease. Von Willebrand factor glues platelets to damaged vessel wall and carries factor VIII in the blood. With too little of it, platelets are present but cannot stick, giving bleeding from mucosal surfaces, and factor VIII falls enough to lengthen the activated partial thromboplastin time. Tranexamic acid and desmopressin cover most minor bleeds and procedures.",
  },
  summary: {
    beginner:
      "Blood clots in two stages: platelets plug the hole, then clotting proteins weave a mesh to hold the plug. Some people inherit a shortage of one protein and bleed too easily. Illness and medicines such as warfarin can do the same. A few people have the opposite problem and clot too readily.",
    student:
      "Von Willebrand disease (VWD) is the commonest inherited bleeding disorder, usually autosomal dominant: mucosal bleeding, normal platelet count, normal or prolonged activated partial thromboplastin time (APTT). Haemophilia A (factor VIII) and B (factor IX) are X-linked recessive: joint and muscle bleeds in boys, prolonged APTT with normal prothrombin time (PT). Acquired causes: vitamin K deficiency and warfarin (prolonged PT), liver disease, heparin, direct oral anticoagulants (DOACs). Thrombophilia is a tendency to venous thrombosis: factor V Leiden, the prothrombin gene variant, deficiency of antithrombin, protein C or protein S, and the acquired antiphospholipid syndrome. Treat bleeding by replacing what is missing or reversing the medicine; avoid intramuscular injections and non-steroidal anti-inflammatory drugs (NSAIDs).",
    advanced:
      "The intrinsic and extrinsic pathway scheme explains laboratory tests but not bleeding in life: factor XII deficiency prolongs the APTT without bleeding, and mild VWD or mild haemophilia can have normal screening tests. In liver disease procoagulant and anticoagulant factors fall together, so a prolonged PT does not reliably predict bleeding. A prolonged APTT that fails to correct on mixing with normal plasma indicates an inhibitor, such as a lupus anticoagulant (which is associated with thrombosis, not bleeding) or acquired haemophilia.",
  },
  normal: {
    beginner: "When a vessel is cut, platelets stick to the edge within seconds. A chain of clotting proteins then makes fibrin threads that bind the plug firmly. Other proteins stop the clot spreading.",
    student:
      "Primary haemostasis: von Willebrand factor (VWF) binds exposed collagen and platelet glycoprotein Ib, and platelets aggregate. Secondary haemostasis: tissue factor with factor VII starts thrombin generation, amplified through factors VIII and IX, converting fibrinogen to fibrin. Factors II, VII, IX and X need vitamin K. Antithrombin, protein C and protein S restrain the process.",
    advanced: "The PT tests factor VII and the common pathway; the APTT tests factors VIII, IX, XI and XII and the common pathway.",
  },
  keyPoints: [
    "Mucosal bleeding with a normal platelet count: think von Willebrand disease.",
    "Joint bleeds in a boy with a prolonged APTT and normal PT: haemophilia.",
    "Prolonged PT: warfarin, vitamin K deficiency or liver disease.",
    "No intramuscular injections, aspirin or NSAIDs in a bleeding disorder.",
    "Test for thrombophilia only when the result will change management.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "An inherited factor defect, or illness or a medicine that impairs clotting",
      why: {
        beginner: "A clotting protein is missing from birth, or something later in life stops the proteins being made or working.",
        student: "Inherited: VWD, haemophilia A and B. Acquired: warfarin, heparin, DOACs, vitamin K deficiency (malabsorption, cholestasis, newborns), liver disease.",
      },
      claims: ["HAEM-COAG-010"],
    },
    {
      id: "vwf",
      kind: "process",
      label: "Von Willebrand factor is low or defective: platelets cannot adhere",
      from: [{ id: "cause", verb: "in von Willebrand disease means", type: "causes" }],
      why: {
        beginner: "The glue that fixes platelets to a damaged vessel is in short supply.",
        student: "Type 1 is a partial quantitative deficiency, type 2 a qualitative defect, type 3 a near-complete absence. Factor VIII falls too because VWF protects it in plasma.",
      },
      claims: ["HAEM-COAG-010"],
    },
    {
      id: "mucosal",
      kind: "symptom",
      label: "Mucosal bleeding: nosebleeds, heavy periods, bleeding after dental work",
      from: [{ id: "vwf", verb: "causes", type: "causes" }],
      why: "Failure of the platelet plug shows at surfaces where small vessels are constantly injured, and bleeding starts immediately after trauma.",
      claims: ["HAEM-COAG-010"],
    },
    {
      id: "factor",
      kind: "process",
      label: "Factor VIII or IX deficient: thrombin generation is too slow",
      from: [{ id: "cause", verb: "in haemophilia means", type: "causes" }],
      predict: "The platelet plug forms normally but no fibrin mesh follows. Will bleeding be immediate or delayed, and superficial or deep?",
      why: {
        beginner: "The first plug forms, but the mesh that should hold it is weak, so bleeding restarts hours later and goes deep.",
        student: "The amplification step fails. Severity follows the factor level: severe disease gives spontaneous bleeds, mild disease bleeds only after trauma or surgery.",
      },
      claims: ["HAEM-COAG-010"],
    },
    {
      id: "joint",
      kind: "sign",
      label: "Haemarthrosis and deep muscle haematoma",
      from: [{ id: "factor", verb: "leads to", type: "causes" }],
      why: "Knees, elbows and ankles are typical. Bleeding is delayed after injury and first shows when a boy starts to crawl and walk.",
      claims: ["HAEM-COAG-010"],
    },
    {
      id: "aptt",
      kind: "lab",
      label: "Prolonged APTT with a normal PT and platelet count",
      from: [
        { id: "factor", verb: "is shown by", type: "reveals" },
        { id: "vwf", verb: "by lowering factor VIII may give", type: "reveals" },
      ],
      why: "Factors VIII and IX lie in the pathway the APTT measures. Specific factor assays and VWF tests give the diagnosis.",
      claims: ["HAEM-COAG-010"],
    },
    {
      id: "pt",
      kind: "lab",
      label: "Prolonged PT from low vitamin K dependent factors",
      from: [{ id: "cause", verb: "with warfarin, vitamin K lack or liver disease gives", type: "reveals" }],
      why: {
        beginner: "Warfarin blocks vitamin K, which the liver needs to finish making several clotting proteins.",
        student: "Factor VII has the shortest half-life, so the PT (reported as the international normalised ratio, INR, for warfarin) lengthens first. Vitamin K corrects deficiency but not synthetic failure of the liver.",
      },
      claims: ["HAEM-COAG-010"],
    },
    {
      id: "damage",
      kind: "complication",
      label: "Chronic joint damage, intracranial haemorrhage, factor inhibitors",
      from: [
        { id: "joint", verb: "when repeated causes", type: "risk" },
        { id: "pt", verb: "when severe risks", type: "risk" },
      ],
      why: "Repeated bleeds destroy cartilage (haemophilic arthropathy). Some people with haemophilia develop antibodies to infused factor, which stop it working.",
      claims: ["HAEM-COAG-010"],
    },
    {
      id: "thrombosis",
      kind: "complication",
      label: "The opposite fault: thrombophilia and venous thrombosis",
      from: [{ id: "cause", verb: "when it removes a natural brake on clotting causes", type: "risk" }],
      why: {
        beginner: "If the proteins that switch clotting off are missing or ignored, clots form in veins too easily.",
        student: "Factor V Leiden resists inactivation by activated protein C. Antithrombin, protein C and protein S deficiencies are rarer and stronger. Antiphospholipid syndrome causes arterial and venous thrombosis and pregnancy loss.",
      },
      claims: ["HAEM-COAG-010"],
    },
  ],
  mindMap: [
    { label: "Inherited bleeding", items: ["Von Willebrand disease", "Haemophilia A (factor VIII)", "Haemophilia B (factor IX)"] },
    { label: "Acquired bleeding", items: ["Warfarin", "Heparin", "Direct oral anticoagulants", "Vitamin K deficiency", "Liver disease", "Acquired haemophilia"] },
    { label: "Thrombophilia", items: ["Factor V Leiden", "Prothrombin gene variant", "Antithrombin deficiency", "Protein C deficiency", "Protein S deficiency", "Antiphospholipid syndrome"] },
    { label: "Tests", items: ["Platelet count", "Prothrombin time", "Activated partial thromboplastin time", "Fibrinogen", "Mixing study", "Factor assays", "VWF antigen and activity"] },
    { label: "Treatments", items: ["Tranexamic acid", "Desmopressin", "Factor concentrate", "Vitamin K", "Prothrombin complex concentrate", "Protamine"] },
  ],
  presentation: {
    symptoms: [
      { text: "Nosebleeds, bleeding gums, heavy menstrual bleeding", node: "mucosal", presents: ["epistaxis-presentation", "abnormal-vaginal-bleeding"] },
      { text: "Prolonged bleeding after dental extraction, surgery or childbirth", node: "mucosal", presents: ["bleeding-postpartum"] },
      { text: "Painful swollen joint after minor injury in a boy", node: "joint", presents: ["joint-pain-swelling-stiffness-acute-and-chronic", "limping-child"] },
      { text: "A relative with a bleeding disorder or unprovoked clots", node: "cause", presents: ["family-history-of-possible-genetic-disorder"] },
      { text: "Bleeding while taking an anticoagulant", node: "pt", presents: ["patient-on-anti-coagulant-therapy"] },
    ],
    signs: [
      { text: "Easy bruising, large bruises after small knocks", node: "factor", presents: ["bruising"] },
      { text: "Warm, tense, tender joint held flexed", node: "joint" },
      { text: "Swollen painful calf from deep vein thrombosis in thrombophilia", node: "thrombosis", presents: ["swollen-limb-s"] },
    ],
    labs: [
      { text: "Haemophilia: prolonged APTT, normal PT, normal platelet count", node: "aptt" },
      { text: "Von Willebrand disease: normal platelet count, APTT normal or prolonged, low VWF", node: "aptt" },
      { text: "Warfarin, vitamin K deficiency, liver disease: prolonged PT", node: "pt" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Bleeding history, family history and medicine review",
        shows: {
          beginner: "Where and when the bleeding happens says which stage of clotting has failed.",
          student: "Mucosal, immediate bleeding suggests a platelet or VWF problem; deep, delayed bleeding suggests a factor deficiency. Ask about anticoagulants, antiplatelets and NSAIDs.",
        },
        node: "cause",
        claims: ["HAEM-COAG-001", "HAEM-COAG-020"],
      },
      { test: "Full blood count, PT, APTT and fibrinogen; liver function", shows: "The pattern of abnormal tests points to the group of causes. Normal screening tests do not exclude a mild disorder.", node: "aptt", claims: ["HAEM-COAG-001", "HAEM-COAG-020"] },
    ],
    confirmatory: [
      { test: "Factor VIII and IX assays; VWF antigen and activity", shows: "The specific deficiency and its severity.", node: "factor", claims: ["HAEM-COAG-020"] },
      { test: "Mixing study", shows: "Correction with normal plasma means a deficiency; failure to correct means an inhibitor.", node: "aptt", claims: ["HAEM-COAG-020"] },
    ],
    definitive: [
      { test: "Genetic testing and carrier testing through a haemophilia centre", shows: "The family variant, for carrier status and planning of pregnancy and delivery.", node: "cause", claims: ["HAEM-COAG-020"] },
      { test: "Thrombophilia screen in selected people", shows: "Considered after unprovoked venous thrombosis only when the result would change treatment; misleading during acute thrombosis or anticoagulation.", node: "thrombosis", claims: ["HAEM-COAG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Major bleeding on warfarin: stop warfarin, give intravenous vitamin K (phytomenadione) and prothrombin complex concentrate", claims: ["HAEM-COAG-020"] },
      { action: "Bleeding in known haemophilia: give factor replacement without waiting for imaging, and contact the haemophilia centre; treat any head injury as a bleed", claims: ["HAEM-COAG-020"] },
      { action: "Bleeding on heparin: stop it and consider protamine; on a DOAC: stop it, note the time of the last dose and use a specific reversal agent where one is available", claims: ["HAEM-COAG-002", "HAEM-COAG-020"] },
    ],
    firstLine: [
      { action: "Von Willebrand disease: tranexamic acid for minor bleeding and heavy periods; desmopressin before procedures in those shown to respond", claims: ["HAEM-COAG-020"] },
      { action: "Avoid intramuscular injections, aspirin and NSAIDs; give vaccines subcutaneously where advised; carry a bleeding disorder card", claims: ["HAEM-COAG-020"] },
    ],
    definitive: [
      { action: "Severe haemophilia: regular prophylaxis with factor concentrate or, in haemophilia A, a non-factor agent such as emicizumab, managed by a haemophilia comprehensive care centre", claims: ["HAEM-COAG-020"] },
      { action: "Vitamin K deficiency: replace vitamin K and treat the cause", claims: ["HAEM-COAG-020"] },
    ],
    escalation: [
      { action: "Inhibitors, surgery, pregnancy and delivery in a carrier or affected woman: plan with the haemophilia centre in advance", claims: ["HAEM-COAG-020"] },
      { action: "Thrombophilia with venous thrombosis: anticoagulate as for any venous thrombosis; the duration is decided on whether the clot was provoked and on bleeding risk", claims: ["HAEM-COAG-020"] },
    ],
  },
  reasoning: [
    { answer: "Platelets held by von Willebrand factor form a plug; the clotting cascade reinforces it with fibrin; natural anticoagulants limit it." },
    { answer: "A missing factor, a blocked vitamin K cycle or a failing liver weakens the clot; a lost brake makes clots too easily." },
    { answer: "Mucosal bleeding when platelets cannot stick; deep joint and muscle bleeds when fibrin is slow; venous thrombosis in thrombophilia." },
    { answer: "Bleeding out of proportion to the injury, often with a family history, or bleeding on an anticoagulant." },
    { answer: "Thrombocytopenia, platelet function disorders, non-accidental injury in a child, vasculitis, connective tissue disorders and scurvy." },
    { answer: "Head injury, airway or neck swelling, compartment syndrome, gastrointestinal bleeding, or any major bleed on an anticoagulant." },
    { answer: "Identify the failed step, then replace the factor, release it with desmopressin, stabilise the clot with tranexamic acid or reverse the medicine." },
    { answer: "An inhibitor makes factor replacement ineffective and needs bypassing agents; a prolonged PT that does not correct with vitamin K points to liver disease." },
  ],
  twist: {
    change: "The patient is instead an 11-month-old boy with a swollen knee after pulling himself up to stand. His mother's brother has a bleeding problem. The APTT is markedly prolonged.",
    consequence: "Joint bleeding in a boy with an affected maternal uncle is X-linked haemophilia, not von Willebrand disease. He needs factor assays, factor replacement and referral to a haemophilia centre; non-accidental injury should also have been considered.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why von Willebrand disease can prolong the APTT although von Willebrand factor is not a clotting factor in the cascade.",
      prompt: "What does von Willebrand factor carry?",
      keyPoints: ["VWF binds and protects factor VIII", "Low VWF shortens factor VIII survival", "Factor VIII level falls", "APTT measures factor VIII"],
      model: "Von Willebrand factor carries factor VIII in plasma and protects it from breakdown. When VWF is low, factor VIII is cleared faster and its level falls. The APTT depends on factor VIII, so it lengthens when the fall is large enough.",
      rule: "VWF is the glue for platelets and the carrier for factor VIII.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old man on warfarin for a mechanical heart valve vomits fresh blood and is hypotensive. His INR is far above the target range.",
      prompt: "How is the anticoagulation reversed?",
      keyPoints: ["Stop warfarin", "Intravenous vitamin K", "Prothrombin complex concentrate", "Resuscitate and arrange endoscopy"],
      model: "Stop warfarin and give intravenous vitamin K with prothrombin complex concentrate, which replaces factors II, VII, IX and X immediately while vitamin K restores synthesis over hours. Resuscitate and arrange endoscopy. Restarting anticoagulation is a later specialist decision.",
      answerLabel: "Vitamin K plus prothrombin complex concentrate",
      rule: "Major bleed on warfarin: vitamin K and factor concentrate together.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 3-year-old boy has recurrent swollen knees after minor falls. Platelet count and PT are normal; APTT is prolonged.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Haemophilia A", why: "Correct. Deep bleeds in a boy with an isolated prolonged APTT; factor VIII deficiency is the commoner type." },
        { text: "Immune thrombocytopenia", why: "The platelet count is normal and joint bleeds are not typical.", errorType: "reading" },
        { text: "Vitamin K deficiency", why: "Would prolong the PT.", errorType: "mechanism" },
        { text: "Factor V Leiden", why: "Causes thrombosis, not bleeding.", errorType: "knowledge" },
        { text: "Disseminated intravascular coagulation", why: "Would lower platelets and fibrinogen in an unwell child.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Haemarthrosis is the hallmark of haemophilia. Factor assays separate A from B.",
      rule: "Boy, joint bleed, long APTT: haemophilia.",
    },
    q4: {
      kind: "management",
      stem: "A woman with type 1 von Willebrand disease, known to respond to desmopressin, needs a dental extraction.",
      lead: "Which is the most appropriate cover?",
      options: [
        { text: "Desmopressin with tranexamic acid", why: "Correct. Desmopressin releases stored VWF and factor VIII; tranexamic acid stabilises the clot." },
        { text: "Vitamin K", why: "VWF is not vitamin K dependent.", errorType: "mechanism" },
        { text: "Platelet transfusion", why: "Platelet numbers are normal; the defect is in plasma.", errorType: "mechanism" },
        { text: "Protamine", why: "Reverses heparin.", errorType: "knowledge" },
        { text: "Ibuprofen for pain with no other cover", why: "NSAIDs impair platelet function and worsen bleeding.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Desmopressin releases VWF from endothelial stores, so it helps type 1 disease but not type 3, where there is none to release.",
      rule: "Type 1 VWD: desmopressin and tranexamic acid.",
    },
    q5: {
      kind: "investigation",
      stem: "A 30-year-old woman has a deep vein thrombosis two weeks after a leg fracture was put in a cast. She asks to be tested for a clotting tendency.",
      lead: "What is the most appropriate advice?",
      options: [
        { text: "Testing is not routinely needed after a clearly provoked thrombosis", why: "Correct. The result would not change her treatment." },
        { text: "Send a full thrombophilia screen today", why: "Acute thrombosis and anticoagulants distort the results, and the clot was provoked.", errorType: "application" },
        { text: "Test all her children at once", why: "Not indicated on this history.", errorType: "application" },
        { text: "Stop anticoagulation until the tests are back", why: "Leaves a thrombosis untreated.", errorType: "sequencing" },
        { text: "Lifelong anticoagulation regardless of results", why: "A provoked clot is usually treated for a limited period.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Thrombophilia testing is reserved for cases where it will alter management, such as some unprovoked events.",
      rule: "Test for thrombophilia only if it changes the plan.",
    },
  },
  levels: {
    "An inherited factor defect, or illness or a medicine that impairs clotting": { beginner: "A clotting protein is missing or blocked" },
    "Von Willebrand factor is low or defective: platelets cannot adhere": { beginner: "Platelets cannot stick" },
    "Mucosal bleeding: nosebleeds, heavy periods, bleeding after dental work": { beginner: "Nosebleeds, heavy periods, bleeding gums" },
    "Factor VIII or IX deficient: thrombin generation is too slow": { beginner: "The fibrin mesh forms too slowly" },
    "Haemarthrosis and deep muscle haematoma": { beginner: "Bleeding into joints and muscles" },
    "Prolonged APTT with a normal PT and platelet count": { beginner: "One clotting test is slow" },
    "Prolonged PT from low vitamin K dependent factors": { beginner: "The other clotting test is slow" },
    "Chronic joint damage, intracranial haemorrhage, factor inhibitors": { beginner: "Damaged joints or a bleed in the head" },
    "The opposite fault: thrombophilia and venous thrombosis": { beginner: "Some people clot too easily instead" },
  },
  enquiry: {
    opening: "Haemophilia is caused by a single faulty gene whose product is needed only in small amounts, which makes it an obvious target for gene therapy.",
    questions: [
      {
        question: "Can adding a working gene cure haemophilia?",
        status: "emerging",
        answer: {
          beginner: "A harmless virus can carry a working copy of the gene to the liver, which then makes the missing clotting protein. It has worked for some people, but nobody yet knows how long the effect lasts.",
          student: "Adeno-associated virus vectors deliver a factor VIII or IX gene to hepatocytes. Factor levels rise enough in many recipients to stop regular prophylaxis. Pre-existing antibodies to the vector exclude some people, and liver enzyme rises may need steroids.",
          advanced: "Expression appears more durable for factor IX than for factor VIII, where levels have tended to decline over years. Because the vector does not integrate reliably, the approach is unsuited to the growing liver of a child, and re-dosing is blocked by antibodies to the vector.",
        },
        discriminate: "Long-term follow-up of factor levels and bleed rates in treated people, compared with modern prophylaxis, will show whether this is a cure or a long remission.",
        limits: "Follow-up is short relative to a lifetime, and access, cost and long-term liver safety are unresolved.",
        claims: ["HAEM-COAG-010"],
      },
    ],
  },
  sources: [S.cksAnticoag, S.cksBruising, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-COAG-010", text: "Primary and secondary haemostasis, the roles of von Willebrand factor and factors VIII and IX, vitamin K dependent factors, inheritance and clinical patterns of von Willebrand disease and haemophilia, what the PT and APTT measure, mixing studies, inherited and acquired thrombophilias, haemophilic arthropathy and inhibitors, and the outline of gene therapy. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-COAG-001", text: "Causes of easy bruising: trauma (accidental or non-accidental), vascular fragility, platelet disorders (ITP, aplastic anaemia, haematological malignancy), coagulation disorders (haemophilia, von Willebrand disease, vitamin K deficiency) and drugs (corticosteroids, antiplatelets, anticoagulants, NSAIDs); a bleeding disorder does not exclude non-accidental injury. Ask about trauma, mucocutaneous or prolonged bleeding, medicines, alcohol and family history; judge the pattern against age, mobility and explanation. Adults: FBC and film, coagulation screen, liver, renal and thyroid function; children: FBC, film and coagulation screen. Normal results do not exclude mild disorders. Emergency department for significant or progressive bleeding; immediate referral to social care or police for suspected abuse; immediate assessment for leukaemia in children with unexplained petechiae, hepatosplenomegaly or a suggestive FBC, and in adults with a suggestive FBC; periorbital bruising with an abdominal mass or organomegaly in a child: assessment within 48 hours for neuroblastoma. Refer to haematology for thrombocytopenia, an abnormal coagulation screen, or a suspected disorder despite normal results.", source: "nice-cks-bruising", locator: "Summary", review: "unreviewed" },
    { id: "HAEM-COAG-002", text: "UK oral anticoagulants: warfarin (a vitamin K antagonist inhibiting factors II, VII, IX and X and proteins C and S) and the DOACs apixaban, edoxaban and rivaroxaban (direct reversible factor Xa inhibitors) and dabigatran (direct thrombin inhibitor). DOACs are licensed for stroke prevention in non-valvular AF with at least one risk factor and for treatment and secondary prevention of DVT and PE. Bleeding is the commonest adverse effect. Warfarin, apixaban, dabigatran and rivaroxaban have antidotes; edoxaban currently has none. DOACs need no INR monitoring but do need regular review of treatment, bleeding, thromboembolic events and information.", source: "nice-cks-anticoagulation-oral", locator: "Summary", review: "unreviewed" },
    { id: "HAEM-COAG-020", text: "Bleeding history and screening tests, factor and VWF assays, selective thrombophilia testing, reversal of warfarin with vitamin K and prothrombin complex concentrate, protamine for heparin and specific reversal agents for DOACs, immediate factor replacement in haemophilia, tranexamic acid and desmopressin in von Willebrand disease, avoidance of intramuscular injections and NSAIDs, prophylaxis including emicizumab through haemophilia centres, and anticoagulation for thrombosis in thrombophilia. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
