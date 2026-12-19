import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Weight gain: how energy balance and fluid balance set body weight, and how to separate common energy-balance
 * obesity from drug, endocrine (hypothyroidism, Cushing syndrome, PCOS), hypothalamic and fluid-retention causes.
 * Teaching draft, not clinically reviewed. Investigation and management points come from general UK teaching and
 * have not yet been checked against UK guidance.
 */
export const weightGain: TopicPage = {
  slug: "weight-gain",
  vignette: {
    text:
      "A 46-year-old woman has gained 12 kg over a year despite saying she eats less than before. Her face has become rounder, she bruises easily, struggles to get up from a low chair and has new purple stretch marks on her abdomen. Blood pressure is 162/98 mmHg and a recent HbA1c was in the diabetes range. She takes no steroid medicines, creams or inhalers.",
    question: "What cause must be considered, and what is the first test?",
    reveal:
      "Cushing syndrome: excess cortisol redistributes fat centrally, breaks down muscle and skin collagen (proximal weakness, easy bruising, wide purple striae) and causes hypertension and hyperglycaemia. Exogenous steroids are the commonest cause and have been excluded. The first test is a screening test for cortisol excess, such as an overnight dexamethasone suppression test, 24-hour urinary free cortisol or late-night salivary cortisol, followed by endocrinology referral. Features that discriminate Cushing syndrome from simple obesity are proximal myopathy, bruising and wide purple striae.",
  },
  summary: {
    beginner:
      "Most weight gain happens slowly when the body takes in more energy than it uses, helped along by genes, sleep, stress, mood and the food around us. Some medicines also cause weight gain. Less often a hormone problem is to blame, such as an underactive thyroid or too much of the stress hormone cortisol. Rapid weight gain with swelling of the legs or tummy is often fluid, not fat, and can mean the heart, liver or kidneys are struggling.",
    student:
      "Separate fat gain from fluid gain. Fat gain: positive energy balance (diet, inactivity, sleep loss, depression, stopping smoking), drugs (antipsychotics, corticosteroids, insulin, sulfonylureas, pioglitazone, sodium valproate, some antidepressants, beta-blockers), hypothyroidism (modest gain, mostly fluid), Cushing syndrome, polycystic ovary syndrome (PCOS), hypothalamic damage and rare genetic syndromes. Fluid gain: heart failure, nephrotic syndrome, cirrhosis with ascites, pregnancy, drugs such as calcium channel blockers. Measure body mass index (BMI) and waist circumference, ask about timeline and drugs, and screen for comorbidities (type 2 diabetes, hypertension, dyslipidaemia, obstructive sleep apnoea).",
    advanced:
      "After weight loss, adaptive falls in energy expenditure and rises in hunger hormones (and falls in leptin) defend the previous weight, which helps explain regain. BMI misclassifies some people because it ignores fat distribution, muscle mass and ethnic differences in metabolic risk; lower BMI thresholds are commonly used for people of South Asian, Chinese, Black African and African-Caribbean family background. Endocrine causes are uncommon in people with obesity, but screening is worthwhile when discriminating features are present.",
  },
  normal: {
    beginner: "Weight stays steady when the energy we eat matches the energy we use; the brain adjusts hunger to keep this balance.",
    student:
      "The hypothalamus integrates signals from leptin (fat stores), insulin, ghrelin (hunger) and gut hormones to regulate appetite and energy expenditure. Body water is controlled separately by the kidneys, aldosterone and AVP.",
    advanced: "Energy expenditure is mostly resting metabolic rate, which scales with fat-free mass; physical activity and the thermic effect of food make up the rest and vary considerably between people.",
  },
  keyPoints: [
    "First ask: fat or fluid? Rapid gain with oedema or ascites is fluid.",
    "Always review drugs: antipsychotics, steroids, insulin, sulfonylureas, pioglitazone, valproate.",
    "Think of Cushing syndrome with proximal weakness, easy bruising and wide purple striae.",
    "Measure BMI and waist; screen for diabetes, hypertension, lipids and sleep apnoea.",
    "Management is behavioural first, with drugs and surgery for selected people in specialist services.",
  ],
  mechanism: [
    {
      id: "balance",
      kind: "trigger",
      label: "Hypothalamus balances energy intake, expenditure and body water",
      why: {
        beginner: "The brain matches how hungry we are to how much energy we use, and the kidneys keep body water steady.",
        student: "Leptin, insulin, ghrelin and gut hormones signal to hypothalamic appetite centres; weight rises when intake exceeds expenditure or when water and salt are retained.",
      },
      claims: ["EDP-WTG-010"],
    },
    {
      id: "energy",
      kind: "process",
      label: "Sustained positive energy balance (lifestyle, sleep, mood, genes)",
      from: [{ id: "balance", verb: "is tipped by", type: "causes" }],
      predict: "Why is weight often regained after a diet, even when people keep eating less?",
      why: {
        beginner: "Eating a little more energy than is used, every day for months, slowly adds fat.",
        student: "Energy-dense food, inactivity, short sleep, shift work, depression, stopping smoking, menopause and genetic susceptibility. The commonest cause by far.",
      },
      claims: ["EDP-WTG-010"],
    },
    {
      id: "drugs",
      kind: "process",
      label: "Medicines increase appetite or fat storage",
      from: [{ id: "balance", verb: "is tipped by", type: "causes" }],
      why: {
        beginner: "Some medicines make people hungrier or help the body store fat.",
        student: "Antipsychotics (especially olanzapine and clozapine), corticosteroids, insulin, sulfonylureas, pioglitazone, sodium valproate, some antidepressants (mirtazapine) and beta-blockers.",
      },
      claims: ["EDP-WTG-010"],
    },
    {
      id: "endo",
      kind: "process",
      label: "Hormone excess or deficiency (Cushing syndrome, hypothyroidism, PCOS)",
      from: [{ id: "balance", verb: "is tipped by", type: "causes" }],
      why: {
        beginner: "Too much stress hormone, too little thyroid hormone or hormone imbalance in the ovaries can add weight.",
        student: "Cortisol excess redistributes fat centrally and causes insulin resistance; hypothyroidism lowers metabolic rate and causes fluid retention (modest gain); PCOS is linked with insulin resistance. Hypothalamic lesions (craniopharyngioma, after surgery or radiotherapy) cause hyperphagia.",
      },
      claims: ["EDP-WTG-010"],
    },
    {
      id: "fluid",
      kind: "process",
      label: "Salt and water retained (heart, kidney or liver failure)",
      from: [{ id: "balance", verb: "is overwhelmed when", type: "causes" }],
      why: {
        beginner: "Weak heart, kidney or liver problems make the body hold on to fluid, which shows as swelling and quick weight gain.",
        student: "Heart failure, nephrotic syndrome, cirrhosis with ascites, pregnancy and pre-eclampsia, calcium channel blockers. Gain over days with oedema or breathlessness.",
      },
      claims: ["EDP-WTG-010"],
    },
    {
      id: "cushing",
      kind: "sign",
      label: "Proximal weakness, easy bruising, wide purple striae, hypertension",
      from: [{ id: "endo", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Weak thigh muscles, bruising and purple stretch marks point to too much cortisol.",
        student: "These features discriminate Cushing syndrome from simple obesity; others include a plethoric round face, dorsocervical fat pad, thin skin and new diabetes.",
      },
      claims: ["EDP-WTG-010"],
    },
    {
      id: "oedema",
      kind: "sign",
      label: "Oedema, ascites, raised jugular venous pressure",
      from: [{ id: "fluid", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Swollen ankles or a swollen tummy suggest fluid.",
        student: "Pitting oedema and raised JVP suggest heart failure; periorbital oedema and frothy urine suggest nephrotic syndrome; ascites with stigmata of chronic liver disease suggests cirrhosis.",
      },
      claims: ["EDP-WTG-010"],
    },
    {
      id: "labs",
      kind: "lab",
      label: "BMI, waist, HbA1c, lipids, thyroid function and targeted tests",
      from: [
        { id: "energy", verb: "is assessed by", type: "reveals" },
        { id: "endo", verb: "is screened by", type: "reveals" },
      ],
      why: {
        beginner: "Measurements and blood tests show how much risk the weight brings and whether a hormone is to blame.",
        student: "BMI and waist circumference quantify risk; HbA1c, lipids, liver function and blood pressure screen for complications; thyroid function if suggestive; cortisol screening only with discriminating features; urine protein, natriuretic peptide and liver tests for fluid causes.",
      },
      claims: ["EDP-WTG-020"],
    },
    {
      id: "comorb",
      kind: "complication",
      label: "Type 2 diabetes, cardiovascular disease, sleep apnoea, fatty liver",
      from: [{ id: "energy", verb: "leads to", type: "risk" }],
      why: "Visceral fat drives insulin resistance, hypertension, dyslipidaemia, non-alcoholic fatty liver disease and cardiovascular disease; obesity also causes obstructive sleep apnoea, osteoarthritis, some cancers and psychological distress.",
      claims: ["EDP-WTG-010"],
    },
  ],
  mindMap: [
    { label: "Energy balance", items: ["Diet and inactivity", "Short sleep or shift work", "Depression or stress", "Stopping smoking", "Menopause", "Genetic susceptibility"] },
    { label: "Drugs", items: ["Antipsychotics", "Corticosteroids", "Insulin and sulfonylureas", "Pioglitazone", "Sodium valproate", "Mirtazapine", "Beta-blockers"] },
    { label: "Endocrine", items: ["Hypothyroidism", "Cushing syndrome", "PCOS", "Hypothalamic damage", "Growth hormone deficiency"] },
    { label: "Fluid", items: ["Heart failure", "Nephrotic syndrome", "Cirrhosis", "Pregnancy", "Calcium channel blockers"] },
    { label: "Red flags", items: ["Rapid gain with oedema or breathlessness", "Proximal weakness, bruising, purple striae", "Headache or visual loss", "Gain in a child with slowing height", "Gain in pregnancy with hypertension"] },
    { label: "Key tests", items: ["BMI and waist", "HbA1c and lipids", "Liver function", "Thyroid function", "Cortisol screen if indicated", "Urine protein, natriuretic peptide"] },
  ],
  presentation: {
    symptoms: [
      { text: "Gradual gain over years with changes in diet, activity, sleep or mood", node: "energy", presents: ["appetite-change", "sleep-problems", "altered-mood"] },
      { text: "Gain after starting a new medicine", node: "drugs" },
      { text: "Tiredness, cold intolerance, constipation, heavy periods", node: "endo", presents: ["fatigue"] },
      { text: "Easy bruising, difficulty climbing stairs, irregular periods or excess hair", node: "cushing", presents: ["bruising", "excess-hair"] },
      { text: "Rapid gain over days with swollen legs, breathlessness or a swollen abdomen", node: "fluid", presents: ["peripheral-oedema-and-ankle-swelling", "breathlessness", "abdominal-distension"] },
      { text: "Snoring, daytime sleepiness, joint pain", node: "comorb", presents: ["snoring", "joint-pain-swelling-stiffness-acute-and-chronic"] },
    ],
    signs: [
      { text: "BMI and waist circumference; fat distribution (central or generalised)", node: "labs", claims: ["EDP-WTG-010"] },
      { text: "Proximal myopathy, thin skin, bruising, wide purple striae, hypertension", node: "cushing" },
      { text: "Pitting oedema, raised JVP, ascites", node: "oedema" },
      { text: "Acanthosis nigricans (insulin resistance); slow-relaxing reflexes, dry skin (hypothyroidism)", node: "endo" },
    ],
    labs: [
      { text: "Raised HbA1c, dyslipidaemia, raised liver enzymes", node: "comorb", claims: ["EDP-WTG-020"] },
      { text: "Raised TSH with low free thyroxine (hypothyroidism)", node: "labs", claims: ["EDP-WTG-020"] },
      { text: "Failure of cortisol suppression after dexamethasone (Cushing syndrome)", node: "labs", claims: ["EDP-WTG-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Weight history, drug review, BMI, waist circumference and blood pressure",
        shows: {
          beginner: "How quickly the weight came, what may be causing it and how much risk it carries.",
          student: "Timeline separates fat from fluid; ethnicity-adjusted BMI and waist grade risk.",
        },
        node: "labs",
        claims: ["EDP-WTG-001", "EDP-WTG-020"],
      },
      { test: "HbA1c, lipids, liver function, renal function; thyroid function if features suggest it", shows: "Comorbidities of obesity and hypothyroidism.", node: "comorb", claims: ["EDP-WTG-020"] },
      { test: "Urine dipstick for protein; natriuretic peptide if heart failure is suspected", shows: "Nephrotic syndrome; cardiac cause of fluid retention.", node: "oedema", claims: ["EDP-WTG-020"] },
    ],
    confirmatory: [
      { test: "Overnight dexamethasone suppression test, 24-hour urinary free cortisol or late-night salivary cortisol when Cushing syndrome is suspected", shows: "Cortisol excess that fails to suppress.", node: "cushing", claims: ["EDP-WTG-020"] },
      { test: "Testosterone and SHBG with pelvic ultrasound if PCOS is suspected; sleep study for suspected sleep apnoea", shows: "Androgen excess; obstructive sleep apnoea.", node: "endo", claims: ["EDP-WTG-020"] },
    ],
    definitive: [
      { test: "Specialist localisation of Cushing syndrome (ACTH, pituitary MRI, adrenal imaging); echocardiography for heart failure", shows: "Pituitary, adrenal or ectopic source; cardiac structure and function.", node: "cushing", claims: ["EDP-WTG-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Rapid fluid gain with breathlessness, oedema or hypertension in pregnancy: urgent assessment for heart failure, nephrotic syndrome or pre-eclampsia", claims: ["EDP-WTG-020"] },
    ],
    firstLine: [
      { action: "Non-judgemental discussion; multicomponent lifestyle support (diet, physical activity, behaviour change, sleep)", claims: ["EDP-WTG-020"] },
      { action: "Review and where possible switch weight-promoting medicines, balancing risks with the prescriber or specialist", claims: ["EDP-WTG-020"] },
    ],
    definitive: [
      { action: "Specialist weight management services for selected people: medicines for weight management and assessment for bariatric surgery when criteria are met", claims: ["EDP-WTG-001", "EDP-WTG-020"] },
      { action: "Treat the cause: levothyroxine for hypothyroidism, specialist treatment for Cushing syndrome, treat heart, kidney or liver disease", claims: ["EDP-WTG-002", "EDP-WTG-020"] },
    ],
    escalation: [
      { action: "Endocrinology for suspected Cushing syndrome or hypothalamic obesity; cardiology, renal or hepatology for fluid causes; paediatric review for weight gain with slowing height in a child", claims: ["EDP-WTG-020"] },
    ],
  },
  reasoning: [
    { answer: "The hypothalamus matches appetite and energy expenditure using leptin, insulin and gut hormones; the kidneys regulate body water." },
    { answer: "Positive energy balance, appetite-raising drugs, hormone disorders, hypothalamic damage, or salt and water retention." },
    { answer: "Type 2 diabetes, hypertension, cardiovascular disease, fatty liver, sleep apnoea, osteoarthritis and psychological harm." },
    { answer: "Gradual gain over months or years, or rapid gain over days with swelling; with or without features of a hormone disorder." },
    { answer: "Common: energy-balance obesity, drugs, stopping smoking. Less common: hypothyroidism, PCOS. Dangerous or important to find: heart failure, nephrotic syndrome, cirrhosis, Cushing syndrome, hypothalamic tumour." },
    { answer: "Rapid gain with oedema or breathlessness, proximal weakness with bruising and purple striae, headache or visual loss, a child whose height velocity slows." },
    { answer: "Decide fat or fluid, review drugs, screen for the few endocrine causes when features suggest them, then treat the cause and support lifestyle change." },
    { answer: "Discriminating Cushing features prompt cortisol tests; oedema prompts heart, kidney and liver tests; a child whose height slows while weight rises needs an endocrine cause excluded." },
  ],
  twist: {
    change: "The same woman's gain happened over 10 days, with swollen ankles, breathlessness lying flat and a raised jugular venous pressure.",
    consequence: "This is fluid, not fat: heart failure becomes the leading cause. Check natriuretic peptide, ECG and arrange echocardiography, and start diuretic treatment according to severity.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why excess cortisol causes central weight gain and thin limbs.",
      prompt: "What does cortisol do to fat, muscle and glucose?",
      keyPoints: ["Cortisol promotes visceral fat deposition", "Increases appetite", "Causes insulin resistance and hyperinsulinaemia", "Breaks down muscle protein (proximal myopathy)", "Central obesity with thin limbs"],
      model: "Cortisol raises appetite and, with the hyperinsulinaemia from insulin resistance, favours fat storage in visceral and truncal depots, which have more glucocorticoid receptors. At the same time it breaks down muscle protein, so the limbs become thin and weak, giving the characteristic central obesity with proximal myopathy.",
      rule: "Cortisol: fat to the centre, muscle off the limbs.",
    },
    q2: {
      kind: "recognition",
      stem: "A 72-year-old man has gained 4 kg in a week. He is breathless lying flat, his ankles are swollen and his jugular venous pressure is raised.",
      prompt: "What is the most likely cause of the weight gain?",
      keyPoints: ["Rapid gain over days", "Orthopnoea", "Pitting oedema", "Raised JVP", "Fluid retention from heart failure"],
      model: "Fluid retention from heart failure. He needs a natriuretic peptide, ECG, chest radiograph and echocardiography, and diuretic treatment.",
      answerLabel: "Heart failure with fluid retention",
      rule: "Kilos in days: it is fluid.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 38-year-old woman with obesity asks whether a gland problem explains her weight. Which finding most supports testing for Cushing syndrome?",
      lead: "Choose the best discriminating feature.",
      options: [
        { text: "Proximal muscle weakness with easy bruising", why: "Correct. These discriminate cortisol excess from simple obesity." },
        { text: "Pale silvery stretch marks", why: "Common in simple obesity and pregnancy; wide purple striae are more specific.", errorType: "discrimination" },
        { text: "Body mass index of 35 kg/m2", why: "Obesity alone is not a reason to test.", errorType: "threshold" },
        { text: "Acanthosis nigricans", why: "Suggests insulin resistance, common in obesity.", errorType: "discrimination" },
        { text: "Snoring", why: "Common in obesity; not specific.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Proximal myopathy, easy bruising and wide purple striae are the features that make Cushing syndrome worth testing for.",
      rule: "Weak and bruised, not just heavy: test cortisol.",
    },
    q4: {
      kind: "investigation",
      stem: "A 30-year-old man on olanzapine for schizophrenia has gained 15 kg over a year.",
      lead: "Which investigations are most important at this stage?",
      options: [
        { text: "HbA1c, lipids, weight and blood pressure", why: "Correct. Antipsychotic weight gain carries metabolic risk that needs regular monitoring." },
        { text: "Overnight dexamethasone suppression test", why: "No discriminating features of Cushing syndrome.", errorType: "application" },
        { text: "Pituitary MRI", why: "No features of a hypothalamic or pituitary lesion.", errorType: "application" },
        { text: "Echocardiogram", why: "No features of fluid overload.", errorType: "application" },
        { text: "Karyotype", why: "Not indicated.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "The cause is clear; the priority is detecting diabetes and dyslipidaemia and discussing options with his psychiatric team.",
      rule: "Antipsychotic weight: check the metabolic profile.",
    },
    q5: {
      kind: "management",
      stem: "A 50-year-old woman has a BMI of 33 kg/m2, normal thyroid function and no features of Cushing syndrome. She wants to lose weight.",
      lead: "What is the most appropriate first step?",
      options: [
        { text: "Multicomponent lifestyle support with diet, activity and behaviour change", why: "Correct. The foundation of all weight management." },
        { text: "Refer immediately for bariatric surgery", why: "Surgery is for selected people after specialist assessment.", errorType: "sequencing" },
        { text: "Start levothyroxine", why: "Thyroid function is normal.", errorType: "knowledge" },
        { text: "Prescribe a diuretic", why: "Weight is fat, not fluid.", errorType: "mechanism" },
        { text: "Reassure that weight is genetic and nothing can be done", why: "Effective support exists.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Start with a supportive multicomponent programme; medicines and surgery are added for selected people.",
      rule: "Weight loss starts with lifestyle support.",
    },
  },
  levels: {
    "Hypothalamus balances energy intake, expenditure and body water": { beginner: "The brain balances energy and water" },
    "Sustained positive energy balance (lifestyle, sleep, mood, genes)": { beginner: "More energy in than out" },
    "Medicines increase appetite or fat storage": { beginner: "Medicines add weight" },
    "Hormone excess or deficiency (Cushing syndrome, hypothyroidism, PCOS)": { beginner: "A hormone problem" },
    "Salt and water retained (heart, kidney or liver failure)": { beginner: "The body holds fluid" },
    "Proximal weakness, easy bruising, wide purple striae, hypertension": { beginner: "Weak thighs, bruises, purple marks" },
    "Oedema, ascites, raised jugular venous pressure": { beginner: "Swelling from fluid" },
    "BMI, waist, HbA1c, lipids, thyroid function and targeted tests": { beginner: "Measurements and blood tests" },
    "Type 2 diabetes, cardiovascular disease, sleep apnoea, fatty liver": { beginner: "Diabetes, heart and liver problems" },
  },
  enquiry: {
    opening: "People who lose weight on a diet commonly regain much of it over the following years.",
    questions: [
      {
        question: "Why does the body defend a higher weight once it has been reached?",
        status: "emerging",
        answer: {
          beginner: "After weight loss the body uses a bit less energy and feels hungrier, which pushes weight back up.",
          student: "Leptin falls with fat loss, hunger hormones such as ghrelin rise and energy expenditure falls more than expected for the new body size (adaptive thermogenesis); these persist for a long time after dieting.",
          advanced: "Whether the hypothalamus truly resets to a higher 'set point', or instead responds asymmetrically (defending against loss more than gain), is debated; inflammation in hypothalamic neurones in obesity has been proposed but human evidence is limited.",
        },
        discriminate: "Do the hormonal and energy expenditure changes after weight loss fade over time, or persist indefinitely?",
        limits: "Long-term human studies are few and measuring energy expenditure precisely is difficult.",
        claims: ["EDP-WTG-010"],
      },
    ],
  },
  sources: [S.ng145, S.ng246, S.ukGuidance, S.textbook],
  claims: [
    { id: "EDP-WTG-010", text: "Hypothalamic control of energy balance by leptin, insulin, ghrelin and gut hormones; positive energy balance and its contributors; weight-promoting drugs; Cushing syndrome, hypothyroidism, PCOS and hypothalamic obesity; fluid retention in heart failure, nephrotic syndrome, cirrhosis and pregnancy; discriminating features of cortisol excess; comorbidities of obesity; adaptive responses after weight loss; ethnic differences in metabolic risk at a given BMI. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EDP-WTG-001", text: "NICE NG246: BMI classes 18.5 to 24.9 healthy, 25 to 29.9 overweight, 30 to 34.9 obesity class 1, 35 to 39.9 class 2, 40 or more class 3; for South Asian, Chinese, other Asian, Middle Eastern, Black African or African-Caribbean backgrounds overweight 23 to 27.4 and obesity 27.5 or more; waist-to-height ratio with BMI below 35 (0.5 to 0.59 increased, 0.6 or more high central adiposity). Manage comorbidities as soon as found without waiting for weight loss; offer higher-level intervention for weight-related comorbidities. Medicines only alongside a reduced-calorie diet and more activity, after lifestyle approaches have started: tirzepatide (BMI 35 or more with a comorbidity), semaglutide (specialist service), liraglutide (specialist service, with non-diabetic hyperglycaemia and high cardiovascular risk), orlistat (BMI 30, or 28 with risk factors), with the stopping rules above. Bariatric surgery referral and expedited assessment criteria as above.", source: "nice-ng246", locator: "Recommendations 1.9.7, 1.9.8, 1.9.10, 1.9.11, 1.9.14, 1.9.16, 1.9.17, 1.11.12, 1.17.1, 1.17.2, 1.18.1 to 1.18.4, 1.18.10; table 1", review: "unreviewed" },
    { id: "EDP-WTG-002", text: "TSH alone first when pituitary disease is not suspected, with free T4 on the same sample if raised; TSH and free T4 together if pituitary disease is suspected; no testing in acute illness; biotin interference; TPO antibodies once; levothyroxine first line with starting doses by age and cardiovascular disease; TSH targets and monitoring intervals; thresholds and monitoring for subclinical hypothyroidism.", source: "nice-ng145", locator: "Recommendations 1.2.6, 1.2.8, 1.2.9, 1.2.11, 1.3.1, 1.3.3 to 1.3.7, 1.4.1 to 1.4.3, 1.5.3, 1.5.4, 1.5.7", review: "unreviewed" },
    { id: "EDP-WTG-020", text: "Weight history, drug review, BMI, waist and blood pressure; HbA1c, lipids, liver and renal function, thyroid function if indicated; urine protein and natriuretic peptide for fluid causes; cortisol screening tests when Cushing features are present; testosterone, SHBG, pelvic ultrasound and sleep studies as indicated; specialist localisation and echocardiography; urgent assessment for rapid fluid gain; multicomponent lifestyle support; medicine review; specialist weight management including drugs and bariatric surgery for selected people; treating the cause; specialist referral. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
