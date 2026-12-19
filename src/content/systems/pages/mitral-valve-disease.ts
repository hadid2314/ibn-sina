import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Mitral valve disease: mitral stenosis and mitral regurgitation. Teaching draft, not clinically reviewed.
 * Investigation and management are general UK teaching, not yet checked against guidance.
 */
export const mitralValveDisease: TopicPage = {
  slug: "mitral-valve-disease",
  vignette: {
    text:
      "A 46-year-old woman who grew up in rural Pakistan has become breathless on one flight of stairs over a year and now sleeps on three pillows. Last week her heart began racing and she coughed up a little blood. As a child she spent weeks in bed with painful, swollen joints. Her pulse is 124 beats per minute and irregularly irregular. Her cheeks are flushed dusky pink. The apex beat is tapping and not displaced, the first heart sound is loud, and with the bell at the apex while she lies on her left side there is a low rumbling murmur in diastole.",
    question: "Which valve is affected, and why did the fast irregular pulse make her so much worse?",
    reveal:
      "Mitral stenosis from rheumatic heart disease, with new atrial fibrillation. The scarred valve opens poorly, so the left atrium has to push blood through a narrow gap and pressure backs up into the lungs. A fast rate shortens the time available for filling, and atrial fibrillation removes the atrial push, so lung pressures rise sharply. She needs echocardiography, rate control, diuretics and anticoagulation, and assessment for a procedure to open the valve.",
  },
  summary: {
    beginner:
      "The mitral valve sits between the two chambers on the left side of the heart. If it is too narrow, blood dams up behind it; if it leaks, blood is pumped backwards with every beat. Either way pressure builds in the lungs and the person becomes breathless. The upper chamber stretches and often starts to beat irregularly, which can let clots form. Medicines help the symptoms, and a badly affected valve is repaired, stretched open or replaced.",
    student:
      "Mitral stenosis (MS) is almost always rheumatic. It obstructs left ventricular filling, raising left atrial and pulmonary venous pressure. Signs: malar flush, tapping apex, loud first heart sound, opening snap and a low-pitched mid-diastolic murmur at the apex. Mitral regurgitation (MR) is primary (leaflet or chordal disease: prolapse, degeneration, endocarditis, rheumatic disease, papillary muscle rupture) or secondary (the valve is pulled apart by a dilated or ischaemic left ventricle). Signs: pansystolic murmur at the apex radiating to the axilla, displaced apex and a soft first heart sound. Both cause breathlessness, left atrial dilatation, atrial fibrillation (AF) and eventually pulmonary hypertension. Echocardiography grades severity. Treatment: diuretics, management of AF with anticoagulation, and intervention (balloon valvotomy for suitable MS; repair in preference to replacement for primary MR).",
    advanced:
      "In MS the left ventricle is protected and the damage falls on the atrium, lungs and right heart. In chronic MR the ventricle is volume loaded and its ejection fraction is flattered by the low-resistance leak into the atrium, so a fall to a low-normal ejection fraction already indicates dysfunction; this is why surgery is considered before symptoms in severe primary MR. In secondary MR the valve is a marker of ventricular disease and correcting it has less certain benefit.",
  },
  normal: {
    beginner: "The mitral valve opens wide to let blood drop from the upper left chamber into the lower one, then closes tightly so that all the blood is pumped forwards into the body.",
    student:
      "The mitral apparatus is the annulus, two leaflets, chordae tendineae and two papillary muscles. In diastole it offers almost no resistance to filling; in systole the papillary muscles and chordae hold the leaflets closed against left ventricular pressure.",
    advanced: "Competence depends on left ventricular geometry as much as on the leaflets: a dilated or regionally akinetic ventricle tethers the leaflets and prevents coaptation.",
  },
  keyPoints: [
    "Mitral stenosis: rheumatic, mid-diastolic rumble, loud first heart sound, opening snap.",
    "Mitral regurgitation: pansystolic murmur at the apex radiating to the axilla.",
    "Both enlarge the left atrium and cause atrial fibrillation.",
    "Atrial fibrillation with significant mitral stenosis: anticoagulate with warfarin rather than a DOAC.",
    "Acute mitral regurgitation after a heart attack causes sudden pulmonary oedema, sometimes with a quiet murmur.",
    "Echocardiography decides severity and the timing of intervention.",
  ],
  mechanism: [
    {
      id: "cause",
      kind: "trigger",
      label: "Rheumatic scarring, degeneration, infarction or infection damages the valve",
      why: {
        beginner: "Old rheumatic fever stiffens the valve. Wear, a heart attack or infection can make it leak.",
        student: "Stenosis: rheumatic fever fuses the commissures and thickens leaflets and chordae; heavy annular calcification in older people is a rarer cause. Regurgitation: mitral valve prolapse and degenerative disease, endocarditis, rheumatic disease, papillary muscle ischaemia or rupture, and left ventricular dilatation.",
      },
      claims: ["CV-MVD-010"],
    },
    {
      id: "stenosis",
      kind: "process",
      label: "Stenosis: the valve cannot open fully in diastole",
      from: [{ id: "cause", verb: "can narrow the orifice, giving", type: "causes" }],
      why: {
        beginner: "The opening is too small, so blood has to be forced through.",
        student: "A pressure gradient appears between left atrium and ventricle in diastole. The gradient rises steeply with flow and with heart rate, because tachycardia shortens diastole.",
      },
      claims: ["CV-MVD-010"],
    },
    {
      id: "regurg",
      kind: "process",
      label: "Regurgitation: the valve leaks back in systole",
      from: [{ id: "cause", verb: "can stop the leaflets meeting, giving", type: "causes" }],
      why: {
        beginner: "Some of each beat goes backwards into the upper chamber instead of out to the body.",
        student: "The regurgitant volume returns in the next diastole, so the left ventricle is volume overloaded and dilates. In acute regurgitation a normal-sized atrium cannot accommodate the volume and its pressure rises abruptly.",
      },
      claims: ["CV-MVD-010"],
    },
    {
      id: "la",
      kind: "process",
      label: "Left atrial pressure rises and the atrium enlarges",
      from: [
        { id: "stenosis", verb: "dams blood back, so", type: "causes" },
        { id: "regurg", verb: "fills the atrium from both sides, so", type: "causes" },
      ],
      predict: "The left atrium has no valves between it and the lungs. Where does the raised pressure go?",
      why: {
        beginner: "The upper chamber is under strain and stretches.",
        student: "Chronic pressure and volume load dilate the atrium. There are no valves between the left atrium and the pulmonary veins, so the pressure is transmitted straight back to the lungs.",
      },
      claims: ["CV-MVD-010"],
    },
    {
      id: "congestion",
      kind: "symptom",
      label: "Breathlessness, orthopnoea and fatigue",
      from: [{ id: "la", verb: "congests the lungs, felt as", type: "causes" }],
      why: {
        beginner: "Fluid seeps into the lungs, worse when lying flat or exercising.",
        student: "Raised pulmonary capillary pressure causes interstitial then alveolar oedema. Haemoptysis can follow rupture of congested bronchial veins. Fatigue reflects low forward output.",
      },
      claims: ["CV-MVD-010"],
    },
    {
      id: "murmur",
      kind: "sign",
      label: "Mid-diastolic rumble (stenosis) or pansystolic murmur to the axilla (regurgitation)",
      from: [
        { id: "stenosis", verb: "is heard as a", type: "reveals" },
        { id: "regurg", verb: "is heard as a", type: "reveals" },
      ],
      why: "Stenosis: low-velocity flow across the narrowed valve gives a low-pitched diastolic rumble, with a loud first sound and opening snap while the leaflets remain mobile. Regurgitation: the pressure difference between ventricle and atrium lasts throughout systole, so the murmur is pansystolic; the first sound is soft and a third sound reflects rapid filling.",
      claims: ["CV-MVD-010"],
    },
    {
      id: "echo",
      kind: "lab",
      label: "Echocardiogram grades the lesion; ECG and chest X-ray show a large left atrium",
      from: [{ id: "la", verb: "is shown by", type: "reveals" }],
      why: {
        beginner: "An ultrasound scan of the heart shows the valve moving and measures how narrow or leaky it is.",
        student: "Echo gives valve area and gradient in stenosis, and regurgitant severity, mechanism and left ventricular size and function in regurgitation. ECG may show a broad notched P wave or AF. Chest X-ray may show a straight left heart border and pulmonary congestion.",
      },
      claims: ["CV-MVD-010"],
    },
    {
      id: "af",
      kind: "complication",
      label: "Atrial fibrillation and systemic embolism",
      from: [{ id: "la", verb: "stretches and scars the atrium, leading to", type: "risk" }],
      why: {
        beginner: "The stretched chamber beats chaotically. Blood sits still in it and can clot, and a clot can travel to the brain.",
        student: "Atrial dilatation and fibrosis promote AF. Loss of atrial contraction and a fast rate cause sudden decompensation, especially in stenosis. Stasis in the atrial appendage gives a high risk of stroke.",
      },
      claims: ["CV-MVD-010"],
    },
    {
      id: "ph",
      kind: "complication",
      label: "Pulmonary hypertension and right heart failure",
      from: [{ id: "congestion", verb: "if sustained leads to", type: "risk" }],
      why: {
        beginner: "Years of back-pressure thicken the lung vessels, and then the right side of the heart struggles too.",
        student: "Passive venous hypertension is followed by reactive arteriolar constriction and remodelling. The right ventricle hypertrophies and fails: raised jugular venous pressure, parasternal heave, tricuspid regurgitation, oedema.",
      },
      claims: ["CV-MVD-010"],
    },
  ],
  mindMap: [
    { label: "Causes of stenosis", items: ["Rheumatic heart disease", "Mitral annular calcification", "Congenital (rare)"] },
    { label: "Causes of regurgitation", items: ["Mitral valve prolapse", "Degenerative disease", "Infective endocarditis", "Papillary muscle rupture", "Ischaemic or dilated left ventricle", "Rheumatic heart disease", "Connective tissue disorders"] },
    { label: "Signs of stenosis", items: ["Malar flush", "Tapping apex beat", "Loud first heart sound", "Opening snap", "Mid-diastolic rumble"] },
    { label: "Signs of regurgitation", items: ["Displaced, thrusting apex", "Soft first heart sound", "Pansystolic murmur to the axilla", "Third heart sound"] },
    { label: "Treatment", items: ["Diuretics", "Rate control", "Anticoagulation", "Balloon valvotomy", "Valve repair", "Valve replacement", "Transcatheter edge-to-edge repair"] },
  ],
  presentation: {
    symptoms: [
      { text: "Breathlessness on exertion, orthopnoea, paroxysmal nocturnal dyspnoea", node: "congestion", presents: ["breathlessness"] },
      { text: "Fatigue and reduced exercise capacity", node: "congestion", presents: ["fatigue"] },
      { text: "Palpitations", node: "af", presents: ["palpitations"] },
      { text: "Haemoptysis in mitral stenosis", node: "congestion", presents: ["haemoptysis"] },
      { text: "Stroke or other embolism as the first event", node: "af", presents: ["limb-weakness"] },
      { text: "Sudden severe breathlessness after a heart attack (acute regurgitation)", node: "regurg" },
    ],
    signs: [
      { text: "Stenosis: malar flush, tapping undisplaced apex, loud first sound, opening snap, low-pitched mid-diastolic murmur at the apex", node: "murmur", presents: ["heart-murmurs"] },
      { text: "Regurgitation: displaced apex, soft first sound, pansystolic murmur radiating to the axilla, third heart sound", node: "murmur", presents: ["heart-murmurs"] },
      { text: "Irregularly irregular pulse", node: "af" },
      { text: "Raised jugular venous pressure, parasternal heave, loud pulmonary second sound, ankle oedema", node: "ph", presents: ["peripheral-oedema-and-ankle-swelling"] },
    ],
    labs: [
      { text: "ECG: atrial fibrillation or broad notched P waves", node: "echo" },
      { text: "Chest X-ray: enlarged left atrium, pulmonary congestion", node: "echo" },
    ],
  },
  investigations: {
    initial: [
      {
        test: "ECG",
        shows: {
          beginner: "Whether the heart rhythm is regular and whether the upper chamber is enlarged.",
          student: "AF; in sinus rhythm, a bifid P wave of left atrial enlargement; right ventricular hypertrophy with pulmonary hypertension; evidence of infarction when regurgitation is ischaemic.",
        },
        node: "echo",
        claims: ["CV-MVD-020"],
      },
      { test: "Chest X-ray", shows: "Left atrial enlargement, pulmonary venous congestion or oedema, valve calcification; a large heart in chronic regurgitation.", node: "echo", claims: ["CV-MVD-020"] },
      { test: "Bloods: FBC, U&E, thyroid function, natriuretic peptide", shows: "Anaemia or thyrotoxicosis that worsen symptoms; renal function before diuretics and anticoagulation; evidence of heart failure.", node: "congestion", claims: ["CV-MVD-020"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiography", shows: "Confirms the lesion, its cause and severity, left atrial size, left ventricular size and function, and pulmonary artery pressure.", node: "echo", claims: ["CV-MVD-020"] },
    ],
    definitive: [
      { test: "Transoesophageal echocardiography", shows: "Detailed leaflet anatomy to plan repair or valvotomy, and exclusion of left atrial thrombus before balloon valvotomy or cardioversion.", node: "af", claims: ["CV-MVD-020"] },
      { test: "Coronary angiography or cardiac catheterisation before surgery in selected patients", shows: "Coronary disease that would be treated at the same operation; direct pressures when non-invasive results conflict.", node: "ph", claims: ["CV-MVD-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Acute pulmonary oedema: sit upright, oxygen if hypoxic, intravenous diuretic, and in fast AF control the rate", claims: ["CV-MVD-020"] },
      { action: "Acute severe regurgitation (papillary muscle rupture or endocarditis): urgent echocardiography, cardiology and cardiac surgical review; support the circulation while awaiting surgery", claims: ["CV-MVD-020"] },
    ],
    firstLine: [
      { action: "Diuretics for congestion; consider a beta-blocker in moderate to severe mitral stenosis with heart failure, as slowing the heart rate lengthens diastolic filling", claims: ["CV-MVD-001", "CV-MVD-020"] },
      { action: "Atrial fibrillation: rate control and anticoagulation; with moderate or severe mitral stenosis use warfarin rather than a direct oral anticoagulant", claims: ["CV-MVD-020"] },
      { action: "Secondary regurgitation: offer heart failure treatment when surgery is unsuitable (the leak may lessen as the ventricle recovers); consider repair or replacement only if the person is having heart surgery for another reason", claims: ["CV-MVD-001"] },
    ],
    definitive: [
      { action: "Symptomatic rheumatic severe stenosis: consider transcatheter (balloon) valvotomy if the valve is suitable and there is no atrial thrombus; otherwise offer surgical valve replacement", claims: ["CV-MVD-001", "CV-MVD-020"] },
      { action: "Severe primary regurgitation with symptoms, or without symptoms but ejection fraction below 60%, end-systolic diameter above 45 mm (index above 22 mm/m²) or pulmonary artery systolic pressure above 60 mmHg on exercise: offer surgical repair, or replacement if the valve cannot be repaired", claims: ["CV-MVD-001"] },
    ],
    escalation: [
      { action: "Surgery unsuitable: consider transcatheter edge-to-edge repair for symptomatic severe primary regurgitation, or for secondary regurgitation that stays symptomatic on heart failure treatment", claims: ["CV-MVD-001"] },
      { action: "After a mechanical valve replacement: lifelong warfarin; no anticoagulation after a biological valve unless there is another reason such as atrial fibrillation; all valve patients need dental care and advice about endocarditis", claims: ["CV-MVD-001", "CV-MVD-020"] },
    ],
  },
  reasoning: [
    { answer: "The mitral valve lets the left ventricle fill at low pressure and stops backflow into the atrium during systole." },
    { answer: "It either fails to open, obstructing filling, or fails to close, so part of each stroke volume goes backwards." },
    { answer: "Left atrial pressure rises and is transmitted to the lungs; the atrium dilates and fibrillates; in regurgitation the ventricle dilates and eventually fails." },
    { answer: "Exertional breathlessness and fatigue, palpitations from AF, a characteristic murmur, or an embolic stroke." },
    { answer: "Other murmurs: aortic stenosis, tricuspid regurgitation, ventricular septal defect. Other causes of breathlessness with AF: heart failure, thyrotoxicosis, lung disease. Atrial myxoma can mimic stenosis." },
    { answer: "Sudden pulmonary oedema after a heart attack, new AF with decompensation, fever with a new murmur, and stroke." },
    { answer: "Relieve congestion, protect against embolism, and fix the valve before the ventricle or lung vessels are permanently damaged." },
    { answer: "Symptoms, severity on echo, ventricular function, pulmonary pressure, valve anatomy and suitability for repair, pregnancy and surgical risk." },
  ],
  twist: {
    change: "A 67-year-old man, three days after an inferior myocardial infarction, becomes suddenly breathless with pulmonary oedema and low blood pressure. A soft systolic murmur is heard at the apex and the heart is not enlarged.",
    consequence: "This is acute mitral regurgitation from papillary muscle rupture, not chronic valve disease. The atrium has had no time to enlarge, so pressure rises at once and the murmur may be short and quiet. It is a surgical emergency.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why the onset of fast atrial fibrillation causes sudden breathlessness in a patient with mitral stenosis.",
      prompt: "Consider the time for filling and the role of atrial contraction.",
      keyPoints: ["Filling across a stenosed valve needs time", "Tachycardia shortens diastole", "Loss of atrial contraction", "Left atrial and pulmonary capillary pressure rise"],
      model: "Flow across a narrowed valve depends on the length of diastole and on atrial contraction. Fast AF shortens diastole and removes the atrial kick, so the same volume must cross in less time. The gradient and left atrial pressure rise, the pressure is transmitted to the pulmonary capillaries and pulmonary oedema follows.",
      rule: "In mitral stenosis, a fast rate is the enemy.",
    },
    q2: {
      kind: "recognition",
      stem: "A 62-year-old man has a murmur lasting throughout systole, loudest at the apex and heard in the axilla. The apex beat is displaced to the anterior axillary line and the first heart sound is soft.",
      prompt: "Which valve lesion is this, and what does the displaced apex tell you?",
      keyPoints: ["Pansystolic murmur at the apex", "Radiation to the axilla", "Mitral regurgitation", "Displaced apex means a dilated, volume-loaded ventricle"],
      model: "Mitral regurgitation. The murmur is pansystolic because ventricular pressure exceeds atrial pressure throughout systole. A displaced apex shows the left ventricle has dilated to handle the extra volume, which implies the leak is long-standing and significant.",
      answerLabel: "Mitral regurgitation",
      rule: "Pansystolic at the apex, to the axilla: mitral regurgitation.",
    },
    q3: {
      kind: "management",
      stem: "A 50-year-old woman with moderate rheumatic mitral stenosis is found to be in atrial fibrillation. Her rate is controlled and renal function is normal.",
      lead: "Which anticoagulant is most appropriate?",
      options: [
        { text: "Warfarin", why: "Correct. Standard UK teaching is to use a vitamin K antagonist in AF with moderate or severe mitral stenosis." },
        { text: "Apixaban", why: "DOACs are not used for AF with significant mitral stenosis.", errorType: "knowledge" },
        { text: "Aspirin", why: "Antiplatelets do not give adequate protection against cardioembolic stroke.", errorType: "mechanism" },
        { text: "No anticoagulation until a risk score is calculated", why: "The embolic risk in mitral stenosis with AF is high whatever the score.", errorType: "application" },
        { text: "Prophylactic-dose low molecular weight heparin long term", why: "Not adequate long-term stroke prevention.", errorType: "threshold" },
      ],
      correct: 0,
      explanation: "AF with significant mitral stenosis carries a very high stroke risk and is treated with warfarin rather than a direct oral anticoagulant.",
      rule: "Mitral stenosis plus AF: warfarin.",
    },
    q4: {
      kind: "discrimination",
      stem: "A patient has a low-pitched murmur heard only with the bell at the apex in the left lateral position, occurring after the second heart sound and preceded by a sharp click.",
      lead: "Which lesion is this?",
      options: [
        { text: "Mitral stenosis", why: "Correct. An opening snap followed by a low-pitched mid-diastolic rumble at the apex." },
        { text: "Aortic regurgitation", why: "Early diastolic, high-pitched, at the left sternal edge sitting forward.", errorType: "discrimination" },
        { text: "Mitral regurgitation", why: "Systolic, not diastolic.", errorType: "reading" },
        { text: "Aortic stenosis", why: "Ejection systolic, radiating to the carotids.", errorType: "discrimination" },
        { text: "Tricuspid regurgitation", why: "Pansystolic at the lower left sternal edge, louder on inspiration.", errorType: "discrimination" },
      ],
      correct: 0,
      explanation: "Timing after the second sound makes it diastolic; low pitch, apical site and an opening snap identify mitral stenosis.",
      rule: "Bell, apex, left lateral: listen for mitral stenosis.",
    },
    q5: {
      kind: "investigation",
      stem: "A woman with symptomatic severe mitral stenosis is being considered for percutaneous balloon valvotomy.",
      lead: "Which investigation is needed beforehand to exclude a contraindication?",
      options: [
        { text: "Transoesophageal echocardiography", why: "Correct. It excludes left atrial thrombus, which could be dislodged, and defines valve suitability." },
        { text: "Exercise ECG", why: "Does not show thrombus or valve anatomy.", errorType: "knowledge" },
        { text: "CT pulmonary angiogram", why: "Looks at the pulmonary arteries, not the left atrium.", errorType: "application" },
        { text: "24-hour ECG", why: "Detects arrhythmia but not thrombus.", errorType: "mechanism" },
        { text: "No further test after transthoracic echo", why: "The left atrial appendage is poorly seen from the chest wall.", errorType: "sequencing" },
      ],
      correct: 0,
      explanation: "Left atrial thrombus and significant regurgitation are contraindications to balloon valvotomy; the appendage is best seen from the oesophagus.",
      rule: "Before balloon valvotomy: look for clot from the oesophagus.",
    },
  },
  levels: {
    "Rheumatic scarring, degeneration, infarction or infection damages the valve": { beginner: "Scarring, wear, a heart attack or infection damages the valve" },
    "Stenosis: the valve cannot open fully in diastole": { beginner: "Narrow valve: it will not open properly" },
    "Regurgitation: the valve leaks back in systole": { beginner: "Leaky valve: blood goes backwards" },
    "Left atrial pressure rises and the atrium enlarges": { beginner: "The upper left chamber is strained and stretches" },
    "Breathlessness, orthopnoea and fatigue": { beginner: "Short of breath, worse lying flat, and tired" },
    "Mid-diastolic rumble (stenosis) or pansystolic murmur to the axilla (regurgitation)": { beginner: "A murmur whose timing shows which problem it is" },
    "Echocardiogram grades the lesion; ECG and chest X-ray show a large left atrium": { beginner: "A heart scan shows the valve problem" },
    "Atrial fibrillation and systemic embolism": { beginner: "Irregular heartbeat and risk of stroke" },
    "Pulmonary hypertension and right heart failure": { beginner: "High pressure in the lungs strains the right heart" },
  },
  enquiry: {
    opening: "In mitral stenosis the first heart sound is loud, and in the most advanced cases it goes quiet again.",
    questions: [
      {
        question: "Why is the first heart sound loud in mitral stenosis, and why does it soften as the disease progresses?",
        status: "established",
        answer: {
          beginner: "The stiff valve is still wide open when the heart starts to squeeze, so it slams shut from a distance. When it becomes too rigid to move at all, it cannot slam.",
          student: "Raised left atrial pressure holds the leaflets open until the onset of systole, so they close from a wide position at high velocity. The opening snap is the same mobile leaflets being checked as they open. With heavy calcification the leaflets become immobile and both sounds fade.",
          advanced: "A shorter interval between the second heart sound and the opening snap implies a higher left atrial pressure and so a tighter stenosis, a bedside inference that echocardiography has largely replaced.",
        },
        discriminate: "A loud first sound and snap imply pliable leaflets, the anatomy that is suitable for balloon valvotomy; their absence suggests calcified, rigid leaflets.",
        limits: "Auscultation depends on the examiner and the heart rate; echo is the standard for grading.",
        claims: ["CV-MVD-010"],
      },
      {
        question: "Does correcting secondary mitral regurgitation help the patient, or is the leak only a sign of a failing ventricle?",
        status: "debated",
        answer: {
          beginner: "When the valve leaks because the heart muscle is weak and stretched, fixing the valve does not fix the muscle. Whether it still helps seems to depend on the patient.",
          student: "In secondary regurgitation the leaflets are normal and the ventricle is the disease. Heart failure treatment comes first. Transcatheter repair appears to help some patients and not others, and selection is the subject of continuing study.",
          advanced: "One proposed explanation is proportionality: patients whose regurgitation is severe relative to the degree of ventricular dilatation may benefit, whereas those with a very large ventricle and modest regurgitation may not.",
        },
        discriminate: "Outcomes after repair stratified by the ratio of regurgitant severity to ventricular volume.",
        limits: "Described in outline only; no trial results are quoted here.",
        claims: ["CV-MVD-010"],
      },
    ],
  },
  sources: [S.ng208, S.ukGuidance, S.textbook],
  claims: [
    { id: "CV-MVD-010", text: "Mitral valve apparatus and function; causes of stenosis and of primary and secondary regurgitation; haemodynamics of each lesion, including the effect of heart rate in stenosis and of acute versus chronic regurgitation; left atrial enlargement, atrial fibrillation and embolism; pulmonary hypertension and right heart failure; auscultatory signs and their mechanisms; interpretation of ejection fraction in regurgitation. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CV-MVD-001", text: "Consider a beta-blocker in moderate to severe mitral stenosis with heart failure; consider transcatheter valvotomy for suitable rheumatic severe stenosis, otherwise surgical replacement; intervention criteria in asymptomatic severe primary regurgitation; surgical repair preferred to replacement; transcatheter edge-to-edge repair when surgery is unsuitable; medical management for secondary regurgitation; no anticoagulation after biological valves without another reason.", source: "nice-ng208", locator: "Recommendations 1.2.1, 1.3.1, 1.3.7, 1.5.6 to 1.5.14, 1.7.1", review: "unreviewed" },
    { id: "CV-MVD-020", text: "ECG, chest X-ray, bloods and transoesophageal echocardiography; angiography before surgery; treatment of acute pulmonary oedema and acute severe regurgitation; rate control and warfarin rather than a direct oral anticoagulant for atrial fibrillation with moderate or severe mitral stenosis; exclusion of atrial thrombus before valvotomy; warfarin for mechanical valves; dental care and endocarditis advice. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
