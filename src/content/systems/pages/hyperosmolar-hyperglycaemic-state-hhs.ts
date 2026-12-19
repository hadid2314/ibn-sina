import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperosmolar hyperglycaemic state. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; diagnostic thresholds and treatment targets have not been checked
 * against guidance. Follow the local hospital protocol in practice.
 */
export const hyperosmolarHyperglycaemicStateHhs: TopicPage = {
  slug: "hyperosmolar-hyperglycaemic-state-hhs",
  vignette: {
    text:
      "A 78-year-old woman who lives in a care home has become increasingly drowsy over a week. Staff say she has been drinking little and passing a lot of urine, and she was started on prednisolone ten days ago for a flare of chronic obstructive pulmonary disease. She has type 2 diabetes treated with tablets. She is confused, with a dry tongue, a pulse of 118 and blood pressure 92/54 mmHg. Capillary glucose reads 'HI'. Venous pH is 7.36, blood ketones are 0.8 mmol/L, sodium is 152 mmol/L and urea is 24 mmol/L.",
    question: "Why is she so dry and drowsy with such a high glucose, yet not acidotic?",
    reveal:
      "Hyperosmolar hyperglycaemic state. She makes enough insulin to stop ketone production but not enough to control glucose, which the steroid has pushed up. Glucose spilling into the urine has dragged out litres of water over days, concentrating the blood and dulling the brain. Treatment is careful intravenous 0.9% sodium chloride, with insulin held back at first, potassium replacement, thromboprophylaxis and a search for the trigger.",
  },
  summary: {
    beginner:
      "In some people with type 2 diabetes, usually older and often during another illness, blood sugar climbs very high over several days. The sugar spills into the urine and takes a great deal of water with it. The person dries out, the blood becomes thick and concentrated, and they grow confused and drowsy. Treatment is a drip to replace the fluid slowly and safely.",
    student:
      "Hyperosmolar hyperglycaemic state (HHS) is a diabetic emergency, typically in older people with type 2 diabetes, developing over days. Defining features: marked hypovolaemia, glucose of 30 mmol/L or more, serum osmolality of 320 mosmol/kg or more, without significant ketonaemia (3 mmol/L or below) or acidosis (pH above 7.3, bicarbonate of 15 mmol/L or more). Treat with intravenous 0.9% sodium chloride and potassium replacement; start low-dose intravenous insulin only when glucose is no longer falling with fluids alone, or at once if ketones are significantly raised. Lower osmolality gradually, give prophylactic low molecular weight heparin, protect the feet and treat the precipitant. Mortality is higher than in diabetic ketoacidosis.",
    advanced:
      "Calculated osmolality (2 x sodium + glucose + urea) is used to track treatment. Measured sodium often rises as glucose falls, because water moves back into cells; this is expected and is not a reason to switch to hypotonic fluid provided osmolality is falling. Over-rapid correction risks cerebral oedema and osmotic demyelination, while under-treatment prolongs a pro-thrombotic state. Mixed pictures with ketoacidosis occur and are managed with early insulin.",
  },
  normal: {
    beginner: "Insulin moves sugar from blood into cells and tells the liver to stop making more. The kidneys normally reclaim all the sugar they filter, so none is lost in urine.",
    student:
      "Insulin suppresses hepatic glucose output and promotes uptake; much lower concentrations are enough to suppress lipolysis and ketogenesis. Filtered glucose is fully reabsorbed in the proximal tubule until the transport maximum is exceeded.",
    advanced: "Plasma tonicity is set mainly by sodium and glucose; urea crosses membranes freely and contributes to osmolality but little to tonicity. Thirst and vasopressin defend it.",
  },
  keyPoints: [
    "Older person with type 2 diabetes, days of worsening thirst, polyuria and confusion.",
    "Very high glucose and osmolality with little or no ketosis or acidosis.",
    "Fluid is the main treatment; glucose falls with fluid alone at first.",
    "Correct slowly: rapid shifts in osmolality injure the brain.",
    "High risk of thrombosis: give prophylactic low molecular weight heparin.",
  ],
  mechanism: [
    {
      id: "trigger",
      kind: "trigger",
      label: "Type 2 diabetes plus an acute stress",
      why: {
        beginner: "An infection, heart attack, stroke or a medicine such as a steroid raises sugar, often in someone who cannot drink enough.",
        student: "Precipitants: infection, myocardial infarction, stroke, corticosteroids, thiazides, missed treatment, or a first presentation of diabetes. Frailty, dementia and reduced access to water remove the defence of thirst.",
      },
      claims: ["EN-HHS-010"],
    },
    {
      id: "relative",
      kind: "process",
      label: "Relative insulin deficiency",
      from: [{ id: "trigger", verb: "raises counter-regulatory hormones, exposing", type: "causes" }],
      predict: "There is still some insulin. Which needs less insulin to switch off: glucose production or ketone production?",
      why: {
        beginner: "There is not enough insulin to keep sugar down, but there is enough to stop the body making ketone acids.",
        student: "Residual insulin suppresses lipolysis and ketogenesis but cannot overcome insulin resistance and stress hormones, so hepatic glucose output continues and uptake falls.",
      },
      claims: ["EN-HHS-010"],
    },
    {
      id: "glucose",
      kind: "lab",
      label: "Very high glucose without significant ketones or acidosis",
      from: [{ id: "relative", verb: "produces", type: "reveals" }],
      why: {
        beginner: "The sugar is far above the meter's range, but the blood is not acidic.",
        student: "Glucose 30 mmol/L or more; ketones of 3 mmol/L or below, pH above 7.3 and bicarbonate of 15 mmol/L or more separate HHS from ketoacidosis.",
      },
      claims: ["EN-HHS-010"],
    },
    {
      id: "diuresis",
      kind: "process",
      label: "Osmotic diuresis",
      from: [{ id: "glucose", verb: "exceeds renal reabsorption, causing", type: "causes" }],
      why: {
        beginner: "Sugar in the urine pulls water out with it, litre after litre.",
        student: "Glycosuria prevents water reabsorption; water is lost in excess of sodium, with potassium, magnesium and phosphate.",
      },
      claims: ["EN-HHS-010"],
    },
    {
      id: "dry",
      kind: "sign",
      label: "Profound dehydration and hypovolaemia",
      from: [{ id: "diuresis", verb: "over days leads to", type: "causes" }],
      why: {
        beginner: "The body can be many litres short of water. The pulse is fast and the blood pressure low.",
        student: "Deficits are larger than in ketoacidosis because the illness develops over days. Falling renal perfusion reduces glucose excretion and the glucose climbs further.",
      },
      claims: ["EN-HHS-010"],
    },
    {
      id: "osm",
      kind: "lab",
      label: "Serum osmolality 320 mosmol/kg or more, raised sodium and urea",
      from: [{ id: "diuresis", verb: "concentrates the plasma, shown as", type: "reveals" }],
      why: {
        beginner: "The blood is concentrated, like a sauce that has boiled down.",
        student: "Loss of free water raises sodium on top of the glucose; pre-renal acute kidney injury raises urea and creatinine. Osmolality is calculated as 2 x sodium + glucose + urea.",
      },
      claims: ["EN-HHS-010"],
    },
    {
      id: "brain",
      kind: "symptom",
      label: "Confusion, drowsiness, coma",
      from: [{ id: "osm", verb: "draws water out of brain cells, causing", type: "causes" }],
      why: {
        beginner: "Brain cells shrink as water leaves them, and the person becomes muddled and sleepy.",
        student: "Conscious level falls as tonicity rises. Focal signs and seizures can occur and mimic stroke.",
      },
      claims: ["EN-HHS-010"],
    },
    {
      id: "clot",
      kind: "complication",
      label: "Arterial and venous thrombosis",
      from: [{ id: "dry", verb: "thickens the blood, risking", type: "risk" }],
      why: {
        beginner: "Thick, slow-moving blood clots easily, so heart attack, stroke and leg or lung clots are a real danger.",
        student: "Hyperviscosity and hypovolaemia make myocardial infarction, stroke and venous thromboembolism important causes of death.",
      },
      claims: ["EN-HHS-010"],
    },
    {
      id: "shift",
      kind: "complication",
      label: "Cerebral oedema or osmotic demyelination from over-rapid correction",
      from: [{ id: "osm", verb: "if lowered too fast causes", type: "risk" }],
      why: {
        beginner: "The brain has adapted to concentrated blood. If the blood is diluted too quickly, water rushes into the brain or damages its wiring.",
        student: "Brain cells accumulate osmolytes over days of hypertonicity; a rapid fall in plasma tonicity moves water into them. Hence gradual targets for the fall in glucose, sodium and osmolality.",
      },
      claims: ["EN-HHS-010"],
    },
  ],
  mindMap: [
    { label: "Precipitants", items: ["Infection", "Myocardial infarction", "Stroke", "Corticosteroids", "Thiazides", "Poor fluid intake", "New diabetes"] },
    { label: "HHS compared with ketoacidosis", items: ["Days, not hours", "Older, type 2", "Higher glucose", "Little or no ketosis", "Bigger fluid deficit", "Higher mortality"] },
    { label: "Monitoring", items: ["Glucose", "Sodium", "Calculated osmolality", "Potassium", "Fluid balance", "Conscious level"] },
    { label: "Treatment", items: ["0.9% sodium chloride", "Potassium replacement", "Delayed low-dose insulin", "Low molecular weight heparin", "Foot protection", "Treat the cause"] },
    { label: "Complications", items: ["Thrombosis", "Acute kidney injury", "Cerebral oedema", "Osmotic demyelination", "Foot pressure ulcers", "Hypokalaemia"] },
  ],
  presentation: {
    symptoms: [
      { text: "Days of thirst and passing large volumes of urine", node: "diuresis", presents: ["polydipsia-thirst", "urinary-symptoms"] },
      { text: "Increasing confusion and drowsiness", node: "brain", presents: ["confusion-acute-and-chronic", "decreased-loss-of-consciousness"] },
      { text: "Weakness, nausea, symptoms of the triggering illness", node: "trigger", presents: ["fatigue"] },
    ],
    signs: [
      { text: "Dry mucous membranes, tachycardia, hypotension, reduced urine output late on", node: "dry", presents: ["dehydration", "low-blood-pressure"] },
      { text: "Reduced conscious level; sometimes focal weakness or seizures", node: "brain", presents: ["fits-seizures"] },
      { text: "No deep sighing (Kussmaul) breathing and no ketotic breath", node: "glucose" },
    ],
    labs: [
      { text: "Glucose 30 mmol/L or more; ketones of 3 mmol/L or below; pH above 7.3", node: "glucose" },
      { text: "Osmolality 320 mosmol/kg or more; raised sodium, urea and creatinine", node: "osm", presents: ["electrolyte-abnormalities"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Capillary and laboratory glucose, blood ketones, venous blood gas",
        shows: {
          beginner: "How high the sugar is and whether the blood is acidic. In this condition it is not.",
          student: "Marked hyperglycaemia with ketones of 3 mmol/L or below, pH above 7.3 and bicarbonate of 15 mmol/L or more. A raised lactate suggests sepsis or poor perfusion.",
        },
        node: "glucose",
        claims: ["EN-HHS-001"],
      },
      { test: "Urea and electrolytes with calculated osmolality (2 x sodium + glucose + urea)", shows: "Osmolality of 320 mosmol/kg or more, the baseline for tracking treatment, with acute kidney injury and the potassium level.", node: "osm", claims: ["EN-HHS-001"] },
    ],
    confirmatory: [
      { test: "Search for the precipitant: full blood count, C-reactive protein, cultures, chest X-ray, urinalysis, ECG and troponin", shows: "Infection, silent myocardial infarction or another trigger that needs its own treatment.", node: "trigger", claims: ["EN-HHS-001", "EN-HHS-020"] },
    ],
    definitive: [
      { test: "Serial glucose, sodium, potassium and osmolality (hourly at first), with fluid balance and conscious level", shows: "That osmolality is falling steadily and not too fast, and when insulin is needed.", node: "shift", claims: ["EN-HHS-001"] },
      { test: "CT head if conscious level falls or focal signs appear during treatment", shows: "Stroke or cerebral oedema.", node: "shift", claims: ["EN-HHS-001", "EN-HHS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "ABCDE assessment, senior and diabetes team involvement, and intravenous 0.9% sodium chloride to restore circulating volume", claims: ["EN-HHS-001"] },
      { action: "Replace potassium according to the measured level, with cardiac monitoring", claims: ["EN-HHS-001"] },
    ],
    firstLine: [
      { action: "Continue 0.9% sodium chloride, aiming for a gradual fall in glucose and osmolality; an initial rise in sodium is expected and is not on its own a reason to change fluid", claims: ["EN-HHS-001"] },
      { action: "Hold insulin at first. Start a low-dose fixed-rate intravenous insulin infusion when glucose stops falling with fluids alone, or straight away if ketones are significantly raised", claims: ["EN-HHS-001"] },
      { action: "Prophylactic low molecular weight heparin unless contraindicated", claims: ["EN-HHS-001"] },
    ],
    definitive: [
      { action: "Find and treat the precipitant: antibiotics for infection, review of steroids and diuretics, management of myocardial infarction or stroke", claims: ["EN-HHS-001", "EN-HHS-020"] },
      { action: "Daily foot checks and heel protection; encourage eating and drinking as recovery allows; review long-term diabetes treatment with the diabetes team before discharge", claims: ["EN-HHS-001"] },
    ],
    escalation: [
      { action: "Critical care review for a very high osmolality, reduced conscious level, shock, severe electrolyte disturbance or serious comorbidity", claims: ["EN-HHS-001"] },
      { action: "If osmolality is not falling despite adequate fluid balance, seek senior advice about a change to 0.45% sodium chloride", claims: ["EN-HHS-001"] },
    ],
  },
  reasoning: [
    { answer: "Insulin holds glucose down, and far less insulin is needed to prevent ketone formation than to control glucose." },
    { answer: "Stress in someone with type 2 diabetes leaves insulin enough to stop ketosis but not hyperglycaemia." },
    { answer: "Osmotic diuresis over days causes severe water loss, hyperosmolality, kidney injury and thick blood." },
    { answer: "An older person with days of thirst and polyuria who becomes confused, dry and hypotensive." },
    { answer: "Diabetic ketoacidosis, sepsis, stroke, other causes of delirium, hypernatraemic dehydration without diabetes." },
    { answer: "Falling conscious level, shock, a very high or rapidly changing osmolality, low potassium and signs of thrombosis." },
    { answer: "Replace fluid first and slowly, add insulin late and in low dose, replace potassium, prevent clots, treat the cause." },
    { answer: "Significant ketones or acidosis mean a mixed picture and early insulin; heart or kidney failure calls for more cautious fluid." },
  ],
  twist: {
    change: "The same woman has blood ketones of 4.2 mmol/L and a venous pH of 7.21.",
    consequence: "This is a mixed picture with ketoacidosis. Fluid still comes first, but a fixed-rate intravenous insulin infusion is started at the outset because ketone production will not stop without it.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why people with hyperosmolar hyperglycaemic state have extreme hyperglycaemia but little or no ketoacidosis.",
      prompt: "Think about how much insulin each process needs.",
      keyPoints: ["Some insulin is still secreted", "Low concentrations suppress lipolysis and ketogenesis", "Not enough to suppress hepatic glucose output or drive uptake", "Dehydration reduces renal glucose loss, so glucose climbs further"],
      model: "In type 2 diabetes some insulin secretion persists. It is enough to inhibit lipolysis, so fatty acids are not delivered to the liver for ketone production, but too little to overcome insulin resistance and stress hormones. Glucose rises unchecked, and as dehydration lowers kidney perfusion less glucose is excreted and the level climbs higher still.",
      rule: "A little insulin stops ketones but not glucose.",
    },
    q2: {
      kind: "recognition",
      stem: "An 81-year-old man with type 2 diabetes is brought in drowsy after a week of a chest infection. Glucose is 46 mmol/L, sodium 149 mmol/L, urea 22 mmol/L, pH 7.38 and ketones 0.6 mmol/L.",
      prompt: "Calculate the osmolality and name the diagnosis.",
      keyPoints: ["2 x 149 = 298", "Add glucose 46 and urea 22", "Osmolality 366 mosmol/kg", "No ketosis or acidosis"],
      model: "Osmolality is (2 x 149) + 46 + 22 = 366 mosmol/kg. With very high glucose and no ketosis or acidosis this is hyperosmolar hyperglycaemic state, precipitated by infection.",
      answerLabel: "Hyperosmolar hyperglycaemic state",
      rule: "Twice the sodium, plus glucose, plus urea.",
    },
    q3: {
      kind: "management",
      stem: "A 76-year-old woman has hyperosmolar hyperglycaemic state with blood ketones of 0.5 mmol/L. Intravenous access has been secured and her potassium is 4.8 mmol/L.",
      lead: "What is the most appropriate initial treatment?",
      options: [
        { text: "Intravenous 0.9% sodium chloride without insulin", why: "Correct. Fluid restores volume and lowers glucose by itself at first." },
        { text: "Fixed-rate intravenous insulin infusion before any fluid", why: "Insulin moves glucose and water into cells and can cause circulatory collapse in a volume-depleted patient.", errorType: "sequencing" },
        { text: "Intravenous 0.45% sodium chloride", why: "Hypotonic fluid first risks too rapid a fall in osmolality.", errorType: "application" },
        { text: "Intravenous sodium bicarbonate", why: "She is not acidotic and bicarbonate has no role.", errorType: "knowledge" },
        { text: "Subcutaneous rapid-acting insulin and oral fluids", why: "Inadequate for a life-threatening fluid deficit.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Fluid replacement with 0.9% sodium chloride is the main treatment. Low-dose insulin is added only when glucose stops falling with fluid alone, or at once if ketones are significantly raised.",
      rule: "Fluid first, insulin later.",
      safetyCritical: true,
    },
    q4: {
      kind: "management",
      stem: "Six hours into treatment for hyperosmolar hyperglycaemic state, glucose has fallen from 52 to 34 mmol/L and sodium has risen from 150 to 154 mmol/L. Calculated osmolality has fallen. The patient is more alert.",
      lead: "What is the best response to the sodium?",
      options: [
        { text: "Continue 0.9% sodium chloride and keep monitoring osmolality", why: "Correct. Sodium rises as water follows glucose back into cells; the falling osmolality shows treatment is working." },
        { text: "Switch at once to 5% glucose", why: "Would lower tonicity too quickly and raise glucose.", errorType: "mechanism" },
        { text: "Stop fluids", why: "She remains severely fluid depleted.", errorType: "application" },
        { text: "Start a high-dose insulin infusion", why: "Would drop glucose and osmolality too fast.", errorType: "sequencing" },
        { text: "Give hypertonic saline", why: "Used for severe symptomatic hyponatraemia, the opposite problem.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "A rise in sodium is expected as glucose falls. Judge progress by the overall osmolality and the patient; hypotonic fluid is considered only if osmolality fails to fall despite adequate fluid replacement.",
      rule: "Follow the osmolality, not the sodium alone.",
    },
    q5: {
      kind: "discrimination",
      stem: "Two patients arrive with hyperglycaemia and dehydration. One has diabetic ketoacidosis and one has hyperosmolar hyperglycaemic state.",
      lead: "Which feature favours hyperosmolar hyperglycaemic state?",
      options: [
        { text: "Onset over a week with a serum osmolality of 350 mosmol/kg", why: "Correct. A slow onset and marked hyperosmolality are typical." },
        { text: "Deep sighing respiration", why: "Respiratory compensation for the metabolic acidosis of ketoacidosis.", errorType: "discrimination" },
        { text: "Blood ketones of 6 mmol/L", why: "Significant ketonaemia defines ketoacidosis.", errorType: "threshold" },
        { text: "Onset over twelve hours with vomiting and abdominal pain", why: "A rapid onset with abdominal symptoms is typical of ketoacidosis.", errorType: "discrimination" },
        { text: "Bicarbonate of 9 mmol/L", why: "Indicates significant acidosis.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "HHS evolves over days in older people with type 2 diabetes, with higher glucose, greater dehydration and osmolality, and minimal ketosis. Ketoacidosis is rapid, ketotic and acidotic.",
      rule: "Slow, dry and concentrated: HHS. Fast, ketotic and acidotic: ketoacidosis.",
    },
  },
  levels: {
    "Type 2 diabetes plus an acute stress": { beginner: "Diabetes plus another illness" },
    "Relative insulin deficiency": { beginner: "Not quite enough insulin" },
    "Very high glucose without significant ketones or acidosis": { beginner: "Sky-high sugar, blood not acidic" },
    "Osmotic diuresis": { beginner: "Sugar drags water out in urine" },
    "Profound dehydration and hypovolaemia": { beginner: "Severely dried out" },
    "Serum osmolality 320 mosmol/kg or more, raised sodium and urea": { beginner: "Concentrated blood" },
    "Confusion, drowsiness, coma": { beginner: "Muddled and sleepy" },
    "Arterial and venous thrombosis": { beginner: "Blood clots" },
    "Cerebral oedema or osmotic demyelination from over-rapid correction": { beginner: "Brain harm if corrected too fast" },
  },
  enquiry: {
    opening: "The glucose is the most dramatic number on the page, yet the first treatment is salt water and insulin is deliberately held back.",
    questions: [
      {
        question: "Why does glucose fall with fluid alone, and why not give insulin from the start?",
        status: "established",
        answer: {
          beginner: "Refilling the circulation lets the kidneys flush sugar out again and dilutes what is left. Insulin given too soon pushes sugar and water into cells and can empty the circulation further.",
          student: "Restoring volume improves renal perfusion and glycosuria, dilutes plasma and lowers counter-regulatory hormones. Early insulin shifts glucose, water and potassium into cells, risking hypotension, hypokalaemia and a precipitous fall in osmolality.",
          advanced: "The approach rests on physiology and observational experience more than on randomised comparison. Where ketosis is significant the balance changes, because only insulin stops ketogenesis.",
        },
        discriminate: "Charting glucose, sodium and osmolality hourly shows whether fluid alone is still working.",
        limits: "HHS is uncommon and affects frail people, so trial evidence is sparse and protocols are consensus-based.",
        claims: ["EN-HHS-010", "EN-HHS-001"],
      },
      {
        question: "How fast is safe when correcting hyperosmolality?",
        status: "debated",
        answer: {
          beginner: "Slowly, over a day or more. The exact safe speed is not known for certain, so teams aim for a steady, gentle fall.",
          student: "Protocols set limits on the hourly fall in glucose and osmolality and the daily fall in sodium, by analogy with other hypertonic states. Complete normalisation commonly takes up to 72 hours.",
        },
        discriminate: "Outcome data comparing rates of correction would refine the targets.",
        limits: "Targets are extrapolated from hypernatraemia and paediatric ketoacidosis; direct evidence in HHS is limited.",
        claims: ["EN-HHS-001"],
      },
    ],
  },
  sources: [S.jbdsHhs, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-HHS-010", text: "Relative insulin deficiency with suppressed ketogenesis, osmotic diuresis and free water loss, hyperosmolality and its effect on the brain, calculation of osmolality, defining biochemical features, precipitants, thrombotic risk, the expected rise in sodium during treatment, and the hazards of rapid correction. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-HHS-001", text: "JBDS HHS (adults): diagnose clinically plus biochemistry, typically marked hypovolaemia, glucose 30 mmol/L or more, osmolality (2 x sodium + glucose + urea) 320 mOsm/kg or more, ketones 3.0 mmol/L or less, pH above 7.3 and bicarbonate 15 mmol/L or more; mixed DKA/HHS if ketones are above 3.0 with acidosis. Give 0.9% sodium chloride first (losses 100 to 220 mL/kg), replacing about half in 12 hours and the rest in the next 12; check osmolality hourly at first, aiming for a fall of 3 to 8 mOsm/kg/h, glucose falling no more than 5 mmol/L/h and sodium no more than 10 mmol/L in 24 hours; a sodium rise as glucose falls is expected. Switch to 0.45% sodium chloride only if osmolality stops falling despite adequate fluid. Start a fixed-rate insulin infusion at 0.05 units/kg/h only when glucose stops falling with fluid (at once if ketones are significant); add 5% or 10% glucose once below 14 mmol/L; target glucose 10 to 15 mmol/L in the first 24 hours. Potassium 40 mmol/L in fluids if 3.5 to 5.5, none if over 5.5, senior review if under 3.5 or 6.0 or more. Prophylactic LMWH for the whole admission unless contraindicated; daily foot checks; treat the precipitant; refer all cases to the diabetes team. Consider level 2 care for osmolality over 350, sodium over 160, pH below 7.1, GCS below 12, SpO2 below 92%, systolic BP below 90, pulse over 100 or under 60, low urine output, creatinine over 200 or AKI, hypothermia, or a vascular event. Resolution: osmolality below 300, urine output 0.5 mL/kg/h or more, cognition back to baseline, glucose below 15 mmol/L.", source: "jbds-hhs-2022", locator: "Sections 2 to 6 and table 2", review: "unreviewed" },
    { id: "EN-HHS-020", text: "Imaging and cardiac tests in the search for a precipitant, CT head for neurological deterioration, specific precipitant management. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
