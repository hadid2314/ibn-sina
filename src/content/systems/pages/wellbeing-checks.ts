import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Wellbeing checks: proactive health and wellbeing checks in people without a specific complaint (the NHS Health
 * Check, annual health checks for people with a learning disability, physical health checks in severe mental illness,
 * and opportunistic checks of mood, social circumstances and carer strain). A situational presentation built as a
 * decision pathway. Teaching draft, not clinically reviewed. Investigation, management and programme details come from
 * general UK teaching and have not yet been checked against UK guidance.
 */
export const wellbeingChecks: TopicPage = {
  slug: "wellbeing-checks",
  vignette: {
    text:
      "A 52-year-old man attends his GP surgery after a letter inviting him for a routine check. He feels 'fine'. He smokes 15 cigarettes a day, drinks most evenings, and has gained weight since being made redundant last year. Clinic blood pressure is 152/94 mmHg and his body mass index is 32 kg/m². When asked how things are at home, he says he has been sleeping badly, feels flat, and his wife is worried about him.",
    question: "What does this check need to cover, and what should happen next?",
    reveal:
      "A wellbeing check is a chance to find risk before disease. Physically, he needs his cardiovascular risk worked out: blood pressure confirmed with home or ambulatory readings, lipids and HbA1c measured, and a 10-year cardiovascular risk score calculated. His smoking, alcohol (using a structured screening questionnaire), weight and activity are all modifiable. Just as important are his mood, sleep and circumstances after losing his job: he should be asked directly about low mood and, if present, about thoughts of self-harm or suicide. The plan is agreed with him: priorities he chooses, practical support (smoking cessation, alcohol advice, weight management, money and employment advice), treatment of confirmed hypertension or high risk, and follow-up for his mood.",
  },
  summary: {
    beginner:
      "A wellbeing check is a planned appointment for people who feel well, to spot early signs of problems like high blood pressure, diabetes, heavy drinking or low mood. Finding these early means small changes or treatment can prevent heart attacks, strokes and other illness. Good checks also ask about how life is going, not just numbers.",
    student:
      "Structured checks include the NHS Health Check in England (adults aged 40 to 74 without established cardiovascular disease, offered every five years: blood pressure, body mass index (BMI), cholesterol, diabetes risk or HbA1c, smoking, alcohol screening (for example AUDIT-C), physical activity, and a 10-year cardiovascular risk score such as QRISK), annual health checks for people with a learning disability from age 14, and annual physical health checks for people with severe mental illness. Wellbeing includes mood (brief screening questions), sleep, loneliness, financial and housing stress, caring responsibilities and safety. Outcomes: reassurance and healthy-living advice; brief intervention and referral (smoking cessation, alcohol, weight management, social prescribing); confirmation and treatment of hypertension, dyslipidaemia or diabetes; mental health assessment.",
    advanced:
      "Checks only help if they reach people at highest risk and lead to action; uptake is often lowest in the groups with the worst health, which can widen inequalities. Evidence that general health checks reduce mortality in unselected populations is weak, whereas targeted checks in high-risk groups (learning disability, severe mental illness) address documented gaps in care, including diagnostic overshadowing. Risk scores estimate population risk, not individual destiny, and shared decision making should frame treatment choices.",
  },
  normal: {
    beginner: "Many people feel completely well while their blood pressure, cholesterol or blood sugar is slowly rising.",
    student:
      "Hypertension, dyslipidaemia, early type 2 diabetes, hazardous drinking and depression are often silent or unreported. Cardiovascular risk accumulates from age, sex, ethnicity, smoking, blood pressure, lipids, diabetes, kidney disease, family history and deprivation.",
    advanced: "Risk factors interact multiplicatively, so a modest rise in several factors can carry more risk than one marked abnormality; this is why combined risk scores guide treatment rather than single thresholds alone.",
  },
  keyPoints: [
    "NHS Health Check: adults 40 to 74 without known cardiovascular disease, every five years.",
    "Measure blood pressure, BMI, lipids, HbA1c, smoking, alcohol and activity; calculate 10-year cardiovascular risk.",
    "Confirm a raised clinic blood pressure with home or ambulatory readings before diagnosing hypertension.",
    "Ask directly about mood, sleep, money, caring and safety, not just the numbers.",
    "Annual checks for people with a learning disability (from 14) and severe mental illness address known gaps in care.",
  ],
  mechanism: [
    {
      id: "invite",
      kind: "trigger",
      label: "A routine check is offered to someone without a specific complaint",
      why: {
        beginner: "The surgery invites a person who feels well for a check-up, or uses another visit to check their health.",
        student: "Call and recall programmes, annual checks in learning disability and severe mental illness, and opportunistic checks create a chance to detect silent risk and unmet needs.",
      },
      claims: ["OTP-WBC-010", "OTP-WBC-001", "OTP-WBC-020"],
    },
    {
      id: "risk",
      kind: "process",
      label: "Measure modifiable cardiovascular and metabolic risk",
      from: [{ id: "invite", verb: "starts with", type: "causes" }],
      predict: "Why might a person with slightly raised blood pressure and cholesterol have a higher risk than one with only very high cholesterol?",
      why: {
        beginner: "The check measures blood pressure, weight, cholesterol and sugar, and asks about smoking, drinking and exercise.",
        student: "Blood pressure, BMI and waist, lipids, HbA1c or diabetes risk, smoking, alcohol screening, physical activity, family history; combined into a 10-year cardiovascular risk estimate.",
      },
      claims: ["OTP-WBC-010", "OTP-WBC-020"],
    },
    {
      id: "mind",
      kind: "process",
      label: "Ask about mood, sleep, loneliness, money, caring and safety",
      from: [{ id: "invite", verb: "should also explore", type: "causes" }],
      uncertain: true,
      why: {
        beginner: "How someone feels and how life is going affects their health as much as their blood tests.",
        student: "Brief mood screening questions, sleep, alcohol and drug use, loneliness, debt, housing, unemployment, caring responsibilities and domestic abuse; social stressors link to both mental and physical ill health through behaviour and stress physiology.",
      },
      claims: ["OTP-WBC-010"],
    },
    {
      id: "groups",
      kind: "process",
      label: "Reach groups with worse health: learning disability, severe mental illness, carers",
      from: [{ id: "invite", verb: "must deliberately include", type: "causes" }],
      why: {
        beginner: "Some people are more likely to have health problems missed, so they are offered extra checks.",
        student: "People with a learning disability or severe mental illness die earlier, often from preventable physical illness; diagnostic overshadowing (attributing symptoms to the disability or mental illness) and reduced access contribute. Reasonable adjustments, longer appointments and carer involvement help.",
      },
      claims: ["OTP-WBC-010", "OTP-WBC-020"],
    },
    {
      id: "plan",
      kind: "process",
      label: "Agree priorities and next steps with the person",
      from: [
        { id: "risk", verb: "leads to", type: "causes" },
        { id: "mind", verb: "leads to", type: "causes" },
      ],
      why: {
        beginner: "The person and clinician decide together what to work on first and what help is available.",
        student: "Brief intervention and referral (smoking cessation, alcohol, weight management, physical activity, social prescribing, benefits and employment advice), confirmation and treatment of risk factors, and mental health assessment; shared decisions on medicines such as statins.",
      },
      claims: ["OTP-WBC-020"],
    },
    {
      id: "bp",
      kind: "sign",
      label: "Raised blood pressure, BMI or waist circumference",
      from: [{ id: "risk", verb: "shows as", type: "reveals" }],
      why: {
        beginner: "Blood pressure, weight and waist size are simple measurements that show risk.",
        student: "A clinic blood pressure of 140/90 mmHg or more needs confirmation with ambulatory or home monitoring before a diagnosis of hypertension; raised BMI or waist signals metabolic risk. Very high readings or symptoms need same-day assessment.",
      },
      claims: ["OTP-WBC-020"],
    },
    {
      id: "score",
      kind: "lab",
      label: "Lipids, HbA1c and a 10-year risk score place the person in a risk group",
      from: [{ id: "risk", verb: "is summarised by", type: "reveals" }],
      why: {
        beginner: "Blood tests and a calculator estimate the chance of a heart attack or stroke in the next ten years.",
        student: "HbA1c of 48 mmol/mol or more suggests diabetes (confirm unless symptomatic); intermediate values indicate raised risk. A 10-year cardiovascular risk of 10% or more on QRISK usually prompts discussion of statin treatment alongside lifestyle change. Very high cholesterol raises the possibility of familial hypercholesterolaemia.",
      },
      claims: ["OTP-WBC-020"],
    },
    {
      id: "missed",
      kind: "complication",
      label: "Preventable heart attack, stroke, diabetes complications or a missed crisis",
      from: [
        { id: "risk", verb: "if unaddressed leads to", type: "risk" },
        { id: "groups", verb: "if missed leads to", type: "risk" },
        { id: "mind", verb: "if ignored leads to", type: "risk" },
      ],
      why: {
        beginner: "If risks are missed or not acted on, people can become seriously ill when it could have been prevented.",
        student: "Cardiovascular events, kidney disease and diabetes complications from untreated risk; unrecognised depression, suicide risk or abuse; premature death in learning disability and severe mental illness. Poorly targeted checks can also cause anxiety and overtreatment.",
      },
      claims: ["OTP-WBC-010"],
    },
  ],
  mindMap: [
    { label: "Programmes", items: ["NHS Health Check (40 to 74, every five years)", "Learning disability annual health check (from 14)", "Severe mental illness physical health check", "Opportunistic checks"] },
    { label: "Physical risk", items: ["Blood pressure", "BMI and waist", "Lipids", "HbA1c", "Smoking", "Alcohol", "Physical activity"] },
    { label: "Wellbeing", items: ["Mood", "Sleep", "Loneliness", "Money and housing", "Caring responsibilities", "Safety and domestic abuse"] },
    { label: "Actions", items: ["Healthy-living advice", "Smoking cessation", "Alcohol brief intervention", "Weight management", "Social prescribing", "Statin discussion"] },
    { label: "Red flags", items: ["Very high blood pressure", "Suicidal thoughts", "Very high cholesterol", "Symptoms of diabetes", "Disclosure of abuse"] },
    { label: "Key tests", items: ["Home or ambulatory blood pressure", "Lipid profile", "HbA1c", "Renal function", "QRISK score"] },
  ],
  presentation: {
    symptoms: [
      { text: "Smoking, alcohol, diet and activity; family history of early heart disease or diabetes", node: "risk", presents: ["substance-misuse"], claims: ["OTP-WBC-020"] },
      { text: "Low mood, loss of interest, poor sleep, worry", node: "mind", presents: ["altered-mood", "sleep-problems", "feeling-anxious"] },
      { text: "Thoughts of self-harm or suicide when mood is low", node: "missed", presents: ["suicidal-thoughts"] },
      { text: "Financial strain, unemployment, loneliness, caring responsibilities, safety at home", node: "mind", presents: ["struggling-to-cope-with-activities-of-daily-living", "domestic-abuse"] },
    ],
    signs: [
      { text: "Raised clinic blood pressure", node: "bp", presents: ["high-blood-pressure"] },
      { text: "Raised BMI or waist circumference", node: "bp", presents: ["weight-gain"] },
      { text: "Unrecognised physical problems in a person with a learning disability or severe mental illness", node: "groups", presents: ["intellectual-disability"] },
    ],
    labs: [
      { text: "Raised cholesterol or HbA1c", node: "score", claims: ["OTP-WBC-020"] },
      { text: "10-year cardiovascular risk score above the treatment discussion threshold", node: "score", claims: ["OTP-WBC-020"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "Structured check: blood pressure, height, weight, waist, smoking, alcohol screening questionnaire, physical activity and family history",
        shows: {
          beginner: "The person's main health risks in one appointment.",
          student: "Inputs for the cardiovascular risk estimate and targets for behaviour change; flags people who need further assessment.",
        },
        node: "risk",
        claims: ["OTP-WBC-001"],
      },
      { test: "Brief mood screening questions and questions about sleep, social circumstances and safety", shows: "Possible depression or anxiety, social stressors, carer strain or abuse needing further assessment.", node: "mind", claims: ["OTP-WBC-020"] },
    ],
    confirmatory: [
      { test: "Lipid profile and HbA1c (with renal function where indicated)", shows: "Dyslipidaemia, diabetes or raised diabetes risk, and kidney function for risk scoring.", node: "score", claims: ["OTP-WBC-001", "OTP-WBC-020"] },
      { test: "Ambulatory or home blood pressure monitoring if clinic reading is raised", shows: "Confirms or excludes hypertension and identifies white-coat effect.", node: "bp", claims: ["OTP-WBC-020"] },
    ],
    definitive: [
      { test: "10-year cardiovascular risk score (for example QRISK)", shows: "Estimated risk that frames lifestyle and treatment decisions.", node: "score", claims: ["OTP-WBC-001", "OTP-WBC-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Very high blood pressure with symptoms or signs of end-organ damage, or active suicidal intent: same-day assessment", claims: ["OTP-WBC-020"] },
      { action: "Disclosure of abuse or safeguarding concern: follow safeguarding procedures", claims: ["OTP-WBC-020"] },
    ],
    firstLine: [
      { action: "Feed back results in plain language and agree one or two priorities the person chooses", claims: ["OTP-WBC-001", "OTP-WBC-020"] },
      { action: "Brief interventions and referral: smoking cessation, alcohol advice, weight management, physical activity, social prescribing, money and employment advice", claims: ["OTP-WBC-001", "OTP-WBC-020"] },
    ],
    definitive: [
      { action: "Treat confirmed risk factors: hypertension, diabetes, and statin discussion when 10-year cardiovascular risk is 10% or more", claims: ["OTP-WBC-002", "OTP-WBC-020"] },
      { action: "Assess and manage low mood or anxiety, with follow-up and talking therapy referral where appropriate", claims: ["OTP-WBC-020"] },
    ],
    escalation: [
      { action: "Very high cholesterol or a strong family history: consider familial hypercholesterolaemia and specialist referral", claims: ["OTP-WBC-002", "OTP-WBC-020"] },
      { action: "People with a learning disability or severe mental illness: reasonable adjustments, carer involvement and follow-up of every abnormal finding", claims: ["OTP-WBC-020"] },
    ],
  },
  reasoning: [
    { answer: "Risk factors such as blood pressure, cholesterol, blood sugar, smoking and low mood are often silent while health seems normal." },
    { answer: "Unmeasured, these risks accumulate and combine, and social stressors worsen both behaviour and health." },
    { answer: "Heart attack, stroke, diabetes and kidney disease, untreated depression and suicide, and early death in groups whose needs are overlooked." },
    { answer: "Through invited or opportunistic checks of measurements, blood tests and direct questions about wellbeing and circumstances." },
    { answer: "Most likely: hypertension, raised cholesterol, raised weight, hazardous drinking, smoking, prediabetes, low mood. Most dangerous: very high blood pressure, undiagnosed diabetes, familial hypercholesterolaemia, suicidal thoughts, abuse." },
    { answer: "Very high blood pressure or end-organ symptoms, suicidal thoughts, very high cholesterol, symptoms of diabetes, disclosure of abuse." },
    { answer: "Measure, estimate risk, confirm abnormal results, agree priorities with the person, then support behaviour change and treat confirmed risk." },
    { answer: "Learning disability, severe mental illness, frailty or the person's priorities change how the check is done and what follows; a crisis needs same-day action." },
  ],
  twist: {
    change: "When asked about his mood, the same man says he has felt hopeless for weeks and has been thinking that his family would be better off without him.",
    consequence: "The priority shifts from cardiovascular risk to his safety: a careful assessment of suicidal thoughts, plans and protective factors, a safety plan, and same-day mental health input if risk is high. The cardiovascular plan is followed up once he is safe.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a combined 10-year risk score is used to guide statin treatment instead of a cholesterol level alone.",
      prompt: "How do several modest risk factors interact?",
      keyPoints: ["Cardiovascular risk comes from many factors together", "Risk factors multiply rather than add", "Absolute risk determines absolute benefit", "A score combines age, sex, blood pressure, lipids, smoking, diabetes and more", "Treatment is offered where absolute benefit is greatest"],
      model: "Atherosclerotic risk comes from age, sex, blood pressure, lipids, smoking, diabetes, kidney disease, family history and deprivation acting together, often multiplicatively. The absolute benefit of a statin depends on absolute risk, so a combined score identifies people who gain most, including some with modest cholesterol and many risk factors.",
      rule: "Treat the risk, not the single number.",
    },
    q2: {
      kind: "recognition",
      stem: "A 30-year-old man with a learning disability attends his annual health check with his support worker. Staff say he has become more agitated and is hitting his face, which they attribute to his learning disability. He has not been eating well.",
      prompt: "What error must be avoided, and what should happen?",
      keyPoints: ["Change in behaviour may signal pain or illness", "Diagnostic overshadowing", "Look for physical causes such as dental pain, ear infection, constipation, reflux", "Make reasonable adjustments", "Examine and investigate before attributing to the disability"],
      model: "Diagnostic overshadowing: attributing a change in behaviour to his learning disability. Face-hitting and poor eating may indicate dental pain, ear infection, reflux or another physical cause. He needs a full examination with reasonable adjustments and appropriate investigations.",
      answerLabel: "Diagnostic overshadowing",
      rule: "New behaviour in learning disability: look for pain first.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 58-year-old woman at a routine check has a clinic blood pressure of 148/92 mmHg. She feels well and has no symptoms. Her average home readings over a week are normal.",
      lead: "What is the most likely interpretation?",
      options: [
        { text: "White-coat effect", why: "Correct. Raised clinic readings with normal out-of-clinic readings." },
        { text: "Stage 1 hypertension needing treatment", why: "Diagnosis rests on out-of-clinic readings, which are normal.", errorType: "reading" },
        { text: "Masked hypertension", why: "That is the opposite: normal clinic but raised home readings.", errorType: "discrimination" },
        { text: "Hypertensive emergency", why: "Needs very high readings with end-organ damage.", errorType: "threshold" },
        { text: "Secondary hypertension", why: "No evidence of hypertension at all on home readings.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Clinic readings alone can mislead; out-of-clinic monitoring confirms or excludes hypertension.",
      rule: "High in clinic, normal at home: white coat.",
    },
    q4: {
      kind: "investigation",
      stem: "A 47-year-old man at an NHS Health Check has a raised waist circumference and a family history of type 2 diabetes. He has no symptoms.",
      lead: "Which blood test best assesses his glycaemic status?",
      options: [
        { text: "HbA1c", why: "Correct. Reflects average glucose over recent months and is used for diagnosis and risk." },
        { text: "Random capillary glucose alone", why: "A single random value is less informative in an asymptomatic person.", errorType: "knowledge" },
        { text: "Oral glucose tolerance test first", why: "Not first line for a routine check outside pregnancy.", errorType: "sequencing" },
        { text: "Urine dipstick for glucose", why: "Insensitive for diabetes.", errorType: "knowledge" },
        { text: "C-peptide", why: "Used to distinguish types of diabetes, not to screen.", errorType: "application" },
      ],
      correct: 0,
      explanation: "HbA1c is the usual test; a raised result in an asymptomatic person is confirmed with a repeat.",
      rule: "Screening for diabetes: HbA1c.",
    },
    q5: {
      kind: "management",
      stem: "A 61-year-old woman's health check shows a 10-year cardiovascular risk of 14%, confirmed hypertension, and that she smokes. She wants to focus on stopping smoking first.",
      lead: "What is the most appropriate approach?",
      options: [
        { text: "Support her chosen priority with smoking cessation, and discuss treatment of blood pressure and a statin as part of a shared plan", why: "Correct. Respects her priorities while addressing confirmed, treatable risk." },
        { text: "Insist she starts every treatment today", why: "Ignores shared decision making and reduces adherence.", errorType: "application" },
        { text: "Repeat the check in five years", why: "Leaves confirmed hypertension and high risk untreated.", errorType: "threshold" },
        { text: "Refer to cardiology", why: "Primary prevention is managed in primary care.", errorType: "application" },
        { text: "Treat cholesterol only, ignore smoking", why: "Smoking cessation is among the most effective risk reductions.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Effective checks combine the person's priorities with evidence-based treatment of confirmed risk.",
      rule: "Start where the person is, but do not leave risk untreated.",
      safetyCritical: true,
    },
  },
  levels: {
    "A routine check is offered to someone without a specific complaint": { beginner: "A check-up for someone who feels well" },
    "Measure modifiable cardiovascular and metabolic risk": { beginner: "Measure the main health risks" },
    "Ask about mood, sleep, loneliness, money, caring and safety": { beginner: "Ask how life is going" },
    "Reach groups with worse health: learning disability, severe mental illness, carers": { beginner: "Include people often missed" },
    "Agree priorities and next steps with the person": { beginner: "Decide together what to do" },
    "Raised blood pressure, BMI or waist circumference": { beginner: "High blood pressure or weight" },
    "Lipids, HbA1c and a 10-year risk score place the person in a risk group": { beginner: "Blood tests and a risk score" },
    "Preventable heart attack, stroke, diabetes complications or a missed crisis": { beginner: "Illness that could have been prevented" },
  },
  enquiry: {
    opening: "Inviting everyone for a general health check sounds obviously helpful, yet the evidence for reducing deaths is surprisingly unclear.",
    questions: [
      {
        question: "Do general health checks in the whole population reduce illness and death?",
        status: "debated",
        answer: {
          beginner: "Checks find many risks, but it is not clear they help people live longer overall. Checks aimed at groups with the highest risk seem more promising.",
          student: "Trials of general health checks in unselected adults have not shown clear reductions in mortality, partly because those who attend are often at lower risk and risk factors are already found in routine care. Programmes targeting high-risk or underserved groups, and those that ensure follow-up of abnormal results, may do more.",
          advanced: "Modelling suggests benefit if uptake and follow-up are high in high-risk groups; observed effects depend on implementation, so trial results in one setting may not transfer to another.",
        },
        discriminate: "Comparing outcomes by uptake and follow-up in deprived and high-risk groups, rather than in whole populations.",
        limits: "Low uptake in high-risk groups, contamination from usual care, and long time to cardiovascular outcomes.",
        claims: ["OTP-WBC-010"],
      },
    ],
  },
  sources: [S.ng238, S.nhsHealthCheck, S.ukGuidance, S.textbook],
  claims: [
    { id: "OTP-WBC-010", text: "Silent cardiovascular and metabolic risk factors and how they combine; links between social stressors, mood and physical health; health inequalities and premature mortality in learning disability and severe mental illness; diagnostic overshadowing; consequences of unaddressed risk; and the debate on the benefit of general population health checks. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "OTP-WBC-001", text: "NHS Health Check (England): free check of cardiovascular risk for people aged 40 to 74 without heart disease, chronic kidney disease, diabetes, hypertension, atrial fibrillation, TIA, familial hypercholesterolaemia, heart failure, peripheral arterial disease or stroke, not on a statin, and not previously found to have a 10-year risk of 20% or more; invited by the GP or local council every 5 years. It takes 20 to 30 minutes: height, weight, waist, blood pressure, cholesterol and possibly blood glucose, with family history, smoking, alcohol, physical activity, age, sex and ethnicity recorded. Results give a 10-year cardiovascular risk score plus BMI, blood pressure, cholesterol, alcohol score, activity and diabetes risk, with discussion of changes and referral to local services; people over 65 are also told about dementia symptoms.", source: "nhs-england-health-check", locator: "Whole page", review: "unreviewed" },
    { id: "OTP-WBC-002", text: "NG238: QRISK3 for people 25 to 84 without CVD (and type 2 diabetes); no risk tool for type 1 diabetes, CKD (eGFR under 60 or albuminuria) or familial hypercholesterolaemia. Primary prevention: offer atorvastatin 20 mg at QRISK3 10% or more, aim for over 40% fall in non-HDL; consider at 85 and over. Secondary prevention: atorvastatin 80 mg whatever the cholesterol (lower if interactions, adverse-effect risk or preference), target LDL 2.0 or non-HDL 2.6 mmol/L or less; consider ezetimibe even if target met; PCSK9 inhibitors or inclisiran per appraisals. CKD: atorvastatin 20 mg, increase if eGFR 30 or more and target missed. Specialist assessment if total cholesterol over 9.0 or non-HDL over 7.5 mmol/L. Transaminases under 3 times normal do not exclude a statin. Check lipids and transaminases at 2 to 3 months, transaminases at 12 months; creatine kinase only with symptoms. Ezetimibe if statins are not tolerated. No plant stanols or sterols.", source: "nice-ng238", locator: "Recommendations 1.1.7 to 1.1.9, 1.3.11, 1.4.5, 1.4.8, 1.5.6, 1.5.7, 1.6.1, 1.6.7 to 1.6.13, 1.7.1 to 1.7.10, 1.8.1, 1.8.2, 1.10.1 to 1.10.4, 1.11.1 to 1.11.10", review: "unreviewed" },
    { id: "OTP-WBC-020", text: "Wellbeing check content and actions in general UK terms: NHS Health Check for adults aged 40 to 74 without cardiovascular disease every five years; annual health checks for people with a learning disability from age 14 and physical health checks in severe mental illness; blood pressure, BMI, waist, lipids, HbA1c, smoking, alcohol screening (AUDIT-C), physical activity and a 10-year cardiovascular risk score (QRISK); confirmation of clinic blood pressure of 140/90 mmHg or more with ambulatory or home monitoring; HbA1c of 48 mmol/mol or more suggesting diabetes; statin discussion at 10-year risk of 10% or more; brief interventions, social prescribing and referral; mood screening and suicide risk assessment; safeguarding; familial hypercholesterolaemia referral; reasonable adjustments. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
