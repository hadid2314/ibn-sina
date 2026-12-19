import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Diabetes in pregnancy: gestational and pre-existing. Teaching draft, not clinically reviewed. Written from
 * general UK teaching; thresholds and management not yet checked against NICE guidance.
 */
export const diabetesInPregnancyGestationalAndPreExisting: TopicPage = {
  slug: "diabetes-in-pregnancy-gestational-and-pre-existing",
  vignette: {
    text:
      "A 33-year-old woman with a body mass index of 34 kg/m² is 27 weeks into her second pregnancy. Her first baby weighed 4.6 kg. She feels well. The midwife measures her bump as larger than expected for dates, and a 75 g oral glucose tolerance test gives a fasting plasma glucose of 5.9 mmol/L and a 2-hour value of 9.1 mmol/L.",
    question: "Why has her glucose risen now, and why does it make the baby large?",
    reveal:
      "Gestational diabetes. Hormones from the placenta make every pregnant woman resistant to insulin in the second half of pregnancy; her pancreas cannot make enough extra insulin to compensate. Glucose crosses the placenta freely but her insulin does not, so the baby makes extra insulin of its own, which acts as a growth hormone. With a fasting glucose below 7 mmol/L she starts with diet, exercise and home glucose monitoring, adding metformin and then insulin if targets are not met.",
  },
  summary: {
    beginner:
      "Pregnancy makes the body respond less well to insulin, the hormone that keeps blood sugar down. Some women cannot make enough extra insulin and develop diabetes that appears in pregnancy and usually goes away afterwards (gestational diabetes). Other women already have diabetes before they conceive. In both, high sugar passes to the baby, who can grow too large and have low blood sugar after birth. Careful sugar control before and during pregnancy prevents most problems.",
    student:
      "Gestational diabetes mellitus (GDM) is glucose intolerance first recognised in pregnancy. Women with risk factors (body mass index above 30 kg/m², previous macrosomic baby of 4.5 kg or more, previous GDM, first-degree relative with diabetes, higher-risk ethnicity) have a 75 g oral glucose tolerance test (OGTT) at 24 to 28 weeks; diagnosis is fasting glucose 5.6 mmol/L or above, or 2-hour glucose 7.8 mmol/L or above. Treatment: diet and exercise if fasting glucose is below 7 mmol/L, then metformin, then insulin; insulin from the outset if fasting glucose is 7 mmol/L or above. Pre-existing diabetes needs pre-conception care: optimise glycated haemoglobin (HbA1c), high-dose folic acid (5 mg), stop teratogenic medicines, retinal and renal screening, then aspirin from 12 weeks, extra growth scans and planned birth. Risks: miscarriage and congenital malformation (pre-existing), macrosomia, shoulder dystocia, pre-eclampsia, stillbirth, neonatal hypoglycaemia.",
    advanced:
      "Malformations (cardiac, neural tube, caudal regression) arise from hyperglycaemia during organogenesis, before many women know they are pregnant, so they belong to pre-existing diabetes and track peri-conception HbA1c. Insulin requirements may fall in the first trimester (hypoglycaemia risk, with reduced awareness), rise progressively from mid-pregnancy and drop abruptly after delivery of the placenta. Ketoacidosis can occur at lower glucose levels in pregnancy and carries a high fetal loss. Falling insulin needs late in pregnancy can signal placental failure.",
  },
  normal: {
    beginner: "In the second half of pregnancy the placenta makes hormones that blunt the mother's insulin, so more sugar stays in her blood for the baby. Her pancreas normally makes extra insulin to keep her own sugar level normal.",
    student:
      "Human placental lactogen, placental growth hormone, progesterone and cortisol cause progressive maternal insulin resistance from the second trimester; beta-cell mass and insulin secretion rise to compensate. Fasting glucose is lower than outside pregnancy because the fetus draws glucose continuously. Glucose crosses the placenta by facilitated diffusion; insulin does not cross.",
    advanced: "Pregnancy is a state of accelerated starvation: overnight fasting produces ketones sooner, and the renal threshold for glucose falls, so glycosuria is a poor screening test.",
  },
  keyPoints: [
    "OGTT at 24 to 28 weeks for women with risk factors; diagnose GDM at fasting 5.6 or 2-hour 7.8 mmol/L or above.",
    "Fasting glucose 7 mmol/L or above at diagnosis: start insulin straight away.",
    "Glucose crosses the placenta, insulin does not: fetal hyperinsulinaemia drives macrosomia.",
    "Pre-existing diabetes: folic acid 5 mg before conception, aspirin from 12 weeks, retinal screening.",
    "After birth: feed the baby early, check its glucose, stop GDM treatment and test the mother at 6 to 13 weeks.",
  ],
  mechanism: [
    {
      id: "resist",
      kind: "trigger",
      label: "Placental hormones cause insulin resistance; or diabetes precedes pregnancy",
      why: {
        beginner: "Pregnancy hormones make insulin work less well. Some women already have diabetes.",
        student: "Risk of GDM rises with obesity, age, family history, previous GDM, polycystic ovary syndrome and South Asian, Black Caribbean or Middle Eastern family origin. Pre-existing disease is type 1 or type 2.",
      },
      claims: ["OB-DIP-010"],
    },
    {
      id: "hyper",
      kind: "process",
      label: "Insulin secretion cannot match demand: maternal hyperglycaemia",
      from: [{ id: "resist", verb: "with limited beta-cell reserve causes", type: "causes" }],
      why: {
        beginner: "The pancreas cannot keep up, so the mother's blood sugar rises, especially after meals.",
        student: "Relative insulin deficiency. Usually asymptomatic; thirst and polyuria are uncommon, which is why testing is by risk factor.",
      },
      claims: ["OB-DIP-010"],
    },
    {
      id: "ogtt",
      kind: "lab",
      label: "Abnormal 75 g OGTT (fasting 5.6 or 2-hour 7.8 mmol/L or above)",
      from: [{ id: "hyper", verb: "is detected by", type: "reveals" }],
      why: "The test stresses the insulin response with a standard glucose load. HbA1c is unreliable for diagnosis in later pregnancy because red cell turnover is increased.",
      claims: ["OB-DIP-020"],
    },
    {
      id: "fetalins",
      kind: "process",
      label: "Glucose crosses the placenta: fetal hyperinsulinaemia",
      from: [{ id: "hyper", verb: "delivers excess glucose, causing", type: "causes" }],
      predict: "Glucose reaches the fetus but maternal insulin does not. How does the fetal pancreas respond, and what does insulin do to growing tissue?",
      why: {
        beginner: "The baby gets the mother's extra sugar and makes extra insulin of its own to deal with it.",
        student: "The Pedersen hypothesis: fetal beta-cell hyperplasia and hyperinsulinaemia. Insulin is the main fetal anabolic hormone.",
      },
      claims: ["OB-DIP-010"],
    },
    {
      id: "macro",
      kind: "sign",
      label: "Large-for-dates uterus: macrosomia and polyhydramnios",
      from: [{ id: "fetalins", verb: "drives growth, seen as", type: "causes" }],
      why: {
        beginner: "Insulin makes the baby lay down fat, mostly round the tummy and shoulders. The baby also passes more urine, adding to the fluid.",
        student: "Fat and glycogen deposition in insulin-sensitive tissue gives a large abdomen and shoulders relative to the head. Fetal osmotic diuresis increases liquor.",
      },
      claims: ["OB-DIP-010"],
    },
    {
      id: "birth",
      kind: "complication",
      label: "Shoulder dystocia, birth injury, caesarean birth, stillbirth",
      from: [{ id: "macro", verb: "raises the risk of", type: "risk" }],
      why: "Broad shoulders obstruct after the head is delivered. Fetal hyperinsulinaemia raises oxygen demand, which contributes to late unexplained stillbirth.",
      claims: ["OB-DIP-010"],
    },
    {
      id: "neohypo",
      kind: "complication",
      label: "Neonatal hypoglycaemia, respiratory distress, polycythaemia and jaundice",
      from: [{ id: "fetalins", verb: "persists after the cord is clamped, causing", type: "risk" }],
      why: {
        beginner: "At birth the sugar supply stops suddenly but the baby's insulin stays high for a while, so its blood sugar drops.",
        student: "Maternal glucose supply ends; hyperinsulinaemia continues for hours. Insulin also delays surfactant maturation, and chronic relative hypoxia raises red cell mass, with jaundice as the cells break down.",
      },
      claims: ["OB-DIP-010"],
    },
    {
      id: "malform",
      kind: "complication",
      label: "Miscarriage and congenital malformations (pre-existing diabetes)",
      from: [{ id: "resist", verb: "when glucose is high at conception risks", type: "risk" }],
      why: {
        beginner: "The baby's organs form in the first weeks. High sugar at that time can disturb them, so control before pregnancy matters.",
        student: "Cardiac and neural tube defects and, rarely, caudal regression; risk rises with peri-conception HbA1c. Not a feature of GDM arising in mid-pregnancy.",
      },
      claims: ["OB-DIP-010"],
    },
    {
      id: "maternal",
      kind: "complication",
      label: "Pre-eclampsia, worsening retinopathy and nephropathy, later type 2 diabetes",
      from: [{ id: "hyper", verb: "in the mother raises the risk of", type: "risk" }],
      why: "Vascular disease increases pre-eclampsia risk. Rapid tightening of control can transiently worsen retinopathy. GDM marks limited beta-cell reserve and a high lifetime risk of type 2 diabetes.",
      claims: ["OB-DIP-010"],
    },
  ],
  mindMap: [
    { label: "GDM risk factors", items: ["BMI above 30 kg/m²", "Previous baby 4.5 kg or more", "Previous GDM", "First-degree relative with diabetes", "Higher-risk family origin"] },
    { label: "Fetal and neonatal", items: ["Malformation (pre-existing)", "Macrosomia", "Polyhydramnios", "Shoulder dystocia", "Stillbirth", "Hypoglycaemia", "Respiratory distress", "Polycythaemia and jaundice"] },
    { label: "Maternal", items: ["Pre-eclampsia", "Retinopathy progression", "Nephropathy", "Hypoglycaemia", "Ketoacidosis", "Infection", "Later type 2 diabetes"] },
    { label: "Pre-conception", items: ["Optimise HbA1c", "Folic acid 5 mg", "Stop ACE inhibitors and statins", "Retinal and renal assessment", "Effective contraception until ready"] },
    { label: "Treatment ladder for GDM", items: ["Diet and exercise", "Self-monitoring of glucose", "Metformin", "Insulin"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none; found on testing women with risk factors", node: "ogtt" },
      { text: "Thirst, polyuria or tiredness (uncommon)", node: "hyper", presents: ["polydipsia-thirst", "urinary-symptoms"] },
      { text: "Recurrent thrush or urinary infection", node: "hyper" },
    ],
    signs: [
      { text: "Symphysis-fundal height large for dates", node: "macro", presents: ["small-for-gestational-age-large-for-gestational-age"] },
      { text: "Ultrasound: abdominal circumference crossing centiles, increased liquor", node: "macro" },
      { text: "Raised blood pressure with proteinuria", node: "maternal" },
    ],
    labs: [
      { text: "OGTT: fasting 5.6 mmol/L or above, or 2-hour 7.8 mmol/L or above", node: "ogtt", claims: ["OB-DIP-001"] },
      { text: "Glycosuria on dipstick (common in normal pregnancy; persistent or heavy glycosuria prompts testing)", node: "hyper", presents: ["abnormal-urinalysis"] },
      { text: "Newborn: low capillary glucose in the first hours", node: "neohypo" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Risk factor assessment at booking; 75 g OGTT at 24 to 28 weeks if any is present",
        shows: {
          beginner: "A sugar drink test that shows whether the body can clear a set amount of sugar in two hours.",
          student: "GDM if fasting glucose is 5.6 mmol/L or above or 2-hour glucose 7.8 mmol/L or above. Women with previous GDM are tested early (early self-monitoring or an OGTT soon after booking) and again at 24 to 28 weeks if normal.",
        },
        node: "ogtt",
        claims: ["OB-DIP-001"],
      },
    ],
    confirmatory: [
      { test: "Self-monitoring of capillary glucose: fasting and 1 hour after meals", shows: "Whether treatment targets are met (below 5.3 mmol/L fasting and 7.8 mmol/L 1 hour after meals) and when to step up treatment.", node: "hyper", claims: ["OB-DIP-001"] },
      { test: "Pre-existing diabetes: HbA1c at booking, retinal screening at booking and again around 28 weeks, renal function and urine albumin", shows: "Level of risk and complications that pregnancy may worsen.", node: "maternal", claims: ["OB-DIP-001"] },
    ],
    definitive: [
      { test: "Fetal surveillance: detailed anomaly scan including the heart at around 20 weeks (pre-existing diabetes) and serial growth and liquor scans in the third trimester", shows: "Structural anomalies, accelerating abdominal growth and polyhydramnios; guides treatment and timing of birth.", node: "macro", claims: ["OB-DIP-001"] },
    ],
  },
  management: {
    immediate: [
      { action: "Refer to a joint diabetes and antenatal clinic promptly after diagnosis; teach self-monitoring; dietary advice (low glycaemic index) and regular exercise", claims: ["OB-DIP-001"] },
      { action: "Unwell woman with type 1 diabetes: test ketones urgently and treat ketoacidosis as an emergency with obstetric and medical teams", claims: ["OB-DIP-001"] },
    ],
    firstLine: [
      { action: "GDM with fasting glucose below 7 mmol/L: trial of diet and exercise for one to two weeks; add metformin if targets are not met; add insulin if still not met", claims: ["OB-DIP-001"] },
      { action: "GDM with fasting glucose 7 mmol/L or above (consider it at 6.0 to 6.9 mmol/L with macrosomia or polyhydramnios): insulin from the start, with or without metformin", claims: ["OB-DIP-001"] },
    ],
    definitive: [
      { action: "Pre-existing diabetes: pre-conception optimisation of HbA1c, folic acid 5 mg until 12 weeks, stop ACE inhibitors, angiotensin receptor blockers and statins, continue insulin and metformin, aspirin from 12 weeks to reduce pre-eclampsia risk", claims: ["OB-DIP-001", "OB-DIP-020"] },
      { action: "Planned birth: by induction or caesarean section between 37+0 and 38+6 weeks for uncomplicated type 1 or type 2 diabetes; by 40+6 weeks for GDM, offering induction or caesarean if not delivered; glucose control in labour, with intravenous dextrose and insulin if glucose is not kept between 4 and 7 mmol/L", claims: ["OB-DIP-001"] },
    ],
    escalation: [
      { action: "After birth: feed the baby within 30 minutes and then frequently, with blood glucose checks 2 to 4 hours after birth; reduce insulin immediately to pre-pregnancy doses (or stop all treatment in GDM); fasting glucose at 6 to 13 weeks after GDM and annual HbA1c thereafter", claims: ["OB-DIP-001", "OB-DIP-020"] },
    ],
  },
  reasoning: [
    { answer: "Placental hormones make the mother insulin resistant so glucose is diverted to the fetus; her beta cells raise insulin output to keep her glucose normal." },
    { answer: "Insulin secretion cannot meet the demand, or diabetes was already present, so maternal glucose rises." },
    { answer: "Glucose crosses the placenta and the fetus becomes hyperinsulinaemic: overgrowth, polyhydramnios, difficult birth, stillbirth and neonatal hypoglycaemia. High glucose at conception causes malformations." },
    { answer: "Usually silently, on an OGTT in a woman with risk factors, or as a large-for-dates uterus; pre-existing diabetes is known before pregnancy." },
    { answer: "Previously undiagnosed type 2 or type 1 diabetes, monogenic diabetes, steroid-induced hyperglycaemia; other causes of a large-for-dates uterus such as wrong dates, multiple pregnancy and polyhydramnios from fetal anomaly." },
    { answer: "Ketones or vomiting in type 1 diabetes, hypoglycaemia without warning, falling insulin requirements late in pregnancy, reduced fetal movements and features of pre-eclampsia." },
    { answer: "Keep maternal glucose near normal by the least intensive effective means, watch fetal growth, protect the mother's eyes, kidneys and blood pressure, plan the timing of birth and anticipate neonatal hypoglycaemia." },
    { answer: "The fasting glucose at diagnosis, evidence of macrosomia or polyhydramnios, whether diabetes preceded pregnancy, complications such as retinopathy, and how well targets are met." },
  ],
  twist: {
    change: "The same woman's fasting glucose on the OGTT is 7.4 mmol/L instead of 5.9 mmol/L.",
    consequence: "Diet alone is no longer the first step: she is offered insulin straight away, with or without metformin, alongside diet and exercise. A fasting value this high also raises the possibility of pre-existing type 2 diabetes, so postnatal testing matters.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the baby of a mother with poorly controlled diabetes is large at birth and then becomes hypoglycaemic.",
      prompt: "What crosses the placenta and what does not?",
      keyPoints: ["Glucose crosses the placenta", "Maternal insulin does not", "Fetal beta-cell hyperplasia and hyperinsulinaemia", "Insulin is anabolic: fat and glycogen deposition", "After cord clamping glucose supply stops but insulin stays high"],
      model: "Maternal hyperglycaemia delivers excess glucose to the fetus, but maternal insulin cannot cross, so the fetal pancreas produces more insulin. Insulin promotes fat and glycogen storage, producing macrosomia. At birth the glucose supply ends abruptly while fetal insulin remains high, so blood glucose falls in the first hours.",
      rule: "Sugar crosses, insulin does not.",
    },
    q2: {
      kind: "recognition",
      stem: "A woman with type 1 diabetes is 9 weeks pregnant. She has had several episodes of low glucose without warning this week, although her insulin doses are unchanged.",
      prompt: "Why is this happening, and what is the advice?",
      keyPoints: ["Insulin requirements can fall in the first trimester", "Nausea and reduced intake", "Reduced hypoglycaemia awareness in pregnancy", "Adjust doses, frequent monitoring, glucagon and partner education"],
      model: "Early pregnancy increases the risk of hypoglycaemia: requirements may fall, intake is reduced by nausea and tight targets and impaired awareness add to the risk. Doses are adjusted with frequent or continuous glucose monitoring, and she and her family are taught to treat hypoglycaemia.",
      answerLabel: "First-trimester hypoglycaemia",
      rule: "Early pregnancy: hypos; later pregnancy: rising doses.",
    },
    q3: {
      kind: "management",
      stem: "A woman at 26 weeks is diagnosed with gestational diabetes. Fasting glucose is 6.1 mmol/L and 2-hour glucose 8.6 mmol/L. A growth scan is normal.",
      lead: "Which is the most appropriate initial treatment?",
      options: [
        { text: "Diet and exercise advice with self-monitoring of glucose", why: "Correct. Fasting glucose is below 7 mmol/L with no complications." },
        { text: "Insulin immediately", why: "First step when fasting glucose is 7 mmol/L or above, or lower with macrosomia or polyhydramnios.", errorType: "threshold" },
        { text: "Gliclazide", why: "Sulfonylureas are not the standard next step.", errorType: "knowledge" },
        { text: "Metformin immediately without lifestyle advice", why: "Metformin is added if targets are not met after the trial of diet and exercise.", errorType: "sequencing" },
        { text: "Repeat the OGTT in four weeks before acting", why: "The diagnosis is made; delay exposes the fetus to hyperglycaemia.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Step up from lifestyle to metformin to insulin, unless the fasting glucose at diagnosis is 7 mmol/L or above.",
      rule: "Below 7: diet first. 7 or above: insulin.",
    },
    q4: {
      kind: "management",
      stem: "A 28-year-old woman with type 2 diabetes taking metformin, ramipril and atorvastatin plans to conceive. Her HbA1c is above target.",
      lead: "Which is the best advice?",
      options: [
        { text: "Continue contraception while control is optimised; start folic acid 5 mg; stop ramipril and atorvastatin; continue metformin", why: "Correct. Covers malformation risk, teratogenic medicines and glycaemia." },
        { text: "Stop metformin and all other medicines and conceive when ready", why: "Metformin can be continued; stopping it worsens control.", errorType: "knowledge" },
        { text: "Folic acid 400 micrograms and no other change", why: "Diabetes calls for the higher dose, and the medicines need review.", errorType: "threshold" },
        { text: "Switch ramipril to an angiotensin receptor blocker", why: "These are also avoided in pregnancy.", errorType: "mechanism" },
        { text: "Review medicines once pregnancy is confirmed", why: "Organogenesis is under way by then.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "The window for preventing malformations is before and just after conception.",
      rule: "Diabetes care for pregnancy starts before pregnancy.",
    },
    q5: {
      kind: "management",
      stem: "A woman with gestational diabetes treated with metformin and insulin gives birth at 39 weeks.",
      lead: "What should happen to her glucose-lowering treatment?",
      options: [
        { text: "Stop both immediately after birth and check a fasting glucose at 6 to 13 weeks", why: "Correct. Insulin resistance falls once the placenta is delivered." },
        { text: "Continue insulin at the same dose for six weeks", why: "Risks hypoglycaemia as resistance has resolved.", errorType: "mechanism" },
        { text: "Halve the insulin and review at one year", why: "Treatment is stopped, and follow-up is earlier.", errorType: "sequencing" },
        { text: "Continue metformin until breastfeeding ends", why: "No indication unless diabetes persists.", errorType: "application" },
        { text: "Arrange an OGTT on the postnatal ward", why: "Too early to be meaningful; the usual test is a later fasting glucose.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "GDM usually resolves at delivery, but the lifetime risk of type 2 diabetes is high, so follow-up testing and annual HbA1c are arranged.",
      rule: "Placenta out, insulin resistance gone.",
    },
  },
  levels: {
    "Placental hormones cause insulin resistance; or diabetes precedes pregnancy": { beginner: "Pregnancy hormones blunt insulin, or diabetes was already there" },
    "Insulin secretion cannot match demand: maternal hyperglycaemia": { beginner: "Mother's blood sugar rises" },
    "Abnormal 75 g OGTT (fasting 5.6 or 2-hour 7.8 mmol/L or above)": { beginner: "Sugar drink test is abnormal" },
    "Glucose crosses the placenta: fetal hyperinsulinaemia": { beginner: "Extra sugar reaches the baby, who makes extra insulin" },
    "Large-for-dates uterus: macrosomia and polyhydramnios": { beginner: "Big baby and extra fluid" },
    "Shoulder dystocia, birth injury, caesarean birth, stillbirth": { beginner: "A harder, riskier birth" },
    "Neonatal hypoglycaemia, respiratory distress, polycythaemia and jaundice": { beginner: "Baby's sugar drops after birth" },
    "Miscarriage and congenital malformations (pre-existing diabetes)": { beginner: "High sugar early on can affect how organs form" },
    "Pre-eclampsia, worsening retinopathy and nephropathy, later type 2 diabetes": { beginner: "Risks to the mother's blood pressure, eyes and future health" },
  },
  enquiry: {
    opening: "The glucose level that counts as gestational diabetes differs between countries, yet the babies are the same.",
    questions: [
      {
        question: "Is there a natural threshold of maternal glucose above which the baby is harmed?",
        status: "debated",
        answer: {
          beginner: "No clear line exists. The higher the mother's sugar, the more likely a large baby, in a smooth slope with no sudden step. So where to draw the line for diagnosis is a judgement, and different expert groups have drawn it in different places.",
          student: "Observational data show a continuous relation between maternal glucose and outcomes such as birth weight, with no inflection point. Diagnostic thresholds are therefore consensus choices that trade off detecting more at-risk pregnancies against labelling and treating many more women. UK thresholds differ from those used by some international bodies.",
          advanced: "Lower thresholds increase prevalence substantially; trials of treating mild hyperglycaemia show reductions in macrosomia and related outcomes, but the benefit of treating the mildest additional cases, and of diagnosing early in pregnancy, is less certain. Fetal growth also depends on maternal lipids and adiposity, so glucose alone under-describes the exposure.",
        },
        discriminate: "Randomised comparison of higher and lower diagnostic thresholds, measuring both perinatal outcomes and the harms of intervention, tests whether extra diagnoses bring benefit.",
        limits: "Outcomes such as birth weight are surrogates; rare outcomes such as stillbirth and long-term child health are hard to study.",
        claims: ["OB-DIP-010"],
      },
    ],
  },
  sources: [S.ng3, S.ukGuidance, S.textbook],
  claims: [
    { id: "OB-DIP-010", text: "Insulin resistance of pregnancy and its hormonal basis; placental transfer of glucose but not insulin; fetal hyperinsulinaemia causing macrosomia, polyhydramnios and neonatal hypoglycaemia; malformation risk with peri-conception hyperglycaemia; maternal complications; changing insulin requirements; continuous relation between glucose and outcome. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OB-DIP-001", text: "NICE NG3: preconception HbA1c target below 48 mmol/mol, avoid pregnancy above 86 mmol/mol; folic acid 5 mg daily until 12 weeks; stop statins, ACE inhibitors and ARBs; metformin may continue, other oral agents stopped; retinal and renal assessment. GDM: 75 g 2-hour OGTT at 24 to 28 weeks for risk factors (early self-monitoring or early OGTT after previous GDM); diagnose if fasting 5.6 mmol/L or more or 2-hour 7.8 mmol/L or more; joint diabetes antenatal clinic within 1 week; dietitian. Fasting below 7 mmol/L: diet and exercise, metformin if targets unmet in 1 to 2 weeks, then insulin; 7.0 or more: insulin immediately (consider at 6.0 to 6.9 with macrosomia or hydramnios). Targets below 5.3 fasting, 7.8 at 1 hour or 6.4 at 2 hours. HbA1c at booking in pre-existing diabetes; retinal assessment after booking and at 28 weeks; anomaly scan with fetal heart at 20 weeks; growth and liquor scans every 4 weeks from 28 to 36 weeks. Type 1: ketone strips, urgent admission to level 2 care for suspected DKA. Birth 37+0 to 38+6 in type 1 or 2, by 40+6 in GDM; dextrose and insulin in labour if glucose outside 4 to 7 mmol/L. Baby glucose 2 to 4 hours after birth. Reduce insulin immediately after birth; after GDM fasting glucose at 6 to 13 weeks (or HbA1c after 13 weeks), then annual HbA1c.", source: "nice-ng3", locator: "Recommendations 1.1.11, 1.1.18, 1.1.20, 1.1.21, 1.1.24, 1.1.25, 1.1.30, 1.1.32, 1.2.5 to 1.2.9, 1.2.16, 1.2.18 to 1.2.23, 1.3.5, 1.3.7, 1.3.21, 1.3.24, 1.3.25, 1.3.33, 1.3.34, 1.4.2, 1.4.4, 1.4.12, 1.5.3, 1.6.1, 1.6.11, 1.6.14", review: "unreviewed" },
    { id: "OB-DIP-020", text: "Aspirin from 12 weeks for pre-eclampsia risk (see NG133); feeding the baby within 30 minutes; low glycaemic index dietary detail. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
