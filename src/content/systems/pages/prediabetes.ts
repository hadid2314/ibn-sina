import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Prediabetes (non-diabetic hyperglycaemia). Teaching draft, not clinically reviewed.
 * Written from general UK teaching. Thresholds, investigation and management points have not yet been
 * checked against NICE or other UK guidance and are flagged as such.
 */
export const prediabetes: TopicPage = {
  slug: "prediabetes",
  vignette: {
    text:
      "A 49-year-old woman of Bangladeshi family origin attends for a routine health check. She feels well, with no thirst, no change in how often she passes urine and no weight loss. She had diabetes during her second pregnancy that resolved after delivery, and her mother and brother take metformin. Her waist has grown over the past few years. Her HbA1c is 45 mmol/mol.",
    question: "She has no symptoms and her blood sugar is not in the diabetic range. Why does this result matter?",
    reveal:
      "Non-diabetic hyperglycaemia, often called prediabetes. Her tissues are resistant to insulin and her beta cells are beginning to fall behind, so glucose is above normal but below the threshold for diabetes. She is at high risk of type 2 diabetes and already at raised cardiovascular risk. An intensive lifestyle programme aimed at weight loss and activity can prevent or delay diabetes; her HbA1c should be rechecked at least yearly.",
  },
  summary: {
    beginner:
      "Prediabetes means blood sugar is higher than normal but not high enough to be called diabetes. It causes no symptoms and is found on a blood test. It is a warning that type 2 diabetes is likely to follow, and losing weight, eating well and being more active can stop that happening.",
    student:
      "Prediabetes (non-diabetic hyperglycaemia) is glucose regulation between normal and diabetic. In UK practice it is usually identified by a glycated haemoglobin (HbA1c) of 42 to 47 mmol/mol or a fasting plasma glucose of 5.5 to 6.9 mmol/L; an oral glucose tolerance test defines impaired glucose tolerance as a 2-hour value of 7.8 to 11.0 mmol/L. It is asymptomatic and reflects insulin resistance with early beta-cell failure. It carries a high risk of progression to type 2 diabetes and an increased cardiovascular risk. Management: referral to an intensive lifestyle change programme (in England, the NHS Diabetes Prevention Programme), weight loss, physical activity, cardiovascular risk management, and at least annual retesting. Metformin is considered for some people whose glucose is rising despite lifestyle change or who cannot take part in a programme.",
    advanced:
      "Fasting hyperglycaemia mainly reflects hepatic insulin resistance and a reduced early insulin response; post-load hyperglycaemia mainly reflects muscle insulin resistance, so the tests identify overlapping but different people. HbA1c depends on red cell lifespan as well as glucose and is unreliable in haemoglobin variants, haemolysis, recent transfusion, iron deficiency and pregnancy. The category is a risk state on a continuum, not a disease with a sharp boundary, and many people in it never develop diabetes.",
  },
  normal: {
    beginner: "After eating, the pancreas releases insulin, which moves sugar out of the blood into muscle and liver. Between meals the liver releases just enough sugar to keep the level steady.",
    student:
      "Fasting glucose is set by hepatic glucose output, restrained by basal insulin. After a meal a rapid first-phase insulin response suppresses hepatic output and promotes uptake into muscle, returning glucose to baseline within about two hours.",
    advanced: "Beta cells adjust secretion to insulin sensitivity so that their product stays roughly constant; glucose rises only when secretion can no longer match resistance.",
  },
  keyPoints: [
    "HbA1c 42 to 47 mmol/mol: non-diabetic hyperglycaemia.",
    "No symptoms: found by testing people at risk.",
    "High risk of type 2 diabetes and raised cardiovascular risk.",
    "Intensive lifestyle programme and weight loss are first line.",
    "Recheck HbA1c at least yearly.",
    "Do not rely on HbA1c when red cell turnover is abnormal or type 1 diabetes is possible.",
  ],
  mechanism: [
    {
      id: "risk",
      kind: "trigger",
      label: "Weight gain, inactivity, family history, ethnicity, past gestational diabetes",
      why: {
        beginner: "Extra weight around the middle, little exercise and a family tendency make the body less responsive to insulin.",
        student: "Risk rises with age, central obesity, a first-degree relative with type 2 diabetes, South Asian, Black African or African-Caribbean family origin, previous gestational diabetes, polycystic ovary syndrome, and medicines such as corticosteroids and antipsychotics.",
      },
      claims: ["EN-PRE-010"],
    },
    {
      id: "ir",
      kind: "process",
      label: "Insulin resistance in muscle and liver",
      from: [{ id: "risk", verb: "through visceral and liver fat causes", type: "causes" }],
      why: {
        beginner: "Muscle and liver stop responding properly to insulin.",
        student: "Fat within liver and muscle impairs insulin signalling: muscle takes up less glucose after meals and the liver releases too much when fasting.",
      },
      claims: ["EN-PRE-010"],
    },
    {
      id: "hyperinsulin",
      kind: "compensation",
      label: "Beta cells secrete more insulin",
      from: [{ id: "ir", verb: "is offset by", type: "compensates" }],
      why: {
        beginner: "The pancreas makes extra insulin, and for years that keeps the sugar level normal.",
        student: "Compensatory hyperinsulinaemia maintains normal glucose. This stage is invisible to glucose tests.",
      },
      claims: ["EN-PRE-010"],
    },
    {
      id: "betacell",
      kind: "process",
      label: "Beta-cell response starts to fall short",
      from: [{ id: "hyperinsulin", verb: "cannot be sustained, so", type: "causes" }],
      predict: "The first thing lost is the rapid burst of insulin at the start of a meal. Which will rise first in most people: the glucose after eating or the glucose after an overnight fast?",
      why: {
        beginner: "The pancreas tires and can no longer make enough extra insulin, first after meals and later all the time.",
        student: "Loss of first-phase secretion lets post-meal glucose rise; later, basal secretion fails to restrain hepatic output and fasting glucose rises. Fat in the pancreas and genetic susceptibility contribute.",
      },
      claims: ["EN-PRE-010"],
    },
    {
      id: "hba1c",
      kind: "lab",
      label: "HbA1c 42 to 47 mmol/mol or raised fasting glucose",
      from: [{ id: "betacell", verb: "lets glucose rise, shown by", type: "reveals" }],
      why: {
        beginner: "The blood test shows sugar that is above normal but below the level called diabetes.",
        student: "HbA1c reflects average glucose over the preceding two to three months. Fasting plasma glucose of 5.5 to 6.9 mmol/L or a 2-hour value of 7.8 to 11.0 mmol/L on a glucose tolerance test are the glucose-based equivalents.",
      },
      claims: ["EN-PRE-001"],
    },
    {
      id: "silent",
      kind: "symptom",
      label: "No symptoms",
      from: [{ id: "hba1c", verb: "stays below the renal threshold, so there are", type: "causes" }],
      why: {
        beginner: "Sugar is not high enough to spill into the urine, so there is no thirst or frequent urination.",
        student: "Osmotic symptoms need glucose above the renal threshold. Thirst, polyuria or weight loss suggest diabetes has already developed.",
      },
      claims: ["EN-PRE-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Central obesity, acanthosis nigricans",
      from: [{ id: "hyperinsulin", verb: "may be visible as", type: "causes" }],
      why: "A large waist marks visceral fat; velvety darkening in skin folds reflects high insulin levels acting on skin growth factor receptors. Many people have neither sign.",
      claims: ["EN-PRE-010"],
    },
    {
      id: "t2dm",
      kind: "complication",
      label: "Progression to type 2 diabetes",
      from: [{ id: "betacell", verb: "if it continues leads to", type: "risk" }],
      why: {
        beginner: "Without change, many people go on to develop diabetes over the following years.",
        student: "Continued beta-cell decline moves glucose into the diabetic range. Weight loss reduces liver and pancreatic fat and can restore glucose regulation.",
      },
      claims: ["EN-PRE-010"],
    },
    {
      id: "cvd",
      kind: "complication",
      label: "Raised cardiovascular risk",
      from: [{ id: "ir", verb: "with its blood pressure and lipid changes adds", type: "risk" }],
      why: "Insulin resistance travels with hypertension and atherogenic dyslipidaemia, so arterial risk is raised before diabetes is diagnosed. Microvascular complications are uncommon at this stage.",
      claims: ["EN-PRE-010"],
    },
  ],
  mindMap: [
    { label: "Who to test", items: ["Central obesity", "Family history of type 2 diabetes", "South Asian or Black family origin", "Previous gestational diabetes", "Polycystic ovary syndrome", "Long-term corticosteroids or antipsychotics"] },
    { label: "Tests", items: ["HbA1c", "Fasting plasma glucose", "Oral glucose tolerance test"] },
    { label: "HbA1c unreliable", items: ["Haemoglobin variants", "Haemolysis", "Recent transfusion", "Pregnancy", "Possible type 1 diabetes", "Acute illness"] },
    { label: "Management", items: ["Intensive lifestyle programme", "Weight loss", "Physical activity", "Cardiovascular risk assessment", "Annual HbA1c", "Metformin in selected people"] },
  ],
  presentation: {
    symptoms: [
      { text: "None: detected at a health check or by testing people at risk", node: "silent", presents: ["wellbeing-checks", "incidental-findings"] },
      { text: "Gradual weight gain", node: "risk", presents: ["weight-gain"] },
      { text: "Thirst, polyuria or weight loss suggest diabetes, not prediabetes", node: "silent", presents: ["polydipsia-thirst"] },
    ],
    signs: [
      { text: "Increased waist circumference", node: "signs" },
      { text: "Acanthosis nigricans", node: "signs" },
      { text: "Raised blood pressure", node: "cvd", presents: ["high-blood-pressure"] },
    ],
    labs: [
      { text: "HbA1c 42 to 47 mmol/mol", node: "hba1c", claims: ["EN-PRE-001"] },
      { text: "Fasting plasma glucose 5.5 to 6.9 mmol/L", node: "hba1c", claims: ["EN-PRE-001"] },
      { text: "Raised triglycerides, low HDL cholesterol", node: "cvd" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Risk assessment with a validated diabetes risk score, then a blood test for those at high risk",
        shows: {
          beginner: "A short questionnaire about age, weight, waist and family history picks out who should have a blood test.",
          student: "Two-stage identification: a risk score using routinely recorded data or a questionnaire, then HbA1c or fasting plasma glucose in those scoring high.",
        },
        node: "risk",
        claims: ["EN-PRE-001"],
      },
      { test: "HbA1c", shows: "42 to 47 mmol/mol indicates non-diabetic hyperglycaemia; 48 mmol/mol or above is in the diabetic range. No fasting needed.", node: "hba1c", claims: ["EN-PRE-001"] },
    ],
    confirmatory: [
      { test: "Fasting plasma glucose when HbA1c cannot be relied on", shows: "Use glucose-based testing with haemoglobin variants, altered red cell lifespan, pregnancy, and when symptoms have come on quickly.", node: "hba1c", claims: ["EN-PRE-020"] },
      { test: "Repeat test when a result is in the diabetic range without symptoms", shows: "Diabetes in a person without symptoms is diagnosed on two abnormal results, not one.", node: "t2dm", claims: ["EN-PRE-001", "EN-PRE-020"] },
    ],
    definitive: [
      { test: "Oral glucose tolerance test in selected situations", shows: "Defines impaired glucose tolerance (2-hour glucose 7.8 to 11.0 mmol/L). Mainly used in pregnancy and where other tests disagree.", node: "betacell", claims: ["EN-PRE-020"] },
      { test: "Cardiovascular risk assessment: blood pressure, lipid profile, smoking status and a formal risk score", shows: "Identifies who also needs a statin or blood pressure treatment.", node: "cvd", claims: ["EN-PRE-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Explain the result clearly: this is not diabetes, it is reversible in many people, and the aim is to prevent diabetes", claims: ["EN-PRE-001"] },
      { action: "Osmotic symptoms, weight loss or ketones change the picture: assess the same day for diabetes, including type 1", claims: ["EN-PRE-020"] },
    ],
    firstLine: [
      { action: "Refer to an intensive, structured lifestyle change programme (in England, the NHS Diabetes Prevention Programme)", detail: "Programmes combine supported weight loss, dietary change and increased physical activity over several months.", claims: ["EN-PRE-001"] },
      { action: "Agree goals for weight loss, physical activity and diet; offer stop smoking support", claims: ["EN-PRE-020"] },
    ],
    definitive: [
      { action: "Recheck HbA1c (or fasting glucose) and weight at least once a year", claims: ["EN-PRE-001"] },
      { action: "Manage cardiovascular risk: treat hypertension and offer a statin according to overall risk", claims: ["EN-PRE-020"] },
    ],
    escalation: [
      { action: "Consider metformin when glucose is rising despite taking part in a lifestyle programme, or when a person cannot take part, particularly at a higher body mass index", claims: ["EN-PRE-001"] },
      { action: "Refer to weight management services where obesity is the main driver", claims: ["EN-PRE-020"] },
      { action: "Women with previous gestational diabetes: yearly HbA1c and early testing in any future pregnancy", claims: ["EN-PRE-001", "EN-PRE-020"] },
    ],
  },
  reasoning: [
    { answer: "Insulin restrains the liver's glucose output when fasting and moves glucose into muscle after meals." },
    { answer: "Tissues become resistant to insulin and the beta cells begin to fail to compensate." },
    { answer: "Glucose rises into an intermediate range, with a high chance of type 2 diabetes and raised cardiovascular risk." },
    { answer: "Silently: an HbA1c of 42 to 47 mmol/mol found on testing a person at risk." },
    { answer: "Type 2 diabetes, early type 1 diabetes, steroid-induced or stress hyperglycaemia, and a misleading HbA1c." },
    { answer: "Thirst, polyuria, weight loss or ketones mean diabetes until proven otherwise and need same-day assessment." },
    { answer: "Reduce insulin resistance by weight loss and activity through a structured programme, and manage vascular risk." },
    { answer: "Rising HbA1c despite lifestyle change, inability to join a programme, or conditions that invalidate HbA1c change the plan." },
  ],
  twist: {
    change: "The same HbA1c of 45 mmol/mol is found in a slim 24-year-old man who has lost 6 kg in a month and is drinking and passing urine far more than usual.",
    consequence: "HbA1c lags behind a rapid rise in glucose, so a value below the diabetic range does not exclude diabetes here. This history suggests new type 1 diabetes: check capillary glucose and ketones now and refer the same day.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why blood glucose stays normal for years in an insulin-resistant person and then begins to rise.",
      prompt: "What are the beta cells doing during the normal years?",
      keyPoints: ["Insulin resistance in muscle and liver", "Beta cells compensate with more insulin", "Glucose normal while secretion matches resistance", "Beta-cell response falls short, post-meal glucose rises first"],
      model: "Insulin resistance is offset by increased insulin secretion, so glucose stays normal while the beta cells keep pace. When their response begins to fail, typically with loss of the early burst of insulin after eating, post-meal glucose rises, followed by fasting glucose as basal insulin can no longer restrain the liver.",
      rule: "Glucose rises when secretion can no longer match resistance.",
    },
    q2: {
      kind: "recognition",
      stem: "A 55-year-old man with a body mass index of 32 kg/m2 has no symptoms. His HbA1c is 46 mmol/mol, repeated three months later at 45 mmol/mol.",
      prompt: "What is the diagnosis and what should be offered?",
      keyPoints: ["HbA1c between 42 and 47 mmol/mol", "No symptoms", "High risk of type 2 diabetes", "Lifestyle programme and annual retest"],
      model: "Non-diabetic hyperglycaemia (prediabetes). Offer referral to an intensive lifestyle change programme, assess cardiovascular risk and recheck HbA1c at least yearly.",
      answerLabel: "Non-diabetic hyperglycaemia",
      rule: "42 to 47: prevent, do not label as diabetes.",
    },
    q3: {
      kind: "management",
      stem: "A 50-year-old woman has an HbA1c of 44 mmol/mol on a health check. She is overweight, has no symptoms and takes no medicines.",
      lead: "Which is the most appropriate next step?",
      options: [
        { text: "Refer to an intensive lifestyle change programme", why: "Correct. Structured support for weight loss, diet and activity is first line for preventing diabetes." },
        { text: "Start metformin", why: "Considered later for some people whose glucose rises despite lifestyle change, not as the first step.", errorType: "sequencing" },
        { text: "Start a sulfonylurea", why: "Not used for prevention and risks hypoglycaemia.", errorType: "knowledge" },
        { text: "Reassure and discharge with no follow-up", why: "She is at high risk and needs intervention and yearly retesting.", errorType: "application" },
        { text: "Diagnose type 2 diabetes and arrange retinal screening", why: "Her HbA1c is below the diabetic threshold of 48 mmol/mol.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "Non-diabetic hyperglycaemia is managed first by a structured lifestyle programme, with annual review of HbA1c and cardiovascular risk.",
      rule: "Lifestyle programme first.",
    },
    q4: {
      kind: "investigation",
      stem: "A 38-year-old man with sickle cell disease is at high risk of type 2 diabetes on a risk score.",
      lead: "Which test should be used to assess his glucose regulation?",
      options: [
        { text: "Fasting plasma glucose", why: "Correct. HbA1c is unreliable when the haemoglobin is abnormal and red cell lifespan is shortened." },
        { text: "HbA1c", why: "Haemoglobin variants and haemolysis invalidate the result.", errorType: "application" },
        { text: "Urine dipstick for glucose", why: "Insensitive: glucose appears in urine only above the renal threshold.", errorType: "knowledge" },
        { text: "Random capillary glucose", why: "Not a diagnostic test in a person without symptoms.", errorType: "knowledge" },
        { text: "C-peptide", why: "Helps classify diabetes; it does not detect it.", errorType: "application" },
      ],
      correct: 0,
      explanation: "HbA1c depends on normal haemoglobin and a normal red cell lifespan. Where either is abnormal, use glucose-based tests.",
      rule: "Abnormal red cells: measure glucose, not HbA1c.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 60-year-old man without symptoms has an HbA1c of 49 mmol/mol on a routine test.",
      lead: "Which is the most appropriate interpretation?",
      options: [
        { text: "In the diabetic range; repeat the test to confirm before diagnosing type 2 diabetes", why: "Correct. Without symptoms, a second abnormal result is needed to make the diagnosis." },
        { text: "Non-diabetic hyperglycaemia", why: "That range is 42 to 47 mmol/mol.", errorType: "threshold" },
        { text: "Normal for his age", why: "The diagnostic threshold does not change with age.", errorType: "knowledge" },
        { text: "Type 2 diabetes is confirmed on this result alone", why: "A single result is enough only when there are symptoms of hyperglycaemia.", errorType: "sequencing" },
        { text: "Type 1 diabetes", why: "Nothing in an asymptomatic 60-year-old with a marginal result suggests this.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "An HbA1c of 48 mmol/mol or above is in the diabetic range. In a person without symptoms it should be confirmed with a repeat test.",
      rule: "No symptoms: two results to diagnose diabetes.",
    },
  },
  levels: {
    "Weight gain, inactivity, family history, ethnicity, past gestational diabetes": { beginner: "Weight, inactivity and family tendency" },
    "Insulin resistance in muscle and liver": { beginner: "The body responds less to insulin" },
    "Beta cells secrete more insulin": { beginner: "The pancreas makes extra insulin" },
    "Beta-cell response starts to fall short": { beginner: "The pancreas starts to tire" },
    "HbA1c 42 to 47 mmol/mol or raised fasting glucose": { beginner: "Blood sugar above normal, below diabetes" },
    "No symptoms": { beginner: "Nothing is felt" },
    "Central obesity, acanthosis nigricans": { beginner: "Large waist, dark velvety skin folds" },
    "Progression to type 2 diabetes": { beginner: "Diabetes may follow" },
    "Raised cardiovascular risk": { beginner: "Higher risk of heart attack and stroke" },
  },
  enquiry: {
    opening: "Giving a name to a blood result between normal and diabetic turns a large number of well people into patients.",
    questions: [
      {
        question: "Is prediabetes a useful diagnosis or the medicalisation of a risk factor?",
        status: "debated",
        answer: {
          beginner: "The label helps find people who could avoid diabetes by changing their lifestyle. But many people given it would never have developed diabetes, and being labelled can cause worry.",
          student: "In favour: lifestyle intervention in people with intermediate hyperglycaemia reduces progression to type 2 diabetes, and the label creates an opportunity to act. Against: different organisations use different thresholds, the tests identify different groups, a substantial proportion revert to normal or never progress, and resources might do more good through population-wide measures.",
          advanced: "Glucose and risk are continuous, so any cut-off is a trade-off between reach and overdiagnosis. Prevention trials mostly recruited on glucose tolerance testing, whereas practice now identifies people largely by HbA1c, a different group. Evidence that prevention programmes reduce cardiovascular events or death, as opposed to delaying a glucose threshold, is weaker.",
        },
        discriminate: "Do people identified by HbA1c alone gain the same reduction in diabetes, and any reduction in vascular events, as those identified by glucose tolerance testing?",
        limits: "Long-term outcome data are limited and trial participants are more motivated than the general population.",
        claims: ["EN-PRE-010"],
      },
    ],
  },
  sources: [S.ph38, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-PRE-010", text: "Normal fasting and post-meal glucose regulation; insulin resistance from visceral and ectopic fat; compensatory hyperinsulinaemia and progressive beta-cell failure with early loss of first-phase secretion; why the state is asymptomatic; risk factors; progression to type 2 diabetes and associated cardiovascular risk; limitations of HbA1c; the debate about the diagnostic category. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-PRE-001", text: "NICE PH38: identify risk in two stages: a validated risk score (computer-based in general practice, or a self-assessment questionnaire offered to adults 40 and over, South Asian and Chinese people aged 25 to 39, and adults with risk conditions such as cardiovascular disease, hypertension, obesity, stroke, polycystic ovary syndrome, previous gestational diabetes or mental health problems), then a venous fasting plasma glucose or HbA1c for those with high scores (and consider it from 25 in South Asian or Chinese people with BMI above 23). Fasting glucose 5.5 to 6.9 mmol/L or HbA1c 42 to 47 mmol/mol means high risk: explain that progression is not inevitable and offer referral to a quality-assured intensive lifestyle-change programme, and retest at least once a year with a weight or BMI check (also for people whose single result in the diabetic range was not confirmed). A high score with normal glucose (moderate risk) gets a brief intervention and reassessment at least every 3 years. Do not exclude people on age alone. Use clinical judgement on metformin to support lifestyle change when results worsen despite an intensive programme or the person cannot take part, particularly with BMI above 35.", source: "nice-ph38", locator: "Recommendations 1.3 to 1.6 and 1.19.1", review: "unreviewed" },
    { id: "EN-PRE-020", text: "HbA1c 48 mmol/mol or above as the diabetic range and impaired glucose tolerance as a 2-hour value of 7.8 to 11.0 mmol/L; situations where HbA1c should not be used; oral glucose tolerance testing; same-day assessment for symptoms or ketones; cardiovascular risk management; weight management referral; follow-up after gestational diabetes. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
