import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Polycythaemia (erythrocytosis): relative, secondary and primary. Teaching draft, not clinically reviewed.
 * Polycythaemia vera is covered in more depth on the myeloproliferative disorders page.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const polycythaemia: TopicPage = {
  slug: "polycythaemia",
  vignette: {
    text:
      "A 57-year-old lorry driver who smokes 30 cigarettes a day is found to have a raised haemoglobin and haematocrit on a routine blood test, confirmed on a repeat. His white cell and platelet counts are normal. He has a body mass index of 38 kg/m2, his wife says he snores loudly and stops breathing at night, and he falls asleep in the daytime. His oxygen saturation is 91% on air. He has no itch and his spleen is not palpable.",
    question: "Is his marrow misbehaving, or is it doing what it has been asked to do?",
    reveal:
      "Secondary polycythaemia from chronic hypoxia. Low oxygen levels from obstructive sleep apnoea, obesity and smoking are sensed by the kidney, which releases more erythropoietin, and a normal marrow responds by making more red cells. Only the red cell line is raised and erythropoietin is not suppressed, which separates this from polycythaemia vera. The treatment is to correct the cause: stopping smoking, weight loss and continuous positive airway pressure, with venesection only in selected cases.",
  },
  summary: {
    beginner:
      "Polycythaemia means the blood has too high a proportion of red cells, which makes it thick. Sometimes the red cells are normal in number and the liquid part of the blood is low, for example with dehydration. Sometimes the body makes extra red cells because it is short of oxygen, as in smokers and people with lung disease. Rarely the bone marrow makes too many on its own. Thick blood raises the risk of clots.",
    student:
      "Polycythaemia (erythrocytosis) is a persistently raised haematocrit, conventionally above 0.52 in men and 0.48 in women. Relative (apparent): red cell mass is normal and plasma volume reduced (dehydration, diuretics, alcohol, obesity, hypertension, smoking). Absolute: red cell mass is raised. Primary absolute: polycythaemia vera (PV), a JAK2-mutated myeloproliferative neoplasm with low erythropoietin (EPO). Secondary absolute: raised EPO, either appropriate to hypoxia (chronic lung disease, obstructive sleep apnoea, cyanotic heart disease, altitude, smoking and carbon monoxide) or inappropriate (renal cell carcinoma, hepatocellular carcinoma, renal cysts, uterine fibroids, cerebellar haemangioblastoma), or exogenous (testosterone, anabolic steroids, EPO misuse). Assess with repeat full blood count, oxygen saturation, JAK2 mutation and serum EPO. Treat the cause; PV is treated with venesection to a haematocrit below 0.45 and low-dose aspirin.",
    advanced:
      "A raised haematocrit increases oxygen content but also viscosity, so oxygen delivery peaks and then falls; in hypoxic lung disease a modest erythrocytosis is compensatory and the benefit of venesection is uncertain, unlike in PV where a haematocrit target is supported by trial evidence. Iron deficiency can hide PV by limiting haemoglobin while the red cell count stays high. Rare inherited causes include high oxygen-affinity haemoglobins and mutations in the oxygen-sensing pathway.",
  },
  normal: {
    beginner: "The kidneys measure how much oxygen the blood is carrying. If it is low they send a hormone to the bone marrow asking for more red cells; when there are enough, the signal falls.",
    student:
      "Peritubular interstitial cells in the renal cortex sense oxygen through hypoxia-inducible factor (HIF) and secrete EPO, which stimulates erythroid progenitors through the EPO receptor and JAK2. Haematocrit is the fraction of blood volume occupied by red cells and so depends on both red cell mass and plasma volume.",
    advanced: "Under normal oxygen tension HIF is hydroxylated and degraded through the von Hippel-Lindau protein; hypoxia stabilises it, switching on the EPO gene.",
  },
  keyPoints: [
    "First decide: relative (low plasma volume) or absolute (raised red cell mass)?",
    "Then: primary (low EPO, JAK2 mutation) or secondary (EPO normal or raised)?",
    "Hypoxia is the commonest secondary cause: check oxygen saturation, smoking and sleep history.",
    "Raised white cells and platelets, itch after bathing or splenomegaly point to polycythaemia vera.",
    "Unexplained erythrocytosis with haematuria or a flank mass: think renal cell carcinoma.",
    "Ask about testosterone and anabolic steroids.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Reduced plasma volume, hypoxia, ectopic EPO or a marrow clone",
      why: {
        beginner: "There are four routes: too little fluid in the blood, too little oxygen, a hormone made in the wrong place, or a faulty marrow.",
        student: "The four mechanisms give relative, hypoxic secondary, EPO-secreting secondary and primary polycythaemia. Exogenous androgens act by stimulating erythropoiesis directly and through EPO.",
      },
      claims: ["HAEM-POLY-010"],
    },
    {
      id: "epo",
      kind: "process",
      label: "Erythropoietin drive rises (secondary) or is bypassed (primary)",
      from: [{ id: "cause", verb: "alters the signal to the marrow, so", type: "causes" }],
      predict: "In which type will the serum erythropoietin be low, and why?",
      why: {
        beginner: "Either the kidneys or a tumour send more of the make-red-cells hormone, or the marrow makes red cells without being asked.",
        student: "Hypoxia stabilises HIF and raises EPO; tumours and cysts secrete EPO autonomously. In PV mutant JAK2 signals without EPO, and the resulting high oxygen delivery suppresses renal EPO.",
      },
      claims: ["HAEM-POLY-010"],
    },
    {
      id: "mass",
      kind: "process",
      label: "Red cell mass increases",
      from: [{ id: "epo", verb: "stimulates erythroid progenitors, so", type: "causes" }],
      why: "Erythroid precursors proliferate and survive, expanding the circulating red cell mass over weeks. In relative polycythaemia this step does not occur: only plasma volume is low.",
      claims: ["HAEM-POLY-010"],
    },
    {
      id: "hct",
      kind: "lab",
      label: "Raised haemoglobin and haematocrit",
      from: [
        { id: "mass", verb: "is measured as", type: "reveals" },
        { id: "cause", verb: "low plasma volume concentrates cells, also giving", type: "causes" },
      ],
      why: {
        beginner: "The blood test shows a higher share of red cells than normal.",
        student: "Haematocrit cannot by itself distinguish raised red cell mass from reduced plasma volume. In secondary causes the white cell and platelet counts are normal.",
      },
      claims: ["HAEM-POLY-010"],
    },
    {
      id: "viscosity",
      kind: "process",
      label: "Blood viscosity rises",
      from: [{ id: "hct", verb: "thickens the blood, so", type: "causes" }],
      why: {
        beginner: "More cells in the same volume make the blood thicker and slower.",
        student: "Viscosity rises disproportionately as haematocrit increases, reducing flow in the microcirculation and raising cardiac work.",
      },
      claims: ["HAEM-POLY-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Headache, dizziness, tinnitus, blurred vision, fatigue",
      from: [{ id: "viscosity", verb: "slows cerebral and retinal flow, felt as", type: "causes" }],
      why: "Hyperviscosity symptoms are non-specific and many people have none.",
      claims: ["HAEM-POLY-010"],
    },
    {
      id: "plethora",
      kind: "sign",
      label: "Plethora; cyanosis if hypoxic",
      from: [{ id: "hct", verb: "fills skin vessels with red cells, seen as", type: "causes" }],
      why: {
        beginner: "The face looks ruddy. If oxygen is low the lips may look blue.",
        student: "Facial plethora and conjunctival suffusion. Cyanosis appears more readily in polycythaemia because more deoxygenated haemoglobin is present for a given saturation.",
      },
      claims: ["HAEM-POLY-010"],
    },
    {
      id: "thrombosis",
      kind: "complication",
      label: "Thrombosis: stroke, myocardial infarction, venous thromboembolism",
      from: [{ id: "viscosity", verb: "with slow flow promotes", type: "risk" }],
      why: {
        beginner: "Thick, slow blood clots more easily in arteries and veins.",
        student: "Risk is greatest and best established in PV, where platelets and leucocytes are also abnormal. In secondary polycythaemia the risk attributable to haematocrit alone is less certain.",
      },
      claims: ["HAEM-POLY-010"],
    },
  ],
  mindMap: [
    { label: "Relative", items: ["Dehydration", "Diuretics", "Alcohol", "Obesity", "Hypertension", "Smoking"] },
    { label: "Secondary: hypoxia", items: ["Chronic obstructive pulmonary disease", "Obstructive sleep apnoea", "Cyanotic heart disease", "High altitude", "Carbon monoxide from smoking"] },
    { label: "Secondary: inappropriate EPO", items: ["Renal cell carcinoma", "Hepatocellular carcinoma", "Renal cysts", "Uterine fibroids", "Cerebellar haemangioblastoma"] },
    { label: "Drugs", items: ["Testosterone", "Anabolic steroids", "Erythropoietin misuse"] },
    { label: "Primary", items: ["Polycythaemia vera", "JAK2 V617F", "Low EPO"] },
    { label: "Tests", items: ["Repeat full blood count", "Oxygen saturation", "JAK2 mutation", "Serum EPO", "Ferritin", "Renal and liver imaging"] },
  ],
  presentation: {
    symptoms: [
      { text: "Often none: a raised haematocrit on a routine test", node: "hct", presents: ["incidental-findings"] },
      { text: "Headache, dizziness, tinnitus, blurred vision", node: "symptoms", presents: ["headache", "dizziness"] },
      { text: "Snoring, witnessed apnoeas, daytime sleepiness; chronic breathlessness and cough", node: "cause", presents: ["snoring", "breathlessness"] },
      { text: "Itch after a hot bath, suggesting polycythaemia vera", node: "epo", presents: ["pruritus"] },
      { text: "Haematuria or loin pain, suggesting a renal tumour", node: "cause", presents: ["haematuria"] },
    ],
    signs: [
      { text: "Plethoric face", node: "plethora" },
      { text: "Cyanosis, clubbing or signs of chronic lung or heart disease", node: "plethora", presents: ["cyanosis"] },
      { text: "Splenomegaly, suggesting polycythaemia vera", node: "epo", presents: ["organomegaly"] },
      { text: "Hypertension", node: "viscosity", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "Haematocrit persistently above 0.52 in men or 0.48 in women", node: "hct" },
      { text: "Normal white cells and platelets in relative and secondary types; often raised in polycythaemia vera", node: "hct" },
      { text: "Low oxygen saturation in hypoxic causes", node: "cause" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Repeat full blood count when well hydrated, with blood film and ferritin",
        shows: {
          beginner: "Checks the result is real and lasting, and looks at the other blood cells.",
          student: "Confirms persistence and excludes transient haemoconcentration; raised neutrophils or platelets favour PV; low ferritin may mask it.",
        },
        node: "hct",
        claims: ["HAEM-POLY-020"],
      },
      { test: "History of smoking, alcohol, diuretics, testosterone and sleep symptoms; oxygen saturation; renal and liver function", shows: "Common relative and secondary causes.", node: "cause", claims: ["HAEM-POLY-001", "HAEM-POLY-020"] },
    ],
    confirmatory: [
      {
        test: "JAK2 V617F mutation and serum erythropoietin",
        shows: {
          beginner: "One test looks for the marrow gene fault; the other measures the hormone that asks for red cells.",
          student: "JAK2 positive with low EPO: PV. JAK2 negative with normal or raised EPO: look for a secondary cause.",
        },
        node: "epo",
        claims: ["HAEM-POLY-001", "HAEM-POLY-020"],
      },
    ],
    definitive: [
      { test: "Chest radiograph, lung function, arterial blood gas with carboxyhaemoglobin, sleep study as indicated", shows: "A hypoxic cause.", node: "cause", claims: ["HAEM-POLY-020"] },
      { test: "Abdominal ultrasound of kidneys, liver and spleen", shows: "EPO-secreting tumours or cysts, and splenomegaly.", node: "cause", claims: ["HAEM-POLY-020"] },
      { test: "Specialist tests where unexplained: JAK2 exon 12, bone marrow biopsy, red cell mass studies, oxygen dissociation studies", shows: "JAK2 V617F-negative PV and rare inherited causes.", node: "mass", claims: ["HAEM-POLY-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute thrombosis or marked hyperviscosity symptoms: treat the event and seek urgent haematology advice about venesection", claims: ["HAEM-POLY-020"] },
    ],
    firstLine: [
      { action: "Relative polycythaemia: rehydrate, review diuretics, reduce alcohol, stop smoking, lose weight, control blood pressure", claims: ["HAEM-POLY-001", "HAEM-POLY-020"] },
      { action: "Hypoxic secondary polycythaemia: treat the cause (stop smoking, continuous positive airway pressure for sleep apnoea, long-term oxygen where indicated)", claims: ["HAEM-POLY-001", "HAEM-POLY-020"] },
      { action: "Persistent unexplained raised haematocrit, or features of polycythaemia vera: refer to haematology", claims: ["HAEM-POLY-001", "HAEM-POLY-020"] },
    ],
    definitive: [
      { action: "Polycythaemia vera: venesection to keep haematocrit below 0.45, low-dose aspirin, and cytoreduction (hydroxycarbamide) if high risk", claims: ["HAEM-POLY-001", "HAEM-POLY-020"] },
      { action: "EPO-secreting tumour: treat the tumour; testosterone-related: review dose or stop", claims: ["HAEM-POLY-020"] },
    ],
    escalation: [
      { action: "Secondary polycythaemia with hyperviscosity symptoms or a very high haematocrit despite treating the cause: cautious venesection on specialist advice", claims: ["HAEM-POLY-020"] },
    ],
  },
  reasoning: [
    { answer: "The kidney senses oxygen delivery and sets red cell production through erythropoietin." },
    { answer: "Plasma volume falls, erythropoietin rises from hypoxia or a tumour, or a marrow clone makes red cells without it." },
    { answer: "Haematocrit and viscosity rise, flow slows and the risk of thrombosis increases." },
    { answer: "Usually an incidental raised haematocrit; sometimes headache, plethora, or features of the underlying cause." },
    { answer: "Relative polycythaemia, hypoxic lung disease or sleep apnoea, smoking, renal or liver tumour, androgens, polycythaemia vera." },
    { answer: "Thrombosis, visual loss or neurological symptoms; haematuria or a mass suggesting cancer." },
    { answer: "Confirm it is persistent, classify by JAK2 and erythropoietin, then treat the cause; reserve venesection mainly for polycythaemia vera." },
    { answer: "Raised white cells or platelets, splenomegaly, JAK2 result, oxygen saturation and drug history." },
  ],
  twist: {
    change: "A 64-year-old non-smoker with normal oxygen saturation has a raised haematocrit, a raised erythropoietin and a negative JAK2 test. Urine dipstick shows blood.",
    consequence: "A raised erythropoietin without hypoxia is inappropriate secretion. With haematuria, renal cell carcinoma must be excluded by urgent imaging of the kidneys.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how obstructive sleep apnoea raises the haematocrit.",
      prompt: "Follow the signal from the airway to the marrow.",
      keyPoints: ["Repeated airway obstruction causes nocturnal hypoxaemia", "Renal oxygen sensing stabilises HIF", "Erythropoietin secretion rises", "Marrow increases red cell production"],
      model: "Repeated upper airway collapse during sleep causes falls in arterial oxygen. Renal interstitial cells sense reduced oxygen delivery, HIF is stabilised and erythropoietin secretion rises. The normal marrow responds with more red cells, raising red cell mass and haematocrit.",
      rule: "Hypoxia, HIF, EPO, red cells.",
    },
    q2: {
      kind: "recognition",
      stem: "A 50-year-old man taking a thiazide diuretic, who drinks heavily and is obese, has a mildly raised haematocrit with normal white cells and platelets. Oxygen saturation is normal, and red cell mass studies are normal.",
      prompt: "What type of polycythaemia is this?",
      keyPoints: ["Normal red cell mass", "Reduced plasma volume", "Diuretic, alcohol and obesity are typical associations", "Managed by addressing these factors"],
      model: "Relative (apparent) polycythaemia. Plasma volume is reduced while red cell mass is normal, so the haematocrit is high without true overproduction.",
      answerLabel: "Relative polycythaemia",
      rule: "Normal red cell mass: it is the plasma that is short.",
    },
    q3: {
      kind: "discrimination",
      stem: "Two patients have the same raised haematocrit. Which finding most strongly favours polycythaemia vera over secondary polycythaemia?",
      lead: "Choose one.",
      options: [
        { text: "Low serum erythropoietin", why: "Correct. Autonomous red cell production suppresses EPO; in secondary causes it is normal or raised." },
        { text: "Heavy smoking", why: "A cause of secondary and relative polycythaemia.", errorType: "discrimination" },
        { text: "Oxygen saturation of 88%", why: "Indicates a hypoxic secondary cause.", errorType: "mechanism" },
        { text: "Normal platelet count", why: "Platelets are often raised in PV.", errorType: "reading" },
        { text: "Facial plethora", why: "Occurs with any raised haematocrit.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "EPO level reflects whether the marrow is being driven or is driving itself.",
      rule: "Low EPO means primary.",
    },
    q4: {
      kind: "investigation",
      stem: "A 61-year-old woman who has never smoked has a persistently raised haematocrit, a raised platelet count and itch after showering.",
      lead: "Which investigation is most likely to give the diagnosis?",
      options: [
        { text: "JAK2 V617F mutation analysis", why: "Correct. The picture suggests PV, in which JAK2 is mutated in the great majority." },
        { text: "Sleep study", why: "No features of sleep apnoea, and it would not explain thrombocytosis.", errorType: "application" },
        { text: "Carboxyhaemoglobin level", why: "She does not smoke.", errorType: "reading" },
        { text: "Serum testosterone", why: "Not suggested by the history.", errorType: "guessing" },
        { text: "Chest radiograph", why: "Reasonable in a work-up, but will not confirm PV.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Involvement of another cell line plus aquagenic pruritus points to a marrow clone.",
      rule: "More than one line raised: test JAK2.",
    },
    q5: {
      kind: "management",
      stem: "A 66-year-old man with chronic obstructive pulmonary disease and resting hypoxaemia has a moderately raised haematocrit, a negative JAK2 test and no hyperviscosity symptoms.",
      lead: "What is the most appropriate management of his polycythaemia?",
      options: [
        { text: "Optimise treatment of the lung disease and hypoxaemia, including smoking cessation", why: "Correct. The erythrocytosis is a response to hypoxia; correcting hypoxia removes the drive." },
        { text: "Hydroxycarbamide", why: "Cytoreduction is for PV, not a physiological response.", errorType: "application" },
        { text: "Regular venesection to a haematocrit below 0.45", why: "That target applies to PV; routine venesection may reduce oxygen carriage here.", errorType: "threshold" },
        { text: "Imatinib", why: "A treatment for chronic myeloid leukaemia.", errorType: "knowledge" },
        { text: "Iron supplements", why: "Would support further red cell production and are not indicated.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Secondary polycythaemia is managed by treating its cause; venesection is reserved for selected symptomatic patients.",
      rule: "Secondary: treat the cause, not the count.",
    },
  },
  levels: {
    "Reduced plasma volume, hypoxia, ectopic EPO or a marrow clone": { beginner: "Low fluid, low oxygen, a stray hormone or a faulty marrow" },
    "Erythropoietin drive rises (secondary) or is bypassed (primary)": { beginner: "The make-red-cells signal goes up, or is ignored" },
    "Red cell mass increases": { beginner: "More red cells are made" },
    "Raised haemoglobin and haematocrit": { beginner: "Blood test shows too many red cells" },
    "Blood viscosity rises": { beginner: "The blood gets thicker" },
    "Headache, dizziness, tinnitus, blurred vision, fatigue": { beginner: "Headache, dizziness, blurred vision" },
    "Plethora; cyanosis if hypoxic": { beginner: "Ruddy face, sometimes blue lips" },
    "Thrombosis: stroke, myocardial infarction, venous thromboembolism": { beginner: "Blood clots" },
  },
  enquiry: {
    opening: "More red cells carry more oxygen, but they also make the blood harder to pump.",
    questions: [
      {
        question: "Is the raised haematocrit of chronic hypoxia helpful or harmful?",
        status: "debated",
        answer: {
          beginner: "Extra red cells help carry oxygen when it is scarce, so some rise is useful. If the blood becomes too thick it flows poorly and may deliver less oxygen. Where the balance tips is not agreed.",
          student: "Oxygen delivery depends on both oxygen content and flow. Rising haematocrit increases content but also viscosity, so delivery is thought to peak at an intermediate value. In hypoxic lung disease, venesection is therefore restricted to people with symptoms or very high values rather than aiming for a fixed target.",
          advanced: "The haematocrit target used in polycythaemia vera comes from a disease in which clonal platelets and leucocytes also drive thrombosis, and it cannot simply be transferred to secondary erythrocytosis. Evidence that venesection improves outcomes in hypoxic or cyanotic patients is limited, and repeated venesection causes iron deficiency, which can itself impair exercise tolerance.",
        },
        discriminate: "Does exercise capacity improve or worsen after venesection in people with hypoxic polycythaemia?",
        limits: "Evidence is mostly from small observational and physiological studies; practice rests largely on expert consensus.",
        claims: ["HAEM-POLY-010"],
      },
    ],
  },
  sources: [S.cksPoly, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-POLY-010", text: "Renal oxygen sensing, HIF and erythropoietin; classification of polycythaemia into relative, secondary (hypoxic, inappropriate erythropoietin, exogenous) and primary; suppressed erythropoietin in polycythaemia vera; haematocrit, viscosity and oxygen delivery; hyperviscosity symptoms, plethora and thrombosis. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-POLY-001", text: "Absolute erythrocytosis (raised red cell mass) is primary (polycythaemia vera), secondary (raised erythropoietin, usually from chronic hypoxia from lung disease, or from renal disease, renal tumours or hepatoma) or idiopathic; apparent erythrocytosis has a normal red cell mass with low plasma volume (thiazides, heavy smoking, heavy alcohol). Complications: thrombosis and cardiovascular events; in polycythaemia vera also bleeding, myelofibrosis and rarely AML. Confirm with a sample taken without a tourniquet where possible; a haematocrit above 0.56 in women or 0.60 in men defines absolute erythrocytosis, and a rising trend may also be investigated. Polycythaemia vera features: aquagenic itch, splenomegaly, thrombocytosis and neutrophilia; JAK2 V617F and erythropoietin (usually low in PV, often high in secondary) help. Apparent: treat the cause and recheck haematocrit after 2 months. Secondary: specialist management of the cause, recheck after 2 months. PV: haematology referral for aspirin, venesection and cytoreduction if high thrombotic risk. Manage cardiovascular risk factors in all.", source: "nice-cks-polycythaemia-erythrocytosis", locator: "CKS Polycythaemia/erythrocytosis: Summary", review: "unreviewed" },
    { id: "HAEM-POLY-020", text: "Investigation thresholds of haematocrit above 0.52 in men and 0.48 in women; repeat blood count with film and ferritin; imaging, lung function, blood gas and sleep studies; specialist tests; urgent advice for thrombosis or hyperviscosity; venesection target below 0.45; hydroxycarbamide; EPO-secreting tumours and testosterone. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
