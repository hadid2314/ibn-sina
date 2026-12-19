import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Obesity in adults. Teaching draft, not clinically reviewed.
 * Fast pass: written from general UK teaching, not checked against NICE or other UK guidance.
 * Obesity in pregnancy has its own page.
 */
export const obesity: TopicPage = {
  slug: "obesity",
  vignette: {
    text:
      "A 46-year-old bus driver asks for help because his knees ache and he feels tired all day. He weighs 128 kg and is 1.78 m tall. His wife says he snores loudly and stops breathing at night. His blood pressure is 152/94 mmHg and his HbA1c is in the prediabetic range. He has tried several diets and regained the weight each time.",
    question: "Why does the weight keep coming back, and which of his problems are caused by it?",
    reveal:
      "Obesity (body mass index about 40 kg/m2) with likely obstructive sleep apnoea, hypertension, non-diabetic hyperglycaemia and knee osteoarthritis. After weight loss, appetite rises and energy expenditure falls, so the body defends its higher weight. He needs a non-judgemental, structured plan: diet, activity and behaviour change, treatment of each complication, referral to specialist weight management for medicines, and assessment for bariatric surgery. His sleepiness matters for his driving.",
  },
  summary: {
    beginner:
      "Obesity means carrying so much body fat that it harms health. It comes from a mix of genes, environment, food, activity, sleep, stress and medicines, not simply willpower. It raises the risk of diabetes, heart disease, some cancers, joint pain and sleep problems. Losing even a little weight helps.",
    student:
      "Obesity is excess adiposity that impairs health. Body mass index (BMI) = weight (kg) / height (m) squared: 25 to 29.9 overweight, 30 or more obese, with classes from 35 and 40. Use lower thresholds (by 2.5 kg/m2) for people of South Asian, Chinese, other Asian, Middle Eastern, Black African or African-Caribbean background. Waist-to-height ratio of 0.5 or more indicates central adiposity. Complications: type 2 diabetes, hypertension, dyslipidaemia, cardiovascular disease, obstructive sleep apnoea (OSA), metabolic dysfunction-associated steatotic liver disease (MASLD), osteoarthritis, polycystic ovary syndrome, subfertility, depression and several cancers. Exclude secondary causes (hypothyroidism, Cushing syndrome, drugs). Management is a multicomponent lifestyle programme, then drugs (orlistat, GLP-1 receptor agonists and related agents) in specialist weight management, then bariatric surgery for severe obesity.",
    advanced:
      "BMI does not distinguish fat from muscle or show fat distribution; visceral fat drives insulin resistance more than subcutaneous fat. Body weight is defended by hypothalamic circuits (leptin, melanocortin pathway), so weight regain after dieting is physiological rather than a failure of effort. Incretin-based drugs and bariatric surgery work largely by changing these appetite signals.",
  },
  normal: {
    beginner: "The brain balances hunger and fullness so that weight stays fairly steady over years.",
    student:
      "Energy balance is regulated by the hypothalamus. Leptin from fat signals long-term stores; ghrelin from the stomach signals hunger; gut hormones such as GLP-1 and peptide YY signal fullness after meals.",
    advanced: "Adipose tissue is an endocrine organ: healthy subcutaneous fat stores excess energy safely, while overflow into visceral fat, liver and muscle causes insulin resistance.",
  },
  keyPoints: [
    "BMI 30 kg/m2 or more is obese; use thresholds 2.5 lower in people from higher-risk ethnic groups.",
    "Waist-to-height ratio 0.5 or more: central adiposity and higher cardiometabolic risk.",
    "Screen for complications: diabetes, hypertension, lipids, OSA, fatty liver, osteoarthritis, mood.",
    "Exclude secondary causes: hypothyroidism, Cushing syndrome, drugs such as antipsychotics and steroids.",
    "Lifestyle first; drugs and bariatric surgery through specialist weight management.",
  ],
  mechanism: [
    {
      id: "drivers",
      kind: "trigger",
      label: "Genes, food environment, inactivity, sleep, stress, drugs",
      why: {
        beginner: "Easy access to energy-dense food, sitting jobs, poor sleep and inherited appetite all push weight up.",
        student: "Heritability is high; obesogenic environment, deprivation, shift work, antipsychotics, corticosteroids, some antiepileptics and insulin contribute. Rare monogenic and endocrine causes exist.",
      },
      claims: ["GM-OB-010"],
    },
    {
      id: "balance",
      kind: "process",
      label: "Energy intake exceeds expenditure over years",
      from: [{ id: "drivers", verb: "tilt", type: "causes" }],
      why: {
        beginner: "A small daily surplus adds up to a large weight gain over years.",
        student: "A small persistent positive energy balance is stored as triglyceride in adipose tissue.",
      },
      claims: ["GM-OB-010"],
    },
    {
      id: "fat",
      kind: "process",
      label: "Excess and visceral adiposity",
      from: [{ id: "balance", verb: "is stored as", type: "causes" }],
      why: {
        beginner: "Extra fat builds up, especially around the belly and organs.",
        student: "When subcutaneous stores are overwhelmed, fat accumulates in visceral depots, liver and muscle; inflamed adipose tissue releases free fatty acids and cytokines.",
      },
      claims: ["GM-OB-010"],
    },
    {
      id: "defend",
      kind: "compensation",
      label: "Body defends the higher weight after weight loss",
      from: [{ id: "fat", verb: "resets appetite so that", type: "compensates" }],
      predict: "If he loses 10 kg by dieting, what happens to his hunger and energy use?",
      why: {
        beginner: "After dieting, hunger rises and the body burns less, so weight tends to come back.",
        student: "Weight loss lowers leptin and raises ghrelin; energy expenditure falls more than predicted. This explains frequent regain.",
      },
      claims: ["GM-OB-010"],
    },
    {
      id: "insulinres",
      kind: "lab",
      label: "Insulin resistance: raised glucose, triglycerides, low HDL",
      from: [{ id: "fat", verb: "causes", type: "causes" }],
      why: {
        beginner: "Fat around the organs makes insulin work less well, so blood sugar and blood fats rise.",
        student: "Raised HbA1c, triglycerides and ALT, low HDL cholesterol; part of the metabolic syndrome with hypertension and central obesity.",
      },
      claims: ["GM-OB-020"],
    },
    {
      id: "mechanical",
      kind: "symptom",
      label: "Snoring, daytime sleepiness, joint pain, breathlessness",
      from: [{ id: "fat", verb: "mechanically loads airways and joints, causing", type: "causes" }],
      why: {
        beginner: "Weight narrows the throat during sleep and loads the knees and back.",
        student: "Obstructive sleep apnoea, obesity hypoventilation, osteoarthritis of knees and hips, reflux, stress incontinence.",
      },
      claims: ["GM-OB-010"],
    },
    {
      id: "cardiometabolic",
      kind: "complication",
      label: "Type 2 diabetes, hypertension, cardiovascular disease, fatty liver",
      from: [{ id: "insulinres", verb: "progresses to", type: "risk" }],
      why: {
        beginner: "Over years this leads to diabetes, heart disease and stroke.",
        student: "Also MASLD progressing to cirrhosis, polycystic ovary syndrome, subfertility, venous thromboembolism and obesity-related cancers (endometrial, breast after menopause, colorectal, oesophageal adenocarcinoma, renal).",
      },
      claims: ["GM-OB-010"],
    },
    {
      id: "psych",
      kind: "complication",
      label: "Depression, stigma and reduced quality of life",
      from: [{ id: "fat", verb: "is often accompanied by", type: "risk" }],
      uncertain: true,
      why: {
        beginner: "Weight stigma, including from health staff, harms mood and puts people off seeking help.",
        student: "Bidirectional link with depression; binge eating disorder should be asked about. Stigmatising language reduces engagement.",
      },
      claims: ["GM-OB-010"],
    },
  ],
  mindMap: [
    { label: "Measures", items: ["BMI", "Waist-to-height ratio", "Ethnicity-adjusted thresholds"] },
    { label: "Secondary causes", items: ["Hypothyroidism", "Cushing syndrome", "Antipsychotics", "Corticosteroids", "Insulin and sulfonylureas", "Genetic syndromes"] },
    { label: "Complications", items: ["Type 2 diabetes", "Hypertension", "Cardiovascular disease", "OSA", "MASLD", "Osteoarthritis", "PCOS and subfertility", "Cancers", "Depression"] },
    { label: "Treatment", items: ["Diet", "Physical activity", "Behaviour change", "Orlistat", "GLP-1 receptor agonists", "Bariatric surgery"] },
    { label: "Surgery types", items: ["Gastric bypass", "Sleeve gastrectomy", "Gastric band"] },
  ],
  presentation: {
    symptoms: [
      { text: "Weight gain over years, often with failed attempts to lose weight", node: "balance", presents: ["weight-gain"], claims: ["GM-OB-010"] },
      { text: "Loud snoring, witnessed apnoeas and daytime sleepiness", node: "mechanical", presents: ["snoring", "sleep-problems"] },
      { text: "Knee, hip or back pain", node: "mechanical", presents: ["joint-pain-swelling-stiffness-acute-and-chronic"] },
      { text: "Breathlessness on exertion and tiredness", node: "mechanical", presents: ["breathlessness", "fatigue"] },
      { text: "Low mood or binge eating", node: "psych", presents: ["altered-mood", "abnormal-eating-or-exercising-behaviour"] },
    ],
    signs: [
      { text: "BMI 30 kg/m2 or more; central adiposity", node: "fat", claims: ["GM-OB-001"] },
      { text: "Raised blood pressure", node: "cardiometabolic", presents: ["high-blood-pressure"] },
      { text: "Acanthosis nigricans (insulin resistance)", node: "insulinres" },
      { text: "Clues to secondary causes: purple striae, proximal weakness, goitre, slow relaxing reflexes", node: "drivers" },
    ],
    labs: [
      { text: "HbA1c, lipid profile and ALT abnormalities", node: "insulinres", claims: ["GM-OB-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Height, weight, BMI and waist circumference (waist-to-height ratio)",
        shows: {
          beginner: "Measures how much excess weight there is and where it sits.",
          student: "Classifies severity with ethnicity-adjusted thresholds; waist-to-height ratio identifies central adiposity even at a lower BMI.",
        },
        node: "fat",
        claims: ["GM-OB-001"],
      },
      { test: "Blood pressure, HbA1c, lipid profile, LFTs, U&E", shows: "Cardiometabolic complications and baseline before treatment.", node: "insulinres", claims: ["GM-OB-001", "GM-OB-020"] },
    ],
    confirmatory: [
      { test: "TSH; tests for Cushing syndrome only if clinical clues", shows: "Excludes secondary causes when suspected. Most obesity has no single endocrine cause.", node: "drivers", claims: ["GM-OB-020"] },
    ],
    definitive: [
      { test: "Complication-specific tests: sleep study for OSA, liver fibrosis assessment for MASLD, cardiovascular risk score", shows: "Stages the harm from obesity and guides priorities, including driving advice for OSA.", node: "mechanical", claims: ["GM-OB-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Raise weight sensitively with permission; agree realistic goals (an initial loss of around 5 to 10% brings health benefits); treat complications such as hypertension, hyperglycaemia and OSA", claims: ["GM-OB-001", "GM-OB-020"] },
    ],
    firstLine: [
      { action: "Multicomponent lifestyle intervention: reduced-energy diet, increased physical activity and less sitting, behaviour change support (self-monitoring, goal setting); refer to a behavioural weight management programme", claims: ["GM-OB-001", "GM-OB-020"] },
      { action: "Review medicines that promote weight gain and switch where possible", claims: ["GM-OB-020"] },
    ],
    definitive: [
      { action: "Drug treatment as an adjunct to lifestyle change: tirzepatide (primary care or specialist service), semaglutide or liraglutide (specialist service) or orlistat, each with its own BMI and comorbidity criteria; review whether to continue if less than 5% of starting weight is lost (after 6 months for tirzepatide and semaglutide, 12 weeks for liraglutide and orlistat)", claims: ["GM-OB-001"] },
    ],
    escalation: [
      { action: "Referral for bariatric surgery assessment at BMI 40 or more, or 35 to 39.9 with a significant weight-related condition, if the person agrees to lifelong follow-up (thresholds 2.5 lower for higher-risk ethnic groups); expedited assessment at BMI 35 or more with type 2 diabetes diagnosed in the past 10 years (consider at 30 to 34.9); lifelong nutritional monitoring and supplements afterwards", claims: ["GM-OB-001"] },
    ],
  },
  reasoning: [
    { answer: "The hypothalamus balances appetite and expenditure using signals from fat and gut." },
    { answer: "Genes and environment favour a long-term energy surplus, stored as visceral and ectopic fat." },
    { answer: "Insulin resistance, mechanical load and inflammation cause diabetes, cardiovascular disease, OSA, fatty liver, osteoarthritis and cancers; the body defends the higher weight." },
    { answer: "Weight gain with complications: snoring, sleepiness, joint pain, raised blood pressure and glucose." },
    { answer: "Secondary causes: hypothyroidism, Cushing syndrome, drugs, genetic syndromes; fluid retention can mimic weight gain." },
    { answer: "Daytime sleepiness in a driver, hypoventilation with raised carbon dioxide, very high BMI with immobility, and rapid unexplained weight gain with Cushingoid features." },
    { answer: "Lifestyle programme for everyone, drugs added in specialist care, surgery for severe obesity, and complications treated alongside." },
    { answer: "An eating disorder, pregnancy plans, a secondary cause or severe comorbidity changes the route and who leads care." },
  ],
  twist: {
    change: "The same man has also developed purple abdominal striae, easy bruising, proximal muscle weakness and new hypokalaemia.",
    consequence: "This suggests Cushing syndrome as a secondary cause. Arrange screening tests for cortisol excess (for example an overnight dexamethasone suppression test) before attributing the weight to lifestyle.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why most people who lose weight by dieting regain it.",
      prompt: "What does the brain do when fat stores fall?",
      keyPoints: ["Leptin falls with fat loss", "Ghrelin and hunger rise", "Energy expenditure falls more than expected", "Hypothalamus defends previous weight", "Regain is physiological, not a lack of willpower"],
      model: "As fat mass falls, leptin falls and ghrelin rises, increasing hunger and reducing satiety, while energy expenditure drops more than predicted by the weight lost. The hypothalamus defends the previous weight, so regain is the expected physiological response rather than a failure of effort.",
      rule: "The body defends its weight.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old woman of South Asian background has a BMI of 28 kg/m2 and a waist-to-height ratio of 0.58.",
      prompt: "How should her weight be classified?",
      keyPoints: ["Ethnicity-adjusted thresholds", "Lower by 2.5 kg/m2", "Obese at 27.5 or more", "Central adiposity", "Higher cardiometabolic risk"],
      model: "For people of South Asian background thresholds are 2.5 kg/m2 lower, so a BMI of 28 falls in the obese range, and her waist-to-height ratio shows central adiposity with raised cardiometabolic risk.",
      answerLabel: "Obese with central adiposity",
      rule: "Adjust BMI thresholds for ethnicity.",
    },
    q3: {
      kind: "management",
      stem: "A 38-year-old with a BMI of 33 kg/m2 and no comorbidities asks about losing weight. She has not yet tried a structured programme.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Multicomponent lifestyle programme: diet, activity and behaviour change", why: "Correct. Lifestyle intervention comes first." },
        { text: "Referral for bariatric surgery", why: "Reserved for severe obesity after other measures.", errorType: "threshold" },
        { text: "Thyroid replacement", why: "Only if hypothyroidism is shown.", errorType: "knowledge" },
        { text: "A very low-calorie diet as the sole treatment without support", why: "Not a stand-alone first step; needs supervision and a maintenance plan.", errorType: "application" },
        { text: "No action as she has no complications", why: "Obesity itself warrants an offer of support.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Offer a structured multicomponent programme; consider drugs or surgery later according to BMI, comorbidity and response.",
      rule: "Lifestyle first, then drugs, then surgery.",
    },
    q4: {
      kind: "investigation",
      stem: "A 50-year-old lorry driver with a BMI of 41 kg/m2 falls asleep at traffic lights and his partner reports apnoeas.",
      lead: "Which investigation is most important next?",
      options: [
        { text: "Sleep study (for example overnight oximetry or polygraphy)", why: "Correct. Suspected obstructive sleep apnoea with driving implications." },
        { text: "Thyroid function tests alone", why: "May be checked but does not confirm the likely diagnosis.", errorType: "discrimination" },
        { text: "Echocardiogram", why: "Not the first test for suspected OSA.", errorType: "sequencing" },
        { text: "Overnight dexamethasone suppression test", why: "Only if features of Cushing syndrome.", errorType: "reading" },
        { text: "Chest X-ray", why: "Does not diagnose OSA.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Excessive sleepiness in a driver needs prompt assessment for OSA and advice not to drive while sleepy; he must inform the licensing authority as required.",
      rule: "Sleepy driver with snoring: sleep study.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "Which person is most clearly eligible to be assessed for bariatric surgery, having tried non-surgical measures?",
      lead: "Choose one.",
      options: [
        { text: "BMI 37 kg/m2 with type 2 diabetes", why: "Correct. BMI 35 to 40 with significant comorbidity." },
        { text: "BMI 32 kg/m2 with no comorbidity", why: "Below the usual threshold for surgery.", errorType: "threshold" },
        { text: "BMI 36 kg/m2 with no comorbidity", why: "Needs significant comorbidity at this BMI.", errorType: "threshold" },
        { text: "BMI 42 kg/m2 with active untreated bulimia nervosa", why: "An active eating disorder needs treatment first.", errorType: "application" },
        { text: "BMI 29 kg/m2 with hypertension", why: "Overweight, not obese.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Standard UK teaching: consider surgery for BMI 40 or more, or 35 to 40 with significant comorbidity, when other measures have failed and the person is fit and committed to follow-up.",
      rule: "40, or 35 with a comorbidity.",
    },
  },
  levels: {
    "Genes, food environment, inactivity, sleep, stress, drugs": { beginner: "Genes, surroundings, food and habits" },
    "Energy intake exceeds expenditure over years": { beginner: "A little more in than out, for years" },
    "Excess and visceral adiposity": { beginner: "Extra fat, especially around the organs" },
    "Body defends the higher weight after weight loss": { beginner: "The body fights to get the weight back" },
    "Insulin resistance: raised glucose, triglycerides, low HDL": { beginner: "Insulin works less well" },
    "Snoring, daytime sleepiness, joint pain, breathlessness": { beginner: "Snoring, sleepiness, sore joints" },
    "Type 2 diabetes, hypertension, cardiovascular disease, fatty liver": { beginner: "Diabetes, high blood pressure, heart and liver disease" },
    "Depression, stigma and reduced quality of life": { beginner: "Low mood and unfair judgement" },
  },
  enquiry: {
    opening: "Two people with the same BMI can have very different risks of diabetes and heart disease.",
    questions: [
      {
        question: "Why does where fat is stored matter more than how much there is?",
        status: "emerging",
        answer: {
          beginner: "Fat around the belly and inside the liver upsets the body's chemistry more than fat under the skin of the hips.",
          student: "Visceral and ectopic fat in liver and muscle release free fatty acids and inflammatory signals into the portal circulation, driving hepatic insulin resistance. Subcutaneous fat acts as a safer store.",
          advanced: "The adipose expandability idea proposes that risk rises when subcutaneous storage capacity is exceeded, which may explain metabolically unhealthy people at a normal BMI and ethnic differences in risk. Causal weight of each depot is still being worked out.",
        },
        discriminate: "Imaging of visceral and liver fat compared with BMI in predicting diabetes would test whether distribution adds information.",
        limits: "Most evidence is observational; fat depots change together, making them hard to separate.",
        claims: ["GM-OB-010"],
      },
    ],
  },
  sources: [S.ng246, S.ukGuidance, S.textbook],
  claims: [
    { id: "GM-OB-010", text: "Hypothalamic regulation of energy balance (leptin, ghrelin, GLP-1, peptide YY), genetic and environmental drivers, drug causes of weight gain, visceral and ectopic fat and insulin resistance, adaptive responses that drive weight regain, mechanical, metabolic, psychological and cancer complications of obesity, and weight stigma. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "GM-OB-001", text: "NICE NG246: BMI classes 18.5 to 24.9 healthy, 25 to 29.9 overweight, 30 to 34.9 obesity class 1, 35 to 39.9 class 2, 40 or more class 3; for South Asian, Chinese, other Asian, Middle Eastern, Black African or African-Caribbean backgrounds overweight 23 to 27.4 and obesity 27.5 or more; waist-to-height ratio with BMI below 35 (0.5 to 0.59 increased, 0.6 or more high central adiposity). Manage comorbidities as soon as found without waiting for weight loss; offer higher-level intervention for weight-related comorbidities. Medicines only alongside a reduced-calorie diet and more activity, after lifestyle approaches have started: tirzepatide (BMI 35 or more with a comorbidity), semaglutide (specialist service), liraglutide (specialist service, with non-diabetic hyperglycaemia and high cardiovascular risk), orlistat (BMI 30, or 28 with risk factors), with the stopping rules above. Bariatric surgery referral and expedited assessment criteria as above.", source: "nice-ng246", locator: "Recommendations 1.9.7, 1.9.8, 1.9.10, 1.9.11, 1.9.14, 1.9.16, 1.9.17, 1.11.12, 1.17.1, 1.17.2, 1.18.1 to 1.18.4, 1.18.10; table 1", review: "unreviewed" },
    { id: "GM-OB-020", text: "Baseline blood pressure, HbA1c, lipids and liver tests in adults; testing for thyroid and Cushing causes; review of weight-gaining medicines; size of weight loss that brings benefit; sleep study and driving advice for suspected OSA. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
