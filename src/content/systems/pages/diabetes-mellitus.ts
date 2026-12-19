import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Diabetes mellitus, type 1 and type 2. Teaching draft, not clinically reviewed.
 * Diagnosis and management are written from general UK teaching and have not been checked against guidance.
 * Diabetic ketoacidosis, nephropathy, neuropathy and retinopathy have their own pages.
 */
export const diabetesMellitus: TopicPage = {
  slug: "diabetes-mellitus",
  vignette: {
    text:
      "A 54-year-old bus driver attends for a routine health check. He has been more tired than usual, gets up twice a night to pass urine and has had two episodes of balanitis this year. His body mass index is 33 kg/m2, his waist has grown over the past decade and his mother had the same condition in her sixties. Blood pressure is 148/92 mmHg. HbA1c is 68 mmol/mol, and a repeat two weeks later is 66 mmol/mol.",
    question: "His pancreas is still making insulin. Why is his blood glucose high, and why did it take years to show?",
    reveal:
      "Type 2 diabetes. His liver, muscle and fat have become resistant to insulin, and for years his beta cells compensated by making more. Glucose rose only when the beta cells began to fail. Glucose spilling into urine draws water with it, causing nocturia, and feeds candida. Management is structured education, diet, activity and weight loss, metformin with further agents chosen by cardiovascular and renal risk, and above all control of blood pressure and lipids and yearly screening of eyes, feet and kidneys.",
  },
  summary: {
    beginner:
      "Diabetes means the sugar level in the blood stays too high. Insulin is the hormone that moves sugar from the blood into the body's cells. In type 1 the body's own defences destroy the cells that make insulin, so insulin injections are needed for life. In type 2, which is much commoner, the body stops responding well to insulin and the pancreas cannot keep up. Over years high sugar damages blood vessels, eyes, kidneys and nerves, so treatment aims to protect them.",
    student:
      "Diabetes mellitus is chronic hyperglycaemia from deficient insulin secretion, insulin action or both. Type 1 is autoimmune beta-cell destruction with absolute insulin deficiency, usually presenting in the young over days to weeks with polyuria, polydipsia, weight loss and ketosis. Type 2 is insulin resistance with progressive beta-cell failure, linked to obesity, family history and ethnicity, often asymptomatic for years. Diagnosis: fasting plasma glucose of 7.0 mmol/L or more, random or 2-hour oral glucose tolerance test (OGTT) glucose of 11.1 mmol/L or more, or glycated haemoglobin (HbA1c) of 48 mmol/mol or more; one result with symptoms, two without. Type 1 needs insulin from diagnosis (basal-bolus or pump). Type 2: education, lifestyle, metformin, then agents chosen by comorbidity such as sodium-glucose cotransporter 2 (SGLT2) inhibitors. Both need blood pressure and lipid control and annual screening for retinopathy, kidney disease and foot disease.",
    advanced:
      "HbA1c is unreliable when red cell lifespan is altered (haemolysis, haemoglobinopathy, recent transfusion, iron deficiency, pregnancy, advanced kidney disease) and must not be used where hyperglycaemia has developed rapidly, as in suspected type 1, children, or steroid treatment. Other forms matter: monogenic diabetes, latent autoimmune diabetes in adults, pancreatic diabetes after pancreatitis, surgery or in cystic fibrosis and haemochromatosis, and drug-induced diabetes. The binary type 1 and type 2 model misclassifies a meaningful minority; C-peptide and islet autoantibodies help when the picture is atypical.",
  },
  normal: {
    beginner:
      "After a meal the pancreas releases insulin. Insulin lets muscle and fat take up sugar and tells the liver to stop releasing it. Between meals insulin falls and the liver releases stored sugar to keep the level steady.",
    student:
      "Beta cells secrete insulin in response to glucose, amplified by the gut incretins GLP-1 and GIP. Insulin drives glucose uptake in muscle and fat through GLUT4, suppresses hepatic glucose output and inhibits lipolysis and ketogenesis. Glucagon opposes it in the fasting state.",
    advanced: "The kidney filters glucose freely and reabsorbs it through SGLT2 in the proximal tubule up to a threshold of roughly 10 mmol/L, above which glycosuria appears.",
  },
  keyPoints: [
    "Diagnosis: fasting glucose 7.0 mmol/L or more, random or 2-hour glucose 11.1 mmol/L or more, or HbA1c 48 mmol/mol or more.",
    "Without symptoms, a second abnormal test is needed.",
    "Young, thin, short history, weight loss or ketones: treat as type 1 and start insulin the same day.",
    "Type 1 must never stop basal insulin, even when not eating.",
    "In type 2, blood pressure and lipid control prevent more harm than glucose control alone.",
    "Every year: HbA1c, eyes, feet, urine albumin:creatinine ratio, kidney function, blood pressure and lipids.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Autoimmune beta-cell loss (type 1) or insulin resistance with obesity (type 2)",
      why: {
        beginner: "In type 1 the immune system destroys the insulin-making cells. In type 2 excess body fat, inheritance and age make the body respond poorly to insulin.",
        student: "Type 1: T-cell-mediated destruction with islet autoantibodies (GAD, IA-2, ZnT8) and HLA susceptibility. Type 2: visceral and ectopic fat in liver and muscle impair insulin signalling, on a polygenic background.",
      },
      claims: ["EN-DM-010"],
    },
    {
      id: "insulin",
      kind: "process",
      label: "Too little insulin action",
      from: [{ id: "cause", verb: "leads to", type: "causes" }],
      why: {
        beginner: "Either there is no insulin, or there is insulin but the body does not respond to it and the pancreas tires.",
        student: "Absolute deficiency in type 1. In type 2 beta cells first compensate with hyperinsulinaemia, then fail progressively, which is why treatment needs intensifying over time.",
      },
      claims: ["EN-DM-010"],
    },
    {
      id: "hyper",
      kind: "lab",
      label: "Hyperglycaemia and raised HbA1c",
      from: [{ id: "insulin", verb: "lets the liver release glucose and stops muscle taking it up, causing", type: "causes" }],
      why: "Unrestrained hepatic glucose output raises fasting glucose; reduced peripheral uptake raises glucose after meals. Glucose attaches to haemoglobin in proportion to its average level over the preceding two to three months.",
      claims: ["EN-DM-010"],
    },
    {
      id: "osmotic",
      kind: "symptom",
      label: "Polyuria, thirst, tiredness and recurrent thrush",
      from: [{ id: "hyper", verb: "exceeds the renal threshold, causing", type: "causes" }],
      predict: "The kidney can reabsorb only so much glucose. What happens to water when glucose is left in the urine?",
      why: {
        beginner: "Sugar spills into the urine and drags water with it, so the person passes more urine and becomes thirsty. Sugary urine also encourages thrush.",
        student: "Glycosuria causes an osmotic diuresis with polyuria, nocturia and polydipsia; blurred vision follows osmotic change in the lens; candidal and skin infections are common.",
      },
      claims: ["EN-DM-010"],
    },
    {
      id: "catabolism",
      kind: "symptom",
      label: "Weight loss and ketones (insulin deficiency)",
      from: [{ id: "insulin", verb: "when severe releases fat and protein breakdown, causing", type: "causes" }],
      why: {
        beginner: "With no insulin the body burns fat and muscle instead of sugar and makes acids called ketones.",
        student: "Unrestrained lipolysis and proteolysis cause weight loss; fatty acids are converted to ketone bodies. Typical of type 1; the small amount of insulin in type 2 is usually enough to suppress ketogenesis.",
      },
      claims: ["EN-DM-010"],
    },
    {
      id: "emergency",
      kind: "complication",
      label: "Diabetic ketoacidosis or hyperosmolar hyperglycaemic state",
      from: [
        { id: "catabolism", verb: "progresses to", type: "causes" },
        { id: "osmotic", verb: "with severe dehydration leads to", type: "risk" },
      ],
      why: "Ketoacidosis in insulin deficiency; in type 2, very high glucose with profound dehydration and hyperosmolality but little ketosis, typically in older people over days.",
      claims: ["EN-DM-010"],
    },
    {
      id: "micro",
      kind: "complication",
      label: "Microvascular disease: retina, kidney, nerve",
      from: [{ id: "hyper", verb: "over years damages small vessels, causing", type: "causes" }],
      why: {
        beginner: "Years of high sugar damage the smallest blood vessels in the eyes, kidneys and nerves.",
        student: "Risk rises with duration and degree of hyperglycaemia and with blood pressure. Tissues that take up glucose without insulin are most affected. Often present at diagnosis in type 2.",
      },
      claims: ["EN-DM-010"],
    },
    {
      id: "macro",
      kind: "complication",
      label: "Macrovascular disease: heart attack, stroke, peripheral arterial disease",
      from: [{ id: "cause", verb: "with hypertension and dyslipidaemia accelerates atherosclerosis, causing", type: "risk" }],
      why: "Cardiovascular disease is the leading cause of death in diabetes. It depends on blood pressure, lipids and smoking at least as much as on glucose.",
      claims: ["EN-DM-010"],
    },
    {
      id: "hypo",
      kind: "complication",
      label: "Hypoglycaemia from insulin or sulfonylureas",
      from: [{ id: "insulin", verb: "when treated carries the risk of", type: "risk" }],
      why: "Too much insulin for the food eaten or energy used: sweating, tremor, hunger and palpitations, then confusion, seizures and coma. Repeated episodes blunt the warning symptoms.",
      claims: ["EN-DM-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Type 1", "Type 2", "Gestational", "Monogenic", "Pancreatic", "Steroid-induced"] },
    { label: "Symptoms", items: ["Polyuria", "Thirst", "Weight loss", "Tiredness", "Blurred vision", "Thrush"] },
    { label: "Emergencies", items: ["Diabetic ketoacidosis", "Hyperosmolar hyperglycaemic state", "Hypoglycaemia"] },
    { label: "Chronic complications", items: ["Retinopathy", "Nephropathy", "Neuropathy", "Foot ulcer", "Ischaemic heart disease", "Stroke", "Peripheral arterial disease"] },
    { label: "Glucose-lowering medicines", items: ["Insulin", "Metformin", "SGLT2 inhibitor", "GLP-1 receptor agonist", "DPP-4 inhibitor", "Sulfonylurea", "Pioglitazone"] },
    { label: "Annual review", items: ["HbA1c", "Retinal screening", "Foot check", "Albumin:creatinine ratio", "Blood pressure", "Lipids"] },
  ],
  presentation: {
    symptoms: [
      { text: "Passing urine often, including at night", node: "osmotic", presents: ["urinary-symptoms"], claims: ["EN-DM-010"] },
      { text: "Excessive thirst", node: "osmotic", presents: ["polydipsia-thirst"] },
      { text: "Tiredness", node: "osmotic", presents: ["fatigue"] },
      { text: "Unintended weight loss, especially in type 1", node: "catabolism", presents: ["weight-loss"] },
      { text: "Blurred vision", node: "osmotic", presents: ["vision-change-loss-acute-and-gradual"] },
      { text: "Recurrent genital thrush or skin infections", node: "osmotic", presents: ["vulval-itching-lesion"] },
      { text: "No symptoms: found on screening or when a complication presents", node: "hyper", presents: ["wellbeing-checks"] },
    ],
    signs: [
      { text: "Central obesity; acanthosis nigricans (insulin resistance)", node: "cause" },
      { text: "Dehydration, deep sighing breathing or ketones on the breath", node: "emergency", presents: ["dehydration"] },
      { text: "Reduced foot sensation, absent pulses or retinopathy at diagnosis in type 2", node: "micro" },
    ],
    labs: [
      { text: "Raised plasma glucose and HbA1c", node: "hyper" },
      { text: "Glycosuria; ketones in blood or urine in insulin deficiency", node: "catabolism", presents: ["abnormal-urinalysis"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "HbA1c, or fasting or random plasma glucose",
        shows: {
          beginner: "A blood test showing the sugar level now (glucose) or the average over the past two to three months (HbA1c).",
          student: "Diagnostic at HbA1c 48 mmol/mol or more, fasting glucose 7.0 mmol/L or more, or random glucose 11.1 mmol/L or more. With symptoms one result suffices; without, repeat. Use glucose, not HbA1c, when onset is rapid or red cell turnover is abnormal.",
        },
        node: "hyper",
        claims: ["EN-DM-020"],
      },
      { test: "Capillary blood ketones (or urine ketones) in anyone unwell or with suspected type 1", shows: "Insulin deficiency and risk of ketoacidosis, which needs same-day hospital assessment.", node: "catabolism", claims: ["EN-DM-020"] },
    ],
    confirmatory: [
      { test: "Oral glucose tolerance test where results are borderline, and in pregnancy", shows: "A 2-hour glucose of 11.1 mmol/L or more is diagnostic outside pregnancy; pregnancy has its own thresholds.", node: "hyper", claims: ["EN-DM-020"] },
      { test: "Islet autoantibodies and C-peptide when the type is uncertain", shows: "Autoimmunity and remaining insulin secretion. Type 1 is otherwise a clinical diagnosis and insulin is not delayed for results.", node: "cause", claims: ["EN-DM-020"] },
    ],
    definitive: [
      { test: "Baseline and annual complication screen: retinal photography, foot examination, urine albumin:creatinine ratio, eGFR, lipids, blood pressure", shows: "Established microvascular and macrovascular disease and modifiable risk.", node: "micro", claims: ["EN-DM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Suspected type 1, or any new diabetes with ketosis or vomiting: same-day referral and start insulin", claims: ["EN-DM-020"] },
      { action: "Hypoglycaemia: fast-acting oral glucose if conscious and able to swallow; intravenous glucose or intramuscular glucagon if not; then a longer-acting carbohydrate and a search for the cause", claims: ["EN-DM-020"] },
    ],
    firstLine: [
      { action: "Structured education, dietary advice, physical activity, weight management and stopping smoking for everyone", detail: "Substantial weight loss can put type 2 diabetes into remission.", claims: ["EN-DM-020"] },
      { action: "Type 1: multiple daily injection basal-bolus insulin or an insulin pump, carbohydrate counting, glucose monitoring (increasingly continuous), sick day rules and ketone testing", claims: ["EN-DM-020"] },
      { action: "Type 2 (NICE, updated February 2026): start modified-release metformin together with an SGLT2 inhibitor for most adults; an SGLT2 inhibitor alone if metformin is not suitable. Add subcutaneous semaglutide if there is atherosclerotic cardiovascular disease. Different choices apply when eGFR is below 30, in frailty and in early-onset type 2 diabetes", detail: "SGLT2 inhibitors are given as much for heart and kidney protection as for glucose. Metformin commonly causes gastrointestinal upset. SGLT2 inhibitors can cause genital thrush, volume depletion and, rarely, ketoacidosis with near-normal glucose.", claims: ["EN-DM-001"] },
    ],
    definitive: [
      { action: "Type 2 not at an individual glycaemic target: usually add a DPP-4 inhibitor, then a sulfonylurea, pioglitazone or insulin-based treatment; with obesity, consider a GLP-1 receptor agonist or tirzepatide after at least 3 months of initial therapy", claims: ["EN-DM-001"] },
      { action: "Cardiovascular protection: treat blood pressure, offer a statin according to risk, and use an ACE inhibitor or angiotensin receptor blocker when albuminuria is present", claims: ["EN-DM-020"] },
      { action: "Annual review with retinal screening, foot risk assessment, kidney tests and vaccination; pre-conception counselling for women", claims: ["EN-DM-020"] },
    ],
    escalation: [
      { action: "Refer to specialist teams: all type 1, pregnancy, recurrent severe hypoglycaemia, active foot problems (urgently to the multidisciplinary foot service), and uncertain type", claims: ["EN-DM-020"] },
      { action: "Advise on driving: people treated with insulin or other medicines that cause hypoglycaemia must follow DVLA rules on glucose testing and reporting", claims: ["EN-DM-020"] },
    ],
  },
  reasoning: [
    { answer: "Insulin from beta cells moves glucose into muscle and fat, switches off liver glucose output and prevents fat breakdown and ketone formation." },
    { answer: "Type 1: the beta cells are destroyed. Type 2: tissues resist insulin and beta cells gradually fail to compensate." },
    { answer: "Glucose rises, spills into urine and causes osmotic symptoms; severe deficiency causes ketosis; years of exposure damage small and large vessels." },
    { answer: "Type 1: days to weeks of thirst, polyuria and weight loss, sometimes in ketoacidosis. Type 2: often no symptoms, or tiredness, infections or a complication." },
    { answer: "For polyuria and thirst: hypercalcaemia, vasopressin disorders, diuretics. For hyperglycaemia: steroids, acute illness, pancreatic disease, monogenic diabetes." },
    { answer: "Ketones, vomiting, abdominal pain, drowsiness or rapid breathing; severe dehydration with confusion in an older person; any hypoglycaemia with reduced consciousness; a hot, swollen or ulcerated foot." },
    { answer: "Replace insulin where it is absent; where it is resisted, reduce resistance and glucose load first, then add agents; in both, protect vessels through blood pressure, lipids and screening." },
    { answer: "Ketones or rapid weight loss change the label to insulin deficiency; heart failure, kidney disease, frailty and hypoglycaemia risk change both the drug choice and how tight the target should be." },
  ],
  twist: {
    change: "The patient is instead a slim 27-year-old with three weeks of thirst, 6 kg of weight loss, a random glucose of 22 mmol/L and blood ketones of 2.1 mmol/L.",
    consequence: "This is type 1 diabetes until proven otherwise. He needs same-day specialist assessment and insulin, not metformin and a review in three months; HbA1c is not needed to diagnose him and may be misleadingly modest after so short a history.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why ketoacidosis is typical of type 1 diabetes but uncommon in type 2, even when glucose is very high.",
      prompt: "How much insulin does it take to stop fat breakdown, compared with controlling glucose?",
      keyPoints: ["Insulin inhibits lipolysis and ketogenesis", "This needs far less insulin than glucose control", "Type 1: absolute deficiency, so lipolysis is unrestrained", "Type 2: residual insulin suppresses ketone production", "Glucose still rises because of resistance"],
      model: "Suppressing lipolysis and ketogenesis needs much less insulin than driving glucose into tissues. In type 1 there is no insulin, so fatty acids flood the liver and are turned into ketones. In type 2 the remaining insulin is too little to overcome resistance and control glucose but is enough to restrain ketone production.",
      rule: "A little insulin stops ketones; it takes much more to control glucose.",
    },
    q2: {
      kind: "recognition",
      stem: "A 9-year-old girl has started wetting the bed after years of being dry. She is drinking more, seems tired and her clothes are loose.",
      prompt: "What must be checked today, and why the urgency?",
      keyPoints: ["Secondary enuresis with thirst and weight loss", "Type 1 diabetes", "Capillary glucose immediately", "Same-day paediatric referral", "Risk of ketoacidosis"],
      model: "New-onset type 1 diabetes. Check a capillary glucose immediately and refer the same day to paediatrics: children can progress to ketoacidosis within hours to days. Do not arrange a fasting test or wait for HbA1c.",
      answerLabel: "Type 1 diabetes: same-day glucose and referral",
      rule: "Toilet, thirsty, tired, thinner: test today.",
    },
    q3: {
      kind: "investigation",
      stem: "A 61-year-old asymptomatic woman has an HbA1c of 51 mmol/mol on a routine check. She is otherwise well with a normal full blood count.",
      lead: "What is needed to make the diagnosis?",
      options: [
        { text: "A second abnormal HbA1c or glucose test", why: "Correct. Without symptoms, diagnosis requires two abnormal results." },
        { text: "Nothing more; one result is diagnostic", why: "One result suffices only when symptoms are present.", errorType: "threshold" },
        { text: "Islet autoantibodies", why: "Used when the type is in doubt, not to establish diabetes.", errorType: "application" },
        { text: "Urine dipstick for glucose", why: "Insensitive and not a diagnostic test.", errorType: "knowledge" },
        { text: "C-peptide", why: "Measures insulin secretion; does not diagnose diabetes.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "The label is lifelong and affects insurance, driving and treatment, so an asymptomatic person needs confirmation with a repeat test.",
      rule: "Symptoms plus one test, or two tests.",
    },
    q4: {
      kind: "management",
      stem: "A 23-year-old woman with type 1 diabetes has gastroenteritis and is eating very little. She asks whether she should stop her insulin until she can eat.",
      lead: "What is the best advice?",
      options: [
        { text: "Continue basal insulin, check glucose and ketones frequently, keep drinking and seek help if ketones rise or vomiting persists", why: "Correct. Illness raises insulin requirement even without food." },
        { text: "Stop all insulin until she is eating normally", why: "Omitting insulin during illness is the classic route to ketoacidosis.", errorType: "mechanism" },
        { text: "Halve all insulin doses and check glucose once a day", why: "Stress hormones raise glucose; monitoring must be more frequent, not less.", errorType: "application" },
        { text: "Switch to metformin while unwell", why: "Metformin cannot replace insulin in type 1.", errorType: "knowledge" },
        { text: "Take only her mealtime insulin", why: "Basal insulin is the dose that prevents ketosis and is the one that must continue.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Sick day rules: never stop basal insulin, test glucose and ketones every few hours, maintain fluids and carbohydrate, and get urgent help for rising ketones or persistent vomiting.",
      rule: "Type 1 and unwell: never stop insulin.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "An 81-year-old woman with type 2 diabetes on metformin is brought in after a week of increasing drowsiness. She is severely dehydrated. Glucose is 46 mmol/L, sodium 156 mmol/L, pH 7.36 and blood ketones 0.8 mmol/L.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Hyperosmolar hyperglycaemic state", why: "Correct. Very high glucose and osmolality with profound dehydration and no significant ketosis or acidosis." },
        { text: "Diabetic ketoacidosis", why: "pH is normal and ketones are low.", errorType: "discrimination" },
        { text: "Lactic acidosis from metformin", why: "There is no acidosis.", errorType: "reading" },
        { text: "Hypoglycaemia", why: "Glucose is very high.", errorType: "reading" },
        { text: "Euglycaemic ketoacidosis", why: "Requires ketoacidosis with near-normal glucose, usually on an SGLT2 inhibitor.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Residual insulin prevents ketosis while an osmotic diuresis over days causes extreme dehydration. Treatment centres on careful fluid replacement, with attention to thrombosis risk.",
      rule: "Very high glucose, very dry, no ketones: hyperosmolar state.",
    },
  },
  levels: {
    "Autoimmune beta-cell loss (type 1) or insulin resistance with obesity (type 2)": { beginner: "No insulin made, or the body ignores it" },
    "Too little insulin action": { beginner: "Insulin is not doing its job" },
    "Hyperglycaemia and raised HbA1c": { beginner: "High blood sugar" },
    "Polyuria, thirst, tiredness and recurrent thrush": { beginner: "Passing urine a lot, thirsty, tired" },
    "Weight loss and ketones (insulin deficiency)": { beginner: "Burning fat and losing weight" },
    "Diabetic ketoacidosis or hyperosmolar hyperglycaemic state": { beginner: "A sugar emergency" },
    "Microvascular disease: retina, kidney, nerve": { beginner: "Damage to eyes, kidneys and nerves" },
    "Macrovascular disease: heart attack, stroke, peripheral arterial disease": { beginner: "Heart attack, stroke and poor leg circulation" },
    "Hypoglycaemia from insulin or sulfonylureas": { beginner: "Sugar too low from treatment" },
  },
  enquiry: {
    opening: "Type 2 diabetes was long taught as inevitably progressive. Some people now return to normal glucose without medicines.",
    questions: [
      {
        question: "Can type 2 diabetes be reversed?",
        status: "emerging",
        answer: {
          beginner: "For some people, yes. Losing a large amount of weight, particularly in the first few years after diagnosis, can bring blood sugar back to normal without tablets. It can return if the weight comes back.",
          student: "Remission, meaning HbA1c below the diagnostic threshold without glucose-lowering medicines, can follow substantial weight loss through low-energy diets or bariatric surgery. It is more likely with shorter duration of diabetes and depends on sustained weight loss.",
          advanced: "The leading explanation is that loss of ectopic fat from liver and pancreas restores hepatic insulin sensitivity and first-phase insulin secretion, implying beta cells are dysfunctional and not dead in early disease. Durability is limited by weight regain, and whether remission lowers long-term complications in proportion is not yet established.",
        },
        discriminate: "Do people who achieve remission have fewer vascular complications over decades than those with equally good glucose control on medication?",
        limits: "Trial participants were selected and motivated, most had short disease duration, and long-term follow-up is still accumulating.",
        claims: ["EN-DM-010"],
      },
      {
        question: "Why does lowering glucose protect the eyes and kidneys more clearly than the heart?",
        status: "debated",
        answer: {
          beginner: "Small vessels are damaged mainly by sugar itself. Large arteries are damaged by many things together, including blood pressure, cholesterol and smoking, so fixing sugar alone helps them less.",
          student: "Intensive glucose control reduces microvascular complications; its effect on heart attack and stroke is smaller, slower to appear, and in some groups very tight control with hypoglycaemia has caused harm. Certain drug classes lower cardiovascular and renal events by mechanisms that appear partly independent of glucose.",
          advanced: "This has shifted practice from a purely glucose-centred model towards choosing agents for organ protection and setting individual targets, looser in frailty. How much of the benefit of newer agents is haemodynamic, metabolic or weight-related remains under study.",
        },
        discriminate: "Outcome trials comparing drugs that reach the same HbA1c but differ in cardiovascular and renal events.",
        limits: "Older trials predate modern statin and blood pressure treatment, so their findings may not transfer directly.",
        claims: ["EN-DM-010", "EN-DM-020"],
      },
    ],
  },
  sources: [S.ng28, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-DM-010", text: "Insulin physiology and the renal glucose threshold; autoimmune pathogenesis of type 1 and insulin resistance with beta-cell failure in type 2; osmotic symptoms, catabolism and ketogenesis; ketoacidosis, hyperosmolar hyperglycaemic state and hypoglycaemia; microvascular and macrovascular complications; other forms of diabetes; limitations of HbA1c; remission with weight loss; differing effects of glucose lowering on small and large vessels. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-DM-001", text: "Type 2 diabetes in adults, medicines up to insulin (February 2026 update): with no relevant comorbidity, heart failure, obesity, or CKD with eGFR 30 or more, offer modified-release metformin and an SGLT-2 inhibitor (SGLT-2 inhibitor alone if metformin contraindicated or not tolerated); with atherosclerotic cardiovascular disease, also offer subcutaneous semaglutide up to 1 mg weekly; eGFR 20 to 29: dapagliflozin or empagliflozin plus a DPP-4 inhibitor; eGFR below 20: consider a DPP-4 inhibitor; frailty: metformin, SGLT-2 inhibitor only if frailty does not make adverse events likely; early onset: consider adding a GLP-1 receptor agonist or tirzepatide. Further medicines: usually add a DPP-4 inhibitor, then a sulfonylurea, pioglitazone or insulin-based treatment; with obesity, consider a GLP-1 receptor agonist or tirzepatide after at least 3 months of initial therapy.", source: "nice-ng28", locator: "Recommendations 1.13.1 to 1.19.2 and 1.25.1 to 1.31.2", review: "unreviewed" },
    { id: "EN-DM-020", text: "Diagnostic thresholds for fasting and random glucose, oral glucose tolerance test and HbA1c, and the need for a repeat test without symptoms; ketone testing; autoantibodies and C-peptide; same-day insulin for suspected type 1; treatment of hypoglycaemia; education and lifestyle; basal-bolus insulin and sick day rules; metformin, SGLT2 inhibitors and further agents in type 2 with individual targets; blood pressure, lipid and renal protection; annual review and screening; referral and driving advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
