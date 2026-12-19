import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Cardiomyopathy: hypertrophic, dilated, restrictive and arrhythmogenic forms. Teaching draft, not clinically
 * reviewed. No guideline was read for this page; investigation and management are flagged unchecked.
 */
export const cardiomyopathy: TopicPage = {
  slug: "cardiomyopathy",
  vignette: {
    text:
      "A 19-year-old university footballer collapses during a match and comes round within a minute. He has had chest tightness and light-headedness during hard training for a few months. His father died suddenly at 38. He has a jerky pulse, a forceful double apical impulse and a systolic murmur at the left sternal edge that becomes louder when he stands up and during a Valsalva manoeuvre. The ECG shows large voltages with deep T wave inversion across the chest leads.",
    question: "Why does the murmur get louder when he stands or strains?",
    reveal:
      "Hypertrophic cardiomyopathy with left ventricular outflow obstruction. The thickened septum narrows the outflow tract and the mitral valve leaflet is drawn towards it in systole. Standing and straining reduce venous return, the ventricle becomes smaller, and the obstruction and murmur increase. Exertional syncope with a family history of sudden death is high risk: he should stop competitive sport, have echocardiography and rhythm monitoring, be assessed for an implantable defibrillator, and his first-degree relatives should be screened.",
  },
  summary: {
    beginner:
      "Cardiomyopathy means disease of the heart muscle itself, not caused by blocked arteries, valves or high blood pressure. The muscle may become too thick, too stretched and weak, or too stiff. Many forms run in families. People may have breathlessness, chest pain, palpitations or blackouts, and a few die suddenly from a dangerous rhythm. Treatment eases symptoms, protects against dangerous rhythms and includes checking relatives.",
    student:
      "Cardiomyopathies are myocardial disorders not explained by coronary disease, hypertension, valve or congenital heart disease. Hypertrophic cardiomyopathy (HCM): autosomal dominant sarcomere gene variants, asymmetric septal hypertrophy, diastolic dysfunction, dynamic outflow obstruction and risk of sudden death. Dilated cardiomyopathy (DCM): a dilated, poorly contracting left ventricle; causes include genetic variants, alcohol, myocarditis, chemotherapy such as doxorubicin, pregnancy and persistent tachycardia; presents as heart failure. Restrictive: stiff ventricles of normal size, for example amyloidosis, sarcoidosis, haemochromatosis. Arrhythmogenic right ventricular cardiomyopathy (ARVC): fibrofatty replacement with ventricular arrhythmia. Investigate with ECG, echocardiography and cardiac magnetic resonance imaging (MRI). Treat heart failure, control arrhythmia, consider an implantable cardioverter defibrillator (ICD), and offer family screening.",
    advanced:
      "The phenotypes overlap and one gene can produce more than one. In HCM, obstruction is dynamic and depends on preload, afterload and contractility, so vasodilators, diuretics and inotropes can worsen it. In DCM, ejection fraction alone is an imperfect guide to arrhythmic risk, and scar on MRI and genotype add information. Takotsubo syndrome, a transient stress-related ventricular dysfunction that mimics infarction, is usually classified alongside the cardiomyopathies.",
  },
  normal: {
    beginner: "The heart muscle relaxes to fill with blood and squeezes to pump it out. Its walls are just thick enough for the job and its cells are neatly lined up.",
    student:
      "Sarcomeres generate force; orderly myocyte alignment and intact cell-to-cell junctions transmit force and electrical impulses. Normal diastolic relaxation lets the ventricle fill at low pressure.",
    advanced: "Wall stress rises with cavity radius and pressure and falls with wall thickness, linking chamber geometry to oxygen demand.",
  },
  keyPoints: [
    "Exertional syncope or a family history of sudden death in a young person: think cardiomyopathy.",
    "HCM: murmur louder on standing or Valsalva, quieter on squatting.",
    "DCM presents as heart failure; look for alcohol, medicines, pregnancy and family history.",
    "ECG and echocardiography are the first tests; cardiac MRI defines the tissue.",
    "An ICD protects those at high risk of sudden death.",
    "Screen first-degree relatives of people with inherited forms.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Inherited gene variant or acquired injury to heart muscle",
      why: {
        beginner: "A faulty gene passed down in the family, or damage from alcohol, infection or some medicines, affects the muscle itself.",
        student: "Sarcomere protein variants in HCM, desmosomal variants in ARVC; DCM is genetic in a substantial minority and otherwise toxic, inflammatory, peripartum, endocrine or tachycardia-induced.",
      },
      claims: ["CV-CM-010"],
    },
    {
      id: "hcm",
      kind: "process",
      label: "Hypertrophic: thick, stiff, disorganised muscle",
      from: [{ id: "cause", verb: "can produce", type: "causes" }],
      why: {
        beginner: "The wall, especially between the two pumping chambers, grows thick and stiff, and the muscle cells are jumbled.",
        student: "Asymmetric septal hypertrophy with myocyte disarray and fibrosis. The cavity is small, relaxation impaired, and systolic function preserved or vigorous.",
      },
      claims: ["CV-CM-010"],
    },
    {
      id: "obstruction",
      kind: "process",
      label: "Dynamic outflow obstruction",
      from: [{ id: "hcm", verb: "narrows the outflow tract, causing", type: "causes" }],
      predict: "If less blood returns to the heart and the ventricle gets smaller, will the obstruction get better or worse?",
      why: {
        beginner: "The thick wall and a valve flap get in the way of blood leaving the heart. It is worse when the heart is less full.",
        student: "Systolic anterior motion of the mitral valve against the septum obstructs outflow and causes mitral regurgitation. Lower preload or afterload and higher contractility increase the gradient.",
      },
      claims: ["CV-CM-010"],
    },
    {
      id: "dcm",
      kind: "process",
      label: "Dilated: stretched, weak ventricle",
      from: [{ id: "cause", verb: "can produce", type: "causes" }],
      why: {
        beginner: "The pumping chamber enlarges and its wall thins, so each squeeze is feeble.",
        student: "Ventricular dilatation with reduced ejection fraction; functional mitral regurgitation and neurohormonal activation follow, as in other heart failure with reduced ejection fraction.",
      },
      claims: ["CV-CM-010"],
    },
    {
      id: "restrictive",
      kind: "process",
      label: "Restrictive: stiff walls that will not fill",
      from: [{ id: "cause", verb: "or infiltration can produce", type: "causes" }],
      why: {
        beginner: "The walls are stiff, often because abnormal material is laid down in them, so the chambers cannot fill properly.",
        student: "Normal cavity size and near-normal systolic function with high filling pressures; right-sided signs often dominate. Amyloidosis is the commonest cause in the UK.",
      },
      claims: ["CV-CM-010"],
    },
    {
      id: "symptoms",
      kind: "symptom",
      label: "Breathlessness, chest pain, palpitations, syncope",
      from: [
        { id: "hcm", verb: "raises filling pressure and oxygen demand, causing", type: "causes" },
        { id: "obstruction", verb: "limits output on exertion, causing", type: "causes" },
        { id: "dcm", verb: "lowers output, causing", type: "causes" },
        { id: "restrictive", verb: "raises filling pressure, causing", type: "causes" },
      ],
      why: {
        beginner: "The heart cannot fill or pump well enough, particularly during effort.",
        student: "Exertional breathlessness in all forms. Angina in HCM from demand exceeding supply in thick muscle. Syncope from obstruction or arrhythmia.",
      },
      claims: ["CV-CM-010"],
    },
    {
      id: "signs",
      kind: "sign",
      label: "Murmur that varies with posture, or signs of heart failure",
      from: [
        { id: "obstruction", verb: "produces", type: "reveals" },
        { id: "dcm", verb: "produces", type: "reveals" },
      ],
      why: {
        beginner: "A murmur is heard that changes when the person stands or squats; in the weak-heart form there is swelling and a displaced heartbeat.",
        student: "HCM: jerky pulse, double apical impulse, fourth heart sound, ejection systolic murmur louder with Valsalva or standing and softer on squatting. DCM: displaced apex, third heart sound, raised venous pressure, oedema.",
      },
      claims: ["CV-CM-010"],
    },
    {
      id: "tests",
      kind: "lab",
      label: "Abnormal ECG and echocardiogram",
      from: [
        { id: "hcm", verb: "is shown by", type: "reveals" },
        { id: "dcm", verb: "is shown by", type: "reveals" },
        { id: "restrictive", verb: "is shown by", type: "reveals" },
      ],
      why: {
        beginner: "The heart tracing is nearly always abnormal and a scan shows the shape and movement of the muscle.",
        student: "HCM: left ventricular hypertrophy, deep T wave inversion, Q waves; echo shows septal thickening and an outflow gradient. DCM: dilated ventricle with low ejection fraction. Amyloid: thick walls with low ECG voltages.",
      },
      claims: ["CV-CM-020"],
    },
    {
      id: "scd",
      kind: "complication",
      label: "Ventricular arrhythmia and sudden cardiac death",
      from: [
        { id: "hcm", verb: "with scar and disarray risks", type: "risk" },
        { id: "dcm", verb: "with scar risks", type: "risk" },
      ],
      why: {
        beginner: "Scarred, disordered muscle can trigger a chaotic rhythm that stops the heart. This may be the first sign.",
        student: "Disarray and fibrosis create re-entry circuits. Heart failure, atrial fibrillation and thromboembolism are the other major complications.",
      },
      claims: ["CV-CM-010"],
    },
  ],
  mindMap: [
    { label: "Types", items: ["Hypertrophic", "Dilated", "Restrictive", "Arrhythmogenic right ventricular", "Takotsubo"] },
    { label: "Causes of dilated", items: ["Genetic", "Alcohol", "Myocarditis", "Doxorubicin", "Peripartum", "Tachycardia-induced", "Thyroid disease"] },
    { label: "Causes of restrictive", items: ["Amyloidosis", "Sarcoidosis", "Haemochromatosis", "Endomyocardial fibrosis"] },
    { label: "Sudden death risk in HCM", items: ["Family history of sudden death", "Unexplained syncope", "Marked wall thickness", "Ventricular tachycardia on monitoring"] },
    { label: "Treatment", items: ["Beta-blocker", "Heart failure medicines", "Anticoagulation for atrial fibrillation", "Implantable cardioverter defibrillator", "Septal reduction", "Transplant", "Family screening"] },
  ],
  presentation: {
    symptoms: [
      { text: "Exertional breathlessness and fatigue", node: "symptoms", presents: ["breathlessness", "fatigue"] },
      { text: "Chest pain on exertion", node: "symptoms", presents: ["chest-pain"] },
      { text: "Palpitations", node: "scd", presents: ["palpitations"] },
      { text: "Syncope or near-syncope, especially during or just after exercise", node: "symptoms", presents: ["blackouts-and-faints"], claims: ["CV-CM-010"] },
      { text: "No symptoms: found by family screening or an abnormal ECG", node: "tests", presents: ["family-history-of-possible-genetic-disorder", "incidental-findings"] },
    ],
    signs: [
      { text: "Ejection systolic murmur louder on standing or Valsalva, softer on squatting", node: "signs", presents: ["heart-murmurs"] },
      { text: "Jerky pulse, double apical impulse, fourth heart sound", node: "hcm" },
      { text: "Displaced apex, third heart sound, raised venous pressure, ankle oedema", node: "dcm", presents: ["peripheral-oedema-and-ankle-swelling"] },
      { text: "Prominent right-sided failure with a non-displaced apex in restrictive disease", node: "restrictive" },
    ],
    labs: [
      { text: "ECG abnormal in most: hypertrophy, T wave inversion, Q waves, conduction disease or low voltages", node: "tests", claims: ["CV-CM-020"] },
      { text: "Raised natriuretic peptide in heart failure", node: "dcm" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "12-lead ECG",
        shows: {
          beginner: "The heart tracing is abnormal in most people with heart muscle disease, even before symptoms.",
          student: "Voltage criteria for hypertrophy, deep T wave inversion, pathological Q waves, bundle branch block, or in ARVC T inversion in the right chest leads. A normal ECG makes HCM unlikely.",
        },
        node: "tests",
        claims: ["CV-CM-020"],
      },
      { test: "Bloods: natriuretic peptide, renal and liver function, thyroid function, ferritin, full blood count", shows: "Supports heart failure and looks for treatable causes such as thyroid disease and iron overload.", node: "cause", claims: ["CV-CM-001", "CV-CM-020"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiography", shows: "Wall thickness, cavity size, ejection fraction, diastolic function, outflow gradient at rest and with provocation, and valve function.", node: "tests", claims: ["CV-CM-020"] },
    ],
    definitive: [
      { test: "Cardiac MRI, ambulatory ECG monitoring and exercise testing", shows: "Tissue characterisation and scar, infiltration, right ventricular involvement, and ventricular arrhythmia for risk assessment.", node: "scd", claims: ["CV-CM-020"] },
      { test: "Genetic testing with counselling, and clinical screening of first-degree relatives", shows: "A causative variant in the affected person allows relatives to be tested; relatives without a known variant are followed with ECG and echocardiography.", node: "cause", claims: ["CV-CM-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Exertional syncope, sustained palpitations or a family history of sudden death: stop strenuous exercise and refer urgently to cardiology", claims: ["CV-CM-020"] },
      { action: "Acute heart failure or sustained ventricular arrhythmia: treat as an emergency along the usual pathways", claims: ["CV-CM-020"] },
    ],
    firstLine: [
      { action: "HCM with symptoms: a beta-blocker, or verapamil if not tolerated; avoid dehydration and use vasodilators and diuretics with care when there is obstruction", claims: ["CV-CM-020"] },
      { action: "DCM: standard treatment for heart failure with reduced ejection fraction (ACE inhibitor, beta-blocker, mineralocorticoid receptor antagonist, SGLT2 inhibitor) and removal of the cause, such as alcohol", claims: ["CV-CM-002", "CV-CM-020"] },
      { action: "Anticoagulation for atrial fibrillation or intracardiac thrombus", claims: ["CV-CM-020"] },
    ],
    definitive: [
      { action: "Implantable cardioverter defibrillator after cardiac arrest or sustained ventricular tachycardia, and for those assessed as at high risk of sudden death", claims: ["CV-CM-020"] },
      { action: "HCM with obstruction and symptoms despite medicines: septal reduction by surgical myectomy or alcohol septal ablation", claims: ["CV-CM-020"] },
      { action: "Family screening, genetic counselling and individual advice about exercise, driving and occupation", claims: ["CV-CM-020"] },
    ],
    escalation: [
      { action: "Advanced heart failure: cardiac resynchronisation therapy where indicated, and referral for mechanical support or transplantation", claims: ["CV-CM-020"] },
      { action: "Restrictive disease: treat the underlying cause in a specialist centre; diuretics for congestion", claims: ["CV-CM-020"] },
    ],
  },
  reasoning: [
    { answer: "Heart muscle relaxes to fill at low pressure and contracts in an orderly way to eject." },
    { answer: "The muscle itself is abnormal: too thick and stiff, too dilated and weak, too rigid, or replaced by scar and fat." },
    { answer: "Filling pressures rise, output falls or is obstructed, and scarred muscle generates dangerous rhythms." },
    { answer: "Exertional breathlessness, chest pain, palpitations or syncope, a murmur, heart failure, or an abnormal ECG in a relative." },
    { answer: "Athlete's heart, hypertensive heart disease, aortic stenosis, ischaemic cardiomyopathy, myocarditis, constrictive pericarditis." },
    { answer: "Exertional syncope, documented ventricular tachycardia and a family history of sudden death need urgent assessment." },
    { answer: "Relieve symptoms according to the type, protect against sudden death, prevent thromboembolism and screen the family." },
    { answer: "Outflow obstruction reverses the usual advice on vasodilators and diuretics; a treatable cause such as alcohol changes the outlook; high arrhythmic risk adds an ICD." },
  ],
  twist: {
    change: "A 19-year-old rower with no symptoms and no family history has mild, even thickening of the left ventricle with a large cavity on echocardiography, and it lessens after three months without training.",
    consequence: "Athlete's heart, a physiological adaptation. Symmetrical thickening, an enlarged cavity, normal filling and regression with detraining separate it from hypertrophic cardiomyopathy, and no restriction is needed.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why squatting softens the murmur of obstructive hypertrophic cardiomyopathy and standing makes it louder.",
      prompt: "What do the two postures do to ventricular filling?",
      keyPoints: ["Obstruction depends on cavity size", "Squatting raises venous return and afterload", "A fuller ventricle separates septum and mitral leaflet", "Standing does the reverse"],
      model: "The obstruction is caused by the thick septum and the mitral leaflet meeting in systole, which happens more readily in a small ventricle. Squatting increases venous return and afterload, so the ventricle is fuller and the outflow tract wider, reducing the gradient and the murmur. Standing or a Valsalva manoeuvre reduces filling, narrows the tract and intensifies the murmur.",
      rule: "Emptier ventricle, louder murmur.",
    },
    q2: {
      kind: "recognition",
      stem: "A 46-year-old man who drinks heavily has three months of breathlessness and ankle swelling. The apex is displaced, there is a third heart sound and a soft pansystolic murmur. Echocardiography shows a dilated left ventricle with globally reduced contraction. Coronary angiography is normal.",
      prompt: "What is the diagnosis and the most important single intervention?",
      keyPoints: ["Dilated ventricle with global dysfunction", "Normal coronary arteries", "Alcohol as a toxic cause", "Abstinence alongside heart failure treatment"],
      model: "Dilated cardiomyopathy, most likely due to alcohol. Stopping alcohol completely, together with standard heart failure treatment, can lead to substantial recovery of ventricular function.",
      answerLabel: "Alcohol-related dilated cardiomyopathy",
      rule: "Dilated heart, clean coronaries: look for a toxin.",
    },
    q3: {
      kind: "investigation",
      stem: "A 17-year-old girl is referred because her mother has hypertrophic cardiomyopathy. She has no symptoms and her examination is normal.",
      lead: "Which initial investigations are most appropriate?",
      options: [
        { text: "ECG and echocardiography", why: "Correct. These are the screening tests for first-degree relatives, repeated at intervals." },
        { text: "No tests unless symptoms develop", why: "Sudden death can be the first event.", errorType: "application" },
        { text: "Coronary angiography", why: "Assesses coronary arteries, not the myocardium.", errorType: "knowledge" },
        { text: "Exercise ECG alone", why: "Used in risk assessment, but cannot exclude the condition.", errorType: "sequencing" },
        { text: "Chest radiograph", why: "Often normal in HCM.", errorType: "reading" },
      ],
      correct: 0,
      explanation: "HCM is autosomal dominant, so each first-degree relative has a one in two chance of carrying the variant.",
      rule: "Inherited cardiomyopathy: screen the family.",
    },
    q4: {
      kind: "management",
      stem: "A 30-year-old man with obstructive hypertrophic cardiomyopathy has exertional breathlessness and chest tightness.",
      lead: "Which medicine is the most appropriate first choice?",
      options: [
        { text: "A beta-blocker", why: "Correct. Slowing the heart and reducing contractility improves filling and lessens obstruction." },
        { text: "Isosorbide mononitrate", why: "Lowers preload and worsens the obstruction.", errorType: "mechanism" },
        { text: "Digoxin", why: "A positive inotrope increases the gradient.", errorType: "mechanism" },
        { text: "High-dose furosemide", why: "Volume depletion shrinks the ventricle and worsens obstruction.", errorType: "application" },
        { text: "Amlodipine", why: "A vasodilating calcium-channel blocker lowers afterload and can worsen the gradient.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "In obstruction, medicines that empty the ventricle or strengthen contraction do harm.",
      rule: "Obstructive HCM: slow it and fill it.",
      safetyCritical: true,
    },
    q5: {
      kind: "discrimination",
      stem: "A 72-year-old man has breathlessness, ankle swelling, carpal tunnel syndrome in both hands and peripheral neuropathy. Echocardiography shows thick ventricular walls with a small cavity, and the ECG shows low voltages.",
      lead: "Which is the most likely diagnosis?",
      options: [
        { text: "Cardiac amyloidosis", why: "Correct. Thick walls with low voltages mean infiltration, not muscle; the other features fit." },
        { text: "Hypertrophic cardiomyopathy", why: "True hypertrophy gives large ECG voltages.", errorType: "discrimination" },
        { text: "Hypertensive heart disease", why: "Would also give large voltages and does not explain the neuropathy.", errorType: "discrimination" },
        { text: "Dilated cardiomyopathy", why: "The cavity would be enlarged and the walls thin.", errorType: "reading" },
        { text: "Aortic stenosis", why: "No murmur is described and voltages would be high.", errorType: "guessing" },
      ],
      correct: 0,
      explanation: "A mismatch between wall thickness on echo and voltage on ECG points to infiltration.",
      rule: "Thick walls, small voltages: amyloid.",
    },
  },
  levels: {
    "Inherited gene variant or acquired injury to heart muscle": { beginner: "A faulty gene or damage to the heart muscle" },
    "Hypertrophic: thick, stiff, disorganised muscle": { beginner: "The muscle is too thick" },
    "Dynamic outflow obstruction": { beginner: "The way out of the heart is partly blocked" },
    "Dilated: stretched, weak ventricle": { beginner: "The muscle is stretched and weak" },
    "Restrictive: stiff walls that will not fill": { beginner: "The muscle is too stiff to fill" },
    "Breathlessness, chest pain, palpitations, syncope": { beginner: "Breathless, chest pain, fluttering, blackouts" },
    "Murmur that varies with posture, or signs of heart failure": { beginner: "A changing murmur or swelling" },
    "Abnormal ECG and echocardiogram": { beginner: "Abnormal heart tracing and scan" },
    "Ventricular arrhythmia and sudden cardiac death": { beginner: "A dangerous rhythm can stop the heart" },
  },
  enquiry: {
    opening: "Two siblings can inherit the same gene variant; one has a dangerously thick heart at 20 and the other a normal echocardiogram at 60.",
    questions: [
      {
        question: "Why do some people who carry a variant for hypertrophic cardiomyopathy never develop the disease?",
        status: "unknown",
        answer: {
          beginner: "Carrying the gene raises the chance of the condition but does not guarantee it. Other genes and life factors seem to matter, and we cannot yet predict who will be affected.",
          student: "Penetrance is incomplete and age-related, and expression varies within families. Proposed modifiers include other genetic variants, blood pressure, body weight and sex. Because of this, relatives who carry a variant are followed with repeated ECG and echocardiography and are not labelled as having the disease.",
          advanced: "The combined effect of many common variants appears to shift the threshold at which a rare sarcomere variant produces hypertrophy, and some people with the phenotype have no identifiable rare variant at all. How to turn this into individual prediction, and whether early treatment of carriers prevents the phenotype, is unresolved.",
        },
        discriminate: "Long-term follow-up of variant carriers, comparing those who develop hypertrophy with those who do not for candidate modifiers, would identify which factors matter.",
        limits: "Families studied in specialist clinics over-represent severe disease, so penetrance in the general population is probably lower than clinic series suggest.",
        claims: ["CV-CM-010"],
      },
    ],
  },
  sources: [S.ng106, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-CM-010", text: "Definition and classification of cardiomyopathies; genetics and pathology of hypertrophic, dilated, restrictive and arrhythmogenic forms; dynamic outflow obstruction and the effect of posture and medicines; clinical signs; causes of dilated and restrictive disease; mechanisms of arrhythmia and sudden death; distinction from athlete's heart; incomplete penetrance. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-CM-001", text: "Measure NT-proBNP in suspected heart failure; above 2,000 ng/L refer urgently for specialist assessment and echo within 2 weeks; 400 to 2,000 within 6 weeks; under 400 in an untreated person makes heart failure less likely; obesity, African or African-Caribbean background and heart failure medicines can reduce levels; other conditions can raise them.", source: "nice-ng106", locator: "Recommendations 1.2.2 to 1.2.7", review: "unreviewed" },
    { id: "CV-CM-002", text: "HFrEF: offer ACE inhibitor, beta-blocker, MRA and SGLT2 inhibitor; consider switching ACE inhibitor to ARNI if symptomatic on maximum tolerated doses; ivabradine per TA267; hydralazine with nitrate if ACE inhibitors, ARNIs and ARBs not tolerated; digoxin if worsening despite optimised treatment; avoid verapamil, diltiazem and short-acting dihydropyridines. HFpEF: consider MRA and SGLT2 inhibitor.", source: "nice-ng106", locator: "Recommendations 1.4.1, 1.4.2, 1.4.8 to 1.4.12, 1.5.5", review: "unreviewed" },
    { id: "CV-CM-020", text: "ECG, blood tests, echocardiography, cardiac MRI, ambulatory monitoring and exercise testing; genetic testing and screening of first-degree relatives; beta-blocker or verapamil and caution with vasodilators and diuretics in obstructive hypertrophic cardiomyopathy; standard heart failure treatment in dilated cardiomyopathy; anticoagulation for atrial fibrillation; implantable defibrillators for high-risk patients; septal reduction; resynchronisation, mechanical support and transplantation; specialist care of restrictive disease. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
