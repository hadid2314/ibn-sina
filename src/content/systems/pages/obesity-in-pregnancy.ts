import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Obesity in pregnancy. Teaching draft, not clinically reviewed.
 * Written from general UK teaching; body mass index thresholds for each intervention, supplements and
 * thromboprophylaxis are not yet checked against UK guidance.
 */
export const obesityInPregnancy: TopicPage = {
  slug: "obesity-in-pregnancy",
  vignette: {
    text:
      "A 32-year-old woman attends her booking appointment at 9 weeks in her second pregnancy. Her weight is 112 kg and her height 1.63 m, giving a body mass index of 42 kg/m2. Her first baby weighed 4.4 kg and was born by emergency caesarean section after a slow labour. Her blood pressure is 128/82 mmHg with a large cuff. She takes no medicines and has been taking a standard pregnancy multivitamin. She says she has been told off about her weight before and nearly did not come.",
    question: "Which risks does her weight add for her and her baby, and what can be done about each one without blaming her?",
    reveal:
      "Obesity in pregnancy (body mass index of 30 kg/m2 or more at booking), here class III. Excess adipose tissue adds to the insulin resistance, inflammation and clotting tendency of pregnancy, raising the risk of gestational diabetes, pre-eclampsia, venous thromboembolism, a large baby, difficult labour and operative birth, and fetal anomaly and stillbirth. The plan is practical: high-dose folic acid and vitamin D, a glucose tolerance test, assessment for aspirin and thromboprophylaxis, growth scans, an anaesthetic review, birth in an obstetric unit and active management of the third stage, with respectful advice on eating and activity rather than dieting.",
  },
  summary: {
    beginner:
      "A woman who is living with obesity when she becomes pregnant is more likely to develop pregnancy diabetes, high blood pressure and blood clots, and to have a large baby and a difficult birth. Most women with a high weight still have healthy pregnancies. Extra checks and a few preventive treatments lower the risks. Dieting to lose weight during pregnancy is not advised; eating well, keeping active and losing weight before or after pregnancy is.",
    student:
      "Obesity is a body mass index (BMI) of 30 kg/m2 or more, measured at booking (class I 30 to 34.9, class II 35 to 39.9, class III 40 or more). Maternal risks: miscarriage, gestational diabetes mellitus (GDM), pre-eclampsia, venous thromboembolism (VTE), induction and slow labour, caesarean section, anaesthetic difficulty, postpartum haemorrhage, wound infection and difficulty breastfeeding. Fetal risks: neural tube defects and other anomalies, macrosomia and shoulder dystocia, stillbirth, and later childhood obesity. Care: high-dose folic acid (5 mg daily) before conception and through the first trimester, vitamin D, an oral glucose tolerance test (OGTT) at 24 to 28 weeks, aspirin if there are additional pre-eclampsia risk factors, VTE risk assessment with weight-adjusted low molecular weight heparin (LMWH) when indicated, serial growth scans, antenatal anaesthetic review at higher BMI, and birth in an obstetric-led unit.",
    advanced:
      "Risk rises continuously with BMI; the categories are administrative. BMI measures size, not metabolic health, and weight stigma itself reduces attendance and worsens outcomes. Ultrasound detection of anomalies and assessment of growth are less accurate through adipose tissue, so a normal scan is less reassuring. After bariatric surgery pregnancy outcomes for diabetes and hypertension improve, but small babies and micronutrient deficiency become more likely, and the OGTT may be poorly tolerated and misleading.",
  },
  normal: {
    beginner: "Every pregnancy makes the mother's body a little resistant to insulin so that more sugar reaches the baby, makes blood clot more easily to limit bleeding at birth, and lays down some fat as an energy store.",
    student:
      "Placental hormones cause progressive insulin resistance from mid-pregnancy, compensated by increased insulin secretion. Pregnancy is a prothrombotic state with raised clotting factors and venous stasis. Normal weight gain reflects the fetus, placenta, liquor, uterus, breast tissue, plasma volume and fat stores.",
    advanced: "Fetal growth is driven largely by maternal glucose and lipid supply acting through fetal insulin; maternal insulin does not cross the placenta.",
  },
  keyPoints: [
    "Measure BMI at booking; 30 kg/m2 or more is obesity, and risk rises steadily above that.",
    "High-dose folic acid (5 mg) and vitamin D from before conception.",
    "Screen for gestational diabetes with an OGTT at 24 to 28 weeks.",
    "Assess VTE risk at booking, on any admission and after birth; LMWH doses are weight-based.",
    "No weight-loss dieting in pregnancy; advise healthy eating and activity, and support weight loss afterwards.",
  ],
  mechanism: [
    {
      id: "adiposity",
      kind: "trigger",
      label: "BMI of 30 kg/m2 or more at the start of pregnancy",
      why: {
        beginner: "The woman begins pregnancy with more body fat than is healthy for her height. Body fat is an active tissue that releases hormones and inflammatory signals.",
        student: "Excess adipose tissue, particularly visceral, releases free fatty acids and inflammatory cytokines and reduces adiponectin. Prevalence is higher with deprivation, increasing age and parity.",
      },
      claims: ["OB-OBP-010"],
    },
    {
      id: "insulin",
      kind: "process",
      label: "Pre-existing insulin resistance adds to that of pregnancy",
      from: [{ id: "adiposity", verb: "causes", type: "causes" }],
      predict: "Pregnancy needs the pancreas to roughly double its insulin output by the third trimester. What happens if it was already working hard before conception?",
      why: {
        beginner: "Her body already responds less well to insulin. Pregnancy hormones make this worse, and the pancreas may not keep up.",
        student: "Baseline insulin resistance plus placental hormone-driven resistance exceeds beta-cell reserve, so maternal glucose and lipids rise.",
      },
      claims: ["OB-OBP-010"],
    },
    {
      id: "gdm",
      kind: "lab",
      label: "Raised glucose on the oral glucose tolerance test",
      from: [{ id: "insulin", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "A sugar drink test in mid-pregnancy shows that blood sugar stays too high: gestational diabetes.",
        student: "GDM is diagnosed on the OGTT at 24 to 28 weeks. Glycosuria on dipstick may be the first clue. Some women have previously undiagnosed type 2 diabetes.",
      },
      claims: ["OB-OBP-020"],
    },
    {
      id: "macrosomia",
      kind: "complication",
      label: "Large baby and shoulder dystocia",
      from: [{ id: "insulin", verb: "delivers excess fuel to the fetus, causing", type: "risk" }],
      why: {
        beginner: "Extra sugar and fat cross to the baby, who makes more insulin and grows larger, especially around the shoulders and tummy. A large baby can get stuck at birth.",
        student: "Maternal hyperglycaemia and hyperlipidaemia cause fetal hyperinsulinaemia and fat deposition (macrosomia), with shoulder dystocia, birth injury and neonatal hypoglycaemia. Risk is raised even without GDM.",
      },
      claims: ["OB-OBP-010"],
    },
    {
      id: "vascular",
      kind: "process",
      label: "Inflammation, endothelial dysfunction and a stronger clotting tendency",
      from: [{ id: "adiposity", verb: "promotes", type: "causes" }],
      why: {
        beginner: "Signals from fat tissue irritate the lining of blood vessels and make the blood stickier, on top of the stickiness of pregnancy.",
        student: "Adipose-derived cytokines and oxidative stress impair endothelial function; clotting factors and plasminogen activator inhibitor rise; venous return from the legs is slower and mobility may be reduced.",
      },
      claims: ["OB-OBP-010"],
    },
    {
      id: "bp",
      kind: "sign",
      label: "Raised blood pressure and proteinuria: pre-eclampsia",
      from: [{ id: "vascular", verb: "increases the risk of", type: "risk" }],
      why: {
        beginner: "Unhealthy vessel lining makes high blood pressure in pregnancy more likely. A cuff that is too small gives a falsely high reading, so the right size matters.",
        student: "Gestational hypertension and pre-eclampsia risk rise with BMI. Use an appropriately sized cuff. A BMI of 35 kg/m2 or more counts as a moderate risk factor when deciding on aspirin.",
      },
      claims: ["OB-OBP-010"],
    },
    {
      id: "vte",
      kind: "complication",
      label: "Deep vein thrombosis and pulmonary embolism",
      from: [{ id: "vascular", verb: "increases the risk of", type: "risk" }],
      why: {
        beginner: "Clots in the leg veins can travel to the lungs. The risk is highest after birth, especially after a caesarean.",
        student: "Obesity is one of the commonest risk factors in women who die from pulmonary embolism in pregnancy and the puerperium. Risk assessment decides on antenatal and postnatal LMWH, dosed by weight.",
      },
      claims: ["OB-OBP-010", "OB-OBP-020"],
    },
    {
      id: "labour",
      kind: "complication",
      label: "Slow labour, caesarean, anaesthetic difficulty, haemorrhage, infection",
      from: [
        { id: "adiposity", verb: "impairs uterine contraction and access, causing", type: "risk" },
        { id: "macrosomia", verb: "adds to", type: "worsens" },
      ],
      why: {
        beginner: "The womb may contract less effectively, so labour is more often started artificially, is slower and ends in a caesarean. Anaesthetics, operations and wound healing are all harder.",
        student: "More prolonged pregnancy, induction and failed induction, dysfunctional labour and emergency caesarean; difficult venous access, regional block, intubation and fetal monitoring; uterine atony with postpartum haemorrhage; wound infection and dehiscence.",
      },
      claims: ["OB-OBP-010"],
    },
    {
      id: "fetal",
      kind: "complication",
      label: "Miscarriage, neural tube defects, stillbirth, childhood obesity",
      from: [
        { id: "adiposity", verb: "is associated with", type: "risk" },
        { id: "insulin", verb: "contributes to", type: "worsens" },
      ],
      uncertain: true,
      why: {
        beginner: "Early loss, problems with the baby's spine or heart and, rarely, stillbirth are somewhat more likely, and the child is more likely to become overweight. Why is only partly understood.",
        student: "Associations with miscarriage, neural tube and cardiac defects, stillbirth and neonatal death, and long-term offspring obesity and metabolic disease. Proposed mechanisms include hyperglycaemia, lower folate status and placental dysfunction; anomalies are also harder to detect on scan.",
      },
      claims: ["OB-OBP-010"],
    },
  ],
  mindMap: [
    { label: "Maternal risks", items: ["Miscarriage", "Gestational diabetes", "Pre-eclampsia", "Venous thromboembolism", "Induction and slow labour", "Caesarean section", "Postpartum haemorrhage", "Wound infection", "Anaesthetic complications", "Depression", "Lower breastfeeding rates"] },
    { label: "Fetal and neonatal risks", items: ["Neural tube and cardiac defects", "Macrosomia", "Shoulder dystocia", "Stillbirth", "Neonatal hypoglycaemia", "Childhood obesity"] },
    { label: "Before pregnancy", items: ["Weight loss support", "Folic acid 5 mg", "Vitamin D", "Screen for diabetes and hypertension", "Plan timing after bariatric surgery"] },
    { label: "Antenatal care", items: ["BMI at booking", "OGTT at 24 to 28 weeks", "Aspirin if further risk factors", "VTE risk assessment", "Correct cuff size", "Growth scans", "Anaesthetic review", "Healthy eating and activity"] },
    { label: "Birth and after", items: ["Obstetric-led unit", "Early venous access", "Active third stage", "Postnatal LMWH if indicated", "Breastfeeding support", "Weight management", "Diabetes follow-up after GDM"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: identified by measuring BMI at booking", node: "adiposity", presents: ["weight-gain"] },
      { text: "Snoring and daytime sleepiness (obstructive sleep apnoea)", node: "adiposity", presents: ["snoring"] },
      { text: "Unilateral leg swelling or pain, or sudden breathlessness or pleuritic chest pain", node: "vte", presents: ["swollen-limb-s", "breathlessness"] },
      { text: "Slow progress in labour", node: "labour", presents: ["complicated-labour"] },
    ],
    signs: [
      { text: "BMI of 30 kg/m2 or more from measured height and weight", node: "adiposity" },
      { text: "Raised blood pressure measured with an appropriately sized cuff", node: "bp", presents: ["high-blood-pressure"] },
      { text: "Fundal height and fetal lie difficult to assess by palpation", node: "macrosomia", presents: ["small-for-gestational-age-large-for-gestational-age"] },
      { text: "Heavy bleeding after birth from an atonic uterus", node: "labour", presents: ["bleeding-postpartum"] },
    ],
    labs: [
      { text: "Raised fasting or 2-hour glucose on OGTT; glycosuria", node: "gdm", presents: ["abnormal-urinalysis"] },
      { text: "Proteinuria with hypertension", node: "bp" },
      { text: "Estimated fetal weight above the 90th centile on ultrasound", node: "macrosomia" },
      { text: "Anomaly scan with limited views", node: "fetal" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Measured height and weight to calculate BMI at booking",
        shows: {
          beginner: "The starting point for deciding which extra checks and treatments to offer. It is measured, not asked.",
          student: "BMI class, which sets the level of care. Self-reported values under-estimate. Re-weighing in the third trimester helps plan equipment, moving and handling and drug doses.",
        },
        node: "adiposity",
        claims: ["OB-OBP-020"],
      },
      { test: "Blood pressure with the correct cuff size and urine dipstick at each visit", shows: "Hypertension, proteinuria and glycosuria.", node: "bp", claims: ["OB-OBP-020"] },
      { test: "VTE risk assessment at booking, at any admission and after birth", shows: "Whether LMWH is indicated and for how long; obesity counts as a risk factor and combines with others such as age, parity, immobility and caesarean birth.", node: "vte", claims: ["OB-OBP-003", "OB-OBP-020"] },
    ],
    confirmatory: [
      { test: "75 g oral glucose tolerance test at 24 to 28 weeks (earlier as well if she has had GDM before)", shows: "Gestational diabetes.", node: "gdm", claims: ["OB-OBP-001", "OB-OBP-020"] },
      { test: "Fetal anomaly scan, with a repeat if views are inadequate", shows: "Structural anomalies; she should be told that detection is less reliable at higher BMI.", node: "fetal", claims: ["OB-OBP-020"] },
    ],
    definitive: [
      { test: "Serial growth scans in the third trimester at higher BMI", shows: "Fetal size and presentation, because fundal height measurement and palpation are unreliable.", node: "macrosomia", claims: ["OB-OBP-020"] },
      { test: "Antenatal anaesthetic assessment at BMI of 40 kg/m2 or more", shows: "Anticipated difficulty with venous access, regional and general anaesthesia, and a documented plan for labour.", node: "labour", claims: ["OB-OBP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "At booking: a respectful, non-judgemental explanation of risks and of what will be offered; referral to consultant-led care; correct-sized equipment", claims: ["OB-OBP-020"] },
      { action: "Suspected deep vein thrombosis or pulmonary embolism: start treatment-dose LMWH and investigate the same day", claims: ["OB-OBP-020"] },
    ],
    firstLine: [
      { action: "Folic acid 5 mg daily from at least a month before conception until 12 weeks, and vitamin D supplementation throughout", claims: ["OB-OBP-020"] },
      { action: "Advice on healthy eating and at least moderate physical activity; there is no need to 'eat for two', and weight-loss diets are not recommended during pregnancy", claims: ["OB-OBP-020"] },
      { action: "Low-dose aspirin from 12 weeks if there is another moderate or any high risk factor for pre-eclampsia alongside a BMI of 35 kg/m2 or more", claims: ["OB-OBP-002", "OB-OBP-020"] },
      { action: "Thromboprophylaxis with LMWH according to the risk assessment, with the dose based on weight; encourage mobility and hydration", claims: ["OB-OBP-003", "OB-OBP-020"] },
    ],
    definitive: [
      { action: "Treat complications as they arise: GDM with diet, glucose monitoring, metformin or insulin; hypertension with pregnancy-safe antihypertensives", claims: ["OB-OBP-001", "OB-OBP-020"] },
      { action: "Plan birth in an obstetric-led unit at higher BMI: early venous access, senior obstetric and anaesthetic staff aware, continuous monitoring by the most reliable method, readiness for shoulder dystocia, and active management of the third stage", claims: ["OB-OBP-020"] },
      { action: "Caesarean section: prophylactic antibiotics, careful wound closure and postnatal LMWH", claims: ["OB-OBP-020"] },
    ],
    escalation: [
      { action: "BMI of 40 kg/m2 or more or significant comorbidity: multidisciplinary plan covering anaesthesia, moving and handling, tissue viability and suitable theatre equipment", claims: ["OB-OBP-020"] },
      { action: "After birth: early mobilisation, breastfeeding support, contraception, screening for diabetes after GDM, and referral for weight management before another pregnancy; after bariatric surgery, dietetic follow-up and micronutrient monitoring", claims: ["OB-OBP-020"] },
    ],
  },
  reasoning: [
    { answer: "Pregnancy normally brings insulin resistance, a clotting tendency and some fat gain, all of which serve the fetus and protect against bleeding." },
    { answer: "Excess adipose tissue adds its own insulin resistance, inflammation and prothrombotic effect, so the normal adaptations overshoot." },
    { answer: "Gestational diabetes and a large baby; pre-eclampsia and thromboembolism; mechanical and contractile problems in labour; more anomalies and stillbirth." },
    { answer: "With no symptoms: it is found by measuring BMI at booking, and its complications are found by planned screening." },
    { answer: "For a large-for-dates uterus: wrong dates, polyhydramnios, multiple pregnancy or diabetes. For raised blood pressure: a cuff that is too small." },
    { answer: "Leg swelling, breathlessness or chest pain (VTE), symptoms of pre-eclampsia, reduced fetal movements, and heavy bleeding after birth." },
    { answer: "Reduce risk before conception, supplement, screen for diabetes and hypertension, prevent clots, monitor growth, and plan birth and anaesthesia in advance." },
    { answer: "BMI class (35 and 40 kg/m2 trigger further steps), added risk factors for pre-eclampsia or VTE, a diagnosis of GDM, previous caesarean, and previous bariatric surgery." },
  ],
  twist: {
    change: "She has an elective repeat caesarean section at 39 weeks. On day 5 at home she becomes suddenly breathless with pleuritic chest pain and a heart rate of 118 beats per minute.",
    consequence: "Pulmonary embolism until proven otherwise: class III obesity, caesarean birth and the puerperium combine to give a high risk, which is why postnatal LMWH is prescribed and why adherence to it should be asked about. Start treatment-dose LMWH and arrange urgent imaging.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why obesity increases the chance of a macrosomic baby even when the mother does not meet the criteria for gestational diabetes.",
      prompt: "Which fuels cross the placenta, and which hormone does not?",
      keyPoints: ["Maternal insulin resistance raises glucose and lipids", "Glucose and fatty acids cross the placenta", "Maternal insulin does not cross", "Fetal hyperinsulinaemia drives growth and fat deposition"],
      model: "Insulin resistance from adipose tissue, added to that of pregnancy, raises maternal glucose and circulating lipids, often below the diagnostic thresholds for diabetes. These fuels cross the placenta; maternal insulin does not. The fetus responds with more insulin, which acts as a growth hormone and lays down fat, particularly around the trunk and shoulders.",
      rule: "More maternal fuel, more fetal insulin, bigger baby.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with a BMI of 38 kg/m2 in her first pregnancy has a blood pressure of 150/96 mmHg recorded at 16 weeks with a standard cuff. Repeated with a large cuff after rest, it is 126/80 mmHg.",
      prompt: "What explains the first reading and why does it matter?",
      keyPoints: ["Cuff too small for arm circumference", "Falsely high reading", "Risk of over-diagnosis and unnecessary treatment", "She remains at increased risk of pre-eclampsia and qualifies for aspirin"],
      model: "A cuff that is too small over-estimates blood pressure. The correct reading is normal, so she does not have hypertension. She does have two moderate risk factors for pre-eclampsia (first pregnancy and BMI of 35 kg/m2 or more), so aspirin is indicated.",
      answerLabel: "Measurement error from cuff size",
      rule: "Right cuff before any diagnosis.",
    },
    q3: {
      kind: "management",
      stem: "A woman with a BMI of 34 kg/m2 and no other medical problems is planning her first pregnancy and asks which supplements she should take.",
      lead: "Which advice is most appropriate?",
      options: [
        { text: "Folic acid 5 mg daily and vitamin D", why: "Correct. A higher dose of folic acid is used at a BMI of 30 kg/m2 or more because the risk of neural tube defects is raised." },
        { text: "Folic acid 400 micrograms daily only", why: "The standard dose, used when there are no risk factors for neural tube defects.", errorType: "threshold" },
        { text: "No supplements until pregnancy is confirmed", why: "The neural tube closes before many women know they are pregnant.", errorType: "sequencing" },
        { text: "Vitamin A supplements", why: "Vitamin A in high doses is teratogenic and avoided.", errorType: "knowledge" },
        { text: "Iron tablets for all", why: "Iron is given for deficiency, not routinely on the basis of BMI.", errorType: "application" },
      ],
      correct: 0,
      explanation: "High-dose folic acid before conception to 12 weeks, plus vitamin D.",
      rule: "BMI 30 or more: folic acid 5 mg.",
    },
    q4: {
      kind: "investigation",
      stem: "A woman with a BMI of 36 kg/m2 is 16 weeks pregnant. She has no history of diabetes and her booking bloods were normal.",
      lead: "Which test should be arranged to screen for gestational diabetes?",
      options: [
        { text: "75 g oral glucose tolerance test at 24 to 28 weeks", why: "Correct. A BMI above 30 kg/m2 is a risk factor that prompts an OGTT." },
        { text: "Urine dipstick for glucose at each visit only", why: "Glycosuria is neither sensitive nor specific.", errorType: "knowledge" },
        { text: "HbA1c at 36 weeks", why: "Too late, and HbA1c is not the diagnostic test for GDM.", errorType: "sequencing" },
        { text: "Random glucose at the next appointment", why: "Not the recommended screening test.", errorType: "application" },
        { text: "No testing unless the baby measures large", why: "Screening is based on maternal risk factors, not on waiting for complications.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Risk-factor-based screening with an OGTT in the late second trimester.",
      rule: "BMI over 30: OGTT at 24 to 28 weeks.",
    },
    q5: {
      kind: "discrimination",
      stem: "A woman with a BMI of 41 kg/m2 has an emergency caesarean section. Which complication is her obesity most likely to make fatal in the weeks after birth if it is not prevented?",
      lead: "Choose one.",
      options: [
        { text: "Pulmonary embolism", why: "Correct. Obesity, surgery and the puerperium together carry a high VTE risk; LMWH is given." },
        { text: "Neural tube defect", why: "A fetal risk determined in early pregnancy.", errorType: "reading" },
        { text: "Shoulder dystocia", why: "A complication of vaginal birth.", errorType: "application" },
        { text: "Gestational diabetes", why: "Resolves after birth in most women and is not an acute postnatal threat.", errorType: "sequencing" },
        { text: "Hyperemesis gravidarum", why: "A first-trimester condition not linked to obesity.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Postnatal thromboprophylaxis, weight-dosed, with early mobilisation.",
      rule: "Obesity plus caesarean: prevent clots.",
      safetyCritical: true,
    },
  },
  levels: {
    "BMI of 30 kg/m2 or more at the start of pregnancy": { beginner: "A high body weight at the start of pregnancy" },
    "Pre-existing insulin resistance adds to that of pregnancy": { beginner: "Insulin works less well" },
    "Raised glucose on the oral glucose tolerance test": { beginner: "The sugar test is high" },
    "Large baby and shoulder dystocia": { beginner: "A big baby that may get stuck" },
    "Inflammation, endothelial dysfunction and a stronger clotting tendency": { beginner: "Irritated blood vessels and stickier blood" },
    "Raised blood pressure and proteinuria: pre-eclampsia": { beginner: "High blood pressure in pregnancy" },
    "Deep vein thrombosis and pulmonary embolism": { beginner: "Clots in the leg or lung" },
    "Slow labour, caesarean, anaesthetic difficulty, haemorrhage, infection": { beginner: "A harder birth and recovery" },
    "Miscarriage, neural tube defects, stillbirth, childhood obesity": { beginner: "Higher risks for the baby" },
  },
  enquiry: {
    opening: "If excess weight causes these complications, helping women eat well and move more during pregnancy ought to prevent them. The results have been more modest than hoped.",
    questions: [
      {
        question: "Do diet and activity programmes during pregnancy prevent the complications of obesity?",
        status: "debated",
        answer: {
          beginner: "Programmes help women gain a little less weight in pregnancy, and they are safe. They have not clearly prevented pregnancy diabetes or large babies. Weight before pregnancy seems to matter more than what changes during it.",
          student: "Trials of antenatal diet and physical activity interventions in women with obesity show small reductions in gestational weight gain, with little or inconsistent effect on gestational diabetes, pre-eclampsia or macrosomia. This suggests that the metabolic state at conception drives much of the risk.",
          advanced: "Possible explanations are that interventions begin after placentation and early metabolic programming, that achieved behaviour change is small, and that BMI is a crude marker of metabolic risk. Attention has shifted to pre-conception and inter-pregnancy weight, where observational data show risk tracking with weight change between pregnancies, though trials before conception are difficult to run.",
        },
        discriminate: "If timing is the problem, the same intervention started before conception should reduce gestational diabetes where an antenatal one does not.",
        limits: "Adherence varies, outcomes such as stillbirth are too rare for trials to assess, and observational data on weight change between pregnancies are open to confounding.",
        claims: ["OB-OBP-010"],
      },
    ],
  },
  sources: [S.ng89, S.ng133, S.ng3, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-OBP-010", text: "Metabolic and haemostatic adaptation to normal pregnancy; effects of excess adipose tissue on insulin resistance, inflammation, endothelial function and coagulation; BMI classes; maternal risks (miscarriage, gestational diabetes, pre-eclampsia, venous thromboembolism, dysfunctional labour, caesarean, haemorrhage, infection, anaesthetic difficulty); fetal risks (neural tube and cardiac defects, macrosomia, shoulder dystocia, stillbirth, offspring obesity); limits of ultrasound and palpation; effects of bariatric surgery; evidence on antenatal lifestyle interventions. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-OBP-001", text: "NICE NG3: preconception HbA1c target below 48 mmol/mol, avoid pregnancy above 86 mmol/mol; folic acid 5 mg daily until 12 weeks; stop statins, ACE inhibitors and ARBs; metformin may continue, other oral agents stopped; retinal and renal assessment. GDM: 75 g 2-hour OGTT at 24 to 28 weeks for risk factors (early self-monitoring or early OGTT after previous GDM); diagnose if fasting 5.6 mmol/L or more or 2-hour 7.8 mmol/L or more; joint diabetes antenatal clinic within 1 week; dietitian. Fasting below 7 mmol/L: diet and exercise, metformin if targets unmet in 1 to 2 weeks, then insulin; 7.0 or more: insulin immediately (consider at 6.0 to 6.9 with macrosomia or hydramnios). Targets below 5.3 fasting, 7.8 at 1 hour or 6.4 at 2 hours. HbA1c at booking in pre-existing diabetes; retinal assessment after booking and at 28 weeks; anomaly scan with fetal heart at 20 weeks; growth and liquor scans every 4 weeks from 28 to 36 weeks. Type 1: ketone strips, urgent admission to level 2 care for suspected DKA. Birth 37+0 to 38+6 in type 1 or 2, by 40+6 in GDM; dextrose and insulin in labour if glucose outside 4 to 7 mmol/L. Baby glucose 2 to 4 hours after birth. Reduce insulin immediately after birth; after GDM fasting glucose at 6 to 13 weeks (or HbA1c after 13 weeks), then annual HbA1c.", source: "nice-ng3", locator: "Recommendations 1.1.11, 1.1.18, 1.1.20, 1.1.21, 1.1.24, 1.1.25, 1.1.30, 1.1.32, 1.2.5 to 1.2.9, 1.2.16, 1.2.18 to 1.2.23, 1.3.5, 1.3.7, 1.3.21, 1.3.24, 1.3.25, 1.3.33, 1.3.34, 1.4.2, 1.4.4, 1.4.12, 1.5.3, 1.6.1, 1.6.11, 1.6.14", review: "unreviewed" },
    { id: "OB-OBP-002", text: "Aspirin 75 to 150 mg from 12 weeks for 1 high-risk or more than 1 moderate-risk factor; dipstick 1+ quantified by PCR (30 mg/mmol) or ACR (8 mg/mmol); PlGF-based testing 20 to 36+6 weeks; stop ACE inhibitors and ARBs within 2 working days, avoid thiazides; treat at 140/90, target 135/85; labetalol, then nifedipine, then methyldopa; admission and bloods as in tables 1 and 2; severe hypertension 160/110 treated with labetalol, oral nifedipine or IV hydralazine; magnesium sulfate Collaborative Eclampsia Trial regimen; no diazepam or phenytoin as alternatives; fluids limited to 80 mL/hour; no steroids for HELLP; timing of birth (table 3); corticosteroids and magnesium for planned preterm birth; postnatal enalapril, nifedipine or amlodipine, stop methyldopa within 2 days.", source: "nice-ng133", locator: "Recommendations 1.1.2, 1.1.3, 1.2.3 to 1.2.7, 1.3.3 to 1.3.12, 1.4.3 to 1.4.7 (table 1), 1.5.2 to 1.5.12 (tables 2 and 3), 1.8.1 to 1.8.14, 1.9.4 to 1.9.8", review: "unreviewed" },
    { id: "OB-OBP-003", text: "Assess VTE and bleeding risk in all women admitted to hospital or a midwife-led unit who are pregnant or gave birth, miscarried or had a termination in the past 6 weeks, using a published tool (most commonly the RCOG tool). Consider LMWH when VTE risk outweighs bleeding risk; do not offer prophylaxis to women admitted in active labour and stop pharmacological prophylaxis in labour. In pregnancy start LMWH within 14 hours of the risk assessment; after birth, miscarriage or termination start 4 to 8 hours after the event and continue for at least 7 days. Consider adding intermittent pneumatic compression (stockings if contraindicated) when mobility is significantly reduced for 3 or more days after surgery, including caesarean section.", source: "nice-ng89", locator: "Recommendations 1.1.9 and 1.16.1 to 1.16.6 (hospital admissions only)", review: "unreviewed" },
    { id: "OB-OBP-020", text: "BMI measured at booking; folic acid 5 mg daily from before conception to 12 weeks and vitamin D for BMI of 30 kg/m2 or more; healthy eating and activity without weight-loss dieting; oral glucose tolerance test at 24 to 28 weeks; aspirin when BMI of 35 kg/m2 or more is accompanied by another risk factor; venous thromboembolism risk assessment and weight-based LMWH; correct cuff size; repeat or serial scans; anaesthetic review at BMI of 40 kg/m2 or more; obstetric-led birth with early venous access and active third stage; caesarean antibiotics and postnatal LMWH; postnatal weight management and follow-up. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
