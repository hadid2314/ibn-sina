import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Diabetic ketoacidosis in adults, with notes on children. Teaching draft, not clinically reviewed.
 * Investigation and management are written from general UK teaching and have not been checked against guidance.
 * Local hospital protocols govern fluid and insulin prescribing.
 */
export const diabeticKetoacidosisDka: TopicPage = {
  slug: "diabetic-ketoacidosis-dka",
  vignette: {
    text:
      "A 19-year-old student with type 1 diabetes is brought to the emergency department by her flatmate. She has had a sore throat and fever for three days and stopped her insulin yesterday because she was not eating. She has vomited six times and complains of abdominal pain. She is drowsy, with dry mucous membranes, a heart rate of 124 beats per minute, blood pressure 98/60 mmHg and deep, sighing breathing at 30 breaths per minute. Capillary glucose is 27 mmol/L, blood ketones 6.2 mmol/L, venous pH 7.08, bicarbonate 7 mmol/L and potassium 5.4 mmol/L.",
    question: "Her potassium is high-normal. Why will it fall, perhaps dangerously, once treatment starts?",
    reveal:
      "Diabetic ketoacidosis. Without insulin, fat is broken down to ketone acids, and glucose drags water and electrolytes out through the kidneys. Total body potassium is depleted by the diuresis and vomiting, but acidosis and insulin lack keep what remains outside the cells, so the blood level looks normal or high. Insulin and fluids drive potassium back into cells and the level drops. Treatment is 0.9% sodium chloride first, a fixed-rate intravenous insulin infusion at 0.1 units/kg/hour, potassium added to fluids once the level is 5.5 mmol/L or below, continuation of her long-acting insulin and a search for the trigger.",
  },
  summary: {
    beginner:
      "When someone with diabetes has no insulin working, the body cannot use sugar and burns fat instead. This makes acids called ketones, which build up in the blood. Sugar pours out in the urine and takes water with it, so the person becomes very dehydrated, sick and breathless, and can slip into a coma. It is an emergency treated in hospital with fluids, insulin and potassium through a drip.",
    student:
      "Diabetic ketoacidosis (DKA) is the triad of hyperglycaemia (glucose above 11 mmol/L or known diabetes), ketonaemia (blood ketones 3 mmol/L or more, or urine ketones 2+ or more) and acidosis (venous pH below 7.3 or bicarbonate below 15 mmol/L). It results from absolute or relative insulin deficiency with counter-regulatory hormone excess, precipitated by infection, missed insulin, new type 1 diabetes or other acute illness. Features: polyuria, thirst, vomiting, abdominal pain, dehydration, Kussmaul breathing, ketotic breath and drowsiness. Management: intravenous 0.9% sodium chloride, fixed-rate intravenous insulin infusion (FRIII) at 0.1 units/kg/hour, potassium replacement guided by frequent measurement, 10% glucose added when glucose falls below 14 mmol/L, continued long-acting insulin, and treatment of the cause. Monitor ketones, glucose, pH, bicarbonate and potassium until ketones are below 0.6 mmol/L and pH is above 7.3.",
    advanced:
      "The acidosis is a raised anion gap acidosis from beta-hydroxybutyrate and acetoacetate; a hyperchloraemic normal anion gap acidosis commonly follows saline resuscitation and can delay normalisation of bicarbonate, which is why resolution is judged on ketones and pH. Sodium-glucose cotransporter 2 (SGLT2) inhibitors can cause ketoacidosis with near-normal glucose. Cerebral oedema is the main cause of death in children and young adults and is the reason paediatric fluid regimens are more cautious. Bicarbonate is not routinely given. The aim of insulin is to switch off ketogenesis, not primarily to lower glucose, hence glucose is infused so that insulin can continue.",
  },
  normal: {
    beginner:
      "Insulin lets cells use sugar for fuel and tells fat stores to stay put. When you fast, insulin falls a little and some fat is burned, making small, harmless amounts of ketones.",
    student:
      "Insulin inhibits hormone-sensitive lipase in adipose tissue and hepatic ketogenesis, and suppresses gluconeogenesis and glycogenolysis. Glucagon, adrenaline, cortisol and growth hormone oppose it. Insulin and the sodium-potassium pump keep most body potassium inside cells.",
    advanced: "The insulin to glucagon ratio controls entry of fatty acids into hepatic mitochondria through carnitine palmitoyltransferase 1; a low ratio opens the gate to ketone production.",
  },
  keyPoints: [
    "DKA needs all three: glucose above 11 mmol/L or known diabetes, ketones 3 mmol/L or more, and pH below 7.3 or bicarbonate below 15 mmol/L.",
    "Fluids first: 0.9% sodium chloride.",
    "Fixed-rate insulin at 0.1 units/kg/hour; continue the patient's long-acting insulin.",
    "Potassium falls with treatment: measure often and replace unless above 5.5 mmol/L.",
    "Add 10% glucose when glucose falls below 14 mmol/L so insulin can continue to clear ketones.",
    "Find the trigger: infection, missed insulin, new diagnosis, myocardial infarction, drugs.",
    "Headache, falling consciousness or slowing pulse during treatment in a young person: cerebral oedema.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Insulin lack plus stress hormones",
      why: {
        beginner: "Insulin has run out or been missed, often during an infection when the body needs more of it.",
        student: "First presentation of type 1 diabetes, omitted insulin, pump failure, infection, myocardial infarction, pancreatitis, surgery, corticosteroids or SGLT2 inhibitors. Stress raises glucagon, catecholamines and cortisol.",
      },
      claims: ["EN-DKA-010"],
    },
    {
      id: "lipolysis",
      kind: "process",
      label: "Unrestrained fat breakdown and ketone production",
      from: [{ id: "trigger", verb: "releases", type: "causes" }],
      why: {
        beginner: "With no insulin holding it back, fat is broken down and the liver turns it into ketone acids.",
        student: "Free fatty acids flood the liver and are oxidised to acetoacetate and beta-hydroxybutyrate faster than tissues can use them.",
      },
      claims: ["EN-DKA-010"],
    },
    {
      id: "hyper",
      kind: "process",
      label: "Hyperglycaemia and osmotic diuresis",
      from: [{ id: "trigger", verb: "also causes", type: "causes" }],
      why: {
        beginner: "The liver pours out sugar that cells cannot use. It spills into the urine and drags water and salts with it.",
        student: "Gluconeogenesis and glycogenolysis with reduced uptake raise glucose above the renal threshold; the osmotic diuresis loses water, sodium, potassium and phosphate.",
      },
      claims: ["EN-DKA-010"],
    },
    {
      id: "acidosis",
      kind: "lab",
      label: "Ketonaemia with raised anion gap metabolic acidosis",
      from: [{ id: "lipolysis", verb: "produces", type: "reveals" }],
      why: "Ketone acids consume bicarbonate: low pH, low bicarbonate, raised anion gap, and ketones measurable in blood.",
      claims: ["EN-DKA-010"],
    },
    {
      id: "breathing",
      kind: "sign",
      label: "Kussmaul breathing and ketotic breath",
      from: [{ id: "acidosis", verb: "stimulates the respiratory centre, causing", type: "compensates" }],
      why: {
        beginner: "The body tries to blow off acid as carbon dioxide, so breathing becomes deep and fast. The breath may smell of pear drops.",
        student: "Respiratory compensation lowers PaCO2. Acetone, formed from acetoacetate, is exhaled.",
      },
      claims: ["EN-DKA-010"],
    },
    {
      id: "gut",
      kind: "symptom",
      label: "Vomiting and abdominal pain",
      from: [{ id: "acidosis", verb: "causes", type: "causes" }],
      why: "Ketosis and acidosis cause nausea, vomiting and abdominal pain that can mimic a surgical abdomen; vomiting prevents oral rehydration and worsens fluid loss.",
      claims: ["EN-DKA-010"],
    },
    {
      id: "dehydration",
      kind: "sign",
      label: "Severe dehydration and shock",
      from: [
        { id: "hyper", verb: "loses litres of fluid, causing", type: "causes" },
        { id: "gut", verb: "adds to", type: "worsens" },
      ],
      why: "Deficits of several litres are usual. Poor renal perfusion then reduces ketone and glucose excretion, so the acidosis accelerates.",
      claims: ["EN-DKA-010"],
    },
    {
      id: "potassium",
      kind: "lab",
      label: "Normal or high plasma potassium despite total body depletion",
      from: [
        { id: "hyper", verb: "wastes potassium in urine while", type: "causes" },
        { id: "acidosis", verb: "shifts it out of cells, giving", type: "reveals" },
      ],
      predict: "Insulin drives potassium into cells. What will happen to the plasma level in the first hours of treatment?",
      why: {
        beginner: "A lot of potassium has been lost in the urine, but what is left has moved out of the cells into the blood, so the level looks fine. Treatment moves it back and the level drops.",
        student: "Insulin deficiency, acidosis and hypertonicity move potassium out of cells while the kidney excretes it. Insulin, fluids and correction of acidosis reverse the shift and unmask the deficit.",
      },
      claims: ["EN-DKA-010"],
    },
    {
      id: "harm",
      kind: "complication",
      label: "Hypokalaemic arrhythmia, cerebral oedema, hypoglycaemia",
      from: [{ id: "potassium", verb: "with treatment risks", type: "risk" }],
      why: "The main dangers arise during treatment: hypokalaemia, hypoglycaemia, and cerebral oedema, especially in children and young adults. Venous thromboembolism and aspiration are further risks.",
      claims: ["EN-DKA-010"],
    },
  ],
  mindMap: [
    { label: "Triggers", items: ["Infection", "Missed insulin", "New type 1 diabetes", "Pump failure", "Myocardial infarction", "Corticosteroids", "SGLT2 inhibitor"] },
    { label: "Features", items: ["Polyuria and thirst", "Vomiting", "Abdominal pain", "Dehydration", "Kussmaul breathing", "Ketotic breath", "Drowsiness"] },
    { label: "Diagnostic triad", items: ["Hyperglycaemia", "Ketonaemia", "Acidosis"] },
    { label: "Treatment", items: ["0.9% sodium chloride", "Fixed-rate insulin", "Potassium", "10% glucose", "Long-acting insulin", "Treat the cause"] },
    { label: "Complications", items: ["Hypokalaemia", "Hypoglycaemia", "Cerebral oedema", "Venous thromboembolism", "Acute kidney injury"] },
  ],
  presentation: {
    symptoms: [
      { text: "Thirst and passing urine excessively over hours to days", node: "hyper", presents: ["polydipsia-thirst"], claims: ["EN-DKA-010"] },
      { text: "Nausea and vomiting", node: "gut", presents: ["vomiting", "nausea"] },
      { text: "Abdominal pain", node: "gut", presents: ["abdominal-pain"] },
      { text: "Breathlessness", node: "breathing", presents: ["breathlessness"] },
      { text: "Drowsiness or confusion", node: "dehydration", presents: ["decreased-loss-of-consciousness", "confusion-acute-and-chronic"] },
      { text: "Recent weight loss in a first presentation", node: "lipolysis", presents: ["weight-loss"] },
    ],
    signs: [
      { text: "Dry mucous membranes, tachycardia, hypotension", node: "dehydration", presents: ["dehydration", "shock-presentation"] },
      { text: "Deep, sighing respiration; sweet-smelling breath", node: "breathing" },
      { text: "Fever or a focus of infection", node: "trigger", presents: ["fever"] },
      { text: "A child who is drowsy, breathing fast and dehydrated", node: "dehydration", presents: ["the-sick-child"] },
    ],
    labs: [
      { text: "Raised glucose; blood ketones 3 mmol/L or more", node: "acidosis" },
      { text: "Venous pH below 7.3 or bicarbonate below 15 mmol/L", node: "acidosis" },
      { text: "Potassium normal or high at presentation; raised urea and creatinine", node: "potassium", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary glucose and blood ketones at the bedside",
        shows: {
          beginner: "Finger-prick tests showing high sugar and high ketones within a minute.",
          student: "Capillary glucose above 11 mmol/L with blood ketones above 3 mmol/L (or urine ketones ++ or more), plus venous pH below 7.3 and/or bicarbonate below 15 mmol/L; blood beta-hydroxybutyrate is preferred to urine ketones for diagnosis and monitoring.",
        },
        node: "acidosis",
        claims: ["EN-DKA-001"],
      },
      { test: "Venous blood gas", shows: "pH, bicarbonate and potassium within minutes. Venous samples are adequate; arterial puncture is not routinely needed.", node: "acidosis", claims: ["EN-DKA-001"] },
    ],
    confirmatory: [
      { test: "Laboratory glucose, urea and electrolytes", shows: "Confirms the triad, measures potassium and kidney function and allows the anion gap to be calculated.", node: "potassium", claims: ["EN-DKA-001"] },
    ],
    definitive: [
      { test: "Search for the precipitant: full blood count, CRP, blood and urine cultures, chest X-ray, ECG, pregnancy test where relevant", shows: "Infection, myocardial infarction or another trigger. A raised white cell count occurs in DKA without infection.", node: "trigger", claims: ["EN-DKA-001"] },
      { test: "Repeated ketones and glucose hourly, and venous pH, bicarbonate and potassium at intervals during treatment", shows: "Response to treatment, falling potassium and resolution.", node: "potassium", claims: ["EN-DKA-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment, large-bore intravenous access and 0.9% sodium chloride: if systolic BP is below 90 mmHg, 500 mL over 10 to 15 minutes (repeat while awaiting senior help), otherwise the first litre over 60 minutes; more cautious fluids at age 18 to 25, in older people, pregnancy, and heart or kidney failure", claims: ["EN-DKA-001"] },
      { action: "Fixed-rate intravenous insulin infusion at 0.1 units/kg/hour, started after fluids have begun", claims: ["EN-DKA-001"] },
      { action: "Potassium: none if above 5.5 mmol/L; 40 mmol per litre of fluid at 3.5 to 5.5 mmol/L; below 3.5 mmol/L needs senior review and additional potassium", claims: ["EN-DKA-001"] },
    ],
    firstLine: [
      { action: "Continue the patient's usual long-acting (basal) insulin throughout", claims: ["EN-DKA-001"] },
      { action: "When glucose falls below 14 mmol/L, add 10% glucose at 125 mL/hour alongside the saline, consider reducing the insulin infusion to 0.05 units/kg/hour, and continue it", detail: "The target is clearance of ketones; stopping insulin because glucose is normal lets ketosis return.", claims: ["EN-DKA-001"] },
      { action: "Treat the precipitant; give thromboprophylaxis unless contraindicated; monitor fluid balance, observations and conscious level", claims: ["EN-DKA-001", "EN-DKA-020"] },
    ],
    definitive: [
      { action: "Resolution is ketones below 0.6 mmol/L and venous pH above 7.3. When the patient is eating and drinking, give subcutaneous short-acting insulin with a meal and stop the infusion 30 minutes later; the specialist diabetes team manages the conversion", claims: ["EN-DKA-001"] },
      { action: "Before discharge: diabetes specialist team review, education on sick day rules and ketone testing, and a plan addressing why it happened", claims: ["EN-DKA-001", "EN-DKA-020"] },
    ],
    escalation: [
      { action: "Involve critical care for severe DKA: very low pH or bicarbonate, very high ketones, hypokalaemia on admission, reduced consciousness, persistent hypotension, or pregnancy, heart or kidney failure", claims: ["EN-DKA-020"] },
      { action: "Children and young people: follow the paediatric protocol with more cautious, weight-based fluids, and treat suspected cerebral oedema immediately with hyperosmolar therapy and senior help", claims: ["EN-DKA-001", "EN-DKA-020"] },
    ],
  },
  reasoning: [
    { answer: "Insulin holds fat in store, stops the liver making ketones and glucose, and keeps potassium inside cells." },
    { answer: "Insulin is absent or overwhelmed by stress hormones, so fat is converted to ketone acids and the liver releases glucose unchecked." },
    { answer: "Acidosis, an osmotic diuresis with several litres of fluid lost, and total body potassium depletion hidden by a shift out of cells." },
    { answer: "Hours to days of thirst, polyuria, vomiting and abdominal pain, then deep breathing, dehydration and drowsiness." },
    { answer: "Hyperosmolar hyperglycaemic state, alcoholic or starvation ketoacidosis, lactic acidosis, sepsis, salicylate poisoning, and an acute abdomen." },
    { answer: "Reduced consciousness, hypotension, a very low pH, hypokalaemia at presentation, and any headache or falling conscious level during treatment." },
    { answer: "Restore volume first, then give steady insulin to switch off ketone production, replace potassium ahead of its fall, give glucose so insulin can continue, and treat the trigger." },
    { answer: "The potassium level decides whether insulin can safely proceed; age decides the fluid regimen; an SGLT2 inhibitor means the glucose may look reassuring when the patient is not." },
  ],
  twist: {
    change: "A 58-year-old man with type 2 diabetes on an SGLT2 inhibitor has vomiting and abdominal pain two days after a hernia repair. His glucose is 9.8 mmol/L, pH 7.14 and blood ketones 5.1 mmol/L.",
    consequence: "This is ketoacidosis with a near-normal glucose. The glucose does not exclude it: the drug keeps glucose low by forcing it into the urine while fasting and surgical stress drive ketone production. Stop the SGLT2 inhibitor and treat as DKA, with glucose infused from the start so that insulin can be given.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why 10% glucose is added, and the insulin infusion continued, once the blood glucose has fallen below 14 mmol/L in DKA.",
      prompt: "What is the insulin there to do?",
      keyPoints: ["Glucose falls faster than ketones clear", "Insulin is needed to suppress lipolysis and ketogenesis", "Stopping insulin lets ketoacidosis return", "Glucose infusion prevents hypoglycaemia while insulin continues", "End point is ketones and pH, not glucose"],
      model: "Glucose corrects within hours, largely through rehydration, but ketone production stops only while insulin is acting, and clearing ketones takes longer. If insulin were reduced because the glucose looked normal, ketosis would persist or return. Glucose is therefore infused to prevent hypoglycaemia so that insulin can continue until ketones are below 0.6 mmol/L and pH is above 7.3.",
      rule: "In DKA, insulin treats the ketones; glucose lets you keep giving it.",
    },
    q2: {
      kind: "recognition",
      stem: "A 14-year-old boy with three weeks of thirst and weight loss has abdominal pain and vomiting. He is breathing deeply at 34 breaths per minute with a clear chest and normal oxygen saturation.",
      prompt: "What is the bedside test, and the diagnosis it will confirm?",
      keyPoints: ["Polyuria, weight loss, vomiting, abdominal pain", "Deep rapid breathing with a clear chest: metabolic acidosis", "Capillary glucose and ketones", "DKA as first presentation of type 1 diabetes"],
      model: "Capillary glucose and blood ketones. This is diabetic ketoacidosis as the first presentation of type 1 diabetes: the breathing is compensation for a metabolic acidosis, not a chest problem, and the abdominal pain is not surgical.",
      answerLabel: "DKA: check glucose and ketones",
      rule: "Breathless with a clear chest and normal saturations: check the gas and the glucose.",
    },
    q3: {
      kind: "management",
      stem: "A 24-year-old woman with DKA has had her first litre of 0.9% sodium chloride and insulin has been running for an hour. Her potassium has fallen from 5.2 to 3.9 mmol/L and she is passing urine.",
      lead: "What is the most appropriate next step?",
      options: [
        { text: "Add potassium chloride to the next bag of 0.9% sodium chloride", why: "Correct. Replace within the range 3.5 to 5.5 mmol/L, because the level will keep falling." },
        { text: "Stop the insulin infusion until potassium is above 5.0 mmol/L", why: "Insulin is essential; it is paused only for significant hypokalaemia under senior advice.", errorType: "threshold" },
        { text: "Continue fluids without potassium since the level is normal", why: "A normal value on a falling trend with a depleted body store will become low.", errorType: "mechanism" },
        { text: "Give intravenous sodium bicarbonate", why: "Not routinely used; it lowers potassium further and does not improve outcome.", errorType: "knowledge" },
        { text: "Give a rapid undiluted potassium bolus", why: "Bolus intravenous potassium can cause fatal arrhythmia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Potassium is added to fluids unless the level is above 5.5 mmol/L or the patient is anuric. Anticipate the fall.",
      rule: "Potassium 5.5 or below and passing urine: replace.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old man with type 1 diabetes is admitted with DKA. He normally takes insulin glargine at night and rapid-acting insulin with meals. The fixed-rate infusion has been started.",
      lead: "What should happen to his usual insulin glargine?",
      options: [
        { text: "Continue it at the usual dose and time", why: "Correct. Basal insulin continues so there is background cover when the infusion stops." },
        { text: "Stop it until the infusion is discontinued", why: "Leaves no basal insulin on board and risks rebound ketosis when the infusion ends.", errorType: "sequencing" },
        { text: "Double it while he is acidotic", why: "The infusion is treating the acidosis; doubling adds hypoglycaemia risk.", errorType: "application" },
        { text: "Replace it with a sliding scale adjusted to glucose", why: "A variable-rate infusion titrated to glucose under-treats ketosis.", errorType: "mechanism" },
        { text: "Convert it to twice-daily mixed insulin", why: "No reason to change regimen during the acute episode.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Long-acting insulin is continued alongside the fixed-rate infusion; mealtime insulin restarts when he is eating.",
      rule: "Keep the basal going.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 48-year-old man who drinks heavily has vomited for two days and eaten nothing. pH is 7.21, bicarbonate 12 mmol/L, blood ketones 5.5 mmol/L, glucose 4.9 mmol/L. He has no history of diabetes and takes no medicines.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Alcoholic ketoacidosis", why: "Correct. Ketoacidosis with normal or low glucose after a binge with vomiting and starvation." },
        { text: "Diabetic ketoacidosis", why: "Glucose is normal, with no diabetes and no SGLT2 inhibitor.", errorType: "discrimination" },
        { text: "Hyperosmolar hyperglycaemic state", why: "Requires marked hyperglycaemia, and is not ketotic.", errorType: "knowledge" },
        { text: "Respiratory acidosis", why: "The low bicarbonate and ketones show a metabolic acidosis.", errorType: "reading" },
        { text: "Hypoglycaemia", why: "Glucose is within the normal range.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Not all ketoacidosis is diabetic. Here the treatment is intravenous thiamine, glucose and saline, not an insulin infusion.",
      rule: "Ketoacidosis needs a cause: diabetes, alcohol or starvation.",
    },
  },
  levels: {
    "Insulin lack plus stress hormones": { beginner: "No insulin, often during an illness" },
    "Unrestrained fat breakdown and ketone production": { beginner: "Fat is burned into ketone acids" },
    "Hyperglycaemia and osmotic diuresis": { beginner: "Sugar pours out in the urine, taking water" },
    "Ketonaemia with raised anion gap metabolic acidosis": { beginner: "The blood turns acidic" },
    "Kussmaul breathing and ketotic breath": { beginner: "Deep, fast breathing" },
    "Vomiting and abdominal pain": { beginner: "Sickness and tummy pain" },
    "Severe dehydration and shock": { beginner: "Very dry, low blood pressure" },
    "Normal or high plasma potassium despite total body depletion": { beginner: "Potassium looks normal but the body is short" },
    "Hypokalaemic arrhythmia, cerebral oedema, hypoglycaemia": { beginner: "Dangers during treatment" },
  },
  enquiry: {
    opening: "Most deaths from ketoacidosis in children are caused by brain swelling that appears after treatment has begun, when the blood tests are improving.",
    questions: [
      {
        question: "Why do some children develop cerebral oedema during treatment of DKA?",
        status: "debated",
        answer: {
          beginner: "Nobody is completely sure. The long-held idea was that giving fluid too fast makes water rush into the brain. Newer research suggests the brain may already be injured by the illness itself, before any treatment.",
          student: "The osmotic theory holds that brain cells accumulate osmotically active particles during hyperglycaemia and swell when plasma osmolality falls quickly. An alternative is that dehydration and acidosis cause cerebral hypoperfusion, with vasogenic oedema on reperfusion. Reported risk factors include younger age, new-onset diabetes, severe acidosis and high urea at presentation.",
          advanced: "A large randomised comparison of faster and slower fluid regimens in children found no clear difference in neurological outcomes, which weakened the simple osmotic account and led UK paediatric guidance to move away from strict fluid restriction. Protocols remain more cautious than in adults, and treatment of suspected oedema must not wait for imaging.",
        },
        discriminate: "If fluid rate were the main cause, slower rehydration should reduce neurological injury; if hypoperfusion is, earlier restoration of circulation should.",
        limits: "Clinically apparent cerebral oedema is rare, so trials rely on subtler neurological measures and cannot exclude a small effect of fluid rate on the severest outcome.",
        claims: ["EN-DKA-010", "EN-DKA-020"],
      },
    ],
  },
  sources: [S.jbdsDka, S.ng17, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-DKA-010", text: "Insulin and counter-regulatory hormone control of lipolysis, ketogenesis and hepatic glucose output; osmotic diuresis and fluid and electrolyte losses; raised anion gap acidosis and respiratory compensation; potassium shifts and total body depletion; precipitants; clinical features; euglycaemic ketoacidosis with SGLT2 inhibitors; alcoholic ketoacidosis; complications of treatment and theories of cerebral oedema. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-DKA-001", text: "Diagnosis: capillary glucose above 11 mmol/L, ketones above 3 mmol/L (or urine ketones ++), venous pH below 7.3 and/or bicarbonate below 15 mmol/L; 0.9% sodium chloride (500 mL over 10 to 15 minutes if SBP below 90, else 1 L over 60 minutes, then 1 L over 2 h, 2 h, 4 h, 4 h, 6 h); FRIII 0.1 units/kg/hour; continue long-acting insulin; potassium by level (over 5.5 nil, 3.5 to 5.5 40 mmol/L, below 3.5 senior review); 10% glucose 125 mL/hour below 14 mmol/L with optional reduction to 0.05 units/kg/hour; targets ketones falling 0.5 mmol/L/hour, bicarbonate rising and glucose falling 3 mmol/L/hour; precipitant investigations; LMWH thromboprophylaxis; resolution ketones below 0.6 mmol/L and pH above 7.3; stop FRIII 30 minutes after subcutaneous insulin; specialist team review; paediatric (BSPED) protocol for those under paediatric care. NICE NG17 agrees: isotonic saline, IV insulin infusion, glucose-containing fluids at 10 to 15 mmol/L, early potassium, no routine bicarbonate or phosphate.", source: "jbds-dka-2023", locator: "JBDS 02 single page treatment pathway (March 2023, updated), boxes 1 to 6; NICE NG17 recommendations 1.10.2 to 1.10.12", review: "unreviewed" },
    { id: "EN-DKA-020", text: "Severity criteria for critical care, sick day rules education, and cerebral oedema treatment in children. Not in the parts of the JBDS pathway or NICE NG17 that were read; not yet checked.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
