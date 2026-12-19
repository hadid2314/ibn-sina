import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Metabolic syndrome: the cluster of central obesity, raised blood pressure, dyslipidaemia and raised glucose.
 * Teaching draft, not clinically reviewed. Written from general UK teaching. Investigation and management
 * points have not yet been checked against NICE or other UK guidance and are flagged as such.
 */
export const metabolicSyndrome: TopicPage = {
  slug: "metabolic-syndrome",
  vignette: {
    text:
      "A 52-year-old taxi driver attends a health check. He feels well. His trousers have gone up two sizes in five years and most of the weight is around his middle. His blood pressure is 152/94 mmHg on repeated readings. Blood tests show raised triglycerides, a low HDL cholesterol, an HbA1c just below the diabetic range and a mildly raised alanine aminotransferase. His father had a heart attack at 58.",
    question: "What single process links his waist, his blood pressure and each of his blood results?",
    reveal:
      "Metabolic syndrome. Fat stored around and inside the abdominal organs makes the liver, muscle and fat resistant to insulin. The resulting high insulin levels and fatty acid flux raise triglycerides, lower HDL cholesterol, push up blood pressure and glucose, and fatten the liver. The label matters because the cluster signals a high risk of type 2 diabetes and cardiovascular disease; treatment is weight loss, activity and management of each risk factor.",
  },
  summary: {
    beginner:
      "Metabolic syndrome is a group of problems that tend to appear together: a large waist, raised blood pressure, unhealthy blood fats and blood sugar that is creeping up. None may cause symptoms, but together they make diabetes, heart attack and stroke more likely. Losing weight and being more active improve all of them at once.",
    student:
      "Metabolic syndrome is the clustering of central (visceral) obesity, raised blood pressure, raised triglycerides, low high-density lipoprotein (HDL) cholesterol and impaired glucose regulation, linked by insulin resistance. Published definitions differ in their thresholds and in whether a large waist is compulsory, and waist thresholds vary by ethnicity. It predicts type 2 diabetes and atherosclerotic cardiovascular disease, and is associated with fatty liver disease, polycystic ovary syndrome, obstructive sleep apnoea and gout. Management is lifestyle change with sustained weight loss, formal cardiovascular risk assessment, and treatment of each component on its own merits (blood pressure, lipids, glucose, smoking).",
    advanced:
      "Whether the syndrome predicts risk beyond the sum of its components is disputed, and it is not a single disease with one treatment. Its value is as a prompt: finding one component should trigger a search for the others. Ectopic fat in liver, muscle and pancreas explains more of the metabolic disturbance than total fat mass, which is why some people with a normal body mass index are affected and some with obesity are not.",
  },
  normal: {
    beginner: "After a meal insulin moves sugar into muscle and tells fat cells to store fat safely under the skin.",
    student:
      "Insulin promotes glucose uptake in muscle, suppresses hepatic glucose output and inhibits lipolysis in adipose tissue. Subcutaneous fat is a safe store for surplus energy and secretes adiponectin, which supports insulin sensitivity.",
    advanced: "When subcutaneous storage capacity is exceeded, fat is deposited viscerally and in liver, muscle and pancreas, where lipid intermediates interfere with insulin signalling.",
  },
  keyPoints: [
    "A cluster: central obesity, raised blood pressure, high triglycerides, low HDL cholesterol, raised glucose.",
    "Insulin resistance from visceral and ectopic fat links the components.",
    "It marks high risk of type 2 diabetes and cardiovascular disease.",
    "Finding one component should prompt a check for the others.",
    "Weight loss and activity treat every component; then treat each risk factor on its own merits.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Energy excess, inactivity, genetic and ethnic susceptibility",
      why: {
        beginner: "Taking in more energy than is used, moving little and a family tendency all contribute.",
        student: "Chronic positive energy balance; susceptibility is higher in some groups (for example people of South Asian family origin) at a lower body mass index. Antipsychotics, corticosteroids and poor sleep contribute.",
      },
      claims: ["EN-METS-010"],
    },
    {
      id: "fat",
      kind: "process",
      label: "Visceral and ectopic fat accumulates",
      from: [{ id: "cause", verb: "over years leads to", type: "causes" }],
      why: {
        beginner: "Fat builds up around the organs in the abdomen and inside the liver, not just under the skin.",
        student: "Visceral adipose tissue is lipolytically active and drains free fatty acids to the liver through the portal vein; it secretes inflammatory cytokines and less adiponectin.",
      },
      claims: ["EN-METS-010"],
    },
    {
      id: "ir",
      kind: "process",
      label: "Insulin resistance in liver, muscle and fat",
      from: [{ id: "fat", verb: "releases fatty acids and cytokines, causing", type: "causes" }],
      why: {
        beginner: "The body's cells stop responding properly to insulin.",
        student: "Muscle takes up less glucose, the liver keeps releasing glucose, and adipose lipolysis is no longer suppressed, which feeds more fatty acids back to the liver.",
      },
      claims: ["EN-METS-010"],
    },
    {
      id: "insulin",
      kind: "compensation",
      label: "Pancreas secretes more insulin",
      from: [{ id: "ir", verb: "is offset by", type: "compensates" }],
      predict: "Glucose is still normal at this stage. What must the beta cells be doing to keep it there, and what might that extra insulin do to the kidney?",
      why: {
        beginner: "The pancreas works harder to keep blood sugar normal.",
        student: "Compensatory hyperinsulinaemia holds glucose in range for years. Pathways that remain insulin sensitive (renal sodium reabsorption, hepatic lipogenesis) are overstimulated.",
      },
      claims: ["EN-METS-010"],
    },
    {
      id: "lipids",
      kind: "lab",
      label: "High triglycerides, low HDL cholesterol",
      from: [{ id: "ir", verb: "drives hepatic VLDL output, shown as", type: "reveals" }],
      why: {
        beginner: "The liver turns the extra fat into blood fats, and the protective HDL cholesterol falls.",
        student: "Fatty acid flux and hyperinsulinaemia increase very-low-density lipoprotein (VLDL) secretion; lipid exchange depletes HDL and produces small dense LDL particles, so LDL concentration may look unremarkable.",
      },
      claims: ["EN-METS-010"],
    },
    {
      id: "bp",
      kind: "sign",
      label: "Large waist and raised blood pressure",
      from: [
        { id: "fat", verb: "is seen as", type: "causes" },
        { id: "insulin", verb: "promotes sodium retention and sympathetic drive, raising", type: "causes" },
      ],
      why: {
        beginner: "The waist measurement goes up, and the blood pressure rises with it.",
        student: "Proposed mechanisms include insulin-driven renal sodium retention, sympathetic activation, activation of the renin-angiotensin system by adipose tissue and endothelial dysfunction. Acanthosis nigricans is a skin marker of hyperinsulinaemia.",
      },
      claims: ["EN-METS-010"],
    },
    {
      id: "glucose",
      kind: "lab",
      label: "Rising fasting glucose and HbA1c",
      from: [{ id: "insulin", verb: "eventually falls short, giving", type: "reveals" }],
      why: {
        beginner: "In time the pancreas cannot keep up and blood sugar starts to climb.",
        student: "Beta-cell secretion declines relative to demand; glucose moves through the non-diabetic hyperglycaemia range towards diabetes.",
      },
      claims: ["EN-METS-010"],
    },
    {
      id: "t2dm",
      kind: "complication",
      label: "Type 2 diabetes and fatty liver disease",
      from: [
        { id: "glucose", verb: "progresses to", type: "risk" },
        { id: "ir", verb: "deposits fat in the liver, causing", type: "risk" },
      ],
      why: "Progressive beta-cell failure produces diabetes. Hepatic fat can progress to steatohepatitis, fibrosis and cirrhosis.",
      claims: ["EN-METS-010"],
    },
    {
      id: "cvd",
      kind: "complication",
      label: "Heart attack, stroke and peripheral arterial disease",
      from: [
        { id: "lipids", verb: "accelerates atherosclerosis, causing", type: "risk" },
        { id: "bp", verb: "adds to the risk of", type: "risk" },
      ],
      why: {
        beginner: "The blood fats, pressure and sugar together damage the arteries.",
        student: "Atherogenic dyslipidaemia, hypertension, hyperglycaemia and a pro-inflammatory, pro-thrombotic state act together on the arterial wall.",
      },
      claims: ["EN-METS-010"],
    },
  ],
  mindMap: [
    { label: "Components", items: ["Central obesity", "Raised blood pressure", "Raised triglycerides", "Low HDL cholesterol", "Raised fasting glucose"] },
    { label: "Associations", items: ["Fatty liver disease", "Polycystic ovary syndrome", "Obstructive sleep apnoea", "Gout", "Chronic kidney disease"] },
    { label: "Contributors", items: ["Inactivity", "Energy-dense diet", "Antipsychotics", "Corticosteroids", "Family history"] },
    { label: "Assessment", items: ["Waist and body mass index", "Blood pressure", "Lipid profile", "HbA1c", "Cardiovascular risk score"] },
    { label: "Management", items: ["Weight loss", "Physical activity", "Stopping smoking", "Statin by risk", "Blood pressure treatment", "Weight management services"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: found at a health check or when another component is diagnosed", node: "insulin", presents: ["wellbeing-checks", "incidental-findings"] },
      { text: "Gradual weight gain around the abdomen", node: "fat", presents: ["weight-gain"] },
      { text: "Tiredness, snoring and daytime sleepiness when sleep apnoea coexists", node: "fat", presents: ["fatigue", "snoring"] },
    ],
    signs: [
      { text: "Increased waist circumference", node: "bp" },
      { text: "Raised blood pressure", node: "bp", presents: ["high-blood-pressure"] },
      { text: "Acanthosis nigricans (velvety darkening in skin folds)", node: "insulin" },
    ],
    labs: [
      { text: "Raised triglycerides with low HDL cholesterol", node: "lipids" },
      { text: "Fasting glucose or HbA1c in the non-diabetic hyperglycaemia or diabetic range", node: "glucose" },
      { text: "Mildly raised alanine aminotransferase from fatty liver", node: "t2dm" },
      { text: "Raised urate", node: "insulin" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Waist circumference, body mass index and repeated blood pressure",
        shows: {
          beginner: "Where the weight is carried and whether the blood pressure is really raised.",
          student: "Waist reflects visceral fat better than body mass index. Thresholds are lower for some ethnic groups. Confirm raised clinic blood pressure with ambulatory or home readings.",
        },
        node: "bp",
        claims: ["EN-METS-020"],
      },
      { test: "Lipid profile and HbA1c (or fasting glucose)", shows: "The dyslipidaemia pattern and the degree of glucose dysregulation.", node: "lipids", claims: ["EN-METS-001", "EN-METS-020"] },
    ],
    confirmatory: [
      { test: "Formal cardiovascular risk estimate (a validated UK risk calculator)", shows: "Turns the individual findings into a 10-year risk that guides statin and blood pressure decisions.", node: "cvd", claims: ["EN-METS-020"] },
      { test: "Liver blood tests and renal function with urine albumin to creatinine ratio", shows: "Evidence of fatty liver and of kidney damage from blood pressure or glucose.", node: "t2dm", claims: ["EN-METS-020"] },
    ],
    definitive: [
      { test: "Non-invasive liver fibrosis assessment when fatty liver is suspected", shows: "Identifies the minority with advancing fibrosis who need hepatology review.", node: "t2dm", claims: ["EN-METS-020"] },
      { test: "Tests for a secondary cause when the picture is atypical", shows: "Consider Cushing's syndrome, hypothyroidism, polycystic ovary syndrome and medicines when onset is rapid or features point that way.", node: "cause", claims: ["EN-METS-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Act on any component that is urgent in its own right: severely raised blood pressure with end-organ signs, or symptomatic hyperglycaemia", claims: ["EN-METS-020"] },
    ],
    firstLine: [
      { action: "Structured lifestyle change: sustained weight loss, regular physical activity, a diet lower in energy, refined carbohydrate and saturated fat, less alcohol", detail: "Even modest sustained weight loss improves blood pressure, triglycerides, glucose and liver fat together.", claims: ["EN-METS-001", "EN-METS-020"] },
      { action: "Stop smoking support", claims: ["EN-METS-020"] },
    ],
    definitive: [
      { action: "Treat each component by its own criteria: statin according to cardiovascular risk, antihypertensives for confirmed hypertension, and diabetes prevention or treatment according to HbA1c", claims: ["EN-METS-020"] },
      { action: "Review medicines that promote weight gain or glucose intolerance, and look for sleep apnoea and fatty liver", claims: ["EN-METS-020"] },
    ],
    escalation: [
      { action: "Refer to specialist weight management for intensive programmes, weight-loss medicines or bariatric surgery when obesity persists with complications", claims: ["EN-METS-020"] },
      { action: "Regular review of weight, blood pressure, lipids and HbA1c, at least yearly", claims: ["EN-METS-020"] },
    ],
  },
  reasoning: [
    { answer: "Insulin stores glucose in muscle, restrains the liver's glucose output and holds fat in adipose tissue." },
    { answer: "Visceral and ectopic fat make tissues resistant to insulin, and the pancreas compensates with more insulin." },
    { answer: "Atherogenic lipids, raised blood pressure, rising glucose and a fatty liver, then diabetes and arterial disease." },
    { answer: "Usually silently: a large waist with abnormal blood pressure, lipids or glucose found at a check." },
    { answer: "Cushing's syndrome, hypothyroidism, polycystic ovary syndrome, medicine effects, and familial lipid disorders." },
    { answer: "Chest pain, neurological symptoms, very high blood pressure or osmotic symptoms mean a complication has already arrived." },
    { answer: "Reduce visceral fat through weight loss and activity, then treat each risk factor according to overall cardiovascular risk." },
    { answer: "Established diabetes, cardiovascular disease or liver fibrosis moves care from prevention to disease-specific treatment." },
  ],
  twist: {
    change: "The same man has gained the weight over one year rather than five, bruises easily, has purple abdominal stretch marks and finds it hard to stand from a low chair.",
    consequence: "Rapid central weight gain with thin skin, bruising, striae and proximal weakness suggests Cushing's syndrome, a secondary cause that needs biochemical testing for cortisol excess before the picture is attributed to lifestyle.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how visceral obesity leads to raised triglycerides and low HDL cholesterol.",
      prompt: "Follow the fatty acids from the fat cell to the liver.",
      keyPoints: ["Insulin-resistant fat does not suppress lipolysis", "Free fatty acids reach the liver by the portal vein", "Liver secretes more VLDL (triglyceride)", "Lipid exchange depletes HDL and makes small dense LDL"],
      model: "Insulin-resistant visceral fat keeps releasing free fatty acids, which drain to the liver. With high insulin levels the liver packages them into VLDL, raising plasma triglycerides. Exchange of triglyceride for cholesterol between VLDL and HDL makes HDL particles that are cleared quickly, so HDL falls, and LDL particles become small and dense.",
      rule: "Fatty acids in, VLDL out, HDL down.",
    },
    q2: {
      kind: "recognition",
      stem: "A 45-year-old woman of South Asian family origin has a body mass index in the upper healthy range, a large waist, blood pressure of 146/92 mmHg, raised triglycerides, low HDL cholesterol and dark velvety skin at the back of her neck.",
      prompt: "What does the cluster represent and what should you check next?",
      keyPoints: ["Central obesity despite modest body mass index", "Acanthosis nigricans signals hyperinsulinaemia", "Check HbA1c", "Estimate cardiovascular risk"],
      model: "Metabolic syndrome with insulin resistance. Body mass index underestimates risk in people of South Asian origin; her waist and acanthosis nigricans are the clues. Check HbA1c for non-diabetic hyperglycaemia or diabetes and estimate her cardiovascular risk.",
      answerLabel: "Metabolic syndrome",
      rule: "One component found: look for the rest.",
    },
    q3: {
      kind: "investigation",
      stem: "A 50-year-old man has central obesity, confirmed hypertension and raised triglycerides. He has no symptoms.",
      lead: "Which additional test is most useful to complete the assessment?",
      options: [
        { text: "HbA1c", why: "Correct. Glucose dysregulation is the remaining component and is silent until late." },
        { text: "Serum insulin level", why: "Insulin resistance is inferred clinically; insulin assays are not used in routine practice.", errorType: "application" },
        { text: "CT of the abdomen to measure visceral fat", why: "Waist circumference is the practical measure; CT adds radiation without changing management.", errorType: "application" },
        { text: "Exercise ECG", why: "Not a screening test in a person without symptoms.", errorType: "sequencing" },
        { text: "C-peptide", why: "Used to help classify diabetes, not to screen for it.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Finding some components should prompt a check for the rest: here glucose regulation, followed by a cardiovascular risk estimate.",
      rule: "Complete the cluster, then score the risk.",
    },
    q4: {
      kind: "management",
      stem: "A 48-year-old woman with central obesity, mildly raised blood pressure, raised triglycerides and an HbA1c in the non-diabetic hyperglycaemia range asks what will help most.",
      lead: "Which intervention addresses all of her abnormalities at once?",
      options: [
        { text: "Sustained weight loss with increased physical activity", why: "Correct. Reducing visceral and liver fat improves insulin sensitivity, blood pressure, lipids and glucose together." },
        { text: "A fibrate", why: "Lowers triglycerides but does not treat blood pressure, glucose or weight.", errorType: "application" },
        { text: "A thiazide-like diuretic", why: "Treats blood pressure only and may slightly worsen glucose tolerance.", errorType: "mechanism" },
        { text: "Insulin", why: "She is already hyperinsulinaemic; insulin promotes weight gain and is not indicated.", errorType: "mechanism" },
        { text: "Omega-3 supplements", why: "Do not address the underlying insulin resistance.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Lifestyle change is the only measure that acts on the shared cause. Medicines are then added for individual components according to risk.",
      rule: "Treat the cause first: lose visceral fat.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 34-year-old woman has central weight gain, hypertension and a raised HbA1c that developed over 12 months. She also has easy bruising, wide purple striae and difficulty climbing stairs.",
      lead: "Which diagnosis should be excluded?",
      options: [
        { text: "Cushing's syndrome", why: "Correct. Thin skin, bruising, purple striae and proximal myopathy are catabolic features not explained by simple obesity." },
        { text: "Metabolic syndrome alone", why: "Explains the cluster but not the bruising, striae and weakness, or the rapid onset.", errorType: "discrimination" },
        { text: "Hypothyroidism", why: "Causes weight gain and raised cholesterol but not bruising, striae or hyperglycaemia.", errorType: "discrimination" },
        { text: "Polycystic ovary syndrome", why: "Associated with insulin resistance but presents with irregular periods and hirsutism, not skin thinning or myopathy.", errorType: "discrimination" },
        { text: "Phaeochromocytoma", why: "Causes paroxysmal hypertension with weight loss rather than gain.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Cortisol excess mimics metabolic syndrome. The discriminating features are those of protein breakdown: thin skin, bruising, striae and proximal weakness.",
      rule: "Metabolic picture plus catabolic signs: test for cortisol excess.",
    },
  },
  levels: {
    "Energy excess, inactivity, genetic and ethnic susceptibility": { beginner: "Too much energy in, too little movement, family tendency" },
    "Visceral and ectopic fat accumulates": { beginner: "Fat builds up around and inside organs" },
    "Insulin resistance in liver, muscle and fat": { beginner: "Cells stop listening to insulin" },
    "Pancreas secretes more insulin": { beginner: "The pancreas works harder" },
    "High triglycerides, low HDL cholesterol": { beginner: "Unhealthy blood fats" },
    "Large waist and raised blood pressure": { beginner: "Bigger waist, higher blood pressure" },
    "Rising fasting glucose and HbA1c": { beginner: "Blood sugar creeps up" },
    "Type 2 diabetes and fatty liver disease": { beginner: "Diabetes and a fatty liver" },
    "Heart attack, stroke and peripheral arterial disease": { beginner: "Damaged arteries: heart attack and stroke" },
  },
  enquiry: {
    opening: "Doctors have argued for years about whether metabolic syndrome is a real entity or simply a list of risk factors that travel together.",
    questions: [
      {
        question: "Does the label predict more than its individual components already do?",
        status: "debated",
        answer: {
          beginner: "People with the cluster are clearly at higher risk. What is argued about is whether the name adds anything beyond measuring each problem and adding them up.",
          student: "The components share a mechanism, which supports the concept. Critics point out that definitions differ, thresholds turn continuous risks into yes-or-no categories, the label leaves out age, smoking and LDL cholesterol, and treatment is the same as treating each component. Cardiovascular risk calculators are used for treatment decisions.",
          advanced: "The dispute is partly about purpose. As a pathophysiological description of insulin resistance with ectopic fat the concept is coherent; as a risk prediction tool it performs no better than models using continuous variables. Its practical role is as a prompt for case-finding and lifestyle intervention.",
        },
        discriminate: "Does adding a metabolic syndrome category to a continuous risk model improve prediction of events in the same population?",
        limits: "Findings vary with the definition used and the population studied.",
        claims: ["EN-METS-010"],
      },
    ],
  },
  sources: [S.ph38, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-METS-010", text: "Insulin action; visceral and ectopic fat, free fatty acid flux and adipokines; insulin resistance with compensatory hyperinsulinaemia; atherogenic dyslipidaemia; proposed mechanisms of hypertension; progression to type 2 diabetes, fatty liver disease and atherosclerosis; associated conditions; the debate about the predictive value of the syndrome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-METS-001", text: "NICE PH38: identify risk in two stages: a validated risk score (computer-based in general practice, or a self-assessment questionnaire offered to adults 40 and over, South Asian and Chinese people aged 25 to 39, and adults with risk conditions such as cardiovascular disease, hypertension, obesity, stroke, polycystic ovary syndrome, previous gestational diabetes or mental health problems), then a venous fasting plasma glucose or HbA1c for those with high scores (and consider it from 25 in South Asian or Chinese people with BMI above 23). Fasting glucose 5.5 to 6.9 mmol/L or HbA1c 42 to 47 mmol/mol means high risk: explain that progression is not inevitable and offer referral to a quality-assured intensive lifestyle-change programme, and retest at least once a year with a weight or BMI check (also for people whose single result in the diabetic range was not confirmed). A high score with normal glucose (moderate risk) gets a brief intervention and reassessment at least every 3 years. Do not exclude people on age alone. Use clinical judgement on metformin to support lifestyle change when results worsen despite an intensive programme or the person cannot take part, particularly with BMI above 35.", source: "nice-ph38", locator: "Recommendations 1.3 to 1.6 and 1.19.1", review: "unreviewed" },
    { id: "EN-METS-020", text: "Assessment by waist, body mass index, confirmed blood pressure, lipid profile and HbA1c; formal cardiovascular risk estimation; looking for fatty liver, kidney damage and secondary causes; lifestyle change and weight loss as first-line treatment; treating blood pressure, lipids and glucose by their own criteria; referral to weight management services; regular review. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
