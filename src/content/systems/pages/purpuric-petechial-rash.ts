import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Purpuric and petechial rash: how blood leaks into the skin when platelets are low or dysfunctional, clotting fails,
 * vessel walls are inflamed or damaged, or pressure rises, and how to recognise the emergencies (meningococcal sepsis,
 * acute leukaemia, disseminated intravascular coagulation) in the first hour. Teaching draft, not clinically reviewed.
 * Investigation and management points come from general UK teaching and have not yet been checked against UK guidance.
 */
export const purpuricPetechialRash: TopicPage = {
  slug: "purpuric-petechial-rash",
  vignette: {
    text:
      "A 17-year-old student is brought to the emergency department by her flatmate. She became unwell 12 hours ago with fever, vomiting and aching legs, and now has cold hands and feet. There are scattered dark red spots on her trunk and legs that do not fade when a glass is pressed on them. Temperature 39.1 °C, heart rate 132 per minute, blood pressure 92/54 mmHg, capillary refill time 4 seconds.",
    question: "What is the most likely cause, and what must be done first?",
    reveal:
      "Meningococcal sepsis (invasive meningococcal disease). Bacterial endotoxin damages small vessels and triggers widespread coagulation, so blood leaks into the skin as a non-blanching rash, and septic shock develops quickly; leg pain and cold peripheries are early signs. Give intravenous antibiotics (a third-generation cephalosporin such as ceftriaxone) immediately, after blood cultures only if they do not delay treatment, start fluid resuscitation and call senior and critical care help. Do not wait for blood results or a lumbar puncture.",
  },
  summary: {
    beginner:
      "Purpura and petechiae are small purple or red spots caused by bleeding into the skin. Unlike most rashes, they do not fade when pressed with a glass. They happen when there are too few platelets, when blood cannot clot, when small blood vessels are inflamed or damaged, or after straining. A non-fading rash in someone with a fever is an emergency until proved otherwise, because it can be meningococcal infection.",
    student:
      "Petechiae are pinpoint non-blanching haemorrhages; purpura are larger; ecchymoses are bruises. Causes: thrombocytopenia (immune thrombocytopenia (ITP), acute leukaemia, aplastic anaemia, disseminated intravascular coagulation (DIC), drugs, haemolytic uraemic syndrome, thrombotic thrombocytopenic purpura (TTP)); platelet dysfunction and coagulation disorders; vasculitis (immunoglobulin A (IgA) vasculitis, other small-vessel vasculitis), giving palpable purpura; infection (meningococcal and other sepsis, endocarditis); and mechanical or structural causes (straining in the superior vena cava distribution, senile purpura, steroids, scurvy). Fever with a non-blanching rash means sepsis assessment and immediate antibiotics. Every unexplained petechial rash needs an urgent full blood count (FBC), blood film and clotting screen.",
    advanced:
      "Palpable purpura indicates leukocytoclastic inflammation of the vessel wall rather than simple bleeding. In meningococcal disease, endotoxin activates endothelium and tissue factor and suppresses the protein C pathway, so microvascular thrombosis and bleeding coexist, and purpura fulminans can lead to tissue necrosis. Isolated thrombocytopenia in a well child after a viral illness usually reflects ITP, but leukaemia must be excluded by a blood film. Petechiae above the nipple line after coughing or vomiting in a well child are reassuring only when the child is afebrile and well.",
  },
  normal: {
    beginner: "When a tiny blood vessel is damaged, platelets plug the gap and clotting proteins seal it, so no blood leaks into the skin.",
    student:
      "Primary haemostasis (platelet adhesion via von Willebrand factor and aggregation) plugs small vessel leaks; secondary haemostasis (coagulation cascade) stabilises the plug with fibrin. Intact endothelium and supporting collagen keep red cells inside capillaries.",
    advanced: "Petechiae typically reflect failure of primary haemostasis or capillary integrity; large bruises and haemarthroses reflect coagulation factor deficiencies.",
  },
  keyPoints: [
    "Fever plus a non-blanching rash: assume meningococcal sepsis and give antibiotics immediately.",
    "Unexplained petechiae or purpura: urgent FBC, blood film and clotting screen.",
    "Palpable purpura on the legs and buttocks with abdominal or joint pain: think IgA vasculitis; check urine and blood pressure.",
    "Petechiae with pallor, fatigue, bone pain or lymphadenopathy: think acute leukaemia.",
    "Unexplained bruising or petechiae in a child: consider non-accidental injury as well as blood disorders.",
  ],
  mechanism: [
    {
      id: "haemostasis",
      kind: "trigger",
      label: "Platelets, clotting factors and intact vessel walls keep blood in capillaries",
      why: {
        beginner: "Blood stays inside tiny vessels because of healthy vessel walls, platelets and clotting proteins; if one fails, blood leaks into the skin.",
        student: "Non-blanching lesions arise when red cells leave vessels: too few or poorly functioning platelets, failed coagulation, inflamed or damaged vessel walls, or raised venous pressure.",
      },
      claims: ["SKP-PPR-010"],
    },
    {
      id: "platelets",
      kind: "process",
      label: "Platelets are destroyed, consumed or not produced (thrombocytopenia)",
      from: [{ id: "haemostasis", verb: "fails when", type: "causes" }],
      why: {
        beginner: "Without enough platelets, tiny leaks are not plugged and pinpoint spots appear.",
        student: "Destruction: ITP, often after a viral infection in children; drugs. Consumption: DIC, haemolytic uraemic syndrome, TTP. Underproduction: acute leukaemia, aplastic anaemia, marrow infiltration, chemotherapy.",
      },
      claims: ["SKP-PPR-010"],
    },
    {
      id: "sepsis",
      kind: "process",
      label: "Endotoxin damages endothelium and triggers DIC (meningococcal sepsis)",
      from: [{ id: "haemostasis", verb: "is overwhelmed when", type: "causes" }],
      predict: "Why can the rash of meningococcal sepsis start as a blanching rash?",
      why: {
        beginner: "In a severe blood infection, germ toxins damage blood vessels and use up clotting factors, so the person both clots and bleeds.",
        student: "Neisseria meningitidis endotoxin activates endothelium and tissue factor, causing microvascular thrombosis, consumption of platelets and factors, and capillary leak, with septic shock.",
      },
      claims: ["SKP-PPR-010"],
    },
    {
      id: "vasculitis",
      kind: "process",
      label: "Immune complexes inflame small vessel walls (IgA vasculitis)",
      from: [{ id: "haemostasis", verb: "is breached when", type: "causes" }],
      why: {
        beginner: "Inflamed blood vessel walls leak, giving raised spots that can be felt, often on the legs and buttocks.",
        student: "IgA-containing immune complexes deposit in small vessels of skin, gut, joints and kidneys. Typically a child after an upper respiratory infection, with palpable purpura, arthralgia, abdominal pain and haematuria; platelet count is normal.",
      },
      claims: ["SKP-PPR-010"],
    },
    {
      id: "mechanical",
      kind: "process",
      label: "Raised venous pressure or weak support tissue (straining, age, steroids, scurvy)",
      from: [{ id: "haemostasis", verb: "is bypassed when", type: "causes" }],
      why: {
        beginner: "Coughing hard, vomiting or fragile skin in older people can make tiny vessels burst even when blood clotting is normal.",
        student: "Coughing or vomiting gives petechiae in the superior vena cava distribution; senile purpura and corticosteroid use reflect thin dermal collagen; scurvy causes perifollicular haemorrhage. Non-accidental injury produces patterned petechiae and bruises.",
      },
      claims: ["SKP-PPR-010"],
    },
    {
      id: "rash",
      kind: "sign",
      label: "Non-blanching spots: flat, palpable or spreading, with or without fever",
      from: [
        { id: "platelets", verb: "shows as flat petechiae in", type: "reveals" },
        { id: "vasculitis", verb: "shows as palpable purpura in", type: "reveals" },
        { id: "sepsis", verb: "shows as spreading purpura in", type: "reveals" },
      ],
      why: "The glass test separates non-blanching from blanching rashes. Flat petechiae with mucosal bleeding suggest low platelets; palpable purpura on dependent areas suggests vasculitis; rapidly spreading purpura with fever and shock suggests sepsis. Check the whole body, including soles, conjunctivae and palate.",
      claims: ["SKP-PPR-010"],
    },
    {
      id: "fbc",
      kind: "lab",
      label: "Low platelets, abnormal film or clotting; raised inflammatory markers",
      from: [
        { id: "platelets", verb: "is shown by", type: "reveals" },
        { id: "sepsis", verb: "is shown by", type: "reveals" },
      ],
      why: "Isolated low platelets with a normal film suggests ITP; blasts or pancytopenia suggest leukaemia; low platelets with prolonged clotting, low fibrinogen and raised D-dimer suggest DIC; fragmented red cells suggest haemolytic uraemic syndrome or TTP; a normal platelet count points to vessel causes.",
      claims: ["SKP-PPR-020"],
    },
    {
      id: "danger",
      kind: "complication",
      label: "Septic shock, purpura fulminans and serious haemorrhage",
      from: [
        { id: "sepsis", verb: "can cause", type: "risk" },
        { id: "platelets", verb: "can cause", type: "risk" },
        { id: "vasculitis", verb: "can cause", type: "risk" },
      ],
      why: "Meningococcal sepsis can kill within hours and cause limb loss. Severe thrombocytopenia risks intracranial and gastrointestinal haemorrhage. IgA vasculitis can cause intussusception and nephritis.",
      claims: ["SKP-PPR-010"],
    },
  ],
  mindMap: [
    { label: "Low platelets", items: ["Immune thrombocytopenia", "Acute leukaemia", "Aplastic anaemia", "DIC", "Haemolytic uraemic syndrome", "TTP", "Drug-induced"] },
    { label: "Clotting and platelet function", items: ["Anticoagulants and antiplatelets", "Liver disease", "Haemophilia and von Willebrand disease"] },
    { label: "Infection", items: ["Meningococcal sepsis", "Other bacterial sepsis", "Infective endocarditis", "Viral infections"] },
    { label: "Vessel wall", items: ["IgA vasculitis", "ANCA-associated and other small-vessel vasculitis", "Senile purpura", "Corticosteroids", "Scurvy"] },
    { label: "Mechanical and safeguarding", items: ["Coughing or vomiting (SVC distribution)", "Non-accidental injury"] },
    { label: "Red flags", items: ["Fever", "Unwell, drowsy or shocked", "Spreading rash", "Pallor, bone pain, lymphadenopathy, hepatosplenomegaly", "Mucosal or other bleeding", "Inconsistent story in a child"] },
    { label: "Key tests", items: ["FBC and blood film", "Clotting screen and fibrinogen", "Blood cultures and meningococcal PCR", "CRP and lactate", "U&E and urinalysis", "Blood pressure"] },
  ],
  presentation: {
    symptoms: [
      { text: "Fever, vomiting, limb pain, cold hands and feet, drowsiness", node: "sepsis", presents: ["fever", "the-sick-child", "vomiting"] },
      { text: "Headache, neck stiffness and photophobia", node: "sepsis", presents: ["headache", "neck-pain-stiffness"] },
      { text: "Tiredness, pallor, bone pain, recurrent infection, nosebleeds or gum bleeding", node: "platelets", presents: ["fatigue", "bone-pain", "epistaxis-presentation", "bruising"] },
      { text: "A well child with spots a week or two after a viral illness", node: "platelets" },
      { text: "Rash on legs and buttocks with joint and abdominal pain", node: "vasculitis", presents: ["joint-pain-swelling-stiffness-acute-and-chronic", "abdominal-pain"] },
      { text: "Bout of coughing or vomiting before spots appeared on the face and neck", node: "mechanical" },
    ],
    signs: [
      { text: "Non-blanching rash on the glass test; extent and spread", node: "rash" },
      { text: "Tachycardia, prolonged capillary refill, hypotension (a late sign in children)", node: "danger", presents: ["shock-presentation"] },
      { text: "Palpable purpura over dependent areas; raised blood pressure", node: "rash", presents: ["high-blood-pressure"] },
      { text: "Lymphadenopathy, hepatosplenomegaly, pallor", node: "platelets", presents: ["lymphadenopathy", "organomegaly"] },
      { text: "Patterned petechiae or bruising inconsistent with the history", node: "mechanical", presents: ["child-abuse-and-neglect"] },
    ],
    labs: [
      { text: "Low platelets; blasts or pancytopenia on the film", node: "fbc", claims: ["SKP-PPR-020"] },
      { text: "Prolonged clotting, low fibrinogen, raised D-dimer (DIC)", node: "fbc", claims: ["SKP-PPR-020"] },
      { text: "Haematuria and proteinuria on urinalysis in IgA vasculitis", node: "vasculitis", presents: ["haematuria"], claims: ["SKP-PPR-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ABCDE assessment, observations and the glass test; examine the whole skin",
        shows: {
          beginner: "Checks whether the person is seriously ill and whether the spots fade when pressed.",
          student: "Identifies sepsis and shock first; confirms the rash is non-blanching and records its distribution and spread.",
        },
        node: "rash",
        claims: ["SKP-PPR-020"],
      },
      { test: "Urgent FBC and blood film, clotting screen with fibrinogen", shows: "Thrombocytopenia, leukaemia, DIC or a normal count pointing to vessel causes.", node: "fbc", claims: ["SKP-PPR-020"] },
      { test: "If febrile: blood cultures, meningococcal PCR, CRP, lactate, blood gas, glucose, U&E", shows: "Sepsis severity and the organism; cultures must not delay antibiotics.", node: "sepsis", claims: ["SKP-PPR-020"] },
    ],
    confirmatory: [
      { test: "Urinalysis and blood pressure", shows: "Renal involvement in IgA vasculitis; haemolytic uraemic syndrome.", node: "vasculitis", claims: ["SKP-PPR-020"] },
      { test: "Lumbar puncture when safe, if meningitis suspected", shows: "Bacterial meningitis; deferred in shock, coagulopathy or raised intracranial pressure.", node: "sepsis", claims: ["SKP-PPR-001", "SKP-PPR-020"] },
    ],
    definitive: [
      { test: "Bone marrow examination by haematology", shows: "Acute leukaemia, aplasia or infiltration when the film or count is unexplained.", node: "platelets", claims: ["SKP-PPR-020"] },
      { test: "Skin or renal biopsy", shows: "Small-vessel vasculitis with IgA deposition; renal involvement.", node: "vasculitis", claims: ["SKP-PPR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Fever with non-blanching rash: give IV or IM antibiotics immediately (ceftriaxone in hospital; benzylpenicillin before transfer if in primary care and it will not delay transfer); do not wait for tests", claims: ["SKP-PPR-001", "SKP-PPR-020"] },
      { action: "ABCDE resuscitation: high-flow oxygen, fluid boluses for shock, senior and critical care involvement", claims: ["SKP-PPR-020"] },
      { action: "Notify suspected meningococcal disease to public health urgently so close contacts can be offered prophylaxis", claims: ["SKP-PPR-020"] },
    ],
    firstLine: [
      { action: "Afebrile, unexplained petechiae: same-day FBC and film; urgent haematology referral if abnormal, especially with features of leukaemia", claims: ["SKP-PPR-020"] },
      { action: "ITP in a well child with no or minor bleeding: observation and advice to avoid contact sports; treatment if significant bleeding, under haematology", claims: ["SKP-PPR-020"] },
      { action: "IgA vasculitis: supportive care with analgesia; serial urinalysis and blood pressure monitoring for nephritis", claims: ["SKP-PPR-020"] },
    ],
    definitive: [
      { action: "DIC: treat the cause, with blood product support guided by bleeding and results; TTP: urgent plasma exchange under haematology", claims: ["SKP-PPR-020"] },
      { action: "Acute leukaemia: urgent haematology admission for diagnosis and treatment", claims: ["SKP-PPR-020"] },
      { action: "Stop culprit drugs; review anticoagulants and antiplatelets", claims: ["SKP-PPR-020"] },
    ],
    escalation: [
      { action: "Shock or deterioration: critical care. Abnormal blood film or severe thrombocytopenia: haematology the same day. Nephritis: paediatric or adult nephrology. Concern about the story in a child: safeguarding referral following local procedures", claims: ["SKP-PPR-020"] },
    ],
  },
  reasoning: [
    { answer: "Intact endothelium, platelets and clotting factors keep red cells inside capillaries; platelets plug small leaks." },
    { answer: "Platelets are destroyed, consumed or not made; clotting fails; vessel walls are inflamed or damaged; or venous pressure rises." },
    { answer: "Bleeding into the skin and elsewhere; sepsis with shock and DIC; organ involvement such as nephritis or intussusception." },
    { answer: "A non-blanching rash; fever and systemic illness; bleeding elsewhere; pallor, bone pain or lymphadenopathy; joint and abdominal pain." },
    { answer: "Most dangerous first: meningococcal and other sepsis, acute leukaemia, DIC, TTP and haemolytic uraemic syndrome, non-accidental injury. More common: ITP, IgA vasculitis, mechanical petechiae, senile and steroid purpura, anticoagulants." },
    { answer: "Fever, an unwell or shocked patient, a spreading rash, pallor with bone pain or organomegaly, mucosal bleeding, an inconsistent history." },
    { answer: "Treat suspected sepsis first with immediate antibiotics and resuscitation; then FBC, film and clotting decide between platelet, clotting and vessel causes." },
    { answer: "Fever and shock mean antibiotics and critical care; an abnormal film means haematology; normal platelets with palpable purpura mean vasculitis work-up; concern about the story means safeguarding." },
  ],
  twist: {
    change: "A 4-year-old boy is well and afebrile, with a palpable purpuric rash on his buttocks and legs, swollen ankles and colicky abdominal pain 2 weeks after a cold. Platelet count is normal.",
    consequence: "IgA vasculitis becomes likely. Check blood pressure and urinalysis, give analgesia, watch for intussusception, and arrange follow-up urine and blood pressure checks for nephritis.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a petechial rash does not fade when a glass is pressed on it, whereas a viral rash does.",
      prompt: "Where are the red cells in each case?",
      keyPoints: ["Blanching rash is vasodilatation", "Pressure empties the dilated vessels", "Petechiae are red cells outside vessels", "Pressure cannot push them away", "So they stay visible"],
      model: "A blanching rash is caused by dilated capillaries full of blood; pressing the skin squeezes the blood out and the colour fades. Petechiae and purpura are red cells that have leaked out of vessels into the dermis, so pressure cannot move them and the colour stays.",
      rule: "Blood outside the vessel does not blanch.",
    },
    q2: {
      kind: "recognition",
      stem: "A 3-year-old girl has had a fever for 8 hours. She is drowsy, with cold feet, a capillary refill of 4 seconds and a few non-blanching spots on her legs.",
      prompt: "What is the diagnosis to assume, and the first treatment?",
      keyPoints: ["Fever", "Non-blanching rash", "Signs of shock", "Meningococcal sepsis", "Immediate IV antibiotics and fluid resuscitation"],
      model: "Meningococcal sepsis until proved otherwise. Give IV ceftriaxone immediately (IO access if IV access fails), resuscitate with fluid boluses and oxygen, and involve senior paediatric and critical care teams. Blood cultures if they do not delay antibiotics.",
      answerLabel: "Meningococcal sepsis",
      rule: "Fever plus non-blanching rash: antibiotics now.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 5-year-old boy is well and afebrile, with widespread petechiae and a few bruises 2 weeks after a cough and cold. There is no lymphadenopathy or hepatosplenomegaly. Platelets are very low; haemoglobin and white cell count are normal and the blood film shows no abnormal cells.",
      lead: "What is the most likely diagnosis?",
      options: [
        { text: "Immune thrombocytopenia", why: "Correct. Isolated thrombocytopenia in a well child after a viral illness, with a normal film." },
        { text: "Acute lymphoblastic leukaemia", why: "Would usually show anaemia, abnormal white cells or blasts, often with organomegaly.", errorType: "discrimination" },
        { text: "Meningococcal sepsis", why: "He is afebrile and well.", errorType: "reading" },
        { text: "IgA vasculitis", why: "Platelets are normal in IgA vasculitis, and the purpura is palpable.", errorType: "discrimination" },
        { text: "Haemophilia A", why: "Causes joint and muscle bleeds, with a normal platelet count.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "ITP in children is usually self-limiting; a blood film reviewed by haematology is needed to exclude leukaemia.",
      rule: "Well child, low platelets only, normal film: ITP.",
    },
    q4: {
      kind: "investigation",
      stem: "A 68-year-old man has 2 weeks of tiredness, gum bleeding and petechiae on his legs. He is afebrile and pale.",
      lead: "What is the most important first investigation?",
      options: [
        { text: "Urgent FBC and blood film", why: "Correct. Looks for thrombocytopenia, pancytopenia and blasts of acute leukaemia." },
        { text: "Skin biopsy", why: "Not first; the picture suggests a marrow problem.", errorType: "sequencing" },
        { text: "ANCA", why: "For vasculitis, which would usually give palpable purpura with a normal platelet count.", errorType: "discrimination" },
        { text: "Vitamin C level", why: "Scurvy is rare and does not explain pallor and gum bleeding as well.", errorType: "threshold" },
        { text: "Bone marrow biopsy first", why: "Follows an abnormal FBC and film.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Petechiae with pallor and fatigue suggest marrow failure; a same-day FBC and film guide urgent haematology referral.",
      rule: "Spots plus pallor: count and film today.",
    },
    q5: {
      kind: "management",
      stem: "A GP sees a 19-year-old man with fever, a severe headache and a spreading non-blanching rash. Transfer to hospital will take 30 minutes.",
      lead: "What is the most appropriate immediate action?",
      options: [
        { text: "Give parenteral benzylpenicillin and arrange emergency transfer", why: "Correct. Suspected meningococcal disease in primary care: antibiotics as long as they do not delay transfer." },
        { text: "Send for urgent blood tests and review the results", why: "Delays treatment in a rapidly fatal illness.", errorType: "sequencing" },
        { text: "Oral amoxicillin and review tomorrow", why: "Oral antibiotics and delay are inappropriate.", errorType: "application" },
        { text: "Arrange outpatient lumbar puncture", why: "Not appropriate; urgent hospital treatment is needed.", errorType: "sequencing" },
        { text: "Paracetamol and safety-net advice", why: "Misses a medical emergency.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Give parenteral benzylpenicillin in primary care for suspected meningococcal disease unless it would delay transfer, then transfer as an emergency.",
      rule: "Suspect meningococcus: penicillin and blue lights.",
      safetyCritical: true,
    },
  },
  levels: {
    "Platelets, clotting factors and intact vessel walls keep blood in capillaries": { beginner: "Platelets and vessel walls keep blood in" },
    "Platelets are destroyed, consumed or not produced (thrombocytopenia)": { beginner: "Too few platelets" },
    "Endotoxin damages endothelium and triggers DIC (meningococcal sepsis)": { beginner: "Germ toxins damage vessels" },
    "Immune complexes inflame small vessel walls (IgA vasculitis)": { beginner: "Inflamed vessels leak" },
    "Raised venous pressure or weak support tissue (straining, age, steroids, scurvy)": { beginner: "Pressure or fragile skin bursts vessels" },
    "Non-blanching spots: flat, palpable or spreading, with or without fever": { beginner: "Spots that do not fade when pressed" },
    "Low platelets, abnormal film or clotting; raised inflammatory markers": { beginner: "Blood tests show the cause" },
    "Septic shock, purpura fulminans and serious haemorrhage": { beginner: "It can become life-threatening" },
  },
  enquiry: {
    opening: "Two people with similar platelet counts can behave very differently: one has only a few spots, the other bleeds into the brain.",
    questions: [
      {
        question: "Why does the platelet count predict bleeding risk so poorly in immune thrombocytopenia?",
        status: "emerging",
        answer: {
          beginner: "The number of platelets is not the whole story; how well each platelet works also matters.",
          student: "In ITP the remaining platelets are often young and very active, which may protect against bleeding. Age, other medicines, infection and vessel health also change the risk.",
          advanced: "Platelet function testing and immature platelet fraction have been studied as better predictors, and autoantibodies may impair function as well as shorten survival, but no test reliably predicts serious bleeding in an individual.",
        },
        discriminate: "Do measures of platelet function identify patients with ITP who will have serious bleeding, independently of the count?",
        limits: "Serious bleeding is rare, so studies are small and their results vary.",
        claims: ["SKP-PPR-010"],
      },
    ],
  },
  sources: [S.ng240, S.ukGuidance, S.textbook],
  claims: [
    { id: "SKP-PPR-010", text: "Primary and secondary haemostasis and capillary integrity; definitions of petechiae, purpura and ecchymoses; thrombocytopenia from destruction, consumption and underproduction; endotoxin-driven endothelial injury and DIC in meningococcal sepsis; IgA vasculitis and palpable purpura; mechanical, age-related, steroid and scurvy purpura; non-accidental injury; complications including purpura fulminans, haemorrhage, intussusception and nephritis; platelet function and bleeding risk in ITP. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "SKP-PPR-001", text: "Emergency transfer; pre-hospital IV or IM ceftriaxone or benzylpenicillin for strongly suspected meningococcal disease unless it delays transfer, and for meningitis only if transfer is significantly delayed; senior assessment; antibiotics within 1 hour of arrival after bloods and, if safe and not delaying, LP; blood tests including whole-blood PCR and HIV test; throat swab; no routine imaging before LP, imaging criteria and LP contraindications; CSF tests within 4 hours; ceftriaxone (cefotaxime if contraindicated), amoxicillin for Listeria risk, no routine aciclovir; organism-specific durations; IV ceftriaxone 5 days for meningococcal disease; dexamethasone over 3 months, continued only for pneumococcus or Hib; no routine steroids in meningococcal disease.", source: "nice-ng240", locator: "Recommendations 1.2.1 to 1.8.7", review: "unreviewed" },
    { id: "SKP-PPR-020", text: "ABCDE and glass test; urgent FBC, blood film and clotting with fibrinogen; blood cultures, meningococcal PCR, CRP, lactate, gas, glucose and U&E when febrile; urinalysis and blood pressure; deferred lumbar puncture when unsafe; bone marrow and biopsy; immediate parenteral antibiotics for fever with non-blanching rash (ceftriaxone in hospital, benzylpenicillin in primary care if not delaying transfer); resuscitation and critical care; public health notification and contact prophylaxis; same-day haematology for abnormal counts; observation in childhood ITP; supportive care and renal monitoring in IgA vasculitis; DIC and TTP management; stopping culprit drugs; safeguarding referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
