import type { TopicPage } from "@/content/gastro/types";
import { S } from "@/content/gastro/topics/sources";

/**
 * Heart murmurs: how turbulent flow makes a murmur, how timing, site and radiation identify the lesion, how to tell an
 * innocent murmur from a pathological one, and when a murmur is an emergency (endocarditis, symptomatic aortic stenosis,
 * acute regurgitation). Teaching draft, not clinically reviewed. Investigation and management points come from general
 * UK teaching and have not yet been checked against UK guidance.
 */
export const heartMurmurs: TopicPage = {
  slug: "heart-murmurs",
  vignette: {
    text:
      "A 79-year-old man has become breathless walking to the shops over 6 months and last week nearly blacked out climbing stairs. He has a harsh mid-systolic murmur loudest at the right upper sternal edge, radiating to both carotids. His pulse is slow to rise and the second heart sound is quiet.",
    question: "Which valve lesion fits, and why are his symptoms important?",
    reveal:
      "Severe aortic stenosis. A stiff, calcified aortic valve forces blood through a narrow opening at high velocity, making a harsh ejection systolic murmur that radiates to the carotids. The slow-rising pulse and soft second sound suggest severe narrowing. Breathlessness, near-syncope on exertion and angina mean the left ventricle can no longer compensate. He needs an echocardiogram promptly and referral to cardiology for valve replacement, surgical or transcatheter.",
  },
  summary: {
    beginner:
      "Blood normally flows smoothly and quietly through the heart. A murmur is the whooshing sound of blood flowing roughly, through a narrowed or leaky valve, a hole between chambers, or simply very fast through a normal heart. Many murmurs in children and pregnant women are harmless. A heart scan (echocardiogram) shows the cause.",
    student:
      "Murmurs come from turbulence: stenosis (forward jet through a narrow valve), regurgitation (backward jet through an incompetent valve), high flow through a normal valve (innocent or flow murmurs in children, pregnancy, anaemia, fever, thyrotoxicosis) or a shunt (ventricular septal defect). Classify by timing, site, radiation, character and manoeuvres. Ejection systolic at the right upper sternal edge radiating to carotids: aortic stenosis. Pansystolic at the apex radiating to the axilla: mitral regurgitation. Early diastolic at the left sternal edge, louder sitting forward in expiration: aortic regurgitation. Mid-diastolic rumble at the apex: mitral stenosis. Innocent murmurs are soft, systolic, short, with normal heart sounds, no symptoms and change with posture. Any diastolic murmur, a murmur with symptoms, or a new murmur in an adult needs a transthoracic echocardiogram. Fever with a new murmur is infective endocarditis until proven otherwise: take blood cultures before antibiotics.",
    advanced:
      "Loudness reflects flow and gradient rather than severity: in severe aortic stenosis with a failing ventricle the murmur becomes quieter as output falls, and the severity signs are a slow-rising pulse, a soft or absent second sound and a narrow pulse pressure. Acute severe regurgitation (papillary muscle rupture, endocarditis) may produce a short, soft murmur because pressures equalise quickly in a non-dilated chamber. Dynamic manoeuvres separate hypertrophic cardiomyopathy (murmur louder on standing or Valsalva as the ventricle empties) from aortic stenosis.",
  },
  normal: {
    beginner: "The heart's valves open and close in turn. Their closing makes the 'lub dub' heart sounds; the flow between is silent.",
    student:
      "S1 is mitral and tricuspid closure, S2 aortic and pulmonary closure. Flow through normal orifices is laminar and silent. Turbulence develops when velocity is high relative to orifice size (high Reynolds number), as with a narrowed orifice, a regurgitant jet or high flow.",
    advanced: "Physiological splitting of S2 on inspiration reflects increased right-sided filling delaying pulmonary closure; fixed splitting suggests an atrial septal defect, reversed splitting delayed aortic closure.",
  },
  keyPoints: [
    "Ejection systolic to the carotids: aortic stenosis. Pansystolic to the axilla: mitral regurgitation.",
    "Early diastolic at the left sternal edge, sitting forward in expiration: aortic regurgitation.",
    "Every diastolic murmur is pathological.",
    "Innocent murmur: soft, systolic, short, normal heart sounds, no symptoms, changes with posture.",
    "Fever plus a murmur: blood cultures before antibiotics, think endocarditis.",
  ],
  mechanism: [
    {
      id: "laminar",
      kind: "trigger",
      label: "Laminar flow through normal valves is silent",
      why: {
        beginner: "Blood moving smoothly makes no sound; only the valves closing are heard.",
        student: "Turbulence, and so a murmur, needs high velocity, an abnormal orifice or a jet into a chamber.",
      },
      claims: ["CVP-MUR-010"],
    },
    {
      id: "stenosis",
      kind: "process",
      label: "Narrowed valve forces a high-velocity forward jet (stenosis)",
      from: [{ id: "laminar", verb: "becomes turbulent when", type: "causes" }],
      predict: "Why does aortic stenosis cause a murmur in systole rather than diastole?",
      why: {
        beginner: "A stiff, narrow valve makes blood squirt through fast and noisily as the heart pumps.",
        student: "Aortic stenosis (calcific degeneration, bicuspid valve) gives an ejection systolic crescendo-decrescendo murmur; mitral stenosis (usually rheumatic) a low-pitched mid-diastolic rumble with an opening snap.",
      },
      claims: ["CVP-MUR-010"],
    },
    {
      id: "regurg",
      kind: "process",
      label: "Leaking valve lets a jet flow backwards (regurgitation)",
      from: [{ id: "laminar", verb: "becomes turbulent when", type: "causes" }],
      why: {
        beginner: "A valve that does not close properly lets blood leak backwards, which makes a noise.",
        student: "Mitral regurgitation: pansystolic at the apex to the axilla (degenerative, ischaemic, functional dilatation, endocarditis). Aortic regurgitation: early diastolic, high-pitched, at the left sternal edge, with a collapsing pulse and wide pulse pressure. Tricuspid regurgitation: pansystolic at the lower left sternal edge, louder on inspiration.",
      },
      claims: ["CVP-MUR-010"],
    },
    {
      id: "flow",
      kind: "process",
      label: "High flow through a normal valve (innocent or flow murmur)",
      from: [{ id: "laminar", verb: "becomes turbulent when", type: "causes" }],
      why: {
        beginner: "When the heart pumps more blood or faster than usual, as in children, pregnancy, fever or anaemia, normal valves can make a soft noise.",
        student: "Increased stroke volume or reduced viscosity: childhood innocent murmurs (Still murmur, venous hum), pregnancy, anaemia, fever, thyrotoxicosis. Soft, systolic, no symptoms, normal heart sounds.",
      },
      claims: ["CVP-MUR-010"],
    },
    {
      id: "shunt",
      kind: "process",
      label: "Abnormal communication between chambers (septal defect)",
      from: [{ id: "laminar", verb: "becomes turbulent when", type: "causes" }],
      why: {
        beginner: "A hole between the heart's chambers lets blood jet from the high-pressure side to the low-pressure side.",
        student: "Ventricular septal defect gives a harsh pansystolic murmur at the lower left sternal edge; a small defect can be loud. Atrial septal defect gives a pulmonary flow murmur with fixed splitting of S2. Patent ductus arteriosus gives a continuous machinery murmur.",
      },
      claims: ["CVP-MUR-010"],
    },
    {
      id: "timing",
      kind: "sign",
      label: "Timing, site and radiation identify the lesion",
      from: [
        { id: "stenosis", verb: "is heard as", type: "reveals" },
        { id: "regurg", verb: "is heard as", type: "reveals" },
        { id: "flow", verb: "is heard as", type: "reveals" },
        { id: "shunt", verb: "is heard as", type: "reveals" },
      ],
      why: {
        beginner: "When in the heartbeat the noise happens, where it is loudest and where it spreads tell you which valve is involved.",
        student: "Time against the carotid pulse; listen at all areas, the carotids and the axilla; use left lateral position (mitral stenosis) and sitting forward in expiration (aortic regurgitation). Diastolic murmurs are always pathological.",
      },
      claims: ["CVP-MUR-010"],
    },
    {
      id: "echo",
      kind: "lab",
      label: "Echocardiogram shows valve, gradient and ventricular function",
      from: [{ id: "timing", verb: "is confirmed by", type: "reveals" }],
      why: {
        beginner: "An ultrasound scan of the heart shows the valves moving and how much they narrow or leak.",
        student: "Transthoracic echocardiography grades stenosis (velocity, gradient, valve area) and regurgitation, and measures ventricular size and function; transoesophageal imaging shows vegetations and valve detail better.",
      },
      claims: ["CVP-MUR-020"],
    },
    {
      id: "comp",
      kind: "complication",
      label: "Heart failure, syncope, arrhythmia or endocarditis",
      from: [
        { id: "stenosis", verb: "when severe causes", type: "risk" },
        { id: "regurg", verb: "when severe causes", type: "risk" },
      ],
      why: "Pressure or volume overload of the ventricle leads to failure; aortic stenosis causes angina, exertional syncope and sudden death; mitral disease dilates the atrium and causes atrial fibrillation; abnormal valves are prone to infection.",
      claims: ["CVP-MUR-010"],
    },
  ],
  mindMap: [
    { label: "Systolic", items: ["Aortic stenosis", "Mitral regurgitation", "Tricuspid regurgitation", "Ventricular septal defect", "Hypertrophic cardiomyopathy", "Pulmonary stenosis", "Flow murmur"] },
    { label: "Diastolic", items: ["Aortic regurgitation", "Mitral stenosis"] },
    { label: "Continuous", items: ["Patent ductus arteriosus", "Venous hum (innocent)"] },
    { label: "High-flow states", items: ["Childhood", "Pregnancy", "Anaemia", "Fever", "Thyrotoxicosis"] },
    { label: "Red flags", items: ["Fever with a new murmur", "Exertional syncope or chest pain", "Breathlessness or heart failure", "Any diastolic murmur", "Murmur in a sick or cyanosed infant"] },
    { label: "Key tests", items: ["Transthoracic echocardiogram", "ECG", "Blood cultures if febrile", "Chest radiograph", "Transoesophageal echocardiogram"] },
  ],
  presentation: {
    symptoms: [
      { text: "Exertional breathlessness, chest pain or near-syncope", node: "comp", presents: ["breathlessness", "chest-pain", "blackouts-and-faints"] },
      { text: "Fever, sweats, weight loss and malaise with a murmur", node: "comp", presents: ["fever", "night-sweats", "weight-loss"], claims: ["CVP-MUR-020"] },
      { text: "Palpitations (atrial fibrillation with mitral disease)", node: "comp", presents: ["palpitations"] },
      { text: "No symptoms, murmur found at a routine check in a child or in pregnancy", node: "flow" },
    ],
    signs: [
      { text: "Ejection systolic murmur to the carotids, slow-rising pulse, soft S2", node: "stenosis" },
      { text: "Pansystolic murmur at the apex radiating to the axilla", node: "regurg" },
      { text: "Early diastolic murmur with a collapsing pulse and wide pulse pressure", node: "regurg" },
      { text: "Harsh pansystolic murmur at the lower left sternal edge in a child", node: "shunt" },
      { text: "Splinter haemorrhages, new murmur, haematuria (endocarditis)", node: "comp", presents: ["nail-abnormalities", "haematuria"] },
      { text: "Crackles, raised neck veins, ankle swelling", node: "comp", presents: ["peripheral-oedema-and-ankle-swelling"] },
    ],
    labs: [
      { text: "Echocardiogram grading stenosis or regurgitation", node: "echo", claims: ["CVP-MUR-020"] },
      { text: "ECG: left ventricular hypertrophy, atrial fibrillation, P mitrale", node: "comp" },
      { text: "Positive blood cultures and raised CRP (endocarditis); anaemia (flow murmur)", node: "flow", presents: ["anaemia-presentation"] },
    ],
  },
  investigations: {
    initial: [
      {
        test: "History, full cardiovascular examination, observations including temperature, and a 12-lead ECG",
        shows: {
          beginner: "Looks for symptoms, fever and signs that point to a harmful cause.",
          student: "Characterise the murmur, look for heart failure and stigmata of endocarditis; ECG for hypertrophy, conduction disease and atrial fibrillation.",
        },
        node: "timing",
        claims: ["CVP-MUR-020"],
      },
      { test: "Blood cultures (three sets from separate sites before antibiotics) if febrile, plus full blood count and CRP", shows: "Organism in endocarditis; anaemia or infection as causes of a flow murmur.", node: "comp", claims: ["CVP-MUR-020"] },
    ],
    confirmatory: [
      { test: "Transthoracic echocardiogram", shows: "Lesion, severity, ventricular size and function, pulmonary pressure; for every diastolic murmur, symptomatic murmur or new adult murmur.", node: "echo", claims: ["CVP-MUR-020"] },
    ],
    definitive: [
      { test: "Transoesophageal echocardiogram, cardiac CT or catheterisation as directed by cardiology", shows: "Vegetations and abscess in endocarditis; valve anatomy and coronary disease before intervention.", node: "echo", claims: ["CVP-MUR-020"] },
    ],
  },
  management: {
    immediate: [
      { action: "Fever with a murmur: take blood cultures before antibiotics, then start empirical treatment if unwell and involve the endocarditis team", claims: ["CVP-MUR-020"] },
      { action: "Murmur with heart failure, chest pain, syncope or shock: ABCDE, ECG and urgent cardiology review", claims: ["CVP-MUR-020"] },
    ],
    firstLine: [
      { action: "Asymptomatic child with features of an innocent murmur: explain and reassure; refer if any feature is atypical, or in infancy", claims: ["CVP-MUR-020"] },
      { action: "New murmur in an adult or any diastolic murmur: arrange echocardiography and treat associated heart failure or atrial fibrillation", claims: ["CVP-MUR-001", "CVP-MUR-020"] },
    ],
    definitive: [
      { action: "Severe symptomatic valve disease: valve replacement or repair, surgical or transcatheter, chosen by the heart team", claims: ["CVP-MUR-001", "CVP-MUR-020"] },
      { action: "Asymptomatic moderate or severe disease: regular echocardiographic surveillance and advice to report symptoms; dental hygiene; antibiotic prophylaxis before dental work is not routine in UK practice", claims: ["CVP-MUR-001", "CVP-MUR-020"] },
    ],
    escalation: [
      { action: "Acute severe regurgitation, endocarditis with heart failure or abscess, or a murmur in a sick or cyanosed infant: emergency cardiology or cardiothoracic referral", claims: ["CVP-MUR-020"] },
    ],
  },
  reasoning: [
    { answer: "Laminar flow through normal valves is silent; only valve closure is heard." },
    { answer: "A narrowed valve, a leaking valve, a hole between chambers or high flow makes turbulence." },
    { answer: "Pressure or volume load on the ventricle leads to hypertrophy, dilatation and eventually failure; abnormal valves can become infected." },
    { answer: "A murmur found by chance or with breathlessness, chest pain, syncope, palpitations or fever." },
    { answer: "Most likely: innocent or flow murmur in the young; aortic stenosis or mitral regurgitation in older adults. Most dangerous: endocarditis, severe aortic stenosis, acute regurgitation, congenital disease in infants." },
    { answer: "Fever with a murmur, exertional syncope or chest pain, heart failure, any diastolic murmur, a sick or cyanosed infant." },
    { answer: "Characterise, look for symptoms and infection, confirm with echocardiography, then intervene according to severity and symptoms." },
    { answer: "Symptoms, severity on echocardiography and ventricular function decide between surveillance and intervention; infection changes everything." },
  ],
  twist: {
    change: "The man instead is 35, injects drugs, has had fevers for 2 weeks, and the murmur is pansystolic at the lower left sternal edge and louder on inspiration.",
    consequence: "This suggests tricuspid endocarditis. Take three sets of blood cultures before antibiotics, arrange echocardiography and involve the endocarditis team.",
  },
  questions: {
    q1: {
      kind: "mechanism",
      stem: "Explain why aortic stenosis produces a crescendo-decrescendo murmur in systole.",
      prompt: "When does blood cross the aortic valve, and how does the velocity change?",
      keyPoints: ["Blood crosses the aortic valve in systole", "Narrow orifice raises velocity", "Turbulence makes the sound", "Velocity peaks mid-systole then falls", "Hence ejection, crescendo-decrescendo shape"],
      model: "Blood crosses the aortic valve only during ventricular ejection. A narrowed valve forces it through at high velocity, creating turbulence. Flow accelerates to a peak in mid-systole and falls towards its end, so the murmur rises and falls in a diamond shape, starting after S1 and ending before S2.",
      rule: "Flow across a narrow valve sounds when that valve is open.",
    },
    q2: {
      kind: "recognition",
      stem: "A 52-year-old woman with a known mitral valve prolapse has had 3 weeks of fevers, night sweats and fatigue. She has splinter haemorrhages and a louder pansystolic murmur.",
      prompt: "What is the most dangerous likely cause and the first step?",
      keyPoints: ["Abnormal valve", "Fever and constitutional symptoms", "Changing murmur", "Infective endocarditis", "Blood cultures before antibiotics"],
      model: "Infective endocarditis on an abnormal mitral valve. Take three sets of blood cultures from separate sites before antibiotics, then arrange echocardiography and involve the endocarditis team.",
      answerLabel: "Infective endocarditis",
      rule: "Fever plus murmur: cultures first.",
    },
    q3: {
      kind: "discrimination",
      stem: "A 65-year-old man has a high-pitched early diastolic murmur at the left lower sternal edge, loudest sitting forward in expiration. His pulse is collapsing and pulse pressure wide.",
      lead: "Which lesion is most likely?",
      options: [
        { text: "Aortic regurgitation", why: "Correct. Early diastolic murmur with a collapsing pulse and wide pulse pressure." },
        { text: "Mitral stenosis", why: "Mid-diastolic, low-pitched, at the apex in the left lateral position.", errorType: "discrimination" },
        { text: "Aortic stenosis", why: "Systolic, with a slow-rising pulse and narrow pulse pressure.", errorType: "discrimination" },
        { text: "Mitral regurgitation", why: "Pansystolic at the apex.", errorType: "discrimination" },
        { text: "Innocent flow murmur", why: "Innocent murmurs are never diastolic.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Timing (early diastolic), site and the peripheral signs of a large stroke volume with diastolic run-off identify aortic regurgitation.",
      rule: "Early diastolic plus collapsing pulse: aortic regurgitation.",
    },
    q4: {
      kind: "investigation",
      stem: "A 70-year-old woman has a new ejection systolic murmur and mild exertional breathlessness. She is afebrile.",
      lead: "Which investigation confirms the cause and severity?",
      options: [
        { text: "Transthoracic echocardiogram", why: "Correct. Identifies the lesion and grades it." },
        { text: "Chest radiograph", why: "May show cardiomegaly or calcification but cannot grade a valve lesion.", errorType: "application" },
        { text: "BNP alone", why: "Suggests heart failure but does not identify the valve lesion.", errorType: "application" },
        { text: "Coronary angiography", why: "Used before valve surgery, not to diagnose the murmur.", errorType: "sequencing" },
        { text: "Exercise ECG", why: "Contraindicated in symptomatic severe aortic stenosis.", errorType: "knowledge" },
      ],
      correct: 0,
      explanation: "Echocardiography is the diagnostic test for any murmur with symptoms or that is new in an adult.",
      rule: "Murmur with symptoms: echo.",
    },
    q5: {
      kind: "management",
      stem: "A 4-year-old has a soft systolic murmur at the left sternal edge, heard during a febrile cold. Heart sounds are normal, the murmur is quieter on standing, and she is thriving with no symptoms.",
      lead: "What is the most appropriate step?",
      options: [
        { text: "Explain it is likely an innocent murmur and re-examine when well", why: "Correct. All features fit an innocent murmur, accentuated by fever." },
        { text: "Urgent paediatric cardiology referral", why: "Not needed without atypical features; refer if it persists or any feature is abnormal.", errorType: "threshold" },
        { text: "Blood cultures and intravenous antibiotics", why: "A short febrile illness with an innocent murmur is not endocarditis.", errorType: "application" },
        { text: "Antibiotic prophylaxis before dental treatment", why: "Not routine and not indicated.", errorType: "knowledge" },
        { text: "Chest radiograph", why: "Adds little to an innocent murmur.", errorType: "application" },
      ],
      correct: 0,
      explanation: "Soft, systolic, normal heart sounds, no symptoms, varying with posture and louder with fever: an innocent murmur. Reassess when afebrile.",
      rule: "Soft, systolic, symptomless and postural: innocent.",
    },
  },
  levels: {
    "Laminar flow through normal valves is silent": { beginner: "Smooth blood flow is silent" },
    "Narrowed valve forces a high-velocity forward jet (stenosis)": { beginner: "A narrow valve makes blood squirt" },
    "Leaking valve lets a jet flow backwards (regurgitation)": { beginner: "A leaky valve lets blood flow back" },
    "High flow through a normal valve (innocent or flow murmur)": { beginner: "Fast flow through a normal valve" },
    "Abnormal communication between chambers (septal defect)": { beginner: "A hole in the heart" },
    "Timing, site and radiation identify the lesion": { beginner: "When and where it is heard tells you the valve" },
    "Echocardiogram shows valve, gradient and ventricular function": { beginner: "A heart scan shows the cause" },
    "Heart failure, syncope, arrhythmia or endocarditis": { beginner: "Heart failure, fainting or infection" },
  },
  enquiry: {
    opening: "A tiny hole between the ventricles can make a louder murmur than a large one.",
    questions: [
      {
        question: "Why is a murmur's loudness a poor guide to how serious the lesion is?",
        status: "established",
        answer: {
          beginner: "Loudness depends on how fast the blood squirts through, not how big the problem is. A small hole with a big pressure difference can be very loud.",
          student: "Intensity depends on the pressure gradient, the flow and the distance to the stethoscope. Small ventricular septal defects keep a high gradient and are loud; large ones equalise pressures and may be quiet. In severe aortic stenosis with a failing ventricle, falling output makes the murmur softer.",
          advanced: "Body habitus, lung hyperinflation and heart rate also change intensity, which is why severity is judged from peripheral signs and echocardiographic velocity, gradient and valve area rather than the grade of the murmur.",
        },
        discriminate: "Compare murmur grade with echocardiographic gradient across patients with the same lesion but different ventricular function.",
        limits: "Grading of murmurs varies between examiners.",
        claims: ["CVP-MUR-010"],
      },
    ],
  },
  sources: [S.ng208, S.ukGuidance, S.textbook],
  claims: [
    { id: "CVP-MUR-010", text: "Normal heart sounds and splitting; turbulence and murmur generation; features of stenotic, regurgitant, flow and shunt murmurs, including aortic and mitral lesions, tricuspid regurgitation, septal defects, patent ductus arteriosus and innocent murmurs; dynamic manoeuvres; signs of severity; complications of valve disease; and why loudness does not track severity. Textbook verification pending.", source: "physiology-text", review: "unreviewed" },
    { id: "CVP-MUR-001", text: "Echocardiography referral and urgent (2 week) specialist assessment criteria; specialist referral for moderate or severe disease or any bicuspid valve; intervention for symptomatic severe disease; intervention criteria in asymptomatic severe aortic stenosis and regurgitation; surgery first line at low or intermediate risk, TAVI at high risk; review every 6 to 12 months in asymptomatic severe disease and 3 to 5 yearly echo for mild stenosis; no anticoagulation after biological valves without another reason; aspirin or clopidogrel after TAVI.", source: "nice-ng208", locator: "Recommendations 1.1.2 to 1.1.5, 1.3.1 to 1.3.6, 1.4.1, 1.4.2, 1.5.3, 1.5.4, 1.7.1, 1.7.2", review: "unreviewed" },
    { id: "CVP-MUR-020", text: "Clinical assessment and ECG; three sets of blood cultures before antibiotics in fever with a murmur and endocarditis team involvement; transthoracic echocardiography for diastolic, symptomatic or new adult murmurs; transoesophageal echocardiography, CT and catheterisation as directed; reassurance for typical innocent murmurs in children with referral for atypical features or infants; surgical or transcatheter valve intervention for severe symptomatic disease by the heart team; surveillance of asymptomatic disease; antibiotic prophylaxis before dental work not routine; emergency referral for acute regurgitation, complicated endocarditis or a sick infant. Not yet checked against NICE or other UK guidance.", source: "uk-guidance-unchecked", review: "unreviewed" },
  ],
};
