import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Chronic heart failure. Teaching draft, not clinically reviewed.
 * NICE NG106 (updated 3 September 2025) read in full 2026-12-17. Acute heart failure (CG187) not yet read.
 * Mechanism steps are textbook teaching (check pending).
 */
export const heartFailure: TopicPage = {
  slug: "heart-failure",
  vignette: {
    text:
      "A 74-year-old man had a heart attack 3 years ago. Over 2 months he has become breathless walking to the shops, now needs three pillows to sleep, and his ankles are swollen by evening. He has gained 4 kg. His jugular venous pressure is raised and there are fine crackles at both lung bases.",
    question: "If his body already holds too much fluid, why are his kidneys still holding on to more salt and water?",
    reveal:
      "Heart failure with reduced ejection fraction after a myocardial infarction. The damaged ventricle pumps less blood forward, so the kidneys sense a poor circulation and switch on the renin-angiotensin-aldosterone system and the sympathetic nervous system. These keep salt and water and tighten the vessels, which helps blood pressure in the short term but raises filling pressures, causing breathlessness and oedema. Measure NT-proBNP, arrange echocardiography, and use medicines that block these compensations.",
  },
  summary: {
    beginner:
      "Heart failure means the heart cannot pump enough blood for the body's needs at normal filling pressures. The body tries to help by holding on to salt and water, but that makes fluid build up in the lungs and legs. Medicines that calm these responses help people live longer.",
    student:
      "Heart failure is a clinical syndrome of symptoms (breathlessness, fatigue, ankle swelling) and signs (raised JVP, crackles, oedema) caused by structural or functional cardiac abnormality. It is classified by ejection fraction: reduced, mildly reduced or preserved. Common causes: ischaemic heart disease, hypertension, valve disease, cardiomyopathy and arrhythmia. Neurohormonal activation (RAAS, sympathetic) drives fluid retention and remodelling. NICE NG106: measure NT-proBNP; refer for echo and specialist assessment within 2 weeks if over 2,000 ng/L and within 6 weeks if 400 to 2,000 ng/L. HFrEF: offer an ACE inhibitor, beta-blocker, MRA and SGLT2 inhibitor; diuretics for congestion.",
    advanced:
      "In HFrEF, prolonged neurohormonal activation causes ventricular remodelling, fibrosis and further loss of contractility. Each of the four disease-modifying classes blocks a different arm of this response. HFpEF reflects impaired relaxation and stiffness, often with hypertension, obesity, diabetes and atrial fibrillation; fewer treatments change outcome.",
  },
  normal: {
    beginner: "The heart fills with blood, then squeezes it out to the body. The kidneys watch blood pressure and flow, and adjust salt and water to keep it steady.",
    student:
      "Stroke volume depends on preload, contractility and afterload (Frank-Starling relationship). Cardiac output equals stroke volume times heart rate. The kidneys sense perfusion; baroreceptors sense pressure; natriuretic peptides are released when the heart is stretched and promote salt loss.",
    advanced: "Ejection fraction is stroke volume divided by end-diastolic volume; a dilated ventricle can keep stroke volume near normal with a low ejection fraction, at the cost of higher wall stress (Laplace).",
  },
  keyPoints: [
    "Symptoms: breathlessness, orthopnoea, fatigue, ankle swelling.",
    "NT-proBNP over 2,000 ng/L: echo and specialist review within 2 weeks; 400 to 2,000: within 6 weeks.",
    "HFrEF: ACE inhibitor, beta-blocker, MRA and SGLT2 inhibitor.",
    "Diuretics relieve congestion; titrate to the lowest dose needed.",
    "Check renal function and potassium before and after starting or increasing ACE inhibitor, ARNI, ARB or MRA.",
  ],
  mechanism: [
    {
      id: "injury",
      kind: "trigger",
      label: "Damaged or overloaded heart muscle",
      why: {
        beginner: "A heart attack, high blood pressure or a faulty valve weakens or stiffens the heart.",
        student: "Ischaemic heart disease, hypertension, valve disease, cardiomyopathy, arrhythmia.",
      },
      claims: ["CV-HF-010"],
    },
    {
      id: "output",
      kind: "process",
      label: "Less effective forward output",
      from: [{ id: "injury", verb: "reduces contraction or filling, causing", type: "causes" }],
      why: "Stroke volume falls (reduced ejection fraction) or filling is impaired (preserved ejection fraction).",
      claims: ["CV-HF-010"],
    },
    {
      id: "neuro",
      kind: "compensation",
      label: "RAAS and sympathetic activation",
      from: [{ id: "output", verb: "is sensed by kidneys and baroreceptors, switching on", type: "compensates" }],
      predict: "If the kidneys think the circulation is underfilled, what will they do with salt and water?",
      why: "Renin, angiotensin II, aldosterone and noradrenaline support blood pressure.",
      claims: ["CV-HF-010"],
    },
    {
      id: "retention",
      kind: "process",
      label: "Salt and water retention, vasoconstriction",
      from: [{ id: "neuro", verb: "drives", type: "causes" }],
      why: "Volume and afterload rise, raising filling pressures.",
      claims: ["CV-HF-010"],
    },
    {
      id: "congestion",
      kind: "symptom",
      label: "Breathlessness, orthopnoea, ankle swelling",
      from: [{ id: "retention", verb: "raises venous and capillary pressure, causing", type: "causes" }],
      why: "Fluid moves into the lungs and tissues.",
      claims: ["CV-HF-010"],
    },
    {
      id: "bnp",
      kind: "lab",
      label: "Raised NT-proBNP",
      from: [{ id: "retention", verb: "stretches the ventricle, releasing", type: "reveals" }],
      why: "Supports the diagnosis; level guides urgency of referral.",
      claims: ["CV-HF-001"],
    },
    {
      id: "remodelling",
      kind: "complication",
      label: "Remodelling and progressive decline",
      from: [{ id: "neuro", verb: "over months causes", type: "worsens" }],
      why: "Fibrosis and dilatation further weaken the heart; arrhythmia and sudden death risk rise.",
      claims: ["CV-HF-010"],
    },
  ],
  mindMap: [
    { label: "Causes", items: ["Ischaemic heart disease", "Hypertension", "Valve disease", "Cardiomyopathy", "Arrhythmia", "Alcohol"] },
    { label: "Types", items: ["Reduced EF", "Mildly reduced EF", "Preserved EF"] },
    { label: "Tests", items: ["NT-proBNP", "Echocardiogram", "ECG", "Chest X-ray", "U&E, LFT, TFT, FBC, HbA1c, lipids", "Iron studies"] },
    { label: "Treatment", items: ["ACE inhibitor", "Beta-blocker", "MRA", "SGLT2 inhibitor", "Diuretic", "Devices", "Cardiac rehabilitation"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness on exertion and lying flat", node: "congestion", presents: ["breathlessness"], claims: ["CV-HF-010"] },
      { text: "Ankle swelling", node: "congestion", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Fatigue and reduced exercise tolerance", node: "output" },
    ],
    signs: [
      { text: "Raised JVP, bibasal crackles, pitting oedema", node: "congestion", claims: ["CV-HF-010"] },
      { text: "Tachycardia, displaced apex beat, third heart sound", node: "output" },
    ],
    labs: [
      { text: "Raised NT-proBNP", node: "bnp", claims: ["CV-HF-001"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "NT-proBNP",
        shows: {
          beginner: "A blood test for a hormone released when the heart is stretched.",
          student: "Over 2,000 ng/L: specialist assessment and echo within 2 weeks; 400 to 2,000: within 6 weeks; under 400 in an untreated person makes heart failure less likely. Obesity and some medicines lower it.",
        },
        node: "bnp",
        claims: ["CV-HF-001"],
      },
      { test: "ECG; chest X-ray; renal, thyroid and liver function, lipids, HbA1c, FBC, urinalysis, peak flow or spirometry", shows: "Aggravating factors and alternative diagnoses.", node: "injury", claims: ["CV-HF-002"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiography", shows: "Ejection fraction, valve disease, diastolic function and shunts.", node: "output", claims: ["CV-HF-002"] },
    ],
    definitive: [
      { test: "Cardiac MRI or other imaging if echo images are poor; tests for cause", shows: "Aetiology, such as ischaemia or cardiomyopathy.", node: "injury", claims: ["CV-HF-002"] },
    ],
  },
  management: {
    immediate: [
      { action: "Diuretics for congestion and fluid retention, titrated to the lowest dose needed", claims: ["CV-HF-004"] },
    ],
    firstLine: [
      { action: "HFrEF: offer ACE inhibitor, beta-blocker, MRA and SGLT2 inhibitor; consider switching ACE inhibitor to ARNI if still symptomatic on maximum tolerated doses", claims: ["CV-HF-003"] },
      { action: "Measure renal function and electrolytes before starting, 1 to 2 weeks after starting and after each dose increase", claims: ["CV-HF-005"] },
    ],
    definitive: [
      { action: "Personalised exercise-based cardiac rehabilitation; annual influenza and one-off pneumococcal vaccination", claims: ["CV-HF-004"] },
      { action: "HFpEF: consider an MRA and an SGLT2 inhibitor", claims: ["CV-HF-003"] },
    ],
    escalation: [
      { action: "Specialist options: ivabradine, hydralazine with nitrate, digoxin, ICD or CRT, transplant referral", claims: ["CV-HF-003", "CV-HF-004"] },
    ],
  },
  reasoning: [
    { answer: "Output depends on preload, contractility and afterload; kidneys defend perfusion." },
    { answer: "Damaged muscle reduces forward output or filling." },
    { answer: "RAAS and sympathetic activation retain salt and water, then cause remodelling." },
    { answer: "Breathlessness, orthopnoea, oedema, raised JVP and NT-proBNP." },
    { answer: "COPD, kidney disease, liver disease, nephrotic syndrome, anaemia, venous insufficiency." },
    { answer: "NT-proBNP over 2,000 ng/L or rapid worsening needs urgent assessment." },
    { answer: "Four disease-modifying classes in HFrEF; diuretics for symptoms." },
    { answer: "A normal NT-proBNP in someone on treatment does not exclude heart failure." },
  ],
  twist: {
    change: "A 78-year-old woman with long-standing hypertension and atrial fibrillation has breathlessness and ankle swelling, but her echo shows a normal ejection fraction with a thick, stiff left ventricle.",
    consequence: "Heart failure with preserved ejection fraction: the problem is filling, not squeezing. Treat congestion and comorbidities; consider an MRA and SGLT2 inhibitor.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why a person with heart failure keeps retaining fluid even though they are fluid overloaded.",
      prompt: "What do the kidneys sense?",
      keyPoints: ["Reduced forward output", "Kidneys sense poor perfusion", "RAAS and sympathetic activation", "Salt and water retained, raising filling pressures"],
      model: "Reduced forward output means the kidneys sense poor perfusion. They activate the renin-angiotensin-aldosterone system and sympathetic nerves, which retain salt and water. Total body fluid rises and filling pressures go up, causing congestion.",
      rule: "Kidneys sense the flow, not the total.",
    },
    q2: {
      kind: "recognition",
      stem: "A 70-year-old with previous MI has orthopnoea, ankle oedema and NT-proBNP 3,100 ng/L.",
      prompt: "What next?",
      keyPoints: ["Suspected heart failure", "NT-proBNP over 2,000", "Urgent specialist assessment", "Echo within 2 weeks"],
      model: "Refer urgently for specialist assessment and transthoracic echocardiography within 2 weeks.",
      answerLabel: "Echo within 2 weeks",
      rule: "Over 2,000: within 2 weeks.",
    },
    q3: {
      kind: "investigation",
      stem: "Suspected heart failure with NT-proBNP 900 ng/L.",
      lead: "What does NICE recommend?",
      options: [
        { text: "Specialist assessment and echo within 6 weeks", why: "Correct. NG106 1.2.4." },
        { text: "Within 2 weeks", why: "That is for over 2,000.", errorType: "threshold" },
        { text: "No further action", why: "Over 400 needs referral.", errorType: "threshold" },
        { text: "Coronary angiogram first", why: "Echo comes first.", errorType: "sequencing" },
        { text: "Repeat NT-proBNP in a year", why: "Too slow.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "400 to 2,000 ng/L: assessment and echo within 6 weeks.",
      rule: "400 to 2,000: 6 weeks.",
    },
    q4: {
      kind: "management",
      stem: "Newly diagnosed HFrEF with no contraindications.",
      lead: "Which combination should be offered?",
      options: [
        { text: "ACE inhibitor, beta-blocker, MRA and SGLT2 inhibitor", why: "Correct. NG106 1.4.1." },
        { text: "Diuretic alone", why: "Relieves symptoms but does not modify disease.", errorType: "knowledge" },
        { text: "Verapamil", why: "Avoid in HFrEF.", errorType: "knowledge" },
        { text: "Digoxin first line", why: "Only if worsening despite optimised treatment.", errorType: "sequencing" },
        { text: "Strict fluid restriction for everyone", why: "Not routinely advised.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Each blocks part of the harmful neurohormonal response or adds benefit.",
      rule: "HFrEF: four pillars.",
    },
    q5: {
      kind: "discrimination",
      stem: "Which can lower NT-proBNP and hide heart failure?",
      lead: "Choose one.",
      options: [
        { text: "Obesity", why: "Correct. NG106 1.2.7." },
        { text: "Sepsis", why: "Raises it.", errorType: "discrimination" },
        { text: "Chronic kidney disease", why: "Raises it.", errorType: "discrimination" },
        { text: "COPD", why: "Can raise it.", errorType: "discrimination" },
        { text: "Cirrhosis", why: "Can raise it.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Obesity, African or African-Caribbean background and heart failure medicines can lower it.",
      rule: "Low BNP can still be heart failure in obesity or on treatment.",
    },
  },
  levels: {
    "Damaged or overloaded heart muscle": { beginner: "The heart muscle is damaged or strained" },
    "Less effective forward output": { beginner: "Less blood is pumped forward" },
    "RAAS and sympathetic activation": { beginner: "The body's alarm hormones switch on" },
    "Salt and water retention, vasoconstriction": { beginner: "Kidneys hold salt and water" },
    "Breathlessness, orthopnoea, ankle swelling": { beginner: "Breathless and swollen ankles" },
    "Raised NT-proBNP": { beginner: "A stretch hormone rises in the blood" },
    "Remodelling and progressive decline": { beginner: "The heart slowly changes shape and weakens" },
  },
  enquiry: {
    opening: "Medicines transformed outcomes in heart failure with reduced ejection fraction, but far fewer help when the ejection fraction is preserved. Why?",
    questions: [
      {
        question: "Why do fewer treatments help heart failure with preserved ejection fraction?",
        status: "debated",
        answer: {
          beginner: "This type of heart failure has many different causes, so one medicine may not fit everyone.",
          student: "HFpEF mixes several mechanisms (stiffness, obesity, inflammation, atrial fibrillation), so trials may average out benefits.",
          advanced: "Phenotyping by mechanism is being tested; SGLT2 inhibitors and finerenone show benefit while others did not.",
        },
        discriminate: "Would grouping patients by dominant mechanism reveal benefit in a subgroup that a pooled trial missed?",
        limits: "Subgroup analyses risk false positives.",
        claims: ["CV-HF-010"],
      },
    ],
  },
  sources: [S.ng106, S.textbook],
  claims: [
    { id: "CV-HF-001", text: "Measure NT-proBNP in suspected heart failure; above 2,000 ng/L refer urgently for specialist assessment and echo within 2 weeks; 400 to 2,000 within 6 weeks; under 400 in an untreated person makes heart failure less likely; obesity, African or African-Caribbean background and heart failure medicines can reduce levels; other conditions can raise them.", source: "nice-ng106", locator: "Recommendations 1.2.2 to 1.2.7", review: "unreviewed" },
    { id: "CV-HF-002", text: "Transthoracic echocardiography to assess valves, systolic and diastolic function and shunts; alternative imaging if images poor; ECG and consider chest X-ray, renal, thyroid, liver, lipids, HbA1c, FBC, urinalysis, peak flow or spirometry.", source: "nice-ng106", locator: "Recommendations 1.2.8, 1.2.11 and 1.2.12", review: "unreviewed" },
    { id: "CV-HF-003", text: "HFrEF: offer ACE inhibitor, beta-blocker, MRA and SGLT2 inhibitor; consider switching ACE inhibitor to ARNI if symptomatic on maximum tolerated doses; ivabradine per TA267; hydralazine with nitrate if ACE inhibitors, ARNIs and ARBs not tolerated; digoxin if worsening despite optimised treatment; avoid verapamil, diltiazem and short-acting dihydropyridines. HFpEF: consider MRA and SGLT2 inhibitor.", source: "nice-ng106", locator: "Recommendations 1.4.1, 1.4.2, 1.4.8 to 1.4.12, 1.5.5", review: "unreviewed" },
    { id: "CV-HF-004", text: "Diuretics for congestion, titrated to lowest dose; annual influenza and one-off pneumococcal vaccination; personalised exercise-based cardiac rehabilitation; ICD and CRT per TA314; consider transplant referral for severe refractory symptoms.", source: "nice-ng106", locator: "Recommendations 1.9.1, 1.9.7, 1.9.8, 1.10.2, 1.10.3, 1.11.1", review: "unreviewed" },
    { id: "CV-HF-005", text: "Measure renal function and electrolytes before ACE inhibitor, ARNI, ARB or MRA; 1 to 2 weeks after starting and after each dose increment; every 3 to 6 months at maximum tolerated dose.", source: "nice-ng106", locator: "Recommendations 1.7.3 and 1.7.4", review: "unreviewed" },
    { id: "CV-HF-010", text: "Causes, Frank-Starling and ejection fraction, neurohormonal activation, salt and water retention, congestion, remodelling, HFpEF mechanisms. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
  ],
};
