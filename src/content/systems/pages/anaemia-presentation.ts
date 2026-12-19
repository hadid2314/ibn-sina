import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Anaemia as a presentation: how a low haemoglobin is found, sorted by cause and acted on. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 */
export const anaemiaPresentation: TopicPage = {
  slug: "anaemia-presentation",
  vignette: {
    text:
      "A 71-year-old man sees his GP because he gets breathless walking to the shops and feels tired all the time. He has no chest pain and has lost a little weight without trying. He takes ibuprofen most days for his knees. His conjunctivae look pale. A blood test shows haemoglobin 92 g/L with small red cells.",
    question: "What is the most likely cause of his low haemoglobin, and what must not be missed?",
    reveal:
      "A microcytic anaemia in an older man is iron deficiency until proven otherwise, and iron deficiency in an older man means blood loss, usually from the gut. Daily anti-inflammatory use could explain it, but a bowel or stomach cancer must be excluded. Confirm with ferritin, check coeliac serology, refer urgently for upper and lower gastrointestinal investigation, start oral iron and stop the ibuprofen.",
  },
  summary: {
    beginner:
      "Anaemia means too little haemoglobin, the red protein that carries oxygen in the blood. It makes people tired, breathless and pale. Anaemia is a sign, not a diagnosis: the job is to find out why, because the cause can be as simple as a poor diet or as serious as a hidden bleed or a cancer.",
    student:
      "Anaemia is haemoglobin (Hb) below the reference range, commonly taught as below 130 g/L in men and 120 g/L in women. Classify by mean cell volume (MCV): microcytic (iron deficiency, thalassaemia trait, sometimes anaemia of chronic disease), normocytic (acute blood loss, chronic disease, chronic kidney disease (CKD), haemolysis, marrow failure) and macrocytic (vitamin B12 or folate deficiency, alcohol, liver disease, hypothyroidism, drugs, myelodysplasia). The reticulocyte count separates loss or destruction (high) from underproduction (low). Unexplained iron deficiency in men and postmenopausal women needs gastrointestinal investigation. Red flags: symptoms of cardiac strain, active bleeding, abnormal white cells or platelets, haemolysis.",
    advanced:
      "The MCV is an average and misleads when two processes coexist (combined iron and folate deficiency can give a normal MCV with a raised red cell distribution width). Ferritin is an acute-phase protein, so a normal ferritin does not exclude iron deficiency in inflammation; transferrin saturation helps. In anaemia of inflammation, hepcidin traps iron in macrophages and limits absorption, so oral iron works poorly. Symptoms depend as much on speed of onset as on depth: a slowly falling Hb is well tolerated because of compensation.",
  },
  normal: {
    beginner: "The bone marrow makes about the same number of red cells each day as the body removes, so the level stays steady.",
    student:
      "The kidney senses oxygen delivery and releases erythropoietin, which drives marrow red cell production. Making haemoglobin needs iron; making DNA for cell division needs vitamin B12 and folate. Red cells live about 120 days and are removed by the spleen.",
    advanced: "Reticulocytes are newly released red cells and reflect marrow output over the last day or two.",
  },
  keyPoints: [
    "Anaemia is a finding: always find the cause.",
    "Use the MCV to sort the cause, then the reticulocyte count.",
    "Unexplained iron deficiency in a man or postmenopausal woman: investigate the gut.",
    "Low Hb with abnormal white cells or platelets: think marrow disease and get a film.",
    "Chest pain, heart failure or active bleeding with anaemia: urgent assessment.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Red cell production balances red cell loss",
      why: {
        beginner: "The body makes new red cells as fast as old ones wear out or are lost.",
        student: "Erythropoietin-driven marrow production, supplied with iron, vitamin B12 and folate, matches removal of aged cells.",
      },
      claims: ["HAP-ANP-010"],
    },
    {
      id: "production",
      kind: "process",
      label: "Too few red cells made",
      from: [{ id: "balance", verb: "fails when supply lacks, so", type: "causes" }],
      why: {
        beginner: "Without iron, vitamins or a healthy marrow, the factory slows down.",
        student: "Iron, B12 or folate deficiency, anaemia of chronic disease, CKD (low erythropoietin), or marrow failure or infiltration.",
      },
      claims: ["HAP-ANP-010"],
    },
    {
      id: "loss",
      kind: "process",
      label: "Red cells lost by bleeding",
      from: [{ id: "balance", verb: "is overwhelmed by", type: "causes" }],
      why: {
        beginner: "Blood can be lost quickly from an injury or slowly from the gut or heavy periods.",
        student: "Chronic loss (menstrual, gastrointestinal) drains iron stores and becomes microcytic; acute loss is normocytic at first.",
      },
      claims: ["HAP-ANP-010"],
    },
    {
      id: "haemolysis",
      kind: "process",
      label: "Red cells destroyed early (haemolysis)",
      from: [{ id: "balance", verb: "is overwhelmed by", type: "causes" }],
      why: {
        beginner: "Some illnesses break red cells open before they are old.",
        student: "Inherited (spherocytosis, sickle cell disease, G6PD deficiency) or acquired (autoimmune, microangiopathic, mechanical, drugs, malaria). Raised bilirubin and LDH, low haptoglobin.",
      },
      claims: ["HAP-ANP-010"],
    },
    {
      id: "compensate",
      kind: "compensation",
      label: "Heart rate and output rise to keep oxygen delivery",
      from: [
        { id: "production", verb: "lowers Hb, so", type: "compensates" },
        { id: "loss", verb: "lowers Hb, so", type: "compensates" },
        { id: "haemolysis", verb: "lowers Hb, so", type: "compensates" },
      ],
      why: {
        beginner: "The heart pumps faster to move the blood that is left around more quickly.",
        student: "Higher cardiac output, more 2,3-DPG (shifting the oxygen curve right) and redistribution of flow. Slow falls are well tolerated.",
      },
      claims: ["HAP-ANP-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Tiredness, breathlessness, palpitations and pallor",
      from: [{ id: "compensate", verb: "when stretched produces", type: "causes" }],
      why: {
        beginner: "Tissues get less oxygen, especially during effort, and the skin looks pale.",
        student: "Exertional breathlessness, fatigue, palpitations, headache, pallor; cause-specific signs such as koilonychia, glossitis, jaundice or neuropathy.",
      },
      claims: ["HAP-ANP-010"],
    },
    {
      id: "indices",
      kind: "lab",
      label: "MCV and reticulocyte count point to the cause",
      from: [
        { id: "production", verb: "shows as low reticulocytes in", type: "reveals" },
        { id: "loss", verb: "shows as", type: "reveals" },
        { id: "haemolysis", verb: "shows as high reticulocytes in", type: "reveals" },
      ],
      predict: "Two patients have Hb 85 g/L. One has a high reticulocyte count, the other a low one. What does each suggest?",
      why: {
        beginner: "The size of the red cells and how many young cells there are tell you which way the balance broke.",
        student: "Low MCV: iron deficiency or thalassaemia. High MCV: B12 or folate, alcohol, liver, thyroid, drugs. High reticulocytes: bleeding or haemolysis; low: underproduction.",
      },
      claims: ["HAP-ANP-010", "HAP-ANP-020"],
    },
    {
      id: "cardiac",
      kind: "complication",
      label: "Angina or heart failure",
      from: [{ id: "compensate", verb: "if the heart cannot keep up leads to", type: "risk" }],
      why: "A diseased heart cannot raise output enough; anaemia unmasks angina and can precipitate high-output heart failure.",
      claims: ["HAP-ANP-010"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "A hidden cancer or bleed is missed",
      from: [{ id: "loss", verb: "if iron is given without a search lets", type: "risk" }],
      why: {
        beginner: "Treating the low blood count without finding the cause can leave a bowel cancer undetected.",
        student: "Occult gastrointestinal bleeding from colorectal or gastric cancer presents as iron deficiency; iron corrects the count and hides the clue.",
      },
      claims: ["HAP-ANP-010", "HAP-ANP-020"],
    },
  ],
  mindMap: [
    { label: "Microcytic", items: ["Iron deficiency", "Thalassaemia trait", "Anaemia of chronic disease (some)", "Sideroblastic anaemia"] },
    { label: "Normocytic", items: ["Acute blood loss", "Anaemia of chronic disease", "Chronic kidney disease", "Haemolysis", "Marrow failure or infiltration"] },
    { label: "Macrocytic", items: ["Vitamin B12 deficiency", "Folate deficiency", "Alcohol", "Liver disease", "Hypothyroidism", "Drugs (methotrexate, hydroxycarbamide)", "Myelodysplasia"] },
    { label: "Red flags", items: ["Chest pain or heart failure", "Active bleeding", "Low white cells or platelets too", "Blasts on the film", "Weight loss or change in bowel habit", "Jaundice and dark urine"] },
    { label: "Key tests", items: ["FBC and MCV", "Reticulocytes", "Ferritin", "B12 and folate", "Blood film", "Haemolysis screen", "Coeliac serology", "Endoscopy"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and lack of energy", node: "symptoms", presents: ["fatigue"] },
      { text: "Breathlessness on exertion and palpitations", node: "compensate", presents: ["breathlessness", "palpitations"] },
      { text: "Ask about bleeding: periods, black stools, blood in stools, haematuria", node: "loss", presents: ["melaena", "bleeding-per-rectum"] },
      { text: "Ask about diet, alcohol, medicines (NSAIDs, anticoagulants), weight loss, family history", node: "production", presents: ["weight-loss"] },
      { text: "Chest pain on exertion", node: "cardiac", presents: ["chest-pain"] },
    ],
    signs: [
      { text: "Pallor of the conjunctivae, palms and nail beds", node: "symptoms", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Tachycardia, flow murmur", node: "compensate", presents: ["heart-murmurs"] },
      { text: "Koilonychia and angular stomatitis (iron); glossitis and neuropathy (B12)", node: "production" },
      { text: "Jaundice and splenomegaly (haemolysis)", node: "haemolysis", presents: ["jaundice", "organomegaly"] },
      { text: "Rectal examination and abdominal mass in suspected gut loss", node: "missed", presents: ["abdominal-mass"] },
    ],
    labs: [
      { text: "Low Hb; MCV sorts the type", node: "indices" },
      { text: "Reticulocyte count: high in bleeding or haemolysis, low in underproduction", node: "indices" },
      { text: "Low ferritin confirms iron deficiency", node: "loss" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count with MCV, reticulocytes and blood film",
        shows: {
          beginner: "How low the level is, the size of the red cells and whether the marrow is responding.",
          student: "Type of anaemia; whether white cells and platelets are also affected; film features such as pencil cells, spherocytes, fragments or blasts.",
        },
        node: "indices",
        claims: ["HAP-ANP-020"],
      },
      { test: "Ferritin, vitamin B12, folate, renal and liver function, thyroid function", shows: "Haematinic deficiency, CKD, liver disease, hypothyroidism.", node: "production", claims: ["HAP-ANP-001", "HAP-ANP-020"] },
    ],
    confirmatory: [
      { test: "Coeliac serology in iron deficiency", shows: "Malabsorption as the cause.", node: "production", claims: ["HAP-ANP-001"] },
      { test: "Haemolysis screen: bilirubin, LDH, haptoglobin, direct antiglobulin test", shows: "Early destruction and whether it is immune.", node: "haemolysis", claims: ["HAP-ANP-020"] },
    ],
    definitive: [
      { test: "Upper and lower gastrointestinal endoscopy (or CT colonography) in unexplained iron deficiency", shows: "A bleeding lesion, including cancer.", node: "missed", claims: ["HAP-ANP-001", "HAP-ANP-020"] },
      { test: "Bone marrow examination (haematology)", shows: "Marrow failure, infiltration or myelodysplasia when other tests do not explain it.", node: "production", claims: ["HAP-ANP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for instability: chest pain, heart failure, syncope or active bleeding need same-day hospital assessment", claims: ["HAP-ANP-020"] },
      { action: "Pancytopenia, blasts or suspected haemolysis: same-day discussion with haematology", claims: ["HAP-ANP-020"] },
    ],
    firstLine: [
      { action: "Treat the cause and replace the deficiency: oral iron for iron deficiency; vitamin B12 (intramuscular in pernicious anaemia) before folate if both are low", claims: ["HAP-ANP-001", "HAP-ANP-020"] },
      { action: "Stop or review contributing medicines (NSAIDs, anticoagulants, drugs that cause macrocytosis)", claims: ["HAP-ANP-020"] },
    ],
    definitive: [
      { action: "Unexplained iron deficiency in a man or postmenopausal woman: urgent suspected cancer referral for gastrointestinal investigation", claims: ["HAP-ANP-001"] },
      { action: "Recheck Hb after a few weeks of replacement to confirm response", claims: ["HAP-ANP-001", "HAP-ANP-020"] },
    ],
    escalation: [
      { action: "Transfusion only for symptomatic or severe anaemia, using a restrictive threshold and one unit at a time with reassessment", claims: ["HAP-ANP-020"] },
      { action: "Intravenous iron if oral iron fails or is not tolerated; erythropoietin-stimulating agents in CKD under specialist care", claims: ["HAP-ANP-001", "HAP-ANP-020"] },
    ],
  },
  reasoning: [
    { answer: "The marrow makes red cells at the rate they are lost, driven by erythropoietin and supplied with iron, B12 and folate." },
    { answer: "Production falls, or cells are lost by bleeding or destroyed by haemolysis." },
    { answer: "Oxygen-carrying capacity falls; the heart compensates until it cannot, causing symptoms and cardiac strain." },
    { answer: "Fatigue, exertional breathlessness, palpitations and pallor, plus clues to the cause." },
    { answer: "Most likely: iron deficiency (bleeding, diet, malabsorption), anaemia of chronic disease, CKD. Must not miss: gastrointestinal cancer, acute bleeding, haemolysis, leukaemia or myeloma." },
    { answer: "Chest pain, heart failure, active bleeding, pancytopenia or blasts, rapid fall in Hb." },
    { answer: "Classify by MCV and reticulocytes, find and treat the cause, replace what is missing, transfuse only when needed." },
    { answer: "Iron deficiency without an obvious cause changes the plan to urgent gut investigation; abnormal other cell lines change it to haematology." },
  ],
  twist: {
    change: "The same man's blood test shows Hb 92 g/L with large red cells, and he has numb feet and a sore red tongue.",
    consequence: "Macrocytic anaemia with neuropathy and glossitis points to vitamin B12 deficiency, often pernicious anaemia. Check B12, folate and intrinsic factor antibodies, and replace B12 by injection before any folate.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how the reticulocyte count helps find the cause of an anaemia.",
      prompt: "What do reticulocytes measure?",
      keyPoints: ["Reticulocytes are new red cells", "They reflect marrow output", "High count: marrow responding to loss or destruction", "Low count: marrow cannot produce"],
      model: "Reticulocytes are newly released red cells, so their number shows how hard the marrow is working. When red cells are lost by bleeding or destroyed by haemolysis, a healthy marrow responds and the count rises. When the problem is production (deficiency, CKD, marrow failure), the count is inappropriately low.",
      rule: "High retics: loss or destruction. Low retics: production.",
    },
    q2: {
      kind: "recognition",
      stem: "A 66-year-old woman has iron deficiency anaemia with no obvious source of bleeding and a normal coeliac screen.",
      prompt: "What is the key next step?",
      keyPoints: ["Postmenopausal iron deficiency", "Gastrointestinal loss most likely", "Cancer must be excluded", "Urgent upper and lower GI investigation"],
      model: "Refer urgently for upper and lower gastrointestinal investigation to exclude cancer, and start iron replacement.",
      answerLabel: "Urgent GI investigation",
      rule: "Unexplained iron deficiency: look at the gut.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 24-year-old woman has Hb 105 g/L, MCV 64 fL and normal ferritin. She is well and of Mediterranean heritage. Her red cell count is high for her Hb.",
      lead: "What is the most likely cause?",
      options: [
        { text: "Beta-thalassaemia trait", why: "Correct. Very low MCV out of proportion to the anaemia, a high red cell count and normal ferritin." },
        { text: "Iron deficiency", why: "Ferritin would be low and the red cell count low.", errorType: "reading" },
        { text: "Vitamin B12 deficiency", why: "Causes a high MCV.", errorType: "knowledge" },
        { text: "Anaemia of chronic disease", why: "Usually mildly microcytic or normocytic with an inflammatory cause.", errorType: "discrimination" },
        { text: "Hereditary spherocytosis", why: "Normocytic with spherocytes and signs of haemolysis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Thalassaemia trait gives many small cells: a strikingly low MCV with a normal or high red cell count and normal iron stores. Confirm with haemoglobin electrophoresis.",
      rule: "Tiny cells, many of them, normal ferritin: thalassaemia trait.",
    },
    q4: {
      kind: "investigation",
      stem: "A 58-year-old man has Hb 98 g/L and MCV 72 fL. He feels well.",
      lead: "Which test should come first?",
      options: [
        { text: "Serum ferritin", why: "Correct. Confirms iron deficiency, the commonest microcytic cause." },
        { text: "Bone marrow biopsy", why: "Invasive and not a first test.", errorType: "sequencing" },
        { text: "Haemoglobin electrophoresis", why: "Considered if iron studies are normal.", errorType: "sequencing" },
        { text: "Direct antiglobulin test", why: "For suspected immune haemolysis, which is usually normocytic or macrocytic.", errorType: "discrimination" },
        { text: "Serum vitamin B12", why: "B12 deficiency causes macrocytosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Microcytosis: check ferritin first. If low, look for the source; if normal, think thalassaemia or chronic disease.",
      rule: "Microcytic: ferritin first.",
    },
    q5: {
      kind: "management",
      stem: "A woman has Hb 88 g/L, high MCV, low vitamin B12 and low folate. She is stable.",
      lead: "What is the correct first treatment step?",
      options: [
        { text: "Start vitamin B12 replacement before or with folic acid", why: "Correct. Folate alone can worsen B12-related neurological damage." },
        { text: "Folic acid alone", why: "Risk of subacute combined degeneration of the cord.", errorType: "sequencing" },
        { text: "Transfuse two units", why: "She is stable; replace the deficiency.", errorType: "threshold" },
        { text: "Oral iron", why: "The anaemia is macrocytic, not iron deficient.", errorType: "knowledge" },
        { text: "Wait for intrinsic factor antibodies before any treatment", why: "Treatment should not be delayed for the result.", errorType: "application" },
      ],
      correct: 0,
      explanation: "In combined deficiency, start B12 first (or with folate). Folate alone can let neurological damage progress.",
      rule: "B12 before folate.",
      safetyCritical: true,
    },
  },
  levels: {
    "Red cell production balances red cell loss": { beginner: "New red cells replace old ones" },
    "Too few red cells made": { beginner: "The marrow makes too few" },
    "Red cells lost by bleeding": { beginner: "Blood is lost" },
    "Red cells destroyed early (haemolysis)": { beginner: "Red cells break too early" },
    "Heart rate and output rise to keep oxygen delivery": { beginner: "The heart works harder" },
    "Tiredness, breathlessness, palpitations and pallor": { beginner: "Tired, breathless and pale" },
    "MCV and reticulocyte count point to the cause": { beginner: "Blood tests show which way it broke" },
    "Angina or heart failure": { beginner: "The heart can struggle" },
    "A hidden cancer or bleed is missed": { beginner: "A hidden cause can be missed" },
  },
  enquiry: {
    opening: "Two people with the same haemoglobin can feel completely different: one is breathless at rest, the other runs for a bus.",
    questions: [
      {
        question: "Why is a slowly developing anaemia tolerated so much better than a sudden one at the same haemoglobin?",
        status: "established",
        answer: {
          beginner: "Given time, the body adjusts: the heart, blood vessels and red cells all change to squeeze more oxygen out of less blood.",
          student: "Chronic anaemia allows a rise in 2,3-DPG (releasing more oxygen to tissues), plasma volume expansion that keeps circulating volume normal, and a sustained rise in cardiac output. Acute loss removes volume as well as haemoglobin before these adjust.",
          advanced: "How far each compensation contributes varies with age, cardiac reserve and cause; symptoms correlate poorly with Hb alone, which is why transfusion decisions rest on symptoms and comorbidity as well as a number.",
        },
        discriminate: "Comparing exercise capacity before and after correcting Hb in people with chronic versus acute anaemia would separate the effect of adaptation from that of the Hb level itself.",
        limits: "Individual variation in cardiac reserve makes any single threshold an approximation.",
        claims: ["HAP-ANP-010"],
      },
    ],
  },
  sources: [S.cksIDA, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAP-ANP-010", text: "Erythropoiesis and its requirements, red cell lifespan, classification of anaemia by MCV and reticulocyte count, haemolysis markers, thalassaemia trait indices, physiological compensation for anaemia, clinical features of iron and B12 deficiency, and B12 before folate. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAP-ANP-001", text: "Anaemia: haemoglobin below 130 g/L in men over 15, below 120 g/L in non-pregnant women over 15 and children 12 to 14, below 110 g/L in pregnancy (105 g/L adequate in the second and third trimesters) and below 100 g/L postpartum. Ferritin below 30 micrograms/L confirms iron deficiency, but ferritin is raised by inflammation and less reliable in pregnancy. Find and treat the cause. Refer urgently on a suspected colorectal cancer pathway if FIT is at least 10 micrograms haemoglobin per gram of faeces. Refer to gastroenterology all men and postmenopausal women with iron deficiency anaemia unless there is overt non-GI bleeding (more urgently if haemoglobin below 120 g/L in men or below 100 g/L in postmenopausal women), and premenopausal women with colonic symptoms, strong family history, persistent anaemia or amenorrhoea. A diagnostic trial of iron may be used in premenopausal women with menorrhagia or in pregnancy, but not in men or postmenopausal women. Treat with one tablet daily of ferrous sulfate, fumarate or gluconate, continued for 3 months after correction; check haemoglobin at 2 to 4 weeks and seek specialist assessment if the rise is less than 20 g/L.", source: "nice-cks-anaemia-iron-deficiency", locator: "CKS Anaemia - iron deficiency: Summary", review: "unreviewed" },
    { id: "HAP-ANP-020", text: "Initial tests (FBC, reticulocytes, film, ferritin, B12, folate, renal, liver and thyroid function), coeliac serology and urgent gastrointestinal investigation in unexplained iron deficiency, haemolysis screen, haematology referral for pancytopenia or blasts, oral iron and B12 replacement, review of contributing medicines, intravenous iron, and restrictive single-unit transfusion. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
