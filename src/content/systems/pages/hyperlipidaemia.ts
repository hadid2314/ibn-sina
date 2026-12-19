import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Hyperlipidaemia: raised cholesterol, raised triglycerides and familial hypercholesterolaemia.
 * Teaching draft, not clinically reviewed. Written from general UK teaching; thresholds and medicine
 * choices have not been checked against guidance.
 */
export const hyperlipidaemia: TopicPage = {
  slug: "hyperlipidaemia",
  vignette: {
    text:
      "A 38-year-old woman attends a health check because her father died of a heart attack at 44. She feels well, does not smoke and is slim. There are firm, painless lumps on the backs of both Achilles tendons and a pale ring around each cornea. Her non-fasting total cholesterol is 9.4 mmol/L with normal triglycerides. Thyroid, kidney and liver tests are normal.",
    question: "Why is her cholesterol so high despite a healthy lifestyle, and why does it matter at 38?",
    reveal:
      "Familial hypercholesterolaemia. One faulty copy of the gene for the low-density lipoprotein (LDL) receptor halves the liver's ability to clear LDL from blood, so cholesterol has been high since birth and is deposited in tendons and arteries. Risk calculators underestimate her risk. She needs referral to a lipid clinic, a high-intensity statin, and testing of her relatives.",
  },
  summary: {
    beginner:
      "Fats travel in the blood in small parcels. Too many of the cholesterol-rich parcels slowly fur up arteries and lead to heart attacks and strokes; very high levels of another fat, triglyceride, can inflame the pancreas. Most people feel nothing. Causes include diet, weight, other illnesses and inherited conditions. Lifestyle change and statin tablets lower the risk.",
    student:
      "Hyperlipidaemia is raised low-density lipoprotein (LDL) cholesterol, triglycerides or both. Most is polygenic and lifestyle-related; always exclude secondary causes (hypothyroidism, diabetes, nephrotic syndrome, cholestasis, alcohol, obesity, medicines). Suspect familial hypercholesterolaemia (FH; autosomal dominant) with a total cholesterol above 7.5 mmol/L and a personal or family history of premature coronary disease, or tendon xanthomata. For primary prevention, estimate 10-year cardiovascular risk with QRISK3 and offer atorvastatin with lifestyle advice when risk is 10% or more; use high-intensity atorvastatin after any cardiovascular event. Add ezetimibe, then injectable agents, if targets are not met. Severe hypertriglyceridaemia risks acute pancreatitis.",
    advanced:
      "Risk tracks cumulative exposure of the arterial wall to apolipoprotein B-containing particles, which is why lifelong modest elevation in FH is more dangerous than the same level acquired late, and why non-HDL cholesterol is a better measure than LDL alone when triglycerides are raised. Lipoprotein(a) is an inherited, largely untreatable risk factor that standard profiles miss. Risk equations are not valid in FH, in established cardiovascular disease or in several high-risk groups.",
  },
  normal: {
    beginner: "The gut and liver pack fat into parcels called lipoproteins. LDL carries cholesterol out to tissues, and the liver takes spare LDL back using docking points called LDL receptors.",
    student:
      "Chylomicrons carry dietary triglyceride and VLDL carries hepatic triglyceride; lipoprotein lipase strips triglyceride from both. VLDL remnants become LDL, cleared mainly by hepatic LDL receptors. HDL returns cholesterol to the liver.",
    advanced: "Hepatocyte cholesterol content sets LDL receptor expression; PCSK9 targets the receptor for degradation. Statins, ezetimibe and PCSK9 inhibition all lower LDL by raising receptor numbers.",
  },
  keyPoints: [
    "Usually silent: found on screening or after a cardiovascular event.",
    "Exclude secondary causes: thyroid, diabetes, kidney, liver, alcohol, medicines.",
    "QRISK3 10% or more over 10 years: offer a statin for primary prevention.",
    "Cholesterol above 7.5 mmol/L with premature family heart disease: think familial hypercholesterolaemia.",
    "Very high triglycerides can cause acute pancreatitis.",
  ],
  mechanism: [
    {
      id: "causes",
      kind: "trigger",
      label: "Genes, diet and weight, secondary causes",
      why: {
        beginner: "Inherited tendency, saturated fat, excess weight and alcohol, and illnesses such as an underactive thyroid or diabetes.",
        student: "Polygenic background plus lifestyle in most; monogenic FH in a minority; secondary causes include hypothyroidism, diabetes, nephrotic syndrome, cholestasis, alcohol and medicines such as corticosteroids, thiazides, retinoids and some antipsychotics.",
      },
      claims: ["EN-LIP-010"],
    },
    {
      id: "clearance",
      kind: "process",
      label: "LDL made faster than the liver clears it",
      from: [{ id: "causes", verb: "reduce LDL receptor activity or raise production, so", type: "causes" }],
      why: {
        beginner: "The liver has too few docking points, or too many parcels to deal with, so LDL stays in the blood.",
        student: "In FH a variant in the LDL receptor, apolipoprotein B or PCSK9 gene impairs receptor-mediated uptake. Saturated fat and hypothyroidism down-regulate the receptor.",
      },
      claims: ["EN-LIP-010"],
    },
    {
      id: "ldl",
      kind: "lab",
      label: "Raised LDL and non-HDL cholesterol",
      from: [{ id: "clearance", verb: "is measured as", type: "reveals" }],
      why: {
        beginner: "A blood test shows the cholesterol is high. It need not be a fasting sample.",
        student: "A non-fasting profile gives total, HDL and non-HDL cholesterol and triglycerides. Non-HDL cholesterol (total minus HDL) counts all atherogenic particles.",
      },
      claims: ["EN-LIP-010"],
    },
    {
      id: "intima",
      kind: "process",
      label: "LDL retained in the artery wall",
      from: [{ id: "ldl", verb: "over years drives", type: "causes" }],
      predict: "Two people have the same LDL today, one since birth and one for five years. Whose arteries have had more exposure?",
      why: {
        beginner: "LDL parcels seep into the lining of arteries and get stuck. The longer and higher the level, the more collects.",
        student: "Apolipoprotein B particles cross the endothelium, are retained and oxidised, and are taken up by macrophages to form foam cells and plaque.",
      },
      claims: ["EN-LIP-010"],
    },
    {
      id: "cvd",
      kind: "complication",
      label: "Coronary disease, stroke, peripheral arterial disease",
      from: [{ id: "intima", verb: "builds plaque that causes", type: "risk" }],
      why: {
        beginner: "Plaques narrow arteries or burst and block them.",
        student: "Risk rises continuously with LDL and multiplies with smoking, hypertension and diabetes. In untreated FH events occur decades early.",
      },
      claims: ["EN-LIP-010"],
    },
    {
      id: "deposits",
      kind: "sign",
      label: "Tendon xanthomata, xanthelasma, corneal arcus",
      from: [{ id: "ldl", verb: "when severe deposits cholesterol as", type: "causes" }],
      why: {
        beginner: "Cholesterol can settle in tendons, eyelids and the edge of the cornea, where it can be seen or felt.",
        student: "Tendon xanthomata (Achilles, knuckles) are highly suggestive of FH. Xanthelasma and arcus are less specific, but arcus before 45 is a pointer.",
      },
      claims: ["EN-LIP-010"],
    },
    {
      id: "tg",
      kind: "process",
      label: "Raised triglyceride-rich particles",
      from: [{ id: "causes", verb: "can also overload triglyceride handling, giving", type: "causes" }],
      why: {
        beginner: "Alcohol, sugar, excess weight and poorly controlled diabetes fill the blood with triglyceride.",
        student: "Hepatic VLDL overproduction and reduced lipoprotein lipase activity (insulin resistance, alcohol, rare inherited defects) raise VLDL and chylomicrons.",
      },
      claims: ["EN-LIP-010"],
    },
    {
      id: "eruptive",
      kind: "sign",
      label: "Eruptive xanthomata, lipaemic blood sample",
      from: [{ id: "tg", verb: "when very high shows as", type: "reveals" }],
      why: "Crops of small yellow papules on the buttocks and extensor surfaces, lipaemia retinalis and milky serum appear with severe hypertriglyceridaemia.",
      claims: ["EN-LIP-010"],
    },
    {
      id: "pancreatitis",
      kind: "complication",
      label: "Acute pancreatitis",
      from: [{ id: "tg", verb: "at very high levels risks", type: "risk" }],
      why: {
        beginner: "Very fatty blood can inflame the pancreas, causing severe abdominal pain.",
        student: "The risk becomes important when triglycerides exceed about 10 mmol/L; chylomicrons are thought to obstruct pancreatic capillaries and release toxic free fatty acids.",
      },
      claims: ["EN-LIP-010"],
    },
  ],
  mindMap: [
    { label: "Secondary causes", items: ["Hypothyroidism", "Diabetes", "Nephrotic syndrome", "Cholestasis", "Alcohol", "Obesity", "Corticosteroids, thiazides, retinoids, antipsychotics"] },
    { label: "Inherited", items: ["Familial hypercholesterolaemia", "Familial combined hyperlipidaemia", "Polygenic hypercholesterolaemia", "Familial hypertriglyceridaemia"] },
    { label: "Signs", items: ["Tendon xanthomata", "Xanthelasma", "Corneal arcus", "Eruptive xanthomata"] },
    { label: "Lowering LDL", items: ["Diet, weight, exercise", "Statin", "Ezetimibe", "PCSK9 inhibitor or inclisiran", "Bempedoic acid"] },
    { label: "Statin safety", items: ["Liver tests at baseline", "Muscle symptoms: check creatine kinase", "Stop in pregnancy", "Macrolide interaction"] },
  ],
  presentation: {
    symptoms: [
      { text: "Usually none: found at a health check or after a cardiovascular event", node: "ldl", presents: ["wellbeing-checks", "incidental-findings"] },
      { text: "Angina, heart attack, stroke or claudication, sometimes at a young age", node: "cvd", presents: ["chest-pain", "limb-claudication"] },
      { text: "Severe upper abdominal pain with very high triglycerides", node: "pancreatitis", presents: ["abdominal-pain"] },
    ],
    signs: [
      { text: "Tendon xanthomata on the Achilles tendons or knuckles", node: "deposits", presents: ["subcutaneous-lump"] },
      { text: "Xanthelasma and corneal arcus", node: "deposits" },
      { text: "Eruptive xanthomata and lipaemia retinalis", node: "eruptive", presents: ["skin-rash-acute-and-chronic"] },
      { text: "Signs of a secondary cause: hypothyroid features, oedema of nephrotic syndrome, jaundice", node: "causes" },
    ],
    labs: [
      { text: "Raised total and non-HDL cholesterol", node: "ldl" },
      { text: "Raised triglycerides; visibly lipaemic sample when severe", node: "eruptive" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Non-fasting full lipid profile",
        shows: {
          beginner: "The amounts of the different fats in the blood. There is no need to fast.",
          student: "Total, HDL and non-HDL cholesterol and triglycerides. Repeat a markedly abnormal result, fasting if triglycerides are high, before labelling.",
        },
        node: "ldl",
        claims: ["EN-LIP-020"],
      },
      { test: "TSH, HbA1c, renal function, liver function tests, urine protein, alcohol history and medicine review", shows: "A secondary cause, which should be treated first, and a baseline before a statin.", node: "causes", claims: ["EN-LIP-020"] },
    ],
    confirmatory: [
      { test: "QRISK3 assessment of 10-year cardiovascular risk", shows: "Whether to offer a statin for primary prevention. Used from 25 to 84 years; not used in established cardiovascular disease, familial hypercholesterolaemia, type 1 diabetes or CKD (eGFR under 60 or albuminuria), who are high risk anyway.", node: "cvd", claims: ["EN-LIP-001"] },
    ],
    definitive: [
      { test: "Clinical criteria (Simon Broome or Dutch Lipid Clinic Network) and genetic testing for familial hypercholesterolaemia", shows: "A causative variant confirms FH and allows cascade testing of relatives.", node: "clearance", claims: ["EN-LIP-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Very high triglycerides with abdominal pain: assess urgently for acute pancreatitis", claims: ["EN-LIP-020"] },
      { action: "Treat any secondary cause and review contributing medicines before starting lipid-lowering treatment", claims: ["EN-LIP-020"] },
    ],
    firstLine: [
      { action: "Lifestyle: less saturated fat, weight loss, physical activity, less alcohol, stopping smoking; manage blood pressure and diabetes", claims: ["EN-LIP-020"] },
      { action: "Primary prevention: offer atorvastatin 20 mg when 10-year QRISK3 is 10% or more (a lower score does not rule it out); atorvastatin 20 mg in CKD and considered in type 1 diabetes", claims: ["EN-LIP-001"] },
      { action: "Secondary prevention: atorvastatin 80 mg for everyone with established cardiovascular disease whatever the cholesterol, without delay; target LDL 2.0 mmol/L or less or non-HDL 2.6 mmol/L or less", claims: ["EN-LIP-001"] },
    ],
    definitive: [
      { action: "Recheck full lipids and transaminases 2 to 3 months after starting or changing treatment (primary prevention aim: non-HDL down by more than 40%), transaminases again at 12 months only; then annual lipids", claims: ["EN-LIP-001"] },
      { action: "If the response is inadequate: check adherence, raise the statin dose, consider ezetimibe (also considered in secondary prevention even when the target is met), then inclisiran, alirocumab or evolocumab per technology appraisals", claims: ["EN-LIP-001"] },
    ],
    escalation: [
      { action: "Suspected familial hypercholesterolaemia: refer to a lipid clinic, start a high-intensity statin, and arrange cascade testing of relatives", claims: ["EN-LIP-020"] },
      { action: "Injectable treatment (a PCSK9 inhibitor or inclisiran) or bempedoic acid through specialist pathways when LDL stays high or statins are not tolerated", claims: ["EN-LIP-001","EN-LIP-020"] },
      { action: "Muscle symptoms on a statin: check creatine kinase; under 5 times the upper limit, symptoms are unlikely to be from the statin; do not check it in people without symptoms; raised transaminases under 3 times normal do not rule out a statin. Stop statins before conception and in pregnancy", claims: ["EN-LIP-001","EN-LIP-020"] },
    ],
  },
  reasoning: [
    { answer: "The liver clears LDL through LDL receptors; lipoprotein lipase clears triglyceride from chylomicrons and VLDL." },
    { answer: "Clearance falls or production rises, so atherogenic particles accumulate in blood." },
    { answer: "LDL is retained in arterial walls and builds plaque; very high triglycerides threaten the pancreas." },
    { answer: "Usually silently on a blood test; sometimes with xanthomata, arcus or an early cardiovascular event." },
    { answer: "Hypothyroidism, diabetes, nephrotic syndrome, cholestasis, alcohol, medicines, and the inherited dyslipidaemias." },
    { answer: "Premature cardiovascular disease, features of familial hypercholesterolaemia, and abdominal pain with very high triglycerides." },
    { answer: "Treat secondary causes, estimate overall risk, change lifestyle, and lower LDL with a statin when the risk justifies it." },
    { answer: "Established cardiovascular disease or familial hypercholesterolaemia means treating intensively whatever a calculator says." },
  ],
  twist: {
    change: "The same cholesterol of 9.4 mmol/L is found in a 55-year-old woman with weight gain, cold intolerance, constipation and a TSH that is markedly raised.",
    consequence: "Hypothyroidism is the likely cause. Treat with levothyroxine and repeat the lipids once she is euthyroid: the cholesterol often falls substantially, and starting a statin while hypothyroid raises the risk of muscle damage.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain how a statin lowers LDL cholesterol in the blood.",
      prompt: "The enzyme it blocks is inside the liver cell. Why does blood LDL fall?",
      keyPoints: ["Inhibits HMG-CoA reductase", "Hepatocyte cholesterol synthesis falls", "LDL receptors are up-regulated", "More LDL is cleared from plasma"],
      model: "Statins inhibit HMG-CoA reductase, the rate-limiting step of cholesterol synthesis in the hepatocyte. The cell senses less cholesterol and puts more LDL receptors on its surface, which take more LDL out of the blood.",
      rule: "Less made inside, more pulled in from outside.",
    },
    q2: {
      kind: "recognition",
      stem: "A 29-year-old man has a total cholesterol of 8.6 mmol/L, normal triglycerides and nodules on the extensor tendons of his hands. His mother had coronary bypass surgery at 48.",
      prompt: "What is the diagnosis and what follows from it for his family?",
      keyPoints: ["Very high cholesterol from a young age", "Tendon xanthomata", "Premature coronary disease in a first-degree relative", "Autosomal dominant: test relatives"],
      model: "Familial hypercholesterolaemia. It is autosomal dominant, so each first-degree relative has a one in two chance of having it; he should be referred to a lipid clinic for genetic confirmation and cascade testing.",
      answerLabel: "Familial hypercholesterolaemia",
      rule: "High cholesterol, tendon lumps, early family heart disease: FH.",
    },
    q3: {
      kind: "investigation",
      stem: "A 50-year-old woman has a newly raised cholesterol on a routine profile. She reports tiredness, weight gain and feeling cold.",
      lead: "Which test should be done before starting a statin?",
      options: [
        { text: "Thyroid stimulating hormone", why: "Correct. Hypothyroidism is a common, treatable secondary cause and raises the risk of statin myopathy." },
        { text: "Lipoprotein electrophoresis", why: "Rarely needed and does not look for a secondary cause.", errorType: "application" },
        { text: "Coronary angiography", why: "She has no symptoms of coronary disease.", errorType: "sequencing" },
        { text: "Fasting insulin", why: "Not a routine test; HbA1c is used to look for diabetes.", errorType: "knowledge" },
        { text: "Serum amylase", why: "Relevant to pancreatitis with very high triglycerides, not here.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "Exclude secondary causes (thyroid, diabetes, kidney, liver, alcohol, medicines) before treating raised lipids.",
      rule: "Check the thyroid before the statin.",
    },
    q4: {
      kind: "management",
      stem: "A 62-year-old man with hypertension has no history of cardiovascular disease. His 10-year QRISK3 score is 16%. He has already improved his diet.",
      lead: "What should be offered?",
      options: [
        { text: "Atorvastatin for primary prevention", why: "Correct. His estimated risk is above the 10% threshold." },
        { text: "Ezetimibe alone", why: "An add-on or an alternative when statins are not tolerated, not the first choice.", errorType: "sequencing" },
        { text: "A fibrate", why: "Used for severe hypertriglyceridaemia, not routine cardiovascular prevention.", errorType: "application" },
        { text: "No treatment until the score exceeds 20%", why: "An out-of-date threshold.", errorType: "threshold" },
        { text: "Aspirin", why: "Not offered for primary prevention.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "A statin is offered for primary prevention at a 10-year risk of 10% or more, alongside lifestyle change, after a discussion of benefits and risks.",
      rule: "QRISK3 at or above 10%: offer a statin.",
    },
    q5: {
      kind: "discrimination",
      stem: "A 45-year-old man who drinks heavily and has poorly controlled type 2 diabetes develops crops of small yellow papules on his buttocks. The laboratory reports a milky sample.",
      lead: "Which complication is he most immediately at risk of?",
      options: [
        { text: "Acute pancreatitis", why: "Correct. Eruptive xanthomata and lipaemic serum indicate severe hypertriglyceridaemia." },
        { text: "Tendon rupture", why: "Tendon xanthomata belong to raised LDL in FH and do not cause this.", errorType: "discrimination" },
        { text: "Gallstone ileus", why: "Not a consequence of raised triglycerides.", errorType: "knowledge" },
        { text: "Hypothyroidism", why: "A cause of hyperlipidaemia, not a complication.", errorType: "mechanism" },
        { text: "Corneal ulceration", why: "Lipaemia retinalis is harmless to the eye surface.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "Severe hypertriglyceridaemia, usually from an inherited tendency plus alcohol, diabetes or obesity, causes eruptive xanthomata and acute pancreatitis. Controlling glucose and stopping alcohol are central.",
      rule: "Milky blood and yellow papules: protect the pancreas.",
    },
  },
  levels: {
    "Genes, diet and weight, secondary causes": { beginner: "Family, food, weight and other illnesses" },
    "LDL made faster than the liver clears it": { beginner: "The liver cannot clear cholesterol fast enough" },
    "Raised LDL and non-HDL cholesterol": { beginner: "High cholesterol on a blood test" },
    "LDL retained in the artery wall": { beginner: "Cholesterol sticks in artery walls" },
    "Coronary disease, stroke, peripheral arterial disease": { beginner: "Heart attacks, strokes, poor leg circulation" },
    "Tendon xanthomata, xanthelasma, corneal arcus": { beginner: "Cholesterol lumps and eye rings" },
    "Raised triglyceride-rich particles": { beginner: "Too much triglyceride fat in the blood" },
    "Eruptive xanthomata, lipaemic blood sample": { beginner: "Yellow spots and milky blood" },
    "Acute pancreatitis": { beginner: "Inflamed pancreas" },
  },
  enquiry: {
    opening: "LDL cholesterol is measured on one day, but arteries are damaged over a lifetime.",
    questions: [
      {
        question: "Is it the level of LDL that matters, or how long the arteries have been exposed to it?",
        status: "established",
        answer: {
          beginner: "Both. A moderately high level for fifty years does more harm than a high level for five, which is why inherited high cholesterol is dangerous even in slim, active people.",
          student: "Evidence from inherited conditions, population studies and treatment trials agrees that risk follows cumulative exposure to LDL and other apolipoprotein B particles. People born with low LDL have far less coronary disease than short-term trials of the same LDL difference would predict.",
          advanced: "The cumulative exposure model argues for earlier treatment in those with lifelong elevation, but ten-year risk equations are dominated by age and so tend to defer treatment in the young. How to weigh lifetime risk against decades of medication is not settled.",
        },
        discriminate: "Genetic variants that lower LDL from birth act as a natural experiment for lifelong exposure.",
        limits: "Genetic evidence shows the effect of lifelong lower LDL, not the effect of starting a medicine at a given age.",
        claims: ["EN-LIP-010"],
      },
      {
        question: "Does lowering triglycerides prevent heart attacks?",
        status: "debated",
        answer: {
          beginner: "High triglycerides go along with heart disease, but it is much less clear that bringing them down with tablets helps the heart. Lowering LDL remains the proven step.",
          student: "Raised triglycerides mark an excess of remnant particles and often accompany low HDL, obesity and diabetes. Fibrates lower triglycerides well but have not consistently reduced cardiovascular events on top of statins. Treatment of severe hypertriglyceridaemia is aimed at preventing pancreatitis.",
        },
        discriminate: "A treatment that lowers triglycerides without changing LDL or apolipoprotein B, and still prevents events, would show triglyceride itself is causal.",
        limits: "Trials differ in the agents, doses and populations studied.",
        claims: ["EN-LIP-010"],
      },
    ],
  },
  sources: [S.ng238, S.ukGuidance, S.textbook],
  claims: [
    { id: "EN-LIP-010", text: "Lipoprotein metabolism and the LDL receptor, primary and secondary causes of hyperlipidaemia, familial hypercholesterolaemia and its signs, retention of LDL in the arterial wall and cumulative exposure, hypertriglyceridaemia with eruptive xanthomata and pancreatitis, the mechanism of statins, and the uncertain cardiovascular benefit of lowering triglycerides. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "EN-LIP-001", text: "NG238: QRISK3 for people 25 to 84 without CVD (and type 2 diabetes); no risk tool for type 1 diabetes, CKD (eGFR under 60 or albuminuria) or familial hypercholesterolaemia. Primary prevention: offer atorvastatin 20 mg at QRISK3 10% or more, aim for over 40% fall in non-HDL; consider at 85 and over. Secondary prevention: atorvastatin 80 mg whatever the cholesterol (lower if interactions, adverse-effect risk or preference), target LDL 2.0 or non-HDL 2.6 mmol/L or less; consider ezetimibe even if target met; PCSK9 inhibitors or inclisiran per appraisals. CKD: atorvastatin 20 mg, increase if eGFR 30 or more and target missed. Specialist assessment if total cholesterol over 9.0 or non-HDL over 7.5 mmol/L. Transaminases under 3 times normal do not exclude a statin. Check lipids and transaminases at 2 to 3 months, transaminases at 12 months; creatine kinase only with symptoms. Ezetimibe if statins are not tolerated. No plant stanols or sterols.", source: "nice-ng238", locator: "Recommendations 1.1.7 to 1.1.9, 1.3.11, 1.4.5, 1.4.8, 1.5.6, 1.5.7, 1.6.1, 1.6.7 to 1.6.13, 1.7.1 to 1.7.10, 1.8.1, 1.8.2, 1.10.1 to 1.10.4, 1.11.1 to 1.11.10", review: "unreviewed" },
    { id: "EN-LIP-020", text: "Secondary-cause screening tests; familial hypercholesterolaemia criteria and cascade testing (CG71); hypertriglyceridaemia and pancreatitis; statins in pregnancy. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
