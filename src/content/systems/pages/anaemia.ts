import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Anaemia, centred on iron deficiency with the classification by red cell size. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; investigation and management points are flagged as unchecked.
 * Haemoglobinopathies have their own page.
 */
export const anaemia: TopicPage = {
  slug: "anaemia",
  vignette: {
    text:
      "A 68-year-old man has felt tired for four months and now stops halfway up the stairs to catch his breath. His stools have been looser than usual but he has seen no blood. He eats a normal mixed diet. He looks pale. Haemoglobin is 82 g/L, mean cell volume 71 fL and ferritin is low.",
    question: "Why are his red cells small, and why does the cause matter more than the haemoglobin figure?",
    reveal:
      "Iron deficiency anaemia. Without iron the marrow cannot make enough haemoglobin, so each red cell is small and pale. In a man of this age with a normal diet the iron is being lost somewhere, and the gut is the likely place: he needs urgent investigation for gastrointestinal cancer, a coeliac screen and iron replacement. Treating the number without finding the source would miss the diagnosis that matters.",
  },
  summary: {
    beginner:
      "Anaemia means the blood has too little haemoglobin, the red protein that carries oxygen. People feel tired, breathless on effort and look pale. It is a finding and not a final diagnosis: the important step is to find out why, most often a shortage of iron from slow blood loss.",
    student:
      "Anaemia is a haemoglobin (Hb) concentration below the reference range for age and sex. Classify by mean cell volume (MCV). Microcytic: iron deficiency, thalassaemia trait, some anaemia of chronic disease, sideroblastic anaemia. Normocytic: acute blood loss, anaemia of chronic disease, chronic kidney disease, marrow failure, haemolysis. Macrocytic: vitamin B12 or folate deficiency (megaloblastic), alcohol, liver disease, hypothyroidism, myelodysplasia, reticulocytosis, medicines such as methotrexate and hydroxycarbamide. Iron deficiency in men and postmenopausal women is gastrointestinal blood loss until proven otherwise. Treat the cause and replace what is missing; transfuse for symptoms or instability, not for a number alone.",
    advanced:
      "The MCV classification fails when two processes coexist: combined iron and B12 deficiency (for example in coeliac disease) can give a normal MCV with a wide red cell distribution width and a dimorphic film. Ferritin is an acute phase protein, so a normal value does not exclude iron deficiency in inflammation; transferrin saturation helps. In anaemia of chronic disease hepcidin blocks iron export from enterocytes and macrophages, giving functional iron deficiency despite adequate stores.",
  },
  normal: {
    beginner: "The bone marrow makes new red cells every day. Each is packed with haemoglobin, which needs iron, and lasts about four months before the spleen recycles it.",
    student:
      "Erythropoietin from the kidney drives red cell production in response to tissue oxygen. Production needs iron (haem), vitamin B12 and folate (DNA synthesis) and a healthy marrow. Red cells survive about 120 days; iron is recycled by macrophages and absorbed in the duodenum, B12 in the terminal ileum bound to intrinsic factor, folate in the jejunum.",
    advanced: "The body has no regulated route for iron excretion, so balance is set by absorption under the control of hepcidin, which degrades ferroportin.",
  },
  keyPoints: [
    "Anaemia is a sign: always ask why.",
    "Classify by MCV: microcytic, normocytic or macrocytic.",
    "Low ferritin confirms iron deficiency; a normal ferritin does not exclude it in inflammation.",
    "Iron deficiency in a man or postmenopausal woman: look for gastrointestinal blood loss.",
    "In combined deficiency give vitamin B12 before folic acid.",
  ],
  mechanism: [
    {
      id: "loss",
      kind: "trigger",
      label: "Chronic blood loss, poor intake or malabsorption of iron",
      why: {
        beginner: "Iron leaves the body in blood. Slow bleeding from the gut or heavy periods drains it faster than food replaces it.",
        student: "Menstrual loss in younger women; gastrointestinal loss (cancer, ulcer, angiodysplasia, non-steroidal anti-inflammatory drugs) in others; coeliac disease and gastrectomy impair absorption; pregnancy and growth raise demand.",
      },
      claims: ["HAEM-ANA-010"],
    },
    {
      id: "stores",
      kind: "process",
      label: "Iron stores run out",
      from: [{ id: "loss", verb: "over months empties", type: "causes" }],
      why: {
        beginner: "The body keeps a reserve of iron. Anaemia appears only once the reserve has gone.",
        student: "Ferritin falls first, then transferrin saturation; haemoglobin falls last, so anaemia is a late sign of iron deficiency.",
      },
      claims: ["HAEM-ANA-010"],
    },
    {
      id: "haem",
      kind: "process",
      label: "Too little haemoglobin made per red cell",
      from: [{ id: "stores", verb: "limits haem synthesis, so", type: "causes" }],
      predict: "A developing red cell keeps dividing until it holds enough haemoglobin. What happens to cell size when haemoglobin is slow to build up?",
      why: {
        beginner: "Each new red cell gets less haemoglobin than it should, so it ends up small and pale.",
        student: "Precursors undergo extra divisions while waiting for haemoglobin to accumulate, producing microcytic, hypochromic cells.",
      },
      claims: ["HAEM-ANA-010"],
    },
    {
      id: "count",
      kind: "lab",
      label: "Low haemoglobin, low MCV, low ferritin",
      from: [{ id: "haem", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "The blood count shows fewer, smaller red cells and the iron store test is low.",
        student: "Microcytic hypochromic anaemia with pencil cells on the film; low ferritin, low transferrin saturation, raised total iron binding capacity.",
      },
      claims: ["HAEM-ANA-010"],
    },
    {
      id: "oxygen",
      kind: "process",
      label: "Blood carries less oxygen",
      from: [{ id: "haem", verb: "lowers haemoglobin, so", type: "causes" }],
      why: "Oxygen content depends on haemoglobin concentration and saturation; saturation and arterial oxygen pressure stay normal.",
      claims: ["HAEM-ANA-010"],
    },
    {
      id: "adapt",
      kind: "compensation",
      label: "Cardiac output rises and oxygen is released more readily",
      from: [{ id: "oxygen", verb: "is offset by", type: "compensates" }],
      why: {
        beginner: "The heart pumps faster and harder, and the red cells let go of oxygen more easily. This is why slow anaemia is tolerated so well.",
        student: "Raised stroke volume and heart rate, lower blood viscosity, and a right shift of the oxygen dissociation curve from increased 2,3-diphosphoglycerate.",
      },
      claims: ["HAEM-ANA-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Fatigue, exertional breathlessness, palpitations",
      from: [
        { id: "oxygen", verb: "on effort causes", type: "causes" },
        { id: "adapt", verb: "is felt as", type: "causes" },
      ],
      why: "Symptoms depend on the speed of onset more than the level: a slow fall to a low haemoglobin may cause little, a rapid fall causes a lot.",
      claims: ["HAEM-ANA-010"],
    },
    {
      id: "pallor",
      kind: "sign",
      label: "Pallor, koilonychia, angular stomatitis",
      from: [{ id: "haem", verb: "and tissue iron lack show as", type: "causes" }],
      why: "Conjunctival pallor is an insensitive sign. Spoon-shaped nails, angular stomatitis and atrophic glossitis point to iron deficiency specifically.",
      claims: ["HAEM-ANA-010"],
    },
    {
      id: "heart",
      kind: "complication",
      label: "Angina or heart failure",
      from: [{ id: "adapt", verb: "when the heart cannot keep up leads to", type: "risk" }],
      why: {
        beginner: "A heart that already has narrowed arteries or is weak cannot keep up the extra work.",
        student: "High-output state and reduced oxygen delivery unmask coronary disease and precipitate heart failure, especially in older people.",
      },
      claims: ["HAEM-ANA-010"],
    },
  ],
  mindMap: [
    { label: "Microcytic", items: ["Iron deficiency", "Thalassaemia trait", "Anaemia of chronic disease", "Sideroblastic anaemia"] },
    { label: "Normocytic", items: ["Acute blood loss", "Anaemia of chronic disease", "Chronic kidney disease", "Marrow failure or infiltration", "Haemolysis"] },
    { label: "Macrocytic", items: ["Vitamin B12 deficiency", "Folate deficiency", "Alcohol", "Liver disease", "Hypothyroidism", "Myelodysplasia", "Reticulocytosis"] },
    { label: "Haemolysis screen", items: ["Raised reticulocytes", "Raised unconjugated bilirubin", "Raised lactate dehydrogenase", "Low haptoglobin", "Direct antiglobulin test"] },
    { label: "Treatment", items: ["Find and treat the cause", "Oral iron", "Intravenous iron", "Hydroxocobalamin", "Folic acid", "Red cell transfusion"] },
  ],
  presentation: {
    symptoms: [
      { text: "Tiredness and reduced exercise tolerance", node: "symptoms", presents: ["fatigue", "anaemia-presentation"] },
      { text: "Breathlessness on exertion", node: "symptoms", presents: ["breathlessness"] },
      { text: "Palpitations, dizziness, headache", node: "adapt", presents: ["palpitations", "dizziness"] },
      { text: "Clues to the cause: heavy periods, change in bowel habit, weight loss, indigestion, diet, medicines", node: "loss", presents: ["bowel-habit-change", "weight-loss"] },
      { text: "Chest pain on effort in someone with coronary disease", node: "heart", presents: ["chest-pain"] },
    ],
    signs: [
      { text: "Pallor of the conjunctivae and palmar creases", node: "pallor", presents: ["pallor-of-the-skin-and-conjunctiva"] },
      { text: "Koilonychia, angular stomatitis, glossitis", node: "pallor", presents: ["nail-abnormalities"] },
      { text: "Tachycardia and a soft systolic flow murmur", node: "adapt", presents: ["heart-murmurs"] },
      { text: "Jaundice suggests haemolysis or megaloblastic anaemia", node: "count", presents: ["jaundice"] },
    ],
    labs: [
      { text: "Low haemoglobin with low MCV and low mean cell haemoglobin", node: "count" },
      { text: "Low ferritin; low transferrin saturation", node: "stores" },
      { text: "Blood film: hypochromic microcytes, pencil cells", node: "count" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Full blood count with MCV, blood film and reticulocyte count",
        shows: {
          beginner: "Confirms anaemia and shows whether the red cells are small, normal or large, which narrows the cause.",
          student: "MCV directs the next tests. A low reticulocyte count means underproduction; a high count means bleeding or haemolysis.",
        },
        node: "count",
        claims: ["HAEM-ANA-020"],
      },
      { test: "Ferritin, vitamin B12 and folate", shows: "Ferritin below 30 micrograms/L confirms iron deficiency. Ferritin rises with inflammation, so interpret alongside C-reactive protein and transferrin saturation.", node: "stores", claims: ["HAEM-ANA-001", "HAEM-ANA-020"] },
      { test: "Renal, liver and thyroid function", shows: "Chronic kidney disease, liver disease and hypothyroidism as causes.", node: "oxygen", claims: ["HAEM-ANA-020"] },
    ],
    confirmatory: [
      { test: "Coeliac serology and urinalysis in iron deficiency", shows: "Malabsorption and occult renal tract loss.", node: "loss", claims: ["HAEM-ANA-020"] },
      { test: "Haemolysis screen; intrinsic factor antibodies in B12 deficiency; haemoglobinopathy screen if microcytic with normal ferritin", shows: "The specific cause once the MCV group is known.", node: "count", claims: ["HAEM-ANA-020"] },
    ],
    definitive: [
      { test: "Upper and lower gastrointestinal endoscopy", shows: "The source of blood loss in men and postmenopausal women with unexplained iron deficiency anaemia, on an urgent suspected cancer pathway where criteria are met.", node: "loss", claims: ["HAEM-ANA-001", "HAEM-ANA-020"] },
      { test: "Bone marrow examination", shows: "Reserved for unexplained cytopenias or suspected marrow disease.", node: "haem", claims: ["HAEM-ANA-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Assess for active bleeding and haemodynamic instability; resuscitate and transfuse red cells if unstable or severely symptomatic", claims: ["HAEM-ANA-020"] },
      { action: "In a stable adult use a restrictive transfusion threshold (haemoglobin about 70 g/L, higher with acute coronary syndrome) and give one unit at a time, reassessing after each", claims: ["HAEM-ANA-020"] },
    ],
    firstLine: [
      { action: "Iron deficiency: oral iron once daily, with advice about dark stools, constipation and nausea; recheck the blood count after 2 to 4 weeks (expect a rise of at least 20 g/L, otherwise specialist assessment)", claims: ["HAEM-ANA-001"] },
      { action: "Continue iron for 3 months after the iron deficiency is corrected to refill stores", claims: ["HAEM-ANA-001"] },
      { action: "Vitamin B12 deficiency: intramuscular hydroxocobalamin; folate deficiency: oral folic acid, after B12 deficiency has been excluded or treated", claims: ["HAEM-ANA-020"] },
    ],
    definitive: [
      { action: "Treat the cause: the bleeding lesion, coeliac disease, heavy menstrual bleeding, the offending medicine", claims: ["HAEM-ANA-001", "HAEM-ANA-020"] },
    ],
    escalation: [
      { action: "Intravenous iron if oral iron is not tolerated, not absorbed or too slow (for example late pregnancy or before surgery)", claims: ["HAEM-ANA-020"] },
      { action: "Refer to haematology for unexplained anaemia, other cytopenias, suspected haemolysis or marrow disease; erythropoiesis-stimulating agents are used in chronic kidney disease once iron is replete", claims: ["HAEM-ANA-020"] },
    ],
  },
  reasoning: [
    { answer: "The marrow makes red cells under erythropoietin drive, using iron, vitamin B12 and folate; cells last about 120 days." },
    { answer: "Red cells are lost, destroyed or not made: here iron loss starves haemoglobin synthesis." },
    { answer: "Oxygen delivery falls; the heart compensates with higher output until it cannot." },
    { answer: "Fatigue, exertional breathlessness, palpitations and pallor, often with clues to the cause." },
    { answer: "By MCV: iron deficiency, thalassaemia trait and chronic disease if small; B12, folate, alcohol and hypothyroidism if large; blood loss, kidney disease, marrow failure and haemolysis if normal." },
    { answer: "Active bleeding, instability, chest pain, other cytopenias or blasts on the film, and iron deficiency without an obvious source." },
    { answer: "Find the cause, replace the missing ingredient, and transfuse only for symptoms or instability." },
    { answer: "No response to oral iron: check adherence, continuing loss, malabsorption or a wrong diagnosis such as thalassaemia trait." },
  ],
  twist: {
    change: "The same man's results show a ferritin within the reference range, and his C-reactive protein is raised.",
    consequence: "Iron deficiency is not excluded, because ferritin rises with inflammation. A low transferrin saturation would support it, and he still needs investigation of the gut.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why iron deficiency produces small, pale red cells.",
      prompt: "What is the developing red cell waiting for?",
      keyPoints: ["Iron is needed for haem", "Haemoglobin accumulates slowly", "Precursors divide extra times", "Cells are microcytic and hypochromic"],
      model: "Iron is needed to make haem. With little iron, haemoglobin builds up slowly in red cell precursors, which go through extra divisions before leaving the marrow. The result is cells that are smaller than normal and contain less haemoglobin.",
      rule: "No iron, no haem: small pale cells.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old woman of Cypriot family origin has haemoglobin just below the reference range, a very low MCV, a high red cell count and a normal ferritin. She feels well.",
      prompt: "What is the likely explanation?",
      keyPoints: ["Microcytosis out of proportion to the anaemia", "Normal ferritin", "Raised red cell count", "Family origin"],
      model: "Thalassaemia trait. The MCV is much lower than the mild anaemia would suggest, iron stores are normal and the red cell count is high. Haemoglobin analysis confirms it; iron should not be given unless ferritin is low.",
      answerLabel: "Thalassaemia trait",
      rule: "Very small cells, mild anaemia, normal ferritin: think trait.",
    },
    q3: {
      kind: "investigation",
      stem: "A 72-year-old woman has haemoglobin 95 g/L, MCV 74 fL and a low ferritin. She has no symptoms other than tiredness and takes no regular medicines.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Refer for urgent investigation of the gastrointestinal tract and start oral iron", why: "Correct. Unexplained iron deficiency after the menopause is gastrointestinal loss until shown otherwise." },
        { text: "Start oral iron and recheck in three months", why: "Treats the number and delays a cancer diagnosis.", errorType: "sequencing" },
        { text: "Transfuse two units of red cells", why: "She is stable; transfusion does not address the cause.", errorType: "application" },
        { text: "Bone marrow biopsy", why: "Not needed when ferritin already shows iron deficiency.", errorType: "knowledge" },
        { text: "Haemoglobin electrophoresis", why: "The low ferritin already explains the microcytosis.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Iron deficiency is a finding that needs a source. Replacement and investigation go together.",
      rule: "Iron deficiency after the menopause: look in the gut.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 75-year-old man has macrocytic anaemia, numb feet and low vitamin B12 and folate levels.",
      lead: "Which replacement should be given first?",
      options: [
        { text: "Hydroxocobalamin", why: "Correct. B12 is replaced before folate." },
        { text: "Folic acid alone", why: "May improve the blood count while neurological damage from B12 deficiency progresses.", errorType: "sequencing" },
        { text: "Oral iron", why: "Does not treat megaloblastic anaemia.", errorType: "knowledge" },
        { text: "Erythropoietin", why: "For anaemia of chronic kidney disease.", errorType: "application" },
        { text: "Red cell transfusion", why: "Not first line in stable chronic deficiency.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Giving folic acid without B12 in combined deficiency risks precipitating subacute combined degeneration of the cord.",
      rule: "B12 before folate.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with long-standing rheumatoid arthritis has haemoglobin 98 g/L, MCV 82 fL, a raised ferritin and a low serum iron.",
      lead: "Which is the most likely cause?",
      options: [
        { text: "Anaemia of chronic disease", why: "Correct. Inflammation raises hepcidin, which traps iron in stores." },
        { text: "Iron deficiency", why: "Ferritin would be low, although the two can coexist.", errorType: "discrimination" },
        { text: "Vitamin B12 deficiency", why: "Would be macrocytic.", errorType: "reading" },
        { text: "Thalassaemia trait", why: "Would be markedly microcytic with normal iron studies.", errorType: "discrimination" },
        { text: "Autoimmune haemolysis", why: "Would raise reticulocytes and bilirubin.", errorType: "mechanism" },
      ],
      correct: 0,
      explanation: "Low serum iron with normal or raised ferritin and a low or normal iron binding capacity is the pattern of chronic disease.",
      rule: "Low iron, high ferritin: inflammation.",
    },
  },
  levels: {
    "Chronic blood loss, poor intake or malabsorption of iron": { beginner: "Iron is lost or not taken in" },
    "Iron stores run out": { beginner: "The iron reserve empties" },
    "Too little haemoglobin made per red cell": { beginner: "Red cells get too little haemoglobin" },
    "Low haemoglobin, low MCV, low ferritin": { beginner: "Blood tests: fewer, smaller red cells and low iron" },
    "Blood carries less oxygen": { beginner: "Less oxygen reaches the body" },
    "Cardiac output rises and oxygen is released more readily": { beginner: "The heart works harder to make up" },
    "Fatigue, exertional breathlessness, palpitations": { beginner: "Tired, breathless, heart pounding" },
    "Pallor, koilonychia, angular stomatitis": { beginner: "Pale skin, spoon nails, sore mouth corners" },
    "Angina or heart failure": { beginner: "The heart can struggle" },
  },
  enquiry: {
    opening: "A person can have plenty of iron locked in stores and still make red cells as if there were none.",
    questions: [
      {
        question: "Why does inflammation cause anaemia when the body's iron stores are full?",
        status: "established",
        answer: {
          beginner: "During illness the liver releases a signal that locks iron away inside storage cells. The marrow cannot reach it, so red cell production slows.",
          student: "Interleukin-6 increases hepatic hepcidin, which degrades ferroportin on enterocytes and macrophages. Iron absorption and release fall, serum iron drops and ferritin stays normal or high. Erythropoietin response is also blunted.",
          advanced: "The hepcidin mechanism is well established. The usual explanation for why it exists, that withholding iron limits microbial growth, is a reasonable hypothesis and harder to prove. The same pathway explains why oral iron works poorly in active inflammation.",
        },
        discriminate: "Transferrin saturation and, where available, soluble transferrin receptor help separate functional from absolute iron deficiency.",
        limits: "Hepcidin assays are not in routine use, and the two states often coexist, so no single test separates them cleanly.",
        claims: ["HAEM-ANA-010"],
      },
    ],
  },
  sources: [S.cksIDA, S.ukGuidance, S.textbook],
  claims: [
    { id: "HAEM-ANA-010", text: "Erythropoiesis and its requirements, iron balance and hepcidin, the sequence of iron depletion, microcytosis from delayed haemoglobin synthesis, compensation for anaemia, clinical features, the MCV classification and causes, patterns of iron studies in iron deficiency, chronic disease and thalassaemia trait, and the neurological risk of folate without B12. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "HAEM-ANA-001", text: "Anaemia: haemoglobin below 130 g/L in men over 15, below 120 g/L in non-pregnant women over 15 and children 12 to 14, below 110 g/L in pregnancy (105 g/L adequate in the second and third trimesters) and below 100 g/L postpartum. Ferritin below 30 micrograms/L confirms iron deficiency, but ferritin is raised by inflammation and less reliable in pregnancy. Find and treat the cause. Refer urgently on a suspected colorectal cancer pathway if FIT is at least 10 micrograms haemoglobin per gram of faeces. Refer to gastroenterology all men and postmenopausal women with iron deficiency anaemia unless there is overt non-GI bleeding (more urgently if haemoglobin below 120 g/L in men or below 100 g/L in postmenopausal women), and premenopausal women with colonic symptoms, strong family history, persistent anaemia or amenorrhoea. A diagnostic trial of iron may be used in premenopausal women with menorrhagia or in pregnancy, but not in men or postmenopausal women. Treat with one tablet daily of ferrous sulfate, fumarate or gluconate, continued for 3 months after correction; check haemoglobin at 2 to 4 weeks and seek specialist assessment if the rise is less than 20 g/L.", source: "nice-cks-anaemia-iron-deficiency", locator: "CKS Anaemia - iron deficiency: Summary", review: "unreviewed" },
    { id: "HAEM-ANA-020", text: "General anaemia work-up (film, reticulocytes, B12, folate, organ function, haemolysis screen, marrow); coeliac serology and urinalysis; transfusion thresholds; B12 and folate treatment; intravenous iron; haematology referral and erythropoiesis-stimulating agents. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
